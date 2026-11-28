// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md 11b (mount file), 11b.7 W3 (/subscribe/success; dated note 2026-11-28, MF-86),
//            docs/specs/02-web-admin/33_web_admin_engineering_protocol.md section 8 (a server page gates itself first),
//            docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-31, FE-37, FE-59.
//
// task-466 (MF-86 · McWeb card 7; RR-0496, RR-0541 Q3) · the page after checkout (mount file of web_checkout_success, archetype STATIC, Daylight):
// Stripe's success_url. It reads NOTHING from the URL (no session id is put in the return address): the state comes from the stored row only, so
// opening it by hand shows the stored truth; before the webhook has stored the row it shows the confirming state with Check again. Its main line
// directs the buyer to the app. Signed in only (an authenticated host-table row); per user, never cached.
import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { StaticBinding, staticWebTree } from '@/components/surfaces/web/StaticBinding';
import { sessionUid } from '@/lib/auth/require-parcel-tool-page';
import { pool } from '@/lib/db/client';
import { staticTitle } from '@/lib/surfaces/maxbld-static';
import { LOGIN_TO_SUCCESS, readSuccess, SUCCESS } from '@/lib/surfaces/maxbld-subscribe';

export const metadata: Metadata = { title: staticTitle(SUCCESS, 'hit') };
export const dynamic = 'force-dynamic';

export default async function MaxbldCheckoutSuccessPage() {
  const uid = await sessionUid();
  if (!uid) redirect(LOGIN_TO_SUCCESS);
  const served = await readSuccess(pool, uid);
  return <StaticBinding tree={staticWebTree(served.page)} content={served.content} values={served.values} />;
}
