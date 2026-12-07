---
id: TASK-496
title: >-
  DB card: the task-486 recompute, rehearsed on the test stack then run on dev
  on the operator's typed GO (three fitted rows for every stored lot)
status: LATER
assignee: []
created_date: '2026-12-03T14:58:00Z'
updated_date: '2026-12-07T13:18:00Z'
labels:
  - LANE-RECORDS
  - McBylaws
  - R02
milestone: m-3
dependencies:
  - TASK-486
  - TASK-507
  - TASK-508
  - TASK-130
priority: high
type: build
ordinal: 3980
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings: every stored lot gets the three fitted rows task-486 added (rear_yard_fit_m, wall_storeys_fit, main_wall_height_fit_m), so the report's Option 2 lines show real figures in place of the dash, and the operator can walk task-491 on lot 173273.

type: build

Files: .cursor/MCBYLAWS-QUEUE.md

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md): RR-0696 item 4 (the recompute is a separate database card, split from task-486). RR-0709 "1 yes 2 yes - I guess we need a card or we will forget or can it can ride on another - ensure the right lane label and high prioirty in the queue - settings (I believe)" (1: rehearse on the test stack now; 2: this card).

Scope: task-486's own Job 1, the scenarios compute job, as a rehearsed database job.
1. A job folder in the compute-run form (the planner block names the form: ~/Buildo-scratch/lanes-20261202/OPT-LANE-PHONE-RECORDS.md, RECORDS 4, lines 595-610).
2. A test-stack rehearsal with the job and the real hooks (Spec 137 rule 9), by the orchestrator, on the operator's go-ahead of RR-0709.
3. The checks the job must make: no existing value moved; the new rows per lot as counted at the plan stage; audit counts 0; lot 173273 reads rear_yard_fit_m 16.01136, wall_storeys_fit 2, main_wall_height_fit_m 5.236.
4. The dev run only on the operator's own typed GO, while he is present, holding the database lock.

Open at the plan stage: the G-STOR re-bind question the task-486 card names; the command and its run time (about 98 minutes by an earlier note, unverified).

Not in scope: production; migration 338 (tasks 142 and 143); the re-runs that cards A and B (tasks 494 and 495) will need when they land; any code change to the compute step.

Depends on: task-486 (BUILT and pushed).

Size: a job folder and records; no review-range diff expected.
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

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
# PLAN-496-v2: GO-2, migration 340 then the one recompute, rehearsed on the test stack, then run on dev on the operator's typed GO (task-496)
Planner, read-only, 2026-12-07. Board head 681859e82 (wf2/board). I re-read every cite at this head. I ran nothing against any database.

Known traps: Spec 137 §7.6 sha256:dd765dcdab10

## 0. Measured facts this plan rests on
- task-507 is folded at cc64627fb. HEAD 681859e82 adds only one queue line on top of it (git diff --stat cc64627fb HEAD).
- Nothing from task-130 or task-507 is on origin. origin/wf1/mb-rulings is e256c0d85, and the board is 138 commits ahead of it. So the dev run uses board code. This matches RR-0856 1 B: no push before task-503 folds (MD:4540-4542).
- The compute inputs at cc64627fb are byte-equal to MB119-RECAP's capture tree. I compared the git blobs of these files: the compute module, catalogue.js, the descriptor, building-types.json, logic_variables.json, layer3-catalogue.json, bylaw-layer2-input.json, migrations 339 and 340, and golden-25 expected.jsonl. The only other changes between a8e422cdb and cc64627fb are board tooling: backlog-fold.mjs and backlog-lane.mjs.
- The test stack now holds:
- 804,899 rows with fingerprint 228fcf9d2344cf838c221a348bdf4f75 (MB119-RECAP teststack/PASS.txt:2, :12);
- 339 and 340 both undone, with 313 schema_migrations rows (teststack/UNDO.txt:3);
- 338 held and not applied (job.log:531).
- Dev, as last recorded:
- 338 was applied on 2026-12-05 at 19:28:49 (MF110-338/dev/job.log).
- 339 was applied on 2026-12-05 at 19:28:51, checksum ff0803427d5a. c3 passed and the job closed at 19:28:52 (MB118-339/dev/job.log:38-48, :65, :69; RUN.md:3).
- 340 has never run on dev. No dev folder in dbjobs/ applies it.
- Dev's scenarios table was last compared on 2026-11-17: 624,325 rows, fingerprint 419a9d75f0092b84fcd453f59487d516, equal to the test stack then (mcbylaws/inc6/recap/compare-dev-test-20261117.out:1-10). Nothing in the job records writes dev scenarios after that date. The queue text says dev Layer 3 stays at increment-5 content (MD:602).
- Three start-state copies exist, each with its sha file verified. The fingerprints chain together:
- mcbylaws/inc6/recap/teststack/pre-inc6-table.copy: 624,325 lines (wc -l), sha 2b337c84 (checked now), fingerprint 419a9d75 (c1-fp.out). This equals dev's last known state.
- dbjobs/MB118-RECAP/teststack/pre-mb118-table.copy: 624,325 rows, fingerprint f93ab24c, the post-D7 test-stack state.
- dbjobs/MB119-RECAP/teststack/pre-mb119-table.copy: 797,215 rows, fingerprint 9ef9b208, the post-MB118 state.
- All three have 17 columns per line.
- Lot 173273, detached_house, on the test stack after MB119 (teststack/c3-rows.tsv):
- rear_yard_fit_m = 16.01135972461274, which is 16.01136 at 5 decimal places;
- wall_storeys_fit = 2;
- main_wall_height_fit_m = 5.236;
- the seven pitched rows: depth_fit_pitched_m 13.95032, height_fit_pitched_m 5.976, main_wall_height_fit_pitched_m 3.476, rear_yard_fit_pitched_m 15.24968, roof_allowance_pitched_m 3.252, storeys_fit_pitched 2, wall_storeys_fit_pitched 1.
- The compute step does not read migration 338's keys: "reach" appears 0 times in the descriptor.
- Free disk is 35 GiB (df). No ~/Buildo-wt-dbj-340 worktree exists.

## 1. The dev start state (point 1)
- Files cannot tell us dev's current fingerprint, row count, lot stamps or run-gate rows. We only know 338 and 339 are applied and 340 is not.
- Precedent: neither dev job read dev before the GO. MB118-339 and MF110-338 read dev only inside their c1, after the GO (MB118-339/dev/job.log:1-14, c1 preconditions at 19:28:50-51; MF110-338/dev/job.log first lines).
- The only earlier read-only dev read before a run was ruled for that one case: MD:602, "Condition: one read-only dev-vs-test comparison ... when the dev dblock is empty". No rule allows such a read in general. So it is open question Q2.
- The read-only checks, one query set in a read-only session:
- scenarios fingerprint (the expect.zsh fp form), rows, lots, rows per lot and per type;
- schema_migrations rows for 338, 339 and 340, with checksums;
- the logic_variables rows for houseplex_min_units and compute_maxbld_scenarios_max_detail_keys;
- the 37 declared settings values;
- the lot stamp pair and count;
- row counts of the eight Layer 2 input tables;
- the run-gate row (MB119 c1.zsh:61-62);
- non-idle sessions;
- storage MiB.
- Who runs them: the orchestrator, only if Q2 is yes. Lanes never touch a database. If Q2 is no, the same checks run inside dev c1 after the GO, read-only and before any lock (the precedent form). A mismatch there refuses with nothing written.

## 2. The rehearsal's start state (point 2)
- Ruling: rehearse from a test stack equal to dev's start. This is the stricter reading.
- Spec 137 rule 9 (137_mcqueue.md:122) says "Every DB job is rehearsed on the local test stack first".
- MCINC-7 (08_agents.md:533) says "The job runs end to end first on the local test stack". It adds that the target is a setting of the job, "never an edited copy of its blocks".
- The memory rule rehearse-db-jobs-and-id-ledger.md item 1 says the same.
- Starting from today's test stack would rehearse a different job: run 1 would write 0 new and 0 updated rows. It would skip the 180,574 inserts, the 624,325 rewrites, the bloat that VACUUM FULL clears, the restore of a 624k-row copy, and the real timing.
- What the job's own checks can and cannot prove:
- The end state does not depend on the start. content_sha comes from the inputs, so dev's end fingerprint must equal 228fcf9d if the inputs are equal. c3 pins this.
- The start-dependent figures (run 1 new and updated rows, the restore) are only exercised from an equal start.
- So the test stack is put into dev's state first:
- (a) migration 339 is applied, as on dev;
- (b) 340 stays absent, as on dev;
- (c) the scenarios table is loaded from the copy whose fingerprint equals dev's.
- That copy is pre-inc6-table.copy (419a9d75) unless Q2's read shows otherwise. Then the matching copy from section 0 is used instead. If none matches, stop and report.
- 338 is left unapplied on the test stack, because the compute does not read it (section 0).
- Copy order: the copies are made by \copy without a column list. All three have 17 columns, but the column order is not checked. p0 refuses unless the loaded fingerprint equals the copy's recorded one, so a wrong order fails closed.

## 3. The job (point 3)
**Folder and names.**
- Folder: ~/Buildo-scratch/dbjobs/MB119-GO2.
- Go token: `OPERATOR-GO MB119-GO2`.
- Job tree: ~/Buildo-wt-dbj-340, detached at PIN cc64627fb, both node_modules linked, made by the orchestrator. This is the MB118-339 RUN.md:6 form; the tree name follows common.zsh:13.
- Hooks tree: ~/Buildo-wt-dbj-340hk, made by rehearse.zsh and kept.
- Why this name: the precedent names a migration job MB<row>-<migration> (MB118-339) and a capture MB<row>-RECAP. This job is a migration plus a recompute, and the ruling calls it GO-2 (RR-0786 d, MD:4125).

**Form.**
- The blocks are ported from MB119-RECAP blocks/. One folder is run twice with only JOB_TARGET switched: teststack for the rehearsal, then dev. The pin and BLOCKS.sha256 do not change between the two runs (the MB118-339 form).
- The dev branch comes from _common/common.zsh:5-9:
- WANT_HP 127.0.0.1:54322/postgres, container supabase_db_Buildo, the dev database lock ~/Buildo-scratch/dblock/;
- CLEAN_DB through the repo env file by DOTENV_CONFIG_PATH;
- the D-83 check of PG_* against DATABASE_URL (_common c1.zsh:22).
- The test-stack branch stays the pinned tsenv.zsh (MB119 expect.zsh:48-50).
- MB119 expect.zsh:46-47 refuses every target but the test stack. The port replaces that refusal with this two-target switch. Any other value still refuses.
- c1 sources rarms/night-tools/rehearsal-gate.zsh with RG_JOB=$NI, RG_REPO=$WT and RG_BRANCH=HEAD (common.zsh:76). Dev therefore refuses unless REHEARSAL.pass names the current blocks digest, a test-stack target, hooks_rc=0, origin_tip=PIN and table_version c5971d8d9cb0 (rehearsal-gate.zsh:36-56).
- Every block refuses unless GO equals the token, on both targets. rehearse.zsh sets it for the test stack only (_common rehearse.zsh:13).

**Pins (expect.zsh).**
- PIN cc64627fb; job tree clean at PIN.
- MIGF, MIGBLOB and MIGSHA for 339 and 340, from MB119 expect.zsh:19-22.
- START_FP 419a9d75…, START_ROWS 624,325, RPP_OLD 325, per type 52/52/61/52/56/52.
- KEYS_OLD = a byte copy of MB118-RECAP keys/inc6-517df6c22.json (325 keys). KEYS_NEW = a byte copy of MB119-RECAP keys/patched-a8e422cdb.json (419 keys). The added list (94 a lot) is derived by keys.cjs --diff, not typed.
- ROWS_NEW 804,899 and per type 65/69/74/69/73/69 (MB119 expect.zsh:35).
- RUN1_WANT 1921|180574|624325. 180,574 = 1,921 × 94. Every old row is expected to move, as in MB118 run 1, which moved all 624,325 rows (MB118-RECAP PASS.txt:4).
- END_FP 228fcf9d2344cf838c221a348bdf4f75 (MB119 PASS.txt:12).
- CENSUS_WANT: computed 11526, permitted 11502, not_permitted 24, not_buildable 38, not_evaluated 6, P_ne 0, H_ne 6 (MB119 PASS.txt:7).
- LOT_TV/LOT_EV/LOTS 07bc0ba7b615…|1c29ca3f7e13…|440093 (MB119 expect.zsh:24-26).
- Layer 2 input row counts, the same on dev and on the test stack on 2026-11-17 (compare-dev-test-20261117.out:3-10):
- bylaw_resolution_results 127,626,970;
- bylaw_resolution_option_results 19,804,185;
- bylaw_resolution_lot_stamps 440,093;
- bylaw_resolution_units 1,025;
- bylaw_resolution_texts 2,874;
- parcels 496,536;
- parcel_abutments 1,674,346;
- parcel_maxbld_population 1,897.
- SETTINGS_WANT = the config object of MB119 run 1's records_meta, copied from teststack/c3-run1-meta.json into keys/ with its sha. compute_maxbld_scenarios_max_detail_keys is excluded, because 340 inserts it.
- L2_LINE 1650. STORAGE_OVER is report by default (Q1).
- VERIFY_FAIL is restore.
- POLL_MAX: keep MB119's value.

**p0 (test stack only; refuses JOB_TARGET=dev): puts the test stack into dev's state.**
- Takes the test-stack database lock and the suite lock.
- Migration 339 only if absent: `scripts/migrate.js --only=339`, dry run first. Then it checks the checksum ff080342… and key value|md5 2|6e03f8d8 (the MB119 c2.zsh:34-42 form).
- Then, in one transaction: DELETE, then \copy from the chosen start copy after checking its sha.
- Verifies 624,325 rows and the fingerprint 419a9d75, then releases both locks.
- The job's pipeline_runs rows from MB119 (4470, 4471) stay.

**c1 (no write before the locks).**
- Checks the target host, D-83 on dev and the rehearsal gate.
- Checks the job tree is at PIN and clean, with the pinned migration blobs (common.zsh:68-75).
- Checks the start state:
- START_FP, rows, lots, per lot and per type;
- stored keys = KEYS_OLD;
- the lot stamp pair;
- the eight Layer 2 counts;
- population, plus the golden union, = 1,921.
- Migrations: 339 must be 1|1 with the pinned checksum, value and md5 (APPLY_339=0). 340 must be 0|0 (APPLY_340=1). Anything else refuses. c1-migs.txt is written with its sha.
- The 36 declared settings present before 340 must have values equal to SETTINGS_WANT. Retired keys must be absent.
- The run-gate row must be t (MB119 c1.zsh:61-62). If it is not, run 1 would be a gated skip.
- No non-idle session and no capture or step process; disk ≥ 6 GiB; memory floor.
- Then it takes the suite lock and the database lock and records PR0. It writes the whole-table copy <target>/pre-go2-table.copy with its sha, the row dump c1-rows.tsv and the state snapshot (snap.sql.txt, 11 fields).
- It writes and verifies the restore file (restore.sql.txt):
- the guarded undo of exactly the migrations this job applied (340 only);
- the job's pipeline_runs rows (id > PR0);
- DELETE plus \copy.
- Change from MB119: the census is no longer derived at c1. MB119 derived it from the stored table (c1.zsh:69-70). Here the start rows hold content from before task-508, so that derivation would be wrong. The expectation is the pinned CENSUS_WANT instead.

**c2 (write).**
- 340 by `scripts/migrate.js --only=340`, dry run first, only if APPLY_340=1. Then checks: recorded once, checksum 26fdae45…, key value|md5 50|3126e7f3 (MB119 c2.zsh:27-43).
- 339 is not applied again. It must stay recorded once.
- Every declared key is present (37) and retired keys are absent.
- Pre-start checks: the table is untouched (START_FP), the lot stamps are unchanged, and no capture is running.
- ONE pass of the step. It is started detached from the job tree under CLEAN_DB and caffeinate -i, with no arguments, because the descriptor's argv is []. The step file runs when it is the main module (scripts/lib/step/index.js:7835-7842). It is polled by pid, and its out file must end RC=0.
- This is one pass, not MB119's capture harness with its second rerun-zero run. RR-0786 c says "dev gets one recompute pass, not a re-capture" (MD:4125). The grounded proposal behind it says "ONE recompute pass on dev, not a two-run re-capture" (LOOKAHEAD-GROUNDING-20261204.md:47). task-143's ruled order says "8 GO-2 ... ONE recompute pass (not a re-capture)" (task-143 card, notes :96).
- The orchestrator's message says "two runs". The ruling and the order note say one pass, so the plan uses one. The rerun-zero proof of this same code was 1921|0|0 on 2026-12-06 (MB119 PASS.txt:4).
- rows_back must be 804,899.
- Then VACUUM FULL of parcel_maxbld_scenarios. Rows must still be 804,899 after it.
- It belongs on dev. MB119 measured 2,220,122,112 bytes before and 1,115,987,968 after, in 6 s (job.log:657-661). The storage figure the operator is asked about is the after-vacuum one.
- It holds an ACCESS EXCLUSIVE lock on that one table for a few seconds. Readers of the table, such as report pages, wait for those seconds.
- It needs temporary disk about the size of the new table (about 1.1 GB).
- It runs inside the database lock.

**c3 (read-only; these checks are the tests).**
- Rows 804,899, 1,921 lots, 419 a lot, and the per-type counts.
- Stored keys = KEYS_NEW.
- rowcheck c1 against c3: every old key kept (missing 0). The new keys are exactly KEYS_NEW minus KEYS_OLD on every lot (180,574). Value and status moves are recorded as evidence.
- The fingerprint equals END_FP. This proves the dev rows equal the rows already verified on the test stack.
- Exactly one job run (id > PR0), completed, with records_total|new|updated = RUN1_WANT.
- Migrations: 339 and 340 each recorded once with the pinned checksums and values.
- Census (census.cjs check):
- the five counters of the run = CENSUS_WANT;
- the identities hold;
- P_ne and H_ne are taken from the post table by SQL;
- exactly one audit row scenario_census, status INFO, with both truncated flags false and no undeclared key.
- Golden 25: 150 of 150 cells equal the key (verify-g25.cjs; the key at PIN is the same blob as MB119's).
- Lot 173273, detached_house, status computed: round(rear_yard_fit_m, 5) = 16.01136, wall_storeys_fit = 2, main_wall_height_fit_m = 5.236. The seven pitched rows are printed to PASS.txt for the orchestrator's read (RR-0786; task-143 notes :96 step 9).
- Audit counts by (field_id, reason), on the card's acceptance "audit counts 0":
- must be 0: storeys_fit/fitted_storeys_above_max, height_fit_m/fitted_height_above_max, main_wall_height_fit_m/fitted_main_wall_above_max, addon_height_fit_m and addon_main_wall_height_fit_m with their reasons;
- recorded only: addon_storeys_fit/fitted_storeys_above_max. This is carried from PLAN-496-v1 §1.
- layer2_table_version = 07bc0ba7 on every row, and there is one settings, catalogue and switchboard sha set.
- The state snapshot: every other logic_variables row and every other schema_migrations row is unchanged.
- Storage after the vacuum: scenarios + population + Layer 2, measured and reported against 1,650. With Q1 yes it is "OVER-LINE" and still passes. With Q1 no it fails.

**c4.** Writes C4-DONE, releases both locks and keeps the state. Dev gets no after-PASS undo: 340 stays. The MB119 undo/ folder is not ported.

**Failure.**
- job.zsh, the MB119 driver, turns a failed c1 into r-release.
- A failed c2, or a failed c3 data check, becomes r-restore. That is one transaction: undo 340, delete the job's runs, then DELETE plus \copy of the c1 copy. It is verified by count, fingerprint, row dump and snapshot.
- Then the driver writes HOLD.txt.
- After C4-DONE there is never a restore.

**Start and status.**
- start.zsh launches job.zsh detached (setsid, nohup, caffeinate -is). It refuses without the token, the target, or while HOLD.txt exists.
- status.zsh prints one line: RUNNING <block>, PASS, or HOLD <block> rc=N: <reason> | restore: <result>.

**Locks.** The suite lock is held from c1 to c4, r-release or r-restore. No suite runs on the host for about 70 minutes, so lanes hold their station runs. The database lock is held for the job's life: dblock-teststack in the rehearsal, dblock on dev.

**rehearse.zsh (the _common form, teststack only).**
- R0, the red check on the real stack: c1 against today's test stack must refuse with nothing written, because START_FP 419a9d75 ≠ 228fcf9d.
- p0.
- c1, c2, c3, with timings.
- Hooks in ~/Buildo-wt-dbj-340hk: step-validate --staged, and gate.mjs --ci --base e256c0d85 (the merge-base of PIN and origin; 08_agents.md:533).
- r-restore. The fingerprint must equal c1's.
- REHEARSAL.pass is written once, last.
- The MB118-339 order guard on M14's pass (rehearse.zsh:20-21) is dropped as not relevant.
- After the rehearsal the test stack holds dev's start state with 339 applied. A later consumer that wants the post rows on the test stack re-runs the job on teststack (about 70 min).

## 4. Capture files (point 4)
- The dev run moves no repo file. It is rows only. c2 runs the step, not the capture harness, so it writes no golden, witness or trace file.
- task-507's commit already carries the test-stack captures. This follows RR-0791's row (MD:4155) and the test-stack carve-out MD:602.
- RR-0786 c rules "not a re-capture" (MD:4125).
- MB118-339 committed nothing from dev. Its card was closed by records that cite dev/job.log (task-143 notes, the TKT-1 audit line).
- There is no D7 record, loop record or recapture on dev.
- The push needs no commit from this card beyond records: the card's notes and status, and the queue notes on MB-113, MB-115, MB-116 and MB-119, which name the rows in words.

## 5. Run time (point 5)
**Measured on the test stack.**
- MB119-RECAP (job.log):
- c1 took 16 s (:519);
- c2 took 7,416 s (:669), for two runs from a 415 start: the capture ran from 21:31:39, rows reached 804,899 by 22:41:41 (:629), and the harness ended near 23:33;
- VACUUM FULL took 6 s (:657-661);
- c3 took 7 s (23:34:49-23:34:56);
- c4 took 0 s;
- the undo took 2 s (UNDO console 00:02:24-00:02:26).
- MB118-RECAP, the close analogue, started from 624,325 rows at 325 a lot. Its run 1 took 3,705.9 s, which is 61.8 min (cap golden post: "completed in 3705.9s", duration_ms 3705888). Its c1 took 15 s and c3 7 s (MB118-RECAP job.log DRIVER lines).

**Estimates.**
- Job, on either target: c1 about 20 s, c2 about 62 to 70 min (one pass with 180,574 inserts, against 172,890 in MB118), c3 about 10 s, c4 about 0 s. Total about 65 to 72 min. Dev is the same host with a different container, so I estimate it the same (UNVERIFIED).
- Rehearsal:
- R0 a few seconds;
- p0 a few minutes (the DELETE and \copy of 670 MB is unmeasured);
- the job about 65 to 72 min;
- hooks: minutes, but gate --ci over 138 commits is unmeasured;
- r-restore about 3 to 5 min (estimate, INC6 RUN.md:27).
- Total about 80 to 90 min.

**Clock from now to GO-ready.**
- Plan review and grounder: about 1 h.
- The lane builds and pins the folder, with dry tests: about 1 to 1.5 h. task-517's lane built the MB119 port in about 20 min (REPORT, BRIEF 21:10, blocks 21:13-21:25). This port is larger.
- Job tree: minutes.
- Re-run safety seat: about 0.5 h.
- Rehearsal: about 1.5 h.
- Total about 4 to 4.5 h.

**From GO to PASS:** about 65 to 75 min.

## 6. Idempotency (point 6)
- idem#1 MED is fixed in the port, and its site is gone. c1 no longer derives the census.
- The c3 derive gains the guard the seat named: refuse if the groups are empty, or if computed is not 11,526 = 1,921 × 6 (IDEMPOTENCY-LENS.md:20-23).
- idem#2 LOW is fixed, because dev is shared. At step c1-done with APPLY_340=1, c2 requires APPLIED=0, else it dies to r-release (lens :25-29).
- idem#3 LOW is fixed. A missing or changed c1-migs.txt at step c1-done dies to r-release, not r-restore (lens :31-34).
- idem#4 NIT is fixed: the tally must be an object (lens :36-39).
- idem#5 is not applicable: undo.zsh is not ported.
- A separate Sonnet seat reads the pinned blocks as a diff against MB119-RECAP and writes IDEMPOTENCY-LENS.md before the rehearsal. A CRITICAL or HIGH finding is fixed and re-pinned before any start (the RR-0779 item 10 form).

## 7. What the operator does and when (point 7; RR-0709; operator-hands-before-away)
- When he is back, he answers Q1 and Q2 as yes or no. Q1 is needed only before the GO. Q2 is best answered before the rehearsal.
- At the GO, in his own terminal and present at the start (task-143 notes :96: "operator present at the start"), he types:
`cd ~/Buildo-scratch/dbjobs/MB119-GO2 && export JOB_TARGET=dev GO='OPERATOR-GO MB119-GO2' && zsh -f blocks/start.zsh`
- He keeps running until PASS (about 70 min): the Mac awake, OrbStack and the dev container up, and no dev web report use or dev step run. The c2 pre-start check refuses on a non-idle session.
- Status at any time: `zsh -f ~/Buildo-scratch/dbjobs/MB119-GO2/blocks/status.zsh`.
- What the GO covers on dev:
- one schema_migrations row and one logic_variables row (340, value 50);
- 180,574 new rows and 624,325 rewritten rows in parcel_maxbld_scenarios;
- one pipeline_runs row;
- a VACUUM FULL of that one table;
- on any failure, the automatic restore to the c1 state.
- It does not cover production or any other migration.
- On PASS, status prints PASS. dev/PASS.txt holds:
- rows 804,899 and 419 a lot;
- run 1 1921|180574|624325;
- the end fingerprint 228fcf9d;
- the census line and golden 150/150;
- lot 173273's three values and seven pitched values;
- the audit counts;
- storage MiB and the sum against 1,650.
- 340 stays applied.
- On HOLD, status prints HOLD <block> rc=N: <reason> | restore: RESTORED, or RESTORE NOT CONFIRMED.
- After a confirmed restore, dev is back at the c1 state: same fingerprint, 340 absent, 339 kept, both locks released.
- start.zsh refuses until the orchestrator has read HOLD.txt.
- The operator sends the line status printed. Nothing is removed by hand.

## 8. The card's form (point 8)
- The Files line is written once, in the Description, at this plan stage. It names only repo paths: the queue file for the row notes.
- The job folder is in scratch and is not a repo path. A scratch path would be refused at launch (rule-lists.mjs:362).
- The task file and docs/reports/reviews/task-496/ are always allowed (check-task-files.mjs:70).
- Records commits stage no code file, so the hook exempts them (check-task-files.mjs:11).
- Type stays build. Add the dependencies TASK-508 and TASK-130 (RR-0786 note on the card).
- The acceptance line "no existing value moved" is replaced by the END_FP equality and the old-key-kept check. RR-0786 b widened the run to carry task-508's and task-130's changes, which move values by design. The card gets a dated note for this.
- Tests: the c3 checks are the tests. The red direction is shown without a database by the lane's dry tests on files:
- rowcheck.cjs on MB118-RECAP c1-rows.tsv against MB119-RECAP c3-rows.tsv with the 94-key list must pass, and must fail with one key removed;
- census.cjs check with a changed counter, and with empty groups, must fail (rc 1);
- the lot-173273 check fed 16.01137 must fail;
- the rehearsal gate sourced with JOB_TARGET=dev and no REHEARSAL.pass must print REFUSED (rc 2).
- On the real stack, R0 is the red: c1 refuses on the wrong start fingerprint. The rehearsal PASS is the green.
- Review:
- This plan gets the normal plan review (plan-prep with the line and the traps block, then a separate grounder).
- The job gets the re-run safety seat on the pinned blocks.
- There is no output review range, because there is no repo diff. Precedents: task-511 and task-517 (type job, "a plan review round" not in scope) and task-143 (closed on dev/job.log evidence).
- Close evidence: REHEARSAL.pass, dev/PASS.txt and c3-values.txt, plus the records commit sha.
- DoD #2 and #4 map to the dry red/green tests and the c3 PASS.
- Size: a scratch job folder and one records commit. No review-range diff.

## 9. Open questions for the operator (point 9; RR-0839 checked: no ruling answers these)
- Q1. May the dev run report storage over the 1,650 MiB line and still pass, as RR-0843 allowed the test-stack job?
- Measured on the test stack: 1,762.61 MiB = 1,064.29 + 0.24 + 698.08 (MB119 PASS.txt:10).
- The line is 1,650, provisional until MB-111 (queue ST-3 note).
- RR-0843 covers that one job (MD:4464). task-143 notes :96: "Storage over 1,650 MiB on dev is NOT ruled; ask before GO-2."
- I recommend yes. If no, there is no GO until MB-111, because the run would fail and restore.
- Q2. May the orchestrator run one read-only query set on dev, without taking a lock, while the dev database lock is empty, before the rehearsal (the MD:602 form, section 1 list)? That lets the rehearsal start from dev's measured state.
- I recommend yes.
- If no: rehearse from 419a9d75, the best evidence. A mismatch is then refused at dev c1 with nothing written, at the cost of one more rehearsal and a second GO session.

## 10. Order of work
1. Orchestrator: plan review of this plan, and the card note and dependencies by the CLI.
2. Operator, when back: Q1 and Q2.
3. If Q2 is yes, the orchestrator runs the dev read. If the dev fingerprint is not 419a9d75, pick the matching copy (section 0). If none matches, stop and report.
4. Lane mcdb496: build MB119-GO2, run the dry tests, pin BLOCKS.sha256. No database.
5. Orchestrator: make ~/Buildo-wt-dbj-340 at cc64627fb.
6. Sonnet seat: IDEMPOTENCY-LENS.md. Fix and re-pin on CRITICAL or HIGH.
7. Orchestrator, with the test stack free and no suite running: rehearse.zsh, giving REHEARSAL.pass.
8. Orchestrator: record the timings and digest on the card, and hand the operator the line.
9. Operator: the typed GO, present.
10. Orchestrator: read PASS.txt, including lot 173273. task-503 may fold. Records commit. Station on the tip. The push is his.

## Stale or carried from PLAN-496-v1
- Stale:
- the tip 7fec3208e and pin naming MB113-RECAP;
- 385 a lot and 739,585 rows (now 419 and 804,899);
- the INC6 form (now the MB119 form);
- the two-run capture harness (now one pass);
- storage 1,563 projected (now 1,762.61 measured);
- run time 45 to 90 min unmeasured (now 61.8 min measured);
- "one run or three" (ruled by RR-0786 b);
- the J9 question (answered by RR-0786 b and c, which order the dev pass);
- "recapture commit" (none, RR-0786 c);
- the card-shape question (answered in section 8).
- Carried:
- the (field, reason) audit counts;
- lot 173273's three values;
- layer2_table_version from the lot stamp;
- the locks;
- G-STOR closed (Layer 2 only; task-507's patch re-bound it);
- RECORDS 4 items.
- Joined: task-504's rows (RR-0744) are inside the 419.

## Known traps
1: not applicable, no repo test or count pin moves; every count lives in the scratch job folder's expect.zsh
2: not applicable, the dev run writes no repo file and the only repo path is the hand-written queue row note
3: applies, section 10 step 10 (the records commit names queue rows in words)
4: applies, section 0 (every cite read at 681859e82; MB119-RECAP is read only, never changed, and the port writes a new folder)
5: not applicable, a database job changes no page table key, response fixture, page golden or landing sample
6: not applicable, no new repo file under any chk3 component glob; the job folder lives outside the repo
7: not applicable, no repo file changes, so no test turns red and no exact-list or count pin moves
8: applies, section 3 c1 and c3 (START_FP and END_FP from parcel_maxbld_scenarios at c1 and c3; run figures from the job's pipeline_runs.records_meta; layer2_table_version from the lot stamps at run time; settings from logic_variables at c1)
9: not applicable, the dev run writes no golden member; task-507's captures came from the test-stack harness
10: applies, section 8 (the Files line is set once in the Description)
11: applies, section 3 rehearse.zsh (REHEARSAL.pass written once, last; dev PASS.txt once)
12: not applicable, no UI change; the database job alters no layout at 375px or tablet
13: not applicable, no copy or placeholder text changes; stored values replace the dash with no wording change
14: applies, the "Stale or carried from PLAN-496-v1" section and section 6 (task-504, the v1 items, MB119 idem#1 to #5)
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-12-03 order label R02 added (the Options 1 and 2 step it belongs to); records pass, RR-0731, RR-0732.

DATED NOTE 2026-12-04 (board record by the orchestrator; RR-0744 (2026-12-04, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md), operator, verbatim: "Proceed with the big board optimization recommendation"; RR-0544 (larger cards)): this card is now the one card for the dev recompute that stores the fitted rows of tasks 486 and 494 in one run (the plan measured 60 new rows per lot at the pushed tip). Joined into it: task-504 (each labelled dead). Source of the merge: ~/Buildo-scratch/lanes-20261203/plans/PLAN-496-v1.md (not yet plan reviewed). The planner reads the joined cards whole and carries their scope, acceptance lines and rulings; the Files line, the measured size and the conflict check against running lanes are set at the plan stage. No OPT label until the plan review passes (RR-0695).

2026-12-04 RR-0786 b (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4122): scope widened by the operator. The ONE dev recompute pass runs after task-507 folds and stores the rows of tasks 486, 494 and 495 (including task-495's pitched rows, which no card owned: docs/reports/reviews/task-503/GROUNDER-PLAN.md reality-check#1) and the changes of tasks 508, 130 and 507. This overrides the Not in scope line about cards A and B's re-runs and answers task-504's ASKED, NOT RULED line. Expected rows per lot become 419 (415 after tonight's capture plus task-130's 4). The job gets its own rehearsal on the test stack (RR-0786 c); GO-2 is the operator's typed GO (RR-0786 d). Dependencies to add at plan time: tasks 508, 130, 507 folded and migration 339 on dev.

Dated note 2026-12-04 (M-246, prior text kept; RR-0786 · task-496 · Backlog; operator, verbatim: "This is approved as well.")

2026-12-06 TKT-1 audit: RR-0845 (MORNING-DECISIONS.md:4472-4476) 'yes and yes': GO-2 applies migration 340 first, then the recompute, both rehearsed together on the test stack.

DATED NOTE 2026-12-07 (board record by the orchestrator; PLAN-496-v2, ~/Buildo-scratch/lanes-20261207/mcdb496/PLAN-496-v2.md, planner brief PLANNER-BRIEF.md beside it): the plan is posted for its review. Three card changes it names (its section 8 and summary line 9): the Files line is set once to the queue file (the job folder ~/Buildo-scratch/dbjobs/MB119-GO2 is in scratch and is not a repo path); the dependencies gain TASK-508 and TASK-130 (the RR-0786 note above) and TASK-507; the scope line "no existing value moved" is replaced by the end-fingerprint equality with the test-stack rows already verified (228fcf9d, MB119-RECAP PASS.txt) and the old-key-kept check, because RR-0786 b widened the run to carry the changes of tasks 508 and 130, which move values by design. One recompute pass on dev, not a two-run re-capture (RR-0786 c). Open for the operator before the GO: storage over 1,650 MiB on dev (RR-0843 covers the test stack only), and one read-only snapshot of dev before the rehearsal.
<!-- SECTION:NOTES:END -->
