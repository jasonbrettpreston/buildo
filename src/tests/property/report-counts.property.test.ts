// SPEC LINK: docs/specs/00_engineering_standards.md section 5 (testing; the fast-check form of house-details.property.test.ts);
//            docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-75 (the chip counts), FE-05 (the server counts).
//
// MF-145 (task-557, PLAN-557-v2 section 12 row 39; engineering#2) · the chip counts as properties, over arbitrary hidden and not_evaluated subsets, flags
// (null, absent, non-boolean and boolean unlock values), vacant, and ready lists drawn from the table's own option ids:
//   the result has three items in the order nb, ren, rent and never throws; an unlocked count never rises when hidden grows; a locked count on a lot that
//   is not vacant does not depend on hidden (RR-1254); every count lies between 0 and the roof forms of the ready members; with vacant true a locked count
//   equals the unlocked count for the same hidden (RR-1327 item 2).
import { describe, expect, it } from 'vitest';
import fc from 'fast-check';
import reportPage from '../../../scripts/surfaces/_schema/report-page.json';
import presentation from '../../../scripts/surfaces/_schema/report-presentation.json';
import { categoryCounts, unitsOf, type CountsInput, type CountsPage } from '@/lib/report-projection/counts';

const TABLE = reportPage as unknown as CountsPage;
const TEXTS = (presentation as unknown as { page: Record<string, string> }).page;
const IDS = TABLE.sections.filter((s) => s.kind === 'option').map((s) => s.id);
const subset = fc.subarray(IDS);
const unlock = fc.constantFrom<unknown>(true, false, undefined, null, 'true', 1);
const flagsArb = fc.oneof(fc.constant(null), fc.constant(undefined), unlock.map((v) => (v === undefined ? {} : { house_details_entered: v })));
const inputArb = fc.record({ ready: subset, hidden: subset, not_evaluated: subset, flags: flagsArb, vacant: fc.boolean() });
type Arb = { ready: string[]; hidden: string[]; not_evaluated: string[]; flags: CountsInput['flags']; vacant: boolean };
const run = (a: Arb, over: Partial<CountsInput> = {}) =>
  categoryCounts({ page: { ...TABLE, ready: a.ready }, hidden: a.hidden, not_evaluated: a.not_evaluated, flags: a.flags, texts: TEXTS, vacant: a.vacant, ...over });
const maxOf = (ready: string[], cat: string): number => TABLE.sections.filter((s) => s.kind === 'option' && s.category === cat && ready.includes(s.id)).reduce((n, s) => n + unitsOf(s), 0);

describe('the chip counts (property)', () => {
  it('three items in the order nb, ren, rent; never throws; each count between 0 and the roof forms of the ready members', () => {
    fc.assert(fc.property(inputArb, (a) => {
      const r = run(a);
      expect(r.map((c) => c.category)).toEqual(['nb', 'ren', 'rent']);
      for (const c of r) {
        expect(Number.isInteger(c.count)).toBe(true);
        expect(c.count).toBeGreaterThanOrEqual(0);
        expect(c.count).toBeLessThanOrEqual(maxOf(a.ready, c.category));
      }
    }));
  });
  it('an unlocked count never rises when hidden grows', () => {
    fc.assert(fc.property(inputArb, subset, (a, more) => {
      const open = { ...a, flags: { house_details_entered: true } };
      const before = run(open);
      const after = run({ ...open, hidden: [...new Set([...a.hidden, ...more])] });
      for (let i = 0; i < before.length; i++) expect(after[i]?.count ?? 0).toBeLessThanOrEqual(before[i]?.count ?? 0);
    }));
  });
  it('a locked count on a lot that is not vacant does not depend on hidden (RR-1254)', () => {
    fc.assert(fc.property(inputArb, subset, (a, other) => {
      const shut = { ...a, flags: { house_details_entered: false }, vacant: false };
      const x = run(shut).filter((c) => c.locked).map((c) => c.count);
      const y = run({ ...shut, hidden: other }).filter((c) => c.locked).map((c) => c.count);
      expect(y).toEqual(x);
    }));
  });
  it('with vacant true a locked count equals the unlocked count for the same hidden (RR-1327 item 2)', () => {
    fc.assert(fc.property(inputArb, (a) => {
      const locked = run({ ...a, vacant: true, flags: { house_details_entered: false } });
      const unlocked = run({ ...a, vacant: true, flags: { house_details_entered: true } });
      expect(locked.map((c) => c.count)).toEqual(unlocked.map((c) => c.count));
      expect(locked.find((c) => c.category === 'ren')?.locked).toBe(true);
    }));
  });
});
