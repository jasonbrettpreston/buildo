// 🔗 SPEC LINK: docs/specs/00_engineering_standards.md §12.12 Property-based tests ("unit conversions ... MUST have at least one fast-check property test");
//              docs/specs/02-web-admin/135_mcfrontend_decisions_register.md the units row (store metric, show both units, imperial first; the factor is a setting)
//
// task-491 (MF-108; RR-0703 item 1, RR-0705 item 1 "we need a standardized approach", RR-0706 "They all get the same treatment even the About the Lot"):
// len_ft_m_paren, the ONE page rule for a length shown on the report: feet to one decimal first, metres to two decimals in brackets ("52.5 ft (16.01 m)"),
// half-up on both, from the registered pinned logic variable parcels_m_to_ft, PASSED IN as the fourth argument (format.ts imports nothing).
// Invariants, for every finite non-negative length n in metres from 0 to 1,000,000:
//   - the feet are within 0.05 ft of n x 3.28084 (the registered factor, typed here as the independent reference so a drifting factor fails);
//   - the metres are within 0.005 m of n;
//   - neither ever falls as n grows;
//   - the exact shape: grouped digits, one decimal, " ft (", grouped digits, two decimals, " m)".
// A negative, NaN or infinite length, and a missing or bad factor, are refused (null), never shown.
import { describe, expect, it } from 'vitest';
import * as fc from 'fast-check';
import { formatPageRule } from '@/lib/report-projection/format';
import { M_TO_FT } from '@/lib/parcels/geometry';
import { SQFT_PER_M2 } from '@/lib/report-projection/project';

const RULE = 'len_ft_m_paren';
const FACTOR = 3.28084;
const SHAPE = /^\d{1,3}(,\d{3})*\.\d ft \(\d{1,3}(,\d{3})*\.\d{2} m\)$/;
const shown = (n: number): string => {
  const f = formatPageRule(RULE, n, SQFT_PER_M2, M_TO_FT);
  if (f === null) throw new Error(`refused ${n}`);
  return f.value;
};
const parts = (n: number): { ft: number; m: number } => {
  const m = /^([\d,]+\.\d) ft \(([\d,]+\.\d{2}) m\)$/.exec(shown(n));
  if (m === null) throw new Error(`shape ${shown(n)}`);
  return { ft: Number((m[1] as string).replace(/,/g, '')), m: Number((m[2] as string).replace(/,/g, '')) };
};
const length = fc.double({ min: 0, max: 1_000_000, noNaN: true, noDefaultInfinity: true });

describe('len_ft_m_paren (property)', () => {
  it('the feet are within 0.05 ft of n x 3.28084 and the metres within 0.005 m of n', () => {
    fc.assert(fc.property(length, (n) => {
      const p = parts(n);
      return Math.abs(p.ft - n * FACTOR) <= 0.05 + 1e-6 && Math.abs(p.m - n) <= 0.005 + 1e-6;
    }));
  });
  it('neither the feet nor the metres ever fall as the length grows', () => {
    fc.assert(fc.property(length, length, (a, b) => {
      const [lo, hi] = a <= b ? [a, b] : [b, a];
      return parts(lo).ft <= parts(hi).ft && parts(lo).m <= parts(hi).m;
    }));
  });
  it('has the exact shape: feet first to one decimal, metres in brackets to two decimals, digits grouped in threes', () => {
    fc.assert(fc.property(length, (n) => SHAPE.test(shown(n))));
  });
  it('refuses a negative, NaN or infinite length', () => {
    fc.assert(fc.property(fc.constantFrom(Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY, -1, -0.001, -1e9), (n) => formatPageRule(RULE, n, SQFT_PER_M2, M_TO_FT) === null));
  });
  it('refuses a missing or bad factor (never a guessed one)', () => {
    for (const bad of [undefined, Number.NaN, Number.POSITIVE_INFINITY, 0, -3.28084]) expect(formatPageRule(RULE, 16.01136, SQFT_PER_M2, bad as number)).toBeNull();
  });
  it('gives the literal strings of the plan examples (golden-25 case A0175_26NY and the About this lot sizes)', () => {
    expect(M_TO_FT).toBe(FACTOR);
    const cases: Array<[number, string]> = [
      [16.011359725, '52.5 ft (16.01 m)'], [16.01136, '52.5 ft (16.01 m)'], [5.236, '17.2 ft (5.24 m)'], [0, '0.0 ft (0.00 m)'],
      [7.61, '25.0 ft (7.61 m)'], [33.57, '110.1 ft (33.57 m)'], [7.748, '25.4 ft (7.75 m)'], [5.81, '19.1 ft (5.81 m)'], [1000, '3,280.8 ft (1,000.00 m)'],
    ];
    for (const [n, want] of cases) expect(shown(n), String(n)).toBe(want);
  });
  it('the other page rules ignore the fourth argument (three-argument callers are unchanged)', () => {
    expect(formatPageRule('area_sqft_m2_paren', 248.05, SQFT_PER_M2)).toEqual({ value: '2,670 sq ft (248 m²)' });
    expect(formatPageRule('area_sqft_m2_paren', 248.05, SQFT_PER_M2, M_TO_FT)).toEqual({ value: '2,670 sq ft (248 m²)' });
    expect(formatPageRule('int', 3, SQFT_PER_M2, M_TO_FT)).toEqual({ value: '3' });
  });
});
