// SPEC LINK: docs/specs/03-mobile/97_mobile_settings_notifications_offboarding.md §3.1-3.2 (delete account, the 30-day window),
//            docs/specs/03-mobile/100_mobile_parcel_cost_tool.md §4 (screens).
//
// task-271 McApp card 2 (PLAN-271-v2 M6; RR-0523 item 4, MORNING-DECISIONS.md:2710 "4. a": delete by a second screen, two buttons, no typing; RR-0525
// "3 yes", :2718, approved this page) · the Delete account page, the second mount of S-073 `mobile_parcel_account` (the confirm rows of
// screens.mobile_parcel_account). Delete account posts POST /api/user-profile/delete once (the existing 30-day delete, unchanged; a second press while it
// runs posts nothing); a success signs out and AuthGate lands on sign-in; a failure shows its line, signs nobody out, and re-reads the entitlement read, so a
// delete the server committed whose answer was lost is drawn by the front door as Keep your account?. Keep my account and the back bar go back, or replace
// to the Account tab when there is no history.
import { useCallback, useMemo, useRef, useState } from 'react';
import { useRouter } from 'expo-router';
import { SurfaceRenderer, type SurfaceActions, type SurfaceTree } from '@/components/surfaces/SurfaceRenderer';
import { ACCOUNT_ROUTE, ACCOUNT_SLICE, accountData, accountProps } from '@/components/surfaces/AccountBinding';
import { useParcelEntitlement } from '@/hooks/useParcelLookup';
import { useAuthStore } from '@/store/authStore';
import { fetchWithAuth } from '@/lib/apiClient';

const NOOP = (): void => undefined;

export default function DeleteAccountScreen() {
  const router = useRouter();
  const signOut = useAuthStore((s) => s.signOut);
  const { refetch } = useParcelEntitlement();
  const [deleting, setDeleting] = useState(false);
  const [failed, setFailed] = useState(false);
  const running = useRef(false);

  const deleteAccount = useCallback(async () => {
    if (running.current) return;
    running.current = true;
    setDeleting(true);
    setFailed(false);
    try {
      await fetchWithAuth('/api/user-profile/delete', { method: 'POST' });
    } catch {
      running.current = false;
      setDeleting(false);
      setFailed(true);
      void refetch();
      return;
    }
    await signOut();
  }, [refetch, signOut]);

  const goBack = useCallback(() => {
    if (router.canGoBack()) router.back();
    else router.replace(ACCOUNT_ROUTE as never);
  }, [router]);

  const actions = useMemo<SurfaceActions>(
    () => ({
      change_input: NOOP, set_input: NOOP, select: NOOP, retry: NOOP, push: NOOP,
      back: goBack,
      delete_account: () => { void deleteAccount(); },
    }),
    [goBack, deleteAccount],
  );
  const s = { kind: failed ? 'delete_failed' as const : 'confirm' as const, reportsUsed: null, reportsLimit: null, resetsOnDisplay: null, deleting };
  return <SurfaceRenderer tree={accountProps(s) as SurfaceTree} content={ACCOUNT_SLICE.content} data={accountData(s)} actions={actions} />;
}
