---
id: TASK-496
title: >-
  DB card: the task-486 recompute, rehearsed on the test stack then run on dev
  on the operator's typed GO (three fitted rows for every stored lot)
status: OPERATOR
assignee:
  - '@lane-mcdb496'
created_date: '2026-12-03T14:58:00Z'
updated_date: '2026-12-25T03:55:00Z'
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
references:
  - docs/reports/reviews/task-496/GROUNDER-PLAN.md
  - docs/reports/reviews/task-496/TRIAGE-PLAN.md
  - docs/reports/reviews/task-496/seat-integration-1.md
  - docs/reports/reviews/task-496/seat-reality-check-1.md
  - docs/reports/reviews/task-496/seat-regression-1.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
  - >-
    compliance:ms-1 backlog/milestones/m-3 -
    increment-1·d-detached-house-+-shared-report-page-.md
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
Grounded: job MB119-GO2 PASS 2026-12-07 on dev (migration 340); its stored figures were later superseded by the recompute of task-571, which is BUILT; lane mcdb496 was retired by the operator, RR-1404, operator, verbatim: '2. done.'; per the orchestrator's record the four held McBylaws rows were applied unchanged after the retirement; the stage 1 build note and context-r2.md of commit 8594b9d84 are carried onto the board in lane mcold588; the close check refuses BUILT or DONE here at leg 3 because no lane report folder holds a TASK file naming task-496.
Recommendation: leave at OPERATOR until the close route of RR-1400 point 1 is ruled; nothing is owed by a lane.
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
# PLAN-496-v5: GO-2, migration 340 then the one recompute, rehearsed on the test stack, then run on dev block by block on the operator's typed GO (task-496)
Planner, read-only, 2026-12-07. Board head 3a42d5fac (wf2/board). Since v4's head (013fc1d66) only records changed (backlog and review files; no scripts, migrations or src). I re-read every cite at this head. I ran nothing against any database.
What I did run, all read-only on files with output to stdout only:
- rowcheck.cjs, once;
- awk, cut, grep and sort on the row dumps and the start copy;
- git rev-list and git hash-object.

Known traps: Spec 137 §7.6 sha256:dd765dcdab10

## 0. Measured facts this plan rests on
**The pin and the code.**
- task-507 is folded at cc64627fb. The commits after it change only records.
- Nothing from task-130 or task-507 is on origin. origin/wf1/mb-rulings is e256c0d85. The board is 141 commits ahead at 013fc1d66; the pin is 137 ahead (git rev-list --count origin/wf1/mb-rulings..cc64627fb). RR-0856 1 B rules no push before task-503 folds (MD:4540-4542).
- The diff from a8e422cdb to cc64627fb is 134 files, because task-507's patch was committed. What matters is that MB119-RECAP's capture tree (a8e422cdb plus the pinned patch) is blob-equal to cc64627fb for every compute input (git hash-object on cap/ against git rev-parse cc64627fb):
  - the compute module, catalogue.js and the descriptor;
  - building-types.json, logic_variables.json and layer3-catalogue.json;
  - bylaw-layer2-input.json;
  - migrations 339 and 340;
  - golden-25 expected.jsonl;
  - scripts/lib/step/index.js (the grounder's check).

**The test stack now.**
- 804,899 rows, fingerprint 228fcf9d2344cf838c221a348bdf4f75 (MB119-RECAP teststack/PASS.txt:2, :12).
- 339 and 340 undone; 313 schema_migrations rows (UNDO.txt:3).
- 338 held (job.log:531).

**Dev, as last recorded.**
- 338 applied 2026-12-05 19:28:49 (MF110-338/dev/job.log).
- 339 applied 19:28:51, checksum ff0803427d5a. c3 PASS; closed 19:28:52 (MB118-339/dev/job.log:38-48, :65, :69).
- 340 never applied.
- Scenarios table at the 2026-11-17 compare: 624,325 rows, fingerprint 419a9d75f0092b84fcd453f59487d516, and the eight Layer 2 row counts all SAME as the test stack (compare-dev-test-20261117.out:1-10). That compare covered counts, not contents.

**The dev-start copy: mcbylaws/inc6/recap/teststack/pre-inc6-table.copy.**
- 624,325 lines, 17 columns, sha 2b337c84 (checked), fingerprint 419a9d75.
- Every row carries layer2_table_version dc2e0e0dc1a3e53d417091444ec491aecb9a42947bff887f2e619be3da0b3d60 (cut -f16 | sort | uniq -c: 624,325 rows). This is not the lot stamp 07bc0ba7.
- The other copies: pre-mb118-table.copy (fingerprint f93ab24c) and pre-mb119-table.copy (fingerprint 9ef9b208).

**Old-row moves from the dev start to the end state.**
- rowcheck on inc6 c1-rows.tsv against MB119 c3-rows.tsv: "PASS: old 624325 new 804899; missing 0; added 180574; old rows changed: sha 624325, value/unit 2, status 5, flags 5".
- The awk listing gives exactly five keys, all lot 12389 going to not_buildable:

| Key | Status | Value/unit | Flags before | Flags after |
|---|---|---|---|---|
| detached_houseplex gfa_max_m2 | computed>not_buildable | 76.61219999999999\|m2 > \N\|m2 | ["front_yard_needs_survey","headline:gfa_flat_m2","phase2_disclosures_not_current","shape_box_assumed","storeys_from_minimum_ceiling"] | [] |
| detached_houseplex unit_area_m2 | not_evaluated>not_buildable | unchanged | ["front_yard_needs_survey","headline:gfa_flat_m2","headline:units_flat","phase2_disclosures_not_current","shape_box_assumed","storeys_from_minimum_ceiling"] | ["front_yard_needs_survey","headline:units_flat","phase2_disclosures_not_current","shape_box_assumed","storeys_from_minimum_ceiling"] |
| detached_houseplex_garden_suite addon_main_gfa_m2 | computed>not_buildable | 76.61219999999999\|m2 > \N\|m2 | the five-word list of gfa_max_m2 | [] |
| detached_houseplex_garden_suite addon_suite_gfa_a_m2 | not_evaluated>not_buildable | unchanged | the same five-word list | [] |
| detached_houseplex_garden_suite addon_suite_gfa_b_m2 | not_evaluated>not_buildable | unchanged | the same five-word list | [] |

- "value/unit 2" means the two rows whose value goes to NULL. The unit stays m2.
- The per-stage figures agree: D7 0/0/0, MB118 2/5/5, MB119 0/0/0.

**Lot 173273, detached_house, after MB119 (c3-rows.tsv).**
- rear_yard_fit_m 16.01135972461274 (16.01136 at 5 decimal places), wall_storeys_fit 2, main_wall_height_fit_m 5.236.
- The seven pitched rows: depth_fit_pitched_m 13.95032, height_fit_pitched_m 5.976, main_wall_height_fit_pitched_m 3.476, rear_yard_fit_pitched_m 15.24968, roof_allowance_pitched_m 3.252, storeys_fit_pitched 2, wall_storeys_fit_pitched 1.

**Storage after MB119.**
- 1064.29|0.24|3.49|698.08 MiB: scenarios | population | street index | Layer 2 (PASS.txt:10).
- The sum 1,762.61 counts fields 1, 2 and 4. The 3.49 street index is not in the sum (c3.zsh:83).

**Other facts.**
- The step's ledger writes pipeline_runs.pipeline (scripts/lib/step/ledger.js:227). The job's rows carry pipeline 'compute_maxbld_scenarios' (MB119 c3.zsh:53-58 found runs 4470 and 4471 with it).
- The compute does not read migration 338's keys.
- G-STOR at the pin reads table_version c5971d8d… (MB-27L2-G-STOR.json:29 = bylaw-layer2-input.json:4).
- Free disk is 35 GiB.

## 1. The dev start state
- Files cannot give dev's current fingerprint, rows, lot stamps, run-gate row or sessions. Precedent: MB118-339 and MF110-338 read dev only inside c1, after the GO.
- The read-only set (Q2), one read-only session, no lock, while the dev database lock is empty:
  - fingerprint, rows, lots, per lot, per type, and the layer2_table_version of the rows;
  - schema_migrations 338, 339 and 340 with checksums;
  - the two migration keys;
  - the 36 declared settings values present before 340 (37 after);
  - the lot stamp pair and count;
  - the eight Layer 2 row counts and the Layer 2 table sizes in MiB;
  - the run-gate row (MB119 c1.zsh:62);
  - the dev-only probes: the pg_stat_activity query of MB119 expect.zsh:107-111 pointed at supabase_db_Buildo, `show dynamic_shared_memory_type`, pgtriple (D-83) and hp;
  - storage.
- Dev's Layer 2 storage, END_FP and the census are expected to equal the test stack's. c1 checks the inputs they depend on (settings, lot stamps, Layer 2 counts), and c3 checks END_FP and the census.
- Who: the orchestrator, only if Q2 is yes. Otherwise the same checks run in dev c1 after the GO, before any lock, and refuse with nothing written.

## 2. The rehearsal's start state
**Reading (planner, not a ruling).**
- Spec 137:122: "Every DB job is rehearsed on the local test stack first (MCINC-7: the real commit hooks run on the rehearsal), then runs under the operator's go."
- Spec 08:533: "The job runs end to end first on the local test stack ... The target is a setting of the job (JOB_TARGET=teststack), never an edited copy of its blocks."
- Neither text names a start state. I read "end to end" as the path dev takes: the 180,574 inserts, the 624,325 rewrites, the vacuum, the restore of a 624k-row copy, and the time.
- The test-stack writes rest on RR-0709 item 1 (MD:3657) and RR-0845 (MD:4475).

**What the test stack is set to.**
- 339 applied, as on dev.
- 340 absent.
- The scenarios table loaded from the copy whose fingerprint equals dev's: the inc6 copy, unless Q2's read shows another, in which case the matching copy is used. If none matches, stop and report.
- 338 stays unapplied. `migrate.js --only` leaves every other pending migration HELD (migrate.js:207-213).

**The current post rows.**
- p0 first copies them (804,899, 228fcf9d) to pre-p0-post-table.copy.
- No open card reads them. The only possible reader is the RR-0798 report walk (MD:4198), which the orchestrator confirms.
- p0 with SRC=post reloads them if needed.

## 3. The job (form B: operator-driven blocks)
**Names.**
- Folder ~/Buildo-scratch/dbjobs/MB119-GO2. Token `OPERATOR-GO MB119-GO2`.
- Job tree ~/Buildo-wt-dbj-340, detached at PIN cc64627fb, with both node_modules linked, made by the orchestrator (MB118-339 RUN.md:6; common.zsh:13).
- Hooks tree ~/Buildo-wt-dbj-340hk, made by rehearse.zsh and kept.
- BRANCH wf2/board.

**RECORDS 4 (OPT-LANE-PHONE-RECORDS.md:595-610), item by item.**
- Compute-run form (:602): met by the MB119 blocks, which also apply the migration.
- Rehearsal with the real hooks (:603): met by rehearse.zsh.
- Typed GO holding the dev lock (:604): met by the token and ~/Buildo-scratch/dblock.
- Checks (:598): see c3.
- G-STOR (:605): this job does not touch Layer 2. Storage is measured at c3, and Q1 is the open storage item.
- "Job 2 is not needed" (:606): carried.

**The form.**
- The MB119 blocks c1, c2, c3, c4, r-release, r-restore and r-keep are run by hand, one by one, on both targets. This is the MB118-339, MF110-338 and _common dev-job form.
- Every block, p0 and every STOP-NOTE line is always run by absolute path, in the form `zsh -f ~/Buildo-scratch/dbjobs/MB119-GO2/blocks/c2.zsh`. rehearse.zsh runs them in the same form.
  - Why: expect.zsh:115 (cap_alive) tests that the step's command line contains blocks/c2.zsh, and the step runs in a subshell of c2 (c2.zsh:61-62).
  - So a relative `zsh -f c2.zsh` makes cap_alive false, and c2.zsh:63 dies to r-restore 20 s after the step starts, with the step alive.
  - MB119's driver always ran the blocks as `zsh -f $NB/$b.zsh` (job.zsh:146), so this never showed there.
- There is no job.zsh driver, no start.zsh and no status.zsh.
- No file exports GO or JOB_TARGET. They come only from the environment of whoever runs the blocks: rehearse.zsh on the test stack, the operator on dev.
- An unset JOB_TARGET refuses. lib.zsh:13 and :21 default to the dev lock and the dev env file, so the expect.zsh switch must not default.
- NS is $NI/$JOB_TARGET everywhere.
- A refusal is rc 2 and stops the chain at once, with no retry loop (integration#5).
- The rehearsal runs exactly the blocks dev runs (regression#3).
- The one block first run on dev is c4. Its release is the same release r-restore runs in the rehearsal (_common rehearse.zsh:8; MF110-338 RUN.md:15, "c4 ... not run in a rehearsal"). Its one new duty, writing PASS.txt, is a file-only dry test.

**Change table (MB119-RECAP/blocks → MB119-GO2/blocks).** I read the lines from the files.

| File:line | From | To |
|---|---|---|
| expect.zsh:10 | JOB=MB119RECAP; GO_WANT "OPERATOR-GO MB119-RECAP" | JOB=MB119GO2; GO_WANT "OPERATOR-GO MB119-GO2" (compared, never exported) |
| expect.zsh:11-12 | PIN a8e422cdb, BASE e256c0d85 | PIN cc64627fb…; BRANCH wf2/board; BASE e256c0d85 (hooks base only) |
| expect.zsh:13-14 | PATCH, PATCH_SHA | deleted |
| expect.zsh:23 | MIGS_FILE=$NI/teststack/c1-migs.txt | $NS/c1-migs.txt, set after NS |
| expect.zsh:27 | TREE_TV, checked on $CAP | TREE_TV kept, checked on $WT (tree_pair) |
| expect.zsh:31-36 | RPP_OLD 415, NEW_PER_LOT 4, FIRST_RUN_WANT 1921\|7684\|797215, PER_TYPE_OLD at 415, KEYS_OLD mb118 file | RPP_OLD 325, NEW_PER_LOT 94, RUN1_WANT 1921\|180574\|624325, PER_TYPE_OLD 52/52/61/52/56/52, KEYS_OLD a byte copy of MB118-RECAP keys/inc6-517df6c22.json, KEYS_ADDED derived by keys.cjs --diff (94) |
| expect.zsh:37 | CENSUS_EXP, the c1-derived file | CENSUS_WANT = keys/census-want.json, a byte copy of MB119 teststack/c3-census-post.json (the derivation over the same end state, tallies included), pinned in KEYS.sha256 |
| expect.zsh (new) | — | START_FP 419a9d75…; START_L2TV dc2e0e0d…; END_FP 228fcf9d…; keys/moves-want.tsv; keys/audit-want.txt; keys/settings-want.json; the eight Layer 2 counts |
| expect.zsh:43 | DISK_NEED 6 GiB | kept |
| expect.zsh:44 | POLL_MAX 1560 | POLL_MAX 180 |
| expect.zsh:45-51 | test stack only: TSENV, CLEAN_DB, WANT_HP 55322, DBCONT, test-stack lock | the two-target switch from _common/common.zsh:4-10, with no default (see below) |
| expect.zsh:52 | CAP=$NI/cap | deleted; WT=$HOME/Buildo-wt-dbj-340; every $CAP use becomes $WT |
| expect.zsh:54 | OWNER mb119recap-$JOB_TARGET | mb119go2-$JOB_TARGET |
| expect.zsh:55 | FULL=$NS/pre-mb119-table.copy | $NS/pre-go2-table.copy |
| expect.zsh:57-59 | STEPF, CAPOUT, TRACE | STEPF kept; CAPOUT and TRACE deleted |
| expect.zsh:65-66 | patch_ok, cap_ok | deleted; tree_ok added (see below) |
| expect.zsh:77-87 | next_for | adds p0-lock, p0-copy, p0-mig, p0-load → p0; capture → c2 kept |
| expect.zsh:94 | r-restore accepts any STOP | dev: the STOP must name r-restore (_common r-restore.zsh:13); test stack: also from step verified, with no STOP (the rehearsal drill) |
| expect.zsh:104-113 | capture_running | kept: pgrep "capture-step-g…\|compute-maxbld-s[c]enarios" (it also matches the bare step), plus the session query on $DBCONT counting usename = 'postgres' in any non-idle state |
| expect.zsh:115-116 | cap_alive, cap_done | kept: cap.pid, cap.out, and the command contains blocks/c2.zsh; the match also accepts a command containing c2.zsh, so a relative start cannot break it |
| expect.zsh:119-120 | SUITE_OWNER owner-mb119recap-…, message | owner-mb119go2-$JOB_TARGET; "MB119-GO2" |
| expect.zsh:134 | census.cjs sql $CAP | census.cjs sql $WT |
| expect.zsh:141-148 | fill_check with PATCH_SHA and patch_ok | PATCH removed; START_FP and END_FP must be 32 hex; keys_ok covers the new key files |
| expect.zsh (new) | — | send_lock redefined after lib: prints and writes $NS/STOP-NOTE.txt with the exact next line for the marker's file, by absolute path (`zsh -f ~/Buildo-scratch/dbjobs/MB119-GO2/blocks/<file>.zsh`) |
| c1.zsh:8 | literal GO, "runs only from job.zsh" | `[ "$GO" = "$GO_WANT" ]` after sourcing expect, before any lock |
| c1.zsh (new, after expect) | — | source rehearsal-gate.zsh with RG_JOB=$NI, RG_REPO=$WT, RG_BRANCH=HEAD (common.zsh:76) |
| c1.zsh:15-25 | mktree, TREE_TV, keys.cjs on $CAP | tree_ok refuse; BRANCH ancestry (_common c1.zsh:19); migration blobs from $WT; tree_pair $WT = TREE_TV\|LOT_EV; keys.cjs --dir $WT = KEYS_NEW |
| c1.zsh:26 | cd $CAP | cd $WT |
| c1.zsh:29-34 | host checks | kept, including mmap (:31); adds pgtriple on dev (_common c1.zsh:22) |
| c1.zsh:37 | MIGS_NEEDED nine | kept, both targets |
| c1.zsh:51-55 | 797,215 rows and every row at LOT_TV | START: 624,325 rows, 325 a lot, per type; every_row_l2tv = START_L2TV\|624325 |
| c1.zsh:56-57 | stored keys = mb118 file | stored keys = KEYS_OLD |
| c1.zsh:58-60 | desc_count/desc_names $CAP | the same on $WT (36 present before 340) |
| c1.zsh:63 | fingerprint as evidence | chk fingerprint = START_FP |
| c1.zsh (new) | — | the 36 settings values = SETTINGS_WANT; the eight Layer 2 counts; population plus golden = 1,921 |
| c1.zsh:69-73 | the census derive at c1 | deleted (CENSUS_WANT is pinned) |
| c1.zsh:100-103 | restore file | kept; restore.sql.txt is filtered (below) |
| c2.zsh:11 | literal GO | $GO_WANT |
| c2.zsh:14 | cd $CAP | cd $WT |
| c2.zsh:18 | migs_load fails → r-restore | at step c1-done → r-release (idem#3) |
| c2.zsh:19 | census file check | keys_ok |
| c2.zsh:20 | runcap: capture-step-golden.js … --overwrite | runcap: `cd $WT && /usr/bin/caffeinate -i $CLEAN_DB $NODE -r dotenv/config $STEPF > $NS/cap.out 2>&1; print "RC=$?" >> $NS/cap.out` (same subshell, so the name contract is kept) |
| c2.zsh:23-24 | cap_ok, shas in $CAP | tree_ok; shas in $WT |
| c2.zsh:30-38 | the apply branch | at step c1-done with APPLY=1, APPLIED must be 0, else die r-release (idem#2) |
| c2.zsh:51-52 | cap_ok, HEAD = PIN | tree_ok immediately before the step starts |
| c2.zsh:69 | POLL_MAX expiry: die c2, not stopped | kept, at 180 |
| c2.zsh:75-77 | harness json checks (exit_code, rerun_proof, git_head) and the trace file | deleted; replaced by the run-row check (below) |
| c2.zsh:82-84 | VACUUM FULL | `SET lock_timeout = '60s';` first, in vacuum.sql; a failure dies c2 (operational) |
| c3.zsh:12, :15 | literal GO; cd $CAP | $GO_WANT; cd $WT |
| c3.zsh:24 | CENSUS_EXP check | keys_ok |
| c3.zsh:32-33 | fingerprint as evidence | vchk fingerprint = END_FP |
| c3.zsh:35-42 | rowcheck; moves are evidence only | rowcheck kept; value/unit 2, status 5, flags 5 required; moves.cjs (new) lists moved keys with status, value, unit and flags before>after, byte-equal to keys/moves-want.tsv |
| c3.zsh:53 | runs_completed_2plus | runs_exactly_one: count = 1, completed |
| c3.zsh:55 | first_run FIRST_RUN_WANT | RUN1_WANT |
| c3.zsh:57 | rerun_zero | deleted (retired, section 4) |
| c3.zsh:66-67 | run 1 and run 2 meta | the one run's records_meta, by SQL |
| c3.zsh:68-77 | derive on $CAP; check with --golden; the RUN2C line | derive over the post table on $WT; `census.cjs check $CENSUS_WANT run1-meta c3-census-post.json` with no --golden; the RUN2C line deleted |
| c3.zsh:78 | verify-g25 $CAP | verify-g25 $WT |
| c3.zsh (new) | — | the audit count by (field_id, reason) = AUDIT_WANT; the warn rows recorded; the lot 173273 check and the pitched evidence |
| c3.zsh:86-96 | c3-values with rerun, census_run2 and undo.zsh | those removed; adds moves, audit, lot 173273, END_FP |
| c4.zsh:5, :12 | literal GO; "next: undo/undo.zsh" | $GO_WANT; "340 kept; no undo block"; writes $NS/PASS.txt from c3-values.txt before the release |
| r-restore.zsh:10, :13 | literal GO; cd $CAP | $GO_WANT; cd $WT |
| r-restore.zsh:14 | any STOP | the dev rule above |
| r-restore.zsh:15-17 | cap_alive and capture_running guards | kept |
| r-restore.zsh:25 | rows_and_stamp LOT_TV\|ROWS_OLD | START_L2TV\|624325 |
| r-restore.zsh:38 | aside list with CENSUS_EXP | CENSUS_EXP removed; cap.out and cap.pid kept |
| r-release.zsh:5, :8, :17 | GO; cd; aside list | $GO_WANT; cd $WT; CENSUS_EXP removed |
| r-keep.zsh:6 | literal GO | $GO_WANT |
| comments and messages, for example c1.zsh:2-6, :57, :104; c2.zsh:2-9, :88; c3.zsh:98; c4.zsh:3, :9-10 | text naming the driver, undo, rerun-zero or teststack/ paths | reworded to this job's form; nothing functional changes |
| restore.sql.txt:18 | `DELETE FROM pipeline_runs WHERE id > @@PR0@@;` | `... AND pipeline = 'compute_maxbld_scenarios';` |
| snap.sql.txt:12 | count of pipeline_runs id > PR0 | the same, AND pipeline = 'compute_maxbld_scenarios' (lines 10-11, id <= PR0, unchanged) |
| census.cjs derive | accepts empty groups | refuses empty groups, or computed ≠ 11,526 (idem#1) |
| census.cjs check | `x \|\| {}` for a tally | the tally must be an object (idem#4), fed by CENSUS_WANT's tallies |
| job.zsh, start.zsh, status.zsh, mktree.zsh | — | not ported (form B) |
| undo/, hooks-check.zsh | — | not ported |
| keys.cjs, rowcheck.cjs, verify-g25.cjs, rows.sql.txt, lib/ | — | byte-equal |

**What replaces each of the driver's duties.**
- Taking and releasing the locks: c1 takes the suite lock and the database lock. c4, r-release and r-restore release them. This is already in the blocks.
- The HOLD note: lib die() writes the STOP marker, "→ next: <file>", and keeps the lock (lib.zsh:76-83). The redefined send_lock adds the exact next line to the terminal and to $NS/STOP-NOTE.txt. There is no HOLD.txt and no automatic restore.
- Resume from the marker: the person re-runs the block the marker names. night_start accepts it.
- Writing PASS.txt: c4.
- Waiting for a free suite: none. c1 refuses if a suite process runs or the suite lock is held (idle_or, suite_take), and the person re-runs c1 later. rehearse.zsh keeps its own wait (_common rehearse.zsh:31 form).

**The two-target switch.**
- dev: CLEAN_DB through the repo env file (lib.zsh:21), WANT_HP 127.0.0.1:54322/postgres, DBCONT supabase_db_Buildo, LOCK ~/Buildo-scratch/dblock/HELD.
- teststack: the pinned tsenv.zsh (MB119 expect.zsh:48-50), 127.0.0.1:55322, supabase_db_buildo-mctest, dblock-teststack.
- Any other value, or unset, refuses.

**tree_ok.**
- The _common common.zsh:68-75 form, looped over 339 and 340: HEAD = PIN, clean, pinned blobs and shas.
- Plus `git merge-base --is-ancestor $PIN wf2/board` (_common c1.zsh:19).
- With RG_BRANCH=HEAD the gate's origin_tip and table_version checks compare the tree with itself (tautological). Freshness rests on blocks_sha256 and tree_ok.

**Pins.**
- MOVES_WANT: the five rows of section 0, each with status, value, unit and flags text before and after. They are derived by the lane's first dry test (rowcheck plus the listing on the two files), then typed into keys/moves-want.tsv.
- AUDIT_WANT, from the catalogue at PIN (layer3-catalogue.json:139-152):
  - 0 for all nine asserted pairs: :140, :141, :142, :145, :146, :149, :150, :151 and :152 (main_wall_height_fit_pitched_m/fitted_main_wall_above_max);
  - pinned exact counts for the two kind-expected pairs: :144 addon_storeys_fit/fitted_storeys_above_max (RR-0740 item 2) and :148 wall_storeys_fit_pitched/fitted_ridge_runs_other_way (RR-0741). The orchestrator takes them by one read-only count on the test stack's post rows before p0, and the lane types them in before the pin. If any asserted pair is not 0, stop and report.
  - The warn rows :143, :147, :153 and :154 are recorded, not pinned. :153 asks for its count "at the dev re-run count once task-496 has run", so c3 prints it to PASS.txt for the operator's review.
- CENSUS_WANT: counters 11526/11502/24/38/6, P_ne 0, H_ne 6, and the tallies (MB119 c3-census-post.json).
- SETTINGS_WANT: the MB119 run 1 records_meta config (teststack/c3-run1-meta.json) without 340's key, 36 values.
- END_FP, RUN1_WANT, START_FP and START_L2TV as above.
- POLL_MAX 180, which is 3 h. This is a planner estimate, about 2.5 times the 4,226 s that MB119 took from c2 start to complete rows (job.log:629).
  - On expiry c2 dies with the marker "→ next: c2", the step left running. The person re-runs c2, which resumes polling.
  - There is no code path from expiry to a restore. Form B has no driver, so regression#4's driver path is moot.

**p0 (a block of the pinned set; test stack only).**
- Refuses with JOB_TARGET=dev, a wrong token, a BLOCKS.sha256 mismatch, hp not equal to 127.0.0.1:55322/postgres, idle_or, a held test-stack lock, or a held suite lock.
- It is run by rehearse.zsh. It takes both locks with night_start and step markers p0-lock, p0-copy, p0-mig and p0-load, and the STOP table entries above.
- Steps:
  1. \copy the current table to pre-p0-post-table.copy with its sha, and its fingerprint to a file.
  2. 339 by `migrate.js --only=339` if absent, dry run first, then checksum and value|md5 2|6e03f8d8.
  3. Before any DELETE: the source copy's sha, its pinned line count, and 17 columns on every line (the DBJ-FIX lesson, MD:455).
  4. One transaction: DELETE; \copy from the source; a DO block that checks the count and fingerprint and RAISEs EXCEPTION before COMMIT unless they equal the source's (624,325 and 419a9d75; for SRC=post, 804,899 and END_FP); COMMIT.
  5. Release.
- A failure keeps the lock with the marker "→ next: p0". p0 is re-run, and the transaction leaves either the old or the new table.
- Dry tests: a short copy, and a wrong host.

**c1 (no write before the locks).**
- The token; the rehearsal gate; tree_ok and the ancestry check; keys.cjs --dir $WT = KEYS_NEW.
- Host: mmap, healthy container, pgtriple on dev, hp = WANT_HP, disk at least 6 GiB, the memory floor.
- The nine MIGS_NEEDED migrations; the lot stamps 07bc0ba7|1c29ca3f|440093.
- 339 = 1|1 pinned (APPLY_339=0); 340 = 0|0 (APPLY_340=1).
- START_FP, 624,325 rows, 325 a lot, per type, every row at START_L2TV; stored keys = KEYS_OLD.
- 36 settings = SETTINGS_WANT; the zone list; retired keys gone; run gate t; the eight Layer 2 counts; population.
- idle_or. On dev the session query counts usename 'postgres' sessions in a non-idle state on supabase_db_Buildo. If one holds, c1 refuses before any write, and the operator stops the reader and runs c1 again.
- Then: the suite lock and the database lock; PR0; the copies (pre-go2-table.copy, about 0.67 GB); c1-rows.tsv (about 0.14 GB); the snapshot; the restore file.

**c2 (write).**
- 340: `migrate.js --only=340` leaves every other pending migration HELD. Dry run first, keeping the grep of "run [340_…]" (c2.zsh:35). --force and --verify are refused with --only (migrate.js:103).
- Checks: recorded once, 26fdae45…, 50|3126e7f3. 339 is not applied again.
- 37 keys present; retired keys gone.
- Pre-start: the table untouched (START_FP); the lot stamps; no step running; tree_ok just before the start.
- ONE pass (RR-0786 c, MD:4125; task-143 notes :96).
  - runcap runs inside a subshell of blocks/c2.zsh that ignores HUP (c2.zsh:61), writing cap.pid and cap.out.
  - CLEAN_DB is env -i, so PIPELINE_CHAIN is unset (the harness's --chain=none, capture-step-golden.js:861).
  - It is polled by pid every 60 s, with a progress line every 10 min.
- The run must end RC=0. Then, before the vacuum:
  - exactly one pipeline_runs row id > PR0 with pipeline 'compute_maxbld_scenarios', status completed, records_total 1921;
  - cap.out is read for advisory_lock_held_elsewhere, and a contention skip is reported as such (index.js:7790);
  - rows_back is 804,899.
- VACUUM FULL with lock_timeout 60 s (an ACCESS EXCLUSIVE lock for seconds; about 1.1 GB temporary). A timeout dies c2 (operational); re-running c2 resumes from step capture (c2.zsh:66-88).

**c3 (read-only; these checks are the tests).**
- 804,899 rows, 1,921 lots, 419 a lot, per type; stored keys = KEYS_NEW.
- rowcheck: missing 0; added exactly KEYS_ADDED on every lot (180,574).
- No existing value moved except MOVES_WANT: value/unit 2, status 5, flags 5, and moves.cjs's list byte-equal to moves-want.tsv, flags text included.
- Fingerprint = END_FP.
- Exactly one run, completed, = RUN1_WANT.
- 339 and 340 pinned.
- Census: derive over the post table by census.cjs with the $WT declaration. `census.cjs check CENSUS_WANT <run1 records_meta by SQL> <post derive>` compares, tallies included:
  - the five counters;
  - the scenario_census audit row (INFO, truncated false, no undeclared key);
  - the identities with P_ne and H_ne;
  - the post derivation against CENSUS_WANT.
- Golden 25: 150 of 150 on $WT.
- Lot 173273, detached_house, computed: round(rear_yard_fit_m, 5) 16.01136, wall_storeys_fit 2, main_wall_height_fit_m 5.236. The seven pitched values go to PASS.txt.
- The audit counts = AUDIT_WANT. This is new code in the port, reading the table's reason column.
- layer2_table_version 07bc0ba7 on every row; one sha set; the snapshot.
- Storage after the vacuum: fields 1+2+4 against 1,650. Q1 yes reports it as "OVER-LINE" and passes; Q1 no dies.
- c3-rows.tsv is about 0.2 GB.

**c4.** Writes C4-DONE and $NS/PASS.txt, releases both locks, and keeps the state. 340 stays.

**Failure.**
- On either target a failed block dies with its marker and STOP-NOTE.txt, keeps the lock, and runs nothing more.
- On dev, only the operator runs r-restore, and only when the marker names it. Automatic restore stays a test-stack form (RR-0779 item 2). It would need a new ruling on dev.
- If the terminal closes during c2's mig or run steps (seconds long), next_for gives r-restore (expect.zsh:80).
- A restore does not vacuum; the restored table is left to autovacuum.

**Locks.**
- The suite lock is held from c1 to c4, r-release or r-restore: about 90 min in the rehearsal and about 70 min at the GO.
- The suite lock is a directory, so save-report refuses (rule-lists.mjs:969, EISDIR) and station.sh refuses. So no seat, grounder or lens report is saved and no station run starts in either window. The idempotency seat is scheduled outside both.

**rehearse.zsh (a NEW file, about 70 lines, modelled on _common/rehearse.zsh and MB118-339/rehearse.zsh).**
- Refuses unless JOB_TARGET is unset or teststack. Sets JOB_TARGET=teststack and GO=$GO_WANT in its own process only.
- Sources expect.zsh, not a driver. Sets WT, MIGN=340 and the two-migration pins.
- Keeps MB118-339 rehearse.zsh:22-24: refuse on a held dblock-teststack, a held suite lock, or an existing hooks tree. The M14 guard (:20-21) and the m14_rehearsal_pass_sha256 line are dropped.
- Steps:
  1. R0, only when the stack's fingerprint differs from START_FP: c1 must refuse with nothing written. Otherwise "R0 already shown" is recorded, and the lane's dry test with a wrong START_FP proves the refusal.
  2. p0.
  3. c1, c2 and c3, run exactly as the operator runs them (by absolute path), with timings and the _common vitest wait.
  4. The hooks in ~/Buildo-wt-dbj-340hk: step-validate --staged, and gate.mjs --ci --base e256c0d85 (137 commits at the pin).
  5. r-restore from step verified, whose fingerprint must equal c1's.
  6. REHEARSAL.pass, written once, last: blocks_sha256, target=127.0.0.1:55322/postgres, hooks_rc, rehearsed_at, origin_tip=PIN, table_version=TREE_TV, the migrations, restore=PASS and the timings (rehearsal-gate.zsh:36-56).
- The rehearsal must show, for the bare step that MB119 never ran (MB119 ran the capture harness):
  - the step writes the pipeline_runs row;
  - it writes the scenario_census audit row;
  - cap.out ends RC=0.
- The hooks prove only that the tools run, because nothing is staged. hooks_rc is never edited by hand. If gate --ci fails on commits that are not this job's, the orchestrator reports it to the operator for a ruling.
- A second rehearsal needs ~/Buildo-wt-dbj-340hk removed first. That is the operator's step in his own terminal: `git worktree remove --force ~/Buildo-wt-dbj-340hk`.
  - _common rehearse.zsh:24 and MB118-339 RUN.md:30 give it to the operator.
  - A session's hook refuses worktree removal by a session.
- After the rehearsal the stack holds dev's start state with 339 applied. The post rows are kept in pre-p0-post-table.copy.

## 4. Capture files, and the checks knowingly retired
- The dev run moves no repo file. It is rows only (RR-0786 c, MD:4125). task-507 carries the test-stack captures (RR-0791, MD:4155).
- The push needs only the records commit: card notes and the queue notes on MB-113, MB-115, MB-116 and MB-119.
- Retired, each with its replacement:

| Retired check | Replacement |
|---|---|
| c2 rerun_proof and c3 rerun_zero (c2.zsh:76, c3.zsh:57) | END_FP equality, plus the test-stack rerun-zero proof of this code (MB119 PASS.txt:4, 1921\|0\|0) |
| git_head = PIN (c2.zsh:76) | tree_ok at c1 and immediately before the step in c2 |
| exit_code (c2.zsh:76) | RC=0 in cap.out, plus the one pipeline_runs row completed with records_total 1921 (and status not failed, c3.zsh:54) |
| the trace file (c2.zsh:77) | none needed: no capture |
| runs_completed_2plus (c3.zsh:53) | runs_exactly_one |
| census --golden (c3.zsh:72) and the run-2 counters | the post-table derive and records_meta by SQL against CENSUS_WANT, tallies included |
| the PASS-time --compare (job.zsh:176-177) | none needed: no capture |
| the harness's step-validate --fast pre-spawn guard | run once, read-only, by the orchestrator before the GO |
| the harness's dsmGuard | the c1 mmap check (c1.zsh:31) |
| mktree and the patch | the job tree and tree_ok |

## 5. Run time and disk
**Measured.**
- MB119-RECAP job.log: c1 16 s (:519); c2 7,416 s for two runs (:669); 804,899 rows 4,226 s after the c2 start (:629); VACUUM FULL 6 s (:657-661); c3 7 s; c4 0 s.
- MB119 run 1 took 3,683.6 s (cap golden duration_ms 3683635).
- MB118-RECAP run 1, from the 624,325-row start, took 3,705.9 s.
- The card's "about 98 minutes" is superseded.

**Estimates.**
- The job, on either target: c1 about 20 s, c2 about 62 to 72 min, c3 about 10 s, c4 about 0 s. Dev-equals-test is UNVERIFIED.
- The rehearsal: p0 a few minutes (guess), the job, the hooks (gate --ci over 137 commits, unmeasured), and r-restore 3 to 5 min (guess). About 80 to 100 min.
- Build in form B: the change table over existing blocks, plus p0.zsh, rehearse.zsh, moves.cjs and the key files, plus the dry tests. task-517's lane ported MB119 in about 20 min of block edits (REPORT and blocks timestamps 21:10-21:25). This port has more rows. Guess 1.5 to 2 h.
- From now to GO-ready: plan review about 1 h, build 1.5 to 2 h, the test-stack count minutes, lens 0.5 h, rehearsal about 1.5 h. About 4.5 to 5.5 h, a guess.
- From GO to PASS: about 65 to 75 min, on the measured basis.

**Disk.**
- Rehearsal: the pre-p0 copy about 1.04 GB, the pre-go2 copy about 0.67 GB, the dumps about 0.35 GB, table growth to about 2.2 GB before the vacuum (about +1.1 GB), and vacuum temp about 1.1 GB. Peak about 5 to 7 GB. 35 GiB is free.
- DISK_NEED stays 6 GiB, checked at c1.

## 6. Idempotency
- idem#1: fixed in census.cjs derive (empty groups, or computed ≠ 11,526).
- idem#2: fixed at c2 step c1-done.
- idem#3: fixed at step c1-done (r-release). Residual: at step mig or later, a missing c1-migs.txt still goes to r-restore, which dies "report" (r-restore.zsh:21). On dev that is a kept lock for the operator.
- idem#4: fixed, and fed by CENSUS_WANT's tallies (the census fold).
- idem#5: not applicable.
- A Sonnet seat diffs the pinned port against MB119 on exactly the change table, outside the lock windows.

## 7. What the operator does and when
- When he is back: Q1 and Q2.
- Before the GO he stops:
  - the dev web server, so report and admin-preview reads stop for the window (the first read after PASS is lot 173273 through the report, the task-491 walk);
  - the mobile dev client;
  - any psql or database GUI session;
  - any step on dev.
- The GO, one pasted line in his own terminal (the MB118-339 RUN.md one-line form, with every block by absolute path):
  `export JOB_TARGET=dev GO='OPERATOR-GO MB119-GO2' && zsh -f ~/Buildo-scratch/dbjobs/MB119-GO2/blocks/c1.zsh && zsh -f ~/Buildo-scratch/dbjobs/MB119-GO2/blocks/c2.zsh && zsh -f ~/Buildo-scratch/dbjobs/MB119-GO2/blocks/c3.zsh && zsh -f ~/Buildo-scratch/dbjobs/MB119-GO2/blocks/c4.zsh`
- What he sees on success:
  - c1: "c1 PASS: … NEXT: c2" (about 20 s);
  - c2: a "poll n: rows now …" line every 10 min, then "c2 PASS … NEXT: c3" (about 65 to 70 min; the terminal stays open);
  - c3: "c3 PASS … NEXT: c4";
  - c4: "job MB119GO2-dev closed; state kept …", with dev/PASS.txt holding rows, run 1, END_FP, the five moves, the census, golden, lot 173273, the audit and warn counts, and storage.
- What he sees on a stop:
  - "REFUSED: …" is rc 2, nothing written, no lock. He fixes the named cause, for example stops a reader, and runs the same line again.
  - "STOP at §<step>: … → next: <file>" means the lock is kept. dev/STOP-NOTE.txt and the terminal print the exact line by absolute path, for example `zsh -f ~/Buildo-scratch/dbjobs/MB119-GO2/blocks/c2.zsh && zsh -f ~/Buildo-scratch/dbjobs/MB119-GO2/blocks/c3.zsh && zsh -f ~/Buildo-scratch/dbjobs/MB119-GO2/blocks/c4.zsh`, or `zsh -f ~/Buildo-scratch/dbjobs/MB119-GO2/blocks/r-restore.zsh`, run with GO and JOB_TARGET still exported.
  - He runs r-restore only when the marker names it. On dev it refuses otherwise.
  - The orchestrator reads the note first.
- If his terminal closes during c2's poll:
  - The step keeps running (HUP ignored in runcap's subshell, c2.zsh:61).
  - c2's TRAPHUP writes the marker "→ next: c2" (lib.zsh:106; next_for capture = c2).
  - In a new terminal he types `export JOB_TARGET=dev GO='OPERATOR-GO MB119-GO2' && zsh -f ~/Buildo-scratch/dbjobs/MB119-GO2/blocks/c2.zsh && zsh -f ~/Buildo-scratch/dbjobs/MB119-GO2/blocks/c3.zsh && zsh -f ~/Buildo-scratch/dbjobs/MB119-GO2/blocks/c4.zsh`. c2 resumes at step capture and polls cap.pid until cap.out has its RC line.
- The GO covers on dev:
  - one schema_migrations row and one logic_variables row (340, value 50);
  - 180,574 new rows;
  - 624,325 rows whose content_sha is rewritten, of which exactly five pinned lot-12389 rows change status, value or flags;
  - one pipeline_runs row;
  - a VACUUM FULL of that table;
  - files kept until task-503 folds, then removed by the operator: dev/pre-go2-table.copy (about 0.67 GB), the c1 and c3 dumps (about 0.14 and 0.2 GB), and dev/run.
  - After C4-DONE the only way back is the hand-run dev/run/undo.sql (operator only; not rehearsed after c4).
  - It does not cover an automatic restore, or production.
- No seat save and no station run happen during the window.

## 8. The card's form
- The Files line, set once in the Description, names only the queue file. The task file and docs/reports/reviews/task-496/ are always allowed (check-task-files.mjs:70).
- Priority high is set. LANE-RECORDS is kept: RR-0709's "settings (I believe)" (MD:3655) is a belief, not a ruling, and no setting file changes.
- Dependencies TASK-486, TASK-507, TASK-508 and TASK-130 are already set. The precondition "339 on dev" is met (MB118-339/dev/job.log:38-48, :65).
- The acceptance line stays, pinned: "no existing value, status or flags moved except the five pinned moves of lot 12389 (value/unit 2, status 5, flags 5)". "audit counts 0" reads: 0 for the nine asserted pairs (:139-152), the pinned counts for :144 and :148, the warn rows recorded.
- Tests: the c3 checks. The lane's dry tests on files:
  - MOVES_WANT derived; one key removed or one flag changed fails;
  - the census with a changed counter, or empty groups, fails;
  - lot 173273 fed 16.01137 fails;
  - c1 with a wrong START_FP refuses;
  - the gate with JOB_TARGET=dev and no pass refuses;
  - with an unset JOB_TARGET every block refuses;
  - with teststack/PASS.txt present and JOB_TARGET=dev no block reads teststack/ (a grep, plus the header refusals);
  - p0 with a short copy, and with a wrong host;
  - c4's PASS.txt text;
  - cap_alive is true for a process started exactly as the operator's line starts it (a subshell of `zsh -f ~/Buildo-scratch/dbjobs/MB119-GO2/blocks/c2.zsh`), and false for an unrelated process.
- Review: the plan review with a grounder, and the re-run-safety seat. There is no output range (task-511, task-517, task-143).
- Size: a scratch folder and one records commit.

## 9. Open questions for the operator (RR-0839 checked)
- Q1. May the dev run report storage over the 1,650 MiB line and still pass, as RR-0843 allowed the test-stack job?
  - The figure the operator would accept is after the job's VACUUM FULL of the scenarios table: on the test stack 1,762.61 MiB = 1,064.29 + 0.24 + 698.08 (PASS.txt:10; the 3.49 street index is not in the sum, c3.zsh:83). Without the vacuum the table alone was 2,220,122,112 bytes (job.log:657).
  - Dev's Layer 2 and END_FP are expected to equal the test stack's and are checked at c1 and c3.
  - The line is 1,650, provisional until MB-111. RR-0843 is per job (MD:4464). task-143 notes :96: "Storage over 1,650 MiB on dev is NOT ruled; ask before GO-2."
  - I recommend yes.
- Q2. May the orchestrator run the section 1 read-only set on dev, with no lock, while the dev lock is empty, before the rehearsal?
  - Beside it, RR-0779 item 5 (MD:4082): "5 no dev-versus-test comparison". It was ruled for the MB118-RECAP capture job only, not as a standing bar.
  - The one earlier pre-run read was ruled for D7 only (MD:602). MD:1677: "no lane and not the orchestrator connects to dev on the strength of this line".
  - I recommend yes. If no, dev c1 does the same checks after the GO and refuses before any write.
- Restore on dev is not a question. The built default is that the operator runs r-restore on a marker (D-84 b; _common r-restore.zsh:13; MB118-339 RUN.md). Automatic restore on dev would need a new ruling.

## 10. Order of work
- **The lane may build now** (valid in any form):
  - the pins and key files with KEYS.sha256;
  - the MOVES_WANT dry test;
  - AUDIT_WANT with nine pairs;
  - the c1, c3 and census edits ($CAP → $WT, the census by SQL);
  - the dry tests.
- **After this plan passes:** p0.zsh, rehearse.zsh, the restore and snapshot filters, the form-B header and target edits, c4's PASS.txt, and pinning BLOCKS.sha256.

**Steps.**
1. Orchestrator: plan review; the card note.
2. Operator: Q1 and Q2.
3. Orchestrator: if Q2 is yes, the dev read.
4. Lane: build and dry tests.
5. Orchestrator: the read-only test-stack audit count before p0. The lane types it in and pins.
6. Orchestrator: make ~/Buildo-wt-dbj-340.
7. Sonnet seat: IDEMPOTENCY-LENS.md (outside the lock windows).
8. Orchestrator: rehearse.zsh, giving REHEARSAL.pass. Then a reload of the post copy if the RR-0798 walk needs it.
9. Orchestrator, read-only, before the GO:
   - source rehearsal-gate.zsh with the dev values, in a subshell because it exits on refusal (it reads files only), and see PASS;
   - run `node scripts/analysis/step-validate.mjs --step=compute_maxbld_scenarios --fast` once in ~/Buildo-wt-dbj-340 under env -i with no database URL (the MB119 dry/fast.out form). A non-pass stops and is reported.
10. Operator: stops the readers; the GO line.
11. Orchestrator: read dev/PASS.txt. task-503 may fold. Records commit; station; his push.

## Stale or carried from PLAN-496-v1
- Stale: the tip 7fec3208e and MB113-RECAP; 385 and 739,585; the INC6 form; the two-run harness; 1,563 projected; 45 to 90 min; one run or three; J9; the recapture commit; the card shape.
- Carried: the (field, reason) audit counts with the catalogue cites; lot 173273; layer2_table_version from the lot stamp; the locks; G-STOR; RECORDS 4.
- Joined: task-504's rows are inside the 419.

## Known traps
1: not applicable, no repo test or count pin moves; every count lives in the scratch job folder's expect.zsh and keys files
2: not applicable, the dev run writes no repo file and the only repo path is the hand-written queue row note
3: applies, section 10 step 11 (the records commit names queue rows in words)
4: applies, section 0 (every cite read at 013fc1d66; MB119-RECAP is read only, and the port writes a new folder)
5: not applicable, a database job changes no page table key, response fixture, page golden or landing sample
6: not applicable, no new repo file under any chk3 component glob; p0, rehearse.zsh and moves.cjs live in scratch
7: not applicable, no repo file changes, so no test turns red and no exact-list or count pin moves
8: applies, section 3 c1 and c3 (fingerprints and layer2_table_version from parcel_maxbld_scenarios; run figures from the one pipeline_runs row by SQL; audit counts from the reason column; settings from logic_variables at c1)
9: not applicable, the dev run writes no golden member; task-507's captures came from the test-stack harness
10: applies, section 8 (the Files line is set once in the Description)
11: applies, section 3 rehearse.zsh (REHEARSAL.pass written once, last; dev PASS.txt once, by c4)
12: not applicable, no UI change; the database job alters no layout at 375px or tablet
13: not applicable, no copy or placeholder text changes; stored values replace the dash with no wording change
14: applies, the "Stale or carried from PLAN-496-v1" section and section 6 (task-504, the v1 items, MB119 idem#1 to #5)

## Changes from v3
- **Folded.**
  - integration#1: section 3 change table; the seat diffs on it (section 6).
  - integration#2: section 3, rehearse.zsh is a new file.
  - integration#3: section 3 capture_running and c1 (usename postgres, non-idle, on supabase_db_Buildo); section 7, what the operator stops.
  - integration#4: section 3 Locks; section 7.
  - integration#5: section 3 Form (rc 2 stops the chain, no retry loop); section 10 step 9 (the gate before the GO).
  - integration#6: section 2; section 3 c1 (MIGS_NEEDED) and c2 (--only, the grep, --force and --verify).
  - integration#7: section 3 c2 (PIPELINE_CHAIN unset; the run-row check; the contention skip).
  - integration#8: section 7 (readers stopped; first read lot 173273).
  - regression#1: section 3 Failure; section 7 GO scope; restore.sql.txt:18 and snap.sql.txt:12 filtered by pipeline = 'compute_maxbld_scenarios' (ledger.js:227).
  - regression#2: section 3 Form (no export; NS per target; unset refuses; status.zsh not ported; dry test, section 8).
  - regression#3: section 3 Form (the rehearsal runs the blocks dev runs; c4 named as the one block first run on dev, with its precedent).
  - regression#4: section 3 POLL_MAX (no path to a restore; the driver path moot in form B).
  - regression#5: section 3 (cap.out, cap.pid and blocks/c2.zsh kept; the consumers in the change table).
  - regression#6: section 3 c1 (mmap, MIGS_NEEDED, zone list, row check, keys.cjs) and c2 (tree_ok before the step); section 10 step 9 (step-validate --fast).
  - regression#7: section 3 c3 census; CENSUS_WANT with tallies; golden retired, section 4.
  - regression#8: section 3 p0.
  - regression#9: section 1 probes; section 3 c1 dev match.
  - regression#10: section 4 retired table.
  - regression#11: section 7 GO scope and files; section 3 c4.
  - regression#12: section 3 tree_ok, BRANCH, and the tautology sentence.
  - regression#13: section 3 rehearse.zsh (:22-24 kept; the m14 line dropped).
  - regression#14: section 3 rehearse.zsh hooks sentence.
  - regression#16: section 3 c2 lock_timeout; the restored table is left to autovacuum (section 3 Failure).
  - regression#17: section 0 table and section 3 MOVES_WANT (flags text).
  - regression#18: section 6 (the idem#3 residual; idem#4 fed).
  - reality-check#1: section 3 AUDIT_WANT, nine pairs :139-152 and the warn rows; section 8.
  - reality-check#2: section 1 (36 before 340, 37 after).
  - reality-check#3: section 5 (3,683.6 s; job.log:629 4,226 s; the 98 minutes superseded).
  - reality-check#4: sections 0 and 3 (141 and 137, with the count command).
  - reality-check#5: section 5 disk budget.
  - reality-check#6: section 1 and Q1.
  - reality-check#7: section 0 and Q1 (the street index; the value/unit meaning).
- **Round 1 fold gaps.** The ninth asserted pair is added. POLL_MAX against the driver is moot in form B, as stated.
- **Corrections.** Section 0 adds START_L2TV dc2e0e0d (measured); MB119's c1:55 check at LOT_TV would have refused the dev start.
- **Rejected, unchanged:** integration#9, integration#10, regression#15, regression#19.

## Changes from v4
- N1 (HIGH), blocks always run by absolute path. Before writing it I checked the cause in the blocks: expect.zsh:115 matches *blocks/c2.zsh*, and c2.zsh:61-63 starts runcap in a subshell, then dies to r-restore if cap_alive and cap_done are both false after 20 s. The fold:
  - section 3 The form: a new bullet with the absolute-path rule and its reason;
  - section 3 change table: the expect.zsh:115-116 row also accepts a command containing c2.zsh; the send_lock row prints absolute lines;
  - section 3 rehearse.zsh step 3: by absolute path;
  - section 7: the GO line, the stop lines and the resume line by absolute path (cd dropped);
  - section 8: the cap_alive dry test.
- N2 (LOW): section 3 Failure gains "A restore does not vacuum; the restored table is left to autovacuum."
- N3 (LOW): section 10 step 9, the gate is sourced in a subshell because it exits on refusal.
- N4 (LOW): section 3 change table, one row for the comment and message rewording (c1.zsh:2-6, :57, :104; c2.zsh:2-9, :88; c3.zsh:98; c4.zsh:3, :9-10); nothing functional.

Plan review round 1: 52 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-496/GROUNDER-PLAN.md; triage docs/reports/reviews/task-496/TRIAGE-PLAN.md
plan-compliance-inc-1#1 HIGH folded MOVES_WANT: the five
plan-compliance-inc-1#2 MED folded 0 for all nine asser
plan-compliance-inc-1#3 MED folded Neither text names a
plan-compliance-ms-1#1 HIGH folded No existing value mo
plan-compliance-ms-1#2 MED folded pinned exact counts
plan-compliance-plan-protocol#2 MED folded (RR-0741). The orche
plan-compliance-plan-protocol#3 MED folded Reading (planner, no
plan-error-paths#2 MED folded POLL_MAX 180, which
plan-error-paths#7 MED folded R0, only when the st
integration#1 HIGH folded Change table (MB119-
integration#2 HIGH folded rehearse.zsh (a NEW
integration#3 MED folded counting usename = '
integration#5 MED folded A refusal is rc 2 an
regression#1 HIGH folded On dev, only the ope
regression#2 HIGH folded No file exports GO o
regression#3 MED folded The rehearsal runs e
regression#4 MED folded There is no code pat
regression#5 MED folded kept: cap.pid, cap.o
regression#6 MED folded tree_ok immediately
regression#7 MED folded CENSUS_WANT = keys/c
regression#8 MED folded p0 (a block of the p
regression#9 MED folded the dev-only probes:
regression#10 MED folded Retired, each with i
reality-check#1 MED folded The warn rows :143,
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

DATED NOTE 2026-12-07 (board record by the orchestrator): PLAN-496-v4 replaces v3 after the three plan seats ran and the plan grounder Marlin-Rule-P496 ruled their 36 findings (docs/reports/reviews/task-496/). The job form is the operator-driven block form already run on dev for migrations 338 and 339 (no driver; nothing exports the GO token or the target; on dev only the operator runs the restore, on a marker that names it). The audit line reads: 0 for the nine asserted pairs, the pinned counts for the two expected pairs, the warn rows recorded.

DATED NOTE 2026-12-07 (board record by the orchestrator): PLAN-496-v5 replaces v4 after the plan grounder Marlin-Rule-P496 fold-checked v4 and found one new HIGH (N1): the job blocks are always run by absolute path, because the alive check of the long step matches the block path in the running command; three one-sentence points (N2 to N4) are folded with it. Operator rulings today: RR-0861 (storage over the 1,650 line on dev, this job only: yes) and RR-0862 (one read-only look at dev before the rehearsal: yes; run 08:58, start state as the plan assumed, ~/Buildo-scratch/lanes-20261207/mcdb496/dev-read/dev-read.out).

2026-12-07 taken on the board at lane launch (lane mcdb496, worktree /Users/brettpreston_macmini/Buildo-wt-mcdb496, branch wf2/mcdb496), RR-0240

2026-12-07 stage 1 build (lane mcdb496): job folder ~/Buildo-scratch/dbjobs/MB119-GO2 built from MB119-RECAP/blocks per PLAN-496-v5 section 3 (form B, no driver); MB119-RECAP read only. New: blocks/p0.zsh, rehearse.zsh, blocks/moves.cjs, blocks/audit-count.sql.txt, the keys files (inc6-517df6c22.json byte copy, pin-cc64627fb.json, new-keys.json 94 a lot, census-want.json, moves-want.tsv, settings-want.json, audit-want.txt). Dry tests on files: 58 PASS, 0 FAIL (dry/out/SUMMARY.txt). Waits on the orchestrator: the two expected audit counts (catalogue :144 and :148) from blocks/audit-count.sql.txt on the test stack post rows; until then audit-want.txt holds a PENDING placeholder that makes keys_ok refuse, and BLOCKS.sha256 is not pinned.
Deviations from the plan text, recorded: (1) the audit query is one pinned file, blocks/audit-count.sql.txt, used by the orchestrator now and by c3; (2) census.cjs derive takes --want-computed (pin CENSUS_COMPUTED 11526) for idem#1; (3) keys_ok also refuses while audit-want.txt holds a placeholder; (4) the lot 173273 check reads c3-rows.tsv (rear_yard_fit_m at 5 decimal places) so it is testable on files; (5) a marker must name r-restore on both targets, the test-stack drill runs r-restore from step verified with no marker; (6) the warn-row count reads status computed and value above the catalogue bound, a lane reading, recorded only, not pinned.

Dated note 2026-12-25 (M-246, prior text kept; task-496 · Backlog card · task-588 · lane mcold588; RR-1404, operator, verbatim: '2. done.', his report that lane mcdb496 is retired): status OPERATOR set last by lane mcold588 under design rulings G1 to G3 of task-588, not BUILT: the lane that would close this card is retired, and the close check refuses BUILT or DONE at leg 3 (check-lane-close.mjs:841, no lane report folder holds a TASK file naming task-496); task-583 ruling F2 wanted BUILT with task-571 named, which only a lane close can give. The stage 1 build note and docs/reports/reviews/task-496/context-r2.md of commit 8594b9d84 are carried onto the board by cherry-pick (--no-commit, then git commit -C 8594b9d84 through the real hooks) as commit 2917ffb90 in lane mcold588, with the same patch id. Branch wf2/mcdb496 still holds 8594b9d84: do not merge it (it would conflict on the updated_date line and the notes tail) and do not prune it until the operator has seen the fold; deleting the branch is the operator's act. Undo: backlog task edit task-496 -s RUNNING and revert the commits.
<!-- SECTION:NOTES:END -->
