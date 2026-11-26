// SPEC LINK: docs/specs/00-architecture/116_multi_product_architecture.md §3 (dated note 2026-11-26: the MaxBLD app inside the one project),
//            docs/specs/03-mobile/99_mobile_state_architecture.md §4 (the B1 entitlement key, a reader), §6.5 (stable gate signals), §7.3 (route_decision),
//            docs/specs/03-mobile/100_mobile_parcel_cost_tool.md §4 (the Opening surface).
//
// task-313 McApp card 1, the front door (PLAN-313-v1 M5; RR-0499 "1a", MORNING-DECISIONS.md:2598: sign-in straight to search, the MaxBLD bar the only bar,
// the lead-app screens kept in the code unreachable; RR-0503 Q1 A: the plan check is the server 403, not this gate). The (app) group's layout in the MaxBLD
// build ((app)/_layout.tsx routes on APP_PRODUCT). It reads the entitlement read (useParcelEntitlement, the search page's query key) for offline and error
// only, and decides with decideMaxbldGate (mobile/src/lib/appShell.ts):
//   loading / offline / error -> the Opening page (mobile_parcel_opening) through the shared SurfaceRenderer; Try again refetches;
//   redirect -> expo-router <Redirect> to the Lookup (a convenience, not the control: the retained lead routes are protected by server authorisation);
//   enter    -> <Slot/>, the existing parcel-tool Stack and its ParcelShelf (Lookup, Tracked Lots, Account), the one MaxBLD bar.
// The only time bound is REPORT_GIVE_UP_MS (the registered 60 000, task-267's export); no setting of its own.
// Dated 2026-11-26 (task-271, McApp card 2, PLAN-271-v2 M3; RR-0523 Q2 A, MORNING-DECISIONS.md:2710, "it belongs at the front door - why make them search
// first"; prior text kept): the sentences "for offline and error only" and "the plan check is the server 403, not this gate" are superseded for the front
// door. The read's status also picks the no-plan page (no parcel_tool row, or an account in its deletion window) and its 403 ACCOUNT_DELETED picks Keep your
// account? (Spec 96 section 10 step 2: no app content); Account and Delete account still enter. The server 403s stay the control.
//   no_plan  -> the Opening's no-plan page: I've set up my plan re-reads (Connecting… while it runs, then the still-no-plan line, or the route), Account,
//               Log out;
//   deleted  -> the Opening's Keep your account? page: Keep my account posts /api/user-profile/reactivate once, then invalidates the read; Log out.
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Redirect, Slot, useRouter, useSegments } from 'expo-router';
import { SurfaceRenderer, type SurfaceActions, type SurfaceTree } from '@/components/surfaces/SurfaceRenderer';
import { OPENING_SLICE, openingData, openingProps } from '@/components/surfaces/OpeningBinding';
import { REPORT_GIVE_UP_MS, useParcelEntitlement } from '@/hooks/useParcelLookup';
import { useAuthStore } from '@/store/authStore';
import { decideMaxbldGate, isNoPlanStatus, MAXBLD_LOOKUP_ROUTE } from '@/lib/appShell';
import { track } from '@/lib/analytics';
import { AccountDeletedError } from '@/lib/errors';
import { useKeepAccount } from '@/hooks/useKeepAccount';

const NOOP = (): void => undefined;

export function MaxbldAppGate() {
  const user = useAuthStore((s) => s.user);
  const hydrated = useAuthStore((s) => s._hasHydrated);
  const signOut = useAuthStore((s) => s.signOut);
  const segments = useSegments();
  const router = useRouter();
  const { data, error, status, fetchStatus, refetch } = useParcelEntitlement();
  const hasData = data !== undefined;
  // task-271 M2/M3: the served 403 ACCOUNT_DELETED, and data whose status is no plan.
  const deletedError = error instanceof AccountDeletedError ? error : null;
  const noPlan = hasData && isNoPlanStatus(data?.status);
  // task-271 M3: the re-read the person asked for (checking while it runs; asked when it ended without error; checkFailed when it ended in error), and
  // Keep my account (keeping while the post runs; keepFailed when it failed and the read still answers the 403), held by useKeepAccount (the mount import
  // rule, bindings.json mount_internal).
  const [checking, setChecking] = useState(false);
  const [asked, setAsked] = useState(false);
  const [checkFailed, setCheckFailed] = useState(false);
  const { keep: keepAccount, keeping, failed: keepFailed, clearFailed: clearKeepFailed } = useKeepAccount(refetch);

  // The give-up clock: from mount, restarted by Try again (a new start always re-renders, even when the clock had already read the same instant).
  // One timer re-renders the gate when the bound passes while the read has no data.
  const [since, setSince] = useState(() => Date.now());
  const [now, setNow] = useState(since);
  useEffect(() => {
    if (hasData) return undefined;
    const t = setTimeout(() => setNow(Date.now()), Math.max(0, since + REPORT_GIVE_UP_MS - Date.now()));
    return () => clearTimeout(t);
  }, [hasData, since]);

  const gate = decideMaxbldGate({
    hydrated,
    signedIn: !!user,
    read: { status, fetchStatus, hasData },
    segments,
    pendingMs: Math.max(0, now - since),
    giveUpMs: REPORT_GIVE_UP_MS,
    deleted: deletedError !== null && !keepFailed,
    noPlan,
    checking,
    checkFailed: checkFailed || (deletedError !== null && keepFailed),
  });

  // Spec 99 §7.3 router decision telemetry: DEV-only, once per redirect answer.
  useEffect(() => {
    if (gate !== 'redirect') return;
    if (__DEV__) {
      track('route_decision', {
        authority: 'MaxbldAppGate',
        branch: 'redirect',
        from: segments.join('/') || '(root)',
        to: MAXBLD_LOOKUP_ROUTE,
        reason: 'maxbld_front_door',
      });
    }
  }, [gate, segments]);

  const tryAgain = useCallback(() => {
    const t = Date.now();
    setSince(t);
    setNow(t);
    clearKeepFailed();
    void refetch();
  }, [refetch, clearKeepFailed]);
  // task-271 M3: I've set up my plan (and Try again after it failed): Connecting… while the re-read runs; then the still-no-plan line or the route.
  const checkPlan = useCallback(async () => {
    setChecking(true);
    setCheckFailed(false);
    clearKeepFailed(); // task-271 round 1 (p3#1): a re-check starts the Keep failure over, so a still-served 403 draws Keep your account? again
    let failed = false;
    try {
      const r = await refetch();
      failed = r?.status === 'error';
    } catch {
      failed = true;
    }
    setChecking(false);
    if (failed) setCheckFailed(true);
    else setAsked(true);
  }, [refetch, clearKeepFailed]);
  const actions = useMemo<SurfaceActions>(
    () => ({
      change_input: NOOP, set_input: NOOP, select: NOOP, back: NOOP,
      retry: gate === 'no_plan' || checkFailed ? () => { void checkPlan(); } : tryAgain,
      push: (route: string) => router.push(route as never),
      sign_out: () => { void signOut(); },
      keep_account: () => { void keepAccount(); },
    }),
    [gate, checkFailed, checkPlan, tryAgain, router, signOut, keepAccount],
  );

  // The order is the fence (src/tests/surfaces/parcel-tool-fence.infra.test.ts): the Opening and the redirect return before the route is drawn.
  if (gate === 'loading' || gate === 'offline' || gate === 'error') {
    return <SurfaceRenderer tree={openingProps({ kind: gate }) as SurfaceTree} content={OPENING_SLICE.content} data={openingData()} actions={actions} />;
  }
  // task-271 M3: the no-plan page and Keep your account? (no app content, Spec 96 section 10 step 2).
  if (gate === 'no_plan') {
    return <SurfaceRenderer tree={openingProps({ kind: asked ? 'none' : 'no_plan' }) as SurfaceTree} content={OPENING_SLICE.content} data={openingData()} actions={actions} />;
  }
  if (gate === 'deleted') {
    const s = { kind: 'deleted' as const, deletesOn: deletedError?.deletes_on_display ?? '', keeping };
    return <SurfaceRenderer tree={openingProps(s) as SurfaceTree} content={OPENING_SLICE.content} data={openingData(s)} actions={actions} />;
  }
  if (gate === 'redirect') return <Redirect href={MAXBLD_LOOKUP_ROUTE} />;
  return <Slot />;
}
