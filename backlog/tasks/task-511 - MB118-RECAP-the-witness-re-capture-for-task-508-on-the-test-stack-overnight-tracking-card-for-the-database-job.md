---
id: TASK-511
title: >-
  MB118-RECAP: the witness re-capture for task-508 on the test stack, overnight
  (tracking card for the database job)
status: DONE
assignee:
  - '@orchestrator'
created_date: '2026-12-04T19:33:00Z'
updated_date: '2026-12-06T19:05:00Z'
labels:
  - LANE-RECORDS
  - McBylaws
dependencies:
  - TASK-508
priority: high
ordinal: 198210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings: the witness capture task-508's build commit needs, made once on the test stack overnight, so the engine lane can commit and close. Tracking card for the database job MB118-RECAP (operator, RR-0779: make a card so the job's steps are tracked on the board). No dev write (RR-0775). Starts 18:00 on 2026-12-04 and runs unattended (RR-0778).

type: job

Job folder: ~/Buildo-scratch/dbjobs/MB118-RECAP (JOB-PLAN.md is the recipe; RUN.md and the blocks are built there). Target: the test stack only, 127.0.0.1:55322.

Steps, in order; each is ticked in the notes with its evidence path when done:
1. Precondition check (read-only): can the capture run on the test stack as it stands; which migrations it needs. Evidence: PRECHECK.md in the job folder.
2. Pin the lane's staged build commit as a patch (read-only on the lane worktree): lane-D-staged.patch, its sha256, the 140-file list, base ed18c3ea3.
3. Build the job folder from the increment 6 re-capture blocks and today's migration-job form: c1 checks and copies, c2 applies migration 339 and runs the capture detached, c3 verifies, c4 releases, r-restore. On any failed block the job restores the test database to its start state by itself and stops (RR-0779 item 2). Pin BLOCKS.sha256.
4. A separate Claude Sonnet seat reads the pinned blocks for re-run safety: IDEMPOTENCY-LENS.md. CRITICAL or HIGH is fixed and re-pinned before the start (RR-0779 item 10).
5. 17:00 preflight (read-only): population, row count, lot stamp pair, applied migrations, free disk, the patch applies cleanly. Evidence: PREFLIGHT.out.
6. 17:45: remind the operator to keep the Mac awake and OrbStack running. No push is attempted after the start; lanes hold their station runs (RR-0779 items 7, 8).
7. 18:00: start the job detached (not tied to a chat session). Late start allowed up to 21:00 only if a fix is verified (RR-0779 item 9). Evidence: teststack/job.log.
8. Morning: read job.log; if PASS, write explained-diffs.json and recapture.json, run the hooks-only rehearsal (step-validate --staged, gate --ci), REHEARSAL.pass; undo migration 339 on the test stack (RR-0779 item 3); send the lane the captures folder path. If FAIL, read the hold file, confirm the restore, report to the operator first.
9. The lane mcengine508 copies the four files, re-stages, rewrites its loop record, commits its build commit (the witness gate must pass), then station, review, close. The commit states the test-stack target and that rows carry the test stack's table stamp (RR-0779 item 6); the witness catalogue file stays out (item 4).

Not in scope: any dev write; the dev migrations 338 and 339 and the dev re-capture (one typed GO later, task-143); a second plan review round (RR-0779 item 10).

Rulings: RR-0775, RR-0776 (A confirmed), RR-0778 (18:00 start, overnight), RR-0779 (ten items approved).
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

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-04 (M-246, prior text kept; RR-0779 · task-511 · Backlog; operator, verbatim: "all approved")

2026-12-04 RR-0780 (operator: approved): storage over 1,650 MiB is reported and the job still passes (STORAGE_OVER=report); the 18:00 start stands with an end about 09:00 to 10:00. Step 1 done: PRECHECK.md and PREFLIGHT-1500.out in the job folder (all wanted values met; no earlier job needed).

2026-12-04 15:30: job blocks built and pinned (BLOCKS.sha256 d9ce3dc80bd829a9, 20 files); the independent re-run-safety seat read them four times (IDEMPOTENCY-LENS.md, -2, -3, -4 in the job folder; 13 + 8 + 5 + 1 findings, all but two LOW notes fixed); final verdict SAFE TO START AT 18:00 on this pin. Lane patch pin unchanged (f978e009099d). Still owed before start: 17:00 preflight with the migration dry run; walk servers stopped at 17:45; operator reminder.

2026-12-05 10:05: steps 7 and 8 done. The job PASSED at 2026-12-04 20:04 (2 h 04 min, not the 15 to 16 h estimated: run 1 took 70 min and the rerun 53 min): 797,215 rows on 1,921 lots, 415 a lot, 172,890 new rows (the 90 new keys exact), every old key kept, golden 25 = key (150 of 150 cells), rerun zero, storage 1,747.70 MiB (over the 1,650 line, reported per RR-0780). Evidence: ~/Buildo-scratch/dbjobs/MB118-RECAP/teststack/PASS.txt and job.log. Morning: explained-diffs.json (13 keys, all covered) and recapture.json written and ruled by a separate grounder (FAIL on four wordings, corrected, then PASS); the staged checks on the lane's pinned commit plus patch plus the four files both rc 0 (teststack/hooks-check.out; a private index, the lane's index untouched); migration 339 undone on the test stack by a pinned block read by a separate re-run-safety seat (SAFE TO RUN; teststack/UNDO339.txt: key and 339 row absent, 313 migrations, 797,215 rows and the job's 2 runs kept). The four files and their hashes: ~/Buildo-scratch/dbjobs/MB118-RECAP/REHEARSAL.pass (captures folder teststack/captures-20261205). Step 9 is with lane mcengine508 (session 2 launched 10:02 with a generated brief): the RR-0791 capture row commit, then the build commit.

2026-12-06 TKT-1 audit: MB118-RECAP passed 2026-12-04 20:04 (note 2026-12-05 10:05; 260b5029c pushed); no lane holds it (137_mcqueue.md:79).
<!-- SECTION:NOTES:END -->
