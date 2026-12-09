# Review context for task-529 (no plan id) written 2026-12-09 by backlog-brief.mjs (round 2)

## Task
task-529 MB94-343 rehearsal: migration 343 (the 16 scenario cost lines of task-79) rehearsed on the test stack (database card 1 of 2)
status: RUNNING · milestone: none · assignee: @lane-mcdb529 · labels: LANE-RECORDS, McBylaws, COST

## Description
What it brings: migration 343 (the 16 scenario cost line rows of task-79: 6 garden-suite, 6 renovation, 4 other roof form) proven on the test stack before any dev run. Rehearsal card of the pair the task-79 plan asks for (PLAN-79-v5 section 8, O1; operator RR-0946 launched task-79; RR-0477 the database step is its own card; every database job is rehearsed on the test stack before the typed GO).

Job folder: ~/Buildo-scratch/dbjobs/MB94-343 (RUN.md and the blocks in the form of ~/Buildo-scratch/dbjobs/MB118-339; the lane mcdb529 writes only there, its generator files in gen/, which the orchestrator copies to ~/Buildo-scratch/dbjobs/_gen/ and builds). Target: the test stack only (127.0.0.1:55322).

Steps, in order; each is ticked in the notes with its evidence path when done:
1. After task-79 folds, the database lane mcdb529 writes the job files only, touching no database: in gen/ the job constants, snapshot and restore statements for 343, the cost leg (costleg.zsh and costback.sql, test stack only), rehearse.zsh, build343.zsh and RUN.md; the orchestrator copies the three generator files to _gen/ and builds the blocks c1 to c4, r-release and r-restore from the common form with the cost leg and the pinned BLOCKS.sha256. The pin is c9fbc07ea, the fold commit of task-79 on wf2/board, which holds migration 343 and the C3 code.
2. A separate Sonnet seat reads the pinned blocks for re-run safety (IDEMPOTENCY-LENS.md in the job folder) BEFORE the rehearsal; CRITICAL or HIGH is fixed and re-pinned.
3. The orchestrator rehearses on the test stack with rehearse.zsh after MB42-RECAP's locks are released, and the cost leg runs only after the operator's word on rewriting the test stack's parcel cost columns twice and putting them back (asked 2026-12-09, recommended yes). Order: c1; the cost step compute_parcel_cost_estimates on the C3 code before 343 (it does not halt; its no_rate_line count and WARN on the 16 lines are recorded); migrate.js --only=343; SELECT id FROM parcel_cost_lines WHERE id LIKE 'scenario:%' returns exactly the 21 ids of the plan section 6 (the five existing and the 16 new), compared as a list; SELECT id FROM parcel_cost_lines WHERE id LIKE 'scenario:renovation_basement_new/%' returns no row; the cost step again after 343 (it does not halt; no_rate_line 0 on the 16 lines and the WARN scenario_gfa_computed_cost_missing 0); the cost columns and the leg's own two run records put back exactly as before; the real hooks on the result; then the rollback (the DOWN deletes the 16 ids) with the fingerprint equal to c1. A failure before 343 is applied is put back and released (r-release). Evidence: rehearse.out and REHEARSAL.pass in the job folder.

Not in scope: dev (the db-go card); production; the cost-capture cards (RR-0943); the laneway lines (MB-107).

Files: docs/reports/lanes/2026-12-09/mcdb529/

## Acceptance criteria

## Implementation Plan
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

#### 0. Facts (head and evidence)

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

#### 1. Run order on the test stack
1. MB42-RECAP runs c2 to c4. c4 releases both locks (`MB42-RECAP/blocks/c4.zsh:13`).
2. task-529's rehearsal: about 20 minutes, under its own locks. `rehearse.zsh` refuses while either lock is held. It may run before or after MB42's undo, because a clean 529 leaves that undo's snapshot equal.
3. MB42's undo.
4. task-531 O1. It comes after MB42's undo because a plain migrate before the undo would change the `schema_migrations` state the undo compares, and the undo would refuse. It comes after 529 because O1 applies 343 too.
 - If O1 ever has to come before 529, it must run with an `--only` list that leaves out 343. Otherwise 529's c1 refuses with `mig_343_unapplied`.
5. task-100 J6 (`--only=342`). It touches different objects from 343. O1 should come first, so J6's schema-generate diff does not show 335-337 as noise. That point is task-100's planner's call (UNVERIFIED).
- Once 343 sits on the test stack after O1, a cost run from any tree older than c9fbc07ea halts (`parcel-cost.js:460-461`).

#### 2. What the lane writes (lane mcdb529)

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

#### 3. The cost leg (test stack only; waits for the operator's word)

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

#### 4. Steps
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

#### 5. Expected values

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

#### 6. Undo
- **Test stack:** `costleg back`, then r-release (run A failed) or r-restore (any later failure, and the normal end).
- **Dev (task-530):**
- Delete the 16 rows before any code revert.
- After c4, the undo is `restore.sql.txt` run by hand, by the operator only.
- The GO runs no cost step.

#### 7. Warn window (PLAN-79-v5 section 9, and the GO line of task-530)
- Between the C3 code on an environment and 343 on that environment, the new lines state `no_rate_line` (`parcel-cost.js:463-467`, `:536-538`), and every cost run reports the WARN (descriptor `:232`). Nothing halts.
- Run A records that WARN and run B shows it at zero.

#### 8. Not built
- **SQL lint of 343 with sqlfluff:** it is a Python tool, barred by operator rule. The first parse is c2's apply.
- Dev, production, the cost-capture cards (RR-0943), the laneway lines (MB-107) and Option 8.
- Any code or test change in the repo.
- The question of whether the pin must be pushed: that goes to task-530 (see its note).

#### 9. Commits
- The only commit is the lane's records commit of `docs/reports/lanes/2026-12-09/mcdb529/`. The card notes go through the CLI, by the orchestrator.
- Messages name rows in words. They carry no M-n, LC-n, R-XX, INV-n, BOOT-1 or FE id.

#### 10. UNVERIFIED
- When MB42-RECAP ends, and when its undo runs.
- The test-stack values: the 13 plain lines, the 7 archetypes present, the `parcels` size, the copy size, N16, and the live trigger list.
- That run B's WARN is 0, rather than some `area_not_priceable` count that predates this job.
- That `src/tests/db/compute-parcel-cost-estimates.db.test.ts` is green at the pin.
- The column in `pipeline_runs` that holds the WARN. The count taken from the menus is the main check.
- That the test-stack rates equal dev's latest. This does not affect 343's rows.
- That the Files line resolves at launch: the orchestrator runs `backlog-lane.mjs --dry-run` first.

#### Known traps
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

## Implementation Notes
Dated note 2026-12-09 (board record by the orchestrator): PLAN-529-v2 and the amended Description placed as the planner handed them back (re-read at board head 8292d27de; saved at ~/Buildo-scratch/lanes-20261209/plan529/PLAN-529-v2.txt, hand-back PLAN-529-v2-handback.txt), with the corrections of the route ruling of grounder Sonnet-Rule-DB529 (~/Buildo-scratch/lanes-20261209/plan529/route-db529.txt), which rules the plan may be placed and the lane launched after them. Lane mcdb529. The cost leg (two cost runs on the test stack, the cost columns copied and put back, the leg's own two run records deleted) was put to the operator on 2026-12-09 with the grounder's recommended answer yes; the lane builds the files meanwhile and the rehearsal does not run before his word.

2026-12-09 taken on the board at lane launch (lane mcdb529, worktree /Users/brettpreston_macmini/Buildo-wt-mcdb529, branch wf2/mcdb529), RR-0240

2026-12-09 lane mcdb529, steps ticked with evidence (docs/reports/lanes/2026-12-09/mcdb529/REPORT.md). Step 1 DONE: job files in ~/Buildo-scratch/dbjobs/MB94-343/gen/, dry tests 44 PASS, 1 not run (commits 923fcebb0, 9b58901ca). Step 2 DONE: separate seat IDEMPOTENCY-LENS.md (1 HIGH, 4 MED), grounder GROUNDER-LENS.md; lane fixes F1, F3, F4 in gen/costleg.zsh and gen/costback.sql, F2 and F5 lines in RUN.md (round 2 dry tests 12 PASS, 1 not run); orchestrator re-pin 4320e8c1d8f2; seat re-read IDEMPOTENCY-LENS-2.md 0 CRITICAL, 0 HIGH, one new LOW N1 open for the grounder. Step 3 DONE: rehearsal PASS on the test stack 2026-12-09T16:16:05Z, first attempt (REHEARSAL.pass sha256 f8c1ed26af3e; run A no_rate_line on the 16 = 18637, run B 0 and WARN 0, lots with all 21 keys 1893; backout PASS, 16 cost columns md5 equal pre, runs 4475 and 4476 deleted, pipeline_runs back at 4432; hooks rc 0, 79 tests passed; r-restore PASS, fingerprint equal c1). Owed: output review (compliance, plan-protocol), the separate grounder, the close. Dev is task-530.

## References
- compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md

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
- RR-0472 GO: bring the local test database up to the current migrations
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
(no milestone file for "none" under backlog/milestones)

## Document sections
Cap: 120 KB in total, 12 KB per block (document blocks below; an omitted block costs its notice against the total); a block that would pass the total is listed as omitted. Sections named in a link (#L<n>-<m> or a section title) are read; with none named, the first 12 KB.

(no linked documents)

## Decisions naming this task
- RR-0477 phone test now; batching rule adopted (names RR-0477) — "batch items that touch the same files or the same kind of file and need no database step. Keep anything with a database step or its own operator question on its own card." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2496)

## Prior reviews and lane reports
### task-529 (this task)
- docs/reports/lanes/2026-12-08/mcrecords79/REPORT.md (lane report naming task-529)
- docs/reports/lanes/2026-12-09/mcdb529/REPORT.md (lane report naming task-529)
### task-79 (dependency)
- docs/reports/reviews/task-79/FINDINGS-PLAN.md
- docs/reports/reviews/task-79/FOLD-CHECK.md
- docs/reports/reviews/task-79/GROUNDER-PLAN.md
- docs/reports/reviews/task-79/TRIAGE-PLAN.md
- docs/reports/reviews/task-79/seat-integration-1.md
- docs/reports/reviews/task-79/seat-reality-check-1.md
- docs/reports/reviews/task-79/seat-regression-1.md
- docs/reports/lanes/2026-12-08/mcrecords79/REPORT.md (lane report naming task-79)

## Dependencies
- task-79 5.6 Garden-suite cost lines: one SCENARIO_COST_LINES entry + one parcel_cost_lines row... · status: BUILT
  final summary: Landed on wf2/mcrecords79: 2c9dfe072 commit 0 (prereg-MB-94-2.json round 262 and the MB-94 panel record alone with the card); C2 red (refused attempt, lane red.out); 82022792e C3 (16 SCENARIO_COST_LINES entries: A 6 garden suite, R 6 renovation, H 4 other roof form; migration 343 as a FILE, 16 parcel_cost_lines rows, not applied; Spec 88 dated note; inventory pair sha line; the plan section 6 tests, hook related run green); 187292f97 C4 (29 step reports, row 1 323 -> 324); 55e2afac4 size line and context-r2.md; ea5dec242 board merge of d7895f848; eaff8ff0e and 67d8f4488 output review round 1 (code-review lens, two parts); 4a619a6cd grounder file and fd0bca5ea its re-issue (RR-0958); 4759c8823 the test-only fold of out-code-review-p2#5 and p2#6; 4ab87328a STATION.pass and TRIAGE.md; 3192e718a board merge of 90559fdb9; station PASS on 3192e718a. Open, not passes: the review was cut by file order (no part saw engine, migration and test together); migration 343 has had no SQL lint on this host (validators exit 0; first parse task-529). The DB rows hold only after task-529 (rehearsal) and task-530 (dev GO). Not folded.

Review round 1: 2 fixed, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/lanes/2026-12-08/mcrecords79/GROUNDER.md; triage docs/reports/lanes/2026-12-08/mcrecords79/TRIAGE.md
