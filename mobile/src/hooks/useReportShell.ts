// SPEC LINK: docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-76 (the shell sizing, task-565), FE-05 (the host and the bindings hold no maths:
//            every size is computed in reportSizing.ts and reaches them through data.derived.shell), FE-45 (device state is host state);
//            docs/specs/03-mobile/99_mobile_state_architecture.md (ephemeral UI state stays local; never persisted);
//            docs/specs/03-mobile/90_mobile_engineering_protocol.md (Reduce Motion: motion only once the read is settled and off), plan PLAN-565-v3 sections 3, 4, 5.4.
//
// task-565 (MF-153, ADOPT.SHELL C2): the report host's frame state. It keeps the host slot from onLayout (null before the first layout: reportSizing then
// uses the window slot, T-F4), reads the window and the text size (useWindowDimensions) and the Reduce Motion read (useReduceMotionRead), and re-derives the
// whole frame on any change with no remount (acceptance #22). The Reduce Motion read (useReduceMotionRead, useParcelLookup.ts) is taken by the route and
// passed in (motion), so the host module does not load the lookup module; with none (a host drawn alone) every duration is 0. The shown option (K2) is the first option section the page draws in summary order (the page
// sends no accepted list); its category keys the card height. On a category change the card height eases by LayoutAnimation over cardEaseMs, called only
// when the Reduce Motion read is settled and off (the mock's setCard, M:6559-6566).
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { LayoutAnimation, useWindowDimensions, type LayoutChangeEvent } from 'react-native';
import { cardGradientXml, edgeMaskXml, loopCentre, loopMaskXml, loopNearest, loopReady, loopSettle, loopShare, railFadesOf, railTargetOf, RAIL_H, reportSizing, shellStylesOf, SIZING, type CardCategory, type LoopGeo, type RailGeo, type ReportSizing, type Size } from '@/lib/reportSizing';
import { ease } from '@/lib/buildScene';
import type { PageView, PagePart } from '@/components/surfaces/ReportBinding';
import { areaSplitOf, rollFrame } from '@/lib/buildFrame';
import { REPORT_TITLE_DROP } from '@/constants/reportPage';
import type { Units } from '@/store/unitsStore';

/** The section categories the server sends, as the card height keys (nb new build, rent rental build, ren renovation; anything else is a new build). */
const CATEGORY: Readonly<Record<string, CardCategory>> = { nb: 'new', rent: 'rent', ren: 'ren' };

/** K2: the first option section the page draws, in summary order (the summary's option parts); with no summary, the first option section; none: null. */
export function shownOptionOf(view: PageView | null): string | null {
  if (view === null) return null;
  const drawn = new Set(view.sections.filter((s) => s.kind === 'option').map((s) => s.id));
  const summary = view.sections.find((s) => s.kind === 'summary');
  const order = summary ? summary.parts.map((p) => p.option).filter((o): o is string => o !== undefined) : [];
  return order.find((o) => drawn.has(o)) ?? view.sections.find((s) => s.kind === 'option')?.id ?? null;
}

/** task-578 (MF-165 P3; RR-1350; the mock's chipOpen M:6260, railModel M:6766-6783, REN_GROUPS M:6763-6765): the slice's rail list (report-page.json rail,
 *  checked by RS-17), typed for the reads of this module. A target names an option section, its roof form where the section has two, the option on a lane
 *  lot (lane_option) and, for a locked chip, the content key of the sentence a tap shows (lock). */
export type RailTarget = { option: string; roof?: string; lane_option?: string; lock?: string };
export type RailToggleRow = { category: string; kind: 'toggle'; chips: { key: string; text: string; lane_text?: string }[]; states: { at: RailTarget; on: string[]; to: Record<string, RailTarget> }[] };
export type RailOneRow = { category: string; kind: 'one'; groups: { text: string; chips: { option: string; text: string }[] }[] };
export type RailList = { open: { category: string; to: RailTarget; question?: string }[]; rows: (RailToggleRow | RailOneRow)[] };

/** task-578 P3 (chipOpen M:6260, as card #9 is amended): the section a category press shows: the category's press target when the page draws it, else its
 *  question section when the page draws that (Renovate Existing before the house details are entered), else null (the press is inert). */
export function openTargetOf(view: PageView | null, rail: RailList, category: string): string | null {
  const o = rail.open.find((x) => x.category === category);
  if (view === null || o === undefined) return null;
  if (view.sections.some((s) => s.kind === 'option' && s.id === o.to.option)) return o.to.option;
  return o.question !== undefined && view.sections.some((s) => s.id === o.question) ? o.question : null;
}

/** task-578 P3 (Design ruling L1): the shown option as the id plus the roof form the page stores for it (scenes, one form per option); null roof where none
 *  is stored. */
export function shownPairOf(view: PageView | null, id: string | null): { id: string; roof: string | null } | null {
  if (view === null || id === null) return null;
  return { id, roof: view.scenes?.[id]?.roof ?? null };
}

/** task-578 P3 (syncChips M:6861: the pressed chip is the category of the shown option, not the last tap): the shown section's category, the question's
 *  own category (the press whose question it is) for the house details section; null with none shown. */
export function categoryOfShown(view: PageView | null, rail: RailList, shown: string | null): string | null {
  const s = view?.sections.find((x) => x.id === shown);
  if (s === undefined) return null;
  if (s.kind === 'house_details') return rail.open.find((o) => o.question === s.id)?.category ?? null;
  return s.category ?? null;
}

/** The card height key of the shown section: its category, or the question screen (q) for the house details section. */
export function cardCategoryOf(view: PageView | null, shown: string | null): CardCategory {
  const s = view?.sections.find((x) => x.id === shown);
  if (s?.kind === 'house_details') return 'q';
  return CATEGORY[s?.category ?? ''] ?? 'new';
}

/** task-565 C3 (RR-1365 D1; the mock's bar address M:6494): the address without the city part: the text before the first comma (the whole text with none). */
export function shortAddressOf(address: string | null): string | null {
  if (address === null) return null;
  const cut = address.indexOf(',');
  return cut < 0 ? address : address.slice(0, cut).trim();
}

/** task-565 C5 (plan 5.5; the mock's titleOf with rt=d, M:6284, M:6289): the title without its roof word, where the title ends with the separator and one
 *  word of the closed pair (REPORT_TITLE_DROP); any other title as sent. */
export function bubbleTitleOf(title: string): string {
  for (const w of REPORT_TITLE_DROP.words) {
    const tail = REPORT_TITLE_DROP.sep + w;
    if (title.endsWith(tail) && title.length > tail.length) return title.slice(0, title.length - tail.length);
  }
  return title;
}

/** task-565 C5 (plan 2 U1, U2; 5.5): the bubble of the shown section. option: the section id; none: the question screen (Existing house, no figures);
 *  title: the title part without its roof word; size: the number to draw (imperial the size.value text, metric the number of size.m2 split by areaSplitOf),
 *  null for the dash; cost: the cost.value text, null for the dash. A part that is missing, pending, or the page's null mark is the dash. */
export type BubbleView = { option: string; none: boolean; title: string; size: string | null; cost: string | null };
export function bubbleOf(view: PageView | null, shown: string | null, units: Units, nullMark: string | undefined): BubbleView | null {
  const s = view?.sections.find((x) => x.id === shown);
  if (s === undefined) return null;
  if (s.kind === 'house_details') return { option: s.id, none: true, title: '', size: null, cost: null };
  if (s.kind !== 'option') return null;
  const part = (role: string): PagePart | undefined => s.parts.find((p) => p.role === role);
  const shownText = (p: PagePart | undefined): string | null => (p === undefined || p.kind === 'pending' || typeof p.text !== 'string' || p.text === '' || p.text === nullMark ? null : p.text);
  const sizeText = shownText(part(units === 'metric' ? 'size.m2' : 'size.value'));
  const size = units === 'metric' ? areaSplitOf(sizeText)?.num ?? null : sizeText;
  return { option: s.id, none: false, title: bubbleTitleOf(part('title')?.text ?? ''), size, cost: shownText(part('cost.value')) };
}

export type ReportShell = {
  sizing: ReportSizing;
  /** The style objects (shellStylesOf) and the card gradient, handed to the bindings as data.derived.shell and to the host's own boxes. */
  styles: Record<string, Record<string, unknown>>;
  data: Record<string, unknown>;
  onLayout: (e: LayoutChangeEvent) => void;
  shownOption: string | null;
  category: CardCategory;
  /** task-565 C3: the toast fade before it is removed (an opacity ease over toastFadeMs; nothing with motion off). */
  fade: () => void;
  /** task-565 C5: the bubble of the shown section (null: none drawn) and the texts it draws now (the roll's frames while it rolls). */
  bubble: BubbleView | null;
  bubbleText: { title: string; size: string | null; cost: string | null } | null;
};

// task-578 P3 (Design ruling L1): chosen is the host's shown option (written only by its chooseOption); it counts while the page draws that section (an
// option or the house details question), else the start value (shownOptionOf) is shown.
export function useReportShell(view: PageView | null, tracked: boolean | null = null, motion: { on: boolean; settled: boolean } | null = null, units: Units = 'imperial', nullMark?: string, chosen: string | null = null): ReportShell {
  const win = useWindowDimensions();
  const [slot, setSlot] = useState<Size | null>(null);
  const onLayout = useCallback((e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    setSlot((s) => (s !== null && s.w === width && s.h === height ? s : { w: width, h: height }));
  }, []);
  const shownOption = useMemo(() => (chosen !== null && view !== null && view.sections.some((s) => s.id === chosen && (s.kind === 'option' || s.kind === 'house_details')) ? chosen : shownOptionOf(view)), [view, chosen]);
  const category = cardCategoryOf(view, shownOption);
  const reduceMotion = motion !== null && motion.settled ? motion.on : null;
  const sizing = useMemo(() => reportSizing({ slot, window: { w: win.width, h: win.height }, fontScale: win.fontScale, reduceMotion }), [slot, win.width, win.height, win.fontScale, reduceMotion]);
  const styles = useMemo(() => shellStylesOf(sizing, category), [sizing, category]);
  // task-565 C5 (plan 5.5; setBubble M:6655-6674): the bubble, and its roll: on a change of the shown option (from one with a bubble), with motion on, the two
  // figures roll from the previous option's to this one's over the roll window by requestAnimationFrame (rollFrame); the frame id is kept and cancelled on
  // unmount and before a new roll; the last frame is the server's text. Under Reduce Motion (a 0 window) the new figures show at once.
  const bubble = useMemo(() => bubbleOf(view, shownOption, units, nullMark), [view, shownOption, units, nullMark]);
  const [rolled, setRolled] = useState<{ option: string; size: string | null; cost: string | null } | null>(null);
  const shownBubble = useRef<BubbleView | null>(bubble);
  const rafId = useRef<number | null>(null);
  const [rollFrom, rollTo] = sizing.motion.roll;
  useEffect(() => {
    const prev = shownBubble.current;
    shownBubble.current = bubble;
    if (rafId.current !== null) { cancelAnimationFrame(rafId.current); rafId.current = null; }
    if (bubble === null || bubble.none || prev === null || prev.none || prev.option === bubble.option || rollTo <= 0) { setRolled(null); return; }
    let start: number | null = null;
    const step = (now: number): void => {
      if (start === null) start = now;
      const x = (now - start - rollFrom) / Math.max(1, rollTo - rollFrom);
      if (x >= 1) { rafId.current = null; setRolled(null); return; }
      setRolled({ option: bubble.option, size: bubble.size === null ? null : rollFrame('size', prev.size, bubble.size, x), cost: bubble.cost === null ? null : rollFrame('cost', prev.cost, bubble.cost, x) });
      rafId.current = requestAnimationFrame(step);
    };
    rafId.current = requestAnimationFrame(step);
  }, [bubble, rollFrom, rollTo]);
  useEffect(() => () => { if (rafId.current !== null) cancelAnimationFrame(rafId.current); }, []);
  // The bubble's pop (sw, M:1321-1322) on an option change: the box is re-keyed by the option and its creation scales over popMs; none with motion off.
  const poppedFor = useRef<string | null>(bubble?.option ?? null);
  if (poppedFor.current !== (bubble?.option ?? null)) {
    const had = poppedFor.current !== null;
    poppedFor.current = bubble?.option ?? null;
    if (had && bubble !== null && sizing.motion.popMs > 0) LayoutAnimation.configureNext({ duration: sizing.motion.popMs, create: { type: LayoutAnimation.Types.easeOut, property: LayoutAnimation.Properties.scaleXY } });
  }
  const live = rolled !== null && bubble !== null && rolled.option === bubble.option ? rolled : null;
  const bubbleText = bubble === null ? null : { title: bubble.title, size: live?.size ?? bubble.size, cost: live?.cost ?? bubble.cost };
  const data = useMemo(() => ({ ...styles, gradient: cardGradientXml(sizing.card.w, sizing.card.hBy[category]) }), [styles, sizing, category]);
  // The card ease: configured before the commit that moves the height, only on a category change and only with motion on (cardEaseMs is 0 otherwise).
  const shownCategory = useRef(category);
  if (shownCategory.current !== category) {
    shownCategory.current = category;
    if (sizing.motion.cardEaseMs > 0) LayoutAnimation.configureNext({ duration: sizing.motion.cardEaseMs, update: { type: LayoutAnimation.Types.easeInEaseOut } });
  }
  // task-565 C3 (plan 5.2; v11pop M:1364-1369): the lot heart pops when it turns on: the icon is re-keyed by its state and its creation scales over popMs.
  const shownTracked = useRef(tracked);
  if (shownTracked.current !== tracked) {
    const turnedOn = tracked === true && shownTracked.current === false;
    shownTracked.current = tracked;
    if (turnedOn && sizing.motion.popMs > 0) LayoutAnimation.configureNext({ duration: sizing.motion.popMs, create: { type: LayoutAnimation.Types.spring, property: LayoutAnimation.Properties.scaleXY, springDamping: 0.5 } });
  }
  const fadeMs = sizing.motion.toastFadeMs;
  const fade = useCallback(() => { if (fadeMs > 0) LayoutAnimation.configureNext({ duration: fadeMs, delete: { type: LayoutAnimation.Types.easeOut, property: LayoutAnimation.Properties.opacity } }); }, [fadeMs]);
  return { sizing, styles, data, onLayout, shownOption, category, fade, bubble, bubbleText };
}

// task-578 P4 (MF-165; syncChips M:6857-6880; Design ruling E8): the category chip loop, driven from the host. The ScrollView ref reaches the tree as derived
// data (loop.ref); its onScroll and onLayout reach here as plain numbers (scroll, layout). On a change of the shown category the row slides to the nearest
// instance of its chip (the shorter way) over loopMs by requestAnimationFrame and the ease of buildScene (the mock's smooth), then steps to the middle copy,
// which looks the same; the first placing, a move under 1 px and Reduce Motion (loopMs 0) are at once. A hand scroll that rests for settleMs steps back into
// the middle copy. The frame and the timer are cleared on a new slide and on unmount.
/** The one method of the loop's ScrollView the hook calls. */
type LoopView = { scrollTo: (to: { x: number; animated: boolean }) => void };
// resync (task-578 output review round 1 review#1, Outcome-Grounder-R1; the mock click M:7029 runs syncChips M:6861 when the press opens the option already
// shown): slides the shown category's chip back to the centre, as sync does (at once under Reduce Motion or within the snap distance)
export type ChipLoop = { ref: { current: LoopView | null }; mask: string | null; scroll: (x: number) => void; layout: (item: string, x: number, w: number) => void; resync: () => void };
export function useChipLoop(cat: string | null, loopMs: number, color: string): ChipLoop {
  const ref = useRef<LoopView | null>(null);
  const geo = useRef<LoopGeo>({ view: 0, content: 0, chips: {} });
  const at = useRef(0);
  const frame = useRef<number | null>(null);
  const idle = useRef<ReturnType<typeof setTimeout> | null>(null);
  const placed = useRef<string | null>(null);
  const [viewW, setViewW] = useState(0);
  const to = (x: number): void => { at.current = x; ref.current?.scrollTo({ x, animated: false }); };
  const stop = (): void => { if (frame.current !== null) { cancelAnimationFrame(frame.current); frame.current = null; } };
  const sync = (c: string, instant: boolean): void => {
    const g = geo.current;
    if (!loopReady(g, c)) return;
    const now = at.current, target = loopNearest(g, c, now), mid = loopCentre(g, `m:${c}`);
    stop();
    placed.current = c;
    if (instant || loopMs <= 0 || Math.abs(target - now) < SIZING.loop.snap) { to(mid); return; }
    let t0: number | null = null;
    const step = (t: number): void => {
      if (t0 === null) t0 = t;
      const k = loopShare(t - t0, loopMs);
      if (k >= 1) { frame.current = null; to(mid); return; }
      to(now + (target - now) * ease(k));
      frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  };
  useEffect(() => { if (cat !== null && placed.current !== cat) sync(cat, placed.current === null); });
  useEffect(() => () => { stop(); if (idle.current !== null) clearTimeout(idle.current); }, []);
  const layout = (item: string, x: number, w: number): void => {
    const g = geo.current;
    // a new mount or size of the loop: the row is placed again at once (at 0 until then)
    const was = item === 'row' ? g.content : g.chips[item]?.w;
    if (item === 'view') { g.view = w; at.current = 0; placed.current = null; setViewW(w); } else if (item === 'row') g.content = w; else g.chips[item] = { x, w };
    // task-578 P8: a chip or row that changes size after placing (the text grew) places the row again at once; not during a slide
    if (item !== 'view' && was !== undefined && was !== w && frame.current === null) placed.current = null;
    if (cat !== null && placed.current !== cat) sync(cat, true);
  };
  const scroll = (x: number): void => {
    at.current = x;
    if (frame.current !== null || cat === null) return;
    if (idle.current !== null) clearTimeout(idle.current);
    idle.current = setTimeout(() => {
      idle.current = null;
      if (frame.current !== null) return;
      const w = loopSettle(geo.current, cat, at.current);
      if (Math.abs(w - at.current) > SIZING.loop.wrap) to(w);
    }, SIZING.loop.settleMs);
  };
  const resync = (): void => { if (cat !== null) sync(cat, false); };
  return { ref, mask: viewW > 0 ? loopMaskXml(viewW, SIZING.chips.h, color) : null, scroll, layout, resync };
}

// task-578 P5 (MF-165; railModel M:6766-6783, chipHTML M:6784-6789; RR-1356 item 1, RR-1382, RR-1388 item 3; Design rulings E3, E4, H1): the toggle rail
// of the shown option from the slice's rail list. Each chip: on (from the state of the shown option and its stored roof form), and one of
// live (pressable: its target is drawn in the roof form the press asks for), lock (the list names a lock: dimmed, its sentence on a press) or soon (the
// target is drawn but not in that roof form, or the stored form is unknown: the Coming soon form, not pressable). A chip whose target the page does not
// draw (o5, o6 while hidden) is not offered. No rail for a category without a toggle row (Renovate's rows are task-585's) or the question screen.
// unsure (task-578, grounder Rail-Rulings-Grounder point 1, 2026-12-24): the stored roof form is unknown and the candidate states disagree on this chip's
// on value or target, so it is soon and claims no pressed or unpressed state.
export type RailChip = { key: string; text: string; on: boolean; unsure: boolean; state: 'live' | 'lock' | 'soon'; to: string; why: string | null };
export type RailModel = { category: string; lane: boolean; chips: RailChip[] };
// soonHidden (task-578 P6; RR-1382, Design ruling E5): per category, the chips the operator ruled drawn Coming soon while their target is hidden (6 units at
// o3 until o8 is ready), in place of the not-offered rule of RR-1356 item 1.
export function railModelOf(view: PageView | null, rail: RailList, shown: string | null, soonHidden: Readonly<Record<string, readonly string[]>> = {}): RailModel | null {
  const s = view?.sections.find((x) => x.id === shown);
  if (view === null || s === undefined || s.kind !== 'option') return null;
  const row = rail.rows.find((r): r is RailToggleRow => r.kind === 'toggle' && r.category === s.category);
  if (row === undefined) return null;
  const scene = view.scenes?.[s.id];
  const stored = scene?.roof ?? null, lane = scene?.lane === true;
  const cands = row.states.filter((st) => st.at.option === s.id);
  const exact = cands.find((st) => st.at.roof === undefined || st.at.roof === stored);
  const st = exact ?? cands[0];
  if (st === undefined) return null;
  const drawn = (id: string): boolean => view.sections.some((x) => x.id === id && x.kind === 'option');
  const chips = row.chips.flatMap((c): RailChip[] => {
    const t = st.to[c.key];
    if (t === undefined) return [];
    const to = lane && t.lane_option !== undefined ? t.lane_option : t.option;
    const held = !drawn(to);
    if (held && !(soonHidden[row.category] ?? []).includes(c.key)) return [];
    const same = (o: RailToggleRow['states'][number]): boolean => o.on.includes(c.key) === st.on.includes(c.key) && o.to[c.key]?.option === t.option && o.to[c.key]?.roof === t.roof;
    const unsure = exact === undefined && cands.some((o) => !same(o));
    const onDiffers = exact === undefined && cands.some((o) => o.on.includes(c.key) !== st.on.includes(c.key));
    const soon = held || unsure || (t.roof !== undefined && (exact === undefined || view.scenes?.[to]?.roof !== t.roof));
    const text = lane && c.lane_text !== undefined ? c.lane_text : c.text;
    return [{ key: c.key, text, on: st.on.includes(c.key) && !onDiffers && !held, unsure, state: t.lock !== undefined ? 'lock' : soon ? 'soon' : 'live', to, why: t.lock ?? null }];
  });
  return { category: row.category, lane, chips };
}
/** The rear chip's word inside a lock sentence (LOCK M:6759-6761: REARW lower-cased): the garden or laneway suite word of the lot. */
export const rearWordOf = (rail: RailList, model: RailModel | null, content: Record<string, string>): string => {
  const row = rail.rows.find((r): r is RailToggleRow => r.kind === 'toggle' && r.category === model?.category);
  const rear = row?.chips.find((c) => c.lane_text !== undefined);
  const key = rear === undefined ? undefined : model?.lane === true ? rear.lane_text : rear.text;
  return key === undefined ? '' : (content[key] ?? '').toLowerCase();
};

// task-578 P5 (railTarget M:6817-6834, railScrollTo M:6836, railFade M:6847, lastChip M:6815, M:7027, M:7031): the rail's centring from the host. On a new
// shown option the rail centres the chip last tapped when it is on, else the last chip that is on: over railMs inside a category, at once on a category
// change, at first placing and under Reduce Motion. A category press clears the memory (forget). The edge fades follow every offset (scroll).
export type RailMotion = { ref: { current: LoopView | null }; mask: string | null; scroll: (x: number) => void; layout: (item: string, x: number, w: number) => void; tapped: (key: string) => void; forget: () => void };
export function useRail(model: RailModel | null, shown: string | null, railMs: number, color: string, fadeMs = 0): RailMotion {
  const ref = useRef<LoopView | null>(null);
  const geo = useRef<RailGeo>({ view: 0, content: 0, chips: {} });
  const at = useRef(0);
  const frame = useRef<number | null>(null);
  const last = useRef<string | null>(null);
  const placed = useRef<{ category: string; shown: string | null } | null>(null);
  const [fades, setFades] = useState({ left: false, right: false, w: 0 });
  const order = model?.chips.map((c) => c.key) ?? [];
  // the rail fades in over fadeMs when it appears or its category changes (.v11-rail opacity .25s M:1388; none under Reduce Motion, M:1433)
  const seen = useRef<string | null>(null);
  if (seen.current !== (model?.category ?? null)) {
    seen.current = model?.category ?? null;
    if (model !== null && fadeMs > 0) LayoutAnimation.configureNext({ duration: fadeMs, create: { type: LayoutAnimation.Types.easeOut, property: LayoutAnimation.Properties.opacity } });
  }
  const fade = (x: number): void => {
    const f = railFadesOf(geo.current, order, x), w = geo.current.view;
    setFades((p) => (p.left === f.left && p.right === f.right && p.w === w ? p : { ...f, w }));
  };
  const to = (x: number): void => { at.current = x; ref.current?.scrollTo({ x, animated: false }); fade(x); };
  const stop = (): void => { if (frame.current !== null) { cancelAnimationFrame(frame.current); frame.current = null; } };
  const centre = (): void => {
    const g = geo.current;
    if (model === null || g.view <= 0 || g.content <= 0 || order.some((k) => g.chips[k] === undefined)) return;
    const ons = model.chips.filter((c) => c.on);
    const chosen = ons.find((c) => c.key === last.current)?.key ?? ons[ons.length - 1]?.key ?? null;
    const target = railTargetOf(g, order, chosen), now = at.current;
    const instant = placed.current === null || placed.current.category !== model.category || railMs <= 0 || Math.abs(target - now) < SIZING.loop.snap;
    placed.current = { category: model.category, shown };
    stop();
    if (instant) { to(target); return; }
    let t0: number | null = null;
    const step = (t: number): void => {
      if (t0 === null) t0 = t;
      const k = loopShare(t - t0, railMs);
      to(now + (target - now) * ease(k));
      frame.current = k < 1 ? requestAnimationFrame(step) : null;
    };
    frame.current = requestAnimationFrame(step);
  };
  useEffect(() => { if (model !== null && (placed.current === null || placed.current.shown !== shown)) centre(); });
  useEffect(() => { if (model === null) { stop(); placed.current = null; geo.current = { view: 0, content: 0, chips: {} }; } }, [model === null]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => stop(), []);
  const layout = (item: string, x: number, w: number): void => {
    const g = geo.current;
    const was = item === 'view' ? g.view : item === 'row' ? g.content : g.chips[item]?.w;
    if (item === 'view') g.view = w; else if (item === 'row') g.content = w; else g.chips[item] = { x, w };
    // task-578 P8: a size change after placing (the text grew) centres the rail again at once (placed cleared, so centre is instant); not during a slide
    if (placed.current !== null && was !== undefined && was !== w && frame.current === null) placed.current = null;
    if (placed.current === null || placed.current.shown !== shown) centre(); else fade(at.current);
  };
  return {
    ref, scroll: (x) => { at.current = x; fade(x); }, layout, tapped: (key) => { last.current = key; }, forget: () => { last.current = null; },
    mask: fades.w > 0 && (fades.left || fades.right) ? edgeMaskXml(fades.w, RAIL_H, color, SIZING.rail.fade, fades.left, fades.right) : null,
  };
}
