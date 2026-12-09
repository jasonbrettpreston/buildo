# Review context for task-531 (no plan id) written 2026-12-09 by backlog-brief.mjs (round 4)

## Task
task-531 McApp card: the Tracked Lots page works and is drawn as Small Pages draws it (tracked-lots.html), RR-0965, RR-0914
status: RUNNING · milestone: m-3 · assignee: @lane-mcphone531 · labels: LANE-PHONE, McApp, McFrontend

## Description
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

## Acceptance criteria
- #1 On a migrated test stack, signed in with a plan, Tracked Lots shows my tracked lots, not the line We couldn’t load your tracked lots. Proven on a live stack by O2 and O3; the database test src/tests/db/user-tracked-lots.db.test.ts is a named close gate; T6 M1 proves it in jest.
- #2 Each lot is one white box. Its top line is the small house mark with "The Building Possibilities Report™", "Report" in amber. Below it is the address, the biggest text on the box (T3; walk).
- #3 A lot whose hearted option can be drawn reads Your favourite: <option>. A lot with no favourite, and a lot whose hearted option cannot be drawn (hidden on its record, Option 3 with no usable unit count, or no page option), reads Option 1 · Detached House (Pitched Roof). The second case is the plan's reading of RR-0967, derived and not ruled (T1-O1 to T1-O7; T3).
- #4 Then Max build <size>, or Max build Not yet evaluated. No box shows Max CoA build, Largest option or View report (T3; T5). In the walk every box reads Max build Not yet evaluated, because MAXBLD_WEB_LIVE is false in the code; sizes are proved by T3 and T6 only, and the operator first tracks lots from a report.
- #5 There is clear space above "Latest nearby CoA approval". The label shows on the first box only, with the green-dot address and date under it. Other lots read "None on record" or "Not checked for this lot" (T3).
- #6 Each box has a chevron at the right, level with the address. Tapping anywhere on a box opens that lot's report (T3; T6 M2).
- #7 Manage shows plain rows with Remove. Remove shows "Removed <address>" with Dismiss. A failed remove shows "We couldn’t remove <address>. Try again." (T3; T4).
- #8 One lot reads 1 tracked lot · Toronto, ON. The empty page, the loading blocks, the error with Try again and the offline line equal the frame text (tracked-lots.html:463-500); their code is unchanged and the walk checks them; the new row is checked by the class pins of T3 (T6 M3 to M5).
- #9 The goldens are regenerated and every check in plan section 4 passes. The station suite passes; the McFront proof canaries a-f run in the station suite and this card moves none.

## Implementation Plan
#### PLAN-531-v3 · task-531 · the Tracked Lots page, drawn as Small Pages v8 option C draws it · board HEAD c23937c7ff2e37fd21578282cd042908669ff7d6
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

## Implementation Notes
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

## References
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
- compliance:ms-1 backlog/milestones/m-3 - increment-1·d-detached-house-+-shared-report-page-.md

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
- RR-0516 Walk changes: no Continue on the semi question, no-report screen centred without checks, outside-Toronto message on Enter and when the city is typed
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
- RR-0527 Semi lots get their own loading animation; interior renovation zooms inside by a cut-away
- RR-0161 Work pulling
- RR-0528 Walk fixes split in two cards: search-page fixes, loading-animation work
- RR-0529 McWeb checkout card: text boxes on the existing settings card, map saved automatically, manual drill closes it, retitle
- RR-0530 File-list check: do it without its own process, or inside a bigger task
- RR-0531 Start card 3 plan and walk-fix drafts; card 7 waits for checkout
- RR-0532 Walk-fix cards: W1 A, W2 A, W4 B, W5 A, W6 B, W8 A, W9 yes; W3 the animation wheel with real numbers or none; W7 to be shown
- RR-0533 Card 3: the earlier Tracked Lots mock is the design; the cut-down sketch is rejected
- RR-0534 W7 A; the animation's end cover is the approved report's own top with the landing-page icon
- RR-0535 Card 3: own table; new parts approved; report button reads Tracked; Q3 Q4 open
- RR-0536 Card 3: the three added sentences approved
- RR-0537 Tracked Lots row shows the favourite; heart is a report function next increment; CoA number for the favourite wanted — "We list the favorite when it arrives as a function in the report (heart it) - this should be a function of the report - add to the next incrment - display it here." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2770)
- RR-0162 Answer ONE-1
- RR-0538 Tracked Lots: largest option until a favourite; the number source left to the orchestrator's recommendation (A or C); \"View report\", branded — "1 A, 2, your reco eith A or C 3. Yes view report - but brand" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2775)
- RR-0539 Recommendations accepted: fix card for the three history-read tests; \"Largest option: …\"; icon beside \"View report\" — "Recommendations accepted." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2780)
- RR-0541 McWeb card 7: existing Stripe prices; Daylight; page after purchase A; new parts approved
- RR-0542 Tracked Lots: empty size slot Not yet evaluated; Address not published; option names approved; largest option stands — "1. Use the detached2 a yes 2b yes 1 approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2796)
- RR-0543 Tracked Lots list source C (stored result only); task-265 planned now
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards
- RR-0545 the landing page is the MaxBLD Lot Intelligence artifact in Daylight — "Regarding the McWeb line-up ensure that we are using the MaxBLD Lot Intelligence aritfact in teh Daylight mode - this is the key approved landing page" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2819)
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
- RR-0586 extra report cost removed; five web page decisions
- RR-0662 heart follows Track pattern; terms page for now; storage-gate rule-list row
- RR-0663 Option 2 size sheet reads the fitted house rows
- RR-0164 Answer ONE-4
- RR-0664 footer date source row approved and local probes go
- RR-0666 loop check accepts prereg plus the card task file; rule-list row for loop records
- RR-0743 Migration 338: the measured seven-row write is enough for the storage-sizing line
- RR-0746 task-489 major street row shows the stored value; task-495 roof pairing stays in tests
- RR-0749 task-501 builds the measure first; the child process and its plan review findings go to task-505
- RR-0762 task-506 three review parts and Not yet available on Options 4 to 8; task-498 the cut, the wide push check and the fold rules; the count card cut from task-130
- RR-0763 task-498 four review parts; the houseplex floor and its migration cut from task-130 into its own card; one typed GO may cover migration 338 and the new migration
- RR-0758 task-130 the houseplex minimum of 2 units is a new stored setting with its migration; the count is dropped from the card
- RR-0768 answers list: houseplex garden suite hidden too; task-499 switch points 1 to 13 as recommended
- RR-0769 answers: semi animation card; houseplex garden suite hidden too; task-499 switch points
- RR-0165 Answer ONE-5
- RR-0771 task-499: screen reader, Reduce Motion, 30 frames a second, the server's off as the switch
- RR-0772 Option 6 name in the report
- RR-0770 animation check list is fixed content
- RR-0773 animation names route and lookup endings
- RR-0775 task-508 witness re-capture on the test stack
- RR-0779 overnight re-capture: ten items approved, tracking card
- RR-0777 task-503: Option 5 name, the All the numbers rows, landing names
- RR-0786 icon approved; five counters; one dev pass; two GOs; the capture trap
- RR-0785 task-512 questions approved: two-tone wordmark, mock size, task-510 line, image script
- RR-0794 the approved report design is draft v3
- RR-0166 Answer ONE-12
- RR-0799 the report value ladder
- RR-0803 task-132 size
- RR-0741 ridge the other way
- RR-0656 costs read Not yet available
- RR-0804 roof pairing table stored now on task-130
- RR-0805 one bounded push of d3ca67d6c approved; the small test fix goes by the small-fix card path, not an orchestrator commit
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
m-3 Increment 1·D Detached house + shared report page [1]

### Description

Increments 1-2: detached house

### Problems
- Customer report returns nothing (page:null until MB-44) (~/Buildo-scratch/plan-gen/out/finalplan.json:1426) "Customer report returns nothing (page:null until MB-44)"
- All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:1433) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:1441) "Display-text registry empty, so the renderer throws"
- Report declaration generated from the catalogue, not designed (design-fit) (~/Buildo-scratch/plan-gen/out/finalplan.json:1447) "Report declaration generated from the catalogue, not designed (design-fit)"
- CoA: no owner, no catalogue rows (~/Buildo-scratch/plan-gen/out/finalplan.json:1453) "CoA: no owner, no catalogue rows"

### Project objectives
- Objective: finish a completed project, a database that works and is ready (operator 2026-11-17) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "our objective is to finish a completed project ie a database that works and is ready"
- The database exists to service the designed report, details and search page (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "the database is created to service the existing report and details as clairfied in the McFrontend. This includes the search page"
- A task that serves neither a designed element nor a supporting function is most likely not relevant (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "If the ultimate numbers are not servicing this... or a supporting function the task most likely is not relevant or feeds old code"
- Five principles, keep it simple, no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3) "standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep"
- One plan only (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "we need one plan - we can only execute one plan"

### Increment objectives
- Increment 1 adds the detached house core numbers only; cases are the 25 golden cases (origin:.cursor/MCBYLAWS-QUEUE.md:87) "Detached house, core numbers only"
- Increment 2 adds the clause-required refinements only (origin:.cursor/MCBYLAWS-QUEUE.md:88) "Detached house, clause-required refinements only"
- What the customer sees: Option 1 pitched roof and Option 2 flat roof (~/Buildo-scratch/lanes-20261117/req-elements/elements-by-inc.json:3) "Detached house (Option 1 pitched roof, Option 2 flat roof)"
- The shared slice pieces are built once with this first slice (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "the route (MB-44 W), the headline table (MB-38), the text registry, the cost capture, the CoA mechanism, the check"

### Deliverable
- Done means the scenario works for a customer on a real lot on the real page (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "An increment is done only when, on a real lot on the real page"
- The nine parts: engine rows, storage as ruled, page section and binding, display text, public route, cost line, CoA per option, search hand-off, measured check (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "(1) engine rows right (answer key); (2) stored as ruled"
- Measured population: the designed element is populated, counted on the admin/tester page (~/Buildo-scratch/lanes-20261117/replan/SCENARIO-SLICES.md:44) "P12 Measured population"
- Measurable check: 1.6: Measured check C-1 = the existing L3b design-fit check: every stored headline field is a value or a  (~/Buildo-scratch/plan-gen/out/finalplan.json:1363) "Measured check C-1 = the existing L3b design-fit check: every stored headline field is a value or a "
- Problem closed at the end of this group: Customer report returns nothing (page:null until MB-44) (~/Buildo-scratch/plan-gen/out/finalplan.json:1426) "Customer report returns nothing (page:null until MB-44)"
- Problem closed at the end of this group: All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:1433) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Problem closed at the end of this group: Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:1441) "Display-text registry empty, so the renderer throws"
- Problem closed at the end of this group: Report declaration generated from the catalogue, not designed (design-fit) (~/Buildo-scratch/plan-gen/out/finalplan.json:1447) "Report declaration generated from the catalogue, not designed (design-fit)"
- Problem closed at the end of this group: CoA: no owner, no catalogue rows (~/Buildo-scratch/plan-gen/out/finalplan.json:1453) "CoA: no owner, no catalogue rows"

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
- Spec 78 optimal lot configuration: origin:docs/specs/01-pipeline/78_optimal_lot_configuration.md (building-type rules and report fields)
- Spec 131 lot configuration policy (LC rules): origin:docs/specs/01-pipeline/131_lot_configuration_policy.md (CoA and renovation status rules)
- Spec 126 MaxBLD surface standard: origin:docs/specs/02-web-admin/126_maxbld_surface_standard.md (report bindings and display text rules)
- Spec 135 McFrontend decisions register: origin:docs/specs/02-web-admin/135_mcfrontend_decisions_register.md (FE rules for report elements)
- Spec 88 parcel cost model: origin:docs/specs/01-pipeline/88_parcel_cost_model.md (cost lines)
- Spec 89 parcel cost model tool (search): origin:docs/specs/02-web-admin/89_parcel_cost_model_tool.md (search parser rules)
- Spec 100 mobile parcel cost tool: origin:docs/specs/03-mobile/100_mobile_parcel_cost_tool.md (mobile payload tiers)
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
- mcbylaws inc2 open-questions: ~/Buildo-scratch/mcbylaws/inc2/open-questions.md (increment 2 decisions)

### Rulings
- Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- Launch means users on the live customer report, not tester preview (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:568) "LAUNCH = users on the live report"
- McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- Colour ruling D-1 (2026-11-14): the built report must look like the Daylight B mock; this is a colour ruling, not a whole-layout approval (~/Buildo-scratch/mcfrontend/MF-83/plan.md:219) "the built report must look like the Daylight B mock"
- Earlier approval: dark mock v21 (2026-11-10); superseded for colour, summary, gallery, lot views and See details sheets by the later theme and rulings (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:866) "2026-11-10 mock v21: APPROVED (operator, verbatim)"
- Theme ruled: Daylight B (light) with the summary at the top (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1094) "RULING: report theme = B Daylight model (with the options-at-a-glance summary)"
- Report base confirmed by the operator: the published Report Theme B · Daylight model + the later rulings (CHANGES.md); identity of the published page vs pub/B.html being checked (REPORT-DELTA) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:665) "I have the artifact Report Theme b - Daylight  model"
- Increment 2 adds the main-wall share caps only (2026-11-03, Q1 option a); street-side yard and front-yard averaging were already in (origin:.cursor/MCBYLAWS-QUEUE.md:88) "increment 2 adds the main-wall share caps (x.40.10(2)) only"
- Cost tile carries no confidence pill; size tile keeps its badge (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1088) "fine lose the pill but everything else stays that lien"
- Can you build bigger shows Not yet evaluated until MB-38/MB-44; no feeding of the legacy variance model (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1124) "numbers wait for MB-38/MB-44"
- Status word where no row is stored: Not yet estimated; never 0 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:592) "amend M-367 label to"
- FSI cap line stays in See details (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1145) "FSI cap line stays in See details"
- Open question 5 (ONE-SITTING.md): MB-44 order and the three dated notes W needs (RESOLVE R10, R11, R12), plus wiring What-we-checked into the route (gap Q (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:15) "MB-44 order and the three dated notes W needs (RESOLVE R10, R11, R12), plus wiring What-we-checked into the route (gap Q"
- Open question 12 (ONE-SITTING.md): Gap Q1 (1.4): fix the two search-parser defects (street direction guard, unit-token strip) before launch? (a) yes, with (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:22) "Gap Q1 (1.4): fix the two search-parser defects (street direction guard, unit-token strip) before launch? (a) yes, with"
- Open question 13 (ONE-SITTING.md): Gap Q3 (1.1): customer rule for lots under 50 m2 or over 5,000 m2: (a) show the not-evaluated state with one closed reas (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:23) "Gap Q3 (1.1): customer rule for lots under 50 m2 or over 5,000 m2: (a) show the not-evaluated state with one closed reas"
- Open question 17 (ONE-SITTING.md): Gap Q8 + Q11 (1.5, and the permits.storeys chain 7.7, 7.8, 7.9, 7.23): serve null for storeys 0 (key kept, Spec 100 Tier (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:27) "Gap Q8 + Q11 (1.5, and the permits.storeys chain 7.7, 7.8, 7.9, 7.23): serve null for storeys 0 (key kept, Spec 100 Tier"
- Open question 20 (ONE-SITTING.md): Q-COA and Q-COAN (CO.1, CO.2: on the critical path): (a) status-only CoA rows land in the increment 8 seed window and nu (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:35) "Q-COA and Q-COAN (CO.1, CO.2: on the critical path): (a) status-only CoA rows land in the increment 8 seed window and nu"

### Storage set-up
- McStorage policy v2: a lot's numbers (main page and See details) are computed on first open from the search page (behind the 35 s loading screen), on track, or on owner input; stored with the stamp (Layer 2 table_version, evaluator_version, settings sha); a stale record is never served and is recomputed; no record for unopened lots; no all-lot fill (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:704; ~/Buildo-scratch/lanes-20261117/storage-policy/McSTORAGE-POLICY-v2.md) "undefined"
- Loading screen: starts at the search pick, waits for the numbers up to 35,000 ms (LOAD.1 to LOAD.3); skipped for a re-opened lot (its record is read); no screen for owner input or the Tracked Lots list (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:696; ~/Buildo-scratch/mcfrontend/MF-62/plan.md:44) "undefined"
- Page parts shared by all scenarios (header, summary, About this lot, lot-size box, See details rows) are in the same record (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:700) "undefined"
- ST-5 AMENDED 2026-11-18 (store on first open; prior text kept, superseded where it conflicts) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:126) "undefined"
- ST-6 AMENDED (one list, record columns of an opened lot) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:153) "undefined"
- ST-3 AMENDED (Layer 3 sizing line and room check for the opened-lot store) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:75) "undefined"

### Register rulings of this group (operator words)
- RR-0012 2026-11-15: Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- RR-0014 undated: McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- RR-0028 undated: Cost tile carries no confidence pill; size tile keeps its badge (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1088) "fine lose the pill but everything else stays that lien"
- RR-0044 2026-11-18: Search pages come first in the plan, before increment 1 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:673) "the search pages should be even before the increment 1"
- RR-0137 2026-11-18: For increments 1b-10: all tasks present to fulfil each increment's objectives and deliverables (rulings most relevant, McStorage policy, compliance, project objectives; ensure relevancy); tasks optimised holistically, then within each increment, updated in the plan (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:729) "ensure all tasks are present to fufill the increments objectives and deliverables"
- RR-0143 2026-11-18: Concept photo lot-size bands: six bands, under 1000 sq ft, 1000-2000, 2000-3000, 3000-4000, 4000-5000, 5000+ (operator answer IMG-1 b; replaces the three-band rule) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "IMG-1 b, note: "Under 1000 sq ft 1000-2000,2000-3000,3000-4000, 4000-5000, 5000+""
- RR-0144 2026-11-18: Stored lot records are purged after 90 days unopened (operator answer PRG-1 a); tracked lots are never purged while tracked (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "PRG-1 a (purge after 90 days unopened)"
- RR-0145 2026-11-18: Tracked lots are refreshed in the background when the stamp moves (operator answer TRK-1 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "TRK-1 a (background refresh of tracked lots when the stamp moves)"
- RR-0154 2026-11-18: When a task completes the next ready task starts at once; a task blocked on an operator question goes to the answer page and work moves to the next unblocked task; nothing waits idle. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:754) "it should pull the next task as something completes or move to the next task if a question remains"
- RR-0165 2026-11-18: MB-44: T now, per-increment checks now, W built after J9 in increment 8, with the three dated notes (RESOLVE R10, R11, R12), as recommended (ONE-5 y) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "ONE-5 "y""
- RR-0167 2026-11-18: Lots under 50 m2 or over 5,000 m2 show the "Not yet evaluated" state with one closed reason and no number (1.1) (ONE-13 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "ONE-13 a"
- RR-0174 2026-11-18: Loading screen: the animation always runs its full set length (report_check_min_ms = 35,000 ms, default and maximum); the button to open the report shows when the lot's numbers are ready, at any time after the animation completes. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:779) "the animation still needs to be complete.. the button shows when its ready - anytime after the animation completes"
- RR-0176 2026-11-18: Loading screen: the animation keeps its own length (23 s today, may change later) and always runs to completion; the button to open the report shows only when the report AND See details are loaded, however long that takes (no 35 s cap); the 35,000 ms setting change (LOAD.3) is not needed now. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:785) "yes that is correct"
- RR-0178 2026-11-18: MB-44: T now, per-increment checks now, and the customer read module W (1.3) built NOW in Increment 1 (not after J9 in increment 8), because McStorage policy v2 computes at the search pick (MD:704). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:789) "1. it has to happen now - read the objectives"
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
- DN: A ruling enters its row as a verbatim dated note, prior text kept (M-246; Spec 137 rule 10) (origin:docs/specs/00-architecture/137_mcqueue.md:109)
- FIT: Design-fit gate: every stored or built value maps to a designed McFrontend element or a named supporting function; every designed number bound, served, populated (~/Buildo-scratch/panel-tools/PROTOCOL.md:25)
- BYL: McBylaws process: by-law step conversion; queue row first; no code names a zone, scenario or regulation id (M-61) (origin:.cursor/MCBYLAWS-QUEUE.md:100)
- STO: McStorage rulings ST-1..ST-8: headline record per (parcel, option); detail on demand; long form for bounded cohorts only (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:130)
- MCP: McProof: scope and answer key first, hand-derived from the by-law text; disputed items walked one at a time (Spec 08 11.8 MCINC-1) (origin:docs/specs/00-architecture/08_agents.md:486)
- DDV: Data-driven validation: test readings against permits, CoA and past research before asking the operator (operator 2026-10-31) (~/.claude/projects/-Users-brettpreston-macmini/memory/data-driven-bylaw-validation.md:3)
- AV3: McDonald's Airtight V3: the step standard (Spec 122/124/132 path); no exception paths; calcs as data, switches, tests first (origin:docs/specs/01-pipeline/124_step_standard_policy.md:250)
- RDG: Every reading we made ourselves carries a confidence and an evidence pointer (M-481) (origin:docs/specs/01-pipeline/69a_mcbylaw_register.md:624)
- ID: Claim every MF, FE, MB, migration, prereg round, D and M number in the ID ledger before use (MCINC-8) (origin:docs/specs/00-architecture/08_agents.md:496)
- REN: Relay check: a claim that nothing covers it is checked by a grep of the full record and the search is quoted (~/Buildo-scratch/panel-tools/PROTOCOL.md:48)

### Documents
- Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md
- McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md#L34) and docs/reports/plan-import/raw/2026-11-19/elements-by-inc.json#1
- McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md#L109-L109 and docs/reports/plan-import/raw/2026-11-19/storage-by-group.json#1

## Document sections
Cap: 120 KB in total, 12 KB per block (document blocks below; an omitted block costs its notice against the total); a block that would pass the total is listed as omitted. Sections named in a link (#L<n>-<m> or a section title) are read; with none named, the first 12 KB.

### Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md (not readable: ENOENT; read it at Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md)

### McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md (not readable: ENOENT; read it at McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md)

### McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md (not readable: ENOENT; read it at McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md)

## Decisions naming this task
- RR-0537 Tracked Lots row shows the favourite; heart is a report function next increment; CoA number for the favourite wanted (names RR-0537) — "We list the favorite when it arrives as a function in the report (heart it) - this should be a function of the report - add to the next incrment - display it here." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2770)
- RR-0538 Tracked Lots: largest option until a favourite; the number source left to the orchestrator's recommendation (A or C); \"View report\", branded (names RR-0538) — "1 A, 2, your reco eith A or C 3. Yes view report - but brand" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2775)
- RR-0539 Recommendations accepted: fix card for the three history-read tests; \"Largest option: …\"; icon beside \"View report\" (names RR-0539) — "Recommendations accepted." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2780)
- RR-0542 Tracked Lots: empty size slot Not yet evaluated; Address not published; option names approved; largest option stands (names RR-0542) — "1. Use the detached2 a yes 2b yes 1 approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2796)
- RR-0545 the landing page is the MaxBLD Lot Intelligence artifact in Daylight (names RR-0545) — "Regarding the McWeb line-up ensure that we are using the MaxBLD Lot Intelligence aritfact in teh Daylight mode - this is the key approved landing page" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2819)

## Prior reviews and lane reports
### task-531 (this task)
- docs/reports/reviews/task-531/FINDINGS-PLAN.md
- docs/reports/reviews/task-531/FOLD-CHECK.md
- docs/reports/reviews/task-531/GROUNDER-PLAN.md
- docs/reports/reviews/task-531/TRIAGE-PLAN.md
- docs/reports/reviews/task-531/seat-integration-1.md
- docs/reports/reviews/task-531/seat-reality-check-1.md
- docs/reports/reviews/task-531/seat-regression-1.md

## Dependencies
- (none)
