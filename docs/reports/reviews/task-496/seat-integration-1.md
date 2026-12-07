### integration#1 HIGH: The plan calls the MB119 job.zsh, c1/c2/c3 and expect.zsh a "port" with a two-target switch, but names only expect.zsh:46-47 as changed. About fifteen test-stack and capture-harness bindings in the blocks are not listed, and several would fail or check the wrong thing on dev.
Evidence (MB119-RECAP/blocks, all read):
- job.zsh:14 hardcodes `export JOB_TARGET=teststack GO='OPERATOR-GO MB119-RECAP'`.
- job.zsh:15 hardcodes `LOCK=...dblock-teststack/HELD` and `SOWN=...owner-mb119recap-teststack`. job.zsh:104 refuses unless the lock owner is `mb119recap-teststack`.
- job.zsh:12 sets `NS=$NI/teststack`. start.zsh:8 and status.zsh:3 do the same (status.zsh also hardcodes the teststack lock). The plan wants `dev/` plus `teststack/` output, as MB118-339/dev does.
- expect.zsh:10 hardcodes JOB, GO_WANT and OWNER (:54). expect.zsh:48-51 hardcodes TSENV, `CLEAN_DB`, `WANT_HP=:55322`, `DBCONT` and the teststack lock. The dev branch exists only in `_common/common.zsh:5-9`. expect.zsh:119 hardcodes SUITE_OWNER and :120 the suite message text.
- expect.zsh:13-14 (PATCH, PATCH_SHA) and :36 (KEYS_OLD/KEYS_NEW) are inputs the plan changes. fill_check (:142-147) also refuses unless `patch_ok`, so the patch pin must be deleted, not just emptied.
- expect.zsh:52 `CAP=$NI/cap`. c1.zsh:15-26, c2.zsh:14 and c3.zsh:15 `cd $CAP`. c1.zsh:18 and mktree.zsh build `cap/` (branch mb119cap). c1.zsh:23-25, :58 and :60 read TREE_TV, `keys.cjs --dir $CAP`, `desc_names $CAP` and `desc_count $CAP`. c3.zsh:61-78 and census_groups (expect.zsh:134) call `census.cjs sql $CAP` and `verify-g25.cjs $CAP`. The plan says only "job tree ~/Buildo-wt-dbj-340", not that `$CAP` becomes `$WT` everywhere, and drops mktree.zsh and TREE_TV without saying so.
- c3.zsh:72 passes `--golden $CAP/$CAPOUT` to `census.cjs check` (census.cjs:129-132 reads `pipeline_runs[0].records_meta` from the harness json). job.zsh:176-177 runs `capture-step-golden.js --compare` in the PASS block. c2.zsh:75-77 reads `j.exit_code`, `rerun_proof` and `git_head` from the same json, plus the witness trace. A bare step writes no golden file, so each of these must be deleted. The plan lists "census.cjs check" but never `--golden`.
- c3.zsh:53 `runs_completed_2plus` and c3.zsh:57 `rerun_zero` require two runs. The plan says one pass but does not name these two checks. The old `FIRST_RUN_WANT` and `PATCH` also feed c3.zsh:55.
- r-restore.zsh:15-17, r-release.zsh:11 and c4.zsh:9 call `cap_alive`. expect.zsh:115 matches the pid by `ps command` containing `blocks/c2.zsh`. expect.zsh:20 defines `runcap` and :61 starts it detached. The wrapper must keep that process name and write `cap.pid` and `cap.out`, or r-restore and c4 will not see the live step. The plan says "RC from the same subshell wrapper" but not the pid and name contract. The grounder's residual (GROUNDER-PLAN plan-error-paths#1) asked for this to be kept; the plan did not add it.
Fix: add to section 3 "Form" an explicit table of what the port changes. It needs these rows: job.zsh:14-15,104; start/status/job NS; expect.zsh:10,13-14,36,46-54,119-120; every `$CAP` becomes `$WT`; mktree and PATCH removed; the c2 harness-json checks removed; c3:53,57,72 and job.zsh:176-177 removed; and the cap_alive name and pid contract kept. Have the lens seat diff the pinned port against MB119 on exactly this list.

### integration#2 HIGH: The plan's "rehearse.zsh (the _common form)" cannot work with MB119's blocks. In the _common form job.zsh is a config file; in MB119 it is a detached driver.
Evidence:
- `_common/rehearse.zsh` line 15 does `source $NB/job.zsh` and reads `$MIGN`, `$MIG`, `$MIG_BLOB`, `$PIN`, `$BLOCKED`, `$GO_WANT` from it.
- It requires `$HOME/Buildo-scratch/mcbylaws/inc5/m14/REHEARSAL.pass` (M14, around line 20).
- It requires `$HK` absent and `$WT` at the pin with ONE migration blob.
- It runs `c1 c2 c3` directly with `zsh -f $NB/$b.zsh`.
- MB119's job.zsh (:12-14) does `exec </dev/null >>log` and runs the whole chain. Sourcing it from a rehearsal would launch the driver.
- `_common/c1.zsh:6-14` also sources `$NB/job.zsh` for PRE/PRE_DEV, which MB119's c1 does not.
- MB119-RECAP has no rehearse.zsh and its REHEARSAL.pass came from elsewhere.
- Also, `tsenv.zsh` lives at `_common/tsenv.zsh` (pinned by sha at expect.zsh:48-49), not in `$NB`.
Fix: section 3 must say rehearse.zsh is a new file. It should call c1/c2/c3 through the MB119 driver or directly, set `MIGN=340` and `WT` and the two-migration pins itself, drop or satisfy the M14 pass guard (name it), and write REHEARSAL.pass with `blocks_sha256`, `target=127.0.0.1:55322/postgres`, `hooks_rc=0`, `origin_tip=$PIN` and `table_version`. Those are the lines `rehearsal-gate.zsh:36-56` checks.

### integration#3 MED: The dev branch of `capture_running` is weaker than the test-stack branch, and the "no non-idle session" check is promised for dev without being built.
Evidence:
- `_common/common.zsh:60-63`: the dev branch is only `pgrep -fl` for `capture-step-golden|ingestor-forced-cohort|compute-max…|resolve-by…`. It has no pg_stat_activity query. MB119 expect.zsh:104-113 and the common.zsh teststack branch do query it.
- The plan's c1 (section 3 line 160) lists "No non-idle session" as a dev check. On dev (container `supabase_db_Buildo`) the dev app, dev server or the Supabase services may hold active sessions.
- The pgrep pattern also matches `vitest`-free processes only by name, so another lane's step on dev run from another worktree would be caught, but a node REPL or psql would not.
Fix: state that the dev `capture_running` is replaced with the MB119 DB-session query pointed at `$DBCONT`. Say which usenames count, since `supabase_admin` realtime and pooler sessions would trip it or be ignored. Say what the operator must stop (dev server, mobile dev client) before the GO.

### integration#4 MED: All lanes' seat saves are refused for the whole rehearsal and the whole run, because the DB job's suite lock is a directory.
Evidence:
- `_common/common.zsh:suite_take` does `mkdir $SUITE` (a directory holding `owner-…`).
- `scripts/analysis/rule-lists.mjs:964-975` (`stationLockError`) does readFileSync on `~/Buildo-scratch/SUITE.lock`. EISDIR is not ENOENT, so it returns "cannot be read … fail closed". `save-report` (:~993) refuses with no override.
- `push-station/station.sh:37` writes `SUITE.lock` as a file (noclobber echo). With a dir there it dies "SUITE.lock is held", which is correct. Its `status` (`[ -f $LOCK]`) wrongly prints "SUITE.lock free".
- `scripts/mctest/nightly.mjs:37` skips on the lock existing, fine.
- The lock is held c1 to c4, about 70 min on dev and about 80-90 min on the rehearsal, and _common c1 also waits up to 600 min for a foreign SUITE.lock (job.zsh:139, waitfree).
Fix: section 3 "Locks" and section 7 must say no seat, grounder or lens report can be saved to the board, and no station run can start, during the rehearsal or the GO window. Schedule the lens seat (order step 7) and any other lane's seat saves outside both windows.

### integration#5 MED: `waitfree` and the MB119 retry loops can turn a permanent refusal into hours of waiting.
Evidence:
- job.zsh:30 `pgrep -f vitest` blocks c1 for 600 min and c2 for 120 min. Any other lane's test run on the host (the board has other open lanes) delays the GO.
- job.zsh:156 retries a c1 rc 2 with no marker 24 times at 5 minutes each (2 h). The rehearsal gate's refusal (`rehearsal-gate.zsh:21`, `exit 2`) is rc 2 with no marker, so a missing or stale REHEARSAL.pass at the GO would loop for 2 h instead of stopping. The same applies to the expect.zsh:40/42 STORAGE_OVER and VERIFY_FAIL refusals.
- The gate also compares `origin_tip` to `git rev-parse HEAD` in `$WT` (common.zsh:76) and the table_version at the pin. That is fine if the rehearsal ran at cc64627fb. Any rewrite of the pin or BLOCKS.sha256 after the rehearsal invalidates the pass (rehearsal-gate.zsh:38-39).
Fix: plan the dev start so the gate is run once by the orchestrator before the operator types GO. State that a gate refusal in the driver must be a `hold`, not a retry (or the operator must see it in under a minute), and say what happens if a vitest process is alive at the GO.

### integration#6 MED: `migrate.js --only` and the pending-migration question are fine, but the plan does not say so, and one check needs a pin.
Evidence:
- `scripts/migrate.js:208-213`: `--only` applies only the listed numbers. The printed line is `run [...] · already applied [...] · HELD, not applied [...]`, so 338 (applied on dev, absent on the test stack) is not touched either way. The plan's "338 stays unapplied, because the compute does not read it" is therefore true. The plan's "reach appears 0 times in the descriptor" is not needed for safety; `--only` is the safety.
- c2.zsh:35 greps `run \[$MIG\]` from that dry-run line. Plan section 3 says "dry run first" only. Keep that grep, and keep the `--verify` drift check out (`onlyFlagRefusal` forbids `--force` and `--verify` with `--only`, migrate.js:103).
- c1.zsh:37 requires nine migrations applied (`MIGS_NEEDED="309 310 311 313 315 316 321 329 330"`). expect.zsh:28 pins this list. Neither the plan nor the job logs I read show other unapplied migrations on dev; I did not read dev's job logs line by line (UNVERIFIED).
Fix: one line in section 3 stating that `--only=340` leaves every other pending migration HELD and that c1 checks the nine needed migrations on both targets.

### integration#7 MED: The bare step is not shown to match the harness's standalone run in env and ledger path, and the plan names no check for it beyond the rehearsal.
Evidence:
- `scripts/analysis/capture-step-golden.js:861` and :952: `--chain=none` means `delete env.PIPELINE_CHAIN`. The descriptor's `sources` chain (descriptor around :239) sets `PIPELINE_CHAIN=sources` only for the chain argv. A bare `node scripts/compute-maxbld-…js` with `CLEAN_DB` has `PIPELINE_CHAIN` unset, the same ledger path, provided the clean env does not export it.
- `scripts/lib/step/index.js:7840-7847` runs on `require.main.exports === runnable`, so it only runs when started as the main file. Plan section 3 c2 cites this. The harness also ran the step twice and inspected the DB clock; the bare run does neither.
- The step needs `node_modules` (both links), the DB env triple (D-83), and advisory lock 135 (descriptor `identity.lock`). A running `resolve_bylaws` or another writer of the table makes the step skip with `advisory_lock_held_elsewhere` (index.js:7790-7791) and exit 0 with 0 rows. c2 would then see RC=0 and rows unchanged. The "run 1" check in c3 catches it, but only at c3, after the migration is applied and the restore is needed.
Fix: add a c2 post-step check before VACUUM: the job's pipeline_runs row exists, is `completed`, and `records_total=1921`. Say the clean env must not set `PIPELINE_CHAIN`. Whether this changes the `records_meta` that c3 reads (config object) is UNVERIFIED because I did not read the step's run path.

### integration#8 MED: The readers file list (RR-0570) is not in the plan, and nothing says which of them were checked against 419 keys a lot, the five lot-12389 moves and the VACUUM FULL lock.
Evidence: readers of `parcel_maxbld_scenarios` at the board head (grep of src, scripts, mobile; mobile has none):
- src/lib: `report-projection/read-stored.ts:61-64` (queries by parcel_id, `to_regclass` presence check, ORDER BY building_type, field_id); `report-projection/project.ts`; `admin/report-preview-live/stored-page.ts:12`; `admin/funnel.ts:687,884`; `parcels/report-page.ts:24` (comment).
- scripts: `compute-maxbld-scenarios.js`, `.descriptor.json`, `.notes.json`; `lib/compute/compute-maxbld-scenarios.js`; `lib/compute/compute-parcel-cost-estimates.js`; `lib/parcel-cost.js`; `compute-parcel-cost-estimates.descriptor.json`; `analysis/bylaw/generate-maxbld-lineage.mjs`; `analysis/bylaw-validation/golden-lots-cases.mjs` and the `coa-expected/prereg-MB-*.json` files; `scripts/steps/_schema/src-sql-ledger.json` and `step-archetype-census.json`; `scripts/surfaces/parcel_product/F02` and `F17` contract descriptors; `scripts/surfaces/_schema/census/contracts.json`; `scripts/manifest.json`.
- tests: `customer-report-read.logic.test.ts`, `admin-report-preview-live.logic.test.ts`, `parcels-tracked.infra.test.ts`, `factories.ts`, `compute-parcel-cost-scenario.logic.test.ts`, `admin-manifest-utils.logic.test.ts`, `src-sql-ledger.logic.test.ts`, `mctest/followup.logic.test.ts`, the five under `steps/compute_maxbld_scenarios/`, `steps/compute_parcel_cost_estimates/violations.test.ts`, `db/migration-309-parcel-maxbld-scenarios.db.test.ts`, and fixtures `cost/golden-25-scenario-areas.json` and `bylaw-golden-lots/cases.json`.
- The key `compute_maxbld_scenarios_max_detail_keys` is read only by migration 340, the descriptor, `docs/reference/logic-variables-registry.md`, the golden and witness json, `docs/reports/panels/MB-119.json` and the queue (`.cursor/MCBYLAWS-QUEUE.md`).
- `parcel-cost`: `compute_parcel_cost_estimates` reads the table. If cost rows are recomputed from stored scenarios later, the five lot-12389 moves to not_buildable change its input. I did not read the cost step's code (UNVERIFIED).
- Launchd jobs (board-commit, board-ff, board-rebuild, two board-browser) are board only: board-commit.zsh and board-ff.zsh contain no DB, dblock or SUITE reference; `nightly.mjs:37` skips on SUITE.lock held. Nothing in launchd touches dev. `~/Buildo-scratch/dblock` and `dblock-teststack` are empty now and `SUITE.lock` is absent.
- The VACUUM FULL ACCESS EXCLUSIVE lock (a few seconds, MB119 measured 6 s) blocks `read-stored.ts` reads, so a dev report or admin preview page open during it errors or waits. The plan says "no dev report use" (section 7). It also holds for the 3 h poll window because the step reads and rewrites the table throughout.
Fix: add the file list above to the card (RR-0570) and a line stating that none of these tests runs against dev (they use testcontainers or the test stack; `admin-report-preview-live.logic.test.ts` and `customer-report-read.logic.test.ts` need a check that they read a fixture, not dev; UNVERIFIED).

### integration#9 MED: Several follow-ups after dev moves are in the plan's step 11 only as "task-503 may fold".
Evidence: plan section 10 step 11 and section 0 line 29. Not named: scorecards under pre-approved D-91, the queue rows (MB-113, MB-115, MB-116, MB-119 are named; the scorecards are not), and G-STOR. G-STOR at the pin reads `table_version c5971d8d…` (`docs/reports/storage-gates/MB-27L2-G-STOR.json:29`) and the plan says the job does not touch Layer 2, but c3 storage (section 3) is Layer 3 plus Layer 2 against 1,650, and Q1 allows OVER-LINE. After dev reaches about 1.76 GiB the G-STOR record is stale for storage even though its `table_version` is unchanged.
Fix: add to step 11 an explicit list of what is re-run or re-recorded after PASS: the scorecards, task-503's fold (dev pitched rows), the four queue rows, and the G-STOR storage line. I did not read the D-91 text or task-503 (UNVERIFIED).

### integration#10 LOW: The test-stack side of the rehearsal also writes `pipeline_runs` and holds the stack's lock, which other open lanes may use.
Evidence: plan section 3 p0 (takes the test-stack lock and the suite lock) and section 2 (the post rows are replaced). `_common/rehearse.zsh` waits only on `vitest`. The plan's "no open card names the test stack's scenario rows" rests on a grep of cards (section 2) that I did not repeat.
Fix: none beyond the orchestrator's existing check; list the lanes holding `dblock-teststack` at rehearsal time in step 8.

STATUS note: findings 1 and 2 are the ones that change the lane brief.
