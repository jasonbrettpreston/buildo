// SPEC LINK: docs/specs/03-mobile/93_mobile_auth.md §4 Design, §5 Step 4
// Dated 2026-11-26 (task-271, McApp card 2, PLAN-271-v2 M9; RR-0524, MORNING-DECISIONS.md:2714, operator: "Why do we need a back button? Choice B is the
// user friendly one - we dont want alot of pages or buttons for users to push through agreed"): the Email and Password boxes are on the sign-in page
// itself, highest on the page, with no "Continue with Email" step and no Back; then the red error line, "or", Google, Apple (iPhone only) and the gated
// phone button. The content sits in React Native's own KeyboardAvoidingView and ScrollView so a small phone can scroll the error line and the providers
// into view; the sign-up link ends the scroll (no longer absolutely placed). The boxes, the button, the handler, the texts and every class are today's,
// moved, not restyled. Nav lock rows 15 and 16 are retired (their controls are gone).
// Dated 2026-11-30 (task-479, PLAN-479-phone-now commit 4; RR-0575 (b), MORNING-DECISIONS.md:2971 "UPdate the Sign-In Page to Dalylight mode - App- LOG
// IN"; RR-0582, :3006 "They should follow or be exactly the same are the MAxBLD Small Pages"; RR-0583, :3010): the page is Small Pages v8 login.html in
// Daylight, top aligned on the left axis: the two-tone lockup and Lot Intelligence, the title Log in, labelled boxes with Show, Forgot password? (the web
// reset page in the in-app sheet), Log in / Logging in…, the error on the left under the password box (the password clears, mock note A23), or, Continue
// with Google, Apple's own Continue button (iPhone only), New to MaxBLD? Create account, and the footer. Classes from src/constants/authPage.ts.
// Handlers, test ids and call order are unchanged. Departures: plan section 9B (D1 font, D3 Apple, D4 underline offset, D5 points, D6 focus border).
import {
  View,
  Text,
  Platform,
  Pressable,
  ActivityIndicator,
  TextInput,
  Keyboard,
  KeyboardAvoidingView,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState, useRef, useEffect, useCallback } from 'react';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import * as AppleAuthentication from 'expo-apple-authentication';
import {
  GoogleSignin,
  isSuccessResponse,
  isErrorWithCode,
  statusCodes,
} from '@react-native-google-signin/google-signin';
import { prepareAppleNonce } from '@/lib/appleAuth';
import { emailFromIdToken } from '@/lib/jwtClaims';
import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';
import * as Sentry from '@sentry/react-native';
import { supabase } from '@/lib/supabase';
import { track } from '@/lib/analytics';
import { mapSupabaseError, isAccountLinkingError } from '@/lib/supabaseErrors';
import { PHONE_AUTH_ENABLED } from '@/lib/featureFlags';
import { openMaxbldPage, openResetPassword } from '@/lib/maxbldHelp';
import { AUTH_COPY, AUTH_HEX, AUTH_PAGE, AUTH_SCREEN_STYLE, AUTH_SHADOW } from '@/constants/authPage';
import { GoogleSignInButton } from '@/components/auth/GoogleSignInButton';
import { PhoneInputField } from '@/components/auth/PhoneInputField';
import { OtpInputField } from '@/components/auth/OtpInputField';
import {
  AccountLinkingSheet,
  type AccountLinkingSheetRef,
} from '@/components/auth/AccountLinkingSheet';

type AuthMode = 'idle' | 'phone-input' | 'phone-otp'; // task-271 M9: 'email' removed (the boxes are on the page)

// The provider identity captured from an `email_exists` rejection, replayed
// through `supabase.auth.linkIdentity({ provider, token, nonce })` after the
// user re-authenticates with their original method (Spec 93 §3.2 native
// ID-token linking path). Replaces the Firebase `pendingCredential` object.
interface PendingIdentity {
  provider: 'google' | 'apple';
  token: string;
  /** Raw nonce for Apple tokens (the token embeds SHA-256(rawNonce)); absent for Google — see P2-F3.1 note below. */
  nonce?: string;
}

// Native Google Sign-In config (Spec 93 §5 Step 4): webClientId is the
// Supabase-dashboard Google provider's WEB client ID — required for the
// idToken audience GoTrue verifies. Configure once at module load;
// sign-up.tsx has no Google button so this stays sign-in-only.
GoogleSignin.configure({
  webClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID ?? '',
  iosClientId: process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID,
});

export default function SignInScreen() {
  const router = useRouter();
  const [mode, setMode] = useState<AuthMode>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');

  // Per-method loading flags so the right button shows a spinner without
  // disabling the whole stack.
  const [appleLoading, setAppleLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [emailLoading, setEmailLoading] = useState(false);
  const [phoneLoading, setPhoneLoading] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);

  // Email form state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  // task-479: the box look (focused: D6; bad after a failed email log in, login.html:301-302) and Show.
  const [focused, setFocused] = useState<'email' | 'password' | null>(null);
  const [fieldsBad, setFieldsBad] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Phone form state
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otpError, setOtpError] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);
  // Supabase `signInWithOtp({ phone })` returns NO confirmation handle
  // (P2-G6) — verification takes the phone number directly via
  // `verifyOtp({ phone, token, type: 'sms' })`, so the ref holds the E.164
  // string itself. Replaces the RNFirebase ConfirmationResult object.
  const pendingPhoneRef = useRef<string | null>(null);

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
  const phoneSheetRef = useRef<BottomSheet>(null);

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

  // Funnel telemetry — Spec 90 §11.
  useEffect(() => {
    track('auth_screen_viewed', { screen: 'sign-in' });
  }, []);

  // Global "any auth method in flight" — used as a mutex so the user can't
  // start a second method while the first is pending and corrupt the
  // linkingNewMethod / pendingIdentity state.
  const isAuthenticating =
    appleLoading || googleLoading || emailLoading || phoneLoading || otpLoading;

  // Resets all transient form state when switching between idle/email/phone
  // modes so a stale errorMessage or half-typed input doesn't leak between
  // the four sign-in flows.
  const resetTransientState = useCallback(() => {
    setErrorMessage('');
    setFieldsBad(false);
    setOtpError(false);
  }, []);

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
    [],
  );

  // Resend cooldown ticker (30s after each "Send code" press).
  useEffect(() => {
    if (resendCooldown <= 0) return;
    const id = setInterval(() => setResendCooldown((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, [resendCooldown]);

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
  }, [handleAuthError, linkPendingIdentity, isAuthenticating]);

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
  }, [handleAuthError, linkPendingIdentity, isAuthenticating]);

  const handleEmailSignIn = useCallback(async () => {
    // task-313 (PLAN-313-v1 M8; phone walk finding 7): close the keyboard first, so the error line under the form is not covered by it.
    Keyboard.dismiss();
    if (isAuthenticating) return;
    if (!email || !password) {
      setErrorMessage('Enter your email and password.');
      setFieldsBad(true);
      return;
    }
    track('auth_method_attempted', { method: 'email' });
    try {
      setEmailLoading(true);
      setErrorMessage('');
      setFieldsBad(false);
      setLinkingNewMethod('email');
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      await linkPendingIdentity(data.user);
      track('auth_method_succeeded', { method: 'email' });
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch (err) {
      track('auth_method_failed', { method: 'email', code: (err as { code?: string }).code ?? 'unknown' });
      // task-479 (login.html:301-302, mock note A23): both boxes red, the password clears, the email stays.
      setPassword('');
      setFieldsBad(true);
      await handleAuthError(err, 'email');
    } finally {
      setEmailLoading(false);
    }
  }, [email, password, handleAuthError, linkPendingIdentity, isAuthenticating]);

  const handleSendCode = useCallback(async () => {
    if (isAuthenticating) return;
    if (!phoneNumber || phoneNumber.length < 12) {
      setErrorMessage('Enter a complete phone number.');
      return;
    }
    track('auth_method_attempted', { method: 'phone' });
    try {
      setPhoneLoading(true);
      setErrorMessage('');
      setLinkingNewMethod('phone');
      // Supabase: no confirmation handle is returned (P2-G6) — hold the
      // phone number itself; verifyOtp takes it directly. Bot prevention is
      // GoTrue's SMS rate limits (over_sms_send_rate_limit), not Play
      // Integrity/APN (Spec 93 §6 — no device-attestation equivalent).
      const { error } = await supabase.auth.signInWithOtp({ phone: phoneNumber });
      if (error) throw error;
      pendingPhoneRef.current = phoneNumber;
      setMode('phone-otp');
      setResendCooldown(30);
    } catch (err) {
      track('auth_method_failed', { method: 'phone', code: (err as { code?: string }).code ?? 'unknown' });
      await handleAuthError(err, 'phone');
    } finally {
      setPhoneLoading(false);
    }
  }, [phoneNumber, handleAuthError, isAuthenticating]);

  const handleVerifyOtp = useCallback(
    async (code: string) => {
      try {
        setOtpLoading(true);
        setOtpError(false);
        setErrorMessage('');
        const phone = pendingPhoneRef.current;
        if (!phone) {
          // Defensive: no phone-auth session active (handleSendCode not
          // called or failed). Surface a clear error rather than null-deref.
          throw Object.assign(new Error('No phone-auth session active'), {
            code: 'otp_expired',
          });
        }
        const { data, error } = await supabase.auth.verifyOtp({
          phone,
          token: code,
          type: 'sms',
        });
        if (error) throw error;
        await linkPendingIdentity(data.user);
        track('auth_otp_verified');
        track('auth_method_succeeded', { method: 'phone' });
        Keyboard.dismiss();
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      } catch (err) {
        setOtpError(true);
        // Token-never-in-logs: only the error CODE reaches telemetry — never
        // the session object verifyOtp resolves with.
        track('auth_method_failed', { method: 'phone', code: (err as { code?: string }).code ?? 'unknown' });
        await handleAuthError(err, 'phone');
      } finally {
        setOtpLoading(false);
      }
    },
    [handleAuthError, linkPendingIdentity],
  );

  const handleBackToSignIn = useCallback(() => {
    // P2-G7: Supabase cannot name the existing method, so the sheet's primary
    // action returns the user to the standard sign-in stack — they pick their
    // original method themselves. After that sign-in resolves,
    // linkPendingIdentity (called from each handler) attaches the captured
    // identity.
    linkingSheetRef.current?.close();
    resetTransientState();
    setMode('idle');
  }, [resetTransientState]);

  const boxClass = (field: 'email' | 'password') =>
    fieldsBad ? AUTH_PAGE.boxBad : focused === field ? AUTH_PAGE.boxFocus : AUTH_PAGE.box;

  return (
    <SafeAreaView className={AUTH_PAGE.screen} testID="sign-in-screen">
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }} testID="sign-in-keyboard">
      <ScrollView contentContainerStyle={AUTH_SCREEN_STYLE} keyboardShouldPersistTaps="handled" testID="sign-in-scroll">
        {/* task-479 (RR-0583): the lockup, the same classes and place on Log in, Create account and Confirm (authPage.ts). One Text, so
            the Maestro wait for MaxBLD (auth.yaml) still finds it. */}
        <View className={AUTH_PAGE.lockup}>
          <Text className={AUTH_PAGE.wordmark} testID="auth-wordmark">
            {AUTH_COPY.wordmarkMax}
            <Text className={AUTH_PAGE.wordmarkBld} style={{ color: AUTH_HEX.wordmark }}>{AUTH_COPY.wordmarkBld}</Text>
          </Text>
          <Text className={AUTH_PAGE.tagline}>{AUTH_COPY.tagline}</Text>
        </View>

        <Text className={AUTH_PAGE.title} accessibilityRole="header">Log in</Text>

        {/* task-271 M9 (RR-0524 choice B): the boxes first; task-479: the form of login.html:265-270 */}
        {mode === 'idle' && (
          <View className={AUTH_PAGE.form}>
            <View className={AUTH_PAGE.field}>
              <Text className={AUTH_PAGE.label} nativeID="sign-in-email-label">Email</Text>
              <View className={boxClass('email')} testID="email-box">
                <TextInput
                  className={AUTH_PAGE.input}
                  placeholder="you@example.com"
                  placeholderTextColor={AUTH_HEX.placeholder}
                  selectionColor={AUTH_HEX.caret}
                  value={email}
                  onChangeText={setEmail}
                  onFocus={() => setFocused('email')}
                  onBlur={() => setFocused(null)}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoComplete="email"
                  textContentType="emailAddress"
                  accessibilityLabel="Email"
                  accessibilityLabelledBy="sign-in-email-label"
                  testID="email-input"
                />
              </View>
            </View>
            <View className={AUTH_PAGE.field}>
              <Text className={AUTH_PAGE.label} nativeID="sign-in-password-label">Password</Text>
              <View className={boxClass('password')} testID="password-box">
                <TextInput
                  className={AUTH_PAGE.input}
                  placeholder="Password"
                  placeholderTextColor={AUTH_HEX.placeholder}
                  selectionColor={AUTH_HEX.caret}
                  value={password}
                  onChangeText={setPassword}
                  onFocus={() => setFocused('password')}
                  onBlur={() => setFocused(null)}
                  secureTextEntry={!showPassword}
                  autoComplete="current-password"
                  textContentType="password"
                  accessibilityLabel="Password"
                  accessibilityLabelledBy="sign-in-password-label"
                  testID="password-input"
                />
                <Pressable
                  onPress={() => setShowPassword((v) => !v)}
                  className={AUTH_PAGE.show}
                  accessibilityRole="button"
                  accessibilityLabel={showPassword ? 'Hide password' : 'Show password'}
                  accessibilityState={{ selected: showPassword }}
                  testID="password-show"
                >
                  <Text className={AUTH_PAGE.showText} style={{ textDecorationColor: AUTH_HEX.underline }}>{showPassword ? 'Hide' : 'Show'}</Text>
                </Pressable>
              </View>
              {/* The error line: left, under the password box (login.html:302) */}
              {errorMessage.length > 0 && (
                <Text className={AUTH_PAGE.error} accessibilityRole="alert" testID="sign-in-error">{errorMessage}</Text>
              )}
            </View>
            <View className={AUTH_PAGE.forgotRow}>
              <Pressable
                onPress={() => { void openResetPassword(); }}
                className={AUTH_PAGE.link}
                accessibilityRole="link"
                accessibilityLabel="Forgot password?"
                testID="forgot-password-link"
              >
                <Text className={AUTH_PAGE.linkText} style={{ textDecorationColor: AUTH_HEX.underline }}>Forgot password?</Text>
              </Pressable>
            </View>
            <Pressable
              onPress={handleEmailSignIn}
              disabled={emailLoading}
              style={{ opacity: emailLoading ? 0.85 : 1, boxShadow: AUTH_SHADOW.primary }}
              className={AUTH_PAGE.primary}
              accessibilityRole="button"
              accessibilityLabel="Log in"
              accessibilityState={{ busy: emailLoading }}
              testID="email-submit"
            >
              <Text className={AUTH_PAGE.primaryText}>{emailLoading ? 'Logging in…' : 'Log in'}</Text>
            </Pressable>
          </View>
        )}

        {mode === 'idle' && (
          <>
            <View className={AUTH_PAGE.orRow}>
              <View className={AUTH_PAGE.orLine} testID="or-line" />
              <Text className={AUTH_PAGE.orText}>or</Text>
              <View className={AUTH_PAGE.orLine} testID="or-line" />
            </View>
            <View className={AUTH_PAGE.buttons}>
              <GoogleSignInButton
                onPress={handleGoogleSignIn}
                loading={googleLoading}
                label="Continue with Google"
              />
              {/* login.html:329 "Continue with Apple on iPhone only"; Apple's own button (Spec 93 :238, departure D3) */}
              {Platform.OS === 'ios' && (
                <AppleAuthentication.AppleAuthenticationButton
                  buttonType={AppleAuthentication.AppleAuthenticationButtonType.CONTINUE}
                  buttonStyle={AppleAuthentication.AppleAuthenticationButtonStyle.WHITE_OUTLINE}
                  cornerRadius={12}
                  style={{ width: '100%', height: 48 }}
                  onPress={handleAppleSignIn}
                />
              )}
              {/* D15 / P2-D1 entry point (a): phone-OTP is gated OFF. The flow
                  below (sheet, OTP, verifyOtp) stays fully wired — flipping
                  PHONE_AUTH_ENABLED re-enables it with no code archaeology. */}
              {PHONE_AUTH_ENABLED && (
                <Pressable
                  onPress={() => {
                    resetTransientState();
                    setMode('phone-input');
                    phoneSheetRef.current?.expand();
                  }}
                  style={{ boxShadow: AUTH_SHADOW.secondary }}
                  className={AUTH_PAGE.secondary}
                  accessibilityRole="button"
                  accessibilityLabel="Continue with Phone"
                  testID="phone-button"
                >
                  <Text className={AUTH_PAGE.secondaryText}>Continue with Phone</Text>
                </Pressable>
              )}
            </View>
          </>
        )}

        {/* The link to Create account (login.html:273; 44 px, engineering standards line 14) */}
        <View className={AUTH_PAGE.links}>
          <Text className={AUTH_PAGE.linksText}>New to MaxBLD?</Text>
          <Pressable
            onPress={() => router.push('/(auth)/sign-up')}
            testID="sign-up-link"
            accessibilityRole="button"
            accessibilityLabel="Create account"
            className="min-h-[44px] justify-center"
          >
            <Text className={AUTH_PAGE.linkText} style={{ textDecorationColor: AUTH_HEX.underline }}>Create account</Text>
          </Pressable>
        </View>

        {/* The footer (login.html:273): three web pages in the in-app sheet, then © MaxBLD */}
        <View className={AUTH_PAGE.foot}>
          <View className={AUTH_PAGE.footLinks}>
            {AUTH_COPY.footer.map((f) => (
              <Pressable
                key={f.page}
                onPress={() => { void openMaxbldPage(f.page); }}
                className={AUTH_PAGE.footLink}
                accessibilityRole="link"
                accessibilityLabel={f.label}
                testID={`auth-footer-${f.page}`}
              >
                <Text className={AUTH_PAGE.footLinkText}>{f.label}</Text>
              </Pressable>
            ))}
          </View>
          <Text className={AUTH_PAGE.footCopy}>{AUTH_COPY.copyright}</Text>
        </View>
      </ScrollView>
      </KeyboardAvoidingView>

      {/* Phone bottom sheet (gated off, D15), on white */}
      <BottomSheet
        ref={phoneSheetRef}
        index={-1}
        snapPoints={['55%']}
        enablePanDownToClose
        keyboardBehavior="interactive"
        backgroundStyle={{ backgroundColor: AUTH_HEX.sheet }}
        handleIndicatorStyle={{ backgroundColor: AUTH_HEX.sheetHandle }}
        onChange={(idx) => {
          if (idx === -1) {
            setMode('idle');
            pendingPhoneRef.current = null;
            setPhoneNumber('');
            resetTransientState();
          }
        }}
      >
        <BottomSheetView style={{ flex: 1, padding: 16 }}>
          {mode === 'phone-input' && (
            <>
              <Text className={AUTH_PAGE.sheetTitle}>Enter your phone number</Text>
              <Text className={AUTH_PAGE.sheetLead}>We&apos;ll text you a 6-digit code.</Text>
              <PhoneInputField
                value={phoneNumber}
                onChange={setPhoneNumber}
                editable={!phoneLoading}
              />
              <Pressable
                onPress={handleSendCode}
                disabled={phoneLoading}
                style={{ opacity: phoneLoading ? 0.85 : 1, boxShadow: AUTH_SHADOW.primary }}
                className={`${AUTH_PAGE.primary} mt-[16px]`}
                accessibilityRole="button"
                testID="send-code-button"
              >
                <Text className={AUTH_PAGE.primaryText}>{phoneLoading ? 'Sending…' : 'Send code'}</Text>
              </Pressable>
              {errorMessage.length > 0 && (
                <Text className={AUTH_PAGE.sheetError}>{errorMessage}</Text>
              )}
            </>
          )}
          {mode === 'phone-otp' && (
            <>
              <Text className={AUTH_PAGE.sheetTitle}>Enter the code</Text>
              <Text className={AUTH_PAGE.sheetLead}>Enter the 6-digit code sent to {phoneNumber}.</Text>
              <OtpInputField
                onComplete={handleVerifyOtp}
                onChange={() => {
                  // Clear the red error border the moment the user starts
                  // typing fresh digits per spec §4 OTP Entry.
                  if (otpError) setOtpError(false);
                }}
                errorMode={otpError}
                autoFocus
              />
              {otpLoading && (
                <View className="mt-[16px] items-start">
                  <ActivityIndicator size="small" color={AUTH_HEX.spinner} />
                </View>
              )}
              {errorMessage.length > 0 && (
                <Text className={AUTH_PAGE.sheetError}>{errorMessage}</Text>
              )}
              <View className="mt-[24px] items-start">
                {resendCooldown > 0 ? (
                  <Text className={AUTH_PAGE.sheetQuiet}>Resend in {resendCooldown}s</Text>
                ) : (
                  <Pressable
                    className={AUTH_PAGE.link}
                    onPress={() => {
                      // Re-trigger the SMS for the SAME phone number rather
                      // than dropping the user back to the input screen — the
                      // old reset path forced them to re-type their number.
                      track('auth_otp_resend_requested');
                      setOtpError(false);
                      setErrorMessage('');
                      void handleSendCode();
                    }}
                  >
                    <Text className={AUTH_PAGE.linksText}>
                      Didn&apos;t receive it? <Text className={AUTH_PAGE.linkText}>Resend</Text>
                    </Text>
                  </Pressable>
                )}
              </View>
            </>
          )}
        </BottomSheetView>
      </BottomSheet>

      {/* Account linking sheet */}
      <AccountLinkingSheet
        ref={linkingSheetRef}
        newMethod={linkingNewMethod || 'this account'}
        onLinkPress={handleBackToSignIn}
        onDismiss={() => {
          // Don't clear pendingIdentity here — the user may dismiss the
          // sheet and continue signing in with their original method, at
          // which point linkPendingIdentity will pick it up. It's only
          // cleared after a successful link or a fresh auth attempt.
        }}
      />
    </SafeAreaView>
  );
}
