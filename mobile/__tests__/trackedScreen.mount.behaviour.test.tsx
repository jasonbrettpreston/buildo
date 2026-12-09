// SPEC LINK: docs/specs/03-mobile/100_mobile_parcel_cost_tool.md §4 (Tracked Lots), docs/specs/03-mobile/98_mobile_testing_protocol.md (behaviour tests),
//            docs/specs/03-mobile/99_mobile_state_architecture.md §4 B1 (['parcel-tracked']) and §6.5 (state from data and settled status),
//            docs/specs/02-web-admin/136_mcfrontend_handbook.md fe.36 (a row is a route), fe.54 (a visible state for every failure).
//
// task-531 C2 (PLAN-531-v3 section 4, T6; RR-0965 "Let's just build the page in the small pages. We can correct it later - now nothing happens and nothing
// loads", RR-0914) · the REAL Tracked Lots screen (mobile/app/(app)/parcel-tool/tracked.tsx) with the REAL useTrackedLots and a QueryClient; only
// fetchWithAuth, the auth store, expo-router, Sentry and the safe area are mocked. It proves the page loads and draws:
//   M1 with a token, one GET of /api/parcels/tracked and the boxes drawn as T3 row 0 (with a plant twin of its row reader, added by the route ruling R531);
//   M2 a box press pushes /(app)/parcel-tool/<id>;
//   M3 no token, no GET, the Loading state;
//   M4 a 500 draws the error line and Try again; the press sends one more GET, whose 200 draws the boxes (the hook's own retries of the 500 come first);
//   M5 an empty list draws the empty page; Search an address navigates to Lookup.
// M2 to M5 each have a plant twin in this file: the same check run in memory against a wrong value (another lot's route, a token present, a second answer
// of 500, a list with one lot) must fail, so each check is shown able to fail. No scratch copy of the repo.
require('react-native-css-interop/test');
import * as React from 'react';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

jest.mock('react-native-safe-area-context', () => {
  const { View } = jest.requireActual('react-native');
  return { SafeAreaView: View, useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }) };
});
jest.mock('@sentry/react-native', () => ({ captureException: jest.fn(), addBreadcrumb: jest.fn() }));
const mockRouter = { push: jest.fn(), navigate: jest.fn(), back: jest.fn(), replace: jest.fn() };
jest.mock('expo-router', () => ({ useRouter: () => mockRouter }));
const mockFetch = jest.fn();
jest.mock('@/lib/apiClient', () => ({ fetchWithAuth: (...a: unknown[]) => mockFetch(...a) }));
let mockToken: string | null = 'token';
jest.mock('@/store/authStore', () => ({ useAuthStore: (sel: (s: { accessToken: string | null }) => unknown) => sel({ accessToken: mockToken }) }));

// eslint-disable-next-line @typescript-eslint/no-require-imports
const Tracked = require('../app/(app)/parcel-tool/tracked').default as React.ComponentType;
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { ApiError } = require('@/lib/errors') as { ApiError: new (status: number, message: string) => Error };
const fixture = require('./fixtures/tracked.situations.json') as { inputs: Record<string, { list: { lots: unknown[]; count: number; jurisdiction: string | null } | null }> };
const LOTS = fixture.inputs.lots!.list!;
const EMPTY = { lots: [], count: 0, jurisdiction: null };
const ROW0 = ['The Building Possibilities Report™', '48 Larchmere Avenue', 'Your favourite: Detached House (Pitched Roof)', 'Max build 2,670 sq ft · 248 m²', 'Latest nearby CoA approval', '42 Larchmere Ave · 14 Oct 2026'];
const PATH = '/api/parcels/tracked';

const mount = () => {
  const client = new QueryClient({ defaultOptions: { queries: { retryDelay: 0, gcTime: Infinity } } });
  return render(<QueryClientProvider client={client}><Tracked /></QueryClientProvider>);
};
const gets = (): number => mockFetch.mock.calls.filter((c) => c[0] === PATH && (c[1] === undefined || (c[1] as { method?: string }).method === undefined)).length;
const full = (n: { children: unknown[] }): string => n.children.map((c) => (typeof c === 'string' ? c : full(c as { children: unknown[] }))).join('');
/** The outermost host Text nodes under a row, in tree order (a nested value Text is read through its parent). */
const hostTexts = (root: { findAll: (p: (n: { type: unknown; parent: { type: unknown } | null }) => boolean) => unknown[] }): Array<{ children: unknown[] }> =>
  root.findAll((n) => n.type === 'Text' && n.parent?.type !== 'Text') as Array<{ children: unknown[] }>;

/** The checks, each a function so its plant twin can run it against a wrong value. */
const checkRow0 = (want: string[] = ROW0): void => {
  expect(hostTexts(screen.getByTestId('parcel-tracked-row-0')).map(full).filter((t) => want.includes(t))).toEqual(want);
};
const checkPushed = (route: string): void => expect(mockRouter.push).toHaveBeenCalledWith(route);
// task-531 review round 1 fix (out-code-review-p1#4, grounder Sonnet-Rule-OG531): the GET check and the loading check are split so each runs red in its own
// twin (prior: one checkNoGetLoading, whose twin threw on its first half, so the loading half never ran red).
const checkNoGet = (): void => expect(gets()).toBe(0);
const checkLoading = (): void => expect(screen.getByTestId('parcel-tracked-loading')).toBeTruthy();
const checkBoxes = (): void => expect(screen.getAllByText('The Building Possibilities Report™').length).toBe(3);
const checkEmpty = (): void => { expect(screen.getByText('No tracked lots yet')).toBeTruthy(); expect(screen.queryByTestId('parcel-tracked-row-0')).toBeNull(); };
const fails = (f: () => void): void => expect(f).toThrow();

beforeEach(() => {
  mockFetch.mockReset();
  mockRouter.push.mockClear();
  mockRouter.navigate.mockClear();
  mockToken = 'token';
});

describe('T6 the real Tracked Lots screen with the real list hook', () => {
  it('M1: with a token, one GET of /api/parcels/tracked and the boxes drawn as T3 row 0', async () => {
    mockFetch.mockResolvedValue({ data: LOTS });
    mount();
    await waitFor(() => expect(screen.getByTestId('parcel-tracked-row-0')).toBeTruthy());
    expect(gets()).toBe(1);
    checkRow0();
    // plant twin (route ruling R531 item 2 (i)): the row reader against a wrong text (the retired Max CoA build line) must fail
    fails(() => checkRow0(ROW0.map((t) => (t.startsWith('Max build') ? 'Max CoA build Not yet evaluated' : t))));
    expect(screen.getByText('3 tracked lots · Toronto, ON')).toBeTruthy();
  });
  it('M2: a box press pushes the report route of that lot; plant twin: another lot\'s route fails the check', async () => {
    mockFetch.mockResolvedValue({ data: LOTS });
    mount();
    await waitFor(() => expect(screen.getByTestId('parcel-tracked-row-1')).toBeTruthy());
    fireEvent.press(screen.getByTestId('parcel-tracked-row-1'));
    checkPushed('/(app)/parcel-tool/P-17');
    fails(() => checkPushed('/(app)/parcel-tool/P-48'));
  });
  it('M3: no token, no GET and the Loading state; plant twins: a token present fails the GET check, the drawn list fails the loading check', async () => {
    mockToken = null;
    mockFetch.mockResolvedValue({ data: LOTS });
    mount();
    checkNoGet();
    checkLoading();
    screen.unmount();
    mockToken = 'token';
    mount();
    await waitFor(() => expect(screen.getByTestId('parcel-tracked-row-0')).toBeTruthy());
    expect(gets()).toBe(1);
    fails(checkNoGet);
    fails(checkLoading);
  });
  it('M4: a 500 draws the error line and Try again; the press sends one more GET whose 200 draws the boxes; plant twin: a second 500 fails the check', async () => {
    let answer: 'fail' | 'ok' = 'fail';
    mockFetch.mockImplementation(async () => { if (answer === 'fail') throw new ApiError(500, 'server'); return { data: LOTS }; });
    mount();
    await waitFor(() => expect(screen.getByText('We couldn’t load your tracked lots.')).toBeTruthy());
    expect(screen.getByTestId('parcel-tracked-retry')).toBeTruthy();
    const before = gets();
    answer = 'ok';
    await act(async () => { fireEvent.press(screen.getByTestId('parcel-tracked-retry')); });
    await waitFor(checkBoxes);
    expect(gets()).toBe(before + 1);
    screen.unmount();
    answer = 'fail';
    mount();
    await waitFor(() => expect(screen.getByTestId('parcel-tracked-retry')).toBeTruthy());
    await act(async () => { fireEvent.press(screen.getByTestId('parcel-tracked-retry')); });
    await waitFor(() => expect(screen.getByText('We couldn’t load your tracked lots.')).toBeTruthy());
    fails(checkBoxes);
  });
  it('M5: an empty list draws the empty page and Search an address navigates to Lookup; plant twin: a list with one lot fails the check', async () => {
    mockFetch.mockResolvedValue({ data: EMPTY });
    mount();
    await waitFor(checkEmpty);
    fireEvent.press(screen.getByTestId('parcel-tracked-search'));
    expect(mockRouter.navigate).toHaveBeenCalledWith('/(app)/parcel-tool');
    screen.unmount();
    mockFetch.mockResolvedValue({ data: { ...LOTS, lots: LOTS.lots.slice(0, 1), count: 1 } });
    mount();
    await waitFor(() => expect(screen.getByTestId('parcel-tracked-row-0')).toBeTruthy());
    fails(checkEmpty);
  });
});
