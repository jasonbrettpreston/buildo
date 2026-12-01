// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md 11b (mount file), 11b.7 W8 (/account); docs/specs/03-mobile/96_mobile_subscription.md
//            section 10 (the 30-day window); docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-31 (a mount file holds no display text),
//            FE-60 (the act form buttons).
//
// task-474 (MF-100 · McWeb card 9; PLAN-474-v1 Group D, D3; RR-0546 "1 yes and add teh account delete") · the web delete page (mount file of
// web_account_delete, states static and error, archetype STATIC, Daylight). Signed in only: maxbld.ca /account/delete is an authenticated host-table
// row rewritten here (src/lib/auth/host-policy.ts). The session and the terms are read first (accountSession, as the Account page); a person already
// pending deletion is sent to /account (its Keep). Delete posts to its server action; Keep my account is a link back to Account. In the (static)
// group, so a failed read reaches the plain pages' error boundary. Per user, never cached.
import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { StaticBinding, staticWebTree } from '@/components/surfaces/web/StaticBinding';
import { pool } from '@/lib/db/client';
import { maxbldDeleteAccountAction } from '@/lib/supabase/maxbld-actions';
import { ACCOUNT_DELETE, accountSession, readAccountDelete } from '@/lib/surfaces/maxbld-account';
import { staticTitle } from '@/lib/surfaces/maxbld-static';

export const metadata: Metadata = { title: staticTitle(ACCOUNT_DELETE, 'static') };
export const dynamic = 'force-dynamic';

export default async function MaxbldAccountDeletePage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const session = await accountSession(pool);
  if ('redirect' in session) redirect(session.redirect);
  const { error } = await searchParams;
  const served = await readAccountDelete(pool, session.uid, error);
  if ('redirect' in served) redirect(served.redirect);
  return <StaticBinding tree={staticWebTree(served.page)} content={served.content} actions={{ deleteAccount: maxbldDeleteAccountAction }} />;
}
