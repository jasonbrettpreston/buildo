// SPEC LINK: docs/specs/01-pipeline/78_optimal_lot_configuration.md P5.10 (dated notes 2026-12-03 and 2026-12-04); docs/specs/01-pipeline/69a_mcbylaw_register.md M-403, M-415; MB-115, MB-116
//
// MB-115 (task-494, card A; RR-0707 "we still need the report to be calculated within 40 seconds"; RR-0686; RR-0696 item 12) · the
// work-count guard, in the form of the task-82 count tests (increment5-split-speed.logic.test.ts): counts, never a wall clock.
//   W1 the split's search stays inside a declared bound per lot (green both ways: green on the parent and after; a doubled allocation list goes red).
//   W2 the rows read at the chosen candidate are never read inside the search, and are read in exactly ONE runner call per garden-suite
//      type with a choice, which holds all of them. RED FIRST on the parent (no at_choice declared).
//   W3 a growth guard: (a) the declared run count is 5; (b) the stored rows of one lot times the runs stay within 1,870 (set at
//      339 x 5 = 1,695; 1,695 x 1.10 = 1,864.5, rounded up). An added run trips W3a first.
// MB-116 (task-495, card B; RR-0708, RR-0707) · measured text refreshed: 369 x 5 = 1,845; bound 1,870 kept (25 row-runs of room, which is
//      5 more stored rows on A0175's six types). The bound and the assertions are unchanged; the O3 100-lot timing belongs to task-496.
// MB-117 (task-130, named re-pin) · measured text refreshed: 373 x 5 = 1,865 (+4: the four suite rows on house_with_secondary_suite);
//      bound 1,870 kept (5 row-runs of room, one more stored row on A0175's six types).
// MB-120 (task-188, named re-pin; RR-0906, with RR-0904) · measured text refreshed: 397 x 5 = 1,985 (+24: the eight CoA rows on A0175's six types);
//      bound 1,870 -> 2,190 (1,985 x 1.10 = 2,183.5, rounded up to the next ten; 205 row-runs of room, which is 41 more stored rows on
//      A0175's six types); counts, not time: set WITHOUT a recorded 100-lot first-open timing; that timing is owed to task-524 (it carries
//      O3; task-496 never did), to be recorded on a head holding task-495 and under 30 s (derived: RR-0750 item 2's 35 s less 5 s) before
//      reports are switched on; RR-0707's 40 s stays.
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import path from 'node:path';
import { ROOT, req, readJson, seeds, goldenLots, parcelInput, type Json } from './golden25-harness';

const LONG = 1_800_000;
const W1 = { evaluated_per_type: 400, evaluated_per_lot: 1_100, runner_calls_per_lot: 5_000 };
const W3 = { runs: 5, rows_times_runs: 2_190, measured: 1_985 }; // measured: 397 stored rows (A0175, six types) x 5 runs after MB-120 (+24: the eight CoA rows; bound 1,870 -> 2,190 set without a recorded first-open timing, owed to task-524 before reports are switched on; RR-0906); 373 stored rows (A0175, six types) x 5 runs after MB-117 (+4: the four suite rows on house_with_secondary_suite); 369 (A0175, six types) x 5 runs after MB-116 (+30: 10 pitched rows x 3 principal types); 339 x 5 = 1,695 after MB-115; 312 x 5 = 1,560 before
let S: Json;
let SPLIT: Json;
let R: Json;
let ADDONS: Json[];
let LOTS: Map<string, Json>;
let CELLS: Map<string, { cells: Json[]; options: Json[] }>;

/** The per-type input and rows of one golden lot (principal and add-on types), as the step's per-type loop builds them. */
function perTypeOf(caseId: string): Json {
  const lot = LOTS.get(caseId) as Json;
  const T = req(path.join(ROOT, 'scripts/lib/compute/maxbld/two-structure.js')) as Json;
  const MZ = req(path.join(ROOT, 'scripts/lib/bylaw-materialize.js')) as Json;
  const raw = CELLS.get(String(lot.parcel_id)) as { cells: Json[]; options: Json[] };
  const out: Json = {};
  for (const bt of ADDONS) {
    const base = (S.buildingTypes.rows as Json[]).find((b) => b.id === bt.addon_of) as Json;
    const bi = { ...parcelInput(lot, base), seeds: S };
    out[base.id] = { input: bi, rows: (R.runAllRows(bi) as Json[]).map((r) => ({ field_id: r.row, ...r })) };
    const two = T.decodeAddon(raw.cells, raw.options, bt, { buildingTypes: S.buildingTypes, designOptions: S.vocab.design_options, notAbove: MZ.withNotAbove });
    const ai = { ...parcelInput(lot, bt), seeds: S, l2: two.l2, l2Options: two.l2Options };
    out[bt.id] = { input: ai, rows: (R.runAllRows(ai) as Json[]).map((r) => ({ field_id: r.row, ...r })) };
  }
  return out;
}
/** The rows the split reads at the chosen candidate: each at_choice row, and each path's row for a path_row entry. */
function atChoiceIds(s: Json = S): { all: Set<string>; perPath: Map<string, string[]> } {
  const d = s.buildingTypes.split;
  const list = (d.outputs.at_choice ?? []) as Json[];
  const perPath = new Map<string, string[]>((d.paths as Json[]).map((p) => [p.id, list.map((a) => (a.row ?? p[a.path_row]) as string)]));
  return { all: new Set([...perPath.values()].flat()), perPath };
}
const holds = (call: unknown[], ids: Set<string>): boolean => (call[0] as string[]).some((id) => ids.has(id));
/** chooseSplit over the three garden-suite types of one lot: the evaluated count per type, the runner calls and the calls holding an at_choice row. */
function searchOf(decl: Json, per: Json): { evaluated: number[]; calls: number; atChoiceCalls: number } {
  const ids = atChoiceIds().all;
  const evaluated: number[] = [];
  let calls = 0;
  let atChoiceCalls = 0;
  for (const bt of ADDONS) {
    const spy = vi.spyOn(R, 'runRowsIn');
    evaluated.push(SPLIT.chooseSplit(per[bt.id].input, decl, S).evaluated as number);
    calls += spy.mock.calls.length;
    atChoiceCalls += spy.mock.calls.filter((c) => holds(c, ids)).length;
    vi.restoreAllMocks();
  }
  return { evaluated, calls, atChoiceCalls };
}
const runsOf = (vocab: Json): number => 1 + Object.entries(vocab.design_options as Json).filter(([k]) => k !== '$comment').reduce((n, [, o]) => n + ((o as Json).values as Json[]).length, 0);

const PER: Map<string, Json> = new Map();
const SEARCH: Map<string, { evaluated: number[]; calls: number; atChoiceCalls: number }> = new Map();

beforeAll(() => {
  S = seeds();
  SPLIT = req(path.join(ROOT, 'scripts/lib/compute/maxbld/split.js')) as Json;
  R = req(path.join(ROOT, 'scripts/lib/compute/maxbld/rows.js')) as Json;
  ADDONS = (S.buildingTypes.rows as Json[]).filter((b) => typeof b.addon_of === 'string');
  LOTS = goldenLots();
  const MZ = req(path.join(ROOT, 'scripts/lib/bylaw-materialize.js')) as Json;
  const lr = req(path.join(ROOT, 'scripts/lib/bylaw-lot-row.js')) as Json;
  const rb = req(path.join(ROOT, 'scripts/lib/bylaw-resolution.js')) as Json;
  const SCOPE = readJson('scripts/seeds/bylaw/layer2-scope.json');
  const VOCAB = readJson('scripts/seeds/bylaw/vocab.json');
  const INPUT = readJson('docs/reference/bylaw-layer2-input.json');
  const MAP = readJson('scripts/seeds/bylaw/layer2-map.json');
  const zoneList = readJson('scripts/seeds/logic_variables.json').resolve_bylaws_population_zone_classes.default;
  const env = MZ.makeEnv({ body: INPUT.body, map: MAP, scope: SCOPE, vocab: VOCAB, zoneList, versions: { table_version: INPUT.table_version, evaluator_version: INPUT.evaluator_version } });
  const out = MZ.materializeBatch(readJson('src/tests/fixtures/layer3/golden-25/parcels-rows.json') as unknown as Json[], env);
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
  for (const caseId of [...LOTS.keys()].sort()) {
    const per = perTypeOf(caseId);
    PER.set(caseId, per);
    SEARCH.set(caseId, searchOf(S.buildingTypes.split, per));
  }
}, LONG);

afterEach(() => {
  vi.restoreAllMocks();
});

describe('W1: the split search stays inside its declared bound on every golden lot (green both ways)', () => {
  it(`evaluated <= ${W1.evaluated_per_type} per type and <= ${W1.evaluated_per_lot} per lot; runner calls inside the search <= ${W1.runner_calls_per_lot} per lot`, () => {
    for (const [caseId, w] of SEARCH) {
      expect([caseId, Math.max(...w.evaluated) <= W1.evaluated_per_type, w.evaluated.reduce((a, b) => a + b, 0) <= W1.evaluated_per_lot, w.calls <= W1.runner_calls_per_lot]).toEqual([caseId, true, true, true]);
    }
  });

  it('planted: a doubled allocation list on A0562 goes red', () => {
    const decl = JSON.parse(JSON.stringify(S.buildingTypes.split));
    for (const p of decl.paths as Json[]) p.allocations = [...p.allocations, ...p.allocations];
    const w = searchOf(decl, PER.get('A0562') as Json);
    expect(w.evaluated.reduce((a, b) => a + b, 0)).toBeGreaterThan(W1.evaluated_per_lot);
  }, LONG);
});

describe('W2: the rows read at the choice are read once, never in the search (red on the parent)', () => {
  it('zero search calls hold an at_choice row; one call per garden-suite type with a choice holds all of them', () => {
    const { perPath } = atChoiceIds();
    let withChoice = 0;
    let onePerType = 0;
    for (const [caseId, per] of PER) {
      expect([caseId, (SEARCH.get(caseId) as Json).atChoiceCalls]).toEqual([caseId, 0]);
      const spy = vi.spyOn(R, 'runRowsIn');
      const res = SPLIT.splitResults(per, S) as Json[];
      const calls = spy.mock.calls.map((c) => c[0] as string[]);
      vi.restoreAllMocks();
      for (const bt of ADDONS) {
        const chosen = res.find((r) => r.building_type === bt.id && r.result.row === S.buildingTypes.split.outputs.depth.id) as Json;
        if (chosen.result.status === 'computed') withChoice += 1;
      }
      const holding = calls.filter((ids) => ids.some((id) => [...perPath.values()].flat().includes(id)));
      for (const ids of holding) expect([caseId, [...perPath.values()].some((want) => want.every((id) => ids.includes(id)))]).toEqual([caseId, true]);
      onePerType += holding.length;
    }
    expect(withChoice).toBe(66);
    expect(onePerType).toBe(withChoice);
  }, LONG);

  it('planted: a crossing on an at_choice row in the search goes red', () => {
    const decl = JSON.parse(JSON.stringify(S.buildingTypes.split));
    decl.common_candidates.push({ kind: decl.kinds.crossing, a: 'addon_storeys_fit', b: decl.main_gfa_row });
    const w = searchOf(decl, PER.get('A0175') as Json);
    expect(w.atChoiceCalls).toBeGreaterThan(0);
  }, LONG);
});

describe('W3: a growth guard on runs and stored rows (no wall clock)', () => {
  const lengths = (): number => Object.values(PER.get('A0175') as Json).reduce((n: number, t) => n + ((t as Json).rows as Json[]).length, 0);
  it(`W3a the declared runs are ${W3.runs}; W3b the stored rows of one lot (six types) x the runs stay within ${W3.rows_times_runs} (measured ${W3.measured})`, () => {
    expect(runsOf(S.vocab)).toBe(W3.runs);
    expect(lengths() * runsOf(S.vocab)).toBeLessThanOrEqual(W3.rows_times_runs);
  });

  it('planted: a sixth run in a vocab copy trips W3a and W3b', () => {
    const vocab = JSON.parse(JSON.stringify(S.vocab));
    const key = Object.keys(vocab.design_options).find((k) => k !== '$comment') as string;
    vocab.design_options[key].values.push({ ...vocab.design_options[key].values[0], option: 'planted_sixth_run' });
    expect(runsOf(vocab)).not.toBe(W3.runs);
    expect(lengths() * runsOf(vocab)).toBeGreaterThan(W3.rows_times_runs);
  });
});
