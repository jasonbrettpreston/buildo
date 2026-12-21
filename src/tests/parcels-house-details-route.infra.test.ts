// 🔗 SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md §11a.9 (user-input fields: form -> input contract -> stored, shared, with provenance)
//             docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-05, FE-18, FE-20, FE-47; docs/specs/00_engineering_standards.md §2, §4, §13
//             migrations/342_parcel_owner_inputs.sql (the three keys, entered once); migrations/347_house_details_entry_settings.sql (the five settings)
//
// MF-143 (task-555, PLAN-555-v4 section 5; RR-1226, RR-1222 item 4, RR-1228) · POST /api/parcels/house-details on the mocked-route harness of
// parcels-lot-size-route.infra.test.ts. THE LOCK (T1): while the switch is off (a DB value of 0, or of 1 under the committed seed bound 0-0) the route
// answers 403 ENTRY_OFF after its one settings read, whatever the body: no other read, no transaction, no rate-limit call. The "on" cases raise the
// seed max bound in this test's copy of the seed only (the Proxy below), never in the repo. T2 to T26 are the plan's tests in order.
// Every planted twin is an in-memory copy of a text or a mock answer, never a file edit.

import { describe, it, expect, beforeEach, vi } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import type { NextRequest } from 'next/server';

const seed = vi.hoisted(() => ({ enabledMax: 0 }));
const poolQuery = vi.fn();
const clientQuery = vi.fn();
const txCalls = vi.fn();
vi.mock('@/lib/db/client', () => ({
  pool: { query: (...a: unknown[]) => poolQuery(...a) },
  withTransaction: async (fn: (c: unknown) => Promise<unknown>) => { txCalls(); return fn({ query: (...a: unknown[]) => clientQuery(...a) }); },
}));
vi.mock('@/lib/auth/get-user-context', () => ({ getCurrentUserContext: vi.fn() }));
vi.mock('@/lib/auth/rate-limit', () => ({ withRateLimit: vi.fn(async () => ({ allowed: true, remaining: 4 })) }));
vi.mock('@/lib/logger', () => ({ logInfo: vi.fn(), logWarn: vi.fn(), logError: vi.fn() }));
vi.mock('@sentry/nextjs', () => ({ addBreadcrumb: vi.fn(), captureException: vi.fn() }));
vi.mock('@/lib/parcels/report-record', () => ({ ensureLotRecord: vi.fn(async () => 'written') }));
vi.mock('../../scripts/seeds/logic_variables.json', async (orig) => {
  const real = ((await orig()) as { default: Record<string, Record<string, unknown>> }).default;
  return { default: new Proxy(real, { get: (t, k: string) => (k === 'house_details_entry_enabled' ? { ...t[k], max: seed.enabledMax } : t[k]) }) };
});

import { getCurrentUserContext } from '@/lib/auth/get-user-context';
import { withRateLimit } from '@/lib/auth/rate-limit';
import { logError, logInfo } from '@/lib/logger';
import { ensureLotRecord } from '@/lib/parcels/report-record';
import { POST } from '@/app/api/parcels/house-details/route';
import { CONTRACT, HOUSE_DETAILS_SETTING_KEYS, insertHouseDetailsEntry } from '@/lib/parcels/house-details-entry';

const ROOT = path.resolve(__dirname, '../..');
const read = (p: string): string => fs.readFileSync(path.join(ROOT, p), 'utf8');
const UID = '00000000-0000-0000-0000-0000000555e1';
const OTHER = '00000000-0000-0000-0000-0000000555ff';
type Body = { data: Record<string, unknown> | null; error: { code: string; message: string; details?: Record<string, unknown> } | null };
const req = (body: unknown, raw = false, url = 'https://x.test/api/parcels/house-details'): NextRequest => ({
  url, method: 'POST', nextUrl: new URL(url), headers: { get: () => null },
  json: async () => { if (raw) throw new SyntaxError('bad json'); return body; },
} as unknown as NextRequest);
const post = async (body: unknown, raw = false, url?: string): Promise<{ status: number; body: Body }> => {
  const res = await POST(req(body, raw, url));
  return { status: res.status, body: (await res.json()) as Body };
};

// task-556 (MF-144, dated 2026-12-21; PLAN-556-v5 section 3.4; RR-1241, RR-1259 item 1): + ratio, the sixth setting house_details_footprint_lot_ratio_max (default 3).
type Settings = { enabled?: string; min?: string | null; max?: string | null; storeys?: string | null; perDay?: string | null; ratio?: string | null };
const SETTINGS = (s: Settings = {}) => [
  [HOUSE_DETAILS_SETTING_KEYS.enabled, s.enabled ?? '1'],
  [HOUSE_DETAILS_SETTING_KEYS.footprint_min_sqft, s.min === undefined ? '100' : s.min],
  [HOUSE_DETAILS_SETTING_KEYS.footprint_max_sqft, s.max === undefined ? '9999' : s.max],
  [HOUSE_DETAILS_SETTING_KEYS.storeys_max, s.storeys === undefined ? '4' : s.storeys],
  [HOUSE_DETAILS_SETTING_KEYS.per_day, s.perDay === undefined ? '5' : s.perDay],
  [HOUSE_DETAILS_SETTING_KEYS.footprint_lot_ratio_max, s.ratio === undefined ? '3' : s.ratio],
].filter(([, v]) => v !== null).map(([variable_key, variable_value]) => ({ variable_key, variable_value }));
type Row = { input_key: string; value_num: string | null; value_word: string | null; entered_at: string };
const AT = '2026-12-21T15:00:00.000Z';
const STORED: Row[] = [
  { input_key: 'footprint_m2', value_num: '94.76', value_word: null, entered_at: AT },
  { input_key: 'storeys', value_num: '2.00', value_word: null, entered_at: AT },
  { input_key: 'basement', value_num: null, value_word: 'finished', entered_at: AT },
];
// task-556 (MF-144, dated 2026-12-21): + lot, the lot-size read on the transaction client (readLotSizeRead: the City value and source, the active entry),
// default no lot area; + lotThrows, a throw from that read.
type Lot = { city_sqm?: string | null; city_source?: string | null; value_sqm?: string | null };
type Db = { settings?: Settings; missing?: boolean; active?: Row[]; insertThrows?: unknown; enteredAt?: string; raceRows?: Row[]; parcelTool?: string | null; lot?: Lot; lotThrows?: unknown };
function db(o: Db = {}) {
  poolQuery.mockImplementation(async (text: string) => {
    if (/FROM logic_variables/.test(text)) return { rows: SETTINGS(o.settings) };
    if (/FROM entitlements/.test(text)) return { rows: o.parcelTool ? [{ status: o.parcelTool, trial_started_at: null }] : [] };
    if (/JOIN parcel_owner_inputs/.test(text)) return { rows: o.raceRows ?? [] };
    throw new Error(`unexpected pool query: ${text}`);
  });
  clientQuery.mockImplementation(async (text: string, params: unknown[]) => {
    if (/INSERT INTO parcel_owner_inputs/.test(text)) {
      if (o.insertThrows) throw o.insertThrows;
      const at = o.enteredAt ?? AT;
      return { rows: [
        { input_key: 'footprint_m2', value_num: String(params[1]), value_word: null, entered_at: at },
        { input_key: 'storeys', value_num: String(params[2]), value_word: null, entered_at: at },
        { input_key: 'basement', value_num: null, value_word: String(params[3]), entered_at: at },
      ] };
    }
    if (/LEFT JOIN parcel_user_inputs u/.test(text)) {
      if (o.lotThrows) throw o.lotThrows;
      const l = o.lot ?? {};
      const entry = l.value_sqm !== undefined && l.value_sqm !== null;
      return { rows: [{ parcel_pk: 77, city_sqm: l.city_sqm ?? null, city_source: l.city_source ?? (l.city_sqm ? 'stated' : null), entry_id: entry ? '9' : null, value_sqm: entry ? l.value_sqm : null, entered_at: entry ? AT : null }] };
    }
    if (/FROM parcels p/.test(text)) return { rows: o.missing ? [] : [{ parcel_pk: 77 }] };
    if (/FROM parcel_owner_inputs/.test(text)) return { rows: o.active ?? [] };
    throw new Error(`unexpected client query: ${text}`);
  });
}
const writes = () => [...clientQuery.mock.calls, ...poolQuery.mock.calls].filter(([t]) => /INSERT|UPDATE|DELETE/.test(String(t)));
const insertOf = () => clientQuery.mock.calls.find(([q]) => /INSERT INTO parcel_owner_inputs/.test(String(q)));
const OK = { parcel_id: 'P-1', footprint_sqft: 1020, storeys: 2, basement: 'finished' };
const body = (o: Record<string, unknown> = {}) => ({ ...OK, ...o });
const without = (k: string) => Object.fromEntries(Object.entries(OK).filter(([x]) => x !== k));
const VIEW = { footprint_m2: 94.76, footprint_display: '1,020 sq ft', storeys: 2, basement: 'finished', entered_at: AT, entered_at_display: '21 Dec 2026', source: 'user' };
const lastLog = () => vi.mocked(logInfo).mock.calls.at(-1)?.[2] as Record<string, unknown>;

beforeEach(() => {
  vi.clearAllMocks();
  poolQuery.mockReset();
  clientQuery.mockReset();
  txCalls.mockReset();
  seed.enabledMax = 1;
  vi.mocked(getCurrentUserContext).mockResolvedValue({ uid: UID, subscription_status: 'active' } as never);
  vi.mocked(ensureLotRecord).mockResolvedValue('written' as never);
  vi.mocked(withRateLimit).mockResolvedValue({ allowed: true, remaining: 4 } as never);
  db();
});

describe('T1 THE LOCK: no write path is reachable while the switch is off', () => {
  const bodies: unknown[] = [OK, body({ lawfully_existing_status: 'yes' }), { junk: true }, null];
  for (const [label, enabled, max] of [['the DB value 0', '0', 1], ['the DB value 1 under the committed seed bound 0-0', '1', 0], ['a value other than 1', '2', 2]] as const) {
    it(`${label}: 403 ENTRY_OFF after one settings read; nothing else read, no transaction, no rate call, for every body`, async () => {
      seed.enabledMax = max;
      for (const b of bodies) {
        vi.clearAllMocks();
        db({ settings: { enabled } });
        const r = await post(b);
        expect([r.status, r.body.error?.code, r.body.error?.message]).toEqual([403, 'ENTRY_OFF', 'House details entry is not open yet']);
        expect(poolQuery).toHaveBeenCalledTimes(1);
        expect(String(poolQuery.mock.calls[0]?.[0])).toMatch(/FROM logic_variables/);
        expect(clientQuery).not.toHaveBeenCalled();
        expect(txCalls).not.toHaveBeenCalled();
        expect(withRateLimit).not.toHaveBeenCalled();
      }
    });
  }
  it('an absent switch row (migration 347 not applied) reads off', async () => {
    poolQuery.mockImplementation(async () => ({ rows: [] }));
    expect((await post(OK)).body.error?.code).toBe('ENTRY_OFF');
  });
  it('the committed seed keeps the switch off: default 0, bounds 0-0, hidden from the Admin Control Panel', () => {
    const s = JSON.parse(read('scripts/seeds/logic_variables.json'))[HOUSE_DETAILS_SETTING_KEYS.enabled];
    expect([s.default, s.min, s.max, s.admin]).toEqual([0, 0, 0, { hidden: 'internal' }]);
  });
  it('planted twin: a DB value of 1 under the bound 0-0 stays off (a value-only reader would answer 200 here)', async () => {
    seed.enabledMax = 0;
    db({ settings: { enabled: '1' } });
    expect((await post(OK)).status).toBe(403);
    seed.enabledMax = 1;
    expect((await post(OK)).status).toBe(200);
  });
});

describe('POST /api/parcels/house-details with the switch on (test copy of the seed bound)', () => {
  it('T2 the route asks for the trade-less context', async () => {
    await post(OK);
    expect(vi.mocked(getCurrentUserContext)).toHaveBeenCalledWith(expect.anything(), expect.anything(), { needsTrade: false });
  });
  it('T3 no session -> 401 before the switch is read, no rate-limit call', async () => {
    vi.mocked(getCurrentUserContext).mockResolvedValue(null);
    const r = await post(OK);
    expect(r.status).toBe(401);
    expect(poolQuery).not.toHaveBeenCalled();
    expect(withRateLimit).not.toHaveBeenCalled();
  });
  it('T4 the shared gate: an active parcel_tool passes; a lapsed one is 403 before the body and the bucket', async () => {
    vi.mocked(getCurrentUserContext).mockResolvedValue({ uid: UID, subscription_status: null } as never);
    db({ parcelTool: 'active' });
    expect((await post(OK)).status).toBe(200);
    vi.clearAllMocks();
    db({ parcelTool: 'cancelled' });
    const r = await post(null, true);
    expect([r.status, r.body.error?.code]).toEqual([403, 'SUBSCRIPTION_REQUIRED']);
    expect(withRateLimit).not.toHaveBeenCalled();
    expect(clientQuery).not.toHaveBeenCalled();
    expect(vi.mocked(ensureLotRecord)).not.toHaveBeenCalled();
  });
  it('T5 invalid JSON -> 400 INVALID_JSON', async () => {
    const r = await post(null, true);
    expect([r.status, r.body.error?.code]).toEqual([400, 'INVALID_JSON']);
    expect(lastLog()).toMatchObject({ outcome: 'bad_request', parcel_id: null });
  });
  const generic: Array<[string, unknown]> = [
    ['lawfully_existing_status', body({ lawfully_existing_status: 'yes' })], ['empty_lot', body({ empty_lot: 'no' })],
    ['entered_by', body({ entered_by: OTHER })], ['uid', body({ uid: OTHER })], ['a bad parcel_id', body({ parcel_id: 'P 1; drop' })],
    ['no parcel_id', without('parcel_id')], ['a non-object body (array)', [OK]], ['a non-object body (number)', 5], ['null', null],
    ['an extra key with a faulty footprint too', body({ uid: OTHER, footprint_sqft: -5 })],
    ['a bad parcel_id with a faulty basement too', body({ parcel_id: '', basement: 'cellar' })],
  ];
  for (const [label, b] of generic) {
    it(`T6 ${label} -> the generic 400 (RR-1222 item 4), before the rate limit, no DB work`, async () => {
      const r = await post(b);
      expect([r.status, r.body.error?.code]).toEqual([400, 'VALIDATION_FAILED']);
      expect(withRateLimit).not.toHaveBeenCalled();
      expect(clientQuery).not.toHaveBeenCalled();
    });
  }
  const FOOT = { code: 'FOOTPRINT_NOT_ALLOWED', message: 'Enter the footprint in square feet.', details: { min_sqft: 100, max_sqft: 9999 } };
  for (const v of [100, 9999, 1020.25]) {
    it(`T7 footprint ${v} passes`, async () => { expect((await post(body({ footprint_sqft: v }))).status).toBe(200); });
  }
  const badFoot: Array<[string, unknown]> = [['missing', without('footprint_sqft')], ['null', body({ footprint_sqft: null })], ['a string', body({ footprint_sqft: '1020' })],
    ['0', body({ footprint_sqft: 0 })], ['-5', body({ footprint_sqft: -5 })], ['100001', body({ footprint_sqft: 100001 })], ['99.99', body({ footprint_sqft: 99.99 })],
    ['10,000', body({ footprint_sqft: 10000 })], ['1020.125', body({ footprint_sqft: 1020.125 })], ['NaN', body({ footprint_sqft: Number.NaN })]];
  for (const [label, b] of badFoot) {
    it(`T7 footprint ${label} -> FOOTPRINT_NOT_ALLOWED with the mock sentence and the bounds, nothing written`, async () => {
      const r = await post(b);
      expect(r.status).toBe(400);
      expect(r.body.error).toMatchObject(FOOT);
      expect(withRateLimit).not.toHaveBeenCalled();
      expect(writes()).toEqual([]);
    });
  }
  for (const v of [0.5, 1, 2.5, 4, 1e0]) {
    it(`T8 storeys ${v} passes`, async () => { expect((await post(body({ storeys: v }))).status).toBe(200); });
  }
  it('T8 storeys 4.5 passes under a lifted maximum of 10', async () => {
    db({ settings: { storeys: '10' } });
    expect((await post(body({ storeys: 4.5 }))).status).toBe(200);
  });
  const STO = { code: 'STOREYS_NOT_ALLOWED', message: 'Storeys must be in half steps up to the allowed maximum', details: { step: 0.5, max: 4 } };
  const badSto: Array<[string, unknown]> = [['missing', without('storeys')], ['a string', body({ storeys: '2' })], ['0', body({ storeys: 0 })], ['-1', body({ storeys: -1 })],
    ['0.25', body({ storeys: 0.25 })], ['1.3', body({ storeys: 1.3 })], ['4.5', body({ storeys: 4.5 })], ['11', body({ storeys: 11 })],
    ['2.5000001', body({ storeys: 2.5000001 })], ['2.504', body({ storeys: 2.504 })]];
  for (const [label, b] of badSto) {
    it(`T8 storeys ${label} -> STOREYS_NOT_ALLOWED with its text and { step, max }`, async () => {
      const r = await post(b);
      expect(r.status).toBe(400);
      expect(r.body.error).toMatchObject(STO);
      expect(writes()).toEqual([]);
    });
  }
  for (const w of ['none', 'unfinished', 'finished']) {
    it(`T9 basement ${w} passes and is stored as typed`, async () => {
      expect((await post(body({ basement: w }))).status).toBe(200);
      expect(insertOf()?.[1]?.[3]).toBe(w);
    });
  }
  for (const [label, b] of [['a fourth word', body({ basement: 'crawlspace' })], ['"None"', body({ basement: 'None' })], ['missing', without('basement')]] as const) {
    it(`T9 basement ${label} -> BASEMENT_REQUIRED with the mock sentence`, async () => {
      const r = await post(b);
      expect([r.status, r.body.error?.code, r.body.error?.message]).toEqual([400, 'BASEMENT_REQUIRED', 'Choose the basement.']);
      expect(writes()).toEqual([]);
    });
  }
  it('T10 the order: footprint, then basement, then storeys', async () => {
    expect((await post(body({ footprint_sqft: 50, basement: 'x', storeys: 0.25 }))).body.error?.code).toBe('FOOTPRINT_NOT_ALLOWED');
    expect((await post(body({ footprint_sqft: 1020.125, basement: 'x', storeys: 1.3 }))).body.error?.code).toBe('FOOTPRINT_NOT_ALLOWED');
    expect((await post(body({ basement: 'x', storeys: 7 }))).body.error?.code).toBe('BASEMENT_REQUIRED');
    expect((await post(body({ basement: 'x', storeys: 1.3 }))).body.error?.code).toBe('BASEMENT_REQUIRED');
    expect((await post(body({ storeys: 9 }))).body.error?.code).toBe('STOREYS_NOT_ALLOWED');
  });
  it('T11 429 on the parcels-house-details:{uid} bucket, the setting as limit over a day; nothing read past it or written', async () => {
    vi.mocked(withRateLimit).mockResolvedValueOnce({ allowed: false, remaining: 0 } as never);
    db({ settings: { perDay: '7' } });
    const r = await post(OK);
    expect([r.status, r.body.error?.code]).toEqual([429, 'RATE_LIMITED']);
    expect(vi.mocked(withRateLimit).mock.calls[0]?.[1]).toEqual({ key: `parcels-house-details:${UID}`, limit: 7, windowSec: 86_400 });
    expect(clientQuery).not.toHaveBeenCalled();
    expect(txCalls).not.toHaveBeenCalled();
    expect(lastLog()).toMatchObject({ outcome: 'rate_limited' });
  });
  it('T12 404 PARCEL_NOT_FOUND with its text, nothing written', async () => {
    db({ missing: true });
    const r = await post(OK);
    expect([r.status, r.body.error?.code, r.body.error?.message]).toEqual([404, 'PARCEL_NOT_FOUND', 'No lot has that parcel id']);
    expect(writes()).toEqual([]);
    expect(lastLog()).toMatchObject({ outcome: 'not_found' });
  });
  it('T13 409 with { house_details: view } for a full stored set, nothing written', async () => {
    db({ active: STORED });
    const r = await post(OK);
    expect([r.status, r.body.error?.code, r.body.error?.message]).toEqual([409, 'HOUSE_DETAILS_ALREADY_ENTERED', 'House details are already entered for this lot']);
    expect(r.body.error?.details).toEqual({ house_details: VIEW });
    expect(writes()).toEqual([]);
    expect(lastLog()).toMatchObject({ outcome: 'already_entered' });
  });
  it('T13 a partial stored set is 409 with house_details null and the present keys, nothing written', async () => {
    db({ active: [STORED[0] as Row, STORED[2] as Row] });
    const r = await post(OK);
    expect([r.status, r.body.error?.code]).toEqual([409, 'HOUSE_DETAILS_ALREADY_ENTERED']);
    expect(r.body.error?.details).toEqual({ house_details: null, present: ['footprint_m2', 'basement'] });
    expect(writes()).toEqual([]);
  });
  it('T14 a 23505 on uq_parcel_owner_inputs_active is the same 409 (re-read through the pool after the rollback)', async () => {
    db({ insertThrows: Object.assign(new Error('duplicate key'), { code: '23505', constraint: 'uq_parcel_owner_inputs_active' }), raceRows: STORED });
    const r = await post(OK);
    expect([r.status, r.body.error?.code]).toEqual([409, 'HOUSE_DETAILS_ALREADY_ENTERED']);
    expect(r.body.error?.details).toEqual({ house_details: VIEW });
    db({ insertThrows: Object.assign(new Error('duplicate key'), { code: '23505', constraint: 'uq_parcel_owner_inputs_active' }), raceRows: [STORED[1] as Row] });
    expect((await post(OK)).body.error?.details).toEqual({ house_details: null, present: ['storeys'] });
    expect(vi.mocked(ensureLotRecord)).not.toHaveBeenCalled();
  });
  it('T14 a 23505 on another constraint is a sanitised 500; a race whose re-read finds no row is a sanitised 500', async () => {
    db({ insertThrows: Object.assign(new Error('duplicate key value violates unique constraint "other_idx"'), { code: '23505', constraint: 'other_idx' }) });
    let r = await post(OK);
    expect(r.status).toBe(500);
    expect(JSON.stringify(r.body)).not.toMatch(/duplicate key|other_idx/);
    db({ insertThrows: Object.assign(new Error('duplicate key'), { code: '23505', constraint: 'uq_parcel_owner_inputs_active' }), raceRows: [] });
    r = await post(OK);
    expect(r.status).toBe(500);
    expect(JSON.stringify(r.body)).not.toMatch(/duplicate key|uq_parcel/);
  });
  it('T15 the same body twice writes once (the second answers 409 from the stored rows)', async () => {
    const stored: Row[] = [];
    const base = clientQuery.getMockImplementation() as (t: string, p: unknown[]) => Promise<{ rows: Row[] }>;
    clientQuery.mockImplementation(async (t: string, p: unknown[]) => {
      if (!/INSERT/.test(t) && /FROM parcel_owner_inputs/.test(t)) return { rows: stored };
      const out = await base(t, p);
      if (/INSERT INTO parcel_owner_inputs/.test(t)) stored.push(...out.rows);
      return out;
    });
    expect((await post(OK)).status).toBe(200);
    expect((await post(OK)).status).toBe(409);
    expect(clientQuery.mock.calls.filter(([t]) => /INSERT/.test(String(t)))).toHaveLength(1);
  });
  it('T16 the insert: one statement, three rows, the session uid, 1,020 sq ft stored as 94.76, no empty_lot and no lawfully row', async () => {
    const r = await post(OK);
    expect(r.status).toBe(200);
    const ins = insertOf();
    expect(ins).toBeDefined();
    const text = String(ins?.[0]);
    expect(text.match(/INSERT INTO/g)).toHaveLength(1);
    expect(text).toMatch(/'footprint_m2'[\s\S]*'storeys'[\s\S]*'basement'/);
    expect(text).not.toMatch(/empty_lot|lawfully_existing_status/);
    expect(ins?.[1]).toEqual([77, 94.76, 2, 'finished', UID]);
  });
  it('T17 the one INSERT carries all three rows inside the transaction, and the pool receives no write (planted twin bites)', async () => {
    await post(OK);
    const oneStatement = (calls: unknown[][]) => calls.filter(([t]) => /INSERT/.test(String(t))).length === 1;
    const poolClean = (calls: unknown[][]) => calls.every(([t]) => !/INSERT|UPDATE|DELETE/.test(String(t)));
    expect(oneStatement(clientQuery.mock.calls)).toBe(true);
    expect(poolClean(poolQuery.mock.calls)).toBe(true);
    expect(txCalls).toHaveBeenCalledTimes(1);
    // Planted twin: a writer that sends one row per statement through the pool fails both checks.
    const twin = ['footprint_m2', 'storeys', 'basement'].map((k) => [`INSERT INTO parcel_owner_inputs (parcel_id, input_key) VALUES ($1, '${k}')`]);
    expect(oneStatement(twin)).toBe(false);
    expect(poolClean(twin)).toBe(false);
  });
  it('T18 the 200 data is { house_details: view }, strict, with footprint_display; never entered_by, the uid or the typed value', async () => {
    const r = await post(body({ footprint_sqft: 1020.25 }));
    expect(r.status).toBe(200);
    // the stored value is the server conversion of 1,020.25 sq ft (94.78 m2), shown in whole square feet; the typed value is never echoed
    expect(r.body.data).toEqual({ house_details: { ...VIEW, footprint_m2: 94.78, footprint_display: '1,020 sq ft' } });
    expect(JSON.stringify(r.body)).not.toMatch(/entered_by|1020\.25|0000000555e1/);
  });
  it('T19 a 23:30 Toronto entry on 30 September shows "30 Sep" and the Toronto day', async () => {
    db({ enteredAt: '2026-10-01T03:30:00.000Z' });
    const r = await post(OK);
    expect((r.body.data?.house_details as Record<string, string>).entered_at_display).toBe('30 Sep 2026');
  });
  const badSettings: Array<[string, Settings]> = [
    ['a missing row', { max: null }], ['a value outside its bounds', { max: '200000' }], ['a limit of 2.5', { perDay: '2.5' }],
    ['a footprint minimum equal to the maximum', { min: '1000', max: '1000' }], ['a storeys maximum of 3.7', { storeys: '3.7' }], ['a non-number', { storeys: 'four' }],
  ];
  for (const [label, s] of badSettings) {
    it(`T20 settings fail closed while on: ${label} -> a sanitised 500, nothing written`, async () => {
      db({ settings: s });
      const r = await post(OK);
      expect([r.status, r.body.error?.code]).toEqual([500, 'INTERNAL_ERROR']);
      expect(JSON.stringify(r.body)).not.toMatch(/house_details_/);
      expect(writes()).toEqual([]);
      expect(txCalls).not.toHaveBeenCalled();
    });
  }
  it('T21 the log line carries user_id, duration_ms and an outcome word for each refusal code; the error context is a whitelist', async () => {
    await post(OK);
    expect(Object.keys(lastLog()).sort()).toEqual(['duration_ms', 'outcome', 'parcel_id', 'record', 'user_id']);
    expect(lastLog()).toMatchObject({ user_id: UID, outcome: 'stored', parcel_id: 'P-1' });
    expect(typeof lastLog().duration_ms).toBe('number');
    const words: Record<string, string> = {};
    const cases: Array<[string, unknown, Db]> = [['FOOTPRINT_NOT_ALLOWED', body({ footprint_sqft: 1 }), {}], ['BASEMENT_REQUIRED', body({ basement: 'x' }), {}], ['STOREYS_NOT_ALLOWED', body({ storeys: 9 }), {}],
      ['PARCEL_NOT_FOUND', OK, { missing: true }], ['HOUSE_DETAILS_ALREADY_ENTERED', OK, { active: STORED }]];
    for (const [code, b, o] of cases) {
      db(o);
      await post(b);
      words[code] = String(lastLog().outcome);
    }
    expect(words).toEqual({ FOOTPRINT_NOT_ALLOWED: 'footprint_not_allowed', BASEMENT_REQUIRED: 'basement_required', STOREYS_NOT_ALLOWED: 'storeys_not_allowed', PARCEL_NOT_FOUND: 'not_found', HOUSE_DETAILS_ALREADY_ENTERED: 'already_entered' });
    db({ settings: { max: null } });
    await post(OK);
    const ctx = vi.mocked(logError).mock.calls.at(-1)?.[2] as Record<string, unknown>;
    expect(Object.keys(ctx).sort()).toEqual(['route', 'user_id']);
  });
  it('T22 a database failure in the deepest call, thrown with the typed value in its detail, is a 500 whose body and route-own log carry no typed value', async () => {
    db({ insertThrows: Object.assign(new Error('insert failed for 1020.37 sq ft'), { code: '23514', detail: 'Failing row contains (1020.37)' }) });
    const r = await post(body({ footprint_sqft: 1020.37 }));
    expect(r.status).toBe(500);
    expect(JSON.stringify(r.body)).not.toMatch(/1020\.37|Failing row|insert failed/);
    expect(JSON.stringify(vi.mocked(logInfo).mock.calls)).not.toMatch(/1020\.37/);
    expect(JSON.stringify(vi.mocked(logError).mock.calls.map((c) => c[2]))).not.toMatch(/1020\.37/);
  });
  it('T23 ensureLotRecord: once after the transaction with the lot and owner_input; a failed store still answers 200; not on the closed switch or any refusal', async () => {
    const order: string[] = [];
    txCalls.mockImplementation(() => { order.push('tx'); });
    vi.mocked(ensureLotRecord).mockImplementationOnce(async () => { order.push('record'); return 'written' as never; });
    expect((await post(OK)).status).toBe(200);
    expect(order).toEqual(['tx', 'record']);
    expect(vi.mocked(ensureLotRecord).mock.calls).toEqual([['P-1', 'owner_input']]);
    expect(lastLog()).toMatchObject({ outcome: 'stored', record: 'written' });
    vi.clearAllMocks();
    vi.mocked(ensureLotRecord).mockResolvedValueOnce('failed' as never);
    const r = await post(OK);
    expect(r.status).toBe(200);
    expect(lastLog()).toMatchObject({ outcome: 'stored', record: 'failed' });
    const refusals: Array<[Db, unknown, number]> = [[{ settings: { enabled: '0' } }, OK, 403], [{ active: STORED }, OK, 409], [{ missing: true }, OK, 404], [{}, body({ basement: 'x' }), 400]];
    for (const [o, b, s] of refusals) {
      vi.clearAllMocks();
      db(o);
      expect((await post(b)).status).toBe(s);
      expect(vi.mocked(ensureLotRecord)).not.toHaveBeenCalled();
    }
  });
  it('T26 a refused body does not call the rate limiter', async () => {
    for (const b of [body({ footprint_sqft: 1 }), body({ basement: 'x' }), body({ storeys: 9 }), body({ uid: OTHER })]) {
      vi.clearAllMocks();
      expect((await post(b)).status).toBe(400);
      expect(withRateLimit).not.toHaveBeenCalled();
    }
  });
  it('identity: entered_by is the session uid only; a ?uid= parameter is ignored', async () => {
    await post(OK, false, `https://x.test/api/parcels/house-details?uid=${OTHER}`);
    expect(insertOf()?.[1]?.[4]).toBe(UID);
  });
});

describe('T24, T25 contract and boundary pins', () => {
  it('T24 the route reads the switch before any other DB call of its own and before the body', () => {
    const src = read('src/app/api/parcels/house-details/route.ts');
    const i = (s: string) => src.indexOf(s);
    expect(i('await getCurrentUserContext')).toBeGreaterThan(-1);
    expect(i('await getCurrentUserContext')).toBeLessThan(i('await readHouseDetailsSettings'));
    expect(i('await readHouseDetailsSettings')).toBeLessThan(i("'ENTRY_OFF'"));
    expect(i("'ENTRY_OFF'")).toBeLessThan(i('await parcelToolAccess'));
    expect(i('await parcelToolAccess')).toBeLessThan(i('request.json()'));
    expect(i('request.json()')).toBeLessThan(i('await withRateLimit'));
    expect(i('await withRateLimit')).toBeLessThan(i('withTransaction('));
    expect(i('withTransaction(')).toBeLessThan(i('await ensureLotRecord'));
  });
  it('T25 route_request = entry_request + parcel_id; additionalProperties false on both', () => {
    const c = CONTRACT as unknown as Record<string, { properties: Record<string, unknown>; required: string[]; additionalProperties: boolean }>;
    const e = c.entry_request;
    const r = c.route_request;
    expect(r?.properties).toEqual({ parcel_id: { type: 'string', pattern: '^[A-Za-z0-9_-]{1,20}$' }, ...e?.properties });
    expect([...(r?.required ?? [])].sort()).toEqual(['parcel_id', ...(e?.required ?? [])].sort());
    expect([e?.additionalProperties, r?.additionalProperties]).toEqual([false, false]);
    expect(Object.keys(e?.properties ?? {})).toEqual(['footprint_sqft', 'storeys', 'basement']);
    expect(CONTRACT.members).toEqual(['footprint_m2', 'footprint_display', 'storeys', 'basement', 'entered_at', 'entered_at_display', 'source']);
  });
  it('T25 the route types never import the library or the seed', () => {
    const types = read('src/app/api/parcels/house-details/types.ts');
    expect(types).not.toMatch(/lib\/parcels\/house-details-entry/); // the library path (the contract file name holds the same words)
    expect(types).not.toMatch(/logic_variables\.json/);
  });
  it('T25 the schema maxima equal the seed max bounds; the basement words equal 342', () => {
    const s = JSON.parse(read('scripts/seeds/logic_variables.json')) as Record<string, { max: number }>;
    const p = CONTRACT.route_request.properties;
    expect(p.footprint_sqft.maximum).toBe(s[HOUSE_DETAILS_SETTING_KEYS.footprint_max_sqft]?.max);
    expect(p.storeys.maximum).toBe(s[HOUSE_DETAILS_SETTING_KEYS.storeys_max]?.max);
    expect(p.storeys.minimum).toBe(CONTRACT.storeys_step);
    expect(p.basement.enum).toEqual(['none', 'unfinished', 'finished']);
    expect(read('migrations/342_parcel_owner_inputs.sql')).toContain("value_word IN ('none', 'unfinished', 'finished')");
  });
  it('T25 the step 0.5 equals the stored form (342 and renovation.js: value * 2 is whole)', () => {
    expect(CONTRACT.storeys_step).toBe(0.5);
    expect(1 / CONTRACT.storeys_step).toBe(2);
    expect(read('migrations/342_parcel_owner_inputs.sql')).toContain('value_num * 2 = trunc(value_num * 2)');
    expect(read('scripts/lib/compute/maxbld/renovation.js')).toContain('Math.abs(st * 2 - Math.round(st * 2))');
  });
  // task-556 (MF-144, dated 2026-12-21; PLAN-556-v5 section 3.4): the map gains the sixth key, the ratio (prior pin: the five keys enabled to per_day).
  it('T25 the settings map equals the library map', () => {
    expect(CONTRACT.settings).toEqual(HOUSE_DETAILS_SETTING_KEYS);
    expect(HOUSE_DETAILS_SETTING_KEYS).toEqual({
      enabled: 'house_details_entry_enabled', footprint_min_sqft: 'house_details_footprint_min_sqft', footprint_max_sqft: 'house_details_footprint_max_sqft',
      storeys_max: 'house_details_storeys_max', per_day: 'house_details_entries_per_day', footprint_lot_ratio_max: 'house_details_footprint_lot_ratio_max',
    });
  });
  it('T25 the three field codes have one source: the library', () => {
    const walk = (d: string): string[] => fs.readdirSync(path.join(ROOT, d), { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : /\.(ts|tsx)$/.test(e.name) ? [path.join(d, e.name)] : []));
    for (const code of ['FOOTPRINT_NOT_ALLOWED', 'BASEMENT_REQUIRED', 'STOREYS_NOT_ALLOWED']) {
      const hits = walk('src').filter((f) => !f.startsWith(path.join('src', 'tests')) && read(f).includes(`'${code}'`));
      expect(hits, code).toEqual([path.join('src', 'lib', 'parcels', 'house-details-entry.ts')]);
    }
  });
  it('the library exports the one writer the database test (part g) calls', () => {
    expect(typeof insertHouseDetailsEntry).toBe('function');
  });
});

// task-556 (MF-144, PLAN-556-v5 sections 3.4 and 5 TC3; RR-1241 "the user detail is always correct - unless they make a wild mistake", RR-1259 item 1, the
// ratio 3): the wild-mistake refusal. Inside the one transaction, after the 404, the 409 and the field guard, the stored footprint (toFootprintM2, the pinned
// factor) is refused when it exceeds the ratio times the lot's effective area (effectiveLotSize: verified, then the user's entry, then the City value, read by
// readLotSizeRead on the transaction client). No lot area, or an effective area below the pinned implausible minimum (50 m2), makes no check. The refusal is
// FOOTPRINT_EXCEEDS_LOT, 400, the mock's footprint sentence, no details; it comes after the rate limit, so it spends one of the day's tries.
describe('TC3 the wild-mistake refusal (task-556)', () => {
  const on300 = { lot: { city_sqm: '300' } };
  it('a 300 m2 lot allows 3 x 300 = 900 m2: 9,687 sq ft (899.95 m2) is stored, 9,688 sq ft (900.05 m2) is refused with its own code and no details', async () => {
    db(on300);
    const okRes = await post(body({ footprint_sqft: 9687 }));
    expect(okRes.status).toBe(200);
    expect(insertOf()?.[1]?.[1]).toBe(899.95);
    vi.clearAllMocks();
    db(on300);
    const r = await post(body({ footprint_sqft: 9688 }));
    expect([r.status, r.body.error?.code, r.body.error?.message]).toEqual([400, 'FOOTPRINT_EXCEEDS_LOT', 'Enter the footprint in square feet.']);
    expect(r.body.error?.details).toBeUndefined();
    expect(writes()).toEqual([]);
    expect(lastLog().outcome).toBe('footprint_exceeds_lot');
  });
  it('no lot area: no check (the largest allowed footprint is stored)', async () => {
    db({ lot: {} });
    expect((await post(body({ footprint_sqft: 9999 }))).status).toBe(200);
  });
  it('a 20 m2 City lot, below the implausible minimum, accepts 1,020 sq ft (no check)', async () => {
    db({ lot: { city_sqm: '20' } });
    expect((await post(body({ footprint_sqft: 1020 }))).status).toBe(200);
  });
  it('the user entry outranks an unverified City value (FE-20 through effectiveLotSize): a 300 m2 City lot with a 400 m2 entry accepts 9,688 sq ft', async () => {
    db({ lot: { city_sqm: '300', value_sqm: '400' } });
    expect((await post(body({ footprint_sqft: 9688 }))).status).toBe(200);
    vi.clearAllMocks();
    db({ lot: { city_sqm: '400', value_sqm: '300' } });
    expect((await post(body({ footprint_sqft: 9688 }))).body.error?.code).toBe('FOOTPRINT_EXCEEDS_LOT');
  });
  it('the precedence is the one FE-20 function: the library reads effectiveLotSize on readLotSizeRead (verified first; the verified list is empty today)', () => {
    const lib = read('src/lib/parcels/house-details-entry.ts');
    expect(lib).toMatch(/effectiveLotSize\(/);
    expect(lib).toMatch(/readLotSizeRead\(client,/);
  });
  it('an out-of-range footprint on a small lot is FOOTPRINT_NOT_ALLOWED: the field refusal outranks the ratio', async () => {
    db({ lot: { city_sqm: '60' } });
    expect((await post(body({ footprint_sqft: 10000 }))).body.error?.code).toBe('FOOTPRINT_NOT_ALLOWED');
  });
  it('the ratio check runs on the transaction client after the rate limit: five wild refusals spend the day, the sixth call is 429', async () => {
    let n = 0;
    vi.mocked(withRateLimit).mockImplementation(async () => { n += 1; return { allowed: n <= 5, remaining: Math.max(0, 5 - n) } as never; });
    db(on300);
    const codes: Array<string | undefined> = [];
    for (let i = 0; i < 6; i += 1) codes.push((await post(body({ footprint_sqft: 9688 }))).body.error?.code);
    expect(codes.slice(0, 5)).toEqual(Array(5).fill('FOOTPRINT_EXCEEDS_LOT'));
    expect(codes[5]).toBe('RATE_LIMITED');
    expect(clientQuery.mock.calls.some(([q]) => /LEFT JOIN parcel_user_inputs u/.test(String(q)))).toBe(true);
    expect(poolQuery.mock.calls.some(([q]) => /LEFT JOIN parcel_user_inputs u/.test(String(q)))).toBe(false);
  });
  it('forced deep failures: a throwing lot-size read and, separately, a throwing INSERT are each a sanitised 500 without the thrown text', async () => {
    db({ ...on300, lotThrows: new Error('lot read exploded 9687') });
    const a = await post(body({ footprint_sqft: 9687 }));
    expect(a.status).toBe(500);
    expect(JSON.stringify(a.body)).not.toContain('exploded');
    vi.clearAllMocks();
    db({ ...on300, insertThrows: new Error('insert exploded 9687') });
    const b = await post(body({ footprint_sqft: 9687 }));
    expect(b.status).toBe(500);
    expect(JSON.stringify(b.body)).not.toContain('exploded');
  });
  it('a missing ratio row fails closed (500), as a missing limit key does', async () => {
    db({ settings: { ratio: null } });
    expect((await post(OK)).status).toBe(500);
    expect(writes()).toEqual([]);
  });
  it('planted twin: a ratio of 2 on the same lot (600 m2) accepts 6,458 sq ft and refuses 6,459', async () => {
    db({ settings: { ratio: '2' }, ...on300 });
    expect((await post(body({ footprint_sqft: 6458 }))).status).toBe(200);
    vi.clearAllMocks();
    db({ settings: { ratio: '2' }, ...on300 });
    expect((await post(body({ footprint_sqft: 6459 }))).body.error?.code).toBe('FOOTPRINT_EXCEEDS_LOT');
  });
});
