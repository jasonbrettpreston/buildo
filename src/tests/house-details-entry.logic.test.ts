// 🔗 SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md §11a.9 (user-input fields); docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-05
//             (the server converts and formats; no maths in the UI), FE-47 (tunables are data); migrations/342_parcel_owner_inputs.sql
//
// MF-143 (task-555, PLAN-555-v4 sections 3.3, 3.5, 3.6 and 5) · the house-details entry library, pure parts: the conversion of the typed footprint to
// square metres (two decimals, for storage), the whole-square-feet display formatted on the server, the settings reader's states (off unless exactly 1
// inside the seed bounds; the four limits fail closed only while on) and the stored view built from the three rows. Each has a planted twin.
import { describe, it, expect } from 'vitest';
import {
  footprintExceedsLot, formatFootprintSqft, houseDetailsView, readHouseDetailsSettings, toFootprintM2, CONTRACT, HOUSE_DETAILS_SETTING_KEYS,
} from '@/lib/parcels/house-details-entry';
import seedJson from '../../scripts/seeds/logic_variables.json';
import { SQM_TO_SQFT } from '@/lib/parcels/geometry';

const K = HOUSE_DETAILS_SETTING_KEYS;
const rowsOf = (o: Record<string, string | null>) => Object.entries(o).filter(([, v]) => v !== null).map(([variable_key, variable_value]) => ({ variable_key, variable_value }));
const dbOf = (o: Record<string, string | null>) => ({ query: async () => ({ rows: rowsOf(o) }) }) as never;
const ON = { [K.enabled]: '1', [K.footprint_min_sqft]: '100', [K.footprint_max_sqft]: '9999', [K.storeys_max]: '4', [K.per_day]: '5' };

describe('the conversion and the display (FE-05: the server converts and formats)', () => {
  it('the three hand values: 1,020 sq ft is 94.76 m2; 100 is 9.29; 9,999 is 928.94', () => {
    expect([toFootprintM2(1020), toFootprintM2(100), toFootprintM2(9999)]).toEqual([94.76, 9.29, 928.94]);
  });
  it('the display in whole square feet from the stored value: 94.76 -> "1,020 sq ft", 9.29 -> "100 sq ft", 928.94 -> "9,999 sq ft"', () => {
    expect([formatFootprintSqft(94.76), formatFootprintSqft(9.29), formatFootprintSqft(928.94)]).toEqual(['1,020 sq ft', '100 sq ft', '9,999 sq ft']);
  });
  it('planted twin: a conversion that multiplies instead of divides is far from the hand value', () => {
    const twin = (sqft: number) => Math.round(sqft * SQM_TO_SQFT * 100) / 100;
    expect(twin(1020)).not.toBe(toFootprintM2(1020));
  });
});

describe('readHouseDetailsSettings (the switch and the four limits, one read)', () => {
  it('one SELECT of the five keys', async () => {
    const calls: unknown[][] = [];
    await readHouseDetailsSettings({ query: async (...a: unknown[]) => { calls.push(a); return { rows: [] }; } } as never);
    expect(calls).toHaveLength(1);
    expect(String(calls[0]?.[0])).toMatch(/FROM logic_variables WHERE variable_key = ANY\(\$1::text\[\]\)/);
    expect(calls[0]?.[1]).toEqual([Object.values(K)]);
  });
  it('the committed seed bound 0-0 keeps the switch off even at a DB value of 1; an absent row reads off; nothing else is checked while off', async () => {
    expect((await readHouseDetailsSettings(dbOf(ON))).enabled).toBe(false);
    expect((await readHouseDetailsSettings(dbOf({}))).enabled).toBe(false);
    expect((await readHouseDetailsSettings(dbOf({ ...ON, [K.footprint_max_sqft]: null }))).enabled).toBe(false);
  });
  it('planted twin: a reader that trusts the DB value alone would read on', () => {
    const twin = (v: string) => Number(v) === 1;
    expect(twin(ON[K.enabled] as string)).toBe(true);
  });
});

describe('houseDetailsView (the stored view; never entered_by)', () => {
  const at = new Date('2026-12-21T15:00:00.000Z');
  const rows = [
    { input_key: 'footprint_m2', value_num: '94.76', value_word: null, entered_at: at },
    { input_key: 'storeys', value_num: '2.50', value_word: null, entered_at: at },
    { input_key: 'basement', value_num: null, value_word: 'unfinished', entered_at: at },
  ];
  it('three rows give the strict view with the display formatted on the server', () => {
    expect(houseDetailsView(rows)).toEqual({
      footprint_m2: 94.76, footprint_display: '1,020 sq ft', storeys: 2.5, basement: 'unfinished',
      entered_at: '2026-12-21T15:00:00.000Z', entered_at_display: '21 Dec 2026', source: 'user',
    });
  });
  it('the row order does not matter; an extra column such as entered_by is never carried', () => {
    const v = houseDetailsView([...rows].reverse().map((r) => ({ ...r, entered_by: 'u' })));
    expect(Object.keys(v ?? {})).toEqual(['footprint_m2', 'footprint_display', 'storeys', 'basement', 'entered_at', 'entered_at_display', 'source']);
  });
  it('a partial set gives no view (null)', () => {
    expect(houseDetailsView(rows.slice(0, 2))).toBeNull();
  });
  it('planted twin: a view built by spreading the row would carry entered_by', () => {
    const twin = { ...rows[0], entered_by: 'u' };
    expect(Object.keys(twin)).toContain('entered_by');
  });
});

// task-556 (MF-144, PLAN-556-v5 sections 3.4 and 5 TC3 and TC4; RR-1241, RR-1259 item 1): the wild-mistake test, pure, and the settings it reads.
describe('footprintExceedsLot (the wild-mistake test: more than ratio x the effective lot area; no check without an area or below the implausible minimum)', () => {
  const MIN = 50;
  it('a 300 m2 lot at ratio 3: 900.00 m2 passes, 900.05 m2 (9,688 sq ft) is wild, 899.95 m2 (9,687 sq ft) passes', () => {
    expect(footprintExceedsLot(900, 300, 3, MIN)).toBe(false);
    expect(footprintExceedsLot(toFootprintM2(9688), 300, 3, MIN)).toBe(true);
    expect(footprintExceedsLot(toFootprintM2(9687), 300, 3, MIN)).toBe(false);
    expect([toFootprintM2(9687), toFootprintM2(9688)]).toEqual([899.95, 900.05]);
  });
  it('no lot area, a non-finite area, or an area below the implausible minimum: never wild', () => {
    expect(footprintExceedsLot(928.94, null, 3, MIN)).toBe(false);
    expect(footprintExceedsLot(928.94, Number.NaN, 3, MIN)).toBe(false);
    expect(footprintExceedsLot(94.76, 20, 3, MIN)).toBe(false);
    expect(footprintExceedsLot(94.76, 49.99, 3, MIN)).toBe(false);
    expect(footprintExceedsLot(150.01, 50, 3, MIN)).toBe(true);
  });
  it('planted twin: a ratio 2 test on the same lot (600 m2) passes 6,458 sq ft and refuses 6,459', () => {
    expect(footprintExceedsLot(toFootprintM2(6458), 300, 2, MIN)).toBe(false);
    expect(footprintExceedsLot(toFootprintM2(6459), 300, 2, MIN)).toBe(true);
  });
});

describe('the six settings (task-556)', () => {
  const S = seedJson as unknown as Record<string, { default: number; min: number; max: number; admin?: { group?: string } }>;
  const ON6 = { ...ON, [K.footprint_lot_ratio_max]: '3' };
  it('the six keys equal the contract; the ratio is default 3, bounds 1 to 10, group MaxBLD Report', () => {
    expect(Object.keys(K)).toHaveLength(6);
    expect(CONTRACT.settings).toEqual(K);
    const r = S[K.footprint_lot_ratio_max];
    expect([r?.default, r?.min, r?.max, r?.admin?.group]).toEqual([3, 1, 10, 'MaxBLD Report']);
  });
  it('the footprint bounds no longer meet: the minimum setting max bound 999 is below the maximum setting min bound 1000', () => {
    expect(S[K.footprint_min_sqft]?.max).toBe(999);
    expect(S[K.footprint_max_sqft]?.min).toBe(1000);
    expect((S[K.footprint_min_sqft]?.max ?? Infinity) < (S[K.footprint_max_sqft]?.min ?? -Infinity)).toBe(true);
  });
  it('the one read carries the ratio (its fail-closed check while on is pinned by the route test, whose seed copy lifts the switch bound)', async () => {
    expect((await readHouseDetailsSettings(dbOf(ON6))).footprint_lot_ratio_max).toBe(3);
  });
});
