// @vitest-environment jsdom
// SPEC LINK: docs/specs/00-architecture/13_authentication.md §3.3, §3.6, §4, §4a
//            .cursor/phase1_plan.md Item 1 + Item 2 (LoginForm.tsx row)
//
// WF3 2026-07-20: LoginForm never rendered a login-time TOTP step — an
// MFA-enrolled admin's password sign-in silently left the session at aal1
// forever with no code-entry UI and no error, which read as the "Please
// wait..." button hanging. These tests lock: (1) an aal2-required sign-in
// renders the code step instead of calling onSuccess, (2) a wrong code
// resets the Verify button and shows an error without dropping back to the
// password form, (3) the plain (no-MFA) success path is unchanged, (4) a
// hard failure on the password step itself always resets the loading state.

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor, act, within } from '@testing-library/react';
import React from 'react';

const mockSignInAction = vi.fn();
const mockSignUpAction = vi.fn();
const mockMfaChallengeAction = vi.fn();
const mockMfaVerifyAction = vi.fn();

vi.mock('@/lib/supabase/actions', () => ({
  signInAction: (...a: unknown[]) => mockSignInAction(...a),
  signUpAction: (...a: unknown[]) => mockSignUpAction(...a),
  mfaChallengeAction: (...a: unknown[]) => mockMfaChallengeAction(...a),
  mfaVerifyAction: (...a: unknown[]) => mockMfaVerifyAction(...a),
}));

// task-474 step 5c: the MaxBLD actions are mocked so the terms box test can see that an unticked box sends nothing.
const mockMaxbldSignUp = vi.fn();
// task-476 commit 2: reset, set and the new resend are mocked too, so the email-state tests can drive each answer.
const mockMaxbldReset = vi.fn();
const mockMaxbldSetPassword = vi.fn();
const mockMaxbldResend = vi.fn();
vi.mock('@/lib/supabase/maxbld-actions', () => ({
  maxbldSignUpAction: (...a: unknown[]) => mockMaxbldSignUp(...a),
  maxbldResetAction: (...a: unknown[]) => mockMaxbldReset(...a),
  maxbldSetPasswordAction: (...a: unknown[]) => mockMaxbldSetPassword(...a),
  maxbldResendAction: (...a: unknown[]) => mockMaxbldResend(...a),
}));

vi.mock('@/lib/supabase/browser', () => ({
  createClient: () => ({
    auth: { signInWithOAuth: vi.fn().mockResolvedValue({ error: null }) },
  }),
}));

import { LoginForm, type LoginVariant } from '@/components/auth/LoginForm';
import { AUTH_TEXT, RESEND_WAIT_S, type AuthInitial } from '@/lib/surfaces/maxbld-auth';

// task-474 McWeb card 9 (dated 2026-11-29; PLAN-474-v1 T6; RR-0548 Q2 B): the MaxBLD Show control toggles its own password box only, between
// hidden and shown, and says so (aria-pressed); the submit and the other box are untouched.
describe('<LoginForm> MaxBLD variant: Show on the password boxes', () => {
  it('Show reveals its own box and Show again hides it; aria-pressed follows', () => {
    render(<LoginForm variant={{ mode: 'set', text: AUTH_TEXT, afterSignIn: '/parcel-tool' }} />);
    const [first, second] = screen.getAllByRole('button', { name: AUTH_TEXT['password.show.label'] });
    const pw = document.getElementById('mx-password') as HTMLInputElement;
    const confirm = document.getElementById('mx-confirm') as HTMLInputElement;
    expect([pw.type, confirm.type, first!.getAttribute('aria-pressed')]).toEqual(['password', 'password', 'false']);
    fireEvent.click(first!);
    expect([pw.type, confirm.type, first!.getAttribute('aria-pressed'), second!.getAttribute('aria-pressed')]).toEqual(['text', 'password', 'true', 'false']);
    fireEvent.click(first!);
    expect([pw.type, first!.getAttribute('aria-pressed')]).toEqual(['password', 'false']);
    expect(first!.getAttribute('type')).toBe('button');
  });
});

// task-474 McWeb card 9 step 5c (dated 2026-11-30; RR-0586 "Sign-up terms checkbox built"; RR-0605 item 5; create-account.html mock note
// A9: "Create account stays enabled and the error names the box if it is unticked"): unticked, Create account says "Tick the box to
// continue." and sends nothing; ticked, it signs up.
describe('<LoginForm> MaxBLD variant: the terms box on Create account', () => {
  it('unticked: the error names the box and nothing is sent; ticked: the sign-up is sent', async () => {
    mockMaxbldSignUp.mockResolvedValue({ code: 'sent' });
    render(<LoginForm variant={{ mode: 'signup', text: AUTH_TEXT, afterSignIn: '/parcel-tool' }} />);
    fireEvent.change(document.getElementById('mx-name')!, { target: { value: 'A' } });
    fireEvent.change(document.getElementById('mx-email')!, { target: { value: 'a@example.com' } });
    fireEvent.change(document.getElementById('mx-password')!, { target: { value: 'abcdefg' } });
    fireEvent.submit(document.getElementById('mx-password')!.closest('form')!);
    expect((await screen.findByRole('alert')).textContent).toBe(AUTH_TEXT['terms.required']);
    expect(mockMaxbldSignUp).not.toHaveBeenCalled();
    fireEvent.click(document.getElementById('mx-terms')!);
    fireEvent.submit(document.getElementById('mx-password')!.closest('form')!);
    await waitFor(() => expect(mockMaxbldSignUp).toHaveBeenCalledWith('a@example.com', 'abcdefg', 'A'));
  });
});

// task-476 commit 2 (MF-105; PLAN-476-v1 section 3 rows 1 to 6 and R1 to R6, folds 14 to 16; RR-0661 Q1 to Q3; RR-0662 items 2 and b;
// Small Pages v8 login.html state 4, create-account.html states 3 to 5, reset-password.html states 2, 4 and 5): the sign-in email states of
// the MaxBLD variant. The unconfirmed answer shows the banner (never with the red line); Resend sends to the typed address only, reads
// Sending… while sending, then is held RESEND_WAIT_S seconds with the spam line; a failed send shows the generic line and starts no hold;
// each route state draws its frame; every new control is at least 44 px high.
describe('<LoginForm> MaxBLD variant: the sign-in email states (task-476)', () => {
  const v = (mode: LoginVariant['mode'], initial?: AuthInitial): LoginVariant => ({ mode, text: AUTH_TEXT, afterSignIn: '/terms-accept?redirect=%2Faccount', ...(initial === undefined ? {} : { initial }) });
  const type = (id: string, value: string) => fireEvent.change(document.getElementById(id)!, { target: { value } });
  const resendBtn = (): HTMLElement => screen.getByRole('button', { name: AUTH_TEXT['resend.link'] });
  const disabled = (el: HTMLElement): boolean => el.hasAttribute('disabled');
  const tall = (el: HTMLElement): boolean => /(^|\s)min-h-\[(4[4-9]|[5-9]\d)px\](\s|$)/.test(el.className);
  const submit = () => fireEvent.submit(document.getElementById(document.getElementById('mx-password') ? 'mx-password' : 'mx-email')!.closest('form')!);
  beforeEach(() => {
    mockSignInAction.mockReset();
    mockMaxbldSignUp.mockReset();
    mockMaxbldReset.mockReset();
    mockMaxbldSetPassword.mockReset();
    mockMaxbldResend.mockReset();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it('the one shared wait is 30 seconds', () => {
    expect(RESEND_WAIT_S).toBe(30);
  });
  it('an unconfirmed sign-in shows the banner with Resend, replacing the red error line', async () => {
    mockSignInAction.mockResolvedValue({ error: 'Email not confirmed' });
    render(<LoginForm variant={v('login')} />);
    type('mx-email', 'a@b.test');
    type('mx-password', 'secret12');
    submit();
    const banner = await screen.findByRole('alert');
    expect(banner.textContent).toContain(AUTH_TEXT['login.unconfirmed']);
    expect(screen.getAllByRole('alert')).toHaveLength(1);
    expect(within(banner).getByRole('button', { name: AUTH_TEXT['resend.link'] })).toBeTruthy();
    expect(screen.queryByText(AUTH_TEXT['login.error'])).toBeNull();
    // task-476 commit 2b (fold 14, RR-0661 O1; login.html:318): the warning triangle comes first, decorative, in the error colour.
    const icon = banner.firstElementChild;
    expect(icon?.getAttribute('data-icon')).toBe('warning');
    expect(icon?.getAttribute('aria-hidden')).toBe('true');
    expect(icon?.getAttribute('class')).toContain('text-report-no');
    expect(icon?.getAttribute('viewBox')).toBe('0 0 24 24');
    expect(icon?.querySelector('path')?.getAttribute('d')).toBe('M12 3L2 21h20zM12 10v5M12 18v.01');
  });
  it('a wrong password keeps the red error line and shows no banner', async () => {
    mockSignInAction.mockResolvedValue({ error: 'Invalid login credentials' });
    render(<LoginForm variant={v('login', 'unconfirmed')} />);
    type('mx-email', 'a@b.test');
    type('mx-password', 'wrong');
    submit();
    await screen.findByText(AUTH_TEXT['login.error']);
    expect(screen.getAllByRole('alert').map((a) => a.textContent)).toEqual([AUTH_TEXT['login.error']]);
    expect(screen.queryByRole('button', { name: AUTH_TEXT['resend.link'] })).toBeNull();
  });
  it('Resend waits for an address: the email box takes focus and Resend is disabled while it is empty', async () => {
    mockMaxbldResend.mockResolvedValue({ code: 'sent' });
    render(<LoginForm variant={v('login', 'unconfirmed')} />);
    expect(screen.getByRole('alert').textContent).toContain(AUTH_TEXT['login.unconfirmed']);
    expect(document.activeElement?.id).toBe('mx-email');
    expect(disabled(resendBtn())).toBe(true);
    type('mx-email', 'a@b.test');
    expect(disabled(resendBtn())).toBe(false);
    await act(async () => { fireEvent.click(resendBtn()); });
    expect(mockMaxbldResend).toHaveBeenCalledWith('a@b.test');
  });
  it('Resend reads Sending… while sending, then holds RESEND_WAIT_S seconds and shows the spam line', async () => {
    vi.useFakeTimers();
    let answer: (x: unknown) => void = () => {};
    mockMaxbldResend.mockImplementation(() => new Promise((r) => { answer = r; }));
    render(<LoginForm variant={v('login', 'unconfirmed')} />);
    type('mx-email', 'a@b.test');
    fireEvent.click(resendBtn());
    expect(mockMaxbldResend).toHaveBeenCalledTimes(1);
    expect(disabled(screen.getByRole('button', { name: AUTH_TEXT['reset.busy'] }))).toBe(true);
    await act(async () => { answer({ code: 'sent' }); });
    expect(disabled(resendBtn())).toBe(true);
    expect(screen.getByText(AUTH_TEXT['signup.sent.spam'])).toBeTruthy();
    fireEvent.click(resendBtn());
    expect(mockMaxbldResend).toHaveBeenCalledTimes(1);
    act(() => { vi.advanceTimersByTime(RESEND_WAIT_S * 1000 - 1); });
    expect(disabled(resendBtn())).toBe(true);
    act(() => { vi.advanceTimersByTime(1); });
    expect(disabled(resendBtn())).toBe(false);
  });
  it('a failed resend shows the generic line, starts no hold and shows no spam line', async () => {
    mockMaxbldResend.mockResolvedValue({ code: 'error' });
    render(<LoginForm variant={v('login', 'unconfirmed')} />);
    type('mx-email', 'a@b.test');
    await act(async () => { fireEvent.click(resendBtn()); });
    expect(screen.getByText(AUTH_TEXT['error.generic'])).toBeTruthy();
    expect(screen.queryByText(AUTH_TEXT['signup.sent.spam'])).toBeNull();
    expect(disabled(resendBtn())).toBe(false);
  });
  it('Check your email: the mock wording with the typed address, Resend above Back to log in, held from the sign-up send', async () => {
    vi.useFakeTimers();
    mockMaxbldSignUp.mockResolvedValue({ code: 'sent' });
    mockMaxbldResend.mockResolvedValue({ code: 'sent' });
    render(<LoginForm variant={v('signup')} />);
    type('mx-name', 'A');
    type('mx-email', 'a@b.test');
    type('mx-password', 'abcdefg');
    fireEvent.click(document.getElementById('mx-terms')!);
    await act(async () => { submit(); });
    expect(screen.getByText('We sent a link to a@b.test. Open it on this device to finish.')).toBeTruthy();
    const back = screen.getByRole('link', { name: AUTH_TEXT['back.login'] });
    expect(back.getAttribute('href')).toBe('/login');
    expect(resendBtn().compareDocumentPosition(back) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(screen.getByText(AUTH_TEXT['signup.sent.spam'])).toBeTruthy();
    expect(disabled(resendBtn())).toBe(true);
    act(() => { vi.advanceTimersByTime(RESEND_WAIT_S * 1000); });
    expect(disabled(resendBtn())).toBe(false);
    await act(async () => { fireEvent.click(resendBtn()); });
    expect(mockMaxbldResend).toHaveBeenCalledWith('a@b.test');
    expect(disabled(resendBtn())).toBe(true);
    expect([tall(resendBtn()), tall(back)]).toEqual([true, true]);
  });
  it('reset Link sent: Resend sends the reset link again to the typed address, held, with the spam line', async () => {
    vi.useFakeTimers();
    mockMaxbldReset.mockResolvedValue({ code: 'sent' });
    render(<LoginForm variant={v('reset')} />);
    type('mx-email', 'a@b.test');
    await act(async () => { submit(); });
    expect(screen.getByText(AUTH_TEXT['reset.sent.body'])).toBeTruthy();
    expect(screen.getByText(AUTH_TEXT['signup.sent.spam'])).toBeTruthy();
    expect(disabled(resendBtn())).toBe(true);
    act(() => { vi.advanceTimersByTime(RESEND_WAIT_S * 1000); });
    await act(async () => { fireEvent.click(resendBtn()); });
    expect(mockMaxbldReset.mock.calls).toEqual([['a@b.test'], ['a@b.test']]);
    expect(mockMaxbldResend).not.toHaveBeenCalled();
    expect(disabled(resendBtn())).toBe(true);
  });
  it('Email confirmed: the ok-mark, the words and Continue through the terms step to the plans page (RR-0662 item 2)', () => {
    render(<LoginForm variant={v('signup', 'confirmed')} />);
    expect(screen.getByRole('heading', { name: AUTH_TEXT['confirmed.title'] })).toBeTruthy();
    expect(screen.getByText(AUTH_TEXT['confirmed.body'])).toBeTruthy();
    expect(document.querySelector('[data-icon="tick"]')).not.toBeNull();
    const cont = screen.getByRole('link', { name: AUTH_TEXT['confirmed.continue'] });
    expect([cont.getAttribute('href'), tall(cont)]).toEqual(['/terms-accept?redirect=/subscribe', true]);
    expect(document.getElementById('mx-email')).toBeNull();
  });
  it('Link expired: the confirm link sends to Log in in the unconfirmed state (RR-0661 Q1); the reset link to Reset your password', () => {
    const links = (): string[] => [AUTH_TEXT['set.expired.link'], AUTH_TEXT['back.login']].map((n) => {
      const a = screen.getByRole('link', { name: n });
      return `${a.getAttribute('href')}|${tall(a)}`;
    });
    const { unmount } = render(<LoginForm variant={v('signup', 'expired')} />);
    expect(screen.getByRole('heading', { name: AUTH_TEXT['set.expired.title'] })).toBeTruthy();
    expect(links()).toEqual(['/login?state=unconfirmed|true', '/login|true']);
    unmount();
    render(<LoginForm variant={v('reset', 'expired')} />);
    expect(screen.getByText(AUTH_TEXT['set.expired.body'])).toBeTruthy();
    expect(links()).toEqual(['/reset-password|true', '/login|true']);
  });
  it('Password saved: the ok-mark, "You’re logged in." and Search an address to Account (MAXBLD_POST_LOGIN, RR-0662 item b)', async () => {
    mockMaxbldSetPassword.mockResolvedValue({ code: 'done', next: '/parcel-tool' });
    render(<LoginForm variant={v('set')} />);
    type('mx-password', 'abcdefg');
    type('mx-confirm', 'abcdefg');
    await act(async () => { submit(); });
    expect(screen.getByRole('heading', { name: AUTH_TEXT['set.done.title'] })).toBeTruthy();
    expect(screen.getByText(AUTH_TEXT['set.done.body'])).toBeTruthy();
    expect(document.querySelector('[data-icon="tick"]')).not.toBeNull();
    const go = screen.getByRole('link', { name: AUTH_TEXT['set.done.link'] });
    expect([go.getAttribute('href'), tall(go)]).toEqual(['/account', true]);
  });
  it('the banner Resend is at least 44 px high', () => {
    render(<LoginForm variant={v('login', 'unconfirmed')} />);
    expect(tall(resendBtn())).toBe(true);
  });
  // task-476 round 1 fix (out-code-review-p3#1, grounder CONFIRMED): a failed resend after a good send shows the generic line and no spam
  // line (acceptance criterion 2: a failed send "shows no spam line"); the good send's spam line does not stay beside the failure.
  it('a failed resend after a good send shows the generic line and no spam line', async () => {
    vi.useFakeTimers();
    mockMaxbldResend.mockResolvedValueOnce({ code: 'sent' }).mockResolvedValueOnce({ code: 'error' });
    render(<LoginForm variant={v('login', 'unconfirmed')} />);
    type('mx-email', 'a@b.test');
    await act(async () => { fireEvent.click(resendBtn()); });
    expect(screen.getByText(AUTH_TEXT['signup.sent.spam'])).toBeTruthy();
    act(() => { vi.advanceTimersByTime(RESEND_WAIT_S * 1000); });
    await act(async () => { fireEvent.click(resendBtn()); });
    expect(screen.getByText(AUTH_TEXT['error.generic'])).toBeTruthy();
    expect(screen.queryByText(AUTH_TEXT['signup.sent.spam'])).toBeNull();
  });
  it('Check your email: a failed resend after the sign-up send shows the generic line and no spam line', async () => {
    vi.useFakeTimers();
    mockMaxbldSignUp.mockResolvedValue({ code: 'sent' });
    mockMaxbldResend.mockResolvedValue({ code: 'error' });
    render(<LoginForm variant={v('signup')} />);
    type('mx-name', 'A');
    type('mx-email', 'a@b.test');
    type('mx-password', 'abcdefg');
    fireEvent.click(document.getElementById('mx-terms')!);
    await act(async () => { submit(); });
    expect(screen.getByText(AUTH_TEXT['signup.sent.spam'])).toBeTruthy();
    act(() => { vi.advanceTimersByTime(RESEND_WAIT_S * 1000); });
    await act(async () => { fireEvent.click(resendBtn()); });
    expect(screen.getByText(AUTH_TEXT['error.generic'])).toBeTruthy();
    expect(screen.queryByText(AUTH_TEXT['signup.sent.spam'])).toBeNull();
  });
});

async function fillAndSubmitPassword() {
  fireEvent.change(screen.getByLabelText(/^Email$/i), { target: { value: 'admin@example.com' } });
  fireEvent.change(screen.getByLabelText(/^Password$/i), { target: { value: 'MaxBLD-local-2026!' } });
  fireEvent.click(screen.getByRole('button', { name: /^Sign In$/i }));
}

beforeEach(() => {
  vi.clearAllMocks();
});

describe('<LoginForm> plain password sign-in (no MFA)', () => {
  it('calls onSuccess directly when signInAction reports no mfaRequired', async () => {
    mockSignInAction.mockResolvedValue({ error: null });
    const onSuccess = vi.fn();
    render(<LoginForm onSuccess={onSuccess} />);

    await fillAndSubmitPassword();

    await waitFor(() => expect(onSuccess).toHaveBeenCalledTimes(1));
    expect(mockMfaChallengeAction).not.toHaveBeenCalled();
    expect(screen.queryByLabelText(/Code/i)).toBeNull();
  });

  it('shows the server error and resets the button on a bad password (loading never sticks)', async () => {
    mockSignInAction.mockResolvedValue({ error: 'Invalid login credentials' });
    const onSuccess = vi.fn();
    render(<LoginForm onSuccess={onSuccess} />);

    await fillAndSubmitPassword();

    expect(await screen.findByText(/Invalid login credentials/i)).toBeTruthy();
    expect(onSuccess).not.toHaveBeenCalled();
    const button = screen.getByRole('button', { name: /^Sign In$/i }) as HTMLButtonElement;
    expect(button.disabled).toBe(false);
    expect(button.textContent).toBe('Sign In');
  });

  it('resets the button and shows an error if signInAction throws', async () => {
    mockSignInAction.mockRejectedValue(new Error('network down'));
    render(<LoginForm onSuccess={vi.fn()} />);

    await fillAndSubmitPassword();

    expect(await screen.findByText(/network down/i)).toBeTruthy();
    const button = screen.getByRole('button', { name: /^Sign In$/i }) as HTMLButtonElement;
    expect(button.disabled).toBe(false);
  });
});

describe('<LoginForm> admin TOTP step-up', () => {
  it('renders the code step (not onSuccess) when signInAction reports mfaRequired', async () => {
    mockSignInAction.mockResolvedValue({ error: null, mfaRequired: true, factorId: 'factor-1' });
    const onSuccess = vi.fn();
    render(<LoginForm onSuccess={onSuccess} />);

    await fillAndSubmitPassword();

    expect(await screen.findByText(/Verification code/i)).toBeTruthy();
    expect(screen.getByLabelText(/Code/i)).toBeTruthy();
    expect(onSuccess).not.toHaveBeenCalled();
  });

  it('wrong code: resets the Verify button, shows the error, and stays on the code step', async () => {
    mockSignInAction.mockResolvedValue({ error: null, mfaRequired: true, factorId: 'factor-1' });
    mockMfaChallengeAction.mockResolvedValue({ challengeId: 'challenge-1', error: null });
    mockMfaVerifyAction.mockResolvedValue({ error: 'Invalid one-time code' });
    const onSuccess = vi.fn();
    render(<LoginForm onSuccess={onSuccess} />);

    await fillAndSubmitPassword();
    await screen.findByText(/Verification code/i);

    fireEvent.change(screen.getByLabelText(/Code/i), { target: { value: '000000' } });
    fireEvent.click(screen.getByRole('button', { name: /^Verify$/i }));

    expect(await screen.findByText(/Invalid one-time code/i)).toBeTruthy();
    expect(onSuccess).not.toHaveBeenCalled();
    const verifyButton = screen.getByRole('button', { name: /^Verify$/i });
    // Button re-disables on an empty code (the field is cleared on failure)
    // rather than staying stuck in "Verifying..." — the exact regression
    // this WF3 fixes for the password step now also holds for the MFA step.
    expect(verifyButton.textContent).toBe('Verify');
    expect(mockMfaVerifyAction).toHaveBeenCalledWith('factor-1', 'challenge-1', '000000');
  });

  it('correct code calls onSuccess after challenge + verify', async () => {
    mockSignInAction.mockResolvedValue({ error: null, mfaRequired: true, factorId: 'factor-1' });
    mockMfaChallengeAction.mockResolvedValue({ challengeId: 'challenge-1', error: null });
    mockMfaVerifyAction.mockResolvedValue({ error: null });
    const onSuccess = vi.fn();
    render(<LoginForm onSuccess={onSuccess} />);

    await fillAndSubmitPassword();
    await screen.findByText(/Verification code/i);

    fireEvent.change(screen.getByLabelText(/Code/i), { target: { value: '123456' } });
    fireEvent.click(screen.getByRole('button', { name: /^Verify$/i }));

    await waitFor(() => expect(onSuccess).toHaveBeenCalledTimes(1));
    expect(mockMfaChallengeAction).toHaveBeenCalledWith('factor-1');
    expect(mockMfaVerifyAction).toHaveBeenCalledWith('factor-1', 'challenge-1', '123456');
  });

  it('a challenge-start failure surfaces its error and does not call verify', async () => {
    mockSignInAction.mockResolvedValue({ error: null, mfaRequired: true, factorId: 'factor-1' });
    mockMfaChallengeAction.mockResolvedValue({ challengeId: null, error: 'rate limited' });
    render(<LoginForm onSuccess={vi.fn()} />);

    await fillAndSubmitPassword();
    await screen.findByText(/Verification code/i);

    fireEvent.change(screen.getByLabelText(/Code/i), { target: { value: '123456' } });
    fireEvent.click(screen.getByRole('button', { name: /^Verify$/i }));

    expect(await screen.findByText(/rate limited/i)).toBeTruthy();
    expect(mockMfaVerifyAction).not.toHaveBeenCalled();
  });

  it('"Back to sign in" discards the challenge state and returns to the password form', async () => {
    mockSignInAction.mockResolvedValue({ error: null, mfaRequired: true, factorId: 'factor-1' });
    render(<LoginForm onSuccess={vi.fn()} />);

    await fillAndSubmitPassword();
    await screen.findByText(/Verification code/i);

    fireEvent.click(screen.getByRole('button', { name: /Back to sign in/i }));

    expect(screen.getByText(/Sign In to MaxBLD/i)).toBeTruthy();
    expect(screen.queryByLabelText(/Code/i)).toBeNull();
  });
});
