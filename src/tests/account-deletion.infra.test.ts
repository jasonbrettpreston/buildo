// SPEC LINK: docs/specs/03-mobile/95_mobile_user_profiles.md §6.3 Deletion, §6.4 Reactivation; docs/specs/03-mobile/96_mobile_subscription.md §10
//            (the 30-day window); docs/specs/02-web-admin/20_stripe_web_checkout.md §6 (delete-time cancel).
//
// task-474 (MF-100 · McWeb card 9; PLAN-474-v1 Group D and T9; RR-0546 "1 yes and add teh account delete", MORNING-DECISIONS.md:2824) · the one
// home of account deletion and keep, src/lib/auth/account-deletion.ts:
//   (a) the closed outcomes: deleted, already deleted, no profile; kept, not deleted, window expired, not found;
//   (b) the Stripe failure marker, one cancel per account however many presses, and no Stripe call on a keep of a kept account;
//   (c) the window is the one constant in the files this card writes; the four typed comparisons keep their operators (RED: a lib with 29);
//   (d) no client file imports the module.
import { describe, it, expect, beforeEach, vi } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const mockSubsList = vi.fn();
const mockSubsUpdate = vi.fn();
vi.mock('stripe', () => ({
  default: vi.fn().mockImplementation(() => ({ subscriptions: { list: mockSubsList, update: mockSubsUpdate } })),
}));
const mockQuery = vi.fn();
const fakeTxQuery = vi.fn();
vi.mock('@/lib/db/client', () => ({
  query: (...args: unknown[]) => mockQuery(...args),
  pool: {},
  withTransaction: vi.fn(async (fn: (client: unknown) => Promise<unknown>) => fn({ query: fakeTxQuery })),
}));
vi.mock('@/lib/logger', () => ({ logError: vi.fn(), logWarn: vi.fn() }));

import { DELETION_WINDOW_DAYS, keepAccount, requestAccountDeletion, windowExpired } from '@/lib/auth/account-deletion';
import { logError } from '@/lib/logger';

const UID = '11111111-1111-4111-8111-111111111111';
const ROOT = process.cwd();
const read = (rel: string): string => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const ago = (days: number): string => new Date(Date.now() - days * 86_400_000).toISOString();

beforeEach(() => {
  vi.clearAllMocks();
  mockQuery.mockReset();
  fakeTxQuery.mockReset();
  mockSubsList.mockReset();
  process.env.STRIPE_SECRET_KEY = 'sk_test_dummy';
});

/** The create-if-missing INSERT, then the row read FOR UPDATE inside the transaction, then the writes. */
const locked = (row: { account_deleted_at: string | null; stripe_customer_id: string | null } | null): void => {
  mockQuery.mockResolvedValueOnce([]);
  fakeTxQuery.mockResolvedValueOnce({ rowCount: row ? 1 : 0, rows: row ? [row] : [] }).mockResolvedValue({ rowCount: 1, rows: [] });
};

describe('(a) the closed outcomes', () => {
  it('delete: deleted, already_deleted, no_profile (logged as a data inconsistency)', async () => {
    locked({ account_deleted_at: null, stripe_customer_id: null });
    expect(await requestAccountDeletion(UID)).toBe('deleted');
    locked({ account_deleted_at: ago(1), stripe_customer_id: 'cus_1' });
    expect(await requestAccountDeletion(UID)).toBe('already_deleted');
    locked(null);
    expect(await requestAccountDeletion(UID)).toBe('no_profile');
    expect(vi.mocked(logError)).toHaveBeenCalledWith('[user-profile/delete]', expect.any(Error), { event: 'data_inconsistency', uid: UID });
  });
  it('keep: not_found, not_deleted, window_expired, kept (the callback runs inside the restore transaction; none gives a null profile)', async () => {
    mockQuery.mockResolvedValueOnce([]);
    expect(await keepAccount(UID)).toEqual({ kind: 'not_found' });
    mockQuery.mockResolvedValueOnce([{ account_deleted_at: null, account_preset: null, stripe_customer_id: null }]);
    expect(await keepAccount(UID)).toEqual({ kind: 'not_deleted' });
    mockQuery.mockResolvedValueOnce([{ account_deleted_at: ago(31), account_preset: null, stripe_customer_id: null }]);
    expect(await keepAccount(UID)).toEqual({ kind: 'window_expired' });
    fakeTxQuery.mockResolvedValue({ rowCount: 1, rows: [] });
    mockQuery.mockResolvedValueOnce([{ account_deleted_at: ago(2), account_preset: null, stripe_customer_id: null }]);
    expect(await keepAccount(UID, async () => ({ id: 'p' }))).toEqual({ kind: 'kept', profile: { id: 'p' } });
    mockQuery.mockResolvedValueOnce([{ account_deleted_at: ago(0), account_preset: null, stripe_customer_id: null }]);
    expect(await keepAccount(UID)).toEqual({ kind: 'kept', profile: null });
  });
});

describe('(b) Stripe', () => {
  it('a Stripe failure at delete still deletes and writes the stripe_cancel_failed_at marker', async () => {
    locked({ account_deleted_at: null, stripe_customer_id: 'cus_1' });
    mockSubsList.mockRejectedValueOnce(new Error('stripe down'));
    mockQuery.mockResolvedValueOnce([]); // the marker write
    expect(await requestAccountDeletion(UID)).toBe('deleted');
    expect(mockQuery.mock.calls.some(([sql]) => /SET stripe_cancel_failed_at = NOW\(\)/.test(String(sql)))).toBe(true);
    expect(vi.mocked(logError)).toHaveBeenCalledWith('[user-profile/delete]', expect.any(Error), expect.objectContaining({ stage: 'stripe_cancel' }));
  });
  it('one cancel per account however many presses; a keep of a kept account makes no Stripe call', async () => {
    mockSubsList.mockResolvedValue({ data: [] });
    locked({ account_deleted_at: null, stripe_customer_id: 'cus_1' });
    expect(await requestAccountDeletion(UID)).toBe('deleted');
    for (let i = 0; i < 3; i++) {
      locked({ account_deleted_at: ago(0), stripe_customer_id: 'cus_1' });
      expect(await requestAccountDeletion(UID)).toBe('already_deleted');
    }
    expect(mockSubsList).toHaveBeenCalledTimes(1);
    mockSubsList.mockClear();
    mockQuery.mockResolvedValueOnce([{ account_deleted_at: null, account_preset: null, stripe_customer_id: 'cus_1' }]);
    expect(await keepAccount(UID)).toEqual({ kind: 'not_deleted' });
    expect(mockSubsList).not.toHaveBeenCalled();
  });
});

describe('(c) one window', () => {
  const FILES = ['src/app/api/parcels/entitlement/route.ts', 'src/lib/surfaces/maxbld-account.ts', 'src/app/api/user-profile/reactivate/route.ts', 'src/app/api/user-profile/delete/route.ts', 'src/app/api/subscribe/portal-session/route.ts', 'src/app/api/user-profile/route.ts'];
  const windowProblems = (lib: string, files: Record<string, string>): string[] => {
    const out: string[] = [];
    if (!/export const DELETION_WINDOW_DAYS = 30;/.test(lib)) out.push('the lib window is not 30');
    if (!/daysElapsed >= DELETION_WINDOW_DAYS/.test(lib)) out.push('the keep check is not >= the window');
    for (const [f, t] of Object.entries(files)) if (/const DELETION_WINDOW_DAYS = /.test(t)) out.push(`${f}: a second window constant`);
    if (!/Math\.ceil\(DELETION_WINDOW_DAYS - daysElapsed\)/.test(files['src/app/api/parcels/entitlement/route.ts'] ?? '')) out.push('entitlement: the days-remaining comparison moved');
    // The two recorded exceptions (PLAN-474-v1 D1): not edited by this card, each keeps its typed 30.
    for (const f of ['src/app/api/subscribe/portal-session/route.ts', 'src/app/api/user-profile/route.ts']) if (!/Math\.ceil\(30 - daysElapsed\)/.test(files[f] ?? '')) out.push(`${f}: the recorded typed 30 moved`);
    return out;
  };
  const files = (): Record<string, string> => Object.fromEntries(FILES.map((f) => [f, read(f)]));
  it('the lib holds the one constant; the entitlement route and the account module read it; the two recorded typed 30s keep their operators', () => {
    expect(DELETION_WINDOW_DAYS).toBe(30);
    expect(windowProblems(read('src/lib/auth/account-deletion.ts'), files())).toEqual([]);
    expect([windowExpired(29.999), windowExpired(30)]).toEqual([false, true]);
  });
  it('RED (planted): a lib with 29 and a second typed constant are caught', () => {
    const lib = read('src/lib/auth/account-deletion.ts');
    expect(windowProblems(lib.replace('DELETION_WINDOW_DAYS = 30;', 'DELETION_WINDOW_DAYS = 29;'), files())).toEqual(['the lib window is not 30']);
    expect(windowProblems(lib, { ...files(), 'src/lib/surfaces/maxbld-account.ts': 'const DELETION_WINDOW_DAYS = 30;' })).toEqual(['src/lib/surfaces/maxbld-account.ts: a second window constant']);
  });
});

describe('(d) server only', () => {
  const walk = (dir: string): string[] => fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? (e.name === 'node_modules' ? [] : walk(path.join(dir, e.name))) : /\.(ts|tsx)$/.test(e.name) ? [path.join(dir, e.name)] : []));
  const clientImporters = (list: Array<[string, string]>): string[] => list.filter(([, t]) => /^\s*['"]use client['"]/.test(t) && /auth\/account-deletion['"]/.test(t)).map(([f]) => f);
  it('no "use client" file imports the module', () => {
    expect(clientImporters(walk('src').filter((f) => !f.startsWith('src/tests')).map((f) => [f, read(f)]))).toEqual([]);
  });
  it('RED (planted): a client file importing it is caught', () => {
    expect(clientImporters([['x.tsx', "'use client';\nimport { keepAccount } from '@/lib/auth/account-deletion';\n"]])).toEqual(['x.tsx']);
  });
});
