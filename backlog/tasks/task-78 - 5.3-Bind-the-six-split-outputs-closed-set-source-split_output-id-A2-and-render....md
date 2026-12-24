---
id: TASK-78
title: >-
  5.3 Bind the six split outputs: closed-set source split_output:<id> (A2) and
  render...
status: WAITS
assignee:
  - '@lane'
created_date: '2026-11-19T04:57:00Z'
updated_date: '2026-12-24T13:36:00Z'
due_date: '2026-11-26'
labels:
  - '5'
  - plan:5.3
  - evidence:planned
  - comp:PAN
  - comp:FIVE
  - comp:SC
  - comp:STAT
  - comp:BLD
  - comp:HS
  - comp:DN
  - R07
  - LANE-ENGINE
  - McAdopt
  - McAdopt-SwitchOn
milestone: m-6
dependencies:
  - TASK-62
  - TASK-17
references:
  - docs/reports/plan-import/raw/2026-11-19/sequence.json#5/5.3
  - >-
    ~/Buildo-scratch/lanes-20261117/resolve-design/RESOLVE.md#L20
    sha256=b31bd1906300
  - >-
    ~/Buildo-scratch/lanes-20261117/inc-plan/5/BUILD-PASS.md#L1
    sha256=1f5e65442637
documentation:
  - backlog/docs/increments/doc-7 - Increment-5-requirements.md
priority: high
type: build
project: McIncrement
ordinal: 2050
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: 5.3 Bind the six split outputs: closed-set source split_output:<id> (A2) and render class C stored internal rows payload_only from a data list (A3, folded from 5.4); each class C row names S1

snapshot: docs/reports/plan-import/raw/2026-11-19/ (sequence.json sha256 12b1774a3bf4)
Estimate: GUESS 0.75 to 1.25 day

Plan text at the snapshot: WAITING 5.1 and operator rulings
landingPush: push 7 (6c.37)
slicePart: (3)
who (plan text): lane
element ids delivered: GS-HS, GS-SS, RULING, VIEW-A

Standard: docs/specs/02-web-admin/mcadopt-standard.md
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Pre-register the expected moves, committed alone — "Pre-register the task's `rules[]` and expected moves" (.cursor/MCBYLAWS-QUEUE.md:109)
- [ ] #2 Failing tests are written into the plan and reviewed at plan altitude — "are written INTO the plan and reviewed at PLAN altitude" (docs/specs/00-architecture/08_agents.md:465)
- [ ] #3 `write_scope` declared in the brief — "The brief file opens with a front-matter block" (docs/specs/00-architecture/08_agents.md:144)
- [ ] #4 PLAN panel run with the lens set, never one generic pass — "NEVER run one generic pass" (docs/specs/00-architecture/08_agents.md:334)
- [ ] #5 Fold validated by a grounder that re-executes every claim — "one grounder re-executes every claim in the fold" (docs/specs/00-architecture/08_agents.md:458)
- [ ] #6 Built red first, then green, on the tip — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [ ] #7 OUTPUT panel record committed with the work — "is committed with the work (R-KM)." (.cursor/MCBYLAWS-QUEUE.md:116)
- [ ] #8 McFrontend build only: queue row first — "No McFrontend work starts without its row in" (docs/specs/02-web-admin/126_maxbld_surface_standard.md:72)
- [ ] #9 M1: this card's plan carries a 15: line in its Known traps block and every checklist item A1 to F1 with the section that meets it and its result line.
- [ ] #10 M2: applies where this card changes what Option 5 draws: the comparison evidence for its switch subset is generated, current and green.
- [ ] #11 M3: report-schema.mjs --check is green, strict (RS-13) for every option the card touches.
- [ ] #12 M4: every field the card binds traces to the signed field table or a page-text key, checked from the evidence.
- [ ] #13 M5: the card reports lines added and removed in mobile/src, src/lib and src/components, and what it deleted and reused.
- [ ] #14 M6: the integration seat and the reality-check seat answers for this card are on record as finding lines, each ruled by the grounder.
- [ ] #15 M7: no mock page file, mock-only text or trial data is in the diff.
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
Dated note 2026-12-22 (orchestrator; RR-1324, RR-1325, operator, verbatim: "That's good news! Accepted" and "ensure they are listed as Mcadoption cards so they dont get lost with a different lane name"; source: the database gap check ~/Buildo-scratch/lanes-20261222/field-db-check/GAP-TRACE.txt and the ruling of Gap-Grounder-R7, ~/Buildo-scratch/lanes-20261222/gapcards/GAP-GROUNDER-RULING.txt; database counts are the trace's): this card is listed as an adoption card (label McAdopt, the Standard line and the lines M1 to M7 added) and shares the scope added to task-135 on the same date: Option 5's size fields bound to the stored addon names or through the split output, the stale no-stored-total text corrected, and the side-setback structure decided. See the note of this date on task-135. Order: after task-557 folds.
<!-- SECTION:NOTES:END -->
