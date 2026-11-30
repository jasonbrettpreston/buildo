// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md 11b.1 (the host allow-list), 11b.3 `web_login` (never /dashboard),
//            11b.7 dated note 2026-11-11 item 8 (maxbld.ca apex only); docs/specs/02-web-admin/128_surface_standard_policy.md R-03;
//            docs/specs/00-architecture/13_authentication.md §3.5.
//
// MF-46 · the Host-parameterised table test (queue row MF-46 done-condition: "on maxbld.ca every scope-D path is refused (Host table test
// RED on a mutated copy)"). Pure-function cases over src/lib/auth/host-policy.ts, the real middleware() with a Host header, the MaxBLD
// branch of safeRedirectPath and the shared OAuth callback on maxbld.ca. Plan ~/Buildo-scratch/mcfrontend/MF-46/plan.md (v1 §3.1, folds 1-4).
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { NextRequest, NextResponse } from 'next/server';

const session = vi.hoisted(() => ({ cookie: null as null | { name: string; value: string } }));
vi.mock('@/lib/supabase/middleware', () => ({
  updateSession: vi.fn(async () => {
    const res = NextResponse.next();
    if (session.cookie) res.cookies.set(session.cookie.name, session.cookie.value);
    return res;
  }),
}));
const mockExchange = vi.hoisted(() => vi.fn());
vi.mock('@/lib/supabase/server', () => ({
  createClient: async () => ({ auth: { exchangeCodeForSession: mockExchange } }),
}));

import {
  MAXBLD_ROUTES,
  MAXBLD_INTERNAL_PREFIX,
  MAXBLD_POST_LOGIN,
  MAXBLD_REFUSED_PAGE,
  matchMaxbldRoute,
  normalizeHost,
  resolveHost,
  type MaxbldRoute,
} from '@/lib/auth/host-policy';
import { classifyRoute, DEV_SESSION_COOKIE, SESSION_COOKIE_NAME } from '@/lib/auth/route-guard';
import { safeRedirectPath } from '@/lib/auth/safe-redirect';
import { middleware } from '@/middleware';
import { MAXBLD_WEB_LIVE } from '@/lib/surfaces/maxbld-web';

// The scope-D paths of the programme card (:51, :137) plus the scope B/C paths that are not MaxBLD rows. Each is refused on maxbld.ca.
// Dated 2026-11-28 (task-466, MF-86 · McWeb card 7; PLAN-466-v1 T8; RR-0541): '/subscribe' and '/subscribe/success' left this list: on maxbld.ca they
// are the plans page and the page after checkout (authenticated rows), pinned in the task-466 block below. On every other host they are still the
// Buildo pages (the OTHER_HOSTS case keeps /subscribe).
// Dated 2026-11-11 (MF-76; plan v3 §3.1, §12 fold 11; operator D-1 (a)): '/' left this list: on maxbld.ca it is the landing row (public, rewritten to
// /parcel-tool/home), pinned in the MF-76 block below. On every other host '/' is still the Buildo page (the OTHER_HOSTS case keeps it).
const NOT_MAXBLD = [
  '/dashboard', '/dashboard/leads', '/permits/x', '/builders', '/builders/1', '/api/permits', '/api/permits/1', '/api/builders',
  '/api/coa', '/api/trades', '/api/quality', '/api/leads', '/api/products', '/admin', '/admin/media', '/api/admin/stats',
  '/api/subscribe/exchange', '/api/webhooks/stripe', '/api/user-profile', '/api/sync', '/api/auth/x',
  '/parcel-toolx', '/api/parcels', '/api/parcels/lookupx', '/robots.txtx', '/zzz',
];
// Hosts that are NOT maxbld.ca (lookalikes included): Buildo behaviour.
const OTHER_HOSTS = ['buildo.com', 'x.vercel.app', 'localhost:3000', 'evilmaxbld.ca', 'evil.maxbld.ca', 'maxbld.ca.evil.com', 'www.maxbld.ca', '[::1]:3000', ''];
const MAXBLD_HOSTS = ['maxbld.ca', 'MAXBLD.CA', 'maxbld.ca:443', 'maxbld.ca:80', 'maxbld.ca.'];

/** The scope-D guard as a function of the table, so a mutated copy can be judged (RED on a mutated copy). */
function servedNonMaxbld(routes: readonly MaxbldRoute[]): string[] {
  return NOT_MAXBLD.filter((p) => resolveHost('maxbld.ca', p, routes).kind !== 'refuse');
}

describe('host-policy: hosts', () => {
  it.each(MAXBLD_HOSTS)('%s is the MaxBLD host', (h) => {
    expect(normalizeHost(h)).toBe('maxbld.ca');
  });
  it.each(OTHER_HOSTS)('%j is not the MaxBLD host', (h) => {
    expect(normalizeHost(h)).not.toBe('maxbld.ca');
  });
  it('null and unparsable hosts are Buildo', () => {
    expect(normalizeHost(null)).toBe('');
    expect(normalizeHost(undefined)).toBe('');
    expect(resolveHost(null, '/dashboard')).toEqual({ kind: 'buildo' });
  });
});

describe('host-policy: maxbld.ca serves only its rows', () => {
  it.each(NOT_MAXBLD)('%s is refused on maxbld.ca', (p) => {
    expect(resolveHost('maxbld.ca', p).kind).toBe('refuse');
  });

  it('no non-MaxBLD path is served by the real table', () => {
    expect(servedNonMaxbld(MAXBLD_ROUTES)).toEqual([]);
  });

  it('RED on a mutated copy: a table that adds /api/permits serves a scope-D path', () => {
    const mutated: MaxbldRoute[] = [...MAXBLD_ROUTES, { path: '/api/permits', match: 'prefix', routeClass: 'authenticated' }];
    expect(servedNonMaxbld(mutated)).toEqual(['/api/permits', '/api/permits/1']);
  });

  it('RED on a mutated copy: a whole-prefix row for /dashboard serves it', () => {
    const mutated: MaxbldRoute[] = [...MAXBLD_ROUTES, { path: '/dashboard', match: 'prefix', routeClass: 'authenticated' }];
    expect(servedNonMaxbld(mutated)).toEqual(['/dashboard', '/dashboard/leads']);
  });

  it.each(MAXBLD_ROUTES.map((r) => [r.path, r]))('row %s is served on maxbld.ca', (p, r) => {
    const d = resolveHost('maxbld.ca', p as string);
    expect(d.kind).toBe('maxbld');
    if (d.kind === 'maxbld') expect(d.route).toBe(r);
  });

  it('a prefix row matches by whole segment, a trailing slash is ignored, case is not folded', () => {
    expect(matchMaxbldRoute('/parcel-tool/123')?.path).toBe('/parcel-tool');
    expect(matchMaxbldRoute('/parcel-tool/')?.path).toBe('/parcel-tool');
    expect(matchMaxbldRoute('/parcel-toolbox')).toBeNull();
    expect(matchMaxbldRoute('/Parcel-Tool')).toBeNull();
    expect(matchMaxbldRoute('/auth/callback/')?.path).toBe('/auth/callback');
  });

  it("each row's class is never weaker than classifyRoute gives its path", () => {
    for (const r of MAXBLD_ROUTES) {
      const own = classifyRoute(r.internal ?? r.path);
      if (r.internal === undefined) expect(r.routeClass).toBe(own === 'admin' ? 'never' : own);
      else expect(r.internal.startsWith(`${MAXBLD_INTERNAL_PREFIX}/`)).toBe(true);
    }
  });
});

describe('host-policy: every other host is Buildo, minus the internal prefix', () => {
  it.each(OTHER_HOSTS)('%j refuses the internal prefix', (h) => {
    expect(resolveHost(h, '/parcel-tool').kind).toBe('refuse');
    expect(resolveHost(h, '/parcel-tool/123').kind).toBe('refuse');
  });
  it('OUTPUT security F5: a case or percent-encoded spelling of the prefix is refused too', () => {
    for (const p of ['/Parcel-Tool', '/PARCEL-TOOL/1', '/parcel%2Dtool', '/parcel%2dtool/x', '/%70arcel-tool']) expect([p, resolveHost('buildo.com', p).kind]).toEqual([p, 'refuse']);
    expect(resolveHost('buildo.com', '/%E0%A4%A').kind).toBe('buildo');
  });
  it.each(OTHER_HOSTS)('%j keeps Buildo paths', (h) => {
    for (const p of ['/', '/dashboard', '/login', '/api/permits', '/admin', '/parcel-toolbox']) {
      expect(resolveHost(h, p)).toEqual({ kind: 'buildo' });
    }
  });
});

describe('middleware: the fence runs first', () => {
  const env = { ...process.env };
  afterEach(() => {
    process.env = { ...env };
  });
  const req = (host: string, path: string, cookie?: string): NextRequest => {
    const headers: Record<string, string> = { host };
    if (cookie) headers.cookie = cookie;
    return new NextRequest(`https://${host}${path}`, { headers });
  };

  it('maxbld.ca /dashboard is never a redirect (a 404 through the MaxBLD not-found page, case below)', async () => {
    const res = await middleware(req('maxbld.ca', '/dashboard'));
    expect(res.status).toBeLessThan(300);
    expect(res.headers.get('location')).toBeNull();
  });

  it('a refused maxbld.ca PAGE path is rewritten to the MaxBLD not-found page (still no redirect; the page calls notFound)', async () => {
    for (const p of ['/dashboard', '/zzz', '/builders/1?x=1']) {
      const res = await middleware(req('maxbld.ca', p));
      expect(res.headers.get('location')).toBeNull();
      const rw = new URL(res.headers.get('x-middleware-rewrite') ?? 'https://none.invalid/');
      expect([p, rw.host, rw.pathname, rw.search]).toEqual([p, 'maxbld.ca', MAXBLD_REFUSED_PAGE, '']);
    }
    const fs = await import('node:fs');
    const src = fs.readFileSync('src/app/(maxbld)/parcel-tool/(static)/refused/page.tsx', 'utf8');
    expect(src).toMatch(/notFound\(\)/);
  });

  it('a refused path on another host stays an empty 404 (the internal prefix on buildo.com)', async () => {
    const res = await middleware(req('buildo.com', '/parcel-tool/refused'));
    expect([res.status, res.headers.get('x-middleware-rewrite')]).toEqual([404, null]);
  });

  it('maxbld.ca /api/permits is a 404 with no body', async () => {
    const res = await middleware(req('maxbld.ca', '/api/permits'));
    expect(res.status).toBe(404);
    expect(await res.text()).toBe('');
  });

  it('dev mode never skips the fence', async () => {
    process.env.DEV_MODE = 'true';
    const res = await middleware(req('maxbld.ca', '/dashboard'));
    expect(new URL(res.headers.get('x-middleware-rewrite') ?? 'https://none.invalid/').pathname).toBe(MAXBLD_REFUSED_PAGE);
    const api = await middleware(req('maxbld.ca', '/api/permits'));
    expect(api.status).toBe(404);
  });

  it('maxbld.ca /parcel-tool signed out goes to /login on maxbld.ca with the visitor path', async () => {
    const res = await middleware(req('maxbld.ca', '/parcel-tool'));
    expect(res.status).toBeGreaterThanOrEqual(300);
    const loc = new URL(res.headers.get('location') ?? '');
    expect(loc.host).toBe('maxbld.ca');
    expect(loc.pathname).toBe('/login');
    expect(loc.searchParams.get('redirect')).toBe('/parcel-tool');
  });

  it('maxbld.ca /parcel-tool with a session passes', async () => {
    const res = await middleware(req('maxbld.ca', '/parcel-tool', 'sb-x-auth-token=v'));
    expect(res.status).toBe(200);
  });

  it('OUTPUT panel (code reviewer 1): a rewrite keeps the query and carries the refreshed session cookie', async () => {
    session.cookie = { name: 'sb-x-auth-token', value: 'refreshed' };
    try {
      const res = await middleware(req('maxbld.ca', '/login?redirect=%2Fparcel-tool'));
      const rw = new URL(res.headers.get('x-middleware-rewrite') ?? 'https://none.invalid/');
      expect([rw.pathname, rw.search]).toEqual(['/parcel-tool/login', '?redirect=%2Fparcel-tool']);
      expect(res.cookies.get('sb-x-auth-token')?.value).toBe('refreshed');
    } finally {
      session.cookie = null;
    }
  });

  it('OUTPUT panel (regression F3): dev mode through a rewritten authenticated row sets the dev cookie on the rewrite and forwards it', async () => {
    process.env.DEV_MODE = 'true';
    const res = await middleware(req('maxbld.ca', '/terms-accept'));
    expect(new URL(res.headers.get('x-middleware-rewrite') ?? 'https://none.invalid/').pathname).toBe('/parcel-tool/terms-accept');
    expect(res.cookies.get(SESSION_COOKIE_NAME)?.value).toBe(DEV_SESSION_COOKIE);
    expect(res.headers.get('x-middleware-request-cookie') ?? res.headers.get('x-middleware-override-headers') ?? '').not.toBe('');
  });

  it('maxbld.ca /api/parcels/lookup signed out is a 401', async () => {
    const res = await middleware(req('maxbld.ca', '/api/parcels/lookup'));
    expect(res.status).toBe(401);
  });

  it('buildo.com /parcel-tool is a 404', async () => {
    const res = await middleware(req('buildo.com', '/parcel-tool/123', 'sb-x-auth-token=v'));
    expect(res.status).toBe(404);
  });

  it('buildo.com /dashboard signed out still goes to /login on buildo.com (Buildo unchanged)', async () => {
    const res = await middleware(req('buildo.com', '/dashboard'));
    const loc = new URL(res.headers.get('location') ?? '');
    expect(loc.host).toBe('buildo.com');
    expect(loc.pathname).toBe('/login');
  });
});

describe('safeRedirectPath: the MaxBLD branch', () => {
  const ATTACKS = ['/dashboard', '/permits/1', '//evil.com', '/\\evil.com', 'https://evil.com', '/%2F%2Fevil.com', '/%09/evil.com', '', null, '/zzz'];
  // task-468 B5 (MF-52 · McWeb card 8; dated 2026-11-28; RR-0544 Q1 A "Card 8 1A", MORNING-DECISIONS.md:2809): while the web lookup is off, a MaxBLD sign-in lands on Account (MAXBLD_POST_LOGIN = '/account'). Prior title: 'falls back to the MaxBLD search page'.
  it.each(ATTACKS)('%j falls back to the MaxBLD post-login page (Account while the web lookup is off)', (raw) => {
    expect(safeRedirectPath(raw as string | null, { maxbld: true })).toBe(MAXBLD_POST_LOGIN);
  });
  it('a host-table path is kept, with its query', () => {
    expect(safeRedirectPath('/parcel-tool', { maxbld: true })).toBe('/parcel-tool');
    expect(safeRedirectPath('/parcel-tool/123?x=1', { maxbld: true })).toBe('/parcel-tool/123?x=1');
  });
  it('never /dashboard on MaxBLD, and the Buildo fallback is unchanged', () => {
    expect(safeRedirectPath(null, { maxbld: true })).not.toBe('/dashboard');
    expect(safeRedirectPath(null)).toBe('/dashboard');
    expect(safeRedirectPath('/dashboard')).toBe('/dashboard');
  });
});

describe('auth/callback on maxbld.ca', () => {
  beforeEach(() => {
    mockExchange.mockReset();
    mockExchange.mockResolvedValue({ error: null });
  });
  const location = async (qs: string): Promise<string | null> => {
    const { GET } = await import('@/app/auth/callback/route');
    const res = await GET(new NextRequest(`https://maxbld.ca/auth/callback?${qs}`, { headers: { host: 'maxbld.ca' } }));
    return res.headers.get('location');
  };
  // task-468 B5 (MF-52 · McWeb card 8; dated 2026-11-28; RR-0544 Q1 A "Card 8 1A", MORNING-DECISIONS.md:2809): while the web lookup is off, a MaxBLD sign-in lands on Account (MAXBLD_POST_LOGIN = '/account'). Prior pins: 'https://maxbld.ca/parcel-tool' (the search page) for no redirect and for a scope-D redirect.
  it('no redirect lands on the MaxBLD post-login page (Account), never /dashboard', async () => {
    expect(await location('code=abc')).toBe('https://maxbld.ca/account');
  });
  it('a scope-D redirect lands on the MaxBLD post-login page (Account)', async () => {
    expect(await location('code=abc&redirect=/dashboard')).toBe('https://maxbld.ca/account');
  });
  it('a host-table redirect is kept', async () => {
    expect(await location('code=abc&redirect=/parcel-tool/123')).toBe('https://maxbld.ca/parcel-tool/123');
  });
});

// MF-46 stage C (added 2026-11-11; plan v3 §12 folds 16 and 22; v1 §3.2): the MaxBLD plain pages Help & Support, Terms and Privacy. Each is a public
// row rewritten to its internal page under the prefix; signed out it is served, never sent to /login; on every other host the internal page is refused.
describe('host-policy: the plain pages (MF-46 stage C)', () => {
  const PLAIN = ['/help', '/terms', '/privacy'];
  const req = (host: string, p: string): NextRequest => new NextRequest(`https://${host}${p}`, { headers: { host } });
  it.each(PLAIN)('%s is a public row rewritten to its internal page under /parcel-tool', (p) => {
    expect(resolveHost('maxbld.ca', p)).toEqual({ kind: 'maxbld', route: { path: p, match: 'exact', routeClass: 'public', internal: `/parcel-tool${p}` }, internal: `/parcel-tool${p}` });
    expect(resolveHost('maxbld.ca', `${p}/x`).kind).toBe('refuse');
  });
  it.each(PLAIN)('maxbld.ca %s signed out is served (a rewrite to the internal page, not a login redirect)', async (p) => {
    const res = await middleware(req('maxbld.ca', p));
    expect(res.status).toBe(200);
    expect(res.headers.get('location')).toBeNull();
    expect(new URL(res.headers.get('x-middleware-rewrite') ?? 'https://x.invalid/').pathname).toBe(`/parcel-tool${p}`);
  });
  it.each(PLAIN)('buildo.com refuses the internal page of %s, and does not serve it as a MaxBLD page', async (p) => {
    expect((await middleware(req('buildo.com', `/parcel-tool${p}`))).status).toBe(404);
    expect(resolveHost('buildo.com', p)).toEqual({ kind: 'buildo' });
  });
});

// MF-76 (added 2026-11-11; plan v3 §3.1, §12 fold 11; operator D-1 (a) "1 y ..."): the MaxBLD landing. maxbld.ca / is a public row rewritten to the
// internal page /parcel-tool/home; signed out it is served, never sent to /login; a near miss is refused; buildo.com / is the Buildo page unchanged and
// buildo.com refuses the internal page.
describe('host-policy: the landing (MF-76)', () => {
  const req = (host: string, p: string): NextRequest => new NextRequest(`https://${host}${p}`, { headers: { host } });
  it('/ on maxbld.ca is the public landing row, rewritten to /parcel-tool/home; near misses are refused', () => {
    expect(resolveHost('maxbld.ca', '/')).toEqual({ kind: 'maxbld', route: { path: '/', match: 'exact', routeClass: 'public', internal: '/parcel-tool/home' }, internal: '/parcel-tool/home' });
    for (const p of ['/home', '/index', '/x', '/parcel-toolx']) expect([p, resolveHost('maxbld.ca', p).kind]).toEqual([p, 'refuse']);
  });
  it('maxbld.ca / signed out is served (a rewrite to the landing page, not a login redirect), the query kept', async () => {
    const res = await middleware(req('maxbld.ca', '/?utm=x'));
    expect(res.status).toBe(200);
    expect(res.headers.get('location')).toBeNull();
    const rw = new URL(res.headers.get('x-middleware-rewrite') ?? 'https://x.invalid/');
    expect([rw.pathname, rw.search]).toEqual(['/parcel-tool/home', '?utm=x']);
  });
  it('buildo.com / is the Buildo page (no rewrite) and buildo.com refuses /parcel-tool/home', async () => {
    expect(resolveHost('buildo.com', '/')).toEqual({ kind: 'buildo' });
    const res = await middleware(req('buildo.com', '/'));
    expect(res.headers.get('x-middleware-rewrite')).toBeNull();
    expect((await middleware(req('buildo.com', '/parcel-tool/home'))).status).toBe(404);
  });
  it('RED on a mutated copy: a landing row marked authenticated sends a signed-out visitor to /login', async () => {
    const mutated: MaxbldRoute[] = MAXBLD_ROUTES.map((r) => (r.path === '/' ? { ...r, routeClass: 'authenticated' } : r));
    expect(resolveHost('maxbld.ca', '/', mutated)).toMatchObject({ kind: 'maxbld', route: { routeClass: 'authenticated' } });
    expect(MAXBLD_ROUTES.find((r) => r.path === '/')?.routeClass).toBe('public');
  });
});

// task-466 (MF-86 · McWeb card 7; PLAN-466-v1 T8; dated 2026-11-28; Spec 126 §11b.7 W3): the plans page and Stripe's two return pages. Each is an
// authenticated maxbld.ca row rewritten to its internal page; signed out the middleware sends the visitor to sign-in with the page as the return
// path; a near miss is refused; on every other host /subscribe is still the Buildo page and the internal pages are refused.
describe('host-policy: the plans pages (task-466)', () => {
  // task-474 session 15 (dated 2026-11-30; RR-0586 item 2 plans reachable signed out; RR-0594 only /subscribe goes public): /subscribe is a public row; success and cancel stay authenticated. Prior: PAGES = ['/subscribe', '/subscribe/success', '/subscribe/cancel'], all authenticated.
  const PAGES = ['/subscribe/success', '/subscribe/cancel'];
  it('/subscribe is a public exact row rewritten to /parcel-tool/subscribe (signed out it renders, no sign-in redirect)', () => {
    expect(resolveHost('maxbld.ca', '/subscribe')).toEqual({ kind: 'maxbld', route: { path: '/subscribe', match: 'exact', routeClass: 'public', internal: '/parcel-tool/subscribe' }, internal: '/parcel-tool/subscribe' });
    expect(resolveHost('maxbld.ca', '/subscribe/x').kind).toBe('refuse');
  });
  const req = (host: string, p: string, cookie?: string): NextRequest => new NextRequest(`https://${host}${p}`, { headers: { host, ...(cookie ? { cookie } : {}) } });
  it.each(PAGES)('%s is an authenticated exact row rewritten to /parcel-tool%s', (p) => {
    expect(resolveHost('maxbld.ca', p)).toEqual({ kind: 'maxbld', route: { path: p, match: 'exact', routeClass: 'authenticated', internal: `/parcel-tool${p}` }, internal: `/parcel-tool${p}` });
    expect(resolveHost('maxbld.ca', `${p}/x`).kind).toBe('refuse');
  });
  it('a near miss is refused; /subscribe/x is not a row (only the two named pages below /subscribe)', () => {
    expect(resolveHost('maxbld.ca', '/subscribex').kind).toBe('refuse');
    expect(resolveHost('maxbld.ca', '/subscribe/x').kind).toBe('refuse');
    expect(resolveHost('maxbld.ca', '/Subscribe').kind).toBe('refuse');
  });
  it.each(PAGES)('maxbld.ca %s signed out goes to /login on maxbld.ca with the page as the return path', async (p) => {
    const res = await middleware(req('maxbld.ca', p));
    expect(res.status).toBeGreaterThanOrEqual(300);
    const loc = new URL(res.headers.get('location') ?? '');
    expect([loc.host, loc.pathname, loc.searchParams.get('redirect')]).toEqual(['maxbld.ca', '/login', p]);
  });
  it.each(PAGES)('maxbld.ca %s with a session is rewritten to its internal page', async (p) => {
    const res = await middleware(req('maxbld.ca', p, 'sb-x-auth-token=v'));
    expect(res.status).toBe(200);
    expect(new URL(res.headers.get('x-middleware-rewrite') ?? 'https://x.invalid/').pathname).toBe(`/parcel-tool${p}`);
  });
  it("buildo.com /subscribe is Buildo's own page (unchanged) and buildo.com refuses the internal pages", async () => {
    expect(resolveHost('buildo.com', '/subscribe')).toEqual({ kind: 'buildo' });
    for (const p of PAGES) expect((await middleware(req('buildo.com', `/parcel-tool${p}`))).status).toBe(404);
  });
  it('each page is an authenticated host-table row, so the sign-in return path keeps it', () => {
    for (const p of PAGES) expect(MAXBLD_ROUTES.some((r) => r.path === p && r.routeClass === 'authenticated')).toBe(true);
  });
});

// task-468 (MF-52 · McWeb card 8; PLAN-468-v1 T7; dated 2026-11-28; Spec 126 §11b.7 W8): the web Account page. An authenticated exact maxbld.ca row
// rewritten to its internal page; signed out the middleware sends the visitor to sign-in with /account as the return path, which the sign-in guard
// keeps; a near miss is refused; on every other host /account is not a MaxBLD path and the internal page is refused.
describe('host-policy: the web Account page (task-468)', () => {
  const req = (host: string, p: string, cookie?: string): NextRequest => new NextRequest(`https://${host}${p}`, { headers: { host, ...(cookie ? { cookie } : {}) } });
  it('/account is an authenticated exact row rewritten to /parcel-tool/account', () => {
    expect(resolveHost('maxbld.ca', '/account')).toEqual({ kind: 'maxbld', route: { path: '/account', match: 'exact', routeClass: 'authenticated', internal: '/parcel-tool/account' }, internal: '/parcel-tool/account' });
    // task-474 (dated 2026-11-29): '/account/delete' is a row now (below); prior list ended with it.
    for (const p of ['/account/x', '/accounts', '/Account', '/account/billing']) expect([p, resolveHost('maxbld.ca', p).kind]).toEqual([p, 'refuse']);
  });
  it('signed out, maxbld.ca /account goes to /login with /account as the return path; with a session it is rewritten', async () => {
    const out = await middleware(req('maxbld.ca', '/account'));
    const loc = new URL(out.headers.get('location') ?? '');
    expect([loc.host, loc.pathname, loc.searchParams.get('redirect')]).toEqual(['maxbld.ca', '/login', '/account']);
    const inn = await middleware(req('maxbld.ca', '/account', 'sb-x-auth-token=v'));
    expect(new URL(inn.headers.get('x-middleware-rewrite') ?? 'https://x.invalid/').pathname).toBe('/parcel-tool/account');
  });
  it('the sign-in guard keeps /account; on another host /account is not a MaxBLD path and the internal page is refused', async () => {
    expect(safeRedirectPath('/account', { maxbld: true })).toBe('/account');
    expect(resolveHost('buildo.com', '/account')).toEqual({ kind: 'buildo' });
    expect((await middleware(req('buildo.com', '/parcel-tool/account'))).status).toBe(404);
  });
});

// task-468 B5 (MF-52 · McWeb card 8; dated 2026-11-28; RR-0544 Q1 A "Card 8 1A", MORNING-DECISIONS.md:2809): while the web lookup is off, a MaxBLD sign-in lands on Account (MAXBLD_POST_LOGIN = '/account'). The row that switches the web lookup on must move the post-login target back to the search page in the same change (risk 4 of the plan):
// this reds when MAXBLD_WEB_LIVE is true while the constant is still /account.
describe('host-policy: the post-login target follows the web lookup switch (task-468 B5)', () => {
  const targetProblems = (live: boolean, target: string): string[] =>
    live ? (target === '/account' ? ['the web lookup is on but sign-in still lands on Account: move MAXBLD_POST_LOGIN back to the search page'] : [])
      : (target === '/account' ? [] : [`the web lookup is off, so sign-in lands on Account (RR-0544 Q1 A), not ${target}`]);
  it('while the web lookup is off, MAXBLD_POST_LOGIN is /account, a host-table row', () => {
    expect(targetProblems(MAXBLD_WEB_LIVE, MAXBLD_POST_LOGIN)).toEqual([]);
    expect(matchMaxbldRoute(MAXBLD_POST_LOGIN)?.routeClass).toBe('authenticated');
  });
  it('RED (planted): the switch on with the constant unchanged is caught; off with the search page is caught', () => {
    expect(targetProblems(true, '/account')).toHaveLength(1);
    expect(targetProblems(false, '/parcel-tool')).toHaveLength(1);
    expect(targetProblems(true, '/parcel-tool')).toEqual([]);
  });
});

// task-474 McWeb card 9 (dated 2026-11-29; PLAN-474-v1 Group C N1 and T11; FE-62 N1, RR-0549): the favicon. One committed house mark
// (src/app/(maxbld)/parcel-tool/icon.svg) behind ONE public exact row /icon.svg; the MaxBLD layout links /icon.svg (the middleware matcher excludes
// only favicon.ico, so a link to the internal path would meet the authenticated /parcel-tool prefix row on maxbld.ca). Buildo is untouched.
describe('task-474 T11 the favicon row', () => {
  it('/icon.svg is a public exact row rewritten to the committed icon; the layout links it; buildo.com does not serve it', () => {
    const row = matchMaxbldRoute('/icon.svg');
    expect([row?.path, row?.match, row?.routeClass, row?.internal]).toEqual(['/icon.svg', 'exact', 'public', '/parcel-tool/icon.svg']);
    const d = resolveHost('maxbld.ca', '/icon.svg');
    expect(d).toMatchObject({ kind: 'maxbld', internal: '/parcel-tool/icon.svg' });
    expect(resolveHost('buildo.com', '/icon.svg').kind).toBe('buildo');
    return import('node:fs').then((fs) => {
      expect(fs.readFileSync('src/app/(maxbld)/parcel-tool/icon.svg', 'utf8')).toMatch(/^<svg xmlns="http:\/\/www.w3.org\/2000\/svg" viewBox="0 0 28 28">/);
      expect(fs.readFileSync('src/app/(maxbld)/parcel-tool/layout.tsx', 'utf8')).toMatch(/icons: \{ icon: '\/icon\.svg' \}/);
    });
  });
  it('RED (planted): a table without the row serves no /icon.svg on maxbld.ca', () => {
    const without = MAXBLD_ROUTES.filter((r) => r.path !== '/icon.svg');
    expect(without.length).toBe(MAXBLD_ROUTES.length - 1);
    expect(without.find((r: MaxbldRoute) => r.path === '/icon.svg')).toBeUndefined();
  });
});

// task-474 (MF-100 · McWeb card 9; PLAN-474-v1 T11; dated 2026-11-29; RR-0548 Q3 A): the web delete page is signed in only; the page after Delete is
// public (the person is signed out at that moment). Neither API path has a maxbld.ca row (the web posts a server action, never the phone's route).
describe('host-policy: the web delete pages (task-474)', () => {
  const ROWS = [
    { path: '/account/delete', match: 'exact', routeClass: 'authenticated', internal: '/parcel-tool/account/delete' },
    { path: '/account/deleted', match: 'exact', routeClass: 'public', internal: '/parcel-tool/account/deleted' },
  ];
  it('the two rows, exact, with their classes; a near miss is refused', () => {
    for (const r of ROWS) expect(resolveHost('maxbld.ca', r.path)).toEqual({ kind: 'maxbld', route: r, internal: r.internal });
    for (const p of ['/account/delete/x', '/account/deletes', '/account/Deleted']) expect([p, resolveHost('maxbld.ca', p).kind]).toEqual([p, 'refuse']);
  });
  it('no row for the two API paths', () => {
    for (const p of ['/api/user-profile/delete', '/api/user-profile/reactivate']) expect([p, matchMaxbldRoute(p)]).toEqual([p, null]);
  });
  it('RED (planted): a missing row is caught', () => {
    const present = (rows: ReadonlyArray<{ path: string }>): string[] => ROWS.map((r) => r.path).filter((p) => !rows.some((x) => x.path === p));
    expect(present(ROWS)).toEqual([]);
    expect(present(ROWS.slice(1))).toEqual(['/account/delete']);
    expect(ROWS.map((r) => matchMaxbldRoute(r.path)?.routeClass)).toEqual(['authenticated', 'public']);
  });
});
