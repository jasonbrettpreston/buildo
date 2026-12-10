// SPEC LINK: docs/specs/01-pipeline/88_parcel_cost_model.md §2.3, §2.4, §2.11 (dated notes 2026-11-09, MB-86)
// SPEC LINK: docs/specs/01-pipeline/69a_mcbylaw_register.md M-67 (dated note 2026-11-09: Spec 88 prices the stored Layer 3 scenario areas)
//
// MB-86 · McBylaws queue · lane E-COST · stage 7. The per-scenario cost lines of the pure engine
// (scripts/lib/parcel-cost.js buildScenarioCostLines / mergeScenarioLines):
//   - the golden-25 cost answer key (blind second seat, folded 100/100), with real numbers on 24 lots;
//   - the worked examples COST-1..COST-14 (plan v2 §5.2, houseplex priced per operator "1. accept");
//   - the locks: identity, status parity, positive, the premium-ratio plausibility invariant (D-13),
//     the coherence fence with its named exception, determinism, and every scenario has a cost or a
//     stated reason.
// task-79 (MB-94, joined task-208; RR-0937, RR-0940, RR-0942, RR-0944): the 16 lines of increments 3 to 6
//   (Part A Option 5 garden suite, Part R Option 7 renovations, Part H the other roof form), migration 343,
//   the structural lock and the lock that no report page part binds the stored cost menu.
import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- untyped CommonJS module surface
const ROOT = process.cwd();
const req = createRequire(path.join(ROOT, 'package.json'));
const P = req(path.join(ROOT, 'scripts/lib/parcel-cost.js')) as Json;
const readJson = (rel: string): Json => JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8'));

const AREAS = readJson('src/tests/fixtures/cost/golden-25-scenario-areas.json').rows as Json[];
const KEY = readJson('src/tests/fixtures/cost/golden-25-cost-key.json');

/** The six engine tunables at their seed values (scripts/seeds/logic_variables.json). */
const CFG = { fsiMaxPlausible: 99.999, escalationMinMultiplier: 1, escalationFallbackMultiplier: 1, premiumDefault: 1, adjustmentFactorDefault: 1, minPriceableAreaSqm: 0 };
const RATES: Json = {
  FB: { cost_per_sqm: 4844, cost_adjustment_factor: 1, escalation_index_base: 100 },
  HOUSEPLEX: { cost_per_sqm: 4306, cost_adjustment_factor: 1, escalation_index_base: 100 },
  // migration 205 (task-79): the garden suite, addition, gut, basement finish and underpinning rates
  LANE_GARDEN: { cost_per_sqm: 5382, cost_adjustment_factor: 1, escalation_index_base: 100 },
  ADD: { cost_per_sqm: 4306, cost_adjustment_factor: 1, escalation_index_base: 100 },
  INT: { cost_per_sqm: 3229, cost_adjustment_factor: 1, escalation_index_base: 100 },
  BAS: { cost_per_sqm: 753, cost_adjustment_factor: 1, escalation_index_base: 100 },
  BAS_UNDERPIN: { cost_per_sqm: 1615, cost_adjustment_factor: 1, escalation_index_base: 100 },
};
/** task-79: the 16 rows of migration 343, in SCENARIO_COST_LINES order (Part A, Part R, Part H). */
const NEW_ROWS = [
  { id: 'scenario:detached_house_garden_suite/main_gfa_with_suite_sqm', archetype: 'FB', base_confidence: 'high' },
  { id: 'scenario:detached_house_garden_suite/suite_gfa_sqm', archetype: 'LANE_GARDEN', base_confidence: 'high' },
  { id: 'scenario:detached_houseplex_garden_suite/main_gfa_with_suite_sqm', archetype: 'HOUSEPLEX', base_confidence: 'low' },
  { id: 'scenario:detached_houseplex_garden_suite/suite_gfa_sqm', archetype: 'LANE_GARDEN', base_confidence: 'high' },
  { id: 'scenario:house_with_secondary_suite_garden_suite/main_gfa_with_suite_sqm', archetype: 'FB', base_confidence: 'high' },
  { id: 'scenario:house_with_secondary_suite_garden_suite/suite_gfa_sqm', archetype: 'LANE_GARDEN', base_confidence: 'high' },
  { id: 'scenario:renovation_addition/reno_back_gfa_m2', archetype: 'ADD', base_confidence: 'medium' },
  { id: 'scenario:renovation_addition/reno_addition_gfa_m2', archetype: 'ADD', base_confidence: 'medium' },
  { id: 'scenario:renovation_expand/reno_expand_gain_m2', archetype: 'ADD', base_confidence: 'medium' },
  { id: 'scenario:renovation_interior/reno_existing_gfa_m2', archetype: 'INT', base_confidence: 'low' },
  { id: 'scenario:renovation_basement_finish/reno_basement_finish_m2', archetype: 'BAS', base_confidence: 'medium' },
  { id: 'scenario:renovation_basement_underpinned/reno_basement_underpinned_m2', archetype: 'BAS_UNDERPIN', base_confidence: 'medium' },
  { id: 'scenario:detached_houseplex/gfa_flat_m2', archetype: 'HOUSEPLEX', base_confidence: 'low' },
  { id: 'scenario:detached_houseplex/gfa_pitched_m2', archetype: 'HOUSEPLEX', base_confidence: 'low' },
  { id: 'scenario:house_with_secondary_suite/gfa_flat_m2', archetype: 'FB', base_confidence: 'high' },
  { id: 'scenario:house_with_secondary_suite/gfa_pitched_m2', archetype: 'FB', base_confidence: 'high' },
];
const NEW_IDS = NEW_ROWS.map((r) => r.id);
/** The parcel_cost_lines rows of migrations 298 and 317, then the 16 of migration 343 (task-79). */
const DB_ROWS = [
  { id: 'scenario:detached_house/gfa_max_m2', archetype: 'FB', base_confidence: 'high' },
  { id: 'scenario:detached_house/gfa_flat_m2', archetype: 'FB', base_confidence: 'high' },
  { id: 'scenario:detached_house/gfa_pitched_m2', archetype: 'FB', base_confidence: 'high' },
  { id: 'scenario:detached_houseplex/gfa_max_m2', archetype: 'HOUSEPLEX', base_confidence: 'low' },
  { id: 'scenario:house_with_secondary_suite/gfa_max_m2', archetype: 'FB', base_confidence: 'high' }, // migration 317 (MB-86 suite line, MB-94 (b))
  ...NEW_ROWS,
];
const LINES = P.mergeScenarioLines(P.SCENARIO_COST_LINES, DB_ROWS);
const MAX = 'scenario:detached_house/gfa_max_m2';
const FLAT = 'scenario:detached_house/gfa_flat_m2';
const PITCHED = 'scenario:detached_house/gfa_pitched_m2';
const HOUSEPLEX = 'scenario:detached_houseplex/gfa_max_m2';
const SUITE = 'scenario:house_with_secondary_suite/gfa_max_m2';

const row = (bt: string, field: string, over: Json = {}): Json => ({
  building_type: bt, field_id: field, status: 'computed', value: 200, reason: null, flags: [], content_sha: `sha-${bt}-${field}`, ...over,
});
const house = (field: string, over: Json = {}) => row('detached_house', field, over);
const run = (rows: Json[] | null, opts: Json = {}) =>
  P.buildScenarioCostLines(
    { neighbourhood_cost_premium: opts.premium ?? 1, max_build_confidence: opts.maxBuildConfidence ?? null },
    rows,
    opts.rates ?? RATES,
    opts.index ?? 100,
    { config: CFG, scenarioLines: opts.lines ?? LINES, coaTotal: opts.coaTotal ?? null },
  );

describe('MB-86 golden-25 cost answer key (blind seat, plan v2 §5.1)', () => {
  const byParcel = new Map<number, Json[]>();
  for (const r of AREAS) byParcel.set(r.parcel_id, [...(byParcel.get(r.parcel_id) || []), r]);
  const got: Json[] = [];
  for (const [parcelId, rows] of byParcel) {
    const out = run(rows);
    for (const [line, v] of Object.entries(out.lines) as [string, Json][]) got.push({ parcel_id: parcelId, line, ...v });
  }

  it('the key has 125 lines (25 lots x 5 scenarios); the engine lines whose id is a key line equal the key exactly, and every other engine line is not_evaluated / no_area_row (25 x 16 = 400)', () => {
    expect(KEY.rows).toHaveLength(125);
    const keyLines = new Set((KEY.rows as Json[]).map((k) => k.line));
    const onKey = got.filter((g) => keyLines.has(g.line));
    const other = got.filter((g) => !keyLines.has(g.line));
    expect(onKey.map((g) => `${g.parcel_id}|${g.line}`).sort()).toEqual(KEY.rows.map((k: Json) => `${k.parcel_id}|${k.line}`).sort());
    // task-79: the 16 new lines have no stored row in the 25-lot fixture; the key file stays byte-equal.
    expect(other).toHaveLength(25 * NEW_ROWS.length);
    expect(new Set(other.map((g) => g.line))).toEqual(new Set(NEW_IDS));
    for (const g of other) expect({ status: g.status, reason: g.reason, total: g.total }, `${g.parcel_id} ${g.line}`).toEqual({ status: 'not_evaluated', reason: 'no_area_row', total: undefined });
  });

  it('every key line equals the engine: status, reason, total, per_sqm and area (tolerance $0.01)', () => {
    for (const k of KEY.rows as Json[]) {
      const g = got.find((x) => x.parcel_id === k.parcel_id && x.line === k.line) as Json;
      const where = `${k.case} ${k.line}`;
      expect(g.status, where).toBe(k.status);
      expect(g.reason ?? null, where).toBe(k.reason ?? null);
      for (const f of ['total', 'per_sqm', 'area']) {
        if (k[f] === null) expect(g[f], `${where} ${f}`).toBeUndefined();
        else expect(Math.abs(g[f] - k[f]), `${where} ${f}: ${g[f]} vs ${k[f]}`).toBeLessThanOrEqual(0.01);
      }
    }
  });

  it('holds REAL numbers: >= 20 lots priced, a number on every detached scenario, the headline range of plan v2 F19', () => {
    const priced = (KEY.rows as Json[]).filter((k) => k.total !== null);
    expect(new Set(priced.map((k) => k.parcel_id)).size).toBeGreaterThanOrEqual(20);
    for (const line of [MAX, FLAT, PITCHED]) expect(priced.some((k) => k.line === line), line).toBe(true);
    const head = priced.filter((k) => k.line === MAX).map((k) => k.total).sort((a, b) => a - b);
    expect(head).toHaveLength(24);
    expect(head[0]).toBe(615401.14); // A0388_26TEY
    expect(head[head.length - 1]).toBe(2412796.4); // A0229_26NY
  });

  it('refusals are listed by reason: 25 houseplex no_area_row (lane E rows not stored yet), A0166 x3 inherited', () => {
    const unpriced = (KEY.rows as Json[]).filter((k) => k.total === null);
    expect(unpriced.filter((k) => k.line === HOUSEPLEX && k.reason === 'no_area_row')).toHaveLength(25);
    expect(unpriced.filter((k) => k.case === 'A0166_26EYK' && k.reason === 'l3_not_evaluated:unlimited_in_arithmetic')).toHaveLength(3);
    expect(unpriced.filter((k) => k.line === SUITE && k.reason === 'no_area_row')).toHaveLength(25); // no stored suite rows in the 25-lot fixture
    expect(unpriced).toHaveLength(53);
    expect((KEY.rows as Json[]).filter((k) => k.status === 'at_least').map((k) => k.case).sort()).toEqual(['A0097_26SC', 'A0179_26EYK']);
  });
});

describe('MB-86 worked examples COST-1..COST-14 (plan v2 §5.2)', () => {
  it('COST-1 flat exact: 243.47 m2 x 4,844 = $1,179,368.68', () => {
    const l = run([house('gfa_flat_m2', { value: 243.47 })]).lines[FLAT];
    expect(l).toMatchObject({ status: 'computed', reason: null, total: 1179368.68, per_sqm: 4844, area: 243.47, area_basis: 'bylaw_gfa' });
  });
  it('COST-2 pitched exact: 482.7834 m2 = $2,338,602.79, area stored to cents', () => {
    const l = run([house('gfa_pitched_m2', { value: 482.7834, flags: ['headline:gfa_pitched_a_m2'] })]).lines[PITCHED];
    expect(l).toMatchObject({ status: 'computed', total: 2338602.79, area: 482.78, flags: ['headline:gfa_pitched_a_m2'] });
  });
  it('COST-3 headline gfa_max_m2 is priced; a headline:<row> flag is not a lower bound', () => {
    const l = run([house('gfa_max_m2', { value: 243.47, flags: ['headline:gfa_flat_m2'] })]).lines[MAX];
    expect(l).toMatchObject({ status: 'computed', total: 1179368.68 });
  });
  it('COST-4 flat with headline_lower_bound -> at_least, still priced', () => {
    const out = run([house('gfa_flat_m2', { value: 456.2776447058824, flags: ['headline_lower_bound:main_wall_shares_not_resolved'] })]);
    expect(out.lines[FLAT]).toMatchObject({ status: 'at_least', total: 2210208.91 });
    expect(out.counts.at_least).toBe(1);
  });
  it('COST-5 a not_buildable area -> not_buildable with its reason, no number', () => {
    const l = run([house('gfa_flat_m2', { status: 'not_buildable', value: null, reason: 'no_room' })]).lines[FLAT];
    expect(l).toEqual({ status: 'not_buildable', reason: 'no_room', flags: [], l3_content_sha: 'sha-detached_house-gfa_flat_m2', area_basis: 'bylaw_gfa' });
  });
  it('COST-6 absent rate -> not_evaluated/no_rate, counted no_rate and GFA-computed-cost-missing', () => {
    const out = run([house('gfa_flat_m2')], { rates: { HOUSEPLEX: RATES.HOUSEPLEX } });
    expect(out.lines[FLAT]).toMatchObject({ status: 'not_evaluated', reason: 'no_rate' });
    expect(out.lines[FLAT].total).toBeUndefined();
    expect(out.counts).toMatchObject({ no_rate: 1, gfa_computed_cost_missing: 1 });
  });
  it('COST-7 (EI-D3) the parcel premium 1.35 is NOT in the customer figure: per_sqm 4,844.00, 200 m2 = $968,800.00, rate_inputs.premium 1', () => {
    expect(run([house('gfa_flat_m2')], { premium: 1.35 }).lines[FLAT]).toMatchObject({ per_sqm: 4844, total: 968800, rate_inputs: { premium: 1 } });
  });
  it('COST-8 escalation floor: index 90 < base 100 gives x1 (never deflate); index 110 gives x1.1', () => {
    expect(run([house('gfa_flat_m2')], { index: 90 }).lines[FLAT]).toMatchObject({ total: 968800, rate_inputs: { escalation_multiplier: 1 } });
    expect(run([house('gfa_flat_m2')], { index: 110 }).lines[FLAT]).toMatchObject({ total: 1065680, per_sqm: 5328.4 });
  });
  it('COST-9 GFA refused while the rate is present -> the inherited refusal, not a price', () => {
    const out = run([house('gfa_max_m2', { status: 'not_evaluated', value: null, reason: 'unlimited_in_arithmetic' })]);
    expect(out.lines[MAX]).toMatchObject({ status: 'not_evaluated', reason: 'l3_not_evaluated:unlimited_in_arithmetic' });
    expect(out.counts).toMatchObject({ refused: 21, gfa_computed_cost_missing: 0 }); // the inherited refusal + 20 no_area_row lines (4 + the 16 of task-79)
  });
  it('COST-10 two scenarios with equal GFA -> equal cost', () => {
    const out = run([house('gfa_flat_m2', { value: 254.485 }), house('gfa_pitched_m2', { value: 254.485 })]);
    expect(out.lines[FLAT].total).toBe(out.lines[PITCHED].total);
  });
  it('COST-11 houseplex priced at HOUSEPLEX 4,306 $/m2: 300 m2 = $1,291,800.00, area confidence low', () => {
    const l = run([row('detached_houseplex', 'gfa_max_m2', { value: 300 })]).lines[HOUSEPLEX];
    expect(l).toMatchObject({ status: 'computed', total: 1291800, per_sqm: 4306, area_confidence: 'low', area_basis: 'bylaw_gfa', rate_inputs: { archetype: 'HOUSEPLEX', rate_confidence: 'medium-low' } });
  });
  it('COST-11b the rate confidence rides the line (FE-06 medium-low for HOUSEPLEX, Spec 88 §3 high for FB); the area band stays in the closed Spec 88 set', () => {
    const out = run([house('gfa_flat_m2'), row('detached_houseplex', 'gfa_max_m2', { value: 300 })]);
    expect(out.lines[HOUSEPLEX].rate_inputs.rate_confidence).toBe('medium-low');
    expect(out.lines[HOUSEPLEX].area_confidence).toBe('low');
    expect(out.lines[FLAT].rate_inputs.rate_confidence).toBe('high');
    const remapped = P.mergeScenarioLines(P.SCENARIO_COST_LINES, [{ id: FLAT, archetype: 'HOUSEPLEX', base_confidence: 'high' }]);
    expect(run([house('gfa_flat_m2')], { lines: remapped }).lines[FLAT].rate_inputs).toMatchObject({ archetype: 'HOUSEPLEX', rate_confidence: 'medium-low' });
    for (const l of Object.values(out.lines) as Json[]) if (l.area_confidence) expect(['high', 'medium', 'low']).toContain(l.area_confidence);
  });
  it('COST-12 malformed rate (cost_per_sqm not a number) -> not_evaluated/malformed_rate, counted', () => {
    const out = run([house('gfa_flat_m2')], { rates: { ...RATES, FB: { ...RATES.FB, cost_per_sqm: 'abc' } } });
    expect(out.lines[FLAT]).toMatchObject({ status: 'not_evaluated', reason: 'malformed_rate' });
    expect(out.counts).toMatchObject({ malformed_rate: 1, gfa_computed_cost_missing: 1 });
  });
  it('COST-13 houseplex: no premium (1.35 ignored -> $4,306/m2, 300 m2 = $1,291,800.00) and a lower bound is at_least', () => {
    const l = run([row('detached_houseplex', 'gfa_max_m2', { value: 300, flags: ['headline_lower_bound:x'] })], { premium: 1.35 }).lines[HOUSEPLEX];
    expect(l).toMatchObject({ status: 'at_least', per_sqm: 4306, total: 1291800 });
  });
  it('COST-14 houseplex with no stored area row -> not_evaluated/no_area_row; with no parcel_cost_lines row -> no_rate_line', () => {
    expect(run([house('gfa_flat_m2')]).lines[HOUSEPLEX]).toEqual({ status: 'not_evaluated', reason: 'no_area_row', flags: [], l3_content_sha: null, area_basis: 'bylaw_gfa' });
    const lines = P.mergeScenarioLines(P.SCENARIO_COST_LINES, DB_ROWS.slice(0, 3));
    const out = run([row('detached_houseplex', 'gfa_max_m2')], { lines });
    expect(out.lines[HOUSEPLEX]).toMatchObject({ status: 'not_evaluated', reason: 'no_rate_line' });
    expect(out.counts).toMatchObject({ no_rate: 1, gfa_computed_cost_missing: 1 });
  });
});

describe('MB-94 (b) + MB-86 suite line: COST-15, COST-16, L-1', () => {
  const suite = (over: Json = {}) => row('house_with_secondary_suite', 'gfa_max_m2', over);
  it('COST-15 suite house priced on FB: 200 m2 = $968,800.00, high area band, the Layer 3 content_sha rides the line; the headline lower bound makes it at_least', () => {
    const l = run([suite()]).lines[SUITE];
    expect(l).toMatchObject({ status: 'computed', total: 968800, per_sqm: 4844, area: 200, area_confidence: 'high', area_basis: 'bylaw_gfa', l3_content_sha: 'sha-house_with_secondary_suite-gfa_max_m2', rate_inputs: { archetype: 'FB', rate_confidence: 'high' } });
    expect(run([suite({ flags: ['headline_lower_bound:x'] })]).lines[SUITE].status).toBe('at_least');
  });
  it('COST-16 suite house: no stored row -> no_area_row; not_buildable keeps its reason; no parcel_cost_lines row -> no_rate_line', () => {
    expect(run([house('gfa_flat_m2')]).lines[SUITE]).toEqual({ status: 'not_evaluated', reason: 'no_area_row', flags: [], l3_content_sha: null, area_basis: 'bylaw_gfa' });
    expect(run([suite({ status: 'not_buildable', value: null, reason: 'narrow' })]).lines[SUITE]).toMatchObject({ status: 'not_buildable', reason: 'narrow' });
    const lines = P.mergeScenarioLines(P.SCENARIO_COST_LINES, DB_ROWS.slice(0, 4));
    expect(run([suite()], { lines }).lines[SUITE]).toMatchObject({ status: 'not_evaluated', reason: 'no_rate_line' });
  });
  it('L-1 (Spec 88 §2.7 dated note 2026-11-12): a scenario line with base high and parcels.max_build_confidence low stays high; base low stays low; the 13-line helper is unchanged', () => {
    expect(run([house('gfa_flat_m2')], { maxBuildConfidence: 'low' }).lines[FLAT].area_confidence).toBe('high');
    expect(run([row('detached_houseplex', 'gfa_max_m2', { value: 300 })], { maxBuildConfidence: 'high' }).lines[HOUSEPLEX].area_confidence).toBe('low');
    expect(P.areaConfidenceFor('high', 'low')).toBe('low');
  });
  it('EI-D3: whatever the parcel premium (null, 1.00, 1.85) the scenario figure and its stamp are the same', () => {
    const base = run([house('gfa_flat_m2')]).lines[FLAT];
    for (const premium of [1.15, 1.85]) expect(run([house('gfa_flat_m2')], { premium }).lines[FLAT]).toEqual(base);
  });
});

describe('task-79 Part A: Option 5, the garden-suite lines (RR-0937: the house on main_gfa_with_suite_sqm, the suite on suite_gfa_sqm)', () => {
  const GH = 'scenario:detached_house_garden_suite/main_gfa_with_suite_sqm';
  const GS = 'scenario:detached_house_garden_suite/suite_gfa_sqm';
  const PH = 'scenario:detached_houseplex_garden_suite/main_gfa_with_suite_sqm';
  const SH = 'scenario:house_with_secondary_suite_garden_suite/main_gfa_with_suite_sqm';
  const SS = 'scenario:house_with_secondary_suite_garden_suite/suite_gfa_sqm';
  it('G1 the detached garden-type house: main_gfa_with_suite_sqm 200 m2 on FB = $968,800.00, high', () => {
    const l = run([row('detached_house_garden_suite', 'main_gfa_with_suite_sqm')]).lines[GH];
    expect(l).toMatchObject({ status: 'computed', total: 968800, per_sqm: 4844, area: 200, area_confidence: 'high', rate_inputs: { archetype: 'FB', premium: 1, rate_confidence: 'high' } });
  });
  it('G2 the garden suite: suite_gfa_sqm 40 m2 on LANE_GARDEN = $215,280.00, rate_confidence null (no cited FE-06 word)', () => {
    const l = run([row('detached_house_garden_suite', 'suite_gfa_sqm', { value: 40 })]).lines[GS];
    expect(l).toMatchObject({ status: 'computed', total: 215280, per_sqm: 5382, area: 40, area_confidence: 'high', rate_inputs: { archetype: 'LANE_GARDEN', rate_confidence: null } });
  });
  it('G3 the houseplex garden-type house: 300 m2 on HOUSEPLEX = $1,291,800.00, area_confidence low', () => {
    const l = run([row('detached_houseplex_garden_suite', 'main_gfa_with_suite_sqm', { value: 300 })]).lines[PH];
    expect(l).toMatchObject({ status: 'computed', total: 1291800, per_sqm: 4306, area_confidence: 'low', rate_inputs: { archetype: 'HOUSEPLEX' } });
  });
  it('G4 the suite-house garden-type house on FB; its suite on LANE_GARDEN', () => {
    const out = run([row('house_with_secondary_suite_garden_suite', 'main_gfa_with_suite_sqm'), row('house_with_secondary_suite_garden_suite', 'suite_gfa_sqm', { value: 40 })]);
    expect(out.lines[SH]).toMatchObject({ status: 'computed', total: 968800, rate_inputs: { archetype: 'FB' } });
    expect(out.lines[SS]).toMatchObject({ status: 'computed', total: 215280, rate_inputs: { archetype: 'LANE_GARDEN' } });
  });
  it('G5 the basis lock (RR-0937): with main_gfa_with_suite_sqm 180, main_gfa_without_suite_sqm 250 and gfa_max_m2 260 on one add-on type, the house line area is 180', () => {
    const bt = 'detached_house_garden_suite';
    const l = run([row(bt, 'main_gfa_with_suite_sqm', { value: 180 }), row(bt, 'main_gfa_without_suite_sqm', { value: 250 }), row(bt, 'gfa_max_m2', { value: 260 })]).lines[GH];
    expect(l).toMatchObject({ area: 180, total: 871920 });
    expect(P.SCENARIO_COST_LINES.some((x: Json) => x.buildingType.endsWith('_garden_suite') && ['gfa_max_m2', 'main_gfa_without_suite_sqm'].includes(x.fieldId))).toBe(false);
  });
  it('G6 a suite row not_evaluated with reason no_room_for_suite_3m_minimum gives l3_not_evaluated:no_room_for_suite_3m_minimum and no number', () => {
    const l = run([row('detached_house_garden_suite', 'suite_gfa_sqm', { status: 'not_evaluated', value: null, reason: 'no_room_for_suite_3m_minimum' })]).lines[GS];
    expect(l).toMatchObject({ status: 'not_evaluated', reason: 'l3_not_evaluated:no_room_for_suite_3m_minimum' });
    expect(l.total).toBeUndefined();
  });
  it('G7 the parcel premium 1.35 is ignored on the garden lines', () => {
    const rows = [row('detached_house_garden_suite', 'main_gfa_with_suite_sqm'), row('detached_house_garden_suite', 'suite_gfa_sqm', { value: 40 })];
    const out = run(rows, { premium: 1.35 });
    expect(out.lines[GH]).toMatchObject({ total: 968800, rate_inputs: { premium: 1 } });
    expect(out.lines[GS]).toMatchObject({ total: 215280, rate_inputs: { premium: 1 } });
  });
});

describe('task-79 Part R: Option 7, the six renovation lines (RR-0944; joined task-208)', () => {
  const BACK = 'scenario:renovation_addition/reno_back_gfa_m2';
  const BACK_UP = 'scenario:renovation_addition/reno_addition_gfa_m2';
  const EXPAND = 'scenario:renovation_expand/reno_expand_gain_m2';
  const GUT = 'scenario:renovation_interior/reno_existing_gfa_m2';
  const BFIN = 'scenario:renovation_basement_finish/reno_basement_finish_m2';
  const BUND = 'scenario:renovation_basement_underpinned/reno_basement_underpinned_m2';
  const R_IDS = [BACK, BACK_UP, EXPAND, GUT, BFIN, BUND];
  it('R1 Back prices reno_back_gfa_m2 30 m2 on ADD = $129,180.00; Back and up prices reno_addition_gfa_m2 50 m2 = $215,300.00; reno_total_after_m2 is priced by no line', () => {
    const bt = 'renovation_addition';
    const out = run([row(bt, 'reno_back_gfa_m2', { value: 30 }), row(bt, 'reno_addition_gfa_m2', { value: 50 }), row(bt, 'reno_total_after_m2', { value: 200 })]);
    expect(out.lines[BACK]).toMatchObject({ status: 'computed', total: 129180, area: 30, area_confidence: 'medium', rate_inputs: { archetype: 'ADD', rate_confidence: null } });
    expect(out.lines[BACK_UP]).toMatchObject({ status: 'computed', total: 215300, area: 50 });
    expect(Object.keys(out.lines).some((k) => k.endsWith('/reno_total_after_m2'))).toBe(false);
    expect(Object.values(out.lines).some((l) => (l as Json).area === 200)).toBe(false);
  });
  // task-191 (MB-121, RR-1022 Q4, named re-pin): Back is capped by the floor-space limits in the catalogue row itself, so the row Back prices is
  // the capped size; was "R1b a cap binds (reno_back_gfa_m2 90, reno_addition_gfa_m2 60): Back prices its uncapped 90 m2 = $387,540.00 (the Spec 88 note basis)"
  it('R1b each row priced on its own (reno_back_gfa_m2 60, reno_addition_gfa_m2 90): Back prices its capped 60 m2 = $258,360.00 (RR-1022 Q4), Back and up its 90 m2 = $387,540.00', () => {
    const bt = 'renovation_addition';
    const out = run([row(bt, 'reno_back_gfa_m2', { value: 60 }), row(bt, 'reno_addition_gfa_m2', { value: 90 })]);
    expect(out.lines[BACK]).toMatchObject({ total: 258360, area: 60 });
    expect(out.lines[BACK_UP]).toMatchObject({ total: 387540, area: 90 });
  });
  it('R2 Expand envelope: renovation_expand reno_expand_gain_m2 80 m2 on ADD = $344,480.00', () => {
    expect(run([row('renovation_expand', 'reno_expand_gain_m2', { value: 80 })]).lines[EXPAND]).toMatchObject({ status: 'computed', total: 344480, rate_inputs: { archetype: 'ADD' } });
  });
  it('R3 Gut job: renovation_interior reno_existing_gfa_m2 150 m2 on INT = $484,350.00, low band', () => {
    expect(run([row('renovation_interior', 'reno_existing_gfa_m2', { value: 150 })]).lines[GUT]).toMatchObject({ status: 'computed', total: 484350, per_sqm: 3229, area_confidence: 'low', rate_inputs: { archetype: 'INT' } });
  });
  it('R4 Basement renovation: renovation_basement_finish 60 m2 on BAS = $45,180.00', () => {
    expect(run([row('renovation_basement_finish', 'reno_basement_finish_m2', { value: 60 })]).lines[BFIN]).toMatchObject({ status: 'computed', total: 45180, per_sqm: 753, rate_inputs: { archetype: 'BAS' } });
  });
  it('R5 Basement underpinning: renovation_basement_underpinned 60 m2 on BAS_UNDERPIN = $96,900.00', () => {
    expect(run([row('renovation_basement_underpinned', 'reno_basement_underpinned_m2', { value: 60 })]).lines[BUND]).toMatchObject({ status: 'computed', total: 96900, per_sqm: 1615, rate_inputs: { archetype: 'BAS_UNDERPIN' } });
  });
  it('R6 a row not_applicable with reason vacant_lot gives l3_not_applicable:vacant_lot and no number', () => {
    const l = run([row('renovation_interior', 'reno_existing_gfa_m2', { status: 'not_applicable', value: null, reason: 'vacant_lot' })]).lines[GUT];
    expect(l).toMatchObject({ status: 'not_evaluated', reason: 'l3_not_applicable:vacant_lot' });
    expect(l.total).toBeUndefined();
  });
  it('R7 a lot with stored detached rows and no renovation rows (no owner record) gives every R line no_area_row', () => {
    const out = run([house('gfa_max_m2'), house('gfa_flat_m2')]);
    for (const id of R_IDS) expect(out.lines[id], id).toEqual({ status: 'not_evaluated', reason: 'no_area_row', flags: [], l3_content_sha: null, area_basis: 'bylaw_gfa' });
  });
  it('R8 a planted renovation_basement_new row yields no line; no SCENARIO_COST_LINES id names renovation_basement_new (RR-0944)', () => {
    const out = run([row('renovation_basement_new', 'reno_basement_new_m2', { value: 70 })]);
    expect(Object.keys(out.lines).some((k) => k.includes('renovation_basement_new'))).toBe(false);
    expect(P.SCENARIO_COST_LINES.some((x: Json) => x.id.includes('renovation_basement_new'))).toBe(false);
  });
});

describe('task-79 Part H: the other roof form of Options 3 and 4 (RR-0631, RR-0794)', () => {
  it('H1 detached_houseplex gfa_flat_m2 300 m2 on HOUSEPLEX = $1,291,800.00, low', () => {
    const l = run([row('detached_houseplex', 'gfa_flat_m2', { value: 300 })]).lines['scenario:detached_houseplex/gfa_flat_m2'];
    expect(l).toMatchObject({ status: 'computed', total: 1291800, area_confidence: 'low', rate_inputs: { archetype: 'HOUSEPLEX' } });
  });
  it('H2 house_with_secondary_suite gfa_pitched_m2 200 m2 on FB = $968,800.00', () => {
    const l = run([row('house_with_secondary_suite', 'gfa_pitched_m2')]).lines['scenario:house_with_secondary_suite/gfa_pitched_m2'];
    expect(l).toMatchObject({ status: 'computed', total: 968800, area_confidence: 'high', rate_inputs: { archetype: 'FB' } });
  });
  it('H4 house_with_secondary_suite gfa_flat_m2 200 m2 on FB = $968,800.00', () => {
    const l = run([row('house_with_secondary_suite', 'gfa_flat_m2')]).lines['scenario:house_with_secondary_suite/gfa_flat_m2'];
    expect(l).toMatchObject({ status: 'computed', total: 968800, area_confidence: 'high', rate_inputs: { archetype: 'FB' } });
  });
  it('H3 a not_buildable pitched row keeps its reason and has no number', () => {
    const l = run([row('detached_houseplex', 'gfa_pitched_m2', { status: 'not_buildable', value: null, reason: 'narrow' })]).lines['scenario:detached_houseplex/gfa_pitched_m2'];
    expect(l).toMatchObject({ status: 'not_buildable', reason: 'narrow' });
    expect(l.total).toBeUndefined();
  });
});

describe('task-79 every part: rates, the structural lock and the stored cost menu', () => {
  it('each new row names an archetype inserted by migration 205 or 298 (one live table)', () => {
    const dir = path.join(ROOT, 'migrations');
    const sql = ['205_archetype_cost_rates.sql', '298_mb86_scenario_cost_lines.sql'].map((n) => fs.readFileSync(path.join(dir, n), 'utf8')).join('\n');
    for (const r of NEW_ROWS) expect(new RegExp(`'${r.archetype}',\\s+\\d`).test(sql), r.archetype).toBe(true);
  });
  it('structural lock: id = scenario:<buildingType>/<fieldId>; the 21 ids are unique; each new pair is a stored field', () => {
    const ids = P.SCENARIO_COST_LINES.map((l: Json) => l.id);
    expect(ids).toHaveLength(21);
    expect(new Set(ids).size).toBe(21);
    for (const l of P.SCENARIO_COST_LINES as Json[]) expect(l.id).toBe(`scenario:${l.buildingType}/${l.fieldId}`);
    expect(ids.slice(5)).toEqual(NEW_IDS);
    const cat = readJson('scripts/seeds/bylaw/layer3-catalogue.json').rows as Json[];
    const types = readJson('scripts/seeds/bylaw/building-types.json');
    const gardenTypes = new Set((types.rows as Json[]).filter((t) => t.structure === 'garden_suite').map((t) => t.id));
    const gardenFields = new Set([types.split.outputs.main_with.id, types.split.outputs.suite_gfa.id]); // building-types.json :171, :174
    expect([...gardenFields].sort()).toEqual(['main_gfa_with_suite_sqm', 'suite_gfa_sqm']);
    for (const l of (P.SCENARIO_COST_LINES as Json[]).slice(5)) {
      if (gardenTypes.has(l.buildingType)) { expect(gardenFields.has(l.fieldId), l.id).toBe(true); continue; }
      const c = cat.find((r) => r.id === l.fieldId);
      expect(c, l.id).toBeDefined();
      expect(c!.building_type, l.id).toContain(l.buildingType);
    }
  });
  it('no report-page.json part with a field names a report-v2.decl.json field whose source is parcels:parcel_cost_menu (green today; red on a planted total or area)', () => {
    const decl = readJson('scripts/surfaces/_schema/report-v2.decl.json');
    const menuNames = new Set<string>();
    const paths: string[] = [];
    const walkDecl = (o: unknown): void => {
      if (Array.isArray(o)) { o.forEach(walkDecl); return; }
      if (!o || typeof o !== 'object') return;
      const r = o as Json;
      if (r.source === 'parcels:parcel_cost_menu' && typeof r.name === 'string') { menuNames.add(r.name); paths.push(String(r.path)); }
      for (const v of Object.values(r)) walkDecl(v);
    };
    walkDecl(decl);
    expect(paths).toEqual(expect.arrayContaining(['parcel.costMenu.menu.garden_suite.total', 'parcel.costMenu.menu.laneway_suite.total']));
    const boundMenuFields = (page: unknown): string[] => {
      const hits: string[] = [];
      const walk = (o: unknown): void => {
        if (Array.isArray(o)) { o.forEach(walk); return; }
        if (!o || typeof o !== 'object') return;
        const r = o as Json;
        if (typeof r.field === 'string' && menuNames.has(r.field)) hits.push(r.field);
        for (const v of Object.values(r)) walk(v);
      };
      walk(page);
      return hits;
    };
    const page = readJson('scripts/surfaces/_schema/report-page.json');
    expect(boundMenuFields(page)).toEqual([]);
    for (const field of ['total', 'area']) {
      const planted = { ...page, sections: [...(page.sections as Json[]), { parts: [{ role: 'planted', field }] }] };
      expect(boundMenuFields(planted)).toEqual([field]);
    }
  });
});

describe('migrations 298 + 317 + 343 carry exactly the SCENARIO_COST_LINES ids (parity)', () => {
  it('the scenario: ids inserted by the three migration files equal the structural ids, in set terms', () => {
    const dir = path.join(ROOT, 'migrations');
    const sql = ['298_mb86_scenario_cost_lines.sql', '317_mb86_suite_scenario_cost_line.sql', '343_mb86_scenario_cost_lines_inc5_inc6.sql'].map((n) => fs.readFileSync(path.join(dir, n), 'utf8')).join('\n');
    const ids = [...sql.matchAll(/^\s*\('(scenario:[^']+)',/gm)].map((m) => m[1]).sort();
    expect(ids).toEqual(P.SCENARIO_COST_LINES.map((l: Json) => l.id).sort());
  });
});

describe('MB-86 locks (plan v2 §5.3)', () => {
  const ALL = [house('gfa_max_m2', { value: 312.5 }), house('gfa_flat_m2', { value: 0 }), house('gfa_pitched_m2', { status: 'not_modelled', value: null, reason: 'r' }), row('detached_houseplex', 'gfa_max_m2', { value: 410.2 })];

  it('every scenario has a cost or a stated reason: all lines present, each with a total or a non-empty reason', () => {
    for (const premium of [1, 1.15, 1.85]) {
      const out = run(ALL, { premium });
      expect(Object.keys(out.lines).sort()).toEqual([FLAT, MAX, PITCHED, HOUSEPLEX, SUITE, ...NEW_IDS].sort());
      for (const [id, l] of Object.entries(out.lines) as [string, Json][]) {
        const priced = typeof l.total === 'number';
        expect(priced || (typeof l.reason === 'string' && l.reason.length > 0) || l.status === 'not_modelled', id).toBe(true);
        expect(['computed', 'at_least', 'not_evaluated', 'not_buildable', 'not_modelled'], id).toContain(l.status);
      }
    }
  });
  it('a parcel with no stored Layer 3 rows gets no scenario line at all (no menu churn outside the Layer 3 population)', () => {
    expect(run(null).lines).toEqual({});
  });
  it('identity, positivity and the basis invariant (D-13, EI-D3): per_sqm / (rate x adj x esc) equals 1 whatever the parcel premium', () => {
    for (const premium of [1, 1.15, 1.35, 1.6, 1.85]) {
      const out = run(ALL, { premium });
      for (const l of Object.values(out.lines) as Json[]) {
        if (typeof l.total !== 'number') continue;
        expect(l.total).toBeGreaterThan(0);
        expect(l.per_sqm).toBeGreaterThan(0);
        expect(Math.abs(l.total / l.area - l.per_sqm)).toBeLessThanOrEqual(0.01);
        const ri = l.rate_inputs;
        const ratio = l.per_sqm / (ri.cost_per_sqm * ri.adjustment_factor * ri.escalation_multiplier);
        expect(Math.abs(ratio - 1)).toBeLessThanOrEqual(0.01);
        expect(ri.premium).toBe(1);
      }
    }
  });
  it('status parity: each line status and flags follow the area row (computed -> computed/at_least; others carry no number)', () => {
    const out = run(ALL);
    expect(out.lines[MAX].status).toBe('computed');
    expect(out.lines[FLAT]).toMatchObject({ status: 'not_evaluated', reason: 'area_not_priceable' });
    expect(out.lines[PITCHED]).toMatchObject({ status: 'not_modelled', reason: 'r' });
    expect(out.lines[PITCHED].total).toBeUndefined();
    expect(out.counts).toMatchObject({ priced: 2, refused: 18, not_modelled: 1, gfa_computed_cost_missing: 1 }); // refused = the area_not_priceable flat line + the suite no_area_row + the 16 no_area_row lines of task-79
  });
  it('coherence: a scenario total above the coa_build total by more than $1 carries l3_envelope_exceeds_old_coa and is counted; at or within $1 it does not', () => {
    const r = [house('gfa_flat_m2', { value: 200, flags: ['b', 'a'] })]; // total 968,800
    const over = run(r, { coaTotal: 968798.99 });
    expect(over.lines[FLAT].flags).toEqual(['a', 'b', 'l3_envelope_exceeds_old_coa']);
    expect(over.counts.exceed_coa).toBe(1);
    expect(run(r, { coaTotal: 968799 }).lines[FLAT].flags).toEqual(['a', 'b']);
    expect(run(r, { coaTotal: null }).counts.exceed_coa).toBe(0);
  });
  it('determinism: the same rows in any order give the same lines; the stamp carries the area row content_sha', () => {
    const a = run(ALL);
    const b = run([...ALL].reverse());
    expect(b).toEqual(a);
    expect(a.lines[MAX].l3_content_sha).toBe('sha-detached_house-gfa_max_m2');
  });
  it('mergeScenarioLines: an unknown scenario: id halts; a duplicate halts; config is required', () => {
    expect(() => P.mergeScenarioLines(P.SCENARIO_COST_LINES, [...DB_ROWS, { id: 'scenario:x/y', archetype: 'FB', base_confidence: 'high' }])).toThrow(/unknown to SCENARIO_COST_LINES: scenario:x\/y/);
    expect(() => P.mergeScenarioLines(P.SCENARIO_COST_LINES, [DB_ROWS[0], DB_ROWS[0]])).toThrow(/duplicate/);
    expect(() => P.buildScenarioCostLines({}, [], RATES, 100, { scenarioLines: LINES })).toThrow(/requires opts.config/);
  });
  it('the 13 existing lines are untouched: PARCEL_COST_LINES has no scenario: id, and scenario ids are disjoint', () => {
    expect(P.PARCEL_COST_LINES).toHaveLength(13);
    expect(P.PARCEL_COST_LINES.some((l: Json) => String(l.id).startsWith('scenario:'))).toBe(false);
    const ids = P.SCENARIO_COST_LINES.map((l: Json) => l.id);
    expect(ids).toHaveLength(21);
    expect(ids.slice(0, 5)).toEqual([MAX, FLAT, PITCHED, HOUSEPLEX, SUITE]);
  });
});
