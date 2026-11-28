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

import { maxbldSignOutAction } from '@/lib/supabase/maxbld-actions';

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
