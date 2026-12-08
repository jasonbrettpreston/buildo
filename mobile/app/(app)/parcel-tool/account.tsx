// SPEC LINK: docs/specs/03-mobile/100_mobile_parcel_cost_tool.md §4 (screens)
//            docs/specs/00-architecture/116_multi_product_architecture.md (OD5 — MaxBLD is its own
//            product; no lead-gen concepts in scope A)
//            docs/specs/03-mobile/97_mobile_settings_notifications_offboarding.md §3.1-3.2 (sign out, delete account)
//
// Surface S-073 `mobile_parcel_account` — the Account tab of the S-004 product shelf (operator ruling 2026-09-16 (c)).
// Dated 2026-11-26 (task-271, McApp card 2, PLAN-271-v2 M5; RR-0498 item 3, MORNING-DECISIONS.md:2593 "3. y": Account first version with sign-out, plan
// and reports used, delete account, support links; prior text: the placeholder that said "Your MaxBLD account settings will live here."): the tab is the
// first mount of the converted surface, on the wall host's shape. It reads the entitlement read (useParcelEntitlement), picks the state with accountKind and
// draws the rows of screens.mobile_parcel_account through the shared SurfaceRenderer. The lead settings screen (S-036) is still not reused (OD5).
// Dated 2026-12-08 (task-523, the Account commit, C3; RR-0914, RR-0918; account.html:262-282): the tab also reads the session email (the auth store user)
// and the existing tracked read (useTrackedLots, its count field only), for the Email and Tracked Lots rows; while that read loads or after it failed the
// row is left out and the rest of the page draws.
// Dated 2026-12-08 (task-523 round-1 fix, out-code-review-p1#3): a failed tracked read is logged once per error (logTrackedReadFailure, Sentry, with the
// read name only, never the email), as the web logs its count read (maxbld-account.ts); fetchTrackedLots logs only a schema failure and the query client
// has no onError. The library call sits in the hook module: a mount file may not import it (C-2).
import { useEffect, useMemo } from 'react';
import { useRouter } from 'expo-router';
import { SurfaceRenderer, type SurfaceActions, type SurfaceTree } from '@/components/surfaces/SurfaceRenderer';
import { ACCOUNT_SLICE, accountData, accountKind, accountProps } from '@/components/surfaces/AccountBinding';
import { useParcelEntitlement } from '@/hooks/useParcelLookup';
import { logTrackedReadFailure, useTrackedLots } from '@/hooks/useTrackedLots';
import { useAuthStore } from '@/store/authStore';
import { openMaxbldPage } from '@/lib/maxbldHelp';

const NOOP = (): void => undefined;

export default function ParcelAccountScreen() {
  const router = useRouter();
  const signOut = useAuthStore((s) => s.signOut);
  const email = useAuthStore((s) => s.user?.email ?? null);
  const { data, isError, refetch } = useParcelEntitlement();
  const tracked = useTrackedLots();
  useEffect(() => {
    if (tracked.isError) logTrackedReadFailure(tracked.error, 'account tracked count read');
  }, [tracked.isError, tracked.error]);
  const kind = accountKind({ data, isError });
  const s = {
    kind,
    reportsUsed: data?.reportsUsed ?? null,
    reportsLimit: data?.reportsLimit ?? null,
    resetsOnDisplay: data?.resetsOnDisplay ?? null,
    email: typeof email === 'string' && email !== '' ? email : null,
    trackedCount: tracked.data?.count ?? null,
    pastDue: data?.status === 'past_due',
  };
  const actions = useMemo<SurfaceActions>(
    () => ({
      change_input: NOOP, set_input: NOOP, select: NOOP, back: NOOP,
      retry: () => { void refetch(); },
      push: (route: string) => router.push(route as never),
      sign_out: () => { void signOut(); },
      open_page: (page) => { void openMaxbldPage(page); },
    }),
    [refetch, router, signOut],
  );
  return <SurfaceRenderer tree={accountProps(s) as SurfaceTree} content={ACCOUNT_SLICE.content} data={accountData(s)} actions={actions} />;
}
