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
import * as React from 'react';
import { ActivityIndicator, AppState, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Line as SvgLine, Polygon as SvgPolygon, SvgXml } from 'react-native-svg';
import { Button } from '@/vendor/rnr/components/ui/button';
import { Input } from '@/vendor/rnr/components/ui/input';
import { Text } from '@/vendor/rnr/components/ui/text';
import { BUILD_STAGE_LAYOUT as L } from '@/constants/reportPage';
import {
  cityXmlOf, counterAt, coverCellsOf, elapsedAt, frameOf, markXmlOf, STAGE_ASPECT, STILL_FRAME, storyOver, THUMB_ASPECT, thumbXmls, TICK_XML,
  type CounterView, type StageFrame, type StoryRow,
} from '@/lib/buildFrame';

// The eleven REPORT parts (mapping.mobile.REPORT). The stage draws View, Text and SvgXml; ScrollView, Button, Input, ActivityIndicator, SafeAreaView,
// Svg, SvgPolygon and SvgLine are listed because the table's keys must equal the mapping (C-8m), not because the stage draws them.
export const COMPONENTS = { ScrollView, View, Text, Button, Input, ActivityIndicator, SafeAreaView, Svg, SvgPolygon, SvgLine, SvgXml };
const V = COMPONENTS['View'];
const T = COMPONENTS['Text'];
const X = COMPONENTS['SvgXml'];

export type StoryOption = { label: string; title: string };
export type StoryPair = { id: string; title: string };
/** The stage's words, all from content or the page: the report name and its mark, the address, the Max build words, and the two waiting words. */
export type BuildAnimationTexts = { title: string; tm: string; wordmark: string; address: string; max: string; finding: string; notEvaluated: string };
export type BuildAnimationProps = {
  /** The pick mark (ms since the epoch): the story's time zero. */
  startAt: number;
  reduceMotion: boolean;
  options: readonly StoryOption[];
  bylaws: { roll: readonly StoryPair[]; settled: readonly StoryPair[] };
  /** One row per option once the page is in; null while it is out. */
  rows: readonly StoryRow[] | null;
  texts: BuildAnimationTexts;
  /** The stage's one screen-reader label, given by the host (its wording is the host's, not this component's). */
  a11yLabel?: string;
};

type Drawn = { frame: StageFrame; counter: CounterView | null };
const logFrameError = (err: unknown): void => {
  // the message only, never the error object (the ErrorBoundary form: no lot data reaches the log)
  console.error('[BuildAnimation]', err instanceof Error ? err.message : String(err));
};

/** The counter under the option label (a plain function, so every element still comes through the table). */
function counterOf(view: CounterView | null, texts: BuildAnimationTexts, unit: string | null): React.ReactNode {
  if (view === null) return null;
  if (view.kind === 'rest') return <T className={L.labelMax}>{texts.max} <T className={L.labelFigure}>{view.text}</T>{unit ? ` ${unit}` : ''}</T>;
  if (view.kind === 'notEvaluated') return <T className={L.labelMax}>{texts.max} {texts.notEvaluated}</T>;
  return (
    <V className={L.labelText}>
      <T className={L.labelMax}>{texts.finding}</T>
      <T className={L.labelFigure}>{view.digits}</T>
    </V>
  );
}

export function BuildAnimation({ startAt, reduceMotion, options, bylaws, rows, texts, a11yLabel }: BuildAnimationProps) {
  const [drawn, setDrawn] = React.useState<Drawn | null>(null);
  const [failed, setFailed] = React.useState(false);
  const rowsRef = React.useRef(rows);
  const arrivedRef = React.useRef<number | null>(null);
  React.useEffect(() => {
    rowsRef.current = rows;
    if (rows !== null && arrivedRef.current === null) arrivedRef.current = elapsedAt(Date.now(), startAt);
  }, [rows, startAt]);
  const card = React.useMemo(() => ({ roll: bylaws.roll.length, settled: bylaws.settled.length }), [bylaws]);
  const cells = React.useMemo(() => coverCellsOf(rows), [rows]);

  React.useEffect(() => {
    if (reduceMotion || failed) return undefined;
    let raf = 0;
    const tick = (): void => {
      raf = 0;
      try {
        const t = elapsedAt(Date.now(), startAt);
        const frame = frameOf(t, card);
        const counter = frame.label ? counterAt(t, frame.label.turn, rowsRef.current?.[frame.label.index] ?? null, arrivedRef.current) : null;
        setDrawn({ frame, counter });
        if (!storyOver(t)) raf = requestAnimationFrame(tick);
      } catch (err) {
        logFrameError(err);
        setFailed(true);
      }
    };
    const start = (): void => { if (raf === 0) raf = requestAnimationFrame(tick); };
    const stop = (): void => { if (raf !== 0) cancelAnimationFrame(raf); raf = 0; };
    start();
    const sub = AppState.addEventListener('change', (s) => (s === 'active' ? start() : stop()));
    return () => { stop(); sub.remove(); };
  }, [reduceMotion, failed, startAt, card]);

  if (failed) return null;
  const f = reduceMotion ? STILL_FRAME : drawn?.frame ?? null;
  const label = f?.label ?? null;
  const shown = label ? options[label.index] : undefined;
  const unit = label ? rows?.[label.index]?.unit ?? null : null;
  return (
    <V testID="build-animation" className={L.stage} style={{ aspectRatio: STAGE_ASPECT }} accessible accessibilityRole="image" accessibilityLabel={a11yLabel}>
      {f ? (
        <V className={L.layer} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
          {f.city.opacity > 0 ? <X testID="build-city" xml={cityXmlOf()} viewBox={f.city.viewBox} opacity={f.city.opacity} width="100%" height="100%" style={{ position: 'absolute' }} /> : null}
          {f.model.opacity > 0 ? <X testID="build-model" xml={f.model.xml} viewBox={f.viewBox} opacity={f.model.opacity} width="100%" height="100%" style={{ position: 'absolute' }} /> : null}
          <T className={L.wordmark} style={{ opacity: f.wordmark }}>{texts.wordmark}</T>
          {f.bylaw.opacity > 0 ? (
            <V testID="build-bylaw" className={L.card} style={{ opacity: f.bylaw.opacity, transform: [{ translateY: f.bylaw.y }, { scale: f.bylaw.scale }] }}>
              <V className={L.cardTrack}><V className={L.cardBar} style={{ width: f.bylaw.barWidth }} /></V>
              <V className={L.cardWindow}>
                <V style={{ transform: [{ translateY: f.bylaw.rollY }] }}>
                  {bylaws.roll.map((p, i) => (
                    <V key={`roll-${i}`} className={L.cardRow}><T className={L.cardId}>{p.id}</T><T className={L.cardTitle}>{p.title}</T></V>
                  ))}
                  {bylaws.settled.map((p, i) => (
                    <V key={`settled-${i}`} className={L.cardRow}>
                      <T className={L.cardId}>{p.id}</T><T className={L.cardTitle}>{p.title}</T>
                      <V className={L.cardTick} style={{ opacity: f.bylaw.ticks[i]?.opacity ?? 0, transform: [{ scale: f.bylaw.ticks[i]?.scale ?? 1 }] }}>
                        <X xml={TICK_XML} width="100%" height="100%" />
                      </V>
                    </V>
                  ))}
                </V>
              </V>
            </V>
          ) : null}
          {label && shown ? (
            <V testID="build-label" className={L.label} style={{ opacity: label.opacity, transform: [{ translateY: label.y }] }}>
              <V className={L.labelText} style={{ opacity: label.textOpacity, transform: [{ translateY: label.textY }] }}>
                <T className={L.labelOption}>{shown.label}</T>
                <T className={L.labelTitle}>{shown.title}</T>
                {counterOf(drawn?.counter ?? null, texts, unit)}
              </V>
            </V>
          ) : null}
          {f.cover.opacity > 0 ? (
            <V testID="build-cover" className={L.cover} style={{ opacity: f.cover.card.opacity, transform: [{ translateY: f.cover.card.y }, { scale: f.cover.card.scale }] }}>
              <V style={{ opacity: f.cover.heads.opacity, transform: [{ translateY: f.cover.heads.y }] }}>
                <T className={L.coverWordmark}>{texts.wordmark}</T>
                <V className={L.coverHead}>
                  <V className={L.coverMark}><X xml={markXmlOf()} width="100%" height="100%" /></V>
                  <T className={L.coverTitle}>{texts.title}{texts.tm}</T>
                </V>
                <T className={L.coverAddress}>{texts.address}</T>
              </V>
              <V className={L.cells}>
                {options.map((o, i) => {
                  const m = f.cover.cells[i];
                  const c = cells[i];
                  return (
                    <V key={`cell-${o.label}`} testID="build-cell" className={L.cell} style={{ opacity: m?.opacity ?? 1, transform: [{ translateY: m?.y ?? 0 }, { scale: m?.scale ?? 1 }] }}>
                      <V className={L.cellThumb} style={{ aspectRatio: THUMB_ASPECT }}><X xml={thumbXmls()[i] ?? ''} width="100%" height="100%" /></V>
                      <V style={{ opacity: m?.caption ?? 1 }}>
                        <T className={L.cellOption}>{o.label}</T>
                        <T className={L.cellTitle}>{o.title}</T>
                        {c?.kind === 'value' ? (
                          <T className={L.cellMax}>{texts.max} <T className={L.cellFigure}>{c.text}</T>{c.unit ? ` ${c.unit}` : ''}</T>
                        ) : (
                          <T className={L.cellPending}>{c?.kind === 'notEvaluated' ? texts.notEvaluated : texts.finding}</T>
                        )}
                      </V>
                    </V>
                  );
                })}
              </V>
            </V>
          ) : null}
        </V>
      ) : null}
    </V>
  );
}
