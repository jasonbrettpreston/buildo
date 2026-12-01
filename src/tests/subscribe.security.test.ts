// SPEC LINK: docs/specs/00_engineering_standards.md §5.2 (an auth-guarded, externally reachable page has a security test), docs/specs/02-web-admin/126_maxbld_surface_standard.md
//            §11b.7 W3 (dated note 2026-11-28, MF-86), docs/specs/00-architecture/13_authentication.md §3.5 (the middleware is presence-only; each page
//            reads the session itself), docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-54.
//
// task-466 T13 (MF-86 · McWeb card 7; PLAN-466-v1 section 5 T13 and section 6) · the three pages /subscribe, /subscribe/success, /subscribe/cancel:
//   (a) signed out (or a session that expired while the buyer was at Stripe) each goes to sign-in with the page as the return path, at the
//       middleware and again at the page itself (the second line), and no read runs;
//   (b) hostile ?error= values (script text, very long, encoded, a line break, a known code in another case, an array) fall to the stored state and
//       are never echoed into the page, its content or its values;
//   (c) the plans form carries one field, the closed plan key, and the page after checkout reads nothing from the URL.
// No DB, no Stripe, no network.
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';

const UID = '11111111-2222-3333-4444-555555555555';
const { session, usage, redirect } = vi.hoisted(() => ({
  session: vi.fn<() => Promise<string | null>>(),
  usage: vi.fn(),
  redirect: vi.fn((to: string): never => { throw new Error(`NEXT_REDIRECT ${to}`); }),
}));
// The middleware's session refresh needs the Supabase settings; it is faked as in src/tests/host-policy.logic.test.ts (no session cookie: signed out).
vi.mock('@/lib/supabase/middleware', async () => { const { NextResponse } = await import('next/server'); return { updateSession: vi.fn(async () => NextResponse.next()) }; });
vi.mock('next/navigation', async (orig) => ({ ...(await orig<typeof import('next/navigation')>()), redirect }));
vi.mock('@/lib/logger', () => ({ logError: vi.fn(), logInfo: vi.fn(), logWarn: vi.fn() }));
vi.mock('@/lib/auth/require-parcel-tool-page', () => ({ sessionUid: session }));
vi.mock('@/lib/db/client', () => ({ pool: { query: vi.fn(async (sql: string) => (/FROM logic_variables/.test(sql) ? { rows: [{ variable_value: 1 }] } : { rows: [{ plan_key: 'basic' }] })) } }));
vi.mock('@/lib/entitlements', async (orig) => ({ ...(await orig<typeof import('@/lib/entitlements')>()), readParcelToolUsage: usage, readReportLimits: vi.fn(async () => ({ trial: 10, plan: 10, pro: 25 })) }));
vi.mock('@/lib/stripe/parcel-plans', async (orig) => ({
  ...(await orig<typeof import('@/lib/stripe/parcel-plans')>()),
  readPlanPriceIds: vi.fn(async () => ({ basic: 'price_b1', pro: 'price_p1' })),
  readPlanDisplayPrices: vi.fn(async () => ({ basic: '$9.99', pro: '$14.99' })),
}));

type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- element props
const ROW = (status: string | null): Json => ({ status, reportsUsed: 0, reportsLimit: 10, reportsLeft: 10, reportsLimitReached: false, resetsOn: null, resetsOnDisplay: null });
const params = (error?: unknown) => ({ searchParams: Promise.resolve(error === undefined ? {} : { error }) as Promise<Record<string, string | string[] | undefined>> });
const plansPage = async () => (await import('@/app/(maxbld)/parcel-tool/subscribe/page')).default;
const successPage = async () => (await import('@/app/(maxbld)/parcel-tool/subscribe/success/page')).default;
const cancelPage = async () => (await import('@/app/(maxbld)/parcel-tool/subscribe/cancel/page')).default;

beforeEach(() => {
  vi.clearAllMocks();
  session.mockResolvedValue(UID);
  usage.mockResolvedValue(ROW(null));
});

describe('(a) signed out, or the session expired at Stripe', () => {
  const req = (p: string): NextRequest => new NextRequest(`https://maxbld.ca${p}`, { headers: { host: 'maxbld.ca' } });
  // task-474 session 15 (dated 2026-11-30; RR-0586 item 2 plans reachable signed out; RR-0594 only /subscribe goes public): /subscribe is public now and leaves this list (prior list: '/subscribe', '/subscribe/success', '/subscribe/cancel').
  it.each(['/subscribe/success', '/subscribe/cancel'])('the middleware sends maxbld.ca %s to /login with the page as the return path', async (p) => {
    const { middleware } = await import('@/middleware');
    const res = await middleware(req(p));
    const loc = new URL(res.headers.get('location') ?? 'https://x.invalid/');
    expect([res.status >= 300 && res.status < 400, loc.pathname, loc.searchParams.get('redirect')]).toEqual([true, '/login', p]);
  });
  it('the middleware lets maxbld.ca /subscribe through signed out (rewritten to the plans page, no sign-in redirect)', async () => {
    const { middleware } = await import('@/middleware');
    const res = await middleware(req('/subscribe'));
    expect([res.headers.get('location'), res.headers.get('x-middleware-rewrite')?.endsWith('/parcel-tool/subscribe')]).toEqual([null, true]);
  });
  it('signed out the plans page renders the signed-out state: it reads no status row and ignores ?error=', async () => {
    session.mockResolvedValue(null);
    const el = await (await plansPage())(params('TRY_AGAIN'));
    expect((el as { props: { values: Record<string, string> } }).props.values).toBeDefined();
    expect(usage).not.toHaveBeenCalled();
    expect([JSON.stringify((el as { props: unknown }).props).includes('/login'), JSON.stringify((el as { props: unknown }).props).includes('/account')]).toEqual([true, false]);
  });
  // task-474 session 15 (dated 2026-11-30; RR-0586 item 2 plans reachable signed out; RR-0594 only /subscribe goes public): the plans page no longer redirects signed out (prior first line: plansPage with no session rejects with NEXT_REDIRECT /login?redirect=/subscribe).
  it('success and cancel read the session first: with none they redirect to sign-in and read nothing', async () => {
    session.mockResolvedValue(null);
    await expect((await successPage())()).rejects.toThrow('NEXT_REDIRECT /login?redirect=/subscribe/success');
    await expect((await cancelPage())()).rejects.toThrow('NEXT_REDIRECT /login?redirect=/subscribe/cancel');
    expect(usage).not.toHaveBeenCalled(); expect((await import('@/lib/db/client')).pool.query).not.toHaveBeenCalled();
  });
});

describe('(b) hostile ?error= values fall to the stored state and are never echoed', () => {
  const HOSTILE: unknown[] = ['<script>alert(1)</script>', 'x'.repeat(10000), 'TRY%5FAGAIN', '%3Cscript%3E', 'TRY_AGAIN\r\nSet-Cookie: a=b', 'try_again', 'Try_Again', ['TRY_AGAIN', 'UNEXPECTED'], 'constructor', 'javascript:alert(1)'];
  it.each(HOSTILE.map((h) => [h]))('%#: no row reads the first-plan page; the value appears nowhere in what is rendered', async (h) => {
    const el = (await (await plansPage())(params(h))) as { props: Json };
    const text = JSON.stringify(el.props);
    expect(JSON.stringify(el.props.tree)).toContain('plans.lead.trial'); // the empty state (first plan)
    for (const s of (Array.isArray(h) ? h : [h]) as string[]) expect(text.includes(String(s).slice(0, 40))).toBe(false);
  });
  it('a stored plan holder reads "You already have a plan" whatever ?error= says', async () => {
    usage.mockResolvedValue(ROW('active'));
    for (const h of ['ACCOUNT_PENDING_DELETION', 'TRY_AGAIN', '<b>x</b>']) {
      const el = (await (await plansPage())(params(h))) as { props: Json };
      expect(JSON.stringify(el.props.tree)).toContain('hit.title');
    }
  });
});

describe('(c) the one form field and no URL read after checkout', () => {
  it('the plans tree draws every action as a form whose one button carries name plan and a closed key', async () => {
    const el = (await (await plansPage())(params())) as { props: Json };
    const nodes: Json[] = [];
    const walk = (n: Json): void => { nodes.push(n); for (const c of n.children ?? []) if (c && typeof c === 'object' && 'component' in c) walk(c as Json); };
    walk(el.props.tree);
    const forms = nodes.filter((n) => n.props?.component === 'form');
    expect(forms.length).toBe(3);
    for (const f of forms) {
      const buttons = (f.children as Json[]).filter((c) => c.component === 'Button');
      expect(buttons.length).toBe(1);
      expect([buttons[0]!.props.name, buttons[0]!.props.type, ['basic', 'pro'].includes(buttons[0]!.props.option)]).toEqual(['plan', 'submit', true]);
    }
    expect(typeof el.props.actions.choosePlan).toBe('function');
  });
  it('the page after checkout takes no props from the URL (no searchParams, no session id)', async () => {
    const Page = await successPage();
    expect(Page.length).toBe(0);
    usage.mockResolvedValue(ROW('trial'));
    const el = (await Page()) as { props: Json };
    expect(JSON.stringify(el.props.tree)).toContain('trial.title');
  });
});
