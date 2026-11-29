// SPEC LINK: docs/specs/03-mobile/95_mobile_user_profiles.md §5 API Contract §6.3 Deletion
//            docs/specs/02-web-admin/20_stripe_web_checkout.md §6 (delete-time cancel)
//
// task-474 (MF-100 · McWeb card 9, PLAN-474-v1 Group D, D1; dated 2026-11-29): the deletion body moved UNCHANGED to src/lib/auth/account-deletion.ts
// (requestAccountDeletion: the create-if-missing insert, the locked transaction, the orphan-subscription marker, the delete-time Stripe cancel and
// its failure marker, and the KNOWN GAP note on sessions), so the web Account page's server action and this route share one implementation. This
// route keeps its auth, its overarching try/catch and its responses: every outcome maps to the same status and body as before.
import { NextRequest, NextResponse } from 'next/server';
import { withApiEnvelope } from '@/lib/api/with-api-envelope';
import { getUserIdFromSession } from '@/lib/auth/get-user';
import { requestAccountDeletion } from '@/lib/auth/account-deletion';
import { logError } from '@/lib/logger';

export const POST = withApiEnvelope(async function POST(request: NextRequest) {
  const uid = await getUserIdFromSession(request);
  if (!uid) {
    return NextResponse.json(
      { data: null, error: { code: 'UNAUTHORIZED', message: 'Unauthorized' }, meta: null },
      { status: 401 },
    );
  }

  try {
    const outcome = await requestAccountDeletion(uid);
    if (outcome === 'no_profile') {
      // Logged in the lib (event data_inconsistency), as before.
      return NextResponse.json(
        { data: null, error: { code: 'INTERNAL_ERROR', message: 'An unexpected error occurred' }, meta: null },
        { status: 500 },
      );
    }
    // deleted, or already_deleted (idempotent: 200).
    return NextResponse.json({ data: { ok: true }, error: null, meta: null });
  } catch (err) {
    logError('[user-profile/delete]', err, { uid });
    return NextResponse.json(
      { data: null, error: { code: 'INTERNAL_ERROR', message: 'An unexpected error occurred' }, meta: null },
      { status: 500 },
    );
  }
});
