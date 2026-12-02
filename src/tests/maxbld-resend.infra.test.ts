// SPEC LINK: docs/specs/00-architecture/13_authentication.md §3.3 (Server Actions are the only email/password path);
//            docs/specs/00_engineering_standards.md §2 (errors: logError(tag, err, context), no raw message to the client) and the event-property rule
//            (never an email in a logged property); docs/specs/03-mobile/93_mobile_auth.md :147 (anti-account-enumeration).
//
// task-476 commit 1 (MF-105; PLAN-476-v1 fold 12, READ FIRST item 3; RR-0661 Q3) · the failure paths of the web resend action
// (src/lib/supabase/maxbld-actions.ts maxbldResendAction):
//   (a) a thrown resend (the network, the server client) returns code "error", never "sent", and the result carries no raw message;
//   (b) a GoTrue 5xx answer and a transport failure (auth-js AuthRetryableFetchError, status 0) return code "error";
//   (c) an answer with no status is a failure too; every failure is logged with stage "resend" and no address in the log context;
//   (d) a rate limit (429 over_email_send_rate_limit, as the local-stack probe answered: PROBE-RESULTS.md, RR-0664) reads "sent" with one log call.
// The outcome table for GoTrue answers is in src/tests/maxbld-auth.logic.test.ts. No DB, no network: the server client and the logger are faked.
import { beforeEach, describe, expect, it, vi } from 'vitest';

const sb = vi.hoisted(() => ({ resend: vi.fn() }));
const log = vi.hoisted(() => ({ logError: vi.fn() }));
vi.mock('@/lib/supabase/server', () => ({ createClient: async () => ({ auth: sb }) }));
vi.mock('@/lib/logger', () => ({ logError: log.logError, logInfo: vi.fn(), logWarn: vi.fn() }));
vi.mock('@/lib/db/client', () => ({ pool: { query: vi.fn(() => { throw new Error('no DB in this test'); }) } }));
vi.mock('next/navigation', () => ({ redirect: vi.fn() }));
vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }));

import { maxbldResendAction } from '@/lib/supabase/maxbld-actions';

const ADDRESS = 'person@example.test';
const contexts = (): string => JSON.stringify(log.logError.mock.calls.map((c) => c[2] ?? null));

beforeEach(() => {
  sb.resend.mockReset();
  log.logError.mockReset();
});

describe('maxbldResendAction failure paths (task-476)', () => {
  it('(a) a thrown resend reads "error" with no raw message, logged once with stage resend and no address', async () => {
    sb.resend.mockRejectedValue(new Error(`fetch failed for ${ADDRESS}`));
    const out = await maxbldResendAction(ADDRESS);
    expect(out).toEqual({ code: 'error' });
    expect(JSON.stringify(out)).not.toMatch(/fetch failed|@/);
    expect(log.logError).toHaveBeenCalledTimes(1);
    expect(log.logError.mock.calls[0]?.[2]).toEqual({ stage: 'resend' });
    expect(contexts()).not.toContain('@');
  });
  it('(b) a 5xx answer and a transport failure (status 0) read "error"', async () => {
    sb.resend.mockResolvedValue({ data: {}, error: { name: 'AuthApiError', status: 500, code: 'unexpected_failure', message: 'Error sending confirmation email' } });
    expect(await maxbldResendAction(ADDRESS)).toEqual({ code: 'error' });
    sb.resend.mockResolvedValue({ data: {}, error: { name: 'AuthRetryableFetchError', status: 0, message: 'Failed to fetch' } });
    expect(await maxbldResendAction(ADDRESS)).toEqual({ code: 'error' });
    expect(log.logError).toHaveBeenCalledTimes(2);
    expect(contexts()).not.toContain('@');
  });
  it('(c) an answer with no status at all is a failure, not "sent"', async () => {
    sb.resend.mockResolvedValue({ data: {}, error: { message: 'unknown' } });
    expect(await maxbldResendAction(ADDRESS)).toEqual({ code: 'error' });
    expect(contexts()).not.toContain('@');
  });
  it('(d) a rate limit reads "sent" and is logged once with its code and status', async () => {
    sb.resend.mockResolvedValue({ data: {}, error: { name: 'AuthApiError', status: 429, code: 'over_email_send_rate_limit', message: 'For security purposes, you can only request this after 0 seconds.' } });
    expect(await maxbldResendAction(ADDRESS)).toEqual({ code: 'sent' });
    expect(log.logError).toHaveBeenCalledTimes(1);
    expect(log.logError.mock.calls[0]?.[2]).toEqual({ stage: 'resend', code: 'over_email_send_rate_limit', status: 429 });
    expect(contexts()).not.toContain('@');
  });
});
