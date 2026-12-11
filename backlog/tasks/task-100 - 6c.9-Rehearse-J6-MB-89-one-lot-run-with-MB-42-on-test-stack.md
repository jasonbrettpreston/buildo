---
id: TASK-100
title: '6c.9 Rehearse J6: MB-89 one-lot run with MB-42 on test stack'
status: BUILT
assignee:
  - '@lane-mcdb100'
created_date: '2026-11-19T04:57:00Z'
updated_date: '2026-12-11T15:47:00Z'
due_date: '2026-11-26'
labels:
  - 6c
  - plan:6c.9
  - plan:J6
  - comp:PAN
  - comp:FIVE
  - comp:SC
  - comp:STAT
  - comp:RH
  - comp:GO
  - comp:ID
  - comp:STO
  - comp:AV3
  - comp:HS
  - comp:BYL
  - R09
  - LANE-RECORDS
milestone: m-8
dependencies:
  - TASK-62
references:
  - docs/reports/plan-import/raw/2026-11-19/sequence.json#6c/J6
  - >-
    ~/Buildo-scratch/lanes-20261117/dbjobs-review/REPORT.md#L7
    sha256=c5dfcdbc403c
  - >-
    ~/Buildo-scratch/lanes-20261117/owner-inputs/REPORT.md#L8
    sha256=335cecf3b966
  - >-
    ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md#L577
    sha256=c5ee7c2a2c4f
  - >-
    ~/Buildo-scratch/lanes-20261117/owner-inputs/REPORT.md#L12
    sha256=cf7705944f99
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - >-
    compliance:inc-6c backlog/docs/increments/doc-9 -
    Increment-6c-requirements.md
  - compliance:ms-6c backlog/milestones/m-8 - increment-6c-owner-inputs-[6c].md
  - docs/reports/lanes/2026-12-09/mcdb100/REPORT.md
  - docs/reports/lanes/2026-12-09/mcdb100/GROUNDER.md
  - docs/reports/lanes/2026-12-09/mcdb100/TRIAGE.md
documentation:
  - backlog/docs/increments/doc-9 - Increment-6c-requirements.md
priority: high
type: db-rehearsal
project: McIncrement
ordinal: 9009
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings: migration 342 (the house-details store parcel_owner_inputs of task-97) proven on the test stack before any dev run: it applies cleanly, the hand-written database description in task-97's code matches what the database produces, and the database test T3 (src/tests/db/parcel-owner-inputs.db.test.ts) passes 6 of 6 with nothing skipped. Rehearsal card J6 of the pair with task-163 (the dev step on the operator's typed GO). task-97 writes BUILT only after this card records J6 (task-97 card; grounder rulings ~/Buildo-scratch/lanes-20261209/mcengine97/route-r97g4.txt and route-r97g5.txt). Plan PLAN-100-v1 (~/Buildo-scratch/lanes-20261209/plan100/PLAN-100-v1-handback.txt) as grounded with conditions by Sonnet-Rule-DB529 (~/Buildo-scratch/lanes-20261209/plan100/GROUNDER-PLAN-100-handback.txt): the grounding's corrections win over the plan text.

Job folder: ~/Buildo-scratch/dbjobs/MB42-342, in the form of ~/Buildo-scratch/dbjobs/MB94-343 without the cost leg. The lane mcdb100 writes only there, its generator files in gen/, which the orchestrator copies to ~/Buildo-scratch/dbjobs/_gen/ and builds. Target: the test stack only (127.0.0.1:55322). The lane touches no database.

Steps, in order; each is ticked in the notes with its evidence path when done:
1. The lane writes the job files only: in gen/ the job constants j342.zsh with PIN=@PIN@ and BRANCH=wf2/mcengine97, snap342.sql, restore342.sql (guarded: refuses if the table holds a row), sizeleg.zsh (test stack only, one rolled-back write of five entries, sizes recorded), schemacmp.zsh (the parcelOwnerInputs blocks compared; equal or op_labels_only passes, no block found fails, DIFFERENT is a job stop), rehearse.zsh (T3 run alone, rc 0, 6 passed, no skipped or todo; T2; the real hooks), build342.zsh (resolves @PIN@, @BLOB@, @SHA@ from the job tree), the job-tree command file in the form of ~/Buildo-scratch/lanes-20261209/make-job-tree-343.sh (job tree only, DRY=1 mode), RUN.md, the dry tests and REPORT.md. RUN.md states: the exact G-STOR is not applicable to an empty new table and the rolled-back size leg is the ST-3 test-write form; no pipeline run writing parcels on dev during c2; the branch wf2/mcengine97 is kept and never rebased until task-163 records 342 on dev.
2. The pin is task-97's fix commit of review round 1 (commit G 15af5a2b7) once it has its station pass, or the last commit that changes a J6-covered path if review round 2 changes one (migration 342, the parcelOwnerInputs schema and relations blocks, T3, T2, src/lib/report-projection/read-stored.ts, src/tests/factories.ts). The operator makes the job tree from the command file after the orchestrator's dry run; the orchestrator builds and records the digest.
3. A separate Sonnet seat reads the pinned blocks for re-run safety (IDEMPOTENCY-LENS.md) BEFORE the rehearsal; a grounder rules; CRITICAL or HIGH is fixed and re-pinned.
4. The orchestrator rehearses on the test stack with rehearse.zsh (no start word needed: RR-0709, RR-0839) and records the digest, T3 6 of 6 with 0 skipped, the compare result and the sizes in a card note. A failed T3 or a DIFFERENT compare is a job stop and comes back to the task-97 lane as a fix commit before its close.

Not in scope: dev (task-163, the operator's typed GO); production; any planted row on dev.

Files: docs/reports/lanes/2026-12-09/mcdb100/

Earlier text of this card (2026-11-19 plan import, kept): snapshot docs/reports/plan-import/raw/2026-11-19/ (sequence.json sha256 12b1774a3bf4); plan text WAITING on 6.43, 6c.6 and 6c.7; note: J6 (MB-89 one-lot run with MB-42), after push 6; migration number then expected mig-333 (stale: the migration is 342); who (plan text): runner; plan source tags: ROW:J6 J6:rehearsal.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 The job ran end to end on the test stack first — "Rehearse every DB job before the go." (docs/specs/00-architecture/08_agents.md:495)
- [x] #2 The real commit hooks ran on the rehearsal captures with rc 0 — "Then the real commit hooks run on the rehearsal captures" (docs/specs/00-architecture/08_agents.md:495)
- [x] #3 The Idempotency lens ran on the job — "Idempotency lens (mandatory)" (.cursor/MCBYLAWS-QUEUE.md:244)
- [x] #4 The night is sized with the exact G-STOR figure plus a measured test write — "exact G-STOR plus a measured test write" (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:75)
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
Dated note 2026-11-18 (M-246, prior text kept; RR-0162 · task-100 · Backlog; operator, verbatim: "ONE-1 "y"")

Dated note 2026-12-09 (orchestrator, a plan finding recorded here, not a ruling; PLAN-97-v4 on the task-97 card, its section 7 "The DB job hand-off"; route-rs1209 section E): J6 is read as after push 6, which has landed; it does not wait for J9. On the test stack with the real hooks J6 is: migration 342 alone (first parse of 342 and of the new owner-input read); the schema generate step, diffed against task-97's hand-written block (a mismatch is a job stop and a fix commit on the task-97 lane before its close); the owner-inputs database test, recorded with zero skipped; one measured relation size before and after five planted entries on one lot. task-97's lane writes BUILT only after this card records J6 with that test run and zero skipped, and task-163 records 342 applied on dev. This card's planner owns the job folder. The test stack is in use by the MB42-RECAP capture (task-533) today; J6 runs after it ends.

Dated note 2026-12-09 (orchestrator; grounder rulings Sonnet-Rule-R97G4 part 1 and 3 and Sonnet-Rule-DB529 plan grounding part 6): the Description is rewritten from PLAN-100-v1 as grounded (earlier text kept at its foot); the dependency on task-97 is removed: it made a second loop (task-97 writes BUILT only after this card records J6, while this card waited on task-97). The job is pinned to a task-97 lane commit, as MF124-341 was pinned to a lane commit (RR-0920 c).

2026-12-09 taken on the board at lane launch (lane mcdb100, worktree /Users/brettpreston_macmini/Buildo-wt-mcdb100, branch wf2/mcdb100), RR-0240

2026-12-09 taken on the board at lane launch (lane mcdb100, worktree /Users/brettpreston_macmini/Buildo-wt-mcdb100, branch wf2/mcdb100), RR-0240

2026-12-11 lane mcdb100, steps ticked with evidence (docs/reports/lanes/2026-12-09/mcdb100/REPORT.md). Step 1 DONE: job files in the lane folder MB42-342/gen/, placed by the orchestrator at ~/Buildo-scratch/dbjobs/MB42-342 (77815d4e6, ce62edfde, d87a6dfb2). Step 2 DONE: pin 15af5a2b7, re-pinned to dfea5638149cbc996566c1c876f547a8cbdc05ab after the schema compare read DIFFERENT (route-j342b-schemacmp.txt); digest 03f73ab4cfb5. Step 3 DONE: separate seat IDEMPOTENCY-LENS.md (0 CRITICAL, 0 HIGH, 3 MED) ruled by the grounder GROUNDER-LENS.md (Sonnet-Rule-J342: 0 FIX NOW, rehearsal may run); LENS-2 casts only, 0 CRITICAL, 0 HIGH; LENS-3 (re-pin delta) IDEM3#2 HIGH is a SUITE.lock hold, not a block defect, cleared before the run (rehearse.zsh line 34 guard passed), no grounder ruling found: open for the close grounder. Step 4 DONE: rehearsal PASS on the test stack 2026-12-09T18:39:33Z, third attempt (REHEARSAL.pass sha256 fcf86a83374b: blocks 03f73ab4cfb5, hooks_rc 0, T3 rc 0 passed 6 skipped 0, DB tests rc 0, schema and relations blocks equal, size leg delta 8192 heap, 24576 index, 32768 total bytes for five rolled-back entries on one lot, rows after 0, r-restore PASS fingerprint equal c1). Dated note 2026-12-11 (RR-1089, operator verbatim: "yes"): the orchestrator applied 342 on the local test database with the job blocks c1 to c4 and left it in place (no restore), 2026-12-11 09:21 local (~/Buildo-scratch/lanes-20261211/walk/apply-342.out); the test stack now holds parcel_owner_inputs and the 342 ledger row, and teststack/c1 to c4 consoles in the job folder are now that apply, not the rehearsal; a re-rehearsal of 342 needs r-restore first (owed: that line in the job folder RUN.md, the orchestrator). Owed: output review (compliance per list), the separate grounder, the close. Dev is task-163.

2026-12-11 output review round 1, grounder Sonnet-Out-G100 (docs/reports/lanes/2026-12-09/mcdb100/GROUNDER.md): 7 CONFIRMED (6 LOW, 1 NIT), 3 CONFLICT (MED), 3 REJECTED. IDEM3#2 (IDEMPOTENCY-LENS-3) ruled an environment hold, not a block defect: the SUITE.lock hold of 13:27 local ended before the rehearsal (station pass 18:38:31Z, c1 at 13:38:44 local, UTC minus 5), rehearse.zsh:34 refuses while the lock exists; no fix, no re-pin; lowered from HIGH to NIT; step 3 stands. Pin record: the station pass ~/Buildo-scratch/push-station/pass/dfea5638149cbc996566c1c876f547a8cbdc05ab.pass (RESULT PASS, 2026-12-09T18:38:31Z); dfea56381 changes the parcelOwnerInputs blocks of schema.ts and relations.ts, a J6-covered path, hence the pin moved from 15af5a2b7; no re-pin. Acceptance #4: the exact G-STOR figure is pending the operator (CONFLICT, MED); measured meanwhile, not G-STOR: delta heap 8192, indexes 24576, total 32768 bytes for five entries on one lot; empty-table before-state heap 0, indexes 32768, total 40960 bytes; AC #4 not ticked.

Dated note 2026-12-11 (M-246, prior text kept; RR-1096 · task-100 · Backlog; operator, verbatim: "I have no idea abou tthe storage line what did the grounder conclude - go with that")
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
MB42-342 job files written by lane mcdb100 in the lane folder MB42-342/gen/, placed by the orchestrator at ~/Buildo-scratch/dbjobs/MB42-342 (77815d4e6, ce62edfde, d87a6dfb2); pin dfea5638149cbc996566c1c876f547a8cbdc05ab (station pass RESULT PASS 2026-12-09T18:38:31Z), digest 03f73ab4cfb5; separate seat IDEMPOTENCY-LENS.md (0 CRITICAL, 0 HIGH, 3 MED) ruled in GROUNDER-LENS.md, LENS-2 and LENS-3 re-reads, IDEM3#2 ruled an environment hold by the output grounder; rehearsal PASS on the test stack 2026-12-09T18:39:33Z (REHEARSAL.pass sha256 fcf86a83374b: hooks_rc 0, T3 passed 6 skipped 0, DB tests rc 0, schema and relations blocks equal, size leg 8192 heap, 24576 index, 32768 total bytes for five rolled-back entries on one lot, r-restore PASS), evidence cc6e86531. Acceptance #4: the measured rolled-back write is enough, no exact G-STOR figure for this job (RR-1096, decision-369). Close released by RR-1098 (task-100 only). Nothing on dev: that is task-163. Output review round 1 (compliance on the plan-protocol, inc-6c and ms-6c lists): 13 findings; the grounder Sonnet-Out-G100 (16fe90592) ruled 7 CONFIRMED (LOW 6, NIT 1), fixed in the records by 6bc0aa2db; 3 CONFLICT (MED), ruled RR-1096 (f848b6445); 3 REJECTED.

Review round 1: 7 fixed, 0 task, 3 ruling, 0 wontfix, 0 pile; grounder docs/reports/lanes/2026-12-09/mcdb100/GROUNDER.md; triage docs/reports/lanes/2026-12-09/mcdb100/TRIAGE.md
out-compliance-inc-6c#3 MED ruling RR-1096
out-compliance-ms-6c#2 MED ruling RR-1096
out-compliance-plan-protocol#1 MED ruling RR-1096
<!-- SECTION:FINAL_SUMMARY:END -->
