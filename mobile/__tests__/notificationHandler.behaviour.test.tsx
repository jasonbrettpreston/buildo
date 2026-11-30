// SPEC LINK: docs/specs/03-mobile/90_mobile_engineering_protocol.md §4 (the tech stack; dated note 2026-11-29: Expo SDK 58),
//            docs/specs/03-mobile/92_mobile_engagement_hardware.md §4.2 (foreground pushes show the in-app toast, not the OS banner).
//
// task-467 McApp card 4 (PLAN-467-v2 section 4, T3): the SDK 58 changelog says "foreground notifications are now shown by default unless your
// setNotificationHandler says otherwise". The root layout (mobile/app/_layout.tsx) says otherwise: it imports with expo-notifications mocked so the
// argument of setNotificationHandler is captured; its handleNotification must answer false for the banner, the list, the sound and the badge (the
// silent-foreground intent written beside the handler). Every other import of the root layout is mocked to an empty part, so the test proves only
// the handler. A plant (one key true) turns the check red.
type Behaviour = Record<string, unknown>;
type Handler = { handleNotification: (n: unknown) => Promise<Behaviour> };
let mockHandler: Handler | null = null;

jest.mock('../global.css', () => ({}));
jest.mock('expo-notifications', () => ({
  setNotificationHandler: (h: Handler) => { mockHandler = h; },
  addNotificationResponseReceivedListener: () => ({ remove: () => undefined }),
  addNotificationReceivedListener: () => ({ remove: () => undefined }),
}));
jest.mock('@sentry/react-native', () => ({ init: jest.fn(), captureException: jest.fn(), captureMessage: jest.fn() }));
jest.mock('expo-router', () => ({ Stack: () => null, useRouter: () => ({}), useSegments: () => [], useRootNavigationState: () => undefined }));
jest.mock('react-native-gesture-handler', () => ({ GestureHandlerRootView: () => null }));
jest.mock('@tanstack/react-query-persist-client', () => ({ PersistQueryClientProvider: () => null }));
jest.mock('@/lib/queryClient', () => ({ queryClient: {} }));
jest.mock('@/lib/mmkvPersister', () => ({ mmkvPersister: {} }));
jest.mock('@/lib/persistFilter', () => ({ shouldDehydrateQueryFn: () => true }));
jest.mock('@/store/authStore', () => ({ useAuthStore: () => undefined, initSupabaseAuthListener: () => () => undefined }));
jest.mock('@/lib/confirmEmail', () => ({ parseConfirmDeepLink: () => null }));
jest.mock('@/store/notificationStore', () => ({ useNotificationStore: () => undefined }));
jest.mock('@/hooks/useUserProfile', () => ({ useUserProfile: () => ({}) }));
jest.mock('@/store/onboardingStore', () => ({ useOnboardingStore: { getState: () => ({}) } }));
jest.mock('@/lib/apiClient', () => ({ AccountDeletedError: class {}, ApiError: class {}, fetchWithAuth: jest.fn() }));
jest.mock('@/lib/pushTokens', () => ({ registerPushToken: jest.fn() }));
jest.mock('@/lib/haptics', () => ({ successNotification: jest.fn() }));
jest.mock('@/components/shared/NotificationToast', () => ({ NotificationToast: () => null }));
jest.mock('@/components/ErrorBoundary', () => ({ ErrorBoundary: () => null }));
jest.mock('@/lib/debug/stateDebug', () => ({ trackRender: jest.fn(), useDepsTracker: jest.fn(), wireStoreLogging: jest.fn() }));
jest.mock('@/lib/analytics', () => ({ track: jest.fn() }));
jest.mock('@/lib/queryTelemetry', () => ({ logQueryInvalidate: jest.fn() }));
jest.mock('@/lib/auth/decideAuthGateRoute', () => ({ decideAuthGateRoute: () => ({ kind: 'wait' }) }));
jest.mock('@/lib/appShell', () => ({ APP_PRODUCT: 'parcel_tool' }));
jest.mock('@/components/paywall/SubscriptionLoadingGuard', () => ({ SubscriptionLoadingGuard: () => null }));

const SILENT = ['shouldShowBanner', 'shouldShowList', 'shouldPlaySound', 'shouldSetBadge'];
/** The keys of a handler answer that are not false (the silent-foreground intent wants none). */
export const notSilent = (b: Behaviour): string[] => SILENT.filter((k) => b[k] !== false);

describe('the root notification handler stays silent in the foreground (task-467 T3)', () => {
  it('the root layout registers a handler whose answer is false for banner, list, sound and badge', async () => {
    require('../app/_layout');
    expect(mockHandler).not.toBeNull();
    const answer = await (mockHandler as Handler).handleNotification({});
    expect(notSilent(answer)).toEqual([]);
  });
  it('a plant (the banner key true) turns the check red', () => {
    expect(notSilent({ shouldShowBanner: true, shouldShowList: false, shouldPlaySound: false, shouldSetBadge: false })).toEqual(['shouldShowBanner']);
  });
});
