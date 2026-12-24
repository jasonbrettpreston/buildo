---
id: TASK-544
title: >-
  PICTURES.LOAD The batch import loads the report pictures: test stack first,
  then dev on the operator's typed GO (RR-0477, RR-0709)
status: LATER
assignee: []
created_date: '2026-12-11T16:17:00Z'
updated_date: '2026-12-24T13:36:00Z'
labels:
  - LANE-REPORT
  - McAdopt
  - McAdopt-SwitchOn
milestone: m-3
dependencies:
  - TASK-126
  - TASK-543
priority: high
type: db-go
project: McIncrement
ordinal: 215210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Why:
- task-126 builds scripts/surfaces/media-import.ts with no database.
- Loading media_assets rows and storage objects is a database step and has its own card (RR-0477, operator, verbatim: "Keep anything with a database step or its own operator question on its own card.").
- No picture has been loaded since 7 December (RR-1081 item 3).

What:
- (1) Read-only checks on the test stack:
  - storeys outside 2 to 4;
  - stored main and side rows at the manifest places with their positions;
  - the Storage schema (to_regclass('storage.objects'));
  - the proof lots' corner fact as the stored read serves it, their side.storeys and lot_size_sqm.
- (2) The dry run on the operator's folder and manifests.
- (3) The --write run on the test stack through ~/Buildo-scratch/dbjobs/_common/tsenv.zsh, with the run record kept. If the test stack has no Storage, stop and tell the operator.
- (4) The dev run, only on the operator's typed GO in his terminal, with his admin sign-in in that terminal's environment.
- (5) The operator's phone walk of Options 1 and 2.

Inputs:
- Concepts and blueprints as WebP of about 2000 px, named per task-126.
- The main set manifests from report-pictures.ts --set.
- The side manifest from --side, if built.

Files: none in the repo except the task file and its records (docs/reports/lanes/<date>/<lane>/ run records). No code changes.

Dependency (planner): - task-126 (BUILT and folded). - The settings card, only for files over 2,000,000 bytes. - The operator's exports. - Labels: LANE-REPORT. Priority: high.

Text: planner Opus-Plan-126 (read-only), from its PLAN-126-v3 hand-back (~/Buildo-scratch/lanes-20261211/plan126/PLAN-126-v3-handback.txt); its text, not a ruling. The lane label is the orchestrator's reading. The plan is made and reviewed before any lane.
Standard: docs/specs/02-web-admin/mcadopt-standard.md
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The read-only checks are run on the test stack and their output is recorded with host and current_database().
- [ ] #2 The dry run lists every file with its row and refuses nothing unexpected.
- [ ] #3 The --write run on the test stack completes; its record lists every file written or skipped; a re-run skips all of them.
- [ ] #4 Dev runs only on the operator's typed GO; its record is kept; a re-run on dev skips all.
- [ ] #5 The operator opens Options 1 and 2 on his phone for a lot with a stored report and sees the main picture, the concept carousel with See blueprint and the From the side picture (task-126 AC #18).
- [ ] #6 M1: this card's plan carries a 15: line in its Known traps block and every checklist item A1 to F1 with the section that meets it and its result line.
- [ ] #7 M2: not applicable: a load run with no repo code; the operator's phone walk of Options 1 and 2 (AC #5) is the look.
- [ ] #8 M3: report-schema.mjs --check green at the board head the run is recorded on.
- [ ] #9 M4: not applicable: no binding changes; the loaded rows follow the names task-126 parses.
- [ ] #10 M5: no lines in mobile/src, src/lib or src/components; the run reuses task-126's batch import.
- [ ] #11 M6: the integration seat and the reality-check seat answers for this card are on record as finding lines, each ruled by the grounder.
- [ ] #12 M7: only run records enter the repo; no mock page file, mock-only text or trial data is loaded or committed.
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
Dated note 2026-12-22 (M-246, prior text kept; board record by the orchestrator; RR-1267, operator, verbatim: "4. yes" (the label McAdopt); RR-1265, operator, verbatim: "we need to eliminate all tasks designed to do the same thing"; adoption plan revision 9, Part 2): this card is now a McAdopt card and applies docs/specs/02-web-admin/mcadopt-standard.md whole; it carries the Standard line in its Description and the acceptance lines M1 to M7, each answered for this card. Nothing else changes. It loads the concept pictures that task-567 (ADOPT.CONCEPTS) shows.

Dated note 2026-12-22 (Scope-Grounder-K3 for task-126; RR-1315, RR-1316, RR-1321, RR-1323): replacements: What (5) now reads "The operator's phone walk of Option 1 (main picture, From the side picture, the 3D concepts window) and of Option 2 (main picture and From the side picture only)." The first Inputs bullet now reads "Option 1 concepts as WebP under 2,000,000 bytes, made and renamed by task-126's --export mode from the Drive originals; no blueprints exist yet (RR-1315); a blueprint-only run may follow later (RR-1321)." AC #5 now reads "The operator opens Option 1 on his phone for a lot with a stored report in a loaded cell and sees the main picture, the 3D concepts window and the From the side picture, with no See blueprint, Build chip or Blueprints; he opens Option 2 and sees its main picture and its From the side picture and no concepts window (task-126 AC #18)." The dependency on task-543 is removed: the export keeps files under 2,000,000 bytes, and 543 stays registered for files over that. The dry run prints the empty and short cells of the loaded concept grid. Correction: this card's text "task-126 (BUILT and folded)" is not true at 2026-12-22 (task-126 is LATER, planned as PLAN-126-v3); this card waits for task-126 to fold, expected with status WAITS, open on its AC #17 and #18, which this card's test-stack load, dev load (the operator's typed GO in his terminal, RR-0709) and phone walk close. The "Options 1 and 2 carousel with See blueprint" wording is superseded by What (5) above. The import's --write signs in as an admin (no service key) and takes --skip-taken for a re-run after a stop.

Dated note 2026-12-22 (Plan-Grounder-Q9 for task-126; RR-1315, RR-1316, RR-1321, RR-1323): replacements as in the planner's note (What (5), the first Inputs bullet, AC #5, the task-543 dependency removed). Added: task-126's AC #17 (the test-stack load, then the dev load on the operator's typed GO) is re-pointed here and is closed by this card's AC 3 and AC 4; task-126 folds WAITS, open on its AC #18, which this card's phone walk (AC 5) closes. The walk starts by opening the proof lot once so a stored report exists; the proof lot's corner, lot_size_sqm and side.storeys are read from parcels and the scenario rows (dev on 2026-12-22: 0 stored records; 1,921 lots with scenario rows, 3 with a null corner; Option 1 lots 1,888 at 2 storeys). Before the test-stack load, the orchestrator runs task-126's read-only DB1 test (findStoredConcept's SQL) on the test database. The import's --write signs in as an admin through isProfileAdmin (no service key) and takes --skip-taken for a re-run after a stop. Undo: the operator names another loader.

Dated note 2026-12-23 (M-246, prior text kept; RR-1018, owed rows go on existing cards; RR-1221; from the close of task-126, decision RR-1335): task-126 (MF-158) folded BUILT with acceptance 17, 18 and 20 owed here. 17 and 18: the test-stack load, the operator's typed GO and the operator's phone walk (task-126 plan, the hand-off lines). 20 (M2 of the McAdopt standard, RR-1266): the report-compare run for Option 1 and Option 2 (main picture, From the side) was NOT RUN TO A RESULT at the close of task-126: the phone app on web at port 8099 served the Expo starter page, so report-host never showed; 7 of 12 measures timed out at 120 s and the 15-minute limit stopped the run; log docs/reports/lanes/2026-12-23/mcreport126/compare-run.log. It closes on the run's pairs, each green or ruled, PLUS the walk. Command: node scripts/analysis/report-compare.mjs run --mock ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html --sha 156fcf3517666d6508df220551318c90dbbc7712daa0a19fbe8effa6f875d076 --out <dir> --set subset --options o1,o2 --card task-126, run after the pictures are loaded; first find why the web start served the starter page in a lane worktree. Also owed here: the live-database arm DB1 of src/tests/db/media-assets.db.test.ts (the stored-concept query), first proven by the test-stack load. Undo: remove this note.

Dated note 2026-12-23 (Plan-Grounder-K6 for task-564, RR-1018 and RR-1292, decision RR-1336, reversible): the six renovation From the side picture files (options o7 and o9 to o13; keys in report-images.json, built by task-126 C7) are made and loaded by no open card. task-126 loaded Options 1 and 2 only and task-554 drew the parts. This card's load run also loads these six files once the operator has exported them with the task-126 export pass, and its AC #5 phone walk adds Option 7 and each renovation option's From the side picture, which draws only when the picture is stored (flag side_oN). task-564 C1 deletes the six owed entries that recorded this state. Undo: delete this note.

Dated note 2026-12-23 (orchestrator; station learnings of task-570 and task-574, to be met in this card's plan and by its lane, each with a result line): (S1) before the station, the lane runs the WHOLE property-test folder and every test file that reads a file on the Files line (the plan-readers list), not only the related run of the commit hook: both station failures of task-574 and the one of task-570 were tests ruled not changed at plan time that read a changed list or engine value; (S2) the plan's reader section opens each not-changed test that reads a changed file and names the value it reads; a folder-level reason is accepted only for tests that read no changed value; the integration seat is asked to check exactly this (RR-0570); (S3) nothing is committed or written in the lane worktree while its station run is live (task-574 lost a full passing run to a commit made during it: the station answers that the worktree changed during the run); the comparison and evidence commits come before the station starts; (S4) the lane links mobile/node_modules to the full phone install (~/Buildo-wt-mcadoptgen/mobile/node_modules, which holds the web package the comparison needs) at its first step; (S5) one suite at a time: a lane that finds the suite lock held waits and retries, and the orchestrator starts no long test-stack job while a lane is within two hours of its station run; (S6) a station failure is handled by the lane without the operator: read the fail file under ~/Buildo-scratch/push-station/fail/, send the cause to a grounder, make the one fix the grounder rules (test-only where the code is right), re-run the listed readers, then the station again.

Dated note 2026-12-23 (planner, PLAN-571-v2): barred from the test stack while the task-571 rehearsal holds SUITE.lock under owner-mb123go-teststack (from p0 through the home restore and fingerprint check, about 95 to 105 min).
<!-- SECTION:NOTES:END -->
