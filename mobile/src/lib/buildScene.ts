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
} from '@/constants/buildAnimation';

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
