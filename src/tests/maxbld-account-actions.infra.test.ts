// SPEC LINK: docs/specs/00-architecture/13_authentication.md §3.3 (Server Actions), docs/specs/02-web-admin/126_maxbld_surface_standard.md §11b.7 W8
//            (A6 for the browser; Manage plan opens the Stripe portal directly), A1 row ("an unexpected sign-out is a bug"),
//            docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-36 (an action is a post; redirect after the action), FE-60.
//
// task-468 T1 (MF-52 · McWeb card 8; PLAN-468-v1 section 5 T1) · the web sign-out action (src/lib/supabase/maxbld-actions.ts):
//   (a) it signs out THIS browser only: signOut is called once with { scope: 'local' } (the library default is global, which would also end the
//       phone session: node_modules/@supabase/auth-js GoTrueClient signOut(options = { scope: 'global' }));
//   (b) it lands on /login, the redirect last and outside any try/catch;
//   (c) a sign-out that returns an error or throws, with a session still present, goes to /account?error=SIGN_OUT and logs; with none, /login;
//   (d) the page cache is cleared before the redirect.
// task-468 B4 (dated 2026-11-28): the three portal wrappers of the web Account page (src/app/(maxbld)/parcel-tool/(static)/account/actions.ts):
//   (e) each passes its closed flow to openParcelPortal (Manage plan and Invoices the portal home, Payment methods the card-update flow);
//   (f) a returned code redirects to /account?error=<CODE>, NOT_SIGNED_IN to sign-in with /account; the redirect last, outside any try/catch;
//       no display text in the file; nothing is read from the form.
// task-474 T9 actions part (MF-100 · McWeb card 9; PLAN-474-v1 Group D, D2; dated 2026-11-29) · the web Delete and Keep actions:
//   (g) no session, or an id that is not a uuid (the dev sentinel), does nothing and goes to /login; the uid comes only from getUser(), never
//       from input (each action takes no argument and reads no form);
//   (h) delete calls the lib once, then signs out this browser (scope local) only after success, then lands on /account/deleted;
//   (i) a thrown or failed delete signs nobody out and returns to /account/delete?error=DELETE_FAILED, logged with { uid, stage } only;
//   (j) keep calls the lib with the uid alone and lands on /account; past the window it changes nothing (the lib decides) and lands on /account;
//       a thrown keep or no row returns to /account?error=KEEP_FAILED;
//   (k) each redirect is the last statement, outside any try/catch;
//   (l) the Origin bar is Next's own check and the lax cookie: next.config sets no serverActions.allowedOrigins and the auth cookie is never
//       SameSite none (a forged-Origin post through the framework is not claimed as tested).
// No DB, no network: the server client, the cache and the redirect are faked.
import { beforeEach, describe, expect, it, vi } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const sb = vi.hoisted(() => ({ signOut: vi.fn(), getClaims: vi.fn(), getUser: vi.fn() }));
const lib = vi.hoisted(() => ({ requestAccountDeletion: vi.fn(), keepAccount: vi.fn() }));
vi.mock('@/lib/auth/account-deletion', () => lib);
const nav = vi.hoisted(() => ({ redirect: vi.fn((to: string): never => { throw new Error(`NEXT_REDIRECT ${to}`); }), revalidatePath: vi.fn(), logError: vi.fn() }));
vi.mock('@/lib/supabase/server', () => ({ createClient: async () => ({ auth: sb }) }));
vi.mock('next/navigation', () => ({ redirect: nav.redirect }));
vi.mock('next/cache', () => ({ revalidatePath: nav.revalidatePath }));
vi.mock('@/lib/logger', () => ({ logError: nav.logError, logInfo: vi.fn(), logWarn: vi.fn() }));
vi.mock('@/lib/db/client', () => ({ pool: { query: vi.fn(() => { throw new Error('no DB in this test'); }) } }));
const portal = vi.hoisted(() => ({ openParcelPortal: vi.fn() }));
vi.mock('@/app/(maxbld)/parcel-tool/subscribe/actions', () => portal);

import { maxbldDeleteAccountAction, maxbldKeepAccountAction, maxbldSignOutAction } from '@/lib/supabase/maxbld-actions';
import { invoices, managePlan, paymentMethods } from '@/app/(maxbld)/parcel-tool/(static)/account/actions';

const ACTIONS_FILE = path.join(process.cwd(), 'src/lib/supabase/maxbld-actions.ts');
const SESSION = { data: { claims: { sub: '11111111-2222-4333-8444-555555555555' } }, error: null };
const NONE = { data: null, error: null };
const signOutArgs = (src: string): string[] => [...src.matchAll(/\.signOut\(([^)]*)\)/g)].map((m) => (m[1] ?? '').replace(/\s+/g, ''));

beforeEach(() => {
  vi.clearAllMocks();
  sb.signOut.mockReset();
  sb.getClaims.mockReset();
  sb.getUser.mockReset();
  lib.requestAccountDeletion.mockReset();
  lib.keepAccount.mockReset();
});

describe('maxbldSignOutAction (web Log out)', () => {
  it('(a) signs out this browser only: one call with { scope: "local" }', async () => {
    sb.signOut.mockResolvedValue({ error: null });
    await expect(maxbldSignOutAction()).rejects.toThrow('NEXT_REDIRECT /login');
    expect(sb.signOut).toHaveBeenCalledTimes(1);
    expect(sb.signOut).toHaveBeenCalledWith({ scope: 'local' });
  });
  it('(a) the source names one sign-out call, local; RED: a planted global scope or no argument is caught', () => {
    expect(signOutArgs(fs.readFileSync(ACTIONS_FILE, 'utf8'))).toEqual(["{scope:'local'}"]);
    expect(signOutArgs("auth.signOut({ scope: 'global' })")).not.toEqual(["{scope:'local'}"]);
    expect(signOutArgs('auth.signOut()')).not.toEqual(["{scope:'local'}"]);
  });
  it('(b, d) lands on /login after clearing the page cache; no session re-read on success', async () => {
    sb.signOut.mockResolvedValue({ error: null });
    await expect(maxbldSignOutAction()).rejects.toThrow('NEXT_REDIRECT /login');
    expect(nav.revalidatePath).toHaveBeenCalledTimes(1);
    expect(nav.redirect).toHaveBeenCalledTimes(1);
    expect(nav.revalidatePath.mock.invocationCallOrder[0] ?? Infinity).toBeLessThan(nav.redirect.mock.invocationCallOrder[0] ?? 0);
    expect(sb.getClaims).not.toHaveBeenCalled();
  });
  it('(b) the redirect is the last statement of the action, outside any try/catch', () => {
    const src = fs.readFileSync(ACTIONS_FILE, 'utf8');
    const body = /export async function maxbldSignOutAction\(\): Promise<void> \{([\s\S]*?)\n\}/.exec(src)?.[1] ?? '';
    expect(body).not.toBe('');
    expect(body).not.toMatch(/\btry\b|\bcatch\b/);
    const lines = body.trim().split('\n').map((l) => l.trim());
    expect(lines[lines.length - 1]).toMatch(/^redirect\(/);
  });
  it('(c) a returned error with the session still present goes to /account?error=SIGN_OUT and logs', async () => {
    sb.signOut.mockResolvedValue({ error: { message: 'refresh failed' } });
    sb.getClaims.mockResolvedValue(SESSION);
    await expect(maxbldSignOutAction()).rejects.toThrow('NEXT_REDIRECT /account?error=SIGN_OUT');
    expect(nav.logError).toHaveBeenCalledTimes(1);
  });
  it('(c) a thrown sign-out with the session still present goes to /account?error=SIGN_OUT and logs', async () => {
    sb.signOut.mockRejectedValue(new Error('network'));
    sb.getClaims.mockResolvedValue(SESSION);
    await expect(maxbldSignOutAction()).rejects.toThrow('NEXT_REDIRECT /account?error=SIGN_OUT');
    expect(nav.logError).toHaveBeenCalledTimes(1);
  });
  it('(c) a failed sign-out whose session is gone still lands on /login', async () => {
    sb.signOut.mockRejectedValue(new Error('network'));
    sb.getClaims.mockResolvedValue(NONE);
    await expect(maxbldSignOutAction()).rejects.toThrow('NEXT_REDIRECT /login');
    sb.signOut.mockResolvedValue({ error: { message: 'x' } });
    sb.getClaims.mockResolvedValue({ data: null, error: { message: 'no session' } });
    await expect(maxbldSignOutAction()).rejects.toThrow('NEXT_REDIRECT /login');
  });
  it('(c) a session re-read that throws counts as still signed in: never a sign-out it cannot see', async () => {
    sb.signOut.mockRejectedValue(new Error('network'));
    sb.getClaims.mockRejectedValue(new Error('jwks'));
    await expect(maxbldSignOutAction()).rejects.toThrow('NEXT_REDIRECT /account?error=SIGN_OUT');
  });
});

describe('the web Account portal wrappers (task-468 B4)', () => {
  const WRAPPERS = [['managePlan', managePlan, 'home'], ['paymentMethods', paymentMethods, 'payment_method_update'], ['invoices', invoices, 'home']] as const;
  it.each(WRAPPERS)('(e) %s passes its closed flow', async (_n, fn, flow) => {
    portal.openParcelPortal.mockResolvedValue({ error: 'NO_CUSTOMER' });
    await expect(fn()).rejects.toThrow('NEXT_REDIRECT /account?error=NO_CUSTOMER');
    expect(portal.openParcelPortal).toHaveBeenCalledTimes(1);
    expect(portal.openParcelPortal).toHaveBeenCalledWith(flow);
  });
  it.each(['ACCOUNT_PENDING_DELETION', 'NO_CUSTOMER', 'STRIPE_NOT_CONFIGURED', 'PORTAL_NOT_CONFIGURED', 'UNEXPECTED'])('(f) the code %s redirects to /account?error=<CODE>', async (code) => {
    for (const [, fn] of WRAPPERS) {
      portal.openParcelPortal.mockResolvedValue({ error: code });
      await expect(fn()).rejects.toThrow(`NEXT_REDIRECT /account?error=${code}`);
    }
  });
  it('(f) NOT_SIGNED_IN goes to sign-in with /account as the return path', async () => {
    portal.openParcelPortal.mockResolvedValue({ error: 'NOT_SIGNED_IN' });
    for (const [, fn] of WRAPPERS) await expect(fn()).rejects.toThrow('NEXT_REDIRECT /login?redirect=/account');
  });
  it('(f) a portal url is the lib redirect (openParcelPortal), never /account', async () => {
    portal.openParcelPortal.mockImplementation(async () => nav.redirect('https://billing.stripe.com/p/session/x'));
    await expect(managePlan()).rejects.toThrow('NEXT_REDIRECT https://billing.stripe.com/p/session/x');
    expect(nav.redirect).toHaveBeenCalledTimes(1);
  });
  it("(f) 'use server' first; each wrapper's redirect is its last statement, outside any try/catch; no display text; no form field read", () => {
    const src = fs.readFileSync(path.join(process.cwd(), 'src/app/(maxbld)/parcel-tool/(static)/account/actions.ts'), 'utf8');
    expect(src.split('\n').find((l) => l.trim() !== '' && !l.startsWith('//'))).toBe("'use server';");
    for (const [name] of WRAPPERS) {
      const body = new RegExp(`export async function ${name}\\(\\): Promise<void> \\{([\\s\\S]*?)\\n\\}`).exec(src)?.[1] ?? '';
      expect([name, body !== '']).toEqual([name, true]);
      expect(body).not.toMatch(/\btry\b|\bcatch\b/);
      const lines = body.trim().split('\n').map((l) => l.trim());
      expect(lines[lines.length - 1]).toMatch(/^redirect\(/);
    }
    const code = src.replace(/\/\/.*$|\/\*[\s\S]*?\*\//gm, ''); // comments may quote the spec; the code holds no display text
    expect(code).not.toMatch(/['"`][A-Z][a-z]+ [a-z]+ [a-z]+/);
    expect(code).not.toMatch(/FormData|form\.get|headers\(/);
  });
});

describe('the web Delete and Keep actions (task-474 D2)', () => {
  const UID = '11111111-2222-4333-8444-555555555555';
  const USER = { data: { user: { id: UID } }, error: null };
  const DELETE_TAG = '[maxbld/delete-account]';
  const KEEP_TAG = '[maxbld/keep-account]';
  const order = (fn: { mock: { invocationCallOrder: number[] } }): number => fn.mock.invocationCallOrder[0] ?? Infinity;

  it('(g) each action takes no argument (the uid is never taken from input)', () => {
    expect(maxbldDeleteAccountAction.length).toBe(0);
    expect(maxbldKeepAccountAction.length).toBe(0);
  });
  it.each([
    ['no user', { data: { user: null }, error: null }],
    ['an auth error', { data: { user: null }, error: { message: 'jwt expired' } }],
    ['the dev sentinel (not a uuid)', { data: { user: { id: 'dev-user' } }, error: null }],
  ])('(g) %s does nothing and goes to /login', async (_n, reply) => {
    sb.getUser.mockResolvedValue(reply);
    await expect(maxbldDeleteAccountAction()).rejects.toThrow('NEXT_REDIRECT /login');
    await expect(maxbldKeepAccountAction()).rejects.toThrow('NEXT_REDIRECT /login');
    expect(lib.requestAccountDeletion).not.toHaveBeenCalled();
    expect(lib.keepAccount).not.toHaveBeenCalled();
    expect(sb.signOut).not.toHaveBeenCalled();
  });
  it('(g) a thrown session read does nothing, logs and goes to /login', async () => {
    sb.getUser.mockRejectedValue(new Error('network'));
    await expect(maxbldDeleteAccountAction()).rejects.toThrow('NEXT_REDIRECT /login');
    await expect(maxbldKeepAccountAction()).rejects.toThrow('NEXT_REDIRECT /login');
    expect(lib.requestAccountDeletion).not.toHaveBeenCalled();
    expect(lib.keepAccount).not.toHaveBeenCalled();
    expect(nav.logError).toHaveBeenCalledTimes(2);
  });
  it.each(['deleted', 'already_deleted'])('(h) delete (%s) calls the lib once with the uid, then signs out this browser, then lands on /account/deleted', async (outcome) => {
    sb.getUser.mockResolvedValue(USER);
    lib.requestAccountDeletion.mockResolvedValue(outcome);
    sb.signOut.mockResolvedValue({ error: null });
    await expect(maxbldDeleteAccountAction()).rejects.toThrow('NEXT_REDIRECT /account/deleted');
    expect(lib.requestAccountDeletion).toHaveBeenCalledTimes(1);
    expect(lib.requestAccountDeletion).toHaveBeenCalledWith(UID);
    expect(sb.signOut).toHaveBeenCalledTimes(1);
    expect(sb.signOut).toHaveBeenCalledWith({ scope: 'local' });
    expect(order(lib.requestAccountDeletion)).toBeLessThan(order(sb.signOut));
    expect(order(nav.revalidatePath)).toBeLessThan(order(nav.redirect));
  });
  it('(h) a sign-out that fails after the delete, with the session still present, goes to /account?error=SIGN_OUT', async () => {
    sb.getUser.mockResolvedValue(USER);
    lib.requestAccountDeletion.mockResolvedValue('deleted');
    sb.signOut.mockResolvedValue({ error: { message: 'x' } });
    sb.getClaims.mockResolvedValue(SESSION);
    await expect(maxbldDeleteAccountAction()).rejects.toThrow('NEXT_REDIRECT /account?error=SIGN_OUT');
  });
  it('(i) a thrown delete signs nobody out, logs { uid, stage } only and returns to /account/delete?error=DELETE_FAILED', async () => {
    sb.getUser.mockResolvedValue(USER);
    const err = new Error('db down');
    lib.requestAccountDeletion.mockRejectedValue(err);
    await expect(maxbldDeleteAccountAction()).rejects.toThrow('NEXT_REDIRECT /account/delete?error=DELETE_FAILED');
    expect(sb.signOut).not.toHaveBeenCalled();
    expect(nav.logError).toHaveBeenCalledWith(DELETE_TAG, err, { uid: UID, stage: 'delete' });
  });
  it('(i) no profile (reachable only by a race) signs nobody out and returns DELETE_FAILED', async () => {
    sb.getUser.mockResolvedValue(USER);
    lib.requestAccountDeletion.mockResolvedValue('no_profile');
    await expect(maxbldDeleteAccountAction()).rejects.toThrow('NEXT_REDIRECT /account/delete?error=DELETE_FAILED');
    expect(sb.signOut).not.toHaveBeenCalled();
  });
  it.each([
    ['kept', { kind: 'kept', profile: null }],
    ['not deleted', { kind: 'not_deleted' }],
    ['past the window (changes nothing; the lib decides)', { kind: 'window_expired' }],
  ])('(j) keep, %s: the lib gets the uid alone and the page lands on /account', async (_n, outcome) => {
    sb.getUser.mockResolvedValue(USER);
    lib.keepAccount.mockResolvedValue(outcome);
    await expect(maxbldKeepAccountAction()).rejects.toThrow('NEXT_REDIRECT /account');
    expect(lib.keepAccount).toHaveBeenCalledTimes(1);
    expect(lib.keepAccount.mock.calls[0]).toEqual([UID]);
    expect(sb.signOut).not.toHaveBeenCalled();
    expect(order(nav.revalidatePath)).toBeLessThan(order(nav.redirect));
  });
  it('(j) a thrown keep logs { uid, stage } only and returns to /account?error=KEEP_FAILED; no row also KEEP_FAILED', async () => {
    sb.getUser.mockResolvedValue(USER);
    const err = new Error('db down');
    lib.keepAccount.mockRejectedValue(err);
    await expect(maxbldKeepAccountAction()).rejects.toThrow('NEXT_REDIRECT /account?error=KEEP_FAILED');
    expect(nav.logError).toHaveBeenCalledWith(KEEP_TAG, err, { uid: UID, stage: 'keep' });
    lib.keepAccount.mockResolvedValue({ kind: 'not_found' });
    await expect(maxbldKeepAccountAction()).rejects.toThrow('NEXT_REDIRECT /account?error=KEEP_FAILED');
  });
  it('(k) each redirect is the last statement, outside any try/catch; no form is read; one sign-out call in the file', () => {
    const src = fs.readFileSync(ACTIONS_FILE, 'utf8');
    for (const name of ['maxbldDeleteAccountAction', 'maxbldKeepAccountAction']) {
      const body = new RegExp(`export async function ${name}\\(\\): Promise<void> \\{([\\s\\S]*?)\\n\\}`).exec(src)?.[1] ?? '';
      expect([name, body !== '']).toEqual([name, true]);
      expect(body).not.toMatch(/\btry\b|\bcatch\b/);
      const lines = body.trim().split('\n').map((l) => l.trim());
      expect(lines[lines.length - 1]).toMatch(/^redirect\(/);
    }
    expect(src).not.toMatch(/FormData|form\.get/);
    expect(signOutArgs(src)).toEqual(["{scope:'local'}"]);
  });
  it('(l) next.config sets no serverActions.allowedOrigins; the auth cookie is never SameSite none (RED: a planted none is caught)', () => {
    expect(fs.readFileSync(path.join(process.cwd(), 'next.config.ts'), 'utf8')).not.toMatch(/allowedOrigins/);
    const sameSite = (src: string): string[] => [...src.matchAll(/sameSite:\s*'([a-z]+)'/gi)].map((m) => (m[1] ?? '').toLowerCase());
    for (const f of ['src/lib/supabase/server.ts', 'src/lib/supabase/middleware.ts', 'src/middleware.ts']) {
      const found = sameSite(fs.readFileSync(path.join(process.cwd(), f), 'utf8'));
      expect([f, found.length > 0, found.includes('none')]).toEqual([f, true, false]);
    }
    expect(sameSite("cookieOptions: { sameSite: 'none' }")).toContain('none');
  });
});
