/** @jest-environment node */
// SPEC LINK: docs/specs/01-pipeline/78_optimal_lot_configuration.md O-4, ML-4, the lot_form_user_override and lot_form_effective rows (dated note 2026-11-13)
//            docs/specs/03-mobile/100_mobile_parcel_cost_tool.md §4 (dated note 2026-11-13, SEMI-B)
//
// SEMI-B · the pure rules of the pre-report semi question (operator "semi all y" and "semi ask a", 2026-11-13): the question is asked ONLY in the
// unsure band; the three answers and what each writes to lot_form_user_override (yes -> semi_half, no -> detached, not sure -> nothing);
// the report is told the question was answered through a route param so it never asks twice; lotFormEffective = override ?? detected (P5.7, O-12).
import { ConsumerParcelLookupResultSchema } from '@/lib/schemas';
import {
  SEMI_ANSWERS,
  answerToOverride,
  lotFormEffective,
  needsSemiQuestion,
  playsStory,
  reportRouteAfterAnswer,
  semiQuestionRoute,
  semiFromRouteOrStore,
} from '@/lib/lotForm';

const base = { match: null, candidates: [], warnings: [], parcel: null };
const form = (unsure: boolean, detected: 'semi_half' | 'detached' = 'semi_half') => ({ detected, basis: 'doubt_multi_parcel_abut' as const, unsure });

describe('lotForm (pure)', () => {
  it('the three answers, in the ruled order', () => {
    expect([...SEMI_ANSWERS]).toEqual(['yes', 'no', 'not_sure']);
  });
  it('the question route carries the lot id, encoded', () => {
    expect(semiQuestionRoute('PCL-1')).toBe('/(app)/parcel-tool/semi-question?parcelId=PCL-1');
    expect(semiQuestionRoute('a b/c')).toBe('/(app)/parcel-tool/semi-question?parcelId=a%20b%2Fc');
  });
  it('asks only in the unsure band (semi ask a): unsure true, no `semi` param', () => {
    expect(needsSemiQuestion({ ...base, lotForm: form(true) }, undefined)).toBe(true);
    expect(needsSemiQuestion({ ...base, lotForm: form(false) }, undefined)).toBe(false); // a clear semi goes straight to the report
    expect(needsSemiQuestion({ ...base, lotForm: form(false, 'detached') }, undefined)).toBe(false); // a clear detached lot too
  });
  it('never asks twice: a `semi` param on the report route means it was answered', () => {
    expect(needsSemiQuestion({ ...base, lotForm: form(true) }, 'answered')).toBe(false);
    expect(needsSemiQuestion({ ...base, lotForm: form(true) }, '')).toBe(true); // a stray value is not the sentinel: it asks, never skips
    expect(needsSemiQuestion({ ...base, lotForm: form(true) }, 'foo')).toBe(true);
  });
  it('an older server (no lotForm), a null block, or no data never asks', () => {
    expect(needsSemiQuestion({ ...base }, undefined)).toBe(false);
    expect(needsSemiQuestion({ ...base, lotForm: null }, undefined)).toBe(false);
    expect(needsSemiQuestion(undefined, undefined)).toBe(false);
  });
  it('answer -> lot_form_user_override: yes semi_half, no detached, not sure writes nothing', () => {
    expect(answerToOverride('yes')).toBe('semi_half');
    expect(answerToOverride('no')).toBe('detached');
    expect(answerToOverride('not_sure')).toBeNull();
  });
  it('the report route after an answer carries semi=answered and the override only when one is written', () => {
    expect(reportRouteAfterAnswer('PCL-1', 'yes')).toBe('/(app)/parcel-tool/PCL-1?semi=answered&lotFormOverride=semi_half');
    expect(reportRouteAfterAnswer('PCL-1', 'no')).toBe('/(app)/parcel-tool/PCL-1?semi=answered&lotFormOverride=detached');
    expect(reportRouteAfterAnswer('PCL-1', 'not_sure')).toBe('/(app)/parcel-tool/PCL-1?semi=answered');
  });
  it('lotFormEffective = override ?? detected (the shared pure function; mirrors src/lib/parcels/lot-form.ts)', () => {
    expect(lotFormEffective('semi_half', null)).toBe('semi_half');
    expect(lotFormEffective('semi_half', 'detached')).toBe('detached');
    expect(lotFormEffective('detached', 'semi_half')).toBe('semi_half');
    expect(lotFormEffective('detached', undefined)).toBe('detached');
  });
});

describe('the mobile mirror of the lookup block', () => {
  it('parses a payload with the block, without it (older server), with null and with a server-added field', () => {
    expect(ConsumerParcelLookupResultSchema.safeParse({ ...base, lotForm: form(true) }).success).toBe(true);
    expect(ConsumerParcelLookupResultSchema.safeParse({ ...base }).success).toBe(true);
    expect(ConsumerParcelLookupResultSchema.safeParse({ ...base, lotForm: null }).success).toBe(true);
    expect(ConsumerParcelLookupResultSchema.safeParse({ ...base, lotForm: { ...form(true), extra: 1 } }).success).toBe(true); // task-450 L1 (GROUNDER-B D1): plain, a server-added field still parses
  });
  it('refuses a block outside the contract', () => {
    expect(ConsumerParcelLookupResultSchema.safeParse({ ...base, lotForm: { detected: 'maybe', basis: 'o4_not_met', unsure: false } }).success).toBe(false);
    expect(ConsumerParcelLookupResultSchema.safeParse({ ...base, lotForm: { detected: 'semi_half', basis: 'x', unsure: false } }).success).toBe(false);
  });
});

// task-480 commit 3 (item 10; RR-0532 W1 A): the three reads (the question, the fast read and the report read) take the route value first and the phone's
// remembered answer second, so an answered lot reopened with no route param is not asked again and its page is not held; a stray route value still asks.
describe('task-480 semiFromRouteOrStore', () => {
  it('the route value wins; with no route value a remembered answer is answered; with neither nothing', () => {
    expect(semiFromRouteOrStore('answered', undefined)).toBe('answered');
    expect(semiFromRouteOrStore(undefined, 'no')).toBe('answered');
    expect(semiFromRouteOrStore(undefined, 'not_sure')).toBe('answered');
    expect(semiFromRouteOrStore(undefined, undefined)).toBeUndefined();
  });
  it('a stray route value is kept (it still asks, never skips), even with a remembered answer', () => {
    expect(semiFromRouteOrStore('yes', 'yes')).toBe('yes');
    expect(needsSemiQuestion({ ...base, lotForm: form(true) }, semiFromRouteOrStore('yes', 'yes'))).toBe(true);
  });
  it('an unsure lot with a remembered answer and no route param is not asked', () => {
    expect(needsSemiQuestion({ ...base, lotForm: form(true) }, semiFromRouteOrStore(undefined, 'yes'))).toBe(false);
  });
});

// task-480 commit 4 (item 11; round 3 fold 5): addr travels the whole semi detour: the report route gives it to semiQuestionRoute, the semi page gives it
// to reportRouteAfterAnswer; a route with no addr (the map page, a deep link) carries none and the bar keeps the stored address.
describe('task-480 addr through the semi detour', () => {
  it('semiQuestionRoute carries addr when given, encoded; none when not', () => {
    expect(semiQuestionRoute('PCL 1', '83 Ulster St')).toBe('/(app)/parcel-tool/semi-question?parcelId=PCL%201&addr=83%20Ulster%20St');
    expect(semiQuestionRoute('PCL 1')).toBe('/(app)/parcel-tool/semi-question?parcelId=PCL%201');
  });
  it('reportRouteAfterAnswer carries addr after the answer params', () => {
    expect(reportRouteAfterAnswer('PCL-S1', 'yes', '83 Ulster St')).toBe('/(app)/parcel-tool/PCL-S1?semi=answered&lotFormOverride=semi_half&addr=83%20Ulster%20St');
    expect(reportRouteAfterAnswer('PCL-S1', 'not_sure', '83 Ulster St')).toBe('/(app)/parcel-tool/PCL-S1?semi=answered&addr=83%20Ulster%20St');
    expect(reportRouteAfterAnswer('PCL-S1', 'no')).toBe('/(app)/parcel-tool/PCL-S1?semi=answered&lotFormOverride=detached');
  });
  it('RED: an emoji cut in half at the 120 cap does not throw; the 119 characters before it are kept (round 1 p4#2)', () => {
    const a = 'a'.repeat(119) + '\u{1F3E0}';
    expect(() => semiQuestionRoute('PCL 1', a)).not.toThrow();
    expect(semiQuestionRoute('PCL 1', a)).toBe(`/(app)/parcel-tool/semi-question?parcelId=PCL%201&addr=${'a'.repeat(119)}`);
  });
});

// task-481 A4 (MF-109; PLAN-481-v3 section 5 with folds F9, F21 and launch note N4): who plays the story. playsStory is the form rule only:
// lotFormEffective(detected, answerToOverride(remembered)); it plays unless that is semi_half (semi lots play their own animation, increment 7:
// RR-0527 MD:2726, RR-0579 MD:2992). No lotForm plays: a planner default, flagged, revisited in Phase B (F9). needsSemiQuestion runs first (F21).
describe('task-481 A4 playsStory (the form rule only)', () => {
  it('PS1 a detached lot plays', () => {
    expect(playsStory(form(false, 'detached'), undefined)).toBe(true);
  });
  it('PS2 a semi_half lot does not play', () => {
    expect(playsStory(form(false, 'semi_half'), undefined)).toBe(false);
  });
  it('PS3 a remembered "no" on a semi-detected lot plays', () => {
    expect(playsStory(form(true, 'semi_half'), 'no')).toBe(true);
  });
  it('PS4 a remembered "yes" on a detached-detected lot does not play', () => {
    expect(playsStory(form(true, 'detached'), 'yes')).toBe(false);
  });
  // task-499 W (PLAN-499-v4 section 4 W, section 6 W): PS5 re-pinned. No lotForm, no story (the F9 planner default revisited when the story is wired;
  // the step M precondition count: 0 of 496,536 parcels have no lot form, docs/reports/lanes/2026-12-04/mcapp499/fps.out). Prior: no lotForm plays.
  it('PS5 no lotForm does not play (task-499 W re-pin of the F9 default)', () => {
    expect(playsStory(null, undefined)).toBe(false);
    expect(playsStory(undefined, 'yes')).toBe(false);
  });
  it('PS6 the result equals the answerToOverride form for every detected form and answer', () => {
    for (const detected of ['semi_half', 'detached'] as const) for (const r of [undefined, ...SEMI_ANSWERS]) {
      const eff = lotFormEffective(detected, r === undefined ? null : answerToOverride(r));
      expect([detected, r, playsStory(form(true, detected), r)]).toEqual([detected, r, eff !== 'semi_half']);
    }
  });
  it('PS8 a detached lotForm plays (task-499 W)', () => {
    expect(playsStory(form(false, 'detached'), undefined)).toBe(true);
  });
  it('PS7 a lot detected detached and marked unsure, with no remembered answer, plays (the form rule alone; N4)', () => {
    expect(playsStory(form(true, 'detached'), undefined)).toBe(true);
  });
});
