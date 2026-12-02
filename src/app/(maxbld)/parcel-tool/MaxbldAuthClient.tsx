'use client';
// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md 11b.3 (`web_login`, shared and declared), 11b.7 W2, 0b item 11
//            (navigation is a route: a completed sign-in moves by router.push after the action).
//
// MF-46 · the client mount of the MaxBLD sign-in routes: the shared LoginForm with its MaxBLD variant (content from maxbld-auth.ts).
// task-476 (MF-105; dated 2026-12-01): the route state (initialAuthState) is passed on; the form is keyed by mode and state, so a move between
// /reset-password?state=expired and /reset-password starts a fresh form.
import { useRouter } from 'next/navigation';
import { LoginForm, type LoginVariant } from '@/components/auth/LoginForm';
import { AUTH_TEXT, type AuthInitial } from '@/lib/surfaces/maxbld-auth';

export function MaxbldAuthClient({ mode, afterSignIn, initial }: { mode: LoginVariant['mode']; afterSignIn: string; initial?: AuthInitial | undefined }) {
  const router = useRouter();
  return <LoginForm key={`${mode}:${initial ?? ''}`} variant={{ mode, text: AUTH_TEXT, afterSignIn, initial }} onSuccess={() => router.push(afterSignIn)} />;
}
