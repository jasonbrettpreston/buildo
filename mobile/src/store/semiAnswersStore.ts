// SPEC LINK: docs/specs/03-mobile/99_mobile_state_architecture.md §3.4c (the semiAnswersStore row, dated note 2026-12-01), §B5 (sign-out reset),
//            docs/specs/03-mobile/100_mobile_parcel_cost_tool.md §4 (dated note 2026-12-01, task-480 item 10), docs/specs/00_engineering_standards.md 1.3
//
// task-480 commit 3 (item 10; RR-0532 W1 A, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2747 "W1 A"): the semi answers given on this phone, so an
// answered lot reopened here is not asked again (the answer must outlive the lookup's 60 s stale time and the route). Copied from recentSearchesStore.ts:
// Zustand + MMKV (Layer 4a: a lot id and one of three answers, no address), keyed by parcel id, no cap (one small entry per answered lot). The one writer
// is the success path of the answered lookup (storeAnsweredLookup, mobile/src/hooks/useParcelLookup.ts): a failed tap writes nothing. A repeat of the same
// answer writes nothing and notifies no subscriber (Spec 99 §6.3, §8.1). A stored payload is shape-checked on read; a corrupt one is discarded to empty.
// reset() is fanned out from clearLocalSessionState (authStore.ts), so signOut and the forced sign-out both clear it. Account-wide memory is increment 7.
// Storage is best-effort, as recentSearchesStore.ts.
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { SEMI_ANSWERS, type SemiAnswer } from '@/lib/lotForm';

type Kv = { getString: (k: string) => string | undefined; set: (k: string, v: string) => void; remove: (k: string) => unknown };
let kv: Kv | null | undefined;
// The native MMKV is loaded on first use, not at import (unlike recentSearchesStore.ts): the report route and the lookup hook module read or write this
// store, and many phone test files import them with no native MMKV; a load failure leaves the answers in memory only (best-effort, as every write here).
const storage = (): Kv | null => {
  if (kv === undefined) {
    try {
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      kv = (require('react-native-mmkv') as typeof import('react-native-mmkv')).createMMKV({ id: 'parcel-semi-answers' });
    } catch {
      kv = null;
    }
  }
  return kv;
};

const mmkvStorage = {
  getItem: (key: string) => {
    try {
      return storage()?.getString(key) ?? null;
    } catch {
      return null;
    }
  },
  setItem: (key: string, value: string) => {
    try {
      storage()?.set(key, value);
    } catch {
      /* device out of space, read-only FS, etc. — best-effort */
    }
  },
  removeItem: (key: string) => {
    try {
      storage()?.remove(key);
    } catch {
      /* best-effort */
    }
  },
};

const isAnswer = (v: unknown): v is SemiAnswer => typeof v === 'string' && (SEMI_ANSWERS as readonly string[]).includes(v);

/** The stored answers when the payload has the shape (a plain object whose every value is one of the three answers), else empty: never a partial read. */
export function cleanSemiAnswers(v: unknown): Record<string, SemiAnswer> {
  if (typeof v !== 'object' || v === null || Array.isArray(v)) return {};
  const entries = Object.entries(v as Record<string, unknown>);
  return entries.every(([, a]) => isAnswer(a)) ? Object.fromEntries(entries) as Record<string, SemiAnswer> : {};
}

interface SemiAnswersState {
  answers: Record<string, SemiAnswer>;
  set: (parcelId: string, answer: SemiAnswer) => void;
  reset: () => void;
}

export const useSemiAnswersStore = create<SemiAnswersState>()(
  persist(
    (set, get) => ({
      answers: {},
      set: (parcelId, answer) => {
        if (!parcelId || !isAnswer(answer)) return;
        const now = get().answers;
        if (now[parcelId] === answer) return;
        set({ answers: { ...now, [parcelId]: answer } });
      },
      reset: () => {
        set({ answers: {} });
      },
    }),
    {
      name: 'parcel-semi-answers',
      storage: createJSONStorage(() => mmkvStorage),
      version: 1,
      partialize: (s) => ({ answers: s.answers }),
      merge: (persisted, current) => ({ ...current, answers: cleanSemiAnswers((persisted as { answers?: unknown } | undefined)?.answers) }),
    },
  ),
);
