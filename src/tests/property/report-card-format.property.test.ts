// 🔗 SPEC LINK: docs/specs/00_engineering_standards.md §12.12 Property-based tests ("unit conversions ... MUST have at least one fast-check property test");
//              docs/specs/02-web-admin/126_maxbld_surface_standard.md item 9 dated note 2026-12-08 (the neighbours project cards, task-519).
//
// task-519 (MF-122 C1; RR-0705 "we need a standardized approach", RR-0706): formatCardValue and monthYear of src/lib/report-projection/format.ts.
// Invariants, for generated inputs:
//   - total: every unit of the closed list and every finite non-negative value gives a string or null, never a throw; a count is null exactly when it is not whole;
//   - bounded: a percentage, ratio or count string has the fixed shape of its form;
//   - the cm-to-m round trip: a value in cm prints exactly what the same length in metres prints;
//   - monthYear of an ISO day is the month word and the year of that day.
import { describe, expect, it } from 'vitest';
import * as fc from 'fast-check';
import { CARD_UNITS, formatCardValue, monthYear } from '@/lib/report-projection/format';
import { formatDateDmyFixed } from '@/lib/parcels/lot-size-entry';
import { M_TO_FT } from '@/lib/parcels/geometry';
import { SQFT_PER_M2 } from '@/lib/report-projection/project';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const v = (unit: string, n: number): string | null => formatCardValue(unit, n, SQFT_PER_M2, M_TO_FT);
const value = fc.double({ min: 0, max: 100_000, noNaN: true, noDefaultInfinity: true });

describe('the project card formats (property)', () => {
  it('total and bounded: every closed unit gives a string of its shape or null, never a throw; a count is null exactly when it is not whole', () => {
    fc.assert(fc.property(fc.constantFrom(...CARD_UNITS), value, (unit, n) => {
      const s = v(unit, n);
      if (unit === 'pct') return s !== null && /^\d{1,3}(,\d{3})*(\.\d)?%$/.test(s);
      if (unit === 'ratio') return s !== null && /^\d{1,3}(,\d{3})*\.\d{2}$/.test(s);
      if (unit === 'storeys' || unit === 'spaces' || unit === 'units') return Number.isInteger(n) ? s !== null && /^\d{1,3}(,\d{3})*$/.test(s) : s === null;
      return s !== null && s.length > 0;
    }));
  });
  it('a whole count prints its digits grouped', () => {
    fc.assert(fc.property(fc.integer({ min: 0, max: 10_000_000 }), (n) => (v('units', n) ?? '').replace(/,/g, '') === String(n)));
  });
  it('the cm-to-m round trip: centimetres print the same text as the same length in metres', () => {
    fc.assert(fc.property(fc.integer({ min: 0, max: 10_000_000 }), (cm) => v('cm', cm) === v('m', cm / 100)));
  });
  it('monthYear of an ISO day is that day\'s month word and year', () => {
    fc.assert(fc.property(fc.date({ min: new Date(Date.UTC(1990, 0, 1)), max: new Date(Date.UTC(2099, 11, 31)), noInvalidDate: true }), (d) => {
      const iso = d.toISOString().slice(0, 10);
      const [y, m] = iso.split('-');
      return monthYear(iso, formatDateDmyFixed) === `${MONTHS[Number(m) - 1]} ${Number(y)}`;
    }));
  });
  it('refused: a negative or non-finite value is null for every unit', () => {
    for (const u of CARD_UNITS) for (const n of [-0.5, Number.NaN, Number.NEGATIVE_INFINITY]) expect(v(u, n), `${u} ${n}`).toBeNull();
  });
});
