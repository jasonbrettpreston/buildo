// SPEC LINK: docs/specs/03-mobile/93_mobile_auth.md §5 (the sign-in screen), docs/specs/03-mobile/98_mobile_testing_protocol.md §4 (behaviour tests).
//
// task-313 McApp card 1 (PLAN-313-v1 M8, T8; phone walk finding 7: a wrong email showed nothing). A wrong email or password takes one path:
// signInWithPassword, handleAuthError, mapSupabaseError, which always returns text. The likely cause was the open keyboard covering the error line, so
// the email handler closes the keyboard first. This test pins the order and the text; the occlusion itself is proven only on a device (the phone walk
// types a wrong email with the keyboard up).
// task-271 McApp card 2 (PLAN-271-v2 M9, T9; RR-0524, MORNING-DECISIONS.md:2714, "Choice B is the user friendly one"; RR-0521 :2702): the boxes are on the
// page on first render, with no Continue with Email and no Back; the order is the boxes, Sign in, the error line, then Google; card 1's two cases run
// without the email-button press; the typed text stays after a failed sign-in and after Sign up and back (memory only); the boxes sit inside a ScrollView
// inside a KeyboardAvoidingView (structure only; the keyboard itself is proven on the phone walk); Google while the email sign-in is in flight starts
// nothing; sign-up's link has a role and a label and goes back with history, else replaces; both links are 44 px.
require('react-native-css-interop/test');
import * as React from 'react';
import { Keyboard } from 'react-native';
import fs from 'node:fs';
import path from 'node:path';
import { act, fireEvent, render, screen, within } from '@testing-library/react-native';

jest.mock('react-native-safe-area-context', () => {
  const { View } = jest.requireActual('react-native');
  return { SafeAreaView: View, useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }) };
});
const mockRouter = { push: jest.fn(), replace: jest.fn(), back: jest.fn(), canGoBack: jest.fn(() => false) };
jest.mock('expo-router', () => ({ useRouter: () => mockRouter, useLocalSearchParams: () => ({}) }));
jest.mock('expo-haptics', () => ({ notificationAsync: jest.fn(async () => undefined), NotificationFeedbackType: { Success: 'success', Error: 'error' } }));
jest.mock('expo-apple-authentication', () => ({ AppleAuthenticationButton: () => null, AppleAuthenticationButtonType: { SIGN_IN: 0 }, AppleAuthenticationButtonStyle: { WHITE: 0 } }));
const mockGoogleSignIn = jest.fn();
jest.mock('@react-native-google-signin/google-signin', () => ({ GoogleSignin: { configure: jest.fn(), hasPlayServices: jest.fn(async () => true), signIn: (...a: unknown[]) => mockGoogleSignIn(...a) }, isSuccessResponse: () => false, isErrorWithCode: () => false, statusCodes: {} }));
jest.mock('@gorhom/bottom-sheet', () => ({ __esModule: true, ...jest.requireActual('@gorhom/bottom-sheet/mock') }));
jest.mock('@sentry/react-native', () => ({ captureException: jest.fn(), captureMessage: jest.fn(), addBreadcrumb: jest.fn() }));
const mockSignIn = jest.fn();
jest.mock('@/lib/supabase', () => ({ supabase: { auth: { signInWithPassword: (...a: unknown[]) => mockSignIn(...a), linkIdentity: jest.fn() } } }));
jest.mock('@/lib/analytics', () => ({ track: jest.fn() }));
jest.mock('@/lib/appleAuth', () => ({ prepareAppleNonce: jest.fn() }));
jest.mock('@/components/auth/GoogleSignInButton', () => {
  const R = jest.requireActual('react');
  const { Pressable } = jest.requireActual('react-native');
  return { GoogleSignInButton: (p: { onPress: () => void }) => R.createElement(Pressable, { testID: 'google-button', onPress: p.onPress }) };
});
jest.mock('@/components/auth/PhoneInputField', () => ({ PhoneInputField: () => null }));
jest.mock('@/components/auth/OtpInputField', () => ({ OtpInputField: () => null }));
jest.mock('@/components/auth/AccountLinkingSheet', () => {
  const R = jest.requireActual('react');
  return { AccountLinkingSheet: R.forwardRef(() => null) };
});

const SignIn = require('../app/(auth)/sign-in').default as React.ComponentType;

beforeEach(() => {
  mockSignIn.mockReset();
  mockGoogleSignIn.mockReset();
  mockRouter.push.mockClear(); mockRouter.replace.mockClear(); mockRouter.back.mockClear(); mockRouter.canGoBack.mockReset(); mockRouter.canGoBack.mockReturnValue(false);
});

describe('sign-in: a wrong email or password shows the error with the keyboard closed (finding 7)', () => {
  it('invalid_credentials: Keyboard.dismiss is called before the call, and "Incorrect email or password." is shown', async () => {
    const order: string[] = [];
    const dismiss = jest.spyOn(Keyboard, 'dismiss').mockImplementation(() => { order.push('dismiss'); });
    mockSignIn.mockImplementation(async () => { order.push('signIn'); return { data: { user: null }, error: { code: 'invalid_credentials', message: 'Invalid login credentials' } }; });
    render(<SignIn />);
    fireEvent.changeText(screen.getByTestId('email-input'), 'wrong@example.invalid');
    fireEvent.changeText(screen.getByTestId('password-input'), 'not-the-password');
    await act(async () => { fireEvent.press(screen.getByTestId('email-submit')); });
    expect(dismiss).toHaveBeenCalled();
    expect(order).toEqual(['dismiss', 'signIn']);
    expect(screen.getByText('Incorrect email or password.')).toBeTruthy();
    dismiss.mockRestore();
  });
  it('an empty form still closes the keyboard and says what is missing', async () => {
    const dismiss = jest.spyOn(Keyboard, 'dismiss').mockImplementation(() => undefined);
    render(<SignIn />);
    await act(async () => { fireEvent.press(screen.getByTestId('email-submit')); });
    expect(dismiss).toHaveBeenCalled();
    expect(mockSignIn).not.toHaveBeenCalled();
    expect(screen.getByText('Enter your email and password.')).toBeTruthy();
    dismiss.mockRestore();
  });
});

describe('task-271 sign-in choice B: the boxes on the page, no email step, no Back (RR-0524)', () => {
  type N = { props: Record<string, unknown>; type: unknown; children: N[] | null; parent: N | null };
  it('on first render, with no press: the boxes, Sign in and Google are present; no email-button, no Continue with Email, no Back', () => {
    render(<SignIn />);
    for (const id of ['email-input', 'password-input', 'email-submit', 'google-button']) expect([id, !!screen.queryByTestId(id)]).toEqual([id, true]);
    expect(screen.queryByTestId('email-button')).toBeNull();
    expect(screen.queryByText('Continue with Email')).toBeNull();
    expect(screen.queryByText('Back')).toBeNull();
  });
  it('order in the tree: email-input, password-input, email-submit, the error line, then Google', async () => {
    render(<SignIn />);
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
    const seq = ['email-input', 'password-input', 'email-submit', 'sign-in-error', 'google-button'].map(at);
    expect(seq.every((v) => v >= 0)).toBe(true);
    expect([...seq].sort((a, b) => a - b)).toEqual(seq);
  });
  it('after a failed sign-in the email box still holds what was typed', async () => {
    mockSignIn.mockResolvedValue({ data: { user: null }, error: { code: 'invalid_credentials', message: 'Invalid login credentials' } });
    jest.spyOn(Keyboard, 'dismiss').mockImplementation(() => undefined);
    render(<SignIn />);
    fireEvent.changeText(screen.getByTestId('email-input'), 'a@example.invalid');
    fireEvent.changeText(screen.getByTestId('password-input'), 'pw');
    await act(async () => { fireEvent.press(screen.getByTestId('email-submit')); });
    expect(screen.getByTestId('email-input').props.value).toBe('a@example.invalid');
    expect(screen.getByTestId('password-input').props.value).toBe('pw');
  });
  it('Sign up is a push (the same sign-in stays under it, so back keeps the typed boxes)', () => {
    render(<SignIn />);
    fireEvent.changeText(screen.getByTestId('email-input'), 'b@example.invalid');
    fireEvent.press(screen.getByTestId('sign-up-link'));
    expect(mockRouter.push).toHaveBeenCalledWith('/(auth)/sign-up');
    expect(mockRouter.replace).not.toHaveBeenCalled();
    expect(screen.getByTestId('email-input').props.value).toBe('b@example.invalid');
  });
  it('the boxes sit inside a ScrollView inside a KeyboardAvoidingView (structure only)', () => {
    render(<SignIn />);
    const scroll = screen.getByTestId('sign-in-scroll');
    const kav = screen.getByTestId('sign-in-keyboard');
    expect(scroll.props.keyboardShouldPersistTaps).toBe('handled');
    expect(within(scroll).getByTestId('email-input')).toBeTruthy();
    expect(within(kav).getByTestId('sign-in-scroll')).toBeTruthy();
  });
  it('pressing Google while the email sign-in is in flight starts nothing (the existing guard)', async () => {
    jest.spyOn(Keyboard, 'dismiss').mockImplementation(() => undefined);
    let finish: (v: unknown) => void = () => undefined;
    mockSignIn.mockImplementation(() => new Promise((r) => { finish = r; }));
    render(<SignIn />);
    fireEvent.changeText(screen.getByTestId('email-input'), 'a@example.invalid');
    fireEvent.changeText(screen.getByTestId('password-input'), 'pw');
    await act(async () => { fireEvent.press(screen.getByTestId('email-submit')); });
    await act(async () => { fireEvent.press(screen.getByTestId('google-button')); });
    expect(mockGoogleSignIn).not.toHaveBeenCalled();
    await act(async () => { finish({ data: { user: null }, error: { code: 'invalid_credentials', message: 'x' } }); });
  });
  it('the sign-in Sign up link has a role, a label and the 44 px class', () => {
    render(<SignIn />);
    const l = screen.getByTestId('sign-up-link');
    expect([l.props.accessibilityRole, l.props.accessibilityLabel]).toEqual(['button', 'Sign up']);
    expect(fs.readFileSync(path.resolve(__dirname, '../app/(auth)/sign-in.tsx'), 'utf8')).toMatch(/testID="sign-up-link"[\s\S]{0,200}className="min-h-\[44px\] justify-center"/);
  });
});

describe('task-271 sign-up: the link back to sign-in (nav lock row 22)', () => {
  const src = fs.readFileSync(path.resolve(__dirname, '../app/(auth)/sign-up.tsx'), 'utf8');
  it('the link has a role and a label, goes back with history and replaces without it, and is 44 px', () => {
    const at = src.indexOf('testID="sign-in-link"');
    const block = src.slice(src.lastIndexOf('<Pressable', at), src.indexOf('>', at) + 1);
    expect(block).toContain('accessibilityRole="button"');
    expect(block).toContain('accessibilityLabel="Sign in"');
    expect(block).toContain("router.canGoBack() ? router.back() : router.replace('/(auth)/sign-in')");
    expect(block).toContain('className="min-h-[44px] justify-center"');
  });
});
