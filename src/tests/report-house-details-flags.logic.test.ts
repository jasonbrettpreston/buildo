// SPEC LINK: docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-73 (the house details input), FE-71 (the six renovation sections), FE-74 (the
//            house details page: the two page flags, the section, the entered storeys for the pictures, the wild-mistake refusal);
//            docs/specs/02-web-admin/126_maxbld_surface_standard.md §11a.9 (user-input fields).
//
// MF-144 (task-556, PLAN-556-v5 sections 3.2 and 5 TC1; RR-1228 "the input are required to see any renovation option as per the mock") · the two page flags
// of the house details, set by the server at read time from the lot's active owner rows (footprint_m2, storeys, basement) and the entry switch:
//   house_details_open      the switch is on and none of the three keys is stored (the form shows in place of the six renovation options);
//   house_details_entered   all three are stored, whatever the switch says (the six options show with their stored figures);
//   any other case          both false (a partial set: no screen by design; the caller logs it once).
// Sixteen rows: the switch {off, on} x {none, each single key, each pair, all three}, with a planted twin. The house value sent while the form is open:
// the stepper list from the contract's half step and the live storeys maximum, its start index (2, else the last), and the footprint minimum.
import { describe, it, expect } from 'vitest';
import { houseDetailsPageFlags, houseResponseOf } from '@/lib/report-projection/project';
import type { OwnerInput } from '@/lib/report-projection/read-stored';

const FULL: OwnerInput = { footprint_m2: 94.76, storeys: 2, basement: 'finished' };
const KEYS = ['footprint_m2', 'storeys', 'basement'] as const;
const subsets: Array<Array<(typeof KEYS)[number]>> = [[], ['footprint_m2'], ['storeys'], ['basement'], ['footprint_m2', 'storeys'], ['footprint_m2', 'basement'], ['storeys', 'basement'], [...KEYS]];
const ownerOf = (ks: ReadonlyArray<(typeof KEYS)[number]>): OwnerInput | null => (ks.length === 0 ? null : Object.fromEntries(ks.map((k) => [k, FULL[k]])) as OwnerInput);

describe('TC1 houseDetailsPageFlags over sixteen rows', () => {
  for (const enabled of [false, true]) {
    for (const ks of subsets) {
      const label = `switch ${enabled ? 'on' : 'off'}, stored {${ks.join(', ')}}`;
      it(label, () => {
        const f = houseDetailsPageFlags(ownerOf(ks), enabled);
        const all = ks.length === 3;
        const none = ks.length === 0;
        expect(f.house_details_entered, label).toBe(all);
        expect(f.house_details_open, label).toBe(enabled && none);
        expect(f.partial, label).toBe(!all && !none);
        if (!all && !none) expect([f.house_details_open, f.house_details_entered]).toEqual([false, false]);
      });
    }
  }
  it('an owner map holding only other keys (the lot-size or the empty-lot answer) counts as none stored', () => {
    expect(houseDetailsPageFlags({ empty_lot: false }, true)).toEqual({ house_details_open: true, house_details_entered: false, partial: false });
  });
  it('planted twin: a "two of three opens" rule goes red on the pair rows', () => {
    const twin = (o: OwnerInput | null, on: boolean) => ({ open: on && KEYS.filter((k) => o?.[k] !== undefined).length < 3, entered: KEYS.every((k) => o?.[k] !== undefined) });
    const pairRow = ownerOf(['footprint_m2', 'storeys']);
    expect(twin(pairRow, true).open).toBe(true);
    expect(houseDetailsPageFlags(pairRow, true).house_details_open).toBe(false);
  });
});

describe('TC1 the house value (the stepper as a server list, the footprint minimum as a value)', () => {
  it('storeys_max 4: eight items 0.5 to 4 with the server labels, start at the index of 2, minimum 100', () => {
    expect(houseResponseOf({ storeys_max: 4, footprint_min_sqft: 100 })).toEqual({
      storeys: [0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4].map((v) => ({ value: v, label: String(v) })),
      start: 3,
      footprint_min_sqft: 100,
    });
  });
  it('storeys_max 1: two items, the start is the last index (no 2 in the list)', () => {
    const h = houseResponseOf({ storeys_max: 1, footprint_min_sqft: 250 });
    expect(h.storeys.map((s) => s.value)).toEqual([0.5, 1]);
    expect(h.start).toBe(1);
    expect(h.footprint_min_sqft).toBe(250);
  });
});
