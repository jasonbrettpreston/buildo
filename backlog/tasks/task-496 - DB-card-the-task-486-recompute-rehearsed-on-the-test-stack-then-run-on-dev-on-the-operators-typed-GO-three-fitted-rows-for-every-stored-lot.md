---
id: TASK-496
title: >-
  DB card: the task-486 recompute, rehearsed on the test stack then run on dev
  on the operator's typed GO (three fitted rows for every stored lot)
status: LATER
assignee: []
created_date: '2026-12-03T14:58:00Z'
updated_date: '2026-12-07T13:31:00Z'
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
# PLAN-496-v3: GO-2, migration 340 then the one recompute, rehearsed on the test stack, then run on dev on the operator's typed GO (task-496)
Planner, read-only, 2026-12-07. Board head 7560a30ab (wf2/board). Since v2's head (681859e82) only backlog task files changed (git diff --stat). I re-read every cite at this head. I ran nothing against any database. The only thing I ran was rowcheck.cjs and one awk listing, both on two row-dump files, output to stdout only (section 0).

Known traps: Spec 137 §7.6 sha256:dd765dcdab10

## 0. Measured facts this plan rests on
**The pin and the code.**
- task-507 is folded at cc64627fb. The commits after it change only queue and backlog records.
- Nothing from task-130 or task-507 is on origin. origin/wf1/mb-rulings is e256c0d85, and the board is 138 commits ahead of it. So the dev run uses board code. RR-0856 1 B rules no push before task-503 folds (MD:4540-4542).
- The capture tree of MB119-RECAP (a8e422cdb plus the pinned patch) is blob-equal to cc64627fb for every compute input. I checked this with git hash-object on cap/ against git rev-parse cc64627fb. The files:
- the compute module and catalogue.js;
- the descriptor;
- building-types.json, logic_variables.json and layer3-catalogue.json;
- bylaw-layer2-input.json;
- migrations 339 and 340;
- golden-25 expected.jsonl.
- The grounder also matched scripts/lib/step/index.js.
- The diff from a8e422cdb to cc64627fb itself is 134 files. It includes the compute module and the descriptor, because task-507's patch was committed. That diff is not what matters. The blob equality of the capture tree is.

**The test stack now.**
- 804,899 rows with fingerprint 228fcf9d2344cf838c221a348bdf4f75 (MB119-RECAP teststack/PASS.txt:2, :12).
- 339 and 340 undone; 313 schema_migrations rows (teststack/UNDO.txt:3).
- 338 is held, not applied (job.log:531).

**Dev, as last recorded.**
- 338 applied 2026-12-05 19:28:49 (MF110-338/dev/job.log).
- 339 applied 2026-12-05 19:28:51, checksum ff0803427d5a. c3 PASS; job closed 19:28:52 (MB118-339/dev/job.log:38-48, :65, :69; RUN.md:3).
- 340 has never run on dev.
- The scenarios table was last compared on 2026-11-17: 624,325 rows, fingerprint 419a9d75f0092b84fcd453f59487d516, and the eight Layer 2 counts, all SAME as the test stack then (mcbylaws/inc6/recap/compare-dev-test-20261117.out:1-10). No job record writes dev scenarios after that date.

**Start-state copies.**
- mcbylaws/inc6/recap/teststack/pre-inc6-table.copy: 624,325 lines, sha 2b337c84 (checked), fingerprint 419a9d75. This equals dev's last known state.
- dbjobs/MB118-RECAP/teststack/pre-mb118-table.copy: fingerprint f93ab24c.
- dbjobs/MB119-RECAP/teststack/pre-mb119-table.copy: 797,215 rows, fingerprint 9ef9b208.
- All three have 17 columns per line.

**Old-row moves from dev's start to the end state.** I ran rowcheck.cjs on files, stdout only. The inputs were inc6 recap teststack/c1-rows.tsv (624,325 lines, the 419a9d75 start) and MB119-RECAP teststack/c3-rows.tsv (the 228fcf9d end).
- Result: "PASS: old 624325 new 804899; missing 0; added 180574; old rows changed: sha 624325, value/unit 2, status 5, flags 5".
- A read-only awk listing names the five moved keys. All are on lot 12389, and each is a move to not_buildable (task-508's houseplex minimum):
- 12389|detached_houseplex|gfa_max_m2: status computed>not_buildable, value 76.61219999999999|m2 > \N|m2, flags moved;
- 12389|detached_houseplex|unit_area_m2: status not_evaluated>not_buildable, flags moved;
- 12389|detached_houseplex_garden_suite|addon_main_gfa_m2: status computed>not_buildable, value 76.61219999999999|m2 > \N|m2, flags moved;
- 12389|detached_houseplex_garden_suite|addon_suite_gfa_a_m2: status not_evaluated>not_buildable, flags moved;
- 12389|detached_houseplex_garden_suite|addon_suite_gfa_b_m2: status not_evaluated>not_buildable, flags moved.
- This agrees with the grounder's per-stage figures: D7 0/0/0, MB118 2/5/5, MB119 0/0/0.

**Lot 173273, detached_house, on the test stack after MB119 (teststack/c3-rows.tsv).**
- rear_yard_fit_m 16.01135972461274 (16.01136 at 5 decimal places), wall_storeys_fit 2, main_wall_height_fit_m 5.236.
- The seven pitched rows: depth_fit_pitched_m 13.95032, height_fit_pitched_m 5.976, main_wall_height_fit_pitched_m 3.476, rear_yard_fit_pitched_m 15.24968, roof_allowance_pitched_m 3.252, storeys_fit_pitched 2, wall_storeys_fit_pitched 1.

**Other facts.**
- The compute does not read migration 338's keys: "reach" appears 0 times in the descriptor.
- G-STOR at the pin reads table_version c5971d8d…: docs/reports/storage-gates/MB-27L2-G-STOR.json:29, equal to bylaw-layer2-input.json:4. It was last changed by b10aeffc1 (task-507).
- Free disk 35 GiB. No ~/Buildo-wt-dbj-340 exists.

## 1. The dev start state
- Files cannot give dev's current fingerprint, rows, lot stamps or run-gate row. We know only that 338 and 339 are applied and 340 is not.
- Precedent: MB118-339 and MF110-338 read dev only inside c1, after the GO (MB118-339/dev/job.log:1-14; MF110-338/dev/job.log first lines).
- The only earlier pre-run dev read was ruled for one case (MD:602, "one read-only dev-vs-test comparison ... when the dev dblock is empty"). That makes it open question Q2.
- The read-only check list, one query set in a read-only session:
- fingerprint, rows, lots, rows per lot and per type;
- schema_migrations 338, 339 and 340 with checksums;
- the two migration keys;
- the 37 declared settings values;
- the lot stamp pair and count;
- the eight Layer 2 counts;
- the run-gate row (MB119 c1.zsh:61-62);
- non-idle sessions;
- storage MiB.
- Who runs them: the orchestrator, only if Q2 is yes. Lanes never touch a database. If Q2 is no, the same checks run in dev c1 after the GO, before any lock, and a mismatch refuses with nothing written.

## 2. The rehearsal's start state
**Reading (planner, not a ruling).** The rehearsal starts from a test stack equal to dev's start.
- What the rules hold:
- Spec 137:122: "Every DB job is rehearsed on the local test stack first (MCINC-7: the real commit hooks run on the rehearsal), then runs under the operator's go."
- Spec 08:533: "The job runs end to end first on the local test stack ... The target is a setting of the job (JOB_TARGET=teststack), never an edited copy of its blocks."
- Neither text names a start state. I read "end to end" as the path dev will take. From today's stack, run 1 would write 0 new and 0 updated rows. It would not exercise the 180,574 inserts, the 624,325 rewrites, the bloat VACUUM FULL clears, the restore of a 624k-row copy, or the timing.
- The test-stack writes rest on RR-0709 item 1 (MD:3657, "test-stack rehearsals may run") and RR-0845 (MD:4475). No new operator word is needed.

**The steps.**
- (a) 339 is applied, as on dev.
- (b) 340 stays absent.
- (c) The scenarios table is loaded from the copy whose fingerprint equals dev's: pre-inc6-table.copy (419a9d75), unless Q2's read shows another fingerprint. Then the matching copy from section 0 is used. If none matches, stop and report.
- 338 stays unapplied, because the compute does not read it.
- \copy has no column list. If the column order were wrong, the in-transaction verify fails and rolls back (section 3, p0).

**The current post rows.**
- Before p0 loads the start copy, p0 takes a whole-table copy of the stack's current rows (804,899, 228fcf9d) to <job>/teststack/pre-p0-post-table.copy, with its sha.
- Who reads those rows: no open card names the test stack's scenario rows. I grepped open cards for test stack and 55322:
- task-34 concerns D7 capture files, not rows;
- task-491 reads dev;
- task-503 reads dev.
- The one possible reader is the RR-0798 report walk. Its walk servers read the test stack (MD:4198, the RR-0779 reading). The orchestrator confirms whether that walk is still owed.
- If it is owed, p0 reloads the kept copy after the rehearsal (SRC=post, verify END_FP). Otherwise the copy is kept and nothing reads it.

## 3. The job
**Folder and names.**
- Folder: ~/Buildo-scratch/dbjobs/MB119-GO2. Token: `OPERATOR-GO MB119-GO2`.
- Job tree: ~/Buildo-wt-dbj-340, detached at PIN cc64627fb, both node_modules linked, made by the orchestrator. This is the MB118-339 RUN.md:6 form; the tree name follows common.zsh:13.
- Hooks tree: ~/Buildo-wt-dbj-340hk, made by rehearse.zsh and kept.
- Why this name: the precedent names a migration job MB<row>-<migration> (MB118-339) and a capture MB<row>-RECAP. This job is both a migration and a recompute, and the ruling calls it GO-2 (RR-0786 d, MD:4125).

**RECORDS 4 (~/Buildo-scratch/lanes-20261202/OPT-LANE-PHONE-RECORDS.md:595-610), item by item.**
- "A job folder in the compute-run form ... not the migration blocks" (:602): met. The MB119 blocks are the compute-run form. Their c2 also applies the migration (migrate.js --only), as RR-0845 requires.
- "A test-stack rehearsal with the real hooks" (:603): met by rehearse.zsh, its hooks step and REHEARSAL.pass.
- "His typed GO holding ~/Buildo-scratch/dblock" (:604): met by the token and the dev database lock.
- The checks it lists (:598): see c3. "+9 rows per lot" is now +94, under RR-0786 b.
- G-STOR (:605): this job does not touch Layer 2. G-STOR at the pin reads c5971d8d… (G-STOR.json:29, equal to bylaw-layer2-input.json:4). Storage is measured at c3, and Q1 is the one open storage item.
- "Job 2 is not needed" (:606): carried.

**Form.**
- One folder run twice with only JOB_TARGET switched. The pin and BLOCKS.sha256 do not change between the two runs (the MB118-339 form).
- The dev branch comes from _common/common.zsh:5-9:
- 127.0.0.1:54322/postgres, container supabase_db_Buildo, the dev database lock ~/Buildo-scratch/dblock/;
- CLEAN_DB through the repo env file by DOTENV_CONFIG_PATH;
- the D-83 PG_* check (_common c1.zsh:22).
- The test stack keeps the pinned tsenv.zsh (MB119 expect.zsh:48-50).
- MB119 expect.zsh:46-47 refuses every target but the test stack. The port replaces that refusal with the two-target switch; any other value still refuses.
- c1 sources rehearsal-gate.zsh with RG_JOB=$NI, RG_REPO=$WT and RG_BRANCH=HEAD (common.zsh:76). The dev target refuses without a current REHEARSAL.pass (rehearsal-gate.zsh:36-56).
- Every block refuses unless GO equals the token. rehearse.zsh sets it for the test stack only (_common rehearse.zsh:13).

**Pins (expect.zsh).**
- PIN cc64627fb.
- MIGF, MIGBLOB and MIGSHA for 339 and 340 (MB119 expect.zsh:19-22).
- START_FP 419a9d75…, START_ROWS 624,325, RPP_OLD 325, per type 52/52/61/52/56/52.
- KEYS_OLD = a byte copy of MB118-RECAP keys/inc6-517df6c22.json (325 keys). KEYS_NEW = a byte copy of MB119-RECAP keys/patched-a8e422cdb.json (419). The added list (94 a lot) is derived by keys.cjs --diff.
- ROWS_NEW 804,899 and per type 65/69/74/69/73/69.
- RUN1_WANT 1921|180574|624325. "updated" counts content_sha rewrites: every old row's content_sha moves (rowcheck: sha 624325). It does not mean old values move.
- MOVES_WANT: exactly the five lot-12389 keys of section 0, with their before and after status and value. The counts are value/unit 2, status 5, flags 5. They come from the lane's first dry test (the rowcheck run plus the key listing on the two files), then are typed into expect.zsh before the pin. The basis is the per-stage figures D7 0/0/0, MB118 2/5/5 and MB119 0/0/0.
- END_FP 228fcf9d2344cf838c221a348bdf4f75 (MB119 PASS.txt:12).
- CENSUS_WANT: 11526 / 11502 / 24 / 38 / 6, P_ne 0, H_ne 6 (MB119 PASS.txt:7).
- LOT_TV/LOT_EV/LOTS: 07bc0ba7…|1c29ca3f…|440093.
- The eight Layer 2 counts (compare-dev-test-20261117.out:3-10).
- SETTINGS_WANT: the config object of MB119 run 1's records_meta, from teststack/c3-run1-meta.json, sha-pinned in keys/, without 340's key.
- AUDIT_WANT, read from the catalogue at PIN (layer3-catalogue.json:139-151):
- 0 for every asserted pair: storeys_fit/fitted_storeys_above_max (:140), height_fit_m/fitted_height_above_max (:141), main_wall_height_fit_m/fitted_main_wall_above_max (:142), addon_height_fit_m/fitted_height_above_max (:145), addon_main_wall_height_fit_m/fitted_main_wall_above_max (:146), wall_storeys_fit_pitched/fitted_storeys_above_max (:149), floor_above_walls_fit_m2/fitted_attic_test_changes (:150), height_fit_pitched_m/fitted_height_above_max (:151);
- pinned exact counts for the two kind-expected pairs: addon_storeys_fit/fitted_storeys_above_max (:144, "expected until the Option 5 pitched card (RR-0740 item 2)") and wall_storeys_fit_pitched/fitted_ridge_runs_other_way (:148, RR-0741).
- The cohort counts of those two pairs are in no file: the row dumps carry no reason column. The orchestrator takes them with one read-only count by (field_id, reason) on the test stack's current post rows, before p0. The lane types them into expect.zsh before the pin. If any asserted pair is not 0 there, stop and report.
- L2_LINE 1650. STORAGE_OVER is report by default (Q1).
- VERIFY_FAIL restore.
- POLL_MAX 180, which is 180 × 60 s = 3 h per c2 run. This is the planner's estimate, about 2.5 times the expected run of about 4,200 s. On expiry c2 dies with "→ next: c2", the step left running and not stopped (MB119 c2.zsh:69 form). The driver writes a kept HOLD with both locks held. There is no kill and no restore, because a live step may be writing.

**p0 (test stack only; refuses JOB_TARGET=dev).**
- Takes the test-stack database lock and the suite lock.
- If 339 is absent, runs `scripts/migrate.js --only=339`, dry run first, then checks checksum ff080342… and key value|md5 2|6e03f8d8 (MB119 c2.zsh:34-42 form).
- \copy of the whole current table to pre-p0-post-table.copy, with its sha.
- One transaction:
- DELETE, then \copy from the chosen source copy after checking its sha;
- inside the same transaction, before COMMIT, a DO block counts the rows and computes the fingerprint, and RAISE EXCEPTION rolls back unless they equal the source's (624,325 and 419a9d75; or 804,899 and END_FP for SRC=post);
- COMMIT.
- Releases both locks. The MB119 pipeline_runs rows (4470, 4471) stay.

**c1 (no write before the locks).**
- Target host, D-83 on dev, the rehearsal gate.
- Job tree at PIN and clean, with the pinned migration blobs (common.zsh:68-75).
- START_FP, rows, lots, per lot and per type; stored keys = KEYS_OLD; lot stamps; the eight Layer 2 counts; population plus the golden union = 1,921.
- 339 must be 1|1 and pinned (APPLY_339=0). 340 must be 0|0 (APPLY_340=1). Anything else refuses. c1-migs.txt is written with its sha.
- The 36 settings present before 340 must equal SETTINGS_WANT. Retired keys are absent.
- The run-gate row must be t (MB119 c1.zsh:61-62).
- No non-idle session and no step running; disk at least 6 GiB; the memory floor.
- Then: the suite lock and the database lock; PR0; the whole-table copy <target>/pre-go2-table.copy with its sha; c1-rows.tsv; the snapshot (snap.sql.txt).
- The restore file is written and verified: undo of 340 only; the job's pipeline_runs (id > PR0); DELETE plus \copy.
- The census is not derived at c1 (MB119 c1.zsh:69-70). The start rows hold content from before task-508. The expectation is CENSUS_WANT.

**c2 (write).**
- 340 by `scripts/migrate.js --only=340`, dry run first, then checks: recorded once, 26fdae45…, and 50|3126e7f3 (MB119 c2.zsh:27-43). 339 is not applied again and must stay recorded once.
- 37 declared keys present; retired keys absent.
- Pre-start checks: the table is untouched (START_FP), the lot stamps are unchanged, no step running.
- ONE pass of the step, started detached from the job tree under CLEAN_DB and caffeinate -i, with no arguments (descriptor argv []).
- The step file runs as main (scripts/lib/step/index.js:7835-7842).
- The RC line comes from the same subshell wrapper as MB119's runcap (c2.zsh:20): the step's output goes to <target>/step.out, then `print "RC=$?" >> step.out`.
- It is polled by pid and must end RC=0.
- Why one pass: RR-0786 c, "dev gets one recompute pass, not a re-capture" (MD:4125); LOOKAHEAD-GROUNDING-20261204.md:47; task-143 notes :96, "ONE recompute pass (not a re-capture)".
- rows_back must be 804,899.
- VACUUM FULL of parcel_maxbld_scenarios. Rows stay 804,899.
- MB119 measured 2,220,122,112 bytes before and 1,115,987,968 after, in 6 s (job.log:657-661).
- It holds an ACCESS EXCLUSIVE lock on that table for seconds and needs about 1.1 GB of temporary disk.
- It runs inside the database lock.

**c3 (read-only; these checks are the tests).**
- 804,899 rows, 1,921 lots, 419 a lot, the per-type counts. Stored keys = KEYS_NEW.
- rowcheck c1 against c3: missing 0, added exactly KEYS_NEW minus KEYS_OLD on every lot (180,574).
- "No existing value moved" in pinned form: the old rows whose value/unit, status or flags moved must be exactly MOVES_WANT (value/unit 2, status 5, flags 5, the five lot-12389 keys with their before and after). Any other move fails c3.
- Fingerprint = END_FP.
- Exactly one job run (id > PR0), completed, = RUN1_WANT.
- 339 and 340 each recorded once and pinned.
- Census (census.cjs check): the five counters = CENSUS_WANT; the identities; P_ne and H_ne by SQL; exactly one scenario_census audit row, INFO, truncated flags false, no undeclared key.
- Golden 25: 150 of 150 (verify-g25.cjs).
- Lot 173273, detached_house, status computed: round(rear_yard_fit_m, 5) = 16.01136, wall_storeys_fit = 2, main_wall_height_fit_m = 5.236. The seven pitched rows go to PASS.txt for the orchestrator's read (RR-0786; task-143 notes :96 step 9).
- Audit counts by (field_id, reason) from the table's reason column = AUDIT_WANT: 0 for the asserted pairs, the pinned counts for the two expected pairs. This count is new code in this port; MB119's c3 has no such query.
- layer2_table_version = 07bc0ba7 on every row; one settings, catalogue and switchboard sha set.
- The snapshot: every other logic_variables and schema_migrations row is unchanged.
- Storage after the vacuum: scenarios + population + Layer 2 against 1,650. With Q1 yes it is reported as "OVER-LINE" and passes. With Q1 no it fails.

**c4.** Writes C4-DONE, releases the locks and keeps the state. Dev gets no undo: 340 stays.

**Failure.**
- job.zsh, the MB119 driver, turns a failed c1 into r-release.
- A failed c2, or a failed c3 data check, becomes r-restore: one transaction (undo 340; delete the job's runs; DELETE plus \copy), verified by count, fingerprint, dump and snapshot.
- Then HOLD.txt is written.
- After C4-DONE there is never a restore.

**Start and status.**
- start.zsh launches job.zsh detached. It refuses without the token or the target, and while HOLD.txt exists.
- To start again after a HOLD:
1. The orchestrator reads HOLD.txt.
2. On a new plan, the orchestrator moves HOLD.txt aside with mv (never rm). This is the driver's own way out (job.zsh wayout).
3. Only then does start.zsh run: by the orchestrator on the test stack, and by the operator typing the start line again on dev.
- status.zsh prints one line: RUNNING <block>, PASS, or HOLD <block> rc=N: <reason> | restore: <result>.

**Locks.**
- The suite lock is held from c1 to c4, r-release or r-restore. No suite runs for about 70 min, so lanes hold their station runs.
- The database lock is held for the job's life: dblock-teststack in the rehearsal, dblock on dev.

**rehearse.zsh (the _common form, teststack only).**
- R0, the red check on the real stack: c1 must refuse with nothing written. It runs only when the stack's fingerprint differs from START_FP. Otherwise rehearse.zsh records "R0 already shown", and the refusal is proved by the lane's dry test with a wrong START_FP.
- Then p0; c1, c2 and c3 with timings; the hooks in ~/Buildo-wt-dbj-340hk (step-validate --staged and gate.mjs --ci --base e256c0d85; 08_agents.md:533); r-restore, with the fingerprint equal to c1's.
- REHEARSAL.pass is written once, last.
- The rehearsal must also show, in the bare-step form that MB119 did not exercise (MB119 ran the capture harness):
- the step writes its pipeline_runs row;
- it writes the scenario_census audit row;
- step.out ends RC=0.
- The MB118-339 M14 order guard (rehearse.zsh:20-21) is dropped.
- A second rehearsal: _common rehearse.zsh:24 refuses while the kept hooks tree exists, and jobs never remove worktrees (rehearse.zsh:9; MB118-339 RUN.md:30, "the operator removes the hooks worktree"). Removing ~/Buildo-wt-dbj-340hk is the operator's step, in his own terminal: `git worktree remove --force ~/Buildo-wt-dbj-340hk`.
- After the rehearsal the test stack holds dev's start state with 339 applied, and the post rows are kept in pre-p0-post-table.copy. p0 with SRC=post reloads them if the RR-0798 walk needs them (section 2).

## 4. Capture files
- The dev run moves no repo file. It is rows only. c2 runs the step, not the capture harness, so it writes no golden, witness or trace file.
- task-507's commit already carries the test-stack captures (RR-0791 row, MD:4155; carve-out MD:602). RR-0786 c says "not a re-capture" (MD:4125).
- MB118-339 committed nothing from dev; task-143 closed on records citing dev/job.log.
- The push needs no commit from this card beyond records: the card's notes and status, and the queue notes on MB-113, MB-115, MB-116 and MB-119, rows named in words.

## 5. Run time
**Measured.**
- MB119-RECAP job.log: c1 16 s (:519); c2 7,416 s for two runs from a 415 start (:669), with rows at 804,899 by 22:41:41 (:629); VACUUM FULL 6 s (:657-661); c3 7 s; c4 0 s; undo 2 s.
- MB118-RECAP run 1 from 624,325 rows at 325 a lot: 3,705.9 s, 61.8 min (cap golden post duration_ms 3705888). c1 15 s, c3 7 s.

**Estimates.**
- The job: about 65 to 72 min, on either target. Dev-equals-test is UNVERIFIED.
- The rehearsal: about 80 to 90 min (p0 and r-restore unmeasured; gate --ci over 138 commits unmeasured).
- From now to GO-ready: plan fold and review about 1 h; lane build about 1 to 1.5 h; the test-stack count read minutes; the lens about 0.5 h; the rehearsal about 1.5 h. About 4 to 4.5 h in all.
- From GO to PASS: about 65 to 75 min.

## 6. Idempotency
- idem#1 MED: fixed. c1 no longer derives the census. The c3 derive refuses empty groups, and refuses computed not equal to 11,526 = 1,921 × 6 (IDEMPOTENCY-LENS.md:20-23).
- idem#2 LOW: fixed. At step c1-done with APPLY_340=1, c2 requires APPLIED=0, else it dies to r-release.
- idem#3 LOW: fixed. A bad c1-migs.txt at c1-done goes to r-release.
- idem#4 NIT: fixed. The tally must be an object.
- idem#5: not applicable, because there is no undo.zsh.
- A separate Sonnet seat reads the pinned blocks as a diff against MB119-RECAP (IDEMPOTENCY-LENS.md) before the rehearsal. A CRITICAL or HIGH finding is fixed and re-pinned (the RR-0779 item 10 form).

## 7. What the operator does and when (RR-0709; operator-hands-before-away)
- When he is back, he answers Q1 and Q2. Q1 is needed before the GO; Q2 is best answered before the rehearsal.
- If a second rehearsal is ever needed, he removes the hooks tree as in section 3.
- At the GO, in his own terminal and present at the start (task-143 notes :96):
`cd ~/Buildo-scratch/dbjobs/MB119-GO2 && export JOB_TARGET=dev GO='OPERATOR-GO MB119-GO2' && zsh -f blocks/start.zsh`
- Until PASS (about 70 min): the Mac stays awake, OrbStack and the dev container stay up, and there is no dev report use and no dev step run.
- Status: `zsh -f ~/Buildo-scratch/dbjobs/MB119-GO2/blocks/status.zsh`.
- The GO covers on dev:
- one schema_migrations row and one logic_variables row (340, value 50);
- 180,574 new rows;
- 624,325 rows whose content_sha is rewritten, of which exactly the five pinned lot-12389 rows change value, status or flags;
- one pipeline_runs row;
- a VACUUM FULL of that one table;
- the automatic restore on failure.
- It does not cover production.
- On PASS, dev/PASS.txt holds: rows and per lot; run 1; END_FP; the five pinned moves; the census; golden 150/150; lot 173273's three and seven values; the audit counts; storage.
- On HOLD, status prints the reason and the restore result.
- After a confirmed restore, dev is back at the c1 state: same fingerprint, 340 absent, 339 kept, locks released.
- The orchestrator reads HOLD.txt and, on a new plan, moves it aside with mv. Only then does the operator type the start line again.
- The operator removes nothing.

## 8. The card's form
- The Files line is set once, in the Description. It names only the queue file for the row notes.
- The job folder is scratch and is not a repo path (rule-lists.mjs:362).
- The task file and docs/reports/reviews/task-496/ are always allowed (check-task-files.mjs:70).
- Records commits stage no code file (check-task-files.mjs:11).
- Labels and priority: priority high is already set. The label LANE-RECORDS is kept: RR-0709's "settings (I believe)" (MD:3655) is a belief, not a ruling, and this card changes no setting file.
- Dependencies: the card already lists TASK-486, TASK-507, TASK-508 and TASK-130. The precondition "migration 339 on dev" is met (MB118-339/dev/job.log:38-48, :65).
- Acceptance: the card's line "no existing value moved" stays, in a pinned form. The card gets a dated note with the exact wording that remains: "no existing value, status or flags moved except the five pinned moves of lot 12389 (task-508's houseplex minimum: value/unit 2, status 5, flags 5)". RR-0786 b covers only the changes of tasks 508, 130 and 507.
- Its line "audit counts 0" reads: 0 for the asserted pairs, the pinned counts for the two expected pairs (layer3-catalogue.json:144, :148).
- Tests: the c3 checks. The red direction is shown by the lane's dry tests on files:
- rowcheck plus the move listing on the inc6 c1-rows.tsv against MB119 c3-rows.tsv must give exactly MOVES_WANT, and must fail with one key removed from the 94-key list or with a changed MOVES_WANT;
- census.cjs check with a changed counter, and with empty groups, must fail;
- the lot-173273 check fed 16.01137 must fail;
- c1's start-fingerprint check with a wrong START_FP must refuse;
- the rehearsal gate with JOB_TARGET=dev and no pass must refuse.
- On the stack, R0 (when it applies) is the red, and the rehearsal PASS is the green.
- Review: the normal plan review with a separate grounder. The re-run-safety seat reads the pinned blocks. There is no output review range, because there is no repo diff (precedents task-511, task-517, task-143). Close evidence: REHEARSAL.pass, dev/PASS.txt and c3-values.txt, plus the records commit sha. DoD #2 and #4 map to the dry tests and c3.
- Size: a scratch job folder and one records commit.

## 9. Open questions for the operator (RR-0839 checked: no ruling answers these)
- Q1. May the dev run report storage over the 1,650 MiB line and still pass, as RR-0843 allowed the test-stack job?
- The measured test-stack figure, 1,762.61 MiB = 1,064.29 + 0.24 + 698.08, was taken after the job's VACUUM FULL of the scenarios table (MB119 PASS.txt:10; job.log:657-661). Without the vacuum the scenarios table alone was 2,220,122,112 bytes.
- The line is 1,650, provisional until MB-111 (queue ST-3 note).
- RR-0843 covers that one job (MD:4464). task-143 notes :96: "Storage over 1,650 MiB on dev is NOT ruled; ask before GO-2."
- I recommend yes. If no, there is no GO until MB-111.
- Q2. May the orchestrator run one read-only query set on dev, without a lock, while the dev database lock is empty, before the rehearsal (the MD:602 form, section 1 list)?
- I recommend yes.
- If no, rehearse from 419a9d75. A mismatch is refused at dev c1 with nothing written, at the cost of one more rehearsal and a second GO session.

## 10. Order of work
1. Orchestrator: plan review; card note on the acceptance wording; priority high and LANE-RECORDS kept; dependencies already set.
2. Operator: Q1 and Q2.
3. If Q2 is yes, the orchestrator runs the dev read and picks the matching copy, or stops.
4. Lane mcdb496: build MB119-GO2. The first dry test derives MOVES_WANT. Then the other dry tests. No database.
5. Orchestrator: the read-only test-stack count by (field_id, reason) on the current post rows. The lane types the counts in and pins BLOCKS.sha256.
6. Orchestrator: make ~/Buildo-wt-dbj-340 at cc64627fb.
7. Sonnet seat: IDEMPOTENCY-LENS.md.
8. Orchestrator, with the test stack free and no suite: rehearse.zsh (p0 keeps the post copy), giving REHEARSAL.pass. If the RR-0798 walk needs it, reload the post copy.
9. Orchestrator: record on the card; hand the operator the line.
10. Operator: the typed GO, present.
11. Orchestrator: read PASS.txt. task-503 may fold. Records commit; station; his push.

## Stale or carried from PLAN-496-v1
- Stale:
- the tip 7fec3208e and the MB113-RECAP name;
- 385 a lot and 739,585 rows;
- the INC6 form;
- the two-run harness;
- storage 1,563 projected;
- run time 45 to 90 min;
- one run or three (ruled, RR-0786 b);
- J9 (RR-0786 b, c);
- the recapture commit (none);
- the card shape.
- Carried:
- the (field, reason) audit counts, now with the catalogue cites;
- lot 173273;
- layer2_table_version from the lot stamp;
- the locks;
- the G-STOR item (cited in section 3);
- RECORDS 4 (cited item by item in section 3).
- Joined: task-504's rows (RR-0744) are inside the 419.

## Known traps
1: not applicable, no repo test or count pin moves; every count lives in the scratch job folder's expect.zsh
2: not applicable, the dev run writes no repo file and the only repo path is the hand-written queue row note
3: applies, section 10 step 11 (the records commit names queue rows in words)
4: applies, section 0 (every cite read at 7560a30ab; MB119-RECAP is read only, and the port writes a new folder)
5: not applicable, a database job changes no page table key, response fixture, page golden or landing sample
6: not applicable, no new repo file under any chk3 component glob; the job folder lives outside the repo
7: not applicable, no repo file changes, so no test turns red and no exact-list or count pin moves
8: applies, section 3 c1 and c3 (fingerprints from parcel_maxbld_scenarios at c1 and c3; run figures from the job's pipeline_runs.records_meta; audit counts from the table's reason column; layer2_table_version from the lot stamps; settings from logic_variables at c1)
9: not applicable, the dev run writes no golden member; task-507's captures came from the test-stack harness
10: applies, section 8 (the Files line is set once in the Description)
11: applies, section 3 rehearse.zsh (REHEARSAL.pass written once, last; dev PASS.txt once)
12: not applicable, no UI change; the database job alters no layout at 375px or tablet
13: not applicable, no copy or placeholder text changes; stored values replace the dash with no wording change
14: applies, the "Stale or carried from PLAN-496-v1" section and section 6 (task-504, the v1 items, MB119 idem#1 to #5)

## Changes from v2
- plan-compliance-inc-1#1 and plan-compliance-ms-1#1 (HIGH):
- section 0: the measured rowcheck figures and the five keys;
- section 3: the RUN1_WANT wording and the MOVES_WANT pin and c3 check;
- section 7: the GO scope;
- section 8: the acceptance wording and the card note;
- section 10 step 4.
- plan-compliance-inc-1#2, plan-compliance-ms-1#2, plan-compliance-plan-protocol#2:
- section 3: AUDIT_WANT with catalogue cites :140-151 and the two expected pairs :144 and :148 pinned;
- section 8: the audit line;
- section 10 step 5.
- plan-compliance-inc-1#3 and plan-compliance-plan-protocol#3:
- section 2: relabelled as a Reading, with the Spec 137:122 and Spec 08:533 quotes and RR-0709 item 1 and RR-0845;
- the post-row copy and its readers (section 2; p0 in section 3; rehearse.zsh).
- plan-compliance-inc-1#5, plan-compliance-ms-1#5, plan-compliance-plan-protocol#6: section 3, the RECORDS 4 item-by-item cite.
- plan-compliance-inc-1#6, plan-compliance-ms-1#3, plan-compliance-plan-protocol#5: section 8 labels and priority; section 10 step 1.
- plan-compliance-ms-1#4, plan-compliance-plan-protocol#1: section 8, the dependencies sentence.
- plan-compliance-plan-protocol#7: G-STOR cited (G-STOR.json:29, bylaw-layer2-input.json:4), sections 0 and 3.
- plan-error-paths#2: POLL_MAX 180 and the kept HOLD on expiry (section 3).
- plan-error-paths#4: the p0 verify inside the transaction before COMMIT (section 3).
- plan-error-paths#5: HOLD.txt moved aside by mv by the orchestrator on a new plan (sections 3 and 7); "Nothing is removed by hand" removed.
- plan-error-paths#7: R0 only when the fingerprint differs from START_FP; the operator's hooks-tree removal (sections 3 and 7).
- Corrections from the grounder's checks:
- section 0: capture tree blob-equal to cc64627fb; the 134-file diff stated;
- section 3: the RC wrapper for the bare step; the bare-step proof added to the rehearsal's purpose;
- the (field, reason) count named as new code;
- Q1 reworded to include the VACUUM FULL.
- Rejected, unchanged: plan-compliance-inc-1#4, plan-compliance-plan-protocol#4, plan-error-paths#1, plan-error-paths#3, plan-error-paths#6.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-12-03 order label R02 added (the Options 1 and 2 step it belongs to); records pass, RR-0731, RR-0732.

DATED NOTE 2026-12-04 (board record by the orchestrator; RR-0744 (2026-12-04, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md), operator, verbatim: "Proceed with the big board optimization recommendation"; RR-0544 (larger cards)): this card is now the one card for the dev recompute that stores the fitted rows of tasks 486 and 494 in one run (the plan measured 60 new rows per lot at the pushed tip). Joined into it: task-504 (each labelled dead). Source of the merge: ~/Buildo-scratch/lanes-20261203/plans/PLAN-496-v1.md (not yet plan reviewed). The planner reads the joined cards whole and carries their scope, acceptance lines and rulings; the Files line, the measured size and the conflict check against running lanes are set at the plan stage. No OPT label until the plan review passes (RR-0695).

2026-12-04 RR-0786 b (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4122): scope widened by the operator. The ONE dev recompute pass runs after task-507 folds and stores the rows of tasks 486, 494 and 495 (including task-495's pitched rows, which no card owned: docs/reports/reviews/task-503/GROUNDER-PLAN.md reality-check#1) and the changes of tasks 508, 130 and 507. This overrides the Not in scope line about cards A and B's re-runs and answers task-504's ASKED, NOT RULED line. Expected rows per lot become 419 (415 after tonight's capture plus task-130's 4). The job gets its own rehearsal on the test stack (RR-0786 c); GO-2 is the operator's typed GO (RR-0786 d). Dependencies to add at plan time: tasks 508, 130, 507 folded and migration 339 on dev.

Dated note 2026-12-04 (M-246, prior text kept; RR-0786 · task-496 · Backlog; operator, verbatim: "This is approved as well.")

2026-12-06 TKT-1 audit: RR-0845 (MORNING-DECISIONS.md:4472-4476) 'yes and yes': GO-2 applies migration 340 first, then the recompute, both rehearsed together on the test stack.

DATED NOTE 2026-12-07 (board record by the orchestrator; PLAN-496-v2, ~/Buildo-scratch/lanes-20261207/mcdb496/PLAN-496-v2.md, planner brief PLANNER-BRIEF.md beside it): the plan is posted for its review. Three card changes it names (its section 8 and summary line 9): the Files line is set once to the queue file (the job folder ~/Buildo-scratch/dbjobs/MB119-GO2 is in scratch and is not a repo path); the dependencies gain TASK-508 and TASK-130 (the RR-0786 note above) and TASK-507; the scope line "no existing value moved" is replaced by the end-fingerprint equality with the test-stack rows already verified (228fcf9d, MB119-RECAP PASS.txt) and the old-key-kept check, because RR-0786 b widened the run to carry the changes of tasks 508 and 130, which move values by design. One recompute pass on dev, not a two-run re-capture (RR-0786 c). Open for the operator before the GO: storage over 1,650 MiB on dev (RR-0843 covers the test stack only), and one read-only snapshot of dev before the rehearsal.

DATED NOTE 2026-12-07 (board record by the orchestrator; PLAN-496-v3 replaces v2 after the plan grounder Marlin-Rule-P496 ruled round 1, docs/reports/reviews/task-496/GROUNDER-PLAN.md): the earlier note today said the scope line "no existing value moved" is replaced; that is withdrawn (findings plan-compliance-inc-1#1 and plan-compliance-ms-1#1, CONFIRMED HIGH). The check stays, in a pinned form, with this wording: "no existing value, status or flags moved except the five pinned moves of lot 12389 (the houseplex minimum of task-508: value/unit 2, status 5, flags 5)". The line "audit counts 0" reads: 0 for the asserted pairs, the pinned counts for the two expected pairs (layer3-catalogue.json:144 and :148). Priority high and the label LANE-RECORDS are kept.
<!-- SECTION:NOTES:END -->
