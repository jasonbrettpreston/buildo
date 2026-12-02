// SPEC LINK: docs/specs/00-architecture/13_authentication.md §3.3, §4
//            .cursor/phase1_plan.md Item 1
//
// OAuth code-exchange callback. `LoginForm.tsx`'s Google button kicks off
// `signInWithOAuth` via the BROWSER client (`src/lib/supabase/browser.ts`),
// which navigates to Google and writes no session cookie itself — Google
// redirects back here with a `?code=` param. This route exchanges it for a
// session using the SERVER client (`src/lib/supabase/server.ts`) — the same
// httpOnly-`cookieOptions` client `updateSession`/Server Actions use — so
// the resulting `Set-Cookie` is genuinely httpOnly (Item 1's whole point:
// the browser client never produces the session cookie for any flow).
//
// Added beyond `.cursor/phase1_plan.md`'s literal file list because the
// Google-OAuth redirect Item 1 mandates does not complete without a code-
// exchange endpoint to land on — flagged in the P1 close-out report as a
// necessary companion to the `browser.ts`/`LoginForm.tsx` OAuth wiring, not
// a scope-creep addition. Required `route-guard.ts` PUBLIC_PATHS entry for
// `/auth/callback` — see that file's comment for why.
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { logError } from '@/lib/logger';
import { safeRedirectPath } from '@/lib/auth/safe-redirect';
import { MAXBLD_HOST, normalizeHost } from '@/lib/auth/host-policy';
import { expiredLinkTarget } from '@/lib/auth/maxbld-recovery';

/**
 * task-476 (MF-105; PLAN-476-v1 fold 11; dated 2026-12-01): true when the request carries an OAuth error (a Google failure), which keeps the
 * login error page. The one GoTrue email-link error that does not count is error_code=otp_expired: the local-stack probe (task-476
 * PROBE-RESULTS.md, RR-0664) showed an expired or superseded confirm link reaches this route with error=access_denied&error_code=otp_expired.
 */
function oauthError(params: URLSearchParams): boolean {
  if (params.get('error_code') === 'otp_expired') return false;
  return params.has('error') || params.has('error_description') || params.has('error_code');
}

export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const code = searchParams.get('code');
  // Only allow a same-origin relative redirect target — never forward an
  // absolute/external URL from a query param (open-redirect guard). The one
  // shared guard, the same as the login page.
  // MF-46: on maxbld.ca the guard's MaxBLD branch keeps only a host-table path and falls back to the search page, never /dashboard.
  const maxbld = normalizeHost(request.headers.get('host')) === MAXBLD_HOST;
  const redirectTo = safeRedirectPath(searchParams.get('redirect'), { maxbld });

  if (code) {
    try {
      const supabase = await createClient();
      const { error } = await supabase.auth.exchangeCodeForSession(code);
      if (!error) {
        return NextResponse.redirect(`${origin}${redirectTo}`);
      }
      logError('[auth/callback]', error, { stage: 'exchangeCodeForSession' });
    } catch (err) {
      logError('[auth/callback]', err, { stage: 'exchangeCodeForSession' });
    }
  }

  // task-476: on maxbld.ca an email link that cannot sign in (no code, a failed exchange, or GoTrue's otp_expired) opens its drawn Link
  // expired page, only on an exact link target; everything else keeps the login error page (Buildo unchanged).
  if (maxbld && !oauthError(searchParams)) {
    const expired = expiredLinkTarget(redirectTo);
    if (expired !== null) return NextResponse.redirect(`${origin}${expired}`);
  }
  return NextResponse.redirect(`${origin}/login?error=oauth_callback_failed`);
}
