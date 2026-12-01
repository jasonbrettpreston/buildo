'use server';

// SPEC LINK: docs/specs/02-web-admin/20_stripe_web_checkout.md §3 (dated note 2026-11-14, MF-47),
//            docs/specs/02-web-admin/126_maxbld_surface_standard.md §11b.1 (the product gates are per-feature code),
//            docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-31 (a mount file holds no display text: these return closed codes only).
//
// MF-47 · the two MaxBLD server actions: start a checkout for a plan, open the Customer Portal. Thin wrappers over src/lib/stripe/parcel-checkout.ts
// (all the logic and its tests live there): the session from the verified cookie (never a request value), the closed result code returned, and
// redirect() called LAST, outside every try/catch (it throws NEXT_REDIRECT). The plan key arrives from the client, so it is coerced to a string and
// validated in the lib.
// task-466 (MF-86 · McWeb card 7; dated 2026-11-28): choosePlan is the plans page's form action (the plan action of the static page contract,
// D-1 a). It reads the closed plan key from the form only (never the Host, never another field), starts checkout and, on a returned closed code,
// redirects to /subscribe?error=<CODE> (NOT_SIGNED_IN to sign-in with /subscribe as the return path); the redirect is last, outside any try/catch.
// The framework's server-action origin check applies.
import { redirect } from 'next/navigation';
import { sessionUid } from '@/lib/auth/require-parcel-tool-page';
import { logError } from '@/lib/logger';
import { SIGNUP_TO_PLANS } from '@/lib/surfaces/maxbld-subscribe';
import {
  createParcelCheckout,
  createParcelPortal,
  portalFlowOf,
  type CheckoutErrorCode,
  type CheckoutResult,
  type PortalErrorCode,
  type PortalFlow,
  type PortalResult,
} from '@/lib/stripe/parcel-checkout';

const TAG = '[maxbld/subscribe-actions]';

/** Starts the Stripe-hosted checkout for `planKey` ('basic' | 'pro'); returns a closed error code, or never returns (redirects). */
export async function startParcelCheckout(planKey: string): Promise<{ error: CheckoutErrorCode }> {
  let result: CheckoutResult;
  try {
    result = await createParcelCheckout(await sessionUid(), String(planKey));
  } catch (cause) {
    logError(TAG, cause, { event: 'checkout_action_failed' });
    return { error: 'TRY_AGAIN' };
  }
  if ('error' in result) return result;
  redirect(result.url);
}

/** The plans page's form action: the closed plan key from the form; a returned code redirects to the plans page with that code. */
export async function choosePlan(form: FormData): Promise<void> {
  const plan = form.get('plan');
  const result = await startParcelCheckout(typeof plan === 'string' ? plan : '');
  // task-474 session 15 (dated 2026-11-30; RR-0586 item 2, RR-0594): signed out the plan button goes to create account with the plans as the return path (prior LOGIN_TO_PLANS); nothing is created.
  redirect(result.error === 'NOT_SIGNED_IN' ? SIGNUP_TO_PLANS : `/subscribe?error=${result.error}`);
}

/** Opens the MaxBLD Customer Portal on a closed flow (task-468: 'home' or 'payment_method_update'; any other value is 'home'); returns a
 *  closed error code, or never returns (redirects). */
export async function openParcelPortal(flow: PortalFlow = 'home'): Promise<{ error: PortalErrorCode }> {
  let result: PortalResult;
  try {
    result = await createParcelPortal(await sessionUid(), portalFlowOf(flow));
  } catch (cause) {
    logError(TAG, cause, { event: 'portal_action_failed' });
    return { error: 'UNEXPECTED' };
  }
  if ('error' in result) return result;
  redirect(result.url);
}
