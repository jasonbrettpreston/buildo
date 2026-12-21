// SPEC LINK: backlog/docs/doc-16 - McStorage-policy-v2.md P2 (first open, track, owner input: one path), P3, P4 (a stale stamp is never served and is
//            recomputed), P6 (one record per (parcel, option); a recompute replaces the row; two equal writes change nothing), P7, P9;
//            docs/specs/00_engineering_standards.md (parameterised static SQL; Standard 2.1: a failure is logged with logError);
//            docs/specs/00-architecture/114_rls_policy_catalog.md section 2 (Class B: the server writes through the owner connection).
//
// ST.P1 (task-265, plan section 5 R1, the statement, transaction and error-path cases) · src/lib/parcels/report-record.ts: readOrComputeLot,
// writeLotRecord and ensureLotRecord over a scripted pool (no database), the live switch mocked on, the one-lot compute (computeLot) and the current
// settings sha mocked. Red first (Spec 08 08_agents.md:490): run against a stub of the module that exists and does nothing, so each case fails on its
// designed assertion (first open: one compute and one upsert per stored option; second open: zero compute), never on a missing file.
//   F  first open (no record): one compute, one transaction, one upsert per stored option; the write is ordered lock then upserts, in key order
//   S  second open: the current record is served, zero compute
//   T  stale: each of the eight stamp parts older, one at a time: never served, recomputed, the row replaced (parcel_report_records)
//   E  error paths: compute throws (no write statement), compute miss (nothing written), write throws after a good compute (failed, one logError
//      with stage record_write and the parcel id only), settings read throws (no record read, rejects), lock wait past lock_timeout (nothing stored)
//   G  gated lot served from its stamp; no Layer 2 stamp, the fast read (compute false): no compute, no write; a stale record on the fast read is a miss
//   U  an entry whose status the presentation table does not know is not shown as a number
//   C  concurrency and sameness: the upsert guard (computed_at not newer, IS DISTINCT FROM over content and stamp), same rows twice change nothing
//   O  switch off: nothing, no query; ensureLotRecord never throws
//   P  source pins: every statement is static text; no meter, entitlement or auth import; the advisory lock is the two-key form with the lot id
import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect, beforeEach, vi } from 'vitest';

const live = vi.hoisted(() => ({ on: true }));
vi.mock('@/lib/surfaces/maxbld-web', async (orig) => ({
  ...(await orig<typeof import('@/lib/surfaces/maxbld-web')>()),
  // Dated 2026-12-21 (task-556, MF-144; RR-1259 item 3 read as the switch split, the route grounder ruling of 2026-12-21): the report data read has its own switch; prior getter: MAXBLD_WEB_LIVE.
  get MAXBLD_REPORT_DATA_LIVE(): boolean { return live.on; },
}));
const poolQuery = vi.fn();
const txQuery = vi.fn();
const txOpened = vi.fn();
// task-506 (MF-110 stage 2), dated 2026-12-04, prior mock: the pool with query only. The customer record read now also reads the neighbours answer on
// its own client of the pool (read-stored.ts ownClientTransaction: connect, BEGIN, the time limit, REACH_SQL, COMMIT), never inside withTransaction.
vi.mock('@/lib/db/client', () => ({
  pool: { query: (...a: unknown[]) => poolQuery(...a), connect: async () => ({ query: (...a: unknown[]) => poolQuery(...a), release: () => undefined }) },
  withTransaction: vi.fn(async (fn: (client: unknown) => Promise<unknown>) => { txOpened(); return fn({ query: (...a: unknown[]) => txQuery(...a) }); }),
}));
const logError = vi.fn();
vi.mock('@/lib/logger', () => ({ logInfo: vi.fn(), logWarn: vi.fn(), logError: (...a: unknown[]) => logError(...a) }));
vi.mock('@/lib/parcels/report-compute', () => ({ computeLot: vi.fn(async () => null) }));
const settings = vi.hoisted(() => ({ sha: 'S-CUR', fail: false }));
vi.mock('@/lib/report-projection/settings-sha', async (orig) => ({
  ...(await orig<typeof import('@/lib/report-projection/settings-sha')>()),
  readCurrentSettingsSha: vi.fn(async () => { if (settings.fail) throw new Error('config down'); return settings.sha; }),
}));

import { computeLot, type ComputedLot } from '@/lib/parcels/report-compute';
import { ensureLotRecord, readOrComputeLot, writeLotRecord, RECORD_LOCK_KEY } from '@/lib/parcels/report-record';
import { RECORD_SHAPE_SHA, type LotStamp, type StoredRow } from '@/lib/report-projection/project';
import type { RecordRow } from '@/lib/report-projection/read-stored';
import { CURRENT_SEED_SHAS } from '@/lib/report-projection/seed-shas';
import { CURRENT_BUILDING_TYPES_SHA } from '@/lib/report-projection/settings-sha';
import { makeLotStamp, makeRecordEntry, makeRecordInputs, makeReportRecordRow, makeStoredParcelRow, makeStoredScenarioRow, neighboursPoolAnswer } from './factories';

type Json = Record<string, unknown>;
const ROOT = path.resolve(__dirname, '..', '..');
const REF = 'P-123';
const PK = 7;
const READ_AT = '2026-11-29T12:00:00.000Z';

// ---- the scripted lot: the parcels read, the stamp, the input stamp and the record rows ----
interface World { parcel: boolean; stamp: LotStamp | null; records: RecordRow[]; inputStamp: string | null }
let world: World;
/** A current record row: every stamp part equals the current one. */
const rec = (option_key: string, o: Partial<RecordRow> = {}): RecordRow => makeReportRecordRow({
  option_key, layer2_table_version: 'T1', layer2_evaluator_version: 'E1', settings_sha: 'S-CUR', ...CURRENT_SEED_SHAS,
  building_types_sha: CURRENT_BUILDING_TYPES_SHA, shape_sha: RECORD_SHAPE_SHA, input_stamp: null,
  fields: option_key === 'detached_house'
    ? [makeRecordEntry(), makeRecordEntry({ id: 'gfa_pitched_m2', status: 'computed', value: 248.05, unit: 'm2' }), makeRecordEntry({ id: 'gfa_flat_m2', status: 'computed', value: 120, unit: 'm2' })]
    : [makeRecordEntry(), makeRecordEntry({ id: 'gfa_max_m2', status: 'computed', value: 300, unit: 'm2' }), makeRecordEntry({ id: 'unit_count', status: 'computed', value: 4 })],
  ...o,
});
const CURRENT = (): RecordRow[] => [rec('detached_house'), rec('detached_houseplex')];

function script(): void {
  poolQuery.mockImplementation(async (text: string, params?: unknown[]) => {
    // task-506: the neighbours read (no settings stored: Not yet available, nothing thrown or logged); prior script: without this line.
    const nb = neighboursPoolAnswer(text, params);
    if (nb) return nb;
    // task-520 (MF-125 C1), dated 2026-12-11: the record path also reads the lot's stored by-law results (the customer read, bylaws: true); none stored here, so
    // nothing is thrown or logged; prior script: without this line (Files line widened by the lane under grounder Sonnet-Files-G520, trap 7).
    if (/NULL::text AS option/.test(text)) return { rows: [] };
    // task-556 (MF-144 C2), dated 2026-12-21: the record path's customer read also reads the house-details settings (house: true); the switch off here, so
    // nothing is thrown or logged; prior script: without this line (the catch-all threw and the settings stage was logged first).
    if (/FROM logic_variables WHERE variable_key = ANY/.test(text) && Array.isArray(params) && Array.isArray(params[0]) && (params[0] as unknown[]).includes('house_details_entry_enabled')) return { rows: [['house_details_entry_enabled', '0'], ['house_details_footprint_min_sqft', '100'], ['house_details_footprint_max_sqft', '9999'], ['house_details_storeys_max', '4'], ['house_details_entries_per_day', '5'], ['house_details_footprint_lot_ratio_max', '3']].map(([variable_key, variable_value]) => ({ variable_key, variable_value })) };
    if (/FROM parcels WHERE parcel_id/.test(text)) return { rows: world.parcel ? [makeStoredParcelRow({ id: PK, parcel_id: REF })] : [] };
    if (/FROM bylaw_resolution_lot_stamps/.test(text)) return { rows: world.stamp ? [world.stamp] : [] };
    if (/AS read_at/.test(text)) return { rows: [{ read_at: READ_AT, input_stamp: world.inputStamp }] };
    if (/FROM parcel_report_records WHERE parcel_pk/.test(text)) return { rows: world.records };
    throw new Error(`unexpected pool query: ${text}`);
  });
  txQuery.mockImplementation(async (text: string) => {
    if (/FROM logic_variables WHERE variable_key = \$1/.test(text)) return { rows: [{ variable_value: '5000' }] };
    if (/set_config\('lock_timeout'/.test(text)) return { rows: [{}] };
    if (/pg_advisory_xact_lock/.test(text)) return { rows: [{}] };
    if (/INSERT INTO parcel_report_records/.test(text)) return { rows: [], rowCount: 1 };
    throw new Error(`unexpected tx query: ${text}`);
  });
}
const coreRow = (building_type: string, field_id: string, status: string, value: number | null): StoredRow =>
  makeStoredScenarioRow({ building_type, field_id, status, value, ...CURRENT_SEED_SHAS, settings_sha: 'S-CUR', layer2_table_version: 'T1', content_sha: `c-${building_type}-${field_id}` });
const COMPUTED = (o: Partial<ComputedLot> = {}): ComputedLot => ({
  response: { page: 'v21', values: { 'o1.size.value': '2,670' }, hidden: [], not_evaluated: ['o3'] },
  parcel_pk: PK,
  stamp: makeLotStamp(),
  rows: [coreRow('detached_house', 'permitted', 'permitted', null), coreRow('detached_house', 'gfa_pitched_m2', 'computed', 248.05),
    coreRow('detached_houseplex', 'permitted', 'permitted', null), coreRow('detached_houseplex', 'gfa_max_m2', 'computed', 300),
    coreRow('garden_suite_rear', 'permitted', 'permitted', null)],
  inputs: makeRecordInputs({ read_at: READ_AT }),
  ...o,
});
const upserts = (): unknown[][] => txQuery.mock.calls.filter((c) => /INSERT INTO parcel_report_records/.test(String(c[0])));
const writes = (): unknown[][] => [...poolQuery.mock.calls, ...txQuery.mock.calls].filter((c) => /\b(INSERT|UPDATE|DELETE)\s/.test(String(c[0])));

beforeEach(() => {
  vi.clearAllMocks();
  poolQuery.mockReset();
  txQuery.mockReset();
  live.on = true;
  settings.sha = 'S-CUR';
  settings.fail = false;
  world = { parcel: true, stamp: makeLotStamp(), records: [], inputStamp: null };
  script();
});

describe('F first open: no record', () => {
  it('one compute, then one transaction with one upsert per stored option (the two drawn types), written', async () => {
    vi.mocked(computeLot).mockResolvedValueOnce(COMPUTED());
    const o = await readOrComputeLot(REF, { compute: true });
    expect(vi.mocked(computeLot)).toHaveBeenCalledTimes(1);
    expect(o.source).toBe('computed');
    expect(o.response).not.toBeNull();
    expect(writes()).toEqual([]); // the read writes nothing: the record is pending
    expect(o.pending?.options.map((x) => x.option_key)).toEqual(['detached_house', 'detached_houseplex']);
    expect(await writeLotRecord(o.pending!)).toBe('written'); // non-null: asserted on the line above
    expect(txOpened).toHaveBeenCalledTimes(1);
    expect(upserts().map((c) => (c[1] as unknown[]).slice(0, 2))).toEqual([[PK, 'detached_house'], [PK, 'detached_houseplex']]);
    const u = upserts()[0]?.[1] as unknown[];
    expect(u[12]).toBe(READ_AT); // computed_at = the compute's start on the DB clock
    expect(JSON.parse(String(u[10])).map((e: Json) => e.id)).toEqual(['gfa_pitched_m2', 'permitted']);
  });
  it('the transaction sets its time limits, then takes the lot lock, then upserts in key order', async () => {
    vi.mocked(computeLot).mockResolvedValueOnce(COMPUTED());
    const o = await readOrComputeLot(REF, { compute: true });
    const p = o.pending!; // non-null: a computed lot always has its pending record here
    await writeLotRecord({ ...p, options: [...p.options].reverse() });
    const texts = txQuery.mock.calls.map((c) => String(c[0]));
    expect(texts.map((t) => (/logic_variables/.test(t) ? 'setting' : /set_config/.test(t) ? 'limits' : /pg_advisory_xact_lock/.test(t) ? 'lock' : 'upsert'))).toEqual(['setting', 'limits', 'lock', 'upsert', 'upsert']);
    expect(txQuery.mock.calls[1]?.[1]).toEqual(['5000ms']);
    expect(txQuery.mock.calls[2]?.[1]).toEqual([RECORD_LOCK_KEY, PK]);
    expect(upserts().map((c) => (c[1] as unknown[])[1])).toEqual(['detached_house', 'detached_houseplex']);
  });
});

describe('S second open: a current record', () => {
  it('is served with zero compute and nothing to write', async () => {
    world.records = CURRENT();
    const o = await readOrComputeLot(REF, { compute: true });
    expect(o.source).toBe('stored');
    expect(o.pending).toBeNull();
    expect((o.response as { values: Json }).values['o1.size.value']).toBe('2,670');
    expect(vi.mocked(computeLot)).not.toHaveBeenCalled();
    expect(await ensureLotRecord(REF, 'track')).toBe('current');
    expect(vi.mocked(computeLot)).not.toHaveBeenCalled();
    expect(txOpened).not.toHaveBeenCalled();
  });
});

describe('T stale: a parcel_report_records record with any stamp part older is recomputed and replaced', () => {
  it.each([
    ['layer2_table_version', { layer2_table_version: 'T0' }],
    ['layer2_evaluator_version', { layer2_evaluator_version: 'E0' }],
    ['settings_sha', { settings_sha: 'S-OLD' }],
    ['catalogue_sha', { catalogue_sha: 'f'.repeat(64) }],
    ['switchboard_sha', { switchboard_sha: 'f'.repeat(64) }],
    ['building_types_sha', { building_types_sha: 'f'.repeat(64) }],
    ['shape_sha', { shape_sha: 'f'.repeat(64) }],
  ] as const)('stale %s: never served, recomputed, the row replaced', async (_c, over) => {
    world.records = [rec('detached_house', over as Partial<RecordRow>), rec('detached_houseplex')];
    vi.mocked(computeLot).mockResolvedValueOnce(COMPUTED());
    expect(await ensureLotRecord(REF, 'track')).toBe('written');
    expect(vi.mocked(computeLot)).toHaveBeenCalledTimes(1);
    expect(upserts()).toHaveLength(2);
  });
  it('stale input_stamp (an owner entry made after the record): never served, recomputed, stamped with the new entry', async () => {
    world.records = CURRENT();
    world.inputStamp = '2026-11-29T11:00:00.000Z';
    vi.mocked(computeLot).mockResolvedValueOnce(COMPUTED({ inputs: makeRecordInputs({ read_at: READ_AT, input_stamp: '2026-11-29T11:00:00.000Z' }) }));
    const o = await readOrComputeLot(REF, { compute: true });
    expect(o.source).toBe('computed');
    expect(o.pending?.options[0]?.input_stamp).toBe('2026-11-29T11:00:00.000Z');
  });
});

describe('E error paths', () => {
  it('the compute throws: the open rejects and no write statement is issued', async () => {
    vi.mocked(computeLot).mockRejectedValueOnce(new Error('compute down'));
    await expect(readOrComputeLot(REF, { compute: true })).rejects.toThrow('compute down');
    expect(writes()).toEqual([]);
    expect(txOpened).not.toHaveBeenCalled();
  });
  it('the compute misses (null): no page, nothing to write', async () => {
    const o = await readOrComputeLot(REF, { compute: true });
    expect(vi.mocked(computeLot)).toHaveBeenCalledTimes(1);
    expect([o.response, o.pending, o.source]).toEqual([null, null, 'none']);
    expect(typeof o.computeMs).toBe('number');
  });
  it('the write throws after a good compute: failed, one logError with stage record_write and the parcel id only; the next open recomputes', async () => {
    vi.mocked(computeLot).mockResolvedValue(COMPUTED());
    const o = await readOrComputeLot(REF, { compute: true });
    txQuery.mockImplementation(async (text: string) => {
      if (/INSERT INTO parcel_report_records/.test(text)) throw new Error('disk full at 1 Test St P-123');
      if (/logic_variables/.test(text)) return { rows: [{ variable_value: '5000' }] };
      return { rows: [{}] };
    });
    expect(await writeLotRecord(o.pending!)).toBe('failed'); // non-null: a computed lot always has its pending record here
    expect(logError).toHaveBeenCalledTimes(1);
    const [, , ctx] = logError.mock.calls[0] as [string, unknown, Json];
    expect(ctx).toEqual({ stage: 'record_write', parcel_pk: PK, outcome: 'failed' });
    expect(JSON.stringify(ctx)).not.toMatch(/P-123|Test St/);
    const again = await readOrComputeLot(REF, { compute: true });
    expect(again.source).toBe('computed');
    expect(vi.mocked(computeLot)).toHaveBeenCalledTimes(2);
  });
  it('the settings read throws: the record is not read or served, the open rejects (the route answers 500), nothing stored', async () => {
    settings.fail = true;
    world.records = CURRENT();
    await expect(readOrComputeLot(REF, { compute: true })).rejects.toThrow('config down');
    expect(poolQuery.mock.calls.filter((c) => /parcel_report_records/.test(String(c[0])))).toEqual([]);
    expect(vi.mocked(computeLot)).not.toHaveBeenCalled();
    expect(txOpened).not.toHaveBeenCalled();
  });
  it('a lock wait past lock_timeout stores nothing (failed, logged)', async () => {
    vi.mocked(computeLot).mockResolvedValueOnce(COMPUTED());
    const o = await readOrComputeLot(REF, { compute: true });
    txQuery.mockImplementation(async (text: string) => {
      if (/pg_advisory_xact_lock/.test(text)) throw Object.assign(new Error('canceling statement due to lock timeout'), { code: '55P03' });
      if (/logic_variables/.test(text)) return { rows: [{ variable_value: '5000' }] };
      return { rows: [{}] };
    });
    expect(await writeLotRecord(o.pending!)).toBe('failed'); // non-null: a computed lot always has its pending record here
    expect(upserts()).toEqual([]);
  });
  it('a missing or out-of-bounds time-limit setting fails the write closed (no lock, no upsert)', async () => {
    vi.mocked(computeLot).mockResolvedValueOnce(COMPUTED());
    const o = await readOrComputeLot(REF, { compute: true });
    txQuery.mockImplementation(async (text: string) => (/logic_variables/.test(text) ? { rows: [{ variable_value: '1' }] } : { rows: [{}] }));
    expect(await writeLotRecord(o.pending!)).toBe('failed'); // non-null: a computed lot always has its pending record here
    expect(txQuery.mock.calls.filter((c) => /pg_advisory_xact_lock|INSERT INTO/.test(String(c[0])))).toEqual([]);
  });
  it('ensureLotRecord never throws: a compute failure is failed, logged with stage record_ensure', async () => {
    vi.mocked(computeLot).mockRejectedValueOnce(new Error('compute down'));
    expect(await ensureLotRecord(REF, 'owner_input')).toBe('failed');
    expect(JSON.stringify(logError.mock.calls[0])).toContain('record_ensure');
  });
});

describe('G the gated lot, the unstamped lot and the fast read', () => {
  it('a gated lot is served from its stamp: no compute, no write', async () => {
    world.stamp = makeLotStamp({ lot_gate: 'under_min_area' });
    const o = await readOrComputeLot(REF, { compute: true });
    expect(o.source).toBe('stored');
    expect((o.response as { not_evaluated: string[] }).not_evaluated).toEqual(['o1', 'o2', 'o3', 'o4']); // task-484: + o4 (house_with_secondary_suite has no stored row here)
    expect(vi.mocked(computeLot)).not.toHaveBeenCalled();
    expect(o.pending).toBeNull();
  });
  it('a lot with no Layer 2 stamp computes nothing and writes nothing', async () => {
    world.stamp = null;
    const o = await readOrComputeLot(REF, { compute: true });
    expect([o.response, o.pending]).toEqual([null, null]);
    expect(vi.mocked(computeLot)).not.toHaveBeenCalled();
  });
  it('the fast read (compute false): a stale record is a miss (the checked view), never a stale page, and nothing is computed', async () => {
    world.records = [rec('detached_house', { settings_sha: 'S-OLD' })];
    const o = await readOrComputeLot(REF, { compute: false });
    expect([o.response, o.pending, o.source]).toEqual([null, null, 'none']);
    expect(vi.mocked(computeLot)).not.toHaveBeenCalled();
  });
  it('no such parcel: nothing', async () => {
    world.parcel = false;
    const o = await readOrComputeLot(REF, { compute: true });
    expect([o.response, o.pending]).toEqual([null, null]);
    expect(vi.mocked(computeLot)).not.toHaveBeenCalled();
  });
});

describe('U an unknown status word is never shown as a number', () => {
  it('a stored entry whose status is not computed sends no value for its part', async () => {
    world.records = [rec('detached_house', { fields: [makeRecordEntry(), makeRecordEntry({ id: 'gfa_pitched_m2', status: 'unheard_of', value: 248.05 })] }), rec('detached_houseplex')];
    const o = await readOrComputeLot(REF, { compute: true });
    expect(o.source).toBe('stored');
    expect(Object.keys((o.response as { values: Json }).values).filter((k) => k.startsWith('o1.size'))).toEqual([]);
  });
});

describe('C concurrency and sameness', () => {
  const src = (): string => fs.readFileSync(path.join(ROOT, 'src/lib/parcels/report-record.ts'), 'utf8');
  it('the upsert replaces a row only when the stored compute is not newer and the content or a stamp column differs (an older compute loses; equal writes change nothing)', () => {
    const s = src();
    expect(s).toMatch(/ON CONFLICT \(parcel_pk, option_key\) DO UPDATE SET/);
    expect(s).toMatch(/WHERE parcel_report_records\.computed_at <= EXCLUDED\.computed_at/);
    expect(s).toMatch(/IS DISTINCT FROM/);
    for (const c of ['content_sha', 'layer2_table_version', 'layer2_evaluator_version', 'settings_sha', 'catalogue_sha', 'switchboard_sha', 'building_types_sha', 'shape_sha', 'input_stamp']) {
      expect(s, c).toMatch(new RegExp(`parcel_report_records\\.${c}[,)]`));
    }
    expect(s).not.toMatch(/DELETE\s+FROM\s+parcel_report_records/i);
  });
  it('the same rows twice: the second write changes nothing (no row affected: unchanged)', async () => {
    vi.mocked(computeLot).mockResolvedValue(COMPUTED());
    const p = (await readOrComputeLot(REF, { compute: true })).pending!; // non-null: a computed lot always has its pending record here
    expect(await writeLotRecord(p)).toBe('written');
    txQuery.mockImplementation(async (text: string) => (/logic_variables/.test(text) ? { rows: [{ variable_value: '5000' }] } : /INSERT INTO/.test(text) ? { rows: [], rowCount: 0 } : { rows: [{}] }));
    expect(await writeLotRecord(p)).toBe('unchanged');
  });
});

describe('O the switch off', () => {
  it('readOrComputeLot answers nothing with no query of any kind; ensureLotRecord answers none', async () => {
    live.on = false;
    world.records = CURRENT();
    // Dated 2026-12-04 (task-501 A1, PLAN-501-v3 section 4; RR-0696 item 12; RR-0749): NOTHING gains phases null. Prior pin: no phases key.
    expect(await readOrComputeLot(REF, { compute: true })).toEqual({ response: null, source: 'none', computeMs: null, pending: null, phases: null });
    expect(await ensureLotRecord(REF, 'track')).toBe('none');
    expect(poolQuery).not.toHaveBeenCalled();
    expect(vi.mocked(computeLot)).not.toHaveBeenCalled();
  });
  it('the switch is the first statement of readOrComputeLot (source order)', () => {
    const s = fs.readFileSync(path.join(ROOT, 'src/lib/parcels/report-record.ts'), 'utf8');
    expect(s.slice(s.indexOf('export async function readOrComputeLot'))).toMatch(/\{\s*\n\s*if \(!MAXBLD_REPORT_DATA_LIVE\) return NOTHING;/); // task-556 (dated 2026-12-21): prior MAXBLD_WEB_LIVE
  });
});

describe('P source pins', () => {
  const s = (): string => fs.readFileSync(path.join(ROOT, 'src/lib/parcels/report-record.ts'), 'utf8');
  it('every SQL statement is static text (no interpolation inside a statement constant)', () => {
    const consts = [...s().matchAll(/const ([A-Z_]+_SQL) = (`[^`]*`|'[^']*'|"[^"]*")/g)];
    expect(consts.map((m) => m[1])).toEqual(['TIMEOUT_READ_SQL', 'TIMEOUT_SET_SQL', 'LOCK_SQL', 'UPSERT_SQL']);
    for (const m of consts) expect(m[2], m[1]).not.toContain('${');
    expect(s()).toMatch(/pg_advisory_xact_lock\(\$1, \$2\)/);
  });
  it('imports no meter, entitlement, usage or auth module', () => {
    const imports = [...s().matchAll(/from '([^']+)'/g)].map((m) => m[1] as string);
    expect(imports.length).toBeGreaterThan(4);
    expect(imports.filter((i) => /entitlement|usage|openReport|auth\/|admin/.test(i))).toEqual([]);
  });
});
