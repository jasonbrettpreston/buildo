// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md §11b.2 and its dated note 2026-11-10 item (5) (component names have one home,
//            bindings.json mapping.<platform>.<archetype>; the mobile table shape is MF-35's lock edit), §11b.4 (React Native Reusables, vendored),
//            docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-31 (C-8 mobile half, C-9 mobile), FE-32 (contract paths), FE-33.
//
// MF-35 · the mobile binding (render half), shared by the mobile archetypes (P35-D10 a). It turns a props tree (SearchBinding.tsx) into the
// library parts. It renders ONLY through the COMPONENTS table below, whose keys equal bindings.json mapping.mobile.SEARCH and whose values are
// (MF-53, dated 2026-11-11: the table is the union of mapping.mobile.SEARCH and mapping.mobile.LIST; LIST adds react-native-maps' own MapView,
// Polygon and Marker for S-071's `render.projection: map`, configured by props, no hand-built part; the action `back` leaves the page)
// imported library parts (the vendored Reusables, React Native core layout, safe-area): the FE-31 C-8 mobile half reads this literal by AST.
// It has no layout, style or text of its own. It resolves refs (content, contract paths, derived names), `{text, vars}` templates (a 0 is "0",
// never dropped) and action data (the screen's callbacks). An unmapped component, icon, content key or action throws: the screen's ErrorBoundary
// reports it; nothing is skipped silently. React keys come from the tree's `key` props, never from an array index.
// MF-48 (Spec 126 §11b.2 dated note 2026-11-11, D-2 a and D-4 a): the same renderer also renders REPORT trees (ReportBinding.tsx), whose parts are a
// subset of this table (bindings.json mapping.mobile.REPORT), so the table is unchanged. A REPORT tree's texts are `part` refs into the page view
// built by MF-57's core (pageViewOf): this file only looks a ref up (section id, part index, role must match; an ad section's value or
// disclosure) and throws on anything else. The REPORT actions carry their arguments as data and each has its own case; there is no default.
import * as React from 'react';
import { ActivityIndicator, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MapView, { Marker, Polygon } from 'react-native-maps';
// task-492 C2 (MF-111; RR-0708, the orchestrator's reading of "yes to all."): + SvgXml, react-native-svg's own xml part, on the REPORT list for the
// loading animation's engine strings (BuildAnimation.tsx draws them); the table stays the union of mapping.mobile SEARCH, REPORT and LIST.
import Svg, { Line as SvgLine, Polygon as SvgPolygon, SvgXml } from 'react-native-svg';
// task-485 (MF-130; RR-0922 (3), "3y": the phone draws pictures with the Expo image component): + Image, expo-image's own part, on the REPORT list for the
// option's main picture and its tiles; cssInterop gives it the className the other parts take (the vendored Icon's form, icon.tsx). Prior table ended at SvgXml.
import { Image } from 'expo-image';
import { cssInterop } from 'nativewind';
import { AlertTriangle, ArrowRight, Ban, Check, ChevronDown, ChevronLeft, ChevronRight, Clock, Heart, Info, Lock, MapPin, Minus, Plus, RefreshCw, Search, Settings, Trash2, User, X } from 'lucide-react-native';
import { Alert, AlertDescription } from '@/vendor/rnr/components/ui/alert';
import { Button } from '@/vendor/rnr/components/ui/button';
import { Icon } from '@/vendor/rnr/components/ui/icon';
import { Input } from '@/vendor/rnr/components/ui/input';
import { Text } from '@/vendor/rnr/components/ui/text';
import { SCROLL_THROTTLE_MS } from '@/lib/reportSizing';

cssInterop(Image, { className: 'style' });
export const COMPONENTS = { SafeAreaView, ScrollView, View, Text, Input, Button, Alert, AlertDescription, Icon, ActivityIndicator, MapView, Polygon, Marker, Svg, SvgPolygon, SvgLine, SvgXml, Image };
/** The closed icon table (plan v3 §2.2). task-269 (PLAN-269-v6 M3; RR-0535 "Q0 A Q1 A Q2 A", MORNING-DECISIONS.md:2761): + ChevronRight (the Tracked Lots row) and Trash2 (Remove). */
/** task-480 commit 6 (dated 2026-12-01; RR-0575, MORNING-DECISIONS.md:2969, clock icon yes): + Clock (the recent search rows of the search page). */
/** MF-106 (task-484 commit 5, fold 10; RR-0641, RR-0652, RR-0661 A1): + Heart (the favourite heart on the report's option frame). */
// task-521 (MF-126; Question 1 PENDING, RR-0575 form): + ChevronDown, the report bar's chevron beside the address (v3 :1079); a no removes it.
/** task-556 (MF-144; the phone report mock v24 question form, its − and + stepper buttons): + Minus and Plus (Fewer storeys and More storeys). */
// task-565 (MF-153 C4; plan M5: the one added icon): + Settings after Info, the report bar's gear.
export const ICONS = { Search, MapPin, AlertTriangle, RefreshCw, Lock, Ban, User, Check, ArrowRight, X, ChevronLeft, Info, Settings, ChevronRight, Trash2, Clock, Heart, ChevronDown, Minus, Plus };

type Json = Record<string, unknown>;
export type SurfaceActions = {
  change_input: (text: string) => void;
  set_input: (value: string) => void;
  retry: () => void;
  select: (parcelId: string) => void;
  push: (route: string) => void;
  /** MF-53: leave the page (the map page's clear button). */
  back: () => void;
  /** MF-46 follow-up (dated 2026-11-12): open Help & Support in the browser with a topic and a value (mobile/src/lib/maxbldHelp.ts). A host
   * that renders no help link need not pass it; a tree naming it there throws (the `in` guard). */
  open_help?: (topic: string, q: string) => void;
  /** task-465 (McFixV2.1; RR-0483 "your typed search does not execute until you press enter"; Spec 126 §11b dated note 2026-11-25): the Enter key of
   *  the search field (onSubmitEditing) runs the typed search. Optional like open_help: a host without a search field need not pass it. */
  submit?: () => void;
  /** task-271 (PLAN-271-v2 M8; RR-0525 "3 yes", MORNING-DECISIONS.md:2718): the Account and front-door actions. Optional like open_help: a host that
   *  draws none of them need not pass them; a tree naming one the host did not pass throws (the `in` guard). */
  sign_out?: () => void;
  delete_account?: () => void;
  keep_account?: () => void;
  open_page?: (page: 'help' | 'terms' | 'privacy') => void;
  /** task-269 (PLAN-269-v6 M3; RR-0535, MORNING-DECISIONS.md:2761): the Tracked Lots actions (Manage and Done, Remove one lot, Dismiss the notice) and the
   *  report's Track this lot. Optional like open_help: a host that draws none of them need not pass them; a tree naming one the host did not pass throws. */
  toggle_manage?: () => void;
  remove_lot?: (parcelId: string) => void;
  dismiss_notice?: () => void;
  save_lot?: () => void;
  /** task-565 (MF-153 C3; plan 5.2, D3): the lot heart while tracked and the toast's Undo: stop tracking this lot (DELETE). Optional like save_lot. */
  undo_track?: () => void;
  /** task-565 (MF-153 C4; plan 5.3): the bar's gear opens the settings sheet; its X, the scrim and Back close it; the Units segment sets the unit. */
  open_settings?: () => void;
  close_settings?: () => void;
  set_units?: (units: 'imperial' | 'metric') => void;
  /** task-565 (MF-153 C5; plan 5.6): the (i) after the bubble's cost label opens or closes the one-line cost note. */
  toggle_cost_note?: () => void;
  /** MF-106 (task-484 commit 5, fold 10): the report's favourite heart, with the option section id. Optional like save_lot: a host that draws no heart need not
   *  pass it; a tree naming it there throws (the `in` guard). */
  heart?: (option: string) => void;
  /** task-572 C6 (MF-159; PLAN-572-v2 2.5): the loading story's Skip pill (ends the story at once and goes to the closing). Optional like heart: a host
   *  that draws no Skip need not pass it; a tree naming it there throws (the `in` guard). No existing action means end the story here. */
  skip?: () => void;
};
/** MF-48: the REPORT callbacks (ReportPageHost.tsx holds the UI state they change). */
export type ReportActions = {
  toggle_panel: (option: string, panel: 'size' | 'cost') => void;
  toggle_how: (option: string) => void;
  /** task-520 (MF-125; FE-45): a By-laws that apply chip: the option and the category it shows (all for every group). */
  select_chip: (option: string, category: string) => void;
  open_sheet: () => void;
  close_sheet: () => void;
  /** MF-83 (FE-43): the See details sheet's close (swipe, backdrop, Android Back): every panel and How? closes. */
  close_detail: () => void;
  /** task-521 (MF-126): the phone options sheet, opened by the bar's address and closed by Close, a swipe down, the backdrop or Android Back. */
  open_options: () => void;
  close_options: () => void;
  /** MF-48 Stage B: the error state's Retry (refetch) and the screen's Back (the same action names and cases as SEARCH and LIST). */
  retry: () => void;
  back: () => void;
  /** task-485 (MF-130; fe.54): a picture of this option failed to load; the host drops it (the Image, its caption and its tiles). task-525 (MF-135): with a
   *  slide id, the failed picture is that gallery slide's (the host drops the slide, never the option's main picture); with a blueprint asset id too, that
   *  blueprint of the slide's sheet. */
  picture_failed: (option: string, slide?: string, blueprint?: string) => void;
  /** task-525 (MF-135; FE-45 device state): show this gallery slide of the option (its id, the brief GAL.i); with blueprint, also open its blueprint sheet. */
  select_slide: (option: string, slide: string, blueprint: boolean) => void;
  /** task-556 (MF-144, PLAN-556-v5 section 3.6): the house details form: the typed footprint text, Fewer storeys and More storeys (by index), a basement
   *  choice, Add details. Optional like heart: a host that draws no house details form need not pass them; a tree naming one the host did not pass throws. */
  house_footprint?: (text: string) => void;
  house_fewer?: () => void;
  house_more?: () => void;
  house_basement?: (value: 'none' | 'unfinished' | 'finished') => void;
  house_submit?: () => void;
  /** task-578 (MF-165 P4; Design ruling E8): the category chip press, by category id (the host opens it, chooseOption); the scroll offset of a strip and the
   *  layout of a strip part (id the strip, value the part), each a plain number. Optional like heart: a tree naming one the host did not pass throws. */
  open_category?: (category: string) => void;
  strip_scroll?: (strip: string, x: number) => void;
  strip_layout?: (strip: string, part: string, x: number, w: number) => void;
  /** task-578 P5: a live rail chip opens its target (the chip key and the option id); a locked rail chip shows its lock note. Optional like heart. */
  open_rail?: (chip: string, option: string) => void;
  rail_lock?: (chip: string) => void;
};
type ScrollEvt = { nativeEvent: { contentOffset: { x: number } } };
type LayoutEvt = { nativeEvent: { layout: { x: number; width: number } } };
export type SurfaceTree = { component: string; props: Json; children: unknown[] };
/** MF-48: the page view a `part` ref is looked up in (MF-57 pageViewOf; only what the lookup reads). */
type PageData = { sections: { id: string; ad?: Json; parts: { role: string; text: string }[] }[] };
type Ctx = { content: Record<string, string>; data: { contract: Json; derived: Json; page?: PageData }; actions: SurfaceActions | ReportActions };
// OUTPUT fold CR LOW-3: the actions prop is the union of the two sets on purpose; a tree naming an action the screen did not pass fails at run time
// (the `in` guard in action()), as MF-35's unknown-action plant pins.
type AllActions = SurfaceActions & ReportActions;

const isObj = (v: unknown): v is Json => typeof v === 'object' && v !== null && !Array.isArray(v);
const walk = (root: unknown, segs: string[]): unknown => {
  let v = root;
  for (const s of segs) v = isObj(v) || Array.isArray(v) ? (v as Json)[s] : undefined;
  return v;
};

/** A ref or template → its value; anything else is returned as is. */
export function resolveValue(v: unknown, ctx: Ctx): unknown {
  if (!isObj(v)) return v;
  const keys = Object.keys(v);
  if (keys.length === 1 && keys[0] === 'content') {
    const k = v.content as string;
    if (!Object.hasOwn(ctx.content, k)) throw new Error(`SurfaceRenderer: unknown content key "${k}"`);
    return ctx.content[k];
  }
  if (keys.length === 1 && (keys[0] === 'contract' || keys[0] === 'derived')) {
    const found = walk(keys[0] === 'contract' ? ctx.data.contract : ctx.data.derived, String(v[keys[0]]).split('.'));
    // OUTPUT fold LOW: a ref that resolves to nothing is a gap, never rendered as ''; a null value (a field sent as null) is allowed.
    if (found === undefined) throw new Error(`SurfaceRenderer: unresolved ref ${JSON.stringify(v)}`);
    return found;
  }
  if (keys.length === 1 && keys[0] === 'part') return partText(String(v.part), ctx);
  if (keys.every((k) => k === 'text' || k === 'vars') && 'text' in v && 'vars' in v && isObj(v.vars)) {
    const vars = v.vars;
    return String(resolveValue(v.text, ctx)).replace(/\{(\w+)\}/g, (m, name: string) => (Object.hasOwn(vars, name) ? String(resolveValue(vars[name], ctx) ?? '') : m));
  }
  return v;
}

const PART_ID = /^[A-Za-z_][A-Za-z0-9_]*$/;
const PART_INDEX = /^(0|[1-9][0-9]*)$/;
const AD_ROLES = ['value', 'disclosure'];
/** MF-48 · a `part` ref → its text: `<section id>.<part index>.<role>` or `<section id>.ad.<value|disclosure>`. Anything else throws. */
function partText(ref: string, ctx: Ctx): unknown {
  const [id = '', at = '', ...rest] = ref.split('.');
  const role = rest.join('.');
  const fail = (): never => { throw new Error(`SurfaceRenderer: unresolved ref ${JSON.stringify({ part: ref })}`); };
  const s = PART_ID.test(id) ? ctx.data.page?.sections.find((x) => x.id === id) : undefined;
  if (!s) return fail();
  if (at === 'ad') return s.ad && AD_ROLES.includes(role) && typeof s.ad[role] === 'string' ? s.ad[role] : fail();
  const p = PART_INDEX.test(at) ? (s.parts as unknown as Record<string, { role: string; text: string } | undefined>)[at] : undefined;
  return p && p.role === role ? p.text : fail();
}

const action = (a: Json, ctx: Ctx): ((arg?: unknown) => void) => {
  const name = a.action as keyof AllActions;
  if (!(name in ctx.actions)) throw new Error(`SurfaceRenderer: unknown action "${String(a.action)}"`);
  const act = ctx.actions as AllActions;
  switch (name) {
    case 'change_input':
      return (text) => act.change_input(String(text));
    case 'set_input':
      return () => act.set_input(String(resolveValue(a.value, ctx)));
    case 'select':
      return () => act.select(String(resolveValue(a.parcelId, ctx)));
    case 'push':
      return () => act.push(String(a.route));
    case 'retry':
      return () => act.retry();
    case 'back':
      return () => act.back();
    case 'open_help':
      return () => act.open_help?.(String(a.topic), String(resolveValue(a.q, ctx)));
    case 'submit':
      return () => act.submit?.();
    case 'sign_out':
      return () => act.sign_out?.();
    case 'delete_account':
      return () => act.delete_account?.();
    case 'keep_account':
      return () => act.keep_account?.();
    case 'open_page':
      // task-271 M8: the page is one of the closed list; anything else throws (fail closed)
      if (a.page !== 'help' && a.page !== 'terms' && a.page !== 'privacy') throw new Error(`SurfaceRenderer: unknown page "${String(a.page)}"`);
      return () => act.open_page?.(a.page as 'help' | 'terms' | 'privacy');
    case 'toggle_manage':
      return () => act.toggle_manage?.();
    case 'remove_lot':
      return () => act.remove_lot?.(String(resolveValue(a.parcelId, ctx)));
    case 'dismiss_notice':
      return () => act.dismiss_notice?.();
    case 'save_lot':
      return () => act.save_lot?.();
    case 'undo_track':
      return () => act.undo_track?.();
    case 'open_settings':
      return () => act.open_settings?.();
    case 'close_settings':
      return () => act.close_settings?.();
    case 'set_units':
      // the unit is one of the closed pair; anything else throws (fail closed)
      if (a.units !== 'imperial' && a.units !== 'metric') throw new Error(`SurfaceRenderer: unknown units "${String(a.units)}"`);
      return () => act.set_units?.(a.units as 'imperial' | 'metric');
    case 'toggle_cost_note':
      return () => act.toggle_cost_note?.();
    case 'heart':
      return () => act.heart?.(String(a.option));
    case 'skip':
      return () => act.skip?.();
    case 'toggle_panel':
      if (a.panel !== 'size' && a.panel !== 'cost') throw new Error(`SurfaceRenderer: unknown panel "${String(a.panel)}"`);
      return () => act.toggle_panel(String(a.option), a.panel as 'size' | 'cost');
    case 'toggle_how':
      return () => act.toggle_how(String(a.option));
    case 'select_chip':
      return () => act.select_chip(String(a.option), String(a.category));
    case 'open_sheet':
      return () => act.open_sheet();
    case 'close_sheet':
      return () => act.close_sheet();
    case 'close_detail':
      return () => act.close_detail();
    case 'open_options':
      return () => act.open_options();
    case 'close_options':
      return () => act.close_options();
    case 'picture_failed':
      return () => act.picture_failed(String(a.option), a.slide === undefined ? undefined : String(a.slide), a.blueprint === undefined ? undefined : String(a.blueprint));
    case 'select_slide':
      return () => act.select_slide(String(a.option), String(a.slide), a.blueprint === true);
    // task-556 (MF-144): the house details form; a basement value outside the closed three throws (fail closed, the open_page form)
    case 'house_footprint':
      return (text) => act.house_footprint?.(String(text));
    case 'house_fewer':
      return () => act.house_fewer?.();
    case 'house_more':
      return () => act.house_more?.();
    case 'house_basement':
      if (a.value !== 'none' && a.value !== 'unfinished' && a.value !== 'finished') throw new Error(`SurfaceRenderer: unknown basement "${String(a.value)}"`);
      return () => act.house_basement?.(a.value as 'none' | 'unfinished' | 'finished');
    case 'house_submit':
      return () => act.house_submit?.();
    // task-578 P4: the event is read here and only plain values reach the host
    case 'open_category':
      return () => act.open_category?.(String(a.value));
    case 'open_rail':
      return () => act.open_rail?.(String(a.value), String(a.option));
    case 'rail_lock':
      return () => act.rail_lock?.(String(a.value));
    case 'strip_scroll':
      return (e) => act.strip_scroll?.(String(a.id), (e as ScrollEvt).nativeEvent.contentOffset.x);
    case 'strip_layout':
      return (e) => act.strip_layout?.(String(a.id), String(a.value), (e as LayoutEvt).nativeEvent.layout.x, (e as LayoutEvt).nativeEvent.layout.width);
    default: {
      const unhandled: never = name;
      throw new Error(`SurfaceRenderer: no case for action "${String(unhandled)}"`);
    }
  }
};

// task-465: onSubmitEditing (the Enter key of the search field) carries the submit action; any other prop name is not an action prop.
// task-485 (MF-130): + onError, the Image's failed load, which carries the picture_failed action.
// task-578 (MF-165 P4): + onScroll and onLayout, which carry strip_scroll and strip_layout.
const ACTION_PROPS = new Set(['onPress', 'onChangeText', 'onSubmitEditing', 'onError', 'onScroll', 'onLayout']);
// task-512 (RR-0785 item 1): accentTail is data (the class of a two-tone tail), read below and never passed to the component.
const DATA_PROPS = new Set(['key', 'navigate', 'accentTail']);

// task-512 (PLAN-512-v4 C1; RR-0785 item 1, MORNING-DECISIONS.md:4117): the two-tone wordmark split, on the shape of the web's (src/components/surfaces/web/
// StaticBinding.tsx BRAND_WORD, task-474). A word made of a capitalised part and a trailing run of capitals (the content's "MaxBLD") keeps its head in the
// parent Text; the tail is drawn by renderNode as a nested Text of the accentTail class. A string with no such word is drawn as is.
// task-512 output round 1 (grounder Godwit-Rule-O512, p3#1 and p3#2): no lookbehind (the phone engine's support for one cannot be shown in the repo): the
// split keeps each brand word as its own piece through a capturing group, so no index arithmetic either (FE-05, report-no-maths reads this module); each
// tail is keyed by its occurrence, counted by the length push returns, so two brand words in one child never share a key.
const BRAND_SPLIT = /(\b[A-Z][a-z]+[A-Z]{2,}\b)/;
const BRAND_WORD = /^([A-Z][a-z]+)([A-Z]{2,})$/;
const brandSplit = (text: string, accentTail: string, key: string, ctx: Ctx): React.ReactNode[] => {
  const seen: string[] = [];
  return text.split(BRAND_SPLIT).filter((piece) => piece !== '').flatMap((piece): React.ReactNode[] => {
    const m = BRAND_WORD.exec(piece);
    if (m === null) return [piece];
    const [, head, tail] = m;
    const occurrence = seen.push(piece);
    return [head, renderNode({ component: 'Text', props: { key: `${key}-tail-${occurrence}`, className: accentTail }, children: [tail] }, ctx)];
  });
};

function renderNode(n: SurfaceTree, ctx: Ctx): React.ReactNode {
  const C = COMPONENTS[n.component as keyof typeof COMPONENTS] as React.ComponentType<Json> | undefined;
  if (!C) throw new Error(`SurfaceRenderer: unmapped component "${n.component}"`);
  const props: Json = {};
  for (const [k, v] of Object.entries(n.props)) {
    if (DATA_PROPS.has(k)) continue;
    if (ACTION_PROPS.has(k)) {
      if (isObj(v)) props[k] = action(v, ctx);
      continue;
    }
    if (k === 'icon') {
      const icon = ICONS[v as keyof typeof ICONS];
      if (!icon) throw new Error(`SurfaceRenderer: unknown icon "${String(v)}"`);
      props[n.component === 'Icon' ? 'as' : 'icon'] = icon;
      continue;
    }
    props[k] = resolveValue(v, ctx);
  }
  // task-578 P4 (Design ruling H1): a ScrollView that reports its scroll gets the event spacing from reportSizing, never from the tree
  if (n.component === 'ScrollView' && isObj(n.props.onScroll)) props.scrollEventThrottle = SCROLL_THROTTLE_MS;
  const accentTail = typeof n.props.accentTail === 'string' ? n.props.accentTail : null;
  const kids = n.children.flatMap((c): React.ReactNode[] => {
    if (isObj(c) && 'component' in c) return [renderNode(c as SurfaceTree, ctx)];
    const text = String(resolveValue(c, ctx) ?? '');
    return accentTail === null ? [text] : brandSplit(text, accentTail, String(n.props.key ?? n.component), ctx);
  });
  return (
    <C key={n.props.key as string | undefined} {...props}>
      {kids.length === 0 ? undefined : kids}
    </C>
  );
}

/** Renders one props tree with the content strings, the bound data and the screen's callbacks. */
export function SurfaceRenderer({ tree, content, data, actions }: { tree: SurfaceTree; content: Record<string, string>; data: Ctx['data']; actions: SurfaceActions | ReportActions }) {
  return renderNode(tree, { content, data, actions });
}
