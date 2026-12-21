// SPEC LINK: docs/specs/03-mobile/100_mobile_parcel_cost_tool.md §3.2 (the nullable `page`); docs/specs/02-web-admin/126_maxbld_surface_standard.md §11a.7,
//            §11b.2 dated note 2026-11-11 (never a second resolver); docs/specs/01-pipeline/69a_mcbylaw_register.md M-384 (Layer 3 is the step's own pure core);
//            backlog/docs/doc-16 (McStorage policy v2: computed on first open, a stale record is never served).
//
// LOAD.1 (task-266) · the one-lot compute at the lookup pick: `computeCustomerPageResponse` in src/lib/parcels/report-compute.ts. Red first (Spec 08
// 08_agents.md:490, RR-0225), written from docs/reports/lanes/2026-11-19/BL-LOAD1/PLAN.md section 4 (C1 to C9). No database: the pool is a scripted fake.
// The gate is the EXISTING web live switch only (decision D-1 / task-348 is not ruled): no session gate, no admin condition, no new switch.
//   C1 gate       switch off: null, no query, the core and the config reader never imported
//   C2 parity     the computed page equals the page W projects from the same rows stored
//   C3 null paths no parcel, no Layer 2 stamp, zero batch rows, a batch row for another id, no parcels row in the batch: null, never a throw
//   C4 errors     a core error or a thrown query propagates (never a half page, never a miss)
//   C5 gated      a gated lot is the deliberate all-not-evaluated page
//   C6 fence      static and lazy imports allow-listed; no write verb; no meter, entitlement, auth or admin module
//   C7 one core   the entry calls the step's own exports; no formula of the core is written in the entry
//   C8 types      the rows of the page's own building types are equal when the compute is cut to those types (measurement pinned; the entry runs all types)
//   C9 current    a computed ungated lot has freshness verdict `current` and a non-null page
// ST.P1 (task-265, plan R4): the entry is computeLot (it exposes its rows and stamp once, with the page); `computeCustomerPageResponse` below is its
// page alone. C2 parity now compares the computed page with W over the RECORD those same rows make (buildPendingRecord, read back through the real
// record read with the real settings sha over the same config); the C6 importer pin moves to the record writer; "contains no write verb" stays true.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { describe, it, expect, beforeAll, beforeEach, vi } from 'vitest';
import { goldenBatch } from './steps/compute_maxbld_scenarios/golden25-harness';

type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- untyped CommonJS module surface
const ROOT = path.resolve(__dirname, '..', '..');
const read = (p: string): string => fs.readFileSync(path.join(ROOT, p), 'utf8');
const readJson = (p: string): Json => JSON.parse(read(p));
const rq = createRequire(path.join(ROOT, 'package.json'));
const CORE_REL = 'scripts/lib/compute/compute-maxbld-scenarios.js';
const DESCRIPTOR_REL = 'scripts/compute-maxbld-scenarios.descriptor.json';

const h = vi.hoisted(() => ({ live: { on: false }, loaded: { core: 0, config: 0 }, cfg: { values: {} as Record<string, unknown>, calls: 0 } }));
vi.mock('@/lib/surfaces/maxbld-web', async (orig) => ({
  ...(await orig<typeof import('@/lib/surfaces/maxbld-web')>()),
  // Dated 2026-12-21 (task-556, MF-144; RR-1259 item 3 read as the switch split, the route grounder ruling of 2026-12-21): the report data read has its own switch; prior getter: MAXBLD_WEB_LIVE.
  get MAXBLD_REPORT_DATA_LIVE(): boolean { return h.live.on; },
}));
const poolQuery = vi.fn();
// task-506 (MF-110 stage 2), dated 2026-12-04, prior mock: the pool with query only. The neighbours read takes its own client of the pool (connect).
vi.mock('@/lib/db/client', () => ({ pool: { query: (...a: unknown[]) => poolQuery(...a), connect: async () => ({ query: (...a: unknown[]) => poolQuery(...a), release: () => undefined }) } }));
vi.mock('@/lib/logger', () => ({ logInfo: vi.fn(), logWarn: vi.fn(), logError: vi.fn() }));
// task-556 (MF-144, dated 2026-12-21; PLAN-556-v5 section 5 TC2): the house-details switch bound lifted in this test's copy of the seed only.
const seedLift = vi.hoisted(() => ({ enabledMax: 0 }));
vi.mock('../../scripts/seeds/logic_variables.json', async (orig) => {
  const real = ((await orig()) as { default: Record<string, Record<string, unknown>> }).default;
  return { default: new Proxy(real, { get: (t, k: string) => (k === 'house_details_entry_enabled' ? { ...t[k], max: seedLift.enabledMax } : t[k]) }) };
});
vi.mock('../../scripts/lib/step/config.js', () => {
  h.loaded.config += 1;
  return { resolveConfig: async () => { h.cfg.calls += 1; return { values: h.cfg.values }; } };
});
vi.mock('../../scripts/lib/compute/compute-maxbld-scenarios.js', async () => {
  const { createRequire: cr } = await import('node:module');
  const m = cr(`${process.cwd()}/package.json`)(`${process.cwd()}/scripts/lib/compute/compute-maxbld-scenarios.js`) as Record<string, unknown>;
  h.loaded.core += 1;
  return { ...m, default: m };
});

import { computeLot } from '@/lib/parcels/report-compute';
import { readCustomerRecord, pageForVerdict } from '@/lib/parcels/report-page';
import { buildPendingRecord, type PendingOption } from '@/lib/parcels/report-record';
import { projectStoredPage, pageOptions, type BylawResultRow, type StoredRow } from '@/lib/report-projection/project';
import { CURRENT_SEED_SHAS } from '@/lib/report-projection/seed-shas';
import { makeNeighbourRow, makeNeighbourSettingRows, neighboursPoolAnswer, type NeighboursWorld } from './factories';

const REF = 'P-123';
/** The entry's page alone (the LOAD.1 shape the cases below were written for). */
const computeCustomerPageResponse = async (ref: string): Promise<Json | null> => (await computeLot(ref))?.response ?? null;
// a golden lot whose full compute is cheap (about 4 s; lot 119522 is cheaper but its sizes are not evaluated; the other golden lots take 7 to 16 s each, measured by the lane scan)
const LOT_ID = 428050;
const SLOW = 120_000;

let CORE: Json;
let ROW: Json;
let RAW: Json;
let CONFIG: Json;
let CORE_ROWS: Json[];

const seedConfig = (): Json => {
  const lv = readJson('scripts/seeds/logic_variables.json');
  const out: Json = {};
  for (const d of readJson(DESCRIPTOR_REL).config.logic_variables as Json[]) out[d.name] = lv[d.name].default;
  return out;
};
/** A stored row as W reads it (pg): numeric as a string, the jsonb switches parsed. */
const asStored = (r: Json): Json => ({
  building_type: r.building_type, field_id: r.field_id, increment: r.increment === null || r.increment === undefined ? null : String(r.increment), status: r.status,
  value: r.value === null || r.value === undefined ? null : String(r.value), unit: r.unit, reason: r.reason, flags: r.flags, content_sha: r.content_sha,
  catalogue_sha: r.catalogue_sha, switchboard_sha: r.switchboard_sha, settings_sha: r.settings_sha, layer2_table_version: r.layer2_table_version,
  switches: typeof r.switches === 'string' ? JSON.parse(r.switches) : r.switches,
});
const parcelRow = (row: Json): Json => ({
  id: row.id, parcel_id: REF, zoning_zn_string: 'R', address: '1 Test St', lot_size_sqm: String(row.parcel.lot_size_sqm), is_corner_lot: row.parcel.is_corner_lot === true,
  is_heritage_designated: null, is_in_ravine_protection_area: null,
});
// task-506 (MF-110 stage 2): + neighbours, what the lot's neighbours read sees (default: none stored, so the family options read Not yet available).
// task-520 (MF-125 C1), dated 2026-12-11: + bylaws, the lot's stored by-law result rows the scripted by-law read answers (none when absent).
// task-556 (MF-144, dated 2026-12-21): + house, the six house-details settings rows the house read sees ('throws' for a failed read; default none: off).
interface Scenario { parcel?: Json | null; batch: Json[]; batchError?: Error; neighbours?: NeighboursWorld; bylaws?: BylawResultRow[]; house?: Json[] | 'throws' }
const batchCalls: Array<{ text: string; binds: unknown[] }> = [];
/** The scripted pool: the parcels read, the two lookup tables, the batch statement, and W's own stamp, input-stamp and record reads (record = the core's rows, stored). */
const script = (s: Scenario, stored: PendingOption[] | null = null) => async (text: string, binds?: unknown[]) => {
  // task-506 (MF-110 stage 2), dated 2026-12-04: the neighbours read on both sides of the C2 parity check; prior script: without this line.
  const nb = neighboursPoolAnswer(text, binds, s.neighbours);
  if (nb) return nb;
  // task-520 (MF-125 C1), dated 2026-12-11: the by-law results read on both sides of the parity check (the computed page and W). Prior script: without this line.
  // Matched on its own text (NULL::text AS option), not on the view name: the compute batch statement (WITH page AS) reads the same view.
  if (/NULL::text AS option/.test(text)) return { rows: s.bylaws ?? [] };
  // task-556 (MF-144, dated 2026-12-21): the house-details settings read (one ANY read on logic_variables); prior script: without this line.
  if (/FROM logic_variables WHERE variable_key = ANY/.test(text)) {
    if (s.house === 'throws') throw new Error('settings down');
    return { rows: s.house ?? [] };
  }
  if (/AS read_at/.test(text)) return { rows: [{ read_at: '2026-11-29T12:00:00.000Z', input_stamp: null }] };
  // task-97 (MB-42), dated 2026-12-09: computeLot also reads the lot-size read (readLotSizeRead, one statement); no entry here, so the City area stands.
  // Prior script: without this line.
  if (/LEFT JOIN parcel_user_inputs u/.test(text)) return { rows: [{ parcel_pk: ROW.id, city_sqm: String(ROW.parcel.lot_size_sqm), city_source: null, entry_id: null, value_sqm: null, entered_at: null }] };
  if (/FROM parcel_report_records WHERE parcel_pk/.test(text)) return { rows: stored ?? [] };
  if (/FROM parcels WHERE parcel_id/.test(text)) return { rows: s.parcel === null ? [] : [s.parcel ?? parcelRow(ROW)] };
  if (/FROM bylaw_resolution_units/.test(text)) return { rows: RAW.bylaw_resolution_units };
  if (/FROM bylaw_resolution_texts/.test(text)) return { rows: RAW.bylaw_resolution_texts };
  if (/WITH page AS/.test(text)) {
    batchCalls.push({ text, binds: binds ?? [] });
    if (s.batchError) throw s.batchError;
    return { rows: s.batch };
  }
  if (/FROM bylaw_resolution_lot_stamps/.test(text)) return { rows: [{ lot_gate: ROW.lot.lot_gate, table_version: ROW.lot.table_version, evaluator_version: ROW.lot.evaluator_version }] };
  throw new Error(`unexpected pool query: ${text}`);
};
const use = (s: Scenario, stored: PendingOption[] | null = null): void => { poolQuery.mockImplementation(script(s, stored)); };

beforeAll(() => {
  CORE = rq(path.join(ROOT, CORE_REL)) as Json;
  const g = goldenBatch();
  RAW = g.raw;
  ROW = g.rows.find((r) => r.id === LOT_ID) as Json;
  CONFIG = seedConfig();
  h.cfg.values = CONFIG;
  CORE_ROWS = CORE.materializeRows([ROW], { config: CONFIG, lookups: RAW }).rows.e1 as Json[];
}, SLOW);

beforeEach(() => {
  poolQuery.mockReset();
  batchCalls.length = 0;
  h.live.on = true;
  h.cfg.calls = 0;
  seedLift.enabledMax = 0;
});

// task-556 (MF-144, PLAN-556-v5 sections 3.3 and 5 TC2): computeLot reads the house settings once, as the customer read does; a thrown read is logged and
// read as closed (no form), and the computed page is still served.
describe('TC2 task-556 the house read on the computed path', () => {
  const ON: Json[] = [
    ['house_details_entry_enabled', '1'], ['house_details_footprint_min_sqft', '100'], ['house_details_footprint_max_sqft', '9999'],
    ['house_details_storeys_max', '4'], ['house_details_entries_per_day', '5'], ['house_details_footprint_lot_ratio_max', '3'],
  ].map(([variable_key, variable_value]) => ({ variable_key, variable_value }));
  it('the switch on and nothing stored: house_details_open and the house value', async () => {
    seedLift.enabledMax = 1;
    use({ batch: [ROW], house: ON });
    const r = (await computeLot(REF))?.response as Json;
    expect(r.flags).toMatchObject({ house_details_open: true, house_details_entered: false });
    expect((r.house as Json).start).toBe(3);
  }, SLOW);
  it('a thrown settings read: logged, both flags false, no house key, the page served', async () => {
    const { logError } = await import('@/lib/logger');
    use({ batch: [ROW], house: 'throws' });
    const r = (await computeLot(REF))?.response as Json;
    expect(r).not.toBeNull();
    expect(r.flags).toMatchObject({ house_details_open: false, house_details_entered: false });
    expect(Object.keys(r)).not.toContain('house');
    expect(vi.mocked(logError).mock.calls.some((c) => c[0] === 'report-house-details')).toBe(true);
  }, SLOW);
});

describe('C1 the gate: the existing web live switch only', () => {
  it('switch off: null, no query of any kind, and neither the core nor the config reader is imported', async () => {
    h.live.on = false;
    const coreBefore = h.loaded.core;
    const configBefore = h.loaded.config;
    use({ batch: [ROW] });
    expect(await computeCustomerPageResponse(REF)).toBeNull();
    expect(poolQuery).not.toHaveBeenCalled();
    expect(h.cfg.calls).toBe(0);
    expect(h.loaded.core).toBe(coreBefore);
    expect(h.loaded.config).toBe(configBefore);
  });
  // Dated 2026-12-21 (task-556, MF-144; RR-1259 item 3 read as the switch split, the route grounder ruling of 2026-12-21); prior title: the gate is the first statement of the entry and is the web live switch alone (source order: no session, admin or second switch).
  it('the gate is the first statement of the entry and is the report-data switch alone (source order: no session, admin or second switch)', () => {
    const src = read('src/lib/parcels/report-compute.ts');
    const body = src.slice(src.indexOf('export async function computeLot'));
    expect(body).toMatch(/\{\s*\n\s*if \(!MAXBLD_REPORT_DATA_LIVE\) return null;/);
    expect(src).not.toMatch(/sessionGate|isProfileAdmin|is_admin|getCurrentUserContext|tester/i);
    // task-556 (dated 2026-12-21): prior list ['MAXBLD_WEB_LIVE', 'MAXBLD_WEB_LIVE'] (the import and the guard; the header names no constant).
    expect([...src.matchAll(/MAXBLD_[A-Z_]+/g)].map((m) => m[0])).toEqual(['MAXBLD_REPORT_DATA_LIVE', 'MAXBLD_REPORT_DATA_LIVE']);
  });
  it('the entry imports the core and the config reader lazily, after the gate (source order)', () => {
    const src = read('src/lib/parcels/report-compute.ts');
    expect(src).not.toMatch(/^import [^\n]*scripts\//m);
    expect(src.indexOf('await import(')).toBeGreaterThan(src.indexOf('if (!MAXBLD_REPORT_DATA_LIVE) return null;')); // task-556: prior MAXBLD_WEB_LIVE
  });
});

describe('C2 parity: the computed page is the page W projects from the same rows', () => {
  it('equals W over the record the same rows make (stored, read back with the real settings sha), is not an empty page, and bound the batch to this one lot', async () => {
    use({ batch: [ROW] });
    const lot = await computeLot(REF);
    expect(lot).not.toBeNull();
    const pending = buildPendingRecord(lot as NonNullable<typeof lot>);
    expect(pending?.options.map((o) => o.option_key)).toEqual(['detached_house', 'detached_houseplex', 'house_with_secondary_suite']); // task-484: Option 4 joins the drawn types
    use({ batch: [ROW] }, pending?.options ?? []);
    const stored = await readCustomerRecord(REF);
    expect(stored?.lineage.freshness.verdict).toBe('current');
    const w = pageForVerdict(stored as NonNullable<typeof stored>);
    expect(w).not.toBeNull();
    const computed = lot?.response ?? null;
    expect(computed).toEqual(w);
    expect((computed as { not_evaluated: string[] }).not_evaluated).not.toContain('o1');
    expect(Object.keys((computed as { values: Json }).values).some((k) => k.startsWith('o1.size'))).toBe(true);
    const b = batchCalls[0] as { text: string; binds: unknown[] };
    expect(b.binds).toEqual([LOT_ID - 1, 1]);
    expect(b.text).toContain(`unnest((ARRAY[${LOT_ID}]::int[]))`);
  }, SLOW);
  it('reads the lookup tables and the lot facts, writes nothing, and reads config and lookups per request (no process cache)', async () => {
    use({ batch: [] });
    await computeCustomerPageResponse(REF);
    await computeCustomerPageResponse(REF);
    expect(h.cfg.calls).toBe(2);
    const texts = (poolQuery.mock.calls as Array<[string]>).map(([t]) => t);
    expect(texts.filter((t) => /\b(INSERT|UPDATE|DELETE|TRUNCATE)\s/.test(t))).toEqual([]);
    expect(texts.filter((t) => /FROM bylaw_resolution_texts/.test(t))).toHaveLength(2);
  }, SLOW);
  it('the two lookup statements are the ones the step descriptor declares as role lookup (a drift here fails)', () => {
    const lookups = (readJson(DESCRIPTOR_REL).inputs.reads.tables as Json[]).filter((t) => t.role === 'lookup').map((t) => `${t.table}:${(t.columns as string[]).join(',')}`).sort();
    const src = read('src/lib/parcels/report-compute.ts');
    const stmts = [...src.matchAll(/SELECT ([a-z_, ]+) FROM (bylaw_resolution_[a-z]+)'/g)].map((m) => `${m[2]}:${(m[1] as string).replace(/\s/g, '')}`).sort();
    expect(stmts).toEqual(lookups);
  });
});

describe('C2n task-506 (MF-110 stage 2): the computed path carries the neighbours answer, equal to the stored read', () => {
  it('a planted read (3 approved, 1 refused within 400 m): the computed page sends the answer and the read flags, and W over the same record sends the same', async () => {
    const neighbours: NeighboursWorld = { settings: makeNeighbourSettingRows(), centroid: { lat: 43.7, lng: -79.4 }, today: '2026-12-04',
      rows: [...['A1', 'A2', 'A3'].map((a) => makeNeighbourRow({ application_number: a })), makeNeighbourRow({ application_number: 'R1', decision: 'Refused' })] };
    use({ batch: [ROW], neighbours });
    const lot = await computeLot(REF);
    const computed = lot?.response as { values: Json; flags: Record<string, boolean> };
    expect(computed.values['o1.nbr.answer']).toBe('At least 3 nearby applications to build bigger were approved within 1,312.3 ft (400.00 m), some with conditions. 1 were refused.');
    expect([computed.flags.nbr_read_o1, computed.flags.nbr_unread_o1]).toEqual([true, false]);
    const pending = buildPendingRecord(lot as NonNullable<typeof lot>);
    use({ batch: [ROW], neighbours }, pending?.options ?? []);
    const stored = await readCustomerRecord(REF);
    expect(pageForVerdict(stored as NonNullable<typeof stored>)).toEqual(computed);
  }, SLOW);
});

// task-520 (MF-125 C1; grounder Sonnet-Files-G520 ask 2: a reader the plan missed): the computed first-open page reads the lot's stored by-law results as the
// stored read does, so Sides shows on Options 1 and 2 and equals what W sends over the same record. The list half of this parity lands in C2.
describe('C2b task-520 (MF-125): the computed path carries Sides from the by-law results, equal to the stored read', () => {
  it('a planted side yard of 0.9 m for detached_house: the computed page sends 3.0 ft (0.90 m) on o1 and o2 where shown, and W over the same record sends the same', async () => {
    const bylaws: BylawResultRow[] = [{ class: 'detached_house', structure: 'principal', target: 'side_setback_m', option: null, status: 'applies', value_kind: 'number', value: 0.9, evidence_ref: '10.10.40.70(3)', lot_gate: null }];
    use({ batch: [ROW], bylaws });
    const lot = await computeLot(REF);
    const computed = lot?.response as { values: Json; not_evaluated: string[]; hidden: string[] };
    const shown = ['o1', 'o2'].filter((o) => !computed.not_evaluated.includes(o) && !computed.hidden.includes(o));
    expect(shown.length).toBeGreaterThan(0);
    for (const o of shown) expect(computed.values[`${o}.above.sides`], o).toBe('3.0 ft (0.90 m)');
    const pending = buildPendingRecord(lot as NonNullable<typeof lot>);
    use({ batch: [ROW], bylaws }, pending?.options ?? []);
    const stored = await readCustomerRecord(REF);
    expect(pageForVerdict(stored as NonNullable<typeof stored>)).toEqual(computed);
  }, SLOW);
});

// task-520 (MF-125 C2): the list half of the C2b parity: the computed first-open page sends the By-laws that apply rows of Options 1 and 2 from the same
// stored by-law rows, and W over the same record sends the same.
describe('C2c task-520 (MF-125 C2): the computed path carries the By-laws that apply list, equal to the stored read', () => {
  it('planted by-law rows: the computed page sends the rows of o1 and o2 (the side yard among them) and W sends the same page', async () => {
    const bylaws: BylawResultRow[] = [
      { class: 'detached_house', structure: 'principal', target: 'side_setback_m', option: null, status: 'applies', value_kind: 'number', value: 0.9, evidence_ref: '10.10.40.70(3)', lot_gate: null },
      { class: 'detached_house', structure: 'principal', target: 'height_m', option: 'pitched', status: 'applies', value_kind: 'number', value: 11, evidence_ref: '10.10.40.10(1)(A)', lot_gate: null },
    ];
    use({ batch: [ROW], bylaws });
    const lot = await computeLot(REF);
    const computed = lot?.response as { bylaws?: Record<string, Array<{ label: string; value: string }>> };
    expect(Object.keys(computed.bylaws ?? {})).toEqual(['o1', 'o2']);
    expect(computed.bylaws?.o1?.find((r) => r.label === 'Side yards')?.value).toBe('3.0 ft (0.90 m) each');
    const pending = buildPendingRecord(lot as NonNullable<typeof lot>);
    use({ batch: [ROW], bylaws }, pending?.options ?? []);
    const stored = await readCustomerRecord(REF);
    expect(pageForVerdict(stored as NonNullable<typeof stored>)).toEqual(computed);
  }, SLOW);
});

describe('C3 a lot the engine cannot compute is a null, never a throw', () => {
  // the scenarios are built inside the test (ROW exists only after beforeAll), so the stamp and parcels guards are really reached
  it.each([
    ['no parcels row', (): Scenario => ({ parcel: null, batch: [] })],
    ['zero batch rows', (): Scenario => ({ batch: [] })],
    ['a batch row with no Layer 2 stamp', (): Scenario => ({ batch: [{ ...ROW, lot: null }] })],
    ['a batch row with no parcels row', (): Scenario => ({ batch: [{ ...ROW, parcel: null }] })],
  ])('%s', async (_n, build) => {
    use(build());
    expect(await computeCustomerPageResponse(REF)).toBeNull();
  });
  it('C3b a batch row whose id is not the requested id is a null', async () => {
    use({ batch: [{ ...ROW, id: LOT_ID + 1 }] });
    expect(await computeCustomerPageResponse(REF)).toBeNull();
  });
});

describe('C4 a failure propagates: the route turns it into its existing 500 with no page and no meter', () => {
  it('a thrown batch query rejects', async () => {
    use({ batch: [], batchError: new Error('db down') });
    await expect(computeCustomerPageResponse(REF)).rejects.toThrow('db down');
  });
  it('a core error (a catalogue setting with no config value) rejects, never a half page or a miss', async () => {
    const { fya_porch_allowance_m: _gone, ...short } = CONFIG; // eslint-disable-line @typescript-eslint/no-unused-vars
    h.cfg.values = short;
    use({ batch: [ROW] });
    try {
      await expect(computeCustomerPageResponse(REF)).rejects.toThrow(/fya_porch_allowance_m/);
    } finally { h.cfg.values = CONFIG; }
  });
  it('the entry has no catch and no process cache (source)', () => {
    const src = read('src/lib/parcels/report-compute.ts');
    expect(src).not.toMatch(/\bcatch\b/);
    expect(src).not.toMatch(/^let |new Map\(|\bmemo\b|memoi[sz]/m);
  });
});

describe('C5 a gated lot is the deliberate all-not-evaluated page', () => {
  it('lot_gate set on a copy of the same batch row: every option not evaluated, no option number', async () => {
    use({ batch: [{ ...ROW, lot: { ...ROW.lot, lot_gate: 'under_min_area' } }] });
    const r = (await computeCustomerPageResponse(REF)) as { values: Json; not_evaluated: string[] };
    expect(r).not.toBeNull();
    expect(r.not_evaluated).toEqual(['o1', 'o2', 'o3', 'o4']); // task-484: + o4 (house_with_secondary_suite has no stored row here)
    // task-522 (MF-127 commit 1, dated 2026-12-07): the size-sheet lot rows (Heritage, Ravine, Corner) and the version line are lot facts, sent on a gated or
    // not-evaluated option too (no option number); prior filter: every option key but the reason.
    // task-138 (MF-141 C2, dated 2026-12-20; plan section 5 row 18): two-digit option ids (o10 to o13); prior regex /^o\d\./.
    expect(Object.keys(r.values).filter((k) => /^o\d+\./.test(k) && !k.endsWith('.panel.reason') && !/\.(row\.(heritage|ravine|corner)|size\.ver)$/.test(k))).toEqual([]);
  }, SLOW);
});

describe('C6 the fence: pool, projection, switch, the miss rule; lazy core and config; no meter, no auth, no write', () => {
  const src = (): string => read('src/lib/parcels/report-compute.ts');
  const BAD_IMPORT = /entitlement|usage|openReport|consumer-lookup|api\/parcels\/lookup(?!\/types)|parcel-tool|report-preview-live|@\/lib\/admin|@\/app\/admin|@\/app\/api\/admin|auth\//;
  const STATIC_OK = new Set(['@/lib/db/client', '@/lib/report-projection/project', '@/lib/report-projection/read-stored', '@/lib/report-projection/seed-shas', '@/lib/surfaces/maxbld-web', '@/lib/parcels/report-page', '@/lib/parcels/lot-size-entry']);
  it('static imports are the allow-list and none is a forbidden module', () => {
    const imports = [...src().matchAll(/from '([^']+)'/g)].map((m) => m[1] as string);
    expect(imports.length).toBeGreaterThan(3);
    for (const i of imports) { expect(STATIC_OK.has(i), i).toBe(true); expect(BAD_IMPORT.test(i), i).toBe(false); }
  });
  it('the lazy imports are the core, the step config reader and the descriptor only', () => {
    const lazy = [...src().matchAll(/import\(\s*'([^']+)'/g)].map((m) => (m[1] as string).replace(/^(\.\.\/)+/, ''));
    expect(lazy.sort()).toEqual([DESCRIPTOR_REL, CORE_REL, 'scripts/lib/step/config.js'].sort());
  });
  it('contains no write verb', () => { expect(src()).not.toMatch(/\b(INSERT|UPDATE|DELETE|TRUNCATE)\s/); });
  it('the only db import is the pool', () => { expect([...src().matchAll(/from '(@\/lib\/db\/[^']*)'/g)].map((m) => m[1])).toEqual(['@/lib/db/client']); });
  it('the fence is not vacuous: planted imports are caught', () => {
    expect(BAD_IMPORT.test('@/lib/entitlements')).toBe(true);
    expect(BAD_IMPORT.test('@/lib/auth/get-user-context')).toBe(true);
    expect(BAD_IMPORT.test('@/lib/admin/report-preview-live/stored-page')).toBe(true);
    expect(BAD_IMPORT.test('@/lib/db/client')).toBe(false);
  });
  // The real walk and filter, parameterised by the tree root so the plant runs the same code on a planted tree (Spec 128 section 4.4).
  const importersOf = (root: string): string[] => {
    const walk = (d: string): string[] => (fs.existsSync(path.join(root, d)) ? fs.readdirSync(path.join(root, d), { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? (e.name === 'node_modules' ? [] : walk(path.join(d, e.name))) : /\.(ts|tsx)$/.test(e.name) ? [path.join(d, e.name)] : [])) : []);
    return walk('src').filter((f) => !f.startsWith('src/tests/') && f !== 'src/lib/parcels/report-compute.ts' && /from '[^']*lib\/parcels\/report-compute'/.test(fs.readFileSync(path.join(root, f), 'utf8')));
  };
  const FLOW_ONLY = ['src/lib/parcels/report-record.ts'];
  it('the record writer is the only importer of the entry; the entry is imported by nothing else outside the tests', () => {
    expect(importersOf(ROOT)).toEqual(FLOW_ONLY); // ST.P1 (task-265): the record writer calls the entry (readOrComputeLot); the flow calls the writer. Prior: the flow file (STD.ROUTE, task-383)
  });
  it('RED plant: a planted second importer fails the lock; the control tree passes it (same walk and filter)', () => {
    const mk = (extra: boolean): string => {
      const tmp = fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()), 'std-route-'));
      const put = (rel: string, text: string): void => { fs.mkdirSync(path.dirname(path.join(tmp, rel)), { recursive: true }); fs.writeFileSync(path.join(tmp, rel), text); };
      put('src/lib/parcels/report-record.ts', "import { computeLot } from '@/lib/parcels/report-compute';\n");
      put('src/lib/parcels/report-compute.ts', "export const x = 1;\n");
      if (extra) put('src/app/api/parcels/other/route.ts', "import { computeLot } from '@/lib/parcels/report-compute';\n");
      return tmp;
    };
    const control = mk(false); const planted = mk(true);
    expect(importersOf(control)).toEqual(FLOW_ONLY);
    expect(importersOf(planted)).not.toEqual(FLOW_ONLY);
    fs.rmSync(control, { recursive: true, force: true }); fs.rmSync(planted, { recursive: true, force: true });
  });
});

describe('C7 one core: the entry calls the step\'s own exports and holds none of its formulas', () => {
  it('names materializeRows and buildSourceSql from the core and defines no formula of it', () => {
    const src = read('src/lib/parcels/report-compute.ts');
    expect(src).toMatch(/materializeRows/);
    expect(src).toMatch(/buildSourceSql/);
    expect(src).not.toMatch(/buildParcelRows|oneParcel|runRow|ringLots|catalogue\.js|switchboard\.json|building-types|gfa_|setback|\bFSI\b/i);
    expect(src).not.toMatch(/\bfunction (materializeRows|buildSourceSql)\b/);
  });
  it('the rows the page was built from are the core\'s own output for the same batch row (parity run above), and the core exports what the entry calls', () => {
    expect(typeof CORE.materializeRows).toBe('function');
    expect(typeof CORE.buildSourceSql).toBe('function');
    expect(CORE_ROWS.length).toBe(443); // MB-120 (task-188, RR-0696, RR-0697, named re-pin): +24 rows per parcel (5 x 3 principal + 3 x 3 garden-suite types); was 419 // MB-117 (task-130, RR-0708, named re-pin): +4 rows per parcel (the 4 suite rows x house_with_secondary_suite); was 415 // MB-116 (task-495, RR-0708, named re-pin): +30 rows per parcel (10 pitched rows x 3 principal types); was 385 // MB-115 (task-494, RR-0708, RR-0716, named re-pin): +51 rows per parcel (9 catalogue rows x 3 garden-suite types = 27, plus 8 split outputs x 3 types = 24); was 334 // task-486 E1 (MB-113, RR-0654 item 1, named re-pin): +3 fitted rows rear_yard_fit_m, wall_storeys_fit, main_wall_height_fit_m on the three principal types: +9 rows per parcel; was 325
  });
});

describe('C8 types filter: measured equality for the rows the page binds', () => {
  it('cutting the seed list to the page option types gives the same rows for those types (content_sha moves by design: it hashes the seed list)', () => {
    const shown = [...new Set(pageOptions().map((o) => o.building_type))];
    expect(shown.length).toBeGreaterThan(0);
    const BT = rq(path.join(ROOT, 'scripts/seeds/bylaw/building-types.json')) as Json;
    const keep = BT.rows as Json[];
    const strip = (r: Json): string => { const { content_sha: _c, ...rest } = r; return JSON.stringify(rest); }; // eslint-disable-line @typescript-eslint/no-unused-vars
    BT.rows = keep.filter((b) => shown.includes(b.id));
    let filtered: Json[];
    try { filtered = CORE.materializeRows([ROW], { config: seedConfig(), lookups: { ...RAW } }).rows.e1 as Json[]; } finally { BT.rows = keep; }
    const f = new Map(filtered.map((x) => [`${x.building_type}/${x.field_id}`, strip(x)]));
    const want = CORE_ROWS.filter((x) => shown.includes(x.building_type));
    expect(want.length).toBeGreaterThan(50);
    expect(want.filter((x) => f.get(`${x.building_type}/${x.field_id}`) !== strip(x)).map((x) => `${x.building_type}/${x.field_id}`)).toEqual([]);
  }, SLOW);
});

describe('C9 a computed ungated lot is current and served, not turned into a miss by not_stored', () => {
  it('the freshness verdict of the core\'s own rows against the current seed shas is current, and the miss rule serves the page', () => {
    const rows = CORE_ROWS.map(asStored) as unknown as StoredRow[];
    const stored = projectStoredPage({
      lot: { id: LOT_ID, parcel_id: REF, address: null, zoning: null, columns: { lot_size_sqm: '400', is_corner_lot: false, is_heritage_designated: null, is_in_ravine_protection_area: null } },
      stamp: { lot_gate: ROW.lot.lot_gate, table_version: ROW.lot.table_version, evaluator_version: ROW.lot.evaluator_version },
      rows,
      current: CURRENT_SEED_SHAS,
    });
    expect(ROW.lot.lot_gate).toBeNull();
    expect(stored.lineage.freshness).toMatchObject({ verdict: 'current', moved: [] });
    expect(pageForVerdict(stored)).not.toBeNull();
  });
});
