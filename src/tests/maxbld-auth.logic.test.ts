// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md 11b.3 (`web_login` shared, MaxBLD strings from content; terms
//            `tos_accepted_at` only), 11b.7 W2, 0b item 11 (navigation is a route); docs/specs/00-architecture/13_authentication.md §3.3.
//
// MF-46 · the MaxBLD sign-in routes: the actions (email links from the MaxBLD origin, one outcome per address, recovery-only set
// password, server-stamped terms written only while empty), the post-sign-in path, and the shared LoginForm's MaxBLD variant (layout
// order, no persona, every move a real link, the Buildo screen unchanged). Plan ~/Buildo-scratch/mcfrontend/MF-46/plan.v1.md §3.2, folds 5-7.
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { createElement } from 'react';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/** task-474 T6: sha256 of renderToStaticMarkup(<LoginForm/>) (the Buildo screen) on the file before card 9's first edit. */
const BUILDO_LOGIN_SHA256 = '03f898f9427251f087e02af18840d2a8e5fe40c5ace3f5acf57b0cff6a9066f5';

const sb = vi.hoisted(() => ({
  signUp: vi.fn(),
  resetPasswordForEmail: vi.fn(),
  updateUser: vi.fn(),
  getClaims: vi.fn(),
  resend: vi.fn(),
}));
vi.mock('@/lib/supabase/server', () => ({ createClient: async () => ({ auth: sb }) }));
const pg = vi.hoisted(() => ({ query: vi.fn() }));
vi.mock('@/lib/db/client', () => ({ pool: pg }));
vi.mock('@/lib/logger', () => ({ logError: vi.fn(), logInfo: vi.fn(), logWarn: vi.fn() }));
vi.mock('next/navigation', () => ({ useRouter: () => ({ push: vi.fn() }) }));

import { maxbldAcceptTermsAction, maxbldResendAction, maxbldResetAction, maxbldSetPasswordAction, maxbldSignUpAction } from '@/lib/supabase/maxbld-actions';
import { logError } from '@/lib/logger';
import { RECOVERY_WINDOW_S, fromRecovery } from '@/lib/auth/maxbld-recovery';
import { TERMS_READ_SQL, TERMS_WRITE_SQL, acceptTerms, termsAccepted } from '@/lib/auth/maxbld-terms';
import { maxbldAfterSignIn } from '@/lib/auth/maxbld-after-sign-in';
import { AUTH_TEXT, CONFIRMED_CONTINUE_TARGET, initialAuthState, type AuthInitial } from '@/lib/surfaces/maxbld-auth';
import { LoginForm, type LoginVariant } from '@/components/auth/LoginForm';
import { MAXBLD_ROUTES } from '@/lib/auth/host-policy';

const UID = '11111111-2222-4333-8444-555555555555';
beforeEach(() => {
  for (const f of Object.values(sb)) f.mockReset();
  pg.query.mockReset();
});

describe('sign-up', () => {
  // task-476 commit 1 (MF-105; PLAN-476-v1 section 4 commit 1, plan section 5; Small Pages v8 create-account.html state 4): the confirm link now
  // opens Email confirmed (/signup?state=confirmed), whose Continue goes through the terms step (RR-0662 item 2). Prior pin, kept as text:
  // 'https://maxbld.ca/auth/callback?redirect=%2Fterms-accept' (the terms step straight from the link).
  it('the confirm link is built from the MaxBLD origin and opens Email confirmed; no account type is written', async () => {
    sb.signUp.mockResolvedValue({ error: null });
    expect(await maxbldSignUpAction('a@b.test', 'secret12', 'A Name')).toEqual({ code: 'sent' });
    const arg = sb.signUp.mock.calls[0]?.[0] as { options: { emailRedirectTo: string; data: Record<string, unknown> } };
    expect(arg.options.emailRedirectTo).toBe('https://maxbld.ca/auth/callback?redirect=%2Fsignup%3Fstate%3Dconfirmed');
    expect(arg.options.data).toEqual({ display_name: 'A Name' });
  });
  it('one outcome for every address: an error other than a weak password still reads "sent"', async () => {
    sb.signUp.mockResolvedValue({ error: { code: 'user_already_exists', message: 'User already registered' } });
    expect(await maxbldSignUpAction('a@b.test', 'secret12', '')).toEqual({ code: 'sent' });
    sb.signUp.mockRejectedValue(new Error('network'));
    expect(await maxbldSignUpAction('a@b.test', 'secret12', '')).toEqual({ code: 'sent' });
  });
  it('a weak password is the one distinct outcome', async () => {
    sb.signUp.mockResolvedValue({ error: { code: 'weak_password', message: 'Password should be at least 6 characters' } });
    expect(await maxbldSignUpAction('a@b.test', 'x', '')).toEqual({ code: 'short' });
  });
});

describe('reset and set a new password', () => {
  it('reset always reads "sent" and links to the set-password page through the callback', async () => {
    sb.resetPasswordForEmail.mockResolvedValue({ error: { message: 'rate limited' } });
    expect(await maxbldResetAction('a@b.test')).toEqual({ code: 'sent' });
    expect(sb.resetPasswordForEmail.mock.calls[0]?.[1]).toEqual({ redirectTo: 'https://maxbld.ca/auth/callback?redirect=%2Fset-password' });
  });
  it('OUTPUT security F3: the recovery entry must be within the link lifetime', () => {
    const now = 1_000_000;
    expect(fromRecovery({ amr: [{ method: 'recovery', timestamp: now - 10 }] }, now)).toBe(true);
    expect(fromRecovery({ amr: [{ method: 'recovery', timestamp: now - RECOVERY_WINDOW_S - 1 }] }, now)).toBe(false);
    expect(fromRecovery({ amr: [{ method: 'recovery' }] }, now)).toBe(false);
    expect(fromRecovery({ amr: [{ method: 'recovery', timestamp: now + 60 }] }, now)).toBe(false);
  });
  it('OUTPUT security F1: every MaxBLD link the code builds matches the Supabase redirect allow-list (GoTrue globs the whole URL)', async () => {
    const fsm = await import('node:fs');
    const toml = fsm.readFileSync('supabase/config.toml', 'utf8');
    const list = JSON.parse(/^additional_redirect_urls = (\[.*\])$/m.exec(toml)?.[1] ?? '[]') as string[];
    const esc = (t: string): string => t.replace(/[.+?^{}()|[\]\\$]/g, (c) => `\\${c}`);
    const glob = (g: string): RegExp => new RegExp(`^${g.split('**').map((part) => part.split('*').map(esc).join('[^/]*')).join('.*')}$`);
    const ok = (u: string): boolean => list.some((g) => glob(g).test(u));
    sb.signUp.mockResolvedValue({ error: null });
    sb.resetPasswordForEmail.mockResolvedValue({ error: null });
    sb.resend.mockResolvedValue({ error: null });
    await maxbldSignUpAction('a@b.test', 'secret12', '');
    await maxbldResetAction('a@b.test');
    await maxbldResendAction('a@b.test');
    const links = [
      (sb.signUp.mock.calls[0]?.[0] as { options: { emailRedirectTo: string } }).options.emailRedirectTo,
      (sb.resetPasswordForEmail.mock.calls[0]?.[1] as { redirectTo: string }).redirectTo,
      // task-476 commit 1: the resent confirm link (the same target as the sign-up link).
      (sb.resend.mock.calls[0]?.[0] as { options: { emailRedirectTo: string } }).options.emailRedirectTo,
      `https://maxbld.ca/auth/callback?redirect=${encodeURIComponent('/terms-accept?redirect=%2Fparcel-tool')}`,
    ];
    for (const l of links) expect([l, ok(l)]).toEqual([l, true]);
    expect(ok('https://evil.test/auth/callback?redirect=x')).toBe(false);
    expect(ok('https://maxbld.ca.evil.test/auth/callback')).toBe(false);
  });
  it('a normal sign-in session cannot set a password (RED: recovery only)', async () => {
    sb.getClaims.mockResolvedValue({ data: { claims: { sub: UID, amr: [{ method: 'password' }] } }, error: null });
    expect(await maxbldSetPasswordAction('newsecret')).toEqual({ code: 'expired' });
    expect(sb.updateUser).not.toHaveBeenCalled();
    sb.getClaims.mockResolvedValue({ data: null, error: new Error('no session') });
    expect(await maxbldSetPasswordAction('newsecret')).toEqual({ code: 'expired' });
  });
  it('a recovery session sets the password and goes to the search page', async () => {
    sb.getClaims.mockResolvedValue({ data: { claims: { sub: UID, amr: [{ method: 'recovery', timestamp: Math.floor(Date.now() / 1000) - 5 }] } }, error: null });
    sb.updateUser.mockResolvedValue({ error: null });
    expect(await maxbldSetPasswordAction('newsecret')).toEqual({ code: 'done', next: '/parcel-tool' });
    expect(sb.updateUser).toHaveBeenCalledWith({ password: 'newsecret' });
  });
});

// task-476 commit 1 (MF-105; PLAN-476-v1 section 3 R1 and R5, folds 9 and 12, READ FIRST item 3; RR-0661 Q3; probe PROBE-RESULTS.md, RR-0664):
// Resend sends the Confirm signup mail again to the typed address, with the same confirm link as sign-up (the local-stack probe showed the
// PKCE client's resend() yields ?code= at the callback). Every GoTrue answer for an address reads "sent" (one outcome, no enumeration: the
// probe showed an already confirmed address answers no error and sends no mail, and an immediate second send answers 429
// over_email_send_rate_limit); a rate limit is logged with its code and status, never the address. Transport and 5xx failures read "error"
// (src/tests/maxbld-resend.infra.test.ts).
describe('resend the confirm email (task-476)', () => {
  const ctx = (): Record<string, unknown>[] => vi.mocked(logError).mock.calls.map((c) => (c[2] ?? {}) as Record<string, unknown>);
  beforeEach(() => vi.mocked(logError).mockClear());
  it('calls resend type signup for the typed address with the confirm link, and reads "sent"', async () => {
    sb.resend.mockResolvedValue({ data: {}, error: null });
    expect(await maxbldResendAction('a@b.test')).toEqual({ code: 'sent' });
    expect(sb.resend).toHaveBeenCalledWith({ type: 'signup', email: 'a@b.test', options: { emailRedirectTo: 'https://maxbld.ca/auth/callback?redirect=%2Fsignup%3Fstate%3Dconfirmed' } });
    expect(logError).not.toHaveBeenCalled();
  });
  it('a rate limit (429 over_email_send_rate_limit) reads "sent" and is logged with code and status, no address', async () => {
    sb.resend.mockResolvedValue({ data: {}, error: { name: 'AuthApiError', status: 429, code: 'over_email_send_rate_limit', message: 'For security purposes, you can only request this after 0 seconds.' } });
    expect(await maxbldResendAction('a@b.test')).toEqual({ code: 'sent' });
    expect(ctx()).toEqual([{ stage: 'resend', code: 'over_email_send_rate_limit', status: 429 }]);
    expect(JSON.stringify(ctx())).not.toContain('@');
  });
  it('any other GoTrue answer for an address (a 4xx) also reads "sent"', async () => {
    sb.resend.mockResolvedValue({ data: {}, error: { name: 'AuthApiError', status: 400, code: 'validation_failed', message: 'Unable to validate email address: invalid format' } });
    expect(await maxbldResendAction('a@b.test')).toEqual({ code: 'sent' });
    expect(JSON.stringify(ctx())).not.toContain('@');
  });
});

describe('the terms record (D-2 b)', () => {
  it('writes only tos_accepted_at, server time, only while empty; never onboarding_complete', () => {
    expect(TERMS_WRITE_SQL).toContain('tos_accepted_at = NOW()');
    expect(TERMS_WRITE_SQL).toContain('WHERE user_profiles.tos_accepted_at IS NULL');
    expect(TERMS_WRITE_SQL).not.toMatch(/onboarding_complete/);
    expect(TERMS_WRITE_SQL).not.toMatch(/\$2/);
  });
  it('read and write take the uid only', async () => {
    pg.query.mockResolvedValue({ rows: [{ tos_accepted_at: null }] });
    expect(await termsAccepted(pg as never, UID)).toBe(false);
    expect(pg.query).toHaveBeenCalledWith(TERMS_READ_SQL, [UID]);
    pg.query.mockResolvedValue({ rows: [] });
    expect(await termsAccepted(pg as never, UID)).toBe(false);
    pg.query.mockResolvedValue({ rows: [{ tos_accepted_at: '2026-11-11T00:00:00Z' }] });
    expect(await termsAccepted(pg as never, UID)).toBe(true);
    await acceptTerms(pg as never, UID);
    expect(pg.query).toHaveBeenLastCalledWith(TERMS_WRITE_SQL, [UID]);
  });
  it('the action needs the box ticked, a session, and keeps only a MaxBLD target', async () => {
    expect(await maxbldAcceptTermsAction(false, '/parcel-tool')).toEqual({ code: 'required' });
    expect(pg.query).not.toHaveBeenCalled();
    sb.getClaims.mockResolvedValue({ data: null, error: new Error('none') });
    expect(await maxbldAcceptTermsAction(true, '/parcel-tool')).toEqual({ code: 'expired' });
    sb.getClaims.mockResolvedValue({ data: { claims: { sub: UID } }, error: null });
    pg.query.mockResolvedValue({ rows: [] });
    // task-468 B5 (MF-52 · McWeb card 8; dated 2026-11-28; RR-0544 Q1 A "Card 8 1A", MORNING-DECISIONS.md:2809): while the web lookup is off, a MaxBLD sign-in lands on Account (MAXBLD_POST_LOGIN = '/account'). Prior pin: next '/parcel-tool'.
    expect(await maxbldAcceptTermsAction(true, '/dashboard')).toEqual({ code: 'done', next: '/account' });
    expect(await maxbldAcceptTermsAction(true, '/parcel-tool/123')).toEqual({ code: 'done', next: '/parcel-tool/123' });
    pg.query.mockRejectedValue(new Error('pg down'));
    expect(await maxbldAcceptTermsAction(true, '/parcel-tool')).toEqual({ code: 'generic' });
  });
  it('after sign-in the terms step comes first, carrying a MaxBLD target only', () => {
    // task-468 B5 (MF-52 · McWeb card 8; dated 2026-11-28; RR-0544 Q1 A "Card 8 1A", MORNING-DECISIONS.md:2809): while the web lookup is off, a MaxBLD sign-in lands on Account (MAXBLD_POST_LOGIN = '/account'). Prior pins: '/terms-accept?redirect=%2Fparcel-tool' for no target, a scope-D target and a list.
    expect(maxbldAfterSignIn(undefined)).toBe('/terms-accept?redirect=%2Faccount');
    expect(maxbldAfterSignIn('/dashboard')).toBe('/terms-accept?redirect=%2Faccount');
    expect(maxbldAfterSignIn('/parcel-tool/9')).toBe('/terms-accept?redirect=%2Fparcel-tool%2F9');
    expect(maxbldAfterSignIn(['/a', '/b'])).toBe('/terms-accept?redirect=%2Faccount');
  });
});

describe('the shared LoginForm, MaxBLD variant', () => {
  const html = (mode: LoginVariant['mode']): string =>
    renderToStaticMarkup(createElement(LoginForm, { variant: { mode, text: AUTH_TEXT, afterSignIn: '/terms-accept?redirect=%2Fparcel-tool' } }));
  const hrefs = (h: string): string[] => [...h.matchAll(/href="([^"]+)"/g)].map((m) => m[1] as string);
  const tablePaths = new Set(MAXBLD_ROUTES.map((r) => r.path));

  it('log in: email, password, Forgot password, Log in, then Google; Create account is a link; no persona, no Buildo copy', () => {
    const h = html('login');
    const at = (s: string): number => h.indexOf(s);
    const order = [AUTH_TEXT['field.email'], AUTH_TEXT['field.password'], AUTH_TEXT['login.forgot'], `>${AUTH_TEXT['login.submit']}</button>`, AUTH_TEXT.google, AUTH_TEXT['login.create.link']].map(at);
    expect(order.every((i) => i >= 0)).toBe(true);
    expect([...order].sort((a, b) => a - b)).toEqual(order);
    expect(h).not.toMatch(/<select|Individual Tradesperson|Lead Generation|Sign In to MaxBLD/);
    expect(hrefs(h)).toEqual(['/reset-password', '/signup', '/terms', '/privacy', '/help']);
  });
  it('sign up: name, email, password; Log in is a link; no account type', () => {
    const h = html('signup');
    expect(h).toContain(AUTH_TEXT['signup.title']);
    expect(h).not.toMatch(/<select|I am a/);
    // task-474 step 5c (RR-0586 "Sign-up terms checkbox built", dated 2026-11-30): the terms box links Terms and Privacy before Log in.
    // Prior: ['/login', '/terms', '/privacy', '/help'].
    expect(hrefs(h)).toEqual(['/terms', '/privacy', '/login', '/terms', '/privacy', '/help']);
  });
  it('reset and set: their own fields; no Google', () => {
    expect(html('reset')).not.toContain(AUTH_TEXT.google);
    expect(html('set')).toContain(AUTH_TEXT['set.field.confirm']);
    expect(html('set')).not.toContain(AUTH_TEXT['field.email']);
  });
  it('every link the variant renders is a maxbld.ca host-table path (no dead link, no scope D)', () => {
    for (const m of ['login', 'signup', 'reset', 'set'] as const) for (const href of hrefs(html(m))) expect([m, href, tablePaths.has(href) || href === '/parcel-tool']).toEqual([m, href, true]);
  });
  // task-474 (RR-0548 Q2 B, dated 2026-11-29; prior title kept as text: "the only <button>s are the submit and Google"): the Show control of the
  // password box joins them; it is a type=button toggle, never a move between routes.
  it('the only <button>s are Show on the password box, the submit and Google (moves between routes are links)', () => {
    const buttons = [...html('login').matchAll(/<button[^>]*>([^<]*)</g)].map((m) => m[1]);
    expect(buttons).toEqual([AUTH_TEXT['password.show'], AUTH_TEXT['login.submit'], AUTH_TEXT.google]);
  });
  // task-474 McWeb card 9 (PLAN-474-v1 T6; RR-0548, operator, verbatim: "Q1b Q2B Q3A"; read as Q2 B: Show on passwords, the hint line, the busy
  // label; Small Pages v8 frames 2 to 4, login.html:267, create-account.html:268, reset-password.html:289-290): Show on every password box
  // (type button, aria-label "Show password", aria-pressed false at first), "At least 6 characters." under the new password of create account and
  // set password, "Must match the new password." under the confirm box; the busy label keys unchanged. Nothing else is added (no Resend, no
  // terms box, no Apple: task-476 and MF-46 D-2 b).
  it('Show on every password box, the two hint lines where the frames draw them, nothing else new', () => {
    const show = (h: string): string[] => [...h.matchAll(/<button type="button" aria-pressed="false" aria-label="([^"]+)"[^>]*>([^<]*)</g)].map((m) => `${m[1]}|${m[2]}`);
    const one = `${AUTH_TEXT['password.show.label']}|${AUTH_TEXT['password.show']}`;
    expect([AUTH_TEXT['password.show'], AUTH_TEXT['password.show.label'], AUTH_TEXT['password.hint'], AUTH_TEXT['set.mismatch']]).toEqual(['Show', 'Show password', 'At least 6 characters.', 'Must match the new password.']);
    expect([show(html('login')), show(html('signup')), show(html('reset')), show(html('set'))]).toEqual([[one], [one], [], [one, one]]);
    const hints = (h: string): string[] => [...h.matchAll(/<p id="(mx-[a-z]+)-h"[^>]*>([^<]*)</g)].map((m) => `${m[1]}|${m[2]}`);
    expect([hints(html('login')), hints(html('signup')), hints(html('reset')), hints(html('set'))]).toEqual([
      [], ['mx-password|At least 6 characters.'], [], ['mx-password|At least 6 characters.', 'mx-confirm|Must match the new password.'],
    ]);
    expect(html('signup')).toMatch(/<input id="mx-password"[^>]*aria-describedby="mx-password-h"/);
    expect(html('set')).toMatch(/<input id="mx-confirm"[^>]*aria-describedby="mx-confirm-h"/);
    expect(html('login')).not.toMatch(/Resend|Continue with Apple|<input[^>]*type="checkbox"/);
  });
  it('without a variant the Buildo screen still renders its own copy (Buildo title, no MaxBLD strings); LoginForm.ui.test.tsx pins the rest', () => {
    const h = renderToStaticMarkup(createElement(LoginForm, {}));
    expect(h).toContain('Sign In to MaxBLD');
    expect(h).not.toContain(AUTH_TEXT['login.forgot']);
  });
  // task-474 McWeb card 9 (dated 2026-11-29; PLAN-474-v1 T6): the Buildo branch of the shared file is pinned byte for byte (sha256 of its markup),
  // taken on the unedited file before renderMaxbld moves to Daylight; any change to the Buildo screen turns this red.
  it('the Buildo screen markup is byte-identical to before card 9 (sha256 pin)', () => {
    const h = renderToStaticMarkup(createElement(LoginForm, {}));
    expect(createHash('sha256').update(h).digest('hex')).toBe(BUILDO_LOGIN_SHA256);
  });
  // task-474 (FE-61; RR-0546 "Every web or app page is in Dayligtht - no confusion"): the MaxBLD variant draws the Daylight tokens: the paper ground,
  // ink text, the amber primary button with ink text, the report-* field edges; no dark class in any mode.
  it('every MaxBLD mode draws the report-* Daylight classes and no dark class', () => {
    for (const m of ['login', 'signup', 'reset', 'set'] as const) {
      const h = html(m);
      expect([m, /zinc-|amber-500|text-white|bg-black|red-400/.test(h)]).toEqual([m, false]);
      expect([m, /<button type="submit"[^>]*class="[^"]*bg-report-amber[^"]*text-report-count-ink/.test(h), /text-report-ink/.test(h), /border-report-field/.test(h)]).toEqual([m, true, true, true]);
    }
  });
});

describe('the MaxBLD auth content', () => {
  it('task-474: the hint names the GoTrue minimum password length exactly (supabase/config.toml), its only digit', () => {
    const min = /^minimum_password_length\s*=\s*(\d+)/m.exec(readFileSync(join(process.cwd(), 'supabase/config.toml'), 'utf8'))?.[1];
    expect([min, AUTH_TEXT['password.hint']]).toEqual(['6', `At least ${min} characters.`]);
  });
  it('has no digit, no banned claim word, and no address or name', () => {
    for (const [k, v] of Object.entries(AUTH_TEXT)) {
      // task-474 (RR-0548 Q2 B, dated 2026-11-29): the one named exception is password.hint, whose digit is the GoTrue minimum (pinned below).
      expect([k, k !== 'password.hint' && /\d/.test(v)]).toEqual([k, false]);
      expect([k, /\b(AI|satellite|guarantee|every scenario|updated)\b/i.test(v)]).toEqual([k, false]);
      // task-474 step 5b (RR-0582, dated 2026-11-30): field.email.placeholder is the drawn example address (login.html:266), the one @.
      expect([k, k !== 'field.email.placeholder' && /@/.test(v)]).toEqual([k, false]);
    }
  });
});

// task-474 McWeb card 9 step 5a (session 12, dated 2026-11-30; RR-0582 "must match Small Pages v8 exactly", RR-0583 one shared wordmark,
// tagline and footer; REVIEW-A items 1, 2, 8, 10): the sign-in shell as Small Pages v8 login.html draws it at every width: the 430 column
// (.state max-width 430 centred, .screen.auth 48 top, 16 sides, 32 bottom, 24 between groups: login.html:60-63, 246), the wordmark block
// (.wm grid gap 4; .w 800 24/28 -.03em, BLD in the wordmark amber; .t 600 12/16 .14em uppercase t2: login.html:84-86, 263), the h1 700 22/28
// -.01em (login.html:72) and the small footer (.foot 8 more above, 13/18 t3; links t2, 16 apart, no underline; "© MaxBLD" on its own line
// under them: login.html:172-175, 274).
describe('task-474 step 5a: the sign-in shell as Small Pages v8 draws it', () => {
  const html = (mode: LoginVariant['mode']): string =>
    renderToStaticMarkup(createElement(LoginForm, { variant: { mode, text: AUTH_TEXT, afterSignIn: '/parcel-tool' } }));
  const cls = (h: string, re: RegExp): string => (re.exec(h)?.[1] ?? '').split(/\s+/).sort().join(' ');
  const set = (s: string): string => s.split(/\s+/).sort().join(' ');
  it('the column, the wordmark block and the tagline sit the same on every mode', () => {
    for (const m of ['login', 'signup', 'reset', 'set'] as const) {
      const h = html(m);
      expect([m, cls(h, /^<div class="([^"]+)"/)]).toEqual([m, set('mx-auto flex w-full max-w-[430px] flex-col gap-6 px-4 pt-12 pb-8 text-report-ink')]);
      expect([m, cls(h, /<div role="img" aria-label="MaxBLD, Lot Intelligence" class="([^"]+)"/)]).toEqual([m, set('grid justify-items-start gap-1')]);
      expect([m, cls(h, /<span aria-hidden="true" class="([^"]+)">Max<b/)]).toEqual([m, set('text-[24px]/[28px] font-extrabold tracking-[-.03em] text-report-ink')]);
      expect([m, /<b class="font-extrabold text-report-wordmark">BLD<\/b>/.test(h)]).toEqual([m, true]);
      expect([m, cls(h, /<span aria-hidden="true" class="([^"]+)">Lot Intelligence</)]).toEqual([m, set('text-[12px]/[16px] font-semibold tracking-[.14em] uppercase text-report-muted')]);
      expect([m, cls(h, /<h1 class="([^"]+)"/)]).toEqual([m, set('text-[22px]/[28px] font-bold tracking-[-.01em] text-report-ink')]);
    }
  });
  it('the footer: three small links in one row, then the copyright on its own line', () => {
    for (const m of ['login', 'signup', 'reset', 'set'] as const) {
      const h = html(m);
      const foot = /<nav aria-label="Footer" class="([^"]+)"><div class="([^"]+)">(.*?)<\/div><span>([^<]+)<\/span><\/nav>/.exec(h);
      expect([m, set(foot?.[1] ?? ''), set(foot?.[2] ?? ''), foot?.[4]]).toEqual([m, set('mt-2 grid justify-items-start text-[13px]/[18px] text-report-soft'), set('flex flex-wrap gap-x-4'), AUTH_TEXT['footer.copyright']]);
      const links = [...(foot?.[3] ?? '').matchAll(/<a class="([^"]+)" href="([^"]+)">([^<]+)</g)].map((x) => `${set(x[1] as string)}|${x[2]}|${x[3]}`);
      const link = set('inline-flex min-h-[44px] items-center text-report-muted no-underline hover:text-report-ink');
      expect([m, links]).toEqual([m, [`${link}|/terms|Terms of Service`, `${link}|/privacy|Privacy Policy`, `${link}|/help|Help &amp; Support`]]);
    }
  });
});

// task-474 McWeb card 9 step 5b (session 12, dated 2026-11-30; RR-0582; REVIEW-A /login items 3-7, 9, 11, 13): the Log in form as
// Small Pages v8 login.html frame 1 draws it (:263-274): the head group, labels 600 14/20 t2 (:107), fields 12/16 inside with grey
// placeholders "you@example.com" and "Password" (:108-109, 266-267), Show as an underlined link (:134, 141), Forgot password? as a link
// pulled 8 nearer (.row-r :169), the amber button with its shadow (:127), "or" between two hairlines (:170-171), Google as the white
// bordered button with the small shadow (:128), and "New to MaxBLD? Create account" with the link bold and underlined (:167-168).
// No Apple button on the web (RR-0586).
describe('task-474 step 5b: the Log in form as Small Pages v8 draws it', () => {
  const html = (mode: LoginVariant['mode']): string =>
    renderToStaticMarkup(createElement(LoginForm, { variant: { mode, text: AUTH_TEXT, afterSignIn: '/parcel-tool' } }));
  const set = (s: string): string => s.split(/\s+/).filter(Boolean).sort().join(' ');
  const missing = (have: string, want: string): string[] => want.split(/\s+/).filter((c) => !have.split(/\s+/).includes(c));
  const LINK = set('inline-flex min-h-[44px] items-center font-semibold text-report-ink underline underline-offset-[3px] decoration-report-field hover:decoration-report-ink');
  it('the head group, the labels and the fields with their placeholders', () => {
    const h = html('login');
    expect(/<div class="grid gap-2"><h1 /.test(h)).toBe(true);
    const labels = [...h.matchAll(/<div class="grid gap-2"><label for="([^"]+)" class="([^"]+)">/g)].map((m) => `${m[1]}|${set(m[2] as string)}`);
    const label = set('text-[14px]/[20px] font-semibold text-report-muted');
    expect(labels).toEqual([`mx-email|${label}`, `mx-password|${label}`]);
    expect(/<input id="mx-email" type="email" placeholder="you@example.com"/.test(h)).toBe(true);
    expect(/<input id="mx-password" type="password" placeholder="Password"/.test(h)).toBe(true);
    for (const m of h.matchAll(/<input id="mx-[a-z]+"[^>]*class="([^"]+)"/g)) expect(missing(m[1] as string, 'px-4 py-3 text-[16px]/[24px] placeholder:text-report-soft')).toEqual([]);
    expect(AUTH_TEXT['field.email.placeholder']).toBe('you@example.com');
  });
  it('Show and Forgot password? are underlined links; the button, the "or" rule and Google as drawn', () => {
    const h = html('login');
    const show = /<button type="button" aria-pressed="false" aria-label="Show password" class="([^"]+)">Show</.exec(h)?.[1] ?? '';
    expect(missing(show, 'font-semibold text-[14px]/[20px] underline underline-offset-[3px] decoration-report-field')).toEqual([]);
    expect(/<div class="-my-2 flex text-\[14px\]\/\[20px\]"><a class="([^"]+)" href="\/reset-password">Forgot password\?<\/a><\/div>/.exec(h)?.[1]?.split(/\s+/).sort().join(' ')).toBe(LINK);
    const submit = /<button type="submit"[^>]*class="([^"]+)"/.exec(h)?.[1] ?? '';
    expect(missing(submit, 'shadow-[0_1px_2px_rgba(70,50,20,.12),0_6px_16px_rgba(217,119,6,.2)] text-[16px]/[24px] font-bold')).toEqual([]);
    expect(set((/<div class="([^"]+)">or<\/div>/.exec(h)?.[1] ?? '').replace(/&#x27;/g, "'"))).toBe(set("flex items-center gap-3 text-[13px]/[18px] text-report-soft before:h-px before:flex-1 before:bg-report-line before:content-[''] after:h-px after:flex-1 after:bg-report-line after:content-['']"));
    const google = /<button type="button" class="([^"]+)">Continue with Google</.exec(h)?.[1] ?? '';
    expect(missing(google, 'border-report-button-border bg-report-button shadow-report-small font-semibold text-[16px]/[24px]')).toEqual([]);
    expect(h).not.toContain('Apple');
  });
  it('"New to MaxBLD? Create account": the prompt, then the link bold and underlined, 8 apart', () => {
    const m = /<div class="([^"]+)"><span>New to MaxBLD\?<\/span><a class="([^"]+)" href="\/signup">Create account<\/a><\/div>/.exec(html('login'));
    expect([set(m?.[1] ?? ''), set(m?.[2] ?? '')]).toEqual([set('flex flex-wrap items-center gap-x-2 text-[14px]/[20px] text-report-muted'), LINK]);
  });
});

// task-474 McWeb card 9 step 5c (session 12, dated 2026-11-30; RR-0582; RR-0586 "Sign-up terms checkbox built"; RR-0605 item 5 "Tick the box
// to continue."; REVIEW-A /signup items 1-3): Create account as create-account.html frame 1 draws it (:264-274): the name placeholder
// "Your name or team" (:266), the hint 13/18 t3 (:79, 268), and the terms box between the hint and the button (:269; .form .sw 44 high,
// 14/20 t2, the 22 box first, 12 apart: :114-121), its two links bold and underlined. Create account stays enabled (mock note A9).
describe('task-474 step 5c: Create account as Small Pages v8 draws it', () => {
  const html = (mode: LoginVariant['mode']): string =>
    renderToStaticMarkup(createElement(LoginForm, { variant: { mode, text: AUTH_TEXT, afterSignIn: '/parcel-tool' } }));
  const set = (x: string): string => x.split(/\s+/).filter(Boolean).sort().join(' ');
  const LINK = set('inline-flex min-h-[44px] items-center font-semibold text-report-ink underline underline-offset-[3px] decoration-report-field hover:decoration-report-ink');
  // Step 5c fix (dated 2026-11-30, by the pictures): the two links inside the sentence are plain inline links (.link, create-account.html:141, 269), so the sentence wraps as one paragraph; a 44 high link block split it over three lines.
  const INLINE = set('font-semibold text-report-ink underline underline-offset-[3px] decoration-report-field hover:decoration-report-ink');
  it('the name placeholder and the 13/18 hint', () => {
    const h = html('signup');
    expect(/<input id="mx-name" type="text" placeholder="Your name or team"/.test(h)).toBe(true);
    expect(set(/<p id="mx-password-h" class="([^"]+)"/.exec(h)?.[1] ?? '')).toBe(set('text-[13px]/[18px] text-report-soft'));
  });
  // task-523 C5 (RR-0889 the terms tick box, RR-0918; create-account.html:121 .sw input 22 px, ink): the box is a real input made by hand (appearance-none,
  // 22 px, the ink fill when ticked) with the white tick an aria-hidden sibling, because the native box drew the system blue on the walk; the label stays
  // the 44 px hit target. Prior pin: the native box 'h-[22px] w-[22px] flex-none accent-report-ink'.
  it('the terms box sits between the hint and the button, the box first, its links bold and underlined', () => {
    const h = html('signup');
    const m = /<label for="mx-terms" class="([^"]+)"><span class="([^"]+)"><input id="mx-terms" type="checkbox" class="([^"]+)"[^>]*\/><svg aria-hidden="true"[^>]*class="([^"]+)"[^>]*>[\s\S]*?<\/svg><\/span><span>I agree to the <a class="([^"]+)" href="\/terms">Terms of Service<\/a> and <a class="([^"]+)" href="\/privacy">Privacy Policy<\/a>/.exec(h);
    expect([set(m?.[1] ?? ''), set(m?.[5] ?? ''), set(m?.[6] ?? '')]).toEqual([set('flex min-h-[44px] items-center gap-3 text-[14px]/[20px] text-report-muted'), INLINE, INLINE]);
    const box = (m?.[3] ?? '').split(/\s+/);
    for (const c of ['peer', 'appearance-none', 'h-[22px]', 'w-[22px]', 'checked:bg-report-ink', 'checked:border-report-ink', 'focus-visible:outline-2']) expect([c, box.includes(c)]).toEqual([c, true]);
    expect(box.some((c) => /blue|accent-/.test(c))).toBe(false);
    const tick = (m?.[4] ?? '').split(/\s+/);
    for (const c of ['pointer-events-none', 'hidden', 'peer-checked:block', 'text-report-card']) // the white tick in the report card white (FE-61: no text-white)
      expect([c, tick.includes(c)]).toEqual([c, true]);
    expect(/<input id="mx-terms"[^>]*(hidden|display:\s*none)/.test(h)).toBe(false);
    const at = (x: string): number => h.indexOf(x);
    expect(at('id="mx-password-h"') < at('id="mx-terms"') && at('id="mx-terms"') < at('<button type="submit"')).toBe(true);
    expect(h).not.toMatch(/<button type="submit"[^>]*disabled=""/);
    for (const m2 of ['login', 'reset', 'set'] as const) expect([m2, h === html(m2) || html(m2).includes('mx-terms')]).toEqual([m2, false]);
  });
});

// task-476 commit 2 (MF-105; PLAN-476-v1 section 3 and section 5 commit 2, folds 14, 16, 18 and 19; RR-0661 Q1, Q2; RR-0662 items 2 and b;
// Small Pages v8 login.html state 4 (the banner, :222 .banner), create-account.html states 3 to 5 and reset-password.html states 4 and 5
// (the ok-mark, :225 .ok-mark)): the route `state` param is read by one closed parser; each state draws its frame from the report-* tokens
// (the mock fills #fbeceb and #e3f0e7 become report-no-fill and report-ok-fill, a dated departure, fold 19); every link is a host-table path;
// nothing is fixed wider than the 430 column (375 px).
describe('task-476 commit 2: the sign-in email states', () => {
  const html = (mode: LoginVariant['mode'], initial?: AuthInitial): string =>
    renderToStaticMarkup(createElement(LoginForm, { variant: { mode, text: AUTH_TEXT, afterSignIn: '/parcel-tool', ...(initial === undefined ? {} : { initial }) } }));
  const set = (x: string): string => x.split(/\s+/).filter(Boolean).sort().join(' ');
  const STATES: [LoginVariant['mode'], AuthInitial][] = [['login', 'unconfirmed'], ['signup', 'confirmed'], ['signup', 'expired'], ['reset', 'expired']];

  it('one closed parser: a state the mode does not draw, a list or none opens the form; confirmed needs a session', () => {
    expect(initialAuthState('login', 'unconfirmed', false)).toBe('unconfirmed');
    expect(initialAuthState('signup', 'confirmed', true)).toBe('confirmed');
    expect(initialAuthState('signup', 'confirmed', false)).toBeUndefined();
    expect(initialAuthState('signup', 'expired', false)).toBe('expired');
    expect(initialAuthState('reset', 'expired', false)).toBe('expired');
    for (const [mode, raw] of [['login', 'confirmed'], ['login', 'expired'], ['signup', 'unconfirmed'], ['reset', 'confirmed'], ['set', 'expired'], ['login', 'junk'], ['signup', '']] as const) {
      expect([mode, raw, initialAuthState(mode, raw, true)]).toEqual([mode, raw, undefined]);
    }
    expect(initialAuthState('signup', ['confirmed'], true)).toBeUndefined();
    expect(initialAuthState('signup', undefined, true)).toBeUndefined();
    expect(CONFIRMED_CONTINUE_TARGET).toBe('/terms-accept?redirect=/subscribe');
  });
  it('the new words are the mock words', () => {
    expect([AUTH_TEXT['resend.link'], AUTH_TEXT['confirmed.title'], AUTH_TEXT['confirmed.body'], AUTH_TEXT['confirmed.continue'], AUTH_TEXT['signup.sent.body']]).toEqual([
      'Resend link', 'Email confirmed', 'Your account is ready.', 'Continue', 'We sent a link to {email}. Open it on this device to finish.',
    ]);
  });
  it('the banner: report-no fill and ring, 12 round, 16 by 12 inside, 14/20; Resend is an inline 44 px link in the sentence', () => {
    const h = html('login', 'unconfirmed');
    // task-476 commit 2b: the warning triangle (staticIcons warning, text-report-no) comes first in the banner, before the sentence.
    const m = /<div role="alert" class="([^"]+)"><svg[^>]*data-icon="warning" class="([^"]+)"[^>]*>(?:(?!<\/svg>).)*<\/svg><span>Confirm your email first\. <button type="button"[^>]*class="([^"]+)"[^>]*>Resend link<\/button><\/span><\/div>/.exec(h);
    expect(set(m?.[1] ?? '')).toBe(set('flex items-start gap-3 rounded-xl border border-report-no-ring bg-report-no-fill px-4 py-3 text-[14px]/[20px] text-report-ink'));
    expect(set(m?.[2] ?? '')).toBe(set('mt-[2px] h-[18px] w-[18px] flex-none text-report-no'));
    expect(set(m?.[3] ?? '').includes('min-h-[44px]')).toBe(true);
    expect(h.indexOf('role="alert"') < h.indexOf('id="mx-email"')).toBe(true);
  });
  it('the ok-mark: 48 round, report-ok on report-ok-fill, the tick, on Email confirmed only among the route states', () => {
    const ok = (h: string): string => set(/<div class="([^"]+)"><svg[^>]*data-icon="tick"/.exec(h)?.[1] ?? '');
    expect(ok(html('signup', 'confirmed'))).toBe(set('grid h-12 w-12 place-items-center rounded-full bg-report-ok-fill text-report-ok'));
    expect([ok(html('signup', 'expired')), ok(html('reset', 'expired')), ok(html('login', 'unconfirmed'))]).toEqual(['', '', '']);
  });
  it('every link a state renders is a maxbld.ca host-table path, and every state is Daylight', () => {
    const tablePaths = new Set(MAXBLD_ROUTES.map((r) => r.path));
    for (const [mode, initial] of STATES) {
      const h = html(mode, initial);
      for (const href of [...h.matchAll(/href="([^"]+)"/g)].map((x) => (x[1] as string).replace(/&amp;/g, '&'))) {
        expect([mode, initial, href, tablePaths.has(new URL(href, 'https://maxbld.ca').pathname)]).toEqual([mode, initial, href, true]);
      }
      expect([mode, initial, /zinc-|amber-500|text-white|bg-black|red-400/.test(h)]).toEqual([mode, initial, false]);
    }
  });
  it('375 px: no state has a fixed or minimum width over 343 px (375 less the 16 px gutters); the column is max-w-[430px]', () => {
    for (const [mode, initial] of STATES) {
      const h = html(mode, initial);
      const wide = [...h.matchAll(/(?:^|[\s"])((?:min-)?w-\[(\d+)px\])/g)].filter((x) => Number(x[2]) > 343).map((x) => x[1]);
      expect([mode, initial, wide, h.includes('max-w-[430px]')]).toEqual([mode, initial, [], true]);
    }
  });
});

// task-474 McWeb card 9 step 5d (session 12, dated 2026-11-30; RR-0582; REVIEW-A /reset-password item 2): Reset your password as
// reset-password.html frame 1 draws it (:264-269): "Back to log in" is the text button inside the form under Send reset link (.btn.g :129,
// :131: 600 16/24, 44 high, on the left axis, underlined 4 below in the soft colour).
describe('task-474 step 5d: Reset your password as Small Pages v8 draws it', () => {
  it('Back to log in is the text button inside the form, under the button', () => {
    const h = renderToStaticMarkup(createElement(LoginForm, { variant: { mode: 'reset', text: AUTH_TEXT, afterSignIn: '/parcel-tool' } }));
    const m = /<\/button><a class="([^"]+)" href="\/login">Back to log in<\/a><\/form>/.exec(h);
    expect((m?.[1] ?? '').split(/\s+/).sort().join(' ')).toBe('decoration-report-soft font-semibold hover:decoration-report-ink inline-flex items-center justify-self-start min-h-[44px] text-[16px]/[24px] text-report-ink underline underline-offset-4');
  });
});

// task-523 C5 (RR-0889, the tab header that should say Lot Intelligence; RR-0918 "the web title"): every MaxBLD web page without its own title reads
// "MaxBLD Lot Intelligence": the parcel-tool layout sets the landing's title; the root layout (Buildo's) is unchanged.
describe('task-523 C5 the MaxBLD tab title', () => {
  it('the parcel-tool layout title is landingMetadata().title, the literal MaxBLD Lot Intelligence; the icon stays; the root title is unchanged', async () => {
    // The layout module loads next/font, which this runner cannot call, so its metadata line is read as source text.
    const { landingMetadata } = await import('@/lib/surfaces/maxbld-landing');
    const src = readFileSync(join(process.cwd(), 'src/app/(maxbld)/parcel-tool/layout.tsx'), 'utf8');
    expect(src).toContain("export const metadata: Metadata = { title: landingMetadata().title, icons: { icon: '/icon.svg' } };");
    expect(landingMetadata().title).toBe('MaxBLD Lot Intelligence');
    const root = readFileSync(join(process.cwd(), 'src/app/layout.tsx'), 'utf8');
    expect(root).not.toContain('Lot Intelligence');
  });
});
