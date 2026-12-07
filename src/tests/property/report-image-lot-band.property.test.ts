// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md 11a.7 (dated note 2026-12-07, MF-124: the six IMG-1 b lot-size bands).
//
// MF-124 (task-502; plan fold F12) · property of the lot-size band: over finite lots >= 0 and five strictly rising edges, every lot falls in
// exactly one of the six bands (partition: the band whose lower edge it reaches and whose upper edge it does not), and a larger lot never
// falls in a lower band (monotonicity).
import { describe, expect, it } from 'vitest';
import fc from 'fast-check';
import { lotBandOf } from '@/lib/surfaces/report-images/select';

const IDS = ['under_1000', '1000_2000', '2000_3000', '3000_4000', '4000_5000', '5000_plus'];
const edgesArb = fc.uniqueArray(fc.double({ min: 0.01, max: 10_000, noNaN: true }), { minLength: 5, maxLength: 5 }).map((xs) => [...xs].sort((a, b) => a - b));
const lotArb = fc.double({ min: 0, max: 20_000, noNaN: true });
const lowerOf = (edges: number[], k: number): number => (k === 0 ? -Infinity : (edges[k - 1] as number));
const upperOf = (edges: number[], k: number): number => (k === IDS.length - 1 ? Infinity : (edges[k] as number));

describe('lot-size band (property)', () => {
  it('partition: each lot lands in exactly one band, bounded by the edges around it', () => {
    fc.assert(fc.property(edgesArb, lotArb, (edges, lot) => {
      const band = lotBandOf(lot, edges, IDS);
      const holders = IDS.filter((_, k) => lot >= lowerOf(edges, k) && lot < upperOf(edges, k));
      expect(holders).toEqual([band]);
    }), { numRuns: 500 });
  });
  it('monotonic: a larger lot never falls in a lower band; a null lot has no band', () => {
    fc.assert(fc.property(edgesArb, lotArb, lotArb, (edges, a, b) => {
      const [lo, hi] = a <= b ? [a, b] : [b, a];
      expect(IDS.indexOf(String(lotBandOf(hi, edges, IDS)))).toBeGreaterThanOrEqual(IDS.indexOf(String(lotBandOf(lo, edges, IDS))));
    }), { numRuns: 500 });
    expect(lotBandOf(null, [1, 2, 3, 4, 5], IDS)).toBeNull();
  });
});
