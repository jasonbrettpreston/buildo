// SPEC LINK: docs/specs/03-mobile/93_mobile_auth.md §4 Email Sign-Up, §5 Step 5
//             (P2-D4 amendment — email confirmations ON + "check your email" state; dated notes 2026-11-30)
// Dated 2026-11-30 (task-479, PLAN-479-phone-now commit 5; RR-0582, MORNING-DECISIONS.md:3006 "They should follow or be exactly the same are the
// MAxBLD Small Pages"; RR-0583, :3010; RR-0594, :3064 "sounds good!"): the page is Small Pages v8 create-account.html in Daylight: the Log in lockup
// in the same place, Create your account and its lead, Full name, Email, Password with Show and the hint, the terms box (refuses unticked with the
// web's words, carried question Q1; records nothing: confirmations are ON so signUp returns no session, the record is task-474's server check),
// Create account / Creating account…, Already have an account? Log in, the footer; Check your email with Resend link, Back to log in and Use a
// different email. Confirm password is removed in the same commit set as Forgot password (commit 4, regression#1). The full name travels in the
// sign-up metadata (options.data.full_name); nothing reads it yet. Google and Apple join in commit 6. Classes from src/constants/authPage.ts.
// Dated 2026-11-30 (task-479 commit 6; RR-0582, :3006): or, Continue with Google and Apple's own Continue button (iPhone only, D3) under Create
// account as create-account.html:272-273 draws them (focus order Create account, Google, Apple, Log in), from src/hooks/useProviderSignIn.ts with
// the account-linking sheet; one in-flight guard covers Create account, Google and Apple. The sheet's Back to log in goes to the Log in page.
// Dated 2026-11-30 (task-479; RR-0612 item 5, MORNING-DECISIONS.md:3140 "5. yes"; ruled departure D11 from the mock's note A9): Google and Apple
// wait for the terms box as Create account does (one check, requireTerms: Tick the box to continue. under the box). Log in is unchanged.
import { View, Text, Pressable, ActivityIndicator, TextInput, Keyboard, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState, useRef, useCallback, useEffect } from 'react';
import { useRouter, useLocalSearchParams } from 'expo-router';
import * as Haptics from 'expo-haptics';
import * as AppleAuthentication from 'expo-apple-authentication';
import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';
import { supabase } from '@/lib/supabase';
import { mapSupabaseError } from '@/lib/supabaseErrors';
import { EMAIL_CONFIRM_REDIRECT, RESEND_WAIT_S, resendSignupConfirmation } from '@/lib/confirmEmail';
import { lightImpact } from '@/lib/haptics';
import { PHONE_AUTH_ENABLED, resolveSignUpMethod, type SignUpMethod } from '@/lib/featureFlags';
import { track } from '@/lib/analytics';
import { PhoneInputField } from '@/components/auth/PhoneInputField';
import { OtpInputField } from '@/components/auth/OtpInputField';
import { GoogleSignInButton } from '@/components/auth/GoogleSignInButton';
import { AccountLinkingSheet } from '@/components/auth/AccountLinkingSheet';
import { useProviderSignIn } from '@/hooks/useProviderSignIn';
import { Check } from 'lucide-react-native';
import { openMaxbldPage } from '@/lib/maxbldHelp';
import { AUTH_COPY, AUTH_HEX, AUTH_PAGE, AUTH_SCREEN_STYLE, AUTH_SHADOW } from '@/constants/authPage';

type PhoneStage = 'input' | 'otp' | 'backup-email';

// P2-D4 (operator ruling 2026-07-19): email confirmations are ON at launch.
// The redirect target is the POST-rename scheme from day one (Item 5 lands
// before this ships; zero installed users means no in-flight link under the
// old scheme). The deep-link catch is app/(auth)/confirm.tsx via the root
// layout's EmailConfirmLinkCatcher (P2-F3.4 resolution — see confirmEmail.ts).
// task-476 (fold 9): EMAIL_CONFIRM_REDIRECT is the one constant exported by confirmEmail.ts, shared with the resend (it was defined here).
// task-476 (MF-105, PLAN-476-v1 commit 4, R2 to R4 and fold 15; RR-0661 Q3 and Q8, MORNING-DECISIONS.md:3376 "All recommendations are approved for
// these"; dated 2026-12-01): Check your email keeps the mock words; Resend link is held RESEND_WAIT_S seconds (the one shared setting) after every
// send, the sign-up send included, label unchanged and no digits; it reads Sending… and gives a light haptic; a good send adds no second spam line
// (the Not there? line is drawn under the buttons); a failed send shows its line in the error colour and starts no hold. The SMS code wait reads the
// same setting.

export default function SignUpScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ method?: string }>();
  // D15 / P2-D1 entry point (c): the initialMethod COMPUTATION is gated —
  // a stale `?method=phone` deep link must never land the user in the phone
  // flow while the flag is off, even though the buttons are hidden elsewhere.
  const initialMethod = resolveSignUpMethod(params.method);

  const [method, setMethod] = useState<SignUpMethod>(initialMethod);
  const [errorMessage, setErrorMessage] = useState('');
  // task-479: where the error sits and which boxes turn red (create-account.html:286; the terms line under the box).
  const [errorTarget, setErrorTarget] = useState<'fields' | 'password' | 'terms' | null>(null);
  const [focused, setFocused] = useState<'name' | 'email' | 'password' | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [termsTicked, setTermsTicked] = useState(false);
  const [fullName, setFullName] = useState('');

  // Email state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailLoading, setEmailLoading] = useState(false);

  // P2-D4 "check your email" state: signUp() resolves with session: null
  // while confirmations are ON — the screen must not strand the user.
  const [awaitingConfirmation, setAwaitingConfirmation] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [resendMessage, setResendMessage] = useState('');
  const [resendHeld, setResendHeld] = useState(false);
  const holdTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => {
    if (holdTimer.current !== null) clearTimeout(holdTimer.current);
  }, []);
  /** task-476: after every send Resend is held RESEND_WAIT_S seconds. */
  const holdResend = useCallback(() => {
    setResendHeld(true);
    if (holdTimer.current !== null) clearTimeout(holdTimer.current);
    holdTimer.current = setTimeout(() => setResendHeld(false), RESEND_WAIT_S * 1000);
  }, []);

  // Phone state
  const [phoneStage, setPhoneStage] = useState<PhoneStage>('input');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otpError, setOtpError] = useState(false);
  const [phoneLoading, setPhoneLoading] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [backupEmail, setBackupEmail] = useState('');
  const [backupLoading, setBackupLoading] = useState(false);

  // Supabase `signInWithOtp({ phone })` returns NO confirmation handle
  // (P2-G6) — the ref holds the E.164 phone string itself; verifyOtp takes
  // the number directly. Replaces the RNFirebase ConfirmationResult object.
  const pendingPhoneRef = useRef<string | null>(null);
  const phoneSheetRef = useRef<BottomSheet>(null);

  useEffect(() => {
    if (method === 'phone') {
      phoneSheetRef.current?.expand();
    }
  }, [method]);

  // Funnel telemetry — Spec 90 §11.
  // Fire ONCE on mount with the initialMethod the user arrived with. Tying
  // this to `method` would re-fire every time the user toggles between
  // email and phone within the same session, inflating funnel counts.
  useEffect(() => {
    track('signup_screen_viewed', { method: initialMethod });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 30s cooldown after each "Send code" press — abuse protection per spec §4.
  useEffect(() => {
    if (resendCooldown <= 0) return;
    const id = setInterval(() => setResendCooldown((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, [resendCooldown]);

  // task-479 commit 6: Google, Apple and the linking sheet; the guard holds this page's own flags too.
  const { googleLoading, isAuthenticating, handleAppleSignIn, handleGoogleSignIn, linkingSheet, closeLinkingSheet } = useProviderSignIn({
    pageBusy: emailLoading || phoneLoading || otpLoading,
    setErrorMessage,
  });

  // The sheet's primary action (Spec 93 §4): back to the Log in page, where the user picks the original method.
  const handleLinkingBackToLogIn = useCallback(() => {
    closeLinkingSheet();
    if (router.canGoBack()) router.back();
    else router.replace('/(auth)/sign-in');
  }, [closeLinkingSheet, router]);

  // RR-0612 item 5: the one terms check for Create account, Google and Apple (the words carried question Q1 took, RR-0605 item 5).
  const requireTerms = useCallback(() => {
    if (termsTicked) return true;
    setErrorMessage('Tick the box to continue.');
    setErrorTarget('terms');
    return false;
  }, [termsTicked]);
  const handleGoogleWithTerms = useCallback(() => { if (requireTerms()) void handleGoogleSignIn(); }, [requireTerms, handleGoogleSignIn]);
  const handleAppleWithTerms = useCallback(() => { if (requireTerms()) void handleAppleSignIn(); }, [requireTerms, handleAppleSignIn]);

  const handleAuthError = useCallback(async (err: unknown) => {
    const code = (err as { code?: string }).code;
    const message = mapSupabaseError(code);
    if (message) setErrorMessage(message);
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
  }, []);

  const handleEmailSignUp = useCallback(async () => {
    Keyboard.dismiss();
    // task-479: a second press while busy starts nothing (commit 6: nor while Google or Apple is in flight).
    if (isAuthenticating) return;
    if (!email || !password) {
      setErrorMessage('Enter your email and password.');
      setErrorTarget('fields');
      return;
    }
    // task-479 (create-account.html:286): the client check reads as the server error does (supabaseErrors.ts weak_password).
    if (password.length < 6) {
      setErrorMessage('Use at least 6 characters.');
      setErrorTarget('password');
      return;
    }
    // task-479 (RR-0594; carried question Q1: the web's words, web_login.content.json:55)
    if (!requireTerms()) return;
    try {
      setEmailLoading(true);
      setErrorMessage('');
      setErrorTarget(null);
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: EMAIL_CONFIRM_REDIRECT, data: { full_name: fullName.trim() } },
      });
      if (error) throw error;
      track('signup_completed', { method: 'email' });
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      if (!data.session) {
        // P2-D4: confirmations ON — no session until the emailed link is
        // tapped on this device. Render the explicit "check your email"
        // state (UX reviewer HIGH: never strand the user on a dead form).
        setAwaitingConfirmation(true);
        holdResend();
      }
      // If a session DID arrive (confirmations toggled off in some env),
      // the auth listener fires and AuthGate routes to onboarding.
    } catch (err) {
      setErrorTarget('fields');
      await handleAuthError(err);
    } finally {
      setEmailLoading(false);
    }
  }, [email, password, requireTerms, fullName, isAuthenticating, handleAuthError, holdResend]);

  const handleResendConfirmation = useCallback(async () => {
    // [verify-pass fold] Resend affordance: mail-provider security scanners
    // can prefetch/consume the one-time PKCE code before the real tap —
    // resend mints a fresh link. Logic lives in confirmEmail.ts (unit-tested).
    if (resendLoading || resendHeld) return;
    lightImpact();
    setResendLoading(true);
    setResendMessage('');
    const result = await resendSignupConfirmation(email);
    if (result.ok) {
      holdResend();
    } else {
      setResendMessage(result.message);
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    }
    setResendLoading(false);
  }, [email, resendLoading, resendHeld, holdResend]);

  const handleSendCode = useCallback(async () => {
    if (!phoneNumber || phoneNumber.length < 12) {
      setErrorMessage('Enter a complete phone number.');
      return;
    }
    track('auth_method_attempted', { method: 'phone' });
    try {
      setPhoneLoading(true);
      setErrorMessage('');
      // Supabase phone OTP creates the user automatically on first verify —
      // no separate "create" call (Spec 93 §5 Step 5). Bot prevention is
      // GoTrue's SMS rate limits, not Play Integrity/APN (Spec 93 §6).
      const { error } = await supabase.auth.signInWithOtp({ phone: phoneNumber });
      if (error) throw error;
      pendingPhoneRef.current = phoneNumber;
      setPhoneStage('otp');
      setResendCooldown(RESEND_WAIT_S);
    } catch (err) {
      track('auth_method_failed', { method: 'phone', code: (err as { code?: string }).code ?? 'unknown' });
      await handleAuthError(err);
    } finally {
      setPhoneLoading(false);
    }
  }, [phoneNumber, handleAuthError]);

  const handleVerifyOtp = useCallback(
    async (code: string) => {
      try {
        setOtpLoading(true);
        setOtpError(false);
        setErrorMessage('');
        const phone = pendingPhoneRef.current;
        if (!phone) {
          throw Object.assign(new Error('No phone-auth session active'), {
            code: 'otp_expired',
          });
        }
        // Note: verifyOtp creates the Supabase user if they don't exist
        // (phone auth has no separate "create" call). The backup-email
        // capture happens AFTER the user is created — Spec 95 onboarding
        // writes it to user_profiles.
        const { error } = await supabase.auth.verifyOtp({
          phone,
          token: code,
          type: 'sms',
        });
        if (error) throw error;
        track('auth_otp_verified');
        Keyboard.dismiss();
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        setPhoneStage('backup-email');
      } catch (err) {
        setOtpError(true);
        // Token-never-in-logs: only the error CODE reaches telemetry — never
        // the session object verifyOtp resolves with.
        track('auth_method_failed', { method: 'phone', code: (err as { code?: string }).code ?? 'unknown' });
        await handleAuthError(err);
      } finally {
        setOtpLoading(false);
      }
    },
    [handleAuthError],
  );

  const handleSubmitBackupEmail = useCallback(async () => {
    // Backup email is captured but not verified at registration.
    // Spec 95 onboarding will POST it to /api/user-profile alongside
    // the rest of the onboarding data. For now, persist the value
    // in component state until onboarding picks it up.
    if (!backupEmail.includes('@')) {
      setErrorMessage('Enter a valid recovery email.');
      return;
    }
    setBackupLoading(true);
    // The actual write to user_profiles.backup_email is owned by Spec 94/95.
    // Onboarding reads this from a temporary store / route param.
    // For now, dismiss the sheet — AuthGate routes to onboarding.
    track('signup_completed', { method: 'phone' });
    phoneSheetRef.current?.close();
    setBackupLoading(false);
  }, [backupEmail]);

  // The red box (create-account.html:286): the password after a short password; email and password after an empty form or a server refusal.
  const boxClass = (field: 'name' | 'email' | 'password') =>
    (field === 'password' && errorTarget === 'password') || (field !== 'name' && errorTarget === 'fields')
      ? AUTH_PAGE.boxBad
      : focused === field
        ? AUTH_PAGE.boxFocus
        : AUTH_PAGE.box;

  const lockup = (
    <View className={AUTH_PAGE.lockup}>
      <Text className={AUTH_PAGE.wordmark} testID="auth-wordmark">
        {AUTH_COPY.wordmarkMax}
        <Text className={AUTH_PAGE.wordmarkBld} style={{ color: AUTH_HEX.wordmark }}>{AUTH_COPY.wordmarkBld}</Text>
      </Text>
      <Text className={AUTH_PAGE.tagline}>{AUTH_COPY.tagline}</Text>
    </View>
  );

  const footer = (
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
  );

  return (
    <SafeAreaView className={AUTH_PAGE.screen} testID="signup-screen">
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={AUTH_SCREEN_STYLE} keyboardShouldPersistTaps="handled" testID="signup-scroll">
        {/* task-479 (RR-0583): the lockup in the same place and classes as Log in */}
        {lockup}

        {method === 'email' && awaitingConfirmation && (
          <>
            <View className={AUTH_PAGE.head} testID="signup-check-email">
              <Text className={AUTH_PAGE.title} accessibilityRole="header">Check your email</Text>
              <Text className={AUTH_PAGE.lead}>
                We sent a link to <Text className={AUTH_PAGE.leadValue}>{email}</Text>. Open it on this device to finish.
              </Text>
            </View>
            <View className={AUTH_PAGE.buttons}>
              <Pressable
                onPress={() => {
                  void handleResendConfirmation();
                }}
                disabled={resendLoading || resendHeld}
                style={{ opacity: resendLoading ? 0.85 : resendHeld ? 0.6 : 1, boxShadow: AUTH_SHADOW.secondary }}
                className={AUTH_PAGE.secondary}
                accessibilityRole="button"
                accessibilityLabel="Resend link"
                accessibilityState={{ busy: resendLoading, disabled: resendLoading || resendHeld }}
                testID="signup-resend"
              >
                <Text className={AUTH_PAGE.secondaryText}>{resendLoading ? 'Sending…' : 'Resend link'}</Text>
              </Pressable>
              {resendMessage.length > 0 && (
                <Text className={AUTH_PAGE.error} accessibilityRole="alert" testID="signup-resend-message">{resendMessage}</Text>
              )}
              <Pressable
                onPress={() => router.replace('/(auth)/sign-in')}
                className={AUTH_PAGE.textButton}
                accessibilityRole="button"
                accessibilityLabel="Back to log in"
                testID="signup-back-to-log-in"
              >
                <Text className={AUTH_PAGE.textButtonText} style={{ textDecorationColor: AUTH_HEX.underlineSoft }}>Back to log in</Text>
              </Pressable>
            </View>
            <Text className={AUTH_PAGE.hint}>
              Not there? Check your spam folder. Wrong address?{' '}
              <Text
                className={AUTH_PAGE.termsLink}
                style={{ textDecorationColor: AUTH_HEX.underline }}
                onPress={() => { setAwaitingConfirmation(false); setResendMessage(''); }}
                accessibilityRole="link"
                testID="signup-different-email"
              >
                Use a different email
              </Text>
            </Text>
          </>
        )}

        {method === 'email' && !awaitingConfirmation && (
          <>
            <View className={AUTH_PAGE.head}>
              <Text className={AUTH_PAGE.title} testID="signup-header" accessibilityRole="header">Create your account</Text>
              <Text className={AUTH_PAGE.lead}>One account for maxbld.ca and the app.</Text>
            </View>
            <View className={AUTH_PAGE.form}>
              <View className={AUTH_PAGE.field}>
                <Text className={AUTH_PAGE.label} nativeID="signup-name-label">Full name</Text>
                <View className={boxClass('name')} testID="signup-name-box">
                  <TextInput
                    className={AUTH_PAGE.input}
                    placeholder="Your name or team"
                    placeholderTextColor={AUTH_HEX.placeholder}
                    selectionColor={AUTH_HEX.caret}
                    value={fullName}
                    onChangeText={setFullName}
                    onFocus={() => setFocused('name')}
                    onBlur={() => setFocused(null)}
                    autoComplete="name"
                    textContentType="name"
                    accessibilityLabel="Full name"
                    accessibilityLabelledBy="signup-name-label"
                    testID="signup-name-input"
                  />
                </View>
              </View>
              <View className={AUTH_PAGE.field}>
                <Text className={AUTH_PAGE.label} nativeID="signup-email-label">Email</Text>
                <View className={boxClass('email')} testID="signup-email-box">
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
                    accessibilityLabelledBy="signup-email-label"
                    testID="signup-email-input"
                  />
                </View>
              </View>
              <View className={AUTH_PAGE.field}>
                <Text className={AUTH_PAGE.label} nativeID="signup-password-label">Password</Text>
                <View className={boxClass('password')} testID="signup-password-box">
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
                    autoComplete="new-password"
                    textContentType="newPassword"
                    accessibilityLabel="Password"
                    accessibilityLabelledBy="signup-password-label"
                    accessibilityHint="At least 6 characters."
                    testID="signup-password-input"
                  />
                  <Pressable
                    onPress={() => setShowPassword((v) => !v)}
                    className={AUTH_PAGE.show}
                    accessibilityRole="button"
                    accessibilityLabel={showPassword ? 'Hide password' : 'Show password'}
                    accessibilityState={{ selected: showPassword }}
                    testID="signup-password-show"
                  >
                    <Text className={AUTH_PAGE.showText} style={{ textDecorationColor: AUTH_HEX.underline }}>{showPassword ? 'Hide' : 'Show'}</Text>
                  </Pressable>
                </View>
                {/* The hint before typing (create-account.html:268); the error takes its place (:286) */}
                {errorMessage.length > 0 && errorTarget !== 'terms' ? (
                  <Text className={AUTH_PAGE.error} accessibilityRole="alert" testID="signup-error">{errorMessage}</Text>
                ) : (
                  <Text className={AUTH_PAGE.hint}>At least 6 characters.</Text>
                )}
              </View>
              <View>
                <Pressable
                  onPress={() => { setTermsTicked((v) => !v); if (errorTarget === 'terms') { setErrorMessage(''); setErrorTarget(null); } }}
                  className={AUTH_PAGE.termsRow}
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: termsTicked }}
                  accessibilityLabel="I agree to the Terms of Service and Privacy Policy."
                  testID="signup-terms"
                >
                  <View className={termsTicked ? AUTH_PAGE.termsMarkOn : AUTH_PAGE.termsMark} style={termsTicked ? undefined : { borderColor: AUTH_HEX.checkEdge }} testID="signup-terms-mark">
                    {termsTicked && <Check size={16} color={AUTH_HEX.tick} strokeWidth={3} />}
                  </View>
                  <Text className={AUTH_PAGE.termsText}>
                    I agree to the{' '}
                    <Text className={AUTH_PAGE.termsLink} style={{ textDecorationColor: AUTH_HEX.underline }} onPress={() => { void openMaxbldPage('terms'); }} accessibilityRole="link" testID="signup-terms-terms">Terms of Service</Text>
                    {' '}and{' '}
                    <Text className={AUTH_PAGE.termsLink} style={{ textDecorationColor: AUTH_HEX.underline }} onPress={() => { void openMaxbldPage('privacy'); }} accessibilityRole="link" testID="signup-terms-privacy">Privacy Policy</Text>
                    .
                  </Text>
                </Pressable>
                {errorTarget === 'terms' && errorMessage.length > 0 && (
                  <Text className={AUTH_PAGE.error} accessibilityRole="alert" testID="signup-terms-error">{errorMessage}</Text>
                )}
              </View>
              <Pressable
                onPress={handleEmailSignUp}
                disabled={emailLoading}
                style={{ opacity: emailLoading ? 0.85 : 1, boxShadow: AUTH_SHADOW.primary }}
                className={AUTH_PAGE.primary}
                accessibilityRole="button"
                accessibilityLabel="Create account"
                accessibilityState={{ busy: emailLoading }}
                testID="signup-submit"
              >
                <Text className={AUTH_PAGE.primaryText}>{emailLoading ? 'Creating account…' : 'Create account'}</Text>
              </Pressable>
              {/* D15 / P2-D1 entry point (b): the in-page phone toggle is
                  render-gated. The sheet + OTP flow below stays fully wired. */}
              {PHONE_AUTH_ENABLED && (
                <Pressable
                  onPress={() => setMethod('phone')}
                  className={AUTH_PAGE.textButton}
                >
                  <Text className={AUTH_PAGE.linksText}>
                    Or <Text className={AUTH_PAGE.termsLink}>sign up with phone</Text>
                  </Text>
                </Pressable>
              )}
            </View>

            {/* create-account.html:272-273: or, then Google and Apple, as on Log in (the same classes and the same two buttons) */}
            <View className={AUTH_PAGE.orRow}>
              <View className={AUTH_PAGE.orLine} testID="or-line" />
              <Text className={AUTH_PAGE.orText}>or</Text>
              <View className={AUTH_PAGE.orLine} testID="or-line" />
            </View>
            <View className={AUTH_PAGE.buttons}>
              <GoogleSignInButton
                onPress={handleGoogleWithTerms}
                loading={googleLoading}
                label="Continue with Google"
              />
              {/* Continue with Apple on iPhone only; Apple's own button (Spec 93 :238, departure D3) */}
              {Platform.OS === 'ios' && (
                <AppleAuthentication.AppleAuthenticationButton
                  buttonType={AppleAuthentication.AppleAuthenticationButtonType.CONTINUE}
                  buttonStyle={AppleAuthentication.AppleAuthenticationButtonStyle.WHITE_OUTLINE}
                  cornerRadius={12}
                  style={{ width: '100%', height: 48 }}
                  onPress={handleAppleWithTerms}
                />
              )}
            </View>
          </>
        )}

        {!awaitingConfirmation && (
          <View className={AUTH_PAGE.links}>
            <Text className={AUTH_PAGE.linksText}>Already have an account?</Text>
            {/* task-271 M9 (nav lock row 22; RR-0521): a role and a label, back when there is history (sign-in opens sign-up by push), 44 px */}
            <Pressable
              onPress={() => (router.canGoBack() ? router.back() : router.replace('/(auth)/sign-in'))}
              accessibilityRole="button"
              accessibilityLabel="Log in"
              testID="sign-in-link"
              className="min-h-[44px] justify-center"
            >
              <Text className={AUTH_PAGE.linkText} style={{ textDecorationColor: AUTH_HEX.underline }}>Log in</Text>
            </Pressable>
          </View>
        )}

        {footer}
      </ScrollView>
      </KeyboardAvoidingView>

      {/* Phone sheet — input, OTP, backup-email stages */}
      <BottomSheet
        ref={phoneSheetRef}
        index={-1}
        snapPoints={['65%']}
        enablePanDownToClose
        keyboardBehavior="interactive"
        backgroundStyle={{ backgroundColor: AUTH_HEX.sheet }}
        handleIndicatorStyle={{ backgroundColor: AUTH_HEX.sheetHandle }}
        onChange={(idx) => {
          if (idx === -1 && method === 'phone') {
            // Closing the sheet returns the user to email signup, not silently dismissing them.
            setMethod('email');
            setPhoneStage('input');
            pendingPhoneRef.current = null;
            setOtpError(false);
          }
        }}
      >
        <BottomSheetView style={{ flex: 1, padding: 16 }}>
          {phoneStage === 'input' && (
            <>
              <Text className={AUTH_PAGE.sheetTitle}>
                Sign up with your phone
              </Text>
              <Text className={AUTH_PAGE.sheetLead}>
                We&apos;ll text you a 6-digit code.
              </Text>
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
                testID="signup-send-code"
              >
                {phoneLoading ? (
                  <ActivityIndicator size="small" color={AUTH_HEX.spinner} />
                ) : (
                  <Text className={AUTH_PAGE.primaryText}>Send code</Text>
                )}
              </Pressable>
              {method === 'phone' && errorMessage.length > 0 && (
                <Text className={AUTH_PAGE.sheetError}>{errorMessage}</Text>
              )}
            </>
          )}
          {phoneStage === 'otp' && (
            <>
              <Text className={AUTH_PAGE.sheetTitle}>
                Enter the code
              </Text>
              <Text className={AUTH_PAGE.sheetLead}>
                6-digit code sent to {phoneNumber}.
              </Text>
              <OtpInputField
                onComplete={handleVerifyOtp}
                onChange={() => {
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
              {method === 'phone' && errorMessage.length > 0 && (
                <Text className={AUTH_PAGE.sheetError}>{errorMessage}</Text>
              )}
              <View className="mt-[24px] items-start">
                {resendCooldown > 0 ? (
                  <Text className={AUTH_PAGE.sheetQuiet}>Resend in {resendCooldown}s</Text>
                ) : (
                  <Pressable
                    className={AUTH_PAGE.link}
                    onPress={() => {
                      // Re-trigger SMS for the same number rather than reset
                      // back to the input screen.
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
          {phoneStage === 'backup-email' && (
            <>
              <Text className={AUTH_PAGE.sheetTitle}>
                One more step
              </Text>
              <Text className={AUTH_PAGE.label}>
                Recovery email — in case you lose phone access
              </Text>
              <TextInput
                className={`${AUTH_PAGE.box} mt-[8px] mb-[16px]`}
                placeholder="you@example.com"
                placeholderTextColor={AUTH_HEX.placeholder}
                selectionColor={AUTH_HEX.caret}
                value={backupEmail}
                onChangeText={setBackupEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
                textContentType="emailAddress"
                testID="backup-email-input"
              />
              <Pressable
                onPress={handleSubmitBackupEmail}
                disabled={backupLoading}
                style={{ opacity: backupLoading ? 0.85 : 1, boxShadow: AUTH_SHADOW.primary }}
                className={AUTH_PAGE.primary}
                accessibilityRole="button"
                testID="signup-backup-submit"
              >
                {backupLoading ? (
                  <ActivityIndicator size="small" color={AUTH_HEX.spinner} />
                ) : (
                  <Text className={AUTH_PAGE.primaryText}>Continue</Text>
                )}
              </Pressable>
              {method === 'phone' && errorMessage.length > 0 && (
                <Text className={AUTH_PAGE.sheetError}>{errorMessage}</Text>
              )}
            </>
          )}
        </BottomSheetView>
      </BottomSheet>

      {/* Account linking sheet (Spec 93 §4), from useProviderSignIn */}
      <AccountLinkingSheet {...linkingSheet} onLinkPress={handleLinkingBackToLogIn} />
    </SafeAreaView>
  );
}
