// 🔗 SPEC LINK: docs/specs/03-mobile/100_mobile_parcel_cost_tool.md §3, §5 and header item 2 (dated note 2026-11-11)
//             docs/specs/03-mobile/96_mobile_subscription.md §10 (the status set) and the header note 2026-11-11 (per-product gate)
//             docs/specs/02-web-admin/126_maxbld_surface_standard.md §7, §11b.7 rules 5-6 (dated note 2026-11-11, D-2..D-6 a)
//
// MF-45 · T8-T10, the mocked-route harness (plan section 12 fold 8; the subscribe-session.infra.test.ts pattern):
//   T8  product x status: parcel_tool {trial, active, past_due, admin_managed} -> 200 metered; parcel_tool {expired,
//       cancelled_pending_deletion} with no lead_gen -> 403; lead_gen allowed, no parcel_tool -> 200 with NO usage write
//       (the transitional App A path, removed by MF-50); both -> metered; neither -> 403; expired between gate and meter -> 403.
//   T9  a hit writes one property_view row keyed on the matched parcels.parcel_id; candidates / miss / dangling id write
//       none; a re-open in the window writes none and is served; a new lot at used = limit -> 403 REPORT_LIMIT_REACHED with
//       reportsLimit and resetsOn and no parcel; trial and plan limits told apart; a parse failure charges nothing; the raw
//       q never reaches the meter or the log.
//   T10 a limits-read failure or an insert failure -> 500 and no payload (fail closed).
//   task-454 SEARCHFIX.6 (MORNING-DECISIONS.md:1494 "register them"; Spec 128 Rule 3): the two rate limits, the slow-query mark and the candidate cap are
//   read from their settings rows (one read, readSearchSettings); a missing or out-of-bounds row is the generic 500 with no database text; a
//   non-default row moves the limiter, the cap and the warning. Every 500 body is checked for the raw error text (Std 2.1; g3 GROUNDER-E C1).
//   task-267 LOAD.2 (PLAN-267-v2 section 5; RR-0485, MD:2533; the 2026-11-25 phone walk, findings 22, 23, 30 and M1): the search only finds the lot. A q hit
//   runs neither the stored read nor the compute and sends page null (meter not_produced); the report is computed once, on the parcelId read the pick opens.
//   Dated 2026-11-25 (prior text kept in the tests' history): the q-path counting tests below now count on a parcelId call; their q call asserts page null,
//   no insert and meter not_produced, so no lock is dropped. G1-G5 pin the hand-off and the fast read (fast=1: the stored page or whatWeChecked, no compute).
//   Dated 2026-11-25 (task-267 output review round 1, grounder Cairn-Ground-O267: p4#1, p4#2, p4#3; prior titles kept here): the log-line test also checks the q
//   call's log before the clear; "a thrown checked read gives whatWeChecked null, not a 500, and is logged" is retitled "a malformed checked view ..." and a
//   rejected-read test is added beside it; "the boundary parse refuses a stray key inside whatWeChecked (strict) as a 500 with nothing counted" is retitled
//   "the checked view schema refuses a stray key (strict) and accepts the view the route sends" (CheckedViewSchema over the view the route builds; the old body
//   was vacuous: its stray object lacked every required field).
//   Dated 2026-12-02 (task-481 A1, MF-109; RR-0667 item 1, MD:3418 "Why would the animation have a 10 second delay?"; RR-0668 Q1, MD:3423 "Q1. approved"):
//   L1-a to L1-c pin the lookup log's two new time fields: pre_ms (the time inside the handler before t0, a whole number of ms, never below 0) and
//   started_at (the handler's first stamp as an ISO time); the line still carries no q, address or email.
//   Dated 2026-12-04 (task-501 Part A, PLAN-501-v3 section 4; RR-0685 Q2, MD:3533 "Q2 y"; RR-0696 item 12, MD:3589 "12 y"; RR-0749, MD:3887): L1-d to L1-h pin
//   client_sent_at (the phone's x-client-sent-at header, kept only in the strict ISO form, else null, never its raw text) and that tArrive stays the first
//   statement; L1-i pins compute_phases (the flow's phases, never in the body). The readOrComputeLot mock's returns carry phases null.

import { describe, it, expect, beforeEach, vi } from 'vitest';
import type { NextRequest } from 'next/server';

const poolQuery = vi.fn();
const txQuery = vi.fn();
vi.mock('@/lib/db/client', () => ({
  pool: { query: (...a: unknown[]) => poolQuery(...a) },
  withTransaction: vi.fn(async (fn: (client: unknown) => Promise<unknown>) => fn({ query: txQuery })),
}));
vi.mock('@/lib/auth/get-user-context', () => ({ getCurrentUserContext: vi.fn() }));
vi.mock('@/lib/auth/get-user', () => ({ getClaimsUid: vi.fn() }));
vi.mock('@/lib/subscription/expiration', () => ({ applyTrialExpirationIfNeeded: vi.fn(async () => null) }));
vi.mock('@/lib/auth/rate-limit', () => ({ withRateLimit: vi.fn(async () => ({ allowed: true, remaining: 10 })) }));
vi.mock('@/lib/admin/parcel-lookup', async (orig) => ({
  ...(await orig<typeof import('@/lib/admin/parcel-lookup')>()),
  resolveAddress: vi.fn(),
  fetchParcelById: vi.fn(),
  fetchCoaProjects: vi.fn(async () => []),
}));
vi.mock('@/lib/parcels/consumer-lookup', async (orig) => {
  const a = await orig<typeof import('@/lib/parcels/consumer-lookup')>();
  return { ...a, assembleConsumerPayload: vi.fn(a.assembleConsumerPayload) };
});
// MF-53: the map read is mocked here (its SQL is pinned in parcel-lookup-resolution.logic.test.ts); a map response must meter nothing.
vi.mock('@/lib/parcels/lot-map', async (orig) => ({ ...(await orig<typeof import('@/lib/parcels/lot-map')>()), resolveLotMap: vi.fn() }));
// SEMI-B: the lot-form read is mocked (its SQL is pinned in parcel-lot-form.logic.test.ts); a hit carries the block, a form never meters.
vi.mock('@/lib/parcels/lot-form', async (orig) => ({
  ...(await orig<typeof import('@/lib/parcels/lot-form')>()),
  readLotForm: vi.fn(async () => ({ detected: 'detached', basis: 'o4_not_met', unsure: false })),
}));
// SRCH.METER (task-334, RR-0278): the meter counts only when a report is produced, so the producer is mocked here; the default (beforeEach) is a
// produced page, the committed v21 mobile response (src/tests/fixtures/report-page/props/page_v21.mobile.json, the fixture of parcels-lookup-page.logic.test.ts).
// ST.P1 (task-265, plan R3/R5): the flow asks readOrComputeLot (src/lib/parcels/report-record.ts) for the page, so the two producer mocks of LOAD.1 move
// behind it: `producers.stored` is the current record's page (W) and `producers.computed` the one-lot compute's (LOAD.1); a computed page carries the
// pending record PENDING, which the route writes through the mocked writeLotRecord only after its meter. Prior text: the mocks of report-page.ts
// readCustomerPageResponse and report-compute.ts computeCustomerPageResponse (task-360, task-267).
const producers = vi.hoisted(() => ({ stored: vi.fn(), computed: vi.fn() }));
vi.mock('@/lib/parcels/report-record', async (orig) => {
  const a = await orig<typeof import('@/lib/parcels/report-record')>();
  return {
    ...a,
    writeLotRecord: vi.fn(async () => 'written'),
    readOrComputeLot: vi.fn(async (ref: string, opts: { compute: boolean }) => {
      // task-501 A1 (PLAN-501-v3 section 4, dated 2026-12-04): every return carries phases null (LotOutcome.phases is required); L1-i sets its own.
      const none = { response: null, source: 'none', computeMs: null, pending: null, phases: null };
      const stored = (await producers.stored(ref)) as Record<string, unknown> | null;
      if (stored !== null) return { response: stored, source: 'stored', computeMs: null, pending: null, phases: null };
      if (!opts.compute) return none;
      const computed = (await producers.computed(ref)) as Record<string, unknown> | null;
      return computed === null ? { ...none, computeMs: 1 } : { response: computed, source: 'computed', computeMs: 1, pending: { parcel_pk: 45, computed_at: '2026-11-29T12:00:00.000Z', options: [] }, phases: null };
    }),
  };
});
// task-267 G5: the What we checked read of the fast read (its SQL is pinned in report-checked-producer.logic.test.ts); the default answers null.
vi.mock('@/lib/parcels/what-we-checked', async (orig) => ({ ...(await orig<typeof import('@/lib/parcels/what-we-checked')>()), readWhatWeChecked: vi.fn(async () => null) }));
const logInfo = vi.fn();
const logWarn = vi.fn();
vi.mock('@/lib/logger', () => ({ logInfo: (...a: unknown[]) => logInfo(...a), logWarn: (...a: unknown[]) => logWarn(...a), logError: vi.fn() }));

import { getCurrentUserContext } from '@/lib/auth/get-user-context';
import { getClaimsUid } from '@/lib/auth/get-user';
import { withRateLimit } from '@/lib/auth/rate-limit';
import { resolveAddress, fetchParcelById } from '@/lib/admin/parcel-lookup';
import { REPORT_LIMIT_KEYS } from '@/lib/entitlements';
import { assembleConsumerPayload } from '@/lib/parcels/consumer-lookup';
import { resolveLotMap } from '@/lib/parcels/lot-map';
import { readLotForm } from '@/lib/parcels/lot-form';
import { readOrComputeLot, writeLotRecord } from '@/lib/parcels/report-record';
import { readWhatWeChecked } from '@/lib/parcels/what-we-checked';
import fs from 'node:fs';
import path from 'node:path';
import { GET } from '@/app/api/parcels/lookup/route';

const GOLDEN = JSON.parse(fs.readFileSync(path.resolve(__dirname, 'fixtures/report-page/props/page_v21.mobile.json'), 'utf8')) as { response_fixture: Record<string, unknown> };
const UID = '00000000-0000-0000-0000-0000000045a1';
const NOW = new Date('2026-11-20T12:00:00.000Z');
const PERIOD_END = new Date('2026-12-05T10:00:00.000Z');
const ROW = { parcel_id: 'P-45', lot_size_sqm: 400, neighbourhood_id: null, __display_address: '5 Elm St' };
const RAW_Q = '5 elm st secret-typed-text';

type Body = { data: { parcel: unknown; match: unknown; page?: unknown; lotForm?: unknown; whatWeChecked?: unknown } | null; error: { code: string; details?: Record<string, unknown> } | null };
const req = (qs: string): NextRequest => ({ url: `https://x.test/api/parcels/lookup?${qs}`, nextUrl: { pathname: '/api/parcels/lookup' }, headers: { get: () => null } } as unknown as NextRequest);
const call = async (qs = 'parcelId=P-45'): Promise<{ status: number; body: Body }> => {
  const res = await GET(req(qs));
  return { status: res.status, body: (await res.json()) as Body };
};

function ctx(leadGen: string | null) {
  vi.mocked(getCurrentUserContext).mockResolvedValue({ uid: UID, subscription_status: leadGen } as never);
}
/** task-454: the search settings rows the pool answers (the seed defaults; a test sets a non-default value, or null for a missing row). */
const SEARCH_DEFAULTS: Record<string, string | null> = { parcel_lookup_search_per_min: '60', parcel_lookup_detail_per_min: '30', parcel_entitlement_read_per_min: '30', parcel_lookup_slow_query_ms: '500', maxbld_page_candidate_cap: '10' };
let settings: Record<string, string | null> = { ...SEARCH_DEFAULTS };
/** The settings read is told from the other logic_variables reads by its bound keys (the statement text is the shared ANY read). */
const isSearchSettings = (text: string, params: unknown): boolean =>
  /FROM logic_variables WHERE variable_key = ANY/.test(text) && Array.isArray(params) && Array.isArray(params[0]) && (params[0] as unknown[]).includes('parcel_lookup_search_per_min');
const settingsRows = () => {
  const rows = Object.entries(settings).filter(([, v]) => v !== null).map(([variable_key, variable_value]) => ({ variable_key, variable_value }));
  return { rows, rowCount: rows.length };
};
/** pool.query: the gate's parcel_tool read (getEntitlementStatus) and the search settings read. */
function parcelTool(status: string | null) {
  poolQuery.mockImplementation(async (text: string, params?: unknown) => {
    if (isSearchSettings(text, params)) return settingsRows();
    if (/FROM entitlements WHERE user_id = \$1 AND product = \$2/.test(text)) return { rows: status ? [{ status, trial_started_at: null }] : [], rowCount: status ? 1 : 0 };
    throw new Error(`unexpected pool query: ${text}`);
  });
}
/** The meter transaction: locked row, limits, the window count, then the insert. */
function meter(o: { status?: string | null; used?: number; already?: boolean; plan?: unknown; trial?: unknown; insertThrows?: boolean; limitsThrow?: boolean } = {}) {
  const status = o.status === undefined ? 'active' : o.status;
  txQuery.mockImplementation(async (text: string) => {
    if (/FROM entitlements[\s\S]*FOR UPDATE/.test(text)) {
      return status ? { rows: [{ status, plan_key: 'basic', current_period_end: PERIOD_END, created_at: new Date('2026-01-01T00:00:00Z'), now: NOW }], rowCount: 1 } : { rows: [], rowCount: 0 };
    }
    // MF-47: the meter first reads its statement time limit (a setting) and sets it transaction-local, before the row lock.
    if (/set_config\('statement_timeout'/.test(text)) return { rows: [], rowCount: 1 };
    if (/FROM logic_variables WHERE variable_key = \$1/.test(text)) {
      if (o.limitsThrow) throw new Error('db down');
      return { rows: [{ variable_value: '5000' }], rowCount: 1 };
    }
    if (/FROM logic_variables/.test(text)) {
      if (o.limitsThrow) throw new Error('db down');
      return { rows: [
        { variable_key: REPORT_LIMIT_KEYS.plan, variable_value: o.plan === undefined ? '3' : o.plan },
        { variable_key: REPORT_LIMIT_KEYS.trial, variable_value: o.trial === undefined ? '2' : o.trial },
        { variable_key: REPORT_LIMIT_KEYS.pro, variable_value: '25' },
      ], rowCount: 3 };
    }
    if (/FROM usage_events/.test(text)) return { rows: [{ used: o.used ?? 0, already: o.already ?? false }], rowCount: 1 };
    if (/INSERT INTO usage_events/.test(text)) {
      if (o.insertThrows) throw new Error('insert failed');
      return { rows: [], rowCount: 1 };
    }
    throw new Error(`unexpected tx query: ${text}`);
  });
}
const inserts = () => txQuery.mock.calls.filter((c) => /INSERT INTO usage_events/.test(String(c[0])));
const meterCalls = () => txQuery.mock.calls.length;

// Dated 2026-11-12 (operator, verbatim "1 b 2 a", item 1 (b); record ~/Buildo-scratch/mcfrontend/phase1/open-questions.md, the
// "1 b 2 a" ruling under "Lot views v9"; Spec 100 §3.2 dated note): a lookup that returns no evaluated option is NOT counted.
// The real assembler sends no evaluated option today (EI-D1: the legacy menu is null), so the metering cases below run on a
// payload with one evaluated option line (EVALUATED), and the "1 b" block at the end runs the real assembler. Prior text: every
// hit was metered on the real assembler output.
const EVALUATED = { _schema_version: 1, 'scenario:detached_house/gfa_max_m2': { total: 1500000, per_sqm: 4844, area: 309.7 } };
const realAssemble = vi.mocked(assembleConsumerPayload).getMockImplementation()!;
const withEvaluatedOption = (...a: Parameters<typeof assembleConsumerPayload>) => {
  const r = realAssemble(...a);
  return { ...r, payload: { ...r.payload, costMenu: { menu: EVALUATED, scalars: null } } };
};

beforeEach(() => {
  vi.clearAllMocks();
  settings = { ...SEARCH_DEFAULTS };
  vi.mocked(assembleConsumerPayload).mockImplementation(withEvaluatedOption);
  producers.stored.mockResolvedValue(GOLDEN.response_fixture);
  poolQuery.mockReset();
  txQuery.mockReset();
  vi.mocked(fetchParcelById).mockResolvedValue({ ...ROW });
  vi.mocked(resolveAddress).mockResolvedValue({ match: { parcelId: 'P-45', matchType: 'exact', address: '5 Elm St' }, candidates: [], truncated: false } as never);
  producers.computed.mockResolvedValue(null);
  meter();
});

describe('T8 the gate: product x status (Spec 96 §10 status set; D-4 a)', () => {
  it.each(['trial', 'active', 'past_due', 'admin_managed'])('parcel_tool %s -> 200, metered (one property_view row)', async (s) => {
    ctx(null); parcelTool(s); meter({ status: s });
    const r = await call();
    expect(r.status).toBe(200);
    expect(r.body.data?.parcel).not.toBeNull();
    expect(inserts()).toHaveLength(1);
  });
  it.each(['expired', 'cancelled_pending_deletion'])('parcel_tool %s with no lead_gen -> 403 SUBSCRIPTION_REQUIRED, nothing read or written', async (s) => {
    ctx(null); parcelTool(s);
    const r = await call();
    expect(r.status).toBe(403);
    expect(r.body.error?.code).toBe('SUBSCRIPTION_REQUIRED');
    expect(vi.mocked(fetchParcelById)).not.toHaveBeenCalled();
    expect(meterCalls()).toBe(0);
  });
  it('a thrown gate read (entitlements read fails) -> 500, no payload, nothing read or metered', async () => {
    ctx('active');
    poolQuery.mockImplementation(async (text: string) => {
      if (/FROM entitlements WHERE user_id = \$1 AND product = \$2/.test(text)) throw new Error('db down');
      throw new Error(`unexpected pool query: ${text}`);
    });
    const r = await call();
    expect(r.status).toBe(500);
    expect(r.body.data).toBeNull();
    expect(JSON.stringify(r.body)).not.toContain('db down');
    expect(vi.mocked(fetchParcelById)).not.toHaveBeenCalled();
    expect(meterCalls()).toBe(0);
  });
  it.each(['trial', 'active', 'past_due', 'admin_managed'])('lead_gen %s, no parcel_tool -> 200 on the transitional path, NO usage write', async (s) => {
    ctx(s); parcelTool(null);
    const r = await call();
    expect(r.status).toBe(200);
    expect(r.body.data?.parcel).not.toBeNull();
    expect(meterCalls()).toBe(0);
  });
  it('lead_gen active and parcel_tool expired -> the transitional path (unmetered), D-4 a', async () => {
    ctx('active'); parcelTool('expired');
    const r = await call();
    expect(r.status).toBe(200);
    expect(meterCalls()).toBe(0);
  });
  it('both held -> metered (D-4 a: a parcel_tool holder is metered everywhere)', async () => {
    ctx('active'); parcelTool('active');
    const r = await call();
    expect(r.status).toBe(200);
    expect(inserts()).toHaveLength(1);
  });
  it.each([[null, null], ['expired', null], [null, 'expired'], ['expired', 'expired']])('neither allowed (lead_gen %s, parcel_tool %s) -> 403', async (lg, pt) => {
    ctx(lg); parcelTool(pt);
    const r = await call();
    expect(r.status).toBe(403);
    expect(r.body.error?.code).toBe('SUBSCRIPTION_REQUIRED');
  });
  it('expired between the gate and the meter (re-tested under the row lock) -> 403, no insert, no payload (fold 1)', async () => {
    ctx(null); parcelTool('active'); meter({ status: 'expired' });
    const r = await call();
    expect(r.status).toBe(403);
    expect(r.body.error?.code).toBe('SUBSCRIPTION_REQUIRED');
    expect(r.body.data).toBeNull();
    expect(inserts()).toHaveLength(0);
  });
  it('the row vanished between the gate and the meter -> 403, no insert', async () => {
    ctx(null); parcelTool('active'); meter({ status: null });
    const r = await call();
    expect(r.status).toBe(403);
    expect(inserts()).toHaveLength(0);
  });
});

describe('T9 the meter (D-2, D-3, D-5, D-6 a)', () => {
  beforeEach(() => { ctx(null); parcelTool('active'); });
  // task-267 (dated 2026-11-25): the q call finds the lot only (page null, no insert); the INSERT shape and the no-raw-q lock move to the parcelId call the pick opens.
  it('a hit writes one row: parcel_tool / property_view / parcel_ref, keyed on the matched parcels.parcel_id, meta {"extra": false} (MF-47 C-5: the flag is decided at insert) and the transaction clock', async () => {
    vi.mocked(resolveAddress).mockResolvedValue({ match: { parcelId: 'TYPED-ID', matchType: 'exact', address: '5 Elm St' }, candidates: [], truncated: false } as never);
    const q = await call(`q=${encodeURIComponent(RAW_Q)}`);
    expect(q.status).toBe(200);
    expect(q.body.data?.page).toBeNull();
    expect(inserts()).toHaveLength(0);
    const r = await call('parcelId=P-45');
    expect(r.status).toBe(200);
    const ins = inserts();
    expect(ins).toHaveLength(1);
    expect(String(ins[0]![0])).toMatch(/INSERT INTO usage_events \(user_id, product, event, subject_kind, subject_key, occurred_at, meta\)\s+VALUES \(\$1, 'parcel_tool', 'property_view', 'parcel_ref', \$2, \$3, '\{"extra": false\}'::jsonb\)/);
    // subject_key is the fetched row's parcel_id, not the resolver's or the request's text (fold 5); occurred_at = the DB clock (fold 2).
    expect(ins[0]![1]).toEqual([UID, 'P-45', NOW]);
    expect(JSON.stringify(txQuery.mock.calls)).not.toContain(RAW_Q);
  });
  it('the same lot via q and via parcelId counts once (the q hit counts nothing; the parcelId open counts; a second open is already_counted, no insert)', async () => {
    const q = await call(`q=${encodeURIComponent(RAW_Q)}`);
    expect(q.body.data?.page).toBeNull();
    expect(inserts()).toHaveLength(0);
    await call('parcelId=P-45');
    expect(inserts()).toHaveLength(1);
    txQuery.mockClear();
    meter({ used: 1, already: true });
    const r = await call('parcelId=P-45');
    expect(r.status).toBe(200);
    expect(inserts()).toHaveLength(0);
  });
  it.each([
    ['candidates', () => vi.mocked(resolveAddress).mockResolvedValue({ match: null, candidates: [{ parcelId: 'A', address: 'a' }, { parcelId: 'B', address: 'b' }], truncated: false, resolution: 'text_candidates', lotMap: null } as never), `q=${encodeURIComponent(RAW_Q)}`],
    ['a miss', () => vi.mocked(resolveAddress).mockResolvedValue({ match: null, candidates: [], truncated: false, resolution: 'no_match', lotMap: null } as never), `q=${encodeURIComponent(RAW_Q)}`],
    // MF-53 (PLAN panel CR F-5, security M-2): a map response shows no report, so it meters nothing (MF-45 fold 12 carry).
    ['a multi_parcel map', () => {
      vi.mocked(resolveAddress).mockResolvedValue({ match: null, candidates: [{ parcelId: 'A', address: '5 Elm St' }, { parcelId: 'B', address: '5 Elm St' }], truncated: false, resolution: 'multi_parcel', lotMap: { kind: 'multi_parcel', parcelIds: ['A', 'B'], num: '5', truncated: false } } as never);
      vi.mocked(resolveLotMap).mockResolvedValue({ address: null, pin: { lat: 43.6, lng: -79.4 }, truncated: false, lots: [], neighbours: [] });
    }, `q=${encodeURIComponent(RAW_Q)}`],
    ['a dangling id', () => vi.mocked(fetchParcelById).mockResolvedValue(null), 'parcelId=GONE'],
  ])('%s writes nothing and carries parcel: null (fold 12)', async (_l, arrange, qs) => {
    arrange();
    const r = await call(qs);
    expect(r.status).toBe(200);
    expect(r.body.data?.parcel).toBeNull();
    expect(meterCalls()).toBe(0);
  });
  it('a re-open of a counted lot at used = limit is served, no insert (D-3 a)', async () => {
    meter({ used: 3, already: true });
    const r = await call();
    expect(r.status).toBe(200);
    expect(r.body.data?.parcel).not.toBeNull();
    expect(inserts()).toHaveLength(0);
  });
  it('a new lot at used = limit -> 403 REPORT_LIMIT_REACHED with reportsLimit and resetsOn, no parcel, no insert (D-6 a)', async () => {
    meter({ used: 3, already: false });
    const r = await call();
    expect(r.status).toBe(403);
    expect(r.body.data).toBeNull();
    expect(r.body.error?.code).toBe('REPORT_LIMIT_REACHED');
    expect(r.body.error?.details).toEqual({ reportsLimit: 3, resetsOn: PERIOD_END.toISOString() });
    expect(JSON.stringify(r.body)).not.toContain('lot_size');
    expect(inserts()).toHaveLength(0);
    const log = logInfo.mock.calls.find((c) => c[1] === 'consumer parcel lookup');
    expect(log?.[2]).toMatchObject({ uid: UID, access: 'parcel_tool', meter: 'limit_reached' });
  });
  it('a new lot at used = limit - 1 is counted (the last report of the period)', async () => {
    meter({ used: 2, already: false });
    const r = await call();
    expect(r.status).toBe(200);
    expect(inserts()).toHaveLength(1);
  });
  it('trial and plan limits are told apart (fixture: trial 2, plan 3; D-5 a)', async () => {
    parcelTool('trial'); meter({ status: 'trial', used: 2 });
    expect((await call()).status).toBe(403);
    parcelTool('active'); meter({ status: 'active', used: 2 });
    expect((await call()).status).toBe(200);
  });
  it('a response that fails its .strict() parse charges nothing (meter last, fold 3)', async () => {
    vi.mocked(assembleConsumerPayload).mockReturnValueOnce({ payload: { leaked: true } as never, warnings: [] });
    const r = await call();
    expect(r.status).toBe(500);
    expect(meterCalls()).toBe(0);
    expect(JSON.stringify(r.body)).not.toContain('leaked'); // the parse error names the key: never in the body
  });
  it('the log line carries access and meter and never the raw q (Spec 100 §2.8)', async () => {
    await call(`q=${encodeURIComponent(RAW_Q)}`);
    const qLog = logInfo.mock.calls.find((c) => c[1] === 'consumer parcel lookup');
    expect(qLog?.[2]).toMatchObject({ access: 'parcel_tool', meter: 'not_produced', outcome: 'hit', page: false });
    expect(JSON.stringify(logInfo.mock.calls)).not.toContain(RAW_Q);
    logInfo.mockClear();
    await call('parcelId=P-45');
    const log = logInfo.mock.calls.find((c) => c[1] === 'consumer parcel lookup');
    expect(log?.[2]).toMatchObject({ access: 'parcel_tool', meter: 'counted', outcome: 'hit' });
    expect(JSON.stringify(logInfo.mock.calls)).not.toContain(RAW_Q);
  });
  it('the transitional path logs access lead_gen_transitional, meter unmetered', async () => {
    ctx('active'); parcelTool(null);
    await call();
    const log = logInfo.mock.calls.find((c) => c[1] === 'consumer parcel lookup');
    expect(log?.[2]).toMatchObject({ access: 'lead_gen_transitional', meter: 'unmetered' });
  });
});

describe(`SRCH.METER (task-334, RR-0278 "I should only be charged a report if I find the address and lot I'm looking for and a report is produced")`, () => {
  const meterLog = () => (logInfo.mock.calls.find((c) => c[1] === 'consumer parcel lookup')?.[2] ?? {}) as Record<string, unknown>;
  beforeEach(() => { ctx(null); parcelTool('active'); });
  it('a q lookup of one lot with NO report produced (page null) is served and counts nothing, no meter read', async () => {
    producers.stored.mockResolvedValue(null);
    const r = await call(`q=${encodeURIComponent(RAW_Q)}`);
    expect(r.status).toBe(200);
    expect(r.body.data?.parcel).not.toBeNull();
    expect(meterCalls()).toBe(0);
    expect(inserts()).toHaveLength(0);
    expect(meterLog()).toMatchObject({ access: 'parcel_tool', meter: 'not_produced', outcome: 'hit' });
  });
  it('the parcelId path with no report produced counts nothing either', async () => {
    producers.stored.mockResolvedValue(null);
    const r = await call('parcelId=P-45');
    expect(r.status).toBe(200);
    expect(meterCalls()).toBe(0);
  });
  // SRCH.METER-2 (task-360, RR-0278): a page that is sent must be a page that is counted, so an unsure lot's page is held (page null, not read, not computed)
  // until the semi answer; prior text: the page was sent and only the meter label said semi_pending.
  it('an unsure lot (the semi question comes first) is served with NO page and counts nothing, no meter read, neither the stored read nor the compute run', async () => {
    vi.mocked(readLotForm).mockResolvedValueOnce({ detected: 'semi_half', basis: 'o4_two_parcel_abut', unsure: true });
    const r = await call(`q=${encodeURIComponent(RAW_Q)}`);
    expect(r.status).toBe(200);
    expect(r.body.data?.page).toBeNull();
    expect(r.body.data?.lotForm).toMatchObject({ unsure: true });
    expect(meterCalls()).toBe(0);
    expect(producers.stored).not.toHaveBeenCalled();
    expect(producers.computed).not.toHaveBeenCalled();
    expect(meterLog()).toMatchObject({ meter: 'semi_pending', lot_form_unsure: true, page: false, page_source: 'none', compute_ms: null });
  });
  it('a held lot whose stored read misses never starts the compute either (the many-second compute is not spent on a page that is not sent)', async () => {
    vi.mocked(readLotForm).mockResolvedValueOnce({ detected: 'semi_half', basis: 'o4_two_parcel_abut', unsure: true });
    producers.stored.mockResolvedValue(null);
    const r = await call('parcelId=P-45');
    expect(producers.stored).not.toHaveBeenCalled();
    expect(r.body.data?.page).toBeNull();
    expect(producers.computed).not.toHaveBeenCalled();
  });
  it('a clear lot (not unsure) with a stored miss still reaches the compute, and the compute page is sent and counted (the hold is for unsure lots only)', async () => {
    producers.stored.mockResolvedValue(null);
    producers.computed.mockResolvedValueOnce(GOLDEN.response_fixture);
    const r = await call('parcelId=P-45');
    expect(producers.computed).toHaveBeenCalledTimes(1);
    expect(r.body.data?.page).not.toBeNull();
    expect(meterLog()).toMatchObject({ meter: 'counted', page_source: 'computed' });
  });
  it('a report produced for the found lot counts once: one row keyed on the lot, log meter counted', async () => {
    const q = await call(`q=${encodeURIComponent(RAW_Q)}`);
    expect([q.status, q.body.data?.page, inserts().length, meterLog().meter]).toEqual([200, null, 0, 'not_produced']);
    logInfo.mockClear();
    const r = await call('parcelId=P-45');
    expect(r.status).toBe(200);
    expect(r.body.data?.page).not.toBeNull();
    expect(inserts()).toHaveLength(1);
    expect(inserts()[0]![1]).toEqual([UID, 'P-45', NOW]);
    expect(meterLog()).toMatchObject({ meter: 'counted', page: true });
  });
  it('a second report for the same lot in the month counts nothing more (already_counted, no insert)', async () => {
    meter({ used: 1, already: true });
    const r = await call('parcelId=P-45');
    expect(r.status).toBe(200);
    expect(inserts()).toHaveLength(0);
    expect(meterLog()).toMatchObject({ meter: 'already_counted' });
  });
  it('a new lot at the limit with no report produced is served, not refused (nothing to charge)', async () => {
    producers.stored.mockResolvedValue(null);
    meter({ used: 3, already: false });
    const r = await call();
    expect(r.status).toBe(200);
    expect(inserts()).toHaveLength(0);
  });
  it('the parcelId path of an unsure lot counts nothing either and sends no page (same lot, same rule on both entrances)', async () => {
    vi.mocked(readLotForm).mockResolvedValueOnce({ detected: 'semi_half', basis: 'o4_two_parcel_abut', unsure: true });
    const r = await call('parcelId=P-45');
    expect(r.status).toBe(200);
    expect(r.body.data?.page).toBeNull();
    expect(meterCalls()).toBe(0);
    expect(meterLog()).toMatchObject({ meter: 'semi_pending' });
  });
  // SRCH.SEMI stage 2 (task-319, MF-93; RR-0278): the semi page's Continue fetches the same lookup with the one flag semi=answered; an unsure lot
  // then counts like any lot, once, and only when its report is produced. Without the flag an unsure lot still counts nothing (cases above).
  const unsure = () => vi.mocked(readLotForm).mockResolvedValueOnce({ detected: 'semi_half', basis: 'o4_two_parcel_abut', unsure: true });
  it('semi=answered on an unsure lot with a produced report counts once: one row keyed on the lot, log meter counted', async () => {
    unsure();
    const r = await call('parcelId=P-45&semi=answered');
    expect(r.status).toBe(200);
    expect(r.body.data?.page).not.toBeNull();
    expect(inserts()).toHaveLength(1);
    expect(inserts()[0]![1]).toEqual([UID, 'P-45', NOW]);
    expect(meterLog()).toMatchObject({ meter: 'counted', lot_form_unsure: true, semi_answered: true });
  });
  it('semi=answered on an unsure lot with NO report produced counts nothing (not_produced)', async () => {
    unsure();
    producers.stored.mockResolvedValue(null);
    const r = await call('parcelId=P-45&semi=answered');
    expect(r.status).toBe(200);
    expect(meterCalls()).toBe(0);
    expect(meterLog()).toMatchObject({ meter: 'not_produced', semi_answered: true });
  });
  it('semi=answered a second time in the month counts nothing more (already_counted, no insert)', async () => {
    unsure();
    meter({ used: 1, already: true });
    const r = await call('parcelId=P-45&semi=answered');
    expect(r.status).toBe(200);
    expect(inserts()).toHaveLength(0);
    expect(meterLog()).toMatchObject({ meter: 'already_counted' });
  });
  it('an unsure lot WITHOUT the flag still counts nothing, and the log says the question is unanswered', async () => {
    unsure();
    const r = await call('parcelId=P-45');
    expect(r.status).toBe(200);
    expect(r.body.data?.page).toBeNull();
    expect(meterCalls()).toBe(0);
    expect(meterLog()).toMatchObject({ meter: 'semi_pending', semi_answered: false });
  });
  it('semi=answered on a lot with no evaluated option counts nothing (not_evaluated stays first)', async () => {
    unsure();
    vi.mocked(assembleConsumerPayload).mockImplementation(realAssemble as never);
    const r = await call('parcelId=P-45&semi=answered');
    expect(r.status).toBe(200);
    expect(meterCalls()).toBe(0);
    expect(meterLog()).toMatchObject({ meter: 'not_evaluated' });
  });
  it('the flag is validated: any value but answered, and the flag with q, are 400 with nothing read or counted', async () => {
    for (const qs of ['parcelId=P-45&semi=yes', 'parcelId=P-45&semi=', `q=${encodeURIComponent('5 elm st')}&semi=answered`]) {
      const r = await call(qs);
      expect([qs, r.status]).toEqual([qs, 400]);
    }
    expect(meterCalls()).toBe(0);
  });
  it('a lot map response (multi_parcel) never asks the producer and never reaches the meter', async () => {
    vi.mocked(resolveAddress).mockResolvedValue({ match: null, candidates: [{ parcelId: 'A', address: '5 Elm St' }, { parcelId: 'B', address: '5 Elm St' }], truncated: false, resolution: 'multi_parcel', lotMap: { kind: 'multi_parcel', parcelIds: ['A', 'B'], num: '5', truncated: false } } as never);
    vi.mocked(resolveLotMap).mockResolvedValue({ address: null, pin: { lat: 43.6, lng: -79.4 }, truncated: false, lots: [], neighbours: [] });
    const r = await call(`q=${encodeURIComponent(RAW_Q)}`);
    expect(r.status).toBe(200);
    expect(r.body.data?.parcel).toBeNull();
    expect(producers.stored).not.toHaveBeenCalled();
    expect(meterCalls()).toBe(0);
  });
  it('candidates, a miss, a lot map and a dangling id never ask the producer and never reach the meter (page null, parcel null)', async () => {
    vi.mocked(resolveAddress).mockResolvedValue({ match: null, candidates: [{ parcelId: 'A', address: 'a' }, { parcelId: 'B', address: 'b' }], truncated: false, resolution: 'text_candidates', lotMap: null } as never);
    expect((await call('q=x%20st')).body.data?.parcel).toBeNull();
    vi.mocked(resolveAddress).mockResolvedValue({ match: null, candidates: [], truncated: false, resolution: 'no_match', lotMap: null } as never);
    expect((await call('q=y%20st')).body.data?.parcel).toBeNull();
    vi.mocked(fetchParcelById).mockResolvedValue(null);
    expect((await call('parcelId=GONE')).body.data?.parcel).toBeNull();
    expect(producers.stored).not.toHaveBeenCalled();
    expect(meterCalls()).toBe(0);
  });
});

const CHECKED_FIXTURE = (JSON.parse(fs.readFileSync(path.resolve(__dirname, 'fixtures/surfaces/report/loading_checked.mobile.json'), 'utf8')) as { response_fixture: { what_we_checked: unknown } }).response_fixture.what_we_checked;

// task-574 (MF-161): readWhatWeChecked now also returns the lot facts (corner, lane), which the fast read sends inside whatWeChecked; the mocks carry
// them as the producer does. Prior form: mockResolvedValue(CHECKED_FIXTURE).
const CHECKED_READ = { ...(CHECKED_FIXTURE as Record<string, unknown>), lot: { corner: null, lane: null } };

describe('task-267 LOAD.2 the hand-off: the search finds the lot, the pick computes once (PLAN-267-v2 section 5, G1-G5)', () => {
  const meterLog = () => (logInfo.mock.calls.find((c) => c[1] === 'consumer parcel lookup')?.[2] ?? {}) as Record<string, unknown>;
  beforeEach(() => { ctx(null); parcelTool('active'); });
  it('G1 a q hit never runs the stored read or the compute: page null, meter not_produced, no insert', async () => {
    const r = await call(`q=${encodeURIComponent(RAW_Q)}`);
    expect(r.status).toBe(200);
    expect(r.body.data?.parcel).not.toBeNull();
    expect(r.body.data?.page).toBeNull();
    expect(r.body.data?.whatWeChecked).toBeNull();
    expect(producers.stored).not.toHaveBeenCalled();
    expect(producers.computed).not.toHaveBeenCalled();
    expect(inserts()).toHaveLength(0);
    expect(meterLog()).toMatchObject({ meter: 'not_produced', page_source: 'none', compute_ms: null });
  });
  it('G2 compute once per opened lot: q then parcelId with a stored miss computes once and inserts once', async () => {
    producers.stored.mockResolvedValue(null);
    producers.computed.mockResolvedValue(GOLDEN.response_fixture);
    await call(`q=${encodeURIComponent(RAW_Q)}`);
    const r = await call('parcelId=P-45');
    expect(r.body.data?.page).not.toBeNull();
    expect(producers.computed).toHaveBeenCalledTimes(1);
    expect(inserts()).toHaveLength(1);
  });
  it.each<[string, Parameters<typeof meter>[0], number, number]>([
    ['a new lot is counted once', { used: 0, already: false }, 200, 1],
    ['an already counted lot counts nothing more', { used: 1, already: true }, 200, 0],
    ['a new lot at the limit is refused (403) with nothing counted', { used: 3, already: false }, 403, 0],
    ['a counted lot at the limit is served with nothing counted', { used: 3, already: true }, 200, 0],
  ])('G3 meter counts unchanged: %s; the q call before it inserts nothing', async (_l, m, status, n) => {
    meter(m);
    await call(`q=${encodeURIComponent(RAW_Q)}`);
    expect(inserts()).toHaveLength(0);
    const r = await call('parcelId=P-45');
    expect([r.status, inserts().length]).toEqual([status, n]);
  });
  it('G4 683 Danforth: the compute answers null in about 100 ms: 200, page null, meter not_produced (task-317, finding 31)', async () => {
    vi.mocked(fetchParcelById).mockResolvedValue({ ...ROW, parcel_id: '5361889' });
    producers.stored.mockResolvedValue(null);
    producers.computed.mockResolvedValue(null);
    const r = await call('parcelId=5361889');
    expect(r.status).toBe(200);
    expect(r.body.data?.page).toBeNull();
    expect(inserts()).toHaveLength(0);
    expect(meterLog()).toMatchObject({ meter: 'not_produced', page_source: 'none' });
  });
  describe('G5 the fast read (fast=1, RR-0497 Q-e A)', () => {
    it('returns whatWeChecked (the checked view, no href) and runs no compute; it counts nothing (not_produced) and logs fast', async () => {
      producers.stored.mockResolvedValue(null);
      vi.mocked(readWhatWeChecked).mockResolvedValue(CHECKED_READ as never);
      const r = await call('parcelId=P-45&fast=1');
      expect(r.status).toBe(200);
      expect(r.body.data?.page).toBeNull();
      const w = r.body.data?.whatWeChecked as { href: unknown; paced: unknown; min_ms: unknown; groups: unknown[]; ready: { text: string } } | null;
      expect(w).not.toBeNull();
      expect(w!.href).toBeNull();
      expect(w!.paced).toBe(true);
      expect(w!.min_ms).toBe(23000);
      expect(w!.groups).toHaveLength(2);
      expect(w!.ready.text).toBe('The Building Possibilities Report for 100 Example Ave is ready.');
      expect(producers.computed).not.toHaveBeenCalled();
      expect(inserts()).toHaveLength(0);
      expect(meterLog()).toMatchObject({ meter: 'not_produced', fast: true, page: false });
    });
    it('a stored page is returned (no checked view) and counted like any page', async () => {
      vi.mocked(readWhatWeChecked).mockResolvedValue(CHECKED_READ as never);
      const r = await call('parcelId=P-45&fast=1');
      expect(r.body.data?.page).not.toBeNull();
      expect(r.body.data?.whatWeChecked).toBeNull();
      expect(inserts()).toHaveLength(1);
      expect(meterLog()).toMatchObject({ meter: 'counted', page_source: 'stored', fast: true });
    });
    it('a held (unsure, unanswered) lot gets no checked view and no page', async () => {
      vi.mocked(readLotForm).mockResolvedValueOnce({ detected: 'semi_half', basis: 'o4_two_parcel_abut', unsure: true });
      vi.mocked(readWhatWeChecked).mockResolvedValue(CHECKED_READ as never);
      const r = await call('parcelId=P-45&fast=1');
      expect(r.body.data?.page).toBeNull();
      expect(r.body.data?.whatWeChecked).toBeNull();
      expect(vi.mocked(readWhatWeChecked)).not.toHaveBeenCalled();
      expect(meterCalls()).toBe(0);
    });
    it('the fast read then the report read for one lot computes once and inserts once', async () => {
      producers.stored.mockResolvedValue(null);
      producers.computed.mockResolvedValue(GOLDEN.response_fixture);
      vi.mocked(readWhatWeChecked).mockResolvedValue(CHECKED_READ as never);
      await call('parcelId=P-45&fast=1');
      expect(producers.computed).not.toHaveBeenCalled();
      const r = await call('parcelId=P-45');
      expect(r.body.data?.page).not.toBeNull();
      expect(r.body.data?.whatWeChecked).toBeNull();
      expect(producers.computed).toHaveBeenCalledTimes(1);
      expect(inserts()).toHaveLength(1);
    });
    // task-480 commit 1 (item 14; RR-0532 W6 B, RR-0575): fast=1 with semi=answered is legal, so the semi page's tap can play the check lines before the
    // report. Prior title (kept here): "the flag is validated: fast with q, fast with semi, fast with no parcel and any value but 1 are 400 with nothing read
    // or counted"; the case 'parcelId=P-45&fast=1&semi=answered' left the 400 list. The flow (lookup-flow.ts) needed no change: the hold reads semi, the
    // fast read skips the compute, and the checked view is read for a lot that is not held and has no stored page; the cases below run the route through it.
    it('the flag is validated: fast with q, fast with no parcel and any value but 1 are 400 with nothing read or counted', async () => {
      for (const qs of [`q=${encodeURIComponent('5 elm st')}&fast=1`, 'fast=1', 'parcelId=P-45&fast=yes', 'parcelId=P-45&fast=1&semi=yes']) {
        const r = await call(qs);
        expect([qs, r.status]).toEqual([qs, 400]);
      }
      expect(vi.mocked(fetchParcelById)).not.toHaveBeenCalled();
      expect(meterCalls()).toBe(0);
    });
    it('task-480: fast with semi=answered on an unsure lot not yet stored returns the check lines, page null, no compute, meter not_produced', async () => {
      vi.mocked(readLotForm).mockResolvedValueOnce({ detected: 'semi_half', basis: 'o4_two_parcel_abut', unsure: true });
      producers.stored.mockResolvedValue(null);
      vi.mocked(readWhatWeChecked).mockResolvedValue(CHECKED_READ as never);
      const r = await call('parcelId=P-45&fast=1&semi=answered');
      expect(r.status).toBe(200);
      expect(r.body.data?.page).toBeNull();
      expect((r.body.data?.whatWeChecked as { groups: unknown[] } | null)?.groups).toHaveLength(2);
      expect(producers.computed).not.toHaveBeenCalled();
      expect(inserts()).toHaveLength(0);
      expect(meterLog()).toMatchObject({ meter: 'not_produced', fast: true, semi_answered: true, page: false });
    });
    it('task-480: fast with semi=answered on a stored unsure lot opens the page at once and counts it once; a repeat (Try again) counts nothing more', async () => {
      vi.mocked(readLotForm).mockResolvedValueOnce({ detected: 'semi_half', basis: 'o4_two_parcel_abut', unsure: true });
      vi.mocked(readWhatWeChecked).mockResolvedValue(CHECKED_READ as never);
      const r = await call('parcelId=P-45&fast=1&semi=answered');
      expect(r.status).toBe(200);
      expect(r.body.data?.page).not.toBeNull();
      expect(r.body.data?.whatWeChecked).toBeNull();
      expect(inserts()).toHaveLength(1);
      expect(meterLog()).toMatchObject({ meter: 'counted', page_source: 'stored', fast: true, semi_answered: true });
      vi.mocked(readLotForm).mockResolvedValueOnce({ detected: 'semi_half', basis: 'o4_two_parcel_abut', unsure: true });
      meter({ used: 1, already: true });
      const again = await call('parcelId=P-45&fast=1&semi=answered');
      expect(again.body.data?.page).not.toBeNull();
      expect(inserts()).toHaveLength(1);
      expect(logInfo.mock.calls.filter((c) => c[1] === 'consumer parcel lookup').at(-1)?.[2]).toMatchObject({ meter: 'already_counted' });
    });
    it('task-480: fast alone on an unsure lot stays held (no page, no lines, nothing counted)', async () => {
      vi.mocked(readLotForm).mockResolvedValueOnce({ detected: 'semi_half', basis: 'o4_two_parcel_abut', unsure: true });
      producers.stored.mockResolvedValue(null);
      vi.mocked(readWhatWeChecked).mockResolvedValue(CHECKED_READ as never);
      const r = await call('parcelId=P-45&fast=1');
      expect(r.body.data?.page).toBeNull();
      expect(r.body.data?.whatWeChecked).toBeNull();
      expect(meterLog()).toMatchObject({ meter: 'semi_pending', semi_answered: false });
    });
    it('task-480: a throw in the flow on a fast answered read is the generic 500 with no raw error text, nothing counted', async () => {
      vi.mocked(readLotForm).mockResolvedValueOnce({ detected: 'semi_half', basis: 'o4_two_parcel_abut', unsure: true });
      producers.stored.mockRejectedValueOnce(new Error('boom: secret row text'));
      const r = await call('parcelId=P-45&fast=1&semi=answered');
      expect(r.status).toBe(500);
      expect(r.body.data).toBeNull();
      expect(JSON.stringify(r.body)).not.toContain('secret row text');
      expect(inserts()).toHaveLength(0);
    });
    it('a malformed checked view gives whatWeChecked null, not a 500, and is logged', async () => {
      producers.stored.mockResolvedValue(null);
      vi.mocked(readWhatWeChecked).mockResolvedValue({ groups: 'not a list' } as never);
      const r = await call('parcelId=P-45&fast=1');
      expect(r.status).toBe(200);
      expect(r.body.data?.whatWeChecked).toBeNull();
      expect(logWarn.mock.calls.some((c) => c[1] === 'fast read: checked view unusable; no lines')).toBe(true);
    });
    it('a rejected checked read gives whatWeChecked null, not a 500, nothing counted, and only the error name is logged', async () => {
      producers.stored.mockResolvedValue(null);
      vi.mocked(readWhatWeChecked).mockRejectedValueOnce(new Error('boom: secret row text'));
      const r = await call('parcelId=P-45&fast=1');
      expect(r.status).toBe(200);
      expect(r.body.data?.whatWeChecked).toBeNull();
      expect(inserts()).toHaveLength(0);
      expect(logWarn.mock.calls.find((c) => c[1] === 'fast read: checked view unusable; no lines')?.[2]).toMatchObject({ error: 'Error' });
      expect(JSON.stringify(logWarn.mock.calls)).not.toContain('secret row text');
    });
    it('an at-limit stored lot gets the 403 wall from the fast read, with no insert', async () => {
      meter({ used: 3, already: false });
      const r = await call('parcelId=P-45&fast=1');
      expect(r.status).toBe(403);
      expect(r.body.error?.code).toBe('REPORT_LIMIT_REACHED');
      expect(inserts()).toHaveLength(0);
    });
    it('the fast read uses the detail bucket (parcels-lookup), not the search bucket', async () => {
      await call('parcelId=P-45&fast=1');
      expect(vi.mocked(withRateLimit).mock.calls[0]?.[1]).toMatchObject({ key: `parcels-lookup:${UID}` });
    });
    it('the checked view schema refuses a stray key (strict) and accepts the view the route sends', async () => {
      producers.stored.mockResolvedValue(null);
      vi.mocked(readWhatWeChecked).mockResolvedValue(CHECKED_READ as never);
      const view = (await call('parcelId=P-45&fast=1')).body.data?.whatWeChecked;
      const { CheckedViewSchema } = await import('@/app/api/parcels/lookup/types');
      expect(CheckedViewSchema.safeParse(view).success).toBe(true);
      expect(CheckedViewSchema.safeParse({ ...(view as object), stray: 1 }).success).toBe(false);
    });
  });
});

describe('T10 fail closed: the payload is never served unmetered', () => {
  beforeEach(() => { ctx(null); parcelTool('active'); });
  it.each([
    ['the limits read throws', { limitsThrow: true }],
    ['a limit is out of the seed bounds', { plan: '0' }],
    ['a limit is missing', { plan: null }],
    ['the insert throws', { insertThrows: true }],
  ])('%s -> 500 and no payload', async (_l, o) => {
    meter(o as Parameters<typeof meter>[0]);
    const r = await call();
    expect(r.status).toBe(500);
    expect(r.body.data).toBeNull();
    expect(JSON.stringify(r.body)).not.toContain('lot_size');
    expect(JSON.stringify(r.body)).not.toContain('db down');
    expect(JSON.stringify(r.body)).not.toContain('insert failed');
  });
});

describe('task-454 SEARCHFIX.6 the search settings rows (readSearchSettings; Spec 128 Rule 3)', () => {
  beforeEach(() => { ctx(null); parcelTool('active'); });
  it.each([
    ['a missing row', { parcel_lookup_search_per_min: null }],
    ['a row below its bounds', { parcel_lookup_detail_per_min: '0' }],
    ['a row above its bounds', { maxbld_page_candidate_cap: '51' }],
    ['a row that is not a whole number', { parcel_lookup_slow_query_ms: '500.5' }],
  ])('%s -> 500 on both paths, no data, no database text, nothing resolved or metered', async (_l, over) => {
    settings = { ...SEARCH_DEFAULTS, ...over };
    for (const qs of [`q=${encodeURIComponent(RAW_Q)}`, 'parcelId=P-45']) {
      const r = await call(qs);
      expect([qs, r.status, r.body.data]).toEqual([qs, 500, null]);
      const flat = JSON.stringify(r.body);
      for (const leak of ['logic_variables', 'parcel_lookup', 'maxbld_page', 'bounds']) expect([qs, leak, flat.includes(leak)]).toEqual([qs, leak, false]);
    }
    expect(vi.mocked(resolveAddress)).not.toHaveBeenCalled();
    expect(vi.mocked(fetchParcelById)).not.toHaveBeenCalled();
    expect(vi.mocked(withRateLimit)).not.toHaveBeenCalled();
    expect(meterCalls()).toBe(0);
  });
  it('the settings are read once per request, after the gate (a 403 reads none)', async () => {
    await call();
    expect(poolQuery.mock.calls.filter((c) => isSearchSettings(String(c[0]), c[1]))).toHaveLength(1);
    poolQuery.mockClear();
    ctx(null); parcelTool('expired');
    expect((await call()).status).toBe(403);
    expect(poolQuery.mock.calls.filter((c) => isSearchSettings(String(c[0]), c[1]))).toHaveLength(0);
  });
  it('non-default rows move the code: search 7 and detail 8 a minute (window 60 s), cap 12 into the resolver (the cap bounds are 10 to 50), the slow mark at 50 ms', async () => {
    settings = { ...SEARCH_DEFAULTS, parcel_lookup_search_per_min: '7', parcel_lookup_detail_per_min: '8', parcel_lookup_slow_query_ms: '50', maxbld_page_candidate_cap: '12' };
    let now = 1_000_000;
    const clock = vi.spyOn(Date, 'now').mockImplementation(() => (now += 60));
    try {
      await call(`q=${encodeURIComponent(RAW_Q)}`);
      expect(vi.mocked(withRateLimit).mock.calls[0]?.[1]).toEqual({ key: `parcels-search:${UID}`, limit: 7, windowSec: 60 });
      expect(vi.mocked(resolveAddress).mock.calls[0]?.[1]).toMatchObject({ candidateCap: 12 });
      expect(logWarn.mock.calls.some((c) => c[1] === 'slow_query')).toBe(true);
      await call('parcelId=P-45');
      expect(vi.mocked(withRateLimit).mock.calls[1]?.[1]).toEqual({ key: `parcels-lookup:${UID}`, limit: 8, windowSec: 60 });
    } finally {
      clock.mockRestore();
    }
  });
  it('the default rows: search 60 and detail 30 a minute; the q path passes the cap 10; a fast lookup logs no slow_query', async () => {
    await call(`q=${encodeURIComponent(RAW_Q)}`);
    await call('parcelId=P-45');
    expect(vi.mocked(withRateLimit).mock.calls.map((c) => c[1])).toEqual([
      { key: `parcels-search:${UID}`, limit: 60, windowSec: 60 },
      { key: `parcels-lookup:${UID}`, limit: 30, windowSec: 60 },
    ]);
    expect(vi.mocked(resolveAddress).mock.calls[0]?.[1]).toMatchObject({ candidateCap: 10 });
    expect(logWarn.mock.calls.some((c) => c[1] === 'slow_query')).toBe(false);
  });
});

describe('operator "1 b": a lookup with no evaluated option is served and NOT counted', () => {
  beforeEach(() => { ctx(null); parcelTool('active'); vi.mocked(assembleConsumerPayload).mockImplementation(realAssemble); });
  it('a hit on the real assembler (no evaluated option) -> 200 with the payload, no meter read, no insert, log meter not_evaluated', async () => {
    const r = await call();
    expect(r.status).toBe(200);
    expect(r.body.data?.parcel).not.toBeNull();
    expect(meterCalls()).toBe(0);
    const log = logInfo.mock.calls.find((c) => c[1] === 'consumer parcel lookup');
    expect(log?.[2]).toMatchObject({ access: 'parcel_tool', meter: 'not_evaluated', outcome: 'hit' });
  });
  it('at used = limit, a lookup with no evaluated option is still served (it costs nothing)', async () => {
    meter({ used: 3, already: false });
    const r = await call();
    expect(r.status).toBe(200);
    expect(inserts()).toHaveLength(0);
  });
  it('a menu line with no number (a not_evaluated scenario line) is not an evaluated option', async () => {
    vi.mocked(assembleConsumerPayload).mockImplementation((...a) => {
      const r = realAssemble(...a);
      return { ...r, payload: { ...r.payload, costMenu: { menu: { _schema_version: 1, 'scenario:detached_house/gfa_max_m2': { total: null } }, scalars: null } } };
    });
    const r = await call();
    expect(r.status).toBe(200);
    expect(meterCalls()).toBe(0);
  });
});

// MF-53 (PLAN panel security M-2, L-4): the map is read only from the resolver's seed, never on the parcelId path; the log line carries the
// outcome name and the map counts, never q, the map address, the pin or the start view.
describe('MF-53 the map block on the route', () => {
  beforeEach(() => {
    vi.mocked(resolveLotMap).mockReset();
    logInfo.mockClear();
    ctx(null); parcelTool('active');
  });
  it('the parcelId path never reads the map and answers map: null, resolution unique', async () => {
    const r = await call('parcelId=P-45');
    expect(r.status).toBe(200);
    expect(vi.mocked(resolveLotMap)).not.toHaveBeenCalled();
    expect((r.body.data as unknown as { map: unknown; resolution: string }).map).toBeNull();
    expect((r.body.data as unknown as { resolution: string }).resolution).toBe('unique');
  });
  it('an unlinked q: map from the seed; the log carries resolution and counts, never q / address / pin / fit', async () => {
    const seed = { kind: 'unlinked', address: '12 Secret St', pin: { lat: 43.6111, lng: -79.4222 } } as const;
    vi.mocked(resolveAddress).mockResolvedValue({ match: null, candidates: [], truncated: false, resolution: 'unlinked', lotMap: seed } as never);
    vi.mocked(resolveLotMap).mockResolvedValue({ address: '12 Secret St', pin: seed.pin, truncated: false, lots: [], neighbours: [{ parcel_id: 'N1', outline: '{"type":"Polygon","coordinates":[[[-79.4,43.6],[-79.39,43.6],[-79.4,43.6]]]}' }] });
    const r = await call(`q=${encodeURIComponent(RAW_Q)}`);
    expect(r.status).toBe(200);
    expect(vi.mocked(resolveLotMap)).toHaveBeenCalledWith(seed);
    const data = r.body.data as unknown as { resolution: string; map: { address: string; neighbours: unknown[] } };
    expect([data.resolution, data.map.address, data.map.neighbours.length]).toEqual(['unlinked', '12 Secret St', 1]);
    const log = logInfo.mock.calls.find((c) => c[1] === 'consumer parcel lookup')?.[2] as Record<string, unknown>;
    expect(log).toMatchObject({ resolution: 'unlinked', map_lots: 0, map_neighbours: 1, meter: 'none' });
    expect(inserts()).toHaveLength(0); // a map response never reaches openReport (OUTPUT panel security L-1)
    expect(meterCalls()).toBe(0);
    const flat = JSON.stringify(logInfo.mock.calls);
    for (const leak of ['secret-typed-text', '12 Secret St', '43.6111', '-79.4222', 'north']) expect(flat).not.toContain(leak);
  });
  it('a map-read failure is a 500 (no silent fallback to the list)', async () => {
    vi.mocked(resolveAddress).mockResolvedValue({ match: null, candidates: [], truncated: false, resolution: 'unlinked', lotMap: { kind: 'unlinked', address: 'x', pin: { lat: 1, lng: 1 } } } as never);
    vi.mocked(resolveLotMap).mockRejectedValue(new Error('logic_variables missing'));
    const r = await call(`q=${encodeURIComponent(RAW_Q)}`);
    expect(r.status).toBe(500);
    expect(r.body.data).toBeNull();
    expect(JSON.stringify(r.body)).not.toContain('logic_variables missing');
  });
});

describe('task-313 the trade-less context (PLAN-313-v1 S2, T2): the 403 gate, not a 401, for a MaxBLD account with no profile row or no trade', () => {
  const real = async () => (await vi.importActual<typeof import('@/lib/auth/get-user-context')>('@/lib/auth/get-user-context')).getCurrentUserContext;
  const useReal = async (uid: string | null) => {
    vi.mocked(getCurrentUserContext).mockImplementation((await real()) as never);
    vi.mocked(getClaimsUid).mockResolvedValue(uid);
  };
  it('the route asks for the trade-less context', async () => {
    ctx(null);
    parcelTool('active');
    await call();
    expect(vi.mocked(getCurrentUserContext)).toHaveBeenCalledWith(expect.anything(), expect.anything(), { needsTrade: false });
  });
  it('(a) signed in, no user_profiles row, no parcel_tool row -> 403 SUBSCRIPTION_REQUIRED, no user_profiles read', async () => {
    await useReal(UID);
    parcelTool(null);
    const r = await call();
    expect([r.status, r.body.error?.code]).toEqual([403, 'SUBSCRIPTION_REQUIRED']);
    expect(poolQuery.mock.calls.some((c) => /user_profiles/.test(String(c[0])))).toBe(false);
  });
  it('(b) signed in, a profile row with no trade, no parcel_tool row -> 403 SUBSCRIPTION_REQUIRED', async () => {
    await useReal(UID);
    parcelTool(null);
    const inner = poolQuery.getMockImplementation()!;
    poolQuery.mockImplementation(async (text: string, params?: unknown) =>
      /FROM user_profiles/.test(text) ? { rows: [{ trade_slug: null, trade_slugs_override: null, display_name: null, subscription_status: null }], rowCount: 1 } : inner(text, params));
    const r = await call();
    expect([r.status, r.body.error?.code]).toEqual([403, 'SUBSCRIPTION_REQUIRED']);
  });
  it('(a2) signed in, no user_profiles row, an active parcel_tool plan -> 200 (the paying MaxBLD customer is served)', async () => {
    await useReal(UID);
    parcelTool('active');
    const r = await call();
    expect(r.status).toBe(200);
  });
  it('(c) no session -> still 401', async () => {
    await useReal(null);
    parcelTool('active');
    const r = await call();
    expect([r.status, r.body.error?.code]).toEqual([401, 'UNAUTHORIZED']);
  });
});

// ST.P1 (task-265, plan R5): the record of a computed lot is written only after the meter answers counted, already_counted or unmetered; a refused or
// uncounted open stores nothing; a stored page writes nothing; the route's log carries the record outcome; a store alone calls no meter.
describe('R5 the record write follows the meter (ST.P1)', () => {
  const computedOpen = (): void => { producers.stored.mockResolvedValue(null); producers.computed.mockResolvedValue(GOLDEN.response_fixture); };
  const logRecord = (): unknown => (logInfo.mock.calls.find((c) => c[1] === 'consumer parcel lookup')?.[2] as Record<string, unknown> | undefined)?.record;
  it('counted: the record is written once, after the usage insert', async () => {
    ctx(null); parcelTool('active'); computedOpen();
    const r = await call();
    expect(r.status).toBe(200);
    expect(inserts()).toHaveLength(1);
    expect(vi.mocked(writeLotRecord)).toHaveBeenCalledTimes(1);
    expect(logRecord()).toBe('written');
  });
  it('already counted: served, no usage insert, the record is written once', async () => {
    ctx(null); parcelTool('active'); meter({ already: true }); computedOpen();
    expect((await call()).status).toBe(200);
    expect(inserts()).toHaveLength(0);
    expect(vi.mocked(writeLotRecord)).toHaveBeenCalledTimes(1);
  });
  it('unmetered (the transitional lead_gen arm): the record is written once, no meter call', async () => {
    ctx('active'); parcelTool(null); computedOpen();
    expect((await call()).status).toBe(200);
    expect(meterCalls()).toBe(0);
    expect(vi.mocked(writeLotRecord)).toHaveBeenCalledTimes(1);
  });
  it('over the limit: 403, nothing stored, the log says skipped', async () => {
    ctx(null); parcelTool('active'); meter({ used: 3 }); computedOpen();
    expect((await call()).status).toBe(403);
    expect(vi.mocked(writeLotRecord)).not.toHaveBeenCalled();
    expect(logRecord()).toBe('skipped');
  });
  it('not entitled at the meter: 403, nothing stored', async () => {
    ctx(null); parcelTool('active'); meter({ status: null }); computedOpen();
    expect((await call()).status).toBe(403);
    expect(vi.mocked(writeLotRecord)).not.toHaveBeenCalled();
  });
  it('not evaluated (no evaluated option): served, not counted, nothing stored', async () => {
    ctx(null); parcelTool('active'); vi.mocked(assembleConsumerPayload).mockImplementation(realAssemble); computedOpen();
    expect((await call()).status).toBe(200);
    expect(vi.mocked(writeLotRecord)).not.toHaveBeenCalled();
  });
  it('semi pending (an unsure lot, unanswered): nothing computed, nothing stored', async () => {
    ctx(null); parcelTool('active'); vi.mocked(readLotForm).mockResolvedValueOnce({ detected: 'semi_half', basis: 'o4_two_parcel_abut', unsure: true }); computedOpen();
    expect((await call()).status).toBe(200);
    expect(producers.computed).not.toHaveBeenCalled();
    expect(vi.mocked(writeLotRecord)).not.toHaveBeenCalled();
  });
  it('a stored page: counted as today, nothing written (no pending record), log record none', async () => {
    ctx(null); parcelTool('active');
    expect((await call()).status).toBe(200);
    expect(inserts()).toHaveLength(1);
    expect(vi.mocked(writeLotRecord)).not.toHaveBeenCalled();
    expect(logRecord()).toBe('none');
  });
  it('a failed store after a good compute: the page is still served and counted', async () => {
    ctx(null); parcelTool('active'); computedOpen(); vi.mocked(writeLotRecord).mockResolvedValueOnce('failed');
    const r = await call();
    expect(r.status).toBe(200);
    expect(r.body.data?.page).not.toBeNull();
    expect(inserts()).toHaveLength(1);
    expect(logRecord()).toBe('failed');
  });
});

describe('task-481 A1 L1: the lookup log carries the handler stamps (RR-0667 item 1; RR-0668 Q1)', () => {
  beforeEach(() => { ctx(null); parcelTool('active'); });
  const lookupLog = (): Record<string, unknown> | undefined =>
    logInfo.mock.calls.find((c) => c[1] === 'consumer parcel lookup')?.[2] as Record<string, unknown> | undefined;
  it('L1-a the lookup log carries pre_ms, a whole number of ms, never below 0', async () => {
    expect((await call()).status).toBe(200);
    const pre = lookupLog()?.pre_ms;
    expect(typeof pre).toBe('number');
    expect(Number.isInteger(pre)).toBe(true);
    expect(pre as number).toBeGreaterThanOrEqual(0);
  });
  it('L1-b the lookup log carries started_at as an ISO time, at or before the line is written', async () => {
    const before = Date.now();
    await call();
    const after = Date.now();
    const started = lookupLog()?.started_at;
    expect(typeof started).toBe('string');
    expect(new Date(started as string).toISOString()).toBe(started);
    const at = Date.parse(started as string);
    expect(at).toBeGreaterThanOrEqual(before);
    expect(at).toBeLessThanOrEqual(after);
  });
  it('L1-c the line still carries no q, address or email (Spec 100 §2.8)', async () => {
    await call(`q=${encodeURIComponent(RAW_Q)}`);
    await call('parcelId=P-45');
    const text = JSON.stringify(logInfo.mock.calls).toLowerCase();
    expect(text).not.toContain(RAW_Q);
    expect(text).not.toContain('5 elm st');
    expect(text).not.toMatch(/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/);
  });
});

describe('task-501 A1/A2 L1: the lookup log carries the phone send time and the compute phases (RR-0685 Q2; RR-0696 item 12; RR-0749)', () => {
  beforeEach(() => { ctx(null); parcelTool('active'); });
  const lookupLog = (): Record<string, unknown> | undefined =>
    logInfo.mock.calls.find((c) => c[1] === 'consumer parcel lookup')?.[2] as Record<string, unknown> | undefined;
  /** The request stub with one header set (every other header reads null, as req() does). */
  const callWith = async (sent: string | null, qs = 'parcelId=P-45'): Promise<number> => {
    const r = { url: `https://x.test/api/parcels/lookup?${qs}`, nextUrl: { pathname: '/api/parcels/lookup' }, headers: { get: (k: string) => (k.toLowerCase() === 'x-client-sent-at' ? sent : null) } } as unknown as NextRequest;
    return (await GET(r)).status;
  };
  it('L1-d an ISO header logs client_sent_at in the one ISO form', async () => {
    expect(await callWith('2026-12-04T14:00:00.250Z')).toBe(200);
    expect(lookupLog()?.client_sent_at).toBe('2026-12-04T14:00:00.250Z');
    logInfo.mockClear();
    await callWith('2026-12-04T14:00:00Z');
    expect(lookupLog()?.client_sent_at).toBe('2026-12-04T14:00:00.000Z');
  });
  it('L1-e no header (an older phone build) logs client_sent_at null', async () => {
    expect(await callWith(null)).toBe(200);
    const log = lookupLog();
    expect(log).toHaveProperty('client_sent_at');
    expect(log?.client_sent_at).toBeNull();
  });
  it('L1-f a malformed header and an over-long header log null', async () => {
    await callWith('yesterday at noon');
    expect(lookupLog()?.client_sent_at).toBeNull();
    logInfo.mockClear();
    await callWith(`2026-12-04T14:00:00.000Z${'9'.repeat(4096)}`);
    expect(lookupLog()?.client_sent_at).toBeNull();
    expect(JSON.stringify(logInfo.mock.calls)).not.toContain('9'.repeat(64));
  });
  it('L1-g a header holding an email or the raw q logs null, and its text is absent from the log (the L1-c pattern)', async () => {
    await callWith('someone@example.com');
    await callWith(RAW_Q, `q=${encodeURIComponent(RAW_Q)}`);
    const text = JSON.stringify(logInfo.mock.calls).toLowerCase();
    expect(text).not.toContain(RAW_Q);
    expect(text).not.toMatch(/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/);
    for (const c of logInfo.mock.calls.filter((x) => x[1] === 'consumer parcel lookup')) expect((c[2] as Record<string, unknown>).client_sent_at).toBeNull();
  });
  it('L1-h tArrive stays the first statement of the handler and the header is read after it (481 F20)', () => {
    const src = fs.readFileSync(path.resolve(__dirname, '..', 'app/api/parcels/lookup/route.ts'), 'utf8');
    const body = src.slice(src.indexOf('export const GET'));
    expect(body).toMatch(/^export const GET = withApiEnvelope\(async function GET\(request: NextRequest\) \{\s*(\/\/[^\n]*\n\s*)*const tArrive = Date\.now\(\);/);
    expect(body.indexOf("'x-client-sent-at'")).toBeGreaterThan(body.indexOf('const tArrive = Date.now();'));
  });
  it('L1-i the log carries compute_phases from the flow (a computed open), null on a stored page, and never in the body', async () => {
    const phases = { read_ms: 3, config_ms: 40, lookups_ms: 5, batch_sql_ms: 7, core_ms: 1900, child_ms: null, project_ms: 12 };
    producers.stored.mockResolvedValue(null);
    producers.computed.mockResolvedValue(GOLDEN.response_fixture);
    vi.mocked(readOrComputeLot).mockResolvedValueOnce({ response: GOLDEN.response_fixture, source: 'computed', computeMs: 1967, pending: null, phases });
    const res = await GET(req('parcelId=P-45'));
    expect(res.status).toBe(200);
    expect(lookupLog()?.compute_phases).toEqual(phases);
    expect(JSON.stringify(await res.json())).not.toContain('core_ms');
    logInfo.mockClear();
    producers.stored.mockResolvedValue(GOLDEN.response_fixture);
    await call();
    const log = lookupLog();
    expect(log).toHaveProperty('compute_phases');
    expect(log?.compute_phases).toBeNull();
  });
});

// task-574 (MF-161, ADOPT.LOTSET; RR-1346 answers 6 and 7): the lot's corner and lane ride inside the fast read's checked view, as read (null = no stamp).
describe('task-574 the fast read carries the lot facts', () => {
  beforeEach(() => { ctx(null); parcelTool('active'); });
  it.each<[boolean | null, boolean | null]>([[true, false], [false, true], [null, null], [true, true], [false, false]])(
    'T3 fast=1 sends whatWeChecked.lot as read: corner %s, lane %s', async (corner, lane) => {
      producers.stored.mockResolvedValue(null);
      vi.mocked(readWhatWeChecked).mockResolvedValue({ ...CHECKED_READ, lot: { corner, lane } } as never);
      const r = await call('parcelId=P-45&fast=1');
      expect((r.body.data?.whatWeChecked as { lot?: unknown } | null)?.lot).toEqual({ corner, lane });
    });
  it('T4 a stray key inside whatWeChecked.lot is refused (strict) and the view is null with its problem', async () => {
    producers.stored.mockResolvedValue(null);
    vi.mocked(readWhatWeChecked).mockResolvedValue({ ...CHECKED_READ, lot: { corner: true, lane: false } } as never);
    expect((await call('parcelId=P-45&fast=1')).body.data?.whatWeChecked).not.toBeNull();
    vi.mocked(readWhatWeChecked).mockResolvedValue({ ...CHECKED_READ, lot: { corner: true, lane: false, depth: 3 } } as never);
    const r = await call('parcelId=P-45&fast=1');
    expect(r.status).toBe(200);
    expect(r.body.data?.whatWeChecked).toBeNull();
  });
  it('T33 guard: a refused or not_produced open carries no whatWeChecked.lot and no page.scenes', async () => {
    vi.mocked(readWhatWeChecked).mockResolvedValue({ ...CHECKED_READ, lot: { corner: true, lane: true } } as never);
    meter({ used: 3, already: false });
    const refused = await call('parcelId=P-45&fast=1');
    expect(refused.status).toBe(403);
    expect(JSON.stringify(refused.body)).not.toMatch(/"lot"|"scenes"/);
    const q = await call(`q=${encodeURIComponent(RAW_Q)}`);
    expect(q.body.data?.whatWeChecked ?? null).toBeNull();
    expect(JSON.stringify(q.body)).not.toMatch(/"scenes"/);
  });
});
