// SPEC LINK: docs/specs/03-mobile/99_mobile_state_architecture.md §4 B1 (['parcel-tracked'], the dated note of 2026-12-22 on the saved concept);
//            docs/specs/03-mobile/90_mobile_engineering_protocol.md §7 and §14 (the favourite heart's exception: no offline queue, the press waits).
//
// MF-157 (task-569, McAdopt card 11, ADOPT.STORED; PLAN-569-v3 sections 3.5 and 5 T8; RR-1268, RR-1286 item 4) · useConceptHeart, the concept heart's
// hook for task-568 (ADOPT.BUILDIT draws it). The REAL hook under a REAL QueryClient (the useAnswerParcelLookup.hook.test.tsx form), with fetchWithAuth
// mocked: null when the lot is not tracked; a press saves the concept and its option; a press on the saved concept clears it and keeps the option; a
// concept press while the option heart's write is in flight for that lot is ignored (one shared guard per lot); a failure sets failed; the stored concept
// is passed through unfiltered (the fallback when the page no longer offers it is task-568's).
import * as React from 'react';
import { act, renderHook } from '@testing-library/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const mockFetch = jest.fn();
jest.mock('@/lib/apiClient', () => ({ fetchWithAuth: (...a: unknown[]) => mockFetch(...a) }));
jest.mock('@/store/authStore', () => ({ useAuthStore: (sel: (s: unknown) => unknown) => sel({ accessToken: 't' }) }));
jest.mock('@sentry/react-native', () => ({ captureException: jest.fn(), addBreadcrumb: jest.fn() }));
const mockSuccess = jest.fn();
const mockError = jest.fn();
jest.mock('@/lib/haptics', () => ({ successNotification: () => mockSuccess(), errorNotification: () => mockError() }));

import * as Hooks from '@/hooks/useTrackedLots';
import type { TrackedList } from '@/lib/trackedLots';

type ConceptHeart = { state: { option: string | null; concept: string | null; busy: boolean; failed: string | null }; onConceptHeart: (option: string, assetId: string) => void } | null;
// Read through a cast so the type check passes before the export exists (the red run).
const useConceptHeart = (Hooks as unknown as { useConceptHeart: (p: string | undefined, l: { data?: TrackedList; isError: boolean }, t: boolean) => ConceptHeart }).useConceptHeart;
const lot = (favourite: string | null, concept: string | null) => ({
  parcelId: 'P-1', address: '1 Test Ave', optionId: 'o1', optionUnits: null, maxBuild: null, maxCoaBuild: null,
  nearbyCoa: { status: 'none' as const, address: null, date: null }, favourite, concept,
});
const listOf = (favourite: string | null, concept: string | null): { data: TrackedList; isError: boolean } => ({ data: { lots: [lot(favourite, concept)], count: 1, jurisdiction: null }, isError: false });
const mount = <T,>(fn: () => T) => {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  const wrapper = ({ children }: { children: React.ReactNode }) => <QueryClientProvider client={client}>{children}</QueryClientProvider>;
  return renderHook(fn, { wrapper });
};
const echo = () => mockFetch.mockImplementation(async (_p: string, init?: { body?: string }) => ({ data: { concept: null, ...JSON.parse(String(init?.body ?? '{}')) } }));

beforeEach(() => { mockFetch.mockReset(); mockSuccess.mockReset(); mockError.mockReset(); });

describe('MF-157 T8 useConceptHeart', () => {
  it('null when the lot is not tracked, or there is no lot', () => {
    expect(mount(() => useConceptHeart('P-1', listOf(null, null), false)).result.current).toBeNull();
    expect(mount(() => useConceptHeart(undefined, listOf(null, null), true)).result.current).toBeNull();
  });
  it('a press saves the concept and its option, with the success haptic', async () => {
    echo();
    const { result } = mount(() => useConceptHeart('P-1', listOf(null, null), true));
    expect(result.current?.state).toEqual({ option: null, concept: null, busy: false, failed: null });
    await act(async () => { result.current?.onConceptHeart('o2', 'A-1'); });
    expect(mockFetch).toHaveBeenCalledWith('/api/parcels/tracked', { method: 'PATCH', body: JSON.stringify({ parcel_id: 'P-1', favourite: 'o2', concept: 'A-1' }) });
    expect(mockSuccess).toHaveBeenCalledTimes(1);
  });
  it('a press on the saved concept clears it and keeps its option', async () => {
    echo();
    const { result } = mount(() => useConceptHeart('P-1', listOf('o2', 'A-1'), true));
    await act(async () => { result.current?.onConceptHeart('o2', 'A-1'); });
    expect(mockFetch).toHaveBeenCalledWith('/api/parcels/tracked', { method: 'PATCH', body: JSON.stringify({ parcel_id: 'P-1', favourite: 'o2', concept: null }) });
  });
  it('a concept press while the option heart is in flight for that lot is ignored (the shared guard)', async () => {
    let release: (v: unknown) => void = () => undefined;
    mockFetch.mockImplementationOnce(() => new Promise((r) => { release = r; }));
    const { result } = mount(() => ({ heart: Hooks.useHeart('P-1', listOf(null, null), true), concept: useConceptHeart('P-1', listOf(null, null), true) }));
    act(() => { result.current.heart?.onHeart('o1'); });
    act(() => { result.current.concept?.onConceptHeart('o2', 'A-1'); });
    expect(mockFetch).toHaveBeenCalledTimes(1);
    await act(async () => { release({ data: { parcel_id: 'P-1', favourite: 'o1', concept: null } }); });
  });
  it('a failure sets failed (the option of the press) and fires the error haptic', async () => {
    mockFetch.mockRejectedValueOnce(new Error('409 REPORT_NOT_CURRENT'));
    const { result } = mount(() => useConceptHeart('P-1', listOf(null, null), true));
    await act(async () => { result.current?.onConceptHeart('o2', 'A-1'); });
    expect(result.current?.state.failed).toBe('o2');
    expect(mockError).toHaveBeenCalledTimes(1);
  });
  it('the stored concept is passed through unfiltered, even when the page no longer offers it', () => {
    const { result } = mount(() => useConceptHeart('P-1', listOf('o2', 'A-GONE'), true));
    expect(result.current?.state).toEqual({ option: 'o2', concept: 'A-GONE', busy: false, failed: null });
  });
});
