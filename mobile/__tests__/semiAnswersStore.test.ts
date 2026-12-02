/** @jest-environment node */
// SPEC LINK: docs/specs/03-mobile/99_mobile_state_architecture.md §3.4c (the semiAnswersStore row, dated note 2026-12-01), §B5 (sign-out reset), §6.3 and §8.1
//            (a write that changes nothing notifies no one); docs/specs/00_engineering_standards.md 1.3 (stored input is shape-checked on read).
//
// task-480 commit 3 (item 10; RR-0532 W1 A, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2747 "W1 A"): an answered lot reopened on the same phone is
// not asked again. The answer is kept on the phone (Zustand + MMKV, Layer 4a: a lot id and one of three answers, no address), keyed by lot, no cap; it is
// written only when the answered read comes back (useStoreAnsweredLookup), a repeat of the same answer writes nothing and notifies no subscriber, reset()
// empties it (fanned out from clearLocalSessionState, so a forced sign-out clears it too), and a corrupt stored payload is discarded to empty on read.

let mockStored: string | null = null;
jest.mock('react-native-mmkv', () => ({
  createMMKV: () => ({ getString: jest.fn(() => mockStored), set: jest.fn(), remove: jest.fn() }),
}));

type Mod = typeof import('@/store/semiAnswersStore');
const fresh = (): Mod => {
  jest.resetModules();
  return require('@/store/semiAnswersStore') as Mod;
};

beforeEach(() => { mockStored = null; });

describe('semiAnswersStore (task-480 item 10)', () => {
  it('starts empty; set keeps the answer by lot; a second lot is kept beside the first; no cap', () => {
    const { useSemiAnswersStore } = fresh();
    expect(useSemiAnswersStore.getState().answers).toEqual({});
    useSemiAnswersStore.getState().set('PIN-1', 'yes');
    useSemiAnswersStore.getState().set('PIN-2', 'not_sure');
    for (let i = 0; i < 20; i += 1) useSemiAnswersStore.getState().set(`P-${i}`, 'no');
    expect(useSemiAnswersStore.getState().answers['PIN-1']).toBe('yes');
    expect(useSemiAnswersStore.getState().answers['PIN-2']).toBe('not_sure');
    expect(Object.keys(useSemiAnswersStore.getState().answers)).toHaveLength(22);
  });
  it('the same answer twice leaves one entry and notifies no subscriber the second time', () => {
    const { useSemiAnswersStore } = fresh();
    useSemiAnswersStore.getState().set('PIN-1', 'no');
    const before = useSemiAnswersStore.getState().answers;
    const seen = jest.fn();
    const off = useSemiAnswersStore.subscribe(seen);
    useSemiAnswersStore.getState().set('PIN-1', 'no');
    off();
    expect(seen).not.toHaveBeenCalled();
    expect(useSemiAnswersStore.getState().answers).toBe(before);
    expect(useSemiAnswersStore.getState().answers).toEqual({ 'PIN-1': 'no' });
  });
  it('an empty lot id or an answer outside the three is never kept', () => {
    const { useSemiAnswersStore } = fresh();
    useSemiAnswersStore.getState().set('', 'yes');
    useSemiAnswersStore.getState().set('PIN-1', 'maybe' as never);
    expect(useSemiAnswersStore.getState().answers).toEqual({});
  });
  it('reset() empties it: user A\'s answer is gone for user B', () => {
    const { useSemiAnswersStore } = fresh();
    useSemiAnswersStore.getState().set('PIN-1', 'yes');
    useSemiAnswersStore.getState().reset();
    expect(useSemiAnswersStore.getState().answers).toEqual({});
  });
  it('a stored payload is read back on open (the answer outlives a relaunch)', () => {
    mockStored = JSON.stringify({ state: { answers: { 'PIN-9': 'no' } }, version: 1 });
    const { useSemiAnswersStore } = fresh();
    expect(useSemiAnswersStore.getState().answers).toEqual({ 'PIN-9': 'no' });
  });
  it('RED: a corrupt stored payload is discarded to empty on read (not an object, a bad answer, an array)', () => {
    for (const answers of ['x', ['yes'], { 'PIN-9': 'maybe' }, { 'PIN-9': 7 }, null]) {
      mockStored = JSON.stringify({ state: { answers }, version: 1 });
      const { useSemiAnswersStore } = fresh();
      expect([answers, useSemiAnswersStore.getState().answers]).toEqual([answers, {}]);
    }
    mockStored = '{not json';
    expect(fresh().useSemiAnswersStore.getState().answers).toEqual({});
  });
  // task-481 A5 (carried item p3#5; prior title "cleanSemiAnswers keeps only string keys with one of the three answers", which read as per-key filtering)
  it('cleanSemiAnswers keeps the whole map only when every key holds one of the three answers, else nothing (all or nothing)', () => {
    const { cleanSemiAnswers } = fresh();
    expect(cleanSemiAnswers({ a: 'yes', b: 'no', c: 'not_sure' })).toEqual({ a: 'yes', b: 'no', c: 'not_sure' });
    expect(cleanSemiAnswers({ a: 'yes', b: 'maybe' })).toEqual({});
    expect(cleanSemiAnswers(undefined)).toEqual({});
  });
});
