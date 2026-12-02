// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md 11b.3 (`web_login`), 11b.7 W2; plan ~/Buildo-scratch/mcfrontend/MF-46/plan.v1.md §3.2.
//
// MF-46 · maxbld.ca /login (host table row; the visitor never sees this internal path). The shared sign-in screen, MaxBLD variant, mode "login".
import { maxbldAfterSignIn } from '@/lib/auth/maxbld-after-sign-in';
import { initialAuthState } from '@/lib/surfaces/maxbld-auth';
import { MaxbldAuthClient } from '../MaxbldAuthClient';

export const dynamic = 'force-dynamic';

export default async function MaxbldAuthPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { redirect, state } = await searchParams;
  // task-476: /login?state=unconfirmed opens with the "Confirm your email first." banner (Send a new link on Link expired, RR-0661 Q1).
  return <MaxbldAuthClient mode="login" afterSignIn={maxbldAfterSignIn(redirect)} initial={initialAuthState('login', state, false)} />;
}
