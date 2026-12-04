// SPEC LINK: docs/specs/01-pipeline/78_optimal_lot_configuration.md O-4, ML-4, the lot_form_user_override and lot_form_effective rows (dated note 2026-11-13)
//            docs/specs/03-mobile/100_mobile_parcel_cost_tool.md §4 (dated note 2026-11-13, SEMI-B)
//            scripts/surfaces/_schema/report-presentation.json lot_form_rules.semi_half (Q-1, Q-2, Q-3)
//
// SEMI-B · the pure rules of the pre-report semi question (operator "semi all y" and "semi ask a", 2026-11-13). The server names the lot's form and an
// `unsure` flag (the view parcel_lot_form, migration 320); the app asks the one question ONLY when unsure is true; clear semis and clear detached lots
// go straight to the report. The answer is the owner's input `lot_form_user_override` (O-12: the pipeline never reads it; there is no server store):
// it travels as a route param (OVERRIDE_PARAM) to the report (task-480 item 10: and this phone remembers the answer by lot, semiAnswersStore), which does not apply it yet: nothing outside this file reads the param or calls `lotFormEffective`
// (P5.7); the effect is the semi calculation of 7.25 (task-209). "Not sure" writes nothing: the semi view is the
// detected form, and the post-report "This isn't a semi" correction stays.
import type { ConsumerParcelLookupResult, ParcelLotForm } from '@/lib/schemas';

export type LotForm = ParcelLotForm['detected'];

/** The three answers, in the ruled order (the labels are content keys, never copy here). */
export const SEMI_ANSWERS = ['yes', 'no', 'not_sure'] as const;
export type SemiAnswer = (typeof SEMI_ANSWERS)[number];

const BASE = '/(app)/parcel-tool';
/** The report route param that says the question was answered (the report never asks twice). */
export const SEMI_PARAM = 'semi';
export const SEMI_ANSWERED = 'answered';
/** The report route param carrying lot_form_user_override. */
export const OVERRIDE_PARAM = 'lotFormOverride';

/** task-480 commit 4 (item 11; RR-0532 W2 A): the address as typed or tapped, carried on the lot routes so the bar title shows it (the map route's q is the
 *  precedent); drawn as plain text. Capped at the server's own q bound (src/app/api/parcels/lookup/types.ts, q .max(120)), so it never carries more than a search can send. */
export const ADDR_PARAM = 'addr';
export const ADDR_MAX_CHARS = 120;
/** `&addr=<encoded>` (or `?addr=` as the first param) for a non-blank address, else nothing. */
export function addrParam(addr: string | null | undefined, first = false): string {
  const cut = (addr ?? '').trim().slice(0, ADDR_MAX_CHARS);
  // round 1 p4#2: slice counts UTF-16 units; a lone high surrogate left by the cut would make encodeURIComponent throw, so it is dropped
  const last = cut.charCodeAt(cut.length - 1);
  const a = last >= 0xd800 && last <= 0xdbff ? cut.slice(0, -1) : cut;
  return a === '' ? '' : `${first ? '?' : '&'}${ADDR_PARAM}=${encodeURIComponent(a)}`;
}

export const semiQuestionRoute = (parcelId: string, addr?: string | null): string => `${BASE}/semi-question?parcelId=${encodeURIComponent(parcelId)}${addrParam(addr)}`;

/** Ask only in the unsure band, and only once: an older server (no block) or `semi=answered` on the route never asks. */
export function needsSemiQuestion(data: Partial<ConsumerParcelLookupResult> | undefined, semiParam: string | undefined): boolean {
  return data?.lotForm?.unsure === true && semiParam !== SEMI_ANSWERED; // only the exact sentinel means answered (a stray param asks, never skips)
}

/**
 * task-480 commit 3 (item 10; RR-0532 W1 A): the semi value the three reads use (the question, the fast read and the report read): the route value first
 * (a stray one is kept, so it still asks), else `answered` when this phone remembers an answer for the lot (semiAnswersStore), else nothing.
 */
export function semiFromRouteOrStore(routeSemi: string | undefined, remembered: SemiAnswer | undefined): string | undefined {
  if (routeSemi !== undefined) return routeSemi;
  return remembered === undefined ? undefined : SEMI_ANSWERED;
}

/** yes -> semi_half, no -> detached, not sure -> nothing is written. */
export function answerToOverride(answer: SemiAnswer): LotForm | null {
  return answer === 'yes' ? 'semi_half' : answer === 'no' ? 'detached' : null;
}

/** The report route after an answer: `semi=answered`, plus the override when one is written (task-480: plus addr when the person typed or tapped one). */
export function reportRouteAfterAnswer(parcelId: string, answer: SemiAnswer, addr?: string | null): string {
  const override = answerToOverride(answer);
  return `${BASE}/${encodeURIComponent(parcelId)}?${SEMI_PARAM}=${SEMI_ANSWERED}${override === null ? '' : `&${OVERRIDE_PARAM}=${override}`}${addrParam(addr)}`;
}

/** lot_form_effective = lot_form_user_override ?? lot_form_detected (mirror of src/lib/parcels/lot-form.ts lotFormEffective). */
export function lotFormEffective(detected: LotForm, override: LotForm | null | undefined): LotForm {
  return override ?? detected;
}

/**
 * task-481 A4 (MF-109; F21): whether the lot plays the loading story (the detached-lot animation). The form rule only: the effective form is
 * lotFormEffective(detected, answerToOverride(remembered)); the story plays unless that is semi_half (semi lots play their own animation in
 * increment 7: RR-0527, RR-0579). Whether the question is asked first stays with needsSemiQuestion, which runs before this.
 * task-499 W (PLAN-499-v4 section 4 W; dated 2026-12-04, prior text kept: "No lotForm plays: a planner default (F9), revisited when Phase B wires it
 * into useParcelLookup"): no lotForm, no story. The step M precondition count found 0 of 496,536 parcels with no lot form row (the orchestrator
 * count, read-only, card note RR-0784), so the change moves no lot today; an older server that sends no lotForm plays the landed lines.
 */
export function playsStory(lotForm: ParcelLotForm | null | undefined, remembered: SemiAnswer | undefined): boolean {
  if (lotForm === null || lotForm === undefined) return false;
  return lotFormEffective(lotForm.detected, remembered === undefined ? null : answerToOverride(remembered)) !== 'semi_half';
}
