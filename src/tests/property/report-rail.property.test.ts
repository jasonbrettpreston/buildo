// SPEC LINK: docs/specs/00_engineering_standards.md §5 (property tests for pure maths); docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-05
//            (the loop maths lives outside the host and the bindings); task-578 Implementation Plan P4.
//
// task-578 (MF-165 P4): the category loop maths (mobile/src/lib/reportSizing.ts: loopCentre, loopNearest, loopSettle, loopShare) and the rail text-fit
// table (mobile/src/constants/railFit.ts) under random inputs. The shorter way never travels more than half a copy; the centre is held within the row's
// ends; the settle is the same view (a whole number of copies away) within half a copy of the middle chip; the share is in [0, 1] and monotone; the fit
// rows are monotone (a narrower window or a larger text never reads a looser row). The phone modules are imported unchanged by their paths (the
// buildFrame property form); fast-check is a root dependency.
import { describe, expect, it, vi } from 'vitest';
import fc from 'fast-check';

vi.mock('@/constants/shellModelBottom', async () => import(`${process.cwd()}/mobile/src/constants/shellModelBottom.ts`));
const PHONE = `${process.cwd()}/mobile/src/`;
type Geo = { view: number; content: number; chips: Record<string, { x: number; w: number }> };
const S = (await import(`${PHONE}lib/reportSizing.ts`)) as {
  LOOP_COPIES: readonly string[]; loopCentre: (g: Geo, k: string) => number; loopNearest: (g: Geo, c: string, now: number) => number;
  loopPeriod: (g: Geo, c: string) => number; loopSettle: (g: Geo, c: string, x: number) => number; loopShare: (t: number, ms: number) => number;
};
const F = (await import(`${PHONE}constants/railFit.ts`)) as { railFitOf: (w: number, fs: number) => { ren: number; nb: number; rent: number } };
const CATS = ['nb', 'ren', 'rent'];

/** A loop: three chips of random widths, repeated three times, gap 8, padding 16, in a view at most one copy wide (the phone case). */
const geoArb = fc.record({ ws: fc.array(fc.integer({ min: 60, max: 260 }), { minLength: 3, maxLength: 3 }), view: fc.integer({ min: 280, max: 1024 }) }).map(({ ws, view }) => {
  const chips: Geo['chips'] = {};
  let x = 16;
  S.LOOP_COPIES.forEach((k) => CATS.forEach((c, i) => { chips[`${k}:${c}`] = { x, w: ws[i]! }; x += ws[i]! + 8; }));
  const period = ws.reduce((a, b) => a + b + 8, 0);
  return { g: { view: Math.min(view, period), content: x - 8 + 16, chips } as Geo, period };
});

describe('task-578 the category loop maths', () => {
  it('the shorter way: from anywhere within half a copy of the middle, the nearest instance of any chip is at most half a copy away', () => {
    fc.assert(fc.property(geoArb, fc.constantFrom(...CATS), fc.double({ min: 0, max: 1, noNaN: true }), ({ g, period }, cat, f) => {
      const now = S.loopCentre(g, 'm:nb') + (f - 0.5) * period;
      expect(Math.abs(S.loopNearest(g, cat, now) - now)).toBeLessThanOrEqual(period / 2 + 1e-6);
    }));
  });
  it('centring clamps to the ends: every centre is within 0 and content less view', () => {
    fc.assert(fc.property(geoArb, fc.constantFrom(...CATS), fc.constantFrom(...S.LOOP_COPIES), ({ g }, cat, k) => {
      const x = S.loopCentre(g, `${k}:${cat}`);
      expect(x).toBeGreaterThanOrEqual(0);
      expect(x).toBeLessThanOrEqual(Math.max(0, g.content - g.view));
    }));
  });
  it('the settle is the same view: a whole number of copies away, within half a copy of the middle chip', () => {
    fc.assert(fc.property(geoArb, fc.constantFrom(...CATS), fc.double({ min: 0, max: 3, noNaN: true }), ({ g, period }, cat, f) => {
      const x = f * period;
      const s = S.loopSettle(g, cat, x);
      expect(S.loopPeriod(g, cat)).toBe(period);
      expect(Math.abs((s - x) / period - Math.round((s - x) / period))).toBeLessThan(1e-9);
      expect(Math.abs(s - S.loopCentre(g, `m:${cat}`))).toBeLessThanOrEqual(period / 2 + 1e-6);
    }));
  });
  it('the share is in [0, 1], monotone in time, and 1 at once with a zero duration (Reduce Motion)', () => {
    fc.assert(fc.property(fc.double({ min: -100, max: 1000, noNaN: true }), fc.double({ min: 0, max: 500, noNaN: true }), fc.integer({ min: 0, max: 840 }), (t, d, ms) => {
      const a = S.loopShare(t, ms), b = S.loopShare(t + d, ms);
      expect(a).toBeGreaterThanOrEqual(0);
      expect(b).toBeLessThanOrEqual(1);
      expect(b).toBeGreaterThanOrEqual(a);
      if (ms === 0) expect(a).toBe(1);
    }));
  });
});

describe('task-578 the rail text-fit rows', () => {
  it('fit rows are monotone: a narrower window or a larger text never reads a looser Renovate step or less scroll room', () => {
    fc.assert(fc.property(fc.integer({ min: 300, max: 1024 }), fc.integer({ min: 0, max: 400 }), fc.double({ min: 0.8, max: 2.4, noNaN: true }), fc.double({ min: 0, max: 1, noNaN: true }), (w, dw, fs, df) => {
      const tight = F.railFitOf(w, fs + df), loose = F.railFitOf(w + dw, fs);
      expect(tight.ren).toBeGreaterThanOrEqual(loose.ren);
      expect(tight.nb).toBeGreaterThanOrEqual(loose.nb);
      expect(tight.rent).toBeGreaterThanOrEqual(loose.rent);
    }));
  });
});
