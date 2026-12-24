// SPEC LINK: docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-33 (one render smoke per archetype per platform), FE-31;
//            docs/specs/03-mobile/99_mobile_state_architecture.md §6.5 (a redirect fires on the first settled data only);
//            docs/specs/03-mobile/100_mobile_parcel_cost_tool.md §4 (dated note 2026-11-13, SEMI-B); docs/specs/01-pipeline/78_optimal_lot_configuration.md O-4.
//
// SEMI-B · the one-question page rendered for real (operator "semi ask a", 2026-11-13: ask ONLY in the unsure band; "Is this house one half of a
// semi-detached pair?" with three answers). The real mounts with a mocked useParcelLookup and expo-router:
//   - the question page: exactly three answers, nothing selected at open, no Continue (task-480: a tap moves on), each answer opens the report
//     with the right route param (not sure sends no override), a lot that is not unsure goes straight to the report, a settled redirect fires once;
//   - the report mount: an unsure lot replaces the route with the question ONCE, a `semi` param or an older server (no block) never redirects.
// eslint-disable-next-line @typescript-eslint/no-require-imports
require('react-native-css-interop/test');
import * as React from 'react';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { SEMI_CONTINUE_WAIT_MS } from '@/lib/semiQuestion';

// task-556 (MF-144 C2 follow-up, dated 2026-12-21): the route now calls the house-details hook (apiClient and the error reporter behind it); a test-only mock.
jest.mock('@/hooks/useHouseDetails', () => ({ useHouseDetails: () => jest.fn() }));
jest.mock('react-native-safe-area-context', () => {
  const { View } = jest.requireActual('react-native');
  return { SafeAreaView: View, useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }) };
});
const mockPush = jest.fn();
const mockReplace = jest.fn();
const mockBack = jest.fn();
let mockCanGoBack = true;
let mockParams: { parcelId?: string; semi?: string; addr?: string } = {};
jest.mock('expo-router', () => ({ useRouter: () => ({ push: mockPush, replace: mockReplace, back: mockBack, canGoBack: () => mockCanGoBack }), useLocalSearchParams: () => mockParams }));
type Hook = { data?: unknown; isFetching: boolean; isError?: boolean; error: unknown; refetch: jest.Mock };
let mockHook: Hook = { data: undefined, isFetching: false, error: null, refetch: jest.fn() };
const mockCalls: Array<string | undefined> = [];
const mockFetchLookup = jest.fn();
// FIX.SEMI (task-373, D5): the answered lookup (task-480: run by the tap, the fast answered read) runs through the mutation hook useAnswerParcelLookup (Spec 99 99:219); here its mutateAsync is the same bounded wait over
// the same mocked fetch (the real boundedWait), so every case below asserts what it asserted before.
const mockAnswerCalls: string[] = [];
// SRCH.SEMI stage 2 (task-319): the answered lookup is stored for the report (task-480 commit 2: useStoreAnsweredLookup seeds the checking read and, with
// a page, the report's own entry; prior: useSetParcelLookup, the report entry only).
const mockStore = jest.fn();
// task-480 commit 2 (round 3 fold 2): the tap calls lightImpact and a failed answered read calls errorNotification (mobile/src/lib/haptics.ts).
const mockLight = jest.fn();
const mockErrorHaptic = jest.fn();
jest.mock('@/lib/haptics', () => ({ lightImpact: () => mockLight(), errorNotification: () => mockErrorHaptic() }));
// task-565 (MF-153 C2, dated 2026-12-23; grounder ruling G-C2-reduce-motion, option B): + useReduceMotionRead (settled, off), the read the host frame (useReportShell) gates the card ease on.
jest.mock('@/hooks/useParcelLookup', () => {
  class ParcelLookupSchemaError extends Error {}
  const { boundedWait, SEMI_CONTINUE_WAIT_MS } = jest.requireActual('@/lib/semiQuestion');
  return { ParcelLookupSchemaError, useAnswerParcelLookup: () => ({ mutateAsync: (parcelId: string) => { mockAnswerCalls.push(parcelId); return boundedWait(mockFetchLookup({ parcelId, semi: 'answered', fast: '1' }), SEMI_CONTINUE_WAIT_MS); } }), fetchParcelLookup: (...a: unknown[]) => mockFetchLookup(...a), useParcelLookup: (id: string | undefined) => { mockCalls.push(id); return mockHook; }, useReportScreen: (id: string | undefined) => { mockCalls.push(id); return { ...{ checked: null, elapsedMs: 0, lineElapsedMs: 0, gaveUp: false, answeredThisVisit: true, opened: false, linesFull: false, open: jest.fn(), retry: jest.fn(), address: null, isError: false, isFetching: false, error: null }, ...mockHook }; }, // task-267: the report route reads useReportScreen
 useReduceMotionRead: () => ({ on: false, settled: true }), useStoreAnsweredLookup: () => (id: string, result: unknown, answer: unknown) => mockStore(id, result, answer), useParcelEntitlement: () => ({ data: undefined, isFetching: false, isError: false }) }; // task-452: the report route reads the entitlement through useWallState
});
jest.mock('@/hooks/useTrackedLots', () => ({ useTrackedLots: () => ({ data: undefined }), useTrackedLotWrites: () => ({ track: jest.fn(), remove: jest.fn() }), useHeart: () => null })); // task-269 M6 (D-90): the route's Track this lot
jest.mock('@/components/surfaces/ReportPageHost', () => {
  const { View } = jest.requireActual('react-native');
  const R = jest.requireActual('react');
  return { ReportPageHost: () => R.createElement(View, { testID: 'report-host' }) };
});

// eslint-disable-next-line @typescript-eslint/no-require-imports
const Question = require('../app/(app)/parcel-tool/semi-question').default as React.ComponentType;
// eslint-disable-next-line @typescript-eslint/no-require-imports
const Report = require('../app/(app)/parcel-tool/[parcelId]').default as React.ComponentType;

const form = (unsure: boolean) => ({ detected: 'semi_half', basis: 'doubt_multi_parcel_abut', unsure });
const data = (lotForm?: unknown) => ({ match: { parcelId: 'PCL-S1', matchType: 'exact', address: '5 Elm St' }, candidates: [], warnings: [], parcel: null, page: null, ...(lotForm === undefined ? {} : { lotForm }) });

beforeEach(() => {
  mockPush.mockClear(); mockReplace.mockClear(); mockBack.mockClear(); mockCanGoBack = true;
  mockCalls.length = 0; mockAnswerCalls.length = 0;
  mockFetchLookup.mockReset(); mockStore.mockReset(); mockLight.mockReset(); mockErrorHaptic.mockReset();
  mockFetchLookup.mockResolvedValue(data(form(true)));
  mockParams = { parcelId: 'PCL-S1' };
  mockHook = { data: undefined, isFetching: false, error: null, refetch: jest.fn() };
});

describe('the question page (semi-question.tsx)', () => {
  // task-480 commit 2 (item 9; WALK:4, MD:2677 RR-0516 "1 y", RR-0577 Q3 "proposed - accepted"): no Continue. A tap sets the answer and runs the answered
  // lookup; the latch ignores a second tap; a failure shows the built error with Try again, which clears it and shows the question again. Prior cases
  // (kept in history): "Continue disabled until one is chosen", "Continue fetches the lookup with semi=answered", "a double press while the fetch runs".
  it('asks the ruled question with exactly three answers; reads the report query; nothing selected; no Continue on the page', () => {
    mockHook = { ...mockHook, data: data(form(true)) };
    render(<Question />);
    expect(mockCalls.at(-1)).toBe('PCL-S1');
    expect(screen.getByText('Is this a semi?')).toBeTruthy();
    expect(screen.getByText('Yes')).toBeTruthy();
    expect(screen.getByText('No')).toBeTruthy();
    expect(screen.getByText('Not sure')).toBeTruthy();
    expect(screen.getAllByRole('radio')).toHaveLength(3);
    expect(screen.getAllByRole('radio').filter((n) => n.props.accessibilityState?.checked === true)).toHaveLength(0);
    expect(screen.queryByTestId('parcel-semi-continue')).toBeNull();
    expect(screen.queryByText('Continue')).toBeNull();
    expect(mockReplace).not.toHaveBeenCalled();
  });
  // task-480 commit 4 (item 11; round 3 fold 5): a typed address goes through the semi page to the report bar title: the page shows addr in its bar
  // and the tap opens the report with it.
  it('task-480: with an addr param the bar shows it and the tap opens the report carrying it', async () => {
    mockParams = { parcelId: 'PCL-S1', addr: '7 Typed Ave' };
    mockHook = { ...mockHook, data: data(form(true)) };
    render(<Question />);
    expect(screen.getByText('7 Typed Ave')).toBeTruthy();
    expect(screen.queryByText('5 Elm St')).toBeNull();
    fireEvent.press(screen.getByTestId('parcel-semi-answer-no'));
    await waitFor(() => expect(mockReplace.mock.calls).toEqual([['/(app)/parcel-tool/PCL-S1?semi=answered&lotFormOverride=detached&addr=7%20Typed%20Ave']]));
  });
  it('the top bar carries the lot address beside Back', () => {
    mockHook = { ...mockHook, data: data(form(true)) };
    render(<Question />);
    expect(screen.getByTestId('parcel-semi-title')).toBeTruthy();
    expect(screen.getByText('5 Elm St')).toBeTruthy();
    expect(screen.getByTestId('parcel-semi-back')).toBeTruthy();
  });
  it.each([
    ['yes', '/(app)/parcel-tool/PCL-S1?semi=answered&lotFormOverride=semi_half'],
    ['no', '/(app)/parcel-tool/PCL-S1?semi=answered&lotFormOverride=detached'],
    ['not_sure', '/(app)/parcel-tool/PCL-S1?semi=answered'],
  ])('answer %s: one tap selects it, runs the fast answered lookup once, stores it, then opens the report once', async (answer, route) => {
    mockHook = { ...mockHook, data: data(form(true)) };
    render(<Question />);
    fireEvent.press(screen.getByTestId(`parcel-semi-answer-${answer}`));
    expect(screen.getByTestId(`parcel-semi-answer-${answer}`).props.accessibilityState).toMatchObject({ checked: true });
    expect(mockLight).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(mockReplace.mock.calls).toEqual([[route]]));
    expect(mockFetchLookup.mock.calls).toEqual([[{ parcelId: 'PCL-S1', semi: 'answered', fast: '1' }]]);
    // task-480 commit 3 (item 10): the answer is stored with the read, only on success (the one writer of semiAnswersStore).
    expect(mockStore.mock.calls).toEqual([['PCL-S1', data(form(true)), answer]]);
    expect(mockPush).not.toHaveBeenCalled();
    expect(mockErrorHaptic).not.toHaveBeenCalled();
  });
  it('FIX.SEMI (task-373, D5): the tap asks the answered lookup of the mutation hook, once, with the page id; the page imports no raw fetch of its own', async () => {
    mockHook = { ...mockHook, data: data(form(true)) };
    render(<Question />);
    fireEvent.press(screen.getByTestId('parcel-semi-answer-no'));
    await waitFor(() => expect(mockReplace).toHaveBeenCalledTimes(1));
    expect(mockAnswerCalls).toEqual(['PCL-S1']);
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const src = (require('node:fs') as typeof import('node:fs')).readFileSync(`${__dirname}/../app/(app)/parcel-tool/semi-question.tsx`, 'utf8');
    expect(src).not.toMatch(/fetchParcelLookup/);
  });
  it('a second tap while the lookup runs is ignored: one fetch, one replace, the first answer stays selected', async () => {
    let done: (v: unknown) => void = () => undefined;
    mockFetchLookup.mockReturnValue(new Promise((r) => { done = r; }));
    mockHook = { ...mockHook, data: data(form(true)) };
    render(<Question />);
    fireEvent.press(screen.getByTestId('parcel-semi-answer-yes'));
    fireEvent.press(screen.getByTestId('parcel-semi-answer-no'));
    fireEvent.press(screen.getByTestId('parcel-semi-answer-yes'));
    expect(screen.getByTestId('parcel-semi-answer-yes').props.accessibilityState).toMatchObject({ checked: true });
    expect(screen.getByTestId('parcel-semi-answer-no').props.accessibilityState).toMatchObject({ checked: false });
    await act(async () => { done(data(form(true))); });
    await waitFor(() => expect(mockReplace).toHaveBeenCalledTimes(1));
    expect(mockFetchLookup).toHaveBeenCalledTimes(1);
    expect(mockReplace.mock.calls).toEqual([['/(app)/parcel-tool/PCL-S1?semi=answered&lotFormOverride=semi_half']]);
  });
  it('a screen whose effects ran cleanup and then again (Fast Refresh, StrictMode) still opens the report after the lookup resolves', async () => {
    mockHook = { ...mockHook, data: data(form(true)) };
    render(<React.StrictMode><Question /></React.StrictMode>);
    fireEvent.press(screen.getByTestId('parcel-semi-answer-no'));
    await waitFor(() => expect(mockReplace.mock.calls).toEqual([['/(app)/parcel-tool/PCL-S1?semi=answered&lotFormOverride=detached']]));
  });
  it('leaving the page while the lookup runs opens nothing and stores nothing', async () => {
    let done: (v: unknown) => void = () => undefined;
    mockFetchLookup.mockReturnValue(new Promise((r) => { done = r; }));
    mockHook = { ...mockHook, data: data(form(true)) };
    const view = render(<Question />);
    fireEvent.press(screen.getByTestId('parcel-semi-answer-yes'));
    view.unmount();
    await act(async () => { done(data(form(true))); });
    expect(mockReplace).not.toHaveBeenCalled();
    expect(mockStore).not.toHaveBeenCalled();
  });
  it('an empty parcel id never calls the lookup and never navigates', async () => {
    mockParams = {};
    mockHook = { ...mockHook, data: data(form(true)) };
    render(<Question />);
    fireEvent.press(screen.getByTestId('parcel-semi-answer-yes'));
    await act(async () => { await Promise.resolve(); });
    expect(mockFetchLookup).not.toHaveBeenCalled();
    expect(mockReplace).not.toHaveBeenCalled();
  });
  it('a tap whose lookup never settles ends in the built error state after the bounded wait; Try again shows the question and the next tap works', async () => {
    jest.useFakeTimers();
    try {
      mockFetchLookup.mockReturnValueOnce(new Promise(() => undefined));
      mockHook = { ...mockHook, data: data(form(true)) };
      render(<Question />);
      fireEvent.press(screen.getByTestId('parcel-semi-answer-yes'));
      await act(async () => { jest.advanceTimersByTime(SEMI_CONTINUE_WAIT_MS - 1); });
      expect(screen.queryByText('Couldn’t reach the lot service. Check your connection and try again.')).toBeNull();
      await act(async () => { jest.advanceTimersByTime(1); });
      expect(screen.getByText('Couldn’t reach the lot service. Check your connection and try again.')).toBeTruthy();
      expect(mockReplace).not.toHaveBeenCalled();
      fireEvent.press(screen.getByTestId('parcel-semi-retry'));
      expect(screen.getByText('Is this a semi?')).toBeTruthy();
      fireEvent.press(screen.getByTestId('parcel-semi-answer-yes'));
      await waitFor(() => expect(mockReplace.mock.calls).toEqual([['/(app)/parcel-tool/PCL-S1?semi=answered&lotFormOverride=semi_half']]));
      expect(mockFetchLookup).toHaveBeenCalledTimes(2);
    } finally {
      jest.useRealTimers();
    }
  });
  it('a failed tap shows the built error state with Try again and the error haptic, does not navigate or store; Try again shows the question again', async () => {
    mockFetchLookup.mockRejectedValue(new Error('boom'));
    mockHook = { ...mockHook, data: data(form(true)) };
    render(<Question />);
    fireEvent.press(screen.getByTestId('parcel-semi-answer-no'));
    await waitFor(() => expect(screen.getByText('Couldn’t reach the lot service. Check your connection and try again.')).toBeTruthy());
    expect(mockErrorHaptic).toHaveBeenCalledTimes(1);
    expect(mockReplace).not.toHaveBeenCalled();
    expect(mockStore).not.toHaveBeenCalled();
    fireEvent.press(screen.getByTestId('parcel-semi-retry'));
    expect(mockHook.refetch).not.toHaveBeenCalled();
    expect(screen.getByText('Is this a semi?')).toBeTruthy();
    expect(screen.getAllByRole('radio')).toHaveLength(3);
  });
  it('a lot that is not unsure goes straight to the report, once, on settled data only', () => {
    mockHook = { ...mockHook, data: data(form(false)), isFetching: true };
    const view = render(<Question />);
    expect(mockReplace).not.toHaveBeenCalled();
    mockHook = { ...mockHook, isFetching: false };
    view.rerender(<Question />);
    view.rerender(<Question />);
    expect(mockReplace.mock.calls).toEqual([['/(app)/parcel-tool/PCL-S1']]);
  });
  it('an older server (no lotForm) goes straight to the report', () => {
    mockHook = { ...mockHook, data: data() };
    render(<Question />);
    expect(mockReplace.mock.calls).toEqual([['/(app)/parcel-tool/PCL-S1']]);
  });
  it('the back button goes back with history, else to the Lookup route', () => {
    mockHook = { ...mockHook, data: data(form(true)) };
    const view = render(<Question />);
    fireEvent.press(screen.getByTestId('parcel-semi-back'));
    expect(mockBack).toHaveBeenCalledTimes(1);
    mockCanGoBack = false;
    view.rerender(<Question />);
    fireEvent.press(screen.getByTestId('parcel-semi-back'));
    expect(mockReplace.mock.calls).toEqual([['/(app)/parcel-tool']]);
  });
  it('task-450 AC5 (V5): opened cold and offline (no data, not fetching, no error) the page shows loading and does not redirect', () => {
    mockHook = { ...mockHook, data: undefined, isFetching: false, error: null };
    const view = render(<Question />);
    expect(mockReplace).not.toHaveBeenCalled();
    expect(screen.getByText('Searching')).toBeTruthy();
    mockHook = { ...mockHook, isFetching: true };
    view.rerender(<Question />);
    expect(mockReplace).not.toHaveBeenCalled();
    expect(screen.getByText('Searching')).toBeTruthy();
    mockHook = { ...mockHook, isFetching: false };
    view.rerender(<Question />);
    expect(mockReplace).not.toHaveBeenCalled();
  });
  it('task-450 AC5 (V5): an empty parcel id with no data still goes to the Lookup route', () => {
    mockParams = {};
    mockHook = { ...mockHook, data: undefined, isFetching: false, error: null };
    render(<Question />);
    expect(mockReplace.mock.calls).toEqual([['/(app)/parcel-tool']]);
  });
  it('an error shows its notice and Retry refetches', () => {
    mockHook = { ...mockHook, error: new Error('boom') };
    render(<Question />);
    expect(screen.getByText('Couldn’t reach the lot service. Check your connection and try again.')).toBeTruthy();
    fireEvent.press(screen.getByTestId('parcel-semi-retry'));
    expect(mockHook.refetch).toHaveBeenCalledTimes(1);
  });
  // task-457 AC1 (RR-0456 Q4, MORNING-DECISIONS.md:2362 "Q4 add a limit"): the opening wait is bounded by the page's own wait limit (continue_wait_ms).
  it('task-457 AC1: opened with no connection, the page stops waiting after the limit and shows the could-not-load message with Try again; Try again fetches again and waits again', async () => {
    jest.useFakeTimers();
    try {
      mockHook = { ...mockHook, data: undefined, isFetching: false, error: null };
      render(<Question />);
      await act(async () => { jest.advanceTimersByTime(SEMI_CONTINUE_WAIT_MS - 1); });
      expect(screen.getByText('Searching')).toBeTruthy();
      expect(screen.queryByText('Couldn’t reach the lot service. Check your connection and try again.')).toBeNull();
      await act(async () => { jest.advanceTimersByTime(1); });
      expect(screen.getByText('Couldn’t reach the lot service. Check your connection and try again.')).toBeTruthy();
      expect(screen.queryByText('Searching')).toBeNull();
      expect(mockReplace).not.toHaveBeenCalled();
      fireEvent.press(screen.getByTestId('parcel-semi-retry'));
      expect(mockHook.refetch).toHaveBeenCalledTimes(1);
      expect(screen.getByText('Searching')).toBeTruthy();
      await act(async () => { jest.advanceTimersByTime(SEMI_CONTINUE_WAIT_MS); });
      expect(screen.getByText('Couldn’t reach the lot service. Check your connection and try again.')).toBeTruthy();
    } finally {
      jest.useRealTimers();
    }
  });
  it('task-457: data arriving after the limit opens the question', async () => {
    jest.useFakeTimers();
    try {
      mockHook = { ...mockHook, data: undefined, isFetching: false, error: null };
      const view = render(<Question />);
      await act(async () => { jest.advanceTimersByTime(SEMI_CONTINUE_WAIT_MS); });
      expect(screen.getByText('Couldn’t reach the lot service. Check your connection and try again.')).toBeTruthy();
      mockHook = { ...mockHook, data: data(form(true)) };
      view.rerender(<Question />);
      expect(screen.getByText('Is this a semi?')).toBeTruthy(); // task-465 (RR-0485): the ruled question
      expect(screen.queryByText('Couldn’t reach the lot service. Check your connection and try again.')).toBeNull();
    } finally {
      jest.useRealTimers();
    }
  });
});

describe('the report mount (the redirect)', () => {
  it('an unsure lot replaces the route with the question once, on the first settled data', () => {
    mockHook = { ...mockHook, data: data(form(true)), isFetching: true };
    const view = render(<Report />);
    expect(mockReplace).not.toHaveBeenCalled();
    mockHook = { ...mockHook, isFetching: false };
    view.rerender(<Report />);
    view.rerender(<Report />);
    expect(mockReplace.mock.calls).toEqual([['/(app)/parcel-tool/semi-question?parcelId=PCL-S1']]);
  });
  it('a `semi` param (answered) never asks again', () => {
    mockParams = { parcelId: 'PCL-S1', semi: 'answered' };
    mockHook = { ...mockHook, data: data(form(true)) };
    render(<Report />);
    expect(mockReplace).not.toHaveBeenCalled();
  });
  it('a clear lot, an older server (no block) and a null block never redirect', () => {
    for (const d of [data(form(false)), data(), data(null)]) {
      mockReplace.mockClear();
      mockHook = { ...mockHook, data: d };
      const view = render(<Report />);
      expect(mockReplace).not.toHaveBeenCalled();
      view.unmount();
    }
  });
});
