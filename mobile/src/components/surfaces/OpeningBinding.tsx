// SPEC LINK: docs/specs/02-web-admin/136_mcfrontend_handbook.md fe.31 (every MaxBLD page is descriptor + content + standard library components),
//            docs/specs/03-mobile/99_mobile_state_architecture.md §6.5 (the gate reads stable signals), docs/specs/03-mobile/100_mobile_parcel_cost_tool.md §4.
//
// task-313 McApp card 1 (PLAN-313-v1 M6; RR-0499 "1a" own start-up screen; RR-0503 3 A: Connecting… for the whole loading state, a plain wordmark, no
// Help & Support) · the mobile LIST binding of `mobile_parcel_opening`, the Opening page the MaxBLD front door (MaxbldAppGate.tsx) draws while the first
// entitlement read has no answer. On the wall's pattern (WallBinding.tsx): the rows of `screens.mobile_parcel_opening` in
// scripts/surfaces/_schema/static-page.json are copied into the slice (`page`) and drawn by pageProps (PageTableBinding.tsx). This file keeps what stays
// code: the closed name lists, the situation -> flags, and the typed class table (the wall's). The rows read no contract value.
// task-271 McApp card 2 (PLAN-271-v2 M4; RR-0523 Q2 A, MORNING-DECISIONS.md:2710; RR-0525 "3 yes", :2718; prior sentence kept): the page also draws the
// no-plan page (flags no_plan, none) and Keep your account? (flags deleted, keeping); the deleted notice reads one contract value, the served
// errors.403.deletes_on_display of the entitlement read's 403 ACCOUNT_DELETED. Values: route (the Account tab) and keep (null while Keep runs).
import slice from '@/generated/surfaces/mobile_parcel_opening.json';
import { LOT_MAP_BOTTOM_PADDING, LOT_MAP_HEX as H, LOT_MAP_LAYOUT as L, LOT_MAP_SIZES as Z } from '@/constants/lotMap';
import { SEARCH_MAX_WIDTH } from '@/constants/parcelSearch';
import { OPENING_LOCKUP as O } from '@/constants/authPage';
import type { PropsNode } from '@/components/surfaces/SearchBinding';
import { pageProps, type PageScreen, type PageStyles } from '@/components/surfaces/PageTableBinding';
import { PARCEL_TAB_ROUTE } from '@/lib/parcelSearchMatch';

/** The generated slice: the content strings and the page rows (scripts/surfaces/emit-mobile-surfaces.mjs). */
export const OPENING_SLICE: { surface: string; config: Record<string, number>; content: Record<string, string>; page: PageScreen } = slice as unknown as {
  surface: string; config: Record<string, number>; content: Record<string, string>; page: PageScreen;
};

/** The closed list of flag names a `when` of the rows may name: the states of the front door that draw the page (task-271: no_plan, none, deleted, keeping). */
export const OPENING_FLAG_NAMES = ['loading', 'offline', 'error', 'no_plan', 'none', 'deleted', 'keeping'] as const;
/** The closed lists of the other names the rows may use (read by the S-page arm of scripts/surfaces/surface-validate.mjs; data, not logic). */
export const OPENING_VALUE_NAMES = ['route', 'keep'] as const;
export const OPENING_VAR_PATHS = ['errors.403.deletes_on_display'] as const;
export const OPENING_CHOICES: Record<string, readonly string[]> = {};
export const OPENING_CONTRACT = 'contract_parcels_entitlement';

/** One render of the Opening: the front-door answer that draws it (decideMaxbldGate in mobile/src/lib/appShell.ts). task-271: none is the no-plan page after
 *  the re-read the person asked for found no plan; deleted carries the served date label and keeping (Keep my account is running). */
export type OpeningSituation = {
  kind: 'loading' | 'offline' | 'error' | 'no_plan' | 'none' | 'deleted';
  deletesOn?: string;
  keeping?: boolean;
};

/** The typed per-platform class table: the wall's (the MF-53 layout table, mobile/src/constants/lotMap.ts); the rows never carry a class. */
const STYLES: PageStyles = {
  screen: L.screen, scroll: L.scroll, column: L.column, bottomPadding: LOT_MAP_BOTTOM_PADDING, maxWidth: SEARCH_MAX_WIDTH,
  bar: L.semiTop, back: L.semiBack, backIconSize: Z.backIcon, iconColor: H.icon,
  status: L.semiLoadingText, heading: L.semiHeading,
  notice: {
    error: { box: L.noticeError, icon: L.noticeIcon, text: L.noticeText, title: L.noticeHeading },
    neutral: { box: L.notice, icon: L.noticeIconNeutral, text: L.noticeTextNeutral, title: L.noticeHeading },
  },
  card: { idle: L.semiCard, checked: L.semiCardChecked, row: L.semiCardRow, dotIdle: L.semiDot, dotChecked: L.semiDotChecked, text: L.semiCardText },
  button: {
    default: { className: L.semiSelect, busyClassName: L.semiSelect, text: L.selectText },
    outline: { className: L.semiRetry, busyClassName: L.semiRetry, text: L.retryText },
  },
};

/** task-512 (PLAN-512-v4 C1; RR-0785 items 1-2, MORNING-DECISIONS.md:4117; Small Pages v8 opening.html:64-65, :84-87): every state but loading draws Log in's
 *  small lockup; the wordmark is two-tone in every state (the accentTail of the wordmark row, drawn by SurfaceRenderer.tsx), replacing RR-0503 3 A's plain
 *  wordmark for the Opening. A row the table does not name (the no-plan and deleted titles) keeps L.semiHeading. */
const SMALL: PageStyles = { ...STYLES, headings: { wordmark: O.wordmark, tagline: O.tagline }, accentTail: { wordmark: O.tail } };
/** task-512: the loading state (the splash state the launch screen hands to): the large lockup at 44/50, then Lot Intelligence and Connecting…, the column
 *  centred in the screen. task-523 round-1 fix (out-code-review-p1#2, dated 2026-12-08): Lot Intelligence is 12/16, 2 below (O.taglineBig, mt-[2px]),
 *  and Connecting… 13/20, 16 below (O.status, mt-[16px]); prior text, kept: "Lot Intelligence 12 below, Connecting… 16 below". */
// task-523 C2 (dated 2026-12-07; RR-0896 item 2): only LOADING drops the bottom padding and the top safe-area edge, so the lockup is centred on the window as
// the native splash draws it (a derived departure from opening.html:62-65, not a mock number); offline, error, no_plan and deleted keep LOT_MAP_BOTTOM_PADDING
// and the top edge. Prior: LOADING kept both.
const LOADING: PageStyles = { ...SMALL, headings: { wordmark: O.wordmarkBig, tagline: O.taglineBig }, status: O.status, column: O.columnCentre, centre: true, bottomPadding: 0, safeTop: false };

/** The props tree of one render. Try again (offline and error) is the retry action: the mount refetches the entitlement read. task-271: I've set up my plan
 *  is the retry action too; Account pushes the Account tab; Keep my account is disabled (keep null) while it runs. */
export function openingProps(s: OpeningSituation): PropsNode {
  const deleted = s.kind === 'deleted';
  const keeping = deleted && s.keeping === true;
  return pageProps(OPENING_SLICE.page, {
    loading: s.kind === 'loading', offline: s.kind === 'offline', error: s.kind === 'error',
    no_plan: s.kind === 'no_plan' || s.kind === 'none', none: s.kind === 'none', deleted, keeping,
  }, { route: PARCEL_TAB_ROUTE.account, keep: keeping ? null : 'keep' }, s.kind === 'loading' ? LOADING : SMALL);
}

export type OpeningBindingData = { contract: Record<string, unknown>; derived: Record<string, unknown> };

/** The values the rows' refs resolve against: none, except the deleted page's served date (errors.403.deletes_on_display, task-271). */
export function openingData(s?: OpeningSituation): OpeningBindingData {
  if (s?.kind === 'deleted') return { contract: { [OPENING_CONTRACT]: { errors: { '403': { deletes_on_display: s.deletesOn ?? '' } } } }, derived: {} };
  return { contract: { [OPENING_CONTRACT]: {} }, derived: {} };
}
