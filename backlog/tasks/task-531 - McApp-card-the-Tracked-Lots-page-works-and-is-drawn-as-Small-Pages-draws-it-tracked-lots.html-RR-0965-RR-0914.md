---
id: TASK-531
title: >-
  McApp card: the Tracked Lots page works and is drawn as Small Pages draws it
  (tracked-lots.html), RR-0965, RR-0914
status: BUILT
assignee:
  - '@lane-mcphone531'
created_date: '2026-12-08T22:40:00Z'
updated_date: '2026-12-09T16:35:00Z'
labels:
  - LANE-PHONE
  - McApp
  - McFrontend
milestone: m-3
dependencies: []
references:
  - docs/reports/reviews/task-531/GROUNDER-PLAN.md
  - docs/reports/reviews/task-531/TRIAGE-PLAN.md
  - docs/reports/reviews/task-531/seat-integration-1.md
  - docs/reports/reviews/task-531/seat-reality-check-1.md
  - docs/reports/reviews/task-531/seat-regression-1.md
  - compliance:mobile-90 docs/specs/03-mobile/90_mobile_engineering_protocol.md
  - compliance:mobile-98 docs/specs/03-mobile/98_mobile_testing_protocol.md
  - compliance:mobile-99 docs/specs/03-mobile/99_mobile_state_architecture.md
  - compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:step-132 docs/specs/01-pipeline/132_step_standard_handbook.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
  - >-
    compliance:ms-1 backlog/milestones/m-3 -
    increment-1·d-detached-house-+-shared-report-page-.md
  - docs/reports/lanes/2026-12-09/mcphone531/REPORT.md
  - docs/reports/lanes/2026-12-09/mcphone531/GROUNDER.md
  - docs/reports/lanes/2026-12-09/mcphone531/TRIAGE.md
type: build
ordinal: 205210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Scope: the Tracked Lots page in the app works and is drawn as Small Pages v8 Daylight draws it (~/Buildo-scratch/mcfrontend/small-pages-v8/tracked-lots.html, built by build.mjs beside it; content.json for its strings). Today, in the operator walk of 2026-12-07, the page did not work: his words 2026-12-08, "now nothing happens and nothing loads". First the page loads the signed-in user tracked lots and each row opens its report; then every state the frame draws is built from the existing content-and-binding pattern and existing components (RR-0667, build with existing components); nothing is invented outside the Small Pages frame and the schema (RR-0964).

Rulings (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md): RR-0965, operator, verbatim: "Let's just build the page in the small pages. We can correct it later - now nothing happens and nothing loads". RR-0914 (walk finding: the tracked lot page did not work). The ruling of 2026-12-07 after it: task-523 proceeds without the Tracked Lots portion (:4730-4733), which left this page owed on a later card: this is that card. Rulings already made on the frame and to be carried where the planner confirms them in the record: RR-0537, RR-0538, RR-0539, RR-0542 (task-269). Daylight is law (RR-0545).

The planner finds first, by reading the code at the board head, why the page loads nothing (the route, the read, the entitlement or sign-in state, the binding) and states it with file:line; whether earlier Tracked Lots cards (task-269, task-484 and the LS cards) built parts that exist but are not reached; the Files line; the size; and which user states reach the page. Corrections to the design come later by his word and are not part of this card. Not in this card: Committee of Adjustment alerts (task-270); the web page unless the planner shows the same read serves both at no extra size.

Files: backlog/tasks/task-531 - McApp-card-the-Tracked-Lots-page-works-and-is-drawn-as-Small-Pages-draws-it-tracked-lots.html-RR-0965-RR-0914.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-51-2.json, docs/reports/panels/MF-51.json, docs/reports/red-evidence/MF-51/, src/lib/parcels/tracked.ts, src/app/api/parcels/tracked/types.ts, mobile/src/hooks/useTrackedLots.ts, mobile/src/lib/trackedLots.ts, mobile/src/components/surfaces/TrackedBinding.tsx, mobile/src/constants/parcelSearch.ts, scripts/surfaces/parcel_product/F17/surfaces/mobile_tracked_lots.content.json, mobile/src/generated/surfaces/mobile_tracked_lots.json, scripts/surfaces/_schema/census/mobile-product.json, scripts/surfaces/parcel_product/F17/surfaces/mobile_tracked_lots.descriptor.json, scripts/surfaces/_schema/census/contracts.json, scripts/surfaces/parcel_product/F17/contracts/contract_parcels_tracked.descriptor.json, docs/reports/generated/127-surface-registry.md, docs/reports/generated/127-surface-review-queue.md, docs/reference/maxbld-report-field-inventory.md, docs/reference/maxbld-report-field-inventory.json, src/tests/fixtures/surfaces/mobile_tracked_lots/, mobile/__tests__/fixtures/surfaces/mobile_tracked_lots.goldens.json, mobile/__tests__/fixtures/tracked.situations.json, mobile/__tests__/trackedScreens.golden.test.ts, mobile/__tests__/trackedPage.behaviour.test.tsx, mobile/__tests__/trackedLotRowLegacyHide.behaviour.test.tsx, mobile/__tests__/useTrackedLots.test.ts, mobile/__tests__/trackedScreen.mount.behaviour.test.tsx, src/tests/parcels-tracked.infra.test.ts, src/tests/report-lot-size-rule.logic.test.ts, src/tests/db/user-tracked-lots.db.test.ts, docs/specs/03-mobile/100_mobile_parcel_cost_tool.md, docs/specs/00-architecture/117_maxbld_brand.md
Plan: PLAN-531-v3 (option C, RR-0974; plan review round 1 folded, F1 to F16), in the Implementation Plan field; board head c23937c7f. Lane mcphone531. McFrontend row MF-51.
Pending Q1 (operator): whether any copy of the phone app other than his walk build is installed. Built as for no; if yes, the server change waits for the new phone build (plan section 7).
User states and earlier cards (task-269, task-484, task-265, LS.5, LS.12): plan section 1.
Rulings added 2026-12-08 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md): RR-0966; RR-0967, operator, verbatim: "A lot with no favorite is option 1"; RR-0969, RR-0970, RR-0971, RR-0972; RR-0973, operator, verbatim: "the address needs to be bigger than the title" and "eliminate the MAX COA Build row"; RR-0974, operator, verbatim: "Option C - the only small change is more spacing between Max Build Line and LAtest Nearby CoA approval and slightly more spacing between Lastest Nearby and the COa address.  Please update this mock to small pages (c) and then proceed with the CARd.  Approved"; RR-0964, operator, verbatim: "All report tasks should be following the schema and the mock - do make up werid stuff not connected to either".
Cause of "nothing loads" (planner, read at the board head): the walk database lacked user_tracked_lots (~/Buildo-scratch/lanes-20261207/walk/web-next-3101b.log:2081); no code fault; the orchestrator migrates the test stack before the walk (plan section 1, O1 to O3).
Not in this card: plan section 6 (frame state 2 New, MF-59; frame state 12 web; retry feedback; the Option 7 rename; dropping the always-null maxCoaBuild; The ™ small and raised: needs one content key (+1, count 683 to 684, two pin files) and a raise the phone cannot draw; carried as a line on the pile after task-521 folds, not a new card (RR-0694); the Small Pages records).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 On a migrated test stack, signed in with a plan, Tracked Lots shows my tracked lots, not the line We couldn’t load your tracked lots. Proven on a live stack by O2 and O3; the database test src/tests/db/user-tracked-lots.db.test.ts is a named close gate; T6 M1 proves it in jest.
- [x] #2 Each lot is one white box. Its top line is the small house mark with "The Building Possibilities Report™", "Report" in amber. Below it is the address, the biggest text on the box (T3; walk).
- [x] #3 A lot whose hearted option can be drawn reads Your favourite: <option>. A lot with no favourite, and a lot whose hearted option cannot be drawn (hidden on its record, Option 3 with no usable unit count, or no page option), reads Option 1 · Detached House (Pitched Roof). The second case is the plan's reading of RR-0967, derived and not ruled (T1-O1 to T1-O7; T3).
- [x] #4 Then Max build <size>, or Max build Not yet evaluated. No box shows Max CoA build, Largest option or View report (T3; T5). In the walk every box reads Max build Not yet evaluated, because MAXBLD_WEB_LIVE is false in the code; sizes are proved by T3 and T6 only, and the operator first tracks lots from a report.
- [x] #5 There is clear space above "Latest nearby CoA approval". The label shows on the first box only, with the green-dot address and date under it. Other lots read "None on record" or "Not checked for this lot" (T3).
- [x] #6 Each box has a chevron at the right, level with the address. Tapping anywhere on a box opens that lot's report (T3; T6 M2).
- [x] #7 Manage shows plain rows with Remove. Remove shows "Removed <address>" with Dismiss. A failed remove shows "We couldn’t remove <address>. Try again." (T3; T4).
- [ ] #8 One lot reads 1 tracked lot · Toronto, ON. The empty page, the loading blocks, the error with Try again and the offline line equal the frame text (tracked-lots.html:463-500); their code is unchanged and the walk checks them; the new row is checked by the class pins of T3 (T6 M3 to M5).
- [x] #9 The goldens are regenerated and every check in plan section 4 passes. The station suite passes; the McFront proof canaries a-f run in the station suite and this card moves none.
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [x] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [x] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [x] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [x] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [ ] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [x] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [x] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [ ] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [ ] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
# PLAN-531-v3 · task-531 · the Tracked Lots page, drawn as Small Pages v8 option C draws it · board HEAD c23937c7ff2e37fd21578282cd042908669ff7d6
Type build. Lane mcphone531 (LANE-PHONE). McFrontend row MF-51. Lane folder docs/reports/lanes/<date>/mcphone531/.
Files: written once in the card Description; this plan does not repeat it.
Known traps: Spec 137 §7.6 sha256:dd765dcdab10
Round 1 folded: grounder Sonnet-Rule-PG531, folds F1 to F16, rulings A to I, and the rulings on the two planner objections (P1 the planner's, P2 ruled (a)). Every cite re-read at c23937c7f; between 50f18a568 and c23937c7f only the task-531 card changed.
Pending Q1 (operator): whether any copy of the phone app other than his walk build is installed. Built as for no; section 7 says what changes if yes.

0. Law and rulings (MORNING-DECISIONS.md; a Reading line is not a ruling)
Design law: ~/Buildo-scratch/mcfrontend/small-pages-v8/tracked-lots.html (option C, RR-0974), with the mock lane's REPORT.md final row spec.
- RR-0965: build the page as the Small Pages draws it. RR-0914: the walk finding. RR-0964: schema and mock only, nothing invented.
- RR-0967: 'A lot with no favorite is option 1'. RR-0967 names RR-0538 and RR-0539; the RR-0542 dialog that chose Largest option is replaced in effect.
- RR-0969 to RR-0971: the white Building Possibilities Report box at the top, with the Lot Intelligence icon. No View report element: RR-0971 verbatim 'and that's it', and RR-0974 (the approved frame has none). This replaces RR-0538 item 3 and RR-0539 Q-B.
- RR-0973 (order of visibility, not drawn order): the address is the biggest, then the title, then the other rows, which are smaller; the drawn order is frame option C, report line first and address second; 'eliminate the MAX COA Build row' replaces RR-0966's row list and RR-0537's CoA number; the logo sits inline with the report line.
- RR-0974: option C approved, with (a) more space above the nearby line and (b) slightly more between its label and the pill.
- RR-0542 2a ('Not yet evaluated') and 2b ('Address not published') stand. RR-0545: Daylight.
- fe.53 reads done: Spec 126 §11b.3 (now 126:973; fe.53 cites :963), §11b.7 (now 126:1056; fe.53 cites :1032) and the A5 row at 126:1081. No route or page is added, so no §11b.7 amendment. The dated note at 126:1084 stays as history, superseded by the Spec 100 §4 note of C2.

1. Cause, user states and earlier cards
Cause: the walk database had no user_tracked_lots (web-next-3101b.log:2081; 12 lines of GET /api/parcels/tracked 500). The 500 came from tracked.ts:205, the list query, against a database without migration 335. No code fault; the card owes the orchestrator steps O1 to O3, not code.
- The chain is built and reached: tracked.tsx, useTrackedLots.ts:80-89 (enabled on the session token), route.ts:76-86, tracked.ts:204-230.
- User states:
- Signed out: AuthGate at mobile/app/_layout.tsx:90 routes to sign-in; the page is not reached.
- Signed in, MaxBLD build: (app)/_layout.tsx:303 draws MaxbldAppGate; while the plan read loads, is offline or fails, the Opening page (MaxbldAppGate.tsx:124-126).
- Signed in with no plan: the MaxbldAppGate no-plan page (MaxbldAppGate.tsx:128-129), and server 403 at route.ts:44-47.
- In the deletion window: Keep your account? (MaxbldAppGate.tsx:131-134); the redirect case goes to Lookup (:135).
- Signed in with a plan: the Slot (:136), the tracked tab (parcel-tool/_layout.tsx:60), the hook enabled at useTrackedLots.ts:86, then route.ts:76-86.
- Server 401 (route.ts:41), 403 (:47) and 429 (:53) reaching the tab draw the error state. Offline is the paused state (trackedLots.ts:48-52, offline at :50).
- Earlier cards:
- task-269 (LS.4, DONE) built the table (migration 335), the API, the converted page and Track this lot on the report ([parcelId].tsx:59, :66); all reached for a signed-in user with a plan on a migrated database.
- task-484 (BUILT) built the heart on the report (ReportBinding.tsx:22-23), reached, and the Your favourite row line (tracked.ts:136-156, TrackedBinding.tsx:74), built but not reached on the board: with the switch off no stored read is made (tracked.ts:219-226), the served optionId is null and the line never draws. Section 3 reaches it.
- task-265 (ST.P1, BUILT) built the record write on track (tracked.ts:249-259), reached only while the switch is on (:250 returns skipped).
- LS.5 task-270 (alerts, LATER) is not built and is out of this card; LS.12 task-287 (WAITS) owns the switch flip.
- The switch: MAXBLD_WEB_LIVE is a source constant, false (maxbld-web.ts:22), and no walk mechanism exists, so every walked box reads Max build Not yet evaluated. A box with no favourite reads Option 1 · Detached House (Pitched Roof), a box with a drawable hearted option reads Your favourite: <name>, and a hearted Option 3 reads Option 1. Sizes are proved by T3 and T6 only. The lane does not flip the flag; an orchestrator walk-tree flip stays outside the card.
- Lane: no code for the cause. T6 proves the real screen with the real hook loads and draws the boxes.
- Orchestrator (not lane commits; no database from the lane):
O1 Before the walk, on the walk test stack only (never dev): node scripts/migrate.js --dry-run, record the pending list in the lane folder, apply it there; stop and ask if the target is not the test stack.
O2 npm run test:db on src/tests/db/user-tracked-lots.db.test.ts (container stack), re-pinned by C1 at :161 to ['o1', null, null, null]. It is the named close gate for AC1.
O3 The operator's phone walk on the migrated stack, against acceptance 1 to 8. The operator first tracks one or more lots from a report. The walk phone bundle is served from the lane tree at C2, not an older install. He is told that the ™ is one run with Report at line size, not drawn small and raised as in the frame (section 6), and that every box reads Max build Not yet evaluated.

2. Row and states mapped (frame line, then the source)
Box = one Button per lot, the whole box a route (fe.36; TrackedBinding.tsx:125-135, kept). Look per tracked-lots.html:42 (.rows > a.rbx):
- Class: h-auto sm:h-auto min-h-[44px] w-full flex-row items-start justify-between gap-3 rounded-xl border border-report-line bg-report-card dark:bg-report-card shadow-report-small pt-4 pb-4 pl-4 pr-3 active:bg-report-tile dark:active:bg-report-tile (tokens tailwind.config.js:24, :26, :36, shadow :68; precedent parcelSearch.ts:273).
- The list becomes 'w-full gap-3 pt-3' (12 px between boxes and above the first, frame --sp-3). Manage keeps the hairline list (parcelSearch.ts:96).
Text column 'min-w-0 flex-1 gap-3' (frame .rbx .txt gap 12, :44):
 a. Head group, gap-[2px] (:45):
 - Title line first: View 'flex-row items-center gap-[6px]' (:47, :57). The mark is a 14 px tile, View 'h-[14px] w-[14px] rounded-[3px] border border-report-wordmark' (tailwind :60, #b45309). Inside it an Svg, viewBox '2 2 24 24', 12x12, with four SvgLine segments 7,20-7,12 / 7,12-14,7 / 14,7-21,12 / 21,12-21,20, stroke #b45309, width 2, round caps, hidden from the screen reader. The geometry is BUILD_LI_MARK (buildAnimation.ts:195-200; src/app/(maxbld)/parcel-tool/icon.svg:1).
 - Then the Text 'text-[12px] leading-[16px] font-semibold text-report-muted': tracked.report_lead 'The Building Possibilities ', and a nested Text 'text-report-amber-ink' (tailwind :53) holding tracked.report_word 'Report™' as one run at line size (section 6).
 - Address second: Text role header, 'text-[22px] leading-[28px] font-bold tracking-[-0.22px] text-report-ink' (frame :46; tracking precedent authPage.ts:60). Contract lots.i.address, else tracked.address_not_published (RR-0542 2b).
 b. Lines group, gap-[2px] (:49). Lines 'text-[13px] leading-[18px] font-normal text-report-muted' (:50); values a nested Text 'font-semibold text-report-ink' (frame .rows .m b).
 1. Option line. When lot.favourite === lot.optionId it reads tracked.favourite, value 'Your favourite: '. Else, when optionId equals TRACKED_OPTION_ONE, it reads tracked.option_one, value 'Option 1 · ' (RR-0967; frame row 2). The name is tracked.option_name_<id>, with {n} from optionUnits (TrackedBinding.tsx:61-65, kept). An unknown id draws no option line (kept). Long names wrap (RR-0973).
 2. Max build: tracked.max_build, value 'Max build '; the value is lots.i.maxBuild or tracked.not_evaluated (RR-0542 2a); a size never shows without its name (kept).
 3. Nearby group, last, 'mt-2 items-start gap-1'. RR-0974 (a): 2 px plus mt-2 is 10 px (frame --sp-2). RR-0974 (b): gap-1, 4 px (frame --sp-1). Frame :60-62.
    - Label tracked.nearby_label, visible on row 0 only, spoken-only after (L.spokenOnly, out of the flow).
    - Pill: L.pill plus self-start (nearbyCoa.address and date; tracked.nearby_found), or the line tracked.nearby_none or tracked.nearby_not_checked. On rows after the first the pill also takes mt-1, so about 14 px sits above it, as the frame keeps its pill margin (read from CSS only).
    - Row 0 with no pill (None on record, Not checked for this lot) reads the label, 4 px, then the line: the plan's reading.
Chevron: Icon ChevronRight 18 px, report-soft, inside a View 'mt-[23px]': at the right, level with the address (frame .oc .chev :59; L.chevron parcelSearch.ts:114 re-pointed).
Removed (built has, frame has not): the Max CoA build Text (TrackedBinding.tsx:89; RR-0973); viewReport (:97-104), TRACKED_REPORT_MARK (parcelSearch.ts:167-172), L.viewReport, mark and viewReportText (:116-118), Z.mark, markViewBox and the three mark hexes; the Largest option text (RR-0967); the nested helper (:56-58).
Manage rows (frame state 4): no box, head group, mark or chevron. Address 18/24 (L.address :103), lines 14/20 (L.line :105), values L.value (:106, unused today). Order: address, option line, Max build, nearby (L.nearby :107), Remove.
Order change: the option line now comes before Max build (today after Max CoA, TrackedBinding.tsx:86-94).
Copy: tracked.remove_failed becomes 'We couldn’t remove {address}. Try again.' (curly, frame state 6).
States (frame line, then where built):
- 1 Lots tracked (:285): lots golden. 3 Honest edge rows: edge_rows. 4 Manage: manage_plain. 5 Removed: manage. 6 Remove failed: remove_failed_address and the remove_failed golden. 7 One lot (:447): one_lot.
- 8 Empty (:463), 9 Loading (:479), 10 Error (:487), 11 Offline (:495): their text equals the frame (tracked-lots.html:463-500; content.json:32-39); their code is unchanged and the walk checks them.
- The goldens are the code's own output, so the new row is checked by the class pins of T3, not by golden equality.
- Not built: 2 New (MF-59, task-270); 12 Web (W7).
Contract and DB fields: address from parcels.address_number and linear_name_full; favourite from user_tracked_lots.favourite_scenario_key (migration 335:25); optionId, optionUnits and maxBuild from parcel_report_records through readStoredRecord; nearbyCoa from coa_applications; count and jurisdiction from user_tracked_lots. maxCoaBuild stays in the contract as always null (types.ts:37, useTrackedLots.ts:46), so the key set is unchanged for an older parser; an older installed phone does not accept the widened row (an o1 row with no size; its refine is useTrackedLots.ts:52). The surface stops reading it, and the descriptor's inputs.field_whitelist drops it.

3. Server rule (RR-0967), src/lib/parcels/tracked.ts
- pickRowOption (:160-180): the favourite's pick (favouritePick :137-156, unchanged), else Option 1, the first of OPTION_SIZES in report order (pageOptionIds()[0], pinned to be o1).
- Option 1 shown with a size the formatter accepts gives its size; otherwise o1 with null size, also when a larger option is shown (the literal reading of RR-0967 and the frame, ruling A(i)).
- No lineage (switch off, miss, stale, gated, uncounted, stored read throws; :196, :219-226) gives the favourite when it is a page option without a unit count, else o1, both with null size.
- Reading of RR-0967, derived and not ruled: no frame state draws a third form, and a houseplex name without its count is the task-484 guard (tracked.ts:142-145). So a hearted option that cannot be drawn (hidden on its record, Option 3 with no usable unit count, or no page option) reads Option 1.
- The largest pick goes. The warning at tracked.ts:152 is reworded to say the row falls back to Option 1; the warning at :176 is deleted with the largest pick.
- The phone's Option 1 id is TRACKED_OPTION_ONE = 'o1' in mobile/src/lib/trackedLots.ts (no side-effect imports, so the root suite can load it); the TrackedLot comment at :27 is rewritten under the dated note.
- Refine: the server copy (types.ts:43) and the phone copy (useTrackedLots.ts:52) widen to 'the favourite or Option 1'. They land in the same commit as the pick, so neither the route parse (route.ts:82) nor the phone parse can refuse a served row in this tree; an installed build with the old refine refuses the list (error state); the repo shows no store or TestFlight record (mobile/app.json 1.0.0, eas.json channels).

4. Commits
In each commit the lane writes the tests first and proves them red at the head before it writes any code; code and tests are never written together.
Red evidence route (ruling C), each output saved once under docs/reports/red-evidence/MF-51/:
- Root-suite tests (src/tests): red is the refused commit attempt with only the red tests staged (the related run at .husky/pre-commit:56), output saved; green in the real commit.
- Phone tests (mobile/__tests__): red by named phone jest runs at the head before the code (npx jest <file> in mobile/), output saved; green after. Where a run cannot be made, the card gets red by reading, green at the station, in the task-503 form.
- The database test is red by reading (the old pin at user-tracked-lots.db.test.ts:161), green at O2.
- The record states plainly which tests were run red and which were not.
C0 (plan-prep, the tool's commit): prereg-MF-51-2.json and docs/reports/panels/MF-51.json.
C1 'Tracked Lots: a lot with no favourite is Option 1, on the server and in both parsers'.
 Step 1, tests first, proven red:
T1 src/tests/parcels-tracked.infra.test.ts: the describe 'L the largest pick' (:262-287) becomes 'O Option 1 when there is no favourite (RR-0967)':
 - T1-O1 no favourite, a larger houseplex or Option 4 stored: optionId o1 with Option 1's size (today o3 or o4).
 - T1-O2 no favourite, Option 1 hidden or not evaluated: o1 with null size and GET 200, while a larger shown option exists beside the hidden Option 1 (today another option; the refine would 500).
 - T1-O3 no favourite and no stored read: o1, units and size null (today null).
 - T1-O4 a favourite with no stored read: its id, no size; a unit-count favourite gives o1 (today null).
 - T1-O5 a hidden favourite, or a key that is no page option: o1 with Option 1's size (today the largest).
 - T1-O6 pageOptionIds()[0] is o1 and equals TRACKED_OPTION_ONE from mobile/src/lib/trackedLots.ts (the F14 pin; it runs in the root suite because pageOptionIds() is a server module).
 - T1-O7 a houseplex favourite whose unit count is 0, not computed or absent: o1 plus one logWarn naming the parcel and the option (today the largest, :612).
 - Cases removed, with the case that covers each: :263 houseplex largest and :630 Option 4 by T1-O1; :267 tie by T1-O1; :272 hidden and :276 not evaluated by T1-O2; :280 warning by T1-O7.
 - Re-pinned in the same file (red today): E (:302-325) to optionId o1 with the other two null; P (:650) to ['o1', null]; :594 to Option 1; :612 to o1 with Option 1's size; :626 to o1; :634 to the favourite as the row option.
 - Re-pinned in the same file, red today (the default lot's largest pick o3 at 3,229 was the old value, Option 1's size is 2,670): S :293 (setup with favourite o3, value kept), F :332, :355 and M :420 to '2,670 sq ft · 248 m²' (null where it is null today).
src/tests/report-lot-size-rule.logic.test.ts:238 re-pinned to { optionId: 'o1', optionUnits: null, maxBuild: null } (the case title at :237 reworded; :235 kept).
src/tests/db/user-tracked-lots.db.test.ts:161 re-pinned to ['o1', null, null, null] (the comment at :160 reworded).
T2 mobile/__tests__/useTrackedLots.test.ts (:32-38): o1 with no size and a null favourite parses (today refused at useTrackedLots.ts:52); o2, o3 and o5 with no size and not the favourite are refused; o1 with a size and a favourite o4 still parses.
Red: the refused commit attempt for T1 and report-lot-size-rule (c1-src-red.out); the phone jest run of T2 at the head (c1-phone-red.out); the database test by reading.
 Step 2, code: tracked.ts, types.ts, useTrackedLots.ts, trackedLots.ts (TRACKED_OPTION_ONE and the :27 comment).
 Contract descriptor, dated note with prior text kept: purpose, data_story and under_126 say the favourite option's size, else Option 1's. Its tracked.ts cites (:31, :38, :209, :219, already stale) are re-pointed to the lines at this commit. Written in census/contracts.json and emitted by --emit-descriptors.
 Generated in C1, in order: the contract descriptor (generate-surface-registry.mjs --emit-descriptors); the registry and the review queue (the plain run); docs/reference/maxbld-report-field-inventory.md and .json (node scripts/analysis/report-fields.mjs --write, after the descriptor and trackedLots.ts edits); then each --check.
 Checks at C1: the hooks (typecheck, lint, report-fields --check, registry --check, the related run); phone jest on useTrackedLots.test.ts; surface-validate --check (stdout unchanged).
C2 'Tracked Lots: the row is the white report box of option C'.
 Step 1, inputs and tests first, proven red:
Fixture mobile/__tests__/fixtures/tracked.situations.json, re-pointed to the frame. lots: P-48 favourite o1 2,670; P-17 o1 2,282; P-9 o1 2,002 with None on record. edge_rows: the state-3 rows of the frame, plus o1 with no size and favourites o2, o3 (4 units), o4 and o5 to o8, so every name key stays used. Every non-favourite row carries optionId o1.
T3 mobile/__tests__/trackedScreens.golden.test.ts (fails today on the old row):
 - Rows (:109-152): row 0 of lots reads, in order, The Building Possibilities Report™, 48 Larchmere Avenue, Your favourite: Detached House (Pitched Roof), Max build 2,670 sq ft · 248 m², Latest nearby CoA approval, 42 Larchmere Ave · 14 Oct 2026. Rows 1 and 2 read Option 1 · Detached House (Pitched Roof).
 - The mark is four SvgLine, hidden from the screen reader, equal to BUILD_LI_MARK's points. The chevron sits in the mt-[23px] View.
 - Class pins as in section 2: box, list, nearby (mt-2, gap-1), address, title. On rows after the first the pill carries mt-1.
 - No drawn text in any golden or named case contains Max CoA build, Largest option or View report.
 - Manage (:153-163): plain rows in the new order, with no title line, mark or chevron.
 - Quoted words (:187-192): option_one, favourite, max_build, report_lead, report_word, curly remove_failed; the keys largest, max_coa and view_report are absent.
 - Equality (:85-93) and every-key-used (:98-102) hold after the capture.
T4 mobile/__tests__/trackedPage.behaviour.test.tsx: :52-59 and :67-76 re-pinned (header, lines in order, no View report); the curly sentence at :102 and :114; :117-122 the unknown option.
T5 mobile/__tests__/trackedLotRowLegacyHide.behaviour.test.tsx (:28-47): the sized row reads Option 1 · Detached House (Pitched Roof) and Max build 2,670 sq ft · 248 m². The empty row (o1, null size) reads Max build Not yet evaluated with its Option 1 line. No Max CoA build; the legacy refusal is unchanged.
T6 new mobile/__tests__/trackedScreen.mount.behaviour.test.tsx, the real tracked.tsx with the real useTrackedLots and a QueryClient; fetchWithAuth, authStore, expo-router, Sentry and safe-area mocked.
 - M1: with a token, one GET of /api/parcels/tracked and the boxes drawn as T3 row 0.
 - M2: a box press pushes /(app)/parcel-tool/<id>.
 - M3: no token, no GET, the Loading state.
 - M4: a 500 draws the error line and Try again; the press sends a second GET whose 200 draws the boxes.
 - M5: an empty list draws the empty page; Search an address navigates to Lookup.
 - M2 to M5 each have a plant twin in the same file: an in-memory case that runs the same check against a wrong value (M2 another lot's route, M3 a token present, M4 a second answer of 500, M5 a list with one lot) and expects the check to fail. No scratch copy of the repo.
src/tests/parcels-tracked.infra.test.ts:371 re-pinned to 'Your favourite: ', and the names lock gains tracked.option_one.
Red: phone jest runs at the head of T3, T4, T5 and T6 (c2-phone-red.out); the refused attempt for :371 (c2-src-red.out); M2 to M5 by their plant twins.
 Step 2, code: TrackedBinding.tsx (rowLines, row, the dated header note); parcelSearch.ts (new layout keys and TRACKED_LI_MARK; retired keys as section 2); the content file (-largest -max_coa -view_report, +option_one +report_lead +report_word; new values for max_build, favourite and remove_failed).
Census row in census/mobile-product.json, dated note with prior text kept: purpose, render.list.item_archetype, checks[0].why, checks[2].why (the curly apostrophe), limitations[0], and the field_whitelist without maxCoaBuild.
Specs: Spec 100 §4 dated note and a dated note at Spec 100:118 (the MAX COA BUILD row is removed, RR-0973); Spec 117 §6.3 dated note (the option C row and its 14 px mark).
 Generated in C2, in order: the eight *.mobile.json (tracked-golden-capture.ts --write); the slice and goldens.json (emit-mobile-surfaces.mjs --write); the descriptor (--emit-descriptors); the registry and the review queue (the plain run); the inventory (report-fields.mjs --write, after the binding and descriptor edits); then every --check.
 Checks at C2: the hooks; phone typecheck; phone jest on T3 to T6, useTrackedLots.test.ts and daylightSearchPages.golden.test.ts; capture, emit, registry and report-fields --check; surface-validate --check must still read 26 surfaces, 148 goldens and 683 strings. Stop and ask if it moves.
Then: the station suite on C2 (its mobile-tests step is the green for the phone tests), the review inputs, the review in two parts, a separate grounder, the close.

5. Size and order
Size, GUESS (Spec 137 §7.1): Part 1 (C1) about 30,000 to 34,000. Part 2 (C2) about 66,000 to 76,000. Exempt: the goldens, goldens.json, the registry and the review queue. The two inventory files are not exempt, but only sha lines move. Stop and ask if check-lane-close.mjs --review-diff task-531 shows either part over 80,000; part 2 has the thinner margin.
Order: Shared with task-97: src/tests/parcels-tracked.infra.test.ts plus the registry and review queue. Shared with task-485: census/contracts.json plus the registry and review queue. No lane is held. The lane that folds second merges the board head, resolves hand files by hand in a merge commit, runs generate-surface-registry.mjs --emit-descriptors and then the plain run, then --check (Spec 137 7.4; .husky/pre-commit:38). task-521, task-528 and task-132 share nothing.

6. Not built (named)
- Frame state 2 New (MF-59, task-270); state 12 web (W7: its own route and binding, more than no extra size).
- Retry feedback while Try again runs; the RR-0963 Option 7 rename.
- Dropping the always-null maxCoaBuild from the contract.
- The ™ small and raised: needs one content key (+1, count 683 to 684, two pin files) and a raise the phone cannot draw; carried as a line on the pile after task-521 folds, not a new card (RR-0694).
- v1's McTest J-API probe (the lane runs no database); the J-WEB-FULL and J-PHONE track_lot waits; a walk-readiness tool.
- The Small Pages DECISIONS.md:61 and :83 records (outside the repo).

7. If Q1 is answered yes
The server change of C1 (tracked.ts and types.ts) must not reach a server those phones read until a phone build carrying the widened refine of useTrackedLots.ts:52 is installed on each of them. The lane splits C1 into the phone refine first and the server change second, and the orchestrator holds the server change until the operator says the new build is installed. Nothing else changes.

Known traps:
1: not applicable, no test count moves in two commits: the golden count 8 (trackedScreens.golden.test.ts:87), 148 goldens and 683 strings stay
2: applies, section 4: every generated output (slice, goldens.json, eight *.mobile.json, two descriptors, registry, review queue, the two field-inventory files by report-fields.mjs --write) is on the Files line with its writer named
3: applies, commit subjects name the work in words; trailers Task: task-531 and McFrontend-Task: MF-51 only; no M-n, LC-n, R-XX, INV-n or BOOT-1 token
4: applies, every line cite re-read at c23937c7f; bindings.json, SurfaceRenderer.tsx and the conformance pin (task-521) and 137 (task-528) are named without line cites and are not changed
5: not applicable, no page-table key of report-page.json is added or removed; only the Tracked Lots content file changes keys
6: not applicable, the one new file is mobile/__tests__/trackedScreen.mount.behaviour.test.tsx, outside every chk3 component glob (policy-config.json)
7: applies, section 4: T1 re-pins E, P and the favourite block; report-lot-size-rule.logic.test.ts:238 and user-tracked-lots.db.test.ts:161 are re-pinned; S :293, F :332, :355 and M :420 are re-pinned; T3 to T5 re-pin the row texts; the two string pins are checked unchanged
8: applies, sections 1 and 3: MAXBLD_WEB_LIVE (maxbld-web.ts:22, a source constant, false) gates every size; favourite reads user_tracked_lots.favourite_scenario_key at list time; the token comes from authStore at sign-in
9: applies, C2: goldens.json members are carried by emit-mobile-surfaces.mjs from the *.mobile.json; each *.mobile.json is written whole by tracked-golden-capture.ts
10: applies, the Files line is written once in the card Description; this plan refers to it
11: applies, each red-evidence file and each seat and grounder report is written once (save-report); a second run takes the next name
12: applies, section 2: at 375 px the box text column is about 283 px; the address wraps, never truncates; long names wrap to two lines; the pill takes mt-1 on rows after the first. On tablet the column stays capped at SEARCH_MAX_WIDTH and centred (TrackedBinding.tsx:257)
13: applies, sections 2 and 3: Not yet evaluated (RR-0542 2a), Address not published (RR-0542 2b), None on record and Not checked for this lot (frame state 3), Option 1 · Detached House (Pitched Roof) (RR-0967; for an undrawable favourite, the plan's derived reading)
14: applies, section 6 carries v1's not-built items (MF-59 New, W7 web, retry feedback, RR-0963, the J-WEB-FULL and J-PHONE waits) and v1's dropped J-API probe

Plan review round 1: 56 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-531/GROUNDER-PLAN.md; triage docs/reports/reviews/task-531/TRIAGE-PLAN.md
plan-compliance-inc-1#1 MED folded Reading of RR-0967,
plan-compliance-inc-1#2 MED folded Signed in, MaxBLD bu
plan-compliance-mobile-90#1 MED folded the hook enabled at
plan-compliance-mobile-98#1 MED folded Signed in with no pl
plan-compliance-mobile-98#3 MED folded a houseplex name wit
plan-compliance-mobile-98#4 MED folded RR-0973 (order of vi
plan-compliance-mobile-99-p1#1 MED folded In the deletion wind
plan-compliance-mobile-99-p1#3 MED folded So a hearted option
plan-compliance-mobile-99-p2#1 MED folded the drawn order is f
plan-compliance-mobile-99-p2#2 MED folded Signed in with a pla
plan-compliance-mobile-99-p2#5 MED folded task-484 (BUILT) bui
plan-compliance-ms-1#1 MED folded with the switch off
plan-compliance-ms-1#2 MED folded the address is the b
plan-compliance-ms-1#4 MED folded Signed out: AuthGate
plan-compliance-ms-1#5 MED folded task-269 (LS.4, DONE
plan-compliance-plan-protocol#1 MED folded LS.5 task-270 (alert
plan-compliance-step-132#1 MED folded RR-0973 (order of vi
plan-compliance-step-132#3 MED folded Server 401 (route.ts
plan-compliance-step-132#4 MED folded task-265 (ST.P1, BUI
plan-ux#1 MED folded Option 3 with no usa
plan-ux#3 MED folded then the other rows,
integration#1 HIGH folded src/tests/report-lot
integration#2 HIGH folded src/tests/db/user-tr
integration#3 HIGH folded node scripts/analysi
integration#4 MED folded The lane that folds
reality-check#1 MED folded an installed build w
reality-check#2 MED folded Reading of RR-0967,
reality-check#3 MED folded MAXBLD_WEB_LIVE is a
reality-check#4 MED folded red is the refused c
reality-check#5 MED folded report line first an
regression#1 HIGH folded so the key set is un
regression#4 MED folded no frame state draws
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-12-09 taken on the board at lane launch (lane mcphone531, worktree /Users/brettpreston_macmini/Buildo-wt-mcphone531, branch wf2/mcphone531), RR-0240

2026-12-09 commit 0 (lane mcphone531): prereg-MF-51-2.json, round 265 (claimed in ~/Buildo-scratch/ids/round-265 by the lane by mkdir; round 264 is held by task-521, not on this tip), and a dated note on the panel record docs/reports/panels/MF-51.json, committed alone with this card before any frontend path moves; the CoA totals are copied by script from prereg-MF-122-1.json (round 263, the newest prereg on this tip). No register row is taken. Launch head 1338ff830 (board head c23937c7f plus the plan evidence commit 128b4e172 and the board edits commit).

2026-12-09 C1 tests first (lane mcphone531): T1 (describe O, T1-O1 to T1-O7, and the E, P, S, F, A, M re-pins; also R :490, the long-form-only case, re-pinned to o1 with no size: the same rule as E, not named in plan section 4), report-lot-size-rule.logic L9 and user-tracked-lots.db :161 re-pinned, T2 in useTrackedLots.test.ts. Red: the phone jest run docs/reports/red-evidence/MF-51/c1-phone-red.out (1 failed, 10 passed); the refused commit attempt with the root tests staged, c1-src-red.out; the database test red by reading (it pins all four null while the code sends optionId null).

2026-12-09 C1 code (lane mcphone531): tracked.ts (pickRowOption: the favourite's pick, else Option 1 with its size or no size; noLineagePick for the no-lineage cases; the largest pick and its warning removed; the favourite warning reworded to Option 1), types.ts and useTrackedLots.ts (the refine widened to the favourite or Option 1), trackedLots.ts (TRACKED_OPTION_ONE = 'o1' and the dated TrackedLot comment); census/contracts.json dated notes on purpose, data_story and under_126, and its ten stale tracked.ts cites re-pointed (the plan named :31, :38, :209, :219; the row held :74-89, :55-70, :146-162, :156 and :153, re-pointed to :82-97, :211-237, :231, :211); the contract descriptor, the registry, the review queue and the two field-inventory files regenerated; registry, report-fields and surface-validate --check clean (26 surfaces, 148 goldens, 683 strings). Phone jest useTrackedLots.test.ts 11 passed after the code. context-r2.md committed with the work.

2026-12-09 C2 tests first (lane mcphone531): the fixture tracked.situations.json re-pointed to frame option C; T3 rows describe replaced; T4, T5 re-pinned; T6 new (the real screen and hook, M1 to M5 with plant twins for M2 to M5); parcels-tracked.infra names lock re-pinned to 'Your favourite: ' plus tracked.option_one. Red: the phone jest run c2-phone-red.out (17 failed, 18 passed; M2, M3 and M5 pass at the head, their red is their plant twins, as the plan says); the refused commit attempt c2-src-red.out. Q1 answered no by the operator (RR-0977): plan section 7 does not apply.

2026-12-09 C2 code (lane mcphone531): TrackedBinding.tsx (rowParts, reportLine, row: the white box of option C; Manage plain rows; the nested helper, viewReport and the Max CoA build line removed; dated header note), parcelSearch.ts (box, boxList, boxText, head, lines, reportLine, liMark, reportText, reportWord, boxAddress, boxLine, boxValue, boxNearby, boxPillAfter, selfStart, chevron re-pointed; TRACKED_LI_MARK; viewReport, mark, viewReportText, TRACKED_REPORT_MARK, Z.mark, Z.markViewBox and the three mark hexes retired), the content file (-largest -max_coa -view_report, +option_one +report_lead +report_word; max_build, favourite, remove_failed new values; 38 keys before and after), census/mobile-product.json dated notes and the field_whitelist without maxCoaBuild, Spec 100 section 4 and :118 dated notes, Spec 117 section 6.3 dated note; the eight goldens, the slice, goldens.json, the descriptor, the registry, the review queue and the inventory regenerated; every --check clean; surface-validate 26 surfaces, 148 goldens, 683 strings. Phone typecheck clean; phone jest T3 to T6, useTrackedLots, daylightSearchPages: 55 passed; trackedLots.test.ts 5 passed. Differences from the plan: (1) TRACKED_LI_MARK draws no round caps: strokeLinecap is not a non-display key of bindings.json (SV-SBIND raw string), which the card does not change; the T3 pin drops strokeLinecap. (2) parcelSearch.ts must stay import-free (SV-GEN GEN-SOURCE-IMPORT), so the mark's stroke and width are typed there and T3 pins them equal to BUILD_LI_MARK. (3) Generator order: the capture's fingerprint reads the descriptor, so the descriptor is emitted before the capture (plan order: capture, emit, descriptor). (4) T6 M4: the hook retries a 500 (shouldRetryParcelLookup), so M4 pins one more GET after Try again, not a second GET in all. (5) After the red run the T4 and T6 row readers were changed to read the outermost rendered Text (a nested value Text is not returned by getAllByText); the pinned texts are unchanged. (6) T1 also re-pins R :490 (C1).

2026-12-09 C2 route ruling (separate route grounder Sonnet-Route-R531, an orchestrator-launched ruling, not operator words): route (b). The Spec 100 section 4 note now ends '(the tracked-lots row builder on the card's Files line)' in place of the backticked tracked.ts path; buildSystemMap() in memory equals the committed 00_system_map.md (no Files-line change). The only backticked code path new in a staged spec is mobile/src/constants/buildAnimation.ts in the Spec 117 note, which the map generator does not read (map unchanged). Conditions met: (i) of the 17 failures in c2-phone-red.out none was caused by a row reader: the T4 'row reads' and T6 M1 failures show the old row order (Max build before the favourite line, no report line), the five 'Unable to find' failures (T4 Manage, T4 the two curly sentences, T5 Option 1, T6 M4) name text the old code did not draw, and the T3 failures are golden and text pins; the T4 and T6 row readers now each carry an in-file plant twin that fails on a wrong text (T4: the Largest option line; T6 M1: the Max CoA build line). (ii) The mark is four SvgLines with butt-joined corners, against the frame's one path with round joins (tracked-lots.html:291); the frame's mark has no round caps; an unseen sub-pixel difference at 12 px, left for a later card under RR-0964 if seen on a phone. The generator order of record is: the descriptor (generate-surface-registry --emit-descriptors) before the capture (tracked-golden-capture --write), then emit-mobile-surfaces --write, the registry, report-fields --write, then every --check. Census cites (C1): only line numbers moved; purpose, data_story and under_126 keep their prior text as a prefix and gain the dated note; every other field and row is unchanged (compared by script at 89d8166b6 and 97d604f3f).

2026-12-09 red evidence shortened (route ruling Sonnet-Rule-R531B option A; the size decision logged by the orchestrator in MORNING-DECISIONS.md, orchestrator log of 2026-12-08 night on RR-0968 and the RR-0947 precedent, this card's one size ruling: the output review runs in three parts at the default bound, nothing exempt): the four raw outputs c1-phone-red.out, c1-src-red.out, c2-phone-red.out and c2-src-red.out are removed with git rm and stay in history at 97d604f3f (c1) and 76e3c8f3c (c2); four new files under new names (written once, plan trap 11) hold the failing lines only, cut by script, each with a header naming the full file, the commit that holds it, its byte count and its sha256: c1-phone-red-lines.txt (1 failed), c1-src-red-lines.txt (26 failed), c2-phone-red-lines.txt (17 failed, each with its title and failing assertion line), c2-src-red-lines.txt (the names lock). The review sees the code and tests, not the raw hook output. The plan's two review parts become three by that ruling; the measured sizes are recorded with the review round.

2026-12-09 output review round 1 (lane mcphone531): after STATION PASS 61706ee86, the code-review lens on the whole range (31 files, 214,254 characters) in three parts at the default bound, nothing exempt, by this card's one size decision (MORNING-DECISIONS.md:5211, orchestrator log on RR-0968 and the RR-0947 precedent); context docs/reports/reviews/task-531/context-r3.md; inputs p1 98,169, p2 98,306, p3 20,782. 11 findings (LOW 10, NIT 1) in docs/reports/lanes/2026-12-09/mcphone531/FINDINGS.md, untriaged. Grounder owed (a separate grounder, not this lane).

2026-12-09 review round 1 fixes (lane mcphone531): the separate output grounder Sonnet-Rule-OG531 confirmed 5 of 11 (6 rejected). Fixed by its fix lines: out-code-review-p1#4 (the mount test's GET and loading checks split, each with its own twin; the loading twin runs against the drawn list), out-code-review-p3#1 (the named TRACKED_OPTION_ONE import, no double cast; the o1 literal guard kept), out-code-review-p3#4 (the E header and four case titles say Option 1 with no size; the pins unchanged), out-code-review-p2#3 (the full stop before the dated note in item_archetype: written in census/mobile-product.json, the source, and the descriptor emitted from it; the grounder's line named the descriptor first and the census as regenerated, the generator runs the other way), with the eight goldens, the slice and the registry regenerated for the descriptor fingerprint. out-code-review-p2#1 (NIT) is piled as the grounder's fold says. The round 1 grounder file was saved by save-report (sha256 94c279028f3a before and after) and, because a round 2 follows (the fix moves a descriptor, not tests only), is kept outside the lane folder as ~/Buildo-scratch/lanes-20261209/mcphone531/GROUNDER-r1.md.

2026-12-09 output review round 2 (lane mcphone531): after STATION PASS cd593cd1e, the code-review lens on the whole range (31 files, 215,597 characters) in three parts at the default bound, nothing exempt; context docs/reports/reviews/task-531/context-r4.md; inputs p1 79,814, p2 94,511, p3 44,275; every review file re-made under the same names. 13 lines in docs/reports/lanes/2026-12-09/mcphone531/FINDINGS.md (LOW 6, NIT 6, and p1#1 a lens line marked BUG severity=<none> that names no defect), untriaged. Grounder owed (a separate round 2 grounder, not this lane). The close also waits on O1 to O3.

2026-12-09 review round 2 outcome, corrected (lane mcphone531; route ruling ~/Buildo-scratch/lanes-20261209/mcphone531/route-r531c.txt.last and its follow-on route-r531d.txt.last, Sonnet-Rule-R531C): the earlier 'review round 2 outcomes' note, added in dde84f4e5, was withdrawn with its revert 9744d8f79 and may be read in git history at dde84f4e5. The true outcome: the separate grounder Sonnet-Rule-OG531R2 ruled 13 lines at 2b61b2949: 2 CONFIRMED NIT (out-code-review-p2#3, p2#4), 11 REJECTED, 0 CONFLICT. The fix dde84f4e5 was taken out by 9744d8f79 because a non-test fix after the last round forces a third whole-range round (08_agents.md:365; check-lane-close.mjs:730); the two NITs are recorded as pile in TRIAGE.md (08_agents.md:363, :365). No third round, no operator ruling. STATION PASS on 9744d8f79. The close waits on O1 (the migrate walk on the test stack), O2 (src/tests/db/user-tracked-lots.db.test.ts on the migrated stack) and O3 (the operator's phone walk); the task stays RUNNING.

2026-12-09 dated note (lane mcphone531, the close): output review round 2 by the separate grounder Sonnet-Rule-OG531R2 at 2b61b2949 (re-issued at the reverted head 9744d8f79): 13 ids, 2 CONFIRMED NIT piled, 11 REJECTED, 0 CONFLICT; no CRITICAL, HIGH or MED open. 9744d8f79 reverts the round 2 NIT fixes dde84f4e5; p2#3 and p2#4 are piled; check-lane-close.mjs --outcomes: checked 2 ids. STATION PASS on 9744d8f79, after which only records changed. O1 done by the orchestrator (the test stack migrated: 10 applied, 311 skipped). O2 met: src/tests/db/user-tracked-lots.db.test.ts passed 6 of 6 in the operator's terminal (lane O2.out:1556); the full database run also showed 9 other reds in 6 files, none in this lane's range (route ruling Sonnet-Rule-R531E, route-r531e-o2.txt). O3, the operator's phone walk, is cancelled: RR-1019 (2026-12-09, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5414), operator, verbatim: "TASK 531 walk-thru cancelled - cloe the task." Acceptance 2 to 7 and 9 ticked on their test evidence; 1 ticked on O1 and O2 for its database half, its live-phone clause (O3) not proven; 8 left open, because its walk clause (the unchanged empty, loading, error and offline states) only the walk would prove. Nothing moves to another card: the walk points were reading notes only (route ruling route-r531e-close.txt). Definition of Done 6 is the orchestrator's queue row on the board; 9 and 10 open. Not folded.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Review round 1: 4 fixed, 0 task, 0 ruling, 0 wontfix, 1 pile; grounder /Users/brettpreston_macmini/Buildo-scratch/lanes-20261209/mcphone531/GROUNDER-r1.md (round 1 as issued by Sonnet-Rule-OG531 at b2292d88b, sha256 94c279028f3a, saved by save-report and checked, then kept outside the lane folder); triage /Users/brettpreston_macmini/Buildo-scratch/lanes-20261209/mcphone531/TRIAGE-r1.md (fix 592e89184)

Landed on wf2/mcphone531: 89d8166b6 C0; 97d604f3f C1 a lot with no favourite is Option 1; 76e3c8f3c C2 the white report box of option C; 61706ee86 red evidence cut to the failing lines; b2292d88b review round 1; 592e89184 round 1 fixes; cd593cd1e the Review round 1 line; 2b61b2949 review round 2; dde84f4e5 round 2 NIT fixes, reverted by 9744d8f79; ed9511d57 round 2 grounder file, TRIAGE.md (two NITs piled) and the corrected note. STATION PASS 9744d8f79.

O1 done (the test stack migrated: 10 applied, 311 skipped). O2 met: src/tests/db/user-tracked-lots.db.test.ts 6 of 6 passed (O2.out:1556). O3, the operator's phone walk, cancelled by RR-1019 ("TASK 531 walk-thru cancelled - cloe the task."); acceptance 8 left open for it.

Review round 2: 0 fixed, 0 task, 0 ruling, 0 wontfix, 2 pile; grounder docs/reports/lanes/2026-12-09/mcphone531/GROUNDER.md; triage docs/reports/lanes/2026-12-09/mcphone531/TRIAGE.md
<!-- SECTION:FINAL_SUMMARY:END -->
