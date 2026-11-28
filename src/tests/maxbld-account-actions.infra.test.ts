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
// No DB, no network: the server client, the cache and the redirect are faked.
import { beforeEach, describe, expect, it, vi } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const sb = vi.hoisted(() => ({ signOut: vi.fn(), getClaims: vi.fn() }));
const nav = vi.hoisted(() => ({ redirect: vi.fn((to: string): never => { throw new Error(`NEXT_REDIRECT ${to}`); }), revalidatePath: vi.fn(), logError: vi.fn() }));
vi.mock('@/lib/supabase/server', () => ({ createClient: async () => ({ auth: sb }) }));
vi.mock('next/navigation', () => ({ redirect: nav.redirect }));
vi.mock('next/cache', () => ({ revalidatePath: nav.revalidatePath }));
vi.mock('@/lib/logger', () => ({ logError: nav.logError, logInfo: vi.fn(), logWarn: vi.fn() }));
vi.mock('@/lib/db/client', () => ({ pool: { query: vi.fn(() => { throw new Error('no DB in this test'); }) } }));
const portal = vi.hoisted(() => ({ openParcelPortal: vi.fn() }));
vi.mock('@/app/(maxbld)/parcel-tool/subscribe/actions', () => portal);

import { maxbldSignOutAction } from '@/lib/supabase/maxbld-actions';
import { invoices, managePlan, paymentMethods } from '@/app/(maxbld)/parcel-tool/(static)/account/actions';

const ACTIONS_FILE = path.join(process.cwd(), 'src/lib/supabase/maxbld-actions.ts');
const SESSION = { data: { claims: { sub: '11111111-2222-4333-8444-555555555555' } }, error: null };
const NONE = { data: null, error: null };
const signOutArgs = (src: string): string[] => [...src.matchAll(/\.signOut\(([^)]*)\)/g)].map((m) => (m[1] ?? '').replace(/\s+/g, ''));

beforeEach(() => {
  vi.clearAllMocks();
  sb.signOut.mockReset();
  sb.getClaims.mockReset();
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
