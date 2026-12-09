---
id: TASK-530
title: >-
  MB94-343 dev run: migration 343 (the 16 scenario cost lines of task-79) on dev
  on the operator's typed GO (database card 2 of 2)
status: LATER
assignee:
  - '@orchestrator'
created_date: '2026-12-08T19:16:00Z'
updated_date: '2026-12-09T16:39:00Z'
labels:
  - LANE-RECORDS
  - McBylaws
  - COST
dependencies:
  - TASK-79
priority: high
type: db-go
ordinal: 4020
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings: the 16 scenario cost lines of task-79 present on the dev database, so the report can price them at open (task-277). Dev card of the pair the task-79 plan asks for (PLAN-79-v5 section 8, O1). Dev only on the operator's own typed GO, in his own terminal, while he is present (RR-0709); the session does not touch the dev database.

Job folder: ~/Buildo-scratch/dbjobs/MB94-343. Waits for: REHEARSAL.pass of the rehearsal card.

GO line: the C3 code of task-79 is on dev BEFORE migration 343 is applied there; 343 is applied right after that code is on dev and before the next cost run. Warn window: between the C3 code and 343 on an environment, a lot whose area row for a new line is computed (Part H rows on the houseplex and suite-house cohort; Part A where garden rows exist) states no_rate_line and counts gfa_computed_cost_missing (parcel-cost.js:513-516), so the post check scenario_gfa_computed_cost_missing (WARN, not blocking; compute-parcel-cost-estimates.descriptor.json:232) reports violations on each cost run in that window; a run in between shows that WARN and nothing halts. Rollback: delete the 16 rows (the DOWN) BEFORE the code is reverted.

Steps: 1. The orchestrator hands the operator the exact typed commands from RUN.md while he is present. 2. The operator types the GO and runs it on dev. Evidence: the dev job log; this card records the GO.

Not in scope: production; the cost-capture cards (RR-0943); the laneway lines (MB-107).
<!-- SECTION:DESCRIPTION:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-09 (orchestrator; plan PLAN-530-v1 at ~/Buildo-scratch/lanes-20261209/plan530/PLAN-530-v1-handback.txt, grounded by Sonnet-Rule-DB529 at ~/Buildo-scratch/lanes-20261209/plan530/GROUNDER-PLAN-530-handback.txt: compliant, 1 MED and 5 LOW, no review round owed for a db-go card). Finding 1 (MED), recorded here: this card's GO-line condition says the C3 code of task-79 is on dev before migration 343 is applied. The job tree ~/Buildo-wt-dbj-343 is at the pin c9fbc07ea, which holds that code; the dev tree ~/Buildo and origin/wf1/mb-rulings do not hold commit 82022792e. HOLD: no dev cost run from any tree lacking 82022792e until it is pushed (such a run halts at the unknown line ids, without writing). The dev GO may run before the push (orchestrator decision under the six criteria; nothing on dev reads the new lines until task-277). Findings 2 to 6 (LOW): that 298 and 317 are on dev is unverified and c1 refuses safely if not; locks are re-read at GO time; the job RUN.md was synced from the lane copy today; the after-c4 hand undo is not rehearsed in executable form; the orchestrator, not a lane, writes the records after the run. The typed GO is the operator's own (RR-0709).
<!-- SECTION:NOTES:END -->
