// SPEC LINK: docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-34 (dated note 2026-12-01: the per-option page flags most_space_oN).
//
// task-484 (MF-106; round 1 fold 11) · property of the "Most space" choice (task-129: every option; a tie goes to the lowest option number): the
// tagged option's displayed size is at least every other displayed size, and no earlier option has the same displayed size. None when no size.
import { describe, expect, it } from 'vitest';
import fc from 'fast-check';
import { mostSpaceOption } from '@/lib/report-projection/project';

describe('most space (property)', () => {
  it('the tag goes to the largest displayed size, the lowest index on a tie, and to nothing when no option has a size', () => {
    const size = fc.option(fc.integer({ min: 0, max: 20_000 }), { nil: null });
    fc.assert(fc.property(fc.array(size, { minLength: 0, maxLength: 8 }), (sizes) => {
      const items = sizes.map((s, i) => ({ id: `o${i + 1}`, size: s }));
      const won = mostSpaceOption(items);
      const sized = items.filter((x) => x.size !== null);
      if (sized.length === 0) { expect(won).toBeNull(); return; }
      const w = items.find((x) => x.id === won)!;
      expect(w.size).not.toBeNull();
      for (const x of sized) expect(w.size!).toBeGreaterThanOrEqual(x.size!);
      expect(items.findIndex((x) => x.size === w.size)).toBe(items.indexOf(w));
    }), { numRuns: 300 });
  });
});
