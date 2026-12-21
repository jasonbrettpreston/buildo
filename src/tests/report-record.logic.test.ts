// SPEC LINK: backlog/docs/doc-16 - McStorage-policy-v2.md P3 (every stored record carries its stamp), P4 (a stale stamp is never served and is recomputed),
//            P6 (one record per (parcel, option)), P7 (metric numbers and codes only); docs/specs/03-mobile/100_mobile_parcel_cost_tool.md (the stored report record).
//
// ST.P1 (task-265, plan section 5 R1, the pure half) · the record's stamp compare and the pure record builder. Red first (Spec 08 08_agents.md:490):
// run against a stub of src/lib/parcels/report-record.ts that does nothing, so the red lands on the designed assertions. No database, no mocks.
//   P1 stale    each record stamp part (evaluator, settings, building types, shape, owner input) that differs from the current one is named moved; a
//               record of parcel_report_records with any of the eight stamp parts older is out of date through the one projection, never current
//   P2 builder  the pending record stores only the two drawn types and, per type, permitted plus the bound fields; the core's own status word; no trace;
//               a null stamp part stores nothing; the content sha is the same for the same rows and moves when a row moves
//   P3 shape    the stored field set is the page table's own (RECORD_TYPES, RECORD_FIELDS), and its sha is stable
//   P4 phases   task-501 A1: readOrComputeLot passes computeLot's phases on for a computed page and gives phases null for NOTHING, a stored page and a miss
// Dated 2026-12-04 (task-501 Part A, PLAN-501-v3 section 4; RR-0696 item 12, MD:3589 "12 y"; RR-0749, MD:3887): P4 needs the switch, the record read and
// the one-lot compute mocked, so this file now mocks those three modules (P1 to P3 call no mocked function). Prior text: "No database, no mocks."
import { describe, it, expect, vi } from 'vitest';

const live = vi.hoisted(() => ({ on: true }));
vi.mock('@/lib/surfaces/maxbld-web', async (orig) => ({
  ...(await orig<typeof import('@/lib/surfaces/maxbld-web')>()),
  // Dated 2026-12-21 (task-556, MF-144; RR-1259 item 3 read as the switch split, the route grounder ruling of 2026-12-21): the report data read has its own switch; prior getter: MAXBLD_WEB_LIVE.
  get MAXBLD_REPORT_DATA_LIVE(): boolean { return live.on; },
}));
vi.mock('@/lib/parcels/report-compute', () => ({ computeLot: vi.fn(async () => null) }));
vi.mock('@/lib/parcels/report-page', async (orig) => ({ ...(await orig<typeof import('@/lib/parcels/report-page')>()), readCustomerRecord: vi.fn(async () => null) }));

import { buildPendingRecord, readOrComputeLot } from '@/lib/parcels/report-record';
import { computeLot, type ComputedLot } from '@/lib/parcels/report-compute';
import { readCustomerRecord } from '@/lib/parcels/report-page';
import { projectStoredPage, recordMoved, RECORD_FIELDS, RECORD_SHAPE_SHA, RECORD_TYPES, type RecordCheck, type StoredRow } from '@/lib/report-projection/project';
import { recordStampsOf, recordStoredRows, type RecordRow } from '@/lib/report-projection/read-stored';
import { CURRENT_SEED_SHAS } from '@/lib/report-projection/seed-shas';
import { CURRENT_BUILDING_TYPES_SHA } from '@/lib/report-projection/settings-sha';
import { makeLotStamp, makeRecordEntry, makeRecordInputs, makeReportRecordRow, makeStoredScenarioRow } from './factories';

const CUR: RecordCheck['current'] = { settings_sha: 'S-CUR', building_types_sha: CURRENT_BUILDING_TYPES_SHA, shape_sha: RECORD_SHAPE_SHA, input_stamp: null };
const STAMP = makeLotStamp(); // table_version T1, evaluator_version E1
const LOT = { id: 7, parcel_id: 'P-7', address: null, zoning: null, columns: { lot_size_sqm: '395.6', is_corner_lot: false, is_heritage_designated: null, is_in_ravine_protection_area: null } };
/** A current record row of the detached house: permitted and one computed size. */
const currentRecord = (o: Partial<RecordRow> = {}): RecordRow => makeReportRecordRow({
  option_key: 'detached_house', layer2_table_version: 'T1', layer2_evaluator_version: 'E1', settings_sha: 'S-CUR', ...CURRENT_SEED_SHAS,
  building_types_sha: CURRENT_BUILDING_TYPES_SHA, shape_sha: RECORD_SHAPE_SHA, input_stamp: null,
  fields: [makeRecordEntry(), makeRecordEntry({ id: 'gfa_pitched_m2', status: 'computed', value: 248.05, unit: 'm2' })],
  ...o,
});
const verdictOf = (rows: RecordRow[], current: RecordCheck['current'] = CUR): string =>
  projectStoredPage({ lot: LOT, stamp: STAMP, rows: recordStoredRows(rows), current: CURRENT_SEED_SHAS, record: { stamps: recordStampsOf(rows), current } }).lineage.freshness.verdict;

describe('P1 stale: a parcel_report_records record whose stamp differs in any part is never current', () => {
  it('the current record is current (control)', () => {
    expect(verdictOf([currentRecord()])).toBe('current');
    expect(recordMoved(recordStampsOf([currentRecord()]), 'E1', CUR)).toEqual([]);
  });
  it.each([
    ['layer2_table_version', { layer2_table_version: 'T0' }, 'layer2'],
    ['layer2_evaluator_version', { layer2_evaluator_version: 'E0' }, 'evaluator'],
    ['settings_sha', { settings_sha: 'S-OLD' }, 'settings'],
    ['catalogue_sha', { catalogue_sha: 'f'.repeat(64) }, 'catalogue'],
    ['switchboard_sha', { switchboard_sha: 'f'.repeat(64) }, 'switchboard'],
    ['building_types_sha', { building_types_sha: 'f'.repeat(64) }, 'building_types'],
    ['shape_sha', { shape_sha: 'f'.repeat(64) }, 'shape'],
    ['input_stamp', { input_stamp: '2026-11-01T10:00:00.000Z' }, 'input'],
  ] as const)('stale %s: out of date, the moved part is named', (_col, over, moved) => {
    const rows = [currentRecord(over as Partial<RecordRow>)];
    const p = projectStoredPage({ lot: LOT, stamp: STAMP, rows: recordStoredRows(rows), current: CURRENT_SEED_SHAS, record: { stamps: recordStampsOf(rows), current: CUR } });
    expect(p.lineage.freshness.verdict).toBe('out_of_date');
    expect(p.lineage.freshness.moved).toEqual([moved]);
    expect(p.lineage.freshness.lost).toHaveLength(1);
  });
  it('stale input stamp the other way: a record stamped with an entry, the entry since reverted (current input null), is out of date', () => {
    expect(verdictOf([currentRecord({ input_stamp: '2026-11-01T10:00:00.000Z' })], { ...CUR, input_stamp: null })).toBe('out_of_date');
    expect(verdictOf([currentRecord({ input_stamp: '2026-11-01T10:00:00.000Z' })], { ...CUR, input_stamp: '2026-11-01T10:00:00.000Z' })).toBe('current');
  });
  it('one stale option among current options is enough', () => {
    expect(verdictOf([currentRecord(), currentRecord({ option_key: 'detached_houseplex', settings_sha: 'S-OLD' })])).toBe('out_of_date');
  });
  it('a gated lot is gated whatever its record; no record row is not stored', () => {
    const rows = [currentRecord({ settings_sha: 'S-OLD' })];
    const gated = projectStoredPage({ lot: LOT, stamp: makeLotStamp({ lot_gate: 'under_min_area' }), rows: recordStoredRows(rows), current: CURRENT_SEED_SHAS, record: { stamps: recordStampsOf(rows), current: CUR } });
    expect(gated.lineage.freshness.verdict).toBe('gated');
    expect(verdictOf([])).toBe('not_stored');
  });
});

describe('P2 the pending record (pure)', () => {
  const coreRow = (building_type: string, field_id: string, status: string, value: number | null, o: Partial<StoredRow> = {}): StoredRow =>
    makeStoredScenarioRow({ building_type, field_id, status, value, ...CURRENT_SEED_SHAS, settings_sha: 'S-CUR', content_sha: `c-${building_type}-${field_id}`, ...o });
  const ROWS = (): StoredRow[] => [
    coreRow('detached_house', 'permitted', 'permitted', null), coreRow('detached_house', 'gfa_pitched_m2', 'computed', 248.05),
    coreRow('detached_house', 'trace_only_field_x', 'computed', 1), coreRow('detached_houseplex', 'permitted', 'permitted', null),
    coreRow('detached_houseplex', 'unit_count', 'computed', 4), coreRow('garden_suite_rear', 'permitted', 'permitted', null),
  ];
  const lot = (rows: StoredRow[] = ROWS(), stamp = STAMP): ComputedLot => ({ response: { page: 'v21' }, parcel_pk: 7, stamp, rows, inputs: makeRecordInputs({ read_at: '2026-11-29T12:00:00.000Z' }) });
  it('one option per drawn type with a stored entry, in page order; only permitted and the bound fields; the stamp and the compute start', () => {
    const p = buildPendingRecord(lot());
    expect(p?.parcel_pk).toBe(7);
    expect(p?.computed_at).toBe('2026-11-29T12:00:00.000Z');
    expect(p?.options.map((o) => o.option_key)).toEqual(['detached_house', 'detached_houseplex']); // one option per drawn type WITH a stored entry (task-484: no suite rows here)
    expect(p?.options[0]?.fields.map((f) => f.id)).toEqual(['gfa_pitched_m2', 'permitted']);
    expect(p?.options[0]).toMatchObject({ layer2_table_version: 'T1', layer2_evaluator_version: 'E1', settings_sha: 'S-CUR', ...CURRENT_SEED_SHAS, building_types_sha: CURRENT_BUILDING_TYPES_SHA, shape_sha: RECORD_SHAPE_SHA, input_stamp: null });
    expect(JSON.stringify(p)).not.toMatch(/trace|price|user_id|garden_suite_rear/);
  });
  it('each entry keeps the core\'s own status word (an unknown word is stored as it is; the projection never shows it as a number)', () => {
    const rows = ROWS().map((r) => (r.field_id === 'gfa_pitched_m2' ? { ...r, status: 'unheard_of' } : r));
    const p = buildPendingRecord(lot(rows));
    expect(p?.options[0]?.fields.find((f) => f.id === 'gfa_pitched_m2')?.status).toBe('unheard_of');
  });
  it('a null stamp part stores nothing: no evaluator version, no settings sha, rows that disagree, a row with no content sha', () => {
    expect(buildPendingRecord(lot(ROWS(), makeLotStamp({ evaluator_version: null })))).toBeNull();
    expect(buildPendingRecord(lot(ROWS().map((r) => ({ ...r, settings_sha: null }))))).toBeNull();
    expect(buildPendingRecord(lot(ROWS().map((r, i) => (i === 1 ? { ...r, catalogue_sha: 'other' } : r))))).toBeNull();
    expect(buildPendingRecord(lot(ROWS().map((r, i) => (i === 1 ? { ...r, content_sha: null } : r))))).toBeNull();
  });
  it('no drawn type returned: nothing to store', () => {
    expect(buildPendingRecord(lot([coreRow('garden_suite_rear', 'permitted', 'permitted', null)]))).toBeNull();
  });
  it('the content sha is the same for the same rows and moves when one stored row moves', () => {
    const a = buildPendingRecord(lot())?.options[0]?.content_sha;
    expect(buildPendingRecord(lot())?.options[0]?.content_sha).toBe(a);
    expect(a).toMatch(/^[0-9a-f]{64}$/);
    const moved = ROWS().map((r) => (r.field_id === 'gfa_pitched_m2' ? { ...r, content_sha: 'c-other' } : r));
    expect(buildPendingRecord(lot(moved))?.options[0]?.content_sha).not.toBe(a);
  });
});

describe('P3 the stored set is the page table\'s own', () => {
  // task-138 (MF-141 C2, dated 2026-12-20; plan section 5 row 39, acceptance 20): the five renovation types join (o7 and o9 to o13 bind their size fields), eight types and 31 fields; RECORD_SHAPE_SHA
  // moves, so every stored report is recomputed on its next read. Prior title 'the three drawn types (detached house, detached houseplex, house with secondary
  // suite) and permitted plus the bound catalogue fields (twenty-six of them)'; prior pins three types and 25 fields.
  // task-554 (MF-142 C2, dated 2026-12-20): prior title '... (thirty-one of them)'.
  it('the eight types (the three drawn new-build types and the five renovation types) and permitted plus the bound catalogue fields (thirty-eight of them)', () => {
    expect([...RECORD_TYPES]).toEqual(['detached_house', 'detached_houseplex', 'house_with_secondary_suite', 'renovation_addition', 'renovation_expand', 'renovation_interior', 'renovation_basement_underpinned', 'renovation_basement_finish']); // task-484: Option 4 joins the drawn types
    expect(RECORD_FIELDS).toContain('permitted');
    // task-491 (MF-108; RR-0663 "Absolutely  - approved Recommendation: the fitted house"; RR-0703 item 3), dated 2026-12-03, prior pin 11: footprint_max_m2 leaves
    // (only o1 and o2 bound it), storeys_max stays (o3 binds it), and eight fitted fields join (storeys_fit, wall_storeys_fit, height_fit_m, footprint_fit_m2,
    // front_setback_used_m, rear_yard_fit_m, depth_fit_m, main_wall_height_fit_m); RECORD_SHAPE_SHA moves, so a narrower record is recomputed, never served.
    // task-497 (MF-113; card scope item 3, the record gains front_rear_wall_width_m, 18 to 19; RR-0652 (f) "Just to confirm From above and From the side viws
    // are for the fitted house and not bylaw maximums"), dated 2026-12-03, prior pin 18: the 19th field first binds through the face Width (o2.above.width).
    // task-503 (MF-113; RR-0777 b "it should show them all amoung other numbers"), dated 2026-12-06, prior pin 19: the seven pitched fitted fields Option 1
    // binds join (task-503 folds before task-132, so the pin is 26; task-132 round 2 integration#7); RECORD_SHAPE_SHA moves, so every stored report is recomputed.
    // task-132 (MF-119 C1b, dated 2026-12-18; RR-0697 10 a, RR-0663, RR-1070), prior pin 26: Option 3 stops binding units_flat (payload_only), storeys_max
    // (the fitted storeys pair replaces it) and houseplex_bedrooms (c5 draws no Bedrooms row), so 26 -> 23; C2 adds the two suite fields (25).
    // task-132 (MF-119 C2, dated 2026-12-19; RR-0632), prior pin 23: Option 4 binds suite_interior_sqm and suite_interior_pitched_sqm (the Suite Size box), 23 -> 25.
    // task-138 (MF-141 C2, dated 2026-12-20): + the six renovation size fields, 25 -> 31; prior pin 25.
    // task-554 (MF-142 C2, dated 2026-12-20; plan section 5 pin 9; RR-1224, RR-1225): + the seven Back fields the Addition Back faces and size sheet bind,
    // 31 -> 38; RECORD_SHAPE_SHA moves, so every stored report is recomputed on its next read; prior pin 31.
    expect(RECORD_FIELDS.length).toBe(38);
    const BACK7 = ['reno_back_depth_fit_m', 'reno_back_width_m', 'reno_back_rear_yard_m', 'reno_back_footprint_fit_m2', 'reno_back_storeys', 'reno_back_height_m', 'reno_back_main_wall_m'];
    for (const f of BACK7) expect(RECORD_FIELDS).toContain(f);
    // pin 9 twin: a field set with one of the seven dropped fails the same check
    const dropped = RECORD_FIELDS.filter((f) => f !== 'reno_back_storeys');
    expect(BACK7.every((f) => dropped.includes(f))).toBe(false);
    // task-138 (review#1 of Sonnet-Review-138, dated 2026-12-20): the six renovation size fields by name beside the count; prior form: the count 31 alone.
    for (const f of ['reno_back_gfa_m2', 'reno_addition_gfa_m2', 'reno_expand_gain_m2', 'reno_existing_gfa_m2', 'reno_basement_underpinned_m2', 'reno_basement_finish_m2']) expect(RECORD_FIELDS).toContain(f);
    for (const f of ['suite_interior_sqm', 'suite_interior_pitched_sqm']) expect(RECORD_FIELDS).toContain(f);
    for (const f of ['storeys_fit_pitched', 'wall_storeys_fit_pitched', 'footprint_fit_pitched_m2', 'depth_fit_pitched_m', 'height_fit_pitched_m', 'rear_yard_fit_pitched_m', 'main_wall_height_fit_pitched_m']) expect(RECORD_FIELDS).toContain(f);
    expect(RECORD_FIELDS).not.toContain('footprint_max_m2');
    for (const f of ['storeys_max', 'units_flat', 'houseplex_bedrooms']) expect(RECORD_FIELDS).not.toContain(f); // task-132 C1b: storeys_max moved from toContain
    for (const f of ['storeys_fit', 'wall_storeys_fit', 'height_fit_m', 'footprint_fit_m2', 'front_setback_used_m', 'rear_yard_fit_m', 'depth_fit_m', 'main_wall_height_fit_m', 'front_rear_wall_width_m']) expect(RECORD_FIELDS).toContain(f);
    expect([...RECORD_FIELDS]).toEqual([...RECORD_FIELDS].sort());
    expect(RECORD_SHAPE_SHA).toMatch(/^[0-9a-f]{64}$/);
  });
});

describe('P4 task-501 A1: readOrComputeLot passes the compute phases on, and only for a computed page', () => {
  const PHASES = { read_ms: 4, config_ms: 30, lookups_ms: 6, batch_sql_ms: 9, core_ms: 2100, child_ms: null, project_ms: 15 };
  const record = (current: RecordCheck['current']) => ({
    ...projectStoredPage({ lot: LOT, stamp: STAMP, rows: recordStoredRows([currentRecord()]), current: CURRENT_SEED_SHAS, record: { stamps: recordStampsOf([currentRecord()]), current } }),
    parcel_pk: 7,
  });
  const computed: ComputedLot = {
    response: { page: 'v21' }, parcel_pk: 7, stamp: STAMP, rows: [makeStoredScenarioRow()], inputs: makeRecordInputs({ read_at: '2026-12-04T12:00:00.000Z' }), phases: PHASES,
  };
  it('a computed page: source computed and phases are computeLot\'s own', async () => {
    live.on = true;
    vi.mocked(readCustomerRecord).mockResolvedValueOnce(record({ ...CUR, settings_sha: 'S-NEW' }) as never); // stale: never served, recomputed
    vi.mocked(computeLot).mockResolvedValueOnce(computed);
    const o = await readOrComputeLot('P-7', { compute: true });
    expect(o.source).toBe('computed');
    expect(o.phases).toEqual(PHASES);
  });
  it('NOTHING (the switch off), a stored page and a compute that ends in a miss: phases null', async () => {
    live.on = false;
    expect((await readOrComputeLot('P-7', { compute: true })).phases).toBeNull();
    live.on = true;
    vi.mocked(readCustomerRecord).mockResolvedValueOnce(record(CUR) as never);
    const stored = await readOrComputeLot('P-7', { compute: true });
    expect(stored.source).toBe('stored');
    expect(stored.phases).toBeNull();
    vi.mocked(readCustomerRecord).mockResolvedValueOnce(record({ ...CUR, settings_sha: 'S-NEW' }) as never);
    vi.mocked(computeLot).mockResolvedValueOnce(null);
    const miss = await readOrComputeLot('P-7', { compute: true });
    expect(miss.source).toBe('none');
    expect(miss.computeMs).not.toBeNull();
    expect(miss.phases).toBeNull();
  });
});
