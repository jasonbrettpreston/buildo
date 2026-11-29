// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md 11b (mount file), 11b.7 W8 (/account; dated note 2026-11-28, MF-52),
//            docs/specs/02-web-admin/33_web_admin_engineering_protocol.md section 8 (a server page gates itself first),
//            docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-31 (a mount file holds no display text), FE-37, FE-60.
//
// task-468 (MF-52 · McWeb card 8) · the MaxBLD web Account page (mount file of web_account, archetype STATIC, Daylight). Signed in only: maxbld.ca
// /account is an authenticated host-table row rewritten here (src/lib/auth/host-policy.ts). The session is read first and then the terms
// (accountSession: a signed-out visitor goes to sign-in with /account as the return path; a person with no recorded terms to the terms step, so
// billing is never reachable before terms, MF-46 D-2 b). It does not call the plan gate: a person with no plan sees the no-plan state. The state and
// values come from the server (maxbld-account.ts); ?error= is used only when it is one of the closed codes. Log out and the three billing buttons
// post to their server actions. In the (static) group, so a failure reaches the plain pages' error boundary. Per user, never cached.
import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { StaticBinding, staticWebTree } from '@/components/surfaces/web/StaticBinding';
import { pool } from '@/lib/db/client';
import { maxbldKeepAccountAction, maxbldSignOutAction } from '@/lib/supabase/maxbld-actions';
import { ACCOUNT, accountSession, readAccount, readSessionEmail } from '@/lib/surfaces/maxbld-account';
import { staticTitle } from '@/lib/surfaces/maxbld-static';
import { invoices, managePlan, paymentMethods } from './actions';

export const metadata: Metadata = { title: staticTitle(ACCOUNT, 'hit') };
export const dynamic = 'force-dynamic';

export default async function MaxbldAccountPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const session = await accountSession(pool);
  if ('redirect' in session) redirect(session.redirect);
  const [{ error }, email] = await Promise.all([searchParams, readSessionEmail()]);
  const served = await readAccount(pool, session.uid, email, error);
  if ('redirect' in served) redirect(served.redirect);
  return <StaticBinding tree={staticWebTree(served.page)} content={served.content} values={served.values} actions={{ signOut: maxbldSignOutAction, managePlan, paymentMethods, invoices, keepAccount: maxbldKeepAccountAction }} />;
}
