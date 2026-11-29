// 🔗 SPEC LINK: docs/specs/03-mobile/100_mobile_parcel_cost_tool.md (Tracked Lots, MF-51); docs/specs/02-web-admin/136_mcfrontend_handbook.md fe.38, fe.39
//   (a legacy value is never sent; an empty field reads "Not yet evaluated", never 0); docs/specs/02-web-admin/126_maxbld_surface_standard.md §11b.7
//   (the report meter stays in the lookup route, RR-0331); backlog/docs/doc-16 (McStorage policy v2: the list and the row bind the stored record).
//
// MF-51 · task-269 T2 (PLAN-269-v6 section 5) · GET, POST and DELETE /api/parcels/tracked and the list library src/lib/parcels/tracked.ts. Red first
// (Spec 08 08_agents.md:490): the route and the library do not exist yet. No database: the pool is a scripted fake answered by SQL text, as in
// customer-report-read.logic.test.ts; the stored read is the REAL readStoredPage over the scripted rows; the live switch is mocked on per case.
//   V  verbs: GET lists the caller's rows newest first (the SQL order); POST adds (twice is one row: ON CONFLICT DO NOTHING); DELETE absent is 200.
//   L  largest pick (RR-0538 "1 A", RR-0542 "Largest option"): the largest shown option with a computed size; a tie goes to the earlier option
//      in report order; hidden and not-evaluated options are never picked; a houseplex pick sends its stored unit count; a houseplex pick whose
//      unit count is 0, not computed or absent sends optionId, optionUnits and maxBuild null (fail closed on the name, fe.39, logWarn once).
//   S  source C (RR-0543): maxBuild is the stored value through the report's own formatter and factor, the same numbers the lookup route's page
//      shows; the compute entry is never called by a list load.
//   E  empty: no stored rows, an out-of-date record, a gated lot, and every lot while the switch is off send the three fields null; with the
//      switch off no stored read is made.
//   F  a stored read that throws for one lot of five: that lot sends null with one logError naming it; the answer is 200; the others keep values.
//   A  a lot with no address sends address null and stays in the list.
//   N  every option id of pageOptions() has a name string (tracked.option_name_<id>) in the Tracked Lots content file (with the phone commit, M5).
//   C  maxCoaBuild null in every case; no legacy key; the four nearby cases; date "14 Oct 2026".
//   M  the meter: openReport never called; a parcel_tool caller sees a size only for a lot counted in the current report window: an at-limit user's
//      uncounted lot, a lot counted in an earlier window and an uncounted lot tracked by POST each send null and get no stored read.
// ST.P1 (task-265, plan R6): the list reads the RECORD table (parcel_report_records) through the real readStoredRecord; the fixture seeds record rows
// through makeReportRecordRow (one per option type, built from the same field rows), never long-form rows; the current settings sha is mocked.
//   R  trigger 2 (track): POST on a counted lot with a current record computes nothing; on a counted lot with none it stores one (one upsert per stored
//      type, after the insert); on a lot not counted in the caller's window it inserts the row and computes and stores nothing; a failed store still
//      answers the POST 200 (logged); the meter is untouched; a lot with only long-form rows reads Not yet evaluated (no size).
import { describe, it, expect, beforeEach, vi } from 'vitest';
import type { NextRequest } from 'next/server';
import fs from 'node:fs';
import path from 'node:path';

const live = vi.hoisted(() => ({ on: false }));
vi.mock('@/lib/surfaces/maxbld-web', async (orig) => ({
  ...(await orig<typeof import('@/lib/surfaces/maxbld-web')>()),
  get MAXBLD_WEB_LIVE(): boolean { return live.on; },
}));
const poolQuery = vi.fn();
vi.mock('@/lib/db/client', () => ({
  pool: { query: (...a: unknown[]) => poolQuery(...a) },
  withTransaction: vi.fn(async (fn: (client: unknown) => Promise<unknown>) => fn({ query: (...a: unknown[]) => poolQuery(...a) })),
}));
const logInfo = vi.fn();
const logWarn = vi.fn();
const logError = vi.fn();
vi.mock('@/lib/logger', () => ({ logInfo: (...a: unknown[]) => logInfo(...a), logWarn: (...a: unknown[]) => logWarn(...a), logError: (...a: unknown[]) => logError(...a) }));
vi.mock('@sentry/nextjs', () => ({ addBreadcrumb: vi.fn(), captureException: vi.fn() }));
vi.mock('@/lib/auth/get-user-context', () => ({ getCurrentUserContext: vi.fn() }));
vi.mock('@/lib/auth/rate-limit', () => ({ withRateLimit: vi.fn(async () => ({ allowed: true, remaining: 10 })) }));
vi.mock('@/lib/parcels/report-compute', () => ({ computeLot: vi.fn(async () => null) }));
vi.mock('@/lib/report-projection/settings-sha', async (orig) => ({
  ...(await orig<typeof import('@/lib/report-projection/settings-sha')>()),
  readCurrentSettingsSha: vi.fn(async () => 'S-CUR'),
}));
vi.mock('@/lib/entitlements', async (orig) => {
  const real = await orig<typeof import('@/lib/entitlements')>();
  return { ...real, openReport: vi.fn(real.openReport) };
});

import { getCurrentUserContext } from '@/lib/auth/get-user-context';
import { withRateLimit } from '@/lib/auth/rate-limit';
import { openReport } from '@/lib/entitlements';
import { computeLot, type ComputedLot } from '@/lib/parcels/report-compute';
import { CURRENT_SEED_SHAS } from '@/lib/report-projection/seed-shas';
import { CURRENT_BUILDING_TYPES_SHA } from '@/lib/report-projection/settings-sha';
import { GET, POST, DELETE } from '@/app/api/parcels/tracked/route';
import { pageOptions, RECORD_SHAPE_SHA, type StoredRow, type LotStamp } from '@/lib/report-projection/project';
import type { RecordRow } from '@/lib/report-projection/read-stored';
import { makeStoredScenarioRow, makeLotStamp, makeStoredParcelRow, makeReportRecordRow, makeRecordEntry, type StoredParcelRow } from './factories';

type Json = Record<string, unknown>;
const UID = '00000000-0000-0000-0000-000000000269';

// ---- scripted lots: the list row (user_tracked_lots joined to parcels and the nearby approval) and the four stored reads ----
interface Lot {
  ref: string;
  pk: number;
  number: string | null;
  street: string | null;
  nbhd: number | null;
  coa: { address: string | null; date: string } | null;
  stamp: LotStamp | null;
  rows: StoredRow[];
  throwOnRead?: boolean;
  /** ST.P1: the lot has long-form rows only (no record row): the list must not read them. */
  longFormOnly?: boolean;
}
const row = (building_type: string, field_id: string, status: string, value: string | null, extra: Partial<StoredRow> = {}): StoredRow =>
  makeStoredScenarioRow({ building_type, field_id, status, value, ...CURRENT_SEED_SHAS, settings_sha: 'S-CUR', ...extra });
/** ST.P1: the lot's field rows as its record rows (one per option type), stamped as current unless the rows carry other shas. */
const toRecords = (rows: StoredRow[]): RecordRow[] => [...new Set(rows.map((r) => r.building_type))].map((bt) => {
  const mine = rows.filter((r) => r.building_type === bt);
  const first = mine[0] as StoredRow;
  return makeReportRecordRow({
    option_key: bt, layer2_table_version: first.layer2_table_version ?? 'T1', layer2_evaluator_version: 'E1', settings_sha: first.settings_sha ?? 'S-CUR',
    catalogue_sha: first.catalogue_sha ?? '', switchboard_sha: first.switchboard_sha ?? '', building_types_sha: CURRENT_BUILDING_TYPES_SHA, shape_sha: RECORD_SHAPE_SHA,
    fields: mine.map((r) => makeRecordEntry({ id: r.field_id, status: r.status, value: r.value, unit: r.unit, reason: r.reason })),
  });
});
const upserts = (): unknown[][] => poolQuery.mock.calls.filter((c) => /INSERT INTO parcel_report_records/.test(String(c[0])));
/** Stored rows: the detached house (o1 pitched, o2 flat share building_type detached_house) and the houseplex (o3, with its unit count). */
const ROWS = (o: { pitched?: string | null; flat?: string | null; plex?: string | null; units?: string | null; unitsStatus?: string; housePermitted?: string; plexPermitted?: string | null; extra?: Partial<StoredRow> } = {}): StoredRow[] => {
  const x = o.extra ?? {};
  const out: StoredRow[] = [row('detached_house', 'permitted', o.housePermitted ?? 'permitted', null, x)];
  if (o.pitched !== null) out.push(row('detached_house', 'gfa_pitched_m2', 'computed', o.pitched ?? '248.05', x));
  if (o.flat !== null) out.push(row('detached_house', 'gfa_flat_m2', 'computed', o.flat ?? '120', x));
  if (o.plexPermitted !== null) {
    out.push(row('detached_houseplex', 'permitted', o.plexPermitted ?? 'permitted', null, x));
    if (o.plex !== null) out.push(row('detached_houseplex', 'gfa_max_m2', 'computed', o.plex ?? '300', x));
    if (o.units !== null) out.push(row('detached_houseplex', 'unit_count', o.unitsStatus ?? 'computed', o.units ?? '4', x));
  }
  return out;
};
const lot = (n: number, over: Partial<Lot> = {}): Lot => ({
  ref: `P-${n}`, pk: 100 + n, number: String(n), street: 'Test Ave', nbhd: 7, coa: { address: '20 Near St', date: '2026-10-14' },
  stamp: makeLotStamp(), rows: ROWS(), ...over,
});

interface World { lots: Lot[]; access: 'parcel_tool' | 'lead_gen' | 'none' | 'cancelled'; counted: string[] | 'all' }
let world: World;
const tracked = new Set<string>(); // the caller's rows, for the add and remove SQL

const parcelRow = (l: Lot): StoredParcelRow => makeStoredParcelRow({ id: l.pk, parcel_id: l.ref, address: l.number && l.street ? `${l.number} ${l.street}` : null });
const byRef = (ref: unknown): Lot | undefined => world.lots.find((l) => l.ref === ref);
const byPk = (pk: unknown): Lot | undefined => world.lots.find((l) => l.pk === Number(pk));
const SEARCH_SETTINGS = { rows: Object.entries({ parcel_lookup_search_per_min: '60', parcel_lookup_detail_per_min: '30', parcel_entitlement_read_per_min: '30', parcel_lookup_slow_query_ms: '500', maxbld_page_candidate_cap: '10' }).map(([variable_key, variable_value]) => ({ variable_key, variable_value })) };

function script(): void {
  poolQuery.mockImplementation(async (text: string, params: unknown[] = []) => {
    if (/FROM logic_variables WHERE variable_key = ANY/.test(text)) return SEARCH_SETTINGS;
    if (/FROM entitlements WHERE user_id = \$1 AND product = \$2/.test(text)) {
      if (params[1] === 'parcel_tool' && (world.access === 'parcel_tool' || world.access === 'cancelled')) return { rows: [{ status: world.access === 'cancelled' ? 'cancelled_pending_deletion' : 'active', trial_started_at: null }] };
      return { rows: [] };
    }
    if (/FROM entitlements WHERE user_id = \$1 AND product = 'parcel_tool'/.test(text)) {
      return { rows: [{ status: 'active', plan_key: 'basic', current_period_end: '2026-12-05T10:00:00.000Z', created_at: '2026-01-01T00:00:00.000Z', now: '2026-11-20T12:00:00.000Z' }] };
    }
    if (/SELECT DISTINCT subject_key FROM usage_events/.test(text)) {
      const refs = world.counted === 'all' ? world.lots.map((l) => l.ref) : world.counted;
      return { rows: refs.map((subject_key) => ({ subject_key })) };
    }
    if (/FROM user_tracked_lots t/.test(text)) {
      return {
        rows: world.lots.map((l) => ({
          parcel_id: l.ref, jurisdiction: 'Toronto, ON', favourite_scenario_key: null, address_number: l.number, linear_name_full: l.street,
          neighbourhood_id: l.nbhd, coa_address: l.coa?.address ?? null, coa_date: l.coa?.date ?? null,
        })),
      };
    }
    if (/FROM parcels WHERE parcel_id/.test(text)) {
      const l = byRef(params[0]);
      if (l?.throwOnRead) throw new Error('stored read failed');
      return { rows: l ? [parcelRow(l)] : [] };
    }
    if (/FROM bylaw_resolution_lot_stamps/.test(text)) { const l = byPk(params[0]); return { rows: l?.stamp ? [l.stamp] : [] }; }
    if (/AS read_at/.test(text)) return { rows: [{ read_at: '2026-11-29T12:00:00.000Z', input_stamp: null }] };
    if (/FROM parcel_report_records WHERE parcel_pk/.test(text)) { const l = byPk(params[0]); return { rows: l && !l.longFormOnly ? toRecords(l.rows) : [] }; }
    if (/FROM parcel_maxbld_scenarios/.test(text)) throw new Error('the list must not read the long form');
    if (/FROM logic_variables WHERE variable_key = \$1/.test(text)) return { rows: [{ variable_value: '5000' }] };
    if (/set_config\('lock_timeout'/.test(text) || /pg_advisory_xact_lock/.test(text)) return { rows: [{}] };
    if (/INSERT INTO parcel_report_records/.test(text)) return { rows: [], rowCount: 1 };
    if (/SELECT 1 FROM parcels WHERE parcel_id = \$1/.test(text)) return { rows: byRef(params[0]) ? [{ '?column?': 1 }] : [], rowCount: byRef(params[0]) ? 1 : 0 };
    if (/INSERT INTO user_tracked_lots/.test(text)) {
      const key = String(params[1]);
      if (tracked.has(key)) return { rows: [], rowCount: 0 };
      tracked.add(key);
      return { rows: [{ parcel_id: key }], rowCount: 1 };
    }
    if (/DELETE FROM user_tracked_lots/.test(text)) {
      const had = tracked.delete(String(params[1]));
      return { rows: [], rowCount: had ? 1 : 0 };
    }
    throw new Error(`unexpected pool query: ${text}`);
  });
}

const req = (method: string, body?: unknown): NextRequest => ({
  url: 'https://x.test/api/parcels/tracked', method, nextUrl: { pathname: '/api/parcels/tracked' }, headers: { get: () => null },
  json: async () => body,
} as unknown as NextRequest);
const getList = async (): Promise<{ status: number; data: { lots: Json[]; count: number; jurisdiction: string | null } }> => {
  const res = await GET(req('GET'));
  const j = (await res.json()) as { data: { lots: Json[]; count: number; jurisdiction: string | null } };
  return { status: res.status, data: j.data };
};
const one = async (): Promise<Json> => (await getList()).data.lots[0]!;
/** The stored reads made: the stored read's parcels statement, not the POST's existence check (SELECT 1). */
const storedReads = (): number => poolQuery.mock.calls.filter((c) => /FROM parcels WHERE parcel_id/.test(String(c[0])) && !/SELECT 1 FROM parcels/.test(String(c[0]))).length;

beforeEach(() => {
  vi.clearAllMocks();
  poolQuery.mockReset();
  tracked.clear();
  live.on = true;
  world = { lots: [lot(1)], access: 'parcel_tool', counted: 'all' };
  vi.mocked(getCurrentUserContext).mockResolvedValue({ uid: UID, subscription_status: null } as never);
  script();
});

describe('V verbs', () => {
  it('GET answers 200 with the envelope; the list SQL is scoped by the session uid and ordered newest first', async () => {
    world.lots = [lot(3), lot(2), lot(1)];
    const r = await getList();
    expect(r.status).toBe(200);
    expect(r.data.count).toBe(3);
    expect(r.data.jurisdiction).toBe('Toronto, ON');
    expect(r.data.lots.map((l) => l.parcelId)).toEqual(['P-3', 'P-2', 'P-1']);
    const list = poolQuery.mock.calls.find((c) => /FROM user_tracked_lots t/.test(String(c[0])))!;
    expect(String(list[0])).toMatch(/WHERE t\.user_id = \$1/);
    expect(String(list[0])).toMatch(/ORDER BY t\.created_at DESC/);
    expect((list[1] as unknown[])[0]).toBe(UID);
  });
  it('POST adds the lot; POST twice is one row and both answer 200', async () => {
    const a = await POST(req('POST', { parcel_id: 'P-1' }));
    const b = await POST(req('POST', { parcel_id: 'P-1' }));
    expect([a.status, b.status]).toEqual([200, 200]);
    expect([...tracked]).toEqual(['P-1']);
    const ins = poolQuery.mock.calls.find((c) => /INSERT INTO user_tracked_lots/.test(String(c[0])))!;
    expect(String(ins[0])).toMatch(/ON CONFLICT DO NOTHING/);
    expect(ins[1]).toEqual([UID, 'P-1']); // the parcel id only: no jurisdiction, no scenario key from the body
  });
  it('POST an unknown lot is 404 and writes nothing', async () => {
    const res = await POST(req('POST', { parcel_id: 'P-404' }));
    expect(res.status).toBe(404);
    expect(tracked.size).toBe(0);
  });
  it('DELETE removes the row; DELETE of an absent row is 200', async () => {
    await POST(req('POST', { parcel_id: 'P-1' }));
    const a = await DELETE(req('DELETE', { parcel_id: 'P-1' }));
    const b = await DELETE(req('DELETE', { parcel_id: 'P-1' }));
    expect([a.status, b.status]).toEqual([200, 200]);
    expect(tracked.size).toBe(0);
  });
});

describe('L the largest pick', () => {
  it('the houseplex strictly largest: its size, its option id and the stored unit count', async () => {
    const l = await one();
    expect([l.optionId, l.optionUnits, l.maxBuild]).toEqual(['o3', 4, '3,229 sq ft · 300 m²']);
  });
  it('a tie between o1 and o2 with nothing larger goes to o1 (report order)', async () => {
    world.lots = [lot(1, { rows: ROWS({ pitched: '248.05', flat: '248.05', plexPermitted: null }) })];
    const l = await one();
    expect([l.optionId, l.optionUnits, l.maxBuild]).toEqual(['o1', null, '2,670 sq ft · 248 m²']);
  });
  it('a hidden option is never picked even if it is larger', async () => {
    world.lots = [lot(1, { rows: ROWS({ plexPermitted: 'not_permitted', plex: '900' }) })];
    expect((await one()).optionId).toBe('o1');
  });
  it('a not-evaluated option (no permitted row) is never picked', async () => {
    world.lots = [lot(1, { rows: ROWS({ plexPermitted: null }).concat([row('detached_houseplex', 'gfa_max_m2', 'computed', '900')]) })];
    expect((await one()).optionId).toBe('o1');
  });
  it.each([['0', 'computed'], ['4', 'not_evaluated'], [null, 'computed']])('a houseplex pick whose unit count is %s (%s) sends the three fields null and warns once', async (units, unitsStatus) => {
    world.lots = [lot(1, { rows: ROWS({ units, unitsStatus }) })];
    const l = await one();
    expect([l.optionId, l.optionUnits, l.maxBuild]).toEqual([null, null, null]);
    expect(logWarn).toHaveBeenCalledTimes(1);
    expect(JSON.stringify(logWarn.mock.calls[0])).toContain('P-1');
  });
});

describe('S source C: the stored page only', () => {
  it('maxBuild equals the stored value through the report formatter; the lookup page shows the same two numbers for that option', async () => {
    const l = await one();
    // o3 size 300 m2: the page's o3.size.value "3,229" (sq ft) and o3.size.m2 "300 m²" (the formatter pins of customer-report-read.logic.test.ts)
    expect(l.maxBuild).toBe('3,229 sq ft · 300 m²');
  });
  it('the compute entry is never called, for a lot with rows and a lot without', async () => {
    world.lots = [lot(1), lot(2, { rows: [], stamp: makeLotStamp() })];
    await getList();
    expect(vi.mocked(computeLot)).not.toHaveBeenCalled();
  });
});

describe('E empty slots', () => {
  const nulls = (l: Json): unknown[] => [l.optionId, l.optionUnits, l.maxBuild];
  it('no stored rows: null, 200', async () => {
    world.lots = [lot(1, { rows: [] })];
    const r = await getList();
    expect(r.status).toBe(200);
    expect(nulls(r.data.lots[0]!)).toEqual([null, null, null]);
  });
  it('an out-of-date record: null', async () => {
    world.lots = [lot(1, { rows: ROWS({ extra: { catalogue_sha: 'f'.repeat(64) } }) })];
    expect(nulls(await one())).toEqual([null, null, null]);
  });
  it('a gated lot: null', async () => {
    world.lots = [lot(1, { stamp: makeLotStamp({ lot_gate: 'under_min_area' }), rows: [] })];
    expect(nulls(await one())).toEqual([null, null, null]);
  });
  it('the switch off: every lot null and no stored read at all', async () => {
    live.on = false;
    world.lots = [lot(1), lot(2)];
    const r = await getList();
    expect(r.data.lots.map(nulls)).toEqual([[null, null, null], [null, null, null]]);
    expect(storedReads()).toBe(0);
  });
});

describe('F one failing lot', () => {
  it('the third of five throws: that lot null, one logError naming it, 200, the other four keep their values', async () => {
    world.lots = [1, 2, 3, 4, 5].map((n) => lot(n, n === 3 ? { throwOnRead: true } : {}));
    const r = await getList();
    expect(r.status).toBe(200);
    expect(r.data.lots.map((l) => l.maxBuild)).toEqual(['3,229 sq ft · 300 m²', '3,229 sq ft · 300 m²', null, '3,229 sq ft · 300 m²', '3,229 sq ft · 300 m²']);
    expect(logError).toHaveBeenCalledTimes(1);
    expect(JSON.stringify(logError.mock.calls[0])).toContain('P-3');
  });
  it("the list's own query failing is a 500 with no raw error text", async () => {
    poolQuery.mockImplementation(async (text: string, params: unknown[] = []) => {
      if (/FROM user_tracked_lots t/.test(text)) throw new Error('relation "user_tracked_lots" secret detail');
      if (/FROM entitlements WHERE user_id = \$1 AND product = \$2/.test(text)) return params[1] === 'parcel_tool' ? { rows: [{ status: 'active', trial_started_at: null }] } : { rows: [] };
      if (/FROM logic_variables WHERE variable_key = ANY/.test(text)) return SEARCH_SETTINGS;
      throw new Error(`unexpected pool query: ${text}`);
    });
    const res = await GET(req('GET'));
    expect(res.status).toBe(500);
    expect(JSON.stringify(await res.json())).not.toContain('secret detail');
  });
});

describe('A no address', () => {
  it('a lot whose number and street are empty sends address null and stays in the list with its other fields', async () => {
    world.lots = [lot(1, { number: null, street: '  ' })];
    const l = await one();
    expect(l.address).toBeNull();
    expect(l.parcelId).toBe('P-1');
    expect(l.maxBuild).toBe('3,229 sq ft · 300 m²');
  });
});

describe('N names lock', () => {
  // Lands with the phone commit, which creates the content file (plan M5). The key is tracked.option_name_<id>: the content schema needs a dotted key
  // (screen-data.schema.json content propertyNames), so the bare option_name_<id> of the server commit's note gains the page prefix.
  it('every option id of pageOptions() has a name string in the Tracked Lots content file', () => {
    const content = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'scripts/surfaces/parcel_product/F17/surfaces/mobile_tracked_lots.content.json'), 'utf8')) as Record<string, unknown>;
    expect(pageOptions().length).toBeGreaterThan(0);
    for (const o of pageOptions()) expect([o.id, typeof content[`tracked.option_name_${o.id}`]]).toEqual([o.id, 'string']);
  });
});

describe('C the CoA slot, legacy keys and the nearby approval', () => {
  it('maxCoaBuild is null and no legacy key is sent', async () => {
    const l = await one();
    expect(l.maxCoaBuild).toBeNull();
    expect(Object.keys(l).sort()).toEqual(['address', 'maxBuild', 'maxCoaBuild', 'nearbyCoa', 'optionId', 'optionUnits', 'parcelId']);
    const body = JSON.stringify(l);
    for (const k of ['maxBuildGfaSqm', 'maxCoaBuildGfaSqm', 'freshness', 'fields', 'stored_status', 'lineage']) expect(body).not.toContain(k);
  });
  it('found: the address and the date "14 Oct 2026"', async () => {
    expect((await one()).nearbyCoa).toEqual({ status: 'found', address: '20 Near St', date: '14 Oct 2026' });
  });
  it('found with no address: status found, address null', async () => {
    world.lots = [lot(1, { coa: { address: null, date: '2026-09-02' } })];
    expect((await one()).nearbyCoa).toEqual({ status: 'found', address: null, date: '2 Sep 2026' });
  });
  it('none: a neighbourhood with no approval', async () => {
    world.lots = [lot(1, { coa: null })];
    expect((await one()).nearbyCoa).toEqual({ status: 'none', address: null, date: null });
  });
  it('not_evaluated: no neighbourhood', async () => {
    world.lots = [lot(1, { nbhd: null, coa: null })];
    expect((await one()).nearbyCoa).toEqual({ status: 'not_evaluated', address: null, date: null });
  });
  it('the approval SQL takes the decision lists as one array parameter and the newest decided, not future-dated row', async () => {
    await getList();
    const sql = String(poolQuery.mock.calls.find((c) => /FROM user_tracked_lots t/.test(String(c[0])))![0]);
    expect(sql).toMatch(/LEFT JOIN LATERAL/);
    expect(sql).toMatch(/= ANY\(\$2::text\[\]\)/);
    expect(sql).toMatch(/decision_date IS NOT NULL/);
    expect(sql).toMatch(/decision_date <= CURRENT_DATE/);
    expect(sql).toMatch(/ORDER BY a\.decision_date DESC, a\.application_number DESC\s+LIMIT 1/);
  });
});

describe('M the meter', () => {
  it('openReport is never called by GET, POST or DELETE', async () => {
    await getList();
    await POST(req('POST', { parcel_id: 'P-1' }));
    await DELETE(req('DELETE', { parcel_id: 'P-1' }));
    expect(vi.mocked(openReport)).not.toHaveBeenCalled();
  });
  it('an at-limit user: an uncounted lot sends null and gets no stored read; the counted lot keeps its size', async () => {
    world.lots = [lot(1), lot(2)];
    world.counted = ['P-1'];
    const r = await getList();
    expect(r.data.lots.map((l) => l.maxBuild)).toEqual(['3,229 sq ft · 300 m²', null]);
    expect(storedReads()).toBe(1);
  });
  it('a lot counted only in an earlier window (not in this window) sends null, no stored read', async () => {
    world.counted = [];
    expect((await one()).maxBuild).toBeNull();
    expect(storedReads()).toBe(0);
  });
  it('an uncounted lot tracked by POST sends null, no stored read', async () => {
    world.counted = [];
    await POST(req('POST', { parcel_id: 'P-1' }));
    expect((await one()).maxBuild).toBeNull();
    expect(storedReads()).toBe(0);
  });
  it('the rate limit uses its own bucket and the entitlement read setting, on every verb', async () => {
    await getList();
    await POST(req('POST', { parcel_id: 'P-1' }));
    await DELETE(req('DELETE', { parcel_id: 'P-1' }));
    const calls = vi.mocked(withRateLimit).mock.calls.map((c) => c[1] as { key: string; limit: number });
    expect(calls.map((c) => c.key)).toEqual([`parcels-tracked:${UID}`, `parcels-tracked:${UID}`, `parcels-tracked:${UID}`]);
    expect(calls.every((c) => c.limit === 30)).toBe(true);
  });
});

describe('R ST.P1 trigger 2: the track POST makes the record current (task-265, plan R6)', () => {
  const computed = (l: Lot): ComputedLot => ({
    response: { page: 'v21', values: {}, hidden: [], not_evaluated: [] }, parcel_pk: l.pk, stamp: makeLotStamp(),
    rows: l.rows.map((r) => ({ ...r, content_sha: `c-${r.building_type}-${r.field_id}` })), inputs: { read_at: '2026-11-29T12:00:00.000Z', input_stamp: null },
  });
  it('a counted lot with a current record: the POST computes nothing and writes no record', async () => {
    const res = await POST(req('POST', { parcel_id: 'P-1' }));
    expect(res.status).toBe(200);
    expect(vi.mocked(computeLot)).not.toHaveBeenCalled();
    expect(upserts()).toEqual([]);
  });
  it('a counted lot with no record: one compute, then one upsert per stored type, after the row insert', async () => {
    const l = lot(1, { longFormOnly: true });
    world.lots = [l];
    vi.mocked(computeLot).mockResolvedValueOnce(computed(l));
    const res = await POST(req('POST', { parcel_id: 'P-1' }));
    expect(res.status).toBe(200);
    expect(vi.mocked(computeLot)).toHaveBeenCalledTimes(1);
    expect(upserts().map((c) => (c[1] as unknown[])[1])).toEqual(['detached_house', 'detached_houseplex']);
    const order = poolQuery.mock.calls.map((c) => String(c[0]));
    expect(order.findIndex((t) => /INSERT INTO user_tracked_lots/.test(t))).toBeLessThan(order.findIndex((t) => /INSERT INTO parcel_report_records/.test(t)));
  });
  it('a lot not counted in the caller\'s window: the row is inserted, nothing is computed or stored', async () => {
    world.lots = [lot(1, { longFormOnly: true })];
    world.counted = [];
    const res = await POST(req('POST', { parcel_id: 'P-1' }));
    expect(res.status).toBe(200);
    expect([...tracked]).toEqual(['P-1']);
    expect(vi.mocked(computeLot)).not.toHaveBeenCalled();
    expect(upserts()).toEqual([]);
  });
  it('a failed store still answers the POST 200, logged, and the meter is untouched', async () => {
    world.lots = [lot(1, { longFormOnly: true })];
    vi.mocked(computeLot).mockRejectedValueOnce(new Error('compute down'));
    const res = await POST(req('POST', { parcel_id: 'P-1' }));
    expect(res.status).toBe(200);
    expect(logError).toHaveBeenCalledTimes(1);
    expect(JSON.stringify(logError.mock.calls[0])).toContain('record_ensure');
    expect(vi.mocked(openReport)).not.toHaveBeenCalled();
  });
  it('the switch off: the POST adds the row and calls no record read or compute', async () => {
    live.on = false;
    await POST(req('POST', { parcel_id: 'P-1' }));
    expect(vi.mocked(computeLot)).not.toHaveBeenCalled();
    expect(poolQuery.mock.calls.filter((c) => /parcel_report_records/.test(String(c[0])))).toEqual([]);
  });
  it('a lot with only long-form rows reads Not yet evaluated: no size (card 3\'s own empty slot)', async () => {
    world.lots = [lot(1, { longFormOnly: true })];
    const l = await one();
    expect([l.optionId, l.optionUnits, l.maxBuild]).toEqual([null, null, null]);
  });
});
