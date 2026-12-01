// SPEC LINK: docs/specs/03-mobile/95_mobile_user_profiles.md §5 API Contract §6.4 Reactivation
//            docs/specs/00-architecture/116_multi_product_architecture.md §4 N2 + OD3/OD5
//
// Entitlements swap (`.cursor/phase1_plan.md` Item 4 W4): reactivation now
// restores PER-PRODUCT entitlement rows. The customer's live Stripe
// subscriptions are grouped by product (price → product map, OD3) and each
// product's row gets its real live status back; any product still stuck in
// 'cancelled_pending_deletion' with no live subscription falls to 'expired'
// (the catch-all — nothing is left stuck in the deletion state).
// task-474 (MF-100 · McWeb card 9, PLAN-474-v1 Group D, D1; dated 2026-11-29): the body moved UNCHANGED to src/lib/auth/account-deletion.ts
// (keepAccount: the profile read, the 30-day check, the live Stripe status read, the restore transaction; cancel_at_period_end is still NOT
// cleared, RULED 2026-07-14, review_followups D3). The client-safe profile select below stays here and runs inside that transaction through the
// callback; every outcome maps to the same status and body as before.
import { NextRequest, NextResponse } from 'next/server';
import { withApiEnvelope } from '@/lib/api/with-api-envelope';
import { getUserIdFromSession } from '@/lib/auth/get-user';
import { keepAccount } from '@/lib/auth/account-deletion';
import { logError } from '@/lib/logger';
import { CLIENT_SAFE_JOINED_SELECT } from '@/lib/userProfile.schema';
import { LEAD_GEN_ENTITLEMENT_JOIN } from '@/lib/entitlements';

const PROFILE_SELECT_SQL = `SELECT ${CLIENT_SAFE_JOINED_SELECT} FROM user_profiles up ${LEAD_GEN_ENTITLEMENT_JOIN} WHERE up.user_id = $1`;

export const POST = withApiEnvelope(async function POST(request: NextRequest) {
  const uid = await getUserIdFromSession(request);
  if (!uid) {
    return NextResponse.json(
      { data: null, error: { code: 'UNAUTHORIZED', message: 'Unauthorized' }, meta: null },
      { status: 401 },
    );
  }

  try {
    // P24-24A — the response returns only the client-safe column list,
    // matching the /api/user-profile GET+PATCH convention.
    const outcome = await keepAccount(uid, async (client) => {
      const full = await client.query<Record<string, unknown>>(PROFILE_SELECT_SQL, [uid]);
      return full.rows[0] ?? null;
    });

    if (outcome.kind === 'not_found') {
      return NextResponse.json(
        { data: null, error: { code: 'NOT_FOUND', message: 'Profile not found' }, meta: null },
        { status: 404 },
      );
    }
    if (outcome.kind === 'not_deleted') {
      return NextResponse.json(
        { data: null, error: { code: 'NOT_DELETED', message: 'Account is not in a deleted state' }, meta: null },
        { status: 400 },
      );
    }
    if (outcome.kind === 'window_expired') {
      return NextResponse.json(
        { data: null, error: { code: 'RECOVERY_WINDOW_EXPIRED', message: '30-day recovery window has passed' }, meta: null },
        { status: 400 },
      );
    }

    return NextResponse.json({ data: outcome.profile, error: null, meta: null });
  } catch (err) {
    logError('[user-profile/reactivate]', err, { uid });
    return NextResponse.json(
      { data: null, error: { code: 'INTERNAL_ERROR', message: 'An unexpected error occurred' }, meta: null },
      { status: 500 },
    );
  }
});
