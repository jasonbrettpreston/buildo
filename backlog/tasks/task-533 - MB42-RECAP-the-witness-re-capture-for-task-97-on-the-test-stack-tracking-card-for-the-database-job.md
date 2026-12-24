---
id: TASK-533
title: >-
  MB42-RECAP: the witness re-capture for task-97 on the test stack (tracking
  card for the database job)
status: DONE
assignee:
  - '@orchestrator'
created_date: '2026-12-09T02:30:00Z'
updated_date: '2026-12-24T22:38:00Z'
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

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-08 (orchestrator). Step 1 done: the lane's staged build commit is pinned, ~/Buildo-scratch/lanes-20261209/mcengine97/C-staged.patch, sha256 930286cfc97aa36acf244d69524ba16954fa26a70d181578b98d09fe266f86c4, 144 files, base 6dd806cd0. Step 2 done: builder lane mcdb533 built the job folder, ~/Buildo-scratch/dbjobs/MB42-RECAP/REPORT.md STATUS: DONE (sha256 94432d81b05b1b93817149b4afb0f58a1e32def145178549842196d608b501d2), dry checks only, no database.

Dated note 2026-12-08 (orchestrator; route ruling by grounder Sonnet-Rule-R533A, ~/Buildo-scratch/dbjobs/MB42-RECAP/route-r533a.txt.last, sha256 39c8ad0dec7514b8be04ea662ca798a28c5efce541a4f9041d2cc7063919511d, saved from its hand-back, not edited). Second plan gap found by the builder: task-188 (da969d998, MB-120) added eight CoA catalogue rows, 24 stored keys a lot, and was never captured (its card said no witness recapture was owed, which was right for the witness; no gate reads the stored rows), so the committed golden still describes the MB119 post state (804,899 rows, 419 keys a lot); task-97's own patch adds no key (443 before and after). Ruled: the capture starts from MB119-RECAP's post rows with KEYS_FROM=mb119 and records both changes in one capture (task-97's compute and seed patch; task-188's 46,104 rows), both task ids named in explained-diffs.json, recapture.json and the lane's commit message; precedents RR-0779 item 1 (MB118 folded four earlier cards) and MB119 (task-130's rows). The default KEYS_FROM=pin is not used: its start state was never written by any job. The test stack's last recorded state is neither (624,325 rows, MB119-GO2's rehearsal), so the MB119 post rows are put back first by MB119-GO2's p0 with SRC=post, test stack only, as a separate recorded step right before the start, after a clean read-only preflight; p0 with SRC=post has never run live. Both p0 and the start wait for the operator's start-time word; the ask names both and the task-188 fold-in. A later MB119-GO2 rehearsal that runs p0 keeps its old saved copy, not the 851,003-row state: note for task-530's rehearsal.

Dated note 2026-12-08 (orchestrator). Step 3: the re-run-safety seat Sonnet-Seat-IDEM533 read the pinned blocks, ~/Buildo-scratch/dbjobs/MB42-RECAP/IDEMPOTENCY-LENS.md (sha256 4b3284d5a6ed67ccca828266e976938b927874f9b579585c432a97e85912529c, saved from its hand-back, not edited): no CRITICAL, no HIGH, five MED, nine LOW; "SAFE TO START as built"; every MB119 fix carried. The builder is sent back for the MED items that would need a person after a failed run (idem533#1 to #4, #7), then a re-pin and a second seat read of the fix diff. Orchestrator decision under the pre-approved-decisions criteria (the operator is away, RR-0987; the fixes are files only and remove a wait for a person).

Dated note 2026-12-08 (orchestrator). Step 3 done. Fix round 1 by the builder (~/Buildo-scratch/dbjobs/MB42-RECAP/REPORT.md section FIX ROUND 1, sha256 c2ea25fc6fc04e131bddae4c0957a9a8006d747617e51a62dc41e73a16727b24; blocks/BLOCKS.sha256 1459c80cb3f23a279ed8f4c140fae127b91ea81703d542419a5604c62f71208a): idem533#1 to #5, #7 and #10 fixed, the other LOWs left with reasons. Second seat Sonnet-Seat-IDEM533B read the fix diff, ~/Buildo-scratch/dbjobs/MB42-RECAP/IDEMPOTENCY-LENS-2.md (sha256 fe0fe2d3f5b3681354200483d50e8eed3a65d212eb8d983754a879eb8e33c136, saved from its hand-back, not edited): pins verify, every fix in the seat's direction, lock behaviour unchanged on every touched path, no CRITICAL, HIGH or MED, four new LOW (b1 to b4, none needing a change), "SAFE TO START as fixed". Open for the rehearsal: the capture's disk growth is unmeasured (b3).

Dated note 2026-12-08 (orchestrator). Step 4 done: read-only preflight on the test stack at 22:0x EST, ~/Buildo-scratch/dbjobs/MB42-RECAP/PREFLIGHT.out (the file sets default_transaction_read_only; nothing written). It shows the LAST state the builder and the route ruling expected: q2 624325|1921|325, q5 dc2e0e0dc1a3|624325, q5b 419a9d75f0092b84fcd453f59487d516, q6 314|339, q8 1|0, q3c 0, q4 07bc0ba7b615|1c29ca3f|440093, q1b 1921, q9 2|4471, q14 no other session; 17 GiB free on the host. So p0 (SRC=post) is needed before the start, as ruled. Three label points in preflight.sql, none read by a block: q1 returns 1897|1897 where the label wants 1897|1921 (the query counts the one table twice; c1 reads POP from q1b, which is 1921); psql reports "preflight.sql:49: error: unterminated quoted string" on the q15 check-it echo line while q15 itself prints its JSON line; q12 lists resolve_bylaws|running|2 and link_parcel_abutments|failed|1 (the label wants at least one row; c1's own run-gate check decides). Step 5 (p0, then the start with KEYS_FROM=mb119) waits for the operator's start-time word.

Dated note 2026-12-10 (orchestrator; task-538, PLAN-538-v2 section 1.5, step L3; RR-1059, RR-1060; RR-1080 item 2; the lock-form note: station.sh precommit writes the suite-form lock, so a precommit run on a lane worktree refuses saves for that worktree only): the push station now has the precommit mode (installed 2026-12-10, validated by a separate grounder, Sonnet-Local-G538). The next database job's c1 step requires its pass file, in the form below, delivered here as the plan says. The text that follows is the lane's file job-form-c1-538.txt, whole.

# task-538 T1 job form (PLAN-538-v2 section 1.5; LOCAL; delivered by the orchestrator as a dated note on task-533, step L3; not installed by the lane)
# Basis: the tooling grounder's section 12 item 1 ("the refusal at job start or c1, before any DB write") and RR-1059; a Reading of "the grounder agreed", not RR-1060.

## 1. c1.zsh: right after the dblock line (MB121 port: c1.zsh:14), before the capture tree, the lock and any database read or write
PCF=$HOME/Buildo-scratch/push-station/pass/$PATCH_SHA.precommit
PFF=$HOME/Buildo-scratch/push-station/fail/$PATCH_SHA.precommit
if [[ -e $PFF ]] || [[ ! -f $PCF ]] || ! grep -qx 'RESULT: PASS' $PCF || ! grep -qx "patch_sha256: $PATCH_SHA" $PCF || ! grep -qx "head: $PIN" $PCF; then
  refuse "no station precommit PASS for the pinned staged build (patch ${PATCH_SHA[1,12]}, head ${PIN[1,9]}): run bash ~/Buildo-scratch/push-station/station.sh precommit <lane worktree> (if its lock is held, wait and run station.sh precommit again), fix what it reports, re-pin the patch if the index changed, then start again (nothing was written)"
fi
# (PIN is the job's pinned full HEAD sha; refuse is the job's own refusal function, as in the MB121 port.)

## 2. The pin command of the job form (PATCH_SHA): the same bytes the station hashes
git -C <lane worktree> diff --cached --binary --no-color --no-ext-diff | shasum -a 256 | cut -d' ' -f1

## 3. The orchestrator's preflight list gains one line
- the station precommit pass for PATCH_SHA exists: ~/Buildo-scratch/push-station/pass/$PATCH_SHA.precommit holds RESULT: PASS, patch_sha256: $PATCH_SHA and head: $PIN, and fail/$PATCH_SHA.precommit does not exist

## 4. Not here (plan 1.5): captureGuardDecision is pure (capture-guard.js:24-25) and a refusal inside c2 would trigger the restore; ~/Buildo-scratch/dbjobs/_common is not edited.

## 5. Dry test the next job's builder lane runs (L3): no pass -> refused; a fail file -> refused; a wrong head -> refused; the right PASS -> passes.

Dated note 2026-12-24 (M-246, prior text kept; task-533 · Backlog card · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): status trued up from RUNNING to DONE. Evidence: job MB42-RECAP ended PASS on the test stack (~/Buildo-scratch/dbjobs/MB42-RECAP/teststack/PASS.txt, 'PASS MB42-RECAP 2026-12-09 09:57:34', rerun 1921|0|0) and its undo ended PASS (undo.out, 2026-12-09 11:16:43, the job's migrations undone, rows kept); the lane build commit c1a279537 (task-97) is on origin. The notes after 2026-12-09 hold no owed step of this job: the 2026-12-10 note delivers the c1 job form for the next database job (task-538), not a step of this one; there is no 2026-12-11 note.
<!-- SECTION:NOTES:END -->
