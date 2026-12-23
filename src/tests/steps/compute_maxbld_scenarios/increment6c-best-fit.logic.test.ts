// SPEC LINK: docs/specs/01-pipeline/69a_mcbylaw_register.md M-169, M-206, M-211(2), M-378, M-385, M-386, M-476, M-480 (refuse and flag words);
//            docs/specs/01-pipeline/78_optimal_lot_configuration.md P5.6 (renovation), P5.9 (the plate minimum dimension);
//            docs/specs/01-pipeline/88_parcel_cost_model.md (Back priced at its capped size).
//
// task-191 (MB-121, MF-134) · PLAN-191-v3e section 7, T1 to T7 · RED FIRST (Spec 08 08_agents.md:490, RR-0225): the catalogue has 162 rows and
// no best-fit row, building-types.json renovation has no fit_rows, envelope_gated or not_applicable words, the switchboard has 208 rows, and
// renovation.js computes no best-fit field, so every case below fails until the commit D code lands.
// Rulings: RR-1001 item 4 (MD:5309, "the max distance back needs to be calculated and a best fit made"), RR-1022 Q1 to Q5 (MD:5432),
// RR-1025 (answer A: a Back under the plate minimum reads No Back fits), O-1 to O-24 (the plan's grounder rulings), Sonnet-Rule-D191
// (route A: rows h and i refuse with a word that building-types.json renovation declares a not_applicable word; the step restates the status).
// Oracle: src/tests/fixtures/layer3/increment-6/examples.json, McProof key v7 (sha256 8c39fad41accb311b6475abc2ab6f6b51bb308012ff7b98e75c40df50f876421;
// 26 examples, 49 edge cases). A value that differs from the key is a STOP and an oracle ruling, never a fold.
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
const ALL = [...EXAMPLES, ...EDGES];
const BT = readJson('scripts/seeds/bylaw/building-types.json');
const CAT = readJson('scripts/seeds/bylaw/layer3-catalogue.json');
const SWB = readJson('scripts/seeds/bylaw/switchboard.json');
const LV = readJson('scripts/seeds/logic_variables.json');
const SLOW = 240_000;
const SHARE = 'compute_maxbld_scenarios_reno_basement_livable_share';
const RELIEF = 'compute_maxbld_scenarios_relief_frontage_max_m';
const PLATE_MIN = 'compute_maxbld_scenarios_plate_min_dimension_m';
const FIT_SETTINGS = ['s2_first_floor_above_grade_m', 's1_ceiling_min_m', 's1_floor_assembly_m', 's1_parapet_m'];
const FLAG = 'existing_depth_from_footprint_assumed';
const REVISION_SWITCH = 'formula:reno_back_gfa_m2:increment_6b';

/** The nine best-fit rows (PLAN-191-v3e section 6.1 a, b, d to j), in catalogue order, and the key field each one holds. */
const FIT: [string, string][] = [
  ['ex_depth', 'reno_ex_depth_m'],
  ['back_distance_max', 'reno_back_distance_max_m'],
  ['back_depth_fit', 'reno_back_depth_fit_m'],
  ['back_width', 'reno_back_width_m'],
  ['back_footprint_fit', 'reno_back_footprint_fit_m2'],
  ['back_rear_yard', 'reno_back_rear_yard_m'],
  ['back_height', 'reno_back_height_m'],
  ['back_main_wall', 'reno_back_main_wall_m'],
  ['up_fit_gfa', 'reno_up_fit_gfa_m2'],
];
const FIT_IDS = FIT.map(([, id]) => id);
/** Rows a, b, d, f and g: the rows that read the assumed existing depth (section 6.3, the flag). */
const FLAGGED = ['ex_depth', 'back_distance_max', 'back_depth_fit', 'back_footprint_fit', 'back_rear_yard'];
/** The RA rows the A key moves besides the nine (row c, the addition and the total after). */
const RA_MOVED: [string, string][] = [['back_gfa', 'reno_back_gfa_m2'], ['addition_gfa', 'reno_addition_gfa_m2'], ['total_after', 'reno_total_after_m2']];
const RA_ROWS = [...FIT, ...RA_MOVED];

// MB-121 (task-191; RR-1053, RR-1054 item 1; rulings Sonnet-Rule-D191 five and six, 2026-12-09): on these five lots the stored main-wall cell is not
// evaluated with the roof-form condition, and key v9 reads condition_unknown:flat_or_shallow_roof for the Back main wall. The catalogue rows read
// the cell and give that word; the engine (renovationResults) has no cell input and gives its own word below. That engine word reaches no stored
// row (renovation.js renovationInputs reads only each type's status, reason and flags), so it is a named, pinned divergence, not a skip:
// the engine column asserts exactly this word, and a test fails if it ever equals the key's word (then remove the entry).
const ROOF_FORM_UNKNOWN = { s: 'not_evaluated', kind: null, value: null, clause: 'harness', reason: 'condition_unknown:flat_or_shallow_roof' };
const ROOF_FORM_LOTS = new Set(['H-A0097-1', 'H-A0097-2', 'COV-1', 'E5', 'N6-23']);
const ENGINE_WALL: Record<string, string> = { 'H-A0097-1': 'missing_input:env_wall_storeys', 'H-A0097-2': 'missing_input:env_wall_storeys', 'COV-1': 'missing_input:env_wall_storeys', E5: 'missing_input:env_wall_storeys', 'N6-23': 'missing_input:env_wall_storeys' };
/** The engine's expected value of one RA field: the key's, except the pinned back_main_wall divergence on the five lots. */
const engineWant = (id: string, f: string, want: unknown): unknown => (f === 'back_main_wall' && ENGINE_WALL[id] ? { status: 'not_evaluated', reason: ENGINE_WALL[id] } : want);

const byId = (id: string): Json => ALL.find((c) => c.id === id) as Json;
const r4 = (x: number): number => Math.round(x * BT.renovation.params.scale_4dp) / BT.renovation.params.scale_4dp;
const isNum = (x: unknown): x is number => typeof x === 'number' && Number.isFinite(x);
const rowIdOf = (f: string): string => (RA_ROWS.find(([k]) => k === f) as [string, string])[1];

/** The engine settings: the key's own settings plus every setting the best fit reads, from the logic-variable seed (arm L: no literal). */
const settingsFor = (ex: Json): Json => ({
  houseplex_circulation_share: LV.houseplex_circulation_share.default,
  houseplex_unit_min_net_m2: LV.houseplex_unit_min_net_m2.default,
  [SHARE]: ((ex.input?.settings ?? {}) as Json).reno_basement_livable_share ?? LV[SHARE].default,
  compute_maxbld_scenarios_suite_interior_gfa_share: LV.compute_maxbld_scenarios_suite_interior_gfa_share.default,
  [RELIEF]: LV[RELIEF].default,
  [PLATE_MIN]: LV[PLATE_MIN].default,
  ...Object.fromEntries(FIT_SETTINGS.map((n) => [n, LV[n].default])),
  suite_share_of_interior: 0.45,
  extension_window: { rd: [12.0, 18.0], rsrm: [12.0, 12.0] },
});

let RV: Json;
let ROWS: Json;
let S: Json;
let VALIDATE: Json;
beforeAll(() => {
  RV = req(path.join(ROOT, 'scripts/lib/compute/maxbld/renovation.js')) as Json;
  ROWS = req(path.join(ROOT, 'scripts/lib/compute/maxbld/rows.js')) as Json;
  VALIDATE = req(path.join(ROOT, 'scripts/lib/compute/maxbld/catalogue.js')) as Json;
  S = req(path.join(ROOT, CORE)) as Json;
});
const engine = (ex: Json): Json => RV.renovationResults(ex.input, settingsFor(ex)) as Json;

/** One key value against one result value: a number at 4 dp; an object by status, reason and (when the key states them) flags. */
function same(tag: string, want: unknown, got: unknown): void {
  if (typeof want === 'number') {
    expect([tag, typeof got]).toEqual([tag, 'number']);
    expect(Math.abs(r4(got as number) - want) < 1e-9, `${tag}: ${String(got)} against the key ${want}`).toBe(true);
    return;
  }
  const w = want as Json;
  const g = (got ?? {}) as Json;
  expect([tag, g.status, g.reason ?? null]).toEqual([tag, w.status, w.reason ?? null]);
  if (Array.isArray(w.flags)) expect([tag, [...(g.flags ?? [])].sort()]).toEqual([tag, [...w.flags].sort()]);
}

/** The catalogue path: renovation_addition of one case through runAllRows on renovationInputs facts (the increment6c-owner-inputs harness). */
function seedsWith(switchboard: Json): Json {
  const scope = readJson('scripts/seeds/bylaw/layer2-scope.json');
  return { catalogue: CAT, switchboard, buildingTypes: BT, logicVariables: LV, vocab: readJson('scripts/seeds/bylaw/vocab.json'), layer2Classes: scope.classes, layer2Options: scope.options };
}
function catalogueRows(ex: Json, switchboard: Json = SWB): Json[] {
  const cap = ex.input.envelope.fsi_cap_m2;
  const fit = (ex.input.fit ?? {}) as Json;
  const cell = (v: unknown): Json => (isNum(v) ? { s: 'applies', kind: 'number', value: v, clause: 'harness', reason: null } : { s: 'applies', kind: 'unregulated', value: null, clause: 'harness', reason: null });
  const l2: Json = {
    fsi: typeof cap === 'number' ? cell(1) : { s: 'applies', kind: 'unlimited', value: null, clause: 'harness', reason: null },
    suite_interior_share_pct: cell(45),
    main_wall_height_m: ROOF_FORM_LOTS.has(ex.id) ? ROOF_FORM_UNKNOWN : cell(fit.main_wall_max_m),
  };
  if (isNum(fit.height_max_m)) l2.height_m = cell(fit.height_max_m);
  const per = RV.renovationInputs(ex.input, settingsFor(ex)) as Json;
  const lvs = { ...LV, [SHARE]: { ...LV[SHARE], value: settingsFor(ex)[SHARE] } };
  const geometry: Json = { lot_area_m2: typeof cap === 'number' ? cap : 1000, lot_frontage_m: ex.input.lot.frontage_m };
  if (isNum(ex.input.lot.depth_m)) geometry.lot_depth_m = ex.input.lot.depth_m;
  const p = per.renovation_addition as Json;
  const res = ROWS.runAllRows({ seeds: { ...seedsWith(switchboard), logicVariables: lvs }, buildingType: 'renovation_addition', l2, geometry, facts: p.facts ?? {}, flags: {}, perm: {} }) as Json[];
  return res.map((r) => RV.refusedResult(RV.notApplicableResult(r), p.refusal));
}
const rowOf = (rows: Json[], id: string): Json | undefined => rows.find((r) => r.row === id);
/** A catalogue row as a key value: computed -> its value; otherwise {status, reason, flags}. */
const asKey = (r: Json | undefined): unknown => (r && r.status === 'computed' ? r.value : r ? { status: r.status, reason: r.reason, flags: r.flags ?? [] } : undefined);

describe('T1: the static locks (catalogue, switchboard, building types, words and flag)', () => {
  it('171 catalogue rows, the nine best-fit ids at 162 to 170, increment 6, on renovation_addition, each with its own ON switch', () => {
    expect(CAT.rows).toHaveLength(171);
    expect(CAT.rows.slice(162).map((r: Json) => r.id)).toEqual(FIT_IDS);
    const sw = new Map((SWB.rows as Json[]).map((r) => [r.id, r]));
    for (const r of CAT.rows.slice(162) as Json[]) {
      expect([r.id, r.increment, r.form, r.building_type, r.switch]).toEqual([r.id, '6', 'expr', ['renovation_addition'], `formula:${r.id}`]);
      expect([r.id, sw.get(r.switch)?.state]).toEqual([r.id, 'on']);
    }
  });

  it('219 switches: the 208 kept in place, then the nine row switches and the 6b revision switch, all ON, then the reading (b) row', () => { // MB-122 (task-570, RR-1340, named re-pin): was 218 switches
    expect(SWB.rows).toHaveLength(219);
    const ids = (SWB.rows as Json[]).map((r) => r.id);
    expect(ids.slice(208, 218)).toEqual([...FIT_IDS.map((id) => `formula:${id}`), REVISION_SWITCH]);
    expect([ids[218], (SWB.rows as Json[])[218]!.kind, (SWB.rows as Json[])[218]!.state]).toEqual(['reading:pitched_peak_at_overall_height_limit', 'reading', 'on']);
    expect((SWB.rows as Json[]).slice(208, 218).every((r) => r.state === 'on' && r.kind === 'formula')).toBe(true);
    const rev = (SWB.rows as Json[]).find((r) => r.id === REVISION_SWITCH) as Json;
    expect(rev.reason).toContain('6b is the ordering slot after 6');
    expect(rev.reason).toContain('RR-1022 Q4');
    expect(rev.reason).toContain('RR-1025');
    expect(((SWB.rows as Json[]).find((r) => r.id === 'formula:reno_back_gfa_m2') as Json).ruling).toBe('M-206; M-211(2) as amended by RR-1022 Q4; item 1');
  });

  it('reno_back_gfa_m2 carries ONE revision, increment 6b, its own switch, reading the plate minimum setting and the two rooms (cap and floor in one switch, O-22)', () => {
    const row = CAT.rows.find((r: Json) => r.id === 'reno_back_gfa_m2') as Json;
    expect(row.revisions).toHaveLength(1);
    const rev = row.revisions[0] as Json;
    expect([rev.increment, rev.switch]).toEqual(['6b', REVISION_SWITCH]);
    for (const t of [`lv(${PLATE_MIN})`, 'reno_fsi_room_m2', 'reno_envelope_room_m2', 'env_wall_width_m', 'reno_back_storeys']) expect([t, rev.expression.includes(t)]).toEqual([t, true]);
    const seeds = { catalogue: CAT, switchboard: SWB, buildingTypes: BT, logicVariables: LV, vocab: readJson('scripts/seeds/bylaw/vocab.json'), layer2Classes: readJson('scripts/seeds/bylaw/layer2-scope.json').classes };
    expect(VALIDATE.validateCatalogue(seeds, ['1', '2', '3', '4', '5', '6', '6b'])).toEqual([]);
  });

  it('the four envelope facts, fit_rows, envelope_gated and the words: declared in data, read by name', () => {
    const facts = new Set((CAT.facts as Json[]).map((f) => f.id));
    for (const id of ['env_buildable_depth_m', 'env_wall_width_m', 'env_front_setback_m', 'env_wall_storeys']) expect([id, facts.has(id)]).toEqual([id, true]);
    expect(BT.renovation.fit_rows).toEqual({ depth_m: 'buildable_depth_m', wall_width_m: 'front_rear_wall_width_m', front_setback_m: 'front_setback_used_m', wall_storeys: 'wall_storeys' });
    expect(BT.renovation.envelope_gated).toEqual(['renovation_addition', 'renovation_expand']);
    for (const w of ['existing_depth_beyond_lot', 'no_back_room', 'back_below_min_depth', 'fit_inputs_missing']) expect([w, CAT.refuse_reasons.includes(w)]).toEqual([w, true]);
    expect(CAT.flag_words).toContain(FLAG);
    // Sonnet-Rule-D191 (route A): the two not_applicable words are declared next to the reason block, and only these two
    expect([...BT.renovation.words.not_applicable_reasons].sort()).toEqual(['back_below_min_depth', 'no_back_room']);
  });

  // The flag is raised by the M-480 flag() form on the branch that reads the wall width as a number: declared input_flags key only lv() and
  // l2() reads (evaluate-l3.mjs inputFlagsOf), so a fact cannot carry it that way; the plan's "input_flags on env_wall_width_m" is met by
  // this form, named in the build commit (O-19: no flag on a missing_input or fit_inputs_missing value).
  it('the flag is raised by flag() in rows a, b, d, f and g only, never in row e or the other four rows', () => {
    const flagged = new Set(FLAGGED.map(rowIdOf));
    for (const id of FIT_IDS) {
      const row = CAT.rows.find((r: Json) => r.id === id) as Json;
      expect([id, String(row.expression).includes(`flag(${FLAG};`)]).toEqual([id, flagged.has(id)]);
    }
  });

  it.each(ALL.filter((c) => c.expect.RA.status === 'computed').map((c) => [c.id, c] as [string, Json]))('%s: the engine row_flags and the catalogue row flags equal the key RA.row_flags (O-20)', (_id, ex) => {
    expect([ex.id, engine(ex).RA.row_flags]).toEqual([ex.id, ex.expect.RA.row_flags]);
    const rows = catalogueRows(ex);
    for (const k of FLAGGED) {
      const want = (((ex.expect.RA.row_flags ?? {}) as Json)[k] ?? (((ex.expect.RA[k] ?? {}) as Json).flags ?? [])) as string[];
      const r = rowOf(rows, rowIdOf(k)) as Json;
      expect([ex.id, k, ((r.flags ?? []) as string[]).includes(FLAG)]).toEqual([ex.id, k, want.includes(FLAG)]);
    }
  }, SLOW);
});

describe('T2: the identities over the key and the engine', () => {
  const computed = ALL.filter((c) => c.expect.RA.status === 'computed');
  it('I1 (48 cases): the unrounded distance back x the wall width is reno_back_footprint_m2; I2 (48): depth fit <= distance; I3 (52): up_fit + back = addition', () => {
    let i1 = 0;
    let i3 = 0;
    for (const ex of computed) {
      const k = ex.expect.RA as Json;
      const fit = (ex.input.fit ?? {}) as Json;
      const w = fit.wall_width_m;
      if (isNum(w) && w > 0 && isNum(fit.depth_m) && isNum(k.back_distance_max) && isNum(k.back_depth_fit)) {
        const dist = Math.max(0, fit.depth_m - ex.input.owner.footprint_m2 / w);
        expect([ex.id, Math.abs(r4(dist * w) - k.back_footprint) < 1e-3]).toEqual([ex.id, true]);
        expect([ex.id, k.back_depth_fit <= k.back_distance_max + 1e-4]).toEqual([ex.id, true]);
        i1 += 1;
      }
      if (isNum(k.up_fit_gfa) && isNum(k.back_gfa) && isNum(k.addition_gfa)) {
        expect([ex.id, Math.abs(k.up_fit_gfa + k.back_gfa - k.addition_gfa) < 1e-3]).toEqual([ex.id, true]);
        i3 += 1;
      }
    }
    expect([i1, i3]).toEqual([48, 52]);
  });

  it.each(computed.map((c) => [c.id, c] as [string, Json]))('%s: the engine RA equals the key on every best-fit field and on back, addition and total after', (_id, ex) => {
    const RA = engine(ex).RA as Json;
    for (const [f] of RA_ROWS) same(`${ex.id} RA.${f}`, engineWant(ex.id, f, ex.expect.RA[f]), RA[f]);
  });

  it('the pinned divergence is live: on each of the five lots the engine word differs from the key word and the catalogue row gives the key word', () => {
    for (const id of Object.keys(ENGINE_WALL)) {
      const ex = byId(id);
      const eng = engine(ex).RA.back_main_wall as Json;
      expect([id, eng.reason]).toEqual([id, ENGINE_WALL[id]]);
      expect([id, eng.reason === ex.expect.RA.back_main_wall.reason]).toEqual([id, false]);
      same(`${id} catalogue reno_back_main_wall_m`, ex.expect.RA.back_main_wall, asKey(rowOf(catalogueRows(ex), 'reno_back_main_wall_m')));
    }
  });
});

/** PLAN-191-v3e section 7 T3, the A values (RR-1025) with the key v7 corrections: [case, back, depth, foot, ex_depth, dist, width, rear, height, wall, up_fit]. */
const NA = (reason: string): Json => ({ status: 'not_applicable', reason });
const NE = (reason: string): Json => ({ status: 'not_evaluated', reason });
const BEYOND = { ...NE('existing_depth_beyond_lot'), flags: [FLAG] };
const WMISS = NE('missing_input:env_wall_width_m');
const ZW = NE('fit_inputs_missing');
const T3: [string, ...unknown[]][] = [
  ['L-A0175', 0, 0, 0, 12.5095, 4.4905, 5.81, 16.6905, NA('back_below_min_depth'), NA('back_below_min_depth'), 7.892],
  ['L-A0289', 0, 0, 0, 15.0038, 1.9962, 5.22, 12.5012, NA('back_below_min_depth'), NA('back_below_min_depth'), 117.312],
  ['E3', 0, 0, 0, 14.7059, 2.2941, 4.08, 20.0041, NA('back_below_min_depth'), NA('back_below_min_depth'), 37.044],
  ['H-A0097-1', 175.0734, 6.1648, 58.3578, 10.8352, 6.1648, 9.4663, 11.11, 8.048, NE('condition_unknown:flat_or_shallow_roof'), 205.14], // key v9 (RR-1053); was NE('missing_input:env_wall_storeys')
  ['N6-13', 72.396, 3.4806, 18.099, 11.5385, 5.4615, 5.2, 12.531, 10.56, 7.748, 0],
  ['N6-31', 0, 0, 0, 5.9642, 11.0358, 5.03, 28.1158, NA('back_below_min_depth'), NA('back_below_min_depth'), 0],
  ['N6-20', 0, 0, 0, 5.9642, 11.0358, 5.03, 28.1158, NA('no_back_room'), NA('no_back_room'), 0],
  ['E2', 0, 0, 0, 17.7781, 0, 11.2498, 13.8519, NA('no_back_room'), NA('no_back_room'), 182.494],
  ['N6-19', 0, 0, 0, 26.4094, 0, 9.4663, 1.7006, NA('no_back_room'), NA('no_back_room'), 0],
  ['N6-22', 0, 0, 0, BEYOND, 0, 4.08, BEYOND, NA('no_back_room'), NA('no_back_room'), 0],
  ['N6-04-pool', 0, WMISS, WMISS, WMISS, NE('missing_input:env_buildable_depth_m'), WMISS, NE('missing_input:lot_depth_m'), NA('no_back_room'), NA('no_back_room'), 10.32],
  ['N6-25-pool', WMISS, WMISS, WMISS, WMISS, NE('missing_input:env_buildable_depth_m'), WMISS, NE('missing_input:env_front_setback_m'), WMISS, WMISS, WMISS],
  ['N6-40-height', 72.396, 3.4806, 18.099, 11.5385, 5.4615, 5.2, 12.531, NE('fitted_height_above_max'), NE('fitted_main_wall_above_max'), 0],
  ['N6-41-zero-width', ZW, ZW, ZW, ZW, ZW, 0, ZW, ZW, ZW, ZW],
];
const T3_FIELDS = ['back_gfa', 'back_depth_fit', 'back_footprint_fit', 'ex_depth', 'back_distance_max', 'back_width', 'back_rear_yard', 'back_height', 'back_main_wall', 'up_fit_gfa'];

describe('T3: the plan table (A values, key v7), through the key, the engine and the catalogue rows', () => {
  it.each(T3.map((t) => [t[0], t] as [string, unknown[]]))('%s', (id, t) => {
    const ex = byId(id);
    const RA = engine(ex).RA as Json;
    const rows = catalogueRows(ex);
    T3_FIELDS.forEach((f, i) => {
      const want = t[i + 1];
      same(`${id} key RA.${f}`, want, ex.expect.RA[f]);
      same(`${id} engine RA.${f}`, engineWant(id, f, want), RA[f]);
      same(`${id} catalogue ${rowIdOf(f)}`, want, asKey(rowOf(rows, rowIdOf(f))));
    });
  }, SLOW);

  it('N6-31: addition 0 and total after 120; N6-25-pool and N6-41-zero-width: addition and total after not_evaluated with the row c word', () => {
    const n631 = engine(byId('N6-31')).RA as Json;
    expect([n631.addition_gfa, n631.total_after]).toEqual([0, 120]);
    for (const [id, word] of [['N6-25-pool', 'missing_input:env_wall_width_m'], ['N6-41-zero-width', 'fit_inputs_missing']] as [string, string][]) {
      const RA = engine(byId(id)).RA as Json;
      for (const f of ['addition_gfa', 'total_after']) same(`${id} ${f}`, NE(word), RA[f]);
    }
  });

  it('Q5: N6-02-analog keeps RA and RE refused with the house row word and computes RI, RF and UB; RB not_applicable basement_exists', () => {
    const out = engine(byId('N6-02-analog'));
    const word = 'house row exception_not_authored:900.5.10(122)';
    for (const K of ['RA', 'RE']) expect([K, out[K].status, out[K].reason]).toEqual([K, 'not_evaluated', word]);
    expect([out.RI.floors_above_grade_count, out.RI.basement_level_count, out.RI.units_raw]).toEqual([1, 1, 2]);
    expect([out.RI.units.status, out.RI.units.reason]).toEqual(['not_evaluated', BT.renovation.words.reason.units_max_not_stored]);
    expect(out.RI.suite_max_interior).toBeCloseTo(22.95, 4);
    expect([out.RB.status, out.RB.reason]).toEqual(['not_applicable', BT.renovation.words.reason.basement_exists]);
    expect([out.RF.basement_finish_livable_area, out.UB.basement_livable_area, out.UB.gfa_after, out.UB.storeys_after]).toEqual([60, 60, 60, 1]);
    for (const [id, u] of [['N6-05-landed', 1], ['N6-06-landed', 1], ['N6-14', 4]] as [string, number][]) {
      const o = engine(byId(id));
      expect([id, o.RI.units, o.RF.units, o.UB.units]).toEqual([id, u, u, u]);
    }
  });
});

describe('T4: every section 6.3 word with the case that produces it, through the engine and the catalogue rows', () => {
  const cases: [string, string, Json][] = [
    ['N6-22', 'ex_depth', BEYOND],
    ['N6-22', 'back_rear_yard', BEYOND],
    ['N6-20', 'back_height', NA('no_back_room')],
    ['N6-20', 'back_main_wall', NA('no_back_room')],
    ['E2', 'back_height', NA('no_back_room')],
    ['L-A0175', 'back_height', NA('back_below_min_depth')],
    ['L-A0175', 'back_main_wall', NA('back_below_min_depth')],
    ['N6-41-zero-width', 'back_gfa', ZW],
    ['N6-41-zero-width', 'back_height', ZW],
    ['N6-41-zero-width', 'back_main_wall', ZW],
    ['N6-41-zero-width', 'up_fit_gfa', ZW],
    ['N6-41-zero-width', 'addition_gfa', ZW],
    ['N6-25-pool', 'back_gfa', WMISS],
    ['N6-25-pool', 'back_height', WMISS],
    ['N6-25-pool', 'back_main_wall', WMISS],
    ['N6-25-pool', 'up_fit_gfa', WMISS],
    ['N6-25-pool', 'addition_gfa', WMISS],
    ['N6-04-pool', 'back_width', WMISS],
    ['N6-04-pool', 'back_distance_max', NE('missing_input:env_buildable_depth_m')],
    ['N6-04-pool', 'back_rear_yard', NE('missing_input:lot_depth_m')],
    ['N6-04-pool', 'back_height', NA('no_back_room')],
    ['E5', 'back_main_wall', NE('condition_unknown:flat_or_shallow_roof')], // key v9 (RR-1053); was NE('missing_input:env_wall_storeys')
    ['N6-40-height', 'back_height', NE('fitted_height_above_max')],
    ['N6-40-height', 'back_main_wall', NE('fitted_main_wall_above_max')],
  ];
  it.each(cases.map((c) => [`${c[0]} ${c[1]}`, c] as [string, [string, string, Json]]))('%s', (_t, [id, f, want]) => {
    const ex = byId(id);
    same(`${id} key ${f}`, want, ex.expect.RA[f]);
    same(`${id} engine ${f}`, engineWant(id, f, want), (engine(ex).RA as Json)[f]);
    same(`${id} catalogue ${rowIdOf(f)}`, want, asKey(rowOf(catalogueRows(ex), rowIdOf(f))));
  }, SLOW);

  it('route A: only the declared not_applicable words change status; a not_evaluated row with any other word stays not_evaluated (Sonnet-Rule-D191)', () => {
    const declared = BT.renovation.words.not_applicable_reasons as string[];
    const base = { row: 'reno_back_height_m', unit: 'm', status: 'not_evaluated', value: null, flags: [], switches: [{ id: 'formula:reno_back_height_m', state: 'on' }], trace: [] };
    for (const w of declared) expect([w, (RV.notApplicableResult({ ...base, reason: w }) as Json).status]).toEqual([w, 'not_applicable']);
    for (const w of ['fit_inputs_missing', 'fitted_height_above_max', 'missing_input:env_wall_width_m']) {
      const out = RV.notApplicableResult({ ...base, reason: w }) as Json;
      expect([w, out.status, out.reason]).toEqual([w, 'not_evaluated', w]);
    }
    const off = { ...base, reason: declared[0], switches: [{ id: 'formula:reno_back_height_m', state: 'off' }] };
    expect(RV.notApplicableResult(off)).toEqual(off);
  });

  it('through the step on the golden lot of L-A0175 with owner_input planted: rows h and i read not_applicable back_below_min_depth and Back reads 0', () => {
    const D = readJson(DESCRIPTOR);
    const config: Json = {};
    for (const d of D.config.logic_variables as Json[]) config[d.name] = LV[d.name].default;
    const batch = goldenBatch();
    const expected = fs.readFileSync(path.join(ROOT, 'src/tests/fixtures/layer3/golden-25/expected.jsonl'), 'utf8').split('\n').filter((l) => l.trim() !== '').map((l) => JSON.parse(l) as Json);
    const ex = byId('L-A0175');
    const pid = (expected.find((e) => String(e.case) === ex.lot) as Json).parcel_id as number;
    const rows = batch.rows.filter((r: Json) => r.id === pid).map((r: Json) => ({ ...r, owner_input: ex.input.owner }));
    const out = (S.materializeRows(rows, { config, lookups: batch.raw }) as Json).rows.e1 as Json[];
    const got = (f: string): Json => out.find((r) => r.parcel_id === pid && r.building_type === 'renovation_addition' && r.field_id === f) as Json;
    for (const f of ['reno_back_height_m', 'reno_back_main_wall_m']) expect([f, got(f)?.status, got(f)?.reason]).toEqual([f, 'not_applicable', 'back_below_min_depth']);
    expect([got('reno_back_gfa_m2')?.status, got('reno_back_gfa_m2')?.value]).toEqual(['computed', 0]);
    for (const [k, id] of FIT) if (typeof ex.expect.RA[k] === 'number') same(`L-A0175 step ${id}`, ex.expect.RA[k], asKey({ ...got(id), row: id }));
  }, SLOW);
});

describe('T5: the 6b switch off on L-A0175 removes both the cap and the floor (O-22)', () => {
  it('back 52.18, depth 4.4905, foot 26.09, rear 12.2, up_fit 0 (clamped), height 5.536, main wall 5.236; the switch is listed off', () => {
    const sw = JSON.parse(JSON.stringify(SWB)) as Json;
    for (const r of sw.rows as Json[]) if (r.id === REVISION_SWITCH) r.state = 'off';
    const rows = catalogueRows(byId('L-A0175'), sw);
    const want: [string, number][] = [['reno_back_gfa_m2', 52.18], ['reno_back_depth_fit_m', 4.4905], ['reno_back_footprint_fit_m2', 26.09], ['reno_back_rear_yard_m', 12.2], ['reno_up_fit_gfa_m2', 0], ['reno_back_height_m', 5.536], ['reno_back_main_wall_m', 5.236]];
    for (const [id, v] of want) same(`switch off ${id}`, v, asKey(rowOf(rows, id)));
    const back = rowOf(rows, 'reno_back_gfa_m2') as Json;
    expect(((back.switches ?? []) as Json[]).some((s) => s.id === REVISION_SWITCH && s.state === 'off')).toBe(true);
  });
});

describe('T6: binds is unchanged (it reads the uncapped sum)', () => {
  it('binds equals the key on every computed case; N6-20 and N6-31 read fsi_room', () => {
    for (const ex of ALL.filter((c) => c.expect.RA.status === 'computed')) expect([ex.id, engine(ex).RA.binds]).toEqual([ex.id, ex.expect.RA.binds]);
    expect([byId('N6-20').expect.RA.binds, byId('N6-31').expect.RA.binds]).toEqual(['fsi_room', 'fsi_room']);
  });
});

/** The top-level arguments of `if(a; b; c)` (split at depth 0). */
function ifArgs(expr: string): string[] {
  const s = expr.trim();
  expect(s.startsWith('if(') && s.endsWith(')')).toBe(true);
  const out: string[] = [];
  let depth = 0;
  let cur = '';
  for (const ch of s.slice(3, -1)) {
    if (ch === '(') depth += 1;
    if (ch === ')') depth -= 1;
    if (ch === ';' && depth === 0) {
      out.push(cur.trim());
      cur = '';
      continue;
    }
    cur += ch;
  }
  out.push(cur.trim());
  return out;
}
const tokens = (e: string): string => e.replace(/\s+/g, ' ').trim();
const rowExpr = (id: string): string => (CAT.rows.find((r: Json) => r.id === id) as Json).expression as string;

describe('T7: rows h and i are the fitted height and main wall forms (token equality after the named substitutions)', () => {
  it('row h: guard reno_back_gfa_m2 = 0 m2, both words by the C > 0 test, else height_fit_m with storeys_fit -> reno_back_storeys and height_max_m -> l2(height_m)', () => {
    const [guard, refusal, form] = ifArgs(rowExpr('reno_back_height_m')) as [string, string, string];
    expect(tokens(guard)).toBe('reno_back_gfa_m2 = 0 m2');
    expect(refusal).toContain('refuse(back_below_min_depth)');
    expect(refusal).toContain('refuse(no_back_room)');
    expect(tokens(form)).toBe(tokens(rowExpr('height_fit_m').split('storeys_fit').join('reno_back_storeys').split('height_max_m').join('l2(height_m)')));
  });
  it('row i: the same guard and words, else main_wall_height_fit_m with wall_storeys_fit -> min(reno_back_storeys; env_wall_storeys)', () => {
    const [guard, refusal, form] = ifArgs(rowExpr('reno_back_main_wall_m')) as [string, string, string];
    const [hGuard, hRefusal] = ifArgs(rowExpr('reno_back_height_m')) as [string, string, string];
    expect([tokens(guard), tokens(refusal)]).toEqual([tokens(hGuard), tokens(hRefusal)]);
    expect(tokens(form)).toBe(tokens(rowExpr('main_wall_height_fit_m').split('wall_storeys_fit').join('min(reno_back_storeys; env_wall_storeys)')));
  });
});
