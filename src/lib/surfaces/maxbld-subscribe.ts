// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md §11b.7 W3 (/subscribe, /subscribe/success, /subscribe/cancel; dated note
//            2026-11-28, MF-86), docs/specs/02-web-admin/128_surface_standard_policy.md §4 (dated notes 2026-11-11 and 2026-11-28: a STATIC page reads
//            declared stored values on the server), docs/specs/02-web-admin/20_stripe_web_checkout.md §2 (dated note 2026-11-28: the plan amounts),
//            docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-05 (the server formats every value), FE-37, FE-54 (a visible state for
//            every failure), FE-59.
//
// task-466 (MF-86 · McWeb card 7; PLAN-466-v1 sections 3 and 4 B3; RR-0541, MORNING-DECISIONS.md:2791). The server half of the three MaxBLD
// pages after the landing: the plans page (web_plans), the page after checkout (web_checkout_success) and the cancel page (web_checkout_cancel).
// The pages and their strings are committed files (static-page.json, the content files); the values are the DECLARED reads below, each a
// server-formatted string (FE-05), never a typed number:
//   trial_length                    logic_variables parcel_tool_trial_months (migration 322), a whole number inside its seed bounds, as "1 month";
//   trial_reports, basic_reports,   readReportLimits (the trial, Basic and Pro allowances);
//   pro_reports
//   price_basic, price_pro          readPlanDisplayPrices (the amounts saved with the Stripe price ids, migration 336; no Stripe call, D-3 c);
//   reports_limit, period_end,      readParcelToolUsage (the allowance of the row and its period end as a Toronto date);
//   next_billing
//   plan_price, plan_name           the plan key of the row (one SELECT) with the saved amount and the plan box name of web_plans.
// The state comes from the STORED status only (never from the URL): a stored plan holder always reads `hit` on the plans page and a stored
// pending deletion `unauthorized`, whatever ?error= says; ?error= picks the state only for a person with no row or an expired row, and only
// when it is one of the nine closed checkout codes (never echoed, never a redirect target). Failure: a read that throws is logged and its parts
// are left out; a status read that throws, an unknown status or both price ids unset is `degraded` on the plans page and `miss` after checkout;
// never a 500 and never an offer drawn from a failed read.
import type { StaticPage, StaticValues } from '@/components/surfaces/web/StaticBinding';
import { PLAN_KEYS, readParcelToolUsage, readReportLimits, type PlanKey, type Queryable } from '@/lib/entitlements';
import { logError } from '@/lib/logger';
import type { CheckoutErrorCode } from '@/lib/stripe/parcel-checkout';
import { readPlanDisplayPrices, readPlanPriceIds, type PlanPriceIds } from '@/lib/stripe/parcel-plans';
import { keepValued, STATIC_CONTENT, staticPage, tidyPlans } from '@/lib/surfaces/maxbld-static';
import seed from '../../../scripts/seeds/logic_variables.json';

const TAG = '[maxbld-subscribe]';
export const PLANS = 'web_plans';
export const SUCCESS = 'web_checkout_success';
export const CANCEL = 'web_checkout_cancel';
/** The plans page on maxbld.ca (the search page sends a signed-in person with no plan here, task-466 B5). */
export const PLANS_PATH = '/subscribe';
/** Where a signed-out visitor is sent, with this page as the return path (a host-table row, so safe-redirect keeps it). */
export const LOGIN_TO_PLANS = '/login?redirect=/subscribe';
export const LOGIN_TO_SUCCESS = '/login?redirect=/subscribe/success';
export const LOGIN_TO_CANCEL = '/login?redirect=/subscribe/cancel';
/** task-474 session 15 (dated 2026-11-30; RR-0586 item 2, RR-0594): a signed-out plan button's destination (orchestrator reading of the task plan line and RR-0587): create account, back to the plans. */
export const SIGNUP_TO_PLANS = '/signup?redirect=/subscribe';

/** The declared server reads of each page (T6 checks these lists equal the page table's `value` names). */
export const PLANS_READS = ['trial_length', 'trial_reports', 'basic_reports', 'pro_reports', 'price_basic', 'price_pro'] as const;
export const SUCCESS_READS = ['reports_limit', 'period_end', 'plan_price', 'plan_name', 'next_billing'] as const;

export type PlansState = 'empty' | 'partial' | 'error' | 'hit' | 'degraded' | 'unauthorized' | 'static'; // static: signed out (task-474 session 15)
export type SuccessState = 'hit' | 'static' | 'loading' | 'miss';

/** The closed code -> state table (total over CheckoutErrorCode by its type). Used only for a person with no row or an expired row. */
export const CODE_STATE: Readonly<Record<CheckoutErrorCode, PlansState | 'login'>> = {
  NOT_SIGNED_IN: 'login',
  INVALID_PLAN: 'degraded',
  ACCOUNT_PENDING_DELETION: 'unauthorized',
  ALREADY_SUBSCRIBED: 'hit', // Stripe holds a live subscription the webhook has not stored yet (parcel-checkout.ts:203-210)
  STRIPE_NOT_CONFIGURED: 'degraded',
  STRIPE_PRICE_NOT_CONFIGURED: 'degraded',
  STRIPE_PRICE_NOT_MAPPED: 'degraded',
  TRY_AGAIN: 'error',
  UNEXPECTED: 'error',
};

/** The ?error= value as one of the nine closed codes, else undefined (exact match only; nothing else is read or echoed). */
export function checkoutCode(raw: unknown): CheckoutErrorCode | undefined {
  const v = Array.isArray(raw) ? undefined : raw;
  return typeof v === 'string' && Object.hasOwn(CODE_STATE, v) ? (v as CheckoutErrorCode) : undefined;
}

const HOLDER = new Set(['trial', 'active', 'past_due', 'admin_managed']);

/** The plans page state: the stored status first; the code only for no row or an expired row; both price ids unset is degraded. */
export function plansStateOf(status: string | null, code: CheckoutErrorCode | undefined, ids: PlanPriceIds): PlansState | 'login' {
  if (status !== null && HOLDER.has(status)) return 'hit';
  if (status === 'cancelled_pending_deletion') return 'unauthorized';
  if (status !== null && status !== 'expired') return 'degraded'; // an unknown status: never an offer
  if (code !== undefined) return CODE_STATE[code];
  if (PLAN_KEYS.every((p) => ids[p] === '')) return 'degraded';
  return status === 'expired' ? 'partial' : 'empty';
}

/** The page after checkout: trial hit; active, past_due, admin_managed static; no row loading (the webhook has not arrived); anything else miss. */
export function successStateOf(status: string | null): SuccessState {
  if (status === 'trial') return 'hit';
  if (status === 'active' || status === 'past_due' || status === 'admin_managed') return 'static';
  return status === null ? 'loading' : 'miss';
}

const fmt = (n: number): string => n.toLocaleString('en-CA');
const MONTHS = new Intl.NumberFormat('en-CA', { style: 'unit', unit: 'month', unitDisplay: 'long' });
const TRIAL_MONTHS_KEY = 'parcel_tool_trial_months';
const TRIAL_BOUNDS = (seed as unknown as Record<string, { min: number; max: number }>)[TRIAL_MONTHS_KEY] as { min: number; max: number };

/** The trial length as "1 month", or {} (unset, not a whole number inside its seed bounds, or a read that throws: logged). */
export async function readTrialLength(db: Queryable, tag: string = TAG): Promise<StaticValues> {
  try {
    const res = await db.query<{ variable_value: string | number | null }>(`SELECT variable_value FROM logic_variables WHERE variable_key = $1`, [TRIAL_MONTHS_KEY]);
    const n = Number(res.rows[0]?.variable_value);
    if (!Number.isInteger(n) || n < TRIAL_BOUNDS.min || n > TRIAL_BOUNDS.max) {
      logError(tag, new Error('trial months unusable; the trial parts are left out'), { read: 'trial_months' });
      return {};
    }
    return { trial_length: MONTHS.format(n) };
  } catch (err) {
    logError(tag, err, { read: 'trial_months' });
    return {};
  }
}

/** The three allowances as server text, or {} when the read throws (logged). */
export async function readAllowances(db: Queryable): Promise<StaticValues> {
  try {
    const l = await readReportLimits(db);
    return { trial_reports: fmt(l.trial), basic_reports: fmt(l.plan), pro_reports: fmt(l.pro) };
  } catch (err) {
    logError(TAG, err, { read: 'report_limits' });
    return {};
  }
}

/** The two saved amounts as server text ("$9.99"), each left out when unset or malformed, or {} when the read throws (logged). The landing reads them too. */
export async function readPrices(db: Queryable, tag: string = TAG): Promise<StaticValues> {
  try {
    const p = await readPlanDisplayPrices(db);
    return Object.fromEntries(PLAN_KEYS.flatMap((k) => (p[k] === null ? [] : [[`price_${k}`, p[k] as string]])));
  } catch (err) {
    logError(tag, err, { read: 'plan_prices' });
    return {};
  }
}

/** The plan key of the row, or null (no row, a value outside basic | pro, or a read that throws: logged). */
export async function readPlanKey(db: Queryable, uid: string): Promise<PlanKey | null> {
  try {
    const res = await db.query<{ plan_key: string | null }>(`SELECT plan_key FROM entitlements WHERE user_id = $1 AND product = 'parcel_tool'`, [uid]);
    const k = res.rows[0]?.plan_key;
    return (PLAN_KEYS as readonly string[]).includes(String(k)) ? (k as PlanKey) : null;
  } catch (err) {
    logError(TAG, err, { read: 'plan_key' });
    return null;
  }
}

export interface ServedPage { surface: string; state: string; page: StaticPage; content: Record<string, string>; values: StaticValues }

/** The status of the row, or undefined when the read throws (logged). A uid that is not a uuid (the dev sentinel) reads as no row. */
async function readStatus(db: Queryable, uid: string): Promise<{ status: string | null; usage: Awaited<ReturnType<typeof readParcelToolUsage>> } | undefined> {
  try {
    const usage = await readParcelToolUsage(db, uid);
    return { status: usage.status, usage };
  } catch (err) {
    logError(TAG, err, { read: 'entitlement' });
    return undefined;
  }
}

const served = (surface: string, state: string, values: StaticValues, shape: (p: StaticPage) => StaticPage = (p) => p): ServedPage => {
  const { page, content } = staticPage(surface, state);
  return { surface, state, page: shape(keepValued(page, values)), content, values };
};

/** The plans page for one request; `{ redirect }` only for the closed NOT_SIGNED_IN code. Reads never throw out of here.
 *  task-474 session 15 (dated 2026-11-30; RR-0586 item 2, RR-0594): uid null is the signed-out page (static): no status row or plan key is read and ?error= is ignored; the boxes read as a first plan's. */
export async function readPlans(db: Queryable, uid: string | null, rawError: unknown): Promise<ServedPage | { redirect: string }> {
  if (uid === null) return readSignedOut(db);
  const code = checkoutCode(rawError);
  const row = await readStatus(db, uid);
  if (row === undefined) return served(PLANS, 'degraded', {});
  let ids: PlanPriceIds;
  try {
    ids = await readPlanPriceIds(db);
  } catch (err) {
    logError(TAG, err, { read: 'plan_price_ids' });
    return served(PLANS, 'degraded', {});
  }
  const state = plansStateOf(row.status, code, ids);
  if (state === 'login') return { redirect: LOGIN_TO_PLANS };
  if (state !== 'empty' && state !== 'partial' && state !== 'error') return served(PLANS, state, {});
  const [trial, allowances, prices] = await Promise.all([readTrialLength(db), readAllowances(db), readPrices(db)]);
  const values: StaticValues = { ...trial, ...allowances, ...prices };
  return served(PLANS, state, values, (p) => tidyPlans(p, PLAN_KEYS.filter((k) => ids[k] === '')));
}

/** task-474 session 15 fix: signed out, the header's one nav part is Log in (nav.sign_in, /login; plans.html:262), never Account; the static state
 *  carries it in the page table, the shared degraded state gets it here. */
const signedOut = (p: StaticPage): StaticPage => ({
  ...p,
  sections: p.sections.map((s, i) => (i === 0 && s.kind === 'hero' ? { ...s, parts: s.parts.map((x) => (x.role === 'nav' ? { role: 'nav', content: 'nav.sign_in', href: '/login' } : x)) } : s)),
});

/** The signed-out plans page: the price ids (both unset or a failed read: degraded), then the trial, allowances and amounts (each failing leaves its parts out). */
async function readSignedOut(db: Queryable): Promise<ServedPage> {
  let ids: PlanPriceIds;
  try {
    ids = await readPlanPriceIds(db);
  } catch (err) {
    logError(TAG, err, { read: 'plan_price_ids', signed_out: true });
    return served(PLANS, 'degraded', {}, signedOut);
  }
  if (PLAN_KEYS.every((k) => ids[k] === '')) return served(PLANS, 'degraded', {}, signedOut);
  const [trial, allowances, prices] = await Promise.all([readTrialLength(db), readAllowances(db), readPrices(db)]);
  const values: StaticValues = { ...trial, ...allowances, ...prices };
  return served(PLANS, 'static', values, (p) => tidyPlans(p, PLAN_KEYS.filter((k) => ids[k] === '')));
}

/** The page after checkout for one request, from the stored row only (nothing is read from the URL). Reads never throw out of here. */
export async function readSuccess(db: Queryable, uid: string): Promise<ServedPage> {
  const row = await readStatus(db, uid);
  if (row === undefined) return served(SUCCESS, 'miss', {});
  const state = successStateOf(row.status);
  if (state === 'loading' || state === 'miss') return served(SUCCESS, state, {});
  const u = row.usage;
  const [planKey, prices] = await Promise.all([readPlanKey(db, uid), readPrices(db)]);
  const values: StaticValues = {};
  if (u.reportsLimit !== null) values.reports_limit = fmt(u.reportsLimit);
  if (state === 'hit') {
    if (u.resetsOnDisplay) values.period_end = u.resetsOnDisplay;
    const price = planKey === null ? undefined : prices[`price_${planKey}`];
    if (price !== undefined) values.plan_price = price;
  } else {
    const name = planKey === null ? undefined : STATIC_CONTENT[PLANS]?.[`plans.${planKey}.name`];
    if (name !== undefined) values.plan_name = name;
    // admin_managed has no Stripe subscription, so nothing bills: no next billing date (PLAN-466-v1 section 3, frame 7 state 2).
    if (u.resetsOnDisplay && row.status !== 'admin_managed') values.next_billing = u.resetsOnDisplay;
  }
  return served(SUCCESS, state, values);
}

/** The cancel page: nothing is read and nothing is written. */
export function cancelPage(): ServedPage {
  return served(CANCEL, 'static', {});
}
