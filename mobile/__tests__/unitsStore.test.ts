/** @jest-environment node */
// SPEC LINK: docs/specs/03-mobile/99_mobile_state_architecture.md §3.4c (dated note 2026-12-23, the units store), §B5 (sign-out reset), §6.3 and §8.1 (a write
//            that changes nothing notifies no one); docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-44 (one toggle, default imperial);
//            docs/specs/00_engineering_standards.md 1.3 (stored input is shape-checked on read).
//
// task-565 (MF-153 C4; PLAN-565-v3 section 2 U6): the Units choice of this phone. Zustand with a lazily loaded MMKV (the semiAnswersStore form): default
// imperial; a stored metric value is read back on open; an unknown stored value reads imperial; setting the same value writes nothing and notifies nobody;
// reset() returns it to imperial and is fanned out from clearLocalSessionState, so a sign-out (twice, with no error) leaves the next user at imperial (the
// reading of RR-1311); the store module imports with no native MMKV.
// Cross-Spec Dependencies: mobile/src/store/authStore.ts (clearLocalSessionState), mobile/src/lib/debug/stateDebug.ts (wireStoreLogging).

let mockStored: string | null = null;
const mockSet = jest.fn();
let mockNoNative = false;
jest.mock('react-native-mmkv', () => ({
  createMMKV: () => {
    if (mockNoNative) throw new Error('no native MMKV');
    return { getString: jest.fn(() => mockStored), set: mockSet, remove: jest.fn() };
  },
}));

type Mod = typeof import('@/store/unitsStore');
const fresh = (): Mod => {
  jest.resetModules();
  return require('@/store/unitsStore') as Mod;
};

beforeEach(() => { mockStored = null; mockNoNative = false; mockSet.mockClear(); });

describe('unitsStore (task-565 C4)', () => {
  it('starts at imperial; setUnits switches it and writes it', () => {
    const { useUnitsStore } = fresh();
    expect(useUnitsStore.getState().units).toBe('imperial');
    useUnitsStore.getState().setUnits('metric');
    expect(useUnitsStore.getState().units).toBe('metric');
    expect(mockSet).toHaveBeenCalled();
    expect(JSON.parse(String(mockSet.mock.calls.at(-1)?.[1])).state).toEqual({ units: 'metric' });
  });
  it('a stored metric value is read back on open (the first render draws metric)', () => {
    mockStored = JSON.stringify({ state: { units: 'metric' }, version: 1 });
    const { useUnitsStore } = fresh();
    expect(useUnitsStore.getState().units).toBe('metric');
  });
  it('an unknown or corrupt stored value reads imperial', () => {
    for (const bad of [JSON.stringify({ state: { units: 'furlongs' }, version: 1 }), JSON.stringify({ state: {}, version: 1 }), JSON.stringify({ state: { units: 7 }, version: 1 })]) {
      mockStored = bad;
      const { useUnitsStore, cleanUnits } = fresh();
      expect([bad, useUnitsStore.getState().units]).toEqual([bad, 'imperial']);
      expect(cleanUnits(bad)).toBe('imperial');
    }
  });
  it('setUnits with the same value notifies nobody and writes nothing; an unknown value is read as imperial', () => {
    const { useUnitsStore } = fresh();
    const seen = jest.fn();
    const off = useUnitsStore.subscribe(seen);
    mockSet.mockClear();
    useUnitsStore.getState().setUnits('imperial');
    useUnitsStore.getState().setUnits('miles' as never);
    expect([seen.mock.calls.length, mockSet.mock.calls.length]).toEqual([0, 0]);
    useUnitsStore.getState().setUnits('metric');
    useUnitsStore.getState().setUnits('metric');
    off();
    expect(seen).toHaveBeenCalledTimes(1);
  });
  it('reset twice: back to imperial once, the second notifies nobody, no error', () => {
    const { useUnitsStore } = fresh();
    useUnitsStore.getState().setUnits('metric');
    const seen = jest.fn();
    const off = useUnitsStore.subscribe(seen);
    expect(() => { useUnitsStore.getState().reset(); useUnitsStore.getState().reset(); }).not.toThrow();
    off();
    expect([useUnitsStore.getState().units, seen.mock.calls.length]).toEqual(['imperial', 1]);
  });
  it('the module imports and works in memory with no native MMKV (authStore imports it at load)', () => {
    mockNoNative = true;
    const { useUnitsStore } = fresh();
    expect(useUnitsStore.getState().units).toBe('imperial');
    useUnitsStore.getState().setUnits('metric');
    expect(useUnitsStore.getState().units).toBe('metric');
  });
});
