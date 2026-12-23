// SPEC LINK: docs/specs/03-mobile/100_mobile_parcel_cost_tool.md §3.2 (the nullable `page`); docs/specs/02-web-admin/126_maxbld_surface_standard.md §11a.7,
//            §11b.2 dated note 2026-11-11 (never a second resolver); docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-38, FE-39 (no legacy
//            value ever reaches a user), FE-27 (fe.27: parcels is a source in the closed binding set; a column the read does not select fails);
//            backlog/docs/doc-16 (McStorage policy v2: a stale record is never served).
//
// MB-44 W (task-123, 1.3) · the customer read module `readCustomerPageResponse` in src/lib/parcels/report-page.ts. Red first (Spec 08 08_agents.md:490),
// written from docs/reports/lanes/2026-11-19/BL-W/PLAN.md section 4 (T1 to T10). No database: the pool is a scripted fake, as in the tests beside this one.
//   T1 gate        MAXBLD_REPORT_DATA_LIVE false: null, and no query of any kind (task-556, dated 2026-12-21; prior: MAXBLD_WEB_LIVE)
//   T2 miss        no parcel, no stamp, table absent, no rows: null (table absent also warns once); a thrown query propagates, never a miss
//   T3 stale       rows computed against an older catalogue, switchboard or Layer 2 table: null, never the page
//   T4 current     a response buildPage and the mobile view accept; the expected values are HAND-WRITTEN, not taken from the admin producer
//   T5 gated       a gated lot is a deliberate all-not-evaluated page, not a miss
//   T6 scope       W and the shared read import no meter, entitlement, usage, consumer-lookup or admin module and write nothing; the fence is not vacuous
//   T7 route       through the real lookup route: a current lot sends a page (compute never called); a stale lot computes (LOAD.1) and sends that page; a thrown compute is a 500; the switch off reads no lot table
//   T8 no legacy   no key outside the declared page fields, none inside `values` outside the declared bindings, no legacy column name anywhere
//   T9 parity      for the same scripted lot, W's page equals the admin preview's page (one resolver)
//   T10 importers  only the lookup route, the LOAD.1 compute entry and the Tracked Lots list (task-269) import report-page.ts
//   T11 fe.27      (task-442, FINAL.7 plan section 3 T2) a parcels column the page binds but the one static parcels read does not select fails at load
// ST.P1 (task-265, plan R3): W reads the RECORD table (parcel_report_records) through readCustomerRecord, and the lookup flow calls readOrComputeLot.
// The scripted lot's rows are served as record rows (one per option type, makeReportRecordRow); the current settings sha is mocked (settings-sha.ts).
// T3 gains the evaluator, settings, building-types, shape and owner-input cases; T7 "a stale lot computes and stores"; T9 compares W (record) with the
// admin preview (long form) over the same rows; T10 adds the record writer as an importer. `readPage` below is W followed by the one miss rule.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import type { NextRequest } from 'next/server';

const live = { on: false };
// task-556 (MF-144, dated 2026-12-21; PLAN-556-v5 section 5 TC2): the house-details switch is 0-0 in the committed seed; the house cases lift its max bound in
// this test's copy of the seed only (the route test's Proxy form).
const seedLift = vi.hoisted(() => ({ enabledMax: 0 }));
vi.mock('../../scripts/seeds/logic_variables.json', async (orig) => {
  const real = ((await orig()) as { default: Record<string, Record<string, unknown>> }).default;
  return { default: new Proxy(real, { get: (t, k: string) => (k === 'house_details_entry_enabled' ? { ...t[k], max: seedLift.enabledMax } : t[k]) }) };
});
vi.mock('@/lib/surfaces/maxbld-web', async (orig) => ({
  ...(await orig<typeof import('@/lib/surfaces/maxbld-web')>()),
  // Dated 2026-12-21 (task-556, MF-144; RR-1259 item 3 read as the switch split, the route grounder ruling of 2026-12-21): the report data read has its own switch; prior getter: MAXBLD_WEB_LIVE.
  get MAXBLD_REPORT_DATA_LIVE(): boolean { return live.on; },
}));
const poolQuery = vi.fn();
// task-506 (MF-110 stage 2), dated 2026-12-04, prior mock: the pool with query only. The neighbours read takes its own client of the pool (connect,
// read-stored.ts ownClientTransaction), whose statements reach the same scripted fake.
vi.mock('@/lib/db/client', () => ({
  pool: { query: (...a: unknown[]) => poolQuery(...a), connect: async () => ({ query: (...a: unknown[]) => poolQuery(...a), release: () => undefined }) },
  withTransaction: vi.fn(async (fn: (client: unknown) => Promise<unknown>) => fn({ query: (...a: unknown[]) => poolQuery(...a) })),
}));
const logInfo = vi.fn();
const logWarn = vi.fn();
const logError = vi.fn();
vi.mock('@/lib/logger', () => ({ logInfo: (...a: unknown[]) => logInfo(...a), logWarn: (...a: unknown[]) => logWarn(...a), logError: (...a: unknown[]) => logError(...a) }));
vi.mock('@/lib/auth/get-user-context', () => ({ getCurrentUserContext: vi.fn() }));
vi.mock('@/lib/auth/rate-limit', () => ({ withRateLimit: vi.fn(async () => ({ allowed: true, remaining: 10 })) }));
vi.mock('@/lib/admin/parcel-lookup', async (orig) => ({
  ...(await orig<typeof import('@/lib/admin/parcel-lookup')>()),
  resolveAddress: vi.fn(),
  fetchParcelById: vi.fn(),
  fetchCoaProjects: vi.fn(async () => []),
}));
// LOAD.1 (task-266): the compute entry runs for real unless a test scripts it (the switch-off case below proves the real gate).
vi.mock('@/lib/parcels/report-compute', async (orig) => {
  const real = await orig<typeof import('@/lib/parcels/report-compute')>();
  return { ...real, computeLot: vi.fn(real.computeLot) };
});
const settings = vi.hoisted(() => ({ sha: 'S-CUR', fail: false }));
vi.mock('@/lib/report-projection/settings-sha', async (orig) => ({
  ...(await orig<typeof import('@/lib/report-projection/settings-sha')>()),
  readCurrentSettingsSha: vi.fn(async () => { if (settings.fail) throw new Error('config down'); return settings.sha; }),
}));
vi.mock('@/lib/parcels/lot-form', async (orig) => ({
  ...(await orig<typeof import('@/lib/parcels/lot-form')>()),
  readLotForm: vi.fn(async () => ({ detected: 'detached', basis: 'o4_not_met', unsure: false })),
}));

import { getCurrentUserContext } from '@/lib/auth/get-user-context';
import { resolveAddress, fetchParcelById } from '@/lib/admin/parcel-lookup';
import { mobilePageView, pageForVerdict, readCustomerRecord } from '@/lib/parcels/report-page';
import { computeLot, type ComputedLot } from '@/lib/parcels/report-compute';
import { CURRENT_BUILDING_TYPES_SHA } from '@/lib/report-projection/settings-sha';
import type { RecordRow } from '@/lib/report-projection/read-stored';
import { CONSUMER_WITHHELD_LEGACY_COLS } from '@/lib/parcels/consumer-lookup';
import { storedPageResponse } from '@/lib/admin/report-preview-live/stored-page';
import { pageBindings, RECORD_SHAPE_SHA, type Binding } from '@/lib/report-projection/project';
import { CURRENT_SEED_SHAS } from '@/lib/report-projection/seed-shas';
import { buildPage } from '@/lib/surfaces/report/core';
import { reportCtx } from '@/lib/surfaces/report/data';
import { GET } from '@/app/api/parcels/lookup/route';
import { projectStoredPage, type StoredRow, type LotStamp } from '@/lib/report-projection/project';
import { selectNeighbours, type NeighbourFamily, type NeighbourPermit, type NeighbourVariance } from '@/lib/report-projection/neighbours';
import NEIGHBOURS_CONTRACT from '../../scripts/surfaces/_schema/coa-neighbours-contract.json';
import { makeStoredScenarioRow, makeRecordInputs, makeLotStamp, makeStoredParcelRow, makeReportRecordRow, makeRecordEntry, makeNeighbourRow, makeNeighbourSettingRows, makeCoaNoticeVariance, makeCoaNeighbourPermit, neighboursPoolAnswer, NO_NEIGHBOUR_SETTINGS, type NeighboursWorld, type StoredParcelRow } from './factories';

type Json = Record<string, unknown>;
const ROOT = path.resolve(__dirname, '..', '..');
const read = (p: string): string => fs.readFileSync(path.join(ROOT, p), 'utf8');

// ---- a scripted lot: the four stored reads W makes, answered by SQL text (no database) ----
const UID = '00000000-0000-0000-0000-000000000123';
const REF = 'P-123';
// task-456 D4 (Std §5.1, 00_engineering_standards.md:100): the lot's rows come from the typed builders in factories.ts.
// task-506 (MF-110 stage 2): + neighbours, what the lot's neighbours read sees (default: no settings stored, every family option Not yet available).
// task-556 (MF-144, dated 2026-12-21): + owner, the lot's active owner rows ({input_key: text}); + house, the six house-details settings rows ('throws' for a
// failed read); prior interface without them.
interface Lot { parcel: StoredParcelRow | null; stamp: LotStamp | null; present: boolean; rows: StoredRow[]; record?: Partial<RecordRow>; inputStamp?: string | null; neighbours?: NeighboursWorld | 'throws'; owner?: Record<string, string>; house?: Array<{ variable_key: string; variable_value: string }> | 'throws' }
// task-489 (MF-106; RR-0738, RR-0742 item 1), dated 2026-12-04: a planted row for task-128's seven lot fields (the exception number as the read returns it, text);
// prior row: the factory defaults only (they are null, so a lot without them sends no key).
// task-518 (MF-121 commit 1b, dated 2026-12-07): + neighbourhood_name, the stored name with its City number kept as stored; prior row without it.
const PARCEL_ROW = makeStoredParcelRow({ parcel_id: REF, is_through_lot: false, is_irregular: true, in_sixplex_area: true, zoning_holding: '(H)', exception_number: '1234', zoning_is_ambiguous: false, on_policy_road: true, neighbourhood_name: 'Annex (95)',
  // task-522 (MF-127 commit 1, dated 2026-12-07): the lot's by-law results row (resolved_at and its table_version as hex), read inside the same statement for
  // the size sheet version line; prior row without them (no footer date was sent).
  resolved_at: '2026-11-11T15:00:00Z', table_version: `ab12cd34${'0'.repeat(56)}` });
const STAMP = makeLotStamp();
/** One stored scenario row, current by default (the shas the page core is checked against). */
const row = (field_id: string, status: string, value: string | null, extra: Partial<StoredRow> = {}): StoredRow => makeStoredScenarioRow({ field_id, status, value, ...CURRENT_SEED_SHAS, settings_sha: 'S-CUR', ...extra });
/** ST.P1: the lot's field rows as record rows (one per option type); a row's shas become its option's stamp; `over` changes a record stamp part. */
const toRecords = (rows: StoredRow[], over: Partial<RecordRow> = {}): RecordRow[] => [...new Set(rows.map((r) => r.building_type))].map((bt) => {
  const mine = rows.filter((r) => r.building_type === bt);
  const pick = (k: 'layer2_table_version' | 'settings_sha' | 'catalogue_sha' | 'switchboard_sha'): string => (mine.find((r) => r[k] !== (mine[0] as StoredRow)[k]) ?? mine.find((r) => r[k] !== CURRENT_STAMP[k]) ?? (mine[0] as StoredRow))[k] ?? '';
  return makeReportRecordRow({
    option_key: bt, layer2_table_version: pick('layer2_table_version'), layer2_evaluator_version: 'E1', settings_sha: pick('settings_sha'), catalogue_sha: pick('catalogue_sha'),
    switchboard_sha: pick('switchboard_sha'), building_types_sha: CURRENT_BUILDING_TYPES_SHA, shape_sha: RECORD_SHAPE_SHA, input_stamp: null,
    fields: mine.map((r) => makeRecordEntry({ id: r.field_id, increment: r.increment, status: r.status, value: r.value, unit: r.unit, reason: r.reason, flags: r.flags ?? [], switches: r.switches ?? [] })),
    ...over,
  });
});
const CURRENT_STAMP = { layer2_table_version: 'T1', settings_sha: 'S-CUR', ...CURRENT_SEED_SHAS };
const ROWS = (extra: Partial<StoredRow> = {}): StoredRow[] => [
  row('permitted', 'permitted', null, extra), row('gfa_pitched_m2', 'computed', '248.05', extra), row('gfa_flat_m2', 'computed', '120', extra),
  row('storeys_max', 'computed', '3', extra), row('footprint_max_m2', 'computed', '120', extra), row('units_max', 'computed', '1', extra),
  // task-491 (MF-108; RR-0663, RR-0703, RR-0706), dated 2026-12-03: + the stored fitted house rows Option 2 reads (Option 1 reads only the front setback used)
  row('storeys_fit', 'computed', '2', extra), row('wall_storeys_fit', 'computed', '2', extra), row('height_fit_m', 'computed', '7.5', extra),
  row('footprint_fit_m2', 'computed', '100', extra), row('front_setback_used_m', 'computed', '6', extra), row('rear_yard_fit_m', 'computed', '7.5', extra),
  row('depth_fit_m', 'computed', '17', extra), row('main_wall_height_fit_m', 'computed', '7', extra),
  // task-497 (MF-113; RR-0652 (f), RR-0663), dated 2026-12-03: + the width of the fitted house the face Width reads (depth_fit_m = footprint_fit_m2 ÷ this row)
  row('front_rear_wall_width_m', 'computed', '8', extra),
  // task-503 (MF-113; RR-0777 b), dated 2026-12-06, prior pin: the set above without these rows. The pitched fitted rows Option 1 reads (task-495).
  row('storeys_fit_pitched', 'computed', '2', extra), row('wall_storeys_fit_pitched', 'computed', '1', extra), row('height_fit_pitched_m', 'computed', '6.5', extra),
  row('footprint_fit_pitched_m2', 'computed', '90', extra), row('rear_yard_fit_pitched_m', 'computed', '9', extra), row('depth_fit_pitched_m', 'computed', '15', extra),
  row('main_wall_height_fit_pitched_m', 'computed', '3.5', extra),
];
const CURRENT_LOT: Lot = { parcel: PARCEL_ROW, stamp: STAMP, present: true, rows: ROWS() };
const GATED_LOT: Lot = { ...CURRENT_LOT, stamp: makeLotStamp({ lot_gate: 'under_min_area' }), rows: [] };
/** task-454 SEARCHFIX.6: the lookup route reads its search settings rows first (readSearchSettings, the shared ANY read, told apart by its bound keys); the seed defaults. */
const SEARCH_SETTINGS = { rows: Object.entries({ parcel_lookup_search_per_min: '60', parcel_lookup_detail_per_min: '30', parcel_entitlement_read_per_min: '30', parcel_lookup_slow_query_ms: '500', maxbld_page_candidate_cap: '10' }).map(([variable_key, variable_value]) => ({ variable_key, variable_value })) };
const isSearchSettings = (text: string, params: unknown): boolean =>
  /FROM logic_variables WHERE variable_key = ANY/.test(text) && Array.isArray(params) && Array.isArray(params[0]) && (params[0] as unknown[]).includes('parcel_lookup_search_per_min');
const script = (lot: Lot, switchOn = true) => async (text: string, params?: unknown) => {
  if (isSearchSettings(text, params)) return SEARCH_SETTINGS;
  if (/FROM logic_variables WHERE variable_key = \$1/.test(text) && Array.isArray(params) && params[0] === 'parcel_tool_meter_statement_timeout_ms') return { rows: [{ variable_value: '5000' }] };
  // task-506 (MF-110 stage 2), dated 2026-12-04: the neighbours read (its own client: BEGIN, the time limit, REACH_SQL, NEIGHBOURS_SQL, COMMIT), placed
  // before the logic_variables catch-all below, which answers any other settings text with one keyless row; prior script: without this line.
  if (lot.neighbours === 'throws' && /AS centroid_lat/.test(text)) throw new Error('canceling statement due to statement timeout');
  const nb = neighboursPoolAnswer(text, params, lot.neighbours === 'throws' ? NO_NEIGHBOUR_SETTINGS : lot.neighbours);
  if (nb) return nb;
  // task-520 (MF-125 C1), dated 2026-12-11: the customer read also asks for the lot's stored by-law results (its own client, the same time limit); none stored
  // here, so Sides shows the dash; prior script: without this line.
  if (/NULL::text AS option/.test(text)) return { rows: [] };
  // task-556 (MF-144, dated 2026-12-21): the house-details settings read (one ANY read, told by its switch key); prior script: the catch-all below answered it.
  if (/FROM logic_variables WHERE variable_key = ANY/.test(text) && Array.isArray(params) && Array.isArray(params[0]) && (params[0] as unknown[]).includes('house_details_entry_enabled')) {
    if (lot.house === 'throws') throw new Error('settings down');
    return { rows: lot.house ?? [] };
  }
  if (/FROM logic_variables/.test(text)) return { rows: switchOn ? [{ variable_value: '1' }] : [] };
  if (/set_config\('lock_timeout'/.test(text) || /pg_advisory_xact_lock/.test(text)) return { rows: [{}] };
  if (/INSERT INTO parcel_report_records/.test(text)) return { rows: [], rowCount: 1 };
  if (/FROM parcels WHERE parcel_id/.test(text)) return { rows: lot.parcel ? [lot.parcel] : [] };
  if (/FROM bylaw_resolution_lot_stamps/.test(text)) return { rows: lot.stamp ? [lot.stamp] : [] };
  if (/to_regclass\('public\.parcel_maxbld_scenarios'\)/.test(text)) return { rows: [{ present: lot.present }] };
  if (/FROM parcel_maxbld_scenarios WHERE parcel_id/.test(text)) return { rows: lot.rows };
  if (/AS read_at/.test(text)) return { rows: [{ read_at: '2026-11-29T12:00:00.000Z', input_stamp: lot.inputStamp ?? null, owner_input: lot.owner ?? null }] };
  if (/FROM parcel_report_records WHERE parcel_pk/.test(text)) return { rows: lot.present ? toRecords(lot.rows, lot.record) : [] };
  if (/FROM entitlements WHERE user_id = \$1 AND product = \$2/.test(text)) return { rows: [], rowCount: 0 };
  throw new Error(`unexpected pool query: ${text}`);
};
const use = (lot: Lot): void => { poolQuery.mockImplementation(script(lot)); };

// ---- the expected page, HAND-WRITTEN (not read from the admin producer): 248.05 m2 = 2,670 sq ft, 120 m2 = 1,292 sq ft, 395.6 m2 = 4,258 sq ft ----
// (the same strings as the committed report goldens under src/tests/fixtures/report-page/ and the formatter pins in admin-report-preview-live.logic.test.ts)
/** task-506 (MF-110 stage 2): the neighbours flag pair of the six family options when no answer is written (each pair a total function of one answer). */
// task-519 (MF-122 C1; dated 2026-12-08): + the four strip flags nbr_cards_o1 to nbr_cards_o4, false when no answer is written (no strip); prior pin: the
// twelve read/unread flags only, Object.fromEntries(['o1', 'o2', 'o3', 'o4', 'o5', 'o7'].flatMap((o) => [[nbr_read_o, false], [nbr_unread_o, true]])).
const NBR_UNREAD: Record<string, boolean> = { ...Object.fromEntries(['o1', 'o2', 'o3', 'o4', 'o5', 'o7'].flatMap((o) => [[`nbr_read_${o}`, false], [`nbr_unread_${o}`, true]])), nbr_cards_o1: false, nbr_cards_o2: false, nbr_cards_o3: false, nbr_cards_o4: false };
// task-132 (MF-119 C1a, dated 2026-12-18): the twelve roof and title flags of Options 3 and 4 (both not evaluated in these rows, so no word: roof_none and
// title_plain) and the eight size-sheet flags of Options 3 and 4 (neither shown; no Front yard value). Prior pins without them.
const ROOF_PLAIN = { roof_flat_o3: false, roof_pitched_o3: false, roof_none_o3: true, title_flat_o3: false, title_pitched_o3: false, title_plain_o3: true, roof_flat_o4: false, roof_pitched_o4: false, roof_none_o4: true, title_flat_o4: false, title_pitched_o4: false, title_plain_o4: true };
// task-138 (MF-141 C2, dated 2026-12-20; plan section 5 row 19; RR-1228): the six renovation options are hidden on these lots (no stored renovation row); each still gets its declared flags (false) and the two lot facts
// its size sheet carries (Corner lot and the version line), as every option section does. Prior pins: hidden [], and none of these keys.
const RENO6 = ['o7', 'o9', 'o10', 'o11', 'o12', 'o13'];
// task-554 (MF-142 C2, dated 2026-12-20; plan section 5 pin 8; RR-1022 Q2): + est_o7 false, the "(estimated)" flag of the Addition Back Addition row (the
// producer sends it always, true only with a sent Addition value whose stored row carries the engine's assumed-depth word); prior pin without it.
const RENO_FLAGS: Record<string, boolean> = { ...Object.fromEntries(RENO6.flatMap((o) => [[`most_space_${o}`, false], [`sheet_${o}`, false], [`reason_${o}`, false], [`exception_${o}`, false]])), est_o7: false };
// task-556 (MF-144 C2, dated 2026-12-21; PLAN-556-v5 section 3.2): the two house-details page flags, false on these lots (the switch reads off, nothing
// stored); prior pins without them.
const HOUSE_OFF = { house_details_open: false, house_details_entered: false };
// task-557 (MF-145 C2, dated 2026-12-23; prior pins without counts): the three chip counts the server now always sends, hand-written. On both lots o5, o6,
// o8 and the six renovation options are hidden and o3, o4 (or o1 to o4) are not evaluated; a not evaluated card counts (RR-1327 item 1): New Build o1 1 + o2 1
// + o4 2 = 4; Renovate is locked (no house details), its count the six ready renovation options whatever is hidden (RR-1254, RR-1326); Rental o3 2 (o8 not ready).
const COUNTS_LOCKED = [
  { category: 'nb', word: 'New Build', count: 4, locked: false },
  { category: 'ren', word: 'Renovate Existing', count: 6, locked: true },
  { category: 'rent', word: 'Rental Build', count: 2, locked: false },
];
const RENO_LOT: Record<string, string> = Object.fromEntries(RENO6.flatMap((o) => [[`${o}.row.corner`, 'No'], [`${o}.size.ver`, 'Calculated 11 Nov 2026 · by-law data version ab12cd34']]));
const EXPECTED_CURRENT = {
  page: 'v21',
  values: {
    'o1.size.value': '2,670', 'o1.size.unit': 'sq ft', 'o1.size.m2': '248 m²', 'o1.row.max': '2,670 sq ft (248 m²)',
    // task-491 (MF-108; RR-0663, RR-0703 items 1 to 3), dated 2026-12-03, prior pins o1.row.storeys '3', o1.row.footprint '1,292 sq ft (120 m²)', o2.row.storeys '3',
    // o2.row.footprint '1,292 sq ft (120 m²)' (the by-law maximums): Option 1 waits for a pitched fitted row (only its front setback is sent); Option 2 reads the
    // fitted rows; 100 m2 = 1,076 sq ft; lengths feet first: 6 m = 19.7 ft, 7.5 m = 24.6 ft, 17 m = 55.8 ft, 7 m = 23.0 ft.
    'o1.row.homes': '1', 'o1.row.front': '19.7 ft (6.00 m)',
    'o2.size.value': '1,292', 'o2.size.unit': 'sq ft', 'o2.size.m2': '120 m²', 'o2.row.max': '1,292 sq ft (120 m²)',
    'o2.row.storeys': '2', 'o2.row.wall_storeys': '2', 'o2.row.height': '24.6 ft (7.50 m)', 'o2.row.footprint': '1,076 sq ft (100 m²)',
    'o2.row.front': '19.7 ft (6.00 m)', 'o2.row.rear': '24.6 ft (7.50 m)', 'o2.row.depth': '55.8 ft (17.00 m)', 'o2.row.main_wall': '23.0 ft (7.00 m)', 'o2.row.homes': '1',
    // task-497 (MF-113; RR-0652 (f) "Just to confirm From above and From the side viws are for the fitted house and not bylaw maximums"; RR-0663), dated
    // 2026-12-03, prior pin: the set above without these keys. The From above and From the side faces of Option 2 read the same fitted rows as its size sheet;
    // the face Footprint takes the dot form (100 m2 = 1,076 sq ft); 8 m = 26.2 ft (the width row added above).
    'o2.above.footprint': '1,076 sq ft · 100 m²', 'o2.above.depth': '55.8 ft (17.00 m)', 'o2.above.width': '26.2 ft (8.00 m)', 'o2.above.front': '19.7 ft (6.00 m)',
    'o2.above.rear': '24.6 ft (7.50 m)', 'o2.side.storeys': '2', 'o2.side.wall_storeys': '2', 'o2.side.height': '24.6 ft (7.50 m)', 'o2.side.walls': '23.0 ft (7.00 m)',
    // task-525 (MF-135 C7, the label commit, dated 2026-12-11; grounder Sonnet-LabelCommit-G525 ruling 1): + the From the side label keys (view.label.* parts under VIEW-S,
    // the side row field under its own key, FE-18), equal to the side rows above; prior pin: the set without these keys.
    'o2.view.storeys': '2', 'o2.view.height': '24.6 ft (7.50 m)', 'o2.view.wall': '23.0 ft (7.00 m)',
    // task-503 (MF-113; RR-0777 b), dated 2026-12-06, prior pin: the set above without these keys (Option 1 sent only its front setback). Option 1 reads the
    // pitched fitted rows; Width and Front the base rows: 90 m2 = 969 sq ft, 6.5 m = 21.3 ft, 9 m = 29.5 ft, 15 m = 49.2 ft, 3.5 m = 11.5 ft, 8 m = 26.2 ft, 6 m = 19.7 ft.
    'o1.row.storeys': '2', 'o1.row.wall_storeys': '1', 'o1.row.height': '21.3 ft (6.50 m)', 'o1.row.footprint': '969 sq ft (90 m²)',
    'o1.row.rear': '29.5 ft (9.00 m)', 'o1.row.depth': '49.2 ft (15.00 m)', 'o1.row.main_wall': '11.5 ft (3.50 m)',
    'o1.above.footprint': '969 sq ft · 90 m²', 'o1.above.depth': '49.2 ft (15.00 m)', 'o1.above.width': '26.2 ft (8.00 m)', 'o1.above.front': '19.7 ft (6.00 m)',
    'o1.above.rear': '29.5 ft (9.00 m)', 'o1.side.storeys': '2', 'o1.side.wall_storeys': '1', 'o1.side.height': '21.3 ft (6.50 m)', 'o1.side.walls': '11.5 ft (3.50 m)',
    // task-525 (MF-135 C7, the label commit, dated 2026-12-11; ruling as above): + the o1 label keys, equal to the o1 side rows; prior pin: the set without these keys.
    'o1.view.storeys': '2', 'o1.view.height': '21.3 ft (6.50 m)', 'o1.view.wall': '11.5 ft (3.50 m)',
    'lot.size': '4,258 sq ft · 396 m²', 'lot.corner.value': 'No', 'sheet.record': '4,258 sq ft · 396 m²',
    'lot.zone.value': 'R', // task-484: the zone string, verbatim (rule text)
    // task-489: the seven lot fields from the planted row; 1234 in plain digits (rule text), never 1,234
    'lot.through.value': 'No', 'lot.irregular.value': 'Yes', 'lot.sixplex.value': 'Yes', 'lot.holding.value': '(H)', 'lot.exception.value': '1234', 'lot.ambiguous.value': 'No', 'lot.major_street.value': 'Yes',
    'lot.neighbourhood.value': 'Annex (95)', // task-518 (MF-121), dated 2026-12-07: the stored name as stored (rule text); prior pin without it
    // task-522 (MF-127 commit 1, dated 2026-12-07; prior pin without these keys): the Options 1 and 2 size-sheet Corner lot rows (the planted false; heritage and
    // ravine are null, the dash), Buildable width from the stored front_rear_wall_width_m (8 m = 26.2 ft, one row for both options), the version line and
    // the footer date from the planted by-law results row.
    'o1.row.corner': 'No', 'o2.row.corner': 'No', 'o1.row.buildable_width': '26.2 ft (8.00 m)', 'o2.row.buildable_width': '26.2 ft (8.00 m)',
    'o1.size.ver': 'Calculated 11 Nov 2026 · by-law data version ab12cd34', 'o2.size.ver': 'Calculated 11 Nov 2026 · by-law data version ab12cd34', 'footer.date': 'Data as of 11 Nov 2026',
    // task-132 (MF-119 C1b, dated 2026-12-18; prior pin without these keys): the Option 3 size sheet carries the lot rows and the version line (lot facts, sent
    // whatever the option state): the planted false corner (heritage and ravine null: the dash) and the version line.
    'o3.row.corner': 'No', 'o3.size.ver': 'Calculated 11 Nov 2026 · by-law data version ab12cd34',
    // task-132 (MF-119 C2, dated 2026-12-19; prior pin without these keys): the Option 4 size sheet carries the same lot rows and version line.
    'o4.row.corner': 'No', 'o4.size.ver': 'Calculated 11 Nov 2026 · by-law data version ab12cd34',
    // task-522 (MF-127 commit 2, dated 2026-12-07; prior pin without these keys): the size sheet exception note of both options from the planted exception number.
    'o1.panel.exception': 'This lot is in zoning exception area x1234; some of its rules may replace the base rules.', 'o2.panel.exception': 'This lot is in zoning exception area x1234; some of its rules may replace the base rules.',
    ...RENO_LOT, // task-138 (MF-141 C2, dated 2026-12-20; plan section 5 row 19; RR-1228)
  },
  hidden: [...RENO6, 'o5', 'o6', 'o8'], // task-560 (MF-148 C3, dated 2026-12-22; RR-1270 item 4, RR-1301): o5, o6 and o8 are outside ready and hidden at every read; prior pin RENO6. task-138 (MF-141 C2, dated 2026-12-20; plan section 5 row 19; RR-1228): prior pin []
  not_evaluated: ['o3', 'o4'], // task-484: + o4 (no stored house_with_secondary_suite row in these rows)
  flags: { ...{ most_space_o1: false, most_space_o2: false, most_space_o3: false, most_space_o4: false, most_space_o5: false, most_space_o6: false, most_space_o7: false, most_space_o8: false }, most_space_o1: true, ...NBR_UNREAD, yard_o1: true, yard_o2: true, sheet_o1: true, sheet_o2: true, reason_o1: false, reason_o2: false, exception_o1: true, exception_o2: true, width_o2: true, ...ROOF_PLAIN, yard_o3: false, yard_o4: false, sheet_o3: false, sheet_o4: false, reason_o3: false, reason_o4: false, exception_o3: false, exception_o4: false, ...RENO_FLAGS /* task-138 (MF-141 C2, dated 2026-12-20; plan section 5 row 19; RR-1228) */, ...HOUSE_OFF /* task-556 */ }, // task-522 commit 2 (dated 2026-12-07): + the notes flags (both shown, an exception lot, a wall width sent); prior pin without them // task-522 (dated 2026-12-07): + the yard flags (both Front yard values sent); prior pin without them // task-484: the producer's Most space flags (o1 2,670 sq ft is the largest shown size); task-506, dated 2026-12-04: + the 12 neighbours flags (no settings stored: every family option unread), prior pin without them
  counts: COUNTS_LOCKED, // task-557 (MF-145 C2, dated 2026-12-23): prior pin without counts
};
const EXPECTED_GATED = {
  page: 'v21',
  values: {
    'o1.panel.reason': 'Not yet evaluated', 'o2.panel.reason': 'Not yet evaluated', 'o3.panel.reason': 'Not yet evaluated',
    'o4.panel.reason': 'Not yet evaluated', // task-132 (MF-119 C2, dated 2026-12-19): Option 4 carries the size sheet notes; prior pin without it
    'lot.size': '4,258 sq ft · 396 m²', 'lot.corner.value': 'No', 'sheet.record': '4,258 sq ft · 396 m²',
    'lot.zone.value': 'R', // task-484: the zone string, verbatim (rule text)
    // task-489: the seven lot fields from the planted row; 1234 in plain digits (rule text), never 1,234
    'lot.through.value': 'No', 'lot.irregular.value': 'Yes', 'lot.sixplex.value': 'Yes', 'lot.holding.value': '(H)', 'lot.exception.value': '1234', 'lot.ambiguous.value': 'No', 'lot.major_street.value': 'Yes',
    'lot.neighbourhood.value': 'Annex (95)', // task-518 (MF-121), dated 2026-12-07: the stored name as stored (rule text); prior pin without it
    // task-522 (MF-127 commit 1, dated 2026-12-07; prior pin without these keys): the lot rows and the version line are lot facts, sent on a gated lot too.
    'o1.row.corner': 'No', 'o2.row.corner': 'No', 'o1.size.ver': 'Calculated 11 Nov 2026 · by-law data version ab12cd34', 'o2.size.ver': 'Calculated 11 Nov 2026 · by-law data version ab12cd34', 'o3.row.corner': 'No', 'o3.size.ver': 'Calculated 11 Nov 2026 · by-law data version ab12cd34', /* task-132 C1b (dated 2026-12-18): + the Option 3 lot rows; prior pin without them */ 'o4.row.corner': 'No', 'o4.size.ver': 'Calculated 11 Nov 2026 · by-law data version ab12cd34', /* task-132 C2 (dated 2026-12-19): + the Option 4 lot rows; prior pin without them */ 'footer.date': 'Data as of 11 Nov 2026',
    ...RENO_LOT, // task-138 (MF-141 C2, dated 2026-12-20; plan section 5 row 19; RR-1228)
  },
  hidden: [...RENO6, 'o5', 'o6', 'o8'], // task-560 (MF-148 C3, dated 2026-12-22; RR-1270 item 4, RR-1301): o5, o6 and o8 are outside ready and hidden at every read; prior pin RENO6. task-138 (MF-141 C2, dated 2026-12-20; plan section 5 row 19; RR-1228): prior pin []
  not_evaluated: ['o1', 'o2', 'o3', 'o4'], // task-484: + o4 (house_with_secondary_suite has no stored row here)
  flags: { most_space_o1: false, most_space_o2: false, most_space_o3: false, most_space_o4: false, most_space_o5: false, most_space_o6: false, most_space_o7: false, most_space_o8: false, ...NBR_UNREAD, yard_o1: false, yard_o2: false, sheet_o1: false, sheet_o2: false, reason_o1: true, reason_o2: true, exception_o1: false, exception_o2: false, width_o2: false, ...ROOF_PLAIN, yard_o3: false, yard_o4: false, sheet_o3: false, sheet_o4: false, reason_o3: true, reason_o4: true /* task-132 C2 (dated 2026-12-19): Option 4 carries the worded reason; prior pin false */, exception_o3: false, exception_o4: false, ...RENO_FLAGS /* task-138 (MF-141 C2, dated 2026-12-20; plan section 5 row 19; RR-1228) */, ...HOUSE_OFF /* task-556 */ }, // task-522 commit 2 (dated 2026-12-07): + the notes flags (not shown, the worded reason, no width sent); prior pin without them // task-522 (dated 2026-12-07): + the yard flags (no Front yard value on a gated lot) // task-484: no tag on a gated lot; task-506, dated 2026-12-04: + the 12 neighbours flags, prior pin without them
  counts: COUNTS_LOCKED, // task-557 (MF-145 C2, dated 2026-12-23): prior pin without counts (a not evaluated card counts, RR-1327 item 1)
};
const OLD_SHA = 'f'.repeat(64);
/** W followed by the one miss rule (what the lookup flow serves). */
const readCustomerPageResponse = async (ref: string): Promise<Json | null> => {
  const stored = await readCustomerRecord(ref);
  return stored === null ? null : pageForVerdict(stored);
};

beforeEach(() => {
  vi.clearAllMocks();
  live.on = false;
  settings.sha = 'S-CUR';
  settings.fail = false;
  seedLift.enabledMax = 0;
  poolQuery.mockReset();
});

// Dated 2026-12-21 (task-556, MF-144; RR-1259 item 3 read as the switch split, the route grounder ruling of 2026-12-21); prior title: T1 the gate: MAXBLD_WEB_LIVE false returns null and reads no lot data.
// task-574 (MF-161 C2): the scene facts the lookup sends for CURRENT_LOT (an interior, no-lane lot with no entered storeys), as a literal.
const SCENES_CURRENT = {
  o1: { corner: false, lane: false, storeys: 2, roof: 'pitched' },
  o2: { corner: false, lane: false, storeys: 2, roof: 'flat_or_shallow_roof' },
  o3: { corner: false, lane: false, storeys: null, roof: null },
  o4: { corner: false, lane: false, storeys: null, roof: null },
  o5: { corner: false, lane: false, storeys: null, roof: 'pitched' },
  o6: { corner: false, lane: false, storeys: null, roof: 'pitched' },
  o7: { corner: false, lane: false, storeys: null, roof: null },
  o8: { corner: false, lane: false, storeys: null, roof: null },
  o9: { corner: false, lane: false, storeys: null, roof: null },
  o10: { corner: false, lane: false, storeys: null, roof: null },
  o11: { corner: false, lane: false, storeys: null, roof: null },
  o12: { corner: false, lane: false, storeys: null, roof: null },
  o13: { corner: false, lane: false, storeys: null, roof: null },
};
describe('T1 the gate: MAXBLD_REPORT_DATA_LIVE false returns null and reads no lot data', () => {
  it('a current lot is still a miss, and the pool is never touched', async () => {
    use(CURRENT_LOT);
    expect(await readCustomerPageResponse(REF)).toBeNull();
    expect(poolQuery).not.toHaveBeenCalled();
    expect(logWarn).not.toHaveBeenCalled();
  });
  it('the gate is the first statement of the function (source order)', () => {
    const src = read('src/lib/parcels/report-page.ts');
    const body = src.slice(src.indexOf('export async function readCustomerRecord'));
    expect(body).toMatch(/\{\s*\n\s*if \(!MAXBLD_REPORT_DATA_LIVE\) return null;/); // task-556 (dated 2026-12-21): prior regex named MAXBLD_WEB_LIVE
  });
});

describe('T2 the miss: no current stored result is a null, never a half page; a thrown query is not a miss', () => {
  beforeEach(() => { live.on = true; });
  it('no such parcel: null after the one parcels read', async () => {
    use({ ...CURRENT_LOT, parcel: null });
    expect(await readCustomerPageResponse(REF)).toBeNull();
    expect(poolQuery).toHaveBeenCalledTimes(1);
  });
  it('no Layer 2 stamp: null', async () => {
    use({ ...CURRENT_LOT, stamp: null });
    expect(await readCustomerPageResponse(REF)).toBeNull();
  });
  it('no scenario rows: null', async () => {
    use({ ...CURRENT_LOT, rows: [] });
    expect(await readCustomerPageResponse(REF)).toBeNull();
  });
  it('ST.P1: the lot has long-form rows but no record row: null, and the long form is never read', async () => {
    use({ ...CURRENT_LOT, present: false });
    expect(await readCustomerPageResponse(REF)).toBeNull();
    expect((poolQuery.mock.calls as Array<[string]>).filter(([t]) => /parcel_maxbld_scenarios/.test(t))).toEqual([]);
  });
  it('ST.P1: a failed settings read throws (fail closed): the record is not read, never served', async () => {
    settings.fail = true;
    use(CURRENT_LOT);
    await expect(readCustomerPageResponse(REF)).rejects.toThrow('config down');
    expect((poolQuery.mock.calls as Array<[string]>).filter(([t]) => /parcel_report_records/.test(t))).toEqual([]);
  });
  it('a thrown query propagates to the route catch (a 500), it is not turned into a miss', async () => {
    poolQuery.mockRejectedValue(new Error('db down'));
    await expect(readCustomerPageResponse(REF)).rejects.toThrow('db down');
  });
  it('the other misses do not warn', async () => {
    use({ ...CURRENT_LOT, stamp: null });
    await readCustomerPageResponse(REF);
    use({ ...CURRENT_LOT, rows: [] });
    await readCustomerPageResponse(REF);
    expect(logWarn).not.toHaveBeenCalled();
  });
});

describe('T3 stale: a record computed against an older catalogue, switchboard or Layer 2 table is never served', () => {
  beforeEach(() => { live.on = true; });
  it('an older catalogue sha: null', async () => {
    use({ ...CURRENT_LOT, rows: ROWS({ catalogue_sha: OLD_SHA }) });
    expect(await readCustomerPageResponse(REF)).toBeNull();
  });
  it('an older switchboard sha: null', async () => {
    use({ ...CURRENT_LOT, rows: ROWS({ switchboard_sha: OLD_SHA }) });
    expect(await readCustomerPageResponse(REF)).toBeNull();
  });
  it('a Layer 2 table version that is not the stamp: null', async () => {
    use({ ...CURRENT_LOT, rows: ROWS({ layer2_table_version: 'T0' }) });
    expect(await readCustomerPageResponse(REF)).toBeNull();
  });
  it('ST.P1: a record of an older evaluator version: null', async () => {
    use({ ...CURRENT_LOT, record: { layer2_evaluator_version: 'E0' } });
    expect(await readCustomerPageResponse(REF)).toBeNull();
  });
  it('ST.P1: a record of an older settings sha: null', async () => {
    use({ ...CURRENT_LOT, record: { settings_sha: OLD_SHA } });
    expect(await readCustomerPageResponse(REF)).toBeNull();
  });
  it('ST.P1: a record of an older building-types sha: null', async () => {
    use({ ...CURRENT_LOT, record: { building_types_sha: OLD_SHA } });
    expect(await readCustomerPageResponse(REF)).toBeNull();
  });
  it('ST.P1: a record of a narrower stored field set (shape): null', async () => {
    use({ ...CURRENT_LOT, record: { shape_sha: OLD_SHA } });
    expect(await readCustomerPageResponse(REF)).toBeNull();
  });
  it('ST.P1: an owner lot-size entry made after the record (input stamp): null', async () => {
    use({ ...CURRENT_LOT, inputStamp: '2026-11-29T11:00:00.000Z' });
    expect(await readCustomerPageResponse(REF)).toBeNull();
  });
  it('one stale row among current rows is enough: null', async () => {
    const rows = ROWS();
    rows[2] = { ...(rows[2] as StoredRow), catalogue_sha: OLD_SHA };
    use({ ...CURRENT_LOT, rows });
    expect(await readCustomerPageResponse(REF)).toBeNull();
  });
});

describe('T4 current: the page the renderer takes, with hand-written values', () => {
  beforeEach(() => { live.on = true; });
  it('returns exactly the expected response', async () => {
    use(CURRENT_LOT);
    expect(await readCustomerPageResponse(REF)).toEqual(EXPECTED_CURRENT);
  });
  it('reads the lot by its varchar id, then the stamp, the input stamp and the record by the integer id (parameterised, static text)', async () => {
    use(CURRENT_LOT);
    await readCustomerPageResponse(REF);
    const calls = poolQuery.mock.calls as Array<[string, unknown[] | undefined]>;
    // task-506 (MF-110 stage 2), dated 2026-12-04, prior pin: expect(calls).toHaveLength(4) (the four record reads). The customer read then reads the
    // neighbours on its own client: BEGIN, the time limit setting, set_config, REACH_SQL (no settings stored: bad, so no NEIGHBOURS_SQL), COMMIT.
    // task-520 (MF-125 C1), dated 2026-12-11, prior pin: expect(calls).toHaveLength(9). The customer read then reads the lot's stored by-law results on its
    // own client: BEGIN, the time limit setting, set_config, BYLAW_RESULTS_SQL (by the integer id), COMMIT.
    // task-556 (MF-144 C2), dated 2026-12-21, prior pin: expect(calls).toHaveLength(14). The customer read then reads the house-details settings (one ANY read).
    expect(calls).toHaveLength(15);
    expect(calls[0]?.[1]).toEqual([REF]);
    expect(calls[1]?.[1]).toEqual([7]);
    expect(calls[2]?.[1]).toEqual([7]);
    expect(calls[3]?.[1]).toEqual([7]);
    expect(calls[3]?.[0]).toMatch(/FROM parcel_report_records WHERE parcel_pk = \$1/);
    expect(calls.slice(4, 9).map((c) => c[0])).toEqual(['BEGIN', expect.stringMatching(/FROM logic_variables WHERE variable_key = \$1/), expect.stringMatching(/set_config\('statement_timeout'/), expect.stringMatching(/AS centroid_lat/), 'COMMIT']);
    expect(calls[7]?.[1]).toEqual([7, expect.any(Array)]);
    // task-556 (MF-144 C2), dated 2026-12-21, prior pin: calls.slice(9) (the by-law read was last); the house-details settings read is now the last call.
    expect(calls.slice(9, 14).map((c) => c[0])).toEqual(['BEGIN', expect.stringMatching(/FROM logic_variables WHERE variable_key = \$1/), expect.stringMatching(/set_config\('statement_timeout'/), expect.stringMatching(/FROM bylaw_resolution_results/), 'COMMIT']);
    expect(calls[14]?.[0]).toMatch(/FROM logic_variables WHERE variable_key = ANY/);
    expect(calls[12]?.[1]?.[0]).toBe(7);
    for (const [sql] of calls) expect(sql).not.toContain(REF);
  });
  it('buildPage accepts it and the mobile view parses through the strict view schema', async () => {
    use(CURRENT_LOT);
    const r = (await readCustomerPageResponse(REF)) as Json;
    expect(() => buildPage(r, reportCtx)).not.toThrow();
    expect(() => mobilePageView(r)).not.toThrow();
  });
});

describe('T5 gated: a gated lot is the deliberate all-not-evaluated page, not a miss', () => {
  beforeEach(() => { live.on = true; });
  it('returns the page with every option not evaluated and no number', async () => {
    use(GATED_LOT);
    const r = (await readCustomerPageResponse(REF)) as Json;
    expect(r).toEqual(EXPECTED_GATED);
    expect(() => mobilePageView(r)).not.toThrow();
  });
});

describe('T5b gated with stored rows that are stale or absent: still no option number (review r2 finding 2)', () => {
  beforeEach(() => { live.on = true; });
  it('stale rows on a gated lot serve the all-not-evaluated page, with no option number', async () => {
    use({ ...GATED_LOT, rows: ROWS({ catalogue_sha: OLD_SHA }) });
    const r = (await readCustomerPageResponse(REF)) as { values: Json; not_evaluated: string[] };
    expect(r.not_evaluated).toEqual(['o1', 'o2', 'o3', 'o4']); // task-484: + o4 (house_with_secondary_suite has no stored row here)
    // task-522 (MF-127 commit 1, dated 2026-12-07): the size-sheet lot rows (Heritage, Ravine, Corner) and the version line are lot facts, sent on a gated or
    // not-evaluated option too (no option number); prior filter: every option key but the reason.
    // task-138 (MF-141 C2, dated 2026-12-20; plan section 5 row 18): two-digit option ids (o10 to o13); prior regex /^o\d\./.
    expect(Object.keys(r.values).filter((k) => /^o\d+\./.test(k) && !k.endsWith('.panel.reason') && !/\.(row\.(heritage|ravine|corner)|size\.ver)$/.test(k))).toEqual([]);
  });
  it('no record row on a gated lot serves the same page', async () => {
    use({ ...GATED_LOT, present: false, rows: [] });
    const r = (await readCustomerPageResponse(REF)) as Json;
    expect(r).toEqual(EXPECTED_GATED);
  });
});

describe('T6n task-506 (MF-110 stage 2): the answer to "Did the neighbours build bigger?" in the customer read', () => {
  beforeEach(() => { live.on = true; });
  const world = (rows: ReturnType<typeof makeNeighbourRow>[], since: number = 0): NeighboursWorld => ({ settings: makeNeighbourSettingRows({ nearby_coa_since_date: since }), centroid: { lat: 43.7, lng: -79.4 }, today: '2026-12-04', rows });
  const rowsOf = (approved: number, refused: number, o: Partial<ReturnType<typeof makeNeighbourRow>> = {}): ReturnType<typeof makeNeighbourRow>[] => [
    ...Array.from({ length: approved }, (_, i) => makeNeighbourRow({ application_number: `A${i}`, ...o })),
    ...Array.from({ length: refused }, (_, i) => makeNeighbourRow({ application_number: `R${i}`, decision: 'Refused', ...o })),
  ];
  const read = async (lot: Lot): Promise<{ values: Json; flags: Record<string, boolean> }> => {
    poolQuery.mockImplementation(script(lot));
    return (await readCustomerPageResponse(REF)) as unknown as { values: Json; flags: Record<string, boolean> };
  };
  it('some approved: the some sentence, the reach in both units (400 m and the houseplex 1,000 m), each family option read', async () => {
    const r = await read({ ...CURRENT_LOT, neighbours: world(rowsOf(3, 1)) });
    expect(r.values['o1.nbr.answer']).toBe('At least 3 nearby applications to build bigger were approved within 1,312.3 ft (400.00 m), some with conditions. 1 were refused.');
    expect(r.values['o2.nbr.answer']).toBe(r.values['o1.nbr.answer']);
    expect(r.values['o3.nbr.answer']).toBe('We found no decided houseplex applications within 3,280.8 ft (1,000.00 m) in the City records we could classify.');
    expect(r.values['o5.nbr.answer']).toBe('We found no decided garden suite applications within 2,460.6 ft (750.00 m) in the City records we could classify.');
    for (const o of ['o1', 'o2', 'o3', 'o4', 'o5', 'o7']) expect([r.flags[`nbr_read_${o}`], r.flags[`nbr_unread_${o}`]], o).toEqual([true, false]);
    expect(Object.keys(r.values).filter((k) => k.endsWith('.nbr.answer')).sort()).toEqual(['o1', 'o2', 'o3', 'o4', 'o5', 'o7'].map((o) => `${o}.nbr.answer`));
  });
  it('none approved, some refused: the none-approved sentence (RR-0667 DEFAULTS), the reach printed', async () => {
    const r = await read({ ...CURRENT_LOT, neighbours: world(rowsOf(0, 2)) });
    expect(r.values['o1.nbr.answer']).toBe('No nearby applications to build bigger were approved within 1,312.3 ft (400.00 m). 2 were refused.');
  });
  it('no decided row: the zero sentence with the family word and the reach', async () => {
    const r = await read({ ...CURRENT_LOT, neighbours: world([]) });
    expect(r.values['o1.nbr.answer']).toBe('We found no decided detached house applications within 1,312.3 ft (400.00 m) in the City records we could classify.');
    expect(r.values['o7.nbr.answer']).toBe('We found no decided addition applications within 1,312.3 ft (400.00 m) in the City records we could classify.');
  });
  it('a since date set: " since {date}" right after the reach in each sentence; 0 prints nothing', async () => {
    const r = await read({ ...CURRENT_LOT, neighbours: world(rowsOf(3, 1, { decision_date: '2024-05-01' }), 20200101) });
    expect(r.values['o1.nbr.answer']).toBe('At least 3 nearby applications to build bigger were approved within 1,312.3 ft (400.00 m) since 1 Jan 2020, some with conditions. 1 were refused.');
    expect(r.values['o3.nbr.answer']).toBe('We found no decided houseplex applications within 3,280.8 ft (1,000.00 m) since 1 Jan 2020 in the City records we could classify.');
    const none = await read({ ...CURRENT_LOT, neighbours: world(rowsOf(0, 1, { decision_date: '2024-05-01' }), 20200101) });
    expect(none.values['o1.nbr.answer']).toBe('No nearby applications to build bigger were approved within 1,312.3 ft (400.00 m) since 1 Jan 2020. 1 were refused.');
    const all = await read({ ...CURRENT_LOT, neighbours: world(rowsOf(3, 1)) });
    expect(String(all.values['o1.nbr.answer'])).not.toContain('since');
  });
  it('bad settings (missing, out of bounds) or no centroid: no answer, every family option unread, and the report still serves', async () => {
    for (const w of [NO_NEIGHBOUR_SETTINGS, { ...world([]), settings: makeNeighbourSettingRows({ nearby_coa_reach_m_detached: 5 }) }, { ...world(rowsOf(3, 1)), centroid: null }]) {
      const r = await read({ ...CURRENT_LOT, neighbours: w });
      expect(Object.keys(r.values).filter((k) => k.endsWith('.nbr.answer'))).toEqual([]);
      expect(r.flags).toMatchObject(NBR_UNREAD);
      expect(r.values['o1.size.value']).toBe('2,670');
    }
  });
  it('a thrown or timed-out neighbours read: logged once (report-neighbours, the parcel id only), every family option unread, the report still serves', async () => {
    const r = await read({ ...CURRENT_LOT, neighbours: 'throws' });
    expect(r.flags).toMatchObject(NBR_UNREAD);
    expect(r.values['o1.size.value']).toBe('2,670');
    expect(logError).toHaveBeenCalledTimes(1);
    expect(logError.mock.calls[0]?.[0]).toBe('report-neighbours');
    expect(logError.mock.calls[0]?.[2]).toEqual({ parcelId: REF });
    expect((poolQuery.mock.calls as Array<[string]>).map((c) => c[0])).toContain('ROLLBACK');
  });
  it('a thrown record read still propagates (only the neighbours read is caught)', async () => {
    use({ ...CURRENT_LOT, neighbours: world(rowsOf(1, 0)) });
    poolQuery.mockImplementationOnce(async () => { throw new Error('parcels down'); });
    await expect(readCustomerPageResponse(REF)).rejects.toThrow('parcels down');
  });
  it('a hidden option has no parts: its answer is never drawn even when it is read', async () => {
    const r = (await read({ ...CURRENT_LOT, neighbours: world(rowsOf(3, 1)) })) as unknown as Json;
    const page = buildPage({ ...r, hidden: ['o1'] }, reportCtx);
    expect((page.sections as Json[]).some((x) => x.id === 'o1')).toBe(false);
  });
});

// task-519 (MF-122 C1; RR-0867 item 2, RR-0655 item 2 "Add it? if we have it", RR-0657 "yes leave off", RR-0685 and RR-0686 Q5, RR-0705, RR-0706): the
// neighbours project cards in the customer read: response.projects for Options 1 to 4 (never a value), the strip flags nbr_cards_<o> from the list sent, and
// the lineage counts of what the builder left off. The rows are planted with the typed factories (makeNeighbourRow, makeCoaNoticeVariance, makeCoaNeighbourPermit).
describe('T2 task-519 (MF-122): the neighbours project cards in the customer read', () => {
  beforeEach(() => { live.on = true; });
  type Card = { address: string; decision: string; date?: string; desc?: string; area?: string; lines?: { label: string; from: string; to: string }[] };
  type Resp = { values: Json; flags: Record<string, boolean>; projects?: Record<string, { region: string; cards: Card[] }> };
  const world = (rows: ReturnType<typeof makeNeighbourRow>[], cardsMax = 10): NeighboursWorld => ({ settings: makeNeighbourSettingRows({ nearby_coa_cards_max: cardsMax }), centroid: { lat: 43.7, lng: -79.4 }, today: '2026-12-04', rows });
  /** One stored variance item as the neighbours read hands it over, from the typed notice-variance row. */
  const item = (o: Partial<ReturnType<typeof makeCoaNoticeVariance>> = {}): NeighbourVariance => {
    const v = makeCoaNoticeVariance({ target: 'height_m', decision: 'approved', required_value: 10, required_unit: 'm', proposed_value: 10.9, proposed_unit: 'm', ...o });
    return { target: v.target, target_status: v.target_status, parse_status: v.parse_status, decision: v.decision, required_value: v.required_value, required_unit: v.required_unit, proposed_value: v.proposed_value, proposed_unit: v.proposed_unit, retired_at: null };
  };
  const permit = (sqm: number | null): NeighbourPermit => { const p = makeCoaNeighbourPermit({ residential_sqm: sqm }); return { permit_num: p.permit_num, residential_sqm: p.residential_sqm, work: p.work }; };
  const read = async (lot: Lot): Promise<Resp> => {
    poolQuery.mockImplementation(script(lot));
    return (await readCustomerPageResponse(REF)) as unknown as Resp;
  };
  const one = async (row: Partial<ReturnType<typeof makeNeighbourRow>>): Promise<Card | undefined> => (await read({ ...CURRENT_LOT, neighbours: world([makeNeighbourRow(row)]) })).projects?.o1?.cards[0];
  it('cards on Options 1 to 4, newest first, at most cards_max, Option 2 equal to Option 1; each count is min(approved plus refused, cards_max) of the same rows', async () => {
    const det = Array.from({ length: 12 }, (_, i) => makeNeighbourRow({ application_number: `D${i}`, address: `${i + 1} Det Ave`, decision_date: `2025-${String(i + 1).padStart(2, '0')}-01`, decision: i % 3 === 0 ? 'Refused' : 'Approved' }));
    const plex = [makeNeighbourRow({ application_number: 'H1', address: '1 Plex Ave', structure_type: '3+ Unit - Detached' })];
    const suite = [makeNeighbourRow({ application_number: 'S1', address: '1 Suite Ave', structure_type: '2 Unit - Detached' }), makeNeighbourRow({ application_number: 'S2', address: '2 Suite Ave', structure_type: '2 Unit - Detached', decision_date: '2024-06-01' })];
    const r = await read({ ...CURRENT_LOT, neighbours: world([...det, ...plex, ...suite], 10) });
    const p = r.projects ?? {};
    expect(Object.keys(p).sort()).toEqual(['o1', 'o2', 'o3', 'o4']);
    expect(p.o1?.cards.map((c) => c.address)).toEqual(['12 Det Ave', '11 Det Ave', '10 Det Ave', '9 Det Ave', '8 Det Ave', '7 Det Ave', '6 Det Ave', '5 Det Ave', '4 Det Ave', '3 Det Ave']);
    expect(p.o2?.cards).toEqual(p.o1?.cards);
    expect([p.o1?.region, p.o2?.region, p.o4?.region]).toEqual(['Most recent nearby projects, Option 1', 'Most recent nearby projects, Option 2', 'Most recent nearby projects, Option 4']);
    expect([p.o3?.cards.length, p.o4?.cards.map((c) => c.address)]).toEqual([1, ['2 Suite Ave', '1 Suite Ave']]);
    expect(p.o1?.cards[0]).toMatchObject({ decision: 'nbr.decision.approved', date: 'Dec 2025' });
    expect(p.o1?.cards[2]).toMatchObject({ decision: 'nbr.decision.refused', date: 'Oct 2025' });
    for (const o of ['o1', 'o2', 'o3', 'o4']) expect(r.flags[`nbr_cards_${o}`], o).toBe(true);
    const three = await read({ ...CURRENT_LOT, neighbours: world(det, 3) });
    expect(three.projects?.o1?.cards).toHaveLength(3);
    expect(String(three.values['o1.nbr.answer'])).toContain('At least 8 nearby applications');
    expect(Object.keys(r.values).filter((k) => k.endsWith('.nbr.projects'))).toEqual([]);
  });
  it('each line is labelled by the ITEM decision: an Approved card prints "allowed" and "asked"; both units by the one length and area rules; the floor area of the linked permit', async () => {
    const c = await one({ decision_date: '2026-03-10', variances: [item(), item({ target: 'side_setback_m', decision: 'refused', required_value: 1.2, proposed_value: 0.9 })], permits: [permit(320)] });
    expect(c).toEqual({
      address: '12 Test Ave', decision: 'nbr.decision.approved', date: 'Mar 2026', desc: 'To construct a new two-storey detached house.', area: '3,444 sq ft (320 m²)',
      lines: [{ label: 'Height allowed', from: '32.8 ft (10.00 m)', to: '35.8 ft (10.90 m)' }, { label: 'Side yard asked', from: '3.9 ft (1.20 m)', to: '3.0 ft (0.90 m)' }],
    });
  });
  it('a Refused card: its refused items print "asked" and a granted item on it is left off', async () => {
    const c = await one({ decision: 'Refused', variances: [item({ target: 'rear_setback_m', decision: 'refused', required_value: 7.5, proposed_value: 6 }), item({ decision: 'approved' })] });
    expect(c?.decision).toBe('nbr.decision.refused');
    expect(c?.lines).toEqual([{ label: 'Rear yard asked', from: '24.6 ft (7.50 m)', to: '19.7 ft (6.00 m)' }]);
  });
  it('an item whose decision is unknown or pending, a target with no word, a non-whole storey count, equal from and to strings, and a duplicate item: each line is left off; the card stays', async () => {
    const c = await one({ variances: [item({ decision: 'unknown' }), item({ decision: 'pending' }), item({ target: 'no_such_target' }), item({ target: 'height_storeys', required_unit: 'storeys', proposed_unit: 'storeys', required_value: 2, proposed_value: 2.5 }),
      item({ required_value: 10, proposed_value: 10.001 }), item({ target: 'fsi', required_unit: 'ratio', proposed_unit: 'ratio', required_value: 0.6, proposed_value: 0.75 }), item({ target: 'fsi', required_unit: 'ratio', proposed_unit: 'ratio', required_value: 0.6, proposed_value: 0.75 })] });
    expect(c?.address).toBe('12 Test Ave');
    expect(c?.lines).toEqual([{ label: 'Floor space index allowed', from: '0.60', to: '0.75' }]);
  });
  it('no line when nothing is stored, an empty description left off, no floor area without a linked permit or under 1 m²; no cost and no link travel', async () => {
    for (const permits of [[], [permit(0.4)], [permit(null)]]) {
      const c = await one({ description: '   ', variances: [], permits });
      expect(c).toEqual({ address: '12 Test Ave', decision: 'nbr.decision.approved', date: 'May 2024' });
    }
  });
  it('a decision date after the DB today: the date is left off, the card stays', async () => {
    const c = await one({ decision_date: '2027-01-15' });
    expect(c?.date).toBeUndefined();
    expect(c?.address).toBe('12 Test Ave');
  });
  it('every card addressless: no projects, every strip flag false, and the answer sentence still served', async () => {
    const r = await read({ ...CURRENT_LOT, neighbours: world([makeNeighbourRow({ address: null }), makeNeighbourRow({ application_number: 'B2', address: '  ' })]) });
    expect(r.projects).toBeUndefined();
    for (const o of ['o1', 'o2', 'o3', 'o4']) expect(r.flags[`nbr_cards_${o}`], o).toBe(false);
    expect(String(r.values['o1.nbr.answer'])).toContain('At least 2 nearby applications');
  });
  it('bad settings or a thrown read: no projects and every strip flag false; the report still serves', async () => {
    for (const nb of [NO_NEIGHBOUR_SETTINGS, 'throws' as const]) {
      const r = await read({ ...CURRENT_LOT, neighbours: nb });
      expect(r.projects).toBeUndefined();
      expect(r.flags).toMatchObject({ nbr_cards_o1: false, nbr_cards_o2: false, nbr_cards_o3: false, nbr_cards_o4: false });
      expect(r.values['o1.size.value']).toBe('2,670');
    }
  });
  // task-519 output review round 1 fold (grounder Sonnet-Rule-OG519, out-code-review-p4#4, LOW): a decision date that is not a real day is left off and counted too.
  it('a decision date that is not a real day (1999-02-30): no date on the card, counted in dates_dropped', () => {
    const c = NEIGHBOURS_CONTRACT as unknown as { families: Array<Omit<NeighbourFamily, 'reach_m'>>; patterns: { approved: string; refused: string } };
    const result = selectNeighbours({ rows: [makeNeighbourRow({ decision_date: '1999-02-30' })], families: c.families.map((f) => ({ ...f, reach_m: 400 })), approved: c.patterns.approved, refused: c.patterns.refused, since: null, cardsMax: 10, subjectId: 1 });
    const { response, lineage } = projectStoredPage({ lot: { id: 1, parcel_id: 'P', address: null, zoning: null, columns: {} }, stamp: makeLotStamp(), rows: [], current: CURRENT_SEED_SHAS, neighbours: { status: 'read', result, reach_m: { detached: 400, houseplex: 400, secondary_suite: 400, rear_suite: 400, renovation_expand: 400 }, since: null, today: '2026-12-04' } });
    expect(response.projects?.o1?.cards[0]?.date).toBeUndefined();
    expect(response.projects?.o1?.cards[0]?.address).toBe('12 Test Ave');
    expect(lineage.projects.o1).toEqual({ cards_dropped: 0, lines_dropped: 0, dates_dropped: 1 });
  });
  it('the lineage counts the cards, lines and dates the builder left off, per strip option', () => {
    const c = NEIGHBOURS_CONTRACT as unknown as { families: Array<Omit<NeighbourFamily, 'reach_m'>>; patterns: { approved: string; refused: string } };
    const rows = [
      makeNeighbourRow({ application_number: 'L1', address: null }),
      makeNeighbourRow({ application_number: 'L2', decision: 'Refused', decision_date: '2027-02-01', variances: [item(), item({ decision: 'unknown' }), item({ target: 'side_setback_m', decision: 'refused', required_value: 1.2, proposed_value: 0.9 })] }),
    ];
    const result = selectNeighbours({ rows, families: c.families.map((f) => ({ ...f, reach_m: 400 })), approved: c.patterns.approved, refused: c.patterns.refused, since: null, cardsMax: 10, subjectId: 1 });
    const { response, lineage } = projectStoredPage({ lot: { id: 1, parcel_id: 'P', address: null, zoning: null, columns: {} }, stamp: makeLotStamp(), rows: [], current: CURRENT_SEED_SHAS, neighbours: { status: 'read', result, reach_m: { detached: 400, houseplex: 400, secondary_suite: 400, rear_suite: 400, renovation_expand: 400 }, since: null, today: '2026-12-04' } });
    // the unknown item never reaches the builder (selectNeighbours keeps granted and refused items only); the granted item on the Refused card is counted here.
    expect(lineage.projects.o1).toEqual({ cards_dropped: 1, lines_dropped: 1, dates_dropped: 1 });
    expect(response.projects?.o1?.cards).toEqual([{ address: '12 Test Ave', decision: 'nbr.decision.refused', desc: 'To construct a new two-storey detached house.', lines: [{ label: 'Side yard asked', from: '3.9 ft (1.20 m)', to: '3.0 ft (0.90 m)' }] }]);
    expect(lineage.projects.o3).toEqual({ cards_dropped: 0, lines_dropped: 0, dates_dropped: 0 });
  });
});

describe('T6 scope: W holds no user check, meters nothing and writes nothing', () => {
  const FILES = ['src/lib/parcels/report-page.ts', 'src/lib/parcels/report-compute.ts', ...fs.readdirSync(path.join(ROOT, 'src/lib/report-projection')).filter((f) => f.endsWith('.ts')).map((f) => `src/lib/report-projection/${f}`)];
  const BAD_IMPORT = /entitlement|usage|openReport|consumer-lookup|api\/parcels\/lookup(?!\/types)|parcel-tool|report-preview-live|@\/lib\/admin|@\/app\/admin|@\/app\/api\/admin|auth\//;
  const BAD_IMPORT_IN = (src: string): string[] => [...src.matchAll(/from '([^']+)'/g)].map((m) => m[1] as string).filter((i) => BAD_IMPORT.test(i));
  it('imports no meter, entitlement, usage, consumer lookup, auth or admin module (report-page.ts, and every file of src/lib/report-projection/)', () => {
    expect(FILES.length).toBeGreaterThan(4);
    for (const f of FILES) expect(BAD_IMPORT_IN(read(f)), f).toEqual([]);
  });
  it('contains no write verb', () => {
    for (const f of FILES) expect(read(f), f).not.toMatch(/\b(INSERT|UPDATE|DELETE|TRUNCATE)\s/);
  });
  it('the only db import of report-page.ts is the pool', () => {
    const imports = [...read('src/lib/parcels/report-page.ts').matchAll(/from '(@\/lib\/db\/[^']*)'/g)].map((m) => m[1]);
    expect(imports).toEqual(['@/lib/db/client']);
    expect(read('src/lib/parcels/report-page.ts')).toMatch(/import \{ pool \} from '@\/lib\/db\/client';/);
  });
  it('the fence is not vacuous: planted imports are caught', () => {
    expect(BAD_IMPORT_IN("import { storedPageResponse } from '@/lib/admin/report-preview-live/stored-page';")).toHaveLength(1);
    expect(BAD_IMPORT_IN("import { openReport } from '@/lib/entitlements';")).toHaveLength(1);
    expect(BAD_IMPORT_IN("import { getCurrentUserContext } from '@/lib/auth/get-user-context';")).toHaveLength(1);
    expect(BAD_IMPORT_IN("import { pool } from '@/lib/db/client';")).toEqual([]);
  });
});

describe('T7 the route: the real lookup route over the real read module', () => {
  const req = (qs: string): NextRequest => ({ url: `https://x.test/api/parcels/lookup?${qs}`, nextUrl: { pathname: '/api/parcels/lookup' }, headers: { get: () => null } } as unknown as NextRequest);
  const call = async (): Promise<{ status: number; body: { data: (Json & { page: Json | null }) | null } }> => {
    const res = await GET(req('parcelId=P-123'));
    return { status: res.status, body: (await res.json()) as { data: (Json & { page: Json | null }) | null } };
  };
  const meterLog = (): Json => (logInfo.mock.calls.find((c) => c[1] === 'consumer parcel lookup')?.[2] ?? {}) as Json;
  beforeEach(() => {
    live.on = true;
    // the transitional lead_gen path (unmetered), as parcels-lookup-page.logic.test.ts does: the page logic is the same on both access paths
    vi.mocked(getCurrentUserContext).mockResolvedValue({ uid: UID, subscription_status: 'active' } as never);
    vi.mocked(fetchParcelById).mockResolvedValue({ parcel_id: REF, lot_size_sqm: 400, neighbourhood_id: null, __display_address: '1 Test St' } as never);
    vi.mocked(resolveAddress).mockResolvedValue({ match: { parcelId: REF, matchType: 'exact', address: '1 Test St' }, candidates: [], truncated: false, resolution: 'unique', lotMap: null } as never);
  });
  it('a current lot: 200, the page is the mobile view of the stored page, and the log says a page was sent', async () => {
    use(CURRENT_LOT);
    const r = await call();
    expect(r.status).toBe(200);
    // task-557 (MF-145 C2, dated 2026-12-23): lookup-flow copies the counts onto the page beside the view (mobilePageView builds the view only); prior pin
    // toEqual(mobilePageView(EXPECTED_CURRENT)).
    // task-574 (MF-161 C2, dated 2026-12-23; plan A14): + scenes from the picture facts; prior pin { ...mobilePageView(EXPECTED_CURRENT), counts: COUNTS_LOCKED }.
    expect(r.body.data?.page).toEqual({ ...mobilePageView(EXPECTED_CURRENT), counts: COUNTS_LOCKED, scenes: SCENES_CURRENT });
    expect(meterLog().page).toBe(true);
  });
  it('a current lot is read, never computed (W first)', async () => {
    use(CURRENT_LOT);
    await call();
    expect(computeLot).not.toHaveBeenCalled();
    expect(meterLog().page_source).toBe('stored');
    expect(meterLog().record).toBe('none');
  });
  const COMPUTED = (): ComputedLot => ({
    response: EXPECTED_CURRENT, parcel_pk: 7, stamp: STAMP, rows: ROWS().map((r) => ({ ...r, content_sha: `c-${r.field_id}` })),
    inputs: makeRecordInputs({ read_at: '2026-11-29T12:00:00.000Z' }),
  });
  it('a stale lot computes and stores (LOAD.1, ST.P1): 200, the page is the mobile view of the computed response, the record is written after the meter', async () => {
    use({ ...CURRENT_LOT, rows: ROWS({ catalogue_sha: OLD_SHA }) });
    vi.mocked(computeLot).mockResolvedValueOnce(COMPUTED());
    const r = await call();
    expect(r.status).toBe(200);
    expect(computeLot).toHaveBeenCalledWith(REF);
    // task-557 (MF-145 C2, dated 2026-12-23): the computed response carries counts, copied onto the page; prior pin toEqual(mobilePageView(EXPECTED_CURRENT)).
    expect(r.body.data?.page).toEqual({ ...mobilePageView(EXPECTED_CURRENT), counts: COUNTS_LOCKED });
    expect(meterLog().page).toBe(true);
    expect(meterLog().page_source).toBe('computed');
    expect(meterLog().meter).toBe('unmetered');
    expect(meterLog().record).toBe('written');
    expect(typeof meterLog().compute_ms).toBe('number');
  });
  it('a stale lot the engine cannot compute (null): 200 with page null, and the log says no page', async () => {
    use({ ...CURRENT_LOT, rows: ROWS({ catalogue_sha: OLD_SHA }) });
    vi.mocked(computeLot).mockResolvedValueOnce(null);
    const r = await call();
    expect(r.status).toBe(200);
    expect(r.body.data?.page).toBeNull();
    expect(meterLog().page).toBe(false);
    expect(meterLog().page_source).toBe('none');
  });
  it('a thrown compute is a 500 with no payload and nothing logged as a lookup (no meter), not a miss', async () => {
    use({ ...CURRENT_LOT, rows: ROWS({ catalogue_sha: OLD_SHA }) });
    vi.mocked(computeLot).mockRejectedValueOnce(new Error('compute down'));
    const r = await call();
    expect(r.status).toBe(500);
    expect(r.body.data).toBeNull();
    expect(logInfo.mock.calls.find((c) => c[1] === 'consumer parcel lookup')).toBeUndefined();
  });
  it('the switch off: 200 with page null, the real compute gate answers null and the lot tables are never read', async () => {
    live.on = false;
    use(CURRENT_LOT);
    const r = await call();
    expect(r.body.data?.page).toBeNull();
    expect((poolQuery.mock.calls as Array<[string]>).filter(([t]) => /parcel_maxbld_scenarios|parcel_report_records|bylaw_resolution_lot_stamps/.test(t))).toEqual([]);
  });
  it('a thrown read is a 500 with no payload, not a miss', async () => {
    poolQuery.mockImplementation(async (text: string, params?: unknown) => {
      if (isSearchSettings(text, params)) return SEARCH_SETTINGS;
      if (/FROM entitlements/.test(text)) return { rows: [], rowCount: 0 };
      throw new Error('db down');
    });
    const r = await call();
    expect(r.status).toBe(500);
    expect(r.body.data).toBeNull();
    expect(JSON.stringify(r.body)).not.toContain('db down');
  });
  it('the route meters only a produced page: its meter branch is guarded by page === null (source pin)', () => {
    expect(read('src/app/api/parcels/lookup/route.ts')).toMatch(/body\.page === null\) meter = 'not_produced'/);
  });
});

describe('T8 no legacy value anywhere: FE-38 and FE-39 (Spec 135)', () => {
  beforeEach(() => { live.on = true; });
  // task-557 (MF-145 C2, dated 2026-12-23): + counts, the chip counts (a closed core response key, validCounts); prior pin ['page', 'values', 'hidden', 'not_evaluated', 'flags'].
  const DECLARED_TOP = ['page', 'values', 'hidden', 'not_evaluated', 'flags', 'counts']; // task-484: + the producer's page flags (Most space)
  const DECLARED_VALUE_KEYS = new Set(pageBindings().map((b) => b.key));
  const keysDeep = (v: unknown): string[] => (Array.isArray(v) ? v.flatMap(keysDeep) : v !== null && typeof v === 'object' ? Object.entries(v as Json).flatMap(([k, x]) => [k, ...keysDeep(x)]) : []);
  it('the closed top-level keys, for a current page and a gated page', async () => {
    for (const lot of [CURRENT_LOT, GATED_LOT]) {
      use(lot);
      const r = (await readCustomerPageResponse(REF)) as Json;
      expect(Object.keys(r).sort()).toEqual([...DECLARED_TOP].sort());
    }
  });
  it('every key inside `values` is a declared binding key', async () => {
    use(CURRENT_LOT);
    const r = (await readCustomerPageResponse(REF)) as { values: Json };
    expect(DECLARED_VALUE_KEYS.size).toBeGreaterThan(20);
    for (const k of Object.keys(r.values)) expect(DECLARED_VALUE_KEYS.has(k), `values key ${k}`).toBe(true);
  });
  it('no key at any depth is a legacy column name (the consumer withheld set), and no legacy column rides on the parcels row into the page', async () => {
    // a parcels row that carries legacy columns (a SELECT * leak) must not reach the page: the read selects declared columns only
    use({ ...CURRENT_LOT, parcel: makeStoredParcelRow({ parcel_id: REF, estimated_cost_max: 999999, variance_prediction: 1.7 }) });
    const r = await readCustomerPageResponse(REF);
    const found = keysDeep(r).filter((k) => CONSUMER_WITHHELD_LEGACY_COLS.has(k) || /variance|estimated_cost|legacy/i.test(k));
    expect(found).toEqual([]);
    expect(JSON.stringify(r)).not.toMatch(/999999|1\.7/);
    expect(CONSUMER_WITHHELD_LEGACY_COLS.size).toBeGreaterThan(5);
  });
});

describe('T9 parity: one resolver for the admin preview and the customer read', () => {
  beforeEach(() => { live.on = true; });
  it('for the same scripted lot, W (the record rows) returns the page the admin preview projects (the long form, current and gated)', async () => {
    for (const lot of [CURRENT_LOT, GATED_LOT]) {
      use(lot);
      const admin = await storedPageResponse({ query: poolQuery as never }, REF);
      expect(admin.outcome).toBe('ok');
      use(lot);
      const w = await readCustomerPageResponse(REF);
      expect(w).toEqual((admin as { response: unknown }).response);
    }
  });
});

describe('T10 importers: report-page.ts is server code, imported by the lookup flow file, the LOAD.1 compute entry, the record writer and the Tracked Lots list only', () => {
  const walkIn = (root: string, d: string): string[] => (fs.existsSync(path.join(root, d)) ? fs.readdirSync(path.join(root, d), { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? (e.name === 'node_modules' ? [] : walkIn(root, path.join(d, e.name))) : /\.(ts|tsx|js|mjs)$/.test(e.name) ? [path.join(d, e.name)] : [])) : []);
  const IMPORTS = (src: string): boolean => /from '[^']*lib\/parcels\/report-page'/.test(src);
  /** The real walk and filter over a tree root (the plant runs it on a planted tree). */
  const pageImporters = (root: string): { n: number; list: string[] } => {
    const files = [...walkIn(root, 'src'), ...walkIn(root, 'mobile/src'), ...walkIn(root, 'mobile/app')].filter((f) => !f.startsWith('src/tests/') && f !== 'src/lib/parcels/report-page.ts');
    return { n: files.length, list: files.filter((f) => IMPORTS(fs.readFileSync(path.join(root, f), 'utf8'))) };
  };
  // task-269 (MF-51, PLAN-269-v6 section 5 T10): the Tracked Lots list reads the stored page through the same miss rule (pageForVerdict), so it is the third importer.
  // ST.P1 (task-265, plan R3 T10): the record writer reads the record through W and applies the same miss rule, so it joins the list.
  const EXPECTED = ['src/lib/parcels/lookup-flow.ts', 'src/lib/parcels/report-compute.ts', 'src/lib/parcels/report-record.ts', 'src/lib/parcels/tracked.ts']; // STD.ROUTE (task-383): the lookup flow file, not the route, reads the page; LOAD.1 (task-266): the compute entry applies the same miss rule (pageForVerdict), the one place
  it('no component, mobile source or other lib file imports it; the non-test importers are the flow file and the compute entry', () => {
    const r = pageImporters(ROOT);
    expect(r.n).toBeGreaterThan(500);
    expect(r.list).toEqual(EXPECTED);
  });
  it('RED plant: a planted route importing report-page fails the lock; the control tree passes it (same walk and filter)', () => {
    const mk = (extra: boolean): string => {
      const tmp = fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()), 'std-route-'));
      const put = (rel: string, text: string): void => { fs.mkdirSync(path.dirname(path.join(tmp, rel)), { recursive: true }); fs.writeFileSync(path.join(tmp, rel), text); };
      for (const f of EXPECTED) put(f, "import { readCustomerRecord } from '@/lib/parcels/report-page';\n");
      if (extra) put('src/app/api/parcels/lookup/route.ts', "import { readCustomerRecord } from '@/lib/parcels/report-page';\n");
      return tmp;
    };
    const control = mk(false); const planted = mk(true);
    expect(pageImporters(control).list).toEqual(EXPECTED);
    expect(pageImporters(planted).list).not.toEqual(EXPECTED);
    fs.rmSync(control, { recursive: true, force: true }); fs.rmSync(planted, { recursive: true, force: true });
  });
  it('the fence is not vacuous', () => {
    expect(IMPORTS("import { readCustomerRecord } from '@/lib/parcels/report-page';")).toBe(true);
  });
});

// task-518 (MF-121 commit 1b; FE-05 no maths in the UI; reality-check#8): the lot rows show each stored value as it is; frontage × depth is never
// compared with the City's lot size on screen.
describe('task-518 the lot rows as stored', () => {
  beforeEach(() => { live.on = true; });
  it('a row whose frontage × depth (10 m × 30 m = 300 m²) differs from lot_size_sqm (395.6 m²) shows each value as stored', async () => {
    use({ ...CURRENT_LOT, parcel: makeStoredParcelRow({ ...PARCEL_ROW, frontage_m: '10', depth_m: '30' }) });
    const r = (await readCustomerPageResponse(REF))?.values as Record<string, string> | undefined;
    expect(r?.['lot.size']).toBe('4,258 sq ft · 396 m²');
    expect([r?.['lot.frontage'], r?.['lot.depth']]).toEqual(['32.8 ft (10.00 m)', '98.4 ft (30.00 m)']);
    expect(r?.['lot.neighbourhood.value']).toBe('Annex (95)');
  });
});

// T11 stays the LAST describe of this file: case (a) resets the module registry and plants a mock of the projection module; its finally undoes
// both, and every describe above uses static imports bound at load (the doMock form of src/tests/maxbld-web-pages.logic.test.ts:113-119).
// Gates 4 and 5 of the task-442 plan section 0 (the src SQL ledger catalog membership, consumer-registry declared writers) are not repeated here.
describe('T11 fe.27: a parcels column the page binds but the static parcels read does not select fails at load (task-442)', () => {
  const PROJECT = '@/lib/report-projection/project';
  const PLANTED: Binding = { section: 'lot', building_type: null, key: 'lot.fsi', unitPart: false, rule: 'int', field: 'max_build_fsi', source: { kind: 'parcels', column: 'max_build_fsi' } };
  const parcelsColumns = (): string[] => [...new Set(pageBindings().flatMap((b) => (b.source.kind === 'parcels' ? [b.source.column] : [])))].sort();
  it('(a) planted binding: importing the read module throws, naming the column', async () => {
    try {
      expect(parcelsColumns()).not.toContain('max_build_fsi'); // the planted column is not one of the four selected columns (read-stored.ts:28)
      vi.resetModules();
      vi.doMock(PROJECT, async (orig) => {
        const real = await orig<typeof import('@/lib/report-projection/project')>();
        return { ...real, pageBindings: () => [...real.pageBindings(), PLANTED] };
      });
      await expect(import('@/lib/report-projection/read-stored')).rejects.toThrow('MB-93: page field source parcels:max_build_fsi is not in the static parcels read');
    } finally {
      vi.doUnmock('@/lib/report-projection/project');
      vi.resetModules();
    }
  });
  it('(b) control: the real module imports, and the scripted read returns exactly the parcels columns the page binds', async () => {
    const mod = await import('@/lib/report-projection/read-stored');
    expect(typeof mod.readLotFacts).toBe('function');
    const lot = await mod.readLotFacts({ query: script(CURRENT_LOT) as never }, REF);
    expect(parcelsColumns().length).toBeGreaterThan(0);
    // task-484 the footer date commit (dated 2026-12-01; RR-0661 Q2, RR-0664): the lot facts also carry the by-law results columns the page binds (the footer
    // date, read inside the same parcels statement); prior pin: the parcels columns only.
    const resolutionColumns = [...new Set(pageBindings().flatMap((b) => (b.source.kind === 'bylaw_resolution_lots' ? [b.source.column] : [])))];
    // task-522 (MF-127 commit 1, dated 2026-12-07): + table_version, the second member (the size sheet version line); prior pin ['resolved_at'].
    expect([...resolutionColumns].sort()).toEqual(['resolved_at', 'table_version']);
    // the 8 hex the line shows is the start of the table_version read for the same planted lot
    expect(String(lot?.columns.table_version).startsWith('ab12cd34')).toBe(true);
    // task-518 (MF-121 commit 1b, dated 2026-12-07; RR-0866): + neighbourhoods.name, the lot's neighbourhood name read inside the same statement and keyed
    // with its table prefix; prior pin: the parcels and by-law results columns only.
    // task-574 (MF-161 C2, dated 2026-12-23; plan A13): + abuts_laneway (LANE_COLUMNS, read for the picture facts, not a page binding); prior pin without it.
    expect(Object.keys(lot?.columns ?? {}).sort()).toEqual([...parcelsColumns(), ...resolutionColumns, 'neighbourhoods.name', 'abuts_laneway'].sort());
    expect(lot?.columns['neighbourhoods.name']).toBe('Annex (95)');
  });
});

// task-138 (MF-141; PLAN-138-v2 section 3.3 and 4.1 T7; RR-1228): a renovation option is shown only from the stored row of its own size field. Four cases
// built from rows in the shape the engine writes (scripts/lib/compute/maxbld/renovation.js: one row per renovation field, metric value, the not_evaluated
// reason one comma-joined string), each with its planted twin.
describe('T7 task-138: the six renovation options are shown, hidden or not evaluated by the stored row of their own size field', () => {
  const SIX = ['o7', 'o9', 'o10', 'o11', 'o12', 'o13'];
  const LOT = { id: 9, parcel_id: 'P-9', address: null, zoning: null, columns: { lot_size_sqm: 300 } };
  const rr = (bt: string, field: string, status: string, value: string | null, extra: Partial<StoredRow> = {}): StoredRow =>
    makeStoredScenarioRow({ ...CURRENT_SEED_SHAS, building_type: bt, field_id: field, status, value, unit: 'm2', reason: null, switches: [], ...extra });
  const proj = (rows: StoredRow[]) => projectStoredPage({ lot: LOT, stamp: makeLotStamp(), rows, current: CURRENT_SEED_SHAS });
  const sizeKeys = (o: string): string[] => [`${o}.size.value`, `${o}.size.unit`, `${o}.size.m2`];
  /** The rows of the three drawn new-build types: permitted and a computed size of each option they draw (o1 to o4). */
  const drawnRows = (): StoredRow[] => pageBindings().filter((b) => ['o1', 'o2', 'o3', 'o4'].includes(b.section) && b.key === `${b.section}.size.value` && b.source.kind === 'catalogue')
    .flatMap((b) => [rr(b.building_type as string, 'permitted', 'permitted', null), rr(b.building_type as string, (b.source as { field_id: string }).field_id, 'computed', '200')]);
  const headingOf = (resp: unknown): unknown => ((buildPage(resp as Record<string, unknown>, reportCtx).sections as Array<{ kind: string; parts: Array<{ role: string; text: string }> }>).find((x) => x.kind === 'summary')?.parts.find((p) => p.role === 'heading')?.text);
  const hiddenProblems = (r: ReturnType<typeof proj>): string[] => SIX.flatMap((o) => [
    ...(r.response.hidden.includes(o) ? [] : [`${o} not hidden`]),
    ...(r.lineage.options[o]?.shown_as === 'hidden' && r.lineage.options[o]?.reason === null ? [] : [`${o} lineage ${String(r.lineage.options[o]?.shown_as)}`]),
    ...sizeKeys(o).filter((k) => r.response.values[k] !== undefined).map((k) => `${k} sent`),
    ...(r.response.flags[`most_space_${o}`] === true ? [`most_space_${o} true`] : []),
  ]);
  it('(a) no rows, and a lot with full rows for the three drawn types: the six are hidden, send no size key and win no Most space; the summary counts four (task-560: o5, o6 and o8 outside ready; prior: seven); planted: a permitted row on renovation_addition keeps o7 and o9 hidden', () => {
    expect(hiddenProblems(proj([]))).toEqual([]);
    expect(headingOf(proj([]).response)).toBe('4 options'); // task-560 (MF-148 C3, dated 2026-12-22; RR-1270 item 4, RR-1301): o5, o6 and o8 are outside ready and hidden at every read (13 minus the six renovations minus the three not ready); prior pin '7 options'
    const full = proj(drawnRows());
    expect(hiddenProblems(full)).toEqual([]);
    expect(SIX.some((o) => full.response.not_evaluated.includes(o))).toBe(false);
    const planted = proj([...drawnRows(), rr('renovation_addition', 'permitted', 'permitted', null)]);
    expect(hiddenProblems(planted)).toEqual([]);
  });
  it('(b) a computed row shows its option with its size in feet and metres as the server formats it and joins Most space; the badge reads the stored confidence word or none; planted: a not_evaluated row sends none of the three, and a hand-set value is caught', () => {
    const r = proj([rr('renovation_addition', 'reno_back_gfa_m2', 'computed', '50.17', { switches: [{ confidence: 'medium' }] })]);
    expect([r.response.hidden.includes('o7'), r.response.not_evaluated.includes('o7'), r.lineage.options.o7?.shown_as]).toEqual([false, false, 'shown']);
    const sizeOf = (v: Record<string, string>): string[] => sizeKeys('o7').map((k) => v[k] ?? '');
    expect(sizeOf(r.response.values)).toEqual(['540', 'sq ft', '50 m²']);
    expect(r.response.flags.most_space_o7).toBe(true);
    expect(r.response.values['o7.size.badge']).toBe('Medium confidence');
    expect(proj([rr('renovation_addition', 'reno_back_gfa_m2', 'computed', '50.17')]).response.values['o7.size.badge']).toBeUndefined();
    const ne = proj([rr('renovation_addition', 'reno_back_gfa_m2', 'not_evaluated', null, { reason: 'fit_inputs_missing' })]);
    expect(sizeKeys('o7').map((k) => ne.response.values[k])).toEqual([undefined, undefined, undefined]);
    expect(sizeOf({ ...r.response.values, 'o7.size.value': '541' })).not.toEqual(['540', 'sq ft', '50 m²']);
    // o9 shares the building type and reads its own field: a computed Back row does not show Back and up
    expect(r.response.hidden.includes('o9')).toBe(true);
  });
  it('(c) a not_applicable row hides its option; planted: a computed row shows it', () => {
    const na = proj([rr('renovation_interior', 'reno_existing_gfa_m2', 'not_applicable', null, { reason: 'no_coa_form' })]);
    expect([na.response.hidden.includes('o11'), na.lineage.options.o11?.shown_as]).toEqual([true, 'hidden']);
    const shown = proj([rr('renovation_interior', 'reno_existing_gfa_m2', 'computed', '120')]);
    expect([shown.response.hidden.includes('o11'), shown.lineage.options.o11?.shown_as]).toEqual([false, 'shown']);
  });
  it('(d) a not_evaluated row (the engine\'s comma-joined reason) is in not_evaluated with no size key, no reason sentence and no sentence asking for an entry; planted: a reason with a status text sends that sentence and reason_o7; a reason part bound to a size field fails at load', () => {
    const ne = proj([rr('renovation_addition', 'reno_back_gfa_m2', 'not_evaluated', null, { reason: 'existing_depth_beyond_lot,fit_inputs_missing' })]);
    expect([ne.response.not_evaluated.includes('o7'), ne.response.hidden.includes('o7')]).toEqual([true, false]);
    expect(sizeKeys('o7').map((k) => ne.response.values[k])).toEqual([undefined, undefined, undefined]);
    expect([ne.response.values['o7.panel.reason'], ne.response.flags.reason_o7]).toEqual([undefined, false]);
    expect(Object.values(ne.response.values).some((v) => /house details|enter/i.test(String(v)))).toBe(false);
    const twin = proj([rr('renovation_addition', 'reno_back_gfa_m2', 'not_evaluated', null, { reason: 'no_existing_house' })]);
    const sentence = (JSON.parse(fs.readFileSync(path.join(process.cwd(), 'scripts/surfaces/_schema/report-presentation.json'), 'utf8')) as { status_text: Record<string, string> }).status_text['not_evaluated:no_existing_house'];
    expect([twin.response.values['o7.panel.reason'], twin.response.flags.reason_o7]).toEqual([sentence, true]);
    const page = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'scripts/surfaces/_schema/report-page.json'), 'utf8')) as { sections: Array<{ id: string; parts: Array<Record<string, unknown>> }> };
    page.sections.find((x) => x.id === 'o7')!.parts.find((p) => p.rule === 'reason_text')!.field = 'reno_back_gfa_m2';
    expect(() => pageBindings(page)).toThrow('the reason_text rule binds the permitted field only (reno_back_gfa_m2)');
  });
});

// task-554 (MF-142; PLAN-554-v4 sections 3.6 and 3.11, TA4, TA5 and TA10; RR-1025, RR-1198, RR-1022 Q2): the Addition row's "(estimated)" flag est_o7 and the
// No Back fits rule. Every planted row is built with makeStoredScenarioRow; each lock has its planted twin. The engine word of the assumed depth and the two
// no-Back words are read from building-types.json (no word typed here twice).
describe('task-554 the Back figures: est_o7 and the No Back fits rule (TA4, TA5, TA10)', () => {
  const BT = JSON.parse(read('scripts/seeds/bylaw/building-types.json')) as { renovation: { words: { flag: { existing_depth_assumed: string }; not_applicable_reasons: string[] } } };
  const ASSUMED = BT.renovation.words.flag.existing_depth_assumed;
  const LOT = { id: 554, parcel_id: 'P-554', address: null, zoning: null, columns: { lot_size_sqm: 300 } };
  const BACK: Record<string, string> = { reno_back_gfa_m2: '50.2', reno_back_depth_fit_m: '4.32', reno_back_width_m: '5.81', reno_back_rear_yard_m: '6.08', reno_back_footprint_fit_m2: '25.1', reno_back_storeys: '2', reno_back_height_m: '5.54', reno_back_main_wall_m: '5.24' };
  const rows = (over: Record<string, Partial<StoredRow>> = {}, bt = 'renovation_addition'): StoredRow[] => Object.entries(BACK).map(([f, v]) => makeStoredScenarioRow({ ...CURRENT_SEED_SHAS, building_type: bt, field_id: f, status: 'computed', value: v, unit: null, reason: null, flags: [], ...(over[f] ?? {}) }));
  const proj = (rs: StoredRow[]) => projectStoredPage({ lot: LOT, stamp: makeLotStamp(), rows: rs, current: CURRENT_SEED_SHAS });
  const o7Parts = (r: ReturnType<typeof proj>): Array<{ role: string; text: string }> => ((buildPage(r.response as unknown as Record<string, unknown>, reportCtx).sections as Array<{ id: string; parts: Array<{ role: string; text: string }> }>).find((x) => x.id === 'o7')?.parts ?? []);
  const STATUS = (JSON.parse(read('scripts/surfaces/_schema/report-presentation.json')) as { status_text: Record<string, string> }).status_text;
  const noBack = (word: string): Record<string, Partial<StoredRow>> => ({ reno_back_gfa_m2: { value: '0' }, reno_back_height_m: { status: 'not_applicable', value: null, reason: word }, reno_back_main_wall_m: { status: 'not_applicable', value: null, reason: word } });
  const o7Keys = (v: Record<string, string>): string[] => Object.keys(v).filter((k) => k.startsWith('o7.') && !['o7.row.corner', 'o7.row.heritage', 'o7.row.ravine', 'o7.size.ver', 'o7.panel.reason'].includes(k)).sort();

  it('TA4: a sent Addition value whose stored row carries the assumed-depth word sets est_o7 and builds "(estimated)" under the Addition row of the size sheet only', () => {
    const r = proj(rows({ reno_back_depth_fit_m: { flags: [ASSUMED] } }));
    expect(r.response.values['o7.row.addition']).toBe('14.2 ft (4.32 m)');
    expect(r.response.flags.est_o7).toBe(true);
    const subs = o7Parts(r).filter((p) => p.role === 'size.row.sub');
    expect(subs.map((p) => p.text)).toEqual(['(estimated)']);
    expect(o7Parts(r).filter((p) => /^(above|side)\./.test(p.role)).some((p) => p.text === '(estimated)')).toBe(false);
  });
  it('TA5: no assumed-depth word, or the word on a row not computed (no Addition value sent), gives est_o7 false and no sub part; planted: the word on the Footprint row alone does not set it', () => {
    for (const r of [proj(rows()), proj(rows({ reno_back_depth_fit_m: { status: 'not_evaluated', value: null, reason: 'fit_inputs_missing', flags: [ASSUMED] } })), proj(rows({ reno_back_footprint_fit_m2: { flags: [ASSUMED] } }))]) {
      expect(r.response.flags.est_o7).toBe(false);
      expect(o7Parts(r).filter((p) => p.role === 'size.row.sub')).toEqual([]);
    }
  });
  it('TA10 (a): a height row not_applicable back_below_min_depth (size computed 0) makes Addition Back not evaluated with that reason: See details reads No Back fits; no o7 cost, size or figure key; no picture storeys; est_o7 false', () => {
    const r = proj(rows({ ...noBack('back_below_min_depth'), reno_back_depth_fit_m: { flags: [ASSUMED] } }));
    expect([r.response.not_evaluated.includes('o7'), r.response.hidden.includes('o7'), r.lineage.options.o7?.shown_as, r.lineage.options.o7?.reason]).toEqual([true, false, 'not_evaluated', 'back_below_min_depth']);
    expect([r.response.values['o7.panel.reason'], r.response.flags.reason_o7]).toEqual(['No Back fits', true]);
    expect(o7Keys(r.response.values)).toEqual([]);
    expect([r.response.flags.est_o7, r.response.flags.most_space_o7, r.picture_facts.o7?.storeys]).toEqual([false, false, null]);
  });
  it('TA10 (b): no_back_room reads Not yet evaluated; planted twins: a computed height row stays shown with its figures; o9 with the same rows stays shown', () => {
    const r = proj(rows(noBack('no_back_room')));
    expect([r.lineage.options.o7?.shown_as, r.lineage.options.o7?.reason, r.response.values['o7.panel.reason']]).toEqual(['not_evaluated', 'no_back_room', 'Not yet evaluated']);
    const shown = proj(rows());
    expect([shown.lineage.options.o7?.shown_as, shown.lineage.options.o7?.reason, shown.response.values['o7.size.value'], shown.response.values['o7.side.height']]).toEqual(['shown', null, '540', '18.2 ft (5.54 m)']);
    const o9 = proj([...rows(noBack('back_below_min_depth')), makeStoredScenarioRow({ ...CURRENT_SEED_SHAS, building_type: 'renovation_addition', field_id: 'reno_addition_gfa_m2', status: 'computed', value: '85', unit: null, reason: null, flags: [] })]);
    expect([o9.lineage.options.o9?.shown_as, o9.lineage.options.o9?.reason]).toEqual(['shown', null]);
    expect(BT.renovation.words.not_applicable_reasons).toEqual(['no_back_room', 'back_below_min_depth']);
  });
  it('TA10 (c): the six Back reason words each have a status text: No Back fits for back_below_min_depth, Not yet evaluated for the other five', () => {
    const words = ['no_back_room', 'back_below_min_depth', 'fit_inputs_missing', 'existing_depth_beyond_lot', 'fitted_height_above_max', 'fitted_main_wall_above_max'];
    expect(words.map((w) => [w, STATUS[`not_evaluated:${w}`]])).toEqual(words.map((w) => [w, w === 'back_below_min_depth' ? 'No Back fits' : 'Not yet evaluated']));
  });
  it('TA10 (d): a size row not_evaluated fit_inputs_missing reads Not yet evaluated in See details; planted twin: a computed size and height stay shown with no reason', () => {
    const r = proj(rows({ reno_back_gfa_m2: { status: 'not_evaluated', value: null, reason: 'fit_inputs_missing' } }));
    expect([r.lineage.options.o7?.shown_as, r.response.values['o7.panel.reason'], r.response.flags.reason_o7]).toEqual(['not_evaluated', 'Not yet evaluated', true]);
    const twin = proj(rows());
    expect([twin.lineage.options.o7?.shown_as, twin.response.values['o7.panel.reason'], twin.response.flags.reason_o7]).toEqual(['shown', undefined, false]);
  });
  it('TA10 (e): the arm is the only route: a stored no-Back word on another option, or on a renovation option with no size row, leaves its reason null', () => {
    const o1 = proj([makeStoredScenarioRow({ ...CURRENT_SEED_SHAS }), makeStoredScenarioRow({ ...CURRENT_SEED_SHAS, field_id: 'height_fit_pitched_m', status: 'not_applicable', value: null, reason: 'back_below_min_depth' })]);
    expect([o1.lineage.options.o1?.shown_as, o1.lineage.options.o1?.reason]).toEqual(['shown', null]);
    const noSize = proj([makeStoredScenarioRow({ ...CURRENT_SEED_SHAS, building_type: 'renovation_addition', field_id: 'reno_back_height_m', status: 'not_applicable', value: null, reason: 'back_below_min_depth' })]);
    expect([noSize.lineage.options.o7?.shown_as, noSize.lineage.options.o7?.reason]).toEqual(['hidden', null]);
  });
  it('TA10 (f): a Tracked Lots favourite on an Addition Back with no Back gives the name with no size; planted twin: a computed Back gives its size', async () => {
    const { pickRowOption } = await import('@/lib/parcels/tracked');
    expect(pickRowOption(proj(rows(noBack('back_below_min_depth'))).lineage, 'P-554', 'o7')).toEqual({ optionId: 'o7', optionUnits: null, maxBuild: null });
    expect(pickRowOption(proj(rows()).lineage, 'P-554', 'o7').maxBuild).not.toBeNull();
  });
  // Dated note 2026-12-20 (output review round 1, review#2 of Sonnet-Review-554; prior text kept): the twin was a tautology (a spread copy never equals its
  // source). The check is now a function of the producer's flags and the table's declared est_ flags, and the twin plants est_o9 in a copy of the table: the
  // producer sets no est_o9, so the check fails. Prior twin: expect({ ...r.response.flags, est_o9: true }).not.toEqual(r.response.flags).
  it('pin 8 twin: the producer sends exactly the est flags the table declares (est_o7); a table copy that declares est_o9 fails the check', () => {
    const r = proj(rows());
    const page = JSON.parse(read('scripts/surfaces/_schema/report-page.json')) as { flags: string[] };
    const estProblems = (flags: Record<string, boolean>, declared: string[]): string[] => {
      const sent = Object.keys(flags).filter((k) => k.startsWith('est_')).sort();
      const want = declared.filter((k) => k.startsWith('est_')).sort();
      return JSON.stringify(sent) === JSON.stringify(want) ? [] : [`est flags sent ${sent.join(',')} but declared ${want.join(',')}`];
    };
    expect(estProblems(r.response.flags, page.flags)).toEqual([]);
    expect(Object.keys(r.response.flags).filter((k) => k.startsWith('est_'))).toEqual(['est_o7']);
    expect(estProblems(r.response.flags, [...page.flags, 'est_o9'])).toEqual(['est flags sent est_o7 but declared est_o7,est_o9']);
  });
});

// task-556 (MF-144, PLAN-556-v5 sections 3.2, 3.3 and 5 TC2; RR-1228): the house read on the customer path. readCustomerRecord asks for it (opts.house); the
// Tracked Lots list (readStoredRecord with no opts) and the admin preview never do. A thrown settings read is logged and read as closed (no form), and the page
// is still served.
describe('TC2 task-556 the house read on the customer path', () => {
  const ON = [
    ['house_details_entry_enabled', '1'], ['house_details_footprint_min_sqft', '100'], ['house_details_footprint_max_sqft', '9999'],
    ['house_details_storeys_max', '4'], ['house_details_entries_per_day', '5'], ['house_details_footprint_lot_ratio_max', '3'],
  ].map(([variable_key, variable_value]) => ({ variable_key: variable_key as string, variable_value: variable_value as string }));
  beforeEach(() => { live.on = true; seedLift.enabledMax = 1; });
  it('the switch on and nothing stored: house_details_open with the house value (the stepper list, its start, the footprint minimum)', async () => {
    use({ ...CURRENT_LOT, house: ON });
    const r = (await readCustomerPageResponse(REF)) as Json;
    expect(r.flags).toMatchObject({ house_details_open: true, house_details_entered: false });
    expect(r.house).toEqual({ storeys: [0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4].map((v) => ({ value: v, label: String(v) })), start: 3, footprint_min_sqft: 100 });
    expect(() => mobilePageView(r)).not.toThrow();
  });
  it('all three stored, the switch off: house_details_entered and no house key', async () => {
    seedLift.enabledMax = 0;
    use({ ...CURRENT_LOT, house: ON, owner: { footprint_m2: '94.76', storeys: '2', basement: 'finished' } });
    const r = (await readCustomerPageResponse(REF)) as Json;
    expect(r.flags).toMatchObject({ house_details_open: false, house_details_entered: true });
    expect(Object.keys(r)).not.toContain('house');
  });
  it('a partial set: both flags false, logged once, no house key', async () => {
    use({ ...CURRENT_LOT, house: ON, owner: { footprint_m2: '94.76' } });
    const r = (await readCustomerPageResponse(REF)) as Json;
    expect(r.flags).toMatchObject(HOUSE_OFF);
    expect(Object.keys(r)).not.toContain('house');
    expect(logWarn.mock.calls.filter((c) => c[0] === 'report-house-details')).toEqual([['report-house-details', 'partial house set', { parcel_id: REF }]]);
  });
  it('a thrown settings read: logError, both flags false, no house key, the page still served', async () => {
    use({ ...CURRENT_LOT, house: 'throws' });
    const r = (await readCustomerPageResponse(REF)) as Json;
    expect(r).not.toBeNull();
    expect(r.flags).toMatchObject(HOUSE_OFF);
    expect(Object.keys(r)).not.toContain('house');
    expect(logError.mock.calls.some((c) => c[0] === 'report-house-details')).toBe(true);
  });
  it('the Tracked Lots read (readStoredRecord with no opts) reads no house settings and sends both flags false', async () => {
    use({ ...CURRENT_LOT, house: ON });
    const { readStoredRecord } = await import('@/lib/report-projection/read-stored');
    const s = await readStoredRecord({ query: (...a: unknown[]) => poolQuery(...a) } as never, REF, 'S-CUR');
    expect(s?.response.flags).toMatchObject(HOUSE_OFF);
    expect(poolQuery.mock.calls.some((c) => (c[1] as unknown[] | undefined)?.[0] instanceof Array && ((c[1] as unknown[])[0] as unknown[]).includes('house_details_entry_enabled'))).toBe(false);
  });
});
