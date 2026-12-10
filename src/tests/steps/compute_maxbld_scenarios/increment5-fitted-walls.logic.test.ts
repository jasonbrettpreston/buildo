// SPEC LINK: docs/specs/01-pipeline/69a_mcbylaw_register.md M-459, M-404, M-405, M-425, M-481, M-72, M-413, M-378;
//            docs/specs/01-pipeline/78_optimal_lot_configuration.md P5.10 (the fitted fields)
//
// MB-113 (task-486 E1) · McBylaws queue · lane mcreport486 · RED FIRST (the parent has none of the three rows).
// Rulings: RR-0654 item 1 (the three rows: the rear distance of the fitted house, the fitted main wall height, the fitted storeys
// below the main walls), RR-0654 item 2 (the parapet is not counted: the row follows the by-law's own main wall height),
// RR-0662 (the seven worked examples are the oracle, copied into src/tests/fixtures/layer3/increment-5/fitted-walls-rear.json).
import { beforeAll, describe, expect, it } from 'vitest';
import path from 'node:path';
import { goldenLots, parcelInput, seeds, META, req, ROOT, readJson, type Json } from './golden25-harness';

const FIX = readJson('src/tests/fixtures/layer3/increment-5/fitted-walls-rear.json');
const NEW = ['rear_yard_fit_m', 'wall_storeys_fit', 'main_wall_height_fit_m'];
const TYPES = ['detached_house', 'detached_houseplex', 'house_with_secondary_suite'];
const TOL: Record<string, number> = { rear_yard_fit_m: 0.001, wall_storeys_fit: 0, main_wall_height_fit_m: 0.001 };
// fold 26: the clause that governs the main wall height in each zone class (the main wall rows cite each)
const GOVERNING: Record<string, string> = { R: '10.10.40.10(2)', RD: '10.20.40.10(2)', RS: '10.40.40.10(6)', RM: '10.80.40.10(6)' };
const round9 = (x: number) => Math.round(x * 1e9) / 1e9;

let S: Json;
let R: Json;
let LOTS: Map<string, Json>;
const bt = (s: Json, id: string) => (s.buildingTypes.rows as Json[]).find((b) => b.id === id) as Json;
function rowsOf(lot: string, type: string, edit?: (input: Json) => void, s: Json = seeds()): Json {
  const input = parcelInput(LOTS.get(lot) as Json, bt(s, type));
  if (edit) edit(input);
  return Object.fromEntries((S.buildParcelRows(input, s, META) as Json[]).map((r) => [r.field_id, r])) as Json;
}
const num = (r: Json | undefined) => (r && r.status === 'computed' ? (r.value as number) : null);
const catalogueRow = (id: string): Json =>
  ((readJson('scripts/seeds/bylaw/layer3-catalogue.json').rows as Json[]).find((r) => r.id === id) ?? {}) as Json;

beforeAll(() => {
  S = req(path.join(ROOT, 'scripts/lib/compute/compute-maxbld-scenarios.js')) as Json;
  R = req(path.join(ROOT, 'scripts/lib/compute/maxbld/rows.js')) as Json;
  LOTS = goldenLots();
});

describe('RR-0662: the seven worked examples (oracle lines) on the three new rows', () => {
  const cases = (FIX.rows as Json[]).map((r) => [`${r.lot} ${r.type} (${r.source})`, r] as [string, Json]);
  it.each(cases)('%s', (_name, want) => {
    const rows = rowsOf(want.lot, want.type);
    if (want.status !== 'computed') {
      // A0166: not_evaluated on all three rows, carrying the upstream reason of the fitted depth
      expect(rows.depth_fit_m.status).toBe('not_evaluated');
      for (const f of NEW) expect([f, rows[f]?.status, rows[f]?.reason]).toEqual([f, 'not_evaluated', rows.depth_fit_m.reason]);
      return;
    }
    for (const f of NEW) {
      if (want[f] === null) continue; // line 6 states no rear figure
      const r = rows[f] as Json | undefined;
      expect([want.lot, f, r?.status]).toEqual([want.lot, f, 'computed']);
      expect([want.lot, f, Math.abs((r!.value as number) - (want[f] as number)) <= TOL[f]! + 1e-9]).toEqual([want.lot, f, true]);
    }
  });
});

describe('identities and the by-law checks on the golden 25 x 3 rows', () => {
  it('rear = lot depth - front setback used - fitted depth; wall storeys = min(fitted storeys, wall storeys); main wall = fitted height - parapet - storeys above the walls x storey height', () => {
    const s = seeds();
    // fold 35: read the two settings (and the parapet) from the stored rows' own inputs, never the literal 2.512
    const settings = (id: string) => {
      const v = s.logicVariables?.[id];
      return (typeof v === 'number' ? v : v?.default) as number;
    };
    const storey = settings('s1_ceiling_min_m') + settings('s1_floor_assembly_m');
    const parapet = settings('s1_parapet_m');
    expect([Number.isFinite(storey), Number.isFinite(parapet)]).toEqual([true, true]);
    let computed = 0;
    for (const lot of [...LOTS.keys()].sort()) for (const type of TYPES) {
      const input = parcelInput(LOTS.get(lot) as Json, bt(s, type));
      const r = rowsOf(lot, type);
      if (num(r.depth_fit_m) === null) {
        for (const f of NEW) expect([lot, type, f, r[f]?.status]).toEqual([lot, type, f, 'not_evaluated']);
        continue;
      }
      computed++;
      const rear = num(r.rear_yard_fit_m); const ws = num(r.wall_storeys_fit); const mw = num(r.main_wall_height_fit_m);
      expect([lot, type, rear === null, ws === null, mw === null]).toEqual([lot, type, false, false, false]);
      const depth = input.geometry.lot_depth_m as number;
      expect([lot, type, round9(rear!)]).toEqual([lot, type, round9(depth - num(r.front_setback_used_m)! - num(r.depth_fit_m)!)]);
      const sf = num(r.storeys_fit)!;
      const wallLimit = num(r.wall_storeys);
      if (wallLimit !== null) expect([lot, type, ws]).toEqual([lot, type, Math.min(sf, wallLimit)]);
      expect([lot, type, ws! <= sf]).toEqual([lot, type, true]);
      expect([lot, type, round9(mw!)]).toEqual([lot, type, round9(num(r.height_fit_m)! - parapet - (sf - ws!) * storey)]);
      // a storey above the main walls exactly when the top storey is set back
      expect([lot, type, sf > ws!]).toEqual([lot, type, num(r.upper_storey_depth_fit_m)! < num(r.depth_fit_m)!]);
      // by-law checks, compared at round9 (fold 6: ten rows sit at 0 rear slack)
      const mwMax = input.l2?.main_wall_height_m;
      if (mwMax && typeof mwMax.value === 'number') expect([lot, type, round9(mw!) <= round9(mwMax.value)]).toEqual([lot, type, true]);
      const rearMin = input.l2?.rear_setback_m;
      if (rearMin && typeof rearMin.value === 'number') expect([lot, type, round9(rear!) >= round9(rearMin.value)]).toEqual([lot, type, true]);
    }
    expect(computed).toBe(LOTS.size * 3 - 3); // only A0166 is not evaluated
  });
  it('fold 26: the main wall rows cite the governing main wall clause of every zone class of the golden 25', () => {
    const mw = catalogueRow('main_wall_height_fit_m');
    const ws = catalogueRow('wall_storeys_fit');
    for (const lot of LOTS.values()) {
      const zone = lot.line.parcel.zone_class as string;
      expect([zone, zone in GOVERNING]).toEqual([zone, true]);
      expect([zone, (mw.clauses ?? []).includes(GOVERNING[zone]), (ws.clauses ?? []).includes(GOVERNING[zone])]).toEqual([zone, true, true]);
    }
    for (const c of Object.values(GOVERNING)) expect([c, (mw.clauses ?? []).includes(c)]).toEqual([c, true]);
  });
  it('fold 42: a lot with no depth gives not_evaluated on the rear row, never a negative rear', () => {
    const r = rowsOf('A0175', 'detached_house', (input) => { input.geometry.lot_depth_m = null; });
    expect(r.rear_yard_fit_m?.status).toBe('not_evaluated');
    expect(r.rear_yard_fit_m?.value).toBeNull();
  });
});

describe('the asserted main wall bound refuses (never a clip)', () => {
  it('an injected l2 main wall of 5 m under a fitted 5.236 m main wall refuses fitted_main_wall_above_max', () => {
    const s = seeds();
    const base = parcelInput(LOTS.get('A0175') as Json, bt(s, 'detached_house'));
    // the row runs in the flat option run, whose cells overlay the base cells (rows.js cellsOfRun): inject 5 m in both
    const five = (cell: Json | undefined) => ({ ...(cell ?? base.l2.main_wall_height_m), value: 5 });
    const l2 = { ...base.l2, main_wall_height_m: five(base.l2.main_wall_height_m) };
    const runs = Object.fromEntries(Object.entries((base.l2Options?.runs ?? {}) as Record<string, Json>).map(([k, cells]) =>
      [k, cells && 'main_wall_height_m' in cells ? { ...cells, main_wall_height_m: five(cells.main_wall_height_m) } : cells]));
    const l2Options = { ...base.l2Options, runs };
    const r = R.runRow('main_wall_height_fit_m', { ...base, l2, l2Options, seeds: s, rows: { wall_storeys_fit: { value: 2 } } }) as Json;
    expect([r.status, r.reason, r.value]).toEqual(['not_evaluated', 'fitted_main_wall_above_max', null]);
    const ok = R.runRow('main_wall_height_fit_m', { ...base, seeds: s, rows: { wall_storeys_fit: { value: 2 } } }) as Json;
    expect([ok.status, Math.abs((ok.value as number) - 5.236) < 1e-9]).toEqual(['computed', true]);
  });
});

describe('tags, flags and the reading', () => {
  const board = readJson('scripts/seeds/bylaw/switchboard.json');
  it('every new row is on the flat card, lists the three principal types, reads no gfa_max_m2 and has its formula switch on', () => {
    for (const id of NEW) {
      const row = catalogueRow(id);
      expect([id, row.design_option]).toEqual([id, { roof_form: 'flat_or_shallow_roof' }]);
      expect([id, row.building_type]).toEqual([id, TYPES]);
      expect([id, /\bgfa_max_m2\b/.test(row.expression ?? '')]).toEqual([id, false]);
      const sw = (board.rows as Json[]).find((x) => x.id === `formula:${id}`) as Json | undefined;
      expect([id, sw?.kind, sw?.state]).toEqual([id, 'formula', 'on']);
    }
  });
  it('the rear row carries front_yard_needs_survey and the main wall row storeys_from_minimum_ceiling; all three rest on the medium reading', () => {
    const r = rowsOf('A0175', 'detached_house');
    expect(r.rear_yard_fit_m?.flags).toContain('front_yard_needs_survey');
    expect(r.main_wall_height_fit_m?.flags).toContain('storeys_from_minimum_ceiling');
    const sw = (board.rows as Json[]).find((x) => x.id === catalogueRow('storeys_fit').reading) as Json;
    expect([sw.kind, sw.confidence]).toEqual(['reading', 'medium']);
    for (const f of NEW) expect([f, ((r[f]?.switches ?? []) as Json[]).find((x) => x.id === sw.id)]).toMatchObject([f, { state: 'on', confidence: 'medium' }]);
  });
});

describe('RR-0654 item 2: the parapet lock, both ways', () => {
  it('the main wall expression holds no parapet setting', () => {
    const row = catalogueRow('main_wall_height_fit_m');
    expect(typeof row.expression).toBe('string');
    expect(row.expression).not.toMatch(/s1_parapet_m/);
  });
  it('a parapet put into the expression moves A0175 off its oracle line (the lock goes red)', () => {
    const s = seeds();
    const row = (s.catalogue.rows as Json[]).find((r) => r.id === 'main_wall_height_fit_m') as Json;
    expect(row).toBeDefined();
    row.expression = `${(row.expression as string).replace(/\)\s*$/, '')} + lv(s1_parapet_m))`;
    const want = (FIX.rows as Json[]).find((x) => x.lot === 'A0175' && x.type === 'detached_house') as Json;
    const r = rowsOf('A0175', 'detached_house', undefined, s);
    const moved = r.main_wall_height_fit_m.status !== 'computed' || Math.abs((r.main_wall_height_fit_m.value as number) - want.main_wall_height_fit_m) > 0.001;
    expect(moved).toBe(true);
  });
  // out-code-review-p3#2 (task-486 round 1, LOW, fixed test-only): the DSL cannot bind S, so the expression writes S twice (the refuse
  // condition and the returned value); the two copies must be the same text, else the refusal and the value could disagree.
  it('the two copies of S in the main wall expression (the refuse condition and the value) are the same text', () => {
    const sCopies = (expr: string): [string, string] => {
      const head = 'regulated(main_wall_height_m) and ';
      const cond = expr.slice(expr.indexOf(head) + head.length, expr.indexOf(' > l2(main_wall_height_m)')).trim();
      const value = expr.slice(expr.lastIndexOf(';') + 1).trim().replace(/\)$/, '');
      return [cond, value];
    };
    const real = catalogueRow('main_wall_height_fit_m').expression as string;
    const [cond, value] = sCopies(real);
    expect(cond).toMatch(/wall_storeys_fit/);
    expect(cond).toBe(value);
    // both ways: the condition copy without its closing floor assembly term is caught
    const planted = real.replace(' + lv(s1_floor_assembly_m) > l2(main_wall_height_m)', ' > l2(main_wall_height_m)');
    expect(planted).not.toBe(real);
    const [c2, v2] = sCopies(planted);
    expect(c2 === v2).toBe(false);
  });
});

describe('validateCatalogue', () => {
  it('returns no error and refuses the new audit count over a dead row', () => {
    const C = req(path.join(ROOT, 'scripts/lib/compute/maxbld/catalogue.js')) as Json;
    const s = seeds();
    expect(C.validateCatalogue(s, ['1', '2', '3', '4', '5', '6', '6b'])).toEqual([]); // MB-121 (task-191, named re-pin, the 6b revision of reno_back_gfa_m2, ruling Sonnet-Rule-D191): was ['1', '2', '3', '4', '5', '6']
    const audit = (s.catalogue.audit_counts as Json[]).find((a) => a.key === 'fitted_main_wall_above_max') as Json | undefined;
    expect(audit?.row).toBe('main_wall_height_fit_m');
    audit!.row = 'no_such_row';
    const errs = C.validateCatalogue(s, ['1', '2', '3', '4', '5', '6', '6b']) as string[]; // MB-121 (task-191, named re-pin, the 6b revision of reno_back_gfa_m2, ruling Sonnet-Rule-D191): was ['1', '2', '3', '4', '5', '6']
    expect(errs.some((e) => e.includes('not a catalogue row'))).toBe(true);
  });
});

// out-code-review-p5#1 (task-486 round 1, LOW, fixed test-only): the setback identity above reads upper_storey_depth_fit_m through
// num()!, so a missing value would pass it vacuously (null < depth). Every golden row that reaches that identity (fitted depth
// computed) must have the upper storey depth computed. Its own it, at the end of the file, so no line the round 1 grounder cites moves.
describe('the setback identity never runs on a missing upper storey depth', () => {
  it('upper_storey_depth_fit_m is computed on every golden row whose fitted depth is computed', () => {
    let reached = 0;
    for (const lot of [...LOTS.keys()].sort()) for (const type of TYPES) {
      const r = rowsOf(lot, type);
      if (num(r.depth_fit_m) === null) continue;
      reached++;
      expect([lot, type, num(r.upper_storey_depth_fit_m) === null]).toEqual([lot, type, false]);
    }
    expect(reached).toBe(LOTS.size * 3 - 3); // only A0166 is not evaluated, as in the identities test
  });
});
