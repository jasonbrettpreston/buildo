---
id: TASK-571
title: >-
  McAdopt data card: the one recompute of the 1,921 stored lots at the board
  head, rehearsed on the test stack then run on dev on the operator's typed GO,
  with a saved data check of every report field (MB-123; RR-1324, RR-1325)
status: LATER
assignee: []
created_date: '2026-12-23T01:43:00Z'
updated_date: '2026-12-23T23:47:00Z'
labels:
  - LANE-RECORDS
  - McBylaws
  - McAdopt
milestone: m-3
dependencies:
  - TASK-570
type: build
ordinal: 242210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Standard: docs/specs/02-web-admin/mcadopt-standard.md

Why: every stored option figure on dev (804,899 rows for 1,921 lots) was written by one pass on 2026-12-07 (job MB119-GO2, task-496) and carries the catalogue and switchboard fingerprints of that day. Catalogue and compute changes folded since (commits 0397d6e7b and ae587ec1e) and the by-law card this one depends on change the answers, and 38 catalogue fields have no stored rows. No live card owned the next recompute.

What: ONE recompute of the option figures (the compute_maxbld_scenarios step) on the 1,921 stored lots at the board head, after the by-law card has folded and been pushed. In the form of job MB119-GO2: a job folder with pinned blocks, rehearsed on the test stack with the real hooks, then run on dev only on the operator's typed GO. After the run, a saved data check proves the store against the report's fields.

Ruling: RR-1324, operator, verbatim: "Also I don't want to lost the real databse gaps - can we add a card for this as part of the adoption process - this would also use another lane.  We need a better understanding of this - ie renovations - did all teh cards from this increment run.  etc. Mcincrement,McBylaws and McProof - completely different process. These have to be fixed - how- when etc." RR-1325, operator, verbatim: "That's good news! Accepted" and "ensure they are listed as Mcadoption cards so they dont get lost with a different lane name" RR-1325 accepted this card in these words: "2. Recompute card, new: one rehearsed recompute of the 1,921 lots on dev, after card 1. About 65 to 75 minutes, on your typed GO." RR-0861 ruled the storage line for task-496's job only; this job needs its own ruling.

Not in scope: cost keys (cost is priced when the report opens and is not stored, RR-0934, RR-0943); renovation rows (made per lot from the house details, never in a batch); any change to the compute code; lots outside the 1,921; the sixplex and semi-detached part of task-205, which stays on that card.

Size at registration (RR-1238): a job folder and its records outside the repo, and the queue row; no code diff expected. Rehearsal about 80 to 100 minutes; the dev run about 65 to 75 minutes from GO to pass; building the folder about 1.5 to 2 hours (figures carried from task-496).

Operator-only: the typed GO; the storage-line ruling for this job (default: as RR-0861, reported as over the line and passed); whether any Layer 2 by-law work is wanted first, since that would mean a second recompute later (default: this run does not wait); whether this card replaces task-205 for these 1,921 lots (default: yes for these lots only, task-205 keeps the rest).

Ids: MB-123 (claimed). Queue: the McBylaws queue; the row is written at launch. Job folder: ~/Buildo-scratch/dbjobs/MB123-GO.

Source: the field check and the trace of 2026-12-22 (~/Buildo-scratch/lanes-20261222/field-db-check/FIELD-DB-CHECK.txt, GAP-TRACE.txt) and the ruling of Gap-Grounder-R7 (~/Buildo-scratch/lanes-20261222/gapcards/GAP-GROUNDER-RULING.txt). Database counts below are the trace's and were not re-run by the grounder.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The job folder is built in the form of MB119-GO2, hash-pinned, with new pins and a rehearsal pass record.
- [ ] #2 The rehearsal on the test stack passes with the real hooks; no stored value moves except the moves the by-law card names.
- [ ] #3 On dev, the checks show one run of 1,921 lots, one catalogue fingerprint and one switchboard fingerprint equal to the tree's, and the by-law card's lots changed as predicted.
- [ ] #4 Storage is reported against the 1,650 MiB line and passes only under the operator's ruling for this job.
- [ ] #5 A saved data check (in the job folder, with its query text) is run read-only on dev after the checks: for every field the report page binds, per option and building type, the count of lots carrying a value out of the lots in scope; the stored catalogue and switchboard fingerprints against the tree's; and the fields the signed field table hides behind its plus-N counts. The job FAILS if any stored row's fingerprint differs from the tree's, if any bound field holds a value on 0 lots, or if any bound field not on the by-design list (renovation figures made at the pick, cost priced at open, Options 5 and 6 while hidden) has no stored rows; a field whose share of filled lots falls more than 5 points below the previous pass is listed and ruled.
- [ ] #6 The GO is typed by the operator while present; no station run and no seat save in that window.
- [ ] #7 M1: this card's plan carries a 15: line in its Known traps block and every checklist item A1 to F1 with the section that meets it and its result line.
- [ ] #8 M2: met, carried from task-570 (MB-122): the drawn change lands here. After the dev recompute, the switch subset's evidence of ADOPT.COMPARE is generated, current to the page-table sha and green for the pitched peak and wall on the 1,368 lots (peak is the by-law overall height limit less any dropped storey; wall is the built storeys stacked); each failed pair is fixed or ruled; if ADOPT.COMPARE is not current, the card says so and names the card that owns it.
- [ ] #9 M3: report-schema.mjs --check stays green; strict (RS-13) not applicable, the card accepts no option.
- [ ] #10 M4: not applicable, no report binding is added or changed by this card.
- [ ] #11 M5: the card reports lines added and removed in mobile/src, src/lib and src/components (none expected).
- [ ] #12 M6: the integration seat and the reality-check seat answers for this card are on record as finding lines, each ruled by the grounder.
- [ ] #13 M7: no mock page file, mock-only text or trial data is in the diff.
- [ ] #14 The saved data check also reports, read-only, the count of RM houseplex lots by stored height_m and by label (12.0 m on an unlabelled lot by M-201, 10.0 m or the mapped value otherwise), so a lot that still stores 10 m is shown as a stale row or a Layer 2 gap.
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
Dated note 2026-12-22 (orchestrator; RR-1327, operator, verbatim: "1 yes 2 yes 3 yes", item 3 asked as: for the recompute, your typed GO, and whether storage may go over the line as it did last time): the storage-line item of this card is ruled yes for this job; it is reported as over the line and passes. The dev run still starts only on the typed GO at the time.

Dated note 2026-12-23 (Choice-Grounder-R3 under RR-1292 and RR-1311, reversible; RR-1340): acceptance 8 (M2) now carries the mock comparison for the pitched peak and wall, because the drawn change lands with this recompute and not with task-570; one line added for the count of RM houseplex lots by stored height limit (M-201). Undo: restore the old line 8 and remove line 14.

Dated note 2026-12-23 (Plan-Grounder-H4, from task-570's plan): task-570 re-binds table_version and catalogue_sha. A lot opened before task-571 runs therefore stores the new pitched peak and wall through the first-open policy (report-record.ts P4). task-571's data check counts the records already carrying them.

Dated note 2026-12-23 (Plan-Grounder-H4, from task-570's plan): before its dev write, the job re-runs q2, q3 and q4 of docs/reports/red-evidence/MB-122/affected-lots.sql on dev, read-only. On any count above 0 it stops with one item to the operator.

Dated note 2026-12-23 (orchestrator; station learnings of task-570 and task-574, to be met in this card's plan and by its lane, each with a result line): (S1) before the station, the lane runs the WHOLE property-test folder and every test file that reads a file on the Files line (the plan-readers list), not only the related run of the commit hook: both station failures of task-574 and the one of task-570 were tests ruled not changed at plan time that read a changed list or engine value; (S2) the plan's reader section opens each not-changed test that reads a changed file and names the value it reads; a folder-level reason is accepted only for tests that read no changed value; the integration seat is asked to check exactly this (RR-0570); (S3) nothing is committed or written in the lane worktree while its station run is live (task-574 lost a full passing run to a commit made during it: the station answers that the worktree changed during the run); the comparison and evidence commits come before the station starts; (S4) the lane links mobile/node_modules to the full phone install (~/Buildo-wt-mcadoptgen/mobile/node_modules, which holds the web package the comparison needs) at its first step; (S5) one suite at a time: a lane that finds the suite lock held waits and retries, and the orchestrator starts no long test-stack job while a lane is within two hours of its station run; (S6) a station failure is handled by the lane without the operator: read the fail file under ~/Buildo-scratch/push-station/fail/, send the cause to a grounder, make the one fix the grounder rules (test-only where the code is right), re-run the listed readers, then the station again.

Dated note 2026-12-23 (orchestrator; RR-1367, operator, verbatim, the part on this card: "Side lane TASK 571 has my GO"): the operator's typed GO for this card's dev run is on record; the run still waits for the card's own conditions (the by-law card folded, done at cbc2d4c83, and pushed; the rehearsal passed on the test stack) and acceptance #6. Two lane habits from the task-570 fold (Fold-Grounder-K3): no decision file in the first pre-registration commit, and no pre-registration committed after other work, else the fold tool cannot fold the lane in steps. Test-stack facts from job MB122-RECAP (PASS 2026-12-23 15:00, start state restored): 4,116 rows changed = 1,372 lots by three pitched fields; other values moved 0; a rerun wrote zero; the run took 2 h 20 min and held the station lock throughout, so the rehearsal starts only while no lane is within two hours of its station run (S5).
<!-- SECTION:NOTES:END -->
