// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md §6.5 (dated note 2026-12-10, task-485) and 11a.7 (MF-38: one image per option);
//            Spec 135 FE-42 (dated note 2026-12-09, items (1), (4), (5)); docs/specs/00-architecture/114_rls_policy_catalog.md §6 (dated note 2026-12-10).
//
// task-485 (MF-130), the customer picture read (PLAN-485-v8 §3). Each option's main picture is the picture tuner's own still of a row the operator
// saved (RR-0985), filed by picture place (option, house type, roof form; RR-0991) and chosen by corner lot, then the storeys of the option's best-fit
// max build, the count the option states (RR-1044, RR-1045, RR-1049, RR-0632), in the phone and the desktop framing separately (RR-0986 (3)). A best fit
// below the lowest declared set takes the lowest and one above the highest takes the highest (RR-1047 item 2, RR-1071 item 1): comparisons only.
// One read of the stored rows, the choice through select.ts, one batch of short-lived signed links (RR-0923 (a)), all under one deadline
// (media_storage_timeout_ms). Pictures never fail the page (fe.54): an ImageSelectError empties that option, any other failure gives {}; each is logged
// by stage, counts and ids, never a URL.
import cfg from '../../../scripts/surfaces/_schema/report-images.json';
import { readMediaLimits } from '@/lib/media/contract';
import { logError, logWarn } from '@/lib/logger';
import { ImageSelectError, selectImage, type ImageSet } from '@/lib/surfaces/report-images/select';
import type { ViewImage } from '@/lib/surfaces/report/core';

const TAG = '[report-pictures]';

/** The facts one option's main picture is chosen by. roof is the stored headline roof word (o3, o4, o8), null until task-132 and task-186 bind it. */
export interface PictureFacts { corner: boolean | null; storeys: number | null; frontage_m: number | null; lot_size_m2: number | null; roof: string | null }
/** paths, the link lifetime in seconds and the time limit in ms -> one signed link per path, null where it could not be signed. */
export type Signer = (paths: string[], ttlSeconds: number, timeoutMs: number) => Promise<Array<string | null>>;
export interface PictureOpts { caption: string; labelOf: (option: string) => string; now: () => number }
interface Queryable { query: (sql: string, params?: unknown[]) => Promise<{ rows: unknown[] }> }
interface PictureKey { key: string; option: string; form?: string; pick: string | null }

/** The declared storey sets (report-images.json storey_sets), lowest to highest. */
export const STOREY_SETS: readonly number[] = Object.freeze([...(cfg.storey_sets as number[])].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0)));
const KEYS = cfg.picture_keys as PictureKey[];

/** The nearest declared set: below the lowest -> the lowest, above the highest -> the highest, otherwise unchanged; null stays null. */
export function clampStoreys(n: number | null): number | null {
  if (n === null) return null;
  const lo = STOREY_SETS[0] as number;
  const hi = STOREY_SETS[STOREY_SETS.length - 1] as number;
  if (n < lo) return lo;
  if (n > hi) return hi;
  return n;
}

const numOrNull = (v: unknown): number | null => {
  if (v === null || v === undefined || v === '') return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
};
/** A whole count, else null (the page's int rule prints nothing for a non-whole or non-finite value). */
const wholeOrNull = (v: unknown): number | null => {
  const n = numOrNull(v);
  return n !== null && Number.isInteger(n) ? n : null;
};

/**
 * The picture facts of every option section (pure). valueOf(<option>.side.storeys) is the raw stored value of the field that option's storeys part
 * binds, read through the page's own gates (the option shown, the row computed), else null; corner is parcels.is_corner_lot as read.
 */
export function pictureFactsOf(lot: { columns: Record<string, unknown> }, valueOf: (key: string) => unknown, optionIds: readonly string[]): Record<string, PictureFacts> {
  const c = lot.columns.is_corner_lot;
  const corner = typeof c === 'boolean' ? c : null;
  const frontage = numOrNull(lot.columns.frontage_m);
  const size = numOrNull(lot.columns.lot_size_sqm);
  return Object.fromEntries(optionIds.map((o) => [o, { corner, storeys: wholeOrNull(valueOf(`${o}.side.storeys`)), frontage_m: frontage, lot_size_m2: size, roof: null }]));
}

/**
 * The picture place an option reads: a fixed key (o1, o2, o7's addition), the key of its roof form (o3, o4, o8; a null or unknown roof reads none),
 * none for a suite place until task-135 binds the suite storeys, and never a renovation scenario (task-138). Only keys of the option itself.
 */
export function mainKeyOf(option: string, facts: PictureFacts): string | null {
  const own = KEYS.filter((k) => k.option === option);
  const fixed = own.find((k) => k.pick === 'fixed');
  if (fixed) return fixed.key;
  if (own.some((k) => k.pick === 'roof')) return own.find((k) => k.pick === 'roof' && facts.roof !== null && k.form === facts.roof)?.key ?? null;
  return null;
}

/** The one read: the main rows of the report pictures under the keys the options name, in key and position order (media_assets_report_order). */
export const PICTURES_SQL = `SELECT asset_id, scenario_key, rule, position, alt, path FROM media_assets WHERE kind = 'report_image' AND role = 'main' AND scenario_key = ANY($1::text[]) ORDER BY scenario_key, position`;

interface MediaRow { asset_id: string; scenario_key: string; rule: Record<string, unknown> | null; position: number; alt: string; path: string }

/** Rows of one key grouped into sets by rule (a null rule is the place's default). */
const setsOf = (rows: MediaRow[]): ImageSet[] => {
  const by = new Map<string, ImageSet>();
  for (const r of rows) {
    const id = r.rule === null ? 'null' : JSON.stringify(Object.keys(r.rule).sort().map((k) => [k, (r.rule as Record<string, unknown>)[k]]));
    const set = by.get(id) ?? { rule: r.rule, images: [], role: 'main' as const };
    set.images.push({ asset_id: r.asset_id, alt: r.alt, position: Number(r.position) });
    by.set(id, set);
  }
  return [...by.values()];
};

class PicturesDeadline extends Error { constructor() { super('report pictures deadline'); this.name = 'PicturesDeadline'; } }

interface Chosen { option: string; phone: { asset_id: string; alt: string } | null; desktop: { asset_id: string; alt: string } | null }

async function readAndSign(db: Queryable, facts: Record<string, PictureFacts>, signer: Signer, opts: PictureOpts, keyOf: Record<string, string>, ttl: number, timeoutMs: number): Promise<Record<string, ViewImage>> {
  const keys = [...new Set(Object.values(keyOf))];
  const rows = (await db.query(PICTURES_SQL, [keys])).rows as MediaRow[];
  const pathOf = new Map(rows.map((r) => [r.asset_id, r.path]));
  const chosen: Chosen[] = [];
  for (const [option, key] of Object.entries(keyOf)) {
    const f = facts[option] as PictureFacts;
    const sets = setsOf(rows.filter((r) => r.scenario_key === key));
    const asked = { storeys: clampStoreys(f.storeys), corner: f.corner, frontage_m: f.frontage_m, lot_size_m2: f.lot_size_m2 };
    try {
      const phone = selectImage(sets, asked, undefined, cfg, 'phone');
      const desktop = selectImage(sets, asked, undefined, cfg, 'desktop');
      if (phone || desktop) chosen.push({ option, phone, desktop });
    } catch (err) {
      if (!(err instanceof ImageSelectError)) throw err;
      logError(TAG, new Error(`report_pictures_select ${option}: ${err.message}`), { stage: 'report_pictures_select', option, sets: sets.length });
    }
  }
  const paths = chosen.flatMap((c) => [c.phone, c.desktop]).filter((x): x is { asset_id: string; alt: string } => x !== null).map((x) => pathOf.get(x.asset_id) as string);
  if (paths.length === 0) return {};
  const links = await signer(paths, ttl, timeoutMs);
  const linkOf = new Map(paths.map((p, i) => [p, links[i] ?? null]));
  const expires_at = new Date(opts.now() + ttl * 1000).toISOString();
  const out: Record<string, ViewImage> = {};
  let unsigned = 0;
  for (const c of chosen) {
    // each frame on its own (departure ruling 6): a frame with no picture or no link is left out, and the option is left out only when both are
    const phoneSrc = c.phone ? linkOf.get(pathOf.get(c.phone.asset_id) as string) ?? null : null;
    const deskSrc = c.desktop ? linkOf.get(pathOf.get(c.desktop.asset_id) as string) ?? null : null;
    if (c.phone && phoneSrc === null) unsigned += 1;
    if (c.desktop && deskSrc === null) unsigned += 1;
    if (phoneSrc === null && deskSrc === null) continue;
    const image: ViewImage = { field: c.option, label: opts.labelOf(c.option), caption: opts.caption, expires_at };
    if (c.phone && phoneSrc !== null) Object.assign(image, { asset_id: c.phone.asset_id, alt: c.phone.alt, src: phoneSrc });
    if (c.desktop && deskSrc !== null) image.desktop = { asset_id: c.desktop.asset_id, alt: c.desktop.alt, src: deskSrc, expires_at };
    out[c.option] = image;
  }
  if (unsigned > 0) logWarn(TAG, 'pictures left out: not signed', { stage: 'report_pictures_sign', unsigned, signed: paths.length - unsigned });
  return out;
}

/**
 * The main pictures of a lot's options: Record<option id, ViewImage>, the desktop framing riding on the phone one, or alone when only a desktop picture
 * fits (departure ruling 6). An option names no key, or no picture fits either frame, or no link could be signed: it is left out (the MF-38 empty
 * state). Never throws.
 */
export async function readOptionPictures(db: Queryable, facts: Record<string, PictureFacts>, signer: Signer, opts: PictureOpts): Promise<Record<string, ViewImage>> {
  const keyOf: Record<string, string> = {};
  for (const [option, f] of Object.entries(facts)) {
    const key = mainKeyOf(option, f);
    if (key !== null) keyOf[option] = key;
  }
  if (Object.keys(keyOf).length === 0) return {};
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const limits = await readMediaLimits(db as never);
    const deadline = new Promise<never>((_, reject) => { timer = setTimeout(() => reject(new PicturesDeadline()), limits.storage_timeout_ms); });
    return await Promise.race([readAndSign(db, facts, signer, opts, keyOf, limits.signed_url_ttl_seconds, limits.storage_timeout_ms), deadline]);
  } catch (err) {
    const stage = err instanceof PicturesDeadline ? 'report_pictures_deadline' : 'report_pictures_read';
    // the error is logged by its name only: a storage error message may carry a link
    logError(TAG, new Error(`${stage}: ${err instanceof Error ? err.name : 'unknown'}`), { stage, options: Object.keys(keyOf).length });
    return {};
  } finally {
    if (timer !== undefined) clearTimeout(timer);
  }
}

/** The production signer, the report pictures' own (RR-0923 (a)); loaded on first use, so the pure facts above import no storage client. */
export const REPORT_SIGNER: Signer = async (paths, ttlSeconds, timeoutMs) => (await import('@/lib/supabase/report-media-signer')).signReportPaths(paths, ttlSeconds, timeoutMs);
