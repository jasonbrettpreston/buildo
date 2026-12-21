// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md §11a.9 (form -> input contract -> McBylaws re-evaluates -> stored, shared results;
//            FE-20 verified > user > City; MF-19 D-5/D-6: a lot-size entry recalculates every option); docs/specs/01-pipeline/69a_mcbylaw_register.md M-384
//            (Layer 3 is the step's own pure core), M-415 (the row seam); backlog/docs/doc-16 (McStorage policy v2, A-ST4: owner input is the third trigger).
//
// task-97 (MB-42, INC-6c; PLAN-97-v4 section 2.3 and section 4 T4) · the one-lot compute hands the lot's entries to the core. Red first (Spec 08
// 08_agents.md:490, RR-0225). No database: the pool is a scripted fake, as in src/tests/customer-report-compute.logic.test.ts.
//   O1 no entry     the batch row reaches the core with no owner_input and no entered area (the City area stands)
//   O2 lot size     a user lot-size entry sets entered_lot_area_m2 (user over City, the one FE-20 precedence); a verified source forwards nothing
//   O3 house        the house entries reach the core as the typed owner_input object
//   O4 switch off   nothing is read
//   O5 real core    the real core on the planted lot gives the six Part R area-row pairs of SCENARIO_COST_LINES; without an entry, 443 rows and none of them
//   O6 unknown key  an unknown owner key throws a message naming the key and no row content, and the throw propagates (no miss, no page)
//   O7 census       with owner_input set, a nonzero census count makes computeLot fail closed; a planted flags_missing does not (the descriptor rates
//                   it WARN, not blocking; it is 0 to 3 on lots with no entry: lane correction under oracle ruling O97D point 4)
//   O7 drift    (task-97 review round 1, p4#1, grounder Sonnet-Rule-O97) a core output with no census counts fails closed when owner_input is set;
//                   the real core output carries the four close counts
//   O9 read     (p4#2, p4#3) an owner basement or lawfully-existing word outside its set, and a non-finite lot area, throw at the read
//   O8 record       for a house entry the planted lot's record rows differ from the unplanted run only by the input_stamp column
//                   (task-138, MF-141 C2, dated 2026-12-20; route ruling Sonnet-Route-138-C2: on the three shared types; the planted lot also records the five
//                   renovation types, pinned by name)
import path from 'node:path';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { describe, it, expect, beforeAll, beforeEach, vi } from 'vitest';
import { goldenBatch } from './steps/compute_maxbld_scenarios/golden25-harness';
import { makeOwnerInput } from './factories';

type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- untyped CommonJS module surface
const ROOT = path.resolve(__dirname, '..', '..');
const readJson = (p: string): Json => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));
const rq = createRequire(path.join(ROOT, 'package.json'));

const h = vi.hoisted(() => ({
  live: { on: true },
  cfg: { values: {} as Record<string, unknown> },
  core: { calls: [] as unknown[][], census: 0, flagsMissing: 0, dropMatched: false, last: null as null | Record<string, unknown> },
  verified: { on: false },
}));
vi.mock('@/lib/surfaces/maxbld-web', async (orig) => ({
  ...(await orig<typeof import('@/lib/surfaces/maxbld-web')>()),
  // Dated 2026-12-21 (task-556, MF-144; RR-1259 item 3 read as the switch split, the route grounder ruling of 2026-12-21): the report data read has its own switch; prior getter: MAXBLD_WEB_LIVE.
  get MAXBLD_REPORT_DATA_LIVE(): boolean { return h.live.on; },
}));
const poolQuery = vi.fn();
vi.mock('@/lib/db/client', () => ({ pool: { query: (...a: unknown[]) => poolQuery(...a), connect: async () => ({ query: (...a: unknown[]) => poolQuery(...a), release: () => undefined }) } }));
vi.mock('@/lib/logger', () => ({ logInfo: vi.fn(), logWarn: vi.fn(), logError: vi.fn() }));
vi.mock('../../scripts/lib/step/config.js', () => ({ resolveConfig: async () => ({ values: h.cfg.values }) }));
// The real core, wrapped only to record the rows it was handed and (O7) to plant a census count on its own output.
vi.mock('../../scripts/lib/compute/compute-maxbld-scenarios.js', async () => {
  const { createRequire: cr } = await import('node:module');
  const m = cr(`${process.cwd()}/package.json`)(`${process.cwd()}/scripts/lib/compute/compute-maxbld-scenarios.js`) as Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- CommonJS
  const materializeRows = (rows: unknown[], ctx: unknown): Json => {
    h.core.calls.push(rows);
    const out = m.materializeRows(rows, ctx) as Json;
    h.core.last = out;
    if (h.core.dropMatched) { const { matched: _m, ...rest } = out; return rest; }
    if (h.core.flagsMissing > 0) return { ...out, matched: { ...out.matched, flags_missing: h.core.flagsMissing } };
    return h.core.census > 0 ? { ...out, matched: { ...out.matched, numbers_without_trace: h.core.census } } : out;
  };
  const wrapped = { ...m, materializeRows };
  return { ...wrapped, default: wrapped };
});
// O2: VERIFIED_LOT_AREA_SOURCES is empty today, so a verified provenance is planted on the one FE-20 function (its real body otherwise).
vi.mock('@/lib/parcels/lot-size-entry', async (orig) => {
  const real = await orig<typeof import('@/lib/parcels/lot-size-entry')>();
  return {
    ...real,
    effectiveLotSize: (read: Parameters<typeof real.effectiveLotSize>[0]) => (h.verified.on && read.city_sqm !== null ? { sqm: read.city_sqm, provenance: 'verified' as const, entered_at: null } : real.effectiveLotSize(read)),
  };
});

import { computeLot } from '@/lib/parcels/report-compute';
import { buildPendingRecord } from '@/lib/parcels/report-record';
import { ownerInputOf, readRecordInputs } from '@/lib/report-projection/read-stored';

const REF = 'P-123';
const LOT_ID = 428050;
const SLOW = 120_000;
const STAMP_T1 = '2026-12-09T10:00:00.000Z';
let ROW: Json;
let RAW: Json;

/** What the scripted pool holds for the lot: the owner map as json_object_agg returns it (numbers as text), the lot-size entry and its source. */
interface World { owner: Record<string, unknown> | null; stamp: string | null; lotAreaSqm: number | null; entry: { value_sqm: number; entered_at: string } | null; citySource: string | null }
const NONE: World = { owner: null, stamp: null, lotAreaSqm: null, entry: null, citySource: null };
const HOUSE: World = { ...NONE, owner: { footprint_m2: '72.68', storeys: '2', basement: 'unfinished', empty_lot: 'no' }, stamp: STAMP_T1 };

const seedConfig = (): Json => {
  const lv = readJson('scripts/seeds/logic_variables.json');
  const out: Json = {};
  for (const d of readJson('scripts/compute-maxbld-scenarios.descriptor.json').config.logic_variables as Json[]) out[d.name] = lv[d.name].default;
  return out;
};
const parcelRow = (row: Json): Json => ({
  id: row.id, parcel_id: REF, zoning_zn_string: 'R', address: '1 Test St', lot_size_sqm: String(row.parcel.lot_size_sqm), is_corner_lot: row.parcel.is_corner_lot === true,
  is_heritage_designated: null, is_in_ravine_protection_area: null,
});
const use = (w: World): void => {
  poolQuery.mockImplementation(async (text: string) => {
    if (/^(BEGIN|COMMIT|ROLLBACK)$/.test(text)) return { rows: [] };
    if (/AS read_at/.test(text)) return { rows: [{ read_at: '2026-12-09T12:00:00.000Z', input_stamp: w.stamp, lot_area_sqm: w.lotAreaSqm === null ? null : String(w.lotAreaSqm), owner_input: w.owner }] };
    if (/LEFT JOIN parcel_user_inputs u/.test(text)) {
      return { rows: [{ parcel_pk: ROW.id, city_sqm: String(ROW.parcel.lot_size_sqm), city_source: w.citySource, entry_id: w.entry ? '1' : null, value_sqm: w.entry ? String(w.entry.value_sqm) : null, entered_at: w.entry?.entered_at ?? null }] };
    }
    if (/FROM parcels WHERE parcel_id/.test(text)) return { rows: [parcelRow(ROW)] };
    if (/FROM bylaw_resolution_units/.test(text)) return { rows: RAW.bylaw_resolution_units };
    if (/FROM bylaw_resolution_texts/.test(text)) return { rows: RAW.bylaw_resolution_texts };
    if (/WITH page AS/.test(text)) return { rows: [ROW] };
    if (/FROM bylaw_resolution_lot_stamps/.test(text)) return { rows: [{ lot_gate: ROW.lot.lot_gate, table_version: ROW.lot.table_version, evaluator_version: ROW.lot.evaluator_version }] };
    // the neighbours read (its own client): no settings stored, so the family options read Not yet available
    if (/AS centroid_lat/.test(text)) return { rows: [{ today: '2026-12-09', centroid_lat: null, centroid_lng: null, settings: [] }] };
    if (/FROM logic_variables WHERE variable_key = \$1/.test(text)) return { rows: [{ variable_value: '5000' }] };
    if (/set_config\('lock_timeout'/.test(text)) return { rows: [{}] };
    if (/JOIN coa_applications/.test(text)) return { rows: [] };
    throw new Error(`unexpected pool query: ${text}`);
  });
};
/** The one batch row the core was handed in the last compute. */
const handed = (): Json => {
  const last = h.core.calls[h.core.calls.length - 1] as Json[] | undefined;
  expect(last).toHaveLength(1);
  return (last as Json[])[0] as Json;
};
/** The six Part R pairs of SCENARIO_COST_LINES, read from the module (never copied). */
const partR = (): Array<[string, string]> => {
  const pc = rq(path.join(ROOT, 'scripts/lib/parcel-cost.js')) as { SCENARIO_COST_LINES: Array<{ buildingType: string; fieldId: string }> };
  return pc.SCENARIO_COST_LINES.filter((l) => l.buildingType.startsWith('renovation_')).map((l) => [l.buildingType, l.fieldId] as [string, string]);
};

beforeAll(() => {
  const g = goldenBatch();
  RAW = g.raw;
  ROW = g.rows.find((r) => r.id === LOT_ID) as Json;
  h.cfg.values = seedConfig();
}, SLOW);

beforeEach(() => {
  poolQuery.mockReset();
  h.core.calls.length = 0;
  h.core.census = 0;
  h.core.flagsMissing = 0;
  h.core.dropMatched = false;
  h.core.last = null;
  h.live.on = true;
  h.verified.on = false;
});

describe('O1 to O4 what the one-lot compute hands the core', () => {
  it('O1 no entry: no owner_input and no entered area; the City area stands', async () => {
    use(NONE);
    const c = await computeLot(REF);
    expect(c).not.toBeNull();
    const row = handed();
    expect(row.owner_input ?? null).toBeNull();
    expect(row.entered_lot_area_m2 ?? null).toBeNull();
    expect(row.parcel.lot_size_sqm).toBe(ROW.parcel.lot_size_sqm);
    expect(c?.inputs).toMatchObject({ input_stamp: null, owner_input: null, lot_area_sqm: null });
  }, SLOW);
  it('O2 a user lot-size entry sets entered_lot_area_m2 (user over City); no owner_input', async () => {
    use({ ...NONE, entry: { value_sqm: 400, entered_at: STAMP_T1 }, stamp: STAMP_T1, lotAreaSqm: 400 });
    await computeLot(REF);
    const row = handed();
    expect(row.entered_lot_area_m2).toBe(400);
    expect(row.owner_input ?? null).toBeNull();
    expect(row.parcel.lot_size_sqm).toBe(ROW.parcel.lot_size_sqm); // the batch row's City value is not overwritten; the core reads the request field
  }, SLOW);
  it('O2 a verified source forwards nothing (the City value is the verified value)', async () => {
    h.verified.on = true;
    use({ ...NONE, entry: { value_sqm: 400, entered_at: STAMP_T1 }, stamp: STAMP_T1, lotAreaSqm: 400 });
    await computeLot(REF);
    expect(handed().entered_lot_area_m2 ?? null).toBeNull();
  }, SLOW);
  it('O3 house entries reach the core as the typed owner_input object (numbers parsed, words kept, empty_lot a boolean)', async () => {
    use(HOUSE);
    const c = await computeLot(REF);
    expect(handed().owner_input).toEqual(makeOwnerInput());
    expect(c?.inputs.owner_input).toEqual(makeOwnerInput());
    expect(c?.inputs.input_stamp).toBe(STAMP_T1);
  }, SLOW);
  it('O3 the lawfully-existing answer is carried as its word', async () => {
    use({ ...HOUSE, owner: { ...HOUSE.owner, lawfully_existing_status: 'no' } });
    await computeLot(REF);
    expect(handed().owner_input).toEqual(makeOwnerInput({ lawfully_existing_status: 'no' }));
  }, SLOW);
  it('O4 switch off: null and nothing is read', async () => {
    h.live.on = false;
    use(HOUSE);
    expect(await computeLot(REF)).toBeNull();
    expect(poolQuery).not.toHaveBeenCalled();
    expect(h.core.calls).toHaveLength(0);
  });
});

describe('O5 the real core on the planted lot', () => {
  it('with a house entry the rows hold the six Part R area-row pairs; without one, 443 rows and none of them', async () => {
    const pairs = partR();
    expect(pairs).toHaveLength(6);
    use(NONE);
    const bare = await computeLot(REF);
    expect(bare?.rows).toHaveLength(443);
    const has = (rows: Array<{ building_type: string; field_id: string }>, [bt, f]: [string, string]): boolean => rows.some((r) => r.building_type === bt && r.field_id === f);
    for (const p of pairs) expect(has(bare?.rows ?? [], p), p.join('/')).toBe(false);
    use(HOUSE);
    const planted = await computeLot(REF);
    for (const p of pairs) expect(has(planted?.rows ?? [], p), p.join('/')).toBe(true);
  }, SLOW);
});

describe('O6 and O7 fail closed', () => {
  it('O6 an unknown owner key throws a message naming the key and no row content; the throw propagates', async () => {
    use({ ...HOUSE, owner: { ...HOUSE.owner, wall_distance_m: '3.21' } });
    const err = await computeLot(REF).then(() => null, (e: unknown) => e as Error);
    expect(err).toBeInstanceOf(Error);
    expect(err?.message).toContain('wall_distance_m');
    expect(err?.message).not.toContain('3.21');
    expect(err?.message).not.toContain('72.68');
    expect(h.core.calls).toHaveLength(0);
  }, SLOW);
  it('O7 with owner_input set, a renovation number with no trace (a nonzero census count) makes computeLot throw', async () => {
    h.core.census = 1;
    use(HOUSE);
    await expect(computeLot(REF)).rejects.toThrow(/numbers_without_trace/);
  }, SLOW);
  it('O7 a planted flags_missing does not refuse a lot with owner_input (WARN in the descriptor; not in the close)', async () => {
    h.core.flagsMissing = 2;
    use(HOUSE);
    await expect(computeLot(REF)).resolves.not.toBeNull();
  }, SLOW);
  it('O7 a lot with no entry is unchanged by the census close (the batch census is the step\'s own)', async () => {
    h.core.census = 1;
    use(NONE);
    await expect(computeLot(REF)).resolves.not.toBeNull();
  }, SLOW);
});

describe('O8 the record of a house entry', () => {
  it('the planted lot\'s record rows differ from the unplanted run only by the input_stamp column', async () => {
    use(NONE);
    const bare = await computeLot(REF);
    use(HOUSE);
    const planted = await computeLot(REF);
    const a = buildPendingRecord(bare!);
    const b = buildPendingRecord(planted!);
    expect(a).not.toBeNull();
    expect(b?.options.map((o) => o.input_stamp)).toEqual(b?.options.map(() => STAMP_T1));
    const strip = (o: Json): Json => { const { input_stamp: _s, ...rest } = o; return rest; };
    // task-138 (MF-141 C2, dated 2026-12-20; plan section 5 row 39, acceptance 20; route ruling Sonnet-Route-138-C2): the record holds eight types now, and a
    // lot with a house entry records the five renovation types a lot with no entry cannot (renovation.js:17, ST-4). The three shared types still differ only by
    // input_stamp. Prior pin: expect(b?.options.map(strip)).toEqual(a?.options.map(strip)) over three rows each.
    const aKeys = a!.options.map((o) => o.option_key);
    expect(aKeys).toHaveLength(3);
    expect(b!.options.filter((o) => aKeys.includes(o.option_key)).map(strip)).toEqual(a!.options.map(strip));
    expect(b!.options.filter((o) => !aKeys.includes(o.option_key)).map((o) => o.option_key).sort()).toEqual(
      ['renovation_addition', 'renovation_basement_finish', 'renovation_basement_underpinned', 'renovation_expand', 'renovation_interior']);
    // twin: a changed value in one shared row is seen
    const tw = b!.options.filter((o) => aKeys.includes(o.option_key)).map(strip); (tw[0] as Json).catalogue_sha = 'planted';
    expect(tw).not.toEqual(a!.options.map(strip));
  }, SLOW);
});

describe('O7 drift and O9 the read fail closed (task-97 review round 1: p4#1, p4#2, p4#3; grounder Sonnet-Rule-O97)', () => {
  it('O7 drift: with owner_input set, a core output with no census counts makes computeLot throw (no silent zero)', async () => {
    h.core.dropMatched = true;
    use(HOUSE);
    await expect(computeLot(REF)).rejects.toThrow(/no census counts/);
  }, SLOW);
  it('O7 drift: the real core output carries the four census close counts', async () => {
    use(HOUSE);
    await computeLot(REF);
    const matched = (h.core.last?.matched ?? {}) as Record<string, unknown>;
    for (const k of ['numbers_without_trace', 'closure_violations', 'status_outside_closed_set', 'not_buildable_with_value']) expect([k, typeof matched[k]]).toEqual([k, 'number']);
  }, SLOW);
  it('O9 a basement word outside none, unfinished, finished throws naming the key and not the word', () => {
    const err = (() => { try { ownerInputOf({ basement: 'cellar' }); return null; } catch (e) { return e as Error; } })();
    expect(err).toBeInstanceOf(Error);
    expect(err?.message).toContain('basement');
    expect(err?.message).not.toContain('cellar');
  });
  it('O9 a lawfully-existing word outside yes, no throws naming the key and not the word', () => {
    const err = (() => { try { ownerInputOf({ lawfully_existing_status: 'maybe' }); return null; } catch (e) { return e as Error; } })();
    expect(err).toBeInstanceOf(Error);
    expect(err?.message).toContain('lawfully_existing_status');
    expect(err?.message).not.toContain('maybe');
  });
  it('O9 the valid words still map', () => {
    expect(ownerInputOf({ basement: 'finished', lawfully_existing_status: 'no' })).toEqual({ basement: 'finished', lawfully_existing_status: 'no' });
  });
  it('O9 a non-finite active lot area throws at the record input read', async () => {
    const db = { query: async () => ({ rows: [{ read_at: STAMP_T1, input_stamp: null, lot_area_sqm: 'not-a-number', owner_input: null }] }) };
    await expect(readRecordInputs(db as never, LOT_ID)).rejects.toThrow(/lot area/);
  });
});
