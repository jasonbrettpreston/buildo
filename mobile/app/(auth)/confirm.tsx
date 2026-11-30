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
// On success: `exchangeCodeForSession` establishes the session,
// `onAuthStateChange` fires, and AuthGate's existing 5-branch routing takes
// over unchanged — this screen never navigates on success.
// On failure, TWO distinct error states ([verify-pass fold]):
//   - 'invalid'      — expired/invalid/consumed link → generic copy + back to sign-in
//   - 'same-device'  — PKCE code verifier missing/mismatched (link opened on a
//                      different device/install, or AsyncStorage cleared since
//                      signUp()) → "open on the device you signed up with" copy
// Dated 2026-11-30 (task-479, PLAN-479-phone-now commit 5; RR-0582, MORNING-DECISIONS.md:3006; RR-0583, :3010): both states sit on the auth frame of
// Small Pages v8 (create-account.html state 5): the Log in lockup in the same place, the title (Link expired, or Almost there for the same-device
// case) and its lead, and Back to log in as the mock's text button. Link expired takes the mock's words (Ask for a new link.); its Send a new link
// button is task-476's (departure D9). While the code is exchanged the frame shows the lockup and Confirming your email…
import { View, Text, Pressable, ActivityIndicator, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useEffect, useRef, useState } from 'react';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { exchangeConfirmationCode, type ConfirmFailureReason } from '@/lib/confirmEmail';
import { openMaxbldPage } from '@/lib/maxbldHelp';
import { AUTH_COPY, AUTH_HEX, AUTH_PAGE, AUTH_SCREEN_STYLE } from '@/constants/authPage';

type ConfirmStatus = 'exchanging' | ConfirmFailureReason;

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
      if (!result.ok) setStatus(result.reason);
      // ok: session established — AuthGate routes away; keep the spinner.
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
    </SafeAreaView>
  );
}
