// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md 11b.1 (the host allow-list is named per-feature code), 11b.7 W1-W9,
//            dated note 2026-11-11 item 8 (maxbld.ca apex only); docs/specs/02-web-admin/128_surface_standard_policy.md R-03 (scope D fenced);
//            docs/specs/00-architecture/13_authentication.md §3.5 (middleware is presence-only: this is a path rule, not auth).
//
// MF-46 · the maxbld.ca host table (plan v1 §3.1 with folds 1-3; plan v3). One app serves two hosts. On maxbld.ca only the rows below are
// served; every other path, scope D included, is refused with a 404 (never a redirect). On every other host (buildo.com, previews,
// localhost) the app behaves exactly as before, except that the MaxBLD internal prefix is refused there. Pure data and pure functions:
// no I/O, no environment read. `x-forwarded-host` is never read; only the Host header decides.

export type MaxbldRouteClass = 'public' | 'authenticated';

export interface MaxbldRoute {
  /** The path a visitor uses on maxbld.ca. */
  readonly path: string;
  /** `exact` = the path only; `prefix` = the path and any path below it, by whole segment. */
  readonly match: 'exact' | 'prefix';
  /** Never weaker than classifyRoute gives the internal path (pinned by src/tests/host-policy.logic.test.ts). */
  readonly routeClass: MaxbldRouteClass;
  /** The internal path served; absent = the same path. */
  readonly internal?: string;
}

/** The one MaxBLD host (apex only; www is redirected to the apex by the domain setting at launch, DECISIONS-v2 N-1). */
export const MAXBLD_HOST = 'maxbld.ca';

/** The one MaxBLD origin: the sign-up and reset email links are built from it, never from the Host header (plan v1 fold 6). */
export const MAXBLD_ORIGIN = `https://${MAXBLD_HOST}`;

/** The internal page a refused maxbld.ca page path is rewritten to (it calls notFound(): a 404 with the MaxBLD text). */
export const MAXBLD_REFUSED_PAGE = '/parcel-tool/refused';

/** The one internal prefix of the MaxBLD web pages (MF-44 note: `parcel-tool`, the app's route name). Refused on every other host. */
export const MAXBLD_INTERNAL_PREFIX = '/parcel-tool';

/**
 * Every path served on maxbld.ca. A new MaxBLD page or route adds its row here, with its row in the host table test.
 * The internal pages under `src/app/(maxbld)/parcel-tool/` carry the MaxBLD variant of a shared screen; the visitor never sees the prefix.
 */
export const MAXBLD_ROUTES: readonly MaxbldRoute[] = [
  // W4-W6 search and report (MF-44): the web paths are the app's route name.
  { path: '/parcel-tool', match: 'prefix', routeClass: 'authenticated' },
  // W2 sign in, sign up, reset, set a new password (MF-46): the shared sign-in screen, MaxBLD variant.
  { path: '/login', match: 'exact', routeClass: 'public', internal: '/parcel-tool/login' },
  { path: '/signup', match: 'exact', routeClass: 'public', internal: '/parcel-tool/signup' },
  { path: '/reset-password', match: 'exact', routeClass: 'public', internal: '/parcel-tool/reset-password' },
  { path: '/set-password', match: 'exact', routeClass: 'authenticated', internal: '/parcel-tool/set-password' },
  // The terms record once after the first MaxBLD sign-in (D-2 b).
  { path: '/terms-accept', match: 'exact', routeClass: 'authenticated', internal: '/parcel-tool/terms-accept' },
  // W1 the landing (MF-76, dated 2026-11-11; plan v3 §3.1, §12 fold 11): maxbld.ca / is the landing page, public, rewritten to its internal page.
  { path: '/', match: 'exact', routeClass: 'public', internal: '/parcel-tool/home' },
  { path: '/help', match: 'exact', routeClass: 'public', internal: '/parcel-tool/help' },
  { path: '/terms', match: 'exact', routeClass: 'public', internal: '/parcel-tool/terms' },
  { path: '/privacy', match: 'exact', routeClass: 'public', internal: '/parcel-tool/privacy' },
  // task-474 (MF-100, FE-62 N1; dated 2026-11-29): the favicon, the house mark (src/app/(maxbld)/parcel-tool/icon.svg), public; the MaxBLD layout links /icon.svg.
  { path: '/icon.svg', match: 'exact', routeClass: 'public', internal: '/parcel-tool/icon.svg' },
  // W3 the plans page and Stripe's return pages (task-466, MF-86; dated 2026-11-28; Spec 126 §11b.7 W3): signed in only, rewritten to their pages.
  // task-474 session 15 (dated 2026-11-30; RR-0586 item 2, RR-0594): the plans page is public (its signed-out state, web_plans static); success and cancel stay signed in only. Prior class: authenticated.
  { path: '/subscribe', match: 'exact', routeClass: 'public', internal: '/parcel-tool/subscribe' },
  { path: '/subscribe/success', match: 'exact', routeClass: 'authenticated', internal: '/parcel-tool/subscribe/success' },
  { path: '/subscribe/cancel', match: 'exact', routeClass: 'authenticated', internal: '/parcel-tool/subscribe/cancel' },
  // W8 the web Account page (task-468, MF-52; dated 2026-11-28; Spec 126 §11b.7 W8): signed in only, rewritten to its page under (static).
  { path: '/account', match: 'exact', routeClass: 'authenticated', internal: '/parcel-tool/account' },
  // task-474 (MF-100; dated 2026-11-29; RR-0546, RR-0548 Q3 A): the web delete page, signed in only; the page after Delete, public (the person is
  // signed out at that moment and it reads no session and no row).
  { path: '/account/delete', match: 'exact', routeClass: 'authenticated', internal: '/parcel-tool/account/delete' },
  { path: '/account/deleted', match: 'exact', routeClass: 'public', internal: '/parcel-tool/account/deleted' },
  // The shared OAuth and email-link code exchange (public: it is how a visitor becomes signed in).
  { path: '/auth/callback', match: 'exact', routeClass: 'public' },
  // The routes the MaxBLD pages call.
  { path: '/api/parcels/lookup', match: 'exact', routeClass: 'authenticated' },
  { path: '/api/parcels/entitlement', match: 'exact', routeClass: 'authenticated' },
];

export type HostDecision =
  | { kind: 'buildo' }
  | { kind: 'refuse' }
  | { kind: 'maxbld'; route: MaxbldRoute; internal: string };

/** The Host header as a bare lower-case host name: port and one trailing dot removed; IPv6 safe. Null or unparsable = ''. */
export function normalizeHost(host: string | null | undefined): string {
  if (!host) return '';
  let name: string;
  try {
    name = new URL(`http://${host}`).hostname;
  } catch {
    return '';
  }
  name = name.toLowerCase();
  return name.endsWith('.') ? name.slice(0, -1) : name;
}

const underPrefix = (pathname: string, prefix: string): boolean => pathname === prefix || pathname.startsWith(`${prefix}/`);

/**
 * The path as a router could read it, for the refusal of the internal prefix on other hosts only (OUTPUT security F5): decoded once and lower
 * case. A path that does not decode is refused when its raw form is under the prefix and otherwise kept as is. The maxbld.ca rows still match
 * exactly (fail closed there: an odd spelling is simply not served).
 */
function foldPath(pathname: string): string {
  try {
    return decodeURIComponent(pathname).toLowerCase();
  } catch {
    return pathname.toLowerCase();
  }
}

/** The row serving `pathname`, or null. One trailing slash on a non-root path is ignored; case is not folded (fail closed). */
export function matchMaxbldRoute(pathname: string, routes: readonly MaxbldRoute[] = MAXBLD_ROUTES): MaxbldRoute | null {
  const p = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  for (const r of routes) {
    if (r.match === 'exact' ? p === r.path : underPrefix(p, r.path)) return r;
  }
  return null;
}

/**
 * The fence decision for one request. `routes` is a parameter so the mutated-copy test can pass a table literal.
 * - maxbld.ca: a row → serve it (rewritten to its internal path when it has one); no row → refuse.
 * - any other host: the internal prefix → refuse; anything else → the Buildo app, unchanged.
 */
export function resolveHost(
  host: string | null | undefined,
  pathname: string,
  routes: readonly MaxbldRoute[] = MAXBLD_ROUTES,
): HostDecision {
  if (normalizeHost(host) === MAXBLD_HOST) {
    const route = matchMaxbldRoute(pathname, routes);
    if (!route) return { kind: 'refuse' };
    return { kind: 'maxbld', route, internal: route.internal ?? pathname };
  }
  return underPrefix(foldPath(pathname), MAXBLD_INTERNAL_PREFIX) ? { kind: 'refuse' } : { kind: 'buildo' };
}

/** The MaxBLD branch of the post-login target: a path on the host table, else the MaxBLD search page; never `/dashboard`.
 * task-468 (MF-52 · McWeb card 8; dated 2026-11-28; RR-0544 Q1 A "Card 8 1A", MORNING-DECISIONS.md:2809): while the web lookup is off
 * (MAXBLD_WEB_LIVE false, src/lib/surfaces/maxbld-web.ts) the fallback is the web Account page, so a signed-in person lands where they can see their
 * plan and sign out; the row that switches the web lookup on moves it back to '/parcel-tool' in the same change (src/tests/host-policy.logic.test.ts
 * reds otherwise). Prior value: '/parcel-tool'. */
export const MAXBLD_POST_LOGIN = '/account';
