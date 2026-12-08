// SPEC LINK: docs/specs/03-mobile/97_mobile_settings_notifications_offboarding.md §3.1-3.2 (sign out, delete account, the 30-day window),
//            docs/specs/03-mobile/100_mobile_parcel_cost_tool.md §4 (the Account tab), docs/specs/03-mobile/98_mobile_testing_protocol.md (behaviour tests).
//
// task-271 McApp card 2 (PLAN-271-v2 M5, M6, T8; RR-0498 item 3, MORNING-DECISIONS.md:2593 "3. y"; RR-0523 item 4, :2710; RR-0525 "3 yes", :2718) · the
// Account tab (mobile/app/(app)/parcel-tool/account.tsx) and the Delete account page (delete-account.tsx), rendered with expo-router, the entitlement read,
// the auth store, the browser sheet and fetchWithAuth mocked: the served count and date; the no-plan line; the failed notice and Try again; Log out and
// Delete account in every state; the three links open help, terms and privacy. Delete: one post then signOut, in that order; a second press posts nothing;
// a failed post shows its line, signs nobody out and re-reads; Keep my account goes back, or replaces to the Account tab with no history.
require('react-native-css-interop/test');
import * as React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react-native';

jest.mock('react-native-safe-area-context', () => {
  const { View } = jest.requireActual('react-native');
  return { SafeAreaView: View, useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }) };
});
const mockRouter = { push: jest.fn(), back: jest.fn(), replace: jest.fn(), canGoBack: jest.fn(() => true) };
jest.mock('expo-router', () => ({ useRouter: () => mockRouter }));
type Ent = { data?: unknown; isError: boolean; refetch: jest.Mock };
let mockEnt: Ent = { data: undefined, isError: false, refetch: jest.fn() };
jest.mock('@/hooks/useParcelLookup', () => ({ useParcelEntitlement: () => mockEnt }));
const mockOrder: string[] = [];
const mockSignOut = jest.fn(async () => { mockOrder.push('signOut'); });
// task-523 (the Account commit): the screen also reads the session email (authStore user) and the tracked read (useTrackedLots).
let mockUser: { email?: string | null } | null = { email: 'owner@example.test' };
jest.mock('@/store/authStore', () => ({ useAuthStore: (sel: (s: unknown) => unknown) => sel({ signOut: mockSignOut, user: mockUser }) }));
let mockTracked: { data?: unknown; isError: boolean; error?: unknown } = { data: undefined, isError: false };
jest.mock('@/hooks/useTrackedLots', () => ({ ...jest.requireActual('@/hooks/useTrackedLots'), useTrackedLots: () => mockTracked }));
// task-523 round-1 fix (the real logTrackedReadFailure is kept, so the Sentry call is the one checked) (out-code-review-p1#3, dated 2026-12-08): a failed tracked read is logged (Sentry, the read name, never the email).
const mockCapture = jest.fn();
jest.mock('@sentry/react-native', () => ({ captureException: (...a: unknown[]) => mockCapture(...a) }));
const mockOpen = jest.fn(async () => undefined);
jest.mock('@/lib/maxbldHelp', () => ({ openMaxbldPage: (...a: unknown[]) => mockOpen(...(a as [])) }));
const mockFetch = jest.fn();
jest.mock('@/lib/apiClient', () => ({ fetchWithAuth: (...a: unknown[]) => mockFetch(...a) }));

const Account = require('../app/(app)/parcel-tool/account').default as React.ComponentType;
const DeleteAccount = require('../app/(app)/parcel-tool/delete-account').default as React.ComponentType;

const PLAN = { status: 'active', reportsUsed: 3, reportsLimit: 20, reportsLeft: 17, reportsLimitReached: false, resetsOn: '2026-12-05T10:00:00.000Z', resetsOnDisplay: '5 Dec 2026' };
const NONE = { ...PLAN, status: null, reportsUsed: null, reportsLimit: null, reportsLeft: null, reportsLimitReached: null, resetsOn: null, resetsOnDisplay: null };

beforeEach(() => {
  mockRouter.push.mockClear(); mockRouter.back.mockClear(); mockRouter.replace.mockClear(); mockRouter.canGoBack.mockReset(); mockRouter.canGoBack.mockReturnValue(true);
  mockSignOut.mockClear(); mockOpen.mockClear(); mockFetch.mockReset(); mockOrder.length = 0;
  mockEnt = { data: undefined, isError: false, refetch: jest.fn(async () => undefined) };
  mockUser = { email: 'owner@example.test' }; mockTracked = { data: undefined, isError: false }; mockCapture.mockClear();
});

const everyStateButtons = () => {
  for (const id of ['help', 'terms', 'privacy', 'sign_out', 'delete']) expect([id, !!screen.queryByTestId(`parcel-account-${id}`)]).toEqual([id, true]);
};

describe('the Account tab (T8)', () => {
  // task-523 (the Account commit): the rows of account.html:262-282 (prior: '3 of 20 reports used' and 'Your count resets on 5 Dec 2026.' as sentences).
  it('a plan: the session email, the served date, count and tracked count as rows, the web line, no plan name', () => {
    mockEnt = { ...mockEnt, data: PLAN };
    mockTracked = { data: { lots: [], count: 3, jurisdiction: null }, isError: false };
    render(<Account />);
    expect(screen.getByText('owner@example.test')).toBeTruthy();
    expect(screen.getByText('5 Dec 2026')).toBeTruthy();
    expect(screen.getByText('3 of 20')).toBeTruthy();
    expect(screen.getByText('Tracked Lots')).toBeTruthy();
    expect(screen.getByText('3')).toBeTruthy();
    expect(screen.queryByText('3 of 20 reports used')).toBeNull();
    expect(screen.getByText('Your plan is managed on the web.')).toBeTruthy();
    expect(screen.queryByText(/basic/i)).toBeNull();
    everyStateButtons();
  });
  it('past_due: the payment-failed line first; no email and a failed tracked read leave their rows out', () => {
    mockEnt = { ...mockEnt, data: { ...PLAN, status: 'past_due' } };
    mockUser = { email: null }; mockTracked = { data: undefined, isError: true };
    render(<Account />);
    expect(screen.getByText('Payment failed. Update your card on the web. You keep access while we retry.')).toBeTruthy();
    expect([screen.queryByText('Email'), screen.queryByText('Tracked Lots'), screen.queryByTestId('parcel-account-profile')]).toEqual([null, null, null]);
    expect(screen.getByText('3 of 20')).toBeTruthy();
  });
  it('a failed tracked read is logged once with the read name and no email; a good read logs nothing', () => {
    const err = new Error('403');
    mockEnt = { ...mockEnt, data: PLAN };
    mockTracked = { data: undefined, isError: true, error: err };
    render(<Account />);
    expect(mockCapture).toHaveBeenCalledTimes(1);
    expect(mockCapture.mock.calls[0]).toEqual([err, { extra: { context: 'account tracked count read' } }]);
    expect(JSON.stringify(mockCapture.mock.calls)).not.toContain('owner@example.test');
    expect(screen.queryByText('Tracked Lots')).toBeNull();
    mockCapture.mockClear();
    mockTracked = { data: { lots: [], count: 3, jurisdiction: null }, isError: false };
    render(<Account />);
    expect(mockCapture).not.toHaveBeenCalled();
  });
  it('no plan: the no-plan line', () => {
    mockEnt = { ...mockEnt, data: NONE };
    render(<Account />);
    expect(screen.getByText('This account has no active plan yet.')).toBeTruthy();
    everyStateButtons();
  });
  it('loading: Loading your plan…, and the buttons', () => {
    render(<Account />);
    expect(screen.getByText('Loading your plan…')).toBeTruthy();
    everyStateButtons();
  });
  it('failed: the notice and Try again (refetch once)', () => {
    mockEnt = { ...mockEnt, isError: true };
    render(<Account />);
    expect(screen.getByText("We couldn't load your plan.")).toBeTruthy();
    fireEvent.press(screen.getByTestId('parcel-account-retry'));
    expect(mockEnt.refetch).toHaveBeenCalledTimes(1);
    everyStateButtons();
  });
  it('Log out and Delete account work in all four states; the three links open help, terms and privacy', () => {
    for (const ent of [{ data: PLAN, isError: false }, { data: NONE, isError: false }, { data: undefined, isError: false }, { data: undefined, isError: true }]) {
      mockEnt = { ...mockEnt, ...ent };
      const r = render(<Account />);
      fireEvent.press(screen.getByTestId('parcel-account-sign_out'));
      fireEvent.press(screen.getByTestId('parcel-account-delete'));
      r.unmount();
    }
    expect(mockSignOut).toHaveBeenCalledTimes(4);
    expect(mockRouter.push.mock.calls).toEqual(Array(4).fill(['/(app)/parcel-tool/delete-account']));
    mockEnt = { ...mockEnt, data: PLAN, isError: false };
    render(<Account />);
    for (const id of ['help', 'terms', 'privacy']) fireEvent.press(screen.getByTestId(`parcel-account-${id}`));
    expect(mockOpen.mock.calls).toEqual([['help'], ['terms'], ['privacy']]);
  });
});

describe('the Delete account page (T8)', () => {
  it('the page: Delete account, the two lines, Keep my account', () => {
    render(<DeleteAccount />);
    expect(screen.getByText('This deletes your profile and Tracked Lots.')).toBeTruthy();
    expect(screen.getByText("Log back in within 30 days to keep it. After that it can't be undone.")).toBeTruthy();
    expect(screen.getByText('Keep my account')).toBeTruthy();
  });
  it('one post, then signOut, in that order; a second press while it runs posts nothing', async () => {
    let finish: (v: unknown) => void = () => undefined;
    mockFetch.mockImplementation(() => { mockOrder.push('post'); return new Promise((r) => { finish = r; }); });
    render(<DeleteAccount />);
    fireEvent.press(screen.getByTestId('parcel-account-delete_confirm'));
    fireEvent.press(screen.getByTestId('parcel-account-delete_confirm'));
    expect(mockFetch).toHaveBeenCalledTimes(1);
    expect(mockFetch).toHaveBeenCalledWith('/api/user-profile/delete', { method: 'POST' });
    await act(async () => { finish({}); });
    expect(mockOrder).toEqual(['post', 'signOut']);
  });
  it('a failed post shows the line, signs nobody out, and re-reads the entitlement read', async () => {
    mockFetch.mockRejectedValue(new Error('500'));
    render(<DeleteAccount />);
    await act(async () => { fireEvent.press(screen.getByTestId('parcel-account-delete_confirm')); });
    expect(screen.getByText("We couldn't delete your account. Try again.")).toBeTruthy();
    expect(mockSignOut).not.toHaveBeenCalled();
    expect(mockEnt.refetch).toHaveBeenCalledTimes(1);
  });
  it('Keep my account goes back; with no history it replaces to the Account tab; the back bar does the same', () => {
    render(<DeleteAccount />);
    fireEvent.press(screen.getByTestId('parcel-account-keep'));
    expect(mockRouter.back).toHaveBeenCalledTimes(1);
    mockRouter.canGoBack.mockReturnValue(false);
    fireEvent.press(screen.getByTestId('parcel-account-keep'));
    expect(mockRouter.replace).toHaveBeenCalledWith('/(app)/parcel-tool/account');
    fireEvent.press(screen.getByTestId('parcel-account-back'));
    expect(mockRouter.replace).toHaveBeenCalledTimes(2);
  });
});
