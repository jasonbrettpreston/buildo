// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md §6.5 (dated note 2026-11-09)
//            docs/specs/02-web-admin/33_web_admin_engineering_protocol.md §9 (client sort up to 200 rows)
//            docs/specs/00-architecture/114_rls_policy_catalog.md §6 (signed URLs through the list call)
//
// The admin media list: one owner-connection read capped at media_list_page_max, one batch sign call on
// the session client (TTL media_signed_url_ttl_seconds), per-row `signed_url: null` on failure and ONE
// logError (stage media_sign) per request. Rows are plain JSON (no Date) so the RSC page can pass them to
// a client island; display strings are built here, on the server. Same function serves the page and GET.
// task-485 (MF-130; RR-0991 "we need the option and house type (roof type) in some options"; RR-0874): each row also reads role, rule,
// concept_asset_id and its concept's alt, and shows its place, its kind (Main picture, 3D concept or Blueprint) and its set in words, from
// the picture place list (report-images.json picture_keys) and the admin content; a rule-less row reads Default and an unknown key shows as
// its raw text (never a throw). Sorted in the SQL, before the LIMIT, by the picture place list order, then corner, storeys and frame.

import { pool } from '@/lib/db/client';
import type { Queryable } from '@/lib/entitlements';
import { logError } from '@/lib/logger';
import { pathFor, readMediaLimits, type MediaKind, type MediaLimits, type MediaMime } from '@/lib/media/contract';
import { sessionMediaStorage, type MediaStorage } from '@/lib/media/storage';
import imagesJson from '../../../scripts/surfaces/_schema/report-images.json';
import listContent from '../../../scripts/surfaces/parcel_admin/F08/surfaces/admin_media.content.json';
import deleteContent from '../../../scripts/surfaces/parcel_admin/F08/surfaces/admin_media_delete.content.json';

type PictureKey = { key: string; words: string };
/** The closed picture place list, in its own order (option, then house type, then form; RR-0991). */
export const PICTURE_KEYS: readonly PictureKey[] = (imagesJson as unknown as { picture_keys: PictureKey[] }).picture_keys;
const WORDS: Record<string, string> = Object.fromEntries(PICTURE_KEYS.map((p) => [p.key, p.words]));
const C = listContent as Record<string, string>;
const D = deleteContent as Record<string, string>;

const TAG = '[lib/media/list]';

// A type alias (not an interface) so rows are assignable to Record<string, unknown> row props.
export type MediaListRow = {
  asset_id: string;
  kind: MediaKind;
  role: string;
  concept_asset_id: string | null;
  place_display: string;
  role_display: string;
  set_display: string;
  delete_display: string;
  scenario_key: string | null;
  position: number | null;
  alt: string;
  mime: MediaMime;
  bytes: number;
  bytes_display: string;
  created_at: string;
  created_display: string;
  signed_url: string | null;
};

export interface MediaListMeta {
  total: number;
  unsigned: number;
  cap: number;
  partial: boolean;
}

export interface MediaListResult {
  rows: MediaListRow[];
  meta: MediaListMeta;
}

export interface ListMediaDeps {
  db?: Queryable;
  limits?: MediaLimits;
  storage?: MediaStorage;
}

/** Decimal units, one decimal place above bytes: 1,900,000 → "1.9 MB". */
export function formatBytes(n: number): string {
  if (n < 1000) return `${n} B`;
  if (n < 1_000_000) return `${(n / 1000).toFixed(1)} KB`;
  return `${(n / 1_000_000).toFixed(1)} MB`;
}

/** "YYYY-MM-DD HH:MM UTC" (explicit zone: the server renders it, the viewer's zone is unknown). */
export function formatCreated(iso: string): string {
  return `${iso.slice(0, 10)} ${iso.slice(11, 16)} UTC`;
}

interface DbRow {
  asset_id: string;
  kind: MediaKind;
  role?: string | null;
  rule?: Record<string, unknown> | null;
  concept_asset_id?: string | null;
  concept_alt?: string | null;
  scenario_key: string | null;
  position: number | null;
  alt: string;
  mime: MediaMime;
  bytes: number;
  created_at: Date | string;
}

export async function listMedia(deps: ListMediaDeps = {}): Promise<MediaListResult> {
  const db = deps.db ?? pool;
  const limits = deps.limits ?? (await readMediaLimits(db));
  const cap = limits.list_page_max;
  const res = await db.query<DbRow>(
    `SELECT m.asset_id, m.kind, m.role, m.rule, m.concept_asset_id, c.alt AS concept_alt, m.scenario_key, m.position, m.alt, m.mime, m.bytes, m.created_at
       FROM media_assets m LEFT JOIN media_assets c ON c.asset_id = m.concept_asset_id
      ORDER BY array_position($2::text[], m.scenario_key), m.scenario_key, m.kind, m.role,
               (m.rule->>'corner') DESC NULLS FIRST, ((m.rule->>'storeys')::int) NULLS FIRST, (m.rule->>'frame') DESC NULLS FIRST,
               m.concept_asset_id, m.position, m.created_at
      LIMIT $1`,
    [cap, PICTURE_KEYS.map((p) => p.key)],
  );

  let urls: Array<string | null> = res.rows.map(() => null);
  if (res.rows.length > 0) {
    const paths = res.rows.map((r) => pathFor(r.kind, r.asset_id, r.mime));
    try {
      const storage = deps.storage ?? (await sessionMediaStorage(limits.storage_timeout_ms));
      urls = await storage.signMany(paths, limits.signed_url_ttl_seconds);
    } catch (cause) {
      urls = paths.map(() => null);
      logError(TAG, cause, { stage: 'media_sign', requested: paths.length, failed: paths.length });
      return build(res.rows, urls, cap, false);
    }
  }
  return build(res.rows, urls, cap, true);
}

/** The place in words: the picture place list's words, a blueprint's concept, or the raw key when it is not on the list (never a throw). */
function placeWords(r: DbRow): string {
  if (r.kind === 'blueprint') return `${C['admin_media.place.blueprint']} ${r.concept_alt ?? r.concept_asset_id ?? ''}`.trim();
  if (r.kind === 'ad_creative') return C['admin_media.place.ad_creative'] as string;
  return r.scenario_key === null ? '' : (WORDS[r.scenario_key] ?? r.scenario_key);
}

function roleWords(kind: MediaKind, role: string): string {
  if (kind === 'ad_creative') return C['admin_media.role.ad_creative'] as string;
  return C[`admin_media.role.${role}`] ?? role;
}

/** The set in words, for example "Corner lot · 3 storeys · Phone"; a rule-less picture reads Default; a blueprint reads its place. */
export function setWords(kind: MediaKind, rule: Record<string, unknown> | null, position: number | null): string {
  if (kind === 'blueprint') return `${C['admin_media.set.place']} ${position ?? ''}`.trim();
  if (kind === 'ad_creative') return '';
  if (rule === null || Object.keys(rule).length === 0) return C['admin_media.set.default'] as string;
  const parts: string[] = [];
  if (typeof rule.corner === 'boolean') parts.push(C[`admin_media.set.corner.${String(rule.corner)}`] as string);
  if (rule.storeys !== undefined) parts.push(`${String(rule.storeys)} ${C['admin_media.set.storeys']}`);
  if (rule.lot_size_band !== undefined) parts.push(C[`admin_media.set.band.${String(rule.lot_size_band)}`] ?? String(rule.lot_size_band));
  if (rule.frontage_band !== undefined) parts.push(String(rule.frontage_band));
  if (rule.frame !== undefined) parts.push(C[`admin_media.set.frame.${String(rule.frame)}`] ?? String(rule.frame));
  return parts.join(' · ');
}

function build(dbRows: DbRow[], urls: Array<string | null>, cap: number, logPartial: boolean): MediaListResult {
  const rows = dbRows.map((r, i): MediaListRow => {
    const created_at = r.created_at instanceof Date ? r.created_at.toISOString() : new Date(r.created_at).toISOString();
    const bytes = Number(r.bytes);
    const role = r.role ?? 'main';
    return {
      asset_id: r.asset_id,
      kind: r.kind,
      role,
      concept_asset_id: r.concept_asset_id ?? null,
      place_display: placeWords(r),
      role_display: roleWords(r.kind, role),
      set_display: setWords(r.kind, r.rule ?? null, r.position),
      delete_display: role === 'concept' ? (D['admin_media_delete.help.concept'] as string) : (D['admin_media_delete.help.picture'] as string),
      scenario_key: r.scenario_key,
      position: r.position === null ? null : Number(r.position),
      alt: r.alt,
      mime: r.mime,
      bytes,
      bytes_display: formatBytes(bytes),
      created_at,
      created_display: formatCreated(created_at),
      signed_url: urls[i] ?? null,
    };
  });
  const unsigned = rows.filter((r) => r.signed_url === null).length;
  if (logPartial && unsigned > 0) {
    logError(TAG, new Error('signed URL batch partially failed'), {
      stage: 'media_sign',
      requested: rows.length,
      failed: unsigned,
    });
  }
  return { rows, meta: { total: rows.length, unsigned, cap, partial: rows.length === cap } };
}
