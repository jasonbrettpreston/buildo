// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md §11b.7 W8 (dated note 2026-11-28, MF-52: the web Account page at /account),
//            docs/specs/02-web-admin/128_surface_standard_policy.md §4 (dated notes 2026-11-11 and 2026-11-28: a STATIC page reads declared stored
//            values on the server; the act key, FE-60), docs/specs/02-web-admin/33_web_admin_engineering_protocol.md §8 (a server page gates itself
//            first), docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-05 (the server formats every value), FE-37, FE-54.
//
// task-468 (MF-52 · McWeb card 8; PLAN-468-v1 sections 3 and 4 B4; RR-0544 Q1 A, Q2 A, Q3 B, MORNING-DECISIONS.md:2809; RR-0547, :2830). The server
// half of the web Account page (web_account). The page and its strings are committed files (static-page.json, web_account.content.json); the
// values are the DECLARED reads below, each a server-formatted string (FE-05), never a typed number or word:
//   email          the sign-in email from the verified session claims (one getClaims call here); null, empty, not a string or dev mode leaves
//                  the Profile row and heading out. Shown to its owner only and never passed to a logger.
//   plan_name      the plans page's own word for the closed plan key of the row (web_plans plans.<key>.name; readPlanKey, one home);
//   count_line,    the phone Account templates (mobile_parcel_account.content.json account.plan.used and account.plan.resets) filled from
//   reset_line     readParcelToolUsage, so the web and the phone say the same thing in the same words (one home for the wording);
//   deleted_line   the phone template opening.deleted.text filled with account_deleted_at + 30 days (the typed window of the entitlement route).
// The state comes from the STORED rows first: a deleted profile or a pending-deletion status is always `unauthorized`; ?error= is used only when
// it is one of the six portal codes or SIGN_OUT (never echoed, never a redirect target). The three billing acts are left out unless the profile
// holds a Stripe customer, the account is not deleted and the plan is not admin_managed. A usage or profile read that throws, or an unknown status,
// is `degraded`; never a 500.
// task-474 (MF-100 · McWeb card 9, PLAN-474-v1 Group D, D3; RR-0546, RR-0548 Q3 A; dated 2026-11-29): the pending-deletion state draws "Keep your
// account?" and Keep whenever days remain or the stored date is missing (the server's window check decides: windowExpired of the one home), else the
// date line and Log out only, titled Account; KEEP_FAILED draws the keep-failed sentence above Keep. The web delete page (web_account_delete):
// readAccountDelete serves the confirm (static) or, for the closed DELETE_FAILED, its error state, and sends a pending-deletion person to /account.
import type { StaticPage, StaticValues } from '@/components/surfaces/web/StaticBinding';
import { termsAccepted } from '@/lib/auth/maxbld-terms';
import { sessionUid } from '@/lib/auth/require-parcel-tool-page';
import { isDevMode } from '@/lib/auth/route-guard';
import { isUuid, readParcelToolUsage, type Queryable } from '@/lib/entitlements';
import { logError } from '@/lib/logger';
import { formatDateDmyFixed } from '@/lib/parcels/lot-size-entry';
import { countTrackedLots } from '@/lib/parcels/tracked';
import type { PortalErrorCode } from '@/lib/stripe/parcel-checkout';
import { createClient } from '@/lib/supabase/server';
import { keepValued, STATIC_CONTENT, staticPage } from '@/lib/surfaces/maxbld-static';
import { PLANS, readPlanKey, type ServedPage } from '@/lib/surfaces/maxbld-subscribe';
import phoneAccount from '../../../scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_account.content.json';
import phoneOpening from '../../../scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_opening.content.json';
import { DELETION_WINDOW_DAYS, daysElapsedSince, windowExpired } from '@/lib/auth/account-deletion'; // task-474 (MF-100, D1): the one window constant (prior: typed here)

const TAG = '[maxbld-account]';
export const ACCOUNT = 'web_account';
/** task-474: the web delete page and the public page after Delete. */
export const ACCOUNT_DELETE = 'web_account_delete';
/** Where a signed-out visitor is sent, with this page as the return path (a host-table row, so safe-redirect keeps it). */
export const LOGIN_TO_ACCOUNT = '/login?redirect=/account';
/** Where a person with no recorded terms is sent first (MF-46 D-2 b), then back here. */
export const TERMS_TO_ACCOUNT = '/terms-accept?redirect=/account';
/** The declared server reads of the page (T6 checks this list equals the page table's `value` names). */
/** task-523 (the Account commit, C4; RR-0914, RR-0918; account.html:268-272): the counts are the rows period_end, reports_used and tracked_count (prior:
 *  the sentences count_line and reset_line). */
export const ACCOUNT_READS = ['email', 'plan_name', 'period_end', 'reports_used', 'tracked_count', 'deleted_line'] as const;

export type AccountState = 'hit' | 'partial' | 'miss' | 'empty' | 'degraded' | 'unauthorized' | 'error';
export type AccountCode = PortalErrorCode | 'SIGN_OUT' | 'KEEP_FAILED';

/** The closed code -> state table (total over the portal codes and SIGN_OUT by its type). Every failed action is the one neutral line. */
export const ACCOUNT_CODE_STATE: Readonly<Record<AccountCode, AccountState | 'login'>> = {
  NOT_SIGNED_IN: 'login',
  ACCOUNT_PENDING_DELETION: 'unauthorized',
  NO_CUSTOMER: 'error',
  STRIPE_NOT_CONFIGURED: 'error',
  PORTAL_NOT_CONFIGURED: 'error',
  UNEXPECTED: 'error',
  SIGN_OUT: 'error',
  KEEP_FAILED: 'error', // task-474: drawn as its own sentence in the pending-deletion state (the stored rows decide that state first)
};

/** The ?error= value as one of the closed codes, else undefined (exact match only; nothing else is read or echoed). */
export function accountCode(raw: unknown): AccountCode | undefined {
  const v = Array.isArray(raw) ? undefined : raw;
  return typeof v === 'string' && Object.hasOwn(ACCOUNT_CODE_STATE, v) ? (v as AccountCode) : undefined;
}

const HOLDER = new Set(['trial', 'active', 'admin_managed']);
const BILLING_ACTS = new Set(['manage_plan', 'payment_methods', 'invoices']);
const DAY_MS = 86_400_000;
const PHONE: Record<string, string> = { ...phoneAccount, ...phoneOpening };

/** A phone template with its named slots filled ({used}, {limit}, {date}); a template the phone file lacks throws (a committed file is wrong). */
const fillPhone = (key: string, slots: Record<string, string>): string => {
  const t = PHONE[key];
  if (t === undefined) throw new Error(`maxbld-account: no phone template ${key}`);
  return Object.entries(slots).reduce((s, [k, v]) => s.replace(`{${k}}`, () => v), t);
};
const fmt = (n: number): string => n.toLocaleString('en-CA');

/** The page state from the stored rows first, then the closed code; `login` only for the closed NOT_SIGNED_IN code. */
export function accountStateOf(status: string | null, deleted: boolean, counted: boolean, code: AccountCode | undefined): AccountState | 'login' {
  if (deleted || status === 'cancelled_pending_deletion') return 'unauthorized';
  if (code !== undefined) return ACCOUNT_CODE_STATE[code];
  if (status === null) return 'empty';
  if (status === 'past_due') return 'partial';
  if (HOLDER.has(status)) return counted ? 'hit' : 'miss';
  return status === 'expired' ? 'miss' : 'degraded'; // an unknown status: never a plan line
}

/** The sign-in email from the verified session claims, or null (dev mode, no session, no email, a blank value or a throw: logged without it). */
export async function readSessionEmail(): Promise<string | null> {
  if (isDevMode()) return null;
  try {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.getClaims();
    const email: unknown = !error && data ? (data.claims as Record<string, unknown>).email : undefined;
    return typeof email === 'string' && email.trim() !== '' ? email.trim() : null;
  } catch (err) {
    logError(TAG, err, { read: 'session_email' });
    return null;
  }
}

/** The gate after the session read: no uid -> sign-in; a real uid with no recorded terms -> the terms step; else null. A terms read that throws
 *  is thrown (fail closed: the plain pages' error boundary shows the error state; nothing is rendered unchecked). */
export async function accountRedirect(db: Queryable, uid: string | null): Promise<string | null> {
  if (uid === null) return LOGIN_TO_ACCOUNT;
  if (!isUuid(uid)) return null; // the dev sentinel: no terms row to read
  try {
    return (await termsAccepted(db, uid)) ? null : TERMS_TO_ACCOUNT;
  } catch (err) {
    logError(TAG, err, { read: 'terms', uid });
    throw err;
  }
}

/** The page gate, first in the mount: the session uid, then the terms; `{ redirect }` for a signed-out visitor or missing terms. */
export async function accountSession(db: Queryable): Promise<{ uid: string } | { redirect: string }> {
  const uid = await sessionUid();
  const to = await accountRedirect(db, uid);
  if (to !== null || uid === null) return { redirect: to ?? LOGIN_TO_ACCOUNT };
  return { uid };
}

type Profile = { customer: boolean; deletedAt: Date | null };

/** The profile row of the uid: a stored Stripe customer and the deletion time (no row: neither). Throws on a failed read (the caller degrades). */
async function readProfile(db: Queryable, uid: string): Promise<Profile> {
  const res = await db.query<{ stripe_customer_id: string | null; account_deleted_at: string | Date | null }>(
    `SELECT stripe_customer_id, account_deleted_at FROM user_profiles WHERE user_id = $1`,
    [uid],
  );
  const row = res.rows[0];
  return { customer: typeof row?.stripe_customer_id === 'string' && row.stripe_customer_id !== '', deletedAt: row?.account_deleted_at ? new Date(row.account_deleted_at) : null };
}

/** The page of one state with its values; parts naming an absent value are left out, then the billing acts and the Profile by their rules. */
const served = (state: AccountState, values: StaticValues, billing: boolean): ServedPage => {
  const { page, content } = staticPage(ACCOUNT, state);
  const kept = keepValued(page, values);
  const shaped: StaticPage = {
    ...kept,
    sections: kept.sections
      .filter((s) => s.id !== 'profile' || values.email !== undefined)
      .map((s) => ({ ...s, parts: s.parts.filter((p) => billing || p.act === undefined || !BILLING_ACTS.has(p.act)) }))
      .filter((s) => s.parts.length > 0),
  };
  return { surface: ACCOUNT, state, page: shaped, content, values };
};

/** The web Account page for one request; `{ redirect }` only for the closed NOT_SIGNED_IN code. Reads never throw out of here. */
export async function readAccount(db: Queryable, uid: string, email: string | null, rawError: unknown): Promise<ServedPage | { redirect: string }> {
  const code = accountCode(rawError);
  if (code === 'NOT_SIGNED_IN') return { redirect: LOGIN_TO_ACCOUNT };
  if (!isUuid(uid)) return served('empty', {}, false); // the dev sentinel: no read
  let usage: Awaited<ReturnType<typeof readParcelToolUsage>>;
  let profile: Profile;
  try {
    [usage, profile] = await Promise.all([readParcelToolUsage(db, uid), readProfile(db, uid)]);
  } catch (err) {
    logError(TAG, err, { read: 'account', uid });
    return served('degraded', {}, false);
  }
  const values: StaticValues = {};
  if (email !== null) values.email = email;
  // task-523 (C4): the rows read the phone row templates (prior: account.plan.used and account.plan.resets on count_line and reset_line).
  if (usage.resetsOnDisplay) values.period_end = fillPhone('account.plan.period_end_value', { date: usage.resetsOnDisplay });
  if (usage.reportsUsed !== null && usage.reportsLimit !== null) values.reports_used = fillPhone('account.plan.used_value', { used: fmt(usage.reportsUsed), limit: fmt(usage.reportsLimit) });
  const state = accountStateOf(usage.status, profile.deletedAt !== null, values.reports_used !== undefined, code);
  if (state === 'login') return { redirect: LOGIN_TO_ACCOUNT };
  if (state === 'unauthorized') {
    const at = profile.deletedAt;
    const v: StaticValues = at === null || Number.isNaN(at.getTime()) ? {} : { deleted_line: fillPhone('opening.deleted.text', { date: formatDateDmyFixed(new Date(at.getTime() + DELETION_WINDOW_DAYS * DAY_MS)) }) };
    // task-474: Keep while days remain or the date is unreadable (never hide a Keep the server would accept); past the window, Account and Log out.
    const open = at === null || Number.isNaN(at.getTime()) || !windowExpired(daysElapsedSince(at));
    const page = served(state, v, false);
    const drop = open ? new Set(['account.title', ...(code === 'KEEP_FAILED' ? [] : ['account.keep_failed'])]) : new Set(['opening.deleted.title', 'account.keep_failed', 'opening.deleted.keep']);
    return { ...page, page: { ...page.page, sections: page.page.sections.map((s) => ({ ...s, parts: s.parts.filter((p) => p.content === undefined || !drop.has(p.content)) })) } };
  }
  if (state === 'degraded') return served(state, {}, false);
  try {
    values.tracked_count = fmt(await countTrackedLots(db, uid));
  } catch (err) {
    logError(TAG, err, { read: 'tracked_count', uid }); // the row is left out; the page still answers
  }
  const planKey = await readPlanKey(db, uid);
  const name = planKey === null ? undefined : STATIC_CONTENT[PLANS]?.[`plans.${planKey}.name`];
  if (name !== undefined) values.plan_name = name;
  return served(state, values, profile.customer && usage.status !== 'admin_managed');
}

/** task-474: the web delete page for one request. A pending-deletion person goes to /account (its Keep); DELETE_FAILED is the error state; any
 *  other ?error= is the confirm. A failed profile read throws (the plain pages' error boundary shows web_maxbld_error). */
export async function readAccountDelete(db: Queryable, uid: string, rawError: unknown): Promise<ServedPage | { redirect: string }> {
  if (isUuid(uid) && (await readProfile(db, uid)).deletedAt !== null) return { redirect: '/account' };
  const state = rawError === 'DELETE_FAILED' ? 'error' : 'static';
  const { page, content } = staticPage(ACCOUNT_DELETE, state);
  return { surface: ACCOUNT_DELETE, state, page, content, values: {} };
}
