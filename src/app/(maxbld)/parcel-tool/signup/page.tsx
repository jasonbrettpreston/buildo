// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md 11b.3 (`web_login`), 11b.7 W2; plan ~/Buildo-scratch/mcfrontend/MF-46/plan.v1.md §3.2.
//
// MF-46 · maxbld.ca /signup (host table row; the visitor never sees this internal path). The shared sign-in screen, MaxBLD variant, mode "signup".
import { maxbldAfterSignIn } from '@/lib/auth/maxbld-after-sign-in';
import { initialAuthState } from '@/lib/surfaces/maxbld-auth';
import { createClient } from '@/lib/supabase/server';
import { logError } from '@/lib/logger';
import { MaxbldAuthClient } from '../MaxbldAuthClient';

/** task-476 (fold 16): Email confirmed is shown only with a session; the page reads it only for that state (getUser, revocation-checked). */
async function signedIn(): Promise<boolean> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.getUser();
    return !error && data.user !== null;
  } catch (err) {
    logError('[maxbld/signup-page]', err, { stage: 'session' });
    return false;
  }
}

export const dynamic = 'force-dynamic';

export default async function MaxbldAuthPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { redirect, state } = await searchParams;
  // task-476: /signup?state=confirmed (the confirm link, with a session) is Email confirmed; /signup?state=expired is Link expired.
  const initial = initialAuthState('signup', state, state === 'confirmed' && (await signedIn()));
  return <MaxbldAuthClient mode="signup" afterSignIn={maxbldAfterSignIn(redirect)} initial={initial} />;
}
