// SPEC LINK: docs/specs/01-pipeline/78_optimal_lot_configuration.md P5 (:1226 FD, :1230 M-520, P5.10, dated note 2026-12-03); docs/specs/01-pipeline/69a_mcbylaw_register.md M-403, M-415, M-481; MB-115
//
// MB-115 (task-494, card A; RR-0708, RR-0716) · Option 5's fitted house and its house-plus-suite total: the eight split outputs read ONCE at the
// split's chosen candidate. RED FIRST on the parent (no such outputs). Oracle: the McProof lines of
// src/tests/fixtures/layer3/increment-5/fitted-suite.json (plan section 4). The six existing outputs are pinned to the parent by
// src/tests/fixtures/layer3/increment-5/split-six-parent.json (fold F8). No wall clock.
import { beforeAll, describe, expect, it } from 'vitest';
import crypto from 'node:crypto';
import path from 'node:path';
import { ROOT, req, readJson, seeds, goldenLots, parcelInput, type Json } from './golden25-harness';

const LONG = 1_800_000;
const KEY = readJson('src/tests/fixtures/layer3/increment-5/fitted-suite.json');
const PIN = readJson('src/tests/fixtures/layer3/increment-5/split-six-parent.json');
const SEVEN = ['main_storeys_fit_with_suite', 'main_footprint_fit_with_suite_sqm', 'main_depth_fit_with_suite_m', 'main_height_fit_with_suite_m', 'main_rear_space_to_lot_line_with_suite_m', 'main_wall_storeys_fit_with_suite', 'main_wall_height_fit_with_suite_m'];
const round9 = (x: number): number => Math.round(x * 1e9) / 1e9;
let S: Json;
let SPLIT: Json;
let R: Json;
let ADDONS: Json[];
let LOTS: Map<string, Json>;
let CELLS: Map<string, { cells: Json[]; options: Json[] }>;
const PER: Map<string, Json> = new Map();
const RES: Map<string, Json[]> = new Map();

/** The per-type input and rows of one golden lot, as the step's per-type loop builds them (principal and add-on types). */
function perTypeOf(caseId: string, s: Json = S): Json {
  const lot = LOTS.get(caseId) as Json;
  const T = req(path.join(ROOT, 'scripts/lib/compute/maxbld/two-structure.js')) as Json;
  const MZ = req(path.join(ROOT, 'scripts/lib/bylaw-materialize.js')) as Json;
  const raw = CELLS.get(String(lot.parcel_id)) as { cells: Json[]; options: Json[] };
  const out: Json = {};
  for (const bt of ADDONS) {
    const base = (s.buildingTypes.rows as Json[]).find((b) => b.id === bt.addon_of) as Json;
    const bi = { ...parcelInput(lot, base), seeds: s };
    out[base.id] = { input: bi, rows: (R.runAllRows(bi) as Json[]).map((r) => ({ field_id: r.row, ...r })) };
    const two = T.decodeAddon(raw.cells, raw.options, bt, { buildingTypes: s.buildingTypes, designOptions: s.vocab.design_options, notAbove: MZ.withNotAbove });
    const ai = { ...parcelInput(lot, bt), seeds: s, l2: two.l2, l2Options: two.l2Options };
    out[bt.id] = { input: ai, rows: (R.runAllRows(ai) as Json[]).map((r) => ({ field_id: r.row, ...r })) };
  }
  return out;
}
const byType = (res: Json[], type: string): Json[] => res.filter((r) => r.building_type === type).map((r) => r.result);
const asMap = (rs: Json[]): Json => Object.fromEntries(rs.map((r) => [r.row, r]));
const declaredIds = (s: Json = S): string[] => { const o = s.buildingTypes.split.outputs; return [...(o.emit as string[]).map((k) => o[k].id), ...(o.at_choice as Json[]).map((a) => a.id)]; };
const canon = (r: Json): unknown[] => [r.row, r.status, typeof r.value === 'number' ? round9(r.value) : null, r.unit, r.reason ?? null, r.flags || [], (r.trace || []).map((t: Json) => t.id ?? null), r.switches || []];
/** A refused type: the declared outputs in order, every one not_evaluated with the one reason. */
function expectRefusedAll(rs: Json[], reason: string): void {
  expect(rs.map((r) => r.row)).toEqual(declaredIds());
  for (const r of rs) expect([r.row, r.status, r.value, r.reason]).toEqual([r.row, 'not_evaluated', null, reason]);
}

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
    RES.set(caseId, SPLIT.splitResults(per, S) as Json[]);
  }
}, LONG);

describe('S1: the McProof lines of Option 5 (detached_house_garden_suite)', () => {
  it('each key line holds at the split\'s choice: storeys exact, lengths and areas to 0.001, the total to 1e-6', () => {
    for (const line of KEY.lines as Json[]) {
      const got = asMap(byType(RES.get(line.case) as Json[], KEY.type));
      if (line.refuse_all) { expectRefusedAll(byType(RES.get(line.case) as Json[], KEY.type), line.refuse_all); continue; }
      expect([line.case, Math.abs(got.main_depth_chosen_m.value - line.chosen_depth_m) <= KEY.tolerance_m, Math.abs(got.main_gfa_with_suite_sqm.value - line.main_with_suite_m2) <= KEY.tolerance_m, Math.abs(got.suite_gfa_sqm.value - line.suite_m2) <= KEY.tolerance_m]).toEqual([line.case, true, true, true]);
      for (const [id, want] of Object.entries(line.expect as Json)) {
        const r = got[id] as Json | undefined;
        expect([line.case, id, r?.status]).toEqual([line.case, id, 'computed']);
        const tol = id === 'total_with_suite_sqm' ? KEY.tolerance_total_m2 : r?.unit === 'storeys' ? 0 : KEY.tolerance_m;
        expect([line.case, id, Math.abs((r?.value as number) - (want as number)) <= tol + 1e-12]).toEqual([line.case, id, true]);
      }
      if (line.refuse) for (const id of line.refuse.rows as string[]) expect([line.case, id, got[id]?.status, got[id]?.reason]).toEqual([line.case, id, 'not_evaluated', line.refuse.reason]);
    }
  });
});

describe('S2: identities on the golden 25 x the three garden-suite types', () => {
  it('the total is the main with the suite plus the suite wherever the split chose; the fitted depth is within the chosen depth; the seven refuse exactly where the pitched form leads', () => {
    let chosen = 0;
    for (const [caseId, res] of RES) {
      for (const bt of ADDONS) {
        const g = asMap(byType(res, bt.id));
        if (g.main_depth_chosen_m.status !== 'computed') continue;
        chosen += 1;
        const at = `${caseId} ${bt.id}`;
        expect([at, g.total_with_suite_sqm.status]).toEqual([at, 'computed']);
        expect([at, round9(g.total_with_suite_sqm.value)]).toEqual([at, round9(g.main_gfa_with_suite_sqm.value + g.suite_gfa_sqm.value)]);
        const pitchedLeads = (g.total_with_suite_sqm.flags as string[]).some((f) => f.startsWith('headline:') && f !== 'headline:gfa_flat_m2');
        const states = SEVEN.map((id) => g[id].status);
        expect([at, states.every((s) => s === 'not_evaluated')]).toEqual([at, pitchedLeads]);
        expect([at, states.every((s) => s === 'computed')]).toEqual([at, !pitchedLeads]);
        if (pitchedLeads) for (const id of SEVEN) expect([at, id, g[id].reason]).toEqual([at, id, 'fitted_storeys_above_max']);
        else expect([at, round9(g.main_depth_fit_with_suite_m.value) <= round9(g.main_depth_chosen_m.value)]).toEqual([at, true]);
      }
    }
    expect(chosen).toBe(66);
  });
});

describe('S3: by-law validation and the C12 parent pin', () => {
  it('height within height_max_m; main wall within l2(main_wall_height_m) where it applies; wall storeys <= storeys <= storeys_max; rear = lot depth - front - fitted depth, at least lot depth - front - chosen depth', () => {
    let checked = 0;
    let walls = 0;
    for (const [caseId, res] of RES) {
      const per = PER.get(caseId) as Json;
      for (const bt of ADDONS) {
        const g = asMap(byType(res, bt.id));
        if (g.main_storeys_fit_with_suite.status !== 'computed') continue;
        checked += 1;
        const at = `${caseId} ${bt.id}`;
        const base = Object.fromEntries((per[bt.addon_of].rows as Json[]).map((r) => [r.row, r])) as Json;
        const lotDepth = per[bt.id].input.geometry.lot_depth_m as number;
        if (base.height_max_m.status === 'computed') expect([at, g.main_height_fit_with_suite_m.value <= base.height_max_m.value + 1e-9]).toEqual([at, true]);
        const cell = per[bt.id].input.l2.main_wall_height_m as Json | undefined;
        if (cell && cell.s === 'applies' && cell.kind === 'number') { walls += 1; expect([at, g.main_wall_height_fit_with_suite_m.value <= cell.value + 1e-9]).toEqual([at, true]); }
        expect([at, g.main_wall_storeys_fit_with_suite.value <= g.main_storeys_fit_with_suite.value, g.main_storeys_fit_with_suite.value <= base.storeys_max.value]).toEqual([at, true, true]);
        const front = base.front_setback_used_m.value as number;
        expect([at, round9(g.main_rear_space_to_lot_line_with_suite_m.value)]).toEqual([at, round9(lotDepth - front - g.main_depth_fit_with_suite_m.value)]);
        expect([at, round9(g.main_rear_space_to_lot_line_with_suite_m.value) >= round9(lotDepth - front - g.main_depth_chosen_m.value)]).toEqual([at, true]);
      }
    }
    expect({ checked, walls }).toEqual({ checked: 41, walls: 27 });
  });

  it('C12: the six existing outputs equal the parent hash for hash, and emit is exactly the six in their order', () => {
    expect(S.buildingTypes.split.outputs.emit).toEqual(['suite_gfa', 'suite_footprint', 'depth', 'main_with', 'main_without', 'gain']);
    const got: Record<string, string> = {};
    for (const [caseId, res] of RES) {
      const six: unknown[] = [];
      for (const bt of ADDONS) six.push(...byType(res, bt.id).slice(0, 6).map(canon));
      got[caseId] = crypto.createHash('sha256').update(JSON.stringify(six)).digest('hex');
    }
    expect(got).toEqual(PIN.hashes);
  });
});

describe('S4: every garden-suite type emits the fourteen declared outputs, and every refusal path emits all of them with its one reason', () => {
  it('fourteen in declared order on every lot; computed means a number and a trace; not_evaluated means a reason; every at_choice entry has a label', () => {
    expect(declaredIds()).toHaveLength(14);
    for (const a of S.buildingTypes.split.outputs.at_choice as Json[]) expect([a.id, typeof a.label === 'string' && a.label.length > 0 && a.label !== a.id]).toEqual([a.id, true]);
    for (const [caseId, res] of RES) {
      for (const bt of ADDONS) {
        const rs = byType(res, bt.id);
        expect([caseId, bt.id, rs.map((r) => r.row)]).toEqual([caseId, bt.id, declaredIds()]);
        for (const r of rs) {
          const at = `${caseId} ${bt.id} ${r.row}`;
          expect([at, ['computed', 'not_evaluated'].includes(r.status)]).toEqual([at, true]);
          if (r.status === 'computed') expect([at, typeof r.value === 'number', (r.trace as Json[]).length > 0]).toEqual([at, true, true]);
          else expect([at, typeof r.reason === 'string' && r.reason.length > 0]).toEqual([at, true]);
        }
      }
    }
  });

  it('the five refusal paths: not permitted, no row-alone GFA, the gate shut, no candidate (3 m), no candidate (livable minimum)', () => {
    const d = S.buildingTypes.split;
    const edited = (field: string, edit: Json): Json => {
      const per = { ...(PER.get('A0175') as Json) };
      for (const bt of ADDONS) per[bt.addon_of] = { ...per[bt.addon_of], rows: (per[bt.addon_of].rows as Json[]).map((r) => (r.field_id === field ? { ...r, ...edit } : r)) };
      return per;
    };
    const notPermitted = SPLIT.splitResults(edited(d.alone.permission_row, { status: 'not_permitted', reason: 'planted_not_permitted' }), S) as Json[];
    for (const bt of ADDONS) expectRefusedAll(byType(notPermitted, bt.id), 'planted_not_permitted');
    const noAlone = SPLIT.splitResults(edited(d.alone.gfa_row, { status: 'not_evaluated', value: null, reason: 'planted_no_alone_gfa' }), S) as Json[];
    for (const bt of ADDONS) expectRefusedAll(byType(noAlone, bt.id), 'planted_no_alone_gfa');
    const shut = seeds();
    shut.buildingTypes.split.gate_rows = ['addon_storeys_fit'];
    const gate = SPLIT.splitResults(perTypeOf('A0097', shut), shut) as Json[];
    for (const bt of ADDONS) expectRefusedAll(byType(gate, bt.id), 'fitted_storeys_above_max');
    const narrow = (RES.get('A0375') as Json[]).filter((r) => r.result.reason === d.no_room_reasons.width).map((r) => r.building_type);
    expect(narrow.length).toBeGreaterThan(0);
    for (const t of new Set(narrow)) expectRefusedAll(byType(RES.get('A0375') as Json[], t), d.no_room_reasons.width);
    expectRefusedAll(byType(RES.get('A0388') as Json[], KEY.type), d.no_room_reasons.area);
  }, LONG);
});

describe('S5: the refusals of the flat copy are counted (expected until card B, MB-116; RR-0716 item 6)', () => {
  it('fitted_storeys_above_max on 4, 12 and 9 of the 25 lots (detached, houseplex, secondary suite): 25 of 66', () => {
    const counts: Record<string, number> = {};
    for (const res of RES.values()) for (const bt of ADDONS) if (asMap(byType(res, bt.id)).main_storeys_fit_with_suite.reason === 'fitted_storeys_above_max') counts[bt.id] = (counts[bt.id] ?? 0) + 1;
    expect(counts).toEqual({ detached_house_garden_suite: 4, detached_houseplex_garden_suite: 12, house_with_secondary_suite_garden_suite: 9 });
  });
});

describe('S6: the declared lists fail closed (planted, red)', () => {
  it('a missing emit, a renamed total_row and an at_choice row that does not exist each stop the split', () => {
    const per = PER.get('A0175') as Json;
    const noEmit = seeds();
    delete noEmit.buildingTypes.split.outputs.emit;
    expect(() => SPLIT.splitResults(per, noEmit)).toThrow(/split\.outputs\.emit/);
    const renamed = seeds();
    for (const p of renamed.buildingTypes.split.paths as Json[]) { p.total_row_old = p.total_row; delete p.total_row; }
    expect(() => SPLIT.splitResults(per, renamed)).toThrow(/total_with_suite_sqm names no row/);
    const absent = seeds();
    absent.buildingTypes.split.outputs.at_choice[0].row = 'addon_no_such_row';
    expect(() => SPLIT.splitResults(per, absent)).toThrow(/addon_no_such_row/);
  }, LONG);
});
