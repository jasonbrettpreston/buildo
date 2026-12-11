---
id: TASK-539
title: >-
  TOOLS.BUDGET - the commit hook time limit is re-pinned to a measured number
  (RR-1073)
status: DONE
assignee:
  - '@lane-mctools539'
created_date: '2026-12-10T20:12:00Z'
updated_date: '2026-12-11T00:24:00Z'
labels:
  - LANE-RECORDS
milestone: m-3
dependencies: []
references:
  - docs/reports/reviews/task-539/GROUNDER-PLAN.md
  - docs/reports/reviews/task-539/TRIAGE-PLAN.md
  - docs/reports/reviews/task-539/seat-integration-1.md
  - docs/reports/reviews/task-539/seat-reality-check-1.md
  - docs/reports/reviews/task-539/seat-regression-1.md
  - compliance:step-132 docs/specs/01-pipeline/132_step_standard_handbook.md
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
  - >-
    compliance:ms-1 backlog/milestones/m-3 -
    increment-1·d-detached-house-+-shared-report-page-.md
  - docs/reports/lanes/2026-12-10/mctools539/REPORT.md
  - docs/reports/lanes/2026-12-10/mctools539/TRIAGE.md
  - docs/reports/lanes/2026-12-10/mctools539/GROUNDER.md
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

Files: scripts/seeds/logic_variables.json, migrations/344_precommit_budget_registry_remeasured.sql, src/tests/migration-344-precommit-budget.infra.test.ts, docs/specs/01-pipeline/124a_step_standard_policy_appendix.md, docs/reference/logic-variables-registry.md, docs/reference/maxbld-report-field-inventory.json, docs/reference/maxbld-report-field-inventory.md, docs/reports/2026-08-25-pilot1-assert-schema-assessment.md, docs/reports/2026-08-25-pilot2-load-ravines-assessment.md, docs/reports/2026-08-27-pilot3-link-massing-assessment.md, docs/reports/2026-08-28-pilot4-link-wsib-assessment.md, docs/reports/2026-08-29-pilot5-link-parcel-addresses-assessment.md, docs/reports/2026-08-29-pilot6-compute-centroids-assessment.md, docs/reports/2026-08-30-pilot7-link-parcels-assessment.md, docs/reports/2026-08-31-pilot8-refresh-snapshot-assessment.md, docs/reports/2026-09-04-pilot9-enrich-parcels-assessment.md, docs/reports/2026-09-11-batch1-i1-assert-global-coverage-assessment.md, docs/reports/2026-09-12-batch1-i2-assert-data-bounds-assessment.md, docs/reports/2026-09-14-batch1-i3-assert-engine-health-assessment.md, docs/reports/2026-09-16-batch2-i4-link-neighbourhoods-assessment.md, docs/reports/2026-09-16-batch2-i5-geocode-permits-assessment.md, docs/reports/2026-09-18-batch2-p1-1-assert-parcel-sanity-assessment.md, docs/reports/2026-09-18-batch2-p2-1-enrich-ravines-assessment.md, docs/reports/2026-09-20-batch2-p2-2-enrich-heritage-assessment.md, docs/reports/2026-09-21-batch2-p2-4-compute-parcel-cost-estimates-assessment.md, docs/reports/2026-09-23-batch2-p3-1-address-points-assessment.md, docs/reports/2026-09-24-batch2-p3-2-load-centreline-assessment.md, docs/reports/2026-09-24-batch2-p3-6-massing-assessment.md, docs/reports/2026-09-24-batch2-p3-7-parcels-assessment.md, docs/reports/2026-09-28-batch2-p3-8-neighbourhoods-assessment.md, docs/reports/2026-09-29-batch2-p3-5-load-wsib-assessment.md, docs/reports/2026-09-30-batch2-p3-10-enrich-centreline-assessment.md, docs/reports/2026-09-30-batch2-p3-4-load-heritage-assessment.md, docs/reports/2026-10-02-batch2-p3-3-load-zoning-assessment.md, docs/reports/2026-10-16-batch3-p1-2-load-bylaw-map-areas-assessment.md, docs/reports/2026-10-16-batch3-p1-3-link-parcel-abutments-assessment.md, src/tests/property/reno-best-fit.property.test.ts
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 The seed key tooling_precommit_budget_registry_s holds default = min = max = 37.5 (RR-1074 item 1). Its description names the seven warm measures (five on the task-538 hook), the two runs set aside with their reasons, the method (median 34.07 s x 1.10, rounded up to 0.1 s), RR-1073, RR-1074 and migration 344. The docs-only key stays 25.3.
- [x] #2 Migration 344 (mig-344) holds one UPDATE of that key, setting 37.5 and a description byte-identical to the seed, with a comment-only DOWN to 33.2. The new infra test locks this. It was red by a refused commit that staged the test alone (red-1.out), then green.
- [x] #3 The 124a note is appended on line 517 in the full dated-note form. It quotes both questions and his verbatim words, records the measures, the method and the headroom, and supersedes the 33.2 s pin-of-record sentence. No 124a line moves, and R-EC in §B24 is unchanged. The date is the same in the seed, the migration and the note.
- [x] #4 The generated outputs are regenerated by their generators, and their --checks pass in the hook. In the 29 reports, exactly rows 1 (325 to 326), 52 and 53 move, with no database read. Any other moved line stops the lane.
- [x] #5 #52 (precommit-budget.mjs --check) is green on the unchanged hook (33.19 s <= 37.5 s). No path on task-538's Files line is changed.
- [x] #6 Job TOOLS539-344 (pinned two-migration blocks) is rehearsed on the test stack with the real hooks before the output review. REHEARSAL.pass exists. The restore equals c1's own fingerprint on key, value, description and ledger, with 334 kept.
- [x] #7 On his typed GO in his own terminal (RR-1074 item 2), dev applies 334 and then 344. c3 shows the dev row equal to the seed, the docs-only row present and unchanged, and the ledger checksums equal to the pinned blobs.
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [x] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [x] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [x] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [x] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [x] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [x] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [x] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [x] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [x] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
# PLAN-539-v3: TOOLS.BUDGET. The commit hook time limit is re-pinned to the measured 37.5 s (RR-1073, RR-1074). Board HEAD cdd3afd10163a0890137d669c72942347d3bad9c.

Type fix. Lane mctools539, label LANE-RECORDS, milestone m-3, priority high. Lane folder: docs/reports/lanes/<date>/mctools539/. Every cite was re-read at cdd3afd10. v3 folds plan review round 1 (7 lens and 18 seat findings), as ruled by grounder Sonnet-Rule-G539 (GROUNDER-PLAN pass 1), on top of v2 (RR-1074 and the grounder's number hand-back).

Known traps: Spec 137 §7.6 sha256:dd765dcdab10

## 0. Rules and rulings

- RR-1073 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5739-5742). Operator, verbatim: "1 yes". He said yes to raising the limit on its own small card, as a settings change plus a database migration. It is rehearsed on the test stack first, then run on dev on his typed GO. The number is a measured one, brought to him.
- RR-1074 (MORNING-DECISIONS.md:5744-5747). Operator, verbatim: "1 yes 2 yes".
  - Item 1: the registry limit goes from 33.2 s to 37.5 s. Docs-only stays 25.3 s. A quiet-machine re-measure may lower the number, but may not raise it without asking him again.
  - Item 2: the same database job also applies the waiting migration 334 on dev. It is rehearsed on the test stack first, and dev runs on his typed GO.
- RR-0477 (MORNING-DECISIONS.md:2496): "Keep anything with a database step or its own operator question on its own card."
- The seed text (scripts/seeds/logic_variables.json:9792): "a change is a reviewed seed + migration commit".
- Spec 137 §4 Rule 9: every DB job is rehearsed on the local test stack first, with the real commit hooks, then runs under the operator's go.

## 1. The number: 37.5 s (ruled, RR-1074 item 1)

### 1.1 Precedent

- The 2026-10-18 pins used a 10% margin. The seed says "25.0 s x 1.10" (registry, 27.5) and "23.0 s x 1.10" (docs-only, 25.3), at logic_variables.json:9782 and :9792.
- The 2026-11-20 re-pin used no margin. registry_s 33.19 s was rounded up to 33.2 (124a appendix :515, :517). The operator first approved 32.1 s (MORNING-DECISIONS.md:1504), then confirmed 33.2 s (:1526).
- Files the 2026-11-20 re-pin changed:
  - Commit 0e5f82f00 (task-406): scripts/seeds/logic_variables.json, migrations/334_precommit_budget_registry_repin.sql, 124a (the :515 note), docs/reference/logic-variables-registry.md, docs/reference/maxbld-report-field-inventory.json and .md, and the task-406 card.
  - Commit b341e374b: the same seven files, plus the :517 note.
  - Commit 2542aa654: the hook, the evidence file and hooks-composition.infra.test.ts.
  - Commit 2fd17001d: the scorecard refresh.
  - Commit 4b32de544: queue row INC1B-MIG334 (.cursor/MCBYLAWS-QUEUE.md:1360-1362).
- Migration 334 was applied on the test stack on 2026-11-24 under RR-0472 (MORNING-DECISIONS.md:2451, "migrate.js --only=322,323,324,325,334, each OK").
- On dev, every migrate log up to MB42-342/dev/c2-mig.out (2026-12-09) lists 334 as "HELD, not applied".
- 334's job never had a dbjobs folder. This card copies the MF51-335 folder form and the INC1B-MIG334 row form.

### 1.2 How the check reads the pin

- Fast invariant #52 reads the seed file only, at every commit: checkPrecommitBudget, then readBudgets, then gateVariable (scripts/analysis/gates/variables.cjs, SEED_REL_PATH). It compares the pin with the committed evidence file.
- The database row is admin-hidden, and no gate reads it. It matters for seed-DB parity only (dbjobs/_common/seedcheck.cjs).

### 1.3 The measures (~/Buildo-scratch/lanes-20261210/mctools538/)

- Counted: the seven warm runs, 33.14, 33.83, 33.97, 34.07, 34.09, 34.71 and 34.85.
  - Two were on the board hook: B0-measure-2 (34.09) and B0-measure-3 (33.14).
  - Five were on task-538's hook, which adds no stage: measure-1.3e-2 to -6.
  - The median is 34.07. Times 1.10 that is 37.477, rounded up to 37.5. 37.5 is above the highest run.
- Set aside, each for its own reason:
  - 54.92 s (B0-measure) is a cold first run. There is no TypeScript build info, and typecheck took 14.05 s.
  - 39.04 s is a loaded warm run at load 8.4 (measure-1.3e; typecheck 3.91 s).
  - With it included, the median of eight is 34.08. 34.08 x 1.10 still rounds up to 37.5.
- The pin leaves about 4.3 s of headroom over the committed 33.19 s (13%). It is a ceiling on the hook's stage list, not the hook's real time.
- Docs-only: the warm runs are 22.62 to 23.61, so 25.3 is unchanged.
- No rule requires a quiet set first. A later quiet set may lower 37.5 only, on its own ask (RR-1074 item 1). It is not part of this card.

## 2. What changes (the Description's Files line is the list)

### 2.1 Commit 1

**Seed** (logic_variables.json:9787-9796, tooling_precommit_budget_registry_s): default, min and max become 37.5. The description becomes, exactly (D = the lane's commit date, YYYY-MM-DD):

"McDonald's Airtight V3 EXT-1 part c (operator y 2026-10-18; Spec 124 R-EC, R-DJ (2)): the time budget (seconds) for the file-only stages of .husky/pre-commit on a registry-input commit (step-validate selects the whole registry), measured per stage on the Mac mini (25.0 s x 1.10 on 2026-10-18). Re-pinned from 27.5 to 33.2 on 2026-11-20 (migration 334): the measurement 33.19 s rounded up to 0.1 s, confirmed by the operator (MORNING-DECISIONS.md:1526). Re-pinned from 33.2 to 37.5 on D (migration 344): the median of seven warm measures by precommit-budget.mjs --measure on 2026-12-10 (five on the task-538 hook, two on the board hook; a cold first run of 54.92 s and a run of 39.04 s at load 8.4 set aside), 34.07 s, x 1.10, rounded up to 0.1 s; operator, RR-1073 \"1 yes\" and RR-1074 \"1 yes 2 yes\" (MORNING-DECISIONS.md:5741, :5746); a quiet re-measure may lower it, never raise it without asking him. Fast invariant #52 compares docs/reports/generated/precommit-budget.json against it. Pinned min = max = 37.5 (R-CV form): read file-only by scripts/analysis/gates/variables.mjs gateVariable(), never tunable from admin; a change is a reviewed seed + migration commit. CONSUMED by scripts/analysis/precommit-budget.mjs."

- One sentence per re-pin. The cut from 334's longer history is on purpose.
- The lane writes the same real commit date in seed, migration and note. Test (c) compares bytes.
- The docs-only entry (:9777-9786) is not touched.

**Migration 344**: migrations/344_precommit_budget_registry_remeasured.sql. The id is claimed (~/Buildo-scratch/ids/mig-344, owner lane mctools539, task-539). It takes the 334 form:
- Header line 1: "-- 344: tooling_precommit_budget_registry_s re-pinned from 33.2 to 37.5 seconds (claimed ids/mig-344; task-539, lane mctools539)."
- Header: one sentence each for 2026-11-20 and D. The measures and set-aside reasons are as in 1.3. RR-1073 "1 yes" and RR-1074 "1 yes 2 yes" are quoted with their lines.
- Header: "Written, not applied; rehearsed on the test stack first (MCINC-7); applied on dev after migration 334 by DB job TOOLS539-344 on the operator's typed GO (RR-1074 item 2)."
- Header: the SPEC LINK lines of 334.
- `-- UP`: `UPDATE logic_variables SET variable_value = 37.5, description = '<the seed description, quotes doubled>' WHERE variable_key = 'tooling_precommit_budget_registry_s';`
- `-- DOWN`, comment only: `-- UPDATE logic_variables SET variable_value = 33.2, description = '<the 334 description>' WHERE variable_key = 'tooling_precommit_budget_registry_s';`

**New test** src/tests/migration-344-precommit-budget.infra.test.ts. It is text only, with no DB, in the form of migration-338-nearby-coa-reach.infra.test.ts. It checks:
- (a) the seed registry key is default = min = max = 37.5, type number, admin.hidden internal;
- (b) docs-only is still 25.3/25.3/25.3;
- (c) the UP is exactly one UPDATE, of that one key, with value 37.5 = the seed default and a description byte-identical to the seed; no INSERT, ALTER, DELETE or DROP; no other key;
- (d) the DOWN is comment-only;
- (e) RED plants on an in-memory copy: a wrong value, a drifted description, a second key, and an uncommented DOWN.

**124a dated note**: appended on the same line, at the end of 124a:517 (section 4). No 124a line moves.

**Generated outputs**:
- docs/reference/logic-variables-registry.md: `node scripts/generate-logic-vars-docs.mjs`.
- The inventory json and md: `node scripts/analysis/report-fields.mjs --write`.
- Both --checks run in the hook.

**The task file**: always allowed.

### 2.2 Commit 2 (generated; precedents ee37b9e96, 187292f97, 282a58d58)

- The 29 reports printing `migrations count=325` are each regenerated alone: `node scripts/analysis/step-validate.mjs --step=<slug> --fast --write`. No --all, no database. Each output is saved, and must show that the data-validator refused to connect or did not connect.
- Expected: rows 1, 52 and 53 move, three lines per report:
  - row 1: 325 to 326;
  - row 52: "<= 33.2 s" to "<= 37.5 s";
  - row 53: VARIABLE-EFFECT, 223 to 222 "take effect at cutover". This comes from a change already on the board since 282a58d58.
- If any other line moves, the lane stops, saves the diff in its lane folder and reports to the orchestrator. It does not commit it.
- Rows 52 and 53 are (registry) rows, which stripRegistryRows in step-conformance.infra.test.ts strips. Only row 1 can turn red.
- The 20 other reports that print row 52 are left as the precedents left them.

### 2.3 Not on this card

- Nothing on task-538's Files line, the evidence file included. The committed 33.19 is under 37.5, so #52 stays green on the unchanged hook.
- The R-EC row (124a:840). It sits in moved block §B24 (124a:206), which spec-split-check hash-locks.
- .cursor/MCBYLAWS-QUEUE.md. It is on task-496's Files line. Its two texts are the orchestrator's board step (section 3).

## 3. Order

1. Before the launch, the orchestrator commits the two queue texts (QUEUE-ROWS-539). They are committed on the board before the launch commit, with their dates filled (2026-12-10).
   - Subject: "docs(137_mcqueue): queue row TOOLS539-MIG344 for task-539 and a dated note on INC1B-MIG334, written before its lane launch".
   - Trailers: Task: task-539, and Operator-Ruling: RR-1073; RR-1074; RR-0690 decision 4.
   - The lane's tree then holds them with no merge. The rehearsal's gate --ci, and the push, need the lowercase "migration 344" line.
   - Task-496's branch touches no queue file today. This is checked again at the launch and at the fold.
2. Lane mctools539 makes commit 1, then commit 2. Commit 2 follows before any push. The station suite runs on commit 2. Then the rehearsal (section 5), the output review, the grounder, the close and the fold.
3. Lane mctools538 is building its commits 2 to 5 now. It lands its commit 1 (the hook) only after this card folds. On the fold, the orchestrator sends it this message, recorded as a dated card note applying RR-1074:
   - (1) Merge the named fold commit of task-539 first (Spec 137 §7.4: no shared path).
   - (2) Its stop rule and ceiling are now 37.5 s and 25.3 s (RR-1074). Its card says 33.2 in six places.
   - (3) Re-pin the local budgets object in the hooks-composition R-EC describe (line 399 at cdd3afd10) to 37.5, or have it read the seed. In that describe, the live case reads the seed and stays green. The case "a hook edited after the measurement" uses the local object, and turns red on a re-measure above 33.2.
   - (4) Re-measure warm, never as the first run in a worktree.
   - (5) Grep for 33.2 once more before its commit 1.
4. The dev run on his GO does not wait for step 3. Task-539 is DONE after the dev run.

## 4. The 124a dated note (appended on the same line, at the end of 124a:517; D = the lane's commit date)

" Dated note D (M-246, prior text kept, amends R-EC (§B24) and the two 2026-11-20 notes above; task-539 TOOLS.BUDGET, lane mctools539; operator, `~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5741`, entry "## RR-1073 (2026-12-10)", put to him: "Decision for you: how should the lane get past the 33.2-second limit? 1. Raise the limit on its own small card. This is the plan's recommendation. It is a settings change plus a database migration, so it is rehearsed on the test stack first and then needs your typed GO on dev. The new number would be a measured one that I bring you. 2. Another route you name."; operator, verbatim: "1 yes"; and `MORNING-DECISIONS.md:5746`, entry "## RR-1074 (2026-12-10)", put to him: "1. May the commit hook's time limit go from 33.2 to 37.5 seconds? (37.5 is the middle of the seven warm measurements (34.07) plus 10%. The docs-only limit stays at 25.3. A quiet-machine re-measure could later lower the number but never raise it without asking you again.) 2. May the same database job also put the waiting 33.2 change (migration 334) on dev? (The reason: if it is left waiting, a later run of it would set the limit back to 33.2. The job is still rehearsed on the test stack first and still needs your typed GO on dev.)"; operator, verbatim: "1 yes 2 yes"): the registry-input budget `tooling_precommit_budget_registry_s` is re-pinned from 33.2 s to 37.5 s in the R-EB (b) form (seed `scripts/seeds/logic_variables.json` + migration 344, written not applied; DB job TOOLS539-344 applies 334 and then 344 on dev, rehearsed on the test stack first), and this note supersedes the sentence "The pin of record is 33.2 s on that confirmation." above. Measure: `node scripts/analysis/precommit-budget.mjs --measure`, empty index, Mac mini, 2026-12-10, seven warm runs 33.14, 33.83, 33.97, 34.07, 34.09, 34.71, 34.85 s (five on the task-538 hook, two on the board hook); a cold first run (54.92 s, no TypeScript build info) and a run at load 8.4 (39.04 s) set aside; median 34.07 s x 1.10, the 2026-10-18 form of this budget, rounded up to 0.1 s. The 2026-11-20 pin had no margin, and the same hook measured 33.14 s and 34.09 s minutes apart. 37.5 s leaves 4.3 s (13 %) over the committed evidence (33.19 s): it bounds the hook's stage list, it is not the hook's real time. A quiet re-measure may lower 37.5 s, never raise it without asking him. The docs-only budget stays 25.3 s (warm runs 22.62 to 23.61 s)."

## 5. Database job TOOLS539-344 (MF51-335 folder form; the lane writes files only)

**The lane writes ~/Buildo-scratch/dbjobs/TOOLS539-344/** and runs no block. The shared _common blocks handle one migration only, so the lane writes:
- new c1, c2, c3, tree_ok and rehearse copies, for two migrations, in gen/ (c1-344.zsh, c2-344.zsh, c3-344.zsh, common344.zsh with tree_ok, rehearse344.zsh);
- gen/j344.zsh: two blobs and two shas, each with its source;
- gen/snap344.sql and gen/restore344.sql;
- RUN.md and build344.zsh.

**The orchestrator** copies gen/ to _gen/, runs build344.zsh and pins every block, the two .sql files included, in blocks/BLOCKS.sha256. The rehearsal runs those pinned blocks.

**Pin**: the lane's commit 2 sha and the two blob shas. Job tree ~/Buildo-wt-dbj-344; hooks tree ~/Buildo-wt-dbj-344hk (kept).

**c1** (no write):
- checks the tree (tree_ok), both blobs, the host, the target (D-83 on dev) and that 267 is applied;
- records APPLY_334=0|1: 0 on the test stack (applied 2026-11-24, RR-0472), 1 on dev;
- records the rowcount of both keys;
- runs snap344.sql (the fingerprint);
- copies the ledger;
- takes SUITE.lock and the dblock.

**snap344.sql** hashes key, value and description only, never updated_at. A BEFORE UPDATE trigger moves updated_at (migrations/100_updated_at_triggers.sql:40). It hashes them for both budget rows, plus the ledger rows of 334 and 344 (filename and checksum).

**c2**:
- `migrate.js --only=334,344 --dry-run` when APPLY_334=1, else `--only=344`.
- It checks the dry run by the run list only: the list must be exactly 334 then 344, or exactly 344. The HELD list is not empty on dev (279, 288, 291 and others) and is not checked.
- Then the real run from the pinned tree.
- It writes run/c2.done only after the real run exits 0.

**c3** (no write):
- refuses unless run/c2.done exists for this run, so a re-run after a failed c2 never reads "344 already recorded" as success;
- `seedcheck.cjs tooling_precommit_budget_registry_s`: 37.5 and the seed description;
- the docs-only row's key, value and description are equal to c1's;
- c3 fails if the docs-only row is missing;
- the ledger rows this job added carry the pinned checksums.

**c4**: the shared release.

**On a STOP**: RUN.md carries the precedent's STOP line (MF51-335/RUN.md): r-release before the first write, r-restore after c2 started. The lock is kept until then.

**r-restore** runs restore344.sql:
- It restores only the registry row's value and description to c1's before-image. It never touches the docs-only row.
- restore344.sql names the ledger rows it deletes: always 344's, and 334's only when c1 recorded APPLY_334=1.
- It then requires snap344.sql to equal c1's.

**RUN.md also states**:
- The restore is exact for key, value, description and ledger. updated_at on that row moves.
- The test stack already holds 334, so the rehearsal exercises 344 alone. The two-migration path is proved only by the dev c2 dry run, a no-write step.

**Rehearsal** (the orchestrator, before the output review): the pinned rehearse copy on the test stack runs c1 to c3, then the real hooks in the hooks tree (step-validate --staged and gate.mjs --ci --base <merge-base>; GENSCHEMA=0), then r-restore.
- r-restore returns the test stack to c1's own fingerprint: 334 stays applied and only 344's ledger row is deleted.
- REHEARSAL.pass is written only on that equality.
- It starts only when dblock-teststack and SUITE.lock are empty.

**Dev** (the operator types this in his own terminal):
```
cd ~/Buildo-scratch/dbjobs/TOOLS539-344/blocks
export JOB_TARGET=dev GO='OPERATOR-GO TOOLS539-344'
zsh -f c1.zsh && zsh -f c2.zsh && zsh -f c3.zsh && zsh -f c4.zsh
```

## 6. Tests red first, and commits

- **Red 1**: stage only the new test. The seed, 124a and the migration stay untouched in the worktree, because the related run reads the worktree. Attempt commit 1. The refusal names that test (red-1.out). Then add the rest and commit through the real hooks.
- **Red 2**: after commit 1, `node scripts/analysis/step-validate.mjs --step=assert_schema --fast` prints count=326 against the committed 325. Save the diff as red-2.out.
- **Commit 1**:
  - Subject: `fix(124a_step_standard_policy_appendix): the commit hook registry time limit is re-pinned to the measured 37.5 s; seed and migration 344, written not applied (task-539)`.
  - Trailers:
    - `Task: task-539`
    - `Operator-Ruling: RR-1073 (MD:2026-12-10:5741, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5741, "1 yes")`
    - `Operator-Ruling: RR-1074 (MD:2026-12-10:5746, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5746, "1 yes 2 yes")`
  - The body names the budget rule in words.
- **Commit 2**:
  - Subject: `docs(124a_step_standard_policy_appendix): task-539 step report refresh after migration 344: 29 step reports, rows 1, 52, 53, generated`.
  - Body line: Spec-diff: N-A generated step reports only, no spec rule text moves.
  - Trailer: `Task: task-539`.
- **Diff size (GUESS)**: commit 1 is 8 files, about +110/-8 lines, about 25,000 characters. Commit 2 is 29 files, 87/87 lines, about 35,000 characters. The total is about 60,000 characters, one review part.

## 7. Acceptance criteria

The card fields AC1 to AC7.

## 8. UNVERIFIED

- Dev's present value. 27.5 is inferred; c1 records it.
- That 334 is still applied on the test stack. c1 confirms it.
- Rows 22, 36 and 39, and any row other than 1, 52 and 53, moving in the 29 reports. The stop rule in 2.2 covers this.
- That the pre-push gate refuses a stale row 1.
- That queueCheck accepts the "McIncrement · tooling" row heading.
- That the lane's two-migration c4 passes the ledger checks.
- That two Operator-Ruling trailers pass policy-checks.
- The load figures. They come from NEXT.md, apart from the typecheck times read in the .out files.

## 9. Not built on this card (carried)

- Lane mctools538's items (section 3, the message).
- A quiet re-measure, which may only lower 37.5.
- The old row 52 line in the 20 other reports.
- The historical evidence text at programme-items.json:390.
- The 27.5 fixture in the precommit-budget.mjs selfTest.
- DoD #8's stale cite 124a:988 (the quote is at :992; no 124a line moves).
- The overlap with the waiting cards task-505 and task-132. The fold regenerates the generated outputs, and the seed keys differ.
- Closing row INC1B-MIG334 after the dev run (the orchestrator's records step).
- A time-out in c2. The ruling did not name one (plan-error-paths#4, rejected).

## Known traps
1: applies, sections 2.2 and 6: the migrations count (row 1 of 29 reports) moves only with commit 1's migration file and is re-pinned once in commit 2; no other commit of this card or task-538 moves it
2: applies, sections 2.1 and 2.2: logic-variables-registry.md (generate-logic-vars-docs.mjs), the inventory json and md (report-fields.mjs --write) and the 29 reports (step-validate --step --fast --write) are on the Files line; precommit-budget.json is not moved by this card
3: applies, section 6: messages name the budget rule in words; no M-n, LC-n, R-XX, INV-n or BOOT-1 token in a subject or body
4: applies, sections 0 to 3: every cite re-read at cdd3afd10; files a running lane changes are named by section, row or function, except the one line given to lane mctools538 for its own file
5: not applicable, no page-table key is added or removed and no response fixture, page golden or landing sample moves
6: not applicable, the only new file is a test under src/tests, which chk3 excludes; no client component glob is touched
7: applies, sections 2.2 and 3: grep found the hooks-composition budgets object (re-pinned by task-538), the scorecard staleness row 1 (commit 2) and the control-panel key list (unchanged)
8: applies, section 1.2: #52 reads the seed file only, at every commit; the dev row holds 37.5 only after the GO run, and until then holds what c1 records
9: not applicable, no capture runs on this card and no golden member is carried over or rewritten by any writer
10: applies, card fields: the Files line is written once, in the Description, and the plan refers to it
11: applies, sections 5 and 6: red-n.out, run/c2.done and REHEARSAL.pass are each written once, last; a second rehearsal keeps the first in a teststack-r1 folder, as MF51-335 did
12: not applicable, there is no UI change; the variable is admin.hidden internal and is shown on no page
13: applies, sections 2.1 and 4: 37.5, RR-1073 and RR-1074 are written verbatim; the only blank left is the lane's commit date D
14: applies, section 9: the carried items are each in the plan or the not-built list

Plan review round 1: 17 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-539/GROUNDER-PLAN.md; triage docs/reports/reviews/task-539/TRIAGE-PLAN.md
plan-error-paths#3 MED folded restore344.sql names
plan-error-paths#5 MED folded r-restore returns th
integration#2 MED folded stop rule and ceilin
integration#3 MED folded by the run list only
reality-check#1 HIGH folded description only, ne
reality-check#2 HIGH folded the rehearsal exerci
reality-check#3 MED folded 39.04 s is a loaded
regression#1 HIGH folded rows 1, 52 and 53 mo
regression#2 MED folded warm, never as the f
regression#3 MED folded stage only the new t
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-12-10 taken on the board at lane launch (lane mctools539, worktree /Users/brettpreston_macmini/Buildo-wt-mctools539, branch wf2/mctools539), RR-0240

2026-12-10 build: red 1 attempt, the new test src/tests/migration-344-precommit-budget.infra.test.ts staged alone with the task file (seed, migration and 124a untouched in the worktree).

2026-12-10 build: red 1 refused (red-1.out: 7 failed, 1 passed, ENOENT on migration 344); commit 1 adds the seed re-pin, migration 344, the 124a note on line 517 and the regenerated registry doc and inventory.

2026-12-10 build: commit 1 a6c1b482a landed through the real hooks (green-1.out: 8/8 related tests). Red 2 (red-2.out): step-validate --step=assert_schema --fast prints count=326 against the committed 325. Commit 2 regenerates the 29 step reports one at a time (--step --fast --write, no database); each moved exactly rows 1, 52 and 53 (numstat 3/3 each, 87/87 in all).

2026-12-10 lane mctools539 session 2, Files line: src/tests/property/reno-best-fit.property.test.ts is added to the single Files line (nothing else in the body changes), by RR-1079 item 1 (operator, verbatim: '1 yes'; ruled: the test line is changed on task-539, test only) and the orchestrator decision logged under it (MORNING-DECISIONS.md, RR-1079, 'Orchestrator decision under item 1 (not a ruling)': the lane adds the path through the backlog CLI with a dated note, the task-480/485 form). The station on 58715c9e3 failed that test at line 75 (fail file ~/Buildo-scratch/push-station/fail/58715c9e309aea2ef95ee73c9afc534b154d80d8.fail); grounder Sonnet-Station-G539 ruled it a test defect: both sides are rounded to four decimals independently and the limit is exactly one step (1e-4), no engine defect. The hook's refusal form for an edit off the line is: 'check-task-files: src/tests/property/reno-best-fit.property.test.ts is outside the Files: line of task-539 (Files: ...). Declare it on the task or move it to its own task.' (scripts/hooks/check-task-files.mjs:72). Only the line-75 limit moves, 1e-4 -> 2e-4; no code change (RR-1056).

2026-12-10 output review round 1 (lane mctools539): after STATION PASS on 0896dd976 (the last work commit), the whole-range diff (check-lane-close.mjs --review-diff task-539: 108,801 characters, 37 paths) went through lens-input in two parts cut at file boundaries; the review tool ran once per part with lens-code-review.md, --context docs/reports/reviews/task-539/context-r3.md (written by backlog-brief for this round) and the five sections. 10 findings (HIGH 1, MED 3, LOW 4, NIT 2) in docs/reports/lanes/2026-12-10/mctools539/FINDINGS.md; part 1 VERDICT PASS (two REJECT lines, not counted by the findings list), part 2 VERDICT FAIL. None triaged or folded: grounder owed (RR-0359). The database job TOOLS539-344 rehearsal file ~/Buildo-scratch/dbjobs/TOOLS539-344/REHEARSAL.pass reads rehearsed_at=2026-12-10T22:10:04Z, hooks_rc=0, restore=PASS fingerprint_equal_c1=yes, apply_334=0, origin_tip=58715c9e3; the dev run is the operator's, on his typed GO.

2026-12-10 review round 1 fix (lane mctools539), test only, on the grounder Sonnet-Out-G539 folds 1 and 2: src/tests/migration-344-precommit-budget.infra.test.ts gains two RED plants, the DOWN marker line removed (expects 'no -- DOWN section', out-code-review-p2#1) and the DOWN value 33.2 replaced by 99 (expects 'the DOWN does not restore 33.2', out-code-review-p2#2), and the two checks in migrationProblems after the existing DOWN comment check, so no line the grounder cites moves. Red first: a commit attempt with only the test and this card staged, before the checks, is refused by the related run on the two new plants (red-fix.out in the lane folder). Migration 344, the seed and every non-test file are unchanged, so the job pin 58715c9e3 and the rehearsal stand.

2026-12-10 review round 1 fix, layout (lane mctools539), test only: f431bd568 put the two new checks on two lines, which moved the plant line 59 that GROUNDER.md cites for out-code-review-p2#3 to line 61 (check-lane-close.mjs --outcomes: the quote is not on src/tests/migration-344-precommit-budget.infra.test.ts:59). The two checks now share one line and the blank line before describe is dropped, so every cited line (20, 31, 35, 37, 38, 59) is back at its number; the checks, the plants and the messages are unchanged. --outcomes with the file staged: checked 6 ids, no refusal. The station runs again on this commit.

2026-12-10 station (lane mctools539): STATION PASS on bdaa6be18, the last work commit after the round 1 fix (run bdaa6be18-20261210-174444; typecheck, mobile-typecheck, mobile-tests and the suite rc=0); it also passed on f431bd568 (run f431bd568-20261210-173122). The pass file is copied into the lane folder as STATION.pass and TRIAGE.md gains the outcome lines out-code-review-p2#1 and p2#2 fixed:f431bd568. The fix touched test files only, so no round 2 runs (task-470 form). check-lane-close.mjs --outcomes: checked 6 ids, no refusal.

Dated note 2026-12-10 (orchestrator, records step after the dev run; form ruled by grounder Sonnet-Rec-G539, a reading, not an operator ruling; operator RR-1081 item 2, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5800, verbatim "1 and 2 done"). AC#7 and DoD#7, the evidence: the operator ran DB job TOOLS539-344 on dev himself on his own typed GO at 19:11 on 2026-12-10 (~/Buildo-scratch/dbjobs/TOOLS539-344/dev/job.log): c2 PASS "--only=334,344 applied (APPLY_334=1)"; "registry_value = 37.5 (want 37.5)"; mig_recorded_344 = 1 and mig_recorded_334 = 1; both ledger checksums equal to the pinned blobs (334 61cde1e6cc03879c8e77f9869ab82b3d54512bfae180578e8b690a3b8296abe6; 344 2a3d1e93c2d5abaa36b4a4d3536677a8cd5bc2279066d9b1b81ab873f25d28fe); "seedcheck: 1/1 keys equal the seed"; "docs-only row equal to c1's"; "c3 PASS: the post state matches"; job closed 19:11:56. The work: commits a6c1b482a (seed, migration 344 and its test), 58715c9e3 (the 29 step reports; the job pin), 0896dd976 (the one test line, RR-1079 item 1), f431bd568 and bdaa6be18 (review round 1, test only); station PASS on bdaa6be18 (docs/reports/lanes/2026-12-10/mctools539/STATION.pass); lane close 9532c693d; fold f4f4cf48c; test src/tests/migration-344-precommit-budget.infra.test.ts; test-stack rehearsal ~/Buildo-scratch/dbjobs/TOOLS539-344/REHEARSAL.pass. Queue rows INC1B-MIG334 and TOOLS539-MIG344 set DONE at bd0c63bc9. DoD#9, the principles (.cursor/MCBYLAWS-QUEUE.md:104 "Each task names the ones it serves"; the orchestrator's reading, as task-97's note of 2026-12-09 did): task-539 serves ACCURATE (the limit is a measured number: the median of seven warm measures, 34.07 s x 1.10, rounded up to 0.1 s, RR-1074) and OBSERVABLE (the limit is a registry key the commit check reads, with its measures named in the key's description and the dev row equal to the seed). Plan section 3 step 3: the five-point message went to lane mctools538 on the fold (2026-12-10, 18:23); the lane recorded it as a dated note on its own card (task-538) and merged the named fold commit f4f4cf48c at b4fe377aa.

Dated note 2026-12-10 (orchestrator, records only): DONE. The card's plan, section 3 item 4: "Task-539 is DONE after the dev run." The dev run passed at 19:11:56 on 2026-12-10 on the operator's own typed GO (RR-1081 item 2); the evidence is in the note above (boxes ticked at 2026-12-10 before this status move).
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
task-539 (TOOLS.BUDGET), lane mctools539. Commit 1 a6c1b482a: the registry-input budget tooling_precommit_budget_registry_s re-pinned from 33.2 s to 37.5 s (RR-1073 "1 yes", RR-1074 "1 yes 2 yes") in the seed (default = min = max = 37.5) and migration 344 (one UPDATE of that key, description byte-identical to the seed, comment-only DOWN to 33.2), the infra test (red-1.out, then green), the 124a dated note on line 517, the registry doc and the inventory regenerated; the docs-only budget stays 25.3 s. Commit 2 58715c9e3: the 29 step reports regenerated (rows 1, 52 and 53 only); the job pin (migration 344 sha256 2a3d1e93). Commit 3 0896dd976: the best-fit property test tolerance (RR-1079 item 1). DB job TOOLS539-344 rehearsed on the test stack with the real hooks (~/Buildo-scratch/dbjobs/TOOLS539-344/REHEARSAL.pass: c1 c2 c3 rc=0, restore PASS equal to c1, 334 kept). Round 1 fix f431bd568 and layout bdaa6be18, test only; STATION PASS on bdaa6be18 (STATION.pass). Status BUILT: the dev run of 334 then 344 is the operator's, on his typed GO (RR-1074 item 2); the plan says the fold does not wait for it and the card is DONE only after it (AC 7 open).

Review round 1: 2 fixed, 0 task, 0 ruling, 0 wontfix, 4 pile; grounder docs/reports/lanes/2026-12-10/mctools539/GROUNDER.md; triage docs/reports/lanes/2026-12-10/mctools539/TRIAGE.md
out-code-review-p2#1 MED fixed f431bd568
out-code-review-p2#2 MED fixed f431bd568
<!-- SECTION:FINAL_SUMMARY:END -->
