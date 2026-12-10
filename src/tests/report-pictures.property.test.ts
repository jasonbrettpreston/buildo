// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md §6.5; Spec 135 FE-42 (dated note 2026-12-09).
// task-485 (MF-130), properties: the nearest-set step keeps a fact inside the declared sets and leaves an in-range fact unchanged (RR-1047 item 2,
// RR-1071 item 1); buildRule keeps the role's rule_keys order whatever order the request names them in.
import { describe, expect, it } from 'vitest';
import fc from 'fast-check';
import { clampStoreys, STOREY_SETS } from '@/lib/report-projection/pictures';
import { buildRule } from '@/lib/media/rule';
import { CONTRACT, type MediaUploadBody } from '@/lib/media/contract';

describe('the nearest declared set', () => {
  const lo = Math.min(...STOREY_SETS);
  const hi = Math.max(...STOREY_SETS);
  it('any whole fact lands inside [lowest, highest]; an in-range fact is unchanged', () => {
    fc.assert(fc.property(fc.integer({ min: 1, max: 60 }), (n) => {
      const c = clampStoreys(n) as number;
      expect(c).toBeGreaterThanOrEqual(lo);
      expect(c).toBeLessThanOrEqual(hi);
      if (n >= lo && n <= hi) expect(c).toBe(n);
    }));
  });
});

describe('buildRule keeps rule_keys order', () => {
  it('for any subset and naming order, the rule keys come in the contract order of the role', () => {
    const main = CONTRACT.roles.main.rule_keys;
    fc.assert(fc.property(fc.shuffledSubarray(['frame', 'storeys', 'corner']), fc.boolean(), fc.integer({ min: 1, max: 9 }), fc.constantFrom('phone', 'desktop'), (keys, corner, storeys, frame) => {
      const vals: Record<string, unknown> = { corner, storeys, frame };
      const body = { kind: 'report_image', alt: 'a', file: 'x', ...Object.fromEntries(keys.map((k) => [k, vals[k]])) } as unknown as MediaUploadBody;
      const rule = buildRule(body);
      if (keys.length === 0) expect(rule).toBeNull();
      else expect(Object.keys(rule as object)).toEqual(main.filter((k) => keys.includes(k)));
    }));
  });
});
// task-485 C3 part A red proof redone 2026-12-10 (departure ruling 8, grounder Sonnet-Depart-G485): run against signature-only stubs; docs/reports/red-evidence/MF-130/c3a-red.txt.
