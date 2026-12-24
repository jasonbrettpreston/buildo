# Review context for task-571 (no plan id) written 2026-12-24 by backlog-brief.mjs (round 2)

## Task
task-571 McAdopt data card: the one recompute of the 1,921 stored lots at the board head, rehearsed on the test stack then run on dev on the operator's typed GO, with a saved data check of every report field (MB-123; RR-1324, RR-1325)
status: RUNNING · milestone: m-3 · assignee: @lane-mcdata571 · labels: LANE-RECORDS, McBylaws, McAdopt

## Description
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

## Acceptance criteria
- #1 The job folder is built in the form of MB119-GO2, hash-pinned, with new pins and a rehearsal pass record.
- #2 The rehearsal on the test stack passes with the real hooks; no stored value moves except the moves the by-law card names.
- #3 On dev, the checks show one run of 1,921 lots, one catalogue fingerprint and one switchboard fingerprint equal to the tree's, and the by-law card's lots changed as predicted.
- #4 Storage is reported against the 1,650 MiB line and passes only under the operator's ruling for this job.
- #5 A saved data check (in the job folder, with its query text) is run read-only on dev after the checks: for every field the report page binds, per option and building type, the count of lots carrying a value out of the lots in scope; the stored catalogue and switchboard fingerprints against the tree's; and the fields the signed field table hides behind its plus-N counts. The job FAILS if any stored row's fingerprint differs from the tree's, if any bound field holds a value on 0 lots, or if any bound field not on the by-design list (renovation figures made at the pick, cost priced at open, Options 5 and 6 while hidden) has no stored rows; a field whose share of filled lots falls more than 5 points below the previous pass is listed and ruled.
- #6 The GO is typed by the operator while present; no station run and no seat save in that window.
- #7 M1: this card's plan carries a 15: line in its Known traps block and every checklist item A1 to F1 with the section that meets it and its result line.
- #8 M2: met, carried from task-570 (MB-122): the drawn change lands here. After the dev recompute, the switch subset's evidence of ADOPT.COMPARE is generated, current to the page-table sha and green for the pitched peak and wall on the 1,368 lots (peak is the by-law overall height limit less any dropped storey; wall is the built storeys stacked); each failed pair is fixed or ruled; if ADOPT.COMPARE is not current, the card says so and names the card that owns it.
- #9 M3: report-schema.mjs --check stays green; strict (RS-13) not applicable, the card accepts no option.
- #10 M4: not applicable, no report binding is added or changed by this card.
- #11 M5: the card reports lines added and removed in mobile/src, src/lib and src/components (none expected).
- #12 M6: the integration seat and the reality-check seat answers for this card are on record as finding lines, each ruled by the grounder.
- #13 M7: no mock page file, mock-only text or trial data is in the diff.
- #14 The saved data check also reports, read-only, the count of RM houseplex lots by stored height_m and by label (12.0 m on an unlabelled lot by M-201, 10.0 m or the mapped value otherwise), so a lot that still stores 10 m is shown as a stale row or a Layer 2 gap.

## Implementation Plan
PLAN-571-v2. task-571, MB-123, lane mcdata571 (planned). Planner read-only at wf2/board 64f438ff1, 2026-12-23. This is plan v1 with every confirmed finding of plan review round 1 folded in (docs/reports/reviews/task-571/GROUNDER-PLAN.md: 58 confirmed, 1 rejected; rulings G1 to G10 and D1 to D7) and with the orchestrator decisions RR-1368. The card is one recompute of the 1,921 stored lots: rehearsed on the test stack, then run on dev on the operator's typed GO.
Ticket: MB-123 · McBylaws queue (the orchestrator writes the row at launch) · lane mcdata571 · stage plan
Rule: RR-1325 (below), RR-1324, RR-1327 item 3 (storage), RR-1367 (GO on record). RR-1368 is the orchestrator's decision record on the grounder's file (the pre-GO dev read, the order, HOLD on a dev data-check FAIL, the by-design list, the timings); it is cited by number and is not a ruling. The card is the missing-owner card for the next recompute (GAP-TRACE.txt:7, :79, :103).
Ruling: RR-1325 "2. Recompute card, new: one rehearsed recompute of the 1,921 lots on dev, after card 1. About 65 to 75 minutes, on your typed GO."
Ruling: RR-1324 "These have to be fixed - how- when etc."
Ruling: RR-1327 "1 yes 2 yes 3 yes"
Ruling: RR-1367 "Side lane TASK 571 has my GO"
Ruling: RR-1340 "2. definitely b"
Ruling: RR-0861 "1 yes 2 yes 3 explain"

Known traps: Spec 137 §7.6 sha256:a3e9643dc17f
1: not applicable, the card changes no test and no count or list pin; its repo diff is records under docs/reports only.
2: not applicable, no generator writes into the repo: the job folder generates its own files outside the repo, and the full id lists and compare tables go to the exempt lanes folder.
3: applies, section 2 (commit messages): register rows and rule ids are named in words; the only trailers are Task and McBylaws-Task, and no M-n token appears in the subject or body.
4: applies, every cite in this plan was re-read at 64f438ff1. Section 2 re-reads the head before the first commit. No cited file is being changed by a running lane: report-page.json and the decl are read-only inputs, pinned by sha when the job folder is built.
5: not applicable, no page-table key is added or removed; report-page.json is only read, to list the bound fields.
6: not applicable, no file is added under a chk3 component glob; the repo diff is docs/reports records only.
7: applies, section 15 READER CHECK: plan-readers found 0 readers of the Files paths. The five grep hits on docs/reports/red-evidence/ and the cost step are named as not changed, each with its reason.
8: applies, section 7: each data-check count names its source table and when that table holds a value (catalogue rows written by the batch; parcels columns always; user_input only after a user entry; coa_neighbours at read time, class R; records on first open).
9: not applicable, no golden capture is made; the bare step runs as job MB119-GO2 ran it on dev, and no golden member is carried.
10: applies, the Files line is written once, in the Description (CARD NOTES 1); this plan only refers to it.
11: applies, section 3: REHEARSAL.pass, PASS.txt and DATA-CHECK.txt are each written once and last by their block. A second rehearsal removes the old pass first (MB119-GO2 rehearse.zsh:27).
12: not applicable, the card has no UI change; no layout at 375px or tablet is touched.
13: applies, section 7: the data check reports Not yet evaluated rows (value null) as no value, never as 0. The rule is cited from mcadopt-standard.md section 2 rule 6, with no copy change.
14: applies, section 9 not-built list: every item task-570 carried is placed with an owner: operator item P1; the H4 notes (q2 to q4 and the records count); the M2 carry; and the standalone golden, now owned by task-205's recapture.
15: applies, sections 11, 13 and 14: docs/specs/02-web-admin/mcadopt-standard.md is applied whole. The mock stays the standard for M2, both seat questions are asked with their instruments, checklist A1 to F1 carries result lines, and M1 to M8 are answered.

null: applies, section 7 rule V0: a stored row whose value is null (not_evaluated, not_buildable or status-only) counts as no value and never as 0. The status-only field permitted is counted by its status (project.ts:380-382).
link expired: not applicable, the job and the data check use no link, token or signed address, cached or live; they use only local database sessions.
request fails: applies, sections 3 and 6: a failed psql or node call in a block is REFUSED (rc 2) before the lock and STOP (rc 1, the marker names the next file) after it. The c2 poll treats a failed count read as operational (MB119-GO2 c2.zsh:77-87).
row absent: applies, sections 5 and 7: a missing key is a rowcheck failure (rowcheck.cjs requires missing 0). A bound field with no stored rows is FAIL F3 unless it is on the by-design list D; a class R field is reported per field and is not F3 (PENDING the operator).
user not entitled: not applicable, the job runs as the database owner through the job env runner; no user, role or entitlement path is read or changed.
Reduce Motion: not applicable, the card draws nothing and changes no motion code; the compare tool's rm state is only measured.
read error: applies, sections 3 to 7: an unreadable copy, a sha mismatch, an unparsable q7 or data-check file (q7diff.cjs rc 2, dccmp.cjs rc 2) or a failed SELECT refuses, or STOPs with the next file named; it never passes.

Database: adds no table. The job rewrites rows of the existing parcel_maxbld_scenarios table on dev by the step's own upsert and adds no table, column, index or migration.
Ids claimed: MB-123
Size: records only. Expected about 45,000 to 50,000 bytes of review diff, high about 70,000, stop 80,000. Parts: predictions.md about 8,000; data-check.sql about 20,000 to 30,000 (generated); rehearsal.md about 6,000; dev-run.md about 6,000; data-check-dev.md about 8,000 to 12,000 (counts and the first 20 ids per class). C1 restates this line from the first dc-before, which is the rehearsal's. No code and no tests. The reviews and lanes folders are exempt (rule-lists.json:264). The card's registration size (RR-1238) is unchanged.

#### 1. Facts the plan rests on (each cited)
F1 Dev at 12-07: 804,899 rows, 1,921 lots, 419 keys a lot, fingerprint 228fcf9d. It has one sha set: catalogue 0f006042313a, switchboard 66c814b3ad06 (MB119-GO2 dev/PASS.txt; GAP-TRACE.txt:6-7, :79). Migrations 339 and 340 are present. Storage was 1,763.81 MiB. Today's dev values are read only by the orchestrator's pf (section 4).
F2 What the tree adds since 12-07:
- task-188 (MB-120): 24 keys a lot, 46,104 rows: 5 coa_* keys on each of the 3 house types and 3 suite_coa_* keys on each of the 3 garden types. Every coa row is not evaluated except coa_gfa_max_m2 and coa_increment_sqm, 19 type-lot rows each (5,744 of 5,763 not evaluated, MB42-RECAP teststack/PASS.txt); q7-v3-want.json pins those 38 rows from MB42-RECAP and predictions.md states which hold a value.
- 0397d6e7b (MB-42) and ae587ec1e (MB-121): no value or status moves on the six stored types, measured 0|0 on the test stack (MB42-RECAP PASS.txt; MB121-RECAP run3 PASS.txt). Renovation rows need an owner entry and are never batch rows (the step lib, scripts/lib/compute/compute-maxbld-scen*.js:195-205).
- task-570 (MB-122): exactly 4,116 rows on 1,372 lot-type pairs move, in the three pitched fields only: 1,366 RM and 2 RT houseplex lots, plus 2 RT lots each for the detached house and the house with a suite. Other values move 0 (MB122-RECAP teststack/PASS.txt; run2/q7-diff.out; run2/predictions.txt).
F3 The compute inputs have not moved since the MB-122 build tree. git diff --stat from 0fe0227f4 to 64f438ff1 over scripts/seeds/, scripts/lib/, scripts/analysis/bylaw/, docs/reference/bylaw-layer2-input.json and the step glob is empty (re-read for this fold). So the end state is predicted equal to MB122 run 2: the q7 rows of run2/q7.tsv and fingerprint eafde5006bd4801151a23f5a73ffab7a (MB122 teststack/c3-fp.out).
F4 The 38 empty catalogue fields (GAP-TRACE.txt:77): the 8 coa fields gain rows (F2). The 30 reno_* fields keep 0 rows by design (GAP-GROUNDER-RULING.txt:170, :212).
F5 task-570 is folded at cbc2d4c83 and NOT pushed: cbc2d4c83 is not an ancestor of the local origin/wf1/mb-rulings (f4e289c13), which is the push target. pf reads the remote tip with ls-remote and records it.
F6 Test stack today, as MB122 restored it at 15:00:09: 851,003 rows, fingerprint fdf978e5, shas b55f3424/7dbf298d/b11a9d1a, MIGS_STATE 326|347 (MB122-RECAP PREFLIGHT.out q5, q5b, q6).
F7 A dev-start copy exists: MB119-GO2/teststack/pre-p0-post-table.copy. It has 804,899 lines, 17 columns, sha256 56274725f26e..., fingerprint 228fcf9d (its .sha256 and .fp files), and dev's sha set. No migration after 340 touches the table.
F8 Storage after the recompute: about 1,813 MiB on dev (1,809 on the test stack), OVER-LINE, passes (RR-1327 item 3; MB122 PASS.txt storage_mib 1,808.84). A refused VACUUM FULL leaves about 2,200 to 2,400 MiB and is a STOP.
F9 Bound fields: 173 section-field pairs, 63 distinct fields. Catalogue fields per option: o1 12, o2 12, o3 20, o4 21, o7 9, o9 to o13 2 each. The other sources are parcels, bylaw_results, bylaw_resolution_lots, neighbourhoods, coa_neighbours and user_input. The pairs come from the project.ts pageBindings join (:262-275). ready = o1 to o4, o7, o9 to o13; accepted = [].
F10 The measured step time is 4,106.9 s (MB122-RECAP teststack/cap.out:13).

#### 2. Repo side: what this card commits (records only)
The card has no repo diff beyond records: no code, test, generator output, migration, McBylaws prereg JSON or panel record. No commit touches a layer23 path (mcbylaws/protected-paths.json), so arms C and P do not apply (cite-arms.mjs:14-17, :183; panel.mjs:4-7). The queue row is the orchestrator's (Spec 137 §7.1). There is no decision file: the rulings are already dated card notes. The Files line is read by the launch gate only; the check returns 0 for records-only commits.
Commit order:
- C0, the pre-registration, alone with the task file. It is the first lane commit, made before the rehearsal. It has two paths:
- docs/reports/red-evidence/MB-123/predictions.md: every expected count of sections 5 to 7, the q7 equalities, the FAIL conditions, the storage line, the timings, the operator lots, and the BLOCKS and KEYS digests;
- docs/reports/red-evidence/MB-123/data-check.sql: a byte copy of datacheck/data-check.sql.txt, whose sha256 equals the folder pin.
No decision file and no other path.
- C0b: a change to predictions or the query after C0 and before the rehearsal is a new commit C0b naming the superseded digests (the MB-122 prereg 2 form). After the rehearsal, such a change is a re-pin and re-rehearse instead. rehearse.zsh refuses unless the committed data-check.sql sha equals the folder's.
- C1 (after the rehearsal PASS): rehearsal.md (counts, q7 results, data check before and after, timings, the REHEARSAL.pass digest, the restated Size line).
- C2 (after the dev run and d1): dev-run.md (c1 to c4 values, storage, the moves, and the record that no lane read dev) and data-check-dev.md (DATA-CHECK.txt counts and the first 20 ids per class; the #14 table; the unstored-options table; the share-drop list; FAIL lines; the verdict).
- Lanes folder (always allowed, scripts/hooks/check-task-files.mjs:82): docs/reports/lanes/<date>/mcdata571/ holds NEXT.md, M2.md, compare/, REPORT.md, and the full id lists per class with their sha256.
- Then the station after C2 and the M2 tables (S3), the output review, GROUNDER.md and the close (section 9).
Messages are of the form docs(78_optimal_lot_configuration): MB-123 <what> (task-571). Each red-evidence commit sends step-validate --staged down its whole-registry branch (step-validate.mjs:440-456), which only makes the hook slower. Precedent: 960b4380c and b398cfabd.

#### 3. The job folder ~/Buildo-scratch/dbjobs/MB123-GO (outside the repo; MB119-GO2 form, with the MB122-RECAP rehearsal driver)
Layout: blocks/, keys/, datacheck/ (the data check's home), undo/, dry/, teststack/, dev/, RUN.md, REPORT.md, and REHEARSAL.pass (written last by the driver).
Job tree: ~/Buildo-wt-dbj-mb123, detached at PIN with both node_modules linked; the orchestrator makes it (MB119-GO2 RUN.md:5). Hooks tree ~/Buildo-wt-dbj-mb123hk: the driver, at its start, refuses (rc 2, nothing written) unless the hooks tree is absent or is clean and at PIN, and records its HEAD in REHEARSAL.pass.

#### 3.1 Blocks
Header rule: every block verifies blocks/BLOCKS.sha256 and keys_ok at its head (rc 2, nothing written), and does cd $WT before its first dotenv read.
- expect.zsh: the pins (3.2); the two-target switch with no default (MB119-GO2 expect.zsh:55-60); WT; the lock paths; fp(); tree_ok; q7_dump; psql_out (MB122-RECAP expect.zsh:182-190); GO_WANT, compared and never exported. Port 54322 appears only in expect.zsh's dev arm; start, status, rehearse, p0 and undo hold no dev port.
- lib/lib.zsh and lib/with-env.cjs: byte copies of MB119-GO2's (cmp in dry). CLEAN_DB is the MB119-GO2 lib.zsh:21 env runner. The test stack goes through tsenv.zsh, pinned by sha.
- pf.zsh (read-only, no lock): preflight.sql.txt as BEGIN READ ONLY ... ROLLBACK, plus the q7 dump. Writes $NS/PREFLIGHT.out and $NS/pf-q7.tsv with a sha256 file. pf on dev is run by the orchestrator only, SELECT-only in a BEGIN READ ONLY session, with the dblock empty and no non-idle session (pf refuses otherwise); it hands PREFLIGHT.out to the lane, and the lane never reads dev.
- p0.zsh (test stack only; MB119-GO2 p0 form). rehearse and p0 assert JOB_TARGET=teststack and hp 127.0.0.1:55322/postgres before any write.
- It keeps the current rows once, in teststack/pre-p0-home-table.copy with .sha256 and .fp.
- p0 SRC=dev reads keys/dev-start.copy, a copy of F7 made into keys/ with its sha256 and fp files, never the MB119-GO2 path. It loads in one transaction, with count and fingerprint checked in a DO block before COMMIT (MB119-GO2 p0.zsh:80-90).
- SRC=home reloads the kept copy, checks it against its own .fp, then runs VACUUM FULL with lock_timeout 60 s.
- It applies no migration: 339 and 340 must read 1|1.
- c1.zsh (no DB write). In order:
- the token; the rehearsal gate (dev only); tree_ok; on dev, PUSHED and INPUTS (3.4).
- No seat save: c1 refuses rc 2, before any lock, while a save-report process, a lane close or a station run is live (pgrep).
- Host checks: OrbStack Running; container healthy; mmap; pgtriple on dev; hp = WANT_HP; idle_or; disk DISK_NEED; mem (the 25 percent memory floor, memory_pressure free).
- MIGS: c1 refuses unless 339 and 340 are at 1|1 and settings parity with SETTINGS_WANT holds. It records MIGS_STATE.
- The start state (START_*); START_SHAS checked with the same rule as V1.
- The upstream gate: q17, the source-version.js:406-419 query read-only. If the step would skip, c1 REFUSES before the lock: the step would skip (gate); a bypass is a grounder ruling, not the job's.
- affected-lots.sql q2, q3, q4 read-only (H4 note): any count above 0 refuses with one item.
- V1: c1 runs q7want.cjs on its start q7 diff against keys/q7-v1-want.json; any mismatch REFUSES rc 2 before the lock.
- Only then: SUITE.lock (owner owner-mb123go-$JOB_TARGET), the dblock, the copy $NS/pre-mb123-table.copy with its sha256 and line count, the row and state snapshots, dc-before (on dev this runs inside c1 under the GO), and the resolved restore file. c1 checks the resolved restore file's copy line, pipeline filter and sha. A marker after the lock names r-release.
- c2.zsh (the only block that writes dev): the step ONCE, bare, $CLEAN_DB $NODE -r dotenv/config scripts/<step>.js, in a HUP-ignoring subshell, polled every 60 s with a line every 10 min, POLL_MAX 180 (MB119-GO2 c2.zsh:25, :69, :77-78).
- Pre-start list (MB119-GO2 c2.zsh:58-62, nothing written): BLOCKS and keys re-verify; suite-process refusal; capture_running and idle_or before the step; table_untouched (ROWS_OLD and START_FP) and the lot-stamp check; tree_ok immediately before the step; mem; cap.out and cap.pid moved aside.
- It dies to r-restore if the step does not start in 20 s, and dies to r-restore on advisory_lock_held_elsewhere (c2.zsh:85).
- Step markers c1-done, run and capture, with cap_alive, cap_done and the orphan rule (c2.zsh:80). A c2 that finds the step already run and recorded stops with the report marker.
- The poll prints elapsed time against the 90-minute step_timeout. c2's poll stops the step cleanly (cap_stop) and STOPs naming r-restore when free disk falls under DISK_STOP, and VACUUM FULL waits on DISK_VAC.
- Then the run row: one completed pipeline_runs row after PR0, records_total 1921 (c2.zsh:86); rows_back 851,003.
- Then VACUUM FULL with lock_timeout 60 s (c2.zsh:91-95). A failed or timed-out VACUUM FULL is a STOP at c2 (operational, the rows are unchanged, c2 re-runs from step capture); it never passes with the table at about 2.2 GiB.
- No migration call.
- c3.zsh (no write). A verification failure goes to r-restore; a failed read goes to c3.
- rowcheck.cjs, c1-rows against c3-rows, with --expect-new keys/new-keys-from-mb119.json: missing 0, added 46,104.
- Stored key list = KEYS_END. One sha set (c3.zsh:44) equal to TREE_SHAS in all four columns (catalogue, switchboard, building_types, settings). runs_exactly_one; run 1 = 1921|46104|804899; run_failed 0; the status mix.
- c3 also checks rows_per_lot, per_type, layer2_version_is_lotpair, lots_keep_pair, no_null_shas, every_pop_lot_loaded and the lot 173273 check.
- audit-count.sql.txt (byte copy, sha pinned) is checked against keys/audit-want.txt, which is re-pinned from the rehearsal's own c3 audit (asserted lines 0, warn lines recorded).
- The check rows (checks_failed 0, verdict PASS, rows 8); CENSUS_WANT; golden 25 at 150/150 (verify-g25.cjs).
- END_FP and q7 V2 and V3 (5.3). On dev, END_FP or V2 not equal is a c3 FAIL that goes to r-restore.
- Storage measured, STORAGE_OVER=report. MIGS unchanged since c1.
- c4.zsh: writes PASS.txt (recompute verified; DATA CHECK PENDING) and C4-DONE, releases the dblock, and keeps SUITE.lock. d1 releases SUITE.lock last, after DATA-CHECK.txt is written once, on PASS and on FAIL; on FAIL it also writes HOLD.txt and keeps the state (G10). The same order holds in the rehearsal.
- d1.zsh (read-only, after c4): runs data-check.sql.txt and affected-lots.sql (a byte copy from PIN, sha pinned) into dc-after.out and m2-counts.out. It counts the parcel_cost_menu scenario keys and checks there is no running cost row (4, q18). It prints the expected freshnessOf verdict per lot class (current, or out_of_date with the moved parts). dccmp.cjs then writes DATA-CHECK.txt, which is the last file written.
- r-restore.zsh: undo by one transaction (MB119-GO2 RUN.md blocks table), on dev only on a marker that names it. r-restore and the c1 and c3 MIGS checks assert 339 and 340 at 1|1 before and after.
- r-release.zsh (before any write, on a marker) and r-keep.zsh (VERIFY_FAIL=keep only), as in MB119-GO2.
- start.zsh, status.zsh, rehearse.zsh (test stack only; MB122-RECAP job.zsh form; section 5).
- No-DB node files, byte copies checked with cmp: keys.cjs, rowcheck.cjs, census.cjs, verify-g25.cjs, q7diff.cjs, rows.sql.txt, snap.sql.txt.
- New no-DB files: q7want.cjs (checks a q7diff JSON against a pinned want file, exits 0, 1 or 2); bindings.cjs, dcgen.cjs and dccmp.cjs (section 7). dcgen.cjs takes the page-table path and head as parameters.
- restore.sql.txt is MB122-RECAP's migration-free file plus the filter pipeline = 'compute_maxbld_scenarios' on the pipeline_runs delete (never its unfiltered restore.sql.txt:2).
- undo/undo.zsh: the MB122-RECAP manual restore for a kept HOLD on the test stack.

#### 3.2 Pins (expect.zsh; each with its source)
- PIN = git rev-parse wf2/board at the build; it must contain cbc2d4c83. BASE = origin/wf1/mb-rulings at the build (the hooks base only).
- TREE_TV / LOT_EV: tree_pair at $WT (expected 6d15523b..., MB122-RECAP dry/facts.out).
- TREE_SHAS: seedShas (catalogue.js:145-163) in $WT, giving catalogue, switchboard and building_types shas. They are expected equal to MB122 run2's stored shas; a mismatch stops the build.
- SETTINGS: the settings_sha stamp read by pf on dev. SETTINGS_WANT covers the 37 descriptor names only (scripts/compute-maxbld-scen*.descriptor.json).
- START: ROWS_OLD 804,899; RPP_OLD 419; PER_TYPE_OLD 65/69/74/69/73/69; START_FP 228fcf9d2344cf838c221a348bdf4f75; START_SHAS from pf dev q5; KEYS_OLD = MB119-GO2 keys/pin-cc64627fb.json (419).
- END: ROWS_NEW 851,003; RPP_NEW 443; PER_TYPE_NEW 70/72/79/72/78/72; KEYS_END = keys.cjs --dir $WT, cmp equal to MB122-RECAP keys/patched-8b7047cdd.json; KEYS_ADDED = MB42-RECAP keys/new-keys-from-mb119.json (24); RUN1_WANT 1921|46104|804899; END_FP_EXPECT eafde5006bd4801151a23f5a73ffab7a; CENSUS_WANT = MB122 c3-census-post.json.
- V1 and V3 are derived from files before the rehearsal, so no re-pin follows it:
- V3 from MB122 run1 to run2 (q7-diff.json) plus the 46,104 added rows;
- V1 from MB122 run1/q7.tsv against the orchestrator's pf dev q7 dump. V1 also compares dev's q7 against F7's.
- V2_WANT = the run2/q7.tsv sha256.
- INPUTS_FP: md5 over the 1,921 lots of bylaw_resolution_results, bylaw_resolution_option_results, parcel_abutments, bylaw_resolution_lot_stamps, bylaw_resolution_units and bylaw_resolution_texts. It must be the same on both targets. Parcels are compared per column (q9c).
- L2_COUNTS (MB119-GO2 expect.zsh:44 form): equal on both targets. OWNER_INPUTS 0.
- MIGS: dev's and the test stack's MIGS_STATE are both recorded in REHEARSAL.pass. Their difference is accepted, because the step reads neither table set beyond 339 and 340.
- DISK_NEED 18 GiB, DISK_STOP 6 GiB and DISK_VAC 6 GiB (MB122-RECAP expect.zsh:80-82). Peak use: the home copy 1.1 GB; the c1 copy 1.0 GB; dumps about 0.7 GB; table growth 2.3 GB before VACUUM; plus WAL and container-volume growth during the rewrite.
- POLL_MAX 180; L2_LINE 1650; STORAGE_OVER report; VERIFY_FAIL restore.
- Hash files: keys/KEYS.sha256; blocks/BLOCKS.sha256 (over blocks/, lib and datacheck/); undo/BLOCKS.sha256. REPORT.md carries the BLOCKS digest that REHEARSAL.pass blocks_sha256 must carry.

#### 3.3 Host guards
- JOB_TARGET is dev or teststack with no default; unset refuses rc 2. tsenv.zsh refuses anything but 127.0.0.1:55322.
- Dev: hp 127.0.0.1:54322/postgres, the dblock ~/Buildo-scratch/dblock/HELD, pgtriple.
- SUITE.lock is held from c1 through d1, and the station refuses while it is held (push-station/station.sh:55, :84); that enforces no station run.
- The no-seat-save rule is c1's pgrep guard plus the orchestrator's line in RUN.md Before the GO: no seat or grounder save from the GO until d1 ends. The orchestrator repeats it in the GO message.
- No secret is printed (with-env.cjs:1).

#### 3.4 Dev-only tree guards in c1
- PUSHED: c1 runs git ls-remote origin refs/heads/wf1/mb-rulings and requires it to equal the local ref (else REFUSED; the orchestrator fetches first), and requires PIN to be an ancestor of that tip.
- INPUTS: derived values at the origin tip, read with git show and no checkout:
- TREE_SHAS, KEYS_END, TREE_TV and LOT_EV recomputed and equal;
- blob equality, PIN against the tip, for keys/load-set.txt. That file is the step's transitive load set, walked once at build: the three seeds, bylaw-layer2-input.json, the step files, scripts/lib/compute/maxbld/*, and scripts/analysis/bylaw/dsl.mjs, evaluate.mjs and evaluate-l3.mjs.
- New migrations are listed in the message and refuse only if one names parcel_maxbld_scenarios or one of the 37 settings.
Any other refusal reads: inputs moved after the pin, re-pin and re-rehearse.
- The rehearsal gate keeps RG_BRANCH=HEAD with the job tree at PIN.

#### 3.5 Dry tests (dry/run-dry.zsh; each proven red on a planted input and green on the real one)
- d01 keys: KEYS_END minus KEYS_OLD = KEYS_ADDED.
- d02 q7want: V3 passes; one extra changed key fails; one transition off fails.
- d03 dccmp:
- a planted D field with rows and all values null gives F2 FAIL;
- permitted planted on o9 gives PASS;
- a mixed fingerprint gives F1 FAIL;
- a 6-point drop is LISTED;
- an unpredicted lots-with-value change gives F5 FAIL;
- a stale #14 row gives F4 FAIL;
- a class R field at 0 is reported, not failed.
- d04 bindings: 173 pairs, 63 distinct; an undeclared field throws. d04b: a planted dropped name gives a count mismatch and no pins.
- d05 every block refuses with JOB_TARGET unset or unknown. d06 dev c1 refuses without REHEARSAL.pass.
- d07 dev c1 refuses when PIN is not an ancestor of the tip. d07b: a planted stale local ref refuses.
- d08 p0 refuses dev, a wrong host and a short copy.
- d09: the restore file has 0 placeholders, 0 schema_migrations deletes, 0 logic_variables deletes and 0 DO guard, and the filter is present.
- d10 cap_alive with an absolute and a relative start. d11 hashes verify after the dry run.
- d12: a one-byte change in dsl.mjs turns the inputs guard red.
- d13 greps start, status, rehearse, p0 and undo for the dev port: 0.
- d14: a planted stale hooks tree refuses at the driver start.
- d15 busy_before. d16 cd $WT before the first dotenv read in pf, p0 and rehearse. d17 rc classes.
- d18 recorded-already stops with the marker report. d19: the old REHEARSAL.pass is removed at the driver start.
- d20: c2 at marker capture with a live pid starts nothing.
- d21 DISK_STOP gives cap_stop and a STOP naming r-restore; d22 VACUUM waits under DISK_VAC.
- d23: a planted extra change in the V1 want file refuses c1. d24 zsh -n and node --check on every file.

#### 4. Preflights
Orchestrator on dev (RR-1368 item 1; the lane never reads dev):
- The orchestrator runs, once, after telling the operator: JOB_TARGET=dev zsh -f ~/Buildo-scratch/dbjobs/MB123-GO/blocks/pf.zsh.
- It runs SELECT only, in a read-only session, with no lock, only while ~/Buildo-scratch/dblock/HELD is empty.
- It runs exactly the reads q0 to q18 below, plus the q7 dump. No data check runs on dev here.
- It hands back to the lane dev/PREFLIGHT.out, dev/pf-q7.tsv and dev/PREFLIGHT.sha256.
- The lane's blocks never connect to dev before the GO. dev-run.md records that no lane read dev.
The lane runs pf on the test stack itself (JOB_TARGET=teststack).
The reads:
- q0 host, db, ro.
- q1 POP 1921. q2 rows, lots, per lot. q3 per type. q3k stored key list. q4 lot stamps.
- q5 the sha set (four columns). q5b fingerprint (stored as dev's start fingerprint).
- q6 MIGS_STATE. q6b 339 and 340 at 1|1. q7m MIGS_NEEDED.
- q8 the 37 descriptor settings. q9 L2_COUNTS. q9b INPUTS_FP. q9c parcels per-column md5.
- q10 storage MiB. q11 no running compute row; last id. q12 owner and user inputs.
- q13 records by catalogue_sha and switchboard_sha. q14 non-idle sessions. q15 affected-lots q2, q3, q4. q15b dev's own q8 lots.
- q16 the main_wall and roof_allowance lots-with-value baselines (feeding predictions.md). q17 the upstream gate read. q18 the count of parcels.parcel_cost_menu scenario keys (must be 0), and no running compute_parcel_cost_estimates row in pipeline_runs.
G8 rule: a difference between dev and the test stack in any column or table the step reads (descriptor reads, units and texts included), or in INPUTS_FP, SETTINGS_WANT or L2_COUNTS, stops before the pins and a grounder rules. A difference in a column the step does not read is recorded in rehearsal.md and dev-run.md, not blocking. On any stop, no pin is written and the lane makes no reading.

#### 5. The rehearsal (test stack; the orchestrator starts it)
#### 5.1 Start, order, status, undo
- Order (D5; RR-1368 item 2): rehearsal, then the board station and the push, then the GO. The rehearsal needs nothing from the push. If a fold moves the step's inputs before the push, the INPUTS guard refuses and the job re-pins and re-rehearses.
- Start: one line, by the orchestrator, only when no lane is within two hours of its station run and SUITE.lock and dblock-teststack are free: zsh -f ~/Buildo-scratch/dbjobs/MB123-GO/blocks/start.zsh. It launches the driver detached in the MB122-RECAP start.zsh form (perl setsid, nohup, caffeinate -is, log teststack/job.log). It refuses when a driver lives, PASS or HOLD exists, or the blocks do not verify.
- Lock: the driver takes SUITE.lock under owner-mb123go-teststack before p0 and holds it through the home restore and the fingerprint check; block-level takes and releases are no-ops under that owner. task-544 is barred from the test stack in that window.
- Status: zsh -f ~/Buildo-scratch/dbjobs/MB123-GO/blocks/status.zsh prints one line: PASS, HOLD, RUNNING <step> or NOT RUNNING.
- Undo of a kept HOLD: zsh -f ~/Buildo-scratch/dbjobs/MB123-GO/undo/undo.zsh.
- Roywood (G7): the rehearsal starts on the built default (RR-1340 reading b). A later no from the operator becomes a board change card, then re-pin and re-rehearse.

#### 5.2 Steps (rehearse.zsh; JOB_TARGET=teststack set in its own process)
- The driver's start checks: the old REHEARSAL.pass is removed; the hooks tree check; the C0 sha check.
- R0: with the stack not at START_FP, c1 must refuse with nothing written (MB119-GO2 rehearse.zsh:40-47).
- p0 SRC=dev; pf; c1 (dc-before on the dev start); c2; c3; c4; d1. Each block runs by absolute path, as the operator runs it.
- Job tree clean; hooks in the hooks tree (step-validate --staged; gate.mjs --ci --base BASE).
- r-restore from step verified: back to the dev start, byte-equal to c1.
- p0 SRC=home: back to fdf978e5 and 851,003, then VACUUM FULL.
- REHEARSAL.pass, written last: blocks_sha256, target, hooks_rc=0, hooks HEAD, origin_tip, table_version, restore and home PASS, datacheck verdict, both MIGS_STATEs, timings.
- A failure before c3 is verified: the driver restores by itself, then home, then writes HOLD.txt (RR-0779 item 2). A failed home restore is HOLD NOT RESTORED, naming undo.zsh.

#### 5.3 Checks and expected counts
- Rows 804,899 to 851,003; new rows 46,104 = KEYS_ADDED; missing 0; old rows sha moved 804,899.
- value|status moved 4,116|4,116, all in the three pitched fields, by transition equal to MB122 run2/q7-diff.out. Computed values moved 0. Census, check rows and golden as pinned. END_FP eafde500; one sha set = TREE_SHAS.
- affected-lots after: q1b, q2, q3 and q4 all 0; q8 houseplex 5 (MB122 run2/predictions.txt).
- Storage about 1,809 MiB, OVER-LINE, passes.
- V2: c3's q7 equals MB122 run2/q7.tsv key for key (q7diff.cjs --expect-zero).
- V3: the c1 to c3 diff equals q7-v3-want.json (added 46,104 with the 38 coa rows as F2; changed 4,116, pitched only).
- V1 (now a c1 refusal): only the 46,104 keys not yet on dev differ, with 0 value or status change. Any reason or flags change is traced to its commit before the pins; an untraced one goes to the grounder.
- No rerun is run on this card; the rerun-writes-0 claim rests on MB122-RECAP run 2 (1921|0|0) only.

#### 5.4 Data check in the rehearsal
d1 runs on the recomputed stack. Dev c1 refuses unless REHEARSAL.pass reads datacheck=PASS, or RULED with a grounder file named.

#### 5.5 Re-pin rule
Any block or keys edit after the rehearsal changes the BLOCKS digest; the dev gate then refuses and the rehearsal runs again (95 to 105 min).

#### 5.6 Timings (G6; RR-1368 item 5)
- R0 15 s; p0 3 to 4 min; pf 3 min; c1 with dc-before 4 min.
- c2 70 to 75 min (measured 4,106.9 s, MB122-RECAP teststack/cap.out:13, plus VACUUM 1 to 2 min).
- c3 3 min; d1 3 min; hooks 5 min; restore and home 5 min.
- Rehearsal total 95 to 105 min, plus any suite wait. RR-1325's 65 to 75 minutes is read as the step alone.

#### 6. The GO sheet (dev; RUN.md in the MB119-GO2 RUN.md form)
Preconditions:
- task-570 pushed (PUSHED, ls-remote).
- REHEARSAL.pass current, datacheck PASS or RULED.
- The Roywood answer received; the GO waits for it.
- Class R and the M2 reading answered or left at their defaults.
- No station run, no lane within its station window.
- RUN.md Before the GO carries the orchestrator's line: no seat or grounder save from the GO until d1 ends. RUN.md tells the operator not to remove MB119-GO2's REHEARSAL.pass.
- He stops the dev web server, the mobile dev client, any psql or GUI session and any step on dev.
What he types (his terminal, present; the GO is his, RR-1367):
```
export JOB_TARGET=dev GO='OPERATOR-GO MB123-GO' && zsh -f ~/Buildo-scratch/dbjobs/MB123-GO/blocks/c1.zsh && zsh -f ~/Buildo-scratch/dbjobs/MB123-GO/blocks/c2.zsh && zsh -f ~/Buildo-scratch/dbjobs/MB123-GO/blocks/c3.zsh && zsh -f ~/Buildo-scratch/dbjobs/MB123-GO/blocks/c4.zsh && zsh -f ~/Buildo-scratch/dbjobs/MB123-GO/blocks/d1.zsh
```
What he sees:
- c1 PASS (about 4 min).
- c2 poll lines every 10 min with the elapsed time against 90 min, then c2 PASS (70 to 75 min).
- c3 PASS with storage about 1,813 OVER-LINE.
- c4: the job closed, state kept, DATA CHECK PENDING.
- d1: DATA CHECK PASS or FAIL.
- In total, dev GO to d1 takes about 80 to 85 min.
What stops it:
- REFUSED (rc 2, nothing written, no lock): the gate; not pushed; inputs moved; dblock or SUITE.lock held; a live save, close or station; a busy session; host, disk or mem; START or V1 mismatch; the gate skip; q2 to q4 above 0; settings or MIGS. He fixes the named cause and pastes the same line.
- STOP (rc 1, lock kept): dev/STOP-NOTE.txt prints the next line by absolute path; the orchestrator reads it first. This includes a DISK_STOP (next: r-restore) and a failed VACUUM (next: c2).
- A closed terminal in c2: the step continues, HUP ignored. Running c2 again resumes at step capture and only polls the live pid (marker capture, cap_alive); it never starts a second step, and refuses while another step run or non-idle session is seen. Resume line:
```
export JOB_TARGET=dev GO='OPERATOR-GO MB123-GO' && zsh -f ~/Buildo-scratch/dbjobs/MB123-GO/blocks/c2.zsh && zsh -f ~/Buildo-scratch/dbjobs/MB123-GO/blocks/c3.zsh && zsh -f ~/Buildo-scratch/dbjobs/MB123-GO/blocks/c4.zsh && zsh -f ~/Buildo-scratch/dbjobs/MB123-GO/blocks/d1.zsh
```
- A power loss: he sends ls ~/Buildo-scratch/dblock/HELD and removes nothing.
Undo and its limits:
- Before C4-DONE, a c3 verification failure names r-restore (one transaction, filtered pipeline_runs delete, copy loaded back, fingerprint 228fcf9d).
- After C4-DONE: only dev/run/undo.sql by hand, operator only.
- It restores parcel_maxbld_scenarios and the job's own pipeline_runs rows only; records written by first opens are not touched. It leaves the table unvacuumed. It is invalid once a later job writes the table. The c1 copy is kept until the fold.
- A d1 FAIL on dev is a HOLD (RR-1368 item 3; G10): HOLD.txt is written and the state kept, because a restore would bring back the stale rows. A grounder and the operator rule.
What the GO covers: 46,104 new rows; 804,899 rewritten, of which exactly 4,116 move value and status; one pipeline_runs row; one VACUUM FULL. No migration, no other table, not production.

#### 7. The data check (#5, #14): MB123-GO/datacheck, query text pinned
Field sets (generated no-DB at PIN):
- B (bound): bindings.cjs mirrors project.ts pageBindings (:262-275) and writes the building type per pair: 173 pairs, keys/bound-fields.tsv. B is empty for o5, o6 and o8 (o5 binds nbr_answer only).
- H (hidden behind +N), keys/hidden-fields.tsv: bindings.cjs uses FIELD-TABLE-v34-full.md only as the source of field names and refuses (no pins written) unless (a) the signed FIELD-TABLE-v34.md hashes to keys.json table.sha256 cf2a3c8c, (b) for every option the count of names read equals keys.json hidden_totals option-N/above_side/fields and option-N/size/fields, and (c) keys/option-section-map.tsv for r1 to r6 and garden 5 and 6 is written from the signed table's option rows with each unmatched line named; any failure goes to the grounder.
- T (table keys): field-table-v34.keys.json entries of kind field.
- D (by-design list), keys/bydesign.tsv, one source per line:
- renovation figures made at the pick: every catalogue field the page binds on a renovation building type, permitted included (project.ts:358-359; step lib :195-205);
- cost priced at open: parcel_cost_menu scenario keys (RR-0934, RR-0943);
- options 5 and 6 while hidden (report-page.json ready; RR-1270 item 4).
- R: D holds the card's three named items plus permitted on the renovation types (RR-1368 item 4); user_input lot_area and entered_at and coa_neighbours answer and project form a separate class R, entry-time or read-time sources, reported per field with counts and neither F2 nor F3 (built default), PENDING the operator's word amending acceptance 5; a no moves R into F3 (those fields then FAIL, job HOLD per G10) and needs re-pin and re-rehearse, so the orchestrator asks him before the pins.
Value rule V0: a number field carries a value when value IS NOT NULL. permitted carries one when status is in (permitted, not_permitted) (project.ts:380-382). Parcels: a non-null column. bylaw_results: a non-null target for the option's class. Lots and neighbourhoods: non-null.
Query (dcgen.cjs writes datacheck/data-check.sql.txt deterministically from the page-table path and head; it is pinned and copied to C0). It is one read-only transaction.
- DC1: per (option, building_type, field) over B and H: in_scope, lots_with_row, lots_with_value, and lots by status.
- DC2 runs the same CASE expressions as PARCEL_SQL (read-stored.ts:60-72) and reports raw and guarded counts; F2 compares the guarded counts.
- DC3 bylaw_results by class; DC4 bylaw_resolution_lots; DC5 neighbourhoods; DC6 coa_neighbours inputs; DC7 user inputs.
- DC8 fingerprints: catalogue_sha, switchboard_sha, building_types_sha and settings_sha grouped and compared with TREE_SHAS and SETTINGS. It also gives the count of rows whose layer2_table_version differs from the lot stamp table_version, which must be 0 on all 1,921 lots. Records already on the tree's shas are counted (H4 note).
- DC9 (#14), over RM lots with a houseplex height_max_m row: a group column label_height_m (the zoning_overlays height_max_m where applied, else 12.0 by M-201, 69a:343), counts by stored height_m and by label_height_m, and OK means stored equals label_height_m. Classes: STALE ROW (stored 10.0 where Layer 2 says 12.0; FAIL); LAYER 2 GAP (listed for the operator; no reading by the lane); OTHER (listed).
- DC10: per bound numeric field and type, min, max and the 99th percentile, plus lists of lot ids where footprint or gfa exceeds lot_size_sqm, depth_fit_m exceeds parcels.depth_m, or storeys are outside 2 to 4. predictions.md names the three known outliers by field and lot; they are listed, not failed.
- Ids: counts and the first 20 ids per class go in data-check-dev.md. Full id lists go to docs/reports/lanes/<date>/mcdata571/ with their sha256.
- Operator lots: d1 writes into DATA-CHECK.txt the 2 Roywood lots (both types) and the 2 RT houseplex rows, with peak, wall, allowance, limit and zone. It also writes the q8 lots with id, address, peak, wall, span and ratio. predictions.md pre-registers those ids from run2/q7.tsv, and pf reads dev's own q8 before.
FAIL conditions (each a line in DATA-CHECK.txt):
- F1: any row whose catalogue_sha, switchboard_sha or building_types_sha differs from TREE_SHAS, or whose settings_sha differs from the pinned SETTINGS stamp, or whose layer2_table_version differs from the lot stamp.
- F2: any bound (B) field that has stored rows and holds a value on 0 lots for its option's building type, D or not; D exempts F3 only.
- F3: a bound field not on D and not in R that has no stored rows.
- F4: a DC9 STALE ROW count above 0.
- F5: lots-with-value after differs from before for any (option, type, field), except the predicted moves pinned in predictions.md.
LISTED and ruled (not FAIL):
- a field whose filled share falls more than 5 points below dc-before (the card's wording, kept);
- H count mismatches; LAYER 2 GAP lots; records not yet on the tree's shas;
- class R per field;
- H pairs for options 5 and 6 and the unstored o8 types with value on 0 lots, per option and type, each with its owner card (garden suite: task-135 and task-78; houseplex_6 and o8: task-205, sixplex part), as a table in data-check-dev.md.
The 12-22 FIELD-DB-CHECK counts are printed as a second baseline.
Expected:
- F1 0; F2 0; F3 0 once D carries permitted on the renovation types; F5 0.
- height_fit_pitched_m on houseplex rises from 332/1,921 to exactly 1,700 (+1,368: 1,366 RM and 2 RT). predictions.md pins the exact per-field after-counts for the three pitched fields from MB122 run2/q7-diff.out; the main_wall and roof_allowance baselines come from pf q16.
- No share drop: every MB-122 move goes into computed.
Where it runs: in the rehearsal, before (c1) and after (d1); on dev, c1 and d1 only, under the GO.

#### 8. M2, carried from task-570 (#8)
- M2.md carries two parts. The data part: for all 1,368 lots, peak equals height_max_m less any dropped storey, wall plus allowance equals peak, and peak is not above the limit (q1b, q3, q4 all 0, ids in the lanes folder). The drawing part: the fixture pages, current to the page-table sha; M2.md states that the tool does not draw dev rows. PENDING the operator: whether this pair satisfies acceptance 8; a no means a tool card drawing dev rows, named by id, as owner.
- S4: the lane links its mobile/node_modules to ~/Buildo-wt-mcadoptgen/mobile/node_modules (the link only). TMPDIR is a fresh empty lane folder.
- Command: node scripts/analysis/report-compare.mjs run --mock <path> --sha <sha> --out docs/reports/lanes/<date>/mcdata571/compare --set subset --options o1,o3,o4 --card task-571. The mock is today small-pages-v9/report-phone-v34.html 156fcf35..., re-read at the run. The table's page-table sha must equal report-page.json at the lane tip.
- If the tool cannot be made current, M2.md says so and names the owning card by id: task-559 for the compare tool. Each open pair is ruled by the grounder or given its owner card by id, read from the board at the M2 run.

#### 9. Close
- The NEXT.md checklist ticked; C2 and the M2 tables committed; S1; the station; the output review; GROUNDER.md; TRIAGE.
- Close BUILT with acceptance lines #1 to #14. Fold by the tool; queue row BUILT (orchestrator). No push and no board write by the lane after the push line.
Neighbour notes:
- task-544 is barred from the test stack during the rehearsal.
- task-205 is replaced for these lots; its recapture starts from this run's end fingerprint.
- The task-496 card still reads RUNNING and needs closing by the orchestrator.
- The data check's home is MB123-GO/datacheck.
Not built here, each with its owner:
- the step's standalone golden recapture: task-205's recapture (G4; dated note);
- operator item P1 (Roywood): the operator; the default is built;
- LAYER 2 GAP lots: listed for the operator; owner the McBylaws queue;
- the sixplex and semi part: task-205;
- garden-suite H pairs: task-135 and task-78.

#### 10. Known failure points
1. The push is late: PUSHED (ls-remote) refuses. The folder and the rehearsal do not wait.
2. Inputs move after PIN: the INPUTS guard refuses; re-pin and re-rehearse.
3. The test stack is not in F6: p0 keeps what it finds and home returns exactly that (by .fp).
4. Dev differs from the test stack in a read column: G8 stop.
5. A V1 mismatch: c1 refuses; trace, then the grounder.
6. END_FP or V2 off: HOLD in the rehearsal; r-restore on dev.
7. A rehearsal data-check FAIL: dev c1 refuses until ruled.
8. The poll cap: the marker names c2 and the step is not stopped.
9. Disk: c1 refuses under 18 GiB; c2's poll stops the step cleanly (cap_stop) under DISK_STOP and STOPs naming r-restore; VACUUM waits on DISK_VAC.
10. The unfiltered MB122 delete: the filter is added (d09).
11. gate --ci fails on another lane's commit: to the operator.
12. Metro cache and node_modules for M2.
13. The station is refused under SUITE.lock: the lane waits.
14. A commit during the station: nothing is written.
15. The lane guard on the step's whole name: globs only.
16. The whole-registry hook on red-evidence commits: timing only.
17. The upstream gate would skip: c1 refuses; a grounder rules.
18. A seat save or station is live at the GO: c1 refuses.

#### 11. Checklist A1 to F1 (mcadopt-standard.md section 4)
A1 Size: header Size line. Result: records only; 45,000 to 50,000, high 70,000, stop 80,000.
A2 Readers first: section 15. Result: 0 readers; six code hits named not changed.
A3 Ids: MB-123. Result: claimed (~/Buildo-scratch/ids/MB-123 holds task: task-571).
A4 Operator choices: storage RR-1327 item 3. Result: Roywood, class R and the M2 reading are put to him with defaults built (OPERATOR).
A5 Spec 137 §7.6: header line. Result: landed.
B1 Not-changed readers traced: section 15. Result: done.
B2 Generators: none in the repo. Result: dcgen and bindings write only into the job folder.
B3 Files line: CARD NOTES. Result: plain paths, unchanged.
B4 Id row, test and red evidence in one commit: not applicable. Result: n/a; C0 and C0b are pre-registration.
B5 Size by group: one group. Result: no split.
B6 Database steps: sections 4 to 6. Result: orchestrator pf, rehearsal, push, then the dev GO.
B7 Known traps and failure block: header. Result: present.
B8 No queue or card-file cite. Result: checked.
B9 Prereg rule ids: not applicable. Result: n/a.
B10 Migration refresh: not applicable. Result: n/a.
C1 to C6: owed to the orchestrator, panel, grounder and fold. Result: round 1 done, v2 folded.
D1 to D5: owed to the orchestrator. Result: owed.
E1 to E6: lane steps, sections 2 and 9. Result: lane.
F1 Counts from the file: every count cites its file; UNVERIFIED items are in NOTES. Result: met.

#### 12. Station learnings
S1: section 9. Before the station the lane runs the whole src/tests/property/ folder and every reader of the Files paths (none). Result line: S1: property folder <n> passed; readers 0.
S2: section 15. No not-changed test reads a changed file; the Files paths are new records. Result: stated.
S3: C2, M2.md and compare/ are committed before the station; nothing is written while it runs.
S4: section 8, the mobile/node_modules link at the first step. Result: in M2.md.
S5: sections 5.1 and 10. The rehearsal and the dev run hold SUITE.lock; the rehearsal starts outside any two-hour station window.
S6: a station failure: read push-station/fail/, a grounder, one ruled fix, readers, station again.

#### 13. M lines and acceptance map
M1: met, Known traps 15 line and section 11.
M2: applies; ADOPT.COMPARE folded (d27d3b365); section 8, two parts, pending reading.
M3: met if report-schema.mjs --check exits 0 at the lane tip; strict RS-13 not applicable (accepted = []).
M4: not applicable, no binding added or changed.
M5: mobile/src, src/lib and src/components lines 0 and 0, reported at close.
M6: owed, the seat answers as finding lines, ruled by the grounder.
M7: met, no mock page file, mock-only text or trial data.
M8: not applicable, the card draws nothing; mock behaviours stay with the drawing cards.
Acceptance: #1 sections 3 and 5; #2 5.3; #3 c3 and 3.4; #4 F8; #5 and #14 section 7; #6 3.3 and 6; #7 to #13 M1 to M7; #8 section 8.

#### 14. Seat questions (pasted unchanged by the orchestrator)
Integration: the job folder, the Files line, plan-readers, and the step-validate and red-evidence gate code of section 15.
Reality check: report-schema.mjs, the page table and decl, the test-stack data read-only through pf.zsh and data-check.sql, and dev's PREFLIGHT.out as handed back by the orchestrator.

#### 15. READER CHECK (node scripts/analysis/plan-readers.mjs --files "<Files line>", read-only at 64f438ff1: 0 Files paths present, importer 0, test 0, snapshot or golden 0, count or pin 0, generated output 0)
docs/reports/red-evidence/MB-123/predictions.md: not changed, absent at HEAD; a new record file that no code, test or generator opens.
docs/reports/red-evidence/MB-123/data-check.sql: not changed, absent at HEAD; no hook lints docs/reports SQL (precedent b398cfabd).
docs/reports/red-evidence/MB-123/rehearsal.md: not changed, absent at HEAD; no reader opens it by path or glob.
docs/reports/red-evidence/MB-123/dev-run.md: not changed, absent at HEAD; no reader opens it by path or glob.
docs/reports/red-evidence/MB-123/data-check-dev.md: not changed, absent at HEAD; no reader opens it by path or glob.
docs/reports/reviews/task-571/: not changed by the plan, lane review records, always allowed (scripts/hooks/check-task-files.mjs:82).
scripts/analysis/step-validate.mjs: not changed, :449 lists the red-evidence prefix; staging there only selects the whole-registry run.
scripts/analysis/gates/red-evidence.mjs: not changed, it reads red-evidence files cited by a step report; none cites MB-123.
scripts/analysis/gates/net-new.mjs: not changed, it counts <step slug>/*.json (:144); MB-123 holds no json.
scripts/analysis/mcbylaws/cite-arms.mjs: not changed, RED_DIR (:112) is read only for an OWED rule cited with its lock; none is cited.
scripts/analysis/gates/variable-effect.mjs: not changed, it skips red-evidence directories by name (:49).
scripts/lib/compute/compute-parcel-cost-estimates.js: not changed, it reads parcel_maxbld_scenarios content_sha (:544) to reprice; pf and d1 assert no cost run and 0 cost menu keys in the window, and the card writes no cost row.
src/tests/property/: not changed, none opens docs/reports/red-evidence; run whole under S1.
Unexplained: 0.

#### 16. Timings
- Folder build and dry tests: 2 to 2.5 h. Orchestrator pf on dev and lane pf: about 10 min.
- C0: 15 to 30 min.
- Rehearsal: 95 to 105 min, plus any suite wait. C1: 20 min.
- Station and push: suite length (UNVERIFIED, 60 to 90 min).
- Dev GO to d1: 80 to 85 min.
- M2: 5 to 20 min. C2: 20 min. Review, grounder and close: about 2 h.

Plan review round 1: 58 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-571/GROUNDER-PLAN.md; triage docs/reports/reviews/task-571/TRIAGE-PLAN.md
plan-compliance-inc-1#1 MED folded any bound (B) field
plan-compliance-inc-1#2 HIGH folded form a separate clas
plan-compliance-inc-1#3 HIGH folded uses FIELD-TABLE-v34
plan-compliance-inc-1#4 MED folded while a save-report
plan-compliance-inc-1#5 MED folded The data part: for a
plan-compliance-ms-1#1 HIGH folded the signed FIELD-TAB
plan-compliance-ms-1#2 MED folded for its option's bui
plan-compliance-ms-1#3 HIGH folded reported per field w
plan-compliance-ms-1#4 MED folded M2.md states that th
plan-compliance-ms-1#5 MED folded c1 runs git ls-remot
plan-compliance-ms-1#6 MED folded a group column label
plan-compliance-plan-protocol#1 HIGH folded PENDING the operator
plan-compliance-plan-protocol#2 MED folded or whose settings_sh
plan-compliance-plan-protocol#3 HIGH folded keys/option-section-
plan-compliance-plan-protocol#4 MED folded names the owning car
plan-compliance-plan-protocol#5 MED folded whether this pair sa
plan-compliance-plan-protocol#6 MED folded counts by stored hei
plan-error-paths#1 MED folded Running c2 again res
plan-error-paths#2 MED folded d1 releases SUITE.lo
integration#1 HIGH folded blob equality, PIN a
integration#2 HIGH folded every catalogue fiel
integration#3 HIGH folded DISK_NEED 18 GiB, DI
integration#4 MED folded the driver takes SUI
integration#5 MED folded layer2_table_version
integration#6 HIGH folded pf on dev is run by
integration#7 MED folded That file is the ste
integration#8 MED folded Port 54322 appears o
integration#9 HIGH folded restore.sql.txt is M
integration#10 MED folded H pairs for options
integration#12 MED folded a new commit C0b nam
reality-check#1 HIGH folded renovation figures m
reality-check#2 MED folded q7-v3-want.json pins
reality-check#4 MED folded F5: lots-with-value
reality-check#5 MED folded B is empty for o5, o
reality-check#6 HIGH folded the step would skip
reality-check#7 MED folded parcel_abutments, by
reality-check#8 MED folded DC2 runs the same CA
reality-check#10 MED folded d1 writes into DATA-
regression#1 HIGH folded c2's poll stops the
regression#2 HIGH folded table_untouched (ROW
regression#3 MED folded audit-count.sql.txt
regression#4 MED folded every block verifies
regression#5 HIGH folded it hands PREFLIGHT.o
regression#6 MED folded c1 runs q7want.cjs o

## Implementation Notes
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

Dated note 2026-12-23 (planner, PLAN-571-v2): plan v2 folds plan review round 1 (GROUNDER-PLAN.md: 58 confirmed folded, plan-error-paths#4 rejected with no change) and RR-1368: the orchestrator alone takes one read-only pf on dev before the pins and hands back dev/PREFLIGHT.out, dev/pf-q7.tsv and dev/PREFLIGHT.sha256; the order is rehearsal, then the station and push, then the GO; a dev data-check FAIL is a HOLD.

Dated note 2026-12-23 (planner, PLAN-571-v2): timings re-read from the measured 4,106.9 s: rehearsal 95 to 105 min; dev GO to d1 about 80 to 85 min; RR-1325's 65 to 75 minutes is read as the step alone (G6).

Dated note 2026-12-23 (planner, PLAN-571-v2; PENDING the operator): class R (user_input lot_area and entered_at; coa_neighbours answer and project) is reported per field, not failed (default built); a no amends acceptance 5 by moving R into F3, followed by re-pin and re-rehearse. Acceptance 5 wording is unchanged until he answers.

Dated note 2026-12-23 (planner, PLAN-571-v2; PENDING the operator): M2 for acceptance 8 is the data part on all 1,368 dev lots plus the drawing part on fixture pages (default built); a no names a tool card that draws dev rows, by id, as owner. The compare tool owner is task-559.

Dated note 2026-12-23 (planner, PLAN-571-v2; PENDING the operator): the Roywood Dr reading (G7) stays at the built default for the rehearsal; the GO waits for his answer; a no means a board change card, then re-pin and re-rehearse.

2026-12-24 taken on the board at lane launch (lane mcdata571, worktree /Users/brettpreston_macmini/Buildo-wt-mcdata571, branch wf2/mcdata571), RR-0240

## References
- docs/reports/reviews/task-571/GROUNDER-PLAN.md
- docs/reports/reviews/task-571/TRIAGE-PLAN.md
- docs/reports/reviews/task-571/seat-integration-1.md
- docs/reports/reviews/task-571/seat-reality-check-1.md
- docs/reports/reviews/task-571/seat-regression-1.md
- compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
- compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
- compliance:ms-1 backlog/milestones/m-3 - increment-1·d-detached-house-+-shared-report-page-.md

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
- RR-0779 overnight re-capture: ten items approved, tracking card — "all approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4080)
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
- RR-1096 Migration 342: the measured rolled-back write is enough for the storage-sizing line
- RR-0167 Answer ONE-13
- RR-1135 task-550 lands as built; acceptance item 3 (the bottom checklist fully visible) closes as not met; a fit card follows if the phone look shows it still cut off
- RR-1340 the pitched-roof peak where the by-law limits overall height but not wall height is the overall height limit less any dropped storey, reading b — "2. definitely b" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:7290)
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
- Dated note 2026-12-09 (M-246, prior text kept; task-534 RECORDS.SWEEP, lane mcrecords534; this direct edit allowed by RR-1008, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5350, operator, verbatim: "yes. the planner can update the milestones"; the problem lines above stay as written): "Customer report returns nothing (page:null until MB-44)" is overtaken: the report shell, task-484, is BUILT (fold 09b43367a). "All-lot headline fill not built (MB-38)" is overtaken: the 2026-11-18 storage ruling computes a lot's numbers on its first open and stores them, with no all-lot fill (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:702-705; McStorage policy v2, backlog/docs/doc-16). "Report declaration generated from the catalogue, not designed (design-fit)" is overtaken: task-345 built the report page table that gives every gap of the approved report its task (fold cf2f16acf). "CoA: no owner, no catalogue rows" is overtaken: task-188 built the CoA catalogue rows (fold be89b3751). RR-1001, asked "5. Move the cost card from the launch milestone into 1·D?", operator, verbatim: "5. y": the cost card, task-277, belongs to 1·D (m-3), not to the launch gate (the card's own milestone field is not changed by this note). RR-1001 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5309), asked "1. Merge into the 12 cards above?", operator, verbatim: "As per teh Questions. yes - but which milestone do they go into and is this updated". The 12 cards are a proposal in ~/Buildo-scratch/lanes-20261209/COVERAGE-MAP-20261209.md, not built and not yet placed in milestones. RR-1005 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5333), operator, verbatim: "Well let's stick with the side view images and then get the picture tuner and use the picture tuner to create them now." RR-1006 (:5338), verbatim: "We need to record this stadnardization policy as well.  This should be held in McFrotnend or McReport as our standard and the Mcokc report should note this as well - so there is no confusion". RR-1007 (:5344), verbatim in part: "We have a number of things for the handbook - standard forms for the costs, main image, side view, top view, blueprints, bylaw variances. We need to ensure the McFront-end handbook reflects the mock report design." The side view is a saved image on every option, and the standard is to be held in the McFrontend handbook; neither is written yet.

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
- RR-0779 overnight re-capture: ten items approved, tracking card (names RR-0779) — "all approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4080)
- RR-1340 the pitched-roof peak where the by-law limits overall height but not wall height is the overall height limit less any dropped storey, reading b (names task-571, RR-1340) — "2. definitely b" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:7290)

## Prior reviews and lane reports
### task-571 (this task)
- docs/reports/reviews/task-571/FINDINGS-PLAN.md
- docs/reports/reviews/task-571/FOLD-CHECK.md
- docs/reports/reviews/task-571/GROUNDER-PLAN-2.md
- docs/reports/reviews/task-571/GROUNDER-PLAN.md
- docs/reports/reviews/task-571/READERS-PLAN.md
- docs/reports/reviews/task-571/TRIAGE-PLAN.md
- docs/reports/reviews/task-571/seat-integration-1.md
- docs/reports/reviews/task-571/seat-reality-check-1.md
- docs/reports/reviews/task-571/seat-regression-1.md
- docs/reports/lanes/2026-12-23/mcbylaw570/REPORT.md (lane report naming task-571)
### task-570 (dependency)
- docs/reports/reviews/task-570/FINDINGS-PLAN.md
- docs/reports/reviews/task-570/FOLD-CHECK-2.md
- docs/reports/reviews/task-570/FOLD-CHECK.md
- docs/reports/reviews/task-570/GROUNDER-PLAN-2.md
- docs/reports/reviews/task-570/GROUNDER-PLAN-3.md
- docs/reports/reviews/task-570/GROUNDER-PLAN.md
- docs/reports/reviews/task-570/READERS-PLAN.md
- docs/reports/reviews/task-570/TRIAGE-PLAN.md
- docs/reports/reviews/task-570/seat-integration-1.md
- docs/reports/reviews/task-570/seat-reality-check-1.md
- docs/reports/reviews/task-570/seat-regression-1.md
- docs/reports/lanes/2026-12-23/mcbylaw570/REPORT.md (lane report naming task-570)

## Dependencies
- task-570 McAdopt data card: the houseplex pitched-roof height when the main wall limit does not apply, each reading tested against the answer keys first (MB-122; RR-1324, RR-1325) · status: BUILT
  final summary: Built (lane mcbylaw570, MB-122 with MF-160, reading (b) of RR-1340): where the pitched-run main wall cell is not a number (the RM houseplex, no main-wall cap; RT, no main-wall rule), roof_allowance_pitched_m is the overall height limit less the wall storeys at the storey rule, one floor assembly and the first floor above grade, so the unchanged peak row gives the height limit less 2.512 m per storey not built, and main_wall_height_fit_pitched_m is the built storeys stacked; reading row reading:pitched_peak_at_overall_height_limit (medium); two own texts and two audit whys; register row M-521 with the M-499 and M-461 dated-note rows; Spec 78 P5 note; Spec 133 regenerated (cap 142,000).

Work commits: C0a 2213b5e5e, C0b 03badce6b, C1 b398cfabd (result table), 580595f8f (system map), 8b7047cdd (prereg 2, round 313), C2 0fe0227f4 (build, round-96 inside), C3 960b4380c (test-stack counts, panel output strings), 56f97c948 (conflicts CLI re-pin, station fix); review records e5f304b96, f25dcb442, f7387bfc3 (Files line declares the system map), 5ad4d3a47 (input 2), GROUNDER-2.md.
Plan review round line: round 1 at the plan (lens set and three seats, every finding ruled in GROUNDER-PLAN.md and TRIAGE-PLAN.md); output review round 1 (single form, Sonnet-Reviewer-570; round 1 on in-out-single.txt, GROUNDER.md; round 2 re-read on in-out-single-2.txt at 5ad4d3a47 after the Files line declared the system map, GROUNDER-2.md): 13 findings CONFIRMED, 0 CRITICAL, 0 HIGH, 0 MED, 3 LOW (review#6 wontfix, review#10 and review#12 piled), 10 NIT piled; 3 dropped. No fix after the review.
Size: 232,331 bytes (check-lane-close --review-diff at 5ad4d3a47; 223,478 before the system map was declared), under the 240,000 stop.
Station: FAIL 960b4380c (mcbylaws-conflicts --text candidate list, fixed by the test re-pin 56f97c948), PASS 56f97c948.
Red then green: red-run.txt (23 failed on the result-table tree, T10a and T6 green as locks); green at 0fe0227f4 (pre-commit related run 293 of 293) and the station.
Test stack (MB122-RECAP run 2, PASS 2026-12-23 15:00:09, start state restored; no dev write): 4,116 rows of 1,372 lots move on the three pitched rows only (detached_houseplex RM 1,366 and RT 2, detached_house RT 2, house_with_secondary_suite RT 2) to computed; q1b, q2, q3, q4 = 0 for the three types; q8 0 to 5 (plan D3, the five lots in teststack-counts.md); no computed value moved; rerun writes zero.
M3 (#11): report-schema.mjs --check current at close; RS-13 WARN (12). M5 (#13): mobile/src +0 -0, src/lib +0 -0, src/components +0 -0; reused: the evaluator, the fitted family, the existing logic variables and the MB121-RECAP job form.
Pending operator item P1 (default built, a decision under RR-1311): the RT lots of the detached house and the house with a secondary suite move with the houseplex; a no reverts them by one data edit under RR-1329.
Departures (each grounder-ruled, card notes): the loop round record lands in the build commit and C4 drops; prereg 2, the conflicts test and the system map join the Files line of this card copy; the system map lands alone.
Hand-overs: task-571 runs the dev recompute on the operator typed GO, carries M2, and re-counts dev (review#12 wording).
Validation (the reviewer's, GROUNDER.md "## Validation"): plan, findings, descriptors (none), milestone (acceptance lines only), exploit (none), red-green (red-run.txt and the test-stack run).

Review round 2: 0 fixed, 0 task, 0 ruling, 1 wontfix, 12 pile; grounder docs/reports/lanes/2026-12-23/mcbylaw570/GROUNDER.md; triage docs/reports/lanes/2026-12-23/mcbylaw570/TRIAGE.md
