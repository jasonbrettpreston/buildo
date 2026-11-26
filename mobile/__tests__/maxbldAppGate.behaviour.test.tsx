// SPEC LINK: docs/specs/03-mobile/99_mobile_state_architecture.md §6.5 (stable gate), §7.3 (route_decision, DEV only),
//            docs/specs/00-architecture/116_multi_product_architecture.md §3 (dated note 2026-11-26), docs/specs/03-mobile/100_mobile_parcel_cost_tool.md §4.
//
// task-313 McApp card 1, the front door (PLAN-313-v1 M4, M5, T5; RR-0499 "1a": the MaxBLD bar the only bar). Renders the (app) layout AppLayout with
// expo-router and useParcelEntitlement mocked: the five-tab bar is never drawn; with no answer yet the Opening shows its state; Try again refetches;
// the (app) root redirects to the Lookup; a parcel-tool route (nested ones included) draws the route (<Slot/>, where the parcel-tool Stack draws its
// one shelf). The lead layout's own modules are mocked to empty parts so the test proves only which branch is drawn.
// task-271 McApp card 2 (PLAN-271-v2 M3, T7; RR-0523 Q2 A, MORNING-DECISIONS.md:2710): the no-plan page and Keep your account? at the front door. Harness:
// mockEnt gains error and the refetch result; the authStore mock gains accessToken and a signOut spy; @tanstack/react-query's invalidateQueries is spied; a
// fetchWithAuth mock serves the reactivate post; useRouter's push is spied.
require('react-native-css-interop/test');
import * as React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react-native';

jest.mock('react-native-safe-area-context', () => {
  const { View } = jest.requireActual('react-native');
  return { SafeAreaView: View, useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }) };
});
let mockSegments: string[] = ['(app)', 'parcel-tool'];
const mockPush = jest.fn();
const mockSignOut = jest.fn(async () => undefined);
const mockInvalidate = jest.fn(async () => undefined);
const mockFetch = jest.fn();
const mockCapture = jest.fn();
const mockTabs = jest.fn();
const mockRedirect = jest.fn();
jest.mock('expo-router', () => {
  const R = jest.requireActual('react');
  const { View } = jest.requireActual('react-native');
  const Tabs = (p: unknown) => { mockTabs(p); return R.createElement(View, { testID: 'lead-tabs' }); };
  Tabs.Screen = () => null;
  return {
    Tabs,
    Slot: () => R.createElement(View, { testID: 'slot' }),
    Redirect: (p: { href: string }) => { mockRedirect(p.href); return R.createElement(View, { testID: 'redirect' }); },
    useSegments: () => mockSegments,
    useRouter: () => ({ replace: jest.fn(), push: mockPush, navigate: jest.fn() }),
  };
});
type Ent = { data?: unknown; error?: unknown; status: 'pending' | 'error' | 'success'; fetchStatus: 'fetching' | 'paused' | 'idle'; refetch: jest.Mock };
let mockEnt: Ent = { data: undefined, error: null, status: 'pending', fetchStatus: 'fetching', refetch: jest.fn() };
jest.mock('@/hooks/useParcelLookup', () => ({ REPORT_GIVE_UP_MS: 60_000, useParcelEntitlement: () => mockEnt }));
jest.mock('@/store/authStore', () => ({
  useAuthStore: (sel: (s: unknown) => unknown) => sel({ user: { uid: 'u-1', email: null, displayName: null }, _hasHydrated: true, accessToken: 'tok', signOut: mockSignOut }),
}));
const mockTrack = jest.fn();
jest.mock('@/lib/analytics', () => ({ track: (...a: unknown[]) => mockTrack(...a) }));
// The lead layout's modules: empty parts (LeadAppLayout is never mounted in this build; the test pins that).
jest.mock('react-native-reanimated', () => ({ __esModule: true, default: { View: 'View' }, useAnimatedStyle: () => ({}), useSharedValue: () => ({ value: 0 }), withTiming: (v: unknown) => v, useDerivedValue: () => ({ value: 0 }), Easing: { out: () => undefined, cubic: undefined }, runOnJS: (f: unknown) => f }));
jest.mock('@react-navigation/bottom-tabs', () => ({ BottomTabBar: () => null }));
jest.mock('@tanstack/react-query', () => ({ useQueryClient: () => ({ invalidateQueries: mockInvalidate }) }));
jest.mock('@/lib/apiClient', () => ({ fetchWithAuth: (...a: unknown[]) => mockFetch(...a) }));
jest.mock('@sentry/react-native', () => ({ captureException: (...a: unknown[]) => mockCapture(...a) }));
jest.mock('@/components/ErrorBoundary', () => ({ ErrorBoundary: ({ children }: { children: unknown }) => children }));
jest.mock('@/store/notificationStore', () => ({ useNotificationStore: () => 0 }));
jest.mock('@/store/paywallStore', () => ({ usePaywallStore: () => false }));
jest.mock('@/components/onboarding/IncompleteBanner', () => ({ IncompleteBanner: () => null }));
jest.mock('@/store/tabBarStore', () => ({ tabBarVisible: { value: 1 } }));
jest.mock('@/lib/haptics', () => ({ lightImpact: jest.fn() }));
jest.mock('@/hooks/useUserProfile', () => ({ useUserProfile: () => ({ data: undefined, isLoading: true, isFetching: false }) }));
jest.mock('@/components/paywall/SubscriptionLoadingGuard', () => ({ SubscriptionLoadingGuard: () => null }));
jest.mock('@/components/paywall/PaywallScreen', () => ({ PaywallScreen: () => null }));
jest.mock('@/lib/debug/stateDebug', () => ({ trackRender: jest.fn(), useDepsTracker: jest.fn() }));
jest.mock('@/lib/queryTelemetry', () => ({ logQueryInvalidate: jest.fn() }));

const AppLayout = require('../app/(app)/_layout').default as React.ComponentType;

beforeEach(() => {
  mockSegments = ['(app)', 'parcel-tool'];
  mockTabs.mockClear(); mockRedirect.mockClear(); mockTrack.mockClear();
  mockPush.mockClear(); mockSignOut.mockClear(); mockInvalidate.mockClear(); mockFetch.mockReset(); mockCapture.mockClear();
  mockEnt = { data: undefined, error: null, status: 'pending', fetchStatus: 'fetching', refetch: jest.fn(async () => undefined) };
});

const ANSWER = { status: 'active', reportsUsed: 0, reportsLimit: 10, reportsLeft: 10, reportsLimitReached: false, resetsOn: null, resetsOnDisplay: null };

describe('the MaxBLD front door (AppLayout in the MaxBLD build)', () => {
  it('pending: the Opening with the wordmark, the tagline and Connecting…; no Tabs', () => {
    render(<AppLayout />);
    expect(screen.getByText('MaxBLD')).toBeTruthy();
    expect(screen.getByText('Lot Intelligence')).toBeTruthy();
    expect(screen.getByText('Connecting…')).toBeTruthy();
    expect(mockTabs).not.toHaveBeenCalled();
    expect(screen.queryByTestId('slot')).toBeNull();
  });
  it('paused with no data: "Can\'t reach MaxBLD"; Try again calls refetch', () => {
    mockEnt = { ...mockEnt, fetchStatus: 'paused' };
    render(<AppLayout />);
    expect(screen.getByText("Can't reach MaxBLD")).toBeTruthy();
    fireEvent.press(screen.getByTestId('parcel-opening-retry_offline'));
    expect(mockEnt.refetch).toHaveBeenCalledTimes(1);
  });
  it('error with no data: "Something went wrong"; Try again calls refetch', () => {
    mockEnt = { ...mockEnt, status: 'error', fetchStatus: 'idle' };
    render(<AppLayout />);
    expect(screen.getByText('Something went wrong')).toBeTruthy();
    expect(screen.queryByText("Can't reach MaxBLD")).toBeNull();
    fireEvent.press(screen.getByTestId('parcel-opening-retry_error'));
    expect(mockEnt.refetch).toHaveBeenCalledTimes(1);
  });
  it('still pending at REPORT_GIVE_UP_MS: the error state; Try again restarts the clock (Connecting… again)', () => {
    jest.useFakeTimers();
    try {
      render(<AppLayout />);
      expect(screen.getByText('Connecting…')).toBeTruthy();
      act(() => { jest.advanceTimersByTime(60_000); });
      expect(screen.getByText('Something went wrong')).toBeTruthy();
      fireEvent.press(screen.getByTestId('parcel-opening-retry_error'));
      expect(screen.getByText('Connecting…')).toBeTruthy();
    } finally {
      jest.useRealTimers();
    }
  });
  it("segments ['(app)'] with an answer: Redirect to the Lookup, and route_decision in a DEV build", () => {
    mockSegments = ['(app)'];
    mockEnt = { ...mockEnt, data: ANSWER, status: 'success', fetchStatus: 'idle' };
    render(<AppLayout />);
    expect(mockRedirect).toHaveBeenCalledWith('/(app)/parcel-tool');
    expect(mockTrack).toHaveBeenCalledWith('route_decision', expect.objectContaining({ authority: 'MaxbldAppGate', branch: 'redirect', to: '/(app)/parcel-tool' }));
    expect(mockTabs).not.toHaveBeenCalled();
  });
  it("['(app)','parcel-tool'] with an answer: the route (Slot); the Tabs mock is never rendered, so the parcel-tool shelf is the only bar", () => {
    mockEnt = { ...mockEnt, data: ANSWER, status: 'success', fetchStatus: 'idle' };
    render(<AppLayout />);
    expect(screen.getByTestId('slot')).toBeTruthy();
    expect(screen.queryByTestId('lead-tabs')).toBeNull();
    expect(mockTabs).not.toHaveBeenCalled();
    expect(mockRedirect).not.toHaveBeenCalled();
  });
  it("['(app)','parcel-tool','[parcelId]'] with an answer: Slot, not Redirect", () => {
    mockSegments = ['(app)', 'parcel-tool', '[parcelId]'];
    mockEnt = { ...mockEnt, data: ANSWER, status: 'success', fetchStatus: 'idle' };
    render(<AppLayout />);
    expect(screen.getByTestId('slot')).toBeTruthy();
    expect(mockRedirect).not.toHaveBeenCalled();
  });
  it('a failed refetch after an answer keeps the route drawn (Spec 99 §6.5)', () => {
    mockEnt = { ...mockEnt, data: ANSWER, status: 'error', fetchStatus: 'idle' };
    render(<AppLayout />);
    expect(screen.getByTestId('slot')).toBeTruthy();
    expect(screen.queryByText('Something went wrong')).toBeNull();
  });
});

describe('task-271 the no-plan page and Keep your account? (PLAN-271-v2 M3, T7)', () => {
  const { AccountDeletedError } = jest.requireActual('@/lib/errors') as typeof import('@/lib/errors');
  const NO_PLAN = { ...ANSWER, status: null, reportsUsed: null, reportsLimit: null, reportsLeft: null, reportsLimitReached: null };
  const noPlan = (o: Partial<Ent> = {}) => { mockEnt = { ...mockEnt, data: NO_PLAN, status: 'success', fetchStatus: 'idle', ...o }; };
  const deleted = () => { mockEnt = { ...mockEnt, data: undefined, status: 'error', fetchStatus: 'idle', error: new AccountDeletedError('2026-11-20T12:00:00.000Z', 24, '20 Dec 2026') }; };
  it('status null: "Welcome back", no Slot', () => {
    noPlan();
    render(<AppLayout />);
    expect(screen.getByText('Welcome back')).toBeTruthy();
    expect(screen.getByText('This account has no active plan yet.')).toBeTruthy();
    expect(screen.queryByTestId('slot')).toBeNull();
  });
  it('status cancelled_pending_deletion: the no-plan page', () => {
    noPlan({ data: { ...NO_PLAN, status: 'cancelled_pending_deletion' } });
    render(<AppLayout />);
    expect(screen.getByText('Welcome back')).toBeTruthy();
    expect(screen.queryByTestId('slot')).toBeNull();
  });
  it("I've set up my plan refetches once, shows Connecting…, then the still-no-plan line", async () => {
    let finish: (v: unknown) => void = () => undefined;
    noPlan({ refetch: jest.fn(() => new Promise((r) => { finish = r; })) });
    render(<AppLayout />);
    fireEvent.press(screen.getByTestId('parcel-opening-check_plan'));
    expect(mockEnt.refetch).toHaveBeenCalledTimes(1);
    expect(screen.getByText('Connecting…')).toBeTruthy();
    await act(async () => { finish({ status: 'success' }); });
    expect(screen.getByText("We couldn't find a plan yet. Try again in a minute.")).toBeTruthy();
  });
  it('a refetch that rejects draws the Opening error and not the still-no-plan line', async () => {
    noPlan({ refetch: jest.fn(async () => { throw new Error('down'); }) });
    render(<AppLayout />);
    await act(async () => { fireEvent.press(screen.getByTestId('parcel-opening-check_plan')); });
    expect(screen.getByText('Something went wrong')).toBeTruthy();
    expect(screen.queryByText("We couldn't find a plan yet. Try again in a minute.")).toBeNull();
  });
  it('a refetch that ends in error draws the Opening error', async () => {
    noPlan({ refetch: jest.fn(async () => ({ status: 'error' })) });
    render(<AppLayout />);
    await act(async () => { fireEvent.press(screen.getByTestId('parcel-opening-check_plan')); });
    expect(screen.getByText('Something went wrong')).toBeTruthy();
  });
  it('Log out calls signOut; Account pushes the Account tab', () => {
    noPlan();
    render(<AppLayout />);
    fireEvent.press(screen.getByTestId('parcel-opening-sign_out_no_plan'));
    expect(mockSignOut).toHaveBeenCalledTimes(1);
    fireEvent.press(screen.getByTestId('parcel-opening-account'));
    expect(mockPush).toHaveBeenCalledWith('/(app)/parcel-tool/account');
  });
  it('a no-plan person on the account and delete-account routes gets the Slot', () => {
    for (const child of ['account', 'delete-account']) {
      mockSegments = ['(app)', 'parcel-tool', child];
      noPlan();
      const r = render(<AppLayout />);
      expect([child, !!screen.queryByTestId('slot')]).toEqual([child, true]);
      r.unmount();
    }
  });
  it('null arriving after active flips to the no-plan page', () => {
    mockEnt = { ...mockEnt, data: ANSWER, status: 'success', fetchStatus: 'idle' };
    const r = render(<AppLayout />);
    expect(screen.getByTestId('slot')).toBeTruthy();
    noPlan();
    r.rerender(<AppLayout />);
    expect(screen.getByText('Welcome back')).toBeTruthy();
    expect(screen.queryByTestId('slot')).toBeNull();
  });
  it('AccountDeletedError: "Keep your account?" with the served date; no Slot, even on the account route', () => {
    mockSegments = ['(app)', 'parcel-tool', 'account'];
    deleted();
    render(<AppLayout />);
    expect(screen.getByText('Keep your account?')).toBeTruthy();
    expect(screen.getByText("It's set to be deleted on 20 Dec 2026.")).toBeTruthy();
    expect(screen.queryByTestId('slot')).toBeNull();
  });
  it('Keep posts once (a second press while it runs posts nothing), then invalidates the read', async () => {
    let finish: (v: unknown) => void = () => undefined;
    mockFetch.mockImplementation(() => new Promise((r) => { finish = r; }));
    deleted();
    render(<AppLayout />);
    fireEvent.press(screen.getByTestId('parcel-opening-keep'));
    fireEvent.press(screen.getByTestId('parcel-opening-keep'));
    expect(mockFetch).toHaveBeenCalledTimes(1);
    expect(mockFetch).toHaveBeenCalledWith('/api/user-profile/reactivate', { method: 'POST' });
    await act(async () => { finish({}); });
    expect(mockInvalidate).toHaveBeenCalledWith({ queryKey: ['parcel-entitlement'] });
  });
  it('a failed Keep goes to Sentry, refetches, and draws the error state while the read still answers the 403', async () => {
    mockFetch.mockRejectedValue(new Error('400'));
    deleted();
    render(<AppLayout />);
    await act(async () => { fireEvent.press(screen.getByTestId('parcel-opening-keep')); });
    expect(mockCapture).toHaveBeenCalledTimes(1);
    expect(JSON.stringify(mockCapture.mock.calls)).not.toContain('tok');
    expect(mockEnt.refetch).toHaveBeenCalledTimes(1);
    expect(screen.getByText('Something went wrong')).toBeTruthy();
  });
  it('a Keep failure whose re-read has no 403 enters', async () => {
    mockFetch.mockRejectedValue(new Error('lost'));
    deleted();
    const r = render(<AppLayout />);
    await act(async () => { fireEvent.press(screen.getByTestId('parcel-opening-keep')); });
    mockEnt = { ...mockEnt, data: ANSWER, error: null, status: 'success', fetchStatus: 'idle' };
    r.rerender(<AppLayout />);
    expect(screen.getByTestId('slot')).toBeTruthy();
  });
  it('Try again after a failed Keep, with an earlier failed re-check still flagged, returns to Keep your account? (round 1 p3#1)', async () => {
    noPlan({ refetch: jest.fn(async () => ({ status: 'error' })) });
    const r = render(<AppLayout />);
    await act(async () => { fireEvent.press(screen.getByTestId('parcel-opening-check_plan')); });
    expect(screen.getByText('Something went wrong')).toBeTruthy();
    mockEnt = { ...mockEnt, status: 'error', error: new AccountDeletedError('2026-11-20T12:00:00.000Z', 24, '20 Dec 2026') };
    r.rerender(<AppLayout />);
    expect(screen.getByText('Keep your account?')).toBeTruthy();
    mockFetch.mockRejectedValue(new Error('400'));
    await act(async () => { fireEvent.press(screen.getByTestId('parcel-opening-keep')); });
    expect(screen.getByText('Something went wrong')).toBeTruthy();
    await act(async () => { fireEvent.press(screen.getByTestId('parcel-opening-retry_error')); });
    expect(screen.getByText('Keep your account?')).toBeTruthy();
  });
  it('Log out on the Keep page calls signOut', () => {
    deleted();
    render(<AppLayout />);
    fireEvent.press(screen.getByTestId('parcel-opening-sign_out_deleted'));
    expect(mockSignOut).toHaveBeenCalledTimes(1);
  });
});
