// 🔗 SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md §11b.7 rules 5-6 (MF-45, dated note 2026-11-11)
// 🔗 SPEC LINK: docs/specs/03-mobile/100_mobile_parcel_cost_tool.md §2.6 (the shape drives the client state machine)
//
// GET /api/parcels/entitlement — the caller's parcel_tool plan and this billing month's report counts (MF-45, the
// entitlement read contract; operator 2026-11-11 "4. will we need to build this later.. we have the tokens now").
// Read by the app search page's reports-left line (the left count, the allowance and the served reset label) and the Account page. A display, never a gate: the lookup's
// 403 REPORT_LIMIT_REACHED is the gate. Every value is server-computed (FE-05).
// Dated 2026-11-26 (task-313, McApp card 1; prior text kept): the MaxBLD phone front door (MaxbldAppGate) also reads this route, for offline and
// error only; the plan check stays the lookup's 403. The caller's context is the trade-less one ({ needsTrade: false }): a MaxBLD account may have
// no user_profiles row or no trade, and is not a 401 for that.
//
// Auth: getCurrentUserContext FIRST await (Spec 90 §11; route-guard '/api/parcels'). No entitlement guard: it reports
// the entitlement, including its absence (no parcel_tool row -> 200 with every field null).
// Rate: `parcels-entitlement:${uid}`, a 60 s window; the count is the setting parcel_entitlement_read_per_min (default 30), read through readSearchSettings
//   after auth and before the limiter (task-454 SEARCHFIX.6; operator, verbatim, 2026-11-20: "yes follow the rules register them.", MORNING-DECISIONS.md:1494;
//   Spec 128 Rule 3); a missing or out-of-bounds row is the generic 500. Prior text: "30/min". Read-only: no lock, no write.
// Log: a success logs uid and duration (task-454, g3 GROUNDER-F D4; the lot-size route's shape), never the counts.
// Dated 2026-11-26 (task-271, McApp card 2; RR-0523 Q2 A, MORNING-DECISIONS.md:2710, "it belongs at the front door - why make them search first";
// prior text kept): the read also serves the account's deletion. After the limiter and before the usage read, one primary-key read of
// user_profiles.account_deleted_at whose only parameter is the session uid; a set column answers 403 ACCOUNT_DELETED in the flat shape of
// GET /api/user-profile (account_deleted_at, days_remaining) plus deletes_on_display (30 days on, the server's date label, FE-05), so the
// phone front door draws "Keep your account?" (Spec 96 section 10 step 2: a deleted account is shown no app content). No row or a null column
// changes nothing. The 30 is the typed window of the user-profile and reactivate routes (Spec 97 section 3), not a setting.
// Status: 200 · 401 no session · 403 ACCOUNT_DELETED · 429 rate limited · 500 logged+sanitized.

import { NextResponse, type NextRequest } from 'next/server';
import { withApiEnvelope } from '@/lib/api/with-api-envelope';
import { getCurrentUserContext } from '@/lib/auth/get-user-context';
import { withRateLimit } from '@/lib/auth/rate-limit';
import { pool } from '@/lib/db/client';
import { ok } from '@/features/leads/api/envelope';
import { internalError, rateLimited, unauthorized } from '@/features/leads/api/error-mapping';
import { readSearchSettings } from '@/lib/admin/parcel-lookup';
import { readParcelToolUsage } from '@/lib/entitlements';
import { logInfo } from '@/lib/logger';
import { formatDateDmyFixed } from '@/lib/parcels/lot-size-entry';
import { ParcelToolEntitlementResponseSchema } from './types';
import { DELETION_WINDOW_DAYS } from '@/lib/auth/account-deletion'; // task-474 (MF-100, D1): the one window constant (prior: typed here)

const TAG = '[api/parcel-entitlement]';
const RATE_WINDOW_SEC = 60; // "a minute"; the count is a setting (task-454)
const DAY_MS = 86_400_000;
const NO_STORE_HEADERS = { 'Cache-Control': 'no-store' } as const;

export const GET = withApiEnvelope(async function GET(request: NextRequest) {
  const ctx = await getCurrentUserContext(request, pool, { needsTrade: false });
  if (!ctx) return unauthorized();
  const t0 = Date.now();

  let limit: number;
  try {
    limit = (await readSearchSettings(pool)).entitlement_per_min;
  } catch (cause) {
    return internalError(cause, { route: 'GET /api/parcels/entitlement' });
  }

  const rateLimit = await withRateLimit(request, {
    key: `parcels-entitlement:${ctx.uid}`,
    limit,
    windowSec: RATE_WINDOW_SEC,
  });
  if (!rateLimit.allowed) return rateLimited(rateLimit.remaining);

  try {
    // task-271 S1: the deleted account (primary key, the session uid only)
    const profile = await pool.query<{ account_deleted_at: string | Date | null }>(
      'SELECT account_deleted_at FROM user_profiles WHERE user_id = $1',
      [ctx.uid],
    );
    const deletedAtRaw = profile.rows[0]?.account_deleted_at ?? null;
    if (deletedAtRaw) {
      const deletedAt = new Date(deletedAtRaw);
      const daysElapsed = (Date.now() - deletedAt.getTime()) / DAY_MS;
      const daysRemaining = Math.max(0, Math.ceil(DELETION_WINDOW_DAYS - daysElapsed));
      const deletesOn = new Date(deletedAt.getTime() + DELETION_WINDOW_DAYS * DAY_MS);
      return NextResponse.json(
        {
          data: null,
          error: {
            code: 'ACCOUNT_DELETED',
            message: 'Account is scheduled for deletion',
            account_deleted_at: deletedAt.toISOString(),
            days_remaining: daysRemaining,
            deletes_on_display: formatDateDmyFixed(deletesOn),
          },
          meta: null,
        },
        { status: 403, headers: NO_STORE_HEADERS },
      );
    }
    const usage = await readParcelToolUsage(pool, ctx.uid);
    const body = ParcelToolEntitlementResponseSchema.parse(usage);
    logInfo(TAG, 'parcel entitlement', { uid: ctx.uid, duration_ms: Date.now() - t0 });
    return ok(body);
  } catch (cause) {
    return internalError(cause, { route: 'GET /api/parcels/entitlement' });
  }
});
