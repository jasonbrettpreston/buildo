// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md §3.1 (SEARCH archetype profile)
//            docs/specs/03-mobile/100_mobile_parcel_cost_tool.md §2.6, §3, §4
//            Surface S-002 `mobile_parcel_search` —
//            scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_search.descriptor.json
//
// The SEARCH archetype's declared parameters, externalised. Spec 126 §3.1 row 4 makes
// `config.debounce_ms`, `config.min_query_len` and `guards.rate_bucket` REQUIRED descriptor
// answers; these constants are named after those descriptor fields so the value in the code and
// the value in the descriptor are checkable against each other by name, not by memory.
//
// Each constant carries the two sides of its truth: what the descriptor declares, and where the
// behaviour is actually enforced. None of these is a free choice made here.

// The debounce and the minimum query length have no constant here: config.debounce_ms and config.min_query_len of the generated slice are their one home (registered logic
// variables maxbld_page_debounce_ms and maxbld_page_min_query_len), read through the reader in SearchBinding.tsx.

// task-454 SEARCHFIX.6 (MORNING-DECISIONS.md:1494 "register them"; Spec 128 Rule 3): the candidate cap and the recent-search count have no constant here
// either: they are the registered settings maxbld_page_candidate_cap and maxbld_page_recent_max (config.candidate_cap and config.recent_max of the generated
// slice), read in SearchBinding.tsx and recentSearchesStore.ts. Prior text: SEARCH_CANDIDATE_LIMIT = 10 and SEARCH_RECENT_MAX = 3 were typed here.

// The SEARCH archetype's third declared parameter, `guards.rate_bucket`, is deliberately NOT
// mirrored here. It is `parcels-search:{uid}` over a 60 s window; its per-minute count is the server
// setting parcel_lookup_search_per_min (default 60, read by `src/app/api/parcels/lookup/route.ts`;
// task-454), it is enforced entirely server-side, and the client
// reacts to the 429 it produces rather than to the bucket's name. A TS constant nobody reads would
// be a second copy of a server fact with nothing keeping it honest — the descriptor's
// `guards.rate_bucket` is its one home.

// ── Brand tokens (Spec 117 §6.1) ────────────────────────────────────────────
// Surface-scoped shades of the roles already ratified in Spec 117 §3.2. They are NativeWind
// arbitrary-value classes rather than new entries in `mobile/tailwind.config.js`, because Spec 117
// §7 makes a change to the brand token table a two-file, same-commit obligation (mobile config +
// src/app/globals.css) — and these are deeper neighbours of existing roles, not new brand roles.
// The amber primary is `#f59e0b`, unchanged from §3.2.
//
// Every hex has exactly ONE definition site: here.
export const PARCEL_SEARCH_TOKENS = {
  /** Neutral 950 (bg) — §3.2 `#09090b`, deepened for the centred search field. */
  screenBg: 'bg-[#0e0e10]',
  /** Neutral 900 (card) — §3.2 `#18181b` verbatim. The search surface. */
  searchSurface: 'bg-[#18181b]',
  /** Between card and elevated — the suggestion chip. */
  chipBg: 'bg-[#161618]',
  /**
   * Neutral 800 — §3.2 `#27272a`. The pressed chip.
   * The `active:` variant is part of the literal on purpose: Tailwind generates a class only if
   * the FULL class string appears in a scanned file, so composing `active:${...}` at runtime would
   * silently produce a class that was never generated.
   */
  chipBgPressed: 'active:bg-[#27272a]',
  /** Softer than §3.2's `#3f3f46` border, for the search field. */
  borderSearch: 'border-[#2e2e33]',
  /** Softer still — candidate rows. */
  borderRow: 'border-[#2a2a2c]',
  /** The chip border. */
  borderChip: 'border-[#353437]',
  /** Primary — §3.2 `#f59e0b`, verbatim. */
  primaryText: 'text-[#f59e0b]',
  primaryBg: 'bg-[#f59e0b]',
  /** On-primary: AA-safe dark text on an amber fill. */
  onPrimaryText: 'text-[#472a00]',
  /** Text secondary — §3.2 `#a1a1aa` (zinc-400), verbatim. */
  textSecondary: 'text-zinc-400',
} as const;

/** Spec 117 §6.1 layout: the centred "Google-style" column never exceeds this width. */
export const SEARCH_MAX_WIDTH = 448;

// ── S-004 product shelf (operator ruling 2026-09-16 (c)) ────────────────────
// The MaxBLD product shell's three-tab shelf: Lookup · Tracked Lots · Account. Every screen in the
// parcel-tool Stack sits above it, so each reserves PARCEL_SHELF_HEIGHT at the bottom of its
// scroll content. The five-tab lead-gen bar (S-046) is hidden while these routes are focused.
export const PARCEL_SHELF_HEIGHT = 82;
/** Bottom padding is max(this, safe-area inset) — a device with no inset still gets breathing room. */
export const PARCEL_SHELF_MIN_BOTTOM_PAD = 24;

// ── S-072 Tracked Lots (Spec 117 §6.1; small pages v8 Daylight, frame 14 tracked-lots.html) ────────────────────────────────────
// Dated 2026-11-28 (task-269, McApp card 3, PLAN-269-v6 M2, M2b; RR-0533 "this new version is missing most of the key items", RR-0535, RR-0539; prior text kept as
// history: the dark S-072 hexes surface #131315, containerLow #1c1b1d, containerHigh #2a2a2c, outlineVariant #353437, primary #f59e0b, outline #a08e7a,
// tertiary #56e5a9 and error #ffb4ab of the hand-built screen, retired with TrackedLotRow.tsx and TrackedLotsHeader.tsx): the converted page's layout table,
// read by TrackedBinding.tsx. Data, not code: every class is a full literal of a Daylight report-* token of mobile/tailwind.config.js; the button rules of
// PARCEL_SEARCH_LAYOUT hold (one min-h- token of 44 or 48 px; a dark: twin for every vendored variant class in use).
// Dated 2026-12-12 (task-549, light path; RR-1090, RR-1101, RR-1104): NativeWind's rem is 14 on the phone, so every rem step drew at 7/8 of the approved
// mock (small-pages-v9 tracked-lots.html); the drawn spacing keys now carry the mock's px values, the title its -0.01em tracking and the top bar the mock's
// sh-1 shadow (shadow-report-small). Keys not drawn by that change keep their classes.
export const TRACKED_LOTS_LAYOUT = {
  screen: 'flex-1 bg-report-page',
  scroll: 'flex-1',
  /** mock .top: 56 px, the title on the left, Manage or Done at the right edge. */
  top: 'min-h-[56px] w-full flex-row items-center gap-[8px] border-b border-report-line bg-report-page px-[16px] shadow-report-small',
  /** mock h1 (:97): 22/28 700, letter-spacing -.01em. */
  title: 'flex-1 text-[22px] leading-[28px] font-bold tracking-[-0.22px] text-report-ink',
  /** mock .btn.g.sm: a 44 px text button, 15/20 600, underlined. */
  manage: 'min-h-[44px] -mr-[12px] px-[12px] bg-transparent dark:bg-transparent active:bg-report-tile dark:active:bg-report-tile',
  manageText: 'text-[15px] leading-[20px] font-semibold text-report-ink underline',
  /** mock .screen: 24 px top, 16 px sides, 24 px between groups. */
  column: 'w-full gap-[24px] px-[16px] pt-[24px]',
  /** mock .sec-h: 12/16 600, uppercase, letter-spaced, soft. */
  meta: 'text-[12px] leading-[16px] font-semibold uppercase tracking-[0.72px] text-report-soft',
  list: 'w-full border-b border-report-line',
  /** task-531 C2 (dated 2026-12-09; RR-0974 option C, RR-0973; tracked-lots.html:42-62): the list of white boxes, 12 px between boxes and above the first
   *  (frame --sp-3); Manage keeps the hairline list above. */
  boxList: 'w-full gap-[12px] pt-[12px]',
  /** frame .rows > a.rbx: one white box per lot, the whole box a route (radius 12, card tokens, sh-1, padding 16 16 16 12 from the right). */
  box: 'h-auto sm:h-auto min-h-[44px] w-full flex-row items-start justify-between gap-[12px] rounded-[12px] border border-report-line bg-report-card dark:bg-report-card shadow-report-small pt-[16px] pb-[16px] pl-[16px] pr-[12px] active:bg-report-tile dark:active:bg-report-tile',
  /** frame .rbx .txt (gap 12), .hd and .ls (gap 2). */
  boxText: 'min-w-0 flex-1 gap-[12px]',
  head: 'gap-[2px]',
  lines: 'gap-[2px]',
  /** frame .oc .rt: the report line, the mark then the title, 6 px apart; 12/16 600 muted; "Report" in amber (RR-0969 to RR-0971). */
  reportLine: 'flex-row items-center gap-[6px]',
  liMark: 'h-[14px] w-[14px] rounded-[3px] border border-report-wordmark',
  reportText: 'text-[12px] leading-[16px] font-semibold text-report-muted',
  reportWord: 'text-report-amber-ink',
  /** frame .rbx .hd .ad: 22/28 bold, the biggest text on the box (RR-0973). */
  boxAddress: 'text-[22px] leading-[28px] font-bold tracking-[-0.22px] text-report-ink',
  /** frame .rbx .ls .m: 13/18 muted, the value in 600 ink (.m b). */
  boxLine: 'text-[13px] leading-[18px] font-normal text-report-muted',
  boxValue: 'font-semibold text-report-ink',
  /** RR-0974 (a): 2 px plus 8 px is 10 px above the nearby group (frame --sp-2); (b) 4 px between the label and the pill (frame --sp-1). Prior: mt-2 gap-1. */
  boxNearby: 'mt-[8px] items-start gap-[4px]',
  /** frame .dpill margin kept on the rows after the first, where the label is spoken only. */
  boxPillAfter: 'mt-[4px]',
  selfStart: 'self-start',
  /** mock .rows > a: a hairline above, 12 px top and bottom; the whole row is one button. */
  row: 'h-auto sm:h-auto min-h-[44px] w-full flex-row items-start justify-between gap-[12px] rounded-none border-t border-report-line px-0 py-[12px] bg-transparent dark:bg-transparent active:bg-report-tile dark:active:bg-report-tile',
  /** mock .rows > div (Manage): the same row, not a button. */
  rowStatic: 'w-full flex-row items-center justify-between gap-[12px] border-t border-report-line py-[12px]',
  rowText: 'min-w-0 flex-1 gap-[4px]',
  /** mock .rows .ad: 18/24 bold. */
  address: 'text-[18px] leading-[24px] font-bold text-report-ink',
  /** mock .rows .m: 14/20 muted, the value in 600 ink. */
  line: 'text-[14px] leading-[20px] font-normal text-report-muted',
  value: 'text-[14px] leading-[20px] font-semibold text-report-ink',
  nearby: 'flex-row flex-wrap items-center gap-[8px]',
  /** mock .vh: the label kept for the screen reader on the rows after the first. */
  spokenOnly: 'absolute h-px w-px overflow-hidden opacity-0',
  /** mock .dpill: the one green dot (#1a7340, DECISIONS item 11) and the 13/18 600 ink text on the tile. */
  pill: 'flex-row items-center gap-[6px] rounded-full border border-report-button-border bg-report-tile py-[3px] pl-[8px] pr-[10px]',
  pillDot: 'h-[7px] w-[7px] rounded-full bg-report-ok',
  pillText: 'text-[13px] leading-[18px] font-semibold text-report-ink',
  /** task-531 C2 (frame .oc .chev, margin-top 23 px): the chevron level with the address. Prior value 'mt-[2px] text-report-soft'; the colour is the Icon's. Retired
   *  with RR-0971 ("and that's it": no View report element): viewReport, mark and viewReportText. */
  chevron: 'mt-[23px]',
  /** mock .btn.d.sm: Remove, a 44 px text button in the refused red. */
  remove: 'min-h-[44px] flex-row gap-1 px-3 bg-transparent dark:bg-transparent active:bg-report-tile dark:active:bg-report-tile',
  removeText: 'text-[15px] leading-[20px] font-semibold text-report-no',
  removeIcon: 'text-report-no',
  /** mock .banner.n: the notice on the card, the text and Dismiss on one line. */
  notice: 'w-full flex-row items-center justify-between gap-3 rounded-xl border border-report-line bg-report-card py-1 pl-4 pr-1 shadow-report-card',
  noticeText: 'flex-1 text-[14px] leading-[20px] font-normal text-report-ink',
  /** mock .illus: the drawing on a rounded white card with the warm shadow. */
  drawing: 'w-full overflow-hidden rounded-[20px] bg-report-card shadow-report-card',
  emptyHead: 'w-full gap-2',
  emptyTitle: 'text-[18px] leading-[24px] font-bold text-report-ink',
  emptyBody: 'text-[16px] leading-[24px] font-normal text-report-muted',
  /** mock .btn.p: the one amber action of the page, 48 px. */
  primary: 'min-h-[48px] w-full rounded-xl',
  primaryText: 'text-[16px] leading-[24px] font-bold text-report-ink',
  /** mock state 7: three grey row blocks. */
  skeleton: 'w-full gap-6',
  skeletonRow: 'w-full gap-2',
  barHead: 'h-[18px] w-[220px] rounded-md bg-report-line',
  barLine: 'h-[14px] w-[170px] rounded-md bg-report-sky',
  barLineLong: 'h-[14px] w-[190px] rounded-md bg-report-sky',
  /** mock .err and .btn.s. */
  error: 'text-[14px] leading-[20px] font-normal text-report-no',
  retry: 'min-h-[48px] w-full rounded-xl bg-report-button dark:bg-report-button border-report-button-border dark:border-report-button-border',
  retryText: 'text-[16px] leading-[24px] font-semibold text-report-ink',
  /** mock .lead. */
  offline: 'text-[16px] leading-[24px] font-normal text-report-muted',
} as const;

/** Sizes the parts take as numbers (icons, the mark, the drawing). */
// task-531 C2 (dated 2026-12-09): mark and markViewBox retire with the View report mark; liMark and liMarkViewBox draw the 12 px Lot Intelligence house inside
// its 14 px tile (BUILD_LI_MARK's 28 box less its 2 px frame: the view box '2 2 24 24').
export const TRACKED_LOTS_SIZES = { icon: 18, liMark: '12', liMarkViewBox: '2 2 24 24', drawingViewBox: '0 0 358 196', drawingHeight: '196' } as const;

/**
 * Colour values for the parts that take a colour, not a class (the icons, the mark, the drawing). The report mark is the 24-47 px glyph house-mark-32.svg
 * of the brand README (tracked-lots.html:12-37, "Do not recolour the mark"); its lot stroke #d98a00, lot fill and house shade #e6dfd2 have no phone token
 * (PLAN-269-v6 section 2). The drawing is the mock's state 6 figure, its colours as drawn.
 */
export const TRACKED_LOTS_HEX = {
  icon: '#655f55', // report-soft (mock .chev)
  remove: '#b3261e', // report-no
  ink: '#1d1b18', // report-ink
  white: '#ffffff', // report-card
} as const;

/** task-531 C2 (dated 2026-12-09; RR-0969 to RR-0971, frame option C .oc .rt .bpr-mark; prior: TRACKED_REPORT_MARK, the 24 px house-mark-32 polygons of View
 *  report, and its three hexes markLotFill, markLotStroke and markHouseShade, retired with it): the Lot Intelligence house of the report line, the path of
 *  BUILD_LI_MARK (mobile/src/constants/buildAnimation.ts, 'M7 20V12l7-5 7 5v8') as four lines in its amber; the rounded square is the liMark tile's border.
 *  This file stays import-free (SV-GEN GEN-SOURCE-IMPORT), so the stroke and width are typed here and pinned equal to BUILD_LI_MARK by
 *  mobile/__tests__/trackedScreens.golden.test.ts (T3). The round caps of the plan are not drawn: strokeLinecap is not a non-display key of scripts/surfaces/_schema/bindings.json (SV-SBIND), which this card does not change. */
export const TRACKED_LI_MARK = [
  { key: 'li-left', x1: '7', y1: '20', x2: '7', y2: '12' },
  { key: 'li-roof-left', x1: '7', y1: '12', x2: '14', y2: '7' },
  { key: 'li-roof-right', x1: '14', y1: '7', x2: '21', y2: '12' },
  { key: 'li-right', x1: '21', y1: '12', x2: '21', y2: '20' },
].map((l) => ({ ...l, stroke: '#b45309', strokeWidth: '2' }));

/** The empty state's drawing (tracked-lots.html state 6): every rect as four corners, the round shrubs as octagons, the road's dashed line. */
export const TRACKED_EMPTY_DRAWING: readonly { key: string; points: string; fill: string; stroke?: string; strokeWidth?: string }[] = [
  { key: 'ground-1', points: '0,0 358,0 358,196 0,196', fill: '#ede8de' },
  { key: 'lot-1', points: '-14,18 34,18 34,146 -14,146', fill: '#f7f4ee', stroke: '#ddd5c7' },
  { key: 'shadow-1', points: '-2,51 28,51 28,103 -2,103', fill: 'rgba(70,50,20,.12)' },
  { key: 'house-1', points: '-5,46 25,46 25,98 -5,98', fill: '#ffffff', stroke: '#d9d0c1' },
  { key: 'shrub-1', points: '-6.1,125 2.1,125 5,127.9 5,136.1 2.1,139 -6.1,139 -9,136.1 -9,127.9', fill: '#d9ddc8', stroke: '#c3c9ad' },
  { key: 'lot-2', points: '34,18 82,18 82,146 34,146', fill: '#f7f4ee', stroke: '#ddd5c7' },
  { key: 'shadow-2', points: '45,55 77,55 77,120 45,120', fill: 'rgba(70,50,20,.12)' },
  { key: 'house-2', points: '42,50 74,50 74,115 42,115', fill: '#ffffff', stroke: '#d9d0c1' },
  { key: 'shrub-2', points: '63.31,124 72.69,124 76,127.31 76,136.69 72.69,140 63.31,140 60,136.69 60,127.31', fill: '#d9ddc8', stroke: '#c3c9ad' },
  { key: 'lot-3', points: '82,18 130,18 130,146 82,146', fill: '#f7f4ee', stroke: '#ddd5c7' },
  { key: 'shadow-3', points: '92,59 126,59 126,119 92,119', fill: 'rgba(70,50,20,.12)' },
  { key: 'house-3', points: '89,54 123,54 123,114 89,114', fill: '#ffffff', stroke: '#d9d0c1' },
  { key: 'shrub-3', points: '88.73,123 99.27,123 103,126.73 103,137.27 99.27,141 88.73,141 85,137.27 85,126.73', fill: '#d9ddc8', stroke: '#c3c9ad' },
  { key: 'lot-4', points: '130,18 178,18 178,146 130,146', fill: '#f7f4ee', stroke: '#ddd5c7' },
  { key: 'shadow-4', points: '141.5,51 172.5,51 172.5,106 141.5,106', fill: 'rgba(70,50,20,.12)' },
  { key: 'house-4', points: '138.5,46 169.5,46 169.5,101 138.5,101', fill: '#ffffff', stroke: '#d9d0c1' },
  { key: 'shrub-4', points: '159.9,125 168.1,125 171,127.9 171,136.1 168.1,139 159.9,139 157,136.1 157,127.9', fill: '#d9ddc8', stroke: '#c3c9ad' },
  { key: 'lot-5', points: '178,18 226,18 226,146 178,146', fill: '#fdfcf9', stroke: '#ddd5c7' },
  { key: 'shrub-5', points: '185.31,124 194.69,124 198,127.31 198,136.69 194.69,140 185.31,140 182,136.69 182,127.31', fill: '#d9ddc8', stroke: '#c3c9ad' },
  { key: 'lot-6', points: '226,18 274,18 274,146 226,146', fill: '#f7f4ee', stroke: '#ddd5c7' },
  { key: 'shadow-5', points: '238,59 268,59 268,122 238,122', fill: 'rgba(70,50,20,.12)' },
  { key: 'house-5', points: '235,54 265,54 265,117 235,117', fill: '#ffffff', stroke: '#d9d0c1' },
  { key: 'shrub-6', points: '254.73,123 265.27,123 269,126.73 269,137.27 265.27,141 254.73,141 251,137.27 251,126.73', fill: '#d9ddc8', stroke: '#c3c9ad' },
  { key: 'lot-7', points: '274,18 322,18 322,146 274,146', fill: '#f7f4ee', stroke: '#ddd5c7' },
  { key: 'shadow-6', points: '285,51 317,51 317,109 285,109', fill: 'rgba(70,50,20,.12)' },
  { key: 'house-6', points: '282,46 314,46 314,104 282,104', fill: '#ffffff', stroke: '#d9d0c1' },
  { key: 'shrub-7', points: '281.9,125 290.1,125 293,127.9 293,136.1 290.1,139 281.9,139 279,136.1 279,127.9', fill: '#d9ddc8', stroke: '#c3c9ad' },
  { key: 'lot-8', points: '322,18 370,18 370,146 322,146', fill: '#f7f4ee', stroke: '#ddd5c7' },
  { key: 'shadow-7', points: '332,55 366,55 366,108 332,108', fill: 'rgba(70,50,20,.12)' },
  { key: 'house-7', points: '329,50 363,50 363,103 329,103', fill: '#ffffff', stroke: '#d9d0c1' },
  { key: 'shrub-8', points: '351.31,124 360.69,124 364,127.31 364,136.69 360.69,140 351.31,140 348,136.69 348,127.31', fill: '#d9ddc8', stroke: '#c3c9ad' },
  { key: 'ground-2', points: '0,150 358,150 358,156 0,156', fill: '#f4f1eb' },
  { key: 'ground-3', points: '0,156 358,156 358,196 0,196', fill: '#e4ded3' },
  { key: 'shadow-8', points: '189,55 221,55 221,115 189,115', fill: 'rgba(70,50,20,.12)' },
  { key: 'this-house', points: '186,50 218,50 218,110 186,110', fill: '#ffffff', stroke: '#d9d0c1' },
  { key: 'shadow-9', points: '195,123 215,123 215,139 195,139', fill: 'rgba(70,50,20,.12)' },
  { key: 'house-8', points: '192,118 212,118 212,134 192,134', fill: '#ffffff', stroke: '#d9d0c1' },
  { key: 'this-lot-line', points: '178,18 226,18 226,146 178,146', fill: 'none', stroke: '#1d1b18',strokeWidth: '2.5' },
];
export const TRACKED_EMPTY_ROAD_LINE = { key: 'road-line', x1: '0', y1: '176', x2: '358', y2: '176', stroke: '#ffffff', strokeWidth: '2', strokeDasharray: '14 12' } as const;

export const PARCEL_SHELF_HEX = {
  /** Screen ground behind the shelf — Spec 117 §6.1, the same `#0e0e10` as the search surface. */
  screen: '#0e0e10',
  /** The shelf itself: `#131315` at 95%. */
  shelf: 'rgba(19,19,21,0.95)',
  /** zinc-800 top border. */
  border: '#27272a',
  /** Inactive tab icon + label. */
  inactive: '#9ca3af',
} as const;

/** Raw hex for props that take a colour value rather than a class (icons, ActivityIndicator). */
export const PARCEL_SEARCH_HEX = {
  primary: '#f59e0b',
  /** Paired with `primaryBg` — an icon sitting ON the amber fill. */
  onPrimary: '#472a00',
  textSecondary: '#a1a1aa',
  textMuted: '#71717a',
  placeholder: '#52525b',
} as const;

// ── MF-35 layout table (Spec 117 §6.1 and its dated note 2026-11-10; P35-D11) ─────────────────────────────────────────────────────────────
// The class strings and numbers the search page's binding (mobile/src/components/surfaces/SearchBinding.tsx) hands to the React Native
// Reusables parts. Data, not code: every class is a FULL literal so NativeWind generates it (a composed `dark:${x}` would silently not exist).
// Rules pinned by mobile/__tests__/parcelScreens.golden.test.ts:
//   - 44 px is `min-h-[44px]` (NativeWind's rem is 14 here, so `min-h-11` is 38.5 px; plan F-A); no other `min-h-` token on a Button or Input;
//   - every `dark:` token of a vendored variant in use has a twin with the same chain (`dark:bg-`, `dark:border-`, `dark:active:bg-`; P35-D2 a),
//     so light-mode and dark-mode phones look the same;
//   - every Text carries an explicit size, weight and colour (the RNR Text base is `text-foreground text-base`).
// The S-002 hexes are the §6.1 values above; the RNR roles (`bg-primary`, `border-primary`) come from the generated theme (Spec 117 §7 note).
export const PARCEL_SEARCH_LAYOUT = {
  screen: 'flex-1 bg-report-page',
  scroll: 'flex-1',
  // task-480 commit 6 (dated 2026-12-01; items 3, 4, 5, 6 and 7; the phone walk PHONE-WALK-FINDINGS-20261126.md:4; the accepted mock screens 1 and 2,
  // RR-0517 MD:2681, ~/Buildo-scratch/mcfrontend/search-loading-v2/index.html :31-63): sizes in px (NativeWind's rem is 14 here). Prior values kept as text:
  // the search column 'w-full px-4' (L.column, still the other pages'); header 'items-center pt-10 pb-6'; wordmark and accent 'text-2xl font-bold tracking-tight'; tagline 'mt-1 text-[12px] font-semibold
  // uppercase tracking-widest text-report-muted'; bar pl-4; drop with no padding; rows px-4 py-[6px]; msg px-4 py-3; legal mt-6 under the column; allowance
  // mt-4 12/16; the recent searches as pills (chipRow, chip, chipPill, chipText).
  /** The shared column of the parcel-tool pages (lotMap.ts reads this table; their goldens do not move). */
  column: 'w-full px-4',
  /** task-480 item 3 (mock .screen sides 20): the search page's own column. */
  searchColumn: 'w-full px-[20px]',
  /** The lockup: 96 above, 36 below, gap 2 (mock .wm); with the drop-down open 44 above and 24 below (mock :163), keyed on showCount.
   *  task-523 C1 (dated 2026-12-07; RR-0896 (3)(c) "Reduce the spacing between lot intelligence and MaxBLD"; Small Pages v7 search.html:38 gap 2px): prior gap-[6px]. */
  header: 'items-center gap-[2px] pt-[96px] pb-[36px]',
  headerOpen: 'items-center gap-[2px] pt-[44px] pb-[24px]',
  /** 800 40/44 (mock .wm .w): the system face, so 800 shows on iPhone and falls to bold elsewhere (no font load exists). */
  wordmark: 'text-[40px] leading-[44px] font-extrabold tracking-[-0.035em] text-report-ink',
  wordmarkAccent: 'text-[40px] leading-[44px] font-extrabold tracking-[-0.035em] text-report-amber-ink',
  tagline: 'text-[9px] leading-[12px] font-semibold uppercase tracking-[0.18em] text-report-soft',
  pill: 'flex-row items-center gap-1 rounded-full border border-report-field bg-report-card py-1 pl-4 pr-1',
  // task-465 (McFixV2.1; RR-0483, RR-0487 approved mock MOCK-465-approved.html .box/.bar/.drop/.rowi/.msg/.hint): the box is one object; closed it is
  // a pill, open the drop-down hangs from it under a thin grey line. rounded-[26px] (not rounded-full, which turns a tall box into a capsule).
  // task-523 C1 (dated 2026-12-07; RR-0890 (3)(b), the walk "Couldn't find a LinkingContext context"): the closed box carries the mock's sh-1
  // (search.html:41, tailwind report-small), so the shadow variable is set on the first render and NativeWind never upgrades the box when the drop-down
  // opens (its development upgrade warning reads the LinkingContext getter, which throws). Prior closed value kept as text: no shadow token.
  box: 'w-full overflow-hidden rounded-[26px] border border-report-field bg-report-card shadow-report-small',
  /** task-480 item 3 (mock .box.open): the open box lifts to the card shadow (mock sh-2). task-523: the closed box now draws sh-1 (prior comment: "the closed
   *  shadow is 6 percent in the mock and is not drawn"). */
  boxOpen: 'w-full overflow-hidden rounded-[26px] border border-report-field bg-report-card shadow-report-card',
  bar: 'min-h-[52px] flex-row items-center gap-2 py-1 pl-[20px] pr-[6px]',
  /** task-480 item 2 (mock .go): one 44 px slot at the right edge of the box, always: the glass at rest, the spinner while fetching. */
  spinnerSlot: 'h-[44px] w-[44px] items-center justify-center',
  drop: 'w-full border-t border-report-line pt-[10px] pb-[6px]',
  /** A drop-down row: 48 px, the address only (P35-D15 b: no area line); the first row has no top rule (mock .rowi:first-child). */
  // task-480 item 7 (mock .rowi): 52 px reached by padding (16 + 20 + 16) on the 48 px floor, sides 20.
  row: 'h-auto sm:h-auto min-h-[48px] w-full flex-row items-center justify-start gap-3 rounded-none border-t border-report-line px-[20px] py-[16px] bg-transparent dark:bg-transparent active:bg-report-page dark:active:bg-report-page',
  rowFirst: 'h-auto sm:h-auto min-h-[48px] w-full flex-row items-center justify-start gap-3 rounded-none px-[20px] py-[16px] bg-transparent dark:bg-transparent active:bg-report-page dark:active:bg-report-page',
  rowText: 'flex-1 text-[15px] leading-[20px] font-medium text-report-ink',
  /** One answer line in the drop-down (the miss, outside Toronto, the prompt): an icon, a 15/20 line and a 13/18 line under it. */
  msg: 'w-full flex-row items-start gap-3 px-[20px] pt-[14px] pb-[12px]', // task-480 item 7 (mock .msg 14/20/12)
  msgBody: 'flex-1',
  msgTitle: 'text-[15px] leading-[20px] font-normal text-report-ink',
  msgSub: 'mt-[2px] text-[13px] leading-[18px] font-normal text-report-soft',
  /** The one line under the rows after Enter (mock .hint): more than one match, or the refine line. */
  hint: 'border-t border-report-line px-4 pt-2 pb-[10px] text-[12px] leading-[16px] font-normal text-report-soft',
  input:
    'flex-1 h-[44px] min-h-[44px] rounded-none border-0 bg-transparent dark:bg-transparent px-0 py-0 text-[16px] font-normal text-report-ink shadow-none placeholder:text-report-soft',
  /** MF-58: the legal line under the address input (ruling 2026-11-10 items 16 and 5); 13/18 muted as small pages v8 (.legal).
   *  task-465 (finding 6, mock .legal): smaller and quieter, 11/15 in report-soft (the mock's #8a8172 is under WCAG AA on the page; report-soft is 5.61:1). */
  // task-523 C1 (mock search.html:49 .count + .legal { margin-top:10px; padding-top:0 }): the line sits 10 under the pill; prior 'pt-[16px] pb-[12px] ...'.
  legal: 'mt-[10px] pt-0 pb-[12px] px-[20px] text-center text-[11px] leading-[15px] font-normal text-report-soft', // task-480 item 6 (mock .legal): pinned after the scroll, above the shelf
  /** SRCH.A6 (task-320): the reports-left line under the box, v8 .small: one small centred muted line. task-465 (mock .count): 12/16 in report-soft. */
  // task-523 C1 (dated 2026-12-07; RR-0896 (3)(b) "above the This is an estimate - within a bubble ... More visible than this is an estimate line";
  // Small Pages v7 search.html:48 .count, 600 12/16, padding 6 14, a 1 px line border, card fill): the pill. Prior value kept as text:
  // 'mt-[28px] text-center text-[11px] leading-[15px] font-normal text-report-soft' under the box.
  allowance: 'self-center rounded-full border border-report-button-border bg-report-card px-[14px] py-[6px] text-[12px] leading-[16px] font-semibold text-report-muted',
  /** task-480 item 5 (mock .recent, .rrow; RR-0575): the titled list of recent searches, 40 above; each row a Button (the 44 px floor) reaching the mock's
   *  46 px by padding (13 + 20 + 13), the clock, gap 12, the address 14/20 in report-muted; a hairline above every row but the first. */
  recent: 'mt-[40px] w-full',
  recentTitle: 'mb-[4px] text-[11px] leading-[15px] font-semibold uppercase tracking-[0.1em] text-report-soft',
  recentRowFirst: 'h-auto sm:h-auto min-h-[44px] w-full flex-row items-center justify-start gap-3 rounded-none px-0 py-[13px] bg-transparent dark:bg-transparent active:bg-report-page dark:active:bg-report-page',
  recentRow: 'h-auto sm:h-auto min-h-[44px] w-full flex-row items-center justify-start gap-3 rounded-none border-t border-report-line px-0 py-[13px] bg-transparent dark:bg-transparent active:bg-report-page dark:active:bg-report-page',
  recentText: 'flex-1 text-[14px] leading-[20px] font-normal text-report-muted',
  notice: 'mt-3 rounded-xl bg-report-card border-report-button-border',
  /** The v8 error banner: the report's refused fill and ring. */
  noticeError: 'mt-3 rounded-xl bg-report-no-fill border-report-no-ring',
  noticeText: 'text-sm font-normal text-report-no',
  /** The notice icon colours: the report's refused colour; the entitlement lock is the amber-as-text ink. */
  noticeIcon: 'text-report-no',
  entitlementIcon: 'text-report-amber-ink',
  noticeTextNeutral: 'text-sm font-normal text-report-muted',
  retry: 'mt-2 min-h-[44px] rounded-xl',
  retryText: 'text-xs font-semibold text-report-ink',
  listHeader: 'mt-4 flex-row items-center justify-between',
  rail: 'text-[12px] font-semibold uppercase tracking-wider text-report-soft',
  badge: 'text-[12px] font-semibold uppercase tracking-wider text-report-amber-ink',
  card:
    'mt-2 h-auto sm:h-auto min-h-[44px] w-full flex-col items-start justify-start rounded-[20px] px-3 py-3 bg-report-card dark:bg-report-card border-report-line dark:border-report-line active:bg-report-sky dark:active:bg-report-sky',
  cardChecked:
    'mt-2 h-auto sm:h-auto min-h-[44px] w-full flex-col items-start justify-start rounded-[20px] px-3 py-3 bg-report-card dark:bg-report-card border-report-ink dark:border-report-ink active:bg-report-sky dark:active:bg-report-sky',
  cardRow: 'w-full flex-row items-center justify-between gap-2',
  cardText: 'flex-1 text-base font-normal text-report-ink',
  // task-465 (O12; mock .rowi .a b i): the typed part is bold and the rest medium, both ink (prior: the differing part in amber, P35-D17 a).
  segment: 'text-[15px] leading-[20px] font-bold text-report-ink',
  segmentDiffers: 'text-[15px] leading-[20px] font-medium text-report-ink',
  select: 'mt-4 min-h-[44px] w-full rounded-xl',
  selectText: 'text-base font-bold text-report-ink',
  refine: 'mt-3 text-center text-xs font-normal text-report-soft',
  /** MF-46 follow-up (P35-D18 a, dated 2026-11-12): the "Report incorrect address match" link under SELECT. */
  report: 'mt-2 min-h-[44px] self-center',
  reportText: 'text-xs font-semibold text-report-ink underline',
  miss: 'mt-10 items-center',
  missText: 'mt-2 text-center text-base font-normal text-report-muted',
  prompt: 'mt-10 text-center text-base font-normal text-report-soft',
} as const;

/** Icon sizes in px (lucide `size`), the legacy values (Spec 117 §6.1). */
// task-480 commit 6 (dated 2026-12-01; mock .go 20 px, .rrow 18 px): + glass 20 and recent 18.
export const PARCEL_SEARCH_ICON = { field: 18, notice: 14, miss: 20, button: 16, row: 18, msg: 18, glass: 20, recent: 18 } as const;

/** The scroll content's bottom padding: the S-004 shelf plus the legacy 24 (the sum stays out of the binding: FE-05). */
export const SEARCH_BOTTOM_PADDING = PARCEL_SHELF_HEIGHT + 24;
