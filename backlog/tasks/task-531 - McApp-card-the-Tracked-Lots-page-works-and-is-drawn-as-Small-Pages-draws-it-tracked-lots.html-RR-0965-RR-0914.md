---
id: TASK-531
title: >-
  McApp card: the Tracked Lots page works and is drawn as Small Pages draws it
  (tracked-lots.html), RR-0965, RR-0914
status: LATER
assignee: []
created_date: '2026-12-08T22:40:00Z'
updated_date: '2026-12-08T23:55:00Z'
labels:
  - LANE-PHONE
  - McApp
  - McFrontend
milestone: m-3
dependencies: []
type: build
ordinal: 205210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Scope: the Tracked Lots page in the app works and is drawn as Small Pages v8 Daylight draws it (~/Buildo-scratch/mcfrontend/small-pages-v8/tracked-lots.html, built by build.mjs beside it; content.json for its strings). Today, in the operator walk of 2026-12-07, the page did not work: his words 2026-12-08, "now nothing happens and nothing loads". First the page loads the signed-in user tracked lots and each row opens its report; then every state the frame draws is built from the existing content-and-binding pattern and existing components (RR-0667, build with existing components); nothing is invented outside the Small Pages frame and the schema (RR-0964).

Rulings (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md): RR-0965, operator, verbatim: "Let's just build the page in the small pages. We can correct it later - now nothing happens and nothing loads". RR-0914 (walk finding: the tracked lot page did not work). The ruling of 2026-12-07 after it: task-523 proceeds without the Tracked Lots portion (:4730-4733), which left this page owed on a later card: this is that card. Rulings already made on the frame and to be carried where the planner confirms them in the record: RR-0537, RR-0538, RR-0539, RR-0542 (task-269). Daylight is law (RR-0545).

The planner finds first, by reading the code at the board head, why the page loads nothing (the route, the read, the entitlement or sign-in state, the binding) and states it with file:line; whether earlier Tracked Lots cards (task-269, task-484 and the LS cards) built parts that exist but are not reached; the Files line; the size; and which user states reach the page. Corrections to the design come later by his word and are not part of this card. Not in this card: Committee of Adjustment alerts (task-270); the web page unless the planner shows the same read serves both at no extra size.

Files: backlog/tasks/task-531 - McApp-card-the-Tracked-Lots-page-works-and-is-drawn-as-Small-Pages-draws-it-tracked-lots.html-RR-0965-RR-0914.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-51-2.json, docs/reports/panels/MF-51.json, docs/reports/red-evidence/MF-51/, src/lib/parcels/tracked.ts, src/app/api/parcels/tracked/types.ts, mobile/src/hooks/useTrackedLots.ts, mobile/src/components/surfaces/TrackedBinding.tsx, mobile/src/constants/parcelSearch.ts, scripts/surfaces/parcel_product/F17/surfaces/mobile_tracked_lots.content.json, mobile/src/generated/surfaces/mobile_tracked_lots.json, scripts/surfaces/_schema/census/mobile-product.json, scripts/surfaces/parcel_product/F17/surfaces/mobile_tracked_lots.descriptor.json, scripts/surfaces/_schema/census/contracts.json, scripts/surfaces/parcel_product/F17/contracts/contract_parcels_tracked.descriptor.json, docs/reports/generated/127-surface-registry.md, docs/reports/generated/127-surface-review-queue.md, src/tests/fixtures/surfaces/mobile_tracked_lots/, mobile/__tests__/fixtures/surfaces/mobile_tracked_lots.goldens.json, mobile/__tests__/fixtures/tracked.situations.json, mobile/__tests__/trackedScreens.golden.test.ts, mobile/__tests__/trackedPage.behaviour.test.tsx, mobile/__tests__/trackedLotRowLegacyHide.behaviour.test.tsx, mobile/__tests__/useTrackedLots.test.ts, mobile/__tests__/trackedScreen.mount.behaviour.test.tsx, src/tests/parcels-tracked.infra.test.ts, docs/specs/03-mobile/100_mobile_parcel_cost_tool.md, docs/specs/00-architecture/117_maxbld_brand.md
Plan: PLAN-531-v2 (option C, RR-0974), in the Implementation Plan field; board head 50f18a568. Lane mcphone531. McFrontend row MF-51. Card setup 2026-12-08.
Rulings added 2026-12-08 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md): RR-0966; RR-0967, operator, verbatim: "A lot with no favorite is option 1"; RR-0969, RR-0970, RR-0971, RR-0972; RR-0973, operator, verbatim: "the address needs to be bigger than the title" and "eliminate the MAX COA Build row"; RR-0974, operator, verbatim: "Option C - the only small change is more spacing between Max Build Line and LAtest Nearby CoA approval and slightly more spacing between Lastest Nearby and the COa address.  Please update this mock to small pages (c) and then proceed with the CARd.  Approved"; RR-0964, operator, verbatim: "All report tasks should be following the schema and the mock - do make up werid stuff not connected to either".
Cause of "nothing loads" (planner, read at the board head): the walk database lacked user_tracked_lots (~/Buildo-scratch/lanes-20261207/walk/web-next-3101b.log:2081); no code fault; the orchestrator migrates the test stack before the walk (plan section 1, O1 to O3).
Not in this card: plan section 6 (frame state 2 New, MF-59; frame state 12 web; retry feedback; the Option 7 rename; dropping the always-null maxCoaBuild from the contract; the Small Pages records).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 On a migrated test stack, signed in with a plan, Tracked Lots shows my tracked lots, not "We couldn't load your tracked lots." (O3 walk; T6 M1).
- [ ] #2 Each lot is one white box. Its top line is the small house mark with "The Building Possibilities Report™", "Report" in amber. Below it is the address, the biggest text on the box (T3; walk).
- [ ] #3 A lot I hearted reads "Your favourite: <option>". A lot with no favourite reads "Option 1 · Detached House (Pitched Roof)" (T1 O1 to O5; T3).
- [ ] #4 Then "Max build <size>", or "Max build Not yet evaluated". No box shows "Max CoA build", "Largest option" or "View report" (T3; T5).
- [ ] #5 There is clear space above "Latest nearby CoA approval". The label shows on the first box only, with the green-dot address and date under it. Other lots read "None on record" or "Not checked for this lot" (T3).
- [ ] #6 Each box has a chevron at the right, level with the address. Tapping anywhere on a box opens that lot's report (T3; T6 M2).
- [ ] #7 Manage shows plain rows with Remove. Remove shows "Removed <address>" with Dismiss. A failed remove shows "We couldn’t remove <address>. Try again." (T3; T4).
- [ ] #8 One lot reads "1 tracked lot · Toronto, ON". The empty page, loading blocks, the error with Try again, and the offline line look as the frame draws them (T3 goldens; T6 M3 to M5).
- [ ] #9 The goldens are regenerated and every check in plan section 4 passes. The station suite passes.
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [ ] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [ ] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [ ] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [ ] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [ ] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [ ] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [ ] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [ ] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [ ] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
# PLAN-531-v2 · task-531 · the Tracked Lots page, drawn as Small Pages v8 option C draws it · board HEAD 50f18a568143290d818711138d4f94af5272fdaf
Type build. Lane mcphone531 (LANE-PHONE). McFrontend row MF-51. Lane folder docs/reports/lanes/<date>/mcphone531/.
Files: written once in the card Description; this plan does not repeat it.
Known traps: Spec 137 §7.6 sha256:dd765dcdab10

0. Law and rulings (MORNING-DECISIONS.md; a Reading line is not a ruling)
Design law: ~/Buildo-scratch/mcfrontend/small-pages-v8/tracked-lots.html (option C, RR-0974), with the mock lane's REPORT.md "Final row spec".
- RR-0965: build the page as the Small Pages draws it.
- RR-0914: walk finding, the page did not work.
- RR-0964: schema and mock only, nothing invented.
- RR-0967: "A lot with no favorite is option 1". This replaces "Largest option" of RR-0538 item 1, RR-0539 Q-A and the RR-0542 dialog.
- RR-0969 to RR-0971: the white Building Possibilities Report box at the top, the Lot Intelligence icon, nothing else. No "View report" element (RR-0971 Reading). This replaces RR-0538 item 3 and RR-0539 Q-B.
- RR-0973: the address is bigger than the title; order address, then title, then the rest; "eliminate the MAX COA Build row" (this replaces RR-0966's row list and RR-0537's CoA number); logo inline with the report line.
- RR-0974: option C approved, with (a) more space above the nearby line and (b) slightly more between its label and the pill.
- RR-0542 2a ("Not yet evaluated") and 2b ("Address not published") stand.
- RR-0545: Daylight.

1. Cause, and what the card owes for it
- The chain is built and reached: tracked.tsx, useTrackedLots.ts:80-89 (enabled on the session token), route.ts:76-86, tracked.ts:204-230.
- The 500 came from tracked.ts:205, the list query, against a database without migration 335.
- Lane: no code for it. The mount test (T6) proves the real screen with the real hook loads and draws the rows.
- Orchestrator (not lane commits, no database from the lane):
O1 Before the walk, on the walk test stack only (never dev): `node scripts/migrate.js --dry-run`, record the pending list in the lane folder, apply it there. Stop and ask if the target is not the test stack.
O2 `npm run test:db` on src/tests/db/user-tracked-lots.db.test.ts (container stack).
O3 The operator's phone walk on the migrated stack, against acceptance 1 to 8.
- MAXBLD_WEB_LIVE is false on the board (src/lib/surfaces/maxbld-web.ts:22), so every walked row reads "Max build Not yet evaluated" unless the walk tree switches it on (trap 8).

2. Row and states mapped (frame line, then the source)
Box = one Button per lot, the whole box a route (fe.36; TrackedBinding.tsx:125-135, kept). Its look follows tracked-lots.html:42 (.rows > a.rbx):
- Class: h-auto sm:h-auto min-h-[44px] w-full flex-row items-start justify-between gap-3 rounded-xl border border-report-line bg-report-card dark:bg-report-card shadow-report-small pt-4 pb-4 pl-4 pr-3 active:bg-report-tile dark:active:bg-report-tile.
- Tokens are mobile/tailwind.config.js:24, :26, :36 and shadow :68. The shadow class has a precedent at parcelSearch.ts:273.
- The list becomes "w-full gap-3 pt-3": 12 px between boxes and above the first (frame --sp-3). Manage keeps the hairline list (parcelSearch.ts:96).
Text column: "min-w-0 flex-1 gap-3" (frame .rbx .txt gap 12, :44). Inside it:
 a. Head group, gap-[2px] (:45):
 - Title line, first. View "flex-row items-center gap-[6px]" (:47, :57).
 - The mark is a 14 px tile: View "h-[14px] w-[14px] rounded-[3px] border border-report-wordmark" (tailwind :60 #b45309). Inside it an Svg, viewBox "2 2 24 24", 12x12, holding four SvgLine segments of the house: 7,20-7,12, 7,12-14,7, 14,7-21,12, 21,12-21,20. Stroke #b45309, width 2, round caps. Hidden from the screen reader.
 - The geometry is the repo's own Lot Intelligence mark: BUILD_LI_MARK, mobile/src/constants/buildAnimation.ts:195-200; src/app/(maxbld)/parcel-tool/icon.svg:1. Frame row SVG at tracked-lots.html:291.
 - Then the Text "text-[12px] leading-[16px] font-semibold text-report-muted": content tracked.report_lead "The Building Possibilities ", with a nested Text "text-report-amber-ink" (tailwind :53 #9a4a07) holding content tracked.report_word "Report™".
 - Address, second: Text role header, "text-[22px] leading-[28px] font-bold tracking-[-0.22px] text-report-ink" (frame :46; tracking precedent authPage.ts:60). Contract lots.i.address, else content tracked.address_not_published (RR-0542 2b).
 b. Lines group, gap-[2px] (:49). Lines are "text-[13px] leading-[18px] font-normal text-report-muted" (:50). Values are a nested Text "font-semibold text-report-ink" (frame .rows .m b, :146 of the frame CSS block).
 1. Option line:
    - "Your favourite: <name>" when lot.favourite === lot.optionId (content tracked.favourite, new value "Your favourite: ").
    - Else "Option 1 · <name>" when optionId is o1 (new content tracked.option_one "Option 1 · "; RR-0967; frame row 2).
    - Name: content tracked.option_name_<id>, with {n} from contract optionUnits (TrackedBinding.tsx:61-65, kept).
    - Unknown id: no option line (kept). Long names wrap (RR-0973 "two rows").
 2. "Max build <size>": content tracked.max_build, new value "Max build ". Value from contract lots.i.maxBuild, or tracked.not_evaluated (RR-0542 2a). A size never shows without its name (kept).
 3. Nearby group, last, "mt-2 items-start gap-1":
    - RR-0974 (a): the 2 px group gap plus mt-2 (8 px, frame --sp-2) = 10 px. RR-0974 (b): gap-1, 4 px (frame --sp-1). Frame :60-62.
    - Label tracked.nearby_label, visible on row 0 only, spoken-only after (L.spokenOnly, kept; frame .vh).
    - Then the green-dot pill (L.pill plus self-start; contract nearbyCoa.address and date; tracked.nearby_found), or the line tracked.nearby_none or tracked.nearby_not_checked.
    - DB source: coa_applications through the lateral join at tracked.ts:74-89.
Chevron: Icon ChevronRight 18 px, colour report-soft, inside a View "mt-[23px]". That puts it at the right, level with the address (frame .oc .chev :59). L.chevron (parcelSearch.ts:114) is re-pointed.
Removed (built has, frame has not): the Max CoA build Text (TrackedBinding.tsx:89; RR-0973); viewReport (:97-104), TRACKED_REPORT_MARK (parcelSearch.ts:167-172), L.viewReport/mark/viewReportText (:116-118), Z.mark/markViewBox and the three mark hexes (RR-0971); the "Largest option" text (RR-0967); the `nested` helper (:56-58).
Manage rows (frame state 4): no box, no head group, no mark, no chevron. Address 18/24 (L.address :103) and lines 14/20 (L.line :105) with values in L.value (:106, declared today and unused). Order: address, option line, Max build, nearby (L.nearby :107 kept), Remove (kept).
Order change: the option line now comes before Max build (today it comes after Max CoA, :86-94).
Copy: tracked.remove_failed becomes "We couldn’t remove {address}. Try again." with the curly apostrophe of frame state 6.
States, frame to built (all on the phone; goldens unchanged in number, 8):
- 1 Lots tracked: lots golden.
- 3 Honest edge rows: edge_rows.
- 4 Manage: manage_plain.
- 5 Removed: manage golden.
- 6 Remove failed: remove_failed_address, and the remove_failed golden.
- 7 One lot: one_lot, plus the remove_failed golden's "1 tracked lot".
- 8 Empty: empty. 9 Loading: loading (the frame's three blocks equal the skeleton at :204-212).
- 10 Error: error. 11 Offline: offline.
Not built: state 2 "New" (frame note "Ships with MF-59", task-270); state 12 Web (W7; card scope).
Contract and DB fields:
- address: parcels.address_number and linear_name_full.
- favourite: user_tracked_lots.favourite_scenario_key (migration 335:25).
- optionId, optionUnits, maxBuild: the stored record parcel_report_records through readStoredRecord.
- nearbyCoa: coa_applications. count and jurisdiction: user_tracked_lots.
- maxCoaBuild stays in the contract as always null (types.ts:37, useTrackedLots.ts:46), so a strict parser built before the change still parses. The surface stops reading it, and the descriptor's inputs.field_whitelist drops it.

3. Server rule (RR-0967), src/lib/parcels/tracked.ts
- pickRowOption (:160-180): the favourite's pick (favouritePick :137-156, unchanged), else Option 1, the first of OPTION_SIZES in report order (pageOptionIds()[0], pinned to be o1).
- Option 1 shown with a size the formatter accepts gives its size. Otherwise optionId o1 with null size.
- No lineage (switch off, miss, stale, gated, uncounted, stored read throws; :196, :219-226) gives the favourite when it is a page option without a unit count, else o1, both with null size.
- "Largest" is gone, along with its logWarn text.
- Refine "an option with no size is the favourite only": the server copy (types.ts:43) and the phone copy (useTrackedLots.ts:52) widen to "the favourite or Option 1". It lands in the same commit as the pick, so neither the route parse (route.ts:82) nor the phone parse can refuse a served row.

4. Commits (each test red at the head before green; red output saved once under docs/reports/red-evidence/MF-51/)
C0 (plan-prep, the tool's commit): prereg-MF-51-2.json and docs/reports/panels/MF-51.json.
C1 "Tracked Lots: a lot with no favourite is Option 1, on the server and in both parsers".
T1 src/tests/parcels-tracked.infra.test.ts: a new describe "O Option 1 when there is no favourite (RR-0967)" replaces "L the largest pick" (:262-287).
 - O1: no favourite, a larger houseplex stored: optionId o1 with Option 1's size. Fails today: o3 is picked.
 - O2: no favourite, Option 1 hidden or not evaluated: o1, size null, GET 200. Fails today: another option, and the refine would 500.
 - O3: no favourite and no stored read: o1, units and size null. Fails today: null.
 - O4: a favourite with no stored read: its id, no size; a unit-count favourite gives o1. Fails today: null.
 - O5: hidden favourite, unusable-count houseplex favourite, or a key that is no page option: o1. Fails today: largest.
 - O6: pageOptionIds()[0] is o1. A guard, red by a plant of the expected id.
 - Re-pinned in the same file: E (:302-325) and F (:327-335) to optionId o1 with null size, and the P case (:647-). The uncounted-lot M cases (:416-433) also go to optionId o1 with null size. :594-645 move to Option 1 in place of the largest; :634 now expects option = favourite.
T2 mobile/__tests__/useTrackedLots.test.ts (:32-38): o1 with no size and a null favourite parses (fails today at useTrackedLots.ts:52); o5 with no size and not the favourite is still refused.
Code: tracked.ts, types.ts, useTrackedLots.ts.
Contract descriptor dated note (prior text kept): purpose, data_story, under_126 now say "the favourite option's size, else Option 1's". Written in census/contracts.json, emitted by generate-surface-registry.mjs --emit-descriptors.
Generated in C1: the contract descriptor, then the registry and the review queue (generate-surface-registry.mjs, plain run).
Checks at C1:
 - The hooks: typecheck, lint, the root suite's related run.
 - parcels-tracked.infra.test.ts, and phone jest on useTrackedLots.test.ts.
 - generate-surface-registry.mjs --check; surface-validate --check (unchanged stdout).
C2 "Tracked Lots: the row is the white report box of option C".
Fixture mobile/__tests__/fixtures/tracked.situations.json, re-pointed to the frame:
 - lots: P-48 favourite o1 2,670; P-17 o1 2,282; P-9 o1 2,002, None on record.
 - edge_rows: the frame's state-3 rows (an Address-not-published pill, not checked, a no-address lot), plus o1 with no size, and favourites o2, o3 (4 units), o4 and o5 to o8, so every name key stays used by a golden.
 - Every non-favourite row carries optionId o1, as the server now sends.
T3 mobile/__tests__/trackedScreens.golden.test.ts. Fails today: the old row.
 - Rows (:109-152): row 0 of lots reads, in order, "The Building Possibilities Report™", "48 Larchmere Avenue", "Your favourite: Detached House (Pitched Roof)", "Max build 2,670 sq ft · 248 m²", "Latest nearby CoA approval", "42 Larchmere Ave · 14 Oct 2026". Rows 1-2 read "Option 1 · Detached House (Pitched Roof)".
 - The mark: four SvgLine, hidden from the screen reader, equal to BUILD_LI_MARK's path points.
 - The chevron is in the mt-[23px] View after the text column. The box, list, nearby (mt-2, gap-1), address and title classes are as section 2 gives them.
 - No drawn text in any golden or named case contains "Max CoA build", "Largest option" or "View report".
 - edge_rows and unknown_option as section 2.
 - Manage (:153-163): plain rows in the new order, with no title line, mark or chevron.
 - Quoted words (:187-192): option_one, favourite, max_build, report_lead, report_word, and the curly remove_failed. The keys largest, max_coa and view_report are absent.
 - The equality (:85-93) and every-key-used (:98-102) checks hold after the capture.
T4 mobile/__tests__/trackedPage.behaviour.test.tsx. Fails today on texts and copy.
 - Re-pinned: :52-59 (header, then the lines in order, no View report); :67-76 (Manage toggles, no View report count); the curly sentence at :101 and :111.
 - :117-122: unknown option.
T5 mobile/__tests__/trackedLotRowLegacyHide.behaviour.test.tsx (:28-47):
 - The sized row reads "Option 1 · Detached House (Pitched Roof)" and "Max build 2,670 sq ft · 248 m²". The empty row (o1, null size) reads "Max build Not yet evaluated" with its Option 1 line.
 - No "Max CoA build" anywhere. The legacy refusal is unchanged.
 - Fails today: Largest option and the Max CoA lines.
T6 new mobile/__tests__/trackedScreen.mount.behaviour.test.tsx renders the real tracked.tsx with the real useTrackedLots and a QueryClient. It mocks only fetchWithAuth, authStore, expo-router, Sentry and safe-area (the mocks of useTrackedLots.test.ts and trackedPage.behaviour.test.tsx).
 - M1: with a token, one GET of /api/parcels/tracked, and the boxes drawn as T3 row 0. Fails today on the row.
 - M2: a box press pushes '/(app)/parcel-tool/<id>'.
 - M3: no token, no GET, the Loading state.
 - M4: a 500 draws "We couldn’t load your tracked lots." and Try again; the press sends a second GET whose 200 draws the boxes.
 - M5: an empty list draws the empty page; Search an address navigates to Lookup.
 - M2 to M5 are guards, proven red on named plants in a scratch copy (the path, the enabled gate, the push route, the navigate call) and recorded.
Code:
 - TrackedBinding.tsx: rowLines, row and the dated header note.
 - parcelSearch.ts: new layout keys (box, boxList, boxText, head, titleRow, liTile, title, titleWord, boxAddress, boxLines, boxLine, boxNearby) and TRACKED_LI_MARK (viewBox "2 2 24 24", size "12", four segments, stroke and width); retired keys as section 2.
 - mobile_tracked_lots.content.json: -largest -max_coa -view_report, +option_one +report_lead +report_word, values for max_build, favourite and remove_failed.
 - Census row in census/mobile-product.json, a dated note with prior text kept: purpose, render.list.item_archetype, checks[0].why, limitations[0], the field_whitelist without maxCoaBuild.
 - Spec 100 §4 and Spec 117 §6.3 dated notes (the row of option C, RR-0967, RR-0969 to RR-0974; the 24 px house-mark and "View report" use of the §6.3 note is superseded).
Generated in C2 (writers):
 - mobile/src/generated/surfaces/mobile_tracked_lots.json and mobile/__tests__/fixtures/surfaces/mobile_tracked_lots.goldens.json: scripts/surfaces/emit-mobile-surfaces.mjs --write.
 - The eight src/tests/fixtures/surfaces/mobile_tracked_lots/*.mobile.json: scripts/surfaces/tracked-golden-capture.ts --write, run with tsx and the mobile tsconfig. Each is written whole, and all eight move because they carry the descriptor/content fingerprint.
 - mobile_tracked_lots.descriptor.json: generate-surface-registry.mjs --emit-descriptors.
 - 127-surface-registry.md and 127-surface-review-queue.md: the plain run.
 - Order: capture, emit, then every --check.
Checks at C2:
 - The hooks; phone typecheck.
 - Phone jest on T3 to T6 plus useTrackedLots.test.ts and daylightSearchPages.golden.test.ts.
 - tracked-golden-capture.ts --check, emit-mobile-surfaces.mjs --check, generate-surface-registry.mjs --check.
 - surface-validate --check: the stdout must still read "26 surfaces, 148 goldens" and "26 surfaces, 683 strings". Three keys out, three in. Stop and ask if it moves: one of the two pins sits in task-521's running file.
Then: the station suite on C2, the review inputs, the review in two parts, a separate grounder, the close (records only).

5. Size (Spec 137 §7.1: about 80,000 per part, two parts). GUESS, from file shapes, not measured.
- Part 1 = C1, about 25,000: tracked.ts 4k, types and phone schema 2k, infra test 12k, schema test 1.5k, contract census and descriptor 4k, red evidence 1.5k.
- Part 2 = C2, about 62,000: binding 10k, constants 6k, content and slice 3k, fixture 8k, golden test 8k, page and legacy tests 6.5k, mount test 10k, census and descriptor 6k, specs 3k, red evidence 1.5k.
- Exempt from the review range: the *.mobile.json goldens, goldens.json, the registry and the review queue.
- Stop and ask if check-lane-close.mjs --review-diff task-531 shows either part over 80,000.

6. Not built (named)
- Frame state 2 "New" (MF-59, task-270).
- Frame state 12 web (W7): it needs its own route and binding, more than "no extra size".
- Retry feedback while Try again runs.
- RR-0963 Option 7 rename (it follows the report title).
- Dropping the contract's always-null maxCoaBuild: its own card, after no installed phone parses it.
- The ™ drawn half-size and raised: React Native nested Text cannot raise it, so it runs at line size, as BuildAnimation.tsx:195 does.
- v1's McTest J-API tracked steps: the lane runs no database and could not prove them red then green; O1 to O3 cover the cause.
- J-WEB-FULL and J-PHONE track_lot stay waits.
- No walk-readiness tool.
- Small Pages DECISIONS.md:61 and :83 records (the mock lane's owed list; outside the repo).

Known traps:
1: not applicable, no count moves in two commits: the golden count 8 (trackedScreens.golden.test.ts:87), 148 goldens and 683 strings stay
2: applies, section 4 C1 and C2: every generated output (slice, goldens.json, eight *.mobile.json, two descriptors, registry, review queue) is on the Files line with its writer named
3: applies, commit subjects name the work in words; trailers Task: task-531 and McFrontend-Task: MF-51 only; no M-n, LC-n, R-XX, INV-n or BOOT-1 token
4: applies, every line cite read at 50f18a568; bindings.json, SurfaceRenderer.tsx, the conformance pin, the 136 handbook (task-521) and 137 (task-528) are named without line cites and are not changed
5: not applicable, no page-table key of report-page.json is added or removed; only the Tracked Lots content file changes keys
6: not applicable, the one new file is mobile/__tests__/trackedScreen.mount.behaviour.test.tsx, outside every chk3 component glob (policy-config.json)
7: applies, section 4: T1 re-pins E, F, M, P and the favourite block of parcels-tracked.infra.test.ts; T3 to T5 re-pin the row texts; the two string pins are checked unchanged
8: applies, sections 1 and 3: MAXBLD_WEB_LIVE (maxbld-web.ts:22, false on the board) gates every size; favourite reads user_tracked_lots.favourite_scenario_key at list time; the token comes from authStore at sign-in
9: applies, C2: goldens.json members are carried by emit-mobile-surfaces.mjs from the *.mobile.json; each *.mobile.json is written whole by tracked-golden-capture.ts
10: applies, the Files line is written once in the card Description; this plan refers to it
11: applies, each red-evidence file and each seat and grounder report is written once (save-report); a second run takes the next name
12: applies, section 2: at 375 px the box text column is about 283 px; the address wraps, never truncates; long favourite names wrap to two lines; label and pill stack. On tablet the column stays capped at SEARCH_MAX_WIDTH and centred (TrackedBinding.tsx:257); the same boxes
13: applies, section 2: "Not yet evaluated" (RR-0542 2a), "Address not published" (RR-0542 2b), "None on record" and "Not checked for this lot" (frame state 3 note), "Option 1 · Detached House (Pitched Roof)" (RR-0967, frame row 2)
14: applies, section 6 carries v1's not-built items (MF-59 New, W7 web, retry feedback, RR-0963, the J-WEB-FULL and J-PHONE waits) and v1's dropped J-API probe
<!-- SECTION:PLAN:END -->
