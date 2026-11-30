// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md 11b (mount file), 11b.7 W3 (/subscribe; dated note 2026-11-28, MF-86),
//            docs/specs/02-web-admin/33_web_admin_engineering_protocol.md section 8 (a server page gates itself first),
//            docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-31 (a mount file holds no display text), FE-37, FE-59.
//
// task-474 session 15 (dated 2026-11-30; RR-0586 item 2, RR-0594): the page is public now: maxbld.ca /subscribe is a public row and a signed-out visitor sees the signed-out state (web_plans static);
// the sentences below about signed in only and the sign-in redirect are the prior text.
// task-466 (MF-86 · McWeb card 7) · the MaxBLD plans page (mount file of web_plans, archetype STATIC, Daylight). Signed in only: maxbld.ca /subscribe
// is an authenticated host-table row rewritten here (src/lib/auth/host-policy.ts); the session is read first (a signed-out visitor goes to sign-in
// with this page as the return path). It does not call the entitlement gate: a plan holder sees "You already have a plan", never a redirect, so the
// search page can send a person with no plan here without a loop. The state and values come from the server (maxbld-subscribe.ts); ?error= is
// used only when it is one of the nine closed checkout codes. The plan buttons post the closed plan key to choosePlan. Per user, never cached.
import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { StaticBinding, staticWebTree } from '@/components/surfaces/web/StaticBinding';
import { sessionUid } from '@/lib/auth/require-parcel-tool-page';
import { pool } from '@/lib/db/client';
import { staticTitle } from '@/lib/surfaces/maxbld-static';
import { PLANS, readPlans } from '@/lib/surfaces/maxbld-subscribe';
import { choosePlan } from './actions';

export const metadata: Metadata = { title: staticTitle(PLANS, 'empty') };
export const dynamic = 'force-dynamic';

export default async function MaxbldPlansPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  // task-474 session 15 (dated 2026-11-30; RR-0586 item 2, RR-0594): public; signed out it renders the signed-out state (prior: a signed-out visitor was redirected to sign-in).
  const uid = await sessionUid();
  const { error } = await searchParams;
  const served = await readPlans(pool, uid ?? null, error);
  if ('redirect' in served) redirect(served.redirect);
  return <StaticBinding tree={staticWebTree(served.page)} content={served.content} values={served.values} actions={{ choosePlan }} />;
}
