// SPEC LINK: docs/specs/03-mobile/93_mobile_auth.md §5 Step 5 (the email-confirmation deep link), docs/specs/03-mobile/99_mobile_state_architecture.md
//            §5.1 and §5.3 (dated note 2026-12-01: AuthGate waits on the Confirm screen for a signed-in person; Continue is the one named exception),
//            docs/specs/03-mobile/98_mobile_testing_protocol.md §4 (behaviour tests).
//
// task-476 (MF-105; PLAN-476-v1 commit 4, folds 10, 13 and 15; RR-0661 Q1, verbatim "All recommendations are approved for these"): the Confirm screen
// of Small Pages v8 create-account.html. A good link shows Email confirmed (state 4: the ok-mark, "Email confirmed", "Your account is ready.") and does
// not navigate on its own; Continue gives the success haptic and replaces to the Lookup. A failed or missing link shows Link expired (state 5) with the
// primary Send a new link (a light haptic, then Log in showing Confirm your email first) above Back to log in. The same-device failure keeps its own
// words. Every control is 44 px or more (fold 15).
require('react-native-css-interop/test');
import * as React from 'react';
import { View } from 'react-native';
import { act, fireEvent, render, screen } from '@testing-library/react-native';

jest.mock('react-native-safe-area-context', () => {
  const { View } = jest.requireActual('react-native');
  return { SafeAreaView: View, useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }) };
});
const mockRouter = { push: jest.fn(), replace: jest.fn(), back: jest.fn(), canGoBack: jest.fn(() => false) };
let mockParams: Record<string, string> = {};
jest.mock('expo-router', () => ({ useRouter: () => mockRouter, useLocalSearchParams: () => mockParams }));
const mockNotify = jest.fn(async () => undefined);
const mockImpact = jest.fn(async () => undefined);
jest.mock('expo-haptics', () => ({
  notificationAsync: (...a: unknown[]) => mockNotify(...(a as [])),
  impactAsync: (...a: unknown[]) => mockImpact(...(a as [])),
  NotificationFeedbackType: { Success: 'success', Error: 'error' },
  ImpactFeedbackStyle: { Light: 'light', Medium: 'medium', Heavy: 'heavy' },
}));
jest.mock('@sentry/react-native', () => ({ captureException: jest.fn(), captureMessage: jest.fn(), addBreadcrumb: jest.fn() }));
jest.mock('@/lib/supabase', () => ({ supabase: { auth: {} } }));
const mockExchange = jest.fn();
jest.mock('@/lib/confirmEmail', () => ({ ...jest.requireActual<Record<string, unknown>>('@/lib/confirmEmail'), exchangeConfirmationCode: (...a: unknown[]) => mockExchange(...a) }));
jest.mock('@/lib/maxbldHelp', () => ({ openMaxbldPage: jest.fn(async () => undefined), openResetPassword: jest.fn() }));

const Confirm = require('../app/(auth)/confirm').default as React.ComponentType;
const Page = () => <View style={{ width: 375 }}><Confirm /></View>;
const cls = (id: string) => String(screen.getByTestId(id).props.className);

beforeEach(() => {
  mockParams = {};
  mockExchange.mockReset(); mockNotify.mockClear(); mockImpact.mockClear();
  mockRouter.push.mockClear(); mockRouter.replace.mockClear();
});

describe('Email confirmed (create-account.html state 4)', () => {
  it('a good link: the ok-mark, Email confirmed, Your account is ready., Continue; nothing navigates on its own', async () => {
    mockParams = { code: 'good' };
    mockExchange.mockResolvedValue({ ok: true });
    render(<Page />);
    await act(async () => undefined);
    expect(mockExchange).toHaveBeenCalledWith('good');
    expect(screen.getByTestId('confirm-confirmed')).toBeTruthy();
    expect(screen.queryByTestId('confirm-exchanging')).toBeNull();
    expect(screen.getByRole('header', { name: 'Email confirmed' })).toBeTruthy();
    expect(screen.getByText('Your account is ready.')).toBeTruthy();
    expect(cls('confirm-ok-mark')).toContain('rounded-full bg-report-ok-fill');
    expect(screen.getByText('MaxBLD')).toBeTruthy();
    expect(mockRouter.replace).not.toHaveBeenCalled();
    expect(mockRouter.push).not.toHaveBeenCalled();
  });
  it('Continue: the primary button, 44 px or more, success haptic, replaces to the Lookup', async () => {
    mockParams = { code: 'good' };
    mockExchange.mockResolvedValue({ ok: true });
    render(<Page />);
    await act(async () => undefined);
    const c = screen.getByRole('button', { name: 'Continue' });
    expect(String(c.props.className)).toContain('min-h-[48px]');
    expect(String(c.props.className)).toContain('bg-report-amber');
    await act(async () => { fireEvent.press(c); });
    expect(mockNotify).toHaveBeenCalledWith('success');
    expect(mockRouter.replace).toHaveBeenCalledWith('/(app)/parcel-tool');
  });
});

describe('Link expired (create-account.html state 5) adds Send a new link (RR-0661 Q1)', () => {
  it('a failed link: Send a new link (primary, 44 px, light haptic) opens Log in in the Confirm your email first state', async () => {
    mockParams = { code: 'old' };
    mockExchange.mockResolvedValue({ ok: false, reason: 'invalid' });
    render(<Page />);
    await act(async () => undefined);
    expect(screen.getByRole('header', { name: 'Link expired' })).toBeTruthy();
    expect(screen.getByText('Ask for a new link.')).toBeTruthy();
    const s = screen.getByRole('button', { name: 'Send a new link' });
    expect(String(s.props.className)).toContain('min-h-[48px]');
    expect(String(s.props.className)).toContain('bg-report-amber');
    await act(async () => { fireEvent.press(s); });
    expect(mockImpact).toHaveBeenCalledWith('light');
    expect(mockRouter.replace).toHaveBeenCalledWith('/(auth)/sign-in?state=unconfirmed');
    const b = screen.getByRole('button', { name: 'Back to log in' });
    expect(String(b.props.className)).toContain('min-h-[44px]');
    fireEvent.press(b);
    expect(mockRouter.replace).toHaveBeenLastCalledWith('/(auth)/sign-in');
  });
  it('a missing code shows the same Link expired page with Send a new link', async () => {
    render(<Page />);
    await act(async () => undefined);
    expect(mockExchange).not.toHaveBeenCalled();
    expect(screen.getByTestId('confirm-error-invalid')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Send a new link' })).toBeTruthy();
  });
  it('the same-device failure (a resend rewrote the verifier, fold 10) keeps its own words and no Send a new link', async () => {
    const { classifyConfirmError } = jest.requireActual<{ classifyConfirmError: (e: unknown) => string }>('@/lib/confirmEmail');
    expect(classifyConfirmError({ code: 'pkce_code_verifier_not_found', message: 'PKCE code verifier not found in storage.' })).toBe('same-device');
    mockParams = { code: 'x' };
    mockExchange.mockResolvedValue({ ok: false, reason: 'same-device' });
    render(<Page />);
    await act(async () => undefined);
    expect(screen.getByTestId('confirm-error-same-device')).toBeTruthy();
    expect(screen.getByRole('header', { name: 'Almost there' })).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Send a new link' })).toBeNull();
  });
});
