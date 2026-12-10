// SPEC LINK: docs/specs/00_engineering_standards.md §12.12 Property-based tests; docs/specs/01-pipeline/78_optimal_lot_configuration.md P5.6
//            (renovation), P5.9 (the plate minimum dimension); docs/specs/01-pipeline/69a_mcbylaw_register.md M-206, M-211(2), M-385.
//
// task-191 (MB-121) · PLAN-191-v3e section 7, the property test · RED FIRST: renovation.js computes no best-fit field before commit D.
// Over random owner entries, envelopes, lots and fit rows with a wall width above 0 (F = buildable depth x wall width, as the stored
// detached_house rows give it), the Option 7 best fit holds:
//   - back <= min(raw Back, FSI room, envelope room);
//   - the fitted depth <= the maximum distance back (4 dp);
//   - I1: the unrounded distance back x the wall width = the uncapped Back footprint; I3: up_fit + back = Back and up;
//   - rear yard + existing depth + fitted depth + front setback = lot depth, when every row is computed;
//   - no number is NaN or +/-Infinity;
//   - back = 0 or the fitted depth >= the plate minimum (A, RR-1025).
// Settings come from the logic-variable seed (arm L), never typed here.
import { describe, expect, it } from 'vitest';
import * as fc from 'fast-check';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- untyped CommonJS module surface
const ROOT = process.cwd();
const req = createRequire(path.join(ROOT, 'package.json'));
const LV = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/seeds/logic_variables.json'), 'utf8')) as Json;
const RV = req(path.join(ROOT, 'scripts/lib/compute/maxbld/renovation.js')) as Json;
const PLATE_MIN = 'compute_maxbld_scenarios_plate_min_dimension_m';
const NAMES = ['houseplex_circulation_share', 'houseplex_unit_min_net_m2', 'compute_maxbld_scenarios_reno_basement_livable_share', 'compute_maxbld_scenarios_suite_interior_gfa_share',
  'compute_maxbld_scenarios_relief_frontage_max_m', PLATE_MIN, 's2_first_floor_above_grade_m', 's1_ceiling_min_m', 's1_floor_assembly_m', 's1_parapet_m'];
const SETTINGS: Json = { ...Object.fromEntries(NAMES.map((n) => [n, LV[n].default])), suite_share_of_interior: 0.45, extension_window: { rd: [12, 18], rsrm: [12, 12] } };
const TOL = 1e-3;
const isNum = (x: unknown): x is number => typeof x === 'number' && Number.isFinite(x);
const dec = (min: number, max: number) => fc.double({ min, max, noNaN: true, noDefaultInfinity: true });

const caseArb = fc.record({
  fp: dec(20, 300),
  half: fc.integer({ min: 2, max: 6 }),
  depth: dec(8, 25),
  width: dec(3, 15),
  fs: dec(0, 10),
  extraDepth: dec(0, 40),
  S: fc.integer({ min: 2, max: 4 }),
  wallStoreys: fc.integer({ min: 1, max: 3 }),
  gShare: dec(0.3, 1.2),
  capShare: dec(0.3, 1.2),
  zone: fc.constantFrom('R', 'RD', 'RS', 'RM'),
  frontage: dec(5, 20),
});

function inputOf(c: Json): Json {
  const F = c.depth * c.width;
  const storeys = c.half / 2;
  const G = F * c.S * c.gShare;
  return {
    owner: { footprint_m2: c.fp, storeys, basement: 'unfinished', empty_lot: false },
    envelope: { F_m2: F, G_m2: G, S_storeys: c.S, fsi_cap_m2: G * c.capShare, status: 'computed' },
    lot: { frontage_m: c.frontage, depth_m: c.fs + c.depth + c.extraDepth, corner: false, zone_class: c.zone, required_frontage_m: null },
    units_max: 4,
    half_lot: false,
    lot_form: { detected: 'detached', unsure: false, assumed: false },
    sixplex_overlay: false,
    fit: { depth_m: c.depth, wall_width_m: c.width, front_setback_m: c.fs, wall_storeys: c.wallStoreys, height_max_m: 100, main_wall_max_m: null },
  };
}

describe('Option 7 best fit: the properties over random lots with a wall width above 0', () => {
  it('the cap, the depth bound, I1, I3, the depth chain, finiteness and the plate-minimum floor hold', () => {
    fc.assert(fc.property(caseArb, (c) => {
      const inp = inputOf(c);
      const RA = (RV.renovationResults(inp, SETTINGS) as Json).RA as Json;
      expect(RA.status).toBe('computed');
      for (const [k, v] of Object.entries(RA)) if (typeof v === 'number') expect([k, Number.isFinite(v)]).toEqual([k, true]);
      const raw = RA.back_footprint * RA.back_storeys;
      const rooms = Math.min(isNum(RA.fsi_room) ? RA.fsi_room : Infinity, RA.envelope_room);
      expect(isNum(RA.back_gfa)).toBe(true);
      expect(RA.back_gfa <= Math.min(raw, rooms) + TOL).toBe(true);
      // 2026-12-10 (RR-1079 item 1; no engine change): both sides are rounded to four decimals independently, so they can sit one step apart; the limit is two steps.
      expect(RA.back_depth_fit <= RA.back_distance_max + 2e-4).toBe(true);
      const dist = Math.max(0, c.depth - c.fp / c.width);
      expect(Math.abs(dist * c.width - RA.back_footprint) < TOL).toBe(true);
      expect(Math.abs(RA.up_fit_gfa + RA.back_gfa - RA.addition_gfa) < TOL).toBe(true);
      if ([RA.back_rear_yard, RA.ex_depth, RA.back_depth_fit].every(isNum)) {
        expect(Math.abs(RA.back_rear_yard + RA.ex_depth + RA.back_depth_fit + c.fs - inp.lot.depth_m) < TOL).toBe(true);
      }
      expect(RA.back_gfa === 0 || RA.back_depth_fit >= LV[PLATE_MIN].default - 1e-4).toBe(true);
    }), { numRuns: 500 });
  });
});
