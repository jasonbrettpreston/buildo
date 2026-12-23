// 🔗 SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md §6.5 (dated note 2026-11-09)
//             docs/specs/00-architecture/114_rls_policy_catalog.md §6 (dated note 2026-11-09)
//             docs/specs/02-web-admin/33_web_admin_engineering_protocol.md §8 + §8.1 + §11 + §13
//             docs/specs/02-web-admin/35_web_admin_state_architecture.md §7.1 + §7.3
//
// Admin media library (MF-37; plan ~/Buildo-scratch/mcfrontend/MF-37/plan.v3.md §3.3):
//   GET  — the list (src/lib/media/list.ts; the RSC page calls the same function). Cache-Control private.
//   POST — upload one image: content-length precheck (413) → JSON → contract validator (400) → strict
//          decode (400) → size (413) → duplicate (scenario_key, NULL rule, position) precheck (409) →
//          breadcrumb + track (intent) → withTransaction { INSERT, writeAdminAudit, storage upload }.
//          Storage failure inside the transaction rolls the row back (502, or 403 when the storage call
//          itself was refused 401/403). A throw after the upload returned (COMMIT failed) removes the object
//          best-effort. 23505 → 409 POSITION_TAKEN (a race the precheck lost; not an error log).
// Auth: verifyAdminAuth FIRST line; mutations need authMethod === 'session' (audit admin_uid is a UUID FK).
// Failed attempts are not audit rows; they are logError/track(result:'error') only.
// task-485 (MF-130; RR-0874 three kinds of picture, RR-0991 the picture place): the row's role and rule are built on the server (roleOf and
// buildRule, src/lib/media/rule.ts; never client JSON); the duplicate precheck is (scenario_key, rule IS NOT DISTINCT FROM, role, position)
// for report_image only; a blueprint names its concept (a row of role concept, else 409 NOT_A_CONCEPT) and its place 1 to 5 (else 400), and
// relies on migration 341's unique index for a taken place (23505 → 409 POSITION_TAKEN); a 23514 from the 341 checks maps to NOT_A_CONCEPT.
// task-126 (C3, dated 2026-12-22; RR-1329): the row values, the three place checks and the transaction { INSERT, writeAdminAudit, storage upload }
// with its compensation and log stages moved unchanged to src/lib/media/write.ts (buildMediaRow, checkPlace, storeMediaAsset), which the admin
// batch import (scripts/surfaces/media-import.ts) also writes through; this route maps the typed result to today's HTTP bodies.

import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import * as Sentry from '@sentry/nextjs';
import { withApiEnvelope } from '@/lib/api/with-api-envelope';
import { sessionRequired, unauthorized } from '@/lib/admin/admin-responses';
import { verifyAdminAuth } from '@/lib/auth/verify-admin';
import { pool, withTransaction } from '@/lib/db/client';
import { ok, err } from '@/features/leads/api/envelope';
import { badRequestZod, internalError } from '@/features/leads/api/error-mapping';
import { logInfo } from '@/lib/logger';
import { track } from '@/lib/admin/analytics';
import { hashAdminUid } from '@/lib/media/hash-admin-uid';
import {
  MediaDecodeError,
  decodeDataUrl,
  maxRequestBytes,
  readMediaLimits,
  requestValidator,
} from '@/lib/media/contract';
import { listMedia } from '@/lib/media/list';
import { sessionMediaStorage } from '@/lib/media/storage';
import { NOT_A_CONCEPT, PLACE_TAKEN, POSITION_TAKEN, buildMediaRow, checkPlace, storeMediaAsset } from '@/lib/media/write';
import { MediaListMetaSchema, MediaListResponseSchema, MediaUploadResponseSchema } from './types';

export const maxDuration = 30;

const TAG = '[api/admin/media]';
const ACTION = 'media_upload';
const TARGET = 'media_assets';


/** 411: the upload needs a numeric Content-Length (outside the envelope helper's status union; same body shape). */
function lengthRequired(): NextResponse {
  return NextResponse.json(
    { data: null, error: { code: 'LENGTH_REQUIRED', message: 'The upload needs a Content-Length header' }, meta: null },
    { status: 411 },
  );
}

/** 413 is outside the envelope helper's status union; same body shape. */
function tooLarge(): NextResponse {
  return NextResponse.json(
    { data: null, error: { code: 'FILE_TOO_LARGE', message: 'The file is larger than the upload limit' }, meta: null },
    { status: 413 },
  );
}


export const GET = withApiEnvelope(async function GET(request: NextRequest) {
  // Spec 33 §8 admin auth boundary — FIRST line.
  const adminCtx = await verifyAdminAuth(request);
  if (!adminCtx) return unauthorized();

  const t0 = Date.now();
  try {
    const limits = await readMediaLimits(pool);
    const { rows, meta } = await listMedia({ db: pool, limits });
    logInfo(TAG, 'media list read', { rows: rows.length, unsigned: meta.unsigned, duration_ms: Date.now() - t0 });
    const res = ok(MediaListResponseSchema.parse(rows), MediaListMetaSchema.parse(meta));
    res.headers.set('Cache-Control', `private, max-age=${limits.list_cache_seconds}`);
    return res;
  } catch (cause) {
    return internalError(cause, { route: 'GET /api/admin/media' });
  }
});

export const POST = withApiEnvelope(async function POST(request: NextRequest) {
  // Spec 33 §8 admin auth boundary — FIRST line (CSRF Origin gate inside the guard).
  const adminCtx = await verifyAdminAuth(request);
  if (!adminCtx) return unauthorized();
  // Spec 33 section 8.1: shared credentials cannot be audited (admin_audit_log.admin_uid is a UUID FK).
  if (adminCtx.authMethod !== 'session') return sessionRequired(adminCtx, '/api/admin/media');

  const t0 = Date.now();
  const distinctId = hashAdminUid(adminCtx.uid);
  const outcome = (result: 'ok' | 'error', reason: string | null) =>
    void track(distinctId, 'admin_action_performed', {
      action: ACTION,
      target: TARGET,
      auth_method: adminCtx.authMethod,
      result,
      reason,
      duration_ms: Date.now() - t0,
    });

  const limits = await readMediaLimits(pool);
  // Security OUTPUT seat F2: a missing or non-numeric Content-Length is refused (411) so the JSON parse below never reads an uncapped body.
  const header = request.headers.get('content-length');
  const declared = header === null || header.trim() === '' ? Number.NaN : Number(header);
  if (!Number.isFinite(declared) || declared < 0) return lengthRequired();
  if (declared > maxRequestBytes(limits)) return tooLarge();

  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return err('INVALID_JSON', 'Request body is not valid JSON', 400);
  }
  const parsed = requestValidator.safeParse(raw);
  if (!parsed.success) return badRequestZod(parsed.error);
  const body = parsed.data;

  let decoded: ReturnType<typeof decodeDataUrl>;
  try {
    decoded = decodeDataUrl(body.file);
  } catch (e) {
    if (e instanceof MediaDecodeError) return err('INVALID_FILE', `The file is not a valid image (${e.reason})`, 400);
    throw e;
  }
  if (decoded.bytes.length > limits.max_bytes) return tooLarge();

  const row = buildMediaRow(body, decoded);
  const refused = await checkPlace(pool, row);
  if (refused) return err(refused.code, refused.message, refused.status);

  const storage = await sessionMediaStorage(limits.storage_timeout_ms);

  // Spec 35 §7.1 — breadcrumb + track BEFORE the write (intent capture).
  Sentry.addBreadcrumb({ category: 'admin_action', message: ACTION, data: { target: TARGET, kind: body.kind } });
  void track(distinctId, 'admin_action_performed', { action: ACTION, target: TARGET, auth_method: adminCtx.authMethod });

  const stored = await storeMediaAsset({ withTx: withTransaction, storage, adminUid: adminCtx.uid, row, reason: 'admin media upload', tag: TAG });
  if (!stored.ok) {
    outcome('error', stored.kind);
    if (stored.kind === 'commit_failed') return err('INTERNAL_ERROR', 'The upload could not be saved', 500);
    if (stored.kind === 'position_taken') return err('POSITION_TAKEN', body.kind === 'blueprint' ? PLACE_TAKEN : POSITION_TAKEN, 409);
    if (stored.kind === 'not_a_concept') return err('NOT_A_CONCEPT', NOT_A_CONCEPT, 409);
    if (stored.kind === 'storage_session') return err('STORAGE_SESSION_REQUIRED', 'Storage refused the session; sign in again', 403);
    if (stored.kind === 'storage_upload_failed') return err('STORAGE_UPLOAD_FAILED', 'The file could not be stored', 502);
    return internalError(stored.cause, { route: 'POST /api/admin/media', asset_id: stored.assetId });
  }
  const { assetId, path } = stored;

  outcome('ok', null);
  logInfo(TAG, 'media uploaded', { asset_id: assetId, kind: body.kind, bytes: decoded.bytes.length, duration_ms: Date.now() - t0 });
  return ok(
    MediaUploadResponseSchema.parse({ asset_id: assetId, kind: body.kind, path, mime: decoded.mime, bytes: decoded.bytes.length }),
  );
});
