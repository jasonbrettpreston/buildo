// SPEC LINK: docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-76 (the shell sizing: one pure function, every size from the mock, task-565),
//            FE-47 (tunables are data), FE-05 (the binding modules hold no maths: every number of the frame is computed here, outside them);
//            docs/specs/02-web-admin/126_maxbld_surface_standard.md (Cross-Spec Dependencies: the phone report frame); docs/specs/02-web-admin/mcadopt-standard.md
//            (the mock as the standard); docs/specs/03-mobile/90_mobile_engineering_protocol.md (Reduce Motion), plan PLAN-565-v3 section 3.
//
// task-565 (MF-153, ADOPT.SHELL): the phone report frame sized the way the approved phone report mock sizes it, as ONE pure function of the slot, the window
// and the text size (acceptance #22): no I/O and no state; the host keeps {slot, window, fontScale} from onLayout and useWindowDimensions and re-derives every
// size on a change, with no remount. Every number below is the mock's (M:n is a line of ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html,
// sha256 156fcf3517666d6508df220551318c90dbbc7712daa0a19fbe8effa6f875d076); the mock is read and ported, never copied (FE-48).
// This file sits outside the no-maths directories and the four binding modules report-no-maths scans (bindings.json modules): the bindings and the host refer
// to the values here through data.derived, never compute them.
import { SHELL_MODEL_BOTTOM, type ModelBottomRow } from '@/constants/shellModelBottom';

/** The frame's numbers, each from the mock. */
export const SIZING = Object.freeze({
  /** V20S.layout (M:3423) and V21S.tablet.margin (M:3412): the phone column, the smallest supported window height (a shorter window scrolls), the tablet side margin. */
  layout: { column: 430, minH: 667, tabletMargin: 24 },
  /** STATUS_H and TABS_H (M:6249; CSS .v4-app.v15-app M:1604): the phone's status strip and bottom tabs around the host slot. */
  frame: { statusH: 44, tabsH: 83 },
  /** The top bar (CSS .v4-top, .v4-rb, .v4-addr M:920-925; .v15-trk M:1608-1612): 64 high, gap 10, padding 16; the round controls 44 with a 20 pt icon in a 48 hit
   *  box (M:1918-1920); the address pill 48 high, 18 side padding, the address 800 16/20; the lot heart 22 pt in a 44 box with margin -14 on its right. */
  bar: { h: 64, gap: 10, pad: 16, round: 44, icon: 20, hit: 48, pill: 48, pillPad: 18, titleSize: 16, titleLine: 20, heart: 22, heartBox: 44, heartMargin: -14 },
  /** The chip band under the bar (CSS .v4-chips M:928): 56 high; bar plus band is TOP 120 (M:6519). */
  chips: { h: 56 },
  /** The Skip pill (CSS .v13-skip M:1573-1577): a 48 hit box around the 32 pt drawn pill. */
  skip: { hit: 48, pill: 32 },
  /** The picture card (measure M:6528-6549): x 16, top TOP + 2, width W - 32, SHF = round(424 x min(1, SW / 358)); radius 22 and the radial gradient (M:1266-1267). */
  card: { x: 16, below: 2, base: 424, ref: 358, radius: 22, grad: { cx: 0.28, cy: 0.12, rx: 1.2, ry: 0.9, stops: [{ at: 0, color: '#fefefc' }, { at: 0.46, color: '#f4f2ee' }, { at: 1, color: '#e7e4de' }] } },
  /** The room rule (M:6519-6527, 6574): RAIL_H 44, RAIL_H2 96 (renovation), GAP 6, MB 12, PANEL_FIX 70; picMin 70 under W 370, else 80. */
  room: { railH: 44, railH2: 96, gap: 6, mb: 12, panelFix: 70, picMinNarrow: 70, picMin: 80, narrowBelow: 370 },
  /** V28S.bubble (M:3439) and the bubble CSS (M:1361-1377, 1466-1467, 2292-2300): k from the window and the text size; top 10 k; width min(300, W - 60); radius 16;
   *  padding 7/12/9 (4 and 2 top and bottom with the Not yet evaluated line); the figure 700 26/30, the unit 600 13/18, the labels 600 11/14, the title 13/18,
   *  the title row 20, the Not yet evaluated line 500 10.5/10; every size times k where k is below 1, the small labels never under 10. */
  bubble: {
    refW: 390, refH: 844, kMin: 0.74, labelMin: 10, top: 10, maxW: 300, side: 60, radius: 16,
    pad: { top: 7, x: 12, bottom: 9, nyeTop: 4, nyeBottom: 2 },
    fig: { size: 26, line: 30 }, unit: { size: 13, line: 18 }, label: { size: 11, line: 14 }, title: { size: 13, line: 18 }, titleRow: 20, nye: { size: 10.5, line: 10 }, colGap: 10,
    fill: 'rgba(255,255,255,0.92)',
  },
  /** The Tracked toast (showSave M:7263; CSS .v12-save M:1474-1477): top 70 under the bar, 44 high. */
  toast: { top: 70, h: 44 },
  /** The cost note (openCostNote M:7267): 6 under the bubble. */
  costNote: { gap: 6 },
  /** The wordmark (CSS .v10-wmk M:1324-1325): left 16, bottom 14, 800 13/16, letter-spacing -.03em (13 x -0.03), ink with BLD in the brand amber, opacity .88. */
  wordmark: { left: 16, bottom: 14, size: 13, line: 16, spacing: -0.39, color: '#1d1b18', accent: '#b45309', opacity: 0.88 },
  /** The state screens (S56 M:9559-9570): from the chip band top to the tabs top, at least 200 high. */
  state: { minH: 200 },
  /** The motion (setCard M:6559-6566; CSS .v4-set-panel M:1048; hideSave M:7264 and the 4 s hold M:7263; v11pop M:1367-1368; the roll window M:8517). */
  motion: { cardEaseMs: 300, sheetSlideMs: 300, toastFadeMs: 220, toastHoldMs: 4000, popMs: 300, popScale: 1.22, roll: [0, 900] as const, loopMs: 420, railMs: 380, railFadeMs: 250, noteFadeMs: 260 },
  /** task-578 P4 (MF-165; syncChips M:6857-6880): the category chip loop: CCT 420 is motion.loopMs; the settle 140 ms after a hand scroll rests; a move
   *  under 1 px is drawn at once; the wrap step only over 0.5 px; the 18 px edge mask (M:1437); the scroll event spacing the renderer sets (one frame). */
  loop: { settleMs: 140, snap: 1, wrap: 0.5, mask: 18, throttleMs: 16 },
  /** task-578 P5 (MF-165): the option rail: the 380 ms centring is motion.railMs (railScrollTo M:6836) and its 0.25 s opacity motion.railFadeMs (M:1388);
   *  the lock note holds 2,600 ms, fades over motion.noteFadeMs (260) and sits 46 above the rail top (lockNote M:6855, M:6563); the edge fades are 24 px
   *  (M:1391-1393); the cut-chip rule keeps 14 px of a chip at the edge, a 24 px cut and 16 px for the chosen chip (railTarget M:6826-6830). */
  rail: { noteHoldMs: 2600, noteAbove: 46, fade: 24, edge: 14, cut: 24, keep: 16 },
});
/** task-578 P5 (RAIL_H, RAIL_H2, GAP M:6520): the rail heights (one row, the two renovation rows of task-585) and the gap under the card. */
export const RAIL_H = SIZING.room.railH;
export const RAIL_H2 = SIZING.room.railH2;
export const RAIL_GAP = SIZING.room.gap;
/** task-578 P4: the scroll event spacing SurfaceRenderer gives a ScrollView that carries onScroll (Design ruling H1). */
export const SCROLL_THROTTLE_MS = SIZING.loop.throttleMs;
/** task-578 P4: the three copies of the category chips (catChip M:6454-6456): l and r are hidden from the screen reader; m is the middle copy. */
export const LOOP_COPIES = ['l', 'm', 'r'] as const;

export type Size = { w: number; h: number };
/** The category keys of the card height: new build, renovation, rental build and the question screen (the mock's nb, ren, rent and CHQ). */
export type CardCategory = 'new' | 'ren' | 'rent' | 'q';
export type SizingInput = {
  /** The host slot measured by onLayout (null before the first layout: the window less the status strip and the tabs, as the mock's app frame, M:1604). */
  slot: Size | null;
  window: Size;
  /** The phone's text size (useWindowDimensions().fontScale; 1 at 100 %). */
  fontScale: number;
  /** The Reduce Motion read: true or false once settled; null while unresolved. Every duration is 0 unless it is settled and false. */
  reduceMotion?: boolean | null;
};
export type Motion = { cardEaseMs: number; sheetSlideMs: number; toastFadeMs: number; toastHoldMs: number; popMs: number; popScale: number; roll: readonly [number, number]; loopMs: number; railMs: number; railFadeMs: number; noteFadeMs: number };
export type ReportSizing = {
  W: number; H: number; colW: number; maxW: number;
  page: { minH: number; scroll: boolean; minSlot: number };
  bar: typeof SIZING.bar & { top: number };
  card: { x: number; y: number; w: number; shf: number; hBy: Record<CardCategory, number>; radius: number; row: ModelBottomRow | null };
  bubble: { k: number; top: number; maxW: number; radius: number; scaleText: boolean; pad: { top: number; x: number; bottom: number; nyeTop: number; nyeBottom: number };
    fig: { size: number; line: number }; unit: { size: number; line: number }; label: { size: number; line: number }; title: { size: number; line: number }; titleRow: number; nye: { size: number; line: number }; colGap: number };
  toast: { top: number; h: number }; costNote: { gap: number };
  wordmark: typeof SIZING.wordmark;
  state: { top: number; h: number };
  motion: Motion;
};

const r3 = (x: number): number => Math.round(x * 1000) / 1000;
const r2 = (x: number): number => Math.round(x * 100) / 100;

/** The slot before the first layout: the window less the status strip and the tabs (the mock's app frame, M:1604, M:6249). */
export const firstSlot = (window: Size): Size => ({ w: window.w, h: window.h - SIZING.frame.statusH - SIZING.frame.tabsH });

/** The motion of the shell: the mock's durations once the Reduce Motion read is settled and off, else every duration 0 (REDUCE M:6224; the global rule M:243). */
export const motionOf = (reduceMotion: boolean | null | undefined): Motion => {
  const m = SIZING.motion;
  const on = reduceMotion === false;
  return { cardEaseMs: on ? m.cardEaseMs : 0, sheetSlideMs: on ? m.sheetSlideMs : 0, toastFadeMs: on ? m.toastFadeMs : 0, toastHoldMs: m.toastHoldMs, popMs: on ? m.popMs : 0, popScale: m.popScale, roll: on ? m.roll : [0, 0], loopMs: on ? m.loopMs : 0, railMs: on ? m.railMs : 0, railFadeMs: on ? m.railFadeMs : 0, noteFadeMs: on ? m.noteFadeMs : 0 };
};

/** The nearest captured row not above the phone (window width, height and text size each at most the phone's; the largest such), else null (RR-1365 D4). */
export const modelBottomRow = (window: Size, fontScale: number, rows: readonly ModelBottomRow[] = SHELL_MODEL_BOTTOM): ModelBottomRow | null => {
  const text = Math.round(fontScale * 100);
  let best: ModelBottomRow | null = null;
  for (const r of rows) {
    if (r.w > window.w || r.h > window.h || r.text > text) continue;
    if (best === null || r.w > best.w || (r.w === best.w && (r.h > best.h || (r.h === best.h && r.text > best.text)))) best = r;
  }
  return best;
};

/** The bubble factor (bubbleK M:6556): k = clamp(min(1, window w / 390, window h / 844) x text size, 0.74, 1), to three places; from the window, not the slot. */
export const bubbleK = (window: Size, fontScale: number): number => {
  const b = SIZING.bubble;
  const k = Math.min(1, window.w / b.refW, window.h / b.refH) * (fontScale || 1);
  return r3(Math.max(b.kMin, Math.min(1, k)));
};

/** The phone report frame for one slot, window and text size. One pure function (acceptance #22). */
export function reportSizing({ slot, window, fontScale, reduceMotion = null }: SizingInput): ReportSizing {
  const S = SIZING;
  const s = slot ?? firstSlot(window);
  const colW = Math.max(S.layout.column, window.w - 2 * S.layout.tabletMargin);
  const W = Math.min(s.w, colW);
  const minSlot = S.layout.minH - S.frame.statusH - S.frame.tabsH;
  const H = Math.max(s.h, minSlot);
  const top = S.bar.h + S.chips.h;
  const y = top + S.card.below;
  const w = W - 2 * S.card.x;
  const shf = Math.round(S.card.base * Math.min(1, w / S.card.ref));
  const R = S.room;
  const picMin = W < R.narrowBelow ? R.picMinNarrow : R.picMin;
  const roomOf = (railH: number): number => H - R.panelFix - picMin - R.gap - railH - R.gap - y;
  const row = modelBottomRow(window, fontScale);
  const heightOf = (railH: number, mb: number | undefined): number => Math.min(shf, roomOf(railH), mb === undefined ? Infinity : mb + R.mb);
  const hBy: Record<CardCategory, number> = {
    new: heightOf(R.railH, row?.nb), rent: heightOf(R.railH, row?.rent), ren: heightOf(R.railH2, row?.ren), q: row === null ? shf : Math.min(shf, row.q),
  };
  const B = S.bubble;
  const k = bubbleK(window, fontScale);
  const small = k < 1;
  const at = (base: number): number => (small ? r2(base * k) : base);
  const atMin = (base: number): number => (small ? r2(Math.max(B.labelMin, base * k)) : base);
  const stateTop = S.bar.h;
  return {
    W, H, colW, maxW: colW,
    page: { minH: S.layout.minH, scroll: window.h < S.layout.minH, minSlot },
    bar: { ...S.bar, top },
    card: { x: S.card.x, y, w, shf, hBy, radius: S.card.radius, row },
    bubble: {
      k, top: Math.round(B.top * k), maxW: Math.min(B.maxW, W - B.side), radius: B.radius, scaleText: !small,
      pad: { top: at(B.pad.top), x: at(B.pad.x), bottom: at(B.pad.bottom), nyeTop: at(B.pad.nyeTop), nyeBottom: at(B.pad.nyeBottom) },
      fig: { size: at(B.fig.size), line: at(B.fig.line) }, unit: { size: atMin(B.unit.size), line: at(B.unit.line) }, label: { size: atMin(B.label.size), line: at(B.label.line) },
      title: { size: atMin(B.title.size), line: at(B.title.line) }, titleRow: at(B.titleRow), nye: { size: B.nye.size, line: B.nye.line }, colGap: at(B.colGap),
    },
    toast: { top: S.toast.top, h: S.toast.h }, costNote: { gap: S.costNote.gap },
    wordmark: S.wordmark,
    state: { top: stateTop, h: Math.max(S.state.minH, H - stateTop) },
    motion: motionOf(reduceMotion),
  };
}

/** The frame's React Native style objects, built whole from one sizing (object building only); the host hands them to the bindings as data.derived.shell. */
export function shellStylesOf(z: ReportSizing, category: CardCategory = 'new'): Record<string, Record<string, unknown>> {
  const b = z.bubble;
  const fs = (t: { size: number; line: number }): Record<string, unknown> => ({ fontSize: t.size, lineHeight: t.line });
  return {
    column: { maxWidth: z.maxW, width: '100%', alignSelf: 'center' },
    chipBand: { height: SIZING.chips.h, maxWidth: z.maxW, width: '100%', alignSelf: 'center' },
    bar: { height: z.bar.h, maxWidth: z.maxW, width: '100%', alignSelf: 'center', gap: z.bar.gap, paddingHorizontal: z.bar.pad },
    round: { width: z.bar.round, height: z.bar.round, borderRadius: z.bar.round },
    hit: { minWidth: z.bar.hit, minHeight: z.bar.hit },
    pill: { height: z.bar.pill, borderRadius: z.bar.pill, paddingHorizontal: z.bar.pillPad },
    title: { fontSize: z.bar.titleSize, lineHeight: z.bar.titleLine },
    heart: { width: z.bar.heartBox, height: z.bar.heartBox, marginRight: z.bar.heartMargin },
    card: { marginTop: SIZING.card.below, marginHorizontal: z.card.x, width: z.card.w, height: z.card.hBy[category], borderRadius: z.card.radius, maxWidth: z.maxW, alignSelf: 'center', overflow: 'hidden' },
    // task-565 C5: the bubble's place (bubbleBox: over the card top, centred, the bubble width; above the card and the outside-tap layer) and its card (the fill,
    // the radius, the padding; with the Not yet evaluated line, the smaller top and bottom padding, bubbleWithNye). Prior: bubble held the place too.
    bubbleBox: { position: 'absolute', top: SIZING.card.below + b.top, left: 0, right: 0, alignItems: 'center', zIndex: 3, pointerEvents: 'box-none' },
    bubble: { width: b.maxW, borderRadius: b.radius, paddingTop: b.pad.top, paddingBottom: b.pad.bottom, paddingHorizontal: b.pad.x, backgroundColor: SIZING.bubble.fill },
    bubbleWithNye: { width: b.maxW, borderRadius: b.radius, paddingTop: b.pad.nyeTop, paddingBottom: b.pad.nyeBottom, paddingHorizontal: b.pad.x, backgroundColor: SIZING.bubble.fill },
    bubbleNye: { paddingTop: b.pad.nyeTop, paddingBottom: b.pad.nyeBottom },
    // task-565 C5: the card's wrapper (the bubble's frame of reference) and the layer an outside tap closes the cost note on (under the card wrapper).
    cardBox: { width: '100%', zIndex: 2, pointerEvents: 'box-none' },
    away: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 1 },
    bubbleTitleRow: { height: b.titleRow },
    bubbleFigs: { columnGap: b.colGap },
    // task-565 C7 (G-C7-shell-rows items 4, 5): the i's 48 hit box takes no more height than the sized label line (prior: a fixed -15 in the class)
    bubbleInfo: { marginVertical: r2(-(SIZING.bar.hit - b.label.line) / 2) },
    bubbleTitle: fs(b.title), bubbleFig: fs(b.fig), bubbleUnit: fs(b.unit), bubbleLabel: fs(b.label), bubbleNyeLine: fs(b.nye),
    wordmark: { position: 'absolute', left: z.wordmark.left, bottom: z.wordmark.bottom, fontSize: z.wordmark.size, lineHeight: z.wordmark.line, letterSpacing: z.wordmark.spacing, color: z.wordmark.color, opacity: z.wordmark.opacity },
    wordmarkAccent: { color: z.wordmark.accent },
    toast: { position: 'absolute', top: z.toast.top, height: z.toast.h, alignSelf: 'center', maxWidth: z.card.w },
    costNote: { marginTop: z.costNote.gap, alignSelf: 'center' },
    state: { minHeight: z.state.h, maxWidth: z.maxW, width: '100%', alignSelf: 'center' },
    host: z.page.scroll ? { minHeight: z.page.minSlot } : {},
    // task-578 P4: the category loop's edge mask over the chip band; touches pass through to the chips
    loopMask: { position: 'absolute', top: 0, left: 0, right: 0, height: SIZING.chips.h, pointerEvents: 'none' },
    // task-578 P5: the rail under the card (its top is railTopOf: the card's bottom plus the gap), its edge fades, and the lock note 46 above its top
    rail: { height: RAIL_H, marginTop: RAIL_GAP, maxWidth: z.maxW, width: '100%', alignSelf: 'center', zIndex: 4 },
    railMask: { position: 'absolute', top: 0, left: 0, right: 0, height: RAIL_H, pointerEvents: 'none' },
    railNote: { position: 'absolute', top: -SIZING.rail.noteAbove, left: 0, right: 0, alignItems: 'center', pointerEvents: 'none' },
  };
}

/** The mock's radial gradient as an svg string for SvgXml (CSS .stage-bg M:1267: ellipse 120 % by 90 % at 28 % 12 %), drawn whole from SIZING. */
export const cardGradientXml = (w: number, h: number): string => {
  const g = SIZING.card.grad;
  const stops = g.stops.map((s) => `<stop offset="${s.at}" stop-color="${s.color}"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none"><defs><radialGradient id="g" cx="${g.cx}" cy="${g.cy}" r="1" gradientTransform="translate(${g.cx} ${g.cy}) scale(${g.rx} ${g.ry}) translate(${-g.cx} ${-g.cy})">${stops}</radialGradient></defs><rect width="${w}" height="${h}" fill="url(#g)"/></svg>`;
};

// task-578 P4 (MF-165; syncChips M:6857-6880, the hand-scroll settle M:6875-6880): the category loop geometry from the onLayout of the loop (view), its row
// (content) and each chip of each copy (chips, keyed copy:category; x within the row). All the loop maths is here (trap 16), pure and total.
export type LoopGeo = { view: number; content: number; chips: Record<string, { x: number; w: number }> };
/** The geometry is complete for the category: the loop and its row are laid out and the category has a chip in each copy. */
export const loopReady = (g: LoopGeo, cat: string): boolean => g.view > 0 && g.content > 0 && LOOP_COPIES.every((k) => g.chips[`${k}:${cat}`] !== undefined);
/** The offset that puts the chip at the centre of the loop (ccCentreOf M:6860), held within the row's own ends (0 to content less view). */
export const loopCentre = (g: LoopGeo, key: string): number => {
  const c = g.chips[key];
  if (c === undefined) return 0;
  return Math.min(Math.max(0, g.content - g.view), Math.max(0, c.x + c.w / 2 - g.view / 2));
};
/** The instance to slide to: the copy of the category nearest the offset now, so the row takes the shorter way round (M:6866-6867). */
export const loopNearest = (g: LoopGeo, cat: string, now: number): number =>
  LOOP_COPIES.map((k) => loopCentre(g, `${k}:${cat}`)).reduce((best, x) => (Math.abs(x - now) < Math.abs(best - now) ? x : best));
/** One copy's width: the middle copy's chip less the left copy's (ccPeriod M:6859). */
export const loopPeriod = (g: LoopGeo, cat: string): number => (g.chips[`m:${cat}`]?.x ?? 0) - (g.chips[`l:${cat}`]?.x ?? 0);
/** After a hand scroll rests: the same view stepped into the middle copy, within half a period of the middle chip's centre (M:6877-6878). */
export const loopSettle = (g: LoopGeo, cat: string, x: number): number => {
  const p = loopPeriod(g, cat);
  return p > 0 ? x - p * Math.round((x - loopCentre(g, `m:${cat}`)) / p) : x;
};
/** The share of the slide done after t ms (0 to 1); a zero duration (Reduce Motion) is done at once. */
export const loopShare = (t: number, ms: number): number => (ms > 0 ? Math.min(1, Math.max(0, t / ms)) : 1);
/** The edge mask (M:1437: clear at the edges, solid from 18 px in) as the page colour fading to clear over the chips, an svg string for SvgXml. */
export const loopMaskXml = (w: number, h: number, color: string): string => edgeMaskXml(w, h, color, SIZING.loop.mask, true, true);
/** An edge mask of px at the left and or right end (a clear edge where it is off): the loop's 18 px (M:1437) and the rail's 24 px fades (M:1391-1393). */
export const edgeMaskXml = (w: number, h: number, color: string, px: number, left: boolean, right: boolean): string => {
  const a = r2(px / w), b = r2(1 - px / w);
  const stop = (at: number, o: number): string => `<stop offset="${at}" stop-color="${color}" stop-opacity="${o}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none"><defs><linearGradient id="m" x1="0" y1="0" x2="1" y2="0">${stop(0, left ? 1 : 0)}${stop(a, 0)}${stop(b, 0)}${stop(1, right ? 1 : 0)}</linearGradient></defs><rect width="${w}" height="${h}" fill="url(#m)"/></svg>`;
};

// task-578 P5 (MF-165; railTarget M:6817-6834, railFade M:6847): the rail geometry from the onLayout of the rail (view), its row (content) and each chip.
export type RailGeo = { view: number; content: number; chips: Record<string, { x: number; w: number }> };
/** The rail top under the card of a category (railTOf M:6524: SY + the card height + 6), the line task-585 rests the panel from. */
export const railTopOf = (z: ReportSizing, category: CardCategory): number => z.card.y + z.card.hBy[category] + RAIL_GAP;
/** The offset that centres the chosen chip as near as the row's ends allow; where the centre leaves room, the last visible chip is cut part-way at the
 *  right edge (never a clean gap) while the chosen chip stays in view (M:6817-6831). order: the chip keys left to right. */
export const railTargetOf = (g: RailGeo, order: readonly string[], chosen: string | null): number => {
  const max = g.content - g.view, R = SIZING.rail;
  const c = chosen === null ? undefined : g.chips[chosen];
  if (max <= 0 || c === undefined) return 0;
  let x = Math.max(0, Math.min(max, Math.round(c.x + c.w / 2 - g.view / 2)));
  if (x < max - 0.5) {
    const right = x + g.view, items = order.map((k) => g.chips[k]).filter((e): e is { x: number; w: number } => e !== undefined);
    const spans = items.some((e) => e.x + R.edge <= right && e.x + e.w - R.edge >= right);
    const next = items.find((e) => e.x + R.edge > right);
    if (!spans && next !== undefined) {
      const x2 = Math.min(max, next.x + R.cut - g.view);
      if (c.x - x2 >= R.keep) x = x2;
      else {
        const prev = items.filter((e) => e.x + e.w - R.edge < right).pop();
        const x3 = prev === undefined ? -1 : prev.x + prev.w - R.cut - g.view;
        if (x3 >= 0 && c.x + c.w - x3 <= g.view - R.keep) x = x3;
      }
    }
  }
  return Math.round(x);
};
/** The edge fades at an offset: left where the first chip starts before it, right where the last chip ends past the view (M:6847-6851). */
export const railFadesOf = (g: RailGeo, order: readonly string[], x: number): { left: boolean; right: boolean } => {
  const f = g.chips[order[0] ?? ''], l = g.chips[order[order.length - 1] ?? ''];
  return { left: f !== undefined && f.x < x - 1, right: l !== undefined && l.x + l.w > x + g.view + 1 };
};
