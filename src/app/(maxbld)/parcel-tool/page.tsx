// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md 11b (mount file), 11b.7 W4/W5, 11b.3 dated note 2026-11-11 (MF-44),
//            11b.7 W3 dated note 2026-11-28 (MF-86: Sign in -> Checkout when there is no plan yet),
//            docs/specs/02-web-admin/33_web_admin_engineering_protocol.md section 8 (dated note 2026-11-09: a server page gates itself first).
//
// MF-44 · the MaxBLD web search page (mount file of mobile_parcel_search, web target). Gate first (signed in; parcel_tool plan), then the client
// mount: the idle page for a plan holder. Per-user, never cached.
// Dated 2026-11-28 (task-466, MF-86 · McWeb card 7; PLAN-466-v1 B5; RR-0501 "for McWeb also need to include wiring here"; RR-0312 (b) a no-plan
// page with a way to sign up, put off by RR-0454 item 4 until the buying work, which is this card; RR-0523 Q2 "it belongs at the front door"):
// a signed-in person with no plan (the dev sentinel included: it is never entitled) is sent to the plans page /subscribe, which does not call this
// gate (no loop). Prior text: "the descriptor's own unauthorized state otherwise"; WEB_UNAUTHORIZED_SITUATION and its goldens stay in
// maxbld-web.ts (the parity target of the phone's no-plan screen), reachable by a direct render only.
import { redirect } from 'next/navigation';
import { requireParcelToolPage } from '@/lib/auth/require-parcel-tool-page';
import { WEB_STATIC_SITUATION } from '@/lib/surfaces/maxbld-web';
import { PLANS_PATH } from '@/lib/surfaces/maxbld-subscribe';
import { SearchPageClient } from './SearchPageClient';

export const dynamic = 'force-dynamic';

export default async function MaxbldSearchPage() {
  const { entitled } = await requireParcelToolPage();
  if (!entitled) redirect(PLANS_PATH);
  return <SearchPageClient situation={WEB_STATIC_SITUATION} />;
}
