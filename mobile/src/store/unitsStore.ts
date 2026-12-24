// SPEC LINK: docs/specs/03-mobile/99_mobile_state_architecture.md §3.4c (dated note 2026-12-23, the units store, task-565), §B5 (sign-out reset);
//            docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-44 (store metric only; the client only switches which unit is shown, no maths);
//            plan PLAN-565-v3 section 2 U6.
//
// task-565 (MF-153 C4; the mock's settings sheet and setUnits M:7043-7045): the Units choice of this phone, imperial (sq ft) or metric (m²). The numbers stay
// the server's: this only picks which of the two server strings is shown. The semiAnswersStore form: Zustand with a lazily loaded MMKV, so authStore
// imports with no native MMKV; default imperial; an unknown stored value reads imperial; the same value writes nothing and notifies nobody (Spec 99
// §6.3); reset() is fanned out from clearLocalSessionState (authStore.ts), so a sign-out returns the next user to imperial (the reading of RR-1311). One
// store for every lot by design (K7). Storage is best-effort.
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export type Units = 'imperial' | 'metric';

type Kv = { getString: (k: string) => string | undefined; set: (k: string, v: string) => void; remove: (k: string) => unknown };
let kv: Kv | null | undefined;
const storage = (): Kv | null => {
  if (kv === undefined) {
    try {
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      kv = (require('react-native-mmkv') as typeof import('react-native-mmkv')).createMMKV({ id: 'report-units' });
    } catch {
      kv = null;
    }
  }
  return kv;
};
const mmkvStorage = {
  getItem: (key: string) => { try { return storage()?.getString(key) ?? null; } catch { return null; } },
  setItem: (key: string, value: string) => { try { storage()?.set(key, value); } catch { /* best-effort */ } },
  removeItem: (key: string) => { try { storage()?.remove(key); } catch { /* best-effort */ } },
};

/** The stored choice when it is one of the two, else imperial (the rehydrate shape guard). */
export const cleanUnits = (v: unknown): Units => (v === 'metric' ? 'metric' : 'imperial');

interface UnitsState {
  units: Units;
  setUnits: (u: Units) => void;
  reset: () => void;
}

export const useUnitsStore = create<UnitsState>()(
  persist(
    (set, get) => ({
      units: 'imperial',
      setUnits: (u) => { const next = cleanUnits(u); if (get().units !== next) set({ units: next }); },
      reset: () => { if (get().units !== 'imperial') set({ units: 'imperial' }); },
    }),
    {
      name: 'report-units',
      storage: createJSONStorage(() => mmkvStorage),
      version: 1,
      partialize: (s) => ({ units: s.units }),
      merge: (persisted, current) => ({ ...current, units: cleanUnits((persisted as { units?: unknown } | undefined)?.units) }),
    },
  ),
);
