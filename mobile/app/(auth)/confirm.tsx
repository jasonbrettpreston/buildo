// SPEC LINK: docs/specs/03-mobile/93_mobile_auth.md §5 Step 5 (P2-D4 amendment —
//             email-confirmation deep-link catch, confirmations ON at launch)
//
// Deep-link catch route for the sign-up email-confirmation callback
// (`maxbld://auth/confirm?code=<PKCE code>`). The root layout's
// EmailConfirmLinkCatcher forwards the incoming URL here (P2-F3.4 resolution:
// expo-router ~6.0.23 extracts custom-scheme URLs as host+pathname, so
// `maxbld://auth/confirm` maps to `/auth/confirm` — unreachable by any file
// inside the stripped `(auth)` group; a Linking listener bridges the gap).
//
// On success: `exchangeCodeForSession` establishes the session and
// `onAuthStateChange` fires; since task-476 (dated note below) AuthGate waits
// here and the screen draws Email confirmed, whose Continue navigates.
// On failure, TWO distinct error states ([verify-pass fold]):
//   - 'invalid'      — expired/invalid/consumed link → generic copy + back to sign-in
//   - 'same-device'  — PKCE code verifier missing/mismatched (link opened on a
//                      different device/install, or AsyncStorage cleared since
//                      signUp()) → "open on the device you signed up with" copy
// Dated 2026-11-30 (task-479, PLAN-479-phone-now commit 5; RR-0582, MORNING-DECISIONS.md:3006; RR-0583, :3010): both states sit on the auth frame of
// Small Pages v8 (create-account.html state 5): the Log in lockup in the same place, the title (Link expired, or Almost there for the same-device
// case) and its lead, and Back to log in as the mock's text button. Link expired takes the mock's words (Ask for a new link.); its Send a new link
// button is task-476's (departure D9). While the code is exchanged the frame shows the lockup and Confirming your email…
// Dated 2026-12-01 (task-476, MF-105, PLAN-476-v1 commit 4, folds 13 and 15; RR-0661 Q1, MORNING-DECISIONS.md:3376 "All recommendations are approved
// for these"): on success the screen no longer keeps the spinner: it draws Email confirmed (create-account.html state 4: the ok-mark, "Email
// confirmed", "Your account is ready.", Continue). AuthGate waits on this screen for a signed-in person (Spec 99 §5.3 dated note 2026-12-01), and
// Continue (success haptic) replaces to the Lookup, the one named exception to AuthGate owning (auth) to (app) (Spec 99 §5.1). Link expired gains the
// primary Send a new link (a light haptic), which opens Log in showing Confirm your email first (sign-in?state=unconfirmed), where the typed address
// gets the new link. The same-device case is unchanged.
import { View, Text, Pressable, ActivityIndicator, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useEffect, useRef, useState } from 'react';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Check } from 'lucide-react-native';
import { exchangeConfirmationCode, type ConfirmFailureReason } from '@/lib/confirmEmail';
import { openMaxbldPage } from '@/lib/maxbldHelp';
import { lightImpact, successNotification } from '@/lib/haptics';
import { MAXBLD_LOOKUP_ROUTE } from '@/lib/appShell';
import { AUTH_COPY, AUTH_HEX, AUTH_PAGE, AUTH_SCREEN_STYLE, AUTH_SHADOW } from '@/constants/authPage';

type ConfirmStatus = 'exchanging' | 'confirmed' | ConfirmFailureReason;

export default function ConfirmScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ code?: string }>();
  const [status, setStatus] = useState<ConfirmStatus>('exchanging');
  // The PKCE code is one-time — guard against effect re-runs (fast refresh,
  // param identity churn) burning it twice.
  const attemptedRef = useRef(false);

  useEffect(() => {
    if (attemptedRef.current) return;
    attemptedRef.current = true;
    const code = typeof params.code === 'string' ? params.code : undefined;
    if (!code) {
      // Link arrived without a code (malformed / prefetch-stripped) — treat
      // as the generic invalid case.
      setStatus('invalid');
      return;
    }
    void exchangeConfirmationCode(code).then((result) => {
      // task-476: ok draws Email confirmed (AuthGate waits on this screen; Continue moves on).
      setStatus(result.ok ? 'confirmed' : result.reason);
    });
  }, [params.code]);

  const lockup = (
    <View className={AUTH_PAGE.lockup}>
      <Text className={AUTH_PAGE.wordmark} testID="auth-wordmark">
        {AUTH_COPY.wordmarkMax}
        <Text className={AUTH_PAGE.wordmarkBld} style={{ color: AUTH_HEX.wordmark }}>{AUTH_COPY.wordmarkBld}</Text>
      </Text>
      <Text className={AUTH_PAGE.tagline}>{AUTH_COPY.tagline}</Text>
    </View>
  );

  if (status === 'exchanging') {
    return (
      <SafeAreaView className={AUTH_PAGE.screen} testID="confirm-screen">
        <ScrollView contentContainerStyle={AUTH_SCREEN_STYLE}>
          {lockup}
          <View className="flex-row items-center gap-[8px]" testID="confirm-exchanging">
            <ActivityIndicator size="small" color={AUTH_HEX.spinner} />
            <Text className={AUTH_PAGE.lead}>Confirming your email…</Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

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

  if (status === 'confirmed') {
    return (
      <SafeAreaView className={AUTH_PAGE.screen} testID="confirm-screen">
        <ScrollView contentContainerStyle={AUTH_SCREEN_STYLE} testID="confirm-confirmed">
          {lockup}
          <View className={AUTH_PAGE.okMark} testID="confirm-ok-mark">
            <Check size={24} color={AUTH_HEX.ok} strokeWidth={2.5} />
          </View>
          <View className={AUTH_PAGE.head}>
            <Text className={AUTH_PAGE.title} accessibilityRole="header">Email confirmed</Text>
            <Text className={AUTH_PAGE.lead}>Your account is ready.</Text>
          </View>
          <Pressable
            onPress={() => {
              successNotification();
              router.replace(MAXBLD_LOOKUP_ROUTE);
            }}
            style={{ boxShadow: AUTH_SHADOW.primary }}
            className={AUTH_PAGE.primary}
            accessibilityRole="button"
            accessibilityLabel="Continue"
            testID="confirm-continue"
          >
            <Text className={AUTH_PAGE.primaryText}>Continue</Text>
          </Pressable>
          {footer}
        </ScrollView>
      </SafeAreaView>
    );
  }

  const isSameDevice = status === 'same-device';
  return (
    <SafeAreaView className={AUTH_PAGE.screen} testID="confirm-screen">
      <ScrollView contentContainerStyle={AUTH_SCREEN_STYLE} testID={isSameDevice ? 'confirm-error-same-device' : 'confirm-error-invalid'}>
        {lockup}
        <View className={AUTH_PAGE.head}>
          <Text className={AUTH_PAGE.title} accessibilityRole="header">{isSameDevice ? 'Almost there' : 'Link expired'}</Text>
          <Text className={AUTH_PAGE.lead}>
            {isSameDevice
              ? 'Open this link on the device you signed up with, or request a new confirmation email from the sign-up screen.'
              : 'Ask for a new link.'}
          </Text>
        </View>
        <View className={AUTH_PAGE.buttons}>
          {!isSameDevice && (
            <Pressable
              onPress={() => {
                lightImpact();
                router.replace('/(auth)/sign-in?state=unconfirmed');
              }}
              style={{ boxShadow: AUTH_SHADOW.primary }}
              className={AUTH_PAGE.primary}
              accessibilityRole="button"
              accessibilityLabel="Send a new link"
              testID="confirm-send-new-link"
            >
              <Text className={AUTH_PAGE.primaryText}>Send a new link</Text>
            </Pressable>
          )}
          <Pressable
            onPress={() => router.replace('/(auth)/sign-in')}
            className={AUTH_PAGE.textButton}
            accessibilityRole="button"
            accessibilityLabel="Back to log in"
            testID="confirm-back-to-sign-in"
          >
            <Text className={AUTH_PAGE.textButtonText} style={{ textDecorationColor: AUTH_HEX.underlineSoft }}>Back to log in</Text>
          </Pressable>
        </View>
        {footer}
      </ScrollView>
    </SafeAreaView>
  );
}
