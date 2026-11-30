// SPEC LINK: docs/specs/02-web-admin/20_stripe_web_checkout.md §3 (dated note 2026-11-14, MF-47: the checkout action), docs/specs/02-web-admin/126_maxbld_surface_standard.md
//            §11b.7 W3 (dated note 2026-11-28, MF-86), docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-36 (navigation is a route), FE-59.
//
// task-466 T7 (MF-86 · McWeb card 7; PLAN-466-v1 section 5 T7; MF-86 plan D-1 a) · choosePlan, the plans page's form action
// (src/app/(maxbld)/parcel-tool/subscribe/actions.ts): (a) the closed plan key of the form reaches the checkout lib, and only it (no other field,
// never the Host); (b) a returned code redirects to /subscribe?error=<CODE>, NOT_SIGNED_IN to sign-in with /subscribe as the return path;
// (c) an unknown key gives INVALID_PLAN (the real lib, before any Stripe or DB call); (d) the redirect is the last statement, outside any try/catch.
// No DB, no Stripe, no network: the session, the lib and the redirect are faked.
import { beforeEach, describe, expect, it, vi } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const UID = '11111111-2222-3333-4444-555555555555';
const { redirect, createParcelCheckout } = vi.hoisted(() => ({ redirect: vi.fn((to: string): never => { throw new Error(`NEXT_REDIRECT ${to}`); }), createParcelCheckout: vi.fn() }));
vi.mock('next/navigation', () => ({ redirect }));
vi.mock('@/lib/logger', () => ({ logError: vi.fn(), logInfo: vi.fn(), logWarn: vi.fn() }));
vi.mock('@/lib/auth/require-parcel-tool-page', () => ({ sessionUid: vi.fn(async () => '11111111-2222-3333-4444-555555555555') }));
vi.mock('@/lib/db/client', () => ({ pool: { query: vi.fn(() => { throw new Error('no DB in this test'); }) }, query: vi.fn(() => { throw new Error('no DB'); }), withTransaction: vi.fn(() => { throw new Error('no DB'); }) }));
vi.mock('@/lib/stripe/parcel-checkout', async (orig) => ({ ...(await orig<typeof import('@/lib/stripe/parcel-checkout')>()), createParcelCheckout }));

const form = (fields: Record<string, string>): FormData => { const f = new FormData(); for (const [k, v] of Object.entries(fields)) f.append(k, v); return f; };

beforeEach(() => { vi.clearAllMocks(); });

describe('choosePlan', () => {
  it('(a) the closed plan key reaches the lib with the session uid; no other form field is read', async () => {
    createParcelCheckout.mockResolvedValue({ error: 'TRY_AGAIN' });
    const { choosePlan } = await import('@/app/(maxbld)/parcel-tool/subscribe/actions');
    await expect(choosePlan(form({ plan: 'pro', host: 'evil.example', price: 'price_x', success_url: 'https://evil.example' }))).rejects.toThrow('NEXT_REDIRECT /subscribe?error=TRY_AGAIN');
    expect(createParcelCheckout).toHaveBeenCalledTimes(1);
    expect(createParcelCheckout).toHaveBeenCalledWith(UID, 'pro');
  });
  it.each(['INVALID_PLAN', 'ACCOUNT_PENDING_DELETION', 'ALREADY_SUBSCRIBED', 'STRIPE_NOT_CONFIGURED', 'STRIPE_PRICE_NOT_CONFIGURED', 'STRIPE_PRICE_NOT_MAPPED', 'TRY_AGAIN', 'UNEXPECTED'])(
    '(b) the code %s redirects to /subscribe?error=<CODE>', async (code) => {
      createParcelCheckout.mockResolvedValue({ error: code });
      const { choosePlan } = await import('@/app/(maxbld)/parcel-tool/subscribe/actions');
      await expect(choosePlan(form({ plan: 'basic' }))).rejects.toThrow(`NEXT_REDIRECT /subscribe?error=${code}`);
    },
  );
  // task-474 session 15 (dated 2026-11-30; RR-0586 item 2 plans reachable signed out; RR-0594 only /subscribe goes public); orchestrator reading of the task plan line "plan buttons ... link to /signup?redirect=/subscribe when signed out" and RR-0587 "the web's
  // job now is that people can understand and buy": a signed-out plan button goes to create account with /subscribe as the return path. Prior
  // title and pin: '(b) NOT_SIGNED_IN goes to sign-in with /subscribe as the return path', NEXT_REDIRECT /login?redirect=/subscribe.
  it('(b) NOT_SIGNED_IN goes to create account with /subscribe as the return path; nothing is created', async () => {
    createParcelCheckout.mockResolvedValue({ error: 'NOT_SIGNED_IN' });
    const { choosePlan } = await import('@/app/(maxbld)/parcel-tool/subscribe/actions');
    await expect(choosePlan(form({ plan: 'basic' }))).rejects.toThrow('NEXT_REDIRECT /signup?redirect=/subscribe');
    expect(redirect).toHaveBeenCalledTimes(1);
  });
  it('(b) a checkout url is the lib redirect (startParcelCheckout), never /subscribe', async () => {
    createParcelCheckout.mockResolvedValue({ url: 'https://checkout.stripe.com/c/pay/cs_test_x' });
    const { choosePlan } = await import('@/app/(maxbld)/parcel-tool/subscribe/actions');
    await expect(choosePlan(form({ plan: 'basic' }))).rejects.toThrow('NEXT_REDIRECT https://checkout.stripe.com/c/pay/cs_test_x');
    expect(redirect).toHaveBeenCalledTimes(1);
  });
  it('(a) a missing or non-text plan field reaches the lib as an empty key', async () => {
    createParcelCheckout.mockResolvedValue({ error: 'INVALID_PLAN' });
    const { choosePlan } = await import('@/app/(maxbld)/parcel-tool/subscribe/actions');
    const f = new FormData();
    f.append('plan', new Blob(['basic']));
    await expect(choosePlan(f)).rejects.toThrow('NEXT_REDIRECT /subscribe?error=INVALID_PLAN');
    expect(createParcelCheckout).toHaveBeenCalledWith(UID, '');
  });
  it('(c) the real lib answers INVALID_PLAN for an unknown key before any Stripe or DB call', async () => {
    const real = await vi.importActual<typeof import('@/lib/stripe/parcel-checkout')>('@/lib/stripe/parcel-checkout');
    for (const k of ['enterprise', '', 'BASIC', 'basic ', '__proto__']) expect(await real.createParcelCheckout(UID, k)).toEqual({ error: 'INVALID_PLAN' });
  });
  it('(d) the redirect is the last statement of choosePlan, outside any try/catch', () => {
    const src = fs.readFileSync(path.join(process.cwd(), 'src/app/(maxbld)/parcel-tool/subscribe/actions.ts'), 'utf8');
    const body = /export async function choosePlan\(form: FormData\): Promise<void> \{([\s\S]*?)\n\}/.exec(src)?.[1] ?? '';
    expect(body).not.toBe('');
    expect(body).not.toMatch(/\btry\b|\bcatch\b/);
    const lines = body.trim().split('\n').map((l) => l.trim());
    expect(lines[lines.length - 1]).toMatch(/^redirect\(/);
    expect(body).not.toMatch(/headers\(|host/i);
  });
});
