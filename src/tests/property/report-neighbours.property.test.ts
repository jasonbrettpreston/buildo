// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md items 9 and 12 (the summary and the cards use the same per-scenario set;
//            decided keyed on the decision text); docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-05 (server counts).
//
// MF-110 (task-487, Phase A part A2a; A2b: the refused pattern of RR-0686 Q4): over random planted rows, approved + refused = the decided kept rows; the cards are a subset of the rows; the
// card count is min(kept rows, cardsMax); the cards are newest first; no application_number appears twice. Rules are planted data (S126 item 12 patterns).
// Dated note 2026-12-04 (MF-110 · task-500 commit 2, prior text kept; RR-0690, RR-0691): the invariants are unchanged. The structure_type generator
// gains 2 Unit - Semi-detached and Converted House, a permit-work generator gives permits with work Second Suite (New), another work, null, no
// work, or no permits array, and the secondary_suite family joins the run with its own oracle line.
import { describe, it, expect } from 'vitest';
import fc from 'fast-check';
import { selectNeighbours, type NeighbourFamily, type NeighbourPermit, type NeighbourRow } from '@/lib/report-projection/neighbours';
import { neighboursSentence } from '@/lib/report-projection/project';
import { formatPageRule } from '@/lib/report-projection/format';
import { M_TO_FT } from '@/lib/parcels/geometry';

const APPROVED = 'approv|conditional|condition|modified';
// RR-0686 Q4 ("Q4 approved"; RR-0685 Q4): a decision reading Not Approved or Disapproved is a refusal; the refused pattern is tested first.
const REFUSED = 'refus|disapprov|not\\s+approv';
const FAMILY: NeighbourFamily = { id: 'detached', include: [{ field: 'structure_type', anyOf: ['SFD - Detached'] }], exclude: [{ field: 'scope_tags', anyOf: ['secondary-suite'] }], reach_m: 400 };
// RR-0685 and RR-0686 Q3, RR-0690, RR-0691: the tag, either 2 Unit type, or a linked permit's work Second Suite (New).
const SUITE: NeighbourFamily = {
  id: 'secondary_suite', include: [], exclude: [], reach_m: 400,
  includeAny: [{ field: 'scope_tags', anyOf: ['secondary-suite'] }, { field: 'structure_type', anyOf: ['2 Unit - Detached', '2 Unit - Semi-detached'] }, { field: 'permit_work', anyOf: ['Second Suite (New)'] }],
};

const dateArb = fc.option(fc.integer({ min: 0, max: 3650 }).map((d) => new Date(Date.UTC(2016, 0, 1) + d * 86_400_000).toISOString().slice(0, 10)), { nil: null });
const permitArb: fc.Arbitrary<NeighbourPermit> = fc.oneof(
  fc.record({ permit_num: fc.constant('P1'), residential_sqm: fc.constant(null), work: fc.constantFrom<string | null>('Second Suite (New)', 'Interior Alterations', null) }),
  fc.constant({ permit_num: 'P2', residential_sqm: null }),
);
// A row's permits: an array of permits, or no array at all (null or missing), which must match no permit_work condition.
const permitsArb = fc.oneof(fc.array(permitArb, { maxLength: 3 }), fc.constantFrom(null, undefined)) as fc.Arbitrary<NeighbourPermit[]>;
const rowArb: fc.Arbitrary<NeighbourRow> = fc.record({
  application_number: fc.integer({ min: 1, max: 40 }).map((i) => `A${i}`),
  address: fc.constant('1 Planted St'),
  description: fc.constant(null),
  decision: fc.constantFrom('Approved', 'Approved with conditions', 'Refused', 'Deferred', 'Withdrawn', null, 'Modified', 'Not Approved', 'Disapproved'),
  decision_date: dateArb,
  hearing_date: dateArb,
  structure_type: fc.constantFrom('SFD - Detached', '2 Unit - Detached', '2 Unit - Semi-detached', 'Converted House', null),
  scope_tags: fc.constantFrom<string[] | null>([], ['secondary-suite'], null, ['addition']),
  project_type: fc.constant(null),
  coa_type_class: fc.constant('residential'),
  zoning_dominant_parcel_id: fc.integer({ min: 1, max: 5 }),
  distance_m: fc.option(fc.double({ min: 0, max: 800, noNaN: true }), { nil: null }),
  variances: fc.constant([]),
  permits: permitsArb,
});

const DECIDED = new RegExp(`${APPROVED}|${REFUSED}`, 'i');

// The oracle of each family, written out by hand from the rulings (not from the module's own matcher).
const ORACLE: Record<string, (x: NeighbourRow) => boolean> = {
  detached: (x) => x.structure_type === 'SFD - Detached' && !(x.scope_tags ?? []).includes('secondary-suite'),
  secondary_suite: (x) => (x.scope_tags ?? []).includes('secondary-suite') || x.structure_type === '2 Unit - Detached' || x.structure_type === '2 Unit - Semi-detached'
    || (Array.isArray(x.permits) && x.permits.some((p) => p.work === 'Second Suite (New)')),
};

describe('MF-110 selectNeighbours (property, task-487 A2a)', () => {
  it('counts equal the decided kept rows; cards are a newest-first subset of min(rows, cardsMax), one per application_number', () => {
    fc.assert(fc.property(fc.array(rowArb, { maxLength: 30 }), fc.integer({ min: 1, max: 10 }), (rows, cardsMax) => {
      const res = selectNeighbours({ rows, families: [FAMILY, SUITE], approved: APPROVED, refused: REFUSED, since: null, cardsMax, subjectId: 1 });
      for (const id of ['detached', 'secondary_suite']) {
        const r = res[id];
        const inFam = ORACLE[id];
        if (!r || 'bad' in r || !inFam) throw new Error(`unexpected bad ${id}`);
        const kept = rows.filter((x) => inFam(x)
          && x.distance_m !== null && x.distance_m <= 400 && x.zoning_dominant_parcel_id !== 1 && x.decision !== null && DECIDED.test(x.decision));
        const keptIds = new Set(kept.map((x) => x.application_number));
        expect(r.approved + r.refused).toBe(keptIds.size);
        expect(r.cards.length).toBe(Math.min(keptIds.size, cardsMax));
        const cardIds = r.cards.map((c) => c.application_number);
        expect(new Set(cardIds).size).toBe(cardIds.length);
        for (const cid of cardIds) expect(keptIds.has(cid)).toBe(true);
        const dates = r.cards.map((c) => c.decision_date);
        for (let i = 1; i < dates.length; i++) {
          const a = dates[i - 1] ?? null;
          const b = dates[i] ?? null;
          if (a === null) expect(b).toBeNull();
          else if (b !== null) expect(a >= b).toBe(true);
        }
      }
    }));
  });
});

// task-506 (MF-110 stage 2; Spec 126 items 12, 13, 17 and 18): for any approved and refused counts, reach and since date, the answer prints the reach in
// both units, uses exactly one of the three sentences (some when approved, none-approved when only refused, zero otherwise), and prints since only when set.
describe('MF-110 neighboursSentence (property, task-506)', () => {
  const FAMILIES = ['detached', 'houseplex', 'secondary_suite', 'rear_suite', 'renovation_expand'];
  it('the reach is always printed and exactly one of the three sentences is used', () => {
    fc.assert(fc.property(fc.nat(60), fc.nat(60), fc.integer({ min: 50, max: 3000 }), dateArb, fc.constantFrom(...FAMILIES), (approved, refused, reach, since, family) => {
      const s = neighboursSentence({ approved, refused }, family, reach, since);
      expect(s).not.toBeNull();
      const text = String(s);
      expect(text).toContain(`within ${formatPageRule('len_ft_m_paren', reach, 1, M_TO_FT)?.value}`);
      const kinds = [text.startsWith('At least '), text.startsWith('No nearby applications'), text.startsWith('We found no decided ')];
      expect(kinds.filter(Boolean)).toHaveLength(1);
      expect(kinds).toEqual([approved >= 1, approved === 0 && refused >= 1, approved === 0 && refused === 0]);
      expect(text.includes(' since ')).toBe(since !== null);
      expect(text).not.toMatch(/[{}]/);
    }), { numRuns: 300 });
  });
});
