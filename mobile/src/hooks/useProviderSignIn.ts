// SPEC LINK: docs/specs/03-mobile/93_mobile_auth.md §2.3 (nonce), §3.2 Account Linking, §4 Account Linking Bottom Sheet, §5 Step 1 and Step 4
// Dated 2026-11-30 (task-479, PLAN-479-phone-now commit 6; RR-0582, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3006, operator,
// verbatim: "They should follow or be exactly the same are the MAxBLD Small Pages"): Small Pages v8 draws Continue with Google and Continue with
// Apple on Log in and on Create account, so the two handlers, the account-linking state, the linking sheet's ref and the one in-flight guard moved
// here from sign-in.tsx, unchanged, and both pages mount AccountLinkingSheet from this hook. Named reason for a new file: two pages cannot share
// the handlers any other way, and this is the smallest form that keeps Spec 93 §3.2 (the pending identity, the expected-email fence, linkIdentity
// after the original sign-in). The page passes its own busy flags (email, phone, code) and its error line in.
import { useState, useRef, useEffect, useCallback } from 'react';
import * as Haptics from 'expo-haptics';
import * as AppleAuthentication from 'expo-apple-authentication';
import {
  GoogleSignin,
  isSuccessResponse,
  isErrorWithCode,
  statusCodes,
} from '@react-native-google-signin/google-signin';
import * as Sentry from '@sentry/react-native';
import { prepareAppleNonce } from '@/lib/appleAuth';
import { emailFromIdToken } from '@/lib/jwtClaims';
import { supabase } from '@/lib/supabase';
import { track } from '@/lib/analytics';
import { mapSupabaseError, isAccountLinkingError } from '@/lib/supabaseErrors';
import type { AccountLinkingSheetRef } from '@/components/auth/AccountLinkingSheet';

// The provider identity captured from an `email_exists` rejection, replayed
// through `supabase.auth.linkIdentity({ provider, token, nonce })` after the
// user re-authenticates with their original method (Spec 93 §3.2 native
// ID-token linking path). Replaces the Firebase `pendingCredential` object.
export interface PendingIdentity {
  provider: 'google' | 'apple';
  token: string;
  /** Raw nonce for Apple tokens (the token embeds SHA-256(rawNonce)); absent for Google — see P2-F3.1 note below. */
  nonce?: string;
}

// Native Google Sign-In config (Spec 93 §5 Step 4): webClientId is the
// Supabase-dashboard Google provider's WEB client ID — required for the
// idToken audience GoTrue verifies. Configure once at module load (task-479
// commit 6: here, since Log in and Create account both show Google).
GoogleSignin.configure({
  webClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID ?? '',
  iosClientId: process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID,
});

interface UseProviderSignInOptions {
  /** The page's own in-flight flags (email, phone, code) — one mutex with Apple and Google. */
  pageBusy: boolean;
  /** The page's error line. */
  setErrorMessage: (message: string) => void;
}

export function useProviderSignIn({ pageBusy, setErrorMessage }: UseProviderSignInOptions) {
  // Per-method loading flags so the right button shows a spinner without
  // disabling the whole stack.
  const [appleLoading, setAppleLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  // Account linking state (Spec 93 §3.2 — Manual Linking). The sheet copy
  // names ONLY the attempted method (P2-G7): Supabase has no
  // fetchSignInMethodsForEmail equivalent by design (anti-enumeration).
  const [linkingNewMethod, setLinkingNewMethod] = useState('');
  const [pendingIdentity, setPendingIdentity] = useState<PendingIdentity | null>(null);
  // The email that produced the linking conflict (when the provider response
  // exposes it). Used to verify that the just-completed sign-in matches the
  // account we expect to link to — prevents linking a Google/Apple identity
  // to an unrelated user's session if the user dismisses the linking sheet
  // and signs in elsewhere. (Fence preserved from the Firebase version.)
  const [linkingExpectedEmail, setLinkingExpectedEmail] = useState('');
  const linkingSheetRef = useRef<AccountLinkingSheetRef>(null);

  // Tracks whether the component is still mounted so async sign-in flows
  // don't call setState on an unmounted component (React warning + memory
  // leak). Set to false in the cleanup of a setup effect.
  const isMountedRef = useRef(true);
  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  // Global "any auth method in flight" — used as a mutex so the user can't
  // start a second method while the first is pending and corrupt the
  // linkingNewMethod / pendingIdentity state.
  const isAuthenticating = appleLoading || googleLoading || pageBusy;

  // After a successful sign-in via the user's original method, attach any
  // pending identity captured from the prior `email_exists` rejection via
  // `supabase.auth.linkIdentity()` (Spec 93 §3.2). Without it, pending
  // identities are captured but never merged.
  //
  // Only links if the just-completed sign-in's email matches the email that
  // produced the linking error (when known). Without this guard, a user who
  // dismisses the sheet and signs in to an unrelated account would have the
  // pending identity attached to the wrong uuid.
  const linkPendingIdentity = useCallback(
    async (currentUser: { email?: string | null } | null) => {
      if (!pendingIdentity || !currentUser) return;
      if (!linkingExpectedEmail) {
        // Fail-safe (P2 output-panel fold): the expected email could not be
        // captured (provider withheld it AND the token carried no email
        // claim) — discard rather than link unguarded, else a sign-in to an
        // unrelated account would attach the pending identity to the wrong
        // uuid. The user stays signed in; the identity simply isn't merged.
        track('auth_account_link_failed', {
          new_method: linkingNewMethod || pendingIdentity.provider,
          code: 'expected_email_unknown',
        });
        setPendingIdentity(null);
        return;
      }
      if (currentUser.email?.toLowerCase() !== linkingExpectedEmail.toLowerCase()) {
        // Wrong account — discard the pending identity rather than attempt
        // a link GoTrue would reject.
        setPendingIdentity(null);
        setLinkingExpectedEmail('');
        return;
      }
      try {
        const { error } = await supabase.auth.linkIdentity({
          provider: pendingIdentity.provider,
          token: pendingIdentity.token,
          ...(pendingIdentity.nonce ? { nonce: pendingIdentity.nonce } : {}),
        });
        if (error) throw error;
        track('auth_account_link_completed', {
          new_method: linkingNewMethod || pendingIdentity.provider,
        });
      } catch (err) {
        // Linking failure is non-fatal — the user is still authenticated with
        // their existing method. Surface to telemetry so we can detect a
        // pattern of linking failures (often signals a provider config issue).
        // Token-never-in-logs: AuthError code/message only — never the
        // session/token object or the pending identity token.
        Sentry.captureException(err instanceof Error ? err : new Error(String(err)), {
          tags: { layer: 'auth', op: 'linkIdentity' },
        });
        track('auth_account_link_failed', {
          new_method: linkingNewMethod || pendingIdentity.provider,
          code: (err as { code?: string }).code ?? 'unknown',
        });
      } finally {
        setPendingIdentity(null);
        setLinkingExpectedEmail('');
      }
    },
    [pendingIdentity, linkingExpectedEmail, linkingNewMethod],
  );

  const handleAuthError = useCallback(
    async (
      err: unknown,
      attemptedMethod?: string,
      pending?: PendingIdentity,
      attemptedEmail?: string,
    ) => {
      const code = (err as { code?: string }).code;
      if (isAccountLinkingError(code)) {
        // Supabase deliberately cannot reveal WHICH provider owns this email
        // (anti-account-enumeration, Spec 93 §3.2/P2-G7) — the sheet copy
        // names only the attempted method and routes back to the sign-in
        // stack; the user picks their original method themselves.
        if (attemptedEmail) setLinkingExpectedEmail(attemptedEmail);
        if (pending) setPendingIdentity(pending);
        linkingSheetRef.current?.expand();
        track('auth_account_link_shown', {
          new_method: attemptedMethod ?? 'unknown',
        });
        return;
      }
      const message = mapSupabaseError(code);
      if (message) setErrorMessage(message);
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    },
    [setErrorMessage],
  );

  const handleAppleSignIn = useCallback(async () => {
    if (isAuthenticating) return;
    track('auth_method_attempted', { method: 'apple' });
    let identityToken: string | null = null;
    let rawNonceForLink: string | undefined;
    let appleEmail: string | undefined;
    try {
      setAppleLoading(true);
      setErrorMessage('');
      setLinkingNewMethod('Apple');
      // Nonce contract (Spec 93 §2.3): Apple receives the SHA-256 hash and
      // signs the identity token over it; Supabase receives the *raw* value
      // via signInWithIdToken({ nonce }) and recomputes the hash server-side
      // to verify it matches the token's nonce claim. Fresh pair per attempt.
      // The pure helper at mobile/src/lib/appleAuth.ts keeps the relationship
      // unit-testable per Spec 93 §10.
      const { rawNonce, hashedNonce } = await prepareAppleNonce();
      const credential = await AppleAuthentication.signInAsync({
        requestedScopes: [
          AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
          AppleAuthentication.AppleAuthenticationScope.EMAIL,
        ],
        nonce: hashedNonce,
      });
      identityToken = credential.identityToken;
      // credential.email is null on every sign-in after the first — fall back
      // to the identity token's own email claim so the linking guard in
      // linkPendingIdentity stays armed (P2 output-panel fold; jwtClaims.ts).
      appleEmail = credential.email ?? emailFromIdToken(identityToken);
      if (!identityToken) throw new Error('No identity token from Apple');
      rawNonceForLink = rawNonce;
      const { data, error } = await supabase.auth.signInWithIdToken({
        provider: 'apple',
        token: identityToken,
        nonce: rawNonce,
      });
      if (error) throw error;
      await linkPendingIdentity(data.user);
      track('auth_method_succeeded', { method: 'apple' });
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch (err: unknown) {
      // ERR_REQUEST_CANCELED fires when the user dismisses the Apple sheet —
      // not an error, just a no-op return (provider-SDK cancel, not a
      // Supabase error — Spec 93 §5 Step 1).
      if ((err as { code?: string }).code === 'ERR_REQUEST_CANCELED') return;
      track('auth_method_failed', { method: 'apple', code: (err as { code?: string }).code ?? 'unknown' });
      await handleAuthError(
        err,
        'apple',
        identityToken && rawNonceForLink
          ? { provider: 'apple', token: identityToken, nonce: rawNonceForLink }
          : undefined,
        appleEmail,
      );
    } finally {
      setAppleLoading(false);
    }
  }, [handleAuthError, linkPendingIdentity, isAuthenticating, setErrorMessage]);

  const handleGoogleSignIn = useCallback(async () => {
    if (isAuthenticating) return;
    track('auth_method_attempted', { method: 'google' });
    // NOTE (P2-F3.1 verification, 2026-07-19): custom nonce support is a PAID
    // "Universal" feature of @react-native-google-signin — the FREE Original
    // API pinned here (13.3.1) has no nonce parameter (`SignInParams` is
    // `{ loginHint?: string }` only), so the Google ID token carries no nonce
    // claim and NO nonce is passed to `signInWithIdToken` (passing one would
    // make GoTrue reject the token as a claim mismatch). This is the
    // Supabase-documented free-tier pattern; Apple keeps the full nonce
    // contract. The plan's Item 3 nonce-pair instruction assumed free-line
    // nonce support — that premise failed live verification; flagged for the
    // output-review panel.
    let googleIdToken: string | null = null;
    let googleEmail: string | undefined;
    try {
      setGoogleLoading(true);
      setErrorMessage('');
      setLinkingNewMethod('Google');
      await GoogleSignin.hasPlayServices();
      const response = await GoogleSignin.signIn();
      if (!isSuccessResponse(response)) {
        // User cancelled the native picker — no error message (same contract
        // as the old auth/popup-closed-by-user empty-string branch).
        return;
      }
      // Local variable holding GOOGLE's native ID token — unrelated to the
      // authStore `accessToken` field (P2-D3 rename); this value is an
      // identity assertion consumed once by signInWithIdToken, never stored.
      googleIdToken = response.data.idToken;
      googleEmail = response.data.user.email ?? undefined;
      if (!googleIdToken) {
        setErrorMessage('Google sign-in returned no token. Try again.');
        track('auth_method_failed', { method: 'google', code: 'no_id_token' });
        return;
      }
      const { data, error } = await supabase.auth.signInWithIdToken({
        provider: 'google',
        token: googleIdToken,
      });
      if (error) throw error;
      await linkPendingIdentity(data.user);
      track('auth_method_succeeded', { method: 'google' });
      if (isMountedRef.current) {
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
    } catch (err) {
      if (isErrorWithCode(err) && err.code === statusCodes.IN_PROGRESS) {
        // A previous native sign-in is still resolving — swallow, the
        // isAuthenticating mutex already blocks double-taps at the JS layer.
        return;
      }
      track('auth_method_failed', { method: 'google', code: (err as { code?: string }).code ?? 'unknown' });
      if (isMountedRef.current) {
        await handleAuthError(
          err,
          'google',
          googleIdToken ? { provider: 'google', token: googleIdToken } : undefined,
          googleEmail,
        );
      }
    } finally {
      if (isMountedRef.current) setGoogleLoading(false);
    }
  }, [handleAuthError, linkPendingIdentity, isAuthenticating, setErrorMessage]);

  const closeLinkingSheet = useCallback(() => linkingSheetRef.current?.close(), []);

  // The sheet both pages mount (`<AccountLinkingSheet {...linkingSheet} onLinkPress={...} />`); each page says where Back to log in goes.
  const linkingSheet = {
    ref: linkingSheetRef,
    newMethod: linkingNewMethod || 'this account',
    onDismiss: () => {
      // Don't clear pendingIdentity here — the user may dismiss the
      // sheet and continue signing in with their original method, at
      // which point linkPendingIdentity will pick it up. It's only
      // cleared after a successful link or a fresh auth attempt.
    },
  };

  return {
    appleLoading,
    googleLoading,
    isAuthenticating,
    setLinkingNewMethod,
    linkPendingIdentity,
    handleAuthError,
    handleAppleSignIn,
    handleGoogleSignIn,
    linkingSheet,
    closeLinkingSheet,
  };
}
