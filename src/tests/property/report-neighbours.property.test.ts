// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md items 9 and 12 (the summary and the cards use the same per-scenario set;
//            decided keyed on the decision text); docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-05 (server counts).
//
// MF-110 (task-487, Phase A part A2a; A2b: the refused pattern of RR-0686 Q4): over random planted rows, approved + refused = the decided kept rows; the cards are a subset of the rows; the
// card count is min(kept rows, cardsMax); the cards are newest first; no application_number appears twice. Rules are planted data (S126 item 12 patterns).
import { describe, it, expect } from 'vitest';
import fc from 'fast-check';
import { selectNeighbours, type NeighbourFamily, type NeighbourRow } from '@/lib/report-projection/neighbours';

const APPROVED = 'approv|conditional|condition|modified';
// RR-0686 Q4 ("Q4 approved"; RR-0685 Q4): a decision reading Not Approved or Disapproved is a refusal; the refused pattern is tested first.
const REFUSED = 'refus|disapprov|not\\s+approv';
const FAMILY: NeighbourFamily = { id: 'detached', include: [{ field: 'structure_type', anyOf: ['SFD - Detached'] }], exclude: [{ field: 'scope_tags', anyOf: ['secondary-suite'] }], reach_m: 400 };

const dateArb = fc.option(fc.integer({ min: 0, max: 3650 }).map((d) => new Date(Date.UTC(2016, 0, 1) + d * 86_400_000).toISOString().slice(0, 10)), { nil: null });
const rowArb: fc.Arbitrary<NeighbourRow> = fc.record({
  application_number: fc.integer({ min: 1, max: 40 }).map((i) => `A${i}`),
  address: fc.constant('1 Planted St'),
  description: fc.constant(null),
  decision: fc.constantFrom('Approved', 'Approved with conditions', 'Refused', 'Deferred', 'Withdrawn', null, 'Modified', 'Not Approved', 'Disapproved'),
  decision_date: dateArb,
  hearing_date: dateArb,
  structure_type: fc.constantFrom('SFD - Detached', '2 Unit - Detached', null),
  scope_tags: fc.constantFrom<string[] | null>([], ['secondary-suite'], null, ['addition']),
  project_type: fc.constant(null),
  coa_type_class: fc.constant('residential'),
  zoning_dominant_parcel_id: fc.integer({ min: 1, max: 5 }),
  distance_m: fc.option(fc.double({ min: 0, max: 800, noNaN: true }), { nil: null }),
  variances: fc.constant([]),
  permits: fc.constant([]),
});

const DECIDED = new RegExp(`${APPROVED}|${REFUSED}`, 'i');

describe('MF-110 selectNeighbours (property, task-487 A2a)', () => {
  it('counts equal the decided kept rows; cards are a newest-first subset of min(rows, cardsMax), one per application_number', () => {
    fc.assert(fc.property(fc.array(rowArb, { maxLength: 30 }), fc.integer({ min: 1, max: 10 }), (rows, cardsMax) => {
      const res = selectNeighbours({ rows, families: [FAMILY], approved: APPROVED, refused: REFUSED, since: null, cardsMax, subjectId: 1 });
      const r = res.detached;
      if (!r || 'bad' in r) throw new Error('unexpected bad');
      const kept = rows.filter((x) => x.structure_type === 'SFD - Detached' && !(x.scope_tags ?? []).includes('secondary-suite')
        && x.distance_m !== null && x.distance_m <= 400 && x.zoning_dominant_parcel_id !== 1 && x.decision !== null && DECIDED.test(x.decision));
      const keptIds = new Set(kept.map((x) => x.application_number));
      expect(r.approved + r.refused).toBe(keptIds.size);
      expect(r.cards.length).toBe(Math.min(keptIds.size, cardsMax));
      const cardIds = r.cards.map((c) => c.application_number);
      expect(new Set(cardIds).size).toBe(cardIds.length);
      for (const id of cardIds) expect(keptIds.has(id)).toBe(true);
      const dates = r.cards.map((c) => c.decision_date);
      for (let i = 1; i < dates.length; i++) {
        const a = dates[i - 1] ?? null;
        const b = dates[i] ?? null;
        if (a === null) expect(b).toBeNull();
        else if (b !== null) expect(a >= b).toBe(true);
      }
    }));
  });
});
