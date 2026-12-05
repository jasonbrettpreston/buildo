// SPEC LINK: docs/specs/00_engineering_standards.md §5 (property tests for pure maths),
//            docs/specs/02-web-admin/128_surface_standard_policy.md §2.1 exception 4 (animation motion is client-side)
//
// task-492 C1 (MF-111; PLAN-492-v1 fold F18): the phone's stage frame (mobile/src/lib/buildFrame.ts) under random inputs. fast-check is a root
// dependency; the phone gains none. The phone files use the phone's '@/' alias, which the root resolves to src/, so the two phone modules the frame
// imports are mapped to their phone paths here (the files are imported unchanged, never copied).
// task-499 F (MF-114; PLAN-499-v4 section 6 F, fold eng-all#4: one fast-check property per new pure function): rollerAt never above its target and
// never down (RR-0769 (6), the roll-back retired); sampleOf positive; thetaAt and camAt hold each option's stop and resting scale through its hold.
// The task-492 roller property (the rise before the peak share) is retired with the peak share.
import { describe, expect, it, vi } from 'vitest';
import fc from 'fast-check';

// The paths are joined at run time so the root typecheck does not follow them into the phone's own '@/' alias (the phone typecheck covers them);
// the mock factories are hoisted, so they join their own paths.
vi.mock('@/constants/buildAnimation', async () => import(`${process.cwd()}/mobile/src/constants/buildAnimation.ts`));
vi.mock('@/lib/buildScene', async () => import(`${process.cwd()}/mobile/src/lib/buildScene.ts`));
const PHONE = `${process.cwd()}/mobile/src/`;

const frame = (await import(`${PHONE}lib/buildFrame.ts`)) as { elapsedAt: (now: number, mark: number) => number; STORY_END_MS: number };
const scene = (await import(`${PHONE}lib/buildScene.ts`)) as {
  landAt: (k: number) => number; turnStart: (k: number) => number; rollerAt: (t: number, k: number, target: number | null) => number;
  sampleOf: (k: number) => number; thetaAt: (t: number) => number; camAt: (t: number) => { s: number };
};
const rows = (await import(`${PHONE}constants/buildAnimation.ts`)) as {
  BUILD_STOPS: readonly number[]; BUILD_CAMERA: { restScales: readonly number[]; holdMs: number }; BUILD_TIMING: { options: { each: number } };
};
const { elapsedAt, STORY_END_MS } = frame;
const { landAt, turnStart, rollerAt, sampleOf, thetaAt, camAt } = scene;
const { BUILD_STOPS, BUILD_CAMERA, BUILD_TIMING } = rows;

describe('task-492 F18 and task-499 F the stage frame, property', () => {
  it('elapsedAt is never below 0 and never above STORY_MS, for any now and mark', () => {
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
      const t = turnStart(k) + BUILD_TIMING.options.each - BUILD_CAMERA.holdMs + x * (BUILD_CAMERA.holdMs - 1);
      return Math.abs(thetaAt(t) - (BUILD_STOPS[k - 1] ?? NaN)) < 1e-9 && Math.abs(camAt(t).s - (BUILD_CAMERA.restScales[k - 1] ?? NaN)) < 1e-9;
    }));
    expect(BUILD_STOPS).toHaveLength(8);
  });
});
