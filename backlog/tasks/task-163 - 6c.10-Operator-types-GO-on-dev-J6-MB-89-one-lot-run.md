---
id: TASK-163
title: '6c.10 Operator types GO on dev: J6 MB-89 one-lot run'
status: DONE
assignee:
  - '@operator'
created_date: '2026-11-19T04:57:00Z'
updated_date: '2026-12-11T15:24:00Z'
due_date: '2026-11-26'
labels:
  - 6c
  - plan:6c.10
  - plan:X:J6-go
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
  - TASK-100
references:
  - docs/reports/plan-import/raw/2026-11-19/sequence.json#6c/X:J6-go
  - docs/specs/00-architecture/08_agents.md#L495 sha256=1732e7f9b5ca
  - >-
    ~/.claude/projects/-Users-brettpreston-macmini/memory/dev-go-typed-by-operator.md#L14
    sha256=a9e6ef484229
documentation:
  - backlog/docs/increments/doc-9 - Increment-6c-requirements.md
priority: high
type: db-go
project: McIncrement
ordinal: 9010
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
snapshot: docs/reports/plan-import/raw/2026-11-19/ (sequence.json sha256 12b1774a3bf4)
Estimate: UNMEASURED

Plan text at the snapshot: WAITING on 6c.9
planNote: 6: status WAITING on 6c.9 (optimize-6c/decisions-6c-final.json 6c.10)
planNote: integrate: dependsOn ["6c.9","7.22"] (Spec 137 rule 9 (one DB job at a time): J6 GO sits after J1 GO (7.22), before the J7 GO; J6 and J3/J4/J5/J1/J7 were unordered in the plan)
note: Operator-typed GO on dev for J6.
who (plan text): operator
plan source tags: GO:J6 J6:go
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 The go is asked only after the rehearsal gates pass — "OPERATOR-GO is asked only after both pass." (docs/specs/00-architecture/08_agents.md:495)
- [x] #2 One DB job at a time, an operator go, a dump first, disk 10 GiB or more — "with an operator go, a dump first, disk ≥ 10 GiB" (.cursor/MCBYLAWS-QUEUE.md:256)
- [x] #3 The DB lane runs one job at a time — "The DB lane runs one job at a time, beside the other lanes." (docs/specs/00-architecture/137_mcqueue.md:106)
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
Dated note 2026-12-09 (orchestrator, a plan finding recorded here, not a ruling; PLAN-97-v4 on the task-97 card, its section 7; route-rs1209 section E): the dev step here is migration 342 alone, on the operator's own typed GO only (RR-0709), after task-100 records the rehearsal. It may run in either order with task-530's migration 343. No row is planted on dev; the owner-input switches stay off (6c.10). task-97's lane writes BUILT only after this card records 342 applied on dev.

Dated note 2026-12-09 (orchestrator; grounder route ruling Sonnet-Rule-R97G4, ~/Buildo-scratch/lanes-20261209/mcengine97/route-r97g4.txt part 3): the dependency edge to task-162 is removed. It made a loop (task-97 writes BUILT only after this card records migration 342 on dev; this card waited on 162, 162 on 161, 161 on 160, 160 on task-97). The edge came from a planNote reading of Spec 137 rule 9; rule 9 says one database job at a time, each rehearsed first, each under the operator's go; no ruling orders J6 after J1. The dependency on task-100 stays.

Dated note 2026-12-09 (orchestrator; M-246, prior text kept; RR-1031, operator, verbatim: "migration complete"; RR-1024): migration 342 (parcel_owner_inputs, MB42-342) ran on dev in the operator's own terminal at 2026-12-09 14:39, blocks c1 to c4, after rehearsal 3 passed at pin dfea5638149cbc996566c1c876f547a8cbdc05ab (~/Buildo-scratch/dbjobs/MB42-342/REHEARSAL.pass: t3 passed=6 skipped=0, schema_block=equal, relations_block=equal) and after task-97 folded (c1a279537). Evidence: ~/Buildo-scratch/dbjobs/MB42-342/dev/job.log (sha256 4ecfb56eb5fe5f06...): "c3 PASS: the post state matches", rls_on true, policies 0, client_grants 0, rows 0, mig_checksum_is_pin 6e09fe5d..., "job MB42-342-dev closed; releasing the dblock". The session did not touch the dev database. The card's status and boxes are not changed by this note.

Dated note 2026-12-11 (orchestrator, records only): DONE; the status and boxes are brought up to the dev run of 2026-12-09 that the note above records (RR-1031, operator, verbatim: 'migration complete'). Evidence, re-read today from ~/Buildo-scratch/dbjobs/MB42-342/dev/job.log (sha256 4ecfb56eb5fe5f06...): item 1, the rehearsal passed before the GO (REHEARSAL.pass rehearsed_at 2026-12-09T18:39:33Z; the dev c1 at 19:39Z); item 2, 'dblock taken (mb42-342-dev, MB42-342-dev, go: OPERATOR-GO MB42-342)', 'copies: ledger 318;grants 1778;' taken in c1 before the write and 'disk: at least 10 GiB free (dev)' (reading, mine: the job form's c1 copies are what this job takes first; the migration adds an empty table); item 3, the job held the suite lock and the database lock from c1 to c4 ('SUITE.lock taken', 'SUITE.lock released', 'job MB42-342-dev closed'). The card stayed WAITS with open boxes until today, and on 2026-12-11 the orchestrator wrongly told the operator that dev lacked 342 (corrected in the rulings log at 11:05).
<!-- SECTION:NOTES:END -->
