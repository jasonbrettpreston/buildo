// SPEC LINK: docs/specs/02-web-admin/136_mcfrontend_handbook.md fe.05 (no maths in a binding), fe.18, fe.31, fe.36 (a row is a route), fe.38 and fe.39
//            (no legacy value; an empty size reads "Not yet evaluated", never 0 or a dash), docs/specs/02-web-admin/126_maxbld_surface_standard.md §3.1
//            (LIST), §11b.2 (one binding per archetype per platform; refs only), docs/specs/03-mobile/100_mobile_parcel_cost_tool.md §4 (Tracked Lots).
//
// task-269 McApp card 3 (PLAN-269-v6 M2, M2b; RR-0535 "Q0 A Q1 A Q2 A", MORNING-DECISIONS.md:2761: this file approved; RR-0536 :2766, RR-0538 :2775,
// RR-0539 :2780, RR-0542 :2795, RR-0543 :2802) · the mobile LIST binding of S-072 `mobile_tracked_lots`, the Tracked Lots tab
// (mobile/app/(app)/parcel-tool/tracked.tsx). Pure: no React, no JSX. trackedProps(situation) maps one render to a props tree; that tree IS the golden
// (src/tests/fixtures/surfaces/mobile_tracked_lots/<state>.mobile.json). The tree is hand-built here, as the report and the lot map build theirs (no
// screens row in static-page.json: its icon and action lists hold neither ChevronRight, Trash2 nor the four Tracked Lots actions). The design is frame 14
// of small pages v8 Daylight (tracked-lots.html, read whole; RR-0533), states 1, 3, 4, 5, 6, 7, 8 and 9; state 2 (the New mark) is MF-59 and the
// favourite line is MF-55, so neither is drawn. Every displayed value is a ref:
//   {"content": k}   a key of mobile_tracked_lots.content.json (through the generated slice);
//   {"contract": p}  a path in the GET /api/parcels/tracked answer (contract_parcels_tracked: lots.<i>.<field>, count, jurisdiction);
//   {"derived": n}   the address of the lot a notice names (the closed list TRACKED_DERIVED_NAMES): a removed lot has left the list.
// The row's option line is the content string of its optionId (tracked.option_name_<id>, the approved report mock's names, RR-0542), {n} the stored unit
// count; an id the content file has no name for reads "Not yet evaluated" with no option line, so a number never shows without its name (RR-0538 item 1).
// Dated 2026-12-01 (MF-106, task-484 commit 4; plan fold 8; RR-0539 Q-A, RR-0542; prior text kept above, "the favourite line is MF-55, so neither is
// drawn" no longer holds for the favourite): when the row's option is the caller's favourite (lot.favourite === lot.optionId, the server's pick) the
// option line reads "Your favourite: {v}" (tracked.favourite) in place of "Largest option: {v}", and it is drawn even when the favourite has no stored
// size, with Max build reading Not yet evaluated; any other option with no size still draws no option line.
// Classes, hexes, sizes and the drawings come from the layout table (mobile/src/constants/parcelSearch.ts). FE-05: no numeric literal but 0 and 1.
import slice from '@/generated/surfaces/mobile_tracked_lots.json';
import { LOT_MAP_BOTTOM_PADDING } from '@/constants/lotMap';
import {
  SEARCH_MAX_WIDTH,
  TRACKED_EMPTY_DRAWING,
  TRACKED_EMPTY_ROAD_LINE,
  TRACKED_LOTS_HEX as H,
  TRACKED_LOTS_LAYOUT as L,
  TRACKED_LOTS_SIZES as Z,
  TRACKED_REPORT_MARK,
} from '@/constants/parcelSearch';
import { PARCEL_TAB_ROUTE } from '@/lib/parcelSearchMatch';
import { trackedLotRoute, type TrackedKind, type TrackedList, type TrackedLot } from '@/lib/trackedLots';
import type { Child, PropsNode, Ref, Template } from '@/components/surfaces/SearchBinding';

/** The generated slice: the content strings (scripts/surfaces/emit-mobile-surfaces.mjs). */
export const TRACKED_SLICE: { surface: string; config: Record<string, number>; content: Record<string, string> } = slice;

/** The closed list of derived names, declared in the S-072 deviation entry. */
export const TRACKED_DERIVED_NAMES = [/^notice_address$/];

export const TRACKED_CONTRACT = 'contract_parcels_tracked';

/** A notice under the count line: a removal that answered 200, or one that failed (RR-0536). address is the lot's own (null: "Address not published"). */
export type TrackedNotice = { kind: 'removed' | 'remove_failed'; address: string | null };
/** One render: the state of the list read (trackedKind), the parsed list, Manage on or off, and the notice. */
export type TrackedSituation = { kind: TrackedKind; list: TrackedList | null; manage: boolean; notice: TrackedNotice | null };

const content = (key: string): Ref => ({ content: key });
const contract = (p: string): Ref => ({ contract: `${TRACKED_CONTRACT}.${p}` });
const lotRef = (i: number, field: string): Ref => contract(`lots.${i}.${field}`);
const node = (component: string, props: Record<string, unknown>, children: Child[] = []): PropsNode => ({ component, props, children });
const NOT_EVALUATED = content('tracked.not_evaluated');
const testID = (id: string): string => `parcel-tracked-${id}`;
/** A template whose var is itself a template (the option name inside "Largest option: {v}", its {n} the unit count). SurfaceRenderer.resolveValue resolves a
 *  var recursively; the shared Child type (SearchBinding.tsx) names one level only, so the one nested use is typed here. */
const nested = (text: Ref, vars: Record<string, Ref | Template>): Child => ({ text, vars }) as unknown as Child;

/** The content key of an option's name, or null when the content file has none (fail closed: no option line, no number). */
export function optionNameKey(optionId: string | null): string | null {
  if (optionId === null) return null;
  const key = `tracked.option_name_${optionId}`;
  return Object.hasOwn(TRACKED_SLICE.content, key) ? key : null;
}

/** The lot's address, or the ruled fallback (RR-0542 item 2 b). */
const addressOf = (lot: TrackedLot, i: number): Child => (lot.address === null ? content('tracked.address_not_published') : lotRef(i, 'address'));

/** The lines of one row, in the mock's order: address; Max build; Max CoA build; the option line; the nearby approval. */
function rowLines(lot: TrackedLot, i: number): PropsNode[] {
  const name = optionNameKey(lot.optionId);
  const sized = lot.maxBuild !== null && name !== null;
  const favourite = lot.favourite != null && lot.favourite === lot.optionId; // MF-106: the server picked the caller's favourite
  const nearby = lot.nearbyCoa;
  const label = node('Text', { key: 'nearby-label', className: i === 0 ? L.line : L.spokenOnly }, [content('tracked.nearby_label')]);
  const nearbyValue = nearby.status === 'found'
    ? node('View', { key: 'nearby-pill', className: L.pill }, [
      node('View', { key: 'nearby-dot', className: L.pillDot, importantForAccessibility: 'no-hide-descendants', accessibilityElementsHidden: true }),
      node('Text', { key: 'nearby-text', className: L.pillText }, [{
        text: content('tracked.nearby_found'),
        vars: { address: nearby.address === null ? content('tracked.address_not_published') : lotRef(i, 'nearbyCoa.address'), date: lotRef(i, 'nearbyCoa.date') },
      }]),
    ])
    : node('Text', { key: 'nearby-text', className: L.line }, [content(nearby.status === 'none' ? 'tracked.nearby_none' : 'tracked.nearby_not_checked')]);
  return [
    node('Text', { key: 'address', className: L.address, role: 'header' }, [addressOf(lot, i)]),
    node('Text', { key: 'max-build', className: L.line }, [{ text: content('tracked.max_build'), vars: { v: sized ? lotRef(i, 'maxBuild') : NOT_EVALUATED } }]),
    node('Text', { key: 'max-coa', className: L.line }, [{ text: content('tracked.max_coa'), vars: { v: lot.maxCoaBuild === null ? NOT_EVALUATED : lotRef(i, 'maxCoaBuild') } }]),
    ...((sized || favourite) && name !== null
      ? [node('Text', { key: 'option', className: L.line }, [nested(content(favourite ? 'tracked.favourite' : 'tracked.largest'), { v: { text: content(name), vars: { n: lotRef(i, 'optionUnits') } } })])]
      : []),
    node('View', { key: 'nearby', className: L.nearby }, [label, nearbyValue]),
  ];
}

/** RR-0538 "View report - but brand it!", RR-0539 Q-B A: the 24 px report mark (hidden from the screen reader), then "View report". */
const viewReport = (): PropsNode =>
  node('View', { key: 'view-report', className: L.viewReport }, [
    node('View', { key: 'mark', className: L.mark, importantForAccessibility: 'no-hide-descendants', accessibilityElementsHidden: true }, [
      node('Svg', { key: 'mark-svg', viewBox: Z.markViewBox, width: Z.mark, height: Z.mark }, TRACKED_REPORT_MARK.map((p) => node('SvgPolygon', { ...p }))),
    ]),
    node('Text', { key: 'view-report-text', className: L.viewReportText }, [content('tracked.view_report')]),
  ]);

/** A row: one button that opens the lot's report (fe.36: a route), or in Manage a plain row with Remove. */
function row(lot: TrackedLot, i: number, manage: boolean): PropsNode {
  if (manage) {
    return node('View', { key: `row-${lot.parcelId}`, testID: testID(`row-${i}`), className: L.rowStatic }, [
      node('View', { key: 'text', className: L.rowText }, rowLines(lot, i)),
      node('Button', {
        key: 'remove',
        testID: testID(`remove-${i}`),
        variant: 'ghost',
        className: L.remove,
        accessibilityRole: 'button',
        accessibilityLabel: { text: content('tracked.remove_label'), vars: { address: addressOf(lot, i) } },
        onPress: { action: 'remove_lot', parcelId: lotRef(i, 'parcelId') },
      }, [
        node('Icon', { key: 'remove-icon', icon: 'Trash2', size: Z.icon, color: H.remove }),
        node('Text', { key: 'remove-text', className: L.removeText, importantForAccessibility: 'no', accessibilityElementsHidden: true }, [content('tracked.remove')]),
      ]),
    ]);
  }
  return node('Button', {
    key: `row-${lot.parcelId}`,
    testID: testID(`row-${i}`),
    variant: 'ghost',
    className: L.row,
    accessibilityRole: 'button',
    onPress: { action: 'push', route: trackedLotRoute(lot.parcelId) },
  }, [
    node('View', { key: 'text', className: L.rowText }, [...rowLines(lot, i), viewReport()]),
    node('Icon', { key: 'chevron', icon: 'ChevronRight', size: Z.icon, color: H.icon }),
  ]);
}

const topBar = (s: TrackedSituation): PropsNode =>
  node('View', { key: 'top', className: L.top }, [
    node('Text', { key: 'title', className: L.title, role: 'header' }, [content('tracked.title')]),
    ...(s.kind === 'list'
      ? [node('Button', {
        key: 'manage',
        testID: testID('manage'),
        variant: 'ghost',
        className: L.manage,
        accessibilityRole: 'button',
        accessibilityLabel: content(s.manage ? 'tracked.done' : 'tracked.manage'),
        onPress: { action: 'toggle_manage' },
      }, [node('Text', { key: 'manage-text', className: L.manageText }, [content(s.manage ? 'tracked.done' : 'tracked.manage')])])]
      : []),
  ]);

/** The count line: "3 tracked lots · Toronto, ON", "1 tracked lot · Toronto, ON" for one (RR-0536); the place from the server, else the content default. */
const countLine = (list: TrackedList): PropsNode => {
  const place = list.jurisdiction === null ? content('tracked.meta_empty') : contract('jurisdiction');
  return node('Text', { key: 'meta', testID: testID('meta'), className: L.meta }, [
    list.count === 1
      ? { text: content('tracked.meta_one'), vars: { jurisdiction: place } }
      : { text: content('tracked.meta'), vars: { n: contract('count'), jurisdiction: place } },
  ]);
};

const notice = (n: TrackedNotice): PropsNode =>
  node('View', { key: 'notice', testID: testID('notice'), className: L.notice, role: n.kind === 'removed' ? 'status' : 'alert' }, [
    node('Text', { key: 'notice-text', className: L.noticeText }, [{
      text: content(n.kind === 'removed' ? 'tracked.removed' : 'tracked.remove_failed'),
      vars: { address: n.address === null ? content('tracked.address_not_published') : { derived: 'notice_address' } },
    }]),
    node('Button', {
      key: 'dismiss',
      testID: testID('dismiss'),
      variant: 'ghost',
      className: L.manage,
      accessibilityRole: 'button',
      accessibilityLabel: content('tracked.dismiss'),
      onPress: { action: 'dismiss_notice' },
    }, [node('Text', { key: 'dismiss-text', className: L.manageText }, [content('tracked.dismiss')])]),
  ]);

const empty = (): PropsNode[] => [
  node('Text', { key: 'meta', testID: testID('meta'), className: L.meta }, [content('tracked.meta_empty')]),
  node('View', { key: 'drawing', testID: testID('drawing'), className: L.drawing, role: 'img', accessibilityLabel: content('tracked.empty_drawing') }, [
    node('Svg', { key: 'drawing-svg', viewBox: Z.drawingViewBox, width: '100%', height: Z.drawingHeight }, [
      ...TRACKED_EMPTY_DRAWING.map((p) => node('SvgPolygon', { ...p })),
      node('SvgLine', { ...TRACKED_EMPTY_ROAD_LINE }),
    ]),
  ]),
  node('View', { key: 'empty-head', className: L.emptyHead }, [
    node('Text', { key: 'empty-title', className: L.emptyTitle, role: 'header' }, [content('tracked.empty_title')]),
    node('Text', { key: 'empty-body', className: L.emptyBody }, [content('tracked.empty_body')]),
  ]),
  node('Button', {
    key: 'search',
    testID: testID('search'),
    variant: 'default',
    className: L.primary,
    accessibilityRole: 'button',
    accessibilityLabel: content('tracked.empty_action'),
    onPress: { action: 'push', route: PARCEL_TAB_ROUTE.lookup },
  }, [node('Text', { key: 'search-text', className: L.primaryText }, [content('tracked.empty_action')])]),
];

const SKELETON_ROWS = ['a', 'b', 'c'] as const;
const loading = (): PropsNode[] => [
  node('View', { key: 'loading', testID: testID('loading'), className: L.skeleton, role: 'progressbar', accessibilityLabel: content('tracked.loading') },
    SKELETON_ROWS.map((r) => node('View', { key: `skeleton-${r}`, className: L.skeletonRow }, [
      node('View', { key: 'bar-head', className: L.barHead }),
      node('View', { key: 'bar-line', className: L.barLine }),
      node('View', { key: 'bar-line-long', className: L.barLineLong }),
    ]))),
];

const failed = (): PropsNode[] => [
  node('Text', { key: 'error', testID: testID('error'), className: L.error, role: 'alert' }, [content('tracked.error')]),
  node('Button', {
    key: 'retry',
    testID: testID('retry'),
    variant: 'outline',
    className: L.retry,
    accessibilityRole: 'button',
    accessibilityLabel: content('tracked.retry'),
    onPress: { action: 'retry' },
  }, [node('Text', { key: 'retry-text', className: L.retryText }, [content('tracked.retry')])]),
];

/** The props tree of one render. Focus order follows the tree: Manage, then the rows in order (the tab bar is the shelf's). */
export function trackedProps(s: TrackedSituation): PropsNode {
  const body: PropsNode[] = (() => {
    switch (s.kind) {
      case 'loading':
        return loading();
      case 'error':
        return failed();
      case 'offline':
        return [node('Text', { key: 'offline', testID: testID('offline'), className: L.offline }, [content('tracked.offline')])];
      case 'empty':
        return empty();
      case 'list': {
        const list = s.list;
        if (list === null) throw new Error('TrackedBinding: the list state needs the list');
        return [
          countLine(list),
          ...(s.notice === null ? [] : [notice(s.notice)]),
          node('View', { key: 'rows', testID: testID('rows'), className: L.list, role: 'list', accessibilityLabel: content('tracked.title') },
            list.lots.map((lot, i) => row(lot, i, s.manage))),
        ];
      }
    }
  })();
  return node('SafeAreaView', { className: L.screen, edges: { top: 'additive' }, testID: testID('screen') }, [
    topBar(s),
    node('ScrollView', {
      key: 'scroll',
      className: L.scroll,
      contentContainerStyle: { paddingBottom: LOT_MAP_BOTTOM_PADDING, alignItems: 'center' },
    }, [node('View', { key: 'column', testID: testID('column'), className: L.column, style: { maxWidth: SEARCH_MAX_WIDTH } }, body)]),
  ]);
}

export type TrackedBindingData = { contract: Record<string, unknown>; derived: Record<string, unknown> };

/** The values the refs resolve against: the parsed list, and the address of the lot a notice names. */
export function trackedData(s: TrackedSituation): TrackedBindingData {
  return {
    contract: { [TRACKED_CONTRACT]: s.list ?? { lots: [], count: 0, jurisdiction: null } },
    derived: s.notice !== null && s.notice.address !== null ? { notice_address: s.notice.address } : {},
  };
}
