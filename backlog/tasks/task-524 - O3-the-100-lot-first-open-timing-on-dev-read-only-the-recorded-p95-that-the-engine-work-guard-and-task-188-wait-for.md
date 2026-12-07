---
id: TASK-524
title: >-
  O3 the 100-lot first-open timing on dev (read-only): the recorded p95 that the
  engine work guard and task-188 wait for
status: LATER
assignee: []
created_date: '2026-12-07T21:08:00Z'
updated_date: '2026-12-07T21:08:00Z'
labels:
  - LANE-RECORDS
  - McBylaws
milestone: m-3
dependencies: []
priority: high
type: fix
ordinal: 203210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
type: fix

Owed orchestrator step O3 of task-82 (card :377; RR-0686, operator: "Task82 - yes (the report needs to be ready for after teh animation runs)"), assigned to the dev re-run card by task-495 (:503, :760) and never written into a job. The operator is present for it (RR-0897, verbatim: "1 right now 2 yes follow lane launch protocol").

What it records: on a named list of 100 real lots (fixed seed; random lots across zone-pool sizes, some outside the stored cohort), the first-open compute time per lot and its p95, and the stored-record read p95 on the same list (task-82: reads p95 at most 1 s; first open inside the loading screen, ONE-4 a). Read-only on dev: nothing is stored, no migration, no setting changed. The job is rehearsed on the local test stack first and runs on dev only on the operator's own typed GO.

Why now: task-188's plan gate (acceptance #6) moves the engine work bound only if this recorded p95 exists, was measured on a head holding task-495, and is under 30 s; the lane mcengine188 stopped there on 2026-12-07. A p95 of 30 s or more comes back to the operator as a report-speed question against the 40 s line (RR-0707).

Not in scope: any change to the compute, any stored row, any page.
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
