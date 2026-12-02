'use server';

// SPEC LINK: docs/specs/00-architecture/13_authentication.md §3.3 (Server Actions are the only email/password path), §4;
//            docs/specs/02-web-admin/126_maxbld_surface_standard.md 11b.3 (`web_login`: the shared screen, MaxBLD strings from content),
//            11b.7 W2 (sign up, reset, same account as the app); plan ~/Buildo-scratch/mcfrontend/MF-46/plan.v1.md §3.2 and folds 5-7.
//
// MF-46 · the MaxBLD sign-up, reset, set-new-password and terms actions beside the shared sign-in (signInAction in actions.ts is reused
// as is). Rules carried from the plan folds:
//   - every email link is built from MAXBLD_ORIGIN, never from the Host header (fold 6);
//   - sign-up and reset return ONE outcome for every address (no account enumeration; fold 5), except a password GoTrue refuses as weak;
//   - set-new-password accepts only a session from the recovery link (`amr` method `recovery`; secure_password_change = false, fold 6);
//   - the terms write is server-stamped and writes only while empty, never `onboarding_complete` (D-2 b; fold 7);
//   - no `account_type` is written for MaxBLD (Spec 116 N4: left out, not faked; fold 5).
// Errors are logged with a stage only (never the email); the page shows a content string chosen by the returned code.
// task-468 (MF-52 · McWeb card 8; dated 2026-11-28): maxbldSignOutAction is the web Account page's Log out (the form button act sign_out, FE-60).
// It ends THIS browser's session only (scope local: the library default is global, which would also sign the phone out, and Spec 126 A1 says
// "an unexpected sign-out is a bug"), clears the page cache, then redirects to /login, last and outside any try/catch. A sign-out that fails
// and leaves a session goes back to /account?error=SIGN_OUT (the page's one neutral line); a re-read that cannot see the session never claims
// a sign-out. A form post, never a GET address (a link, an image or a prefetch cannot sign anyone out).
// task-474 (MF-100 · McWeb card 9, PLAN-474-v1 Group D, D2; dated 2026-11-29): maxbldDeleteAccountAction and maxbldKeepAccountAction are the
// web Account page's Delete and Keep (the acts delete_account and keep_account). Each takes no argument: the uid comes only from the server
// client's getUser() (revocation-checked, Spec 13 section 3.2) with the isUuid guard, so no session or the dev sentinel does nothing and goes to
// /login. Delete calls the one home (src/lib/auth/account-deletion.ts), then signs out THIS browser (the person's own press, as on the phone;
// Spec 96 section 10 forbids only a forced sign-out), then lands on the public /account/deleted. Keep calls the same lib with the uid alone and
// lands on /account (past the window the lib changes nothing). A failure returns a closed code: DELETE_FAILED to /account/delete, KEEP_FAILED
// to /account; logged with { uid, stage } only. Each redirect is last and outside any try/catch.
// task-476 (MF-105 · sign-in email states; PLAN-476-v1 commit 1, folds 9, 11 and 12, READ FIRST item 3; RR-0661; dated 2026-12-01): the sign-up
// confirm link now opens Email confirmed (CONFIRM_LINK_TARGET, src/lib/auth/maxbld-recovery.ts), and maxbldResendAction sends the Confirm signup
// mail again to the typed address with the same link (the local-stack probe, PROBE-RESULTS.md and RR-0664: resend() with the PKCE client yields
// ?code= at the callback and kills the earlier link). Every GoTrue answer for an address reads "sent" (no enumeration; a rate limit is logged
// with its code and status, never the address); a transport failure, a 5xx or a throw reads "error" (no hold, no spam line on the page).
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import type { SupabaseClient } from '@supabase/supabase-js';
import { createClient } from '@/lib/supabase/server';
import { logError } from '@/lib/logger';
import { pool } from '@/lib/db/client';
import { MAXBLD_ORIGIN } from '@/lib/auth/host-policy';
import { acceptTerms } from '@/lib/auth/maxbld-terms';
import { safeRedirectPath } from '@/lib/auth/safe-redirect';
import { CONFIRM_LINK_TARGET, RESET_LINK_TARGET, fromRecovery } from '@/lib/auth/maxbld-recovery';
import { keepAccount, requestAccountDeletion } from '@/lib/auth/account-deletion';
import { isUuid } from '@/lib/entitlements';

const TAG = '[auth/maxbld-actions]';
const SIGNED_OUT_PATH = '/login';
const SIGN_OUT_FAILED_PATH = '/account?error=SIGN_OUT';
const DELETE_TAG = '[maxbld/delete-account]';
const KEEP_TAG = '[maxbld/keep-account]';
const DELETED_PATH = '/account/deleted';
const DELETE_FAILED_PATH = '/account/delete?error=DELETE_FAILED';
const ACCOUNT_PATH = '/account';
const KEEP_FAILED_PATH = '/account?error=KEEP_FAILED';

export type MaxbldCode = 'sent' | 'short' | 'expired' | 'required' | 'generic' | 'done' | 'error';
export interface MaxbldActionResult {
  code: MaxbldCode;
  /** On `done`: the same-origin MaxBLD path the page moves to (router.push after the action). */
  next?: string;
}

const isWeak = (e: { code?: string | undefined; message?: string | undefined } | null): boolean =>
  e !== null && (e.code === 'weak_password' || (/password/i.test(e.message ?? '') && /(short|least|weak)/i.test(e.message ?? '')));

/** Where an email link lands: the shared callback exchanges the code, then the MaxBLD guard keeps only a host-table path. */
const linkTo = (path: string): string => `${MAXBLD_ORIGIN}/auth/callback?redirect=${encodeURIComponent(path)}`;

export async function maxbldSignUpAction(email: string, password: string, displayName: string): Promise<MaxbldActionResult> {
  try {
    const supabase = await createClient();
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { emailRedirectTo: linkTo(CONFIRM_LINK_TARGET), data: { display_name: displayName } },
    });
    if (isWeak(error)) return { code: 'short' };
    if (error) logError(TAG, error, { stage: 'sign-up' });
    return { code: 'sent' };
  } catch (err) {
    logError(TAG, err, { stage: 'sign-up' });
    return { code: 'sent' };
  }
}

export async function maxbldResetAction(email: string): Promise<MaxbldActionResult> {
  try {
    const supabase = await createClient();
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: linkTo(RESET_LINK_TARGET) });
    if (error) logError(TAG, error, { stage: 'reset' });
  } catch (err) {
    logError(TAG, err, { stage: 'reset' });
  }
  return { code: 'sent' };
}

/** A GoTrue answer about the address (any 4xx, the 429 rate limit among them), as against a transport failure (status 0 or none) or a 5xx. */
const answeredForAddress = (e: { status?: number | undefined }): boolean => typeof e.status === 'number' && e.status >= 400 && e.status < 500;

export async function maxbldResendAction(email: string): Promise<MaxbldActionResult> {
  try {
    const supabase = await createClient();
    const { error } = await supabase.auth.resend({ type: 'signup', email, options: { emailRedirectTo: linkTo(CONFIRM_LINK_TARGET) } });
    if (!error) return { code: 'sent' };
    const e = error as { code?: string | undefined; status?: number | undefined };
    if (answeredForAddress(e)) {
      logError(TAG, error, { stage: 'resend', code: e.code, status: e.status });
      return { code: 'sent' };
    }
    logError(TAG, error, { stage: 'resend' });
    return { code: 'error' };
  } catch (err) {
    logError(TAG, err, { stage: 'resend' });
    return { code: 'error' };
  }
}

export async function maxbldSetPasswordAction(password: string): Promise<MaxbldActionResult> {
  try {
    const supabase = await createClient();
    const { data, error: claimsError } = await supabase.auth.getClaims();
    if (claimsError || !data || !fromRecovery(data.claims as Record<string, unknown>)) return { code: 'expired' };
    const { error } = await supabase.auth.updateUser({ password });
    if (isWeak(error)) return { code: 'short' };
    if (error) {
      logError(TAG, error, { stage: 'set-password' });
      return { code: 'generic' };
    }
    return { code: 'done', next: '/parcel-tool' };
  } catch (err) {
    logError(TAG, err, { stage: 'set-password' });
    return { code: 'generic' };
  }
}

export async function maxbldAcceptTermsAction(agreed: boolean, redirect: string | null): Promise<MaxbldActionResult> {
  if (agreed !== true) return { code: 'required' };
  try {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.getClaims();
    const uid = !error && data && typeof data.claims.sub === 'string' ? data.claims.sub : null;
    if (!uid) return { code: 'expired' };
    await acceptTerms(pool, uid);
    return { code: 'done', next: safeRedirectPath(redirect, { maxbld: true }) };
  } catch (err) {
    logError(TAG, err, { stage: 'terms' });
    return { code: 'generic' };
  }
}

/** True unless the re-read shows no session; a re-read that throws counts as still signed in (never a sign-out it cannot see). */
async function sessionRemains(supabase: SupabaseClient): Promise<boolean> {
  try {
    const { data, error } = await supabase.auth.getClaims();
    return !error && data !== null && typeof data.claims.sub === 'string';
  } catch (err) {
    logError(TAG, err, { stage: 'sign-out-reread' });
    return true;
  }
}

/** Ends this browser's session only and returns where the visitor goes next. */
async function signOutHere(): Promise<string> {
  let supabase: SupabaseClient;
  try {
    supabase = await createClient();
  } catch (err) {
    logError(TAG, err, { stage: 'sign-out' });
    return SIGN_OUT_FAILED_PATH;
  }
  try {
    const { error } = await supabase.auth.signOut({ scope: 'local' });
    if (!error) return SIGNED_OUT_PATH;
    logError(TAG, error, { stage: 'sign-out' });
  } catch (err) {
    logError(TAG, err, { stage: 'sign-out' });
  }
  return (await sessionRemains(supabase)) ? SIGN_OUT_FAILED_PATH : SIGNED_OUT_PATH;
}

export async function maxbldSignOutAction(): Promise<void> {
  const next = await signOutHere();
  revalidatePath('/', 'layout');
  redirect(next);
}

/** The signed-in person's id, revocation-checked (getUser); null without a session, on an auth error, or for an id that is not a uuid. */
async function verifiedUid(tag: string): Promise<string | null> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.getUser();
    const id = !error && data.user ? data.user.id : null;
    return id !== null && isUuid(id) ? id : null;
  } catch (err) {
    logError(tag, err, { stage: 'session' });
    return null;
  }
}

/** Schedules the account for deletion, then signs this browser out; returns where the visitor goes next. */
async function deleteHere(): Promise<string> {
  const uid = await verifiedUid(DELETE_TAG);
  if (uid === null) return SIGNED_OUT_PATH;
  try {
    const outcome = await requestAccountDeletion(uid);
    if (outcome === 'no_profile') {
      logError(DELETE_TAG, new Error('no profile row'), { uid, stage: 'delete' });
      return DELETE_FAILED_PATH;
    }
  } catch (err) {
    logError(DELETE_TAG, err, { uid, stage: 'delete' });
    return DELETE_FAILED_PATH;
  }
  return (await signOutHere()) === SIGNED_OUT_PATH ? DELETED_PATH : SIGN_OUT_FAILED_PATH;
}

/** Keeps the account inside the window; returns where the visitor goes next. */
async function keepHere(): Promise<string> {
  const uid = await verifiedUid(KEEP_TAG);
  if (uid === null) return SIGNED_OUT_PATH;
  try {
    const outcome = await keepAccount(uid);
    if (outcome.kind !== 'not_found') return ACCOUNT_PATH;
    logError(KEEP_TAG, new Error('no profile row'), { uid, stage: 'keep' });
  } catch (err) {
    logError(KEEP_TAG, err, { uid, stage: 'keep' });
  }
  return KEEP_FAILED_PATH;
}

export async function maxbldDeleteAccountAction(): Promise<void> {
  const next = await deleteHere();
  revalidatePath('/', 'layout');
  redirect(next);
}

export async function maxbldKeepAccountAction(): Promise<void> {
  const next = await keepHere();
  revalidatePath('/', 'layout');
  redirect(next);
}
