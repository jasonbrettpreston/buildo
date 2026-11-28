/**
 * GET  /api/admin/control-panel/configs — Load full MarketplaceConfig.
 * PUT  /api/admin/control-panel/configs — Apply a diff payload.
 *
 * Auth: `verifyAdminAuth` is the FIRST statement of BOTH exports (Spec 33 §8 —
 * "per-route guard, NOT middleware").
 *
 * REPLACES the header line this file carried until 2026-09-15: "Both routes
 * are admin-gated by src/middleware.ts (no per-route check needed)." That was
 * a deliberate, documented and WRONG decision. The middleware's admin/API arm
 * (`src/middleware.ts:115`) performs no authorization at all — only a
 * PRESENCE check: `if (!hasValidSession && !request.headers.get('x-admin-key'))
 * return 401`. `hasSupabaseSessionCookie` passes on ANY non-empty
 * `sb-*-auth-token` cookie, and the `x-admin-key` arm is presence-only BY
 * DESIGN (the P1-F4 break-glass transport decision, 2026-07-19 — the secret
 * comparison lives solely in `verify-admin.ts` mode 2). So
 * `curl -X PUT -H 'x-admin-key: anything'` reached `applyConfigUpdate` here
 * and rewrote `logic_variables` plus three more tunable tables. The route
 * guard is the gate; the middleware is a pre-filter.
 *
 * SPEC LINK: docs/specs/02-web-admin/86_control_panel.md §5 Phase 2
 *            docs/specs/02-web-admin/33_web_admin_engineering_protocol.md §8 + §8.1
 */

import { NextRequest, NextResponse } from 'next/server';
import { pool } from '@/lib/db/client';
import { logError } from '@/lib/logger';
import { withApiEnvelope } from '@/lib/api/with-api-envelope';
import { unauthorized, sessionRequired } from '@/lib/admin/admin-responses';
import { verifyAdminAuth } from '@/lib/auth/verify-admin';
import { writeAdminAudit } from '@/lib/admin/admin-audit';
import {
  loadAllConfigs,
  applyConfigUpdate,
  checkTextSetting,
  ConfigUpdatePayloadSchema,
  ConfigValueRefusedError,
  TEXT_SETTING_KEYS,
} from '@/lib/admin/control-panel';
import { getStripeClient } from '@/lib/stripe/client';
import { PLAN_KEYS } from '@/lib/entitlements';
import { PLAN_AMOUNT_KEYS, PLAN_PRICE_KEYS, readPlanPriceIds, stripePriceMismatch, type PlanPriceIds } from '@/lib/stripe/parcel-plans';

// Prevent Next.js and any CDN/proxy from caching admin config responses.
// Config data must always reflect the current DB state — staleness is unsafe.
export const dynamic = 'force-dynamic';
export const fetchCache = 'force-no-store';

const NO_CACHE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
  'Pragma': 'no-cache',
  'Expires': '0',
} as const;

/**
 * GET /api/admin/control-panel/configs
 * Returns the complete current state of all control-panel tables.
 */
export const GET = withApiEnvelope(async function GET(request: NextRequest) {
  const adminCtx = await verifyAdminAuth(request);
  if (!adminCtx) return unauthorized();

  try {
    const config = await loadAllConfigs(pool);
    return NextResponse.json(
      { data: config, meta: { fetched_at: new Date().toISOString() } },
      { headers: NO_CACHE_HEADERS },
    );
  } catch (err) {
    logError('[control-panel/configs]', err, { event: 'get_configs_failed' });
    return NextResponse.json(
      { error: 'Failed to load configs', data: null, meta: null },
      { status: 500 },
    );
  }
});

/**
 * task-466 (MF-86 D-3 c, ~/Buildo-scratch/mcfrontend/MF-86/plan.md:157-158: "A check compares the stored amount with the Stripe Price and fails
 * loudly on a mismatch"; PLAN-466-v1 section 4 B1). For each NON-BLANK plan amount in the save: one stripe.prices.retrieve of that plan's id (the
 * id carried in this save, else the stored id), outside any lock and before the audit write. Refused (ConfigValueRefusedError, the 400 below)
 * unless the price is active, CAD, monthly and the same amount; a Stripe error (not configured, unreachable, timed out at the SDK's own default)
 * is logged and refused as "could not be checked", nothing saved. An id-only save and a clear never reach Stripe. The check runs at save only:
 * the page never reads Stripe (D-3 c), so a later edit of the price in Stripe is seen when the amount is saved again.
 */
async function checkPlanAmountsWithStripe(items: ReadonlyArray<{ key: string; jsonValue?: unknown }>): Promise<void> {
  const inSave = new Map<string, string>();
  for (const lv of items) if (TEXT_SETTING_KEYS.has(lv.key) && typeof lv.jsonValue === 'string') inSave.set(lv.key, lv.jsonValue.trim());
  const checks = PLAN_KEYS.flatMap((plan) => {
    const amount = inSave.get(PLAN_AMOUNT_KEYS[plan]);
    return amount === undefined || amount === '' ? [] : [{ plan, amountKey: PLAN_AMOUNT_KEYS[plan], amount, idInSave: inSave.get(PLAN_PRICE_KEYS[plan]) }];
  });
  if (checks.length === 0) return;
  let storedIds: PlanPriceIds | null = null;
  for (const c of checks) {
    if (c.idInSave === undefined && storedIds === null) storedIds = await readPlanPriceIds(pool);
    const id = c.idInSave ?? storedIds?.[c.plan] ?? '';
    // applyConfigUpdate refuses this pair again inside its transaction (the second guard, for callers that skip this route).
    if (id === '') throw new ConfigValueRefusedError(c.amountKey, `set ${PLAN_PRICE_KEYS[c.plan]} first (an amount is saved with its plan's price id)`);
    let price: Awaited<ReturnType<ReturnType<typeof getStripeClient>['prices']['retrieve']>>;
    try {
      price = await getStripeClient().prices.retrieve(id);
    } catch (err) {
      logError('[control-panel/configs]', err, { event: 'plan_amount_stripe_check_failed', key: c.amountKey });
      throw new ConfigValueRefusedError(c.amountKey, 'could not be checked with Stripe; nothing was saved, try again later');
    }
    const reason = stripePriceMismatch(price, c.amount);
    if (reason) throw new ConfigValueRefusedError(c.amountKey, reason);
  }
}

/**
 * PUT /api/admin/control-panel/configs
 * Validates a diff payload with Zod, then applies it inside a transaction.
 * Returns 400 on validation failure (a refused text-setting value answers 400 "<key>: <reason>", task-71),
 * 500 on DB error.
 */
export const PUT = withApiEnvelope(async function PUT(request: NextRequest) {
  const adminCtx = await verifyAdminAuth(request);
  if (!adminCtx) return unauthorized();
  if (adminCtx.authMethod !== 'session') return sessionRequired(adminCtx, '/api/admin/control-panel/configs');

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const parsed = ConfigUpdatePayloadSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    const fieldPath = firstIssue?.path.join('.') ?? 'unknown';
    const message = `${fieldPath}: ${firstIssue?.message ?? 'Invalid value'}`;
    return NextResponse.json(
      { error: message, details: parsed.error.flatten() },
      { status: 400 },
    );
  }

  // task-71 (MF-87): a text-setting value is checked before the audit write and before any database work, so a
  // pasted secret or product id is refused with no row written. applyConfigUpdate checks it again inside its
  // transaction (the second guard, for callers that skip this route).
  for (const lv of parsed.data.logicVariables ?? []) {
    if (!TEXT_SETTING_KEYS.has(lv.key)) continue;
    const reason = checkTextSetting(lv.key, lv.jsonValue);
    if (reason) {
      return NextResponse.json({ error: `${lv.key}: ${reason}`, data: null, meta: null }, { status: 400 });
    }
  }

  try {
    // task-466: the plan amount check against Stripe, before the audit write (a refused amount writes no row).
    await checkPlanAmountsWithStripe(parsed.data.logicVariables ?? []);

    // Audit BEFORE the apply. `applyConfigUpdate` opens and owns its OWN
    // transaction (`pool.connect()` + BEGIN inside control-panel.ts), so the
    // audit row cannot be enclosed by it without changing that module — out
    // of this WF3's boundary. Writing first keeps the failure direction safe:
    // a recorded intent with no mutation, never a mutation with no record.
    await writeAdminAudit(
      {
        adminUid: adminCtx.uid,
        action: 'control_panel_config_update',
        targetUid: null,
        newValue: {
          logic_variable_keys: parsed.data.logicVariables?.map((lv) => lv.key) ?? [],
          section_keys: Object.keys(parsed.data).filter((k) => k !== 'logicVariables'),
        },
        reason: 'Admin applied a control-panel config diff',
      },
      pool,
    );

    const rowsUpdated = await applyConfigUpdate(pool, parsed.data);
    return NextResponse.json(
      {
        data: { rows_updated: rowsUpdated },
        error: null,
        meta: { updated_at: new Date().toISOString() },
      },
      { headers: NO_CACHE_HEADERS },
    );
  } catch (err) {
    // A value refused inside the transaction (the second text check, the price-to-product map) is the admin's
    // to fix: 400 with "<key>: <reason>", nothing written (rolled back). Every other throw stays the fixed 500.
    if (err instanceof ConfigValueRefusedError) {
      return NextResponse.json({ error: err.message, data: null, meta: null }, { status: 400 });
    }
    logError('[control-panel/configs]', err, { event: 'apply_config_failed' });
    return NextResponse.json(
      { error: 'Failed to apply config changes', data: null, meta: null },
      { status: 500 },
    );
  }
});
