// SPEC LINK: docs/specs/03-mobile/93_mobile_auth.md §4 and §5 Step 5 (dated notes 2026-11-30), docs/specs/03-mobile/98_mobile_testing_protocol.md §4
//            (behaviour tests), docs/specs/00-architecture/117_maxbld_brand.md §6 and §7 (Daylight).
//
// task-479 (PLAN-479-phone-now commit 5; RR-0582, MORNING-DECISIONS.md:3006 "They should follow or be exactly the same are the MAxBLD Small Pages";
// RR-0583, :3010; RR-0594, :3064 "sounds good!"): Create account is Small Pages v8 create-account.html, value by value: the same lockup and place as
// Log in, the title Create your account and its lead, Full name, Email, Password with Show and the hint At least 6 characters., the terms box, Create
// account, Already have an account? Log in, the footer. Confirm password is gone (Forgot password? landed in commit 4, regression#1). A short password
// reads Use at least 6 characters. under a red box (state 2); an unticked box reads Tick the box to continue. (carried question Q1, the web's words);
// a second press while busy does not call signUp again. Check your email (state 3): Resend link, Back to log in, Not there? ... Use a different email.
// The Confirm page (state 5): Link expired, Ask for a new link., Back to log in (Send a new link is task-476's, departure D9). The pages render
// inside a 375 px View.
require('react-native-css-interop/test');
import * as React from 'react';
import { Keyboard, View } from 'react-native';
import fs from 'node:fs';
import path from 'node:path';
import { act, fireEvent, render, screen, within } from '@testing-library/react-native';

jest.mock('react-native-safe-area-context', () => {
  const { View } = jest.requireActual('react-native');
  return { SafeAreaView: View, useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }) };
});
const mockRouter = { push: jest.fn(), replace: jest.fn(), back: jest.fn(), canGoBack: jest.fn(() => false) };
let mockParams: Record<string, string> = {};
jest.mock('expo-router', () => ({ useRouter: () => mockRouter, useLocalSearchParams: () => mockParams }));
jest.mock('expo-haptics', () => ({ notificationAsync: jest.fn(async () => undefined), NotificationFeedbackType: { Success: 'success', Error: 'error' } }));
jest.mock('@gorhom/bottom-sheet', () => ({ __esModule: true, ...jest.requireActual('@gorhom/bottom-sheet/mock') }));
jest.mock('@sentry/react-native', () => ({ captureException: jest.fn(), captureMessage: jest.fn(), addBreadcrumb: jest.fn() }));
const mockSignUp = jest.fn();
jest.mock('@/lib/supabase', () => ({ supabase: { auth: { signUp: (...a: unknown[]) => mockSignUp(...a) } } }));
jest.mock('@/lib/analytics', () => ({ track: jest.fn() }));
const mockResend = jest.fn(async () => ({ ok: true, message: 'We sent a new link.' }));
const mockExchange = jest.fn();
jest.mock('@/lib/confirmEmail', () => ({ resendSignupConfirmation: (...a: unknown[]) => mockResend(...(a as [])), exchangeConfirmationCode: (...a: unknown[]) => mockExchange(...a) }));
const mockOpenPage = jest.fn(async () => undefined);
jest.mock('@/lib/maxbldHelp', () => ({ openMaxbldPage: (...a: unknown[]) => mockOpenPage(...(a as [])), openResetPassword: jest.fn() }));
jest.mock('@/components/auth/PhoneInputField', () => ({ PhoneInputField: () => null }));
jest.mock('@/components/auth/OtpInputField', () => ({ OtpInputField: () => null }));

const SignUp = require('../app/(auth)/sign-up').default as React.ComponentType;
const Confirm = require('../app/(auth)/confirm').default as React.ComponentType;
const Page = () => <View style={{ width: 375 }}><SignUp /></View>;
const cls = (id: string) => String(screen.getByTestId(id).props.className);
const fill = (name: string, email: string, pw: string) => {
  fireEvent.changeText(screen.getByTestId('signup-name-input'), name);
  fireEvent.changeText(screen.getByTestId('signup-email-input'), email);
  fireEvent.changeText(screen.getByTestId('signup-password-input'), pw);
};

beforeEach(() => {
  mockSignUp.mockReset(); mockResend.mockClear(); mockExchange.mockReset(); mockOpenPage.mockClear(); mockParams = {};
  mockRouter.push.mockClear(); mockRouter.replace.mockClear(); mockRouter.back.mockClear(); mockRouter.canGoBack.mockReset(); mockRouter.canGoBack.mockReturnValue(false);
  jest.spyOn(Keyboard, 'dismiss').mockImplementation(() => undefined);
});
afterEach(() => jest.restoreAllMocks());

describe('Create account is Small Pages v8 create-account.html (commit 5)', () => {
  it('the lockup is the Log in lockup (same classes, same place, RR-0583); the title and lead are the mock\'s', () => {
    render(<Page />);
    expect(screen.getByText('MaxBLD')).toBeTruthy();
    expect(String(screen.getByTestId('auth-wordmark').props.className)).toContain('text-[24px] leading-[28px] font-extrabold tracking-[-0.72px] text-report-ink');
    expect(screen.getByText('BLD').props.style).toEqual(expect.objectContaining({ color: '#b45309' }));
    expect(String(screen.getByText('Lot Intelligence').props.className)).toContain('uppercase');
    const h = screen.getByRole('header', { name: 'Create your account' });
    expect(String(h.props.className)).toContain('text-[22px] leading-[28px] font-bold tracking-[-0.22px] text-report-ink');
    expect(String(screen.getByText('One account for maxbld.ca and the app.').props.className)).toContain('text-[16px] leading-[24px] text-report-muted');
    expect(screen.getByTestId('signup-scroll').props.contentContainerStyle).toEqual({ flexGrow: 1, paddingTop: 48, paddingHorizontal: 16, paddingBottom: 32, gap: 24 });
    expect(cls('signup-screen')).toContain('bg-report-page');
  });
  it('Full name, Email, Password with their placeholders; Show; the hint; no Confirm password', () => {
    render(<Page />);
    for (const l of ['Full name', 'Email', 'Password']) expect(String(screen.getByText(l).props.className)).toContain('text-[14px] leading-[20px] font-semibold text-report-muted');
    expect(screen.getByTestId('signup-name-input').props.placeholder).toBe('Your name or team');
    expect(screen.getByTestId('signup-email-input').props.placeholder).toBe('you@example.com');
    expect(screen.getByTestId('signup-password-input').props.placeholder).toBe('Password');
    expect(screen.getByTestId('signup-password-input').props.textContentType).toBe('newPassword');
    expect(screen.queryByTestId('signup-confirm-input')).toBeNull();
    expect(screen.queryByPlaceholderText('Confirm password')).toBeNull();
    expect(String(screen.getByText('At least 6 characters.').props.className)).toContain('text-[13px] leading-[18px] text-report-soft');
    fireEvent.press(screen.getByRole('button', { name: 'Show password' }));
    expect(screen.getByTestId('signup-password-input').props.secureTextEntry).toBe(false);
    for (const b of ['signup-name-box', 'signup-email-box', 'signup-password-box']) expect(cls(b)).toContain('border border-report-field');
  });
  it('the terms box: a 44 px checkbox row, 14/20 #4d4841, with the two links opening the web pages', () => {
    render(<Page />);
    const box = screen.getByRole('checkbox');
    expect(box.props.accessibilityState).toEqual(expect.objectContaining({ checked: false }));
    expect(String(box.props.className)).toContain('min-h-[44px]');
    expect(String(screen.getByTestId('signup-terms-mark').props.className)).toContain('h-[22px] w-[22px] items-center justify-center rounded-[2px] border bg-report-card');
    // the picture pair (create-account.html:269 at 390): the unticked box is the native checkbox the mock renders, 1 px #767676, radius 2
    expect(screen.getByTestId('signup-terms-mark').props.style).toEqual(expect.objectContaining({ borderColor: '#767676' }));
    fireEvent.press(box);
    expect(screen.getByRole('checkbox').props.accessibilityState).toEqual(expect.objectContaining({ checked: true }));
    expect(String(screen.getByTestId('signup-terms-mark').props.className)).toContain('bg-report-ink');
    fireEvent.press(screen.getByTestId('signup-terms-terms'));
    fireEvent.press(screen.getByTestId('signup-terms-privacy'));
    expect(mockOpenPage.mock.calls).toEqual([['terms'], ['privacy']]);
  });
  it('a short password: Use at least 6 characters. under a red password box, no call', async () => {
    render(<Page />);
    fill('A', 'a@example.invalid', '123');
    fireEvent.press(screen.getByRole('checkbox'));
    await act(async () => { fireEvent.press(screen.getByTestId('signup-submit')); });
    expect(mockSignUp).not.toHaveBeenCalled();
    const e = screen.getByTestId('signup-error');
    expect(within(e).getByText('Use at least 6 characters.')).toBeTruthy();
    expect(String(e.props.className)).toContain('text-[14px] leading-[20px] text-report-no');
    expect(cls('signup-password-box')).toContain('border-report-no');
    expect(screen.queryByText('At least 6 characters.')).toBeNull();
  });
  it('an unticked box: Tick the box to continue. under the box, no call', async () => {
    render(<Page />);
    fill('A', 'a@example.invalid', '123456');
    await act(async () => { fireEvent.press(screen.getByTestId('signup-submit')); });
    expect(mockSignUp).not.toHaveBeenCalled();
    expect(String(screen.getByTestId('signup-terms-error').props.className)).toContain('text-report-no');
    expect(screen.getByText('Tick the box to continue.')).toBeTruthy();
  });
  it('Create account sends the email, the password, the redirect and the full name; a second press while busy does not call again', async () => {
    let finish: (v: unknown) => void = () => undefined;
    mockSignUp.mockImplementation(() => new Promise((r) => { finish = r; }));
    render(<Page />);
    expect(cls('signup-submit')).toContain('min-h-[48px] w-full items-center justify-center rounded-[12px] bg-report-amber');
    fill('Harbourline Realty Team', 'a@example.invalid', '123456');
    fireEvent.press(screen.getByRole('checkbox'));
    await act(async () => { fireEvent.press(screen.getByTestId('signup-submit')); });
    expect(screen.getByText('Creating account…')).toBeTruthy();
    await act(async () => { fireEvent.press(screen.getByTestId('signup-submit')); });
    expect(mockSignUp).toHaveBeenCalledTimes(1);
    expect(mockSignUp).toHaveBeenCalledWith({ email: 'a@example.invalid', password: '123456', options: { emailRedirectTo: 'maxbld://auth/confirm', data: { full_name: 'Harbourline Realty Team' } } });
    await act(async () => { finish({ data: { session: null }, error: null }); });
    expect(screen.getByTestId('signup-check-email')).toBeTruthy();
  });
  it('Already have an account? then Log in: a 44 px link, back with history else replace', () => {
    render(<Page />);
    expect(String(screen.getByText('Already have an account?').props.className)).toContain('text-[14px] leading-[20px] text-report-muted');
    const l = screen.getByTestId('sign-in-link');
    expect([l.props.accessibilityRole, l.props.accessibilityLabel]).toEqual(['button', 'Log in']);
    fireEvent.press(l);
    expect(mockRouter.replace).toHaveBeenCalledWith('/(auth)/sign-in');
    const src = fs.readFileSync(path.resolve(__dirname, '../app/(auth)/sign-up.tsx'), 'utf8');
    expect(src).toMatch(/testID="sign-in-link"[\s\S]{0,40}className="min-h-\[44px\] justify-center"|className="min-h-\[44px\] justify-center"[\s\S]{0,40}testID="sign-in-link"/);
  });
  it('the footer: three links open the web pages; © MaxBLD', () => {
    render(<Page />);
    for (const [label, page] of [['Terms of Service', 'terms'], ['Privacy Policy', 'privacy'], ['Help & Support', 'help']] as const) {
      fireEvent.press(screen.getByRole('link', { name: label }));
      expect(mockOpenPage).toHaveBeenLastCalledWith(page);
    }
    expect(screen.getByText('© MaxBLD')).toBeTruthy();
  });
});

describe('Check your email (create-account.html state 3)', () => {
  const toCheck = async () => {
    mockSignUp.mockResolvedValue({ data: { session: null }, error: null });
    render(<Page />);
    fill('A', 'a@example.invalid', '123456');
    fireEvent.press(screen.getByRole('checkbox'));
    await act(async () => { fireEvent.press(screen.getByTestId('signup-submit')); });
  };
  it('the title, the lead with the address, Resend link, Back to log in and the Not there? line', async () => {
    await toCheck();
    expect(screen.getByRole('header', { name: 'Check your email' })).toBeTruthy();
    expect(screen.getByText(/We sent a link to/)).toBeTruthy();
    expect(screen.getByText('a@example.invalid')).toBeTruthy();
    expect(screen.getByText(/Open it on this device to finish\./)).toBeTruthy();
    expect(cls('signup-resend')).toContain('bg-report-button border border-report-button-border');
    await act(async () => { fireEvent.press(screen.getByRole('button', { name: 'Resend link' })); });
    expect(mockResend).toHaveBeenCalledWith('a@example.invalid');
    expect(screen.getByTestId('signup-resend-message')).toBeTruthy();
    fireEvent.press(screen.getByRole('button', { name: 'Back to log in' }));
    expect(mockRouter.replace).toHaveBeenCalledWith('/(auth)/sign-in');
    expect(String(screen.getByText(/Not there\? Check your spam folder\. Wrong address\?/).props.className)).toContain('text-[13px] leading-[18px] text-report-soft');
  });
  it('Use a different email returns to the form with the typed values', async () => {
    await toCheck();
    fireEvent.press(screen.getByTestId('signup-different-email'));
    expect(screen.queryByTestId('signup-check-email')).toBeNull();
    expect(screen.getByTestId('signup-email-input').props.value).toBe('a@example.invalid');
  });
});

describe('Confirm (create-account.html state 5)', () => {
  it('a missing code: Link expired, Ask for a new link., Back to log in replaces to log in', async () => {
    mockParams = {};
    render(<View style={{ width: 375 }}><Confirm /></View>);
    await act(async () => undefined);
    expect(screen.getByRole('header', { name: 'Link expired' })).toBeTruthy();
    expect(screen.getByText('Ask for a new link.')).toBeTruthy();
    expect(screen.getByText('MaxBLD')).toBeTruthy();
    const b = screen.getByTestId('confirm-back-to-sign-in');
    expect(b.props.accessibilityLabel).toBe('Back to log in');
    fireEvent.press(b);
    expect(mockRouter.replace).toHaveBeenCalledWith('/(auth)/sign-in');
    expect(String(screen.getByTestId('confirm-screen').props.className)).toContain('bg-report-page');
  });
  it('the same-device failure keeps its own words on the same frame', async () => {
    mockParams = { code: 'x' };
    mockExchange.mockResolvedValue({ ok: false, reason: 'same-device' });
    render(<Confirm />);
    await act(async () => undefined);
    expect(screen.getByTestId('confirm-error-same-device')).toBeTruthy();
    expect(screen.getByRole('header', { name: 'Almost there' })).toBeTruthy();
  });
});
