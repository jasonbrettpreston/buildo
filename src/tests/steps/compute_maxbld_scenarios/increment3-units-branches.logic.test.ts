// SPEC LINK: docs/specs/01-pipeline/69a_mcbylaw_register.md M-72 (a Layer 3 row is an expression over declared names; existing grammar only),
//            M-496 (the circulation share 0.10 and the minimum unit size 30 m2 net), M-481 (a reading row carries its confidence), R3-01
//
// MB-27 increment 3 · lane E · E8 · RED FIRST. Operator 2026-11-08 (late): units form (i), existing grammar only (no new DSL construct, no
// evaluator move); inc3 plan-delta.md "branch-lock red tests". Lane T: every golden lot reaches units = 4, so each branch is locked here by
// hand arithmetic on a small fixture, not by a golden lot. Settings: circulation share 0.10 (livable = 0.9 x floor area), minimum unit 30 m2
// net, cap 4 (units_max). Floors counted: min(wall_storeys; storeys_max) full floors at footprint_max_m2, storeys_above_wall at setback_plate_m2
// (flat form) or the counted attic (pitched form), and the basement at the footprint (DL-17 (i) a).
import { describe, expect, it, beforeAll } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import { goldenLots, parcelInput, seeds as goldenSeeds } from './golden25-harness';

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
  layer2Options: readJson('scripts/seeds/bylaw/layer2-scope.json').options,
});
const num = (value: number, clause = 'c'): Json => ({ s: 'applies', kind: 'number', value, clause });

describe('MB-27 increment 3 E8 (units form (i)): the area count, the cap, bedrooms and per-unit area, by branch', () => {
  let R: Json;
  let SEEDS: Json;
  beforeAll(() => {
    R = req(path.join(ROOT, 'scripts/lib/compute/maxbld/rows.js')) as Json;
    SEEDS = loadSeeds();
  });

  const inputs = (rows: Json, bedrooms = 12): Json => ({
    seeds: SEEDS,
    buildingType: 'detached_houseplex',
    geometry: { lot_area_m2: 400 },
    rows: { storeys_max: { value: 3 }, units_max: { value: 4 }, setback_plate_m2: { value: 0 }, attic_counted_a_m2: { value: 0 }, attic_counted_b_m2: { value: 0 }, ...rows },
    l2: { bedrooms: num(bedrooms) },
    neighbours: { bt_units: 4 },
  });
  const pick = (list: Json[], id: string): Json => list.find((r: Json) => r.row === id) as Json;

  // (a) min() below the cap: F = 40, 2 wall storeys, nothing above: floor(0.9 x 40 / 30) = 1 per floor, 2 floors + the basement = 3.
  const A = (): Json => inputs({ footprint_max_m2: { value: 40 }, wall_storeys: { value: 2 }, storeys_above_wall: { value: 0 }, gfa_max_m2: { value: 101 } });
  // (b) the cap: F = 100: 3 per floor x 2 + 1 (plate 60 m2: floor(54 / 30)) + 3 (basement) = 10, clamped to 4.
  const B = (): Json => inputs({ footprint_max_m2: { value: 100 }, wall_storeys: { value: 2 }, storeys_above_wall: { value: 1 }, setback_plate_m2: { value: 60 }, gfa_max_m2: { value: 260 } });

  it('(a) the area count below the cap wins: units = 3, not 4', () => {
    const u = pick(R.runAllRows(A()), 'unit_count');
    expect([u.status, u.value]).toEqual(['computed', 3]);
  });

  it('(b) the cap clamps: the area count is 10 and units = 4', () => {
    const u = pick(R.runAllRows(B()), 'unit_count');
    expect([u.status, u.value]).toEqual(['computed', 4]);
  });

  it('(c) bedrooms with units <> 4 is not_evaluated with its reason (R3-01), never a number', () => {
    const b = pick(R.runAllRows(A()), 'houseplex_bedrooms');
    expect(b.status).toBe('not_evaluated');
    expect(String(b.reason)).toMatch(/units/);
    expect(b.value).toBeNull();
  });

  it('(d) units = 4 shows the stored Layer 2 bedrooms', () => {
    const b = pick(R.runAllRows(B()), 'houseplex_bedrooms');
    expect([b.status, b.value]).toEqual(['computed', 12]);
  });

  it('per-unit area (3a): 0.9 x (headline GFA + basement F) / units, unrounded', () => {
    const p = pick(R.runAllRows(A()), 'unit_area_m2');
    expect(p.status).toBe('computed');
    expect(p.value).toBeCloseTo((0.9 * (101 + 40)) / 3, 9); // 42.3
  });

  it('the house type carries none of the houseplex rows (no detached_house cell moves)', () => {
    const ids = R.runAllRows({ ...A(), buildingType: 'detached_house' }).map((r: Json) => r.row);
    for (const id of ['unit_count', 'houseplex_bedrooms', 'unit_area_m2', 'basement_units', 'basement_livable_m2']) expect(ids).not.toContain(id);
  });
});
// MB-118 (task-508, RR-0758, RR-0763, RR-0769 item 2) · RED FIRST. Spec 78:852: "A houseplex needs at least 2 units ... Fewer makes the row
// `not_buildable:800.50(181)`"; Spec 131 LC-65: houseplex_min_units = 2 is a pinned logic variable. The floor is the second revision of the
// principal envelope field gfa_max_m2 (increment 3, behind formula:unit_count:increment_3); its else branch is the increment-2 expression
// verbatim. A unit count that is not evaluated drops out of best_of, so the floor is taken as not holding (Spec 133 m.169). Every below-2
// input is a planted fixture, never a named lot. Settings: circulation share 0.10, minimum unit 30 m2 net (livable = 0.9 x floor area).
const FLOOR = 'formula:unit_count:increment_3';
const FLOOR_OFF = { [FLOOR]: 'off' };
const FLOOR_EXPR = 'if(bt_units > lv(houseplex_min_units) and best_of(lv(houseplex_min_units) − unit_count; 0 units) > 0 units; 0 m2; best_of(gfa_flat_m2; gfa_pitched_a_m2; gfa_pitched_b_m2; ceiling: min(storeys_max × footprint_max_m2; l2(fsi) × lot_area_m2; l2(gfa_m2))))';
const ELSE_OF = (expr: string): string => expr.slice(expr.indexOf('best_of(gfa_flat_m2'), -1);

describe('MB-118 the houseplex unit floor on gfa_max_m2 (800.50(181)), behind formula:unit_count:increment_3', () => {
  let R: Json;
  let C: Json;
  let SEEDS: Json;
  beforeAll(() => {
    R = req(path.join(ROOT, 'scripts/lib/compute/maxbld/rows.js')) as Json;
    C = req(path.join(ROOT, 'scripts/lib/compute/maxbld/catalogue.js')) as Json;
    SEEDS = loadSeeds();
  });
  const clone = (x: Json): Json => JSON.parse(JSON.stringify(x)) as Json;
  const view = (r: Json): Json => ({ status: r.status, value: r.value, reason: r.reason, flags: [...(r.flags || [])].sort(), clauses: [...(r.clauses || [])].sort() });
  const inp = (rows: Json, extra: Json = {}): Json => ({
    seeds: SEEDS,
    buildingType: 'detached_houseplex',
    geometry: { lot_area_m2: 400 },
    rows: { storeys_max: { value: 3 }, units_max: { value: 4 }, setback_plate_m2: { value: 0 }, attic_counted_a_m2: { value: 0 }, attic_counted_b_m2: { value: 0 }, ...rows },
    l2: { bedrooms: num(12), fsi: num(1, 'fsi-c') },
    neighbours: { bt_units: 4 },
    ...extra,
  });
  // the planted 0-unit fixture: F = 30, 2 wall storeys, nothing above: floor(0.9 x 30 / 30) = 0 per floor and in the basement; the three
  // headline candidates are injected so gfa_max_m2 is computed: best_of(60; 55; 50; ceiling: min(3 x 30; 1 x 400)) = 60
  const ZERO = (extra: Json = {}): Json => inp({ footprint_max_m2: { value: 30 }, wall_storeys: { value: 2 }, storeys_above_wall: { value: 0 }, gfa_flat_m2: { value: 60 }, gfa_pitched_a_m2: { value: 55 }, gfa_pitched_b_m2: { value: 50 } }, extra);
  // the planted 1-unit fixture (case A of this file, F = 40, with units_max injected 1; 2 with units_max 2): best_of(80; 75; 70; ceiling 120) = 80
  const UNITS = (n: number, extra: Json = {}): Json => inp({ footprint_max_m2: { value: 40 }, wall_storeys: { value: 2 }, storeys_above_wall: { value: 0 }, units_max: { value: n }, gfa_flat_m2: { value: 80 }, gfa_pitched_a_m2: { value: 75 }, gfa_pitched_b_m2: { value: 70 } }, extra);
  const all = (i: Json): Map<string, Json> => new Map(R.runAllRows(i).map((r: Json) => [r.row, r]));

  it('(e) the planted 0-unit fixture, switch on: gfa_max_m2 not_buildable, reason null, clauses exactly [800.50(181)]; unit_area_m2 the same; unit_count computed 0', () => {
    const m = all(ZERO());
    const g = m.get('gfa_max_m2') as Json;
    expect([g.status, g.reason, g.value, g.clauses]).toEqual(['not_buildable', null, null, ['800.50(181)']]);
    const a = m.get('unit_area_m2') as Json;
    expect([a.status, a.clauses]).toEqual(['not_buildable', ['800.50(181)']]);
    const u = m.get('unit_count') as Json;
    expect([u.status, u.value]).toEqual(['computed', 0]);
  });

  it('(e) switch off, the same fixture: today\'s rows: gfa_max_m2 computed 60 and unit_area_m2 not_evaluated division_by_zero (a status, not a throw)', () => {
    const m = all(ZERO({ switches: FLOOR_OFF }));
    expect([(m.get('gfa_max_m2') as Json).status, (m.get('gfa_max_m2') as Json).value]).toEqual(['computed', 60]);
    expect([(m.get('unit_area_m2') as Json).status, (m.get('unit_area_m2') as Json).reason]).toEqual(['not_evaluated', 'division_by_zero']);
  });

  it('(e) the planted 1-unit fixture (units_max 1): the same not_buildable [800.50(181)], unit_count computed 1; at 2 units the headline equals the switch-off value', () => {
    const m = all(UNITS(1));
    const g = m.get('gfa_max_m2') as Json;
    expect([g.status, g.reason, g.clauses]).toEqual(['not_buildable', null, ['800.50(181)']]);
    expect([(m.get('unit_area_m2') as Json).status, (m.get('unit_area_m2') as Json).clauses]).toEqual(['not_buildable', ['800.50(181)']]);
    expect([(m.get('unit_count') as Json).status, (m.get('unit_count') as Json).value]).toEqual(['computed', 1]);
    const two = R.runRow('gfa_max_m2', UNITS(2));
    expect(view(two)).toEqual(view(R.runRow('gfa_max_m2', UNITS(2, { switches: FLOOR_OFF }))));
    expect([two.status, two.value]).toEqual(['computed', 80]);
    expect(two.switches).toContainEqual({ id: FLOOR, state: 'on' });
  });

  it('(f) all three unit rows not evaluated: unit_count carries the reason, and the floor does not hold (m.169): the headline equals its switch-off value', () => {
    const R1 = 'missing_input:fixture_r';
    const ne = { status: 'not_evaluated', reason: R1 };
    const f = (extra: Json): Json => ZERO({ ...extra, rows: { ...ZERO().rows, units_flat: ne, units_pitched_a: ne, units_pitched_b: ne } });
    const u = R.runRow('unit_count', f({}));
    expect([u.status, u.reason]).toEqual(['not_evaluated', R1]);
    const on = R.runRow('gfa_max_m2', f({}));
    expect(view(on)).toEqual(view(R.runRow('gfa_max_m2', f({ switches: FLOOR_OFF }))));
    expect(on.status).not.toBe('not_evaluated');
    expect(on.switches).toContainEqual({ id: FLOOR, state: 'on' });
  });

  it('(g) switch off equals today over the golden houseplex lots and the planted fixture; the switches differ by the one consulted entry', () => {
    const today = (s: Json): Json => {
      const t = clone(s);
      const row = t.catalogue.rows.find((r: Json) => r.id === 'gfa_max_m2');
      row.revisions = row.revisions.filter((v: Json) => v.switch !== FLOOR);
      return t;
    };
    const G = goldenSeeds();
    const T = today(G);
    const bt = G.buildingTypes.rows.find((r: Json) => r.id === 'detached_houseplex');
    const cases: Array<[string, Json, Json]> = [];
    for (const [name, lot] of goldenLots()) {
      const i = parcelInput(lot, bt);
      cases.push([name, { ...i, seeds: G, switches: FLOOR_OFF }, { ...i, seeds: T }]);
    }
    cases.push(['planted-0', { ...ZERO(), switches: FLOOR_OFF }, { ...ZERO(), seeds: today(SEEDS) }]);
    for (const [name, off, base] of cases) {
      const a = new Map<string, Json>(R.runAllRows(off).map((r: Json) => [r.row, r]));
      const b = new Map<string, Json>(R.runAllRows(base).map((r: Json) => [r.row, r]));
      expect([...a.keys()], name).toEqual([...b.keys()]);
      for (const [id, ra] of a) {
        const rb = b.get(id) as Json;
        expect({ ...view(ra), trace: ra.trace }, `${name}/${id}`).toEqual({ ...view(rb), trace: rb.trace });
        if (id === 'gfa_max_m2') expect(ra.switches, `${name}/${id}`).toEqual([{ id: FLOOR, state: 'off' }, ...rb.switches]);
        else expect(ra.switches, `${name}/${id}`).toEqual(rb.switches);
      }
    }
  });

  it('(h) the guard: the house and suite headlines keep their values on the golden lots and never read unit_count', () => {
    const G = goldenSeeds();
    for (const id of ['detached_house', 'house_with_secondary_suite']) {
      const bt = G.buildingTypes.rows.find((r: Json) => r.id === id);
      for (const [name, lot] of goldenLots()) {
        const i = { ...parcelInput(lot, bt), seeds: G };
        const on = R.runRow('gfa_max_m2', i);
        expect(view(on), `${id}/${name}`).toEqual(view(R.runRow('gfa_max_m2', { ...i, switches: FLOOR_OFF })));
        expect(JSON.stringify(on.trace), `${id}/${name}`).not.toContain('unit_count');
      }
    }
  });

  it('(h) the stated clause move: a house headline that is not_buildable from a zero value cites 800.50(181) from the revision instead of 10.20.40.40(1)', () => {
    const house = (extra: Json = {}): Json => ({
      seeds: SEEDS, buildingType: 'detached_house', geometry: { lot_area_m2: 400 },
      rows: { storeys_max: { value: 3 }, footprint_max_m2: { value: 30 }, gfa_flat_m2: { value: 0 }, gfa_pitched_a_m2: { value: 0 }, gfa_pitched_b_m2: { value: 0 } },
      l2: { fsi: num(1, 'fsi-c') }, neighbours: { bt_units: 1 }, ...extra,
    });
    const on = R.runRow('gfa_max_m2', house());
    const off = R.runRow('gfa_max_m2', house({ switches: FLOOR_OFF }));
    expect([on.status, off.status]).toEqual(['not_buildable', 'not_buildable']);
    expect([...off.clauses].sort()).toEqual(['10.20.40.40(1)', 'fsi-c']);
    expect([...on.clauses].sort()).toEqual(['800.50(181)', 'fsi-c']);
  });

  it('(h) the guard holds on exactly the two houseplex types: bt_units above the stored minimum', () => {
    const min = SEEDS.logicVariables.houseplex_min_units?.default;
    expect(min).toBe(2);
    expect(SEEDS.buildingTypes.rows.filter((r: Json) => r.units > min).map((r: Json) => r.id).sort()).toEqual(['detached_houseplex', 'detached_houseplex_garden_suite']);
  });

  it('(h) no bt_units fact: with no units cap the headline keeps today\'s value; with units_max injected below 2 it is not_evaluated missing_input:bt_units', () => {
    const noFact = (rows: Json): Json => { const i = ZERO(); delete i.neighbours; i.rows = { ...i.rows, ...rows }; return i; };
    const bare = noFact({});
    delete bare.rows.units_max;
    expect(view(R.runRow('gfa_max_m2', bare))).toEqual(view(R.runRow('gfa_max_m2', { ...bare, switches: FLOOR_OFF })));
    const one = R.runRow('gfa_max_m2', noFact({ units_max: { value: 1 } }));
    expect([one.status, one.reason]).toEqual(['not_evaluated', 'missing_input:bt_units']);
  });

  it('(h) RR-0769 item 2: the houseplex garden-suite type carries the floor; Option 5 (detached_house_garden_suite) does not move', () => {
    const hgs = ZERO({ buildingType: 'detached_houseplex_garden_suite' });
    for (const id of ['gfa_max_m2', 'addon_main_gfa_m2']) {
      const r = R.runRow(id, hgs);
      expect([id, r.status, r.reason, r.clauses]).toEqual([id, 'not_buildable', null, ['800.50(181)']]);
    }
    const o5 = ZERO({ buildingType: 'detached_house_garden_suite', neighbours: { bt_units: 1 } });
    for (const id of ['gfa_max_m2', 'addon_main_gfa_m2']) expect(view(R.runRow(id, o5)), id).toEqual(view(R.runRow(id, { ...o5, switches: FLOOR_OFF })));
  });

  it('(h) binding note (2): the LC-33 gain is taken only for a type that names a base_type (building-types.json gain; the compute library gainRows skips any other), so the houseplex garden-suite type has no gain row to move', () => {
    expect(SEEDS.buildingTypes.rows.filter((r: Json) => typeof r.base_type === 'string').map((r: Json) => [r.id, r.base_type])).toEqual([['house_with_secondary_suite', 'detached_house']]);
  });

  it('(i) the golden 25 key: every computed golden houseplex unit_count is 4, and A0166 is not evaluated in units and gfa', () => {
    const G = goldenSeeds();
    const bt = G.buildingTypes.rows.find((r: Json) => r.id === 'detached_houseplex');
    const seen: string[] = [];
    for (const [name, lot] of goldenLots()) {
      const m = new Map<string, Json>(R.runAllRows({ ...parcelInput(lot, bt), seeds: G }).map((r: Json) => [r.row, r]));
      const u = m.get('unit_count') as Json;
      if (name === 'A0166') {
        expect([u.status, (m.get('gfa_max_m2') as Json).status]).toEqual(['not_evaluated', 'not_evaluated']);
        continue;
      }
      expect([name, u.status, u.value]).toEqual([name, 'computed', 4]);
      expect((m.get('gfa_max_m2') as Json).status, name).toBe('computed');
      seen.push(name);
    }
    expect(seen).toHaveLength(24);
  });

  it('(j) the revision: increment 3, its switch, the clause, and an else branch equal to the increment-2 expression verbatim', () => {
    const row = SEEDS.catalogue.rows.find((r: Json) => r.id === 'gfa_max_m2');
    expect(row.revisions).toHaveLength(2);
    const rev = row.revisions[1];
    expect([rev.increment, rev.switch, rev.clauses]).toEqual(['3', FLOOR, ['800.50(181)']]);
    expect(rev.expression).toBe(FLOOR_EXPR);
    expect(ELSE_OF(rev.expression)).toBe(row.revisions[0].expression);
    expect(C.validateCatalogue(SEEDS).filter((v: string) => v.includes('gfa_max_m2') || v.includes('houseplex_min_units'))).toEqual([]);
  });

  it('(j) binding note (3): the exact floor text parses with the Layer 3 parser, passes the row unit check against the seed units, and an in-memory catalogue copy carrying it validates', async () => {
    const dsl = (await import(pathToFileURL(path.join(ROOT, 'scripts/analysis/bylaw/dsl.mjs')).href)) as Json;
    expect(() => dsl.parseExpr(FLOOR_EXPR, { layer: 'l3' })).not.toThrow();
    const U = C.unitsFor(SEEDS.catalogue, SEEDS.vocab, SEEDS.buildingTypes);
    const row = SEEDS.catalogue.rows.find((r: Json) => r.id === 'gfa_max_m2');
    expect(dsl.checkRowL3({ ...row, expression: FLOOR_EXPR }, U)).toEqual([]);
    const copy = clone(SEEDS);
    const g = copy.catalogue.rows.find((r: Json) => r.id === 'gfa_max_m2');
    g.revisions = [g.revisions[0], { increment: '3', switch: FLOOR, expression: FLOOR_EXPR, clauses: ['800.50(181)'], rules: ['LC-65', 'M-476'] }];
    expect(C.validateCatalogue(copy)).toEqual([]);
  });

  it('(k) the rollback limit: with the floor on, the increment_2 switch off still reads the copied increment-2 formula (280), not the increment-1 formula (300)', () => {
    // F = 100 (case B: 4 units); candidates 250 / 280 / 260 under the ceiling min(3 x 100; 1 x 400) = 300; increment 1 = min(300; 400) = 300
    const k = (sw: Json): Json => inp({ footprint_max_m2: { value: 100 }, wall_storeys: { value: 2 }, storeys_above_wall: { value: 1 }, setback_plate_m2: { value: 60 }, gfa_flat_m2: { value: 250 }, gfa_pitched_a_m2: { value: 280 }, gfa_pitched_b_m2: { value: 260 } }, { switches: sw });
    const inc2Off = { 'formula:gfa_max_m2:increment_2': 'off' };
    const on = R.runRow('gfa_max_m2', k(inc2Off));
    expect([on.status, on.value]).toEqual(['computed', 280]);
    const both = R.runRow('gfa_max_m2', k({ ...inc2Off, ...FLOOR_OFF }));
    expect([both.status, both.value]).toEqual(['computed', 300]);
  });
});
