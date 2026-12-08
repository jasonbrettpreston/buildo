---
id: TASK-524
title: >-
  O3 the 100-lot first-open timing on dev (read-only): the recorded p95 that the
  engine work guard and task-188 wait for
status: LATER
assignee: []
created_date: '2026-12-07T21:08:00Z'
updated_date: '2026-12-08T17:43:00Z'
labels:
  - LANE-RECORDS
  - McBylaws
  - PLAN-IN-REVIEW
milestone: m-3
dependencies: []
priority: high
type: build
ordinal: 203210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
type: fix

Owed orchestrator step O3 of task-82: "the 100-lot timing (named list, fixed seed, random lots across zone-pool sizes) on dev, read-only, under the operator's GO" (task-82 :377), with the stored-record read p95 against 1 s (:378); "includes random lots outside the cohort spread across zone-pool sizes" and "stored-record reads p95 <= 1 s (ruled)" (:74, :82); ONE-4 a "first-open p95 well under 35 s on 100 random lots" (:80). task-495 :503 and :760 handed it to task-496, which never carried it (no O3 line in that card). RR-0897 (MORNING-DECISIONS.md:4683): the operator is present now; the typed GO is asked once the job is rehearsed.

What is built, and where: per the 2026-11-18 ruling, tooling is "built in the Buildo repo under its hooks, suite, CI and history. Not in ~/Buildo-scratch" (MORNING-DECISIONS.md:742-745). So the read-only timing tool goes in scripts/analysis/. That folder is where the repo's read-only database instruments live: parcel-sanity-audit.js and parcel-field-dump.js, locked by src/tests/parcel-analysis-cli.logic.test.ts, and the *-cohort-differential tools, for example src/tests/load-zoning-cohort-differential.logic.test.ts. The tool's pure logic sits in its own module, tested by a logic test in src/tests/. Both paths are governed by the rule-list rows lane-tools and tests in scripts/analysis/rule-lists.json.

Only the operator-driven job blocks are in scratch: ~/Buildo-scratch/dbjobs/O3-524/, in the MB119-GO2 / MF124-341 form. The record copies go in the lane folder. The dated notes on task-188, task-496 and task-82, and the queue row, are the orchestrator's, made on the board at the fold.

Type: fix, the card's own type. A card that names scripts/ or src/ paths must be build or fix (rule-lists.mjs:109-115), and both get the same lens set (rule-lists.mjs:278-279).

Not in scope: any change to the compute, a page, a stored row, a migration or a setting.

Files: backlog/tasks/task-524 - O3-the-100-lot-first-open-timing-on-dev-read-only-the-recorded-p95-that-the-engine-work-guard-and-task-188-wait-for.md, scripts/analysis/first-open-timing-lib.mjs, scripts/analysis/first-open-timing.mts, src/tests/first-open-timing.logic.test.ts, docs/reports/lanes/2026-12-07/mcdb524/O3-RECORD.json, docs/reports/lanes/2026-12-07/mcdb524/O3-LOTS.json, docs/reports/lanes/2026-12-07/mcdb524/O3-PASS.txt
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 src/tests/first-open-timing.logic.test.ts is red with the tool files absent and green after C1, checks (a) to (e): summary, bands, select text, computeLot drift lock and read-only source scan.
- [ ] #2 C1 passes the real hooks, and the station suite passes with the new test.
- [ ] #3 dry/dry.zsh shows the five rc 2 refusals with no database contact.
- [ ] #4 REHEARSAL.pass exists with a test-stack target, hooks_rc=0, origin_tip=PIN and the current blocks digest; teststack/PASS.txt reads readonly=PASS.
- [ ] #5 dev/PASS.txt carries TARGET 127.0.0.1:54322/postgres, readonly=PASS with snapshot before=after, head=PIN holds_task_495=yes, lots=100 (50 and 50) with list_sha256, first_open p50/p95/max, both read p95s, and errors=0.
- [ ] #6 The lane folder holds O3-RECORD.json, O3-LOTS.json and O3-PASS.txt, each byte-equal to the job folder by sha256.
- [ ] #7 At the fold, task-188 and task-496 carry dated notes naming the record path, the p95 and the head; task-82 carries both figures.
- [ ] #8 No stored row, setting or migration changes, and the job tree is clean after the run.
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

**The no-write path is computeLot.**
- report-compute.ts:9 says "Nothing is written" and :16 says "no write". The body is :97-133: lot facts, record inputs, config, batch statement, lookups, materializeRows, neighbours, projection, pageForVerdict.
- It is gated at :96 on MAXBLD_WEB_LIVE, which is pinned false (src/lib/surfaces/maxbld-web.ts:22). Called as it is, it answers null.
- So the tool mirrors :97-133 statement for statement with the same exports:
- read-stored.ts :190, :142, :331, :344;
- resolveConfig, from scripts/lib/step/config.js;
- buildSourceSql and materializeRows, exported by the compute module under scripts/lib/compute/ at :837 and :839;
- projectStoredPage, CURRENT_SEED_SHAS and pageForVerdict (report-page.ts:44).
- Drift is locked twice: in the suite (test (d) in §1) and in the job (a blob pin on report-compute.ts).

**Why not the other routes.** The step runner writes. There is no dry-run flag. The worker (task-505) is LATER: child_ms is null (report-compute.ts:25, :136), so the server computes in process, and so does the tool.

**The stored reads.**
- The customer read is readCurrentSettingsSha, then readStoredRecord with neighbours (report-page.ts:61-66). It reads parcel_report_records, which is written only behind the same switch (report-record.ts:146). It may be empty on dev.
- So the tool also times readStoredPage (read-stored.ts:203): the 419 stored rows a lot.

**The code has not moved since GO-2.** The diff from cc64627fb to 3e3e4c380 over src/lib, scripts/lib, scripts/seeds and migrations is empty. 508dbef03 (the task-495 fold) is an ancestor of both.

**Dev now** (MB119-GO2/dev/PASS.txt): 804,899 rows, 1,921 lots, 419 a lot, fingerprint 228fcf9d, migration 340 applied.

No existing 100-lot list was found.

### 1. Lane mcdb524: builds files only, no database. One review part: about 300 lines in the repo, about 400 in scratch.

**C1, in the repo, through the real hooks, tests first.**

**src/tests/first-open-timing.logic.test.ts** is written first and run red with the tool files absent. It makes no database contact: pure logic and source scans only, in the parcel-analysis-cli.logic.test.ts form.
- (a) Nearest-rank p95 on a fixed 100-value vector is the 95th sorted value; p50 and max likewise; the summary carries each figure's lot.
- (b) poolBands counts a fixed list correctly across ≤145, 146-450, 451-900 and >900 (the task-82 bands, mcengine82 measure.out).
- (c) selectSql(seed) contains `md5('<seed>:'||id)`, the five zones and the 50/50 split. It contains no INSERT, UPDATE, DELETE, CREATE (except the probe text), ALTER or DROP.
- (d) Drift lock: the ordered call names in report-compute.ts, between `const tRead` and `return { response`, equal the lib's MIRROR_SEQUENCE. The names are readLotFacts, readRecordInputs, resolveConfig, buildSourceSql, the two lookup queries, the batch query, materializeRows, neighboursOrUnavailable, projectStoredPage and pageForVerdict. A change to computeLot turns this red.
- (e) A source scan of first-open-timing.mts: it contains the read-only probe (SHOW transaction_read_only, and CREATE TEMP TABLE expecting 25006) and no write statement. The file is never imported, because it connects at module scope; it is scanned as source, as parcel-field-dump.js is.

**scripts/analysis/first-open-timing-lib.mjs** holds the pure functions: percentile, summarise, poolBands, selectSql, snapSql and MIRROR_SEQUENCE.

**scripts/analysis/first-open-timing.mts** is the CLI. It runs as `node -r dotenv/config --import tsx` with cwd = the job tree; the scripts precedent for a tsx TypeScript script is package.json:23, scripts/seed-trades.ts. In order:
1. Asserts the server port and database equal the target.
2. Asserts transaction_read_only is on, on a pool query and on a `pool.connect()` client.
3. Runs the temp-table probe, which must fail with 25006; otherwise exit 2 before any lot.
4. Warm-up: one untimed compute of lot 173273, recorded as warm_ms.
5. Times each lot once and records:
 - stored_record_read_ms, with record_rows and verdict;
 - compute_ms: the mirror, with the ComputePhases (report-compute.ts:83);
 - stored_rows_read_ms;
 - first_open_ms = stored_record_read_ms + compute_ms (the read misses, then the compute; the record write is excluded);
 - zone_pool and street_pool, from the batch row (compute module :616-617);
 - rows;
 - for in-cohort lots, stored_equal: computed vs stored (building_type, field_id, content_sha).
6. A thrown compute or a miss is an error; any error means p95 null.
7. Writes only `--out`.

**The job folder ~/Buildo-scratch/dbjobs/O3-524/ (scratch).** It is built after C1, so PIN = C1. This is the task-502 form: card :404, "detached at the C2b commit".

- **blocks/lib/** is a byte copy of MB119-GO2/blocks/lib/.
- **blocks/expect.zsh** holds the constants:
- `JOB=O3524`; `GO_WANT="OPERATOR-GO O3-524"`, compared and never exported;
- `PIN`=C1; `T495`=508dbef03 in full;
- `RC_BLOB` (report-compute.ts) and `TOOL_BLOB` (first-open-timing.mts), both at PIN;
- `BASE`=origin/wf1/mb-rulings at build;
- `WT=~/Buildo-wt-dbj-o3`; `HK=~/Buildo-wt-dbj-o3hk`;
- the dev pins: END_FP 228fcf9d2344cf838c221a348bdf4f75, ROWS 804899, LOTS_STORED 1921, RPP 419, and 340 recorded with value 50;
- `SEED=O3-524-v1`;
- a target switch with NO default: rc 2 when unset or unknown (the MB119-GO2 expect.zsh form).

**blocks/o3.zsh** makes no database write. In order:
1. Checks BLOCKS.sha256 and GO, then sources the rehearsal gate (RG_JOB=$NI, RG_REPO=$WT, RG_BRANCH=HEAD). Every refusal up to this point comes before any database contact.
2. tree_ok: $WT is at PIN and clean, both blobs match, and `merge-base --is-ancestor $T495 $PIN` holds.
3. Prints the host as "TARGET <host:port/db>", which must equal WANT_HP; pgtriple on dev.
4. Quiet checks: idle_or; no other non-idle client session; no suite process (the MB119-GO2 rehearse.zsh busy test); dblock and SUITE.lock free.
5. Takes both locks.
6. Dev only: checks the dev pins through `q`, which carries the read-only prefix (_common/common.zsh:41). A mismatch is a STOP naming r-release.
7. Before snapshot, from the lib's snapSql:
 - parcel_maxbld_scenarios fingerprint and count;
 - parcel_report_records count and md5;
 - pipeline_runs count and max id;
 - schema_migrations count;
 - logic_variables md5;
 - parcel_user_inputs count.
8. Draws the list with selectSql through `q`:
 - frame: lots with a lot stamp and zoning_class in R, RD, RS, RT or RM;
 - 50 in the cohort and 50 outside, in md5 seed order;
 - refuses if either half has fewer than 50, or the outside frame has fewer than 1,000;
 - the list is written once; a re-draw must be byte-equal.
9. Runs the CLI: `$CLEAN_DB PGOPTIONS='-c default_transaction_read_only=on' $NODE -r dotenv/config --import tsx $WT/scripts/analysis/first-open-timing.mts …`. node-postgres 8.20 reads PGOPTIONS (connection-parameters.js:9-22, :83).
10. The after snapshot must equal the before snapshot, or STOP `report`.
11. Writes O3-RECORD.json once, then PASS.txt or FAIL.txt last.
12. Releases.

**The other scratch files:**
- **blocks/r-release.zsh**, run only on its marker: re-snapshots, requires the snapshot to equal the before one, and releases.
- **BLOCKS.sha256** and **RUN.md**.
- **rehearse.zsh**, ported from MB119-GO2, test stack only:
- R0: no GO gives rc 2 with nothing taken;
- o3.zsh;
- the hooks in $HK (made as at rehearse.zsh:57): step-validate --staged and gate --ci --base $BASE;
- the job tree must still be clean;
- REHEARSAL.pass is written once, last: blocks_sha256, target=127.0.0.1:55322/postgres, hooks_rc=0, origin_tip=PIN, table_version, timings, readonly=PASS.
- **dry/dry.zsh**, no database: five rc 2 refusals (JOB_TARGET unset, JOB_TARGET unknown, wrong GO, a BLOCKS mismatch on a copy, dev without REHEARSAL.pass).

### 2. The job tree and the rehearsal

**The job tree is the operator's step, in his own terminal.** This is the MB119-GO2 RUN.md:6 form, "made by the operator". PLAN-496-v5:453 and task-502 :404 name the orchestrator but no tool, and no tree tool exists.

```
git -C ~/Buildo-wt-board worktree add --detach ~/Buildo-wt-dbj-o3 <PIN> && ln -s ~/Buildo/node_modules ~/Buildo-wt-dbj-o3/node_modules && ln -s ~/Buildo/mobile/node_modules ~/Buildo-wt-dbj-o3/mobile/node_modules
```

**The rehearsal is the orchestrator's step, on the test stack only.**
1. Check the test-stack dblock and SUITE.lock are free; mcrecords502's migration-341 job must not hold the stack.
2. `zsh -f ~/Buildo-scratch/dbjobs/O3-524/rehearse.zsh`.
3. Read REHEARSAL.pass and tell the operator the job is ready.

The test stack's figures are not the record.

### 3. The dev run: the operator, in his own terminal

**Stop first** (the MB119-GO2 RUN.md list): the dev web server, the mobile dev client, any psql or GUI session, any dev step, any suite.

**GO:**
```
export JOB_TARGET=dev GO='OPERATOR-GO O3-524' && zsh -f ~/Buildo-scratch/dbjobs/O3-524/blocks/o3.zsh
```

**He sees** the TARGET line (127.0.0.1:54322/postgres), the read-only line, one line per lot, then "o3 PASS".
- REFUSED (rc 2): nothing was taken; fix the cause and type the line again.
- STOP: send dev/STOP-NOTE.txt.

**Time, derived:**
- Compute: about 1.5 to 3.3 s a lot (grounder-work-guard.txt §3; task-501: 1,523 ms median, 2,468 ms max; derived figure 3,256 ms).
- Reads: about 0.2 to 1 s a lot.
- 100 lots: about 3 to 7 min. With snapshots and warm-up: about 5 to 9 min.
- Bound: 15 min. At 25 min, send the console.

### 4. Record, pass lines, close

**dev/O3-RECORD.json**, written once, holds:
- head=PIN; holds_task_495 {fold 508dbef03, ancestor true}; both blobs;
- seed, frame counts and list sha256;
- the per-lot rows;
- p50, p95 and max, each with its lot, for first_open_ms, compute_ms, core_ms, stored_record_read_ms and stored_rows_read_ms;
- warm_ms, pool bands, errors, machine and load, both snapshots, start and end.

**dev/PASS.txt**, written last:
- `PASS O3524 dev <ts>`
- `head=<PIN> holds_task_495=yes (508dbef03)`
- `readonly=PASS: transaction_read_only on (pool and client), probe 25006, snapshot before=after <md5>`
- `lots=100 in=50 out=50 list_sha256=<…> seed=O3-524-v1; pool bands …`
- `first_open_ms p50/p95/max (lot)`
- `compute_ms p50/p95/max`
- `stored_record_read_ms p50/p95/max record_rows_total=…`
- `stored_rows_read_ms p50/p95/max`
- `stored_equal=k/50`
- `gate_30s=UNDER|AT_OR_OVER`
- `read_1s=UNDER|OVER`
- `errors=0`

**On an error:** FAIL.txt, and no p95 is claimed.

**At a p95 of 30 s or more:**
- The job still passes, with `gate_30s=AT_OR_OVER`.
- Reports are not switched on until the timing passes; task-188 is not stopped by it, because its work bound was set without this timing (task-188 acceptance #6; RR-0906, with RR-0904).
- The orchestrator puts a report-speed question to the operator against the 40 s line (RR-0707; task-188 §3), before reports are switched on.
- No re-run to get a better figure. A second run writes O3-RECORD-2.json.

**C2, the lane close.** It reads the job folder and makes no database contact. It copies dev/O3-RECORD.json, dev/O3-LOTS.json and dev/PASS.txt into the lane folder as O3-RECORD.json, O3-LOTS.json and O3-PASS.txt, sha256-checked. These are the generated outputs; their generator is blocks/o3.zsh run on dev on the GO. The card goes to BUILT with PIN, the PASS line, the record sha and the rehearsal digest.

**The orchestrator, at the fold, on the board:**
- **task-188 dated note:** "the 100-lot first-open p95 that task-188 acceptance #6 owes to task-524 before reports are switched on is task-524's O3 record (task-495 :503 placed O3 on task-496, which never carried it): docs/reports/lanes/2026-12-07/mcdb524/O3-RECORD.json, summary.first_open_ms.p95 = X ms, head <PIN> holding task-495 (508dbef03)".
- **task-496:** a dated note that O3 is answered.
- **task-82:** both figures; its timing line is ticked only if p95 is well under 35 s and both read p95s are at most 1 s.
- **The queue row.**

The report switch-on reads that repo file on a board head at or after the fold (Spec 137 §7.4); the task-188 lane does not wait for it. No operator question is needed (MD:820; RR-0839).

### 5. Order
1. Lane: C1, tests first.
2. Lane: the job folder, the dry test, the output review.
3. Operator: the tree line.
4. Orchestrator: the rehearsal.
5. Operator: the GO.
6. Lane: C2.
7. Orchestrator: fold and dated notes.

Known traps: Spec 137 §7.6 sha256:dd765dcdab10
Known traps block:
1: not applicable, no existing test count moves; the one new test file is added in C1 alone and nothing counts test files
2: applies, the Files line names the three record copies, each written by blocks/o3.zsh on dev and copied in C2
3: applies, commit messages name the work in words ("the 100-lot first-open timing tool"); no M-, LC-, R-, INV- or BOOT-1 token appears
4: applies, §0 cites were re-read at 3e3e4c380; wf2/mcrecords502 changes none of them (migration 341, image select); mcengine188 has no diff
5: not applicable, no page-table key is added or removed, so no fixture, page golden or landing sample is touched
6: not applicable, scripts/analysis and src/tests lie outside the client component globs that chk3 checks for new files
7: applies, §1 C1: git grep finds no list or count that pins test or analysis files (parcel-analysis-cli.logic.test.ts is named only in archive and assessment documents)
8: applies, §0 and §1: dev parcels, lot stamps and parcel_maxbld_scenarios hold the GO-2 rows at run time; parcel_report_records may be empty while the switch is off; both reads are recorded
9: not applicable, no golden capture is made or carried; lot 173273 is only the untimed warm-up lot
10: applies, the Files line is written once, in the Description, with the card file first
11: applies, §1 and §4: the list, the record and PASS.txt are each written once, last; a re-draw must be byte-equal; a second run takes O3-RECORD-2.json
12: not applicable, no UI change of any kind; no 375px or tablet layout is touched by a timing tool
13: not applicable, no no-value or placeholder copy is written; the record holds numbers and status words only
14: applies, §4 carries task-82's fold items F1 (b) and (c): the timing line stays unticked until both figures are recorded, and the read p95 is claimed by O3

Acceptance:
- src/tests/first-open-timing.logic.test.ts is red with the tool files absent and green after C1, checks (a) to (e): summary, bands, select text, computeLot drift lock and read-only source scan.
- C1 passes the real hooks, and the station suite passes with the new test.
- dry/dry.zsh shows the five rc 2 refusals with no database contact.
- REHEARSAL.pass exists with a test-stack target, hooks_rc=0, origin_tip=PIN and the current blocks digest; teststack/PASS.txt reads readonly=PASS.
- dev/PASS.txt carries TARGET 127.0.0.1:54322/postgres, readonly=PASS with snapshot before=after, head=PIN holds_task_495=yes, lots=100 (50 and 50) with list_sha256, first_open p50/p95/max, both read p95s, and errors=0.
- The lane folder holds O3-RECORD.json, O3-LOTS.json and O3-PASS.txt, each byte-equal to the job folder by sha256.
- At the fold, task-188 and task-496 carry dated notes naming the record path, the p95 and the head; task-82 carries both figures.
- No stored row, setting or migration changes, and the job tree is clean after the run.

Questions: none before the GO. One is conditional at close, only if record_rows_total = 0 on dev: may the long-form read p95 stand in for "stored-record reads p95 ≤ 1 s" until records are written? This is a storage question (MD:820). Recommendation: record both, and tick the task-82 read line only on the record read later.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
DATED NOTE 2026-12-07 evening (board record by the orchestrator): PLAN-524-v1 posted as handed back by the planner (its second pass: the measuring tool in the repo lane folder, the job blocks in scratch, the job tree as the operator's step). The card was made on RR-0897 (the operator is present for the 100-lot timing check; the job had never been built). Not yet reviewed. Next: plan review round 1 (lenses, seats, a separate grounder).

DATED NOTE 2026-12-07 evening (board record by the orchestrator): PLAN-524-v1 re-posted in the planner's third pass. The plan review tool refused the second pass ("the Files line of a build task resolves to no rule list"); the planner moved the timing tool to scripts/analysis with a logic test in the suite and wrote the Files line with the card file first. Not yet reviewed. Next: plan review round 1.

DATED NOTE 2026-12-07 evening (board record by the orchestrator): PLAN-524-v1 re-posted in the planner's fourth pass: the known-traps line moved under the plan heading, where the posting step keeps it; nothing else changed. Not yet reviewed. Next: plan review round 1.

DATED NOTE 2026-12-07 evening (board record by the orchestrator; RR-0902, operator, verbatim: "recommendation accepted"): this card is parked together with task-188. The measurement is taken once, on the real route, when the report is being switched on for launch. PLAN-524-v1 is posted; round 1 lens outputs (44 findings) and the seat reports are kept in docs/reports/reviews/task-524/ unruled; no grounder or planner is started. The reality-check seat's findings (the figure is a lower bound; the draw does not guarantee the large pools; the record read cannot be timed while no records are stored) are to be read first when the card is picked up.

DATED NOTE 2026-12-07 evening (board record; RR-0906, operator, verbatim: "1 was for task 188 - selecting option one", confirming RR-0904 "1"): task-188 no longer waits for this card and is no longer parked with it; its work bound is re-set to 2,190 without the recorded figure. This card carries the 100-lot first-open timing as a check that must pass before reports are switched on, measured on the real route. RR-0906 replaces RR-0902's parking of task-188; this card stays parked until the report works (RR-0906). Plan lines :229, :230, :236 and :241 were brought to this. The title is kept because the Files line and the review files name its file; this note supersedes the title's words that task-188 waits for this card. The round 1 plan review stays unruled, and nothing else in the plan is re-planned.
<!-- SECTION:NOTES:END -->
