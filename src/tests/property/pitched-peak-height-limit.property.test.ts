// SPEC LINK: docs/specs/00_engineering_standards.md §12.12 Property-based tests; docs/specs/01-pipeline/69a_mcbylaw_register.md M-521
//            (reading (b), RR-1340), M-190, M-478; docs/specs/01-pipeline/78_optimal_lot_configuration.md P5 (dated note 2026-12-23).
//
// task-570 (MB-122) · PLAN-570-v3 T18 · RED FIRST: before the build commit the open-wall branch has no number.
// Over random height limits H, wall storeys n and built storeys w (w <= n), on an RM houseplex whose main wall cell is not applicable
// (A0289), run through R.runRow with the rows injected (the T5 injection):
//   - the peak is at most H;
//   - the wall is at most the peak;
//   - peak - wall = H - n (c + f) - f (the same rise for any w);
//   - no number is NaN or +/-Infinity.
// c and f come from the logic-variable seed, never typed here.
import { beforeAll, describe, expect, it } from 'vitest';
import * as fc from 'fast-check';
import path from 'node:path';
import { goldenLots, parcelInput, seeds, req, ROOT, readJson, type Json } from '../steps/compute_maxbld_scenarios/golden25-harness';

const LV = readJson('scripts/seeds/logic_variables.json');
const C = LV.s1_ceiling_min_m.default as number;
const F = LV.s1_floor_assembly_m.default as number;
const S2 = LV.s2_first_floor_above_grade_m.default as number;
let R: Json;
let BASE: Json;
beforeAll(() => {
  R = req(path.join(ROOT, 'scripts/lib/compute/maxbld/rows.js')) as Json;
  const s = seeds();
  const bt = (s.buildingTypes.rows as Json[]).find((b) => b.id === 'detached_houseplex') as Json;
  BASE = { ...parcelInput(goldenLots().get('A0289') as Json, bt), seeds: s };
});
const isNum = (x: unknown): x is number => typeof x === 'number' && Number.isFinite(x);

describe('T18 reading (b): the pitched peak never exceeds the height limit (MB-122, RR-1340)', () => {
  it('peak <= H, wall <= peak, peak - wall = H - n(c + f) - f, no NaN, over random H, n and w <= n', () => {
    const arb = fc.record({ H: fc.double({ min: 8, max: 20, noNaN: true }), n: fc.integer({ min: 1, max: 6 }), d: fc.integer({ min: 0, max: 5 }) })
      .filter(({ H, n }) => H - n * (C + F) - F - S2 >= 0);
    fc.assert(fc.property(arb, ({ H, n, d }) => {
      const w = Math.max(1, n - d);
      const rows = { height_max_m: { value: H }, storeys_max: { value: n }, wall_storeys: { value: n }, wall_storeys_fit_pitched: { value: w }, gfa_pitched_m2: { value: 100 }, gfa_pitched_a_m2: { value: 100 } };
      const peak = R.runRow('height_fit_pitched_m', { ...BASE, rows }) as Json;
      const wall = R.runRow('main_wall_height_fit_pitched_m', { ...BASE, rows }) as Json;
      expect([peak.status, wall.status]).toEqual(['computed', 'computed']);
      expect(isNum(peak.value) && isNum(wall.value)).toBe(true);
      expect(peak.value <= H + 1e-9).toBe(true);
      expect(wall.value <= peak.value + 1e-9).toBe(true);
      expect(Math.abs(peak.value - wall.value - (H - n * (C + F) - F - S2))).toBeLessThanOrEqual(1e-9);
    }), { numRuns: 200 });
  });
});
