---
id: TASK-588
title: >-
  OLDCARDS.RECORD: the separate checker's verdicts on the 15 old cards put on
  record, task-377 and task-496 trued up, and the 29 safe dead cards archived
  (records only; RR-1403, RR-1405, RR-1404)
status: LATER
assignee: []
created_date: '2026-12-25T02:36:00Z'
labels:
  - McQueue
  - records
milestone: m-3
dependencies: []
priority: medium
type: build
ordinal: 254220
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Records only: no code, test or spec rule changes. Two operator rulings of 2026-12-24 in one card (RR-1405: the archive is added to the old-cards records card).

Part 1, the old cards (RR-1403, operator: the 15 old cards with no separate checker's ruling are reviewed by a separate checker). Three separate read-only checkers ruled the 15 cards against today's code on 2026-12-24 (task-354, 366, 372, 373, 374, 376, 377, 378, 381, 383, 384, 389, 395, 411, 90): no HIGH defect live; four medium items open (a page setting may hold the placeholder word UNRESEARCHED and the phone then throws at load, task-378 and task-395, latent, no page carries it today; the report renderer pin counts only, task-384, owed on task-285; two storage policy points never ruled, task-90); task-377 is superseded and the operator approved on 2026-11-20 recording it closed superseded. Their texts, saved unchanged, are the source: ~/Buildo-scratch/mcfrontend/oldcards/CHECKER-A.txt, CHECKER-B.txt, CHECKER-C.txt. This card puts the three texts on record in the repo, writes each card's verdict and open items as a dated note, gives every medium open item an owner on an existing card (RR-1018), records task-377 as closed superseded by the route the plan's grounder rules, and trues up task-496 (its lane mcdb496 was retired by the operator on 2026-12-24, RR-1404; its rows are already trued up). No card is marked BUILT or DONE against the close check; no close code changes (RR-0672).

Part 2, the archive (RR-1405, operator: yes to archiving the safe dead cards after a reader check; nothing deleted). The reader check (~/Buildo-scratch/mcfrontend/oldcards/SEAT-ARCHIVE.txt, with dead-225-table.tsv and dead-scan2.mjs) found 29 cards labelled dead that are MERGED, DROPPED or never built, that no live card or draft depends on, and that no test, tool, hook, spec, queue row, decision or live card names: task-10, 13, 103, 106, 107, 108, 109, 145, 158, 159, 166, 169, 171, 206, 261, 379, 385, 398, 400, 403, 405, 408, 409, 413, 415, 416, 417, 426, 428. This card archives those with the card tool (backlog task archive, reversible by restore; never delete), in the lane worktree, after the list is recomputed at the lane's head. The other 196 dead cards stay; the 49 that pass the first two conditions but are named somewhere, and the 5 with dependents, are listed for the operator, not archived.

Size at registration (RR-1238): part 1 about 45,000 bytes (16 card notes); part 2 about 240,000 (29 card files of 119,465 bytes, counted as removed and added because the measure does not follow moves); total about 285,000, stop 350,000 (the ceiling of RR-1270 item 1), two review parts. One card by the operator's word (RR-1405, RR-0544), so it is not split.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The three checker texts and the reader check text are in the repo unchanged under docs/reports/reviews/ for this card, each with its sha256 in the card's final summary.
- [ ] #2 Each of the 15 cards carries one dated note with its checker's verdict, every open item with its severity and where it is in today's code, and what the checker could not settle; the status of none is moved to BUILT or DONE; the earlier reviews found outside the repo are named in the note where they exist.
- [ ] #3 Every medium open item has an owner: an acceptance line on an existing card named by the plan's grounder (the UNRESEARCHED load crash of task-378 and task-395; the renderer pin holes already on task-285 are confirmed there; the two storage policy points of task-90 are listed for the operator).
- [ ] #4 task-377 is recorded closed superseded with the operator's word of 2026-11-20 quoted, by the status word and route the plan's grounder rules; task-496 is trued up with the retirement of lane mcdb496 (RR-1404) and job MB119-GO2 named, by the same kind of ruling.
- [ ] #5 The ruling RR-1405 is entered as a decision record before any card moves; the safe list is recomputed at the lane's head with the saved script and any card that no longer passes all three conditions is left and named.
- [ ] #6 The safe dead cards are archived with the card tool in the lane worktree in one commit: only moves from backlog/tasks to backlog/archive/tasks, each file's text unchanged; nothing is deleted; the undo (restore) is written in the final summary.
- [ ] #7 Before and after figures are recorded: the card count, the ready, overdue, due and operator counts of the next-card tool, the status check and the task check; the tests that read live cards (proof-slice, report-page TG2 and TG3, mcadopt-cards, the backlog tests) pass in the station run.
- [ ] #8 The cards not archived are listed once for the operator: the 49 named somewhere, with where; the 5 with dependents; and the 12 records-only cards the reader check set apart.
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
