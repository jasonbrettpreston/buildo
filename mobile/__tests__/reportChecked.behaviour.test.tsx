// SPEC LINK: docs/specs/03-mobile/100_mobile_parcel_cost_tool.md §4 (dated note 2026-11-25, task-267 LOAD.2 and task-317 LOAD.4: the loading screen and its endings),
//            docs/specs/03-mobile/99_mobile_state_architecture.md §4 B1 (the parcel-checking key) and §6.5 (stable signals),
//            docs/specs/02-web-admin/126_maxbld_surface_standard.md §11a.7 (dated note 2026-11-25: the app render of What we checked).
//
// task-267 + task-317 (PLAN-267-v2 section 5, C1-C11). The REAL lot route with the REAL hooks under a REAL QueryClient and fake timers; only the network
// (fetchWithAuth), expo-router, the auth store and Sentry are mocked. The fast read (fast=1) answers the What we checked view the server built (the
// committed loading-screen golden's `checked`, src/tests/fixtures/report-page/props/ready.mobile.json); the report read answers at the time each case sets.
// Rulings: RR-0176 (MD:785: the lines always run to completion; the button only when the report is in), RR-0491 (MD:2563: the approved mock), RR-0492
// item 3 (MD:2567: a failure shows right away), RR-0493 (MD:2571: 60 s from the pick is the failure limit), RR-0494 (MD:2575: no report shows at once),
// RR-0497 (MD:2588: after the 3 ruled retries or at 60 s).
require('react-native-css-interop/test');
import * as React from 'react';
import fs from 'node:fs';
import path from 'node:path';
import { AccessibilityInfo, StyleSheet, View } from 'react-native'; // task-565 C2: + StyleSheet (P4b reads the card style)
import { act, fireEvent, render, screen, within } from '@testing-library/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

jest.mock('@gorhom/bottom-sheet', () => ({ __esModule: true, ...jest.requireActual('@gorhom/bottom-sheet/mock') }));
const mockBack = jest.fn();
const mockReplace = jest.fn();
let mockParams: Record<string, string> = { parcelId: 'PIN-777' };
jest.mock('expo-router', () => ({
  useRouter: () => ({ replace: mockReplace, back: mockBack, push: jest.fn(), canGoBack: () => true }),
  useLocalSearchParams: () => mockParams, // task-480 commit 2: C12 opens the lot after a semi answer (semi=answered)
}));
jest.mock('@/lib/apiClient', () => ({ fetchWithAuth: jest.fn() }));
jest.mock('@/store/authStore', () => ({
  useAuthStore: Object.assign(jest.fn(() => 'tok-1'), { getState: () => ({ accessToken: 'tok-1' }), setState: jest.fn() }),
}));
jest.mock('@sentry/react-native', () => ({ captureException: jest.fn() }));
// task-480 commit 3: the route reads the remembered semi answers (semiAnswersStore persists to MMKV; mocked here so the real store runs in memory).
jest.mock('react-native-mmkv', () => ({ createMMKV: () => ({ getString: jest.fn(() => null), set: jest.fn(), remove: jest.fn() }) }));
// task-269 (PLAN-269-v6 M6): the route's Track this lot reads the tracked list; it is held out here, so these cases count the report reads only.
jest.mock('@/hooks/useTrackedLots', () => ({ useTrackedLots: () => ({ data: undefined }), useTrackedLotWrites: () => ({ track: jest.fn(), remove: jest.fn() }), useHeart: () => null }));

import { fetchWithAuth } from '@/lib/apiClient';
import { ApiError, RateLimitError, ReportLimitError } from '@/lib/errors';
import { reportClock, storeAnsweredLookup } from '@/hooks/useParcelLookup';
import { useSemiAnswersStore } from '@/store/semiAnswersStore';
import { storyRowsOf } from '@/components/surfaces/ReportBinding';
import { marks } from '@/lib/buildFrame';
import * as frameLib from '@/lib/buildFrame';
import { BUILD_STAGE_LAYOUT } from '@/constants/reportPage';

// eslint-disable-next-line @typescript-eslint/no-require-imports
const Screen = require('../app/(app)/parcel-tool/[parcelId]').default as React.ComponentType;

type Json = Record<string, unknown>;
const REPO = path.resolve(__dirname, '..', '..');
const rj = (p: string): Json => JSON.parse(fs.readFileSync(path.join(REPO, p), 'utf8'));
const CHECKED = rj('src/tests/fixtures/report-page/props/ready.mobile.json').checked as {
  groups: { key: string; lines: { key: string; text: string; verb: string; delay_ms: number; done_ms: number }[] }[]; ready: { text: string }; open: { text: string }; min_ms: number; summary: string;
};
const VIEW = rj('src/tests/fixtures/report-page/props/page_v21.mobile.json').view as Json;
const LIFE = (rj('scripts/surfaces/_schema/report-presentation.json').states as Json).lifecycle as Record<string, string>;
const OWN = rj('scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json') as Record<string, string>;
const MATCH = { parcelId: 'PIN-777', matchType: 'direct', address: '48 Larchmere Avenue' };
const answer = (o: Json) => ({ data: { match: MATCH, candidates: [], warnings: [], parcel: null, resolution: 'unique', map: null, page: null, lotForm: null, ...o } });
const FAST = answer({ whatWeChecked: CHECKED });
const PAGE = answer({ page: VIEW });
const MISS = answer({});
const ENTITLEMENT = { data: { status: 'active', reportsUsed: 10, reportsLimit: 10, reportsLeft: 0, reportsLimitReached: true, resetsOn: '2026-12-09T05:00:00.000Z', resetsOnDisplay: '9 Dec 2026' } };
const line = (g: number, l: number) => CHECKED.groups[g]!.lines[l]!;
const last = (): { g: number; l: number } => ({ g: CHECKED.groups.length - 1, l: CHECKED.groups[CHECKED.groups.length - 1]!.lines.length - 1 });

const mockFetch = fetchWithAuth as jest.MockedFunction<typeof fetchWithAuth>;
type Report = () => Promise<unknown>;
let report: Report;
let fast: () => Promise<unknown>;
const calls = { fast: 0, report: 0 };
const after = <T,>(ms: number, v: T): Promise<T> => new Promise((res) => setTimeout(() => res(v), ms));
const failAfter = (ms: number, e: Error): Promise<never> => new Promise((_res, rej) => setTimeout(() => rej(e), ms));
const never = (): Promise<never> => new Promise(() => undefined);

let client: QueryClient;
const mount = () => render(<QueryClientProvider client={client}><Screen /></QueryClientProvider>);
// task-480 commit 7 (dated 2026-12-01): the new cases render the screen inside a 375 px wide View (the plan's phone width, as flightCardSwipe.ui.test.tsx does).
const mount375 = () => render(<QueryClientProvider client={client}><View style={{ width: 375 }}><Screen /></View></QueryClientProvider>);
const SKIP = (rj('src/tests/fixtures/report-page/props/ready.mobile.json').checked as { skip: { text: string; after_ms: number } }).skip; // task-572 C6
const DATES = (rj('src/tests/fixtures/report-page/props/ready.mobile.json').checked as { dates: { text: string; delay_ms: number } }).dates;
/** True when the node of testID `inner` sits inside the node of testID `outer`. */
const inside = (inner: string, outer: string): boolean => {
  let n = screen.getByTestId(inner).parent;
  while (n) { if (n.props.testID === outer) return true; n = n.parent; }
  return false;
};
// Station fix (2026-11-25, 41fe484d3 C1-C11 red): one synchronous advance inside one act ran every timer before any promise settled and before React
// rendered, so the fast read's answer (a promise, then the library's notify timer, then a render, then the report read's start) never reached the screen
// inside a tick. The clock now advances in steps of the screen's redraw tick, each its own act with the microtasks flushed between timers
// (advanceTimersByTimeAsync), then three empty steps flush the last notify and render. A step is the hook's redraw tick (TICK_MS, 250 ms).
const STEP = 250;
const tick = async (ms: number): Promise<void> => {
  let left = ms;
  do {
    const s = Math.min(STEP, left);
    await act(async () => { await jest.advanceTimersByTimeAsync(s); });
    left -= s;
  } while (left > 0);
  for (let i = 0; i < 3; i += 1) await act(async () => { await jest.advanceTimersByTimeAsync(0); });
};

beforeEach(() => {
  jest.useFakeTimers();
  reportClock.reset();
  client = new QueryClient({ defaultOptions: { queries: { gcTime: Infinity } } }); // no garbage-collection timer left behind a test
  mockBack.mockClear(); mockReplace.mockClear();
  mockParams = { parcelId: 'PIN-777' };
  calls.fast = 0; calls.report = 0;
  fast = () => Promise.resolve(FAST);
  report = never;
  mockFetch.mockReset();
  mockFetch.mockImplementation(((url: string) => {
    if (url.startsWith('/api/parcels/entitlement')) return Promise.resolve(ENTITLEMENT);
    if (url.includes('fast=1')) { calls.fast += 1; return fast(); }
    calls.report += 1;
    return report();
  }) as never);
  jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled').mockResolvedValue(false);
});
afterEach(() => { client.clear(); jest.useRealTimers(); jest.restoreAllMocks(); });

describe('C1 the lines play from the pick', () => {
  it('each line shows its verb at delay_ms and its finding at done_ms; the label Checks for this lot and the address in the bar', async () => {
    mount();
    await tick(0);
    expect(screen.getByText(OWN['checks.label']!)).toBeTruthy();
    expect(screen.getByText(MATCH.address)).toBeTruthy();
    expect(screen.getByText(line(0, 0).verb)).toBeTruthy();
    expect(screen.queryByText(line(0, 0).text)).toBeNull();
    expect(screen.queryByTestId(`report-line-${CHECKED.groups[0]!.key}-${line(0, 1).key}`)).toBeNull();
    await tick(line(0, 0).done_ms + STEP); // the screen redraws on its tick: a line turns within one tick of its time
    expect(screen.getByText(line(0, 0).text)).toBeTruthy();
    expect(screen.getByText(line(0, 1).verb)).toBeTruthy();
    expect(calls).toEqual({ fast: 1, report: 1 }); // the report read is sent once the fast read settles with no page
  });
});

describe('C2 a report in at 5 s waits for the lines (RR-0176)', () => {
  it('no View report and no ready sentence before the minimum; then both; no auto-open; no Skip; a press opens the page', async () => {
    report = () => after(5000, PAGE);
    mount();
    await tick(5000);
    expect(screen.queryByText(CHECKED.open.text)).toBeNull();
    expect(screen.queryByText(CHECKED.ready.text)).toBeNull();
    await tick(CHECKED.min_ms - 5000 - 500);
    expect(screen.queryByText(CHECKED.open.text)).toBeNull();
    await tick(1000);
    expect(screen.getByText(CHECKED.ready.text)).toBeTruthy();
    expect(screen.getByText(CHECKED.open.text)).toBeTruthy();
    // task-550 (RR-1132): the plain ready line of a lot with no story draws no mark
    expect(screen.queryByTestId('report-ready-mark', { includeHiddenElements: true })).toBeNull();
    await tick(10000);
    expect(screen.queryByTestId('report-page')).toBeNull(); // no auto-open
    expect(screen.queryByText('Skip')).toBeNull();
    fireEvent.press(screen.getByTestId('report-open'));
    await tick(0);
    expect(screen.getByTestId('report-page')).toBeTruthy();
  });
});

// task-480 commit 7 (dated 2026-12-01; item 13; the walk PHONE-WALK-FINDINGS-20261126.md:4 (c) and (e); RR-0576 the dates line only with View report).
describe('C2b View report is pinned above the navigation bar; the lines scroll; the dates line sits under the button', () => {
  it('while the lines play nothing is pinned and no dates line shows; when ready, the pinned block holds the ready line, View report, then the dates line', async () => {
    report = () => after(5000, PAGE);
    mount375();
    await tick(DATES.delay_ms + 500);
    expect(screen.getByTestId('checked-scroll')).toBeTruthy();
    expect(screen.queryByTestId('report-ready')).toBeNull();
    expect(screen.queryByText(DATES.text)).toBeNull();
    await tick(CHECKED.min_ms);
    expect(inside('report-open', 'report-ready')).toBe(true);
    expect(inside('report-ready', 'checked-scroll')).toBe(false);
    expect(inside(`report-line-${CHECKED.groups[0]!.key}-${line(0, 0).key}`, 'checked-scroll')).toBe(true);
    expect(screen.getByText(DATES.text)).toBeTruthy();
  });
});

describe('C3 still building (RR-0491)', () => {
  it('no page at 30 s: the lines stay, the centred spinner and Loading the report…', async () => {
    mount();
    await tick(30000);
    expect(screen.getByTestId('report-holding')).toBeTruthy();
    expect(screen.getByText(LIFE.loading!)).toBeTruthy();
    const { g, l } = last();
    expect(screen.getByText(line(g, l).text)).toBeTruthy();
  });
});

describe('C4 the give-up at 60 s from the pick (RR-0493)', () => {
  it('no page at 60 s: the failure sentence and Try again, with the lines kept', async () => {
    mount();
    await tick(60500);
    expect(screen.getByText(LIFE.error!)).toBeTruthy();
    expect(screen.getByText(OWN['retry.text']!)).toBeTruthy();
    expect(screen.getByText(line(0, 0).text)).toBeTruthy();
  });
});

describe('C5 a failure shows right away (RR-0492 item 3; RR-0497 Q-a A)', () => {
  it('a 500 with the three retries spent shows the failure at once, the lines as far as they got', async () => {
    report = () => Promise.reject(new ApiError(500, 'boom'));
    mount();
    await tick(8000); // attempts at about 0, 1, 3 and 7 s (the library delays 1, 2 and 4 s)
    expect(calls.report).toBe(4);
    expect(screen.getByText(LIFE.error!)).toBeTruthy();
    const { g, l } = last();
    expect(screen.queryByTestId(`report-line-${CHECKED.groups[g]!.key}-${line(g, l).key}`)).toBeNull(); // the last line never started
    await tick(20000);
    expect(screen.queryByTestId(`report-line-${CHECKED.groups[g]!.key}-${line(g, l).key}`)).toBeNull(); // and never does: the reveal stopped
  });
  it('a compute that fails at 20 s each try: the failure at 60 s and no further retry afterwards', async () => {
    report = () => failAfter(20000, new ApiError(500, 'slow failure'));
    mount();
    await tick(59000);
    expect(screen.queryByText(LIFE.error!)).toBeNull();
    await tick(1500);
    expect(screen.getByText(LIFE.error!)).toBeTruthy();
    await tick(60000);
    expect(calls.report).toBe(3); // 0, 21 and 43 s; the third fails at 63 s, after the give-up, and is not retried
  });
});

describe('C6 no report for this lot (RR-0490 4 B, RR-0494)', () => {
  it('a miss at 0.1 s shows No report for this lot yet. and Back to search at once; one press goes back, a second does not', async () => {
    report = () => after(100, MISS);
    mount();
    await tick(500); // the fast read, then the report read answering at 0.1 s, then the render: well under a second (RR-0494)
    expect(screen.getByText(LIFE.miss!)).toBeTruthy();
    expect(screen.getByText(OWN['back_to_search.text']!)).toBeTruthy();
    fireEvent.press(screen.getByTestId('report-back-to-search'));
    fireEvent.press(screen.getByTestId('report-back-to-search'));
    expect(mockBack).toHaveBeenCalledTimes(1);
  });
});

// task-480 commit 7 (dated 2026-12-01; item 12; RR-0516 item 2 "the no-report screen: centred message, no check lines", MORNING-DECISIONS.md:2677; the
// accepted mock screen 4, RR-0517 :2681).
describe('C6b no report after the lines began', () => {
  it('a miss at 2.5 s, after lines were shown: the centred screen, the note, no label and no lines; Back to search goes back', async () => {
    report = () => after(2500, MISS);
    mount375();
    await tick(1000);
    expect(screen.getByText(line(0, 0).verb)).toBeTruthy(); // the lines began
    await tick(2500);
    expect(screen.getByText(LIFE.miss!)).toBeTruthy();
    expect(screen.getByText(OWN['miss.note']!)).toBeTruthy();
    expect(OWN['miss.note']).toBe('This lot is not counted against your reports.');
    expect(screen.queryByText(OWN['checks.label']!)).toBeNull();
    expect(screen.queryByTestId(`report-line-${CHECKED.groups[0]!.key}-${line(0, 0).key}`)).toBeNull();
    expect(screen.getByText(MATCH.address)).toBeTruthy(); // the address beside Back (item 11)
    fireEvent.press(screen.getByTestId('report-back-to-search'));
    expect(mockBack).toHaveBeenCalledTimes(1);
  });
});

describe('C4b the give-up ends the lines as the error ending, pinned', () => {
  it('at 60 s the pinned block holds the failure sentence and Try again, the lines scroll above it', async () => {
    mount375();
    await tick(60500);
    expect(inside('report-retry', 'report-error')).toBe(true);
    expect(inside('report-error', 'checked-scroll')).toBe(false);
    expect(inside(`report-line-${CHECKED.groups[0]!.key}-${line(0, 0).key}`, 'checked-scroll')).toBe(true);
  });
});

describe('C7 Try again after the give-up', () => {
  it('a late page after the give-up: Try again shows it with no new read', async () => {
    report = () => after(70000, PAGE);
    mount();
    await tick(61000);
    expect(screen.getByText(LIFE.error!)).toBeTruthy();
    await tick(10000);
    expect(screen.getByText(LIFE.error!)).toBeTruthy(); // the late page waits in the cache
    const before = calls.report;
    fireEvent.press(screen.getByTestId('report-retry'));
    await tick(0);
    expect(screen.getByTestId('report-page')).toBeTruthy();
    expect(calls.report).toBe(before);
  });
  it('with no page: Try again shows still building with the lines in full; a second read that never answers ends on the failure at a fresh 60 s', async () => {
    mount();
    await tick(61000);
    fireEvent.press(screen.getByTestId('report-retry'));
    await tick(0);
    expect(screen.getByTestId('report-holding')).toBeTruthy();
    const { g, l } = last();
    expect(screen.getByText(line(g, l).text)).toBeTruthy();
    await tick(59000);
    expect(screen.queryByText(LIFE.error!)).toBeNull();
    await tick(1500);
    expect(screen.getByText(LIFE.error!)).toBeTruthy();
  });
});

describe('C8 Reduce Motion', () => {
  it('all lines at once and one announcement; the button still waits for the minimum', async () => {
    jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled').mockResolvedValue(true);
    const announce = jest.spyOn(AccessibilityInfo, 'announceForAccessibility').mockImplementation(() => undefined);
    report = () => after(1000, PAGE);
    mount();
    await tick(100);
    const { g, l } = last();
    expect(screen.getByText(line(g, l).text)).toBeTruthy();
    await tick(5000);
    expect(screen.queryByText(CHECKED.open.text)).toBeNull();
    await tick(CHECKED.min_ms);
    expect(screen.getByText(CHECKED.open.text)).toBeTruthy();
    expect(announce.mock.calls).toEqual([[CHECKED.summary]]);
  });
});

describe('C9 Back during the compute, then the lot opened again', () => {
  it('the lines come back from the pick mark and the report read in flight is not sent again (an abandoned open is counted once)', async () => {
    report = () => after(15000, PAGE);
    const first = mount();
    await tick(5000);
    first.unmount();
    await tick(1000);
    mount();
    await tick(0);
    expect(screen.getByText(line(0, 0).text)).toBeTruthy(); // 6 s from the pick: the first line is done, not restarted
    expect(calls.report).toBe(1);
  });
});

describe('C10 the fast read fails', () => {
  it('no lines and the spinner with Loading the report…; the report read is still sent', async () => {
    fast = () => Promise.reject(new ApiError(500, 'fast down'));
    mount();
    await tick(10);
    expect(screen.queryByText(OWN['checks.label']!)).toBeNull();
    expect(screen.getByTestId('report-spinner')).toBeTruthy();
    expect(screen.getByText(LIFE.loading!)).toBeTruthy();
    expect(calls).toEqual({ fast: 1, report: 1 });
  });
});

describe('C11 a refused report read shows the wall, not the failure screen', () => {
  it('a 403 limit refusal shows the report-limit wall', async () => {
    report = () => Promise.reject(new ReportLimitError(10, '2026-12-09T05:00:00.000Z'));
    mount();
    await tick(100);
    expect(screen.getByTestId('parcel-wall-limit')).toBeTruthy();
    expect(screen.queryByText(LIFE.error!)).toBeNull();
  });
});

// task-480 commit 2 (item 14; RR-0532 W6 B, RR-0575): after a semi answer the semi page stores its fast answered read (storeAnsweredLookup): the checking
// entry always, the report entry only with a page. The report screen then sends no second fast read (the route carries semi), the seeded checking read
// alone drives the lines (a disabled query returns its cache), and the held page null the semi page left in the report entry is refetched once, with
// semi=answered, by the screen's kick effect.
describe('C12 the lot opened after a semi answer', () => {
  const UNSURE = { detected: 'semi_half', basis: 'o4_two_parcel_abut', unsure: true };
  it('not yet stored: the seeded checking read plays the lines with no second fast read; the held entry is read again once, with semi=answered', async () => {
    mockParams = { parcelId: 'PIN-777', semi: 'answered' };
    client.setQueryData(['parcel-lookup', 'PIN-777'], answer({ lotForm: UNSURE }).data); // the held answer the semi page read
    client.setQueryData(['parcel-checking', 'PIN-777'], FAST.data); // the tap's fast answered read
    await act(async () => { await jest.advanceTimersByTimeAsync(1); });
    report = () => after(100, PAGE);
    mount();
    await tick(0);
    expect(screen.getByText(OWN['checks.label']!)).toBeTruthy();
    expect(screen.getByText(line(0, 0).verb)).toBeTruthy();
    await tick(500);
    expect(calls).toEqual({ fast: 0, report: 1 });
    const urls = mockFetch.mock.calls.map((c) => String(c[0])).filter((u) => u.startsWith('/api/parcels/lookup'));
    expect(urls).toEqual(['/api/parcels/lookup?parcelId=PIN-777&semi=answered']);
    await tick(CHECKED.min_ms);
    expect(screen.getByTestId('report-open')).toBeTruthy();
  });
  it('stored: the page the answered read found opens at once, no lines and no read', async () => {
    mockParams = { parcelId: 'PIN-777', semi: 'answered' };
    client.setQueryData(['parcel-lookup', 'PIN-777'], PAGE.data);
    client.setQueryData(['parcel-checking', 'PIN-777'], PAGE.data);
    mount();
    await tick(500);
    expect(calls).toEqual({ fast: 0, report: 0 });
    expect(screen.queryByText(OWN['checks.label']!)).toBeNull();
    expect(screen.queryByTestId('report-open')).toBeNull();
    expect(screen.getByTestId('report-page')).toBeTruthy(); // round 1 p2#3: the page is drawn, not an empty screen
  });
});

// task-480 commit 3 (item 10; RR-0532 W1 A): an answered unsure lot reopened on this phone with no route param (the answer remembered by semiAnswersStore,
// nothing seeded in the checking entry) sends the fast read WITH semi=answered (so its lines play and the server does not hold it), then the report read
// with semi=answered; the question is not asked again.
describe('C13 an answered lot reopened from the phone\'s memory', () => {
  it('the fast answered read, then the report read with semi=answered; the lines play; no redirect', async () => {
    useSemiAnswersStore.getState().set('PIN-777', 'yes');
    fast = () => Promise.resolve(answer({ whatWeChecked: CHECKED, lotForm: { detected: 'semi_half', basis: 'o4_two_parcel_abut', unsure: true } }));
    report = () => after(100, PAGE);
    mount();
    await tick(500);
    const urls = mockFetch.mock.calls.map((c) => String(c[0])).filter((u) => u.startsWith('/api/parcels/lookup'));
    expect(urls).toEqual(['/api/parcels/lookup?parcelId=PIN-777&semi=answered&fast=1', '/api/parcels/lookup?parcelId=PIN-777&semi=answered']);
    expect(screen.getByText(OWN["checks.label"]!)).toBeTruthy();
    await tick(line(0, 0).done_ms + STEP);
    expect(screen.getByText(line(0, 0).text)).toBeTruthy();
    expect(mockReplace).not.toHaveBeenCalled();
    useSemiAnswersStore.getState().reset();
  });
});

// task-499 W (MF-114; PLAN-499-v4 section 4 W and section 6 W; task-492 W1-W11 re-timed to the story's 39,790 ms): a detached lot (the fast read's
// lotForm) opened for the first time plays the loading story over the report screen; View report waits for the story (storyDone) as well as the
// lines; an ending removes the stage (SW-ENDING built arm: an error or a give-up keeps the server lines as far as they got, RR-0492 item 2; a miss
// is the centred screen); a frame throw shows the report screen's error state with no lines (RR-0769 (12)); Reduce Motion draws the still cover and
// the still list, View report at min_ms (RR-0771 B, RR-0176); the ready sentence is announced for every story lot (RR-0771 A). C1-C13 keep their
// lotForm-null fixture, which plays no story (PS5 re-pinned).
// task-550 (MF-137; light path, Spec 137 7.1; RR-1132, operator, verbatim: "Goes in both.. for some reason we have the title of the report at the bottom
// but forgot the logo"): W1 also pins the small Lot Intelligence mark (markXmlOf, hidden from the screen reader) drawn before the report name in the
// ready line of the animated last screen; the plain ready line of a lot with no story (C2) draws no mark.
// task-572 C5 re-pin (T25; PLAN-572-v2 2.13): the story's end the W cases wait for is the closing mark, CLOSE_AT 35,300 (prior: marks().STORY_MS, 39,790)
const STORY_MS = frameLib.CLOSE_AT;
const DETACHED = { detected: 'detached', basis: 'o4_not_met', unsure: false };
const FAST_STORY = answer({ whatWeChecked: CHECKED, lotForm: DETACHED });
const NAME = OWN['build.report_name']!;
const REST = CHECKED.ready.text.slice(NAME.length);
const serverLine = (g: number, l: number) => `report-line-${CHECKED.groups[g]!.key}-${line(g, l).key}`;

describe('task-499 W the story on the report screen', () => {
  jest.setTimeout(60000);
  beforeEach(() => {
    fast = () => Promise.resolve(FAST_STORY);
    // the real stage draws its frames on the screen redraw tick here (one frame per 250 ms of the fake clock, not one per 16 ms), so the 39.79 s story
    // runs in a test-sized time; the frame code itself is the real one (BA1-BA15 cover it at 16 ms)
    jest.spyOn(global, 'requestAnimationFrame').mockImplementation((cb) => setTimeout(() => cb(Date.now()), STEP) as unknown as number);
    jest.spyOn(global, 'cancelAnimationFrame').mockImplementation((h) => clearTimeout(h as unknown as ReturnType<typeof setTimeout>));
  });
  it('W1 page at 5 s: the stage plays, no server lines beside it, no View report at min_ms; View report at 35.3 s in the closing with its brand line (task-572 C5; prior: 39.79 s, the end area\'s branded ready line)', async () => {
    report = () => after(5000, PAGE);
    mount();
    await tick(500);
    expect(screen.getByTestId('build-animation')).toBeTruthy();
    expect(screen.queryByText(OWN['checks.label']!)).toBeNull();
    expect(screen.queryByTestId(serverLine(0, 0))).toBeNull();
    await tick(CHECKED.min_ms + 1000);
    expect(screen.queryByTestId('report-open')).toBeNull();
    await tick(STORY_MS - 500 - CHECKED.min_ms - 1000 - 500);
    expect(screen.queryByTestId('report-open')).toBeNull();
    await tick(1000);
    expect(screen.getByTestId('report-open')).toBeTruthy();
    // task-572 C5 re-pin (D7): the closing's brand line carries the mark and the report name; its ready line is the checked summary; the end area (with
    // report-ready-mark, kept in BUILD_STAGE_LAYOUT) is not drawn while the closing shows. Prior: the end area's ready line led by report-ready-mark.
    expect(screen.getAllByTestId('report-open')).toHaveLength(1);
    const brand = screen.getByTestId('build-close-brand');
    expect(brand.findAll((n) => n.props.xml === frameLib.markXmlOf()).length).toBeGreaterThan(0);
    expect(within(brand).getByText(OWN['build.report_name']!)).toBeTruthy();
    expect(screen.getByTestId('build-close-ready').props.children).toBe(CHECKED.summary);
    expect(screen.queryByTestId('report-ready-mark', { includeHiddenElements: true })).toBeNull();
    expect(BUILD_STAGE_LAYOUT.readyMark).toBe('h-[16px] w-[16px] mr-[4.8px]');
    expect(NAME + REST).toBe(CHECKED.ready.text);
    fireEvent.press(screen.getByTestId('report-open'));
    await tick(0);
    expect(screen.getByTestId('report-page')).toBeTruthy();
    expect(screen.queryByTestId('build-animation')).toBeNull();
  });
  // task-572 C5 re-pin: the story ends at 35.3 s, so a page at 37 s opens the closing on arrival (prior: page during the cover, View report at 39.79 s)
  it('W2 page after the closing mark (37 s): View report when the page arrives and not before', async () => {
    report = () => after(37000, PAGE);
    mount();
    await tick(36500);
    expect(screen.queryByTestId('report-open')).toBeNull();
    await tick(1000);
    expect(screen.getByTestId('report-open')).toBeTruthy();
  });
  it('W3 page late (45 s): after the story the holding end area shows under the still stage; View report on arrival', async () => {
    report = () => after(45000, PAGE);
    mount();
    await tick(STORY_MS + 500);
    expect(screen.getByTestId('report-holding')).toBeTruthy();
    expect(screen.getByTestId('build-animation')).toBeTruthy();
    expect(screen.queryByTestId('report-open')).toBeNull();
    await tick(45500 - STORY_MS);
    expect(screen.getByTestId('report-open')).toBeTruthy();
  });
  it('W4 the stage rows are the page summary items by option id, one per loader option: the number text, the unit, and a pending option as pending', () => {
    // task-138 (MF-141, dated 2026-12-20; route ruling Sonnet-Route-138-C3; RR-0609, RR-1228): the rows are the loader's eight slots, o1 to o8 by id. Prior title:
    // "the stage rows are the page summary items: the number text, the unit, and a pending option as pending"; the prior pins (length 8, rows[0], null page) are
    // kept. The station run on 04b9449eb read 7 rows because the v21 view hides o7, and the cover then showed Option 8's row under Option 7.
    const rows = storyRowsOf(VIEW as never);
    expect(rows).toHaveLength(8);
    // task-572 C4: the cover's cells (coverCellsOf) go with the cover; the storyRowsOf pins stay by id
    expect(rows?.[0]).toEqual({ value: '2,670', unit: 'sq ft', pending: false });
    expect(storyRowsOf(null)).toBeNull();
    expect(rows?.[6]).toEqual({ value: null, unit: null, pending: true });                       // o7 is not in this view: its own slot, pending
    expect(rows?.[7]).toEqual({ value: 'Not yet evaluated', unit: null, pending: false });       // o8 keeps its own row (the v21 text)
  });
  it('W4b planted twin: a hidden option leaves its own cell without a figure and no other cell takes its row (by id, not by place)', () => {
    // task-138 (MF-141, dated 2026-12-20): the lock of W4 against the position match that C3 had (rows[i] over the loader's eight options).
    const plant = (edit: (parts: Json[]) => Json[]): never => {
      const v = JSON.parse(JSON.stringify(VIEW)) as Json;
      const s = (v.sections as Json[]).find((x) => x.kind === 'summary') as Json;
      s.parts = edit(s.parts as Json[]);
      return v as never;
    };
    const base = storyRowsOf(VIEW as never);
    // (a) o7 absent and o8 with a figure: slot 7 has no figure, slot 8 is o8's figure
    // task-572 C4 re-pin: read on the rows themselves (prior: through coverCellsOf, notEvaluated and value '5,420')
    const a = storyRowsOf(plant((ps) => ps.map((p) => (p.option === 'o8' && p.role === 'item.value' ? { ...p, text: '5,420' } : p))));
    expect(a?.[6]).toEqual({ value: null, unit: null, pending: true });
    expect(a?.[7]).toEqual({ value: '5,420', unit: null, pending: false });
    // (b) o3 hidden: slot 3 has no figure, and o4 to o8 stay on their own slots
    const b = storyRowsOf(plant((ps) => ps.filter((p) => p.option !== 'o3')));
    expect(b?.[2]).toEqual({ value: null, unit: null, pending: true });
    expect([b?.[0], b?.[1], b?.[3], b?.[4], b?.[5], b?.[6], b?.[7]]).toEqual([base?.[0], base?.[1], base?.[3], base?.[4], base?.[5], base?.[6], base?.[7]]);
    // (c) the renovation state: o9 to o13 are not loader slots; o7 and o8 are on their own slots
    const view = rj('src/tests/fixtures/report-page/props/page_renovation.mobile.json').view as Json;
    const parts = ((view.sections as Json[]).find((x) => x.kind === 'summary') as Json).parts as Json[];
    const own = (o: string): unknown => parts.find((p) => p.option === o && p.role === 'item.value')?.text;
    const c = storyRowsOf(view as never);
    expect(c).toHaveLength(8);
    expect([c?.[6]?.value, c?.[7]?.value]).toEqual([own('o7'), own('o8')]);
  });
  // task-564 (MF-152 C2; PLAN-564-v2 section 5 T4): the loader slots' option ids move from code (the prior STORY_OPTION_IDS literal, ReportBinding.tsx:1172)
  // into the page table's loader rows, emitted into the slice. The rows read by the literal ids o1 to o8 here are the prior behaviour; the plant swaps o7 and o8.
  it('W4c storyRowsOf survives the move: the rows equal the rows read by the literal ids o1 to o8; a slice with o7 and o8 swapped swaps the two slots', () => {
    const s = (VIEW.sections as Json[]).find((x) => x.kind === 'summary') as Json;
    const parts = s.parts as Json[];
    const pend = (p: Json | undefined): boolean => p === undefined || p.kind === 'pending';
    const byId = ['o1', 'o2', 'o3', 'o4', 'o5', 'o6', 'o7', 'o8'].map((o) => {
      const v = parts.find((p) => p.option === o && p.role === 'item.value');
      const u = parts.find((p) => p.option === o && p.role === 'item.unit');
      return { value: pend(v) ? null : v!.text, unit: pend(u) ? null : u!.text, pending: pend(v) };
    });
    const rows = storyRowsOf(VIEW as never);
    expect(rows).toEqual(byId);
    const real = jest.requireActual('@/generated/surfaces/mobile_parcel_detail.json') as { loader?: { key: string; option: string }[] };
    const loader = [...(real.loader ?? [])];
    expect(loader).toHaveLength(8);
    [loader[6], loader[7]] = [loader[7]!, loader[6]!];
    let swapped: unknown = null;
    jest.isolateModules(() => {
      jest.doMock('@/generated/surfaces/mobile_parcel_detail.json', () => ({ ...real, loader }));
      swapped = (require('@/components/surfaces/ReportBinding') as typeof import('@/components/surfaces/ReportBinding')).storyRowsOf(VIEW as never);
    });
    expect(swapped).toEqual([...byId.slice(0, 6), byId[7], byId[6]]);
  });
  it('W9 a semi lot (and a lot with no lotForm) gets no stage: the server lines play as landed', async () => {
    fast = () => Promise.resolve(answer({ whatWeChecked: CHECKED, lotForm: { detected: 'semi_half', basis: 'o4_two_parcel_abut', unsure: false } }));
    mount();
    await tick(line(0, 0).done_ms + STEP);
    expect(screen.queryByTestId('build-animation')).toBeNull();
    expect(screen.getByText(line(0, 0).text)).toBeTruthy();
  });
  it('W12 an error mid-story: the stage goes; the server lines as far as they got, the error end area and Try again (SW-ENDING built arm)', async () => {
    report = () => Promise.reject(new ApiError(500, 'boom'));
    mount();
    await tick(8000);
    expect(screen.queryByTestId('build-animation')).toBeNull();
    expect(screen.getByTestId('report-checked-error')).toBeTruthy();
    expect(screen.getByText(line(0, 0).text)).toBeTruthy();
    expect(screen.getByTestId('report-retry')).toBeTruthy();
  });
  it('W13 the give-up at 60 s: the same ending, the stage gone and the lines kept', async () => {
    mount();
    await tick(60500);
    expect(screen.queryByTestId('build-animation')).toBeNull();
    expect(screen.getByTestId('report-checked-error')).toBeTruthy();
    expect(screen.getByText(line(0, 0).text)).toBeTruthy();
  });
  it('W14 a miss mid-story: the stage unmounts and the centred no-report screen shows', async () => {
    report = () => after(2500, MISS);
    mount();
    await tick(1000);
    expect(screen.getByTestId('build-animation')).toBeTruthy();
    await tick(2500);
    expect(screen.queryByTestId('build-animation')).toBeNull();
    expect(screen.getByTestId('report-miss')).toBeTruthy();
  });
  it('W15 Try again after the give-up: the story is over, the server lines in full with holding, no stage', async () => {
    mount();
    await tick(61000);
    fireEvent.press(screen.getByTestId('report-retry'));
    await tick(0);
    expect(screen.queryByTestId('build-animation')).toBeNull();
    expect(screen.getByTestId('report-holding')).toBeTruthy();
    const { g, l } = last();
    expect(screen.getByText(line(g, l).text)).toBeTruthy();
  });
  it('W16 a frame throw at 12 s: report-error with no stage and no lines; Try again (RR-0769 (12))', async () => {
    jest.spyOn(console, 'error').mockImplementation(() => undefined);
    const real = frameLib.frameOf;
    jest.spyOn(frameLib, 'frameOf').mockImplementation((t, ...rest) => { if (t >= 12000) throw new Error('planted'); return real(t, ...rest); });
    report = () => after(5000, PAGE);
    mount();
    await tick(11500);
    expect(screen.getByTestId('build-animation')).toBeTruthy();
    await tick(1000);
    expect(screen.queryByTestId('build-animation')).toBeNull();
    expect(screen.getByTestId('report-error')).toBeTruthy();
    expect(screen.queryByTestId('report-checked-error')).toBeNull();
    expect(screen.queryByTestId(serverLine(0, 0))).toBeNull();
    expect(screen.getByTestId('report-retry')).toBeTruthy();
    fireEvent.press(screen.getByTestId('report-retry'));
    await tick(0);
    expect(screen.getByTestId('report-page')).toBeTruthy(); // the page was in: Try again opens it, no new read
  });
  it('W17 Reduce Motion: the house at rest and the still list, no server lines beside them, View report at min_ms (task-572 C4; prior: the still cover)', async () => {
    jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled').mockResolvedValue(true);
    report = () => after(1000, PAGE);
    mount();
    await tick(500);
    // the drawing is one image node: its parts are hidden from the screen reader, so the query includes hidden elements
    expect(screen.getByTestId('build-stage', { includeHiddenElements: true })).toBeTruthy();
    expect(screen.queryByTestId('build-cover', { includeHiddenElements: true })).toBeNull();
    expect(screen.getByTestId('build-still-list', { includeHiddenElements: true })).toBeTruthy();
    expect(screen.queryByTestId(serverLine(0, 0))).toBeNull();
    expect(screen.queryByTestId('report-skip')).toBeNull(); // task-572 C6 (T27, D5): no Skip under Reduce Motion
    await tick(CHECKED.min_ms - 500 - 1000);
    expect(screen.queryByTestId('report-open')).toBeNull();
    await tick(1500);
    expect(screen.getByTestId('report-open')).toBeTruthy();
  });
  // task-572 C5 (PLAN-572-v2 T14; written here, not in reportPage.behaviour, because the story host with the closing mounts only in this file's route
  // harness; NEXT.md note): exactly one View report, in the closing, outside the stage's hidden drawing; the dates line under it; the brand line.
  it('T14 exactly one View report in the closing: its press opens the page; the dates line under it; no ancestor is one image or hides its children', async () => {
    report = () => after(5000, PAGE);
    mount();
    await tick(STORY_MS + 500);
    const open = screen.getAllByTestId('report-open');
    expect(open).toHaveLength(1);
    const closing = screen.getByTestId('build-closing');
    expect(within(closing).getByTestId('report-open')).toBeTruthy();
    expect(within(closing).getByTestId('build-close-dates').props.children).toBe(DATES.text);
    const kids = closing.children.map((c) => (typeof c === 'object' ? c.props.testID : c));
    expect(kids.indexOf('build-close-dates')).toBeGreaterThan(kids.indexOf('report-open'));
    for (let n = open[0]!.parent; n; n = n.parent) {
      expect(n.props.accessibilityRole).not.toBe('image');
      expect(n.props.accessibilityElementsHidden).not.toBe(true);
      expect(n.props.importantForAccessibility).not.toBe('no-hide-descendants');
    }
    expect(screen.getByTestId('build-stage', { includeHiddenElements: true }).findAll((n) => n.props.testID === 'report-open')).toHaveLength(0);
    fireEvent.press(open[0]!);
    await tick(0);
    expect(screen.getByTestId('report-page')).toBeTruthy();
  });
  // task-572 C6 (PLAN-572-v2 T10-T13, T40; D1, D8; written here: the route harness holds the real hook, host and stage): Skip in the top bar.
  it('T13 and T10 Skip shows from after_ms (0 here) in the top bar; pressed before the first frame it ends the story at once with no throw', async () => {
    report = () => after(5000, PAGE);
    mount();
    await tick(0);
    expect(SKIP.after_ms).toBe(0);
    const pill = screen.getByTestId('report-skip');
    expect(pill.props.accessibilityLabel).toBe(OWN['shell.skip_loading_animation']);
    expect(screen.getByText(SKIP.text)).toBeTruthy();
    fireEvent.press(pill);
    await tick(0);
    expect(screen.queryByTestId('report-skip')).toBeNull(); // gone at once (no fade, D8)
    await tick(STEP); // the first frame (this harness draws one per 250 ms): the jump, the scene at the fade's start
    const scene = () => screen.getByTestId('build-scene', { includeHiddenElements: true }).props.style.opacity as number;
    expect(scene()).toBeLessThan(1);
    await tick(STEP);
    expect(scene()).toBe(1); // faded in over close.fade (250 ms)
    expect(screen.getByTestId('build-model', { includeHiddenElements: true })).toBeTruthy(); // the end frame (frameOf at the closing mark)
    expect(screen.queryByTestId('report-open')).toBeNull(); // the page is not in yet
  });
  // task-565 C4 (plan 5.1 row 31; acceptance #11; the mock's ldUi M:7991-7994, CSS M:1573-1577): the gear is hidden while Skip takes its place, and back
  // in the bar once Skip leaves.
  it('T-U3 the gear is hidden while Skip shows and is back once Skip is pressed', async () => {
    report = () => after(5000, PAGE);
    mount();
    await tick(0);
    expect([screen.getByTestId('report-skip') !== null, screen.queryByTestId('report-gear')]).toEqual([true, null]);
    fireEvent.press(screen.getByTestId('report-skip'));
    await tick(0);
    expect([screen.queryByTestId('report-skip'), screen.getByTestId('report-gear') !== null]).toEqual([null, true]);
  });
  it('T11 Skip passes the lines minimum: at 12 s with min_ms 23 s the page in gives the closing and View report at once; with no Skip, still checking', async () => {
    report = () => after(1000, PAGE);
    mount();
    await tick(12000);
    expect(screen.queryByTestId('report-open')).toBeNull();
    expect(screen.queryByTestId('build-closing')).toBeNull();
    fireEvent.press(screen.getByTestId('report-skip'));
    await tick(STEP * 2);
    expect(screen.queryByTestId('report-skip')).toBeNull();
    expect(screen.getByTestId('build-closing')).toBeTruthy();
    expect(screen.getAllByTestId('report-open')).toHaveLength(1);
  });
  it('T12 Skip with the page not in: the end frame holds with the holding end area, no closing, no View report, no throw; the closing starts when the page arrives', async () => {
    report = () => after(20000, PAGE);
    mount();
    await tick(3000);
    fireEvent.press(screen.getByTestId('report-skip'));
    await tick(STEP * 2);
    expect(screen.getByTestId('build-model', { includeHiddenElements: true })).toBeTruthy();
    expect(screen.getByTestId('report-holding')).toBeTruthy();
    expect(screen.queryByTestId('build-closing')).toBeNull();
    expect(screen.queryByTestId('report-open')).toBeNull();
    await tick(17500);
    expect(screen.getByTestId('build-closing')).toBeTruthy();
    expect(screen.getAllByTestId('report-open')).toHaveLength(1);
  });
  // review#1 (acceptance 10, T13): the pill waits for the server's after_ms; 3,000 here: none at 2.5 s, the pill at 3 s
  it('T13 a non-zero after_ms: no pill before it, the pill from it', async () => {
    fast = () => Promise.resolve(answer({ whatWeChecked: { ...CHECKED, skip: { ...SKIP, after_ms: 3000 } }, lotForm: DETACHED }));
    report = () => after(20000, PAGE);
    mount();
    await tick(2500);
    expect(screen.getByTestId('build-animation')).toBeTruthy();
    expect(screen.queryByTestId('report-skip')).toBeNull();
    await tick(750);
    expect(screen.getByTestId('report-skip')).toBeTruthy();
  });
  it('T13 the pill leaves at the closing mark with no press', async () => {
    report = () => after(5000, PAGE);
    mount();
    await tick(STORY_MS - 1000);
    expect(screen.getByTestId('report-skip')).toBeTruthy();
    await tick(1500);
    expect(screen.queryByTestId('report-skip')).toBeNull();
  });
  it('T40 Skip survives reopening the lot on the same mark: the remount starts skipped (no pill, the end frame), and takes the closing when the page is in', async () => {
    report = () => after(20000, PAGE);
    const first = mount();
    await tick(2000);
    fireEvent.press(screen.getByTestId('report-skip'));
    await tick(STEP);
    first.unmount();
    mount();
    await tick(STEP);
    expect(screen.queryByTestId('report-skip')).toBeNull();
    expect(screen.getByTestId('build-model', { includeHiddenElements: true })).toBeTruthy();
    expect(screen.getByTestId('report-holding')).toBeTruthy();
  });
  it('W17b a Reduce Motion flip mid-story keeps the latched gate: View report still waits for the story', async () => {
    let flip: ((on: boolean) => void) | null = null;
    jest.spyOn(AccessibilityInfo, 'addEventListener').mockImplementation(((_: string, h: (on: boolean) => void) => { flip = h; return { remove: jest.fn() }; }) as never);
    report = () => after(1000, PAGE);
    mount();
    await tick(5000);
    await act(async () => { flip?.(true); });
    await tick(CHECKED.min_ms);
    expect(screen.queryByTestId('report-open')).toBeNull();
    await tick(STORY_MS - CHECKED.min_ms - 5000 + 500);
    expect(screen.getByTestId('report-open')).toBeTruthy();
  });
  it('W18 the ready sentence is announced once at ready for a story lot (RR-0771 A); the drawing carries the one label build.a11y', async () => {
    const announce = jest.spyOn(AccessibilityInfo, 'announceForAccessibility').mockImplementation(() => undefined);
    announce.mockClear(); // the jest setup mock keeps the calls of earlier cases (W17, W17b announce too)
    report = () => after(5000, PAGE);
    mount();
    await tick(1000);
    expect(screen.getByTestId('build-animation').props.accessibilityLabel).toBe(OWN['build.a11y']);
    await tick(STORY_MS);
    expect(announce.mock.calls).toEqual([[CHECKED.summary]]);
  });
});

// task-126 (C1, plan section 5 P3 to P12; RR-0485 item 5, "Always - except for a tracked/stored lot or one that has previously been opened"; dated
// 2026-12-22): a page the fast read finds is stored stale, so the report read always follows and fills the pictures the fast read skips (lookup-flow.ts
// reads no pictures on the fast read). Every page here spreads the golden VIEW (plan fold F18), never an inline page shape.
describe('task-126 the pictures on the first open of a stored lot', () => {
  const IMG = { asset_id: '00000000-0000-4000-8000-000000000001', alt: 'Option 1 main', caption: 'Not from a survey. Illustrative.', src: 'https://store.test/o1.png', expires_at: '2099-01-01T00:00:00.000Z' };
  const STORED = answer({ page: VIEW }); // the fast read's stored page: no pictures
  const FULL = answer({ page: { ...VIEW, images: { o1: IMG } } }); // the report read's page: the pictures signed
  // the drawn Image carries its source as a list of one { uri, cacheKey } (ReportPageHost sourceOf), the uri being the signed link
  const srcOf = (): string | undefined => (screen.getByTestId('report-o1-image').props as { source: { uri: string }[] }).source[0]?.uri;
  it('P3 the fast read returns a stored page with no images: the report read is sent and the page gains its pictures', async () => {
    fast = () => Promise.resolve(STORED);
    report = () => after(1000, FULL);
    mount();
    await tick(0);
    expect(screen.getByTestId('report-page')).toBeTruthy();
    expect(screen.queryByTestId('report-o1-image')).toBeNull();
    await tick(1500);
    expect(calls).toEqual({ fast: 1, report: 1 });
    expect(srcOf()).toBe(IMG.src);
  });
  it('P4 the stored fast page is drawn before the report read lands', async () => {
    fast = () => Promise.resolve(STORED);
    mount();
    await tick(500);
    expect(calls).toEqual({ fast: 1, report: 1 });
    expect(screen.getByTestId('report-page')).toBeTruthy();
  });
  // task-565 (MF-153 C2, dated 2026-12-23; plan C2 re-pin of P4, K6): when the report read lands on the stored fast page, the open panel, the shown option (its
  // picture in the picture card) and the card height of the first draw persist: no remount.
  it('P4b the report read landing on the stored fast page keeps the open panel, the shown option and the card height', async () => {
    fast = () => Promise.resolve(STORED);
    report = () => after(1000, FULL);
    mount();
    await tick(500);
    const card = (): { height?: unknown } => StyleSheet.flatten(screen.getByTestId('report-card').props.style) as { height?: unknown };
    const h = card().height;
    fireEvent.press(screen.getByTestId('report-o1-size-open'));
    expect(screen.getByTestId('report-o1-size-panel')).toBeTruthy();
    await tick(1500);
    expect(calls).toEqual({ fast: 1, report: 1 });
    expect(srcOf()).toBe(IMG.src);
    expect(within(screen.getByTestId('report-card')).getByTestId('report-o1-image')).toBeTruthy();
    expect([screen.getByTestId('report-o1-size-panel') !== null, card().height]).toEqual([true, h]);
  });
  it('P5 the report read fails (500) after a stored fast page: the page stays, no wall and no error screen', async () => {
    fast = () => Promise.resolve(STORED);
    report = () => Promise.reject(new ApiError(500, 'boom'));
    mount();
    await tick(8000);
    expect(calls.report).toBe(4);
    expect(screen.getByTestId('report-page')).toBeTruthy();
    expect(screen.queryByText(LIFE.error!)).toBeNull();
    expect(screen.queryByTestId('parcel-wall-limit')).toBeNull();
  });
  it('P5b a 429 on the report read after a stored fast page: the page stays drawn and the read is not retried', async () => {
    fast = () => Promise.resolve(STORED);
    report = () => Promise.reject(new RateLimitError(30));
    mount();
    await tick(8000);
    expect(calls.report).toBe(1);
    expect(screen.getByTestId('report-page')).toBeTruthy();
    expect(screen.queryByText(LIFE.error!)).toBeNull();
  });
  it('P6 a lot opened before on this phone sends no fast read and skips the lines (RR-0485 item 5)', async () => {
    client.setQueryData(['parcel-lookup', 'PIN-777'], FULL.data); // the earlier open's report read, fresh
    mount();
    await tick(500);
    expect(calls).toEqual({ fast: 0, report: 0 });
    expect(screen.queryByText(OWN['checks.label']!)).toBeNull();
    expect(screen.getByTestId('report-page')).toBeTruthy();
  });
  it('P7 a seeded answered lot sends no second fast read and exactly one report read; the seed page draws first, with no check lines', async () => {
    storeAnsweredLookup(client, 'PIN-777', STORED.data as never, 'yes');
    report = () => after(1000, FULL);
    mount();
    await tick(0);
    expect(screen.getByTestId('report-page')).toBeTruthy();
    expect(screen.queryByText(OWN['checks.label']!)).toBeNull();
    await tick(1500);
    expect(calls).toEqual({ fast: 0, report: 1 });
    expect(srcOf()).toBe(IMG.src);
    useSemiAnswersStore.getState().reset();
  });
  it('P8 a fast read with no page keeps today\'s order: the report read only after the fast read settles, and the lines play', async () => {
    fast = () => after(1000, FAST);
    mount();
    await tick(500);
    expect(calls).toEqual({ fast: 1, report: 0 });
    await tick(1000);
    expect(calls).toEqual({ fast: 1, report: 1 });
    expect(screen.getByText(OWN['checks.label']!)).toBeTruthy();
  });
  it('P9 the stored fast page carries a lapsed picture link: after the report read lands the picture carries the fresh link', async () => {
    fast = () => Promise.resolve(answer({ page: { ...VIEW, images: { o1: { ...IMG, src: 'https://store.test/o1-old.png', expires_at: '2000-01-01T00:00:00.000Z' } } } }));
    report = () => after(1000, FULL);
    mount();
    await tick(0);
    expect(screen.queryByTestId('report-o1-image')).toBeNull(); // liveDataOf drops the lapsed link
    await tick(1500);
    expect(srcOf()).toBe(IMG.src);
  });
  it('P11 a fast read returns a page and the report read then answers page null: the screen ends on the miss screen', async () => {
    fast = () => Promise.resolve(STORED);
    report = () => after(1000, MISS);
    mount();
    await tick(1500);
    expect(screen.getByText(LIFE.miss!)).toBeTruthy();
    expect(screen.queryByTestId('report-page')).toBeNull();
  });
  it('P11 with the page on screen (opened true): the report read answering page null still ends on the miss screen', async () => {
    fast = () => Promise.resolve(answer({ page: VIEW, whatWeChecked: CHECKED }));
    report = () => after(CHECKED.min_ms + 3000, MISS);
    mount();
    await tick(CHECKED.min_ms + 500);
    fireEvent.press(screen.getByTestId('report-open'));
    await tick(0);
    expect(screen.getByTestId('report-page')).toBeTruthy();
    await tick(3000);
    expect(screen.getByText(LIFE.miss!)).toBeTruthy();
  });
  it('P12 the lot of C12 stored, seeded through storeAnsweredLookup (stale): one report read, with semi=answered', async () => {
    mockParams = { parcelId: 'PIN-777', semi: 'answered' };
    storeAnsweredLookup(client, 'PIN-777', STORED.data as never, 'yes');
    report = () => after(100, FULL);
    mount();
    await tick(500);
    expect(calls).toEqual({ fast: 0, report: 1 });
    const urls = mockFetch.mock.calls.map((c) => String(c[0])).filter((u) => u.startsWith('/api/parcels/lookup'));
    expect(urls).toEqual(['/api/parcels/lookup?parcelId=PIN-777&semi=answered']);
    useSemiAnswersStore.getState().reset();
  });
});

// task-574 C4 (MF-161, plan A10; T19, T20): the host hands the checked view's lot to the stage; a checked view without lot draws interior, no lane.
describe('task-574 the host hands the lot to the stage', () => {
  jest.setTimeout(60000);
  beforeEach(() => {
    jest.spyOn(global, 'requestAnimationFrame').mockImplementation((cb) => setTimeout(() => cb(Date.now()), STEP) as unknown as number);
    jest.spyOn(global, 'cancelAnimationFrame').mockImplementation((h) => clearTimeout(h as unknown as ReturnType<typeof setTimeout>));
  });
  it('T19 the host hands checked.lot to the stage; a checked view without lot draws interior, no lane', async () => {
    const frame = jest.spyOn(frameLib, 'frameOf');
    fast = () => Promise.resolve(FAST_STORY);
    mount();
    await tick(1500);
    expect(screen.getByTestId('build-animation')).toBeTruthy();
    expect(frame.mock.calls.at(-1)?.[4]).toEqual({ corner: false, lane: false });
    screen.unmount();
    fast = () => Promise.resolve(answer({ whatWeChecked: { ...CHECKED, lot: { corner: false, lane: true } }, lotForm: DETACHED }));
    mount();
    await tick(1500);
    expect(frame.mock.calls.at(-1)?.[4]).toEqual({ corner: false, lane: true });
  });
  it('T20 a corner lot\'s loader draws the corner city layer through the host', async () => {
    fast = () => Promise.resolve(answer({ whatWeChecked: { ...CHECKED, lot: { corner: true, lane: null } }, lotForm: DETACHED }));
    mount();
    await tick(1500);
    const cityNode = () => String(screen.getByTestId('build-city', { includeHiddenElements: true }).props.xml); // the drawing is hidden from the screen reader (one image)
    expect(cityNode()).toBe(frameLib.cityXmlOf({ corner: true, lane: false }));
    expect(cityNode()).not.toBe(frameLib.cityXmlOf(frameLib.INTERIOR));
  });
});
