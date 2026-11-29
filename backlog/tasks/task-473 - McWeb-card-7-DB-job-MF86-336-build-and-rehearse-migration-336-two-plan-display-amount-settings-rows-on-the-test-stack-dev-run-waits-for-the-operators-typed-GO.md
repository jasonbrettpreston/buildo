---
id: TASK-473
title: >-
  McWeb card 7 DB job MF86-336: build and rehearse migration 336 (two plan
  display-amount settings rows) on the test stack; dev run waits for the
  operator's typed GO
status: DONE
assignee:
  - '@lane-BL-DBJ336'
created_date: '2026-11-28T14:31:00Z'
updated_date: '2026-11-29T19:46:00Z'
labels:
  - McWeb
milestone: m-2
dependencies:
  - TASK-466
references:
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - >-
    compliance:inc-1-2 backlog/docs/increments/doc-3 -
    Increment-1-2-requirements.md
  - >-
    compliance:ms-1-2 backlog/milestones/m-2 -
    increment-1·c-launch-shared-parts-[1-2].md
  - docs/reports/lanes/2026-11-28/BL-DBJ336/GROUNDER.md
  - docs/reports/lanes/2026-11-28/BL-DBJ336/TRIAGE.md
type: record
ordinal: 167210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
DB job for task-466 (McWeb card 7; queue row MF-86): build job folder ~/Buildo-scratch/dbjobs/MF86-336 in the existing job form (models MF47-322 for settings rows and today's MF51-335; shared parts ~/Buildo-scratch/dbjobs/_common and _gen) for migration 336 (two logic_variables rows: parcel_tool_price_display_basic and parcel_tool_price_display_pro), pinned on the lane's commit dec69974e (branch wf2/mcweb466), and rehearse it end to end on the local test stack with the real hooks, including the card's database test src/tests/db/text-settings.db.test.ts, then r-restore and REHEARSAL.pass. Rule: Spec 08 section 11.8 step 7 (docs/specs/00-architecture/08_agents.md:533, MCINC-7). The dev run is the operator's own typed GO and is never run by a lane. Record-only card: no repo file changes; no new tool.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Job folder MF86-336 built from the shared parts, blocks hash-pinned, pin commit dec69974e
- [x] #2 Rehearsal on the test stack passes end to end with hooks rc 0 and the database test green; REHEARSAL.pass written; test stack restored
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
2026-11-28 taken on the board at lane launch (lane BL-DBJ336, worktree /Users/brettpreston_macmini/Buildo-wt-dbj336, branch wf2/dbj336), RR-0240

2026-11-28 BL-DBJ336: job folder ~/Buildo-scratch/dbjobs/MF86-336 built (build336.zsh = _gen/build.zsh build() body for 336), blocks digest db12c93e107a, pin dec69974e, migration blob 0f0050271805; job tree ~/Buildo-wt-dbj-336 detached at the pin; test-stack rehearsal starting (JOB_TARGET=teststack).

2026-11-28 BL-DBJ336: test-stack rehearsal PASS (REHEARSAL.pass blocks_sha256 db12c93e107a, 14:36:03Z): c1-c3 rc 0, step-validate --staged rc 0, gate.mjs --ci --base af9924543 rc 0, text-settings.db.test.ts 5/5, r-restore rc 0 fingerprint equal to c1; RUN.md written with the operator's dev commands; nothing run on dev. Status: dev run waits for the operator's typed GO.

2026-11-28 BL-DBJ336: dev run of job MF86-336 recorded from ~/Buildo-scratch/dbjobs/MF86-336/dev/job.log (sha256 c277e3df4cd8, 09:47:43-09:47:45 EST = 14:47Z, GO token OPERATOR-GO MF86-336 on the dblock line; a lane ran nothing on dev): "c1 PASS: preconditions, locks, copies" (applied_092/316/322 = 1, mig_336_unapplied 0, new_keys_absent 0, id_keys_present 2, lv copy 916 rows); "c2 PASS: 336_maxbld_plan_display_prices.sql applied" (~/Buildo-scratch/dbjobs/MF86-336/dev/c2-mig.out sha256 fc5afbcdba06: "Done: 1 applied, 0 skipped (already applied)", mig_recorded 1); "c3 PASS: the post state matches" (new_keys_present 2, new_rows equal the pinned descriptions, mig_checksum_is_pin ce8537c24688, seedcheck 2/2, logic_variables rows 918 = 916 + 2, fingerprint field 2 equal); c4 ran: SUITE.lock released, "job MF86-336-dev closed", "dblock released". Migration 336 is on dev.

2026-11-29: pushed (origin/wf1/mb-rulings 431530676).
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Record task (DB job MF86-336, migration 336, two logic_variables rows parcel_tool_price_display_basic and parcel_tool_price_display_pro, McWeb card 7 / MF-86). Job folder ~/Buildo-scratch/dbjobs/MF86-336 built in the existing job form from _common and _gen, pinned on dec69974e, blocks digest db12c93e107a. Test-stack rehearsal PASS: c1-c3 rc 0, step-validate --staged rc 0, gate.mjs --ci rc 0, text-settings.db.test.ts 5/5, r-restore rc 0 with the fingerprint equal to c1; REHEARSAL.pass and RUN.md written. Dev run by the operator's typed GO (dev/job.log:19 OPERATOR-GO MF86-336): c1, c2 (Done: 1 applied), c3 PASS at 2026-11-28 09:47 EST, c4 closed the job; no lane ran anything on dev. Output review: DeepSeek compliance lens per rule list (approved RR-0561), grounded by Cairn-Ground-O473. Principles served: accuracy (rehearsed end to end before the dev go), observability (every PRE and POST check logged in job.log), standardization (the existing job form and blocks, byte-equal to _common), keep it simple (no new tool).

Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 1 pile; grounder docs/reports/lanes/2026-11-28/BL-DBJ336/GROUNDER.md; triage docs/reports/lanes/2026-11-28/BL-DBJ336/TRIAGE.md
<!-- SECTION:FINAL_SUMMARY:END -->
