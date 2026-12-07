// SPEC LINK: docs/specs/01-pipeline/78_optimal_lot_configuration.md §P5.11 ("`scenarios_computed`, `scenarios_permitted`; `scenarios_not_permitted`
//            (by clause), `scenarios_not_buildable`, `scenarios_not_evaluated` (by reason)"), §6.6 rules 1 and 8 (a permitted scenario whose principal
//            envelope field is not_buildable "is counted (`scenarios_not_buildable`) and never shown");
//            docs/specs/01-pipeline/132_step_standard_handbook.md core.3 (every declared emit on every run, an empty cursor reads 0), core.11 (emits stay
//            flat; dynamic-keyed telemetry rides a check row's detail, capped by a variable)
//
// MB-119 (task-507; RR-0786 a, RR-0844 a, RR-0845) · RED FIRST. The five scenario counters and the two capped breakdowns, counted in the step's
// per-lot census pass. Inputs are planted in the increment5-narrow-lot form (a lot narrower than its side setbacks) and the increment3-units-branches
// form (the planted 1-unit houseplex), or are golden lots 6640 and 119522 through the step's own materializeRows. Every expected count is
// hand-derived in scripts/analysis/bylaw-validation/coa-expected/prereg-MB-119-1.json. The names are asserted as literals here against Spec 78:1298-1299
// and vocab.json scenario_status, never read back from the declaration. R-EW-LOCKS (Spec 132 core.10): S14 and S16 build ctx by hand (matched, config,
// report) in the shape the runner hands a check (step/index.js addMatched sums each batch's matched per key; the copy below mirrors it).
import { beforeAll, describe, expect, it } from 'vitest';
import path from 'node:path';
import { goldenBatch, readJson, req, ROOT } from './golden25-harness';

type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- untyped CommonJS module surface

const COUNTERS = ['scenarios_computed', 'scenarios_permitted', 'scenarios_not_permitted', 'scenarios_not_buildable', 'scenarios_not_evaluated'];
const TALLIES = [
  { name: 'not_permitted_by_clause', truncated: 'not_permitted_by_clause_truncated' },
  { name: 'not_evaluated_by_reason', truncated: 'not_evaluated_by_reason_truncated' },
];
const CHECK_ID = 'scenario_census';
const CAP = 'compute_maxbld_scenarios_max_detail_keys';
const TYPES = ['detached_house', 'detached_houseplex', 'house_with_secondary_suite', 'detached_house_garden_suite', 'detached_houseplex_garden_suite', 'house_with_secondary_suite_garden_suite'];
const FLOOR_OFF = { 'formula:unit_count:increment_3': 'off' };
const BT_FILE = 'scripts/seeds/bylaw/building-types.json';
const ABSENT = 'missing_input:absent_target';

let C: Json;
let R: Json;
let CAT: Json;
let D: Json;
let CONFIG: Json;
let BATCH: { rows: Json[]; raw: Json };

const seedsOf = (): Json => ({
  catalogue: readJson('scripts/seeds/bylaw/layer3-catalogue.json'),
  switchboard: readJson('scripts/seeds/bylaw/switchboard.json'),
  buildingTypes: readJson(BT_FILE),
  logicVariables: readJson('scripts/seeds/logic_variables.json'),
  vocab: readJson('scripts/seeds/bylaw/vocab.json'),
  layer2Classes: readJson('scripts/seeds/bylaw/layer2-scope.json').classes,
  layer2Options: readJson('scripts/seeds/bylaw/layer2-scope.json').options,
});
const num = (value: number, clause = 'c'): Json => ({ s: 'applies', kind: 'number', value, clause });

/** The census of one lot's emitted rows ({} while the export is absent, so a red lands at the designed assertion). */
const census = (rows: Json[]): Json => (typeof C.scenarioCensusOf === 'function' ? C.scenarioCensusOf(rows, C.censusDeclaration()) : {});
const five = (c: Json): number[] => COUNTERS.map((k) => c[k]);
/** A planted stored row (the parcel_maxbld_scenarios form the census reads). */
const row = (building_type: string, field_id: string, status: string, reason: string | null = null): Json => ({ building_type, field_id, status, reason });
const asStored = (bt: string, results: Json[]): Json[] => results.map((r) => row(bt, r.row, r.status, r.reason ?? null));

/** The planted 1-unit fixture of increment3-units-branches (F = 40 m2, 2 wall storeys, units_max 1, candidates 80 / 75 / 70), permitted (perm code 0). */
const unitsOne = (bt: string, units: number, extra: Json = {}): Json => ({
  seeds: seedsOf(),
  buildingType: bt,
  perm: { code: 0 },
  geometry: { lot_area_m2: 400 },
  rows: { storeys_max: { value: 3 }, units_max: { value: 1 }, setback_plate_m2: { value: 0 }, attic_counted_a_m2: { value: 0 }, attic_counted_b_m2: { value: 0 }, footprint_max_m2: { value: 40 }, wall_storeys: { value: 2 }, storeys_above_wall: { value: 0 }, gfa_flat_m2: { value: 80 }, gfa_pitched_a_m2: { value: 75 }, gfa_pitched_b_m2: { value: 70 } },
  l2: { bedrooms: num(12), fsi: num(1, 'fsi-c') },
  neighbours: { bt_units: units },
  ...extra,
});
const S3 = (extra: Json = {}): Json[] => [
  ...asStored('detached_houseplex', R.runAllRows(unitsOne('detached_houseplex', 4, extra))),
  ...asStored('detached_house', R.runAllRows(unitsOne('detached_house', 1, extra))),
  ...asStored('house_with_secondary_suite', R.runAllRows(unitsOne('house_with_secondary_suite', 2, extra))),
];
const only = (rows: Json[], bt: string): Json[] => rows.filter((r) => r.building_type === bt);

/** Golden lot `id` of the batch fixture, with its frontage replaced when given. */
const lot = (id: number, frontage?: number): Json => {
  const r = BATCH.rows.find((x) => x.id === id) as Json;
  return frontage === undefined ? r : { ...r, parcel: { ...r.parcel, frontage_m: frontage } };
};
const page = (lots: Json[], config: Json = CONFIG): Json => C.materializeRows(lots, { config, lookups: BATCH.raw });

/** step/index.js addMatched: numbers add, objects add per key (the runner's run total of the batches' matched). */
const addMatched = (sum: Json, part: Json): Json => {
  for (const [k, v] of Object.entries(part)) {
    if (typeof v === 'number') sum[k] = (sum[k] || 0) + v;
    else if (v && typeof v === 'object') {
      const into: Json = sum[k] || {};
      for (const [kk, vv] of Object.entries(v as Json)) into[kk] = (into[kk] || 0) + (vv as number);
      sum[k] = into;
    }
  }
  return sum;
};
const runCheck = (matched: Json, cap: number | undefined): Json[] => {
  const reports: Json[] = [];
  const ctx = { matched, config: cap === undefined ? {} : { [CAP]: cap }, report: (id: string, o: Json) => reports.push({ id, ...o }) };
  if (C.CHECKS && typeof C.CHECKS[CHECK_ID] === 'function') C.CHECKS[CHECK_ID](ctx);
  return reports;
};

beforeAll(() => {
  C = req(path.join(ROOT, 'scripts/lib/compute/compute-maxbld-scenarios.js')) as Json;
  R = req(path.join(ROOT, 'scripts/lib/compute/maxbld/rows.js')) as Json;
  CAT = req(path.join(ROOT, 'scripts/lib/compute/maxbld/catalogue.js')) as Json;
  D = readJson('scripts/compute-maxbld-scenarios.descriptor.json');
  const lv = readJson('scripts/seeds/logic_variables.json');
  CONFIG = {};
  for (const d of D.config.logic_variables as Json[]) if (d.name !== CAP) CONFIG[d.name] = lv[d.name].default; // the cap is read only by the check (S16)
  BATCH = goldenBatch();
});

describe('S1 the scenario_census declaration is data in building-types.json', () => {
  it('names the six new-build types, the five counters, the two tallies, the check id, the cap setting and the two outcome words', () => {
    const decl = (readJson(BT_FILE).scenario_census || {}) as Json;
    expect((decl.types || []).map((t: Json) => t.type)).toEqual(TYPES);
    expect(decl.counters).toEqual(COUNTERS);
    expect(decl.tallies).toEqual(TALLIES);
    expect([decl.check_id, decl.cap_setting, decl.permission_row]).toEqual([CHECK_ID, CAP, 'permitted']);
    expect(decl.outcome_words).toEqual({ not_permitted: 'not_permitted', not_buildable: 'not_buildable' });
    const vocab = readJson('scripts/seeds/bylaw/vocab.json');
    for (const w of ['permitted', 'not_permitted', 'not_buildable', 'not_evaluated']) expect(vocab.layer3.scenario_status).toContain(w);
    const byType = new Map((decl.types || []).map((t: Json) => [t.type, t]));
    for (const t of TYPES.slice(0, 3)) expect([(byType.get(t) as Json)?.permission_of, (byType.get(t) as Json)?.principal_row]).toEqual([t, 'gfa_max_m2']);
    expect((byType.get('detached_houseplex_garden_suite') as Json)?.permission_of).toBe('detached_houseplex');
    expect((byType.get('detached_house_garden_suite') as Json)?.principal_row).toBe('addon_main_gfa_m2');
  });
  const viol = (census: Json | undefined, bt?: Json): Json => {
    const s = seedsOf();
    return typeof CAT.scenarioCensusViolations === 'function' ? CAT.scenarioCensusViolations(census, s.catalogue, bt || s.buildingTypes) : {};
  };
  const decl = (): Json => JSON.parse(JSON.stringify(readJson(BT_FILE).scenario_census || {}));
  it('the committed declaration has no violation: every array empty', () => {
    const v = viol(decl());
    expect(Object.keys(v).sort()).toEqual(['absent', 'duplicate', 'missing_type', 'undeclared_name', 'unknown_row', 'unlisted_type']);
    expect(Object.values(v).flat()).toEqual([]);
  });
  it('RED plants: absent, a missing type, an unlisted building-types row, an unknown row, a duplicate, an undeclared name', () => {
    expect((viol(undefined).absent || []).length).toBeGreaterThan(0);
    const m = decl(); m.types[0].type = 'no_such_type';
    expect((viol(m).missing_type || []).length).toBeGreaterThan(0);
    const u = decl(); u.types = u.types.slice(1);
    expect(viol(u).unlisted_type || []).toContain('detached_house');
    const k = decl(); k.types[1].principal_row = 'no_such_row';
    expect((viol(k).unknown_row || []).length).toBeGreaterThan(0);
    const p = decl(); p.types[3].principal_row = 'gfa_max_m2'; // a principal row of the house, not of the garden-suite type
    expect((viol(p).unknown_row || []).length).toBeGreaterThan(0);
    const d = decl(); d.types.push({ ...d.types[0] });
    expect((viol(d).duplicate || []).length).toBeGreaterThan(0);
    const n = decl(); delete n.check_id;
    expect((viol(n).undeclared_name || []).length).toBeGreaterThan(0);
    const x = decl(); x.counters.push('scenarios_extra');
    expect((viol(x).undeclared_name || []).length).toBeGreaterThan(0);
  });
});

describe('S2 the step declares the five emits and the check, and the shadow guard covers the seven names', () => {
  it('the descriptor emits hold the five keys as number, in the declared order', () => {
    const emits = (D.emits as Json[]).filter((e) => COUNTERS.includes(e.key));
    expect(emits.map((e) => e.key)).toEqual(COUNTERS);
    for (const e of emits) expect(e.type).toBe('number');
  });
  it('the scenario_census check is INFO, non-blocking, post, and has a dispatch function', () => {
    const c = (D.checks as Json[]).find((x) => x.id === CHECK_ID) as Json;
    expect([c?.severity, c?.blocking, c?.when]).toEqual(['INFO', false, 'post']);
    expect(typeof (C.CHECKS || {})[CHECK_ID]).toBe('function');
    expect((D.config.logic_variables as Json[]).find((v) => v.name === CAP)).toMatchObject({ min: 1, max: 200, on_invalid: 'fail' });
  });
  it('CORE_COUNTS keeps its ten keys; an audit_counts key equal to a declared name or a core count is refused', () => {
    expect(CAT.CORE_COUNTS).toHaveLength(10);
    for (const key of [...COUNTERS, ...TALLIES.map((t) => t.name), 'rows_emitted']) {
      const s = seedsOf();
      s.catalogue.audit_counts = [...(s.catalogue.audit_counts || []), { key, row: 'gfa_max_m2', above: 0 }];
      expect(CAT.validateCatalogue(s)).toContain(`audit_counts ${key}: key is a core count or a duplicate`);
    }
  });
});

describe('S3 to S11 and S18: one scenario, one outcome', () => {
  it('S3 the planted 1-unit houseplex, permitted: not_buildable 1, permitted 1, computed 1; the house and the suite house on the same inputs give 0', () => {
    const rows = S3();
    expect(five(census(only(rows, 'detached_houseplex')))).toEqual([1, 1, 0, 1, 0]);
    expect(census(only(rows, 'detached_house')).scenarios_not_buildable).toBe(0);
    expect(census(only(rows, 'house_with_secondary_suite')).scenarios_not_buildable).toBe(0);
    expect(five(census(rows))).toEqual([3, 3, 0, 1, 0]);
  });
  it('S4 a lot narrower than its side setbacks (golden 6640 at 3.8 m): detached_house not_buildable 1; all six types on the page', () => {
    const out = page([lot(6640, 3.8)]);
    expect(census(only(out.rows.e1, 'detached_house')).scenarios_not_buildable).toBe(1);
    expect(five(out.matched)).toEqual([6, 6, 0, 6, 0]);
  });
  it('S5 a buildable lot (golden 6640 at 12 m) counts 0, the key present, in the same run as the S3 houseplex that counts 1', () => {
    const out = page([lot(6640, 12)]);
    expect(out.matched.scenarios_not_buildable).toBe(0);
    expect(five(out.matched)).toEqual([6, 6, 0, 0, 0]);
    expect(census(only(S3(), 'detached_houseplex')).scenarios_not_buildable).toBe(1);
  });
  it('S6 not permitted by a clause: not_permitted 1 with its clause key; the not_buildable headline is then not counted', () => {
    const c = census([row('detached_house', 'permitted', 'not_permitted', '10.20.20.40(1)'), row('detached_house', 'gfa_max_m2', 'not_buildable')]);
    expect(five(c)).toEqual([1, 0, 1, 0, 0]);
    expect(c.not_permitted_by_clause).toEqual({ '10.20.20.40(1)': 1 });
  });
  it('S7 a permission not evaluated: not_evaluated 1 keyed by its reason', () => {
    const c = census([row('detached_house', 'permitted', 'not_evaluated', 'no_candidate'), row('detached_house', 'gfa_max_m2', 'computed')]);
    expect(five(c)).toEqual([1, 0, 0, 0, 1]);
    expect(c.not_evaluated_by_reason).toEqual({ no_candidate: 1 });
  });
  it('S8 permitted with the headline not evaluated: keyed by the headline reason', () => {
    const c = census([row('detached_house', 'permitted', 'permitted'), row('detached_house', 'gfa_max_m2', 'not_evaluated', 'missing_input:lot_area_m2')]);
    expect(five(c)).toEqual([1, 1, 0, 0, 1]);
    expect(c.not_evaluated_by_reason).toEqual({ 'missing_input:lot_area_m2': 1 });
  });
  it('S9 once per scenario: three not_buildable rows count 1', () => {
    const c = census([row('detached_house', 'permitted', 'permitted'), row('detached_house', 'gfa_max_m2', 'not_buildable'), row('detached_house', 'footprint_max_m2', 'not_buildable'), row('detached_house', 'buildable_width_m', 'not_buildable')]);
    expect(c.scenarios_not_buildable).toBe(1);
  });
  it('S10 the garden suite reads its principal type permission and its own addon_main_gfa_m2, the houseplex garden suite included', () => {
    const a = census([row('detached_house', 'permitted', 'permitted'), row('detached_house', 'gfa_max_m2', 'computed'), row('detached_house_garden_suite', 'addon_main_gfa_m2', 'not_buildable')]);
    expect(five(a)).toEqual([2, 2, 0, 1, 0]);
    const b = census([row('detached_houseplex', 'permitted', 'permitted'), row('detached_houseplex', 'gfa_max_m2', 'not_buildable'), row('detached_houseplex_garden_suite', 'addon_main_gfa_m2', 'not_buildable')]);
    expect(b.scenarios_not_buildable).toBe(2);
  });
  it('S11 an absent permission row: not_evaluated keyed missing_input:absent_target, never a throw', () => {
    const c = census([row('detached_house_garden_suite', 'addon_main_gfa_m2', 'computed')]);
    expect(five(c)).toEqual([1, 0, 0, 0, 1]);
    expect(c.not_evaluated_by_reason).toEqual({ [ABSENT]: 1 });
  });
  it('S18 a gated lot: the stored permission row not_permitted lot_gate:<gate> counts not_permitted with that key', () => {
    const p = R.runRow('permitted', { seeds: seedsOf(), buildingType: 'detached_house', perm: { code: 0, gate: 'lot_area_out_of_range' } });
    const c = census([row('detached_house', 'permitted', p.status, p.reason), row('detached_house', 'gfa_max_m2', 'computed')]);
    expect(five(c)).toEqual([1, 0, 1, 0, 0]);
    expect(c.not_permitted_by_clause).toEqual({ 'lot_gate:lot_area_out_of_range': 1 });
  });
});

/** The test's own oracle over planted rows: P_ne (P absent or outside permitted / not_permitted) and H_ne (permitted, H absent or not_evaluated). */
const oracle = (rows: Json[]): Json => {
  const decl = readJson(BT_FILE).scenario_census as Json;
  const get = (bt: string, f: string): Json | undefined => rows.find((r) => r.building_type === bt && r.field_id === f);
  let computed = 0; let pNe = 0; let hNe = 0;
  for (const t of decl.types as Json[]) {
    if (!rows.some((r) => r.building_type === t.type)) continue;
    computed += 1;
    const p = get(t.permission_of, 'permitted');
    if (!p || !['permitted', 'not_permitted'].includes(p.status)) { pNe += 1; continue; }
    if (p.status !== 'permitted') continue;
    const h = get(t.type, t.principal_row);
    if (!h || h.status === 'not_evaluated') hNe += 1;
  }
  return { computed, pNe, hNe };
};
const identities = (c: Json, o: Json): void => {
  expect(c.scenarios_computed).toBe(o.computed);
  expect(c.scenarios_computed).toBe(c.scenarios_permitted + c.scenarios_not_permitted + o.pNe);
  expect(c.scenarios_permitted).toBeGreaterThanOrEqual(c.scenarios_not_buildable + o.hNe);
  expect(c.scenarios_not_evaluated).toBe(o.pNe + o.hNe);
};

describe('S12 the identities over a mixed set', () => {
  it('lot 1: P not_evaluated, an absent P, a P outside the three words (not_applicable)', () => {
    const rows = [
      row('detached_house', 'permitted', 'not_evaluated', 'no_candidate'), row('detached_house', 'gfa_max_m2', 'computed'),
      row('detached_houseplex', 'gfa_max_m2', 'computed'),
      row('house_with_secondary_suite', 'permitted', 'not_applicable'), row('house_with_secondary_suite', 'gfa_max_m2', 'computed'),
      row('detached_house_garden_suite', 'addon_main_gfa_m2', 'computed'),
      row('house_with_secondary_suite_garden_suite', 'addon_main_gfa_m2', 'computed'),
    ];
    const c = census(rows);
    expect(five(c)).toEqual([5, 0, 0, 0, 5]);
    expect(c.not_evaluated_by_reason).toEqual({ no_candidate: 2, [ABSENT]: 1, not_applicable: 2 });
    identities(c, oracle(rows));
  });
  it('lot 2: a permitted P with an absent H, a not_buildable H, a not_permitted P and a not_evaluated H', () => {
    const rows = [
      row('detached_house', 'permitted', 'permitted'), row('detached_house', 'storeys_max', 'computed'),
      row('detached_houseplex', 'permitted', 'permitted'), row('detached_houseplex', 'gfa_max_m2', 'not_buildable'),
      row('house_with_secondary_suite', 'permitted', 'not_permitted', 'x'), row('house_with_secondary_suite', 'gfa_max_m2', 'computed'),
      row('detached_house_garden_suite', 'addon_main_gfa_m2', 'not_evaluated', 'r1'),
    ];
    const c = census(rows);
    expect(five(c)).toEqual([4, 3, 1, 1, 2]);
    expect(c.not_evaluated_by_reason).toEqual({ [ABSENT]: 1, r1: 1 });
    identities(c, oracle(rows));
  });
});

describe('S13 to S17: the run, the check row, the switches', () => {
  it('S13 two golden lots through materializeRows sum the counts and the tallies per key', () => {
    const a = page([lot(6640, 3.8)]);
    const b = page([lot(119522)]);
    const both = page([lot(6640, 3.8), lot(119522)]);
    expect(five(both.matched)).toEqual([12, 12, 0, 6, 6]);
    expect(both.matched.not_evaluated_by_reason).toEqual({ unlimited_in_arithmetic: 6 });
    expect(both.matched.not_permitted_by_clause).toEqual({});
    for (const k of COUNTERS) expect(both.matched[k]).toBe(a.matched[k] + b.matched[k]);
    expect(census(b.rows.e1).not_evaluated_by_reason).toEqual({ unlimited_in_arithmetic: 6 });
  });
  it('S14 the empty page: the five at 0 and the tallies {}; compute() records them; the check row reports 0 and both flags false', async () => {
    const m = C.materializeRows([], { config: CONFIG, lookups: {} }).matched as Json;
    expect(five(m)).toEqual([0, 0, 0, 0, 0]);
    expect([m.not_permitted_by_clause, m.not_evaluated_by_reason]).toEqual([{}, {}]);
    const out = await C.compute({ checks: [], descriptor: D, matched: m, log: console, report: () => undefined });
    expect(five(out.records_meta)).toEqual([0, 0, 0, 0, 0]);
    const r = runCheck(m, 50)[0] || {};
    expect([r.id, r.value, r.detail?.not_permitted_by_clause_truncated, r.detail?.not_evaluated_by_reason_truncated]).toEqual([CHECK_ID, 0, false, false]);
  });
  it('S15 compute() records_meta holds exactly the flat emitted keys and no object', async () => {
    const m = page([lot(6640, 3.8)]).matched;
    const out = await C.compute({ checks: [], descriptor: D, matched: m, log: console, report: () => undefined });
    expect(Object.keys(out.records_meta).sort()).toEqual(['layer2_cell_unparseable', 'rows_emitted', 'units_floor_refusals', ...COUNTERS].sort());
    for (const v of Object.values(out.records_meta)) expect(typeof v).toBe('number');
  });
  it('S16 the cap: value = computed, the detail carries the five once, a 2-key tally at cap 1 shows 1 and truncated; order count desc then key', () => {
    const m = { scenarios_computed: 7, scenarios_permitted: 4, scenarios_not_permitted: 2, scenarios_not_buildable: 1, scenarios_not_evaluated: 1, not_permitted_by_clause: { b: 1, a: 1 }, not_evaluated_by_reason: { r: 1 } };
    const one = runCheck(m, 1)[0] || {};
    expect([one.value, one.detail?.scenarios_computed]).toEqual([7, 7]);
    expect([one.detail?.not_permitted_by_clause, one.detail?.not_permitted_by_clause_truncated]).toEqual([{ a: 1 }, true]);
    expect([one.detail?.not_evaluated_by_reason, one.detail?.not_evaluated_by_reason_truncated]).toEqual([{ r: 1 }, false]);
    const two = runCheck({ ...m, not_permitted_by_clause: { c: 1, b: 2, a: 2 } }, 2)[0] || {};
    expect(Object.keys(two.detail?.not_permitted_by_clause || {})).toEqual(['a', 'b']);
  });
  it('S16 the cap is applied once, to the run total: a key below the cap in its own batch is the global top', () => {
    const b1 = { scenarios_computed: 1, not_permitted_by_clause: { x: 3, y: 2 }, not_evaluated_by_reason: {} };
    const b2 = { scenarios_computed: 1, not_permitted_by_clause: { y: 2, z: 1 }, not_evaluated_by_reason: {} };
    const total = addMatched(addMatched({}, b1), b2);
    expect((runCheck(total, 1)[0] || {}).detail?.not_permitted_by_clause).toEqual({ y: 4 });
  });
  it('S16 materializeRows returns the lot rows with the cap setting absent from ctx.config (the cap is read only in the check)', () => {
    expect(Object.prototype.hasOwnProperty.call(CONFIG, CAP)).toBe(false);
    const out = page([lot(6640, 12)]);
    expect(out.rows.e1.length).toBeGreaterThan(0);
    expect(out.matched.scenarios_computed).toBe(6);
  });
  it('S17 formula:unit_count:increment_3 off: the S3 houseplex is counted 0', () => {
    expect(census(only(S3(), 'detached_houseplex')).scenarios_not_buildable).toBe(1);
    expect(census(only(S3({ switches: FLOOR_OFF }), 'detached_houseplex')).scenarios_not_buildable).toBe(0);
  });
  it('S17 no declaration: censusDeclaration throws, and the step fails closed on a page and on the empty page (never invented zeros)', () => {
    const s = seedsOf();
    delete s.buildingTypes.scenario_census;
    const lookups = { seeds: s, vocab: s.vocab, layer2Classes: [], permissionKeys: {}, texts: {} };
    const src = { parcel_id: 1, cells: [], options: [], lot: { lot_gate: null }, geometry: {}, abutters: [], street: [], zone: [], ring: [] };
    const absent = /"absent":\[/;
    expect(() => C.censusDeclaration(lookups)).toThrow(absent);
    expect(() => C.materializeParcels([src], lookups)).toThrow(absent);
    expect(() => C.materializeParcels([], lookups)).toThrow(absent);
  });
});
