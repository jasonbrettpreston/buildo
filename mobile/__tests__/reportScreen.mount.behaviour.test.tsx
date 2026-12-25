// SPEC LINK: docs/specs/03-mobile/100_mobile_parcel_cost_tool.md §3.2 and §4 (dated notes 2026-11-12, MF-48 Stage B / MF-74),
//            docs/specs/02-web-admin/126_maxbld_surface_standard.md §11a.7 dated note 2026-11-12 (Stage B), §0b item 11 (navigation is a route),
//            docs/specs/03-mobile/99_mobile_state_architecture.md §6.5 (loading is a gate state, not data),
//            docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-36, FE-38 (legacy values neither sent nor shown).
//
// MF-48 Stage B · T-B1 and T-B2 (operator 2026-11-12 "Ball y"; plan ~/Buildo-scratch/mcfrontend/MF-48/plan-stageB.md §3). The REAL lot route
// mobile/app/(app)/parcel-tool/[parcelId].tsx with a mocked lookup hook and expo-router:
//   T-B1 the route renders the REPORT host: a served page shows the page (the committed v21 mobile golden view); a settled lookup with page null,
//        a miss or a dangling id shows the approved miss text; pending with nothing cached shows loading; an error with nothing cached shows the
//        error text and Retry, whose press refetches once; an error WITH a cached page (offline, the persisted cache) still shows the page.
//        Carried over from the retired W-0 / EI-D1 lock (parcelDetailW0Hide.behaviour.test.tsx, retired with the old screen, MF-74 Q2 i): no
//        legacy size or cost label or value renders in any state, even when a server still sent a legacy menu and legacy headlines.
//   T-B2 Back: with history it goes back; on a cold open (deep link, no history) it replaces with the Lookup route; it has a role and a label.
// task-267 (dated 2026-11-25, PLAN-267-v2 section 5, M1-M3): the route reads useReportScreen (the fast read, the report read and the clock); the mock
// returns its stable signals. Retry is the hook's retry (prior text: the lookup's refetch). M1 a cached miss from an earlier visit is not this visit's
// answer; M2 a cached page opens at once with no lines and a refetch behind it brings back none; M3 the bar names the lot.
require('react-native-css-interop/test');
import * as React from 'react';
import fs from 'node:fs';
import path from 'node:path';
import { act, fireEvent, render, screen, within } from '@testing-library/react-native';
import { REPORT_UI_CLOSED, reportProps, type PageView } from '@/components/surfaces/ReportBinding'; // task-578 P7: o3 read on the binding page

// task-556 (MF-144 C2 follow-up, dated 2026-12-21): the route now calls the house-details hook (apiClient and the error reporter behind it); a test-only mock.
jest.mock('@/hooks/useHouseDetails', () => ({ useHouseDetails: () => jest.fn() }));
jest.mock('@gorhom/bottom-sheet', () => ({ __esModule: true, ...jest.requireActual('@gorhom/bottom-sheet/mock') }));
const mockReplace = jest.fn();
const mockBack = jest.fn();
let mockCanGoBack = true;
let mockParams: Record<string, string> = { parcelId: 'PIN-777' };
jest.mock('expo-router', () => ({
  useRouter: () => ({ replace: mockReplace, back: mockBack, push: jest.fn(), canGoBack: () => mockCanGoBack }),
  useLocalSearchParams: () => mockParams,
}));
type Hook = { data: unknown; isError: boolean; retry: jest.Mock; error?: unknown; [k: string]: unknown };
let mockHook: Hook = { data: undefined, isError: false, retry: jest.fn() };
// task-452: the entitlement read the route's wall waits on (useWallState).
let mockEntitlement: { data: unknown; isFetching: boolean; isError: boolean } = { data: undefined, isFetching: false, isError: false };
const mockIds: unknown[] = [];
const mockSemi: unknown[] = [];
// task-565 (MF-153 C2, dated 2026-12-23; grounder ruling G-C2-reduce-motion, option B): + useReduceMotionRead (settled, off), the read the host frame (useReportShell) gates the card ease on.
jest.mock('@/hooks/useParcelLookup', () => ({ useReportScreen: (id: unknown, semi?: unknown) => { mockIds.push(id); mockSemi.push(semi); return { ...{ checked: null, elapsedMs: 0, lineElapsedMs: 0, gaveUp: false, answeredThisVisit: true, opened: false, linesFull: false, open: jest.fn(), retry: jest.fn(), address: null, isError: false, isFetching: false, error: null }, ...mockHook }; }, useReduceMotionRead: () => ({ on: false, settled: true }), useParcelEntitlement: () => mockEntitlement }));

// task-269 (PLAN-269-v6 M6, T8): the route reads the tracked list and posts Track this lot through the two tracked-lots hooks.
let mockTrackedLots: { lots: Array<{ parcelId: string }> } | undefined;
let mockTrackedError = false; // task-565 output review round 1 review#4: the list read failed
const mockTrack = jest.fn();
const mockRemove = jest.fn(); // task-565 C3: the lot heart removes while tracked
jest.mock('@/hooks/useTrackedLots', () => ({ useTrackedLots: () => ({ data: mockTrackedLots, isError: mockTrackedError }), useTrackedLotWrites: () => ({ track: mockTrack, remove: mockRemove }), useHeart: () => null })); // task-484 commit 5 (MF-106): the heart is not drawn here (reportPage.behaviour T9)
// task-480 commit 3 (item 10): the route reads the remembered semi answer through a selector of semiAnswersStore (Zustand + MMKV, mocked here as plain state).
let mockAnswers: Record<string, string> = {};
jest.mock('@/store/semiAnswersStore', () => ({ useSemiAnswersStore: (sel: (s: { answers: Record<string, string> }) => unknown) => sel({ answers: mockAnswers }) }));

// eslint-disable-next-line @typescript-eslint/no-require-imports
const Screen = require('../app/(app)/parcel-tool/[parcelId]').default as React.ComponentType;

type Json = Record<string, unknown>;
const REPO = path.resolve(__dirname, '..', '..');
const rj = (p: string): Json => JSON.parse(fs.readFileSync(path.join(REPO, p), 'utf8'));
const VIEW = rj('src/tests/fixtures/report-page/props/page_v21.mobile.json').view as Json;
const LIFE = (rj('scripts/surfaces/_schema/report-presentation.json').states as Json).lifecycle as Record<string, string>;
const OWN = rj('scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json') as Record<string, string>;
// A distinctive legacy payload: even if a server still sent these, nothing of them may render (EI-D1 / W-0, carried over).
const LEGACY_PARCEL = {
  costMenu: { menu: { _schema_version: 1, max_build: { total: 2503805, per_sqm: 6539, area: 382.9 }, kitchen: { per_sqm: 777 } }, scalars: { cost_fb_total: 2503805 } },
  areas: { lot_size_sqm: 400, opt_aor_gfa_sqm: 250, max_buildable_gfa_sqm: 999, max_build_stories: 3, max_build_fsi: 3.17, coa_fsi: 0.61, envelope_constrained: 'true', envelope_constraint_reason: 'setback-zq7' },
  neighbourhood: { summary: null, compStats: { compCount: null }, comparableBuilds: [], coaProjects: [] },
};
const hit = (page: Json | null) => ({ match: { parcelId: 'PIN-777', matchType: 'direct', address: '26 Hurlingham Cres' }, candidates: [], warnings: [], parcel: LEGACY_PARCEL, resolution: 'unique', map: null, page });
// OUTPUT panel fold (regression guardian item 1): case-insensitive, with the old O-7 lock's bare "as-of-right".
const LEGACY = /Max build FSI|Max buildable GFA|As-of-right|Max build storeys|CoA FSI|What it costs|Envelope constrained|setback-zq7|maximum envelope|3\.17|10,753|2,503,805|\$0|Nearby examples|Committee of Adjustment/i;

beforeEach(() => {
  mockReplace.mockClear(); mockBack.mockClear(); mockCanGoBack = true; mockIds.length = 0; mockSemi.length = 0; mockParams = { parcelId: 'PIN-777' };
  mockHook = { data: undefined, isError: false, retry: jest.fn() };
  mockEntitlement = { data: undefined, isFetching: false, isError: false };
  mockTrackedLots = undefined; mockTrack.mockReset(); mockRemove.mockReset();
  mockAnswers = {};
});
// task-132 (MF-119 C3, dated 2026-12-19; RR-1001 item 6 "6. footer is a must", RR-1016, RR-1018): the footer now draws the ruled Sources line, which names the
// Committee of Adjustment; that one page text (footer.sources) is not legacy text, so it is left out of the guard; every other match still fails.
// Prior form: expect(screen.queryAllByText(LEGACY)).toEqual([]).
const SOURCES = (rj('scripts/surfaces/_schema/report-presentation.json').page as Json)['footer.sources'] as string;
const noLegacy = (): void => expect(screen.queryAllByText(LEGACY).filter((n) => ([] as unknown[]).concat(n.props.children).join('') !== SOURCES).map((n) => ([] as unknown[]).concat(n.props.children).join(''))).toEqual([]);

describe('T-B1 the lot route mounts the REPORT host on the lookup query', () => {
  it('a served page: the v21 page renders (the golden view), the lookup is keyed on the route parcelId, no legacy text', () => {
    mockHook = { data: hit(VIEW), isError: false, retry: jest.fn() };
    render(<Screen />);
    expect(mockIds).toContain('PIN-777');
    expect(screen.getByTestId('report-page')).toBeTruthy();
    expect(within(screen.getByTestId('report-o1-size-tile')).getByText('2,670')).toBeTruthy();
    // task-578 P7 (MF-165, dated 2026-12-24; prior: o1, o2 and o3 drawn together): each is its own page. o2 is reached by the rail's Flat roof and back; the
    // golden view carries no category counts, so the route draws no category chip here, and o3 is read on the binding's page with o3 shown.
    expect(Boolean(screen.getByTestId('report-o1'))).toBe(true);
    fireEvent.press(screen.getByTestId('report-rail-flat'));
    expect(Boolean(screen.getByTestId('report-o2'))).toBe(true);
    fireEvent.press(screen.getByTestId('report-rail-flat'));
    expect(JSON.stringify(reportProps(VIEW as unknown as PageView, REPORT_UI_CLOSED, null, 'o3').page).includes('"testID":"report-o3"')).toBe(true);
    // task-132 review#3 (MF-119, dated 2026-12-19): the served page shows the ruled Sources sentence (RR-1001 item 6), so the guard's one exemption is proven
    // both ways (red on a page without the line).
    expect(screen.getByText(SOURCES)).toBeTruthy();
    noLegacy();
  });
  it.each([
    ['page null (every lot until MB-44)', hit(null)],
    ['an older server (no page key)', { ...hit(null), page: undefined }],
    ['a miss', { match: null, candidates: [], warnings: [], parcel: null, resolution: 'no_match', map: null, page: null }],
  ])('%s: the approved miss text, no page, no legacy text', (_n, data) => {
    mockHook = { data, isError: false, retry: jest.fn() };
    render(<Screen />);
    expect(screen.getByText(LIFE.miss!)).toBeTruthy();
    expect(screen.queryByTestId('report-page')).toBeNull();
    noLegacy();
  });
  it('pending with nothing cached: the loading text and spinner (a gate state, not data)', () => {
    render(<Screen />);
    expect(screen.getByText(LIFE.loading!)).toBeTruthy();
    expect(screen.getByTestId('report-spinner')).toBeTruthy();
  });
  it('an error with nothing cached: the error text and Retry ("Try again"); a press refetches once', () => {
    mockHook = { data: undefined, isError: true, retry: jest.fn() };
    render(<Screen />);
    expect(screen.getByText(LIFE.error!)).toBeTruthy();
    expect(within(screen.getByTestId('report-retry')).getByText(OWN['retry.text']!)).toBeTruthy();
    fireEvent.press(screen.getByTestId('report-retry'));
    expect(mockHook.retry).toHaveBeenCalledTimes(1);
  });
  it('offline: an error with a cached page still shows the page, never the error', () => {
    mockHook = { data: hit(VIEW), isError: true, retry: jest.fn() };
    render(<Screen />);
    expect(screen.getByTestId('report-page')).toBeTruthy();
    expect(screen.queryByText(LIFE.error!)).toBeNull();
    expect(screen.queryByTestId('report-retry')).toBeNull();
  });
});

// SRCH.METER-2 (task-360, RR-0278; UX-2c, SE-1): an unsure lot is held by the server (page null) until the semi answer; the screen must not flash the
// miss text on the settled render that precedes the redirect to the question, and it forwards its route param to the lookup so an answered lot refetches with the flag.
const unsureHit = (page: Json | null) => ({ ...hit(page), lotForm: { detected: 'semi_half', basis: 'o4_two_parcel_abut', unsure: true } });
describe('SRCH.METER-2 the held report screen', () => {
  it('a settled unsure lot with page null shows the loading state, not the miss text, and redirects to the question once', () => {
    mockHook = { data: unsureHit(null), isError: false, retry: jest.fn() };
    render(<Screen />);
    expect(screen.getByText(LIFE.loading!)).toBeTruthy();
    expect(screen.queryByText(LIFE.miss!)).toBeNull();
    expect(mockReplace.mock.calls).toEqual([['/(app)/parcel-tool/semi-question?parcelId=PIN-777']]);
  });
  it('an answered unsure lot (semi=answered) with its page shows the report and does not redirect', () => {
    mockParams = { parcelId: 'PIN-777', semi: 'answered' };
    mockHook = { data: unsureHit(VIEW), isError: false, retry: jest.fn() };
    render(<Screen />);
    expect(screen.getByTestId('report-page')).toBeTruthy();
    expect(mockReplace).not.toHaveBeenCalled();
  });
  it('a clear lot with page null still shows the miss text (only the unsure, unanswered case is held)', () => {
    mockHook = { data: { ...hit(null), lotForm: { detected: 'detached', basis: 'o4_not_met', unsure: false } }, isError: false, retry: jest.fn() };
    render(<Screen />);
    expect(screen.getByText(LIFE.miss!)).toBeTruthy();
    expect(mockReplace).not.toHaveBeenCalled();
  });
  it('the route param is forwarded to the lookup hook: exactly the string, else undefined', () => {
    mockParams = { parcelId: 'PIN-777', semi: 'answered' };
    render(<Screen />);
    expect(mockSemi).toContain('answered');
    mockSemi.length = 0;
    mockParams = { parcelId: 'PIN-777' };
    render(<Screen />);
    expect(mockSemi.every((v) => v === undefined)).toBe(true);
  });
});

// task-480 commit 4 (item 11; RR-0532 W2 A, RR-0576 Q5): the bar title is the address as typed or tapped (the addr param) on every state, a miss included;
// with no addr it is the stored match address; the redirect to the semi question carries addr.
describe('task-480 the bar title is the address typed or tapped', () => {
  it('a tapped row shows what was tapped even when the server matched another lot (the 83 Ulster case)', () => {
    mockParams = { parcelId: 'PIN-777', addr: '83 Ulster St' };
    mockHook = { data: hit(VIEW), isError: false, retry: jest.fn(), address: '81 Ulster St' };
    render(<Screen />);
    expect(within(screen.getByTestId('report-title')).getByText('83 Ulster St')).toBeTruthy();
  });
  it('the miss shows the addr in the bar too', () => {
    mockParams = { parcelId: 'PIN-777', addr: '12 Nowhere Rd' };
    mockHook = { data: hit(null), isError: false, retry: jest.fn(), address: null };
    render(<Screen />);
    expect(screen.getByText(LIFE.miss!)).toBeTruthy();
    expect(within(screen.getByTestId('report-title')).getByText('12 Nowhere Rd')).toBeTruthy();
  });
  it('no addr: the stored match address', () => {
    mockHook = { data: hit(VIEW), isError: false, retry: jest.fn(), address: '26 Hurlingham Cres' };
    render(<Screen />);
    expect(within(screen.getByTestId('report-title')).getByText('26 Hurlingham Cres')).toBeTruthy();
  });
  it('an unsure lot goes to the question with addr', () => {
    mockParams = { parcelId: 'PIN-777', addr: '83 Ulster St' };
    mockHook = { data: unsureHit(null), isError: false, retry: jest.fn() };
    render(<Screen />);
    expect(mockReplace.mock.calls).toEqual([['/(app)/parcel-tool/semi-question?parcelId=PIN-777&addr=83%20Ulster%20St']]);
  });
});

// task-480 commit 3 (item 10; RR-0532 W1 A): an answered lot reopened on the same phone (no route param; the answer remembered by semiAnswersStore) is not
// asked again: the reads go out with semi=answered (so the server does not hold its page) and the page shows. Another lot's answer counts for nothing.
describe('task-480 the remembered semi answer', () => {
  it('reopened with no route param and a remembered answer: the hook gets answered, the page shows, no redirect', () => {
    mockAnswers = { 'PIN-777': 'yes' };
    mockHook = { data: unsureHit(VIEW), isError: false, retry: jest.fn() };
    render(<Screen />);
    expect(mockSemi.every((v) => v === 'answered')).toBe(true);
    expect(screen.getByTestId('report-page')).toBeTruthy();
    expect(mockReplace).not.toHaveBeenCalled();
  });
  it('another lot\'s answer does not count: the unsure lot is asked once', () => {
    mockAnswers = { 'PIN-1': 'yes' };
    mockHook = { data: unsureHit(null), isError: false, retry: jest.fn() };
    render(<Screen />);
    expect(mockSemi.every((v) => v === undefined)).toBe(true);
    expect(mockReplace.mock.calls).toEqual([['/(app)/parcel-tool/semi-question?parcelId=PIN-777']]);
  });
  it('a stray route value still asks even with a remembered answer', () => {
    mockAnswers = { 'PIN-777': 'yes' };
    mockParams = { parcelId: 'PIN-777', semi: 'yes' };
    mockHook = { data: unsureHit(null), isError: false, retry: jest.fn() };
    render(<Screen />);
    expect(mockReplace.mock.calls).toEqual([['/(app)/parcel-tool/semi-question?parcelId=PIN-777']]);
  });
});

describe('T-B2 Back is a route (FE-36; NAV-AUDIT #3, the MF-53 rule)', () => {
  it('with history: router.back(); the control is a labelled button', () => {
    mockHook = { data: hit(null), isError: false, retry: jest.fn() };
    render(<Screen />);
    const back = screen.getByTestId('report-back');
    expect(back.props.accessibilityRole).toBe('button');
    // task-532 (MF-131, dated 2026-12-09; B5 and the approved loading mock draw an icon-only chevron; prior pin: the visible text back.text inside the
    // button): the label is the spoken one.
    expect(back.props.accessibilityLabel).toBe(OWN['back.text']);
    fireEvent.press(back);
    expect([mockBack.mock.calls.length, mockReplace.mock.calls.length]).toEqual([1, 0]);
  });
  it('a cold open (no history): replaces with the Lookup route', () => {
    mockCanGoBack = false;
    render(<Screen />);
    fireEvent.press(screen.getByTestId('report-back'));
    expect(mockBack).not.toHaveBeenCalled();
    expect(mockReplace.mock.calls).toEqual([['/(app)/parcel-tool']]);
  });
});

// task-452 SEARCHFIX.4 (AC2; plan section 6 report-mount cases): the wiring of the real route. A refused lookup (ReportLimitError) with nothing cached shows the
// wall once the entitlement read has answered; while the read is pending the route shows the loading lifecycle, never the error one (no error flash).
describe('task-452 the report route draws the wall', () => {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { ReportLimitError } = require('@/lib/errors') as typeof import('@/lib/errors');
  const refused = (): void => { mockHook = { data: undefined, isError: true, error: new ReportLimitError(10, '2026-12-09T05:00:00.000Z'), retry: jest.fn() }; };
  it('a limit 403 with an answered read shows the wall with the read\'s count and date, Back, and not the error text', () => {
    refused();
    mockEntitlement = { data: { status: 'active', reportsLimit: 10, resetsOnDisplay: '9 Dec 2026' }, isFetching: false, isError: false };
    render(<Screen />);
    expect(screen.getByTestId('parcel-wall-limit')).toBeTruthy();
    expect(screen.getByText('You’ve used all 10 reports')).toBeTruthy();
    expect(screen.getByText('Your count resets on 9 Dec 2026.')).toBeTruthy();
    expect(screen.getByTestId('report-back')).toBeTruthy();
    expect(screen.queryByText(LIFE.error as string)).toBeNull();
  });
  it('the same refusal with the read pending shows the loading lifecycle, not the error one', () => {
    refused();
    mockEntitlement = { data: undefined, isFetching: true, isError: false };
    render(<Screen />);
    expect(screen.getByTestId('report-loading')).toBeTruthy();
    expect(screen.queryByTestId('report-error')).toBeNull();
    expect(screen.queryByTestId('parcel-wall-screen')).toBeNull();
  });
  it('round 2 (RR-0468): the same refusal with a failed read shows the wall error notice under Back, not the lifecycle error text', () => {
    refused();
    mockEntitlement = { data: undefined, isFetching: false, isError: true };
    render(<Screen />);
    expect(within(screen.getByTestId('parcel-wall-error')).getByText('Something went wrong on our side. Please try again.')).toBeTruthy();
    expect(screen.getByTestId('report-back')).toBeTruthy();
    expect(screen.queryByText(LIFE.error as string)).toBeNull();
  });
});

// task-267 (PLAN-267-v2 section 5): M1-M3.
const CHECKED = rj('src/tests/fixtures/report-page/props/ready.mobile.json').checked as { min_ms: number };
describe('task-267 the loading screen on the real route', () => {
  it('M1 a cached miss from an earlier visit shows no miss text until this visit\'s answer', () => {
    mockHook = { data: hit(null), isError: false, retry: jest.fn(), answeredThisVisit: false, checked: CHECKED, elapsedMs: 3000, lineElapsedMs: 3000 };
    const view = render(<Screen />);
    expect(screen.queryByText(LIFE.miss!)).toBeNull();
    expect(screen.getByText(OWN['checks.label']!)).toBeTruthy();
    mockHook = { ...mockHook, answeredThisVisit: true, elapsedMs: 3100, lineElapsedMs: 3100 };
    view.rerender(<Screen />);
    expect(screen.getByText(LIFE.miss!)).toBeTruthy();
    expect(screen.getByText(OWN['back_to_search.text']!)).toBeTruthy();
  });
  it('M2 a cached page opens at once with no lines; the silent refetch behind it brings back no lines or checking state', () => {
    mockHook = { data: hit(VIEW), isError: false, retry: jest.fn(), answeredThisVisit: false };
    const view = render(<Screen />);
    expect(screen.getByTestId('report-page')).toBeTruthy();
    expect(screen.queryByText(OWN['checks.label']!)).toBeNull();
    mockHook = { ...mockHook, isFetching: true };
    view.rerender(<Screen />);
    expect(screen.getByTestId('report-page')).toBeTruthy();
    expect(screen.queryByText(OWN['checks.label']!)).toBeNull();
    expect(screen.queryByTestId('report-spinner')).toBeNull();
  });
  it('M3 the lot\'s address is the bar title; with no address there is no title node', () => {
    mockHook = { data: undefined, isError: false, retry: jest.fn(), address: '48 Larchmere Avenue' };
    const view = render(<Screen />);
    expect(screen.getByTestId('report-title')).toBeTruthy();
    expect(screen.getByText('48 Larchmere Avenue')).toBeTruthy();
    view.unmount();
    mockHook = { data: undefined, isError: false, retry: jest.fn(), address: null };
    render(<Screen />);
    expect(screen.queryByTestId('report-title')).toBeNull();
  });
});

// task-565 (MF-153 C3, dated 2026-12-23; plan 4 K1, K3 and 5.2; re-pin of reportScreen.mount :311-349, with the :319 posts-once case on the in-flight Set):
// Track this lot is the lot heart in the address pill. Prior: a worded button reading Tracked (disabled) after a 200, and Track this lot again with the
// RR-0536 sentence under the bar after a failure; the list's lot opened reading Tracked and posted nothing.
describe('T8 the lot heart on the route (task-269, re-pinned by task-565 C3)', () => {
  const page = () => { mockHook = { data: hit(VIEW), isError: false, retry: jest.fn() }; };
  const sel = (): unknown => screen.getByTestId('report-track').props.accessibilityState?.selected;
  // re-title 2026-12-23 task-565 C9 (G-C9-HEART): the miss and error screens keep the lot heart, as the mock (T-N2); the assertion is the loading screen's.
  // Prior title: 'the heart is on a drawn page only, never on the loading, error or miss screens'.
  it('the heart is on a drawn page, never on the loading screen', () => {
    mockTrackedLots = { lots: [] };
    render(<Screen />);
    expect(screen.queryByTestId('report-track')).toBeNull();
    page();
    render(<Screen />);
    expect(screen.getByTestId('report-track')).toBeTruthy();
  });
  it('a press posts once for the route lot (a second press while it runs posts nothing, the in-flight Set); a 200 fills the heart and shows Tracked with Undo', async () => {
    page();
    mockTrackedLots = { lots: [] };
    let done: () => void = () => undefined;
    mockTrack.mockImplementation(() => new Promise<void>((res) => { done = res; }));
    render(<Screen />);
    fireEvent.press(screen.getByTestId('report-track'));
    fireEvent.press(screen.getByTestId('report-track'));
    await act(async () => { done(); });
    expect(mockTrack.mock.calls).toEqual([['PIN-777']]);
    expect(sel()).toBe(true);
    expect(within(screen.getByTestId('report-toast')).getByText('Tracked')).toBeTruthy();
  });
  // output review round 1 review#4 (grounder ruling G-R1-FOLD item 6): a failed Tracked Lots read reads as untracked: the heart is live and a press POSTs;
  // only while the read is pending is the heart neutral (disabled).
  it('a failed Tracked Lots read leaves the heart live (untracked) and a press posts; a pending read keeps it neutral', async () => {
    page();
    mockTrackedLots = undefined;
    const r = render(<Screen />);
    const pending = screen.getByTestId('report-track').props.accessibilityState?.disabled;
    r.unmount();
    mockTrackedError = true;
    mockTrack.mockResolvedValue(undefined);
    render(<Screen />);
    const failed = screen.getByTestId('report-track').props.accessibilityState?.disabled;
    fireEvent.press(screen.getByTestId('report-track'));
    await act(async () => { await Promise.resolve(); });
    mockTrackedError = false;
    expect([pending, failed, mockTrack.mock.calls]).toEqual([true, false, [['PIN-777']]]);
  });
  // output review round 1 review#10 (acceptance #26): two lots in one process with the real units store: metric set once, each lot draws its own m2 figure.
  it('two lots with the real units store: metric holds across lots and each lot draws its own size.m2', () => {
    const { useUnitsStore } = require('@/store/unitsStore') as typeof import('@/store/unitsStore');
    const withM2 = (text: string): Json => ({ ...VIEW, sections: (VIEW.sections as Json[]).map((s) => (s.id !== 'o1' ? s : { ...s, parts: (s.parts as Json[]).map((p) => (p.role === 'size.m2' ? { ...p, text } : p)) })) });
    const sizeText = (): string => { const c = screen.getByTestId('report-bubble-size', { includeHiddenElements: true }).props.children; return Array.isArray(c) ? c.join('') : String(c); };
    act(() => { useUnitsStore.getState().setUnits('metric'); });
    mockTrackedLots = { lots: [] };
    mockHook = { data: hit(withM2('248 m²')), isError: false, retry: jest.fn() };
    const r = render(<Screen />);
    const a = sizeText();
    mockParams = { parcelId: 'PIN-888' };
    const b = hit(withM2('311 m²'));
    mockHook = { data: { ...b, match: { ...b.match, parcelId: 'PIN-888' } }, isError: false, retry: jest.fn() };
    r.rerender(<Screen />);
    const bText = sizeText();
    act(() => { useUnitsStore.getState().reset(); });
    expect([a, bText]).toEqual(['248', '311']);
  });
  it('a failed save leaves the heart off with the RR-0536 sentence in the toast place', async () => {
    page();
    mockTrackedLots = { lots: [] };
    mockTrack.mockRejectedValue(new Error('500'));
    render(<Screen />);
    await act(async () => { fireEvent.press(screen.getByTestId('report-track')); });
    expect(screen.getByText("We couldn't track this lot. Try again.")).toBeTruthy();
    expect(sel()).toBe(false);
  });
  it('a lot already in the tracked list opens with the heart on; a press removes it and posts nothing', async () => {
    page();
    mockTrackedLots = { lots: [{ parcelId: 'PIN-777' }] };
    mockRemove.mockResolvedValue(undefined);
    render(<Screen />);
    expect(sel()).toBe(true);
    await act(async () => { fireEvent.press(screen.getByTestId('report-track')); });
    expect([mockTrack.mock.calls, mockRemove.mock.calls]).toEqual([[], [['PIN-777']]]);
    expect(sel()).toBe(false);
  });
});

// task-499 W (MF-114; PLAN-499-v4 section 4 W, section 6 W M1-M4): the route mounts the stage for a story lot through the host and passes the hook's
// story signals into reportScreenState.
const CHECKED_W = rj('src/tests/fixtures/report-page/props/ready.mobile.json').checked as Json & { min_ms: number };
const story = (o: Json = {}) => ({ checked: CHECKED_W, elapsedMs: 30000, lineElapsedMs: 30000, plays: true, story: true, stage: true, storyDone: false, stageFailed: false, startAt: 0, reduceMotion: false, markStageFailed: jest.fn(), ...o });
describe('task-499 W the route and the story', () => {
  it('M1 a story lot draws the stage (one image node labelled build.a11y) and no server lines', () => {
    mockHook = { data: hit(null), isError: false, retry: jest.fn(), answeredThisVisit: false, ...story() };
    render(<Screen />);
    expect(screen.getByTestId('build-animation').props.accessibilityLabel).toBe(OWN['build.a11y']);
    expect(screen.queryByText(OWN['checks.label']!)).toBeNull();
  });
  it('M2 the lines done and the page in, but the story not done: no View report (storyDone reaches reportScreenState)', () => {
    mockHook = { data: hit(VIEW), isError: false, retry: jest.fn(), ...story() };
    render(<Screen />);
    expect(screen.queryByTestId('report-open')).toBeNull();
  });
  it('M3 a failed stage: the error state with Try again and no lines, no stage', () => {
    mockHook = { data: hit(VIEW), isError: false, retry: jest.fn(), ...story({ stageFailed: true, stage: false }) };
    render(<Screen />);
    expect(screen.getByTestId('report-error')).toBeTruthy();
    expect(screen.getByTestId('report-retry')).toBeTruthy();
    expect(screen.queryByTestId('build-animation')).toBeNull();
    expect(screen.queryByTestId('report-checked-error')).toBeNull();
  });
  it('M4 the route always passes storyDone: a hook with no story signals reads as no story (the landed C1-C13 path)', () => {
    mockHook = { data: hit(VIEW), isError: false, retry: jest.fn(), checked: CHECKED_W, elapsedMs: CHECKED_W.min_ms, lineElapsedMs: CHECKED_W.min_ms };
    render(<Screen />);
    expect(screen.getByTestId('report-open')).toBeTruthy();
    expect(screen.queryByTestId('build-animation')).toBeNull();
  });
});
