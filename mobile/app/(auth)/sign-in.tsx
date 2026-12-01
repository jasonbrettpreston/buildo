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
// Dated 2026-11-30 (task-479 commit 6; RR-0582, :3006): the Apple and Google handlers, the account-linking state, the sheet ref and the in-flight
// guard moved unchanged to src/hooks/useProviderSignIn.ts, which Create account uses too; this page passes its own busy flags and error line in.
// Dated 2026-12-01 (task-476, MF-105, PLAN-476-v1 commit 4, folds 14 and 15; RR-0661 Q1, Q3 and Q8, MORNING-DECISIONS.md:3376 "All recommendations
// are approved for these"; RR-0664, :3400 "1. Go"): Log in state 4 of login.html. The email_not_confirmed answer (only the right password reads it,
// the probe) or the route param state=unconfirmed (Send a new link on Confirm) shows the banner above the boxes (lucide AlertTriangle, "Confirm your
// email first." and an inline Resend link) in place of the red line; the two never sit together. Resend sends to the typed address only (an empty
// box takes focus and nothing is sent), reads Sending…, gives a light haptic, then is held RESEND_WAIT_S seconds (the one shared setting,
// auth.email_resend_wait_sec) with the spam line under the banner, label unchanged and no digits; a failed send shows its line and starts no hold.
// The SMS code wait reads the same setting (Q8).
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
import { useState, useRef, useEffect, useCallback, type ComponentRef } from 'react';
import { useRouter, useLocalSearchParams } from 'expo-router';
import * as Haptics from 'expo-haptics';
import * as AppleAuthentication from 'expo-apple-authentication';
import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';
import { supabase } from '@/lib/supabase';
import { track } from '@/lib/analytics';
import { useProviderSignIn } from '@/hooks/useProviderSignIn';
import { PHONE_AUTH_ENABLED } from '@/lib/featureFlags';
import { openMaxbldPage, openResetPassword } from '@/lib/maxbldHelp';
import { RESEND_WAIT_S, resendSignupConfirmation } from '@/lib/confirmEmail';
import { lightImpact } from '@/lib/haptics';
import { AlertTriangle } from 'lucide-react-native';
import { AUTH_COPY, AUTH_HEX, AUTH_PAGE, AUTH_SCREEN_STYLE, AUTH_SHADOW } from '@/constants/authPage';
import { GoogleSignInButton } from '@/components/auth/GoogleSignInButton';
import { PhoneInputField } from '@/components/auth/PhoneInputField';
import { OtpInputField } from '@/components/auth/OtpInputField';
import { AccountLinkingSheet } from '@/components/auth/AccountLinkingSheet';

type AuthMode = 'idle' | 'phone-input' | 'phone-otp'; // task-271 M9: 'email' removed (the boxes are on the page)

export default function SignInScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ state?: string }>();
  const [mode, setMode] = useState<AuthMode>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');

  // task-476: the Confirm your email first banner (from the answer or the route param) and its Resend (sending, held after a send, sent, failed).
  const [unconfirmed, setUnconfirmed] = useState(params.state === 'unconfirmed');
  const [resendBusy, setResendBusy] = useState(false);
  const [resendHeld, setResendHeld] = useState(false);
  const [resendSent, setResendSent] = useState(false);
  const [resendFailed, setResendFailed] = useState('');
  const holdTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const emailInputRef = useRef<ComponentRef<typeof TextInput>>(null); // the instance type of the installed react-native (TextInputInstance on 0.88)
  useEffect(() => () => {
    if (holdTimer.current !== null) clearTimeout(holdTimer.current);
  }, []);

  // Per-method loading flags so the right button shows a spinner without
  // disabling the whole stack (Apple and Google: useProviderSignIn).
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

  const phoneSheetRef = useRef<BottomSheet>(null);

  // Funnel telemetry — Spec 90 §11.
  useEffect(() => {
    track('auth_screen_viewed', { screen: 'sign-in' });
  }, []);

  // task-479 commit 6: Apple, Google, the linking sheet and the one in-flight guard (Apple, Google and this page's own flags) come from the hook.
  const {
    googleLoading,
    isAuthenticating,
    setLinkingNewMethod,
    linkPendingIdentity,
    handleAuthError,
    handleAppleSignIn,
    handleGoogleSignIn,
    linkingSheet,
    closeLinkingSheet,
  } = useProviderSignIn({ pageBusy: emailLoading || phoneLoading || otpLoading, setErrorMessage });

  // Resets all transient form state when switching between idle/email/phone
  // modes so a stale errorMessage or half-typed input doesn't leak between
  // the four sign-in flows.
  const resetTransientState = useCallback(() => {
    setErrorMessage('');
    setUnconfirmed(false);
    setFieldsBad(false);
    setOtpError(false);
  }, []);

  // Resend cooldown ticker (30s after each "Send code" press).
  useEffect(() => {
    if (resendCooldown <= 0) return;
    const id = setInterval(() => setResendCooldown((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, [resendCooldown]);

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
      setUnconfirmed(false);
      setFieldsBad(false);
      setLinkingNewMethod('email');
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      await linkPendingIdentity(data.user);
      track('auth_method_succeeded', { method: 'email' });
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch (err) {
      track('auth_method_failed', { method: 'email', code: (err as { code?: string }).code ?? 'unknown' });
      if ((err as { code?: string }).code === 'email_not_confirmed') {
        // task-476: the right password of an unconfirmed account: the banner, not the red line; the boxes and the password stay.
        setUnconfirmed(true);
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
        return;
      }
      // task-479 (login.html:301-302, mock note A23): both boxes red, the password clears, the email stays.
      setPassword('');
      setFieldsBad(true);
      await handleAuthError(err, 'email');
    } finally {
      setEmailLoading(false);
    }
  }, [email, password, handleAuthError, linkPendingIdentity, isAuthenticating, setLinkingNewMethod]);

  // task-476: the banner's Resend (R1 to R6): the typed address only; held RESEND_WAIT_S after a good send; a failed send starts no hold.
  const handleResend = useCallback(async () => {
    const address = email.trim();
    if (address === '') {
      emailInputRef.current?.focus();
      return;
    }
    if (resendBusy || resendHeld) return;
    lightImpact();
    setResendBusy(true);
    setResendFailed('');
    try {
      const result = await resendSignupConfirmation(address);
      if (result.ok) {
        setResendSent(true);
        setResendHeld(true);
        if (holdTimer.current !== null) clearTimeout(holdTimer.current);
        holdTimer.current = setTimeout(() => setResendHeld(false), RESEND_WAIT_S * 1000);
      } else {
        setResendFailed(result.message);
      }
    } finally {
      setResendBusy(false);
    }
  }, [email, resendBusy, resendHeld]);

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
      setResendCooldown(RESEND_WAIT_S);
    } catch (err) {
      track('auth_method_failed', { method: 'phone', code: (err as { code?: string }).code ?? 'unknown' });
      await handleAuthError(err, 'phone');
    } finally {
      setPhoneLoading(false);
    }
  }, [phoneNumber, handleAuthError, isAuthenticating, setLinkingNewMethod]);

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
    closeLinkingSheet();
    resetTransientState();
    setMode('idle');
  }, [resetTransientState, closeLinkingSheet]);

  const showBanner = unconfirmed && errorMessage.length === 0;
  const resendOff = resendBusy || resendHeld;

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
            {showBanner && (
              // task-476 (login.html state 4, :222 .banner): the triangle, the sentence and Resend inline; it replaces the red line.
              <View className={AUTH_PAGE.banner} accessibilityRole="alert" testID="sign-in-unconfirmed">
                <View className={AUTH_PAGE.bannerIcon} testID="sign-in-unconfirmed-icon">
                  <AlertTriangle size={20} color={AUTH_HEX.warn} />
                </View>
                <View className={AUTH_PAGE.bannerBody}>
                  <Text className={AUTH_PAGE.bannerText}>Confirm your email first.</Text>
                  <Pressable
                    onPress={() => { void handleResend(); }}
                    disabled={resendOff}
                    className={resendOff ? AUTH_PAGE.linkHeld : AUTH_PAGE.link}
                    accessibilityRole="button"
                    accessibilityLabel="Resend link"
                    accessibilityState={{ disabled: resendOff, busy: resendBusy }}
                    testID="sign-in-resend"
                  >
                    <Text className={AUTH_PAGE.linkText} style={{ textDecorationColor: AUTH_HEX.underline }}>{resendBusy ? 'Sending…' : 'Resend link'}</Text>
                  </Pressable>
                </View>
              </View>
            )}
            {showBanner && resendSent && resendFailed.length === 0 && (
              <Text className={AUTH_PAGE.hint} testID="sign-in-resend-spam">Not there? Check your spam folder.</Text>
            )}
            {showBanner && resendFailed.length > 0 && (
              <Text className={AUTH_PAGE.error} accessibilityRole="alert" testID="sign-in-resend-failed">{resendFailed}</Text>
            )}
            <View className={AUTH_PAGE.field}>
              <Text className={AUTH_PAGE.label} nativeID="sign-in-email-label">Email</Text>
              <View className={boxClass('email')} testID="email-box">
                <TextInput
                  ref={emailInputRef}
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
      <AccountLinkingSheet {...linkingSheet} onLinkPress={handleBackToSignIn} />
    </SafeAreaView>
  );
}
