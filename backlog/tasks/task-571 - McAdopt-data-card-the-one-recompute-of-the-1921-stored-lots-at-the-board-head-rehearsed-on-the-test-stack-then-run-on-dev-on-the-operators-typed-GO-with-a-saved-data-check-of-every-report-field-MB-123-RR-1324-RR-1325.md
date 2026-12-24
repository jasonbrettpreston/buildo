---
id: TASK-571
title: >-
  McAdopt data card: the one recompute of the 1,921 stored lots at the board
  head, rehearsed on the test stack then run on dev on the operator's typed GO,
  with a saved data check of every report field (MB-123; RR-1324, RR-1325)
status: LATER
assignee: []
created_date: '2026-12-23T01:43:00Z'
updated_date: '2026-12-24T00:07:00Z'
labels:
  - LANE-RECORDS
  - McBylaws
  - McAdopt
milestone: m-3
dependencies:
  - TASK-570
type: build
ordinal: 242210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Standard: docs/specs/02-web-admin/mcadopt-standard.md

Why: every stored option figure on dev (804,899 rows for 1,921 lots) was written by one pass on 2026-12-07 (job MB119-GO2, task-496) and carries the catalogue and switchboard fingerprints of that day. Catalogue and compute changes folded since (commits 0397d6e7b and ae587ec1e) and the by-law card this one depends on change the answers, and 38 catalogue fields have no stored rows. No live card owned the next recompute.

What: ONE recompute of the option figures (the compute_maxbld_scenarios step) on the 1,921 stored lots at the board head, after the by-law card has folded and been pushed. In the form of job MB119-GO2: a job folder with pinned blocks, rehearsed on the test stack with the real hooks, then run on dev only on the operator's typed GO. After the run, a saved data check proves the store against the report's fields.

Ruling: RR-1324, operator, verbatim: "Also I don't want to lost the real databse gaps - can we add a card for this as part of the adoption process - this would also use another lane.  We need a better understanding of this - ie renovations - did all teh cards from this increment run.  etc. Mcincrement,McBylaws and McProof - completely different process. These have to be fixed - how- when etc." RR-1325, operator, verbatim: "That's good news! Accepted" and "ensure they are listed as Mcadoption cards so they dont get lost with a different lane name" RR-1325 accepted this card in these words: "2. Recompute card, new: one rehearsed recompute of the 1,921 lots on dev, after card 1. About 65 to 75 minutes, on your typed GO." RR-0861 ruled the storage line for task-496's job only; this job needs its own ruling.

Not in scope: cost keys (cost is priced when the report opens and is not stored, RR-0934, RR-0943); renovation rows (made per lot from the house details, never in a batch); any change to the compute code; lots outside the 1,921; the sixplex and semi-detached part of task-205, which stays on that card.

Size at registration (RR-1238): a job folder and its records outside the repo, and the queue row; no code diff expected. Rehearsal about 80 to 100 minutes; the dev run about 65 to 75 minutes from GO to pass; building the folder about 1.5 to 2 hours (figures carried from task-496).

Operator-only: the typed GO; the storage-line ruling for this job (default: as RR-0861, reported as over the line and passed); whether any Layer 2 by-law work is wanted first, since that would mean a second recompute later (default: this run does not wait); whether this card replaces task-205 for these 1,921 lots (default: yes for these lots only, task-205 keeps the rest).

Ids: MB-123 (claimed). Queue: the McBylaws queue; the row is written at launch. Job folder: ~/Buildo-scratch/dbjobs/MB123-GO.

Source: the field check and the trace of 2026-12-22 (~/Buildo-scratch/lanes-20261222/field-db-check/FIELD-DB-CHECK.txt, GAP-TRACE.txt) and the ruling of Gap-Grounder-R7 (~/Buildo-scratch/lanes-20261222/gapcards/GAP-GROUNDER-RULING.txt). Database counts below are the trace's and were not re-run by the grounder.

Files: docs/reports/red-evidence/MB-123/predictions.md, docs/reports/red-evidence/MB-123/data-check.sql, docs/reports/red-evidence/MB-123/rehearsal.md, docs/reports/red-evidence/MB-123/dev-run.md, docs/reports/red-evidence/MB-123/data-check-dev.md, docs/reports/reviews/task-571/
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The job folder is built in the form of MB119-GO2, hash-pinned, with new pins and a rehearsal pass record.
- [ ] #2 The rehearsal on the test stack passes with the real hooks; no stored value moves except the moves the by-law card names.
- [ ] #3 On dev, the checks show one run of 1,921 lots, one catalogue fingerprint and one switchboard fingerprint equal to the tree's, and the by-law card's lots changed as predicted.
- [ ] #4 Storage is reported against the 1,650 MiB line and passes only under the operator's ruling for this job.
- [ ] #5 A saved data check (in the job folder, with its query text) is run read-only on dev after the checks: for every field the report page binds, per option and building type, the count of lots carrying a value out of the lots in scope; the stored catalogue and switchboard fingerprints against the tree's; and the fields the signed field table hides behind its plus-N counts. The job FAILS if any stored row's fingerprint differs from the tree's, if any bound field holds a value on 0 lots, or if any bound field not on the by-design list (renovation figures made at the pick, cost priced at open, Options 5 and 6 while hidden) has no stored rows; a field whose share of filled lots falls more than 5 points below the previous pass is listed and ruled.
- [ ] #6 The GO is typed by the operator while present; no station run and no seat save in that window.
- [ ] #7 M1: this card's plan carries a 15: line in its Known traps block and every checklist item A1 to F1 with the section that meets it and its result line.
- [ ] #8 M2: met, carried from task-570 (MB-122): the drawn change lands here. After the dev recompute, the switch subset's evidence of ADOPT.COMPARE is generated, current to the page-table sha and green for the pitched peak and wall on the 1,368 lots (peak is the by-law overall height limit less any dropped storey; wall is the built storeys stacked); each failed pair is fixed or ruled; if ADOPT.COMPARE is not current, the card says so and names the card that owns it.
- [ ] #9 M3: report-schema.mjs --check stays green; strict (RS-13) not applicable, the card accepts no option.
- [ ] #10 M4: not applicable, no report binding is added or changed by this card.
- [ ] #11 M5: the card reports lines added and removed in mobile/src, src/lib and src/components (none expected).
- [ ] #12 M6: the integration seat and the reality-check seat answers for this card are on record as finding lines, each ruled by the grounder.
- [ ] #13 M7: no mock page file, mock-only text or trial data is in the diff.
- [ ] #14 The saved data check also reports, read-only, the count of RM houseplex lots by stored height_m and by label (12.0 m on an unlabelled lot by M-201, 10.0 m or the mapped value otherwise), so a lot that still stores 10 m is shown as a stale row or a Layer 2 gap.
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
PLAN-571-v1. task-571, MB-123, lane mcdata571 (planned). Planner read-only at wf2/board 531fd1a07, 2026-12-23. One recompute of the 1,921 stored lots: rehearsed on the test stack, then run on dev on the operator's typed GO, then a saved data check.
Ticket: MB-123 · McBylaws queue (row written at launch by the orchestrator) · lane mcdata571 · stage plan
Rule: RR-1325 (below), RR-1324, RR-1327 item 3 (storage), RR-1367 (GO on record). The card is the missing-owner card for the next recompute (GAP-TRACE.txt:7, :79, :103).
Ruling: RR-1325 "2. Recompute card, new: one rehearsed recompute of the 1,921 lots on dev, after card 1. About 65 to 75 minutes, on your typed GO."
Ruling: RR-1324 "These have to be fixed - how- when etc."
Ruling: RR-1327 "1 yes 2 yes 3 yes"
Ruling: RR-1367 "Side lane TASK 571 has my GO"
Ruling: RR-1340 "2. definitely b"
Ruling: RR-0861 "1 yes 2 yes 3 explain"

Known traps: Spec 137 §7.6 sha256:a3e9643dc17f
1: not applicable, the card changes no test and no count or list pin; its repo diff is records under docs/reports only.
2: not applicable, no generator runs into the repo: the job folder generates its own files outside the repo, and the compare tables go to the exempt lanes folder.
3: applies, section 2 (commit messages): register rows and rule ids are named in words; trailers Task and McBylaws-Task only, no M-n token in the subject or body.
4: applies, every cite in this plan was re-read at 531fd1a07. Section 2 re-reads the head before the first commit. The plan cites no file a running lane is changing: report-page.json and the decl are read-only inputs, pinned by sha at the job-folder build.
5: not applicable, no page-table key is added or removed; report-page.json is read only, to list the bound fields.
6: not applicable, no file is added under a chk3 component glob; the repo diff is docs/reports records only.
7: applies, section 15 READER CHECK: plan-readers found 0 readers of the Files paths; the five grep hits on docs/reports/red-evidence/ are named not changed, each with its reason.
8: applies, section 7: each data-check count names its source table and when that table holds a value (catalogue rows written by the batch; parcels columns always; user_input only after a user entry; coa_neighbours at read time; records on first open).
9: not applicable, no golden capture is made; the bare step is run as job MB119-GO2 ran it on dev, and no golden member is carried.
10: applies, the Files line is written once, in the Description (CARD NOTES 1); this plan only refers to it.
11: applies, section 3: REHEARSAL.pass, PASS.txt and DATA-CHECK.txt are each written once and last by their block. A second rehearsal removes the old pass first (MB119-GO2 rehearse.zsh:27).
12: not applicable, the card has no UI change; no layout at 375px or tablet is touched.
13: applies, section 7: the data check reports "Not yet evaluated" rows (value null) as no value, never 0. The rule is mcadopt-standard.md section 2 rule 6, cited, with no copy change.
14: applies, section 9 not-built list: the items task-570 carried (operator item P1; the H4 notes q2 to q4 and the records count; the M2 carry; the standalone golden not re-captured) are each placed.
15: applies, sections 11, 13 and 14: docs/specs/02-web-admin/mcadopt-standard.md is applied whole. The mock stays the standard for M2, both seat questions are asked with their instruments, checklist A1 to F1 carries result lines, and M1 to M8 are answered.

null: applies, section 7 rule V0: a stored row whose value is null (not_evaluated, not_buildable or status-only) counts as "no value" and never as 0. The status-only field permitted is counted by its status (project.ts:380-382).
link expired: not applicable, the job and the data check use no link, token or signed address, cached or live; only local database sessions.
request fails: applies, sections 3 and 6: a failed psql or node call in a block is REFUSED (rc 2) before the lock and STOP (rc 1, marker names the next file) after it; the c2 poll treats a failed count read as operational (MB119-GO2 c2.zsh:77-87).
row absent: applies, sections 5 and 7: a missing key is a rowcheck failure (rowcheck.cjs, missing 0 required). A bound field with no stored rows is FAIL F3 unless it is on the by-design list.
user not entitled: not applicable, the job runs as the database owner through the job env runner; no user, role or entitlement path is read or changed.
Reduce Motion: not applicable, the card draws nothing and changes no motion code; the compare tool's rm state is only measured.
read error: applies, sections 3 to 7: an unreadable copy, a sha mismatch, an unparsable q7 or data-check file (q7diff.cjs rc 2, dccmp.cjs rc 2) or a failed SELECT refuses or STOPs with the next file named; never a pass.

Database: adds no table, the job rewrites rows of the existing parcel_maxbld_scenarios table on dev by the step's own upsert and adds no table, column, index or migration.
Ids claimed: MB-123
Size: records only. Expected about 45,000 bytes of review diff, high about 70,000, stop 80,000: predictions.md about 5,000; data-check.sql about 15,000 to 25,000 (generated); rehearsal.md about 6,000; dev-run.md about 6,000; data-check-dev.md about 10,000 to 15,000. No code and no tests. The reviews and lanes folders are exempt (rule-lists.json:264). The card's registration size (RR-1238) is unchanged.

## 1. Facts the plan rests on (each cited)
F1 Dev today: 804,899 rows, 1,921 lots, 419 keys a lot, fingerprint 228fcf9d, one sha set: catalogue 0f006042313a, switchboard 66c814b3ad06 (MB119-GO2 dev/PASS.txt; GAP-TRACE.txt:6-7, :79). Migrations 339 and 340 present (dev/PASS.txt "340 kept"). Storage 1,763.81 MiB at 12-07 (dev/PASS.txt storage_mib).
F2 What the tree adds since 12-07:
- task-188 (MB-120): 24 keys a lot, 46,104 rows. These are 5 coa_* keys on each of the 3 house types and 3 suite_coa_* keys on each of the 3 garden types. Every one is not evaluated (MB42-RECAP teststack/PASS.txt not_evaluated line; MB42-RECAP REPORT.md:76-78).
- 0397d6e7b (MB-42) and ae587ec1e (MB-121): no value or status move on the six stored types. Measured 0|0 on the test stack (MB42-RECAP PASS.txt; MB121-RECAP run3 PASS.txt). Renovation rows need an owner entry and are never batch rows (compute-maxbld-scenarios.js:195-205, cited in GAP-TRACE.txt:20).
- task-570 (MB-122): 4,116 rows on 1,372 lot-type pairs move, in the three pitched fields only. That is 1,366 RM and 2 RT houseplex lots, plus 2 RT lots each for the detached house and the house with a suite. Other values move 0, and a rerun writes 0 (MB122-RECAP teststack/PASS.txt; run2/q7-diff.out; run2/predictions.txt).
F3 The board's compute inputs did not move after the MB-122 build tree: `git diff --stat 0fe0227f4 531fd1a07 -- scripts/seeds/ scripts/lib/ docs/reference/bylaw-layer2-input.json scripts/compute-maxbld-scen*` is empty. So the end state is predicted equal to MB122 run 2: q7 rows run2/q7.tsv and fingerprint eafde5006bd4801151a23f5a73ffab7a (MB122 teststack/c3-fp.out).
F4 The 38 empty catalogue fields (GAP-TRACE.txt:77): the 8 coa fields gain rows (F2), all with no value. The 30 reno_* fields keep 0 rows by design (GAP-GROUNDER-RULING.txt:170, :212).
F5 task-570 is folded at cbc2d4c83 and NOT pushed: cbc2d4c83 is not an ancestor of origin/wf1/mb-rulings (f4e289c13), the push target (rehearsal-gate.zsh RG_BRANCH default). The local remote ref is UNVERIFIED as current, since no fetch is allowed.
F6 Test stack today, the state MB122 restored at 15:00:09 (MB122 PASS.txt "the start state RESTORED"): 851,003 rows, fingerprint fdf978e5, shas b55f3424/7dbf298d/b11a9d1a. MIGS_STATE is 326|347 (PREFLIGHT.out q5, q5b, q6).
F7 A dev-start copy exists: MB119-GO2/teststack/pre-p0-post-table.copy. It has 804,899 lines, 17 columns, sha256 56274725f26e..., fingerprint 228fcf9d (its .sha256 and .fp files), and its rows carry dev's sha set 0f006042/66c814b3/b11a9d1a (first line read). No migration after 340 touches the table: grep of migrations/34*.sql and 35*.sql is empty.
F8 Storage after the recompute on the test stack is 1,808.84 MiB, over the 1,650 line (MB122 PASS.txt storage_mib). It passes, reported as over the line, by RR-1327 item 3 (card note 2026-12-22).
F9 Bound fields: 173 section-field pairs and 63 distinct fields. By source: catalogue on o1 12, o2 12, o3 20, o4 21, o7 9, o9 to o13 2 each; parcels; bylaw_results; bylaw_resolution_lots; neighbourhoods; coa_neighbours; user_input. The pairs come from report-page.json sections joined to report-v2.decl.json, the same join as project.ts pageBindings (project.ts:262-275). ready = o1, o2, o3, o4, o7, o9 to o13; accepted = [] (report-page.json).

## 2. Repo side: what this card commits (records only)
Plainly: the card has no repo diff beyond records. No code, test, generator output, migration, McBylaws prereg JSON or panel record. No commit touches a layer23 path (mcbylaws/protected-paths.json layer23), so arms C and P do not apply (cite-arms.mjs:14-17; panel.mjs:4-7). If the grounder rules otherwise, G2 in NOTES applies. The queue row is the orchestrator's (Spec 137 §7.1; B3 says not the queue file). No decision file: the rulings are already dated card notes (RR-1327, RR-1340, RR-1367).
Commit order (fold habits, Fold-Grounder-K3, card note 2026-12-23):
- C0, the pre-registration, alone with the task file. It is the first lane commit, made before the rehearsal starts. Its two paths:
- docs/reports/red-evidence/MB-123/predictions.md: every expected count of sections 5 and 6, the q7 equalities, the FAIL conditions, the storage expectation, the timings, and the job folder's BLOCKS and KEYS digests.
- docs/reports/red-evidence/MB-123/data-check.sql: a byte copy of the job folder's datacheck/data-check.sql.txt, with its sha256 equal to the folder pin.
- No decision file and no other path.
- Message: docs(78_optimal_lot_configuration): MB-123 pre-registration, the predicted counts and the data-check query before any run (task-571).
- C1 (after the rehearsal PASS): rehearsal.md (the counts, the q7 results, the data check before and after, the timings, the REHEARSAL.pass digest).
- C2 (after the dev run and d1): dev-run.md (c1 to c4 values, storage, the moves) and data-check-dev.md (DATA-CHECK.txt per option, type and field; #14 table; the share-drop list; FAIL lines and the verdict).
- Lanes folder (always allowed, check-task-files.mjs:70): docs/reports/lanes/<date>/mcdata571/: NEXT.md (the checklist, E1), M2.md and compare/ (section 8), REPORT.md.
- Station after C2 and after the M2 tables (S3); then the output review; GROUNDER.md; the close (section 9).
Each red-evidence commit sends step-validate --staged down its whole-registry branch (REGISTRY_INPUT_PREFIXES, step-validate.mjs:440-456), which makes the hook slower. Precedent: 960b4380c and b398cfabd committed MB-122 red-evidence files and a .sql file through the real hooks.

## 3. The job folder ~/Buildo-scratch/dbjobs/MB123-GO (outside the repo; form of MB119-GO2, with the rehearsal driver of MB122-RECAP)
Layout: blocks/ (pinned), keys/ (pinned), datacheck/ (generated, then pinned), undo/, dry/, teststack/, dev/, RUN.md, REPORT.md, REHEARSAL.pass (written last by the driver).
Job tree: ~/Buildo-wt-dbj-mb123, detached at PIN with both node_modules linked. The orchestrator makes it (as MB119-GO2 RUN.md:5). The hooks tree ~/Buildo-wt-dbj-mb123hk is made and kept by the driver; the operator removes it in his terminal before a second rehearsal (MB119-GO2 RUN.md "Rehearsal").

### 3.1 Blocks (each by name, what it runs)
- expect.zsh: the pins (3.2), the two-target switch with no default (MB119-GO2 expect.zsh:55-60, extended), WT, the lock paths, fp(), tree_ok (plus the pushed and input guards for dev), q7_dump and psql_out (MB122 expect.zsh:182-190), and fill_check. GO_WANT="OPERATOR-GO MB123-GO", compared and never exported.
- lib/lib.zsh, lib/with-env.cjs: byte copies of MB119-GO2's (cmp in dry). CLEAN_DB is env -i with DOTENV_CONFIG_PATH=$HOME/Buildo/.env (lib.zsh:21); the test stack goes through tsenv.zsh pinned by sha (expect.zsh:57).
- pf.zsh (new, read-only, no lock): runs preflight.sql.txt as BEGIN READ ONLY ... ROLLBACK on JOB_TARGET, plus the read-only q7 dump of the start rows. Writes $NS/PREFLIGHT.out. Used before the pins exist and again by the lane before GO.
- p0.zsh (test stack only): the MB119-GO2 p0 form.
- Keeps the current rows once in teststack/pre-p0-home-table.copy (+.sha256, +.fp).
- SRC=dev: loads F7's copy in one transaction, with count and fingerprint checked in a DO block before COMMIT (MB119-GO2 p0.zsh:80-90).
- SRC=home: reloads the kept copy, checked against its own .fp, then VACUUM FULL with lock_timeout 60 s.
- Applies no migration: 339 and 340 must read 1|1, else die report.
- c1.zsh (no DB write):
- token; the rehearsal gate (dev only, rehearsal-gate.zsh); tree_ok; on dev also PUSHED and INPUTS_STILL (3.4).
- host checks: OrbStack Running, container healthy, mmap, pgtriple on dev, hp = WANT_HP, idle_or, disk 10 GiB.
- the start state (3.2 START_*).
- the read-only re-run of affected-lots.sql q2, q3, q4 (H4 note): any count above 0 refuses with one item.
- the q7 start dump, diffed against MB122 run1/q7.tsv (V1, evidence; see 5.3).
- then SUITE.lock (owner-mb123go-$JOB_TARGET) and the dblock; the whole-table copy $NS/pre-mb123-table.copy with its sha256 and line count; the row and state snapshots; the restore file (MB119 restore.sql.txt form: pipeline_runs deletes limited to id > PR0 AND pipeline = 'compute_maxbld_scenarios', MB119-GO2 REPORT.md change row restore.sql.txt:18; never MB122's unfiltered form, restore.sql.txt:2). A marker after the lock names r-release.
- c2.zsh (the only block that writes dev): the step ONCE, bare: `$CLEAN_DB $NODE -r dotenv/config scripts/<step>.js` in a HUP-ignoring subshell. It is polled every 60 s with a line every 10 min, POLL_MAX 180 (MB119-GO2 c2.zsh:25, :69, :77-78). Then the run row: one completed pipeline_runs row for the step after PR0, records_total 1921 (c2.zsh:86). rows_back 851,003. VACUUM FULL with lock_timeout 60 s (c2.zsh:91-95). No migration call at all.
- c3.zsh (no write):
- rowcheck.cjs c1-rows against c3-rows with --expect-new keys/new-keys-from-mb119.json: missing 0, added 46,104.
- keys = KEYS_END; one sha set (1|1|1, c3.zsh:44) equal to the tree's seedShas (3.2 TREE_SHAS); runs_exactly_one, run 1 = 1921|46104|804899.
- the check rows: checks_failed=0, verdict PASS, rows 8 (MB122 c3 checkrows form); the census against CENSUS_WANT; golden 25 at 150/150 (verify-g25.cjs).
- END_FP; q7 V2 and V3 (5.3).
- storage MEASURED: over 1,650 MiB is reported OVER-LINE and passes, STORAGE_OVER=report (RR-1327 item 3).
- MIGS unchanged since c1.
- c4.zsh: writes $NS/PASS.txt and C4-DONE, then releases both locks. The state is kept (MB119-GO2 c4 form).
- d1.zsh (read-only, after c4): runs datacheck/data-check.sql.txt and affected-lots.sql (a byte copy from PIN, sha pinned) into $NS/dc-after.out and $NS/m2-counts.out. Then dccmp.cjs with dc-before.out writes $NS/DATA-CHECK.txt (verdict PASS or FAIL, written once and last).
- r-restore.zsh: undo by one transaction (MB119-GO2 RUN.md blocks table). On dev it runs ONLY on a marker that names it.
- r-release.zsh: when a marker names it, before any write; proves nothing was written and releases.
- r-keep.zsh: with VERIFY_FAIL=keep only.
- start.zsh, status.zsh, rehearse.zsh (test stack only, the driver, MB122 job.zsh form). See section 5.
- No-DB node files (byte copies, each checked with cmp): keys.cjs, rowcheck.cjs, census.cjs, verify-g25.cjs, q7diff.cjs (MB122), rows.sql.txt, snap.sql.txt.
- New no-DB files:
- q7want.cjs: checks a q7diff JSON against a pinned expectation file (counts by field, type|zone, transition and columns moved) and exits 0, 1 or 2.
- bindings.cjs, dcgen.cjs, dccmp.cjs: section 7.
- undo/undo.zsh: the MB122 manual restore for a kept HOLD state on the test stack.

### 3.2 Pins (expect.zsh, each with its source line and how it is computed)
- PIN: `git rev-parse wf2/board` at the build. It must contain cbc2d4c83 (`git merge-base --is-ancestor cbc2d4c83 PIN`). BRANCH=wf2/board.
- BASE: `git rev-parse origin/wf1/mb-rulings` at the build. It is the hooks base only, for gate --ci.
- TREE_TV / LOT_EV: tree_pair at $WT (bylaw-layer2-input.json table_version|evaluator_version). Expected 6d15523b... (MB122 dry/facts.out), re-read at PIN.
- TREE_SHAS: `node -e` in $WT calling scripts/lib/compute/maxbld/catalogue.js seedShas over the seeds, giving catalogue_sha, switchboard_sha and building_types_sha (catalogue.js:145-163; twin src/lib/report-projection/seed-shas.ts). These are expected equal to the MB122 run2 stored shas (read from MB122 teststack/c3-rows.tsv); a mismatch stops the build.
- START (dev and rehearsal):
- ROWS_OLD 804,899; RPP_OLD 419; PER_TYPE_OLD = MB119 expect PER_TYPE_NEW (65/69/74/69/73/69).
- START_FP 228fcf9d2344cf838c221a348bdf4f75 (MB119-GO2 dev/c3-fp.out).
- START_SHAS = the full 64-hex catalogue|switchboard|settings|layer2 stamp from pf dev q5. Expected 0f006042...|66c814b3...|b11a9d1a...|07bc0ba7... (F7 line).
- KEYS_OLD = byte copy of MB119-GO2 keys/pin-cc64627fb.json (419), compared with pf dev's stored key list (= MB119 dev/c3-db-keys.txt, 419 lines).
- END:
- ROWS_NEW 851,003; RPP_NEW 443; PER_TYPE_NEW 70/72/79/72/78/72 (MB121 REPORT.md:130).
- KEYS_END: keys.cjs --dir $WT, which must cmp equal to MB122 keys/patched-8b7047cdd.json.
- KEYS_ADDED: byte copy of MB42-RECAP keys/new-keys-from-mb119.json (24 added, 0 removed).
- RUN1_WANT 1921|46104|804899.
- END_FP_EXPECT eafde5006bd4801151a23f5a73ffab7a (MB122 c3-fp.out). The rehearsal measures END_FP and it must equal this value. If it differs, the rehearsal FAILS and goes to the grounder.
- CENSUS_WANT: byte copy of MB122 teststack/c3-census-post.json (11526/11502/24/38/6).
- V1/V3 expectations: keys/q7-v1-want.json and keys/q7-v3-want.json, written from the REHEARSAL's c1 and c3 q7 diffs and pinned after the rehearsal. That is a re-pin: BLOCKS digest new, so the dev gate needs a pass written over the final digest. See 5.5: the rehearsal runs ONCE in "measure" mode is NOT used. Instead V1 and V3 are derived BEFORE the rehearsal from files: V3 from MB122 run1 against run2 q7 (q7-diff.json) plus the 46,104 added; V1 from MB122 run1/q7.tsv against pf dev's q7 dump. So no re-pin follows the rehearsal.
- V2_WANT: run2/q7.tsv sha256 (MB122 RUN2.sha256).
- SETTINGS_WANT: the 37 descriptor logic_variables (compute-maxbld-scenarios.descriptor.json, 37 names) read on dev by pf. They must be byte-equal to the test stack's pf read.
- INPUTS_FP: md5 over the 1,921 lots of bylaw_resolution_results, bylaw_resolution_option_results, parcel_abutments and bylaw_resolution_lot_stamps rows, the same on both targets (pf q9b). Parcels are compared per column (pf q9c), and a differing column goes to the grounder (G8).
- L2_COUNTS: the eight table counts (MB119 expect.zsh:44 form), from pf dev; they must equal the test stack.
- MIGS: 339 and 340 at 1|1 on both targets; MIGS_STATE per target recorded by c1 and asserted unchanged at c3 (MB122 c1.zsh:44, c3.zsh:68).
- OWNER_INPUTS 0: parcel_owner_inputs active rows over the 1,921 lots. This means no renovation rows (house_details_entry_enabled is 0, migration 347 header).
- DISK_NEED 10 GiB. Peak: the home copy about 1.1 GB, the c1 copy 1.0 GB, two row dumps 0.2 GB each, q7 dumps 0.15 GB each, table growth 2.3 GB before VACUUM (MB122 c2-size-before.out 2,323,709,952).
- POLL_MAX 180. L2_LINE 1650. STORAGE_OVER report. VERIFY_FAIL restore (MB119-GO2 RUN.md note 5).
- Hash files:
- keys/KEYS.sha256 over every keys/ file.
- blocks/BLOCKS.sha256 over every blocks/ and datacheck/ file, lib included. The datacheck/ files are listed under blocks/ copies, so the gate's single BLOCKS file covers them.
- undo/BLOCKS.sha256.
- REPORT.md carries the BLOCKS digest (sha256 of BLOCKS.sha256), the value REHEARSAL.pass blocks_sha256 must carry (rehearsal-gate.zsh).

### 3.3 Host guards (every block)
- JOB_TARGET dev or teststack, no default; unset refuses rc 2 (MB119 d06).
- Test stack: tsenv.zsh refuses anything but 127.0.0.1:55322 (tsenv.zsh lines on _hp); c1 and p0 check hp = 127.0.0.1:55322/postgres. Grep of the folder for the dev port: 0 block files (MB122 REPORT.md form).
- Dev: hp = 127.0.0.1:54322/postgres, DBCONT supabase_db_Buildo, LOCK ~/Buildo-scratch/dblock/HELD, pgtriple (MB119 expect.zsh:55, c1.zsh:30).
- The suite lock is held c1 to c4. The station refuses while it is held (push-station/station.sh:55, :84). That is how acceptance #6 "no station run" is enforced; "no seat save" is held by the orchestrator (G9).
- Never a secret printed: with-env.cjs prints nothing of the env (with-env.cjs:1).

### 3.4 The two dev-only tree guards (new in c1)
- PUSHED: `git -C $WT merge-base --is-ancestor $PIN origin/wf1/mb-rulings`, else REFUSED "the by-law card is not pushed". The card says "after the by-law card has folded and been pushed".
- INPUTS_STILL: `git -C $WT diff --quiet $PIN origin/wf1/mb-rulings -- scripts/seeds/ scripts/lib/ docs/reference/bylaw-layer2-input.json scripts/compute-maxbld-scen* migrations/`, else REFUSED "inputs moved after the pin: re-pin and re-rehearse". This keeps acceptance #3 ("equal to the tree's") true at GO time.
- The rehearsal gate keeps RG_BRANCH=HEAD, the job tree at PIN (MB119 expect.zsh:70).

### 3.5 Dry tests (files only; dry/run-dry.zsh, MB119 form; each proven red on a planted input and green on the real one)
- d01 keys: KEYS_END = patched-8b7047cdd.json; KEYS_END − KEYS_OLD = KEYS_ADDED. A changed key fails.
- d02 q7want: the V3 file against MB122's run1→run2 diff with the 46,104 added passes. One extra changed key fails. One transition count off fails.
- d03 dccmp: on synthetic dc files, PASS. A bound field at 0 lots is F2 FAIL; a mixed fingerprint is F1 FAIL; a 6-point drop is LISTED (not FAIL); a stale #14 row is FAIL.
- d04 bindings.cjs: 173 pairs, 63 distinct, the kind counts of F9. A planted undeclared field throws (the project.ts:270 rule).
- d05 every block refuses with JOB_TARGET unset or unknown (rc 2).
- d06 dev c1 refuses without REHEARSAL.pass, at the gate.
- d07 dev c1 refuses when PIN is not an ancestor of origin/wf1/mb-rulings (true today: F5, the red case is real).
- d08 p0 refuses dev, a wrong host and a short copy.
- d09 the restore file resolves with 0 placeholders and carries the pipeline filter.
- d10 zsh -n and node --check on every file.
- d11 BLOCKS, KEYS and undo hashes verify after the dry run; a dry teststack/job.log is moved aside (MB119 REPORT "Pinned" note).

## 4. Preflights (read-only, the lane; never a write)
- pf.zsh with JOB_TARGET=dev and then teststack. Each runs as BEGIN READ ONLY with SET default_transaction_read_only=on, ROLLBACK.
- Queries:
- q0 host, db, ro.
- q1 POP: distinct parcel_id 1921; population 1897 + golden.
- q2 rows, lots, per lot; q3 per type; q3k stored key list.
- q4 lot stamps 07bc0ba7|1c29ca3f|440093.
- q5 the sha set, one row; q5b fingerprint.
- q6 MIGS_STATE; q6b 339 and 340 at 1|1; q7m MIGS_NEEDED.
- q8 the 37 settings; q9 L2_COUNTS; q9b INPUTS_FP; q9c parcels per-column md5 over the lots.
- q10 storage MiB.
- q11 pipeline_runs: no running compute row; the last id.
- q12 parcel_owner_inputs and parcel_user_inputs over the lots.
- q13 parcel_report_records by catalogue_sha and switchboard_sha (H4 note).
- q14 non-idle sessions.
- q15 affected-lots.sql q2, q3, q4 (all 0 expected; MB122 run2/predictions.txt "q1b..q8 run 1" all 0).
- q16 the q7 dump.
- dc-before: data-check.sql on the start rows.
- Expected dev: F1 values; settings, L2_COUNTS and INPUTS_FP equal to the test stack's; owner inputs 0; q15 0|0|0; records 0 or a small count, recorded (GAP-TRACE.txt:34 had 0 on 12-22).
- On ANY mismatch: no pin is written. One item goes to the orchestrator; a grounder rules. The lane makes no reading.

## 5. The rehearsal (test stack; the orchestrator starts it, RR-1292 reading as MB122-RECAP task.json; S5)
### 5.1 Start, status, undo
- Start (one line, orchestrator, only when no lane is within two hours of its station run and SUITE.lock and dblock-teststack are free): `zsh -f ~/Buildo-scratch/dbjobs/MB123-GO/blocks/start.zsh`. It launches rehearse.zsh detached: setsid through perl, nohup, caffeinate -is, stdin /dev/null, log teststack/job.log (MB122 start.zsh:21).
- It refuses when a driver lives, PASS or HOLD exists, or the blocks do not verify (start.zsh:11-16).
- Status: `zsh -f ~/Buildo-scratch/dbjobs/MB123-GO/blocks/status.zsh` prints one line: PASS, HOLD, RUNNING <step> or NOT RUNNING (MB122 status.zsh:4-11).
- Undo of a kept HOLD: `zsh -f ~/Buildo-scratch/dbjobs/MB123-GO/undo/undo.zsh`.

### 5.2 Steps (rehearse.zsh, in order; JOB_TARGET=teststack and GO set in its own process only)
- R0: if the stack is not at START_FP (today fdf978e5, F6), c1 must refuse with nothing written: rc 2, no lock, no run/ (MB119 rehearse.zsh:40-47). That is the red direction of c1.
- p0 SRC=dev: keeps the home rows (851,003, fdf978e5) and loads F7's copy.
- pf (dc-before on the dev start).
- c1, c2, c3, c4: each by absolute path, exactly as the operator runs them, waiting while a suite runs (MB119 rehearse.zsh:29-38). c4 releases the dblock; the driver keeps SUITE.lock for the rest of the steps.
- d1.
- The job tree must be clean after the step (rehearse.zsh:51).
- Hooks in ~/Buildo-wt-dbj-mb123hk: step-validate --staged and gate.mjs --ci --base BASE (rehearse.zsh:57-61).
- r-restore from step verified: back to the dev start, byte-equal to c1 (rehearse.zsh:63-66).
- p0 SRC=home: back to fdf978e5 and 851,003 with the F6 sha set, then VACUUM FULL. The stack ends as MB122 left it.
- REHEARSAL.pass, written last, with blocks_sha256, target, hooks_rc=0, origin_tip=PIN, table_version, restore=PASS, home=PASS, datacheck=<verdict>, rehearse_sha256, timings (rehearse.zsh:70-79 plus three lines).
- On failure before c3 is verified, the driver restores by itself, then home, then writes HOLD.txt (RR-0779 item 2, MB122 job.zsh header). A c4 or home restore failure is HOLD "NOT RESTORED" naming undo.zsh.

### 5.3 The checks and expected counts (from MB-122 and F2)
- rows 804,899 → 851,003; new rows 46,104 = KEYS_ADDED exactly; missing 0.
- old rows sha moved 804,899.
- value|status moved 4,116|4,116, all on the three pitched fields. By transition, equal to MB122 run2/q7-diff.out (12 lines: 1,366 RM houseplex lots in each of the three fields; 2 RT lots in each field for each of the three types).
- Computed values moved 0. Run 1 1921|46104|804899.
- Census 11526/11502/24/38/6; check rows PASS; golden 25 150/150.
- END_FP eafde500; one sha set = TREE_SHAS.
- affected-lots after: q1b 0, q2 0, q3 0, q4 0; q8 houseplex 5, the stated plan D3 note (MB122 predictions.txt "run 2").
- Storage about 1,809 MiB, OVER-LINE, passes.
- Timing about 66 to 72 min for c2.
- How an expected move is told from a defect:
- V2: c3's q7 dump is equal key for key to MB122 run2/q7.tsv (q7diff.cjs --expect-zero). Any difference is a VERIFY failure. The end state depends only on code and inputs, and F3 plus INPUTS_FP make both equal.
- V3: c1 against c3 q7 diff = q7-v3-want.json, by field, type|zone, transition and columns. Expected: added 46,104 (24 keys a lot, value null, status not_evaluated except coa_gfa_max_m2 19 non-not_evaluated rows on 5,763: MB42 PASS not_evaluated line) and changed 4,116 (pitched only).
- V1 (evidence): pf dev's q7 against MB122 run1/q7.tsv. Expected: only removed keys (the 46,104 not yet on dev) and 0 changed on value or status.
- Any reason-only or flags-only change in V1 comes from 0397d6e7b, ae587ec1e or MB-120 text: MB42 and MB121 measured only value|status (PASS.txt lines). It is listed by field and traced to its commit before the pins are written. An untraced change goes to the grounder.
- The 30 reno_* fields stay at 0 rows (expected, by design). The 8 coa fields at "value on 0 lots" are not bound on any page section (F9 list), so they are reported only.

### 5.4 Data check in the rehearsal
d1 runs on the recomputed test stack. Its verdict is the GO precondition: c1 on dev refuses unless REHEARSAL.pass reads datacheck=PASS, or datacheck=RULED with a grounder file named in it.

### 5.5 Re-pin rule
Any block or keys edit after the rehearsal changes the BLOCKS digest. The dev gate then refuses (rehearsal-gate.zsh blocks_sha256), and the rehearsal runs again (about 90 min).

### 5.6 Timings (MB119-GO2 REHEARSAL.pass timings scaled by 851,003/804,899 rows, +5.7 %)
- R0 15 s; p0 3 to 4 min (copy out 851k rows, load 805k).
- pf and dc-before 3 min; c1 2 min (copy, q7, dumps).
- c2 66 to 72 min (3,752 s × 1.057 ≈ 3,966 s, VACUUM included).
- c3 3 min; d1 3 min; hooks 5 min; r-restore 1 min; home and VACUUM 3 to 4 min.
- Total about 90 to 100 min, plus any suite wait. The card says 80 to 100.

## 6. The GO sheet (dev; RUN.md, MB119-GO2 RUN.md form)
Preconditions (each checked by c1, or by the orchestrator where marked):
- task-570 pushed (PUSHED). The push waits on lane mcshell565's fold (card note RR-1367).
- REHEARSAL.pass current, with datacheck PASS or RULED.
- Operator item P1 settled or left at its default. A "no" changes the board, then re-pin and re-rehearse.
- No station run, no lane within its station window, no seat save (orchestrator, #6).
- He stops: the dev web server, the mobile dev client, any psql or GUI session, any step on dev (MB119 RUN.md "Before the GO"). c1 refuses while a non-idle session is active.
What he types (his own terminal, present; the GO is his, RR-1367; the words typed are the line below):
```
export JOB_TARGET=dev GO='OPERATOR-GO MB123-GO' && zsh -f ~/Buildo-scratch/dbjobs/MB123-GO/blocks/c1.zsh && zsh -f ~/Buildo-scratch/dbjobs/MB123-GO/blocks/c2.zsh && zsh -f ~/Buildo-scratch/dbjobs/MB123-GO/blocks/c3.zsh && zsh -f ~/Buildo-scratch/dbjobs/MB123-GO/blocks/c4.zsh && zsh -f ~/Buildo-scratch/dbjobs/MB123-GO/blocks/d1.zsh
```
What he sees:
- c1 "c1 PASS ... NEXT: c2" (about 2 min).
- c2 a "poll n: rows now ..." line every 10 min, then "c2 PASS ... NEXT: c3" (66 to 72 min).
- c3 "c3 PASS ..." with storage_mib=...sum about 1,809 OVER-LINE (above 1650) STORAGE_OVER=report. Dev was about 1,764 before (F1, F8).
- c4 "job MB123GO-dev closed; state kept".
- d1 "DATA CHECK PASS|FAIL → dev/DATA-CHECK.txt".
- Total about 75 to 80 min.
What stops it:
- REFUSED (rc 2, nothing written, no lock): the gate, not pushed, inputs moved, the dblock held, SUITE.lock held, a busy session, a host check, disk, START mismatch, q2/q3/q4 above 0, settings or inputs differ. He fixes the named cause and pastes the same line.
- A refusal after c1: he runs the named block alone, then the rest of the line (MB119 RUN.md note 2).
- STOP at §<step> (rc 1, lock kept): dev/STOP-NOTE.txt prints the next line by absolute path. The orchestrator reads it first.
- A closed terminal in c2: the step continues, HUP ignored. Resume line:
```
export JOB_TARGET=dev GO='OPERATOR-GO MB123-GO' && zsh -f ~/Buildo-scratch/dbjobs/MB123-GO/blocks/c2.zsh && zsh -f ~/Buildo-scratch/dbjobs/MB123-GO/blocks/c3.zsh && zsh -f ~/Buildo-scratch/dbjobs/MB123-GO/blocks/c4.zsh && zsh -f ~/Buildo-scratch/dbjobs/MB123-GO/blocks/d1.zsh
```
- A power loss: send `ls ~/Buildo-scratch/dblock/HELD` and its files; remove nothing (MB119 RUN.md note 1).
Undo on dev and its limits:
- Before C4-DONE: a c3 verification failure names r-restore (default). One transaction: the job's compute pipeline_runs rows after PR0 deleted (pipeline filter), the table deleted and the c1 copy loaded back. The fingerprint 228fcf9d, the rows and the state must equal c1. It runs on the marker only.
- After C4-DONE: only dev/run/undo.sql by hand, operator only.
- Limits:
- It restores parcel_maxbld_scenarios and the job's own pipeline_runs rows, nothing else. parcel_report_records written by first opens in the window are not touched (P4 refreshes them).
- The table is left unvacuumed after the restore; a VACUUM FULL would be needed for the 1,764 MiB figure.
- It is invalid once any later job writes the table.
- The c1 copy (about 1.0 GB) is kept until the card folds; then the operator removes it.
- A d1 FAIL does not restore: the recompute itself verified, and a restore would bring back the stale rows. It is a HOLD to the grounder and the operator (G10).
What the GO covers: 46,104 new rows; 804,899 rows rewritten, of which exactly the 4,116 move value and status; one pipeline_runs row; a VACUUM FULL. No migration and no other table. Not production.

## 7. The saved data check (#5, #14): datacheck/ in the job folder, query text pinned
Field sets, generated no-DB at PIN from the job tree:
- B (bound): bindings.cjs mirrors project.ts pageBindings (project.ts:262-275). Each report-page.json section part with a field, joined to the decl name exactly once, gives section, option, building_type (the scenario before "/"), roof, field, kind and member: 173 pairs (F9). Written to keys/bound-fields.tsv.
- H (hidden behind +N): the "fields:" column of FIELD-TABLE-v34-full.md, rows "From above / from the side" and "Max build size", for option-1..6 and r1..r6. The option→section map comes from the row titles (UNVERIFIED for r1..r6 and garden 5/6). The count is compared with field-table-v34.keys.json hidden_totals "/fields" (sum 48); a mismatch is listed. The full table is unsigned (sha 997fc225...), the signed table is cf2a3c8c (keys.json table.sha256); this is UNVERIFIED equal, G3. Written to keys/hidden-fields.tsv.
- T (table keys): field-table-v34.keys.json entries of kind field.
- D (by-design list), keys/bydesign.tsv, each line with its source:
- renovation figures made at the pick: o7, o9 to o13 catalogue reno_* (compute-maxbld-scenarios.js:195-205);
- cost priced at open: parcel_cost_menu scenario keys (RR-0934, RR-0943);
- Options 5 and 6 while hidden: not in ready (report-page.json ready; RR-1270 item 4).
- Proposed for the grounder's ruling before the pins (G1): user_input lot_area and entered_at, written only on a user entry (lot-size-entry-contract.json); coa_neighbours answer and project, derived at read time (read-stored.ts:123 NEIGHBOURS_SQL; FIELD-DB-CHECK.txt "Derived at read time").
Value rule V0: a catalogue field of decl type number "carries a value" when value IS NOT NULL. The text field permitted carries one when status is in (permitted, not_permitted) (decl type text; project.ts:380-382). For parcels, a non-null column. For bylaw_results, a non-null target value for class = the option's building type (principal; side_setback_m), and bylaw_list any non-null target of bylaw-results-contract.json. For bylaw_resolution_lots and neighbourhoods, non-null.
Query design (dcgen.cjs writes datacheck/data-check.sql.txt deterministically, then it is pinned and copied to C0). One read-only transaction: BEGIN READ ONLY; SET default_transaction_read_only = on; the host line; ROLLBACK.
- DC1 per (option, building_type, catalogue field) over B∪H: WITH pop AS (SELECT DISTINCT parcel_id FROM parcel_maxbld_scenarios), want(opt,bt,fid,kind) AS (VALUES ...). Columns: in_scope = count(pop), lots_with_row, lots_with_value (V0), and lots by status. LEFT JOIN on building_type and field_id, GROUP BY, ORDER BY.
- DC2 parcels columns over pop (raw non-null, plus the read-guard nulling of read-stored.ts:58-75 noted as a difference). DC3 bylaw_results via bylaw_resolution_results / bylaw_resolution_option_results over pop by class. DC4 bylaw_resolution_lots. DC5 neighbourhoods.
- DC6 coa_neighbours inputs present (lots with a centroid; decided coa_applications count). DC7 user inputs over pop.
- DC8 fingerprints: SELECT catalogue_sha, switchboard_sha, building_types_sha, settings_sha, count(*) GROUP BY 1..4 on parcel_maxbld_scenarios, compared with TREE_SHAS. parcel_report_records grouped the same way: the records already carrying the tree's shas are counted (H4 note).
- DC9 (#14): RM lots with a detached_houseplex height_max_m row, grouped by:
- label state: unlabelled when zoning_overlays height_overlay is not applied or has no height_max_m (the affected-lots.sql q5 predicate);
- the stored height_max_m;
- the Layer 2 height_m for class detached_houseplex.
- Classes:
  - OK: unlabelled at 12.0 (M-201, 69a:343), or labelled at the label's value.
  - STALE ROW: stored 10.0 where Layer 2 says 12.0. That is a FAIL after the recompute.
  - LAYER 2 GAP: unlabelled with Layer 2 also at 10.0. It is listed for the operator, and the lane makes no reading.
  - OTHER: listed.
- The lot ids are saved (seat-reality-check-1.md:31 asked for ids).
- dccmp.cjs reads dc-before.out and dc-after.out and writes DATA-CHECK.txt: the per-row table, the share of filled lots before and after, and the verdict.
FAIL conditions (each a line in DATA-CHECK.txt):
- F1 any parcel_maxbld_scenarios row whose catalogue_sha or switchboard_sha differs from TREE_SHAS (DC8 more than one group, or not the tree's).
- F2 a bound (B) field not on D holding a value on 0 lots for its option's building type.
- F3 a bound field not on D with no stored rows.
- F4 a DC9 STALE ROW count above 0.
LISTED and ruled (not a FAIL):
- a field whose filled share falls more than 5 points below dc-before;
- H count mismatches;
- LAYER 2 GAP lots;
- records not yet on the tree's shas.
Expected (FIELD-DB-CHECK.txt counts; F2):
- F1 0; F2 0 (no bound field is empty on every row, FIELD-DB-CHECK.txt SUMMARY); F3 0 once G1 is ruled.
- height_fit_pitched_m on houseplex rises from 332/1,921 to about 1,698 (+1,366). The 1,366 + 2 lot moves have no counterpart drop.
- No share drop: MB-122 moves only into computed (q7-diff.out transitions all "-> computed").
- DC9: the LAYER 2 GAP count is the operator's figure (UNVERIFIED today).
- Where it runs: pf (dc-before) and d1 (dc-after), on both targets.

## 8. M2, carried from task-570 (#8)
Data part on dev (d1 m2-counts.out, affected-lots.sql read-only):
- q1b 0: the peak equals the overall limit less any dropped storey.
- q3 0: the wall does not exceed the peak.
- q4 0: the peak does not exceed the limit.
- q8 houseplex 5.
- The q1 after-table equals MB122's after-table (1,366 RM + 2 RT houseplex computed in the three fields).
Compare part:
- S4: the lane links its worktree's mobile/node_modules to ~/Buildo-wt-mcadoptgen/mobile/node_modules. It is the link only, never the target (task-559 card :291).
- TMPDIR is pointed at an empty lane folder (mcchips564 M2.md: a shared Metro cache served a removed worktree's app).
- Command: `node scripts/analysis/report-compare.mjs run --mock <path> --sha <sha> --out docs/reports/lanes/<date>/mcdata571/compare --set subset --options o1,o3,o4 --card task-571`.
- The mock path and sha come from the latest mock lane report (task-559 card :79); today that is small-pages-v9/report-phone-v34.html 156fcf35... (mcchips564 M2.md:4), re-read at the run.
- Current: the table's page-table sha must equal report-page.json at the lane tip.
- Read the above_side pairs of the pitched peak and wall. Each green pair is stated. Each open pair is fixed (impossible here: no code), ruled by the grounder, or given its owner card by name.
- The tool draws fixture props pages, not dev rows (mcchips564 M2.md:14-16). M2.md says so: the 1,368 dev lots are proven by the data part, the drawing by the fixture pages task-570 regenerated (task-570 Files: src/tests/fixtures/report-page/). No green is claimed beyond the tool's own figures.
- If the tool cannot be made current, M2.md says so and names task-559's successor owner (G5).

## 9. Close
- NEXT.md checklist ticked.
- C2 and the M2 tables committed.
- S1 runs, then the station.
- Output review (single form), GROUNDER.md, TRIAGE.
- Close BUILT with acceptance lines: #1 the folder and pass; #2 the rehearsal; #3 c3 on dev; #4 the storage line; #5 and #14 DATA-CHECK; #6 GO window; #7 to #13 the M lines.
- Fold by the tool; queue row BUILT (orchestrator).
- The lane makes no push and no board write after the push line (E6).
Not built here, each with its owner:
- the step's standalone golden post re-capture (task-570 REPORT.md "Not proven here"): owner UNVERIFIED, G4;
- operator item P1: the operator; its default is built;
- the LAYER 2 GAP lots of DC9: listed for the operator, owner the McBylaws queue;
- the sixplex and semi part of task-205 stays on task-205 (card Not in scope).

## 10. Known failure points (each with where it is caught)
1. The push is late (mcshell565 holds unfolded work). The dev c1 PUSHED guard refuses; the folder and the rehearsal do not wait.
2. The board moves compute inputs after PIN. INPUTS_STILL refuses; re-pin and re-rehearse (about 90 min).
3. The test stack is not in F6 at the start: p0 keeps whatever it finds and home returns exactly that (by its .fp file, not a constant). Another job on the stack makes the dblock or suite check refuse.
4. Dev differs from the test stack in settings, L2 counts, inputs or owner inputs. pf stops before the pins; G8.
5. V1 shows a reason or flags change. It is traced to its commit before the pins; an untraced change goes to the grounder.
6. END_FP is not eafde500, or V2 fails, in the rehearsal: HOLD and restore; the grounder rules.
7. The data check FAILs in the rehearsal. Dev c1 refuses until it is ruled (5.4).
8. The c2 poll cap (3 h). The marker names c2 and the step is not stopped (MB119 c2.zsh:77).
9. Disk below 10 GiB. c1 and p0 refuse; the in-run guard is the MB119 disk check.
10. The unfiltered pipeline_runs delete of MB122's restore (restore.sql.txt:2) would remove other pipelines' dev rows. The MB119 filter is used (3.1).
11. gate --ci over unpushed board commits fails on another lane's commit. It goes to the operator for a ruling, not fixed by the lane (MB119 rehearse.zsh:67 text).
12. Metro cache and node_modules for M2 (section 8).
13. The station is refused while the rehearsal or the dev run holds SUITE.lock. The lane waits (S5).
14. A commit during the station (S3). Nothing is written in the worktree while it runs.
15. The lane guard refuses a command naming the step whole (B1). Names are split or kept in files (MB122 REPORT "Process notes").
16. A records-only lane still runs the whole-registry step-validate on red-evidence commits (section 2). This affects timing only.

## 11. Checklist A1 to F1 (mcadopt-standard.md section 4)
A1 Size: header Size line and section 2. Result: records only; expected 45,000, high 70,000, stop 80,000; under 350,000 (RR-1270 item 1).
A2 Readers first: section 15 (plan-readers run read-only). Result: 0 readers; five red-evidence code hits named not changed.
A3 Ids: MB-123. Result: claimed, ~/Buildo-scratch/ids/MB-123 holds "task: task-571"; free at 531fd1a07 (no MB-123 file or row in coa-expected, panels or the queue).
A4 Operator choices: card defaults stand (storage RR-1327 item 3; no wait for Layer 2; replaces task-205 for these lots). Result: settled; G1, G2, G3 and G8 are grounder points, not operator ones.
A5 Spec 137 §7.6 texts: header line sha a3e9643dc17f. Result: landed before this plan.
B1 Not-changed readers traced: section 15. Result: done by reading each hit.
B2 Generators: none in the repo. Result: dcgen and bindings write only into the job folder; no off-list write.
B3 Files line: CARD NOTES 1. Result: plain paths; no queue file; no system map needed (no spec path).
B4 Id row, test and red evidence in one commit: not applicable, no register row or test lands. Result: n/a; C0 is the pre-registration of predictions.
B5 Size by group: Size line. Result: one group (records); no split.
B6 Database steps: sections 5 and 6. Result: rehearsal on the test stack, then dev on the typed GO.
B7 Known traps and the failure-path block: header. Result: present in the tool's form.
B8 No queue-file or card-file cite: checked. Result: the plan cites card notes by date only.
B9 Prereg rule ids RULED: not applicable, no prereg. Result: n/a (section 2, G2).
B10 Migration brings the step report refresh: not applicable, no migration. Result: n/a.
C1 Lens prompt measured: orchestrator. Result: owed at plan-prep.
C2 plan-readers then the plan-prep dry run: plan-readers done. Result: dry run owed (orchestrator).
C3 Seats asked as section 3: section 14. Result: owed.
C4 The grounder rules every finding: owed. Result: owed.
C5 One planner fold: owed. Result: owed.
C6 A plan edit wipes the review block: noted. Result: owed.
D1 Queue row before the final re-issue: orchestrator. Result: owed.
D2 Card notes before the fold check: CARD NOTES. Result: owed.
D3 Fold check, re-issue, save, commit: orchestrator. Result: owed.
D4 Name scan of the brief: orchestrator. Result: owed.
D5 Launch dry run, launch, one Agent call: orchestrator. Result: owed.
E1 NEXT.md checklist and a wide related run at the first edit: section 2. Result: lane.
E2 Off-list path, size over stop, contradiction: the grounder rules. Result: lane.
E3 Station before the output review; reviewer file before any fix: section 9. Result: lane.
E4 Reviewer brief with the close rules: section 9. Result: lane.
E5 Close, fold, queue BUILT, station, push check: section 9. Result: lane and orchestrator.
E6 After the push line, no board write: section 9. Result: lane.
F1 Counts from the file; unverified marked: every count cites its job-folder file; UNVERIFIED marked in NOTES. Result: met at plan.

## 12. Station learnings
S1: section 9. Before the station the lane runs the whole src/tests/property/ folder and every reader of the Files paths (plan-readers: none). Result line: "S1: property folder <n> passed; readers 0".
S2: section 15. No not-changed test reads a changed file: the Files paths are new records that no test opens. The one folder line holds because the tests read no changed value. The integration seat is asked to check exactly this. Result: stated.
S3: sections 2 and 9. C2, M2.md and compare/ are committed before the station; nothing is written while it runs. Result line in REPORT.md.
S4: section 8. The mobile/node_modules link to the mcadoptgen install is made at the lane's first step (it is needed only for M2). Result: recorded in M2.md.
S5: sections 5.1 and 10. The rehearsal and the dev run each hold SUITE.lock; the lane waits and retries; the orchestrator starts the rehearsal only outside any lane's two-hour station window. Result: start time logged.
S6: section 9. A station failure: read ~/Buildo-scratch/push-station/fail/, send the cause to a grounder, make the one ruled fix, re-run the readers, run the station again; no operator. Result: logged.

## 13. M lines and acceptance map
M1: met, Known traps "15:" line and section 11.
M2: applies; ADOPT.COMPARE is folded (d27d3b365). Section 8 covers the data part green on dev and the compare tables per option with each open pair ruled or owned. If the tool is not current, the card says so and names the owner.
M3: met if report-schema.mjs --check exits 0 at the lane tip (read-only check). Strict RS-13: not applicable, the card accepts no option (accepted = []).
M4: not applicable, no report binding is added or changed.
M5: mobile/src, src/lib and src/components lines added 0 and removed 0 (git diff --stat board..tip), reported at the close; nothing deleted or reused.
M6: owed, the integration and reality-check seat answers as finding lines, ruled by the grounder (section 14).
M7: met, no mock page file, mock-only text or trial data; the compare tables hold keys and measures only (task-559 card #7).
M8: not applicable, the card has no area of the mock's behaviour: it draws nothing and rewrites stored rows only; the mock behaviours stay with the drawing cards.
Acceptance: #1 sections 3 and 5; #2 section 5.3; #3 c3 on dev plus 3.4; #4 F8, section 6; #5 and #14 section 7; #6 section 6 and 3.3; #7 to #13 M1 to M7; #8 section 8.

## 14. Seat questions (mcadopt-standard.md section 3, pasted unchanged by the orchestrator)
Integration: the instruments are the job folder, the Files line, plan-readers, and the step-validate and red-evidence gate code in section 15.
Reality check: the instruments are report-schema.mjs, the page table and decl, and the dev and test-stack stored data read-only through pf.zsh and data-check.sql. The seat answers: which bound field has no value for which option and type, and whether the values look plausible on screen (the 1,368 pitched peaks equal height_max_m less any dropped storey).

## 15. READER CHECK (node scripts/analysis/plan-readers.mjs --files "<Files line>", read-only at HEAD: 0 Files paths present, importer 0, test 0, snapshot or golden 0, count or pin 0, generated output 0)
docs/reports/red-evidence/MB-123/predictions.md: not changed, absent at HEAD; a new record file that no code, test or generator opens (plan-readers 0).
docs/reports/red-evidence/MB-123/data-check.sql: not changed, absent at HEAD; a new record file; no hook lints docs/reports SQL (precedent b398cfabd affected-lots.sql passed the real hooks).
docs/reports/red-evidence/MB-123/rehearsal.md: not changed, absent at HEAD; a new record file that no reader opens by path or glob.
docs/reports/red-evidence/MB-123/dev-run.md: not changed, absent at HEAD; a new record file that no reader opens by path or glob.
docs/reports/red-evidence/MB-123/data-check-dev.md: not changed, absent at HEAD; a new record file that no reader opens by path or glob.
docs/reports/reviews/task-571/: not changed, absent at HEAD; lane review records, always allowed (check-task-files.mjs:70), read only by the close check for this task.
scripts/analysis/step-validate.mjs: not changed, :449 lists docs/reports/red-evidence/ as a registry input prefix; staging there only selects the whole-registry run (:453-456), it reads no MB-123 value.
scripts/analysis/gates/red-evidence.mjs: not changed, it reads red-evidence files cited by a step's report text (:41-90); no step report cites MB-123.
scripts/analysis/gates/net-new.mjs: not changed, it counts docs/reports/red-evidence/<step slug>/*.json (:144); MB-123 is not a step slug and holds no json.
scripts/analysis/mcbylaws/cite-arms.mjs: not changed, RED_DIR (:112) is read only for an OWED rule cited with its lock; this card cites no rule id in a commit.
scripts/analysis/gates/variable-effect.mjs: not changed, it skips every red-evidence directory by name (:49), so new files there are never read.
src/tests/property/: not changed, the folder's tests read engine and surface modules, none opens docs/reports/red-evidence; run whole under S1.
Unexplained: 0.

## 16. Timings
- Folder build and dry tests: 1.5 to 2 h. pf on both targets: about 10 min.
- C0: 15 to 30 min, including the whole-registry hook.
- Rehearsal: 90 to 100 min, plus any suite wait.
- C1: 20 min.
- Dev GO to the d1 verdict: 75 to 80 min. The card said 65 to 75; the q7 dumps and d1 add about 5 to 8 min.
- M2: 5 to 20 min.
- C2: 20 min. Station: suite length (UNVERIFIED, about 60 to 90 min).
- Review, grounder and close: about 2 h.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-22 (orchestrator; RR-1327, operator, verbatim: "1 yes 2 yes 3 yes", item 3 asked as: for the recompute, your typed GO, and whether storage may go over the line as it did last time): the storage-line item of this card is ruled yes for this job; it is reported as over the line and passes. The dev run still starts only on the typed GO at the time.

Dated note 2026-12-23 (Choice-Grounder-R3 under RR-1292 and RR-1311, reversible; RR-1340): acceptance 8 (M2) now carries the mock comparison for the pitched peak and wall, because the drawn change lands with this recompute and not with task-570; one line added for the count of RM houseplex lots by stored height limit (M-201). Undo: restore the old line 8 and remove line 14.

Dated note 2026-12-23 (Plan-Grounder-H4, from task-570's plan): task-570 re-binds table_version and catalogue_sha. A lot opened before task-571 runs therefore stores the new pitched peak and wall through the first-open policy (report-record.ts P4). task-571's data check counts the records already carrying them.

Dated note 2026-12-23 (Plan-Grounder-H4, from task-570's plan): before its dev write, the job re-runs q2, q3 and q4 of docs/reports/red-evidence/MB-122/affected-lots.sql on dev, read-only. On any count above 0 it stops with one item to the operator.

Dated note 2026-12-23 (orchestrator; station learnings of task-570 and task-574, to be met in this card's plan and by its lane, each with a result line): (S1) before the station, the lane runs the WHOLE property-test folder and every test file that reads a file on the Files line (the plan-readers list), not only the related run of the commit hook: both station failures of task-574 and the one of task-570 were tests ruled not changed at plan time that read a changed list or engine value; (S2) the plan's reader section opens each not-changed test that reads a changed file and names the value it reads; a folder-level reason is accepted only for tests that read no changed value; the integration seat is asked to check exactly this (RR-0570); (S3) nothing is committed or written in the lane worktree while its station run is live (task-574 lost a full passing run to a commit made during it: the station answers that the worktree changed during the run); the comparison and evidence commits come before the station starts; (S4) the lane links mobile/node_modules to the full phone install (~/Buildo-wt-mcadoptgen/mobile/node_modules, which holds the web package the comparison needs) at its first step; (S5) one suite at a time: a lane that finds the suite lock held waits and retries, and the orchestrator starts no long test-stack job while a lane is within two hours of its station run; (S6) a station failure is handled by the lane without the operator: read the fail file under ~/Buildo-scratch/push-station/fail/, send the cause to a grounder, make the one fix the grounder rules (test-only where the code is right), re-run the listed readers, then the station again.

Dated note 2026-12-23 (orchestrator; RR-1367, operator, verbatim, the part on this card: "Side lane TASK 571 has my GO"): the operator's typed GO for this card's dev run is on record; the run still waits for the card's own conditions (the by-law card folded, done at cbc2d4c83, and pushed; the rehearsal passed on the test stack) and acceptance #6. Two lane habits from the task-570 fold (Fold-Grounder-K3): no decision file in the first pre-registration commit, and no pre-registration committed after other work, else the fold tool cannot fold the lane in steps. Test-stack facts from job MB122-RECAP (PASS 2026-12-23 15:00, start state restored): 4,116 rows changed = 1,372 lots by three pitched fields; other values moved 0; a rerun wrote zero; the run took 2 h 20 min and held the station lock throughout, so the rehearsal starts only while no lane is within two hours of its station run (S5).

Dated note 2026-12-23 (planner, PLAN-571-v1): the repo diff is records only. Commit 0 (first, alone with the task file, no decision file) is predictions.md and data-check.sql, the pre-registered counts and query text. No McBylaws prereg JSON or panel record, because no commit touches a layer23 path (cite-arms.mjs:14-17, panel.mjs:4-7).

Dated note 2026-12-23 (planner, PLAN-571-v1): end state predicted equal to MB122-RECAP run 2 (q7 rows run2/q7.tsv; fingerprint eafde5006bd4; 851,003 rows, 443 a lot). Value and status move on exactly the 4,116 pitched rows. Added 46,104 rows (24 coa keys a lot, no value). The 30 reno_* keep 0 rows by design.

Dated note 2026-12-23 (planner, PLAN-571-v1): dev c1 also refuses unless the pin is an ancestor of origin/wf1/mb-rulings (task-570 pushed) and the compute inputs did not move between the pin and that tip. A move means re-pin and re-rehearse.

Dated note 2026-12-23 (planner, PLAN-571-v1): the data check counts the status-only field permitted by status (project.ts:380-382). user_input (lot_area, entered_at) and coa_neighbours (read at open) are proposed for the by-design list. The grounder rules this before the job folder is pinned.

Dated note 2026-12-23 (planner, PLAN-571-v1): M2's compare tool draws the fixture props pages, not dev rows (mcchips564 M2.md:14-16). The 1,368 lots are proven on dev by affected-lots.sql q1b, q3 and q4 at 0, and the drawing by the compare tables of o1, o3 and o4.

Dated note 2026-12-23 (planner, PLAN-571-v1): timing re-estimated: rehearsal 90 to 100 min; dev GO to the data-check verdict 75 to 80 min (the q7 dumps and the data check add 5 to 8 min to the card's 65 to 75).

Dated note 2026-12-23 (planner, PLAN-571-v1): size (RR-1238): records only, expected about 45,000, high about 70,000, stop 80,000 bytes of review diff.
<!-- SECTION:NOTES:END -->
