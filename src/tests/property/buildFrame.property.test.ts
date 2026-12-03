// SPEC LINK: docs/specs/00_engineering_standards.md §5 (property tests for pure maths),
//            docs/specs/02-web-admin/128_surface_standard_policy.md §2.1 exception 4 (animation motion is client-side)
//
// task-492 C1 (MF-111; PLAN-492-v1 fold F18): the phone's stage frame (mobile/src/lib/buildFrame.ts) under random inputs. fast-check is a root
// dependency; the phone gains none. The phone files use the phone's '@/' alias, which the root resolves to src/, so the two phone modules the frame
// imports are mapped to their phone paths here (the files are imported unchanged, never copied).
import { describe, expect, it, vi } from 'vitest';
import fc from 'fast-check';

// The paths are joined at run time so the root typecheck does not follow them into the phone's own '@/' alias (the phone typecheck covers them);
// the mock factories are hoisted, so they join their own paths.
vi.mock('@/constants/buildAnimation', async () => import(`${process.cwd()}/mobile/src/constants/buildAnimation.ts`));
vi.mock('@/lib/buildScene', async () => import(`${process.cwd()}/mobile/src/lib/buildScene.ts`));
const PHONE = `${process.cwd()}/mobile/src/`;

type Counter = { kind: string; digits?: string };
const frame = (await import(`${PHONE}lib/buildFrame.ts`)) as { elapsedAt: (now: number, mark: number) => number; STORY_END_MS: number; counterAt: (t: number, k: number, row: unknown, at: number) => Counter };
const scene = (await import(`${PHONE}lib/buildScene.ts`)) as { landAt: (k: number) => number; turnStart: (k: number) => number };
const rows = (await import(`${PHONE}constants/buildAnimation.ts`)) as { BUILD_ROLLER: { peakShare: number } };
const { elapsedAt, STORY_END_MS, counterAt } = frame;
const { landAt, turnStart } = scene;
const { BUILD_ROLLER } = rows;

describe('task-492 F18 the stage frame, property', () => {
  it('elapsedAt is never below 0 and never above STORY_MS, for any now and mark', () => {
    fc.assert(fc.property(fc.integer({ min: -1e12, max: 1e12 }), fc.integer({ min: -1e12, max: 1e12 }), (now, mark) => {
      const t = elapsedAt(now, mark);
      return t >= 0 && t <= STORY_END_MS;
    }));
  });
  it('the roller never decreases on its rise before the peak, for any option, target and pair of times', () => {
    fc.assert(fc.property(fc.integer({ min: 1, max: 8 }), fc.integer({ min: 1, max: 99_999 }), fc.double({ min: 0, max: 1, noNaN: true }), fc.double({ min: 0, max: 1, noNaN: true }), (k, target, a, b) => {
      const peak = landAt(k) * BUILD_ROLLER.peakShare;
      const [lo, hi] = a <= b ? [a, b] : [b, a];
      const text = String(target);
      const at = (x: number): number => {
        const v = counterAt(turnStart(k) + x * peak, k, { value: text, unit: null, pending: false }, 0);
        return v.kind === 'rolling' ? Number((v.digits ?? '').replace(/,/g, '')) : Number.NaN;
      };
      return at(lo) <= at(hi);
    }));
  });
});
