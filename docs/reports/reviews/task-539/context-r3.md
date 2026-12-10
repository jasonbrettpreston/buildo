# Review context for task-539 (no plan id) written 2026-12-10 by backlog-brief.mjs (round 3)

## Task
task-539 TOOLS.BUDGET - the commit hook time limit is re-pinned to a measured number (RR-1073)
status: RUNNING · milestone: m-3 · assignee: @lane-mctools539 · labels: LANE-RECORDS

## Description
Why: on 2026-12-10 lane mctools538 (task-538) stopped at its commit 1 under its plan's stop rule: the commit hook's registry time measures about 33.8 to 34.9 s on this host against the pinned 33.2 s (124a appendix :515, :517, row R-EC :840; migration 334), so a change to the hook text cannot land. The unchanged hook measured 34.09 and 33.14 (lane files in ~/Buildo-scratch/lanes-20261210/mctools538/: B0-measure*.out, measure-1.3e*.out). The evidence of 2026-11-20 read 33.19.

What: re-pin the registry budget (and the docs-only budget only if its measure asks for it) to a measured number, as a settings seed plus a database migration, the same form as the re-pin of 2026-11-20 (migration 334). The job is rehearsed on the test stack first, then run on dev on the operator's own typed GO (RR-0477: a database step on its own card).

Ruling: RR-1073 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md), operator, verbatim: "1 yes" (yes to: raise the limit on its own small card; the new number is a measured one, brought to him). The number is ruled by RR-1074, operator, verbatim: "1 yes 2 yes": 37.5 s (the median of seven warm measures, 34.07 s, plus 10%, rounded up to 0.1 s); docs-only stays 25.3 s; the same database job also applies the waiting migration 334 on dev.

Order: task-538 waits on this card for its commit 1. The plan is PLAN-539-v2; it is reviewed before any lane.

Files: scripts/seeds/logic_variables.json, migrations/344_precommit_budget_registry_remeasured.sql, src/tests/migration-344-precommit-budget.infra.test.ts, docs/specs/01-pipeline/124a_step_standard_policy_appendix.md, docs/reference/logic-variables-registry.md, docs/reference/maxbld-report-field-inventory.json, docs/reference/maxbld-report-field-inventory.md, docs/reports/2026-08-25-pilot1-assert-schema-assessment.md, docs/reports/2026-08-25-pilot2-load-ravines-assessment.md, docs/reports/2026-08-27-pilot3-link-massing-assessment.md, docs/reports/2026-08-28-pilot4-link-wsib-assessment.md, docs/reports/2026-08-29-pilot5-link-parcel-addresses-assessment.md, docs/reports/2026-08-29-pilot6-compute-centroids-assessment.md, docs/reports/2026-08-30-pilot7-link-parcels-assessment.md, docs/reports/2026-08-31-pilot8-refresh-snapshot-assessment.md, docs/reports/2026-09-04-pilot9-enrich-parcels-assessment.md, docs/reports/2026-09-11-batch1-i1-assert-global-coverage-assessment.md, docs/reports/2026-09-12-batch1-i2-assert-data-bounds-assessment.md, docs/reports/2026-09-14-batch1-i3-assert-engine-health-assessment.md, docs/reports/2026-09-16-batch2-i4-link-neighbourhoods-assessment.md, docs/reports/2026-09-16-batch2-i5-geocode-permits-assessment.md, docs/reports/2026-09-18-batch2-p1-1-assert-parcel-sanity-assessment.md, docs/reports/2026-09-18-batch2-p2-1-enrich-ravines-assessment.md, docs/reports/2026-09-20-batch2-p2-2-enrich-heritage-assessment.md, docs/reports/2026-09-21-batch2-p2-4-compute-parcel-cost-estimates-assessment.md, docs/reports/2026-09-23-batch2-p3-1-address-points-assessment.md, docs/reports/2026-09-24-batch2-p3-2-load-centreline-assessment.md, docs/reports/2026-09-24-batch2-p3-6-massing-assessment.md, docs/reports/2026-09-24-batch2-p3-7-parcels-assessment.md, docs/reports/2026-09-28-batch2-p3-8-neighbourhoods-assessment.md, docs/reports/2026-09-29-batch2-p3-5-load-wsib-assessment.md, docs/reports/2026-09-30-batch2-p3-10-enrich-centreline-assessment.md, docs/reports/2026-09-30-batch2-p3-4-load-heritage-assessment.md, docs/reports/2026-10-02-batch2-p3-3-load-zoning-assessment.md, docs/reports/2026-10-16-batch3-p1-2-load-bylaw-map-areas-assessment.md, docs/reports/2026-10-16-batch3-p1-3-link-parcel-abutments-assessment.md, src/tests/property/reno-best-fit.property.test.ts

## Acceptance criteria
- #1 The seed key tooling_precommit_budget_registry_s holds default = min = max = 37.5 (RR-1074 item 1). Its description names the seven warm measures (five on the task-538 hook), the two runs set aside with their reasons, the method (median 34.07 s x 1.10, rounded up to 0.1 s), RR-1073, RR-1074 and migration 344. The docs-only key stays 25.3.
- #2 Migration 344 (mig-344) holds one UPDATE of that key, setting 37.5 and a description byte-identical to the seed, with a comment-only DOWN to 33.2. The new infra test locks this. It was red by a refused commit that staged the test alone (red-1.out), then green.
- #3 The 124a note is appended on line 517 in the full dated-note form. It quotes both questions and his verbatim words, records the measures, the method and the headroom, and supersedes the 33.2 s pin-of-record sentence. No 124a line moves, and R-EC in §B24 is unchanged. The date is the same in the seed, the migration and the note.
- #4 The generated outputs are regenerated by their generators, and their --checks pass in the hook. In the 29 reports, exactly rows 1 (325 to 326), 52 and 53 move, with no database read. Any other moved line stops the lane.
- #5 #52 (precommit-budget.mjs --check) is green on the unchanged hook (33.19 s <= 37.5 s). No path on task-538's Files line is changed.
- #6 Job TOOLS539-344 (pinned two-migration blocks) is rehearsed on the test stack with the real hooks before the output review. REHEARSAL.pass exists. The restore equals c1's own fingerprint on key, value, description and ledger, with 334 kept.
- #7 On his typed GO in his own terminal (RR-1074 item 2), dev applies 334 and then 344. c3 shows the dev row equal to the seed, the docs-only row present and unchanged, and the ledger checksums equal to the pinned blobs.

## Implementation Plan
#### PLAN-539-v3: TOOLS.BUDGET. The commit hook time limit is re-pinned to the measured 37.5 s (RR-1073, RR-1074). Board HEAD cdd3afd10163a0890137d669c72942347d3bad9c.

Type fix. Lane mctools539, label LANE-RECORDS, milestone m-3, priority high. Lane folder: docs/reports/lanes/<date>/mctools539/. Every cite was re-read at cdd3afd10. v3 folds plan review round 1 (7 lens and 18 seat findings), as ruled by grounder Sonnet-Rule-G539 (GROUNDER-PLAN pass 1), on top of v2 (RR-1074 and the grounder's number hand-back).

Known traps: Spec 137 §7.6 sha256:dd765dcdab10

#### 0. Rules and rulings

- RR-1073 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5739-5742). Operator, verbatim: "1 yes". He said yes to raising the limit on its own small card, as a settings change plus a database migration. It is rehearsed on the test stack first, then run on dev on his typed GO. The number is a measured one, brought to him.
- RR-1074 (MORNING-DECISIONS.md:5744-5747). Operator, verbatim: "1 yes 2 yes".
  - Item 1: the registry limit goes from 33.2 s to 37.5 s. Docs-only stays 25.3 s. A quiet-machine re-measure may lower the number, but may not raise it without asking him again.
  - Item 2: the same database job also applies the waiting migration 334 on dev. It is rehearsed on the test stack first, and dev runs on his typed GO.
- RR-0477 (MORNING-DECISIONS.md:2496): "Keep anything with a database step or its own operator question on its own card."
- The seed text (scripts/seeds/logic_variables.json:9792): "a change is a reviewed seed + migration commit".
- Spec 137 §4 Rule 9: every DB job is rehearsed on the local test stack first, with the real commit hooks, then runs under the operator's go.

#### 1. The number: 37.5 s (ruled, RR-1074 item 1)

#### 1.1 Precedent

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

#### 1.2 How the check reads the pin

- Fast invariant #52 reads the seed file only, at every commit: checkPrecommitBudget, then readBudgets, then gateVariable (scripts/analysis/gates/variables.cjs, SEED_REL_PATH). It compares the pin with the committed evidence file.
- The database row is admin-hidden, and no gate reads it. It matters for seed-DB parity only (dbjobs/_common/seedcheck.cjs).

#### 1.3 The measures (~/Buildo-scratch/lanes-20261210/mctools538/)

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

#### 2. What changes (the Description's Files line is the list)

#### 2.1 Commit 1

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

#### 2.2 Commit 2 (generated; precedents ee37b9e96, 187292f97, 282a58d58)

- The 29 reports printing `migrations count=325` are each regenerated alone: `node scripts/analysis/step-validate.mjs --step=<slug> --fast --write`. No --all, no database. Each output is saved, and must show that the data-validator refused to connect or did not connect.
- Expected: rows 1, 52 and 53 move, three lines per report:
  - row 1: 325 to 326;
  - row 52: "<= 33.2 s" to "<= 37.5 s";
  - row 53: VARIABLE-EFFECT, 223 to 222 "take effect at cutover". This comes from a change already on the board since 282a58d58.
- If any other line moves, the lane stops, saves the diff in its lane folder and reports to the orchestrator. It does not commit it.
- Rows 52 and 53 are (registry) rows, which stripRegistryRows in step-conformance.infra.test.ts strips. Only row 1 can turn red.
- The 20 other reports that print row 52 are left as the precedents left them.

#### 2.3 Not on this card

- Nothing on task-538's Files line, the evidence file included. The committed 33.19 is under 37.5, so #52 stays green on the unchanged hook.
- The R-EC row (124a:840). It sits in moved block §B24 (124a:206), which spec-split-check hash-locks.
- .cursor/MCBYLAWS-QUEUE.md. It is on task-496's Files line. Its two texts are the orchestrator's board step (section 3).

#### 3. Order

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

#### 4. The 124a dated note (appended on the same line, at the end of 124a:517; D = the lane's commit date)

" Dated note D (M-246, prior text kept, amends R-EC (§B24) and the two 2026-11-20 notes above; task-539 TOOLS.BUDGET, lane mctools539; operator, `~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5741`, entry "## RR-1073 (2026-12-10)", put to him: "Decision for you: how should the lane get past the 33.2-second limit? 1. Raise the limit on its own small card. This is the plan's recommendation. It is a settings change plus a database migration, so it is rehearsed on the test stack first and then needs your typed GO on dev. The new number would be a measured one that I bring you. 2. Another route you name."; operator, verbatim: "1 yes"; and `MORNING-DECISIONS.md:5746`, entry "## RR-1074 (2026-12-10)", put to him: "1. May the commit hook's time limit go from 33.2 to 37.5 seconds? (37.5 is the middle of the seven warm measurements (34.07) plus 10%. The docs-only limit stays at 25.3. A quiet-machine re-measure could later lower the number but never raise it without asking you again.) 2. May the same database job also put the waiting 33.2 change (migration 334) on dev? (The reason: if it is left waiting, a later run of it would set the limit back to 33.2. The job is still rehearsed on the test stack first and still needs your typed GO on dev.)"; operator, verbatim: "1 yes 2 yes"): the registry-input budget `tooling_precommit_budget_registry_s` is re-pinned from 33.2 s to 37.5 s in the R-EB (b) form (seed `scripts/seeds/logic_variables.json` + migration 344, written not applied; DB job TOOLS539-344 applies 334 and then 344 on dev, rehearsed on the test stack first), and this note supersedes the sentence "The pin of record is 33.2 s on that confirmation." above. Measure: `node scripts/analysis/precommit-budget.mjs --measure`, empty index, Mac mini, 2026-12-10, seven warm runs 33.14, 33.83, 33.97, 34.07, 34.09, 34.71, 34.85 s (five on the task-538 hook, two on the board hook); a cold first run (54.92 s, no TypeScript build info) and a run at load 8.4 (39.04 s) set aside; median 34.07 s x 1.10, the 2026-10-18 form of this budget, rounded up to 0.1 s. The 2026-11-20 pin had no margin, and the same hook measured 33.14 s and 34.09 s minutes apart. 37.5 s leaves 4.3 s (13 %) over the committed evidence (33.19 s): it bounds the hook's stage list, it is not the hook's real time. A quiet re-measure may lower 37.5 s, never raise it without asking him. The docs-only budget stays 25.3 s (warm runs 22.62 to 23.61 s)."

#### 5. Database job TOOLS539-344 (MF51-335 folder form; the lane writes files only)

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

#### 6. Tests red first, and commits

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

#### 7. Acceptance criteria

The card fields AC1 to AC7.

#### 8. UNVERIFIED

- Dev's present value. 27.5 is inferred; c1 records it.
- That 334 is still applied on the test stack. c1 confirms it.
- Rows 22, 36 and 39, and any row other than 1, 52 and 53, moving in the 29 reports. The stop rule in 2.2 covers this.
- That the pre-push gate refuses a stale row 1.
- That queueCheck accepts the "McIncrement · tooling" row heading.
- That the lane's two-migration c4 passes the ledger checks.
- That two Operator-Ruling trailers pass policy-checks.
- The load figures. They come from NEXT.md, apart from the typecheck times read in the .out files.

#### 9. Not built on this card (carried)

- Lane mctools538's items (section 3, the message).
- A quiet re-measure, which may only lower 37.5.
- The old row 52 line in the 20 other reports.
- The historical evidence text at programme-items.json:390.
- The 27.5 fixture in the precommit-budget.mjs selfTest.
- DoD #8's stale cite 124a:988 (the quote is at :992; no 124a line moves).
- The overlap with the waiting cards task-505 and task-132. The fold regenerates the generated outputs, and the seed keys differ.
- Closing row INC1B-MIG334 after the dev run (the orchestrator's records step).
- A time-out in c2. The ruling did not name one (plan-error-paths#4, rejected).

#### Known traps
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

## Implementation Notes
2026-12-10 taken on the board at lane launch (lane mctools539, worktree /Users/brettpreston_macmini/Buildo-wt-mctools539, branch wf2/mctools539), RR-0240

2026-12-10 build: red 1 attempt, the new test src/tests/migration-344-precommit-budget.infra.test.ts staged alone with the task file (seed, migration and 124a untouched in the worktree).

2026-12-10 build: red 1 refused (red-1.out: 7 failed, 1 passed, ENOENT on migration 344); commit 1 adds the seed re-pin, migration 344, the 124a note on line 517 and the regenerated registry doc and inventory.

2026-12-10 build: commit 1 a6c1b482a landed through the real hooks (green-1.out: 8/8 related tests). Red 2 (red-2.out): step-validate --step=assert_schema --fast prints count=326 against the committed 325. Commit 2 regenerates the 29 step reports one at a time (--step --fast --write, no database); each moved exactly rows 1, 52 and 53 (numstat 3/3 each, 87/87 in all).

2026-12-10 lane mctools539 session 2, Files line: src/tests/property/reno-best-fit.property.test.ts is added to the single Files line (nothing else in the body changes), by RR-1079 item 1 (operator, verbatim: '1 yes'; ruled: the test line is changed on task-539, test only) and the orchestrator decision logged under it (MORNING-DECISIONS.md, RR-1079, 'Orchestrator decision under item 1 (not a ruling)': the lane adds the path through the backlog CLI with a dated note, the task-480/485 form). The station on 58715c9e3 failed that test at line 75 (fail file ~/Buildo-scratch/push-station/fail/58715c9e309aea2ef95ee73c9afc534b154d80d8.fail); grounder Sonnet-Station-G539 ruled it a test defect: both sides are rounded to four decimals independently and the limit is exactly one step (1e-4), no engine defect. The hook's refusal form for an edit off the line is: 'check-task-files: src/tests/property/reno-best-fit.property.test.ts is outside the Files: line of task-539 (Files: ...). Declare it on the task or move it to its own task.' (scripts/hooks/check-task-files.mjs:72). Only the line-75 limit moves, 1e-4 -> 2e-4; no code change (RR-1056).

## References
- docs/reports/reviews/task-539/GROUNDER-PLAN.md
- docs/reports/reviews/task-539/TRIAGE-PLAN.md
- docs/reports/reviews/task-539/seat-integration-1.md
- docs/reports/reviews/task-539/seat-reality-check-1.md
- docs/reports/reviews/task-539/seat-regression-1.md
- compliance:step-132 docs/specs/01-pipeline/132_step_standard_handbook.md
- compliance:eng-all docs/specs/00_engineering_standards.md
- compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
- compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
- compliance:ms-1 backlog/milestones/m-3 - increment-1·d-detached-house-+-shared-report-page-.md

## Documents
- (none)

## Decisions in force (titles; the ones this task names carry the operator's words)
- RR-0005 2026-11-18 · Operator direction: page-level lot information in increme
- RR-0087 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0315 Plan: go on sections A and B; tasks added to Increment 1B
- RR-0316 Plan: close check folded as built
- RR-0317 Plan: review enforcement only
- RR-0318 Plan: section E accepted
- RR-0319 C2 failed compute: error screen with Try again, not counted
- RR-0320 C3 legal line at the bottom of the phone search page
- RR-0321 D13 semi page buttons 48 px is the operator ruling
- RR-0322 C5 engine numbers to every paying user at once
- RR-0323 D1 freshness compare left until stored records exist
- RR-0324 Semi page cache write accepted as built
- RR-0088 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0325 Phone keeps its 3 retries (reading)
- RR-0326 Web search legal line at the bottom (reading)
- RR-0327 Page structure to table-driven pages: the five items go ahead
- RR-0328 The app is not in use, in development
- RR-0329 Task 370 dropped from Increment 1B (reading of the answer)
- RR-0330 Six-row table as put, including task-348 answered (reading)
- RR-0331 Report meter stays in the lookup route
- RR-0332 A McFix task may file under the McFrontend row that built what it fixes
- RR-0333 A task is not complete until it works
- RR-0334 Five reviewer-input items agreed, existing mechanisms first
- RR-0092 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0335 Rule 3 two-commit close for lane build and fix tasks
- RR-0336 Items 0 to 8 approved for task-399 and task-375
- RR-0337 Two binding checks added to the existing tasks, full panel on them
- RR-0338 Low-priority findings go to a review pile; Reality-Check and Integration on the additions
- RR-0339 Hardening rounds are warranted and bounded
- RR-0340 Four uncovered parts of the six steps go into the plans, with a second pass
- RR-0341 Loading screen gives up after 60 seconds
- RR-0342 Regression and Reality-Check seats in the lane protocol, by their written triggers
- RR-0343 Compliance documents on a task are labelled as compliance
- RR-0344 Reviews re-run; BUILT needs an output review; seats on plans
- RR-0099 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0345 Pre-launch steps by hand for task-375 then scripted
- RR-0346 The lane fixes and closes a grounder verifies the orchestrator routes
- RR-0347 Reality-Check runs when it cannot be told that no figure changes
- RR-0348 The tool-having seats run on the plan only
- RR-0349 Starting shape compliance on plan and output
- RR-0350 Build authorized tonight open questions grounded and taken as approved
- RR-0351 The cross-read adversary pass is not needed
- RR-0352 Design gaps 1 and 2 resolved now, the plan reviewed first
- RR-0353 The 29 scorecards are resolved the right way
- RR-0354 The spec wording on the cross-read adversary is changed
- RR-0136 Operator: start Increment 1·A
- RR-0355 Scorecard plan agreed, push as soon as possible, gaps in parallel
- RR-0356 A plan for the output review of the built tasks, with a grounded recommendation
- RR-0357 GO for the scorecards, given in the chat before the rehearsal
- RR-0358 The scorecard rehearsal is waived if it gives no benefit
- RR-0359 Nothing is folded before the grounder has ruled
- RR-0360 CLAUDE.md loses the cross check; the wording 'stays available on request' is approved
- RR-0361 Built tasks: ground the old findings and include them in a new pass; plan not approved
- RR-0362 GO on the queue row for migration 334 so the push can be retried
- RR-0363 The protocol shape: rules for the reviewer; plan review, grounding, fold, build, output review, grounding, fold; no review of paperwork
- RR-0364 Medium and low findings recorded not fixed; paperwork tasks get a grounder check, no review
- RR-0137 Operator: completeness, holistic and per-increment optimisation
- RR-0365 Cut the task-423 plan to the five adjustments; panel review, ground, present with tasks ready
- RR-0366 The tasks of the task-423 plan are pre-approved; output reviews limited to something reasonable
- RR-0367 Paperwork yes; plan findings ruled once yes; fix-only re-review held; important medium findings are fixed
- RR-0368 Go on step 1 of the rules sections: the check plus Spec 137, Spec 08 and the engineering standards
- RR-0369 Output round 1 fixes mediums with highs and criticals; round 2 is highs and criticals only
- RR-0370 Task-419 closing round approved on condition; station option C plus the one line; spec rules sections as later board tasks
- RR-0371 Round caps: two rounds on the plan, then to the operator; three rounds on the output
- RR-0372 Task-423 fix round; per-document form stays the default; joining decided by a three-run measure in task-427
- RR-0373 RR-0372 is withdrawn: the operator did not approve it
- RR-0374 Task-423 fix round approved (step 1); rules sections approved when they arrive (step 2)
- RR-0139 Operator: push 6, re-sort, answer page
- RR-0375 Task-423 closes if it is verified
- RR-0376 Step 2 re-scoped: Spec 137 and Spec 08 left as they are; engineering standards rule list and handbook; a look at what front-end tasks attach beside Spec 136
- RR-0377 RR-0376 is planning only: nothing starts on the step 2 re-scope
- RR-0378 Review-inputs plan approved and running: handbook plus relevant engineering sections; fresh context; rules-checked line; tasks 427 and 425 removed
- RR-0379 Step 1 runs in parallel; handbook rules are added over time
- RR-0380 Plan 431 questions: surface specs dropped once the handbook holds the critical items; engineering sent by parts now; sections 8, 10, 12 to both sides; by-law tasks gain no engineering rules
- RR-0381 Task-433: the lane reviews with a copy of the launch-commit compliance template (grounded fix approved)
- RR-0382 Engineering standards get a dated note: UI library lines superseded by Spec 126 for the front end
- RR-0383 Plan 431 question 3: tasks that edit the surface specs keep those specs attached
- RR-0384 Task-430 scope approved: stop the handbook clipping, lines reflect their dated notes, add the 13 lines (item 9 a pointer)
- RR-0140 Operator: faster pushes and GOs asked
- RR-0385 McFix Final plan: Opus plans and builds, engineering seat, two rounds, validation without the operator, unbuilt gates withdrawn, tests are the focus
- RR-0386 Task-367: gates parked, handbook tests start fresh; landing gates A and B is a later decision with its own card
- RR-0387 McFixReborn: each built task gets its own output review and confirmed findings are fixed by ordinary fix tasks; no new infrastructure; old findings dropped
- RR-0388 McFixReborn waits until the new tests are in place
- RR-0389 The model conflict is resolved by updating the key specs and docs themselves
- RR-0390 task-430 output review size: option A, one larger review message, tried once
- RR-0391 a card to widen the security lens; McFixReborn next once these close
- RR-0392 one push for all four; no other infrastructure beyond this
- RR-0393 McFixReborn next, continued after tasks 424 and 386
- RR-0394 security lens option A: API routes and library code
- RR-0141 Operator: Q-LT-1
- RR-0395 one small task adds the missing handbook lines before task-439 lands
- RR-0396 the handbook task adds the R-22 line only; no seam sentence on fe.49
- RR-0397 chain more pushes together: fewer, larger pushes
- RR-0398 the one-list task writes one Files entry with a star (option A)
- RR-0399 rule fe.36 is marked partly in the rule look
- RR-0400 R-22 only was not a limit; what is best governs
- RR-0401 investigate the typed 10 percent circulation text on the houseplex option
- RR-0402 circulation text: option A, drop the percent; card opened
- RR-0403 circulation text fix merged into task-442; no separate process for task-447
- RR-0404 planner redirect approved: task-447 planner returns a section for task-442
- RR-0143 Operator answer IMG-1: six lot-size bands
- RR-0405 houseplex size basis wording: the basement, not shared stairs and halls
- RR-0406 McFixReborn label on the tasks that process covers
- RR-0407 next push as soon as possible; does not wait for task-442
- RR-0408 McFixReborn in merged groups by shared files; map validated before anything proceeds
- RR-0409 McFixReborn map: the three hand-written schema files are reviewed; a plan is needed for the oversized files
- RR-0410 McFixReborn map: the script with no rule-list row is not reviewed
- RR-0411 McFixReborn label stays on task 349; merged groups move forward
- RR-0412 task 386 merged into McFixReborn; tasks 442 and 367 run once the push lands
- RR-0413 task-367: the three handbook rows flip to RULED with their tests; the operator confirms the three rows
- RR-0414 task 442 re-makes only its three changed lists; five McFixReborn map decisions
- RR-0012 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0144 Operator answer PRG-1: purge rule
- RR-0415 McFixReborn group reviews outside a lane: liked, to be grounded; tasks 442 and 367 to be running
- RR-0416 Operator pre-approves removing lane work folders to free disk space
- RR-0417 FE-51 tab switch may read RULED with its two named owned exceptions
- RR-0418 Rule lists per task are cut down by turning lists off in the table
- RR-0419 The rule-list table edit is approved as one task
- RR-0421 Rule-list decisions 1 to 4: all four recommendations approved
- RR-0420 Review-cost problems join the rule-list plan: plan, ground, then recommend
- RR-0422 Review-cost task: Minimum package, decision 1 stays at a
- RR-0423 Review-cost task: two small fixes added, plan approved, move forward
- RR-0424 Task 448 also corrects the close check's refusal-message sentence
- RR-0145 Operator answer TRK-1: tracked lots refresh
- RR-0425 Push order: 442 and 367 first, task 448 later
- RR-0426 Task 448: stale launch-script comment fixed; by-law pre-registrations unchanged
- RR-0427 DONE record moves for the pushed tasks, as one batch
- RR-0428 The seven pushed tasks stay BUILT; no review for the DONE word
- RR-0429 Dated notes are kept short
- RR-0430 The six unlabelled running tasks join McFixReborn
- RR-0431 McFixReborn: each set of files reviewed once, output only
- RR-0432 McFixReborn: fold the six first; progress in the orchestrator's table
- RR-0433 The six fold as they are; the group review is their one output review
- RR-0434 McFixReborn proceeds as per the status table
- RR-0146 Operator answer PG-1: pushes and GOs
- RR-0435 The orchestrator may do the merge edits and the test fix for the six
- RR-0436 Option 1 confirmed for the remaining folds
- RR-0437 Task 388 left out of the folds; nine paperwork notes approved
- RR-0438 Task 349 D3: the public web report page is wired at launch
- RR-0439 McFixReborn review calls: 120,000 characters; each list reads only its own files
- RR-0440 plan to drop the planning and process lists from reviews
- RR-0441 McFixReborn reading seats: reality check and integration run, code review dropped
- RR-0442 the search opens a lot on an exact match
- RR-0443 report limit: top-up or higher-subscription screen; questions grounded before they reach the operator; partial address = pick from close addresses
- RR-0444 fold the McFixReborn findings
- RR-0147 Operator answer NAME-1
- RR-0445 limit and reactivate screens: mobile first, also on the web, follow the earlier process
- RR-0446 several-lots map stays as built; no-plan page joins the limit-screen task
- RR-0447 clean the board (label dead), review all tasks, then add the search-fix tasks
- RR-0448 the search-fix cards are created as 8 merged tasks
- RR-0450 queue rules and orchestrator note off for code reviews; step handbook for compute only; three questions replace the five principles
- RR-0452 tooling plan approved; the three questions are not added
- RR-0453 Real addresses stay in the task 449 test rows
- RR-0454 No switch on exact match; task 14 after launch; limit and no-plan screens wait for the buying work
- RR-0455 Task 452: web waits for switch-on; card split; spring is one card in Increment 1·C
- RR-0456 Semi question page gets a time limit; a zero-second rate limit retries once
- RR-0149 Increment 1·A tooling location
- RR-0457 Output review shape agreed: code review, mechanical checks, one validating grounder; plan to follow
- RR-0458 Output review shape applies to all cards; plan shown against the agreed actions as one small task
- RR-0459 Smaller output review: no error-paths review at output; task created with label ProcessImprovement
- RR-0460 Phone tests local first; inline report it link accepted; proof for new phone tests
- RR-0461 Card 461 clean seat report: run a fresh integration seat
- RR-0462 Phone checks quick plan approved; a dead card carries only the label dead
- RR-0463 Task 458 haptic feedback moves to Increment 1C
- RR-0464 Task 460: no separate security review at output; the validating grounder reads the sensitive files
- RR-0465 task 455 (a confidence word per reading) moves to Increment 1·D beside task 76
- RR-0466 task 452 limit screen keeps the notice box, first line emphasised, new wording
- RR-0150 Infra freeze named list
- RR-0467 task 452 line three is wording A; station runs on the fix commit before the review
- RR-0468 task 452 failed-read notice on the limit screen: Something went wrong on our side. Please try again.
- RR-0469 task 452 the limit screen's own code file WallBinding.tsx is confirmed
- RR-0471 iPhone run: free Apple account, phone may reach the Mac on the home Wi-Fi, GO for a read-only test database check
- RR-0472 GO: bring the local test database up to the current migrations — "Test database - this is seperate from our local database - let's get it set up" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2449)
- RR-0473 Yes: install CocoaPods and copy the Google settings file, local only
- RR-0474 External drive left alone; tasks 463, 456 and 454 worked overnight
- RR-0475 answers to the six morning questions
- RR-0476 phone test next; two process questions asked
- RR-0477 phone test now; batching rule adopted — "batch items that touch the same files or the same kind of file and need no database step. Keep anything with a database step or its own operator question on its own card." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2496)
- RR-0152 Increment 1·A re-use and drops
- RR-0478 sign-up allow-list entry confirmed (task-456)
- RR-0479 brief lines and the batching line, without the lane process
- RR-0480 phone test: onboarding flag for one test user on the local test database
- RR-0481 phone test: report switch on locally, onboarding flag for the at-limit test user
- RR-0482 phone walk findings: sort, rule, batch into larger cards; fold 454 and seed the test stack
- RR-0483 search box the Google way, Enter wired, a card for the report counter
- RR-0484 dev GO for the six task-454 settings rows
- RR-0485 phone walk rulings: semi inside the search card, range check 1.C, no onboarding question, no report without pricing, loading animation always, Enter opens the lot
- RR-0486 McFixV2: phone walk fixes go into five existing cards, relabelled; go given
- RR-0487 task-465 search box mock approved
- RR-0154 Work pulling
- RR-0488 dead label only for absorbed cards; pushed cards move on to done; phone walk a standing proof step; search proof split
- RR-0489 search proof reduced to four steps: phone walk, one database read, pointer to passing tests, known gaps list
- RR-0490 load failure: keep the built sentence; animation finishes before a failure shows; no-report screen with the address; give-up time pending a mock
- RR-0491 loading screen endings mock approved, loading line centred
- RR-0492 loading: a failure shows right away; lines stay on the ending screens for now; changes RR-0490 3 b
- RR-0493 loading: 60 seconds is the failure limit; the label Checks for this lot is shown; no-report shows at once (as read)
- RR-0494 loading: a lot with no report shows the no-report screen at once
- RR-0495 search box: the type-more prompt line is dropped; a too-short entry on Enter shows No lot found
- RR-0496 app first: the app tasks grouped as McApp (incl. saving a lot or report); McWeb pages; McLive and McNightlyTests proposed for later
- RR-0497 loading plan: 1 A, 2 A, 3 A; saving a lot is McApp; no cloud database move until the increments are complete
- RR-0156 Push 6 literal test
- RR-0498 McApp and McWeb: Account first version yes; nightly tests later; card for plans, success and cancel pages; 8 db test failures onto the loose-ends card; paid test user to its limit on the test database
- RR-0499 the MaxBLD app lives inside the one project (A); search page not converted to table rows; Expo upgrade yes
- RR-0500 saving a lot builds now with McApp
- RR-0501 Increment 1-C plan approved: McApp four cards first, then McWeb three with wiring; polish and later items to the last increment
- RR-0502 review skip list: add the generated phone picture copies (card 465 blocker)
- RR-0503 card 313 front door: no-plan user reaches search and sees the notice (1 A); start-up screen differences accepted (3 A)
- RR-0504 stay with A: the MaxBLD app stays inside the one project
- RR-0505 card 313: a deleted account reaches search with the no-plan notice until card 2 (A)
- RR-0506 McApp: the phone icon logo joins card 313; card 469 order: build, station, review, grounder, fold, close
- RR-0507 the phone icon is the approved House Mark with the MaxBLD brand name added at the top
- RR-0157 Push 6 R-MD
- RR-0508 phone icon: MaxBLD inside the square just above the house; BLD in the agreed colour
- RR-0509 phone icon: the mark alone, no name inside (replaces RR-0507 and RR-0508)
- RR-0510 card 313 title is stale; retitled to match RR-0499
- RR-0511 Review process trimmed: plan folds critical and high only; round 2 narrowed; generic plan review off; security on security items
- RR-0512 Fable is added as the planner; Opus stays the writer
- RR-0513 Review-trim plan approved, with suggestions A, B and C added
- RR-0514 Review-trim card 470: piece 2 deferred to task-414; mediums still fixed in the plan; contact files not personal data
- RR-0515 Start Increment 1C (McApp card 1) while the second phone walk findings are sorted
- RR-0516 Walk changes: no Continue on the semi question, no-report screen centred without checks, outside-Toronto message on Enter and when the city is typed
- RR-0517 Mock v2: search page, suggestions and no-report accepted; loading keeps the approved animation, the wheel of checks and the late button
- RR-0014 McSTORAGE-RULINGS.md:5
- RR-0159 Push 6 recapture; 1·A panel scope
- RR-0518 Loading animation stops on the cover with the live button, builds all options as a fixed set, button timing kept
- RR-0519 Loading animation: counter never lands on a made-up number, real sizes on the cover; one animation for every lot
- RR-0520 McApp card 1: the start-up page and the front-door gate approved as new components
- RR-0521 The three sign-in navigation fixes move from McApp card 1 to McApp card 2
- RR-0522 Lane guard accepts Fable for the planner
- RR-0523 McApp card 2: no-plan page at the front door; delete by a second screen; no plan name; Q1 and Q3 to be mocked
- RR-0524 McApp card 2: sign-in boxes on the sign-in page itself, no Back step
- RR-0525 McApp card 2: four new button actions, the Account binding and the Delete account page approved
- RR-0526 Docs-only fixes keep round 2; McApp card 2 Account binding file approved
- RR-0527 Semi lots get their own loading animation; interior renovation zooms inside by a cut-away
- RR-0161 Work pulling
- RR-0528 Walk fixes split in two cards: search-page fixes, loading-animation work
- RR-0529 McWeb checkout card: text boxes on the existing settings card, map saved automatically, manual drill closes it, retitle
- RR-0530 File-list check: do it without its own process, or inside a bigger task
- RR-0531 Start card 3 plan and walk-fix drafts; card 7 waits for checkout
- RR-0532 Walk-fix cards: W1 A, W2 A, W4 B, W5 A, W6 B, W8 A, W9 yes; W3 the animation wheel with real numbers or none; W7 to be shown
- RR-0533 Card 3: the earlier Tracked Lots mock is the design; the cut-down sketch is rejected
- RR-0534 W7 A; the animation's end cover is the approved report's own top with the landing-page icon
- RR-0535 Card 3: own table; new parts approved; report button reads Tracked; Q3 Q4 open
- RR-0536 Card 3: the three added sentences approved
- RR-0537 Tracked Lots row shows the favourite; heart is a report function next increment; CoA number for the favourite wanted
- RR-0162 Answer ONE-1
- RR-0538 Tracked Lots: largest option until a favourite; the number source left to the orchestrator's recommendation (A or C); \"View report\", branded
- RR-0539 Recommendations accepted: fix card for the three history-read tests; \"Largest option: …\"; icon beside \"View report\"
- RR-0541 McWeb card 7: existing Stripe prices; Daylight; page after purchase A; new parts approved
- RR-0542 Tracked Lots: empty size slot Not yet evaluated; Address not published; option names approved; largest option stands
- RR-0543 Tracked Lots list source C (stored result only); task-265 planned now
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards
- RR-0545 the landing page is the MaxBLD Lot Intelligence artifact in Daylight
- RR-0546 McWeb card 9 with web account delete approved; card 8 form button approved; every web and app page is Daylight
- RR-0547 the form button on the web Account page approved; card 9 approved
- RR-0548 McWeb card 9 answers Q1 B Q2 B Q3 A
- RR-0163 Answer ONE-2
- RR-0549 McWeb card 9 five new parts approved
- RR-0550 generated 127 surface reports exempt from the output review
- RR-0551 cut McWeb card 8 lane now on card 7 unfolded branch
- RR-0552 task-475 also adds a review-table row for the step scorecard reports
- Card 8 wording on the plans pages approved: Go to Account; Cancel any time in Account > Manage plan.
- All of card 8's new Account-page wording approved
- RR-0555 store on first open: record-table choice A, task-265 creates the empty record table now
- RR-0586 extra report cost removed; five web page decisions
- RR-0662 heart follows Track pattern; terms page for now; storage-gate rule-list row
- RR-0663 Option 2 size sheet reads the fitted house rows
- RR-0164 Answer ONE-4
- RR-0664 footer date source row approved and local probes go
- RR-0666 loop check accepts prereg plus the card task file; rule-list row for loop records
- RR-0743 Migration 338: the measured seven-row write is enough for the storage-sizing line
- RR-0746 task-489 major street row shows the stored value; task-495 roof pairing stays in tests
- RR-0749 task-501 builds the measure first; the child process and its plan review findings go to task-505
- RR-0762 task-506 three review parts and Not yet available on Options 4 to 8; task-498 the cut, the wide push check and the fold rules; the count card cut from task-130
- RR-0763 task-498 four review parts; the houseplex floor and its migration cut from task-130 into its own card; one typed GO may cover migration 338 and the new migration
- RR-0758 task-130 the houseplex minimum of 2 units is a new stored setting with its migration; the count is dropped from the card
- RR-0768 answers list: houseplex garden suite hidden too; task-499 switch points 1 to 13 as recommended
- RR-0769 answers: semi animation card; houseplex garden suite hidden too; task-499 switch points
- RR-0165 Answer ONE-5
- RR-0771 task-499: screen reader, Reduce Motion, 30 frames a second, the server's off as the switch
- RR-0772 Option 6 name in the report
- RR-0770 animation check list is fixed content
- RR-0773 animation names route and lookup endings
- RR-0775 task-508 witness re-capture on the test stack
- RR-0779 overnight re-capture: ten items approved, tracking card
- RR-0777 task-503: Option 5 name, the All the numbers rows, landing names
- RR-0786 icon approved; five counters; one dev pass; two GOs; the capture trap
- RR-0785 task-512 questions approved: two-tone wordmark, mock size, task-510 line, image script
- RR-0794 the approved report design is draft v3
- RR-0166 Answer ONE-12
- RR-0799 the report value ladder
- RR-0803 task-132 size
- RR-0741 ridge the other way
- RR-0656 costs read Not yet available
- RR-0804 roof pairing table stored now on task-130
- RR-0805 one bounded push of d3ca67d6c approved; the small test fix goes by the small-fix card path, not an orchestrator commit
- RR-0922 the phone draws report pictures with expo-image, added to the closed component list (task-485 Q1); task-522 round 2 in three parts; the down chevron icon
- RR-0923 signed-in customers are shown the report's main pictures through short-lived server-signed links (task-485 Q2); delivery to be best in class
- RR-0989 the six named departures are dropped from task-485; the card matches the most recent mock
- RR-0167 Answer ONE-13
- RR-0168 Answer ONE-21
- RR-0169 Answer ONE-22
- RR-0028 open-questions.md:1088
- RR-0170 Answer ONE-35
- RR-0172 Search lot map street name
- RR-0174 Loading screen
- RR-0176 Loading screen
- RR-0178 MB-44 W timing
- RR-0179 Load-failure page
- RR-0180 Web recent-search chips
- RR-0182 Search identification and semi wiring
- RR-0184 Semi question page design
- RR-0186 Inc6 protection window
- RR-0044 2026-11-18 · Operator direction: page-level lot information in increme
- RR-0188 Push 6 recapture
- RR-0190 Enforcement
- RR-0192 Operator oversight scope
- RR-0193 McRecommendations
- RR-0195 Push CHK.5/CHK.3
- RR-0196 Push CHK.5/CHK.3
- RR-0198 Push 6 recapture
- RR-0200 Recommendation tracking tools
- RR-0202 Backlog working board
- RR-0203 Backlog working board
- RR-0060 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0205 Backlog home of the plan
- RR-0207 Backlog: use all features, bring content and process over, ensure use
- RR-0208 Gates: assess necessity; Backlog to make the process followed and reviews validated
- RR-0210 McLane is the lane policy name
- RR-0212 Backlog plan v8 scope: loader + three gates
- RR-0214 1·A not replaced; relevancy pass after the move
- RR-0215 Images round 4 directions
- RR-0217 Concept gallery scope
- RR-0219 Backlog plan v8 approved
- 2026-11-18 re-use ruling: drop INFRA.2 guard.mjs and CHK.4 (operator words)
- RR-0080 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- Q-H2 drop the J5 storeys backfill chain (7.7-7.9, 7.23)
- RR-0232 Open decisions: grounding and verified recommendation
- RR-0233 Operator expertise scope
- RR-0235 McLane brief: full context from milestone, reviews and decisions
- RR-0242 One-command lane launch
- RR-0248 Increment 1·A parallel lanes
- RR-0264 Semi page placeholder in 1·B
- RR-0270 Web search footer: once, approved
- RR-0273 Shared footer component
- RR-0271 LOAD.1 drives the report now, ST.P1 split
- RR-0081 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0277 Search fuzzy matching reuses the permit address spec
- RR-0278 Report meter counts on report production only
- RR-0281 No clear-search button (A.11 not required)
- RR-0282 Daylight restyle token substitutions stay as built
- RR-0284 Lot map: two data reads allowed (C.5 footprint, C.7 card line)
- RR-0299 SRCH.C12 support address is a placeholder until launch
- RR-0300 1·B blockers as OPERATOR tasks
- RR-0298 Status changes only by the launch script
- RR-0301 task-341 approved: run tasks 121, 122, 123 now, then LOAD.1, LOAD.2, LOAD.4
- RR-0302 Loose ends task per milestone
- RR-0086 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0303 design-elements file: produce now if not a big job
- RR-0306 task-342 answered: the proof tool does not wait for the design-fit check
- RR-0307 task-340 answered: A.6 is built now from the existing entitlement read, compliant and researched first
- RR-0308 Semi question mock approved (task-319)
- RR-0309 Regenerated semi mock approved (task-319 stage 2)
- RR-0310 A.6 reset date served as a Toronto-time label (task-320)
- RR-0311 A.6 zero reports left still shows the line (task-352 question 1)
- RR-0312 No plan: an error page with a way to sign up (task-352 question 2)
- RR-0313 Search box says Enter a Toronto address (task-352 question 3)
- RR-0314 Outside-Toronto notice stays

## Milestone
m-3 Increment 1·D Detached house + shared report page [1]

### Description

Increments 1-2: detached house

### Problems
- Customer report returns nothing (page:null until MB-44) (~/Buildo-scratch/plan-gen/out/finalplan.json:1426) "Customer report returns nothing (page:null until MB-44)"
- All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:1433) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:1441) "Display-text registry empty, so the renderer throws"
- Report declaration generated from the catalogue, not designed (design-fit) (~/Buildo-scratch/plan-gen/out/finalplan.json:1447) "Report declaration generated from the catalogue, not designed (design-fit)"
- CoA: no owner, no catalogue rows (~/Buildo-scratch/plan-gen/out/finalplan.json:1453) "CoA: no owner, no catalogue rows"
- Dated note 2026-12-09 (M-246, prior text kept; task-534 RECORDS.SWEEP, lane mcrecords534; this direct edit allowed by RR-1008, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5350, operator, verbatim: "yes. the planner can update the milestones"; the problem lines above stay as written): "Customer report returns nothing (page:null until MB-44)" is overtaken: the report shell, task-484, is BUILT (fold 09b43367a). "All-lot headline fill not built (MB-38)" is overtaken: the 2026-11-18 storage ruling computes a lot's numbers on its first open and stores them, with no all-lot fill (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:702-705; McStorage policy v2, backlog/docs/doc-16). "Report declaration generated from the catalogue, not designed (design-fit)" is overtaken: task-345 built the report page table that gives every gap of the approved report its task (fold cf2f16acf). "CoA: no owner, no catalogue rows" is overtaken: task-188 built the CoA catalogue rows (fold be89b3751). RR-1001, asked "5. Move the cost card from the launch milestone into 1·D?", operator, verbatim: "5. y": the cost card, task-277, belongs to 1·D (m-3), not to the launch gate (the card's own milestone field is not changed by this note). RR-1001 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5309), asked "1. Merge into the 12 cards above?", operator, verbatim: "As per teh Questions. yes - but which milestone do they go into and is this updated". The 12 cards are a proposal in ~/Buildo-scratch/lanes-20261209/COVERAGE-MAP-20261209.md, not built and not yet placed in milestones. RR-1005 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5333), operator, verbatim: "Well let's stick with the side view images and then get the picture tuner and use the picture tuner to create them now." RR-1006 (:5338), verbatim: "We need to record this stadnardization policy as well.  This should be held in McFrotnend or McReport as our standard and the Mcokc report should note this as well - so there is no confusion". RR-1007 (:5344), verbatim in part: "We have a number of things for the handbook - standard forms for the costs, main image, side view, top view, blueprints, bylaw variances. We need to ensure the McFront-end handbook reflects the mock report design." The side view is a saved image on every option, and the standard is to be held in the McFrontend handbook; neither is written yet.

### Project objectives
- Objective: finish a completed project, a database that works and is ready (operator 2026-11-17) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "our objective is to finish a completed project ie a database that works and is ready"
- The database exists to service the designed report, details and search page (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "the database is created to service the existing report and details as clairfied in the McFrontend. This includes the search page"
- A task that serves neither a designed element nor a supporting function is most likely not relevant (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "If the ultimate numbers are not servicing this... or a supporting function the task most likely is not relevant or feeds old code"
- Five principles, keep it simple, no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3) "standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep"
- One plan only (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "we need one plan - we can only execute one plan"

### Increment objectives
- Increment 1 adds the detached house core numbers only; cases are the 25 golden cases (origin:.cursor/MCBYLAWS-QUEUE.md:87) "Detached house, core numbers only"
- Increment 2 adds the clause-required refinements only (origin:.cursor/MCBYLAWS-QUEUE.md:88) "Detached house, clause-required refinements only"
- What the customer sees: Option 1 pitched roof and Option 2 flat roof (~/Buildo-scratch/lanes-20261117/req-elements/elements-by-inc.json:3) "Detached house (Option 1 pitched roof, Option 2 flat roof)"
- The shared slice pieces are built once with this first slice (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "the route (MB-44 W), the headline table (MB-38), the text registry, the cost capture, the CoA mechanism, the check"

### Deliverable
- Done means the scenario works for a customer on a real lot on the real page (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "An increment is done only when, on a real lot on the real page"
- The nine parts: engine rows, storage as ruled, page section and binding, display text, public route, cost line, CoA per option, search hand-off, measured check (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "(1) engine rows right (answer key); (2) stored as ruled"
- Measured population: the designed element is populated, counted on the admin/tester page (~/Buildo-scratch/lanes-20261117/replan/SCENARIO-SLICES.md:44) "P12 Measured population"
- Measurable check: 1.6: Measured check C-1 = the existing L3b design-fit check: every stored headline field is a value or a  (~/Buildo-scratch/plan-gen/out/finalplan.json:1363) "Measured check C-1 = the existing L3b design-fit check: every stored headline field is a value or a "
- Problem closed at the end of this group: Customer report returns nothing (page:null until MB-44) (~/Buildo-scratch/plan-gen/out/finalplan.json:1426) "Customer report returns nothing (page:null until MB-44)"
- Problem closed at the end of this group: All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:1433) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Problem closed at the end of this group: Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:1441) "Display-text registry empty, so the renderer throws"
- Problem closed at the end of this group: Report declaration generated from the catalogue, not designed (design-fit) (~/Buildo-scratch/plan-gen/out/finalplan.json:1447) "Report declaration generated from the catalogue, not designed (design-fit)"
- Problem closed at the end of this group: CoA: no owner, no catalogue rows (~/Buildo-scratch/plan-gen/out/finalplan.json:1453) "CoA: no owner, no catalogue rows"

### Specs
- Spec 08 agents (11.8 McIncrement recipe, 11.9 ticket header): origin:docs/specs/00-architecture/08_agents.md (process every increment follows)
- Spec 137 McQueue (status line, rules 1-12): origin:docs/specs/00-architecture/137_mcqueue.md (where each task lives and how its status is kept)
- Spec 122 pipeline step optimization: origin:docs/specs/01-pipeline/122_pipeline_step_optimization.md (step standard (Airtight V3))
- Spec 124 step standard policy and 124a appendix (Airtight V3 register rows): origin:docs/specs/01-pipeline/124_step_standard_policy.md (register rules every step change meets)
- Spec 132 step standard handbook: origin:docs/specs/01-pipeline/132_step_standard_handbook.md (the Airtight V3 handbook)
- Spec 133 by-law handbook: origin:docs/specs/01-pipeline/133_bylaw_handbook.md (by-law step rules)
- PROTOCOL.md research and build protocol: ~/Buildo-scratch/panel-tools/PROTOCOL.md (lenses 1-9, design fit, operating rules)
- PLAN-PROTOCOL.md scenario slices (done-definition, the 9 parts): ~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md (what done means for an increment)
- McSTORAGE-RULINGS.md (ST-1..ST-8): ~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md (storage rulings)
- SCENARIO-SLICES.md (section 0a re-cut, 0c checklist): ~/Buildo-scratch/lanes-20261117/replan/SCENARIO-SLICES.md (the nine slice parts per scenario)
- MORNING-DECISIONS.md: ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md (operator rulings, newest at the bottom)
- ONE-SITTING.md (open questions, numbered): ~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md (every open ruling)
- Spec 78 optimal lot configuration: origin:docs/specs/01-pipeline/78_optimal_lot_configuration.md (building-type rules and report fields)
- Spec 131 lot configuration policy (LC rules): origin:docs/specs/01-pipeline/131_lot_configuration_policy.md (CoA and renovation status rules)
- Spec 126 MaxBLD surface standard: origin:docs/specs/02-web-admin/126_maxbld_surface_standard.md (report bindings and display text rules)
- Spec 135 McFrontend decisions register: origin:docs/specs/02-web-admin/135_mcfrontend_decisions_register.md (FE rules for report elements)
- Spec 88 parcel cost model: origin:docs/specs/01-pipeline/88_parcel_cost_model.md (cost lines)
- Spec 89 parcel cost model tool (search): origin:docs/specs/02-web-admin/89_parcel_cost_model_tool.md (search parser rules)
- Spec 100 mobile parcel cost tool: origin:docs/specs/03-mobile/100_mobile_parcel_cost_tool.md (mobile payload tiers)
- McFrontend phase1 open-questions.md (report rulings): ~/Buildo-scratch/mcfrontend/phase1/open-questions.md (dated report rulings)
- REPORT-LAYOUT-BRIEF-v4.md (superseded where CHANGES.md differs): ~/Buildo-scratch/mcfrontend/fields/REPORT-LAYOUT-BRIEF-v4.md (B-sections per element)
- MF-83 plan (Daylight colour ruling D-1): ~/Buildo-scratch/mcfrontend/MF-83/plan.md (colour entry and condition at line 219)
- req-rulings/CHANGES.md (report element rulings after the brief): ~/Buildo-scratch/lanes-20261117/req-rulings/CHANGES.md (later rulings win over the brief)
- elements-by-inc.json (per-scenario report element list): ~/Buildo-scratch/lanes-20261117/req-elements/elements-by-inc.json (what the customer must see)
- LOT-VIEWS-RULE.md: ~/Buildo-scratch/mcfrontend/report-themes/LOT-VIEWS-RULE.md (lot view drawing rule)
- Report Theme B · Daylight model (latest drawn mock; local report-themes/pub/B.html): https://claude.ai/artifact/LRAd9sbNHxyoDWhBcyZpyJ (latest drawn report; the current report = this mock + later rulings, base confirmed by the operator 2026-11-18)
- Daylight B Report Colours: https://claude.ai/artifact/N91HBpVkcX24DRcCMNVX4p (report colour keys)
- Fixed Image Candidates: https://claude.ai/artifact/RyQ7nMKmMXtdkzerixu8gQ (fixed option pictures)
- inc-plan/1-2 (review, sitting, push contents): ~/Buildo-scratch/lanes-20261117/inc-plan/1-2/SITTING.md (the increment plan reviewed under the protocol)
- mcbylaws inc2 open-questions: ~/Buildo-scratch/mcbylaws/inc2/open-questions.md (increment 2 decisions)

### Rulings
- Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- Launch means users on the live customer report, not tester preview (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:568) "LAUNCH = users on the live report"
- McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- Colour ruling D-1 (2026-11-14): the built report must look like the Daylight B mock; this is a colour ruling, not a whole-layout approval (~/Buildo-scratch/mcfrontend/MF-83/plan.md:219) "the built report must look like the Daylight B mock"
- Earlier approval: dark mock v21 (2026-11-10); superseded for colour, summary, gallery, lot views and See details sheets by the later theme and rulings (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:866) "2026-11-10 mock v21: APPROVED (operator, verbatim)"
- Theme ruled: Daylight B (light) with the summary at the top (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1094) "RULING: report theme = B Daylight model (with the options-at-a-glance summary)"
- Report base confirmed by the operator: the published Report Theme B · Daylight model + the later rulings (CHANGES.md); identity of the published page vs pub/B.html being checked (REPORT-DELTA) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:665) "I have the artifact Report Theme b - Daylight  model"
- Increment 2 adds the main-wall share caps only (2026-11-03, Q1 option a); street-side yard and front-yard averaging were already in (origin:.cursor/MCBYLAWS-QUEUE.md:88) "increment 2 adds the main-wall share caps (x.40.10(2)) only"
- Cost tile carries no confidence pill; size tile keeps its badge (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1088) "fine lose the pill but everything else stays that lien"
- Can you build bigger shows Not yet evaluated until MB-38/MB-44; no feeding of the legacy variance model (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1124) "numbers wait for MB-38/MB-44"
- Status word where no row is stored: Not yet estimated; never 0 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:592) "amend M-367 label to"
- FSI cap line stays in See details (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1145) "FSI cap line stays in See details"
- Open question 5 (ONE-SITTING.md): MB-44 order and the three dated notes W needs (RESOLVE R10, R11, R12), plus wiring What-we-checked into the route (gap Q (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:15) "MB-44 order and the three dated notes W needs (RESOLVE R10, R11, R12), plus wiring What-we-checked into the route (gap Q"
- Open question 12 (ONE-SITTING.md): Gap Q1 (1.4): fix the two search-parser defects (street direction guard, unit-token strip) before launch? (a) yes, with (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:22) "Gap Q1 (1.4): fix the two search-parser defects (street direction guard, unit-token strip) before launch? (a) yes, with"
- Open question 13 (ONE-SITTING.md): Gap Q3 (1.1): customer rule for lots under 50 m2 or over 5,000 m2: (a) show the not-evaluated state with one closed reas (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:23) "Gap Q3 (1.1): customer rule for lots under 50 m2 or over 5,000 m2: (a) show the not-evaluated state with one closed reas"
- Open question 17 (ONE-SITTING.md): Gap Q8 + Q11 (1.5, and the permits.storeys chain 7.7, 7.8, 7.9, 7.23): serve null for storeys 0 (key kept, Spec 100 Tier (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:27) "Gap Q8 + Q11 (1.5, and the permits.storeys chain 7.7, 7.8, 7.9, 7.23): serve null for storeys 0 (key kept, Spec 100 Tier"
- Open question 20 (ONE-SITTING.md): Q-COA and Q-COAN (CO.1, CO.2: on the critical path): (a) status-only CoA rows land in the increment 8 seed window and nu (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:35) "Q-COA and Q-COAN (CO.1, CO.2: on the critical path): (a) status-only CoA rows land in the increment 8 seed window and nu"

### Storage set-up
- McStorage policy v2: a lot's numbers (main page and See details) are computed on first open from the search page (behind the 35 s loading screen), on track, or on owner input; stored with the stamp (Layer 2 table_version, evaluator_version, settings sha); a stale record is never served and is recomputed; no record for unopened lots; no all-lot fill (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:704; ~/Buildo-scratch/lanes-20261117/storage-policy/McSTORAGE-POLICY-v2.md) "undefined"
- Loading screen: starts at the search pick, waits for the numbers up to 35,000 ms (LOAD.1 to LOAD.3); skipped for a re-opened lot (its record is read); no screen for owner input or the Tracked Lots list (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:696; ~/Buildo-scratch/mcfrontend/MF-62/plan.md:44) "undefined"
- Page parts shared by all scenarios (header, summary, About this lot, lot-size box, See details rows) are in the same record (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:700) "undefined"
- ST-5 AMENDED 2026-11-18 (store on first open; prior text kept, superseded where it conflicts) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:126) "undefined"
- ST-6 AMENDED (one list, record columns of an opened lot) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:153) "undefined"
- ST-3 AMENDED (Layer 3 sizing line and room check for the opened-lot store) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:75) "undefined"

### Register rulings of this group (operator words)
- RR-0012 2026-11-15: Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- RR-0014 undated: McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- RR-0028 undated: Cost tile carries no confidence pill; size tile keeps its badge (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1088) "fine lose the pill but everything else stays that lien"
- RR-0044 2026-11-18: Search pages come first in the plan, before increment 1 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:673) "the search pages should be even before the increment 1"
- RR-0137 2026-11-18: For increments 1b-10: all tasks present to fulfil each increment's objectives and deliverables (rulings most relevant, McStorage policy, compliance, project objectives; ensure relevancy); tasks optimised holistically, then within each increment, updated in the plan (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:729) "ensure all tasks are present to fufill the increments objectives and deliverables"
- RR-0143 2026-11-18: Concept photo lot-size bands: six bands, under 1000 sq ft, 1000-2000, 2000-3000, 3000-4000, 4000-5000, 5000+ (operator answer IMG-1 b; replaces the three-band rule) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "IMG-1 b, note: "Under 1000 sq ft 1000-2000,2000-3000,3000-4000, 4000-5000, 5000+""
- RR-0144 2026-11-18: Stored lot records are purged after 90 days unopened (operator answer PRG-1 a); tracked lots are never purged while tracked (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "PRG-1 a (purge after 90 days unopened)"
- RR-0145 2026-11-18: Tracked lots are refreshed in the background when the stamp moves (operator answer TRK-1 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "TRK-1 a (background refresh of tracked lots when the stamp moves)"
- RR-0154 2026-11-18: When a task completes the next ready task starts at once; a task blocked on an operator question goes to the answer page and work moves to the next unblocked task; nothing waits idle. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:754) "it should pull the next task as something completes or move to the next task if a question remains"
- RR-0165 2026-11-18: MB-44: T now, per-increment checks now, W built after J9 in increment 8, with the three dated notes (RESOLVE R10, R11, R12), as recommended (ONE-5 y) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "ONE-5 "y""
- RR-0167 2026-11-18: Lots under 50 m2 or over 5,000 m2 show the "Not yet evaluated" state with one closed reason and no number (1.1) (ONE-13 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "ONE-13 a"
- RR-0174 2026-11-18: Loading screen: the animation always runs its full set length (report_check_min_ms = 35,000 ms, default and maximum); the button to open the report shows when the lot's numbers are ready, at any time after the animation completes. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:779) "the animation still needs to be complete.. the button shows when its ready - anytime after the animation completes"
- RR-0176 2026-11-18: Loading screen: the animation keeps its own length (23 s today, may change later) and always runs to completion; the button to open the report shows only when the report AND See details are loaded, however long that takes (no 35 s cap); the 35,000 ms setting change (LOAD.3) is not needed now. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:785) "yes that is correct"
- RR-0178 2026-11-18: MB-44: T now, per-increment checks now, and the customer read module W (1.3) built NOW in Increment 1 (not after J9 in increment 8), because McStorage policy v2 computes at the search pick (MD:704). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:789) "1. it has to happen now - read the objectives"
- RR-0190 2026-11-18: Lane launches need an authorized plan for any repo worktree they write; every register row is marked operator words or orchestrator reading and only operator words feed reviews as rulings; orchestrator replies that recommend or name a ruling must cite file:line, an RR id or UNVERIFIED (enforced by hooks). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:813) "close the gap.  fix teh register"
- RR-0192 2026-11-18: Questions come to the operator only on database structure, the frontend, the user experience and storage; everything else is decided under the six-criteria rule, reviewed and logged as a McRecommendation card for audit. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:819) "I dont provide oversight on questions beyond the databse strcuture, the frontend the user experience and storage"
- RR-0193 2026-11-18: McRecommendations: every recommendation is a card in the repo decision log with customer / UX / space / DB-logic framing, options, rulings (operator words only), sources, research kept separate from the recommendation status (judgment only, reviewed, proven), five principles, what it serves, computed confidence and outcome. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:817) "the recommendation should be framed with an explanation that speaks to what I know"
- RR-0202 2026-11-18: The increment plan moves into the repo queue rows (Spec 137); the Backlog board generated from them is the working board, showing per task its increment, decisions and research (review/run) IDs. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:837) "I need to be able to see the board and the categories and the decisions and the research ids for each"
- RR-0203 2026-11-18: The move of the increment plan into the repo queues is done by a committed generator with --check, from a committed raw snapshot; nothing hand-copied. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:839) "use a generator"
- RR-0205 2026-11-18: The increment plan lives in Backlog.md in the repo (milestones = increments, assignees = lanes, priority/ordinal, dependencies, decision and research refs per task); the operator organises on the board; queue rows stay and are linked by id; loaded once by an import script. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:843) "yes of course"
- RR-0207 2026-11-19: Backlog: every feature is used; each increment's objectives, rulings, citations and storage objectives move over; the existing process (handbooks, Spec 08) is carried over; process documents are updated; the move is structured so the system is actually used. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:847) "Make sure opus actually uses the system"
- RR-0208 2026-11-19: The board data exists in the artifact and the procedures in Spec 08; the failure is scratch work, made-up responses and wrong reviewer context; hence the gates and full Backlog use. Each new gate is assessed as necessary or not, with how to do it right. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:848) "determine if the new gates etc are necessary and how to do this right"
- RR-0210 2026-11-19: The lane policy is named McLane in the Spec 08 and Spec 137 dated notes of the Backlog-home plan; McDecision is not adopted. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:852) "Let's stick with McLane for a name."
- RR-0212 2026-11-19: The Backlog-home plan is the loader plus the three enforcement pieces, with Backlog's own browser as the board; the v7 board job, mirror synchroniser, import verifier and structural gate are dropped (simple, no scope creep). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:867) "we needd the loader and the three gates"
- RR-0215 2026-11-19: Images round 4: sets A and D only; every option and the corner/through lot variants; basement seen through the land; one rotation, one plane thickness, one palette across sets and options. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:857) "Set A and Set D were the best overall"
- RR-0217 2026-11-19: Concept photo gallery: three concept photos per scenario, each a different idea; options 1 and 2 add the 1,500 / 3,000 / 5,000 sq ft sizes. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:861) "we need three each"
- RR-0219 2026-11-19: Backlog-home plan v8 is authorized (PLAN LOCKED): loader + three gates + Backlog's browser; D1-D5, D7-D10 as recommended; every relevant spec note lands; every imported task carries all available information; the 1·A tasks are updated or removed against the plan through the panel. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:871) "approved. ensure that all the relevant specs are updated and all the increment tasks with all the new information that can be given to the tasks"

### Compliance codes in use
- PAN: Panel lenses on every plan item: compliance, grounding, reality, options, regression, integration, surrounding work, then final check (~/Buildo-scratch/panel-tools/PROTOCOL.md:9)
- FIVE: Five principles: standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3)
- SC: Simplicity guard: a task is added only if it fills one of the nine slice parts or one supporting function, with a source (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:25)
- STAT: One status line per row, replaced in the same commit as the work (Spec 137 rules 1 and 3) (origin:docs/specs/00-architecture/137_mcqueue.md:45)
- BLD: Build on the tip: red tests first, then code, through the real hooks (MCINC-4) (origin:docs/specs/00-architecture/08_agents.md:490)
- HS: Hooks plus the full suite on the current origin tip before anything is called ready (MCINC-4) (origin:docs/specs/00-architecture/08_agents.md:490)
- DN: A ruling enters its row as a verbatim dated note, prior text kept (M-246; Spec 137 rule 10) (origin:docs/specs/00-architecture/137_mcqueue.md:109)
- FIT: Design-fit gate: every stored or built value maps to a designed McFrontend element or a named supporting function; every designed number bound, served, populated (~/Buildo-scratch/panel-tools/PROTOCOL.md:25)
- BYL: McBylaws process: by-law step conversion; queue row first; no code names a zone, scenario or regulation id (M-61) (origin:.cursor/MCBYLAWS-QUEUE.md:100)
- STO: McStorage rulings ST-1..ST-8: headline record per (parcel, option); detail on demand; long form for bounded cohorts only (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:130)
- MCP: McProof: scope and answer key first, hand-derived from the by-law text; disputed items walked one at a time (Spec 08 11.8 MCINC-1) (origin:docs/specs/00-architecture/08_agents.md:486)
- DDV: Data-driven validation: test readings against permits, CoA and past research before asking the operator (operator 2026-10-31) (~/.claude/projects/-Users-brettpreston-macmini/memory/data-driven-bylaw-validation.md:3)
- AV3: McDonald's Airtight V3: the step standard (Spec 122/124/132 path); no exception paths; calcs as data, switches, tests first (origin:docs/specs/01-pipeline/124_step_standard_policy.md:250)
- RDG: Every reading we made ourselves carries a confidence and an evidence pointer (M-481) (origin:docs/specs/01-pipeline/69a_mcbylaw_register.md:624)
- ID: Claim every MF, FE, MB, migration, prereg round, D and M number in the ID ledger before use (MCINC-8) (origin:docs/specs/00-architecture/08_agents.md:496)
- REN: Relay check: a claim that nothing covers it is checked by a grep of the full record and the search is quoted (~/Buildo-scratch/panel-tools/PROTOCOL.md:48)

### Documents
- Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md
- McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md#L34) and docs/reports/plan-import/raw/2026-11-19/elements-by-inc.json#1
- McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md#L109-L109 and docs/reports/plan-import/raw/2026-11-19/storage-by-group.json#1

## Document sections
Cap: 120 KB in total, 12 KB per block (document blocks below; an omitted block costs its notice against the total); a block that would pass the total is listed as omitted. Sections named in a link (#L<n>-<m> or a section title) are read; with none named, the first 12 KB.

### Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md (not readable: ENOENT; read it at Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md)

### McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md (not readable: ENOENT; read it at McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md)

### McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md (not readable: ENOENT; read it at McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md)

## Decisions naming this task
- RR-0472 GO: bring the local test database up to the current migrations (names RR-0472) — "Test database - this is seperate from our local database - let's get it set up" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2449)
- RR-0477 phone test now; batching rule adopted (names RR-0477) — "batch items that touch the same files or the same kind of file and need no database step. Keep anything with a database step or its own operator question on its own card." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2496)

## Prior reviews and lane reports
### task-539 (this task)
- docs/reports/reviews/task-539/FINDINGS-PLAN.md
- docs/reports/reviews/task-539/FOLD-CHECK.md
- docs/reports/reviews/task-539/GROUNDER-PLAN-2.md
- docs/reports/reviews/task-539/GROUNDER-PLAN.md
- docs/reports/reviews/task-539/TRIAGE-PLAN.md
- docs/reports/reviews/task-539/seat-integration-1.md
- docs/reports/reviews/task-539/seat-reality-check-1.md
- docs/reports/reviews/task-539/seat-regression-1.md

## Dependencies
- (none)
