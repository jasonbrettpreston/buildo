# REPORT · lane mcdb100 · task-100 (6c.9, J6) · step 1: the MB42-342 job files

Status line (Spec 137 rule 3): mcdb100 lane · 6c.9 Rehearse J6: job files written in gen/, syntax-checked, NOT BUILT, NOT PINNED, NOT REHEARSED.

## What was written (files only; no database, no job tree, no worktree, no git write)
Folder: /Users/brettpreston_macmini/Buildo-scratch/lanes-20261209/mcdb100/MB42-342 (inside the lane write scope; the orchestrator places it at ~/Buildo-scratch/dbjobs/MB42-342).
- gen/j342.zsh 9ab83483f6e0 — job constants; PIN=@PIN@, BRANCH=wf2/mcengine97, MIG_BLOB=@BLOB@, MIG_SHA=@SHA@; NEED_APPLIED 011 305 316; PRE 5, POST 11, BK 2; job_c1_extra (dev: 10 GiB); job_c3_extra (snap fields 2-6); T3 alone, T2 in DBTESTS; GENSCHEMA=1.
- gen/snap342.sql be6968b8db62 — 6-field fingerprint.
- gen/restore342.sql ca0d2077e453 — guarded: refuses if the table holds a row; DROP TABLE IF EXISTS; ledger DELETE.
- gen/sizeleg.zsh 0cbea67e1600 — test stack only, step verified only, one rolled-back write of five entries, sizes recorded.
- gen/schemacmp.zsh 6d73937e7d01 — equal / op_labels_only pass; DIFFERENT exit 1; NOBLOCK exit 3 (never a pass).
- gen/rehearse.zsh fc074876eb3b — REHEARSAL.pass also carries block_sha256= (both hashes per block), schema_block_cmp= and the raw diff as raw_diff: lines; c1, c2, c3, sizeleg, hooks (introspect, schemacmp, step-validate --staged, gate --ci, T3 alone with count check, T2), r-restore, REHEARSAL.pass last.
- gen/build342.zsh 36f88e1b7a0a — resolves @PIN@ from the job tree HEAD, @BLOB@ and @SHA@ from its migration; refuses unless the HEAD is on wf2/mcengine97.
- gen/make-job-tree-342.sh 3ed68d1b8217 — the job-tree command file (make-job-tree-343.sh form, DRY=1, job tree only); refuses while PIN=@PIN@.
- gen/RUN.md f116ce545fc9 — adds the F4 cause (bare BEGIN, no lock_timeout, the parcels FK lock) and the op_labels_only conditions; states the G-STOR line, the no-parcels-pipeline-on-dev-during-c2 line, the keep-the-branch line, the re-pin rule.
- dry/run-dry.zsh a0e8d496a5c7 — the dry tests, written, NOT RUN; now also: no placeholder left in any built file at the scratch pin (d02a), block hashes printed (d10g), a trailing space is DIFFERENT (d10h), pin a commit and both tree paths absent (d12d), job tree only (d12e).

## Checks made by the lane
- zsh -n on the five zsh files and run-dry.zsh: rc 0 each; bash -n on make-job-tree-342.sh: rc 0. No CR byte in any gen/ file.
- The POST checks want equals the nine check() lines of task-97's hand-written block at 15af5a2b7 under the CHECK ((text)) mapping (node, static read): 9 checks, equal=true.
- Migration 342 at 15af5a2b7: blob 2cfaeb837729, sha256 6e09fe5db34c, no CR; 011, 305, 316 and 342 present; T3 and T2 present (git show, git cat-file).
- No station pass file exists yet for 15af5a2b7 (push-station/pass lists 282a58d58 only): the pin stays @PIN@.

## UNVERIFIED
- Re-checked 2026-12-09 against the grounder's real ruling (GROUNDER-PLAN-100-handback.txt, Sonnet-Rule-DB529): F3 to F6, the pin rule, the op_labels_only conditions and the job-tree form; three files fixed (schemacmp.zsh, rehearse.zsh, RUN.md) and the dry tests extended.
- The POST column defaults, FK, PK and index texts are derived (Postgres deparse, the j341 form), not seen live; a miss is re-pinned from the rehearsal log.
- schemacmp's block extraction and the dry tests were not run (syntax only).
- The test runner's summary line form used for the T3 count is read from the precedent logs, not from a run of T3.
- The reading that the rolled-back size leg meets AC #4 is the plan's and the brief's, not a ruling the lane checked.

## Fix after the c1 refusal (2026-12-09 13:15, the state fingerprint)
- Cause: snap342.sql line 5 concatenated pg_class.relkind, a "char" column, uncast; Postgres refuses text || "char" as ambiguous (the j341 tgenabled lesson). No MB94-343 or MF124-341 SQL concatenates relkind.
- Fixed: snap342.sql:5 c.relkind -> c.relkind::text. Same class, cast for safety (no refusal seen): j342.zsh:26 numeric_precision and numeric_scale ::text; sizeleg.zsh:41 the three sizes ::text and :47 count(*)::text. restore342.sql has no concatenation.
- New sha256: snap342.sql 12919112eb35, j342.zsh c5fd29a45d73, sizeleg.zsh fbd8713c19c4, dry/run-dry.zsh e982ebc75836. Predicted digest cc01ea6d7f9c (built job.zsh 3b29588c705f).
- Why the dry run missed it: the dry tests connect to no database, so no SQL is ever parsed. New static check d13 flags a "char" catalog column concatenated without ::text; it flags the old line 5 and passes the fixed files. Only a Postgres parse catches the whole class.
- Dry tests re-run on the lane copy: 48 PASS, 1 FAIL (d12d: the job tree now exists, expected after the operator made it), d06 not run, d12b info.
