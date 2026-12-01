// SPEC LINK: docs/specs/03-mobile/100_mobile_parcel_cost_tool.md §3.2 and §4 (dated note 2026-11-13, SEMI-B)
//            docs/specs/02-web-admin/126_maxbld_surface_standard.md §3.1 (LIST), §11b (a page = descriptor + content + library)
//            docs/specs/03-mobile/99_mobile_state_architecture.md §4 (query keys), §6.5 (a redirect fires on the first settled data only)
//            docs/specs/01-pipeline/78_optimal_lot_configuration.md O-4
//
// Surface S-093 `mobile_parcel_semi_question` — the one-question page before the report (operator "semi ask a", 2026-11-13), on the MF-53 "choose your
// lot" pattern (disambiguate.tsx). The mount file of a converted surface: hooks, the redirect effect and the callbacks only; everything it shows comes
// from the binding (SemiQuestionBinding.tsx), the shared renderer and the content file. It reads the SAME query as the report (['parcel-lookup', id]),
// so opening it adds no lookup of its own; the one lookup it issues is the answered one at the tap (below; task-480, prior: on Continue). Nothing is selected at open. The answer is the owner's lot_form_user_override, carried to the report as a route param
// (lotForm.ts; O-12: the pipeline never reads it, no server store); the report REPLACES this page (task-480: after the tap; prior: Continue) so Back from the report never returns here.
// SRCH.SEMI stage 2 (task-319, MF-93; RR-0278): Continue first runs the same lookup (the mutation of useAnswerParcelLookup, FIX.SEMI task-373) with the one flag `semi: 'answered'`, which lets the server count
// the lot once its report is produced, stores the result in the report's cache entry, then opens the report. A failed fetch shows the built error
// state and does not navigate; Try again clears it and the chosen answer is still there.
// task-480 commit 2 (items 9 and 14; RR-0516 "1 y", RR-0532 W6 B, RR-0575): there is no Continue. A tap on an answer selects it, gives a light haptic and
// runs the answered lookup (now the FAST answered read: the stored page or the check lines, no compute); the latch ignores every later tap while it runs;
// the result is stored for the report (useStoreAnsweredLookup: the checking entry, and the report entry with a page) and the report opens. A failure gives
// the error haptic and the built error state; Try again clears it and shows the question; the person taps again. The bar names the lot beside Back.
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SurfaceRenderer, type SurfaceTree } from '@/components/surfaces/SurfaceRenderer';
import { SEMI_QUESTION_SLICE, semiQuestionData, semiQuestionProps } from '@/components/surfaces/SemiQuestionBinding';
import { useAnswerParcelLookup, useParcelLookup, useStoreAnsweredLookup, ParcelLookupSchemaError } from '@/hooks/useParcelLookup';
import { useGoBack, useSettledRedirect } from '@/hooks/useParcelPageHooks';
import { ADDR_PARAM, reportRouteAfterAnswer, SEMI_ANSWERS, type SemiAnswer } from '@/lib/lotForm';
import { errorNotification, lightImpact } from '@/lib/haptics';
import { buildSemiQuestionSituation, SEMI_CONTINUE_WAIT_MS } from '@/lib/semiQuestion';
import { NetworkError } from '@/lib/errors';

export default function SemiQuestionScreen() {
  const router = useRouter();
  const { parcelId, [ADDR_PARAM]: addr } = useLocalSearchParams<{ parcelId?: string; addr?: string }>();
  const id = typeof parcelId === 'string' ? parcelId : '';
  // task-480 commit 4 (item 11; round 3 fold 5): the address as typed or tapped, shown in the bar and forwarded to the report route.
  const typed = typeof addr === 'string' && addr.trim() !== '' ? addr : null;
  const [selected, setSelected] = useState<SemiAnswer | null>(null);
  const { data, isFetching, error, refetch } = useParcelLookup(id || undefined);
  const storeAnswer = useStoreAnsweredLookup();
  const { mutateAsync: answerLookup } = useAnswerParcelLookup();
  const [submitError, setSubmitError] = useState<unknown>(null);
  // task-457 (RR-0456 Q4): the opening wait has a limit; past it the page shows the could-not-load notice with Try again. Data that arrives later replaces it.
  const [waitError, setWaitError] = useState<unknown>(null);
  const [submitting, setSubmitting] = useState(false);
  const submittingRef = useRef(false);
  const mountedRef = useRef(true);
  // Set true in the body too: an effect cleanup followed by a re-run (Fast Refresh, StrictMode) must not leave the guard false (task-361, CR-1).
  useEffect(() => {
    mountedRef.current = true;
    return () => { mountedRef.current = false; };
  }, []);

  const situation = useMemo(() => {
    const shown = submitError ?? error ?? (data ? null : waitError);
    return buildSemiQuestionSituation({ parcelId: id, data, error: shown, isFetching, schemaDrift: shown instanceof ParcelLookupSchemaError, selected, submitting, addr: typed });
  }, [id, data, error, submitError, waitError, isFetching, selected, submitting, typed]);

  // The redirect state (a lot that is not unsure) replaces this page once, on settled data, never on a background refetch.
  const markRedirected = useSettledRedirect(situation.navigate, isFetching);
  const goBack = useGoBack();

  // task-457: the limit is the page's own wait (continue_wait_ms, the same bound the answered lookup uses); it runs only while the page is loading and is cleared on leaving it.
  useEffect(() => {
    if (situation.state !== 'loading') return;
    const t = setTimeout(() => setWaitError(new NetworkError('task-457: the semi page wait limit')), SEMI_CONTINUE_WAIT_MS);
    return () => clearTimeout(t);
  }, [situation.state]);

  // The tap: select, then the answered lookup, stored for the report, then the report; never throws; a tap while it runs is ignored (the latch).
  // No lookup with an empty id (the hook above is guarded the same way); the wait is bounded so the latch cannot stick (task-361, LX-R2, LX-E1):
  // a lookup that does not settle ends in the same built error state as a failed one, and the next tap works.
  const answerAndOpen = useCallback(async (answer: SemiAnswer) => {
    if (!id) return;
    if (submittingRef.current) return;
    submittingRef.current = true;
    setSelected(answer);
    lightImpact();
    setSubmitting(true);
    let result;
    try {
      result = await answerLookup(id);
    } catch (e) {
      if (mountedRef.current) { setSubmitError(e); errorNotification(); }
      return;
    } finally {
      submittingRef.current = false;
      if (mountedRef.current) setSubmitting(false);
    }
    // Left the page while the fetch ran (the server has counted or not): do not open the report behind the user's back.
    if (!mountedRef.current) return;
    storeAnswer(id, result, answer);
    markRedirected();
    router.replace(reportRouteAfterAnswer(id, answer, typed) as never);
  }, [id, answerLookup, storeAnswer, router, markRedirected, typed]);

  const actions = useMemo(
    () => ({
      change_input: () => undefined,
      set_input: () => undefined,
      retry: () => { if (submitError != null) setSubmitError(null); else { setWaitError(null); void refetch(); } },
      // The renderer's `select` carries a string; here it is the answer (the descriptor's deviation entry).
      select: (answer: string) => {
        if ((SEMI_ANSWERS as readonly string[]).includes(answer)) void answerAndOpen(answer as SemiAnswer);
      },
      push: () => undefined, // task-480: no row pushes (Continue is gone); kept so the renderer's action table is unchanged
      back: goBack,
    }),
    [refetch, goBack, submitError, answerAndOpen],
  );

  return (
    <SurfaceRenderer tree={semiQuestionProps(situation) as SurfaceTree} content={SEMI_QUESTION_SLICE.content} data={semiQuestionData(situation)} actions={actions} />
  );
}
