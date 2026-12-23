// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md 11a.7 (dated note 2026-12-22, task-126) and §6.5 (dated note 2026-11-09)
//
// task-126 (GAP.2 Pictures in; RR-1264 "they just need to be opened with the right best fit size"; RR-1269 "this will be the nomenclature
// for the saved iamge file names"; RR-1329 "yes re-use existing components and never build any component from scratch unless no
// alternatives exist"). The admin batch import of report pictures, run with `npx tsx scripts/surfaces/media-import.ts`:
//   (default)  dry run: reads --from (outside the repo), parses every name, validates every row with the upload contract and the magic
//              bytes, prints one line per file, the concept grid and the result. Needs no database.
//   --export   --from originals --out folder (both outside the repo): rotate, fit inside the long side and WebP at the rules' quality;
//              renames legacy names; writes export-report.json once, last. Source files are never touched.
//   --write    signs in as the operator (--admin-email, password from the terminal with echo off), checks profiles.is_admin, reads the
//              stored limits, pre-checks EVERY file and place (any refusal refuses the whole run before any write), then loads main and
//              side, concepts, blueprints, each through src/lib/media/write.ts (the upload route's own row, audit row and transaction).
//   --skip-taken  a taken place prints SKIP instead of refusing the run (a re-run after a stop); never overwrites.
// Exit 0 clean, 1 on any refusal or stop, 2 on usage or environment errors. Prints no credential value. Data: media-import-rules.json.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CONTRACT, MediaDecodeError, decodeDataUrl, requestValidator, type MediaMime, type MediaUploadBody } from '@/lib/media/contract';
import type { Queryable } from '@/lib/entitlements';
import type { MediaStorage } from '@/lib/media/storage';
import { buildMediaRow, checkPlace, findStoredConcept, storeMediaAsset, takenBlueprintPlace, type MediaRow } from '@/lib/media/write';
import { outsideRepo, sha256 } from './report-pictures';
import RULES from './media-import-rules.json';
import IMAGES from './_schema/report-images.json';
import SEED from '../seeds/logic_variables.json';

export type PictureKey = { key: string; option: string; house_type: string; form: string; view?: string; words: string };
export const KEYS = IMAGES.picture_keys as PictureKey[];
const TOOL = 'scripts/surfaces/media-import.ts';
// A stand-in concept id for the contract check of a blueprint before its concept is known (dry run, or a concept loaded in the same run).
const PENDING_CONCEPT = '00000000-0000-4000-8000-000000000000';

/* ------------------------------------------------------------------ names ------------------------------------------------------------------ */
export type ConceptName = { kind: 'concept'; option: string; house: string; form: string; corner: boolean; storeys: number; band: string; position: number; style: string };
export type BlueprintName = { kind: 'blueprint'; concept: ConceptName; place: number };
export type NameResult =
  | { ok: true; name: ConceptName | BlueprintName; stem: string; ext: string; mime: MediaMime; notes: string[] }
  | { ok: false; reason: string };

/** The options a legacy house-form stem can mean: the keys with no view naming that house type and form (derived, no literal table). */
export function legacyOptions(house: string, form: string, keys: readonly PictureKey[] = KEYS): string[] {
  return keys.filter((k) => !k.view && k.house_type === house && k.form === form).map((k) => k.option);
}

/** The canonical stem (no extension) of a parsed name. */
export function stemOf(n: ConceptName | BlueprintName): string {
  const S = RULES.names.separator;
  if (n.kind === 'blueprint') return `blueprint${S}${stemOf(n.concept).slice(`concept${S}`.length)}${S}b${n.place}`;
  const lot = n.corner ? 'corner' : 'interior';
  return ['concept', n.option, `${n.house}${RULES.names.house_form_joiner}${n.form}`, lot, `${n.storeys}${RULES.names.storeys_suffix}`, n.band, `p${n.position}-${n.style}`].join(S);
}

function parseConceptParts(parts: string[], keys: readonly PictureKey[], notes: string[]): ConceptName | string {
  let option: string;
  let rest: string[];
  if (parts.length === 6) {
    const [house, form] = (parts[1] ?? '').split(RULES.names.house_form_joiner);
    const opts = house && form ? legacyOptions(house, form, keys) : [];
    if (opts.length !== 1) return opts.length === 0 ? `${parts[1]} matches no picture place in report-images.json` : `${parts[1]} matches ${opts.length} options (${opts.join(', ')}); name the option`;
    option = opts[0] as string; // length checked just above: exactly one option
    rest = parts.slice(1);
    notes.push(`${option} added (legacy name)`);
  } else if (parts.length === 7) {
    option = parts[1] as string; // length 7 checked: parts[1] exists
    rest = parts.slice(2);
  } else return 'the name does not parse (concept__<option>__<house>-<form>__<corner|interior>__<N>storey__<band>__p<position>-<style>)';
  const [hf, lot, st, band, ps] = rest as [string, string, string, string, string]; // rest has 5 parts in both branches above
  const [house, form, extra] = hf.split(RULES.names.house_form_joiner);
  if (!house || !form || extra !== undefined) return `${hf} is not <house>-<form>`;
  if (!(lot in RULES.names.lots)) return `${lot} is not corner or interior`;
  const sm = new RegExp(`^(\\d+)${RULES.names.storeys_suffix}$`).exec(st);
  if (!sm) return `${st} is not <N>storey`;
  if (!IMAGES.bands.lot_size.ids.includes(band)) return `the band ${band} is outside report-images.json (${IMAGES.bands.lot_size.ids.join(', ')})`;
  const pm = /^p(\d+)-(.+)$/.exec(ps);
  if (!pm) return `${ps} is not p<position>-<style>`;
  const position = Number(pm[1]);
  const { min, max } = RULES.names.concept_positions;
  if (position < min || position > max) return `concept position ${position} is outside ${min} to ${max}`;
  if (!keys.some((k) => !k.view && k.option === option && k.house_type === house && k.form === form)) return `${option} ${house} ${form} is not a picture place in report-images.json`;
  return { kind: 'concept', option, house, form, corner: RULES.names.lots[lot as keyof typeof RULES.names.lots], storeys: Number(sm[1]), band, position, style: pm[2] as string }; // pm matched: group 2 exists
}

/** One file name to its parsed form, after the rename rule (legacy option, doubled extension), or the refusal by name. */
export function parseName(file: string, keys: readonly PictureKey[] = KEYS): NameResult {
  const N = RULES.names;
  if (file.startsWith(N.pasted_prefix)) return { ok: false, reason: 'the unnamed pasted picture: rename it by hand' };
  if (file.startsWith(N.copy_prefix)) return { ok: false, reason: 'a "Copy of" name is never loaded' };
  const notes: string[] = [];
  const lower = file.toLowerCase();
  let stem: string;
  let ext: string;
  const doubled = N.doubled_extensions.find((d) => lower.endsWith(d));
  if (doubled) {
    stem = file.slice(0, -doubled.length);
    ext = doubled.slice(doubled.lastIndexOf('.'));
    notes.push('doubled extension normalised');
  } else {
    ext = path.extname(lower);
    stem = file.slice(0, file.length - ext.length);
  }
  const mime = (N.extensions as Record<string, string>)[ext] as MediaMime | undefined;
  if (!mime) return { ok: false, reason: `the extension ${ext || '(none)'} is not ${Object.keys(N.extensions).join(', ')}` };
  const parts = stem.split(N.separator);
  if (parts[0] === 'concept') {
    const c = parseConceptParts(parts, keys, notes);
    return typeof c === 'string' ? { ok: false, reason: c } : { ok: true, name: c, stem: stemOf(c), ext, mime, notes };
  }
  if (parts[0] === 'blueprint') {
    const bm = /^b(\d+)$/.exec(parts.at(-1) ?? '');
    if (!bm) return { ok: false, reason: 'a blueprint name ends __b<place>' };
    const c = parseConceptParts(['concept', ...parts.slice(1, -1)], keys, notes);
    if (typeof c === 'string') return { ok: false, reason: c };
    const place = Number(bm[1]);
    const { min, max } = N.blueprint_places;
    if (place < min || place > max) return { ok: false, reason: `blueprint place ${place} is outside ${min} to ${max}` };
    const b: BlueprintName = { kind: 'blueprint', concept: c, place };
    return { ok: true, name: b, stem: stemOf(b), ext, mime, notes };
  }
  return { ok: false, reason: 'the name does not parse (concept__… or blueprint__…)' };
}

/* ------------------------------------------------------------------ the plan --------------------------------------------------------------- */
// task-126 fix review#1 (dated 2026-12-23): refusal = a by-name refusal found while listing (a manifest name that is not a plain file name, or a file
// whose real path leaves the folder); planFiles and runExport refuse it first and nothing is read. review#2: sha256 and bytes are what the picture
// tool wrote for the row (report-pictures.ts main and --side); planFiles refuses a file that differs.
export type InputFile = { file: string; bytes: Buffer | null; manifest?: ManifestRow | undefined; refusal?: string | undefined };
export type ManifestRow = { file: string; sha256: string; bytes: number; side?: boolean; upload: { kind: 'report_image'; role: 'main'; scenario_key: string; corner: boolean; storeys: number; frame: string; alt: string } };
export type PlanRow = {
  file: string; group: 'main' | 'concept' | 'blueprint'; body: MediaUploadBody; decoded: { mime: MediaMime; bytes: Buffer }; sha: string;
  place: string; notes: string[]; concept?: ConceptName; conceptStem?: string; style?: string; words: string;
};
export type Refusal = { file: string; reason: string };
export type Plan = { rows: PlanRow[]; refused: Refusal[] };

const wordsOf = (key: string): string => KEYS.find((k) => k.key === key)?.words ?? key;
const keyOf = (c: ConceptName): string => `${c.option}/${c.house}/${c.form}`;
export const conceptAlt = (c: ConceptName): string =>
  `${wordsOf(keyOf(c))} · ${c.corner ? 'Corner lot' : 'Interior lot'} · ${c.storeys} storeys · ${c.band} · ${c.style}`;
/** The style word a stored concept alt ends with (the alt this tool writes). */
export const styleOfAlt = (alt: string): string => alt.split(' · ').at(-1) ?? '';

/** Every input to a row or a refusal: the names, the sha256 copies, the contract, the magic bytes, the limit and two files at one place. */
export function planFiles(inputs: readonly InputFile[], limit: number, keys: readonly PictureKey[] = KEYS): Plan {
  const refused: Refusal[] = [];
  const shaOf = new Map<string, string>();
  // task-126 C6: manifest rows are the picture tool's own files, placed by their upload (a side still serves four places), so only named files are
  // compared by sha256.
  for (const f of inputs) if (f.bytes && !f.manifest) shaOf.set(f.file, sha256(f.bytes));
  const byName = [...inputs].sort((a, b) => a.file.localeCompare(b.file));
  const plainOf = new Map<string, string>();
  for (const f of byName) {
    const s = shaOf.get(f.file);
    if (s === undefined) continue;
    const first = byName.find((g) => shaOf.get(g.file) === s && !g.file.startsWith(RULES.names.copy_prefix)) ?? byName.find((g) => shaOf.get(g.file) === s);
    if (first && first.file !== f.file) plainOf.set(f.file, first.file);
  }
  const rows: PlanRow[] = [];
  for (const f of byName) {
    const refuse = (reason: string) => refused.push({ file: f.file, reason });
    if (f.refusal) { refuse(f.refusal); continue; }
    if (!f.bytes) { refuse('the file could not be read'); continue; }
    if (f.manifest && (f.bytes.length !== f.manifest.bytes || sha256(f.bytes) !== f.manifest.sha256)) {
      refuse('the file is not the one the picture tool wrote: its sha256 and bytes differ from manifest.json');
      continue;
    }
    const plain = plainOf.get(f.file);
    const named = f.manifest ? null : parseName(f.file, keys);
    if (named && !named.ok) { refuse(plain ? `${named.reason}; same picture as ${plain}` : named.reason); continue; }
    if (plain) { refuse(`the same picture as ${plain}`); continue; }
    let body: Record<string, unknown>;
    let mime: MediaMime;
    let row: Omit<PlanRow, 'body' | 'decoded' | 'sha'>;
    if (f.manifest) {
      mime = 'image/png';
      const u = f.manifest.upload;
      body = { ...u, position: RULES.main_position };
      row = { file: f.file, group: 'main', place: `main|${u.scenario_key}|${u.corner}|${u.storeys}|${u.frame}|${RULES.main_position}`, notes: [], words: wordsOf(u.scenario_key) };
    } else {
      const n = named as Extract<NameResult, { ok: true }>; // not null: f.manifest is unset here, so parseName ran; ok checked above
      mime = n.mime;
      const c = n.name.kind === 'concept' ? n.name : n.name.concept;
      if (n.name.kind === 'concept') {
        body = { kind: 'report_image', role: 'concept', scenario_key: keyOf(c), corner: c.corner, storeys: c.storeys, lot_size_band: c.band, position: c.position, alt: conceptAlt(c) };
        row = { file: f.file, group: 'concept', place: `concept|${keyOf(c)}|${c.corner}|${c.storeys}|${c.band}|${c.position}`, notes: n.notes, concept: c, style: c.style, words: wordsOf(keyOf(c)) };
      } else {
        const conceptStem = stemOf(c);
        body = { kind: 'blueprint', concept_asset_id: PENDING_CONCEPT, position: n.name.place, alt: `Blueprint ${n.name.place} of ${conceptAlt(c)}` };
        row = { file: f.file, group: 'blueprint', place: `blueprint|${conceptStem}|${n.name.place}`, notes: n.notes, concept: c, conceptStem, style: c.style, words: wordsOf(keyOf(c)) };
      }
    }
    body.file = `data:${mime};base64,${f.bytes.toString('base64')}`;
    const parsed = requestValidator.safeParse(body);
    if (!parsed.success) {
      refuse(`the upload contract refuses it: ${parsed.error.issues.map((i) => `${i.path.join('.') || 'body'} ${i.message}`).join('; ')}`);
      continue;
    }
    let decoded: { mime: MediaMime; bytes: Buffer };
    try {
      decoded = decodeDataUrl(parsed.data.file);
    } catch (e) {
      if (!(e instanceof MediaDecodeError)) throw e;
      refuse(`the bytes fail the image check for ${mime} (${e.reason})`);
      continue;
    }
    if (decoded.bytes.length > limit) { refuse(`${fmt(decoded.bytes.length)} bytes is over the limit of ${fmt(limit)}`); continue; }
    rows.push({ ...row, body: parsed.data, decoded, sha: shaOf.get(f.file) ?? sha256(f.bytes) }); // a manifest row is not in shaOf (C6)
  }
  const seen = new Map<string, PlanRow[]>();
  for (const r of rows) seen.set(r.place, [...(seen.get(r.place) ?? []), r]);
  const kept: PlanRow[] = [];
  for (const group of seen.values()) {
    if (group.length === 1) { kept.push(...group); continue; }
    const names = group.map((r) => r.file).join(' and ');
    for (const r of group) refused.push({ file: r.file, reason: `two pictures at one place (${names}); rename one (for example to another p number) and run again` });
  }
  const order = { main: 0, concept: 1, blueprint: 2 } as const;
  kept.sort((a, b) => order[a.group] - order[b.group] || a.file.localeCompare(b.file));
  return { rows: kept, refused: refused.sort((a, b) => a.file.localeCompare(b.file)) };
}

/* ------------------------------------------------------------------ text ------------------------------------------------------------------- */
export const fmt = (n: number): string => n.toLocaleString('en-US');

function ruleText(b: MediaUploadBody): string {
  const parts: string[] = [];
  if (b.corner !== undefined) parts.push(`corner:${b.corner}`);
  if (b.storeys !== undefined) parts.push(`storeys:${b.storeys}`);
  if (b.frame !== undefined) parts.push(`frame:${b.frame}`);
  if (b.lot_size_band !== undefined) parts.push(`lot_size_band:${b.lot_size_band}`);
  return `{${parts.join(', ')}}`;
}

/** The LOAD line of one row. */
export function loadLine(r: PlanRow): string {
  const b = r.body;
  const what = r.group === 'blueprint'
    ? `blueprint place ${b.position} of ${r.conceptStem} (concept to be resolved at write)`
    : `report_image ${b.role ?? 'main'} ${b.scenario_key} ${ruleText(b)} position ${b.position}`;
  return `LOAD   ${r.file} -> ${what}, alt "${b.alt}", ${r.decoded.mime} ${fmt(r.decoded.bytes.length)} bytes${r.notes.length ? ` (${r.notes.join('; ')})` : ''}`;
}

/** The concept grid of each picture place with concepts: every cell with its count; empty and short cells say what the report shows. */
export function conceptGrid(rows: readonly PlanRow[]): string[] {
  const out: string[] = [];
  const byKey = new Map<string, PlanRow[]>();
  for (const r of rows) if (r.group === 'concept') byKey.set(r.body.scenario_key as string, [...(byKey.get(r.body.scenario_key as string) ?? []), r]); // a concept body always names its scenario_key
  for (const [key, rs] of byKey) {
    out.push(`Concept grid, ${wordsOf(key)}: cell | pictures`);
    const count = (corner: boolean, storeys: number, band: string) => rs.filter((r) => r.body.corner === corner && r.body.storeys === storeys && r.body.lot_size_band === band).length;
    const most = Math.max(...IMAGES.storey_sets.flatMap((s) => [true, false].flatMap((c) => IMAGES.bands.lot_size.ids.map((b) => count(c, s, b)))));
    for (const storeys of IMAGES.storey_sets) {
      const cells = [false, true].flatMap((corner) => IMAGES.bands.lot_size.ids.map((band) => ({ corner, band, n: count(corner, storeys, band) })));
      if (cells.every((c) => c.n === 0)) { out.push(`(every ${storeys}-storey cell) | 0  empty: a lot in this cell shows no concepts window; its main and side pictures are untouched`); continue; }
      for (const c of cells) {
        const cell = `${c.corner ? 'corner' : 'interior'}, ${storeys} storeys, ${c.band} | ${c.n}`;
        if (c.n === 0) out.push(`${cell}  empty: a lot in this cell shows no concepts window; its main and side pictures are untouched`);
        else if (c.n < most) out.push(`${cell}  short: the concepts window shows the ${c.n} it has`);
        else out.push(cell);
      }
    }
  }
  return out;
}

/** The whole dry-run text and its exit code (0 clean, 1 any refusal). */
export function dryRunText(plan: Plan, from: string, limit: number, total: number): { lines: string[]; code: 0 | 1 } {
  const lines = [`media-import (dry run, nothing is written): from ${from}, ${total} files; limit ${fmt(limit)} bytes (seed default; the stored value is read at write)`];
  for (const r of plan.rows) lines.push(loadLine(r));
  for (const f of plan.refused) lines.push(`REFUSE ${f.file}: ${f.reason}`);
  lines.push(...conceptGrid(plan.rows));
  const bps = plan.rows.filter((r) => r.group === 'blueprint').length;
  lines.push(bps === 0 ? 'Blueprints: 0. None is needed; a concept with none shows no Build chip (RR-1323).' : `Blueprints: ${bps}.`);
  lines.push('Not checked in a dry run: places taken in the store, stored concepts and the stored size limit; --write checks them for every file before any write and refuses the whole run.');
  const code = plan.refused.length ? 1 : 0;
  lines.push(`Result: ${plan.rows.length} to load, ${plan.refused.length} refused. ${code ? 'Fix the refused files and run again.' : 'Run with --write to load (test stack first; dev only on the operator\'s typed GO, task-544).'} Exit ${code}.`);
  return { lines, code };
}

/* ------------------------------------------------------------------ --write ---------------------------------------------------------------- */
export type WriteDeps = {
  db: Queryable;
  withTx: <T>(fn: (client: Queryable) => Promise<T>) => Promise<T>;
  storage: MediaStorage;
  adminUid: string;
  maxBytes: number;
  skipTaken: boolean;
  print: (line: string) => void;
  writeRecord: (record: unknown) => void;
  from: string;
  now: () => string;
};

type Written = { file: string; asset_id: string; path: string };

/** The full pre-pass, then the load in order; any pre-pass refusal refuses the whole run before any write. Returns the exit code. */
export async function runWrite(plan: Plan, d: WriteDeps): Promise<0 | 1 | 2> {
  if (plan.refused.length) {
    for (const f of plan.refused) d.print(`REFUSE ${f.file}: ${f.reason}`);
    d.print(`Result: the whole run is refused before any write (${plan.refused.length} refused). Exit 1.`);
    return 1;
  }
  const refused: Refusal[] = [];
  const skipped: string[] = [];
  const toLoad: Array<{ r: PlanRow; row: MediaRow }> = [];
  const runConcepts = new Set(plan.rows.filter((r) => r.group === 'concept').map((r) => (r.concept ? stemOf(r.concept) : '')));
  for (const r of plan.rows) {
    if (r.decoded.bytes.length > d.maxBytes) { refused.push({ file: r.file, reason: `${fmt(r.decoded.bytes.length)} bytes is over the stored limit of ${fmt(d.maxBytes)}` }); continue; }
    const row = buildMediaRow(r.body, r.decoded);
    if (r.group === 'blueprint') {
      if (runConcepts.has(r.conceptStem ?? '')) { toLoad.push({ r, row }); continue; }
      // task-126 C5 (scope ruling D): a blueprint whose concept is not in the run takes the stored concept at the concept's place.
      const c = r.concept as ConceptName; // every blueprint row carries its parsed concept (planFiles)
      const found = await findStoredConcept(d.db, { scenario_key: keyOf(c), rule: { corner: c.corner, storeys: c.storeys, lot_size_band: c.band }, position: c.position });
      if (found.length !== 1) { refused.push({ file: r.file, reason: found.length === 0 ? `its concept ${r.conceptStem} is in neither the run nor the store` : `${found.length} stored concepts stand at its concept's place; the tool never guesses` }); continue; }
      const stored = found[0] as { asset_id: string; alt: string }; // length 1 checked just above
      if (styleOfAlt(stored.alt) !== c.style) { refused.push({ file: r.file, reason: `its style ${c.style} differs from the stored concept's alt "${stored.alt}"` }); continue; }
      const linked: MediaRow = { ...row, concept_asset_id: stored.asset_id };
      const answer = await checkPlace(d.db, linked);
      if (answer) { refused.push({ file: r.file, reason: answer.message }); continue; }
      if (await takenBlueprintPlace(d.db, linked)) {
        if (d.skipTaken) skipped.push(r.file);
        else refused.push({ file: r.file, reason: 'the blueprint place is taken in the store (a re-run after a stop: --skip-taken)' });
        continue;
      }
      toLoad.push({ r, row: linked });
      continue;
    }
    const answer = await checkPlace(d.db, row);
    if (answer?.code === 'POSITION_TAKEN' && d.skipTaken) { skipped.push(r.file); continue; }
    if (answer) { refused.push({ file: r.file, reason: answer.code === 'POSITION_TAKEN' ? 'the place is taken in the store (a re-run after a stop: --skip-taken)' : answer.message }); continue; }
    toLoad.push({ r, row });
  }
  for (const s of skipped) d.print(`SKIP   ${s}: the place is taken in the store; nothing is overwritten`);
  if (refused.length) {
    for (const f of refused) d.print(`REFUSE ${f.file}: ${f.reason}`);
    d.print(`Result: the whole run is refused before any write (${refused.length} refused). Exit 1.`);
    return 1;
  }
  const written: Written[] = [];
  const conceptIds = new Map<string, string>();
  let stopped: string | null = null;
  for (const { r, row } of toLoad) {
    let theRow = row;
    if (r.group === 'blueprint' && runConcepts.has(r.conceptStem ?? '')) {
      const id = conceptIds.get(r.conceptStem ?? '');
      if (!id) { stopped = `${r.file}: its concept was not loaded`; break; }
      theRow = { ...row, concept_asset_id: id };
      if (await takenBlueprintPlace(d.db, theRow)) { stopped = `${r.file}: the blueprint place is taken`; break; }
    }
    const res = await storeMediaAsset({ withTx: d.withTx, storage: d.storage, adminUid: d.adminUid, row: theRow, reason: 'admin media batch import', tag: '[media-import]' });
    if (!res.ok) { stopped = `${r.file}: ${res.kind}`; break; }
    if (r.group === 'concept' && r.concept) conceptIds.set(stemOf(r.concept), res.assetId);
    written.push({ file: r.file, asset_id: res.assetId, path: res.path });
    d.print(`LOADED ${r.file} -> ${res.assetId}`);
  }
  if (stopped) d.print(`STOP   ${stopped}. The ${written.length} rows written stand; the failed file left no row and no object. Re-run with --write --skip-taken.`);
  try {
    d.writeRecord({ tool: TOOL, from: d.from, at: d.now(), admin_uid: d.adminUid, written, skipped, stopped });
  } catch {
    d.print(`The run record could not be written. Rows written: ${written.length}${written.length ? `: ${written.map((w) => `${w.file} ${w.asset_id}`).join(', ')}` : ''}. Exit 2.`);
    return 2;
  }
  d.print(`Result: ${written.length} loaded, ${skipped.length} skipped${stopped ? ', stopped' : ''}. Exit ${stopped ? 1 : 0}.`);
  return stopped ? 1 : 0;
}

/* ------------------------------------------------------------------ --export --------------------------------------------------------------- */
export type Sharp = (b: Buffer) => { rotate: () => Sharpish };
type Sharpish = { resize: (o: object) => Sharpish; webp: (o: object) => Sharpish; toBuffer: () => Promise<Buffer>; rotate: () => Sharpish };
export const SHARP_MISSING = 'sharp is not installed: run npm install sharp and try again';

/** Export every original in --from to WebP in --out; refusals are listed and the rest go on. Returns the exit code. */
export async function runExport(o: { from: string; out: string; limit: number; loadSharp: () => Promise<Sharp>; print: (l: string) => void; keys?: readonly PictureKey[] }): Promise<0 | 1 | 2> {
  let sharp: Sharp;
  try {
    sharp = await o.loadSharp();
  } catch {
    o.print(`media-import --export: STOP: ${SHARP_MISSING}`);
    return 2;
  }
  const E = RULES.export;
  o.print(`media-import --export: from ${o.from}  to ${o.out}  (quality ${E.quality}, long side ${E.long_side} px, limit ${fmt(o.limit)} bytes)`);
  const inputs = listInputs(o.from);
  const named = inputs.map((f) => ({ f, n: parseName(f.file, o.keys) }));
  const refused: Refusal[] = [];
  const report: Array<{ file: string; bytes: number; out: string; out_bytes: number; sha256: string }> = [];
  const outNames = new Map<string, string[]>();
  for (const { f, n } of named) if (n.ok) outNames.set(`${n.stem}${E.extension}`, [...(outNames.get(`${n.stem}${E.extension}`) ?? []), f.file]);
  const shaOf = new Map(inputs.filter((f) => f.bytes).map((f) => [f.file, sha256(f.bytes as Buffer)])); // filtered to readable files
  const plainOf = (file: string): string | undefined => {
    const s = shaOf.get(file);
    const first = inputs.find((g) => shaOf.get(g.file) === s && !g.file.startsWith(RULES.names.copy_prefix));
    return first && first.file !== file ? first.file : undefined;
  };
  let present = 0;
  for (const { f, n } of named) {
    const refuse = (reason: string) => refused.push({ file: f.file, reason });
    if (f.refusal) { refuse(f.refusal); continue; }
    if (!f.bytes) { refuse('the file could not be read'); continue; }
    const plain = plainOf(f.file);
    if (!n.ok) { refuse(plain ? `${n.reason}; same picture as ${plain}` : n.reason); continue; }
    if (plain) { refuse(`the same picture as ${plain}`); continue; }
    const outName = `${n.stem}${E.extension}`;
    const sources = outNames.get(outName) ?? [];
    if (sources.length > 1) { refuse(`two inputs map to one output ${outName} (${sources.join(' and ')})`); continue; }
    const target = path.join(o.out, outName);
    if (fs.existsSync(target)) { present += 1; refuse(`the output ${outName} already exists`); continue; }
    const webp = await sharp(f.bytes).rotate().resize({ width: E.long_side, height: E.long_side, fit: 'inside', withoutEnlargement: true }).webp({ quality: E.quality }).toBuffer();
    if (webp.length > o.limit) { refuse(`the output is still ${fmt(webp.length)} bytes, over the limit of ${fmt(o.limit)}`); continue; }
    fs.writeFileSync(target, webp);
    report.push({ file: f.file, bytes: f.bytes.length, out: outName, out_bytes: webp.length, sha256: sha256(webp) });
    const tag = n.notes.length ? 'RENAME' : 'OK    ';
    o.print(`${tag} ${f.file} ${fmt(f.bytes.length)} -> ${fmt(webp.length)}  ${outName}${n.notes.length ? ` (${n.notes.join('; ')})` : ''}`);
  }
  for (const r of refused) o.print(`REFUSE ${r.file}: ${r.reason}`);
  if (present) o.print('Some outputs are already present (a run after a stop): remove them or use a new --out.');
  const reportPath = path.join(o.out, 'export-report.json');
  fs.writeFileSync(reportPath, `${JSON.stringify({ tool: TOOL, from: o.from, quality: E.quality, long_side: E.long_side, limit: o.limit, written: report, refused }, null, 2)}\n`);
  const code = refused.length ? 1 : 0;
  o.print(`Export: ${report.length} written, ${refused.length} refused. Report: ${reportPath}. Exit ${code}.`);
  return code;
}

/* ------------------------------------------------------------------ inputs and the command line -------------------------------------------- */
/** The files of a folder (not the manifest, the export report, run records or dot files); manifest.json rows become main and side inputs. */
export function listInputs(dir: string): InputFile[] {
  const N = RULES.names;
  const read = (p: string): Buffer | null => { try { return fs.readFileSync(p); } catch { return null; } };
  const manifestPath = path.join(dir, 'manifest.json');
  const manifest = fs.existsSync(manifestPath) ? (JSON.parse(fs.readFileSync(manifestPath, 'utf8')) as { files?: ManifestRow[] }).files ?? [] : [];
  const inManifest = new Set(manifest.map((m) => m.file));
  // task-126 fix review#1 (dated 2026-12-23): a manifest name must be a plain file name, and every file's real path (a symlink followed) must stay
  // in the folder; otherwise the input is refused by name and nothing is read.
  const root = fs.realpathSync(dir);
  const plainName = (n: unknown): n is string => typeof n === 'string' && n !== '' && n !== '.' && n !== '..' && !/[\\/]/.test(n) && path.basename(n) === n;
  const outside = (n: string): string | undefined => {
    let real: string;
    try { real = fs.realpathSync(path.join(dir, n)); } catch { return undefined; } // a missing file is refused later as unreadable
    return real.startsWith(`${root}${path.sep}`) ? undefined : 'the file resolves outside the given folder (a link or a path out); nothing outside the folder is read';
  };
  const guarded = (n: unknown): { bytes: Buffer | null; refusal?: string } => {
    if (!plainName(n)) return { bytes: null, refusal: `the manifest file name ${JSON.stringify(n)} is not a plain file name in the folder; nothing outside the folder is read` };
    const refusal = outside(n);
    return refusal ? { bytes: null, refusal } : { bytes: read(path.join(dir, n)) };
  };
  // task-126 C6: one input per manifest row; a side still (side: true) is named by its file and its place, so its four rows stay apart.
  const rows: InputFile[] = manifest.map((m) => ({ file: m.side ? `${m.file} (${m.upload.corner ? 'corner' : 'interior'}, ${m.upload.frame})` : String(m.file), ...guarded(m.file), manifest: m }));
  const named = fs.readdirSync(dir)
    .filter((n) => !n.startsWith('.') && !N.ignored.includes(n) && !n.startsWith(N.run_record_prefix) && !inManifest.has(n) && fs.statSync(path.join(dir, n)).isFile())
    .map((file) => ({ file, ...guarded(file) }));
  return [...rows, ...named].sort((a, b) => a.file.localeCompare(b.file));
}

/** The seed default of media_upload_max_bytes (the dry run's limit; the stored value is read at write). */
export const seedLimit = (): number => (SEED as unknown as Record<string, { default: number }>)[CONTRACT.limits.max_bytes]?.default ?? 0;

export type CliDeps = {
  repo: string;
  env: Record<string, string | undefined>;
  print: (l: string) => void;
  loadSharp: () => Promise<Sharp>;
  readPassword: () => Promise<string>;
  /** Signs in and returns the uid and a storage for the signed-in client; throws on a refused sign-in. */
  signIn: (url: string, key: string, email: string, password: string, timeoutMs: number) => Promise<{ uid: string; storage: (timeoutMs: number) => MediaStorage }>;
  db: () => Promise<{ db: Queryable; withTx: WriteDeps['withTx']; isAdmin: (uid: string) => Promise<boolean>; maxBytes: () => Promise<{ max_bytes: number; storage_timeout_ms: number }>; end: () => Promise<void> }>;
  now: () => string;
};

const opt = (argv: string[], name: string): string | undefined => { const i = argv.indexOf(name); return i >= 0 ? argv[i + 1] : undefined; };

/** The command line. Returns the exit code. */
export async function runCli(argv: string[], d: CliDeps): Promise<0 | 1 | 2> {
  const usage = 'usage: --from <dir> [--export --out <dir> | --write --admin-email <email> [--skip-taken]]';
  const fromArg = opt(argv, '--from');
  if (!fromArg) { d.print(`media-import: STOP: ${usage}`); return 2; }
  const from = path.resolve(fromArg);
  if (!outsideRepo(from, d.repo)) { d.print(`media-import: STOP: --from ${from} lies inside the repo; pictures are never files in git`); return 1; }
  if (!fs.existsSync(from)) { d.print(`media-import: STOP: --from ${from} does not exist`); return 2; }
  if (argv.includes('--export')) {
    const outArg = opt(argv, '--out');
    if (!outArg) { d.print(`media-import: STOP: ${usage}`); return 2; }
    const out = path.resolve(outArg);
    if (!outsideRepo(out, d.repo)) { d.print(`media-import: STOP: --out ${out} lies inside the repo; the tool writes nothing to the repo`); return 1; }
    fs.mkdirSync(out, { recursive: true });
    return runExport({ from, out, limit: seedLimit(), loadSharp: d.loadSharp, print: d.print });
  }
  const inputs = listInputs(from);
  if (!argv.includes('--write')) {
    const limit = seedLimit();
    const { lines, code } = dryRunText(planFiles(inputs, limit), from, limit, inputs.length);
    for (const l of lines) d.print(l);
    return code;
  }
  if (!d.env.POSTGRES_URL?.trim() && !d.env.DATABASE_URL?.trim()) { d.print('media-import: STOP: --write needs POSTGRES_URL or DATABASE_URL (neither is set); nothing was signed in or written'); return 2; }
  const url = d.env.NEXT_PUBLIC_SUPABASE_URL, key = d.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) { d.print('media-import: STOP: --write needs NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY'); return 2; }
  const email = opt(argv, '--admin-email');
  if (!email) { d.print(`media-import: STOP: ${usage}`); return 2; }
  const plan = planFiles(inputs, seedLimit());
  if (plan.refused.length) {
    for (const f of plan.refused) d.print(`REFUSE ${f.file}: ${f.reason}`);
    d.print(`Result: the whole run is refused before any write (${plan.refused.length} refused). Exit 1.`);
    return 1;
  }
  const conn = await d.db();
  try {
    const limits = await conn.maxBytes();
    let session: Awaited<ReturnType<CliDeps['signIn']>>;
    try {
      session = await d.signIn(url, key, email, await d.readPassword(), limits.storage_timeout_ms);
    } catch {
      d.print('media-import: STOP: the sign-in was refused; nothing was written');
      return 2;
    }
    if (!(await conn.isAdmin(session.uid))) { d.print('media-import: STOP: the signed-in account is not an admin (profiles.is_admin); nothing was written'); return 1; }
    const recordPath = path.join(from, `${RULES.names.run_record_prefix}${d.now().replace(/[:.]/g, '-')}.json`);
    return await runWrite(plan, {
      db: conn.db, withTx: conn.withTx, storage: session.storage(limits.storage_timeout_ms), adminUid: session.uid, maxBytes: limits.max_bytes,
      skipTaken: argv.includes('--skip-taken'), print: d.print, from, now: d.now,
      writeRecord: (r) => fs.writeFileSync(recordPath, `${JSON.stringify(r, null, 2)}\n`),
    });
  } finally {
    await conn.end();
  }
}

/* ------------------------------------------------------------------ main (only when executed) ---------------------------------------------- */
const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const spec = (name: string): string => name;

/** The password from the terminal with echo off; never printed. */
function readPassword(): Promise<string> {
  return new Promise((resolve, reject) => {
    const stdin = process.stdin;
    if (!stdin.isTTY) { reject(new Error('no terminal')); return; }
    process.stderr.write('Admin password: ');
    stdin.setRawMode(true);
    stdin.resume();
    let pw = '';
    const onData = (buf: Buffer) => {
      for (const ch of buf.toString('utf8')) {
        if (ch === '\r' || ch === '\n') { stdin.setRawMode(false); stdin.pause(); stdin.off('data', onData); process.stderr.write('\n'); resolve(pw); return; }
        if (ch === '\u0003') { stdin.setRawMode(false); reject(new Error('cancelled')); return; }
        pw = ch === '\u007f' ? pw.slice(0, -1) : pw + ch;
      }
    };
    stdin.on('data', onData);
  });
}

async function main(): Promise<void> {
  const deps: CliDeps = {
    repo: REPO,
    env: process.env,
    print: (l) => console.log(l),
    loadSharp: async () => (await import(spec('sharp'))).default as Sharp,
    readPassword,
    signIn: async (url, key, email, password) => {
      const { createClient } = await import('@supabase/supabase-js');
      const { createMediaStorage } = await import('@/lib/media/storage');
      const client = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
      const { data, error } = await client.auth.signInWithPassword({ email, password });
      if (error || !data.user) throw new Error('sign-in refused');
      return { uid: data.user.id, storage: (ms: number) => createMediaStorage(client, ms) };
    },
    db: async () => {
      const { pool, withTransaction } = await import('@/lib/db/client');
      const { isProfileAdmin } = await import('@/lib/auth/verify-admin');
      const { readMediaLimits } = await import('@/lib/media/contract');
      return { db: pool, withTx: withTransaction, isAdmin: (uid) => isProfileAdmin(pool, uid), maxBytes: () => readMediaLimits(pool), end: () => pool.end() };
    },
    now: () => new Date().toISOString(),
  };
  process.exitCode = await runCli(process.argv.slice(2), deps);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) void main();
