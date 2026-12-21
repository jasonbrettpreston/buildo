// SPEC LINK: docs/specs/00_engineering_standards.md §12 (a unit conversion has a fast-check property test); docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-05.
//
// MF-143 (task-555, PLAN-555-v4 section 5): the footprint conversion of the house-details entry. For any typed value in the outer bounds (1 to 100,000
// sq ft) with at most two decimals, the stored value has two decimals, converts back to within half of the last stored digit (0.005 m2 times the factor),
// and the conversion is monotonic (a larger footprint never stores less).
import { describe, it, expect } from 'vitest';
import fc from 'fast-check';
import { toFootprintM2 } from '@/lib/parcels/house-details-entry';
import { SQM_TO_SQFT } from '@/lib/parcels/geometry';

const typed = fc.integer({ min: 100, max: 10_000_000 }).map((c) => c / 100); // 1.00 to 100,000.00 sq ft, two decimals

describe('the footprint conversion (property)', () => {
  it('the stored value has at most two decimals and converts back within half a stored digit', () => {
    fc.assert(fc.property(typed, (sqft) => {
      const m2 = toFootprintM2(sqft);
      expect(Math.abs(m2 * 100 - Math.round(m2 * 100))).toBeLessThan(1e-6);
      expect(Math.abs(m2 * SQM_TO_SQFT - sqft)).toBeLessThanOrEqual(0.005 * SQM_TO_SQFT + 1e-9);
    }));
  });
  it('monotonic: a larger footprint never stores less', () => {
    fc.assert(fc.property(typed, typed, (a, b) => {
      const [lo, hi] = a <= b ? [a, b] : [b, a];
      expect(toFootprintM2(lo)).toBeLessThanOrEqual(toFootprintM2(hi));
    }));
  });
});
