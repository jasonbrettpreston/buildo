// SPEC LINK: docs/specs/00-architecture/117_maxbld_brand.md §3.2, §6 (dated note 2026-11-11, MF-53: the map page uses the brand tokens),
//            docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-05 (numbers live here, never in the binding)
//
// MF-53 · the "choose your lot" page's layout table: the class strings, hexes and numbers LotMapBinding.tsx hands to the parts. Data, not
// code; the same rules as PARCEL_SEARCH_LAYOUT (mobile/src/constants/parcelSearch.ts), whose screen, column, pill, notice, card and button
// classes are reused verbatim so the two pages of the search flow look the same. SRCH.DAYLIGHT (task-322, R-D1): every colour is a Daylight
// report-* token of mobile/tailwind.config.js (small pages v8); the hexes below are the twins of those keys, as REPORT_HEX in reportPage.ts is.
import { PARCEL_SEARCH_LAYOUT as S, PARCEL_SHELF_HEIGHT } from '@/constants/parcelSearch';

export const LOT_MAP_LAYOUT = {
  screen: S.screen,
  scroll: S.scroll,
  column: S.column,
  pill: 'mt-2 flex-row items-center gap-1 rounded-full border border-report-field bg-report-card py-1 pl-4 pr-1',
  pillText: 'flex-1 px-2 py-3 text-base font-normal text-report-ink',
  clear: 'min-h-[44px] min-w-[44px] rounded-full',
  listHeader: S.listHeader,
  rail: S.rail,
  badge: S.badge,
  notice: S.notice,
  noticeError: S.noticeError,
  noticeIcon: S.noticeIcon,
  noticeIconNeutral: 'text-report-muted',
  noticeText: S.noticeText,
  noticeTextNeutral: S.noticeTextNeutral,
  noticeHeading: 'text-base font-semibold text-report-ink',
  retry: S.retry,
  retryText: S.retryText,
  loading: 'mt-10 items-center',
  loadingText: 'mt-2 text-center text-sm font-normal text-report-muted',
  mapFrame: 'mt-4 w-full overflow-hidden rounded-[20px] bg-report-card shadow-report-card',
  card: S.card,
  cardChecked: S.cardChecked,
  cardRow: S.cardRow,
  cardTitle: 'text-[12px] font-semibold uppercase tracking-wider text-report-amber-ink',
  cardArea: 'mt-1 text-base font-semibold text-report-ink',
  marker: 'min-w-[24px] items-center rounded-full bg-report-card px-2 py-1 border border-report-amber-ink',
  markerChecked: 'min-w-[24px] items-center rounded-full bg-report-amber px-2 py-1 border border-report-amber-ink',
  markerText: 'text-xs font-bold text-report-amber-ink',
  markerTextChecked: 'text-xs font-bold text-report-ink',
  select: S.select,
  selectText: S.selectText,
  // SRCH.C12 (v8 choose-lot.html:279): the help link reuses the search page link classes; the prompt is small muted text beside it.
  // SRCH.SEMI stage 2 (task-319, MF-93): the semi question page's own keys, drawn from the approved mock (small pages v8, choose-lot: .top, h2,
  // .card[role=radio], .btn.p, .btn.s). Semi-only: the shared card, heading and select keys above stay as the lot map and search page read them.
  semiTop: 'min-h-[56px] w-full flex-row items-center border-b border-report-line bg-report-page px-4',
  semiBack: 'min-h-[44px] min-w-[44px] -ml-3 rounded-xl',
  // task-480 commit 2 (item 9): the lot address beside Back, the report bar's title look (reportPage.ts barTitle).
  semiBarTitle: 'flex-1 text-[15px] leading-[20px] font-bold text-report-ink dark:text-report-ink',
  semiHeading: 'mt-6 w-full text-lg font-bold leading-6 text-report-ink',
  semiCard:
    'mt-3 h-auto sm:h-auto min-h-[44px] w-full flex-col items-start justify-start rounded-[20px] px-4 py-4 bg-report-card dark:bg-report-card border-report-line dark:border-report-line active:bg-report-sky dark:active:bg-report-sky',
  semiCardChecked:
    'mt-3 h-auto sm:h-auto min-h-[44px] w-full flex-col items-start justify-start rounded-[20px] px-4 py-4 bg-report-card dark:bg-report-card border-report-ink dark:border-report-ink active:bg-report-sky dark:active:bg-report-sky',
  semiCardRow: 'w-full flex-row items-center gap-[14px]',
  semiDot: 'h-[22px] w-[22px] rounded-full border-2 border-report-field bg-report-card',
  semiDotChecked: 'h-[22px] w-[22px] rounded-full border-[7px] border-report-ink bg-report-card',
  semiCardText: 'flex-1 text-base font-normal text-report-ink',
  // task-465 (McFixV2.1; RR-0485 "1 inside", finding 19, the approved mock state 7 .semi h3 / .ans div): the question is the focus, 26/32 bold; the
  // answers are smaller and lighter, 15/20 at 48 px. New keys, because the report-limit wall (WallBinding.tsx) reads semiHeading, semiCard,
  // semiCardChecked and semiCardText and has no ruling for a new look.
  // task-480 commit 2 (item 9; RR-0577 Q3 "proposed - accepted", 24 px): mb-3 under the question plus the card's mt-3 is 24 px to the first answer; 12 between answers.
  semiQuestionHeading: 'mt-6 mb-3 w-full text-[26px] leading-[32px] font-bold text-report-ink',
  semiAnswerCard:
    'mt-3 h-auto sm:h-auto min-h-[48px] w-full flex-col items-start justify-start rounded-[20px] px-4 py-3 bg-report-card dark:bg-report-card border-report-line dark:border-report-line active:bg-report-sky dark:active:bg-report-sky',
  semiAnswerCardChecked:
    'mt-3 h-auto sm:h-auto min-h-[48px] w-full flex-col items-start justify-start rounded-[20px] px-4 py-3 bg-report-card dark:bg-report-card border-report-ink dark:border-report-ink active:bg-report-sky dark:active:bg-report-sky',
  semiAnswerText: 'flex-1 text-[15px] leading-[20px] font-normal text-report-muted',
  semiSelect: 'mt-6 min-h-[48px] w-full rounded-xl',
  semiRetry: 'mt-3 min-h-[48px] w-full rounded-xl bg-report-button dark:bg-report-button border-report-button-border dark:border-report-button-border',
  semiLoadingText: 'mt-6 text-base font-normal text-report-muted',
  // task-362 (choose-lot.html:278 `<p class="small" id="pick-hint">`, 13px muted): the hint under the disabled Choose a lot button, centred like the help row.
  pickHint: 'mt-2 w-full text-center text-xs font-normal text-report-soft',
  helpRow: 'mt-3 flex-row flex-wrap items-center justify-center gap-1',
  helpPrompt: 'text-xs font-normal text-report-soft',
  helpLink: S.report,
  helpLinkText: S.reportText,
  // task-523 (the Account commit, C3; RR-0914, RR-0918; Small Pages v8 account.html): the Account tab's own keys; no existing key is edited.
  // Round-1 fix (out-code-review-p1#1, dated 2026-12-08): every Account key writes the mock's px in brackets, because NativeWind's inlineRem is 14
  // (mobile/metro.config.js passes none; the nativewind metro default is 14), so a rem step draws 7/8 of its web size (gap-8 drew 28, px-4 14, pt-6 21,
  // text-base leading-6 14/21, text-xs 10.5); the authPage.ts -my-[8px] form. Prior keys, kept as text: 'w-full gap-8 px-4 pt-6', 'w-full gap-3',
  // text-xs leading-4, gap-3 py-3, text-base leading-6, and the notice's -mb-2.
  // .screen (:62): 24 top, 16 sides; sections 32 apart (gap 24 plus .section ~ .section 8, :67), so the column gap is 32. Named departure: the shared
  // 56 bar (semiTop px-4) draws its title 14 in, 2 left of the column's 16; the bar key is shared with the other pages and is not changed here.
  accountColumn: 'w-full gap-[32px] px-[16px] pt-[24px]',
  // .top h1 (:72, :89-90): 700 22/28, ink, one line, in the 56 bar.
  accountBarTitle: 'flex-1 text-[22px] leading-[28px] font-bold text-report-ink',
  // the payment-failed banner is not a .section, so the first section sits 24 under it (the column gap 32 less 8); it is the mock's first child of
  // .screen (account.html:346), 24 under the bar, so the shared notice's mt-3 is left off here (round-1 fix; prior: ${S.noticeError} -mb-2, which drew
  // the banner 10.5 lower). The shared notice's radius and padding stay as on the other pages.
  accountNoticeError: `${S.noticeError.split(' ').filter((c) => c !== 'mt-3').join(' ')} -mb-[8px]`,
  // .section (:66): 12 between the label, the rows and the small line.
  accountSection: 'w-full gap-[12px]',
  // .sec-h (:82): 600 12/16, .06em (0.72 px at 12), uppercase, soft.
  accountSecH: 'text-[12px] leading-[16px] font-semibold uppercase tracking-[0.72px] text-report-soft',
  // .rows (:180-185): hairlines between and under the rows, no outer box; a row 52 tall, 12 padding, label muted 16/24 left, value 600 16/24 right.
  accountRows: 'w-full border-b border-report-line',
  accountRow: 'min-h-[52px] w-full flex-row items-center justify-between gap-[12px] border-t border-report-line py-[12px]',
  accountRowLabel: 'text-[16px] leading-[24px] text-report-muted',
  accountRowValue: 'shrink text-right text-[16px] leading-[24px] font-semibold text-report-ink',
  // .rows > a (:181): the link row, ink label, the chevron right (:186, soft, 18); 52 tall as 14 + 24 + 14, with the one listed touch token
  // min-h-[44px] (C-9m: a Button carries exactly one min-h- token of touch_targets.mobile).
  accountLinkRow: 'min-h-[44px] h-auto w-full flex-row items-center justify-between gap-[12px] rounded-none border-t border-report-line px-0 py-[14px]',
  accountLinkText: 'text-[16px] leading-[24px] font-normal text-report-ink',
  // .small (:77): 13/18 in t3.
  accountNote: 'text-[13px] leading-[18px] text-report-muted',
  // .btn.g (:129, :131): Log out, ink 600 16/24, underlined 4 below in soft, 44 tall, no padding, on the left axis.
  accountTextButton: 'min-h-[44px] h-auto self-start rounded-none px-0',
  accountTextButtonText: 'text-[16px] leading-[24px] font-semibold text-report-ink underline',
  // .btn.d (:130-131): Delete account, the error red, 44 tall, no padding, on the left axis, last.
  accountDangerButton: 'min-h-[44px] h-auto self-start rounded-none px-0',
  accountDangerButtonText: 'text-[16px] leading-[24px] font-semibold text-report-no',
} as const;

/** Map colours (react-native-maps takes colour values, not classes): the Daylight twins. Amber is report-amber; the stroke is report-amber-ink (v8 draws #b45309, which has no report token: OPERATOR item). */
export const LOT_MAP_HEX = {
  lotStroke: '#9a4a07', // report-amber-ink
  lotFill: 'rgba(245,158,11,0.12)', // report-amber at the v8 alpha
  lotFillChecked: 'rgba(245,158,11,0.40)',
  lotFillBuilt: 'rgba(245,158,11,0.24)', // SRCH.LOTCARD C.5: a lot with a building footprint (presence only), between the plain and the picked tier
  pin: '#1d1b18', // report-ink (the v8 pin)
  icon: '#4d4841', // report-muted
  check: '#1d1b18', // report-ink
  onPrimary: '#1d1b18', // report-ink on amber
  primary: '#f59e0b', // report-amber
  rowChevron: '#655f55', // report-soft (task-523: account.html:186 .rows .chev)
} as const;

/** Numbers (FE-05: none in the binding). */
export const LOT_MAP_SIZES = { mapHeight: 280, lotStroke: 2, icon: 16, noticeIcon: 14, backIcon: 22, rowChevron: 18 } as const; // task-523: + rowChevron (account.html:261 the 18 px chevron)
/** The initial region is the server's start view padded by this factor, so the outlines never touch the frame. */
export const LOT_MAP_REGION_PAD = 1.4;
/** The scroll content's bottom padding: the S-004 shelf plus 24, as the search page. */
export const LOT_MAP_BOTTOM_PADDING = PARCEL_SHELF_HEIGHT + 24;
/**
 * The light map style: structure only (points of interest and label icons off, as the old dark style had them), no colour, so no new palette
 * (the v8 tile colours have no report token: OPERATOR item). iOS takes userInterfaceStyle "light"; Android (Google) takes this list.
 */
export const LOT_MAP_STYLE = [
  { elementType: 'labels.icon', stylers: [{ visibility: 'off' }] },
  { featureType: 'poi', stylers: [{ visibility: 'off' }] },
] as const;
