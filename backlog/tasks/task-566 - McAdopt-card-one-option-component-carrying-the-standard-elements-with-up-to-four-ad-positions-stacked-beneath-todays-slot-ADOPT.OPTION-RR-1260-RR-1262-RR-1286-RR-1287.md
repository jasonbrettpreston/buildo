---
id: TASK-566
title: >-
  McAdopt card: one option component carrying the standard elements, with up to
  four ad positions stacked beneath today's slot (ADOPT.OPTION; RR-1260,
  RR-1262, RR-1286, RR-1287)
status: LATER
assignee: []
created_date: '2026-12-22T14:58:00Z'
updated_date: '2026-12-24T19:39:00Z'
labels:
  - LANE-PHONE
  - McApp
  - McAdopt
milestone: m-3
dependencies:
  - TASK-565
priority: high
type: build
ordinal: 237210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: McAdopt card: one option component carrying the standard elements, with up to four ad positions stacked beneath today's slot (ADOPT.OPTION; RR-1260, RR-1262, RR-1286, RR-1287)

This card is ADOPT.OPTION, card 8 of the 11 McAdopt cards.

What it builds:
1. One option component that draws the standard elements ADOPT.GEN-1 (task-560) declares, the same for every option.
2. The confidence word is a standard element. The carry line task-455 leaves on task-484 names it as an element of this card.
3. The ad case at mobile/src/components/surfaces/ReportBinding.tsx:826 draws ad positions 1 to 4, stacked beneath today's slot, each with the Sponsored label (scripts/surfaces/_schema/report-presentation.json:193). An off or empty position draws nothing (RR-1286 item 5). Each position's sponsor comes from per-user data (RR-1287); until such data names a sponsor, every position draws nothing.
4. The layout at 375 px and on a tablet is stated (trap 12).

Not on this card: declaring the positions, their kinds and their switch (ADOPT.GEN-1, task-560); the contract slots and the placement seed (ADOPT.STORED, task-569); serving a sponsor (task-216); the concepts window (ADOPT.CONCEPTS, task-567).

Standard: docs/specs/02-web-admin/mcadopt-standard.md

Design source: the approved phone report mock, pinned by sha at this card's plan.

Size: expected about 260,000 bytes of review diff, high about 314,000, stop 315,000. R 136k, x1.08 applied. Sized before the plan, RR-1238; RR-1270 item 1.

Order and dependencies: it depends on ADOPT.SHELL (task-565). Card zero (task-558) is built and folded. Cards 6 to 10 share ReportBinding.tsx and ReportPageHost.tsx, so they run one after another, and each is planned only after the one before it folds. ADOPT.CONCEPTS (task-567) waits on this card.

Ids claimed in the ledger: MF-154, round-295. FE ids are claimed at plan time. No migration.

Named readers: the reader list comes first, because many tests read mobile/src/components/surfaces/ReportBinding.tsx and mobile/src/components/surfaces/ReportPageHost.tsx; src/tests/surfaces/ad-slot.golden.test.ts and the report-page fixtures for the ad case. All traced at A2.

Known failure points: the plan goes stale after the previous fold, so every cite is re-read on the folded tree (trap 4); the cites above are from b80c87129. The first step runs node scripts/analysis/report-schema.mjs --check green. Shared failure points: readers in the plan-readers form, one path per line with a reason of 30 or more characters (scripts/analysis/plan-readers.mjs:286-295); triage quotes hold no asterisk, backtick or double quote; posting the plan review moves the plan hash, so the grounder re-issues after the post; a path under src/tests/surfaces needs a prereg file, a panel record and the McFrontend-Task trailer; the output review is one separate reviewer.

The plan carries the pre-plan checklist stages A to F in its own text (RR-1242).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 M1: answered by the plan's trap 15 line and a result line for every part of the standard.
- [ ] #2 M2: applies; the switch subset's evidence from ADOPT.COMPARE for every option is regenerated at the current page-table sha and green, each failed pair fixed or ruled.
- [ ] #3 M3: the schema check is green at the first step and at close, and RS-13 runs strict for every option the component draws.
- [ ] #4 M4: every field the component shows traces to the signed field table or a page-text key, the confidence word and the Sponsored label included; no literal in a binding.
- [ ] #5 M5: lines added and removed in the three named source trees are reported, with the per-option drawing code it replaces named as deleted and the existing components named as reused.
- [ ] #6 M6: both seat answers are recorded as finding lines and ruled by the grounder.
- [ ] #7 M7: the component is rebuilt with existing components; no mock page file, mock-only text or trial data is in the diff.
- [ ] #8 One option component draws every option, and the confidence word is a standard element.
- [ ] #9 Ad positions 1 to 4 draw stacked beneath today's slot, each with the Sponsored label; an off or empty position draws nothing, with no empty box.
- [ ] #10 The 375 px and tablet layouts are stated and tested (trap 12).
- [ ] #11 The checklist stages A to F are in the plan (RR-1242).
- [ ] #12 The option component draws the picture slot through the viewer (ADOPT.VIEWER-1, task-575); no second per-option drawing code exists.
- [ ] #13 M8: the plan lists every behaviour of this card's area that the mock performs (cite the mock function and lines, the mock setting or query key that drives it, and the test that fails if the app does not do it); a behaviour in the mock's area that no row and no test names fails the card (RR-1352, RR-1354).
- [ ] #14 The ad run task-578 draws (each option section followed by ad_oN and every ad_oN_pK) draws positions 2 to 4 in K order after ad_oN; a planted ad_o1_p2 row draws on o1 only; the comparison row task-578 rules open (mock sponsor present, real page absent, nothing served, task-216) reads green once a creative is served. Owed from task-578 (integration#1, reality-check#7, Design ruling F1, RR-1018).
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-22 (task-569): stacked beneath today's slot reads as four positions in all, ad_position_1 taking today's slot's place and positions 2 to 4 added beneath it, not five boxes (v33 field table: today's slot 130, the added slots 78; unaccepted). The preview refusal for the four positions stays until a later card adds the four position fields to the ad_present fixture. From the plan grounder's ruling on task-569 (integration#1, integration#6).

Dated note 2026-12-22 (plan grounder of task-560, MF-148): From task-560: positions 2 to 4 are table rows ad_oN_pK bound to ad_position_K with the same option key and brief D1; core.ts needs no change; RS-13 reads position 1 only; the confidence word is the size element (part size.badge), no 13th key; every ad pair of o1 to o4, o7, o9 to o13 is ruled to this card in ruled-560.json with row counts and must be fixed or re-ruled with new counts.

Dated note 2026-12-22 (from task-560, folded at aae87bd62; output review by Output-Reviewer-R7; ruled list docs/reports/red-evidence/MF-148 and the lane report docs/reports/lanes/2026-12-22/mcadoptgen/REPORT.md): this card owns (1) the 88 tap-size rows the comparison ruled here, still on screen until this card draws the option component; (2) the lot size and lot details sections of the standard set; (3) the per-option ad geometry for positions 1 to 4, where task-560 declared and bound the positions and drew none beyond position 1; (4) the Option 9 ad case the lane report names as a plan error. The plan for this card clears each ruled row or names it again.

Dated note 2026-12-22 (owed by the task-561 plan review, Plan-Grounder-V8 ruling Part 3, docs/reports/reviews/task-561/GROUNDER-PLAN.md): bound by the ad section ad_reno", see CONFLICTS 3): "From task-561: the manifest holds ad rows for ad_position_1 to ad_position_4 and the keys sponsored_label (a table row) and ad.opens_advertiser_s_site (a mock_only row). It holds no kind words and no sponsor values; the six v33.ad.* keys have no rows (RR-1287). It also holds a legacy ad row for the field renovation_section (bound by the ad section ad_reno) and the legacy rows for lot_size and lot_details, each owned by this card. To adopt a mock_only key, add the page-text key exactly as the table's key and change its row from mock_only to table in the same commit; add no key the signed table does not list. RS-14 does not read the ad section naming ad_oN_pK, which stays fixed only by the standard.$comment comment; when this card draws those sections it adds the lock. Its Files line gains the manifest, its test and docs/reference/maxbld-report-v2-schema.md, and the McFrontend-Task trailer applies.

Dated note 2026-12-22 (from task-563, folded at 912f1bfa0; lane report docs/reports/lanes/2026-12-22/mcadoptmotion/REPORT.md; evidence docs/reports/red-evidence/MF-151): the comparison at the task-563 head leaves between 122 and 221 open rows per ready option, all in report page groups this card owns (above_side, bylaw_specs, size, title, variances, cost, lot_details, lot_size, ad). The plan for this card clears each or names it again.

Dated note 2026-12-22 (the task-557 planner fold PLAN-557-v2, on the plan grounder Plan-Grounder-T4's rulings under RR-1292 and RR-1311, reversible; RR-1326, operator, verbatim: they can build either in all cases).

The manifest rows:
- The title manifest rows title/report.new_build, report.renovate_existing and report.rental_build stay owned by this card.
- task-557 adds those three page-text keys (page-text.json, and report-presentation.json page) but binds none of them under any standard element. It reads them through the page table's `categories` list into the response key `counts`, and counts.word is their only reader.
- So the three rows must end as mock_only or table, never legacy. A legacy row bound by no part fails RS-14 (report-schema.mjs:360); a table row is closed by the extract entries at field-table-v34.keys.json:282-285.
- Do not add a title binding to them.
- The page-text keys are now in the repo. FE-48 stays OWED and is named in words only.

The titles:
- The short bubble titles are the existing option.oN.title keys (pinned by task-557).
- The roof-form rows the chips count (`roof_forms` on each option section) are count data, not titles. The roof word in a title stays with this card's and task-564's roof-arm logic.
- Whether each roof form is drawn as its own card, as in the mock, is put to this card and task-564 (RR-1326 reading).

Dated note 2026-12-22 (Scope-Grounder-N8, RR-1326, operator, verbatim: it should read what the lot can deliver): whether each roof form is drawn as its own card as the mock rows option-3/3F, 4/4F and 8/8P do is this card's. task-564 draws one card per option and the chips draw no number, so no mismatch shows until the closing.

Dated note 2026-12-22 (Plan-Grounder-Q9 for task-126, integration#7): after task-126 C1 a stored lot opens on a picture-less page and the pictures land later, with no height reserved; the From the side box (about 175 px at 375 px) moves content down once. This card builds the option component and so reserves the picture height or holds the open for pictures. Tests P4 and P10 (reportChecked, reportPage.behaviour) are the locks to re-pin. The three code lines in useParcelLookup.ts (:164, :194, :298) are the owner of when the report read is sent; re-read them on the folded tree. Undo: none; this records the seam.

Dated note 2026-12-23 (orchestrator; RR-1346, operator, verbatim, the part on this card: "the main loader, the renovation loader and the main viewer all draw this picture/ animation that matches this setup"; RR-1347, operator, verbatim: "the app should mirror the mock 100%"; orchestrator decision RR-1348, scope grounder Scope-Grounder-V7, text at ~/Buildo-scratch/lanes-20261223/storeys-lot-lane/SCOPE-GROUNDER-V7.txt): one acceptance line added before this card's plan: the option component draws its picture slot through the live viewer. It now follows ADOPT.VIEWER-1 (task-575) and needs the six sample lots of ADOPT.LOTSET (task-574) for its comparison evidence. Undo: remove the line.

Dated note 2026-12-23 (orchestrator decision RR-1357 under RR-1292 and RR-1311, on Placement-Grounder-Q9, ~/Buildo-scratch/lanes-20261223/storeys-lot-lane/PLACEMENT-GROUNDER-Q9.txt; operator rulings RR-1352, RR-1354, RR-1355, RR-1356): the top bubble moves to task-565; the per-option page contents, the sheets, the lot size form and the neighbours strip move to the new card ADOPT.OPTPAGE, which follows this card; the roof twins share one page with the title and bubble figures changing; the size is re-priced with the standard x1.08. Undo: restore the earlier lines from the board history before this card is planned.

Dated note 2026-12-23 (orchestrator, RR-1357; learnings of the task-570 and task-574 plan reviews and of RR-1352, to be met in this card's plan, each with a result line): (1) the planner reads the mock's own code for every behaviour of this card's area, including what the mock sets on every frame and not only at set-up, and cites its lines (the task-574 plan ported the wrong loader neighbours from the set-up lines); (2) the integration seat is given the whole-mock lists in ~/Buildo-scratch/lanes-20261223/storeys-lot-lane/ (INVENTORY-S1-shell.txt, INVENTORY-P2-option-page.txt, SCOPE-GROUNDER-V7.txt, PLACEMENT-GROUNDER-Q9.txt) and asked whether every mock behaviour of the area is built here or owned by a named later card line; (3) a list or type the plan adds to is traced to how it is built first (a list derived from the page bindings cannot be added to by hand), and every test and fixture that builds or compares a changed type is on the Files line; (4) every cache or module-level value that depends on the lot or the option is keyed by it, with a test that draws two different lots in one process; (5) each generator's write and check commands are read from its own argument code, and every file it writes is on the Files line; (6) every new test is shown red before the change for the right reason, and a guard that is green before is named a guard with no red evidence claimed; (7) when the comparison's pairing changes, the set of settings it runs changes with it, and every pair that cannot be green on this card is ruled open with the card that closes it; (8) the size carries the standard's x1.08 and is re-priced at the plan fold by the grounder, never by a split; (9) quotes for review and triage files are copied from between backticks, never across them; (10) after the fold the operator is told what is newly visible on the phone and the mock setting to compare it with.

Dated note 2026-12-23 (orchestrator; station learnings of task-570 and task-574, to be met in this card's plan and by its lane, each with a result line): (S1) before the station, the lane runs the WHOLE property-test folder and every test file that reads a file on the Files line (the plan-readers list), not only the related run of the commit hook: both station failures of task-574 and the one of task-570 were tests ruled not changed at plan time that read a changed list or engine value; (S2) the plan's reader section opens each not-changed test that reads a changed file and names the value it reads; a folder-level reason is accepted only for tests that read no changed value; the integration seat is asked to check exactly this (RR-0570); (S3) nothing is committed or written in the lane worktree while its station run is live (task-574 lost a full passing run to a commit made during it: the station answers that the worktree changed during the run); the comparison and evidence commits come before the station starts; (S4) the lane links mobile/node_modules to the full phone install (~/Buildo-wt-mcadoptgen/mobile/node_modules, which holds the web package the comparison needs) at its first step; (S5) one suite at a time: a lane that finds the suite lock held waits and retries, and the orchestrator starts no long test-stack job while a lane is within two hours of its station run; (S6) a station failure is handled by the lane without the operator: read the fail file under ~/Buildo-scratch/push-station/fail/, send the cause to a grounder, make the one fix the grounder rules (test-only where the code is right), re-run the listed readers, then the station again.

Dated note 2026-12-24 (RR-1379, the task-565 learnings; the plan carries each as a checklist line with its result): L1 the station runs only when the card is finished: every build part committed, every acceptance line shown met with its evidence, the mock comparison run on that code. L2 comparison first, station second. L3 every ruled difference is narrow from its first commit: the exact measures it covers and a bound (the tool's fails list and centreMax); no entry without a key. L4 one fold for all review findings: fix all, the separate fix check reads the fixes and its notes are folded, then ONE station run; the fix check comes before that station, not after. L5 outcome forms: a MED or higher BUG closes only by fixed:<sha> <path> or the operator's own words recorded as a decision; task: is for DEFER lines only; wontfix and pile close only LOW and NIT; an orchestrator decision is never written ruling:. A row left for a later card is closed by an acceptance line added on the board to that card, named in the M2 evidence. L6 target two station runs (one before the review, one after all fixes); a third needs a stated reason to the operator. Size: task-565 was sized 330,000 and built about 557,000 (70 percent over); size this card at registration against that growth and split then, never after the plan (RR-1238). Tool-only changes: RR-1378.
<!-- SECTION:NOTES:END -->
