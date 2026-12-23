// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md §6.5 (dated note 2026-11-09) and 11a.7 (dated note 2026-12-22, task-126)
//            docs/specs/02-web-admin/35_web_admin_state_architecture.md §7.1
//
// task-126 (C3; plan section 3d; RR-1329 "yes re-use existing components and never build any component from scratch unless no alternatives
// exist"): the one owner of the media_assets upload SQL. The upload route (src/app/api/admin/media/route.ts) and the admin batch import
// (scripts/surfaces/media-import.ts) both write through here, so a picture loaded by either has the same row, audit row and stored object.
// Moved from the route unchanged: the row values (route.ts:149-154 as it stood), the three place checks and their answers, and the
// INSERT, writeAdminAudit and storage upload in ONE transaction with the compensation and the log stages. The route keeps auth, the
// request checks, the breadcrumb and track call, the HTTP bodies and its log line.
import { randomUUID } from 'node:crypto';
import type { Queryable } from '@/lib/entitlements';
import { writeAdminAudit } from '@/lib/admin/admin-audit';
import { logError } from '@/lib/logger';
import { pathFor, type MediaMime, type MediaUploadBody } from '@/lib/media/contract';
import { buildRule, roleOf } from '@/lib/media/rule';
import { MediaStorageError, type MediaStorage } from '@/lib/media/storage';

export const NOT_A_CONCEPT = 'That picture is not a 3D concept, so a blueprint cannot be linked to it';
export const PLACE_TAKEN = 'That place is already taken for this concept';
export const POSITION_TAKEN = 'That position is already taken for this scenario';
// The blueprint place range of migration 341 (media_assets_blueprint_shape: position BETWEEN 1 AND 5; RR-0874 "Maximum five").
export const BLUEPRINT_PLACES = [1, 2, 3, 4, 5] as const;

/** The values of one media_assets row, as the upload route computes them. */
export interface MediaRow {
  kind: MediaUploadBody['kind'];
  role: ReturnType<typeof roleOf>;
  scenario_key: string | null;
  rule: Record<string, unknown> | null;
  rule_json: string | null;
  position: number | null;
  concept_asset_id: string | null;
  alt: string;
  mime: MediaMime;
  bytes: Buffer;
}

/** The row values from a validated body and its decoded file. Pure: no I/O. */
export function buildMediaRow(body: MediaUploadBody, decoded: { mime: MediaMime; bytes: Buffer }): MediaRow {
  const rule = buildRule(body);
  return {
    kind: body.kind,
    role: roleOf(body),
    scenario_key: body.scenario_key ?? null,
    rule,
    rule_json: rule === null ? null : JSON.stringify(rule),
    position: body.position ?? null,
    concept_asset_id: body.kind === 'blueprint' ? (body.concept_asset_id ?? null) : null,
    alt: body.alt,
    mime: decoded.mime,
    bytes: decoded.bytes,
  };
}

/** A refusal before any write: the HTTP status, code and sentence the route answers with. */
export interface PlaceRefusal { status: 400 | 409; code: 'VALIDATION_FAILED' | 'NOT_A_CONCEPT' | 'POSITION_TAKEN'; message: string }

/** The route's three pre-checks, in order: the blueprint place range, the blueprint's concept, the report_image duplicate. null = free. */
export async function checkPlace(db: Queryable, row: MediaRow): Promise<PlaceRefusal | null> {
  if (row.kind === 'blueprint') {
    if (!BLUEPRINT_PLACES.some((p) => p === row.position)) return { status: 400, code: 'VALIDATION_FAILED', message: 'Place must be 1 to 5' };
    const target = await db.query<{ role: string }>(`SELECT role FROM media_assets WHERE asset_id = $1`, [row.concept_asset_id]);
    if (target.rows[0]?.role !== 'concept') return { status: 409, code: 'NOT_A_CONCEPT', message: NOT_A_CONCEPT };
  }
  if (row.kind === 'report_image') {
    const dup = await db.query(
      `SELECT 1 FROM media_assets WHERE kind = 'report_image' AND scenario_key = $1 AND position = $2 AND rule IS NOT DISTINCT FROM $3::jsonb AND role = $4 LIMIT 1`,
      [row.scenario_key, row.position, row.rule_json, row.role],
    );
    if (dup.rows.length > 0) return { status: 409, code: 'POSITION_TAKEN', message: POSITION_TAKEN };
  }
  return null;
}

/** A taken blueprint place (index media_assets_blueprint_order), read before a batch so no row is written into a run that would stop on it.
 *  The route does not call it: there a taken place is the 23505 answer of storeMediaAsset (PLACE_TAKEN). */
export async function takenBlueprintPlace(db: Queryable, row: MediaRow): Promise<boolean> {
  if (row.kind !== 'blueprint') return false;
  const r = await db.query(`SELECT 1 FROM media_assets WHERE kind = 'blueprint' AND concept_asset_id = $1 AND position = $2 LIMIT 1`, [row.concept_asset_id, row.position]);
  return r.rows.length > 0;
}

/** task-126 C5 (scope ruling D): the stored concept a later blueprint links to, by its place (file names are not stored). The rule is passed
 *  as JSON.stringify(rule), as the route stores it. Read-only. */
export const FIND_STORED_CONCEPT_SQL =
  `SELECT asset_id, alt FROM media_assets WHERE role = 'concept' AND scenario_key = $1 AND rule IS NOT DISTINCT FROM $2::jsonb AND position = $3`;

export async function findStoredConcept(
  db: Queryable,
  at: { scenario_key: string; rule: Record<string, unknown> | null; position: number },
): Promise<Array<{ asset_id: string; alt: string }>> {
  const r = await db.query<{ asset_id: string; alt: string }>(FIND_STORED_CONCEPT_SQL, [at.scenario_key, at.rule === null ? null : JSON.stringify(at.rule), at.position]);
  return r.rows;
}

export type StoreFailureKind = 'commit_failed' | 'position_taken' | 'not_a_concept' | 'storage_session' | 'storage_upload_failed' | 'internal';
export type StoreResult =
  | { ok: true; assetId: string; path: string; mime: MediaMime; bytes: number }
  | { ok: false; kind: StoreFailureKind; cause: unknown; assetId: string };

type Tx = <T>(fn: (client: Queryable) => Promise<T>) => Promise<T>;
const sqlCode = (e: unknown): unknown => (e as { code?: unknown } | null)?.code;

/**
 * One row, its audit row and its stored object: the INSERT, writeAdminAudit and storage.upload in one transaction, in that order. A storage
 * failure inside rolls the row back; a throw after the upload returned (the COMMIT failed) removes the object best-effort; a storage timeout
 * removes the possibly-landed object best-effort. Each failure is typed for the caller; the log stages are the route's.
 */
export async function storeMediaAsset(p: { withTx: Tx; storage: MediaStorage; adminUid: string; row: MediaRow; reason: string; tag: string }): Promise<StoreResult> {
  const { row, storage, tag } = p;
  const assetId = randomUUID();
  const path = pathFor(row.kind, assetId, row.mime);
  let uploaded = false;
  try {
    await p.withTx(async (client) => {
      await client.query(
        `INSERT INTO media_assets (asset_id, kind, path, mime, bytes, alt, scenario_key, position, uploaded_by, role, rule, concept_asset_id) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)`,
        [assetId, row.kind, path, row.mime, row.bytes.length, row.alt, row.scenario_key, row.position, p.adminUid, row.role, row.rule_json, row.concept_asset_id],
      );
      await writeAdminAudit(
        {
          adminUid: p.adminUid,
          action: 'media_upload',
          targetUid: assetId,
          newValue: {
            kind: row.kind, path, mime: row.mime, bytes: row.bytes.length, alt: row.alt, scenario_key: row.scenario_key, position: row.position,
            uploaded_by: p.adminUid, role: row.role, rule: row.rule, concept_asset_id: row.concept_asset_id,
          },
          reason: p.reason,
        },
        client,
      );
      await storage.upload(path, row.bytes, row.mime);
      uploaded = true;
    });
  } catch (cause) {
    const fail = (kind: StoreFailureKind): StoreResult => ({ ok: false, kind, cause, assetId });
    if (uploaded) {
      // COMMIT failed after the object landed: the row is gone, so the object must go too.
      logError(tag, cause, { stage: 'media_upload_commit', asset_id: assetId });
      try {
        await storage.remove(path);
      } catch (removeErr) {
        logError(tag, removeErr, { stage: 'media_upload_compensate_failed', asset_id: assetId, path });
      }
      return fail('commit_failed');
    }
    if (sqlCode(cause) === '23505') return fail('position_taken');
    if (sqlCode(cause) === '23514') {
      // Migration 341's checks and trigger: a blueprint whose concept left the role concept between the precheck and the INSERT.
      logError(tag, cause, { stage: 'media_upload_check', asset_id: assetId, kind: row.kind });
      return fail('not_a_concept');
    }
    if (cause instanceof MediaStorageError) {
      if (cause.status === 401 || cause.status === 403) {
        logError(tag, cause, { stage: 'storage_session', asset_id: assetId, status: cause.status });
        return fail('storage_session');
      }
      logError(tag, cause, { stage: 'media_upload_storage', asset_id: assetId, status: cause.status });
      if (cause.status === null) {
        // A timeout does not cancel the HTTP upload (storage-js takes no AbortSignal), so the object may still land after the rollback:
        // remove it best-effort (code-reviewer F1, security F5). A failed remove is logged; the object is private and no row points to it.
        try {
          await storage.remove(path);
        } catch (removeErr) {
          logError(tag, removeErr, { stage: 'media_upload_timeout_orphan', asset_id: assetId, path });
        }
      }
      return fail('storage_upload_failed');
    }
    return fail('internal');
  }
  return { ok: true, assetId, path, mime: row.mime, bytes: row.bytes.length };
}
