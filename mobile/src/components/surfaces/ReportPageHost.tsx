// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md §11b.4 dated note 2026-11-11 (MF-48 D-3 a: the existing @gorhom/bottom-sheet,
//            held by the screen host), §11b.2 dated note 2026-11-11 (D-2 a: owner binding_mobile_report), §11a.7 dated note 2026-11-12 (Stage B),
//            docs/specs/03-mobile/99_mobile_state_architecture.md (ephemeral UI state stays local; never persisted),
//            docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-31 (C-8m host list), FE-36 (navigation is a route).
//
// MF-48 · the mobile REPORT screen host. Stage B (operator 2026-11-12 "Ball y"): mounted by the lot route mobile/app/(app)/parcel-tool/[parcelId].tsx,
// which passes the page view the server built (or null and a lifecycle state) and the two screen callbacks, Retry and Back. It holds the
// screen-local UI state of the v21 page (which details panel is open per option, How? per option, the sheet) and the existing bottom sheet, and
// renders the Back bar, the page and the sheet body through the ONE shared renderer. It holds no text, value or layout decision of its own: the
// trees come from ReportBinding.tsx, the texts from the page view and the content strings the screen passes in. Every element comes through its
// COMPONENTS table (bindings.json mapping.mobile.REPORT_HOST; FE-31 C-8m host list). The sheet is driven by its `index` prop (gorhom 5 snaps when it
// changes): open = 0, closed = -1; a swipe down or a tap on the backdrop calls onClose. Panel state starts closed on every visit (web parity).
// Nav-audit #62 (~/Buildo-scratch/mcfrontend/NAV-AUDIT-20261111.md; operator "yes" 2026-11-11): while the sheet is open, the Android Back
// button closes it and is consumed (the React Native BackHandler, an existing core API); closed, Back is not intercepted. The Back control is a
// routing control the screen owns (onBack); Cancel only closes the sheet.
// task-267 LOAD.2 + task-317 LOAD.4 (PLAN-267-v2 step 6): with no page shown and a checked view, the host draws the loading screen (checkedProps) for the
// screen the route picked; the clock, the give-up and the pick mark come in as props from the route's hook (useReportScreen), so the host holds no timer.
// View report calls onOpen (no auto-open). task-572 C6: on the story stage the bar carries Skip (showSkip) from checked.skip.after_ms until the story ends. The bar names the lot (address). Back and Back to search share one first-press guard: two taps pop once.
// task-269 McApp card 3 (PLAN-269-v6 M6; RR-0535 Q2 A, MORNING-DECISIONS.md:2760; RR-0536 :2766): once the page is drawn, the bar carries Track this lot; the
// route passes its state and onTrack (the save_lot action); the host draws it on the page only, never on a loading, ending or wall screen.
// MF-106 (task-484 commit 5, plan fold 10; RR-0652, RR-0661 A1, RR-0662): the favourite heart. The route passes the heart state and onHeart (useHeart: the
// Track pattern) only for a saved lot; the host hands the state to reportProps and maps the closed `heart` action to onHeart. With none, no heart is drawn.
// task-499 W (MF-114; PLAN-499-v4 section 4 W; RR-0532 W8 A): the loading story. The route passes `story` for a lot that plays it (the hook's signals); the
// host draws the stage (BuildAnimation, through COMPONENTS; bindings.json REPORT_HOST) above the end area while the screen is checking, ready or holding,
// and checkedProps(stage) then draws only the end area, never the server lines beside the stage. An ending removes the stage: an error or a give-up
// draws the server lines as far as they got with the error end area, a miss the centred screen (SW-ENDING built arm). A failed stage draws the error
// state with no lines (lifecycleProps('error'), RR-0769 (12)). The stage's words come from the screen content (storyWordsOf), its rows from the page's
// summary items (storyRowsOf), the address from the bar; the stage is keyed by the lot and the pick mark.
// task-572 C5 (MF-159; PLAN-572-v2 2.8, D7, D9): the stage draws the closing once the screen is ready (the page in, the story done), with the checked
// view's ready line, View report and dates texts, the server's counts (story.page?.counts, so a page with none never throws), the locked kind and the
// lock reason (house.form_h); while the closing shows the end area is not drawn, so there is exactly one View report. Reduce Motion draws the end area.
// task-532 (MF-131; RR-0984, RR-0545 Daylight everywhere; PLAN-532-v3 section C): every sheet's backdrop is the report-scrim colour at full opacity (H.scrim,
// the hand twin of the tailwind key; prior: the library's default black veil, the page's one dark element); See details is a full-height page (one 100 %
// snap, no handle) whose bar (trees.detailBar) sits above the scrolling body (BottomSheetScrollView, already on this host's list); the page tree reads the
// cover's house mark from data.derived.mark (markXmlOf, the loading cover's drawing); the footer links' open_page opens the MaxBLD page as the Account
// screen does (openMaxbldPage).
// task-510 (MF-133; PLAN-510-v3b sections B and C; RR-1017, RR-1018): the stage's cover is the page's cover tree. The host measures its own slot (the
// host Box's onLayout: the room above the parcel-tool shelf, as Mock 10 measures its slot) and passes it to the stage as slotH; the cover's address is
// the page's own address parts once the page is in (storyAddressOf), else the stored match address the route passes in the story (story.address),
// never the address the bar shows (the typed route parameter).
// task-565 (MF-153 C2; PLAN-565-v3 sections 3, 5.4, 5.10; Spec 135 FE-76): the mock's report frame. The frame state (the slot from the host Box's onLayout,
// the window and text size, the Reduce Motion read, the shown option and its card height key) is useReportShell's; every size is reportSizing's and reaches
// the trees as data.derived.shell and the host's own boxes as style objects (no maths here, FE-05). The view branch draws the chip band (56 high), then
// the picture card (report-card, constant key; the shown option's picture moves into it, cardProps), then the page; the column is capped at colW
// (shell.column; the 430 px class is retired). The miss and error trees are wrapped in a box from under the bar to the tabs, at least 200 high (report-state;
// the mock's S56 state screens, M:9559-9570); loading and ready do not move. A window under 667 high keeps the body at the 667 floor (the host's minHeight).
// task-565 C4 (plan 5.3, 5.8): the gear in the bar (hidden while Skip shows) opens the settings sheet on every state screen; Back closes it first; the Units
// choice comes from the route (unitsStore) or, with no setter, is held here (the harness route).
// task-565 C3 (plan 4, 5.1, 5.2): the bar is the mock's (barProps: Back, the address pill with the lot heart, Skip); the bar spans the column cap. The lot heart
// (track) is the route's state and writes; the host draws the toast the route names (Tracked with Undo, or a failure line, keyed by the lot) at shell.toast
// and hides Tracked after toastHoldMs (the fade over toastFadeMs; 0 under Reduce Motion); a new toast clears the pending timer first; a failure line stays
// until the next press. The pill shows the address without the city part; the heart label and the spoken address keep the full address.
import * as React from 'react';
import { BackHandler, LayoutAnimation, Platform, View, type LayoutChangeEvent } from 'react-native';
import { SIZING } from '@/lib/reportSizing';
import BottomSheet, { BottomSheetBackdrop, BottomSheetScrollView, BottomSheetView, useBottomSheetTimingConfigs, type BottomSheetBackdropProps } from '@gorhom/bottom-sheet';
import { lightImpact } from '@/lib/haptics';
import type { Units } from '@/store/unitsStore';
import { SurfaceRenderer, type ReportActions, type SurfaceActions, type SurfaceTree } from '@/components/surfaces/SurfaceRenderer';
import { BuildAnimation } from '@/components/surfaces/BuildAnimation';
import { markXmlOf, readyParts } from '@/lib/buildFrame';
import { openMaxbldPage } from '@/lib/maxbldHelp';
import { backProps, bubbleProps, settingsProps, categoryLoopProps, railNoteProps, railProps, REPORT_SLICE, toastProps, type ToastKind, checkedProps, lifecycleProps, reportProps, REPORT_UI_CLOSED, HOUSE_UI_EMPTY, type HouseBasementChoice, type HouseUi, storyAddressOf, storyRowsOf, storyWordsOf, type CheckedView, type LifecycleState, type PageView, type PageSide, type HeartState, type ReportScreen, type ReportUi, type TrackState } from '@/components/surfaces/ReportBinding';
import { categoryOfShown, openTargetOf, railModelOf, rearWordOf, shortAddressOf, useChipLoop, useRail, useReportShell, type RailList } from '@/hooks/useReportShell';
import { REPORT_DETAIL as DETAIL, REPORT_HEX as H, RAIL_SOON_WHEN_HIDDEN, REPORT_PAGE_LAYOUT as L, REPORT_SHEET as SHEET } from '@/constants/reportPage';
import type { WallView } from '@/hooks/useWallState';

/** task-578 (MF-165 P3): the rail list of the slice (report-page.json rail, the mock's own map as data; RS-17 checks it). */
const RAIL = (REPORT_SLICE as unknown as { rail: RailList }).rail;
/** task-578 P4: the category order of the loop, the rail list's open order (CAT_ORDER M:6454). */
const CAT_ORDER = RAIL.open.map((o) => o.category);
const COMPONENTS = { View, SurfaceRenderer, BottomSheet, BottomSheetView, BottomSheetScrollView, BottomSheetBackdrop, BuildAnimation };
import type { HouseForm, HouseOutcome } from '@/hooks/useHouseDetails';
const NO_DATA = { contract: {}, derived: {} };
/** task-532: the full-height detail page's one snap point, built once (a stable array, so the sheet never re-measures on a render). */
const DETAIL_SNAP: string[] = [...DETAIL.snap];

/** The pure state changes of the host's UI (exported for the behaviour test). One panel open per option; the same opener closes it. */
export const REPORT_UI = {
  togglePanel: (u: ReportUi, option: string, panel: 'size' | 'cost'): ReportUi => ({ ...u, panel: { ...u.panel, [option]: u.panel[option] === panel ? null : panel } }),
  toggleHow: (u: ReportUi, option: string): ReportUi => ({ ...u, how: { ...u.how, [option]: u.how[option] !== true } }),
  /** task-520 (MF-125; FE-45 device state): a chip press shows its category's group; All (or the chip already chosen being All) clears the choice. */
  selectChip: (u: ReportUi, option: string, category: string): ReportUi => {
    const chip = { ...u.chip };
    if (category === 'all') delete chip[option];
    else chip[option] = category;
    return { ...u, chip };
  },
  /** task-525 (MF-135; Spec 99 6.3 form): show a gallery slide (its id) and, with blueprint, open its blueprint sheet; the same ui object when nothing changes. */
  selectSlide: (u: ReportUi, option: string, slide: string, blueprint = false): ReportUi =>
    (u.slide?.[option] === slide && (u.blueprint?.[option] === true) === blueprint ? u : { ...u, slide: { ...u.slide, [option]: slide }, blueprint: blueprint ? { ...u.blueprint, [option]: true } : {} }),
  /** MF-83 (FE-43): closing the See details sheet closes every panel and How?. task-520: and every chip goes back to All. task-525: and the blueprint sheet;
   *  the slide shown is kept. */
  closeDetail: (u: ReportUi): ReportUi => ({ ...u, panel: {}, how: {}, chip: {}, blueprint: {} }),
  /** task-556 (MF-144, PLAN-556-v5 section 3.6; FE-45 device state): the house details form's basement choice; the same object when it is already chosen. */
  houseBasement: (h: HouseUi, value: HouseBasementChoice): HouseUi => (h.basement === value ? h : { ...h, basement: value }),
  /** task-556: the stepper by index over the server's list, comparisons only (FE-05): More takes the first index after the shown one, Fewer the last one
   *  before it; at an end the index is kept. */
  houseMore: (h: HouseUi, items: readonly unknown[], start: number): HouseUi => {
    const at = h.index ?? start;
    const next = items.findIndex((_x, k) => k > at);
    return next < 0 ? h : { ...h, index: next };
  },
  houseFewer: (h: HouseUi, items: readonly unknown[], start: number): HouseUi => {
    const at = h.index ?? start;
    const prev = items.map((_x, k) => k).filter((k) => k < at).pop();
    return prev === undefined ? h : { ...h, index: prev };
  },
};
/** task-556: the house details form's state change on the ReportUi (absent reads as empty). */
const withHouse = (u: ReportUi, f: (h: HouseUi) => HouseUi): ReportUi => {
  const h = u.house ?? HOUSE_UI_EMPTY;
  const n = f(h);
  return n === h ? u : { ...u, house: n };
};

/** task-525 (MF-135; RR-0923 (b) item 1, RR-1080 item 1): every report picture's Image source is { uri, cacheKey } with the cache key its asset id, so the
 *  phone keeps one copy on the device (expo-image's own disk cache) and a re-signed link reuses it. Built here as data the binding refers to (source). */
const sourceOf = (p: { src: string; asset_id: string }): { uri: string; cacheKey: string } => ({ uri: p.src, cacheKey: p.asset_id });
const withSources = <T extends { src: string; asset_id: string }>(r: Record<string, T>): Record<string, T & { source: { uri: string; cacheKey: string } }> =>
  Object.fromEntries(Object.entries(r).map(([k, p]) => [k, { ...p, source: sourceOf(p) }]));
const conceptSources = (c: PageView['concepts']): Record<string, unknown> =>
  Object.fromEntries(Object.entries(c ?? {}).map(([o, cs]) => [o, cs.map((x) => ({ ...x, source: sourceOf(x), blueprints: x.blueprints.map((b) => ({ ...b, source: sourceOf(b) })) }))]));
/** task-525 (MF-135 C7, the label commit; grounder Sonnet-PhoneLabel-G525 step 3): each side label with its style object built whole from the server's strings
 *  (absolute, left and top as sent), the derived value the binding refers to (a nested ref inside an object is not resolved). Object building only, no maths. */
const labelStyles = (l: PageSide['labels']): Record<string, unknown> | undefined =>
  l === undefined ? undefined : Object.fromEntries(Object.entries(l).map(([k, x]) => [k, { ...x, style: { position: 'absolute', left: x?.across, top: x?.down } }]));
/** task-525: the concepts with the slides and blueprints that failed on this screen marked failed (the binding leaves them out). A concept slide is found by
 *  its id as the binding finds it: the option's GAL.i briefs that carry a slide part, paired with the concepts in order (no renumbering). */
const markFailed = (v: PageView, failed: ReadonlySet<string>): PageView['concepts'] =>
  Object.fromEntries(Object.entries(v.concepts ?? {}).map(([o, cs]) => {
    const s = v.sections.find((x) => x.id === o);
    const briefs = [...new Set((s?.parts ?? []).filter((p) => p.role === 'gal.slide').map((p) => p.brief))];
    return [o, cs.map((c, k) => {
      const b = briefs[k];
      if (b === undefined) return c;
      return { ...c, failed: c.failed === true || failed.has(`${o}/${b}`), blueprints: c.blueprints.map((p) => (failed.has(`${o}/${b}/${p.asset_id}`) ? { ...p, failed: true } : p)) };
    })];
  }));

/** C4 ruling 2 (grounder Sonnet-C4-G525, 2026-12-11): every blueprint of the concept at this slide has failed on this screen (found as markFailed finds it). */
const blueprintsGone = (v: PageView, failed: ReadonlySet<string>, o: string, slide: string): boolean => {
  const s = v.sections.find((x) => x.id === o);
  const briefs = [...new Set((s?.parts ?? []).filter((p) => p.role === 'gal.slide').map((p) => p.brief))];
  const c = v.concepts?.[o]?.[briefs.indexOf(slide)];
  return c !== undefined && c.blueprints.every((p) => failed.has(`${o}/${slide}/${p.asset_id}`));
};

/** task-452 SEARCHFIX.4: `wall` (from useWallState) is the report-limit or reactivate wall of a refused lookup, drawn with its own tree, content, data and
 *  actions (this host's content lacks the wall keys and ReportActions lack push). It replaces the lifecycle only while no report is shown. */
/** task-499 W: the data the story's end area reads (data.derived.story): the rest of the server's ready sentence after the report name (readyParts). */
function storyDataOf(checked: CheckedView | null | undefined, content: Readonly<Record<string, string>>): { ready: { rest: string } } {
  return { ready: { rest: checked ? readyParts(checked.ready.text, content['build.report_name'] ?? '').rest : '' } };
}

/** task-499 W: the story signals the route passes for a lot that plays the loading story (null or absent: none). task-510: + address, the stored match
 *  address (the cover's address until the page is in; null: none). */
export type StoryStage = {
  key: string; startAt: number; reduceMotion: boolean; stage: boolean; stageFailed: boolean; page: PageView | null; address: string | null; onFailed: () => void;
  /** task-572 C6: Skip (the hook's skip and skipped), the hook's storyDone and the time from the pick mark, for the pill's showing. */
  skip?: () => void; skipped?: boolean; storyDone?: boolean; elapsedMs?: number;
};

export function ReportPageHost({ view, lifecycle, content, onRetry, onBack, wall, screen, checked, lineElapsedMs = 0, address = null, onOpen, track = null, heart = null, story = null, house = null, motion = null, units, onUnits, lotKey = null }: {
  view: PageView | null; lifecycle: LifecycleState; content: Record<string, string>; onRetry: () => void; onBack: () => void; wall?: WallView | null;
  /** task-267: the loading screen the route picked (reportScreenState), the server's checked view (null: no lines), the line clock and the lot's address. */
  screen?: ReportScreen; checked?: CheckedView | null; lineElapsedMs?: number; address?: string | null; onOpen?: () => void;
  /** task-269: the Track this lot button of a drawn page (null: no button). */
  track?: { state: TrackState; onTrack: () => void; onUntrack?: () => void; toast?: { kind: ToastKind; key: string } | null; onToastDone?: (key: string) => void } | null;
  /** MF-106: the favourite heart of a saved lot (null: no heart). */
  heart?: { state: HeartState; onHeart: (option: string) => void } | null;
  /** task-499 W: the loading story of this lot (null: none). */
  story?: StoryStage | null;
  /** task-556 (MF-144): the house details submit of this lot (the route's useHouseDetails); null: the form's Add details does nothing. */
  house?: { submit: (f: HouseForm) => Promise<HouseOutcome> } | null;
  /** task-565 (MF-153 C2): the route's Reduce Motion read (useReduceMotionRead); null: unresolved, so the frame moves nothing. */
  motion?: { on: boolean; settled: boolean } | null;
  /** task-565 (MF-153 C4; plan 2 U6, 5.3): the phone's Units choice (unitsStore, read by the route) and its setter; with no onUnits the host keeps its own
   *  choice (the harness route, which may hold no hook). */
  units?: Units; onUnits?: (u: Units) => void;
  /** task-578 (MF-165 P3; Design ruling L1): the lot this page is of (the route's parcel id); a change resets the shown option, the chip and the card. */
  lotKey?: string | null;
}) {
  // task-578 P3 (Design ruling L1): the shown option the chips chose, with the lot it was chosen on; it counts only on that lot, so a new lot starts at the
  // first drawn option and a re-sent page or a null view during the same lot's reload keeps it. Screen state, never persisted; ui gains no key.
  const [chosen, setChosen] = React.useState<{ lot: string | null; id: string } | null>(null);
  const chosenId = chosen !== null && chosen.lot === lotKey ? chosen.id : null;
  // task-565 C4: the settings sheet's open flag (screen state, never persisted) and the Units fallback when the route passes no setter
  const [settingsOpen, setSettingsOpen] = React.useState(false);
  const [ownUnits, setOwnUnits] = React.useState<Units>(units ?? 'imperial');
  const shownUnits: Units = onUnits ? (units ?? 'imperial') : ownUnits;
  React.useEffect(() => { if (!onUnits && units !== undefined) setOwnUnits(units); }, [units, onUnits]);
  const [ui, setUi] = React.useState<ReportUi>(REPORT_UI_CLOSED);
  const leaving = React.useRef(false);
  const [sheetOpen, setSheetOpen] = React.useState(false);
  // task-521 (MF-126): the options sheet's open flag: screen state, set by the bar's address, cleared by any close and whenever the view is null; never persisted.
  const [optionsOpen, setOptionsOpen] = React.useState(false);
  // task-485 (MF-130; fe.54, plan section 3 "onError removes the Image and its caption chip"): the options whose picture failed to load on this screen
  // (screen state, never persisted). The host hands the binding and the renderer the view without them, so the Image, its caption and its tiles go.
  const [broken, setBroken] = React.useState<ReadonlySet<string>>(() => new Set());
  // task-525 (MF-135; launch note 2 WATCH): a failed gallery picture is kept apart from the main pictures, by option and slide id (and blueprint asset id), so it
  // never drops the option's main picture; the binding leaves that slide (or blueprint) out.
  const [brokenSlides, setBrokenSlides] = React.useState<ReadonlySet<string>>(() => new Set());
  const shown = React.useMemo(() => {
    const v = view === null || view.images === undefined || broken.size === 0 ? view
      : { ...view, images: Object.fromEntries(Object.entries(view.images).filter(([o]) => !broken.has(o))) };
    const w = v === null || v.concepts === undefined || brokenSlides.size === 0 ? v : { ...v, concepts: markFailed(v, brokenSlides) };
    // task-525 (MF-135; plan C7): a From the side picture that failed here (picture_failed with the slide id VIEW-S) is left out; the main picture stays.
    return w === null || w.sides === undefined || brokenSlides.size === 0 ? w : { ...w, sides: Object.fromEntries(Object.entries(w.sides).filter(([o]) => !brokenSlides.has(`${o}/VIEW-S`))) };
  }, [view, broken, brokenSlides]);
  // C4 ruling 2 (plan C4 (b): a failed last blueprint closes the sheet as closeDetail does): the blueprint state is cleared too, so the first Back is not held.
  React.useEffect(() => {
    if (view === null || brokenSlides.size === 0) return;
    setUi((u) => (Object.entries(u.blueprint ?? {}).some(([o, on]) => on && u.slide?.[o] !== undefined && blueprintsGone(view, brokenSlides, o, u.slide[o] as string)) ? REPORT_UI.closeDetail(u) : u));
  }, [view, brokenSlides]);
  const Box = COMPONENTS['View'];
  const Renderer = COMPONENTS['SurfaceRenderer'];
  const Sheet = COMPONENTS['BottomSheet'];
  const SheetBody = COMPONENTS['BottomSheetView'];
  const SheetScroll = COMPONENTS['BottomSheetScrollView'];
  const Backdrop = COMPONENTS['BottomSheetBackdrop'];
  const Stage = COMPONENTS['BuildAnimation'];
  const storyWords = React.useMemo(() => storyWordsOf(content), [content]);
  const m2Word = shownUnits === 'metric' ? content['shell.unit_m2'] : undefined; // task-565 C5 (U5): the loader rows in metric read size.m2
  const storyRows = React.useMemo(() => storyRowsOf(story?.page, m2Word), [story?.page, m2Word]);
  // task-510: the cover's address (the page's once it is in, else the stored match address) and the host slot's measured height
  const storyAddress = React.useMemo(() => storyAddressOf(story?.page) ?? story?.address ?? '', [story?.page, story?.address]);
  const [slotH, setSlotH] = React.useState<number | null>(null);
  const shell = useReportShell(shown, view !== null && track !== null ? track.state.tracked : null, motion, shownUnits, content['states.null_value'], chosenId);
  // task-578 P3 (Design ruling L1; choose M:6951-6972): the one press path of the chips and the rail. A target that is not drawn, or the one already shown
  // (the re-sync, M:7031-7032), changes nothing. Marked place: task-576 (the hint and the hold) and task-585 (the panel to rest, the page cross-fade) add
  // their effects here.
  // task-578 P4 (syncChips M:6861): the pressed category chip is the shown option's category; the loop slides it to the centre.
  const shownCat = categoryOfShown(shown, RAIL, shell.shownOption);
  const loop = useChipLoop(shownCat, shell.sizing.motion.loopMs, H.inner);
  // task-578 P5 (railModel M:6766-6783; lockNote M:6855): the rail of the shown option, its centring, and the lock note (screen state: the sentence key; a
  // new locked tap restarts the hold, the hold ends in the fade; the timer is cleared on a new note, a lot change and unmount).
  const railModel = React.useMemo(() => railModelOf(shown, RAIL, shell.shownOption, RAIL_SOON_WHEN_HIDDEN), [shown, shell.shownOption]);
  const rail = useRail(railModel, shell.shownOption, shell.sizing.motion.railMs, H.inner, shell.sizing.motion.railFadeMs);
  const [note, setNote] = React.useState<{ why: string } | null>(null);
  React.useEffect(() => { setNote(null); }, [lotKey]);
  const noteHold = SIZING.rail.noteHoldMs, noteFade = shell.sizing.motion.noteFadeMs;
  React.useEffect(() => {
    if (note === null) return undefined;
    const id = setTimeout(() => { if (noteFade > 0) LayoutAnimation.configureNext({ duration: noteFade, delete: { type: LayoutAnimation.Types.easeOut, property: LayoutAnimation.Properties.opacity } }); setNote(null); }, noteHold);
    return () => clearTimeout(id);
  }, [note, noteHold, noteFade]);
  const chooseOption = (id: string | null): void => {
    if (id === null || id === shell.shownOption) return;
    setChosen({ lot: lotKey, id });
  };
  // task-565 C5 (plan 5.6; openCostNote M:7267-7268, M:7012-7013, M:6961): the cost note's open flag (screen state): the (i) toggles it; an outside tap,
  // Back (first) and an option change close it.
  const [costNoteOpen, setCostNoteOpen] = React.useState(false);
  React.useEffect(() => { setCostNoteOpen(false); }, [shell.shownOption]);
  const onShellLayout = shell.onLayout;
  const onSlot = React.useCallback((e: LayoutChangeEvent) => { setSlotH(e.nativeEvent.layout.height); onShellLayout(e); }, [onShellLayout]);
  const actions: ReportActions & Pick<SurfaceActions, 'submit' | 'save_lot' | 'undo_track' | 'heart' | 'open_page' | 'skip' | 'open_settings' | 'close_settings' | 'set_units' | 'toggle_cost_note'> = {
    toggle_cost_note: () => setCostNoteOpen((o) => !o), // task-565 C5
    // task-565 C4 (plan 5.3): the gear opens the settings sheet (lightImpact); its X, the scrim and Back close it; a Units change is lightImpact too
    open_settings: () => { lightImpact(); setSettingsOpen(true); },
    close_settings: () => setSettingsOpen(false),
    set_units: (u) => { if (u === shownUnits) return; lightImpact(); if (onUnits) onUnits(u); else setOwnUnits(u); },
    skip: () => story?.skip?.(), // task-572 C6: Skip ends the story at once
    toggle_panel: (option, panel) => setUi((u) => REPORT_UI.togglePanel(u, option, panel)),
    toggle_how: (option) => setUi((u) => REPORT_UI.toggleHow(u, option)),
    select_chip: (option, category) => setUi((u) => REPORT_UI.selectChip(u, option, category)),
    // task-578 P3, P4: the category chip press opens its category (chooseOption) and never writes ui.chip; the loop reports its scroll and layout
    open_category: (category) => { rail.forget(); chooseOption(openTargetOf(shown, RAIL, category)); },
    open_rail: (chip, option) => { rail.tapped(chip); chooseOption(option); },
    rail_lock: (chip) => { const why = railModel?.chips.find((c) => c.key === chip)?.why ?? null; if (why !== null) setNote({ why }); },
    strip_scroll: (strip, x) => { if (strip === 'cats') loop.scroll(x); else if (strip === 'rail') rail.scroll(x); },
    strip_layout: (strip, part, x, w) => { if (strip === 'cats') loop.layout(part, x, w); else if (strip === 'rail') rail.layout(part, x, w); },
    open_sheet: () => setSheetOpen(true),
    close_sheet: () => setSheetOpen(false),
    close_detail: () => setUi((u) => REPORT_UI.closeDetail(u)),
    open_options: () => setOptionsOpen(true),
    close_options: () => setOptionsOpen(false),
    retry: onRetry,
    back: () => { if (leaving.current) return; leaving.current = true; onBack(); },
    submit: () => onOpen?.(), // task-267: View report
    save_lot: () => track?.onTrack(), // task-269: Track this lot; task-565 C3: the lot heart while not tracked
    undo_track: () => track?.onUntrack?.(), // task-565 C3: the lot heart while tracked and the toast's Undo (DELETE)
    heart: (option) => heart?.onHeart(option), // MF-106: the favourite heart
    open_page: (page) => { void openMaxbldPage(page); }, // task-532: the footer links (the Account screen's form, account.tsx)
    picture_failed: (option, slide, blueprint) => {
      if (slide === undefined) { setBroken((s) => (s.has(option) ? s : new Set([...s, option]))); return; } // task-485: a failed picture is dropped
      const k = blueprint === undefined ? `${option}/${slide}` : `${option}/${slide}/${blueprint}`; // task-525: a failed slide or blueprint is left out
      setBrokenSlides((s) => (s.has(k) ? s : new Set([...s, k])));
    },
    select_slide: (option, slide, blueprint) => setUi((u) => REPORT_UI.selectSlide(u, option, slide, blueprint)),
    // task-556 (MF-144, PLAN-556-v5 section 3.6): the house details form. A typed change or a choice clears no line; Add details hands the form to the hook
    // (the parse and the checks are the hook's), marks busy, then shows the outcome's line (a busy answer, a tap while one runs, changes nothing).
    house_footprint: (text) => setUi((u) => withHouse(u, (h) => (h.text === text ? h : { ...h, text }))),
    house_fewer: () => setUi((u) => withHouse(u, (h) => REPORT_UI.houseFewer(h, shown?.house?.storeys ?? [], shown?.house?.start ?? 0))),
    house_more: () => setUi((u) => withHouse(u, (h) => REPORT_UI.houseMore(h, shown?.house?.storeys ?? [], shown?.house?.start ?? 0))),
    house_basement: (value) => setUi((u) => withHouse(u, (h) => REPORT_UI.houseBasement(h, value))),
    house_submit: () => {
      const h = ui.house ?? HOUSE_UI_EMPTY;
      const hv = shown?.house;
      const item = hv?.storeys[h.index ?? hv.start];
      if (house === null || hv === undefined || item === undefined || h.busy || h.locked) return;
      setUi((u) => withHouse(u, (x) => ({ ...x, busy: true })));
      void house.submit({ text: h.text, storeys: item.value, basement: h.basement, minSqft: hv.footprint_min_sqft }).then((out) => {
        if (out.busy === true) return;
        setUi((u) => withHouse(u, (x) => ({ ...x, busy: false, line: out.line, locked: out.locked })));
      });
    },
  };
  const detailOpen = view?.layout.details_view === 'sheet' && (Object.values(ui.panel).some((p) => p !== null) || Object.values(ui.how).some((h) => h) || Object.values(ui.blueprint ?? {}).some((b) => b));
  // task-521 (MF-126): Android Back closes the options sheet first, then the lot-size sheet, then the detail; closed, Back is not intercepted.
  // task-565 C4 (plan 5.8; M:7042): the settings sheet closes first, ahead of options, sheet and detail; an open detail sheet ignores the new step.
  // task-565 C5 (plan 5.8): the cost note closes first, then the settings sheet; an open detail sheet ignores both. One chain head for Back and Escape
  // (output review round 1 review#7, grounder ruling G-R1-ESC); true when it closed one.
  const closeTop = (): boolean => {
    if (detailOpen) return false;
    if (costNoteOpen) { setCostNoteOpen(false); return true; }
    if (settingsOpen) { setSettingsOpen(false); return true; }
    return false;
  };
  React.useEffect(() => {
    if (!costNoteOpen && !settingsOpen && !optionsOpen && !sheetOpen && !detailOpen) return undefined;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => { if (closeTop()) return true; if (optionsOpen) setOptionsOpen(false); else if (sheetOpen) setSheetOpen(false); else setUi((u) => REPORT_UI.closeDetail(u)); return true; });
    return () => sub.remove();
  }, [costNoteOpen, settingsOpen, optionsOpen, sheetOpen, detailOpen]); // eslint-disable-line react-hooks/exhaustive-deps -- closeTop reads only these
  // output review round 1 review#7 (grounder ruling G-R1-ESC; M:7042; acceptance #11, #23): where key events arrive (web), Escape runs the chain head:
  // the cost note, else the settings sheet; an open detail sheet ignores it; the panel step is task-578's. Native has no key event and gets no listener.
  React.useEffect(() => {
    if (Platform.OS !== 'web' || typeof document === 'undefined' || (!costNoteOpen && !settingsOpen)) return undefined;
    const onKey = (e: { key: string }) => { if (e.key === 'Escape') closeTop(); };
    const doc = document;
    doc.addEventListener('keydown', onKey);
    return () => doc.removeEventListener('keydown', onKey);
  }, [costNoteOpen, settingsOpen, detailOpen]); // eslint-disable-line react-hooks/exhaustive-deps -- closeTop reads only these
  React.useEffect(() => { if (view === null) setOptionsOpen(false); }, [view]);
  const backdrop = React.useCallback((p: BottomSheetBackdropProps) => (
    <Backdrop {...p} appearsOnIndex={0} disappearsOnIndex={-1} pressBehavior="close" opacity={1} style={[p.style, { backgroundColor: H.scrim }]} />
  ), [Backdrop]);
  // task-550 (RR-1132): the loading tree gets the mark the page tree has (markXmlOf), for the mark before the report name in the animated ready line
  const screenData = { contract: {}, derived: { shell: shell.data, bubble: shell.bubbleText, address_short: shortAddressOf(address), checked: checked ?? null, address, story: storyDataOf(checked, content), mark: markXmlOf() } };
  const trees = shown === null ? null : reportProps(shown, ui, heart?.state ?? null, shell.shownOption);
  const failed = story?.stageFailed === true;
  const staged = view === null && !failed && !wall && story !== null && story.stage && checked !== null && checked !== undefined && (screen === 'checking' || screen === 'ready' || screen === 'holding');
  // task-572 C6 (D8): the pill shows from after_ms while the story plays with motion; it leaves at once on Skip and at the closing mark (storyDone)
  const showSkip = staged && story !== null && !story.reduceMotion && story.storyDone !== true && (story.elapsedMs ?? 0) >= (checked?.skip.after_ms ?? 0);
  // task-565 C2 (plan 5.10, T-N1): the miss and error trees only (the lifecycle ending, not the server lines of a checked screen) sit in the state box.
  // task-565 C9 (grounder ruling G-C9-HEART; the mock keeps its bar on the state screens, #trk visible, M:2067): the lot heart draws on a drawn page and on
  // the miss and error screens; loading and the checked screens draw none. Prior: a drawn page only (view !== null).
  const ending = view === null && (failed || (!(checked && screen && screen !== 'view') && lifecycle !== 'loading'));
  const top = (
    <Box style={shell.styles.column}>
      <Renderer tree={backProps(Boolean(address), (view !== null || ending) && track !== null ? track.state : null, Boolean(trees?.options), showSkip, !showSkip) as SurfaceTree} content={content} data={screenData} actions={actions} />
    </Box>
  );
  // task-565 C4 (plan 5.3; the mock's settings sheet M:6503-6506, 1046-1057): mounted only while open (the options-sheet pattern), on every state screen
  // (the gear is in the bar on each); the Add lot size sheet's look (REPORT_SHEET, the scrim backdrop with press-close, the grab bar); the slide over
  // sheetSlideMs, none under Reduce Motion (0).
  const slideMs = shell.sizing.motion.sheetSlideMs;
  const slide = useBottomSheetTimingConfigs({ duration: slideMs });
  const settings = settingsOpen ? (
    <Sheet
      index={0}
      enablePanDownToClose
      onClose={actions.close_settings}
      backdropComponent={backdrop}
      animationConfigs={slide}
      animateOnMount={slideMs > 0}
      backgroundStyle={{ backgroundColor: H.inner, borderTopLeftRadius: SHEET.radius, borderTopRightRadius: SHEET.radius }}
      style={SHEET.shadow}
      handleIndicatorStyle={{ backgroundColor: H.buttonBorder }}
    >
      <SheetBody>
        <Renderer tree={settingsProps(shownUnits) as SurfaceTree} content={content} data={screenData} actions={actions} />
      </SheetBody>
    </Sheet>
  ) : null;
  // task-565 C3: the toast of this lot on a drawn page; Tracked hides after the hold (the timer is cleared by a new toast, a parcel change and unmount).
  // output review round 1 review#3 (RR-1373 item 3; grounder ruling G-R1-FOLD item 5: the mock's #trk click calls showSave on any screen, M:7017, M:7263):
  // the miss and error screens draw the toast too, so a press of their heart is never silent. Prior: a drawn page only (view !== null).
  const toast = (view !== null || ending) && track?.toast ? track.toast : null;
  const toastKey = toast?.kind === 'tracked' ? toast.key : null;
  const onToastDone = track?.onToastDone;
  const fadeToast = shell.fade;
  const holdMs = shell.sizing.motion.toastHoldMs;
  React.useEffect(() => {
    if (toastKey === null) return undefined;
    const id = setTimeout(() => { fadeToast(); onToastDone?.(toastKey); }, holdMs);
    return () => clearTimeout(id);
  }, [toastKey, onToastDone, fadeToast, holdMs]);
  const toastTree = toast === null ? null : <Renderer tree={toastProps(toast.kind, Boolean(address)) as SurfaceTree} content={content} data={screenData} actions={actions} />;
  if (view === null || trees === null) {
    const loading = failed ? lifecycleProps('error') : checked && screen && screen !== 'view' ? checkedProps(checked, lineElapsedMs, screen, staged) : lifecycleProps(lifecycle);
    const closingShown = staged && story !== null && !story.reduceMotion && screen === 'ready';
    const closing = staged && checked ? {
      ready: closingShown, summary: checked.summary, open: checked.open.text, dates: checked.dates?.text ?? null, counts: story?.page?.counts ?? null,
      kind: 'locked' as const, lockReason: content['house.form_h'] ?? '', onOpen,
    } : null;
    return (
      <Box className={L.host} style={shell.styles.host} testID="report-host" onLayout={onSlot}>
        {top}
        {staged && story ? (
          <Stage
            key={story.key} startAt={story.startAt} reduceMotion={story.reduceMotion} options={storyWords.options} rows={storyRows}
            texts={{ ...storyWords.texts, address: storyAddress }} words={storyWords.words} a11yLabel={storyWords.a11y} onFailed={story.onFailed} slotH={slotH} trade={storyWords.trade} closing={closing} skipped={story.skipped === true}
            lot={checked?.lot ?? null}
          />
        ) : null}
        {wall ? (
          <Renderer tree={wall.tree} content={wall.content} data={wall.data} actions={wall.actions} />
        ) : closingShown ? null : ending ? (
          <Box testID="report-state" className={L.shellState} style={shell.styles.state}>
            <Renderer tree={loading as SurfaceTree} content={content} data={screenData} actions={actions} />
          </Box>
        ) : (
          <Renderer tree={loading as SurfaceTree} content={content} data={screenData} actions={actions} />
        )}
        {ending ? toastTree : null}
        {settings}
      </Box>
    );
  }
  // task-556 (MF-144): + house, the server's stepper list the house details section's shown label refers to (house.storeys.<index>.label)
  const data = { ...NO_DATA, derived: { shell: shell.data, bubble: shell.bubbleText, mark: markXmlOf(), house: shown?.house ?? null, images: withSources(shown?.images ?? {}), concepts: conceptSources(shown?.concepts), sides: withSources(Object.fromEntries(Object.entries(shown?.sides ?? {}).flatMap(([o, p]) => (p.src !== undefined && p.asset_id !== undefined ? [[o, { ...p, src: p.src, asset_id: p.asset_id, labels: labelStyles(p.labels) }]] : [])))) }, page: shown ?? undefined };
  // task-564 (MF-152 C4; PLAN-564-v2 section 2.5): the three category chips, a third Renderer between the bar and the page, drawn only here in the view
  // branch (the loading branch has returned above, so no chip tree mounts while it shows); the words are the server's counts, passed as derived data.
  // task-578 P4: the loop of the three category chips (categoryLoopProps), its server items by category id, its ref and mask and the shell styles
  const cats = shown === null ? null : categoryLoopProps(shown, shownCat, CAT_ORDER);
  const railTree = railProps(railModel);
  const railTreeWithNote = railTree === null || note === null ? railTree : { ...railTree, children: [...railTree.children, railNoteProps(note.why)] };
  const railData = { contract: {}, derived: { rail: { ref: rail.ref, mask: rail.mask, rear: rearWordOf(RAIL, railModel, content) }, shell: shell.styles } };
  const catsData = { contract: {}, derived: { cats: Object.fromEntries((shown?.counts ?? []).map((c) => [c.category, c])), loop: { ref: loop.ref, mask: loop.mask }, shell: shell.styles } };
  return (
    <Box className={L.host} style={shell.styles.host} testID="report-host" onLayout={onSlot}>
      {top}
      <Box testID="report-chip-band" className={L.chipBand} style={shell.styles.chipBand}>
        {cats ? <Renderer tree={cats as SurfaceTree} content={content} data={catsData} actions={actions} /> : null}
      </Box>
      {/* task-565 C5 (plan 5.5, 5.6): the card and the bubble over its top in one box; with the cost note open, a layer under the box closes it on a tap. */}
      {costNoteOpen ? <Box testID="report-cost-note-away" style={shell.styles.away} onTouchEnd={actions.toggle_cost_note} /> : null}
      <Box testID="report-card-box" style={shell.styles.cardBox}>
        {trees.card ? <Renderer tree={trees.card as SurfaceTree} content={content} data={data} actions={actions} /> : null}
        {shell.bubble ? (
          <Renderer
            tree={bubbleProps({ option: shell.bubble.option, none: shell.bubble.none, sizeDash: shell.bubble.size === null, costDash: shell.bubble.cost === null, metric: shownUnits === 'metric', noteOpen: costNoteOpen }, heart?.state ?? null) as SurfaceTree}
            content={content} data={data} actions={actions}
          />
        ) : null}
      </Box>
      {/* task-578 P5: the option rail under the card (its top follows the card height), with the lock note over it */}
      {railTreeWithNote ? <Renderer tree={railTreeWithNote as SurfaceTree} content={content} data={railData} actions={actions} /> : null}
      <Renderer tree={trees.page as SurfaceTree} content={content} data={data} actions={actions} />
      {toastTree}
      {trees.detail ? (
        <Sheet
          index={0}
          snapPoints={DETAIL_SNAP}
          handleComponent={null}
          enablePanDownToClose
          onClose={actions.close_detail}
          backdropComponent={backdrop}
          backgroundStyle={{ backgroundColor: H.inner }}
        >
          {trees.detailBar ? <Renderer tree={trees.detailBar as SurfaceTree} content={content} data={data} actions={actions} /> : null}
          <SheetScroll>
            <Box className={L.detailBody}>
              <Renderer tree={trees.detail as SurfaceTree} content={content} data={data} actions={actions} />
            </Box>
          </SheetScroll>
        </Sheet>
      ) : null}
      {trees.sheet ? (
        <Sheet
          index={sheetOpen ? 0 : -1}
          enablePanDownToClose
          onClose={actions.close_sheet}
          backdropComponent={backdrop}
          // task-525 C5 part 2 (MF-135, dated 2026-12-11; grounder Sonnet-C5-G525 ruling 5; B5:225): the Add lot size sheet only, radius 24 on top and the deep shadow.
          backgroundStyle={{ backgroundColor: H.inner, borderTopLeftRadius: SHEET.radius, borderTopRightRadius: SHEET.radius }}
          style={SHEET.shadow}
          handleIndicatorStyle={{ backgroundColor: H.buttonBorder }}
        >
          <SheetBody>
            <Renderer tree={trees.sheet as SurfaceTree} content={content} data={data} actions={actions} />
          </SheetBody>
        </Sheet>
      ) : null}
      {/* task-521 (MF-126): the options sheet, mounted only while open (the detail-sheet pattern); its list scrolls inside 60 % of the screen height. */}
      {optionsOpen && trees.options ? (
        <Sheet
          index={0}
          enablePanDownToClose
          onClose={actions.close_options}
          backdropComponent={backdrop}
          backgroundStyle={{ backgroundColor: H.inner }}
          handleIndicatorStyle={{ backgroundColor: H.buttonBorder }}
        >
          <Box testID="report-options" className={L.optionsCap}>
            <SheetScroll>
              <Renderer tree={trees.options as SurfaceTree} content={content} data={data} actions={actions} />
            </SheetScroll>
          </Box>
        </Sheet>
      ) : null}
      {settings}
    </Box>
  );
}
