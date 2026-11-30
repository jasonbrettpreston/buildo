# Review context for task-480 (no plan id) written 2026-11-30 by backlog-brief.mjs (round 1)

## Task
task-480 McApp walk-fix card 1: the search page and semi page fixes from the 26 Nov phone walk (fourteen items, with the server change for the semi check lines)
status: LATER · milestone: m-2 · assignee: none · labels: McApp

## Description
Why: the operator's phone walk of 2026-11-26 (~/Buildo-scratch/lanes-20261126/PHONE-WALK-FINDINGS-20261126.md:4, :15) and his rulings RR-0516, RR-0527, RR-0528, RR-0532; put on the board by RR-0575 (2026-11-30: two larger cards; item 14 stays on this card; clock icon yes; content yes). Content source: draft Card A, ~/Buildo-scratch/lanes-20261128/walk-fix/WALK-FIX-CARDS-v2-20261128.txt:41-63, all fourteen Done-when items: 1 placeholder Search Toronto Addresses, lighter; 2 magnifying glass on the right; 3 logo larger, Lot Intelligence smaller, more space around the box; 4 reports-left line smaller and farther, still until {date}; 5 Recent searches title, each row a clock icon (new entry in the closed icon list, ruled yes RR-0575), the address, a thin line, newest first; 6 estimate line pinned above the navigation bar; 7 more space between the typed entry and the suggestions; 8 outside-Toronto message once a city is typed after a comma, and on Enter; 9 semi page: bigger gap, the address beside Back, no Continue, a tap moves on, a failed tap still offers Try again; 10 an answered lot reopened on the same phone is not asked again; 11 the report heading shows the address typed or tapped; 12 no-report screen: centred message, no check lines, address beside Back, button at the bottom above the navigation bar; 13 loading screen: View report always reachable above the navigation bar, the lines scroll, the by-law date line much smaller and under the button; 14 after a semi answer on a lot not yet stored the check lines play before the report, a stored lot opens at once (server change: lookup types and lookup flow). Not here: the loading animation and branding (walk-fix card 2); the reports counter (task-343); account-wide semi memory (increment 7). Starts from: the accepted search mock v2, screens 1, 2 and 4 (artifact link in the content source; the planner confirms the file before planning, RR-0533). Plan: PLAN-v2 (planner draft of 2026-11-30, in the plan section; plan review owed before any lane).

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-102-1.json, docs/reports/panels/MF-102.json, .cursor/MCFRONTEND-QUEUE.md, src/app/api/parcels/lookup/types.ts, src/app/api/parcels/lookup/route.ts, src/lib/parcels/lookup-flow.ts, src/tests/parcel-lookup-gate.infra.test.ts, scripts/surfaces/parcel_product/F02/contracts/contract_parcels_lookup.descriptor.json, scripts/surfaces/_schema/census/contracts.json, scripts/surfaces/_schema/census/mobile-product.json, scripts/surfaces/_schema/static-page.json, scripts/surfaces/_schema/static-page.schema.json, scripts/surfaces/screen-checks.mjs, scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_search.content.json, scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_search.descriptor.json, scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_semi_question.content.json, scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_semi_question.descriptor.json, scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json, scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.descriptor.json, mobile/src/generated/surfaces/mobile_parcel_search.json, mobile/src/generated/surfaces/mobile_parcel_semi_question.json, mobile/src/generated/surfaces/mobile_parcel_detail.json, mobile/app/(app)/parcel-tool/semi-question.tsx, mobile/app/(app)/parcel-tool/[parcelId].tsx, mobile/src/hooks/useParcelLookup.ts, mobile/src/lib/semiQuestion.ts, mobile/src/lib/lotForm.ts, mobile/src/lib/parcelSearchMatch.ts, mobile/src/store/semiAnswersStore.ts, mobile/src/store/authStore.ts, mobile/src/components/surfaces/SearchBinding.tsx, mobile/src/components/surfaces/SemiQuestionBinding.tsx, mobile/src/components/surfaces/PageTableBinding.tsx, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/components/surfaces/ReportPageHost.tsx, mobile/src/components/surfaces/SurfaceRenderer.tsx, mobile/src/constants/parcelSearch.ts, mobile/src/constants/lotMap.ts, mobile/src/constants/reportPage.ts, mobile/__tests__/semiAnswersStore.test.ts, mobile/__tests__/semiQuestionPage.behaviour.test.tsx, mobile/__tests__/semiQuestionScreens.golden.test.ts, mobile/__tests__/pageTable.logic.test.ts, mobile/__tests__/lotForm.test.ts, mobile/__tests__/useParcelLookup.test.ts, mobile/__tests__/reportChecked.behaviour.test.tsx, mobile/__tests__/reportScreens.golden.test.ts, mobile/__tests__/reportScreen.mount.behaviour.test.tsx, mobile/__tests__/parcelSearchMatch.test.ts, mobile/__tests__/parcelSearchScreen.behaviour.test.tsx, mobile/__tests__/parcelScreens.golden.test.ts, mobile/__tests__/surfaceRenderer.smoke.test.tsx, mobile/__tests__/storeReset.coverage.test.ts, mobile/__tests__/fixtures/parcelSearch.situations.json, mobile/__tests__/fixtures/semiQuestion.situations.json, mobile/__tests__/fixtures/surfaces/mobile_parcel_search.goldens.json, mobile/__tests__/fixtures/surfaces/mobile_parcel_semi_question.goldens.json, src/tests/semi-question-design.logic.test.ts, src/tests/surfaces/static-page.logic.test.ts, src/tests/surfaces/page-arm.logic.test.ts, src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json, src/tests/fixtures/report-page/props/checking.mobile.json, src/tests/fixtures/report-page/props/holding.mobile.json, src/tests/fixtures/report-page/props/ready.mobile.json, src/tests/fixtures/report-page/props/error_lines.mobile.json, src/tests/fixtures/report-page/props/miss.mobile.json, src/tests/fixtures/report-page/props/miss_lines.mobile.json, docs/specs/03-mobile/100_mobile_parcel_cost_tool.md, docs/specs/03-mobile/99_mobile_state_architecture.md, docs/specs/00-architecture/117_maxbld_brand.md, backlog/tasks/task-480 - McApp-walk-fix-card-1-the-search-page-and-semi-page-fixes-from-the-26-Nov-phone-walk-fourteen-items-with-the-server-change-for-the-semi-check-lines.md

## Acceptance criteria

## Implementation Plan
PLAN-v2, task-480 (McApp walk-fix card 1). Read-only; nothing written. One command was run: the read-only rule-list resolver.

#### 1. Tip and what the card does
Tip read: cd4a41c5e9aa28ce339aa1951a22a95f33630baa, branch wf2/board (contains the Expo SDK 58 fold). Worktree /Users/brettpreston_macmini/Buildo-wt-board. The task-480 file is now tracked.

**Rule lists.** `rule-lists.mjs resolve --type build --letter 1-2` on this line, executed: surface-136, eng-all, step-132, mobile-90, mobile-98, mobile-99, plan-protocol, inc-1-2, ms-1-2. Unmatched: none.

The card applies the 26 Nov phone walk to four phone screens. The search page is redrawn to the accepted mock v2 (screens 1 and 2). The semi question loses Continue and moves on at a tap. The no-report screen becomes the centred screen 4. The loading screen gets a pinned View report with scrolling lines. Four items change behaviour: the tap (9), a remembered semi answer (10), the bar title address (11), and check lines after a semi answer, which needs one server change (14). Two shared strings change on the web as well (RR-0577). Domain mode: Cross-Domain.

Short names: M = mobile; SB = M/src/components/surfaces/SearchBinding.tsx; PS = M/src/constants/parcelSearch.ts; RB = M/src/components/surfaces/ReportBinding.tsx; HOST = M/src/components/surfaces/ReportPageHost.tsx; UPL = M/src/hooks/useParcelLookup.ts; SEMI = M/app/(app)/parcel-tool/semi-question.tsx; PSM = M/src/lib/parcelSearchMatch.ts; PTB = M/src/components/surfaces/PageTableBinding.tsx; SP = scripts/surfaces/_schema/static-page.json; WSB = src/components/surfaces/web/SearchBinding.tsx; MOCK = ~/Buildo-scratch/mcfrontend/search-loading-v2/index.html; MD = ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md.

#### 2. Premises, item by item
The fold changed one line in each of four parcel-tool files, all a route cast: SEMI:82 `router.replace(route as never)`, index.tsx:93, parcel-tool/_layout.tsx:48, useParcelPageHooks.ts:22 and :30. No other line moved; every SEMI line below was re-read at this tip. The build keeps the cast at SEMI:82.

Stale line numbers in the content source (substance holds): PS wordmark :252, tagline :254, header :251, reports-left :280, legal :278, drop :262; SP semi bar :3068-3077, Continue :3160-3171; HOST lines-on-miss :78; RB ready branch :425-432; lookup-flow hold :130, lines :142, address :146.

1. Placeholder. Now "Enter a Toronto address" (mobile_parcel_search.content.json:14); colour #4d4841 (SB:53, SB:89). Change: "Search Toronto Addresses"; colour per Q1. Typed text stays ink (PS:275).
2. Icon. Now first in the bar (SB:80); spinner slot last, only while fetching (SB:96-100). Change: one 44 by 44 slot at the right always (MOCK:46): spinner while fetching, else Search at 20 px, muted.
3. Sizes. Now header pt-10 pb-6 (PS:251), wordmark text-2xl (PS:252), tagline 12 px (PS:254), column px-4 (PS:250). Change to MOCK:38-40: 96 above, 36 below, gap 6; wordmark 800 40/44, tracking -0.035em; tagline 600 9/12, tracking 0.18em; sides 20 (MOCK:31); bar left pad 20 (MOCK:43). With the drop-down open: 44 above, 24 below (MOCK:163), a second class keyed on showCount (PSM:413).
4. Reports-left. Now mt-4, 12/16 (PS:280). Change: 28 above, 11/15 (MOCK:48). Text unchanged, "until {reset}" kept (RR-0532 W5 A).
5. Recent searches. Now pills, no title (SB:122-133); newest first holds (recentSearchesStore.ts:58). Change: 40 above; title 600 11/15 uppercase, tracking 0.1em (MOCK:49-50); rows with Clock 18 px, 14/20 muted, gap 12, a hairline above every row but the first (MOCK:51-53). The 46 px row is reached with padding on a min-h-[44px] Button, since the layout rule allows only 44 or 48 (PS:242). testIDs and set_input stay. New key search.recent.title. Clock joins ICONS (SurfaceRenderer.tsx:31; RR-0575).
6. Estimate line. Now last child of the scroll column (SB:246), reading the long line. Change: a sibling after the ScrollView, pinned; 16 above, 12 below, 11/15 (MOCK:54). The shelf is in normal flow (_layout.tsx:54-66), so no offset is needed. Text becomes "This is an estimate, not 100% accurate." (RR-0577, MD:2980). See Q3 for the footer tie.
7. Suggestions gap. Now no padding (PS:262), rows 48 (PS:264). Change: 10 above, 6 below (MOCK:57); rows 52 by padding, sides 20, gap 12 (MOCK:58); message row 14/20/12 (MOCK:63).
8. Outside Toronto. Holds: needs Enter (PSM:393). Change: also shown when isOutsideToronto(input) while typing; rows hidden then. The sub line becomes "MaxBLD covers Toronto addresses only." (RR-0577).
9. Semi page. Holds: Continue row (SP:3160-3171), Back-only bar (SP:3068-3077; PTB:19), tap only selects (SEMI:91-93), Continue runs the answered lookup (SEMI:63-83), Try again (SEMI:89). Change: delete the Continue row and its three content keys; a tap sets the answer and runs the lookup; the latch (SEMI:65) ignores a second tap; a failure shows the built error with Try again. New bar part role title: PTB, SP, the schema (static-page.schema.json:768-778 allows only back) and the checker (screen-checks.mjs:435-450). Gap 24 px between question and first answer, 12 between answers (RR-0577; lotMap.ts:61 gives 12 today).
10. Remembered answer. Holds: needsSemiQuestion reads only the route param (lotForm.ts:29-31). Change: new store M/src/store/semiAnswersStore.ts, copied from recentSearchesStore.ts. Named reason: the answer must outlive the 60 s stale time and the route, is keyed by lot, and the recent list drops entries at 3 (RR-0532 W1 A). Reset at sign-out (authStore.ts:125 pattern; Spec 99:171).
11. Bar title. Holds: it is the stored address (UPL:234, lookup-flow.ts:146). Change: PSM appends an addr route param to lot routes (PSM:378-387); semiQuestionRoute and reportRouteAfterAnswer (lotForm.ts:26, :39) carry it; useReportScreen prefers it. Precedent: the map route carries q (parcelSearchCore.ts:31). Bar title only (RR-0576, MD:2975); the body line (RB:256-257) is untouched. parcelSearchCore.ts is not touched.
12. No report. Holds: a miss with lines draws checkedProps (HOST:78, RB:438-442); the centred branch puts the button under the text (RB:383-391). Change: a miss always draws lifecycleProps, redrawn to MOCK:108-112 and :250: a 56 px round white tile with the document glyph at 26 px, drawn with existing Svg kinds as the tick is (RB:407-412); heading 700 20/26; second line 14/20 "This lot is not counted against your reports." (new key miss.note; accepted screen 4, MD:2681); Back to search 48 px, radius 14, 16 from the bottom.
13. Loading. Holds: a plain View (RB:444, reportPage.ts:54); dates above the end (RB:447-448), 13/18 (reportPage.ts:60). Change: label and lines in a ScrollView; on ready a pinned block holding the ready line, View report and the dates line at 10/14 (MOCK:94-95: pad 10/20/12, hairline, gap 6). The dates line shows only with View report (RR-0576).
14. Lines after a semi answer. Holds: types.ts:57-58 refuses fast with semi; the phone sends no fast read with an answer (UPL:178). Correction to the content source: lookup-flow.ts needs no logic change (:130, :134 and :142 already do the right thing once semi=answered arrives with fast). The server change is the refusal at types.ts:57 plus comments. Phone: the tap's lookup becomes the fast answered read; the hook seeds ['parcel-checking', id] and, with a page, ['parcel-lookup', id] (as UPL:159). A stored lot opens at once (UPL:177). The meter is unchanged (route.ts:125-131).

#### 3. Commits in order
Each carries its dated spec note and the task file update (137_mcqueue.md:84).
1. Server, item 14. Red first: parcel-lookup-gate.infra.test.ts:610-611 flipped, plus: unsure lot, fast and answered, returns lines, page null, no compute, meter not_produced; a stored one returns the page, counted once; fast alone stays held. Rests on RR-0532 W6 B, RR-0575.
2. Items 9 and 14, phone. Red first: semiQuestionPage.behaviour, useParcelLookup.test.ts:111-119 and :232, reportChecked.behaviour, pageTable.logic, page-arm.logic.test.ts:45-52 (its planted cases use the Continue row), semi-question-design.logic.test.ts:85-88, semi goldens. Rests on WALK:4, MD:2677, RR-0577.
3. Item 10. Red first: new semiAnswersStore.test.ts, lotForm.test.ts, reportScreen.mount.behaviour, storeReset.coverage. Rests on RR-0532 W1 A.
4. Item 11. Red first: parcelSearchMatch.test.ts, lotForm.test.ts:49, reportScreen.mount.behaviour:227, search goldens. Rests on RR-0532 W2 A, RR-0576.
5. Item 8 and the two ruled strings. Red first: parcelSearchMatch.test.ts:467, parcelSearchScreen.behaviour.test.tsx:94, parcelScreens.golden.test.ts:262 and :268, static-page.logic.test.ts:153-154. Rests on MD:2677, RR-0577.
6. Items 1 to 7 and Clock. Red first: parcelScreens.golden.test.ts:293, :272, :194; surfaceRenderer.smoke. Rests on MD:2681.
7. Items 12 and 13. Red first: reportChecked.behaviour.test.tsx:187 and :121, reportScreens.golden, the report-page props goldens. Rests on MD:2681, RR-0576.

#### 4. Files
The first three paths are the card's commit 0 paths (queue row MF-102, its pre-registration and panel record; id claimed 2026-11-30 in ~/Buildo-scratch/ids/MF-102).
Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-102-1.json, docs/reports/panels/MF-102.json, .cursor/MCFRONTEND-QUEUE.md, src/app/api/parcels/lookup/types.ts, src/app/api/parcels/lookup/route.ts, src/lib/parcels/lookup-flow.ts, src/tests/parcel-lookup-gate.infra.test.ts, scripts/surfaces/parcel_product/F02/contracts/contract_parcels_lookup.descriptor.json, scripts/surfaces/_schema/census/contracts.json, scripts/surfaces/_schema/census/mobile-product.json, scripts/surfaces/_schema/static-page.json, scripts/surfaces/_schema/static-page.schema.json, scripts/surfaces/screen-checks.mjs, scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_search.content.json, scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_search.descriptor.json, scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_semi_question.content.json, scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_semi_question.descriptor.json, scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json, scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.descriptor.json, mobile/src/generated/surfaces/mobile_parcel_search.json, mobile/src/generated/surfaces/mobile_parcel_semi_question.json, mobile/src/generated/surfaces/mobile_parcel_detail.json, mobile/app/(app)/parcel-tool/semi-question.tsx, mobile/app/(app)/parcel-tool/[parcelId].tsx, mobile/src/hooks/useParcelLookup.ts, mobile/src/lib/semiQuestion.ts, mobile/src/lib/lotForm.ts, mobile/src/lib/parcelSearchMatch.ts, mobile/src/store/semiAnswersStore.ts, mobile/src/store/authStore.ts, mobile/src/components/surfaces/SearchBinding.tsx, mobile/src/components/surfaces/SemiQuestionBinding.tsx, mobile/src/components/surfaces/PageTableBinding.tsx, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/components/surfaces/ReportPageHost.tsx, mobile/src/components/surfaces/SurfaceRenderer.tsx, mobile/src/constants/parcelSearch.ts, mobile/src/constants/lotMap.ts, mobile/src/constants/reportPage.ts, mobile/__tests__/semiAnswersStore.test.ts, mobile/__tests__/semiQuestionPage.behaviour.test.tsx, mobile/__tests__/semiQuestionScreens.golden.test.ts, mobile/__tests__/pageTable.logic.test.ts, mobile/__tests__/lotForm.test.ts, mobile/__tests__/useParcelLookup.test.ts, mobile/__tests__/reportChecked.behaviour.test.tsx, mobile/__tests__/reportScreens.golden.test.ts, mobile/__tests__/reportScreen.mount.behaviour.test.tsx, mobile/__tests__/parcelSearchMatch.test.ts, mobile/__tests__/parcelSearchScreen.behaviour.test.tsx, mobile/__tests__/parcelScreens.golden.test.ts, mobile/__tests__/surfaceRenderer.smoke.test.tsx, mobile/__tests__/storeReset.coverage.test.ts, mobile/__tests__/fixtures/parcelSearch.situations.json, mobile/__tests__/fixtures/semiQuestion.situations.json, mobile/__tests__/fixtures/surfaces/mobile_parcel_search.goldens.json, mobile/__tests__/fixtures/surfaces/mobile_parcel_semi_question.goldens.json, src/tests/semi-question-design.logic.test.ts, src/tests/surfaces/static-page.logic.test.ts, src/tests/surfaces/page-arm.logic.test.ts, src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json, src/tests/fixtures/report-page/props/checking.mobile.json, src/tests/fixtures/report-page/props/holding.mobile.json, src/tests/fixtures/report-page/props/ready.mobile.json, src/tests/fixtures/report-page/props/error_lines.mobile.json, src/tests/fixtures/report-page/props/miss.mobile.json, src/tests/fixtures/report-page/props/miss_lines.mobile.json, docs/specs/03-mobile/100_mobile_parcel_cost_tool.md, docs/specs/03-mobile/99_mobile_state_architecture.md, docs/specs/00-architecture/117_maxbld_brand.md, backlog/tasks/task-480 - McApp-walk-fix-card-1-the-search-page-and-semi-page-fixes-from-the-26-Nov-phone-walk-fourteen-items-with-the-server-change-for-the-semi-check-lines.md

miss_lines.mobile.json is redrawn, not deleted: it stays as the state "a miss that arrives after lines were shown" and now holds the centred screen, so no file count moves.

The three v1 conditionals, resolved by reading:
- scripts/surfaces/surface-validate.mjs: OFF. It holds none of the page-row names. The checker is scripts/surfaces/screen-checks.mjs (pageProblems, :426-450), which is ON, with static-page.schema.json (:768-778).
- src/tests/surfaces/static-page.logic.test.ts: ON, for :153-154 (see Q3). Its T9 screen checks (:114-137) need no edit.
- src/tests/surfaces/page-arm.logic.test.ts: ON. Lines :45, :48 and :52 plant defects on the Continue row this card deletes.

Where the two old strings are pinned, and whether each is on the line:
- mobile_parcel_search.content.json:18 and its search.legal line; the generated slice (:67): ON.
- mobile/__tests__/parcelScreens.golden.test.ts:262, :268: ON.
- src/tests/surfaces/static-page.logic.test.ts:154: ON.
- mobile_parcel_search.descriptor.json:5 and :558 (prose) and their copies at census/mobile-product.json:7629, :8182: ON.
- docs/specs/03-mobile/100_mobile_parcel_cost_tool.md:169, :171: ON (history kept, dated note added).
- The search web and phone goldens hold key refs, not text. Web goldens: OFF. Phone goldens: ON for layout.
- search-web-binding.ui.test.tsx:71 and site-footer.ui.test.tsx:53 read the key live: OFF. site-footer.logic.test.ts:77-84 counts the ref once per phone golden and stays true with the pinned line: OFF.
- web-landing.logic.test.ts:57, web-landing.ui.test.tsx:33, static-page.logic.test.ts:39, the nine web content files and report-presentation.json:337 pin the long line for footer.legal and the report, not for search.legal: OFF under Q3 option A.

Other readers, all OFF: WSB (:32, :150, :165, :257-258) and src/lib/surfaces/maxbld-web.ts:6; surface-conformance.logic.test.ts:1096; fix-tune.logic.test.ts:85; search-parity.golden.test.ts:52 (ref names only); daylightSearchPages, lotMapScreens and wallScreens golden tests and spec99.mandates.lint (must stay green unedited; wall goldens byte-identical since PTB is shared); the three capture scripts and emit-mobile-surfaces.mjs (run, not edited); .claude/review-templates/packs/mobile-100-p2.md and fe-126-p7.md (mirror spec text; no script or test names that folder).

#### 5. Web impact
- search.legal: the web search page draws it in its footer (WSB:165). It will read "This is an estimate, not 100% accurate." there too.
- search.outside_toronto: the web drop-down line (WSB:257-258) will read "MaxBLD covers Toronto addresses only."
- search.input.placeholder (WSB:150): will read "Search Toronto Addresses". Colour does not travel.
- search.recent.title, miss.note: new, phone only. The key-use test accepts a key used by either target (parcelScreens.golden.test.ts:118).
- select.none, select.go, select.label: deleted; that surface is phone only (SP:3062-3064).
- parcelSearchCore.ts untouched; web routes do not move. The web builds its own situation, so the typing-time outside line is phone only.
- Lookup contract: fast=1 with semi=answered becomes legal. No web code sends either flag.

#### 6. Database step
None. The server change is request validation only.

#### 7. Open questions for the operator
Q1. Placeholder grey (still open). MOCK:45 #a39a8b on white is about 2.8 to 1 by hand arithmetic, under the 4.5 guide (Spec 117:150-154). The mock's own table says so (MOCK:267). Recommend the mock's grey as a dated exception in Spec 117, since the field keeps its spoken label (SB:93). Other way: report-field #8a8172, about 3.9 to 1, an existing token.

Q2. District line under each suggestion (MOCK:166). The data cannot supply "North York" today. A suggestion is only {parcelId, address} (src/app/api/admin/parcels/lookup/types.ts:128); both suggest queries select only those (src/lib/admin/parcel-lookup.ts:385-391, :454-455). address_points has no municipality column (migrations/162_address_points_expanded_fields_and_parcel_bridge.sql:17-28); the loaders name none. The nearest stored thing is a neighbourhood: parcels.neighbourhood_id (src/lib/db/generated/schema.ts:1004) joined to neighbourhoods.name (:1134-1137), null for some lots.
- Cost on this card, as a neighbourhood name: one more commit; the two queries, the candidate shape on server and phone, the contract descriptor, the gate test, both search bindings and both sets of search goldens; the ruling "no area line" (PS:263, P35-D15 b) reversed. The server change stops being validation only.
- Cost as a true former municipality: new data (a boundary layer, a load, a migration). Not possible on this card.
- Cost of a later card: none here; rows are drawn at 52 px with the address alone.
Recommend a later card, after he chooses neighbourhood or former municipality.

Q3. One legal line or two. A test requires every web page footer line to equal search.legal (static-page.logic.test.ts:154), and nine web content files plus the report carry the long line. RR-0577 was shown the search page only. A (recommended, and what the Files line assumes): change search.legal only and retire the equality at :154 with a dated note; the web search footer then reads shorter than every other web footer. B: shorten every footer too (nine content files, static-page.logic.test.ts:39, web-landing tests :57 and :33, web_landing.sample.json). His 2026-11-11 words "add not legal advice as well" are quoted at parcelScreens.golden.test.ts:260-261, so A drops that phrase from the search pages only.

Carried, no question: item 8 needs a comma or a non-M postal code (PSM:106-111); "108 yonge ottawa" will not trigger. The card says "after a comma" and PSM:63-68 gives the reason.

#### 8. UNVERIFIED
- Whether the loading content overflows on his phone. Ten lines (src/lib/parcels/what-we-checked.ts:105-129) nearly fill an 844 px screen by arithmetic; not measured. The pinned button fixes it either way.
- No test was run. Readers of the report-page props folder (report-mobile.logic, parcels-lookup-page.logic, mctest sweep, rule-lists-table.logic) were not opened; they should not move since no file is added or removed there.
- Whether a closed flag list must have every flag used; item 9 leaves busy (SemiQuestionBinding.tsx:32) with no row.
- What neighbourhoods.name holds and how many lots have none (no database access).
- Whether the two review-template packs are regenerated by hand.
- Specs 90, 99, 100, 128 and 136 were searched, not read whole.
- Daylight gap seen, not on this card: the shelf is dark (PS:217-226; _layout.tsx:54). Task-479 part 3 looks like its home.
- Whether the phone font carries weight 800.
- That a disabled query returns seeded data on the report screen (item 14).
- What the server match address reads for "83 ulster st".

#### Critical Files for Implementation
- /Users/brettpreston_macmini/Buildo-wt-board/mobile/src/components/surfaces/SearchBinding.tsx
- /Users/brettpreston_macmini/Buildo-wt-board/mobile/src/components/surfaces/ReportBinding.tsx
- /Users/brettpreston_macmini/Buildo-wt-board/mobile/app/(app)/parcel-tool/semi-question.tsx
- /Users/brettpreston_macmini/Buildo-wt-board/mobile/src/hooks/useParcelLookup.ts
- /Users/brettpreston_macmini/Buildo-wt-board/src/app/api/parcels/lookup/types.ts

## Implementation Notes
2026-11-30: the accepted mock (Search and Loading Mock v2, screens 1, 2 and 4) is now on disk at ~/Buildo-scratch/mcfrontend/search-loading-v2/index.html (sha256 addde2623a93, saved from its artifact link); the planner starts from it (RR-0533).

2026-11-30 rulings on PLAN-v1 section 7 (~/Buildo-scratch/lanes-20261130/mcapp-480/PLAN-v1.md). RR-0576: Q4 (the by-law date line appears only with View report) and Q5 (the heading fix covers the bar title; the address line in the report body goes to its own card) ruled fine. RR-0577: Q2 the mock's wording is approved: the estimate line reads This is an estimate, not 100% accurate. and the outside-Toronto line reads MaxBLD covers Toronto addresses only. (both replace ruled strings; the plan revises its section 7 Q2 and the pinned tests); the district line under each suggestion: he likes it, whether it is built on this card is asked once. Q3: 24 px between the semi question and the first answer, accepted. Q1 (placeholder grey) not answered.

## References
- (none)

## Documents
- (none)

## Decisions in force (titles; the ones this task names carry the operator's words)
- RR-0005 2026-11-18 · Operator direction: page-level lot information in increme
- RR-0087 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0315 Plan: go on sections A and B; tasks added to Increment 1B
- RR-0316 Plan: close check folded as built
- RR-0317 Plan: review enforcement only
- RR-0318 Plan: section E accepted
- RR-0319 C2 failed compute: error screen with Try again, not counted
- RR-0320 C3 legal line at the bottom of the phone search page
- RR-0321 D13 semi page buttons 48 px is the operator ruling
- RR-0322 C5 engine numbers to every paying user at once
- RR-0323 D1 freshness compare left until stored records exist
- RR-0324 Semi page cache write accepted as built
- RR-0088 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0325 Phone keeps its 3 retries (reading)
- RR-0326 Web search legal line at the bottom (reading)
- RR-0327 Page structure to table-driven pages: the five items go ahead
- RR-0328 The app is not in use, in development
- RR-0329 Task 370 dropped from Increment 1B (reading of the answer)
- RR-0330 Six-row table as put, including task-348 answered (reading)
- RR-0331 Report meter stays in the lookup route
- RR-0332 A McFix task may file under the McFrontend row that built what it fixes
- RR-0333 A task is not complete until it works
- RR-0334 Five reviewer-input items agreed, existing mechanisms first
- RR-0092 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0335 Rule 3 two-commit close for lane build and fix tasks
- RR-0336 Items 0 to 8 approved for task-399 and task-375
- RR-0337 Two binding checks added to the existing tasks, full panel on them
- RR-0338 Low-priority findings go to a review pile; Reality-Check and Integration on the additions
- RR-0339 Hardening rounds are warranted and bounded
- RR-0340 Four uncovered parts of the six steps go into the plans, with a second pass
- RR-0341 Loading screen gives up after 60 seconds
- RR-0342 Regression and Reality-Check seats in the lane protocol, by their written triggers
- RR-0343 Compliance documents on a task are labelled as compliance
- RR-0344 Reviews re-run; BUILT needs an output review; seats on plans
- RR-0099 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0345 Pre-launch steps by hand for task-375 then scripted
- RR-0346 The lane fixes and closes a grounder verifies the orchestrator routes
- RR-0347 Reality-Check runs when it cannot be told that no figure changes
- RR-0348 The tool-having seats run on the plan only
- RR-0349 Starting shape compliance on plan and output
- RR-0350 Build authorized tonight open questions grounded and taken as approved
- RR-0351 The cross-read adversary pass is not needed
- RR-0352 Design gaps 1 and 2 resolved now, the plan reviewed first
- RR-0353 The 29 scorecards are resolved the right way
- RR-0354 The spec wording on the cross-read adversary is changed
- RR-0136 Operator: start Increment 1·A
- RR-0355 Scorecard plan agreed, push as soon as possible, gaps in parallel
- RR-0356 A plan for the output review of the built tasks, with a grounded recommendation
- RR-0357 GO for the scorecards, given in the chat before the rehearsal
- RR-0358 The scorecard rehearsal is waived if it gives no benefit
- RR-0359 Nothing is folded before the grounder has ruled
- RR-0360 CLAUDE.md loses the cross check; the wording 'stays available on request' is approved
- RR-0361 Built tasks: ground the old findings and include them in a new pass; plan not approved
- RR-0362 GO on the queue row for migration 334 so the push can be retried
- RR-0363 The protocol shape: rules for the reviewer; plan review, grounding, fold, build, output review, grounding, fold; no review of paperwork
- RR-0364 Medium and low findings recorded not fixed; paperwork tasks get a grounder check, no review
- RR-0137 Operator: completeness, holistic and per-increment optimisation
- RR-0365 Cut the task-423 plan to the five adjustments; panel review, ground, present with tasks ready
- RR-0366 The tasks of the task-423 plan are pre-approved; output reviews limited to something reasonable
- RR-0367 Paperwork yes; plan findings ruled once yes; fix-only re-review held; important medium findings are fixed
- RR-0368 Go on step 1 of the rules sections: the check plus Spec 137, Spec 08 and the engineering standards
- RR-0369 Output round 1 fixes mediums with highs and criticals; round 2 is highs and criticals only
- RR-0370 Task-419 closing round approved on condition; station option C plus the one line; spec rules sections as later board tasks
- RR-0371 Round caps: two rounds on the plan, then to the operator; three rounds on the output
- RR-0372 Task-423 fix round; per-document form stays the default; joining decided by a three-run measure in task-427
- RR-0373 RR-0372 is withdrawn: the operator did not approve it
- RR-0374 Task-423 fix round approved (step 1); rules sections approved when they arrive (step 2)
- RR-0139 Operator: push 6, re-sort, answer page
- RR-0375 Task-423 closes if it is verified
- RR-0376 Step 2 re-scoped: Spec 137 and Spec 08 left as they are; engineering standards rule list and handbook; a look at what front-end tasks attach beside Spec 136
- RR-0377 RR-0376 is planning only: nothing starts on the step 2 re-scope
- RR-0378 Review-inputs plan approved and running: handbook plus relevant engineering sections; fresh context; rules-checked line; tasks 427 and 425 removed
- RR-0379 Step 1 runs in parallel; handbook rules are added over time
- RR-0380 Plan 431 questions: surface specs dropped once the handbook holds the critical items; engineering sent by parts now; sections 8, 10, 12 to both sides; by-law tasks gain no engineering rules
- RR-0381 Task-433: the lane reviews with a copy of the launch-commit compliance template (grounded fix approved)
- RR-0382 Engineering standards get a dated note: UI library lines superseded by Spec 126 for the front end
- RR-0383 Plan 431 question 3: tasks that edit the surface specs keep those specs attached
- RR-0384 Task-430 scope approved: stop the handbook clipping, lines reflect their dated notes, add the 13 lines (item 9 a pointer)
- RR-0140 Operator: faster pushes and GOs asked
- RR-0385 McFix Final plan: Opus plans and builds, engineering seat, two rounds, validation without the operator, unbuilt gates withdrawn, tests are the focus
- RR-0386 Task-367: gates parked, handbook tests start fresh; landing gates A and B is a later decision with its own card
- RR-0387 McFixReborn: each built task gets its own output review and confirmed findings are fixed by ordinary fix tasks; no new infrastructure; old findings dropped
- RR-0388 McFixReborn waits until the new tests are in place
- RR-0389 The model conflict is resolved by updating the key specs and docs themselves
- RR-0390 task-430 output review size: option A, one larger review message, tried once
- RR-0391 a card to widen the security lens; McFixReborn next once these close
- RR-0392 one push for all four; no other infrastructure beyond this
- RR-0393 McFixReborn next, continued after tasks 424 and 386
- RR-0394 security lens option A: API routes and library code
- RR-0141 Operator: Q-LT-1
- RR-0395 one small task adds the missing handbook lines before task-439 lands
- RR-0396 the handbook task adds the R-22 line only; no seam sentence on fe.49
- RR-0397 chain more pushes together: fewer, larger pushes
- RR-0398 the one-list task writes one Files entry with a star (option A)
- RR-0399 rule fe.36 is marked partly in the rule look
- RR-0400 R-22 only was not a limit; what is best governs
- RR-0401 investigate the typed 10 percent circulation text on the houseplex option
- RR-0402 circulation text: option A, drop the percent; card opened
- RR-0403 circulation text fix merged into task-442; no separate process for task-447
- RR-0404 planner redirect approved: task-447 planner returns a section for task-442
- RR-0143 Operator answer IMG-1: six lot-size bands
- RR-0405 houseplex size basis wording: the basement, not shared stairs and halls
- RR-0406 McFixReborn label on the tasks that process covers
- RR-0407 next push as soon as possible; does not wait for task-442
- RR-0408 McFixReborn in merged groups by shared files; map validated before anything proceeds
- RR-0409 McFixReborn map: the three hand-written schema files are reviewed; a plan is needed for the oversized files
- RR-0410 McFixReborn map: the script with no rule-list row is not reviewed
- RR-0411 McFixReborn label stays on task 349; merged groups move forward
- RR-0412 task 386 merged into McFixReborn; tasks 442 and 367 run once the push lands
- RR-0413 task-367: the three handbook rows flip to RULED with their tests; the operator confirms the three rows
- RR-0414 task 442 re-makes only its three changed lists; five McFixReborn map decisions
- RR-0012 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0144 Operator answer PRG-1: purge rule
- RR-0415 McFixReborn group reviews outside a lane: liked, to be grounded; tasks 442 and 367 to be running
- RR-0416 Operator pre-approves removing lane work folders to free disk space
- RR-0417 FE-51 tab switch may read RULED with its two named owned exceptions
- RR-0418 Rule lists per task are cut down by turning lists off in the table
- RR-0419 The rule-list table edit is approved as one task
- RR-0421 Rule-list decisions 1 to 4: all four recommendations approved
- RR-0420 Review-cost problems join the rule-list plan: plan, ground, then recommend
- RR-0422 Review-cost task: Minimum package, decision 1 stays at a
- RR-0423 Review-cost task: two small fixes added, plan approved, move forward
- RR-0424 Task 448 also corrects the close check's refusal-message sentence
- RR-0145 Operator answer TRK-1: tracked lots refresh
- RR-0425 Push order: 442 and 367 first, task 448 later
- RR-0426 Task 448: stale launch-script comment fixed; by-law pre-registrations unchanged
- RR-0427 DONE record moves for the pushed tasks, as one batch
- RR-0428 The seven pushed tasks stay BUILT; no review for the DONE word
- RR-0429 Dated notes are kept short
- RR-0430 The six unlabelled running tasks join McFixReborn
- RR-0431 McFixReborn: each set of files reviewed once, output only
- RR-0432 McFixReborn: fold the six first; progress in the orchestrator's table
- RR-0433 The six fold as they are; the group review is their one output review
- RR-0434 McFixReborn proceeds as per the status table
- RR-0146 Operator answer PG-1: pushes and GOs
- RR-0435 The orchestrator may do the merge edits and the test fix for the six
- RR-0436 Option 1 confirmed for the remaining folds
- RR-0437 Task 388 left out of the folds; nine paperwork notes approved
- RR-0438 Task 349 D3: the public web report page is wired at launch
- RR-0439 McFixReborn review calls: 120,000 characters; each list reads only its own files
- RR-0440 plan to drop the planning and process lists from reviews
- RR-0441 McFixReborn reading seats: reality check and integration run, code review dropped
- RR-0442 the search opens a lot on an exact match
- RR-0443 report limit: top-up or higher-subscription screen; questions grounded before they reach the operator; partial address = pick from close addresses
- RR-0444 fold the McFixReborn findings
- RR-0147 Operator answer NAME-1
- RR-0445 limit and reactivate screens: mobile first, also on the web, follow the earlier process
- RR-0446 several-lots map stays as built; no-plan page joins the limit-screen task
- RR-0447 clean the board (label dead), review all tasks, then add the search-fix tasks
- RR-0448 the search-fix cards are created as 8 merged tasks
- RR-0450 queue rules and orchestrator note off for code reviews; step handbook for compute only; three questions replace the five principles
- RR-0452 tooling plan approved; the three questions are not added
- RR-0453 Real addresses stay in the task 449 test rows
- RR-0454 No switch on exact match; task 14 after launch; limit and no-plan screens wait for the buying work
- RR-0455 Task 452: web waits for switch-on; card split; spring is one card in Increment 1·C
- RR-0456 Semi question page gets a time limit; a zero-second rate limit retries once
- RR-0149 Increment 1·A tooling location
- RR-0457 Output review shape agreed: code review, mechanical checks, one validating grounder; plan to follow
- RR-0458 Output review shape applies to all cards; plan shown against the agreed actions as one small task
- RR-0459 Smaller output review: no error-paths review at output; task created with label ProcessImprovement
- RR-0460 Phone tests local first; inline report it link accepted; proof for new phone tests
- RR-0461 Card 461 clean seat report: run a fresh integration seat
- RR-0462 Phone checks quick plan approved; a dead card carries only the label dead
- RR-0463 Task 458 haptic feedback moves to Increment 1C
- RR-0464 Task 460: no separate security review at output; the validating grounder reads the sensitive files
- RR-0465 task 455 (a confidence word per reading) moves to Increment 1·D beside task 76
- RR-0466 task 452 limit screen keeps the notice box, first line emphasised, new wording
- RR-0150 Infra freeze named list
- RR-0467 task 452 line three is wording A; station runs on the fix commit before the review
- RR-0468 task 452 failed-read notice on the limit screen: Something went wrong on our side. Please try again.
- RR-0469 task 452 the limit screen's own code file WallBinding.tsx is confirmed
- RR-0471 iPhone run: free Apple account, phone may reach the Mac on the home Wi-Fi, GO for a read-only test database check
- RR-0472 GO: bring the local test database up to the current migrations
- RR-0473 Yes: install CocoaPods and copy the Google settings file, local only
- RR-0474 External drive left alone; tasks 463, 456 and 454 worked overnight
- RR-0475 answers to the six morning questions
- RR-0476 phone test next; two process questions asked
- RR-0477 phone test now; batching rule adopted
- RR-0152 Increment 1·A re-use and drops
- RR-0478 sign-up allow-list entry confirmed (task-456)
- RR-0479 brief lines and the batching line, without the lane process
- RR-0480 phone test: onboarding flag for one test user on the local test database
- RR-0481 phone test: report switch on locally, onboarding flag for the at-limit test user
- RR-0482 phone walk findings: sort, rule, batch into larger cards; fold 454 and seed the test stack
- RR-0483 search box the Google way, Enter wired, a card for the report counter
- RR-0484 dev GO for the six task-454 settings rows
- RR-0485 phone walk rulings: semi inside the search card, range check 1.C, no onboarding question, no report without pricing, loading animation always, Enter opens the lot
- RR-0486 McFixV2: phone walk fixes go into five existing cards, relabelled; go given
- RR-0487 task-465 search box mock approved
- RR-0154 Work pulling
- RR-0488 dead label only for absorbed cards; pushed cards move on to done; phone walk a standing proof step; search proof split
- RR-0489 search proof reduced to four steps: phone walk, one database read, pointer to passing tests, known gaps list
- RR-0490 load failure: keep the built sentence; animation finishes before a failure shows; no-report screen with the address; give-up time pending a mock
- RR-0491 loading screen endings mock approved, loading line centred
- RR-0492 loading: a failure shows right away; lines stay on the ending screens for now; changes RR-0490 3 b
- RR-0493 loading: 60 seconds is the failure limit; the label Checks for this lot is shown; no-report shows at once (as read)
- RR-0494 loading: a lot with no report shows the no-report screen at once
- RR-0495 search box: the type-more prompt line is dropped; a too-short entry on Enter shows No lot found
- RR-0496 app first: the app tasks grouped as McApp (incl. saving a lot or report); McWeb pages; McLive and McNightlyTests proposed for later
- RR-0497 loading plan: 1 A, 2 A, 3 A; saving a lot is McApp; no cloud database move until the increments are complete
- RR-0156 Push 6 literal test
- RR-0498 McApp and McWeb: Account first version yes; nightly tests later; card for plans, success and cancel pages; 8 db test failures onto the loose-ends card; paid test user to its limit on the test database
- RR-0499 the MaxBLD app lives inside the one project (A); search page not converted to table rows; Expo upgrade yes
- RR-0500 saving a lot builds now with McApp
- RR-0501 Increment 1-C plan approved: McApp four cards first, then McWeb three with wiring; polish and later items to the last increment
- RR-0502 review skip list: add the generated phone picture copies (card 465 blocker)
- RR-0503 card 313 front door: no-plan user reaches search and sees the notice (1 A); start-up screen differences accepted (3 A)
- RR-0504 stay with A: the MaxBLD app stays inside the one project
- RR-0505 card 313: a deleted account reaches search with the no-plan notice until card 2 (A)
- RR-0506 McApp: the phone icon logo joins card 313; card 469 order: build, station, review, grounder, fold, close
- RR-0507 the phone icon is the approved House Mark with the MaxBLD brand name added at the top
- RR-0157 Push 6 R-MD
- RR-0508 phone icon: MaxBLD inside the square just above the house; BLD in the agreed colour
- RR-0509 phone icon: the mark alone, no name inside (replaces RR-0507 and RR-0508)
- RR-0510 card 313 title is stale; retitled to match RR-0499
- RR-0511 Review process trimmed: plan folds critical and high only; round 2 narrowed; generic plan review off; security on security items
- RR-0512 Fable is added as the planner; Opus stays the writer
- RR-0513 Review-trim plan approved, with suggestions A, B and C added
- RR-0514 Review-trim card 470: piece 2 deferred to task-414; mediums still fixed in the plan; contact files not personal data
- RR-0515 Start Increment 1C (McApp card 1) while the second phone walk findings are sorted
- RR-0516 Walk changes: no Continue on the semi question, no-report screen centred without checks, outside-Toronto message on Enter and when the city is typed — "1 y 2 y 3 on enter and when the city is typed." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2677)
- RR-0517 Mock v2: search page, suggestions and no-report accepted; loading keeps the approved animation, the wheel of checks and the late button
- RR-0014 McSTORAGE-RULINGS.md:5
- RR-0159 Push 6 recapture; 1·A panel scope
- RR-0518 Loading animation stops on the cover with the live button, builds all options as a fixed set, button timing kept
- RR-0519 Loading animation: counter never lands on a made-up number, real sizes on the cover; one animation for every lot
- RR-0520 McApp card 1: the start-up page and the front-door gate approved as new components
- RR-0521 The three sign-in navigation fixes move from McApp card 1 to McApp card 2
- RR-0522 Lane guard accepts Fable for the planner
- RR-0523 McApp card 2: no-plan page at the front door; delete by a second screen; no plan name; Q1 and Q3 to be mocked
- RR-0524 McApp card 2: sign-in boxes on the sign-in page itself, no Back step
- RR-0525 McApp card 2: four new button actions, the Account binding and the Delete account page approved
- RR-0526 Docs-only fixes keep round 2; McApp card 2 Account binding file approved
- RR-0527 Semi lots get their own loading animation; interior renovation zooms inside by a cut-away — "Interior design - zoom inside - yes agree with your recommendations" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2726)
- RR-0161 Work pulling
- RR-0528 Walk fixes split in two cards: search-page fixes, loading-animation work — "approved. Can we move anything else forward?" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2730)
- RR-0529 McWeb checkout card: text boxes on the existing settings card, map saved automatically, manual drill closes it, retitle
- RR-0530 File-list check: do it without its own process, or inside a bigger task
- RR-0531 Start card 3 plan and walk-fix drafts; card 7 waits for checkout
- RR-0532 Walk-fix cards: W1 A, W2 A, W4 B, W5 A, W6 B, W8 A, W9 yes; W3 the animation wheel with real numbers or none; W7 to be shown — "the only one that looks good is the one in the animation - you either use real numbers in that one or none at all" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2747)
- RR-0533 Card 3: the earlier Tracked Lots mock is the design; the cut-down sketch is rejected — "this new version is missing most of the key items" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2752)
- RR-0534 W7 A; the animation's end cover is the approved report's own top with the landing-page icon
- RR-0535 Card 3: own table; new parts approved; report button reads Tracked; Q3 Q4 open
- RR-0536 Card 3: the three added sentences approved
- RR-0537 Tracked Lots row shows the favourite; heart is a report function next increment; CoA number for the favourite wanted
- RR-0162 Answer ONE-1
- RR-0538 Tracked Lots: largest option until a favourite; the number source left to the orchestrator's recommendation (A or C); \"View report\", branded
- RR-0539 Recommendations accepted: fix card for the three history-read tests; \"Largest option: …\"; icon beside \"View report\"
- RR-0541 McWeb card 7: existing Stripe prices; Daylight; page after purchase A; new parts approved
- RR-0542 Tracked Lots: empty size slot Not yet evaluated; Address not published; option names approved; largest option stands
- RR-0543 Tracked Lots list source C (stored result only); task-265 planned now
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards
- RR-0545 the landing page is the MaxBLD Lot Intelligence artifact in Daylight
- RR-0546 McWeb card 9 with web account delete approved; card 8 form button approved; every web and app page is Daylight
- RR-0547 the form button on the web Account page approved; card 9 approved
- RR-0548 McWeb card 9 answers Q1 B Q2 B Q3 A
- RR-0163 Answer ONE-2
- RR-0549 McWeb card 9 five new parts approved
- RR-0550 generated 127 surface reports exempt from the output review
- RR-0551 cut McWeb card 8 lane now on card 7 unfolded branch
- RR-0552 task-475 also adds a review-table row for the step scorecard reports
- Card 8 wording on the plans pages approved: Go to Account; Cancel any time in Account > Manage plan.
- All of card 8's new Account-page wording approved
- RR-0555 store on first open: record-table choice A, task-265 creates the empty record table now
- RR-0164 Answer ONE-4
- RR-0165 Answer ONE-5
- RR-0166 Answer ONE-12
- RR-0167 Answer ONE-13
- RR-0168 Answer ONE-21
- RR-0169 Answer ONE-22
- RR-0028 open-questions.md:1088
- RR-0170 Answer ONE-35
- RR-0172 Search lot map street name
- RR-0174 Loading screen
- RR-0176 Loading screen
- RR-0178 MB-44 W timing
- RR-0179 Load-failure page
- RR-0180 Web recent-search chips
- RR-0182 Search identification and semi wiring
- RR-0184 Semi question page design
- RR-0186 Inc6 protection window
- RR-0044 2026-11-18 · Operator direction: page-level lot information in increme
- RR-0188 Push 6 recapture
- RR-0190 Enforcement
- RR-0192 Operator oversight scope
- RR-0193 McRecommendations
- RR-0195 Push CHK.5/CHK.3
- RR-0196 Push CHK.5/CHK.3
- RR-0198 Push 6 recapture
- RR-0200 Recommendation tracking tools
- RR-0202 Backlog working board
- RR-0203 Backlog working board
- RR-0060 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0205 Backlog home of the plan
- RR-0207 Backlog: use all features, bring content and process over, ensure use
- RR-0208 Gates: assess necessity; Backlog to make the process followed and reviews validated
- RR-0210 McLane is the lane policy name
- RR-0212 Backlog plan v8 scope: loader + three gates
- RR-0214 1·A not replaced; relevancy pass after the move
- RR-0215 Images round 4 directions
- RR-0217 Concept gallery scope
- RR-0219 Backlog plan v8 approved
- 2026-11-18 re-use ruling: drop INFRA.2 guard.mjs and CHK.4 (operator words)
- RR-0080 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- Q-H2 drop the J5 storeys backfill chain (7.7-7.9, 7.23)
- RR-0232 Open decisions: grounding and verified recommendation
- RR-0233 Operator expertise scope
- RR-0235 McLane brief: full context from milestone, reviews and decisions
- RR-0242 One-command lane launch
- RR-0248 Increment 1·A parallel lanes
- RR-0264 Semi page placeholder in 1·B
- RR-0270 Web search footer: once, approved
- RR-0273 Shared footer component
- RR-0271 LOAD.1 drives the report now, ST.P1 split
- RR-0081 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0277 Search fuzzy matching reuses the permit address spec
- RR-0278 Report meter counts on report production only
- RR-0281 No clear-search button (A.11 not required)
- RR-0282 Daylight restyle token substitutions stay as built
- RR-0284 Lot map: two data reads allowed (C.5 footprint, C.7 card line)
- RR-0299 SRCH.C12 support address is a placeholder until launch
- RR-0300 1·B blockers as OPERATOR tasks
- RR-0298 Status changes only by the launch script
- RR-0301 task-341 approved: run tasks 121, 122, 123 now, then LOAD.1, LOAD.2, LOAD.4
- RR-0302 Loose ends task per milestone
- RR-0086 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0303 design-elements file: produce now if not a big job
- RR-0306 task-342 answered: the proof tool does not wait for the design-fit check
- RR-0307 task-340 answered: A.6 is built now from the existing entitlement read, compliant and researched first
- RR-0308 Semi question mock approved (task-319)
- RR-0309 Regenerated semi mock approved (task-319 stage 2)
- RR-0310 A.6 reset date served as a Toronto-time label (task-320)
- RR-0311 A.6 zero reports left still shows the line (task-352 question 1)
- RR-0312 No plan: an error page with a way to sign up (task-352 question 2)
- RR-0313 Search box says Enter a Toronto address (task-352 question 3)
- RR-0314 Outside-Toronto notice stays

## Milestone
m-2 Increment 1·C Launch-shared parts [1-2]

### Description

Launch-shared (1-2): report page, search, public route parts

### Problems
- Customer report returns nothing (page:null until MB-44) (~/Buildo-scratch/plan-gen/out/finalplan.json:159) "Customer report returns nothing (page:null until MB-44)"
- All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:166) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Search defects (E/W wrong lot, units, ranges): search page, not a scenario (~/Buildo-scratch/plan-gen/out/finalplan.json:173) "Search defects (E/W wrong lot, units, ranges): search page, not a scenario"

### Project objectives
- Objective: finish a completed project, a database that works and is ready (operator 2026-11-17) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "our objective is to finish a completed project ie a database that works and is ready"
- The database exists to service the designed report, details and search page (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "the database is created to service the existing report and details as clairfied in the McFrontend. This includes the search page"
- A task that serves neither a designed element nor a supporting function is most likely not relevant (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "If the ultimate numbers are not servicing this... or a supporting function the task most likely is not relevant or feeds old code"
- Five principles, keep it simple, no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3) "standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep"
- One plan only (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "we need one plan - we can only execute one plan"

### Increment objectives
- Launch-shared work (search fixes, billing, account, tracked lots, landing, lawyer check, McTest harness) has its own home (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:37) "LAUNCH-SHARED home: work that serves the finished product but no single scenario"
- What the customer sees: the report page parts every scenario shares (~/Buildo-scratch/lanes-20261117/req-elements/elements-by-inc.json:3579) "Report page parts shared by every scenario (header, lot facts, lot-size box, ads, footer)"
- The launch list is MCFRONTEND-QUEUE.md line 498 (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:37) "McFrontend launch list MCFRONTEND-QUEUE.md:498"
- Tracked lots (MF-51) and alert delivery (MF-59) are on the launch list (origin:.cursor/MCFRONTEND-QUEUE.md:498) "MF-51 and MF-59 live"

### Deliverable
- Done means the scenario works for a customer on a real lot on the real page (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "An increment is done only when, on a real lot on the real page"
- The nine parts: engine rows, storage as ruled, page section and binding, display text, public route, cost line, CoA per option, search hand-off, measured check (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "(1) engine rows right (answer key); (2) stored as ruled"
- Measured population: the designed element is populated, counted on the admin/tester page (~/Buildo-scratch/lanes-20261117/replan/SCENARIO-SLICES.md:44) "P12 Measured population"
- Measurable check: LS.9: McTest lot sweep: L3a (fields the screen shows) now, L3b (stored headline value or closed not_evalua (~/Buildo-scratch/plan-gen/out/finalplan.json:104) "McTest lot sweep: L3a (fields the screen shows) now, L3b (stored headline value or closed not_evalua"
- Measurable check: LS.12: Web live switch: flip MAXBLD_WEB_LIVE and the W4 live lookup together at launch, after MB-44 (gap S1 (~/Buildo-scratch/plan-gen/out/finalplan.json:144) "Web live switch: flip MAXBLD_WEB_LIVE and the W4 live lookup together at launch, after MB-44 (gap S1"
- Problem closed at the end of this group: Customer report returns nothing (page:null until MB-44) (~/Buildo-scratch/plan-gen/out/finalplan.json:159) "Customer report returns nothing (page:null until MB-44)"
- Problem closed at the end of this group: All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:166) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Problem closed at the end of this group: Search defects (E/W wrong lot, units, ranges): search page, not a scenario (~/Buildo-scratch/plan-gen/out/finalplan.json:173) "Search defects (E/W wrong lot, units, ranges): search page, not a scenario"

### Specs
- Spec 08 agents (11.8 McIncrement recipe, 11.9 ticket header): origin:docs/specs/00-architecture/08_agents.md (process every increment follows)
- Spec 137 McQueue (status line, rules 1-12): origin:docs/specs/00-architecture/137_mcqueue.md (where each task lives and how its status is kept)
- Spec 122 pipeline step optimization: origin:docs/specs/01-pipeline/122_pipeline_step_optimization.md (step standard (Airtight V3))
- Spec 124 step standard policy and 124a appendix (Airtight V3 register rows): origin:docs/specs/01-pipeline/124_step_standard_policy.md (register rules every step change meets)
- Spec 132 step standard handbook: origin:docs/specs/01-pipeline/132_step_standard_handbook.md (the Airtight V3 handbook)
- Spec 133 by-law handbook: origin:docs/specs/01-pipeline/133_bylaw_handbook.md (by-law step rules)
- PROTOCOL.md research and build protocol: ~/Buildo-scratch/panel-tools/PROTOCOL.md (lenses 1-9, design fit, operating rules)
- PLAN-PROTOCOL.md scenario slices (done-definition, the 9 parts): ~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md (what done means for an increment)
- McSTORAGE-RULINGS.md (ST-1..ST-8): ~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md (storage rulings)
- SCENARIO-SLICES.md (section 0a re-cut, 0c checklist): ~/Buildo-scratch/lanes-20261117/replan/SCENARIO-SLICES.md (the nine slice parts per scenario)
- MORNING-DECISIONS.md: ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md (operator rulings, newest at the bottom)
- ONE-SITTING.md (open questions, numbered): ~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md (every open ruling)
- Spec 126 MaxBLD surface standard: origin:docs/specs/02-web-admin/126_maxbld_surface_standard.md (report bindings and display text rules)
- Spec 135 McFrontend decisions register: origin:docs/specs/02-web-admin/135_mcfrontend_decisions_register.md (FE rules for report elements)
- Spec 136 McFrontend handbook: origin:docs/specs/02-web-admin/136_mcfrontend_handbook.md (front-end handbook)
- MCFRONTEND-QUEUE.md (launch list at line 498): origin:.cursor/MCFRONTEND-QUEUE.md (front-end rows and launch list)
- McFrontend phase1 open-questions.md (report rulings): ~/Buildo-scratch/mcfrontend/phase1/open-questions.md (dated report rulings)
- REPORT-LAYOUT-BRIEF-v4.md (superseded where CHANGES.md differs): ~/Buildo-scratch/mcfrontend/fields/REPORT-LAYOUT-BRIEF-v4.md (B-sections per element)
- MF-83 plan (Daylight colour ruling D-1): ~/Buildo-scratch/mcfrontend/MF-83/plan.md (colour entry and condition at line 219)
- req-rulings/CHANGES.md (report element rulings after the brief): ~/Buildo-scratch/lanes-20261117/req-rulings/CHANGES.md (later rulings win over the brief)
- elements-by-inc.json (per-scenario report element list): ~/Buildo-scratch/lanes-20261117/req-elements/elements-by-inc.json (what the customer must see)
- LOT-VIEWS-RULE.md: ~/Buildo-scratch/mcfrontend/report-themes/LOT-VIEWS-RULE.md (lot view drawing rule)
- Report Theme B · Daylight model (latest drawn mock; local report-themes/pub/B.html): https://claude.ai/artifact/LRAd9sbNHxyoDWhBcyZpyJ (latest drawn report; the current report = this mock + later rulings, base confirmed by the operator 2026-11-18)
- Daylight B Report Colours: https://claude.ai/artifact/N91HBpVkcX24DRcCMNVX4p (report colour keys)
- Fixed Image Candidates: https://claude.ai/artifact/RyQ7nMKmMXtdkzerixu8gQ (fixed option pictures)
- inc-plan/1-2 (review, sitting, push contents): ~/Buildo-scratch/lanes-20261117/inc-plan/1-2/SITTING.md (the increment plan reviewed under the protocol)
- gap-register REGISTER.md and SITTING.md: ~/Buildo-scratch/lanes-20261117/gap-register/SITTING.md (gap questions Q1-Q12)
- SEARCH-AVAILABILITY.md (search design availability): ~/Buildo-scratch/lanes-20261117/avail-search/SEARCH-AVAILABILITY.md (search surfaces and what they need)
- Spec 89 parcel cost model tool (search): origin:docs/specs/02-web-admin/89_parcel_cost_model_tool.md (search parser rules)
- Spec 100 mobile parcel cost tool: origin:docs/specs/03-mobile/100_mobile_parcel_cost_tool.md (mobile payload tiers)

### Rulings
- Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- Launch means users on the live customer report, not tester preview (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:568) "LAUNCH = users on the live report"
- McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- Colour ruling D-1 (2026-11-14): the built report must look like the Daylight B mock; this is a colour ruling, not a whole-layout approval (~/Buildo-scratch/mcfrontend/MF-83/plan.md:219) "the built report must look like the Daylight B mock"
- Earlier approval: dark mock v21 (2026-11-10); superseded for colour, summary, gallery, lot views and See details sheets by the later theme and rulings (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:866) "2026-11-10 mock v21: APPROVED (operator, verbatim)"
- Theme ruled: Daylight B (light) with the summary at the top (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1094) "RULING: report theme = B Daylight model (with the options-at-a-glance summary)"
- Report base confirmed by the operator: the published Report Theme B · Daylight model + the later rulings (CHANGES.md); identity of the published page vs pub/B.html being checked (REPORT-DELTA) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:665) "I have the artifact Report Theme b - Daylight  model"
- Page-level rulings after the brief (theme, brand, summary, units switch, one lot-size box, one disclaimer) are in CHANGES.md (~/Buildo-scratch/lanes-20261117/req-rulings/CHANGES.md:1) "Report element rulings after the layout brief"
- Theme: Daylight B (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1094) "RULING: report theme = B Daylight model"
- Status word for a number with no stored row: Not yet estimated (amends the earlier label) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:592) "amend M-367 label to"
- One short disclaimer everywhere (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1073) "2 one disclaimer everywhere: yes"
- Open question 34 (ONE-SITTING.md): Storage D1 and D2 with gap Q12: name the wait a user may have on See details and after typing the house in (only (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:64) "Storage D1 and D2 with gap Q12: name the wait a user may have on See details and after typing the house in (only"
- Open question 35 (ONE-SITTING.md): Gap Q2 (LS.11): W5 (choose your parcel) on the web: (b) defer until the web has a map ruling and keep the web live switc (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:65) "Gap Q2 (LS.11): W5 (choose your parcel) on the web: (b) defer until the web has a map ruling and keep the web live switc"
- Open question 5 (ONE-SITTING.md): MB-44 order and the three dated notes W needs (RESOLVE R10, R11, R12), plus wiring What-we-checked into the route (gap Q (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:15) "MB-44 order and the three dated notes W needs (RESOLVE R10, R11, R12), plus wiring What-we-checked into the route (gap Q"

### Register rulings of this group (operator words)
- RR-0012 2026-11-15: Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- RR-0014 undated: McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- RR-0137 2026-11-18: For increments 1b-10: all tasks present to fulfil each increment's objectives and deliverables (rulings most relevant, McStorage policy, compliance, project objectives; ensure relevancy); tasks optimised holistically, then within each increment, updated in the plan (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:729) "ensure all tasks are present to fufill the increments objectives and deliverables"
- RR-0144 2026-11-18: Stored lot records are purged after 90 days unopened (operator answer PRG-1 a); tracked lots are never purged while tracked (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "PRG-1 a (purge after 90 days unopened)"
- RR-0145 2026-11-18: Tracked lots are refreshed in the background when the stamp moves (operator answer TRK-1 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "TRK-1 a (background refresh of tracked lots when the stamp moves)"
- RR-0154 2026-11-18: When a task completes the next ready task starts at once; a task blocked on an operator question goes to the answer page and work moves to the next unblocked task; nothing waits idle. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:754) "it should pull the next task as something completes or move to the next task if a question remains"
- RR-0170 2026-11-18: W5 (choose your parcel) on the web: deferred; the web live switch stays off (ONE-35 b) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "ONE-35 b"
- RR-0174 2026-11-18: Loading screen: the animation always runs its full set length (report_check_min_ms = 35,000 ms, default and maximum); the button to open the report shows when the lot's numbers are ready, at any time after the animation completes. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:779) "the animation still needs to be complete.. the button shows when its ready - anytime after the animation completes"
- RR-0176 2026-11-18: Loading screen: the animation keeps its own length (23 s today, may change later) and always runs to completion; the button to open the report shows only when the report AND See details are loaded, however long that takes (no 35 s cap); the 35,000 ms setting change (LOAD.3) is not needed now. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:785) "yes that is correct"
- RR-0180 2026-11-18: Web recent-search chips (E.6) stay deferred. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:789) "3. This can stay defferred for now"
- RR-0190 2026-11-18: Lane launches need an authorized plan for any repo worktree they write; every register row is marked operator words or orchestrator reading and only operator words feed reviews as rulings; orchestrator replies that recommend or name a ruling must cite file:line, an RR id or UNVERIFIED (enforced by hooks). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:813) "close the gap.  fix teh register"
- RR-0192 2026-11-18: Questions come to the operator only on database structure, the frontend, the user experience and storage; everything else is decided under the six-criteria rule, reviewed and logged as a McRecommendation card for audit. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:819) "I dont provide oversight on questions beyond the databse strcuture, the frontend the user experience and storage"
- RR-0193 2026-11-18: McRecommendations: every recommendation is a card in the repo decision log with customer / UX / space / DB-logic framing, options, rulings (operator words only), sources, research kept separate from the recommendation status (judgment only, reviewed, proven), five principles, what it serves, computed confidence and outcome. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:817) "the recommendation should be framed with an explanation that speaks to what I know"
- RR-0202 2026-11-18: The increment plan moves into the repo queue rows (Spec 137); the Backlog board generated from them is the working board, showing per task its increment, decisions and research (review/run) IDs. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:837) "I need to be able to see the board and the categories and the decisions and the research ids for each"
- RR-0203 2026-11-18: The move of the increment plan into the repo queues is done by a committed generator with --check, from a committed raw snapshot; nothing hand-copied. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:839) "use a generator"
- RR-0205 2026-11-18: The increment plan lives in Backlog.md in the repo (milestones = increments, assignees = lanes, priority/ordinal, dependencies, decision and research refs per task); the operator organises on the board; queue rows stay and are linked by id; loaded once by an import script. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:843) "yes of course"
- RR-0207 2026-11-19: Backlog: every feature is used; each increment's objectives, rulings, citations and storage objectives move over; the existing process (handbooks, Spec 08) is carried over; process documents are updated; the move is structured so the system is actually used. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:847) "Make sure opus actually uses the system"
- RR-0208 2026-11-19: The board data exists in the artifact and the procedures in Spec 08; the failure is scratch work, made-up responses and wrong reviewer context; hence the gates and full Backlog use. Each new gate is assessed as necessary or not, with how to do it right. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:848) "determine if the new gates etc are necessary and how to do this right"
- RR-0210 2026-11-19: The lane policy is named McLane in the Spec 08 and Spec 137 dated notes of the Backlog-home plan; McDecision is not adopted. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:852) "Let's stick with McLane for a name."
- RR-0212 2026-11-19: The Backlog-home plan is the loader plus the three enforcement pieces, with Backlog's own browser as the board; the v7 board job, mirror synchroniser, import verifier and structural gate are dropped (simple, no scope creep). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:867) "we needd the loader and the three gates"
- RR-0215 2026-11-19: Images round 4: sets A and D only; every option and the corner/through lot variants; basement seen through the land; one rotation, one plane thickness, one palette across sets and options. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:857) "Set A and Set D were the best overall"
- RR-0217 2026-11-19: Concept photo gallery: three concept photos per scenario, each a different idea; options 1 and 2 add the 1,500 / 3,000 / 5,000 sq ft sizes. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:861) "we need three each"
- RR-0219 2026-11-19: Backlog-home plan v8 is authorized (PLAN LOCKED): loader + three gates + Backlog's browser; D1-D5, D7-D10 as recommended; every relevant spec note lands; every imported task carries all available information; the 1·A tasks are updated or removed against the plan through the panel. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:871) "approved. ensure that all the relevant specs are updated and all the increment tasks with all the new information that can be given to the tasks"

### Compliance codes in use
- PAN: Panel lenses on every plan item: compliance, grounding, reality, options, regression, integration, surrounding work, then final check (~/Buildo-scratch/panel-tools/PROTOCOL.md:9)
- FIVE: Five principles: standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3)
- SC: Simplicity guard: a task is added only if it fills one of the nine slice parts or one supporting function, with a source (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:25)
- STAT: One status line per row, replaced in the same commit as the work (Spec 137 rules 1 and 3) (origin:docs/specs/00-architecture/137_mcqueue.md:45)
- BLD: Build on the tip: red tests first, then code, through the real hooks (MCINC-4) (origin:docs/specs/00-architecture/08_agents.md:490)
- HS: Hooks plus the full suite on the current origin tip before anything is called ready (MCINC-4) (origin:docs/specs/00-architecture/08_agents.md:490)
- BYL: McBylaws process: by-law step conversion; queue row first; no code names a zone, scenario or regulation id (M-61) (origin:.cursor/MCBYLAWS-QUEUE.md:100)
- STO: McStorage rulings ST-1..ST-8: headline record per (parcel, option); detail on demand; long form for bounded cohorts only (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:130)
- DN: A ruling enters its row as a verbatim dated note, prior text kept (M-246; Spec 137 rule 10) (origin:docs/specs/00-architecture/137_mcqueue.md:109)
- REN: Relay check: a claim that nothing covers it is checked by a grep of the full record and the search is quoted (~/Buildo-scratch/panel-tools/PROTOCOL.md:48)
- RH: Rehearse every DB job on the local test stack, with the real hooks, before the go (MCINC-7; Spec 137 rule 9) (origin:docs/specs/00-architecture/08_agents.md:495)
- GO: Operator-typed GO on dev, one DB job at a time (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:84)
- ID: Claim every MF, FE, MB, migration, prereg round, D and M number in the ID ledger before use (MCINC-8) (origin:docs/specs/00-architecture/08_agents.md:496)
- AV3: McDonald's Airtight V3: the step standard (Spec 122/124/132 path); no exception paths; calcs as data, switches, tests first (origin:docs/specs/01-pipeline/124_step_standard_policy.md:250)
- FIT: Design-fit gate: every stored or built value maps to a designed McFrontend element or a named supporting function; every designed number bound, served, populated (~/Buildo-scratch/panel-tools/PROTOCOL.md:25)

### Documents
- Requirements: backlog/docs/increments/doc-3 - Increment-1-2-requirements.md
- McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-3 - Increment-1-2-requirements.md#L20) and docs/reports/plan-import/raw/2026-11-19/elements-by-inc.json#1-2
- McStorage policy for this increment: none in the snapshot (2026-11-19): doc-16 section 5 has no row for group 1-2; docs/reports/plan-import/raw/2026-11-19/storage-by-group.json has no key 1-2: none in the snapshot (2026-11-19)

## Document sections
Cap: 120 KB in total, 12 KB per block (document blocks below; an omitted block costs its notice against the total); a block that would pass the total is listed as omitted. Sections named in a link (#L<n>-<m> or a section title) are read; with none named, the first 12 KB.

### Requirements: backlog/docs/increments/doc-3 - Increment-1-2-requirements.md (not readable: ENOENT; read it at Requirements: backlog/docs/increments/doc-3 - Increment-1-2-requirements.md)

### McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-3 - Increment-1-2-requirements.md (not readable: ENOENT; read it at McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-3 - Increment-1-2-requirements.md)

### McStorage policy for this increment: none in the snapshot (2026-11-19): doc-16 section 5 has no row for group 1-2; docs/reports/plan-import/raw/2026-11-19/storage-by-group.json has no key 1-2: none in the snapshot (2026-11-19) (not readable: ENOENT; read it at McStorage policy for this increment: none in the snapshot (2026-11-19): doc-16 section 5 has no row for group 1-2; docs/reports/plan-import/raw/2026-11-19/storage-by-group.json has no key 1-2: none in the snapshot (2026-11-19))

## Decisions naming this task
- RR-0516 Walk changes: no Continue on the semi question, no-report screen centred without checks, outside-Toronto message on Enter and when the city is typed (names RR-0516) — "1 y 2 y 3 on enter and when the city is typed." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2677)
- RR-0527 Semi lots get their own loading animation; interior renovation zooms inside by a cut-away (names RR-0527) — "Interior design - zoom inside - yes agree with your recommendations" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2726)
- RR-0528 Walk fixes split in two cards: search-page fixes, loading-animation work (names RR-0528) — "approved. Can we move anything else forward?" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2730)
- RR-0532 Walk-fix cards: W1 A, W2 A, W4 B, W5 A, W6 B, W8 A, W9 yes; W3 the animation wheel with real numbers or none; W7 to be shown (names RR-0532) — "the only one that looks good is the one in the animation - you either use real numbers in that one or none at all" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2747)
- RR-0533 Card 3: the earlier Tracked Lots mock is the design; the cut-down sketch is rejected (names RR-0533) — "this new version is missing most of the key items" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2752)

## Prior reviews and lane reports
### task-480 (this task)
- (none)

## Dependencies
- (none)
