// 🔗 SPEC LINK: docs/specs/00_engineering_standards.md §5.2 (`*.security.test.ts`, mandated for auth-guarded and externally reachable surfaces);
//              docs/specs/03-mobile/90_mobile_engineering_protocol.md §11 (the auth call is the first call of a route).
//
// task-456 N3 (mcfixreborn-g3 GROUNDER-E.md:95; fold plan FIX.SEARCH-TESTS): the three customer parcel routes under src/app/api/parcels, as an attacker
// reaches them:
//   - no session: 401 UNAUTHORIZED, no pool query, no rate-limit call (the auth call comes first);
//   - a ?uid=<OTHER> parameter is ignored: every read, the rate-limit key and the lot-size insert carry the session uid only.
// Mocked-route harness, the mocks of parcels-entitlement.infra.test.ts, parcel-lookup-gate.infra.test.ts and parcels-lot-size-route.infra.test.ts.
// task-269 T3 (MF-51, PLAN-269-v6 section 5): the Tracked Lots route (GET, POST, DELETE /api/parcels/tracked) joins the list: 401 first, the
// uid parameter ignored, 403 for a no-plan and a cancelled_pending_deletion account on every verb before any tracked-lot read or write, 400, 429,
// a 500 with no raw error text, the meter untouched by POST and DELETE, and no admin lineage key in a GET body.
// MF-106 (task-484 commit 4, fold 9): the heart's PATCH joins the Tracked Lots list (every case above), its UPDATE is scoped by the session uid
// and a strict body { parcel_id, favourite } refuses an extra key, and it never meters.
// task-555 (dated 2026-12-21; MF-143, PLAN-555-v4 section 5 pin 7; RR-1226): POST /api/parcels/house-details joins the list as its eighth row (401 first, the uid parameter ignored, the insert carries the
// session uid); TRACKED is bounded to rows 3 to 6 (prior pin ROUTES.slice(3)), and the seed Proxy also lifts the house-details switch.
// task-586 RF-6 (MF-171, ROOF.FORMS; plan RF-6, a GUARD): the lookup's refusal bodies (the not-entitled 403 before the flow, the limit-reached 403 after it,
// the read-error 500) and a held lot (page null) carry no roof_forms, and the strict page schema refuses a malformed roof_forms entry. Green on the parent;
// locked by a scratch mutation (roof_forms attached to every body) shown red and reverted in docs/reports/red-evidence/MF-171/c0-red.txt.
// task-454: the lookup and entitlement routes read their limits through readSearchSettings (one shared ANY read on logic_variables, told from
// the other reads by its bound keys) and answer 500 when a row is missing, so the pool answers that read with the seed defaults, and every served
// case also asserts the status is not 500 (a missing settings answer cannot pass as a handled request). No database, no network.
import { describe, it, expect, beforeEach, vi } from 'vitest';
import type { NextRequest } from 'next/server';
import fs from 'node:fs';
import path from 'node:path';

const seed = vi.hoisted(() => ({ enabledMax: 1 }));
// task-556 (MF-144, dated 2026-12-21; RR-1259 item 3, the switch split): the report data switch is true in committed code; these attacker cases pin the
// routes with the data read off through a getter (the committed-state cases of the prior web switch), so no stored read or record write is planted.
const data = vi.hoisted(() => ({ on: false }));
vi.mock('@/lib/surfaces/maxbld-web', async (orig) => ({
  ...(await orig<typeof import('@/lib/surfaces/maxbld-web')>()),
  get MAXBLD_REPORT_DATA_LIVE(): boolean { return data.on; },
}));
const poolQuery = vi.fn();
const txQuery = vi.fn();
vi.mock('@/lib/db/client', () => ({
  pool: { query: (...a: unknown[]) => poolQuery(...a) },
  withTransaction: vi.fn(async (fn: (client: unknown) => Promise<unknown>) => fn({ query: (...a: unknown[]) => txQuery(...a) })),
}));
vi.mock('@/lib/auth/get-user-context', () => ({ getCurrentUserContext: vi.fn() }));
vi.mock('@/lib/auth/rate-limit', () => ({ withRateLimit: vi.fn(async () => ({ allowed: true, remaining: 10 })) }));
vi.mock('@/lib/logger', () => ({ logInfo: vi.fn(), logWarn: vi.fn(), logError: vi.fn() }));
// task-586 RF-6: the meter's answer for one case (limit reached); null calls the real openReport, so every other case meters as before.
const meterNext = vi.hoisted(() => ({ answer: null as unknown }));
vi.mock('@/lib/entitlements', async (orig) => {
  const a = await orig<typeof import('@/lib/entitlements')>();
  return { ...a, openReport: (...x: Parameters<typeof a.openReport>) => (meterNext.answer !== null ? Promise.resolve(meterNext.answer as Awaited<ReturnType<typeof a.openReport>>) : a.openReport(...x)) };
});
// task-586 RF-6: that one case is a lot with an evaluated option (the parcel-lookup-gate EVALUATED form), so the route reaches the meter; else the real rule.
vi.mock('@/lib/parcels/consumer-lookup', async (orig) => {
  const a = await orig<typeof import('@/lib/parcels/consumer-lookup')>();
  return { ...a, hasEvaluatedOption: (...x: Parameters<typeof a.hasEvaluatedOption>) => meterNext.answer !== null || a.hasEvaluatedOption(...x) };
});
vi.mock('@sentry/nextjs', () => ({ addBreadcrumb: vi.fn(), captureException: vi.fn() }));
vi.mock('@/lib/admin/parcel-lookup', async (orig) => ({
  ...(await orig<typeof import('@/lib/admin/parcel-lookup')>()),
  resolveAddress: vi.fn(),
  fetchParcelById: vi.fn(async () => null),
  fetchCoaProjects: vi.fn(async () => []),
}));
vi.mock('@/lib/parcels/lot-map', async (orig) => ({ ...(await orig<typeof import('@/lib/parcels/lot-map')>()), resolveLotMap: vi.fn() }));
vi.mock('@/lib/parcels/lot-form', async (orig) => ({
  ...(await orig<typeof import('@/lib/parcels/lot-form')>()),
  readLotForm: vi.fn(async () => ({ detected: 'detached', basis: 'o4_not_met', unsure: false })),
}));
// ST.P1 (task-265, plan R5): the lookup flow's one page call (the current record, else the compute) is mocked to nothing, as its two producers were.
vi.mock('@/lib/parcels/report-record', async (orig) => ({
  ...(await orig<typeof import('@/lib/parcels/report-record')>()),
  readOrComputeLot: vi.fn(async () => ({ response: null, source: 'none', computeMs: null, pending: null })),
}));
// The lot-size switch is 0-0 in the committed seed; the route test lifts the bound the same way (parcels-lot-size-route.infra.test.ts).
vi.mock('../../scripts/seeds/logic_variables.json', async (orig) => {
  const real = ((await orig()) as { default: Record<string, Record<string, unknown>> }).default;
  return { default: new Proxy(real, { get: (t, k: string) => (k === 'user_lot_size_entry_enabled' || k === 'house_details_entry_enabled' ? { ...t[k], max: seed.enabledMax } : t[k]) }) };
});

import { getCurrentUserContext } from '@/lib/auth/get-user-context';
import { withRateLimit } from '@/lib/auth/rate-limit';
import { REPORT_LIMIT_KEYS } from '@/lib/entitlements';
import { LOT_SIZE_SETTING_KEYS } from '@/lib/parcels/lot-size-entry';
import { HOUSE_DETAILS_SETTING_KEYS } from '@/lib/parcels/house-details-entry';
import { GET as lookupGET } from '@/app/api/parcels/lookup/route';
import { ReportPageViewSchema } from '@/app/api/parcels/lookup/types';
import { fetchParcelById } from '@/lib/admin/parcel-lookup';
import { readLotForm } from '@/lib/parcels/lot-form';
import { readOrComputeLot } from '@/lib/parcels/report-record';
import { GET as entitlementGET } from '@/app/api/parcels/entitlement/route';
import { POST as lotSizePOST } from '@/app/api/parcels/lot-size/route';
import { POST as houseDetailsPOST } from '@/app/api/parcels/house-details/route';
import { GET as trackedGET, POST as trackedPOST, DELETE as trackedDELETE, PATCH as trackedPATCH } from '@/app/api/parcels/tracked/route';

const UID = '00000000-0000-0000-0000-0000000456a1';
const OTHER = '00000000-0000-0000-0000-0000000456ff';

/** The seed defaults of the search settings (copied from parcels-entitlement.infra.test.ts SEARCH_DEFAULTS). */
const SEARCH_DEFAULTS: Record<string, string> = { parcel_lookup_search_per_min: '60', parcel_lookup_detail_per_min: '30', parcel_entitlement_read_per_min: '30', parcel_lookup_slow_query_ms: '500', maxbld_page_candidate_cap: '10' };
const isSearchSettings = (text: string, params: unknown): boolean =>
  /FROM logic_variables WHERE variable_key = ANY/.test(text) && Array.isArray(params) && Array.isArray(params[0]) && (params[0] as unknown[]).includes('parcel_lookup_search_per_min');
const LOT_SIZE_SETTINGS = [
  { variable_key: LOT_SIZE_SETTING_KEYS.enabled, variable_value: '1' },
  { variable_key: LOT_SIZE_SETTING_KEYS.min_sqm, variable_value: '46.45' },
  { variable_key: LOT_SIZE_SETTING_KEYS.max_sqm, variable_value: '4645.15' },
  { variable_key: LOT_SIZE_SETTING_KEYS.ratio_max, variable_value: '3' },
  { variable_key: LOT_SIZE_SETTING_KEYS.per_day, variable_value: '5' },
  { variable_key: LOT_SIZE_SETTING_KEYS.side_min_m, variable_value: '2' },
  { variable_key: LOT_SIZE_SETTING_KEYS.side_max_m, variable_value: '450' },
];

// task-555 (dated 2026-12-21; MF-143, PLAN-555-v4 section 5 pin 7; RR-1226): the five house-details settings, on.
const HOUSE_DETAILS_SETTINGS = [
  { variable_key: HOUSE_DETAILS_SETTING_KEYS.enabled, variable_value: '1' },
  { variable_key: HOUSE_DETAILS_SETTING_KEYS.footprint_min_sqft, variable_value: '100' },
  { variable_key: HOUSE_DETAILS_SETTING_KEYS.footprint_max_sqft, variable_value: '9999' },
  { variable_key: HOUSE_DETAILS_SETTING_KEYS.storeys_max, variable_value: '4' },
  { variable_key: HOUSE_DETAILS_SETTING_KEYS.per_day, variable_value: '5' },
  // task-556 (MF-144, dated 2026-12-21; PLAN-556-v5 section 3.4): the sixth setting, the lot ratio (default 3); without it the on route fails closed (500).
  { variable_key: HOUSE_DETAILS_SETTING_KEYS.footprint_lot_ratio_max, variable_value: '3' },
];
const HOUSE_BODY = { parcel_id: 'P-1', footprint_sqft: 1020, storeys: 2, basement: 'finished' };

function db(): void {
  poolQuery.mockImplementation(async (text: string, params?: unknown) => {
    if (isSearchSettings(text, params)) {
      const rows = Object.entries(SEARCH_DEFAULTS).map(([variable_key, variable_value]) => ({ variable_key, variable_value }));
      return { rows, rowCount: rows.length };
    }
    if (/FROM logic_variables WHERE variable_key = ANY/.test(text) && Array.isArray(params) && Array.isArray(params[0]) && (params[0] as unknown[]).includes(LOT_SIZE_SETTING_KEYS.enabled)) {
      return { rows: LOT_SIZE_SETTINGS, rowCount: LOT_SIZE_SETTINGS.length };
    }
    // task-555 (dated 2026-12-21; MF-143, PLAN-555-v4 section 5 pin 7; RR-1226): the house-details settings read
    if (/FROM logic_variables WHERE variable_key = ANY/.test(text) && Array.isArray(params) && Array.isArray(params[0]) && (params[0] as unknown[]).includes(HOUSE_DETAILS_SETTING_KEYS.enabled)) {
      return { rows: HOUSE_DETAILS_SETTINGS, rowCount: HOUSE_DETAILS_SETTINGS.length };
    }
    // task-269 T3: the Tracked Lots route (the report data switch is mocked off here, so the list makes no stored read; task-556, dated 2026-12-21, prior
    // comment: the switch is off in committed code)
    if (/FROM user_tracked_lots t/.test(text)) return { rows: [], rowCount: 0 };
    if (/SELECT 1 FROM parcels WHERE parcel_id = \$1/.test(text)) return { rows: [{ '?column?': 1 }], rowCount: 1 };
    if (/INSERT INTO user_tracked_lots/.test(text)) return { rows: [{ parcel_id: (params as unknown[])[1] }], rowCount: 1 };
    if (/DELETE FROM user_tracked_lots/.test(text)) return { rows: [], rowCount: 0 };
    // P3 (MF-157, task-569, dated 2026-12-22; prior fake: the row without saved_concept_asset_id): the UPDATE returns the concept it was sent
    if (/UPDATE user_tracked_lots/.test(text)) return { rows: [{ parcel_id: (params as unknown[])[1], favourite_scenario_key: (params as unknown[])[2], saved_concept_asset_id: (params as unknown[])[3] ?? null }], rowCount: 1 };
    // task-271 T1: the entitlement route reads account_deleted_at by the session uid (default: no row)
    if (/FROM user_profiles/.test(text)) return { rows: [], rowCount: 0 };
    if (/FROM entitlements/.test(text)) {
      const row = { status: 'active', trial_started_at: null, plan_key: 'basic', current_period_end: '2026-12-05T10:00:00.000Z', created_at: '2026-01-01T00:00:00.000Z', now: '2026-11-20T12:00:00.000Z' };
      return { rows: [row], rowCount: 1 };
    }
    if (/FROM logic_variables/.test(text)) {
      return { rows: [{ variable_key: REPORT_LIMIT_KEYS.plan, variable_value: '20' }, { variable_key: REPORT_LIMIT_KEYS.trial, variable_value: '20' }, { variable_key: REPORT_LIMIT_KEYS.pro, variable_value: '25' }, ...LOT_SIZE_SETTINGS] };
    }
    if (/FROM usage_events/.test(text)) return { rows: [{ used: 0, already: false }], rowCount: 1 };
    throw new Error(`unexpected pool query: ${text}`);
  });
  txQuery.mockImplementation(async (text: string, params?: unknown[]) => {
    if (/FROM parcels p/.test(text)) return { rows: [{ parcel_pk: 77, city_sqm: '400', city_source: 'stated', entry_id: null, value_sqm: null, entered_at: null }] };
    if (/INSERT INTO parcel_user_inputs/.test(text)) return { rows: [{ value_sqm: String(params?.[1]), entered_at: '2026-11-10T19:00:00.000Z' }] };
    // task-555 (dated 2026-12-21; MF-143, PLAN-555-v4 section 5 pin 7; RR-1226): the house-details lot read is answered above; its active-rows read and its one INSERT
    if (/INSERT INTO parcel_owner_inputs/.test(text)) {
      const at = '2026-12-21T15:00:00.000Z';
      return { rows: [{ input_key: 'footprint_m2', value_num: String(params?.[1]), value_word: null, entered_at: at }, { input_key: 'storeys', value_num: String(params?.[2]), value_word: null, entered_at: at }, { input_key: 'basement', value_num: null, value_word: String(params?.[3]), entered_at: at }] };
    }
    if (/FROM parcel_owner_inputs/.test(text)) return { rows: [] };
    throw new Error(`unexpected tx query: ${text}`);
  });
}

const req = (pathname: string, qs: string, method: string, body?: unknown): NextRequest => ({
  url: `https://x.test${pathname}${qs ? `?${qs}` : ''}`, method, nextUrl: { pathname }, headers: { get: () => null },
  json: async () => body,
} as unknown as NextRequest);

const ROUTES: Array<[string, () => Promise<Response>, (qs: string) => Promise<Response>]> = [
  ['GET /api/parcels/lookup', () => lookupGET(req('/api/parcels/lookup', 'parcelId=GONE', 'GET')), (qs) => lookupGET(req('/api/parcels/lookup', `parcelId=GONE&${qs}`, 'GET'))],
  ['GET /api/parcels/entitlement', () => entitlementGET(req('/api/parcels/entitlement', '', 'GET')), (qs) => entitlementGET(req('/api/parcels/entitlement', qs, 'GET'))],
  ['POST /api/parcels/lot-size', () => lotSizePOST(req('/api/parcels/lot-size', '', 'POST', { parcel_id: 'P-1', lot_area_value: 3120, lot_area_unit: 'sqft' })),
    (qs) => lotSizePOST(req('/api/parcels/lot-size', qs, 'POST', { parcel_id: 'P-1', lot_area_value: 3120, lot_area_unit: 'sqft' }))],
  ['GET /api/parcels/tracked', () => trackedGET(req('/api/parcels/tracked', '', 'GET')), (qs) => trackedGET(req('/api/parcels/tracked', qs, 'GET'))],
  ['POST /api/parcels/tracked', () => trackedPOST(req('/api/parcels/tracked', '', 'POST', { parcel_id: 'P-1' })), (qs) => trackedPOST(req('/api/parcels/tracked', qs, 'POST', { parcel_id: 'P-1' }))],
  ['DELETE /api/parcels/tracked', () => trackedDELETE(req('/api/parcels/tracked', '', 'DELETE', { parcel_id: 'P-1' })), (qs) => trackedDELETE(req('/api/parcels/tracked', qs, 'DELETE', { parcel_id: 'P-1' }))],
  ['PATCH /api/parcels/tracked', () => trackedPATCH(req('/api/parcels/tracked', '', 'PATCH', { parcel_id: 'P-1', favourite: 'o1' })), (qs) => trackedPATCH(req('/api/parcels/tracked', qs, 'PATCH', { parcel_id: 'P-1', favourite: 'o1' }))],
  ['POST /api/parcels/house-details', () => houseDetailsPOST(req('/api/parcels/house-details', '', 'POST', HOUSE_BODY)), (qs) => houseDetailsPOST(req('/api/parcels/house-details', qs, 'POST', HOUSE_BODY))],
];
const TRACKED = ROUTES.slice(3, 7); // task-555 (dated 2026-12-21; MF-143, PLAN-555-v4 section 5 pin 7; RR-1226): prior pin ROUTES.slice(3)

beforeEach(() => {
  vi.clearAllMocks();
  poolQuery.mockReset();
  txQuery.mockReset();
  seed.enabledMax = 1;
  meterNext.answer = null;
  vi.mocked(getCurrentUserContext).mockResolvedValue({ uid: UID, subscription_status: 'active' } as never);
  db();
});

describe('parcel routes: no session', () => {
  it.each(ROUTES)('%s: no session → 401, no pool query, no rate-limit call', async (_name, call) => {
    vi.mocked(getCurrentUserContext).mockResolvedValue(null);
    const res = await call();
    expect(res.status).toBe(401);
    expect(((await res.json()) as { error: { code: string } | null }).error?.code).toBe('UNAUTHORIZED');
    expect(poolQuery).not.toHaveBeenCalled();
    expect(txQuery).not.toHaveBeenCalled();
    expect(vi.mocked(withRateLimit)).not.toHaveBeenCalled();
  });
});

describe('parcel routes: a uid parameter is ignored', () => {
  it.each(ROUTES)('%s: a ?uid=<OTHER> parameter is ignored', async (_name, _call, withQs) => {
    const res = await withQs(`uid=${OTHER}`);
    expect(res.status).not.toBe(500);
    expect(res.status).toBe(200);
    const keys = vi.mocked(withRateLimit).mock.calls.map((c) => (c[1] as { key: string }).key);
    expect(keys).toHaveLength(1);
    expect(keys[0]).toContain(UID);
    expect(keys[0]).not.toContain(OTHER);
    expect(JSON.stringify(poolQuery.mock.calls)).not.toContain(OTHER);
    expect(JSON.stringify(txQuery.mock.calls)).not.toContain(OTHER);
  });
  it('POST /api/parcels/lot-size: the insert carries the session uid', async () => {
    const res = await ROUTES[2]![2](`uid=${OTHER}`);
    expect(res.status).toBe(200);
    const insert = txQuery.mock.calls.find((c) => /INSERT INTO parcel_user_inputs/.test(String(c[0])));
    expect(insert).toBeDefined();
    expect(JSON.stringify(insert)).toContain(UID);
    expect(JSON.stringify(insert)).not.toContain(OTHER);
  });
  // task-555 (dated 2026-12-21; MF-143, PLAN-555-v4 section 5 pin 7; RR-1226): the new case.
  it('POST /api/parcels/house-details: the insert carries the session uid, never the ?uid value', async () => {
    const res = await ROUTES[7]![2](`uid=${OTHER}`);
    expect(res.status).toBe(200);
    const insert = txQuery.mock.calls.find((c) => /INSERT INTO parcel_owner_inputs/.test(String(c[0])));
    expect(insert).toBeDefined();
    expect(JSON.stringify(insert)).toContain(UID);
    expect(JSON.stringify(insert)).not.toContain(OTHER);
  });
});

describe('task-269 T3: the Tracked Lots route as an attacker reaches it', () => {
  const trackedCalls = (): unknown[][] => poolQuery.mock.calls.filter((c) => /user_tracked_lots|SELECT 1 FROM parcels/.test(String(c[0])));
  it('the POST insert carries the session uid, never a ?uid parameter', async () => {
    const res = await TRACKED[1]![2](`uid=${OTHER}`);
    expect(res.status).toBe(200);
    const insert = poolQuery.mock.calls.find((c) => /INSERT INTO user_tracked_lots/.test(String(c[0])));
    expect(insert?.[1]).toEqual([UID, 'P-1']);
  });
  it('another user\'s lot: the DELETE is scoped by the session uid (it can only ever remove the caller\'s own row)', async () => {
    await TRACKED[2]![1]();
    const del = poolQuery.mock.calls.find((c) => /DELETE FROM user_tracked_lots/.test(String(c[0])))!;
    expect(String(del[0])).toMatch(/WHERE user_id = \$1 AND parcel_id = \$2/);
    expect(del[1]).toEqual([UID, 'P-1']);
  });
  it.each(TRACKED)('%s: a no-plan account is 403 before any tracked-lot read or write', async (_n, call) => {
    poolQuery.mockImplementation(async (text: string) => {
      if (/FROM entitlements/.test(text)) return { rows: [], rowCount: 0 };
      if (/FROM logic_variables WHERE variable_key = ANY/.test(text)) return { rows: Object.entries(SEARCH_DEFAULTS).map(([variable_key, variable_value]) => ({ variable_key, variable_value })) };
      throw new Error(`unexpected pool query: ${text}`);
    });
    vi.mocked(getCurrentUserContext).mockResolvedValue({ uid: UID, subscription_status: null } as never);
    const res = await call();
    expect(res.status).toBe(403);
    expect(trackedCalls()).toHaveLength(0);
    expect(vi.mocked(withRateLimit)).not.toHaveBeenCalled();
  });
  it.each(TRACKED)('%s: a cancelled_pending_deletion account is 403 before any tracked-lot read or write', async (_n, call) => {
    poolQuery.mockImplementation(async (text: string) => {
      if (/FROM entitlements/.test(text)) return { rows: [{ status: 'cancelled_pending_deletion', trial_started_at: null }], rowCount: 1 };
      throw new Error(`unexpected pool query: ${text}`);
    });
    vi.mocked(getCurrentUserContext).mockResolvedValue({ uid: UID, subscription_status: 'cancelled_pending_deletion' } as never);
    const res = await call();
    expect(res.status).toBe(403);
    expect(trackedCalls()).toHaveLength(0);
  });
  it('MF-106: the PATCH UPDATE carries the session uid, never a ?uid parameter, and is scoped by user and lot', async () => {
    const res = await TRACKED[3]![2](`uid=${OTHER}`);
    expect(res.status).toBe(200);
    const upd = poolQuery.mock.calls.find((c) => /UPDATE user_tracked_lots/.test(String(c[0])))!;
    expect(String(upd[0])).toMatch(/WHERE user_id = \$1 AND parcel_id = \$2/);
    expect(upd[1]).toEqual([UID, 'P-1', 'o1', null]); // P3 (MF-157, dated 2026-12-22; prior pin: three params [UID, 'P-1', 'o1'])
  });
  it('MF-106: a bad PATCH body is 400 (strict parse: an extra key, a user id, a missing favourite, an option off the closed list)', async () => {
    for (const body of [{ parcel_id: 'P-1', favourite: 'o1', user_id: OTHER }, { parcel_id: 'P-1' }, { parcel_id: 'P-1', favourite: 'o99' }, {}, null]) {
      const res = await trackedPATCH(req('/api/parcels/tracked', '', 'PATCH', body));
      expect(res.status).toBe(400);
    }
    expect(trackedCalls()).toHaveLength(0);
  });
  it.each(['POST', 'DELETE'] as const)('%s: a bad body is 400 (strict parse: an extra key, a missing id)', async (verb) => {
    const call = verb === 'POST' ? trackedPOST : trackedDELETE;
    for (const body of [{ parcel_id: 'P-1', user_id: OTHER }, {}, { parcel_id: 7 }, null]) {
      const res = await call(req('/api/parcels/tracked', '', verb, body));
      expect(res.status).toBe(400);
    }
    expect(trackedCalls()).toHaveLength(0);
  });
  it.each(TRACKED)('%s: the rate limit refusing is 429 with no tracked-lot read or write', async (_n, call) => {
    vi.mocked(withRateLimit).mockResolvedValueOnce({ allowed: false, remaining: 0 } as never);
    const res = await call();
    expect(res.status).toBe(429);
    expect(trackedCalls()).toHaveLength(0);
  });
  it.each(TRACKED)('%s: a database failure is 500 with no raw error text in the body', async (_n, call) => {
    const base = poolQuery.getMockImplementation()!;
    poolQuery.mockImplementation(async (text: string, params?: unknown) => {
      if (/user_tracked_lots|SELECT 1 FROM parcels/.test(text)) throw new Error('connection to 10.0.0.9 refused: secret detail');
      return base(text, params);
    });
    const res = await call();
    expect(res.status).toBe(500);
    expect(JSON.stringify(await res.json())).not.toContain('secret detail');
  });
  it('two POSTs and two DELETEs leave usage_events and the entitlement counter untouched', async () => {
    await TRACKED[1]![1]();
    await TRACKED[1]![1]();
    await TRACKED[2]![1]();
    await TRACKED[2]![1]();
    await TRACKED[3]![1](); // MF-106: the PATCH never meters
    const writes = [...poolQuery.mock.calls, ...txQuery.mock.calls].filter((c) => /INSERT INTO usage_events|UPDATE entitlements|INSERT INTO entitlements/.test(String(c[0])));
    expect(writes).toHaveLength(0);
  });
  // task-556 (dated 2026-12-21): prior title: ST.P1: the POST stores no record and computes nothing while the live switch is off (committed state), and the record table is never written.
  it('ST.P1: the POST stores no record and computes nothing while the report data switch is off, and the record table is never written', async () => {
    const res = await TRACKED[1]![1]();
    expect(res.status).toBe(200);
    expect([...poolQuery.mock.calls, ...txQuery.mock.calls].filter((c) => /parcel_report_records/.test(String(c[0])))).toHaveLength(0);
  });
  it('a GET body carries no key of the admin lineage', async () => {
    const res = await TRACKED[0]![1]();
    const body = JSON.stringify(await res.json());
    for (const k of ['freshness', '"fields"', 'stored_status', 'lineage']) expect(body).not.toContain(k);
  });
});

describe('task-586 RF-6 (GUARD): no refusal body and no held lot carries roof_forms; the strict schema refuses a malformed entry', () => {
  const GOLDEN = JSON.parse(fs.readFileSync(path.resolve(__dirname, 'fixtures/report-page/props/page_v21.mobile.json'), 'utf8')) as { response_fixture: Record<string, unknown> };
  const ROW = { parcel_id: 'P-586', lot_size_sqm: 400, neighbourhood_id: null, __display_address: '5 Elm St' };
  const lookup = async (): Promise<{ status: number; text: string }> => {
    const res = await lookupGET(req('/api/parcels/lookup', 'parcelId=P-586', 'GET'));
    return { status: res.status, text: JSON.stringify(await res.json()) };
  };
  it('the not-entitled 403 (before the flow) carries no roof_forms', async () => {
    poolQuery.mockImplementation(async (text: string) => {
      if (/FROM entitlements/.test(text)) return { rows: [{ status: 'cancelled_pending_deletion', trial_started_at: null }], rowCount: 1 };
      if (/FROM logic_variables WHERE variable_key = ANY/.test(text)) return { rows: Object.entries(SEARCH_DEFAULTS).map(([variable_key, variable_value]) => ({ variable_key, variable_value })), rowCount: 5 };
      throw new Error(`unexpected pool query: ${text}`);
    });
    vi.mocked(getCurrentUserContext).mockResolvedValue({ uid: UID, subscription_status: 'cancelled_pending_deletion' } as never);
    const r = await lookup();
    expect(r.status).toBe(403);
    expect(r.text).not.toContain('roof_forms');
  });
  it('the limit-reached 403 (after the flow built a page) carries no roof_forms', async () => {
    vi.mocked(fetchParcelById).mockResolvedValueOnce({ ...ROW } as never);
    vi.mocked(readOrComputeLot).mockResolvedValueOnce({ response: GOLDEN.response_fixture, source: 'stored', computeMs: null, pending: null, phases: null } as never);
    meterNext.answer = { kind: 'limit_reached', reportsLimit: 3, resetsOn: new Date('2026-12-31T00:00:00.000Z') };
    const r = await lookup();
    expect(r.status).toBe(403);
    expect(r.text).toContain('REPORT_LIMIT_REACHED');
    expect(r.text).not.toContain('roof_forms');
  });
  it('the read-error 500 carries no roof_forms', async () => {
    vi.mocked(fetchParcelById).mockResolvedValueOnce({ ...ROW } as never);
    vi.mocked(readOrComputeLot).mockRejectedValueOnce(new Error('read failed'));
    const r = await lookup();
    expect(r.status).toBe(500);
    expect(r.text).not.toContain('roof_forms');
  });
  it('a held lot (page null) carries no roof_forms', async () => {
    vi.mocked(fetchParcelById).mockResolvedValueOnce({ ...ROW } as never);
    vi.mocked(readLotForm).mockResolvedValueOnce({ detected: 'semi_half', basis: 'o4_two_parcel_abut', unsure: true });
    const r = await lookup();
    expect(r.status).toBe(200);
    expect(r.text).toContain('"page":null');
    expect(r.text).not.toContain('roof_forms');
  });
  it('the strict page schema refuses a malformed roof_forms entry', () => {
    const page = { target: 'mobile', layout: { columns: 1, details: 'd', details_view: 'v', meta: 'm', page_break: 'b' }, sections: [] };
    expect(ReportPageViewSchema.safeParse(page).success).toBe(true);
    for (const bad of [{ o3: { shown: 'none' } }, { o3: { shown: 'flat', flat: { stored: 'yes' }, pitched: null } }, { o3: { shown: 'flat', flat: { stored: true, section: null, scene: null, picture: null }, pitched: { stored: false, section: null, scene: null, picture: null }, extra: 1 } }]) {
      expect(ReportPageViewSchema.safeParse({ ...page, roof_forms: bad }).success).toBe(false);
    }
  });
});
