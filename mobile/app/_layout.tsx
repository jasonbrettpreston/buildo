// SPEC LINK: docs/specs/03-mobile/92_mobile_engagement_hardware.md §3.2, §4.1, §4.2
//             docs/specs/03-mobile/93_mobile_auth.md §3.6, §5 Step 6
//             docs/specs/03-mobile/94_mobile_onboarding.md §2, §10 Step 1
//             docs/specs/03-mobile/95_mobile_user_profiles.md §4
//             docs/specs/03-mobile/90_mobile_engineering_protocol.md §11
import '../global.css';
import { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, Modal, ActivityIndicator, LogBox, Linking } from 'react-native';
import { Stack, useRouter, useSegments, useRootNavigationState } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StatusBar } from 'expo-status-bar';
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';
import * as Notifications from 'expo-notifications';
import * as Sentry from '@sentry/react-native';
import { queryClient } from '@/lib/queryClient';
import { mmkvPersister } from '@/lib/mmkvPersister';
import { shouldDehydrateQueryFn } from '@/lib/persistFilter';
import { useAuthStore, initSupabaseAuthListener } from '@/store/authStore';
import { parseConfirmDeepLink } from '@/lib/confirmEmail';
import { useNotificationStore } from '@/store/notificationStore';
import { useUserProfile } from '@/hooks/useUserProfile';
import { useOnboardingStore } from '@/store/onboardingStore';
import { AccountDeletedError, ApiError, fetchWithAuth } from '@/lib/apiClient';
import { registerPushToken } from '@/lib/pushTokens';
import { successNotification } from '@/lib/haptics';
import { NotificationToast, type NotificationType } from '@/components/shared/NotificationToast';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { trackRender, useDepsTracker, wireStoreLogging } from '@/lib/debug/stateDebug';
import { track } from '@/lib/analytics';
import { logQueryInvalidate } from '@/lib/queryTelemetry';
import { decideAuthGateRoute } from '@/lib/auth/decideAuthGateRoute';
import { APP_PRODUCT } from '@/lib/appShell';
import { SubscriptionLoadingGuard } from '@/components/paywall/SubscriptionLoadingGuard';

// Spec 99 §7.1 + §9.5: wire Zustand subscribers once at module load. The
// stateDebug hub is a permanent dev-only observability tool; the function
// no-ops in production via __DEV__ guard inside stateDebug.ts.
wireStoreLogging();

// LogBox renders dev-only on-screen warning toasts that overlap absolute-positioned
// footer elements (e.g., the sign-up footer link), causing Maestro E2E flows to
// fail with "Element not found" when LogBox steals the tap event. Suppressing the
// on-screen UI does NOT silence warnings — they still print to the Metro terminal
// (where they're more actionable during development). LogBox is auto-disabled in
// production builds by React Native, so this has zero effect on shipped code.
LogBox.ignoreAllLogs(true);

// Spec 90 §11: Sentry must be initialized before any captureException call.
// The @sentry/react-native/app-plugin in app.json wires NATIVE crash capture
// at build time, but JS exceptions require this runtime init. Without it,
// every Sentry.captureException() in the auth flow is a silent no-op.
// `enabled` is gated on the DSN presence so local dev (no DSN) doesn't
// generate noise — production EAS builds set EXPO_PUBLIC_SENTRY_DSN via Secrets.
Sentry.init({
  dsn: process.env.EXPO_PUBLIC_SENTRY_DSN,
  enabled: !!process.env.EXPO_PUBLIC_SENTRY_DSN,
  tracesSampleRate: 0.2,
});

Notifications.setNotificationHandler({
  // Silent-foreground intent — we render in-app toasts via NotificationToast
  // instead of letting the OS show a banner. expo-notifications v0.27+ split
  // the deprecated `shouldShowAlert` into `shouldShowBanner` + `shouldShowList`;
  // BOTH must be `false` to suppress the OS-level foreground banner on iOS
  // 14+/Android 13+. The `expo/tsconfig.base.json` enables `skipLibCheck`, so
  // TypeScript will NOT flag this object's missing fields — runtime regression
  // discovered during code review of WF3 H4 (audit_spec99_2026-05-04.md).
  handleNotification: async () => ({
    shouldShowAlert: false,
    shouldShowBanner: false,
    shouldShowList: false,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

interface ToastState {
  title: string;
  body: string;
  notificationType: NotificationType;
  entityId?: string;
  routeDomain?: string;
}

interface ReactivationState {
  account_deleted_at: string;
  days_remaining: number;
}

function AuthGate() {
  trackRender('AuthGate');
  // Per-field selectors so a token refresh (accessToken change) doesn't re-run
  // the AuthGate effect (which only depends on user + segments + _hasHydrated).
  const user = useAuthStore((s) => s.user);
  const _hasHydrated = useAuthStore((s) => s._hasHydrated);
  const signOut = useAuthStore((s) => s.signOut);

  // Server-driven routing — Spec 95 §4 / Spec 93 §3.6.
  // Only enabled once Supabase auth has resolved and a user is present.
  // task-313 (PLAN-313-v1 M3): the MaxBLD app (APP_PRODUCT 'parcel_tool') reads no profile, so it no longer creates a lead_gen trial row
  // through GET /api/user-profile; the lead app (APP_PRODUCT 'lead_gen') reads it as before.
  const { data: profile, error: profileError, isLoading: profileLoading } = useUserProfile({
    enabled: !!user && APP_PRODUCT === 'lead_gen',
  });

  const [reactivationState, setReactivationState] = useState<ReactivationState | null>(null);
  const [reactivating, setReactivating] = useState(false);
  const [reactivationError, setReactivationError] = useState<string | null>(null);
  // WF3 M1+M2+M3 #12 (DeepSeek): stale-profile loading guard. When
  // `decideAuthGateRoute` returns `wait-stale-profile` (UID change mid-fetch
  // OR corrupted cache), render <SubscriptionLoadingGuard/> to hide the
  // previous user's UI until the new fetch resolves.
  const [staleProfile, setStaleProfile] = useState(false);

  const router = useRouter();
  const segments = useSegments();
  const rootNavigationState = useRootNavigationState();
  const [isNavigationReady, setNavigationReady] = useState(false);

  // NOTE: we do NOT subscribe to onboardingStore.currentStep via a selector
  // here. AuthGate's effect only needs the latest currentStep when it's
  // ALREADY firing (segments changed, profile loaded/changed, etc.) — we
  // don't want to RE-FIRE the effect every time setStep updates the store
  // during normal onboarding flow. Subscribing + including in deps caused a
  // render loop ("Maximum update depth exceeded") on /(onboarding)/complete
  // post-WF2 3727ceb (this commit fixes that regression). Read lazily via
  // getState() inside the effect closure when needed.

  // Step 1: latch ready flag the moment the navigation container key exists.
  useEffect(() => {
    if (rootNavigationState?.key) {
      setNavigationReady(true);
    }
  }, [rootNavigationState?.key]);

  // Step 2: 5-branch routing matrix per Spec 95 §4 + Spec 93 §3.6:
  //  1. !user → sign-in
  //  2. user + 403 AccountDeletedError → reactivation modal (do not navigate)
  //  3. user + 404 → new user, no profile → onboarding
  //  4. user + other error → retry UI (do not navigate away)
  //  5. user + profile → route on onboarding_complete (true → app, false → onboarding)
  // registerPushToken fires ONLY when routing to (app)/ from (auth)/ — Spec 92 §4.1
  // requires contextual permission timing after first lead save, NOT on cold boot.
  useEffect(() => {
    // Spec 99 §9.6: routing decision lifted to a pure function so the 9-arm
    // matrix can be unit-tested directly (mobile/__tests__/authGate.test.ts).
    // This useEffect is now a thin dispatcher — it captures inputs, evaluates
    // the pure function, and performs the side effect implied by the
    // discriminated-union return.
    //
    // Defensive Sentry log on a malformed profile (empty user_id) stays HERE
    // because it's a side effect, not a routing decision. The pure function
    // treats falsy user_id as "wait" via its stale-profile guard.
    if (profile && !profile.user_id) {
      Sentry.captureMessage('stale_profile_missing_user_id', {
        extra: { supabaseUid: user?.uid, profileKeys: Object.keys(profile) },
      });
    }

    const decision = decideAuthGateRoute({
      isNavigationReady,
      hasHydrated: _hasHydrated,
      user,
      profile,
      profileError,
      profileLoading,
      segments,
      // Lazy read per Spec 99 §6.4 — currentStep is NOT in this effect's
      // deps array; subscribing to it would re-run the effect on every
      // setStep call (incident #1, fixed in 6c5d085).
      currentStep: useOnboardingStore.getState().currentStep,
      product: APP_PRODUCT,
    });

    switch (decision.kind) {
      case 'wait':
        setStaleProfile(false);
        return;
      case 'wait-stale-profile':
        // WF3 M1+M2+M3 #12 — render opaque loading guard until new fetch
        // resolves. Set state so the render branch below mounts the guard.
        setStaleProfile(true);
        return;
      case 'navigate':
        setStaleProfile(false);
        // Spec 99 §7.3 router decision telemetry — DEV-only event for every
        // router.replace from AuthGate. Hermes/Metro constant-folds the
        // `if (__DEV__)` guard at build time so production bundles carry zero
        // overhead. Production builds rely on the 4 enumerated events
        // (signout_initiated, reactivation_modal_shown, etc.) instead.
        if (__DEV__) {
          track('route_decision', {
            authority: 'AuthGate',
            branch: decision.branch ?? 'navigate',
            from: segments.join('/') || '(root)',
            to: decision.to,
            reason: 'auth_gate_routing_effect',
          });
        }
        router.replace(decision.to as never);
        if (decision.sideEffect === 'registerPushToken') {
          void registerPushToken().catch((err) => {
            Sentry.captureException(err, {
              extra: { context: 'registerPushToken on auth→app' },
            });
          });
        }
        return;
      case 'reactivation-modal':
        setStaleProfile(false);
        setReactivationState({
          account_deleted_at: decision.account_deleted_at,
          days_remaining: decision.days_remaining,
        });
        // Spec 99 §7.3 production event #2 — compliance-critical signal
        // proving the user saw the 30-day reactivation prompt (PIPEDA /
        // account-deletion audit trail). NOT __DEV__-guarded.
        track('reactivation_modal_shown', {
          days_remaining: decision.days_remaining,
        });
        return;
      default: {
        // Spec 99 §9.6 amendment (code-reviewer H2 + DeepSeek #5): exhaustive-
        // ness guard. If a future kind is added to AuthGateDecision without
        // updating this switch, TypeScript narrows `decision` to that new
        // kind here — assigning it to `never` produces a compile error.
        const _exhaustive: never = decision;
        void _exhaustive;
        return;
      }
    }
    // currentStep is intentionally NOT in this dep array — see the comment
    // above the lazy useOnboardingStore.getState().currentStep reads. Adding
    // it caused a render loop in commit 3727ceb (fixed in this commit).
  }, [isNavigationReady, user, segments, _hasHydrated, profile, profileError, profileLoading, router, signOut]);

  // DIAGNOSTIC: mirror the routing-effect deps to log which dep changes between fires.
  useDepsTracker('AuthGate.routing', [isNavigationReady, user, segments, _hasHydrated, profile, profileError, profileLoading, router, signOut]);

  // WF3 M1+M2+M3 #12 (DeepSeek): stale-profile loading guard. Renders
  // BEFORE the reactivation modal + retry UI checks because a UID-change-
  // mid-fetch can produce a profile whose user_id !== user.uid; the
  // existing reactivation/retry checks would not catch that. Guarded on
  // `user` so the cold-boot signed-out flow still falls through to the
  // sign-in screen rather than an opaque loading guard with no user.
  if (staleProfile && user) {
    return <SubscriptionLoadingGuard />;
  }

  // Reactivation modal — Spec 93 §3.6 Step 4
  if (reactivationState && user) {
    const deletionDate = new Date(reactivationState.account_deleted_at);
    deletionDate.setDate(deletionDate.getDate() + 30);
    const formattedDate = deletionDate.toLocaleDateString('en-CA', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
    const bodyText =
      reactivationState.days_remaining === 0
        ? 'Your account is scheduled for deletion today.'
        : `Your account is scheduled for deletion on ${formattedDate}.`;

    const handleReactivate = async () => {
      setReactivating(true);
      setReactivationError(null);
      try {
        await fetchWithAuth('/api/user-profile/reactivate', { method: 'POST' });
        setReactivationState(null);
        // Spec 99 §7.2 — non-trivial invalidate (reactivation handler, bare invalidate)
        logQueryInvalidate('user-profile');
        queryClient.invalidateQueries({ queryKey: ['user-profile'] });
      } catch (err) {
        Sentry.captureException(err, { extra: { context: 'reactivation POST' } });
        // 400 = recovery window has passed (days_remaining=0 race); surface to user
        setReactivationError('Unable to reactivate. Please contact support.');
      } finally {
        setReactivating(false);
      }
    };

    return (
      <Modal transparent animationType="fade" visible>
        <View className="flex-1 items-center justify-center bg-black/70 px-6">
          <View className="w-full rounded-2xl bg-zinc-900 p-6 border border-zinc-800">
            <Text className="text-zinc-100 text-lg font-semibold mb-2">
              Welcome back.
            </Text>
            <Text className="text-zinc-400 text-sm mb-6 leading-relaxed">
              {bodyText} Reactivate to keep your account?
            </Text>
            <TouchableOpacity
              onPress={() => { void handleReactivate(); }}
              disabled={reactivating}
              className="bg-amber-500 rounded-xl py-4 items-center mb-3 min-h-[52px] justify-center"
            >
              {reactivating
                ? <ActivityIndicator color="#000" />
                : <Text className="text-black font-semibold text-base">Reactivate</Text>}
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => { void signOut(); }}
              className="rounded-xl py-4 items-center min-h-[52px] justify-center border border-zinc-700"
            >
              <Text className="text-zinc-400 text-base">Sign Out</Text>
            </TouchableOpacity>
            {reactivationError ? (
              <Text className="text-red-400 text-xs text-center mt-3">
                {reactivationError}
              </Text>
            ) : null}
          </View>
        </View>
      </Modal>
    );
  }

  // Network / server error retry prompt — Spec 95 §4 fetch failure behavior
  if (user && profileError && !(profileError instanceof AccountDeletedError) &&
      !(profileError instanceof ApiError && profileError.status === 404)) {
    return (
      <View className="flex-1 items-center justify-center bg-zinc-950 px-6">
        <Text className="text-zinc-100 text-base font-semibold mb-2 text-center">
          Could not load your profile.
        </Text>
        <Text className="text-zinc-500 text-sm mb-8 text-center">
          Check your connection and try again.
        </Text>
        <TouchableOpacity
          onPress={() => queryClient.refetchQueries({ queryKey: ['user-profile'] })}
          className="bg-amber-500 rounded-xl px-8 py-4 min-h-[52px] items-center justify-center"
        >
          <Text className="text-black font-semibold text-base">Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return null;
}

// Mounts the Supabase onAuthStateChange listener once at app boot. The store
// receives the session (or null on sign-out) and AuthGate routes accordingly.
// Lives in its own component so the listener subscribe/unsubscribe lifecycle
// is tied to RootLayout mount/unmount — not to AuthGate re-renders.
function SupabaseAuthListener() {
  trackRender('SupabaseAuthListener');
  useEffect(() => {
    const unsubscribe = initSupabaseAuthListener();
    return unsubscribe;
  }, []);
  return null;
}

// P2-D4 email-confirmation deep-link catch (P2-F3.4 resolution): expo-router
// ~6.0.23 extracts custom-scheme URLs as host+pathname, so
// `maxbld://auth/confirm` maps to route path `/auth/confirm` — which no file
// inside the stripped `(auth)` group can match. This listener catches the
// confirmation URL (cold-start initial URL + warm `url` events), parses the
// one-time PKCE `?code=`, and forwards into the `/(auth)/confirm` route,
// which owns the `exchangeCodeForSession` call + error states. Every other
// URL (push deep links, OAuth redirects) is ignored — parseConfirmDeepLink
// returns null for non-confirmation URLs.
function EmailConfirmLinkCatcher() {
  trackRender('EmailConfirmLinkCatcher');
  const router = useRouter();
  useEffect(() => {
    const handleUrl = (url: string | null | undefined) => {
      if (!url) return;
      const parsed = parseConfirmDeepLink(url);
      if (!parsed) return;
      router.replace(
        parsed.code
          ? `/(auth)/confirm?code=${encodeURIComponent(parsed.code)}`
          : '/(auth)/confirm',
      );
    };
    void Linking.getInitialURL().then(handleUrl);
    const subscription = Linking.addEventListener('url', ({ url }) => handleUrl(url));
    return () => subscription.remove();
  }, [router]);
  return null;
}

function NotificationHandlers() {
  trackRender('NotificationHandlers');
  const router = useRouter();
  const incrementUnread = useNotificationStore((s) => s.incrementUnread);
  const clearUnread = useNotificationStore((s) => s.clearUnread);
  const [toast, setToast] = useState<ToastState | null>(null);

  useEffect(() => {
    // Background tap: route to the correct screen
    const tapSubscription = Notifications.addNotificationResponseReceivedListener((response) => {
      const data = response.notification.request.content.data as {
        notification_type?: string;
        route_domain?: string;
        entity_id?: string;
      };
      if (!data) return;

      const routeDomain = data.route_domain;
      const entityId = data.entity_id;

      // navigate() switches tab without pushing a stack frame; push() stacks the detail on top.
      if (routeDomain === 'flight_board') {
        // P25 25D — tapping a notification is an explicit acknowledgement, so
        // clear the unread dot here too (pre-P25 it only cleared on tab focus,
        // leaving a stale dot when the tap deep-linked straight to a detail).
        clearUnread();
        router.navigate('/(app)/flight-board');
        if (entityId) {
          router.push(`/(app)/[flight-job]?id=${entityId}`);
        }
      } else {
        router.navigate('/(app)/');
        if (entityId) {
          router.push(`/(app)/[lead]?id=${entityId}`);
        }
      }
    });

    // Foreground: show in-app toast instead of system notification
    const foregroundSubscription = Notifications.addNotificationReceivedListener((notification) => {
      const data = notification.request.content.data as {
        notification_type?: string;
        route_domain?: string;
        entity_id?: string;
        urgency?: string;
      };
      const title = notification.request.content.title ?? '';
      const body = notification.request.content.body ?? '';
      const notificationType = (data?.notification_type ?? 'NEW_HIGH_VALUE_LEAD') as NotificationType;

      successNotification();

      // Badge increments for any flight_board-domain notification; the route_domain is
      // the correct discriminator (START_DATE_URGENT also targets the flight board).
      if (data?.route_domain === 'flight_board') {
        incrementUnread();
      }

      setToast({
        title,
        body,
        notificationType,
        entityId: data?.entity_id,
        routeDomain: data?.route_domain,
      });
    });

    return () => {
      tapSubscription.remove();
      foregroundSubscription.remove();
    };
  }, [router, incrementUnread, clearUnread]);

  if (!toast) return null;

  return (
    <NotificationToast
      title={toast.title}
      body={toast.body}
      notificationType={toast.notificationType}
      onDismiss={() => setToast(null)}
      onTap={() => {
        // Mirror the background-tap routing: navigate() for tab switch, push() for detail;
        // entity route MUST branch on routeDomain so flight_board items reach [flight-job].
        if (toast.routeDomain === 'flight_board') {
          router.navigate('/(app)/flight-board');
          if (toast.entityId) {
            router.push(`/(app)/[flight-job]?id=${toast.entityId}`);
          }
        } else {
          router.navigate('/(app)/');
          if (toast.entityId) {
            router.push(`/(app)/[lead]?id=${toast.entityId}`);
          }
        }
        setToast(null);
      }}
    />
  );
}

// task-479 (PLAN-479-phone-now commit 3; RR-0546, MORNING-DECISIONS.md:2824): the MaxBLD pages are Daylight, so the status bar draws dark icons
// on the light ground; the lead app (not reachable, RR-0499) keeps its light icons on its dark screens. One StatusBar, at the root.
const STATUS_BAR_STYLE = APP_PRODUCT === 'parcel_tool' ? 'dark' : 'light';

export default function RootLayout() {
  trackRender('RootLayout');
  return (
    <ErrorBoundary>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <StatusBar style={STATUS_BAR_STYLE} />
        <PersistQueryClientProvider
          client={queryClient}
          persistOptions={{
            persister: mmkvPersister,
            maxAge: 1000 * 60 * 60 * 24,
            // WF3 PII layer-boundary fix (Spec 99 §2.1, follow-up to the
            // Phase 7 adversarial review): exclude the user-profile
            // query from MMKV persistence. The query carries 5 PII
            // identity fields (full_name / phone_number / company_name
            // / email / backup_email); MMKV is Layer 4a (UNENCRYPTED on
            // disk per `mmkvPersister.ts:11` — no encryptionKey passed
            // to createMMKV). Spec 99 §2.1 mandates Layer 4b SecureStore
            // for PII. The query stays in-memory normally; cold-boot
            // mobile re-fetches from server (the canonical source).
            // Other queries (`['lead-feed']`, `['flight-board']`,
            // `['notification-prefs']`) carry only public permit data
            // or non-PII toggles and continue to persist normally.
            dehydrateOptions: {
              shouldDehydrateQuery: shouldDehydrateQueryFn,
            },
            // WF3 follow-up amendment (code-reviewer CRITICAL 1):
            // `shouldDehydrateQuery` only filters WRITES to MMKV. On
            // cold boot, `mmkvPersister.restoreClient()` returns the
            // full pre-WF3 blob (which includes the user-profile PII
            // query), and TanStack hydrates it into memory before the
            // dehydrate filter ever runs. Bumping `buster` from the
            // default '' to 'wf3-pii-strip-1' forces a one-time full
            // cache flush on every existing client at the deploy
            // moment — TanStack compares the persisted `buster` field
            // against this value and calls `removeClient()` on
            // mismatch. The `isPersistedClient` shape guard at
            // `mmkvPersister.ts:29` already validates the field exists.
            buster: 'wf3-pii-strip-1',
          }}
        >
          <SupabaseAuthListener />
          <EmailConfirmLinkCatcher />
          <AuthGate />
          <NotificationHandlers />
          <Stack screenOptions={{ headerShown: false }} />
        </PersistQueryClientProvider>
      </GestureHandlerRootView>
    </ErrorBoundary>
  );
}
