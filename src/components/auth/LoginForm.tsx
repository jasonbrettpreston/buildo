'use client';

// SPEC LINK: docs/specs/00-architecture/13_authentication.md §3.3, §3.6, §4, §4a
//            .cursor/phase1_plan.md Item 1 + Item 2 (LoginForm.tsx row)
//
// Email/password: posts to the Server Actions in `src/lib/supabase/
// actions.ts` (`signInAction`/`signUpAction`/`mfaChallengeAction`/
// `mfaVerifyAction`), which run server-side against the httpOnly-
// cookieOptions server client — the credentials themselves never produce a
// client-writable cookie at any point.
// Google: calls `signInWithOAuth` directly from the BROWSER client
// (`src/lib/supabase/browser.ts`) — a client-side redirect only, writes no
// session cookie itself (the callback route's server-side exchange does,
// `src/app/auth/callback/route.ts`).
//
// Admin TOTP step-up (WF3 2026-07-20 fix): `signInAction` only ever reaches
// aal1 (GoTrue does not block the password grant for MFA-enrolled accounts).
// Before this fix, LoginForm called `onSuccess?.()` unconditionally the
// moment the password check passed — an admin's session silently stayed at
// aal1 forever, every subsequent `/api/admin/*` call 401'd
// (`verify-admin.ts`'s aal2 gate), and NOTHING in the UI ever told the
// operator a code was needed, which read as the sign-in button hanging.
// When `signInAction` reports `mfaRequired`, this component now opens a
// TOTP challenge (`mfaChallengeAction` + `mfaVerifyAction`) instead of
// finishing sign-in. Per Spec 13 §4a, backup codes in this codebase are a
// PER-REQUEST header bypass consumed inside individual `/api/admin/*` calls
// (`verify-admin.ts`, `x-admin-backup-code`) — there is no GoTrue primitive
// to mint an aal2 session from a backup code, so a login-time backup-code
// *session* fallback isn't a real Spec 13 path; a lost-authenticator admin
// is pointed at that recovery mechanism instead of a fabricated code field.
//
// MF-46 (Spec 126 §11b.3 `web_login`; queue MF-46 dated note 2026-11-09, the login layout; DECISIONS D-7 "MaxBLD only"): an optional
// `variant` renders the MaxBLD screen from content (src/lib/surfaces/maxbld-auth.ts) on the same state, the same signInAction and the
// MaxBLD actions (src/lib/supabase/maxbld-actions.ts). Without it the Buildo screen below renders exactly as before. The MaxBLD screen
// has one fixed mode per route (/login, /signup, /reset-password, /set-password): every move between them is a real link (Spec 126 §0b
// item 11), the order is email, password, Forgot password, Log in, then Google, and no persona or account type is shown or written.
//
// task-476 (MF-105 · sign-in email states; PLAN-476-v1 commit 2 with folds 14 to 16, 18 and 19; RR-0661 Q1 to Q3; RR-0662 items 2 and b; dated
// 2026-12-01; Small Pages v8 login.html state 4, create-account.html states 3 to 5, reset-password.html states 2, 4 and 5): the MaxBLD screen
// draws the email states. An unconfirmed sign-in answer (or /login?state=unconfirmed) shows the banner with an inline Resend link instead of the
// red line. Resend (the banner, Check your email, the reset Link sent) goes to the typed address only, reads Sending… while sending, is held
// RESEND_WAIT_S seconds after every send with the spam line under it; a failed send shows the generic line and starts no hold. A route state
// (variant.initial, read by initialAuthState) opens Email confirmed or Link expired; Password saved, Link expired and Check your email are drawn
// with the ok-mark, the primary link and the text button. The sent, done and expired outcomes stay local state (a recorded deviation from
// fe.36, fold 18); the new states are routes. The mock fills are report-no-fill and report-ok-fill (fold 19).
import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { signInAction, signUpAction, mfaChallengeAction, mfaVerifyAction } from '@/lib/supabase/actions';
import { maxbldResendAction, maxbldResetAction, maxbldSetPasswordAction, maxbldSignUpAction } from '@/lib/supabase/maxbld-actions';
import { CONFIRMED_CONTINUE_TARGET, RESEND_WAIT_S, type AuthInitial, type AuthKey, type AuthText } from '@/lib/surfaces/maxbld-auth';
import { MAXBLD_POST_LOGIN } from '@/lib/auth/host-policy';
import { StaticIcon } from '@/components/surfaces/web/staticIcons';
import { createClient } from '@/lib/supabase/browser';
import type { AccountType } from '@/lib/auth/types';

/** The MaxBLD screen: one mode per route, every string by content key, the path to open after sign-in. */
export interface LoginVariant {
  mode: 'login' | 'signup' | 'reset' | 'set';
  text: AuthText;
  /** Where a completed sign-in goes (the terms step first, then the MaxBLD target). */
  afterSignIn: string;
  /** task-476: the drawn email state the route opens on (the `state` param through initialAuthState), else the form. */
  initial?: AuthInitial | undefined;
}

interface LoginFormProps {
  onSuccess?: () => void;
  variant?: LoginVariant;
}

export function LoginForm({ onSuccess, variant }: LoginFormProps) {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [accountType, setAccountType] = useState<AccountType>('individual');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  // task-474 (RR-0548 Q2 B): which MaxBLD password boxes show their text (the Show control); unused by the Buildo screen.
  const [shown, setShown] = useState<Record<string, boolean>>({});

  // MFA step-up state. `mfaFactorId` non-null is what switches the form into
  // the code-entry view. `mfaChallengeId` is re-fetched on every attempt
  // (see `handleMfaSubmit`) rather than reused, so a stale/expired challenge
  // can never strand the operator on a code that will never verify.
  const [mfaFactorId, setMfaFactorId] = useState<string | null>(null);
  const [mfaCode, setMfaCode] = useState('');
  const [mfaError, setMfaError] = useState('');
  const [mfaLoading, setMfaLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result =
        mode === 'login'
          ? await signInAction(email, password)
          : await signUpAction(email, password, name, accountType);
      if (result.error) {
        setError(result.error);
        return;
      }
      if (result.mfaRequired && result.factorId) {
        setMfaFactorId(result.factorId);
        return;
      }
      onSuccess?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed');
    } finally {
      setLoading(false);
    }
  }

  async function handleMfaSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!mfaFactorId) return;
    setMfaError('');
    setMfaLoading(true);

    try {
      // Fresh challenge per attempt (see state comment above) — a wrong code
      // must not also risk failing on an expired challenge.
      const challenge = await mfaChallengeAction(mfaFactorId);
      if (challenge.error || !challenge.challengeId) {
        setMfaError(challenge.error ?? 'Could not start a verification challenge');
        return;
      }
      const result = await mfaVerifyAction(mfaFactorId, challenge.challengeId, mfaCode);
      if (result.error) {
        setMfaError(result.error);
        setMfaCode('');
        return;
      }
      onSuccess?.();
    } catch (err) {
      setMfaError(err instanceof Error ? err.message : 'Verification failed');
    } finally {
      setMfaLoading(false);
    }
  }

  // MaxBLD screen state (unused by the Buildo screen).
  const [confirm, setConfirm] = useState('');
  const [outcome, setOutcome] = useState<'' | 'sent' | 'done' | 'expired'>('');
  // task-474 step 5c (RR-0586, RR-0605 item 5): the Create account terms box; unticked, the button stays enabled and names the box.
  const [agreed, setAgreed] = useState(false);
  // task-476: the unconfirmed banner (from the sign-in answer) and the Resend state (sending, held after a send, sent once, failed).
  const [unconfirmed, setUnconfirmed] = useState(false);
  const [resendBusy, setResendBusy] = useState(false);
  const [resendHeld, setResendHeld] = useState(false);
  const [resendSent, setResendSent] = useState(false);
  const [resendFailed, setResendFailed] = useState(false);
  const holdTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => {
    if (holdTimer.current !== null) clearTimeout(holdTimer.current);
  }, []);

  /** After every send: the spam line shows and Resend is held RESEND_WAIT_S seconds (label unchanged, no countdown digits). */
  function afterSend() {
    setResendSent(true);
    setResendHeld(true);
    if (holdTimer.current !== null) clearTimeout(holdTimer.current);
    holdTimer.current = setTimeout(() => setResendHeld(false), RESEND_WAIT_S * 1000);
  }

  async function handleResend() {
    if (!variant || email.trim() === '' || resendBusy || resendHeld) return;
    setResendBusy(true);
    setResendFailed(false);
    try {
      const result = variant.mode === 'reset' ? await maxbldResetAction(email) : await maxbldResendAction(email);
      if (result.code === 'sent') afterSend();
      else { setResendSent(false); setResendFailed(true); }
    } catch {
      setResendSent(false); setResendFailed(true);
    } finally {
      setResendBusy(false);
    }
  }

  async function handleMaxbldSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!variant) return;
    const t = variant.text;
    setError('');
    if (variant.mode === 'signup' && !agreed) {
      setError(t['terms.required']);
      return;
    }
    if (variant.mode === 'set' && password !== confirm) {
      setError(t['set.mismatch']);
      return;
    }
    setLoading(true);
    try {
      if (variant.mode === 'login') {
        const result = await signInAction(email, password);
        if (result.error) {
          // task-476: the unconfirmed answer shows the banner, never the red line (the probe, RR-0664: only the right password reads it).
          const notConfirmed = /confirm/i.test(result.error);
          setUnconfirmed(notConfirmed);
          if (!notConfirmed) setError(t['login.error']);
          return;
        }
        if (result.mfaRequired && result.factorId) {
          setMfaFactorId(result.factorId);
          return;
        }
        onSuccess?.();
        return;
      }
      const result =
        variant.mode === 'signup'
          ? await maxbldSignUpAction(email, password, name)
          : variant.mode === 'reset'
          ? await maxbldResetAction(email)
          : await maxbldSetPasswordAction(password);
      if (result.code === 'short') setError(t['signup.short']);
      else if (result.code === 'generic') setError(t['error.generic']);
      else if (result.code === 'sent' || result.code === 'done' || result.code === 'expired') {
        setOutcome(result.code);
        if (result.code === 'sent') afterSend();
      }
    } catch {
      setError(t['error.generic']);
    } finally {
      setLoading(false);
    }
  }

  async function handleMaxbldGoogle() {
    if (!variant) return;
    setError('');
    setLoading(true);
    try {
      const supabase = createClient();
      const { error: oauthError } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: `${window.location.origin}/auth/callback?redirect=${encodeURIComponent(variant.afterSignIn)}` },
      });
      if (oauthError) throw oauthError;
    } catch {
      setError(variant.text['error.generic']);
    } finally {
      setLoading(false);
    }
  }

  function cancelMfa() {
    setMfaFactorId(null);
    setMfaCode('');
    setMfaError('');
  }

  // task-474 (MF-100 · McWeb card 9; FE-61; RR-0546 "Every web or app page is in Dayligtht - no confusion"; dated 2026-11-29): the MaxBLD screen
  // draws the Daylight tokens (report-*; Small Pages v8 frames 2 to 4); same words, links and states. The Buildo screen below is unchanged (pinned
  // byte for byte in src/tests/maxbld-auth.logic.test.ts).
  function renderMaxbld(v: LoginVariant) {
    const t = v.text;
    // task-474 step 5b (RR-0582; Small Pages v8 login.html:107-109, 127, 141): labels 600 14/20 t2, fields 12/16 inside with grey placeholders,
    // the amber button with its shadow (the navCta pattern), and the bold underlined text link.
    const field = 'w-full min-h-[48px] px-4 py-3 rounded-xl bg-report-card border border-report-field text-[16px]/[24px] text-report-ink placeholder:text-report-soft focus:outline-none focus:ring-2 focus:ring-report-amber';
    const label = 'text-[14px]/[20px] font-semibold text-report-muted';
    const primary = 'w-full min-h-[48px] rounded-xl bg-report-amber text-[16px]/[24px] text-report-count-ink font-bold shadow-[0_1px_2px_rgba(70,50,20,.12),0_6px_16px_rgba(217,119,6,.2)] hover:bg-report-amber-hi disabled:opacity-60';
    const inlineLink = 'font-semibold text-report-ink underline underline-offset-[3px] decoration-report-field hover:decoration-report-ink'; // a link inside a sentence (.link)
    const link = 'inline-flex min-h-[44px] items-center font-semibold text-report-ink underline underline-offset-[3px] decoration-report-field hover:decoration-report-ink';
    const footLink = 'inline-flex min-h-[44px] items-center text-report-muted no-underline hover:text-report-ink'; // login.html:174 .foot a
    // task-474 (RR-0548 Q2 B; Small Pages v8 login.html:267, create-account.html:268, reset-password.html:289-290): a password box with its Show
    // control (a type=button toggle of this box only, aria-pressed) and, where the frame draws one, its hint line under the box.
    const passwordBox = (id: string, text: string, value: string, set: (x: string) => void, autoComplete: string, hint?: string) => (
      <div className="grid gap-2">
        <label htmlFor={id} className={label}>{text}</label>
        <div className="relative">
          <input id={id} type={shown[id] === true ? 'text' : 'password'} placeholder={text} autoComplete={autoComplete} required value={value} onChange={(e) => set(e.target.value)} className={`${field} pr-20`} {...(hint === undefined ? {} : { 'aria-describedby': `${id}-h` })} />
          <button type="button" aria-pressed={shown[id] === true} aria-label={t['password.show.label']} onClick={() => setShown((s) => ({ ...s, [id]: s[id] !== true }))} className="absolute inset-y-0 right-4 inline-flex min-h-[44px] min-w-[44px] items-center justify-end text-[14px]/[20px] font-semibold text-report-ink underline underline-offset-[3px] decoration-report-field hover:decoration-report-ink">{t['password.show']}</button>
        </div>
        {hint !== undefined && <p id={`${id}-h`} className="text-[13px]/[18px] text-report-soft">{hint}</p>}
      </div>
    );
    const KEYS: Record<LoginVariant['mode'], { title: AuthKey; submit: AuthKey; busy: AuthKey }> = {
      login: { title: 'login.title', submit: 'login.submit', busy: 'login.busy' },
      signup: { title: 'signup.title', submit: 'signup.submit', busy: 'signup.busy' },
      reset: { title: 'reset.title', submit: 'reset.submit', busy: 'reset.busy' },
      set: { title: 'set.title', submit: 'set.submit', busy: 'set.busy' },
    };
    const k = KEYS[v.mode];
    // task-476 (create-account.html :128-131, :138, :79, :222, :225): the secondary button (.btn.s, as Google), the text button (.btn.g), the
    // small line, the banner and the ok-mark. The primary link is the primary button drawn as a link.
    const secondary = 'w-full min-h-[48px] rounded-xl border border-report-button-border bg-report-button text-[16px]/[24px] text-report-ink font-semibold shadow-report-small hover:bg-report-tile disabled:opacity-60';
    const textButton = 'inline-flex min-h-[44px] items-center justify-self-start text-[16px]/[24px] font-semibold text-report-ink underline underline-offset-4 decoration-report-soft hover:decoration-report-ink';
    const primaryLink = `${primary} inline-flex items-center justify-center`;
    const small = 'text-[13px]/[18px] text-report-soft';
    const resendLabel = resendBusy ? t['reset.busy'] : t['resend.link'];
    const resendOff = resendBusy || resendHeld || email.trim() === '';
    const resendFailedLine = resendFailed && <p role="alert" className="text-sm text-report-no">{t['error.generic']}</p>;
    const spamLine = resendSent && <p className={small}>{t['signup.sent.spam']}</p>;
    const status = (o: { title: string; body: ReactNode; ok?: boolean; go?: { href: string; label: string }; resend?: boolean; back?: boolean }) => (
      <section aria-live="polite" className="grid gap-6">
        {o.ok === true && <div className="grid h-12 w-12 place-items-center rounded-full bg-report-ok-fill text-report-ok"><StaticIcon name="tick" className="h-6 w-6" /></div>}
        <div className="grid gap-2">
          <h1 className="text-[22px]/[28px] font-bold tracking-[-.01em] text-report-ink">{o.title}</h1>
          <p className="text-[16px]/[24px] text-report-muted">{o.body}</p>
        </div>
        {(o.go !== undefined || o.resend === true || o.back === true) && (
          <div className="grid gap-3">
            {o.go !== undefined && <Link className={primaryLink} href={o.go.href}>{o.go.label}</Link>}
            {o.resend === true && <button type="button" onClick={handleResend} disabled={resendOff} className={secondary}>{resendLabel}</button>}
            {o.back === true && <Link className={textButton} href="/login">{t['back.login']}</Link>}
          </div>
        )}
        {o.resend === true && spamLine}
        {o.resend === true && resendFailedLine}
      </section>
    );
    const expiredPage = (sendNew: string) => status({ title: t['set.expired.title'], body: t['set.expired.body'], go: { href: sendNew, label: t['set.expired.link'] }, back: true });
    const showBanner = v.mode === 'login' && (unconfirmed || (v.initial === 'unconfirmed' && !error));
    let body;
    if (outcome === 'sent' && v.mode === 'signup') body = status({ title: t['signup.sent.title'], body: t['signup.sent.body'].replace('{email}', email), resend: true, back: true });
    else if (outcome === 'sent' && v.mode === 'reset') body = status({ title: t['reset.sent.title'], body: t['reset.sent.body'], resend: true, back: true });
    else if (outcome === 'done') body = status({ title: t['set.done.title'], body: t['set.done.body'], ok: true, go: { href: MAXBLD_POST_LOGIN, label: t['set.done.link'] } });
    else if (outcome === 'expired') body = expiredPage('/reset-password');
    else if (v.mode === 'signup' && v.initial === 'confirmed') body = status({ title: t['confirmed.title'], body: t['confirmed.body'], ok: true, go: { href: CONFIRMED_CONTINUE_TARGET, label: t['confirmed.continue'] } });
    else if (v.mode === 'signup' && v.initial === 'expired') body = expiredPage('/login?state=unconfirmed');
    else if (v.mode === 'reset' && v.initial === 'expired') body = expiredPage('/reset-password');
    else
      body = (
        <>
          <div className="grid gap-2">
            <h1 className="text-[22px]/[28px] font-bold tracking-[-.01em] text-report-ink">{t[k.title]}</h1>
            {v.mode === 'signup' && <p className="text-report-muted">{t['signup.lead']}</p>}
            {v.mode === 'reset' && <p className="text-report-muted">{t['reset.lead']}</p>}
          </div>
          <form onSubmit={handleMaxbldSubmit} className="grid gap-4">
            {showBanner && (
              // task-476 (login.html state 4, :222 .banner): the sentence with Resend inline; it replaces the red line, never sits with it.
              <div role="alert" className="flex items-start gap-3 rounded-xl border border-report-no-ring bg-report-no-fill px-4 py-3 text-[14px]/[20px] text-report-ink">
                <StaticIcon name="warning" className="mt-[2px] h-[18px] w-[18px] flex-none text-report-no" />
                <span>{t['login.unconfirmed']} <button type="button" onClick={handleResend} disabled={resendOff} className={`${link} disabled:opacity-60`}>{resendLabel}</button></span>
              </div>
            )}
            {showBanner && spamLine}
            {showBanner && resendFailedLine}
            {v.mode === 'signup' && (
              <div className="grid gap-2">
                <label htmlFor="mx-name" className={label}>{t['field.name']}</label>
                <input id="mx-name" type="text" placeholder={t['field.name.placeholder']} autoComplete="name" required value={name} onChange={(e) => setName(e.target.value)} className={field} />
              </div>
            )}
            {v.mode !== 'set' && (
              <div className="grid gap-2">
                <label htmlFor="mx-email" className={label}>{t['field.email']}</label>
                <input id="mx-email" type="email" placeholder={t['field.email.placeholder']} autoComplete="email" autoFocus={showBanner && email === ''} required value={email} onChange={(e) => setEmail(e.target.value)} className={field} />
              </div>
            )}
            {v.mode !== 'reset' && passwordBox('mx-password', v.mode === 'set' ? t['set.field.password'] : t['field.password'], password, setPassword, v.mode === 'login' ? 'current-password' : 'new-password', v.mode === 'login' ? undefined : t['password.hint'])}
            {v.mode === 'signup' && (
              // task-474 step 5c (create-account.html:269, .form .sw :114-121; the terms step's box, TermsAcceptClient.tsx): the box first, 22, 12 apart.
              // task-523 C5 (RR-0889 the terms tick box, RR-0918; create-account.html:121): the native box drew the system blue on the walk, so the box is
              // drawn by hand: a real checkbox (appearance-none, 22, in the tab order, ink when ticked) and the white tick (report-card, FE-61) an aria-hidden sibling with no
              // pointer events; the label stays the 44 px hit target. Prior: 'h-[22px] w-[22px] flex-none accent-report-ink'.
              <label htmlFor="mx-terms" className="flex min-h-[44px] items-center gap-3 text-[14px]/[20px] text-report-muted">
                <span className="relative flex h-[22px] w-[22px] flex-none"><input id="mx-terms" type="checkbox" className="peer h-[22px] w-[22px] flex-none cursor-pointer appearance-none rounded-[6px] border border-report-field bg-report-card checked:border-report-ink checked:bg-report-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-report-amber" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} /><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="pointer-events-none absolute inset-0 m-auto hidden h-4 w-4 text-report-card peer-checked:block"><path d="M5 12l5 5 9-11" /></svg></span>
                <span>{t['terms.agree.before']} <Link className={inlineLink} href="/terms">{t['terms.agree.terms']}</Link> {t['terms.agree.and']} <Link className={inlineLink} href="/privacy">{t['terms.agree.privacy']}</Link>.</span>
              </label>
            )}
            {v.mode === 'set' && passwordBox('mx-confirm', t['set.field.confirm'], confirm, setConfirm, 'new-password', t['set.mismatch'])}
            {v.mode === 'login' && <div className="-my-2 flex text-[14px]/[20px]"><Link className={link} href="/reset-password">{t['login.forgot']}</Link></div>}
            {error && <p role="alert" className="text-sm text-report-no">{error}</p>}
            <button type="submit" disabled={loading} className={primary}>
              {loading ? t[k.busy] : t[k.submit]}
            </button>
            {/* task-474 step 5d (reset-password.html:268, .btn.g :129, :131): Back to log in, the text button under Send reset link. */}
            {v.mode === 'reset' && <Link className={textButton} href="/login">{t['back.login']}</Link>}
          </form>
          {(v.mode === 'login' || v.mode === 'signup') && (
            <>
              <div className="flex items-center gap-3 text-[13px]/[18px] text-report-soft before:h-px before:flex-1 before:bg-report-line before:content-[''] after:h-px after:flex-1 after:bg-report-line after:content-['']">{t['or']}</div>
              <button type="button" onClick={handleMaxbldGoogle} disabled={loading} className="w-full min-h-[48px] rounded-xl border border-report-button-border bg-report-button text-[16px]/[24px] text-report-ink font-semibold shadow-report-small hover:bg-report-tile disabled:opacity-60">
                {t['google']}
              </button>
            </>
          )}
          {v.mode === 'login' && <div className="flex flex-wrap items-center gap-x-2 text-[14px]/[20px] text-report-muted"><span>{t['login.create.prompt']}</span><Link className={link} href="/signup">{t['login.create.link']}</Link></div>}
          {v.mode === 'signup' && <div className="flex flex-wrap items-center gap-x-2 text-[14px]/[20px] text-report-muted"><span>{t['signup.login.prompt']}</span><Link className={link} href="/login">{t['signup.login.link']}</Link></div>}
        </>
      );
    return (
      // task-474 step 5a (RR-0582, RR-0583; Small Pages v8 login.html:60-63, 84-86, 172-175, 246, 263, 274): the 430 column, the wordmark
      // block with its tagline, and the small footer (links in one row, the copyright under them), the same on every sign-in route.
      <div className="w-full max-w-[430px] mx-auto px-4 pt-12 pb-8 flex flex-col gap-6 text-report-ink">
        <div role="img" aria-label={`${t['wordmark.max']}${t['wordmark.bld']}, ${t['tagline']}`} className="grid justify-items-start gap-1">
          <span aria-hidden="true" className="text-[24px]/[28px] font-extrabold tracking-[-.03em] text-report-ink">{t['wordmark.max']}<b className="font-extrabold text-report-wordmark">{t['wordmark.bld']}</b></span>
          <span aria-hidden="true" className="text-[12px]/[16px] font-semibold tracking-[.14em] uppercase text-report-muted">{t['tagline']}</span>
        </div>
        {body}
        <nav aria-label="Footer" className="mt-2 grid justify-items-start text-[13px]/[18px] text-report-soft">
          <div className="flex flex-wrap gap-x-4">
            <Link className={footLink} href="/terms">{t['footer.terms']}</Link>
            <Link className={footLink} href="/privacy">{t['footer.privacy']}</Link>
            <Link className={footLink} href="/help">{t['footer.help']}</Link>
          </div>
          <span>{t['footer.copyright']}</span>
        </nav>
      </div>
    );
  }

  async function handleGoogle() {
    setError('');
    setLoading(true);
    try {
      const supabase = createClient();
      const { error: oauthError } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: `${window.location.origin}/auth/callback` },
      });
      if (oauthError) throw oauthError;
      // signInWithOAuth navigates the browser away to Google — no
      // onSuccess() call here; the callback route drives the post-auth
      // redirect once the code exchange completes.
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Google sign-in failed');
    } finally {
      setLoading(false);
    }
  }

  if (mfaFactorId) {
    return (
      <div className="w-full max-w-sm mx-auto">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 text-center mb-2">
            Verification code
          </h2>
          <p className="text-sm text-gray-500 text-center mb-6">
            Enter the 6-digit code from your authenticator app.
          </p>

          <form onSubmit={handleMfaSubmit} className="space-y-4">
            <div>
              <label htmlFor="mfa-code" className="block text-sm font-medium text-gray-700 mb-1">
                Code
              </label>
              <input
                id="mfa-code"
                type="text"
                required
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                placeholder="123456"
                value={mfaCode}
                onChange={(e) => setMfaCode(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm font-mono tracking-widest focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {mfaError && <p className="text-sm text-red-600">{mfaError}</p>}

            <button
              type="submit"
              disabled={mfaLoading || mfaCode.length !== 6}
              className="w-full px-4 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-50"
            >
              {mfaLoading ? 'Verifying...' : 'Verify'}
            </button>
            <button
              type="button"
              onClick={cancelMfa}
              disabled={mfaLoading}
              className="w-full px-4 py-2 text-sm text-gray-600 hover:text-gray-900 disabled:opacity-50"
            >
              Back to sign in
            </button>
          </form>

          <p className="text-center text-xs text-gray-500 mt-4">
            Lost your authenticator? Ask another admin for a backup-code recovery, or use the
            break-glass admin path — backup codes are not entered here.
          </p>
        </div>
      </div>
    );
  }

  if (variant) return renderMaxbld(variant);

  return (
    <div className="w-full max-w-sm mx-auto">
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-900 text-center mb-6">
          {mode === 'login' ? 'Sign In to MaxBLD' : 'Create Account'}
        </h2>

        {/* Google Sign In */}
        <button
          onClick={handleGoogle}
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
              fill="#4285F4"
            />
            <path
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              fill="#34A853"
            />
            <path
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              fill="#FBBC05"
            />
            <path
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              fill="#EA4335"
            />
          </svg>
          Continue with Google
        </button>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-white px-2 text-gray-500">Or</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'signup' && (
            <>
              <div>
                <label htmlFor="signup-name" className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name
                </label>
                <input
                  id="signup-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  I am a...
                </label>
                <select
                  value={accountType}
                  onChange={(e) => setAccountType(e.target.value as AccountType)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                >
                  <option value="individual">Individual Tradesperson</option>
                  <option value="company">Construction Company</option>
                  <option value="supplier">Material Supplier</option>
                </select>
              </div>
            </>
          )}

          <div>
            <label htmlFor="login-email" className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              id="login-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label htmlFor="login-password" className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              id="login-password"
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {error && (
            <p className="text-sm text-red-600">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full px-4 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-50"
          >
            {loading
              ? 'Please wait...'
              : mode === 'login'
              ? 'Sign In'
              : 'Create Account'}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-4">
          {mode === 'login' ? (
            <>
              Don&apos;t have an account?{' '}
              <button
                onClick={() => setMode('signup')}
                className="text-blue-600 hover:underline"
              >
                Sign up
              </button>
            </>
          ) : (
            <>
              Already have an account?{' '}
              <button
                onClick={() => setMode('login')}
                className="text-blue-600 hover:underline"
              >
                Sign in
              </button>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
