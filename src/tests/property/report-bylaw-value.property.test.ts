// 🔗 SPEC LINK: docs/specs/00_engineering_standards.md §12.12 Property-based tests ("unit conversions ... MUST have at least one fast-check property test");
//              docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-68 (the By-laws that apply list; the server writes every value, FE-05).
//
// task-520 (MF-125 C2; RR-1070 draft v4 candidate 5 :1821, "5 up for 3 across"): the slope text of bylawValueText (src/lib/report-projection/format.ts).
// Invariants, for generated inputs:
//   - round trip: for every whole rise and run from 1 to 12, the slope text of rise / run gives back the stored ratio to two decimals;
//   - smallest: the run printed is the smallest run that does so;
//   - total: every finite non-negative ratio gives a slope text, never a throw.
import { describe, expect, it } from 'vitest';
import * as fc from 'fast-check';
import { bylawValueText, slopeParts } from '@/lib/report-projection/format';

const W = { no_limit: 'No limit', not_applicable: 'Does not apply', not_evaluated: 'Not yet evaluated', times_lot_area: '{value} × lot area', slope: '{rise} up for {run} across', each: '{value} each' };
const hundredths = (x: number): number => Math.round(x * 100);

describe('task-520 the slope text (property)', () => {
  it('round trip: rise / run for whole rise and run 1..12 reads back the ratio to two decimals, with the smallest such run', () => {
    fc.assert(fc.property(fc.integer({ min: 1, max: 12 }), fc.integer({ min: 1, max: 12 }), (rise, run) => {
      const n = rise / run;
      const p = slopeParts(n);
      const r = Number(p.rise);
      const k = Number(p.run);
      expect(Number.isInteger(r) && Number.isInteger(k)).toBe(true);
      expect(hundredths(r / k)).toBe(hundredths(n));
      for (let j = 1; j < k; j += 1) expect(hundredths(Math.round(n * j) / j) === hundredths(n) && Math.round(n * j) >= 1).toBe(false);
    }));
  });
  it('total: every finite non-negative ratio gives a slope text', () => {
    fc.assert(fc.property(fc.double({ min: 0, max: 50, noNaN: true }), (n) => {
      const t = bylawValueText({ status: 'applies', value_kind: 'number', value: n }, 'ratio', 'slope', W, 10.7639, 3.28084);
      expect(t).toMatch(/^[0-9.,]+ up for [0-9,]+ across$/);
    }));
  });
});
