---
id: TASK-539
title: >-
  TOOLS.BUDGET - the commit hook time limit is re-pinned to a measured number
  (RR-1073)
status: LATER
assignee: []
created_date: '2026-12-10T20:12:00Z'
updated_date: '2026-12-10T20:35:00Z'
labels:
  - LANE-RECORDS
milestone: m-3
dependencies: []
priority: high
type: fix
project: McIncrement
ordinal: 210210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Why: on 2026-12-10 lane mctools538 (task-538) stopped at its commit 1 under its plan's stop rule: the commit hook's registry time measures about 33.8 to 34.9 s on this host against the pinned 33.2 s (124a appendix :515, :517, row R-EC :840; migration 334), so a change to the hook text cannot land. The unchanged hook measured 34.09 and 33.14 (lane files in ~/Buildo-scratch/lanes-20261210/mctools538/: B0-measure*.out, measure-1.3e*.out). The evidence of 2026-11-20 read 33.19.

What: re-pin the registry budget (and the docs-only budget only if its measure asks for it) to a measured number, as a settings seed plus a database migration, the same form as the re-pin of 2026-11-20 (migration 334). The job is rehearsed on the test stack first, then run on dev on the operator's own typed GO (RR-0477: a database step on its own card).

Ruling: RR-1073 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md), operator, verbatim: "1 yes" (yes to: raise the limit on its own small card; the new number is a measured one, brought to him). The number is ruled by RR-1074, operator, verbatim: "1 yes 2 yes": 37.5 s (the median of seven warm measures, 34.07 s, plus 10%, rounded up to 0.1 s); docs-only stays 25.3 s; the same database job also applies the waiting migration 334 on dev.

Order: task-538 waits on this card for its commit 1. The plan is PLAN-539-v2; it is reviewed before any lane.

Files: scripts/seeds/logic_variables.json, migrations/344_precommit_budget_registry_remeasured.sql, src/tests/migration-344-precommit-budget.infra.test.ts, docs/specs/01-pipeline/124a_step_standard_policy_appendix.md, docs/reference/logic-variables-registry.md, docs/reference/maxbld-report-field-inventory.json, docs/reference/maxbld-report-field-inventory.md, docs/reports/2026-08-25-pilot1-assert-schema-assessment.md, docs/reports/2026-08-25-pilot2-load-ravines-assessment.md, docs/reports/2026-08-27-pilot3-link-massing-assessment.md, docs/reports/2026-08-28-pilot4-link-wsib-assessment.md, docs/reports/2026-08-29-pilot5-link-parcel-addresses-assessment.md, docs/reports/2026-08-29-pilot6-compute-centroids-assessment.md, docs/reports/2026-08-30-pilot7-link-parcels-assessment.md, docs/reports/2026-08-31-pilot8-refresh-snapshot-assessment.md, docs/reports/2026-09-04-pilot9-enrich-parcels-assessment.md, docs/reports/2026-09-11-batch1-i1-assert-global-coverage-assessment.md, docs/reports/2026-09-12-batch1-i2-assert-data-bounds-assessment.md, docs/reports/2026-09-14-batch1-i3-assert-engine-health-assessment.md, docs/reports/2026-09-16-batch2-i4-link-neighbourhoods-assessment.md, docs/reports/2026-09-16-batch2-i5-geocode-permits-assessment.md, docs/reports/2026-09-18-batch2-p1-1-assert-parcel-sanity-assessment.md, docs/reports/2026-09-18-batch2-p2-1-enrich-ravines-assessment.md, docs/reports/2026-09-20-batch2-p2-2-enrich-heritage-assessment.md, docs/reports/2026-09-21-batch2-p2-4-compute-parcel-cost-estimates-assessment.md, docs/reports/2026-09-23-batch2-p3-1-address-points-assessment.md, docs/reports/2026-09-24-batch2-p3-2-load-centreline-assessment.md, docs/reports/2026-09-24-batch2-p3-6-massing-assessment.md, docs/reports/2026-09-24-batch2-p3-7-parcels-assessment.md, docs/reports/2026-09-28-batch2-p3-8-neighbourhoods-assessment.md, docs/reports/2026-09-29-batch2-p3-5-load-wsib-assessment.md, docs/reports/2026-09-30-batch2-p3-10-enrich-centreline-assessment.md, docs/reports/2026-09-30-batch2-p3-4-load-heritage-assessment.md, docs/reports/2026-10-02-batch2-p3-3-load-zoning-assessment.md, docs/reports/2026-10-16-batch3-p1-2-load-bylaw-map-areas-assessment.md, docs/reports/2026-10-16-batch3-p1-3-link-parcel-abutments-assessment.md
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The seed key tooling_precommit_budget_registry_s holds default = min = max = 37.5 (RR-1074 item 1). Its description names the seven warm measures, the method (median 34.07 s x 1.10, rounded up to 0.1 s), RR-1073 "1 yes", RR-1074 "1 yes 2 yes" and migration 344. tooling_precommit_budget_docs_only_s stays 25.3.
- [ ] #2 migrations/344_precommit_budget_registry_remeasured.sql (mig-344, claimed) holds one UPDATE of that one key, setting value 37.5 and a description byte-identical to the seed, plus a comment-only DOWN back to 33.2. src/tests/migration-344-precommit-budget.infra.test.ts locks this. It was shown red by a refused commit (red-1.out) and then green.
- [ ] #3 The 124a appendix carries a dated note appended on line 517, in the full dated-note form. It quotes both questions put to him and his verbatim words for RR-1073 and RR-1074, and records the measures and the method. No 124a line moves, and the R-EC row in moved block §B24 is unchanged.
- [ ] #4 The generated outputs are regenerated by their generators, and their --checks pass in the hook: logic-variables-registry.md, the report-field inventory json and md, and the 29 step reports (row 1 325 -> 326 and the budget row only, no database read).
- [ ] #5 The budget check (#52, precommit-budget.mjs --check) is green on the unchanged hook with the committed evidence (33.19 s <= 37.5 s). No file on task-538's Files line is changed by this card, the evidence file included.
- [ ] #6 Job TOOLS539-344 is rehearsed on the test stack with the real commit hooks before the output review. REHEARSAL.pass exists, and the restore fingerprint equals c1's.
- [ ] #7 The dev run is made on the operator's typed GO in his own terminal (RR-1074 item 2). It applies 334 and then 344. Its c3 seedcheck shows the dev row equal to the seed (37.5 and the description), and the ledger checksums equal the pinned blobs.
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

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
# PLAN-539-v2: TOOLS.BUDGET. The commit hook time limit is re-pinned to the measured 37.5 s (RR-1073, RR-1074). Board HEAD cdd3afd10163a0890137d669c72942347d3bad9c.

Type fix. Lane mctools539, label LANE-RECORDS, milestone m-3, priority high. Lane folder: docs/reports/lanes/<date>/mctools539/. Every cite was re-read at cdd3afd10. v2 folds the RR-1074 ruling and the grounder Sonnet-Rule-G539 (~/Buildo-scratch/lanes-20261210/plan539/GROUNDER-G539-number-handback.txt).

Known traps: Spec 137 §7.6 sha256:dd765dcdab10

## 0. Rules and rulings

- RR-1073 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5739-5742), operator, verbatim: "1 yes". He said yes to raising the limit on its own small card, as a settings change plus a database migration, rehearsed on the test stack first, then dev on his typed GO. The number was to be measured and brought to him.
- RR-1074 (MORNING-DECISIONS.md:5744-5747), operator, verbatim: "1 yes 2 yes".
  - Item 1: the registry limit goes from 33.2 s to 37.5 s (the median of the seven warm measures, 34.07 s, plus 10%, rounded up to 0.1 s). Docs-only stays 25.3 s. A quiet-machine re-measure may lower the number, but may not raise it without asking him again.
  - Item 2: the same database job (task-539) also applies the waiting migration 334 on dev. It is rehearsed on the test stack first and runs on dev on his typed GO.
- RR-0477 (MORNING-DECISIONS.md:2496): "Keep anything with a database step or its own operator question on its own card."
- The seed text (scripts/seeds/logic_variables.json:9792): "a change is a reviewed seed + migration commit".
- Spec 137 §4 Rule 9: every DB job is rehearsed on the local test stack first, with the real commit hooks, then runs under the operator's go.

## 1. The number: 37.5 s (ruled, RR-1074 item 1)

### 1.1 The precedent

- The first pin (2026-10-18) used a 10% margin. The seed texts say "25.0 s x 1.10" for registry (27.5) and "23.0 s x 1.10" for docs-only (25.3) (logic_variables.json:9782, :9792).
- The 2026-11-20 re-pin used no margin: 33.19 s rounded up to 0.1 s gave 33.2 (124a appendix :515, :517). The operator first approved 32.1 s (MORNING-DECISIONS.md:1504), then confirmed 33.2 s (:1526).
- Files the 2026-11-20 re-pin changed:
  - Commit 0e5f82f00 (task-406): scripts/seeds/logic_variables.json, migrations/334_precommit_budget_registry_repin.sql, 124a (the :515 note), docs/reference/logic-variables-registry.md, docs/reference/maxbld-report-field-inventory.json and .md, and the task-406 card.
  - Commit b341e374b changed the same seven files and added the :517 note.
  - Commit 2542aa654 changed the hook, the evidence file and hooks-composition.infra.test.ts.
  - Commit 2fd17001d refreshed the scorecards.
  - Commit 4b32de544 added queue row INC1B-MIG334 (.cursor/MCBYLAWS-QUEUE.md:1360-1362).
- Migration 334's state:
  - On the test stack it was applied on 2026-11-24 under RR-0472 (MORNING-DECISIONS.md:2451, "migrate.js --only=322,323,324,325,334, each OK").
  - On dev it has never been applied. Every dev migrate log up to MB42-342/dev/c2-mig.out (2026-12-09) lists it as "HELD, not applied".
  - Its job has no dbjobs folder. This card copies the MF51-335 folder form for the job, and the INC1B-MIG334 row form for the record.

### 1.2 How the check reads the pin

Fast invariant #52 reads the seed file only, at every commit. The path is checkPrecommitBudget, then readBudgets, then gateVariable (scripts/analysis/gates/variables.cjs, SEED_REL_PATH = scripts/seeds/logic_variables.json). It compares the seed with the committed evidence file. The database row is admin-hidden, and no gate or hook reads it. The database is for seed-DB parity only (dbjobs/_common/seedcheck.cjs compares value and description).

### 1.3 The measures and method (from ~/Buildo-scratch/lanes-20261210/mctools538/)

- Counted: the seven warm runs.
  - Unchanged hook: B0-measure-2 34.09 and B0-measure-3 33.14.
  - Task-538 hook: measure-1.3e-2 to -6, at 34.85, 34.07, 33.83, 33.97 and 34.71.
  - The median is 34.07. Times 1.10 gives 37.477, rounded up to 37.5. That is above the highest run (34.85).
- Set aside: the two cold first runs, B0-measure (54.92) and measure-1.3e (39.04). A fresh worktree has no TypeScript build info: typecheck took 14.05 s against about 2.9 s warm.
- Docs-only warm runs are 22.62 to 23.61, inside 25.3, so that pin is unchanged.
- The runs were taken under load 4 to 8.4 (NEXT.md), so they are an honest upper range. The grounder found that no rule requires a quiet set first.
- A later quiet set may lower 37.5 only, and only on its own ask to the operator (RR-1074 item 1). It is not part of this card.

## 2. What changes (the Description's Files line is the list)

### 2.1 Commit 1 (the work)

**Seed** (logic_variables.json:9787-9796, tooling_precommit_budget_registry_s):
- default, min and max become 37.5.
- The description becomes, exactly: "McDonald's Airtight V3 EXT-1 part c (operator y 2026-10-18; Spec 124 R-EC, R-DJ (2)): the time budget (seconds) for the file-only stages of .husky/pre-commit on a registry-input commit (step-validate selects the whole registry), measured per stage on the Mac mini (25.0 s x 1.10 on 2026-10-18). Re-pinned from 27.5 to 33.2 on 2026-11-20 (migration 334): the fresh measurement registry_s 33.19 s rounded up to 0.1 s; the operator confirmed 33.2 s (MORNING-DECISIONS.md:1526). Re-pinned from 33.2 to 37.5 on 2026-12-NN (migration 344): the median of seven warm measures by precommit-budget.mjs --measure on 2026-12-10, 34.07 s, x 1.10, rounded up to 0.1 s; operator, RR-1073 \"1 yes\" and RR-1074 \"1 yes 2 yes\" (MORNING-DECISIONS.md:5741, :5746); a quiet re-measure may lower it, never raise it without asking him. Fast invariant #52 compares docs/reports/generated/precommit-budget.json against it. Pinned min = max = 37.5 (R-CV form): read file-only by scripts/analysis/gates/variables.mjs gateVariable(), never tunable from admin; a change is a reviewed seed + migration commit. CONSUMED by scripts/analysis/precommit-budget.mjs."
- The lane writes the commit date in place of NN. The docs-only entry (:9777-9786) is not touched.

**Migration 344**: migrations/344_precommit_budget_registry_remeasured.sql. It is claimed at ~/Buildo-scratch/ids/mig-344 (owner lane mctools539, task-539). It takes the 334 form:
- Header, line 1: "-- 344: tooling_precommit_budget_registry_s re-pinned from 33.2 to 37.5 seconds (claimed ids/mig-344; task-539, lane mctools539)."
- Header, history: one sentence each for 2026-11-20 (33.2, migration 334) and 2026-12-10 (the seven warm measures, the median 34.07 s x 1.10 rounded up to 0.1 s, cold runs set aside).
- Header, rulings: RR-1073 verbatim "1 yes" and RR-1074 verbatim "1 yes 2 yes", with their lines.
- Header, the job: "Written, not applied; rehearsed on the test stack first (MCINC-7); applied on dev with migration 334 by DB job TOOLS539-344 on the operator's typed GO (RR-1074 item 2)."
- Header, the SPEC LINK lines of 334.
- `-- UP`, then: `UPDATE logic_variables SET variable_value = 37.5, description = '<the seed description above, single quotes doubled>' WHERE variable_key = 'tooling_precommit_budget_registry_s';`
- `-- DOWN`, comment only: `-- UPDATE logic_variables SET variable_value = 33.2, description = '<the 334 description>' WHERE variable_key = 'tooling_precommit_budget_registry_s';`

**New test** src/tests/migration-344-precommit-budget.infra.test.ts. It reads text only, with no DB, in the form of migration-338-nearby-coa-reach.infra.test.ts. It checks:
- (a) the seed registry key has default = min = max = 37.5, type number, and admin.hidden internal;
- (b) the docs-only key is still 25.3/25.3/25.3;
- (c) the UP holds exactly one UPDATE, of that one key, with value 37.5 equal to the seed default and a description byte-identical to the seed; it has no INSERT, ALTER, DELETE or DROP, and names no other key;
- (d) the DOWN is comment-only;
- (e) RED plants on an in-memory copy: a wrong value, a drifted description, a second key, and an uncommented DOWN.

**124a dated note**: a same-line append at the end of 124a:517 (section 4). No 124a line moves.

**Generated outputs**:
- docs/reference/logic-variables-registry.md, from `node scripts/generate-logic-vars-docs.mjs`;
- docs/reference/maxbld-report-field-inventory.json and .md, from `node scripts/analysis/report-fields.mjs --write`.
- Both --checks run in the hook.

**The task file**: always allowed.

### 2.2 Commit 2 (generated, the precedents ee37b9e96, 187292f97, 282a58d58)

- The 29 reports that print `migrations count=325` are each regenerated alone with `node scripts/analysis/step-validate.mjs --step=<slug> --fast --write`. No --all, no database.
- Each output is saved and must show the data-validator refusing to connect, or not connecting.
- Expected numstat is 2/2 per report: row 1 goes 325 to 326, and the (registry) budget row 52 goes from "<= 33.2 s" to "<= 37.5 s".
- Row 52 is stripped from the staleness compare by stripRegistryRows in step-conformance.infra.test.ts. Only row 1 can turn red.
- The 20 other reports that print row 52 without count=325 are left, as the precedents left them.

### 2.3 Not on this card

- Nothing on task-538's Files line is on this card. That includes the evidence file, precommit-budget.mjs, both hook files and hooks-composition.infra.test.ts.
- The committed evidence is 33.19, under 37.5, so #52 stays green on the unchanged hook.
- The R-EC row (124a:840) is not edited. It sits in moved block §B24 (124a:206), which spec-split-check hash-locks.
- .cursor/MCBYLAWS-QUEUE.md is not on this card. It is on task-496's Files line. The orchestrator writes its two texts on the board (QUEUE-ROWS-539), and that is checked at this card's launch and at its fold.

## 3. Order with task-538

1. Before launch, the orchestrator places the two queue texts on the board, after checking task-496's lane state. It also sets the card fields. Then plan review, then the launch. mig-344 is already claimed.
2. Lane mctools539 makes commit 1 and commit 2, then runs the station suite on commit 2. Then come the rehearsal (section 5), the output review, the grounder, the close and the fold.
3. Lane mctools538 is building its commits 2 to 5 now. It lands its commit 1 (the hook) only after this card folds.
   - It first merges the named fold commit of task-539, which is allowed because the paths do not overlap (Spec 137 §7.4).
   - Then it re-measures the evidence.
   - In its commit 1 it re-pins the local `budgets` object in the R-EC describe of hooks-composition.infra.test.ts from 33.2 to 37.5. Otherwise its live budgetDecision case turns red against the new evidence.
   - The orchestrator sends this to that lane. It is not a board edit of task-538's card.
4. The dev run on his GO does not depend on step 3. Task-539 is DONE after it.

## 4. The 124a dated note (same-line append at the end of 124a:517)

" Dated note 2026-12-NN (M-246, prior text kept, amends R-EC (§B24) and the two 2026-11-20 notes above; task-539 TOOLS.BUDGET, lane mctools539; operator, `~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5741`, entry "## RR-1073 (2026-12-10)", put to him: "Decision for you: how should the lane get past the 33.2-second limit? 1. Raise the limit on its own small card. This is the plan's recommendation. It is a settings change plus a database migration, so it is rehearsed on the test stack first and then needs your typed GO on dev. The new number would be a measured one that I bring you. 2. Another route you name."; operator, verbatim: "1 yes"; and `MORNING-DECISIONS.md:5746`, entry "## RR-1074 (2026-12-10)", put to him: "1. May the commit hook's time limit go from 33.2 to 37.5 seconds? (37.5 is the middle of the seven warm measurements (34.07) plus 10%. The docs-only limit stays at 25.3. A quiet-machine re-measure could later lower the number but never raise it without asking you again.) 2. May the same database job also put the waiting 33.2 change (migration 334) on dev? (The reason: if it is left waiting, a later run of it would set the limit back to 33.2. The job is still rehearsed on the test stack first and still needs your typed GO on dev.)"; operator, verbatim: "1 yes 2 yes"): the registry-input budget `tooling_precommit_budget_registry_s` is re-pinned from 33.2 s to 37.5 s in the R-EB (b) form (seed `scripts/seeds/logic_variables.json` + migration 344, written not applied; DB job TOOLS539-344 applies 334 and then 344 on dev, rehearsed on the test stack first). Measure: `node scripts/analysis/precommit-budget.mjs --measure`, empty index, Mac mini, 2026-12-10, seven warm runs 33.14, 33.83, 33.97, 34.07, 34.09, 34.71, 34.85 s (two cold first runs, 54.92 and 39.04 s, set aside: no TypeScript build info in a new worktree); median 34.07 s x 1.10, the 2026-10-18 form of this budget, rounded up to 0.1 s. The 2026-11-20 pin had no margin, and the same hook measured 33.14 s and 34.09 s minutes apart. A quiet re-measure may lower 37.5 s, never raise it without asking him. The docs-only budget stays 25.3 s (warm runs 22.62 to 23.61 s)."

## 5. The database part: job TOOLS539-344 (MF51-335 folder form; the lane writes files only)

**Who does what**
- The lane writes ~/Buildo-scratch/dbjobs/TOOLS539-344/ (RUN.md, gen/j344.zsh with the pinned constants and their sources, gen/restore344.sql, build344.zsh). It runs no block.
- The orchestrator copies gen/ to _gen/, runs build344.zsh, pins blocks/BLOCKS.sha256 and records the digest in RUN.md.

**Pin**
- The lane's commit 2 sha, plus the blob shas of 334 and 344.
- Job tree ~/Buildo-wt-dbj-344 (detached at the pin). Hooks tree ~/Buildo-wt-dbj-344hk (kept).

**Blocks**
- **c1** (no write):
  - checks the pinned tree and both blobs, the host, the target (D-83 on dev) and that 267 is applied;
  - records APPLY_334=0|1 in the MB121-RECAP APPLY_339 form. The test stack is expected 0 (applied 2026-11-24, RR-0472) and dev 1;
  - takes a before-image of both budget rows (value and description);
  - copies the schema_migrations ledger;
  - takes SUITE.lock and the dblock;
  - records the fingerprint.
- **c2**: `migrate.js --only=334,344 --dry-run` when APPLY_334=1, else `--only=344`. The dry run must list exactly those. Then the real run from the pinned tree. --only skips the seed loader.
- **c3** (no write):
  - `seedcheck.cjs tooling_precommit_budget_registry_s`: value 37.5 and description equal to the seed;
  - the docs-only row byte-equal to the c1 before-image;
  - the ledger rows this job added carry the pinned checksums;
  - the fingerprint.
- **c4**: releases the locks.
- **r-release**: after a STOP before the first write.
- **r-restore**: updates both rows back to the c1 before-image, deletes the ledger rows this job added, and requires a fingerprint equal to c1's.

**Rehearsal** (the orchestrator, before the output review)
- `_common/rehearse.zsh` on the test stack: c1 to c3, then the real hooks in the hooks tree (step-validate --staged and gate.mjs --ci --base <merge-base>; GENSCHEMA=0), then r-restore.
- REHEARSAL.pass is written only when the restore fingerprint equals c1's.
- It starts only when dblock-teststack and SUITE.lock are empty. The restore returns the stack to the state MB121-RECAP pins (324 applied, last 343).
- The queue row must already be in the pinned tree, or gate --ci refuses with id-no-row.

**Dev** (the operator types this in his own terminal)
```
cd ~/Buildo-scratch/dbjobs/TOOLS539-344/blocks
export JOB_TARGET=dev GO='OPERATOR-GO TOOLS539-344'
zsh -f c1.zsh && zsh -f c2.zsh && zsh -f c3.zsh && zsh -f c4.zsh
```
RUN.md says that 334 is applied in the same job, under RR-1074 item 2.

## 6. Tests red first, and commits

- **Red 1**: stage the new test alone and attempt commit 1. The hook's related run must refuse it, because the seed holds 33.2 and migration 344 is missing. Save that as red-1.out. Then add the rest and commit through the real hooks.
- **Red 2**: after commit 1, `node scripts/analysis/step-validate.mjs --step=assert_schema --fast` prints count=326 against the committed 325. Save the diff as red-2.out. Then make commit 2.
- **Commit 1**:
  - Subject: `fix(124a_step_standard_policy_appendix): the commit hook registry time limit is re-pinned to the measured 37.5 s; seed and migration 344, written not applied (task-539)`.
  - Trailers:
    - `Task: task-539`
    - `Operator-Ruling: RR-1073 (MD:2026-12-10:5741, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5741, "1 yes")`
    - `Operator-Ruling: RR-1074 (MD:2026-12-10:5746, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5746, "1 yes 2 yes")`
  - The body names the budget rule in words.
- **Commit 2**:
  - Subject: `docs(124a_step_standard_policy_appendix): task-539 step report refresh after migration 344: 29 step reports, row 1 (325 -> 326) and the budget row, generated`.
  - Body line: `Spec-diff: generated step reports only, no spec rule text moves`.
  - Trailer: `Task: task-539`.
- **Diff size (GUESS)**:
  - Commit 1: 8 files, about +110/-8 lines, about 25,000 characters.
  - Commit 2: 29 files, 58/58 lines, about 25,000 characters.
  - Total about 50,000 characters, one review part.

## 7. Acceptance criteria

The card fields AC1 to AC7.

## 8. UNVERIFIED

- Dev's present value: 27.5 is inferred from 334 being HELD on dev. c1 records the real value.
- That 334 is still applied on the test stack. It was applied 2026-11-24 (RR-0472); c1 confirms it.
- That each of the 29 per-step --write runs moves exactly rows 1 and 52, with no database read.
- The load figures, which come from NEXT.md and not from the .out files.
- That rehearse.zsh accepts a job with no live-DB test list.
- That the Operator-Ruling trailer form of c67aebc19 passes policy-checks with two trailers.
- That no dev job has run two migrations in one --only. No precedent was found; selectOnly allows it.

## 9. Not built on this card (carried)

- The hooks-composition `budgets` re-pin and the evidence re-measure. Both are owed by lane mctools538 (section 3).
- A quiet re-measure. It may lower 37.5 only, on its own ask.
- The old row 52 line in the 20 other reports.
- The historical 25.3/27.5 evidence text at programme-items.json:390.
- The 27.5 fixture in the precommit-budget.mjs selfTest.
- DoD #8's stale cite 124a:988; the quote is at :992. This card moves no 124a line.
- The waiting cards task-505 (seed, registry) and task-132 (inventory). Their generated outputs are regenerated at fold, and their seed keys differ.
- Closing row INC1B-MIG334 after the dev run. That is the orchestrator's records step.

## Known traps
1: applies, sections 2.2 and 6: the migrations count (row 1 of 29 reports) moves only with commit 1's migration file and is re-pinned once in commit 2; no other commit of this card or task-538 moves it
2: applies, sections 2.1 and 2.2: logic-variables-registry.md (generate-logic-vars-docs.mjs), the inventory json and md (report-fields.mjs --write) and the 29 reports (step-validate --step --fast --write) are on the Files line; precommit-budget.json is not moved by this card
3: applies, section 6: the messages name the budget rule in words; no M-n, LC-n, R-XX, INV-n or BOOT-1 token in a subject or body
4: applies, sections 0 to 3: every cite re-read at cdd3afd10; files a running lane changes (hooks-composition test, precommit-budget.mjs and json, Spec 137, the queue file) are named by section, row or function, never by a line this card relies on
5: not applicable, no page-table key is added or removed and no response fixture, page golden or landing sample moves
6: not applicable, the only new file is a test under src/tests, which chk3 excludes; no client component glob is touched
7: applies, sections 2.2, 3 and 9: grep found the hooks-composition budgets object (green on the board; re-pinned by task-538), the scorecard staleness row 1 (commit 2) and the control-panel key list (unchanged)
8: applies, section 1.2: #52 reads the seed file only, at every commit; the dev row holds 37.5 only after the GO run, and until then holds what c1 records (27.5 inferred)
9: not applicable, no capture runs on this card and no golden member is carried over or rewritten by any writer
10: applies, card fields: the Files line is written once, in the Description, and the plan refers to it
11: applies, sections 5 and 6: red-<n>.out and REHEARSAL.pass are each written once, last; a second rehearsal keeps the first in a teststack-r1 folder, as MF51-335 did
12: not applicable, there is no UI change; the variable is admin.hidden internal and is shown on no page
13: applies, sections 2.1 and 4: the number 37.5 and its sources RR-1073 and RR-1074 are written verbatim; the only blank left is the commit date NN, filled by the lane
14: applies, section 9: the carried items (task-538's re-pin, the quiet re-measure, the 20 reports, programme-items text, the DoD cite, the INC1B-MIG334 close) are each in the plan or the not-built list
<!-- SECTION:PLAN:END -->
