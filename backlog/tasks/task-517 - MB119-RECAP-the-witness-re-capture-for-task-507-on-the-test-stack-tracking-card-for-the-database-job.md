---
id: TASK-517
title: >-
  MB119-RECAP: the witness re-capture for task-507 on the test stack (tracking
  card for the database job)
status: DONE
assignee:
  - '@orchestrator'
created_date: '2026-12-07T02:09:00Z'
updated_date: '2026-12-24T22:38:00Z'
labels:
  - LANE-RECORDS
  - McBylaws
dependencies:
  - TASK-507
priority: high
ordinal: 202210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings: the witness capture task-507's build commit C needs, made once on the test stack, so the engine lane can commit and close. Tracking card for the database job MB119-RECAP (operator, RR-0855: "1. start teh capture"; the task-507 plan section 4 names this card in the task-511 form). No dev write (RR-0709: dev is the operator's own typed GO, later, GO-2).

type: job

Job folder: ~/Buildo-scratch/dbjobs/MB119-RECAP (JOB-PLAN.md is the recipe; the blocks are built there, ported from ~/Buildo-scratch/dbjobs/MB118-RECAP). Target: the test stack only, 127.0.0.1:55322.

Steps, in order; each is ticked in the notes with its evidence path when done:
1. Precondition check (read-only): can the capture run on the test stack as it stands; which of migrations 339 and 340 it needs. Evidence: PRECHECK.md in the job folder.
2. Pin the lane's staged build commit C as a patch (read-only on the lane worktree): its sha256, file list and base a8e422cdb.
3. Build the job folder from the MB118-RECAP blocks: c1 checks, the start-state copy, and the read of 339 and 340, with the expected figures derived from the stored table and written here before c2; c2 applies 339 only if absent, and 340, runs the whole-cohort capture twice, then VACUUM FULL of the scenarios table; c3 verifies (run 1 1921|7684|797215, run 2 1921|0|0, 804,899 rows, the five counters and their identities by SQL, the check row with both truncated flags) and measures storage; c4 releases. On any failed block the job restores the test database to its start state by itself and stops (the RR-0779 item 2 form). Pin BLOCKS.sha256.
4. A separate Claude Sonnet seat reads the pinned blocks for re-run safety: IDEMPOTENCY-LENS.md. CRITICAL or HIGH is fixed and re-pinned before the start.
5. Preflight (read-only): population, row count, lot stamp pair, applied migrations, free disk, the patch applies cleanly. Evidence: PREFLIGHT.out.
6. Start the job detached (not tied to a chat session) once the station is free; lanes hold their station runs and no push is attempted until it ends. Evidence: teststack/job.log.
7. After the run: read job.log; if PASS, write explained-diffs.json and recapture.json, run the hooks-only rehearsal, then undo 340, and 339 only if this job applied it (the RR-0779 item 3 form); send the lane the captures folder path. If FAIL, read the hold file, confirm the restore, report to the operator first.
8. The lane mcengine507 copies the four files, re-stages, writes its loop record, commits C (the witness gate must pass), then station, review, close. The witness catalogue file stays out (RR-0779 item 4).

Storage: about 1,758 MiB projected, over the 1,650 line; reported and the job still passes (RR-0843).

Not in scope: any dev write; GO-2 (task-496: migration 340 then the one recompute, rehearsed together, on the operator's typed GO); a plan review round.

Rulings: RR-0855 (start the capture), RR-0843, RR-0844, RR-0845, RR-0786, RR-0779 items 2 to 4 as forms.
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
2026-12-06: steps 1 to 6 done. Job folder built by lane mcdb517 (REPORT.md STATUS: DONE; blocks pin 8da89c81c6e16aab); patch pin a8f09c151cba on a8e422cdb, 25 files, equal to the lane index at the start; PREFLIGHT.out all wanted values met (797215|1921|415, fingerprint 9ef9b208, 313 migrations, neither 339 nor 340, no sessions, 40 GiB free); the re-run-safety seat read the pinned blocks (IDEMPOTENCY-LENS.md: 0 CRITICAL, 0 HIGH, 1 MED, 2 LOW, 2 NIT; verdict SAFE TO START on this pin; the MED is a wasteful-not-unsafe case the preflight q15 shows does not arise). Started detached by start.zsh (RR-0855, RR-0856), driver pid 32430, log ~/Buildo-scratch/dbjobs/MB119-RECAP/teststack/job.log. Lanes hold station runs; no push until it ends.

2026-12-07 (orchestrator): step 7 done. PASS read (teststack/PASS.txt, 2026-12-06 23:34:56); explained-diffs.json and recapture.json written (capture-extras/); hooks-only rehearsal REHEARSAL.pass; after the lane's build commit b10aeffc1 landed, migrations 340 and 339 undone on the test stack (undo PASS 2026-12-07 00:02:26, teststack/undo.console, UNDO.txt; 804,899 rows and the job's two runs kept). Step 8 in part: lane mcengine507 copied the four files, wrote loop record round-92, committed C as b10aeffc1 (GATE OK) after a second pre-registration 9304f4228; station PASS on 8eb5115bd (push-station/pass/8eb5115bd2d62a6c7664abd2727d282c23d0422a.pass). Still owed on step 8: the lane's output review (waits for the operator's size ruling), close and fold.

Dated note 2026-12-24 (M-246, prior text kept; task-517 · Backlog card · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): status trued up from RUNNING to DONE. Evidence: job MB119-RECAP ended PASS on the test stack (~/Buildo-scratch/dbjobs/MB119-RECAP/teststack/PASS.txt, 2026-12-06 23:34:56) and its undo ended PASS (2026-12-07 00:02:26, teststack/UNDO.txt); the lane build commit b10aeffc1 is on origin (git merge-base --is-ancestor b10aeffc1 origin/wf1/mb-rulings). The step 8 output review, close and fold named in the 2026-12-07 note belong to task-507's lane, whose build commit is on origin. A job card with no lane assignee is exempt from the lane close check (check-lane-close.mjs:805-810).
<!-- SECTION:NOTES:END -->
