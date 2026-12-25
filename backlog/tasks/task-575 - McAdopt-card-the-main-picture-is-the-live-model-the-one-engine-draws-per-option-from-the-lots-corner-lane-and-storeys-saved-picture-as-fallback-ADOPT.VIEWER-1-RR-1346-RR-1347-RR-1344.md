---
id: TASK-575
title: >-
  McAdopt card: the main picture is the live model the one engine draws per
  option from the lot's corner, lane and storeys, saved picture as fallback
  (ADOPT.VIEWER-1; RR-1346, RR-1347, RR-1344)
status: LATER
assignee: []
created_date: '2026-12-23T14:50:00Z'
updated_date: '2026-12-25T14:10:00Z'
labels:
  - LANE-PHONE
  - McApp
  - McAdopt
milestone: m-3
dependencies:
  - TASK-574
  - TASK-565
priority: high
type: build
ordinal: 246210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: McAdopt card: the report's main picture is the live model the one engine draws for each option from the lot's corner, lane and storeys, with the saved picture as the fallback (ADOPT.VIEWER-1; RR-1346, RR-1347, RR-1344, RR-1159 item 2)

This card is ADOPT.VIEWER-1, added to the McAdopt cards of the phone report adoption by the operator rulings RR-1344, RR-1346 and RR-1347 (card set: orchestrator decision RR-1348, scope grounder Scope-Grounder-V7).

Why: RR-1346 answer 2 (a) and RR-1347 make the phone's main viewer the mock's live scene. Today it is a stored Image (ReportBinding.tsx:680).

What: the picture slot draws, through SvgXml, the engine's resting frame for the option from the scene facts (the V10S rows, rest pose, plate rules, neighbours, trees, the tuner rows for 2 to 4 storeys). The scene, tuner rows and rule tables are ported typed as repo code (not pasted); the mock's page code is not copied. The stored picture draws when a fact is null, the engine throws or the page asks for it.

Ruling: "This should exactly mirror the mock which is a. I thought this was clear from the mock" and "the app should mirror the mock 100% - hence the settings on the mock to ensure it looks good an works". RR-1347, operator, verbatim: "Everything the 3D main viewer does? ie the overhead view in teh corner - the animation it makes when it completes - the app should mirror the mock 100% - hence the settings on the mock to ensure it looks good an works". RR-1221: nothing is cut. RR-1238: sized at registration. RR-1329: existing components are reused.

Not in scope: the option-to-option motion, the From above circle and the hand-off (card C); the renovation scenes (card D); the concepts window; From the side (stays a saved picture, RR-1005).

Standard: docs/specs/02-web-admin/mcadopt-standard.md

Design source: the approved phone report mock, pinned by sha at this card's plan.

Size: expected about 268,000 bytes of review diff, high about 326,000, stop 330,000. R 144k, x1.08. Sized before the plan, RR-1238; RR-1270 item 1.

Order (RR-1348): A (ADOPT.LOTSET), task-565, B (ADOPT.VIEWER-1), task-566, C (ADOPT.VIEWER-2), task-567, task-568, D (ADOPT.VIEWER-3), task-537. Cards 565 to 568 and B and C share ReportBinding.tsx and ReportPageHost.tsx, so they run one after another, and each is planned only after the one before it folds.

Ids claimed in the ledger: MF-162, round-305. FE ids are claimed at plan time.

Draft paths, which the planner confirms (no Files line is written at registration): mobile/src/lib/sceneRows.ts (new: rows, tuner storeys step, rest pose), mobile/src/lib/sceneFit.ts (new: capOf, plate rules), mobile/src/lib/buildScene.ts, mobile/src/constants/buildAnimation.ts, mobile/src/constants/engine-port-record.json, mobile/src/components/surfaces/ReportModel.tsx (new, using SvgXml and BuildAnimation's stage drawing), mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/components/surfaces/ReportPageHost.tsx, scripts/surfaces/_schema/report-page.json, the generator, mobile/__tests__/ (parity and behaviour), the six fixtures from card A, the three specs above.

Source: the scope grounder texts ~/Buildo-scratch/lanes-20261223/storeys-lot-lane/SCOPE-GROUNDER-V7.txt (the 38 viewer behaviours W1 to W38 and their card lines), SCOPE-GROUNDER-K4.txt and COMPONENT-CHECK.txt in the same folder.

The plan carries the pre-plan checklist stages A to F in its own text (RR-1242).

Known failure points: the plan goes stale after the previous fold, so every cite is re-read on the folded tree (trap 4). A removed pin is re-pinned with its prior value kept in a dated comment. The first step runs node scripts/analysis/report-schema.mjs --check green. Shared failure points: readers in the plan-readers form, one path per line with a reason of 30 or more characters (scripts/analysis/plan-readers.mjs:286-295); triage quotes hold no asterisk, backtick or double quote; posting the plan review moves the plan hash, so the grounder re-issues after the post; a path under src/tests/surfaces needs a prereg file, a panel record and the McFrontend-Task trailer; the output review is one separate reviewer.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 M1: answered by the plan's trap 15 line and a result line for every part of the standard.
- [ ] #2 M2: applies; the switch subset's evidence from ADOPT.COMPARE for every option is regenerated at the current page-table sha and green, each failed pair fixed or ruled; the evidence is generated at the six-lot subset and the viewer settings: storeys 1 (paired to 2), 2 and 3 with 4 by server and headless-engine frames, lot i and c, lane 0 and 1, phone height s, m and l, width 390 and 360, text 100 and 130 (200 cut text accepted, standard rule 2), and state 0, rm and the data-poor states (RR-1347).
- [ ] #3 M3: the schema check is green at the first step and at close, and RS-13 runs strict for every option the component draws.
- [ ] #4 M4: every field the component shows traces to the signed field table or a page-text key; no literal in a binding.
- [ ] #5 M5: lines added and removed in the three named source trees are reported, with the per-option drawing code it replaces named as deleted and the existing components named as reused.
- [ ] #6 M6: both seat answers are recorded as finding lines and ruled by the grounder.
- [ ] #7 M7: the component is rebuilt with existing components; no mock page file, mock-only text or trial data is in the diff.
- [ ] #8 The slot draws the live resting model for o1, o2, o3 and o4 (and o5, o6, o8 when they are switched on) from the scene facts; a null fact, a thrown engine or an unreadable response draws the saved picture; a test pins each.
- [ ] #9 The first option shown is the detached house with a pitched roof (o1) (RR-1346). A data value sets this (the mock's `land` switch); the mock's own default is flat (M:7435).
- [ ] #10 Corner draws the corner neighbours, side street and plate; interior is the default; lane draws the strip only where the lane fact is true; the rear option is o5 without a lane and o6 with one, as a page-table rule that stays inert while both are hidden.
- [ ] #11 Each new-build option draws exactly N storeys, N from its own fitted storeys: 2, 3 or 4; the suite stays lower than the house (suite storeys 1 where it would reach above); o8 draws N+1; the storeys wording matches the model.
- [ ] #12 Roof forms: o3, o4 and o8 draw pitched or flat as the stored roof word says.
- [ ] #13 Scale and place follow the plate rules: width-limited cap, raised under the bubble, at heights s, m, l, widths 390 and 360 and text 100 and 130 (200 cuts text, accepted).
- [ ] #14 The neighbours are capped to 0.9 of the lowest ridge; trees are redrawn as in the mock.
- [ ] #15 Parity: for each of the six sample lots and N 2, 3 and 4 the repo frame equals the mock's V10S output run headless (hash pins, stored under mobile/__tests__/fixtures/engine/).
- [ ] #16 The model holds its rest angle on options (no spin); the angle per option is the mock's ST table.
- [ ] #17 The compare evidence at every viewer setting named in the M2 line is green or each failed pair ruled.
- [ ] #18 Every new file is in engine-port-record.json (portedTo) and the FE-48 lock is green; no BARRED_MARKER text.
- [ ] #19 The page table's A4 frame and the generator declare the derived scene keys; `report-schema.mjs --check` is green.
- [ ] #20 Dated notes are written on the FE-42 row of Spec 135, Spec 126 section 0b item 8, mcadopt-standard.md section 1 and the FE-48 row (what RR-1346 and RR-1347 supersede and what stays).
- [ ] #21 The fit maths is ruled under the animation exception or carries a deviations[] row.
- [ ] #22 M8: the plan lists every behaviour of this card's area that the mock performs (cite the mock function and lines, the mock setting or query key that drives it, and the test that fails if the app does not do it); a behaviour in the mock's area that no row and no test names fails the card (RR-1352, RR-1354).
- [ ] #23 The checklist stages A to F are in the plan (RR-1242).
- [ ] #24 The loader rows card 574 holds as data (LOADER_ROWS in mobile/src/constants/buildAnimation.ts) equal the scene rows this card builds for options 1, 2 and 4 at 2 storeys; a test fails when they differ.
- [ ] #25 reportSizing.ts's model-bottom table is replaced by the live model's extents; the bubble's bottom (bubbleTops M:6632-6637) comes from task-565's bubble.
- [ ] #26 The set shell comparison rows at width 360 that task-565 left ruled open (shellModelBottom captures window heights 667, 740, 844 and 932 only) read green with the live model's extents (owed row from task-565, RR-1018)
- [ ] #27 The set shell comparison rows at width 430 (the l-height phone) that task-565 left ruled open (shellModelBottom captures widths 360, 390 and 768 only) read green with the live model's extents (owed row from task-565 output review, RR-1373, RR-1018)
- [ ] #28 Text growth is capped at the mock's size (RR-1374, operator: cap it at the mock's size): at phone text 130, 160 and 200 the state-screen button labels (back_to_search.text, retry.text), the bar address, the not-found title and the top bubble draw at the size the mock draws them, and the set shell rows task-565 ruled open under RR-1373 item 4 (review#11 and review#12 of task-565) read green with those tool rows removed
- [ ] #29 Owed from task-586 (RR-1393, RR-1350): the phone reads the page key roof_forms; the roof chip of o3 and o4 (and o8 when ready) is pressable when that form is stored; pressing it swaps the option section, the scene and the saved picture to that form; a fixture with both forms stored draws the chip pressable.
- [ ] #30 The rear chip (Garden suite, or Laneway suite on a lane lot; REAR M:6251) goes live under the rear option rule of #10: while o5 and o6 are hidden it is not offered; the card that switches o5 or o6 on adds only the ready-list row, and the chip, its target by lane and the flatRear and rearFlat locks that task-578 builds and tests on planted o5 fixtures then draw live; test: a fixture with o5 ready offers the chip. Owed from task-578 (Design rulings A1 and I1, RR-1018).
- [ ] #31 Owed from the task-586 plan ruling (RR-1393, RR-1350): the pressed chip is the form named by roof_forms.<option>.shown; where an option has no member (a pitched B headline, a missing, doubled or unknown headline word, or neither form stored; today o3 84 lots and o4 2 lots are pitched B) the phone draws today's picture and no pressable pair, never an unmarked toggle; add a lenient roof_forms schema to mobile/src/lib/schemas.ts (a bad value dropped whole, the lookup kept, as scenes); append roof_forms to the contract field_whitelist if a bound screen reads it, update the declaration (fe.32) and move the pin in src/tests/fix-tune.logic.test.ts; measure the payload (about 71 KB on a 118 KB view) and rule it under Q-MF5 (fe.04) before the toggle ships; the other form's section omits concepts, side picture, by-law list and values, o3 unit area and the Most space tag, so the phone shows the dash there; the footprint line is identical in both forms on every lot, so do not use it to prove the toggle.
- [ ] #32 Owed from RR-1398 (operator, verbatim: "yes", to "Do you want the flat roof figures shown on those 86 lots?"): on a pitched B lot (today o3 84 lots, o4 2 lots) the Pitched roof chip is drawn marked as the form the page draws, with its detailed figures reading Not yet available (RR-0741), and the Flat roof chip is pressable and swaps to the flat form's own section, scene and picture from roof_forms; the marked chip is read from the member task-586 sends for the drawn roof word, never guessed. This replaces, for pitched B lots only, the sentence of the line above that says such a lot has no member and no pressable pair.
- [ ] #33 Owed from the task-586 build (lane ruling RULING-RR1398-SHAPE.md under RR-1398): the pressed roof chip is read from roof_forms.<option>.title (flat or pitched, the roof word the page draws), not from shown; shown reads flat, pitched or none, and none means a pitched B lot: the phone draws the page's own section and picture under the marked Pitched roof chip and the Flat roof chip is pressable. Read with this line, the no-member list of the line that begins Owed from the task-586 plan ruling no longer includes a pitched B headline.
- [ ] #34 Owed from task-578 (lane mcnav578, Rail-Rulings-Grounder; RR-1398): Under RR-1398 a pitched B lot gets the flat form's own section and scene from task-586, so the Flat roof chip at o3 and o4 must become pressable when that form is present. This needs a per-form presence signal in scenes (not scenes[to].roof equal to the target roof). Flip the P6 pitched and null cases and the o4 pitched and null cases in mobile/__tests__/reportNav.behaviour.test.tsx (describes 'P5 the New Build rail' o4 test and 'P6 the Rental Build rail' first test), and retire the unconditional soon rule in railModelOf. The presence signal is the roof_forms key task-586 sends (stored per form, title for the drawn roof word).
- [ ] #35 Owed from task-578 (RR-1018; orchestrator routing, RR-1401): at width 360 and normal text the heart in the address pill sits 8.8 px left of the mock's, because the mock shrinks the address and its padding at narrow widths (mock lines 1692 to 1694) and the app bar does not. This card makes the bar match the mock at width 360, alongside its other width 360 lines, and closes that comparison row. Also owed here: the rail bottom at option 3 with text at 130 per cent is 3 px off the mock and has no owner; this card closes it or brings it for a ruling.
- [ ] #36 Owed from task-578 (RR-1409, decision-375): the bar heart reads centred against the mock at width 390 with large text (text 130, l height; 10 comparison rows) and the long-state heart at width 768 at text 100 (4 rows), on top of the width 360 row already owed; each row green or ruled by the operator.
- [ ] #37 Owed from task-578 (RR-1409, decision-375): the Rental Build (o3) card height matches the mock at text 130 to 200 at widths 390 and 768 (the card reads 3 to 10 px short; 112 comparison rows) with its rail bottom; each row green or ruled by the operator.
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

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-23 (orchestrator decision RR-1357 under RR-1292 and RR-1311, on Placement-Grounder-Q9, ~/Buildo-scratch/lanes-20261223/storeys-lot-lane/PLACEMENT-GROUNDER-Q9.txt; operator rulings RR-1352, RR-1354, RR-1355, RR-1356): line M8 added; the size is re-priced. Undo: restore the earlier lines from the board history before this card is planned.

Dated note 2026-12-23 (Plan-Grounder-J6 on the task-574 plan review, docs/reports/reviews/task-574/GROUNDER-PLAN.md; orchestrator decision RR-1359 under RR-1311): one acceptance line added for a part task-574 hands to this card. Undo: remove the line before this card is planned.

Dated note 2026-12-23 (orchestrator, RR-1357; learnings of the task-570 and task-574 plan reviews and of RR-1352, to be met in this card's plan, each with a result line): (1) the planner reads the mock's own code for every behaviour of this card's area, including what the mock sets on every frame and not only at set-up, and cites its lines (the task-574 plan ported the wrong loader neighbours from the set-up lines); (2) the integration seat is given the whole-mock lists in ~/Buildo-scratch/lanes-20261223/storeys-lot-lane/ (INVENTORY-S1-shell.txt, INVENTORY-P2-option-page.txt, SCOPE-GROUNDER-V7.txt, PLACEMENT-GROUNDER-Q9.txt) and asked whether every mock behaviour of the area is built here or owned by a named later card line; (3) a list or type the plan adds to is traced to how it is built first (a list derived from the page bindings cannot be added to by hand), and every test and fixture that builds or compares a changed type is on the Files line; (4) every cache or module-level value that depends on the lot or the option is keyed by it, with a test that draws two different lots in one process; (5) each generator's write and check commands are read from its own argument code, and every file it writes is on the Files line; (6) every new test is shown red before the change for the right reason, and a guard that is green before is named a guard with no red evidence claimed; (7) when the comparison's pairing changes, the set of settings it runs changes with it, and every pair that cannot be green on this card is ruled open with the card that closes it; (8) the size carries the standard's x1.08 and is re-priced at the plan fold by the grounder, never by a split; (9) quotes for review and triage files are copied from between backticks, never across them; (10) after the fold the operator is told what is newly visible on the phone and the mock setting to compare it with.

Dated note 2026-12-23 (Scope-Grounder-S5 on the pre-plan walk of task-565 against the mock, ~/Buildo-scratch/lanes-20261223/card565/SCOPE-GROUNDER-S5-part2.txt; orchestrator decision RR-1363 under RR-1311; undo: remove this line before the card is planned): one acceptance line added.

Dated note 2026-12-23 (orchestrator; station learnings of task-570 and task-574, to be met in this card's plan and by its lane, each with a result line): (S1) before the station, the lane runs the WHOLE property-test folder and every test file that reads a file on the Files line (the plan-readers list), not only the related run of the commit hook: both station failures of task-574 and the one of task-570 were tests ruled not changed at plan time that read a changed list or engine value; (S2) the plan's reader section opens each not-changed test that reads a changed file and names the value it reads; a folder-level reason is accepted only for tests that read no changed value; the integration seat is asked to check exactly this (RR-0570); (S3) nothing is committed or written in the lane worktree while its station run is live (task-574 lost a full passing run to a commit made during it: the station answers that the worktree changed during the run); the comparison and evidence commits come before the station starts; (S4) the lane links mobile/node_modules to the full phone install (~/Buildo-wt-mcadoptgen/mobile/node_modules, which holds the web package the comparison needs) at its first step; (S5) one suite at a time: a lane that finds the suite lock held waits and retries, and the orchestrator starts no long test-stack job while a lane is within two hours of its station run; (S6) a station failure is handled by the lane without the operator: read the fail file under ~/Buildo-scratch/push-station/fail/, send the cause to a grounder, make the one fix the grounder rules (test-only where the code is right), re-run the listed readers, then the station again.

Dated note 2026-12-23 (PLAN-565-v2): the card's model-bottom table is mobile/__tests__/fixtures/report-sizing.mock.json, read by reportSizing.ts; #25 here replaces it.

Dated note 2026-12-23 (from task-565 fold): #25 deletes mobile/src/constants/shellModelBottom.ts (RR-1365 D4) and takes over the report-card content; the shown option picture node with its caption and gallery controls now sits inside report-card.

Dated note 2026-12-24 (RR-1379, the task-565 learnings; the plan carries each as a checklist line with its result): L1 the station runs only when the card is finished: every build part committed, every acceptance line shown met with its evidence, the mock comparison run on that code. L2 comparison first, station second. L3 every ruled difference is narrow from its first commit: the exact measures it covers and a bound (the tool's fails list and centreMax); no entry without a key. L4 one fold for all review findings: fix all, the separate fix check reads the fixes and its notes are folded, then ONE station run; the fix check comes before that station, not after. L5 outcome forms: a MED or higher BUG closes only by fixed:<sha> <path> or the operator's own words recorded as a decision; task: is for DEFER lines only; wontfix and pile close only LOW and NIT; an orchestrator decision is never written ruling:. A row left for a later card is closed by an acceptance line added on the board to that card, named in the M2 evidence. L6 target two station runs (one before the review, one after all fixes); a third needs a stated reason to the operator. Size: task-565 was sized 330,000 and built about 557,000 (70 percent over); size this card at registration against that growth and split then, never after the plan (RR-1238). Tool-only changes: RR-1378.

2026-12-24 from task-565 output review (RR-1373 item 4, orchestrator decision): review#11 and review#12 of task-565, the state-screen button labels, the bar address and the not-found title grow with the phone's text size where the mock caps them; kept as built pending the operator; if he says cap, it is built on this card.
<!-- SECTION:NOTES:END -->
