// SPEC LINK: docs/specs/01-pipeline/78_optimal_lot_configuration.md P5 (:1226 FD, :1230 C7, dated note 2026-12-04);
//            docs/specs/01-pipeline/69a_mcbylaw_register.md M-520, M-461, M-464, M-473, M-477, M-481; MB-116
//
// MB-116 (task-495, engine card B) · the pitched fitted house for Options 1, 3 and 4. RED FIRST on the parent (no pitched rows).
// Rulings: RR-0708 rulings 1 to 3 (a smaller pitched house keeps its stored roof slope and lowers its peak; the attic at the fitted
// footprint is counted by the same 10.5.40.40(1) rows, storeys = wall storeys plus the attic when it counts; on lots with no
// floor-area limit the maximum pitched shape is the fitted house); RR-0741 (a) (ridge b leads: not available, counted).
// Order (plan section 7): P1 the answer key; P2 the independent bounds first, then the identity; P3 uncapped lots and A0166; P4 the
// kept slope; P5 the floor above the walls; P6a the count of the ridge refusal, then P6 the audit counts; refusal plants; P7.
import { beforeAll, describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { goldenLots, parcelInput, seeds, META, req, ROOT, readJson, type Json } from './golden25-harness';

const FIX = readJson('src/tests/fixtures/layer3/increment-5/fitted-pitched.json');
const TYPES = ['detached_house', 'detached_houseplex', 'house_with_secondary_suite'];
const INPUTS = ['attic_plate_m2', 'roof_allowance_pitched_m'];
const SET = ['wall_storeys_fit_pitched', 'storeys_fit_pitched', 'footprint_fit_pitched_m2', 'depth_fit_pitched_m', 'floor_above_walls_fit_m2', 'height_fit_pitched_m', 'rear_yard_fit_pitched_m', 'main_wall_height_fit_pitched_m'];
const TEN = [...INPUTS, 'wall_storeys_fit_pitched', 'footprint_fit_pitched_m2', 'floor_above_walls_fit_m2', 'storeys_fit_pitched', 'depth_fit_pitched_m', 'height_fit_pitched_m', 'rear_yard_fit_pitched_m', 'main_wall_height_fit_pitched_m'];
const STOREYS = new Set(['wall_storeys_fit_pitched', 'storeys_fit_pitched']);
const RIDGE = 'fitted_ridge_runs_other_way';
const GUARD = `if(gfa_pitched_m2 > gfa_pitched_a_m2; refuse(${RIDGE}); `;
const E = 1e-6;

let S: Json;
let R: Json;
let LOTS: Map<string, Json>;
let RES: Map<string, Json>; // `${lot}|${type}` -> the step's rows by field id
const bt = (s: Json, id: string) => (s.buildingTypes.rows as Json[]).find((b) => b.id === id) as Json;
function rowsOf(lot: string, type: string, edit?: (input: Json) => void, s: Json = seeds()): Json {
  const input = parcelInput(LOTS.get(lot) as Json, bt(s, type));
  if (edit) edit(input);
  return Object.fromEntries((S.buildParcelRows(input, s, META) as Json[]).map((r) => [r.field_id, r])) as Json;
}
const num = (r: Json | undefined): number | null => (r && r.status === 'computed' && typeof r.value === 'number' ? r.value : null);
/** A Layer 2 number of the pitched run (its option cells overlay the base cells), or null. */
const cellOf = (input: Json, k: string): number | null => {
  const c = input.l2Options?.runs?.pitched?.[k] ?? input.l2?.[k];
  return c && c.kind === 'number' && typeof c.value === 'number' ? c.value : null;
};
const inputOf = (lot: string, type: string) => parcelInput(LOTS.get(lot) as Json, bt(seeds(), type));
const cases = (): [string, string][] => [...LOTS.keys()].sort().flatMap((lot) => TYPES.map((t) => [lot, t] as [string, string]));
const computed = (r: Json) => num(r.footprint_fit_pitched_m2) !== null;
const sha = (x: unknown) => crypto.createHash('sha256').update(JSON.stringify(x)).digest('hex');

/** The identity: wall storeys x the fitted footprint plus the floor above the walls equals the pitched floor area. */
const identityHolds = (n: number, f: number, up: number, g: number) => Math.abs(n * f + up - g) <= 1e-6 * Math.max(1, g);

/** The independent bounds of one computed case (an empty list: a buildable pitched house). */
function boundBreaches(r: Json, input: Json): string[] {
  const out: string[] = [];
  const peak = num(r.height_fit_pitched_m);
  const walls = num(r.main_wall_height_fit_pitched_m);
  const hMax = num(r.height_max_m);
  const mwMax = cellOf(input, 'main_wall_height_m');
  if (peak !== null && hMax !== null && peak > hMax + E) out.push(`peak ${peak} > height_max_m ${hMax}`);
  if (walls !== null && mwMax !== null && walls > mwMax + E) out.push(`walls ${walls} > l2 main wall ${mwMax}`);
  if ((num(r.footprint_fit_pitched_m2) as number) > (num(r.footprint_max_m2) as number) + E) out.push('F > footprint_max_m2');
  if ((num(r.depth_fit_pitched_m) as number) > (num(r.buildable_depth_m) as number) + E) out.push('depth > buildable_depth_m');
  if ((num(r.storeys_fit_pitched) as number) > (num(r.storeys_max) as number)) out.push('storeys > storeys_max');
  return out;
}

/** The test's own audit counter: an entry with a reason counts the cases whose row carries it; an entry with above counts the computed cases above it. */
function auditCount(entry: Json, res: Map<string, Json>): number {
  let n = 0;
  for (const r of res.values()) {
    const row = r[entry.row] as Json | undefined;
    if (typeof entry.reason === 'string') { if (row?.status === 'not_evaluated' && row.reason === entry.reason) n++; }
    else if (computed(r) && num(row) !== null && (num(row) as number) > entry.above) n++;
  }
  return n;
}
const PITCHED_COUNTS: Record<string, number> = {
  pitched_fitted_ridge_runs_other_way: 2, pitched_fitted_storeys_above_max: 0, pitched_fitted_attic_test_changes: 0, pitched_fitted_height_above_max: 0,
  pitched_fitted_main_wall_above_max: 0, pitched_fitted_storeys_above_three: 19, pitched_fitted_roof_pitch_above_one: 9,
};
const auditMismatches = (entries: Json[], want: Record<string, number>, res: Map<string, Json>): string[] =>
  Object.entries(want).flatMap(([k, v]) => {
    const e = entries.find((a) => a.key === k);
    if (!e) return [`${k}: no audit entry`];
    const got = auditCount(e, res);
    return got === v ? [] : [`${k}: counted ${got}, expected ${v}`];
  });

beforeAll(() => {
  S = req(path.join(ROOT, 'scripts/lib/compute/compute-maxbld-scenarios.js')) as Json;
  R = req(path.join(ROOT, 'scripts/lib/compute/maxbld/rows.js')) as Json;
  LOTS = goldenLots();
  const s = seeds();
  RES = new Map(cases().map(([lot, type]) => [`${lot}|${type}`, rowsOf(lot, type, undefined, s)]));
});

describe('P1: the McProof answer key (fitted-pitched.json, 24 lines on 15 golden lots)', () => { // MB-122 (task-570, RR-1340, named re-pin): +6 RM houseplex lines of reading (b); was 18 lines on 10 golden lots
  it('the key holds 24 lines on 15 lots', () => {
    expect((FIX.rows as Json[]).length).toBe(24);
    expect(new Set((FIX.rows as Json[]).map((r) => r.lot)).size).toBe(15);
  });
  const lines = (FIX.rows as Json[]).map((r) => [`${r.lot} ${r.type}`, r] as [string, Json]);
  it.each(lines)('%s', (_name, want) => {
    const r = RES.get(`${want.lot}|${want.type}`) as Json;
    if (want.status !== 'computed') {
      const reason = want.reason === 'footprint_max_m2' ? r.footprint_max_m2?.reason : want.reason;
      expect([want.lot, typeof reason === 'string' && reason !== '']).toEqual([want.lot, true]);
      for (const f of TEN) expect([want.lot, want.type, f, r[f]?.status, r[f]?.reason]).toEqual([want.lot, want.type, f, 'not_evaluated', reason]);
      return;
    }
    for (const f of [...SET, 'attic_plate_m2']) {
      const got = num(r[f]);
      expect([want.lot, want.type, f, got === null]).toEqual([want.lot, want.type, f, false]);
      const tol = STOREYS.has(f) ? 0 : f.endsWith('_m2') ? FIX.tolerance_m2 : FIX.tolerance_m;
      expect([want.lot, want.type, f, Math.abs((got as number) - want[f]) <= tol + 1e-9]).toEqual([want.lot, want.type, f, true]);
    }
  });
  it('the planted vector: counted attic 0 with a plate above 0 still has a floor above the walls and one level above them', () => {
    const p = FIX.planted as Json;
    const s = seeds();
    const rows = Object.fromEntries(Object.entries(p.rows as Record<string, number>).map(([k, v]) => [k, { value: v }]));
    const input = { ...parcelInput(LOTS.get(p.lot) as Json, bt(s, p.type)), seeds: s, rows };
    const up = R.runRow('floor_above_walls_fit_m2', input) as Json;
    expect([up.status, up.value]).toEqual(['computed', p.floor_above_walls_fit_m2]);
    const st = R.runRow('storeys_fit_pitched', { ...input, rows: { ...rows, floor_above_walls_fit_m2: { value: up.value } } }) as Json;
    expect([st.status, st.value]).toEqual(['computed', p.storeys_fit_pitched]);
  });
});

describe('P2: the independent bounds first, then the identity, then the counts', () => {
  it('every computed case is a buildable pitched house: peak, walls, footprint, depth and storeys within their limits; the attic still counts at F', () => {
    for (const [lot, type] of cases()) {
      const r = RES.get(`${lot}|${type}`) as Json;
      if (!computed(r)) continue;
      const input = inputOf(lot, type);
      expect([lot, type, boundBreaches(r, input)]).toEqual([lot, type, []]);
      const ac = num(r.attic_counted_a_m2);
      if (ac !== null && ac > 0) {
        const scaled = ac * (num(r.footprint_fit_pitched_m2) as number) / (num(r.footprint_max_m2) as number);
        expect([lot, type, scaled >= (cellOf(input, 'attic_qualifying_area_m2') as number) - E]).toEqual([lot, type, true]);
      }
    }
  });
  it('then the identity: wall storeys x F plus the floor above the walls = the pitched floor area, on every computed case', () => {
    for (const [lot, type] of cases()) {
      const r = RES.get(`${lot}|${type}`) as Json;
      if (!computed(r)) continue;
      expect([lot, type, identityHolds(num(r.wall_storeys_fit_pitched)!, num(r.footprint_fit_pitched_m2)!, num(r.floor_above_walls_fit_m2)!, num(r.gfa_pitched_m2)!)]).toEqual([lot, type, true]);
    }
  });
  it('the counts: 69 computed, 6 refused; floor above walls 35; above 3 storeys 19; pitch above 1 9; height not evaluated 0', () => {
    const all = [...RES.values()];
    const comp = all.filter(computed);
    expect([comp.length, all.length - comp.length]).toEqual([69, 6]);
    expect(comp.filter((r) => num(r.floor_above_walls_fit_m2)! > 0).length).toBe(35);
    expect(comp.filter((r) => num(r.storeys_fit_pitched)! > 3).length).toBe(19);
    expect(comp.filter((r) => num(r.roof_pitch_a)! > 1).length).toBe(9);
    expect(comp.filter((r) => num(r.height_fit_pitched_m) === null).length).toBe(0); // MB-122 (task-570, RR-1340, named re-pin): the six RM houseplex peaks are computed by reading (b); was 6
  });
  it('the rafter-span case: all ten rows refuse no_cited_rafter_span, each row not evaluated', () => {
    const hit = [...RES.entries()].filter(([, r]) => r.gfa_pitched_a_m2?.reason === 'no_cited_rafter_span' && r.footprint_max_m2?.status === 'computed');
    expect(hit.map(([k]) => k)).toEqual(['A0094|detached_houseplex']);
    for (const f of TEN) expect([f, hit[0]![1][f]?.status, hit[0]![1][f]?.reason]).toEqual([f, 'not_evaluated', 'no_cited_rafter_span']);
  });
  it('the ridge lock: where ridge b leads, all ten rows refuse fitted_ridge_runs_other_way and no pitched figure is emitted', () => {
    const bLeads = [...RES.entries()].filter(([, r]) => (r.gfa_max_m2?.flags ?? []).includes('headline:gfa_pitched_b_m2')).map(([k]) => k);
    expect(bLeads).toEqual(['A0553|detached_houseplex', 'A0553|house_with_secondary_suite']);
    const guarded = [...RES.entries()].filter(([, r]) => num(r.gfa_pitched_m2) !== null && num(r.gfa_pitched_a_m2) !== null && num(r.gfa_pitched_m2)! > num(r.gfa_pitched_a_m2)!).map(([k]) => k);
    expect(guarded).toEqual(bLeads);
    for (const k of bLeads) for (const f of TEN) expect([k, f, RES.get(k)![f]?.status, RES.get(k)![f]?.reason]).toEqual([k, f, 'not_evaluated', RIDGE]);
  });
  it('planted: the guard deleted from an in-memory catalogue copy lets a ridge-a figure appear on A0553 and the ridge word is lost (red)', () => {
    const s = seeds();
    for (const row of s.catalogue.rows as Json[]) {
      if (typeof row.expression === 'string' && row.expression.startsWith(GUARD)) row.expression = row.expression.slice(GUARD.length, -1);
    }
    const r = rowsOf('A0553', 'detached_houseplex', undefined, s);
    expect(TEN.some((f) => num(r[f]) !== null)).toBe(true);
    expect(TEN.every((f) => r[f]?.reason === RIDGE)).toBe(false);
  });
  it('planted: a pure token copy of the flat rows (221.511 against 153.252 on A0175) breaks the identity (red)', () => {
    const r = RES.get('A0175|detached_house') as Json;
    const n = num(r.storeys_fit)!; const f = num(r.footprint_fit_m2)!;
    const up = num(r.attic_plate_m2)! * f / num(r.footprint_max_m2)!;
    expect(Math.abs(n * f + up - 221.511) <= 0.001).toBe(true);
    expect(identityHolds(n, f, up, num(r.gfa_pitched_m2)!)).toBe(false);
  });
});

describe('P3: uncapped lots (RR-0708 ruling 3) and A0166', () => {
  it('on the 47 uncapped cases every set is the maximum shape; no capped case is', () => {
    const atMax = (r: Json) => Math.abs(num(r.footprint_fit_pitched_m2)! - num(r.footprint_max_m2)!) <= E
      && Math.abs(num(r.depth_fit_pitched_m)! - num(r.buildable_depth_m)!) <= 1e-3 && Math.abs(num(r.floor_above_walls_fit_m2)! - num(r.attic_plate_m2)!) <= E;
    let uncapped = 0;
    for (const [lot, type] of cases()) {
      const r = RES.get(`${lot}|${type}`) as Json;
      if (!computed(r)) continue;
      const input = inputOf(lot, type);
      const fsi = cellOf(input, 'fsi'); const gcap = cellOf(input, 'gfa_m2'); const area = input.geometry.lot_area_m2 as number;
      const cap = Math.min(fsi === null ? Infinity : fsi * area, gcap === null ? Infinity : gcap);
      const isUncapped = num(r.gfa_pitched_m2)! < cap - E;
      if (isUncapped) uncapped++;
      expect([lot, type, atMax(r)]).toEqual([lot, type, isUncapped]);
    }
    expect(uncapped).toBe(47);
    // planted: A0175 (capped by FSI) is not the maximum shape
    expect(atMax(RES.get('A0175|detached_house') as Json)).toBe(false);
  });
  it('A0166 refuses on each of the three types with the reason of footprint_max_m2 (no footprint; outside ruling 3)', () => {
    for (const type of TYPES) {
      const r = RES.get(`A0166|${type}`) as Json;
      expect([type, r.footprint_max_m2?.status]).toEqual([type, 'not_evaluated']);
      for (const f of TEN) expect([type, f, r[f]?.status, r[f]?.reason]).toEqual([type, f, 'not_evaluated', r.footprint_max_m2.reason]);
    }
    expect(String(LOTS.get('A0166')!.e.footprint_max_m2?.reason ?? JSON.stringify(LOTS.get('A0166')!.e))).toContain(RES.get('A0166|detached_house')!.footprint_max_m2.reason);
  });
});

describe('P4: the kept slope (RR-0708 ruling 1)', () => {
  const rise = (r: Json) => num(r.roof_pitch_a)! * num(r.half_span_a_m)!;
  it('peak - walls = roof_pitch_a x half_span_a_m on every case with both figures', () => {
    let n = 0;
    for (const [k, r] of RES.entries()) {
      if (num(r.height_fit_pitched_m) === null || num(r.main_wall_height_fit_pitched_m) === null) continue;
      const [lot, type] = k.split('|');
      if (cellOf(inputOf(lot!, type!), 'main_wall_height_m') === null) continue; // MB-122 (task-570, named re-pin): the kept slope holds where a main wall limit applies; reading (b) elsewhere
      n++;
      expect([k, Math.abs(num(r.height_fit_pitched_m)! - num(r.main_wall_height_fit_pitched_m)! - rise(r)) <= E]).toEqual([k, true]);
    }
    expect(n).toBe(63);
  });
  it('planted: the peak at the height limit (A0175: 5.976 -> 11) breaks it (red)', () => {
    const r = RES.get('A0175|detached_house') as Json;
    expect(Math.abs(num(r.height_fit_pitched_m)! - 5.976) <= 0.001).toBe(true);
    expect(Math.abs(num(r.height_max_m)! - num(r.main_wall_height_fit_pitched_m)! - rise(r)) <= E).toBe(false);
  });
});

describe('P5: the floor above the main walls at the fitted footprint (RR-0708 ruling 2)', () => {
  const level = (r: Json) => (num(r.floor_above_walls_fit_m2)! > 0 ? (num(r.attic_variant_block_a_m2)! > num(r.attic_variant_noblock_a_m2)! ? num(r.storeys_above_wall)! : 1) : 0);
  it('floor above the walls = plate x F / Fmax; storeys = wall storeys + the level above the walls', () => {
    for (const [k, r] of RES.entries()) {
      if (!computed(r)) continue;
      expect([k, Math.abs(num(r.floor_above_walls_fit_m2)! - num(r.attic_plate_m2)! * num(r.footprint_fit_pitched_m2)! / num(r.footprint_max_m2)!) <= E]).toEqual([k, true]);
      if (num(r.storeys_above_wall) !== null) expect([k, num(r.storeys_fit_pitched)]).toEqual([k, num(r.wall_storeys_fit_pitched)! + level(r)]);
    }
  });
  it('planted: the floor above the walls taken at Fmax (A0175: 87.984 against 72.201) is red', () => {
    const r = RES.get('A0175|detached_house') as Json;
    expect(Math.abs(num(r.floor_above_walls_fit_m2)! - 72.201) <= 0.001).toBe(true);
    expect(Math.abs(num(r.attic_plate_m2)! - 87.984) <= 0.001).toBe(true);
    expect(identityHolds(num(r.wall_storeys_fit_pitched)!, num(r.footprint_fit_pitched_m2)!, num(r.attic_plate_m2)!, num(r.gfa_pitched_m2)!)).toBe(false);
  });
});

describe('P6a then P6: the audit counts', () => {
  it('P6a the test counter counts the ridge refusal raised directly on wall_storeys_fit_pitched (2), and the inherited reason on depth_fit_pitched_m (2)', () => {
    expect(auditCount({ row: 'wall_storeys_fit_pitched', reason: RIDGE }, RES)).toBe(2);
    expect(auditCount({ row: 'depth_fit_pitched_m', reason: RIDGE }, RES)).toBe(2);
  });
  it('P6 every pitched audit entry counts as declared; a wrong expected count is red', () => {
    const entries = readJson('scripts/seeds/bylaw/layer3-catalogue.json').audit_counts as Json[];
    expect(auditMismatches(entries, PITCHED_COUNTS, RES)).toEqual([]);
    expect(auditMismatches(entries, { ...PITCHED_COUNTS, pitched_fitted_ridge_runs_other_way: 3 }, RES)).toEqual(['pitched_fitted_ridge_runs_other_way: counted 2, expected 3']);
    const kinds = Object.fromEntries(entries.filter((a) => a.key in PITCHED_COUNTS).map((a) => [a.key, a.kind]));
    expect(kinds).toEqual({
      pitched_fitted_ridge_runs_other_way: 'expected', pitched_fitted_storeys_above_max: 'asserted', pitched_fitted_attic_test_changes: 'asserted', pitched_fitted_height_above_max: 'asserted',
      pitched_fitted_main_wall_above_max: 'asserted', pitched_fitted_storeys_above_three: 'warn', pitched_fitted_roof_pitch_above_one: 'warn',
    });
    for (const a of entries.filter((x) => x.kind === 'warn' && x.key.startsWith('pitched_'))) expect([a.key, /retighten/.test(a.why)]).toEqual([a.key, true]);
  });
});

describe('refusal plants: one vector per new refuse word and branch (never a clip)', () => {
  const base = () => { const s = seeds(); return { s, input: parcelInput(LOTS.get('A0175') as Json, bt(s, 'detached_house')) }; };
  it('fitted_attic_test_changes: the qualifying area at 47.89 (the attic 58.35 still counts at full size, 47.88 at F) refuses the floor above the walls and the storeys', () => {
    const { s, input } = base();
    const q = (cell: Json | undefined) => ({ ...(cell ?? input.l2.attic_qualifying_area_m2), value: 47.89 });
    const l2 = { ...input.l2, attic_qualifying_area_m2: q(input.l2.attic_qualifying_area_m2) };
    const runs = Object.fromEntries(Object.entries((input.l2Options?.runs ?? {}) as Record<string, Json>).map(([k, c]) => [k, c && 'attic_qualifying_area_m2' in c ? { ...c, attic_qualifying_area_m2: q(c.attic_qualifying_area_m2) } : c]));
    const r = Object.fromEntries((S.buildParcelRows({ ...input, l2, l2Options: { ...input.l2Options, runs } }, s, META) as Json[]).map((x) => [x.field_id, x]));
    expect(num(r.attic_counted_a_m2)! > 47.89).toBe(true);
    for (const f of ['floor_above_walls_fit_m2', 'storeys_fit_pitched']) expect([f, r[f].status, r[f].reason, r[f].value]).toEqual([f, 'not_evaluated', 'fitted_attic_test_changes', null]);
  });
  it('fitted_height_above_max: an injected height limit of 5 m under the 5.976 m peak (the M-415 seam of card A) refuses', () => {
    const { s, input } = base();
    const h = R.runRow('height_fit_pitched_m', { ...input, seeds: s, rows: { height_max_m: { value: 5 } } }) as Json;
    expect([h.status, h.reason, h.value]).toEqual(['not_evaluated', 'fitted_height_above_max', null]);
  });
  it('fitted_main_wall_above_max: wall storeys set above min(wall_storeys, storeys_max) refuse the main wall', () => {
    const { s, input } = base();
    const m = R.runRow('main_wall_height_fit_pitched_m', { ...input, seeds: s, rows: { wall_storeys_fit_pitched: { value: 5 } } }) as Json;
    expect([m.status, m.reason, m.value]).toEqual(['not_evaluated', 'fitted_main_wall_above_max', null]);
  });
  it('fitted_storeys_above_max: a pitched floor area above the full stack refuses the wall storeys', () => {
    const { s, input } = base();
    const w = R.runRow('wall_storeys_fit_pitched', { ...input, seeds: s, rows: { gfa_pitched_m2: { value: 1000 }, gfa_pitched_a_m2: { value: 1000 } } }) as Json;
    expect([w.status, w.reason, w.value]).toEqual(['not_evaluated', 'fitted_storeys_above_max', null]);
  });
});

describe('P7: tags, types, readings, switches, the exact ten ids and the parent hash', () => {
  const cat = () => readJson('scripts/seeds/bylaw/layer3-catalogue.json');
  const board = () => readJson('scripts/seeds/bylaw/switchboard.json');
  it('the ten rows: pitched tag, three principal types, increment 5, an on formula switch, a reading of the closed confidence list; validateCatalogue = []', () => {
    const rows = cat().rows as Json[];
    const sw = board().rows as Json[];
    const tagged = rows.filter((r) => r.increment === '5' && r.design_option?.roof_form === 'pitched' && JSON.stringify(r.building_type) === JSON.stringify(TYPES)).map((r) => r.id);
    expect(tagged.sort()).toEqual([...TEN].sort());
    for (const id of TEN) {
      const r = rows.find((x) => x.id === id) as Json;
      expect([id, r.building_type, r.envelope]).toEqual([id, TYPES, false]);
      expect([id, sw.find((x) => x.id === `formula:${id}`)?.state]).toEqual([id, 'on']);
      const rd = sw.find((x) => x.id === r.reading) as Json | undefined;
      expect([id, rd?.kind, ['medium', 'medium-low'].includes(rd?.confidence)]).toEqual([id, 'reading', true]);
    }
    expect(sw.find((x) => x.id === 'reading:pitched_fit_kept_slope')?.confidence).toBe('medium');
    expect(sw.find((x) => x.id === 'reading:pitched_fit_attic_recount')?.confidence).toBe('medium-low');
    const C = req(path.join(ROOT, 'scripts/lib/compute/maxbld/catalogue.js')) as Json;
    expect(C.validateCatalogue(seeds(), ['1', '2', '3', '4', '5', '6', '6b'])).toEqual([]); // MB-121 (task-191): the 6b revision of reno_back_gfa_m2; was ['1', '2', '3', '4', '5', '6']
  });
  it('one parent hash over catalogue rows 0 to 139, switchboard rows 0 to 182 and the existing audit entries (the Option 5 why text on its own)', () => {
    const c = cat();
    const audit = (c.audit_counts as Json[]).slice(0, 8).map((a) => (a.key === 'addon_fitted_storeys_above_max' ? { ...a, why: null } : a));
    expect(sha([(c.rows as Json[]).slice(0, 140), (board().rows as Json[]).slice(0, 183), audit])).toBe(PARENT_SHA);
    const o5 = (c.audit_counts as Json[]).find((a) => a.key === 'addon_fitted_storeys_above_max') as Json;
    expect([o5.kind, o5.why]).toEqual(['expected', 'expected until the Option 5 pitched card (RR-0740 item 2): the flat copy refuses where the pitched form leads, 25 of 66 golden cases; the page shows no flat house under a pitched-led total']);
  });
});

// MB-122 (task-570; RR-1340, operator, verbatim: "2. definitely b"): reading (b), the pitched peak where the by-law sets an
// overall height limit and no main wall height limit. B_ROWS holds the plan section 3 texts (3.1 and 3.3), OLD_ROWS today's texts
// (the parent of the build commit); both are run through in-memory seed copies, so the result table of fitted-pitched.json (b_table,
// b_edges) is reproduced on either tree. SPEC LINK: docs/specs/01-pipeline/69a_mcbylaw_register.md M-190, M-186, M-478, M-461.
const B_ROWS: Record<string, string> = {
  roof_allowance_pitched_m: 'if(gfa_pitched_m2 > gfa_pitched_a_m2; refuse(fitted_ridge_runs_other_way); if(regulated(main_wall_height_m); l2(main_wall_height_m) − min(wall_storeys; storeys_max) × (lv(s1_ceiling_min_m) + lv(s1_floor_assembly_m)) − lv(s1_floor_assembly_m) − lv(s2_first_floor_above_grade_m) + roof_pitch_a × half_span_a_m; height_max_m − min(wall_storeys; storeys_max) × (lv(s1_ceiling_min_m) + lv(s1_floor_assembly_m)) − lv(s1_floor_assembly_m) − lv(s2_first_floor_above_grade_m)))',
  main_wall_height_fit_pitched_m: 'if(gfa_pitched_m2 > gfa_pitched_a_m2; refuse(fitted_ridge_runs_other_way); if(regulated(main_wall_height_m) and l2(main_wall_height_m) − (min(wall_storeys; storeys_max) − wall_storeys_fit_pitched) × (lv(s1_ceiling_min_m) + lv(s1_floor_assembly_m)) > l2(main_wall_height_m); refuse(fitted_main_wall_above_max); if(regulated(main_wall_height_m); l2(main_wall_height_m) − (min(wall_storeys; storeys_max) − wall_storeys_fit_pitched) × (lv(s1_ceiling_min_m) + lv(s1_floor_assembly_m)); lv(s2_first_floor_above_grade_m) + wall_storeys_fit_pitched × (lv(s1_ceiling_min_m) + lv(s1_floor_assembly_m)) + lv(s1_floor_assembly_m))))',
};
const OLD_ROWS: Record<string, string> = {
  roof_allowance_pitched_m: 'if(gfa_pitched_m2 > gfa_pitched_a_m2; refuse(fitted_ridge_runs_other_way); l2(main_wall_height_m) − min(wall_storeys; storeys_max) × (lv(s1_ceiling_min_m) + lv(s1_floor_assembly_m)) − lv(s1_floor_assembly_m) − lv(s2_first_floor_above_grade_m) + roof_pitch_a × half_span_a_m)',
  main_wall_height_fit_pitched_m: 'if(gfa_pitched_m2 > gfa_pitched_a_m2; refuse(fitted_ridge_runs_other_way); if(regulated(main_wall_height_m) and l2(main_wall_height_m) − (min(wall_storeys; storeys_max) − wall_storeys_fit_pitched) × (lv(s1_ceiling_min_m) + lv(s1_floor_assembly_m)) > l2(main_wall_height_m); refuse(fitted_main_wall_above_max); l2(main_wall_height_m) − (min(wall_storeys; storeys_max) − wall_storeys_fit_pitched) × (lv(s1_ceiling_min_m) + lv(s1_floor_assembly_m))))',
};
const B3 = ['roof_allowance_pitched_m', 'height_fit_pitched_m', 'main_wall_height_fit_pitched_m'];
/** The seeds with the given row texts in place of the catalogue's (an in-memory copy; the files are never written). */
function seedsWith(texts: Record<string, string>): Json {
  const s = seeds();
  for (const row of s.catalogue.rows as Json[]) if (texts[row.id]) row.expression = texts[row.id];
  return s;
}
/** One stored figure in the table form: the number at 9 places, or status:reason. */
const cell9 = (r: Json | undefined): number | string => (r?.status === 'computed' ? Math.round(r.value * 1e9) / 1e9 : `${r?.status}${r?.reason ? `:${r.reason}` : ''}`);
const same9 = (got: (number | string)[], want: (number | string)[]) => got.length === want.length
  && got.every((g, i) => (typeof g === 'number' && typeof want[i] === 'number' ? Math.abs(g - (want[i] as number)) <= 1e-9 : g === want[i]));
/** A b_edges entry run on the given seeds: its Layer 2 cells set (null deletes; pitched_roof_slope_min in l2Options.shared, rows.js:244-252) or its rows injected. */
function edgeRows(e: Json, s: Json): Json {
  const input = JSON.parse(JSON.stringify(parcelInput(LOTS.get(e.lot) as Json, bt(s, e.type)))) as Json;
  for (const [k, c] of Object.entries((e.cells ?? {}) as Record<string, Json | null>)) {
    if (k === 'pitched_roof_slope_min') { input.l2Options.shared = { ...input.l2Options.shared }; if (c === null) delete input.l2Options.shared[k]; else input.l2Options.shared[k] = c; continue; }
    const put = (o: Json) => { if (c === null) delete o[k]; else o[k] = c; };
    put(input.l2);
    const p = input.l2Options?.runs?.pitched;
    if (p) put(p);
  }
  if (e.rows) return Object.fromEntries([...B3, 'storeys_max', 'height_max_m', 'roof_pitch_a'].map((f) => [f, R.runRow(f, { ...input, seeds: s, rows: e.rows })]));
  return Object.fromEntries((S.buildParcelRows(input, s, META) as Json[]).map((x) => [x.field_id, x]));
}

describe('P8: reading (b), RR-1340 (MB-122)', () => {
  it('T10a the result table: B_ROWS reproduce b of b_table and b_edges and OLD_ROWS reproduce c, on all 75 cases and every edge', () => {
    const sb = seedsWith(B_ROWS); const so = seedsWith(OLD_ROWS);
    const table = FIX.b_table as Json[];
    expect([table.length, table.filter((t) => t.verdict !== 'unchanged').length]).toEqual([75, 6]);
    for (const t of table) {
      const [lot, type] = String(t.case).split('|');
      const b = rowsOf(lot!, type!, undefined, sb); const o = rowsOf(lot!, type!, undefined, so);
      expect([t.case, 'c', same9(B3.map((f) => cell9(o[f])), t.c)]).toEqual([t.case, 'c', true]);
      expect([t.case, 'b', same9(B3.map((f) => cell9(b[f])), t.b ?? t.c)]).toEqual([t.case, 'b', true]);
    }
    for (const e of FIX.b_edges as Json[]) {
      expect([e.id, 'c', same9(B3.map((f) => cell9(edgeRows(e, so)[f])), e.c)]).toEqual([e.id, 'c', true]);
      expect([e.id, 'b', same9(B3.map((f) => cell9(edgeRows(e, sb)[f])), e.b)]).toEqual([e.id, 'b', true]);
    }
  });
  it('T10a planted: one character of a B_ROWS text changed (the 2.512 storey height read twice) moves a b value (red)', () => {
    const bad = { ...B_ROWS, roof_allowance_pitched_m: B_ROWS.roof_allowance_pitched_m!.replace('height_max_m − min(wall_storeys; storeys_max)', 'height_max_m − 2 × min(wall_storeys; storeys_max)') };
    const r = rowsOf('A0289', 'detached_houseplex', undefined, seedsWith(bad));
    const want = (FIX.b_table as Json[]).find((t) => t.case === 'A0289|detached_houseplex')!.b;
    expect(same9(B3.map((f) => cell9(r[f])), want)).toBe(false);
  });
});

// MB-122 (task-570) P8, the build: the catalogue carries reading (b) (plan section 3). RED FIRST on the result-table commit: T1, T2, T3,
// T4, T5 (E1, E1d, E1s, E2, E5, E7), T8, T10b and T17 fail there; T6, T7, T9, T11 and the once-each count are locks.
const LVS = readJson('scripts/seeds/logic_variables.json');
const C_PLUS_F = (LVS.s1_ceiling_min_m.default as number) + (LVS.s1_floor_assembly_m.default as number); // 2.512, pinned below
const SIX: Record<string, { n: number; w: number; H: number }> = {
  A0179: { n: 4, w: 4, H: 12 }, A0399: { n: 4, w: 4, H: 12 }, A0289: { n: 4, w: 4, H: 11 }, A0457: { n: 4, w: 4, H: 11 }, A0461: { n: 4, w: 4, H: 11 }, A0562: { n: 4, w: 4, H: 11 },
};
const NEW_READING = 'reading:pitched_peak_at_overall_height_limit';
const KEPT = 'reading:pitched_fit_kept_slope';
const near = (a: number | null, b: number) => a !== null && Math.abs(a - b) <= 1e-9;
const switchIds = (r: Json | undefined): string[] => ((r?.switches ?? []) as Json[]).map((x) => x.id);
const e5 = (s: Json = seeds()) => edgeRows((FIX.b_edges as Json[]).find((e) => e.id === 'E5')!, s);
/** Every case and edge with a peak and a height limit: peak <= height_max_m; with a wall too: wall <= peak and 0 <= peak - wall <= H. */
function boundsHold(r: Json): boolean {
  const p = num(r.height_fit_pitched_m); const h = num(r.height_max_m); const w = num(r.main_wall_height_fit_pitched_m);
  if (p === null || h === null) return true;
  if (p > h + 1e-9) return false;
  return w === null || (w <= p + 1e-9 && p - w >= -1e-9 && p - w <= h + 1e-9);
}
const allRows = (s?: Json): Json[] => [...cases().map(([l, t]) => (s ? rowsOf(l, t, undefined, s) : RES.get(`${l}|${t}`) as Json)), ...(FIX.b_edges as Json[]).map((e) => edgeRows(e, s ?? seeds()))];

describe('P8 (build): reading (b) in the catalogue, RR-1340 (MB-122)', () => {
  it('T1 the six RM houseplex peaks equal H - (n - w) x (c + f) from the cells alone (n, w pinned; H from the height_m cell), and E5 drops one storey', () => {
    expect(near(C_PLUS_F, 2.512)).toBe(true);
    for (const [lot, k] of Object.entries(SIX)) {
      const input = inputOf(lot, 'detached_houseplex');
      const H = cellOf(input, 'height_m') as number;
      expect([lot, H]).toEqual([lot, k.H]);
      expect([lot, near(num(RES.get(`${lot}|detached_houseplex`)!.height_fit_pitched_m), H - (k.n - k.w) * C_PLUS_F)]).toEqual([lot, true]);
    }
    expect(near(num(e5().height_fit_pitched_m), 11 - (4 - 3) * C_PLUS_F)).toBe(true);
  });
  it('T1 the bound: on all 75 cases and every edge the peak is at most height_max_m (acceptance #3); planted: the parapet added on the (b) branch breaks it (red)', () => {
    expect(allRows().filter((r) => !boundsHold(r)).length).toBe(0);
    const bad = { ...B_ROWS, roof_allowance_pitched_m: B_ROWS.roof_allowance_pitched_m!.replace('− lv(s2_first_floor_above_grade_m)))', '− lv(s2_first_floor_above_grade_m) + lv(s1_parapet_m)))') };
    const r = rowsOf('A0289', 'detached_houseplex', undefined, seedsWith(bad));
    // the plant lifts the peak above height_max_m; the asserted bound of the peak row refuses it (pitched_fitted_height_above_max), never clips
    expect([r.height_fit_pitched_m.status, r.height_fit_pitched_m.reason, num(r.roof_allowance_pitched_m)! > 0.74 + 1e-9]).toEqual(["not_evaluated", "fitted_height_above_max", true]);
  });
  it('T2 the walls: the six are 10.26; wall <= peak and 0 <= peak - wall <= H on every case and edge; planted: the (b) wall stacking min(wall_storeys; storeys_max) on E5 (red)', () => {
    for (const lot of Object.keys(SIX)) expect([lot, near(num(RES.get(`${lot}|detached_houseplex`)!.main_wall_height_fit_pitched_m), 4 * C_PLUS_F + 0.212)]).toEqual([lot, true]);
    expect(near(num(e5().main_wall_height_fit_pitched_m), 3 * C_PLUS_F + 0.212)).toBe(true);
    const bad = { ...B_ROWS, main_wall_height_fit_pitched_m: B_ROWS.main_wall_height_fit_pitched_m!.replace('lv(s2_first_floor_above_grade_m) + wall_storeys_fit_pitched ×', 'lv(s2_first_floor_above_grade_m) + min(wall_storeys; storeys_max) ×') };
    expect(near(num(e5(seedsWith(bad)).main_wall_height_fit_pitched_m), 3 * C_PLUS_F + 0.212)).toBe(false);
  });
  it.each((FIX.b_edges as Json[]).map((e) => [e.id, e] as [string, Json]))('T5 edge %s: the catalogue gives the b column of the result table', (_id, e) => {
    const r = edgeRows(e, seeds());
    expect([e.id, same9(B3.map((f) => cell9(r[f])), e.b)]).toEqual([e.id, true]);
  });
  it('T5 the named words: E3 keeps no_candidate, E4 and E10 missing_input:absent_target, E7 an unlimited peak and allowance with no value, E8 terminal_not_allowed', () => {
    const at = (id: string) => edgeRows((FIX.b_edges as Json[]).find((e) => e.id === id)!, seeds());
    for (const f of B3) {
      expect([f, at('E3')[f].reason]).toEqual([f, 'no_candidate']);
      expect([f, at('E4')[f].reason, at('E10')[f].reason]).toEqual([f, 'missing_input:absent_target', 'missing_input:absent_target']);
      expect([f, at('E8')[f].reason]).toEqual([f, 'terminal_not_allowed']);
    }
    for (const f of ['roof_allowance_pitched_m', 'height_fit_pitched_m']) expect([f, at('E7')[f].status, at('E7')[f].value]).toEqual([f, 'unlimited', null]);
  });
  it('T5 planted: main_wall_height_m optional on the three rows takes (b) on E4; E3 turned not applicable takes (b); E7 with a numeric height limit gives a number (each red)', () => {
    const s = seeds();
    // every row that reads main_wall_height_m (wall_storeys and the fitted rows above the three, not only the three) must take it as optional for E4 to reach (b)
    for (const row of s.catalogue.rows as Json[]) if (String(row.expression ?? '').includes('main_wall_height_m)')) row.optional_targets = [...(row.optional_targets ?? []), 'main_wall_height_m'];
    const e4 = (FIX.b_edges as Json[]).find((e) => e.id === 'E4')!;
    expect(num(edgeRows(e4, s).height_fit_pitched_m)).not.toBeNull();
    const e3 = { ...(FIX.b_edges as Json[]).find((e) => e.id === 'E3')!, cells: { main_wall_height_m: { s: 'not_applicable', kind: null, value: null, clause: null, reason: '10.80.40.10(2)' } } };
    expect(num(edgeRows(e3, seeds()).height_fit_pitched_m)).not.toBeNull();
    const e7 = (FIX.b_edges as Json[]).find((e) => e.id === 'E7')!;
    const e7n = { ...e7, cells: { ...e7.cells, height_m: { s: 'applies', kind: 'number', value: 11, clause: '10.80.40.10(1)#(1)(C)', reason: null, layer: 'base' } } };
    expect(num(edgeRows(e7n, seeds()).height_fit_pitched_m)).not.toBeNull();
  });
  it('T6 the differential: where the wall cell is a number (69 cases), on E9 and the INC5-P lots, the three rows equal today\'s texts in status, value, reason and flags; every gfa_* row and roof_pitch_a on all 75 cases', () => {
    const so = seedsWith(OLD_ROWS);
    const sig = (r: Json | undefined) => JSON.stringify([r?.status, r?.value, r?.reason, r?.flags]);
    let regulated = 0;
    for (const [lot, type] of cases()) {
      const now = RES.get(`${lot}|${type}`) as Json; const old = rowsOf(lot, type, undefined, so);
      for (const f of Object.keys(now).filter((k) => k.startsWith('gfa_') || k === 'roof_pitch_a')) expect([lot, type, f, sig(now[f])]).toEqual([lot, type, f, sig(old[f])]);
      if (cellOf(inputOf(lot, type), 'main_wall_height_m') === null) continue;
      regulated++;
      for (const f of B3) expect([lot, type, f, sig(now[f])]).toEqual([lot, type, f, sig(old[f])]);
    }
    expect(regulated).toBe(69);
    const e9 = (FIX.b_edges as Json[]).find((e) => e.id === 'E9')!;
    for (const f of B3) expect([f, sig(edgeRows(e9, seeds())[f])]).toEqual([f, sig(edgeRows(e9, so)[f])]);
  });
  it('T6 planted: the wall row\'s inner branches swapped, or roof_pitch_a given height_max_m / half_span_a_m, moves a regulated value (red)', () => {
    const wall = B_ROWS.main_wall_height_fit_pitched_m!;
    const inner = 'if(regulated(main_wall_height_m); ';
    const i = wall.lastIndexOf(inner); const body = wall.slice(i + inner.length, wall.length - 3);
    const [x, y] = [body.slice(0, body.indexOf('; lv(s2')), body.slice(body.indexOf('; lv(s2') + 2)];
    const swapped = { ...B_ROWS, main_wall_height_fit_pitched_m: `${wall.slice(0, i + inner.length)}${y}; ${x}${wall.slice(wall.length - 3)}` };
    const a = RES.get('A0175|detached_house') as Json; const b = rowsOf('A0175', 'detached_house', undefined, seedsWith(swapped));
    expect(num(a.main_wall_height_fit_pitched_m) === num(b.main_wall_height_fit_pitched_m)).toBe(false);
    const s = seeds();
    for (const row of s.catalogue.rows as Json[]) if (row.id === 'roof_pitch_a') { row.form = 'expr'; row.expression = 'height_max_m ÷ half_span_a_m'; delete row.status; }
    const p = rowsOf('A0175', 'detached_house', undefined, s);
    expect(num(p.roof_pitch_a) === num(a.roof_pitch_a)).toBe(false);
  });
  it('T8 the reading row and the stored switches lists (N1): the allowance and wall rows list the new reading, the peak row on a (b) case lists both; the weakest confidence word does not move', () => {
    const rd = (readJson('scripts/seeds/bylaw/switchboard.json').rows as Json[]).find((x) => x.id === NEW_READING) as Json;
    expect([rd?.kind, rd?.state, rd?.confidence]).toEqual(['reading', 'on', 'medium']);
    for (const id of ['RR-1340', 'M-521']) expect([id, String(rd.ruling).includes(id)]).toEqual([id, true]);
    for (const id of ['RR-1340', 'M-190', 'M-186', 'M-478', 'M-461', 'M-477']) expect([id, String(rd.evidence).includes(id)]).toEqual([id, true]);
    expect(/\bC(?:[89]|1\d)\b/.test(String(rd.evidence))).toBe(false);
    const reg = RES.get('A0175|detached_house') as Json; const b = RES.get('A0289|detached_houseplex') as Json;
    for (const f of ['roof_allowance_pitched_m', 'main_wall_height_fit_pitched_m']) for (const r of [reg, b]) expect([f, switchIds(r[f]).includes(NEW_READING), switchIds(r[f]).includes(KEPT)]).toEqual([f, true, false]);
    expect([switchIds(b.height_fit_pitched_m).includes(NEW_READING), switchIds(b.height_fit_pitched_m).includes(KEPT)]).toEqual([true, true]);
    const ORDER = ['low', 'medium-low', 'medium', 'medium-high', 'high'];
    const weakest = (r: Json | undefined) => ((r?.switches ?? []) as Json[]).filter((x) => x.confidence && x.state === 'on').map((x) => ORDER.indexOf(x.confidence)).reduce((m, v) => Math.min(m, v), 99);
    const so = seedsWith(OLD_ROWS);
    for (const [lot, type] of cases()) {
      const now = RES.get(`${lot}|${type}`) as Json; const old = rowsOf(lot, type, undefined, so);
      for (const f of ['height_fit_pitched_m', 'main_wall_height_fit_pitched_m']) expect([lot, type, f, weakest(now[f])]).toEqual([lot, type, f, weakest(old[f])]);
    }
  });
  it('T9 the two non-changes on the six cases: gfa_pitched_m2 = gfa_flat_m2 = gfa_pitched_a_m2 and roof_pitch_a not applicable; on E1 roof_pitch_a unregulated (acceptance #8)', () => {
    for (const lot of Object.keys(SIX)) {
      const r = RES.get(`${lot}|detached_houseplex`) as Json;
      expect([lot, near(num(r.gfa_pitched_m2), num(r.gfa_flat_m2)!), near(num(r.gfa_pitched_m2), num(r.gfa_pitched_a_m2)!), r.roof_pitch_a.status]).toEqual([lot, true, true, 'not_applicable']);
    }
    expect(edgeRows((FIX.b_edges as Json[]).find((e) => e.id === 'E1')!, seeds()).roof_pitch_a.status).toBe('unregulated');
  });
  it('T10b the three catalogue rows carry the plan texts: the allowance and wall expressions equal B_ROWS, the peak row is unchanged and lists kept_slope', () => {
    const rows = readJson('scripts/seeds/bylaw/layer3-catalogue.json').rows as Json[];
    for (const id of Object.keys(B_ROWS)) {
      const r = rows.find((x) => x.id === id) as Json;
      expect([id, r.expression, r.reading]).toEqual([id, B_ROWS[id], NEW_READING]);
      for (const k of ['M-190', 'M-186', 'RR-1340', 'M-521']) expect([id, k, (r.rules as string[]).includes(k)]).toEqual([id, k, true]);
    }
    expect((rows.find((x) => x.id === 'roof_allowance_pitched_m') as Json).clauses).toEqual(expect.arrayContaining(['10.80.40.10(1)', '10.60.40.10(1)']));
    expect((rows.find((x) => x.id === 'height_fit_pitched_m') as Json).reading).toBe(KEPT);
  });
  it('T11 reading (a) has no pitch source: roof_pitch_a holds no number on A0289 houseplex and on E1; planted: a numeric roof_slope_max gives one (red)', () => {
    expect(num(RES.get('A0289|detached_houseplex')!.roof_pitch_a)).toBeNull();
    expect(num(edgeRows((FIX.b_edges as Json[]).find((e) => e.id === 'E1')!, seeds()).roof_pitch_a)).toBeNull();
    const e = { id: 'plant', lot: 'A0289', type: 'detached_houseplex', rows: null, cells: { main_wall_height_m: { s: 'applies', kind: 'number', value: 10.26, clause: '10.80.40.10(2)', reason: null, layer: 'base' }, roof_slope_max: { s: 'applies', kind: 'number', value: 1, clause: '10.80.40.10(1)', reason: null, layer: 'base' } } };
    expect(num(edgeRows(e, seeds()).roof_pitch_a)).not.toBeNull();
  });
  it('T17 the fitted-family own texts of the peak and the wall are true on the (b) lots; the other three own texts keep their parent sha', () => {
    const own = readJson('scripts/seeds/bylaw/layer3-catalogue.json').fitted_family.pitched.own as Record<string, string>;
    expect([own.height_fit_m!.includes('RR-1340'), own.height_fit_m!.includes('where none does')]).toEqual([true, true]);
    expect([own.main_wall_height_fit_m!.includes('RR-1340'), own.main_wall_height_fit_m!.includes('where no main wall limit applies')]).toEqual([true, true]);
    expect(sha([own.storeys_fit, own.footprint_fit_m2, own.wall_storeys_fit])).toBe(OWN_SHA);
  });
  it('the register row of reading (b) and its two dated-note rows appear exactly once each in Spec 69a', () => {
    const text = fs.readFileSync(path.join(ROOT, 'docs/specs/01-pipeline/69a_mcbylaw_register.md'), 'utf8');
    const count = (re: RegExp) => (text.match(re) ?? []).length;
    expect(count(/^\| \*\*M-521\*\* \|/gm)).toBe(1);
    expect(count(/^\| \| \*Dated note 2026-12-23 \(M-246, prior text kept; M-499 · MB-122/gm)).toBe(1);
    expect(count(/^\| \| \*Dated note 2026-12-23 \(M-246, prior text kept; M-461 · MB-122/gm)).toBe(1);
  });
});
// T17: the parent sha of the three own texts the card does not edit (storeys_fit, footprint_fit_m2, wall_storeys_fit)
const OWN_SHA = '8711ebedcf26ae659bd8e2c8183e68c59eeaf7dabf5a35807fddd92e9a5bc6fd';

// the parent hash, taken on the parent of the build commit (catalogue rows 0 to 139, switchboard rows 0 to 182, the eight audit entries with the Option 5 why text blanked)
// named re-pin (MB-118, task-508): re-taken at commit D (7cdc9f5e9), where the gfa_max_m2 row gains its second revision and the floor switch row formula:unit_count:increment_3 is inserted inside switchboard rows 0 to 182 (was 094b2d0918a1622f2136aa38f1eecae5d5aace28c9adbd928d8295496609bbbc)
// named re-pin (task-97, route ruling Sonnet-Rule-R97G): re-taken at commit C, where the planned edit of the catalogue row reno_fsi_room_m2 (row 113 of the rows array, inside catalogue rows 0 to 139) moves the hash; no other row, switch or audit entry moves (was 6fc25d7a4f5bebd1293c8a68113d010caeb18f231b072ad603b479f4f452a00a)
// MB-121 (task-191, named re-pin of the P7 parent hash): catalogue row 110 reno_back_gfa_m2 gains its 6b revision and switchboard row 156
// formula:reno_back_gfa_m2 its ruling text, both inside the hashed range; was 'fcfc46416ca16f85858569e6b774dabcd1147ccfdf698b2b5f1f33b05294d3dd'
const PARENT_SHA = 'a7f9abab7ca8c090e8a79ea7d419b5557a9fc1a97301e9d559c883a89c0745da';
