// SPEC LINK: docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-73 (the house details input), FE-74 (the house details page), FE-05 (no maths
//            in a binding: the hook holds the parse), docs/specs/03-mobile/99_mobile_state_architecture.md §7.2 (invalidate telemetry), §9 (device state);
//            docs/specs/03-mobile/90_mobile_engineering_protocol.md §7 (the dated offline exception, task-556).
//
// MF-144 (task-556, PLAN-556-v5 sections 3.7 and 5 TC6): the phone's house details POST. useHouseDetails(parcelId) returns submit(form): the typed footprint
// text is read here only (commas and spaces removed, then Number), checked against the server's footprint minimum, then POSTed once to
// /api/parcels/house-details. A 200 and a 409 invalidate the lookup once (logQueryInvalidate first); nothing else invalidates; a 409 and a 429 lock the
// form (no re-post). Each outcome is a line KEY the page's parts carry (never server text); haptics from mobile/src/lib/haptics.ts.
import * as React from 'react';
import fs from 'node:fs';
import path from 'node:path';
import { act, renderHook } from '@testing-library/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const mockFetch = jest.fn();
jest.mock('@/lib/apiClient', () => ({ fetchWithAuth: (...a: unknown[]) => mockFetch(...a) }));
const mockLogInvalidate = jest.fn();
jest.mock('@/lib/queryTelemetry', () => ({ logQueryInvalidate: (k: string) => mockLogInvalidate(k) }));
const mockSuccess = jest.fn();
const mockError = jest.fn();
jest.mock('@/lib/haptics', () => ({ successNotification: () => mockSuccess(), errorNotification: () => mockError() }));
const mockMmkvSet = jest.fn();
jest.mock('react-native-mmkv', () => ({ createMMKV: () => ({ getString: () => null, set: (...a: unknown[]) => mockMmkvSet(...a), remove: () => undefined }) }));
jest.mock('@sentry/react-native', () => ({ captureException: jest.fn(), addBreadcrumb: jest.fn() }));

import { ApiError, HouseDetailsRefusalError, EntryOffError, NetworkError, RateLimitError } from '@/lib/errors';
import { parseFootprintText, useHouseDetails, type HouseForm } from '@/hooks/useHouseDetails';

const PARCEL = 'PCL-556';
const FORM: HouseForm = { text: '1,020', storeys: 2, basement: 'finished', minSqft: 100 };
const OK = { data: { house_details: { footprint_m2: 94.76, footprint_display: '1,020 sq ft', storeys: 2, basement: 'finished', entered_at: '2026-12-21T12:00:00.000Z', entered_at_display: '21 Dec 2026', source: 'user' } } };

const setup = () => {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false }, mutations: { retry: false } } });
  qc.setQueryData(['parcel-lookup', PARCEL], { cached: true });
  const invalidate = jest.spyOn(qc, 'invalidateQueries');
  const wrapper = ({ children }: { children: React.ReactNode }) => React.createElement(QueryClientProvider, { client: qc }, children);
  const { result } = renderHook(() => useHouseDetails(PARCEL), { wrapper });
  return { qc, invalidate, submit: (f: HouseForm = FORM) => result.current(f) };
};

beforeEach(() => {
  mockFetch.mockReset();
  mockLogInvalidate.mockReset();
  mockSuccess.mockReset();
  mockError.mockReset();
  mockMmkvSet.mockReset();
});

describe('TC6 the typed footprint, read on the phone only here', () => {
  it('commas and spaces are removed before the number is read; 1.5.2, empty and words are refused (null)', () => {
    expect(parseFootprintText('1,020')).toBe(1020);
    expect(parseFootprintText(' 1 025 ')).toBe(1025);
    expect(parseFootprintText('1025')).toBe(1025);
    for (const bad of ['', '   ', '1.5.2', 'abc', '12a']) expect([bad, parseFootprintText(bad)]).toEqual([bad, null]);
  });
});

describe('TC6 useHouseDetails: the POST and its outcomes', () => {
  it('200: one POST of the body (1,020 read as 1020), logQueryInvalidate then one invalidate of the lookup, then successNotification', async () => {
    const order: string[] = [];
    mockLogInvalidate.mockImplementation(() => order.push('log'));
    mockSuccess.mockImplementation(() => order.push('haptic'));
    mockFetch.mockResolvedValueOnce(OK);
    const { invalidate, submit } = setup();
    invalidate.mockImplementation(async () => { order.push('invalidate'); });
    let out: unknown;
    await act(async () => { out = await submit(); });
    expect(mockFetch).toHaveBeenCalledTimes(1);
    expect(mockFetch.mock.calls[0]?.[0]).toBe('/api/parcels/house-details');
    expect(mockFetch.mock.calls[0]?.[1]).toMatchObject({ method: 'POST' });
    expect(JSON.parse(String((mockFetch.mock.calls[0]?.[1] as { body: string }).body))).toEqual({ parcel_id: PARCEL, footprint_sqft: 1020, storeys: 2, basement: 'finished' });
    // task-556 output review round 1 review#3 (dated 2026-12-21): a 200 locks the form until the re-read; prior pin: { line: null, locked: false }.
    expect(out).toEqual({ line: null, locked: true });
    expect(mockLogInvalidate).toHaveBeenCalledWith('parcel-lookup');
    expect(invalidate).toHaveBeenCalledTimes(1);
    expect(invalidate.mock.calls[0]?.[0]).toEqual({ queryKey: ['parcel-lookup', PARCEL] });
    expect(order).toEqual(['log', 'invalidate', 'haptic']);
    expect(mockError).not.toHaveBeenCalled();
  });
  it('1025 posts as 1025', async () => {
    mockFetch.mockResolvedValueOnce(OK);
    const { submit } = setup();
    await act(async () => { await submit({ ...FORM, text: '1025' }); });
    expect(JSON.parse(String((mockFetch.mock.calls[0]?.[1] as { body: string }).body)).footprint_sqft).toBe(1025);
  });
  it('409: logQueryInvalidate and one invalidate (a read, not a re-post), the hit line, the form locked', async () => {
    mockFetch.mockRejectedValueOnce(new HouseDetailsRefusalError(409, 'HOUSE_DETAILS_ALREADY_ENTERED'));
    const { invalidate, submit } = setup();
    let out: unknown;
    await act(async () => { out = await submit(); });
    expect(out).toEqual({ line: 'hit', locked: true });
    expect(mockLogInvalidate).toHaveBeenCalledWith('parcel-lookup');
    expect(invalidate).toHaveBeenCalledTimes(1);
    expect(mockFetch).toHaveBeenCalledTimes(1);
  });
  it('429: no invalidate, the form locked, the rate_limited line', async () => {
    mockFetch.mockRejectedValueOnce(new RateLimitError(60));
    const { invalidate, submit, qc } = setup();
    let out: unknown;
    await act(async () => { out = await submit(); });
    expect(out).toEqual({ line: 'rate_limited', locked: true });
    expect(invalidate).not.toHaveBeenCalled();
    expect(qc.getQueryData(['parcel-lookup', PARCEL])).toEqual({ cached: true });
    expect(mockError).toHaveBeenCalledTimes(1);
  });
  it('400 FOOTPRINT_EXCEEDS_LOT: the too_large line; FOOTPRINT_NOT_ALLOWED: the footprint line; BASEMENT_REQUIRED: the basement line', async () => {
    const cases: Array<[string, string]> = [['FOOTPRINT_EXCEEDS_LOT', 'too_large'], ['FOOTPRINT_NOT_ALLOWED', 'footprint'], ['BASEMENT_REQUIRED', 'basement']];
    for (const [code, line] of cases) {
      mockFetch.mockRejectedValueOnce(new HouseDetailsRefusalError(400, code));
      const { invalidate, submit } = setup();
      let out: unknown;
      await act(async () => { out = await submit(); });
      expect([code, out]).toEqual([code, { line, locked: false }]);
      expect(invalidate).not.toHaveBeenCalled();
    }
  });
  it('INVALID_JSON, VALIDATION_FAILED, STOREYS_NOT_ALLOWED, 403 ENTRY_OFF, another 403, 404 and 500 each show the error line', async () => {
    const errs: unknown[] = [
      new HouseDetailsRefusalError(400, 'INVALID_JSON'), new HouseDetailsRefusalError(400, 'VALIDATION_FAILED'), new HouseDetailsRefusalError(400, 'STOREYS_NOT_ALLOWED'),
      new EntryOffError(), new ApiError(403, 'Forbidden'), new HouseDetailsRefusalError(404, 'PARCEL_NOT_FOUND'), new ApiError(500, 'HTTP 500'),
    ];
    for (const e of errs) {
      mockFetch.mockRejectedValueOnce(e);
      const { invalidate, submit } = setup();
      let out: unknown;
      await act(async () => { out = await submit(); });
      expect([String(e), out]).toEqual([String(e), { line: 'error', locked: false }]);
      expect(invalidate).not.toHaveBeenCalled();
    }
    expect(mockError).toHaveBeenCalledTimes(errs.length);
  });
  it('401: the sign_in line; NetworkError: the offline line, nothing invalidated', async () => {
    mockFetch.mockRejectedValueOnce(new ApiError(401, 'Unauthorized'));
    const a = setup();
    let out: unknown;
    await act(async () => { out = await a.submit(); });
    expect(out).toEqual({ line: 'sign_in', locked: false });
    mockFetch.mockRejectedValueOnce(new NetworkError(new Error('offline')));
    const b = setup();
    await act(async () => { out = await b.submit(); });
    expect(out).toEqual({ line: 'offline', locked: false });
    expect(b.invalidate).not.toHaveBeenCalled();
  });
  it('the local checks send nothing: an empty footprint, one below the minimum, 1.5.2, and no basement', async () => {
    const { submit } = setup();
    const outs: unknown[] = [];
    for (const f of [{ ...FORM, text: '' }, { ...FORM, text: '99' }, { ...FORM, text: '1.5.2' }, { ...FORM, basement: null }]) {
      await act(async () => { outs.push(await submit(f)); });
    }
    expect(outs).toEqual([{ line: 'footprint', locked: false }, { line: 'footprint', locked: false }, { line: 'footprint', locked: false }, { line: 'basement', locked: false }]);
    expect(mockFetch).not.toHaveBeenCalled();
    expect(mockError).toHaveBeenCalledTimes(4);
  });
  it('two rapid taps send one POST', async () => {
    let resolve!: (v: unknown) => void;
    mockFetch.mockImplementation(() => new Promise((r) => { resolve = r; }));
    const { submit } = setup();
    let second: unknown;
    await act(async () => {
      const first = submit();
      second = await submit();
      resolve(OK);
      await first;
    });
    expect(mockFetch).toHaveBeenCalledTimes(1);
    expect(second).toEqual({ line: null, locked: false, busy: true });
  });
  it('a repeat 200 invalidates once each time and stacks no state; nothing is written to MMKV', async () => {
    mockFetch.mockResolvedValue(OK);
    const { invalidate, submit } = setup();
    await act(async () => { await submit(); });
    await act(async () => { await submit(); });
    expect(invalidate).toHaveBeenCalledTimes(2);
    expect(mockMmkvSet).not.toHaveBeenCalled();
  });
});

describe('TC6 source pin: the hook holds no numeric literal but 0 and 1 (no 100, 0.5 or 10)', () => {
  it('useHouseDetails.ts', () => {
    const src = fs.readFileSync(path.join(__dirname, '..', 'src', 'hooks', 'useHouseDetails.ts'), 'utf8').replace(/\/\/.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '');
    const literals = [...src.matchAll(/(?<![\w.'"-])\d+(?:\.\d+)?(?![\w'"])/g)].map((m) => m[0]).filter((n) => n !== '0' && n !== '1');
    expect(literals).toEqual([]);
  });
});
