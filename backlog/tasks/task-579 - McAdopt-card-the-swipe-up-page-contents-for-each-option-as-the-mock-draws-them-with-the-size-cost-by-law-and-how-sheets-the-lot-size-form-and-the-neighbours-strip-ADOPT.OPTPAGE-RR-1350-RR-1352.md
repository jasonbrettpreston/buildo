---
id: TASK-579
title: >-
  McAdopt card: the swipe-up page contents for each option as the mock draws
  them, with the size, cost, by-law and how sheets, the lot size form and the
  neighbours strip (ADOPT.OPTPAGE; RR-1350, RR-1352)
status: LATER
assignee: []
created_date: '2026-12-23T15:43:00Z'
updated_date: '2026-12-24T20:10:00Z'
labels:
  - LANE-PHONE
  - McApp
  - McAdopt
milestone: m-3
dependencies:
  - TASK-566
priority: high
type: build
ordinal: 250210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: McAdopt card: the swipe-up page's contents for each option as the mock draws them, with the size, cost, by-law and how sheets, the lot size form and the neighbours strip per option (ADOPT.OPTPAGE; RR-1350, RR-1352, RR-1257)

This card is ADOPT.OPTPAGE, added to the McAdopt cards of the phone report adoption by the operator rulings RR-1352, RR-1354 and RR-1357 (card set: orchestrator decision RR-1357, Placement-Grounder-Q9), so that every behaviour of the approved mock sits on exactly one card.

Why: RR-1350 says the page changes per option; no acceptance line names the per-option contents.

Ruling: RR-1350: "Depending on the option selected the siwpe up page changes as per the mock". RR-1257: "The lot details are on every option at the bottom when up swipe up. yes I do - we want to recreate the mock".

Not in scope: the option component's standard elements and ads (566); the chips (NAV); the concepts window (567); the live model (575).

Standard: docs/specs/02-web-admin/mcadopt-standard.md

Design source: the approved phone report mock v34, pinned by sha at this card's plan; the mock's own code is the guide for the port, adapted to the phone and never pasted (RR-1354, RR-1278).

Size: R 142k (tiles and groups 20k, figures and labels 22k, variances and neighbours 10k, lot size flow 25k, sheets 45k, harness 20k), D 10k, G 5k, F 44k: expected about 263,000, high about 320,000, stop 320,000. Sized at registration, RR-1238; RR-1270 item 1.

Order (Placement-Grounder-Q9, orchestrator decision RR-1357): 574, 565, ADOPT.NAV, 575, 576, ADOPT.VIEWER-2B, 566, ADOPT.OPTPAGE, 567, 568, ADOPT.SHEETS, 577, 537, ADOPT.SAVE, then the switch-on cards. The cards share ReportBinding.tsx, ReportPageHost.tsx and reportPage.ts, so they run one after another, and each is planned only after the one before it folds.

Ids claimed in the ledger: MF-166, round-309. FE ids are claimed at plan time.

Draft paths, which the planner confirms (no Files line is written at registration): RB, RH, the page table and generator, fixtures for 13 options, mobile/__tests__, scripts/analysis/report-compare.mjs.

Source: the whole-mock inventories and the placement text in ~/Buildo-scratch/lanes-20261223/storeys-lot-lane/ (INVENTORY-S1-shell.txt, INVENTORY-P2-option-page.txt, SCOPE-GROUNDER-V7.txt, PLACEMENT-GROUNDER-Q9.txt); every planner and every integration seat is given them (RR-1357).

The plan carries the pre-plan checklist stages A to F in its own text (RR-1242).

Known failure points: the plan goes stale after the previous fold, so every cite is re-read on the folded tree (trap 4). A removed pin is re-pinned with its prior value kept in a dated comment. The first step runs node scripts/analysis/report-schema.mjs --check green. Shared failure points: readers in the plan-readers form, one path per line with a reason of 30 or more characters (scripts/analysis/plan-readers.mjs:286-295); triage quotes hold no asterisk, backtick or double quote; posting the plan review moves the plan hash, so the grounder re-issues after the post; a path under src/tests/surfaces needs a prereg file, a panel record and the McFrontend-Task trailer; the output review is one separate reviewer.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 M1: answered by the plan's trap 15 line and a result line for every part of the standard.
- [ ] #2 M2: applies; the switch subset's evidence from ADOPT.COMPARE for every option is regenerated at the current page-table sha and green, each failed pair fixed or ruled; the evidence is generated at the six-lot subset and the viewer settings: storeys 1 (paired to 2), 2 and 3 with 4 by server and headless-engine frames, lot i and c, lane 0 and 1, phone height s, m and l, width 390 and 360, text 100 and 130 (200 cut text accepted, standard rule 2), and state 0, rm and the data-poor states (RR-1347).
- [ ] #3 M3: the schema check is green at the first step and at close, and RS-13 runs strict for every option the page contents touches.
- [ ] #4 M4: every field the page contents shows traces to the signed field table or a page-text key; no literal in a binding.
- [ ] #5 M5: lines added and removed in the three named source trees are reported, with the per-option drawing code it replaces named as deleted and the existing components named as reused.
- [ ] #6 M6: both seat answers are recorded as finding lines and ruled by the grounder.
- [ ] #7 M7: the page contents is rebuilt with existing components; no mock page file, mock-only text or trial data is in the diff.
- [ ] #8 o4 draws the third tile 'Suite Size (up to) 631 sq ft' with See details to the size sheet; o3 draws 'Av. size per unit (incl. basement) 1,170 sq ft' with no See details; o8 draws every figure 'Not yet evaluated', the badge 'CoA approval only' and 'Size per unit (6 units)'; renovations draw 'Size (up to)' and 'Cost to Build (estimate)' with r2 not yet evaluated (v4data options, M:3156); each is compared with the mock's option at at=<id>.
- [ ] #9 o5 and o6 draw two spec groups (Garden or Laneway Suite, then Detached House with See details counts 7 and 6) and, when switched on, two From above and From the side figures each; o6 draws the note 'Possible where your lot backs onto a public lane. Not checked against the by-law yet'; inert while o5, o6 are hidden.
- [ ] #10 o3 carries the 'Most space' tag on its first picture (key tag.most_space); the caption 'Not from a survey. Illustrative.' sits under every figure.
- [ ] #11 From above and From the side draw the mock's labels in both units, follow the Units setting, show Street, and for renovations carry labels for r1 and r3 to r6 and none for r2 (lotViewsHTML M:6427, RENO_FIG/renoFig27).
- [ ] #12 Variances: o1, o2 and o3 read 'Not yet evaluated'; o4, o5, o6, o8 and every renovation read 'Not yet available'; the neighbours line radius is per option: 400 m o1, o2, o4; 1,000 m o3, o8; 25 m o5, o6 and every renovation, with the mock's counts.
- [ ] #13 The lot size block has the mock's three states (not entered with an Add button; open form with width and depth inputs, a note, Recalculate and Cancel; entered 'X sq ft entered by you. Every option is recalculated'), working through the existing MF-48 route (lotSizeHTML M:6428-6438); today's disabled inputs (RB:923) go.
- [ ] #14 The lot details block shows lot size, frontage by depth and zone for every option at the bottom (lotDetailsHTML M:6419).
- [ ] #15 The size sheet has the row set of its option: o3 Units and Av. size per unit, no Homes; o4 Homes 2; o5 to o8 the three lot rows, Confidence and Max build size 'Not yet evaluated'; the notes counts are o1 5, o2 6, o3 6, o4 4, o8 none (the See details counts 18, 19, 20, 17, 6); 'By-laws that apply' shows 29 (o1 to o4 and o7), 17 (o5, o6), and 'Not yet evaluated' for o8, with the chips All, Size and height, Setbacks, Coverage and density, Units, Overlays and exceptions.
- [ ] #16 The cost sheet carries the settings note, 'Not included: land, permits and design. Building only.' and, for an unevaluated option, 'Not yet calculated for this lot: the cost waits on the engine's size'.
- [ ] #17 Every See details of a renovation opens the one renovation sheet set (#option-7/size, cost, how) titled with that renovation's name (SHEET_OPT, sheetTitle M:7060); How? is the four steps then 'Approval is not guaranteed.' on every option.
- [ ] #18 Sheets open by route, close by Back, X, scrim or Escape, move focus to the heading and return it to the opener (ds module M:10300-10342); Android Back closes the topmost first.
- [ ] #19 The compare map gains sheets (data-route sheets at size, cost, how) and per-option tiles; `long` and the 13 options are paired at lane 0 and 1.
- [ ] #20 M8: the plan lists every behaviour of this card's area that the mock performs (cite the mock function and lines, the mock setting or query key that drives it, and the test that fails if the app does not do it); a behaviour in the mock's area that no row and no test names fails the card (RR-1352, RR-1354).
- [ ] #21 The checklist stages A to F are in the plan (RR-1242).
- [ ] #22 The size, cost and other area tiles, the lot size and entered-size lines follow Units from served twin parts in both units (FE-44; M:7046-7052, 6418-6428), added to the page table with the manifest rows and docs/reference/maxbld-report-v2-schema.md.
- [ ] #23 Owed from task-586 (RR-1392, RR-1393): where the engine's build-size-limit flag is set on an option, the size sheet notes list carries one more note, in the operator's words that this is our maximum build size and a larger building can potentially be built, stated as our own limit and not a by-law limit; the notes count pin is conditional on the flag; lots without the flag are unchanged.
- [ ] #24 Owed from task-578 (Design rulings A1 and G1, RR-1018): the cells RS-13 lists as WARN (12) for o7 and o9 to o13 are filled or ruled; the comparison rows cost.value, nbr.answer and bigger.answer that task-578 rules open read green; once task-575 #29 lands, pressing a roof chip draws the page figures of that option's other roof form (its section's title, size and figures).
- [ ] #25 Owed from the task-586 plan ruling (Plan-Grounder-Q5, J3): the other roof form's section from task-586 omits the concept gallery, side picture, by-law list and values, o3 unit area and the Most space tag; fill them per form only after a per-form record-shape card; until then they read the dash.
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

Dated note 2026-12-23 (Scope-Grounder-S5 on the pre-plan walk of task-565 against the mock, ~/Buildo-scratch/lanes-20261223/card565/SCOPE-GROUNDER-S5-part2.txt; orchestrator decision RR-1363 under RR-1311; undo: remove this line before the card is planned): one acceptance line added.

Dated note 2026-12-23 (Scope-Grounder-S5 on the pre-plan walk of task-565 against the mock, ~/Buildo-scratch/lanes-20261223/card565/SCOPE-GROUNDER-S5-part2.txt; orchestrator decision RR-1363 under RR-1311; undo: remove this line before the card is planned): for acceptance (per Q9 OPTPAGE #11): From above and the side labels follow Units by served twins (unitOnly M:7112).

Dated note 2026-12-23 (orchestrator; station learnings of task-570 and task-574, to be met in this card's plan and by its lane, each with a result line): (S1) before the station, the lane runs the WHOLE property-test folder and every test file that reads a file on the Files line (the plan-readers list), not only the related run of the commit hook: both station failures of task-574 and the one of task-570 were tests ruled not changed at plan time that read a changed list or engine value; (S2) the plan's reader section opens each not-changed test that reads a changed file and names the value it reads; a folder-level reason is accepted only for tests that read no changed value; the integration seat is asked to check exactly this (RR-0570); (S3) nothing is committed or written in the lane worktree while its station run is live (task-574 lost a full passing run to a commit made during it: the station answers that the worktree changed during the run); the comparison and evidence commits come before the station starts; (S4) the lane links mobile/node_modules to the full phone install (~/Buildo-wt-mcadoptgen/mobile/node_modules, which holds the web package the comparison needs) at its first step; (S5) one suite at a time: a lane that finds the suite lock held waits and retries, and the orchestrator starts no long test-stack job while a lane is within two hours of its station run; (S6) a station failure is handled by the lane without the operator: read the fail file under ~/Buildo-scratch/push-station/fail/, send the cause to a grounder, make the one fix the grounder rules (test-only where the code is right), re-run the listed readers, then the station again.

Dated note 2026-12-24 (RR-1379, the task-565 learnings; the plan carries each as a checklist line with its result): L1 the station runs only when the card is finished: every build part committed, every acceptance line shown met with its evidence, the mock comparison run on that code. L2 comparison first, station second. L3 every ruled difference is narrow from its first commit: the exact measures it covers and a bound (the tool's fails list and centreMax); no entry without a key. L4 one fold for all review findings: fix all, the separate fix check reads the fixes and its notes are folded, then ONE station run; the fix check comes before that station, not after. L5 outcome forms: a MED or higher BUG closes only by fixed:<sha> <path> or the operator's own words recorded as a decision; task: is for DEFER lines only; wontfix and pile close only LOW and NIT; an orchestrator decision is never written ruling:. A row left for a later card is closed by an acceptance line added on the board to that card, named in the M2 evidence. L6 target two station runs (one before the review, one after all fixes); a third needs a stated reason to the operator. Size: task-565 was sized 330,000 and built about 557,000 (70 percent over); size this card at registration against that growth and split then, never after the plan (RR-1238). Tool-only changes: RR-1378.
<!-- SECTION:NOTES:END -->
