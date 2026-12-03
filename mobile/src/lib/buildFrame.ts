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
import { BUILD_BPR_MARK, BUILD_OPTION_KEYS, BUILD_STAGE, BUILD_TIMING } from '@/constants/buildAnimation';
import { camAt, cityLayer, landAt, marks, modelSVG, optionAt, PHONE_VIEW, piecesAt, rollerAt, thetaAt, thumbSVG, turnStart } from '@/lib/buildScene';

const { T_FOLD, STORY_MS } = marks();
const TM = BUILD_TIMING, OP = TM.options, FD = TM.fold, ST = BUILD_STAGE;
const NOPT = BUILD_OPTION_KEYS.length;

const cl = (x: number, a = 0, b = 1): number => (x < a ? a : x > b ? b : x);
const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
const prog = (t: number, a: number, d: number): number => cl((t - a) / d);
const eOut = (x: number): number => 1 - Math.pow(1 - x, 4);
const eIn = (x: number): number => x * x * x;
const eInOut = (x: number): number => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const eBack = (x: number, s: number): number => { const c = s + 1; return 1 + c * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2); };
const r2 = (n: number): number => Math.round(n * 100) / 100 + 0; // + 0 turns -0 into 0

/** The story's end: the hook's own mark (read from the table, never typed). */
export const STORY_END_MS = STORY_MS;
/** Story time from the pick mark, clamped to 0..STORY_MS (F17): a clock set back never gives a negative time, a long background ends on the cover. */
export const elapsedAt = (now: number, mark: number): number => cl(now - mark, 0, STORY_MS);
/** True once the story has reached its end: the frame loop asks for no further frame. */
export const storyOver = (t: number): boolean => t >= STORY_MS;

/* ---------- the counter ---------- */
/** One option's row from the page once it is in: the summary item's value and unit texts, or pending (no number for this option). */
export type StoryRow = { value: string | null; unit: string | null; pending: boolean };
/** The counter under an option: digits rolling (never a resting number of its own), the server's text at rest, or "Not yet evaluated". */
export type CounterView = { kind: 'rolling'; digits: string } | { kind: 'rest'; text: string; unit: string | null } | { kind: 'notEvaluated' };

/** The server's figure text as a number for the motion only (RR-0704 item 2): "2,670" or "870"; anything else ("Not yet available", "", "2 670", ",")
 *  gives no target, so the counter hands off and never rests (F8, F17). */
export function figureOf(text: string | null | undefined): number | null {
  if (typeof text !== 'string' || !/^(\d{1,3}(,\d{3})+|\d+)$/.test(text)) return null;
  return Number(text.replace(/,/g, ''));
}
/** Whole digits grouped by thousands, the way the report writes a figure (no locale API on the phone's engine). */
export const groupDigits = (n: number): string => String(Math.max(0, Math.floor(n))).replace(/\B(?=(\d{3})+(?!\d))/g, ',');

/**
 * The counter of option `turn` (1-based) at story time t. `row` is that option's page row (null while the page is out); `arrivedAt` is the story
 * time the page arrived (null while it is out). The number lands only when it arrived by the turn's landing (RR-0669); at the landing it rests on
 * the server's text verbatim; a pending option reads Not yet evaluated at its landing (RR-0669 A); otherwise it rolls on and hands off (RR-0580).
 */
export function counterAt(t: number, turn: number, row: StoryRow | null, arrivedAt: number | null): CounterView {
  const free = (): CounterView => ({ kind: 'rolling', digits: groupDigits(rollerAt(t, turn, null)) });
  if (row === null || arrivedAt === null || t < arrivedAt) return free();
  const landing = turnStart(turn) + landAt(turn);
  if (arrivedAt > landing) return free();
  if (row.pending) return t >= landing ? { kind: 'notEvaluated' } : free();
  const target = figureOf(row.value);
  if (target === null) return free();
  if (t >= landing) return { kind: 'rest', text: row.value ?? '', unit: row.unit };
  return { kind: 'rolling', digits: groupDigits(rollerAt(t, turn, target)) };
}

/** A cover cell (F14): Finding the max build while the page is out, the server's value and unit, or Not yet evaluated for a pending option. */
export type CoverCell = { kind: 'finding' } | { kind: 'value'; text: string; unit: string | null } | { kind: 'notEvaluated' };
export function coverCellsOf(rows: readonly StoryRow[] | null): CoverCell[] {
  return BUILD_OPTION_KEYS.map((_, i): CoverCell => {
    const r = rows?.[i];
    if (!rows || !r) return { kind: 'finding' };
    if (r.pending || figureOf(r.value) === null) return { kind: 'notEvaluated' };
    return { kind: 'value', text: r.value ?? '', unit: r.unit };
  });
}

/* ---------- the svg strings (F6): each engine string gets an svg root, because the parser keeps only the last top-level element ---------- */
const wrap = (body: string): string => `<svg viewBox="0 0 ${PHONE_VIEW.W} ${PHONE_VIEW.H}">${body}</svg>`;
let cityXml: string | null = null;
/** The city in its own svg root, built once (the string never changes, so SvgXml parses it once; the camera moves through the view box prop). */
export const cityXmlOf = (): string => (cityXml ??= wrap(cityLayer()));
/** Option n's cover picture (thumbSVG already has its root). */
export const thumbXmlOf = (n: number): string => thumbSVG(n);
let thumbs: string[] | null = null;
/** The eight cover pictures in option order (index 0 is option 1), built once. */
export const thumbXmls = (): readonly string[] => (thumbs ??= BUILD_OPTION_KEYS.map((_, i) => thumbSVG(i + 1)));
const markAttr = (p: { d: string; fill: string; fillOpacity?: number; stroke?: string; strokeOpacity?: number; strokeWidth?: number }): string =>
  `d="${p.d}" fill="${p.fill}"` + (p.fillOpacity !== undefined ? ` fill-opacity="${p.fillOpacity}"` : '') + (p.stroke ? ` stroke="${p.stroke}"` : '')
  + (p.strokeOpacity !== undefined ? ` stroke-opacity="${p.strokeOpacity}"` : '') + (p.strokeWidth !== undefined ? ` stroke-width="${p.strokeWidth}"` : '');
let markXml: string | null = null;
/** The report mark of the cover (BUILD_BPR_MARK, DEMO:286) as one svg string, built once. */
export function markXmlOf(): string {
  if (markXml !== null) return markXml;
  const m = BUILD_BPR_MARK, r = m.rect;
  return markXml = `<svg viewBox="${m.viewBox}"><rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" rx="${r.rx}" fill="${r.fill}" stroke="${r.stroke}" stroke-width="${r.strokeWidth}"/>`
    + `${m.paths.map((p) => `<path ${markAttr(p)}/>`).join('')}</svg>`;
}

/* ---------- the frame ---------- */
type Move = { opacity: number; y: number; scale: number };
/** Everything the stage draws at story time t, as numbers and strings (BuildAnimation.tsx only places them). */
export type StageFrame = {
  t: number;
  /** The camera as a view box (translate, scale, translate of the demo's cam group, DEMO:798, folded into one box). */
  viewBox: string;
  city: { opacity: number; viewBox: string };
  model: { xml: string; opacity: number };
  wordmark: number;
  bylaw: Move & { rollY: number; bar: number; barWidth: string; ticks: Move[] };
  /** The option label: which option (0-based index into story.options), its layer move and its text move during the swap; null before option 1. */
  label: { index: number; turn: number; opacity: number; y: number; textOpacity: number; textY: number } | null;
  cover: { opacity: number; card: Move; heads: Move; cells: Array<Move & { caption: number }> };
};

const NONE: Move = { opacity: 0, y: 0, scale: 1 };
const boxOf = (cx: number, cy: number, fy: number, s: number, dy = 0): string =>
  `${r2(cx - PHONE_VIEW.W / (2 * s))} ${r2(cy - (PHONE_VIEW.H * fy) / s - dy)} ${r2(PHONE_VIEW.W / s)} ${r2(PHONE_VIEW.H / s)}`;

function coverOf(t: number, calm: boolean): StageFrame['cover'] {
  const C = ST.cover;
  if (!calm && t < T_FOLD) return { opacity: 0, card: NONE, heads: NONE, cells: BUILD_OPTION_KEYS.map(() => ({ ...NONE, caption: 0 })) };
  const bp = calm ? 1 : eOut(prog(t, T_FOLD + FD.card, FD.cardDur));
  const hp = calm ? 1 : eOut(prog(t, T_FOLD + FD.head, FD.headDur));
  const headQ = calm ? 1 : cl((prog(t, T_FOLD + FD.head, FD.headDur) - C.captionFrom) / (1 - C.captionFrom));
  const cells = BUILD_OPTION_KEYS.map((_, i) => {
    const q = calm ? 1 : eOut(prog(t, T_FOLD + FD.deal + i * FD.dealStep, FD.dealDur));
    return { opacity: cl(q * 3), y: r2(C.dealShift * (1 - q)), scale: r2(lerp(C.dealScaleFrom, 1, q)), caption: r2(headQ * cl((q - 0.7) / 0.3)) };
  });
  return {
    opacity: 1,
    card: { opacity: r2(calm ? 1 : eInOut(prog(t, T_FOLD + FD.card, FD.cardDur))), y: r2((1 - bp) * C.cardShift), scale: r2(C.cardScaleFrom + (1 - C.cardScaleFrom) * bp) },
    heads: { opacity: r2(hp), y: r2((1 - hp) * C.headShift), scale: 1 },
    cells,
  };
}

/** The still cover (RR-0668 Q7, the demo's calm(), DEMO:977): no city, no model, no label, no card; the cover whole. */
export const STILL_FRAME: StageFrame = (() => {
  const c = camAt(STORY_MS);
  const vb = boxOf(c.ts[0], c.ts[1], c.fy, c.s);
  return { t: STORY_MS, viewBox: vb, city: { opacity: 0, viewBox: vb }, model: { xml: wrap(''), opacity: 0 }, wordmark: 0,
    bylaw: { ...NONE, rollY: 0, bar: 0, barWidth: '0%', ticks: [] }, label: null, cover: coverOf(STORY_MS, true) };
})();

/** The frame at story time t (0..STORY_MS). Pure: the same t gives the same frame. `card` holds the by-law card's roll and settled row counts
 *  (story.bylaws, the server's data; the card scrolls past the roll rows and ticks the settled ones). */
export function frameOf(t: number, card: { roll: number; settled: number }): StageFrame {
  const settled = card.settled;
  const th = thetaAt(t), c = camAt(t);
  const L = TM.lift, CO = TM.cityOut, B = TM.bylaw;
  // the city sinks and fades while the model lifts (DEMO:823-826)
  const cityOp = r2(1 - eInOut(prog(t, CO.start + CO.dur - ST.city.fadeTail, ST.city.fadeTail)));
  const sink = eIn(prog(t, CO.start, CO.dur)) * ST.city.sink;
  // the model: lift, plinth, turntable, lot tint; the neighbours fade and the turntable goes at the fold (DEMO:828-835)
  const lift = L.height * eOut(prog(t, L.start, L.dur));
  const fdq = eIn(prog(t, T_FOLD - FD.clear, FD.clear));
  const q6 = eInOut(prog(t, T_FOLD + FD.flip, FD.flipDur));
  const modelOp = r2(1 - cl((q6 - ST.model.fadeFrom) / (1 - ST.model.fadeFrom)));
  const appear = eOut(prog(t, L.start, ST.model.appear));
  const st = { dz: Math.max(0, lift - 0.6), g: 0.35 + lift, disc: appear * (1 - eInOut(prog(t, T_FOLD + FD.discOut, FD.discDur))), plinth: appear,
    lot: eOut(prog(t, TM.lotTint.in, TM.lotTint.fade)), ctx: r2(1 - cl((fdq - 0.7) / 0.3)) };
  const xml = modelOp > 0.003 ? wrap(modelSVG(th, st, piecesAt(t))) : wrap('');
  // the by-law card: in, roll the fourteen, settle the four with ticks, out (DEMO:841-853)
  const bin = eOut(prog(t, B.in, B.inDur)), bout = prog(t, B.out, B.outDur);
  const rp = prog(t, B.roll, B.rollDur), re = 1 - Math.pow(1 - rp, ST.bylaw.rollPow);
  const ticks = Array.from({ length: settled }, (_, i): Move => {
    const q = eOut(prog(t, B.check + i * B.checkStep, B.checkDur));
    return { opacity: r2(q), y: 0, scale: r2(ST.bylaw.tickFrom + (1 - ST.bylaw.tickFrom) * eBack(q, ST.bylaw.tickBack)) };
  });
  const bylawOp = r2(bin * (1 - eOut(bout)));
  // the option label: the option up, the swap out of the last and in of this one, out at the fold (DEMO:856-871)
  const k = optionAt(t);
  let label: StageFrame['label'] = null;
  if (k > 0) {
    const LB = ST.label, tl = t - turnStart(k);
    let show = k, op = 1, y = 0, to = 1, ty = 0;
    if (k > 1 && tl < LB.swapAt) { show = k - 1; const q = eIn(prog(tl, LB.swapAt - LB.swapOut, LB.swapOut)); to = 1 - q; ty = -LB.outShift * q; }
    else if (k > 1) { const q = eOut(prog(tl, LB.swapAt, LB.swapIn)); to = q; ty = LB.inShift * (1 - q); }
    else { const q = eOut(prog(tl, LB.swapAt, OP.labelIn)); op = q; y = LB.firstShift * (1 - q); }
    const fq = prog(t, T_FOLD, FD.labelOut);
    if (fq > 0) { op *= 1 - fq; y -= LB.foldShift * fq; }
    // a label faded to nothing is not drawn (before option 1's label enters, after the fold)
    if (r2(op) > 0) label = { index: show - 1, turn: show, opacity: r2(op), y: r2(y), textOpacity: r2(to), textY: r2(ty) };
  }
  return {
    t,
    viewBox: boxOf(c.ts[0], c.ts[1], c.fy, c.s),
    city: { opacity: cityOp, viewBox: boxOf(c.ts[0], c.ts[1], c.fy, c.s, sink) },
    model: { xml, opacity: modelOp },
    wordmark: r2(ST.cover.wordmark * (1 - prog(t, T_FOLD, ST.cover.wordmarkOut)) * (1 - bylawOp)),
    bylaw: { opacity: bylawOp, y: r2((1 - bin) * ST.bylaw.enterShift + eIn(bout) * ST.bylaw.exitShift), scale: r2(ST.bylaw.scaleFrom + (1 - ST.bylaw.scaleFrom) * bin),
      rollY: r2(-card.roll * ST.bylaw.rowH * re), bar: r2(re), barWidth: pctOf(re), ticks },
    label,
    cover: coverOf(t, false),
  };
}
/** The option count of the story (the cover has one cell per option). */
export const STORY_OPTIONS = NOPT;
/** The stage's width over its height (the phone view the camera frames). */
export const STAGE_ASPECT = PHONE_VIEW.W / PHONE_VIEW.H;
/** The cover picture's width over its height (thumbSVG's shared frame, sampleScene.ts ISO_VB). */
export const THUMB_ASPECT = 74.36 / 45.36;
/** The by-law card's tick (the demo's TICK path, DEMO:147) as one svg string. */
export const TICK_XML = '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#1a7340" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
/** A share 0..1 as a width the stage can place ("42%"). */
export const pctOf = (share: number): string => `${r2(cl(share) * 100)}%`;
