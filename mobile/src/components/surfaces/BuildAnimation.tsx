// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md §11a.7 (render states: the loading tree the animation plays over) and its
//            task-492 dated note (RR-0708: SvgXml on the REPORT list; RR-0532 W8 A: the animation as one new component),
//            docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-05 (no maths here: every number comes from buildFrame.ts), FE-31, FE-35,
//            docs/specs/03-mobile/99_mobile_state_architecture.md (animation is client-side; it never drives routing or gating)
//
// task-492 C2 (MF-111; PLAN-492-v1 section 3 C2 with folds F3, F5, F6, F14, F15, F17): the phone's loading animation, the approved Processing demo
// (RR-0517) on the landed engine. It draws only through the COMPONENTS table below, whose keys equal bindings.json mapping.mobile.REPORT. It places
// what mobile/src/lib/buildFrame.ts computes; it computes nothing itself (report-no-maths scans this file). Every text comes from props: the option
// names and the by-law card are the server's story member (RR-0704 item 1, RR-0579), the cover values are the page's own texts (RR-0704 item 2),
// the words (Finding the max build, Not yet evaluated, the wordmark, the trade mark) are content. It never gates: View report is the hook's.
// The frame loop: requestAnimationFrame at t = elapsedAt(now, startAt); no frame in the background; none after the story's end; none under Reduce
// Motion, which draws the still cover (RR-0668 Q7). The frame body runs inside try/catch: a throw there is logged and the stage draws nothing (F3).
// task-499 F (MF-114; PLAN-499-v4 section 4 F; the approved Mock 10, RR-0757): the stage draws the Max Build alert (A1/A2), the block outline, the
// fold's flip, the stage growing over the list window, the bottom-left MAXBLD mark, the cover with the house icon (I1) and the fixed check list
// (RR-0770), all through COMPONENTS; the drawing and its list are one image node labelled by the host (RR-0771 A); Reduce Motion draws the still
// cover and the still list (RR-0771 B). The by-law card is data (BUILD_CARD_PAIRS); the server story member left the card. A frame throw calls
// onFailed once, so the host shows its error state (RR-0769 (12)). The loop starts only when the app is not in the background (AppState.currentState).
// task-510 (MF-133; PLAN-510-v3b sections B and C; RR-1017 "yes they shouldbe the same", RR-1018; Small Pages v8 and Mock 10, references never copied):
// the cover is the report page's own cover tree, drawn with the page's classes (BUILD_STAGE_LAYOUT's cover keys are REPORT_PAGE_LAYOUT's): the wordmark,
// the 54 px house mark beside the title with its TM, the address (no node when empty), the eight options three across, each its 56 px picture, label,
// name on the page's two lines, Max build: and the value and unit, or the waiting word in the page's pending class; no heading. It is laid out at the
// page column width and placed by buildFrame (one scale, centred, never clipped). The scene box (the base aspect, at the top) holds the city, model,
// label, by-law card and bottom-left mark and its layout is the frame's size; the stage grows to the room measured from the host's slot (slotH) less
// this root's top; Reduce Motion draws the cover plus 24 with the still list in a scroll capped at that room (RR-0771 B). The fold's timing is unchanged.
// task-550 (MF-137; light path, Spec 137 7.1; RR-1090, RR-1102, RR-1104, RR-1132; Mock 10 small-pages-v9/loading.html, a reference never copied): the
// stage set to Mock 10: the root holds it 16 from the sides (BUILD_STAGE_LAYOUT.root), the option name and Max Build sit in a white bubble at the top
// (the text's swap move on an inner view, so the bubble stays), the by-law card at the bottom inside its inset, the list rows at the size listSizeOf
// picks from the root's width with no shrinking text. The last screen's cover is laid out as frame 11 (the load* keys): the wordmark, the title with
// the Lot Intelligence mark inline before its first word (the 54 px mark node leaves the loading cover; the title's size and the mark's from
// buildFrame, re-measured by coverMeasureOf), the address, the eight options three across, left aligned, each its picture and a text group. The
// Reduce Motion stage width is the scene's measured width (the root now holds 32 pt of padding).
// task-572 C3a (MF-159; PLAN-572-v2 section 2.10; the approved phone report mock v34, a reference never copied): the loader bubble by the window's size
// class (bubbleOf on useWindowDimensions: label1-3, the text sizes as styles): its first row the option's number badge and name on one line, its second
// the size and the working word at the right (two stacked texts cross-fading; shrunk to fit at text scale 1 or less, cut above it); before Option 1 the
// starter (the pin, the first address latched for the starter's life and cut to one line, the by-law count rolling with its unit); the intro over the
// stage's top and the band above the stage (both off under Reduce Motion); the list window takes listRowsOf's rows (3, 2 or none) by style, and none
// is drawn below its phone height. All numbers come from buildFrame.
// task-572 C4 (PLAN-572-v2 2.10, D5): the cover tree is deleted (the closing replaces it); the stage draws the frame held at the closing mark (heldAt);
// Reduce Motion draws the house at rest (stillFrameOf: the frame at HOLD_AT with no label and no by-law card) in its base box, the still list under it.
// task-572 C5 (PLAN-572-v2 2.10, D4, D6, D7, D9, D12, D13; mock v34 closing :8409-8459): the closing. Once the story reaches the closing mark and the
// host says the screen is ready, the closing runs on its own clock from its first drawn frame (closeStart; closeFrameOf): the bubble and the list
// leave, the band reads Complete and fades as the layer grows over the stage to the slot's foot; the layer (a sibling of the stage, outside its hidden
// drawing) holds the brand line, the ready line, the headline, the three counts in the server's order (each its integer as text; a locked count above 0
// dimmed with its chip, the kind's word, Lock icon in the locked kind; 0 dimmed with no chip) and View report, with the dates line under it. While the
// closing shows the root is no longer one image, so View report is a button the screen reader reaches.
import * as React from 'react';
import { ActivityIndicator, AppState, ScrollView, View, useWindowDimensions, type LayoutChangeEvent } from 'react-native';
import { Lock, MapPin } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Line as SvgLine, Polygon as SvgPolygon, SvgXml } from 'react-native-svg';
// task-485 (MF-130; RR-0922 (3); orchestrator decision 2026-12-10 "task-485 Files line, BuildAnimation.tsx", basis RR-0570): + expo-image's Image, listed only.
import { Image } from 'expo-image';
import { Button } from '@/vendor/rnr/components/ui/button';
import { Icon } from '@/vendor/rnr/components/ui/icon';
import { Input } from '@/vendor/rnr/components/ui/input';
import { Text } from '@/vendor/rnr/components/ui/text';
import { BUILD_STAGE, CLOSE_KINDS, type CloseKind } from '@/constants/buildAnimation';
import { BUILD_STAGE_LAYOUT as L } from '@/constants/reportPage';
import {
  alertOf, BAND_FLEX, bandOf, bandRoomOf, bubbleOf, CARD, CLOSE_AT, closeFrameOf, closeHOf, closeSizeOf, closeTimeOf, skipFadeOf, skippedAt, cityXmlOf, drawLotOf, elapsedAt, type CloseView, frameOf, heldAt, introHOf, introOf, listAt,
  listClipHOf, listRowsOf, listSizeOf, listWinHOf, markXmlOf, pctOf, roomOf, STAGE_ASPECT, starterOf, stillFrameOf, storyOver, TICK_XML, wordAt,
  wordmarkParts, wordsOf, type AlertView, type BandView, type BubbleView, type IntroView, type ListRow, type ListWords, type StageFrame,
  type StoryRow, type Trade, type WordView,
} from '@/lib/buildFrame';
import { sceneAt } from '@/lib/buildFrame';

// The thirteen REPORT parts (mapping.mobile.REPORT). The stage draws View, Text, SvgXml and ActivityIndicator; ScrollView, Button, Input, SafeAreaView,
// Svg, SvgPolygon, SvgLine, Icon and Image are listed because the table's keys must equal the mapping (C-8m), not because the stage draws them.
// task-485 (dated 2026-12-10): + Image (the option pictures, RR-0922 (3)); prior text: "The twelve REPORT parts", the list ending at Icon.
export const COMPONENTS = { ScrollView, View, Text, Button, Input, ActivityIndicator, SafeAreaView, Svg, SvgPolygon, SvgLine, SvgXml, Icon, Image };
const V = COMPONENTS['View'];
const T = COMPONENTS['Text'];
const X = COMPONENTS['SvgXml'];
const Spin = COMPONENTS['ActivityIndicator'];
const Scroll = COMPONENTS['ScrollView'];
const Ic = COMPONENTS['Icon'];
const Btn = COMPONENTS['Button'];
/** task-572 (station fix): a cut line ends in an ellipsis; a prop object, as the word row's fit (a string attribute in JSX reads as display text, C-2b). */
const CUT = { ellipsizeMode: 'tail' as const };

export type StoryOption = { label: string; title: string };
/** The stage's words, all content or the page: the report name and its mark, the address, the Max Build words, the unit, the waiting word.
 *  task-510: coverMax, the cover's "Max build:" (the page's word). */
export type BuildAnimationTexts = {
  title: string; tm: string; wordmark: string; address: string; max: string; coverMax: string; achieved: string; unit: string; loading: string; notEvaluated: string;
  /** task-572: the starter's unit, the band's three words and the intro's two lines (content; absent: empty, nothing drawn for them). */
  startUnit?: string; bandLot?: string; bandLaws?: string; barOptions?: string; intro1?: string; intro2?: string;
  /** task-572 C5: the closing's headline, its chip words, the band's last word (content). */
  headline?: string; locked?: string; unlocked?: string; complete?: string;
};
/** task-572 C5: one server count (story.page.counts; ReportBinding's PageCount). */
export type CloseCount = { category: string; word: string; count: number; locked: boolean };
/** task-572 C5: the closing's inputs from the host: ready (the screen is ready: the page is in and the story done), the checked view's ready line,
 *  View report and dates texts, the counts (null while the page has none), the kind (default locked, D9), the spoken lock reason and View report's press. */
export type ClosingInput = {
  ready: boolean; summary: string; open: string; dates: string | null; counts: readonly CloseCount[] | null; kind?: CloseKind; lockReason: string; onOpen?: () => void;
};
const NO_TRADE: Trade = { pre: [], step: [], last: '' };
export type BuildAnimationProps = {
  /** The pick mark (ms since the epoch): the story's time zero. */
  startAt: number;
  reduceMotion: boolean;
  /** The eight options' labels and names (the report's own names, RR-0772). */
  options: readonly StoryOption[];
  /** One row per option once the page is in; null while it is out. */
  rows: readonly StoryRow[] | null;
  texts: BuildAnimationTexts;
  /** The check list's words (content; the list is fixed, RR-0770). */
  words: ListWords;
  /** The one screen-reader label of the drawing and its list (build.a11y, RR-0771 A). */
  a11yLabel?: string;
  /** Called once when a frame throws: the host shows the report screen's error state (RR-0769 (12)). */
  onFailed?: () => void;
  /** task-510: the host slot's measured height in points (null before its first layout: the stage keeps its base box). */
  slotH?: number | null;
  /** task-572: the working words (ReportBinding.storyWordsOf trade); absent or with an empty word: no word is drawn. */
  trade?: Trade;
  /** task-572 C5: the closing (null or absent: none; the stage holds its end frame). */
  closing?: ClosingInput | null;
  /** task-572 C6: Skip was pressed (the hook's skipped): the stage draws the closing mark's frame, fading in from the press, even before any frame. */
  skipped?: boolean;
  /** task-574 C4 (MF-161, plan A10, A11): the lot's corner and lane (the checked view's lot; absent or unknown: interior, no lane). The stage draws the
   *  engine of that lot (engineFor); it takes no storeys input: the loader plays storeys 2 before the page (RR-1344, RR-1346 answer 5). */
  lot?: { corner: boolean | null; lane: boolean | null } | null;
};

type Drawn = {
  frame: StageFrame; alert: AlertView | null; list: ListRow[];
  word: WordView; starter: { digits: string; opacity: number } | null; intro: IntroView | null; introH: number; band: BandView; close: CloseView | null; fade: number;
};
const logFrameError = (err: unknown): void => {
  // the message only, never the error object (the ErrorBoundary form: no lot data reaches the log)
  console.error('[BuildAnimation]', err instanceof Error ? err.message : String(err));
};

/** The tick of the alert or of a list row (a plain function, so every element still comes through the table). */
function tickOf(cls: string, opacity: number, scale: number): React.ReactNode {
  return <V className={cls} style={{ opacity, transform: [{ scale }] }}><X xml={TICK_XML} width="100%" height="100%" /></V>;
}
/** The size row's left part under the option name: the rolling digits and unit, then the landed digits and unit, or Not yet evaluated (task-572 C3b, D3;
 *  mock v34 bubble 2 :8008 holds only the size and the word: no Max Build label, no tick, no Achieved; prior: the label, the tick and Achieved in the form
 *  fixed at the landing). */
function alertNode(view: AlertView | null, texts: BuildAnimationTexts, b: BubbleView): React.ReactNode {
  if (view === null) return null;
  const digits = view.kind === 'rolling' ? view.digits : view.text;
  const unit = view.kind === 'rolling' ? texts.unit : view.unit ?? texts.unit;
  return (
    <V testID="build-alert" className={L.alert} style={{ opacity: view.opacity, transform: [{ translateY: view.y }] }}>
      {digits === null ? (
        <T className={L.alertSmall} style={b.unit} numberOfLines={1}>{texts.notEvaluated}</T>
      ) : (
        <V className={L.alertLine}><T className={L.alertNumber} style={b.num}>{digits}</T><T className={L.alertSmall} style={b.unit}>{unit}</T></V>
      )}
    </V>
  );
}
/** task-572: the working word at the bubble's right: the current word at q over the one before at out; one line, shrunk to fit at text scale 1 or less
 *  (to word.minPx), cut with no shrink above it (D14). No word: no node. */
function wordNode(w: WordView | undefined, b: BubbleView, big: boolean): React.ReactNode {
  if (!w || !w.cur) return null;
  const fit = big ? { numberOfLines: 1, ellipsizeMode: 'tail' as const } : { numberOfLines: 1, adjustsFontSizeToFit: true, minimumFontScale: b.wordMin };
  return (
    <V testID="build-word" className={L.wordBox}>
      {w.prev && w.out > 0 ? <T testID="build-word-prev" className={`${L[b.word]} ${L.wordPrev}`} style={{ ...b.wordText, opacity: w.out }} {...fit}>{w.prev}</T> : null}
      <T testID="build-word-cur" className={L[b.word]} style={{ ...b.wordText, opacity: w.q }} {...fit}>{w.cur}</T>
    </V>
  );
}
/** One check list row: a spinner while it loads, a tick once it is done; indented for an option's check row. task-550: the text at the size the root
 *  width picks (listSizeOf), never shrunk to fit. */
function listRowOf(r: ListRow, still: boolean, size: ReturnType<typeof listSizeOf>): React.ReactNode {
  const icon = r.on ? <V className={r.sub ? L.listIconSub : L.listIcon}><Spin size="small" /></V> : tickOf(r.sub ? L.listIconSub : L.listIcon, 1, r.tick);
  const cls = still ? (r.sub ? L.stillRowSub : L.stillRow) : r.sub ? L.listRowSub : L.listRow;
  const style = still ? undefined : { top: r.y, opacity: r.opacity, transform: [{ translateY: r.shift }] };
  return (
    <V key={r.key} testID="build-list-row" className={cls} style={style}>
      {icon}
      <T testID="build-list-text" className={r.on ? L[size.on] : L[size.text]} numberOfLines={1}>{r.text}</T>
    </V>
  );
}

/** task-572 C5: one count column: the integer as its text (no grouping), dimmed at 0 or when locked in a dimming kind; the word on two lines at text scale 1
 *  or less, one line cut above; the chip (the kind's word, the Lock icon in the locked kind) under the word for a locked count above 0; one spoken label. */
function countNode(c: CloseCount, i: number, kind: (typeof CLOSE_KINDS)[CloseKind], texts: BuildAnimationTexts, reason: string, num: { fontSize: number }, big: boolean): React.ReactNode {
  const chip = c.count > 0 && c.locked;
  const off = c.count === 0 || (chip && kind.dim);
  const chipWord = (kind.chip === 'locked' ? texts.locked : texts.unlocked) ?? '';
  const spoken = chip ? (kind.lock ? `${c.count} ${c.word}, ${chipWord}: ${reason}` : `${c.count} ${c.word}, ${chipWord}`) : `${c.count} ${c.word}`;
  return (
    <V key={`count-${i}`} testID="build-close-count" className={L.closeCol} accessible accessibilityLabel={spoken}>
      <T testID="build-close-num" className={off ? L.closeNumOff : L.closeNum} style={num}>{String(c.count)}</T>
      <T testID="build-close-word" className={L.closeCountWord} numberOfLines={big ? 1 : BUILD_STAGE.closeWord.lines} {...CUT}>{c.word}</T>
      {chip ? (
        <V testID="build-close-chip" className={L.closeChip}>
          {kind.lock ? <Ic as={Lock} className={L.closeLock} /> : null}
          <T className={L.closeChipText}>{chipWord}</T>
        </V>
      ) : null}
    </V>
  );
}

export function BuildAnimation({ startAt, reduceMotion, options, rows, texts, words, a11yLabel, onFailed, slotH = null, trade = NO_TRADE, closing = null, skipped = false, lot = null }: BuildAnimationProps) {
  const lotCorner = lot?.corner === true, lotLane = lot?.lane === true;
  const stageLot = React.useMemo(() => drawLotOf({ corner: lotCorner, lane: lotLane }), [lotCorner, lotLane]);
  const [drawn, setDrawn] = React.useState<Drawn | null>(null);
  // task-572: the window's size class and text scale (the bubble's sizes, the list's rows); the word plan; the starter's address, latched once non-empty
  const win = useWindowDimensions();
  const bubble = React.useMemo(() => bubbleOf(win.height, win.width), [win.height, win.width]);
  const big = win.fontScale > BUILD_STAGE.textScale.big; // review#3: the step is table data
  const listN = listRowsOf(win.height, win.fontScale);
  const plan = React.useMemo(() => wordsOf(words, trade), [words, trade]);
  const addressRef = React.useRef('');
  if (addressRef.current === '' && texts.address) addressRef.current = texts.address;
  const bandWords = React.useMemo(() => ({ lot: texts.bandLot ?? '', laws: texts.bandLaws ?? '', options: texts.barOptions ?? '' }), [texts.bandLot, texts.bandLaws, texts.barOptions]);
  // task-510: this root's measured top and width, and the cover's laid-out height (state: a new measure draws a new frame)
  const [box, setBox] = React.useState<{ y: number; w: number } | null>(null);
  // task-550: the scene's measured width (the stage width); task-572 C4: the cover's measure is deleted with the cover
  const [sceneW, setSceneW] = React.useState<number | null>(null);
  const [failed, setFailed] = React.useState(false);
  const rowsRef = React.useRef(rows);
  const arrivedRef = React.useRef<number | null>(null);
  const sizeRef = React.useRef<{ w: number; h: number } | undefined>(undefined);
  const failRef = React.useRef(onFailed);
  failRef.current = onFailed;
  React.useEffect(() => {
    rowsRef.current = rows;
    if (rows !== null && arrivedRef.current === null) arrivedRef.current = elapsedAt(Date.now(), startAt);
  }, [rows, startAt]);
  const still = React.useMemo(() => listAt(0, words, true), [words]);
  const mark = React.useMemo(() => wordmarkParts(texts.wordmark), [texts.wordmark]);
  // the scene box's layout is the base box: the frame's size, never the grown stage (F4)
  const onScene = React.useCallback((e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    sizeRef.current = { w: width, h: height };
    setSceneW(width);
  }, []);
  const onRoot = React.useCallback((e: LayoutChangeEvent) => {
    const { y, width } = e.nativeEvent.layout;
    setBox((b) => (b !== null && b.y === y && b.w === width ? b : { y, w: width }));
  }, []);
  const room = reduceMotion ? roomOf(slotH, box?.y ?? null) : bandRoomOf(roomOf(slotH, box?.y ?? null)); // task-572: less the band's row
  const size = listSizeOf(box?.w ?? null);
  const stillFrame = React.useMemo(() => (reduceMotion ? stillFrameOf(sceneW, stageLot) : null), [reduceMotion, sceneW, stageLot]);
  // task-572 C5: the closing runs only with the screen ready and motion on; its clock starts at its first drawn frame (D6)
  const closingOn = !reduceMotion && closing?.ready === true;
  const closeStart = React.useRef<number | null>(null);
  const skipAt = React.useRef<number | null>(null);
  const closeKind = closing?.kind ?? 'locked';
  const closeTo = slotH, rootY = box?.y ?? null, winW = win.width;

  React.useEffect(() => {
    if (reduceMotion || failed) return undefined;
    let raf = 0;
    const tick = (): void => {
      raf = 0;
      try {
        const t = skippedAt(elapsedAt(Date.now(), startAt), skipped && !reduceMotion);
        if (skipped && skipAt.current === null) skipAt.current = Date.now();
        const frame = frameOf(heldAt(t), undefined, sizeRef.current, room, stageLot);
        const alert = frame.label ? alertOf(sceneAt(t), frame.label.turn, rowsRef.current?.[frame.label.index] ?? null, arrivedRef.current) : null;
        let close: CloseView | null = null;
        if (closingOn && storyOver(t)) {
          const now = Date.now();
          if (closeStart.current === null) closeStart.current = now;
          const H0 = sizeRef.current?.h ?? 0;
          close = closeFrameOf(closeTimeOf(now, closeStart.current), closeHOf(closeTo, rootY, H0), winW, H0, closeKind);
        }
        setDrawn({
          frame, alert, list: listN > 0 ? listAt(t, words, false, listN) : [],
          word: wordAt(t, plan), starter: frame.label ? null : starterOf(t), intro: introOf(t), introH: introHOf(sizeRef.current?.h ?? 0), band: bandOf(t, CLOSE_AT, bandWords), close,
          fade: skipAt.current === null ? 1 : skipFadeOf(closeTimeOf(Date.now(), skipAt.current)),
        });
        if (!storyOver(t) || (close !== null && !close.done) || (skipAt.current !== null && skipFadeOf(closeTimeOf(Date.now(), skipAt.current)) < 1)) raf = requestAnimationFrame(tick);
      } catch (err) {
        logFrameError(err);
        setFailed(true);
        failRef.current?.();
      }
    };
    const start = (): void => { if (raf === 0) raf = requestAnimationFrame(tick); };
    const stop = (): void => { if (raf !== 0) cancelAnimationFrame(raf); raf = 0; };
    // the app may be in the background at mount: no frame until it is active
    if (AppState.currentState !== 'background') start();
    const sub = AppState.addEventListener('change', (s) => (s === 'active' ? start() : stop()));
    return () => { stop(); sub.remove(); };
  }, [reduceMotion, failed, startAt, words, room, listN, plan, bandWords, closingOn, closeTo, rootY, winW, closeKind, skipped, stageLot]);

  if (failed) return null;
  const close = reduceMotion ? null : drawn?.close ?? null;
  const f = stillFrame ?? drawn?.frame ?? null;
  const label = f?.label ?? null;
  const shown = label ? options[label.index] : undefined;
  const list = reduceMotion ? still : drawn?.list ?? [];
  // the stage keeps its base aspect box until it grows (or, under Reduce Motion, until the cover is measured); then it takes the frame's height
  const stageStyle = f && f.grow.share > 0 ? { height: f.grow.stageH } : { aspectRatio: STAGE_ASPECT };
  const stage = (
    <V testID="build-stage" className={L.stage} style={stageStyle} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <V testID="build-scene" className={L.scene} style={{ aspectRatio: STAGE_ASPECT, opacity: drawn?.fade ?? 1 }} onLayout={onScene}>
        {f && f.city.opacity > 0 ? <X testID="build-city" xml={cityXmlOf(stageLot)} viewBox={f.city.viewBox} opacity={f.city.opacity} strokeWidth={f.city.stroke} width="100%" height="100%" style={{ position: 'absolute' }} /> : null}
        {f && f.model.opacity > 0 ? (
          <X testID="build-model" xml={f.model.xml} viewBox={f.viewBox} opacity={f.model.opacity} width="100%" height="100%"
            style={{ position: 'absolute' }} />
        ) : null}
        {f ? <T testID="build-wordmark" className={L.wordmark} style={{ opacity: f.wordmark }}>{mark.lead}<T className={L.wordmarkTail}>{mark.tail}</T></T> : null}
        {f && f.bylaw.opacity > 0 ? (
          <V testID="build-bylaw-wrap" className={L.cardWrap}>
          <V testID="build-bylaw" className={L.card} style={{ opacity: f.bylaw.opacity, transform: [{ translateY: f.bylaw.y }, { scale: f.bylaw.scale }] }}>
            <V className={L.cardHead}><T className={L.cardHeadName}>{CARD.name}</T><T className={L.cardHeadPlace}>{CARD.place}</T></V>
            <V className={L.cardTrack}><V className={L.cardBar} style={{ width: f.bylaw.barWidth }} /></V>
            <V className={L.cardWindow}>
              <V style={{ transform: [{ translateY: f.bylaw.rollY }] }}>
                {CARD.roll.map((p, i) => (
                  <V key={`roll-${i}`} className={L.cardRow}><T className={L.cardId}>{p.id}</T><T className={L.cardTitle}>{p.title}</T></V>
                ))}
                {CARD.settled.map((p, i) => (
                  <V key={`settled-${i}`} className={L.cardRow}>
                    <T className={L.cardId}>{p.id}</T><T className={L.cardTitle}>{p.title}</T>
                    {tickOf(L.cardTick, f.bylaw.ticks[i]?.opacity ?? 0, f.bylaw.ticks[i]?.scale ?? 1)}
                  </V>
                ))}
              </V>
            </V>
          </V>
          </V>
        ) : null}
        {label && shown ? (
          <V testID="build-label" className={L.label} style={{ opacity: close ? close.bubble : label.opacity, transform: [{ translateY: label.y }] }}>
            <V testID="build-label-box" className={L[bubble.key]}>
              <V className={L.labelMove} style={{ opacity: label.textOpacity, transform: [{ translateY: label.textY }] }}>
                <V testID="build-label-row1" className={L.labelRow1}>
                  <V testID="build-label-badge" className={L.labelBadge} style={{ width: bubble.badge.width, height: bubble.badge.height }}>
                    <T className={L.labelBadgeText} style={{ fontSize: bubble.badge.fontSize, lineHeight: bubble.badge.lineHeight }}>{label.turn}</T>
                  </V>
                  <T testID="build-label-title" className={L.labelTitle} style={bubble.name} numberOfLines={BUILD_STAGE.label.titleLines}>{shown.title}</T>
                </V>
                <V testID="build-label-row2" className={L.labelRow2}>
                  {alertNode(drawn?.alert ?? null, texts, bubble)}
                  {wordNode(drawn?.word, bubble, big)}
                </V>
              </V>
            </V>
          </V>
        ) : null}
        {!label && drawn?.starter ? (
          <V testID="build-starter" className={L.label} style={{ opacity: drawn.starter.opacity }}>
            <V testID="build-starter-box" className={L[bubble.key]}>
              <V className={L.labelRow1}>
                <Ic as={MapPin} className={L.starterPin} />
                <T testID="build-starter-address" className={L.starterAddress} style={bubble.name} numberOfLines={1} {...CUT}>{addressRef.current}</T>
              </V>
              <V className={L.labelRow2}>
                <V className={L.alertLine}>
                  <T testID="build-starter-count" className={L.starterCount} style={bubble.num}>{drawn.starter.digits}</T>
                  <T className={L.starterUnit} style={bubble.unit}>{texts.startUnit ?? ''}</T>
                </V>
                {wordNode(drawn.word, bubble, big)}
              </V>
            </V>
          </V>
        ) : null}
        {drawn?.intro ? (
          <V testID="build-intro" className={L.introBox} style={{ opacity: drawn.intro.opacity, minHeight: drawn.introH }}>
            {/* review#10 (mock .v16-op.b :1757): the paper gradient (0.97 to 0.9 at 55 percent, then 0) as three layered fills of existing classes */}
            <V testID="build-intro-fill" className={L.introFillTop} />
            <V testID="build-intro-fill" className={L.introFillMid} />
            <V testID="build-intro-fill" className={L.introFillFoot} />
            {drawn.intro.kids.map((k, i) => {
              const move = { opacity: k.opacity, transform: [{ translateX: k.x }] };
              if (i === 0) return (
                <V key="intro-brand" testID="build-intro-brand" className={L.introBrand} style={move}>
                  <V className={L.introMark}><X xml={markXmlOf()} width="100%" height="100%" /></V>
                  <T className={L.introWord}>{mark.lead}<T className={L.wordmarkTail}>{mark.tail}</T></T>
                  <V className={L.introSep} />
                  <T className={L.introName} numberOfLines={1}>{texts.title}</T>
                </V>
              );
              const line = [null, texts.intro1, texts.intro2, a11yLabel][i] ?? '';
              const cls = [L.introLine1, L.introLine1, L.introLine2, L.introTag][i] ?? L.introTag;
              const size = [undefined, bubble.intro[0], bubble.intro[1]][i]; // the two lines take the intro sizes (no number typed: FE-05)
              return line ? <T key={`intro-${i}`} testID="build-intro-line" className={cls} style={{ ...size, ...move }}>{line}</T> : null;
            })}
          </V>
        ) : null}
      </V>
    </V>
  );
  const band = reduceMotion ? null : close ? { opacity: close.band.opacity, segs: close.band.segs, label: texts.complete ?? '' } : drawn?.band ?? null;
  const cs = closeSizeOf(win.height, win.width);
  const closingNode = close && closing ? (
    <V testID="build-closing" className={L.closeLayer} style={{ height: close.grow.h }}>
      <V testID="build-close-brand" className={L.closeBrand} style={{ opacity: close.grow.share }}>
        <V className={L.closeMark}><X xml={markXmlOf()} width="100%" height="100%" /></V>
        <T className={L.closeWord}>{mark.lead}<T className={L.wordmarkTail}>{mark.tail}</T></T>
        <T className={L.closeName} numberOfLines={1}>{texts.title}</T>
      </V>
      <T testID="build-close-ready" className={L.closeReady} style={{ opacity: close.grow.share }}>{closing.summary}</T>
      <T testID="build-close-headline" className={L.closeHead} style={{ ...cs.head, opacity: close.grow.share }}>{texts.headline ?? ''}</T>
      {closing.counts && closing.counts.length > 0 ? (
        <V testID="build-close-counts" className={L.closeCounts} style={{ opacity: close.grow.share }}>
          {closing.counts.map((c, i) => countNode(c, i, close.kind, texts, closing.lockReason, cs.num, big))}
        </V>
      ) : null}
      <Btn testID="report-open" className={L.closeOpen} onPress={closing.onOpen}><T className={L.closeOpenText}>{closing.open}</T></Btn>
      {closing.dates ? <T testID="build-close-dates" className={L.closeDates}>{closing.dates}</T> : null}
    </V>
  ) : null;
  return (
    <V testID="build-animation" className={L.root} accessible={!closingNode} accessibilityRole={closingNode ? undefined : 'image'} accessibilityLabel={closingNode ? undefined : a11yLabel} onLayout={onRoot}>
      {band ? (
        <V testID="build-band" className={L.bandRow} style={{ opacity: band.opacity }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
          <V className={L.bandSegs}>
            {band.segs.map((q, i) => (
              <V key={`seg-${i}`} testID="build-band-seg" className={L.bandSeg} style={{ flex: BAND_FLEX[i] }}><V testID="build-band-fill" className={L.bandFill} style={{ width: pctOf(q) }} /></V>
            ))}
          </V>
          {band.label ? <T testID="build-band-label" className={L.bandLabel} numberOfLines={1}>{band.label}</T> : null}
        </V>
      ) : null}
      {reduceMotion ? (
        <Scroll testID="build-still-scroll" className={L.stillScroll} style={room !== null ? { maxHeight: room } : undefined}>
          {stage}
          <V testID="build-still-list" className={L.stillList} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
            {still.map((r) => listRowOf(r, true, size))}
          </V>
        </Scroll>
      ) : stage}
      {!reduceMotion && f && listN > 0 && f.grow.listH > 0 ? (
        <V testID="build-list" className={L.listWin} style={{ height: listWinHOf(listN, f.grow.share), opacity: close ? close.list : f.grow.listOpacity }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
          <V testID="build-list-clip" className={L.listClip} style={{ height: listClipHOf(listN) }}>{list.map((r) => listRowOf(r, false, size))}</V>
        </V>
      ) : null}
      {closingNode}
    </V>
  );
}
