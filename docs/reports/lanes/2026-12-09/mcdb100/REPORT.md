# REPORT · lane mcdb100 · task-100 (6c.9, J6) · step 1: the MB42-342 job files

Status line (Spec 137 rule 3): mcdb100 lane · 6c.9 Rehearse J6: rehearsal PASS on the test stack 2026-12-09T18:39:33Z (pin dfea56381, digest 03f73ab4cfb5); output review round 1 ruled by the separate grounder Sonnet-Out-G100 (GROUNDER.md); CONFIRMED findings folded in the records; acceptance #4 (the exact G-STOR figure) pending the operator; not closed.

(Sections below up to "Fix after the c1 refusal" are the step 1 report of 2026-12-09, kept as written.)

## What was written (files only; no database, no job tree, no worktree, no git write)
Folder: ~/Buildo-scratch/lanes-20261209/mcdb100/MB42-342 (inside the lane write scope; the orchestrator places it at ~/Buildo-scratch/dbjobs/MB42-342).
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
- Pin record (grounder Sonnet-Out-G100: out-compliance-inc-6c#2, out-compliance-ms-6c#4, out-compliance-plan-protocol#3, LOW). Replaces the stale sentence "No station pass file exists yet for 15af5a2b7 (push-station/pass lists 282a58d58 only): the pin stays @PIN@." The pin is dfea5638149cbc996566c1c876f547a8cbdc05ab: its station pass is ~/Buildo-scratch/push-station/pass/dfea5638149cbc996566c1c876f547a8cbdc05ab.pass (RESULT PASS, at 2026-12-09T18:38:31Z), and dfea56381 changes the parcelOwnerInputs blocks of src/lib/db/generated/schema.ts and relations.ts, a J6-covered path of card step 2, which is why the pin moved from 15af5a2b7 after the DIFFERENT compare (route-j342b-schemacmp.txt). No re-pin is needed.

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

## Seat reads before the rehearsal (card step 3; acceptance #3)
- IDEMPOTENCY-LENS.md (separate seat Sonnet-Seat-IDEM342; sha256 7bdaa7491e2b…, in ~/Buildo-scratch/dbjobs/MB42-342/, cited by sha256 only: it carries the home path): 21 findings, 0 CRITICAL, 0 HIGH, 3 MED, 10 LOW, 8 NIT.
- GROUNDER-LENS.md (separate grounder Sonnet-Rule-J342; sha256 21c7c69c4886…, copied byte-equal into this folder): "0 FIX NOW"; IDEM#6 MED lowered to NIT; IDEM#3 and IDEM#7 MED lowered to LOW and DEFERRED as RUN.md lines (both lines are in RUN.md: the r-restore lock line and the parcels and auth.users lock update); IDEM#9 DEFER (the orchestrator fills RUN.md); "REHEARSAL: MAY RUN".
- IDEMPOTENCY-LENS-2.md (sha256 2753d716d51d…; after the c1 cast fix): "DELTA: CASTS ONLY", 0 CRITICAL, 0 HIGH, 2 LOW, 5 NIT.
- IDEMPOTENCY-LENS-3.md (sha256 535d431ddacc…; after the re-pin to dfea56381, route ~/Buildo-scratch/lanes-20261209/plan100/route-j342b-schemacmp.txt): "DELTA: GENERATED BLOCKS AND PIN ONLY". Two findings of weight; IDEM3#2 is ruled by the separate grounder Sonnet-Out-G100 (GROUNDER.md, out-compliance-inc-6c#1, out-compliance-ms-6c#1, out-compliance-plan-protocol#2):
  - IDEM3#2, seat severity HIGH, lowered to NIT by the grounder. The ruling, quoted from GROUNDER.md (out-compliance-plan-protocol#2): "Ruling on IDEM3#2: it is an environment hold, not a block defect. The SUITE.lock hold of 13:27 local ended before the rehearsal (station pass 18:38:31Z, c1 at 13:38:44 local), and rehearse.zsh:34 refuses while the lock exists. It needs no fix, and no re-pin follows, because the blocks and the pin are byte-equal to what LENS-3 read. Lowered from HIGH to NIT." Local is UTC minus 5.
  - IDEM3#1 MED UNVERIFIED: a fresh introspect could reorder the block. Rehearsal 3 settled it: schema_block=equal, relations_block=equal.

## Rehearsal on the test stack: PASS (the orchestrator, third attempt, 2026-12-09T18:39:33Z)
- Attempt 1 (rehearse-1.out): refused at c1 by the state fingerprint (text || "char"); fixed by casts in gen/ (lane commit d87a6dfb2), rebuilt as digest cc01ea6d7f9c.
- Attempt 2 (rehearse.out): every leg rc 0, schema compare DIFFERENT (job stop, moved aside to teststack/aborted-20261209t132003); re-pinned to dfea5638149cbc996566c1c876f547a8cbdc05ab on wf2/mcengine97 (route-j342b-schemacmp.txt), rebuilt as digest 03f73ab4cfb5 (build342-3.out: "MB42-342 digest 03f73ab4cfb5"; migration blob 2cfaeb837729, sha256 6e09fe5db34c…).
- Attempt 3 (rehearse3.out, sha256 09d4454cddeb…): PASS. From REHEARSAL.pass (sha256 fcf86a83374b…; cited by sha256 only, it carries the home path): target 127.0.0.1:55322; blocks_sha256 03f73ab4cfb5…; hooks_rc=0; restore=PASS fingerprint_equal_c1=yes; t3=rc=0 passed=6 skipped=0; dbtests_rc=0; schema_block=equal; relations_block=equal (both block hashes equal pin to new: schema cfcc55038019…, relations a16d53ff1e6e…; raw diffs empty).
  - c1 PASS (copies: ledger 324, grants 1820); c2 PASS (342 applied, mig_recorded 1); c3 PASS (snap fields 2-6 equal, the new table holds 0 rows).
  - Size leg PASS: lot 1, five entries in one rolled-back transaction; heap, indexes, total bytes before 0, 32768, 40960; after 8192, 57344, 73728; delta 8192, 24576, 32768; rows after 0 (rehearsal-sizeleg.txt, rehearsal-sizeleg.console, copied byte-equal).
  - Hooks: generate rc 0; schemacmp equal and equal; step-validate --staged rc 0 (rehearsal-hooks-stepvalidate.log); gate.mjs --ci --base cbfee7ba1 rc 0, "GATE OK" (rehearsal-hooks-gate-ci.log); T3 alone rc 0, 6 passed (want 6), no summary line naming skipped or todo; T2 and the other DB tests rc 0.
  - r-restore rc 0: fingerprint equal to c1; the attempt moved aside to teststack/aborted-20261209t133933; dblock released.
- Cited by sha256 only, in ~/Buildo-scratch/dbjobs/MB42-342/teststack/: timings.txt 5625a452bb45…, schema-block.cmp db72beaafe8c…, hooks-t3.log 86211ceff731…. Copied byte-equal into this folder: RUN.md (618a14c9b4b4…), GROUNDER-LENS.md, rehearsal-sizeleg.txt (b284e5b83d74…), rehearsal-sizeleg.console (2d5c44639f78…), rehearsal-hooks-gate-ci.log (1a6742c44cb1…), rehearsal-hooks-stepvalidate.log (8d4c1bcb8e89…).

## After the rehearsal: the test stack now HOLDS 342 (RR-1089, 2026-12-11)
- RR-1089 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5910; operator, verbatim: "yes"): for the operator's phone walk the orchestrator applied 342 on the local test database with the job's own blocks c1, c2, c3, c4 and left it in place, no restore, 2026-12-11 09:21 local (~/Buildo-scratch/lanes-20261211/walk/apply-342.out, sha256 32e36e0d8f4d…: c1, c2, c3, c4 PASS, "APPLIED AND KEPT").
- So the test stack now holds the table parcel_owner_inputs and the 342 ledger row. The files teststack/c1.console to c4.console, c1-snap.out, c3-snap.out, c2-mig.out and job.log in the job folder are now those of this kept apply (dated 2026-12-11), not of the rehearsal. The rehearsal's own records are REHEARSAL.pass, rehearse3.out and teststack/aborted-20261209t133933.
- A re-rehearsal of 342 on the test stack needs the table dropped first (r-restore, whose guard refuses if the table holds a row), else c1 refuses (table_absent; the 342 ledger row).
- The live job-folder RUN.md (~/Buildo-scratch/dbjobs/MB42-342/RUN.md) carries that line in its section "State of the test stack since 2026-12-11 (orchestrator note; RR-1089)"; the lane copy of RUN.md here predates it by design (grounder Sonnet-Out-G100, out-compliance-plan-protocol#4).
- Seen in RUN.md:62, for the record only (not this card): the dev run of 342 (task-163, RR-1031) ran on 2026-12-09 14:39:54 local (UTC minus 5; 19:39:54Z), after the rehearsal, which ran 13:38:44 to 13:39:33 local (UTC minus 5; REHEARSAL.pass 18:39:33Z) (grounder Sonnet-Out-G100, out-compliance-inc-6c#4).

## Card steps and acceptance (evidence)
1. Job files written, files only: DONE (gen/ hashes above; commits 77815d4e6, ce62edfde, d87a6dfb2).
2. Pin: DONE. 15af5a2b7 first, re-pinned to dfea56381 after the DIFFERENT compare; digest 03f73ab4cfb5 (build342-3.out).
3. Separate seat before the rehearsal, grounder, no CRITICAL or HIGH in the blocks: DONE for IDEMPOTENCY-LENS.md (ruled by GROUNDER-LENS.md) and LENS-2. LENS-3's IDEM3#2: ruled by the separate grounder Sonnet-Out-G100 an environment hold, not a block defect, no fix, no re-pin, lowered from HIGH to NIT (above).
4. Rehearsal recorded: DONE (above).
- Acceptance #1 (ran end to end on the test stack first): REHEARSAL.pass rehearsed_at 2026-12-09T18:39:33Z, every leg rc 0, before the dev run.
- Acceptance #2 (real hooks on the captures, rc 0): hooks_rc=0; step-validate --staged rc 0; gate --ci rc 0; T3 6 of 6 with 0 skipped; DB tests rc 0.
- Acceptance #3 (Idempotency lens ran on the job): IDEMPOTENCY-LENS.md, -2, -3; GROUNDER-LENS.md.
- Acceptance #4 (exact G-STOR plus a measured test write): NOT ticked; the exact G-STOR figure is pending the operator (grounder Sonnet-Out-G100, CONFLICT MED: out-compliance-inc-6c#3, out-compliance-ms-6c#2, out-compliance-plan-protocol#1). The plan grounding F3 (~/Buildo-scratch/lanes-20261209/plan100/GROUNDER-PLAN-100-handback.txt:10) is a grounder finding, not an operator waiver, and RR-0743 covers task-142 only. Recorded meanwhile (measured, not G-STOR): the rolled-back write of five entries on one lot, delta heap 8192, indexes 24576, total 32768 bytes; the empty-table before-state heap 0, indexes 32768, total 40960 bytes. The question to the operator (asked by the orchestrator): is the measured rolled-back write enough for acceptance #4, with no exact G-STOR figure, as ruled for task-142? Grounder recommendation: yes. On a no, the orchestrator produces the exact figure on the final tree and the lane records it.

## Still owed
- The operator: the acceptance #4 answer (the exact G-STOR figure, above); then the lane writes the ruling id in TRIAGE.md for the three CONFLICT ids and closes.
- The board merge before the close, on the route the orchestrator names.
- task-163 (dev) is not this card.
