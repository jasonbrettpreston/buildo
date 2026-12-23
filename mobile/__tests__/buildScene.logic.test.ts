/** @jest-environment node */
// SPEC LINK: docs/specs/02-web-admin/128_surface_standard_policy.md §2.1 exception 4 (animation motion is client-side),
//            docs/specs/03-mobile/98_mobile_testing_protocol.md (pure logic tests under mobile/__tests__)
//
// task-481 A2 (MF-109; PLAN-481-v3 section 5 with folds F3, F5, F6 and launch note N5): the phone's loading animation engine and its data rows.
// S1 the eight options in the operator's order, both houseplexes (RR-0518 MD:2687, :2689; RR-0609 MD:3128); S2 the marks 34,600 / 35,850 / 38,770
// derived from the table; S3 the turn never reverses (RR-0667 item 4), proven both ways on a planted copy of the demo's stops (DEMO:334);
// S4 in each option's turn the camera scale moves one way, so option 6 zooms out, proven both ways on a planted demo frame (DEMO:713-718,
// the frame measured at the current angle); S5-S7 the counter's roll (RR-0580; a target present for the whole turn, F5); S8 the same t gives the
// same paths; S9 the engine types no number of the timing table; S10 the stops equal the current data rows (N5: a change after the operator's look
// at the mock updates the rows and S10 together).
// task-499 D (MF-114; PLAN-499-v4 section 6 D; the approved Mock 10, RR-0757): S3 re-pinned, the turn reaches each stop 3,050 ms into the option
// and holds (C7); the RR-0667 item 4 fall-only pin is retired by RR-0714 (3) ("we need more rotation of the plate both forward and backwards");
// S4 re-pinned and S4b, the plate's centre held on the stage (RR-0726); S9 the typed decimals as an explicit list; S10 the new stops and scales;
// S11 the first new block and the title times (L1); S13 no sort cycle (Z1); S14 the eight samples (R2); S15 no fade between options (RR-0732 2);
// S16 the lot tint fade (P5).
// task-499 F (PLAN-499-v4 section 6 F): S2 the five marks (the hold, RR-0750 (2): the list's last tick at 35,000 ms, the story 39,790 ms); S5 and S7
// re-pinned: the counter rolls by a quartic ease-out to its target, or with none to the option's sample (R2), never above it and never back down
// (RR-0769 (6) "retirn the roll back"; RR-0580's roll-back is retired by the dated note in Spec 100).
import fs from 'node:fs';
import path from 'node:path';
import { BUILD_OPTION_KEYS, BUILD_STAGE, BUILD_TIMING, ENGINE_NUMBERS } from '@/constants/buildAnimation';
import { engineFor, loaderEngine, thumbSVG } from '@/lib/buildScene';
import { frameOf, lotFillAt, marks, rollerAt, sampleOf } from '@/lib/buildFrame';

// task-563 C2 (MF-151; PLAN-563-v4 P2): the loader runs the one shared engine; the drawing names come from loaderEngine(), the thin functions (marks,
// sampleOf, rollerAt, lotFillAt) from buildFrame.ts, the stops, scales and pin from ENGINE_NUMBERS.BUILD_CAMERA_V4 (the old BUILD_STOPS, restScales and
// pinY rows, the same values) and the phone view from ENGINE_NUMBERS.PHONE_VIEW. The engine paces every piece by BUILD_PACE 2, so S11, S12 and S14
// are measured (prior pins kept in comments; rows in docs/reports/red-evidence/MF-151/c2-before-after.txt).
const E = loaderEngine();
const { cityLayer, dzAt, firstInAt, landAt, thetaAt, turnStart } = E;
type Piece = { b: number[]; op: number };
const piecesAt = (t: number): Piece[] => E.piecesAt(t) as Piece[];
const PHONE_VIEW = ENGINE_NUMBERS.PHONE_VIEW, V4 = ENGINE_NUMBERS.BUILD_CAMERA_V4;
/** The engine camera in the phone view (358 by 440; Hn the stage height the pin is held in, 440 as the loader draws it). */
const camAt = (t: number, Hn: number = PHONE_VIEW.H) => E.camAt(t, { W: PHONE_VIEW.W, H: PHONE_VIEW.H, K: 1, Hn });
const modelSVG = (th: number, st: Record<string, number>, pcs: unknown[]): string => E.modelSVG(th, st, pcs, false);
const sortCycleCount = (): number => E.cyc();

const STEP = 16;
const EACH = BUILD_TIMING.options.each;
const range = (a: number, b: number, step = STEP): number[] => { const out: number[] = []; for (let t = a; t < b; t += step) out.push(t); return out; };

// the typed decimals in buildScene.ts that equal a table value: geometry and easing, not timing (the light, the projection, the easing midpoint,
// the highlight radius, the turntable ellipse; 0.22 is the drop's fade-in share in piecesAt, landed, not the tint's fadeTo), pinned by count
// task-563 C3 (PLAN-563-v4 P7): the old engine is deleted, so nothing outside the port types a table number (prior TYPED pin, the old code's
// [0.5, 0.5, 0.5, 0.55, 0.22, 0.5]); S9 and S9b are one case.
// Dated 2026-12-22 (task-562 P1, MF-150; PLAN-562-v4 section 5): S9 now cuts the engine core port region (the ENGINE CORE PORT BEGIN and END
// lines, each exactly once) before typedIn; TYPED stays as it was for the old code. S9b applies the same guard to the port region against
// ENGINE_NUMBERS.BUILD_TIMING: PORT_TYPED is a measured pin of the mock function text ported as written (its inline literals, plan 3.1), not a derived
// one. The comment-strip blind spot (a // inside a string) is pre-existing and unchanged. task-563 deletes the old region and the two cases merge.
const PORT_TYPED = [0.5, 600, 600, 600, 600, 360, 360, 0.5, 120, 0.5, 0.5, 0.5, 0.55, 450, 0.5];
const PORT_BEGIN = '// ENGINE CORE PORT BEGIN', PORT_END = '// ENGINE CORE PORT END';
/** The source split at the port markers: the old code (outside) and the port region (inside); refused unless each marker is there exactly once. */
const splitPort = (src: string): { old: string; port: string } => {
  const nb = src.split(PORT_BEGIN).length - 1, ne = src.split(PORT_END).length - 1;
  if (nb !== 1 || ne !== 1) throw new Error(`port markers: BEGIN x${nb}, END x${ne}`);
  const b = src.indexOf(PORT_BEGIN), e = src.indexOf(PORT_END) + PORT_END.length;
  return { old: src.slice(0, b) + src.slice(e), port: src.slice(b, e) };
};

describe('task-481 A2 the phone animation engine (buildScene.ts) and its data (buildAnimation.ts)', () => {
  it('S1 eight options in the ruled order, both houseplexes among them (options 3 and 8)', () => {
    expect(BUILD_OPTION_KEYS).toEqual(['detached_pitched', 'detached_flat', 'houseplex_4', 'secondary_suite', 'garden_suite', 'laneway_suite', 'renovation', 'houseplex_6']);
    expect(BUILD_OPTION_KEYS[2]).toBe('houseplex_4');
    expect(BUILD_OPTION_KEYS[7]).toBe('houseplex_6');
    expect(ENGINE_NUMBERS.BUILD_SEQUENCES).toHaveLength(BUILD_OPTION_KEYS.length + 1);
  });

  it('S2 the marks are 34,600 and 35,850 ms (drawing time), the hold 34,280 for 1,020 ms, and the story 39,790 ms, computed from the table', () => {
    expect(marks()).toEqual({ T_FOLD: 34600, T_READY: 35850, HOLD_AT: 34280, HOLD_MS: 1020, STORY_MS: 39790 });
    // task-563 (F-9): the hold sits on the engine's own marks, so a list.end retune cannot desync it
    const em = E.marks(), L = BUILD_TIMING.list;
    expect(marks().STORY_MS).toBe(em.STORY_MS + Math.max(0, L.end + L.beat - (em.T_FOLD - BUILD_TIMING.fold.clear)));
  });

  const MOVE = EACH - E.holdNow();
  const restsAt = (stops: readonly number[]): boolean => {
    for (let k = 1; k <= BUILD_OPTION_KEYS.length; k++) {
      const end = k < BUILD_OPTION_KEYS.length ? turnStart(k + 1) : marks().T_FOLD;
      for (const t of range(turnStart(k) + MOVE, end)) if (Math.abs(thetaAt(t) - (stops[k - 1] ?? NaN)) > 1e-9) return false;
    }
    return true;
  };
  it('S3 each option reaches its stop 3,050 ms into its turn and holds it to the next option (RR-0730, RR-0732 3)', () => {
    expect(MOVE).toBe(3050);
    expect(restsAt(V4.stops)).toBe(true);
    expect(thetaAt(turnStart(1) + MOVE / 2)).not.toBe(V4.stops[0]);
  });
  it('S3 lock, the other way: the landed stops (RR-0667 item 4, retired by RR-0714 (3)) are not where the turn rests', () => {
    expect(restsAt([118, 108, 100, 92, 80, 68, 56, 44])).toBe(false);
  });

  const oneWay = (xs: number[]): boolean => {
    const d = xs.slice(1).map((x, i) => x - (xs[i] ?? x)).filter((v) => Math.abs(v) > 1e-9);
    return d.every((v) => v > 0) || d.every((v) => v < 0);
  };
  it('S4 in each option\'s turn the camera scale moves one way only and rests on the operator\'s scale (RR-0728 (4), RR-0739)', () => {
    for (let k = 1; k <= BUILD_OPTION_KEYS.length; k++) {
      expect({ k, oneWay: oneWay(range(turnStart(k), turnStart(k) + EACH).map((t) => camAt(t).s)) }).toEqual({ k, oneWay: true });
      expect(camAt(turnStart(k) + MOVE).s).toBeCloseTo(V4.scales[k - 1] ?? NaN, 9);
    }
    expect(oneWay([6.5, 7, 6.8])).toBe(false);
  });
  const pinOf = (t: number): [number, number] => { const c = camAt(t); return [c.ts[0] - 0, c.ts[1] + dzAt(t) + c.fy]; };
  it('S4b from the options on, the plate\'s centre stays at one point of the stage (RR-0726 "the plate should not appear to move")', () => {
    const t0 = BUILD_TIMING.options.start - BUILD_TIMING.options.reframeLead + BUILD_TIMING.options.reframeDur;
    const pin = (V4.pinY * 424) / PHONE_VIEW.H;
    for (const t of range(t0, marks().T_FOLD)) expect(pinOf(t)).toEqual([0, pin]);
    // the other way: before the hand-over the target is the lot framing, not the plate
    expect(pinOf(5000)).not.toEqual([0, pin]);
    // task-563 (F-32): the pin is held in points from the top whatever the stage height Hn: fy x Hn is 0.672 x 424 at 440 and at 480
    for (const t of [t0, turnStart(3) + 1000, marks().T_FOLD - 1]) for (const Hn of [440, 480]) expect(camAt(t, Hn).fy * Hn).toBeCloseTo(V4.pinY * 424, 9);
  });

  it('S5 with no target the counter rolls to the option\'s sample, never down, and lands on it with the last block (R2)', () => {
    // task-574 C4 re-pin (GROUNDER-FILES-4): the counter times by the loader engine (engineFor interior, no lane); prior: this file's loaderEngine() turnStart and landAt
    const { turnStart: LT, landAt: LL } = engineFor({ corner: false, lane: false });
    for (let k = 1; k <= BUILD_OPTION_KEYS.length; k++) {
      const v = range(LT(k), LT(k) + EACH).map((t) => rollerAt(t, k, null));
      expect({ k, up: v.slice(1).every((x, i) => x >= (v[i] ?? x)), max: Math.max(...v) }).toEqual({ k, up: true, max: sampleOf(k) });
      expect(rollerAt(LT(k) + LL(k), k, null)).toBe(sampleOf(k));
    }
  });
  it('S6 with a target it lands exactly on the target as the turn\'s last piece lands, and stays there', () => {
    // task-574 C4 re-pin (GROUNDER-FILES-4): the loader engine's timing, as S5; prior: this file's loaderEngine() turnStart and landAt
    const { turnStart: LT, landAt: LL } = engineFor({ corner: false, lane: false });
    for (let k = 1; k <= BUILD_OPTION_KEYS.length; k++) {
      const land = LT(k) + LL(k);
      expect(rollerAt(land, k, 4137)).toBe(4137);
      expect(rollerAt(LT(k) + EACH - 1, k, 4137)).toBe(4137);
      // task-499 D, a named re-pin (grounder ruling build#1): the approved Mock 10 counter slows near the end (RR-0728 (4)(b), RR-0757), so its tail
      // rounds onto the figure some 210 to 250 ms before the landing; 400 ms (about 25 frames) before it, the digits are still below the figure
      // under both the landed eased tail and F's quartic rise ((400/2500)^4 x 4137 = 2.7, above the 0.5 rounding line, for the longest build)
      expect(rollerAt(land - 400, k, 4137)).not.toBe(4137);
      const v = range(LT(k), land + 1).map((t) => rollerAt(t, k, 4137));
      expect(v.slice(1).every((x, i) => x >= (v[i] ?? x))).toBe(true);
    }
  });
  it('S7 a small target is never passed: no roll-back (RR-0769 (6)); the roll waits for the name and rises by a quartic ease-out', () => {
    const k = 3, target = 120;
    const v = range(turnStart(k), turnStart(k) + landAt(k) + STEP).map((t) => rollerAt(t, k, target));
    expect(Math.max(...v)).toBe(target);
    expect(v.slice(1).every((x, i) => x >= (v[i] ?? x))).toBe(true);
    expect(v[v.length - 1]).toBe(target);
    expect(rollerAt(turnStart(k) + BUILD_STAGE.label.swapAt, k, 4137)).toBe(0); // Option 3's name comes in at 400 ms, the roll 120 ms after it
  });

  it('S8 the same t gives the same paths', () => {
    for (const t of [0, 7000, 12345.6, 20000, 33000]) {
      const st = { g: 4.95, dz: 4.6, disc: 1, plinth: 1, lot: 1 };
      expect(modelSVG(thetaAt(t), st, piecesAt(t))).toBe(modelSVG(thetaAt(t), st, piecesAt(t)));
      expect(camAt(t)).toEqual(camAt(t));
    }
    expect(cityLayer()).toBe(cityLayer());
    expect(thumbSVG(8)).toBe(thumbSVG(8));
  });

  it('S9 buildScene.ts types no number of the timing tables: none outside the port region, the measured PORT_TYPED inside it (task-562 P1, task-563 P7)', () => {
    // integers of 100 or more and every non-integer; small integers (0, 60, ...) are too common to guard. Outside the port: both timing tables;
    // inside it: ENGINE_NUMBERS.BUILD_TIMING, the table the port reads (as S9b was)
    const numsOf = (...tables: unknown[]): Set<number> => {
      const nums = new Set<number>();
      const walk = (v: unknown): void => { if (typeof v === 'number') { if (v >= 100 || !Number.isInteger(v)) nums.add(v); } else if (v && typeof v === 'object') Object.values(v).forEach(walk); };
      tables.forEach(walk);
      return nums;
    };
    const both = numsOf(BUILD_TIMING, ENGINE_NUMBERS.BUILD_TIMING), eng = numsOf(ENGINE_NUMBERS.BUILD_TIMING);
    const typedIn = (s: string, nums: Set<number> = eng): number[] => [...s.replace(/\/\/[^\n]*|\/\*[\s\S]*?\*\//g, '').matchAll(/(?<![\w.])\d+(?:\.\d+)?(?![\w.])/g)].map((m) => Number(m[0])).filter((n) => nums.has(n));
    const full = fs.readFileSync(path.resolve(__dirname, '../src/lib/buildScene.ts'), 'utf8');
    const { old, port } = splitPort(full);
    expect(typedIn(old, both)).toEqual([]);
    expect(typedIn(port)).toEqual(PORT_TYPED);
    // planted in copies, never in the file: a typed table decimal outside or inside the region is caught; a line after END is not the region's
    expect(typedIn(`${old}\nconst h = 4.6, k = 0.22;`, both)).toEqual([4.6, 0.22]);
    expect(typedIn(port.replace(PORT_END, `const h = 4.6;\n${PORT_END}`))).toEqual([...PORT_TYPED, 4.6]);
    expect(splitPort(`${full}\nconst h = 4.6;`).port).toBe(port);
    // a missing or doubled marker is refused
    expect(() => splitPort(full.replace(PORT_END, ''))).toThrow('port markers: BEGIN x1, END x0');
    expect(() => splitPort(`${full}\n${PORT_BEGIN}`)).toThrow('port markers: BEGIN x2, END x1');
  });

  it('S10 the stops and the resting scales equal the operator\'s (RR-0726, RR-0728 (3) and (4), RR-0739)', () => {
    expect(V4.stops).toEqual([116, 130, 90, 70, 40, 10, 0, 100]);
    expect(V4.scales).toEqual([6.5, 9, 6.7, 5.5, 4.7, 6.6, 8, 6.7]);
  });

  const titles = (first: (k: number) => number): number[] => BUILD_OPTION_KEYS.map((_, i) => turnStart(i + 1) + Math.max(BUILD_STAGE.label.swapAt, first(i + 1)));
  // task-563 re-pin (measured on the engine rows, BUILD_PACE 2; prior: first [240, 600, 400, 500, 560, 520, 0, 240], titles [7240, 11050, 14300, 17850,
  // 21360, 24770, 27880, 31390]): Options 1, 4 and 8 start later at the engine's pace, the rest are unchanged
  const r2 = (xs: number[]): number[] => xs.map((x) => Math.round(x * 100) / 100);
  it('S11 each option\'s first new block, and its name comes in with it (L1): 7.54, 11.05, 14.30, 18.80, 21.36, 24.77, 27.88, 31.59 s', () => {
    expect(r2(BUILD_OPTION_KEYS.map((_, i) => firstInAt(i + 1)))).toEqual([540, 600, 400, 1454.04, 560, 520, 0, 435.75]);
    expect(r2(titles(firstInAt))).toEqual([7540, 11050, 14300, 18804.04, 21360, 24770, 27880, 31585.75]);
    // the other way: a planted wrong first block (Option 3 at 160, the landed row) moves its title
    expect(r2(titles((k) => (k === 3 ? 160 : firstInAt(k))))).not.toEqual([7540, 11050, 14300, 18804.04, 21360, 24770, 27880, 31585.75]);
  });

  // S12 (grounder ruling build#2): two blocks inside each other were the glitches the mock review fixed in Options 3 to 7 (RR-0714 (4b), RR-0728,
  // RR-0732 O4, RR-0739 (3); rows G1-G6, D2-D5). task-563 (review#5): every option now runs the one engine's rows (mock v34), which measure no
  // overlap in any option, Options 1, 2 and 8 included (prior: those three were pinned to the Mock 10 rows' measured overlap); a planted block
  // inside another, read by the same overlapOf the run uses, shows the check bites.
  type Run = { max: number; from: number; to: number };
  /** The largest volume two visible pieces of one frame share (m3; pairs under 0.5 m3 or under 0.05 m on an axis count 0). */
  const overlapOf = (pieces: Piece[]): number => {
    const ps = pieces.filter((p) => p.op > 0.05);
    let max = 0;
    for (let i = 0; i < ps.length; i++) for (let j = i + 1; j < ps.length; j++) {
      const a = ps[i]?.b, b = ps[j]?.b; if (!a || !b) continue;
      const d = [0, 2, 4].map((n) => Math.min(a[n + 1] ?? 0, b[n + 1] ?? 0) - Math.max(a[n] ?? 0, b[n] ?? 0));
      const v = d.every((x) => x > 0.05) ? (d[0] ?? 0) * (d[1] ?? 0) * (d[2] ?? 0) : 0;
      if (v > 0.5) max = Math.max(max, v);
    }
    return max;
  };
  const overlapRun = (k: number, end: number, step = STEP): Run => {
    const r: Run = { max: 0, from: Infinity, to: -Infinity };
    for (const t of range(turnStart(k), turnStart(k) + end + 1, step)) {
      const v = overlapOf(piecesAt(t));
      if (v > 0) { const tl = t - turnStart(k); r.max = Math.max(r.max, v); r.from = Math.min(r.from, tl); r.to = Math.max(r.to, tl); }
    }
    return r;
  };
  // task-563 re-pin (PLAN-563-v4 S12; measured on the engine rows): the first case widens to Options 1 to 8 (prior: 3 to 7); every option measures 0
  it('S12 in Options 1 to 8 no two blocks are ever inside each other by more than 0.5 m3 (every 16 ms frame to the last landing)', () => {
    for (const k of [1, 2, 3, 4, 5, 6, 7, 8]) expect({ k, max: overlapRun(k, landAt(k)).max }).toEqual({ k, max: 0 });
  });
  // task-563 re-pin: the case is kept on the 10 ms grid over the whole turn. The engine's rows (mock v34, the approved rows) measure no overlap in
  // Options 1, 2 and 8 (prior pins on the old rows: 109.5, 12, 156.8 m3 at 260-400, 1370-1430, 250-470 ms); a planted shifted block must show
  it('S12 Options 1, 2 and 8 on the 10 ms grid over the whole turn: 0 m3 (the engine rows); a block planted inside another reports more than 0.5 m3', () => {
    for (const k of [1, 2, 8]) expect({ k, max: overlapRun(k, EACH, 10).max }).toEqual({ k, max: 0 });
    // review#2: the planted frame goes through overlapOf, the function overlapRun reads every frame with: the landed Option 1 frame reads 0, the same
    // frame with a copy of its first block shifted 0.5 m in plan reads that copy's shared volume
    const t = turnStart(1) + landAt(1), ps = piecesAt(t), first = ps.find((p) => p.op > 0.05);
    if (!first) throw new Error('no visible piece');
    expect(overlapOf(ps)).toBe(0);
    const b = first.b, shifted = b.map((x, i) => (i < 4 ? x + (i % 2 === 0 ? 0.5 : -0.5) : x));
    const want = ((b[1] ?? 0) - (b[0] ?? 0) - 1) * ((b[3] ?? 0) - (b[2] ?? 0) - 1) * ((b[5] ?? 0) - (b[4] ?? 0));
    expect(overlapOf([...ps, { ...first, b: shifted }])).toBeCloseTo(want, 9);
  });

  it('task-563 review#4: importing buildScene.ts builds no engine; the first loaderEngine() builds it (the landing\'s server render reads MODEL_ROWS only)', () => {
    jest.isolateModules(() => {
      // eslint-disable-next-line @typescript-eslint/no-require-imports -- a fresh module instance, read before and after the first build
      const fresh = require('@/lib/buildScene') as typeof import('@/lib/buildScene');
      expect([fresh.MODEL_ROWS, fresh.engineBuilt()]).toEqual([9, false]);
      fresh.loaderEngine();
      expect(fresh.engineBuilt()).toBe(true);
    });
  });

  it('S13 the depth sort meets no cycle on any frame from the lift to past the fold (Z1)', () => {
    const c0 = sortCycleCount();
    for (const t of range(4000, marks().T_FOLD + 1500, 20)) modelSVG(thetaAt(t), { g: 4.95, dz: 4, disc: 1, plinth: 1, lot: 1 }, piecesAt(t));
    expect(sortCycleCount() - c0).toBe(0);
  });

  it('S14 the eight sample sizes, worked out from the rows (sq ft; RR-0728 counter (a))', () => {
    // task-574 C4 re-pin (GROUNDER-FILES-4): the loader rows (LDR_ROWS, M:7450-7459) give the mock loader's own L_SAMPLE (M:7470); prior [3184, 3184, 2198, 3184, 2476, 2847, 2045, 3484]
    expect(BUILD_OPTION_KEYS.map((_, i) => sampleOf(i + 1))).toEqual([2123, 2123, 2198, 3165, 2476, 2847, 2045, 3484]);
  });

  const holdsOne = (ops: number[]): boolean => ops.every((o) => o === 1);
  it('S15 the model is never faded between options: its opacity is 1 from 7,000 ms to the fold (RR-0732 "2. No fade")', () => {
    expect(holdsOne(range(BUILD_TIMING.options.start, marks().T_FOLD, 50).map((t) => frameOf(t, { roll: 14, settled: 4 }).model.opacity))).toBe(true);
    // the other way: a planted fade at an option change fails
    expect(holdsOne([1, 1, 0.6, 1])).toBe(false);
  });

  it('S16 the lot tint is full at 6,800 ms and 0.22 from 7,700 ms (P5)', () => {
    expect(lotFillAt(6800)).toBe(1);
    expect(lotFillAt(7700)).toBeCloseTo(BUILD_TIMING.lotTint.fadeTo, 9);
    expect(BUILD_TIMING.lotTint.fadeTo).toBe(0.22);
  });
});
