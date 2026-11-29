---
id: TASK-472
title: >-
  McApp card 3 DB job MF51-335: build and rehearse migration 335 (saved lots
  table) on the test stack; dev run waits for the operator's typed GO
status: DONE
assignee:
  - '@lane-BL-DBJ335'
created_date: '2026-11-28T14:16:00Z'
updated_date: '2026-11-29T13:49:00Z'
labels:
  - McApp
milestone: m-2
dependencies:
  - TASK-269
references:
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - >-
    compliance:inc-1-2 backlog/docs/increments/doc-3 -
    Increment-1-2-requirements.md
  - >-
    compliance:ms-1-2 backlog/milestones/m-2 -
    increment-1·c-launch-shared-parts-[1-2].md
  - docs/reports/lanes/2026-11-28/BL-DBJ335/GROUNDER.md
  - docs/reports/lanes/2026-11-28/BL-DBJ335/TRIAGE.md
type: record
ordinal: 166210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
DB job for task-269 (McApp card 3, saved lots; queue row MF-51): build job folder ~/Buildo-scratch/dbjobs/MF51-335 in the existing job form (model MF19-324; shared parts ~/Buildo-scratch/dbjobs/_common and _gen) for migration 335 (table user_tracked_lots), pinned on the lane's server commit 4b1482035 (branch wf2/mcapp269), and rehearse it end to end on the local test stack with the real hooks, including the card's database test T1 (src/tests/db/user-tracked-lots.db.test.ts) and db:generate, then r-restore and REHEARSAL.pass. Rule: Spec 08 section 11.8 step 7 (docs/specs/00-architecture/08_agents.md:533, MCINC-7): every DB job is rehearsed on the test stack before the go; the dev run is the operator's own typed GO and is never run by a lane. Source of the need: task-269's plan (PLAN-269-v6, DB section) and the lane's stop report ~/Buildo-scratch/lanes-20261128/BL-MCAPP269/REPORT.md. Record-only card: no repo file changes; outputs are the job folder, REHEARSAL.pass, the rehearsal logs and the generated-schema diff handed to lane BL-MCAPP269. No new tool: the existing job blocks are used unchanged.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Job folder MF51-335 built from the shared parts, blocks hash-pinned, pin commit f68480cde (first pinned on 4b1482035, re-pinned 2026-11-28 under D-86; blocks digest dfc7960bba92)
- [x] #2 Rehearsal on the test stack passes end to end with hooks rc 0 and T1 green; REHEARSAL.pass written; test stack restored (r-restore)
- [x] #3 RUN.md gives the operator's dev commands; nothing is run on dev by a lane
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [ ] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [x] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [x] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [x] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [ ] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [ ] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [x] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [x] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [ ] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-11-28 taken on the board at lane launch (lane BL-DBJ335, worktree /Users/brettpreston_macmini/Buildo-wt-dbj335, branch wf2/dbj335), RR-0240

2026-11-28 BL-DBJ335: job folder ~/Buildo-scratch/dbjobs/MF51-335 built in the MF19-324 form (new _gen/j335.zsh, snap335.sql, restore335.sql; build335.zsh = build.zsh build() body for 335 only), pinned on 4b148203599ec0889520b427cc2b76d3ac916fcc, migration blob e07fd3ff3294, BLOCKS.sha256 digest 627da509d320 (13 files verify). Job tree ~/Buildo-wt-dbj-335 detached at the pin, both node_modules linked. Test-stack rehearsal (JOB_TARGET=teststack) running.

2026-11-28 BL-DBJ335: test-stack rehearsal FAILED at the hooks; c1-c3 rc 0, db:generate rc 0, step-validate rc 0, gate --ci rc 1 (FAIL:Q:id-no-row:mig-335, no queue line names migration 335), T1 rc 1 (4/5; case (d): the image's default privileges grant anon/authenticated on the new table), r-restore rc 0 fingerprint equal to c1. No REHEARSAL.pass. Fixes owed to BL-MCAPP269 (queue note naming migration 335; a ruling on REVOKE in 335 vs the T1 check), then re-pin and re-rehearse. Report ~/Buildo-scratch/lanes-20261128/BL-DBJ335/REPORT.md.

2026-11-28 BL-DBJ335: re-pinned on f68480cde (D-86 REVOKE; MF-51 row names migration 335); blocks digest dfc7960bba92; POST adds client_grants 0 and client_privs f,f. Test-stack rehearsal PASSED 14:51 UTC: c1-c3 rc 0, db:generate rc 0, step-validate rc 0, gate --ci rc 0, T1 5/5, r-restore rc 0 fingerprint equal to c1; REHEARSAL.pass and RUN.md written in ~/Buildo-scratch/dbjobs/MF51-335. Dev run waits for the operator's typed GO.

2026-11-28 BL-DBJ335: dev run of job MF51-335 done by the operator (his typed GO: OPERATOR-GO MF51-335; RR-0547, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2829-2832, verbatim "3. done."). Log ~/Buildo-scratch/dbjobs/MF51-335/dev/job.log: a first c1 at 10:05:59 local was REFUSED (SUITE.lock held; nothing written); the re-run: job.log:49 "10:07:56 c1 PASS: preconditions, locks, copies"; job.log:68 "Done: 1 applied, 0 skipped"; job.log:76 "10:07:56 c2 PASS: 335_user_tracked_lots.sql applied"; job.log:108 "10:07:57 c3 PASS: the post state matches" (client_grants 0, client_privs anon:f,f|authenticated:f,f, policies 0, rows 0, ledger checksum = pin); c4 released SUITE.lock and the dblock. No lane ran anything on dev. Owed after c4 (RUN.md:32): npm run db:generate from the dev DB and its commit (lane BL-MCAPP269).

2026-11-28 output review round 1 on e5626635f: compliance lens once per rule list (plan-protocol, inc-1-2, ms-1-2), each split by lens-input into p1-p5 (diff 327,547 bytes from launch commit 62d6e07c8; after the fast-forward to wf2/board df10623a1 the range also carries the board's commits for task-265, 268/269, 466, 467, 468, 473, 474, 475, decisions 325-335 and rule-lists.json), context-r2.md; 15 outputs, 66 items (rule-lists.mjs findings), listed in docs/reports/lanes/2026-11-28/BL-DBJ335/FINDINGS.md; not ruled by the lane; grounder owed.

2026-11-28 BL-DBJ335: output review round 1 corrections (grounder Cairn-Ground-O472, docs/reports/lanes/2026-11-28/BL-DBJ335/GROUNDER.md). (a) AC #1 now names the pin the job stands on, f68480cde with blocks digest dfc7960bba92; the first pin 4b1482035 failed the rehearsal and the re-pin is the orchestrator's pre-approved D-86 (~/Buildo-scratch/DECISIONS-PREAPPROVED-20261108.md:488, REVOKE ALL ON user_tracked_lots FROM anon, authenticated). (b) The typed GO of the dev run is at ~/Buildo-scratch/dbjobs/MF51-335/dev/job.log:45 (10:07:56, go: OPERATOR-GO MF51-335); RR-0547 names the run at ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2832 (3 he ran job MF51-335 on dev); no lane ran anything on dev. (c) The db:generate owed after c4 is done outside this lane's range: the diff handed over is ~/Buildo-scratch/dbjobs/MF51-335/teststack/generated-schema.diff (5824 lines, sha256 988101505eed, evidence only); lane BL-MCAPP269 hand-followed src/lib/db/generated/schema.ts and relations.ts from the operator's dev introspect in bd4cfbad8 (branch wf2/mcapp269, 2026-11-28 10:44:46 -0500, user_tracked_lots at schema.ts:3234); the introspect was the operator's run, db:generate only reads dev, so AC #3 holds. (d) Correction to the review note above: where it reads task-265, 268/269, 466 read task-265, 269, 466 (task-268 is not in the range); prior text kept.

2026-11-29: pushed (origin/wf1/mb-rulings 92fab6e9d).
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Record task (DB job MF51-335, migration 335 user_tracked_lots, McApp card 3 / MF-51). Job folder ~/Buildo-scratch/dbjobs/MF51-335 built in the MF19-324 form from _common and _gen, pinned on f68480cde (first pin 4b1482035 failed the rehearsal at the gate and T1 case d; re-pinned under D-86), blocks digest dfc7960bba92. Test-stack rehearsal PASS: c1-c3 rc 0, db:generate rc 0, step-validate rc 0, gate --ci rc 0, T1 5/5, r-restore rc 0 with the fingerprint equal to c1; REHEARSAL.pass and RUN.md written. Dev run by the operator's typed GO (dev/job.log:45 OPERATOR-GO MF51-335; RR-0547, MORNING-DECISIONS.md:2829-2832): c1, c2 (Done: 1 applied), c3 PASS at 2026-11-28 10:07; no lane ran anything on dev. The dev introspect for the generated schema is in BL-MCAPP269's bd4cfbad8. Principles served: accuracy (rehearsed end to end before the dev go), observability (every PRE and POST check logged in job.log), standardization (the existing job form and blocks, byte-equal to _common), keep it simple (no new tool).

Review round 1: 8 fixed, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/lanes/2026-11-28/BL-DBJ335/GROUNDER.md; triage docs/reports/lanes/2026-11-28/BL-DBJ335/TRIAGE.md
out-compliance-inc-1-2-p1#1 HIGH fixed d017cf246
out-compliance-inc-1-2-p3#1 HIGH fixed d017cf246
out-compliance-inc-1-2-p1#3 MED fixed d017cf246
out-compliance-ms-1-2-p1#3 MED fixed d017cf246
<!-- SECTION:FINAL_SUMMARY:END -->
