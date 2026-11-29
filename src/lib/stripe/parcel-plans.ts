// SPEC LINK: docs/specs/02-web-admin/20_stripe_web_checkout.md §2 (price ids; migration 219 pattern; dated note 2026-11-14, MF-47)
//            docs/specs/02-web-admin/128_surface_standard_policy.md §2 rule 3 (a tunable is a registered setting)
//
// MF-47 (RULED 2026-11-14, C-1) · the ONE source of the MaxBLD plan <-> Stripe price link: the two admin settings
// stripe_price_id_parcel_tool_basic and stripe_price_id_parcel_tool_pro (migration 322, empty until the operator sets them). The plan of a
// subscription is found by matching its price ids against these two settings; there is no second price -> plan map. Pure helpers plus one read;
// no Stripe call, no logging (the callers log, with their own tag).
//
// task-466 (MF-86 D-3 c, ~/Buildo-scratch/mcfrontend/MF-86/plan.md:157-158; RR-0541): each plan's monthly amount is a second setting saved with
// its price id (migration 336). The page shows it as server text ("$9.99", en-CA CAD) and never reads Stripe; the admin save compares it with the
// Stripe price (src/app/api/admin/control-panel/configs/route.ts, stripePriceMismatch below). The amount pattern is the one of
// src/lib/admin/text-settings.json, so the reader and the admin check accept the same values.
import textSettings from '@/lib/admin/text-settings.json';
import { PLAN_KEYS, type PlanKey, type Queryable } from '@/lib/entitlements';

/** The setting that holds each plan's Stripe price id (the key name carries the plan key). */
export const PLAN_PRICE_KEYS: Readonly<Record<PlanKey, string>> = {
  basic: 'stripe_price_id_parcel_tool_basic',
  pro: 'stripe_price_id_parcel_tool_pro',
};

/** Each plan's price id; '' when the setting is unset or is not a `price_...` string (the migration 219 rule). */
export type PlanPriceIds = Record<PlanKey, string>;

export async function readPlanPriceIds(db: Queryable): Promise<PlanPriceIds> {
  const res = await db.query<{ variable_key: string; variable_value_json: unknown }>(
    `SELECT variable_key, variable_value_json FROM logic_variables WHERE variable_key = ANY($1::text[])`,
    [PLAN_KEYS.map((k) => PLAN_PRICE_KEYS[k])],
  );
  const byKey = new Map(res.rows.map((r) => [r.variable_key, r.variable_value_json]));
  const idOf = (plan: PlanKey): string => {
    const v = byKey.get(PLAN_PRICE_KEYS[plan]);
    return typeof v === 'string' && v.startsWith('price_') ? v : '';
  };
  return { basic: idOf('basic'), pro: idOf('pro') };
}

export type PlanResolution =
  | { kind: 'matched'; plan: PlanKey }
  | { kind: 'unset' } // neither setting holds a price id yet: the operator has not configured MaxBLD (an info line, not an error)
  | { kind: 'unmatched' } // settings are set but no subscription price is one of them
  | { kind: 'ambiguous' }; // the two settings hold the same id, or two plan prices sit on one subscription

/** Finds the plan of a subscription from ALL its item price ids (never items[0]: the overage row adds a second item). */
export function resolvePlanFromPrices(ids: PlanPriceIds, priceIds: readonly string[]): PlanResolution {
  if (ids.basic === '' && ids.pro === '') return { kind: 'unset' };
  if (ids.basic !== '' && ids.basic === ids.pro) return { kind: 'ambiguous' };
  const hits = PLAN_KEYS.filter((p) => ids[p] !== '' && priceIds.includes(ids[p]));
  if (hits.length > 1) return { kind: 'ambiguous' };
  return hits.length === 1 ? { kind: 'matched', plan: hits[0]! } : { kind: 'unmatched' };
}

// ── The plan amounts (task-466, MF-86 D-3 c) ─────────────────────────────────

/** The setting that holds each plan's monthly amount, dollars with two decimals (migration 336; the key name carries the plan key). */
export const PLAN_AMOUNT_KEYS: Readonly<Record<PlanKey, string>> = {
  basic: 'parcel_tool_price_display_basic',
  pro: 'parcel_tool_price_display_pro',
};

const AMOUNT_DECL = (textSettings.keys as Record<string, { pattern: string } | undefined>)[PLAN_AMOUNT_KEYS.basic];
// A missing declaration is a code fault in a committed file: fail at load, never read an amount against no pattern.
if (AMOUNT_DECL === undefined) throw new Error(`parcel-plans: ${PLAN_AMOUNT_KEYS.basic} is not declared in src/lib/admin/text-settings.json`);
const AMOUNT_PATTERN = new RegExp(AMOUNT_DECL.pattern);
const CAD = new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD' });

/** The amount in cents, or null unless the value is a stored amount ("9.99": the text-settings pattern, already trimmed by the save). */
export function planAmountCents(raw: unknown): number | null {
  if (typeof raw !== 'string' || !AMOUNT_PATTERN.test(raw)) return null;
  const [dollars, cents] = raw.split('.');
  return Number(dollars) * 100 + Number(cents);
}

/** The amount as the page shows it ("$9.99", en-CA CAD), or null for an unset or malformed value (the page then leaves the price out). */
export function formatPlanAmount(raw: unknown): string | null {
  const cents = planAmountCents(raw);
  return cents === null ? null : CAD.format(cents / 100);
}

/** Each plan's amount as server text; null when the setting is unset, missing or malformed. One read; no Stripe call. */
export type PlanDisplayPrices = Record<PlanKey, string | null>;

export async function readPlanDisplayPrices(db: Queryable): Promise<PlanDisplayPrices> {
  const res = await db.query<{ variable_key: string; variable_value_json: unknown }>(
    `SELECT variable_key, variable_value_json FROM logic_variables WHERE variable_key = ANY($1::text[])`,
    [PLAN_KEYS.map((k) => PLAN_AMOUNT_KEYS[k])],
  );
  const byKey = new Map(res.rows.map((r) => [r.variable_key, r.variable_value_json]));
  return { basic: formatPlanAmount(byKey.get(PLAN_AMOUNT_KEYS.basic)), pro: formatPlanAmount(byKey.get(PLAN_AMOUNT_KEYS.pro)) };
}

/** The facts of a Stripe Price the save check reads (a subset of Stripe.Price). */
export interface StripePriceFacts {
  active: boolean;
  currency: string;
  unit_amount: number | null;
  recurring: { interval: string; interval_count: number } | null;
}

/**
 * The D-3 c check: null when the Stripe price is active, CAD, monthly (every 1 month) and holds exactly the amount; otherwise the refusal
 * reason, naming what Stripe holds, so the operator learns the amount from the refusal (PLAN-466-v1 section 8 step 5).
 */
export function stripePriceMismatch(price: StripePriceFacts, amount: string): string | null {
  const cents = planAmountCents(amount);
  if (cents === null) return 'expects the monthly amount in dollars with two decimals';
  const count = price.recurring?.interval_count ?? 1;
  const every =
    price.recurring === null ? 'one-time' : `every ${count > 1 ? `${count} ${price.recurring.interval}s` : price.recurring.interval}`;
  const amountHeld = price.unit_amount === null ? 'no fixed amount' : `$${(price.unit_amount / 100).toFixed(2)}`;
  const holds = `${amountHeld} ${price.currency.toUpperCase()} ${every}`;
  if (!price.active) return `the Stripe price is not active (Stripe holds ${holds})`;
  const same =
    price.currency === 'cad' && price.recurring !== null && price.recurring.interval === 'month' && count === 1 && price.unit_amount === cents;
  return same ? null : `Stripe holds ${holds} for this price, not ${CAD.format(cents / 100)} CAD every month`;
}
