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
import { useCallback, useMemo, useRef, useState } from 'react';
import { LayoutAnimation, useWindowDimensions, type LayoutChangeEvent } from 'react-native';
import { cardGradientXml, reportSizing, shellStylesOf, type CardCategory, type ReportSizing, type Size } from '@/lib/reportSizing';
import type { PageView } from '@/components/surfaces/ReportBinding';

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
};

export function useReportShell(view: PageView | null, tracked: boolean | null = null, motion: { on: boolean; settled: boolean } | null = null): ReportShell {
  const win = useWindowDimensions();
  const [slot, setSlot] = useState<Size | null>(null);
  const onLayout = useCallback((e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    setSlot((s) => (s !== null && s.w === width && s.h === height ? s : { w: width, h: height }));
  }, []);
  const shownOption = useMemo(() => shownOptionOf(view), [view]);
  const category = cardCategoryOf(view, shownOption);
  const reduceMotion = motion !== null && motion.settled ? motion.on : null;
  const sizing = useMemo(() => reportSizing({ slot, window: { w: win.width, h: win.height }, fontScale: win.fontScale, reduceMotion }), [slot, win.width, win.height, win.fontScale, reduceMotion]);
  const styles = useMemo(() => shellStylesOf(sizing, category), [sizing, category]);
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
  return { sizing, styles, data, onLayout, shownOption, category, fade };
}
