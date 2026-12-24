// SPEC LINK: docs/specs/03-mobile/100_mobile_parcel_cost_tool.md §3.2 and §4 (dated notes 2026-11-12, MF-48 Stage B / MF-74)
//            docs/specs/02-web-admin/126_maxbld_surface_standard.md §11a.7 dated note 2026-11-12 (Stage B), §11b (a page = descriptor + content +
//            library), §0b item 11 (navigation is a route); docs/specs/03-mobile/99_mobile_state_architecture.md §4 (query keys), §6.5 (stable gates)
//
// Surface S-001 `mobile_parcel_detail` — the lot report (MF-48 Stage B with MF-74; operator 2026-11-12 "Ball y", B-1 a and B-2 a; 2026-11-11
// "you can get rid of the old report it serves no purpose" and "Q1 a Q2 i"). The mount file of the REPORT surface: the lookup query, the two
// callbacks and the host. Everything it shows comes from the binding (ReportBinding.tsx), the shared renderer and the generated content slice;
// the page view itself is built on the server by MF-57's core and sent as `page` (null for every lot until MB-44, so the approved miss text shows).
// Offline, the persisted query cache (mobile/app/_layout.tsx, 24 h) still serves a fetched page. Back goes back with history, else to the Lookup
// route (the MF-53 rule, NAV-AUDIT #3). The old hand-built screen, its sponsor slot and its phone formatting are retired (MF-74 Q2 i).
// task-267 LOAD.2 + task-317 LOAD.4 (PLAN-267-v2 step 7): the reads and the clock come from useReportScreen (the fast read first, then the report read);
// the screen is reportScreenState over their stable signals (no isFetching); the wall stays the first branch while no page is shown.
// task-269 McApp card 3 (PLAN-269-v6 M6; RR-0535 Q2 A, MORNING-DECISIONS.md:2760; RR-0536 :2766): Track this lot. The list query ['parcel-tracked'] says
// whether the lot is tracked already (it opens reading Tracked); a press posts once (a second press while it runs posts nothing); a 200 reads Tracked and
// refreshes the list; a failure leaves Track this lot with "We couldn't track this lot. Try again.".
// MF-106 (task-484 commit 5, plan fold 10; RR-0652, RR-0661 A1, RR-0662): the favourite heart on each option frame, for a saved lot only, from useHeart (the
// Track pattern: one press at a time, busy, the cache written on 200, haptics; no offline queue).
// task-499 W (MF-114; PLAN-499-v4 section 4 W): the loading story. The hook gets this phone's remembered semi answer (the story's form rule); the route
// passes the story's signals into reportScreenState (always: storyDone and stageFailed, absent read as no story) and the stage to the host.
// task-510 (MF-133; PLAN-510-v3b section B, RULING 3): the story carries the stored match address (r.address), the loading cover's address until the page
// is in; the bar keeps the address as typed (addrParam).
// task-565 (MF-153 C3; PLAN-565-v3 sections 4 and 5.2; the mock's #trk M:6494, M:7014, M:7017, showSave M:7263): Track this lot becomes the lot heart in
// the bar's address pill. K1: the screen's own answers are kept per lot (the sets savedFor and removedFor, the toast's lot), each compared with parcelId; tracked is
// true, false, or null while the list is not loaded (the heart neutral, no toast). Off, a press posts (POST); on, or the toast's Undo, it removes (DELETE,
// D3: Undo only after a track, never after an untrack). K3: one write in flight per lot (a Set by parcelId). K4: the toast is keyed by the lot; a toast of
// another lot is never drawn, and the host clears its timer on a new toast, a parcel change and unmount. Haptics: light on the press, success on a track
// 200, error on a failure. The writes are online-only (Spec 90 dated exception). An already tracked lot answers the same body (grounder ruling
// G-C3-already-and-wording 1): a lot the list holds opens with the heart on and never posts.
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { errorNotification, lightImpact, successNotification } from '@/lib/haptics';
import type { ToastKind } from '@/components/surfaces/ReportBinding';
import { useLocalSearchParams } from 'expo-router';
import { ReportPageHost } from '@/components/surfaces/ReportPageHost';
import { REPORT_SLICE, reportScreenState } from '@/components/surfaces/ReportBinding';
import { useReduceMotionRead, useReportScreen } from '@/hooks/useParcelLookup';
import { useUnitsStore } from '@/store/unitsStore';
import { useGoBack, useSettledRedirect } from '@/hooks/useParcelPageHooks';
import { useWallState } from '@/hooks/useWallState';
import { useHeart, useTrackedLots, useTrackedLotWrites } from '@/hooks/useTrackedLots';
import { useHouseDetails } from '@/hooks/useHouseDetails';
import { ADDR_PARAM, needsSemiQuestion, semiFromRouteOrStore, semiQuestionRoute, SEMI_PARAM } from '@/lib/lotForm';
import { useSemiAnswersStore } from '@/store/semiAnswersStore';

/** task-565 K1: a set of lot ids less one (the same set when it is absent). */
const without = (s: ReadonlySet<string>, id: string): ReadonlySet<string> => (s.has(id) ? new Set([...s].filter((x) => x !== id)) : s);

export default function ParcelReportScreen() {
  const { parcelId, [SEMI_PARAM]: semi, [ADDR_PARAM]: addr } = useLocalSearchParams<{ parcelId: string; semi?: string; addr?: string }>();
  // task-480 commit 4 (item 11; RR-0532 W2 A, RR-0576 Q5): the bar title is the address as typed or tapped (addr) on every state, a miss included; with
  // none (the map page, a deep link) the stored match address. Drawn as plain text; capped where it is written (lotForm.ts addrParam).
  const addrParam = typeof addr === 'string' && addr.trim() !== '' ? addr : undefined;
  // task-480 commit 3 (item 10; RR-0532 W1 A): the route value first, else this phone's remembered answer (semiAnswersStore, read by selector), so an answered
  // lot reopened here is not asked again and its reads go out with semi=answered (the server holds an unsure lot's page without it).
  const remembered = useSemiAnswersStore((s) => (parcelId ? s.answers[parcelId] : undefined));
  const semiParam = semiFromRouteOrStore(typeof semi === 'string' ? semi : undefined, remembered);
  const r = useReportScreen(parcelId, semiParam, remembered);
  const { data, isFetching, error } = r;
  // task-452 SEARCHFIX.4: a refused lookup (limit, expired) shows the wall once the entitlement read has answered; while it is pending the loading
  // lifecycle shows, never the error one; a shown report is never replaced (the wall is drawn only while view is null).
  const { kind: wallKind, wall } = useWallState(error);
  // SEMI-B (operator "semi ask a", 2026-11-13): an unsure lot (the doubt band of Spec 78 O-4) is asked the one question BEFORE the report shows. The
  // redirect fires once, on the first settled data (Spec 99 §6.5), never on a background refetch; a `semi` param means it was answered, and an older
  // server that sends no lotForm never asks. Clear semis and clear detached lots stay on the report.
  const ask = needsSemiQuestion(data, semiParam);
  useSettledRedirect(ask && parcelId ? semiQuestionRoute(parcelId, addrParam) : null, isFetching);
  // SRCH.METER-2 (task-360, UX-2c): the server holds an unsure lot's page (null) until the answer, so while the question is owed the screen shows the loading
  // state, never the miss text, on the settled render before the redirect above fires.
  const { view, lifecycle, screen } = reportScreenState({
    data: data && !ask ? { page: data.page ?? null } : undefined, checked: ask ? null : r.checked, isError: r.isError, elapsedMs: r.elapsedMs,
    // task-572 C6 (D1; RR-1163, RR-1166 over RR-0176's minimum on the Skip path only): Skip passes the lines minimum; the page must still be in
    gaveUp: r.gaveUp, answeredThisVisit: r.answeredThisVisit && !ask, opened: r.opened, linesFull: r.linesFull || (r.skipped ?? false),
    storyDone: r.storyDone ?? true, stageFailed: r.stageFailed ?? false,
  });
  const onBack = useGoBack();
  const motionRead = useReduceMotionRead();
  // task-565 C4 (plan 2 U6): the phone's Units choice, one store for every lot (K7), reset at sign-out
  const units = useUnitsStore((s) => s.units);
  const setUnits = useUnitsStore((s) => s.setUnits); // task-565 C2: the frame's Reduce Motion read, passed to the host
  const trackedList = useTrackedLots();
  const { track: postTrack, remove: deleteTrack } = useTrackedLotWrites();
  // K1 (prior: saved and saveFailed booleans of the screen, not keyed by the lot)
  const [savedFor, setSavedFor] = useState<ReadonlySet<string>>(() => new Set());
  const [removedFor, setRemovedFor] = useState<ReadonlySet<string>>(() => new Set());
  const [toast, setToast] = useState<{ kind: ToastKind; parcelId: string; key: string } | null>(null);
  // K3 (prior: one saving ref for the screen)
  const inFlight = useRef(new Set<string>());
  const [busyFor, setBusyFor] = useState<string | null>(null);
  const seq = useRef(0);
  // output review round 1 review#4 (grounder ruling G-R1-FOLD item 6): null only while the list read is pending; a failed read is untracked, so the heart
  // stays live and a press POSTs. Prior: null whenever data was undefined, a failed read included (the heart stayed neutral and dead).
  const listed = trackedList.data !== undefined ? trackedList.data.lots.some((l) => l.parcelId === parcelId) : trackedList.isError ? false : null;
  const tracked: boolean | null = !parcelId ? null : removedFor.has(parcelId) ? false : savedFor.has(parcelId) ? true : listed;
  const show = useCallback((kind: ToastKind, id: string) => { seq.current += 1; setToast({ kind, parcelId: id, key: `${id}:${seq.current}` }); }, []);
  const onTrack = useCallback(() => {
    if (!parcelId || inFlight.current.has(parcelId) || tracked !== false) return;
    const id = parcelId;
    inFlight.current.add(id);
    setBusyFor(id);
    lightImpact();
    postTrack(id)
      .then(() => { setSavedFor((s) => new Set([...s, id])); setRemovedFor((s) => without(s, id)); show('tracked', id); successNotification(); })
      .catch(() => { show('track_failed', id); errorNotification(); })
      .finally(() => { inFlight.current.delete(id); setBusyFor((b) => (b === id ? null : b)); });
  }, [parcelId, postTrack, show, tracked]);
  const onUntrack = useCallback(() => {
    if (!parcelId || inFlight.current.has(parcelId) || tracked !== true) return;
    const id = parcelId;
    inFlight.current.add(id);
    setBusyFor(id);
    lightImpact();
    setToast((x) => (x?.parcelId === id && x.kind === 'tracked' ? null : x));
    deleteTrack(id)
      .then(() => { setRemovedFor((s) => new Set([...s, id])); setSavedFor((s) => without(s, id)); setToast((x) => (x?.parcelId === id ? null : x)); })
      .catch(() => { show('untrack_failed', id); errorNotification(); })
      .finally(() => { inFlight.current.delete(id); setBusyFor((b) => (b === id ? null : b)); });
  }, [parcelId, deleteTrack, show, tracked]);
  const onToastDone = useCallback((key: string) => setToast((x) => (x?.key === key ? null : x)), []);
  // K4: a parcel change drops the toast of the lot left behind (the host's timer goes with it)
  useEffect(() => { setToast((x) => (x !== null && x.parcelId !== parcelId ? null : x)); }, [parcelId]);
  const shownToast = toast !== null && toast.parcelId === parcelId ? { kind: toast.kind, key: toast.key } : null;
  const heart = useHeart(parcelId, trackedList, tracked === true);
  // task-556 (MF-144, PLAN-556-v5 section 3.7): the house details submit of this lot; the host draws the form only while the server sends house_details_open.
  const houseSubmit = useHouseDetails(parcelId);
  const waiting = view === null && wallKind === 'wait';
  return (
    <ReportPageHost
      view={view} lifecycle={waiting ? 'loading' : lifecycle} content={REPORT_SLICE.content} onRetry={r.retry} onBack={onBack} wall={view === null ? wall : null}
      screen={waiting ? 'holding' : screen} checked={ask ? null : r.checked} lineElapsedMs={r.lineElapsedMs} address={addrParam ?? r.address} onOpen={r.open}
      track={{ state: { tracked, busy: busyFor !== null && busyFor === parcelId }, onTrack, onUntrack, toast: shownToast, onToastDone }} heart={heart} house={{ submit: houseSubmit }} motion={motionRead} units={units} onUnits={setUnits} lotKey={parcelId ?? null}
      story={r.plays && !ask && parcelId ? {
        key: `${parcelId}:${r.startAt}`, startAt: r.startAt, reduceMotion: r.reduceMotion || !r.story, stage: r.stage, stageFailed: r.stageFailed,
        page: data?.page ?? null, address: r.address, onFailed: r.markStageFailed,
        skip: r.skip, skipped: r.skipped, storyDone: r.storyDone, elapsedMs: r.elapsedMs, // task-572 C6: Skip and the pill's showing
      } : null}
    />
  );
}
