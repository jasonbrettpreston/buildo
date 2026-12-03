// SPEC LINK: docs/specs/01-pipeline/69a_mcbylaw_register.md M-403, M-415; docs/specs/01-pipeline/78_optimal_lot_configuration.md P5.10; task-82
//
// MB-114 (task-82, plan 5.11, PLAN-82-v3 section 4) · the garden-suite split pass made faster with the same outputs. RED FIRST on the parent:
//   W1 to W6 count the work the runner repeats per row (the static env pieces, the switch state, the neighbour facts, the catalogue reads) and the
//   one-row candidate reads of the split pass; each is red on the parent and green after rows.js R1 to R3 and split.js S1.
//   G1 to G5 are guards, green on the parent and after: the seam, the one candidate read per arm, order and isolation, the messages, the id map.
// The exact proof of identity is the lane's dump (docs/reports/lanes/2026-12-03/mcengine82/dump-before.out and dump-after.out, equal body shas);
// these tests lock the call counts and the shape. No wall clock. Synthetic pools come from a fixed-seed LCG (zone and ring 1,271, street 110).
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import path from 'node:path';
import { ROOT, req, readJson, seeds, goldenLotsWithEnv, type Json } from './golden25-harness';

const ADDON: Record<string, string> = { detached_house: 'detached_house_garden_suite', detached_houseplex: 'detached_houseplex_garden_suite', house_with_secondary_suite: 'house_with_secondary_suite_garden_suite' };
const LONG = 1_800_000;
let S: Json;
let KEY: Json[];
let LOTS: Map<string, Json>;
let CELLS: Map<string, { cells: Json[]; options: Json[] }>;
let R: Json;
let SPLIT: Json;
let CAT: Json;
let TWO: Json;
let NF: Json;
let DECL: Json;

beforeAll(() => {
  S = seeds();
  KEY = readJson('src/tests/fixtures/layer3/golden-25/addon-key-v2.1-suite.json') as unknown as Json[];
  LOTS = goldenLotsWithEnv().lots;
  R = req(path.join(ROOT, 'scripts/lib/compute/maxbld/rows.js')) as Json;
  SPLIT = req(path.join(ROOT, 'scripts/lib/compute/maxbld/split.js')) as Json;
  CAT = req(path.join(ROOT, 'scripts/lib/compute/maxbld/catalogue.js')) as Json;
  TWO = req(path.join(ROOT, 'scripts/lib/compute/maxbld/two-structure.js')) as Json;
  NF = req(path.join(ROOT, 'scripts/lib/compute/maxbld/neighbour-facts.js')) as Json;
  DECL = S.buildingTypes.split as Json;
  const MZ = req(path.join(ROOT, 'scripts/lib/bylaw-materialize.js')) as Json;
  const lr = req(path.join(ROOT, 'scripts/lib/bylaw-lot-row.js')) as Json;
  const rb = req(path.join(ROOT, 'scripts/lib/bylaw-resolution.js')) as Json;
  const SCOPE = readJson('scripts/seeds/bylaw/layer2-scope.json');
  const VOCAB = readJson('scripts/seeds/bylaw/vocab.json');
  const INPUT = readJson('docs/reference/bylaw-layer2-input.json');
  const MAP = readJson('scripts/seeds/bylaw/layer2-map.json');
  const zoneList = readJson('scripts/seeds/logic_variables.json').resolve_bylaws_population_zone_classes.default;
  const env = MZ.makeEnv({ body: INPUT.body, map: MAP, scope: SCOPE, vocab: VOCAB, zoneList, versions: { table_version: INPUT.table_version, evaluator_version: INPUT.evaluator_version } });
  const parcels = readJson('src/tests/fixtures/layer3/golden-25/parcels-rows.json') as unknown as Json[];
  const out = MZ.materializeBatch(parcels, env);
  const dicts = lr.makeDecodeDicts({ units: out.rows.units, texts: out.rows.texts });
  const pairs = rb.scopePairs(SCOPE);
  const optionPairs = rb.optionPairs(SCOPE, VOCAB.design_options);
  CELLS = new Map();
  for (const lot of out.rows.lots as Json[]) {
    CELLS.set(String(lot.parcel_id), {
      cells: lr.decodeLotResults({ lot, pairs, classes: SCOPE.classes, map: MAP, dicts, optionPairs }).filter((d: Json) => !d.option),
      options: lr.decodeOptionResults({ lot, pairs, classes: SCOPE.classes, map: MAP, dicts, optionPairs }),
    });
  }
});

afterEach(() => {
  vi.restoreAllMocks();
});

/** The add-on type's runner input of one golden lot (increment5-split.logic.test.ts:45-61). */
function inputsFor(caseId: string, cls: string, rowsIn: Json = {}, seedsIn: Json = S): Json {
  const lot = LOTS.get(caseId.split('_')[0] as string) as Json;
  const MZ = req(path.join(ROOT, 'scripts/lib/bylaw-materialize.js')) as Json;
  const raw = CELLS.get(String(lot.parcel_id)) as { cells: Json[]; options: Json[] };
  const bt = (S.buildingTypes.rows as Json[]).find((b) => b.id === ADDON[cls]) as Json;
  const two = TWO.decodeAddon(raw.cells, raw.options, bt, { buildingTypes: S.buildingTypes, designOptions: readJson('scripts/seeds/bylaw/vocab.json').design_options, notAbove: MZ.withNotAbove });
  const line = lot.line as Json;
  const p = line.parcel || {};
  const neighbours = (line.abutments || []).map((a: Json) => ({ same_street: a.sameStreet, residential: a.res, bldg_m: a.bldg, est: a.est, est_status: a.st }));
  const street = line.street_pool ? line.street_pool.values.map((v: number, i: number) => ({ id: i + 1, est: v })) : [];
  return {
    seeds: seedsIn, buildingType: bt.id, l2: two.l2, l2Options: two.l2Options, perm: { code: line.permitted_word.code, gate: line.permitted_word.gate },
    geometry: { lot_frontage_m: p.frontage, lot_depth_m: p.depth, lot_area_m2: p.area }, flags: { corner_lot: p.corner, through_lot: p.through },
    neighbours: { user: [], neighbours, own: null, street, zone: [], ring: [], bt_units: bt.units, bt_units_floor: bt.units_floor }, rows: rowsIn,
  };
}

/** A fixed-seed LCG pool of n entries {id, est, abutter} (no clock, no random source). */
function poolOf(n: number, seed: number, idBase: number): Json[] {
  let x = seed >>> 0;
  const next = (): number => { x = (Math.imul(x, 1103515245) + 12345) >>> 0; return (x >>> 1) / 0x80000000; };
  const out: Json[] = [];
  for (let i = 0; i < n; i += 1) {
    const est = Math.round((3 + next() * 9) * 1e4) / 1e4;
    out.push({ id: idBase + i, est: i % 53 === 52 ? null : est, abutter: i % 37 === 36 });
  }
  return out;
}

/** A0561's detached-house add-on input with the 1,271 zone and ring pools and a street pool of 110 (lot 240011 in measure.md item 2). */
function pooled(caseId = 'A0561', n = 1271): Json {
  const i = inputsFor(caseId, 'detached_house');
  Object.assign(i.neighbours, { zone: poolOf(n, n, 700000), ring: poolOf(n, n + 1, 600000), street: poolOf(110, n + 2, 800000) });
  return i;
}

/** The W1 call input: the depth and the footprint injected through the M-415 seam, as split.js evaluate does. */
const withDepthAndFootprint = (i: Json): Json => ({ ...i, rows: { [DECL.depth_inject]: { value: 12 }, [DECL.footprint_inject]: { value: 100 } } });
const rowCandidateIds = (): Set<string> => new Set([...DECL.common_candidates, ...DECL.paths.flatMap((p: Json) => p.candidates)].filter((c: Json) => c.kind === DECL.kinds.row).map((c: Json) => c.row));
const DECLARED_RUNS = 5; // base, flat_or_shallow_roof, pitched, suite_low, suite_tall (vocab.json design_options; rows.js declaredRuns)

describe('W: the work repeated per row is done once per runner (red on the parent)', () => {
  it('W1: one runRowsIn call reads the setting values, the setting declarations and the suite target units exactly once', () => {
    const sv = vi.spyOn(CAT, 'settingVals');
    const sd = vi.spyOn(CAT, 'settingDecls');
    const st = vi.spyOn(TWO, 'suiteTargetUnits');
    R.runRowsIn([DECL.main_gfa_row], 'suite_low', withDepthAndFootprint(inputsFor('A0561', 'detached_house')));
    expect({ settingVals: sv.mock.calls.length, settingDecls: sd.mock.calls.length, suiteTargetUnits: st.mock.calls.length }).toEqual({ settingVals: 1, settingDecls: 1, suiteTargetUnits: 1 });
  });

  it('W2: the same call with the 1,271 pool reads the neighbour facts at most once per declared run', () => {
    const nf = vi.spyOn(NF, 'neighbourFacts');
    R.runRowsIn([DECL.main_gfa_row], 'suite_low', withDepthAndFootprint(pooled()));
    expect(nf.mock.calls.length, `neighbourFacts calls ${nf.mock.calls.length}`).toBeGreaterThan(0);
    expect(nf.mock.calls.length, `neighbourFacts calls ${nf.mock.calls.length}`).toBeLessThanOrEqual(DECLARED_RUNS);
  });

  it('W3: chooseSplit reads the row-kind candidates in exactly one runRowsIn call per arm (82 one-row calls on the parent)', () => {
    const ids = rowCandidateIds();
    const spy = vi.spyOn(R, 'runRowsIn');
    SPLIT.chooseSplit(inputsFor('A0561', 'detached_house'), DECL, S);
    const withCandidates = spy.mock.calls.filter((c) => (c[0] as string[]).some((id) => ids.has(id))).length;
    expect(withCandidates, `runRowsIn calls holding a candidate id: ${withCandidates} of ${spy.mock.calls.length}`).toBe(SPLIT.armsOf(DECL, S).length);
  }, LONG);

  it('W4: over the whole pass with the 1,271 pool, the neighbour facts are read at most once per run per runner', () => {
    const nf = vi.spyOn(NF, 'neighbourFacts');
    const spy = vi.spyOn(R, 'runRowsIn');
    SPLIT.chooseSplit(pooled(), DECL, S);
    const n = nf.mock.calls.length;
    const runners = spy.mock.calls.length;
    expect(n, `neighbourFacts ${n}, runRowsIn ${runners}`).toBeLessThanOrEqual(DECLARED_RUNS * runners);
  }, LONG);

  it('W5: the switchboard rows are read at most one tenth as often as on the parent (7,258 reads measured at the launch base)', () => {
    let reads = 0;
    const board = new Proxy(S.switchboard, { get(t, k, r) { if (k === 'rows') reads += 1; return Reflect.get(t, k, r); } });
    R.runRowsIn([DECL.main_gfa_row], 'suite_low', withDepthAndFootprint(inputsFor('A0561', 'detached_house', {}, { ...S, switchboard: board })));
    expect(reads, `switchboard.rows reads ${reads}`).toBeGreaterThan(0);
    expect(reads, `switchboard.rows reads ${reads}`).toBeLessThanOrEqual(725);
  });

  it('W6: the catalogue geometry inputs and facts are read once and its rows at most one tenth as often as on the parent (155 reads)', () => {
    const n: Record<string, number> = { geometry_inputs: 0, facts: 0, rows: 0 };
    const cat = new Proxy(S.catalogue, { get(t, k, r) { if (typeof k === 'string' && k in n) n[k] = (n[k] as number) + 1; return Reflect.get(t, k, r); } });
    R.runRowsIn([DECL.main_gfa_row], 'suite_low', withDepthAndFootprint(inputsFor('A0561', 'detached_house', {}, { ...S, catalogue: cat })));
    expect({ geometry_inputs: n.geometry_inputs, facts: n.facts }, JSON.stringify(n)).toEqual({ geometry_inputs: 1, facts: 1 });
    expect(n.rows, JSON.stringify(n)).toBeGreaterThan(0);
    expect(n.rows, JSON.stringify(n)).toBeLessThanOrEqual(15);
  });
});

// The G2 batch test has no meaning on the parent (the one batched read per arm does not exist there, so it fails there by nature); it is not
// counted as red evidence: W3 carries the red (fold F2 (d)). Every other guard is green on the parent and after.
describe('G: the guards', () => {
  it('G1: on the 69 key v2.1 cases, every chosen candidate (options and best) is the seam recomputed: candidateOf(evaluate(...)) at its depth', () => {
    const widthMin = CAT.settingVals(S.catalogue, S.logicVariables)[DECL.width_min_setting].value;
    let checked = 0;
    for (const k of KEY) {
      const inputs = inputsFor(k.case, k.type);
      const r = SPLIT.chooseSplit(inputs, DECL, S) as Json;
      for (const c of [...Object.values(r.options as Record<string, Json>), ...(r.best ? [r.best] : [])]) {
        const path = (DECL.paths as Json[]).find((p) => p.id === c.path) as Json;
        const ctx = { arm: c.arm, path, alloc: (path.allocations as Json[]).find((a) => a.id === c.allocation) };
        expect(SPLIT.candidateOf(SPLIT.evaluate(inputs, DECL, ctx, c.d, []), DECL, ctx, widthMin), `${k.case} ${k.type} ${c.arm}/${c.path}`).toStrictEqual(c);
        checked += 1;
      }
    }
    expect(KEY.length).toBe(69);
    expect(checked).toBeGreaterThan(0);
  }, LONG);

  it('G2: on the 25 golden lots x 3 add-on types, chooseSplit reads the row candidates of each arm in one batch that holds every candidate a context reads', () => {
    const ids = rowCandidateIds();
    // only the paths with an allocation are read (the parent never reads the candidates of a path with none)
    const read = [...DECL.common_candidates, ...(DECL.paths as Json[]).filter((p) => (p.allocations as Json[]).length > 0).flatMap((p) => p.candidates)].filter((c: Json) => c.kind === DECL.kinds.row).map((c: Json) => c.row as string);
    let seen = 0;
    for (const lotKey of [...LOTS.keys()].sort()) {
      for (const cls of Object.keys(ADDON)) {
        const spy = vi.spyOn(R, 'runRowsIn');
        const r = SPLIT.chooseSplit(inputsFor(lotKey, cls), DECL, S) as Json;
        const batches = spy.mock.calls.map((c, i) => ({ ids: c[0] as string[], arm: c[1] as string, out: spy.mock.results[i]?.value as Json })).filter((b) => b.ids.some((id) => ids.has(id)));
        spy.mockRestore();
        if (r.range === null) { expect(batches.length, `${lotKey} ${cls}`).toBe(0); continue; }
        for (const arm of SPLIT.armsOf(DECL, S) as string[]) {
          const mine = batches.filter((b) => b.arm === arm);
          expect(mine.length, `${lotKey} ${cls} ${arm}`).toBe(1);
          const got = (mine[0] as { out: Json }).out;
          for (const id of read) expect(Object.prototype.hasOwnProperty.call(got, id), `${lotKey} ${cls} ${arm} ${id}`).toBe(true);
          seen += 1;
        }
      }
    }
    expect(seen).toBeGreaterThan(0);
  }, LONG);

  it('G2: the batched read equals separate one-row reads, and candidateDepths returns the same depths from either', () => {
    const inputs = inputsFor('A0561', 'detached_house');
    const ids = rowCandidateIds();
    const spy = vi.spyOn(R, 'runRowsIn');
    const r = SPLIT.chooseSplit(inputs, DECL, S) as Json;
    const batches = spy.mock.calls.map((c, i) => ({ ids: c[0] as string[], arm: c[1] as string, out: spy.mock.results[i]?.value as Json })).filter((b) => b.ids.some((id) => ids.has(id)));
    spy.mockRestore();
    const { lo, hi } = r.range as { lo: number; hi: number };
    for (const b of batches) {
      const separate: Json = {};
      for (const id of b.ids) separate[id] = R.runRowsIn([id], b.arm, inputs)[id];
      expect(b.out, b.arm).toStrictEqual(separate);
      for (const path of DECL.paths as Json[]) {
        for (const alloc of path.allocations as Json[]) {
          const ctx = { arm: b.arm, path, alloc };
          expect(SPLIT.candidateDepths(inputs, DECL, ctx, lo, hi, b.out), `${b.arm}/${path.id}/${alloc.id}`).toStrictEqual(SPLIT.candidateDepths(inputs, DECL, ctx, lo, hi, separate));
        }
      }
    }
  }, LONG);

  it('G3: the rows in reverse and in declared order over fresh runners are equal; two lots with different pools run A, B, A leave A unchanged', () => {
    const inputs = inputsFor('A0561', 'detached_house');
    const own = (S.catalogue.rows as Json[]).filter((r) => [].concat(r.building_type).includes(inputs.buildingType as never)).map((r) => r.id as string);
    expect(own.length).toBeGreaterThan(0);
    for (const run of ['base', 'suite_low']) {
      expect(R.runRowsIn(own.slice().reverse(), run, inputs), run).toStrictEqual(R.runRowsIn(own, run, inputs));
    }
    const a1 = R.runAllRows(inputsFor('A0561', 'detached_house'));
    const b = R.runAllRows(pooled('A0175', 450));
    const a2 = R.runAllRows(inputsFor('A0561', 'detached_house'));
    expect(b.length).toBeGreaterThan(0);
    expect(a2).toStrictEqual(a1);
  }, LONG);

  it('G4: an unknown run, row or candidate throws the same message, directly and through chooseSplit; of two unknown candidates the first declared throws', () => {
    const inputs = inputsFor('A0561', 'detached_house');
    expect(() => R.runRowsIn([DECL.main_gfa_row], 'no_such_run', inputs)).toThrow('runRowsIn: unknown run no_such_run');
    expect(() => R.runRowsIn(['no_such_row'], 'base', inputs)).toThrow('runRow: unknown row no_such_row');
    const one = { ...DECL, common_candidates: [...DECL.common_candidates, { kind: DECL.kinds.row, row: 'no_such_candidate' }] };
    expect(() => SPLIT.chooseSplit(inputs, one, S)).toThrow('runRow: unknown row no_such_candidate');
    const paths = (DECL.paths as Json[]).map((p) => ({ ...p, candidates: [{ kind: DECL.kinds.row, row: `no_such_${p.id}` }, ...p.candidates] }));
    const two = { ...DECL, common_candidates: [...DECL.common_candidates, { kind: DECL.kinds.row, row: 'no_such_common' }], paths };
    expect(() => SPLIT.chooseSplit(inputs, two, S)).toThrow('runRow: unknown row no_such_common');
  }, LONG);

  it('G5: a duplicated catalogue row id reads the first copy, and a numeric catalogue entry causes no error in the id lookup', () => {
    const rowsIn = S.catalogue.rows as Json[];
    const id = DECL.range.max_row as string;
    const first = rowsIn.find((r) => r.id === id) as Json;
    const other = rowsIn.find((r) => r.form === 'expr' && r.id !== id && typeof r.expression === 'string' && r.expression !== first.expression) as Json;
    const copy = { ...S, catalogue: { ...S.catalogue, rows: [...rowsIn, { ...first, expression: other.expression }, 42] } };
    const plain = R.runRowIn(id, 'base', inputsFor('A0561', 'detached_house'));
    expect(plain.status).toBe('computed');
    expect(R.runRowIn(id, 'base', inputsFor('A0561', 'detached_house', {}, copy))).toStrictEqual(plain);
  });
});
