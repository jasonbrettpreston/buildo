// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md items 9 and 12 (the per-scenario set; "Decided" keyed on the classified
//            decision text only: approved `approv|conditional|condition|modified`, refused `refus`); docs/specs/02-web-admin/135_mcfrontend_decisions_register.md
//            FE-05 (server counts), FE-06 (a line with no stored source is left off).
//
// MF-110 (task-487, Phase A part A2a; plan folds F2, F6, F7, F8, F13, F15, F16): selectNeighbours over planted rows. Every rule is data planted here:
// the families (Option 7's family and the houseplex secondary-suite exclusion are test data, pending operator Questions 1 and 3), the patterns as
// S126 item 12 words them, reach_m per family, distance_m per row. Rulings: RR-0655 items 1 and 2, RR-0657. Test (e) is A2b and test (i) is A3.
import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect } from 'vitest';
import { selectNeighbours, type NeighbourFamily, type NeighbourFamilyResult, type NeighbourInput, type NeighbourRow, type NeighbourVariance } from '@/lib/report-projection/neighbours';
import { DECIDED_COA_PATTERN } from '@/lib/parcels/what-we-checked';

const ROOT = path.resolve(__dirname, '../..');
// S126 item 12, as worded (docs/specs/02-web-admin/126_maxbld_surface_standard.md:1196).
const APPROVED = 'approv|conditional|condition|modified';
const REFUSED = 'refus';

const FAM = {
  detached: { id: 'detached', include: [{ field: 'structure_type', anyOf: ['SFD - Detached'] }], exclude: [{ field: 'scope_tags', anyOf: ['secondary-suite'] }], reach_m: 400 },
  houseplex: { id: 'houseplex', include: [{ field: 'structure_type', anyOf: ['2 Unit - Detached', '3+ Unit - Detached'] }], exclude: [{ field: 'scope_tags', anyOf: ['secondary-suite'] }], reach_m: 1000 },
  secondary_suite: { id: 'secondary_suite', include: [{ field: 'scope_tags', anyOf: ['secondary-suite'] }], exclude: [], reach_m: 400 },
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

describe('MF-110 selectNeighbours (task-487 A2a)', () => {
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
        variances: [variance(), variance({ retired_at: '2025-01-01T00:00:00Z' }), variance({ target_status: 'unmapped', target: 'unmapped' }), variance({ parse_status: 'no_required_value' }), variance({ proposed_unit: 'sqm' }), variance({ decision: 'refused' }), variance({ decision: 'unknown' })],
        permits: [{ permit_num: 'P1', residential_sqm: 320 }],
      }),
      row({ decision_date: '2025-07-01', variances: [variance({ decision: 'approved_with_conditions', target: 'fsi', required_unit: 'ratio', proposed_unit: 'ratio', required_value: 0.6, proposed_value: 0.75 })], permits: [] }),
      row({ decision_date: '2025-06-01', variances: [variance({ retired_at: '2025-02-01T00:00:00Z' })], permits: [{ permit_num: 'P3', residential_sqm: 0 }, { permit_num: 'P3', residential_sqm: null }] }),
    ];
    const r = fam(selectNeighbours(input(rows)), 'detached');
    expect(r.cards[0]?.variances).toEqual([{ target: 'height_m', required_value: 10, proposed_value: 10.9, unit: 'm' }]);
    expect(r.cards[0]?.floor_area_sqm).toBe(320);
    expect(r.cards[1]?.variances).toEqual([{ target: 'fsi', required_value: 0.6, proposed_value: 0.75, unit: 'ratio' }]);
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

  it('(k) a secondary-suite row with structure_type 2 Unit - Detached counts under secondary_suite only (F7)', () => {
    const rows = [row({ structure_type: '2 Unit - Detached', scope_tags: ['secondary-suite'] })];
    const res = selectNeighbours(input(rows));
    expect(fam(res, 'secondary_suite').approved).toBe(1);
    expect(fam(res, 'houseplex').approved).toBe(0);
    expect(fam(res, 'detached').approved).toBe(0);
  });

  it('the patterns are data, matched case-insensitively, with no negation guard (F8: Not Approved classes approved until Question 4)', () => {
    const rows = [row({ decision: 'APPROVED', decision_date: '2025-03-01' }), row({ decision: 'refused', decision_date: '2025-02-01' }), row({ decision: 'Not Approved', decision_date: '2025-01-01' }), row({ decision: 'Modified', decision_date: '2024-12-01' })];
    const r = fam(selectNeighbours(input(rows)), 'detached');
    expect([r.approved, r.refused]).toEqual([3, 1]);
    const narrow = fam(selectNeighbours(input(rows, { approved: 'approv' })), 'detached');
    expect([narrow.approved, narrow.refused]).toEqual([2, 1]);
  });

  it('Option 7\'s family is planted data: an addition-tagged residential row counts, project_type alone does not (F6)', () => {
    const rows = [row({ structure_type: null, scope_tags: ['addition'], coa_type_class: 'residential' }), row({ structure_type: null, scope_tags: [], project_type: 'Addition' }), row({ structure_type: null, scope_tags: ['addition'], coa_type_class: 'commercial' })];
    expect(fam(selectNeighbours(input(rows)), 'renovation_expand').approved).toBe(1);
    const alt = selectNeighbours(input(rows, { families: [{ id: 'renovation_expand', include: [{ field: 'project_type', anyOf: ['Addition'] }], exclude: [], reach_m: 400 }] }));
    expect(fam(alt, 'renovation_expand').approved).toBe(1);
  });

  it('since (an ISO date) leaves out rows decided before it and rows with no decision date; null means all years', () => {
    const rows = [row({ decision_date: '2020-01-01' }), row({ decision_date: '2024-06-30' }), row({ decision_date: '2024-07-01' }), row({ decision_date: null })];
    expect(fam(selectNeighbours(input(rows, { since: '2024-07-01' })), 'detached').approved).toBe(1);
    expect(fam(selectNeighbours(input(rows)), 'detached').approved).toBe(4);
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
