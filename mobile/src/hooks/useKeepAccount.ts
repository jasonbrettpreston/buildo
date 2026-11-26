// SPEC LINK: docs/specs/03-mobile/97_mobile_settings_notifications_offboarding.md §3.2 (the 30-day recovery window),
//            docs/specs/03-mobile/99_mobile_state_architecture.md §4 (the ['parcel-entitlement'] key), §7.2 (a non-trivial invalidate is logged).
//
// task-271 McApp card 2 (PLAN-271-v2 M3; RR-0523 Q2 A, MORNING-DECISIONS.md:2710; plan grounder Cairn-Ground-P271: the Keep-account post moves into a hook,
// because MaxbldAppGate.tsx is a converted surface's mount and may import only the framework and project paths, bindings.json mount_internal) · Keep my
// account on the front door's Keep your account? page. One post of POST /api/user-profile/reactivate (a second call while it runs posts nothing); a success
// invalidates the entitlement read (logged), which then enters; a failure goes to Sentry (the error only, never the token), sets failed and re-reads: a read
// without the 403 enters (the server had restored the account), otherwise the gate draws the error state.
import { useCallback, useRef, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import * as Sentry from '@sentry/react-native';
import { fetchWithAuth } from '@/lib/apiClient';
import { logQueryInvalidate } from '@/lib/queryTelemetry';

export function useKeepAccount(refetch: () => unknown): { keep: () => Promise<void>; keeping: boolean; failed: boolean; clearFailed: () => void } {
  const queryClient = useQueryClient();
  const [keeping, setKeeping] = useState(false);
  const [failed, setFailed] = useState(false);
  const keepRunning = useRef(false);
  const keep = useCallback(async () => {
    if (keepRunning.current) return;
    keepRunning.current = true;
    setKeeping(true);
    try {
      await fetchWithAuth('/api/user-profile/reactivate', { method: 'POST' });
      logQueryInvalidate('parcel-entitlement');
      await queryClient.invalidateQueries({ queryKey: ['parcel-entitlement'] });
    } catch (err) {
      Sentry.captureException(err, { extra: { context: 'MaxbldAppGate keep account POST' } });
      setFailed(true);
      void refetch();
    } finally {
      keepRunning.current = false;
      setKeeping(false);
    }
  }, [queryClient, refetch]);
  const clearFailed = useCallback(() => setFailed(false), []);
  return { keep, keeping, failed, clearFailed };
}
