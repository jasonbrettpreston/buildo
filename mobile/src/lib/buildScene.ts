// SPEC LINK: docs/specs/02-web-admin/128_surface_standard_policy.md §2.1 exception 4 ("Animation / gesture": the animation's motion is client-side),
//            docs/specs/03-mobile/99_mobile_state_architecture.md (animation is one of the five client-side things; it never drives routing or gating)
//
// task-481 A2 (MF-109): the phone's loading animation engine, pure. Every function is a function of the story time t (ms) and the data in
// mobile/src/constants/buildAnimation.ts: no DOM, no React, no I/O, no lot figure. It ports the approved Processing demo's maths
// (~/Buildo-scratch/mcfrontend/small-pages-v8/what-we-checked-demo.html, RR-0517) as the web port typed it (src/components/surfaces/web/sampleScene.ts),
// with three ruled changes: eight options in the operator's order (RR-0609, RR-0518); the turntable stops only fall, so the turn never reverses
// (RR-0667 item 4); each option's camera frame is measured at its stop angle, so the scale eases one way in each turn and option 6 zooms out like
// the others (walk-fix card B-1 item 8). rollerAt is the counter's roll (RR-0580); it has no caller before Phase B (F5). The component that draws
// these strings (BuildAnimation.tsx) is Phase B. No timing number is typed here: every length is read from BUILD_TIMING.
// task-499 D (MF-114; PLAN-499-v4 sections 3 and 4 D; the approved Mock 10, RR-0757, a reference never copied, fe.48): the camera holds the plate's
// centre at one point of the stage and makes one smootherstep move per option, angle and scale together, then holds (C4-C7; RR-0726, RR-0730,
// RR-0732 3); the turn goes both ways (RR-0714 (3); the RR-0667 item 4 fall-only rule and the demo frame fit are retired); the depth sort is a
// separating-plane test plus one ordered pass (Z1); the shadows are soft (P4), the lot tint fades as the options start (P5), the turntable has a
// rim mark (P6); firstInAt gives an option's first new block (L1) and sampleOf its illustrative sample size (R2, RR-0728 counter (a)).
// task-499 F (MF-114; PLAN-499-v4 section 4 F): marks() gains the hold (HOLD_AT, HOLD_MS: the build's last frame holds while the list finishes,
// RR-0750 (2)), and STORY_MS is wall time; sceneAt maps wall time to the drawing's time (held during the hold); rollerAt follows R1 (a quartic
// ease-out from the name to the landing, never above the target, no roll-back, RR-0769 (6)); titleAt is when an option's name comes in (L1);
// modelSVG draws the block's amber outline (st.glow, DEMO:641) and the lot tint at st.fill (P5).
// task-562 C1 (MF-150; PLAN-562-v4 section 3.1; dated 2026-12-22): the file now also holds the engine core ported from the approved mock's engine files
// under RR-1278, RR-1281 and RR-1289, between the ENGINE CORE PORT BEGIN and END lines at its foot; the files are named with their sha256 in
// mobile/src/constants/engine-port-record.json; the old exports above the port are kept until task-563.
import {
  BUILD_CAMERA,
  BUILD_CITY,
  BUILD_ISO_MATERIALS,
  BUILD_MATERIALS,
  BUILD_NEIGHBOURS,
  BUILD_OPTION_KEYS,
  BUILD_PIECE_MOTION,
  BUILD_PLINTH,
  BUILD_ROLLER,
  BUILD_SEQUENCES,
  BUILD_STAGE,
  BUILD_STOPS,
  BUILD_THETA_CITY,
  BUILD_THUMB_ANGLES,
  BUILD_TIMING,
  BUILD_TREES,
  type BuildMaterial,
  type BuildPieceRow,
  type BuildSequenceRow,
} from '../constants/buildAnimation';

type P2 = [number, number];
type P3 = [number, number, number];
type B6 = [number, number, number, number, number, number];
type RGB = [number, number, number];
type Mat = [RGB, RGB];
type Solid = { p: P3[]; f: number[][] };
type Kind = 'box' | 'gable';

/** ix: a read of a[i] with a stated fallback (no index past the end reaches the maths). */
const ix = <T,>(a: readonly T[], i: number, d: T): T => a[i] ?? d;

/* ---------- the marks ---------- */
const O = BUILD_TIMING.options;
const NOPT = BUILD_OPTION_KEYS.length;
/** The story's marks for the eight options (DEMO:306-308): the fold and the ready line in drawing time; HOLD_AT, the drawing time at which the build's
 *  last frame holds (the moment the list window would start to leave, T_FOLD - fold.clear), and HOLD_MS, how long it holds so the list's last tick
 *  lands at list.end and the window leaves one beat later (task-499 F3); STORY_MS, the story's end in wall time (the drawing's end plus the hold). */
export function marks(): { T_FOLD: number; T_READY: number; HOLD_AT: number; HOLD_MS: number; STORY_MS: number } {
  const T_FOLD = O.start + NOPT * O.each;
  const T_READY = T_FOLD + BUILD_TIMING.readyAfterFold;
  const HOLD_AT = T_FOLD - BUILD_TIMING.fold.clear;
  const HOLD_MS = Math.max(0, BUILD_TIMING.list.end + BUILD_TIMING.list.beat - HOLD_AT);
  return { T_FOLD, T_READY, HOLD_AT, HOLD_MS, STORY_MS: T_READY + BUILD_TIMING.readyMove + BUILD_TIMING.hold + HOLD_MS };
}
/** The drawing's time at wall time t (task-499 F16): t before the hold, HOLD_AT during it, then t less the hold (the mock's warp8). */
export function sceneAt(t: number): number {
  const { HOLD_AT, HOLD_MS } = marks();
  return t < HOLD_AT ? t : t < HOLD_AT + HOLD_MS ? HOLD_AT : t - HOLD_MS;
}
/** The option building at t (1..8), or 0 before the first turn. */
export function optionAt(t: number): number {
  let k = 0;
  for (let i = 1; i <= NOPT; i++) if (t >= O.start + (i - 1) * O.each) k = i;
  return k;
}
/** The start of option k's turn (k 1-based). */
export const turnStart = (k: number): number => O.start + (k - 1) * O.each;

/* ---------- geometry: metres; x east, y south, z up; the typical lot is x 0-7.6, y 0-37 ---------- */
const D2R = Math.PI / 180, C30 = Math.cos(Math.PI / 6);
const PIV: P2 = [BUILD_CAMERA.lot.T[0], BUILD_CAMERA.lot.T[1]];
const nrm = (v: P3): P3 => { const l = Math.hypot(v[0], v[1], v[2]); return [v[0] / l, v[1] / l, v[2] / l]; };
const LIGHT = nrm([-0.62, 0.5, 0.6]);
const SV: P2 = [-LIGHT[0] / LIGHT[2], -LIGHT[1] / LIGHT[2]];
let cs = 1, sn = 0;
const setTheta = (d: number): void => { cs = Math.cos(d * D2R); sn = Math.sin(d * D2R); };
const R = (x: number, y: number, z: number): P3 => { const dx = x - PIV[0], dy = y - PIV[1]; return [dx * cs - dy * sn, dx * sn + dy * cs, z]; };
const S = (a: number, b: number, z: number): P2 => [(a - b) * C30, (a + b) * 0.5 - z];
const f1 = (n: number): number => Math.round(n * 100) / 100;
const pt = (q: P3): string => { const s = S(q[0], q[1], q[2]); return f1(s[0]) + ' ' + f1(s[1]); };

const cl = (x: number, a = 0, b = 1): number => (x < a ? a : x > b ? b : x);
const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
const prog = (t: number, a: number, d: number): number => cl((t - a) / d);
const eOut = (x: number): number => 1 - Math.pow(1 - x, 4);
const eInOut = (x: number): number => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const eSine = (x: number): number => -(Math.cos(Math.PI * x) - 1) / 2;
const eIn = (x: number): number => x * x * x;
const eBack = (x: number, s: number): number => { const c = s + 1; return 1 + c * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2); };
const dropOff = (p: number, h: number): number => { const k = 0.7; if (p < k) { const q = p / k; return h * (1 - q * q); } const q = (p - k) / (1 - k); return h * 0.035 * Math.sin(Math.PI * q) * (1 - q); };

const hex = (h: string): RGB => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const toHex = (c: RGB): string => '#' + c.map((v) => Math.round(cl(v, 0, 255)).toString(16).padStart(2, '0')).join('');
const mixC = (a: RGB, b: RGB, t: number): RGB => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const matOf = (pair: readonly [string, string]): Mat => [hex(pair[0]), hex(pair[1])];
const MAT = Object.fromEntries(Object.entries(BUILD_MATERIALS).map(([k, v]) => [k, matOf(v)])) as Record<BuildMaterial, Mat>;
const ISO_MAT = Object.fromEntries(Object.entries(BUILD_ISO_MATERIALS).map(([k, v]) => [k, matOf(v)])) as Record<BuildMaterial, Mat>;
const shadeOf = (mat: Mat, ndl: number): string => toHex(mixC(mat[1], mat[0], cl(0.25 + ndl * 1.1)));

function boxS(b: readonly number[]): Solid {
  const [x0 = 0, x1 = 0, y0 = 0, y1 = 0, z0 = 0, z1 = 0] = b;
  return { p: [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]],
    f: [[4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]] };
}
function gableS(b: readonly number[], ax: 'x' | 'y' | undefined): Solid {
  const [x0 = 0, x1 = 0, y0 = 0, y1 = 0, z0 = 0, z1 = 0] = b;
  if (ax === 'x') { const ym = (y0 + y1) / 2; return { p: [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [x0, ym, z1], [x1, ym, z1]], f: [[0, 1, 5, 4], [3, 2, 5, 4], [0, 4, 3], [1, 5, 2]] }; }
  const xm = (x0 + x1) / 2;
  return { p: [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [xm, y0, z1], [xm, y1, z1]], f: [[0, 4, 5, 3], [1, 4, 5, 2], [0, 1, 4], [3, 2, 5]] };
}
const solidOf = (k: Kind, b: readonly number[], ax?: 'x' | 'y'): Solid => (k === 'gable' ? gableS(b, ax) : boxS(b));
type Face = { d: string; col: string; vert: boolean };
function faces(sol: Solid, mat: Mat, skipTop?: boolean): { out: Face[]; key: number; z: number } {
  const rp = sol.p.map((q) => R(q[0], q[1], q[2]));
  let cx = 0, cy = 0, cz = 0; for (const q of rp) { cx += q[0]; cy += q[1]; cz += q[2]; } cx /= rp.length; cy /= rp.length; cz /= rp.length;
  const out: Face[] = [];
  sol.f.forEach((f, fi) => {
    if (skipTop && fi === 0 && f.length === 4 && sol.p.length === 8) return;
    const P = f.map((i) => ix(rp, i, [0, 0, 0] as P3));
    let nx = 0, ny = 0, nz = 0;
    for (let i = 0; i < P.length; i++) { const a = ix(P, i, [0, 0, 0] as P3), b = ix(P, (i + 1) % P.length, [0, 0, 0] as P3); nx += (a[1] - b[1]) * (a[2] + b[2]); ny += (a[2] - b[2]) * (a[0] + b[0]); nz += (a[0] - b[0]) * (a[1] + b[1]); }
    let fx = 0, fy = 0, fz = 0; for (const q of P) { fx += q[0]; fy += q[1]; fz += q[2]; } fx = fx / P.length - cx; fy = fy / P.length - cy; fz = fz / P.length - cz;
    if (nx * fx + ny * fy + nz * fz < 0) { nx = -nx; ny = -ny; nz = -nz; }
    const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
    if (nx + ny + nz <= 1e-4) return;
    out.push({ d: 'M' + P.map(pt).join('L') + 'Z', col: shadeOf(mat, nx * LIGHT[0] + ny * LIGHT[1] + nz * LIGHT[2]), vert: Math.abs(nz) < 0.05 });
  });
  return { out, key: cx + cy, z: Math.min(...rp.map((q) => q[2])) };
}
function hull(ps: P2[]): P2[] {
  ps.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cr = (o: P2, a: P2, b: P2): number => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo: P2[] = [], up: P2[] = [];
  const top2 = (h: P2[]): [P2, P2] => [ix(h, h.length - 2, [0, 0] as P2), ix(h, h.length - 1, [0, 0] as P2)];
  for (const p of ps) { while (lo.length >= 2 && cr(...top2(lo), p) <= 0) lo.pop(); lo.push(p); }
  for (let i = ps.length - 1; i >= 0; i--) { const p = ix(ps, i, [0, 0] as P2); while (up.length >= 2 && cr(...top2(up), p) <= 0) up.pop(); up.push(p); }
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

/* ---------- the city (drawn once at the city angle and cached; the demo's seeded city on the typical 7.6 x 37 m lot, never this lot's shape) ---------- */
const LW = 7.6, LD = 37, LANE = 6, BW = 16 * LW, BD = LD * 2 + LANE, ST = 20;
const BX0 = -7 * LW;
const MODEL_LOTS = [6, 7, 8];
type CityItem = { tree: P3 } | { s: Solid; m: Mat; top?: boolean };
let cityCache: string | null = null;
/** The opening city as one svg group string (cached: the same string every call). */
export function cityLayer(): string {
  if (cityCache !== null) return cityCache;
  let seed = BUILD_CITY.seed; const rnd = (): number => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  setTheta(BUILD_THETA_CITY);
  const g = 0.35;
  const parts: string[] = [], shadows: string[] = [];
  const [lx0, lx1, ly0, ly1] = BUILD_CITY.lake, [wx0, wx1, wy0, wy1] = BUILD_CITY.waterfront, [ex0, ex1, ey0, ey1] = BUILD_CITY.edge;
  parts.push(`<path d="${flatD(lx0, lx1, ly0, ly1, 0)}" fill="#f4f3ef"/><path d="${flatD(wx0, wx1, wy0, wy1, 0)}" fill="#f0f2ee"/><path d="${flatD(ex0, ex1, ey0, ey1, 0.01)}" fill="#d5dad4"/>`);
  const blocks: Array<{ i: number; j: number; x: number; y: number }> = [];
  for (let j = BUILD_CITY.blocksJ[1]; j >= BUILD_CITY.blocksJ[0]; j--) for (let i = BUILD_CITY.blocksI[0]; i <= BUILD_CITY.blocksI[1]; i++) blocks.push({ i, j, x: BX0 + i * (BW + ST), y: j * (BD + ST) });
  const slabFaces: Record<string, string> = {};
  for (const b of blocks) {
    const park = b.i === -2 && b.j === -1;
    for (const f of faces(boxS([b.x, b.x + BW, b.y, b.y + BD, 0, g]), park ? MAT.park : MAT.slab).out) slabFaces[f.col] = (slabFaces[f.col] ?? '') + f.d;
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
      for (const f of F.out) { const bag = f.vert ? vert : top; if (!(f.col in bag)) order.push([f.vert, f.col]); bag[f.col] = (bag[f.col] ?? '') + f.d; }
      shadows.push(shadowD(it.s.p, g));
    }
    let s = '';
    for (const [v, c] of order) if (v) s += `<path d="${vert[c] ?? ''}" fill="${c}"/>`;
    for (const [v, c] of order) if (!v) s += `<path d="${top[c] ?? ''}" fill="${c}"/>`;
    return s;
  };
  for (const gs of groups) {
    parts.push(treeParts(gs.southTrees), solidParts(gs.south), solidParts(gs.southG), solidParts(gs.northG), solidParts(gs.north.filter((x) => !('tree' in x))), treeParts(gs.north.filter((x) => 'tree' in x)), treeParts(gs.northTrees));
  }
  parts[shadowAt] = `<path d="${shadows.join('')}" fill="rgb(96,78,50)" fill-opacity=".1"/>`;
  // task-499 lines: no stroke width here; the stage gives the city its width as the svg root prop each frame (frame.city.stroke), so the string
  // stays one and SvgXml parses it once
  cityCache = `<g stroke="rgba(110,92,64,.12)" stroke-linejoin="round">${parts.join('')}</g>`;
  return cityCache;
}

/* ---------- the pieces ---------- */
type Piece = BuildPieceRow;
type Spec = { pieces: readonly Piece[]; out?: BuildSequenceRow['out']; map: Record<string, Piece> };
const specOf = (row: BuildSequenceRow): Spec => { const map: Record<string, Piece> = {}; row.pieces.forEach((p) => { map[p.id] = p; }); return { pieces: row.pieces, out: row.out, map }; };
const EMPTY: Spec = { pieces: [], map: {} };
type InMotion = NonNullable<Piece['in']>;
type OutMotion = { lift?: number; slide?: readonly [number, number]; into?: readonly number[]; d: number; u: number };
/** The nine specs, a morph whose source is not on the plinth before it re-timed as a drop (sampleScene.ts:505). Built once from the data rows. */
const SPECS: readonly Spec[] = (() => {
  const out = BUILD_SEQUENCES.map(specOf);
  const rd = BUILD_PIECE_MOTION.retimeDrop;
  for (let k = 1; k < out.length; k++) {
    let j = 0;
    const prevMap = ix(out, k - 1, EMPTY).map;
    const cur = ix(out, k, EMPTY);
    const pieces = cur.pieces.map((p): Piece => (p.in?.from !== undefined && prevMap[p.in.from] === undefined ? { ...p, in: { drop: rd.drop, d: rd.d + rd.step * j++, u: rd.u } } : p));
    out[k] = specOf({ pieces, ...(cur.out ? { out: cur.out } : {}) });
  }
  return out;
})();
const specAt = (k: number): Spec => ix(SPECS, k, EMPTY);
const vol = (b: readonly number[]): number => (ix(b, 1, 0) - ix(b, 0, 0)) * (ix(b, 3, 0) - ix(b, 2, 0)) * (ix(b, 5, 0) - ix(b, 4, 0));
const lerpB = (a: readonly number[], b: readonly number[], t: number): B6 => [0, 1, 2, 3, 4, 5].map((i) => lerp(ix(a, i, 0), ix(b, i, 0), t)) as B6;
const matMix = (a: BuildMaterial, b: BuildMaterial, t: number): Mat => [mixC(MAT[a][0], MAT[b][0], t), mixC(MAT[a][1], MAT[b][1], t)];

/** A piece on the plinth at time t: kind, box, ridge axis, material and opacity. */
export type PieceAt = { k: Kind; b: B6; ax?: 'x' | 'y'; mat: Mat; op: number };
const withAx = (p: Piece, b: B6, mat: Mat, op: number): PieceAt => (p.ax ? { k: p.k, b, ax: p.ax, mat, op } : { k: p.k, b, mat, op });

/** When option k's last piece lands, in ms from its turn start (the counter lands then; B-1 item 4). */
export function landAt(k: number): number {
  let end = 0;
  for (const p of specAt(k).pieces) if (p.in) end = Math.max(end, (p.in.d ?? BUILD_PIECE_MOTION.inDefault.d) + (p.in.u ?? BUILD_PIECE_MOTION.inDefault.u));
  return end;
}

/** The pieces on the plinth at time t (sampleScene.ts piecesAt, the eight rows). */
export function piecesAt(t: number): PieceAt[] {
  const k = optionAt(t);
  const sp = specAt(k);
  if (k === 0) return sp.pieces.map((p) => withAx(p, [...p.b] as B6, MAT[p.m], 1));
  const prev = specAt(k - 1), tl = t - turnStart(k), res: PieceAt[] = [];
  const sources = new Set(sp.pieces.flatMap((p) => (p.in?.from !== undefined ? [p.in.from] : [])));
  const OD = BUILD_PIECE_MOTION.outDefault, ID = BUILD_PIECE_MOTION.inDefault;
  for (const p of prev.pieces) {
    if (sources.has(p.id)) continue;
    const kept = sp.map[p.id]; if (kept && (!kept.in || kept.in.from !== undefined)) continue;
    const ex: OutMotion = sp.out?.[p.id] ?? OD;
    const q = prog(tl, ex.d, ex.u); if (q >= 1) continue;
    let b = [...p.b] as B6, op = 1;
    if (ex.lift) { const z = ex.lift * eIn(q) * 1.4; b[4] += z; b[5] += z; op = 1 - cl((q - 0.2) / 0.8); }
    else if (ex.slide) { const e = eIn(q); b[0] += ex.slide[0] * e; b[1] += ex.slide[0] * e; b[2] += ex.slide[1] * e; b[3] += ex.slide[1] * e; op = 1 - cl((q - 0.35) / 0.65); }
    else if (ex.into) { b = lerpB(p.b, ex.into, eInOut(q)); op = 1 - cl((q - 0.75) / 0.25); }
    res.push(withAx(p, b, MAT[p.m], op));
  }
  for (const p of sp.pieces) {
    const i: InMotion = p.in ?? { from: p.id, d: ID.d, u: ID.u };
    const src = i.from !== undefined ? prev.map[i.from] : undefined;
    const q = prog(tl, i.d ?? ID.d, i.u ?? ID.u);
    let b = [...p.b] as B6, op = 1, mat: Mat = MAT[p.m];
    if (src) { const e = eInOut(q); b = lerpB(src.b, p.b, e); mat = src.m === p.m ? MAT[p.m] : matMix(src.m, p.m, e); }
    else if (i.drop) { if (q <= 0) continue; const z = dropOff(q, i.drop); b[4] += z; b[5] += z; op = cl(q / 0.22); }
    else if (i.slide) { if (q <= 0) continue; const e = 1 - eBack(q, 0.35); b[0] += i.slide[0] * e; b[1] += i.slide[0] * e; b[2] += i.slide[1] * e; b[3] += i.slide[1] * e; op = cl(q / 0.3); }
    else if (i.grow) { if (q <= 0) continue; b = lerpB(i.grow, p.b, eBack(q, 0.25)); }
    res.push(withAx(p, b, mat, op));
  }
  return res;
}

/* ---------- the turntable and the camera (task-499 C4-C7) ---------- */
const CAM = BUILD_CAMERA;
const smooth = (x: number): number => { const v = cl(x); return v * v * v * (v * (6 * v - 15) + 10); };
/** The length of option k's slot: options.each, or to the fold for the last option. */
const slotLen = (k: number): number => (k < NOPT ? O.each : marks().T_FOLD - turnStart(k));
/** Option k's move: its slot less the hold (RR-0730 "just a brief hold"; RR-0732 "3. Hold for .4 seconds"). */
const moveLen = (k: number): number => slotLen(k) - CAM.holdMs;
/** The option moving at t and how far through its move (0..1); before the options, option 1 at 0. */
function moveAt(t: number): { k: number; p: number } {
  const k = Math.max(1, optionAt(Math.max(t, O.start)));
  return { k, p: t < O.start ? 0 : prog(t - turnStart(k), 0, moveLen(k)) };
}
/** The turntable angle at t: the city angle before the options; then from the last option's stop to this option's stop in one smootherstep move,
 *  held to the next option. `stops` is the data row (a test may pass another to prove a lock both ways). */
export function thetaAt(t: number, stops: readonly number[] = BUILD_STOPS): number {
  if (t < O.start) return BUILD_THETA_CITY;
  const { k, p } = moveAt(t);
  const thOf = (n: number): number => (n <= 0 ? BUILD_THETA_CITY : ix(stops, n - 1, BUILD_THETA_CITY));
  return thOf(k - 1) + (thOf(k) - thOf(k - 1)) * smooth(p);
}

/** The phone's viewport for the stage, in points, and the drawing's base scale K. */
export type View = { W: number; H: number; K: number };
export const PHONE_VIEW: View = { W: 358, H: 440, K: 1 };
const GL = 0.35 + BUILD_TIMING.lift.height;
/** The disc's top at t: the plate rises with the lift (the frame's st.dz). */
export const dzAt = (t: number): number => Math.max(0, BUILD_TIMING.lift.height * eOut(prog(t, BUILD_TIMING.lift.start, BUILD_TIMING.lift.dur)) - 0.6);
/** The plate's centre in projected units: R of the pivot is (0, 0, dz) at every angle, so it projects to (0, -dz). */
const plateC = (t: number): P2 => [0, -dzAt(t)];
/** The landed approach and lot framing before the options (unchanged). */
function camPre(t: number): { s: number; fy: number; ts: P2 } {
  const A = BUILD_TIMING.approach;
  const x = 0.06 + 0.94 * cl(t / A.end), e = (eSine(x) - eSine(0.06)) / (1 - eSine(0.06)), u = e + (A.slowAtStreet / (2 * Math.PI)) * Math.sin(2 * Math.PI * e);
  const s0 = CAM.city.s, s2 = CAM.lot.s;
  const s = Math.exp(lerp(Math.log(s0), Math.log(s2), u));
  const w = (1 / s0 - 1 / s) / (1 / s0 - 1 / s2);
  const T: P3 = [lerp(CAM.city.T[0], CAM.lot.T[0], w), lerp(CAM.city.T[1], CAM.lot.T[1], w), lerp(CAM.city.T[2], CAM.lot.T[2], w) + 0.15 * BUILD_TIMING.lift.height * eOut(prog(t, BUILD_TIMING.lift.start, BUILD_TIMING.lift.dur))];
  const fy = lerp(CAM.fy.start, CAM.fy.card, eInOut(prog(t, BUILD_TIMING.reframe.start, BUILD_TIMING.reframe.dur)));
  setTheta(thetaAt(t));
  const tp = R(T[0], T[1], T[2]);
  return { s, fy, ts: S(tp[0], tp[1], tp[2]) };
}
/** The scale at t: the approach to the lot framing (lot.s), held, then one eased change per option to its resting scale (C5, log space). */
function scaleAt(t: number): number {
  if (t < O.start) return camPre(t).s;
  const { k, p } = moveAt(t), sc = CAM.restScales;
  const a = k === 1 ? CAM.lot.s : ix(sc, k - 2, CAM.lot.s), b = ix(sc, k - 1, CAM.lot.s);
  return Math.exp(lerp(Math.log(a), Math.log(b), smooth(p)));
}
/** The camera at t: scale s, the target's place fy (share of the view height) and the target ts in projected units. From the options on the
 *  target is the plate's centre, at pinY of stageH points from the top (C6), so a change of scale or angle never moves the plate (RR-0726). */
export function camAt(t: number, view: View = PHONE_VIEW): { s: number; fy: number; ts: P2 } {
  const pin = (CAM.pinY * CAM.stageH) / view.H;
  const s = scaleAt(t), pc = plateC(t);
  const w = eInOut(prog(t, O.start - O.reframeLead, O.reframeDur));
  if (w >= 1) return { s, fy: pin, ts: pc };
  const pre = camPre(t);
  return { s, fy: lerp(pre.fy, pin, w), ts: [lerp(pre.ts[0], pc[0], w), lerp(pre.ts[1], pc[1], w)] };
}

/** Option k's first new block, in ms from its turn start (L1: the option's name comes in with it; the re-timed drops included). */
export function firstInAt(k: number): number {
  let m = Infinity;
  for (const p of specAt(k).pieces) if (p.in) m = Math.min(m, p.in.d ?? BUILD_PIECE_MOTION.inDefault.d);
  return m === Infinity ? 0 : m;
}
/** Option k's illustrative sample size in whole sq ft (R2; RR-0728 counter (a); RR-0601 to RR-0603): for each stack of boxes on one footprint,
 *  the footprint area times its storeys (the stack's wall height over sampleStoreyM, rounded, at least 1), summed. Roofs and lids under 1 m are
 *  not floors. A drawing figure, never a lot figure: the counter rolls to it only when the lot has no number for the option. */
export function sampleOf(k: number): number {
  const cols = new Map<string, { w: number; d: number; top: number }>();
  for (const p of specAt(k).pieces) {
    if (p.k !== 'box' || p.b[5] - p.b[4] < 1) continue;
    const key = p.b.slice(0, 4).join(',');
    const c = cols.get(key) ?? { w: p.b[1] - p.b[0], d: p.b[3] - p.b[2], top: 0 };
    c.top = Math.max(c.top, p.b[5]); cols.set(key, c);
  }
  let m2 = 0;
  for (const c of cols.values()) m2 += c.w * c.d * Math.max(1, Math.round(c.top / BUILD_ROLLER.sampleStoreyM));
  return Math.round(m2 * BUILD_ROLLER.sampleSqftPerM2);
}
/** The lot tint's fill share at t (P5): full, then down to fadeTo as the options start, so the builds read over the lot. */
export function lotFillAt(t: number): number {
  const LT = BUILD_TIMING.lotTint;
  return lerp(1, LT.fadeTo, eInOut(prog(t, O.start - LT.fadeLead, LT.fadeDur)));
}

/** When option k's name comes in, in ms from its turn start (L1, RR-0739 (3)): with its first new block, never before label.swapAt. */
export const titleAt = (k: number): number => Math.max(BUILD_STAGE.label.swapAt, firstInAt(k));

/* ---------- the counter's roll (task-499 R1, R2) ---------- */
/**
 * The counter under option `turn` at drawing time t: 0 until roll.lead ms after the option's name, then a quartic ease-out to the target that lands
 * exactly on it as the turn's last piece lands and stays there (RR-0728 (4)(b) "slower near the end", (c) "Lands with the last block"). It never
 * passes the target and never rolls back (RR-0769 (6)). With no target (null) it rolls to the option's sample size (R2, sampleOf). Whole sq ft.
 */
export function rollerAt(t: number, turn: number, target: number | null): number {
  const tg = target ?? sampleOf(turn);
  const tl = t - turnStart(turn), L = landAt(turn), R0 = titleAt(turn) + BUILD_STAGE.roll.lead;
  if (tl >= L) return tg;
  return Math.min(tg, Math.round(tg * eOut(prog(tl, R0, L - R0))));
}

/* ---------- the depth sort (task-499 Z1) ---------- */
/** A drawn item: its centre key, lowest and highest z, footprint in plan [x0, x1, y0, y1] and box on screen [x0, x1, y0, y1]. */
type SortItem = { key: number; z: number; zt: number; fp: readonly number[]; sb: readonly number[] };
let cycles = 0;
/** How many times the depth sort met a cycle and broke it by the centre key (S13 reads it; 0 on every frame of the story). */
export const sortCycleCount = (): number => cycles;
function sboxOf(pts: readonly P3[]): [number, number, number, number] {
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  for (const q of pts) { const r = R(q[0], q[1], q[2]), v = S(r[0], r[1], r[2]); x0 = Math.min(x0, v[0]); x1 = Math.max(x1, v[0]); y0 = Math.min(y0, v[1]); y1 = Math.max(y1, v[1]); }
  return [x0, x1, y0, y1];
}
/** Whether a is drawn before b: stacked footprints go low to high; else a plane in plan that separates them decides (the nearer is drawn
 *  later; depth grows with dx (cs + sn) + dy (cs - sn)); null when neither holds. */
function before(a: SortItem, b: SortItem): boolean | null {
  const E = BUILD_STAGE.sort.eps, A = a.fp, B = b.fp, at = (v: readonly number[], i: number): number => ix(v, i, 0);
  const ox = at(A, 0) < at(B, 1) - E && at(B, 0) < at(A, 1) - E, oy = at(A, 2) < at(B, 3) - E && at(B, 2) < at(A, 3) - E;
  if (ox && oy) { if (a.zt <= b.z + E) return true; if (b.zt <= a.z + E) return false; return null; }
  if (!ox) return (at(B, 0) >= at(A, 1) - E ? 1 : -1) * (cs + sn) > 0;
  return (at(B, 2) >= at(A, 3) - E ? 1 : -1) * (cs - sn) > 0;
}
/** Orders the items in place: an edge for every pair that overlaps on screen, then one ordered pass (lowest centre key first among the free). */
function depthSort<T extends SortItem>(list: T[]): void {
  const n = list.length, adj: number[][] = list.map(() => []), indeg: number[] = new Array<number>(n).fill(0);
  const ov = (a: SortItem, b: SortItem): boolean => ix(a.sb, 0, 0) < ix(b.sb, 1, 0) && ix(b.sb, 0, 0) < ix(a.sb, 1, 0) && ix(a.sb, 2, 0) < ix(b.sb, 3, 0) && ix(b.sb, 2, 0) < ix(a.sb, 3, 0);
  const item = (i: number): T => list[i] as T;
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
    const a = item(i), b = item(j); if (!ov(a, b)) continue;
    const r = before(a, b), ab = r === null ? (a.key - b.key || a.z - b.z) <= 0 : r;
    if (ab) { ix(adj, i, []).push(j); indeg[j] = ix(indeg, j, 0) + 1; } else { ix(adj, j, []).push(i); indeg[i] = ix(indeg, i, 0) + 1; }
  }
  const done: boolean[] = new Array<boolean>(n).fill(false), out: T[] = [];
  for (let c = 0; c < n; c++) {
    let pick = -1;
    for (let i = 0; i < n; i++) if (!done[i] && indeg[i] === 0 && (pick < 0 || item(i).key < item(pick).key)) pick = i;
    if (pick < 0) { cycles++; for (let i = 0; i < n; i++) if (!done[i] && (pick < 0 || item(i).key < item(pick).key)) pick = i; }
    done[pick] = true; out.push(item(pick));
    for (const j of ix(adj, pick, [])) indeg[j] = ix(indeg, j, 0) - 1;
  }
  list.length = 0; for (const d of out) list.push(d);
}

/* ---------- the model layer ---------- */
type ModelState = { dz: number; g: number; disc: number; plinth: number; lot: number; ctx?: number; fill?: number; glow?: number };
/** The model on its plinth at angle theta: turntable, plinth, lot tint, neighbours, trees and the pieces, painter-sorted (sampleScene.ts modelSVG).
 *  task-499 lines (RR-0787, RR-0789; Mock 10 loading-animation-mock-v10.html:116): `ppu` is the points one model unit is drawn at; every path's width is
 *  its screen width (BUILD_STAGE.lines, rim.width) over ppu, so it keeps the mock's width at any camera scale. The disc edge and the tree crowns keep
 *  their model-unit widths, as in the mock. One division per class per frame. */
export function modelSVG(theta: number, st: ModelState, pieces: readonly PieceAt[], iso = false, ppu = 1): string {
  setTheta(theta);
  const LN = BUILD_STAGE.lines, w = (pt: number): number => Math.round((pt / ppu) * 1e4) / 1e4;
  const g = st.g, out: string[] = [], M = iso ? ISO_MAT : MAT;
  const BL = BUILD_STAGE.blur, RM = BUILD_STAGE.rim;
  // P4: the two blurs, in the model's own svg (the cover pictures draw no blur)
  const fbox = `x="${BL.box[0] * 100}%" y="${BL.box[0] * 100}%" width="${BL.box[1] * 100}%" height="${BL.box[1] * 100}%"`;
  // the block's amber outline as the camera comes down (DEMO:641; BUILD_TIMING.blockGlow), on the city's block 0 at the lot's level
  if ((st.glow ?? 0) > 0.001) out.push(`<path d="${flatD(BX0, BX0 + BW, 0, BD, 0.36)}" fill="none" stroke="#e08a00" stroke-opacity="${f1(st.glow ?? 0)}" stroke-width="${w(LN.glow)}"/>`);
  if (!iso) out.push(`<defs><filter id="soft" ${fbox}><feGaussianBlur stdDeviation="${BL.soft}"/></filter><filter id="softer" ${fbox}><feGaussianBlur stdDeviation="${BL.softer}"/></filter></defs>`);
  if (st.disc > 0.001) {
    const Rr = BUILD_CAMERA.turntableRadius, c0 = S(0, 0, Math.max(0, st.dz - 0.9)), c1 = S(0, 0, st.dz), cs0 = S(st.dz * SV[0], st.dz * SV[1], 0), rx = Rr * Math.SQRT2 * C30, ry = Rr * Math.SQRT2 * 0.5;
    out.push(`<g opacity="${f1(st.disc)}"><ellipse cx="${f1(cs0[0] + 3)}" cy="${f1(cs0[1] + 2)}" rx="${f1(rx * 1.04)}" ry="${f1(ry * 1.06)}" fill="rgb(96,78,50)" fill-opacity="${f1(0.17 - st.dz * 0.012)}"${iso ? '' : ' filter="url(#softer)"'}/>`
      + `<path d="M${f1(c0[0] - rx)} ${f1(c1[1])}V${f1(c0[1])}A${f1(rx)} ${f1(ry)} 0 0 0 ${f1(c0[0] + rx)} ${f1(c0[1])}V${f1(c1[1])}Z" fill="#dcd8d0"/>`
      + `<ellipse cx="${f1(c1[0])}" cy="${f1(c1[1])}" rx="${f1(rx)}" ry="${f1(ry)}" fill="#efede8" stroke="rgba(110,92,64,.18)" stroke-width=".6"/>`
      + `<path d="M${RM.angles.map((a) => pt(R(PIV[0] + RM.r * Math.cos(a * D2R), PIV[1] + RM.r * Math.sin(a * D2R), st.dz))).join('L')}" fill="none" stroke="${RM.stroke}" stroke-width="${w(RM.width)}" stroke-linecap="round"/></g>`);
  }
  if (st.plinth > 0.001) {
    const [p0, p1, p2, p3] = BUILD_PLINTH;
    const pf = faces(boxS([p0, p1, p2, p3, st.dz, g]), M.slab).out;
    const strip = iso ? '#ece6da' : '#efede8';
    out.push(`<g opacity="${f1(st.plinth)}">${pf.map((f) => `<path d="${f.d}" fill="${f.col}"/>`).join('')}`
      + `<path d="${flatD(p0, p1, LD, LD + LANE, g)}" fill="${strip}"/><path d="${flatD(p0, p1, -6, -2.2, g)}" fill="${strip}"/></g>`);
  }
  if (st.lot > 0.001) out.push(`<path d="${flatD(0, LW, 0, LD, g + 0.01)}" fill="#f59e0b" fill-opacity="${f1((iso ? 0.2 : 0.24) * st.lot * (st.fill ?? 1))}" stroke="${iso ? '#d98a00' : '#e08a00'}" stroke-opacity="${f1(st.lot)}" stroke-width="${w(iso ? LN.lotIso : LN.lot)}"/>`);
  type Drawn = SortItem & { svg: string };
  const drawn: Drawn[] = [];
  let sh = '';
  const nOp = st.ctx ?? 0.62;
  const draw = (sol: Solid, mat: Mat, op: number, fp: readonly number[]): void => {
    const F = faces(sol, mat), d = shadowD(sol.p, g);
    if (op >= 0.999) sh += d;
    drawn.push({ key: F.key, z: F.z, fp, sb: sboxOf(sol.p), zt: Math.max(...sol.p.map((q) => q[2])), svg: (op < 0.999 ? `<g opacity="${f1(op)}">` : '') + F.out.map((f) => `<path d="${f.d}" fill="${f.col}"/>`).join('') + (op < 0.999 ? '</g>' : '') });
  };
  for (const n of BUILD_NEIGHBOURS) { const b: B6 = [n.b[0], n.b[1], n.b[2], n.b[3], n.b[4] + g, n.b[5] + g]; draw(solidOf(n.k, b, n.ax), M[n.m], nOp, b); }
  for (const p of pieces) { const b: B6 = [p.b[0], p.b[1], p.b[2], p.b[3], p.b[4] + g, p.b[5] + g]; draw(solidOf(p.k, b, p.ax), p.mat, p.op, b); }
  for (const [x, y, r] of BUILD_TREES) {
    const cz = g + 1.1 + r, c = R(x, y, cz), s = S(c[0], c[1], c[2]), b0 = S(c[0], c[1], g);
    sh += sphereShadow(x, y, cz, r, g);
    drawn.push({ key: c[0] + c[1], z: g, fp: [x - r, x + r, y - r, y + r], sb: [s[0] - r, s[0] + r, s[1] - r, b0[1]], zt: cz + r, svg: `<g><path d="M${f1(b0[0])} ${f1(b0[1])}V${f1(s[1] + r * 0.6)}" stroke="#c9bfad" stroke-width="${w(LN.trunk)}"/><circle cx="${f1(s[0])}" cy="${f1(s[1])}" r="${r}" fill="${iso ? '#dfe3d2' : '#e6e3d6'}" stroke="rgba(110,92,64,.14)" stroke-width=".5"/></g>` });
  }
  depthSort(drawn);
  out.push(`<g fill="rgb(96,78,50)"${iso ? '' : ' filter="url(#soft)"'}><path d="${sh}" fill-opacity=".15"/></g>`);
  out.push(`<g stroke="rgba(104,86,58,.26)" stroke-width="${w(LN.edge)}" stroke-linejoin="round">${drawn.map((d) => d.svg).join('')}</g>`);
  return out.join('');
}

/** The shared frame of the option pictures (sampleScene.ts ISO_VB; exported so the cover's aspect is read, never typed). */
export const ISO_VB = [-32.91, -20.86, 74.36, 45.36] as const;
/** Option n's cover picture (1-based): an svg string in the shared frame, at the option's picture angle; `ppu` the points per unit it is drawn at. */
export function thumbSVG(n: number, ppu = 1): string {
  const pcs: PieceAt[] = specAt(n).pieces.map((p) => withAx(p, [...p.b] as B6, ISO_MAT[p.m], 1));
  const body = modelSVG(ix(BUILD_THUMB_ANGLES, n - 1, BUILD_THETA_CITY), { g: 0.6, dz: 0, disc: 0, plinth: 1, lot: 1, ctx: 0.72 }, pcs, true, ppu);
  return `<svg viewBox="${ISO_VB.join(' ')}" preserveAspectRatio="xMidYMid meet">${body}</svg>`;
}

// ENGINE CORE PORT BEGIN (task-562)
// task-562 C1 (MF-150; PLAN-562-v4 section 3.1; RR-1278, RR-1281, RR-1289): the engine core of the approved phone report mock, ported typed and added
// beside the old engine above (task-563 deletes the old code). One module-level closure: the mock declares the same helper names as the old code,
// so only makeEngine, setEngineTilt, engineTiltNow, ease, liftH, rowFix, growU and restsOn leave it. The mock's function text, its inline literals
// and its order of arithmetic are kept as written, so the repo engine equals the pinned mock files (mobile/__tests__/fixtures/engine/scene.parity.json);
// its tables are ENGINE_NUMBERS in mobile/src/constants/buildAnimation.ts, deep-copied per instance by a JSON round-trip (Hermes-safe).
import { ENGINE_MOTION, ENGINE_NUMBERS, type EngineIn, type EngineNumbers, type EnginePiece, type EngineRow } from '../constants/buildAnimation';

export type { EngineIn, EnginePiece, EngineRow };
/** The renovation loader's plan wiring: a typed hook interface only; no renovation data enters with this card (task-537 wires it). */
export type EngineRenoPlan = {
  rows: EngineRow[]; keys: string[]; total: number; stops: number[]; scales: number[];
  startOf: (k: number) => number; slot: (k: number) => number; move: (k: number) => number; ovEnd: (k: number) => number;
};
export type EngineReno = {
  ostart: number; flat: unknown; N: number;
  plan: (rows: EngineRow[], motion: EngineNumbers['BUILD_PIECE_MOTION'], flat: unknown, N: number) => EngineRenoPlan;
  extra: (res: EnginePiece[], k: number, tl: number, mat: Record<string, number[][]>, withAx: unknown, flat: unknown) => EnginePiece[];
  spin: (k: number, t: number) => number;
  cammod: (t: number, optionAt: (t: number) => number, turnStart: (k: number) => number, thetaAt: (t: number) => number) =>
    { z: number; w: number; P: number[]; Q: number[] } | null;
};
/** A skin: its own [light, dark] pair and the drawn courses (brick, stone, shingle, seam) or flat detail of one piece. */
export type EngineSkin = {
  mat?: string[] | null; brick?: { course: number; len: number; line: string; w: number }; seam?: { gap: number; line: string; w: number };
  stone?: { course: number[]; len: number[]; line: string; w: number }; shingle?: { course: number; tab: number; siding: number; line: string; w: number };
  detail?: { k: string; n?: number; mu?: string; hand?: string; mat?: string[]; sh?: number };
};
/** The instance options (the mock's CFG). lot is metres; the house geometry is fixed model coordinates (plan 3.1 Units). */
export type EngineConfig = {
  garden?: 'back' | 'front'; corner?: boolean; lot?: { w: number; d: number }; piv?: number[]; plinth?: number[]; trees?: number[][];
  materials?: Record<string, readonly string[]>; skins?: Record<string, EngineSkin>; rows?: (rows: EngineRow[]) => void; reno?: EngineReno;
};
const ENGINE_PORT = (() => {
  const engineCopy = <K extends keyof EngineNumbers>(k: K): EngineNumbers[K] => JSON.parse(JSON.stringify(ENGINE_NUMBERS[k])) as EngineNumbers[K];
  /* PRIMS (v13, RR-1163): the motion primitives, ONCE for the page: the engine factory's instances read these (v29-engine.js :5-20, typed). */
  type Num6 = number[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- the mock's dynamic piece, face and skin shapes inside the closure; the public API is typed
  type Dyn = any;
  const ix = <T>(a: readonly T[], i: number, d: T): T => a[i] ?? d;
  const cl = (x: number, a = 0, b = 1): number => (x < a ? a : x > b ? b : x);
  const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
  const prog = (t: number, a: number, d: number): number => cl((t - a) / d);
  const eOut = (x: number): number => 1 - Math.pow(1 - x, 4);
  const eInOut = (x: number): number => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const eSine = (x: number): number => -(Math.cos(Math.PI * x) - 1) / 2;
  const eIn = (x: number): number => x * x * x;
  const eBack = (x: number, s: number): number => { const c = s + 1; return 1 + c * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2); };
  const dropOff = (p: number, h: number): number => { const k = 0.7; if (p < k) {
      const q = p / k;
      return h * (1 - q * q);
  } const q = (p - k) / (1 - k); return h * 0.035 * Math.sin(Math.PI * q) * (1 - q); };
  const mixC = (a: readonly number[], b: readonly number[], t: number): number[] => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
  const lerpB = (a: readonly number[], b: readonly number[], t: number): Num6 => [0, 1, 2, 3, 4, 5].map((i) => lerp(ix(a, i, 0), ix(b, i, 0), t));
  const smooth = (x: number): number => { x = cl(x); return x * x * x * (x * (6 * x - 15) + 10); };
  /* v14 (RR-1167): THE CAMERA TILT, one value for the page (v29-engine.js :27-38). At TILT0 the engine draws exactly what it drew. */
  const TILT0 = Math.asin(1 / Math.sqrt(3)) * 180 / Math.PI;
  const TILT: { deg: number; ky: number; kz: number; def: boolean; f?: number } = { deg: TILT0, ky: 1, kz: 1, def: true };
  function setTilt(d?: number | null): number {
    if (d == null || d === TILT0) { TILT.deg = TILT0; TILT.ky = 1; TILT.kz = 1; TILT.def = true; return TILT0; }
    const e = Math.max(0, Math.min(90, +d)), r = e * Math.PI / 180;
    TILT.f = Math.max(0, Math.min(1, (e - TILT0) / (90 - TILT0))); TILT.deg = e; TILT.ky = Math.sin(r) * Math.sqrt(3); TILT.kz = e >= 90 ? 0 : Math.cos(r) * Math.sqrt(1.5); TILT.def = false; return e;
  }
  const tiltNow = (): number => TILT.deg;
  const TILT_LTOP = (() => { const v = [-0.7, -0.2, 0.6], l = Math.hypot(v[0], v[1], v[2]); return [v[0] / l, v[1] / l, v[2] / l]; })();
  /* motion (v29-motion.js): ease (:18), PV (:19), xy, restsOn, growU, rowFix (:103-135), liftH (:137); R.grow and PV read from ENGINE_MOTION */
  const R_MOTION = ENGINE_MOTION;
  const ease = (x: number): number => { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * x * (x * (6 * x - 15) + 10); };   /* rule 3: the one easing */
  const PV = ENGINE_MOTION.PV;
  type PrevIds = Map<string, EnginePiece> | Set<string>;
  const xy = (a: readonly number[], c: readonly number[]): number => Math.max(0, Math.min(a[1], c[1]) - Math.max(a[0], c[0])) * Math.max(0, Math.min(a[3], c[3]) - Math.max(a[2], c[2]));
  const restsOn = (p: EnginePiece, q: EnginePiece): boolean => q !== p && Math.abs(q.b[5] - p.b[4]) < 0.06 && xy(p.b, q.b) > 0.05;
  function growU(b0: Dyn, b: Dyn, u: Dyn) { let m = 0; for (let i = 0; i < 6; i++) m = Math.max(m, Math.abs(b[i] - b0[i])); for (let d = 0; d < 3; d++) m = Math.max(m, Math.abs((b[2 * d + 1] - b[2 * d]) - (b0[2 * d + 1] - b0[2 * d])));   /* a side that moves, or a size that changes (both sides at once) */ return Math.max(u, Math.ceil(1000 * PV * m / (R_MOTION.grow * 0.93))); }   /* 7 % under the ceiling: the frames sample the peak, and a row may be pressed a little */
  function rowFix(pieces: Dyn, prevIds: Dyn, outMap: Dyn) {
    const out = pieces.map((p: Dyn) => ({ ...p, b: p.b.slice(), in: p.in ? { ...p.in } : p.in }));
    const morphs = (p: Dyn) => p.in && p.in.from !== undefined && prevIds && prevIds.has(p.in.from);
    for (const p of out) { const i = p.in; if (i && morphs(p) && prevIds.get) { const src = prevIds.get(i.from); if (src) p.in.u = growU(src.b, p.b, Math.round((i.u || 600) * 1.25)); }   /* rule 7: a piece that changes shape, at the same bounded speed (and 1.25 x its time: the one easing peaks 1.25 x higher than the cubic it replaces) */
      if (!i || morphs(p)) continue;
      /* v22 (RR-1196 (11) "the flat roof falling looks good ... pitched roofs look good with the pitched tent approach"): THE ROOF STANDARD. A flat roof (a box roof
         piece) falls from above onto the block beneath, as before v18 (the engine's own drop, on the one easing, no bounce), its fall made shorter where its time would
         make it faster than the growth ceiling (liftH); a pitched roof (a gable) keeps growing up from its eaves (the tent). Rule 9 still holds: it starts only once the
         block it rests on has landed (below). */
      if (i.drop && p.k === 'box' && /roof/i.test(p.id)) { p.in = { drop: liftH(i.drop, i.u || 600), d: i.d || 0, u: i.u || 600, was: 'fall' }; continue; }
      if (i.drop || i.slide || i.from !== undefined) { const b = p.b; p.in = { grow: [b[0], b[1], b[2], b[3], b[4], b[4] + 0.05], d: i.d || 0, u: i.u || 600, was: i.drop ? 'drop' : i.slide ? 'slide' : 'from' }; }
      /* a long sideways growth (more than 6 m, a rear block growing out of the front one) grows up from its floor instead, as a storey does */
      if (p.in.grow) { const g = p.in.grow, side = Math.max(Math.abs(g[0] - p.b[0]), Math.abs(g[1] - p.b[1]), Math.abs(g[2] - p.b[2]), Math.abs(g[3] - p.b[3])); if (side > 6) { p.in.grow = [p.b[0], p.b[1], p.b[2], p.b[3], p.b[4], p.b[4] + 0.05]; p.in.up = 1; } p.in.u = growU(p.in.grow, p.b, p.in.u); } }
    /* rule 9: bottom first; a piece starts once each piece under it has landed */
    const order = out.slice().sort((a: Dyn, b: Dyn) => a.b[4] - b.b[4]);
    const landT = (p: Dyn) => (p.in ? (p.in.d || 0) + (p.in.u || 0) : 0);
    for (const p of order) { if (!p.in || p.b[4] < 0.06) continue; let need = -Infinity, ride: Dyn = null; for (const q of out) if (restsOn(p, q) && q.in) { if (morphs(p) && morphs(q)) { if (!ride || landT(q) > landT(ride)) ride = q; } else need = Math.max(need, landT(q)); }
      /* a piece that changes shape on top of one that changes shape moves with it, on its window (so the two never pass through each other and the top never lands first) */
      if (ride) { p.in.d = ride.in.d || 0; p.in.u = Math.max(p.in.u || 0, ride.in.u || 0); ride.in.u = p.in.u; p.in.order = 1; }
      if (need > -Infinity && (p.in.d || 0) < need) { p.in.d = need; p.in.order = 1; } }
    /* an arriving piece waits for a piece leaving from under or through its place to have gone (it lifts away through where the new piece grows) */
    if (prevIds && prevIds.get) { const ids = new Set(out.map((p: Dyn) => p.id)), srcs = new Set(out.filter((p: Dyn) => morphs(p)).map((p: Dyn) => p.in.from)), OD = { d: 0, u: 360 };
      for (const l of prevIds.values()) { if (ids.has(l.id) || srcs.has(l.id)) continue; const ex = (outMap && outMap[l.id]) || OD, end = (ex.d || 0) + (ex.u || 360);
        for (const p of out) { if (!p.in || morphs(p)) continue; if (xy(p.b, l.b) > 0.05 && l.b[4] < p.b[5] - 1e-3 && (p.in.d || 0) < end) { p.in.d = end; p.in.order = 1; } } } }
    /* an arriving piece waits for a piece changing shape in its way to finish (the rear block beside a front block that shortens) */
    const inter = (a: Dyn, c: Dyn) => a[0] < c[1] - 1e-3 && c[0] < a[1] - 1e-3 && a[2] < c[3] - 1e-3 && c[2] < a[3] - 1e-3 && a[4] < c[5] - 1e-3 && c[4] < a[5] - 1e-3;
    for (const p of out) { if (!p.in || morphs(p) || !prevIds || !prevIds.get) continue; for (const q of out) { if (q === p || !morphs(q)) continue; const src = prevIds.get(q.in.from); if (!src) continue; const sw = [0, 1, 2].flatMap((d) => [Math.min(src.b[2 * d], q.b[2 * d]), Math.max(src.b[2 * d + 1], q.b[2 * d + 1])]);
      if (inter(sw, p.b) && (p.in.d || 0) < landT(q)) { p.in.d = landT(q); p.in.order = 1; } } }
    return out;
  }
  /* rule 7 for a piece that leaves by lifting away: its rise is made smaller where its time would make it faster than the ceiling (h metres over u ms) */
  const liftH = (h: Dyn, u: Dyn) => Math.min(h, R_MOTION.grow * 0.93 * (u / 1000) / PV);
  const MOTION = { ease, liftH, rowFix };
  const MKENG = (CFG: EngineConfig = {}) => (() => {
  /* v13 (RR-1163 "the same engine for the main visual, loading animation and the renovation animation loader"): ONE engine text; each use is an
     instance made from it with its settings. CFG: garden 'back' (the tuner's rows, y 29.9-36.4; RR-1165 "farther back") or 'front' (V7's and VC's
     y 26-32.5, kept only for the proof against the old copies); corner true (the corner loader's VC lines: the city shift and the plate centred
     under the card); reno { ostart, plan, flat, N, extra, spin, cammod } (the renovation loader's plan wiring, its start constant and its hooks,
     passed in from the renovation file). The tuner additions (corner sketch, lane, neighbours, overlays, shed roof) are in every instance and are
     off until set, so an instance with no setting draws as V7. */
  const __GY0 = CFG.garden === 'front' ? 26 : 29.9, __GY1 = CFG.garden === 'front' ? 32.5 : 36.4;   // the garden suite's y (RR-1165)
  /* the tables (v29-engine.js :57-135, :210-399, :838, :927, :945, :1051-1059) are ENGINE_NUMBERS in buildAnimation.ts, copied per instance */
  const BUILD_TIMING = engineCopy('BUILD_TIMING'); if (CFG.reno) BUILD_TIMING.options.start = CFG.reno.ostart;   /* RENO: the renovation loader's start constant */
  const BUILD_PIECE_MOTION = engineCopy('BUILD_PIECE_MOTION');
  const BUILD_ROLLER = engineCopy('BUILD_ROLLER');
  const BUILD_OPTION_KEYS = engineCopy('BUILD_OPTION_KEYS');
  const BUILD_STOPS = engineCopy('BUILD_STOPS');
  const BUILD_THETA_CITY = engineCopy('BUILD_THETA_CITY');
  const BUILD_THUMB_ANGLES = engineCopy('BUILD_THUMB_ANGLES');
  const BUILD_CAMERA = engineCopy('BUILD_CAMERA');
  const BUILD_ACCESSORY_OPTIONS = engineCopy('BUILD_ACCESSORY_OPTIONS');
  const BUILD_CITY = engineCopy('BUILD_CITY') as unknown as Record<'lake' | 'waterfront' | 'edge' | 'blocksI' | 'blocksJ', number[]> & { seed: number };
  const BUILD_MATERIALS = engineCopy('BUILD_MATERIALS') as unknown as Record<string, string[]>;
  if (CFG.materials) Object.assign(BUILD_MATERIALS, CFG.materials);   /* plan test E4 */
  /* v25 (RR-1216 skins): CFG.skins = { pieceId: { mat: [light, dark], brick: { course, len, line, w } } }: that piece is shaded from its own pair (the same shade rule as every face),
     and a brick skin adds its courses and staggered joints on the piece's visible upright faces, drawn inside the piece's own sorted entry (so whatever is in front hides
     them), fixed to the wall in metres from the face's own foot (the courses appear as the wall rises; nothing slides or crawls). Off (no CFG.skins) draws as before. */
  const __SKINS = CFG.skins ? Object.fromEntries(Object.entries(CFG.skins).map(([k, v]) => [k, Object.assign({}, v, { mat: v.mat ? v.mat.map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))) : null })])) : null;
  function __brickSVG(fs: Dyn, bk: Dyn) { let d = '';
    for (const f of fs) { if (!f.vert || !f.w || f.w.length !== 4) continue; const z0 = Math.min(...f.w.map((q: Dyn) => q[2])), z1 = Math.max(...f.w.map((q: Dyn) => q[2])); if (z1 - z0 < 0.02) continue;
      const foot = f.w.filter((q: Dyn) => Math.abs(q[2] - z0) < 1e-6); if (foot.length !== 2) continue; const A = foot[0], B = foot[1], L = Math.hypot(B[0] - A[0], B[1] - A[1]); if (L < 0.2) continue;
      const ux = (B[0] - A[0]) / L, uy = (B[1] - A[1]) / L, P = (u: Dyn, z: Dyn) => pt([A[0] + ux * u, A[1] + uy * u, z]);
      for (let k = 1, z = z0 + bk.course; z < z1 - 0.01; k++, z += bk.course) d += 'M' + P(0, z) + 'L' + P(L, z);
      for (let k = 0, z = z0; z < z1 - 0.01; k++, z += bk.course) { const zt = Math.min(z1, z + bk.course); for (let u = (k % 2 ? bk.len / 2 : bk.len); u < L - 0.08; u += bk.len) d += 'M' + P(u, z) + 'L' + P(u, zt); } }
    return d ? `<path d="${d}" fill="none" stroke="${bk.line}" stroke-width="${bk.w}"/>` : ''; }
  /* v27 (I, RR-1232 "stone work (skin), shingles etc"): CFG.skins[id].stone draws ashlar courses on the piece's upright faces; CFG.skins[id].shingle draws shingle
     courses on its sloped faces (roof planes) and, with detail.sh, siding courses on its upright ends (the gables); all fixed to the face in metres, inside the
     piece's own sorted entry, in screen px lines like the brick. */
  function __footOf(f: Dyn) { const z0 = Math.min(...f.w.map((q: Dyn) => q[2])), z1 = Math.max(...f.w.map((q: Dyn) => q[2])), foot = f.w.filter((q: Dyn) => Math.abs(q[2] - z0) < 1e-6), top = f.w.filter((q: Dyn) => Math.abs(q[2] - z1) < 1e-6); return { z0, z1, foot, top }; }
  function __stoneSVG(fs: Dyn, sk: Dyn) { let d = ''; const LEN = sk.len, CH = sk.course;
    for (const f of fs) { if (!f.vert || !f.w || f.w.length !== 4) continue; const o = __footOf(f); if (o.z1 - o.z0 < 0.05 || o.foot.length !== 2) continue; const A = o.foot[0], B = o.foot[1], L = Math.hypot(B[0] - A[0], B[1] - A[1]); if (L < 0.08) continue;
      const ux = (B[0] - A[0]) / L, uy = (B[1] - A[1]) / L, P = (u: Dyn, z: Dyn) => pt([A[0] + ux * u, A[1] + uy * u, z]);
      let z = o.z0, c = 0; while (z < o.z1 - 0.02) { const zt = Math.min(o.z1, z + CH[c % CH.length]); if (zt < o.z1 - 0.02) d += 'M' + P(0, zt) + 'L' + P(L, zt); let u = LEN[(c * 2) % LEN.length] * (c % 2 ? 0.5 : 1), j = c; while (u < L - 0.06) { d += 'M' + P(u, z) + 'L' + P(u, zt); j++; u += LEN[j % LEN.length]; } z = zt; c++; } }
    return d ? '<path d="' + d + '" fill="none" stroke="' + sk.line + '" stroke-width="' + sk.w + '"/>' : ''; }
  function __shingleSVG(fs: Dyn, sk: Dyn, ends: Dyn) { let d = '';
    for (const f of fs) { if (!f.w || f.w.length < 3) continue; const o = __footOf(f); if (o.z1 - o.z0 < 0.05) continue;
      if (!f.vert) { if (o.foot.length !== 2 || o.top.length < 1) continue; const A = o.foot[0], B = o.foot[1], near = (q: Dyn) => o.top.slice().sort((m: Dyn, n: Dyn) => Math.hypot(m[0] - q[0], m[1] - q[1]) - Math.hypot(n[0] - q[0], n[1] - q[1]))[0], At = near(A), Bt = o.top.length > 1 ? near(B) : At;
        const S = Math.hypot(At[0] - A[0], At[1] - A[1], At[2] - A[2]), n = Math.floor(S / sk.course), L = Math.hypot(B[0] - A[0], B[1] - A[1]), lp = (p: Dyn, q: Dyn, t: number) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t];
        for (let i = 1; i <= n; i++) { const t = i * sk.course / S, t0 = (i - 1) * sk.course / S, a = lp(A, At, t), b = lp(B, Bt, t), a0 = lp(A, At, t0), b0 = lp(B, Bt, t0), Li = Math.hypot(b[0] - a[0], b[1] - a[1]); if (t < 1) d += 'M' + pt(a) + 'L' + pt(b);
          for (let u = (i % 2 ? sk.tab / 2 : sk.tab); u < Li - 0.05; u += sk.tab) { const r = u / Math.max(1e-6, Li), r0 = u / Math.max(1e-6, Math.hypot(b0[0] - a0[0], b0[1] - a0[1])); if (r0 > 1) continue; d += 'M' + pt(lp(a0, b0, r0)) + 'L' + pt(lp(a, b, r)); } } }
      else if (ends) { if (o.foot.length !== 2) continue; const A = o.foot[0], B = o.foot[1], L = Math.hypot(B[0] - A[0], B[1] - A[1]); if (L < 0.2) continue; const ux = (B[0] - A[0]) / L, uy = (B[1] - A[1]) / L, P = (u: Dyn, z: Dyn) => pt([A[0] + ux * u, A[1] + uy * u, z]);
        const apex = o.top.length === 1, H = o.z1 - o.z0;
        for (let z = o.z0 + sk.siding, c = 0; z < o.z1 - 0.04; z += sk.siding, c++) { const inset = apex ? (z - o.z0) / H * L / 2 : 0; if (L - 2 * inset < 0.1) break; d += 'M' + P(inset, z) + 'L' + P(L - inset, z);
          const zb = z - sk.siding, ib = apex ? (zb - o.z0) / H * L / 2 : 0; for (let u = ib + (c % 2 ? sk.tab / 2 : sk.tab) * 0.6; u < L - ib - 0.05; u += sk.tab * 0.6) d += 'M' + P(u, zb) + 'L' + P(u, z); } } }
    return d ? '<path d="' + d + '" fill="none" stroke="' + sk.line + '" stroke-width="' + sk.w + '"/>' : ''; }
  /* v29 (the pre-built sections): CFG.skins[id].seam = { gap, line, w }: metal siding's standing seams, vertical lines gap metres apart on the piece's upright faces, fixed to the face (as the brick) */
  function __seamSVG(fs: Dyn, sm: Dyn) { let d = '';
    for (const f of fs) { if (!f.vert || !f.w || f.w.length !== 4) continue; const o = __footOf(f); if (o.z1 - o.z0 < 0.05 || o.foot.length !== 2) continue; const A = o.foot[0], B = o.foot[1], L = Math.hypot(B[0] - A[0], B[1] - A[1]); if (L < 0.1) continue;
      const ux = (B[0] - A[0]) / L, uy = (B[1] - A[1]) / L, P = (u: Dyn, z: Dyn) => pt([A[0] + ux * u, A[1] + uy * u, z]); for (let u = sm.gap; u < L - 0.04; u += sm.gap) d += 'M' + P(u, o.z0) + 'L' + P(u, o.z1); }
    return d ? '<path d="' + d + '" fill="none" stroke="' + sm.line + '" stroke-width="' + sm.w + '"/>' : ''; }
  const __hex3 = (h: Dyn) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  /* v26 (stage B, RR-1230 "so we can draw more detail"): CFG.skins[id].detail draws flat shapes on that piece's visible wall face, placed in metres on the face
     (u along the face's foot, z up from it), so they arrive, turn and hide with the face itself. Kinds (each from the plan sheets of the measured concept):
     win { n: sashes, mu: 'x' muntin cross per sash | 'h' one horizontal | '' none }; slider (two leaves); door (a glass lite over a panel); gdoor (a row of lites
     over vertical panels); frieze (a board at the top of every visible wall face). Lines are screen px (the stage's non-scaling strokes); no shine, no motion. */
  const __DT = { frame: '#3d3833', mun: 'rgba(61,56,51,.78)', glass: '#a3b6c1', gloss: 'rgba(255,255,255,.17)', panel: 'rgba(74,56,38,.42)', board: '#f4eee4', boardLine: 'rgba(120,100,76,.38)' };
  function __detailSVG(fs: Dyn, dt: Dyn) { let d = '', m = '', p = '', g = '', fills = '';
    const big: Dyn[] = []; for (const f of fs) { if (!f.vert || !f.w || f.w.length !== 4) continue; const z0 = Math.min(...f.w.map((q: Dyn) => q[2])), z1 = Math.max(...f.w.map((q: Dyn) => q[2])); if (z1 - z0 < 0.02) continue;
      const foot = f.w.filter((q: Dyn) => Math.abs(q[2] - z0) < 1e-6); if (foot.length !== 2) continue; const A = foot[0], B = foot[1], L = Math.hypot(B[0] - A[0], B[1] - A[1]); if (L < 0.05) continue; big.push({ A, B, L, z0, z1, a: L * (z1 - z0) }); }
    if (!big.length) return '';
    const faceOf = (o: Dyn) => { const ux = (o.B[0] - o.A[0]) / o.L, uy = (o.B[1] - o.A[1]) / o.L; return (u: Dyn, z: Dyn) => pt([o.A[0] + ux * u, o.A[1] + uy * u, z]); };
    const rect = (P: Dyn, u0: Dyn, u1: Dyn, z0: Dyn, z1: Dyn) => 'M' + P(u0, z0) + 'L' + P(u1, z0) + 'L' + P(u1, z1) + 'L' + P(u0, z1) + 'Z';
    const ln = (P: Dyn, u0: Dyn, z0: Dyn, u1: Dyn, z1: Dyn) => 'M' + P(u0, z0) + 'L' + P(u1, z1);
    if (dt.k === 'frieze') { for (const o of big) { const P = faceOf(o), h = Math.min(0.22, (o.z1 - o.z0) * 0.08); fills += '<path d="' + rect(P, 0, o.L, o.z1 - h, o.z1) + '" fill="' + __DT.board + '"/>'; g += ln(P, 0, o.z1 - h, o.L, o.z1 - h); }
      return fills + (g ? '<path d="' + g + '" fill="none" stroke="' + __DT.boardLine + '" stroke-width=".6"/>' : ''); }
    if (dt.k === 'fascia') { for (const o of big) { const P = faceOf(o), h = o.z1 - o.z0; g += ln(P, 0, o.z0 + h * 0.18, o.L, o.z0 + h * 0.18); d += ln(P, 0, o.z1, o.L, o.z1); }   /* v29: the soffit line near the fascia's foot, its top edge */
      return (g ? '<path d="' + g + '" fill="none" stroke="' + __DT.panel + '" stroke-width=".6"/>' : '') + (d ? '<path d="' + d + '" fill="none" stroke="' + __DT.frame + '" stroke-width=".7"/>' : ''); }
    const o = big.reduce((a, b) => (b.a > a.a ? b : a)), P = faceOf(o), L = o.L, z0 = o.z0, z1 = o.z1, H = z1 - z0, e = Math.min(0.04, L * 0.04);
    const gloss = (u0: Dyn, u1: Dyn, a0: Dyn, a1: Dyn) => { const w = u1 - u0, h = a1 - a0; return 'M' + P(u0, a0 + 0.42 * h) + 'L' + P(u0, a0 + 0.68 * h) + 'L' + P(u0 + 0.46 * w, a1) + 'L' + P(u0 + 0.2 * w, a1) + 'Z'; };
    if (dt.k === 'win' || dt.k === 'slider') { const n = dt.k === 'slider' ? 2 : dt.n || 1, sw = L / n;
      for (let i = 0; i < n; i++) { const u0 = i * sw + e, u1 = (i + 1) * sw - e; p += gloss(u0, u1, z0 + e, z1 - e);
        if (dt.mu === 'x') { m += ln(P, (u0 + u1) / 2, z0 + e, (u0 + u1) / 2, z1 - e) + ln(P, u0, z0 + H / 2, u1, z0 + H / 2); } else if (dt.mu === 'h') m += ln(P, u0, z0 + H / 2, u1, z0 + H / 2); }
      d += rect(P, e / 2, L - e / 2, z0 + e / 2, z1 - e / 2); for (let i = 1; i < n; i++) d += ln(P, i * sw, z0 + e / 2, i * sw, z1 - e / 2); }
    else if (dt.k === 'door') { const a0 = z0 + 0.46 * H, a1 = z0 + 0.88 * H, u0 = 0.2 * L, u1 = 0.8 * L;
      fills += '<path d="' + rect(P, u0, u1, a0, a1) + '" fill="' + __DT.glass + '"/>'; p += gloss(u0, u1, a0, a1);
      m += ln(P, (u0 + u1) / 2, a0, (u0 + u1) / 2, a1) + ln(P, u0, a0 + (a1 - a0) / 3, u1, a0 + (a1 - a0) / 3) + ln(P, u0, a0 + 2 * (a1 - a0) / 3, u1, a0 + 2 * (a1 - a0) / 3);
      d += rect(P, u0, u1, a0, a1); g += rect(P, u0, u1, z0 + 0.1 * H, z0 + 0.36 * H); }
    else if (dt.k === 'gdoor') { const a0 = z0 + 0.78 * H, a1 = z0 + 0.9 * H, G = [[0.06, 0.47], [0.53, 0.94]];
      for (const [g0, g1] of G) { const u0 = g0 * L, u1 = g1 * L, w = (u1 - u0) / 4; fills += '<path d="' + rect(P, u0, u1, a0, a1) + '" fill="' + __DT.glass + '"/>'; d += rect(P, u0, u1, a0, a1); for (let i = 1; i < 4; i++) m += ln(P, u0 + i * w, a0, u0 + i * w, a1);
        const pw = (u1 - u0) / 3; for (let i = 0; i < 3; i++) g += rect(P, u0 + i * pw + 0.04, u0 + (i + 1) * pw - 0.04, z0 + 0.06 * H, z0 + 0.72 * H); } }
    else if (dt.k === 'sdoor') { const a0 = z0 + 0.7 * H, a1 = z0 + 0.9 * H, u0 = 0.28 * L, u1 = 0.72 * L;   /* v29: the insulated steel door: a small lite high up, two panels below it, the handle */
      fills += '<path d="' + rect(P, u0, u1, a0, a1) + '" fill="' + __DT.glass + '"/>'; d += rect(P, u0, u1, a0, a1); g += rect(P, 0.16 * L, 0.84 * L, z0 + 0.38 * H, z0 + 0.62 * H) + rect(P, 0.16 * L, 0.84 * L, z0 + 0.08 * H, z0 + 0.32 * H);
      const hx = (dt.hand === 'l' ? 0.12 : 0.88) * L, hz = z0 + 0.47 * H; d += rect(P, hx - 0.025, hx + 0.025, hz - 0.05, hz + 0.05); d += rect(P, e / 2, L - e / 2, z0, z1 - e / 2); }
    else if (dt.k === 'gsec') { const n = dt.n || 4; for (let i = 1; i < n; i++) m += ln(P, 0.03, z0 + H * i / n, L - 0.03, z0 + H * i / n);   /* v29: the sectional garage door: its frame and n sections */
      for (let i = 0; i < n; i++) g += ln(P, 0.06, z0 + H * i / n + 0.06, L - 0.06, z0 + H * i / n + 0.06); d += rect(P, e / 2, L - e / 2, z0, z1 - e / 2); }
    return fills + (p ? '<path d="' + p + '" fill="' + __DT.gloss + '"/>' : '') + (g ? '<path d="' + g + '" fill="none" stroke="' + __DT.panel + '" stroke-width=".7"/>' : '') +
      (m ? '<path d="' + m + '" fill="none" stroke="' + __DT.mun + '" stroke-width=".55"/>' : '') + (d ? '<path d="' + d + '" fill="none" stroke="' + __DT.frame + '" stroke-width=".95" stroke-linejoin="round"/>' : ''); }
  const BUILD_ISO_MATERIALS = { ...BUILD_MATERIALS, ...engineCopy('BUILD_ISO_MATERIALS') };
  const BUILD_PLINTH = CFG.plinth ? CFG.plinth.slice() : engineCopy('BUILD_PLINTH');   /* plan test E2 */
  const BUILD_NEIGHBOURS = engineCopy('BUILD_NEIGHBOURS');
  const BUILD_TREES = CFG.trees ? CFG.trees.map((t) => t.slice()) : engineCopy('BUILD_TREES');   /* plan test E3 */
  const BUILD_SEQUENCES = engineCopy('BUILD_SEQUENCES');
  /* the garden suite's y (RR-1165): the table holds the back rows; a front instance takes __GY0 and __GY1 on g1, g2 and groof of option 5 */
  if (__GY0 !== ENGINE_NUMBERS.GARDEN_Y.back[0]) for (const p of BUILD_SEQUENCES[5].pieces) if (p.id === 'g1' || p.id === 'g2' || p.id === 'groof') { p.b[2] = __GY0; p.b[3] = __GY1; if (p.in && p.in.grow) { p.in.grow[2] = __GY0; p.in.grow[3] = __GY1; } }
  const BUILD_BPR_MARK = engineCopy('BUILD_BPR_MARK');
  const BUILD_STAGE = engineCopy('BUILD_STAGE');
  const BUILD_PACE = engineCopy('BUILD_PACE');
  const BUILD_SWING = engineCopy('BUILD_SWING');
  /* RENO (lane mock-animation-reno-v2): the six pictures replace the eight options (rows built by RENO_PLAN from the tuner's pieces); v13: only when set */
  const RENO = CFG.reno ? CFG.reno.plan(BUILD_SEQUENCES, BUILD_PIECE_MOTION, CFG.reno.flat, CFG.reno.N) : null;
  if (RENO) { BUILD_SEQUENCES.splice(1, BUILD_SEQUENCES.length - 1, ...RENO.rows); BUILD_OPTION_KEYS.splice(0, BUILD_OPTION_KEYS.length, ...RENO.keys); }
  const __PACE_LOG: Dyn[] = [];
  BUILD_SEQUENCES.forEach((row, k) => { if (k === 0) return; row.pieces = row.pieces.map((p) => { if (!p.in || p.in.d === undefined) return p; __PACE_LOG.push([k, p.id, p.in.d, p.in.d * BUILD_PACE]); return { ...p, in: { ...p.in, d: p.in.d * BUILD_PACE } }; }); });
  BUILD_PIECE_MOTION.retimeDrop = { ...BUILD_PIECE_MOTION.retimeDrop, d: BUILD_PIECE_MOTION.retimeDrop.d * BUILD_PACE, step: BUILD_PIECE_MOTION.retimeDrop.step * BUILD_PACE };
  /* v15 (RR-1168 (2)(f)): a setting: an instance may be given rows as data (the opening loader's picked storeys), after the rows above are paced;
     no drawing code changes and an instance without it is as before */
  if (CFG.rows) CFG.rows(BUILD_SEQUENCES);

  let __ORDER: Dyn[] = [], __SBS: Dyn[] = [], __LASTCYC = false;
  // SPEC LINK: docs/specs/02-web-admin/128_surface_standard_policy.md §2.1 exception 4 ("Animation / gesture": the animation's motion is client-side),
  //            docs/specs/03-mobile/99_mobile_state_architecture.md (animation is one of the five client-side things; it never drives routing or gating)
  //
  // task-481 A2 (MF-109): the phone's loading animation engine, pure. Every function is a function of the story time t (ms) and the data in
  // mobile/src/constants/buildAnimation.ts: no DOM, no React, no I/O, no lot figure. It ports the approved Processing demo's maths
  // (~/Buildo-scratch/mcfrontend/small-pages-v8/what-we-checked-demo.html, RR-0517) as the web port typed it (src/components/surfaces/web/sampleScene.ts),
  // with three ruled changes: eight options in the operator's order (RR-0609, RR-0518); the turntable stops only fall, so the turn never reverses
  // (RR-0667 item 4); each option's camera frame is measured at its stop angle, so the scale eases one way in each turn and option 6 zooms out like
  // the others (walk-fix card B-1 item 8). rollerAt is the counter's roll (RR-0580); it has no caller before Phase B (F5). The component that draws
  // these strings (BuildAnimation.tsx) is Phase B. No timing number is typed here: every length is read from BUILD_TIMING.

  /** ix: a read of a[i] with a stated fallback (no index past the end reaches the maths). */
  /* PRIM (page scope): ix */
  /* ---------- the marks ---------- */
  const O = BUILD_TIMING.options;
  const NOPT = BUILD_OPTION_KEYS.length;
  /** The story's marks for the eight options: the fold, the ready line and the end of the still hold (DEMO:306-308). */
  function marks() {
      const T_FOLD = RENO ? O.start + RENO.total : O.start + NOPT * O.each;   // RENO
      const T_READY = T_FOLD + BUILD_TIMING.readyAfterFold;
      return { T_FOLD, T_READY, STORY_MS: T_READY + BUILD_TIMING.readyMove + BUILD_TIMING.hold };
  }
  /** The option building at t (1..8), or 0 before the first turn. */
  function optionAt(t: number) {
      let k = 0;
      for (let i = 1; i <= NOPT; i++)
          if (RENO ? t >= O.start + RENO.startOf(i) : t >= O.start + (i - 1) * O.each)   // RENO
              k = i;
      return k;
  }
  /** The start of option k's turn (k 1-based). */
  const turnStart = (k: number) => (RENO ? O.start + RENO.startOf(k) : O.start + (k - 1) * O.each);   // RENO
  /* ---------- geometry: metres; x east, y south, z up; the typical lot is x 0-7.6, y 0-37 ---------- */
  const D2R = Math.PI / 180, C30 = Math.cos(Math.PI / 6);
  const PIV = CFG.piv ? [CFG.piv[0], CFG.piv[1]] : [BUILD_CAMERA.lot.T[0], BUILD_CAMERA.lot.T[1]];   /* v26 (RR-1230 "a full rotation"): Build it's instance turns about its own footprint's middle */
  const nrm = (v: Dyn) => { const l = Math.hypot(v[0], v[1], v[2]); return [v[0] / l, v[1] / l, v[2] / l]; };
  const LIGHT = nrm([-0.62, 0.5, 0.6]);
  const SV = [-LIGHT[0] / LIGHT[2], -LIGHT[1] / LIGHT[2]];
  const __litT = (nx: Dyn, ny: Dyn, nz: Dyn) => { const f = TILT.f ?? 0, a = LIGHT[0] + (TILT_LTOP[0] - LIGHT[0]) * f, b = LIGHT[1] + (TILT_LTOP[1] - LIGHT[1]) * f, c = LIGHT[2] + (TILT_LTOP[2] - LIGHT[2]) * f, l = Math.hypot(a, b, c); return (nx * a + ny * b + nz * c) / l; };   // v14: the light away from today's tilt (TILT_LTOP)
  let cs = 1, sn = 0;
  const setTheta = (d: Dyn) => { cs = Math.cos(d * D2R); sn = Math.sin(d * D2R); };
  const R = (x: Dyn, y: Dyn, z: Dyn) => { const dx = x - PIV[0], dy = y - PIV[1]; return [dx * cs - dy * sn, dx * sn + dy * cs, z]; };
  const S = (a: Dyn, b: Dyn, z: Dyn) => (TILT.def ? [(a - b) * C30, (a + b) * 0.5 - z] : [(a - b) * C30, (a + b) * 0.5 * TILT.ky - z * TILT.kz]);   // v14: the tilt (TILT); the default branch is v13's line
  const f1 = (n: Dyn) => Math.round(n * 100) / 100;
  const pt = (q: Dyn) => { const s = S(q[0], q[1], q[2]); return f1(s[0]) + ' ' + f1(s[1]); };
  /* PRIM (page scope): cl */
  /* PRIM (page scope): lerp */
  /* PRIM (page scope): prog */
  /* PRIM (page scope): eOut */
  /* PRIM (page scope): eInOut */
  /* PRIM (page scope): eSine */
  /* PRIM (page scope): eIn */
  /* PRIM (page scope): eBack */
  /* PRIM (page scope): dropOff */
  const hex = (h: Dyn) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const toHex = (c: Dyn) => '#' + c.map((v: Dyn) => Math.round(cl(v, 0, 255)).toString(16).padStart(2, '0')).join('');
  /* PRIM (page scope): mixC */
  const matOf = (pair: Dyn) => [hex(pair[0]), hex(pair[1])];
  const MAT = Object.fromEntries(Object.entries(BUILD_MATERIALS).map(([k, v]) => [k, matOf(v)]));
  const ISO_MAT = Object.fromEntries(Object.entries(BUILD_ISO_MATERIALS).map(([k, v]) => [k, matOf(v)]));
  const shadeOf = (mat: Dyn, ndl: Dyn) => toHex(mixC(mat[1], mat[0], cl(0.25 + ndl * 1.1)));
  function boxS(b: Dyn) {
      const [x0 = 0, x1 = 0, y0 = 0, y1 = 0, z0 = 0, z1 = 0] = b;
      return { p: [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]],
          f: [[4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]] };
  }
  function gableS(b: Dyn, ax: Dyn) {
      const [x0 = 0, x1 = 0, y0 = 0, y1 = 0, z0 = 0, z1 = 0] = b;
      if (ax === 'x') {
          const ym = (y0 + y1) / 2;
          return { p: [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [x0, ym, z1], [x1, ym, z1]], f: [[0, 1, 5, 4], [3, 2, 5, 4], [0, 4, 3], [1, 5, 2]] };
      }
      const xm = (x0 + x1) / 2;
      return { p: [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [xm, y0, z1], [xm, y1, z1]], f: [[0, 4, 5, 3], [1, 4, 5, 2], [0, 1, 4], [3, 2, 5]] };
  }
  /* TUNER ADDITION, RR-0812 (2)(3): a single sloped roof, one plane, high along y0 (the house side) and low along y1 (the rear lot line side);
     the gable helper's x-axis faces with its ridge moved to the y0 edge */
  function shedS(b: Dyn, ax: Dyn) {
      const [x0 = 0, x1 = 0, y0 = 0, y1 = 0, z0 = 0, z1 = 0] = b;
      if (ax === 'y1') return { p: [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [x0, y1, z1], [x1, y1, z1]], f: [[0, 1, 5, 4], [3, 2, 5, 4], [0, 4, 3], [1, 5, 2]] };   /* plan test E5 */
      return { p: [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [x0, y0, z1], [x1, y0, z1]], f: [[0, 1, 5, 4], [3, 2, 5, 4], [0, 4, 3], [1, 5, 2]] };
  }
  const solidOf = (k: string, b: Dyn, ax: Dyn) => (k === 'gable' ? gableS(b, ax) : k === 'shed' ? shedS(b, ax) : boxS(b));   /* plan test E6 */   // 'shed': TUNER ADDITION, RR-0812
  function faces(sol: Dyn, mat: Dyn, skipTop?: Dyn) {
      const rp = sol.p.map((q: Dyn) => R(q[0], q[1], q[2]));
      let cx = 0, cy = 0, cz = 0;
      for (const q of rp) {
          cx += q[0];
          cy += q[1];
          cz += q[2];
      }
      cx /= rp.length;
      cy /= rp.length;
      cz /= rp.length;
      const out: Dyn[] = [];
      sol.f.forEach((f: Dyn, fi: Dyn) => {
          if (skipTop && fi === 0 && f.length === 4 && sol.p.length === 8)
              return;
          const P = f.map((i: Dyn) => ix(rp, i, [0, 0, 0]));
          let nx = 0, ny = 0, nz = 0;
          for (let i = 0; i < P.length; i++) {
              const a = ix(P, i, [0, 0, 0]), b = ix(P, (i + 1) % P.length, [0, 0, 0]);
              nx += (a[1] - b[1]) * (a[2] + b[2]);
              ny += (a[2] - b[2]) * (a[0] + b[0]);
              nz += (a[0] - b[0]) * (a[1] + b[1]);
          }
          let fx = 0, fy = 0, fz = 0;
          for (const q of P) {
              fx += q[0];
              fy += q[1];
              fz += q[2];
          }
          fx = fx / P.length - cx;
          fy = fy / P.length - cy;
          fz = fz / P.length - cz;
          if (nx * fx + ny * fy + nz * fz < 0) {
              nx = -nx;
              ny = -ny;
              nz = -nz;
          }
          const l = Math.hypot(nx, ny, nz) || 1;
          nx /= l;
          ny /= l;
          nz /= l;
          if ((TILT.def ? nx + ny + nz : ((nx + ny) * TILT.kz + nz * TILT.ky) * Math.sqrt(3 / (2 * TILT.kz * TILT.kz + TILT.ky * TILT.ky))) <= 1e-4)   // v14: the face test against the tilted view direction; the default branch is v13's
              return;
          out.push({ d: 'M' + P.map(pt).join('L') + 'Z', col: shadeOf(mat, TILT.def ? nx * LIGHT[0] + ny * LIGHT[1] + nz * LIGHT[2] : __litT(nx, ny, nz)),   /* v14: the default branch is v13's */ vert: Math.abs(nz) < 0.05, w: __SKINS ? P : undefined });   /* v25: the face's own corners (turned, as the face path draws them), only when skins are on */
      });
      return { out, key: cx + cy, z: Math.min(...rp.map((q: Dyn) => q[2])) };
  }
  function hull(ps: Dyn) {
      ps.sort((a: Dyn, b: Dyn) => a[0] - b[0] || a[1] - b[1]);
      const cr = (o: Dyn, a: Dyn, b: Dyn) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
      const lo: Dyn[] = [], up: Dyn[] = [];
      const top2 = (h: Dyn): [Dyn, Dyn] => [ix(h, h.length - 2, [0, 0]), ix(h, h.length - 1, [0, 0])];
      for (const p of ps) {
          while (lo.length >= 2 && cr(...top2(lo), p) <= 0)
              lo.pop();
          lo.push(p);
      }
      for (let i = ps.length - 1; i >= 0; i--) {
          const p = ix(ps, i, [0, 0]);
          while (up.length >= 2 && cr(...top2(up), p) <= 0)
              up.pop();
          up.push(p);
      }
      up.pop();
      lo.pop();
      return lo.concat(up);
  }
  function shadowD(points: Dyn, g: Dyn) {
      const ps = points.map((q: Dyn) => { const r = R(q[0], q[1], q[2]); const h = Math.max(0, r[2] - g); return [r[0] + h * SV[0], r[1] + h * SV[1]]; });
      const H = hull(ps);
      if (H.length < 3)
          return '';
      return 'M' + H.map((q) => pt([q[0], q[1], g])).join('L') + 'Z';
  }
  function sphereShadow(x: Dyn, y: Dyn, z: Dyn, r: Dyn, g: Dyn) {
      const ps: Dyn[] = [];
      for (let i = 0; i < 12; i++) {
          const a = (i / 12) * Math.PI * 2;
          for (const lat of [-0.6, 0, 0.6]) {
              const rr = r * Math.cos(Math.asin(lat));
              ps.push([x + rr * Math.cos(a), y + rr * Math.sin(a), z + lat * r]);
          }
      }
      return shadowD(ps, g);
  }
  const flatD = (x0: Dyn, x1: Dyn, y0: Dyn, y1: Dyn, z: Dyn) => 'M' + [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]].map((q) => pt(R(q[0], q[1], q[2]))).join('L') + 'Z';
  /* ---------- the city (drawn once at the city angle and cached; the demo's seeded city on the typical 7.6 x 37 m lot, never this lot's shape) ---------- */
  const LW = CFG.lot ? CFG.lot.w : 7.6, LD = CFG.lot ? CFG.lot.d : 37, LANE = 6,   /* plan test E1: the lot as a parameter */ BW = 16 * LW, BD = LD * 2 + LANE, ST = 20;
  const BX0 = -7 * LW;
  const MODEL_LOTS = [6, 7, 8];
  let cityCache: Dyn = null;
  /** The opening city as one svg group string (cached: the same string every call). */
  function cityLayer() {
      if (cityCache !== null)
          return cityCache;
      let seed = BUILD_CITY.seed;
      const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
      setTheta(BUILD_THETA_CITY);
      const g = 0.35;
      const parts: Dyn[] = [], shadows: Dyn[] = [];
      const [lx0, lx1, ly0, ly1] = BUILD_CITY.lake, [wx0, wx1, wy0, wy1] = BUILD_CITY.waterfront, [ex0, ex1, ey0, ey1] = BUILD_CITY.edge;
      parts.push(`<path d="${flatD(lx0, lx1, ly0, ly1, 0)}" fill="#f4f3ef"/><path d="${flatD(wx0, wx1, wy0, wy1, 0)}" fill="#f0f2ee"/><path d="${flatD(ex0, ex1, ey0, ey1, 0.01)}" fill="#d5dad4"/>`);
      const blocks: Dyn[] = [];
      for (let j = BUILD_CITY.blocksJ[1]; j >= BUILD_CITY.blocksJ[0]; j--)
          for (let i = BUILD_CITY.blocksI[0]; i <= BUILD_CITY.blocksI[1]; i++)
              blocks.push({ i, j, x: BX0 + i * (BW + ST), y: j * (BD + ST) });
      const slabFaces: Record<string, Dyn> = {};
      for (const b of blocks) {
          const park = b.i === -2 && b.j === -1;
          for (const f of faces(boxS([b.x, b.x + BW, b.y, b.y + BD, 0, g]), park ? MAT.park : MAT.slab).out)
              slabFaces[f.col] = (slabFaces[f.col] ?? '') + f.d;
      }
      for (const c in slabFaces)
          parts.push(`<path d="${slabFaces[c]}" fill="${c}"/>`);
      const shadowAt = parts.length;
      parts.push('');
      const groups: Dyn[] = [];
      for (const b of blocks) {
          const detail = Math.abs(b.i) <= 1 && Math.abs(b.j) <= 1;
          const park = b.i === -2 && b.j === -1;
          const towers = b.j === 2 && b.i <= -1;
          const gs: Record<string, Dyn[]> = { southTrees: [], south: [], southG: [], northG: [], north: [], northTrees: [] };
          if (park) {
              for (let k = 0; k < 34; k++)
                  gs.north.push({ tree: [b.x + 6 + rnd() * (BW - 12), b.y + 6 + rnd() * (BD - 12), 1.6 + rnd() * 1.6] });
          }
          else if (towers) {
              const n = 2 + Math.floor(rnd() * 2);
              for (let k = 0; k < n; k++) {
                  const w = 18 + rnd() * 10, x = b.x + 8 + k * (BW - 16) / n, y = b.y + 14 + rnd() * 20, h = 45 + rnd() * 70;
                  gs.south.push({ s: boxS([x, x + w, b.y + 8, b.y + BD - 8, g, g + 9]), m: MAT.tower });
                  gs.north.push({ s: boxS([x + 2, x + w - 2, y, y + w - 2, g + 9, g + 9 + h]), m: MAT.tower });
              }
          }
          else {
              for (const row of [1, 0]) {
                  if (detail) {
                      for (let l = 0; l < 16; l++) {
                          if (b.i === 0 && b.j === 0 && row === 0 && MODEL_LOTS.includes(l))
                              continue;
                          const lx = b.x + l * LW, sb = 5.5 + rnd() * 1.6, dp = 11 + rnd() * 4, h = 5.6 + rnd() * 1.8, flat = rnd() < 0.16;
                          const y0 = row === 0 ? b.y + sb : b.y + BD - sb - dp, y1 = y0 + dp;
                          const list = row === 0 ? gs.north : gs.south;
                          list.push({ s: boxS([lx + 0.9, lx + LW - 0.9, y0, y1, g, g + h]), m: MAT.city, top: !flat });
                          if (!flat)
                              list.push({ s: gableS([lx + 0.9, lx + LW - 0.9, y0, y1, g + h, g + h + 2 + rnd() * 0.6], 'y'), m: MAT.city });
                          if (rnd() < 0.32) {
                              const gy0 = row === 0 ? b.y + LD - 6.2 : b.y + LD + LANE + 0.6;
                              (row === 0 ? gs.northG : gs.southG).push({ s: boxS([lx + 1.2, lx + 5, gy0, gy0 + 5.6, g, g + 2.6]), m: MAT.city });
                          }
                          if (l % 2 === 0)
                              (row === 0 ? gs.northTrees : gs.southTrees).push({ tree: [lx + 3.8, row === 0 ? b.y - 3.4 : b.y + BD + 3.4, 2.3 + rnd() * 0.7] });
                      }
                  }
                  else {
                      for (let s4 = 0; s4 < 4; s4++) {
                          const lx = b.x + s4 * 4 * LW, sb = 6, dp = 12 + rnd() * 2.5, h = 6 + rnd() * 2.6;
                          const y0 = row === 0 ? b.y + sb : b.y + BD - sb - dp;
                          const list = row === 0 ? gs.north : gs.south;
                          const pitched = rnd() < 0.6;
                          list.push({ s: boxS([lx + 0.9, lx + 4 * LW - 0.9, y0, y0 + dp, g, g + h]), m: MAT.city, top: pitched });
                          if (pitched)
                              list.push({ s: gableS([lx + 0.9, lx + 4 * LW - 0.9, y0, y0 + dp, g + h, g + h + 2.4], 'x'), m: MAT.city });
                      }
                  }
              }
          }
          groups.push(gs);
      }
      const treeParts = (list: Dyn) => {
          let base = '', hi = '';
          for (const it of list) {
              if (!('tree' in it))
                  continue;
              const [x, y, r] = it.tree;
              const c = R(x, y, g + r + 0.8);
              const s = S(c[0], c[1], c[2]);
              base += `M${f1(s[0] - r)} ${f1(s[1])}a${r} ${r} 0 1 0 ${f1(2 * r)} 0a${r} ${r} 0 1 0 ${f1(-2 * r)} 0Z`;
              const hr = r * 0.55, hx = s[0] - r * 0.28, hy = s[1] - r * 0.3;
              hi += `M${f1(hx - hr)} ${f1(hy)}a${f1(hr)} ${f1(hr)} 0 1 0 ${f1(2 * hr)} 0a${f1(hr)} ${f1(hr)} 0 1 0 ${f1(-2 * hr)} 0Z`;
              shadows.push(sphereShadow(x, y, g + r + 0.8, r, g));
          }
          return base ? `<path d="${base}" fill="#d7dac8"/><path d="${hi}" fill="#eef0e6"/>` : '';
      };
      const solidParts = (list: Dyn) => {
          const vert: Record<string, Dyn> = {}, top: Record<string, Dyn> = {};
          const order: Dyn[] = [];
          for (const it of list) {
              if ('tree' in it)
                  continue;
              const F = faces(it.s, it.m, it.top);
              for (const f of F.out) {
                  const bag = f.vert ? vert : top;
                  if (!(f.col in bag))
                      order.push([f.vert, f.col]);
                  bag[f.col] = (bag[f.col] ?? '') + f.d;
              }
              shadows.push(shadowD(it.s.p, g));
          }
          let s = '';
          for (const [v, c] of order)
              if (v)
                  s += `<path d="${vert[c] ?? ''}" fill="${c}"/>`;
          for (const [v, c] of order)
              if (!v)
                  s += `<path d="${top[c] ?? ''}" fill="${c}"/>`;
          return s;
      };
      for (const gs of groups) {
          parts.push(treeParts(gs.southTrees), solidParts(gs.south), solidParts(gs.southG), solidParts(gs.northG), solidParts(gs.north.filter((x: Dyn) => !('tree' in x))), treeParts(gs.north.filter((x: Dyn) => 'tree' in x)), treeParts(gs.northTrees));
      }
      parts[shadowAt] = `<path d="${shadows.join('')}" fill="rgb(96,78,50)" fill-opacity=".1"/>`;
      cityCache = `<g stroke="rgba(110,92,64,.12)" stroke-width=".5" stroke-linejoin="round">${parts.join('')}</g>`;
      return cityCache;
  }
  const specOf = (row: Dyn) => { const map: Record<string, Dyn> = {}; row.pieces.forEach((p: Dyn) => { map[p.id] = p; }); return { pieces: row.pieces, out: row.out, map }; };
  const EMPTY = { pieces: [], map: {} } as unknown as { pieces: Dyn[]; out: Dyn; map: Record<string, Dyn> };
  /** The nine specs, a morph whose source is not on the plinth before it re-timed as a drop (sampleScene.ts:505). Built once from the data rows. */
  const SPECS = (() => {
      const out = BUILD_SEQUENCES.map(specOf);
      const rd = BUILD_PIECE_MOTION.retimeDrop;
      for (let k = 1; k < out.length; k++) {
          let j = 0;
          const prevMap = ix(out, k - 1, EMPTY).map;
          const cur = ix(out, k, EMPTY);
          const pieces = cur.pieces.map((p: Dyn) => (p.in?.from !== undefined && prevMap[p.in.from] === undefined ? { ...p, in: { drop: rd.drop, d: rd.d + rd.step * j++, u: rd.u } } : p));
          out[k] = specOf({ pieces, ...(cur.out ? { out: cur.out } : {}) });
      }
      /* v18 (rules 7 and 9, RR-1179): every arriving piece grows from the face it stands on, at a bounded speed, after the pieces under it have landed;
         a row that would then run past its slot is pressed back into it (every arrival's times in proportion) */
      for (let k = 1; k < out.length; k++) { const prevIds = new Map(ix(out, k - 1, EMPTY).pieces.map((p: Dyn) => [p.id, p])), lim = RENO ? RENO.slot(k) - 150 : BUILD_TIMING.options.each - (CFG.rows ? 50 : 450);   /* a loader row by its slot's end; a tuner row by the camera move's end (the tuner pictures each option there) */   /* by the end of the camera move (the tuner pictures each option there) */
          let pcs = MOTION.rowFix(out[k].pieces, prevIds, out[k].out); const end = Math.max(0, ...pcs.map((p: Dyn) => (p.in ? (p.in.d || 0) + (p.in.u || 0) : 0)));
          if (end > lim && lim > 0) { const f = lim / end; pcs = pcs.map((p: Dyn) => (p.in ? { ...p, in: { ...p.in, d: (p.in.d || 0) * f, u: (p.in.u || 0) * f, pressed: f } } : p)); }
          out[k] = specOf({ pieces: pcs, ...(out[k].out ? { out: out[k].out } : {}) }); }
      return out;
  })();
  const specAt = (k: number) => ix(SPECS, k, EMPTY);
  const vol = (b: Dyn) => (ix(b, 1, 0) - ix(b, 0, 0)) * (ix(b, 3, 0) - ix(b, 2, 0)) * (ix(b, 5, 0) - ix(b, 4, 0));
  /* PRIM (page scope): lerpB */
  const matMix = (a: Dyn, b: Dyn, t: number) => [mixC(MAT[a][0], MAT[b][0], t), mixC(MAT[a][1], MAT[b][1], t)];
  const withAx = RENO ? (p: Dyn, b: Dyn, mat: Dyn, op: Dyn) => { const o: Dyn = p.ax ? { id: p.id, k: p.k, b, ax: p.ax, mat, op: op * (p.op ?? 1) } : { id: p.id, k: p.k, b, mat, op: op * (p.op ?? 1) }; if (p.grp) o.grp = 1; return o; }   // RENO (first mock SEMI 4)
    : (p: Dyn, b: Dyn, mat: Dyn, op: Dyn) => (p.ax ? { id: p.id, k: p.k, b, ax: p.ax, mat, op } : { id: p.id, k: p.k, b, mat, op });
  /** When option k's last piece lands, in ms from its turn start (the counter lands then; B-1 item 4). */
  function landAt(k: number) {
      let end = 0;
      for (const p of specAt(k).pieces)
          if (p.in)
              end = Math.max(end, (p.in.d ?? BUILD_PIECE_MOTION.inDefault.d) + (p.in.u ?? BUILD_PIECE_MOTION.inDefault.u));
      return RENO ? Math.max(end, RENO.ovEnd(k)) : end;   // RENO (first mock SEMI 5)
  }
  /** The pieces on the plinth at time t (sampleScene.ts piecesAt, the eight rows). */
  function piecesAt(t: number) {
      const k = optionAt(t);
      const sp = specAt(k);
      if (k === 0)
          return sp.pieces.map((p: Dyn) => withAx(p, [...p.b], MAT[p.m], 1));
      const prev = specAt(k - 1), tl = t - turnStart(k), res: Dyn[] = [];
      const sources = new Set(sp.pieces.flatMap((p: Dyn) => (p.in?.from !== undefined ? [p.in.from] : [])));
      const OD = BUILD_PIECE_MOTION.outDefault, ID = BUILD_PIECE_MOTION.inDefault;
      for (const p of prev.pieces) {
          if (sources.has(p.id))
              continue;
          const kept = sp.map[p.id];
          if (kept && (!kept.in || kept.in.from !== undefined))
              continue;
          const ex = sp.out?.[p.id] ?? OD;
          const q = prog(tl, ex.d, ex.u);
          if (q >= 1)
              continue;
          let b = [...p.b], op = 1;
          if (ex.lift) {
              const z = MOTION.liftH(ex.lift * 1.4, ex.u) * MOTION.ease(q);   /* v18 rules 3 and 7: the one easing, a bounded speed */
              b[4] += z;
              b[5] += z;
              op = 1 - cl((q - 0.2) / 0.8);
          }
          else if (ex.slide) {
              const e = eIn(q);
              b[0] += ex.slide[0] * e;
              b[1] += ex.slide[0] * e;
              b[2] += ex.slide[1] * e;
              b[3] += ex.slide[1] * e;
              op = 1 - cl((q - 0.35) / 0.65);
          }
          else if (ex.into) {
              b = lerpB(p.b, ex.into, MOTION.ease(q));
              op = RENO && ex.keep ? 1 : 1 - cl((q - 0.75) / 0.25);   // RENO v5
          }
          res.push(withAx(p, b, MAT[p.m], op));
      }
      for (const p of sp.pieces) {
          const i = p.in ?? { from: p.id, d: ID.d, u: ID.u };
          const src = i.from !== undefined ? prev.map[i.from] : undefined;
          const q = prog(tl, i.d ?? ID.d, i.u ?? ID.u);
          let b = [...p.b], op = 1, mat = MAT[p.m];
          if (src) {
              const e = MOTION.ease(q);
              b = lerpB(src.b, p.b, e);
              mat = src.m === p.m ? MAT[p.m] : matMix(src.m, p.m, e);
          }
          else if (i.drop) {
              if (q <= 0)
                  continue;
              const z = i.drop * (1 - MOTION.ease(q));   /* v18 rule 4: no bounce (the rows have no drops left: rule 7) */
              b[4] += z;
              b[5] += z;
              op = cl(q / 0.22);
          }
          else if (i.slide) {
              if (q <= 0)
                  continue;
              const e = 1 - MOTION.ease(q);
              b[0] += i.slide[0] * e;
              b[1] += i.slide[0] * e;
              b[2] += i.slide[1] * e;
              b[3] += i.slide[1] * e;
              op = cl(q / 0.3);
          }
          else if (i.grow) {
              if (q <= 0)
                  continue;
              b = lerpB(i.grow, p.b, MOTION.ease(q));   /* v18 rules 4 and 7: no overshoot */
          }
          res.push(withAx(p, b, mat, op));
      }
      return RENO ? (CFG.reno as EngineReno).extra(res, k, tl, MAT, withAx, (CFG.reno as EngineReno).flat) : res;   // RENO v6
  }
  /* ---------- the turntable: each turn eases from wherever the model is to the next stop, then drifts on the same way ---------- */
  /** The turntable angle at t. `stops` is the data row (a test may pass another to prove the lock both ways). */
  function thetaAt_landed(t: number, stops = BUILD_STOPS) {
      if (t < O.start)
          return BUILD_THETA_CITY;
      const { T_FOLD } = marks();
      let from = BUILD_THETA_CITY;
      for (let i = 0; i < NOPT; i++) {
          const s0 = O.start + i * O.each, s1 = i < NOPT - 1 ? s0 + O.each : Infinity, th = ix(stops, i, from), dir = th >= from ? 1 : -1;
          const f0 = from;
          const at = (x: Dyn) => f0 + (th - f0) * eInOut(prog(x, s0 + O.turnDelay, O.turn)) + dir * O.drift * Math.max(0, Math.min(x, T_FOLD + O.driftTail) - s0) / 1000;
          if (t < s1)
              return at(t);
          from = at(s1);
      }
      return from;
  }
  const PHONE_VIEW = engineCopy('PHONE_VIEW');
  const GL = 0.35 + BUILD_TIMING.lift.height;
  function optFrame(n: Dyn, theta: number) {
      setTheta(theta);
      const acc = BUILD_ACCESSORY_OPTIONS.includes(n);
      const ps: Dyn[] = [];
      if (!acc) {
          for (const x of [0, LW])
              for (const y of [-2, LD + LANE])
                  for (const z of [0, 10])
                      ps.push([x, y, z + GL]);
      }
      else
          for (const p of specAt(n).pieces)
              for (const x of [p.b[0], p.b[1]])
                  for (const y of [p.b[2] - 2, p.b[3] + 2])
                      for (const z of [0, p.b[5]])
                          ps.push([x, y, z + GL]);
      const q = ps.map((v) => { const r = R(v[0], v[1], v[2]); return S(r[0], r[1], r[2]); });
      const xs = q.map((v) => v[0]), ys = q.map((v) => v[1]);
      const C = BUILD_CAMERA;
      return { cx: (Math.max(...xs) + Math.min(...xs)) / 2, cy: (Math.max(...ys) + Math.min(...ys)) / 2, bw: Math.max(...xs) - Math.min(...xs), bh: Math.max(...ys) - Math.min(...ys),
          cap: acc ? C.accessoryCap : C.houseCap, fy: acc ? C.accessoryFy : 0 };
  }
  /** The scale that fits a frame into the view (DEMO:716). */
  function fitScale(fr: Dyn, view = PHONE_VIEW) {
      const C = BUILD_CAMERA;
      return fr.cap * Math.min(C.opts.s, (view.W / view.K - C.sideGutter) / fr.bw, (view.H * C.heightShare / view.K) / fr.bh, (view.W / view.K - C.discGutter) / (2 * C.turntableRadius * Math.SQRT2 * C30));
  }
  /** Each option's frame, measured once at its stop angle (B-1 item 8: the scale eases one way per turn, so option 6 zooms out like the others). */
  const FRAMES = BUILD_OPTION_KEYS.map((_, i) => optFrame(i + 1, ix(BUILD_STOPS, i, BUILD_THETA_CITY)));
  const frameOf = (k: number) => ix(FRAMES, k - 1, ix(FRAMES, 0, { cx: 0, cy: 0, bw: 1, bh: 1, cap: 1, fy: 0 }));
  /** The camera at t: scale s, the target's place fy (share of the view height) and the target ts in projected units. */
  function camAt(t: number, view = PHONE_VIEW) {
      const A = BUILD_TIMING.approach, C = BUILD_CAMERA;
      const x = 0.06 + 0.94 * cl(t / A.end), e = (eSine(x) - eSine(0.06)) / (1 - eSine(0.06)), u = e + (A.slowAtStreet / (2 * Math.PI)) * Math.sin(2 * Math.PI * e);
      const s0 = C.city.s, s2 = C.lot.s;
      let s = Math.exp(lerp(Math.log(s0), Math.log(s2), u));
      const w = (1 / s0 - 1 / s) / (1 / s0 - 1 / s2);
      const T = [lerp(CFG.corner ? C.city.T[0] - __CITYX : C.city.T[0], C.lot.T[0], w), lerp(C.city.T[1], C.lot.T[1], w), lerp(C.city.T[2], C.lot.T[2], w) + 0.15 * BUILD_TIMING.lift.height * eOut(prog(t, BUILD_TIMING.lift.start, BUILD_TIMING.lift.dur))];
      const r = eInOut(prog(t, BUILD_TIMING.reframe.start, BUILD_TIMING.reframe.dur));
      let fy = lerp(C.fy.start, C.fy.card, r);
      const o = eInOut(prog(t, O.start - O.reframeLead, O.reframeDur));
      fy = lerp(fy, C.fy.options, o);
      setTheta(thetaAt(t));
      const tp0 = R(T[0], T[1], T[2]);
      let ts = S(tp0[0], tp0[1], tp0[2]);
      if (o > 0) {
          const k = Math.max(1, optionAt(t));
          const b = frameOf(k);
          const a = k > 1 ? frameOf(k - 1) : b;
          const m = k > 1 ? eInOut(prog(t, turnStart(k), O.frameDur)) : 1;
          const sA = fitScale(a, view), sB = fitScale(b, view);
          const sFit = sA + (sB - sA) * m; // one eased scale per turn: from the last option's fitted scale to this one's
          fy += lerp(a.fy, b.fy, m) * o;
          s = lerp(s, sFit, o);
          ts = [lerp(ts[0], lerp(a.cx, b.cx, m), o), lerp(ts[1], lerp(a.cy, b.cy, m), o)];
      }
      return { s, fy, ts };
  }
  /* ---------- the counter's roll (RR-0580) ---------- */
  /**
   * The counter under option `turn` at story time t: with no target it rises slowly and never rests; with a target it climbs, then eases to the
   * target from peakShare of the build, up or back down if it has passed it, and lands exactly on it as the turn's last piece lands. Whole sq ft.
   * Illustrative motion only: it never rests on a number of its own; the resting frame draws the server's text (Phase B, open question 2).
   */
  function rollerAt(t: number, turn: Dyn, target: Dyn) {
      const tl = Math.max(0, t - turnStart(turn));
      const free = (x: Dyn) => Math.floor((BUILD_ROLLER.risePerSec * x) / 1000);
      if (target === null)
          return free(tl);
      const L = landAt(turn), P = L * BUILD_ROLLER.peakShare;
      if (tl >= L)
          return target;
      if (tl <= P)
          return free(tl);
      const vP = free(P);
      return Math.round(vP + (target - vP) * eInOut(prog(tl, P, L - P)));
  }
  /** The model on its plinth at angle theta: turntable, plinth, lot tint, neighbours, trees and the pieces, painter-sorted (sampleScene.ts modelSVG). */
  /* TUNER ADDITION (not from the mock or any engine; no engine draws a corner lot): the corner-lot sketch. The east neighbour (house, roof,
     rear garage) and the two trees standing where the side street runs are left out; a side street strip is drawn in the plinth's own street
     strip style (the front strip's colour, its 2.2 m set-back from the lot line and its 3.8 m width). */
  let __CORNER = false;
  let __CITYX = 0;   /* corner (VC, CORN v12, RR-1054 (2)): the city shift of the corner lot (CORNER_CITY.x0), so the zoom pans onto it */
  /* TUNER ADDITION, RR-0796 (3) as corrected by RR-0798: on a corner lot the side street runs grey from the east lot line (x 7.6) 6.0 m out
     (the mock's lane width LANE) to the card's east edge (x 13.6). The second neighbour house stands on the interior side, on the next lot west
     of the mock's west neighbour (lot x -15.2 to -7.6; the glue moves the mock's east house there, 22.8 m west, with its rear garage and its
     two trees); the card reaches 0.1 m past that house (x -14.4), as the mock's card does past its houses. */
  const __SIDE = ENGINE_NUMBERS.CORNER.SIDE, __WEST_SHIFT = ENGINE_NUMBERS.CORNER.WEST_SHIFT;
  const __PLINTH_CORNER = [-14.4, LW + __SIDE, BUILD_PLINTH[2], BUILD_PLINTH[3]];
  const __TREES_CORNER = BUILD_TREES.map((t) => (t[0] > LW ? [r4c(t[0] + __WEST_SHIFT), t[1], t[2]] : t));
  function r4c(x: Dyn) { return Math.round(x * 10000) / 10000; }
  const __DISCX = () => (CFG.corner && __CORNER ? (__PLINTH_CORNER[0] + __PLINTH_CORNER[1]) / 2 : PIV[0]);   /* corner (VC v12, RR-1054 (2)): the plate under the card centre on a corner lot */
  const __discC = () => { const r = R(__DISCX(), PIV[1], 0); return [r[0], r[1]]; };
  /* TUNER ADDITION, RR-0796 (1): the rear lane strip is drawn only when __LANE is on (the glue turns it on for Option 6 only); off, the card's own
     top shows through, which reads as no lane. RR-0796 (2): __NBS, when set by the glue, is the neighbour list to draw (sized houses). */
  let __LANE = true, __NBS: Dyn = null;
  /* TUNER ADDITION, RR-0836: two overlay callbacks for the renovation scenarios, both null (off) unless the glue sets them for one picture:
     __UNDER(g) is drawn after the plinth and lot tint, before the shadows and blocks (the basement, seen through the ground, as the report
     draft draws it); __OVER(g) is drawn after the blocks (the gut job's outline and floor plates). */
  let __UNDER: Dyn = null, __OVER: Dyn = null;
  /* TUNER ADDITION, RR-0838 (1)(2): __UNDER is drawn INSIDE the ground: after the ground block's faces, then the ground's own top face is laid
     back over it at __VEIL opacity (the basement shows through the ground, below it, never standing on it), then the strips, lot tint and lot line.
     RR-0838 (3): __GRP, when set, draws the pieces marked grp (the gut job's house) as ONE entry of the depth sort, its envelope box env, with
     __GRP.svg(g) (the outline lines or the plate outlines) drawn inside that entry, so a neighbour, tree or building in front hides them. */
  let __GRP: Dyn = null;
  const __VEIL = ENGINE_NUMBERS.CORNER.VEIL;
  function modelSVG(theta: number, st: Dyn, pieces: Dyn, iso = false) {
      setTheta(theta);
      const g = st.g, out: Dyn[] = [], M = iso ? ISO_MAT : MAT;
      if (st.disc > 0.001) {
          const Rr = BUILD_CAMERA.turntableRadius, __dc = (CFG.corner ? __discC() : null) as number[], c0 = CFG.corner ? S(__dc[0], __dc[1], Math.max(0, st.dz - 0.9)) : S(0, 0, Math.max(0, st.dz - 0.9)), c1 = CFG.corner ? S(__dc[0], __dc[1], st.dz) : S(0, 0, st.dz), cs0 = CFG.corner ? S(__dc[0] + st.dz * SV[0], __dc[1] + st.dz * SV[1], 0) : S(st.dz * SV[0], st.dz * SV[1], 0), rx = Rr * Math.SQRT2 * C30, ry = Rr * Math.SQRT2 * 0.5 * TILT.ky;   // corner: VC; v14: the plate opens with the tilt (TILT.ky is exactly 1 at today's tilt)
          out.push(`<g opacity="${f1(st.disc)}"><ellipse cx="${f1(cs0[0] + 3)}" cy="${f1(cs0[1] + 2)}" rx="${f1(rx * 1.04)}" ry="${f1(ry * 1.06)}" fill="rgb(96,78,50)" fill-opacity="${f1(0.17 - st.dz * 0.012)}" filter="url(#softer)"/>`
              + `<path d="M${f1(c0[0] - rx)} ${f1(c1[1])}V${f1(c0[1])}A${f1(rx)} ${f1(ry)} 0 0 0 ${f1(c0[0] + rx)} ${f1(c0[1])}V${f1(c1[1])}Z" fill="#dcd8d0"/>`
              + `<ellipse cx="${f1(c1[0])}" cy="${f1(c1[1])}" rx="${f1(rx)}" ry="${f1(ry)}" fill="#efede8" stroke="rgba(110,92,64,.18)" stroke-width=".6"/>`
   + `<path d="M${[-30, -24, -18].map((a) => R((CFG.corner ? __DISCX() : PIV[0]) + 18.5 * Math.cos(a * D2R), PIV[1] + 18.5 * Math.sin(a * D2R), st.dz)).map(pt).join('L')}" fill="none" stroke="#b9ae9b" stroke-width="1.6" stroke-linecap="round"/></g>`);
      }
      if (st.plinth > 0.001) {
          const [p0, p1, p2, p3] = __CORNER ? __PLINTH_CORNER : BUILD_PLINTH;   // TUNER ADDITION, RR-0796 (3), RR-0798: the corner card reaches west over the second neighbour's lot and east to the side street's edge
          const pf = faces(boxS([p0, p1, p2, p3, st.dz, g]), M.slab).out;
          const strip = iso ? '#ece6da' : '#efede8';
          out.push(`<g opacity="${f1(st.plinth)}">${pf.map((f) => `<path d="${f.d}" fill="${f.col}"/>`).join('')}`
              + (__UNDER ? __UNDER(g) + `<path d="${flatD(p0, p1, p2, p3, g)}" fill="${pf[0].col}" fill-opacity="${__VEIL}"/>` : '')   // TUNER ADDITION, RR-0838 (1)(2) (off unless set)
              + (__LANE ? `<path d="${flatD(p0, p1, LD, LD + LANE, g)}" fill="${strip}"/>` : '') + `<path d="${flatD(p0, p1, -6, -2.2, g)}" fill="${strip}"/>`   // TUNER ADDITION, RR-0796 (1): the rear lane only when __LANE
              + (__CORNER ? `<path d="${flatD(LW, LW + __SIDE, -6, LD + LANE, g)}" fill="${strip}"/>` : '') + `</g>`);   // TUNER ADDITION, RR-0796 (3): the side street, grey from the lot line
      }
      if (st.lot > 0.001)
          out.push(`<path d="${flatD(0, LW, 0, LD, g + 0.01)}" fill="#f59e0b" fill-opacity="${f1((iso ? 0.2 : 0.24) * st.lot * (st.fill ?? 1))}" stroke="${iso ? '#d98a00' : '#e08a00'}" stroke-opacity="${f1(st.lot)}" stroke-width="${iso ? 1.3 : 1.5}"/>`);
      const drawn: Dyn[] = [];
      let sh = '';
      const nOp = st.ctx ?? 0.62;
      const draw = (sol: Dyn, mat: Dyn, op: Dyn, fp: Dyn, sk?: Dyn) => {
          const F = faces(sol, sk && sk.mat ? sk.mat : mat), d = shadowD(sol.p, g);   /* v25: a skinned piece shades from its own pair */
          if (sk && sk.detail && sk.detail.k === 'ends') { const em = sk.detail.mat ? sk.detail.mat.map(__hex3) : ((__SKINS as Dyn)[sk.detail.of] && (__SKINS as Dyn)[sk.detail.of].mat) || M[sk.detail.m || 'neu'],   /* v27 (I): a gable end in its own finish (the sheets' shingle siding) */ F2 = faces(sol, em); F.out = F.out.map((f, i) => (f.vert && F2.out[i] ? F2.out[i] : f)); }   /* v26 (B): the roof's upright ends in the finish of the wall they close */
          if (op >= 0.999)
              sh += d;
          drawn.push({ key: F.key, z: F.z, fp, sb: __sbox(sol.p), zt: Math.max(...sol.p.map((q: Dyn) => q[2])), svg: (op < 0.999 ? `<g opacity="${f1(op)}">` : '') + F.out.map((f) => `<path d="${f.d}" fill="${f.col}"/>`).join('') + (sk && sk.brick ? __brickSVG(F.out, sk.brick) : '') + (sk && sk.seam ? __seamSVG(F.out, sk.seam) : '') + (sk && sk.detail ? __detailSVG(F.out, sk.detail) : '') + (sk && sk.stone ? __stoneSVG(F.out, sk.stone) : '') + (sk && sk.shingle ? __shingleSVG(F.out, sk.shingle, sk.detail && sk.detail.sh) : '') + (op < 0.999 ? '</g>' : '') });
      };
      for (const n of (__NBS || BUILD_NEIGHBOURS)) {   // TUNER ADDITION, RR-0796 (2)(3): the glue's sized neighbour list when set
          const b = [n.b[0], n.b[1], n.b[2], n.b[3], n.b[4] + g, n.b[5] + g];
          draw(solidOf(n.k, b, n.ax), M[n.m], nOp, b); drawn[drawn.length - 1].nb = 1; drawn[drawn.length - 1].id = n.id;
      }
      for (const p of pieces) {
          const b = [p.b[0], p.b[1], p.b[2], p.b[3], p.b[4] + g, p.b[5] + g];
          draw(solidOf(p.k, b, p.ax), p.mat, p.op, b, __SKINS ? __SKINS[p.id] : undefined); drawn[drawn.length - 1].pc = 1; drawn[drawn.length - 1].id = p.id;
          if (p.grp) drawn[drawn.length - 1].grp = 1;   // TUNER ADDITION, RR-0838 (3)
      }
      if (__GRP) {   // TUNER ADDITION, RR-0838 (3) (off unless set): the marked pieces become one entry, sorted by the house's envelope box
          const mem = drawn.filter((d) => d.grp), e = __GRP.env, eb = [e[0], e[1], e[2], e[3], e[4] + g, e[5] + g], es = boxS(eb), EF = faces(es, M.ctx), sb = __sbox(es.p);
          for (const d of mem) { sb[0] = Math.min(sb[0], d.sb[0]); sb[1] = Math.max(sb[1], d.sb[1]); sb[2] = Math.min(sb[2], d.sb[2]); sb[3] = Math.max(sb[3], d.sb[3]); drawn.splice(drawn.indexOf(d), 1); }
          drawn.push({ key: EF.key, z: EF.z, fp: eb, sb, zt: eb[5], svg: mem.map((d) => d.svg).join('') + __GRP.svg(g), pc: 1, id: 'house' });
      }
      for (const [x, y, r] of (__CORNER ? __TREES_CORNER : BUILD_TREES)) {   // TUNER ADDITION: corner leaves out the trees on the side street
          const cz = g + 1.1 + r, c = R(x, y, cz), s = S(c[0], c[1], c[2]), b0 = S(c[0], c[1], g);
          sh += sphereShadow(x, y, cz, r, g);
          drawn.push({ key: c[0] + c[1], z: g, fp: [x - r, x + r, y - r, y + r], sb: [s[0] - r, s[0] + r, s[1] - r, Math.max(b0[1], s[1] + r)]   /* v14: from above the trunk foot is under the crown centre, so the crown's own bottom bounds it (at today's tilt b0[1] is always the larger) */, zt: cz + r, svg: `<g><path d="M${f1(b0[0])} ${f1(b0[1])}V${f1(s[1] + r * 0.6)}" stroke="#c9bfad" stroke-width="1.2"/><circle cx="${f1(s[0])}" cy="${f1(s[1])}" r="${r}" fill="${iso ? '#dfe3d2' : '#e6e3d6'}" stroke="rgba(110,92,64,.14)" stroke-width=".5"/></g>` });
      }
      const fp = (d: Dyn, i: Dyn) => ix(d.fp, i, 0);
      const over = (a: Dyn, b: Dyn) => fp(a, 0) < fp(b, 1) - 0.05 && fp(b, 0) < fp(a, 1) - 0.05 && fp(a, 2) < fp(b, 3) - 0.05 && fp(b, 2) < fp(a, 3) - 0.05;
      __fadeFront(drawn, st.nfade || 0); const __c0 = __CYC; __depthSort(drawn); __ORDER = drawn.map((d) => d.id || ("tree" + d.fp[0].toFixed(1) + "," + d.fp[2].toFixed(1))); __SBS = drawn.map((d) => d.sb); __LASTCYC = __CYC > __c0;
      out.push(`<g fill="rgb(96,78,50)"${iso ? '' : ' filter="url(#soft)"'}><path d="${sh}" fill-opacity=".15"/></g>`);
      out.push(`<g stroke="rgba(104,86,58,.26)" stroke-width=".7" stroke-linejoin="round">${drawn.map((d) => d.svg).join('')}</g>`);
      if (__OVER) out.push(__OVER(g));   // TUNER ADDITION, RR-0836 (off unless set)
      return out.join('');
  }
  /** The shared frame of the option pictures (sampleScene.ts ISO_VB). */
  const ISO_VB = [-32.91, -20.86, 74.36, 45.36];
  /** Option n's cover picture (1-based): an svg string in the shared frame, at the option's picture angle. */
  function thumbSVG(n: Dyn) {
      const pcs = specAt(n).pieces.map((p: Dyn) => withAx(p, [...p.b], ISO_MAT[p.m], 1));
      const body = modelSVG(ix(BUILD_THUMB_ANGLES, n - 1, BUILD_THETA_CITY), { g: 0.6, dz: 0, disc: 0, plinth: 1, lot: 1, ctx: 0.72 }, pcs, true);
      return `<svg viewBox="${ISO_VB.join(' ')}" preserveAspectRatio="xMidYMid meet">${body}</svg>`;
  }


  let __CYC = 0;
  function __sbox(pts: Dyn) { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const q of pts) { const r = R(q[0], q[1], q[2]), s = S(r[0], r[1], r[2]);
    if (s[0] < x0) x0 = s[0]; if (s[0] > x1) x1 = s[0]; if (s[1] < y0) y0 = s[1]; if (s[1] > y1) y1 = s[1]; } return [x0, x1, y0, y1]; }
  function __before(a: Dyn, b: Dyn) {
    const E = 0.05, A = a.fp, B = b.fp;
    const ox = A[0] < B[1] - E && B[0] < A[1] - E, oy = A[2] < B[3] - E && B[2] < A[3] - E;
    if (ox && oy) { if (a.zt <= b.z + E) return true; if (b.zt <= a.z + E) return false; return null; }
    // depth in plan: R then S give depth = a + b = dx (cs + sn) + dy (cs - sn); the larger is nearer the viewer
    if (!ox) { const bx = B[0] >= A[1] - E ? 1 : -1; return bx * (cs + sn) > 0; }
    const by = B[2] >= A[3] - E ? 1 : -1; return by * (cs - sn) > 0;
  }
  /* N1: a neighbour that stands in front of any build piece (overlaps it on screen and is on the viewer's side) fades by f (0..1) to 0.35 */
  let __FADED = 0;
  function __fadeFront(list: Dyn, f: Dyn) {
    if (f <= 0.001) return;
    const ov = (a: Dyn, b: Dyn) => a.sb[0] < b.sb[1] && b.sb[0] < a.sb[1] && a.sb[2] < b.sb[3] && b.sb[2] < a.sb[3];
    for (const nb of list) { if (!nb.nb) continue;
      if (list.some((p: Dyn) => p.pc && ov(p, nb) && __before(p, nb) === true)) { nb.svg = '<g opacity="' + (1 - 0.65 * f).toFixed(3) + '">' + nb.svg + '</g>'; __FADED++; } }
  }
  function __depthSort(list: Dyn) {
    const n = list.length, adj = list.map(() => []), indeg = new Array(n).fill(0);
    const ov = (a: Dyn, b: Dyn) => a.sb[0] < b.sb[1] && b.sb[0] < a.sb[1] && a.sb[2] < b.sb[3] && b.sb[2] < a.sb[3];
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const a = list[i], b = list[j]; if (!ov(a, b)) continue;
      const r = __before(a, b), ab = r === null ? (a.key - b.key || a.z - b.z) <= 0 : r;
      if (ab) { adj[i].push(j); indeg[j]++; } else { adj[j].push(i); indeg[i]++; } }
    const done = new Array(n).fill(false), out: Dyn[] = [];
    for (let c = 0; c < n; c++) {
      let pick = -1;
      for (let i = 0; i < n; i++) if (!done[i] && indeg[i] === 0 && (pick < 0 || list[i].key < list[pick].key)) pick = i;
      if (pick < 0) { __CYC++; for (let i = 0; i < n; i++) if (!done[i] && (pick < 0 || list[i].key < list[pick].key)) pick = i; }
      done[pick] = true; out.push(list[pick]); for (const j of adj[pick]) indeg[j]--;
    }
    list.length = 0; for (const d of out) list.push(d);
  }


  /* C4: his resting angles (RR-0726), degrees as mock 3's read-out showed them (thetaAt; setTheta). Option 8: 100, or -100 by the control. */
  const BUILD_CAMERA_V4 = engineCopy('BUILD_CAMERA_V4');
  if (RENO) { BUILD_CAMERA_V4.stops = RENO.stops; BUILD_CAMERA_V4.scales = RENO.scales; }   // RENO
  let __O8 = 100, __PIN = 'options', __MOVE = 'hold', __SC: Dyn = null, __HOLD = 400;
  const setHold = (v: Dyn) => { __HOLD = v; };
  const holdNow = () => __HOLD;
  const setOpt8 = (v: Dyn) => { __O8 = v; };
  const setPinFrom = (v: Dyn) => { __PIN = v; };
  const setMoveLen = (v: Dyn) => { __MOVE = v; };
  const setScales = (a: Dyn) => { __SC = a ? a.slice() : null; };
  const scalesNow = () => (__SC || BUILD_CAMERA_V4.scales);
  const stopsNow = () => BUILD_CAMERA_V4.stops.map((v, i) => (i === 7 ? __O8 : v));
  /* PRIM (page scope): smooth */
  const thOf = (k: number) => (k <= 0 ? BUILD_THETA_CITY : stopsNow()[k - 1]);
  /* the move of option k: from its turn start, for its build (to the last block's landing) or for its whole slot */
  const slotLen = RENO ? (k: number) => RENO.slot(k) : (k: number) => (k < NOPT ? O.each : marks().T_FOLD - turnStart(k));   // RENO
  const moveLen = RENO ? (k: number) => RENO.move(k) : (k: number) => slotLen(k) - __HOLD;   // RENO: the camera move of each slot
  function moveAt(t: number) {
    const k = Math.max(1, optionAt(Math.max(t, O.start)));
    return { k, p: t < O.start ? 0 : prog(t - turnStart(k), 0, moveLen(k)) };
  }
  function thetaAt(t: number) {
    if (t < O.start) return BUILD_THETA_CITY;
    const { k, p } = moveAt(t);
    return RENO ? thOf(k - 1) + (thOf(k) - thOf(k - 1)) * smooth(p) + (CFG.reno as EngineReno).spin(k, t - turnStart(k)) : thOf(k - 1) + (thOf(k) - thOf(k - 1)) * smooth(p);   // RENO v6
  }
  /* the disc's top: the plate rises with the lift (render: st.dz = max(0, lift - 0.6)) */
  const dzAt = (t: number) => Math.max(0, BUILD_TIMING.lift.height * eOut(prog(t, BUILD_TIMING.lift.start, BUILD_TIMING.lift.dur)) - 0.6);
  /* the plate centre in projected units: R(PIV) = (0, 0, dz), so S = (0, -dz) at every angle */
  const plateC = (t: number) => [0, -dzAt(t)];
  /* the landed approach and lot framing (buildScene.ts camAt before the options blend), unchanged */
  function camPre(t: number) {
    const A = BUILD_TIMING.approach, C = BUILD_CAMERA;
    const x = 0.06 + 0.94 * cl(t / A.end), e = (eSine(x) - eSine(0.06)) / (1 - eSine(0.06)), u = e + (A.slowAtStreet / (2 * Math.PI)) * Math.sin(2 * Math.PI * e);
    const s0 = C.city.s, s2 = C.lot.s, s = Math.exp(lerp(Math.log(s0), Math.log(s2), u)), w = (1 / s0 - 1 / s) / (1 / s0 - 1 / s2);
    const T = [lerp(CFG.corner ? C.city.T[0] - __CITYX : C.city.T[0], C.lot.T[0], w), lerp(C.city.T[1], C.lot.T[1], w), lerp(C.city.T[2], C.lot.T[2], w) + 0.15 * BUILD_TIMING.lift.height * eOut(prog(t, BUILD_TIMING.lift.start, BUILD_TIMING.lift.dur))];
    const fy = lerp(C.fy.start, C.fy.card, eInOut(prog(t, BUILD_TIMING.reframe.start, BUILD_TIMING.reframe.dur)));
    setTheta(thetaAt(t)); const tp = R(T[0], T[1], T[2]);
    return { s, fy, ts: S(tp[0], tp[1], tp[2]) };
  }
  /* the scale: the landed approach to the lot framing (lot.s), held, then one eased change per option to that option's resting scale */
  function scaleAt(t: number) {
    if (t < O.start) return camPre(t).s;
    const { k, p } = moveAt(t), sc = scalesNow();
    const a = k === 1 ? BUILD_CAMERA.lot.s : sc[k - 2], b = sc[k - 1];
    return Math.exp(lerp(Math.log(a), Math.log(b), smooth(p)));
  }
  /* view: W, K and Hn (the stage's live height; it grows at the fold, the top edge stays, so the pin is held in points from the top) */
  function camAt4(t: number, view: { W: number; H: number; K: number; Hn?: number } = { W: PHONE_VIEW.W, H: 424, K: 1 }) {
    const Hn = view.Hn || view.H, py = BUILD_CAMERA_V4.pinY * 424;
    let s = scaleAt(t), pc = plateC(t); if (RENO) { const m = (CFG.reno as EngineReno).cammod(t, optionAt, turnStart, thetaAt); if (m) { s *= m.z; const A = [m.Q[0] + (m.P[0] - m.Q[0]) * m.w, m.Q[1] + (m.P[1] - m.Q[1]) * m.w]; pc = [m.Q[0] - (A[0] - pc[0]) / m.z, m.Q[1] - (A[1] - pc[1]) / m.z]; } }   // RENO v5; v6
    let w;
    if (__PIN === 'whole') w = eInOut(prog(t, BUILD_CAMERA_V4.pinBlend[0], BUILD_CAMERA_V4.pinBlend[1]));
    else w = eInOut(prog(t, O.start - O.reframeLead, O.reframeDur));   // alternative: the landed lift and by-law-card framing kept before the options
    if (w >= 1) return { s, fy: py / Hn, ts: pc, py };
    const pre = camPre(t), preY = pre.fy * Hn;
    const y = lerp(preY, py, w);
    return { s, fy: y / Hn, ts: [lerp(pre.ts[0], pc[0], w), lerp(pre.ts[1], pc[1], w)], py: y };
  }
  /* the lot (x 0..LW, y 0..LD, z 0..11 above the plinth) relative to the plate centre, projected, at angle th: for the scale choice and the check */
  const LOTBOX: Dyn[] = []; for (const x of [0, LW]) for (const y of [0, LD]) for (const z of [0, 11]) LOTBOX.push([x, y, z + GL]);
  function lotRel(th: number, dz: number) { setTheta(th); const q = LOTBOX.map((v) => { const r = R(v[0], v[1], v[2]); return S(r[0], r[1], r[2]); });
    const xs = q.map((v) => v[0]), ys = q.map((v) => v[1] + dz); return { left: -Math.min(...xs), right: Math.max(...xs), up: -Math.min(...ys), down: Math.max(...ys) }; }
  /* the pieces of option k that arrive or move in it (every piece with an in motion), projected relative to the plate centre */
  function newRel(k: number, th: number, dz: number) { setTheta(th); const ps: Dyn[] = []; for (const p of specAt(k).pieces) if (p.in) { for (const x of [p.b[0], p.b[1]]) for (const y of [p.b[2], p.b[3]]) for (const z of [p.b[4], p.b[5]]) ps.push([x, y, z + GL]); }
    if (!ps.length) return null; const q = ps.map((v) => { const r = R(v[0], v[1], v[2]); return S(r[0], r[1], r[2]); });
    const xs = q.map((v) => v[0]), ys = q.map((v) => v[1] + dz); return { left: -Math.min(...xs), right: Math.max(...xs), up: -Math.min(...ys), down: Math.max(...ys) }; }

  // TUNER ADDITION: setCorner switches the corner-lot sketch
  return { optionAt, turnStart, marks, reno: RENO, ostart: O.start, setCityX: (x: Dyn) => { __CITYX = +x || 0; }, discX: () => __DISCX(), plinth: () => (__CORNER ? __PLINTH_CORNER : BUILD_PLINTH), PIV, cityLayer,
    scope: () => ({ BUILD_CITY, setTheta, BUILD_THETA_CITY, flatD, faces, boxS, MAT, gableS, LW, LD, BW, BD, ST, LANE, BX0, MODEL_LOTS, R, S, sphereShadow, shadowD, BUILD_TIMING, BUILD_OPTION_KEYS }),
    thumbSVG, ISO_VB,   // task-563 C2 (MF-151; PLAN-563-v4 1.3): the cover picture and its frame, already in this closure, returned for the loader and the landing
    setOverlays: (u: Dyn, o: Dyn, gr: Dyn) => { __UNDER = u || null; __OVER = o || null; __GRP = gr || null; }, proj: (x: Dyn, y: Dyn, z: Dyn) => { const r = R(x, y, z); return S(r[0], r[1], r[2]); }, faces, boxS, MAT,   // TUNER ADDITION, RR-0836
    setCorner: (v: Dyn) => { __CORNER = !!v; }, setLane: (v: Dyn) => { __LANE = !!v; }, setNeighbours: (list: Dyn) => { __NBS = list; }, neighbourRows: BUILD_NEIGHBOURS, thetaAt, camAt: camAt4, piecesAt, landAt, modelSVG, setTheta, flatD, rollerAt, specAt, firstInAt: (k: number) => { let m = Infinity; for (const p of specAt(k).pieces) if (p.in) m = Math.min(m, p.in.d ?? 0); return m === Infinity ? 0 : m; }, setHold, holdNow, slotLen, setScales, scalesNow, stopsNow, lotRel, newRel, dzAt, plateC, moveLen, cyc: () => __CYC, faded: () => __FADED, BUILD_CAMERA_V4, getCamVariant: () => '', neighbours: BUILD_NEIGHBOURS, order: () => __ORDER, sbs: () => __SBS, lastCyc: () => __LASTCYC };
  })();
  return { MKENG, setTilt, tiltNow, ease, liftH, rowFix, growU, restsOn };
})();
/** The engine an instance of the factory returns (the mock's instance members). */
export type Engine = ReturnType<typeof ENGINE_PORT.MKENG>;
/** The one engine factory (the mock's MKENG): an instance with its options; no option draws as the default loader. */
export const makeEngine = (cfg?: EngineConfig): Engine => ENGINE_PORT.MKENG(cfg);
/** The page-wide camera tilt (degrees; null for today's tilt) and its read. */
export const setEngineTilt = ENGINE_PORT.setTilt;
export const engineTiltNow = ENGINE_PORT.tiltNow;
/** The motion functions this card ports (task-563's motion imports them; never a second copy). */
export const ease = ENGINE_PORT.ease;
export const liftH = ENGINE_PORT.liftH;
export const rowFix = ENGINE_PORT.rowFix;
export const growU = ENGINE_PORT.growU;
export const restsOn = ENGINE_PORT.restsOn;
// ENGINE CORE PORT END
// task-563 C2 (MF-151; PLAN-563-v4 sections 1.2 and 4.3; RR-1248 "The policy is one engine as we have done with Mock"): the one engine instance the
// phone loader (buildFrame.ts) and the web landing (sampleScene.ts) run, built at its first read and kept (task-537 turns it into a keyed getter);
// glowOf, the block's amber outline the mock draws in page code over the engine's own flatD (v34 :6088-6090), one copy for the phone and the web;
// MODEL_ROWS, the engine's row count (the existing house and the eight options), read without building an engine.
let LOADER: Engine | null = null;
/** The one shared engine instance (no options: the default loader). */
export const loaderEngine = (): Engine => (LOADER ??= makeEngine());
/** The block's amber outline at turntable angle th, opacity op (rounded to 2 places) and stroke width widthPt (the caller's units). */
export function glowOf(th: number, op: number, widthPt: number): string {
  const E = loaderEngine();
  E.setTheta(th);
  const { BX0, BW, BD } = E.scope();
  return `<path d="${E.flatD(BX0, BX0 + BW, 0, BD, 0.36)}" fill="none" stroke="#e08a00" stroke-opacity="${Math.round(op * 100) / 100}" stroke-width="${widthPt}"/>`;
}
/** The engine's model rows: the existing house at 0, then the animated options. */
export const MODEL_ROWS = ENGINE_NUMBERS.BUILD_SEQUENCES.length;
