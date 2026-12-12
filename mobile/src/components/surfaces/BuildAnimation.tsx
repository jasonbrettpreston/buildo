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
import * as React from 'react';
import { ActivityIndicator, AppState, ScrollView, View, type LayoutChangeEvent } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Line as SvgLine, Polygon as SvgPolygon, SvgXml } from 'react-native-svg';
// task-485 (MF-130; RR-0922 (3); orchestrator decision 2026-12-10 "task-485 Files line, BuildAnimation.tsx", basis RR-0570): + expo-image's Image, listed only.
import { Image } from 'expo-image';
import { Button } from '@/vendor/rnr/components/ui/button';
import { Icon } from '@/vendor/rnr/components/ui/icon';
import { Input } from '@/vendor/rnr/components/ui/input';
import { Text } from '@/vendor/rnr/components/ui/text';
import { BUILD_STAGE } from '@/constants/buildAnimation';
import { BUILD_STAGE_LAYOUT as L, REPORT_GLANCE as GLANCE } from '@/constants/reportPage';
import {
  alertOf, CARD, cityXmlOf, coverCellsOf, coverMeasureOf, elapsedAt, frameOf, listAt, listSizeOf, markXmlOf, roomOf, STAGE_ASPECT, stillFrameOf, storyOver,
  thumbXmls, TICK_XML, wordmarkParts, type AlertView, type CoverMeasure, type ListRow, type ListWords, type StageFrame, type StoryRow,
} from '@/lib/buildFrame';
import { sceneAt } from '@/lib/buildScene';

// The thirteen REPORT parts (mapping.mobile.REPORT). The stage draws View, Text, SvgXml and ActivityIndicator; ScrollView, Button, Input, SafeAreaView,
// Svg, SvgPolygon, SvgLine, Icon and Image are listed because the table's keys must equal the mapping (C-8m), not because the stage draws them.
// task-485 (dated 2026-12-10): + Image (the option pictures, RR-0922 (3)); prior text: "The twelve REPORT parts", the list ending at Icon.
export const COMPONENTS = { ScrollView, View, Text, Button, Input, ActivityIndicator, SafeAreaView, Svg, SvgPolygon, SvgLine, SvgXml, Icon, Image };
const V = COMPONENTS['View'];
const T = COMPONENTS['Text'];
const X = COMPONENTS['SvgXml'];
const Spin = COMPONENTS['ActivityIndicator'];
const Scroll = COMPONENTS['ScrollView'];

export type StoryOption = { label: string; title: string };
/** The stage's words, all content or the page: the report name and its mark, the address, the Max Build words, the unit, the waiting word.
 *  task-510: coverMax, the cover's "Max build:" (the page's word). */
export type BuildAnimationTexts = {
  title: string; tm: string; wordmark: string; address: string; max: string; coverMax: string; achieved: string; unit: string; loading: string; notEvaluated: string;
};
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
};

type Drawn = { frame: StageFrame; alert: AlertView | null; list: ListRow[] };
const logFrameError = (err: unknown): void => {
  // the message only, never the error object (the ErrorBoundary form: no lot data reaches the log)
  console.error('[BuildAnimation]', err instanceof Error ? err.message : String(err));
};

/** The tick of the alert or of a list row (a plain function, so every element still comes through the table). */
function tickOf(cls: string, opacity: number, scale: number): React.ReactNode {
  return <V className={cls} style={{ opacity, transform: [{ scale }] }}><X xml={TICK_XML} width="100%" height="100%" /></V>;
}
/** The Max Build alert under the option name: the rolling digits, or the tick and Achieved in the form fixed at the landing. */
function alertNode(view: AlertView | null, texts: BuildAnimationTexts): React.ReactNode {
  if (view === null) return null;
  let line: React.ReactNode;
  if (view.kind === 'rolling') line = <V className={L.alertLine}><T className={L.alertNumber}>{view.digits}</T><T className={L.alertSmall}>{texts.unit}</T></V>;
  else if (view.form === 'number') {
    line = <V className={L.alertLine}><T className={L.alertNumber}>{view.text}</T><T className={L.alertSmall}>{view.unit ?? texts.unit}</T>
      {tickOf(L.alertTick, view.tick.opacity, view.tick.scale)}<T className={L.alertSmall} style={{ opacity: view.word }}>{texts.achieved}</T></V>;
  } else {
    line = <V className={L.alertLine}>{tickOf(L.alertTickHd, view.tick.opacity, view.tick.scale)}<T className={view.form === 'late' ? L.alertLate : L.alertNone} style={{ opacity: view.word }}>{texts.achieved}</T></V>;
  }
  return (
    <V testID="build-alert" className={L.alert} style={{ opacity: view.opacity, transform: [{ translateY: view.y }] }}>
      <T className={L.alertLabel}>{texts.max}</T>
      {line}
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

export function BuildAnimation({ startAt, reduceMotion, options, rows, texts, words, a11yLabel, onFailed, slotH = null }: BuildAnimationProps) {
  const [drawn, setDrawn] = React.useState<Drawn | null>(null);
  // task-510: this root's measured top and width, and the cover's laid-out height (state: a new measure draws a new frame)
  const [box, setBox] = React.useState<{ y: number; w: number } | null>(null);
  // task-550: the cover's measure and its re-measure count (coverMeasureOf: the fit's passes, then fixed); the scene's measured width (the stage width)
  const [measure, setMeasure] = React.useState<CoverMeasure | null>(null);
  const coverH = measure?.h ?? null;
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
  const cells = React.useMemo(() => coverCellsOf(rows), [rows]);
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
  const onCover = React.useCallback((e: LayoutChangeEvent) => { const h = e.nativeEvent.layout.height; setMeasure((m) => coverMeasureOf(m, h)); }, []);
  const room = roomOf(slotH, box?.y ?? null);
  const size = listSizeOf(box?.w ?? null);
  const stillFrame = React.useMemo(() => (reduceMotion ? stillFrameOf(sceneW, coverH) : null), [reduceMotion, sceneW, coverH]);

  React.useEffect(() => {
    if (reduceMotion || failed) return undefined;
    let raf = 0;
    const tick = (): void => {
      raf = 0;
      try {
        const t = elapsedAt(Date.now(), startAt);
        const frame = frameOf(t, undefined, sizeRef.current, room, coverH);
        const alert = frame.label ? alertOf(sceneAt(t), frame.label.turn, rowsRef.current?.[frame.label.index] ?? null, arrivedRef.current) : null;
        setDrawn({ frame, alert, list: listAt(t, words) });
        if (!storyOver(t)) raf = requestAnimationFrame(tick);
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
  }, [reduceMotion, failed, startAt, words, room, coverH]);

  if (failed) return null;
  const f = stillFrame ?? drawn?.frame ?? null;
  const label = f?.label ?? null;
  const shown = label ? options[label.index] : undefined;
  const list = reduceMotion ? still : drawn?.list ?? [];
  // the stage keeps its base aspect box until it grows (or, under Reduce Motion, until the cover is measured); then it takes the frame's height
  const stageStyle = f && f.grow.share > 0 ? { height: f.grow.stageH } : { aspectRatio: STAGE_ASPECT };
  const stage = (
    <V testID="build-stage" className={L.stage} style={stageStyle} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <V testID="build-scene" className={L.scene} style={{ aspectRatio: STAGE_ASPECT }} onLayout={onScene}>
        {f && f.city.opacity > 0 ? <X testID="build-city" xml={cityXmlOf()} viewBox={f.city.viewBox} opacity={f.city.opacity} strokeWidth={f.city.stroke} width="100%" height="100%" style={{ position: 'absolute' }} /> : null}
        {f && f.model.opacity > 0 ? (
          <X testID="build-model" xml={f.model.xml} viewBox={f.viewBox} opacity={f.model.opacity} width="100%" height="100%"
            style={{ position: 'absolute', transform: [{ translateX: f.model.flip.x }, { translateY: f.model.flip.y }, { scale: f.model.flip.scale }] }} />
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
          <V testID="build-label" className={L.label} style={{ opacity: label.opacity, transform: [{ translateY: label.y }] }}>
            <V testID="build-label-box" className={L.labelText}>
              <V className={L.labelMove} style={{ opacity: label.textOpacity, transform: [{ translateY: label.textY }] }}>
                <T className={L.labelOption}>{shown.label}</T>
                <T testID="build-label-title" className={L.labelTitle} numberOfLines={BUILD_STAGE.label.titleLines}>{shown.title}</T>
                {alertNode(drawn?.alert ?? null, texts)}
              </V>
            </V>
          </V>
        ) : null}
      </V>
      {f && f.cover.opacity > 0 ? (
        <V className={L.coverLayer}>
          <V testID="build-cover" className={L.loadCover} onLayout={onCover}
            style={{ width: f.cover.w, opacity: f.cover.card.opacity, transform: [{ translateY: f.cover.card.y }, { scale: f.cover.card.scale }] }}>
            <T testID="build-cover-wordmark" className={L.loadWordmark} style={{ opacity: f.cover.heads.opacity, transform: [{ translateY: f.cover.heads.y }] }}>
              {mark.lead}<T className={L.wordmarkTail}>{mark.tail}</T>
            </T>
            <V testID="build-cover-head" className={L.loadHead} style={{ opacity: f.cover.heads.opacity, transform: [{ translateY: f.cover.heads.y }] }}>
              <T testID="build-cover-title" className={L.loadTitle} style={{ fontSize: f.cover.title.size, lineHeight: f.cover.title.line }}>
                <V testID="build-cover-mark" className={L.loadMark} aria-hidden
                  style={{ width: f.cover.title.mark, height: f.cover.title.mark, marginRight: f.cover.title.gap, transform: [{ translateY: f.cover.title.drop }] }}>
                  <X xml={markXmlOf()} width="100%" height="100%" />
                </V>
                {texts.title}<T>{texts.tm}</T>
              </T>
            </V>
            {texts.address ? (
              <T testID="build-cover-address" className={L.loadAddress} style={{ opacity: f.cover.heads.opacity, transform: [{ translateY: f.cover.heads.y }] }}>{texts.address}</T>
            ) : null}
            <V testID="build-cover-list" className={L.loadGrid}>
              {options.map((o, i) => {
                const m = f.cover.cells[i];
                const c = cells[i];
                const cap = { opacity: m?.caption ?? 1 };
                return (
                  <V key={`cell-${o.label}`} testID="build-cell" className={L.loadItem} style={{ opacity: m?.opacity ?? 1, transform: [{ translateY: m?.y ?? 0 }, { scale: m?.scale ?? 1 }] }}>
                    <V testID="build-cell-thumb" className={L.cellThumb}><X xml={thumbXmls(f.cover.thumbScale)[i] ?? ''} width="100%" height="100%" /></V>
                    <V testID="build-cell-text" className={L.loadText}>
                      <T testID="build-cell-label" className={L.glanceLabel} style={cap}>{o.label}</T>
                      <T testID="build-cell-title" className={L.loadOptionTitle} style={cap} numberOfLines={GLANCE.titleLines}>{o.title}</T>
                      <T testID="build-cell-max" className={L.glanceMax} style={cap}>{texts.coverMax}</T>
                      <V testID="build-cell-value" className={L.glanceValueRow} style={cap}>
                        {c?.kind === 'value' ? <T className={L.glanceValue}>{c.text}</T> : <T className={L.coverPending}>{c?.kind === 'notEvaluated' ? texts.notEvaluated : texts.loading}</T>}
                        {c?.kind === 'value' && c.unit ? <T className={L.glanceValue}>{c.unit}</T> : null}
                      </V>
                    </V>
                  </V>
                );
              })}
            </V>
          </V>
        </V>
      ) : null}
    </V>
  );
  return (
    <V testID="build-animation" className={L.root} accessible accessibilityRole="image" accessibilityLabel={a11yLabel} onLayout={onRoot}>
      {reduceMotion ? (
        <Scroll testID="build-still-scroll" className={L.stillScroll} style={room !== null ? { maxHeight: room } : undefined}>
          {stage}
          <V testID="build-still-list" className={L.stillList} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
            {still.map((r) => listRowOf(r, true, size))}
          </V>
        </Scroll>
      ) : stage}
      {!reduceMotion && f && f.grow.listH > 0 ? (
        <V testID="build-list" className={L.listWin} style={{ height: f.grow.listH, opacity: f.grow.listOpacity }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
          <V className={L.listClip}>{list.map((r) => listRowOf(r, false, size))}</V>
        </V>
      ) : null}
    </V>
  );
}
