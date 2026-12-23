/** @jest-environment node */
// Jest tests — useParcelLookup / useParcelSearch (Spec 100 §4 + §6).
// SPEC LINK: docs/specs/03-mobile/100_mobile_parcel_cost_tool.md §6
//
// Exercises the exported pure helpers (fetchParcelLookup, shouldRetryParcelLookup) without a
// React renderer (the useLeadDetail precedent). Includes the CROSS-CONTRACT LOCK: a server-emitted
// parcelId taken from a SEARCH response is piped into the LOOKUP path — both validated against the
// same ConsumerParcelLookupResultSchema (the Spec 91 seam class).

jest.mock('@/lib/apiClient', () => ({
  fetchWithAuth: jest.fn(),
}));
jest.mock('@/store/authStore', () => ({
  useAuthStore: Object.assign(jest.fn(() => 'tok-1'), {
    getState: () => ({ accessToken: 'tok-1' }),
    setState: jest.fn(),
  }),
}));
jest.mock('@sentry/react-native', () => ({ captureException: jest.fn() }));
// task-480 commit 3: storeAnsweredLookup writes the remembered answer (semiAnswersStore persists to MMKV; mocked here).
jest.mock('react-native-mmkv', () => ({ createMMKV: () => ({ getString: jest.fn(() => null), set: jest.fn(), remove: jest.fn() }) }));

import { fetchWithAuth } from '@/lib/apiClient';
import { ApiError, AccountDeletedError, RateLimitError } from '@/lib/errors';
import { ConsumerParcelLookupResultSchema } from '@/lib/schemas';
import { QueryClient } from '@tanstack/react-query';
import { useSemiAnswersStore } from '@/store/semiAnswersStore';
import { SEMI_CONTINUE_WAIT_MS } from '@/lib/semiQuestion';
import {
  answeredParcelLookup,
  buildAnswerParcelLookupOptions,
  storeAnsweredLookup,
  fetchParcelLookup,
  parcelLookupParams,
  REPORT_GIVE_UP_MS,
  shouldRetryParcelLookup,
  shouldRetryParcelSearch,
  ParcelLookupSchemaError,
  storyDoneOf,
  storyLatchOf,
  reportClock,
  dropExpiredImages,
  dropExpiredConcepts,
} from '@/hooks/useParcelLookup';
import { CLOSE_AT, marks } from '@/lib/buildFrame';

const mockFetch = fetchWithAuth as jest.MockedFunction<typeof fetchWithAuth>;
// Dated 2026-12-04 (task-501 Part A, PLAN-501-v3 section 4; RR-0685 Q2, MD:3533 "Q2 y"; RR-0749, MD:3887): fetchParcelLookup now passes a second argument,
// the x-client-sent-at request header (the phone's send time, an ISO string built on every call), so each exact-argument pin of the lookup fetch below is
// re-pinned with SENT (expect.objectContaining on that header). Prior pins: the URL alone, e.g. toHaveBeenLastCalledWith('/api/parcels/lookup?q=26%20Hurlingham').
const ISO_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/;
/** task-501 A2: the second argument of every lookup fetch: the phone's send time header, an ISO time. */
const SENT = expect.objectContaining({ headers: expect.objectContaining({ 'x-client-sent-at': expect.stringMatching(ISO_RE) }) });

// A server-shaped whitelist payload (mirrors src/app/api/parcels/lookup/types.ts).
const parcelPayload = {
  costMenu: {
    menu: {
      _schema_version: 3,
      kitchen: { total: 1000, per_sqm: 100, area: 10, area_confidence: 'high', norm_basis: 'n/a', trades: null, products: null },
      garden_suite: { total: 5000, per_sqm: 100, area: 50, area_confidence: 'high', norm_basis: 'n/a', trades: null, products: null, fits: false },
    },
    scalars: { cost_fb_total: 900000, cost_kitchen_per_sqm: 100 },
  },
  areas: { lot_size_sqm: 400, opt_aor_gfa_sqm: null, max_buildable_gfa_sqm: 500, max_build_fsi: 1.25 },
  neighbourhood: {
    summary: { headline: 'Mostly detached', basis: 'comp' },
    compStats: { compCount: 12, compDominantBuild: 'detached', compBuildRatioP50: 0.8, compFsiP50: 0.85, neighbourhoodId: 42, neighbourhoodCostPremium: 1.1 },
    coaProjects: [{
      applicationNumber: 'A123', address: '10 Elm', status: 'Deferred', decision: null,
      decisionDate: null, hearingDate: '2026-05-01', description: 'Rear addition', projectType: 'Addition',
      modeledGfaSqm: 150, estimatedCost: 300000,
    }],
    comparableBuilds: [{
      address: '5 Elm', lot_sqm: 410, frontage_m: 12, distance_m: 60, work_type: 'new_build',
      permit_gfa_sqm: 380, permit_fsi: 0.95, storeys: 2, coa_decision: 'Approved', build_ratio: 0.9, structure_family: 'detached',
    }],
  },
};

const hitResponse = {
  match: { parcelId: 'PIN-777', matchType: 'exact', address: '26 Hurlingham Cres' },
  candidates: [],
  warnings: [],
  parcel: parcelPayload,
};

const searchCandidatesResponse = {
  match: null,
  candidates: [
    { parcelId: 'PIN-777', address: '26 Hurlingham Cres' },
    { parcelId: 'PIN-778', address: '26 Hurlingham Cres (rear)' },
  ],
  warnings: [],
  parcel: null,
};

describe('fetchParcelLookup — Zod boundary', () => {
  beforeEach(() => mockFetch.mockReset());

  it('parses a well-formed hit response and unwraps raw.data', async () => {
    mockFetch.mockResolvedValueOnce({ data: hitResponse });
    const res = await fetchParcelLookup({ parcelId: 'PIN-777' });
    expect(res.match?.parcelId).toBe('PIN-777');
    expect(res.parcel?.neighbourhood.comparableBuilds?.[0]?.permit_fsi).toBe(0.95);
  });

  it('a miss (200 + match:null, parcel:null) is a valid parsed result, not an error', async () => {
    mockFetch.mockResolvedValueOnce({ data: { match: null, candidates: [], warnings: [], parcel: null } });
    const res = await fetchParcelLookup({ q: 'nowhere ave' });
    expect(res.match).toBeNull();
    expect(res.parcel).toBeNull();
  });

  it('throws ParcelLookupSchemaError on a drifted server shape', async () => {
    mockFetch.mockResolvedValueOnce({ data: { match: 'not-an-object' } });
    await expect(fetchParcelLookup({ parcelId: 'X' })).rejects.toBeInstanceOf(ParcelLookupSchemaError);
  });

  it('builds the q vs parcelId query string correctly', async () => {
    mockFetch.mockResolvedValue({ data: hitResponse });
    await fetchParcelLookup({ q: '26 Hurlingham' });
    expect(mockFetch).toHaveBeenLastCalledWith('/api/parcels/lookup?q=26%20Hurlingham', SENT);
    await fetchParcelLookup({ parcelId: 'PIN-777' });
    expect(mockFetch).toHaveBeenLastCalledWith('/api/parcels/lookup?parcelId=PIN-777', SENT);
  });

  it('SRCH.SEMI (task-319): the optional semi flag is appended to the parcelId form only', async () => {
    mockFetch.mockResolvedValue({ data: hitResponse });
    await fetchParcelLookup({ parcelId: 'PIN-777', semi: 'answered' });
    expect(mockFetch).toHaveBeenLastCalledWith('/api/parcels/lookup?parcelId=PIN-777&semi=answered', SENT);
  });

  // task-480 commit 2 (item 14; RR-0532 W6 B): the fast read may carry the semi answer, so the semi page's tap plays the check lines before the report.
  it('task-480: the fast flag and the semi flag go together on the parcelId form (semi first, then fast)', async () => {
    mockFetch.mockResolvedValue({ data: hitResponse });
    await fetchParcelLookup({ parcelId: 'PIN-777', semi: 'answered', fast: '1' });
    expect(mockFetch).toHaveBeenLastCalledWith('/api/parcels/lookup?parcelId=PIN-777&semi=answered&fast=1', SENT);
  });

  // task-267 LOAD.2 (PLAN-267-v2 step 4): the fast read is the parcelId form with fast=1; its checked view parses (href null) and an older server's
  // answer with no whatWeChecked parses to undefined (no lines, never drift).
  it('task-267: the fast flag is appended to the parcelId form; whatWeChecked parses, null and absent too; a malformed one is drift', async () => {
    const checked = { summary: 's', groups: [{ key: 'lot', lines: [{ key: 'area', text: 'Lot: 1', verb: 'v', delay_ms: 0, done_ms: 10 }] }], skip: { text: 'Skip', after_ms: 0 }, ready: { text: 'r', at_ms: 20 }, open: { text: 'View report' }, min_ms: 30, paced: true, href: null };
    mockFetch.mockResolvedValue({ data: { ...hitResponse, page: null, whatWeChecked: checked } });
    const r = await fetchParcelLookup({ parcelId: 'PIN-777', fast: '1' });
    expect(mockFetch).toHaveBeenLastCalledWith('/api/parcels/lookup?parcelId=PIN-777&fast=1', SENT);
    expect(r.whatWeChecked).toEqual(checked);
    mockFetch.mockResolvedValue({ data: { ...hitResponse, whatWeChecked: null } });
    expect((await fetchParcelLookup({ parcelId: 'PIN-777' })).whatWeChecked).toBeNull();
    mockFetch.mockResolvedValue({ data: hitResponse });
    expect((await fetchParcelLookup({ parcelId: 'PIN-777' })).whatWeChecked).toBeUndefined();
    mockFetch.mockResolvedValue({ data: { ...hitResponse, whatWeChecked: { ...checked, groups: 'x' } } });
    await expect(fetchParcelLookup({ parcelId: 'PIN-777' })).rejects.toBeInstanceOf(ParcelLookupSchemaError);
  });
  it('task-267 O7 (a): the report give-up is the registered 60 000 the semi wait reads (one value, no typed number)', () => {
    expect(REPORT_GIVE_UP_MS).toBe(SEMI_CONTINUE_WAIT_MS);
    expect(REPORT_GIVE_UP_MS).toBe(60000);
  });

  // SRCH.METER-2 (task-360, RR-0278; SE-1, SE-2): the report screen's own query forwards the route param, so an answered lot refetches WITH the flag (the server
  // holds an unsure lot's page without it). Only the exact sentinel counts as answered; a stray param, an empty one or none sends nothing (a stray param asks, never skips).
  it('parcelLookupParams sends semi=answered only when the route param is exactly "answered"', () => {
    expect(parcelLookupParams('PIN-777', 'answered')).toEqual({ parcelId: 'PIN-777', semi: 'answered' });
    for (const stray of [undefined, '', 'Answered', 'yes', 'answered ', 'true']) {
      expect(parcelLookupParams('PIN-777', stray)).toEqual({ parcelId: 'PIN-777' });
    }
  });
});

// MF-48 Stage B · T-B4 (Spec 100 §3.2 dated note 2026-11-12): the boundary takes the report page view the server built (MF-57 pageViewOf), page null
// and no page key (an older server); a malformed page is schema drift (ParcelLookupSchemaError, never retried), so the binding never sees it.
describe('MF-48 Stage B the page key at the Zod boundary', () => {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const fsx = require('node:fs') as typeof import('node:fs');
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const px = require('node:path') as typeof import('node:path');
  const VIEW = JSON.parse(fsx.readFileSync(px.join(__dirname, '..', '..', 'src/tests/fixtures/report-page/props/page_v21.mobile.json'), 'utf8')).view;
  it('a page view, page null and no page key all parse; the view keeps its sections and parts', async () => {
    mockFetch.mockResolvedValueOnce({ data: { ...hitResponse, page: VIEW } });
    const r = await fetchParcelLookup({ parcelId: 'X' });
    expect(r.page?.sections.map((s) => s.id)).toEqual(VIEW.sections.map((s: { id: string }) => s.id));
    expect(r.page?.sections[0]?.parts[0]).toEqual({ role: VIEW.sections[0].parts[0].role, brief: VIEW.sections[0].parts[0].brief, kind: VIEW.sections[0].parts[0].kind, text: VIEW.sections[0].parts[0].text });
    mockFetch.mockResolvedValueOnce({ data: { ...hitResponse, page: null } });
    expect((await fetchParcelLookup({ parcelId: 'X' })).page).toBeNull();
    mockFetch.mockResolvedValueOnce({ data: hitResponse });
    expect((await fetchParcelLookup({ parcelId: 'X' })).page).toBeUndefined();
  });
  it('RED (planted): a part without text, an unknown part kind and sections that are not a list are schema drift', async () => {
    const bad = [
      { ...VIEW, sections: [{ ...VIEW.sections[0], parts: [{ role: 'title', brief: 'A1', kind: 'value' }] }] },
      { ...VIEW, sections: [{ ...VIEW.sections[0], parts: [{ ...VIEW.sections[0].parts[0], kind: 'raw' }] }] },
      { ...VIEW, sections: {} },
    ];
    for (const page of bad) {
      mockFetch.mockResolvedValueOnce({ data: { ...hitResponse, page } });
      await expect(fetchParcelLookup({ parcelId: 'X' })).rejects.toBeInstanceOf(ParcelLookupSchemaError);
    }
  });
});

describe('CROSS-CONTRACT LOCK — search-emitted parcelId pipes into lookup (Spec 91 seam)', () => {
  beforeEach(() => mockFetch.mockReset());

  it('a parcelId from the SEARCH response resolves through the LOOKUP path, same schema', async () => {
    // 1. Server SEARCH response validates against the shared schema.
    mockFetch.mockResolvedValueOnce({ data: searchCandidatesResponse });
    const search = await fetchParcelLookup({ q: '26 Hurlingham' });
    expect(ConsumerParcelLookupResultSchema.safeParse(searchCandidatesResponse).success).toBe(true);
    const emittedId = search.candidates[0]!.parcelId; // the exact id the UI clicks through with

    // 2. That server-emitted id drives the LOOKUP path — no id transformation between the two.
    mockFetch.mockResolvedValueOnce({ data: { ...hitResponse, match: { ...hitResponse.match, parcelId: emittedId } } });
    const detail = await fetchParcelLookup({ parcelId: emittedId });
    expect(mockFetch).toHaveBeenLastCalledWith(`/api/parcels/lookup?parcelId=${encodeURIComponent(emittedId)}`, SENT);
    expect(detail.match?.parcelId).toBe(emittedId);
    expect(detail.parcel).not.toBeNull();
  });
});

describe('shouldRetryParcelLookup — deterministic states are not retried', () => {
  it('no retry on 400 / 403 / rate-limit / deleted / schema-drift', () => {
    expect(shouldRetryParcelLookup(0, new ApiError(400, 'bad'))).toBe(false);
    expect(shouldRetryParcelLookup(0, new ApiError(403, 'no sub'))).toBe(false);
    expect(shouldRetryParcelLookup(0, new RateLimitError(30))).toBe(false);
    expect(shouldRetryParcelLookup(0, new AccountDeletedError('2026-01-01', 30))).toBe(false);
    expect(shouldRetryParcelLookup(0, new ParcelLookupSchemaError('drift'))).toBe(false);
  });
  it('retries a transient error up to 3 attempts', () => {
    expect(shouldRetryParcelLookup(0, new ApiError(500, 'boom'))).toBe(true);
    expect(shouldRetryParcelLookup(2, new ApiError(500, 'boom'))).toBe(true);
    expect(shouldRetryParcelLookup(3, new ApiError(500, 'boom'))).toBe(false);
  });
});

// task-457 AC2 (RR-0456 Q5, MORNING-DECISIONS.md:2362 "retry once auto at zero"): the search retries a zero-second rate limit once, on the first failure only.
describe('task-457 AC2: shouldRetryParcelSearch', () => {
  it('retries a zero-second rate limit once and only once; every other error follows shouldRetryParcelLookup', () => {
    expect(shouldRetryParcelSearch(0, new RateLimitError(0))).toBe(true);
    expect(shouldRetryParcelSearch(1, new RateLimitError(0))).toBe(false);
    expect(shouldRetryParcelSearch(0, new RateLimitError(30))).toBe(false);
    expect(shouldRetryParcelSearch(0, new ApiError(500, 'boom'))).toBe(true);
    expect(shouldRetryParcelSearch(3, new ApiError(500, 'boom'))).toBe(false);
  });
  it('the lookup and the entitlement read keep no retry on a zero-second rate limit', () => {
    expect(shouldRetryParcelLookup(0, new RateLimitError(0))).toBe(false);
  });
});

// FIX.SEMI (task-373, grounder D5; Spec 99 section 4 B1 99:219 "Every server fetch MUST go through TanStack Query"): the semi page's Continue lookup is the
// mutation of useAnswerParcelLookup. The two pins below keep what task-361 built: a failed or offline lookup ends in the error state at once (networkMode
// 'always': TanStack's default would pause a mutation offline, so the bounded wait would never start and the page would stay busy), and no retry re-sends it.
describe('FIX.SEMI answeredParcelLookup and the options of useAnswerParcelLookup', () => {
  beforeEach(() => mockFetch.mockReset());

  // task-480 commit 2 (item 14): the tap's lookup is the fast answered read (prior title: "sends the answered lookup (semi=answered) and returns the
  // parsed result"; prior URL parcelId=PIN-777&semi=answered).
  it('sends the fast answered lookup (semi=answered and fast=1) and returns the parsed result', async () => {
    mockFetch.mockResolvedValueOnce({ data: hitResponse });
    const out = await answeredParcelLookup('PIN-777');
    expect(mockFetch.mock.calls).toEqual([['/api/parcels/lookup?parcelId=PIN-777&semi=answered&fast=1', SENT]]);
    expect(out).toEqual(ConsumerParcelLookupResultSchema.parse(hitResponse));
  });

  it('a lookup that never settles rejects once the bounded wait (SEMI_CONTINUE_WAIT_MS) has run, not before', async () => {
    jest.useFakeTimers();
    try {
      mockFetch.mockReturnValueOnce(new Promise(() => undefined));
      let outcome = 'pending';
      void answeredParcelLookup('PIN-777').then(() => { outcome = 'resolved'; }, (e: Error) => { outcome = e.name; });
      await jest.advanceTimersByTimeAsync(SEMI_CONTINUE_WAIT_MS - 1);
      expect(outcome).toBe('pending');
      await jest.advanceTimersByTimeAsync(1);
      expect(outcome).toBe('SemiContinueTimeoutError');
    } finally {
      jest.useRealTimers();
    }
  });

  it('a failed lookup rejects with the failure itself (the page shows its built error state)', async () => {
    mockFetch.mockRejectedValueOnce(new ApiError(500, 'boom'));
    await expect(answeredParcelLookup('PIN-777')).rejects.toBeInstanceOf(ApiError);
  });

  it('a drifted answer is schema drift, never stored', async () => {
    mockFetch.mockResolvedValueOnce({ data: { not: 'a lookup' } });
    await expect(answeredParcelLookup('PIN-777')).rejects.toBeInstanceOf(ParcelLookupSchemaError);
  });

  it('the mutation options: this function, no retry, runs offline (networkMode always)', () => {
    const o = buildAnswerParcelLookupOptions();
    expect(o.mutationFn).toBe(answeredParcelLookup);
    expect(o.retry).toBe(0);
    expect(o.networkMode).toBe('always');
  });
});

// task-480 commit 2 (item 14; PLAN-v2 item 14 "the hook seeds ['parcel-checking', id] and, with a page, ['parcel-lookup', id] (as UPL:159)"): the answered
// read is stored for the report screen: the checking entry always (its lines play there with no second fast read), the report entry only with a page (a
// stored lot opens at once; a held page null is never written over the report entry).
describe('task-480 storeAnsweredLookup', () => {
  beforeEach(() => useSemiAnswersStore.getState().reset());
  const parsed = () => ConsumerParcelLookupResultSchema.parse(hitResponse);
  it('with no page: the checking entry holds the answer and the report entry is not written', () => {
    const qc = new QueryClient();
    const r = { ...parsed(), page: null };
    storeAnsweredLookup(qc, 'PIN-777', r, 'no');
    expect(qc.getQueryData(['parcel-checking', 'PIN-777'])).toBe(r);
    expect(qc.getQueryData(['parcel-lookup', 'PIN-777'])).toBeUndefined();
    // task-480 commit 3 (item 10): the answer is remembered on the phone, keyed by lot (the one writer of semiAnswersStore).
    expect(useSemiAnswersStore.getState().answers['PIN-777']).toBe('no');
  });
  // task-480 (plan round 3 fold 4; Spec 99 §6.3, §8.1; orchestrator decision 2026-12-01 item 2): two commits of one answered read through the real writer
  // leave one entry and notify no subscriber of the store the second time.
  it('two commits of one answered read leave one entry and notify no store subscriber the second time', () => {
    const qc = new QueryClient();
    const r = { ...parsed(), page: null };
    storeAnsweredLookup(qc, 'PIN-777', r, 'yes');
    const before = useSemiAnswersStore.getState().answers;
    const seen = jest.fn();
    const off = useSemiAnswersStore.subscribe(seen);
    storeAnsweredLookup(qc, 'PIN-777', r, 'yes');
    off();
    expect(seen).not.toHaveBeenCalled();
    expect(useSemiAnswersStore.getState().answers).toBe(before);
    expect(useSemiAnswersStore.getState().answers).toEqual({ 'PIN-777': 'yes' });
  });
  it('with a page: both entries hold the answer', () => {
    const qc = new QueryClient();
    const r = { ...parsed(), page: { layout: { details: 'collapsed' }, sections: [] } } as never;
    storeAnsweredLookup(qc, 'PIN-777', r, 'yes');
    expect(qc.getQueryData(['parcel-checking', 'PIN-777'])).toBe(r);
    expect(qc.getQueryData(['parcel-lookup', 'PIN-777'])).toBe(r);
    expect(useSemiAnswersStore.getState().answers['PIN-777']).toBe('yes');
  });
});

// task-501 A2 (PLAN-501-v3 section 3 A2; RR-0685 Q2, MD:3533 "Q2 y", read at :3534 as: the worker card also logs the phone's send time): the lookup fetch
// carries x-client-sent-at, the phone's own clock at the send, built inside fetchParcelLookup on every call (so a query retry sends its own time). The server
// keeps it only in the strict ISO form; it is for same-device ordering and a coarse clock check only, never a wait (the two clocks differ).
describe('task-501 SEND1 the phone send time header', () => {
  beforeEach(() => mockFetch.mockReset());
  it('fetchParcelLookup sends x-client-sent-at as an ISO time on the q and the parcelId forms, built on each call', async () => {
    mockFetch.mockResolvedValue({ data: hitResponse });
    const before = Date.now();
    await fetchParcelLookup({ q: '26 Hurlingham' });
    await fetchParcelLookup({ parcelId: 'PIN-777', fast: '1' });
    const after = Date.now();
    expect(mockFetch).toHaveBeenCalledTimes(2);
    for (const call of mockFetch.mock.calls) {
      const sent = (call[1] as { headers: Record<string, string> } | undefined)?.headers?.['x-client-sent-at'];
      expect(sent).toMatch(ISO_RE);
      expect(new Date(sent as string).toISOString()).toBe(sent);
      expect(Date.parse(sent as string)).toBeGreaterThanOrEqual(before);
      expect(Date.parse(sent as string)).toBeLessThanOrEqual(after);
    }
    expect(mockFetch.mock.calls[0]![1]).not.toBe(mockFetch.mock.calls[1]![1]); // a fresh options object per call, never one shared stamp
  });
});

// task-499 W (MF-114; PLAN-499-v4 section 4 W, section 6 W): the story gate of useReportScreen as two pure rules. storyLatchOf decides once, at the
// settled Reduce Motion read with the fast read settled (an unsettled read decides nothing; a later flip does not change it); storyDoneOf ends the
// story at STORY_MS from the pick mark (a remount resumes on the same mark), or at once on Try again (linesFull), an ending or a failed stage.
describe('task-499 W the story gate', () => {
  // task-572 C5 re-pin (T24; PLAN-572-v2 2.6): the story ends at the closing mark, CLOSE_AT 35,300 (prior pin: S = marks().STORY_MS, 39,790)
  const S = CLOSE_AT;
  it('the latch: null until the Reduce Motion read and the fast read have settled; then plays and not Reduce Motion', () => {
    expect(storyLatchOf({ plays: true, motionSettled: false, reduceMotion: false, fastDone: true })).toBeNull();
    expect(storyLatchOf({ plays: true, motionSettled: true, reduceMotion: false, fastDone: false })).toBeNull();
    expect(storyLatchOf({ plays: true, motionSettled: true, reduceMotion: false, fastDone: true })).toBe(true);
    expect(storyLatchOf({ plays: true, motionSettled: true, reduceMotion: true, fastDone: true })).toBe(false);
    expect(storyLatchOf({ plays: false, motionSettled: true, reduceMotion: false, fastDone: true })).toBe(false);
  });
  it('storyDone: not a story is done; a story is done at CLOSE_AT from the mark, not before; resume reads the same mark', () => {
    const q = { story: true, linesFull: false, ended: false, stageFailed: false };
    expect(storyDoneOf({ ...q, story: false, elapsedMs: 0 })).toBe(true);
    expect(storyDoneOf({ ...q, elapsedMs: S - 1 })).toBe(false);
    expect(storyDoneOf({ ...q, elapsedMs: S })).toBe(true);
  });
  // task-572 C5 re-pin: the hook reads CLOSE_AT (the hold's end, 35,300 ms); marks().STORY_MS keeps 39,790 as a retained export (prior: storyDone
  // false at 39,789 and true at 39,790)
  it('task-563 (P5) and task-572: the hook reads the closing mark (35,300 ms, the hold\'s end); marks().STORY_MS stays 39,790', () => {
    const q = { story: true, linesFull: false, ended: false, stageFailed: false };
    expect(marks().STORY_MS).toBe(39790);
    expect(CLOSE_AT).toBe(marks().HOLD_AT + marks().HOLD_MS);
    expect(storyDoneOf({ ...q, elapsedMs: 35299 })).toBe(false);
    expect(storyDoneOf({ ...q, elapsedMs: 35300 })).toBe(true);
  });
  it('storyDone at once on Try again, an ending or a failed stage (stageFailed resets on Try again: the hook sets it false with linesFull true)', () => {
    const q = { story: true, linesFull: false, ended: false, stageFailed: false, elapsedMs: 1000 };
    expect(storyDoneOf({ ...q, linesFull: true })).toBe(true);
    expect(storyDoneOf({ ...q, ended: true })).toBe(true);
    expect(storyDoneOf({ ...q, stageFailed: true })).toBe(true);
  });
  // task-572 C6 (T24 Skip half; PLAN-572-v2 2.6): Skip ends the story at once
  it('T24 storyDone at once on Skip (skipped), whatever the time; absent skipped reads as not skipped', () => {
    const q = { story: true, linesFull: false, ended: false, stageFailed: false, elapsedMs: 1000 };
    expect(storyDoneOf({ ...q, skipped: true })).toBe(true);
    expect(storyDoneOf({ ...q, skipped: false })).toBe(false);
    expect(storyDoneOf(q)).toBe(false);
  });
  // task-572 C6 (T40; D8): Skip is kept per lot outside the component, so reopening the lot on the same mark starts skipped; end(id) and reset() clear it
  it('T40 reportClock.skip(id) is read by skipped(id) for that lot only; end(id) and reset() clear it', () => {
    reportClock.reset();
    expect(reportClock.skipped('a')).toBe(false);
    reportClock.skip('a');
    expect([reportClock.skipped('a'), reportClock.skipped('b')]).toEqual([true, false]);
    reportClock.end('a');
    expect(reportClock.skipped('a')).toBe(false);
    reportClock.skip('a');
    reportClock.skip('b');
    reportClock.reset();
    expect([reportClock.skipped('a'), reportClock.skipped('b')]).toEqual([false, false]);
  });
});

// task-485 (MF-130; plan section 3 "Expiry"): the route hook hands the host a page without expired pictures; the host holds no clock.
describe('task-485 dropExpiredImages (the route hook drops an expired picture)', () => {
  const img = (expires_at?: string) => ({ asset_id: 'a', alt: 'x', caption: 'c', src: 'https://s.test/a.png', ...(expires_at === undefined ? {} : { expires_at }) });
  it('drops an image whose link has expired, keeps a live one and one with no expiry; a page with no images is returned as is', () => {
    const now = Date.parse('2026-12-10T12:00:00.000Z');
    const page = { target: 't', layout: { details: 'collapsed' }, sections: [], images: { o1: img('2026-12-10T11:59:59.000Z'), o2: img('2026-12-10T12:10:00.000Z'), o3: img() } };
    expect(Object.keys(dropExpiredImages(page, now)?.images ?? {})).toEqual(['o2', 'o3']);
    const bare = { target: 't', layout: { details: 'collapsed' }, sections: [] };
    expect(dropExpiredImages(bare, now)).toBe(bare);
    expect(dropExpiredImages(null, now)).toBeNull();
  });
});

// task-525 (MF-135; plan section 7 (10), C4 (d)): an expired concept link drops the option's whole concepts entry (the binding then draws no gallery and the
// server's counts never describe a slide that is gone); an expired blueprint link drops only that concept's blueprints (its See blueprint goes).
describe('task-525 dropExpiredConcepts (the route hook drops an expired concept)', () => {
  const now = Date.parse('2026-12-11T12:00:00.000Z');
  const PAST = '2026-12-11T11:59:59.000Z';
  const LATER = '2026-12-11T12:10:00.000Z';
  const pic = (id: string, expires_at: string) => ({ asset_id: id, alt: id, src: `https://s.test/${id}.webp`, expires_at });
  const concept = (id: string, at: string, bps: string[] = []) => ({ ...pic(id, at), blueprints: bps.map((b, i) => pic(`${id}-b${i}`, b)) });
  const page = (concepts: Record<string, ReturnType<typeof concept>[]>) => ({ target: 't', layout: { details: 'collapsed' }, sections: [], concepts });
  it('an expired concept removes the option entry and the page still serves; the other option keeps its gallery', () => {
    const p = page({ o1: [concept('a', LATER), concept('b', PAST)], o2: [concept('c', LATER)] });
    const out = dropExpiredConcepts(p, now);
    expect(Object.keys(out?.concepts ?? {})).toEqual(['o2']);
    expect(out?.sections).toBe(p.sections);
  });
  it('an expired blueprint link drops only that concept blueprints; nothing expired returns the same object', () => {
    const p = page({ o1: [concept('a', LATER, [LATER, PAST]), concept('b', LATER, [LATER])] });
    const out = dropExpiredConcepts(p, now);
    expect(out?.concepts?.o1?.map((c) => c.blueprints.length)).toEqual([0, 1]);
    const fine = page({ o1: [concept('a', LATER, [LATER])] });
    expect(dropExpiredConcepts(fine, now)).toBe(fine);
    expect(dropExpiredConcepts(null, now)).toBeNull();
  });
});

// task-525 (MF-135 C7, dated 2026-12-11; plan C7 (b)): the From the side pictures ride the lookup like the main pictures: the page key parses them leniently
// (phone frame only; a bad entry is dropped, the lookup kept), and an expired one is dropped by the same compare (dropExpiredImages over the sides key).
describe('task-525 C7 the From the side pictures at the boundary and on expiry', () => {
  const now = Date.parse('2026-12-11T12:00:00.000Z');
  const pic = (id: string, expires_at: string) => ({ asset_id: id, alt: id, caption: 'c', src: `https://s.test/${id}.webp`, expires_at });
  it('an expired side picture is dropped and the others kept; nothing expired returns the same object', () => {
    const page = { target: 't', layout: { details: 'collapsed' }, sections: [], sides: { o1: pic('a', '2026-12-11T11:59:59.000Z'), o2: pic('b', '2026-12-11T12:10:00.000Z') } };
    expect(Object.keys((dropExpiredImages(page, now, 'sides') as typeof page).sides)).toEqual(['o2']);
    const fine = { ...page, sides: { o2: page.sides.o2 } };
    expect(dropExpiredImages(fine, now, 'sides')).toBe(fine);
  });
  it('the page key keeps a phone side picture and drops a desktop-only entry', () => {
    const view = { target: 'mobile', layout: { details: 'collapsed' }, sections: [], sides: { o1: pic('a', '2026-12-11T12:10:00.000Z'), o2: { caption: 'c', desktop: {} } } };
    const r = ConsumerParcelLookupResultSchema.safeParse({ ...ConsumerParcelLookupResultSchema.parse(hitResponse), page: view });
    expect(r.success).toBe(true);
    expect(Object.keys(((r as { data: { page: { sides?: Record<string, unknown> } } }).data.page.sides) ?? {})).toEqual(['o1']);
  });
});

// task-525 (MF-135 C7, the label commit, dated 2026-12-11): the page key keeps a side picture's label places (strings); an entry whose labels are not strings is dropped.
describe('task-525 C7 the side labels at the boundary', () => {
  it('labels survive the parse; a bad label entry drops that side picture only', () => {
    const pic = (id: string) => ({ asset_id: id, alt: id, caption: 'c', src: `https://s.test/${id}.webp`, expires_at: '2026-12-11T12:10:00.000Z' });
    const labels = { storeys: { across: '18.2%', down: '29.4%', anchor: 'left middle' }, height: { across: '84.5%', down: '40.7%', anchor: 'centre', from_across: '27.2%', from_down: '47.5%', to_across: '71.5%', to_down: '40.7%' } };
    const view = { target: 'mobile', layout: { details: 'collapsed' }, sections: [], sides: { o1: { ...pic('a'), labels }, o2: { ...pic('b'), labels: { storeys: { across: 18 } } } } };
    const r = ConsumerParcelLookupResultSchema.parse({ ...ConsumerParcelLookupResultSchema.parse(hitResponse), page: view });
    const sides = (r as unknown as { page: { sides: Record<string, { labels?: unknown }> } }).page.sides;
    expect(Object.keys(sides)).toEqual(['o1']);
    expect(sides.o1?.labels).toEqual(labels);
  });
});

// task-126 (C1, plan section 5 P1 and P2; dated 2026-12-22): a page the fast read finds, and a page the semi page stores, is written under the report key
// with dataUpdatedAt 0 (stale), so the report read always follows and fills the pictures the fast read skips. The checking entry is written as before.
describe('task-126 the found page is stored stale', () => {
  const PAGE_VIEW = { target: 'mobile', layout: { details: 'collapsed' }, sections: [] };
  it('P1 a fast read that returns a page writes the report entry with dataUpdatedAt 0', async () => {
    const qc = new QueryClient();
    let opts: { queryFn: () => Promise<unknown> } | undefined;
    jest.isolateModules(() => {
      jest.doMock('@tanstack/react-query', () => ({ ...jest.requireActual('@tanstack/react-query'), useQueryClient: () => qc, useQuery: (o: typeof opts) => { opts = o; return {}; } }));
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      (require('@/hooks/useParcelLookup') as typeof import('@/hooks/useParcelLookup')).useParcelChecking('PIN-777', true);
    });
    mockFetch.mockResolvedValueOnce({ data: { ...hitResponse, page: PAGE_VIEW } });
    // the hook body above ran with the mocked useQuery, which captured the options it was given
    await opts!.queryFn();
    expect(qc.getQueryData(['parcel-lookup', 'PIN-777'])).toBeDefined();
    expect(qc.getQueryState(['parcel-lookup', 'PIN-777'])?.dataUpdatedAt).toBe(0);
  });
  it('P2 storeAnsweredLookup with a page: the report entry has dataUpdatedAt 0; the checking entry is written as before', () => {
    useSemiAnswersStore.getState().reset();
    const qc = new QueryClient();
    const r = { ...ConsumerParcelLookupResultSchema.parse(hitResponse), page: PAGE_VIEW } as never;
    storeAnsweredLookup(qc, 'PIN-777', r, 'yes');
    expect(qc.getQueryState(['parcel-lookup', 'PIN-777'])?.dataUpdatedAt).toBe(0);
    expect(qc.getQueryData(['parcel-checking', 'PIN-777'])).toBe(r);
    expect(qc.getQueryState(['parcel-checking', 'PIN-777'])?.dataUpdatedAt).toBeGreaterThan(0);
    useSemiAnswersStore.getState().reset();
  });
});
