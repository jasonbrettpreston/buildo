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
import {
  BUILD_ACCESSORY_OPTIONS,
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
/** The story's marks for the eight options: the fold, the ready line and the end of the still hold (DEMO:306-308). */
export function marks(): { T_FOLD: number; T_READY: number; STORY_MS: number } {
  const T_FOLD = O.start + NOPT * O.each;
  const T_READY = T_FOLD + BUILD_TIMING.readyAfterFold;
  return { T_FOLD, T_READY, STORY_MS: T_READY + BUILD_TIMING.readyMove + BUILD_TIMING.hold };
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
  cityCache = `<g stroke="rgba(110,92,64,.12)" stroke-width=".5" stroke-linejoin="round">${parts.join('')}</g>`;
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

/* ---------- the turntable: each turn eases from wherever the model is to the next stop, then drifts on the same way ---------- */
/** The turntable angle at t. `stops` is the data row (a test may pass another to prove the lock both ways). */
export function thetaAt(t: number, stops: readonly number[] = BUILD_STOPS): number {
  if (t < O.start) return BUILD_THETA_CITY;
  const { T_FOLD } = marks();
  let from: number = BUILD_THETA_CITY;
  for (let i = 0; i < NOPT; i++) {
    const s0 = O.start + i * O.each, s1 = i < NOPT - 1 ? s0 + O.each : Infinity, th = ix(stops, i, from), dir = th >= from ? 1 : -1;
    const f0 = from;
    const at = (x: number): number => f0 + (th - f0) * eInOut(prog(x, s0 + O.turnDelay, O.turn)) + dir * O.drift * Math.max(0, Math.min(x, T_FOLD + O.driftTail) - s0) / 1000;
    if (t < s1) return at(t);
    from = at(s1);
  }
  return from;
}

/* ---------- the camera ---------- */
/** The phone's viewport for the stage, in points, and the drawing's base scale K. */
export type View = { W: number; H: number; K: number };
export const PHONE_VIEW: View = { W: 358, H: 440, K: 1 };
const GL = 0.35 + BUILD_TIMING.lift.height;
/** What the camera frames for option n at angle theta, in projected units: the lot for a house option, the pieces plus the house for an accessory. */
export type Frame = { cx: number; cy: number; bw: number; bh: number; cap: number; fy: number };
export function optFrame(n: number, theta: number): Frame {
  setTheta(theta);
  const acc = (BUILD_ACCESSORY_OPTIONS as readonly number[]).includes(n);
  const ps: P3[] = [];
  if (!acc) { for (const x of [0, LW]) for (const y of [-2, LD + LANE]) for (const z of [0, 10]) ps.push([x, y, z + GL]); }
  else for (const p of specAt(n).pieces) for (const x of [p.b[0], p.b[1]]) for (const y of [p.b[2] - 2, p.b[3] + 2]) for (const z of [0, p.b[5]]) ps.push([x, y, z + GL]);
  const q = ps.map((v) => { const r = R(v[0], v[1], v[2]); return S(r[0], r[1], r[2]); });
  const xs = q.map((v) => v[0]), ys = q.map((v) => v[1]);
  const C = BUILD_CAMERA;
  return { cx: (Math.max(...xs) + Math.min(...xs)) / 2, cy: (Math.max(...ys) + Math.min(...ys)) / 2, bw: Math.max(...xs) - Math.min(...xs), bh: Math.max(...ys) - Math.min(...ys),
    cap: acc ? C.accessoryCap : C.houseCap, fy: acc ? C.accessoryFy : 0 };
}
/** The scale that fits a frame into the view (DEMO:716). */
export function fitScale(fr: Frame, view: View = PHONE_VIEW): number {
  const C = BUILD_CAMERA;
  return fr.cap * Math.min(C.opts.s, (view.W / view.K - C.sideGutter) / fr.bw, (view.H * C.heightShare / view.K) / fr.bh, (view.W / view.K - C.discGutter) / (2 * C.turntableRadius * Math.SQRT2 * C30));
}
/** Each option's frame, measured once at its stop angle (B-1 item 8: the scale eases one way per turn, so option 6 zooms out like the others). */
const FRAMES: readonly Frame[] = BUILD_OPTION_KEYS.map((_, i) => optFrame(i + 1, ix(BUILD_STOPS, i, BUILD_THETA_CITY)));
const frameOf = (k: number): Frame => ix(FRAMES, k - 1, ix(FRAMES, 0, { cx: 0, cy: 0, bw: 1, bh: 1, cap: 1, fy: 0 }));

/** The camera at t: scale s, the target's place fy (share of the view height) and the target ts in projected units. */
export function camAt(t: number, view: View = PHONE_VIEW): { s: number; fy: number; ts: P2 } {
  const A = BUILD_TIMING.approach, C = BUILD_CAMERA;
  const x = 0.06 + 0.94 * cl(t / A.end), e = (eSine(x) - eSine(0.06)) / (1 - eSine(0.06)), u = e + (A.slowAtStreet / (2 * Math.PI)) * Math.sin(2 * Math.PI * e);
  const s0 = C.city.s, s2 = C.lot.s;
  let s = Math.exp(lerp(Math.log(s0), Math.log(s2), u));
  const w = (1 / s0 - 1 / s) / (1 / s0 - 1 / s2);
  const T: P3 = [lerp(C.city.T[0], C.lot.T[0], w), lerp(C.city.T[1], C.lot.T[1], w), lerp(C.city.T[2], C.lot.T[2], w) + 0.15 * BUILD_TIMING.lift.height * eOut(prog(t, BUILD_TIMING.lift.start, BUILD_TIMING.lift.dur))];
  const r = eInOut(prog(t, BUILD_TIMING.reframe.start, BUILD_TIMING.reframe.dur));
  let fy = lerp(C.fy.start, C.fy.card, r);
  const o = eInOut(prog(t, O.start - O.reframeLead, O.reframeDur));
  fy = lerp(fy, C.fy.options, o);
  setTheta(thetaAt(t));
  const tp0 = R(T[0], T[1], T[2]); let ts = S(tp0[0], tp0[1], tp0[2]);
  if (o > 0) {
    const k = Math.max(1, optionAt(t));
    const b = frameOf(k);
    const a = k > 1 ? frameOf(k - 1) : b;
    const m = k > 1 ? eInOut(prog(t, turnStart(k), O.frameDur)) : 1;
    const sA = fitScale(a, view), sB = fitScale(b, view);
    const sFit = sA + (sB - sA) * m;   // one eased scale per turn: from the last option's fitted scale to this one's
    fy += lerp(a.fy, b.fy, m) * o;
    s = lerp(s, sFit, o); ts = [lerp(ts[0], lerp(a.cx, b.cx, m), o), lerp(ts[1], lerp(a.cy, b.cy, m), o)];
  }
  return { s, fy, ts };
}

/* ---------- the counter's roll (RR-0580) ---------- */
/**
 * The counter under option `turn` at story time t: with no target it rises slowly and never rests; with a target it climbs, then eases to the
 * target from peakShare of the build, up or back down if it has passed it, and lands exactly on it as the turn's last piece lands. Whole sq ft.
 * Illustrative motion only: it never rests on a number of its own; the resting frame draws the server's text (Phase B, open question 2).
 */
export function rollerAt(t: number, turn: number, target: number | null): number {
  const tl = Math.max(0, t - turnStart(turn));
  const free = (x: number): number => Math.floor((BUILD_ROLLER.risePerSec * x) / 1000);
  if (target === null) return free(tl);
  const L = landAt(turn), P = L * BUILD_ROLLER.peakShare;
  if (tl >= L) return target;
  if (tl <= P) return free(tl);
  const vP = free(P);
  return Math.round(vP + (target - vP) * eInOut(prog(tl, P, L - P)));
}

/* ---------- the model layer ---------- */
type ModelState = { dz: number; g: number; disc: number; plinth: number; lot: number; ctx?: number };
/** The model on its plinth at angle theta: turntable, plinth, lot tint, neighbours, trees and the pieces, painter-sorted (sampleScene.ts modelSVG). */
export function modelSVG(theta: number, st: ModelState, pieces: readonly PieceAt[], iso = false): string {
  setTheta(theta);
  const g = st.g, out: string[] = [], M = iso ? ISO_MAT : MAT;
  if (st.disc > 0.001) {
    const Rr = BUILD_CAMERA.turntableRadius, c0 = S(0, 0, Math.max(0, st.dz - 0.9)), c1 = S(0, 0, st.dz), cs0 = S(st.dz * SV[0], st.dz * SV[1], 0), rx = Rr * Math.SQRT2 * C30, ry = Rr * Math.SQRT2 * 0.5;
    out.push(`<g opacity="${f1(st.disc)}"><ellipse cx="${f1(cs0[0] + 3)}" cy="${f1(cs0[1] + 2)}" rx="${f1(rx * 1.04)}" ry="${f1(ry * 1.06)}" fill="rgb(96,78,50)" fill-opacity="${f1(0.17 - st.dz * 0.012)}"/>`
      + `<path d="M${f1(c0[0] - rx)} ${f1(c1[1])}V${f1(c0[1])}A${f1(rx)} ${f1(ry)} 0 0 0 ${f1(c0[0] + rx)} ${f1(c0[1])}V${f1(c1[1])}Z" fill="#dcd8d0"/>`
      + `<ellipse cx="${f1(c1[0])}" cy="${f1(c1[1])}" rx="${f1(rx)}" ry="${f1(ry)}" fill="#efede8" stroke="rgba(110,92,64,.18)" stroke-width=".6"/></g>`);
  }
  if (st.plinth > 0.001) {
    const [p0, p1, p2, p3] = BUILD_PLINTH;
    const pf = faces(boxS([p0, p1, p2, p3, st.dz, g]), M.slab).out;
    const strip = iso ? '#ece6da' : '#efede8';
    out.push(`<g opacity="${f1(st.plinth)}">${pf.map((f) => `<path d="${f.d}" fill="${f.col}"/>`).join('')}`
      + `<path d="${flatD(p0, p1, LD, LD + LANE, g)}" fill="${strip}"/><path d="${flatD(p0, p1, -6, -2.2, g)}" fill="${strip}"/></g>`);
  }
  if (st.lot > 0.001) out.push(`<path d="${flatD(0, LW, 0, LD, g + 0.01)}" fill="#f59e0b" fill-opacity="${f1((iso ? 0.2 : 0.24) * st.lot)}" stroke="${iso ? '#d98a00' : '#e08a00'}" stroke-opacity="${f1(st.lot)}" stroke-width="${iso ? 1.3 : 1.5}"/>`);
  type Drawn = { key: number; z: number; fp: readonly number[]; svg: string };
  const drawn: Drawn[] = [];
  let sh = '';
  const nOp = st.ctx ?? 0.62;
  const draw = (sol: Solid, mat: Mat, op: number, fp: readonly number[]): void => {
    const F = faces(sol, mat), d = shadowD(sol.p, g);
    if (op >= 0.999) sh += d;
    drawn.push({ key: F.key, z: F.z, fp, svg: (op < 0.999 ? `<g opacity="${f1(op)}">` : '') + F.out.map((f) => `<path d="${f.d}" fill="${f.col}"/>`).join('') + (op < 0.999 ? '</g>' : '') });
  };
  for (const n of BUILD_NEIGHBOURS) { const b: B6 = [n.b[0], n.b[1], n.b[2], n.b[3], n.b[4] + g, n.b[5] + g]; draw(solidOf(n.k, b, n.ax), M[n.m], nOp, b); }
  for (const p of pieces) { const b: B6 = [p.b[0], p.b[1], p.b[2], p.b[3], p.b[4] + g, p.b[5] + g]; draw(solidOf(p.k, b, p.ax), p.mat, p.op, b); }
  for (const [x, y, r] of BUILD_TREES) {
    const cz = g + 1.1 + r, c = R(x, y, cz), s = S(c[0], c[1], c[2]), b0 = S(c[0], c[1], g);
    sh += sphereShadow(x, y, cz, r, g);
    drawn.push({ key: c[0] + c[1], z: g, fp: [x - r, x + r, y - r, y + r], svg: `<g><path d="M${f1(b0[0])} ${f1(b0[1])}V${f1(s[1] + r * 0.6)}" stroke="#c9bfad" stroke-width="1.2"/><circle cx="${f1(s[0])}" cy="${f1(s[1])}" r="${r}" fill="${iso ? '#dfe3d2' : '#e6e3d6'}" stroke="rgba(110,92,64,.14)" stroke-width=".5"/></g>` });
  }
  const fp = (d: Drawn, i: number): number => ix(d.fp, i, 0);
  const over = (a: Drawn, b: Drawn): boolean => fp(a, 0) < fp(b, 1) - 0.05 && fp(b, 0) < fp(a, 1) - 0.05 && fp(a, 2) < fp(b, 3) - 0.05 && fp(b, 2) < fp(a, 3) - 0.05;
  drawn.sort((a, b) => (over(a, b) && Math.abs(a.z - b.z) > 0.05 ? a.z - b.z : a.key - b.key || a.z - b.z));
  out.push(`<g fill="rgb(96,78,50)"><path d="${sh}" fill-opacity=".15"/></g>`);
  out.push(`<g stroke="rgba(104,86,58,.26)" stroke-width=".7" stroke-linejoin="round">${drawn.map((d) => d.svg).join('')}</g>`);
  return out.join('');
}

/** The shared frame of the option pictures (sampleScene.ts ISO_VB). */
const ISO_VB = [-32.91, -20.86, 74.36, 45.36] as const;
/** Option n's cover picture (1-based): an svg string in the shared frame, at the option's picture angle. */
export function thumbSVG(n: number): string {
  const pcs: PieceAt[] = specAt(n).pieces.map((p) => withAx(p, [...p.b] as B6, ISO_MAT[p.m], 1));
  const body = modelSVG(ix(BUILD_THUMB_ANGLES, n - 1, BUILD_THETA_CITY), { g: 0.6, dz: 0, disc: 0, plinth: 1, lot: 1, ctx: 0.72 }, pcs, true);
  return `<svg viewBox="${ISO_VB.join(' ')}" preserveAspectRatio="xMidYMid meet">${body}</svg>`;
}
