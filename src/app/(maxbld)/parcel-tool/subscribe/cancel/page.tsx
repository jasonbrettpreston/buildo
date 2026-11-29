// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md 11b (mount file), 11b.7 W3 (/subscribe/cancel; dated note 2026-11-28, MF-86),
//            docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-31, FE-59.
//
// task-466 (MF-86 · McWeb card 7) · the cancel page (mount file of web_checkout_cancel, archetype STATIC, Daylight): Stripe's cancel_url. Nothing is
// read and nothing is written; Back to plans leads to /subscribe. Signed in only (an authenticated host-table row); never cached.
import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { StaticBinding, staticWebTree } from '@/components/surfaces/web/StaticBinding';
import { sessionUid } from '@/lib/auth/require-parcel-tool-page';
import { staticTitle } from '@/lib/surfaces/maxbld-static';
import { CANCEL, cancelPage, LOGIN_TO_CANCEL } from '@/lib/surfaces/maxbld-subscribe';

export const metadata: Metadata = { title: staticTitle(CANCEL, 'static') };
export const dynamic = 'force-dynamic';

export default async function MaxbldCheckoutCancelPage() {
  const uid = await sessionUid();
  if (!uid) redirect(LOGIN_TO_CANCEL);
  const served = cancelPage();
  return <StaticBinding tree={staticWebTree(served.page)} content={served.content} values={served.values} />;
}
