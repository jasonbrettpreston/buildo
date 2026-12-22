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
//   O  dated 2026-12-09 (task-531 C1, PLAN-531-v3 section 3; RR-0967, operator, verbatim: "A lot with no favorite is option 1"; the L text above is kept
//      as history, its describe is replaced): a lot with no favourite, or whose favourite cannot be drawn, reads Option 1 (pageOptionIds()[0], o1, the
//      phone's TRACKED_OPTION_ONE) with Option 1's size when the formatter accepts it, else o1 with no size, also when a larger option is shown; with no
//      lineage (switch off, miss, stale, gated, uncounted, throw) the row is the favourite when it is a page option without a unit count, else o1, both
//      with no size. The E, P, S, F, A, M and R cases below are re-pinned to this rule (the default lot's Option 1 is 2,670 sq ft, its largest 3,229).
//   S  source C (RR-0543): maxBuild is the stored value through the report's own formatter and factor, the same numbers the lookup route's page
//      shows; the compute entry is never called by a list load.
//   E  empty: no stored rows, an out-of-date record, a gated lot, and every lot while the switch is off send Option 1 with no size (optionId o1,
//      optionUnits and maxBuild null; task-531, RR-0967; review round 1 fix out-code-review-p3#4, prior: "send the three fields null"); with the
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
// MF-106 (task-484 commit 4; RR-0641, RR-0652, RR-0661 A1, RR-0662 item 1; plan folds 8 and 9): the heart's write path and the favourite row.
//   H  PATCH { parcel_id, favourite }: 401, 403, 429, 400 (bad JSON, an unknown key, a missing favourite, an option outside the page's closed list,
//      an over-length id), 404 for a lot the caller does not track, 200 set and 200 clear with the body { parcel_id, favourite } built by ok(),
//      a same-value write is 200, a forced query throw is 500 with no raw text, the meter is never touched; one UPDATE ... RETURNING scoped by the
//      session uid; the closed list is every option section of the page table.
//   L  favourite (fold 8, RR-0539 Q-A, RR-0542): a set favourite that is still drawn is the row's option (its size when stored, else the name with no
//      size); a later-hidden favourite falls back to the largest; a key that is no page option is sent as null; GET sends `favourite` per lot.
//   P  a pre-widening record (stamped with an earlier record shape) is never served: no size.
// MF-157 (task-569, McAdopt card 11, ADOPT.STORED; PLAN-569-v3 sections 3.3, 3.4 and 5 T1, P1, P2, P8; RR-1268, RR-1286 item 4), dated 2026-12-22: the
//   saved concept. The PATCH body gains concept (a media asset id, or null; omitted reads as null); the order of checks is gate, strict body, the option
//   and a concept with no option (400 INVALID_CONCEPT), ownership (404 before any record read), the served check (409 REPORT_NOT_CURRENT with no current
//   stored record, 400 INVALID_CONCEPT for a concept the report does not select for that option), then the write; the 200 body and each list lot carry
//   concept (null under a null favourite). readOrComputeLot is a partial module mock that keeps the real function unless an arm scripts it.
// MF-148 (task-560 C3, PLAN-560-v2 section 3.4a; RR-1270 item 4, RR-1301), dated 2026-12-22: a favourite not in the page table's ready list is not
//   drawn: the row falls back to Option 1 (with lineage and without); the stored favourite is untouched.
import { describe, it, expect, beforeEach, vi } from 'vitest';
import type { NextRequest } from 'next/server';
import fs from 'node:fs';
import path from 'node:path';

const live = vi.hoisted(() => ({ on: false }));
vi.mock('@/lib/surfaces/maxbld-web', async (orig) => ({
  ...(await orig<typeof import('@/lib/surfaces/maxbld-web')>()),
  // Dated 2026-12-21 (task-556, MF-144; RR-1259 item 3 read as the switch split, the route grounder ruling of 2026-12-21): the report data read has its own switch; prior getter: MAXBLD_WEB_LIVE.
  get MAXBLD_REPORT_DATA_LIVE(): boolean { return live.on; },
}));
const poolQuery = vi.fn();
// task-506 (MF-110 stage 2), dated 2026-12-04, prior mock: the pool with query only. The customer record read now also reads the neighbours answer on
// its own client of the pool (read-stored.ts ownClientTransaction: connect, BEGIN, the time limit, REACH_SQL, COMMIT), never inside withTransaction.
vi.mock('@/lib/db/client', () => ({
  pool: { query: (...a: unknown[]) => poolQuery(...a), connect: async () => ({ query: (...a: unknown[]) => poolQuery(...a), release: () => undefined }) },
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
// MF-157 T1: readOrComputeLot is the real function unless an arm scripts it (a partial module mock; every other export is real).
vi.mock('@/lib/parcels/report-record', async (orig) => {
  const real = await orig<typeof import('@/lib/parcels/report-record')>();
  return { ...real, readOrComputeLot: vi.fn(real.readOrComputeLot) };
});
vi.mock('@/lib/entitlements', async (orig) => {
  const real = await orig<typeof import('@/lib/entitlements')>();
  return { ...real, openReport: vi.fn(real.openReport) };
});

import { getCurrentUserContext } from '@/lib/auth/get-user-context';
import { withRateLimit } from '@/lib/auth/rate-limit';
import { openReport } from '@/lib/entitlements';
import { computeLot, type ComputedLot } from '@/lib/parcels/report-compute';
import { readOrComputeLot } from '@/lib/parcels/report-record';
import { noLineagePick } from '@/lib/parcels/tracked';
import { CURRENT_SEED_SHAS } from '@/lib/report-projection/seed-shas';
import { CURRENT_BUILDING_TYPES_SHA } from '@/lib/report-projection/settings-sha';
import { GET, POST, DELETE, PATCH } from '@/app/api/parcels/tracked/route';
import { FAVOURITE_OPTIONS } from '@/lib/parcels/tracked';
import { TRACKED_OPTION_ONE } from '../../mobile/src/lib/trackedLots'; // task-531 T1-O6 (F14): the phone's Option 1 id; review round 1 fix out-code-review-p3#1: the named export (the red run is saved, c1-src-red-lines.txt; prior: a namespace import with a double cast)
import { pageOptions, pageOptionIds, RECORD_SHAPE_SHA, type StoredRow, type LotStamp } from '@/lib/report-projection/project';
import reportPage from '../../scripts/surfaces/_schema/report-page.json';
import type { RecordRow } from '@/lib/report-projection/read-stored';
import { makeStoredScenarioRow, makeRecordInputs, makeLotStamp, makeStoredParcelRow, makeReportRecordRow, makeRecordEntry, neighboursPoolAnswer, type StoredParcelRow } from './factories';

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
  /** MF-106: the caller's stored favourite_scenario_key. */
  favourite?: string | null;
  /** MF-106 fold 8: the record shape the lot's record rows were stamped with (default the current one). */
  shape?: string;
  /** MF-157: the caller's stored saved_concept_asset_id. */
  concept?: string | null;
}
const row = (building_type: string, field_id: string, status: string, value: string | null, extra: Partial<StoredRow> = {}): StoredRow =>
  makeStoredScenarioRow({ building_type, field_id, status, value, ...CURRENT_SEED_SHAS, settings_sha: 'S-CUR', ...extra });
/** ST.P1: the lot's field rows as its record rows (one per option type), stamped as current unless the rows carry other shas. */
const toRecords = (rows: StoredRow[], shape: string = RECORD_SHAPE_SHA): RecordRow[] => [...new Set(rows.map((r) => r.building_type))].map((bt) => {
  const mine = rows.filter((r) => r.building_type === bt);
  const first = mine[0] as StoredRow;
  return makeReportRecordRow({
    option_key: bt, layer2_table_version: first.layer2_table_version ?? 'T1', layer2_evaluator_version: 'E1', settings_sha: first.settings_sha ?? 'S-CUR',
    catalogue_sha: first.catalogue_sha ?? '', switchboard_sha: first.switchboard_sha ?? '', building_types_sha: CURRENT_BUILDING_TYPES_SHA, shape_sha: shape,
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
const favourites = new Map<string, string | null>(); // MF-106: the favourite the PATCH wrote, per tracked lot
const concepts = new Map<string, string | null>(); // MF-157: the concept the PATCH wrote, per tracked lot
/** MF-157 T1: the media_assets rows the served check reads (PICTURES_SQL), per arm. */
let media: Array<{ asset_id: string; scenario_key: string; role: string; rule: Record<string, unknown> | null; position: number; alt: string; path: string }> = [];

const parcelRow = (l: Lot): StoredParcelRow => makeStoredParcelRow({ id: l.pk, parcel_id: l.ref, address: l.number && l.street ? `${l.number} ${l.street}` : null });
const byRef = (ref: unknown): Lot | undefined => world.lots.find((l) => l.ref === ref);
const byPk = (pk: unknown): Lot | undefined => world.lots.find((l) => l.pk === Number(pk));
const SEARCH_SETTINGS = { rows: Object.entries({ parcel_lookup_search_per_min: '60', parcel_lookup_detail_per_min: '30', parcel_entitlement_read_per_min: '30', parcel_lookup_slow_query_ms: '500', maxbld_page_candidate_cap: '10' }).map(([variable_key, variable_value]) => ({ variable_key, variable_value })) };

function script(): void {
  poolQuery.mockImplementation(async (text: string, params: unknown[] = []) => {
    // task-506: the neighbours read of the record path (no settings stored: Not yet available, nothing thrown or logged); prior script: without this line.
    const nb = neighboursPoolAnswer(text, params);
    if (nb) return nb;
    // task-520 (MF-125 C1), dated 2026-12-11: the record path also reads the lot's stored by-law results (the customer read, bylaws: true); none stored here, so
    // nothing is thrown or logged; prior script: without this line (Files line widened by the lane under grounder Sonnet-Files-G520, trap 7).
    if (/NULL::text AS option/.test(text)) return { rows: [] };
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
          parcel_id: l.ref, jurisdiction: 'Toronto, ON', favourite_scenario_key: l.favourite ?? null, saved_concept_asset_id: l.concept ?? null, address_number: l.number, linear_name_full: l.street,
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
    if (/FROM parcel_report_records WHERE parcel_pk/.test(text)) { const l = byPk(params[0]); return { rows: l && !l.longFormOnly ? toRecords(l.rows, l.shape) : [] }; }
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
    // MF-157 T1: the ownership check of a concept write, and the served check's one media read (the concept role, the option keys)
    if (/SELECT 1 FROM user_tracked_lots WHERE user_id = \$1 AND parcel_id = \$2/.test(text)) return tracked.has(String(params[1])) ? { rows: [{ '?column?': 1 }], rowCount: 1 } : { rows: [], rowCount: 0 };
    if (/FROM media_assets WHERE kind = 'report_image'/.test(text)) {
      const keys = (params[0] as string[]) ?? [];
      const roles = (params[1] as string[]) ?? [];
      return { rows: media.filter((m) => keys.includes(m.scenario_key) && roles.includes(m.role)) };
    }
    // P8 (MF-157, dated 2026-12-22; prior fake: three params, the row without saved_concept_asset_id): the UPDATE stores and returns the concept
    if (/UPDATE user_tracked_lots SET favourite_scenario_key/.test(text)) {
      const key = String(params[1]);
      if (!tracked.has(key)) return { rows: [], rowCount: 0 };
      favourites.set(key, (params[2] as string | null) ?? null);
      concepts.set(key, (params[3] as string | null) ?? null);
      return { rows: [{ parcel_id: key, favourite_scenario_key: params[2] ?? null, saved_concept_asset_id: params[3] ?? null }], rowCount: 1 };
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
  favourites.clear();
  concepts.clear();
  media = [];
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

// task-531 C1 (dated 2026-12-09; RR-0967): describe 'L the largest pick' is replaced by describe O. Each removed case and the case that covers it: the
// houseplex largest and Option 4 larger (L MF-106) by T1-O1; the o1/o2 tie by T1-O1; hidden and not evaluated by T1-O2; the unit-count warning by T1-O7.
describe('O Option 1 when there is no favourite (RR-0967)', () => {
  const pick = (l: Json): unknown[] => [l.optionId, l.optionUnits, l.maxBuild];
  const O1_SIZE = '2,670 sq ft · 248 m²';
  it('T1-O1 no favourite, a larger houseplex or Option 4 stored: o1 with Option 1 size', async () => {
    expect(pick(await one())).toEqual(['o1', null, O1_SIZE]);
    world.lots = [lot(1, { rows: ROWS().concat([row('house_with_secondary_suite', 'permitted', 'permitted', null), row('house_with_secondary_suite', 'gfa_max_m2', 'computed', '400')]) })];
    expect(pick(await one())).toEqual(['o1', null, O1_SIZE]);
    world.lots = [lot(1, { rows: ROWS({ pitched: '248.05', flat: '248.05', plexPermitted: null }) })];
    expect(pick(await one())).toEqual(['o1', null, O1_SIZE]);
  });
  it('T1-O2 no favourite, Option 1 hidden or not evaluated beside a larger shown option: o1 with no size, and GET answers 200', async () => {
    world.lots = [lot(1, { rows: ROWS({ housePermitted: 'not_permitted' }) })];
    const hidden = await getList();
    expect(hidden.status).toBe(200);
    expect(pick(hidden.data.lots[0]!)).toEqual(['o1', null, null]);
    world.lots = [lot(1, { rows: ROWS({ pitched: null }) })];
    const unevaluated = await getList();
    expect(unevaluated.status).toBe(200);
    expect(pick(unevaluated.data.lots[0]!)).toEqual(['o1', null, null]);
  });
  it('T1-O3 no favourite and no stored read: o1, units and size null', async () => {
    live.on = false;
    expect(pick(await one())).toEqual(['o1', null, null]);
    live.on = true;
    world.lots = [lot(1, { rows: [] })];
    expect(pick(await one())).toEqual(['o1', null, null]);
  });
  it('T1-O4 a favourite with no stored read: its id with no size; a unit-count favourite gives o1', async () => {
    live.on = false;
    world.lots = [lot(1, { favourite: 'o2' })];
    expect(pick(await one())).toEqual(['o2', null, null]);
    world.lots = [lot(1, { favourite: 'o3' })];
    expect(pick(await one())).toEqual(['o1', null, null]);
  });
  it('T1-O5 a hidden favourite, or a key that is no page option: o1 with Option 1 size', async () => {
    world.lots = [lot(1, { favourite: 'o3', rows: ROWS({ plexPermitted: 'not_permitted' }) })];
    expect(pick(await one())).toEqual(['o1', null, O1_SIZE]);
    world.lots = [lot(1, { favourite: 'detached_house' })];
    expect(pick(await one())).toEqual(['o1', null, O1_SIZE]);
  });
  it('T1-O6 pageOptionIds()[0] is o1 and equals the phone TRACKED_OPTION_ONE (mobile/src/lib/trackedLots.ts)', () => {
    expect(pageOptionIds()[0]).toBe('o1');
    expect(TRACKED_OPTION_ONE).toBe(pageOptionIds()[0]);
  });
  it.each([['0', 'computed'], ['4', 'not_evaluated'], [null, 'computed']])('T1-O7 a houseplex favourite whose unit count is %s (%s): o1 and one logWarn naming the parcel and the option', async (units, unitsStatus) => {
    world.lots = [lot(1, { favourite: 'o3', rows: ROWS({ units, unitsStatus }) })];
    expect(pick(await one())).toEqual(['o1', null, O1_SIZE]);
    expect(logWarn).toHaveBeenCalledTimes(1);
    expect(JSON.stringify(logWarn.mock.calls[0])).toContain('P-1');
    expect(JSON.stringify(logWarn.mock.calls[0])).toContain('o3');
  });
});

describe('S source C: the stored page only', () => {
  it('maxBuild equals the stored value through the report formatter; the lookup page shows the same two numbers for that option', async () => {
    world.lots = [lot(1, { favourite: 'o3' })]; // task-531 C1 (RR-0967): the houseplex size is read through its favourite; the value is kept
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
  const O1 = ['o1', null, null]; // task-531 C1 (RR-0967): no size reads Option 1 with no size; prior pin [null, null, null]
  it('no stored rows: Option 1 with no size, 200', async () => {
    world.lots = [lot(1, { rows: [] })];
    const r = await getList();
    expect(r.status).toBe(200);
    expect(nulls(r.data.lots[0]!)).toEqual(O1);
  });
  it('an out-of-date record: Option 1 with no size', async () => {
    world.lots = [lot(1, { rows: ROWS({ extra: { catalogue_sha: 'f'.repeat(64) } }) })];
    expect(nulls(await one())).toEqual(O1);
  });
  it('a gated lot: Option 1 with no size', async () => {
    world.lots = [lot(1, { stamp: makeLotStamp({ lot_gate: 'under_min_area' }), rows: [] })];
    expect(nulls(await one())).toEqual(O1);
  });
  it('the switch off: every lot Option 1 with no size and no stored read at all', async () => {
    live.on = false;
    world.lots = [lot(1), lot(2)];
    const r = await getList();
    expect(r.data.lots.map(nulls)).toEqual([O1, O1]);
    expect(storedReads()).toBe(0);
  });
});

describe('F one failing lot', () => {
  it('the third of five throws: that lot null, one logError naming it, 200, the other four keep their values', async () => {
    world.lots = [1, 2, 3, 4, 5].map((n) => lot(n, n === 3 ? { throwOnRead: true } : {}));
    const r = await getList();
    expect(r.status).toBe(200);
    expect(r.data.lots.map((l) => l.maxBuild)).toEqual(['2,670 sq ft · 248 m²', '2,670 sq ft · 248 m²', null, '2,670 sq ft · 248 m²', '2,670 sq ft · 248 m²']); // task-531 C1: Option 1's size (prior 3,229 the largest)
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
    expect(l.maxBuild).toBe('2,670 sq ft · 248 m²'); // task-531 C1: Option 1's size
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
  it('MF-106 fold 8: every option section of the page (a favourite can be any of them) has a name, and the favourite label has its text', () => {
    const content = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'scripts/surfaces/parcel_product/F17/surfaces/mobile_tracked_lots.content.json'), 'utf8')) as Record<string, unknown>;
    // task-138 (MF-141 C1, dated 2026-12-20; plan 3.8, T18): the five renovation sections o9 to o13 follow o7 before o8, so a favourite can name thirteen ids; prior
    // pin ['o1', 'o2', 'o3', 'o4', 'o5', 'o6', 'o7', 'o8'].
    expect(pageOptionIds()).toEqual(['o1', 'o2', 'o3', 'o4', 'o5', 'o6', 'o7', 'o9', 'o10', 'o11', 'o12', 'o13', 'o8']);
    for (const id of pageOptionIds()) expect([id, typeof content[`tracked.option_name_${id}`]]).toEqual([id, 'string']);
    // task-531 C2 (dated 2026-12-09; RR-0974 option C: the value is its own bold Text, frame .m b; prior pin 'Your favourite: {v}'): the label is the lead
    expect(content['tracked.favourite']).toBe('Your favourite: '); // RR-0539 Q-A
    expect(content['tracked.option_one']).toBe('Option 1 · '); // RR-0967
  });
});

describe('C the CoA slot, legacy keys and the nearby approval', () => {
  it('maxCoaBuild is null and no legacy key is sent', async () => {
    const l = await one();
    expect(l.maxCoaBuild).toBeNull();
    // P1 (MF-157, dated 2026-12-22; prior pin: the eight keys without concept): + concept
    expect(Object.keys(l).sort()).toEqual(['address', 'concept', 'favourite', 'maxBuild', 'maxCoaBuild', 'nearbyCoa', 'optionId', 'optionUnits', 'parcelId']); // MF-106: + favourite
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
    expect(r.data.lots.map((l) => l.maxBuild)).toEqual(['2,670 sq ft · 248 m²', null]); // task-531 C1: Option 1's size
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
    rows: l.rows.map((r) => ({ ...r, content_sha: `c-${r.building_type}-${r.field_id}` })), inputs: makeRecordInputs({ read_at: '2026-11-29T12:00:00.000Z' }),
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
    expect([l.optionId, l.optionUnits, l.maxBuild]).toEqual(['o1', null, null]); // task-531 C1 (RR-0967): Option 1 with no size
  });
});

describe('H MF-106 the heart write path: PATCH { parcel_id, favourite } (task-484 commit 4, fold 9)', () => {
  const patch = (body: unknown) => PATCH(req('PATCH', body));
  const updates = (): unknown[][] => poolQuery.mock.calls.filter((c) => /UPDATE user_tracked_lots/.test(String(c[0])));
  beforeEach(() => { tracked.add('P-1'); });
  it('the closed list is every option section of the page table, in page order', () => {
    const ids = (reportPage as unknown as { sections: Array<{ id: string; kind: string }> }).sections.filter((s) => s.kind === 'option').map((s) => s.id);
    expect([...FAVOURITE_OPTIONS]).toEqual(ids);
    expect(Object.isFrozen(FAVOURITE_OPTIONS)).toBe(true);
  });
  it('200 set: one UPDATE ... RETURNING scoped by the session uid; the body is { parcel_id, favourite } in the ok() envelope', async () => {
    const res = await patch({ parcel_id: 'P-1', favourite: 'o2' });
    expect(res.status).toBe(200);
    // P2 (MF-157, dated 2026-12-22; prior pins: the body { parcel_id, favourite } and params [UID, 'P-1', 'o2']): + concept null, a fourth param
    expect(await res.json()).toEqual({ data: { parcel_id: 'P-1', favourite: 'o2', concept: null }, error: null, meta: null });
    expect(updates()).toHaveLength(1);
    const [sql, params] = updates()[0]!;
    expect(String(sql)).toMatch(/WHERE user_id = \$1 AND parcel_id = \$2\s+RETURNING/);
    expect(params).toEqual([UID, 'P-1', 'o2', null]);
    expect(favourites.get('P-1')).toBe('o2');
  });
  it('200 clear: favourite null writes null', async () => {
    const res = await patch({ parcel_id: 'P-1', favourite: null });
    expect(res.status).toBe(200);
    // P2 (MF-157, dated 2026-12-22; prior pins: { parcel_id, favourite: null } and [UID, 'P-1', null])
    expect((await res.json()).data).toEqual({ parcel_id: 'P-1', favourite: null, concept: null });
    expect(updates()[0]![1]).toEqual([UID, 'P-1', null, null]);
  });
  it('a same-value write returns the row and answers 200', async () => {
    const a = await patch({ parcel_id: 'P-1', favourite: 'o5' });
    const b = await patch({ parcel_id: 'P-1', favourite: 'o5' });
    expect([a.status, b.status]).toEqual([200, 200]);
  });
  it('404 for a lot the caller does not track; nothing is written', async () => {
    const res = await patch({ parcel_id: 'P-2', favourite: 'o1' });
    expect(res.status).toBe(404);
    expect(favourites.size).toBe(0);
  });
  it.each([
    ['an unknown key', { parcel_id: 'P-1', favourite: 'o1', user_id: 'x' }],
    ['a missing favourite', { parcel_id: 'P-1' }],
    ['a missing parcel id', { favourite: 'o1' }],
    ['an option outside the closed list', { parcel_id: 'P-1', favourite: 'o14' }], // task-138 (MF-141 C1, dated 2026-12-20): o9 is now a page option (Addition Back/Up); prior id 'o9'
    ['a scenario key, not a page option id', { parcel_id: 'P-1', favourite: 'detached_house' }],
    ['a number', { parcel_id: 'P-1', favourite: 1 }],
    ['an over-length id', { parcel_id: 'P'.repeat(21), favourite: 'o1' }],
    ['null', null],
  ])('400 for %s, and no UPDATE', async (_n, body) => {
    const res = await patch(body);
    expect(res.status).toBe(400);
    expect(updates()).toHaveLength(0);
  });
  it('400 for a body that is not JSON', async () => {
    const res = await PATCH({ ...req('PATCH'), json: async () => { throw new SyntaxError('bad'); } } as unknown as NextRequest);
    expect(res.status).toBe(400);
    expect(updates()).toHaveLength(0);
  });
  it('401 with no session, before any query', async () => {
    vi.mocked(getCurrentUserContext).mockResolvedValueOnce(null as never);
    const res = await patch({ parcel_id: 'P-1', favourite: 'o1' });
    expect(res.status).toBe(401);
    expect(poolQuery).not.toHaveBeenCalled();
  });
  it('403 for a no-plan account, before any write', async () => {
    world.access = 'none';
    const res = await patch({ parcel_id: 'P-1', favourite: 'o1' });
    expect(res.status).toBe(403);
    expect(updates()).toHaveLength(0);
  });
  it('429 when the rate limit refuses, in the same bucket as the other verbs', async () => {
    vi.mocked(withRateLimit).mockResolvedValueOnce({ allowed: false, remaining: 0 } as never);
    const res = await patch({ parcel_id: 'P-1', favourite: 'o1' });
    expect(res.status).toBe(429);
    expect((vi.mocked(withRateLimit).mock.calls[0]![1] as { key: string }).key).toBe(`parcels-tracked:${UID}`);
    expect(updates()).toHaveLength(0);
  });
  it('500 on a forced query throw, with no raw error text', async () => {
    const base = poolQuery.getMockImplementation()!;
    poolQuery.mockImplementation(async (text: string, params?: unknown[]) => {
      if (/UPDATE user_tracked_lots/.test(text)) throw new Error('deadlock secret detail');
      return base(text, params);
    });
    const res = await patch({ parcel_id: 'P-1', favourite: 'o1' });
    expect(res.status).toBe(500);
    expect(JSON.stringify(await res.json())).not.toContain('secret detail');
  });
  it('the meter is never touched and no record is computed or written', async () => {
    await patch({ parcel_id: 'P-1', favourite: 'o1' });
    expect(vi.mocked(openReport)).not.toHaveBeenCalled();
    expect(vi.mocked(computeLot)).not.toHaveBeenCalled();
    expect(poolQuery.mock.calls.filter((c) => /usage_events|parcel_report_records/.test(String(c[0])))).toEqual([]);
  });
  it('one logInfo with verb PATCH and the outcome', async () => {
    await patch({ parcel_id: 'P-1', favourite: 'o1' });
    expect(logInfo.mock.calls.map((c) => [(c[2] as Json).verb, (c[2] as Json).outcome])).toEqual([['PATCH', 'set']]);
  });
});

describe('L MF-106 the favourite on the row (fold 8; RR-0539 Q-A, RR-0542)', () => {
  const pick = (l: Json): unknown[] => [l.favourite, l.optionId, l.optionUnits, l.maxBuild];
  it('no favourite: favourite null and Option 1 with its size (task-531 C1, RR-0967; prior: the largest)', async () => {
    expect(pick(await one())).toEqual([null, 'o1', null, '2,670 sq ft · 248 m²']);
  });
  it('a favourite still drawn is the row option with its stored size, even when another option is larger', async () => {
    world.lots = [lot(1, { favourite: 'o1' })];
    expect(pick(await one())).toEqual(['o1', 'o1', null, '2,670 sq ft · 248 m²']);
  });
  it('a houseplex favourite sends its unit count', async () => {
    world.lots = [lot(1, { favourite: 'o3', rows: ROWS({ plex: '100' }) })];
    expect(pick(await one())).toEqual(['o3', 'o3', 4, '1,076 sq ft · 100 m²']);
  });
  // task-560 (MF-148 C3, dated 2026-12-22; RR-1270 item 4, RR-1301): o5, o6 and o8 are outside ready and hidden at every read: a favourite not in ready (Option 5) is not drawn, so the row falls back to Option 1 by the code rule; the stored favourite is kept and
  // shows again when o5 joins ready. Prior pin: 'a favourite with no stored size (Option 5) sends its id and no size', ['o5', 'o5', null, null].
  it('a favourite not in ready (Option 5) keeps its stored id and the row falls back to Option 1', async () => {
    world.lots = [lot(1, { favourite: 'o5' })];
    expect(pick(await one())).toEqual(['o5', 'o1', null, '2,670 sq ft · 248 m²']);
  });
  it('with no lineage, a favourite not in ready falls back to Option 1 and a ready favourite is kept (task-560, MF-148 C3)', () => {
    expect(noLineagePick('o5')).toEqual({ optionId: 'o1', optionUnits: null, maxBuild: null });
    expect(noLineagePick('o2')).toEqual({ optionId: 'o2', optionUnits: null, maxBuild: null });
  });
  // task-484 round 1 fix (out-code-review-p4#1, grounder Cedar-Rule-H9; dated 2026-12-01; prior case "sends its id and no size" replaced): the Option 3
  // name carries its unit count ("Houseplex ({n} Units)"), so a houseplex favourite with no usable count, no stored size, or not shown is never drawn by
  // name; it falls back to the largest, as a hidden favourite does (fold 8). With units 0 the largest is the houseplex itself, so the row has no option.
  it('a houseplex favourite whose unit count is 0 falls back to Option 1 (fe.39 never 0; no name with an empty count; task-531 C1, prior: the largest)', async () => {
    world.lots = [lot(1, { favourite: 'o3', rows: ROWS({ units: '0' }) })];
    expect(pick(await one())).toEqual(['o3', 'o1', null, '2,670 sq ft · 248 m²']);
  });
  it('a houseplex favourite with no stored size, or not evaluated, falls back to Option 1', async () => {
    world.lots = [lot(1, { favourite: 'o3', rows: ROWS({ plex: null }) })];
    expect(pick(await one())).toEqual(['o3', 'o1', null, '2,670 sq ft · 248 m²']);
    world.lots = [lot(1, { favourite: 'o3', rows: ROWS({ plexPermitted: 'not_evaluated' }) })];
    expect(pick(await one())).toEqual(['o3', 'o1', null, '2,670 sq ft · 248 m²']);
  });
  it('a favourite on a later-hidden option falls back to Option 1', async () => {
    world.lots = [lot(1, { favourite: 'o3', rows: ROWS({ plexPermitted: 'not_permitted' }) })];
    expect(pick(await one())).toEqual(['o3', 'o1', null, '2,670 sq ft · 248 m²']);
  });
  it('a stored key that is no page option is sent as null and Option 1 is picked', async () => {
    world.lots = [lot(1, { favourite: 'detached_house' })];
    expect(pick(await one())).toEqual([null, 'o1', null, '2,670 sq ft · 248 m²']);
  });
  // task-531 C1: the case 'Option 4 larger than Option 3 is the largest' is removed; T1-O1 covers it (Option 4 stored, the row reads Option 1).
  it('with the live switch off (no stored read) the favourite is still sent and is the row option with no size (task-531 C1; prior: no option)', async () => {
    live.on = false;
    world.lots = [lot(1, { favourite: 'o2' })];
    expect(pick(await one())).toEqual(['o2', 'o2', null, null]);
  });
  it('a PATCH then a GET: the row shows the written favourite', async () => {
    tracked.add('P-1');
    await PATCH(req('PATCH', { parcel_id: 'P-1', favourite: 'o2' }));
    world.lots = [lot(1, { favourite: favourites.get('P-1') ?? null })];
    expect(pick(await one())).toEqual(['o2', 'o2', null, '1,292 sq ft · 120 m²']);
  });
});

describe('P a pre-widening record is never served (fold 8)', () => {
  it('a record stamped with an earlier record shape: no size, Option 1 (task-531 C1; prior: no option)', async () => {
    world.lots = [lot(1, { shape: 'f'.repeat(64) })];
    expect([(await one()).optionId, (await one()).maxBuild]).toEqual(['o1', null]);
  });
});

describe('MF-157 T1 the saved concept: PATCH { parcel_id, favourite, concept } and the list (task-569, PLAN-569-v3 sections 3.3 and 3.4)', () => {
  const ASSET = '00000000-0000-4000-8000-000000000569';
  const OTHER_ASSET = '00000000-0000-4000-8000-000000000570';
  const O2_KEY = 'o2/detached_house/flat_or_shallow_roof';
  const FACTS = { corner: false, storeys: 3, frontage_m: 10, lot_size_m2: 300, roof: null };
  const conceptRow = (asset_id: string, position = 1) => ({ asset_id, scenario_key: O2_KEY, role: 'concept', rule: { corner: false, storeys: 3 }, position, alt: `Concept ${position}`, path: `report_image/${asset_id}.png` });
  /** A current stored record whose picture facts name the given options (readOrComputeLot with compute false, scripted once). */
  const storedWith = (facts: Record<string, typeof FACTS>) => vi.mocked(readOrComputeLot).mockResolvedValueOnce({ response: {}, source: 'stored', computeMs: null, pending: null, phases: null, picture_facts: facts } as never);
  const patch = (body: unknown) => PATCH(req('PATCH', body));
  const updates = (): unknown[][] => poolQuery.mock.calls.filter((c) => /UPDATE user_tracked_lots/.test(String(c[0])));
  const mediaReads = (): unknown[][] => poolQuery.mock.calls.filter((c) => /FROM media_assets/.test(String(c[0])));
  beforeEach(() => { tracked.add('P-1'); media = [conceptRow(ASSET, 1)]; });

  it('a concept saved with its option: 200 { parcel_id, favourite, concept }; params [UID, P-1, o2, ASSET]; the record read never computes', async () => {
    storedWith({ o2: FACTS });
    const res = await patch({ parcel_id: 'P-1', favourite: 'o2', concept: ASSET });
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ data: { parcel_id: 'P-1', favourite: 'o2', concept: ASSET }, error: null, meta: null });
    expect(updates()[0]![1]).toEqual([UID, 'P-1', 'o2', ASSET]);
    expect(concepts.get('P-1')).toBe(ASSET);
    expect(vi.mocked(readOrComputeLot)).toHaveBeenCalledWith('P-1', { compute: false });
    expect(vi.mocked(computeLot)).not.toHaveBeenCalled();
    expect(logInfo.mock.calls.map((c) => [(c[2] as Json).outcome, (c[2] as Json).concept])).toEqual([['set', true]]);
    expect(JSON.stringify(logInfo.mock.calls)).not.toContain(ASSET);
  });
  it('a concept with a null favourite: 400 INVALID_CONCEPT, no read and no UPDATE', async () => {
    const res = await patch({ parcel_id: 'P-1', favourite: null, concept: ASSET });
    expect(res.status).toBe(400);
    expect(((await res.json()) as { error: { code: string } }).error.code).toBe('INVALID_CONCEPT');
    expect(updates()).toHaveLength(0);
    expect(vi.mocked(readOrComputeLot)).not.toHaveBeenCalled();
  });
  it('a concept that is not a uuid is a 400 bad body, and no UPDATE', async () => {
    const res = await patch({ parcel_id: 'P-1', favourite: 'o2', concept: 'not-a-uuid' });
    expect(res.status).toBe(400);
    expect(updates()).toHaveLength(0);
  });
  it('an untracked lot with a concept: 404 Lot not tracked before any record read (no PICTURES_SQL, no readOrComputeLot)', async () => {
    const res = await patch({ parcel_id: 'P-2', favourite: 'o2', concept: ASSET });
    expect(res.status).toBe(404);
    expect(((await res.json()) as { error: { message: string } }).error.message).toBe('Lot not tracked');
    expect(mediaReads()).toHaveLength(0);
    expect(vi.mocked(readOrComputeLot)).not.toHaveBeenCalled();
    expect(updates()).toHaveLength(0);
    expect(logInfo.mock.calls.map((c) => (c[2] as Json).outcome)).toEqual(['not_found']);
  });
  it('a concept not in the served set of that option: 400 INVALID_CONCEPT, no UPDATE', async () => {
    storedWith({ o2: FACTS });
    const res = await patch({ parcel_id: 'P-1', favourite: 'o2', concept: OTHER_ASSET });
    expect(res.status).toBe(400);
    expect(((await res.json()) as { error: { code: string } }).error.code).toBe('INVALID_CONCEPT');
    expect(updates()).toHaveLength(0);
  });
  it('an option with no facts in the current record: 400 INVALID_CONCEPT, no UPDATE', async () => {
    storedWith({ o1: FACTS });
    const res = await patch({ parcel_id: 'P-1', favourite: 'o2', concept: ASSET });
    expect(res.status).toBe(400);
    expect(((await res.json()) as { error: { code: string } }).error.code).toBe('INVALID_CONCEPT');
    expect(updates()).toHaveLength(0);
  });
  it.each([
    ['no stored record (missing)', { rows: [] as StoredRow[] }],
    ['a record out of date after a settings change', { rows: ROWS({ extra: { settings_sha: 'S-OLD' } }) }],
    ['a lookup whose record write was skipped (long-form rows only)', { longFormOnly: true }],
  ])('%s: 409 REPORT_NOT_CURRENT, nothing written, nothing computed', async (_n, over) => {
    world.lots = [lot(1, over as Partial<Lot>)];
    const res = await patch({ parcel_id: 'P-1', favourite: 'o2', concept: ASSET });
    expect(res.status).toBe(409);
    expect(((await res.json()) as { error: { code: string } }).error.code).toBe('REPORT_NOT_CURRENT');
    expect(updates()).toHaveLength(0);
    expect(vi.mocked(computeLot)).not.toHaveBeenCalled();
    expect(logInfo.mock.calls.map((c) => (c[2] as Json).outcome)).toEqual(['no_record']);
  });
  it('the stored-record read or the concept read throws: the sanitised 500, no UPDATE, no raw text', async () => {
    vi.mocked(readOrComputeLot).mockRejectedValueOnce(new Error('record read secret detail'));
    const a = await patch({ parcel_id: 'P-1', favourite: 'o2', concept: ASSET });
    expect(a.status).toBe(500);
    expect(JSON.stringify(await a.json())).not.toContain('secret detail');
    storedWith({ o2: FACTS });
    const base = poolQuery.getMockImplementation()!;
    poolQuery.mockImplementation(async (text: string, params?: unknown[]) => {
      if (/FROM media_assets/.test(text)) throw new Error('media read secret detail');
      return base(text, params);
    });
    const b = await patch({ parcel_id: 'P-1', favourite: 'o2', concept: ASSET });
    expect(b.status).toBe(500);
    expect(JSON.stringify(await b.json())).not.toContain('secret detail');
    expect(updates()).toHaveLength(0);
  });
  it('an omitted concept writes null (the option heart clears a saved concept): params [UID, P-1, o2, null], body concept null', async () => {
    concepts.set('P-1', ASSET);
    const res = await patch({ parcel_id: 'P-1', favourite: 'o2' });
    expect(res.status).toBe(200);
    expect(((await res.json()) as { data: Json }).data).toEqual({ parcel_id: 'P-1', favourite: 'o2', concept: null });
    expect(updates()[0]![1]).toEqual([UID, 'P-1', 'o2', null]);
    expect(concepts.get('P-1')).toBeNull();
    expect(vi.mocked(readOrComputeLot)).not.toHaveBeenCalled();
  });
  it('each list lot carries concept: the stored id under a favourite, null with no favourite', async () => {
    world.lots = [lot(2, { favourite: 'o2', concept: ASSET }), lot(1, { favourite: null, concept: null })];
    const r = await getList();
    expect(r.data.lots.map((l) => [l.parcelId, l.favourite, l.concept])).toEqual([['P-2', 'o2', ASSET], ['P-1', null, null]]);
  });
  it('a stored concept under a favourite that is no longer a page option is sent as null', async () => {
    world.lots = [lot(1, { favourite: 'detached_house', concept: ASSET })];
    const l = await one();
    expect([l.favourite, l.concept]).toEqual([null, null]);
  });
});
