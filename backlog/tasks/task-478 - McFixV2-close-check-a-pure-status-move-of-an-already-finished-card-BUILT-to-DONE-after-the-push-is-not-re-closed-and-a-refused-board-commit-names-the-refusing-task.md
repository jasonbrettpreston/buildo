---
id: TASK-478
title: >-
  McFixV2 close check: a pure status move of an already finished card (BUILT to
  DONE after the push) is not re-closed, and a refused board commit names the
  refusing task
status: LATER
assignee: []
created_date: '2026-11-29T15:08:00Z'
updated_date: '2026-11-29T15:08:00Z'
labels:
  - McFixV2
milestone: m-1
dependencies: []
type: fix
ordinal: 172210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Opened by the operator's ruling RR-0565 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md, 2026-11-29, verbatim: 'Recommendation accepted and let's add the done-mark problem. This is the only tooling fix permitted'). Problem, measured 2026-11-29: after cards 3, 7 and 8 (task-269, task-466, task-468) were folded and pushed, 'backlog task edit N -s DONE --append-notes' on the board was refused at the board's auto-commit for about two hours, and silently. scripts/hooks/check-lane-close.mjs re-runs the whole close for any staged task file whose status is finished and differs from HEAD's (the skip at about :812 is for an equal status only); on the board that close cannot pass for a folded card: the diff from the launch commit to the board HEAD is no longer the lane's chunks, the round-1 output binds at the lane commit and later folds touch the covered paths, GROUNDER quotes are read at HEAD where lines moved, and a new 'Review round N' block is demanded. No folded lane-built build or fix card has gone BUILT to DONE through the check since it landed (cb026342c, 2026-11-20). scripts/board/board-commit.zsh keeps only the first three lines of a refused commit's output (hook noise) in .board/board-commit.log and writes no status, so BOARD-STATUS-6421.txt said only 'WARN uncommitted backlog/ changes; merge skipped'. Change, two parts, nothing else: (a) the close check skips a task when HEAD's copy is already in a finished status and the staged copy differs from it only in the status line (to another finished status), updated_date and the Implementation Notes section; any other difference (Final Summary, acceptance criteria, Files line, assignee, type, plan, description, references) keeps the full close, and a move from a status that is not finished keeps the full close; (b) board-commit.zsh logs the check-lane-close lines of a refused commit (not the first three lines of output) so the refusing task and reason are named where the board status is read. Must not weaken: a lane cannot skip its own close by any status trick; a fix after a review still voids the round. Evidence and option table: ~/Buildo-scratch/lanes-20261129/done-mark/INVESTIGATION.md.
Files: scripts/hooks/check-lane-close.mjs, scripts/board/board-commit.zsh, src/tests/backlog/check-lane-close.logic.test.ts, src/tests/backlog/board-jobs.logic.test.ts
<!-- SECTION:DESCRIPTION:END -->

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
