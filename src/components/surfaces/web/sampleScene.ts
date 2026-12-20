// SPEC LINK: docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-05 (dated note 2026-11-30: this one file is illustrative and exempt from
//            the no-maths scan, src/tests/surfaces/report-no-maths.logic.test.ts EXEMPT), docs/specs/02-web-admin/126_maxbld_surface_standard.md 11b.3
//            (web_landing).
//
// task-138 (MF-141, dated 2026-12-20; RR-1227 supersedes RR-0609 for the sample report's listed options only, thirteen, prior eight; RR-0609 stands for the
// eight animated models and the phone loader): the scene reads the summary by option id and numbers an option by the number in its id.
// task-474 (RR-0601, RR-0602, RR-0603, RR-0604; session 9: RR-0608, RR-0609): the ONE web scene engine, a neutral module (no React). The landing
// sample box (LandingSampleAnimation.tsx, the thin wrapper) starts it today; the web loading animation (task-481) imports it later; no second engine
// is written. It is the approved Lot Intelligence artifact's engine (~/Buildo-scratch/mcfrontend/landing-v11/index.html :690-1335, wire.js
// playback), typed, moved here unchanged from LandingSampleAnimation.tsx in session 9 step 1. It is a sample: its count-up only shows a number being
// reached; the real report page is unchanged (no maths there).
import type { PageView } from '@/lib/surfaces/report/core';

/** One built option of the sample: its report number, label, name and size (the count-up target). */
export type SceneOption = { n: number; label: string; name: string; size: number };
/** The option label's fixed words, as the sample's option rows have them ("Max build:", "sq ft"). */
export type SceneWords = { max: string; unit: string };
/** A done line: runs of text, a run with num counts up from 0 to its digits; bold is drawn bold without a count (the artifact's sTypes). */
export type Seg = { t: string; num?: boolean | undefined; bold?: boolean | undefined };
export type Step = { active: string; done: Seg[] };

/** task-138 (MF-141): an option's number is the number in its id (o9 is 9), not its place in the report (prior: its place, i + 1). */
const idNumber = (id: string): number => parseInt(id.replace(/[^0-9]/g, ''), 10);
/** task-138: whether option n has a model in the scene (specsAll: the existing house at 0, then the eight animated options, RR-0609). */
let modelCount: number | null = null;
const hasModel = (n: number): boolean => { modelCount ??= specsAll().length; return n >= 1 && n < modelCount; };
/** The sample's option rows (the server's trimmed summary of the committed sample): each option's label, name and size. Dated 2026-12-20 (task-138, MF-141;
 * prior text: "only an option with a size is built by the scene (the artifact's W-1: "only options with an engine size are built"), numbered by its place in
 * the report"): the items are grouped by their option id (a renovation item has no label), each is numbered by its id, and only an option that has a size
 * AND a model in specsAll is built (the eight of today; the five renovation options o9 to o13 have no model, task-537). */
export function sceneOptionsOf(view: PageView | undefined): { options: SceneOption[]; words: SceneWords } {
  const parts = view?.sections.find((s) => s.kind === 'summary')?.parts ?? [];
  const ids = [...new Set(parts.flatMap((p) => (p.option ? [p.option] : [])))];
  const words: SceneWords = { max: '', unit: '' };
  const options: SceneOption[] = [];
  for (const id of ids) {
    const it = parts.filter((p) => p.option === id);
    const text = (role: string): string => it.find((p) => p.role === role)?.text ?? '';
    const value = it.find((p) => p.role === 'item.value' && p.kind === 'ref' && p.text !== '');
    if (value === undefined || !hasModel(idNumber(id))) continue;
    words.max = words.max || text('item.max');
    words.unit = words.unit || text('item.unit');
    options.push({ n: idNumber(id), label: text('item.label'), name: text('item.title'), size: parseInt(value.text.replace(/[^0-9]/g, ''), 10) });
  }
  return { options, words };
}

/** Session 10 step A: the report top the fold builds (the artifact's cover, index.html:557), in the sample view's own words: its title, its
 * address, the summary's heading (the cover nav's name) and one cell per summary item (the option id it links to, its label, name, max line). */
export type SceneCell = { id: string; n: number; label: string; name: string; max: string; value: string; unit: string };
/** titleHead / titleLast: the title split before its last word (the lockup draws the last word in amber ink with the small TM). */
export type SceneCover = { titleHead: string; titleLast: string; address: string; heading: string; cells: SceneCell[] };
export function sceneCoverOf(view: PageView | undefined): SceneCover {
  const sec = (kind: string) => view?.sections.find((s) => s.kind === kind);
  const textOf = (kind: string, role: string): string => sec(kind)?.parts.find((p) => p.role === role)?.text ?? '';
  const parts = sec('summary')?.parts ?? [];
  const ids = [...new Set(parts.flatMap((p) => (p.option ? [p.option] : [])))];
  const cells = ids.map((id) => {
    const at = (role: string): string => parts.find((p) => p.option === id && p.role === role)?.text ?? '';
    return { id, n: idNumber(id), label: at('item.label'), name: at('item.title'), max: at('item.max'), value: at('item.value'), unit: at('item.unit') }; // task-138: n is the id's number; prior i + 1
  });
  // task-132 (MF-119 C3; RR-1018): the report title is two parts now (title, the lead, and title.accent, the amber word), joined in table order.
  const title = `${textOf('title', 'title')}${textOf('title', 'title.accent')}`, sp = title.lastIndexOf(' ');
  return { titleHead: title.slice(0, sp + 1), titleLast: title.slice(sp + 1), address: (sec('address')?.parts ?? []).filter((p) => p.role === 'address').map((p) => p.text).join('') /* task-484: number, space, street, city */, heading: textOf('summary', 'heading'), cells };
}

/* ---------- the artifact's scene engine (index.html :690-1335), typed ---------- */
export const TIMING = {
  approach: { end: 4300, slowAtStreet: 0.55 },            // city → street → lot in one move; eases through street level
  blockGlow: { in: 450, out: 2300, fade: 450 },           // the typical block is outlined while far out
  lotTint: { in: 1900, fade: 550 },                        // the lot takes its warm tint as the street comes in
  reframe: { start: 4500, dur: 900 },                     // camera eases up to make room for the by-law card
  cityOut: { start: 3900, dur: 600 },                      // the city drops away and clears first
  lift: { start: 4150, dur: 900, height: 4.6 },            // then the plinth and turntable rise (metres)
  facts: [[0, 850], [1050, 550], [1800, 550], [2550, 550], [3300, 550], [5200, 450], [5750, 450], [6300, 450], [7500, 450], [8200, 900]] as Array<[number, number]>,
  factIn: 320, factPop: 280, count: 420, factScroll: 340,
  bylaw: { in: 4900, inDur: 420, roll: 5000, rollDur: 900, check: 5900, checkStep: 60, checkDur: 240, out: 6720, outDur: 260 },   // settled card holds 0.4 s
  options: { start: 7000, each: 2400, turn: 1100, turnDelay: 300, drift: 0.45, reframeDur: 800, reframeLead: 170, labelOut: 200, labelIn: 380, countFrom: 200, countDur: 1250, countStart: 0.5 },
  fold: { clear: 320, card: 60, cardDur: 560, head: 300, headDur: 360, flip: 120, flipDur: 640, discOut: 60, discDur: 360, deal: 480, dealStep: 60, dealDur: 520, labelOut: 220 },
  readyAfterFold: 1250,
  readyMove: 420,                                           // app: the checklist moves up, then the ready line appears in it
  readyIn: 320,
  hold: 2500,                                               // still: nothing moves between the ready line and the report
  sheet: 560,
};
/** The play's marks for n built options (the artifact: T_FOLD, T_READY, and wire.js T_DONE, the ready line held 1.8 s). */
export function timesOf(n: number): { T_FOLD: number; T_READY: number; T_DONE: number } {
  const T_FOLD = TIMING.options.start + n * TIMING.options.each;
  const T_READY = T_FOLD + TIMING.readyAfterFold;
  return { T_FOLD, T_READY, T_DONE: T_READY + 1800 };
}

/** The artifact's lot lines (MAXBLD_STEPS 6-10 over its sample lot): the scene's illustration, kept as the artifact has it. */
export const LOT_STEPS: Step[] = [
  { active: 'Loading ravine areas', done: [{ t: 'Not in a ravine protection area' }] },
  { active: 'Loading heritage records', done: [{ t: 'Not heritage designated' }] },
  { active: 'Matching nearby applications', done: [{ t: 'No Committee of Adjustment decisions within 25 m yet' }] },
  { active: 'Measuring the lot', done: [{ t: 'Lot area: ' }, { t: '2,749', num: true }, { t: ' sq ft (' }, { t: '255', num: true }, { t: ' m²)' }] },
  { active: 'Matching by-law limits', done: [{ t: '196', num: true }, { t: ' by-law checks across ' }, { t: '8', bold: true }, { t: ' house types' }] },   // RR-0612 item 6: 8 (the artifact's sTypes 5)
];
// Real Zoning By-law 569-2013 regulation ids and article titles (docs/reference/bylaw-provisions.json). The roll flicks past, then settles.
const ROLL = ['10.20.30.10|Lot Area', '150.8.60.20|Setbacks', '10.20.40.20|Building Length', '150.7.60.40|Height', '10.20.30.20|Lot Frontage', '150.7.60.50|Floor Area',
  '150.8.60.50|Floor Area', '150.8.60.40|Height', '150.7.60.70|Lot Coverage', '10.20.40.40|Floor Area', '150.8.60.70|Lot Coverage', '150.7.60.20|Setbacks', '10.20.30.40|Lot Coverage', '10.20.40.20|Building Length'];
const SETTLED = ['10.20.40.10|Height', '10.20.40.70|Setbacks', '10.20.30.40|Lot Coverage', '10.20.40.30|Building Depth'];
const ISO_TH = [116, 108, 100, 92, 80, 70, 96, 100];   // each option's report thumbnail angle (shared/iso-model.mjs); 8: the Processing demo's houseplex stop (THETA_ALL[2])

/* Geometry: metres. x east, y south, z up. The typical lot is x 0–7.6, y 0–37 (front on the street at y 0, lane behind at y 37–43).
   Isometric: rotate about the lot centre by θ (the turntable), then sx = (a − b)·cos30, sy = (a + b)/2 − z. */
type P2 = [number, number];
type P3 = [number, number, number];
type B6 = [number, number, number, number, number, number];
type RGB = [number, number, number];
type Mat = [RGB, RGB];
type Solid = { p: P3[]; f: number[][] };
const O3: P3 = [0, 0, 0];
const ix = <T,>(a: readonly T[], i: number, d: T): T => a[i] ?? d;
const D2R = Math.PI / 180, C30 = Math.cos(Math.PI / 6);
const PIV: P2 = [3.8, 21];
const nrm = (v: P3): P3 => { const l = Math.hypot(v[0], v[1], v[2]); return [v[0] / l, v[1] / l, v[2] / l]; };
const LIGHT = nrm([-0.62, 0.5, 0.6]);                       // low daylight from the upper left → long shadows to the right
const SV: P2 = [-LIGHT[0] / LIGHT[2], -LIGHT[1] / LIGHT[2]];
const THETA_CITY = 128;
let cs = 1, sn = 0;
const setTheta = (d: number): void => { cs = Math.cos(d * D2R); sn = Math.sin(d * D2R); };
const R = (x: number, y: number, z: number): P3 => { const dx = x - PIV[0], dy = y - PIV[1]; return [dx * cs - dy * sn, dx * sn + dy * cs, z]; };
const S = (a: number, b: number, z: number): P2 => [(a - b) * C30, (a + b) * 0.5 - z];
const f1 = (n: number): number => Math.round(n * 100) / 100;
const pt = (q: P3): string => { const s = S(q[0], q[1], q[2]); return f1(s[0]) + ' ' + f1(s[1]); };

const cl = (x: number, a = 0, b = 1): number => (x < a ? a : x > b ? b : x);
const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
const prog = (t: number, a: number, d: number): number => cl((t - a) / d);
const eOut = (x: number): number => 1 - Math.pow(1 - x, 4);                  // confident arrival, same family as cubic-bezier(.16,1,.3,1)
const eInOut = (x: number): number => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const eSine = (x: number): number => -(Math.cos(Math.PI * x) - 1) / 2;
const eIn = (x: number): number => x * x * x;
const eBack = (x: number, s: number): number => { const c = s + 1; return 1 + c * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2); };
const dropOff = (p: number, h: number): number => { const k = 0.7; if (p < k) { const q = p / k; return h * (1 - q * q); } const q = (p - k) / (1 - k); return h * 0.035 * Math.sin(Math.PI * q) * (1 - q); };

/* colour */
const hex = (h: string): RGB => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const toHex = (c: RGB): string => '#' + c.map((v) => Math.round(cl(v, 0, 255)).toString(16).padStart(2, '0')).join('');
const mixC = (a: RGB, b: RGB, t: number): RGB => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const MAT = {                                                // [sunlit, shade]
  ctx: [hex('#f4f2ee'), hex('#cfcac1')],                     // context: neighbours, the existing house, the city
  neu: [hex('#fff5e4'), hex('#c99f62')],                     // new model pieces: warm card (what you can build)
  add: [hex('#ffe4b5'), hex('#d9a35a')],                     // the addition: a faint amber wash on white card
  suite: [hex('#f8b84a'), hex('#b9680f')],                   // the secondary suite: the one amber piece
  slab: [hex('#ffffff'), hex('#e0dcd4')],
  park: [hex('#eef0e3'), hex('#cfd2c0')],
  city: [hex('#fefefc'), hex('#d9d5cc')],                    // the opening city: whiter card, more light
  tower: [hex('#ffffff'), hex('#d6d1c7')],
} satisfies Record<string, Mat>;
type MatName = keyof typeof MAT;
/* the option pictures' palette: the artifact's report-model symbols (index.html:505 rc-m1..7, shared/iso-model.mjs:23-27), whiter than the scene's
   warm card; iso-model has no 'add' (its rear addition is 'neu') and no park, city or tower (the pictures draw none) */
const ISO_MAT: Record<MatName, Mat> = { ...MAT,
  ctx: [hex('#f7f4ee'), hex('#c9c0b0')], neu: [hex('#ffffff'), hex('#d5ccbd')], add: [hex('#ffffff'), hex('#d5ccbd')],
  suite: [hex('#ffe6b3'), hex('#e0a54e')], slab: [hex('#f8f6f1'), hex('#d8d0c2')] };
const shadeOf = (mat: Mat, ndl: number): string => toHex(mixC(mat[1], mat[0], cl(0.25 + ndl * 1.1)));

/* solids */
function boxS(b: B6): Solid {
  const [x0, x1, y0, y1, z0, z1] = b;
  return { p: [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]],
    f: [[4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]] };
}
function gableS(b: B6, ax: 'x' | 'y' | undefined): Solid {
  const [x0, x1, y0, y1, z0, z1] = b;
  if (ax === 'x') { const ym = (y0 + y1) / 2; return { p: [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [x0, ym, z1], [x1, ym, z1]], f: [[0, 1, 5, 4], [3, 2, 5, 4], [0, 4, 3], [1, 5, 2]] }; }
  const xm = (x0 + x1) / 2;
  return { p: [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [xm, y0, z1], [xm, y1, z1]], f: [[0, 4, 5, 3], [1, 4, 5, 2], [0, 1, 4], [3, 2, 5]] };
}
type Kind = 'box' | 'gable';
const solidOf = (k: Kind, b: B6, ax?: 'x' | 'y' | undefined): Solid => (k === 'gable' ? gableS(b, ax) : boxS(b));
type Face = { d: string; col: string; vert: boolean };
// faces: [{d, col, vert}] for the faces turned toward the viewer, shaded by the fixed daylight
function faces(sol: Solid, mat: Mat, skipTop?: boolean | undefined): { out: Face[]; key: number; z: number } {
  const rp = sol.p.map((q) => R(q[0], q[1], q[2]));
  let cx = 0, cy = 0, cz = 0; for (const q of rp) { cx += q[0]; cy += q[1]; cz += q[2]; } cx /= rp.length; cy /= rp.length; cz /= rp.length;
  const out: Face[] = [];
  sol.f.forEach((f, fi) => {
    if (skipTop && fi === 0 && f.length === 4 && sol.p.length === 8) return;
    const P = f.map((i) => ix(rp, i, O3));
    let nx = 0, ny = 0, nz = 0;
    for (let i = 0; i < P.length; i++) { const a = ix(P, i, O3), b = ix(P, (i + 1) % P.length, O3); nx += (a[1] - b[1]) * (a[2] + b[2]); ny += (a[2] - b[2]) * (a[0] + b[0]); nz += (a[0] - b[0]) * (a[1] + b[1]); }
    let fx = 0, fy = 0, fz = 0; for (const q of P) { fx += q[0]; fy += q[1]; fz += q[2]; } fx = fx / P.length - cx; fy = fy / P.length - cy; fz = fz / P.length - cz;
    if (nx * fx + ny * fy + nz * fz < 0) { nx = -nx; ny = -ny; nz = -nz; }
    const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
    if (nx + ny + nz <= 1e-4) return;
    out.push({ d: 'M' + P.map(pt).join('L') + 'Z', col: shadeOf(mat, nx * LIGHT[0] + ny * LIGHT[1] + nz * LIGHT[2]), vert: Math.abs(nz) < 0.05 });
  });
  return { out, key: cx + cy, z: Math.min(...rp.map((q) => q[2])) };
}
// ground shadow of a solid: hull of its points pushed along the light onto ground g
function hull(ps: P2[]): P2[] {
  ps.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cr = (o: P2, a: P2, b: P2): number => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const Z: P2 = [0, 0];
  const lo: P2[] = [], up: P2[] = [];
  for (const p of ps) { while (lo.length >= 2 && cr(ix(lo, lo.length - 2, Z), ix(lo, lo.length - 1, Z), p) <= 0) lo.pop(); lo.push(p); }
  for (let i = ps.length - 1; i >= 0; i--) { const p = ix(ps, i, Z); while (up.length >= 2 && cr(ix(up, up.length - 2, Z), ix(up, up.length - 1, Z), p) <= 0) up.pop(); up.push(p); }
  up.pop(); lo.pop(); return lo.concat(up);
}
function shadowD(points: P3[], g: number): string {
  const ps = points.map((q): P2 => { const r = R(q[0], q[1], q[2]); const h = Math.max(0, r[2] - g); return [r[0] + h * SV[0], r[1] + h * SV[1]]; });
  const H = hull(ps); if (H.length < 3) return '';
  return 'M' + H.map((q) => pt([q[0], q[1], g])).join('L') + 'Z';
}
function sphereShadow(x: number, y: number, z: number, r: number, g: number): string {
  const ps: P3[] = [];
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; for (const lat of [-0.6, 0, 0.6]) { const rr = r * Math.cos(Math.asin(lat)); ps.push([x + rr * Math.cos(a), y + rr * Math.sin(a), z + lat * r]); } }
  return shadowD(ps, g);
}
const flatD = (x0: number, x1: number, y0: number, y1: number, z: number): string => 'M' + ([[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]] as P3[]).map((q) => pt(R(q[0], q[1], q[2]))).join('L') + 'Z';

/* The city (static layer, drawn once at θ_city). Block: two rows of 16 lots, lane between, streets 20 m.
   The viewer looks north (toward −y), so blocks paint south → north and west → east, each row back to front. */
const LW = 7.6, LD = 37, LANE = 6, BW = 16 * LW, BD = LD * 2 + LANE, ST = 20;
const BX0 = -7 * LW;                                          // the typical lot is lot 7 of block (0,0)
const MODEL_LOTS = [6, 7, 8];                                 // these lots live in the model layer
type CityItem = { tree: P3 } | { s: Solid; m: Mat; top?: boolean | undefined };
function cityLayer(): string {
  let seed = 11; const rnd = (): number => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  setTheta(THETA_CITY);
  const g = 0.35;
  const parts: string[] = [], shadows: string[] = [];
  // lake, waterfront and the table edge of the model city
  parts.push(`<path d="${flatD(-700, 600, -1000, 300, 0)}" fill="#f4f3ef"/><path d="${flatD(-560, 420, 300, 760, 0)}" fill="#f0f2ee"/><path d="${flatD(-560, 420, 300, 303, 0.01)}" fill="#d5dad4"/>`);
  const blocks: Array<{ i: number; j: number; x: number; y: number }> = [];
  for (let j = 2; j >= -9; j--) for (let i = -4; i <= 3; i++) blocks.push({ i, j, x: BX0 + i * (BW + ST), y: j * (BD + ST) });
  // slabs first (card thickness), all blocks
  const slabFaces: Record<string, string> = {};
  for (const b of blocks) {
    const park = b.i === -2 && b.j === -1;
    for (const f of faces(boxS([b.x, b.x + BW, b.y, b.y + BD, 0, g]), park ? MAT.park : MAT.slab).out) (slabFaces[f.col] = (slabFaces[f.col] || '') + f.d);
  }
  for (const c in slabFaces) parts.push(`<path d="${slabFaces[c]}" fill="${c}"/>`);
  const shadowAt = parts.length; parts.push('');
  type Groups = { southTrees: CityItem[]; south: CityItem[]; southG: CityItem[]; northG: CityItem[]; north: CityItem[]; northTrees: CityItem[] };
  const groups: Groups[] = [];
  for (const b of blocks) {
    const detail = Math.abs(b.i) <= 1 && Math.abs(b.j) <= 1;
    const park = b.i === -2 && b.j === -1;
    const towers = b.j === 2 && b.i <= -1;
    const gs: Groups = { southTrees: [], south: [], southG: [], northG: [], north: [], northTrees: [] };
    if (park) {
      for (let k = 0; k < 34; k++) gs.north.push({ tree: [b.x + 6 + rnd() * (BW - 12), b.y + 6 + rnd() * (BD - 12), 1.6 + rnd() * 1.6] });
    } else if (towers) {
      const n = 2 + Math.floor(rnd() * 2);
      for (let k = 0; k < n; k++) { const w = 18 + rnd() * 10, x = b.x + 8 + k * (BW - 16) / n, y = b.y + 14 + rnd() * 20, h = 45 + rnd() * 70;
        gs.south.push({ s: boxS([x, x + w, b.y + 8, b.y + BD - 8, g, g + 9]), m: MAT.tower });
        gs.north.push({ s: boxS([x + 2, x + w - 2, y, y + w - 2, g + 9, g + 9 + h]), m: MAT.tower }); }
    } else {
      for (const row of [1, 0]) {
        if (detail) {
          for (let l = 0; l < 16; l++) {
            if (b.i === 0 && b.j === 0 && row === 0 && MODEL_LOTS.includes(l)) continue;
            const lx = b.x + l * LW, sb = 5.5 + rnd() * 1.6, dp = 11 + rnd() * 4, h = 5.6 + rnd() * 1.8, flat = rnd() < 0.16;
            const y0 = row === 0 ? b.y + sb : b.y + BD - sb - dp, y1 = y0 + dp;
            const list = row === 0 ? gs.north : gs.south;
            list.push({ s: boxS([lx + 0.9, lx + LW - 0.9, y0, y1, g, g + h]), m: MAT.city, top: !flat });
            if (!flat) list.push({ s: gableS([lx + 0.9, lx + LW - 0.9, y0, y1, g + h, g + h + 2 + rnd() * 0.6], 'y'), m: MAT.city });
            if (rnd() < 0.32) { const gy0 = row === 0 ? b.y + LD - 6.2 : b.y + LD + LANE + 0.6; (row === 0 ? gs.northG : gs.southG).push({ s: boxS([lx + 1.2, lx + 5, gy0, gy0 + 5.6, g, g + 2.6]), m: MAT.city }); }
            if (l % 2 === 0) (row === 0 ? gs.northTrees : gs.southTrees).push({ tree: [lx + 3.8, row === 0 ? b.y - 3.4 : b.y + BD + 3.4, 2.3 + rnd() * 0.7] });
          }
        } else {
          for (let s4 = 0; s4 < 4; s4++) {
            const lx = b.x + s4 * 4 * LW, sb = 6, dp = 12 + rnd() * 2.5, h = 6 + rnd() * 2.6;
            const y0 = row === 0 ? b.y + sb : b.y + BD - sb - dp;
            const list = row === 0 ? gs.north : gs.south;
            const pitched = rnd() < 0.6;
            list.push({ s: boxS([lx + 0.9, lx + 4 * LW - 0.9, y0, y0 + dp, g, g + h]), m: MAT.city, top: pitched });
            if (pitched) list.push({ s: gableS([lx + 0.9, lx + 4 * LW - 0.9, y0, y0 + dp, g + h, g + h + 2.4], 'x'), m: MAT.city });
          }
        }
      }
    }
    groups.push(gs);
  }
  const treeParts = (list: CityItem[]): string => {
    let base = '', hi = '';
    for (const it of list) { if (!('tree' in it)) continue; const [x, y, r] = it.tree; const c = R(x, y, g + r + 0.8); const s = S(c[0], c[1], c[2]);
      base += `M${f1(s[0] - r)} ${f1(s[1])}a${r} ${r} 0 1 0 ${f1(2 * r)} 0a${r} ${r} 0 1 0 ${f1(-2 * r)} 0Z`;
      const hr = r * 0.55, hx = s[0] - r * 0.28, hy = s[1] - r * 0.3; hi += `M${f1(hx - hr)} ${f1(hy)}a${f1(hr)} ${f1(hr)} 0 1 0 ${f1(2 * hr)} 0a${f1(hr)} ${f1(hr)} 0 1 0 ${f1(-2 * hr)} 0Z`;
      shadows.push(sphereShadow(x, y, g + r + 0.8, r, g)); }
    return base ? `<path d="${base}" fill="#d7dac8"/><path d="${hi}" fill="#eef0e6"/>` : '';
  };
  const solidParts = (list: CityItem[]): string => {
    const vert: Record<string, string> = {}, top: Record<string, string> = {}; const order: Array<[boolean, string]> = [];
    for (const it of list) {
      if ('tree' in it) continue;
      const F = faces(it.s, it.m, it.top);
      for (const f of F.out) { const bag = f.vert ? vert : top; if (!(f.col in bag)) order.push([f.vert, f.col]); bag[f.col] = (bag[f.col] || '') + f.d; }
      shadows.push(shadowD(it.s.p, g));
    }
    let s = '';
    for (const [v, c] of order) if (v) s += `<path d="${vert[c]}" fill="${c}"/>`;
    for (const [v, c] of order) if (!v) s += `<path d="${top[c]}" fill="${c}"/>`;
    return s;
  };
  for (const gs of groups) {
    parts.push(treeParts(gs.southTrees), solidParts(gs.south), solidParts(gs.southG), solidParts(gs.northG), solidParts(gs.north.filter((x) => !('tree' in x))), treeParts(gs.north.filter((x) => 'tree' in x)), treeParts(gs.northTrees));
  }
  parts[shadowAt] = `<path d="${shadows.join('')}" fill="rgb(96,78,50)" fill-opacity=".1"/>`;
  return `<g stroke="rgba(110,92,64,.12)" stroke-width=".5" stroke-linejoin="round">${parts.join('')}</g>`;
}

/* The model: the typical lot and its two neighbours on a card plinth. Pieces assemble per option. b = [x0, x1, y0, y1, z0, z1] above the plinth top. */
const PLINTH = [-6.8, 14.4, -6, LD + LANE] as const;
type Ctx = { k: Kind; b: B6; ax?: 'x' | 'y' | undefined; m: MatName };
const NEIGHBOURS: Ctx[] = [
  { k: 'box', b: [-6.7, -0.9, 6, 19, 0, 6.2], m: 'ctx' }, { k: 'gable', b: [-6.7, -0.9, 6, 19, 6.2, 8.6], ax: 'y', m: 'ctx' },
  { k: 'box', b: [8.5, 14.3, 7, 20, 0, 6.8], m: 'ctx' }, { k: 'gable', b: [8.5, 14.3, 7, 20, 6.8, 9.0], ax: 'y', m: 'ctx' },
  { k: 'box', b: [9.6, 13.4, 31.2, 36.6, 0, 2.6], m: 'ctx' },
];
const TREES: P3[] = [[-3.8, -3.2, 2.5], [11.4, -3.2, 2.4], [-3.4, 31.5, 2.7], [11.9, 26.2, 2.1]];
// in: drop {drop:h} · slide {slide:[dx,dy]} · grow {grow:b} · morph {from:id} (default for a kept id); d = delay, u = duration (ms)
// out (pieces leaving): lift {lift:h} · slide {slide:[dx,dy]} · into {into:b}
type In = { drop?: number | undefined; slide?: P2 | undefined; grow?: B6 | undefined; from?: string | undefined; d?: number | undefined; u?: number | undefined };
type Out = { lift?: number | undefined; slide?: P2 | undefined; into?: B6 | undefined; d: number; u: number };
type Piece = { id: string; k: Kind; b: B6; ax?: 'x' | 'y' | undefined; m: MatName; in?: In | undefined };
type Spec = { pieces: Piece[]; out?: Record<string, Out> | undefined; map: Record<string, Piece> };
const box = (id: string, b: B6, m?: MatName, inn?: In | undefined): Piece => ({ id, k: 'box', b, m: m || 'neu', in: inn });
const gab = (id: string, b: B6, ax: 'x' | 'y', m?: MatName, inn?: In | undefined): Piece => ({ id, k: 'gable', b, ax, m: m || 'neu', in: inn });
const EXIST = (): Piece[] => [box('e1', [0.9, 6.7, 7, 18, 0, 3], 'ctx'), box('e2', [0.9, 6.7, 7, 18, 3, 6], 'ctx'), gab('eroof', [0.9, 6.7, 7, 18, 6, 8.4], 'y', 'ctx')];
const spec = (pieces: Piece[], out?: Record<string, Out> | undefined): Spec => { const map: Record<string, Piece> = {}; pieces.forEach((p) => (map[p.id] = p)); return { pieces, out, map }; };
/** A fresh copy each start (the engine re-times the morphs of a kept option set in place, as the artifact does at load). */
const specsAll = (): Spec[] => [
  spec([box('e1', [0.9, 6.7, 7, 18, 0, 3], 'ctx'), box('e2', [0.9, 6.7, 7, 18, 3, 6], 'ctx'), gab('eroof', [0.9, 6.7, 7, 18, 6, 8.4], 'y', 'ctx')]),
  // 1 · Detached house: the old house lifts away; floors slide in and stack, the roof drops on
  spec([box('f1', [0.9, 6.7, 6, 23, 0, 2.8], 'neu', { slide: [0, -12], d: 120, u: 700 }), box('f2', [0.9, 6.7, 6, 23, 2.8, 5.6], 'neu', { drop: 6, d: 420, u: 520 }),
    box('f3', [0.9, 6.7, 6, 23, 5.6, 8.4], 'neu', { drop: 6, d: 610, u: 520 }), gab('roofP', [0.9, 6.7, 6, 23, 8.4, 10.8], 'y', 'neu', { drop: 5, d: 820, u: 480 })],
  { eroof: { lift: 7, d: 0, u: 380 }, e2: { lift: 7, d: 80, u: 380 }, e1: { lift: 7, d: 160, u: 380 } }),
  // 2 · Detached house (flat roof), session 11 (RR-0609, the phone version is the master): the Processing demo's drawing (what-we-checked-demo.html:537-540):
  // the pitched roof lifts away; a top storey grows up in its place and a flat lid drops on
  spec([box('f1', [0.9, 6.7, 6, 23, 0, 2.8], 'neu'), box('f2', [0.9, 6.7, 6, 23, 2.8, 5.6], 'neu'), box('f3', [0.9, 6.7, 6, 23, 5.6, 8.4], 'neu'),
    box('f4', [0.9, 6.7, 6, 23, 8.4, 10.2], 'neu', { grow: [0.9, 6.7, 6, 23, 8.4, 8.5], d: 320, u: 640 }), box('roofF2', [0.7, 6.9, 5.8, 23.2, 10.2, 10.6], 'neu', { drop: 5, d: 860, u: 440 })],
  { roofP: { lift: 6, d: 0, u: 340 } }),
  // 3 · Houseplex: the flat lid lifts; the floors shorten to a front block; a rear block grows; a new lid drops on
  spec([box('f1', [0.9, 6.7, 6, 15.3, 0, 3.1], 'neu', { from: 'f1', d: 160, u: 640 }), box('f2', [0.9, 6.7, 6, 15.3, 3.1, 6.2], 'neu', { from: 'f2', d: 220, u: 640 }),
    box('f3', [0.9, 6.7, 6, 15.3, 6.2, 9.3], 'neu', { from: 'f3', d: 280, u: 640 }),
    box('b1', [0.9, 6.7, 15.7, 25.4, 0, 3.1], 'neu', { grow: [0.9, 6.7, 15.3, 15.4, 0, 3.1], d: 640, u: 620 }), box('b2', [0.9, 6.7, 15.7, 25.4, 3.1, 6.2], 'neu', { grow: [0.9, 6.7, 15.3, 15.4, 3.1, 6.2], d: 710, u: 620 }),
    box('b3', [0.9, 6.7, 15.7, 25.4, 6.2, 9.3], 'neu', { grow: [0.9, 6.7, 15.3, 15.4, 6.2, 9.3], d: 780, u: 620 }), box('roofF', [0.7, 6.9, 5.8, 25.6, 9.3, 9.8], 'neu', { drop: 5, d: 1080, u: 440 })],
  { roofF2: { lift: 6, d: 0, u: 340 }, f4: { lift: 6, d: 60, u: 340 } }),   // the Processing demo's out (:542)
  // 4 · House with a secondary suite: back to one house; the ground floor slides out and the amber suite slides in under it
  spec([box('f2', [0.9, 6.7, 6, 23, 2.8, 5.6], 'neu', { from: 'f2', d: 260, u: 600 }), box('f3', [0.9, 6.7, 6, 23, 5.6, 8.4], 'neu', { from: 'f3', d: 300, u: 600 }),
    box('su', [0.9, 6.7, 6, 23, 0, 2.8], 'suite', { slide: [0, -14], d: 300, u: 640 }), gab('roofP', [0.9, 6.7, 6, 23, 8.4, 10.8], 'y', 'neu', { drop: 5, d: 1000, u: 460 })],
  { roofF: { lift: 6, d: 0, u: 340 }, b1: { into: [0.9, 6.7, 15.3, 15.4, 0, 3.1], d: 120, u: 460 }, b2: { into: [0.9, 6.7, 15.3, 15.4, 3.1, 6.2], d: 160, u: 460 }, b3: { into: [0.9, 6.7, 15.3, 15.4, 6.2, 9.3], d: 200, u: 460 },
    f1: { slide: [0, 15], d: 300, u: 420 } }),
  // 5 · Garden suite: the house settles back to the existing house; a small two-storey suite assembles in the rear yard
  spec([box('e1', [0.9, 6.7, 7, 18, 0, 3], 'ctx', { from: 'su', d: 280, u: 620 }), box('e2', [0.9, 6.7, 7, 18, 3, 6], 'ctx', { from: 'f2', d: 280, u: 620 }),
    gab('eroof', [0.9, 6.7, 7, 18, 6, 8.4], 'y', 'ctx', { drop: 4, d: 760, u: 460 }),
    box('g1', [1.2, 6.4, 25.5, 32.5, 0, 2.9], 'neu', { slide: [0, 9], d: 400, u: 620 }), box('g2', [1.2, 6.4, 25.5, 32.5, 2.9, 5.6], 'neu', { drop: 5, d: 640, u: 480 }),
    gab('groof', [1.2, 6.4, 25.5, 32.5, 5.6, 7.3], 'x', 'neu', { drop: 4, d: 860, u: 440 })],
  { roofP: { lift: 6, d: 0, u: 340 }, f3: { lift: 7, d: 110, u: 360 } }),
  // 6 · Laneway suite: the garden suite glides back to the lane and lengthens; its pitched roof swaps for a flat one
  spec([...EXIST(), box('l1', [0.9, 6.7, 27.6, 36.4, 0, 3], 'neu', { from: 'g1', d: 260, u: 760 }), box('l2', [0.9, 6.7, 27.6, 36.4, 3, 5.9], 'neu', { from: 'g2', d: 320, u: 760 }),
    box('lroof', [0.8, 6.8, 27.5, 36.5, 5.9, 6.3], 'neu', { drop: 4, d: 1000, u: 420 })],
  { groof: { lift: 5, d: 0, u: 340 } }),
  // 7 · Renovation (addition): the suite lifts away; an addition extrudes from the back wall of the existing house
  spec([...EXIST(), box('a1', [1.2, 6.4, 18, 24, 0, 3], 'add', { grow: [1.2, 6.4, 17.9, 18, 0, 3], d: 300, u: 700 }), box('a2', [1.2, 6.4, 18, 24, 3, 5.7], 'add', { grow: [1.2, 6.4, 17.9, 18, 3, 5.7], d: 420, u: 700 }),
    box('aroof', [1.1, 6.5, 17.9, 24.1, 5.7, 6.1], 'add', { drop: 4, d: 900, u: 420 })],
  { lroof: { lift: 5, d: 0, u: 320 }, l2: { lift: 6, d: 80, u: 360 }, l1: { lift: 6, d: 160, u: 360 } }),
  // 8 · Houseplex (6 units), session 9 (RR-0609, the phone version is the master): the Processing demo's drawing (small-pages-v8/
  // what-we-checked-demo.html:541-546, SPEC_ALL[3]): the addition and the existing house lift; a front block and a rear block of three floors
  // (two units a floor, six homes) assemble; a flat lid drops on. Its floors' morph sources are not in Option 7, so they are re-timed as drops.
  spec([box('f1', [0.9, 6.7, 6, 15.3, 0, 3.1], 'neu', { from: 'f1', d: 160, u: 640 }), box('f2', [0.9, 6.7, 6, 15.3, 3.1, 6.2], 'neu', { from: 'f2', d: 220, u: 640 }),
    box('f3', [0.9, 6.7, 6, 15.3, 6.2, 9.3], 'neu', { from: 'f3', d: 280, u: 640 }),
    box('b1', [0.9, 6.7, 16.1, 25.4, 0, 3.1], 'neu', { grow: [0.9, 6.7, 15.3, 15.4, 0, 3.1], d: 640, u: 620 }), box('b2', [0.9, 6.7, 16.1, 25.4, 3.1, 6.2], 'neu', { grow: [0.9, 6.7, 15.3, 15.4, 3.1, 6.2], d: 710, u: 620 }),
    box('b3', [0.9, 6.7, 16.1, 25.4, 6.2, 9.3], 'neu', { grow: [0.9, 6.7, 15.3, 15.4, 6.2, 9.3], d: 780, u: 620 }), box('roofF', [0.7, 6.9, 5.8, 25.6, 9.3, 9.8], 'neu', { drop: 5, d: 1080, u: 440 })],
  { aroof: { lift: 5, d: 0, u: 320 }, a2: { lift: 6, d: 60, u: 340 }, a1: { lift: 6, d: 120, u: 340 }, eroof: { lift: 6, d: 0, u: 340 }, e2: { lift: 7, d: 80, u: 360 }, e1: { lift: 7, d: 160, u: 360 } }),
];
const vol = (b: B6): number => (b[1] - b[0]) * (b[3] - b[2]) * (b[5] - b[4]);
const lerpB = (a: B6, b: B6, t: number): B6 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t), lerp(a[3], b[3], t), lerp(a[4], b[4], t), lerp(a[5], b[5], t)];
const matMix = (a: MatName, b: MatName, t: number): Mat => [mixC(MAT[a][0], MAT[b][0], t), mixC(MAT[a][1], MAT[b][1], t)];
const fmt = (n: number): string => Math.round(n).toLocaleString('en-CA');
const TICK = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

type PieceAt = { k: Kind; b: B6; ax?: 'x' | 'y' | undefined; mat: Mat; op: number };
type ModelState = { dz: number; g: number; disc: number; plinth: number; discScale?: number | undefined; lane?: number | undefined; block: number; lot: number; ctx?: number | undefined; fill?: number | undefined; sink?: number | undefined; body?: number | undefined };
type ModelOpt = { iso?: boolean | undefined; noNeighbours?: boolean | undefined; ctxOp?: number | undefined; treeOp?: number | undefined; noTrees?: boolean | undefined; flat?: boolean | undefined };
type Drawn = { key: number; z: number; fp: readonly number[]; svg: string };
type CtxMemo = { drawn: Drawn[]; sh: string; shFade: string; treeDone?: boolean | undefined; treeDrawn: Drawn[]; treeSh: string };

const CTX_MEMO = new Map<string, CtxMemo>();   // static context (neighbours, trees) per angle and height: built once, reused while nothing changes
/* the model layer at time t */
function modelSVG(st: ModelState, pieces: PieceAt[], opt: ModelOpt = {}): string {
  const g = st.g, out: string[] = [], M = opt.iso ? ISO_MAT : MAT;
  // turntable and plinth
  if (st.disc > 0.001) {
    const Rr = 20, c0 = S(0, 0, Math.max(0, st.dz - 0.9)), c1 = S(0, 0, st.dz), cs0 = S(st.dz * SV[0], st.dz * SV[1], 0), rx = Rr * Math.SQRT2 * C30, ry = Rr * Math.SQRT2 * 0.5;
    const dsc = st.discScale == null ? 1 : st.discScale;
    out.push(`<g opacity="${f1(st.disc)}" transform="translate(${f1(c1[0])} ${f1(c1[1])}) scale(${f1(dsc)}) translate(${f1(-c1[0])} ${f1(-c1[1])})"><ellipse cx="${f1(cs0[0] + 3)}" cy="${f1(cs0[1] + 2)}" rx="${f1(rx * 1.04)}" ry="${f1(ry * 1.06)}" fill="rgb(96,78,50)" fill-opacity="${f1(0.17 - st.dz * 0.012)}" filter="url(#lsa-softer)"/>`
      + `<path d="M${f1(c0[0] - rx)} ${f1(c1[1])}V${f1(c0[1])}A${f1(rx)} ${f1(ry)} 0 0 0 ${f1(c0[0] + rx)} ${f1(c0[1])}V${f1(c1[1])}Z" fill="#dcd8d0"/>`
      + `<ellipse cx="${f1(c1[0])}" cy="${f1(c1[1])}" rx="${f1(rx)}" ry="${f1(ry)}" fill="#efede8" stroke="rgba(110,92,64,.18)" stroke-width=".6"/>`);
    const nd = [-30, -24, -18].map((a) => R(PIV[0] + 18.5 * Math.cos(a * D2R), PIV[1] + 18.5 * Math.sin(a * D2R), st.dz));
    out.push(`<path d="M${nd.map(pt).join('L')}" fill="none" stroke="#b9ae9b" stroke-width="1.6" stroke-linecap="round"/></g>`);
  }
  const bodyAt = out.length;
  if (st.plinth > 0.001) {
    const pf = faces(boxS([PLINTH[0], PLINTH[1], PLINTH[2], PLINTH[3], st.dz, g]), M.slab).out;
    const strip = opt.iso ? '#ece6da' : '#efede8';
    out.push(`<g opacity="${f1(st.plinth)}">${pf.map((f) => `<path d="${f.d}" fill="${f.col}"/>`).join('')}`
      + `<path d="${flatD(PLINTH[0], PLINTH[1], LD, LD + LANE, g)}" fill="${toHex(mixC(hex(strip), hex('#f7e5c0'), st.lane || 0))}"/><path d="${flatD(PLINTH[0], PLINTH[1], -6, -2.2, g)}" fill="${strip}"/>`
      + `<path d="M${pt(R(0, 0, g))}L${pt(R(0, LD, g))}M${pt(R(LW, 0, g))}L${pt(R(LW, LD, g))}" stroke="rgba(110,92,64,.2)" stroke-width=".6" fill="none"/></g>`);
  }
  if (st.block > 0.001) out.push(`<path d="${flatD(BX0, BX0 + BW, 0, BD, 0.36)}" fill="none" stroke="#e08a00" stroke-opacity="${f1(st.block)}" stroke-width="1.5"/>`);
  if (st.lot > 0.001) out.push(`<path d="${flatD(0, LW, 0, LD, g + 0.01)}" class="lotp" fill="#f59e0b" fill-opacity="${f1((opt.iso ? 0.2 : 0.24 * (st.fill == null ? 1 : st.fill)) * st.lot)}" stroke="${opt.iso ? '#d98a00' : '#e08a00'}" stroke-opacity="${f1(st.lot)}" stroke-width="${opt.iso ? 1.3 : 1.5}"/>`);   // pictures: iso-model.mjs:112
  // items: neighbours, trees, pieces; shadows first, then painter-sorted solids
  const items: Array<{ s: Solid; mat: Mat; op: number; fp: B6 }> = [];
  const nb = opt.noNeighbours ? [] : NEIGHBOURS;
  const nOp = opt.ctxOp == null ? (st.ctx == null ? 0.62 : st.ctx) : opt.ctxOp;
  const sk = 1 - (st.sink || 0);   // neighbours sink into the plinth before the fold
  const ck = `${cs},${sn},${g},${sk},${nOp},${opt.treeOp},${opt.noTrees ? 1 : 0},${nb.length},${opt.iso ? 1 : 0}`;
  let ctxC = CTX_MEMO.get(ck);
  if (!ctxC) {
    const made: CtxMemo = { drawn: [], sh: '', shFade: '', treeDrawn: [], treeSh: '' };
    for (const n of nb) { const b: B6 = [n.b[0], n.b[1], n.b[2], n.b[3], n.b[4] * sk + g, n.b[5] * sk + g]; const so = solidOf(n.k, b, n.ax), F = faces(so, M[n.m]), d = shadowD(so.p, g);
      if (nOp >= 0.999) made.sh += d; else if (nOp > 0.02) made.shFade += `<path d="${d}" fill-opacity="${f1(0.15 * nOp)}"/>`;
      made.drawn.push({ key: F.key, z: F.z, fp: b, svg: (nOp < 0.999 ? `<g opacity="${f1(nOp)}">` : '') + F.out.map((f) => `<path d="${f.d}" fill="${f.col}"/>`).join('') + (nOp < 0.999 ? '</g>' : '') }); }
    if (CTX_MEMO.size > 400) CTX_MEMO.clear();
    CTX_MEMO.set(ck, made);
    ctxC = made;
  }
  for (const p of pieces) { const b: B6 = [p.b[0], p.b[1], p.b[2], p.b[3], p.b[4] + g, p.b[5] + g]; items.push({ s: solidOf(p.k, b, p.ax), mat: p.mat, op: p.op, fp: b }); }
  let sh = ctxC.sh, shFade = ctxC.shFade;
  const drawn = ctxC.drawn.slice();
  const treesFresh = !ctxC.treeDone;
  for (const it of items) {
    const F = faces(it.s, it.mat); const d = shadowD(it.s.p, g);
    if (it.op >= 0.999) sh += d; else if (it.op > 0.02) shFade += `<path d="${d}" fill-opacity="${f1(0.15 * it.op)}"/>`;
    drawn.push({ key: F.key, z: F.z, fp: it.fp, svg: (it.op < 0.999 ? `<g opacity="${f1(it.op)}">` : '') + F.out.map((f) => `<path d="${f.d}" fill="${f.col}"/>`).join('') + (it.op < 0.999 ? '</g>' : '') });
  }
  if (ctxC.treeDone) { drawn.push(...ctxC.treeDrawn); sh += ctxC.treeSh; }
  else { ctxC.treeDrawn = []; ctxC.treeSh = ''; ctxC.treeDone = true; }
  if (treesFresh && !opt.noTrees && opt.treeOp !== 0) for (const tr of TREES) {
    const [x, y, r] = tr, cz = g + (1.1 + r) * sk, c = R(x, y, cz), s = S(c[0], c[1], c[2]), b0 = S(c[0], c[1], g);
    if (opt.treeOp == null || opt.treeOp > 0.5) { const tsd = sphereShadow(x, y, cz, r, g); sh += tsd; ctxC.treeSh += tsd; }
    const tdr: Drawn = { key: c[0] + c[1], z: g, fp: [x - r, x + r, y - r, y + r], svg: (opt.treeOp != null && opt.treeOp < 1 ? `<g opacity="${f1(opt.treeOp)}">` : '<g>') + `<path d="M${f1(b0[0])} ${f1(b0[1])}V${f1(s[1] + r * 0.6)}" stroke="#c9bfad" stroke-width="1.2"/><circle cx="${f1(s[0])}" cy="${f1(s[1])}" r="${r}" fill="url(#${opt.iso ? 'lsa-sage' : 'lsa-sph'})" stroke="${opt.iso ? 'rgba(92,104,72,.18)' : 'rgba(110,92,64,.14)'}" stroke-width=".5"/></g>` }; drawn.push(tdr); ctxC.treeDrawn.push(tdr);
  }
  // painter order: solids whose footprints overlap (stacked floors, a piece sliding under others) paint bottom-up; otherwise far to near
  const fp = (d: Drawn, i: number): number => ix(d.fp, i, 0);
  const over = (a: Drawn, b: Drawn): boolean => fp(a, 0) < fp(b, 1) - 0.05 && fp(b, 0) < fp(a, 1) - 0.05 && fp(a, 2) < fp(b, 3) - 0.05 && fp(b, 2) < fp(a, 3) - 0.05;
  drawn.sort((a, b) => (over(a, b) && Math.abs(a.z - b.z) > 0.05 ? a.z - b.z : a.key - b.key || a.z - b.z));
  out.push(`<g fill="rgb(96,78,50)" ${opt.flat ? '' : 'filter="url(#lsa-soft)"'}><path d="${sh}" fill-opacity=".15"/>${shFade}</g>`);
  out.push(`<g stroke="rgba(104,86,58,.26)" stroke-width=".7" stroke-linejoin="round">${drawn.map((d) => d.svg).join('')}</g>`);
  if (st.body != null && st.body < 0.999) return out.slice(0, bodyAt).join('') + (st.body > 0.003 ? `<g opacity="${f1(st.body)}">${out.slice(bodyAt).join('')}</g>` : '');
  return out.join('');
}

/* Session 10 step A (RR-0604 (2), RR-0608): the option pictures. The artifact's cover cells show each option as a white-card model on its plinth with
   the neighbours and trees, at the option's report angle, every one in one shared frame so they compare (shared/iso-model.mjs, ISO_VB at
   index.html:1180). Here they are the engine's own drawing (modelSVG over the option's pieces), so the cover and the scene are one world. */
const ISO_VB = [-32.91, -20.86, 74.36, 45.36] as const;
let thumbSpecs: Spec[] | null = null;
/** Option n's picture (1-based, the report numbering): an svg string in the shared frame (class rc-svg; the cover cell sizes it). */
export function thumbSVG(n: number): string {
  thumbSpecs ??= specsAll();
  setTheta(ix(ISO_TH, n - 1, THETA_CITY));
  const pcs: PieceAt[] = ix(thumbSpecs, n, spec([])).pieces.map((p) => ({ k: p.k, b: p.b, ax: p.ax, mat: ISO_MAT[p.m], op: 1 }));
  const body = modelSVG({ g: 0.6, dz: 0, disc: 0, plinth: 1, lot: 1, block: 0 }, pcs, { ctxOp: 0.72, iso: true });
  return `<svg class="rc-svg" viewBox="${ISO_VB.join(' ')}" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">${body}</svg>`;
}

/** Session 10 step B (RR-0604 (2)): every option picture of the landing sample in scope, by the sample's option ids in report order (option n =
 * ids[n - 1]): each empty slot naming an option ([data-thumb-option], the step 2 rows and the alert card row) and each option card of #sample
 * (a picture layer in its picture box, index.html:567 .ropt .pic .model). Drawn once; a card already pictured is left. */
export function fillThumbs(scope: ParentNode, ids: readonly string[]): void {
  ids.forEach((id) => {
    const svg = thumbSVG(hasModel(idNumber(id)) ? idNumber(id) : 0); // task-138 (MF-141): by the id's number, an option with no model draws the existing house; prior thumbSVG(i + 1)
    scope.querySelectorAll<HTMLElement>(`[data-thumb-option="${id}"]`).forEach((e) => { e.innerHTML = svg; });
    const box = scope.querySelector<HTMLElement>(`#sample article[data-section="option"][id="${id}"] [data-picture]`);
    if (box === null || box.querySelector('.lsa-pic') !== null) return;
    const pic = document.createElement('span'); pic.className = 'lsa-pic'; pic.setAttribute('aria-hidden', 'true'); pic.innerHTML = svg; box.prepend(pic);
  });
}

/** The engine's hooks (the artifact's window.__demo, wire.js): seek(ms) renders that exact moment and pauses; replay plays again from 0. */
export type SampleController = { TIMING: typeof TIMING; T_FOLD: number; T_READY: number; T_DONE: number; seek: (ms: number) => void; play: () => void; replay: () => void; toEnd: () => void; readonly state: string; destroy: () => void };
/** onReady (task-481): called each time the report is ready (the end of a play, Skip, or the end at once). */
export type SampleModel = { steps: Step[]; options: SceneOption[]; words: SceneWords; ready: string; onReady?: (() => void) | undefined };

/** Starts the scene engine on the sample box's root: draws t = 0, plays once when the box is 35% in view, ends at once when it leaves mid-play. */
export function startSample(root: HTMLElement, model: SampleModel): SampleController {
  const part = <E extends Element>(name: string): E => { const e = root.querySelector<E>(`[data-part="${name}"]`); if (e === null) throw new Error(`landing sample: no ${name}`); return e; };
  const stage = part<HTMLElement>('stage'), fwin = part<HTMLElement>('fwin'), fclip = part<HTMLElement>('fclip'), facts = part<HTMLOListElement>('facts'), ready = part<HTMLElement>('ready');
  const sv = part<SVGSVGElement>('sv'), flipg = part<SVGGElement>('flipg'), cam = part<SVGGElement>('cam'), city = part<SVGGElement>('city'), dyn = part<SVGGElement>('dyn');
  const lab = part<HTMLElement>('lab'), labIn = part<HTMLElement>('labIn'), labO = part<HTMLElement>('labO'), labT = part<HTMLElement>('labT'), labN = part<HTMLElement>('labN');
  const bl = part<HTMLElement>('bl'), blRoll = part<HTMLElement>('blRoll'), blBar = part<HTMLElement>('blBar'), wmk = part<HTMLElement>('wmk');
  const cover = part<HTMLElement>('cover'), cvbg = part<HTMLElement>('cvbg');
  const cvhead = [...cover.querySelectorAll<HTMLElement>('.rc-wm, .bpr-cover, .rc-addr')];
  const cells = [...cover.querySelectorAll<HTMLAnchorElement>('.rc-gi')];
  const frame = root.closest<HTMLElement>('.landing-frame');
  const status = frame?.querySelector<HTMLElement>('[data-testid="landing-status"]') ?? null, progI = frame?.querySelector<HTMLElement>('.lsa-prog-fill') ?? null;
  // the report view's scroller (the frame's demo area), the sample that continues under the cover, and the frame bar's Skip / Replay link
  const scroller = root.parentElement, sample = frame?.querySelector<HTMLElement>('#sample') ?? null;
  const ctl = frame?.querySelector<HTMLAnchorElement>('[data-testid="landing-frame-bar"] a[href="/#sample"]') ?? null;
  const VIEW = 'app' as 'app' | 'web';
  const STEPS = model.steps;
  const OPTIONS = model.options;
  const ANIM = OPTIONS;   // W-1: the options with an engine size (report numbering kept)
  const NOPT = ANIM.length, LANE_K = (ANIM.findIndex((o) => o.n === 6) + 1) || 99;
  const { T_FOLD, T_READY, T_DONE } = timesOf(NOPT);
  const THETA = ANIM.map((o) => ix(ISO_TH, o.n - 1, THETA_CITY));   // each built option stops at its report thumbnail angle
  // The fold builds the report top (the cover, session 10 step A); the last built option's model shrinks into its own cell.
  const thumbN = (c: Element): number => Number(c.querySelector<HTMLElement>('[data-thumb]')?.dataset.thumb ?? 0);
  const LAST_CELL = cells.findIndex((c) => thumbN(c) === ANIM[NOPT - 1]?.n);

  const SPECS_ALL = specsAll();
  const SPECS: Spec[] = [ix(SPECS_ALL, 0, spec([])), ...ANIM.map((o) => ix(SPECS_ALL, o.n, spec([])))];
  for (let k = 1; k < SPECS.length; k++) { let j = 0; const prevMap = ix(SPECS, k - 1, spec([])).map; ix(SPECS, k, spec([])).pieces.forEach((p) => { if (p.in && p.in.from && !prevMap[p.in.from]) p.in = { drop: 6, d: 120 + 190 * j++, u: 520 }; }); }
  const specAt = (k: number): Spec => ix(SPECS, k, spec([]));
  // share of an option's new pieces that have landed: drives the size count, so it ends as the last piece (the roof) lands
  function builtShare(k: number, tl: number): number {
    const ps = specAt(k).pieces.filter((p) => p.m !== 'ctx' && p.in);
    let s = 0, w = 0; for (const p of ps) { const v = vol(p.b) * (p.k === 'gable' ? 0.5 : 1); s += v * eInOut(prog(tl, p.in?.d || 0, p.in?.u || 600)); w += v; }
    return s / w;
  }
  // the pieces on the plinth at time t: [{k, b, ax, mat, op}]
  function piecesAt(t: number): PieceAt[] {
    const O = TIMING.options;
    let k = 0; for (let i = 1; i <= NOPT; i++) if (t >= O.start + (i - 1) * O.each) k = i;
    const sp = specAt(k);
    if (k === 0) return sp.pieces.map((p) => ({ k: p.k, b: p.b, ax: p.ax, mat: MAT[p.m], op: 1 }));
    const prev = specAt(k - 1), tl = t - (O.start + (k - 1) * O.each), res: PieceAt[] = [];
    const sources = new Set(sp.pieces.filter((p) => p.in && p.in.from).map((p) => p.in?.from));
    for (const p of prev.pieces) {
      if (sources.has(p.id)) continue;
      const kept = sp.map[p.id]; if (kept && (!kept.in || kept.in.from)) continue;
      const ex: Out = (sp.out && sp.out[p.id]) || { lift: 6, d: 0, u: 360 };
      const q = prog(tl, ex.d, ex.u); if (q >= 1) continue;
      let b: B6 = [...p.b], op = 1;
      if (ex.lift) { const z = ex.lift * eIn(q) * 1.4; b[4] += z; b[5] += z; op = 1 - cl((q - 0.2) / 0.8); }
      else if (ex.slide) { const e = eIn(q); b[0] += ex.slide[0] * e; b[1] += ex.slide[0] * e; b[2] += ex.slide[1] * e; b[3] += ex.slide[1] * e; op = 1 - cl((q - 0.35) / 0.65); }
      else if (ex.into) { b = lerpB(p.b, ex.into, eInOut(q)); op = 1 - cl((q - 0.75) / 0.25); }
      res.push({ k: p.k, b, ax: p.ax, mat: MAT[p.m], op });
    }
    for (const p of sp.pieces) {
      const i: In = p.in || { from: p.id, d: 0, u: 600 };
      const src = i.from ? prev.map[i.from] : undefined;
      const q = prog(tl, i.d || 0, i.u || 600);
      let b: B6 = [...p.b], op = 1, mat: Mat = MAT[p.m];
      if (src) { const e = eInOut(q); b = lerpB(src.b, p.b, e); mat = src.m === p.m ? MAT[p.m] : matMix(src.m, p.m, e); }
      else if (i.drop) { if (q <= 0) continue; const z = dropOff(q, i.drop); b[4] += z; b[5] += z; op = cl(q / 0.22); }
      else if (i.slide) { if (q <= 0) continue; const e = 1 - eBack(q, 0.35); b[0] += i.slide[0] * e; b[1] += i.slide[0] * e; b[2] += i.slide[1] * e; b[3] += i.slide[1] * e; op = cl(q / 0.3); }
      else if (i.grow) { if (q <= 0) continue; b = lerpB(i.grow, p.b, eBack(q, 0.25)); }
      res.push({ k: p.k, b, ax: p.ax, mat, op });
    }
    return res;
  }


  /* The camera: one continuous move. Scale interpolates in log space; the target follows the scale so the lot holds its place on screen while the
     city falls away (no swing). It eases through street level. */
  const GL = 0.35 + 4.6;
  type Frame = { cx: number; cy: number; bw: number; bh: number; cap: number; fy: number };
  // what the camera frames for option k, in projected units at the current angle: the lot for 1–3, the pieces plus the house for 4–6
  function optFrame(k: number, zoff: number, rnIn?: number | undefined): Frame {
    const rn = rnIn || ix(ANIM, k - 1, { n: 1, label: '', name: '', size: 0 }).n; const ps: P3[] = [];
    if (rn <= 4) { for (const x of [0, LW]) for (const y of [-2, LD + LANE]) for (const z of [0, 10]) ps.push([x, y, z + zoff]); }
    else for (const p of ix(SPECS_ALL, rn, spec([])).pieces) for (const x of [p.b[0], p.b[1]]) for (const y of [p.b[2] - 2, p.b[3] + 2]) for (const z of [0, p.b[5]]) ps.push([x, y, z + zoff]);
    const q = ps.map((v) => { const r = R(v[0], v[1], v[2]); return S(r[0], r[1], r[2]); });
    const xs = q.map((v) => v[0]), ys = q.map((v) => v[1]);
    return { cx: (Math.max(...xs) + Math.min(...xs)) / 2, cy: (Math.max(...ys) + Math.min(...ys)) / 2, bw: Math.max(...xs) - Math.min(...xs), bh: Math.max(...ys) - Math.min(...ys), cap: rn <= 4 ? 1 : 0.85, fy: rn <= 4 ? 0 : 0.04 };
  }
  const CAM = { city: { T: [-30, -150, 0] as P3, s: 0.5 }, lot: { T: [PIV[0], PIV[1], 2] as P3, s: 4.6 }, opts: { s: 7.5 } };
  let W = 358, H = 440, K = 1;
  function camAt(t: number): { s: number; fy: number; ts: P2 } {
    const A = TIMING.approach, O = TIMING.options;
    let fy = 0.5;
    const x = 0.06 + 0.94 * cl(t / A.end), e = (eSine(x) - eSine(0.06)) / (1 - eSine(0.06)), u = e + (A.slowAtStreet / (2 * Math.PI)) * Math.sin(2 * Math.PI * e);
    const s0 = CAM.city.s, s2 = CAM.lot.s;
    let s = Math.exp(lerp(Math.log(s0), Math.log(s2), u));
    const w = (1 / s0 - 1 / s) / (1 / s0 - 1 / s2);
    let T: P3 = [lerp(CAM.city.T[0], CAM.lot.T[0], w), lerp(CAM.city.T[1], CAM.lot.T[1], w), lerp(CAM.city.T[2], CAM.lot.T[2], w)];
    T = [T[0], T[1], T[2] + 0.15 * TIMING.lift.height * eOut(prog(t, TIMING.lift.start, TIMING.lift.dur))];
    const r = eInOut(prog(t, TIMING.reframe.start, TIMING.reframe.dur));
    fy = lerp(0.5, 0.3, r);
    const o = NOPT ? eInOut(prog(t, O.start - O.reframeLead, O.reframeDur)) : 0;
    fy = lerp(fy, VIEW === 'web' ? 0.52 : 0.54, o);
    const tp0 = R(T[0], T[1], T[2]); let ts = S(tp0[0], tp0[1], tp0[2]);
    if (o > 0) {
      let k = 1; for (let i = 1; i <= NOPT; i++) if (t >= O.start + (i - 1) * O.each) k = i;
      let fr = optFrame(k, GL);
      if (k > 1) { const a = optFrame(k - 1, GL), m = eInOut(prog(t, O.start + (k - 1) * O.each, 900)); fr = { cx: lerp(a.cx, fr.cx, m), cy: lerp(a.cy, fr.cy, m), bw: lerp(a.bw, fr.bw, m), bh: lerp(a.bh, fr.bh, m), cap: lerp(a.cap, fr.cap, m), fy: lerp(a.fy, fr.fy, m) }; }
      const sFit = fr.cap * Math.min(CAM.opts.s, (W / K - 28) / fr.bw, (H * 0.72 / K) / fr.bh, (W / K - 16) / (2 * 20 * Math.SQRT2 * C30));
      fy += fr.fy * o;   // options 4–6 sit at 0.58 under the label
      s = lerp(s, sFit, o); ts = [lerp(ts[0], fr.cx, o), lerp(ts[1], fr.cy, o)];
    }
    return { s, fy, ts };
  }
  function thetaAt(t: number): number {
    // each turn eases from wherever the model is to the next stop; between turns it drifts on slowly in the same direction (continuous)
    const O = TIMING.options;
    if (t < O.start) return THETA_CITY;
    let from = THETA_CITY;
    for (let i = 0; i < NOPT; i++) {
      const s0 = O.start + i * O.each, s1 = i < NOPT - 1 ? s0 + O.each : Infinity, th = ix(THETA, i, THETA_CITY), dir = th >= from ? 1 : -1;
      const f0 = from;
      const at = (x: number): number => f0 + (th - f0) * eInOut(prog(x, s0 + O.turnDelay, O.turn)) + dir * O.drift * Math.max(0, Math.min(x, T_FOLD + 700) - s0) / 1000;
      if (t < s1) return at(t);
      from = at(s1);
    }
    return from;
  }

  /* DOM */
  city.innerHTML = cityLayer();
  // the cover pictures (index.html:1156-1181): each cell's option drawn by the engine; THUMB holds where the camera target sits in each picture
  const THUMB = cells.map((c) => {
    // task-138 (MF-141): a cell of an option with no model (o9 to o13) draws the existing house, thumbSVG(0), which every renovation starts from.
    const n0 = thumbN(c), n = hasModel(n0) ? n0 : 0, th = c.querySelector<HTMLElement>('[data-thumb]');
    if (th) th.innerHTML = thumbSVG(n);
    setTheta(ix(ISO_TH, n - 1, THETA_CITY)); const fr = optFrame(0, 0.6, n || undefined);
    return { x0: ISO_VB[0], y0: ISO_VB[1], w: ISO_VB[2], h: ISO_VB[3], p: [fr.cx, fr.cy] as P2 };
  });
  // by-law rows
  blRoll.innerHTML = ROLL.concat(SETTLED).map((r, i) => { const [id, title] = r.split('|'); return `<div class="bl-r${i >= ROLL.length ? ' set' : ''}"><span>${id}</span><span>${title}</span><i class="ck">${i >= ROLL.length ? TICK : ''}</i></div>`; }).join('');
  const setRows = [...blRoll.querySelectorAll<HTMLElement>('.set')];
  // facts
  const NARROW = fwin.clientWidth > 0 && fwin.clientWidth < 400;
  const ROW_H = NARROW ? 40 : 28, VIS = NARROW ? 5 : 6;
  root.classList.toggle('narrow', NARROW); root.style.setProperty('--fh', VIS * ROW_H + 'px');
  const lis = [...facts.children].filter((e): e is HTMLLIElement => e instanceof HTMLLIElement);
  lis.forEach((li, i) => { li.style.top = i * ROW_H + 'px'; });
  const liState = lis.map(() => '');
  const fill = (tx: Element, segs: Seg[]): void => {
    tx.textContent = '';
    for (const s of segs) {
      if (!s.num && !s.bold) { tx.append(s.t); continue; }
      const b = document.createElement('b');
      if (s.num) { b.className = 'num'; b.dataset.to = String(parseInt(s.t.replace(/[^0-9]/g, ''), 10)); }
      b.textContent = s.t; tx.append(b);
    }
  };

  /* render(t): every visible state is a function of t */
  function measure(): void {
    W = stage.clientWidth || 358; H = stage.clientHeight || 440; K = Math.min(W / 358, H / 360);
    sv.setAttribute('viewBox', `0 0 ${W} ${H}`);
  }
  let lastCityOp = -1, lastLab = -1, lastDynKey = '';
  function render(t: number, opt: { allDone?: boolean | undefined } = {}): void {
    const O = TIMING.options, F = TIMING.fold;
    // camera + turntable
    const th = Math.round(thetaAt(t) / 0.05) * 0.05; setTheta(th);   // 0.05° steps: invisible, and lets unchanged frames skip work
    const c = camAt(t), sc = c.s * K, ts = c.ts;
    cam.setAttribute('transform', `translate(${f1(W / 2)} ${f1(H * c.fy)}) scale(${sc.toFixed(4)}) translate(${f1(-ts[0])} ${f1(-ts[1])})`);
    // city dissolves while the model lifts onto the turntable
    const L = TIMING.lift, CO = TIMING.cityOut, cq0 = prog(t, CO.start, CO.dur), lp = eOut(prog(t, L.start, L.dur));
    const cityOp = f1(1 - eInOut(prog(t, CO.start + CO.dur - 450, 450)));   // held opaque while it sinks, faded only at the end
    city.setAttribute('transform', `translate(0 ${f1(eIn(cq0) * 26)})`);
    if (cityOp !== lastCityOp) { city.setAttribute('opacity', String(cityOp)); city.style.display = cityOp <= 0 ? 'none' : ''; lastCityOp = cityOp; }
    const lift = L.height * lp;
    const st: ModelState = { dz: Math.max(0, lift - 0.6), g: 0.35 + lift, disc: eOut(prog(t, L.start, 400)), plinth: eOut(prog(t, L.start, 400)), discScale: 0.88 + 0.12 * eOut(prog(t, L.start, 500)),
      lane: Math.sin(Math.PI * prog(t, O.start + (LANE_K - 1) * O.each + 250, O.each - 250)) * 0.9,
      block: prog(t, TIMING.blockGlow.in, TIMING.blockGlow.fade) * (1 - prog(t, TIMING.blockGlow.out, TIMING.blockGlow.fade)),
      lot: eOut(prog(t, TIMING.lotTint.in, TIMING.lotTint.fade)), ctx: 1, fill: lerp(1, 0.22, eInOut(prog(t, O.start - 200, 900))) };
    const q6 = opt.allDone ? 1 : eInOut(prog(t, T_FOLD + F.flip, F.flipDur));
    const modelOp = 1 - cl((q6 - 0.9) / 0.1);   // stays opaque while it shrinks; hands over to cell 6 only once the sizes match
    st.body = modelOp;
    const fd = eIn(prog(t, T_FOLD - F.clear, F.clear)); st.sink = fd; st.disc *= 1 - eInOut(prog(t, T_FOLD + F.discOut, F.discDur)); st.ctx = 1 - cl((fd - 0.7) / 0.3);
    const pcs = piecesAt(t), mo: ModelOpt = { treeOp: 1 - cl((fd - 0.7) / 0.3) };
    const dk = th + '|' + JSON.stringify(st) + '|' + mo.treeOp + '|' + pcs.map((p) => p.b.map(f1).join(',') + p.op + p.mat[0][0]).join(';');
    if (dk !== lastDynKey) { dyn.innerHTML = modelOp > 0.003 || st.disc > 0.003 ? modelSVG(st, pcs, mo) : ''; lastDynKey = dk; }

    // by-law card
    const B = TIMING.bylaw;
    const bin = eOut(prog(t, B.in, B.inDur)), bout = prog(t, B.out, B.outDur);
    bl.style.opacity = String(f1(bin * (1 - eOut(bout))));
    bl.style.transform = `translateY(${f1((1 - bin) * 26 + eIn(bout) * 14)}px) scale(${f1(0.97 + 0.03 * bin)})`;
    const rp = prog(t, B.roll, B.rollDur), re = 1 - Math.pow(1 - rp, 3.2);
    const rowH = (blRoll.firstElementChild instanceof HTMLElement ? blRoll.firstElementChild.offsetHeight : 0) || 26, travel = ROLL.length * rowH;
    blRoll.style.marginTop = '0px';
    blRoll.style.transform = `translateY(${f1(-travel * re)}px)`;
    const vel = rp > 0 && rp < 1 ? 3.2 * Math.pow(1 - rp, 2.2) : 0;
    blRoll.style.filter = vel > 0.25 ? `blur(${f1(Math.min(1.1, vel * 0.5))}px)` : 'none';
    blBar.style.transform = `scaleX(${f1(re)})`;
    setRows.forEach((r, i) => { const q = eOut(prog(t, B.check + i * B.checkStep, B.checkDur)); const ck = r.lastElementChild;
      if (ck instanceof HTMLElement) { ck.style.opacity = String(f1(q)); ck.style.transform = `scale(${f1(0.5 + 0.5 * eBack(q, 1.4))})`; }
      r.style.color = q > 0.5 ? 'var(--ink)' : ''; });

    // option label: slides up out, the next slides up in, the size counts up
    let k = 0; for (let i = 1; i <= NOPT; i++) if (t >= O.start + (i - 1) * O.each) k = i;
    let labOp = 0, labY = 0, show = k;
    if (k > 0) {
      const tl = t - (O.start + (k - 1) * O.each);
      const swapAt = 180;
      let to = 1, ty = 0;
      if (k > 1 && tl < swapAt) { show = k - 1; const q = eIn(prog(tl, swapAt - 160, 160)); to = 1 - q; ty = -8 * q; labOp = 1; }
      else if (k > 1) { const q = eOut(prog(tl, swapAt, 300)); to = q; ty = 10 * (1 - q); labOp = 1; }
      else { const q = eOut(prog(tl, swapAt, O.labelIn)); labOp = q; labY = 12 * (1 - q); }
      labIn.style.setProperty('--to', String(f1(to))); labIn.style.setProperty('--ty', f1(ty) + 'px');
      const fq = prog(t, T_FOLD, F.labelOut); if (fq > 0) { labOp *= 1 - fq; labY -= 8 * fq; }
      const shown = ix(OPTIONS, show - 1, { n: 0, label: '', name: '', size: 0 });
      if (show !== lastLab) { labO.textContent = shown.label; labT.textContent = shown.name; lastLab = show; }
      const n = show === k ? shown.size * builtShare(k, tl) : shown.size;   // 0 until the first piece moves; ends as the roof lands
      labN.textContent = fmt(n);
    }
    lab.style.opacity = String(f1(labOp)); labIn.style.transform = `translateY(${f1(labY)}px)`;

    // the finish (index.html:1257-1296): the model shrinks into its own cell, the others are dealt from the turntable into theirs, then the white card rises behind them
    const fit = Math.min(1, (H - 20) / (cover.offsetHeight || 1));
    const folding = t >= T_FOLD || opt.allDone === true;
    cover.style.opacity = folding ? '1' : '0';
    cover.style.transform = `translateY(-50%) scale(${f1(fit)})`;
    const bp = opt.allDone ? 1 : eOut(prog(t, T_FOLD + F.card, F.cardDur));
    cvbg.style.opacity = String(f1(opt.allDone ? 1 : eInOut(prog(t, T_FOLD + F.card, F.cardDur))));
    cvbg.style.transform = `translateY(${f1((1 - bp) * 30)}px) rotateX(${f1((1 - bp) * 20)}deg) scale(${f1(0.96 + 0.04 * bp)})`;
    cover.style.setProperty('--sh', String(f1(bp)));
    const hp = opt.allDone ? 1 : eOut(prog(t, T_FOLD + F.head, F.headDur));
    cvhead.forEach((e) => { e.style.opacity = String(f1(hp)); e.style.transform = `translateY(${f1((1 - hp) * 8)}px)`; });
    wmk.style.opacity = String(f1(0.88 * (1 - prog(t, T_FOLD, 300)) * (1 - cl(+bl.style.opacity))));
    if (!folding || opt.allDone) { flipg.setAttribute('transform', ''); sv.style.zIndex = ''; }
    if (folding) {
      const cx = W / 2, cy = H * c.fy, ccx = cover.offsetLeft + cover.offsetWidth / 2, ccy = cover.offsetTop;
      sv.style.zIndex = q6 < 1 && !opt.allDone ? '2' : '';
      cells.forEach((el, i) => {
        const th = el.firstElementChild, cap = el.lastElementChild, m = THUMB[i];
        if (!(th instanceof HTMLElement) || !(cap instanceof HTMLElement) || m === undefined) return;
        const tw = th.offsetWidth, thh = th.offsetHeight, sc0 = Math.min(tw / m.w, thh / m.h) || 1;
        // where the camera target sits inside this picture, relative to its centre
        const dx0 = (tw - m.w * sc0) / 2 + (m.p[0] - m.x0) * sc0 - tw / 2, dy0 = (thh - m.h * sc0) / 2 + (m.p[1] - m.y0) * sc0 - thh / 2;
        const ex = ccx + (th.offsetLeft + tw / 2 - cover.offsetWidth / 2) * fit, ey = ccy + (th.offsetTop + thh / 2 - cover.offsetHeight / 2) * fit;
        const k0 = (c.s * K) / (sc0 * fit);
        let q: number, op: number;
        if (i === LAST_CELL) { // the live model scales as one group into this cell, then the picture takes over
          const ql = opt.allDone ? 1 : prog(t, T_FOLD + F.flip, F.flipDur), qs = 1 - Math.pow(1 - ql, 3);   // shrink leads, travel follows
          const fx = ex + dx0 * fit, fy2 = ey + dy0 * fit, m6 = Math.exp(lerp(0, Math.log(1 / k0), qs));
          flipg.setAttribute('transform', q6 > 0 && q6 < 1 ? `translate(${f1(lerp(cx, fx, q6))} ${f1(lerp(cy, fy2, q6))}) scale(${m6.toFixed(4)}) translate(${f1(-cx)} ${f1(-cy)})` : '');
          q = 1; op = cl((q6 - 0.88) / 0.12);
        } else { q = eOut(prog(t, T_FOLD + F.deal + i * F.dealStep, F.dealDur)); op = cl(q * 3); }
        if (opt.allDone) { q = 1; op = 1; }
        const k = i === LAST_CELL ? lerp(k0, 1, q) : lerp(0.85, 1, q);   // the others rise into their own cells from just below
        const tx = i === LAST_CELL ? ((cx - ex) / fit - k * dx0) * (1 - q) : 0, ty = i === LAST_CELL ? ((cy - ey) / fit - k * dy0) * (1 - q) : 20 * (1 - q);
        th.style.opacity = String(f1(op)); th.style.transform = q >= 1 ? 'none' : `translate(${f1(tx)}px, ${f1(ty)}px) scale(${f1(k)})`;
        th.style.zIndex = q < 1 ? '2' : '';
        const cq = opt.allDone ? 1 : cl((prog(t, T_FOLD + F.head, F.headDur) - 0.2) / 0.8) * (i === LAST_CELL ? cl((t - (T_FOLD + F.flip + F.flipDur)) / 160) : cl((q - 0.7) / 0.3));
        cap.style.opacity = String(f1(cq)); cap.style.transform = `translateY(${f1((1 - cq) * 4)}px)`;
      });
    }

    // facts: each appears, works, resolves with a count-up; the window keeps the newest in view
    let off = 0;
    lis.forEach((li, i) => {
      const [a, d] = ix(TIMING.facts, i, [0, 0]);
      const vis = t >= a, done = t >= a + d || opt.allDone;
      const st2 = !vis && !opt.allDone ? 'hide' : done ? 'done' : 'on';
      const step = ix(STEPS, i, { active: '', done: [] });
      const tx = li.querySelector('.tx');
      if (st2 !== liState[i] && tx) {
        liState[i] = st2;
        li.className = st2 === 'on' ? 'on' : '';
        if (st2 === 'on') tx.textContent = step.active.replace(/(…|\.\.\.)$/, '') + '…';   /* one ellipsis: the server verbs already carry one */ else if (st2 === 'done') fill(tx, step.done); else tx.textContent = '';
      }
      const qi = opt.allDone || a === 0 ? 1 : eOut(prog(t, a, TIMING.factIn));   // the first line is there from the first frame
      li.style.opacity = st2 === 'hide' ? '0' : String(f1(qi));
      li.style.transform = `translateY(${f1((1 - qi) * 6)}px)`;
      const ic = li.firstElementChild instanceof HTMLElement ? li.firstElementChild : null;
      if (st2 === 'done') {
        const cq = opt.allDone ? 1 : 1 - Math.pow(1 - prog(t, a + d, TIMING.count), 3);
        li.querySelectorAll<HTMLElement>('.num').forEach((n) => (n.textContent = fmt(+(n.dataset.to ?? 0) * cq)));
        const pq = opt.allDone ? 1 : eOut(prog(t, a + d, TIMING.factPop));
        if (ic) ic.style.transform = `scale(${f1(0.4 + 0.6 * pq)})`;
      } else if (ic) ic.style.transform = '';
      if (i >= VIS) off += ROW_H * eOut(prog(t, a, TIMING.factScroll));
    });
    off += 2 * ROW_H * eOut(prog(t, T_READY, TIMING.readyMove));   // whole rows, so no row is left half-clipped
    const mask = t >= T_READY && VIEW === 'app' ? 'none' : '';   // the list moves up to make room for the ready line
    fclip.style.webkitMaskImage = mask; fclip.style.maskImage = mask;
    facts.style.transform = VIEW === 'app' && !opt.allDone ? `translateY(${f1(-off)}px)` : 'none';
    facts.setAttribute('aria-busy', t >= T_READY || opt.allDone ? 'false' : 'true');

    // ready line (the app view: in the checklist box)
    const rq = opt.allDone ? 1 : eOut(prog(t, T_READY + (VIEW === 'app' ? 120 : 0), TIMING.readyIn));
    if (rq > 0 && !ready.textContent) ready.textContent = model.ready;
    if (rq <= 0 && ready.textContent) ready.textContent = '';
    ready.style.opacity = String(f1(rq)); ready.style.transform = `translateY(${f1((1 - rq) * 4)}px)`;
  }

  /* playback (wire.js; index.html:1332-1397). Plays once when the box is 35% in view; ends at once when it leaves mid-play; Skip while playing,
     Replay after (the frame bar link, a plain link to /#sample without the script); seek(ms) for the render checks. R-D3 (one hand-off): at the end
     the cover settles as the top of the full sample in the same frame (the report view, .rv), which keeps its height and scrolls, with
     "Scroll the sample" under it. */
  let t0 = 0, raf = 0, state = 'idle', rvOn = false, H0 = 0;
  const SKIP_D = 'M3 3l6 5-6 5zM12 3v10', REPLAY_D = 'M2.5 8a5.5 5.5 0 1 0 1.6-3.9M2.5 2.5v3h3';
  const say = (s: string): void => { if (status) status.textContent = s; };
  const mode = (run: boolean): void => {
    if (ctl === null) return;
    ctl.hidden = false;
    const word = [...ctl.childNodes].find((n) => n.nodeType === 3);
    if (word) word.textContent = run ? 'Skip' : 'Replay';
    ctl.querySelector('path')?.setAttribute('d', run ? SKIP_D : REPLAY_D);
    ctl.setAttribute('aria-label', run ? 'Skip to the sample report' : 'Replay the sample');
  };
  // the "Scroll the sample" strip under the scroller (index.html:596; a link to the sample, as every landing control)
  const hint = document.createElement('div');
  hint.className = 'lsa-hint'; hint.dataset.part = 'schint'; hint.hidden = true;
  hint.innerHTML = '<a href="#sample" class="lsa-hint-a"><span>Scroll the sample</span><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3 6l5 5 5-5"/></svg></a>';
  const hintA = hint.firstElementChild as HTMLAnchorElement, hintL = hintA.firstElementChild as HTMLElement;
  if (frame) { frame.append(hint); frame.classList.add('lsa-on'); }
  const atEnd = (): boolean => scroller !== null && scroller.scrollHeight > 0 && scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 24;
  const hintSync = (): void => { const e = rvOn && atEnd(); hintL.textContent = e ? 'Back to the top' : 'Scroll the sample'; hintA.classList.toggle('up', e); };
  const fitHeight = (): void => { if (scroller === null || !hint.isConnected) return; scroller.style.height = ''; H0 = scroller.offsetHeight; if (H0 > 0) scroller.style.height = `${H0 - hint.offsetHeight}px`; };
  const enterRV = (animate: boolean): void => {
    const a = cover.getBoundingClientRect();
    rvOn = true; root.classList.add('rv'); frame?.classList.add('lsa-rv'); cells.forEach((x) => x.removeAttribute('tabindex'));
    hint.hidden = false; fitHeight();
    // the cover's parts at rest (the engine left them mid-transform)
    cover.style.transform = 'none'; cover.style.opacity = '1'; cover.style.setProperty('--sh', '1');
    cvbg.style.transform = 'none'; cvbg.style.opacity = '1'; cvhead.forEach((e) => { e.style.transform = 'none'; e.style.opacity = '1'; });
    cells.forEach((c) => { const th = c.firstElementChild, cap = c.lastElementChild;
      if (th instanceof HTMLElement) { th.style.transform = 'none'; th.style.opacity = '1'; th.style.zIndex = ''; }
      if (cap instanceof HTMLElement) { cap.style.opacity = '1'; cap.style.transform = 'none'; } });
    flipg.setAttribute('transform', ''); sv.style.zIndex = '';
    if (scroller) scroller.scrollTop = 0;
    hintSync();
    if (!animate || !a.width || typeof cover.animate !== 'function') return;
    const b = cover.getBoundingClientRect(), k = a.width / b.width;
    cover.animate([{ transformOrigin: '0 0', transform: `translate(${(a.left - b.left).toFixed(1)}px, ${(a.top - b.top).toFixed(1)}px) scale(${k.toFixed(4)})` }, { transformOrigin: '0 0', transform: 'none' }], { duration: 760, easing: 'cubic-bezier(.16,1,.3,1)' });
    sample?.animate([{ opacity: 0, transform: 'translateY(18px)' }, { opacity: 1, transform: 'none' }], { duration: 640, delay: 260, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' });
  };
  const exitRV = (): void => {
    cells.forEach((x) => (x.tabIndex = -1)); rvOn = false; root.classList.remove('rv'); frame?.classList.remove('lsa-rv');
    hint.hidden = true; if (scroller) { scroller.scrollTop = 0; scroller.style.height = ''; }
  };
  const stop = (): void => { cancelAnimationFrame(raf); };
  const resetState = (): void => { liState.fill(''); lastLab = -1; lastCityOp = -1; lastDynKey = ''; };
  const setProg = (t: number): void => { if (progI) progI.style.transform = `scaleX(${Math.min(1, Math.max(0, t) / T_READY).toFixed(3)})`; };
  const done = (animate: boolean): void => { state = 'done'; mode(false); say('Report ready'); setProg(T_READY); enterRV(animate); model.onReady?.(); };
  const loop = (now: number): void => { const t = now - t0; render(t); setProg(t); if (t < T_DONE) raf = requestAnimationFrame(loop); else done(true); };
  const mq = typeof window.matchMedia === 'function' ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  // the calm view (index.html:1376-1379): reduced motion draws the end with every part settled, no motion, no Skip or Replay
  const calm = (): void => {
    stop(); exitRV(); state = 'calm'; root.classList.add('calm'); resetState(); measure();
    render(T_READY + 1000, { allDone: true }); done(false); state = 'calm'; if (ctl) ctl.hidden = true;
  };
  const play = (): void => {
    stop(); exitRV(); root.classList.remove('calm'); resetState(); measure();
    if (mq?.matches) { calm(); return; }
    state = 'playing'; mode(true); say('Building the sample');
    t0 = performance.now(); raf = requestAnimationFrame(loop);
  };
  const toEnd = (): void => { stop(); exitRV(); root.classList.remove('calm'); measure(); render(T_DONE); done(false); };
  const seek = (ms: number): void => { stop(); exitRV(); state = 'seek'; root.classList.remove('calm'); measure(); resetState(); render(ms); setProg(ms); mode(false); };
  const onCtl = (e: MouseEvent): void => { e.preventDefault(); if (state === 'done' || state === 'seek') play(); else toEnd(); };
  const onHint = (e: MouseEvent): void => {
    e.preventDefault(); if (scroller === null) return;
    const b: ScrollBehavior = mq?.matches ? 'auto' : 'smooth';
    if (atEnd()) scroller.scrollTo({ top: 0, behavior: b }); else scroller.scrollBy({ top: scroller.clientHeight * 0.8, behavior: b });
  };
  // the cover's option links (#oN) scroll inside the frame, not the page
  const onCover = (e: MouseEvent): void => {
    const a = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>('a[href^="#"]') : null;
    if (a === null) return; e.preventDefault(); if (!rvOn || scroller === null) return;
    const to = document.getElementById(a.getAttribute('href')?.slice(1) ?? ''); if (to === null) return;
    scroller.scrollTo({ top: scroller.scrollTop + to.getBoundingClientRect().top - scroller.getBoundingClientRect().top - 12, behavior: mq?.matches ? 'auto' : 'smooth' });
  };
  ctl?.addEventListener('click', onCtl); hintA.addEventListener('click', onHint); cover.addEventListener('click', onCover);
  scroller?.addEventListener('scroll', hintSync, { passive: true });
  const hasIO = typeof IntersectionObserver !== 'undefined';
  const io = hasIO ? new IntersectionObserver((es) => { es.forEach((e) => { if (e.isIntersecting && e.intersectionRatio >= 0.35 && state === 'idle') play(); }); }, { threshold: [0, 0.35] }) : null;
  const ioOut = hasIO ? new IntersectionObserver((es) => { if (es[0] && !es[0].isIntersecting && state === 'playing') toEnd(); }) : null;
  // reduced motion, or no IntersectionObserver: the calm view (index.html:1384-1386); turning reduced motion on goes calm
  if (mq?.matches || !io || !ioOut) calm();
  else { measure(); render(0); setProg(0); mode(true); say('Building the sample'); io.observe(root); ioOut.observe(root); }
  const onResize = (): void => {
    if (rvOn) { fitHeight(); hintSync(); return; }
    measure(); if (state === 'idle') render(0); else if (state === 'seek') render(T_READY);
  };
  window.addEventListener('resize', onResize);
  const onMq = (e: { matches: boolean }): void => { if (e.matches) calm(); };
  mq?.addEventListener?.('change', onMq);
  return {
    TIMING, T_FOLD, T_READY, T_DONE, seek, play, replay: play, toEnd,
    get state() { return state; },
    destroy: () => {
      stop(); io?.disconnect(); ioOut?.disconnect(); window.removeEventListener('resize', onResize); mq?.removeEventListener?.('change', onMq); root.classList.remove('calm');
      ctl?.removeEventListener('click', onCtl); hintA.removeEventListener('click', onHint); cover.removeEventListener('click', onCover); scroller?.removeEventListener('scroll', hintSync);
      exitRV(); hint.remove(); frame?.classList.remove('lsa-on');
    },
  };
}
