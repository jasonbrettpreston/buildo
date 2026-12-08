// SPEC LINK: docs/specs/02-web-admin/136_mcfrontend_handbook.md fe.31 (every MaxBLD page is descriptor + content + standard library components),
//            docs/specs/03-mobile/97_mobile_settings_notifications_offboarding.md §3.1-3.2 (sign out, delete account, the 30-day window),
//            docs/specs/03-mobile/100_mobile_parcel_cost_tool.md §4 (the Account tab).
//
// task-271 McApp card 2 (PLAN-271-v2 M5, M6; RR-0498 item 3, MORNING-DECISIONS.md:2593 "3. y": Account first version with sign-out, plan and reports used,
// delete account, support links; RR-0523 items 4 and 5, :2710: delete by a second screen, no plan name; RR-0525 "3 yes", :2718, and RR-0526, :2722: the
// Account binding file approved) · the mobile LIST binding of S-073 `mobile_parcel_account`, mounted twice: the Account tab
// (mobile/app/(app)/parcel-tool/account.tsx) and the Delete account page (mobile/app/(app)/parcel-tool/delete-account.tsx). On the wall's pattern
// (WallBinding.tsx): the rows of `screens.mobile_parcel_account` in scripts/surfaces/_schema/static-page.json are copied into the slice (`page`) and drawn by
// pageProps (PageTableBinding.tsx). This file keeps what stays code: the closed name lists, the served read -> state, the situation -> flags and values, the
// typed class table (the wall's), and the contract values the rows' vars resolve against. Every number and the date are the entitlement read's (FE-05).
import slice from '@/generated/surfaces/mobile_parcel_account.json';
import { LOT_MAP_BOTTOM_PADDING, LOT_MAP_HEX as H, LOT_MAP_LAYOUT as L, LOT_MAP_SIZES as Z } from '@/constants/lotMap';
import { SEARCH_MAX_WIDTH } from '@/constants/parcelSearch';
import { PARCEL_TAB_ROUTE } from '@/lib/parcelSearchMatch';
import { isNoPlanStatus } from '@/lib/appShell';
import type { PropsNode } from '@/components/surfaces/SearchBinding';
import { pageProps, type PageScreen, type PageStyles } from '@/components/surfaces/PageTableBinding';

/** The generated slice: the content strings and the page rows (scripts/surfaces/emit-mobile-surfaces.mjs). */
export const ACCOUNT_SLICE: { surface: string; config: Record<string, number>; content: Record<string, string>; page: PageScreen } = slice as unknown as {
  surface: string; config: Record<string, number>; content: Record<string, string>; page: PageScreen;
};

/** The closed list of flag names a `when` of the rows may name. account is on for every state of the Account tab (the rows it shows in all of them); confirm
 *  is the Delete account page; delete_failed its failure line. task-523 (the Account commit, C3; RR-0914, RR-0918; account.html:262-282): past_due (the
 *  payment-failed line, state 4), email (PROFILE and its Email row), planned (the PLAN rows, plan or plan_only), period_end and reports_used (each row
 *  only while its served value is there) and tracked (the Tracked Lots row while the tracked read answered). */
export const ACCOUNT_FLAG_NAMES = ['account', 'loading', 'plan', 'plan_only', 'no_plan', 'failed', 'confirm', 'delete_failed', 'past_due', 'email', 'planned', 'period_end', 'reports_used', 'tracked'] as const;
/** The closed lists of the other names the rows may use (read by the S-page arm of scripts/surfaces/surface-validate.mjs; data, not logic). task-523:
 *  + email, the session email drawn as a derived value. */
export const ACCOUNT_VALUE_NAMES = ['route', 'go', 'email'] as const;
export const ACCOUNT_VAR_PATHS = ['reportsUsed', 'reportsLimit', 'resetsOnDisplay'] as const;
export const ACCOUNT_CHOICES: Record<string, readonly string[]> = {};
export const ACCOUNT_CONTRACT = 'contract_parcels_entitlement';

/** The route of the Delete account page (the second mount), under the Account tab (activeParcelTab). */
export const DELETE_ACCOUNT_ROUTE = '/(app)/parcel-tool/delete-account';

export type AccountKind = 'loading' | 'plan' | 'plan_only' | 'no_plan' | 'failed' | 'confirm' | 'delete_failed';
/** One render: its state, the three served fields of the entitlement read, and (Delete account page) whether the delete is running. task-523: + the
 *  session email (null: no row), the tracked count of GET /api/parcels/tracked (null while it loads or after it failed: no row) and pastDue (status
 *  past_due); optional, as the Delete account page (delete-account.tsx) supplies none of them and draws none of their rows. */
export type AccountSituation = {
  kind: AccountKind; reportsUsed: number | null; reportsLimit: number | null; resetsOnDisplay: string | null; deleting?: boolean;
  email?: string | null; trackedCount?: number | null; pastDue?: boolean;
};

/** The served read the Account tab reads (a subset of ParcelToolEntitlement). */
export type AccountRead = { status: string | null; reportsUsed: number | null; reportsLimit: number | null; resetsOnDisplay: string | null };

/**
 * The Account tab's state from the served read: no data yet is loading; a failed read with no data is failed; a no-plan status (null, or an account in its
 * deletion window) is no_plan; a plan with all three counts served is plan; a plan with any of them null (a lapsed plan, or one whose limits cannot be
 * read) is plan_only, which says only "Your plan is managed on the web." (never a blank count and never "no active plan").
 */
export function accountKind(read: { data: AccountRead | undefined; isError: boolean }): AccountKind {
  const d = read.data;
  if (d === undefined) return read.isError ? 'failed' : 'loading';
  if (isNoPlanStatus(d.status)) return 'no_plan';
  return d.reportsUsed !== null && d.reportsLimit !== null && d.resetsOnDisplay !== null ? 'plan' : 'plan_only';
}

/** The typed per-platform class table: the wall's (the MF-53 layout table, mobile/src/constants/lotMap.ts); the rows never carry a class. */
const STYLES: PageStyles = {
  screen: L.screen, scroll: L.scroll, column: L.accountColumn, bottomPadding: LOT_MAP_BOTTOM_PADDING, maxWidth: SEARCH_MAX_WIDTH,
  bar: L.semiTop, back: L.semiBack, backIconSize: Z.backIcon, iconColor: H.icon,
  status: L.semiLoadingText, heading: L.semiHeading,
  // task-523 (C3): the Account's own column (sections 32 apart), bar title, rows and appearances (lotMap.ts account* keys); the error notice sits 24 above the
  // first section (the payment-failed banner is not a .section, account.html:67). Prior: L.column and L.noticeError, the title a heading text row.
  barTitle: L.accountBarTitle,
  rows: {
    section: L.accountSection, heading: L.accountSecH, list: L.accountRows, row: L.accountRow, label: L.accountRowLabel, value: L.accountRowValue,
    link: L.accountLinkRow, linkText: L.accountLinkText, chevronSize: Z.rowChevron, chevronColor: H.rowChevron, note: L.accountNote,
  },
  appearances: { text: { className: L.accountTextButton, text: L.accountTextButtonText }, danger: { className: L.accountDangerButton, text: L.accountDangerButtonText } },
  notice: {
    error: { box: L.accountNoticeError, icon: L.noticeIcon, text: L.noticeText, title: L.noticeHeading },
    neutral: { box: L.notice, icon: L.noticeIconNeutral, text: L.noticeTextNeutral, title: L.noticeHeading, small: 'text-xs font-normal text-report-muted' },
  },
  card: { idle: L.semiCard, checked: L.semiCardChecked, row: L.semiCardRow, dotIdle: L.semiDot, dotChecked: L.semiDotChecked, text: L.semiCardText },
  button: {
    default: { className: L.semiSelect, busyClassName: L.semiSelect, text: L.selectText },
    outline: { className: L.semiRetry, busyClassName: L.semiRetry, text: L.retryText },
  },
};

/** The props tree of one render. Delete account (the Account tab) pushes the Delete account page; on that page Delete account is disabled (go null) while it runs. */
export function accountProps(s: AccountSituation): PropsNode {
  const confirm = s.kind === 'confirm' || s.kind === 'delete_failed';
  const planned = s.kind === 'plan' || s.kind === 'plan_only';
  return pageProps(ACCOUNT_SLICE.page, {
    account: !confirm,
    loading: s.kind === 'loading', plan: s.kind === 'plan', plan_only: s.kind === 'plan_only', no_plan: s.kind === 'no_plan', failed: s.kind === 'failed',
    confirm, delete_failed: s.kind === 'delete_failed',
    past_due: planned && s.pastDue === true, email: !confirm && (s.email ?? null) !== null, planned,
    period_end: planned && s.resetsOnDisplay !== null, reports_used: planned && s.reportsUsed !== null && s.reportsLimit !== null,
    tracked: planned && (s.trackedCount ?? null) !== null,
  }, { route: DELETE_ACCOUNT_ROUTE, go: s.deleting === true ? null : 'go', email: s.email ?? null }, STYLES);
}

export type AccountBindingData = { contract: Record<string, unknown>; derived: Record<string, unknown> };

/** The contract the Tracked Lots row reads its count from (GET /api/parcels/tracked, the count field only). */
export const ACCOUNT_TRACKED_SOURCE = 'contract_parcels_tracked';

/** The values the rows' vars resolve against: the three served fields of the entitlement read; task-523: + the tracked count and the session email. */
export function accountData(s: AccountSituation): AccountBindingData {
  return {
    contract: {
      [ACCOUNT_CONTRACT]: { reportsUsed: s.reportsUsed, reportsLimit: s.reportsLimit, resetsOnDisplay: s.resetsOnDisplay },
      [ACCOUNT_TRACKED_SOURCE]: { count: s.trackedCount ?? null },
    },
    derived: { email: s.email ?? null },
  };
}

/** The Account tab route, where Keep my account returns when the Delete account page has no history. */
export const ACCOUNT_ROUTE = PARCEL_TAB_ROUTE.account;
