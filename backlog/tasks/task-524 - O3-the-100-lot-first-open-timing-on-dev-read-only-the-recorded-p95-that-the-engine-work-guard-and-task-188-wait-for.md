---
id: TASK-524
title: >-
  O3 the 100-lot first-open timing on dev (read-only): the recorded p95 that the
  engine work guard and task-188 wait for
status: LATER
assignee: []
created_date: '2026-12-07T21:08:00Z'
updated_date: '2026-12-07T21:20:00Z'
labels:
  - LANE-RECORDS
  - McBylaws
milestone: m-3
dependencies: []
priority: high
type: build
ordinal: 203210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
type: fix

This is orchestrator step O3 of task-82, which was owed and never built.
- task-82 :377: "the 100-lot timing (named list, fixed seed, random lots across zone-pool sizes) on dev, read-only, under the operator's GO".
- task-82 :378: it also records "the stored-record read p95 against the card's 1 s on the same list".
- task-82 :74 and :82: "includes random lots outside the cohort spread across zone-pool sizes"; "stored-record reads p95 <= 1 s (ruled)".
- ONE-4 a (task-82 :80): "first-open p95 well under 35 s on 100 random lots".
- task-495 :503 and :760 handed O3 to task-496. The task-496 card has no O3 line: a grep for "O3", "100-lot" and "timing" finds none.
- RR-0897 (MORNING-DECISIONS.md:4683): the operator is present now. The typed GO is still asked for once the job is ready and rehearsed.

What is built, and where:
- **In the repo, under the hooks:** the measuring tool and, later, the record. They sit in docs/reports/lanes/2026-12-07/mcdb524/ beside the card. This is the task-501 form: a lane measure tool committed at docs/reports/lanes/2026-12-04/mcapp501/measure-core.mts.
- **In scratch:** only the job blocks, in ~/Buildo-scratch/dbjobs/O3-524/. This is the MB119-GO2 and MF124-341 form.
- **The dated notes** on task-188, task-496 and task-82, and the queue row, are written by the orchestrator on the board at the fold.

Not in scope: any change to the compute or a page; any stored row, migration or setting.

Files: docs/reports/lanes/2026-12-07/mcdb524/
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 first-open.mts --self-test is red before the summary code and green after (red.out, green.out). The import smoke runs no query.
- [ ] #2 dry/dry.zsh shows the five rc 2 refusals with no database contact.
- [ ] #3 REHEARSAL.pass exists, with a test-stack target, hooks_rc=0, origin_tip=PIN and the current blocks digest. teststack/PASS.txt carries readonly=PASS.
- [ ] #4 dev/PASS.txt carries TARGET 127.0.0.1:54322/postgres, readonly=PASS with snapshot before=after, head=PIN holds_task_495=yes, lots=100 (50 and 50) with list_sha256, the first-open p50, p95 and max, both read p95s, and errors=0.
- [ ] #5 The lane folder holds first-open.mts (C1) and O3-RECORD.json, O3-LOTS.json and O3-PASS.txt (C2), each byte-equal to the job folder by sha256.
- [ ] #6 At the fold, task-188 and task-496 carry dated notes naming the record path, the p95 and the head. task-82 carries both figures.
- [ ] #7 No stored row, setting or migration changes. The snapshots are equal, and the job tree is clean after the run.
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
### 0. Head and facts (every cite re-read at board HEAD 3e3e4c3807ae)

**The first-open compute has a real no-write path: computeLot.**
- src/lib/parcels/report-compute.ts:9 says "Nothing is written", and :16 says "Server only: no meter, no entitlement, no usage, no user id, no write".
- Its body is :97-133: lot facts, record inputs, config, the batch statement, two lookups, materializeRows, neighbours, the projection, then pageForVerdict.
- It is gated at :96, `if (!MAXBLD_WEB_LIVE) return null;`, and the switch is pinned false (src/lib/surfaces/maxbld-web.ts:22). Called as it is, it answers null for every lot.
- So the tool mirrors :97-133 statement for statement, with the same exports:
- readLotFacts, readRecordInputs, readCoaNeighbours and neighboursOrUnavailable (src/lib/report-projection/read-stored.ts:190, :142, :331, :344);
- resolveConfig (scripts/lib/step/config.js);
- buildSourceSql and materializeRows (the compute module under scripts/lib/compute/, exports at :837 and :839);
- projectStoredPage, CURRENT_SEED_SHAS, and pageForVerdict (report-page.ts:44).
- The job pins the git blob of report-compute.ts and refuses if it differs. That catches drift between the mirror and the real code.

**Paths that are not usable:**
- The step runner writes (the compute module header, :16).
- There is no dry-run flag.
- The child-process worker (task-505) is LATER and not built; child_ms is null (report-compute.ts:25, :136). So the server computes in process, and so does the tool. task-501's child round trip (+375 ms median, +678 ms max; mcapp501/measure.out) is informative only.

**The stored reads:**
- The customer read is readCurrentSettingsSha, then readStoredRecord with neighbours (report-page.ts:61-66). That function is gated, so the tool calls the two reads directly.
- readStoredRecord reads parcel_report_records (read-stored.ts:230-258). That table is written only behind the same switch (report-record.ts:146), so it may be empty on dev (UNVERIFIED).
- The tool therefore also times readStoredPage (read-stored.ts:203). That is the long-form read of the 419 stored rows a lot.

**The code did not move since GO-2:**
- `git diff cc64627fb 3e3e4c380` over src/lib, scripts/lib, scripts/seeds and migrations is empty. Only scripts/surfaces report-page files moved (task-503 and task-345).
- `git merge-base --is-ancestor 508dbef03 cc64627fb` is true. 508dbef03 is the task-495 fold.

**Dev now** (MB119-GO2/dev/PASS.txt):
- 804,899 rows, 1,921 lots, 419 rows a lot;
- fingerprint 228fcf9d;
- migration 340 applied.

**No existing 100-lot list was found.** I searched docs/reports/lanes and the scratch top level.

**Why the tool goes in the repo** (the coordinator's point 3, decided here):
- MORNING-DECISIONS.md:742-745 (RULED 2026-11-18) says lane tooling is "built in the Buildo repo under its hooks, suite, CI and history. Not in ~/Buildo-scratch".
- The task-496 note (card :651) only says the job folder "is in scratch and is not a repo path", for the Files line. The scratch tools it covers are small job checkers inside blocks/: MB119-GO2 census.cjs (147 lines), keys.cjs (52), moves.cjs (45), rowcheck.cjs (62) and verify-g25.cjs (25). That precedent does not reach a general measuring tool.
- The direct precedent for a measuring tool is task-501's measure-core.mts, committed in the lane folder.
- So first-open.mts goes in the repo, and only the zsh blocks and SQL text stay in scratch.

### 1. Lane mcdb524: builds files only, no database. One review part, about 250 lines in the repo and about 400 in scratch.

The lane does three things in order: commit the tool in the repo (C1), build the job blocks in scratch, then close with the records after the dev run (C2).

**C1 (repo, through the real hooks): the tool, docs/reports/lanes/2026-12-07/mcdb524/first-open.mts**

How it runs:
- With `node --import tsx` and the job tree as its working directory.
- It imports by relative path from its own location, as measure-core.mts:14 and :22 do.

What it does, in order:
1. **Checks the connection.**
 - It asserts `inet_server_port()` and `current_database()` equal the target.
 - It asserts `SHOW transaction_read_only` is `on`, both on a pool query and on a `pool.connect()` client. The client is the neighbours read's path.
 - It asserts `CREATE TEMP TABLE o3_probe(x int)` fails with SQLSTATE 25006.
 - Any failure exits 2 before any lot is read.
2. **Warms up.** One untimed compute of lot 173273, recorded as warm_ms. The server imports the step modules once a process (report-compute.ts:79-80).
3. **Times each lot once, in list order.** For each lot it records:
 - stored_record_read_ms: readCurrentSettingsSha, then readStoredRecord with neighbours. It also records record_rows and the verdict.
 - compute_ms: the mirror of :97-133, with the ComputePhases phases (:83).
 - stored_rows_read_ms: readStoredPage.
 - first_open_ms = stored_record_read_ms + compute_ms. That is the read that misses, then the compute; the record write is excluded.
 - zone_pool and street_pool: the lengths of the batch row's `zone` and `street` arrays (compute module :616-617).
 - rows.
 - For in-cohort lots, stored_equal: whether the computed rows' sorted (building_type, field_id, content_sha) equals the stored rows'.
4. **Errors.** A thrown compute or a miss is an error. Any error means `p95: null` and FAIL.
5. **Summaries.** p50, p95 and max, each with its lot, for first_open_ms, compute_ms, core_ms, stored_record_read_ms and stored_rows_read_ms. p95 is by nearest rank: the 95th of the 100 sorted values.
 - Pool band counts: ≤145, 146-450, 451-900, >900 (the task-82 bands, mcengine82 measure.out).
 - Machine line and load average at start and end.
6. **Output.** It writes only the file given by `--out`.

`--self-test` checks the summary functions on a fixed vector, with no database.

**Red first, in C1's own run (no database):**
- `--self-test` fails before the summary code exists, then passes.
- An import smoke from the board tree imports the modules under tsx and runs no query; the pool is lazy.
- Both outputs are kept in the lane folder as red.out and green.out.

**The job folder, ~/Buildo-scratch/dbjobs/O3-524/ (scratch, built after C1 so PIN is known):**

blocks/lib/ is a byte copy of MB119-GO2/blocks/lib/, with sha256 equal.

blocks/expect.zsh holds the pins and the target switch:
- `JOB=O3524`; `GO_WANT="OPERATOR-GO O3-524"`, compared and never exported.
- `PIN` = C1, the lane commit. This is the task-502 form (card :404, "detached at the C2b commit"). It descends from 3e3e4c380, so it holds 508dbef03.
- `T495=508dbef03…` (full sha); `RC_BLOB` = the blob of report-compute.ts at PIN; `TOOL_BLOB` = the blob of first-open.mts at PIN.
- `BASE` = origin/wf1/mb-rulings at build (for the hooks).
- `WT=~/Buildo-wt-dbj-o3` and `HK=~/Buildo-wt-dbj-o3hk`.
- Dev pins from MB119-GO2/dev/PASS.txt: `END_FP=228fcf9d2344cf838c221a348bdf4f75`, `ROWS=804899`, `LOTS_STORED=1921`, `RPP=419`, and migration 340 recorded with value 50.
- `SEED=O3-524-v1`; `ZONES='R','RD','RS','RT','RM'` (the MB119-GO2 expect.zsh pin); `N_IN=50`, `N_OUT=50`.
- The target switch has NO default; unset or unknown refuses with rc 2, as in MB119-GO2 expect.zsh.
- dev: 127.0.0.1:54322/postgres, lock ~/Buildo-scratch/dblock/HELD.
- teststack: 127.0.0.1:55322/postgres, lock dblock-teststack, with the pinned tsenv.zsh sha.

blocks/select.sql.txt draws the named list:
- **The frame:** lots with a Layer 2 stamp (bylaw_resolution_lot_stamps) and a parcels.zoning_class in ZONES. A lot without a stamp is a miss (report-compute.ts:120).
- **in_cohort:** the lot is among the DISTINCT parcel_id of parcel_maxbld_scenarios.
- **The draw:** 50 lots in the cohort and 50 outside, each ordered by `md5('O3-524-v1:'||id)`. That is a fixed seed with no random-number generator.
- **Checks:** it prints the frame counts. It refuses if either half has fewer than 50 lots, or the outside frame has fewer than 1,000.
- **Why the draw is plain random:** a p95 estimates real opens, and stratifying by pool would bias it. Pool sizes are recorded per lot and counted in bands.

blocks/snap.sql.txt is one read-only line, taken before and after the run:
- the fingerprint and count of parcel_maxbld_scenarios (the MB119-GO2 `fp true` form);
- the count of parcel_report_records and an md5 of (parcel_pk, option_key, computed_at);
- the pipeline_runs count and max(id);
- the schema_migrations count;
- an md5 of logic_variables (key and value);
- the parcel_user_inputs count.

blocks/o3.zsh writes nothing to the database. Its order:
1. Check BLOCKS.sha256; source lib and expect.
2. Check GO.
3. Source the rehearsal gate (rarms/night-tools/rehearsal-gate.zsh, with RG_JOB=$NI, RG_REPO=$WT, RG_BRANCH=HEAD). Every refusal so far happens before any database contact.
4. tree_ok: $WT is at PIN and clean; report-compute.ts is RC_BLOB; first-open.mts is TOOL_BLOB; `git merge-base --is-ancestor $T495 $PIN` holds.
5. The host: the container is healthy, `hp` prints "TARGET <host:port/db>" and must equal WANT_HP, and pgtriple runs on dev.
6. The quiet checks: `idle_or refuse`; no other non-idle client session (the MB119-GO2 c1 rule); no suite process (the MB119-GO2 rehearse.zsh busy test); dblock and SUITE.lock free.
7. Take both locks.
8. Dev only: check END_FP, ROWS, LOTS_STORED, RPP and 340 through `q`, which prefixes `set default_transaction_read_only=on` (_common/common.zsh:41). A mismatch is a STOP naming r-release.
9. Take the before snapshot.
10. Draw the list to O3-LOTS.json.tmp.
  - If O3-LOTS.json already exists, the draw must be byte-equal to it or the block STOPs.
  - Otherwise rename the draw into place.
11. Run the tool: `$CLEAN_DB PGOPTIONS='-c default_transaction_read_only=on' $NODE -r dotenv/config --import tsx $WT/docs/reports/lanes/2026-12-07/mcdb524/first-open.mts …`. node-postgres 8.20 reads PGOPTIONS for `options` (node_modules/pg/lib/connection-parameters.js:9-22, :83), so every pooled session is read-only.
12. Take the after snapshot. It must equal the before snapshot, or the block STOPs with `report`.
13. Rename O3-RECORD.json.tmp to O3-RECORD.json, once. Then write PASS.txt or FAIL.txt, last.
14. Release both locks.

blocks/r-release.zsh runs only on a marker that names it. It re-snapshots, requires the snapshot to equal snap-before, moves the attempt aside and releases. Nothing is restored, because nothing was written.

BLOCKS.sha256 pins every file under blocks/.

rehearse.zsh is ported from MB119-GO2/rehearse.zsh. It runs on the test stack only:
- R0: o3.zsh with GO unset refuses with rc 2, no lock and no run/.
- Then o3.zsh by absolute path.
- The hooks tree $HK is made by rehearse.zsh, as at MB119-GO2 rehearse.zsh:57-58. The hooks are `step-validate.mjs --staged` and `gate.mjs --ci --base $BASE`.
- The job tree must still be clean.
- REHEARSAL.pass is written once, last: blocks_sha256, target=127.0.0.1:55322/postgres, hooks_rc=0, origin_tip=PIN, table_version, rehearsed_at, timings, and readonly=PASS.

RUN.md holds the tree line, the GO line, the stop list, what the operator sees, and the r-release note.

dry/dry.zsh is written first, run red with the blocks absent, then green. It touches no database:
- the rc 2 refusals: JOB_TARGET unset, unknown, wrong GO, BLOCKS mismatch on a copy, and dev without REHEARSAL.pass.

**C2 (lane close, after the dev PASS)** is described in §4.

### 2. The job tree and the rehearsal

**The job tree is the operator's step, in his own terminal.**
- MB119-GO2 RUN.md:6 records ~/Buildo-wt-dbj-340 as "made by the operator".
- MB118-339 RUN.md:6 says "made by the orchestrator with the operator".
- PLAN-496-v5:453 and the task-502 card :404 write "Orchestrator: make(s)" the tree but name no tool.
- I found no repo or scratch tool that makes a job tree.
- Under the coordinator's rule (a session does not add a worktree by hand), the plan takes the RUN.md form. The operator types, after the lane reports C1 and the pinned PIN:

```
git -C ~/Buildo-wt-board worktree add --detach ~/Buildo-wt-dbj-o3 <PIN> && ln -s ~/Buildo/node_modules ~/Buildo-wt-dbj-o3/node_modules && ln -s ~/Buildo/mobile/node_modules ~/Buildo-wt-dbj-o3/mobile/node_modules
```

The links follow MB119-GO2 rehearse.zsh:58.

**The rehearsal is the orchestrator's step, on the test stack only.**
1. Confirm the test-stack dblock and SUITE.lock are free. mcrecords502's migration-341 job must not hold the stack.
2. Run `zsh -f ~/Buildo-scratch/dbjobs/O3-524/rehearse.zsh`. It ends with "REHEARSAL.pass written".
3. Read teststack/PASS.txt and REHEARSAL.pass, then tell the operator the job is ready (RR-0897).

The test stack is at dev's start state after GO-2's r-restore (UNVERIFIED). Its figures are not the record; the rehearsal proves the mechanics, the read-only proof, the list draw and the record form.

### 3. The dev run: the operator, in his own terminal

**Stop first** (the MB119-GO2 RUN.md list):
- the dev web server;
- the mobile dev client;
- any psql or database GUI session;
- any step on dev;
- any suite.

**GO:**

```
export JOB_TARGET=dev GO='OPERATOR-GO O3-524' && zsh -f ~/Buildo-scratch/dbjobs/O3-524/blocks/o3.zsh
```

**What he sees:**
- `TARGET 127.0.0.1:54322/postgres`;
- "readonly: transaction_read_only on, probe refused 25006";
- one line per lot;
- "o3 PASS …".

**If it does not pass:**
- REFUSED (rc 2): nothing was taken. He fixes the cause and runs the line again.
- STOP: he sends dev/STOP-NOTE.txt. r-release runs only on its marker.

**Expected time.** This is derived, not measured:
- The compute is about 1.5 to 3.3 s a lot: grounder-work-guard.txt §3; task-501 median 1,523 ms and max 2,468 ms; the derived 3,256 ms.
- The two reads together are guessed at 0.2 to 1 s a lot.
- 100 lots therefore take about 3 to 7 min. The snapshots add little (MB119-GO2 c3 with its fingerprint took 13 s), plus the warm-up.
- Total: about 5 to 9 min, with a bound of 15 min. If it reaches 25 min, he sends the console.

### 4. The record, the pass lines, and the close

**dev/O3-RECORD.json** is written once, last before PASS. It holds:
- job, target, head = PIN, holds_task_495 {fold 508dbef03, ancestor true}, and the blobs of report-compute.ts and first-open.mts;
- the seed, the frame counts and the O3-LOTS.json sha256;
- per lot: id, parcel_id, in_cohort, zoning_class, zone_pool, street_pool, rows, verdict, record_rows, the three read and compute times with phases, first_open_ms and stored_equal;
- the five summaries, warm_ms, the pool bands, errors, the machine and load lines, the two snapshot lines, started and ended.

**dev/PASS.txt** is written last:
- `PASS O3524 dev <ts>`
- `head=<PIN> holds_task_495=yes (508dbef03)`
- `readonly=PASS: transaction_read_only on (pool and client), probe 25006, snapshot before=after <md5>`
- `lots=100 in=50 out=50 list_sha256=<…> seed=O3-524-v1; pool bands ≤145:a 146-450:b 451-900:c >900:d`
- `first_open_ms p50=… p95=… max=… (lot …)`, and the same for compute_ms
- `stored_record_read_ms p50/p95/max record_rows_total=…`
- `stored_rows_read_ms p50/p95/max`
- `stored_equal=k/50`
- `gate_30s=UNDER|AT_OR_OVER`
- `read_1s=UNDER|OVER`
- `errors=0`

**If any lot errors:** FAIL.txt is written instead, and no p95 is claimed.

**If p95 is 30 s or more:**
- The job still PASSes, with `gate_30s=AT_OR_OVER`.
- task-188 stays stopped at its gate (card :309).
- The orchestrator brings the report-speed question to the operator against the 40 s line (RR-0707; task-188 :311).
- There is no re-run to shop for a better figure. A second run takes O3-RECORD-2.json.

**C2, the lane close.** The lane reads the job folder and connects to no database. It copies into docs/reports/lanes/2026-12-07/mcdb524/, each checked by sha256:
- dev/O3-RECORD.json to O3-RECORD.json;
- dev/O3-LOTS.json to O3-LOTS.json;
- dev/PASS.txt to O3-PASS.txt.
These are the generated outputs; their generator is blocks/o3.zsh run on dev on the operator's GO. In the same commit the card goes to BUILT with the evidence: PIN, the PASS line, the record sha and the rehearsal digest.

**The orchestrator, at the fold, on the board:**
- **task-188 dated note:** "the recorded task-496 100-lot first-open p95 of acceptance #6 is task-524's O3 record (task-495 :503 placed O3 on task-496, which never carried it): docs/reports/lanes/2026-12-07/mcdb524/O3-RECORD.json, summary.first_open_ms.p95 = X ms, head <PIN> holding task-495 (508dbef03)".
- **task-496 dated note:** its owed O3 was answered by task-524.
- **task-82 dated note:** both figures. Its timing line is ticked only if p95 is well under 35 s and both read p95s are at most 1 s.
- **The queue row.**

**What the task-188 lane reads:** that repo file, on a board head at or after the fold (Spec 137 §7.4, a named board commit). The scratch PASS.txt holds the same figure.

**The gate's wording is closed by the dated note.** No operator question is needed (MORNING-DECISIONS.md:820; RR-0839).

### 5. Who does what, in order

1. Lane: C1, the tool.
2. Lane: the job folder and the dry test, then the output review.
3. Operator: the tree line (§2).
4. Orchestrator: the rehearsal.
5. Operator: the GO (§3).
6. Lane: C2.
7. Orchestrator: the fold and the dated notes.

### Known traps
1: not applicable, no repo test file or count pin moves; C1 adds one lane-folder tool with its own self-test
2: applies, §4 C2 names the three generated copies and their generator (o3.zsh on dev), all under the Files line's lane folder
3: applies, commit messages name the work in words ("the 100-lot first-open timing"); no M-, LC-, R-, INV- or BOOT-1 token appears
4: applies, §0: every cite re-read at 3e3e4c380; wf2/mcrecords502 changes none of the cited files (it adds migration 341 and image-select code); mcengine188 has no diff
5: not applicable, no page-table key is added or removed; no fixture, page golden or landing sample is touched
6: not applicable, the tool sits in docs/reports/lanes, outside the client component globs; the blocks are scratch
7: not applicable, no product code changes, so no test turns red and no exact-list or count pin moves (grep target: none)
8: applies, §0 and §1: on dev at run time, parcels, lot stamps and parcel_maxbld_scenarios hold the GO-2 rows; parcel_report_records may hold none (switch off, report-record.ts:146); both reads are recorded
9: not applicable, no golden capture is made or carried; lot 173273 is used only as the untimed warm-up lot
10: applies, the Files line is written once, in the Description
11: applies, §1 and §4: O3-LOTS.json, O3-RECORD.json and PASS.txt are each written once, last; a re-draw must be byte-equal; a second run takes O3-RECORD-2.json
12: not applicable, no UI change of any kind; no 375px or tablet layout is touched by a timing job
13: not applicable, no no-value or placeholder copy is written; the record holds numbers and status words only
14: applies, §4 carries task-82's fold items F1 (b) and (c): the timing line stays unticked until both figures are recorded; the stored-read p95 is claimed by O3, not by the lane

Acceptance:
- first-open.mts --self-test is red before the summary code and green after (red.out, green.out). The import smoke runs no query.
- dry/dry.zsh shows the five rc 2 refusals with no database contact.
- REHEARSAL.pass exists, with a test-stack target, hooks_rc=0, origin_tip=PIN and the current blocks digest. teststack/PASS.txt carries readonly=PASS.
- dev/PASS.txt carries TARGET 127.0.0.1:54322/postgres, readonly=PASS with snapshot before=after, head=PIN holds_task_495=yes, lots=100 (50 and 50) with list_sha256, the first-open p50, p95 and max, both read p95s, and errors=0.
- The lane folder holds first-open.mts (C1) and O3-RECORD.json, O3-LOTS.json and O3-PASS.txt (C2), each byte-equal to the job folder by sha256.
- At the fold, task-188 and task-496 carry dated notes naming the record path, the p95 and the head. task-82 carries both figures.
- No stored row, setting or migration changes. The snapshots are equal, and the job tree is clean after the run.

Questions: none before the GO. One is conditional at close, only if record_rows_total = 0 on dev: may the long-form read p95 stand in for "stored-record reads p95 ≤ 1 s" until records are written? This is a storage question (MD:820). Recommendation: record both now, and tick task-82's read line only on the record read later.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
DATED NOTE 2026-12-07 evening (board record by the orchestrator): PLAN-524-v1 posted as handed back by the planner (its second pass: the measuring tool in the repo lane folder, the job blocks in scratch, the job tree as the operator's step). The card was made on RR-0897 (the operator is present for the 100-lot timing check; the job had never been built). Not yet reviewed. Next: plan review round 1 (lenses, seats, a separate grounder).
<!-- SECTION:NOTES:END -->
