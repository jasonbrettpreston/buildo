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

/* ------------------------------------------------------------------ main (only when executed) ------------------------------------------------------ */
const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
export const sha256 = (b: Buffer | string): string => crypto.createHash('sha256').update(b).digest('hex');
const spec = (name: string): string => name;
const fail = (msg: string): never => { console.error(`report-pictures: STOP: ${msg}`); process.exit(1); };
const arg = (argv: string[], name: string): string => { const i = argv.indexOf(name); const v = i >= 0 ? argv[i + 1] : undefined; return v ?? fail(`usage: --tuner <page> --set <saved set file> --out <dir>; ${name} missing`); };

async function main(argv: string[]): Promise<void> {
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

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main(process.argv.slice(2)).catch((e: unknown) => fail(e instanceof Error ? e.message : String(e)));
}
