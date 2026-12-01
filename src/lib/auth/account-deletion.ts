// SPEC LINK: docs/specs/03-mobile/95_mobile_user_profiles.md §6.3 Deletion, §6.4 Reactivation; docs/specs/03-mobile/96_mobile_subscription.md §10
//            (the 30-day window; a pending-deletion person is not signed out); docs/specs/02-web-admin/20_stripe_web_checkout.md §6 (delete-time cancel).
//
// task-474 (MF-100 · McWeb card 9, PLAN-474-v1 Group D, D1; RR-0546 "1 yes and add teh account delete", MORNING-DECISIONS.md:2824) · the ONE home
// of account deletion and keep. The bodies of POST /api/user-profile/delete and POST /api/user-profile/reactivate moved here UNCHANGED (a pure
// move: same statements, same order, same log tags), so the phone's routes and the web's server actions call one implementation. Each returns a
// closed outcome; the routes map each outcome to the same status and body as before. Server only: no client file imports this module (pinned by
// src/tests/account-deletion.infra.test.ts). The one interpolated statement of keep (the client-safe profile select) stays in the reactivate route
// and runs through the inTxn callback it passes (scripts/analysis/src-sql-ledger.mjs CLOSED_INTERPOLATED_SET is unchanged).
import type { PoolClient } from 'pg';
import { query, pool, withTransaction } from '@/lib/db/client';
import { logError } from '@/lib/logger';
import { markAllEntitlementsCancelledPendingDeletion, upsertEntitlementStatus, isUuid, type Product } from '@/lib/entitlements';
// cancelAllStripeSubscriptions (period-end, P26-26D) is the SHARED helper in
// @/lib/stripe/client so the delete-time cancel and the admin retry-cancel
// route stay byte-identical. Delete-time semantics: schedule
// cancel_at_period_end for every live sub (the deleter keeps the paid period;
// billing stops at period end — Spec 20 §6). Stripe fires
// customer.subscription.updated now and .deleted LATER at period end; the
// webhook's `IS DISTINCT FROM 'cancelled_pending_deletion'` fence keeps both
// from overwriting the deletion state. Reactivation within the 30-day window
// restores the LIVE Stripe status (WF3 2026-07-14): if the period-end sub is
// still live it lands 'active'/'past_due', else 'expired' — see
// keepAccount below + Spec 95 §6.4.
import { cancelAllStripeSubscriptions, getStripeClient, deriveEffectiveStripeStatusByProduct, type StripeManagedStatus } from '@/lib/stripe/client';

/** The recovery window in days (Spec 97 section 3; typed, not a setting). The keep check below is `daysElapsed >= DELETION_WINDOW_DAYS`. */
export const DELETION_WINDOW_DAYS = 30;
const DAY_MS = 86_400_000;

/** Whole days elapsed since the deletion stamp (a fraction; the comparison is the caller's, unchanged). */
export const daysElapsedSince = (deletedAt: Date, nowMs: number = Date.now()): number => (nowMs - deletedAt.getTime()) / DAY_MS;
/** The window has passed: exactly the reactivate route's `daysElapsed >= 30`. */
export const windowExpired = (daysElapsed: number): boolean => daysElapsed >= DELETION_WINDOW_DAYS;

export type DeleteOutcome = 'deleted' | 'already_deleted' | 'no_profile';
export type KeepOutcome<P> = { kind: 'kept'; profile: P | null } | { kind: 'not_found' } | { kind: 'not_deleted' } | { kind: 'window_expired' };

/** Schedules the account for deletion (moved unchanged from POST /api/user-profile/delete). Throws on a database failure (the caller logs it). */
export async function requestAccountDeletion(uid: string): Promise<DeleteOutcome> {
  // Create-if-missing (WF3 2026-11-11, MF-52 D-1 a; the pattern at
  // user-profile/route.ts:141). Sign-up creates only a `profiles` row
  // (migration 226:35-45), so a user who never hit PATCH /api/user-profile
  // has no user_profiles row. The old 404 here meant that user could not
  // delete their account in the app (App Store 5.1.1(v)).
  await query(`INSERT INTO user_profiles (user_id) VALUES ($1) ON CONFLICT (user_id) DO NOTHING`, [uid]);

  // Entitlements swap (`.cursor/phase1_plan.md` Item 4 W5): deletion is
  // account-level — account_deleted_at on user_profiles PLUS a fan-out to
  // EVERY entitlement row the user has (no product filter, deliberately:
  // 'cancelled_pending_deletion' must block re-subscribe on all products).
  // Both writes commit together or not at all (fold: withTransaction added
  // this phase — a mid-write failure must not leave a deleted account with
  // live entitlements, or vice versa). The row is read FOR UPDATE inside the
  // same transaction (panel security F6), so the idempotency check, the
  // stored Stripe customer and the write all use one locked row.
  const outcome = await withTransaction(async (client) => {
    const locked = await client.query<{ account_deleted_at: string | null; stripe_customer_id: string | null }>(
      `SELECT account_deleted_at, stripe_customer_id FROM user_profiles WHERE user_id = $1 FOR UPDATE`,
      [uid],
    );
    const row = locked.rows[0];
    if (!row) return { kind: 'no_profile' as const };

    // Idempotency: already deleted → 200
    if (row.account_deleted_at) return { kind: 'already_deleted' as const };

    // A subscription with no stored customer (panel security F1): checkout
    // could create a Stripe Customer it failed to store, so the cancel below
    // has nothing to call. Mark the debt with the existing
    // stripe_cancel_failed_at marker so the operator sweep
    // (docs/runbook/stripe_cancel_failed_sweep.md) cancels it by hand.
    let orphanSubscriptionId: string | null = null;
    if (!row.stripe_customer_id) {
      const subs = await client.query<{ stripe_subscription_id: string }>(
        `SELECT stripe_subscription_id FROM entitlements
         WHERE user_id = $1 AND stripe_subscription_id IS NOT NULL
         LIMIT 1`,
        [uid],
      );
      orphanSubscriptionId = subs.rows[0]?.stripe_subscription_id ?? null;
    }

    await client.query(
      `UPDATE user_profiles
       SET account_deleted_at = NOW(),
           stripe_cancel_failed_at = CASE WHEN $2 THEN NOW() ELSE stripe_cancel_failed_at END,
           updated_at = NOW()
       WHERE user_id = $1`,
      [uid, orphanSubscriptionId !== null],
    );
    await markAllEntitlementsCancelledPendingDeletion(client, uid);
    return {
      kind: 'deleted' as const,
      stripeCustomerId: row.stripe_customer_id,
      orphanSubscriptionId,
    };
  });

  if (outcome.kind === 'no_profile') {
    // The insert above ran, so a missing row here is data corruption (same
    // handling as subscribe/session's no_profile branch).
    logError('[user-profile/delete]', new Error('No user_profiles row after create-if-missing'), {
      event: 'data_inconsistency',
      uid,
    });
    return 'no_profile';
  }
  if (outcome.kind === 'already_deleted') return 'already_deleted';

  if (outcome.orphanSubscriptionId) {
    logError('[user-profile/delete]', new Error('Subscription has no stored Stripe customer; cancel marked for the operator sweep'), {
      uid,
      stage: 'stripe_cancel_no_customer',
      stripe_subscription_id: outcome.orphanSubscriptionId,
    });
  }

  // Delete-time Stripe cancel (P26-26D): schedule cancel_at_period_end for
  // every live subscription (user ruling 2026-07-12 — deleter keeps the paid
  // period; billing stops at period end). Loud-non-fatal: a Stripe outage must not block the
  // user's right to delete — the failure is logged AND durably marked in
  // stripe_cancel_failed_at so the operator sweep
  // (docs/runbook/stripe_cancel_failed_sweep.md) retries it. Without the
  // marker, a swallowed failure means a deleted user keeps getting billed.
  const stripeCustomerId = outcome.stripeCustomerId;
  if (stripeCustomerId) {
    try {
      await cancelAllStripeSubscriptions(stripeCustomerId);
    } catch (stripeErr) {
      logError('[user-profile/delete]', stripeErr, {
        uid,
        stage: 'stripe_cancel',
        stripe_customer_id: stripeCustomerId,
      });
      try {
        await query(
          `UPDATE user_profiles SET stripe_cancel_failed_at = NOW(), updated_at = NOW()
           WHERE user_id = $1`,
          [uid],
        );
      } catch (markerErr) {
        // Even the marker write failed — the logError above is the last
        // line of visibility; the sweep also cross-checks Stripe directly.
        logError('[user-profile/delete]', markerErr, { uid, stage: 'stripe_cancel_marker' });
      }
    }
  }

  // KNOWN GAP, intentionally NOT implemented as a ban — flagged for
  // Security sign-off rather than shipped as a guess (P1-G5 Admin-SDK-
  // successor site for Firebase's `revokeRefreshTokens`).
  //
  // `@supabase/supabase-js`'s GoTrueAdminApi (confirmed via source read of
  // this installed version) has NO "invalidate all existing sessions for
  // a user id, without blocking future sign-in" method:
  //   - `admin.signOut(jwt, scope)` takes the USER'S OWN live JWT (which
  //     this server-side deletion flow does not have), not a uid — it
  //     cannot be called here at all.
  //   - `admin.updateUserById(uid, { ban_duration })` is the closest
  //     primitive but is semantically WRONG for this call site: it blocks
  //     the account from EVER signing in again until unbanned, which
  //     directly conflicts with this route's own 30-day reactivation
  //     window (`user-profile/reactivate/route.ts` restores the account
  //     — banning here with no matching unban on that path would
  //     permanently lock out every reactivated user, a worse regression
  //     than leaving the existing session live for its natural ~1hr
  //     expiry).
  // Net effect: a deleted user's already-issued access token remains
  // valid until its own natural expiry (unchanged Supabase default ~1hr)
  // instead of being force-revoked immediately. DB state
  // (`account_deleted_at`) is authoritative and already gates every
  // route that matters; this is a narrower blast radius than the
  // Firebase-era immediate revocation, not a correctness bug in the
  // deletion itself. Revisit if/when a wave touches
  // `user-profile/reactivate/route.ts` and can implement ban+unban as a
  // matched pair.

    return 'deleted';
}

/** Keeps an account inside the window (moved unchanged from POST /api/user-profile/reactivate). `inTxn` runs inside the restore transaction (the
 * route's client-safe profile select); the web action passes none. Throws on a database failure (the caller logs it). */
export async function keepAccount<P>(uid: string, inTxn?: (client: PoolClient) => Promise<P | null>): Promise<KeepOutcome<P>> {
  const rows = await query<{
    account_deleted_at: string | null;
    account_preset: string | null;
    stripe_customer_id: string | null;
  }>(
    `SELECT account_deleted_at, account_preset, stripe_customer_id FROM user_profiles WHERE user_id = $1`,
    [uid],
  );

  const first = rows[0];
  if (first === undefined) return { kind: 'not_found' };

  const { account_deleted_at, account_preset, stripe_customer_id } = first;

  if (!account_deleted_at) return { kind: 'not_deleted' };

  const deletedAt = new Date(account_deleted_at);
  const daysElapsed = daysElapsedSince(deletedAt);
  if (windowExpired(daysElapsed)) return { kind: 'window_expired' };

  // Determine the per-product statuses to restore.
  //  - Manufacturer is a comp/admin_managed account, independent of Stripe —
  //    it must NEVER see the consumer paywall, so it skips the Stripe read.
  //    admin_managed is restored on lead_gen specifically (the only product
  //    a manufacturer account holds in the single-product window — plan
  //    Item 4 W4's stated assumption); any OTHER product's row still falls
  //    through the catch-all below so nothing stays deletion-stuck.
  //  - Everyone else: because delete now schedules PERIOD-END cancel (the
  //    2026-07-12 ruling), subs stay LIVE until period end. A user who
  //    reactivates within that already-paid window should get each product's
  //    real live status back (RULED 2026-07-14 — review_followups D3), not
  //    be forced to re-subscribe. deriveEffectiveStripeStatusByProduct is
  //    the money-loop SSOT (shared with the admin reconcile route). We do
  //    NOT clear cancel_at_period_end — access lasts the remaining paid
  //    period, then lapses to 'expired' via the period-end `.deleted`
  //    webhook unless the user re-subscribes.
  //  - LOUD-NON-FATAL: a Stripe outage / unconfigured key must never block
  //    reactivation — fall back to the expired catch-all and log. The
  //    account is restored either way; a subsequent webhook or admin
  //    reconcile corrects the status. (Stripe I/O happens BEFORE the
  //    transaction — §R9, never hold a txn across network calls.)
  let restoredByProduct = new Map<Product, StripeManagedStatus>();
  const isManufacturer = account_preset === 'manufacturer';
  if (!isManufacturer && stripe_customer_id) {
    try {
      const stripe = getStripeClient();
      const subs = await stripe.subscriptions.list({
        customer: stripe_customer_id,
        status: 'all',
        limit: 100,
      });
      restoredByProduct = await deriveEffectiveStripeStatusByProduct(pool, subs.data);
    } catch (stripeErr) {
      logError('[user-profile/reactivate] live Stripe status read failed; defaulting to expired', stripeErr, {
        uid,
      });
      restoredByProduct = new Map();
    }
  }

  // Stripe bookkeeping on reactivation (P26 review + WF3 2026-07-14 round-2):
  //   - stripe_cancel_failed_at = NULL: retire any moot delete-time cancel
  //     debt (the user is staying). Known edge: if the delete-time cancel
  //     itself FAILED, the sub was never scheduled to cancel, so clearing the
  //     marker leaves a fully-live sub — benign (favors the user; nothing left
  //     to retry-cancel once reactivated). Spec 95 §6.4 Known Failure Modes
  //     (Regression Guardian F3).
  //   - last_stripe_event_at = NOW() on every touched entitlement row:
  //     RE-STAMP the out-of-order watermark to the reactivation instant — do
  //     NOT clear it to NULL. On the live-restore path the customer/sub ids
  //     are UNCHANGED, so the superseded-subscription fence passes for every
  //     event and the watermark is the ONLY guard against a stale/delayed
  //     same-subscription event (e.g. an already-resolved
  //     invoice.payment_failed) downgrading the freshly-restored status.
  //     NULL would DISABLE it (`last_stripe_event_at IS NULL OR ... <` is
  //     unconditionally true — Regression Guardian). NOW() keeps it
  //     forward-only: the genuine future period-end `.deleted`
  //     (created > now) still applies; stale events are rejected. Applied to
  //     the catch-all too, for the same reason (judgment call — the plan's
  //     catch-all SQL omitted it, but the fence rationale is identical).
  const updated = await withTransaction(async (client) => {
    // isUuid guard: pre-229 dev uid shapes cannot key an entitlements row
    // (UUID FK) — the account-level restore below still applies.
    if (isUuid(uid)) {
      if (isManufacturer) {
        await upsertEntitlementStatus(client, uid, 'lead_gen', 'admin_managed');
      } else {
        for (const [product, status] of restoredByProduct) {
          await client.query(
            `UPDATE entitlements
             SET status = $3, last_stripe_event_at = NOW(), updated_at = NOW()
             WHERE user_id = $1 AND product = $2`,
            [uid, product, status],
          );
        }
      }
      // Catch-all: any product with no live Stripe subscription found leaves
      // the deletion state as 'expired' — nothing stays stuck (plan Item 4
      // W4). Ordering matters: the per-product restores above have already
      // moved their rows OFF 'cancelled_pending_deletion', so this only
      // touches the genuinely unrestored rows.
      await client.query(
        `UPDATE entitlements
         SET status = 'expired', last_stripe_event_at = NOW(), updated_at = NOW()
         WHERE user_id = $1 AND status = 'cancelled_pending_deletion'`,
        [uid],
      );
    }
    // P24-24A — the response returns only the client-safe column list,
    // matching the /api/user-profile GET+PATCH convention.
    await client.query(
      `UPDATE user_profiles
       SET account_deleted_at = NULL,
           stripe_cancel_failed_at = NULL,
           updated_at = NOW()
       WHERE user_id = $1`,
      [uid],
    );
    return inTxn ? inTxn(client) : null;
  });


  return { kind: 'kept', profile: updated };
}
