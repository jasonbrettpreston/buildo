// SPEC LINK: docs/specs/02-web-admin/128_surface_standard_policy.md §2.1 exception 4 ("Animation / gesture": the animation's motion is client-side),
//            docs/specs/03-mobile/99_mobile_state_architecture.md (animation is one of the five client-side things; it never drives routing or gating),
//            docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-05 (no maths in a binding module: every number the stage draws is made here)
//
// task-492 C1 (MF-111; PLAN-492-v1 section 3 C1 with folds F6 and F17): the pure frame of the phone's loading animation. BuildAnimation.tsx is a
// binding module and carries no maths (report-no-maths scans it), so every subtraction, parse, digit grouping and view box the stage draws is made
// here, from the engine (mobile/src/lib/buildScene.ts, unchanged) and the data rows (mobile/src/constants/buildAnimation.ts). No timing number is
// typed here (F10): lengths come from BUILD_TIMING and the stage's own drawing constants from BUILD_STAGE.
// The counter (RR-0704 item 2, RR-0580, RR-0669): the server's figure text is read as a number only to know where to roll; at rest the frame
// returns the server's text verbatim; a number that has not arrived by the turn's landing does not land, and a text that is not a figure never rests.
// task-499 F (MF-114; PLAN-499-v4 sections 4 F and 6 F; the approved Mock 10, RR-0757, a reference never copied, fe.48): the frame reads the drawing
// at sceneAt(t), so the build's last frame holds while the list finishes (F16); the option's name comes in with its first new block (titleAt, L1);
// alertOf replaces the counter: it rolls to this lot's number (RR-0668) or, with none, to the option's sample (R2), then shows the tick and Achieved
// in one of three forms fixed at the landing (C2 number, N3 late, 22 pt none; RR-0739, RR-0750 (1), RR-0756 (3)); there is no roll-back
// (RR-0769 (6)). listAt builds the fixed check list from BUILD_LIST and the content's words only, never from a server or lot value (RR-0770;
// RR-0750 (3), RR-0756 (1) (2)); blockGlowOf, flipOf, stageGrowOf and readyParts are the mock's block outline, fold, stage growth and ready line.
// Removed: STORY_OPTIONS, the bar share, StageFrame.t and thumbXmlOf (no reader); the report mark gives way to the house icon (I1).
// task-510 (MF-133; PLAN-510-v3b sections B and C; RR-1017, RR-1018; Small Pages v8 what-we-checked-demo.html:809-813, :874-877 and Mock 10
// loading-animation-mock-v10.html:8682-8683, :8769-8772, references never copied): the cover is the page's own cover tree, drawn whole at the page
// column width and fitted to the stage by one scale (coverPlaceOf); the stage grows to the room measured above the ready line and View report
// (roomOf, stageGrowOf), never below its base box (the mocks' Math.max(424, ...) floor); the live model flies to option 8's picture at its derived
// place and drawn width (flipOf takes the target in points); Reduce Motion draws the cover plus stillPad (stillFrameOf). THUMB_ASPECT is removed.
// task-550 (MF-137; light path, Spec 137 7.1; RR-1102, RR-1132; Mock 10 small-pages-v9/loading.html :111, :350-358, :8769-8784, a reference never
// copied): the loading cover is laid out at min(cw, stage width) (coverWOf), its title at titlePt / fit so it is titlePt on screen, the fit settled
// by at most fitPasses re-measures (coverMeasureOf); coverPlaceOf moves the card so its title line meets the bubble title's line, never above minTop
// from the stage top, and returns the title's size, line and inline mark (the signature and the fields fit, y and target are kept); option 8 is the
// middle item of the left-aligned grid; roomOf takes the list window's gap; listSizeOf picks the list rows' 14 pt keys or their 13 pt twins.
// task-563 C2 (MF-151; PLAN-563-v4 sections 1.2 and 4.2; RR-1248, RR-1305): the frame draws the one shared engine (loaderEngine, buildScene.ts):
// its option, turn, landing, angle, camera, pieces, model, city and cover pictures. The loader's own inputs stay here as thin functions on top of it:
// marks (the hold and the 35 s list end, RR-0750 (2), on the engine's fold), sceneAt, titleAt, sampleOf, lotFillAt and rollerAt (the counter never
// rolls back, RR-0769 (6); the engine's own roller can), moved from the old engine unchanged in body. atScreenWidth keeps every line at its screen width
// (RR-0787, RR-0789): the engine draws in model units, the pass divides each path and group width by the points per unit; the block outline is glowOf.
import {
  BUILD_CARD_HEADER, BUILD_CARD_PAIRS, BUILD_LI_MARK, BUILD_LIST, BUILD_OPTION_KEYS, BUILD_ROLLER, BUILD_STAGE, BUILD_TIMING, CLOSE_KINDS, ENGINE_MOTION, ENGINE_NUMBERS, ENGINE_SIZES,
  type CloseKind,
} from '@/constants/buildAnimation';
import { cityLayerCorner, ease, engineFor, glowOf, growU, liftH, type LoaderLot, restsOn, rowFix } from '@/lib/buildScene';

// task-574 C4 (MF-161, plan A10): the loader draws the engine of its lot (engineFor: corner, then lane). The timing (marks, optionAt, turnStart, landAt,
// thetaAt, piecesAt, the first-in times and the sample sizes) reads the interior no-lane key only; T13 pins it equal on all four keys. The camera, the
// model, the block glow, the city and the still take the lot. Prior: const E = loaderEngine() for all of it.
/** The lot the loader draws with no lot given: interior, no lane. */
export const INTERIOR: LoaderLot = Object.freeze({ corner: false, lane: false });
/** The phone's lot facts as the loader's key: only a known true is a corner or a lane (drawLot, pictures.ts; RR-1040). */
export const drawLotOf = (lot: { corner?: boolean | null; lane?: boolean | null } | null | undefined): LoaderLot =>
  ({ corner: lot?.corner === true, lane: lot?.lane === true });
const E = engineFor(INTERIOR);
const PHONE_VIEW = ENGINE_NUMBERS.PHONE_VIEW;
const TM = BUILD_TIMING, OP = TM.options, FD = TM.fold, ST = BUILD_STAGE;
const NOPT = BUILD_OPTION_KEYS.length;
/** task-563 review#1: the two shadow blurs the engine's model reads by url(#soft) and url(#softer), in the model's own svg as the mock's defs give
 *  them (v34: soft 0.45, softer 2.2, box -30 % and 160 %; BUILD_STAGE.blur, task-499 P4); the cover pictures draw no blur. */
const BL = ST.blur, FBOX = `x="${BL.box[0] * 100}%" y="${BL.box[0] * 100}%" width="${BL.box[1] * 100}%" height="${BL.box[1] * 100}%"`;
// task-563 review fix-2: the review fix files (buildFrame.ts, buildScene.ts, engine-port-record.json and the evidence) are listed together in one commit.
const SHADOW_DEFS = `<defs><filter id="soft" ${FBOX}><feGaussianBlur stdDeviation="${BL.soft}"/></filter><filter id="softer" ${FBOX}><feGaussianBlur stdDeviation="${BL.softer}"/></filter></defs>`;
const { optionAt, turnStart, landAt, thetaAt, piecesAt } = E;
/** The camera at drawing time t in the phone view (358 by 440): the plate held at pinY of the 424-point stage, fy = 0.672 x 424 / 440. */
const camAt = (t: number, lot: LoaderLot = INTERIOR): { s: number; fy: number; ts: number[] } => engineFor(lot).camAt(t, { W: PHONE_VIEW.W, H: PHONE_VIEW.H, K: 1, Hn: PHONE_VIEW.H });

/* ---------- the loader's marks and its thin functions over the engine ---------- */
/** The story's marks: the engine's fold and ready line; HOLD_AT, the drawing time at which the build's last frame holds (fold.clear before the fold),
 *  HOLD_MS, how long it holds so the list's last tick lands at list.end and the window leaves one beat later; STORY_MS, the engine's story end plus the hold. */
export function marks(): { T_FOLD: number; T_READY: number; HOLD_AT: number; HOLD_MS: number; STORY_MS: number } {
  const m = E.marks(), T_FOLD = m.T_FOLD, HOLD_AT = T_FOLD - TM.fold.clear;
  const HOLD_MS = Math.max(0, TM.list.end + TM.list.beat - HOLD_AT);
  return { T_FOLD, T_READY: m.T_READY, HOLD_AT, HOLD_MS, STORY_MS: m.STORY_MS + HOLD_MS };
}
const { T_FOLD, HOLD_AT, HOLD_MS, STORY_MS } = marks();
/** The drawing's time at wall time t: t before the hold, HOLD_AT during it, then t less the hold. */
export function sceneAt(t: number): number {
  return t < HOLD_AT ? t : t < HOLD_AT + HOLD_MS ? HOLD_AT : t - HOLD_MS;
}
/** When option k's name comes in, in ms from its turn start (L1, RR-0739 (3)): with its first new block, never before label.swapAt. */
export const titleAt = (k: number): number => Math.max(ST.label.swapAt, E.firstInAt(k));
/** Option k's illustrative sample size in whole sq ft (R2; RR-0728 counter (a); RR-0601 to RR-0603): for each stack of boxes on one footprint, the
 *  footprint area times its storeys (the stack's wall height over sampleStoreyM, rounded, at least 1), summed. Roofs and lids under 1 m are not floors.
 *  A drawing figure, never a lot figure: the counter rolls to it only when the lot has no number for the option. */
export function sampleOf(k: number): number {
  const cols = new Map<string, { w: number; d: number; top: number }>();
  for (const p of E.specAt(k).pieces as { k: string; b: number[] }[]) {
    if (p.k !== 'box' || p.b[5] - p.b[4] < 1) continue;
    const key = p.b.slice(0, 4).join(',');
    const c = cols.get(key) ?? { w: p.b[1] - p.b[0], d: p.b[3] - p.b[2], top: 0 };
    c.top = Math.max(c.top, p.b[5]); cols.set(key, c);
  }
  let m2 = 0;
  for (const c of cols.values()) m2 += c.w * c.d * Math.max(1, Math.round(c.top / BUILD_ROLLER.sampleStoreyM));
  return Math.round(m2 * BUILD_ROLLER.sampleSqftPerM2);
}
/** The lot tint's fill share at t (P5): full, then down to fadeTo as the options start, so the builds read over the lot. */
export function lotFillAt(t: number): number {
  const LT = TM.lotTint;
  return lerp(1, LT.fadeTo, eInOut(prog(t, OP.start - LT.fadeLead, LT.fadeDur)));
}
/**
 * The counter under option `turn` at drawing time t: 0 until roll.lead ms after the option's name, then a quartic ease-out to the target that lands
 * exactly on it as the turn's last piece lands and stays there (RR-0728 (4)(b), (c)). It never passes the target and never rolls back (RR-0769 (6)).
 * With no target (null) it rolls to the option's sample size (R2, sampleOf). Whole sq ft.
 */
export function rollerAt(t: number, turn: number, target: number | null): number {
  const tg = target ?? sampleOf(turn);
  const tl = t - turnStart(turn), L = landAt(turn), R0 = titleAt(turn) + ST.roll.lead;
  if (tl >= L) return tg;
  return Math.min(tg, Math.round(tg * eOut(prog(tl, R0, L - R0))));
}
/** Every path and group width of an engine svg string at screen width: x becomes x / ppu, to 4 places (ellipse and circle widths stay in model units). */
export const atScreenWidth = (xml: string, ppu: number): string =>
  xml.replace(/<(?:path|g)\b[^>]*>/g, (tag) => tag.replace(/ stroke-width="([\d.]+)"/, (_m, x: string) => ` stroke-width="${Math.round((Number(x) / ppu) * 1e4) / 1e4}"`));

const cl = (x: number, a = 0, b = 1): number => (x < a ? a : x > b ? b : x);
const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
const prog = (t: number, a: number, d: number): number => cl((t - a) / d);
const eOut = (x: number): number => 1 - Math.pow(1 - x, 4);
const eIn = (x: number): number => x * x * x;
const eInOut = (x: number): number => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const eBack = (x: number, s: number): number => { const c = s + 1; return 1 + c * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2); };
const eCount = (x: number): number => 1 - Math.pow(1 - x, 3);
const r2 = (n: number): number => Math.round(n * 100) / 100 + 0; // + 0 turns -0 into 0
const r4 = (n: number): number => Math.round(n * 1e4) / 1e4; // task-499 lines: stroke widths and scales, finer than the 2-place positions

/** The story's end: the hook's own mark (read from the table, never typed). */
// task-572 C5 (PLAN-572-v2 2.9, 2.13): the story ends at the closing mark, the hold's end (CLOSE_AT, 35,300 ms; typed here as HOLD_AT + HOLD_MS, the
// same sum, because CLOSE_AT is declared after the motion port); marks().STORY_MS keeps 39,790 for the engine's readers. Prior: STORY_MS here.
export const STORY_END_MS = HOLD_AT + HOLD_MS;
/** Story time from the pick mark, clamped to 0..STORY_END_MS (F17): a clock set back never gives a negative time, a long background ends on the closing. */
export const elapsedAt = (now: number, mark: number): number => cl(now - mark, 0, STORY_END_MS);
/** True once the story has reached its end: the frame loop asks for no further story frame (the closing runs on its own clock). */
export const storyOver = (t: number): boolean => t >= STORY_END_MS;

/* ---------- the counter and its alert ---------- */
/** One option's row from the page once it is in: the summary item's value and unit texts, or pending (no number for this option). */
export type StoryRow = { value: string | null; unit: string | null; pending: boolean };

/** The server's figure text as a number for the motion only (RR-0704 item 2): "2,670" or "870"; anything else ("Not yet available", "", "2 670", ",")
 *  gives no target: the counter rolls to the sample and the alert takes its no-number form (F8, F12). */
export function figureOf(text: string | null | undefined): number | null {
  if (typeof text !== 'string' || !/^(\d{1,3}(,\d{3})+|\d+)$/.test(text)) return null;
  return Number(text.replace(/,/g, ''));
}
/** Whole digits grouped by thousands, the way the report writes a figure (no locale API on the phone's engine). */
export const groupDigits = (n: number): string => String(Math.max(0, Math.floor(n))).replace(/\B(?=(\d{3})+(?!\d))/g, ',');

/** The Max Build alert under an option (task-499 A1/A2, R1, R2): the digits rolling, or the tick and Achieved after the landing in one of three forms,
 *  fixed at the landing: 'number' (this lot's number arrived by the landing: the server's text, C2), 'late' (the page was not in by the landing, N3)
 *  or 'none' (the page was in with no number for this option, 22 pt). `opacity` is the whole alert's (the line follows the name, then the pulses);
 *  `y` its rise; tick and word are the tick's pop and the word's fade (the by-law card's tick motion). */
export type AlertView =
  | { kind: 'rolling'; digits: string; opacity: number; y: number }
  // task-572 C3b (PLAN-572-v2 D3; mock v34 :7708-7712 "no spinner, tick or Achieved"): one landed state; text null reads Not yet evaluated. Prior: the
  // achieved kind with its forms number, late and none fixed at the landing, the tick, the word fade and the pulses (pulseOf, labEnd)
  | { kind: 'landed'; text: string | null; unit: string | null; opacity: number; y: number };

/**
 * The alert of option `turn` (1-based) at drawing time t. `row` is the option's page row (null while the page is out); `arrivedAt` is the wall time
 * the page arrived (null while out). It is compared only against the landings, which all fall before the hold (33,750 ms at most), where wall and
 * drawing time are the same. The digits roll to the lot's figure once it is in, else to the sample (R2). task-572 C3b: after the landing one state,
 * the lot's digits and unit when its row is in and readable at the drawn time, else none (Not yet evaluated: pending, unreadable or not yet in).
 */
export function alertOf(t: number, turn: number, row: StoryRow | null, arrivedAt: number | null): AlertView {
  const tl = t - turnStart(turn), L = landAt(turn);
  const mq = eOut(prog(tl, titleAt(turn) + ST.roll.lead, ST.label.swapIn));
  const inNow = row !== null && arrivedAt !== null && arrivedAt <= t ? row : null;
  const figure = inNow && !inNow.pending ? figureOf(inNow.value) : null;
  if (tl < L) return { kind: 'rolling', digits: groupDigits(rollerAt(t, turn, figure)), opacity: r2(mq), y: r2(ST.alert.shift * (1 - mq)) };
  return { kind: 'landed', text: figure === null ? null : inNow?.value ?? null, unit: figure === null ? null : inNow?.unit ?? null, opacity: 1, y: 0 };
}

/* ---------- the check list (task-499 F2-F4, F17-F22; RR-0770: fixed content, the same for every lot) ---------- */
/** The list's words, all content: section one's loading words and done templates by BUILD_LIST key ({n} a count, {t} the house types), the
 *  option count and done lines ({k}, {total}, {name}), the check on and done lines ({check}, {j}, {m}), the seven check names, the option names. */
export type ListWords = {
  load: Readonly<Record<string, string>>; done: Readonly<Record<string, string>>;
  count: string; optionDone: string; checkOn: string; checkDone: string; checks: readonly string[]; names: readonly string[];
};
/** One drawn row: its text, whether it is loading (a spinner) or done (a tick, popping from listWin.iconFrom), indented or not, and its place. */
export type ListRow = { key: string; text: string; on: boolean; tick: number; sub: boolean; y: number; opacity: number; shift: number };
type Item = { a: number; tk: number; on: string; done: string; n?: number; t?: number };
type Plan = { key: string; a: number; tk: number; g: number; sub: boolean; items: Item[] };
const MORE = '…';   // the loading form of the by-law's name (the mock's STEPS active + '…', DEMO:924)
const fill = (tpl: string, v: Readonly<Record<string, string | number>>): string => tpl.replace(/\{(\w+)\}/g, (m, k: string) => (k in v ? String(v[k]) : m));
/** The list's plan (the mock's plan9 with P3 and section one ending when Option 1's name shows): section one's ten rows at their landed times
 *  scaled to end one beat before Option 1's name; then per option a count row and one check row that ticks the zone by-law and the seven checks
 *  evenly, the last one beat before the next name (Option 8: before the list window leaves). */
function planOf(w: ListWords): Plan[] {
  const LT = TM.list, A = BUILD_OPTION_KEYS.map((_, i) => turnStart(i + 1) + titleAt(i + 1));
  const facts = TM.facts, last = facts[facts.length - 1] ?? [0, 1], f = ((A[0] ?? 0) - LT.beat) / (last[0] + last[1]);
  const out: Plan[] = BUILD_LIST.map((r, i) => {
    const [a0, d0] = facts[i] ?? [0, 0], a = a0 * f, tk = (a0 + d0) * f;
    return { key: `s1-${r.key}`, a, tk, g: Infinity, sub: false, items: [{ a, tk, on: w.load[r.key] ?? '', done: w.done[r.key] ?? '', ...(r.n !== undefined ? { n: r.n } : {}), ...(r.t !== undefined ? { t: r.t } : {}) }] };
  });
  A.forEach((a, i) => {
    const k = i + 1, e = A[i + 1] ?? HOLD_AT + HOLD_MS, m = w.checks.length, s = (e - LT.beat - a) / (m + 1), name = w.names[i] ?? '';
    const tk = (j: number): number => a + (j + 1) * s;
    out.push({ key: `h${k}`, a, tk: tk(m), g: Infinity, sub: false, items: [{ a, tk: tk(m), on: fill(w.count, { k, total: NOPT, name }), done: fill(w.optionDone, { k, name }) }] });
    const zone: Item = { a, tk: tk(0), on: BUILD_CARD_HEADER.name + MORE, done: BUILD_CARD_HEADER.name };
    const items: Item[] = [zone].concat(w.checks.map((c, j) => ({ a: a + (j + 1) * s, tk: tk(j + 1), on: fill(w.checkOn, { check: c, j, m }), done: fill(w.checkDone, { check: c, j: j + 1, m }) })));
    out.push({ key: `c${k}`, a, tk: tk(m), g: k < NOPT ? e : Infinity, sub: true, items });
  });
  return out;
}
/**
 * The check list at wall time t (the mock's facts9): the rows shown, each placed in the list window (the list scrolls up so the newest row is in
 * the window; a row whose section has ended goes). `still` gives the list as it ends, every row ticked, laid out in flow (Reduce Motion, RR-0771 B).
 * It reads only BUILD_LIST, the timing table and the words: no checked view, no lot value (RR-0770; BC9).
 */
export function listAt(t: number, words: ListWords, still = false, shown: number = ST.listWin.rows): ListRow[] {
  const W = ST.listWin, RH = W.rowH, tt = still ? TM.list.end + 1 : t;
  const plan = planOf(words);
  const pres = (r: Plan): number => (tt < r.a ? 0 : still ? (r.g > tt ? 1 : 0) : eOut(prog(tt, r.a, TM.factScroll)) * (1 - eOut(prog(tt, r.g, TM.factScroll))));
  const place = (r: Plan): number => (tt < r.a ? 0 : still ? (r.g > tt ? 1 : 0) : 1 - eOut(prog(tt, r.g, TM.factScroll)));
  let FL = 0; for (const r of plan) FL += pres(r) * RH;
  const off = still ? 0 : Math.max(0, FL - shown * RH); // task-572: the window's rows (listRowsOf); prior W.rows
  let yf = 0;
  const rows: ListRow[] = [];
  for (const r of plan) {
    const p = place(r), top = yf - off; yf += p * RH;
    if (!(tt >= r.a && tt < r.g + TM.factScroll)) continue;
    let j = 0; while (j < r.items.length - 1 && tt >= (r.items[j + 1]?.a ?? Infinity)) j++;
    const it = r.items[j]; if (!it) continue;
    const done = tt >= it.tk;
    const cq = still ? 1 : eCount(prog(tt, it.tk, TM.count));
    const text = done ? fill(it.done, { ...(it.n !== undefined ? { n: groupDigits(it.n * cq) } : {}), ...(it.t !== undefined ? { t: it.t } : {}) }) : it.on;
    const qi = still || r.a === 0 ? 1 : eOut(prog(tt, r.a, TM.factIn));
    const qg = still ? 1 : 1 - eOut(prog(tt, r.g - W.goneLead, W.goneLead));
    const under = cl(top / W.underFade + 1);
    rows.push({ key: r.key, text, on: !done, tick: done ? r2(W.iconFrom + (1 - W.iconFrom) * (still ? 1 : eOut(prog(tt, it.tk, TM.factPop)))) : 1, sub: r.sub,
      y: r2(still ? rows.length * RH : top), opacity: r2(still ? 1 : qi * qg * under), shift: r2(still ? 0 : (1 - qi) * W.inShift) });
  }
  return rows;
}

/* ---------- the svg strings (F6): each engine string gets an svg root, because the parser keeps only the last top-level element ---------- */
const wrap = (body: string): string => `<svg viewBox="0 0 ${PHONE_VIEW.W} ${PHONE_VIEW.H}">${body}</svg>`;
const cityXml: { i: string | null; c: string | null } = { i: null, c: null };
/** The city in its own svg root, built once per corner value (the string never changes, so SvgXml parses it once; the camera moves through the view box
 *  prop). task-574 C4: a corner lot draws the corner city (cityLayerCorner); the city does not depend on the lane. Prior: one process cache. */
export const cityXmlOf = (lot: LoaderLot = INTERIOR): string => (lot.corner
  ? (cityXml.c ??= wrap(cityLayerCorner().replace(' stroke-width=".5"', '')))
  : (cityXml.i ??= wrap(E.cityLayer().replace(' stroke-width=".5"', '')))); // task-563: the width comes from the root prop (city.stroke), never the group
let markXml: string | null = null;
/** The cover's house icon (BUILD_LI_MARK, I1) as one svg string, built once. */
export function markXmlOf(): string {
  if (markXml !== null) return markXml;
  const m = BUILD_LI_MARK, r = m.rect, sk = `fill="none" stroke="${m.stroke}" stroke-width="${m.strokeWidth}"`;
  return markXml = `<svg viewBox="${m.viewBox}"><rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" rx="${r.rx}" ${sk}/><path d="${m.d}" ${sk} stroke-linejoin="round"/></svg>`;
}

/* ---------- the frame ---------- */
type Move = { opacity: number; y: number; scale: number };
/** The by-law card's header and lines (data, the same for every lot: BUILD_CARD_HEADER, BUILD_CARD_PAIRS). */
export const CARD = { name: BUILD_CARD_HEADER.name, place: BUILD_CARD_HEADER.place, roll: BUILD_CARD_PAIRS.roll, settled: BUILD_CARD_PAIRS.settled };
const CARD_COUNTS = { roll: CARD.roll.length, settled: CARD.settled.length };
/** task-510: share the growth's eased share; listH and listOpacity the list window; stageH the stage's height in points (base to the grown height). */
export type Grow = { share: number; listH: number; listOpacity: number; stageH: number };
/** Everything the stage draws at wall time t, as numbers and strings (BuildAnimation.tsx only places them). */
export type StageFrame = {
  /** The camera as a view box (translate, scale, translate of the demo's cam group, DEMO:798, folded into one box). */
  viewBox: string;
  /** task-499 lines: stroke, the city lines' width in model units this frame (the svg root prop; BUILD_STAGE.lines.city points at any scale). */
  city: { opacity: number; viewBox: string; stroke: number };
  model: { xml: string; opacity: number }; // task-572 C4: no flip (the cover it flew into is gone); prior + flip: Flip
  wordmark: number;
  bylaw: Move & { rollY: number; barWidth: string; ticks: Move[] };
  /** The option label: which option (0-based index), its layer move and its text move during the swap; null before option 1 and after the fold. */
  label: { index: number; turn: number; opacity: number; y: number; textOpacity: number; textY: number } | null;
  // task-572 C4 (PLAN-572-v2 2.9): the cover member is deleted with the cover (the closing replaces it); prior: cover { opacity, card, heads, cells,
  // thumbScale, w, fit, target, title }
  grow: Grow;
};

const NONE: Move = { opacity: 0, y: 0, scale: 1 };
const boxOf = (cx: number, cy: number, fy: number, s: number, dy = 0): string =>
  `${r2(cx - PHONE_VIEW.W / (2 * s))} ${r2(cy - (PHONE_VIEW.H * fy) / s - dy)} ${r2(PHONE_VIEW.W / s)} ${r2(PHONE_VIEW.H / s)}`;

/** The block's amber outline as the camera comes down (task-499 F23; BUILD_TIMING.blockGlow, 0.45 to 2.75 s, DEMO:641). */
export const blockGlowOf = (s: number): number => r2(prog(s, TM.blockGlow.in, TM.blockGlow.fade) * (1 - prog(s, TM.blockGlow.out, TM.blockGlow.fade)));
/** task-510 (change 1; Mock 10 :8683 pslot.clientHeight - END_H): the room the stage may grow to, in points: the host slot's measured height, less
 *  the stage root's measured top (the bar above it) and the end area (BUILD_STAGE.endH). Null until both are measured. */
export const roomOf = (slotH: number | null, rootY: number | null): number | null => (slotH === null || rootY === null ? null : r2(slotH - rootY - ST.listWin.gap - ST.endH));
/** The stage growing over the list window (task-499 F23, DEMO:807-813): from the hold's end, over stageGrow.dur; the window shrinks as the stage grows.
 *  task-510 (F1): the stage grows from its base box height to the room, never below the base (the mocks' Math.max floor); no room: it keeps the base. */
export function stageGrowOf(s: number, base: number, room: number | null): Grow {
  const g = eInOut(prog(s, HOLD_AT, ST.stageGrow.dur)), H = ST.listWin.height, top = Math.max(base, room ?? base);
  return { share: r2(g), listH: r2(H * (1 - g)), listOpacity: r2(1 - g), stageH: r2(lerp(base, top, g)) };
}
/** task-550 (Mock 10 :167, :303): the list rows' text keys of BUILD_STAGE_LAYOUT by the measured root width: the 13 pt twins at narrowAt or less. */
export function listSizeOf(rootW: number | null): { text: 'listText' | 'listTextNarrow'; on: 'listTextOn' | 'listTextOnNarrow' } {
  return rootW !== null && rootW <= ST.listWin.narrowAt ? { text: 'listTextNarrow', on: 'listTextOnNarrow' } : { text: 'listText', on: 'listTextOn' };
}
/** The ready line in two parts (task-499 F25): the report's name (branded) and the rest of the server's sentence; the whole sentence as the rest when
 *  it does not start with the name. */
export function readyParts(sentence: string, name: string): { name: string; rest: string } {
  return name !== '' && sentence.startsWith(name) ? { name, rest: sentence.slice(name.length) } : { name: '', rest: sentence };
}
/** The MAXBLD mark in two parts (its capital tail takes the report amber, DEMO:125). */
export function wordmarkParts(word: string): { lead: string; tail: string } {
  const m = /^(.*?)([A-Z]+)$/.exec(word);
  return m ? { lead: m[1] ?? '', tail: m[2] ?? '' } : { lead: word, tail: '' };
}

/** task-572 C4 (PLAN-572-v2 D5; RR-0771 B): the Reduce Motion stage, the house at rest: the frame at HOLD_AT (the model drawn in full; the fold starts
 *  later, at T_FOLD) at stage width w (PHONE_VIEW.W before the stage is measured), with no label and no by-law card; the stage keeps its base box. Prior:
 *  the still cover (no city, no model, the cover whole, the stage the cover plus stillPad). */
export function stillFrameOf(w: number | null, lot: LoaderLot = INTERIOR): StageFrame {
  const sw = w ?? PHONE_VIEW.W, f = frameOf(HOLD_AT, CARD_COUNTS, { w: sw, h: r2((sw * PHONE_VIEW.H) / PHONE_VIEW.W) }, null, lot);
  return { ...f, label: null, bylaw: { ...NONE, rollY: 0, barWidth: '0%', ticks: [] } };
}
/** task-572 C4: the stage's drawn time: the story's time, held at the closing mark (the house stays as it is at CLOSE_AT until the closing takes it). */
export const heldAt = (t: number): number => Math.min(t, HOLD_AT + HOLD_MS);

/** The frame at wall time t (0..STORY_MS); the drawing is read at sceneAt(t). Pure: the same t gives the same frame. \`card\` holds the by-law card's
 *  roll and settled line counts (BUILD_CARD_PAIRS); \`size\` the stage's laid-out points, for the fold's move (PHONE_VIEW before the first layout).
 *  task-510: \`size\` is the base box (the scene's aspect box, never the grown stage); \`room\` the measured room (roomOf; null: the stage keeps its base);
 *  \`coverH\` the cover's laid-out height: deleted with the cover (task-572 C4). */
export function frameOf(t: number, card: { roll: number; settled: number } = CARD_COUNTS, size: { w: number; h: number } = { w: PHONE_VIEW.W, h: PHONE_VIEW.H },
  room: number | null = null, lot: LoaderLot = INTERIOR): StageFrame {
  const s = sceneAt(t), settled = card.settled;
  const grow = stageGrowOf(s, size.h, room);
  const th = thetaAt(s), c = camAt(s, lot), LE = engineFor(lot);
  const L = TM.lift, CO = TM.cityOut, B = TM.bylaw;
  // the city sinks and fades while the model lifts (DEMO:823-826)
  const cityOp = r2(1 - eInOut(prog(s, CO.start + CO.dur - ST.city.fadeTail, ST.city.fadeTail)));
  const sink = eIn(prog(s, CO.start, CO.dur)) * ST.city.sink;
  // the model: lift, plinth, turntable, lot tint (fading as the options start, P5), the block outline; the neighbours fade and the turntable goes at the fold
  const lift = L.height * eOut(prog(s, L.start, L.dur));
  const fdq = eIn(prog(s, T_FOLD - FD.clear, FD.clear));
  const q6 = eInOut(prog(s, T_FOLD + FD.flip, FD.flipDur));
  const modelOp = r2(1 - cl((q6 - ST.model.fadeFrom) / (1 - ST.model.fadeFrom)));
  const appear = eOut(prog(s, L.start, ST.model.appear));
  const st = { dz: Math.max(0, lift - 0.6), g: 0.35 + lift, disc: appear * (1 - eInOut(prog(s, T_FOLD + FD.discOut, FD.discDur))), plinth: appear,
    lot: eOut(prog(s, TM.lotTint.in, TM.lotTint.fade)), ctx: r2(1 - cl((fdq - 0.7) / 0.3)), fill: r2(lotFillAt(s)), glow: blockGlowOf(s) };
  const ppu = (c.s * size.w) / PHONE_VIEW.W; // task-499 lines: the points one model unit is drawn at this frame (the view box is PHONE_VIEW.W / c.s wide)
  // task-563: the block outline (glowOf) under the engine's model, then every line to its screen width at this frame's ppu
  const xml = modelOp > 0.003 ? wrap(SHADOW_DEFS + atScreenWidth((st.glow > 0.001 ? glowOf(th, st.glow, ST.lines.glow, lot) : '') + LE.modelSVG(th, st, piecesAt(s), false), ppu)) : wrap('');
  // the by-law card: in, roll the fourteen, settle the four with ticks, out (DEMO:841-853)
  const bin = eOut(prog(s, B.in, B.inDur)), bout = prog(s, B.out, B.outDur);
  const rp = prog(s, B.roll, B.rollDur), re = 1 - Math.pow(1 - rp, ST.bylaw.rollPow);
  const ticks = Array.from({ length: settled }, (_, i): Move => {
    const q = eOut(prog(s, B.check + i * B.checkStep, B.checkDur));
    return { opacity: r2(q), y: 0, scale: r2(ST.bylaw.tickFrom + (1 - ST.bylaw.tickFrom) * eBack(q, ST.bylaw.tickBack)) };
  });
  const bylawOp = r2(bin * (1 - eOut(bout)));
  // the option label: the name comes in with the option's first new block (titleAt, L1); the swap out of the last and in of this one; out at the fold
  const k = optionAt(s);
  let label: StageFrame['label'] = null;
  if (k > 0) {
    const LB = ST.label, tl = s - turnStart(k), swapAt = titleAt(k);
    let show = k, op = 1, y = 0, to = 1, ty = 0;
    if (k > 1 && tl < swapAt) { show = k - 1; const q = eIn(prog(tl, swapAt - LB.swapOut, LB.swapOut)); to = 1 - q; ty = -LB.outShift * q; }
    else if (k > 1) { const q = eOut(prog(tl, swapAt, LB.swapIn)); to = q; ty = LB.inShift * (1 - q); }
    else { const q = eOut(prog(tl, swapAt, OP.labelIn)); op = q; y = LB.firstShift * (1 - q); }
    const fq = prog(s, T_FOLD, FD.labelOut);
    if (fq > 0) { op *= 1 - fq; y -= LB.foldShift * fq; }
    // a label faded to nothing is not drawn (before option 1's label enters, after the fold)
    if (r2(op) > 0) label = { index: show - 1, turn: show, opacity: r2(op), y: r2(y), textOpacity: r2(to), textY: r2(ty) };
  }
  return {
    viewBox: boxOf(c.ts[0], c.ts[1], c.fy, c.s),
    city: { opacity: cityOp, viewBox: boxOf(c.ts[0], c.ts[1], c.fy, c.s, sink), stroke: r4(ST.lines.city / ppu) },
    model: { xml, opacity: modelOp },
    wordmark: r2(ST.cover.wordmark * (1 - prog(s, T_FOLD, ST.cover.wordmarkOut)) * (1 - bylawOp)),
    bylaw: { opacity: bylawOp, y: r2((1 - bin) * ST.bylaw.enterShift + eIn(bout) * ST.bylaw.exitShift), scale: r2(ST.bylaw.scaleFrom + (1 - ST.bylaw.scaleFrom) * bin),
      rollY: r2(-card.roll * ST.bylaw.rowH * re), barWidth: pctOf(re), ticks },
    label,
    grow,
  };
}
/** The stage's width over its height (the phone view the camera frames). */
export const STAGE_ASPECT = PHONE_VIEW.W / PHONE_VIEW.H;
/** The by-law card's tick (the demo's TICK path, DEMO:147) as one svg string. */
export const TICK_XML = '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#1a7340" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
/** A share 0..1 as a width the stage can place ("42%"). */
export const pctOf = (share: number): string => `${r2(cl(share) * 100)}%`;
/** task-572 C4: the still frame at the base width, built once the frame and its helpers above are defined (stillFrameOf draws frameOf). */
export const STILL_FRAME: StageFrame = stillFrameOf(null);

// MOTION PORT BEGIN (task-563)
// task-563 C1 (MF-151; PLAN-563-v4 sections 1.1 and 4.1; RR-1248, RR-1278, RR-1281): the motion rules (MOTION) and the size table (SIZE) of the approved
// phone report mock, ported typed from the pinned motion file (mobile/src/constants/engine-port-record.json, role motion): wrap, lims, needT and allow,
// knots, govern, windows, isRest, finish, rawT, at, PA and SIZE. liftH, rowFix, restsOn, growU and ease are the engine core's (buildScene.ts), never a
// second copy; PV and every ceiling are read from ENGINE_MOTION and the size table from ENGINE_SIZES (buildAnimation.ts). The function text, its
// inline literals and its order of arithmetic are kept as written, so the outputs equal the pinned file (mobile/__tests__/fixtures/engine/motion.parity.json).
// No DOM, no React. First callers: task-564 (the loader's camera track) and task-568 (the report's moves).
/** The motion numbers a motion instance reads (ENGINE_MOTION's keys; a test may pass changed ceilings). */
export type MotionNumbers = { [K in keyof typeof ENGINE_MOTION]: number };
// eslint-disable-next-line @typescript-eslint/no-explicit-any -- the mock's dynamic track, move and pose shapes inside the port (the port's Dyn convention)
type Dyn = any;
/** One sampled frame of a camera track: time (ms), turn and tilt (degrees), log scale, place (px). */
export type MotionTrack = { t: number; th: number; tl?: number; lz: number; X: number; Y: number }[];
/** A governed track: its moves on the governed clock, the slow-down factor f, the start time, the moves made smaller, and (unlocked) the clock map. */
export type Governed = { moves: Dyn[]; f: number; t0: number; small: Dyn[]; map?: Dyn[]; end?: number };
export function makeMotion(R: MotionNumbers = ENGINE_MOTION) {
  const PV = R.PV, PA = 10 / Math.sqrt(3);   /* the easing's peak speed and peak change of speed, per unit of travel and time */
  const wrap = (d: number) => ((d % 360) + 540) % 360 - 180;
  /* each channel's ceilings (speed v, change of speed a) at a phone w px wide: turn and tilt in degrees, scale as log (lz), place (P) in px */
  function lims(w?: number) { const k = (w || 390) / 390; return { th: { v: R.turn, a: R.turnAcc }, tl: { v: R.turn, a: R.turnAcc }, lz: { v: R.scale / 100, a: R.scaleAcc / 100 }, P: { v: R.place * k, a: R.placeAcc * k } }; }
  /* rule 6: the time a travel d needs under its ceilings (s); the travel allowed in a time T (s) */
  const needT = (d: number, L: { v: number; a: number }) => Math.max(PV * Math.abs(d) / L.v, Math.sqrt(PA * Math.abs(d) / L.a));
  const allow = (T: number, L: { v: number; a: number }) => Math.min(L.v * T / PV, L.a * T * T / PA);
  /* the knots of a sampled track S = [{ t, th, tl, lz, X, Y }]: its ends, the ends of every rest, and every point where a channel swings back by
     more than its knot size (rule 4) */
  function knots(S: Dyn[], only?: string[], tolIn?: Dyn): number[] {
    const n = S.length, K = new Set([0, n - 1]); if (n < 3) return [...K].sort((a, b) => a - b);
    const tol = Object.assign({ th: R.knotTurn, tl: R.knotTurn, lz: R.knotScale / 100, X: R.knotPlace, Y: R.knotPlace }, tolIn || {});
    for (const c of only || ['th', 'tl', 'lz', 'X', 'Y']) { let hi = 0, lo = 0, dir = 0;
      for (let i = 1; i < n; i++) { const v = S[i][c];
        if (v > S[hi][c]) hi = i; if (v < S[lo][c]) lo = i;
        if (dir >= 0 && S[hi][c] - v > tol[c]) { if (dir > 0 || hi > 0) K.add(hi); dir = -1; lo = i; }
        else if (dir <= 0 && v - S[lo][c] > tol[c]) { if (dir < 0 || lo > 0) K.add(lo); dir = 1; hi = i; } } }
    /* rests: runs of frames where every channel is below its rest speed */
    const still = (i: number) => { const a = S[i - 1], b = S[i], dt = Math.max(1e-6, (b.t - a.t) / 1000); return Math.abs(b.th - a.th) / dt < R.restTurn && Math.abs(b.tl - a.tl) / dt < R.restTurn && Math.abs(b.lz - a.lz) * 100 / dt < R.restScale && Math.hypot(b.X - a.X, b.Y - a.Y) / dt < R.restPlace; };
    let r0 = -1; for (let i = 1; i < n; i++) { if (still(i)) { if (r0 < 0) r0 = i - 1; } else { if (r0 >= 0 && i - 1 - r0 >= 3) { K.add(r0); K.add(i - 1); } r0 = -1; } }
    if (r0 >= 0 && n - 1 - r0 >= 3) K.add(r0);
    const ks = [...K].sort((a, b) => a - b), out = [ks[0]];
    for (let j = 1; j < ks.length; j++) { if (S[ks[j]].t - S[out[out.length - 1]].t < R.minMove && j < ks.length - 1) continue; if (j === ks.length - 1 && S[ks[j]].t - S[out[out.length - 1]].t < R.minMove && out.length > 1) out.pop(); out.push(ks[j]); }
    return out;
  }
  /* GOVERN a sampled camera track (rules 1 to 6). opt.locked: the loaders' approved timing (a move that is too fast is made smaller, the nearest
     view, angles taken the short way); otherwise the whole move is made longer by one factor f (every piece slows with it). opt.anchor 'end': the
     first move keeps its end and starts nearer it (a loader's first frame). Returns { moves: [{ a, b, from, to }], f } on the track's own clock x f. */
  function govern(S: MotionTrack, opt?: Dyn): Governed {
    opt = opt || {}; const L: Dyn = lims(opt.w); if (opt.accShare) L.lz.a *= opt.accShare;   /* v20: a part of a track may keep a margin under the scale-change ceiling (the parts are joined after, which can add a little) */
    const T: Dyn[] = S.map((s) => ({ t: s.t, th: s.th, tl: s.tl || 0, lz: s.lz, X: s.X, Y: s.Y }));
    for (let i = 1; i < T.length; i++) T[i].th = T[i - 1].th + wrap(T[i].th - T[i - 1].th);
    const ks = knots(T, opt.knots, opt.tol), moves: Dyn[] = []; let f = 1;   /* opt.knots: the channels whose swing back starts a new move (all, unless given) */
    const pose = (s: Dyn) => ({ th: s.th, tl: s.tl, lz: s.lz, X: s.X, Y: s.Y });
    if (!opt.locked) {   /* each part made as much longer as its own ceilings need (a part that is slow enough keeps its pace); the plan's clock is mapped part by part */
      let ga = T[0].t; const map: Dyn[] = [];
      for (let j = 1; j < ks.length; j++) { const a = T[ks[j - 1]], b = T[ks[j]], len = Math.max(1e-3, (b.t - a.t) / 1000);
        const fj = Math.max(1, needT(b.th - a.th, L.th) / len, needT(b.tl - a.tl, L.tl) / len, needT(b.lz - a.lz, L.lz) / len, needT(Math.hypot(b.X - a.X, b.Y - a.Y), L.P) / len); f = Math.max(f, fj);
        const gb = ga + (b.t - a.t) * fj; moves.push({ a: ga, b: gb, from: pose(a), to: pose(b) }); map.push({ ga, gb, ra: a.t, rb: b.t }); ga = gb; }
      return { moves, f, t0: T[0].t, small: [], map, end: ga };
    }
    /* the raw moves between knots; rule 6 in the approved timing: a move may start earlier inside the rest before it and end later inside the rest after it
       (half of a rest between two moves, all of a rest at either end, keeping 40 ms of stillness), so it is longer, not faster */
    const RM: Dyn[] = []; for (let j = 1; j < ks.length; j++) RM.push({ a: T[ks[j - 1]].t, b: T[ks[j]].t, from: pose(T[ks[j - 1]]), to: pose(T[ks[j]]) });
    const W = opt.roll === false ? RM.map((m) => [m.a, m.b]) : windows(RM);
    const small: Dyn[] = []; let g = pose(T[ks[0]]);
    const lim = (from: Dyn, to: Dyn, len: number) => { const o: Dyn = {}, cut: Dyn = {};
      for (const c of ['th', 'tl', 'lz']) { let d = c === 'th' ? wrap(to[c] - from[c]) : to[c] - from[c]; const m = allow(len, L[c]); if (Math.abs(d) > m + 1e-9) { cut[c] = [d, Math.sign(d) * m]; d = Math.sign(d) * m; } o[c] = d; }
      let dx = to.X - from.X, dy = to.Y - from.Y; const dp = Math.hypot(dx, dy), mp = allow(len, L.P); if (dp > mp + 1e-9) { cut.P = [dp, mp]; dx *= mp / dp; dy *= mp / dp; } o.X = dx; o.Y = dy; return { d: o, cut }; };
    for (let j = 0; j < RM.length; j++) { const m = RM[j], a = W[j][0], b = W[j][1], len = Math.max(1e-3, (b - a) / 1000);
      if (b <= a + 1) continue;
      if (isRest(m)) { moves.push({ a, b, from: g, to: g }); continue; }
      if (j === 0 && opt.anchor === 'end') { const to = m.to, r = lim(to, m.from, len); const from = { th: to.th + r.d.th, tl: to.tl + r.d.tl, lz: to.lz + r.d.lz, X: to.X + r.d.X, Y: to.Y + r.d.Y };
        if (Object.keys(r.cut).length) small.push({ a, b, cut: r.cut, first: true }); moves.push({ a, b, from, to }); g = to; continue; }
      /* the turn never catches up where the loader itself does not turn, nor against its own way: a turn made smaller stays smaller (the nearest view) */
      const want = { ...m.to }, dRaw = wrap(m.to.th - m.from.th), lag = wrap(m.from.th - g.th); if (Math.abs(dRaw) < 0.5) want.th = g.th; else { let d = dRaw + lag; if (Math.sign(d) !== Math.sign(dRaw)) d = 0; want.th = g.th + d; }
      if (Math.abs(m.to.tl - m.from.tl) < 0.5) want.tl = g.tl;
      const r = lim(g, want, len), to = { th: g.th + r.d.th, tl: g.tl + r.d.tl, lz: g.lz + r.d.lz, X: g.X + r.d.X, Y: g.Y + r.d.Y };
      if (Object.keys(r.cut).length) small.push({ a, b, raw: [m.a, m.b], cut: r.cut });
      moves.push({ a, b, from: g, to }); g = to; }
    return { moves, f: 1, t0: T[0].t, small };
  }
  function windows(M: Dyn[]): number[][] { const n = M.length, A = M.map((m) => m.a), B = M.map((m) => m.b), KEEP = 40;
    for (let j = 0; j < n; j++) { if (isRest(M[j])) continue; const p = M[j - 1], q = M[j + 1];
      if (p && isRest(p)) { const len = p.b - p.a; A[j] = M[j].a - Math.max(0, (j - 1 === 0 ? len : len / 2) - KEEP); }
      if (q && isRest(q)) { const len = q.b - q.a; B[j] = M[j].b + Math.max(0, (j + 1 === n - 1 ? len : len / 2) - KEEP); } }
    for (let j = 0; j < n; j++) if (isRest(M[j])) { if (j > 0) A[j] = B[j - 1]; if (j < n - 1) B[j] = A[j + 1]; }
    return A.map((a, j) => [a, B[j]]); }
  function isRest(m: Dyn) { return Math.abs(m.to.th - m.from.th) < 0.05 && Math.abs(m.to.tl - m.from.tl) < 0.05 && Math.abs(m.to.lz - m.from.lz) < 0.0005 && Math.hypot(m.to.X - m.from.X, m.to.Y - m.from.Y) < 0.2; }
  /* a locked track that must still end exactly on its end state (a report move that replays a renovation's slot): one more eased move from where the governed
     track ends to that end, as long as the ceilings need (rule 6: longer, not faster). Returns the added time (ms). */
  function finish(G: Governed, end: Dyn, w?: number) { const L = lims(w), M = G.moves, last = M.length ? M[M.length - 1] : null; if (!last) return 0; const g = last.to, to = { ...end, th: g.th + wrap(end.th - g.th) };
    const T = Math.max(needT(to.th - g.th, L.th), needT(to.tl - g.tl, L.tl), needT(to.lz - g.lz, L.lz), needT(Math.hypot(to.X - g.X, to.Y - g.Y), L.P)); if (T < 0.02) return 0; const ms = Math.ceil(T * 1000 / (1000 / 60)) * (1000 / 60);
    M.push({ a: last.b, b: last.b + ms, from: g, to, finish: true }); return ms; }
  /* the plan's own time at governed time t (part by part) */
  function rawT(G: Governed, t: number) { const M = G.map; if (!M || !M.length) return t / (G.f || 1); if (t <= M[0].ga) return M[0].ra; for (const m of M) if (t <= m.gb) return m.ra + (t - m.ga) / Math.max(1e-6, m.gb - m.ga) * (m.rb - m.ra); return M[M.length - 1].rb; }
  /* the governed pose at time t (on the governed clock) */
  function at(G: Governed, t: number) { const M = G.moves; if (!M.length) return null; if (t <= M[0].a) return M[0].from; const last = M[M.length - 1]; if (t >= last.b) return last.to;
    let lo = 0, hi = M.length - 1; while (lo < hi) { const m = (lo + hi) >> 1; if (M[m].b < t) lo = m + 1; else hi = m; }
    const mv = M[lo], x = ease((t - mv.a) / Math.max(1e-6, mv.b - mv.a)), o: Dyn = {}; for (const c of ['th', 'tl', 'lz', 'X', 'Y']) o[c] = mv.from[c] + (mv.to[c] - mv.from[c]) * x; o.__x = x; o.__mv = lo; return o; }
  return { liftH, rawT, finish, R, ease, lims, needT, allow, knots, govern, at, rowFix, restsOn, growU, wrap, PV, PA };
}
/** The one motion instance on the shipped numbers. */
export const MOTION = makeMotion();
/** The size table's one function (v29-motion.js :142-147): the phone height class and its row of the table, text sizes scaled for a narrow phone. */
export function makeSize(Z: Dyn = ENGINE_SIZES) {
  const cls = (h: number) => (h >= 900 ? 'Large' : h < 770 ? 'Shorter' : 'Standard');
  // task-572 (station fix, dated 2026-12-23): the narrow factor is its own function so the closing reads it without SIZE.of returning it (engine parity
  // hashes SIZE.of's record; C3a's added k moved the size.740.360 hash). Prior: k = w < 375 ? S.narrow : 1 inside of, and of returned k.
  const kOf = (w: number) => (w < 375 ? Z.narrow : 1);
  function of(h: number, w: number) { const S = Z, row = S[cls(h)], k = kOf(w);
    return { cls: cls(h), bubble: row.bubble, open: row.open.map((x: number) => Math.round(x * k * 2) / 2), cap: Math.round(row.cap * k * 2) / 2, head: Math.round(row.head * k * 2) / 2, closeNum: Math.round(row.closeNum * k), concept: row.concept, gap: row.gap }; }
  return { cls, of, kOf };
}
export const SIZE = makeSize();
// MOTION PORT END

/* ---------- task-572 (MF-159; PLAN-572-v2 section 2.9): the loader bubble, its working word, the check list by phone height, the starter, the intro, the
   band and the closing, pure, on the tables (BUILD_TIMING word, close, intro, band; BUILD_STAGE listWin, word, intro, band, units; CLOSE_KINDS). The
   approved phone report mock v34 is the reference, never copied (fe.48): wordsOpen :7724-7745, listRowsOf :7594, rulesCountHTML :8044, introFrame
   :8137-8146, bandFrame :8158-8164, closing :8409-8424 and the scene's grow :8445-8459. Named reasons: no closing and no word schedule existed. ---------- */
/** The story's closing mark: the hold's end (HOLD_AT + HOLD_MS, 35,300 ms): the list's last tick and its beat are past, the last option has landed
 *  (HOLD_MS adds list.beat, so the last landing plus close.settleBeat is at or before it). marks().STORY_MS keeps its value for the engine's readers. */
export const CLOSE_AT = HOLD_AT + HOLD_MS;
const WD = TM.word, CL = TM.close, IN = TM.intro;

/** The Trade working words the stage reads (ReportBinding.storyWordsOf): the five opening words (the pool), the eight check-step words, the held last. */
export type Trade = { pre: readonly string[]; step: readonly string[]; last: string };
/** One change of the working word: from wall time t (ms) the word w; hold marks the last word, held until the closing. */
export type WordAt = { t: number; w: string; hold?: boolean };
/** The working word's schedule (the mock's wordsOpen on the list's own clock): before Option 1 a word every 1 to 2 s naming the running list row's step,
 *  never one already used nor the one before it (then the first unused pool word); from Option 1's start the zoning step; then per option two words, each as
 *  its check step starts (steps pick and pick + 4; the next step's word when it would repeat; held within word.min and word.max of the word before), and
 *  the last word held from Option 8's last tick. With any
 *  Trade word empty (an absent key) there is no schedule. */
export function wordsOf(words: ListWords, trade: Trade): WordAt[] {
  const steps = words.checks.length + 1; // the option's check row: the zone by-law, then the seven checks (planOf)
  if (trade.step.length !== steps || [...trade.pre, ...trade.step, trade.last].some((w) => w === '') || Object.values(ST.word.pre).some((i) => !trade.pre[i])) return [];
  const plan = planOf(words), sec1 = plan.slice(0, BUILD_LIST.length), opts = plan.filter((r) => r.sub), r1 = opts[0];
  const A0 = r1?.items[ST.word.pick[0]]?.a ?? 0, S1 = r1?.a ?? 0;
  let n0 = Math.max(1, Math.round(A0 / WD.each));
  while (A0 / n0 > WD.max) n0++;
  while (A0 / n0 < WD.min && n0 > 1) n0--;
  const out: WordAt[] = [], used = new Set<string>();
  const last = (): string | undefined => out[out.length - 1]?.w;
  for (let i = 0; i < n0; i++) {
    const t = (i * A0) / n0;
    let key = BUILD_LIST[0]?.key ?? '';
    sec1.forEach((r, j) => { if (r.a <= t + 1) key = BUILD_LIST[j]?.key ?? key; });
    let w = t >= S1 - WD.fade ? trade.step[0] ?? '' : trade.pre[ST.word.pre[key] ?? 0] ?? '';
    if (last() === w || used.has(w)) w = trade.pre.find((p) => !used.has(p) && last() !== p) ?? w;
    used.add(w);
    out.push({ t, w });
  }
  opts.forEach((r, k) => {
    const p = ST.word.pick[k % ST.word.pick.length] ?? 0;
    [p, p + 4].forEach((j) => {
      let w = trade.step[j] ?? '';
      if (last() === w) { let k2 = (j + 1) % steps; for (let n = 0; n < steps && trade.step[k2] === w; n++) k2 = (k2 + 1) % steps; w = trade.step[k2] ?? w; }
      // the mock's rule (:7708, "never under 1 s or over 2 s"): on this engine's clock an option whose first block comes late (Option 4) would put its
      // word 2.1 s after the last, so each option word is held within word.min and word.max of the word before
      const at = r.items[j]?.a ?? r.a, pt = out[out.length - 1]?.t;
      out.push({ t: pt === undefined ? at : cl(at, pt + WD.min, pt + WD.max), w });
    });
    if (k === opts.length - 1) out.push({ t: r.items[r.items.length - 1]?.tk ?? r.tk, w: trade.last, hold: true });
  });
  return out;
}
/** The working word at wall time t: the current word, the one before it (fading out, at opacity out) and q, the current word's share of the word.fade
 *  cross-fade (the stage draws cur at q and prev at out). */
export type WordView = { cur: string | null; prev: string | null; q: number; out: number };
export function wordAt(t: number, plan: readonly WordAt[]): WordView {
  let i = -1;
  plan.forEach((e, k) => { if (t >= e.t) i = k; });
  const e = plan[i];
  if (!e) return { cur: null, prev: null, q: 1, out: 0 };
  const q = r2(prog(t, e.t, WD.fade));
  return { cur: e.w, prev: plan[i - 1]?.w ?? null, q, out: r2(1 - q) };
}
/** The loader bubble's size class (SIZE.of on the phone's height and width) and its layout key (BUILD_STAGE_LAYOUT label1, label2, label3). */
export const sizeOf = (h: number, w: number): ReturnType<typeof SIZE.of> => SIZE.of(h, w);
export const bubbleClass = (bubble: number): 'label1' | 'label2' | 'label3' => (bubble <= 1 ? 'label1' : bubble === 2 ? 'label2' : 'label3');
/** The check list's rows by phone height h and text scale (the mock's listRowsOf): none below noListBelowH, 2 with big text on a shorter phone, else 3;
 *  never more rows as the height falls. listHOf: the window's height, the rows plus pad (no rows: no window, 0). */
export function listRowsOf(h: number, scale: number): number {
  const W = ST.listWin;
  if (h < W.noListBelowH) return 0;
  return scale >= W.bigText && h < W.shortAt ? 2 : 3;
}
export const listHOf = (rows: number): number => (rows <= 0 ? 0 : rows * ST.listWin.rowH + ST.listWin.pad);
/** The bubble's starter before Option 1 (the mock's bubble start and rulesCountHTML): from labelLead before the intro's end, the by-law count rolling to
 *  BUILD_LIST's regulations figure (a fixed, illustrative table figure, RR-0770, never the lot's) by a quartic ease, landing countLead before Option 1's
 *  name; null before and from Option 1's name on (the option's bubble takes its place), fading in over intro.in. */
export function starterOf(t: number): { digits: string; opacity: number } | null {
  const from = IN.end - IN.labelLead, name1 = turnStart(1) + titleAt(1);
  if (t < from || t >= name1) return null;
  const N = BUILD_LIST.find((r) => r.key === 'regulations')?.n ?? 0;
  const a = Math.min(TM.bylaw.in, from), b = name1 - IN.countLead;
  return { digits: groupDigits(Math.round(N * eOut(prog(t, a, Math.max(1, b - a))))), opacity: r2(eOut(prog(t, from, IN.in))) };
}
/** The opening's intro (the mock's introFrame, opening B): its four lines (brand line, the two lines, the tag) each fade in step ms after the last, sliding
 *  in; the whole fades and slides out from intro.out; nothing from intro.end. */
export type IntroView = { opacity: number; kids: { opacity: number; x: number }[] };
export function introOf(t: number): IntroView | null {
  if (t >= IN.end) return null;
  const qo = eInOut(prog(t, IN.out, IN.outDur)), I = ST.intro;
  return { opacity: r2(1 - qo), kids: Array.from({ length: ST.intro.lines }, (_, i) => i).map((i) => { const q = eOut(prog(t, i * IN.step, IN.in)); return { opacity: r2(q), x: r2(I.inShift * (1 - q) - I.outShift * qo) }; }) };
}
/** The band over the stage (the mock's bandFrame, opening B): three segments, the lot (to the by-law card), the by-laws (to Option 1's name) and the options
 *  (to the closing at tClose), each filled by its share; its label from labelLead before the intro's end: the running segment's word, the options' with its
 *  whole percent. Words: the band's three texts ({pct} in the third). */
export type BandView = { opacity: number; segs: number[]; label: string | null };
export function bandOf(t: number, tClose: number, words: { lot: string; laws: string; options: string }): BandView {
  const A1 = turnStart(1) + titleAt(1);
  const segs = [[0, TM.bylaw.in, words.lot], [TM.bylaw.in, A1, words.laws], [A1, tClose, words.options]] as const;
  let cur = 0;
  const q = segs.map(([a, b], i) => { if (t >= a) cur = i; return r2(cl((t - a) / Math.max(1, b - a))); });
  const s = segs[cur], pct = Math.round(cl(q[cur] ?? 0) * 100);
  return { opacity: r2(eOut(prog(t, 0, TM.band.fade))), segs: q, label: t < IN.end - IN.labelLead || !s ? null : fill(s[2], { pct }) };
}
/** The closing at tc ms from its first frame (the mock's closing and its scene 1, the full layer), in a root h points high and w wide, the layer starting
 *  H0 points high: the bubble leaves over bubbleOut, the check list over listOut, the house reframes over closeReframe made longer where the motion rules
 *  need (MOTION.needT on the layer's travel), the layer grows from H0 to the top over grow made longer the same way (the mock's govT) as the band fades;
 *  kind is the CLOSE_KINDS row; done once both moves are over. */
export type CloseView = {
  bubble: number; list: number; reframe: { x: number; T: number }; grow: { h: number; y: number; share: number; T: number };
  band: { opacity: number; segs: number[]; done: true }; kind: (typeof CLOSE_KINDS)[CloseKind]; done: boolean;
};
export function closeFrameOf(tc: number, h: number, w: number, H0: number, kind: CloseKind = 'locked'): CloseView {
  const P = MOTION.lims(w).P, ms = ST.units.msPerS, t = Math.max(0, tc);
  const reT = Math.max(CL.closeReframe, ms * MOTION.needT(H0, P)), govT = Math.max(CL.grow, ms * MOTION.needT(Math.max(0, h - H0), P));
  const g = ease(prog(t, 0, govT)), lh = lerp(H0, Math.max(H0, h), g);
  return {
    bubble: r2(1 - eOut(prog(t, 0, CL.bubbleOut))), list: r2(1 - prog(t, 0, CL.listOut)),
    reframe: { x: r2(ease(prog(t, 0, reT))), T: r2(reT) }, grow: { h: r2(lh), y: r2(Math.max(H0, h) - lh), share: r2(g), T: r2(govT) },
    band: { opacity: r2(1 - g), segs: [1, 1, 1], done: true }, kind: CLOSE_KINDS[kind], done: t >= Math.max(reT, govT),
  };
}
/** task-572 (mock v34 bz1-bz3 :1806-1815, SIZE.of): the loader bubble at a window h by w points: its layout key and its text sizes as styles, each scaled
 *  by ENGINE_SIZES.narrow under 375 points (to the half point); the intro's two lines (mock introStart :8129: open sizes, lines lh1 and lh2 times). */
export type BubbleView = {
  key: 'label1' | 'label2' | 'label3'; word: 'word1' | 'word2' | 'word3';
  name: { fontSize: number; lineHeight: number }; badge: { width: number; height: number; fontSize: number; lineHeight: number };
  num: { fontSize: number; lineHeight: number }; unit: { fontSize: number }; wordText: { fontSize: number; lineHeight: number }; wordMin: number;
  intro: { fontSize: number; lineHeight: number }[];
};
export function bubbleOf(h: number, w: number): BubbleView {
  const z = SIZE.of(h, w), k = SIZE.kOf(w), half = (x: number): number => Math.round(x * k * 2) / 2; // k: SIZE's narrow factor (SIZE.kOf; no literal added)
  const b = ST.bubble[Math.min(ST.bubble.length, Math.max(1, z.bubble)) - 1] ?? ST.bubble[0];
  const key = bubbleClass(z.bubble);
  const n = z.bubble <= 1 ? 1 : z.bubble === 2 ? 2 : 3;
  return {
    key, word: `word${n}` as BubbleView['word'],
    name: { fontSize: half(b.name[0]), lineHeight: half(b.name[1]) },
    badge: { width: half(b.badge[0]), height: half(b.badge[0]), fontSize: half(b.badge[1]), lineHeight: half(b.badge[0]) },
    num: { fontSize: half(b.num[0]), lineHeight: half(b.num[1]) }, unit: { fontSize: half(b.unit) }, wordText: { fontSize: half(b.word[0]), lineHeight: half(b.word[1]) },
    wordMin: r2(TM.word.minPx / half(b.word[0])), // the word shrinks to minPx at most (D14; mock setWord :8024)
    intro: [{ fontSize: z.open[0] ?? 0, lineHeight: Math.round((z.open[0] ?? 0) * ST.intro.lh1) }, { fontSize: z.open[1] ?? 0, lineHeight: Math.round((z.open[1] ?? 0) * ST.intro.lh2) }],
  };
}
/** task-572: the list window's height at the frame's grow share for its rows (listHOf, shrinking as the stage grows), and its clip, the rows' height. */
export const listWinHOf = (rows: number, share: number): number => r2(listHOf(rows) * (1 - share));
export const listClipHOf = (rows: number): number => rows * ST.listWin.rowH;
/** task-572: the intro's box height, share of the stage (mock introStart :8131, LG.ch x share). */
export const introHOf = (stageH: number): number => Math.round(stageH * ST.intro.share);
/** task-572: the stage's room less the band's row above it (null stays null: the stage keeps its base box). */
export const bandRoomOf = (room: number | null): number | null => (room === null ? null : Math.max(0, room - ST.band.h));
/** task-572: the band's three segments' flex widths (mock bandStart :8152), the table's row (review#2; prior [1, 1, ST.band.w]). */
export const BAND_FLEX: readonly number[] = ST.band.flex;
/** task-572 C5: the closing layer's full height in a root at rootY in a slot slotH high (the end area is not drawn while the closing shows), never below
 *  the stage's H0; before both are measured the layer keeps H0. The closing's headline and count sizes (SIZE.of head and closeNum, narrow under 375). */
export const closeHOf = (slotH: number | null, rootY: number | null, H0: number): number => (slotH === null || rootY === null ? H0 : Math.max(H0, slotH - rootY));
export const closeSizeOf = (h: number, w: number): { head: { fontSize: number }; num: { fontSize: number } } => { const z = SIZE.of(h, w); return { head: { fontSize: z.head }, num: { fontSize: z.closeNum } }; };
/** task-572 C5 (T39): the closing's clock: ms since its first drawn frame, never negative (a clock set back draws the first frame). */
export const closeTimeOf = (now: number, start: number): number => Math.max(0, now - start);
/** task-572 C6 (PLAN-572-v2 2.10; mock :3343): Skip jumps to the end: the stage's drawn time is the closing mark and the scene fades in over close.fade
 *  from the press (0 at the press, 1 after). */
export const skippedAt = (t: number, skipped: boolean): number => (skipped ? CLOSE_AT : t);
export const skipFadeOf = (ms: number): number => cl(ms / TM.close.fade, 0, 1);

/* ---------- task-565 (MF-153 C5): the report bubble's figures (PLAN-565-v3 section 2 U3, U9; section 5.5) ---------- */
/** U3: the server's area string split at its last space into the number and the unit ("248 m²" gives 248 and m²; "1,234 m²" gives 1,234 and m²), with no
 *  arithmetic. A non-string, an empty string, a string with no space and the dash (or any text whose number part is not a figure) give null: never split. */
export function areaSplitOf(text: unknown): { num: string; unit: string } | null {
  if (typeof text !== 'string') return null;
  const t = text.trim();
  const i = t.lastIndexOf(' ');
  if (i <= 0 || i === t.length - 1) return null;
  const num = t.slice(0, i).trim();
  return figureOf(num) === null ? null : { num, unit: t.slice(i + 1) };
}
/** U9: the mock's costNum (M:6325), for the roll only: "$1.78M", "$741K", "$1,234,000" as a number of dollars; anything else null (the dash, a pending text). */
export function costParse(c: string | null | undefined): number | null {
  const m = /^\$([\d.,]+)\s*([KM])?/.exec(c ?? '');
  if (m === null) return null;
  const v = Number((m[1] ?? '').replace(/,/g, ''));
  if (!Number.isFinite(v)) return null;
  return m[2] === 'M' ? v * 1e6 : m[2] === 'K' ? v * 1e3 : v;
}
/** U9: the mock's costFmt (M:6326), for the roll's middle frames only: $x.xxM from 999,500 up, else $xK (the last frame is the server's text). */
export const costFormat = (v: number): string => (v >= 999500 ? `$${(v / 1e6).toFixed(2)}M` : `$${Math.round(v / 1e3)}K`);
/** The roll's frame text at progress x of the roll window (setBubble M:6655-6674): a quartic ease-out from the previous option's figure to this one's;
 *  from nothing (no previous figure) it rolls up from 0. x at or past 1, and any target the motion cannot read, give the server's text itself. The size
 *  frame is whole and grouped by thousands (groupDigits); the cost frame is costFormat. */
export function rollFrame(kind: 'size' | 'cost', from: string | null, to: string, x: number): string {
  if (x >= 1) return to;
  const read = kind === 'size' ? figureOf : costParse;
  const tg = read(to);
  if (tg === null) return to;
  const fr = from === null ? null : read(from);
  const e = eOut(cl(x));
  const v = fr === null ? tg * e : fr + (tg - fr) * e;
  return kind === 'size' ? groupDigits(Math.round(v)) : costFormat(v);
}
