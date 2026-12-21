// SPEC LINK: docs/specs/03-mobile/100_mobile_parcel_cost_tool.md §2.8 (the lookup log: times and codes, never the raw q) and §3.2 (the nullable `page`);
//            docs/specs/00_engineering_standards.md section 5 (tests first, red then green).
//
// task-501 Part A (PLAN-501-v3 section 4; RR-0696 item 12 "12 y", MORNING-DECISIONS.md:3589, read at :3590 as "measure first"; RR-0749, MD:3887 "501A and
// then 501B") · where one report compute's time goes, and the phone's send time. Red first (Spec 08 08_agents.md:490, RR-0225). No database: the pool is the
// scripted fake of customer-report-compute.logic.test.ts, and the core is the step's own (the same vi.mock pass-through that test uses).
//   P1 phases     computeLot returns phases under the seven keys, each a whole number of ms at least 0, and child_ms null (task-505 fills it)
//   P2 null       NOTHING (the switch off), a stored page and a compute that ends in a miss give phases null (no compute ran to a page)
//   P3 computed   source computed gives non-null phases (the pair with P2: phases is non-null exactly when source is computed)
//   P4 the flow   runLookupFlow passes the phases on beside computeMs (computePhases), for the route's log
//   P5 send time  readClientSentAt keeps a strict ISO time and logs it in the one ISO form; no header is null
//   P6 refused    a malformed, an impossible, an over-long, an email or a raw q header is null, and the answer never holds the header text
// The route's own log line (compute_phases and client_sent_at) is pinned where the route harness lives: parcel-lookup-gate.infra.test.ts L1-d to L1-i.
import { describe, it, expect, beforeAll, beforeEach, vi } from 'vitest';
import path from 'node:path';
import fs from 'node:fs';
import { goldenBatch } from './steps/compute_maxbld_scenarios/golden25-harness';
import { neighboursPoolAnswer } from './factories';

type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- untyped CommonJS module surface
const ROOT = path.resolve(__dirname, '..', '..');
const readJson = (p: string): Json => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));

const h = vi.hoisted(() => ({ live: { on: true }, cfg: { values: {} as Record<string, unknown> } }));
vi.mock('@/lib/surfaces/maxbld-web', async (orig) => ({
  ...(await orig<typeof import('@/lib/surfaces/maxbld-web')>()),
  // Dated 2026-12-21 (task-556, MF-144; RR-1259 item 3 read as the switch split, the route grounder ruling of 2026-12-21): the report data read has its own switch; prior getter: MAXBLD_WEB_LIVE.
  get MAXBLD_REPORT_DATA_LIVE(): boolean { return h.live.on; },
}));
const poolQuery = vi.fn();
// task-506 (MF-110 stage 2), dated 2026-12-04, prior mock: the pool with query only. The neighbours read takes its own client of the pool (connect).
vi.mock('@/lib/db/client', () => ({ pool: { query: (...a: unknown[]) => poolQuery(...a), connect: async () => ({ query: (...a: unknown[]) => poolQuery(...a), release: () => undefined }) }, withTransaction: vi.fn() }));
vi.mock('@/lib/logger', () => ({ logInfo: vi.fn(), logWarn: vi.fn(), logError: vi.fn() }));
vi.mock('../../scripts/lib/step/config.js', () => ({ resolveConfig: async () => ({ values: h.cfg.values }) }));
vi.mock('../../scripts/lib/compute/compute-maxbld-scenarios.js', async () => {
  const { createRequire: cr } = await import('node:module');
  const m = cr(`${process.cwd()}/package.json`)(`${process.cwd()}/scripts/lib/compute/compute-maxbld-scenarios.js`) as Record<string, unknown>;
  return { ...m, default: m };
});
vi.mock('@/lib/admin/parcel-lookup', async (orig) => ({
  ...(await orig<typeof import('@/lib/admin/parcel-lookup')>()),
  resolveAddress: vi.fn(),
  fetchParcelById: vi.fn(),
  fetchCoaProjects: vi.fn(async () => []),
}));
vi.mock('@/lib/parcels/lot-form', async (orig) => ({
  ...(await orig<typeof import('@/lib/parcels/lot-form')>()),
  readLotForm: vi.fn(async () => ({ detected: 'detached', basis: 'o4_not_met', unsure: false })),
}));

import { computeLot } from '@/lib/parcels/report-compute';
import { buildPendingRecord, readOrComputeLot, type PendingOption } from '@/lib/parcels/report-record';
import { readClientSentAt, runLookupFlow } from '@/lib/parcels/lookup-flow';
import { fetchParcelById } from '@/lib/admin/parcel-lookup';

const REF = 'P-501';
const LOT_ID = 428050; // the cheap golden lot of customer-report-compute.logic.test.ts
const SLOW = 120_000;
const KEYS = ['batch_sql_ms', 'child_ms', 'config_ms', 'core_ms', 'lookups_ms', 'project_ms', 'read_ms'];

let ROW: Json;
let RAW: Json;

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
/** The scripted pool of customer-report-compute.logic.test.ts: the parcels read, the two lookups, the batch statement, the stamp, input-stamp and record reads. */
const use = (batch: Json[], stored: PendingOption[] = []): void => {
  poolQuery.mockImplementation(async (text: string, params?: unknown[]) => {
    // task-506 (MF-110 stage 2), dated 2026-12-04: the neighbours read (its own client; no settings stored), before the throw on an unexpected
    // query; its time falls inside project_ms, so the seven phase keys do not move. Prior script: without this line.
    const nb = neighboursPoolAnswer(text, params);
    if (nb) return nb;
    // task-520 (MF-125 C1), dated 2026-12-11: computeLot also reads the lot's stored by-law results (BYLAW_RESULTS_SQL); none stored here. Prior script: without
    // this line (Files line widened by the lane under grounder Sonnet-Files-G520, trap 7).
    if (/NULL::text AS option/.test(text)) return { rows: [] };
    if (/AS read_at/.test(text)) return { rows: [{ read_at: '2026-12-04T12:00:00.000Z', input_stamp: null }] };
    // task-97 (MB-42), dated 2026-12-09: computeLot also reads the lot-size read (readLotSizeRead) inside read_ms; no entry, so the City area stands.
    // Prior script: without this line.
    if (/LEFT JOIN parcel_user_inputs u/.test(text)) return { rows: [{ parcel_pk: ROW.id, city_sqm: String(ROW.parcel.lot_size_sqm), city_source: null, entry_id: null, value_sqm: null, entered_at: null }] };
    if (/FROM parcel_report_records WHERE parcel_pk/.test(text)) return { rows: stored };
    if (/FROM parcels WHERE parcel_id/.test(text)) return { rows: [parcelRow(ROW)] };
    if (/FROM bylaw_resolution_units/.test(text)) return { rows: RAW.bylaw_resolution_units };
    if (/FROM bylaw_resolution_texts/.test(text)) return { rows: RAW.bylaw_resolution_texts };
    if (/WITH page AS/.test(text)) return { rows: batch };
    if (/FROM bylaw_resolution_lot_stamps/.test(text)) return { rows: [{ lot_gate: ROW.lot.lot_gate, table_version: ROW.lot.table_version, evaluator_version: ROW.lot.evaluator_version }] };
    throw new Error(`unexpected pool query: ${text}`);
  });
};
const expectPhases = (p: unknown): void => {
  expect(p).not.toBeNull();
  const ph = p as Record<string, unknown>;
  expect(Object.keys(ph).sort()).toEqual(KEYS);
  for (const k of KEYS.filter((x) => x !== 'child_ms')) {
    expect(Number.isInteger(ph[k]), k).toBe(true);
    expect(ph[k] as number, k).toBeGreaterThanOrEqual(0);
  }
  expect(ph.child_ms).toBeNull();
};

beforeAll(() => {
  const g = goldenBatch();
  RAW = g.raw;
  ROW = g.rows.find((r) => r.id === LOT_ID) as Json;
  h.cfg.values = seedConfig();
}, SLOW);

beforeEach(() => {
  poolQuery.mockReset();
  h.live.on = true;
});

describe('P1 computeLot returns where its time went', () => {
  it('phases under the seven keys, each a whole number of ms at least 0; child_ms is null (no child on this card)', async () => {
    use([ROW]);
    const lot = await computeLot(REF);
    expect(lot).not.toBeNull();
    expectPhases(lot?.phases);
  }, SLOW);
});

describe('P2 and P3 the one nullability rule: phases is non-null exactly when source is computed', () => {
  it('P2 the switch off (NOTHING), a stored page and a compute that ends in a miss: phases null', async () => {
    h.live.on = false;
    const off = await readOrComputeLot(REF, { compute: true });
    expect(off.source).toBe('none');
    expect(off.phases).toBeNull();
    h.live.on = true;
    use([]);
    const miss = await readOrComputeLot(REF, { compute: true });
    expect(miss.source).toBe('none');
    expect(miss.computeMs).not.toBeNull(); // the compute ran and ended in a miss
    expect(miss.phases).toBeNull();
    use([ROW]);
    const lot = await computeLot(REF);
    const pending = buildPendingRecord(lot as NonNullable<typeof lot>);
    use([ROW], pending?.options ?? []);
    const stored = await readOrComputeLot(REF, { compute: true });
    expect(stored.source).toBe('stored');
    expect(stored.phases).toBeNull();
  }, SLOW);
  it('P3 source computed: phases non-null, under the seven keys', async () => {
    use([ROW]);
    const o = await readOrComputeLot(REF, { compute: true });
    expect(o.source).toBe('computed');
    expectPhases(o.phases);
  }, SLOW);
});

describe('P4 the flow passes the phases on', () => {
  it('runLookupFlow on the parcelId form hands the computed lot\'s phases to the route beside computeMs', async () => {
    vi.mocked(fetchParcelById).mockResolvedValue({ parcel_id: REF, lot_size_sqm: 400, neighbourhood_id: null, __display_address: '1 Test St' } as never);
    use([ROW]);
    const flow = await runLookupFlow({ parcelId: REF, candidateCap: 10 });
    expect(flow.pageSource).toBe('computed');
    expect(flow.computeMs).not.toBeNull();
    expectPhases(flow.computePhases);
    expect(JSON.stringify(flow.body)).not.toContain('read_ms'); // the phases never enter the response body
  }, SLOW);
});

describe('P5 and P6 the phone send time header (x-client-sent-at)', () => {
  it('P5 a strict ISO time is kept in the one ISO form; no header is null', () => {
    expect(readClientSentAt('2026-12-04T14:00:00.123Z')).toBe('2026-12-04T14:00:00.123Z');
    expect(readClientSentAt('2026-12-04T14:00:00Z')).toBe('2026-12-04T14:00:00.000Z');
    expect(readClientSentAt(null)).toBeNull();
  });
  it.each([
    ['malformed', '04/12/2026 14:00'],
    ['an offset form', '2026-12-04T14:00:00+01:00'],
    ['an impossible date', '2026-13-45T99:99:99Z'],
    ['over-long', `2026-12-04T14:00:00.000Z${'x'.repeat(5000)}`],
    ['an email', 'someone@example.com'],
    ['a raw q', '5 elm st secret-typed-text'],
    ['empty', ''],
  ])('P6 %s is null and its text is never returned', (_n, raw) => {
    const out = readClientSentAt(raw);
    expect(out).toBeNull();
    expect(JSON.stringify({ out })).not.toContain(raw.slice(0, 12) || 'never-empty');
  });
});
