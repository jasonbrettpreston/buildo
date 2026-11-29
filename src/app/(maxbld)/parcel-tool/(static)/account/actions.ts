'use server';

// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md §11b.7 W8 ("Manage plan opens the Stripe portal directly"),
//            docs/specs/02-web-admin/20_stripe_web_checkout.md (dated note 2026-11-28: the portal flow),
//            docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-31 (a mount file holds no display text), FE-36, FE-60.
//
// task-468 (MF-52 · McWeb card 8; PLAN-468-v1 B4) · the three billing posts of the web Account page (the act forms manage_plan, payment_methods,
// invoices). Thin wrappers over openParcelPortal (subscribe/actions.ts; its lib holds the logic, the session and the refusals): each passes its
// closed flow (Manage plan and Invoices the portal home, Payment methods Stripe's card-update flow; Stripe has no invoices-only page) and reads no
// form field. On a portal url openParcelPortal redirects; on a returned closed code the page is shown again with that code
// (/account?error=<CODE>, NOT_SIGNED_IN to sign-in with /account as the return path). The redirect is last, outside any try/catch.
import { redirect } from 'next/navigation';
import { openParcelPortal } from '@/app/(maxbld)/parcel-tool/subscribe/actions';
import { LOGIN_TO_ACCOUNT } from '@/lib/surfaces/maxbld-account';
import type { PortalErrorCode } from '@/lib/stripe/parcel-checkout';

const backTo = (code: PortalErrorCode): string => (code === 'NOT_SIGNED_IN' ? LOGIN_TO_ACCOUNT : `/account?error=${code}`);

/** Manage plan: the portal home (plan change and cancel, under the saved portal configuration). */
export async function managePlan(): Promise<void> {
  const result = await openParcelPortal('home');
  redirect(backTo(result.error));
}

/** Payment methods: Stripe's card-update flow. */
export async function paymentMethods(): Promise<void> {
  const result = await openParcelPortal('payment_method_update');
  redirect(backTo(result.error));
}

/** Invoices: the portal home, where Stripe lists the invoices. */
export async function invoices(): Promise<void> {
  const result = await openParcelPortal('home');
  redirect(backTo(result.error));
}
