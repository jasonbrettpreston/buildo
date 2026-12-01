// SPEC LINK: docs/specs/03-mobile/93_mobile_auth.md §4 (the sign-in screen, dated note 2026-11-30), §5, docs/specs/03-mobile/98_mobile_testing_protocol.md §4
//            (behaviour tests), docs/specs/00-architecture/117_maxbld_brand.md §6 and §7 (Daylight).
//
// task-313 McApp card 1 (PLAN-313-v1 M8, T8; phone walk finding 7: a wrong email showed nothing). A wrong email or password takes one path:
// signInWithPassword, handleAuthError, mapSupabaseError, which always returns text. The email handler closes the keyboard first. This test pins the
// order and the text; the occlusion itself is proven only on a device.
// task-271 McApp card 2 (PLAN-271-v2 M9, T9; RR-0524, MORNING-DECISIONS.md:2714, "Choice B is the user friendly one"): the boxes are on the page on
// first render, with no Continue with Email and no Back; the typed email stays after a failed log in and after Create account and back; the boxes sit
// inside a ScrollView inside a KeyboardAvoidingView; Google while the email log in is in flight starts nothing; both links are 44 px.
// task-479 (PLAN-479-phone-now commit 4; RR-0582, MORNING-DECISIONS.md:3006 "They should follow or be exactly the same are the MAxBLD Small Pages";
// RR-0583, :3010 "MAX BLD logo and tagline line need to be in the same place - modularize the build"): the page is Small Pages v8 login.html, value by
// value. The two-tone lockup (Max in ink, BLD #b45309 900), the tagline Lot Intelligence in capitals 600 12/16 at 1.68, the title Log in 700 22/28,
// the labels 600 14/20 in #4d4841, the boxes (white, 1 px #8a8172, radius 12, 2 px #9a4a07 when focused (D6), #b3261e when wrong), the placeholders
// you@example.com and Password, Show, Forgot password? (the web reset page in the in-app sheet), Log in and Logging in… at 0.85, the error 14/20
// #b3261e on the left under the password box (the password clears and the email stays, mock note A23), or, Continue with Google, Apple's own
// Continue button (iOS only, D3), New to MaxBLD? Create account, and the footer of three links and © MaxBLD. The page renders inside a 375 px View.
require('react-native-css-interop/test');
import * as React from 'react';
import { Keyboard, Platform, View } from 'react-native';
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
const mockImpact = jest.fn(async () => undefined);
jest.mock('expo-haptics', () => ({ notificationAsync: jest.fn(async () => undefined), impactAsync: (...a: unknown[]) => mockImpact(...(a as [])), NotificationFeedbackType: { Success: 'success', Error: 'error' }, ImpactFeedbackStyle: { Light: 'light', Medium: 'medium', Heavy: 'heavy' } }));
const mockAppleSignIn = jest.fn();
jest.mock('expo-apple-authentication', () => {
  const R = jest.requireActual('react');
  const { View } = jest.requireActual('react-native');
  return {
    AppleAuthenticationButton: (p: Record<string, unknown>) => R.createElement(View, { testID: 'apple-button', ...p }),
    AppleAuthenticationButtonType: { SIGN_IN: 0, CONTINUE: 1, SIGN_UP: 2 },
    AppleAuthenticationButtonStyle: { WHITE: 0, WHITE_OUTLINE: 1, BLACK: 2 },
    AppleAuthenticationScope: { FULL_NAME: 0, EMAIL: 1 },
    signInAsync: (...a: unknown[]) => mockAppleSignIn(...a),
  };
});
const mockGoogleSignIn = jest.fn();
// task-479 commit 6: a success answer is the object the free API returns ({ type: 'success', data }).
jest.mock('@react-native-google-signin/google-signin', () => ({ GoogleSignin: { configure: jest.fn(), hasPlayServices: jest.fn(async () => true), signIn: (...a: unknown[]) => mockGoogleSignIn(...a) }, isSuccessResponse: (r: { type?: string } | undefined) => r?.type === 'success', isErrorWithCode: () => false, statusCodes: {} }));
jest.mock('@gorhom/bottom-sheet', () => ({ __esModule: true, ...jest.requireActual('@gorhom/bottom-sheet/mock') }));
jest.mock('@sentry/react-native', () => ({ captureException: jest.fn(), captureMessage: jest.fn(), addBreadcrumb: jest.fn() }));
const mockSignIn = jest.fn();
const mockIdToken = jest.fn();
jest.mock('@/lib/supabase', () => ({ supabase: { auth: { signInWithPassword: (...a: unknown[]) => mockSignIn(...a), signInWithIdToken: (...a: unknown[]) => mockIdToken(...a), linkIdentity: jest.fn() } } }));
// task-476 commit 4: the banner's Resend is the one phone resend of confirmEmail.ts (the real constants, the call mocked).
const mockResend = jest.fn();
jest.mock('@/lib/confirmEmail', () => ({ ...jest.requireActual<Record<string, unknown>>('@/lib/confirmEmail'), resendSignupConfirmation: (...a: unknown[]) => mockResend(...a) }));
const mockTrack = jest.fn();
jest.mock('@/lib/analytics', () => ({ track: (...a: unknown[]) => mockTrack(...a) }));
jest.mock('@/lib/appleAuth', () => ({ prepareAppleNonce: jest.fn(async () => ({ rawNonce: 'raw-nonce', hashedNonce: 'hashed-nonce' })) }));
const mockOpenPage = jest.fn(async () => undefined);
const mockOpenReset = jest.fn(async () => undefined);
jest.mock('@/lib/maxbldHelp', () => ({ openMaxbldPage: (...a: unknown[]) => mockOpenPage(...(a as [])), openResetPassword: (...a: unknown[]) => mockOpenReset(...(a as [])) }));
jest.mock('@/components/auth/GoogleSignInButton', () => {
  const R = jest.requireActual('react');
  const { Pressable } = jest.requireActual('react-native');
  return { GoogleSignInButton: (p: { onPress: () => void; label?: string }) => R.createElement(Pressable, { testID: 'google-button', onPress: p.onPress, accessibilityLabel: p.label }) };
});
jest.mock('@/components/auth/PhoneInputField', () => ({ PhoneInputField: () => null }));
jest.mock('@/components/auth/OtpInputField', () => ({ OtpInputField: () => null }));
// task-479 commit 6: the sheet mock records expand and close and shows its primary action, so a test can press Back to log in.
const mockSheetExpand = jest.fn();
const mockSheetClose = jest.fn();
jest.mock('@/components/auth/AccountLinkingSheet', () => {
  const R = jest.requireActual('react');
  const { Pressable } = jest.requireActual('react-native');
  return {
    AccountLinkingSheet: R.forwardRef((p: { newMethod: string; onLinkPress: () => void }, ref: unknown) => {
      R.useImperativeHandle(ref, () => ({ expand: mockSheetExpand, close: mockSheetClose }));
      return R.createElement(Pressable, { testID: 'linking-sheet-back', onPress: p.onLinkPress, accessibilityHint: p.newMethod });
    }),
  };
});

const SignIn = require('../app/(auth)/sign-in').default as React.ComponentType;
const SRC = fs.readFileSync(path.resolve(__dirname, '../app/(auth)/sign-in.tsx'), 'utf8');
/** The three pages render inside a 375 px wide View (plan section 4). */
const Page = () => <View style={{ width: 375 }}><SignIn /></View>;
const cls = (id: string) => String(screen.getByTestId(id).props.className);

beforeEach(() => {
  mockSignIn.mockReset();
  mockGoogleSignIn.mockReset(); mockAppleSignIn.mockReset(); mockIdToken.mockReset(); mockTrack.mockClear(); mockSheetExpand.mockClear(); mockSheetClose.mockClear();
  mockOpenPage.mockClear(); mockOpenReset.mockClear();
  mockParams = {}; mockResend.mockReset(); mockImpact.mockClear();
  mockRouter.push.mockClear(); mockRouter.replace.mockClear(); mockRouter.back.mockClear(); mockRouter.canGoBack.mockReset(); mockRouter.canGoBack.mockReturnValue(false);
});

describe('sign-in: a wrong email or password shows the error with the keyboard closed (finding 7)', () => {
  it('invalid_credentials: Keyboard.dismiss is called before the call, and the mock sentence is shown', async () => {
    const order: string[] = [];
    const dismiss = jest.spyOn(Keyboard, 'dismiss').mockImplementation(() => { order.push('dismiss'); });
    mockSignIn.mockImplementation(async () => { order.push('signIn'); return { data: { user: null }, error: { code: 'invalid_credentials', message: 'Invalid login credentials' } }; });
    render(<Page />);
    fireEvent.changeText(screen.getByTestId('email-input'), 'wrong@example.invalid');
    fireEvent.changeText(screen.getByTestId('password-input'), 'not-the-password');
    await act(async () => { fireEvent.press(screen.getByTestId('email-submit')); });
    expect(dismiss).toHaveBeenCalled();
    expect(order).toEqual(['dismiss', 'signIn']);
    expect(screen.getByText('Wrong email or password. Try again or reset your password.')).toBeTruthy();
    dismiss.mockRestore();
  });
  it('an empty form still closes the keyboard and says what is missing', async () => {
    const dismiss = jest.spyOn(Keyboard, 'dismiss').mockImplementation(() => undefined);
    render(<Page />);
    await act(async () => { fireEvent.press(screen.getByTestId('email-submit')); });
    expect(dismiss).toHaveBeenCalled();
    expect(mockSignIn).not.toHaveBeenCalled();
    expect(screen.getByText('Enter your email and password.')).toBeTruthy();
    dismiss.mockRestore();
  });
});

describe('task-271 sign-in choice B: the boxes on the page, no email step, no Back (RR-0524)', () => {
  type N = { props: Record<string, unknown>; type: unknown; children: N[] | null; parent: N | null };
  it('on first render, with no press: the boxes, Log in and Google are present; no email-button, no Continue with Email, no Back', () => {
    render(<Page />);
    for (const id of ['email-input', 'password-input', 'email-submit', 'google-button']) expect([id, !!screen.queryByTestId(id)]).toEqual([id, true]);
    expect(screen.queryByTestId('email-button')).toBeNull();
    expect(screen.queryByText('Continue with Email')).toBeNull();
    expect(screen.queryByText('Back')).toBeNull();
  });
  it('order in the tree (login.html:265-272): email-input, password-input, the error line, email-submit, then Google', async () => {
    render(<Page />);
    await act(async () => { fireEvent.press(screen.getByTestId('email-submit')); });
    const ids: string[] = [];
    const walk = (n: N | string | null): void => {
      if (n === null || typeof n === 'string') return;
      const id = n.props?.testID;
      if (typeof id === 'string' && !ids.includes(id)) ids.push(id);
      for (const c of n.children ?? []) walk(c as N);
    };
    walk(screen.toJSON() as unknown as N);
    const at = (id: string) => ids.indexOf(id);
    const seq = ['email-input', 'password-input', 'sign-in-error', 'email-submit', 'google-button'].map(at);
    expect(seq.every((v) => v >= 0)).toBe(true);
    expect([...seq].sort((a, b) => a - b)).toEqual(seq);
  });
  it('after a failed log in the email box still holds what was typed and the password clears (mock note A23)', async () => {
    mockSignIn.mockResolvedValue({ data: { user: null }, error: { code: 'invalid_credentials', message: 'Invalid login credentials' } });
    jest.spyOn(Keyboard, 'dismiss').mockImplementation(() => undefined);
    render(<Page />);
    fireEvent.changeText(screen.getByTestId('email-input'), 'a@example.invalid');
    fireEvent.changeText(screen.getByTestId('password-input'), 'pw');
    await act(async () => { fireEvent.press(screen.getByTestId('email-submit')); });
    expect(screen.getByTestId('email-input').props.value).toBe('a@example.invalid');
    expect(screen.getByTestId('password-input').props.value).toBe('');
  });
  it('Create account is a push (the same log in stays under it, so back keeps the typed email)', () => {
    render(<Page />);
    fireEvent.changeText(screen.getByTestId('email-input'), 'b@example.invalid');
    fireEvent.press(screen.getByTestId('sign-up-link'));
    expect(mockRouter.push).toHaveBeenCalledWith('/(auth)/sign-up');
    expect(mockRouter.replace).not.toHaveBeenCalled();
    expect(screen.getByTestId('email-input').props.value).toBe('b@example.invalid');
  });
  it('the boxes sit inside a ScrollView inside a KeyboardAvoidingView (structure only)', () => {
    render(<Page />);
    const scroll = screen.getByTestId('sign-in-scroll');
    const kav = screen.getByTestId('sign-in-keyboard');
    expect(scroll.props.keyboardShouldPersistTaps).toBe('handled');
    expect(within(scroll).getByTestId('email-input')).toBeTruthy();
    expect(within(kav).getByTestId('sign-in-scroll')).toBeTruthy();
  });
  it('pressing Google while the email log in is in flight starts nothing (the existing guard)', async () => {
    jest.spyOn(Keyboard, 'dismiss').mockImplementation(() => undefined);
    let finish: (v: unknown) => void = () => undefined;
    mockSignIn.mockImplementation(() => new Promise((r) => { finish = r; }));
    render(<Page />);
    fireEvent.changeText(screen.getByTestId('email-input'), 'a@example.invalid');
    fireEvent.changeText(screen.getByTestId('password-input'), 'pw');
    await act(async () => { fireEvent.press(screen.getByTestId('email-submit')); });
    await act(async () => { fireEvent.press(screen.getByTestId('google-button')); });
    expect(mockGoogleSignIn).not.toHaveBeenCalled();
    await act(async () => { finish({ data: { user: null }, error: { code: 'invalid_credentials', message: 'x' } }); });
  });
  it('the Create account link has a role, a label and the 44 px class', () => {
    render(<Page />);
    const l = screen.getByTestId('sign-up-link');
    expect([l.props.accessibilityRole, l.props.accessibilityLabel]).toEqual(['button', 'Create account']);
    expect(SRC).toMatch(/testID="sign-up-link"[\s\S]{0,200}className="min-h-\[44px\] justify-center"/);
  });
});

describe('task-479 the Log in page is Small Pages v8 login.html (commit 4)', () => {
  it('the lockup: one Text MaxBLD, BLD in #b45309 900 inside it, Max 800 24/28 at -0.72 in ink; the tagline Lot Intelligence in capitals', () => {
    render(<Page />);
    const wm = screen.getByTestId('auth-wordmark');
    expect(wm.props.className).toEqual(expect.stringContaining('text-[24px] leading-[28px] font-extrabold tracking-[-0.72px] text-report-ink'));
    const bld = screen.getByText('BLD');
    expect(bld.props.style).toEqual(expect.objectContaining({ color: '#b45309' }));
    expect(String(bld.props.className)).toContain('font-black');
    expect(screen.getByText('MaxBLD')).toBeTruthy();
    const tag = screen.getByText('Lot Intelligence');
    expect(String(tag.props.className)).toEqual(expect.stringContaining('text-[12px] leading-[16px] font-semibold tracking-[1.68px] uppercase text-report-muted'));
    expect(screen.queryByText(/Leads for the trades/)).toBeNull();
  });
  it('the screen: paper ground, top aligned on the left axis, 48 top, 16 sides, 32 bottom, 24 between groups (no centring)', () => {
    render(<Page />);
    expect(cls('sign-in-screen')).toContain('bg-report-page');
    const cc = screen.getByTestId('sign-in-scroll').props.contentContainerStyle as Record<string, unknown>;
    expect(cc).toEqual({ flexGrow: 1, paddingTop: 48, paddingHorizontal: 16, paddingBottom: 32, gap: 24 });
  });
  it('the title Log in is a header, 700 22/28 at -0.22 in ink', () => {
    render(<Page />);
    const h = screen.getByRole('header', { name: 'Log in' });
    expect(String(h.props.className)).toEqual(expect.stringContaining('text-[22px] leading-[28px] font-bold tracking-[-0.22px] text-report-ink'));
  });
  it('the labels Email and Password are 600 14/20 #4d4841; the placeholders are you@example.com and Password in #655f55', () => {
    render(<Page />);
    for (const l of ['Email', 'Password']) expect(String(screen.getByText(l).props.className)).toContain('text-[14px] leading-[20px] font-semibold text-report-muted');
    expect(screen.getByTestId('email-input').props.placeholder).toBe('you@example.com');
    expect(screen.getByTestId('password-input').props.placeholder).toBe('Password');
    expect(screen.getByTestId('email-input').props.placeholderTextColor).toBe('#655f55');
    expect(screen.getByTestId('password-input').props.placeholderTextColor).toBe('#655f55');
  });
  it('the boxes: white, 1 px #8a8172, radius 12, 12/16 padding; 2 px #9a4a07 when focused (D6)', () => {
    render(<Page />);
    for (const b of ['email-box', 'password-box']) expect(cls(b)).toEqual(expect.stringContaining('min-h-[50px] flex-row items-center rounded-[12px] bg-report-card border border-report-field px-[16px] py-[12px]'));
    fireEvent(screen.getByTestId('email-input'), 'focus');
    expect(cls('email-box')).toEqual(expect.stringContaining('border-2 border-report-amber-ink px-[15px] py-[11px]'));
    expect(cls('password-box')).toContain('border border-report-field');
    fireEvent(screen.getByTestId('email-input'), 'blur');
    expect(cls('email-box')).toContain('border border-report-field');
  });
  it('Show reveals the password and turns to Hide; it is a 44 px 600 14/20 link', () => {
    render(<Page />);
    expect(screen.getByTestId('password-input').props.secureTextEntry).toBe(true);
    const show = screen.getByRole('button', { name: 'Show password' });
    expect(String(show.props.className)).toContain('min-h-[44px]');
    fireEvent.press(show);
    expect(screen.getByTestId('password-input').props.secureTextEntry).toBe(false);
    expect(screen.getByText('Hide')).toBeTruthy();
    expect(String(screen.getByText('Hide').props.className)).toContain('text-[14px] leading-[20px] font-semibold text-report-ink');
  });
  it('Forgot password? is a 44 px link that opens the web reset page (RR-0582)', () => {
    render(<Page />);
    const f = screen.getByRole('link', { name: 'Forgot password?' });
    expect(String(f.props.className)).toContain('min-h-[44px]');
    fireEvent.press(f);
    expect(mockOpenReset).toHaveBeenCalledTimes(1);
  });
  it('Log in: amber, ink 700 16/24, 48 high, radius 12; while busy Logging in… at 0.85 and a second press does not call again', async () => {
    jest.spyOn(Keyboard, 'dismiss').mockImplementation(() => undefined);
    let finish: (v: unknown) => void = () => undefined;
    mockSignIn.mockImplementation(() => new Promise((r) => { finish = r; }));
    render(<Page />);
    expect(cls('email-submit')).toEqual(expect.stringContaining('min-h-[48px] w-full items-center justify-center rounded-[12px] bg-report-amber'));
    expect(String(within(screen.getByTestId('email-submit')).getByText('Log in').props.className)).toContain('text-[16px] leading-[24px] font-bold text-report-ink');
    fireEvent.changeText(screen.getByTestId('email-input'), 'a@example.invalid');
    fireEvent.changeText(screen.getByTestId('password-input'), 'pw');
    await act(async () => { fireEvent.press(screen.getByTestId('email-submit')); });
    expect(screen.getByText('Logging in…')).toBeTruthy();
    expect(screen.getByTestId('email-submit').props.style).toEqual(expect.objectContaining({ opacity: 0.85 }));
    await act(async () => { fireEvent.press(screen.getByTestId('email-submit')); });
    expect(mockSignIn).toHaveBeenCalledTimes(1);
    await act(async () => { finish({ data: { user: null }, error: { code: 'invalid_credentials', message: 'x' } }); });
    expect(screen.queryByText('Logging in…')).toBeNull();
  });
  it('the main button carries both shadow layers of the mock (boxShadow list, login.html:127)', () => {
    render(<Page />);
    expect(screen.getByTestId('email-submit').props.style).toEqual(expect.objectContaining({ boxShadow: '0 1px 2px rgba(70,50,20,0.12), 0 6px 16px rgba(217,119,6,0.2)' }));
  });
  it('a wrong password: both boxes red, the error 14/20 #b3261e on the left under the password box', async () => {
    jest.spyOn(Keyboard, 'dismiss').mockImplementation(() => undefined);
    mockSignIn.mockResolvedValue({ data: { user: null }, error: { code: 'invalid_credentials', message: 'x' } });
    render(<Page />);
    fireEvent.changeText(screen.getByTestId('email-input'), 'a@example.invalid');
    fireEvent.changeText(screen.getByTestId('password-input'), 'pw');
    await act(async () => { fireEvent.press(screen.getByTestId('email-submit')); });
    expect(cls('email-box')).toContain('border-report-no');
    expect(cls('password-box')).toContain('border-report-no');
    const e = screen.getByTestId('sign-in-error');
    expect(String(e.props.className)).toEqual(expect.stringContaining('text-[14px] leading-[20px] text-report-no'));
    expect(String(e.props.className)).not.toContain('text-center');
    expect(e.props.accessibilityRole).toBe('alert');
  });
  it('or sits between two 1 px #e9e3d8 lines, 13/18 #655f55; Google reads Continue with Google', () => {
    render(<Page />);
    expect(String(screen.getByText('or').props.className)).toContain('text-[13px] leading-[18px] text-report-soft');
    expect(screen.getAllByTestId('or-line').map((n) => String(n.props.className))).toEqual(['h-px flex-1 bg-report-line', 'h-px flex-1 bg-report-line']);
    expect(screen.getByTestId('google-button').props.accessibilityLabel).toBe('Continue with Google');
  });
  it('iOS: Apple\'s own button, type CONTINUE, style WHITE_OUTLINE, radius 12, 48 high (D3)', () => {
    jest.replaceProperty(Platform, 'OS', 'ios');
    render(<Page />);
    const a = screen.getByTestId('apple-button');
    expect([a.props.buttonType, a.props.buttonStyle, a.props.cornerRadius]).toEqual([1, 1, 12]);
    expect(a.props.style).toEqual({ width: '100%', height: 48 });
  });
  it('Android: no Apple button', () => {
    jest.replaceProperty(Platform, 'OS', 'android');
    render(<Page />);
    expect(screen.queryByTestId('apple-button')).toBeNull();
  });
  it('New to MaxBLD? 14/20 #4d4841 then the Create account link 600 ink underlined', () => {
    render(<Page />);
    expect(String(screen.getByText('New to MaxBLD?').props.className)).toContain('text-[14px] leading-[20px] text-report-muted');
    expect(String(screen.getByText('Create account').props.className)).toContain('text-[14px] leading-[20px] font-semibold text-report-ink underline');
  });
  it('the footer: Terms of Service, Privacy Policy, Help & Support open the web pages; © MaxBLD 13/18 #655f55', () => {
    render(<Page />);
    for (const [label, page] of [['Terms of Service', 'terms'], ['Privacy Policy', 'privacy'], ['Help & Support', 'help']] as const) {
      const l = screen.getByRole('link', { name: label });
      expect(String(l.props.className)).toContain('min-h-[44px]');
      expect(String(screen.getByText(label).props.className)).toContain('text-[13px] leading-[18px] text-report-muted');
      fireEvent.press(l);
      expect(mockOpenPage).toHaveBeenLastCalledWith(page);
    }
    expect(String(screen.getByText('© MaxBLD').props.className)).toContain('text-[13px] leading-[18px] text-report-soft');
  });
});

// task-479 commit 6 (RR-0582, MORNING-DECISIONS.md:3006): Google and Apple come from one hook, src/hooks/useProviderSignIn.ts, which owns the
// linking state, the sheet ref and the one in-flight guard; Log in and Create account both use it (Create account's cases: signUp.behaviour.test.tsx).
describe('task-479 commit 6: Google and Apple on Log in through useProviderSignIn', () => {
  const googleOk = { type: 'success', data: { idToken: 'google-id-token', user: { email: 'a@example.invalid' } } };
  it('the page takes the two handlers and the sheet from the hook (no second copy in the page)', () => {
    expect(SRC).toMatch(/useProviderSignIn\(/);
    expect(SRC).not.toMatch(/signInWithIdToken/);
    expect(SRC).not.toMatch(/AppleAuthentication\.signInAsync/);
  });
  it('Google: a provider error shows the mapped words on the error line under the password box', async () => {
    mockGoogleSignIn.mockResolvedValue(googleOk);
    mockIdToken.mockResolvedValue({ data: { user: null }, error: { code: 'over_request_rate_limit' } });
    render(<Page />);
    await act(async () => { fireEvent.press(screen.getByTestId('google-button')); });
    expect(mockIdToken).toHaveBeenCalledWith({ provider: 'google', token: 'google-id-token' });
    expect(within(screen.getByTestId('sign-in-error')).getByText('Too many attempts. Try again in a few minutes.')).toBeTruthy();
    expect(mockTrack).toHaveBeenCalledWith('auth_method_failed', { method: 'google', code: 'over_request_rate_limit' });
    expect(mockSheetExpand).not.toHaveBeenCalled();
  });
  it('Google: a second tap while the first is in flight does not open the picker again', async () => {
    let finish: (v: unknown) => void = () => undefined;
    mockGoogleSignIn.mockImplementation(() => new Promise((r) => { finish = r; }));
    render(<Page />);
    await act(async () => { fireEvent.press(screen.getByTestId('google-button')); });
    await act(async () => { fireEvent.press(screen.getByTestId('google-button')); });
    expect(mockGoogleSignIn).toHaveBeenCalledTimes(1);
    await act(async () => { finish({ type: 'cancelled', data: null }); });
  });
  it('Google: an email that already has an account opens the linking sheet naming Google; Back to log in closes it', async () => {
    mockGoogleSignIn.mockResolvedValue(googleOk);
    mockIdToken.mockResolvedValue({ data: { user: null }, error: { code: 'email_exists' } });
    render(<Page />);
    await act(async () => { fireEvent.press(screen.getByTestId('google-button')); });
    expect(mockSheetExpand).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId('linking-sheet-back').props.accessibilityHint).toBe('Google');
    expect(mockTrack).toHaveBeenCalledWith('auth_account_link_shown', { new_method: 'google' });
    expect(screen.queryByTestId('sign-in-error')).toBeNull();
    fireEvent.press(screen.getByTestId('linking-sheet-back'));
    expect(mockSheetClose).toHaveBeenCalledTimes(1);
    expect(mockRouter.replace).not.toHaveBeenCalled();
  });
  it('Apple (iOS): a provider error shows the mapped words; the hash goes to Apple and the raw nonce to the server', async () => {
    jest.replaceProperty(Platform, 'OS', 'ios');
    mockAppleSignIn.mockResolvedValue({ identityToken: 'apple-id-token', email: 'a@example.invalid' });
    mockIdToken.mockResolvedValue({ data: { user: null }, error: { code: 'over_request_rate_limit' } });
    render(<Page />);
    await act(async () => { fireEvent(screen.getByTestId('apple-button'), 'press'); });
    expect(mockAppleSignIn).toHaveBeenCalledWith(expect.objectContaining({ nonce: 'hashed-nonce' }));
    expect(mockIdToken).toHaveBeenCalledWith({ provider: 'apple', token: 'apple-id-token', nonce: 'raw-nonce' });
    expect(within(screen.getByTestId('sign-in-error')).getByText('Too many attempts. Try again in a few minutes.')).toBeTruthy();
  });
  it('Apple (iOS): a second tap while the first is in flight does not open Apple again; Apple while Google is in flight starts nothing', async () => {
    jest.replaceProperty(Platform, 'OS', 'ios');
    let finish: (v: unknown) => void = () => undefined;
    mockAppleSignIn.mockImplementation(() => new Promise((r) => { finish = r; }));
    render(<Page />);
    await act(async () => { fireEvent(screen.getByTestId('apple-button'), 'press'); });
    await act(async () => { fireEvent(screen.getByTestId('apple-button'), 'press'); });
    await act(async () => { fireEvent.press(screen.getByTestId('google-button')); });
    expect(mockAppleSignIn).toHaveBeenCalledTimes(1);
    expect(mockGoogleSignIn).not.toHaveBeenCalled();
    await act(async () => { finish(Promise.reject(Object.assign(new Error('x'), { code: 'ERR_REQUEST_CANCELED' }))); });
  });
});

// RR-0605 item 3 (MORNING-DECISIONS.md:3109, operator, verbatim: "3. yes", to "put Google's G logo back on Continue with Google"): the G mark the
// button had before commit 4 (20 px, the four brand colours, 12 px before the words) comes back; the words are unchanged. A ruled departure (D10).
describe('task-479 the Google button carries the G mark again (RR-0605 item 3, departure D10)', () => {
  const { GoogleSignInButton: RealGoogle } = jest.requireActual('@/components/auth/GoogleSignInButton') as typeof import('@/components/auth/GoogleSignInButton');
  type N = { props: Record<string, unknown>; children: (N | string)[] | null };
  it('the G mark, 20 by 20 in the four colours, sits 12 px before the words Continue with Google; the button look is unchanged', () => {
    render(<RealGoogle onPress={() => undefined} label="Continue with Google" />);
    const mark = screen.getByTestId('google-g-mark');
    expect([mark.props.width, mark.props.height]).toEqual([20, 20]);
    const src = fs.readFileSync(path.resolve(__dirname, '../src/components/auth/GoogleSignInButton.tsx'), 'utf8');
    for (const c of ['#FFC107', '#FF3D00', '#4CAF50', '#1976D2']) expect(src).toContain(`fill="${c}"`);
    expect(String(screen.getByTestId('google-g-mark-box').props.className)).toBe('mr-[12px]');
    const btn = screen.getByTestId('google-sign-in-button');
    expect(String(btn.props.className)).toContain('min-h-[48px] w-full flex-row items-center justify-center rounded-[12px] bg-report-button border border-report-button-border');
    expect(String(screen.getByText('Continue with Google').props.className)).toContain('text-[16px] leading-[24px] font-semibold text-report-ink');
    // order: the mark before the words
    const order: string[] = [];
    const walk = (n: N | string | null): void => {
      if (n === null) return;
      if (typeof n === 'string') { order.push(n); return; }
      if (n.props?.testID === 'google-g-mark-box') order.push('mark');
      for (const c of n.children ?? []) walk(c);
    };
    walk(screen.toJSON() as unknown as N);
    expect(order).toEqual(['mark', 'Continue with Google']);
  });
  it('while busy the spinner stands alone (no mark, no words)', () => {
    render(<RealGoogle onPress={() => undefined} loading label="Continue with Google" />);
    expect(screen.queryByTestId('google-g-mark')).toBeNull();
    expect(screen.queryByText('Continue with Google')).toBeNull();
  });
});

describe('task-271 sign-up: the link back to log in (nav lock row 22)', () => {
  const src = fs.readFileSync(path.resolve(__dirname, '../app/(auth)/sign-up.tsx'), 'utf8');
  it('the link has a role and a label, goes back with history and replaces without it, and is 44 px', () => {
    const at = src.indexOf('testID="sign-in-link"');
    const block = src.slice(src.lastIndexOf('<Pressable', at), src.indexOf('>', at) + 1);
    expect(block).toContain('accessibilityRole="button"');
    expect(block).toContain('accessibilityLabel="Log in"'); // task-479 commit 5: the link reads Log in (create-account.html:273)
    expect(block).toContain("router.canGoBack() ? router.back() : router.replace('/(auth)/sign-in')");
    expect(block).toContain('className="min-h-[44px] justify-center"');
  });
});

// task-476 (MF-105; PLAN-476-v1 commit 4, folds 14 and 15; RR-0661 Q1 and Q3, verbatim "All recommendations are approved for these"; RR-0664 the probe,
// verbatim "1. Go": only the right password reads email_not_confirmed): Log in state 4 of login.html. The unconfirmed answer, or the route param
// state=unconfirmed (Send a new link on the Confirm screen), shows the banner (the warning triangle, "Confirm your email first." and an inline Resend
// link) above the boxes, in place of the red line. Resend goes to the typed address only, reads Sending… while sending, gives a light haptic, then is
// held RESEND_WAIT_S (30 s, the one shared setting) with the spam line under the banner; a failed send shows its line, starts no hold and no spam line.
describe('task-476 Confirm your email first on Log in (login.html state 4)', () => {
  const unconfirmedAnswer = async (email = 'new@example.invalid') => {
    mockSignIn.mockResolvedValue({ data: { user: null }, error: { code: 'email_not_confirmed', message: 'Email not confirmed', status: 400 } });
    render(<Page />);
    fireEvent.changeText(screen.getByTestId('email-input'), email);
    fireEvent.changeText(screen.getByTestId('password-input'), 'the-right-password');
    await act(async () => { fireEvent.press(screen.getByTestId('email-submit')); });
  };
  beforeEach(() => { jest.spyOn(Keyboard, 'dismiss').mockImplementation(() => undefined); });
  afterEach(() => { jest.useRealTimers(); });

  it('the unconfirmed answer shows the banner with an inline 44 px Resend link and no red line', async () => {
    await unconfirmedAnswer();
    const banner = screen.getByTestId('sign-in-unconfirmed');
    expect(banner.props.accessibilityRole).toBe('alert');
    expect(cls('sign-in-unconfirmed')).toContain('border border-report-no-ring bg-report-no-fill');
    expect(within(banner).getByText('Confirm your email first.')).toBeTruthy();
    expect(within(banner).getByTestId('sign-in-unconfirmed-icon')).toBeTruthy();
    const r = within(banner).getByRole('button', { name: 'Resend link' });
    expect(String(r.props.className)).toContain('min-h-[44px]');
    expect(screen.queryByTestId('sign-in-error')).toBeNull();
    expect(screen.queryByText('Sign-in failed. Please try again.')).toBeNull();
  });
  it('Resend: the typed address only, Sending… while sending, a light haptic, then held 30 s with the spam line', async () => {
    jest.useFakeTimers();
    await unconfirmedAnswer('  new@example.invalid ');
    let finish: (v: { ok: boolean; message: string }) => void = () => undefined;
    mockResend.mockImplementation(() => new Promise((r) => { finish = r; }));
    await act(async () => { fireEvent.press(screen.getByRole('button', { name: 'Resend link' })); });
    expect(mockResend).toHaveBeenCalledWith('new@example.invalid');
    expect(mockImpact).toHaveBeenCalledWith('light');
    expect(screen.getByText('Sending…')).toBeTruthy();
    await act(async () => { finish({ ok: true, message: 'Not there? Check your spam folder.' }); });
    expect(screen.getByTestId('sign-in-resend-spam').props.children).toBe('Not there? Check your spam folder.');
    const held = screen.getByRole('button', { name: 'Resend link' });
    expect(held.props.accessibilityState).toEqual(expect.objectContaining({ disabled: true }));
    expect(screen.queryByText(/\d+ ?s\b/)).toBeNull();
    await act(async () => { fireEvent.press(held); });
    expect(mockResend).toHaveBeenCalledTimes(1);
    await act(async () => { jest.advanceTimersByTime(29_000); });
    expect(screen.getByRole('button', { name: 'Resend link' }).props.accessibilityState).toEqual(expect.objectContaining({ disabled: true }));
    await act(async () => { jest.advanceTimersByTime(1_000); });
    expect(screen.getByRole('button', { name: 'Resend link' }).props.accessibilityState).toEqual(expect.objectContaining({ disabled: false }));
  });
  it('a failed send shows its line, starts no hold and shows no spam line', async () => {
    await unconfirmedAnswer();
    mockResend.mockResolvedValue({ ok: false, message: 'Something went wrong. Please try again.' });
    await act(async () => { fireEvent.press(screen.getByRole('button', { name: 'Resend link' })); });
    expect(screen.getByTestId('sign-in-resend-failed').props.children).toBe('Something went wrong. Please try again.');
    expect(screen.queryByTestId('sign-in-resend-spam')).toBeNull();
    expect(screen.getByRole('button', { name: 'Resend link' }).props.accessibilityState).toEqual(expect.objectContaining({ disabled: false }));
  });
  it('state=unconfirmed (Send a new link) shows the banner on first render; with an empty email box Resend waits for an address', async () => {
    mockParams = { state: 'unconfirmed' };
    render(<Page />);
    expect(screen.getByTestId('sign-in-unconfirmed')).toBeTruthy();
    expect(mockSignIn).not.toHaveBeenCalled();
    await act(async () => { fireEvent.press(screen.getByRole('button', { name: 'Resend link' })); });
    expect(mockResend).not.toHaveBeenCalled();
    fireEvent.changeText(screen.getByTestId('email-input'), 'a@example.invalid');
    mockResend.mockResolvedValue({ ok: true, message: 'Not there? Check your spam folder.' });
    await act(async () => { fireEvent.press(screen.getByRole('button', { name: 'Resend link' })); });
    expect(mockResend).toHaveBeenCalledWith('a@example.invalid');
  });
  it('an unknown state param shows the plain form', () => {
    mockParams = { state: 'confirmed' };
    render(<Page />);
    expect(screen.queryByTestId('sign-in-unconfirmed')).toBeNull();
  });
  it('the banner replaces the red line and never sits with it: a later wrong password shows the red line only', async () => {
    await unconfirmedAnswer();
    mockSignIn.mockResolvedValue({ data: { user: null }, error: { code: 'invalid_credentials', message: 'Invalid login credentials' } });
    fireEvent.changeText(screen.getByTestId('password-input'), 'wrong');
    await act(async () => { fireEvent.press(screen.getByTestId('email-submit')); });
    expect(screen.queryByTestId('sign-in-unconfirmed')).toBeNull();
    expect(screen.getByTestId('sign-in-error')).toBeTruthy();
  });
  it('the SMS code wait reads the one shared setting (Q8: no 30 literal left on the page)', () => {
    expect(SRC).not.toMatch(/setResendCooldown\(30\)/);
    expect(SRC).toMatch(/setResendCooldown\(RESEND_WAIT_S\)/);
  });
});
