---
id: TASK-578
title: >-
  McAdopt card: the category chips and option rail as the mock draws them, and
  the swipe-up page showing one option at a time, driven by those chips
  (ADOPT.NAV; RR-1349, RR-1350, RR-1352, RR-1354)
status: LATER
assignee: []
created_date: '2026-12-23T15:43:00Z'
updated_date: '2026-12-24T16:42:00Z'
labels:
  - LANE-PHONE
  - McApp
  - McAdopt
milestone: m-3
dependencies:
  - TASK-565
priority: high
type: build
ordinal: 249210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: McAdopt card: the category chips and option rail as the mock draws them, and the swipe-up page showing one option at a time, driven by those chips (ADOPT.NAV; RR-1349, RR-1350, RR-1352, RR-1354)

This card is ADOPT.NAV, added to the McAdopt cards of the phone report adoption by the operator rulings RR-1352, RR-1354 and RR-1357 (card set: orchestrator decision RR-1357, Placement-Grounder-Q9), so that every behaviour of the approved mock sits on exactly one card.

Why: RR-1350 and RR-1352 say the chips drive the option and the page; the app has a plain ScrollView of chips that only select (RB:1290) and a scrolling list of every option.

What: the three category chips as the centred loop; the option rail (toggles, locks, the renovation two rows); one shown-option state; the swipe-up panel with two stops; the page shows exactly the shown option; the options sheet from the address goes.

Ruling: RR-1350: "When you press rental build, two chips appear 6 Units and Flat roof and we you press them the animation changes depending on the option." and "Depending on the option selected the siwpe up page changes as per the mock". RR-1349: "also ensure the settings button is capture and the chips for Rental Build, New Build and Renovate Existing".

Not in scope: the viewer's move (576); the per-option page contents (OPTPAGE); the hint and the hold (576); the top bubble (565).

Standard: docs/specs/02-web-admin/mcadopt-standard.md

Design source: the approved phone report mock v34, pinned by sha at this card's plan; the mock's own code is the guide for the port, adapted to the phone and never pasted (RR-1354, RR-1278).

Size: R 130k (mock about 25k x 1.8 = 45k, one-option page conversion and deleted list code 40k, hidden-option rule and every-combination fixtures 25k, comparison map and harness 20k), D 15k, G 5k, F 44k: expected about 252,000, high about 304,000, stop 305,000. Sized at registration, RR-1238; RR-1270 item 1.

Order (Placement-Grounder-Q9, orchestrator decision RR-1357): 574, 565, ADOPT.NAV, 575, 576, ADOPT.VIEWER-2B, 566, ADOPT.OPTPAGE, 567, 568, ADOPT.SHEETS, 577, 537, ADOPT.SAVE, then the switch-on cards. The cards share ReportBinding.tsx, ReportPageHost.tsx and reportPage.ts, so they run one after another, and each is planned only after the one before it folds.

Ids claimed in the ledger: MF-165, round-308. FE ids are claimed at plan time.

Draft paths, which the planner confirms (no Files line is written at registration): RB, RH, mobile/src/constants/reportPage.ts, mobile/src/lib/reportSizing.ts, the page-table report-page.json (category chips data from 564), mobile/__tests__ (behaviour, goldens), scripts/analysis/report-compare.mjs, tests/e2e/report-compare.measure.ts, the page-text keys.

Source: the whole-mock inventories and the placement text in ~/Buildo-scratch/lanes-20261223/storeys-lot-lane/ (INVENTORY-S1-shell.txt, INVENTORY-P2-option-page.txt, SCOPE-GROUNDER-V7.txt, PLACEMENT-GROUNDER-Q9.txt); every planner and every integration seat is given them (RR-1357).

The plan carries the pre-plan checklist stages A to F in its own text (RR-1242).

Known failure points: the plan goes stale after the previous fold, so every cite is re-read on the folded tree (trap 4). A removed pin is re-pinned with its prior value kept in a dated comment. The first step runs node scripts/analysis/report-schema.mjs --check green. Shared failure points: readers in the plan-readers form, one path per line with a reason of 30 or more characters (scripts/analysis/plan-readers.mjs:286-295); triage quotes hold no asterisk, backtick or double quote; posting the plan review moves the plan hash, so the grounder re-issues after the post; a path under src/tests/surfaces needs a prereg file, a panel record and the McFrontend-Task trailer; the output review is one separate reviewer.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 M1: answered by the plan's trap 15 line and a result line for every part of the standard.
- [ ] #2 M2: applies; the switch subset's evidence from ADOPT.COMPARE for every option is regenerated at the current page-table sha and green, each failed pair fixed or ruled; the evidence is generated at the six-lot subset and the viewer settings: storeys 1 (paired to 2), 2 and 3 with 4 by server and headless-engine frames, lot i and c, lane 0 and 1, phone height s, m and l, width 390 and 360, text 100 and 130 (200 cut text accepted, standard rule 2), and state 0, rm and the data-poor states (RR-1347).
- [ ] #3 M3: the schema check is green at the first step and at close, and RS-13 runs strict for every option the chips, rail and page touches.
- [ ] #4 M4: every field the chips, rail and page shows traces to the signed field table or a page-text key; no literal in a binding.
- [ ] #5 M5: lines added and removed in the three named source trees are reported, with the per-option drawing code it replaces named as deleted and the existing components named as reused.
- [ ] #6 M6: both seat answers are recorded as finding lines and ruled by the grounder.
- [ ] #7 M7: the chips, rail and page is rebuilt with existing components; no mock page file, mock-only text or trial data is in the diff.
- [ ] #8 The three category chips are New Build, Renovate Existing, Rental Build in that order (CAT_ORDER, M:6454-6457) as the three-copy loop: the pressed chip is the category of the shown option, not the last tap (syncChips M:6861); the chosen chip slides to the centre over 420 ms by the shorter way and settles to the middle copy 140 ms after a hand scroll (CCT M:6858, M:6875-6880); under Reduce Motion it moves at once; the edges fade; test: __v12.state().cats (cat, on, rect) at each option id.
- [ ] #9 A press opens the category's first option: New Build option-1, Rental Build option-3 (the 2 to 4 unit houseplex, pitched), Renovate Existing option-r1 after house details else the renovation question ren-0; pressing the chip already shown, at rest, only re-syncs (chipOpen M:6260, click M:7031-7032); test: __v12.chipOpen and the mock at chip=ren&details=entered and hd=0 and 1.
- [ ] #10 The chips and the rail are hidden and inert while a loader or closing plays (v13-hide, M:8174-8184, 8248) and shown again at landing with the panel (task-576 lands them).
- [ ] #11 The option rail sits under the picture card, 44 high (96 for the renovation rows), its top following the card's height with a 0.3 s move, hidden at ren-0 and during loaders (M:6790-6812, 6522-6525).
- [ ] #12 New Build shows Flat roof, Secondary suite and the rear chip (Garden suite, or Laneway suite on a lane lot: REAR M:6251); Rental Build shows 6 Units and Flat roof; the targets are the mock's map (railModel M:6766-6783: o1/o2/o4/o4F/o5/o6; option-3/3F/8/8P); every combination offered is tested at lane 0 and 1; test: __v12.state().rail.chips (key, text, on, lock, why, to).
- [ ] #13 Renovate Existing shows two rows of three, ADD ON: Back + up (option-r2), Back (option-r1, key back.text), Envelope (option-r3); INSIDE: Gut job (option-r4), Basement (option-r6), Underpinning (option-r5); each chip's aria-label is the full option title; pressing the chip already on only recentres; no sideways scroll (REN_GROUPS M:6763-6765, click M:7026).
- [ ] #14 A locked combination is dimmed to 40 percent with a lock glyph in place of the check and aria-disabled, and a tap shows a white pill (role status) above the rail for 2.6 s with a 260 ms fade: 'Flat roof is not offered with the {rear}' (key report.flat_rear_not_offered) and 'The {rear} comes with a pitched roof only.' (page-text key to be added; the mock holds it as an English literal, M:6763) (lockNote M:6855).
- [ ] #15 The pressed state is the amber fill with a check glyph and aria-pressed and follows the shown option; the look values come from design tokens (chipHTML M:6784-6789, CSS M:1396-1399).
- [ ] #16 The rail centres the chosen chip as near as the ends allow, the last visible chip cut part-way, over 380 ms, edge fades only where more chips lie beyond (railTarget M:6817-6834, railScrollTo M:6836, railFade M:6847); at width 360 the renovation rows step tighter (fitRows M:6813).
- [ ] #17 Where an option is hidden by the ready list (today o5, o6, o8) its toggle chip is not offered, the other toggles keep the mock's targets, and a category whose options are all hidden shows the chip row empty (OPERATOR Q2 default).
- [ ] #18 The shown option is one value; roof twins share one page (option-1/2, 3/3F, 4/4F, 8/8P; baseId M:6255): the page changes only its title and the bubble figures between twins (o.rf).
- [ ] #19 The swipe-up panel has two stops, rest and full: a handle (22 px, role button, aria-expanded, key panel.handle.more); a drag locks to vertical after 6 px, clamps FULL minus 20 to rest plus 40, and on release a velocity above 0.3 px/ms decides, otherwise the nearer stop; 300 ms ease-out (1 ms under Reduce Motion); tap or Enter or Space on the handle toggles; Escape or Back returns it to rest before anything else; content scrolls only at full and resets at rest; a drag at full moves the panel only when pulled down from the top (panelTo M:6911-6918, grab M:6906-6950, M:7041).
- [ ] #20 The swipe-up page is the one article of the shown option under the rail (detHTML M:6341-6347), replacing the scrolling list and the options sheet from the address; an option change cross-fades the page 260 ms out and 300 ms in with a 120 ms delay, slides the panel to rest if it was up, and re-renders the rail smoothly inside a category and at once across categories (choose M:6951-6972, setPanel M:6884-6901).
- [ ] #21 At the renovation question the page is the form, the panel cannot be dragged or opened, and the rail is hidden (M:6912, 6931).
- [ ] #22 Tests: the comparison pairs the chips, rail, handle and the panel stop at every option, lane 0 and 1, widths 360, 390, 768 and text 100 to 200; the map gains cats, rail, handle.
- [ ] #23 M8: the plan lists every behaviour of this card's area that the mock performs (cite the mock function and lines, the mock setting or query key that drives it, and the test that fails if the app does not do it); a behaviour in the mock's area that no row and no test names fails the card (RR-1352, RR-1354).
- [ ] #24 The checklist stages A to F are in the plan (RR-1242).
- [ ] #25 The category nav carries the page-text key for its accessible name 'Categories' (M:6495); the shown option is host state shownOption added by task-565, driven here.
- [ ] #26 The set shell comparison rows for o3 and o7 that task-565 left ruled open (the shown option is the first in summary order, mobile useReportShell) read green once the chips drive shownOption (owed row from task-565, RR-1018)
- [ ] #27 The bar pill holds the address and the lot heart only, centred together as the mock (M:924, M:1609, M:1692), once this card removes the options button from the pill; the set shell topbar#heart rows at 390, 360 and 768 that task-565 left ruled open read green (owed row from task-565 output review, RR-1373, RR-1018)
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
Dated note 2026-12-23 (orchestrator, RR-1357; learnings of the task-570 and task-574 plan reviews and of RR-1352, to be met in this card's plan, each with a result line): (1) the planner reads the mock's own code for every behaviour of this card's area, including what the mock sets on every frame and not only at set-up, and cites its lines (the task-574 plan ported the wrong loader neighbours from the set-up lines); (2) the integration seat is given the whole-mock lists in ~/Buildo-scratch/lanes-20261223/storeys-lot-lane/ (INVENTORY-S1-shell.txt, INVENTORY-P2-option-page.txt, SCOPE-GROUNDER-V7.txt, PLACEMENT-GROUNDER-Q9.txt) and asked whether every mock behaviour of the area is built here or owned by a named later card line; (3) a list or type the plan adds to is traced to how it is built first (a list derived from the page bindings cannot be added to by hand), and every test and fixture that builds or compares a changed type is on the Files line; (4) every cache or module-level value that depends on the lot or the option is keyed by it, with a test that draws two different lots in one process; (5) each generator's write and check commands are read from its own argument code, and every file it writes is on the Files line; (6) every new test is shown red before the change for the right reason, and a guard that is green before is named a guard with no red evidence claimed; (7) when the comparison's pairing changes, the set of settings it runs changes with it, and every pair that cannot be green on this card is ruled open with the card that closes it; (8) the size carries the standard's x1.08 and is re-priced at the plan fold by the grounder, never by a split; (9) quotes for review and triage files are copied from between backticks, never across them; (10) after the fold the operator is told what is newly visible on the phone and the mock setting to compare it with.

Dated note 2026-12-23 (Scope-Grounder-S5 on the pre-plan walk of task-565 against the mock, ~/Buildo-scratch/lanes-20261223/card565/SCOPE-GROUNDER-S5-part2.txt; orchestrator decision RR-1363 under RR-1311; undo: remove this line before the card is planned): for acceptance #19 replace: ...Escape or Back returns it to rest after the cost note and the settings sheet have closed (task-565, M:7042)...(rest as written).

Dated note 2026-12-23 (Scope-Grounder-S5 on the pre-plan walk of task-565 against the mock, ~/Buildo-scratch/lanes-20261223/card565/SCOPE-GROUNDER-S5-part2.txt; orchestrator decision RR-1363 under RR-1311; undo: remove this line before the card is planned): for acceptance #14 replace: ...'The {rear} comes with a pitched roof only.' (key to be added by this card; the mock holds it as a function, rearFlat M:6761)...

Dated note 2026-12-23 (Scope-Grounder-S5 on the pre-plan walk of task-565 against the mock, ~/Buildo-scratch/lanes-20261223/card565/SCOPE-GROUNDER-S5-part2.txt; orchestrator decision RR-1363 under RR-1311; undo: remove this line before the card is planned): one acceptance line added.

Dated note 2026-12-23 (orchestrator; station learnings of task-570 and task-574, to be met in this card's plan and by its lane, each with a result line): (S1) before the station, the lane runs the WHOLE property-test folder and every test file that reads a file on the Files line (the plan-readers list), not only the related run of the commit hook: both station failures of task-574 and the one of task-570 were tests ruled not changed at plan time that read a changed list or engine value; (S2) the plan's reader section opens each not-changed test that reads a changed file and names the value it reads; a folder-level reason is accepted only for tests that read no changed value; the integration seat is asked to check exactly this (RR-0570); (S3) nothing is committed or written in the lane worktree while its station run is live (task-574 lost a full passing run to a commit made during it: the station answers that the worktree changed during the run); the comparison and evidence commits come before the station starts; (S4) the lane links mobile/node_modules to the full phone install (~/Buildo-wt-mcadoptgen/mobile/node_modules, which holds the web package the comparison needs) at its first step; (S5) one suite at a time: a lane that finds the suite lock held waits and retries, and the orchestrator starts no long test-stack job while a lane is within two hours of its station run; (S6) a station failure is handled by the lane without the operator: read the fail file under ~/Buildo-scratch/push-station/fail/, send the cause to a grounder, make the one fix the grounder rules (test-only where the code is right), re-run the listed readers, then the station again.

Dated note 2026-12-23 (PLAN-565-v2): task-565 leaves the options sheet opened from the bar address unchanged; #20 here removes it. The task-564 note asking task-565 for chipSelected and chipOpen is met by #8 and #9 here. task-565 adds shownOption and a harness chips group recorded ruled open, closing with this card.

Dated note 2026-12-23 (from task-565 fold): shownOption starts at the first option section the page draws in summary order (no accepted list is sent, report-page.json:684); the roof chip is what makes the o1 and o2 bubble titles differ after the on-phone roof-word drop (O2); the harness top bubble is group topbubble, while bubble stays the concept name bubble; the chips group is ruled open to this card.

Dated note 2026-12-24 (RR-1379, the task-565 learnings; the plan carries each as a checklist line with its result): L1 the station runs only when the card is finished: every build part committed, every acceptance line shown met with its evidence, the mock comparison run on that code. L2 comparison first, station second. L3 every ruled difference is narrow from its first commit: the exact measures it covers and a bound (the tool's fails list and centreMax); no entry without a key. L4 one fold for all review findings: fix all, the separate fix check reads the fixes and its notes are folded, then ONE station run; the fix check comes before that station, not after. L5 outcome forms: a MED or higher BUG closes only by fixed:<sha> <path> or the operator's own words recorded as a decision; task: is for DEFER lines only; wontfix and pile close only LOW and NIT; an orchestrator decision is never written ruling:. A row left for a later card is closed by an acceptance line added on the board to that card, named in the M2 evidence. L6 target two station runs (one before the review, one after all fixes); a third needs a stated reason to the operator. Size: task-565 was sized 330,000 and built about 557,000 (70 percent over); size this card at registration against that growth and split then, never after the plan (RR-1238). Tool-only changes: RR-1378.

Dated note 2026-12-24 (RR-1381, orchestrator decision under RR-1238; pre-plan text ~/Buildo-scratch/mcfrontend/card578/SCOPE-GROUNDER-N3.txt, given whole to the planner): SPLIT AT REGISTRATION. This card keeps the chips, the rail, the one shown option, the one-option page, the removal of the options sheet and the glance list, #26 and #27. The swipe-up panel moves to task-585 (MF-170, ADOPT.NAV-2): acceptance #19 whole, the panel part of #21 (the hidden rail at the renovation question stays here), and the handle and panel-stop rows of #22; the plan answers those three as moved to task-585 and rules the handle and panel-stop comparison rows open to it, narrowly. Size after the split: expected about 300,000, stop 350,000 (the size line in the Description is superseded). Corrections, the mock's code wins (RR-1347): #18 option-1 and option-2 are two pages with the cross-fade; only 3/3F, 4/4F and 8/8P share a page (baseId M:6255, panelKey M:6883). #9 a press on the shown category's chip only re-syncs when the shown option is that category's first option; otherwise it opens the first option (M:7031). Open with the operator (RR-1381 item 4): what the Rental Build rail shows while 6 Units is hidden and option 3 holds one roof set; the planner plans it as its own build part so the answer changes one part.
<!-- SECTION:NOTES:END -->
