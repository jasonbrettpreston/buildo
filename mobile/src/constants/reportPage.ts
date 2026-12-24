// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md §11b.2 dated note 2026-11-11 (MF-48: the mobile REPORT binding),
//            §11b.1 dated note 2026-11-11 (Button and a plain View, no new component kind), approved mock v21 (oq "mock v21: APPROVED",
//            rulings 1 a and 2: the named report-* colours; MF-57 D-E: one muted pending style).
//
// MF-48 · the class table of the mobile v21 report page (the MF-35 form: one import-free layout table the binding reads, P35-D11). Every colour
// is a named report-* key of mobile/tailwind.config.js (the twin of the web --color-report-*); sizes follow the web ReportPage.tsx classes.
// NativeWind's rem is 14 here, so the 44 px touch target is min-h-[44px] (bindings.json touch_targets.mobile). No value, no text: those are the
// page view's (the server's) and reach the screen only through part refs.

/** The one muted pending style (MF-57 D-E): appended LAST to a slot's class, so the vendored cn (tailwind-merge) resolves it last-wins. */
export const REPORT_PENDING = 'text-[14px] leading-[20px] font-normal text-report-quiet normal-case tracking-normal';

/** Hex values a React Native prop needs as a value (not a class): the spinner and the sheet chrome. Twins of mobile/tailwind.config.js. */
export const REPORT_HEX = {
  amber: '#f59e0b',
  inner: '#f4f1eb',
  buttonBorder: '#d9d0c1',
  // MF-83 group 2: stroke and fill values the lot-view svg needs as props (twins of the report-* keys)
  card: '#ffffff',
  line: '#e9e3d8',
  ink: '#1d1b18',
  muted: '#4d4841',
  amberInk: '#9a4a07',
  amberSoft: '#fdf1d8',
  sky: '#efe9df',
  // task-267 (approved mock MOCK-LOADING-ENDINGS-v3 .tick, RR-0491): the done line tick stroke, the twin of report-ok in mobile/tailwind.config.js
  ok: '#1a7340',
  // task-480 commit 6 (dated 2026-12-01; RR-0651 item 1, RR-0575): the search placeholder (report-soft) and the clock rows' icon (report-field), twins of mobile/tailwind.config.js
  soft: '#655f55',
  field: '#8a8172',
  // task-532 (MF-131; RR-0545 Daylight everywhere): the sheet backdrop colour, the twin of report-scrim in mobile/tailwind.config.js (B5 :224 the scrim)
  scrim: '#1d1b1847',
} as const;

/** task-519 (MF-122): the project card description's lines on screen (a prop, not a class; the Text holds the whole City text). */
export const REPORT_CARD = { descLines: 3 } as const;

/** MF-106 (task-484 commit 5): the heart icon's size (a prop, not a class) and its two colours, twins of report-amber-ink and report-muted. */
export const REPORT_HEART = { size: 22, on: REPORT_HEX.amberInk, off: REPORT_HEX.muted, none: 'transparent' } as const;

/** task-521 (MF-126; Question 1 PENDING, the recommended default built meanwhile; v3 B-current.html:1079 the chevron beside the address): the bar's down
 *  chevron (a prop, not a class), in the muted colour; a no to Question 1 removes it. */
// task-532 (MF-131; B5 :1080 .abar-c 16 px in the soft colour; prior value size 18 in the muted colour).
export const REPORT_BAR_CHEVRON = { size: 16, color: REPORT_HEX.soft } as const;

/** task-532 (MF-131; B5 :57, :1080 the 22 px back chevron): the bar's and the See details bar's Back icon (a prop, not a class). */
export const REPORT_BACK = { size: 22, color: REPORT_HEX.ink } as const;
/** task-565 (MF-153 C3; the mock's .v4-rb svg 20 x 20, M:922): the top bar's Back chevron at 20 pt; the See details back and the Lock keep REPORT_BACK (22). */
export const REPORT_BAR_BACK = { size: 20, color: REPORT_HEX.ink } as const;
/** task-578 P5 (MF-165; .oc-ck 14 px #9a5a0a, .oc-lk 12 px, M:1400-1402): the rail chip's check and lock glyphs (the check colour is the report-rail-check twin). */
export const REPORT_RAIL_ICON = { check: 14, lock: 12, checkColor: '#9a5a0a', lockColor: REPORT_HEX.ink } as const;
/** task-565 (MF-153 C5; the mock's .v11-heart svg 20 and .v12-i svg 13, M:1365, M:1470): the bubble's heart and the cost (i) icon sizes (props, not classes). */
export const REPORT_BUBBLE = { heart: 20, info: 13, infoColor: REPORT_HEX.muted } as const;
/** task-565 (MF-153 C5; plan 5.5, a deviations row under FE-45 in the census; the mock's titleOf with rt=d, M:6284, M:6289): the bubble title drops the
 *  roof word where a roof chip shows the roof: the closed pair of roof words, anchored at the end after the separator. Data, not a rule in the binding. */
export const REPORT_TITLE_DROP = { sep: ' · ', words: ['Pitched Roof', 'Flat Roof'] } as const;

/** task-532 (MF-131; B5 :380 two lines over a reserved 32 px): the glance title's lines on the page (a prop, not a class). */
export const REPORT_GLANCE = { titleLines: 2 } as const;

/** task-532 (MF-131; B5 :1810-1835 See details as a full-height page): the detail sheet's one snap point (a prop, not a class). */
export const REPORT_DETAIL = { snap: ['100%'] } as const;

/** task-525 C5 part 2 (MF-135, dated 2026-12-11; grounder Sonnet-C5-G525 ruling 5; B5:225 .sheet radius 24 24 0 0 and --sh-3): the Add lot size sheet's
 *  top radius and its deep shadow as React Native style values (gorhom styles it through props, not classes). One layer, the main layer of --sh-3, the
 *  twin of tailwind report-deep (0 24px 64px -12px rgba(70,50,20,0.22)); React Native has no spread, so the -12 px is not carried. */
export const REPORT_SHEET = {
  radius: 24,
  shadow: { shadowColor: 'rgb(70,50,20)', shadowOffset: { width: 0, height: 24 }, shadowOpacity: 0.22, shadowRadius: 32, elevation: 24 },
} as const;

export const REPORT_PAGE_LAYOUT = {
  host: 'flex-1 bg-report-page',
  scroll: 'flex-1 bg-report-page',
  // task-565 (MF-153 C2; Spec 135 FE-76; dated 2026-12-23): the 430 px cap is retired; the column's width cap is the derived style shell.column (maxWidth colW:
  // 430 on a phone, the window less 24 a side on a tablet, reportSizing.ts). Prior: 'mx-auto w-full max-w-[430px] gap-[32px] px-[16px] pb-[48px] pt-[24px]'.
  column: 'mx-auto w-full gap-[32px] px-[16px] pb-[48px] pt-[24px]',
  // task-565 (MF-153 C2; the mock's picture card .v10-card M:1266-1267, the wordmark .v10-wmk M:1324-1325, the state screens S56 M:9559-9570): the classes
  // the sizes do not carry; every size is the derived style (shell.card, shell.wordmark, shell.state) from reportSizing.ts.
  shellCard: 'relative overflow-hidden bg-report-stage',
  cardFill: 'absolute left-0 right-0 top-0 bottom-0',
  cardPicture: 'absolute left-0 right-0 top-0 bottom-0',
  cardWordmark: 'font-extrabold',
  // task-565 C7 (grounder ruling G-C7-shell-rows item 6): the BLD tail carries the wordmark's own 13/16 and -0.39 px, as the Text default text-base would
  // win over the inherited sizes on the nested Text (16/24 measured); precedent :530. Prior: 'font-extrabold text-report-wordmark'.
  cardWordmarkTail: 'text-[13px] leading-[16px] tracking-[-0.39px] font-extrabold text-report-wordmark',
  chipBand: 'justify-center',
  shellState: 'items-stretch justify-center',
  lifecycle: 'flex-1 items-center justify-center gap-[12px] bg-report-page px-[16px] py-[56px]',
  lifecycleText: 'text-center text-[16px] leading-[24px] font-normal text-report-muted',
  // MF-48 Stage B (B-4 b; nav audit #3 / review F-11): the error state's Retry and the screen's Back, in the existing hide / cancel button styles
  // task-565 C7 (grounder ruling G-C7-shell-rows item 8): the Retry hit box is 48 (the mock's .v23-sb min-height 48, M:2066). Prior: min-h-[44px].
  // task-565 C8 (grounder ruling G-M2-SHELL-REMAINDER item 3): Retry is the mock's state-screen button (.v23-sb M:2066: margin-top 8, 48 high, at least 200
  // wide, padding 0 20, radius 14, white, a 1.5 ink edge, 700 16/20), as Back to search. Prior: rounded-[12px] border border-report-line bg-transparent px-[18px], 600 15/20.
  retry: 'mt-[8px] min-h-[48px] min-w-[200px] items-center justify-center rounded-[14px] border-[1.5px] border-report-ink bg-report-card px-[20px] h-auto shadow-none opacity-100 active:bg-report-line',
  retryText: 'text-[16px] leading-[20px] font-bold text-report-ink',
  top: 'bg-report-page',
  back: 'min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-transparent px-0 h-auto shadow-none opacity-100 active:bg-report-line',
  // task-267 LOAD.2 + task-317 LOAD.4 (PLAN-267-v2 step 8; approved mock MOCK-LOADING-ENDINGS-v3, RR-0491): the bar with the lot's address, and the loading
  // screen: the label, the lines (a waiting line: spinner and the muted verb; a done line: the ok mark and the finding), the dates, and the end area
  // (the ready line and View report; the centred spinner and words, RR-0491's one change; the failure or no-report sentence and its button).
  // task-565 (MF-153 C3, dated 2026-12-23; the mock's .v4-top, .v4-rb, .v4-addr M:919-925, .v15-trk M:1608-1612, the 48 hit areas M:1918-1920): the bar is
  // 64 high on the paper with gap 10 and 16 sides, no hairline and no shadow; Back and the gear are 44 round cards (line border, the small shadow) in 48
  // hit Buttons; the address pill 48 high, 18 sides, holds the address (800 16/20, one line) and the lot heart (a 48 hit Button, margin -14 on its right).
  // Prior bar 'min-h-[56px] flex-row items-center gap-[4px] border-b border-report-line bg-report-page pl-[4px] pr-[16px] shadow-report-small'; prior
  // barTitle 'flex-1 text-[16px] leading-[24px] font-semibold text-report-ink'.
  bar: 'h-[64px] flex-row items-center gap-[10px] bg-report-page px-[16px]',
  barTitle: 'shrink text-[16px] leading-[20px] font-extrabold tracking-[-0.16px] text-report-ink',
  barHit: 'min-h-[48px] h-[48px] w-[48px] items-center justify-center rounded-full bg-transparent px-0 shadow-none opacity-100 -m-[2px]',
  barRound: 'h-[44px] w-[44px] items-center justify-center rounded-full border border-report-line bg-report-card shadow-report-small',
  // task-565 C9 (acceptance #27; mock .v15-app .v4-addr padding 0 6 0 14, M:1692; the heart margin-right -14 on its 44 box, M:1609): the pill pads 14 left and
  // 6 right; the heart keeps the mock's -14 (M:1609; C11: -16 overlapped the gear by 1 px). Prior: px-[18px].
  barPill: 'h-[48px] min-w-0 flex-1 flex-row items-center justify-center gap-[4px] rounded-full border border-report-line bg-report-card pl-[14px] pr-[6px] shadow-report-small',
  barSpace: 'flex-1',
  lotHeart: 'min-h-[48px] h-[48px] w-[48px] -mr-[14px] items-center justify-center bg-transparent px-0 shadow-none opacity-100',
  // task-565 (MF-153 C3; the mock's .v12-save and .v12-undo M:1469-1478, showSave M:7263): the Tracked toast, 44 high in the ink with Undo in the light amber,
  // placed by the derived style shell.toast (top 70, centred, card wide at most); the failure lines are an alert overlay at the same place.
  toast: 'h-[44px] flex-row items-center gap-[2px] rounded-full bg-report-ink pl-[16px] pr-[2px] shadow-report-small',
  toastText: 'text-[14px] leading-[18px] font-semibold text-report-card',
  undo: 'min-h-[48px] min-w-[64px] items-center justify-center rounded-full bg-transparent px-[14px] h-auto shadow-none opacity-100',
  undoText: 'text-[14px] leading-[18px] font-bold text-report-amber-hi',
  // task-565 C3: the Track this lot button classes are deleted with trackButton (M5). Prior: track: 'min-h-[44px] ml-auto rounded-[12px] border border-report-button-border bg-report-button px-[12px] h-auto shadow-none opacity-100 active:bg-report-line'; trackText: 'text-[15px] leading-[20px] font-semibold text-report-ink'; tracked: 'min-h-[44px] ml-auto rounded-[12px] bg-transparent px-[12px] h-auto shadow-none opacity-100'; trackedText: 'text-[15px] leading-[20px] font-semibold text-report-muted'.
  // task-565 (MF-153 C4; the mock's settings sheet .v4-set-panel, .v4-set-h, .v4-x, .v4-set-l, .v4-seg M:1046-1057): the gear (the bar's round card) and the
  // sheet body: the title 800 20/26, the close X a 44 round on the well, the label 600 12/16 upper case, the two-button segment (44 high, at least 100
  // wide, the chosen one in the ink). The line under the segment is not drawn (RR-1367 item 1).
  settings: 'gap-[8px] px-[20px] pb-[28px] pt-[8px]',
  settingsHead: 'flex-row items-center justify-between',
  settingsTitle: 'text-[20px] leading-[26px] font-extrabold tracking-[-0.4px] text-report-ink',
  settingsX: 'min-h-[48px] h-[48px] w-[48px] items-center justify-center rounded-full bg-transparent px-0 shadow-none opacity-100',
  settingsXRound: 'h-[44px] w-[44px] items-center justify-center rounded-full bg-report-tile',
  settingsLabel: 'mt-[12px] text-[12px] leading-[16px] font-semibold uppercase tracking-[0.72px] text-report-soft',
  seg: 'flex-row self-start gap-[4px] rounded-full border border-report-line bg-report-tile p-[4px]',
  segOn: 'min-h-[44px] min-w-[100px] items-center justify-center rounded-full bg-report-ink px-[16px] h-auto shadow-none opacity-100',
  segOff: 'min-h-[44px] min-w-[100px] items-center justify-center rounded-full bg-transparent px-[16px] h-auto shadow-none opacity-100',
  segOnText: 'text-[15px] leading-[20px] font-semibold text-report-card',
  segOffText: 'text-[15px] leading-[20px] font-semibold text-report-ink',
  // task-565 (MF-153 C5; plan 5.5, 5.6; the mock's bubble .v11-bub-in, .v11-tl, .v11-t, .v11-heart, .v11-figs, .v11-n, .v11-l, .v12-dash, .v12-nye, .v12-i,
  // .v12-cnote M:1361-1377, 1464-1472): the classes; every size that steps down with k is the derived style (shell.bubble*), the class size is the 390 one.
  bubbleBox: 'items-center',
  bubble: 'items-center shadow-report-small',
  bubbleTitleRow: 'w-full flex-row items-center justify-center gap-[2px]',
  bubbleTitle: 'shrink text-[13px] leading-[18px] font-medium text-report-soft',
  bubbleHeart: 'min-h-[44px] h-[44px] w-[44px] -my-[12px] -ml-[10px] -mr-[14px] items-center justify-center bg-transparent px-0 shadow-none opacity-100',
  bubbleFigs: 'mt-[1px] w-full flex-row',
  bubbleFig: 'flex-1 items-center',
  bubbleNum: 'flex-row items-baseline gap-[4px]',
  bubbleFigText: 'text-[26px] leading-[30px] font-bold tracking-[-0.65px] text-report-ink',
  bubbleDash: 'text-[26px] leading-[30px] font-semibold text-report-dim',
  bubbleUnit: 'text-[13px] leading-[18px] font-semibold text-report-soft',
  bubbleLabelRow: 'flex-row items-center',
  bubbleLabel: 'text-[11px] leading-[14px] font-semibold tracking-[0.11px] text-report-soft',
  // task-565 C7 (grounder ruling G-C7-shell-rows items 4 and 5): the i is a 48 hit box around the same drawn icon (2 more each side: -15 and -18 across); its
  // vertical margin is derived from the sized label line (shell.bubbleInfo), so it scales with k as the mock's does. Prior: 44 box, fixed -my-[15px], -13 and -16.
  bubbleInfo: 'min-h-[48px] h-[48px] w-[48px] -ml-[15px] -mr-[18px] items-center justify-center bg-transparent px-0 shadow-none opacity-100',
  bubbleNye: 'text-center text-[10.5px] leading-[10px] font-medium tracking-[0.1px] text-report-soft',
  costNote: 'rounded-[10px] bg-report-ink px-[12px] py-[6px] shadow-report-small',
  costNoteText: 'text-[12.5px] leading-[16px] font-medium text-report-card',
  toastAlert: 'rounded-[12px] bg-report-card px-[16px] py-[10px] shadow-report-small',
  // task-521 (MF-126; v3 B-current.html:1079, :71, :2079-2085): on a drawn page the address is a 44-point button that opens the options sheet (the Text
  // inside it unchanged); the sheet's list scrolls inside 60 % of the screen height.
  barOptions: 'min-h-[44px] flex-1 flex-row items-center gap-[4px] rounded-[12px] bg-transparent px-0 h-auto shadow-none opacity-100 active:bg-report-line',
  optionsCap: 'max-h-[60vh]',
  // task-269 McApp card 3 (PLAN-269-v6 M6; RR-0535 Q2 A, MORNING-DECISIONS.md:2760; RR-0536 :2766): Track this lot at the right of the bar (the report's
  // outline button style, as Retry), Tracked once saved (disabled, muted), and the failed-save sentence under the bar in the refused red.
  // task-572 C6 (PLAN-572-v2 2.11; mock v34 skip pill): the loading story's Skip pill at the bar's end, a 44 px target, the Track button's border and fill
  // review#9 (mock v34 .v13-skip :1573-1574): a 44 pt target (min width 64, 4 pt side padding, no fill) holding the 32 pt visible pill: card fill,
  // report-line border, the small shadow (the mock --sh-1 shadow), 14 pt sides; its text muted 13/18 semibold. Prior: the whole button drawn as the pill,
  // border-report-button-border bg-report-button px-[14px], text 14/18 report-ink
  // task-565 C3 (M:1918-1920): the Skip hit box is 48 (prior min-h-[44px]).
  skip: 'min-h-[48px] min-w-[64px] ml-auto items-center justify-center rounded-full bg-transparent px-[4px] h-auto shadow-none opacity-100',
  skipPill: 'h-[32px] flex-row items-center rounded-full border border-report-line bg-report-card px-[14px] shadow-report-small',
  skipText: 'text-[13px] leading-[18px] font-semibold text-report-muted',
  trackFailed: 'px-[8px] pb-[8px] text-[14px] leading-[20px] font-normal text-report-no',
  // task-480 commit 7 (dated 2026-12-01; item 13; the walk PHONE-WALK-FINDINGS-20261126.md:4 (c), (d), (e); the accepted mock screen 3 .pinned/.dates, RR-0517
  // MORNING-DECISIONS.md:2681; RR-0576): the label and lines scroll (checkScroll, check the body inside it); the end area is a block pinned after the scroll,
  // above the shelf (checkEnd: pad 10/20/12, a hairline, gap 6); the dates line sits under View report at 10/14. Prior values kept as text: check 'flex-1
  // gap-[18px] bg-report-page px-[16px] pb-[24px] pt-[20px]' (one plain View); checkDates 'text-[13px] leading-[18px] font-normal text-report-quiet';
  // checkEnd 'mt-auto gap-[12px] border-t border-report-line pt-[8px]'.
  checkHost: 'flex-1 bg-report-page',
  checkScroll: 'flex-1',
  check: 'gap-[18px] px-[16px] pb-[24px] pt-[20px]',
  checkLabel: 'text-[12px] leading-[16px] font-semibold uppercase tracking-[0.06em] text-report-quiet',
  checkLines: 'gap-[9px]',
  checkLine: 'flex-row items-start gap-[10px]',
  checkText: 'flex-1 text-[14px] leading-[20px] font-normal text-report-ink',
  checkWait: 'flex-1 text-[14px] leading-[20px] font-normal text-report-quiet',
  checkDates: 'text-center text-[10px] leading-[14px] font-normal text-report-soft',
  checkEnd: 'gap-[6px] border-t border-report-line bg-report-page px-[20px] pt-[10px] pb-[12px]',
  checkReady: 'text-[16px] leading-[22px] font-semibold text-report-ink',
  // task-499 W (MF-114): the report name at the head of the ready line on a story lot, branded in the report amber ink; the rest stays checkReady
  checkReadyName: 'font-bold text-report-amber-ink',
  checkEndText: 'text-[16px] leading-[22px] font-semibold text-report-ink',
  open: 'min-h-[48px] items-center justify-center rounded-[12px] bg-report-amber h-auto shadow-none opacity-100 active:bg-report-amber',
  openText: 'text-[16px] leading-[24px] font-semibold text-report-ink',
  checkHold: 'mt-auto flex-row items-center justify-center gap-[12px] pt-[8px]',
  checkHoldText: 'text-center text-[14px] leading-[20px] font-normal text-report-muted',
  // task-480 commit 7 (dated 2026-12-01; item 12; RR-0516 item 2; the accepted mock screen 4 .centre/.ic/.btn.ghost): the no-report screen, miss-only keys (the
  // lifecycle, lifecycleText, retry and retryText keys of loading and error are unchanged): the message centred, Back to search at the bottom, 16 above the
  // shelf; the 56 px round white tile with the document glyph (Svg kinds, string props as the tick); the heading 700 20/26; the note 14/20, at most 260 wide.
  // task-565 C8 (grounder ruling G-M2-SHELL-REMAINDER item 3; the approved mock v34 .v23-state M:2061-2066, RR-1193, replaces RR-0517's button at the bottom):
  // the miss and error screens are one centred column (gap 10, at most 340 wide, padding 0 24): the 48 glyph, the heading 700 18/24 (4 above), the note 14/20,
  // the button under them. Prior: the 56 tile, the heading 700 20/26, the note at most 260 wide, Back to search full width at the bottom.
  missScreen: 'flex-1 items-center justify-center bg-report-page px-[24px]',
  missCentre: 'w-full max-w-[340px] items-center gap-[10px]',
  missTile: 'h-[48px] w-[48px] items-center justify-center',
  missTitle: 'mt-[4px] text-center text-[18px] leading-[24px] font-bold text-report-ink',
  missNote: 'text-center text-[14px] leading-[20px] font-normal text-report-soft',
  missBack: 'mt-[8px] min-h-[48px] min-w-[200px] items-center justify-center rounded-[14px] border-[1.5px] border-report-ink bg-report-card px-[20px] h-auto shadow-none opacity-100 active:bg-report-line',
  missBackText: 'text-[16px] leading-[20px] font-bold text-report-ink',
  // page top
  title: 'flex-1 text-[28px] leading-[34px] font-bold tracking-tight text-report-ink',
  address: 'text-[17px] leading-[24px] font-medium text-report-muted',
  // task-532 (MF-131; B5 :366-370, :694, :1088; RR-1009, RR-1010): the cover card at the head of the column (the white card, radius 24, padding 24/14/16,
  // gap 8; task-525 C5 (MF-135, dated 2026-12-11; B5 :366, plan section 2 shadows): the card shadow, which report-colours.logic counts), the two-tone wordmark (BLD in the wordmark
  // amber), the title row (the 54 px house mark beside the title, B5 :653-654), the TM nested in the title.
  cover: 'gap-[8px] rounded-[24px] bg-report-card px-[14px] pb-[16px] pt-[24px] shadow-report-card',
  coverWordmark: 'text-[24px] leading-[28px] font-bold text-report-ink',
  coverWordmarkTail: 'text-report-wordmark',
  coverHead: 'flex-row items-start gap-[10px]',
  coverMark: 'mt-[8px] h-[54px] w-[54px]',
  titleTm: 'text-[28px] leading-[34px] font-bold text-report-ink',
  // task-132 (MF-119 C3; RR-1018): the amber "Report" nested in the title, the size and leading of title and titleTm.
  titleAccent: 'text-[28px] leading-[34px] font-bold text-report-amber-ink',
  // options at a glance (MF-83, FE-41): existing report-* colour names only
  summary: 'gap-[8px]',
  summaryHeading: 'text-[17px] leading-[24px] font-semibold text-report-ink',
  summaryItem: 'gap-[2px] rounded-[12px] border border-report-line bg-report-card px-[16px] py-[12px]',
  summaryLabel: 'text-[12px] leading-[16px] font-bold uppercase tracking-widest text-report-option-label',
  summaryTitle: 'text-[16px] leading-[22px] font-semibold text-report-ink',
  summarySize: 'flex-row items-baseline gap-[4px]',
  summaryMax: 'text-[14px] leading-[20px] font-normal text-report-muted',
  summaryValue: 'text-[14px] leading-[20px] font-semibold text-report-ink tabular-nums',
  // task-532 (MF-131; B5 :371-383): the glance's page form, three across (the BUILD_STAGE_LAYOUT.cells flex-wrap pattern), no box; the summary* keys above
  // stay the options sheet's row form.
  glanceList: 'flex-row flex-wrap justify-between gap-y-[12px]',
  glanceItem: 'w-[31.5%] gap-[2px]',
  glanceLabel: 'text-[13px] leading-[16px] font-semibold text-report-amber-ink',
  glanceTitle: 'min-h-[32px] text-[12px] leading-[16px] font-semibold text-report-ink',
  glanceMax: 'text-[13px] leading-[17px] font-normal text-report-soft',
  glanceValueRow: 'flex-row flex-wrap items-baseline gap-x-[4px]',
  glanceValue: 'text-[14px] leading-[18px] font-bold text-report-ink tabular-nums',
  // lot view (MF-83 group 2, FE-42)
  lotView: 'mx-[2px] gap-[8px] rounded-[14px] border border-report-tile-border bg-report-tile p-[12px]',
  lotViewLabel: 'text-[13px] leading-[18px] font-semibold text-report-muted',
  // task-525 (MF-135; plan C7; B5:1106 the side picture box aspect-ratio 400/206): the From the side picture, contained, full width of the face.
  // task-525 C7 label commit (grounder Sonnet-PhoneLabel-G525; B5:1106, .lbl9 :507-509, .k9 :529-531): the picture moves into a relative box of its aspect,
  // over which the leader-line layer and the labels sit; the anchors are zero-size Views (left middle, centre, right middle); the pills in existing tokens.
  sideBox: 'relative w-full aspect-[400/206] overflow-hidden rounded-[10px]',
  sidePicture: 'absolute inset-0 w-full h-full',
  sideLayer: 'absolute inset-0',
  sideAnchorLeft: 'w-0 h-0 items-start justify-center',
  sideAnchorCentre: 'w-0 h-0 items-center justify-center',
  sideAnchorRight: 'w-0 h-0 items-end justify-center',
  sidePill: 'flex-row items-center gap-[5px] rounded-full border border-report-line bg-report-card px-[9px] py-[2px]',
  sideWord: 'text-[13px] leading-[18px] font-medium text-report-muted',
  sideValue: 'text-[13px] leading-[18px] font-bold text-report-ink',
  sideKeyPill: 'flex-row items-center gap-[5px] rounded-full border border-report-line bg-report-card px-[12px] py-[4px]',
  sideKeyNum: 'text-[17px] leading-[20px] font-bold text-report-amber-ink',
  sideKeyWord: 'text-[15px] leading-[20px] font-semibold text-report-ink',
  lotViewNote: 'text-[13px] leading-[18px] font-normal text-report-muted',
  lotViewCaption: 'text-[12px] leading-[16px] font-normal text-report-soft',
  // option card
  option: 'rounded-[24px] bg-report-outer p-[8px] shadow-report-card',
  // task-532 (MF-131; B5 :86, :94-98, :499-500, :1090-1111; fe.63): the title row first, above the picture (label and title, the heart at its right), then the
  // picture, then the body (padding 24/12/12). Prior keys kept as text: optionTop 'gap-[12px] pb-[14px]'; heartRow 'flex-row items-center justify-end gap-[8px]';
  // pictureHead 'absolute left-[16px] right-[16px] top-[14px]'.
  optionHead: 'flex-row items-start gap-[12px] px-[12px] pb-[16px] pt-[12px]',
  optionHeadText: 'flex-1',
  optionBody: 'gap-[12px] px-[12px] pb-[12px] pt-[24px]',
  // MF-106 (task-484 commit 5, fold 10; RR-0652 "top right corner", not on the main image): the heart row above the picture, the 44-point heart (the
  // report's outline button, as Track this lot), busy muted, the failed-save line in the refused red, the not-loaded line in the quiet note style.
  heart: 'min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-report-button-border bg-report-button h-auto shadow-none opacity-100 active:bg-report-line',
  heartBusy: 'min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-report-line bg-transparent h-auto shadow-none opacity-100',
  heartFailed: 'px-[12px] pb-[8px] text-[14px] leading-[20px] font-normal text-report-no',
  heartNote: 'px-[12px] pb-[8px] text-[13px] leading-[20px] font-normal text-report-quiet',
  // task-485 (MF-130; RR-0989, B5 :87-91 and :96; plan section 6 items 1 and 2): the picture box as B5 draws it at phone width, 204 high, radius 18, on the
  // stage, the tuner's still inset 6/4/18 and contained; no ground strip. Prior keys kept as text: picture 'relative h-[240px] overflow-hidden rounded-[14px]
  // bg-report-sky'; ground 'absolute bottom-[0px] left-[0px] right-[0px] h-[48px] bg-report-line'. The number badge (28 round, amber-soft, amber-ink) leads
  // the title row; the label part is its spoken name.
  picture: 'relative h-[204px] overflow-hidden rounded-[18px] bg-report-stage',
  pictureImage: 'absolute bottom-[18px] left-[4px] right-[4px] top-[6px]',
  badge28: 'h-[28px] w-[28px] items-center justify-center rounded-full bg-report-amber-soft',
  // task-553 (MF-140; RR-1192 item 3, RR-1195; draft v4 candidate 5 :640, :655, :1840, RR-1070): a How? step of the Building bigger sheet: the row (the circle,
  // a 12 gap, the text), the 36 round amber-soft circle holding the glyph, the 17 amber-ink dot at its top left with its 2 px card ring, the dot's digit
  // (11 on 17 bold, the note.marker ref) and the step text 8 px lower (NativeWind has no child selector, so the text offset is its own class). No fixed height
  // or font cap on a text: the texts follow the phone text size (RR-1185).
  stepRow: 'flex-row items-start gap-[12px] py-[2px]',
  stepCircle: 'relative h-[36px] w-[36px] items-center justify-center rounded-full bg-report-amber-soft',
  stepDot: 'absolute -left-[3px] -top-[3px] min-h-[17px] min-w-[17px] items-center justify-center rounded-full border-2 border-report-card bg-report-amber-ink px-[4px]',
  stepDotText: 'text-[11px] leading-[17px] font-bold text-report-card',
  stepText: 'flex-1 pt-[8px] text-[14px] leading-[20px] font-normal text-report-ink',
  // task-525 (MF-135; RR-1011 item 2; B5 :321-337, :464-466, :1092-1101 as a Reading): the concept gallery in the picture box, one slide at a time (D4: no
  // swipe). The concept picture contained in the box; Previous and Next 44 round at top 62 % (B5:466); the 68 inset (radius 14) at the top left 12/12; the
  // counter top right (40 + 12 from the edge); See concepts and See blueprint a 44 high Button at the bottom left (B5:331), the caption chip above it.
  galImage: 'absolute bottom-[0px] left-[0px] right-[0px] top-[0px]',
  galNav: 'absolute top-[62%] -mt-[22px] h-[44px] w-[44px] min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-report-card shadow-report-card',
  galPrev: 'left-[12px]',
  galNext: 'right-[12px]',
  galDock: 'absolute left-[12px] top-[12px] h-[68px] w-[68px] min-h-[44px] min-w-[44px] overflow-hidden rounded-[14px] bg-report-stage p-[0px] shadow-report-card',
  galCount: 'absolute right-[52px] top-[12px] overflow-hidden rounded-full bg-report-card px-[9px] py-[3px] text-[12px] leading-[16px] font-semibold text-report-soft',
  galHint: 'absolute bottom-[8px] left-[12px] min-h-[44px] min-w-[44px] items-center justify-center flex-row gap-[2px] rounded-full bg-report-card px-[12px] h-auto shadow-report-small',
  galHintText: 'text-[13px] leading-[18px] font-semibold text-report-ink',
  galCaption: 'absolute bottom-[56px] left-[12px] overflow-hidden rounded-full bg-report-card px-[10px] py-[3px] text-[12px] leading-[16px] font-medium text-report-soft',
  // the blueprint sheet (RR-1079 item 2: the existing detail sheet): each blueprint contained, as wide as the sheet, its alt words under it
  blueprintList: 'gap-[16px]',
  blueprintImage: 'h-[240px] w-full',
  blueprintAlt: 'text-[13px] leading-[18px] font-normal text-report-muted',
  badgeNumber: 'text-[14px] leading-[18px] font-bold text-report-amber-ink',
  // the glance tile's picture fills the tile (BUILD_STAGE_LAYOUT.cellThumb, by reference in the binding); the options sheet row's 72 x 52 tile at its left
  // (B5 :294-295), the row's texts beside it.
  thumbImage: 'h-full w-full',
  sheetRow: 'flex-row items-center gap-[12px] rounded-[12px] border border-report-line bg-report-card px-[12px] py-[10px]',
  sheetThumb: 'h-[52px] w-[72px] overflow-hidden rounded-[10px] bg-report-stage',
  sheetText: 'flex-1 gap-[2px]',
  optionLabel: 'text-[14px] leading-[18px] font-bold uppercase tracking-widest text-report-option-label',
  optionTitle: 'text-[22px] leading-[28px] font-bold tracking-tight text-report-ink',
  tag: 'absolute bottom-[12px] left-[16px] overflow-hidden rounded-full bg-report-sky px-[8px] py-[2px] text-[12px] leading-[18px] font-semibold text-report-ink border border-report-line',
  caption: 'absolute bottom-[15px] right-[16px] overflow-hidden rounded-[4px] bg-report-chip px-[8px] py-[2px] text-[11px] leading-[16px] font-normal text-report-muted',
  specLabel: 'mb-[24px] mt-[8px] text-[12px] leading-[16px] font-semibold uppercase tracking-[0.06em] text-report-soft',
  tiles: 'flex-row flex-wrap gap-[8px]',
  tile: 'flex-1 items-start gap-[8px] rounded-[16px] bg-report-tile pb-[12px] pl-[16px] pr-[12px] pt-[24px]',
  tileWide: 'mt-[24px] w-full flex-row flex-wrap items-baseline justify-between gap-[8px] rounded-[16px] bg-report-tile px-[16px] pb-[16px] pt-[24px]',
  badge: 'absolute -top-[12px] left-[12px] overflow-hidden rounded-full border border-report-button-border bg-report-card px-[10px] py-[2px] text-[13px] leading-[18px] font-semibold text-report-muted',
  tileLabel: 'text-[14px] leading-[20px] font-semibold text-report-ink',
  tileSub: 'text-[13px] leading-[18px] font-normal text-report-soft',
  tileValueRow: 'flex-row items-baseline gap-[4px]',
  tileValue: 'text-[30px] leading-[36px] font-bold text-report-ink tabular-nums',
  tileUnitWord: 'text-[14px] leading-[20px] font-semibold text-report-muted', // MF-57 D-J: the unit is its own part, in the smaller v21 unit style
  tileUnit: 'text-[12px] leading-[16px] font-normal text-report-quiet',
  pill: 'mt-[4px] min-h-[44px] w-full flex-row items-center justify-center gap-[8px] rounded-[12px] border border-report-button-border bg-report-button px-[8px] h-auto shadow-report-small opacity-100 active:bg-report-sky',
  pillOpen: 'border-report-amber-ink bg-report-amber-soft',
  pillText: 'text-[14px] leading-[20px] font-semibold text-report-ink',
  count: 'overflow-hidden rounded-full bg-report-amber-soft px-[6px] text-[13px] leading-[20px] font-bold text-report-amber-ink h-[20px] min-w-[20px] text-center',
  // details panels (a plain View, present only while open)
  panel: 'mx-[2px] rounded-[14px] border border-report-tile-border bg-report-tile px-[16px] pb-[8px] pt-[12px]',
  panelH: 'my-[4px] text-[14px] leading-[20px] font-semibold text-report-muted',
  panelP: 'mb-[4px] text-[14px] leading-[20px] font-normal text-report-muted',
  panelH5: 'mb-2 mt-4 text-[13px] leading-[18px] font-semibold uppercase tracking-wider text-report-soft',
  // task-522 (MF-127 commit 2): a numbered note row of the size sheet (the marker, then the note text, which takes the rest of the row and wraps).
  panelNotes: 'flex-1 text-[14px] leading-[20px] font-normal text-report-ink',
  noteRow: 'flex-row items-start gap-[6px] py-[2px]',
  noteMarker: 'text-[14px] leading-[20px] font-normal text-report-ink tabular-nums',
  panelNote: 'mb-[8px] text-[13px] leading-[18px] font-normal text-report-quiet',
  panelVer: 'mt-[10px] text-[13px] leading-[18px] font-normal text-report-soft',
  row: 'flex-row justify-between gap-[12px] border-b border-report-line py-[8px]',
  rowLabel: 'flex-1 text-[14px] leading-[20px] font-normal text-report-muted',
  rowValue: 'text-right text-[14px] leading-[20px] font-semibold text-report-ink tabular-nums',
  // task-522 (MF-127): the sub text under a size-sheet row value (Front yard "(estimated)"), wrapping under the number at 375 px.
  rowSub: 'text-right text-[12px] leading-[16px] font-normal text-report-quiet',
  hide: 'mb-[8px] mt-[12px] min-h-[44px] w-full rounded-[12px] border border-report-line bg-transparent h-auto shadow-none opacity-100 active:bg-report-line',
  hideText: 'text-[15px] leading-[20px] font-semibold text-report-ink',
  // the variables box
  vars: 'mt-[32px] gap-[12px] border-t border-report-line pt-[32px]',
  varLabel: 'mb-[4px] text-[11px] leading-[14px] font-semibold uppercase tracking-wider text-report-soft',
  qa: 'gap-[8px]',
  qaNext: 'mt-[16px] border-t border-report-line pt-[24px]', // task-532 (MF-131; B5 :155 .qa + .qa): the hairline before each question after the first
  qaQ: 'text-[18px] leading-[24px] font-semibold text-report-ink',
  qaRow: 'flex-row items-center justify-between gap-[8px]',
  qaAnswer: 'flex-1 text-[17px] leading-[28px] font-normal text-report-ink',
  how: 'min-h-[44px] rounded-full border border-report-button-border bg-report-button px-[18px] h-auto shadow-none opacity-100 active:bg-report-sky',
  howSteps: 'text-[14px] leading-[20px] font-normal text-report-muted',
  recent: 'mt-[4px] flex-row items-center justify-between border-t border-report-outer-border pt-[10px]',
  recentText: 'text-[12px] leading-[16px] font-semibold uppercase tracking-wide text-report-dim',
  swipe: 'text-[12px] leading-[16px] font-normal text-report-quiet',
  // task-519 (MF-122; draft v3 B-current.html :181, outside the repo: a card 80% wide with a 280 px cap): the neighbours project strip. The Swipe word and its
  // chevron (a 14 px svg, a prop, not a class); the horizontal ScrollView and its row (the gap and the end padding leave the next card in view); the card.
  swipeRow: 'flex-row items-center gap-[4px]',
  chevronSize: '14',
  strip: 'mx-[-2px]',
  // task-520 (MF-125; draft v4 candidate 5 :127-132 .row and :437-440 .chip, outside the repo): the By-laws that apply chips (one sideways row, each at least
  // 44 px high, Spec 90 section 9) and rows (the label with the clause under it, small, and the value to the right).
  chipRow: 'flex-row items-center gap-[8px] py-[8px] pr-[16px]',
  chip: 'min-h-[44px] flex-row items-center gap-[6px] rounded-full border border-report-tile-border bg-report-card px-[14px]',
  chipOn: 'bg-report-ink',
  chipText: 'text-[14px] leading-[20px] font-semibold text-report-muted',
  chipTextOn: 'text-[14px] leading-[20px] font-semibold text-report-card',
  chipCount: 'text-[13px] leading-[18px] font-normal text-report-soft tabular-nums',
  // task-564 (MF-152 C4; PLAN-564-v2 section 2.6; the approved phone mock v34 .v4-chip: 44 high, padding 0 18px, 600 15px/20px; .v4-chip.soon for the
  // dimmed zero chip): the three category chips beside the By-laws chip keys above. The row centres three chips that fit and scrolls from the left when
  // they do not (min-w-full in the horizontal ScrollView); the pressed chip reuses chipOn; the lock Icon sits beside the word (flex-row, gap).
  // task-578 (MF-165 P4; .v11-ccrow M:1383: gap 8, padding 0 16, as wide as its chips; .v9-chip flex:none M:1384; dated 2026-12-24, prior row centred
  // three chips with min-w-full justify-center): the category loop's row; its chips never shrink (shrink-0), so a large text makes the row longer, never two rows.
  catRow: 'flex-row items-center gap-[8px] px-[16px] py-[8px]',
  catChip: 'min-h-[44px] shrink-0 flex-row items-center justify-center gap-[6px] rounded-full border border-report-tile-border bg-report-card px-[18px]',
  catText: 'text-[15px] leading-[20px] font-semibold text-report-ink',
  catTextOn: 'text-[15px] leading-[20px] font-semibold text-report-card',
  catChipOff: 'min-h-[44px] shrink-0 flex-row items-center justify-center gap-[6px] rounded-full border border-dashed border-report-tile-border bg-transparent px-[18px]',
  catTextOff: 'text-[15px] leading-[20px] font-semibold text-report-soft',
  // task-578 P5 (MF-165; .v11-rin M:1394, .oc and .oc-in M:1395-1401, .v4-chip.soon and .soon-t M:934-935, .v11-lk M:1406): the option rail row (gap 8,
  // padding 0 16); a chip is a 44 hit box around its 36 high pill (padding 0 14, radius 18, 500 15/20); pressed: the amber fill and ring; locked: 40 %;
  // Coming soon: the dashed form with the small upper-case tag; the lock note pill (white, 500 13/18).
  railRow: 'h-[44px] flex-row items-center gap-[8px] px-[16px]',
  railChip: 'min-h-[44px] shrink-0 justify-center',
  railIn: 'h-[36px] flex-row items-center gap-[6px] rounded-[18px] border border-report-line bg-report-card px-[14px]',
  railInOn: 'h-[36px] flex-row items-center gap-[6px] rounded-[18px] border-[1.5px] border-report-rail-ring bg-report-rail-on px-[14px]',
  railInLock: 'h-[36px] flex-row items-center gap-[6px] rounded-[18px] border border-report-line bg-report-card px-[14px] opacity-40',
  railInSoon: 'h-[36px] flex-row items-center gap-[6px] rounded-[18px] border border-dashed border-report-tile-border bg-transparent px-[14px]',
  railText: 'text-[15px] leading-[20px] font-medium text-report-ink',
  railTextSoon: 'text-[15px] leading-[20px] font-medium text-report-soft',
  soonTag: 'rounded-full border border-report-line bg-report-tile px-[6px] py-[1px]',
  soonTagText: 'text-[10px] leading-[14px] font-bold uppercase tracking-wide text-report-soft',
  railNote: 'rounded-full bg-report-card px-[12px] py-[5px] shadow-report-small',
  railNoteText: 'text-[13px] leading-[18px] font-medium text-report-ink',
  bylawGroup: 'mt-[12px] rounded-[16px] border border-report-tile-border bg-report-card px-[16px]',
  bylawGroupHead: 'flex-row items-baseline justify-between gap-[12px] pb-[10px] pt-[14px]',
  bylawGroupLabel: 'text-[15px] leading-[20px] font-semibold text-report-ink',
  bylawRow: 'min-h-[52px] flex-row items-start gap-[12px] border-t border-report-line py-[14px]',
  bylawKey: 'min-w-0 flex-1',
  bylawClause: 'text-[13px] leading-[18px] font-normal text-report-soft',
  bylawValue: 'max-w-[55%] text-right text-[15px] leading-[22px] font-semibold text-report-ink',
  stripRow: 'flex-row items-start gap-[10px] pr-[24px]',
  card: 'w-[80vw] max-w-[280px] gap-[4px] rounded-[12px] border border-report-tile-border bg-report-card p-[12px]',
  cardAddress: 'text-[14px] leading-[20px] font-semibold text-report-ink',
  cardMeta: 'flex-row flex-wrap gap-x-[4px]',
  cardDecision: 'text-[13px] leading-[18px] font-semibold text-report-muted',
  cardDate: 'text-[13px] leading-[18px] font-normal text-report-muted',
  cardDesc: 'text-[13px] leading-[18px] font-normal text-report-muted',
  cardLine: 'flex-row flex-wrap gap-x-[4px]',
  cardLabel: 'text-[13px] leading-[18px] font-semibold text-report-ink',
  cardValue: 'text-[13px] leading-[18px] font-normal text-report-ink tabular-nums',
  cardArrow: 'text-[13px] leading-[18px] font-normal text-report-muted',
  // lot-size box, ad, lists, legal, footer
  // task-525 C5 (MF-135, dated 2026-12-11; B5 :194, :213, plan C5 (a)): the lot-size box radius 24 (its padding waits on a ruling) and the About this lot
  // box radius 20, padding 4/16, the card shadow.
  // task-525 C5 part 2 (MF-135, dated 2026-12-11; grounder Sonnet-C5-G525 ruling 1; B5:194 .lotsize padding var(--s5) 24 on every side; prior py-[16px]).
  box: 'gap-[10px] rounded-[24px] bg-report-card px-[24px] py-[24px] shadow-report-card',
  boxTitle: 'text-[17px] leading-[24px] font-semibold text-report-ink',
  boxBody: 'text-[14px] leading-[20px] font-normal text-report-muted',
  boxButton: 'min-h-[44px] rounded-[12px] border-0 bg-report-amber h-auto shadow-none opacity-100 active:bg-report-amber',
  boxButtonText: 'text-[16px] leading-[24px] font-bold text-report-ink',
  ad: 'gap-[4px] rounded-[14px] border border-dashed border-report-line px-[24px] py-[16px]',
  adLabel: 'text-[12px] leading-[16px] font-semibold uppercase tracking-wider text-report-soft',
  adValue: 'text-[16px] leading-[24px] font-semibold text-report-ink',
  h2: 'mb-[10px] text-[20px] leading-[26px] font-bold text-report-ink',
  list: 'gap-[8px]',
  listItem: 'text-[16px] leading-[24px] font-normal text-report-muted',
  facts: 'rounded-[20px] bg-report-card px-[16px] py-[4px] shadow-report-card',
  factRow: 'flex-row justify-between gap-[12px] border-t border-report-line py-[12px]',
  factLabel: 'flex-1 text-[16px] leading-[24px] font-normal text-report-muted',
  factRowFirst: 'flex-row justify-between gap-[12px] py-[12px]',
  factValue: 'text-right text-[16px] leading-[24px] font-semibold text-report-ink tabular-nums',
  // task-518 (MF-121): a row value with its source words under it (F2.1 City lot record, the approved report's .src line: 13/18, soft); the column
  // shrinks so a long value wraps inside the row at 375 px.
  factValueCol: 'shrink items-end',
  factSource: 'text-right text-[13px] leading-[18px] font-normal text-report-soft',
  legal: 'text-[14px] leading-[20px] font-normal text-report-muted',
  footer: 'gap-[8px] border-t border-report-button-border pt-[24px]',
  footerText: 'text-[13px] leading-[18px] font-normal text-report-soft',
  // task-532 (MF-131; B5 :216-219, :1598-1604): the footer links row (Terms, Privacy, Help: 44 px text links, the muted colour), first in the footer.
  footerLinks: 'flex-row flex-wrap gap-x-[24px]',
  footerLink: 'min-h-[44px] justify-center rounded-[12px] bg-transparent px-0 h-auto shadow-none opacity-100 active:bg-report-line',
  footerLinkText: 'text-[13px] leading-[18px] font-normal text-report-muted',
  // task-532 (MF-131; B5 :1810-1835 .ds-bar and .ds-body): See details as a full-height page: the bar (Back, the option title, the panel heading) fixed
  // above the scrolling body.
  detailTop: 'bg-report-inner',
  detailBar: 'min-h-[56px] flex-row items-center gap-[4px] border-b border-report-line pl-[4px] pr-[16px]',
  detailHead: 'flex-1',
  detailOption: 'text-[13px] leading-[18px] font-semibold text-report-soft',
  detailH: 'text-[17px] leading-[22px] font-bold text-report-ink',
  detailBody: 'px-[16px] pb-[32px] pt-[24px]',
  // the Add lot size sheet body (the host holds the sheet itself)
  sheet: 'gap-[12px] px-[16px] pb-[24px] pt-[12px]',
  sheetTitle: 'mt-[4px] text-[18px] leading-[24px] font-bold text-report-ink',
  sheetBody: 'text-[14px] leading-[20px] font-normal text-report-dim',
  record: 'flex-row justify-between gap-[12px] rounded-[12px] border border-report-tile-border bg-report-tile px-[14px] py-[12px]',
  recordLabel: 'text-[14px] leading-[20px] font-normal text-report-quiet',
  recordValue: 'text-[14px] leading-[20px] font-semibold text-report-ink tabular-nums',
  inputLabel: 'text-[14px] leading-[20px] font-semibold text-report-ink',
  inputRow: 'flex-row gap-[8px]',
  input: 'min-h-[44px] flex-1 rounded-[12px] border border-report-field bg-report-tile px-[14px] text-[18px] font-semibold text-report-ink',
  units: 'flex-row overflow-hidden rounded-[12px] border border-report-field',
  unitOn: 'min-h-[44px] min-w-[56px] bg-report-button h-auto shadow-none opacity-100 active:bg-report-button',
  unitOff: 'min-h-[44px] min-w-[56px] bg-transparent h-auto shadow-none opacity-100 active:bg-transparent',
  unitOnText: 'text-[14px] leading-[20px] font-semibold text-report-ink',
  unitOffText: 'text-[14px] leading-[20px] font-semibold text-report-dim',
  sheetNote: 'text-[13px] leading-[20px] font-normal text-report-quiet',
  submit: 'min-h-[44px] rounded-[12px] bg-report-amber h-auto shadow-none opacity-100 active:bg-report-amber',
  submitText: 'text-[16px] leading-[24px] font-bold text-report-ink',
  cancel: 'min-h-[44px] rounded-[12px] bg-transparent h-auto shadow-none opacity-100 active:bg-transparent',
  cancelText: 'text-[15px] leading-[20px] font-semibold text-report-dim',
  // task-556 (MF-144; PLAN-556-v5 section 3.6; the phone report mock v24 question form .q10, Spec 90 section 9 touch targets): the house details section, in
  // the lot-size box form (box, boxTitle, boxBody above). Add details 48 by 44; the footprint input 44 high; Fewer storeys, More storeys and the three basement
  // choices 44 by 44. The selected choice and the disabled stepper use the sheet's unit pair classes.
  houseForm: 'gap-[12px] rounded-[16px] border border-report-tile-border bg-report-tile px-[16px] py-[16px]',
  houseFormH: 'text-[15px] leading-[22px] font-bold text-report-ink',
  houseField: 'gap-[6px]',
  houseLabel: 'text-[13px] leading-[18px] font-semibold text-report-quiet',
  houseInputRow: 'flex-row items-center gap-[8px]',
  houseInput: 'min-h-[44px] flex-1 rounded-[12px] border border-report-field bg-report-card px-[14px] text-[18px] font-semibold text-report-ink',
  houseUnit: 'text-[14px] leading-[20px] font-semibold text-report-dim',
  houseStepper: 'flex-row items-center gap-[12px]',
  houseStep: 'min-h-[44px] min-w-[44px] rounded-[12px] border border-report-field bg-report-card h-auto shadow-none opacity-100 active:bg-report-tile',
  houseStepText: 'text-[20px] leading-[24px] font-bold text-report-ink',
  houseStoreys: 'min-w-[44px] text-center text-[18px] leading-[24px] font-bold text-report-ink tabular-nums',
  houseChoices: 'flex-row overflow-hidden rounded-[12px] border border-report-field',
  houseChoiceOn: 'min-h-[44px] min-w-[44px] flex-1 bg-report-button h-auto shadow-none opacity-100 active:bg-report-button',
  houseChoiceOff: 'min-h-[44px] min-w-[44px] flex-1 bg-transparent h-auto shadow-none opacity-100 active:bg-transparent',
  houseChoiceOnText: 'text-[14px] leading-[20px] font-semibold text-report-ink',
  houseChoiceOffText: 'text-[14px] leading-[20px] font-semibold text-report-dim',
  houseLine: 'text-[13px] leading-[18px] font-semibold text-report-ink',
  houseSubmit: 'min-h-[48px] min-w-[44px] rounded-[12px] bg-report-amber h-auto shadow-none opacity-100 active:bg-report-amber',
  houseSubmitText: 'text-[16px] leading-[24px] font-bold text-report-ink',
} as const;

/** task-492 C2 (MF-111; RR-0532 W8 A, the animation as one new component): the class table of the loading animation's stage (BuildAnimation.tsx), in the
 *  Daylight report-* keys only, after the approved demo's stage, label, by-law card and cover (what-we-checked-demo.html:274-291, a reference, never
 *  copied). The stage draws no press, so no 44 px class is needed here. Moving numbers (opacity, shift, scale, view box) come from buildFrame.ts.
 *  task-499 F (MF-114; the approved Mock 10, RR-0757, a reference never copied): the MAXBLD mark at the bottom left with BLD in the report amber
 *  (DEMO:125); the Max Build alert (label 15/20/600, number 24/30/700, unit and small Achieved 15/20/600, late Achieved 24/30/400, no-number
 *  Achieved 22/28/400; the tick 18 pt, 20 pt beside a headline Achieved; RR-0739, RR-0750 (1), RR-0756 (3)); the by-law card's header; the list
 *  window (186 pt, rows of 28 pt, the indented row 26 pt more) and the still list in flow for Reduce Motion; the stage's growth; the cover's
 *  house icon (I2). No card shadow class and no second amber key.
 *  task-510 (MF-133; PLAN-510-v3b section B; RR-1017 "yes they shouldbe the same", RR-1018; Small Pages v8 and Mock 10, references never copied): the
 *  cover is the page's own cover tree: its fifteen keys are REPORT_PAGE_LAYOUT's classes by reference (identity, never a written copy), and the waiting
 *  word is the page's pending glance value (glanceValue with REPORT_PENDING appended, the page's own append, ReportBinding.tsx summary cell). New: the
 *  cover picture box (Small Pages .rc-th, 56 high), the scene (the base-aspect box at the top of the stage that holds the city, model, label, by-law
 *  card and bottom-left mark while the stage grows), the cover layer and the Reduce Motion scroll. Prior keys kept as text: layer 'absolute inset-0';
 *  cover 'absolute inset-0 gap-[8px] bg-report-card px-[14px] pt-[12px]'; coverWordmark 'text-[13px] leading-[18px] font-bold text-report-ink';
 *  coverHead 'flex-row items-center gap-[8px]'; coverMark 'h-[18px] w-[18px]'; coverTitle 'flex-1 text-[16px] leading-[20px] font-bold text-report-ink';
 *  coverAddress 'text-[13px] leading-[18px] font-normal text-report-muted'; cells 'flex-row flex-wrap justify-between gap-y-[6px]'; cell 'w-[48.5%]
 *  gap-[2px] rounded-[10px] border border-report-line bg-report-tile p-[6px]'; cellThumb 'w-full'; cellOption 'text-[10px] leading-[14px] font-semibold
 *  uppercase text-report-option-label'; cellTitle and cellMax 'text-[12px] leading-[16px] font-semibold text-report-ink' and '... font-normal
 *  text-report-muted'; cellFigure '... font-bold text-report-ink tabular-nums'; cellPending '... font-normal text-report-quiet'; stageExtra 'w-full
 *  bg-report-stage' (the stage now grows by its own height).
 *  task-550 (MF-137; light path, Spec 137 7.1; RR-1090, RR-1102, RR-1104, RR-1132; Mock 10 small-pages-v9/loading.html, a reference never copied;
 *  values from PLAN-545-v1 section 1.3 and Part C, loading parts): the stage set to Mock 10. root (new) holds the stage 16 from the sides and 4 from the
 *  top (:46); the stage radius 22 (:52); the corner mark 800 13/16 at -0.39 px, BLD 800 in the wordmark amber (:119); the option name and Max Build in a
 *  white bubble at the top, left aligned (:120-125; labelMove, new, carries the text's swap move so the bubble itself stays); the by-law card at the
 *  bottom of the scene in a white card inside a 16 pt inset (cardWrap, new; :135-143); the list rows 14/20 at -0.28 px, or the 13/20 twins at a root
 *  of 380 or less (listSizeOf), 26 from the left, no shrinking (:167, :303); the list window 16 below the stage with the small shadow (:168). The last
 *  screen's cover takes loading-only keys (load*, :88-111, :350-358): the page cover's classes with pt 18 by reference, the wordmark 800 16/20, the
 *  title with the Lot Intelligence mark inline before its first word (its size, line and the mark's size from buildFrame as a style; the 54 px mark
 *  node leaves the loading cover), three left-aligned columns with gaps of 12 and 8, each item its picture and a text group, the option titles 600
 *  12.5/16. readyMark (new; RR-1132): the same mark before the report name in the ready line of the animated last screen, at 1 em of the ready line
 *  (16) with a .3 em gap, the cover title's inline values (Mock 10 draws no mark there). Prior values kept as text: stage 'relative w-full
 *  overflow-hidden rounded-[16px] bg-report-stage'; wordmark 'absolute bottom-[12px] left-[16px] text-[13px] leading-[18px] font-bold text-report-ink';
 *  wordmarkTail 'text-report-amber'; label 'absolute bottom-[14px] left-[16px] right-[16px] items-center'; labelText 'items-center gap-[2px]';
 *  labelOption 'text-[12px] leading-[16px] font-semibold uppercase tracking-[0.06em] text-report-option-label'; labelTitle 'text-center text-[17px]
 *  leading-[22px] font-bold text-report-ink'; alert 'items-center'; card 'absolute left-[24px] right-[24px] top-[56px] gap-[6px] rounded-[12px] border
 *  border-report-line bg-report-card px-[12px] py-[10px]'; cardId '... font-semibold text-report-ink tabular-nums'; cardTitle '... font-normal
 *  text-report-muted'; listWin 'mt-[12px] ...' with no shadow; listRow and stillRow pl-[30px]; listText and listTextOn with no tracking; the cover keys
 *  cover, coverWordmark, coverWordmarkTail, coverHead, coverMark, title, titleTm, glanceList, glanceItem and glanceTitle were REPORT_PAGE_LAYOUT's by
 *  reference.
 *  task-572 (MF-159; PLAN-572-v2 section 2.11; the approved phone report mock v34, a reference never copied): the loader bubble by size class (label1-3,
 *  mock .v16-lf2.bz1-bz3 :1806-1815: 292, 304 or 316 wide at most, 54, 60 or 66 high at least, radius 16-18, 5/14 padding); its first row the option's
 *  number badge and name, its second the size digits and unit with the working word at the right (word1-3: 12.5/18, 13/18, 13.5/19; the text sizes
 *  as styles from buildFrame.bubbleOf, scaled under 375 points); the starter (the pin, the address cut to one line, the by-law count and its unit); the
 *  intro over the stage's top (mock .v16-op.b :1757-1758, :1752-1754); the band above the stage (mock .v16-band.b :1739-1742). Prior values kept as text:
 *  labelText 'w-full max-w-[300px] gap-[1px] rounded-[16px] bg-report-card/[0.92] px-[16px] pt-[12px] pb-[13px] shadow-report-small'; labelOption
 *  'text-[12px] leading-[16px] font-semibold tracking-[0.02em] text-report-soft'; labelTitle 'text-[18px] leading-[24px] font-bold tracking-[-0.27px]
 *  text-report-ink'; listClip 'relative h-[168px] overflow-hidden' (its height now by style, listClipHOf). C3b (D3): the Max Build label, the tick and
 *  the late and no-number forms leave the bubble; prior alertLabel 'text-[15px] leading-[20px] font-semibold text-report-muted', alertLate 'text-[24px]
 *  leading-[30px] font-normal text-report-ink', alertNone 'text-[22px] leading-[28px] font-normal text-report-ink', alertTick 'h-[18px] w-[18px]',
 *  alertTickHd 'h-[20px] w-[20px]'. C4: the loading cover's keys are deleted with the cover (the closing replaces it); cellThumb and readyMark stay.
 *  Prior: coverLayer, loadCover (the page cover's class with pt-[18px]), loadWordmark, loadHead, loadTitle, loadMark, address and loadAddress (the page
 *  address), loadGrid, loadItem, loadText, loadOptionTitle, glanceLabel, glanceMax, glanceValueRow, glanceValue (the page's) and coverPending. */
export const BUILD_STAGE_LAYOUT = {
  root: 'w-full px-[16px] pt-[4px]',
  stage: 'relative w-full overflow-hidden rounded-[22px] bg-report-stage',
  scene: 'absolute left-0 right-0 top-0',
  wordmark: 'absolute bottom-[14px] left-[16px] text-[13px] leading-[16px] font-extrabold tracking-[-0.39px] text-report-ink',
  wordmarkTail: 'font-extrabold text-report-wordmark',
  label: 'absolute top-[14px] left-[14px] right-[14px] items-start',
  label1: 'w-full max-w-[292px] min-h-[54px] justify-center rounded-[16px] bg-report-card/[0.92] px-[14px] py-[5px] shadow-report-small',
  label2: 'w-full max-w-[304px] min-h-[60px] justify-center rounded-[17px] bg-report-card/[0.92] px-[14px] py-[5px] shadow-report-small',
  label3: 'w-full max-w-[316px] min-h-[66px] justify-center rounded-[18px] bg-report-card/[0.92] px-[14px] py-[5px] shadow-report-small',
  labelMove: 'gap-[0px]',
  labelRow1: 'flex-row items-center gap-[8px]',
  labelRow2: 'flex-row items-center justify-between gap-[8px]',
  labelBadge: 'items-center justify-center rounded-full bg-report-ink',
  labelBadgeText: 'text-center font-bold text-report-card tabular-nums',
  labelTitle: 'flex-1 font-bold tracking-[-0.2px] text-report-ink',
  word1: 'h-[18px] text-right text-[12.5px] leading-[18px] font-medium text-report-soft',
  word2: 'h-[18px] text-right text-[13px] leading-[18px] font-medium text-report-soft',
  word3: 'h-[19px] text-right text-[13.5px] leading-[19px] font-medium text-report-soft',
  wordBox: 'relative flex-1 items-end',
  wordPrev: 'absolute right-0 top-0',
  starterPin: 'h-[16px] w-[16px]',
  starterAddress: 'flex-1 font-semibold text-report-ink',
  starterCount: 'font-bold text-report-ink tabular-nums',
  starterUnit: 'font-semibold text-report-muted',
  // review#10 (mock .v16-op.b :1757-1758, .q1 :1752, .q3 :1754): the box holds its lines 22 from the top and 20 from the sides over three layered fills
  // (the mock's gradient: 0.97 to 0.9 at 55 percent, then 0); line 1 is 18 below the brand line, the tag 16 below line 2. Prior: one flat fill
  // bg-report-stage-hi/[0.94], pt-[18px], introLine1 and introTag mt-[12px]
  introBox: 'absolute left-0 right-0 top-0 overflow-hidden rounded-[22px] px-[20px] pt-[22px]',
  introFillTop: 'absolute left-0 right-0 top-0 h-[55%] bg-report-stage-hi/[0.94]',
  introFillMid: 'absolute left-0 right-0 top-[55%] h-[23%] bg-report-stage-hi/[0.6]',
  introFillFoot: 'absolute left-0 right-0 top-[78%] bottom-0 bg-report-stage-hi/[0.2]',
  introBrand: 'flex-row items-center gap-[4px]',
  introMark: 'h-[18px] w-[18px]',
  introWord: 'text-[14.5px] leading-[17px] font-extrabold tracking-[-0.29px] text-report-ink',
  introSep: 'h-[14px] w-[1px] bg-report-button-border',
  introName: 'flex-1 text-[13px] leading-[16px] font-bold tracking-[-0.13px] text-report-amber-ink',
  introLine1: 'mt-[18px] font-extrabold tracking-[-0.6px] text-report-ink',
  introLine2: 'mt-[6px] font-semibold text-report-muted',
  introTag: 'mt-[16px] text-[11.5px] leading-[16px] font-semibold uppercase tracking-[0.06em] text-report-amber-ink',
  bandRow: 'h-[26px] mb-[2px] px-[2px]',
  bandSegs: 'mt-[3px] h-[3px] flex-row gap-[3px]',
  bandSeg: 'h-[3px] overflow-hidden rounded-[2px] bg-report-ink/[0.12]', // review#11 (mock :1741 rgba(29,27,24,.12)); prior bg-report-line
  bandFill: 'h-[3px] bg-report-ink',
  bandLabel: 'mt-[4px] text-[11.5px] leading-[15px] font-semibold tracking-[0.01em] text-report-muted',
  alert: 'items-start',
  alertLine: 'flex-row items-center gap-[6px]',
  alertNumber: 'text-[24px] leading-[30px] font-bold text-report-ink tabular-nums',
  alertSmall: 'text-[15px] leading-[20px] font-semibold text-report-muted',
  cardWrap: 'absolute left-[16px] right-[16px] bottom-[18px] items-center',
  card: 'self-center w-full max-w-[304px] rounded-[16px] bg-report-card px-[14px] pt-[14px] pb-[12px] shadow-report-card',
  cardHead: 'flex-row items-center justify-between',
  cardHeadName: 'text-[13px] leading-[18px] font-semibold text-report-ink',
  cardHeadPlace: 'text-[13px] leading-[18px] font-normal text-report-muted',
  cardTrack: 'h-[2px] flex-row overflow-hidden rounded-[1px] bg-report-line',
  cardBar: 'h-[2px] bg-report-amber',
  cardWindow: 'h-[104px] overflow-hidden',
  cardRow: 'h-[26px] flex-row items-center gap-[8px]',
  cardId: 'w-[88px] text-[13px] leading-[18px] font-medium text-report-soft tabular-nums',
  cardTitle: 'flex-1 text-[13px] leading-[18px] font-medium text-report-soft',
  cardTick: 'h-[14px] w-[14px]',
  cellThumb: 'h-[56px] w-full overflow-hidden rounded-[10px] bg-report-sky',
  // the list window under the stage; Reduce Motion's scroll holding the still cover and the still list (its height capped at the measured room)
  stillScroll: 'w-full',
  listWin: 'mt-[16px] overflow-hidden rounded-[16px] border border-report-line bg-report-card px-[6px] py-[8px] shadow-report-small',
  listClip: 'relative overflow-hidden',
  listRow: 'absolute left-0 right-0 h-[28px] flex-row items-center pl-[26px]',
  listRowSub: 'absolute left-0 right-0 h-[28px] flex-row items-center pl-[56px]',
  listIcon: 'absolute left-0 top-[4px] h-[20px] w-[20px] items-center justify-center',
  listIconSub: 'absolute left-[26px] top-[4px] h-[20px] w-[20px] items-center justify-center',
  listText: 'flex-1 text-[14px] leading-[20px] font-normal tracking-[-0.28px] text-report-ink',
  listTextOn: 'flex-1 text-[14px] leading-[20px] font-normal tracking-[-0.28px] text-report-amber-ink',
  listTextNarrow: 'flex-1 text-[13px] leading-[20px] font-normal tracking-[-0.26px] text-report-ink',
  listTextOnNarrow: 'flex-1 text-[13px] leading-[20px] font-normal tracking-[-0.26px] text-report-amber-ink',
  stillList: 'mt-[12px] rounded-[16px] border border-report-line bg-report-card px-[6px] py-[8px]',
  stillRow: 'relative h-[28px] flex-row items-center pl-[26px]',
  stillRowSub: 'relative h-[28px] flex-row items-center pl-[56px]',
  readyMark: 'h-[16px] w-[16px] mr-[4.8px]',
  // task-572 C5 (PLAN-572-v2 2.11; mock v34 closing :8409-8424, .v16-cl): the closing layer over the stage, the page box's class by reference (so the
  // written card shadow count stays 7), its brand line, ready line, headline (size by style, closeSizeOf), the count row (the number by style, dimmed
  // in closeNumOff; the word under it; the chip under the word in report-sky, an existing token), View report and the dates line (the end area's keys)
  closeLayer: `absolute left-[16px] right-[16px] top-[4px] overflow-hidden ${REPORT_PAGE_LAYOUT.box}`,
  closeBrand: 'flex-row items-center gap-[6px]',
  closeMark: 'h-[18px] w-[18px]',
  closeWord: 'text-[14.5px] leading-[17px] font-extrabold tracking-[-0.29px] text-report-ink',
  closeName: 'flex-1 text-[13px] leading-[16px] font-bold text-report-amber-ink',
  closeReady: REPORT_PAGE_LAYOUT.checkReady,
  closeHead: 'font-extrabold tracking-[-0.5px] text-report-ink',
  closeCounts: 'flex-row items-start gap-[12px]',
  closeCol: 'flex-1 items-start gap-[2px]',
  closeNum: 'font-extrabold text-report-ink tabular-nums',
  closeNumOff: 'font-extrabold text-report-ink tabular-nums opacity-45',
  closeCountWord: 'text-[13px] leading-[17px] font-semibold text-report-muted',
  // review#12 (mock .v20-chip :1910-1911): gap 3, 3 below the word, sides 6 and 8, 2 high; bold 10.5/14; an 11 pt lock. Prior: mt-[4px] gap-[4px]
  // px-[8px] py-[2px], semibold 11.5/15, a 12 pt lock
  closeChip: 'mt-[3px] flex-row items-center gap-[3px] rounded-full bg-report-sky pl-[6px] pr-[8px] py-[2px]',
  closeChipText: 'text-[10.5px] leading-[14px] font-bold text-report-muted',
  closeLock: 'h-[11px] w-[11px] text-report-muted',
  closeOpen: REPORT_PAGE_LAYOUT.open,
  closeOpenText: REPORT_PAGE_LAYOUT.openText,
  closeDates: REPORT_PAGE_LAYOUT.checkDates,
} as const;

/** task-578 (MF-165 P4; orchestrator decision RR-1356 item 2, E2): the category chips show the plain mock words; task-564's digit counts and Lock glyph
 *  return only when this is true. The hint house.form_h and the zero rule do not depend on it. Undo: true. */
export const SHOW_CATEGORY_COUNTS: boolean = false;
/** task-578 P6 (MF-165; RR-1382 "show both chips (6 Units, Flat roof) as the mock draws them, marked and not pressable, until their data exists"; Design
 *  ruling E5): per category, the rail chips drawn Coming soon and never on while their target option is hidden by the ready list (6 units, whose target o8
 *  is not ready); every other chip with a hidden target is not offered (RR-1356 item 1). Undo (E5, hide it): drop the entry. */
export const RAIL_SOON_WHEN_HIDDEN: Readonly<Record<string, readonly string[]>> = { rent: ['six'] };
