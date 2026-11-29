// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md 11b (mount file); docs/specs/03-mobile/96_mobile_subscription.md section 10;
//            docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-31 (a mount file holds no display text).
//
// task-474 (MF-100 · McWeb card 9; PLAN-474-v1 Group D, D3; RR-0548 Q3 A) · the public page after Delete (web_account_delete, state unauthorized: the closed state name of a signed-out visitor, surface.schema.json):
// "Account scheduled for deletion", the window sentence and Back to log in. The person is signed out at that moment, so it reads nothing per request
// and is drawn from the committed page row alone. maxbld.ca /account/deleted is a public host-table row rewritten here.
import type { Metadata } from 'next';
import { StaticBinding, staticWebTree } from '@/components/surfaces/web/StaticBinding';
import { staticPage, staticTitle } from '@/lib/surfaces/maxbld-static';

export const metadata: Metadata = { title: staticTitle('web_account_delete', 'unauthorized') };

export default function MaxbldAccountDeletedPage() {
  const { page, content } = staticPage('web_account_delete', 'unauthorized');
  return <StaticBinding tree={staticWebTree(page)} content={content} />;
}
