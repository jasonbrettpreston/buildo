---
id: TASK-584
title: >-
  TOOLS.STATION: a change to the mock comparison tool alone does not void a
  station pass; the tool's own tests and the independent fix check stand in
  (RR-1378, RR-1380)
status: LATER
assignee: []
created_date: '2026-12-24T13:43:00Z'
updated_date: '2026-12-24T14:15:00Z'
labels:
  - McQueue
  - tooling
milestone: m-3
dependencies: []
priority: high
type: build
ordinal: 255210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Operator, verbatim (RR-1378): "Tool changes shouldn't need a fulls tation run - we should ground that and then move forward with the recommendation". On task-565 station runs were forced by commits that changed only the mock comparison tool. Grounded by Rule-Grounder-S9 (~/Buildo-scratch/queues-20261113/RULE-GROUNDER-S9-RR1378.txt); decision RR-1380.

Build: a constant TOOL_ROOT beside TEST_ROOT in scripts/analysis/rule-lists.mjs; in scripts/hooks/check-lane-close.mjs stationProblem ignores TOOL_ROOT paths in its changed-after-the-pass test, and roundSkip gains a branch: a fix touching only TOOL_ROOT paths needs FIX-CHECK.md and no STATION.pass; one ROUND2 switch turns it off. Dated notes in Spec 137 section 7.2, Spec 08 and the McAdopt standard (3 files at most).

TOOL_ROOT: scripts/analysis/report-compare.mjs; tests/e2e/report-compare.measure.ts and report-compare.config.ts; src/tests/surfaces/report-compare*.test.ts; src/tests/property/report-compare*.test.ts; docs/reports/red-evidence/**. Not in it: mobile/app/(auth)/report-compare.tsx, src/tests/report-schema.logic.test.ts, scripts/analysis/report-schema.mjs, the protected paths, hooks, app code, generated files, migrations, specs.

Size: expected about 14,000 bytes of review diff, high about 25,000, stop 40,000 (RR-1238). Protected paths: the commit that changes the close code or rule-lists.mjs does not also close this card.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Red first: a tool-only commit after a STATION.pass leaves the pass standing at the close
- [ ] #2 A tool change together with one app line, in the same commit or later, voids the pass as today
- [ ] #3 A change after the pass to a hook, to rule-lists.mjs or to any protected path voids the pass; the test lists the protected paths
- [ ] #4 A tool-only fix after the reviewed commit closes with FIX-CHECK.md and no new pass; without FIX-CHECK.md it is refused
- [ ] #5 The phone route report-compare.tsx and the report-schema parity test are pinned as not tool paths
- [ ] #6 The ROUND2 switch set false restores today's behaviour; the push station is unchanged and still needs a pass on the tip
- [ ] #7 Dated notes in at most three spec files carry the rule in one paragraph with the operator's words; checklist A to F in the plan (RR-1242)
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
