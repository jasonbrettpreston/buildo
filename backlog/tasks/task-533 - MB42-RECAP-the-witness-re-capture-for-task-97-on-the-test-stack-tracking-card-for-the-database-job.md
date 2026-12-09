---
id: TASK-533
title: >-
  MB42-RECAP: the witness re-capture for task-97 on the test stack (tracking
  card for the database job)
status: RUNNING
assignee:
  - '@orchestrator'
created_date: '2026-12-09T02:30:00Z'
labels:
  - LANE-RECORDS
  - McBylaws
dependencies:
  - TASK-97
priority: high
ordinal: 207210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings: the witness capture task-97's build commit needs, made once on the test stack, so the engine lane can commit and close. Tracking card for the database job MB42-RECAP. Why: the lane's build commit was refused by the step check, verbatim: "[step-validate] #44 WITNESS compute_maxbld_scenarios (pending): FAIL:STALE:compute_maxbld_scenarios:standalone" (~/Buildo-scratch/lanes-20261209/mcengine97/refused-C-step-validate.out); the route is ruled by grounder Sonnet-Rule-R97F (~/Buildo-scratch/lanes-20261209/mcengine97/route-r97f.txt.last): a separate job card in the form of task-517 (MB119-RECAP) and task-511 (MB118-RECAP). PLAN-97-v4 named no capture; that plan gap is logged.

type: job

Job folder: ~/Buildo-scratch/dbjobs/MB42-RECAP (ported from ~/Buildo-scratch/dbjobs/MB119-RECAP). Target: the test stack only, 127.0.0.1:55322. No dev write (RR-0709). Migration 342 is not applied by this job: the batch step reads no owner entry (route-r97f section 4).

Steps, in order; each is ticked in the notes with its evidence path when done:
1. The lane's staged build commit pinned as a patch (read-only git; sha256, numstat, file list).
2. The job folder built by a files-only builder lane (mcdb533): blocks ported from MB119-RECAP, the c1 and c3 figures derived, never copied; REPORT.md STATUS: DONE.
3. A separate seat reads the pinned blocks for re-run safety (IDEMPOTENCY-LENS.md); CRITICAL and HIGH fixed and re-pinned.
4. Preflight on the test stack, read-only (preflight.sql), by the orchestrator.
5. START: the job runs detached on the test stack (about 2.5 hours on the MB119 basis; it holds the suite lock for its life, so lanes hold their station runs). The start waits for the operator's start-time word, as RR-0855 gave it for MB119-RECAP and RR-0778 for MB118-RECAP; he is away tonight (RR-0987).
6. After PASS: the orchestrator reads job.log and PASS.txt, writes explained-diffs.json and recapture.json into capture-extras/ from the measured compare, runs the hooks-only rehearsal, and sends lane mcengine97 the captures folder path.
7. The lane copies the four files byte for byte, declares them on its Files line through the card tool in its own worktree, re-stages, re-runs the step check and the loop dry run, and commits. The witness catalogue file stays out (RR-0779 item 4).
8. After the lane's commit lands: the migrations this job applied (339, 340) are undone on the test stack by the job's undo block.

Rulings: RR-0709 (no dev write), RR-0779 items 2 to 4 as forms (self-restore on any failed block; the undo is a separate block; the catalogue stays out), RR-0843 (storage over the line is reported and the job still passes), RR-0987 (the operator is away; the work does not stop). The start-time word for step 5 is owed.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The job ends PASS on the test stack and the lane's build commit passes the step check with the copied captures
- [ ] #2 No dev write; the test stack is restored by the job itself on any failed block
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
