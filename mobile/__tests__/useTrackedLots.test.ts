/** @jest-environment node */
// SPEC LINK: docs/specs/03-mobile/90_mobile_engineering_protocol.md §13 (Zod boundary), docs/specs/03-mobile/99_mobile_state_architecture.md §4 B1,
//            docs/specs/02-web-admin/136_mcfrontend_handbook.md fe.38 (no legacy value reaches a user).
//
// task-269 McApp card 3 (PLAN-269-v6 M1, T7) · the boundary schema of GET /api/parcels/tracked on the phone, the server's whitelist
// (src/app/api/parcels/tracked/types.ts): strict; optionId and maxBuild both null or both strings; optionUnits null or a whole number above 0, and null when
// optionId is null; address a string or null; maxCoaBuild always null; a payload carrying a legacy key is refused. fetchTrackedLots parses the envelope's data.
// MF-106 (task-484 commit 4, fold 8): favourite is optional; optionId may be set with maxBuild null only when it is the favourite.
// MF-157 (task-569, PLAN-569-v3 sections 3.5 and 5 T7, P4; RR-1268), dated 2026-12-22: the saved concept. writeFavourite sends concept only when given and
// checks its echo (a missing echo reads null); a non-200 throws; withFavourite sets the pair and returns the same list when the pair already holds; a
// lot's concept is optional and null whenever its favourite is null.
jest.mock('@sentry/react-native', () => ({ captureException: jest.fn(), addBreadcrumb: jest.fn() }));
const mockFetch = jest.fn();
jest.mock('@/lib/apiClient', () => ({ fetchWithAuth: (...a: unknown[]) => mockFetch(...a) }));
jest.mock('@/store/authStore', () => ({ useAuthStore: jest.fn() }));

import { TrackedListSchema, TrackedLotSchema, fetchTrackedLots, writeFavourite } from '@/hooks/useTrackedLots';
import { withFavourite } from '@/lib/trackedLots';

const row = (over: Record<string, unknown> = {}) => ({
  parcelId: 'P-17', address: '17 Brindle Court', optionId: 'o3', optionUnits: 4, maxBuild: '2,282 sq ft · 212 m²', maxCoaBuild: null,
  nearbyCoa: { status: 'found', address: '23 Brindle Ct', date: '3 Mar 2026' }, ...over,
});
const ok = (over: Record<string, unknown>) => TrackedLotSchema.safeParse(row(over)).success;

describe('T7 the tracked-lots boundary schema', () => {
  it('a served row parses; a row with no size parses with the three fields null', () => {
    expect(ok({})).toBe(true);
    expect(ok({ optionId: null, optionUnits: null, maxBuild: null })).toBe(true);
  });
  it('optionId and maxBuild are both null or both strings', () => {
    expect(ok({ optionId: null })).toBe(false);
    expect(ok({ maxBuild: null })).toBe(false);
  });
  it('MF-106 (task-484 commit 4, fold 8): favourite is optional, a page option id or null; an option with no size parses only as the favourite', () => {
    expect(ok({ favourite: null })).toBe(true);
    expect(ok({ favourite: 'o3' })).toBe(true);
    expect(ok({ favourite: '' })).toBe(false);
    expect(ok({ optionId: 'o5', optionUnits: null, maxBuild: null, favourite: 'o5' })).toBe(true);
    expect(ok({ optionId: 'o5', optionUnits: null, maxBuild: null, favourite: 'o2' })).toBe(false);
  });
  it('task-531 T2 (RR-0967 "A lot with no favorite is option 1"): an option with no size is the favourite or Option 1 only', () => {
    expect(ok({ optionId: 'o1', optionUnits: null, maxBuild: null, favourite: null })).toBe(true);
    expect(ok({ optionId: 'o1', optionUnits: null, maxBuild: null })).toBe(true);
    for (const id of ['o2', 'o3', 'o5']) expect([id, ok({ optionId: id, optionUnits: null, maxBuild: null, favourite: null })]).toEqual([id, false]);
    expect(ok({ optionId: 'o1', optionUnits: null, maxBuild: '2,670 sq ft · 248 m²', favourite: 'o4' })).toBe(true);
  });
  it('optionUnits is null or a whole number above 0, and null when optionId is null', () => {
    expect(ok({ optionUnits: 0 })).toBe(false);
    expect(ok({ optionUnits: 2.5 })).toBe(false);
    expect(ok({ optionUnits: null })).toBe(true);
    expect(ok({ optionId: null, maxBuild: null, optionUnits: 4 })).toBe(false);
  });
  it('address is a string or null, never empty; maxCoaBuild is always null', () => {
    expect(ok({ address: null })).toBe(true);
    expect(ok({ address: '' })).toBe(false);
    expect(ok({ maxCoaBuild: '3,122 sq ft · 290 m²' })).toBe(false);
  });
  it('EI-D1 (fe.38): a payload still carrying a legacy key is refused (strict)', () => {
    expect(ok({ maxBuildGfaSqm: 4123 })).toBe(false);
    expect(ok({ maxCoaBuildGfaSqm: 6317 })).toBe(false);
    expect(TrackedListSchema.safeParse({ lots: [], count: 0, jurisdiction: null, newNearbyCoaRuling: true }).success).toBe(false);
  });
  it('the nearby status is one of found, none and not_evaluated', () => {
    expect(ok({ nearbyCoa: { status: 'new', address: null, date: null } })).toBe(false);
  });
  it('MF-106 (task-484 commit 5): writeFavourite PATCHes { parcel_id, favourite } and accepts only the echo of what it sent', async () => {
    mockFetch.mockResolvedValueOnce({ data: { parcel_id: 'P-17', favourite: 'o2' } });
    await expect(writeFavourite('P-17', 'o2')).resolves.toBeUndefined();
    expect(mockFetch).toHaveBeenLastCalledWith('/api/parcels/tracked', { method: 'PATCH', body: JSON.stringify({ parcel_id: 'P-17', favourite: 'o2' }) });
    mockFetch.mockResolvedValueOnce({ data: { parcel_id: 'P-17', favourite: null } });
    await expect(writeFavourite('P-17', null)).resolves.toBeUndefined();
    mockFetch.mockResolvedValueOnce({ data: { parcel_id: 'P-17', favourite: 'o3' } });
    await expect(writeFavourite('P-17', 'o2')).rejects.toThrow('Tracked lots favourite response failed schema validation');
    mockFetch.mockRejectedValueOnce(new Error('404'));
    await expect(writeFavourite('P-17', 'o2')).rejects.toThrow('404');
  });
  it('MF-106: withFavourite sets the favourite of that lot only and keeps every other field', () => {
    const list = { lots: [row(), row({ parcelId: 'P-18' })], count: 2, jurisdiction: null } as unknown as Parameters<typeof withFavourite>[0];
    const next = withFavourite(list, 'P-17', 'o4');
    expect(next.lots.map((l) => l.favourite)).toEqual(['o4', undefined]);
    // P4 (MF-157, dated 2026-12-22; prior compare blanked favourite only): withFavourite now also writes concept, so the compare blanks both
    expect({ ...next.lots[0], favourite: undefined, concept: undefined }).toEqual({ ...row(), favourite: undefined, concept: undefined });
    expect(withFavourite(list, 'P-99', 'o4')).toEqual(list);
  });
  it('fetchTrackedLots reads GET /api/parcels/tracked and returns the parsed data; a drifted shape throws', async () => {
    mockFetch.mockResolvedValueOnce({ data: { lots: [row()], count: 1, jurisdiction: 'Toronto, ON' } });
    await expect(fetchTrackedLots()).resolves.toEqual({ lots: [row()], count: 1, jurisdiction: 'Toronto, ON' });
    expect(mockFetch).toHaveBeenCalledWith('/api/parcels/tracked');
    mockFetch.mockResolvedValueOnce({ data: { lots: [row({ maxBuildGfaSqm: 4123 })], count: 1, jurisdiction: null } });
    await expect(fetchTrackedLots()).rejects.toThrow('Tracked lots response failed schema validation');
  });
  it('MF-157 T7: writeFavourite with a concept sends the three keys; without one, the old two-key body', async () => {
    mockFetch.mockResolvedValueOnce({ data: { parcel_id: 'P-17', favourite: 'o2', concept: 'A-1' } });
    await expect(writeFavourite('P-17', 'o2', 'A-1')).resolves.toBeUndefined();
    expect(mockFetch).toHaveBeenLastCalledWith('/api/parcels/tracked', { method: 'PATCH', body: JSON.stringify({ parcel_id: 'P-17', favourite: 'o2', concept: 'A-1' }) });
    mockFetch.mockResolvedValueOnce({ data: { parcel_id: 'P-17', favourite: 'o2', concept: null } });
    await expect(writeFavourite('P-17', 'o2')).resolves.toBeUndefined();
    expect(mockFetch).toHaveBeenLastCalledWith('/api/parcels/tracked', { method: 'PATCH', body: JSON.stringify({ parcel_id: 'P-17', favourite: 'o2' }) });
  });
  it('MF-157 T7: an echo with another concept rejects; an echo with no concept key equals null; a 409 throws', async () => {
    mockFetch.mockResolvedValueOnce({ data: { parcel_id: 'P-17', favourite: 'o2', concept: 'A-2' } });
    await expect(writeFavourite('P-17', 'o2', 'A-1')).rejects.toThrow('Tracked lots favourite response failed schema validation');
    mockFetch.mockResolvedValueOnce({ data: { parcel_id: 'P-17', favourite: 'o2' } });
    await expect(writeFavourite('P-17', 'o2', null)).resolves.toBeUndefined();
    mockFetch.mockResolvedValueOnce({ data: { parcel_id: 'P-17', favourite: 'o2' } });
    await expect(writeFavourite('P-17', 'o2', 'A-1')).rejects.toThrow('Tracked lots favourite response failed schema validation');
    mockFetch.mockRejectedValueOnce(new Error('409 REPORT_NOT_CURRENT'));
    await expect(writeFavourite('P-17', 'o2', 'A-1')).rejects.toThrow('409');
  });
  it('MF-157 T7: withFavourite sets the concept with the favourite, and returns the same list when the pair already holds', () => {
    const list = { lots: [row({ favourite: 'o2', concept: 'A-1' }), row({ parcelId: 'P-18' })], count: 2, jurisdiction: null } as unknown as Parameters<typeof withFavourite>[0];
    const next = withFavourite(list, 'P-18', 'o3', 'A-9');
    expect(next.lots.map((l) => [l.favourite, l.concept])).toEqual([['o2', 'A-1'], ['o3', 'A-9']]);
    expect(withFavourite(list, 'P-17', 'o2', 'A-1')).toBe(list);
    expect(withFavourite(list, 'P-17', 'o2').lots[0]?.concept).toBeNull();
  });
  it('MF-157 T7: the list schema takes an optional concept and refuses a concept with a null favourite', () => {
    expect(ok({ favourite: 'o3', concept: 'A-1' })).toBe(true);
    expect(ok({ favourite: 'o3', concept: null })).toBe(true);
    expect(ok({ favourite: null, concept: null })).toBe(true);
    expect(ok({ favourite: null, concept: 'A-1' })).toBe(false);
    expect(ok({ concept: 'A-1' })).toBe(false);
  });
});
