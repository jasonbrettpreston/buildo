// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md items 9 and 12 (the per-scenario set; "Decided" keyed on the classified
//            decision text only: approved `approv|conditional|condition|modified`, refused `refus`); docs/specs/02-web-admin/135_mcfrontend_decisions_register.md
//            FE-05 (server counts), FE-06 (a line with no stored source is left off).
//
// MF-110 (task-487, Phase A parts A2a and A2b; plan folds F2, F6, F7, F8, F11, F13, F15, F16): selectNeighbours over planted rows and neighbourSettings
// over planted setting rows. Every rule is data planted here: the families, the patterns, reach_m per family, distance_m per row. Rulings: RR-0655
// items 1 and 2, RR-0657; the operator's answers of 2026-12-02: Option 7's family (RR-0685 Q1), the since date as a number and cards_max bounded
// (RR-0686 Q2), the houseplex and secondary-suite families for the neighbours only (RR-0685 and RR-0686 Q3), Not Approved and Disapproved are refusals
// (RR-0685 and RR-0686 Q4), up to 10 cards (RR-0685 and RR-0686 Q5). Test (i), the key names and bounds against the seed, lands in A3.
// Dated note 2026-12-04 (MF-110 · task-500 commit 2, prior text kept): the secondary-suite family also takes 2 Unit - Semi-detached and a linked
// permit whose work is Second Suite (New) (RR-0690, RR-0691); the permit_work cases, the Converted House case, the no-permits case and the
// malformed pattern case are added.
import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect } from 'vitest';
import {
  selectNeighbours, neighbourSettings, NEIGHBOUR_SETTING_KEYS, NEIGHBOUR_SETTING_BOUNDS,
  type NeighbourFamily, type NeighbourFamilyResult, type NeighbourInput, type NeighbourRow, type NeighbourVariance, type NeighbourSettingRow,
} from '@/lib/report-projection/neighbours';
import { DECIDED_COA_PATTERN } from '@/lib/parcels/what-we-checked';

const ROOT = path.resolve(__dirname, '../..');
// S126 item 12's approved pattern, as worded (docs/specs/02-web-admin/126_maxbld_surface_standard.md:1196).
const APPROVED = 'approv|conditional|condition|modified';
// RR-0686 Q4 ("Q4 approved"; RR-0685 Q4 "disapproved and refused are the same thing different from approved"): S126's refus, plus Disapproved and Not Approved.
const REFUSED = 'refus|disapprov|not\\s+approv';

// RR-0685 Q3 ("Houseplex is 3 or 4 Units ... the two 2 unit detached should be classified as a detached house iwth a secondary suite") and RR-0686 Q3
// ("yes neighbors only"): houseplex is 3+ Unit - Detached (the classifier's 3 or 4 units; 5 or more is Multiple Unit Building); secondary_suite is
// the secondary-suite tag OR 2 Unit - Detached. RR-0685 Q1 ("Q1 y"): Option 7 is the addition tag on a residential application, any project_type.
// Dated note 2026-12-04 (task-500 commit 2, prior text kept): RR-0691 ("Yes - 2 unit - semi detached but not converted house should join the
// secondary suite neighbours.") and RR-0690 (the permit's Second Suite (New) work type): secondary_suite is the tag OR 2 Unit - Detached OR
// 2 Unit - Semi-detached (scripts/lib/coa-scope-classifier.js:277) OR a linked permit's work Second Suite (New) (src/lib/classification/scope.ts:401).
// Converted House is not a way in; no exclude is ruled, so a Converted House row tagged secondary-suite joins by the tag.
const FAM = {
  detached: { id: 'detached', include: [{ field: 'structure_type', anyOf: ['SFD - Detached'] }], exclude: [{ field: 'scope_tags', anyOf: ['secondary-suite'] }], reach_m: 400 },
  houseplex: { id: 'houseplex', include: [{ field: 'structure_type', anyOf: ['3+ Unit - Detached'] }], exclude: [{ field: 'scope_tags', anyOf: ['secondary-suite'] }], reach_m: 1000 },
  secondary_suite: { id: 'secondary_suite', include: [], includeAny: [{ field: 'scope_tags', anyOf: ['secondary-suite'] }, { field: 'structure_type', anyOf: ['2 Unit - Detached', '2 Unit - Semi-detached'] }, { field: 'permit_work', anyOf: ['Second Suite (New)'] }], exclude: [], reach_m: 400 },
  rear_suite: { id: 'rear_suite', include: [{ field: 'structure_type', anyOf: ['Laneway / Rear Yard Suite'] }], exclude: [], reach_m: 750 },
  renovation_expand: { id: 'renovation_expand', include: [{ field: 'scope_tags', anyOf: ['addition'] }, { field: 'coa_type_class', anyOf: ['residential'] }], exclude: [], reach_m: 400 },
} satisfies Record<string, NeighbourFamily>;

let n = 0;
function row(o: Partial<NeighbourRow> = {}): NeighbourRow {
  n += 1;
  return {
    application_number: `A${String(n).padStart(4, '0')}/26EYK`, address: `${n} Planted St`, description: 'To construct a rear addition.',
    decision: 'Approved', decision_date: '2025-06-01', hearing_date: '2025-05-01', structure_type: 'SFD - Detached', scope_tags: [], project_type: null,
    coa_type_class: 'residential', zoning_dominant_parcel_id: 9000 + n, distance_m: 100, variances: [], permits: [], ...o,
  };
}
function variance(o: Partial<NeighbourVariance> = {}): NeighbourVariance {
  return { target: 'height_m', target_status: 'mapped', parse_status: 'pair', decision: 'approved', required_value: 10, required_unit: 'm', proposed_value: 10.9, proposed_unit: 'm', retired_at: null, ...o };
}
function input(rows: NeighbourRow[], o: Partial<NeighbourInput> = {}): NeighbourInput {
  return { rows, families: Object.values(FAM), approved: APPROVED, refused: REFUSED, since: null, cardsMax: 5, subjectId: 1, ...o };
}
function fam(res: ReturnType<typeof selectNeighbours>, id: string): NeighbourFamilyResult {
  const r = res[id];
  if (!r || 'bad' in r) throw new Error(`family ${id} is bad or missing: ${JSON.stringify(r)}`);
  return r;
}

describe('MF-110 selectNeighbours and neighbourSettings (task-487 A2a, A2b)', () => {
  it('(a) three decided detached rows in reach: approved 2, refused 1, three cards newest first, the cards\' classes equal the counts (AC #1)', () => {
    const rows = [
      row({ decision: 'Approved', decision_date: '2024-03-01' }),
      row({ decision: 'Approved with conditions', decision_date: '2025-09-15' }),
      row({ decision: 'Refused', decision_date: '2025-01-10' }),
    ];
    const r = fam(selectNeighbours(input(rows)), 'detached');
    expect([r.approved, r.refused]).toEqual([2, 1]);
    expect(r.cards.map((c) => c.decision_date)).toEqual(['2025-09-15', '2025-01-10', '2024-03-01']);
    expect(r.cards.filter((c) => c.decision_class === 'approved')).toHaveLength(r.approved);
    expect(r.cards.filter((c) => c.decision_class === 'refused')).toHaveLength(r.refused);
  });

  it('(b) seven rows: counts over all 7, five cards from those same 7 (F2: the same row set, not equal numbers)', () => {
    const rows = Array.from({ length: 7 }, (_, i) => row({ decision: i < 5 ? 'Approved' : 'Refused', decision_date: `2025-0${i + 1}-01` }));
    const r = fam(selectNeighbours(input(rows)), 'detached');
    expect(r.approved + r.refused).toBe(7);
    expect([r.approved, r.refused]).toEqual([5, 2]);
    expect(r.cards).toHaveLength(5);
    const ids = new Set(rows.map((x) => x.application_number));
    for (const c of r.cards) expect(ids.has(c.application_number)).toBe(true);
    expect(r.cards.map((c) => c.decision_date)).toEqual(['2025-07-01', '2025-06-01', '2025-05-01', '2025-04-01', '2025-03-01']);
    // RR-0686 Q5 ("Q5 approved"): up to 10 cards; the summary keeps the full count.
    const twelve = Array.from({ length: 12 }, (_, i) => row({ decision: i < 9 ? 'Approved' : 'Refused', decision_date: `2024-${String(i + 1).padStart(2, '0')}-01` }));
    const r12 = fam(selectNeighbours(input(twelve, { cardsMax: 10 })), 'detached');
    expect([r12.approved, r12.refused, r12.cards.length]).toEqual([9, 3, 10]);
  });

  it('(c) an undecided row (Deferred, null, Withdrawn) is neither counted nor carded (RR-0655 item 1)', () => {
    const rows = [row({ decision: 'Deferred' }), row({ decision: null }), row({ decision: 'Withdrawn' }), row({ decision: 'Approved' })];
    const r = fam(selectNeighbours(input(rows)), 'detached');
    expect([r.approved, r.refused, r.cards.length]).toEqual([1, 0, 1]);
    expect(r.cards[0]?.application_number).toBe(rows[3]?.application_number);
  });

  it('(d) a variance is kept only live, mapped, a pair, one unit and granted; the floor area only from a linked permit; neither is estimated (AC #2)', () => {
    const rows = [
      row({
        decision_date: '2025-08-01',
        variances: [variance(), variance({ retired_at: '2025-01-01T00:00:00Z' }), variance({ target_status: 'unmapped', target: 'unmapped' }), variance({ parse_status: 'no_required_value' }), variance({ proposed_unit: 'sqm' }), variance({ decision: 'refused', target: 'side_setback_m', required_value: 1.2, proposed_value: 0.9 }), variance({ decision: 'unknown' }), variance({ decision: 'pending' }), variance()],
        permits: [{ permit_num: 'P1', residential_sqm: 320 }],
      }),
      row({ decision_date: '2025-07-01', variances: [variance({ decision: 'approved_with_conditions', target: 'fsi', required_unit: 'ratio', proposed_unit: 'ratio', required_value: 0.6, proposed_value: 0.75 })], permits: [] }),
      row({ decision_date: '2025-06-01', variances: [variance({ retired_at: '2025-02-01T00:00:00Z' })], permits: [{ permit_num: 'P3', residential_sqm: 0 }, { permit_num: 'P3', residential_sqm: null }] }),
    ];
    const r = fam(selectNeighbours(input(rows)), 'detached');
    // task-519 (MF-122 C1; dated 2026-12-08; RR-0655 item 2 "Add it? if we have it", RR-0867 item 3 "scope - yes"): a refused item is kept and carries its decision
    // refused (the card prints "<what> asked"), every kept item carries its own decision, an item whose decision is unknown or pending is still left off, and a
    // duplicate item (the same target, values and units as an earlier kept item: the planted second variance()) is left off, the first kept. The old pin, "a
    // refused item is left off", was task-487's reading of RR-0655 item 2; prior pins: cards[0] [{ target: 'height_m', required_value: 10, proposed_value: 10.9,
    // unit: 'm' }], cards[1] [{ target: 'fsi', required_value: 0.6, proposed_value: 0.75, unit: 'ratio' }], cards[2] []; the planted refused item was variance({ decision: 'refused' }).
    expect(r.cards[0]?.variances).toEqual([{ target: 'height_m', required_value: 10, proposed_value: 10.9, unit: 'm', decision: 'approved' }, { target: 'side_setback_m', required_value: 1.2, proposed_value: 0.9, unit: 'm', decision: 'refused' }]);
    expect(r.cards[0]?.floor_area_sqm).toBe(320);
    expect(r.cards[1]?.variances).toEqual([{ target: 'fsi', required_value: 0.6, proposed_value: 0.75, unit: 'ratio', decision: 'approved_with_conditions' }]);
    expect(r.cards[1]?.floor_area_sqm).toBeNull();
    expect(r.cards[2]?.variances).toEqual([]);
    expect(r.cards[2]?.floor_area_sqm).toBeNull();
  });

  it('(f) a secondary-suite row on an SFD - Detached lot goes to secondary_suite, not detached (S126 item 9)', () => {
    const rows = [row({ structure_type: 'SFD - Detached', scope_tags: ['secondary-suite'] })];
    const res = selectNeighbours(input(rows));
    expect(fam(res, 'secondary_suite').approved).toBe(1);
    expect(fam(res, 'detached').approved + fam(res, 'detached').refused).toBe(0);
  });

  it('(g) the same application_number twice gives one card and one count (a defensive guard; application_number is unique)', () => {
    const a = row({ decision_date: '2025-02-01' });
    const b = { ...a, decision: 'Approved with conditions', decision_date: '2025-04-01' };
    const r = fam(selectNeighbours(input([a, b])), 'detached');
    expect([r.approved, r.refused, r.cards.length]).toEqual([1, 0, 1]);
    expect(r.cards[0]?.decision_date).toBe('2025-04-01');
  });

  it('(h) the subject lot\'s own application is excluded', () => {
    const rows = [row({ zoning_dominant_parcel_id: 1 }), row({ zoning_dominant_parcel_id: 2 })];
    const r = fam(selectNeighbours(input(rows, { subjectId: 1 })), 'detached');
    expect(r.cards.map((c) => c.application_number)).toEqual([rows[1]?.application_number]);
    expect(r.approved).toBe(1);
  });

  it('(j) a missing or non-finite reach gives bad for that family only; a row beyond reach is dropped; zero kept rows give counts 0 and no cards', () => {
    const rows = [row({ distance_m: 400 }), row({ distance_m: 400.01 }), row({ distance_m: null }), row({ structure_type: 'Laneway / Rear Yard Suite', distance_m: 10 })];
    const families: NeighbourFamily[] = [FAM.detached, { ...FAM.houseplex, reach_m: undefined }, { ...FAM.secondary_suite, reach_m: Number.NaN }, { ...FAM.rear_suite, reach_m: null }, FAM.renovation_expand];
    const res = selectNeighbours(input(rows, { families }));
    expect(fam(res, 'detached').approved).toBe(1);
    expect(fam(res, 'detached').cards.map((c) => c.application_number)).toEqual([rows[0]?.application_number]);
    expect(res.houseplex).toEqual({ bad: ['reach_m:houseplex'] });
    expect(res.secondary_suite).toEqual({ bad: ['reach_m:secondary_suite'] });
    expect(res.rear_suite).toEqual({ bad: ['reach_m:rear_suite'] });
    expect(fam(res, 'renovation_expand')).toEqual({ approved: 0, refused: 0, cards: [] });
    expect(() => selectNeighbours(input(rows, { cardsMax: 0 }))).not.toThrow();
    expect(selectNeighbours(input(rows, { cardsMax: 0 })).detached).toEqual({ bad: ['cards_max'] });
  });

  it('(k) a 2 Unit - Detached row, tagged secondary-suite or not, counts under secondary_suite only (F7; RR-0685 and RR-0686 Q3)', () => {
    const rows = [row({ structure_type: '2 Unit - Detached', scope_tags: ['secondary-suite'] }), row({ structure_type: '2 Unit - Detached', scope_tags: null })];
    const res = selectNeighbours(input(rows));
    expect(fam(res, 'secondary_suite').approved).toBe(2);
    expect(fam(res, 'houseplex').approved).toBe(0);
    expect(fam(res, 'detached').approved).toBe(0);
  });

  it('RR-0691: a 2 Unit - Semi-detached row counts under secondary_suite only; a single semi (SFD - Semi-Detached) does not', () => {
    const rows = [row({ structure_type: '2 Unit - Semi-detached', scope_tags: null }), row({ structure_type: 'SFD - Semi-Detached', scope_tags: [] })];
    const res = selectNeighbours(input(rows));
    expect(fam(res, 'secondary_suite').cards.map((c) => c.application_number)).toEqual([rows[0]?.application_number]);
    for (const id of ['detached', 'houseplex', 'rear_suite']) expect(fam(res, id).approved + fam(res, id).refused).toBe(0);
  });

  it('RR-0690: a linked permit whose work is Second Suite (New) puts the row under secondary_suite, whatever its other permits; another work does not', () => {
    const rows = [
      row({ structure_type: null, scope_tags: [], permits: [{ permit_num: 'P1', residential_sqm: 90, work: 'Interior Alterations' }, { permit_num: 'P2', residential_sqm: null, work: 'Second Suite (New)' }] }),
      row({ structure_type: null, scope_tags: [], permits: [{ permit_num: 'P3', residential_sqm: 90, work: 'Interior Alterations' }] }),
    ];
    const res = selectNeighbours(input(rows));
    expect(fam(res, 'secondary_suite').cards.map((c) => c.application_number)).toEqual([rows[0]?.application_number]);
    for (const id of ['detached', 'houseplex', 'rear_suite', 'renovation_expand']) expect(fam(res, id).approved + fam(res, id).refused, id).toBe(0);
  });

  it('RR-0691: a Converted House row with no secondary-suite tag and no Second Suite (New) permit counts nowhere; tagged, it joins by the tag', () => {
    const plain = [row({ structure_type: 'Converted House', scope_tags: [], permits: [{ permit_num: 'P5', residential_sqm: 80, work: 'Interior Alterations' }] })];
    const res = selectNeighbours(input(plain));
    for (const id of Object.keys(FAM)) expect(fam(res, id).approved + fam(res, id).refused, id).toBe(0);
    const tagged = [row({ structure_type: 'Converted House', scope_tags: ['secondary-suite'] })];
    expect(fam(selectNeighbours(input(tagged)), 'secondary_suite').approved).toBe(1);
  });

  it('a row with no permits array, and a permit whose work is null or missing, match no permit_work condition and never throw', () => {
    const noArray = { ...row({ structure_type: null, scope_tags: [] }), permits: undefined } as unknown as NeighbourRow;
    const nullArray = { ...row({ structure_type: null, scope_tags: [] }), permits: null } as unknown as NeighbourRow;
    const nullWork = row({ structure_type: null, scope_tags: [], permits: [{ permit_num: 'P6', residential_sqm: 70, work: null }, { permit_num: 'P7', residential_sqm: 70 }] });
    const joined = { ...row({ structure_type: '2 Unit - Detached', scope_tags: [] }), permits: undefined } as unknown as NeighbourRow;
    const all = [noArray, nullArray, nullWork, joined];
    expect(() => selectNeighbours(input(all))).not.toThrow();
    const res = selectNeighbours(input(all));
    expect(fam(res, 'secondary_suite').cards.map((c) => c.application_number)).toEqual([joined.application_number]);
    expect(fam(res, 'secondary_suite').cards[0]?.floor_area_sqm).toBeNull();
    for (const id of ['detached', 'houseplex', 'rear_suite', 'renovation_expand']) expect(fam(res, id).approved + fam(res, id).refused, id).toBe(0);
  });

  it('a malformed pattern returns bad for every family and never throws; a non-integer cardsMax gives bad', () => {
    const rows = [row()];
    expect(() => selectNeighbours(input(rows, { approved: 'approv(' }))).not.toThrow();
    const a = selectNeighbours(input(rows, { approved: 'approv(' }));
    for (const id of Object.keys(FAM)) expect(a[id], id).toEqual({ bad: ['approved'] });
    const r = selectNeighbours(input(rows, { refused: '[refus' }));
    for (const id of Object.keys(FAM)) expect(r[id], id).toEqual({ bad: ['refused'] });
    expect(selectNeighbours(input(rows, { approved: '(', refused: ')' })).detached).toEqual({ bad: ['approved', 'refused'] });
    expect(selectNeighbours(input(rows, { cardsMax: 2.5 })).detached).toEqual({ bad: ['cards_max'] });
  });

  it('Q3: houseplex is 3+ Unit - Detached (3 or 4 units) only; a Multiple Unit Building row is in no family; a tagged 3+ Unit row is a secondary suite', () => {
    const rows = [row({ structure_type: '3+ Unit - Detached' }), row({ structure_type: 'Multiple Unit Building' }), row({ structure_type: '3+ Unit - Detached', scope_tags: ['secondary-suite'] })];
    const res = selectNeighbours(input(rows));
    expect(fam(res, 'houseplex').cards.map((c) => c.application_number)).toEqual([rows[0]?.application_number]);
    expect(fam(res, 'secondary_suite').cards.map((c) => c.application_number)).toEqual([rows[2]?.application_number]);
    for (const id of ['detached', 'rear_suite', 'renovation_expand']) expect(fam(res, id).approved + fam(res, id).refused).toBe(0);
  });

  it('includeAny: with no includeAny every row passing include and exclude belongs; with one, at least one of its conditions must match', () => {
    const rows = [row({ structure_type: 'SFD - Detached', scope_tags: ['garage'] }), row({ structure_type: 'SFD - Detached', scope_tags: ['basement'] })];
    const any: NeighbourFamily = { id: 'any', include: [{ field: 'structure_type', anyOf: ['SFD - Detached'] }], includeAny: [{ field: 'scope_tags', anyOf: ['garage'] }], exclude: [], reach_m: 400 };
    const none: NeighbourFamily = { ...any, id: 'none', includeAny: [] };
    const res = selectNeighbours(input(rows, { families: [any, none] }));
    expect(fam(res, 'any').cards.map((c) => c.application_number)).toEqual([rows[0]?.application_number]);
    expect(fam(res, 'none').cards).toHaveLength(2);
  });

  it('Q4: the exact strings in mixed letter case: Not Approved, Disapproved and Refused class refused; Approved and Approved with Conditions class approved (RR-0686)', () => {
    const decisions = ['not APPROVED', 'Not Approved', 'DisApproved', 'disapproved', 'REFUSED', 'Refused', 'approved', 'APPROVED', 'Approved With CONDITIONS', 'approved with conditions'];
    const want = ['refused', 'refused', 'refused', 'refused', 'refused', 'refused', 'approved', 'approved', 'approved', 'approved'];
    const rows = decisions.map((d, i) => row({ decision: d, decision_date: `2025-01-${String(20 - i).padStart(2, '0')}` }));
    const r = fam(selectNeighbours(input(rows, { cardsMax: 10 })), 'detached');
    expect(r.cards.map((c) => c.decision_class)).toEqual(want);
    expect([r.approved, r.refused]).toEqual([4, 6]);
    // The refused pattern is tested before the approved one: Not Approved and Disapproved also match the approved pattern.
    for (const d of decisions.slice(0, 4)) expect(new RegExp(APPROVED, 'i').test(d), d).toBe(true);
    // The patterns stay data: S126's bare refus would class them approved.
    const bare = fam(selectNeighbours(input(rows, { cardsMax: 10, refused: 'refus' })), 'detached');
    expect([bare.approved, bare.refused]).toEqual([8, 2]);
  });

  it('Option 7\'s family (RR-0685 Q1): an addition-tagged residential row counts, mixed project types included; project_type alone does not (F6)', () => {
    const rows = [row({ structure_type: null, scope_tags: ['addition'], coa_type_class: 'residential' }), row({ structure_type: null, scope_tags: [], project_type: 'Addition' }), row({ structure_type: null, scope_tags: ['addition'], coa_type_class: 'commercial' })];
    expect(fam(selectNeighbours(input(rows)), 'renovation_expand').approved).toBe(1);
    const mixed = [row({ structure_type: null, scope_tags: ['addition', 'demolition'], project_type: 'Mixed', coa_type_class: 'residential' })];
    expect(fam(selectNeighbours(input(mixed)), 'renovation_expand').approved).toBe(1);
    const alt = selectNeighbours(input(rows, { families: [{ id: 'renovation_expand', include: [{ field: 'project_type', anyOf: ['Addition'] }], exclude: [], reach_m: 400 }] }));
    expect(fam(alt, 'renovation_expand').approved).toBe(1);
  });

  it('since (an ISO date) leaves out rows decided before it and rows with no decision date; null means all years', () => {
    const rows = [row({ decision_date: '2020-01-01' }), row({ decision_date: '2024-06-30' }), row({ decision_date: '2024-07-01' }), row({ decision_date: null })];
    expect(fam(selectNeighbours(input(rows, { since: '2024-07-01' })), 'detached').approved).toBe(1);
    expect(fam(selectNeighbours(input(rows)), 'detached').approved).toBe(4);
  });

  it('(e) neighbourSettings: a missing setting, a reach outside 50 to 3,000, a since date that is not a real date or is after today, a cards_max outside 1 to 10, or no centroid each give bad naming the reason; no throw', () => {
    const K = NEIGHBOUR_SETTING_KEYS;
    const good: Record<string, number | string | null> = {
      [K.reachDetached]: 400, [K.reachSecondarySuite]: '400', [K.reachRearSuite]: 750, [K.reachHouseplex]: 1000, [K.reachRenovationExpand]: 400, [K.sinceDate]: 0, [K.cardsMax]: 10,
    };
    const rows = (o: Record<string, number | string | null | undefined> = {}): NeighbourSettingRow[] =>
      Object.entries({ ...good, ...o }).filter(([, v]) => v !== undefined).map(([variable_key, variable_value]) => ({ variable_key, variable_value: variable_value as number | string | null }));
    const ctx = { today: '2026-12-02', centroid: { lat: 43.65, lng: -79.38 } };
    expect(neighbourSettings(rows(), ctx)).toEqual({ reach: { detached: 400, secondary_suite: 400, rear_suite: 750, houseplex: 1000, renovation_expand: 400 }, since: null, cardsMax: 10 });
    expect(neighbourSettings(rows({ [K.sinceDate]: 20240701, [K.cardsMax]: 1, [K.reachDetached]: 50, [K.reachHouseplex]: 3000 }), ctx)).toMatchObject({ since: '2024-07-01', cardsMax: 1, reach: { detached: 50, houseplex: 3000 } });
    expect(neighbourSettings(rows({ [K.sinceDate]: 20261202 }), ctx)).toMatchObject({ since: '2026-12-02' });
    const bad = (o: Record<string, number | string | null | undefined>, c: typeof ctx | { today: string; centroid: null } = ctx): string[] => {
      const r = neighbourSettings(rows(o), c);
      return 'bad' in r ? r.bad : [];
    };
    expect(bad({ [K.reachRearSuite]: undefined })).toEqual([`${K.reachRearSuite}:missing`]);
    expect(bad({ [K.reachDetached]: 49 })).toEqual([`${K.reachDetached}:out_of_bounds`]);
    expect(bad({ [K.reachHouseplex]: 3001 })).toEqual([`${K.reachHouseplex}:out_of_bounds`]);
    expect(bad({ [K.reachSecondarySuite]: 400.5 })).toEqual([`${K.reachSecondarySuite}:not_whole`]);
    expect(bad({ [K.reachRenovationExpand]: null })).toEqual([`${K.reachRenovationExpand}:not_whole`]);
    expect(bad({ [K.reachDetached]: 'abc' })).toEqual([`${K.reachDetached}:not_whole`]);
    expect(bad({ [K.sinceDate]: 20230229 })).toEqual([`${K.sinceDate}:not_a_date`]);
    expect(bad({ [K.sinceDate]: 2024071 })).toEqual([`${K.sinceDate}:not_a_date`]);
    expect(bad({ [K.sinceDate]: 20241301 })).toEqual([`${K.sinceDate}:not_a_date`]);
    expect(bad({ [K.sinceDate]: 20261203 })).toEqual([`${K.sinceDate}:after_today`]);
    expect(bad({ [K.sinceDate]: 100000000 })).toEqual([`${K.sinceDate}:out_of_bounds`]);
    expect(bad({ [K.cardsMax]: 0 })).toEqual([`${K.cardsMax}:out_of_bounds`]);
    expect(bad({ [K.cardsMax]: 11 })).toEqual([`${K.cardsMax}:out_of_bounds`]);
    expect(bad({}, { today: '2026-12-02', centroid: null })).toEqual(['centroid:missing']);
    expect(bad({}, { today: '2026-12-02', centroid: { lat: Number.NaN, lng: -79.38 } })).toEqual(['centroid:missing']);
    expect(bad({}, { today: '2026-02-30', centroid: ctx.centroid })).toEqual(['today:not_a_date']);
    expect(bad({ [K.cardsMax]: 11, [K.reachDetached]: undefined })).toEqual([`${K.reachDetached}:missing`, `${K.cardsMax}:out_of_bounds`]);
    expect(() => neighbourSettings([], { today: 'x', centroid: null })).not.toThrow();
  });

  it('F11: the bounds are exported constants (reach 50 to 3,000 m; since 0 or YYYYMMDD up to 99991231; cards_max 1 to 10, RR-0686 Q5)', () => {
    const K = NEIGHBOUR_SETTING_KEYS;
    expect(Object.values(K)).toHaveLength(7);
    for (const k of [K.reachDetached, K.reachSecondarySuite, K.reachRearSuite, K.reachHouseplex, K.reachRenovationExpand]) expect(NEIGHBOUR_SETTING_BOUNDS[k]).toEqual({ min: 50, max: 3000 });
    expect(NEIGHBOUR_SETTING_BOUNDS[K.sinceDate]).toEqual({ min: 0, max: 99991231 });
    expect(NEIGHBOUR_SETTING_BOUNDS[K.cardsMax]).toEqual({ min: 1, max: 10 });
    expect(Object.keys(NEIGHBOUR_SETTING_BOUNDS).sort()).toEqual(Object.values(K).sort());
  });

  it('(i) the seven key names equal the seed\'s nearby_coa_ keys, and the bounds equal the seed min and max (A3; F11)', () => {
    const seed = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/seeds/logic_variables.json'), 'utf8')) as Record<string, { min: number; max: number; admin?: { group?: string } }>;
    const seedKeys = Object.keys(seed).filter((k) => k.startsWith('nearby_coa_'));
    expect(seedKeys.sort()).toEqual(Object.values(NEIGHBOUR_SETTING_KEYS).sort());
    for (const k of seedKeys) {
      expect(NEIGHBOUR_SETTING_BOUNDS[k], k).toEqual({ min: seed[k]?.min, max: seed[k]?.max });
      expect(seed[k]?.admin?.group, k).toBe('MaxBLD Report');
    }
  });

  it('F15: S126 item 12\'s decided set (approved or refused) is a superset of the report\'s decided pattern, and its approved pattern covers approv', () => {
    const report = new RegExp(DECIDED_COA_PATTERN, 'i');
    const s126 = new RegExp(`${APPROVED}|${REFUSED}`, 'i');
    const approvedRe = new RegExp(APPROVED, 'i');
    const samples = ['Approved', 'APPROVED WITH CONDITIONS', 'Approved on condition', 'Refused', 'refusal', 'Not Approved', 'Disapproved', 'Modified approval', 'Deferred', 'Withdrawn', '', 'Closed', 'Conditional approval', 'Modified'];
    for (const s of samples) if (report.test(s)) expect(s126.test(s), s).toBe(true);
    for (const s of samples) if (/approv/i.test(s)) expect(approvedRe.test(s), s).toBe(true);
    expect(samples.filter((s) => s126.test(s) && !report.test(s))).toEqual(['Modified']);
  });

  it('F16: neighbours.ts imports nothing, names no admin, auth, usage or entitlement path, and holds no capitalised write verb', () => {
    const src = fs.readFileSync(path.join(ROOT, 'src/lib/report-projection/neighbours.ts'), 'utf8');
    expect(src).not.toMatch(/^\s*import\s/m);
    expect(src).not.toMatch(/\b(INSERT|UPDATE|DELETE|TRUNCATE)\b/);
    expect(src).not.toMatch(/@\/lib\/(admin|auth)|entitlement|usage/);
  });
});
