---
id: TASK-571
title: >-
  McAdopt data card: the one recompute of the 1,921 stored lots at the board
  head, rehearsed on the test stack then run on dev on the operator's typed GO,
  with a saved data check of every report field (MB-123; RR-1324, RR-1325)
status: BUILT
assignee:
  - '@lane-mcdata571'
created_date: '2026-12-23T01:43:00Z'
updated_date: '2026-12-24T18:15:00Z'
labels:
  - LANE-RECORDS
  - McBylaws
  - McAdopt
milestone: m-3
dependencies:
  - TASK-570
references:
  - docs/reports/reviews/task-571/GROUNDER-PLAN.md
  - docs/reports/reviews/task-571/TRIAGE-PLAN.md
  - docs/reports/reviews/task-571/seat-integration-1.md
  - docs/reports/reviews/task-571/seat-reality-check-1.md
  - docs/reports/reviews/task-571/seat-regression-1.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
  - >-
    compliance:ms-1 backlog/milestones/m-3 -
    increment-1·d-detached-house-+-shared-report-page-.md
  - docs/reports/lanes/2026-12-24/mcdata571/REPORT.md
  - docs/reports/lanes/2026-12-24/mcdata571/GROUNDER.md
  - docs/reports/lanes/2026-12-24/mcdata571/GROUNDER-2.md
  - docs/reports/lanes/2026-12-24/mcdata571/TRIAGE.md
  - docs/reports/lanes/2026-12-24/mcdata571/FIX-CHECK.md
  - docs/reports/red-evidence/MB-123/dev-run.md
  - docs/reports/red-evidence/MB-123/data-check-dev.md
  - docs/reports/lanes/2026-12-24/mcdata571/STATION.pass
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
- [x] #1 The job folder is built in the form of MB119-GO2, hash-pinned, with new pins and a rehearsal pass record.
- [x] #2 The rehearsal on the test stack passes with the real hooks; no stored value moves except the moves the by-law card names.
- [x] #3 On dev, the checks show one run of 1,921 lots, one catalogue fingerprint and one switchboard fingerprint equal to the tree's, and the by-law card's lots changed as predicted.
- [x] #4 Storage is reported against the 1,650 MiB line and passes only under the operator's ruling for this job.
- [x] #5 A saved data check (in the job folder, with its query text) is run read-only on dev after the checks: for every field the report page binds, per option and building type, the count of lots carrying a value out of the lots in scope; the stored catalogue and switchboard fingerprints against the tree's; and the fields the signed field table hides behind its plus-N counts. The job FAILS if any stored row's fingerprint differs from the tree's, if any bound field holds a value on 0 lots, or if any bound field not on the by-design list (renovation figures made at the pick, cost priced at open, Options 5 and 6 while hidden) has no stored rows; a field whose share of filled lots falls more than 5 points below the previous pass is listed and ruled.
- [x] #6 The GO is typed by the operator while present; no station run and no seat save in that window.
- [x] #7 M1: this card's plan carries a 15: line in its Known traps block and every checklist item A1 to F1 with the section that meets it and its result line.
- [x] #8 M2: met, carried from task-570 (MB-122): the drawn change lands here. After the dev recompute, the switch subset's evidence of ADOPT.COMPARE is generated, current to the page-table sha and green for the pitched peak and wall on the 1,368 lots (peak is the by-law overall height limit less any dropped storey; wall is the built storeys stacked); each failed pair is fixed or ruled; if ADOPT.COMPARE is not current, the card says so and names the card that owns it.
- [x] #9 M3: report-schema.mjs --check stays green; strict (RS-13) not applicable, the card accepts no option.
- [x] #10 M4: not applicable, no report binding is added or changed by this card.
- [x] #11 M5: the card reports lines added and removed in mobile/src, src/lib and src/components (none expected).
- [x] #12 M6: the integration seat and the reality-check seat answers for this card are on record as finding lines, each ruled by the grounder.
- [x] #13 M7: no mock page file, mock-only text or trial data is in the diff.
- [x] #14 The saved data check also reports, read-only, the count of RM houseplex lots by stored height_m and by label (12.0 m on an unlabelled lot by M-201, 10.0 m or the mapped value otherwise), so a lot that still stores 10 m is shown as a stale row or a Layer 2 gap.
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [x] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [x] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [x] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [x] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [x] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [x] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [x] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [x] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [x] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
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

## 1. Facts the plan rests on (each cited)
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

## 2. Repo side: what this card commits (records only)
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

## 3. The job folder ~/Buildo-scratch/dbjobs/MB123-GO (outside the repo; MB119-GO2 form, with the MB122-RECAP rehearsal driver)
Layout: blocks/, keys/, datacheck/ (the data check's home), undo/, dry/, teststack/, dev/, RUN.md, REPORT.md, and REHEARSAL.pass (written last by the driver).
Job tree: ~/Buildo-wt-dbj-mb123, detached at PIN with both node_modules linked; the orchestrator makes it (MB119-GO2 RUN.md:5). Hooks tree ~/Buildo-wt-dbj-mb123hk: the driver, at its start, refuses (rc 2, nothing written) unless the hooks tree is absent or is clean and at PIN, and records its HEAD in REHEARSAL.pass.

### 3.1 Blocks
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

### 3.2 Pins (expect.zsh; each with its source)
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

### 3.3 Host guards
- JOB_TARGET is dev or teststack with no default; unset refuses rc 2. tsenv.zsh refuses anything but 127.0.0.1:55322.
- Dev: hp 127.0.0.1:54322/postgres, the dblock ~/Buildo-scratch/dblock/HELD, pgtriple.
- SUITE.lock is held from c1 through d1, and the station refuses while it is held (push-station/station.sh:55, :84); that enforces no station run.
- The no-seat-save rule is c1's pgrep guard plus the orchestrator's line in RUN.md Before the GO: no seat or grounder save from the GO until d1 ends. The orchestrator repeats it in the GO message.
- No secret is printed (with-env.cjs:1).

### 3.4 Dev-only tree guards in c1
- PUSHED: c1 runs git ls-remote origin refs/heads/wf1/mb-rulings and requires it to equal the local ref (else REFUSED; the orchestrator fetches first), and requires PIN to be an ancestor of that tip.
- INPUTS: derived values at the origin tip, read with git show and no checkout:
- TREE_SHAS, KEYS_END, TREE_TV and LOT_EV recomputed and equal;
- blob equality, PIN against the tip, for keys/load-set.txt. That file is the step's transitive load set, walked once at build: the three seeds, bylaw-layer2-input.json, the step files, scripts/lib/compute/maxbld/*, and scripts/analysis/bylaw/dsl.mjs, evaluate.mjs and evaluate-l3.mjs.
- New migrations are listed in the message and refuse only if one names parcel_maxbld_scenarios or one of the 37 settings.
Any other refusal reads: inputs moved after the pin, re-pin and re-rehearse.
- The rehearsal gate keeps RG_BRANCH=HEAD with the job tree at PIN.

### 3.5 Dry tests (dry/run-dry.zsh; each proven red on a planted input and green on the real one)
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

## 4. Preflights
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

## 5. The rehearsal (test stack; the orchestrator starts it)
### 5.1 Start, order, status, undo
- Order (D5; RR-1368 item 2): rehearsal, then the board station and the push, then the GO. The rehearsal needs nothing from the push. If a fold moves the step's inputs before the push, the INPUTS guard refuses and the job re-pins and re-rehearses.
- Start: one line, by the orchestrator, only when no lane is within two hours of its station run and SUITE.lock and dblock-teststack are free: zsh -f ~/Buildo-scratch/dbjobs/MB123-GO/blocks/start.zsh. It launches the driver detached in the MB122-RECAP start.zsh form (perl setsid, nohup, caffeinate -is, log teststack/job.log). It refuses when a driver lives, PASS or HOLD exists, or the blocks do not verify.
- Lock: the driver takes SUITE.lock under owner-mb123go-teststack before p0 and holds it through the home restore and the fingerprint check; block-level takes and releases are no-ops under that owner. task-544 is barred from the test stack in that window.
- Status: zsh -f ~/Buildo-scratch/dbjobs/MB123-GO/blocks/status.zsh prints one line: PASS, HOLD, RUNNING <step> or NOT RUNNING.
- Undo of a kept HOLD: zsh -f ~/Buildo-scratch/dbjobs/MB123-GO/undo/undo.zsh.
- Roywood (G7): the rehearsal starts on the built default (RR-1340 reading b). A later no from the operator becomes a board change card, then re-pin and re-rehearse.

### 5.2 Steps (rehearse.zsh; JOB_TARGET=teststack set in its own process)
- The driver's start checks: the old REHEARSAL.pass is removed; the hooks tree check; the C0 sha check.
- R0: with the stack not at START_FP, c1 must refuse with nothing written (MB119-GO2 rehearse.zsh:40-47).
- p0 SRC=dev; pf; c1 (dc-before on the dev start); c2; c3; c4; d1. Each block runs by absolute path, as the operator runs it.
- Job tree clean; hooks in the hooks tree (step-validate --staged; gate.mjs --ci --base BASE).
- r-restore from step verified: back to the dev start, byte-equal to c1.
- p0 SRC=home: back to fdf978e5 and 851,003, then VACUUM FULL.
- REHEARSAL.pass, written last: blocks_sha256, target, hooks_rc=0, hooks HEAD, origin_tip, table_version, restore and home PASS, datacheck verdict, both MIGS_STATEs, timings.
- A failure before c3 is verified: the driver restores by itself, then home, then writes HOLD.txt (RR-0779 item 2). A failed home restore is HOLD NOT RESTORED, naming undo.zsh.

### 5.3 Checks and expected counts
- Rows 804,899 to 851,003; new rows 46,104 = KEYS_ADDED; missing 0; old rows sha moved 804,899.
- value|status moved 4,116|4,116, all in the three pitched fields, by transition equal to MB122 run2/q7-diff.out. Computed values moved 0. Census, check rows and golden as pinned. END_FP eafde500; one sha set = TREE_SHAS.
- affected-lots after: q1b, q2, q3 and q4 all 0; q8 houseplex 5 (MB122 run2/predictions.txt).
- Storage about 1,809 MiB, OVER-LINE, passes.
- V2: c3's q7 equals MB122 run2/q7.tsv key for key (q7diff.cjs --expect-zero).
- V3: the c1 to c3 diff equals q7-v3-want.json (added 46,104 with the 38 coa rows as F2; changed 4,116, pitched only).
- V1 (now a c1 refusal): only the 46,104 keys not yet on dev differ, with 0 value or status change. Any reason or flags change is traced to its commit before the pins; an untraced one goes to the grounder.
- No rerun is run on this card; the rerun-writes-0 claim rests on MB122-RECAP run 2 (1921|0|0) only.

### 5.4 Data check in the rehearsal
d1 runs on the recomputed stack. Dev c1 refuses unless REHEARSAL.pass reads datacheck=PASS, or RULED with a grounder file named.

### 5.5 Re-pin rule
Any block or keys edit after the rehearsal changes the BLOCKS digest; the dev gate then refuses and the rehearsal runs again (95 to 105 min).

### 5.6 Timings (G6; RR-1368 item 5)
- R0 15 s; p0 3 to 4 min; pf 3 min; c1 with dc-before 4 min.
- c2 70 to 75 min (measured 4,106.9 s, MB122-RECAP teststack/cap.out:13, plus VACUUM 1 to 2 min).
- c3 3 min; d1 3 min; hooks 5 min; restore and home 5 min.
- Rehearsal total 95 to 105 min, plus any suite wait. RR-1325's 65 to 75 minutes is read as the step alone.

## 6. The GO sheet (dev; RUN.md in the MB119-GO2 RUN.md form)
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

## 7. The data check (#5, #14): MB123-GO/datacheck, query text pinned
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

## 8. M2, carried from task-570 (#8)
- M2.md carries two parts. The data part: for all 1,368 lots, peak equals height_max_m less any dropped storey, wall plus allowance equals peak, and peak is not above the limit (q1b, q3, q4 all 0, ids in the lanes folder). The drawing part: the fixture pages, current to the page-table sha; M2.md states that the tool does not draw dev rows. PENDING the operator: whether this pair satisfies acceptance 8; a no means a tool card drawing dev rows, named by id, as owner.
- S4: the lane links its mobile/node_modules to ~/Buildo-wt-mcadoptgen/mobile/node_modules (the link only). TMPDIR is a fresh empty lane folder.
- Command: node scripts/analysis/report-compare.mjs run --mock <path> --sha <sha> --out docs/reports/lanes/<date>/mcdata571/compare --set subset --options o1,o3,o4 --card task-571. The mock is today small-pages-v9/report-phone-v34.html 156fcf35..., re-read at the run. The table's page-table sha must equal report-page.json at the lane tip.
- If the tool cannot be made current, M2.md says so and names the owning card by id: task-559 for the compare tool. Each open pair is ruled by the grounder or given its owner card by id, read from the board at the M2 run.

## 9. Close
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

## 10. Known failure points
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

## 11. Checklist A1 to F1 (mcadopt-standard.md section 4)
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

## 12. Station learnings
S1: section 9. Before the station the lane runs the whole src/tests/property/ folder and every reader of the Files paths (none). Result line: S1: property folder <n> passed; readers 0.
S2: section 15. No not-changed test reads a changed file; the Files paths are new records. Result: stated.
S3: C2, M2.md and compare/ are committed before the station; nothing is written while it runs.
S4: section 8, the mobile/node_modules link at the first step. Result: in M2.md.
S5: sections 5.1 and 10. The rehearsal and the dev run hold SUITE.lock; the rehearsal starts outside any two-hour station window.
S6: a station failure: read push-station/fail/, a grounder, one ruled fix, readers, station again.

## 13. M lines and acceptance map
M1: met, Known traps 15 line and section 11.
M2: applies; ADOPT.COMPARE folded (d27d3b365); section 8, two parts, pending reading.
M3: met if report-schema.mjs --check exits 0 at the lane tip; strict RS-13 not applicable (accepted = []).
M4: not applicable, no binding added or changed.
M5: mobile/src, src/lib and src/components lines 0 and 0, reported at close.
M6: owed, the seat answers as finding lines, ruled by the grounder.
M7: met, no mock page file, mock-only text or trial data.
M8: not applicable, the card draws nothing; mock behaviours stay with the drawing cards.
Acceptance: #1 sections 3 and 5; #2 5.3; #3 c3 and 3.4; #4 F8; #5 and #14 section 7; #6 3.3 and 6; #7 to #13 M1 to M7; #8 section 8.

## 14. Seat questions (pasted unchanged by the orchestrator)
Integration: the job folder, the Files line, plan-readers, and the step-validate and red-evidence gate code of section 15.
Reality check: report-schema.mjs, the page table and decl, the test-stack data read-only through pf.zsh and data-check.sql, and dev's PREFLIGHT.out as handed back by the orchestrator.

## 15. READER CHECK (node scripts/analysis/plan-readers.mjs --files "<Files line>", read-only at 64f438ff1: 0 Files paths present, importer 0, test 0, snapshot or golden 0, count or pin 0, generated output 0)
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

## 16. Timings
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

Dated note 2026-12-23 (planner, PLAN-571-v2): plan v2 folds plan review round 1 (GROUNDER-PLAN.md: 58 confirmed folded, plan-error-paths#4 rejected with no change) and RR-1368: the orchestrator alone takes one read-only pf on dev before the pins and hands back dev/PREFLIGHT.out, dev/pf-q7.tsv and dev/PREFLIGHT.sha256; the order is rehearsal, then the station and push, then the GO; a dev data-check FAIL is a HOLD.

Dated note 2026-12-23 (planner, PLAN-571-v2): timings re-read from the measured 4,106.9 s: rehearsal 95 to 105 min; dev GO to d1 about 80 to 85 min; RR-1325's 65 to 75 minutes is read as the step alone (G6).

Dated note 2026-12-23 (planner, PLAN-571-v2; PENDING the operator): class R (user_input lot_area and entered_at; coa_neighbours answer and project) is reported per field, not failed (default built); a no amends acceptance 5 by moving R into F3, followed by re-pin and re-rehearse. Acceptance 5 wording is unchanged until he answers.

Dated note 2026-12-23 (planner, PLAN-571-v2; PENDING the operator): M2 for acceptance 8 is the data part on all 1,368 dev lots plus the drawing part on fixture pages (default built); a no names a tool card that draws dev rows, by id, as owner. The compare tool owner is task-559.

Dated note 2026-12-23 (planner, PLAN-571-v2; PENDING the operator): the Roywood Dr reading (G7) stays at the built default for the rehearsal; the GO waits for his answer; a no means a board change card, then re-pin and re-rehearse.

2026-12-24 taken on the board at lane launch (lane mcdata571, worktree /Users/brettpreston_macmini/Buildo-wt-mcdata571, branch wf2/mcdata571), RR-0240

Dated note 2026-12-24 (lane mcdata571, commit 0): pre-registration: docs/reports/red-evidence/MB-123/predictions.md (every expected count of the end state and the data check, from the read-only dev preflight of 2026-12-23 20:31 and MB-122 run 2) and data-check.sql (a byte copy of the pinned MB123-GO/datacheck/data-check.sql.txt). Written before the rehearsal and before the dev run.

Dated note 2026-12-24 (lane mcdata571, commit 0b): predictions.md line 7 carries the new undo digest e374fbf7 (was 3c4c6428) after the undo.zsh suite-owner fix; nothing else in the pre-registration moves. Written before the second rehearsal.

Dated note 2026-12-23 (RR-1370, operator, verbatim: "1. yes 2, keep teh default 3.decide after dev run"): the Roywood Dr reading stays as built (the GO no longer waits on it); class R is listed with counts, not failed; the five q8 houseplex lots (slope under 0.1) are decided after the dev run, and the dev data check lists each with parcel id, address, peak, wall, span and ratio. The M2 two-part reading stays pending with its default.

Dated note 2026-12-24 (lane mcdata571; RR-1292 grounder rulings saved unchanged in the lane folder: GROUNDER-BUILD-1.md sha256 89d19428, GROUNDER-BUILD-2.md 7064aeb3, GROUNDER-HOLD-1.md bab4aa4e): build decisions D1 to D10 (D1 the rehearsal restores after c4 with undo.zsh, r-restore has no live drill; D3 the not-read class narrowed to resolved_at, INPUTS_FP efefdfcf; D2, D4 to D10 accepted, with dry tests d25 to d27 and notes in predictions.md); chk5-reader: the data check reads report records by their full row stamp; the first rehearsal's HOLD: the undo.zsh suite-owner fix (dry test d29), HOLD.txt kept renamed, commit 0b for the new undo digest, no driver change for an r-restore drill. Undo: each ruling's Undo line.

Dated note 2026-12-24 (lane mcdata571): rehearsal PASS on the test stack (second attempt 23:05 to 00:22; REHEARSAL.pass blocks da2cc51b, hooks rc 0, datacheck PASS, restore and home PASS); c3 equal to the predictions except storage 1,870.76 MiB against about 1,809 to 1,813 (OVER-LINE, passes); docs/reports/red-evidence/MB-123/rehearsal.md. The first attempt held at the restore step (undo.zsh suite owner), fixed under GROUNDER-HOLD-1.

Dated note 2026-12-24 (lane mcdata571): STATION PASS on 20d80acbf (push-station/pass/20d80acbf40b.pass, 2026-12-24T05:40Z); the output review round 1 inputs are committed: in-out-single.txt (check-lane-close.mjs --review-diff task-571, 44,533 bytes) and the TASK file, docs/reports/lanes/2026-12-24/mcdata571/.

Dated note 2026-12-24 (lane mcdata571): output review round 1: GROUNDER.md (Output-Reviewer-K9) saved through save-report, 8 findings, 4 CONFIRMED (review#1, review#2 MEDIUM; review#3, review#4 LOW), 4 REJECTED; committed before any fix.

Dated note 2026-12-24 (lane mcdata571; output review round 1 folds in the job folder, outside the repo): MB123-GO/RUN.md now gives the test-stack storage figure (about 1,871 MiB; dev's measured by c3, passes OVER-LINE), restates its status and the rehearsal section as PASS 2026-12-24 05:22Z, says r-restore has run live once only (by hand on the test stack from c1-done, PASS 00:47-00:50) and never on dev, and tells the operator to close the GO terminal after d1 (review#1, review#2, review#8 note); MB123-GO/REPORT.md restates the rehearsal as PASS (review#1). Neither file is in a pinned digest; REHEARSAL.pass stays valid (RUN.md sha256 0821844b4cc9b077, REPORT.md fd91b3349a407f3d).

Dated note 2026-12-24 (lane mcdata571): dev run on the operator's typed GO, 11:26:41 to 12:37:26: c1 to c4 PASS and d1 DATA-CHECK VERDICT PASS (F1 to F5 all 0); 851,003 rows, 46,104 new, 4,116 moved on the three pitched fields, END_FP eafde500, one run of 1,921. Storage 1,810.11 MiB, OVER-LINE (above 1650), passed under STORAGE_OVER=report (RR-1327 item 3); nothing changed for it. C2 records dev-run.md and data-check-dev.md from the run's own files (no lane dev read); id lists and m2-moved-lots.tsv in the lanes folder with sha256.

Dated note 2026-12-24 (lane mcdata571): output review round 2 (Output-Reviewer-R2, GROUNDER-2.md, 10 findings) folded once in 42a531e22 (review#9 MEDIUM, review#10 LOW), FIX-CHECK.md signed by the reviewer; outcomes checked; card finished before the station; the close follows the station.

Dated note 2026-12-24 (lane mcdata571): the orchestrator named board commit ac9cc36b1, merged in 7d9f5b80b (no conflict; no covered path); STATION PASS 7d9f5b80b (2026-12-24T18:13:50Z); outcomes checked (6 ids); closing BUILT.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Built (lane mcdata571, MB-123): the one recompute of parcel_maxbld_scenarios on the 1,921 stored lots at the board head be99f371b, rehearsed on the test stack (REHEARSAL.pass blocks da2cc51b, hooks rc 0, data check PASS, the r-restore drill PASS) and run on dev on the operator's typed GO (RR-1367), 2026-12-24 11:26:41 to 12:37:26: c1 to c4 PASS, d1 DATA-CHECK VERDICT PASS (F1 to F5 0).

Work commits: C0 6417f7687, C0b 935904146, C1 20d80acbf, C2 d417c4fb1 (dev-run.md, data-check-dev.md); review records 6ce063939, 4c80c268c, 77f2fd75a, 44d36da27, e9266acfc; folds f3b14431a, ece886a5f (round 1), 42a531e22 (round 2).
Dev (#3): 851,003 rows, 443 a lot, 46,104 new, 4,116 moved on the three pitched fields only, computed values moved 0; one run of 1,921 (run 4460); one sha set 8a27a113 / 01ddcbb8 / b11a9d1a on all rows; END_FP eafde500; 1,368 houseplex lots plus 2 detached house and 2 suite house moved not_evaluated to computed as predicted (m2-moved-lots.tsv).
Storage (#4): sum 1810.11 MiB (scenarios, population and Layer 2; the street index 3.49 apart), OVER-LINE (above 1650), STORAGE_OVER=report: reported and passed under RR-1327 item 3; nothing changed for it.
Data check (#5, #14): F1 to F5 0; the 6 predicted moves only; 23 H pairs on 0 lots each with its owner; class R listed; #14 table 1,361 + 4 + 7 RM lots all OK, stale row 0, Layer 2 gap 0; DC10 listed; q18 0|0 (data-check-dev.md).
M2 (#8): data part met (q1b, q3, q4 = 0 on every lot, m2-counts.out); drawing part NOT run on this card: no ADOPT.COMPARE evidence current to the page-table sha, owner task-559, PENDING the operator per plan section 8 (default: data part plus a fixture-page run; a no means a tool card drawing dev rows).
M3 (#9): report-schema.mjs --check current; RS-13 WARN (12), strict not applicable. M4 (#10): n/a. M5 (#11): mobile/src +0 -0, src/lib +0 -0, src/components +0 -0. M6 (#12): the integration and reality-check seat answers in docs/reports/reviews/task-571, ruled in GROUNDER-PLAN.md. M7 (#13): no mock page file, mock-only text or trial data in the diff.
GO window (#6): the operator typed the GO line himself; the job held SUITE.lock from c1 to the end of d1.
Red then green (DoD #2): not applicable, records only (no test or code changed); the job's dry tests d00 to d29 63/63 in the job folder.
Plan review round line: plan round 1 (GROUNDER-PLAN.md, TRIAGE-PLAN.md); output review round 1 (Output-Reviewer-K9, GROUNDER.md, 8 findings: 2 MEDIUM and 2 LOW fixed, 4 rejected) and round 2 (Output-Reviewer-R2 on in-out-single-2.txt, GROUNDER-2.md, 10 findings: review#9 MEDIUM and review#10 LOW fixed in 42a531e22, confirmed by FIX-CHECK.md; 1 dropped).
Size: 62,939 bytes (check-lane-close --review-diff at the close), above the expected 45,000 to 50,000, under the 70,000 high and the 80,000 stop.
Pending for the orchestrator: the q8 lots decision (RR-1370 item 3); the M2 drawing part reading; RUN.md line 3 stale (outside the repo). r-restore never ran on dev and r-release never ran live.

Station: PASS 20d80acbf; refused at b8c4ac28a (origin tip ac9cc36b1 not in HEAD, nothing ran); the orchestrator named board commit ac9cc36b1, merged in 7d9f5b80b (Spec 137 section 7.4, no covered path); PASS 7d9f5b80b (STATION.pass in the lane folder).

Review round 2: 6 fixed, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/lanes/2026-12-24/mcdata571/GROUNDER.md; triage docs/reports/lanes/2026-12-24/mcdata571/TRIAGE.md
review#1 MED fixed ece886a
review#2 MED fixed f3b1443
review#9 MED fixed 42a531e
<!-- SECTION:FINAL_SUMMARY:END -->
