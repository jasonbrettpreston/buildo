// SPEC LINK: docs/specs/00_engineering_standards.md §5 (property tests for pure maths),
//            docs/specs/02-web-admin/128_surface_standard_policy.md §2.1 exception 4 (animation motion is client-side)
//
// task-492 C1 (MF-111; PLAN-492-v1 fold F18): the phone's stage frame (mobile/src/lib/buildFrame.ts) under random inputs. fast-check is a root
// dependency; the phone gains none. The phone files use the phone's '@/' alias, which the root resolves to src/, so the two phone modules the frame
// imports are mapped to their phone paths here (the files are imported unchanged, never copied).
// task-499 F (MF-114; PLAN-499-v4 section 6 F, fold eng-all#4: one fast-check property per new pure function): rollerAt never above its target and
// never down (RR-0769 (6), the roll-back retired); sampleOf positive; thetaAt and camAt hold each option's stop and resting scale through its hold.
// The task-492 roller property (the rise before the peak share) is retired with the peak share.
// task-510 (MF-133; PLAN-510-v3b section D; RR-1017): the loading cover placed in the stage, for any width 320-1024, slot 450-1300, bar 60-120 and
// cover 560-760 points: the fit is in (0, 1]; a cover fitted below 1 fits whole in the stage less 20; the grown stage is max(base, room) and never
// below the base; option 8's picture (the flip's target) is inside the stage; the Reduce Motion stage is the cover plus 24.
// task-563 C2 (MF-151; PLAN-563-v4 P6 and fold F-30): the frame runs the one shared engine: the turn, landing, angle and camera come from loaderEngine(),
// the thin functions (sampleOf, rollerAt, marks) from the frame, the stops and scales from ENGINE_NUMBERS.BUILD_CAMERA_V4. New: the motion rules
// (Spec 00 section 12.12): wrap stays in [-180, 180) and has period 360; ease is 0 at 0, 1 at 1, monotone and clamped; a travel's needed time allows
// that travel, needT grows with the travel and allow with the time; an unlocked one-channel track's moves last at least the time their travel needs,
// with f at least 1, in time order; the size class is monotone in height.
// task-574 C8 re-pin (MF-161, plan A10; GROUNDER-STATION-9): the frame's timing is engineFor(INTERIOR) since C4, so the turn, landing, angle and camera
// are read from that engine (the landing engine's option 8 timing differs). Prior: loaderEngine().
import { describe, expect, it, vi } from 'vitest';
import fc from 'fast-check';

// The paths are joined at run time so the root typecheck does not follow them into the phone's own '@/' alias (the phone typecheck covers them);
// the mock factories are hoisted, so they join their own paths.
vi.mock('@/constants/buildAnimation', async () => import(`${process.cwd()}/mobile/src/constants/buildAnimation.ts`));
vi.mock('@/lib/buildScene', async () => import(`${process.cwd()}/mobile/src/lib/buildScene.ts`));
const PHONE = `${process.cwd()}/mobile/src/`;

const frame = (await import(`${PHONE}lib/buildFrame.ts`)) as {
  elapsedAt: (now: number, mark: number) => number; STORY_END_MS: number; STAGE_ASPECT: number;
  roomOf: (slotH: number | null, rootY: number | null) => number | null;
  stageGrowOf: (s: number, base: number, room: number | null) => { share: number; stageH: number };
  rollerAt: (t: number, k: number, target: number | null) => number; sampleOf: (k: number) => number; marks: () => { HOLD_AT: number };
  MOTION: Motion; SIZE: { cls: (h: number) => string }; INTERIOR: { corner: boolean; lane: boolean };
};
type Lim = { v: number; a: number };
type Motion = {
  wrap: (d: number) => number; ease: (x: number) => number; needT: (d: number, L: Lim) => number; allow: (T: number, L: Lim) => number;
  lims: (w?: number) => { th: Lim; lz: Lim; P: Lim };
  govern: (S: { t: number; th: number; tl: number; lz: number; X: number; Y: number }[], opt?: Record<string, unknown>) => { moves: { a: number; b: number; from: Record<string, number>; to: Record<string, number> }[]; f: number };
};
const E = ((await import(`${PHONE}lib/buildScene.ts`)) as {
  engineFor: (lot: { corner: boolean; lane: boolean }) => { landAt: (k: number) => number; turnStart: (k: number) => number; thetaAt: (t: number) => number; holdNow: () => number;
    camAt: (t: number, view: { W: number; H: number; K: number; Hn: number }) => { s: number } };
}).engineFor(frame.INTERIOR);
const rows = (await import(`${PHONE}constants/buildAnimation.ts`)) as {
  ENGINE_NUMBERS: { BUILD_CAMERA_V4: { stops: readonly number[]; scales: readonly number[] } }; BUILD_TIMING: { options: { each: number } };
  BUILD_STAGE: { stageGrow: { dur: number } }; ENGINE_MOTION: { turn: number; turnAcc: number };
};
const { elapsedAt, STORY_END_MS, rollerAt, sampleOf, marks, MOTION, SIZE } = frame;
const { landAt, turnStart, thetaAt } = E;
const camAt = (t: number): { s: number } => E.camAt(t, { W: 358, H: 440, K: 1, Hn: 440 });
const { BUILD_TIMING } = rows;
const { stops: BUILD_STOPS, scales: REST_SCALES } = rows.ENGINE_NUMBERS.BUILD_CAMERA_V4;

describe('task-492 F18 and task-499 F the stage frame, property', () => {
  // task-572 C5 re-pin (title words only): the story end is the closing mark, STORY_END_MS = CLOSE_AT 35,300 (prior title: never above STORY_MS)
  it('elapsedAt is never below 0 and never above STORY_END_MS (the closing mark), for any now and mark', () => {
    fc.assert(fc.property(fc.integer({ min: -1e12, max: 1e12 }), fc.integer({ min: -1e12, max: 1e12 }), (now, mark) => {
      const t = elapsedAt(now, mark);
      return t >= 0 && t <= STORY_END_MS;
    }));
  });
  it('rollerAt is never above its target and never decreases, for any option, target (or none) and pair of times in the turn', () => {
    fc.assert(fc.property(fc.integer({ min: 1, max: 8 }), fc.option(fc.integer({ min: 1, max: 99_999 }), { nil: null }), fc.double({ min: 0, max: 1, noNaN: true }), fc.double({ min: 0, max: 1, noNaN: true }), (k, target, a, b) => {
      const [lo, hi] = a <= b ? [a, b] : [b, a];
      const span = BUILD_TIMING.options.each;
      const at = (x: number): number => rollerAt(turnStart(k) + x * span, k, target);
      const cap = target ?? sampleOf(k);
      return at(lo) <= at(hi) && at(hi) <= cap && at(1) === cap && rollerAt(turnStart(k) + landAt(k), k, target) === cap;
    }));
  });
  it('sampleOf is a positive whole number of sq ft for every option', () => {
    fc.assert(fc.property(fc.integer({ min: 1, max: 8 }), (k) => Number.isInteger(sampleOf(k)) && sampleOf(k) > 0));
  });
  it('thetaAt and camAt hold each option\'s stop and resting scale from the end of its move to the next option', () => {
    fc.assert(fc.property(fc.integer({ min: 1, max: 7 }), fc.double({ min: 0, max: 1, noNaN: true }), (k, x) => {
      const t = turnStart(k) + BUILD_TIMING.options.each - E.holdNow() + x * (E.holdNow() - 1);
      return Math.abs(thetaAt(t) - (BUILD_STOPS[k - 1] ?? NaN)) < 1e-9 && Math.abs(camAt(t).s - (REST_SCALES[k - 1] ?? NaN)) < 1e-9;
    }));
    expect(BUILD_STOPS).toHaveLength(8);
  });
  // task-572 C4 (PLAN-572-v2 section 7): the cover's fit, the flip target and the still stage leave with the cover (coverPlaceOf, stillStageHOf);
  // the room and grown-stage parts stay. Prior title: "the cover is fitted whole, the stage is max(base, room), the flip target is inside the stage,
  // the still stage is the cover plus 24"
  it('task-510 the stage is max(base, room) and never below its base', () => {
    const { roomOf, stageGrowOf, STAGE_ASPECT } = frame;
    const done = marks().HOLD_AT + rows.BUILD_STAGE.stageGrow.dur;
    fc.assert(fc.property(fc.integer({ min: 320, max: 1024 }), fc.integer({ min: 450, max: 1300 }), fc.integer({ min: 60, max: 120 }), fc.integer({ min: 560, max: 760 }), (w, slotH, rootY, coverH) => {
      const base = w / STAGE_ASPECT, room = roomOf(slotH, rootY);
      const stageH = stageGrowOf(done, base, room).stageH;
      return Math.abs(stageH - Math.max(base, room ?? base)) < 0.01 && stageH >= base - 0.01 && coverH > 0;
    }));
  });
});

describe('task-563 the motion rules (MOTION, SIZE), property', () => {
  const L = MOTION.lims(390);
  const wrapHolds = (wrap: (d: number) => number) => fc.property(fc.integer({ min: -100_000, max: 100_000 }), fc.double({ min: 0, max: 1, noNaN: true }), (i, f) => {
    const x = i + f, w = wrap(x);
    return w >= -180 && w < 180 && Math.abs(wrap(x + 360) - w) < 1e-6;
  });
  it('wrap(x) is in [-180, 180) and wrap(x + 360) equals wrap(x); a planted copy shifted by 1e-6 is reported failed', () => {
    fc.assert(wrapHolds(MOTION.wrap));
    // planted (never in the file): a copy whose period drifts, so the period check fails
    expect(fc.check(wrapHolds((d) => MOTION.wrap(d) + (d > 0 ? 1e-6 * Math.floor(d / 360) * 10 : 0))).failed).toBe(true);
  });
  it('ease is 0 at 0 and 1 at 1, monotone, and clamped outside 0..1', () => {
    expect([MOTION.ease(0), MOTION.ease(1)]).toEqual([0, 1]);
    fc.assert(fc.property(fc.double({ min: -2, max: 3, noNaN: true }), fc.double({ min: -2, max: 3, noNaN: true }), (a, b) => {
      const [lo, hi] = a <= b ? [a, b] : [b, a];
      return MOTION.ease(lo) <= MOTION.ease(hi) && MOTION.ease(lo) >= 0 && MOTION.ease(hi) <= 1;
    }));
  });
  it('a travel\'s needed time allows it; needT grows with the travel and allow with the time (each channel)', () => {
    fc.assert(fc.property(fc.constantFrom(L.th, L.lz, L.P), fc.double({ min: -500, max: 500, noNaN: true }), fc.double({ min: 0, max: 500, noNaN: true }), fc.double({ min: 0.01, max: 10, noNaN: true }), fc.double({ min: 0.01, max: 10, noNaN: true }), (lim, d, d2, T1, T2) => {
      const ok = MOTION.allow(MOTION.needT(d, lim), lim) >= Math.abs(d) - 1e-9 * Math.max(1, Math.abs(d));
      const [a, b] = Math.abs(d) <= d2 ? [Math.abs(d), d2] : [d2, Math.abs(d)], [s, t] = T1 <= T2 ? [T1, T2] : [T2, T1];
      return ok && MOTION.needT(a, lim) <= MOTION.needT(b, lim) && MOTION.allow(s, lim) <= MOTION.allow(t, lim);
    }));
  });
  it('an unlocked one-channel track: every governed move lasts at least the time its travel needs, f is at least 1, the moves in time order', () => {
    fc.assert(fc.property(fc.array(fc.double({ min: -60, max: 60, noNaN: true }), { minLength: 2, maxLength: 5 }), fc.integer({ min: 300, max: 1500 }), (ths, gap) => {
      const S: { t: number; th: number; tl: number; lz: number; X: number; Y: number }[] = [];
      const keys = ths.map((th, i) => ({ t: i * gap, th }));
      const end = keys[keys.length - 1]?.t ?? 0;
      for (let i = 0; (i * 1000) / 60 <= end; i++) {
        const t = (i * 1000) / 60, j = Math.min(keys.length - 1, Math.floor(t / gap) + 1), a = keys[j - 1] ?? keys[0], b = keys[j] ?? a;
        S.push({ t, th: a && b ? a.th + (b.th - a.th) * (b.t === a.t ? 0 : (t - a.t) / (b.t - a.t)) : 0, tl: 0, lz: 0, X: 0, Y: 0 });
      }
      const G = MOTION.govern(S, { w: 390 });
      const long = G.moves.every((m) => (m.b - m.a) / 1000 >= MOTION.needT((m.to.th ?? 0) - (m.from.th ?? 0), L.th) - 1e-6);
      const ordered = G.moves.every((m, i) => m.b >= m.a && (i === 0 || m.a >= (G.moves[i - 1]?.b ?? -Infinity) - 1e-6));
      return G.f >= 1 && long && ordered;
    }));
    expect(rows.ENGINE_MOTION.turn).toBe(55);
    expect(rows.ENGINE_MOTION.turnAcc).toBe(110);
  });
  it('the size class is monotone in height (Shorter below 770, Standard to 899, Large from 900)', () => {
    const rank: Record<string, number> = { Shorter: 0, Standard: 1, Large: 2 };
    fc.assert(fc.property(fc.integer({ min: 300, max: 1500 }), fc.integer({ min: 300, max: 1500 }), (a, b) => {
      const [lo, hi] = a <= b ? [a, b] : [b, a];
      return (rank[SIZE.cls(lo)] ?? -1) <= (rank[SIZE.cls(hi)] ?? -1);
    }));
  });
});

// task-572 (MF-159; PLAN-572-v2 section 5 T32): the closing frame's shares stay in [0, 1] and its layer between H0 and the top for any time, height,
// width and start; the working word's schedule keeps every change 1 to 2 s apart except the held last and never repeats a word; the list rows are 0, 2
// or 3, 0 only below noListBelowH, never more as the height falls, and the window is the rows times rowH plus pad.
describe('task-572 the closing, the word plan and the list rows, property (T32)', () => {
  const f = frame as unknown as {
    closeFrameOf: (tc: number, h: number, w: number, H0: number) => { bubble: number; list: number; reframe: { x: number }; grow: { h: number; share: number }; band: { opacity: number } };
    wordsOf: (words: Record<string, unknown>, trade: { pre: string[]; step: string[]; last: string }) => { t: number; w: string; hold?: boolean }[];
    listRowsOf: (h: number, scale: number) => number; listHOf: (rows: number) => number;
  };
  const S = rows as unknown as { BUILD_TIMING: { word: { min: number; max: number } }; BUILD_STAGE: { listWin: { noListBelowH: number; rowH: number; pad: number } } };
  it('closeFrameOf: every share in [0, 1], the layer between H0 and the top', () => {
    fc.assert(fc.property(fc.integer({ min: -2000, max: 6000 }), fc.integer({ min: 400, max: 1400 }), fc.integer({ min: 300, max: 1024 }), fc.integer({ min: 120, max: 400 }), (tc, h, w, H0) => {
      const c = f.closeFrameOf(tc, h, w, H0);
      for (const x of [c.bubble, c.list, c.reframe.x, c.grow.share, c.band.opacity]) { expect(x).toBeGreaterThanOrEqual(0); expect(x).toBeLessThanOrEqual(1); }
      expect(c.grow.h).toBeGreaterThanOrEqual(H0);
      expect(c.grow.h).toBeLessThanOrEqual(Math.max(h, H0) + 0.01);
    }));
  });
  it('wordsOf: gaps within word.min and word.max except the held last, never the same word twice running, for any fourteen different words', () => {
    fc.assert(fc.property(fc.uniqueArray(fc.string({ minLength: 1, maxLength: 12 }), { minLength: 14, maxLength: 14 }), (ws) => {
      const words = { load: {}, done: {}, count: '', optionDone: '', checkOn: '', checkDone: '', checks: ['a', 'b', 'c', 'd', 'e', 'f', 'g'], names: [] };
      const plan = f.wordsOf(words, { pre: ws.slice(0, 5), step: ws.slice(5, 13), last: ws[13]! });
      expect(plan.length).toBeGreaterThan(16);
      plan.slice(1).forEach((e, i) => {
        const p = plan[i]!;
        expect(e.w).not.toBe(p.w);
        if (!e.hold) { expect(e.t - p.t).toBeGreaterThanOrEqual(S.BUILD_TIMING.word.min - 1); expect(e.t - p.t).toBeLessThanOrEqual(S.BUILD_TIMING.word.max + 1); }
      });
    }), { numRuns: 60 });
  });
  it('listRowsOf: 0, 2 or 3; 0 only below noListBelowH; never more rows as the height falls; listHOf = rows x rowH + pad', () => {
    const W = S.BUILD_STAGE.listWin;
    fc.assert(fc.property(fc.integer({ min: 500, max: 1400 }), fc.integer({ min: 0, max: 300 }), fc.double({ min: 0.8, max: 3, noNaN: true }), (h, d, scale) => {
      const n = f.listRowsOf(h, scale);
      expect([0, 2, 3]).toContain(n);
      expect(n === 0).toBe(h < W.noListBelowH);
      expect(f.listRowsOf(h - d, scale)).toBeLessThanOrEqual(n);
      expect(f.listHOf(n)).toBe(n === 0 ? 0 : n * W.rowH + W.pad);
    }));
  });
});
