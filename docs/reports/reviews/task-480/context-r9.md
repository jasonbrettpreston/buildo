# Review context for task-480 (no plan id) written 2026-12-01 by backlog-brief.mjs (round 9)

## Task
task-480 McApp walk-fix card 1: the search page and semi page fixes from the 26 Nov phone walk (fourteen items, with the server change for the semi check lines)
status: RUNNING · milestone: m-2 · assignee: @lane-mcapp480 · labels: McApp

## Description
Why: the operator's phone walk of 2026-11-26 (~/Buildo-scratch/lanes-20261126/PHONE-WALK-FINDINGS-20261126.md:4, :15) and his rulings RR-0516, RR-0527, RR-0528, RR-0532; put on the board by RR-0575 (2026-11-30: two larger cards; item 14 stays on this card; clock icon yes; content yes). Content source: draft Card A, ~/Buildo-scratch/lanes-20261128/walk-fix/WALK-FIX-CARDS-v2-20261128.txt:41-63, all fourteen Done-when items: 1 placeholder Search Toronto Addresses, lighter; 2 magnifying glass on the right; 3 logo larger, Lot Intelligence smaller, more space around the box; 4 reports-left line smaller and farther, still until {date}; 5 Recent searches title, each row a clock icon (new entry in the closed icon list, ruled yes RR-0575), the address, a thin line, newest first; 6 estimate line pinned above the navigation bar; 7 more space between the typed entry and the suggestions; 8 outside-Toronto message once a city is typed after a comma, and on Enter; 9 semi page: bigger gap, the address beside Back, no Continue, a tap moves on, a failed tap still offers Try again; 10 an answered lot reopened on the same phone is not asked again; 11 the report heading shows the address typed or tapped; 12 no-report screen: centred message, no check lines, address beside Back, button at the bottom above the navigation bar; 13 loading screen: View report always reachable above the navigation bar, the lines scroll, the by-law date line much smaller and under the button; 14 after a semi answer on a lot not yet stored the check lines play before the report, a stored lot opens at once (server change: lookup types and lookup flow). Not here: the loading animation and branding (walk-fix card 2); the reports counter (task-343); account-wide semi memory (increment 7). Starts from: the accepted search mock v2, screens 1, 2 and 4 (artifact link in the content source; the planner confirms the file before planning, RR-0533). Plan: PLAN-v2 (planner draft of 2026-11-30, in the plan section; plan review owed before any lane).

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-102-1.json, docs/reports/panels/MF-102.json, .cursor/MCFRONTEND-QUEUE.md, src/app/api/parcels/lookup/types.ts, src/app/api/parcels/lookup/route.ts, src/lib/parcels/lookup-flow.ts, src/tests/parcel-lookup-gate.infra.test.ts, scripts/surfaces/parcel_product/F02/contracts/contract_parcels_lookup.descriptor.json, scripts/surfaces/_schema/census/contracts.json, scripts/surfaces/_schema/census/mobile-product.json, scripts/surfaces/_schema/static-page.json, scripts/surfaces/_schema/static-page.schema.json, scripts/surfaces/screen-checks.mjs, scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_search.content.json, scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_search.descriptor.json, scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_semi_question.content.json, scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_semi_question.descriptor.json, scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json, scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.descriptor.json, mobile/src/generated/surfaces/mobile_parcel_search.json, mobile/src/generated/surfaces/mobile_parcel_semi_question.json, mobile/src/generated/surfaces/mobile_parcel_detail.json, mobile/app/(app)/parcel-tool/semi-question.tsx, mobile/app/(app)/parcel-tool/[parcelId].tsx, mobile/src/hooks/useParcelLookup.ts, mobile/src/lib/semiQuestion.ts, mobile/src/lib/lotForm.ts, mobile/src/lib/parcelSearchMatch.ts, mobile/src/store/semiAnswersStore.ts, mobile/src/store/authStore.ts, mobile/src/components/surfaces/SearchBinding.tsx, mobile/src/components/surfaces/SemiQuestionBinding.tsx, mobile/src/components/surfaces/PageTableBinding.tsx, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/components/surfaces/ReportPageHost.tsx, mobile/src/components/surfaces/SurfaceRenderer.tsx, mobile/src/constants/parcelSearch.ts, mobile/src/constants/lotMap.ts, mobile/src/constants/reportPage.ts, mobile/__tests__/semiAnswersStore.test.ts, mobile/__tests__/semiQuestionPage.behaviour.test.tsx, mobile/__tests__/semiQuestionScreens.golden.test.ts, mobile/__tests__/pageTable.logic.test.ts, mobile/__tests__/lotForm.test.ts, mobile/__tests__/useParcelLookup.test.ts, mobile/__tests__/reportChecked.behaviour.test.tsx, mobile/__tests__/reportScreens.golden.test.ts, mobile/__tests__/reportScreen.mount.behaviour.test.tsx, mobile/__tests__/parcelSearchMatch.test.ts, mobile/__tests__/parcelSearchScreen.behaviour.test.tsx, mobile/__tests__/parcelScreens.golden.test.ts, mobile/__tests__/surfaceRenderer.smoke.test.tsx, mobile/__tests__/storeReset.coverage.test.ts, mobile/__tests__/useAnswerParcelLookup.hook.test.tsx, mobile/__tests__/fixtures/parcelSearch.situations.json, mobile/__tests__/fixtures/semiQuestion.situations.json, mobile/__tests__/fixtures/surfaces/mobile_parcel_search.goldens.json, mobile/__tests__/fixtures/surfaces/mobile_parcel_semi_question.goldens.json, src/tests/semi-question-design.logic.test.ts, src/tests/surfaces/static-page.logic.test.ts, src/tests/surfaces/page-arm.logic.test.ts, src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json, src/tests/fixtures/report-page/props/checking.mobile.json, src/tests/fixtures/report-page/props/holding.mobile.json, src/tests/fixtures/report-page/props/ready.mobile.json, src/tests/fixtures/report-page/props/error_lines.mobile.json, src/tests/fixtures/report-page/props/miss.mobile.json, src/tests/fixtures/report-page/props/miss_lines.mobile.json, docs/specs/03-mobile/100_mobile_parcel_cost_tool.md, docs/specs/03-mobile/99_mobile_state_architecture.md, docs/specs/00-architecture/117_maxbld_brand.md, backlog/tasks/task-480 - McApp-walk-fix-card-1-the-search-page-and-semi-page-fixes-from-the-26-Nov-phone-walk-fourteen-items-with-the-server-change-for-the-semi-check-lines.md, src/components/surfaces/web/SearchBinding.tsx, src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json, src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json, src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json, src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json, src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json, src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json, src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json, src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json, src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json, src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json, src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json, src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json, src/tests/search-routing.logic.test.ts, src/components/surfaces/web/staticIcons.tsx, src/lib/surfaces/maxbld-web.ts, src/tests/surfaces/search-web-binding.ui.test.tsx, src/tests/surfaces/search-parity.golden.test.ts, src/tests/surfaces/surface-conformance.logic.test.ts, scripts/surfaces/platform_shared/F14/surfaces/binding_web_search.descriptor.json, scripts/surfaces/_schema/census/web-product.json, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, docs/reports/generated/127-surface-registry.md, src/tests/surfaces/surface-validate.logic.test.ts, docs/reports/generated/127-surface-review-queue.md, src/tests/surfaces/site-footer.logic.test.ts, docs/reports/generated/rule-lists-by-kind.md, scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json, src/tests/surfaces/parcel-legacy-oracle.logic.test.ts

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

1. Placeholder. Now "Enter a Toronto address" (mobile_parcel_search.content.json:14); colour #4d4841 (SB:53, SB:89). Change: "Search Toronto Addresses"; colour report-soft #655f55 (5.61 to 1 on the page, 6.32 on white, and lighter than the present #4d4841; the mock's #a39a8b is 2.8 to 1 and is not used; Q1 stays carried). Typed text stays ink (PS:275).
2. Icon. Now first in the bar (SB:80); spinner slot last, only while fetching (SB:96-100). Change: one 44 by 44 slot at the right always (MOCK:46): spinner while fetching, else Search at 20 px in report-muted (the mock's --t2), decoration only (the mock draws a span, not a button), hidden from screen readers.
3. Sizes. Now header pt-10 pb-6 (PS:251), wordmark text-2xl (PS:252), tagline 12 px (PS:254), column px-4 (PS:250). Change to MOCK:38-40: 96 above, 36 below, gap 6; wordmark 800 40/44 (the system face: no font load exists in app or src, so 800 shows on iPhone and falls to bold elsewhere; no load step), tracking -0.035em; tagline 600 9/12, tracking 0.18em; sides 20 (MOCK:31); bar left pad 20 (MOCK:43). With the drop-down open: 44 above, 24 below (MOCK:163), a second class keyed on showCount (PSM:413).
4. Reports-left. Now mt-4, 12/16 (PS:280). Change: 28 above, 11/15 (MOCK:48). Text unchanged, "until {reset}" kept (RR-0532 W5 A).
5. Recent searches. Now pills, no title (SB:122-133); newest first holds (recentSearchesStore.ts:58). Change: 40 above; title 600 11/15 uppercase, tracking 0.1em (MOCK:49-50); rows with Clock 18 px in report-field (the mock's --soft; an icon needs 3 to 1 and report-field is 3.4 to 1), 14/20 in report-muted, gap 12, a hairline above every row but the first (MOCK:51-53); the title in report-soft (MOCK:50, --t3). The 46 px row is reached with padding on a min-h-[44px] Button, since the layout rule allows only 44 or 48 (PS:242). testIDs and set_input stay. New key search.recent.title. Clock joins ICONS (SurfaceRenderer.tsx:31; RR-0575).
6. Estimate line. Now last child of the scroll column (SB:246), reading the long line. Change: a sibling after the ScrollView, pinned; 16 above, 12 below, 11/15 in report-soft (MOCK:54); a red test shows it outside the scroll in every search state, the open drop-down included (the 2026-11-10 ruling: never only in a modal or collapsible; it moves from under the box to pinned by the walk item 6). The shelf is in normal flow (_layout.tsx:54-66), so no offset is needed. Text becomes "This is an estimate, not 100% accurate." (RR-0577, MD:2980). See Q3 for the footer tie.
7. Suggestions gap. Now no padding (PS:262), rows 48 (PS:264). Change: 10 above, 6 below (MOCK:57); rows 52 by padding, sides 20, gap 12 (MOCK:58); message row 14/20/12 (MOCK:63).
8. Outside Toronto. Holds: needs Enter (PSM:393). Change: also shown when isOutsideToronto(input) while typing; rows hidden then. It names the 42 cities of PSM:81-88 after a comma, and a postal code not starting with M; no comma, or a city not on the list, shows nothing until Enter (Q5 carried). The sub line becomes "MaxBLD covers Toronto addresses only." (RR-0577).
9. Semi page. Holds: Continue row (SP:3160-3171), Back-only bar (SP:3068-3077; PTB:19), tap only selects (SEMI:91-93), Continue runs the answered lookup (SEMI:63-83), Try again (SEMI:89). Change: delete the Continue row and its three content keys; a tap sets the answer and runs the lookup; the latch (SEMI:65) ignores a second tap; a failure shows the built error with Try again; the latch clears in the finally block (SEMI:74-75), Try again clears the error and shows the question, and the person taps again. The tapped row shows selected (the existing selected flag) and the rows ignore taps while the lookup runs; no spinner part is added. New bar part role title: PTB, SP, the schema (static-page.schema.json:768-778 allows only back) and the checker (screen-checks.mjs:435-450). The title part reads the situation's address name (a derived value, as the report address does), filled from the addr route param that semiQuestionRoute carries; no new source kind. Gap 24 px between question and first answer, 12 between answers (RR-0577; lotMap.ts:61 gives 12 today).
10. Remembered answer. Holds: needsSemiQuestion reads only the route param (lotForm.ts:29-31). Change: new store M/src/store/semiAnswersStore.ts, copied from recentSearchesStore.ts. Three reads take the route value first and the store second: needsSemiQuestion, the fast read and the report read all take semi=answered and the override from the store when the route lacks them, because without semi=answered the server holds an unsure lot's page (lookup-flow.ts:130) and useParcelLookup.ts:181 reads semi from the route alone today; the override is read nowhere yet (lotForm.ts:8). A stray value elsewhere still asks (lotForm.ts:30). Red test: reopen an answered unsure lot with no route param and expect a page and no redirect. Named reason: the answer must outlive the 60 s stale time and the route, is keyed by lot, and the recent list drops entries at 3 (RR-0532 W1 A). Reset at sign-out (authStore.ts:125 pattern, which sits inside clearLocalSessionState, so a forced sign-out clears it too; Spec 99:171). Persisted like recentSearchesStore (MMKV, so a relaunch still remembers), keyed by parcel id, holding the answer only and no address, with no cap (one small entry per answered lot, so no registered limit is needed and no lot is asked twice). Written only when the answered read comes back, so a failed tap writes nothing. Reads use a selector (routerHygiene.lint.test.ts and spec99.mandates.lint.test.ts stay green). Commit 3's Spec 99 dated note adds the semiAnswersStore row to the section 3.4c table (writer, readers, MMKV, sign-out reset; the answer is not server-known, so no mirror). A wrong tap is final on this phone until sign-out and no control to change it is built (Q4 carried).
11. Bar title. Holds: it is the stored address (UPL:234, lookup-flow.ts:146). Change: PSM appends an addr route param to lot routes (PSM:378-387); semiQuestionRoute and reportRouteAfterAnswer (lotForm.ts:26, :39) carry it; useReportScreen prefers it. Precedent: the map route carries q (parcelSearchCore.ts:31). addr is the address as typed or tapped (RR-0532 W2 A): a tapped row carries that row's address; a typed Enter and a recent chip tap carry the typed text (a chip re-runs the search); the map page and the semi redirect carry none and keep the stored address. It is added in the parcelSearchRoute wrapper of PSM, so the lot map routes and lotMapPage.behaviour.test.tsx do not move; it is capped at 120 characters and drawn as plain text. The title reads addr on every report state, a miss included, so the no-report bar shows it. Red tests in commit 4: a tapped row shows what was tapped even when the server matches another lot (the 83 Ulster case), and the miss title. Bar title only (RR-0576, MD:2975); the body line (RB:256-257) is untouched and moves to a later card not yet cut (RR-0576). parcelSearchCore.ts is not touched.
12. No report. Holds: a miss with lines draws checkedProps (HOST:78, RB:438-442); the centred branch puts the button under the text (RB:383-391). Change: a miss always draws lifecycleProps, redrawn to MOCK:108-112 and :250: a 56 px round white tile with the document glyph at 26 px, drawn with existing Svg kinds as the tick is (RB:407-412); heading 700 20/26; second line 14/20 "This lot is not counted against your reports." (new key miss.note; accepted screen 4, MD:2681); Back to search 48 px, radius 14, in the mock's ghost look (transparent, 1 px report-field border), 16 from the bottom of the screen above the shelf; the bar carries the address of item 11 (the top of the mock's screen 4); the second line is capped at 260 px (the mock's 28 ch); the tile is a View on report-card with the glyph in Svg, no new kind. An error read keeps its own branch (error_lines with Try again), unchanged: only a miss is redrawn, and RR-0516 item 2 replaces RR-0492 item 2 for a miss, with a dated Spec 100 note.
13. Loading. Holds: a plain View (RB:444, reportPage.ts:54); dates above the end (RB:447-448), 13/18 (reportPage.ts:60). Change: label and lines in a ScrollView; on ready a pinned block holding the ready line, View report and the dates line at 10/14 (MOCK:94-95: pad 10/20/12, hairline, gap 6). The dates line shows only with View report (RR-0576). While the lines play nothing is pinned: View report appears only when the checks are complete (RR-0517, RR-0518), so the block is absent then; on an error ending the pinned block holds the error line and Try again; the lines scroll above it. The rolling wheel of check lines in the mock's screen 3 is task-481's (its PLAN-v1 item 3: the wheel replaces the plain list inside this card's scroll area); this card builds the plain scrolling list.
14. Lines after a semi answer. Holds: types.ts:57-58 refuses fast with semi; the phone sends no fast read with an answer (UPL:178). Correction to the content source: lookup-flow.ts needs no logic change (:130, :134 and :142 already do the right thing once semi=answered arrives with fast). The server change is the refusal at types.ts:57 plus comments. Phone: the tap's lookup becomes the fast answered read; the hook seeds ['parcel-checking', id] and, with a page, ['parcel-lookup', id] (as UPL:159). A stored lot opens at once (UPL:177). The meter is unchanged (route.ts:125-131): openReport keys the open by user and lot, so a repeat of the answered read (Try again) reads already_counted and counts nothing, and a red test says so. The lookup key is ['parcel-lookup', id] with no flag in it by design (UPL:108 says semi changes the request, not the key); a held page null left in the cache is refetched once by the report screen's kick effect, and a red test reads held then answered for one lot.

Colours and classes, all items. Existing report tokens only, none new: the placeholder, reports-left, estimate, dates and other small lines use report-soft (the mock's --t3; its --soft #8a8172 is 3.4 to 1 on the page and is kept only for the Clock icons as report-field); the Search icon and the Recent rows use report-muted (--t2); the no-report tile is report-card. Every colour class is written with its dark: twin on the same Daylight token, as lotMap.ts:62 and PS:243 do; no dark look is drawn (RR-0546). The new screens sit above the shelf, which owns the bottom inset (ParcelShelf.tsx:87), so the pinned block, the estimate line and Back to search carry no inset of their own. Mock details: the 26 px box with its report-field border exists (PS box); the matched part of a suggestion in 700 exists (PS:305); the outside-Toronto title 15/20 over a 13/18 line exists (PS msgTitle and msgSub); built here: shadow-report-card on the open box (the closed shadow is 6 percent in the mock and is not drawn).

#### 3. Commits in order
Each carries its dated spec note and the task file update (137_mcqueue.md:84), and a PASS or FAIL list from the governing spec section, written before its tests run (eng-all 11). The lane records in its first note that it read the Spec 126 section 11b.3 row of each of the four screens and the section 11b.7 amendments (fe.53). Order against other work: task-474 card 9 folds first if it is ready, then this card, then task-481 (it assumes this card's loading screen, props goldens and lookup contract), with task-479's phone half after this card; the cards that touch PageTableBinding, static-page.json and its schema must not run side by side. Acceptance: each of the fourteen items by its red-first test below, and the FE-15 canaries (src/tests/surfaces/mcfront-proof.infra.test.ts) run unedited and green. RR-0532 W3, W4 B, W7 and W8 A (the animation) are task-481's and W9 is the split into two cards (RR-0575); none lands here. The behaviour tests of commits 6 and 7 render inside a 375 px wide View, as flightCardSwipe.ui.test.tsx does.
1. Server, item 14. Red first: parcel-lookup-gate.infra.test.ts:610-611 flipped, plus: unsure lot, fast and answered, returns lines, page null, no compute, meter not_produced; a stored one returns the page, counted once; fast alone stays held. Rests on RR-0532 W6 B, RR-0575. Its dated note on this task records that the card's lookup flow clause is met by reading (lookup-flow.ts:130, :134 and :142 need no change) and that the red case runs the route through the flow.
2. Items 9 and 14, phone. Red first: semiQuestionPage.behaviour, useParcelLookup.test.ts:111-119 and :232, reportChecked.behaviour, pageTable.logic, page-arm.logic.test.ts:45-52 (its planted cases use the Continue row), semi-question-design.logic.test.ts:85-88, static-page.logic.test.ts:72-75 (its planted action case uses sections[7], the Continue row; retarget it to sections[6]), semi goldens, and a case where a seeded checking read alone drives the lines with no second fast read (the disabled query returns its cache). Rests on WALK:4, MD:2677, RR-0577.
3. Item 10. Red first: new semiAnswersStore.test.ts, lotForm.test.ts, reportScreen.mount.behaviour, storeReset.coverage (a forced sign-out clears the store), search-routing.logic.test.ts:150 (it pins the semiQuestionRoute call text of [parcelId].tsx; now on the Files line), a failed tap leaves the store empty, and user A's answer is gone for user B after clearLocalSessionState. Rests on RR-0532 W1 A.
4. Item 11. Red first: parcelSearchMatch.test.ts, lotForm.test.ts:49, reportScreen.mount.behaviour:227, search goldens. Rests on RR-0532 W2 A, RR-0576.
5. Item 8 and the two ruled strings. Red first: parcelSearchMatch.test.ts:467, parcelSearchScreen.behaviour.test.tsx:94, parcelScreens.golden.test.ts:262 and :268, static-page.logic.test.ts:153-154. Rests on MD:2677, RR-0577.
6. Items 1 to 7 and Clock. Red first: parcelScreens.golden.test.ts:293, :272, :194; surfaceRenderer.smoke, the web tree (searchWebTree in WSB gets the same title node) and the twelve web goldens; search-parity.golden.test.ts and search-web-binding.ui.test.tsx stay green unedited. Rests on MD:2681.
7. Items 12 and 13. Red first: reportChecked.behaviour.test.tsx:187 and :121, reportScreens.golden, the report-page props goldens. Rests on MD:2681, RR-0576.

#### 4. Files
The first three paths are the card's commit 0 paths (queue row MF-102, its pre-registration and panel record; id claimed 2026-11-30 in ~/Buildo-scratch/ids/MF-102).
Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-102-1.json, docs/reports/panels/MF-102.json, .cursor/MCFRONTEND-QUEUE.md, src/app/api/parcels/lookup/types.ts, src/app/api/parcels/lookup/route.ts, src/lib/parcels/lookup-flow.ts, src/tests/parcel-lookup-gate.infra.test.ts, scripts/surfaces/parcel_product/F02/contracts/contract_parcels_lookup.descriptor.json, scripts/surfaces/_schema/census/contracts.json, scripts/surfaces/_schema/census/mobile-product.json, scripts/surfaces/_schema/static-page.json, scripts/surfaces/_schema/static-page.schema.json, scripts/surfaces/screen-checks.mjs, scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_search.content.json, scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_search.descriptor.json, scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_semi_question.content.json, scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_semi_question.descriptor.json, scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json, scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.descriptor.json, mobile/src/generated/surfaces/mobile_parcel_search.json, mobile/src/generated/surfaces/mobile_parcel_semi_question.json, mobile/src/generated/surfaces/mobile_parcel_detail.json, mobile/app/(app)/parcel-tool/semi-question.tsx, mobile/app/(app)/parcel-tool/[parcelId].tsx, mobile/src/hooks/useParcelLookup.ts, mobile/src/lib/semiQuestion.ts, mobile/src/lib/lotForm.ts, mobile/src/lib/parcelSearchMatch.ts, mobile/src/store/semiAnswersStore.ts, mobile/src/store/authStore.ts, mobile/src/components/surfaces/SearchBinding.tsx, mobile/src/components/surfaces/SemiQuestionBinding.tsx, mobile/src/components/surfaces/PageTableBinding.tsx, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/components/surfaces/ReportPageHost.tsx, mobile/src/components/surfaces/SurfaceRenderer.tsx, mobile/src/constants/parcelSearch.ts, mobile/src/constants/lotMap.ts, mobile/src/constants/reportPage.ts, mobile/__tests__/semiAnswersStore.test.ts, mobile/__tests__/semiQuestionPage.behaviour.test.tsx, mobile/__tests__/semiQuestionScreens.golden.test.ts, mobile/__tests__/pageTable.logic.test.ts, mobile/__tests__/lotForm.test.ts, mobile/__tests__/useParcelLookup.test.ts, mobile/__tests__/reportChecked.behaviour.test.tsx, mobile/__tests__/reportScreens.golden.test.ts, mobile/__tests__/reportScreen.mount.behaviour.test.tsx, mobile/__tests__/parcelSearchMatch.test.ts, mobile/__tests__/parcelSearchScreen.behaviour.test.tsx, mobile/__tests__/parcelScreens.golden.test.ts, mobile/__tests__/surfaceRenderer.smoke.test.tsx, mobile/__tests__/storeReset.coverage.test.ts, mobile/__tests__/useAnswerParcelLookup.hook.test.tsx, mobile/__tests__/fixtures/parcelSearch.situations.json, mobile/__tests__/fixtures/semiQuestion.situations.json, mobile/__tests__/fixtures/surfaces/mobile_parcel_search.goldens.json, mobile/__tests__/fixtures/surfaces/mobile_parcel_semi_question.goldens.json, src/tests/semi-question-design.logic.test.ts, src/tests/surfaces/static-page.logic.test.ts, src/tests/surfaces/page-arm.logic.test.ts, src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/empty.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/error.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/loading.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/miss.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/redirect.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/static.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/suggest.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_semi_question/answered.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_semi_question/ask.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_semi_question/error.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_semi_question/loading.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_semi_question/rate_limited.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_semi_question/redirect.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_semi_question/schema_drift.mobile.json, src/tests/fixtures/surfaces/mobile_parcel_semi_question/unauthorized.mobile.json, src/tests/fixtures/report-page/props/checking.mobile.json, src/tests/fixtures/report-page/props/holding.mobile.json, src/tests/fixtures/report-page/props/ready.mobile.json, src/tests/fixtures/report-page/props/error_lines.mobile.json, src/tests/fixtures/report-page/props/miss.mobile.json, src/tests/fixtures/report-page/props/miss_lines.mobile.json, docs/specs/03-mobile/100_mobile_parcel_cost_tool.md, docs/specs/03-mobile/99_mobile_state_architecture.md, docs/specs/00-architecture/117_maxbld_brand.md, backlog/tasks/task-480 - McApp-walk-fix-card-1-the-search-page-and-semi-page-fixes-from-the-26-Nov-phone-walk-fourteen-items-with-the-server-change-for-the-semi-check-lines.md, src/components/surfaces/web/SearchBinding.tsx, src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.web.json, src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json, src/tests/fixtures/surfaces/mobile_parcel_search/error.web.json, src/tests/fixtures/surfaces/mobile_parcel_search/loading.web.json, src/tests/fixtures/surfaces/mobile_parcel_search/miss.web.json, src/tests/fixtures/surfaces/mobile_parcel_search/rate_limited.web.json, src/tests/fixtures/surfaces/mobile_parcel_search/redirect.web.json, src/tests/fixtures/surfaces/mobile_parcel_search/reports_left.web.json, src/tests/fixtures/surfaces/mobile_parcel_search/schema_drift.web.json, src/tests/fixtures/surfaces/mobile_parcel_search/static.web.json, src/tests/fixtures/surfaces/mobile_parcel_search/suggest.web.json, src/tests/fixtures/surfaces/mobile_parcel_search/unauthorized.web.json, src/tests/search-routing.logic.test.ts, src/components/surfaces/web/staticIcons.tsx, src/lib/surfaces/maxbld-web.ts, src/tests/surfaces/search-web-binding.ui.test.tsx, src/tests/surfaces/search-parity.golden.test.ts, src/tests/surfaces/surface-conformance.logic.test.ts, scripts/surfaces/platform_shared/F14/surfaces/binding_web_search.descriptor.json, scripts/surfaces/_schema/census/web-product.json, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, docs/reports/generated/127-surface-registry.md, src/tests/surfaces/surface-validate.logic.test.ts, docs/reports/generated/127-surface-review-queue.md, src/tests/surfaces/site-footer.logic.test.ts, docs/reports/generated/rule-lists-by-kind.md, scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json, src/tests/surfaces/parcel-legacy-oracle.logic.test.ts

miss_lines.mobile.json is redrawn, not deleted: it stays as the state "a miss that arrives after lines were shown" and now holds the centred screen, so no file count moves. The props member of the six report-page props goldens is carried over unchanged by report-page-capture.ts:101, so the lane rewrites it with one uncommitted node call of the binding and report-page-capture.ts --check must stay green; task-481 edits the same four goldens after this card.

The three v1 conditionals, resolved by reading:
- scripts/surfaces/surface-validate.mjs: OFF. It holds none of the page-row names. The checker is scripts/surfaces/screen-checks.mjs (pageProblems, :426-450), which is ON, with static-page.schema.json (:768-778).
- src/tests/surfaces/static-page.logic.test.ts: ON, for :153-154 (see Q3). Its T9 screen checks (:114-137) need no edit, but its planted action case at :75 uses sections[7], the Continue row (commit 2).
- src/tests/surfaces/page-arm.logic.test.ts: ON. Lines :45, :48 and :52 plant defects on the Continue row this card deletes.

Where the two old strings are pinned, and whether each is on the line:
- mobile_parcel_search.content.json:18 and its search.legal line; the generated slice (:67): ON.
- mobile/__tests__/parcelScreens.golden.test.ts:262, :268: ON.
- src/tests/surfaces/static-page.logic.test.ts:154: ON.
- mobile_parcel_search.descriptor.json:5 and :558 (prose) and their copies at census/mobile-product.json:7629, :8182: ON.
- docs/specs/03-mobile/100_mobile_parcel_cost_tool.md:169, :171: ON (history kept, dated note added).
- The search web and phone goldens hold key refs, not text. Phone goldens: ON for layout (search-golden-capture.ts --write). Web goldens: ON, corrected after the seats: search-parity.golden.test.ts needs the web tree to carry every ref and the same block order as the phone tree, so the new title node is added to searchWebTree (WSB, now ON) and the twelve .web.json files change (props for static and reports_left, and the content and descriptor fingerprint in all twelve, which SV-SCREEN checks at screen-checks.mjs:295). No script writes them (search-golden-capture.ts writes target mobile only): the lane writes each file's props from searchWebTree(situation) and its two hashes with one uncommitted node call, and search-web-binding.ui.test.tsx (props equal searchWebTree) is the check.
- search-web-binding.ui.test.tsx:71 and site-footer.ui.test.tsx:53 read the key live: OFF. site-footer.logic.test.ts:77-84 counts the ref once per phone golden and stays true with the pinned line: OFF.
- web-landing.logic.test.ts:57, web-landing.ui.test.tsx:33, static-page.logic.test.ts:39, the nine web content files and report-presentation.json:337 pin the long line for footer.legal and the report, not for search.legal: OFF under Q3 option A.

Other readers, all OFF except WSB (ON for the title node, above); no Maestro flow in mobile/maestro names the search, semi or report screens (grep run): WSB (:32, :150, :165, :257-258) and src/lib/surfaces/maxbld-web.ts:6; surface-conformance.logic.test.ts:1096; fix-tune.logic.test.ts:85; search-parity.golden.test.ts:52 (ref names only); daylightSearchPages, lotMapScreens and wallScreens golden tests and spec99.mandates.lint (must stay green unedited; wall goldens byte-identical since PTB is shared); the three capture scripts and emit-mobile-surfaces.mjs (run, not edited); .claude/review-templates/packs/mobile-100-p2.md and fe-126-p7.md (mirror spec text; no script or test names that folder).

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
Q1. Placeholder grey (carried; built now as report-soft, item 1). MOCK:45 #a39a8b on white is about 2.8 to 1 by hand arithmetic, under the 4.5 guide (Spec 117:150-154). The mock's own table says so (MOCK:267). Built now: report-soft #655f55 (5.61 to 1 on the page; the guide asks 4.5), the colour PS:277 already chose for the small lines, with no Spec 117 exception. Other ways: report-field #8a8172 (3.4 to 1 on the page, 3.8 on white) or the mock's #a39a8b (2.8 to 1); either needs his dated exception in Spec 117 (the file stays on the Files line for that answer).

Q2. District line under each suggestion (MOCK:166). The data cannot supply "North York" today. A suggestion is only {parcelId, address} (src/app/api/admin/parcels/lookup/types.ts:128); both suggest queries select only those (src/lib/admin/parcel-lookup.ts:385-391, :454-455). address_points has no municipality column (migrations/162_address_points_expanded_fields_and_parcel_bridge.sql:17-28); the loaders name none. The nearest stored thing is a neighbourhood: parcels.neighbourhood_id (src/lib/db/generated/schema.ts:1004) joined to neighbourhoods.name (:1134-1137), null for some lots.
- Cost on this card, as a neighbourhood name: one more commit; the two queries, the candidate shape on server and phone, the contract descriptor, the gate test, both search bindings and both sets of search goldens; the ruling "no area line" (PS:263, P35-D15 b) reversed. The server change stops being validation only.
- Cost as a true former municipality: new data (a boundary layer, a load, a migration). Not possible on this card.
- Cost of a later card: none here; rows are drawn at 52 px with the address alone.
Recommend a later card, after he chooses neighbourhood or former municipality. Built now: no district line, as RR-0577 repeats; the question stays carried.

Q3. One legal line or two. A test requires every web page footer line to equal search.legal (static-page.logic.test.ts:154), and nine web content files plus the report carry the long line. RR-0577 was shown the search page only. A (recommended, built now, and what the Files line assumes): change search.legal only; :153 (footer.legal equals the long short line) stays and :154 is replaced by an exact pinned search.legal string with a dated note that names the dropped 2026-11-11 phrase; the eight F06 web descriptors and census/web-product.json keep their sentence that the legal line equals the search page's search.legal as history, since editing them would move eight sets of web golden fingerprints (a later card, with his answer); the web search footer then reads shorter than every other web footer. B: shorten every footer too (nine content files, static-page.logic.test.ts:39, web-landing tests :57 and :33, web_landing.sample.json). His 2026-11-11 words "add not legal advice as well" are quoted at parcelScreens.golden.test.ts:260-261, so A drops that phrase from the search pages only.

Q4. A remembered semi answer cannot be changed on this phone until sign-out, so a wrong tap is final; no control is built. Built now as that; carried. Q5. Item 8 covers the 42 listed cities after a comma and postal codes not starting with M (PSM:81-88, PSM:106-111); PSM:63-68 gives the reason: a broader match would refuse real Toronto addresses. "108 yonge ottawa" and any unlisted city show nothing until Enter. His walk words were "ottawa or any city" (PHONE-WALK-FINDINGS-20261126.md) and RR-0516 says when the city is typed, so the list is carried as a question; built now as the list.

#### 8. UNVERIFIED
- Whether the loading content overflows on his phone. Ten lines (src/lib/parcels/what-we-checked.ts:105-129) come to about 335 px at 14/20 (the seat's arithmetic), so they overflow only at large text sizes; not measured; a test at font scale 2 asserts the pinned block sits outside the ScrollView. The pinned button fixes it either way.
- No test was run. Readers of the report-page props folder (report-mobile.logic, parcels-lookup-page.logic, mctest sweep, rule-lists-table.logic) were not opened; they should not move since no file is added or removed there.
- Whether a closed flag list must have every flag used; item 9 leaves busy (SemiQuestionBinding.tsx:32) with no row.
- What neighbourhoods.name holds and how many lots have none (no database access).
- Whether the two review-template packs are regenerated by hand.
- Specs 90, 99, 100, 128 and 136 were searched, not read whole.
- Daylight gap seen, not on this card: the shelf is dark (PS:217-226; _layout.tsx:54). Task-479 part 3 looks like its home.
- Weight 800 on the system face: iPhone yes by the OS, Android falls to bold; not measured on his phone.
- That a disabled query returns seeded data on the report screen (item 14).
- What the server match address reads for "83 ulster st".
- No script writes the twelve search web goldens or the props member of the six report-page props goldens; the one-off node calls named in section 4 are not written or run yet.

#### Critical Files for Implementation
- /Users/brettpreston_macmini/Buildo-wt-board/mobile/src/components/surfaces/SearchBinding.tsx
- /Users/brettpreston_macmini/Buildo-wt-board/mobile/src/components/surfaces/ReportBinding.tsx
- /Users/brettpreston_macmini/Buildo-wt-board/mobile/app/(app)/parcel-tool/semi-question.tsx
- /Users/brettpreston_macmini/Buildo-wt-board/mobile/src/hooks/useParcelLookup.ts
- /Users/brettpreston_macmini/Buildo-wt-board/src/app/api/parcels/lookup/types.ts

Plan review round 1: 76 folded, 0 task, 0 ruling, 0 wontfix, 1 pile; grounder docs/reports/reviews/task-480/GROUNDER-PLAN.md; triage docs/reports/reviews/task-480/TRIAGE-PLAN.md
plan-compliance-inc-1-2#1 HIGH folded report-soft #655f55
plan-compliance-inc-1-2#2 HIGH folded a miss included, so
plan-compliance-mobile-90#1 MED folded Every colour class i
plan-compliance-mobile-90#4 MED folded Existing report toke
plan-compliance-mobile-90#5 MED folded RR-0532 W3, W4 B, W7
plan-compliance-mobile-90#6 MED folded carry no inset of th
plan-compliance-mobile-98#1 HIGH folded The title part reads
plan-compliance-mobile-98#2 HIGH folded a miss included, so
plan-compliance-mobile-98#4 MED folded A (recommended, buil
plan-compliance-mobile-98#5 MED folded RR-0532 W3, W4 B, W7
plan-compliance-mobile-99-p1#1 HIGH folded adds the semiAnswers
plan-compliance-mobile-99-p1#3 MED folded a seeded checking re
plan-compliance-mobile-99-p1#4 MED folded RR-0532 W3, W4 B, W7
plan-compliance-mobile-99-p2#3 MED folded Reads use a selector
plan-compliance-mobile-99-p2#4 MED folded holding the answer o
plan-compliance-mobile-99-p2#5 MED folded report-soft #655f55
plan-compliance-ms-1-2#1 HIGH folded report-soft #655f55
plan-compliance-ms-1-2#4 MED folded the card's lookup fl
plan-compliance-plan-protocol#1 MED folded report-soft #655f55
plan-compliance-plan-protocol#2 MED folded a miss included, so
plan-compliance-plan-protocol#4 MED folded the card's lookup fl
plan-compliance-plan-protocol#5 MED folded A (recommended, buil
plan-compliance-plan-protocol#7 MED folded Persisted like recen
plan-compliance-step-132#1 MED folded A (recommended, buil
plan-compliance-step-132#2 MED folded RR-0532 W3, W4 B, W7
plan-compliance-step-132#3 MED folded the card's lookup fl
plan-compliance-step-132#4 MED folded report-soft #655f55
plan-compliance-surface-136#1 MED folded the FE-15 canaries (
plan-compliance-surface-136#4 MED folded The title part reads
plan-compliance-surface-136#6 MED folded A (recommended, buil
plan-engineering-eng-all#4 MED folded render inside a 375
plan-engineering-eng-all#5 MED folded a PASS or FAIL list
plan-engineering-eng-all#6 MED folded Every colour class i
plan-error-paths#2 HIGH folded Written only when th
plan-error-paths#5 MED folded openReport keys the
plan-error-paths#6 MED folded While the lines play
plan-error-paths#7 MED folded with no cap (one sma
plan-ux#1 MED folded A wrong tap is final
plan-ux#2 MED folded Persisted like recen
plan-ux#3 MED folded Q5. Item 8 covers th
plan-ux#4 MED folded report-soft #655f55
plan-ux#5 MED folded carry no inset of th
integration#1 HIGH folded static-page.logic.te
integration#2 HIGH folded Web goldens: ON, cor
integration#3 MED folded search-routing.logic
integration#4 MED folded the eight F06 web de
integration#5 MED folded The props member of
integration#6 MED folded addr is the address
integration#7 MED folded Order against other
reality-check#1 HIGH folded take semi=answered a
reality-check#2 MED folded a tapped row shows w
reality-check#3 MED folded The tapped row shows
reality-check#4 MED folded Existing report toke
reality-check#5 MED folded It names the 42 citi
reality-check#6 MED folded The rolling wheel of
reality-check#7 MED folded Mock details: the 26
regression#1 HIGH folded take semi=answered a
regression#2 MED folded A wrong tap is final
regression#4 MED folded A (recommended, buil

---

#### Web half (plan addition v2, 2026-12-01; RR-0584, RR-0585, RR-0587; reviewed alone per RR-0650)

PLAN ADDITION (web half) v2, task-480. Read-only: nothing was written and no test was run.

Tip read: 1c2a4b20c, wf2/board. Card 9 (task-474) is folded here. Rulings were read at their headings in MD: RR-0575, RR-0576, RR-0577, RR-0583, RR-0584, RR-0585, RR-0587, RR-0638, RR-0639. The grounder files were read: GROUNDER-PLAN.md, QUESTIONS-RULED.md.

Short names are PLAN-v2's, plus these:
- WSB = src/components/surfaces/web/SearchBinding.tsx
- MW = src/lib/surfaces/maxbld-web.ts
- SB9 = src/components/surfaces/web/StaticBinding.tsx
- ICO = src/components/surfaces/web/staticIcons.tsx
- PAR = src/tests/surfaces/search-parity.golden.test.ts
- WUI = src/tests/surfaces/search-web-binding.ui.test.tsx
- CON = src/tests/surfaces/surface-conformance.logic.test.ts
- SC = scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_search.content.json
- SPV8 = ~/Buildo-scratch/mcfrontend/small-pages-v8/search.html

#### 0. Facts that shape the web half (this tip)

A. Scope is ruled (RR-0587 D1 = A). The web half covers items 1 to 7 and the shared strings. Items 8 to 13 are owed by the card that switches the web lookup on.

B. The page is switched off.
- MAXBLD_WEB_LIVE is false (MW:19).
- page.tsx:23 mounts WEB_STATIC_SITUATION (MW:27-30), which has no recents.
- Every control is disabled (SearchPageClient.tsx:17).
- After sign-in a person lands on /account (host-policy.ts:139).
- The other states exist only as goldens and tests.

C. Card 9 did not give the search page a top bar.
- searchWebTree is header, box, reports-left, chips, notices, then footer (WSB:283-293). There is no bar.
- The shared bar is the private `barNode` (SB9:649-663), with classes in WEB_STATIC_LAYOUT (SB9:173-181, exported).
- Card 9's own handover, task-474 card :841, says: "task-480 (the web search page) should draw the same header builder ... Card 9 leaves SearchBinding unchanged".
- Card 9 also held the header's Lookup and Tracked Lots links for task-480 (task-474 card :1083, :1085).
- So "keep the Small Pages top bar" (RR-0587 D2) means building it here.

D. PAR allows exactly two ruled differences: the web footer and the phone legal line (PAR:50-77). A web bar reds it on refs and on block order unless PAR names a third difference. v1's "PAR green unedited" no longer holds.

E. The web goldens do have a writer. This corrects GROUNDER Point 3 ("No script writes them").
- buildGoldens in src/tests/surfaces/surface-goldens.ts:95 calls searchWebTree. Its header (:8-9) says a one-line `npx tsx` caller rewrites the goldens.
- T7 (src/tests/surfaces/admin-media.golden.test.ts:34-44) pins all 93 web goldens byte for byte.
- The fingerprint covers the descriptor and the content file (screen-checks.mjs:232-236). So every commit that edits SC or mobile_parcel_search.descriptor.json rebuilds all twelve .web.json files with that writer.
- Point 3 also stands, and is wider now: the title node is forced by PAR, and with items 1 to 7 every one of the twelve props changes, not two.

F. The glass is already in the closed icon list as `search` (ICO:17, the same path as SPV8:318). There is no `clock`. The web search binding renders no icon today. The C-8 exception table lists StaticIcon for STATIC only (CON:578).

G. Line drift in PLAN-v2: the T3 equality "footer.legal equals search.legal" is now at static-page.logic.test.ts:166 (PLAN-v2 cites :154).

#### 1. Items on the web search page

**Item 1. Placeholder**
- Today: the ref `search.input.placeholder` (WSB:154) reads "Enter a Toronto address" (SC:14). No placeholder colour is set: the input class is `flex-1 ph-no-capture` (WSB:90).
- Change: the text arrives through the shared key (SC:14, PLAN-v2 commit 6). Add to L.input a placeholder colour aimed at the inner input, `[&_input]:placeholder:text-report-soft` (Q1's built default, same as the phone).
- Done by: the existing TextInput. No renderer change.
- Red first: WUI new case (h), the input class holds the placeholder token.
- Rests on: MD:2677 item 1; Q1 carried.

**Item 2. Glass on the right**
- Today: the bar holds the TextInput, then a Loader only while fetching (WSB:144-160). There is no glass.
- Change: one right-hand slot, a Group `go` sized h-11 w-11. It holds the Loader while fetching, otherwise `Icon search` (h-5 w-5, text-report-muted, aria-hidden by ICO:31). Bar padding becomes pl-5 pr-1.5, min-h-[52px] (MOCK:43).
- Done by:
  - the Icon entry `search`, which already exists (ICO:17);
  - a renderer case `Icon` returning `<StaticIcon/>` in WSB:391-439;
  - a CON:578 entry `SEARCH: { StaticIcon: '@/components/surfaces/web/staticIcons' }`. The import must use that exact module path.
- Red first: WUI (f), exactly one slot child: the icon at rest, the Loader when fetching, never both. CON's C-8 run reds until the exception exists.
- Rests on: RR-0587 D2, MD:2677 item 2.

**Item 3. Logo and spacing, under the Small Pages top bar**
- Today: header `pt-10 pb-6`, wordmark text-2xl bold, tagline mono 11 px (WSB:74-77). Column px-4 (WSB:73). No bar (fact C).
- Change, the centred lockup to the MOCK sizes:
  - 96 above, 36 below, gap 6 (MOCK:38);
  - with the drop-down open, 44 above and 24 below (MOCK:163); header() takes the situation and keys on showCount, as the phone does;
  - wordmark 800, 40/44, tracking -0.035em, accent report-amber-ink (MOCK:39; Inter 800 is loaded at layout.tsx:24);
  - tagline 600 9/12, tracking .18em, report-soft, not mono (MOCK:40);
  - column px-5 (MOCK:31).
- Change, the bar, built as the first child of the screen with testID `parcel-search-bar`:
  - the wordmark links to `/` (refs search.wordmark.max and .bld, which already exist);
  - one link, "Account", to `/account`, new key nav.account (default; see W1);
  - classes come from WEB_STATIC_LAYOUT (bar, container, barInner, navLinks, wordmark, wordmarkBld, navLink), never copied.
- Done by: existing Mantine Text drawn as the Next Link, as SB9:1150 does. This is one renderer line in the WSB Text case (WSB:398-399). The Group case gains `component`, as Stack has at WSB:393. Links are not disabled by the live switch (the WSB:418 rule).
- Red first:
  - WUI (g): the bar is first; its links' hrefs; its classes equal WEB_STATIC_LAYOUT's; its links stay enabled with runtime.disabled.
  - WUI (h): header class at rest and open.
  - PAR: new RED case, the bar removed or given an extra ref is reported.
- Rests on: RR-0587 D2, RR-0583 ("modularize the build"), MD:2681.

**Item 4. Reports-left line**
- Today: `mt-3` 13/18 (WSB:98).
- Change: `mt-7`, 11/15, report-soft (MOCK:48). Text unchanged, "until {reset}" kept (RR-0532 W5 A).
- Done by: class only.
- Red first: WUI (h).
- Rests on: MD:2677 item 4.

**Item 5. Recent searches**
- Today: pills in a Group with no title (WSB:188-200). WUI:131-147 counts at least 3 buttons; WUI:156 fires `set_input` by testID.
- Change:
  - a title Text from the new key search.recent.title, with the phone's testID, 600 11/15 uppercase, tracking .1em, report-soft, 40 above;
  - rows stay Buttons (lg, subtle) with the same testIDs, set_input and aria template;
  - each row holds `Icon clock` (18 px, report-field) and the address at 14/20 report-muted, min-h-[46px], gap 12, a hairline above every row but the first (MOCK:49-53);
  - the chip row becomes a Stack.
- Done by: the existing Button, Text and Stack. One Icon entry, `clock`, from MOCK:123 (circle r8.5 and 'M12 7.5V12l3 2', stroke 1.8), added to ICO:12-20 as a path. Named reason: RR-0575 put the clock in the closed icon list and RR-0587 D2 asks for clock rows on the web.
- Red first: WUI (f2) on the static golden: the title ref, one row per recent each with `data-icon="clock"`, testIDs unchanged, set_input still fires. PAR reds without the title (fact D).
- Rests on: RR-0575, RR-0584, RR-0587 D2.

**Item 6. Estimate line**
- Today: in the footer, last (WSB:169, :176). The footer is `mt-auto` (WSB:92) and its legal class is 13/18 report-soft (WSB:95), the same as the static footer's `legal` class (SB9:174).
- Change: the text only, through `search.legal` (SC:15). Position and size do not change: RR-0270 (PAR:50-54) puts it in the footer, and the web footer stays the same as every other web footer.
- Done by: nothing new.
- Red first: none new. WUI:72 reads the key live.
- Rests on: RR-0577, RR-0270; Q3 carried (W3).

**Item 7. Space between the entry and the suggestions**
- Today: drop has no padding (WSB:82); rows `px-4 py-2` (WSB:83); message `px-4 py-3` (WSB:85).
- Change: drop `pt-2.5 pb-1.5`; rows `min-h-[52px] px-5 py-1.5`; message `px-5 pt-3.5 pb-3` (MOCK:57, :58, :63).
- Done by: classes only.
- Red first: WUI (h).
- Rests on: MD:2677 item 7.

**Shared strings**
- search.input.placeholder (SC:14), search.legal (SC:15) and search.outside_toronto (SC:18) are drawn by the web at WSB:154, :169 and :262. They change in SC only.
- New keys:
  - search.recent.title (both targets);
  - nav.account (web only). Precedent: the four web-only footer.* keys at SC:2-5, listed at parcelScreens.golden.test.ts:122.
- Rests on: RR-0577, RR-0587 D1.

**Items 8 to 13**
- No web code. The outside line follows showOutside (WSB:260-263), so its string arrives with commit 5.
- Recorded as owed, as RR-0587 D1 asks: the MW:14-17 comment block gains "items 8 to 13 of task-480, and the addr route param never goes in a web URL (S-7)". WUI:163 already pins a lot row's href to exactly /parcel-tool/<id>, so v1's extra S-7 case is not needed.

**Item 14**
- No web caller sends fast or semi. Nothing to change.

#### 2. Commits (PLAN-v2 order)

- Commits 1, 2, 3 and 7: no web file.
- Commit 4: the web goldens are rebuilt only if it edits SC or the search descriptor (T7). UNVERIFIED which files it edits.
- Commit 5 (strings):
  - SC changes, so all twelve .web.json files are rebuilt (fingerprint only) by the surface-goldens writer.
  - Red: T7 (admin-media.golden.test.ts:43) reds on the stale fingerprint before the rebuild. No test edit.
- Commit 6 (items 1 to 7 and Clock; phone and web together, forced by PAR:69-75):
  - WSB, ICO, CON (:578 exception; :282 string pin re-measured), WUI (f, f2, h), SC, the twelve web goldens.
  - binding_web_search.descriptor.json and its census copy: prose (the icon, the recent rows).
  - MW comment.
  - Spec 135: FE-62 dated note (clock joins N1; the web search binding is a second reader).
  - Spec 126 §11b.3 dated note.
  - PAR stays green unedited in this commit.
- Commit 6a (new, web only; directly after 6): the top bar.
  - WSB, SC (+nav.account), the generated slice.
  - The phone goldens (fingerprint only; search-golden-capture.ts --write) and the twelve web goldens.
  - PAR: a third named difference, WEB_BAR_REFS = nav.account, search.wordmark.bld, search.wordmark.max, plus `isWebBar` removed before the comparison; the bar must be the first child; one RED case.
  - parcelScreens.golden.test.ts:122 list (+nav.account); CON:282 pin +1; WUI (g).
  - Spec 126 note naming the third difference (RR-0587 D2).
  - Reason for a separate commit: it is the only commit that edits PAR, and it reviews on its own.

#### 3. Web paths for the Files line

Already on the line: WSB, the twelve .web.json files, SC, the generated slice, parcelScreens.golden.test.ts, the .mobile.json files.

Add:
- src/components/surfaces/web/staticIcons.tsx
- src/lib/surfaces/maxbld-web.ts
- src/tests/surfaces/search-web-binding.ui.test.tsx
- src/tests/surfaces/search-parity.golden.test.ts
- src/tests/surfaces/surface-conformance.logic.test.ts
- scripts/surfaces/platform_shared/F14/surfaces/binding_web_search.descriptor.json
- scripts/surfaces/_schema/census/web-product.json
- docs/specs/02-web-admin/126_maxbld_surface_standard.md
- docs/specs/02-web-admin/135_mcfrontend_decisions_register.md

Add only if its generator --check moves:
- docs/specs/02-web-admin/136_mcfrontend_handbook.md
- docs/reports/generated/127-surface-registry.md

Readers checked and left unchanged:
- src/tests/surfaces/surface-goldens.ts: run, not edited.
- admin-media.golden.test.ts: the count stays 93.
- site-footer.logic.test.ts:61 and site-footer.ui and site-footer-route.ui: the footer is unchanged.
- web-daylight.logic.test.ts:49, :73: every new class is a report-* token at globals.css :94-129.
- search-reports-left.logic.test.ts:147.
- nav-by-route.logic.test.ts:388.
- maxbld-web-pages.logic.test.ts:182.
- web-landing.ui.test.tsx:258.
- bindings.json: the mapping and exports do not change; Icon is admitted by the CON exception, as on STATIC.
- SB9: WEB_STATIC_LAYOUT is already exported (SB9:134).
- page.tsx, SearchPageClient.tsx, error.tsx, not-found.tsx.
- static-page.logic.test.ts: its web side is unchanged under Q3 A.

#### 4. Dropped from v1, and why

- W0: ruled A (RR-0587 D1).
- W1 and W2: ruled yes (RR-0587 D2). Replaced by the narrower W1 below.
- The 474 collision section: card 9 is folded (1c2a4b20c) and closed (RR-0639).
- "WSB shifts by four lines": stale.
- "PAR OFF, green unedited": reversed by fact D, for commit 6a only.
- The commit 4 S-7 test: WUI:163 already pins it.
- The commit 2 MW comment: moved to commit 6.
- The rule-list section: not re-run at this tip.
- "Items 9 to 13 have no page": restated as owed, per the ruling.

#### 5. Open questions

**W1. Links in the search page's top bar.**
- The question: SPV8:315 draws Lookup, Tracked Lots and Account. Tracked Lots has no web page and no host row (host-policy.ts:40-73), so the link would be refused. Lookup is this page, and it is not where sign-in lands while the switch is off (host-policy.ts:139).
- Recommend: the wordmark and Account, as the signed-in pages draw them (static-page.json:1769-1779). Lookup and Tracked Lots go with the card that switches the lookup on.
- Rule: RR-0587 D2 and D1.
- Default if he does not answer: wordmark and Account.

**W3. Q3 (one legal line or two).** Still carried in QUESTIONS-RULED.md.
- Recommend: A.
- Rule: RR-0577.
- Default: A. The web search footer then reads shorter than the other web footers.

**W4. Q1 (placeholder grey).** Still carried. One answer serves both targets.
- Recommend: report-soft.
- Rule: Spec 117 §3.5.
- Default: report-soft.

**W5. Search footer classes.**
- The question: the search footer uses its own layout (WSB:92-96, :176); the other pages use SB9's footer classes. Card 9 :841 advises the static FooterLayout.
- Recommend: the static footer classes, for one look (RR-0583).
- Default: unchanged, because no ruling names it. Cost if yes: classes only, site-footer.logic.test.ts:61, goldens already rebuilding.

#### 6. UNVERIFIED

- No test, generator or render was run, and the web page was not pictured.
- Whether `[&_input]:placeholder:` beats Mantine's placeholder colour inside @layer mantine (Spec 126 §11b.4). The fallback is a classNames prop in the TextInput case (WSB:400-411).
- Whether the phone's title node and glass slot carry testIDs. The web must copy them, because PAR:74 compares block order.
- The new value of the CON:282 string pin (669 today). It must be measured.
- Whether any lock forbids one binding module importing another binding's class table, and how much client bundle the WEB_STATIC_LAYOUT import adds.
- Whether SV-SBIND reads an Icon node's `name` in a search golden. It passes on static goldens.
- Whether commit 4 edits SC or the search descriptor.
- Whether the 135 note regenerates 136 or 127.
- Whether the sticky bar and the screen's min-h-screen overflow by 64 px at 1440.

#### Critical Files for Implementation
- /Users/brettpreston_macmini/Buildo-wt-board/src/components/surfaces/web/SearchBinding.tsx
- /Users/brettpreston_macmini/Buildo-wt-board/src/tests/surfaces/search-parity.golden.test.ts
- /Users/brettpreston_macmini/Buildo-wt-board/src/tests/surfaces/search-web-binding.ui.test.tsx
- /Users/brettpreston_macmini/Buildo-wt-board/src/components/surfaces/web/staticIcons.tsx
- /Users/brettpreston_macmini/Buildo-wt-board/src/tests/surfaces/surface-goldens.ts

#### Web half: round 2 folds (grounder docs/reports/reviews/task-480/r2/GROUNDER-PLAN.md; these change the web half above and win where they differ)

1. **Preamble.** Add 126:963 (§11b.3) and 126:1032 (§11b.7) to the read list, and record the reading before lock.
2. **Item 1.** Rests on RR-0651 (report-soft). SC:14 becomes "Search Toronto Addresses" and is pinned in the red.
3. **Item 5.** Title and rows share one conditional, hidden when `s.recent` is empty. Rows keep `s.recent` order (the source is newest first). WUI (f2) seeds three recents and asserts that row order. It also asserts the title is absent on the static golden.
4. **Item 6.** Reword to "position and size unchanged; the footer keeps its own classes (W5 default)". Cite RR-0651 and RR-0577. SC:15 becomes "This is an estimate, not 100% accurate."
5. **Item 7.** Add "no district line (RR-0651)".
6. **Shared strings.** Write SC:14, SC:15 and SC:18 verbatim (SC:18 "MaxBLD covers Toronto addresses only."). Name the reds: T7 (admin-media.golden.test.ts:43), the CON:282 pin, the parcelScreens pins, and the static-page pin.
7. **Commit 5.** Also run `search-golden-capture.ts --write` then `emit-mobile-surfaces.mjs --write` (phone fingerprints). Add static-page.logic.test.ts: replace the :166 equality with an exact pin of the new search.legal plus a dated note naming the dropped phrase, keep :165, and make it red first.
8. **Commit 6.** Run the 136 and 127 generator `--check` and include whichever moves. List the Spec 135 FE-62 note as required. Add WUI (g) a 375 px class case: no fixed width on the bar, lockup, clock row or drop, and the column stays `w-full max-w-md px-5`.
9. **Commit 6a.** One PAR assertion: exactly one `parcel-search-bar` node, and its refs appear once.
10. **§3 Files.** Remove "static-page.logic.test.ts: its web side is unchanged under Q3 A". List it as edited. List 136 as required if its `--check` moves.
11. **§5.** Delete W3 and W4 (ruled, RR-0651). Keep W1 and W5 as stated defaults (RR-0651: they "stay at their defaults").

Plan review round 2 (the web addition only, RR-0650): 26 folded, 0 task, 0 ruling, 0 wontfix, 3 pile, 13 rejected with the ruling or file:line named; grounder docs/reports/reviews/task-480/r2/GROUNDER-PLAN.md; findings docs/reports/reviews/task-480/r2/FINDINGS-PLAN.md

#### Round 3 folds (full round on the whole plan; grounder docs/reports/reviews/task-480/GROUNDER-PLAN.md; these change the phone plan and the web half above and win where they differ)

Order of writing. "Web" means the web half; "item N" is PLAN-v2.
1. Section 7 (phone), items 1, 8, 10, and web half section 5. Replace every "carried" label for Q1, Q2, Q4, Q5 and the Q3 line with: "Q1 to Q5 are ruled at their defaults (RR-0651), operator verbatim: I'll accept your recommendations for questions 1-5 on task 480." Delete "(Q1 stays carried)", "(Q4 carried)", the "the file stays on the Files line for that answer" clause, and "the question stays carried". Delete the W3 and W4 paragraphs of the web half section 5; keep W1 and W5 as defaults (RR-0651). Delete the line "static-page.logic.test.ts: its web side is unchanged under Q3 A." from web section 3.
2. Item 9 (semi page). Add: "the tap calls lightImpact() from mobile/src/lib/haptics.ts and a failed answered read calls errorNotification(); no spring is built (Reanimated is a stand-in in every build, round 1 Point 4)". Add the two calls to the red test of commit 2 (a spy on the helper).
3. Commit 1. Add to the red list: "a throw in the flow on a fast answered read is the generic 500 with no raw error text, as T10 does". Add: "route.ts is not edited: its logInfo and internalError catch already cover the newly legal read". Add: "mobile/src/lib/schemas.ts mirrors the response only (whatWeChecked, :457), so the phone mirror needs no change for fast=1 with semi=answered".
4. Item 10 and commit 3. Add: "the one writer of semiAnswersStore is the success path of useAnswerParcelLookup (UPL:281), recorded as the Writer of the 3.4c row". Add: "a corrupt stored payload is discarded to empty (shape-checked on read, as Engineering Standards 1.3 asks), with a red test". Add to commit 3 red list: "two commits of one answered read leave one entry and notify no subscriber (Spec 99 8.1, 6.3)".
5. Items 9 and 11, and commit 4. Replace "the map page and the semi redirect carry none and keep the stored address" with: "reportRouteAfterAnswer always forwards addr: [parcelId].tsx reads the addr param and passes it to semiQuestionRoute, the semi page reads it and passes it to reportRouteAfterAnswer; only the map page and a deep link with no addr carry none and keep the stored address". Add to commit 4 red list: "lotForm.test.ts (semiQuestionRoute carries addr) and a typed address through the semi page to the report bar title".
6. Item 13. Add: "the 60 s give-up (REPORT_GIVE_UP_MS, RR-0492 item 3) ends the lines as the error ending, so the pinned block then holds the error line and Try again; a refetch that returns held a second time waits for that same give-up". Commit 7 red list: add "toggling isFetching does not flip the loading or pinned-block condition (Spec 99 8.3)".
7. Item 12 and commit 7. Add: "the miss uses new miss-only class keys in reportPage.ts; L.lifecycle, L.lifecycleText, L.retry and L.retryText stay byte-identical, so the loading and error props goldens do not move". Add: "reportPage.ts adds no shadow-report-card and no text-report-page (report-colours.logic.test.ts:98 pins two uses)". Add: "every size lives in PS, reportPage.ts or a layout table, and the Svg glyph numbers are string props as the tick is, so report-no-maths.logic.test.ts stays green".
8. Commits section. Add one sentence: "each commit's red list is run with the Allowed Commands form for specific tests on the files it names, and phone files with the phone Jest runner from mobile/". Add to Acceptance: "no phone build is claimed (Spec 98 section 5 fresh-build proof)".
9. Commits 2, 6, 6a, 7 and web commit 6. Add: "the string-count pins at surface-validate.logic.test.ts:106 and surface-conformance.logic.test.ts:282 are re-measured in commits 2, 6, 6a and 7 (the value is measured, not assumed)". Add to commit 6: "surface-conformance.logic.test.ts:647 is edited in commit 6 (['STATIC', 'SEARCH'])".
10. Web commit 5. Move SC:14: "SC:14 changes in commit 6 only (not commit 5), so mobile/__tests__/parcelScreens.golden.test.ts:293 (RR-0313) reds in commit 6 with a dated note naming RR-0313 as replaced". Commit 5 changes SC:15 and SC:18 only.
11. Web commit 5 pin. Replace the plan of the :166 line with: "the exact pin of the new search.legal carries a dated note that names D-1 a and the MF-72 lawyer check as departed from (RR-0577, RR-0651 item 3), a RED case that LEGAL and search.legal differ on purpose, the :12 header updated, and the MF-72 recheck recorded on the queue row".
12. Web commit 6a and item 3. PAR: "search-parity.golden.test.ts:122, :134 and :146 find the column by testID parcel-search-column, not by index"; replace round 2 fold 9 wording with "the bar subtree holds nav.account, search.wordmark.bld and search.wordmark.max once each; the header keeps its own two"; add "the bar check is exact like the footer's: one parcel-search-bar node, exact sorted ref list equal to WEB_BAR_REFS, first child of the screen, with RED cases for a fourth bar ref and for the bar placed last". Add: "site-footer.logic.test.ts:82 finds the column by testID".
13. Web item 3. Replace "accent report-amber-ink" with: "the lockup's BLD is drawn in report-wordmark, the bar's token, so the page shows one amber (Small Pages search.html:85 --amber-wm); WUI (g) asserts both wordmarks use that token". Add: "the bar is a deliberate second builder: barNode (SB9:649) reads a static page's section parts and the search page has none; its classes are read from WEB_STATIC_LAYOUT, never copied". Add: "this page draws the bar wordmark and the centred lockup together, as Small Pages search.html:315-317 does; the RR-0583 clash question is W6".
14. Web 6a and fact B. Add: "the bar links are exempt from the disabled switch on purpose: the Account link is live while MAXBLD_WEB_LIVE is false; WUI (g) and the MW comment say so". WUI: "WUI asserts the search input still carries ph-no-capture, and that no href on the page, bar included, holds the typed text or addr".
15. Web fact B. Add: "visible today on the live page: items 1, 2 and 3 and the legal line; items 4, 5 and 7 show only in goldens and tests until the lookup switch flips".
16. Web W5. Add: "Cost of the default: the footer, the lockup column and the bar start at three different x positions".
17. Web section 3. Add literal text: "the web-only footer key list is at mobile/__tests__/parcelScreens.golden.test.ts:123". Add: "the FE-62 note says clock is search-only and the staticIcons.tsx header is updated". Change "eight F06 web descriptors" to "nine F06 web descriptors (web_account_delete added)".
18. Line cites (phone commits 2 and 5, section 4). Replace the old cites: "re-measured at 2d799951a: the semi screen starts at static-page.json:4002 (the Continue row keys near :4108), the bar role list in static-page.schema.json near :759, static-page.logic.test.ts planted action case :87 (sections[7]), choices row :94 (sections[6]), LEGAL pin :165, T3 equality :166, header :12; the lane re-measures every cited line before editing".
19. Web section 3, Files additions (plain paths, add to the Files line of the card): src/tests/surfaces/surface-validate.logic.test.ts, docs/reports/generated/127-surface-review-queue.md, src/tests/surfaces/site-footer.logic.test.ts. Move docs/reports/generated/127-surface-registry.md from "add only if" to required: "127-surface-review-queue.md and 127-surface-registry.md are required, regenerated in each commit that edits a descriptor or the census". 136 stays conditional on its --check.
20. Web half, round 2 fold 8 (commit 6, the WUI (g) 375 px class case), a new last sentence: "WUI (g) also asserts min-h-11 on the bar links and the wordmark (44 px touch target, Spec 90 section 9)."

W6 RULED (RR-0652, operator, verbatim: keep both.): the web search page keeps both wordmarks, the Small Pages top bar and the centred lockup, in one amber (fold 13). W1 (bar links: the wordmark and Account) and W5 (the search footer keeps its own classes) stay at their defaults (RR-0651).

The full round on the whole plan (called round 3 in the notes: round 1 the phone plan, an addition-only round kept under r2/, then this one) is the round the gate counts as review round 2. Its outcome block:

Plan review round 2: 45 folded, 0 task, 0 ruling, 0 wontfix, 8 pile; grounder docs/reports/reviews/task-480/GROUNDER-PLAN.md; triage docs/reports/reviews/task-480/TRIAGE-PLAN.md
plan-compliance-mobile-90#1 MED folded WUI (g) also asserts
plan-compliance-mobile-90#2 MED folded the tap calls lightI
plan-compliance-mobile-90#5 MED folded mobile/src/lib/schem
plan-compliance-mobile-98#2 MED folded two commits of one a
plan-compliance-mobile-99#1 HIGH folded the one writer of se
plan-compliance-mobile-99#2 MED folded two commits of one a
plan-compliance-mobile-99#3 HIGH folded reportRouteAfterAnsw
plan-compliance-mobile-99#4 MED folded toggling isFetching
plan-compliance-plan-protocol#2 MED folded Q1 to Q5 are ruled a
plan-compliance-plan-protocol#3 MED folded run with the Allowed
plan-compliance-step-132#1 HIGH folded Q1 to Q5 are ruled a
plan-compliance-step-132#2 MED folded reportRouteAfterAnsw
plan-engineering-eng-all#2 HIGH folded a throw in the flow
plan-engineering-eng-all#3 MED folded the tap calls lightI
plan-engineering-eng-all#4 MED folded a corrupt stored pay
plan-error-paths#1 HIGH folded the 60 s give-up (RE
plan-error-paths#2 MED folded the 60 s give-up (RE
plan-ux#1 HIGH folded reportRouteAfterAnsw
integration#1 HIGH folded the string-count pin
integration#2 HIGH folded 127-surface-review-q
integration#3 MED folded surface-conformance.
integration#4 MED folded search-parity.golden
integration#5 MED folded the miss uses new mi
integration#6 MED folded reportPage.ts adds n
integration#7 MED folded every size lives in
reality-check#1 MED folded the bar subtree hold
regression#1 HIGH folded search-parity.golden
regression#2 HIGH folded the lockup's BLD is
regression#3 MED folded names D-1 a and the
regression#4 MED folded exact sorted ref lis
regression#5 MED folded WUI asserts the sear
regression#6 MED folded the bar links are ex
regression#7 MED folded re-measured at 2d799
regression#8 MED folded SC:14 changes in com

## Implementation Notes
2026-11-30: the accepted mock (Search and Loading Mock v2, screens 1, 2 and 4) is now on disk at ~/Buildo-scratch/mcfrontend/search-loading-v2/index.html (sha256 addde2623a93, saved from its artifact link); the planner starts from it (RR-0533).

2026-11-30 rulings on PLAN-v1 section 7 (~/Buildo-scratch/lanes-20261130/mcapp-480/PLAN-v1.md). RR-0576: Q4 (the by-law date line appears only with View report) and Q5 (the heading fix covers the bar title; the address line in the report body goes to its own card) ruled fine. RR-0577: Q2 the mock's wording is approved: the estimate line reads This is an estimate, not 100% accurate. and the outside-Toronto line reads MaxBLD covers Toronto addresses only. (both replace ruled strings; the plan revises its section 7 Q2 and the pinned tests); the district line under each suggestion: he likes it, whether it is built on this card is asked once. Q3: 24 px between the semi question and the first answer, accepted. Q1 (placeholder grey) not answered.

RR-0584/RR-0585 (2026-11-30): the operator ruled the phone changes apply to the web as well and approved widening this card to phone and web. Plan addition for the web search and semi pages owed, then a further plan review round, before any lane.

RR-0587 (2026-11-30): web half is option A: the web search page only (items 1 to 7 and the shared strings); items 8 to 13 on the web are owed by the card that switches the web lookup on. Web search page keeps the Small Pages top bar; glass right and clock rows as on the phone. Plan addition: ~/Buildo-scratch/lanes-20261130/mcapp-480/PLAN-ADDITION-web-v1.md. Order: after card 9's fix lands.

RR-0650 (2026-12-01, operator, verbatim: "the web addition"): the second plan review round covers the web plan addition only. The addition v2 (read at 1c2a4b20c, after card 9 folded) is appended to the Implementation Plan; source ~/Buildo-scratch/lanes-20261130/mcapp-480/PLAN-ADDITION-web-v2.md.

RR-0651 (2026-12-01, operator, verbatim: "I'll accept your recommendations for questions 1-5 on task 480"): the five questions of docs/reports/reviews/task-480/QUESTIONS-RULED.md:29-53 are ruled at their defaults: 1 the placeholder and small grey lines use report-soft, not the mock's lighter grey; 2 the district line is left off this card; 3 the legal line is shortened on the search page only (A); 4 a wrong semi answer stays until sign-out; 5 the outside-Toronto message while typing covers the 42 listed cities and non-M postal codes only. This also settles W3 and W4 of the web addition; W1 (bar links) and W5 (footer classes) stay at their defaults unless he rules.

RR-0652 (2026-12-01, operator, verbatim: "keep both."): W6 ruled: the web search page keeps both wordmarks (the Small Pages top bar and the centred lockup). Plan review round 3 (a full round on the whole plan, required by the launch gate after card 9 changed two rule lists) is folded in the Implementation Plan.

2026-12-01 taken on the board at lane launch (lane mcapp480, worktree /Users/brettpreston_macmini/Buildo-wt-mcapp480, branch wf2/mcapp480), RR-0240

2026-12-01 commit 0 (lane mcapp480): the MF-102 queue row (RUNNING; FE rows owned: none; the Next free id line already reads MF-105, so it does not move), prereg-MF-102-1.json (round 220, claimed in ~/Buildo-scratch/ids/round-220; no by-law path, nothing moves; rules[] FE-05, FE-18, FE-31, FE-36; totals copied from prereg-MF-104-1.json, the newest prereg on the branch) and the panel record docs/reports/panels/MF-102.json. The launch context file context-r5.md lands with it. fe.53 first: the Spec 126 section 11b.3 rows read are mobile_parcel_search (126:973, SEARCH, MF-35, MF-44) and mobile_parcel_detail (126:971, REPORT: the report, loading and no-report screens); mobile_parcel_semi_question has no 11b.3 row (grep of Spec 126 finds the name nowhere); the section 11b.7 rows read are A2 Search (126:1066), A4 Report (126:1068), W4 Search (126:1085) and W6 Report (126:1087), and the amendments read are the 2026-11-26 note of task-271, the 2026-11-28 notes of task-269, MF-86 and MF-52, and the 2026-11-29 ST.P1 note; none of them changes a row this card draws, so no section 11b.7 amendment applies to this card beyond the dated notes it writes itself.

2026-12-01 commit 1 (item 14, server; PASS or FAIL list from Spec 100 section 3, the frozen consumer contract, written before the tests run): (a) fast=1 with semi=answered on parcelId is accepted (FAIL today: types.ts superRefine refuses it); (b) fast with q, fast with no parcel, fast with any value but 1 and semi with any value but answered stay 400 (PASS today); (c) an unsure lot not yet stored, fast and answered, gets whatWeChecked, page null, no compute, meter not_produced (FAIL today, 400); (d) a stored unsure lot, fast and answered, gets the page, counted once, and a repeat reads already_counted (FAIL today, 400); (e) fast alone on an unsure lot stays held (PASS today); (f) a throw on the fast answered read is the generic 500 with no raw text (FAIL today, 400). The card's lookup flow clause is met by reading: lookup-flow.ts:130 (held reads semi), :134 (the fast read skips the compute) and :142 (the checked view for a lot not held with no stored page) need no change; the red cases run the route through the flow. route.ts is not edited: its logInfo and internalError catch already cover the newly legal read. mobile/src/lib/schemas.ts mirrors the response only (whatWeChecked, :457), so the phone mirror needs no change.

2026-12-01 commit 1 red: the pre-commit related run refused the attempt with only the test and the task file staged (3 new cases red on 400 where 200 was expected; 4 later G5 cases red only by the leaked once-mocks of the refused calls), output ~/Buildo-scratch/lanes-20261201/mcapp480/red-c1.out; green is this commit's hook run (green-c1.out).

2026-12-01 commit 2 (items 9 and 14, phone; PASS or FAIL list from Spec 100 section 4 and Spec 126 section 11b.2, written before the tests run): (a) the semi page has no Continue (FAIL today); (b) a tap selects, gives the light haptic and runs the fast answered read once (FAIL today: the tap only selects); (c) the latch ignores a second tap (FAIL today: Continue's latch only); (d) a failure shows the built error with Try again and the error haptic, Try again shows the question (FAIL today: no haptic); (e) the bar names the lot beside Back (FAIL today: Back only); (f) 24 px from the question to the first answer, 12 between answers (FAIL today: 12); (g) the answered read seeds the checking entry and, with a page, the report entry (FAIL today: the report entry always); (h) on the report screen the seeded checking read alone plays the lines and the held entry is read once with semi=answered (PASS today: the report screen needs no change, pinned by C12); (i) the page table, its schema and the checker take the bar title part (FAIL today). Red: the phone jest run on HEAD code (code changes reversed by patch, not by HEAD copies) red-c2-phone.out: 32 failed in pageTable.logic, semiQuestionScreens.golden, useParcelLookup and semiQuestionPage.behaviour (the last file wholly red: its hook mock no longer offers useSetParcelLookup); reportChecked.behaviour C12 green on HEAD, as (h) says. The web red is the refused commit attempt red-c2.out.

2026-12-01 commit 2 green: phone jest on the whole phone suite (green-c2-phone.out) 1228 passed, 1 failed: mobile/__tests__/useAnswerParcelLookup.hook.test.tsx:35 pins the answered lookup URL parcelId=PIN-777&semi=answered, which item 14 changes to ...&semi=answered&fast=1. DEVIATION, Files line gap: that test file is not on the card's Files line (the plan's integration read missed it), so check-task-files.mjs refuses a commit that edits it, and the lane may not edit the Description; the one-line URL pin is owed by the orchestrator adding mobile/__tests__/useAnswerParcelLookup.hook.test.tsx to the Files line, then a test-only lane commit. Until then the station's mobile-tests step is red on that one case. Generated: the semi slice (emit-mobile-surfaces.mjs --write), the eight semi goldens (semi-question-golden-capture.ts --write), the surface registry; the string pins re-measured 669 -> 666 (surface-validate --check).

2026-12-01 commit 3 (item 10; PASS or FAIL list from Spec 99 sections 3.4c, B5, 6.3 and 8.1, written before the tests run): (a) an answered unsure lot reopened with no route param is not asked and its reads carry semi=answered (FAIL today: the route param only); (b) a stray route value still asks (PASS today); (c) the store keeps the answer by lot, no cap, no address, and a repeat notifies no subscriber (FAIL today: no store); (d) a corrupt payload is discarded to empty (FAIL today); (e) the reset sits inside clearLocalSessionState (FAIL today); (f) the one writer is the answered read's success path, so a failed tap writes nothing (FAIL today); (g) a reopened answered lot sends the fast answered read so its lines play (FAIL today: no fast read with semi). Red: red-c3-phone.out (14 failed, one suite unloadable) and red-c3-c13.out (C13 against the prior hook: no fast answered read). Green: the whole phone suite green-c3-phone.out, 1243 passed, 1 failed (the same off-Files-line hook test useAnswerParcelLookup.hook.test.tsx, recorded at commit 2). Deviation, named reason: semiAnswersStore loads the native MMKV on first use, not at import as recentSearchesStore does, because the report route and the lookup hook module now import the store and four phone test files off the Files line (reportPage.behaviour, reportScreen.gateStability.behaviour, trackedLotRowLegacyHide.behaviour, useTrackedLots) import them with no native MMKV; at import they failed to load. Deviation, writer: the writer is storeAnsweredLookup (useParcelLookup.ts), the success path of the semi page's run of useAnswerParcelLookup, because the mutation variable carries the parcel id only (changing it would move the off-line hook test again). search-routing.logic.test.ts:150 is not moved in commit 3: the semiQuestionRoute call text of [parcelId].tsx is unchanged until commit 4.

2026-12-01 commit 3 split in two: the code commit, then this docs commit with the Spec 99 section 3.4c row, the Spec 99 and Spec 100 dated notes and the regenerated docs/reports/generated/rule-lists-by-kind.md (its mobile-99 size column moves with Spec 99; the page is off the Files line, so it may ride only in a commit with no code file, check-task-files.mjs exemption).

2026-12-01 commit 4 (item 11; PASS or FAIL list from Spec 100 section 4 and Spec 99 section 4, written before the tests run): (a) a lot route from the phone search carries addr, a tapped row its own address, Enter and a recent chip the typed text (FAIL today); (b) map routes carry none and parcelSearchCore.ts (web) does not move (PASS today); (c) addr is capped at 120 (the server q bound) and a blank one adds nothing (FAIL today); (d) the report bar title is addr on every state, a miss included, else the stored match address (FAIL today: the stored address only); (e) addr travels the semi detour both ways (FAIL today). Red: red-c4-phone.out (11 failed) and the refused attempt red-c4.out (search-routing.logic.test.ts:150, the redirect call text).

2026-12-01 commit 4 green: the whole phone suite green-c4-phone.out after the route pins were moved (parcelSearchScreen.behaviour 5, surfaceRenderer.smoke 1, parcelScreens.golden 1: each lot route now carries addr), 1 failed (the same off-Files-line hook test). The phone search goldens are regenerated (search-golden-capture.ts --write, then emit-mobile-surfaces.mjs --write: three .mobile.json goldens move, the rows' routes); the web goldens do not move (no search content or descriptor edit).

2026-12-01 commit 5 (item 8 and the two ruled strings; PASS or FAIL list from Spec 100 section 4 and Spec 126 section 11b.2, written before the tests run): (a) the outside-Toronto line shows while typing for a listed city after a comma or a non-M postal code, rows hidden (FAIL today: Enter only); (b) no comma or an unlisted city shows nothing until Enter (PASS today); (c) search.outside_toronto reads MaxBLD covers Toronto addresses only. (FAIL today); (d) search.legal reads This is an estimate, not 100% accurate. on the search pages only, the footer line unchanged (FAIL today). Red: red-c5-phone.out and the refused attempt red-c5.out.

2026-12-01 commit 5 green: the whole phone suite green-c5-phone.out (1255 passed, 1 failed: the same off-Files-line hook test). Generated: the search slice, the twelve phone search goldens (fingerprint), the twelve web search goldens (fingerprint only, through the committed builder buildGoldens of src/tests/surfaces/surface-goldens.ts, called by a one-line uncommitted caller), the surface registry. The MF-72 recheck is recorded on the MF-102 queue row (MF-72 has no row of its own; its lawyer check sits on the launch list).

2026-12-01 orchestrator decision (logged in MORNING-DECISIONS.md as an orchestrator decision of 2026-12-01; basis RR-0570, every file that reads what the plan moves belongs on the Files line): the lane adds exactly two paths to both Files lines (Description and plan section 4) with the backlog CLI, every other character kept: mobile/__tests__/useAnswerParcelLookup.hook.test.tsx and docs/reports/generated/rule-lists-by-kind.md. The three recorded deviations (the node_modules link, the lazy MMKV load, the store written by storeAnsweredLookup) are accepted. Test-only fix: useAnswerParcelLookup.hook.test.tsx:35 now pins ...&semi=answered&fast=1; red red-hookpin.out (1 failed, the old pin), green green-hookpin.out. Plus the plan's red case against the real writer (useParcelLookup.test.ts, two commits of one answered read through storeAnsweredLookup leave one entry and notify no store subscriber): it passes on HEAD, because the store's same-value guard landed in commit 3; it pins that guard through the writer.

2026-12-01 commit 6 (items 1 to 7 and Clock, phone and web; PASS or FAIL list from Spec 117 section 6.1, Spec 126 section 11b.2 and FE-62 N1, written before the tests run): (a) the placeholder reads Search Toronto Addresses in report-soft on both targets (FAIL today: Enter a Toronto address, #4d4841 on the phone, no colour on the web); (b) one 44 px slot at the right of the bar, the glass at rest and the spinner while fetching, never both, no left icon (FAIL today); (c) the lockup at 96/36 with gap 6 at rest and 44/24 with the drop-down open, the wordmark 800 40/44, the tagline 600 9/12, sides 20 (FAIL today); (d) the reports-left line 28 above at 11/15, until {date} kept (FAIL today); (e) Recent searches: a title, then one row per recent search newest first with a clock, the address and a hairline above every row but the first, testIDs and set_input kept (FAIL today: pills); (f) the phone estimate line pinned after the scroll, outside it, in every state (FAIL today: last column child); (g) the drop-down 10 above and 6 below, rows 52 with sides 20, the line rows 14/20/12 (FAIL today); (h) Clock joins the phone icon table and clock the web closed icon list (FAIL today); (i) the parity lock stays green unedited (PASS expected).

2026-12-01 commit 6 red and green: red red-c6-phone.out (the phone jest run on HEAD code, 5 failed in parcelScreens.golden and surfaceRenderer.smoke) and the refused attempt red-c6.out (5 failed in search-web-binding.ui, cases f, f2, g and h); green: the whole phone suite green-c6-phone.out (1259 passed) and this commit's hook run. Built on both targets: the placeholder key and colour, the right-hand slot, the lockup at rest and open, the reports-left line, Recent searches (new key search.recent.title; Clock in the phone icon table, clock in the web closed icon list, the C-8 exception SHARED_REPORT_RENDERERS.SEARCH with StaticIcon only, surface-conformance.logic.test.ts:647 now ['STATIC', 'SEARCH']), the drop-down air; the phone legal line pinned after the scroll. search-parity.golden.test.ts green unedited. Named reasons: the search page gets its own column class searchColumn (px-[20px]), because L.column is the shared column of six other phone pages whose goldens must not move; the phone layout rule admits font-extrabold (the mock's 800); REPORT_HEX gains soft and field (the placeholder and the clock as prop values). Descriptor prose: three why fields of mobile_parcel_search.descriptor.json named the chips (now the Recent searches rows) and binding_web_search docs.purpose names StaticIcon; census entries synced. Generated: the search slice, the twelve phone and twelve web search goldens (layout and fingerprint), the surface registry and review queue, Spec 136 (the FE-62 note), rule-lists-by-kind.md. String pins re-measured with surface-validate --check: 666 -> 667. Dated notes: Spec 100 section 4, Spec 126 section 11b.3, Spec 135 FE-62; the maxbld-web.ts comment names items 8 to 13 and the addr param as owed by the row that flips the live switch.

2026-12-01 commit 6a (the web top bar; PASS or FAIL list from Spec 126 section 11b.3, FE-07 parity and Spec 90 section 9, written before the tests run): (a) the web search page opens with the Small Pages top bar, the screen's first child, its classes read from WEB_STATIC_LAYOUT (FAIL today: no bar); (b) the bar holds the wordmark (a link to /) and Account (a link to /account, new web-only key nav.account), W1 default (FAIL today); (c) both wordmarks draw BLD in report-wordmark, one amber, RR-0652 keep both (PASS for the lockup since commit 6, FAIL for the bar); (d) the bar links reach 44 px (min-h-11) and stay live while the switch is off (FAIL today); (e) the parity lock names the bar as its third ruled difference: one parcel-search-bar node, its sorted refs exactly WEB_BAR_REFS, first child, with RED cases for a fourth ref, the bar placed last, the bar removed and a bar on the phone (FAIL today); (f) the parity, footer and render tests find the column by testID (FAIL today: by index); (g) the input keeps ph-no-capture and no href holds the typed text or addr (PASS today).

2026-12-01 commit 6a red and green: red red-c6a-phone.out (the web-only key list, 1 failed) and the refused attempt red-c6a.out (9 failed: the parity lock and the render case g); green: the whole phone suite green-c6a-phone.out (1259 passed) and this commit's hook run. Built: the bar (WSB bar(), a second builder by design, classes read from WEB_STATIC_LAYOUT), the Group case takes component, the Text case draws a same-origin href as the Next Link and takes inherit on a span; nav.account in the content file (web only). The parity lock carries WEB_BAR_REFS and isWebBar and finds the column by testID; site-footer.logic.test.ts finds the column by testID. Generated: the slice, the twelve phone (fingerprint) and twelve web search goldens. String pins 667 -> 668. Spec 126 section 11b.3 dated note names the third difference.

2026-12-01 commit 7 (items 12 and 13; PASS or FAIL list from Spec 100 section 4, Spec 99 sections 6.5 and 8.3 and Spec 126 section 11b.2, written before the tests run): (a) a miss, with or without lines shown, draws the centred no-report screen: the 56 px tile with the document glyph, the heading, the note This lot is not counted against your reports. (new key miss.note), no label and no lines, Back to search 48 px at the bottom (FAIL today: a miss after lines keeps the lines and the label); (b) the loading and error lifecycle trees are unchanged (PASS expected); (c) the label and lines scroll; the end area is pinned after the scroll (FAIL today: one plain View); (d) while the lines play nothing is pinned; when ready the pinned block holds the ready line, View report and then the dates line at 10/14 (FAIL today: the dates line above the end, 13/18, shown while the lines play); (e) the 60 s give-up ends as the pinned error with Try again (FAIL today: not pinned); (f) the screen state reads no isFetching (PASS today).

2026-12-01 commit 7 red and green: red red-c7-phone.out (the phone jest run on HEAD code, 6 failed in reportScreens.golden and reportChecked.behaviour; the commit touches no web code, so the phone run is its red); green: the whole phone suite green-c7-phone.out (1265 passed) and this commit's hook run. Built: missProps (every miss, lifecycle or after lines, through lifecycleProps and checkedProps; HOST is unchanged), miss-only class keys in reportPage.ts (lifecycle, lifecycleText, retry and retryText byte-identical, so the loading and error props goldens do not move; no shadow-report-card and no text-report-page added), the glyph as SvgPolygon and two SvgLine with string props; checkedProps puts the label and lines in a ScrollView (testID checked-scroll) and the end area after it, the dates line in the ready block under View report. New key miss.note in mobile_parcel_detail.content.json (SCREEN_CONTENT_KEYS + miss.note). Generated: the detail slice, the six props goldens' props member by one uncommitted call of the binding (report-page-capture.ts --check current). surface-validate --check unchanged (668 strings: the report props goldens are not SV-SBIND goldens). Spec 100 section 4 dated note.

2026-12-01 orchestrator decision (basis RR-0570, the file-list check): the Files line gains scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json (its three cites of useParcelLookup.ts:303 moved to :321 with commit 3) and src/tests/surfaces/parcel-legacy-oracle.logic.test.ts (search.outside_toronto changed by RR-0577 in commit 5). Both are readers of what the plan moves; the station suite failed on them at 1a80bf54f.

2026-12-01 session 3 fix commit (orchestrator decision of 2026-12-01, basis RR-0570, board 16e8a005d, merged as 89c0402b7; PASS or FAIL list written before the run): (a) the entitlement contract descriptor names useParcelLookup.ts:321, the line of useParcelEntitlement (FAIL at 1a80bf54f: three cites of :303, fix-tune.logic.test.ts D15 and search-reports-left.logic.test.ts A.6 (e) red); (b) the census contracts copy equals the descriptor and the surface registry is regenerated (one line, :303 to :321); (c) the legacy oracle lists "Lots are only available in Toronto." as a ruled change naming RR-0577 and RR-0651 (FAIL at 1a80bf54f: two oracle cases red, the planted RED case gaining a fourth line). Red: red-s3fix.out (the station's own suite output on 1a80bf54f, 4 failed in 3 files; a named-file run from the session is refused by lane-guard B6). Green: this commit's hook run and the station suite on the tip. Nothing else changed in these files.

Session 4 (2026-12-01): round 1 fix of the five findings the separate grounder confirmed (grounder-r1, Granite-Check-Q1: 5 CONFIRMED, 24 REJECTED). p3#1 PageTableBinding: the barTitle guard runs before the empty-value return (red case B7 in pageTable.logic.test.ts). p4#2 lotForm addrParam: a lone high surrogate left by the 120-unit cut is dropped before encoding (red case in lotForm.test.ts; it threw URIError). p2#3 reportChecked C12 stored case pins report-page (shown real by a mutation: the page testID renamed, the case fails 'Unable to find an element with testID: report-page'). p1#3 Spec 135 FE-62 verbatim cite MORNING-DECISIONS.md:2969 -> :2971. p5#1 prereg-MF-102-1 expected_other_moves: the copied lot-size block becomes one no-move line (no reader validates the key). Code changed, so a whole-range round 2 follows.

Session 4 correction: p5#1 is NOT in this fix commit. The commit with the prereg edit was refused by the McBylaws loop gate (loop: FAIL record_missing; a modified prereg is an oracle path and needs a loop record, loop-oracle.mjs:130-139, :144). The edit is withheld (lane dir p5-1-prereg-withheld.patch); the orchestrator decides.

## References
- docs/reports/reviews/task-480/GROUNDER-PLAN.md
- docs/reports/reviews/task-480/TRIAGE-PLAN.md
- docs/reports/reviews/task-480/seat-integration-1.md
- docs/reports/reviews/task-480/seat-reality-check-1.md
- docs/reports/reviews/task-480/seat-regression-1.md
- docs/reports/reviews/task-480/seat-integration-2.md
- docs/reports/reviews/task-480/seat-reality-check-2.md
- docs/reports/reviews/task-480/seat-regression-2.md
- compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
- compliance:eng-all docs/specs/00_engineering_standards.md
- compliance:step-132 docs/specs/01-pipeline/132_step_standard_handbook.md
- compliance:mobile-90 docs/specs/03-mobile/90_mobile_engineering_protocol.md
- compliance:mobile-98 docs/specs/03-mobile/98_mobile_testing_protocol.md
- compliance:mobile-99 docs/specs/03-mobile/99_mobile_state_architecture.md
- compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
- compliance:inc-1-2 backlog/docs/increments/doc-3 - Increment-1-2-requirements.md
- compliance:ms-1-2 backlog/milestones/m-2 - increment-1·c-launch-shared-parts-[1-2].md
- docs/reports/lanes/2026-12-01/mcapp480/GROUNDER.md
- docs/reports/lanes/2026-12-01/mcapp480/TRIAGE.md
- docs/reports/lanes/2026-12-01/mcapp480/REPORT.md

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
- RR-0492 loading: a failure shows right away; lines stay on the ending screens for now; changes RR-0490 3 b — "3. If there is a report - the animation needs to complete but if the it fails then the user should know right away" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2567)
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
- RR-0517 Mock v2: search page, suggestions and no-report accepted; loading keeps the approved animation, the wheel of checks and the late button — "that's not the approved animation- did you just make that up - look at previosu artifacts" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2681)
- RR-0014 McSTORAGE-RULINGS.md:5
- RR-0159 Push 6 recapture; 1·A panel scope
- RR-0518 Loading animation stops on the cover with the live button, builds all options as a fixed set, button timing kept — "perhaps 2. y 3 y 4 y - can Agreed let's see it" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2685)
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
- RR-0546 McWeb card 9 with web account delete approved; card 8 form button approved; every web and app page is Daylight — "1 yes and add teh account delete 2. approved 3. when the push completed. All web is done in Daylight.  Every web or app page is in Dayligtht - no confusion" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2824)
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
- RR-0586 extra report cost removed; five web page decisions
- RR-0662 heart follows Track pattern; terms page for now; storage-gate rule-list row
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
- RR-0270 Web search footer: once, approved — "1. once  -approved" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1061)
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
- RR-0313 Search box says Enter a Toronto address (task-352 question 3) — "c. can't we put in the search box. Enter a Toronto address" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1216)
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
- RR-0492 loading: a failure shows right away; lines stay on the ending screens for now; changes RR-0490 3 b (names RR-0492) — "3. If there is a report - the animation needs to complete but if the it fails then the user should know right away" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2567)
- RR-0516 Walk changes: no Continue on the semi question, no-report screen centred without checks, outside-Toronto message on Enter and when the city is typed (names RR-0516) — "1 y 2 y 3 on enter and when the city is typed." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2677)
- RR-0517 Mock v2: search page, suggestions and no-report accepted; loading keeps the approved animation, the wheel of checks and the late button (names RR-0517) — "that's not the approved animation- did you just make that up - look at previosu artifacts" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2681)
- RR-0518 Loading animation stops on the cover with the live button, builds all options as a fixed set, button timing kept (names RR-0518) — "perhaps 2. y 3 y 4 y - can Agreed let's see it" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2685)
- RR-0527 Semi lots get their own loading animation; interior renovation zooms inside by a cut-away (names RR-0527) — "Interior design - zoom inside - yes agree with your recommendations" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2726)
- RR-0528 Walk fixes split in two cards: search-page fixes, loading-animation work (names RR-0528) — "approved. Can we move anything else forward?" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2730)
- RR-0532 Walk-fix cards: W1 A, W2 A, W4 B, W5 A, W6 B, W8 A, W9 yes; W3 the animation wheel with real numbers or none; W7 to be shown (names RR-0532) — "the only one that looks good is the one in the animation - you either use real numbers in that one or none at all" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2747)
- RR-0533 Card 3: the earlier Tracked Lots mock is the design; the cut-down sketch is rejected (names RR-0533) — "this new version is missing most of the key items" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2752)
- RR-0546 McWeb card 9 with web account delete approved; card 8 form button approved; every web and app page is Daylight (names RR-0546) — "1 yes and add teh account delete 2. approved 3. when the push completed. All web is done in Daylight.  Every web or app page is in Dayligtht - no confusion" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2824)
- RR-0270 Web search footer: once, approved (names RR-0270) — "1. once  -approved" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1061)
- RR-0313 Search box says Enter a Toronto address (task-352 question 3) (names RR-0313) — "c. can't we put in the search box. Enter a Toronto address" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1216)

## Prior reviews and lane reports
### task-480 (this task)
- docs/reports/reviews/task-480/FINDINGS-PLAN.md
- docs/reports/reviews/task-480/FOLD-CHECK.md
- docs/reports/reviews/task-480/GROUNDER-PLAN.md
- docs/reports/reviews/task-480/PLAN-ADDITION-web-v2.md
- docs/reports/reviews/task-480/TRIAGE-PLAN.md
- docs/reports/reviews/task-480/seat-integration-2.md
- docs/reports/reviews/task-480/seat-reality-check-2.md
- docs/reports/reviews/task-480/seat-regression-2.md
- docs/reports/lanes/2026-11-29/BL-MCAPP467/REPORT.md (lane report naming task-480)

## Dependencies
- (none)
