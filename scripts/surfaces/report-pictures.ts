#!/usr/bin/env tsx
// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md 11a.7 (MF-38, the report images; dated note 2026-12-10, task-485 MF-130: the main
//            pictures are the picture tuner's own stills); docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-02 (generated, never hand-drawn).
//
// task-485 McReport card 2 (MF-130), plan section 2a (RR-0985 "ensure this model is used for all the tuner card setting saved for the main images in
// the report"; RR-0979; RR-0784: the model stays in the tuner page, the operator's artifact; RR-0924, RR-0983: Option 3 never shows Option 8's picture;
// RR-0915: no mock-stage or animation picture in the report; RR-1013: no labels on main pictures) · makes every main picture file of one saved tuner
// set with the tuner itself, and lists each file with the words to load it with in the admin library. The tuner is NOT copied into the repo: main opens
// the tuner page in the declared Chromium (root package.json playwright), loads the set's values through the tuner's own cleanOpt and openSet, and
// rasterises the tuner's own stillFile at twice the frame size. The parse, map and check functions below are pure (no browser import at module
// load; Chromium is loaded with a computed specifier inside main, the brand-images.ts form) and src/tests/surfaces/report-pictures-render.logic.test.ts
// reads them.
//   node_modules/.bin/tsx scripts/surfaces/report-pictures.ts --tuner <tuner page> --set <saved set file> --out <dir outside the repo>
// Stops (nothing is written): a row the set file cannot be read for; a row with no picture key, or a roof the drawn piece does not give; a mock-stage or
// animation row; a row whose lot differs from the set; any value the tuner's cleanOpt changes (rear and variant included); an Option 3 still equal to
// the Option 8 still of the same set and frame, or one that holds a rear block. Writes only the PNG files and manifest.json into --out: never the repo,
// the database or storage. The operator loads the files in the admin library (no commit).
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export type Frame = 'phone' | 'desktop';
export type Nb = { w: number; d: number; h: number };
/** One option's stored tuner value, the shape the tuner's cleanOpt returns (angle, zoom, move, storeys, rear block, neighbours, the gut picture). */
export type OptState = { angle: number; zoom: number; dx: number; dy: number; storeys: Record<string, number>; rear: boolean; nb: { west: Nb; east: Nb }; variant?: string };
export type SetHead = { lot: 'corner' | 'interior'; storeys: number; name: string; unsaved: boolean };
export type TunerRow = {
  id: string; name: string; nameCell: string; variantLabel: string | null; angle: number; zoom: number; dx: number; dy: number;
  storeys: Record<string, number>; rear: boolean; nb: { west: Nb; east: Nb }; corner: boolean; frame: Frame | 'stage';
};
export type ParsedSet = { head: SetHead; rows: TunerRow[] };
export type PictureKey = { key: string; option: string; form: string | null; tuner_row: string; words: string };
export type Upload = { kind: 'report_image'; role: 'main'; scenario_key: string; corner: boolean; storeys: number; frame: Frame; alt: string };
export type Mapped = { ok: true; id: string; upload: Upload; words: string; file: string } | { ok: false; id: string; reason: string };

/** The tuner's roof pieces and the picture key form each draws (STOREY_SETS roof lists; roofF2 is Option 2's flat roof). */
export const ROOF_FORM: Readonly<Record<string, string>> = { roofP: 'pitched', roofF: 'flat_or_shallow_roof', roofF2: 'flat_or_shallow_roof' };

const ROW_ID = /^(?:[1-8]|5b|6b|r[1-5])$/;
const NUM = /^-?\d+(?:\.\d+)?$/;
const num = (cell: string, what: string, id: string): number => {
  if (!NUM.test(cell)) throw new Error(`row ${id}: ${what} "${cell}" is not a number`);
  return Number(cell);
};

/** The set header: "Set: <Corner|Interior> lot · N storeys[ · …]", also "Set N:" and the pasted "et:" whose first letter was cut. */
export function parseHead(line: string): SetHead | null {
  const m = /^S?et(?: \d+)?: (Corner|Interior) lot · (\d+) storeys(.*)$/.exec(line.trim());
  if (!m) return null;
  const lot = m[1] === 'Corner' ? 'corner' : 'interior';
  return { lot, storeys: Number(m[2]), name: `${m[1]} lot · ${m[2]} storeys`, unsaved: /· Not saved yet/.test(m[3] ?? '') };
}

/** A frame cell: "report phone 342:204", "Report (phone)", "report desktop 712:320", "Report (desktop)" or the cut "Report (desktop"; the two
 *  stage forms read as 'stage' (refused by rowToUpload). */
export function parseFrame(cell: string): Frame | 'stage' {
  const c = cell.trim();
  if (/^report phone 342:204$/i.test(c) || /^Report \(phone\)?$/.test(c)) return 'phone';
  if (/^report desktop 712:320$/i.test(c) || /^Report \(desktop\)?$/.test(c)) return 'desktop';
  if (/^mock stage 358:424$/i.test(c) || /^Animation stage$/i.test(c)) return 'stage';
  throw new Error(`frame cell "${cell}" is not a known frame`);
}

/** A lot cell: "interior", "Interior", "Corner (sketch)" and the tuner's "corner (tool sketch, not from the mock)". */
export function parseLot(cell: string): boolean {
  const c = cell.trim();
  if (/^interior$/i.test(c)) return false;
  if (/^corner(?: \(.*\))?$/i.test(c)) return true;
  throw new Error(`lot cell "${cell}" is not interior or corner`);
}

/** A storeys cell (the tuner's storeysText): "2", "2 *", "2, front and rear blocks", "house 2, garden suite 1 *", "house 4, addition 2",
 *  "house 1, plus 1 added storey"; a trailing note in brackets is left out. */
export function parseStoreys(cell: string, id: string): { storeys: Record<string, number>; rear: boolean } {
  const c = cell.trim().replace(/\s*\([^()]*\)\s*$/, '').replace(/\s*\*$/, '').trim();
  const r5 = /^house (\d+), plus 1 added storey$/.exec(c);
  if (r5) return { storeys: { house: Number(r5[1]) }, rear: true };
  const storeys: Record<string, number> = {};
  let rear = true;
  for (const part of c.split(/,\s*/)) {
    if (part === 'front and rear blocks') continue;
    if (part === 'front block only') { rear = false; continue; }
    const m = /^(?:(house|existing house|garden suite|laneway suite|addition) )?(\d+)$/.exec(part);
    if (!m) throw new Error(`row ${id}: storeys part "${part}" is not read`);
    const key = !m[1] || m[1] === 'house' || m[1] === 'existing house' ? 'house' : m[1] === 'addition' ? 'addition' : 'suite';
    if (key in storeys) throw new Error(`row ${id}: storeys "${key}" named twice`);
    storeys[key] = Number(m[2]);
  }
  return { storeys, rear };
}

/** A neighbours cell: "west 5.8×13.1×7.3 m, east 5.8×13.0×7.3 m[ *]". */
export function parseNb(cell: string, id: string): { west: Nb; east: Nb } {
  const m = /^west (-?[\d.]+)×(-?[\d.]+)×(-?[\d.]+) m, east (-?[\d.]+)×(-?[\d.]+)×(-?[\d.]+) m(?: \*)?$/.exec(cell.trim());
  if (!m) throw new Error(`row ${id}: neighbours "${cell}" is not read`);
  const n = m.slice(1).map((x) => num(x, 'neighbour size', id));
  return { west: { w: n[0]!, d: n[1]!, h: n[2]! }, east: { w: n[3]!, d: n[4]!, h: n[5]! } };
}

/** Splits a row line by " | ", by tab, or by runs of four or more spaces (the three saved forms). */
export function cellsOf(line: string): string[] {
  if (line.includes(' | ')) return line.split(' | ').map((c) => c.trim());
  if (line.includes('\t')) return line.split('\t').map((c) => c.trim());
  return line.split(/ {4,}/).map((c) => c.trim());
}

/** Reads one saved set file: its header and every option row (1 to 8, 5b, 6b, r1 to r5); notes and the column header are skipped. */
export function parseSet(text: string): ParsedSet {
  const lines = text.split(/\r?\n/);
  let head: SetHead | null = null;
  const rows: TunerRow[] = [];
  for (const line of lines) {
    if (!head) { const h = parseHead(line); if (h) { head = h; continue; } }
    const cells = cellsOf(line);
    if (!ROW_ID.test(cells[0] ?? '')) continue;
    const id = cells[0]!;
    if (cells.length !== 11) throw new Error(`row ${id}: ${cells.length} cells, not 11`);
    const [, nameCell, angleCell, tilt, zoom, dx, dy, storeysCell, nbCell, lotCell, frameCell] = cells as [string, string, string, string, string, string, string, string, string, string, string];
    if (tilt !== 'fixed') throw new Error(`row ${id}: tilt "${tilt}" is not fixed`);
    const am = /^(-?\d+(?:\.\d+)?)(?:°| \(mock -?\d+(?:\.\d+)?\))?$/.exec(angleCell);
    if (!am) throw new Error(`row ${id}: angle "${angleCell}" is not read`);
    const vm = /^(.*) \(picture: ([^()]+)\)$/.exec(nameCell);
    const st = parseStoreys(storeysCell, id);
    if (rows.some((r) => r.id === id)) throw new Error(`row ${id} appears twice`);
    rows.push({
      id, nameCell, name: vm ? vm[1]! : nameCell, variantLabel: vm ? vm[2]! : null, angle: Number(am[1]), zoom: num(zoom, 'zoom', id), dx: num(dx, 'move across', id),
      dy: num(dy, 'move up/down', id), storeys: st.storeys, rear: st.rear, nb: parseNb(nbCell, id), corner: parseLot(lotCell), frame: parseFrame(frameCell),
    });
  }
  if (!head) throw new Error('no set header ("Set: <Corner|Interior> lot · N storeys")');
  if (!rows.length) throw new Error('no option rows');
  return { head, rows };
}

/** The roof piece the tuner draws for each option row: the first roof of the house entry of STOREY_SETS, read from the tuner page's own text. */
export function drawnRoofs(tunerText: string): Record<string, string> {
  const start = tunerText.indexOf('const STOREY_SETS = {');
  const end = start < 0 ? -1 : tunerText.indexOf('\n};', start);
  if (start < 0 || end < 0) throw new Error('the tuner page has no STOREY_SETS block');
  const out: Record<string, string> = {};
  for (const m of tunerText.slice(start, end).matchAll(/^\s*(\d+): \[\{ key: 'house'[^\n]*?roof: \['(\w+)'/gm)) out[m[1]!] = m[2]!;
  return out;
}

/** The gut job pictures (RN_GUT), label to key, read from the tuner page's own text. */
export function gutVariants(tunerText: string): Record<string, string> {
  const m = /const RN_GUT = \[([^\n]*)\];/.exec(tunerText);
  if (!m) throw new Error('the tuner page has no RN_GUT list');
  return Object.fromEntries([...m[1]!.matchAll(/\{ key: '([^']+)', label: '([^']+)' \}/g)].map((x) => [x[2]!, x[1]!]));
}

/** The stored option value a row states, the shape cleanOpt returns; a gut job picture label becomes its key (an unknown label is kept and cleanOpt
 *  then changes it, which stops the tool). */
export function optionState(row: TunerRow, gut: Record<string, string>): OptState {
  const s: OptState = { angle: row.angle, zoom: row.zoom, dx: row.dx, dy: row.dy, storeys: { ...row.storeys }, rear: row.rear, nb: { west: { ...row.nb.west }, east: { ...row.nb.east } } };
  if (row.variantLabel !== null) s.variant = gut[row.variantLabel] ?? row.variantLabel;
  return s;
}

/** Every path where two values differ (the cleanOpt check). */
export function diffPaths(a: unknown, b: unknown, at = ''): string[] {
  if (a !== null && b !== null && typeof a === 'object' && typeof b === 'object') {
    const ka = Object.keys(a as object), kb = Object.keys(b as object);
    return [...new Set([...ka, ...kb])].sort().flatMap((k) => diffPaths((a as Record<string, unknown>)[k], (b as Record<string, unknown>)[k], at ? `${at}.${k}` : k));
  }
  return Object.is(a, b) ? [] : [`${at || '(value)'}: ${JSON.stringify(a)} -> ${JSON.stringify(b)}`];
}

/** One row to its upload: the picture key from the row's tuner_row (the drawn roof picks between two forms), the rule {corner, the set's storeys,
 *  frame}, alt = the Name cell · the set name, the admin words, and a file name. */
export function rowToUpload(row: TunerRow, head: SetHead, roofs: Record<string, string>, keys: readonly PictureKey[], words: Record<string, string>): Mapped {
  const no = (reason: string): Mapped => ({ ok: false, id: row.id, reason: `row ${row.id}: ${reason}` });
  if (row.frame === 'stage') return no('a mock-stage or animation row is not a report picture (RR-0915)');
  if (row.corner !== (head.lot === 'corner')) return no(`the lot cell says ${row.corner ? 'corner' : 'interior'}, the set is ${head.name}`);
  const forms = new Set(Object.values(ROOF_FORM));
  let cand = keys.filter((k) => k.tuner_row === row.id);
  if (!cand.length) return no('no picture key names this tuner row');
  if (cand.some((k) => k.form !== null && forms.has(k.form))) {
    const form = ROOF_FORM[roofs[row.id] ?? ''];
    if (!form) return no(`the tuner draws no known roof piece for this row (${roofs[row.id] ?? 'none'})`);
    cand = cand.filter((k) => k.form === form);
  }
  if (cand.length !== 1) return no(`${cand.length} picture keys fit this row`);
  const k = cand[0]!;
  const frame = row.frame;
  const upload: Upload = { kind: 'report_image', role: 'main', scenario_key: k.key, corner: row.corner, storeys: head.storeys, frame, alt: `${row.nameCell} · ${head.name}` };
  const w = (id: string): string => { const v = words[id]; if (v === undefined) throw new Error(`admin_words has no ${id}`); return v; };
  const set = `${w(`set.corner.${row.corner}`)} · ${head.storeys} ${w('set.storeys')} · ${w(`set.frame.${frame}`)}`;
  const file = `${k.key.replace(/\//g, '__')}__${row.corner ? 'corner' : 'interior'}__${head.storeys}storey__${frame}.png`;
  return { ok: true, id: row.id, upload, words: `${k.words} · ${set}`, file };
}

/** The Option 3 check (RR-0924, RR-0983): the Option 3 still may not equal the Option 8 still of the same set and frame, nor hold a rear block piece. */
export function option3Problems(stills: Record<string, string>, o3Pieces: readonly string[] | null, rearIds: readonly string[]): string[] {
  const out: string[] = [];
  const s3 = stills['3'], s8 = stills['8'];
  if (s3 !== undefined && s8 !== undefined && s3 === s8) out.push('the Option 3 still equals the Option 8 still of this set and frame');
  const rear = (o3Pieces ?? []).filter((id) => rearIds.some((r) => id === r || id.startsWith(`${r}+`)));
  if (rear.length) out.push(`the Option 3 still holds a rear block (${rear.join(', ')})`);
  return out;
}

/** The two pixel sizes of a frame's file: twice the tuner frame (342 x 204 and 712 x 320). */
export const PIXELS: Readonly<Record<Frame, { w: number; h: number }>> = { phone: { w: 684, h: 408 }, desktop: { w: 1424, h: 640 } };

/** --out must lie outside the repo: the tool writes nothing to the repo. */
export function outsideRepo(out: string, repo: string): boolean {
  const rel = path.relative(path.resolve(repo), path.resolve(out));
  return rel.startsWith('..') || path.isAbsolute(rel);
}

/* ------------------------------------------------------------------ --side (task-126 C6) ---------------------------------------------------------- */
// task-126 (C6; plan section 3e; RR-1264): the From the side pictures, made with the tuner's own side still (stillFile with state.pic 'side',
// MaxBLD-Picture-Tuner.html :1946-1950, SIDE_FRAME 400:206 at 1600 px across) at the default view (sideDEF :2030) or the saved values of a
// --side-values file in the tuner's sideLine form (:2327), checked the sideClean way (:2160). Pure functions here; the browser part is sideMain.
export type SideRow = { key: string; id: string; building: string; roof: string | null; roofText: string; storeysText: string; st: number; name: string };
export type SideValues = { zoom: number; dx: number; dy: number; variant?: string };
export type SideLine = { id: string; name: string; variantLabel: string | null; building: string; roofText: string; storeysText: string; zoom: number; dx: number; dy: number };
export type SideKey = { key: string; option: string; form: string | null; view?: string; side_row?: string; words: string };
export type SideMapped = { ok: true; row: SideRow; key: SideKey; uploads: Upload[]; file: string } | { ok: false; row: SideRow; reason: string };

/** The side still's file size: SIDE_FRAME 400 x 206 drawn 1600 px across (stillFile: PH = round(1600 * 206 / 400)). */
export const SIDE_PIXELS = { w: 1600, h: 824 } as const;
/** The tuner's side roof words (SIDE_ROOFS) and the picture key form each is. */
export const SIDE_FORM: Readonly<Record<string, string>> = { pitched: 'pitched', flat: 'flat_or_shallow_roof' };

/** One saved side line (the tuner's sideLine, :2327): "side <id> | <name>[ (picture: <gut label>)] | <building> | <roof text> | <storeys text> |
 *  level | <zoom> | <move across> | <move up/down> | report From the side box 400:206 | saved <at>". */
export function parseSideLine(line: string): SideLine {
  const c = line.split(' | ').map((x) => x.trim());
  const id = /^side (\S+)$/.exec(c[0] ?? '')?.[1];
  if (!id || c.length !== 11) throw new Error(`side line "${line.slice(0, 60)}" is not the tuner's sideLine form (11 cells)`);
  if (c[5] !== 'level') throw new Error(`side ${id}: tilt "${c[5]}" is not level`);
  const vm = /^(.*) \(picture: ([^()]+)\)$/.exec(c[1] as string); // 11 cells checked above
  const n = (cell: string, what: string): number => { if (!NUM.test(cell)) throw new Error(`side ${id}: ${what} "${cell}" is not a number`); return Number(cell); };
  return { id, name: vm ? (vm[1] as string) : (c[1] as string), variantLabel: vm ? (vm[2] as string) : null, building: c[2] as string, roofText: c[3] as string, storeysText: c[4] as string,
    zoom: n(c[6] as string, 'zoom'), dx: n(c[7] as string, 'move across'), dy: n(c[8] as string, 'move up/down') }; // vm groups exist when vm matched; c has 11 cells
}

/** The default side view of a row (the tuner's sideDEF, :2030): zoom 1, no move; row r3 takes the first gut job picture. */
export function sideDefault(row: Pick<SideRow, 'id'>, gut: Record<string, string>): SideValues {
  const first = Object.values(gut)[0];
  return row.id === 'r3' && first !== undefined ? { zoom: 1, dx: 0, dy: 0, variant: first } : { zoom: 1, dx: 0, dy: 0 };
}

/** The values of every row: a saved line where one names the row (by option, building, roof text and storeys text), else the default. A line naming
 *  no row, a row named twice, or a gut picture label the tuner does not have stops (the sideClean rules). */
export function sideValuesOf(rows: readonly SideRow[], lines: readonly SideLine[], gut: Record<string, string>): Record<string, SideValues> {
  const out: Record<string, SideValues> = Object.fromEntries(rows.map((r) => [r.key, sideDefault(r, gut)]));
  const seen = new Set<string>();
  for (const l of lines) {
    const row = rows.find((r) => r.id === l.id && r.building === l.building && r.roofText === l.roofText && r.storeysText === l.storeysText);
    if (!row) throw new Error(`side ${l.id}: no side row of the tuner is ${l.building}, ${l.roofText}, ${l.storeysText}`);
    if (seen.has(row.key)) throw new Error(`side ${l.id}: ${l.storeysText} is saved twice`);
    seen.add(row.key);
    const v: SideValues = { zoom: l.zoom, dx: l.dx, dy: l.dy };
    if (row.id === 'r3') {
      const key = l.variantLabel === null ? undefined : gut[l.variantLabel];
      if (key === undefined) throw new Error(`side r3: the gut job picture "${l.variantLabel ?? '(none)'}" is not one of the tuner's (${Object.keys(gut).join(', ')})`);
      v.variant = key;
    }
    out[row.key] = v;
  }
  return out;
}

/** One side row to its four uploads (corner and interior, phone and desktop; role main, the /side key, the row's storeys) or the reason it is not
 *  made. A suite row and a row no side key names are not made; a roof word outside SIDE_FORM and storeys outside the sets stop. */
export function sideRowToUploads(row: SideRow, keys: readonly SideKey[], storeySets: readonly number[]): SideMapped {
  if (row.roof !== null && !(row.roof in SIDE_FORM)) throw new Error(`side ${row.id}: the roof "${row.roof}" is not ${Object.keys(SIDE_FORM).join(' or ')}`);
  if (row.building !== 'house') return { ok: false, row, reason: `side ${row.id} ${row.building}: a suite side row is not a report picture place` };
  let cand = keys.filter((k) => k.view === 'side' && k.side_row === row.id);
  if (!cand.length) return { ok: false, row, reason: `side ${row.id}: no picture key names this side row` };
  if (cand.length > 1) cand = cand.filter((k) => k.form === SIDE_FORM[row.roof ?? '']);
  if (cand.length !== 1) throw new Error(`side ${row.id}: ${cand.length} side picture keys fit the roof ${row.roof ?? 'none'}`);
  if (!storeySets.includes(row.st)) throw new Error(`side ${row.id}: ${row.st} storeys is outside the storey sets ${storeySets.join(', ')}`);
  const key = cand[0] as SideKey; // length 1 checked just above
  const uploads: Upload[] = [];
  for (const corner of [true, false]) for (const frame of ['phone', 'desktop'] as const) uploads.push({ kind: 'report_image', role: 'main', scenario_key: key.key, corner, storeys: row.st, frame, alt: `${key.words} · ${row.storeysText}` });
  return { ok: true, row, key, uploads, file: `${key.key.replace(/\//g, '__')}__${row.st}storey.png` };
}

/** The manifest rows of the made side stills: one row per upload, all four naming the one still file, each with side: true and its side_row. */
export function sideManifestFiles(made: ReadonlyArray<Extract<SideMapped, { ok: true }>>, info: Record<string, { sha256: string; bytes: number }>): Array<{ file: string; sha256: string; bytes: number; upload: Upload; words: string; side_row: string; side: true }> {
  return made.flatMap((m) => m.uploads.map((u) => ({ file: m.file, sha256: info[m.file]?.sha256 ?? '', bytes: info[m.file]?.bytes ?? 0, upload: u, words: `${m.key.words} · ${u.corner ? 'Corner lot' : 'Interior lot'} · ${u.storeys} storeys · ${u.frame}`, side_row: m.row.id, side: true as const })));
}

/* ------------------------------------------------------------------ main (only when executed) ------------------------------------------------------ */
const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
export const sha256 = (b: Buffer | string): string => crypto.createHash('sha256').update(b).digest('hex');
const spec = (name: string): string => name;
const fail = (msg: string): never => { console.error(`report-pictures: STOP: ${msg}`); process.exit(1); };
const arg = (argv: string[], name: string): string => { const i = argv.indexOf(name); const v = i >= 0 ? argv[i + 1] : undefined; return v ?? fail(`usage: --tuner <page> --set <saved set file> --out <dir>; ${name} missing`); };

async function main(argv: string[]): Promise<void> {
  if (argv.includes('--side')) return sideMain(argv); // task-126 C6: the side pictures, before the --set read; without --side nothing below changes
  const tuner = path.resolve(arg(argv, '--tuner')), setFile = path.resolve(arg(argv, '--set')), out = path.resolve(arg(argv, '--out'));
  if (!outsideRepo(out, REPO)) fail(`--out ${out} lies inside the repo; the tool writes nothing to the repo`);
  const tunerText = fs.readFileSync(tuner, 'utf8'), setText = fs.readFileSync(setFile, 'utf8');
  const cfg = JSON.parse(fs.readFileSync(path.join(REPO, 'scripts/surfaces/_schema/report-images.json'), 'utf8')) as { picture_keys: PictureKey[]; admin_words: Record<string, string> };
  const parsed = parseSet(setText);
  const roofs = drawnRoofs(tunerText), gut = gutVariants(tunerText);
  const mapped = parsed.rows.map((r) => rowToUpload(r, parsed.head, roofs, cfg.picture_keys, cfg.admin_words));
  const refused = mapped.filter((m): m is Extract<Mapped, { ok: false }> => !m.ok);
  if (refused.length) fail(refused.map((m) => m.reason).join('; '));
  const frames = [...new Set(parsed.rows.map((r) => r.frame))];
  if (frames.length !== 1) fail(`the set's rows name ${frames.length} frames`);
  const frame = frames[0] as Frame;
  const src: Record<string, OptState> = Object.fromEntries(parsed.rows.map((r) => [r.id, optionState(r, gut)]));
  const setKey = `${parsed.head.lot}-${parsed.head.storeys}`, frameId = `report-${frame}`;

  const { chromium } = (await import(spec('playwright'))) as { chromium: { launch: () => Promise<any> } }; // eslint-disable-line @typescript-eslint/no-explicit-any
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    await page.goto(`file://${tuner}`);
    type Got = { setKey: string; clean: Record<string, OptState>; stills: Record<string, string>; o3Pieces: string[] | null; rearIds: string[] };
    // In the tuner page: its own cleanOpt, openSet and stillFile (index.html :1610, :1663, :1956); nothing of the tuner is copied here.
    const got = (await page.evaluate(`(() => {
      const args = ${JSON.stringify({ setKey, frameId, src, ids: parsed.rows.map((r) => r.id) })};
      const set = setOf(args.setKey);
      const clean = cleanOpt(args.src, set);
      state.sets[set.key].opt = clean; state.sets[set.key].frame = args.frameId; openSet(set.key); state.pic = 'main';
      const stills = {};
      for (const id of args.ids) stills[id] = stillFile(idOf(id)).text;
      const o3 = clean['3'] ? sketchOf(3, applyStoreys(3, V7.piecesAt(T_PIC[2]), clean['3'].storeys, clean['3'].rear)).map((p) => p.id) : null;
      return { setKey: set.key, frame: state.frame, clean: JSON.parse(JSON.stringify(clean)), stills, o3Pieces: o3, rearIds: HAS_REAR[3].rear };
    })()`)) as Got;
    if (got.setKey !== setKey) fail(`the tuner has no set ${setKey}`);
    const changed = parsed.rows.flatMap((r) => diffPaths(src[r.id], got.clean[r.id]).map((d) => `row ${r.id} ${d}`));
    if (changed.length) fail(`the tuner's cleanOpt changes saved values: ${changed.join('; ')}`);
    const o3 = option3Problems(got.stills, got.o3Pieces, got.rearIds);
    if (o3.length) fail(o3.join('; '));
    const px = PIXELS[frame];
    const raster = await browser.newPage({ viewport: { width: px.w, height: px.h }, deviceScaleFactor: 1 });
    const files: Array<{ file: string; sha256: string; bytes: number; upload: Upload; words: string; tuner_row: string }> = [];
    const pngs: Array<[string, Buffer]> = [];
    for (const m of mapped) {
      if (!m.ok) continue;
      await raster.setContent(`<!doctype html><html><head><style>html,body{margin:0;background:#f4f1eb}svg{display:block;width:${px.w}px;height:${px.h}px}</style></head><body>${got.stills[m.id]}</body></html>`);
      const png: Buffer = await raster.screenshot({ clip: { x: 0, y: 0, width: px.w, height: px.h } });
      pngs.push([m.file, png]);
      files.push({ file: m.file, sha256: sha256(png), bytes: png.length, upload: m.upload, words: m.words, tuner_row: m.id });
    }
    fs.mkdirSync(out, { recursive: true });
    for (const [f, b] of pngs) fs.writeFileSync(path.join(out, f), b);
    const manifest = { tool: 'scripts/surfaces/report-pictures.ts', tuner: { path: tuner, sha256: sha256(tunerText) }, set: { path: setFile, sha256: sha256(setText), name: parsed.head.name, frame, unsaved: parsed.head.unsaved }, chromium: browser.version(), files };
    fs.writeFileSync(path.join(out, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`);
    console.log(`tuner sha256 ${manifest.tuner.sha256}; set ${parsed.head.name}, ${frame}, sha256 ${manifest.set.sha256}`);
    for (const f of files) console.log(`${f.file}  ${f.bytes} bytes  load as: ${f.words}  (alt "${f.upload.alt}")`);
  } finally {
    await browser.close();
  }
}

/** task-126 C6: --side --tuner <page> --out <dir> [--side-values <saved side lines>]; never reads --set. Writes one PNG per made side still and
 *  manifest.json (side: true) into --out. Stops: an unreadable or unclean values file, an unknown roof, storeys outside the sets, a value sideClean
 *  changes. A row with no side key is listed "not made". */
async function sideMain(argv: string[]): Promise<void> {
  const tuner = path.resolve(arg(argv, '--tuner')), out = path.resolve(arg(argv, '--out'));
  if (!outsideRepo(out, REPO)) fail(`--out ${out} lies inside the repo; the tool writes nothing to the repo`);
  const valuesPath = argv.includes('--side-values') ? path.resolve(arg(argv, '--side-values')) : null;
  let valuesText = '';
  if (valuesPath) { try { valuesText = fs.readFileSync(valuesPath, 'utf8'); } catch { fail(`the side values file ${valuesPath} cannot be read`); } }
  const lines = valuesText.split(/\r?\n/).filter((l) => /^side \S+ \| /.test(l)).map(parseSideLine);
  const tunerText = fs.readFileSync(tuner, 'utf8');
  const cfg = JSON.parse(fs.readFileSync(path.join(REPO, 'scripts/surfaces/_schema/report-images.json'), 'utf8')) as { picture_keys: SideKey[]; storey_sets: number[] };
  const gut = gutVariants(tunerText);
  const { chromium } = (await import(spec('playwright'))) as { chromium: { launch: () => Promise<any> } }; // eslint-disable-line @typescript-eslint/no-explicit-any
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    await page.goto(`file://${tuner}`);
    // In the tuner page: its own SIDE_ROWS, buildingOf, roofText, sideStoreysText and optOf (index.html :2025-2050); nothing is copied here.
    const rows = (await page.evaluate(`SIDE_ROWS.map((r) => ({ key: r.key, id: String(r.id), building: buildingOf(r), roof: r.roof, roofText: roofText(r), storeysText: sideStoreysText(r), st: r.st, name: optOf(r.id).name }))`)) as SideRow[];
    const values = sideValuesOf(rows, lines, gut);
    const mapped = rows.map((r) => sideRowToUploads(r, cfg.picture_keys, cfg.storey_sets));
    const made = mapped.filter((m): m is Extract<SideMapped, { ok: true }> => m.ok);
    const got = (await page.evaluate(`(() => {
      const args = ${JSON.stringify({ keys: made.map((m) => m.row.key), values })};
      const clean = {}, stills = {};
      for (const k of args.keys) { clean[k] = sideClean(k, args.values[k]); side.rows[k] = { ...args.values[k], saved: null }; state.pic = 'side'; state.sideSel = k; stills[k] = stillFile(0).text; }
      state.pic = 'main';
      return { clean: JSON.parse(JSON.stringify(clean)), stills };
    })()`)) as { clean: Record<string, SideValues>; stills: Record<string, string> };
    const changed = made.flatMap((m) => diffPaths(values[m.row.key], got.clean[m.row.key]).map((d) => `side ${m.row.key} ${d}`));
    if (changed.length) fail(`the tuner's sideClean changes side values: ${changed.join('; ')}`);
    const raster = await browser.newPage({ viewport: { width: SIDE_PIXELS.w, height: SIDE_PIXELS.h }, deviceScaleFactor: 1 });
    const pngs: Array<[string, Buffer]> = [];
    for (const m of made) {
      await raster.setContent(`<!doctype html><html><head><style>html,body{margin:0;background:#f4f1eb}svg{display:block;width:${SIDE_PIXELS.w}px;height:${SIDE_PIXELS.h}px}</style></head><body>${got.stills[m.row.key]}</body></html>`);
      pngs.push([m.file, await raster.screenshot({ clip: { x: 0, y: 0, width: SIDE_PIXELS.w, height: SIDE_PIXELS.h } })]);
    }
    fs.mkdirSync(out, { recursive: true });
    for (const [f, b] of pngs) fs.writeFileSync(path.join(out, f), b);
    const files = sideManifestFiles(made, Object.fromEntries(pngs.map(([f, b]) => [f, { sha256: sha256(b), bytes: b.length }])));
    const manifest = { tool: 'scripts/surfaces/report-pictures.ts', side: true, tuner: { path: tuner, sha256: sha256(tunerText) }, side_values: valuesPath ? { path: valuesPath, sha256: sha256(valuesText) } : null, chromium: browser.version(), files };
    fs.writeFileSync(path.join(out, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`);
    console.log(`tuner sha256 ${manifest.tuner.sha256}; side pictures, ${valuesPath ? `values ${valuesPath}` : 'the default view'}`);
    for (const m of made) console.log(`${m.file}  ${m.uploads.length} uploads  load as: ${m.key.words} · ${m.row.storeysText}`);
    for (const m of mapped) if (!m.ok) console.log(`not made: ${m.reason}`);
  } finally {
    await browser.close();
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main(process.argv.slice(2)).catch((e: unknown) => fail(e instanceof Error ? e.message : String(e)));
}
