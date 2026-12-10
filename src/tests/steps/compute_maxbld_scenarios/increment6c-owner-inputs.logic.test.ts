// SPEC LINK: docs/specs/01-pipeline/69a_mcbylaw_register.md M-158, M-192, M-196, M-211, M-415 (the runRow seam: the renovation envelope and units rows);
//            docs/specs/01-pipeline/78_optimal_lot_configuration.md P5.6 (renovation); docs/specs/02-web-admin/126_maxbld_surface_standard.md §11a.9
//            (form -> input contract -> McBylaws re-evaluates -> stored, shared results; MF-19 D-5/D-6); McStorage ST-4 (no entry, no renovation row).
//
// task-97 (MB-42, INC-6c; joined task-98) · PLAN-97-v4 section 4 T1 (a) to (g) · RED FIRST (Spec 08 08_agents.md:490, RR-0225): the step core sets
// no owner_input on a batch row, renovation.js has no renovationInputs, building-types.json has no renovation.facts / envelope_rows / units_row,
// and reno_fsi_room_m2 reads the fact env_fsi_cap_m2, which no caller supplies, so every case below fails until the commit C code lands.
// Oracle: src/tests/fixtures/layer3/increment-6/examples.json (the approved McProof key, 2026-11-13; unchanged). A real-lot value that differs
// from the key is a STOP and an oracle ruling, never a fold (PLAN-97-v4 :131, :352).
// Units source (oracle ruling O97C, lane folder oracle-o97c.txt.last): env_units_max reads the detached_houseplex row units_max, as the key's
// exporter does (export-lots.mjs:37); F, G and S read the detached_house rows (envelope_rows). Lines labelled derived change no key value.
// Suite share (oracle ruling O97D, lane folder oracle-o97d.txt.last): reno_suite_max_interior_m2 reads l2(suite_interior_share_pct) from the
// house_with_secondary_suite class through renovation.cell_reads and one generic reader (renovation.js withCellReads); the key's 0.45 is that cell.
import { beforeAll, describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { goldenBatch, readJson, req, ROOT } from './golden25-harness';

type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- untyped CommonJS module surface

const CORE = ['scripts/lib/compute/compute-maxbld', 'scenarios.js'].join('-');
const DESCRIPTOR = ['scripts/compute-maxbld', 'scenarios.descriptor.json'].join('-');
const FIX = readJson('src/tests/fixtures/layer3/increment-6/examples.json');
const EXAMPLES = FIX.examples as Json[];
const EDGES = FIX.edge_cases_n6 as Json[];
const BT = readJson('scripts/seeds/bylaw/building-types.json');
const CAT = readJson('scripts/seeds/bylaw/layer3-catalogue.json');
const LV = readJson('scripts/seeds/logic_variables.json');
const SHARE = 'compute_maxbld_scenarios_reno_basement_livable_share';
/** One golden lot through the step takes about 3 s (measured 2026-12-09); each case runs a few lots, so each carries this timeout. */
const SLOW = 240_000;
const RELIEF = 'compute_maxbld_scenarios_relief_frontage_max_m';

/** Key field -> (renovation type, catalogue row) (derived from renovation.js and the catalogue rows; PLAN-97-v4 T1 (a)). */
const MAP: Record<string, Record<string, [string, string]>> = {
  RA: {
    addition_gfa: ['renovation_addition', 'reno_addition_gfa_m2'], total_after: ['renovation_addition', 'reno_total_after_m2'],
    up_gfa: ['renovation_addition', 'reno_up_gfa_m2'], back_gfa: ['renovation_addition', 'reno_back_gfa_m2'],
    back_footprint: ['renovation_addition', 'reno_back_footprint_m2'], back_storeys: ['renovation_addition', 'reno_back_storeys'],
    up_plate: ['renovation_addition', 'reno_up_plate_m2'], fsi_room: ['renovation_addition', 'reno_fsi_room_m2'],
    envelope_room: ['renovation_addition', 'reno_envelope_room_m2'],
    // MB-121 (task-191, named re-pin): the nine best-fit rows of Option 7
    ex_depth: ['renovation_addition', 'reno_ex_depth_m'], back_distance_max: ['renovation_addition', 'reno_back_distance_max_m'],
    back_depth_fit: ['renovation_addition', 'reno_back_depth_fit_m'], back_width: ['renovation_addition', 'reno_back_width_m'],
    back_footprint_fit: ['renovation_addition', 'reno_back_footprint_fit_m2'], back_rear_yard: ['renovation_addition', 'reno_back_rear_yard_m'],
    back_height: ['renovation_addition', 'reno_back_height_m'], back_main_wall: ['renovation_addition', 'reno_back_main_wall_m'],
    up_fit_gfa: ['renovation_addition', 'reno_up_fit_gfa_m2'],
  },
  RE: { gain: ['renovation_expand', 'reno_expand_gain_m2'], existing_gfa: ['renovation_expand', 'reno_existing_gfa_m2'] },
  RI: {
    floors_above_grade_count: ['renovation_interior', 'reno_floors_above_count'], basement_level_count: ['renovation_interior', 'reno_basement_level_count'],
    units_raw: ['renovation_interior', 'reno_units_raw'], units: ['renovation_interior', 'reno_units'], units_gain: ['renovation_interior', 'reno_units_gain'],
    suite_max_interior: ['renovation_interior', 'reno_suite_max_interior_m2'],
  },
  RB: { basement_livable_gain: ['renovation_basement_new', 'reno_basement_new_m2'] },
  RF: { basement_finish_livable_area: ['renovation_basement_finish', 'reno_basement_finish_m2'] },
  UB: { basement_livable_area: ['renovation_basement_underpinned', 'reno_basement_underpinned_m2'] },
};
/** The key rows that read the half-lot flag (10.5.20.40(6) on a semi half): increment 7 input, task-213; not asserted on a half_lot example. */
const READS_HALF = new Set(['RI.suite_max_interior']);
const TYPE_OF: Record<string, string> = Object.fromEntries((BT.renovation.rows as string[]).map((k, i) => [k, (BT.renovation.ids as string[])[i] as string]));
const RENOVATION_TYPES = BT.renovation.ids as string[];

let S: Json;
let RV: Json;
let ROWS: Json;
let CONFIG: Json;
let BATCH: { rows: Json[]; raw: Json };
const CASE_ID = new Map<string, number>();

/** The validated ctx.config: every declared variable at its seed default (the runtime-loader form). */
function seedConfig(): Json {
  const D = readJson(DESCRIPTOR);
  const out: Json = {};
  for (const d of D.config.logic_variables as Json[]) out[d.name] = LV[d.name].default;
  return out;
}

/** The owner entry as readRecordInputs maps it: absent keys stay absent (an unanswered field), never null. */
function ownerOf(owner: Json): Json {
  const out: Json = {};
  for (const [k, v] of Object.entries(owner)) if (v !== null && v !== undefined) out[k] = v;
  return out;
}

/** One materializeRows run over the named golden lots, each batch row patched (owner_input, entered_lot_area_m2, parcel fields). */
const RUNS = new Map<string, Json[]>();
function runLots(plants: Record<number, Json>, config: Json = CONFIG): Json[] {
  const memo = JSON.stringify([plants, config === CONFIG ? null : config]);
  if (!RUNS.has(memo)) RUNS.set(memo, runLotsOnce(plants, config));
  return RUNS.get(memo) as Json[];
}
function runLotsOnce(plants: Record<number, Json>, config: Json): Json[] {
  const rows = BATCH.rows.filter((r) => Object.prototype.hasOwnProperty.call(plants, r.id)).map((r) => {
    const p = plants[r.id] as Json;
    const { parcel: parcelPatch, ...rest } = p;
    return { ...r, ...(parcelPatch ? { parcel: { ...r.parcel, ...parcelPatch } } : {}), ...rest };
  });
  const out = S.materializeRows(rows, { config, lookups: BATCH.raw }) as Json;
  return out.rows.e1 as Json[];
}
const pick = (rows: Json[], pid: number, bt: string, f: string): Json | undefined => rows.find((r) => r.parcel_id === pid && r.building_type === bt && r.field_id === f);
const lotOf = (ex: Json): number => CASE_ID.get(ex.lot) as number;
const configFor = (ex: Json): Json => {
  const own = (ex.input?.settings ?? {}) as Json;
  return 'reno_basement_livable_share' in own ? { ...CONFIG, [SHARE]: own.reno_basement_livable_share } : CONFIG;
};
const settingsFor = (ex: Json): Json => ({
  houseplex_circulation_share: LV.houseplex_circulation_share.default,
  houseplex_unit_min_net_m2: LV.houseplex_unit_min_net_m2.default,
  [SHARE]: ((ex.input?.settings ?? {}) as Json).reno_basement_livable_share ?? LV[SHARE].default,
  compute_maxbld_scenarios_suite_interior_gfa_share: LV.compute_maxbld_scenarios_suite_interior_gfa_share.default,
  [RELIEF]: LV[RELIEF].default,
  // MB-121 (task-191): the settings the Option 7 best fit reads, from the logic-variable seed
  ...Object.fromEntries(['compute_maxbld_scenarios_plate_min_dimension_m', 's2_first_floor_above_grade_m', 's1_ceiling_min_m', 's1_floor_assembly_m', 's1_parapet_m'].map((n) => [n, LV[n].default])),
});

// MB-121 (task-191; RR-1053, RR-1054 item 1; rulings Sonnet-Rule-D191 five and six, 2026-12-09): on these five lots the stored main-wall cell is not
// evaluated with the roof-form condition, and key v9 reads condition_unknown:flat_or_shallow_roof for the Back main wall. The catalogue rows read
// This file compares no engine back_main_wall with the key (the engine is read here for refusal flags and units only), so it holds the cell table only.
const ROOF_FORM_UNKNOWN = { s: 'not_evaluated', kind: null, value: null, clause: 'harness', reason: 'condition_unknown:flat_or_shallow_roof' };
const ROOF_FORM_LOTS = new Set(['H-A0097-1', 'H-A0097-2', 'COV-1', 'E5', 'N6-23']);

/** The key's own 4 dp rounding (renovation.js r4, building-types.json renovation.params.scale_4dp). */
const r4 = (x: number): number => Math.round(x * BT.renovation.params.scale_4dp) / BT.renovation.params.scale_4dp;

/** One key field against one stored row: a number equal to the key at 4 dp (the key's rounding); a key object by status and reason; the no-FSI-cap text as status unlimited. */
function expectField(tag: string, want: unknown, row: Json | undefined): void {
  expect([tag, row === undefined]).toEqual([tag, false]);
  const r = row as Json;
  if (typeof want === 'number') {
    expect([tag, r.status, typeof r.value]).toEqual([tag, 'computed', 'number']);
    expect(Math.abs(r4(r.value as number) - want) < 1e-9, `${tag}: ${r.value} (4 dp ${r4(r.value as number)}) against the key ${want}`).toBe(true);
  } else if (want === BT.renovation.words.text.no_fsi_cap) {
    expect([tag, r.status, r.value ?? null]).toEqual([tag, 'unlimited', null]);
  } else if (want && typeof want === 'object') {
    const w = want as Json;
    expect([tag, r.status, r.reason ?? null, r.value ?? null]).toEqual([tag, w.status, w.reason ?? null, null]);
  }
}

/** Every key row of one example against the stored rows of one lot (PLAN-97-v4 T1 (a)). */
function expectKey(ex: Json, got: (bt: string, f: string) => Json | undefined, typeRows: (bt: string) => Json[]): void {
  // the key's flags are the key engine's (the fixture lists status and reason; renovationResults on the fixture input is proven equal to it,
  // increment6-renovation-examples.logic.test.ts)
  const engine = RV.renovationResults(ex.input, { ...settingsFor(ex), suite_share_of_interior: 0.45 }) as Json;
  for (const [K, fields] of Object.entries(MAP)) {
    const want = ex.expect[K] as Json;
    const bt = TYPE_OF[K] as string;
    if (want.status !== 'computed') {
      const mine = typeRows(bt);
      expect([ex.id, K, mine.length > 0]).toEqual([ex.id, K, true]);
      for (const r of mine) expect([ex.id, K, r.field_id, r.status, r.reason, r.value ?? null, [...(r.flags ?? [])].sort()]).toEqual([ex.id, K, r.field_id, want.status, want.reason, null, [...(engine[K].flags ?? [])].sort()]);
      continue;
    }
    for (const [f, [type, rowId]] of Object.entries(fields)) {
      if (ex.input.half_lot === true && READS_HALF.has(`${K}.${f}`)) continue;
      if (!(f in want)) continue;
      expectField(`${ex.id} ${K}.${f} (${type}/${rowId})`, want[f], got(type, rowId));
    }
  }
}

beforeAll(() => {
  S = req(path.join(ROOT, CORE)) as Json;
  RV = req(path.join(ROOT, 'scripts/lib/compute/maxbld/renovation.js')) as Json;
  ROWS = req(path.join(ROOT, 'scripts/lib/compute/maxbld/rows.js')) as Json;
  CONFIG = seedConfig();
  BATCH = goldenBatch();
  const expected = fs.readFileSync(path.join(ROOT, 'src/tests/fixtures/layer3/golden-25/expected.jsonl'), 'utf8')
    .split('\n').filter((l) => l.trim() !== '').map((l) => JSON.parse(l) as Json);
  for (const e of expected) CASE_ID.set(String(e.case), e.parcel_id as number);
}, SLOW);

describe('T1 (a): the approved key through the step, owner_input planted on each real golden lot', () => {
  it('every example sits on a golden lot, and every computed example has its houseplex units_max row computed with the key number (ruling O97C condition)', () => {
    for (const ex of EXAMPLES) {
      expect([ex.id, CASE_ID.has(ex.lot)]).toEqual([ex.id, true]);
      if (typeof ex.input.units_max !== 'number') continue;
      const rows = runLots({ [lotOf(ex)]: {} });
      const u = pick(rows, lotOf(ex), BT.renovation.units_row?.type, BT.renovation.units_row?.field);
      expect([ex.id, u?.status, u?.value]).toEqual([ex.id, 'computed', ex.input.units_max]);
    }
  }, SLOW);

  it.each(EXAMPLES.map((e) => [e.id, e] as [string, Json]))('%s: every reno_* row equals the key at 4 dp; every refused row carries the key status, reason and flags', (_id, ex) => {
    const pid = lotOf(ex);
    const rows = runLots({ [pid]: { owner_input: ownerOf(ex.input.owner) } }, configFor(ex));
    expectKey(ex, (bt, f) => pick(rows, pid, bt, f), (bt) => rows.filter((r) => r.parcel_id === pid && r.building_type === bt));
  }, SLOW);

  it('the envelope the step stores equals the key envelope on every real lot (F, G, S; a real-lot key cap equals G)', () => {
    for (const ex of EXAMPLES) {
      const pid = lotOf(ex);
      const rows = runLots({ [pid]: {} });
      const env = ex.input.envelope as Json;
      for (const [k, field] of Object.entries(BT.renovation.envelope_rows as Json)) {
        const r = pick(rows, pid, BT.renovation.envelope_by_half_lot.false, field as string) as Json;
        expect(Math.abs((r.value as number) - (env[k] as number)) < 5e-5, `${ex.id} ${k}`).toBe(true);
      }
      if (typeof env.fsi_cap_m2 === 'number') expect(Math.abs((env.fsi_cap_m2 as number) - (env.G_m2 as number)) < 5e-5, `${ex.id} cap`).toBe(true);
    }
  }, SLOW);

  it('RB, RF and UB units: the engine on the step-sourced input (envelope_rows and units_row) equals the key on every computed example', () => {
    for (const ex of EXAMPLES.filter((e) => typeof e.input.units_max === 'number')) {
      const pid = lotOf(ex);
      const rows = runLots({ [pid]: {} });
      const envelope: Json = { status: 'computed' };
      for (const [k, field] of Object.entries(BT.renovation.envelope_rows as Json)) envelope[k] = (pick(rows, pid, BT.renovation.envelope_by_half_lot.false, field as string) as Json).value;
      const units = pick(rows, pid, BT.renovation.units_row.type, BT.renovation.units_row.field) as Json;
      const input = { ...ex.input, envelope: { ...envelope, fsi_cap_m2: ex.input.envelope.fsi_cap_m2 }, units_max: units.value };
      const facts = RV.renovationInputs(input, settingsFor(ex)) as Json;
      expect([ex.id, facts.renovation_interior.facts?.[BT.renovation.facts.units_max]]).toEqual([ex.id, ex.input.units_max]);
      const out = RV.renovationResults(input, { ...settingsFor(ex), suite_share_of_interior: 0.45 }) as Json;
      for (const K of ['RI', 'RB', 'RF', 'UB']) {
        if (ex.expect[K].status !== 'computed') continue;
        expect([ex.id, K, out[K].units]).toEqual([ex.id, K, ex.expect[K].units]);
      }
      expect([ex.id, out.RI.units_gain]).toEqual([ex.id, ex.expect.RI.units_gain]);
    }
  }, SLOW);

  it('the 49 synthetic edge cases (MB-121, task-191: 47 plus N6-40-height and N6-41-zero-width) run through runAllRows with renovationInputs facts (an fsi cell of 1 and a lot area equal to the cap, or an unlimited fsi cell when the cap is null)', () => {
    const seeds = {
      catalogue: CAT, switchboard: readJson('scripts/seeds/bylaw/switchboard.json'), buildingTypes: BT, logicVariables: LV,
      vocab: readJson('scripts/seeds/bylaw/vocab.json'), layer2Classes: readJson('scripts/seeds/bylaw/layer2-scope.json').classes,
      layer2Options: readJson('scripts/seeds/bylaw/layer2-scope.json').options,
    };
    for (const ex of EDGES) {
      const cap = ex.input.envelope.fsi_cap_m2;
      // the harness supplies the cells directly, suite_interior_share_pct 45 included (150.10.40.40(1)): it does NOT exercise the cross-class
      // reader (renovation.cell_reads, oracle ruling O97D); the real-lot cases above and the O97D block below do
      const l2 = {
        fsi: typeof cap === 'number' ? { s: 'applies', kind: 'number', value: 1, clause: 'harness', reason: null } : { s: 'applies', kind: 'unlimited', value: null, clause: 'harness', reason: null },
        suite_interior_share_pct: { s: 'applies', kind: 'number', value: 45, clause: 'harness', reason: null },
        // MB-121 (task-191): the height and main-wall cells the best-fit rows h and i read, from the key's stated fit limits
        main_wall_height_m: ROOF_FORM_LOTS.has(ex.id) ? ROOF_FORM_UNKNOWN : typeof ex.input.fit?.main_wall_max_m === 'number' ? { s: 'applies', kind: 'number', value: ex.input.fit.main_wall_max_m, clause: 'harness', reason: null } : { s: 'applies', kind: 'unregulated', value: null, clause: 'harness', reason: null },
        ...(typeof ex.input.fit?.height_max_m === 'number' ? { height_m: { s: 'applies', kind: 'number', value: ex.input.fit.height_max_m, clause: 'harness', reason: null } } : {}),
      };
      const per = RV.renovationInputs(ex.input, settingsFor(ex)) as Json;
      const lvs = { ...LV, [SHARE]: { ...LV[SHARE], value: settingsFor(ex)[SHARE] } };
      const byType = new Map<string, Json[]>();
      for (const bt of RENOVATION_TYPES) {
        const p = per[bt] as Json;
        let res = ROWS.runAllRows({ seeds: { ...seeds, logicVariables: lvs }, buildingType: bt, l2, geometry: { lot_area_m2: typeof cap === 'number' ? cap : 1000, lot_frontage_m: ex.input.lot.frontage_m, ...(typeof ex.input.lot.depth_m === 'number' ? { lot_depth_m: ex.input.lot.depth_m } : {}) }, facts: p.facts ?? {}, flags: {}, perm: {} }) as Json[];
        res = res.map((r) => RV.notApplicableResult(r)); // MB-121 (task-191, Sonnet-Rule-D191 route A): the declared not_applicable words
        if (p.refusal) res = res.map((r) => ({ ...r, status: p.refusal.status, reason: p.refusal.reason, value: null, flags: p.refusal.flags ?? [] }));
        byType.set(bt, res);
      }
      expectKey(ex, (bt, f) => (byType.get(bt) ?? []).find((r) => r.row === f), (bt) => (byType.get(bt) ?? []).map((r) => ({ ...r, field_id: r.row })));
    }
  }, SLOW);

  it('derived invariants (labelled derived; no key value moves): expand gain >= addition, and expand gain = max(0, G - existing GFA)', () => {
    for (const ex of EXAMPLES.filter((e) => e.expect.RA.status === 'computed')) {
      const pid = lotOf(ex);
      const rows = runLots({ [pid]: { owner_input: ownerOf(ex.input.owner) } }, configFor(ex));
      const gain = (pick(rows, pid, 'renovation_expand', 'reno_expand_gain_m2') as Json).value as number;
      const add = (pick(rows, pid, 'renovation_addition', 'reno_addition_gfa_m2') as Json).value as number;
      const existing = (pick(rows, pid, 'renovation_expand', 'reno_existing_gfa_m2') as Json).value as number;
      expect(gain + 5e-5 >= add, ex.id).toBe(true);
      expect(Math.abs(gain - Math.max(0, (ex.input.envelope.G_m2 as number) - existing)) < 5e-5, ex.id).toBe(true);
    }
  }, SLOW);
});

describe('T1 (a): the suite cell the renovation interior row reads (oracle ruling O97D: renovation.cell_reads, one generic reader)', () => {
  const CELLS = req(path.join(ROOT, 'scripts/lib/compute/maxbld/layer2-cells.js')) as Json;
  const reads = (): [string, Json][] => RV.cellReadsOf(BT.renovation, 'renovation_interior') as [string, Json][];
  const numeric = (): Json[] => EXAMPLES.filter((e) => typeof e.expect.RI?.suite_max_interior === 'number');
  it('the stored cell the reader gives is 45 pct (150.10.40.40(1)) on every golden lot where the key holds a suite number', () => {
    expect(reads().length).toBeGreaterThan(0);
    const lots = new Set(numeric().map((e) => lotOf(e)));
    expect(lots.size).toBeGreaterThan(0);
    const own = (BT.rows as Json[]).find((r) => r.id === 'renovation_interior') as Json;
    for (const pid of lots) {
      const cells = (BATCH.rows.find((r) => r.id === pid) as Json).cells as Json[];
      const mine = CELLS.decodeCells(cells, own.class, own.structure).cells as Json;
      const read = RV.withCellReads(mine, reads(), (cls: string, st: string) => CELLS.decodeCells(cells, cls, st).cells) as Json;
      for (const [target] of reads()) expect([pid, target, read[target]?.s, read[target]?.kind, read[target]?.value]).toEqual([pid, target, 'applies', 'number', 45]);
    }
  }, SLOW);
  it('a declared cell absent from the declared class is dropped, so the row reads a missing input, never a number', () => {
    const out = RV.withCellReads({ suite_interior_share_pct: { s: 'applies', kind: 'number', value: 45 } }, reads(), () => ({})) as Json;
    for (const [target] of reads()) expect(Object.prototype.hasOwnProperty.call(out, target)).toBe(false);
  }, SLOW);
  it('plant (must go red without the declaration): with renovation.cell_reads removed, the suite row of L-A0175 is not_evaluated no_candidate', () => {
    const ex = EXAMPLES.find((e) => e.id === 'L-A0175') as Json;
    const pid = lotOf(ex);
    const seedBT = req(path.join(ROOT, 'scripts/seeds/bylaw/building-types.json')) as Json; // the object the step core required
    const saved = seedBT.renovation.cell_reads;
    let row: Json | undefined;
    try {
      delete seedBT.renovation.cell_reads;
      row = pick(runLotsOnce({ [pid]: { owner_input: ownerOf(ex.input.owner) } }, CONFIG), pid, 'renovation_interior', 'reno_suite_max_interior_m2');
    } finally {
      seedBT.renovation.cell_reads = saved;
    }
    expect([row?.status, row?.value ?? null, String(row?.reason).includes('no_candidate')]).toEqual(['not_evaluated', null, true]);
    const back = pick(runLotsOnce({ [pid]: { owner_input: ownerOf(ex.input.owner) } }, CONFIG), pid, 'renovation_interior', 'reno_suite_max_interior_m2');
    expectField('L-A0175 suite, declaration restored', ex.expect.RI.suite_max_interior, back);
  }, SLOW);
});

describe('T1 (b): each input changes the result, one case per input, on A0175 (task-98)', () => {
  const base = { footprint_m2: 72.68, storeys: 2, basement: 'unfinished', empty_lot: false };
  const pidA = (): number => CASE_ID.get('A0175_26NY') as number;
  const on = (owner: Json | null, extra: Json = {}): Json[] => runLots({ [pidA()]: { ...(owner ? { owner_input: owner } : {}), ...extra } });
  const v = (rows: Json[], bt: string, f: string): Json => pick(rows, pidA(), bt, f) as Json;

  it('footprint 72.68 -> 80 moves reno_existing_gfa_m2', () => {
    expect(v(on(base), 'renovation_expand', 'reno_existing_gfa_m2').value).not.toBe(v(on({ ...base, footprint_m2: 80 }), 'renovation_expand', 'reno_existing_gfa_m2').value);
  }, SLOW);
  it('storeys 2 -> 1.5 moves reno_existing_gfa_m2', () => {
    expect(v(on(base), 'renovation_expand', 'reno_existing_gfa_m2').value).not.toBe(v(on({ ...base, storeys: 1.5 }), 'renovation_expand', 'reno_existing_gfa_m2').value);
  }, SLOW);
  it('basement unfinished -> none turns renovation_basement_new computed and renovation_basement_finish not_applicable', () => {
    const before = on(base);
    const after = on({ ...base, basement: 'none' });
    expect(v(before, 'renovation_basement_new', 'reno_basement_new_m2').status).toBe('not_applicable');
    expect(v(after, 'renovation_basement_new', 'reno_basement_new_m2').status).toBe('computed');
    expect(v(before, 'renovation_basement_finish', 'reno_basement_finish_m2').status).toBe('computed');
    expect(v(after, 'renovation_basement_finish', 'reno_basement_finish_m2').status).toBe('not_applicable');
  }, SLOW);
  it('empty_lot yes with a footprint planted gives not_applicable vacant_lot on all six types (vacant is read first)', () => {
    const rows = on({ ...base, empty_lot: true }).filter((r) => RENOVATION_TYPES.includes(r.building_type));
    expect(new Set(rows.map((r) => r.building_type)).size).toBe(6);
    for (const r of rows) expect([r.building_type, r.field_id, r.status, r.reason]).toEqual([r.building_type, r.field_id, 'not_applicable', BT.renovation.words.reason.vacant_lot]);
  }, SLOW);
  it('derived: lawfully_existing_status no with footprint 110 (above F 98.77, frontage 7.61) moves reno_up_plate_m2 from 110 to 98.77; unanswered keeps 110 (relief, R+25)', () => {
    const unanswered = v(on({ ...base, footprint_m2: 110 }), 'renovation_addition', 'reno_up_plate_m2');
    const no = v(on({ ...base, footprint_m2: 110, lawfully_existing_status: 'no' }), 'renovation_addition', 'reno_up_plate_m2');
    expect(Math.abs((unanswered.value as number) - 110) < 5e-5).toBe(true);
    expect(Math.abs((no.value as number) - 98.77) < 5e-5).toBe(true);
    const engine = RV.renovationResults({ owner: { ...base, footprint_m2: 110 }, envelope: { F_m2: 98.77, G_m2: 153.252, S_storeys: 4, status: 'computed' }, lot: { frontage_m: 7.61, zone_class: 'R' }, units_max: 4 }, settingsFor({})) as Json;
    expect(engine.disclosures).toContain(BT.renovation.words.disclosure.relief_71_1_precondition_taken_as_holding);
  }, SLOW);
  it('derived boundary pair: a frontage equal to the relief setting gets relief, one step over gets none (the value read from the settings seed)', () => {
    const at = LV[RELIEF].default as number;
    const input = (fr: number): Json => ({ owner: { ...base, footprint_m2: 110 }, envelope: { F_m2: 98.77, G_m2: 153.252, S_storeys: 4, status: 'computed' }, lot: { frontage_m: fr, zone_class: 'R' }, units_max: 4 });
    const relief = BT.renovation.facts.relief as string;
    expect((RV.renovationInputs(input(at), settingsFor({})) as Json).renovation_addition.facts[relief]).toBe(1);
    expect((RV.renovationInputs(input(at + 0.01), settingsFor({})) as Json).renovation_addition.facts[relief]).toBe(0);
  }, SLOW);
  it('an entered lot area moves gfa_max_m2 on detached_house where FSI binds', () => {
    const city = v(on(null), 'detached_house', 'gfa_max_m2');
    const area = (BATCH.rows.find((r) => r.id === pidA()) as Json).parcel.lot_size_sqm as number;
    const entered = v(on(null, { entered_lot_area_m2: area + 40 }), 'detached_house', 'gfa_max_m2');
    expect(city.status).toBe('computed');
    expect(entered.status).toBe('computed');
    expect(entered.value).toBeGreaterThan(city.value as number);
  }, SLOW);
  // MB-121 (task-191, RR-1022 Q5, named re-pin): the house-row refusal holds on the envelope-gated types only (renovation.envelope_gated);
  // Gut job and the basement types are computed without the new-house size. Was: every renovation row carries the refusal.
  it('a lot with a null City area and an entry: every envelope-gated renovation row carries the house-row refusal of gfa_max_m2, value null', () => {
    const rows = on(base, { parcel: { lot_size_sqm: null } });
    const gfa = v(rows, 'detached_house', 'gfa_max_m2');
    expect(gfa.status).not.toBe('computed');
    const reno = rows.filter((r) => (BT.renovation.envelope_gated as string[]).includes(r.building_type));
    expect(reno.length).toBeGreaterThan(0);
    expect(rows.some((r) => r.building_type === 'renovation_interior' && r.status === 'computed')).toBe(true);
    for (const r of reno) expect([r.building_type, r.field_id, r.status, r.reason, r.value]).toEqual([r.building_type, r.field_id, 'not_evaluated', `${BT.renovation.words.reason.house_row_prefix}${gfa.reason ?? gfa.status}`, null]);
  }, SLOW);
});

describe('T1 (c): only that lot moves (whole rows deep-compared, every column)', () => {
  const A = (): number => CASE_ID.get('A0175_26NY') as number;
  const B = (): number => CASE_ID.get('A0289_26TEY') as number;
  const key = (r: Json): string => `${r.parcel_id}|${r.building_type}|${r.field_id}`;
  it('(c1) a house entry: the other lot and the planted lot non-renovation rows deep-equal a run with no entry; renovation rows only on the planted lot', () => {
    const none = runLots({ [A()]: {}, [B()]: {} });
    const planted = runLots({ [A()]: { owner_input: { footprint_m2: 72.68, storeys: 2, basement: 'unfinished' } }, [B()]: {} });
    const plain = planted.filter((r) => !RENOVATION_TYPES.includes(r.building_type));
    expect(plain).toEqual(none);
    const reno = planted.filter((r) => RENOVATION_TYPES.includes(r.building_type));
    expect(reno.length).toBeGreaterThan(0);
    expect(new Set(reno.map((r) => r.parcel_id))).toEqual(new Set([A()]));
  }, SLOW);
  it('(c2) a lot-size entry: gfa_max_m2 of the planted lot moves, no renovation row exists (ST-4), the other lot deep-equals a run with no entry', () => {
    const none = runLots({ [A()]: {}, [B()]: {} });
    const area = (BATCH.rows.find((r) => r.id === A()) as Json).parcel.lot_size_sqm as number;
    const planted = runLots({ [A()]: { entered_lot_area_m2: area + 40 }, [B()]: {} });
    expect(planted.filter((r) => RENOVATION_TYPES.includes(r.building_type))).toEqual([]);
    expect(planted.filter((r) => r.parcel_id === B())).toEqual(none.filter((r) => r.parcel_id === B()));
    const g = (rows: Json[]): Json => rows.find((r) => key(r) === `${A()}|detached_house|gfa_max_m2`) as Json;
    expect(g(planted).value).not.toBe(g(none).value);
  }, SLOW);
});

describe('T1 (d): the no-FSI-cap proof (H-A0097)', () => {
  it('reno_fsi_room_m2 stores status unlimited with value null, and reno_addition_gfa_m2 equals the key', () => {
    const ex = EXAMPLES.find((e) => e.id === 'H-A0097-1') as Json;
    const pid = lotOf(ex);
    const rows = runLots({ [pid]: { owner_input: ownerOf(ex.input.owner) } });
    const room = pick(rows, pid, 'renovation_addition', 'reno_fsi_room_m2') as Json;
    expect([room.status, room.value ?? null]).toEqual(['unlimited', null]);
    expectField('H-A0097-1 addition', ex.expect.RA.addition_gfa, pick(rows, pid, 'renovation_addition', 'reno_addition_gfa_m2'));
  }, SLOW);
});

describe('T1 (e): data locks', () => {
  const R = (): Json => BT.renovation;
  const factIds = (): Set<string> => new Set((CAT.facts as Json[]).map((f) => f.id as string));
  const renoRows = (): Json[] => (CAT.rows as Json[]).filter((r) => [].concat(r.building_type).some((b: string) => RENOVATION_TYPES.includes(b)));
  it('every renovation.facts value is a declared catalogue fact, and every fact a renovation row reads from request.owner_input or the M-415 seam is in the map', () => {
    const values = new Set(Object.values(R().facts as Json) as string[]);
    for (const v of values) expect([v, factIds().has(v)]).toEqual([v, true]);
    for (const f of CAT.facts as Json[]) {
      const src = String(f.source);
      if (src.startsWith('request.owner_input') || src.includes('M-415 seam')) expect([f.id, values.has(f.id)]).toEqual([f.id, true]);
    }
    expect(factIds().has('env_fsi_cap_m2')).toBe(false);
  }, SLOW);
  it('the renovation types follow detached_house and detached_houseplex in building-types.json rows (their rows are read first)', () => {
    const ids = (BT.rows as Json[]).map((r) => r.id as string);
    for (const t of RENOVATION_TYPES) {
      expect(ids.indexOf(t)).toBeGreaterThan(ids.indexOf(R().envelope_by_half_lot.false));
      expect(ids.indexOf(t)).toBeGreaterThan(ids.indexOf(R().units_row.type));
    }
  }, SLOW);
  it('envelope_rows has exactly F_m2, G_m2 and S_storeys, each a field of the detached_house rows; units_row names the detached_houseplex units_max (ruling O97C)', () => {
    expect(Object.keys(R().envelope_rows).sort()).toEqual(['F_m2', 'G_m2', 'S_storeys']);
    const fieldsOf = (bt: string): Set<string> => new Set((CAT.rows as Json[]).filter((r) => [].concat(r.building_type).includes(bt as never)).map((r) => r.id as string));
    for (const f of Object.values(R().envelope_rows) as string[]) expect([f, fieldsOf('detached_house').has(f)]).toEqual([f, true]);
    expect(R().units_row).toEqual({ type: 'detached_houseplex', field: 'units_max' });
    expect(fieldsOf('detached_houseplex').has('units_max')).toBe(true);
    expect(String((CAT.facts as Json[]).find((f) => f.id === R().facts.units_max)?.source)).toContain('detached_houseplex row units_max');
  }, SLOW);
  it('every renovation.facts key is a name renovationInputs produces (the facts map is keyed by input name; replaces the dropped ids-order lock, ruling O97D point 4)', () => {
    const per = RV.renovationInputs({ owner: { footprint_m2: 72.68, storeys: 2, basement: 'unfinished' }, envelope: { F_m2: 98.77, G_m2: 153.252, S_storeys: 4, status: 'computed' }, lot: { frontage_m: 7.61, zone_class: 'R' }, units_max: 4 }, settingsFor({})) as Json;
    expect(Object.keys(per.renovation_addition.facts as Json).sort()).toEqual((Object.values(R().facts) as string[]).sort());
  }, SLOW);
  it('cell_reads (oracle ruling O97D): each entry is exactly {class, structure}, names a class of a building-types row, and its target is read as l2(<target>) by a catalogue row of a renovation type', () => {
    const entries = Object.entries(R().cell_reads as Json);
    expect(entries.length).toBeGreaterThan(0);
    const classes = new Set((BT.rows as Json[]).map((r) => r.class as string));
    for (const [target, decl] of entries) {
      expect([target, Object.keys(decl as Json).sort()]).toEqual([target, ['class', 'structure']]);
      expect([target, classes.has((decl as Json).class)]).toEqual([target, true]);
      expect([target, (BT.rows as Json[]).some((r) => r.class === (decl as Json).class && r.structure === (decl as Json).structure)]).toEqual([target, true]);
      expect([target, renoRows().some((r) => String(r.expression).includes(`l2(${target})`))]).toEqual([target, true]);
    }
  }, SLOW);
  it('no catalogue row listing a renovation type reads a neighbour fact (named from the neighbour-facts module, not retyped)', () => {
    const NF = req(path.join(ROOT, 'scripts/lib/compute/maxbld/neighbour-facts.js')) as Json;
    const names = Object.keys(NF.neighbourFacts({ user: [], neighbours: [], own: null, street: [], zone: [], ring: [] }, 1).facts as Json);
    expect(names.length).toBeGreaterThan(0);
    for (const r of renoRows()) for (const n of names) expect([r.id, n, new RegExp(`\\b${n}\\b`).test(String(r.expression))]).toEqual([r.id, n, false]);
  }, SLOW);
});

describe('T1 (f): the cost-line area rows (task-79, RR-0944)', () => {
  it('with owner_input on A0175 the rows hold each (building_type, field_id) pair of the Part R lines of SCENARIO_COST_LINES; with no owner input none', () => {
    const PC = req(path.join(ROOT, 'scripts/lib/parcel-cost.js')) as Json;
    const partR = (PC.SCENARIO_COST_LINES as Json[]).filter((l) => RENOVATION_TYPES.includes(l.buildingType));
    expect(partR.length).toBe(6);
    const pid = CASE_ID.get('A0175_26NY') as number;
    const planted = runLots({ [pid]: { owner_input: { footprint_m2: 72.68, storeys: 2, basement: 'unfinished' } } });
    const none = runLots({ [pid]: {} });
    for (const l of partR) {
      expect([l.id, pick(planted, pid, l.buildingType, l.fieldId) !== undefined]).toEqual([l.id, true]);
      expect([l.id, pick(none, pid, l.buildingType, l.fieldId) !== undefined]).toEqual([l.id, false]);
    }
  }, SLOW);
});

describe('T1 (g): a renovation switch off is kept under the refusal override', () => {
  it('renovation_basement_new switched off reads switched_off:<id> with the planted entry, and the refusal does not replace it', () => {
    const SW = readJson('scripts/seeds/bylaw/switchboard.json');
    const id = 'building_type:renovation_basement_new';
    for (const r of SW.rows as Json[]) if (r.id === id) r.state = 'off';
    const seeds = {
      catalogue: CAT, switchboard: SW, buildingTypes: BT, logicVariables: LV, vocab: readJson('scripts/seeds/bylaw/vocab.json'),
      layer2Classes: readJson('scripts/seeds/bylaw/layer2-scope.json').classes, layer2Options: readJson('scripts/seeds/bylaw/layer2-scope.json').options,
    };
    const owner = { footprint_m2: 72.68, storeys: 2, basement: 'unfinished' };
    const per = RV.renovationInputs({ owner, envelope: { F_m2: 98.77, G_m2: 153.252, S_storeys: 4, status: 'computed' }, lot: { frontage_m: 7.61, zone_class: 'R' }, units_max: 4 }, settingsFor({})) as Json;
    expect(per.renovation_basement_new.refusal?.status).toBe('not_applicable');
    const rows = S.buildParcelRows({ parcel_id: 1, owner_input: owner, buildingType: 'renovation_basement_new', refusal: per.renovation_basement_new.refusal, facts: {}, geometry: {}, l2: {} }, seeds, {}) as Json[];
    expect(rows.length).toBeGreaterThan(0);
    for (const r of rows) expect([r.field_id, r.status, r.reason]).toEqual([r.field_id, 'not_evaluated', `switched_off:${id}`]);
  }, SLOW);
});
