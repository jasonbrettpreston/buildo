---
id: TASK-529
title: >-
  MB94-343 rehearsal: migration 343 (the 16 scenario cost lines of task-79)
  rehearsed on the test stack (database card 1 of 2)
status: BUILT
assignee:
  - '@lane-mcdb529'
created_date: '2026-12-08T19:16:00Z'
updated_date: '2026-12-09T16:29:00Z'
labels:
  - LANE-RECORDS
  - McBylaws
  - COST
dependencies:
  - TASK-79
references:
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - docs/reports/lanes/2026-12-09/mcdb529/REPORT.md
  - docs/reports/lanes/2026-12-09/mcdb529/GROUNDER.md
  - docs/reports/lanes/2026-12-09/mcdb529/TRIAGE.md
priority: high
type: db-rehearsal
ordinal: 4010
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings: migration 343 (the 16 scenario cost line rows of task-79: 6 garden-suite, 6 renovation, 4 other roof form) proven on the test stack before any dev run. Rehearsal card of the pair the task-79 plan asks for (PLAN-79-v5 section 8, O1; operator RR-0946 launched task-79; RR-0477 the database step is its own card; every database job is rehearsed on the test stack before the typed GO).

Job folder: ~/Buildo-scratch/dbjobs/MB94-343 (RUN.md and the blocks in the form of ~/Buildo-scratch/dbjobs/MB118-339; the lane mcdb529 writes only there, its generator files in gen/, which the orchestrator copies to ~/Buildo-scratch/dbjobs/_gen/ and builds). Target: the test stack only (127.0.0.1:55322).

Steps, in order; each is ticked in the notes with its evidence path when done:
1. After task-79 folds, the database lane mcdb529 writes the job files only, touching no database: in gen/ the job constants, snapshot and restore statements for 343, the cost leg (costleg.zsh and costback.sql, test stack only), rehearse.zsh, build343.zsh and RUN.md; the orchestrator copies the three generator files to _gen/ and builds the blocks c1 to c4, r-release and r-restore from the common form with the cost leg and the pinned BLOCKS.sha256. The pin is c9fbc07ea, the fold commit of task-79 on wf2/board, which holds migration 343 and the C3 code.
2. A separate Sonnet seat reads the pinned blocks for re-run safety (IDEMPOTENCY-LENS.md in the job folder) BEFORE the rehearsal; CRITICAL or HIGH is fixed and re-pinned.
3. The orchestrator rehearses on the test stack with rehearse.zsh after MB42-RECAP's locks are released, and the cost leg runs only after the operator's word on rewriting the test stack's parcel cost columns twice and putting them back (asked 2026-12-09, recommended yes). Order: c1; the cost step compute_parcel_cost_estimates on the C3 code before 343 (it does not halt; its no_rate_line count and WARN on the 16 lines are recorded); migrate.js --only=343; SELECT id FROM parcel_cost_lines WHERE id LIKE 'scenario:%' returns exactly the 21 ids of the plan section 6 (the five existing and the 16 new), compared as a list; SELECT id FROM parcel_cost_lines WHERE id LIKE 'scenario:renovation_basement_new/%' returns no row; the cost step again after 343 (it does not halt; no_rate_line 0 on the 16 lines and the WARN scenario_gfa_computed_cost_missing 0); the cost columns and the leg's own two run records put back exactly as before; the real hooks on the result; then the rollback (the DOWN deletes the 16 ids) with the fingerprint equal to c1. A failure before 343 is applied is put back and released (r-release). Evidence: rehearse.out and REHEARSAL.pass in the job folder.

Not in scope: dev (the db-go card); production; the cost-capture cards (RR-0943); the laneway lines (MB-107).

Files: docs/reports/lanes/2026-12-09/mcdb529/
<!-- SECTION:DESCRIPTION:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
PLAN-529-v2 (task-529; lane mcdb529; type db-rehearsal; job MB94-343, migration 343 on the test stack only)

**Summary**
1. **What the job does:** it proves migration 343 on the test stack. 343 is 16 `parcel_cost_lines` rows, with no rate and no schema change. The job applies it, checks it, runs the cost step on task-79's code once before 343 and once after, and puts the stack back as it was. The lane mcdb529 only writes files.
2. **The blocks:**
 - c1 to c4, r-release and r-restore, copied unchanged from the common form (the MB118-339 form).
 - A job-specific `job.zsh`, `snap.sql.txt` and `restore.sql.txt`.
 - A test-stack-only cost leg, `costleg.zsh` with `costback.sql.txt`.
 - All of these are pinned in `BLOCKS.sha256`.
3. **Checks before (c1):**
 - 343 not applied (0).
 - None of the 16 new ids present (0).
 - The scenario ids are exactly the 5 old ones, and there are 13 plain lines.
 - All 7 archetypes are present (7).
 - No `renovation_basement_new` row (0).
4. **Checks after (c3):**
 - The 16 rows are present with their exact values.
 - The 21 scenario ids match the list exactly.
 - Still no `renovation_basement_new` row (0).
 - The row count is c1's plus 16 (34 expected).
 - Every other row, the rate table and the ledger are unchanged.
 - The 343 ledger checksum is `255b4281…`.
5. **The cost leg:**
 - Run A (before 343) and run B (after 343) must each exit 0, write exactly one new run record, and never print the unknown-id halt.
 - Run B must also show `no_rate_line` 0 on the 16 lines and a WARN of 0.
 - Run A's `no_rate_line` count, its WARN and N16 are recorded, not checked.
6. **The undo:**
 - `costleg back` puts back the 16 cost columns of `parcels` from the copy and deletes the leg's own two run records, by exact id.
 - Then r-restore deletes the 16 ids and the 343 ledger row under a guard, and the fingerprint must equal c1's.
 - If run A fails, the path is `costleg back` then r-release.
7. **What the operator sees:** in this card, nothing; the orchestrator runs the rehearsal. In task-530 he gets one typed dev line from `RUN.md`. Each block prints "PASS … NEXT", and a REFUSED line (rc 2) means nothing was written.
8. **Order on the test stack:**
 1. MB42-RECAP c2 to c4 (it holds both locks now).
 2. task-529 (about 20 minutes), before or after MB42's undo.
 3. MB42's undo.
 4. task-531 O1.
 5. task-100 J6.
9. **Dependencies:** 343 does not depend on 342 or on task-97's fold. task-97's staged list touches neither 343, nor the cost code, nor the cost migrations, nor Spec 88.
10. **Launch today:** the lane can start now; it only writes files. The rehearsal needs four things:
  - MB42-RECAP's c4 to free the locks (about 10:30).
  - The seat's read with no CRITICAL or HIGH.
  - The orchestrator to make the job tree.
  - The operator's word on the cost leg (recommended yes; the plan is written on yes).

Known traps: Spec 137 §7.6 sha256:dd765dcdab10

## 0. Facts (head and evidence)

**Heads**
- v1 read wf2/board c1b6c0ff1. v2 re-read the cites at 8292d27def4d312ecaf7495baaff31a2160735b2 ("docs(137_mcqueue): board edits 2026-12-09 09:34").
- `git diff c1b6c0ff1 8292d27de` is empty for these files: 343, `scripts/lib/parcel-cost.js`, `scripts/lib/compute/compute-parcel-cost-estimates.js`, `scripts/compute-parcel-cost-estimates.descriptor.json`, `scripts/lib/migrate-select.js`, `scripts/lib/step/ledger.js`, `scripts/lib/step/write.js`, `.gitignore`.
- The grounder's ruling is `~/Buildo-scratch/lanes-20261209/plan529/route-db529.txt` (Sonnet-Rule-DB529).

**Migration 343** (`migrations/343_mb86_scenario_cost_lines_inc5_inc6.sql`)
- 16 rows at `:22-37` under `:19 SET LOCAL lock_timeout`, ending `:38 ON CONFLICT (id) DO NOTHING`. The DOWN is comments only.
- Part A: six rows (FB or HOUSEPLEX for the house, LANE_GARDEN for the suite).
- Part R: six rows (ADD×3, INT, BAS, BAS_UNDERPIN).
- Part H: four rows (HOUSEPLEX×2, FB×2).
- Blob 42ae17b3eb41 at the pin and at HEAD; sha256 255b428140965c22905268df5e491c18b0fda252d7749a96fc69f073f1436829.

**The pin**
- PIN is c9fbc07ea163e4a2457ab5085a713f0187af3201, the fold merge of wf2/mcrecords79 into wf2/board. It holds 343 and the C3 code (82022792e).
- It is on no remote branch (`git branch -r --contains` is empty).

**Rates and existing lines**
- Six archetypes are seeded by `205_archetype_cost_rates.sql:26-37`. HOUSEPLEX is seeded by `298_mb86_scenario_cost_lines.sql:31`.
- Migration 248 seeds 13 plain lines.
- The five old scenario ids come from `298:40-43` and `317:19`: `scenario:detached_house/gfa_max_m2`, `scenario:detached_house/gfa_flat_m2`, `scenario:detached_house/gfa_pitched_m2`, `scenario:detached_houseplex/gfa_max_m2`, `scenario:house_with_secondary_suite/gfa_max_m2`.
- Only 248, 298, 317 and 343 insert into `parcel_cost_lines`.

**How the code reacts**
- **Old code meeting 343 halts:** `parcel-cost.js:460-461` (an id unknown to `SCENARIO_COST_LINES`).
- **A line with no row:**
- It is kept with `archetype: null` (`parcel-cost.js:463-467`).
- On a computed area it states `no_rate_line` and counts `gfa_computed_cost_missing` (`:536-538`). That branch is reached only after the `area_not_priceable` branch (`:531-534`).
- The count feeds the post check `scenario_gfa_computed_cost_missing`: WARN, not blocking (descriptor `:232`).
- **Menu keys:** scenario lines are top-level keys of `parcels.parcel_cost_menu` (`compute-parcel-cost-estimates.js:375-380`).

**What the cost step writes**
- `parcels.parcel_cost_menu` and 15 scalars (descriptor `outputs.writes`, `:36-115`), and one `pipeline_runs` row (`ledger.js:227`).
- It has no dry run (descriptor `:287`, `"dry_run": "none"`) and runs every time (staleness trigger "always").
- Its before-image file goes under `docs/reports/golden/compute_parcel_cost_estimates/before-image/` in the tree it runs from. That path is ignored by `.gitignore:120`.
- `tree_ok` tests `git status --porcelain` without `--ignored` (`_common/common.zsh:71`), so the job tree stays clean. The lane confirms this with a dry test (section 4).
- Measured runtime is about 150 s over 437,279 parcels (`docs/reports/2026-09-21-batch2-p2-4-compute-parcel-cost-estimates-assessment.md:59-66`).

**`migrate.js --only=343`**
- It holds back unapplied lower files and refuses only when 343 names an object a held file creates (`scripts/lib/migrate-select.js:13-18`, `:127`). 343 names only `parcel_cost_lines`.
- Test-stack pending list before MB42 (`~/Buildo-scratch/lanes-20261209/mcphone531/O1-dryrun.out`): 279, 288, 291, 335-338, 340, 341, 343 pending; 314 applied.
- After MB42's c4, 340 (and 339) are applied, so the held list is 279, 288, 291, 335-338, 341. After MB42's undo, 340 is held again. Neither state matters to `--only=343`.
- The 254, 255 and 281 checksum warnings are not printed under `--only=343`.

**MB42-RECAP, at 09:25**
- `teststack/STATE` reads "RUNNING c2", and both locks are held (`dblock-teststack/HELD`, `SUITE.lock/owner-mb42recap-teststack`).
- Its undo (`undo/undo.zsh:107`) compares `schema_migrations`, the `pipeline_runs` rows up to its PR0, and the count above PR0.
- So 529 must leave the ledger and `pipeline_runs` exactly as it found them. If it does not, MB42's undo refuses; it does no damage.

**The cost table rule (RR-0934, `~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4874-4877`)**
- The live, most up-to-date cost table must be used, never an older copy.
- 343 stores no rate. Each line is a key into the live `archetype_cost_rates`, read at every open.
- The job copies and fingerprints `archetype_cost_rates` in c1, requires it unchanged in c3, and writes its md5 into `REHEARSAL.pass`.

**What waits on these lines** (`~/Buildo-scratch/lanes-20261209/plan277/PLAN-277-handback.txt:25-32`, `:195`)
- task-277 builds without 343.
- On dev the 16 lines read "Not yet available" until task-530: 5 lines priced on dev today, 21 after.

**Task-97** (`~/Buildo-wt-mcengine97`, HEAD 6dd806cd0, `git diff --cached --name-only`)
- It stages `migrations/342_parcel_owner_inputs.sql`, `renovation.js`, `layer3-catalogue.json`, `building-types.json`, report files and fixtures, and their tests.
- It stages nothing under `migrations/343*`, `parcel-cost.js`, the cost step, migrations 205, 248, 298 or 317, or `docs/specs/01-pipeline/88_parcel_cost_model.md`.
- 342 creates `parcel_owner_inputs`, so 343 depends on neither 342 nor task-97's fold.
- The six R lines state `no_area_row` until owner records exist on that environment.
- This plan cites no line of the task-97 files, because that lane is still changing them.

## 1. Run order on the test stack
1. MB42-RECAP runs c2 to c4. c4 releases both locks (`MB42-RECAP/blocks/c4.zsh:13`).
2. task-529's rehearsal: about 20 minutes, under its own locks. `rehearse.zsh` refuses while either lock is held. It may run before or after MB42's undo, because a clean 529 leaves that undo's snapshot equal.
3. MB42's undo.
4. task-531 O1. It comes after MB42's undo because a plain migrate before the undo would change the `schema_migrations` state the undo compares, and the undo would refuse. It comes after 529 because O1 applies 343 too.
 - If O1 ever has to come before 529, it must run with an `--only` list that leaves out 343. Otherwise 529's c1 refuses with `mig_343_unapplied`.
5. task-100 J6 (`--only=342`). It touches different objects from 343. O1 should come first, so J6's schema-generate diff does not show 335-337 as noise. That point is task-100's planner's call (UNVERIFIED).
- Once 343 sits on the test stack after O1, a cost run from any tree older than c9fbc07ea halts (`parcel-cost.js:460-461`).

## 2. What the lane writes (lane mcdb529)

**Write scope:** only `~/Buildo-scratch/dbjobs/MB94-343`. The lane claims it first, using the MB118-339 brief form (`~/Buildo-scratch/dbjobs/MB118-339/BRIEF.md:17-23`). It touches no database, worktree or `_gen/`.

**Gate lines, copied from the 339 brief (`:68`, `:72`):**
- Snapshot at start:
```
node ~/Buildo-scratch/panel-tools/gate.mjs snapshot --watch ~/Buildo-scratch/dbjobs/MB94-343 --out ~/Buildo-scratch/dbjobs/MB94-343/START.snapshot.json
```
- Gate before hand-back (the lane pastes its PASS line; the orchestrator runs it too):
```
node ~/Buildo-scratch/panel-tools/gate.mjs gate --lane mcdb529 --report <REPORT.md> --outputs <list> --scope ~/Buildo-scratch/dbjobs/MB94-343 --snapshot ~/Buildo-scratch/dbjobs/MB94-343/START.snapshot.json
```

**Into `gen/`:**
1. **`j343.zsh`**, in the `_gen/j339.zsh` form, with every value carrying its source:
 - `JOB=MB94-343`; `GO_WANT="OPERATOR-GO MB94-343"`; `BLOCKED=''`.
 - `MIG=343_mb86_scenario_cost_lines_inc5_inc6.sql`; `MIGN=343`.
 - `BRANCH=wf2/board`; `PIN=c9fbc07ea163e4a2457ab5085a713f0187af3201`.
 - `MIG_BLOB=@BLOB@`; `MIG_SHA=@SHA@`.
 - `NEED_APPLIED="205 248 298 316 317"`.
 - `PRE`: `new16_absent` 0; `scen_old5` (the exact five-id string, `string_agg` ordered by id collate "C"); `plain13` 13; `arch7` 7; `basement_new` 0.
 - `PRE_DEV=()`.
 - `BK`:
   - `plc`: `select * from parcel_cost_lines order by id`
   - `acr`: `select * from archetype_cost_rates order by archetype`
 - `POST`: `new16_present` 16; `new_rows` (the exact `id=archetype|base_confidence|fit` string of the 16, taken from the migration text); `scen21` (the exact 21-id string); `basement_new` 0; `mig_checksum_is_pin` `@SHA@`.
 - `job_c3_extra`: rows equal the c1 copy plus 16, and snap fields 2 to 6 equal c1's (that includes `archetype_cost_rates`).
 - `DBTESTS="src/tests/parcel-cost-scenario.logic.test.ts src/tests/compute-parcel-cost-scenario.logic.test.ts src/tests/db/compute-parcel-cost-estimates.db.test.ts"`. The first holds the 298+317+343 id parity at `:412-415`. The third migrates its own throw-away container and is extra proof; it does not replace the cost leg.
 - `GENSCHEMA=0`.
2. **`snap343.sql`**, one row with six fields:
 1. The count of the 16 ids.
 2. The md5 of the other `parcel_cost_lines` rows.
 3. Their count.
 4. The md5 of `schema_migrations` excluding the 343 row.
 5. Its count.
 6. The md5 of `archetype_cost_rates`.
3. **`restore343.sql`**, in the `restore339.sql` form:
 - `BEGIN`.
 - A `DO` guard: it refuses if any of the 16 rows differs from the migration's archetype, its `base_confidence`, or a NULL `fit_permitted_values`. Such a difference would be an admin edit, and that is a human decision.
 - `DELETE` the 16 ids; `DELETE` the `@@MIG@@` ledger row; `COMMIT`.
 - This keeps the 343 header's rule: delete the rows before any code revert.
4. **`costleg.zsh`**: test stack only (section 3).
5. **`costback.sql`**: section 3.
6. **`rehearse.zsh`**:
 - **Base:** the newest job of the same kind, MF124-341's (2026-12-07 18:13, byte-equal to `_common`).
 - **Port from MB119-GO2's (the newest compute-leg form):**
   - the I340#7 removal of any old `REHEARSAL.pass` and `REHEARSAL.fail` at start;
   - the I340#1 suite wait (a running suite always waits; `SUITE.lock` is tested only before c1);
   - the I340#2 `cd $WT` before any node call.
 - **Order:** c1 → `costleg pre` (run A) → c2 → c3 → `costleg post` (run B) → `costleg back` → hooks → r-restore → `REHEARSAL.pass`, written last.
 - **Failure paths:**
   - A failure in `costleg pre` (run A, before c2): `costleg back`, then r-release.
   - A failure from c2 onwards, including run B: `costleg back` (when the copy exists), then r-restore.
   - A failure of `costleg back` itself: stop, keep the lock, report. Nothing else runs.
 - **`REHEARSAL.pass` gains lines for:**
   - `cost_A`: exit code, run id, `no_rate_line` on the 16, WARN, N16.
   - `cost_B`: exit code, run id, `no_rate_line`, WARN.
   - `backout=PASS`.
   - `acr_md5`.
   - `rehearse_sha256`.
 - The lane records the diff against MF124-341's copy in `REPORT.md`.
7. **`build343.zsh`**: the `build339.zsh` body for (MB94-343, 343). It also copies `costleg.zsh` and `costback.sql` into `blocks/` (as `costback.sql.txt`) and lists both in `BLOCKS.sha256`.
8. **`RUN.md`**, in the MB118-339 form:
 - status, form, GO token, targets, job tree, a blocks table with costleg marked as rehearsal only, the rehearsal line;
 - recovery, including both failure paths above;
 - what the GO covers on dev: 16 rows and 1 ledger row, no cost run;
 - the dev line for task-530:
   ```
   cd ~/Buildo-scratch/dbjobs/MB94-343/blocks && export JOB_TARGET=dev GO='OPERATOR-GO MB94-343' && zsh -f c1.zsh && zsh -f c2.zsh && zsh -f c3.zsh && zsh -f c4.zsh
   ```
9. **In the folder:** `REPORT.md`, `task.json` and `START.snapshot.json`, in the 339 form.

**Who does what after the lane:** the orchestrator copies `gen/j343.zsh`, `gen/snap343.sql` and `gen/restore343.sql` into `~/Buildo-scratch/dbjobs/_gen/` and runs `build343.zsh`. The lane's records commit holds only its report folder.

## 3. The cost leg (test stack only; waits for the operator's word)

The leg rewrites the test stack's parcel cost columns twice and puts them back. The operator has been asked; the recommended answer is yes, and the leg is written on that default.

- **Until he answers:** the lane builds everything, but `rehearse.zsh` does not run.
- **If he says no:**
- The back-out is dropped and the leg keeps its run records and values, MB42-style.
- 529 then runs only after MB42's undo.
- `RUN.md` and the pass lines are changed to match, and the files are re-pinned.

**Refusals:**
- It refuses unless `JOB_TARGET=teststack`, this job holds `dblock-teststack`, and the marker step is right for the mode:
- `pre`: at c1-done;
- `post`: at verified;
- `back`: either of those.
- It writes no step marker.

**`costleg pre`**, in order, with no write until the step runs:
1. **Trigger check.**
 - The lane builds the expected trigger list on `parcels` from the migration texts at the pin (`git grep -n "CREATE TRIGGER" migrations/` for `ON parcels`).
 - The live list comes from `pg_trigger`, non-internal.
 - Refuse if the two differ, or if any trigger fires on UPDATE of one of the 16 columns or on every column. The back-out restores only the 16 columns.
2. **Foreign-key check.** Refuse if any foreign key references `pipeline_runs` (`pg_constraint confrelid`).
3. **Size check.**
 - Record `pg_total_relation_size('parcels')` and the estimated copy size: `sum(pg_column_size)` over `id` and the 16 columns.
 - Record free disk on the scratch volume.
 - Refuse unless free space is at least 3 × the estimate + 2 GiB. The factor covers the copy file, the temp-table load and WAL (ASSUMED).
4. **Copy.** `\copy` `parcels(id, parcel_cost_menu, the 15 scalars)` to `teststack/run/bk-pcost.copy`, with its sha256. Record the md5 of those 16 columns across all rows.
5. **Baseline.** Record PR0, the `pipeline_runs` max id, and the run count.
6. **N16, recorded only.** N16 is the number of in-scope `parcel_maxbld_scenarios` rows with status computed and value > 0, for the 16 (building_type, field_id) pairs.
7. **Run A.** From the job tree:
 ```
 (cd $WT && $CLEANE /bin/zsh -f $NB/tsenv.zsh $NODE scripts/compute-parcel-cost-estimates.js) > teststack/cost-A.out 2>&1
 ```

**`costleg post`:** run B, in the same form, writing `teststack/cost-B.out`.

**Checks on each run:**

| Run | Must hold (a miss stops the rehearsal) | Recorded only |
|---|---|---|
| A | exit 0; exactly one new `pipeline_runs` row for `compute_parcel_cost_estimates` (id recorded); no "unknown to SCENARIO_COST_LINES" line | `no_rate_line` count over the 16 menu keys; WARN; N16 |
| B | the same, plus `no_rate_line` 0 on the 16 and WARN 0 (PLAN-79-v5 section 9: the WARN before and zero after) | lots with all 21 keys |

On run B, a non-zero WARN with `no_rate_line` 0 (for example a pre-existing `area_not_priceable`) is stop-and-report.

**`costleg back`:** `costback.sql.txt`, one transaction:
1. Check that `count(*) from pipeline_runs where id > PR0` equals the number of run ids this leg recorded (2, or 1 or 0 after a failed run A). Anything else: stop, delete nothing.
2. Load the copy into a temp table.
3. Update `parcels` where any of the 16 columns IS DISTINCT FROM the copy.
4. `DELETE FROM pipeline_runs WHERE id IN (<the recorded ids>) AND pipeline='compute_parcel_cost_estimates'`.
5. `COMMIT`.
6. Then check that the 16-column md5 equals `pre`'s and the run count equals PR0's.

**Before-image files:**
- They stay in `~/Buildo-wt-dbj-343` (gitignored).
- `REPORT.md` lists them.
- A lane dry test shows that `tree_ok` passes with an ignored file present, so task-530's dev c1 is not refused.

## 4. Steps
1. **The lane builds `gen/`, as in sections 2 and 3, and runs the dry tests.** Files only. The dry tests must show:
 - every block refuses without GO (rc 2);
 - costleg refuses with `JOB_TARGET=dev` and outside its marker step;
 - no placeholder is left in the resolved restore and back-out SQL;
 - `tree_ok` passes with an ignored before-image file present.
 - Evidence: `dry/` and `REPORT.md`. The lane pastes the gate PASS line.
2. **The orchestrator copies the three files into `_gen/` and runs `build343.zsh`.** The digest goes into `REPORT.md` and `RUN.md`.
3. **A separate Sonnet seat reads the pinned blocks, the migration, the engine merge and the tests together.** That closes task-79's open review item: no review part saw those three together.
 - Output: `IDEMPOTENCY-LENS.md`, placed as issued.
 - A CRITICAL or HIGH finding is fixed in `gen/` and re-pinned.
4. **The orchestrator makes `~/Buildo-wt-dbj-343`, detached at the PIN, with both `node_modules` linked.** That is a git step, the orchestrator's.
5. **After MB42's c4, and after the operator's word on the cost leg, the orchestrator runs `zsh -f ~/Buildo-scratch/dbjobs/MB94-343/rehearse.zsh`.**
 - Evidence: `rehearse.out`, `teststack/`, and `REHEARSAL.pass`, written last.
 - A second attempt writes `rehearse2.out`, after the operator removes `~/Buildo-wt-dbj-343hk` in his own terminal.
6. **Card note with the digest, the counts, and the run A record.** task-530 is then unblocked.

## 5. Expected values

| Point | Check | Expected |
|---|---|---|
| c1 | 205/248/298/316/317 applied; 343 | 1 each; 0 |
| c1 | the 16 ids; old scenario ids; plain lines; archetypes; basement_new | 0; the 5 listed; 13; 7; 0 |
| costleg pre | triggers; foreign keys; disk | as pinned; none; enough |
| run A | exit; new runs; unknown-id line | 0; 1; none (`no_rate_line`, WARN and N16 recorded) |
| c2 | dry run shows "Would run 343" once; apply; ledger | 1 |
| c3 | 16 exact; 21 list; rows; rate md5; checksum | 16; exact; c1+16 (34); equal; `255b4281…` |
| run B | exit; new runs; unknown-id line; `no_rate_line` on the 16; WARN | 0; 1; none; 0; 0 |
| costleg back | cost md5; run count | equal to pre; equal to PR0's |
| hooks | `step-validate --staged`; `gate --ci`; the three tests | rc 0 |
| r-restore | fingerprint against c1 | byte-equal |

## 6. Undo
- **Test stack:** `costleg back`, then r-release (run A failed) or r-restore (any later failure, and the normal end).
- **Dev (task-530):**
- Delete the 16 rows before any code revert.
- After c4, the undo is `restore.sql.txt` run by hand, by the operator only.
- The GO runs no cost step.

## 7. Warn window (PLAN-79-v5 section 9, and the GO line of task-530)
- Between the C3 code on an environment and 343 on that environment, the new lines state `no_rate_line` (`parcel-cost.js:463-467`, `:536-538`), and every cost run reports the WARN (descriptor `:232`). Nothing halts.
- Run A records that WARN and run B shows it at zero.

## 8. Not built
- **SQL lint of 343 with sqlfluff:** it is a Python tool, barred by operator rule. The first parse is c2's apply.
- Dev, production, the cost-capture cards (RR-0943), the laneway lines (MB-107) and Option 8.
- Any code or test change in the repo.
- The question of whether the pin must be pushed: that goes to task-530 (see its note).

## 9. Commits
- The only commit is the lane's records commit of `docs/reports/lanes/2026-12-09/mcdb529/`. The card notes go through the CLI, by the orchestrator.
- Messages name rows in words. They carry no M-n, LC-n, R-XX, INV-n, BOOT-1 or FE id.

## 10. UNVERIFIED
- When MB42-RECAP ends, and when its undo runs.
- The test-stack values: the 13 plain lines, the 7 archetypes present, the `parcels` size, the copy size, N16, and the live trigger list.
- That run B's WARN is 0, rather than some `area_not_priceable` count that predates this job.
- That `src/tests/db/compute-parcel-cost-estimates.db.test.ts` is green at the pin.
- The column in `pipeline_runs` that holds the WARN. The count taken from the menus is the main check.
- That the test-stack rates equal dev's latest. This does not affect 343's rows.
- That the Files line resolves at launch: the orchestrator runs `backlog-lane.mjs --dry-run` first.

## Known traps
1: not applicable, the lane commits no test and no count pin; its only repo commit is its report folder of records
2: applies, sections 2 and 4 (build343.zsh generates blocks/ and BLOCKS.sha256, and rehearse.zsh generates rehearse.out, teststack/ and REHEARSAL.pass, all outside the repo and named in the card prose; the only repo path is the report folder)
3: applies, section 9
4: applies, section 0 (every cite re-read at 8292d27de; no line of task-97's files is cited because that lane is still changing them)
5: not applicable, no page-table key, response fixture or page golden moves in a database rehearsal of 16 rows
6: not applicable, no new repo file under any chk3 component glob; every file is in the scratch job folder
7: applies, section 5 (the hooks run the three named test files at the pin; no repo test turns red and no count pin moves)
8: applies, sections 0, 3 and 7 (the cost step reads parcel_cost_lines and the live archetype_cost_rates on every run; no_rate_line holds until 343 is applied on that environment)
9: not applicable, this job captures no golden; the before-image files are ignored, and none is a golden member that carries over
10: applies, CARD TEXTS (the one line ends the Description)
11: applies, sections 2 and 4 (REHEARSAL.pass is written last; a second rehearsal writes rehearse2.out)
12: not applicable, there is no UI change in a database rehearsal, so there is no 375px or tablet layout to state
13: not applicable, this job changes no copy; the "Not yet available" text is task-277's page text
14: applies, sections 3, 7 and 8 (PLAN-79-v5 section 9: the WARN before and zero after, rows deleted before any code revert, the first parse at c2; the open review cut goes to the seat in step 3)
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-09 (board record by the orchestrator): PLAN-529-v2 and the amended Description placed as the planner handed them back (re-read at board head 8292d27de; saved at ~/Buildo-scratch/lanes-20261209/plan529/PLAN-529-v2.txt, hand-back PLAN-529-v2-handback.txt), with the corrections of the route ruling of grounder Sonnet-Rule-DB529 (~/Buildo-scratch/lanes-20261209/plan529/route-db529.txt), which rules the plan may be placed and the lane launched after them. Lane mcdb529. The cost leg (two cost runs on the test stack, the cost columns copied and put back, the leg's own two run records deleted) was put to the operator on 2026-12-09 with the grounder's recommended answer yes; the lane builds the files meanwhile and the rehearsal does not run before his word.

2026-12-09 taken on the board at lane launch (lane mcdb529, worktree /Users/brettpreston_macmini/Buildo-wt-mcdb529, branch wf2/mcdb529), RR-0240

2026-12-09 lane mcdb529, steps ticked with evidence (docs/reports/lanes/2026-12-09/mcdb529/REPORT.md). Step 1 DONE: job files in ~/Buildo-scratch/dbjobs/MB94-343/gen/, dry tests 44 PASS, 1 not run (commits 923fcebb0, 9b58901ca). Step 2 DONE: separate seat IDEMPOTENCY-LENS.md (1 HIGH, 4 MED), grounder GROUNDER-LENS.md; lane fixes F1, F3, F4 in gen/costleg.zsh and gen/costback.sql, F2 and F5 lines in RUN.md (round 2 dry tests 12 PASS, 1 not run); orchestrator re-pin 4320e8c1d8f2; seat re-read IDEMPOTENCY-LENS-2.md 0 CRITICAL, 0 HIGH, one new LOW N1 open for the grounder. Step 3 DONE: rehearsal PASS on the test stack 2026-12-09T16:16:05Z, first attempt (REHEARSAL.pass sha256 f8c1ed26af3e; run A no_rate_line on the 16 = 18637, run B 0 and WARN 0, lots with all 21 keys 1893; backout PASS, 16 cost columns md5 equal pre, runs 4475 and 4476 deleted, pipeline_runs back at 4432; hooks rc 0, 79 tests passed; r-restore PASS, fingerprint equal c1). Owed: output review (compliance, plan-protocol), the separate grounder, the close. Dev is task-530.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
MB94-343 job files written by lane mcdb529 in ~/Buildo-scratch/dbjobs/MB94-343/gen/ (923fcebb0, 9b58901ca); separate seat IDEMPOTENCY-LENS.md (1 HIGH, 4 MED) ruled in GROUNDER-LENS.md, lane fixes F1, F3, F4 and the F2, F5 RUN.md lines, re-pin 4320e8c1d8f2, seat re-read IDEMPOTENCY-LENS-2.md 0 CRITICAL, 0 HIGH; rehearsal PASS on the test stack 2026-12-09T16:16:05Z, first attempt (REHEARSAL.pass sha256 f8c1ed26af3e: run A no_rate_line on the 16 = 18637, run B 0 and WARN 0, back-out PASS, hooks rc 0 with 79 tests, restore fingerprint equal c1), evidence 59a2aaeac. Output review: compliance lens on the plan-protocol list over the lane's records (c29339161, the close route route-db529-close.txt; --review-diff refuses by design for an exempt-only Files line). Nothing on dev: that is task-530. N1 (LOW) to the pile on the board by the orchestrator.

Review round 1: 4 findings (MED 1, LOW 3; no CRITICAL or HIGH); 3 CONFIRMED fixed by 8b14ca456, 1 REJECTED; grounder docs/reports/lanes/2026-12-09/mcdb529/GROUNDER.md (Sonnet-Rule-DB529, 54faa4f0f); triage docs/reports/lanes/2026-12-09/mcdb529/TRIAGE.md
out-compliance-plan-protocol#1 MED fixed:8b14ca456 docs/reports/lanes/2026-12-09/mcdb529/RUN.md
<!-- SECTION:FINAL_SUMMARY:END -->
