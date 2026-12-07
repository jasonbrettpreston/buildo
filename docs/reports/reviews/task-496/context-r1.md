# Review context for task-496 (no plan id) written 2026-12-07 by backlog-brief.mjs (round 1)

## Task
task-496 DB card: the task-486 recompute, rehearsed on the test stack then run on dev on the operator's typed GO (three fitted rows for every stored lot)
status: LATER · milestone: m-3 · assignee: none · labels: LANE-RECORDS, McBylaws, R02

## Description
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

## Acceptance criteria

## Implementation Plan
#### PLAN-496-v2: GO-2, migration 340 then the one recompute, rehearsed on the test stack, then run on dev on the operator's typed GO (task-496)
Planner, read-only, 2026-12-07. Board head 681859e82 (wf2/board). I re-read every cite at this head. I ran nothing against any database.

Known traps: Spec 137 §7.6 sha256:dd765dcdab10

#### 0. Measured facts this plan rests on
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

#### 1. The dev start state (point 1)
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

#### 2. The rehearsal's start state (point 2)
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

#### 3. The job (point 3)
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

#### 4. Capture files (point 4)
- The dev run moves no repo file. It is rows only. c2 runs the step, not the capture harness, so it writes no golden, witness or trace file.
- task-507's commit already carries the test-stack captures. This follows RR-0791's row (MD:4155) and the test-stack carve-out MD:602.
- RR-0786 c rules "not a re-capture" (MD:4125).
- MB118-339 committed nothing from dev. Its card was closed by records that cite dev/job.log (task-143 notes, the TKT-1 audit line).
- There is no D7 record, loop record or recapture on dev.
- The push needs no commit from this card beyond records: the card's notes and status, and the queue notes on MB-113, MB-115, MB-116 and MB-119, which name the rows in words.

#### 5. Run time (point 5)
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

#### 6. Idempotency (point 6)
- idem#1 MED is fixed in the port, and its site is gone. c1 no longer derives the census.
- The c3 derive gains the guard the seat named: refuse if the groups are empty, or if computed is not 11,526 = 1,921 × 6 (IDEMPOTENCY-LENS.md:20-23).
- idem#2 LOW is fixed, because dev is shared. At step c1-done with APPLY_340=1, c2 requires APPLIED=0, else it dies to r-release (lens :25-29).
- idem#3 LOW is fixed. A missing or changed c1-migs.txt at step c1-done dies to r-release, not r-restore (lens :31-34).
- idem#4 NIT is fixed: the tally must be an object (lens :36-39).
- idem#5 is not applicable: undo.zsh is not ported.
- A separate Sonnet seat reads the pinned blocks as a diff against MB119-RECAP and writes IDEMPOTENCY-LENS.md before the rehearsal. A CRITICAL or HIGH finding is fixed and re-pinned before any start (the RR-0779 item 10 form).

#### 7. What the operator does and when (point 7; RR-0709; operator-hands-before-away)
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

#### 8. The card's form (point 8)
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

#### 9. Open questions for the operator (point 9; RR-0839 checked: no ruling answers these)
- Q1. May the dev run report storage over the 1,650 MiB line and still pass, as RR-0843 allowed the test-stack job?
- Measured on the test stack: 1,762.61 MiB = 1,064.29 + 0.24 + 698.08 (MB119 PASS.txt:10).
- The line is 1,650, provisional until MB-111 (queue ST-3 note).
- RR-0843 covers that one job (MD:4464). task-143 notes :96: "Storage over 1,650 MiB on dev is NOT ruled; ask before GO-2."
- I recommend yes. If no, there is no GO until MB-111, because the run would fail and restore.
- Q2. May the orchestrator run one read-only query set on dev, without taking a lock, while the dev database lock is empty, before the rehearsal (the MD:602 form, section 1 list)? That lets the rehearsal start from dev's measured state.
- I recommend yes.
- If no: rehearse from 419a9d75, the best evidence. A mismatch is then refused at dev c1 with nothing written, at the cost of one more rehearsal and a second GO session.

#### 10. Order of work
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

#### Stale or carried from PLAN-496-v1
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

#### Known traps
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

## Implementation Notes
2026-12-03 order label R02 added (the Options 1 and 2 step it belongs to); records pass, RR-0731, RR-0732.

DATED NOTE 2026-12-04 (board record by the orchestrator; RR-0744 (2026-12-04, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md), operator, verbatim: "Proceed with the big board optimization recommendation"; RR-0544 (larger cards)): this card is now the one card for the dev recompute that stores the fitted rows of tasks 486 and 494 in one run (the plan measured 60 new rows per lot at the pushed tip). Joined into it: task-504 (each labelled dead). Source of the merge: ~/Buildo-scratch/lanes-20261203/plans/PLAN-496-v1.md (not yet plan reviewed). The planner reads the joined cards whole and carries their scope, acceptance lines and rulings; the Files line, the measured size and the conflict check against running lanes are set at the plan stage. No OPT label until the plan review passes (RR-0695).

2026-12-04 RR-0786 b (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4122): scope widened by the operator. The ONE dev recompute pass runs after task-507 folds and stores the rows of tasks 486, 494 and 495 (including task-495's pitched rows, which no card owned: docs/reports/reviews/task-503/GROUNDER-PLAN.md reality-check#1) and the changes of tasks 508, 130 and 507. This overrides the Not in scope line about cards A and B's re-runs and answers task-504's ASKED, NOT RULED line. Expected rows per lot become 419 (415 after tonight's capture plus task-130's 4). The job gets its own rehearsal on the test stack (RR-0786 c); GO-2 is the operator's typed GO (RR-0786 d). Dependencies to add at plan time: tasks 508, 130, 507 folded and migration 339 on dev.

Dated note 2026-12-04 (M-246, prior text kept; RR-0786 · task-496 · Backlog; operator, verbatim: "This is approved as well.")

2026-12-06 TKT-1 audit: RR-0845 (MORNING-DECISIONS.md:4472-4476) 'yes and yes': GO-2 applies migration 340 first, then the recompute, both rehearsed together on the test stack.

DATED NOTE 2026-12-07 (board record by the orchestrator; PLAN-496-v2, ~/Buildo-scratch/lanes-20261207/mcdb496/PLAN-496-v2.md, planner brief PLANNER-BRIEF.md beside it): the plan is posted for its review. Three card changes it names (its section 8 and summary line 9): the Files line is set once to the queue file (the job folder ~/Buildo-scratch/dbjobs/MB119-GO2 is in scratch and is not a repo path); the dependencies gain TASK-508 and TASK-130 (the RR-0786 note above) and TASK-507; the scope line "no existing value moved" is replaced by the end-fingerprint equality with the test-stack rows already verified (228fcf9d, MB119-RECAP PASS.txt) and the old-key-kept check, because RR-0786 b widened the run to carry the changes of tasks 508 and 130, which move values by design. One recompute pass on dev, not a two-run re-capture (RR-0786 c). Open for the operator before the GO: storage over 1,650 MiB on dev (RR-0843 covers the test stack only), and one read-only snapshot of dev before the rehearsal.

## References
- (none)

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
- RR-0477 phone test now; batching rule adopted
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
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards — "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809)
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
- RR-0779 overnight re-capture: ten items approved, tracking card — "all approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4080)
- RR-0777 task-503: Option 5 name, the All the numbers rows, landing names
- RR-0786 icon approved; five counters; one dev pass; two GOs; the capture trap — "This is approved as well." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4123)
- RR-0785 task-512 questions approved: two-tone wordmark, mock size, task-510 line, image script
- RR-0794 the approved report design is draft v3
- RR-0166 Answer ONE-12
- RR-0799 the report value ladder
- RR-0803 task-132 size
- RR-0741 ridge the other way
- RR-0656 costs read Not yet available
- RR-0804 roof pairing table stored now on task-130
- RR-0805 one bounded push of d3ca67d6c approved; the small test fix goes by the small-fix card path, not an orchestrator commit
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
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards (names RR-0544) — "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809)
- RR-0779 overnight re-capture: ten items approved, tracking card (names RR-0779) — "all approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4080)
- RR-0786 icon approved; five counters; one dev pass; two GOs; the capture trap (names task-496, RR-0786) — "This is approved as well." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4123)

## Prior reviews and lane reports
### task-496 (this task)
- docs/reports/lanes/2026-12-04/mcengine495/REPORT.md (lane report naming task-496)
- docs/reports/lanes/2026-12-06/mcengine507/REPORT.md (lane report naming task-496)
### task-486 (dependency)
- docs/reports/reviews/task-486/FINDINGS-PLAN.md
- docs/reports/reviews/task-486/FOLD-CHECK.md
- docs/reports/reviews/task-486/GROUNDER-PLAN.md
- docs/reports/reviews/task-486/TRIAGE-PLAN.md
- docs/reports/reviews/task-486/seat-integration-1.md
- docs/reports/reviews/task-486/seat-reality-check-1.md
- docs/reports/reviews/task-486/seat-regression-1.md
- docs/reports/lanes/2026-12-01/mcauth476/REPORT.md (lane report naming task-486)
- docs/reports/lanes/2026-12-01/mcreport486/REPORT.md (lane report naming task-486)
### task-507 (dependency)
- docs/reports/reviews/task-507/FINDINGS-PLAN.md
- docs/reports/reviews/task-507/FOLD-CHECK.md
- docs/reports/reviews/task-507/GROUNDER-PLAN-r1.md
- docs/reports/reviews/task-507/GROUNDER-PLAN.md
- docs/reports/reviews/task-507/TRIAGE-PLAN-r1.md
- docs/reports/reviews/task-507/TRIAGE-PLAN.md
- docs/reports/reviews/task-507/seat-integration-1.md
- docs/reports/reviews/task-507/seat-reality-check-1.md
- docs/reports/reviews/task-507/seat-regression-1.md
- docs/reports/lanes/2026-12-06/mcengine507/REPORT.md (lane report naming task-507)
### task-508 (dependency)
- docs/reports/reviews/task-508/FINDINGS-PLAN.md
- docs/reports/reviews/task-508/FOLD-CHECK.md
- docs/reports/reviews/task-508/GROUNDER-PLAN.md
- docs/reports/reviews/task-508/TRIAGE-PLAN.md
- docs/reports/reviews/task-508/seat-integration-1.md
- docs/reports/reviews/task-508/seat-reality-check-1.md
- docs/reports/reviews/task-508/seat-regression-1.md
- docs/reports/lanes/2026-12-04/mcengine508/REPORT.md (lane report naming task-508)
### task-130 (dependency)
- docs/reports/reviews/task-130/FINDINGS-PLAN.md
- docs/reports/reviews/task-130/FOLD-CHECK.md
- docs/reports/reviews/task-130/GROUNDER-PLAN-r1.md
- docs/reports/reviews/task-130/GROUNDER-PLAN.md
- docs/reports/reviews/task-130/TRIAGE-PLAN-r1.md
- docs/reports/reviews/task-130/TRIAGE-PLAN.md
- docs/reports/reviews/task-130/seat-integration-1.md
- docs/reports/reviews/task-130/seat-integration-2.md
- docs/reports/reviews/task-130/seat-reality-check-1.md
- docs/reports/reviews/task-130/seat-reality-check-2.md
- docs/reports/reviews/task-130/seat-regression-1.md
- docs/reports/reviews/task-130/seat-regression-2.md
- docs/reports/lanes/2026-12-06/mcengine130/REPORT.md (lane report naming task-130)
- docs/reports/lanes/2026-12-06/mcengine507/REPORT.md (lane report naming task-130)

## Dependencies
- task-486 McReport card 3: Options 1 and 2, the detached house (pitched and flat), end to end with three new fitted rows · status: BUILT
  final summary: Engine half of McReport card 3 (MB-113) landed: the three fitted rows rear_yard_fit_m, wall_storeys_fit and main_wall_height_fit_m in the catalogue and switchboard (RR-0654 items 1 and 2), prereg MB-113-4 with the seven worked examples (RR-0662), the generated declaration and reference docs, red then green through the real hooks; station PASS e80a92c76. The report half, AC 1 and AC 3 are carried by task-491 (dated note 2026-12-02; RR-0691, RR-0693); the dev re-run of the compute job is its own DB card (RR-0696 item 4).

Review round 1: 2 fixed, 0 task, 0 ruling, 6 wontfix, 0 pile; grounder docs/reports/lanes/2026-12-01/mcreport486/GROUNDER.md; triage docs/reports/lanes/2026-12-01/mcreport486/TRIAGE.md
- task-507 McEngine: count the scenarios hidden because nothing fits (scenarios_not_buildable), the count cut from task-130 · status: BUILT
  final summary: task-507 (MB-119), lane mcengine507. Build commit C b10aeffc1 on prereg 1 a8e422cdb and prereg 2 9304f4228: the five Spec 78 P5.11 scenario counters as flat records_meta emits, the INFO check row scenario_census with the two breakdowns capped by compute_maxbld_scenarios_max_detail_keys (migration 340 written, not applied on dev), the declaration in building-types.json, tests first (red.out, green.out; hooks GATE OK). Capture MB119-RECAP PASS on the test stack. Board merge 7ef25cf0b (queue row MB-119); Rule 13 refresh dbb72f266 (D-91). Station PASS on 8eb5115bd. Output review round 1 in four parts (RR-0859): 13 confirmed, all LOW or NIT, piled.

Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 13 pile; grounder docs/reports/lanes/2026-12-06/mcengine507/GROUNDER.md; triage docs/reports/lanes/2026-12-06/mcengine507/TRIAGE.md
- task-508 McEngine: houseplex with fewer than 2 units is not buildable, the floor on the headline floor area behind its own switch, with the stored minimum houseplex_min_units = 2 and migration 339 (cut from task-130, RR-0763) · status: BUILT
  final summary: task-508 (MB-118, MF-118), lane mcengine508, sessions 1 to 12. Build commit D 7cdc9f5e9 on prereg 1 ed18c3ea3 and prereg 2 78bd0b30c (MB-118), after the capture records row 9617ed84d (RR-0791): the houseplex unit floor on gfa_max_m2 (800.50(181)) behind formula:unit_count:increment_3, the stored minimum houseplex_min_units = 2 with migration 339 (written; applied only on the test stack for the capture and undone; dev waits for the operator typed GO, task-143), seed row, descriptor and grandfather entries, catalogue setting, Spec 78 and Spec 131 LC-65 notes, the named re-pins, the regenerated report files and the four capture files (golden 25 = key, 150 of 150 cells). Then the P7 named re-pin 8bc532fef and the 29 scorecard refresh 354274f68 (D-91); station PASS on 354274f68. Output review round 1 inputs ba61298cf, outputs and FINDINGS 74d1c0e6f; round 1 fix 4dc3ee369 (card note, docs only). Board merge 80ef23f5a of the named board commit b0338f0d2 (RR-0806, RR-0807; Spec 137 section 7.4). Station on 80ef23f5a: the first run failed one suite test this card does not touch (STATION-1.fail, the fixture-copy ENOENT of src/tests/backlog/backlog-lane.logic.test.ts) and one re-run with nothing changed PASSED (STATION.pass, 477e529c9), ruled acceptable by the round 2 grounder Wren-Rule-O508b on the mcfix513 precedent. Output review round 2 over the whole merged range: inputs b0be2b2a6, outputs and FINDINGS da32f1782. All commits through the real hooks, none bypassed; no push by the lane.

Review round 1: 1 fixed, 0 task, 0 ruling, 0 wontfix, 5 pile; grounder /Users/brettpreston_macmini/Buildo-scratch/lanes-20261204/mcengine508/s9/aside/GROUNDER.md (round 1 as ruled by Marten-Rule-O508, outputs at 74d1c0e6f); triage /Users/brettpreston_macmini/Buildo-scratch/lanes-20261204/mcengine508/s9/aside/TRIAGE.md

Review round 2: 0 fixed, 0 task, 0 ruling, 0 wontfix, 7 pile; grounder docs/reports/lanes/2026-12-04/mcengine508/GROUNDER.md; triage docs/reports/lanes/2026-12-04/mcengine508/TRIAGE.md
- task-130 3.1 Houseplex with fewer than 2 units: catalogue row change behind its own switch sets... · status: BUILT
  final summary: Work commits on wf2/mcengine130: c37d0a266 (A, prereg-MF-117-1 round 242, MF-117 panel), 23a56326a (B, prereg-MB-117-1 round 243), a76f2aa7c (prereg-MB-117-2 round 250, rules [M-199] only; grounder Knot-Rule-S130 remedy for the gate refusal FAIL:C:not-ruled), 7441fe00f (D: the four suite rows suite_interior_sqm, host_interior_sqm, suite_interior_pitched_sqm, host_interior_pitched_sqm on house_with_secondary_suite at increment 6 with their own formula switches, fitted_family.headline_pairing, four switches, four labels, Spec 78 and 69a notes, increment6-suite-size and the increment5-fitted-family P1, R5 and ridge locks, the named re-pins, the generators with every --check green, MB-117 panel, loop record round-91; red at C 45 failures red.out, green at D 136/136 green.out), a8d2dcaff (the increment2-revisions:172 flat-tag re-pin, 21 to 23 ids, plan correction by Knot-Rule-S130; green-repin.out). Station PASS on a8d2dcaff. Output review round 1: code-review lens in three parts (170,280 characters; size RR-0825, parts RR-0835), 15 findings; grounder Stint-Rule-O130: 8 CONFIRMED all LOW or NIT pile, 7 REJECTED; outcomes check: checked 8 ids. Deviations on the card: plan section 4 golden sentence, prereg 2, the increment2-revisions re-pin, switches ship on. DoD #6 (the queue rows) is the orchestrator's at the fold.

Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 8 pile; grounder docs/reports/lanes/2026-12-06/mcengine130/GROUNDER.md; triage docs/reports/lanes/2026-12-06/mcengine130/TRIAGE.md
