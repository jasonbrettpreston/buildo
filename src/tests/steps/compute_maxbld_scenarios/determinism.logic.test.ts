// SPEC LINK: docs/specs/01-pipeline/69a_mcbylaw_register.md M-72, M-377 (MB-31 Layer 3 step; plan sections 18, 19.7)
//
// MB-31 · E31-01 oracle-only brief B0d (part 3 of 5). RED FIRST: `scripts/lib/compute/compute-maxbld-scenarios.js`
// does not exist yet.
//   G68-11 two calls of `buildParcelRows` on the same input produce byte-identical row content: the content_sha
//          list is equal, the status/value/reason triple list hashes the same, and re-ordering the parcel input
//          keys changes nothing (canonical JSON, not map order). One parcel yields ten rows.
import { describe, expect, it, beforeAll } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';

type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- untyped CommonJS module surface
const ROOT = process.cwd();
const req = createRequire(path.join(ROOT, 'package.json'));
const readJson = (rel: string): Json => JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8'));

const loadSeeds = (): Json => ({
  catalogue: readJson('scripts/seeds/bylaw/layer3-catalogue.json'),
  switchboard: readJson('scripts/seeds/bylaw/switchboard.json'),
  buildingTypes: readJson('scripts/seeds/bylaw/building-types.json'),
  logicVariables: readJson('scripts/seeds/logic_variables.json'),
  vocab: readJson('scripts/seeds/bylaw/vocab.json'),
  layer2Classes: readJson('scripts/seeds/bylaw/layer2-scope.json').classes,
});

const cell = (n: number): Json => ({ s: 'applies', kind: 'number', value: n, clause: 'fixture', reason: null });
const GEOMETRY: Json = { lot_frontage_m: 15, lot_depth_m: 40, lot_area_m2: 600 };
const UNREGULATED: Json = { s: 'applies', kind: 'unregulated', value: null, clause: 'c', reason: null };
const META: Json = { layer2_table_version: 'v-test', settings_sha: 's-test' };
const SHA_INPUTS = 'sha256';

const makeParcel = (reverse: boolean): Json => {
  const entries: [string, any][] = [
    ['parcel_id', 205238],
    [
      'l2',
      {
        rear_setback_m: cell(10),
        side_setback_m: cell(1.5),
        building_depth_m: cell(19),
        building_length_m: cell(17),
        lot_coverage_pct: cell(33),
        height_m: cell(10),
        height_storeys: cell(3),
        fsi: cell(0.6),
        dwelling_units_max: UNREGULATED,
      },
    ],
    ['perm', { code: 0, gate: null }],
    ['geometry', GEOMETRY],
    ['flags', { corner_lot: false }],
    ['neighbours', { user: [], neighbours: [], own: null, street: [], zone: [], ring: [], bt_units: 1 }],
  ];
  return Object.fromEntries(reverse ? [...entries].reverse() : entries);
};

const triple = (rows: Json[]): string =>
  crypto
    .createHash(SHA_INPUTS)
    .update(JSON.stringify(rows.map((r) => ({ status: r.status, value: r.value, reason: r.reason }))))
    .digest('hex');

describe('MB-31 determinism, G68-11 (waits B5)', () => {
  let S: Json;
  let SEEDS: Json;
  beforeAll(() => {
    S = req(path.join(ROOT, 'scripts/lib/compute/compute-maxbld-scenarios.js')) as Json;
    SEEDS = loadSeeds();
  });

  it('two calls on the same parcel give three hundred and ninety-seven equal rows', () => {
    const a = S.buildParcelRows(makeParcel(false), SEEDS, META);
    const b = S.buildParcelRows(makeParcel(false), SEEDS, META);
    expect(a).toHaveLength(397); // MB-120 (task-188, RR-0696, RR-0697, named re-pin): +24 rows per parcel (5 CoA rows x the 3 principal types + 3 rear-suite CoA rows x the 3 garden-suite types); was 373 // MB-117 (task-130, RR-0708, named re-pin): +4 rows per parcel (the 4 suite rows x house_with_secondary_suite); was 369 // MB-116 (task-495, RR-0708, named re-pin): +30 rows per parcel (10 pitched rows x the 3 principal types); was 339 // MB-115 (task-494, RR-0708, RR-0716, named re-pin): +27 rows per parcel (9 catalogue rows x the 3 garden-suite types); was 312 // task-486 E1 (MB-113, RR-0654 item 1, named re-pin): +3 fitted rows rear_yard_fit_m, wall_storeys_fit, main_wall_height_fit_m on the three principal types: +9 rows per parcel (3 rows x 3 types); was 303 // MB-27 increment 5 Part B (B5B-6, named re-pin): +27 rows per parcel (9 catalogue rows x the 3 add-on types: P2 a / P3 a rows addon_suite_rear_m, addon_total_cov_a_m2, addon_unit_cap_gate; D-65 rows addon_pitched_b_raw_m2, addon_main_footprint_min_pitched_b_a_m2, four rafter-span candidates); was 276 // MB-27 increment 5 (lane B5B-1, FIT-a / FD-1..FD-6 a, AR-7 b; the fitted rows on the row alone): +16 (5 fitted rows x 3 types + units_fit on the houseplex); was 149 // MB-27 increment 4 (D-8 a named move; Spec 69a M-379 dated note 2026-11-11): +47 house_with_secondary_suite rows (the 47 increment-1/2 rows list it); was 102 // MB-27 inc3 E8 (DL-21 a): 47 house rows plus 47 houseplex rows (every row lists both types) plus 8 houseplex-only rows; was 47 // MB-27 switch-on (operator D-5): the three GFA form rows are shown with their switches on; was 44 (D3 a), was 10
    expect(b).toHaveLength(397);
    const pick = (rows: Json[]) => rows.map((r) => [r.field_id, r.status, r.value, r.reason, r.content_sha]);
    expect(pick(a)).toEqual(pick(b));
  });

  it('key order of the parcel input does not change the content hashes', () => {
    const a = S.buildParcelRows(makeParcel(false), SEEDS, META);
    const c = S.buildParcelRows(makeParcel(true), SEEDS, META);
    expect(c.map((r: Json) => r.content_sha)).toEqual(a.map((r: Json) => r.content_sha));
  });

  it('the status/value/reason triple list hashes the same across both calls', () => {
    const a = S.buildParcelRows(makeParcel(false), SEEDS, META);
    const b = S.buildParcelRows(makeParcel(false), SEEDS, META);
    const ha = triple(a);
    expect(ha).toMatch(/^[0-9a-f]{64}$/);
    expect(triple(b)).toBe(ha);
  });
});
