# mcdb529 · task-529 step 1 · MB94-343 job files (build only; no database touched)

Lane mcdb529, 2026-12-09. PLAN-529-v2 section 4 step 1, sections 2 and 3, with the route ruling's corrections (~/Buildo-scratch/lanes-20261209/plan529/route-db529.txt). Files only: no database connection, no lock read or written, no worktree made, nothing written in _gen/ or _common/, no block run with a GO, rehearse.zsh not run (one dry refusal with JOB_TARGET=dev, line 1).

## Files written (~/Buildo-scratch/dbjobs/MB94-343/gen/), sha256
- j343.zsh        7f1260d569f71fedf02412119f24f595194a8e374dbc72067fdc5f4279d0ce8d  (to _gen/j343.zsh)
- snap343.sql     634ccb1d971934cab8d62071d77fb908570e77a805148f86da58e7da0af2e194  (to _gen/snap343.sql)
- restore343.sql  c9d3942b30d4bf35e23b7de65733f254a167ffe83db57afb4beb8bf3217a7cd2  (to _gen/restore343.sql)
- costleg.zsh     9edba6c37895e454a44a8b20abcffa51df0fd05619860c42bdc2b651c0a46705  (build343 copies it to blocks/costleg.zsh)
- costback.sql    e2b93b05df43cba06cbcd7e2f9aed637ea5760dded015b8afde67ecf0c98e5bc  (build343 copies it to blocks/costback.sql.txt)
- rehearse.zsh    45f7184a31d11a329bf06031a03503376a54bb2578bb510d8b44c4209321321c  (build343 copies it to MB94-343/rehearse.zsh)
- build343.zsh    895cfdd3cec2159276fad321df78979d046b66ca880912da991e9faf6e92dd58  (the orchestrator copies it to MB94-343/build343.zsh)
- RUN.md (draft, status NOT BUILT) c650a488d54ab2dd9f2d53a9f9249834fd335e8567ca07e648d6c5a28cdcabd3
- dry/run-dry.zsh 18f638c4b9de4ef0cdd381e0c06217f6f23993a2c3b8a63b9788fc3ebbb3d893; outputs dry/out/ (SUMMARY.txt); sandbox dry/sbx, fake home dry/fakehome
- task.json, START.snapshot.json (taken at start, empty folder)

## Values derived at the pin c9fbc07ea163e4a2457ab5085a713f0187af3201
- Migration 343: blob 42ae17b3eb41715f0e7ac22851e89e68cd8595e5, sha256 255b428140965c22905268df5e491c18b0fda252d7749a96fc69f073f1436829 (equal to the plan); 16 rows at :22-37; pin is an ancestor of wf2/board (merge-base --is-ancestor).
- The 16 ids, the new_rows string (id=archetype|base_confidence|NULL) and the 21-id list derived by node from the migration text, byte order (collate "C"); one list in j343, snap343 (x3) and restore343 (IN, guard tuples, DELETE): dry d10.
- NEED_APPLIED "205 248 298 316 317": one file per prefix at the pin.
- Trigger list on parcels, from every CREATE TRIGGER ... ON parcels in migrations/ at the pin: trg_parcels_abutments_invalidation (255_parcel_abutments.sql:84-85, AFTER UPDATE OF geom) and trg_parcels_geom_invalidation (242_parcels_geom_invalidation_trigger.sql:45-46, BEFORE UPDATE OF geom, geometry). 245:89 and 249:111 are comments; no DROP without a re-CREATE. Both are column-scoped to geom/geometry, so neither fires on the 16 cost columns. costleg pre refuses if the live list differs or any UPDATE trigger names one of the 16 columns or no column.
- No REFERENCES pipeline_runs in migrations/ at the pin; costleg pre also checks pg_constraint live.
- migrate.js and migrate-select.js do not write pipeline_runs (git grep, 0 hits): the leg's run-count check is not disturbed by c2.
- The cost step writes parcel_cost_menu + 15 scalars (descriptor outputs.writes[0], the 16 guard columns; writes[1] NULLs the same 16) and one pipeline_runs row with pipeline = compute_parcel_cost_estimates (ledger.js:227); status values include completed_with_warnings (ledger.js:29-40).
- Before-image files: new timestamped files under docs/reports/golden/compute_parcel_cost_estimates/before-image/ (write.js:1968); the tracked older files there are not rewritten; .gitignore:120 ignores the new ones (dry d11).

## Dry tests (executed: 44 PASS, 0 FAIL; 1 NOT RUN) dry/out/SUMMARY.txt
Executed, all in a sandbox built the build343 way with HOME set to a fake home that has no env file and no lock folder (a connection is impossible by construction):
- every common block (c1 c2 c3 c4 r-release r-restore) refuses without the GO, rc 2, on teststack and on dev (d03, 12 runs);
- costleg refuses with JOB_TARGET=dev (pre, post, back), with no target, with a bad mode (d04); on the test stack without the job's lock held, i.e. outside its marker step (pre, post, back) (d05); nothing written (d05b);
- rehearse.zsh refuses JOB_TARGET=dev (d07); the rehearsal gate refuses the dev target with no REHEARSAL.pass (d08);
- no placeholder is left in the resolved restore (r-restore's sed) or back-out SQL (costleg's sed, with 2, 1 and 0 run ids), and costback guards all 16 columns (d09);
- tree_ok's status test (common.zsh:71) is unchanged by an ignored before-image file in a git tree with the pin's .gitignore (the lane worktree; probe removed) (d11);
- syntax (zsh -n) of every zsh file; job.zsh sources with the common form's array shapes (d01, d02).
Only read, NOT RUN: d06, costleg with the job's lock held at a wrong step (needs a HELD folder with owner and step files; the lane writes no lock file). The rule sits in costleg.zsh before the GO check: CL_WANT pre=c1-done, post=verified, back=c1-done..verified; pre and post refuse when a STOP is set.

## rehearse.zsh against MF124-341/rehearse.zsh (= _common/rehearse.zsh): dry/out/d12-rehearse.diff (28 lines out, 70 in)
- header rewritten (order, failure paths, rehearse2.out);
- the BLOCKS.sha256 check moved before `source job.zsh`; LOCKD and SUITEL names;
- I340#2: `cd $WT` before any node call; I340#7: REHEARSAL.pass removed with REHEARSAL.fail at start; I340#1: busy_before (a running suite always waits; SUITE.lock only before c1) inside run_block;
- the c1/c2/c3 loop replaced by run_block calls: c1, costleg pre, c2, c3, costleg post, costleg back; recover(): costleg back first, then the block HELD/STOP names (r-release or r-restore only), else stop with the lock kept;
- the job tree must be clean after the two cost runs (MB119-GO2:51 form), new before-image file names recorded; acr_md5 read from c3-snap before r-restore moves it;
- r-restore through run_block, its failure reported on its own; the final gate adds the tree check;
- REHEARSAL.pass adds cost_A, cost_B, backout, acr_md5, rehearse_sha256.

## Built differently from the plan's text (for the seat and the orchestrator)
1. Size gate: the plan's pg_column_size sum is computed and recorded, and so is the text length of the rows in the copy; the gate uses the larger (the copy file is text; jsonb is stored compressed). Stricter, not looser.
2. The 16-column md5 is md5 of the per-row md5s in id order: one string_agg of whole rows over about 437,279 menus may pass Postgres's 1 GB text limit (UNVERIFIED size).
3. costleg reads the lock owner and step before its GO check (file reads only), so the refusals are provable with no GO; the claim is night_start's form without its marker rule so back can run after a STOP; it never writes HELD/step; a failure in pre names r-release, in post r-restore, in back report.
4. Run gates are the plan's (exit 0; exactly one new run row; no unknown-id line) plus: no other pipeline's row above the baseline, and no advisory_lock_held_elsewhere line (the MB119-GO2 c2 form). The run status is recorded, not gated.
5. Run B: WARN 0 is read from the menus (the four reasons that count gfa_computed_cost_missing, parcel-cost.js:531-555); the audit row is also read from records_meta.audit_table.rows and, when it holds a number, must be 0.
6. recover() runs costleg back also when no STOP names r-release/r-restore (a refusal of c2, for example), so the cost columns are never left rewritten; it then stops with the lock kept. A c2 stop before its apply names r-release (c2.zsh:15,20), which recover runs; the plan wrote r-restore for every failure from c2 on.
7. costback.sql: lock_timeout 5s (the repo migrations' form); a guard that the copy's ids are exactly the parcels ids before the UPDATE.
8. N16 uses the step's population (compute-parcel-cost-estimates.js:194-198) with product_scope_max_existing_gfa_sqm read from logic_variables, 750 if absent; recorded only.
9. A live tree-clean check after the two runs is part of the final gate, besides the dry test.

## Orchestrator next (not run by the lane)
1. Job tree (git step): git -C ~/Buildo worktree add --detach ~/Buildo-wt-dbj-343 c9fbc07ea163e4a2457ab5085a713f0187af3201; link ~/Buildo/node_modules and ~/Buildo/mobile/node_modules into it.
2. cp ~/Buildo-scratch/dbjobs/MB94-343/gen/{j343.zsh,snap343.sql,restore343.sql} ~/Buildo-scratch/dbjobs/_gen/
3. cp ~/Buildo-scratch/dbjobs/MB94-343/gen/build343.zsh ~/Buildo-scratch/dbjobs/MB94-343/build343.zsh && zsh -f ~/Buildo-scratch/dbjobs/MB94-343/build343.zsh   (expect blocks/job.zsh MIG_BLOB=42ae17b3eb41..., MIG_SHA=255b4281...; BLOCKS.sha256 lists 15 files including costleg.zsh and costback.sql.txt)
4. cp gen/RUN.md RUN.md and fill the digest; the separate seat reads the pinned blocks (IDEMPOTENCY-LENS.md); then the rehearsal per RUN.md after MB42-RECAP c4 and the operator's word.

## Notes and UNVERIFIED
- UNVERIFIED (no database read): the test-stack values (13 plain lines, 7 archetypes, parcels size, copy size, N16, live triggers); c1 and costleg pre check them before any write.
- The gate's ci check runs over merge-base(PIN, origin/wf1/mb-rulings)..PIN, the whole unpushed board range: a failure on commits that are not this job's goes to the operator (the MB119-GO2 message, kept).
- r-release and r-restore move run/ aside with bk-pcost.copy in it (likely hundreds of MB to a few GB): free it by hand after a PASS.
- The lane's worktree holds the uncommitted docs/reports/reviews/task-529/context-r1.md; the brief says commit it with the work, the hand-back limits the lane's commit to the report folder: left uncommitted for the orchestrator's call.

## Round 2: the seat's read, the grounder's ruling, three fixes (2026-12-09)
- The separate seat's read IDEMPOTENCY-LENS.md (sha256 47fc05e05528…, digest bdeaf56e7594): 1 HIGH, 4 MED, 5 LOW, 2 NIT. The grounder's ruling GROUNDER-LENS.md (sha256 f3d9941499ec…): F1, F3, F4 FIX NOW; F2, F5 RUN.md lines; F6 to F12 no action. Both copied byte-equal into this folder.
- The lane's fixes, in gen/ only: costleg.zsh:88 a leftover-files stop names report (F1); costleg.zsh:130 post stops when run/costleg-rids.txt already holds two ids (F4); costback.sql:7 `IF n <> @@NRUNS@@ AND n <> 0` (F3); RUN.md the F2 and F5 lines (in gen/RUN.md and the job folder's RUN.md). gen/costleg.zsh sha256 7cb8cf9ab0b5…, gen/costback.sql c581d59f644c….
- Round 2 dry tests (dry/run-dry-r2.zsh): 12 PASS, 0 FAIL, 1 NOT RUN (executing costback twice needs a database); DRY-SUMMARY-R2.txt. Round 1 re-run: 44 PASS, 0 FAIL, 1 NOT RUN.
- The orchestrator rebuilt and re-pinned: blocks digest 4320e8c1d8f2. The seat's re-read IDEMPOTENCY-LENS-2.md (sha256 bfaadb0f4270…): 0 CRITICAL, 0 HIGH open; one new LOW, N1 (rehearse.zsh does not remove an old teststack/costleg-back.txt at start, so the F2 RUN.md check could read an earlier attempt's backout=PASS). N1 did not apply to this first attempt; it is OPEN for the grounder.

## Rehearsal on the test stack: PASS (the orchestrator, first attempt, 2026-12-09T16:16:05Z)
The cost leg ran on the operator's word RR-1016 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5396-5400): "1 y ...", Ruled: group 1 yes (the rehearsal may rewrite the cost columns on the test stack twice and put them back); the heading, his verbatim line and the Ruled line are copied exactly into RUN.md.
- Locks before the run: rehearse.zsh lines 29-30 refuse while the test-stack dblock folder is not empty or SUITE.lock is held, and the rehearsal ran to PASS, so both were free when it started.
- MB42-RECAP released them first: its teststack/job.log lines 1284-1287 read SUITE.lock released, step release, dblock released.
Copied byte-equal into this folder: REHEARSAL.pass (sha256 f8c1ed26af3e…), RUN.md (3a4369c3c217…), and from teststack/ as rehearsal-*: timings.txt (f79184bd61e2…), costleg-A.txt (78dc73072548…), costleg-B.txt (bb17af933aa8…), costleg-back.txt (f390ad1e14f9…), cost-A.out (9f33fd68bf1d…), cost-B.out (8d04b7ce088c…), hooks-gate-ci.log (1f263032ee58…). Cited by sha256 only (they carry the home path or are large), in ~/Buildo-scratch/dbjobs/MB94-343/: rehearse.out d8a05e51bb44…, teststack/job.log 3357f8fd5161…, teststack/costleg-pre.txt 2cac4cbc1ddd…, teststack/hooks-stepvalidate.log c1dfb9c63db9…, teststack/hooks-dbtests.log 9990a3707cea…, teststack/r-restore.console 05f6c1f2a731…, teststack/c2-mig.out 40b060350f23…, blocks/BLOCKS.sha256 4320e8c1d8f2….
- c1 PASS: preconditions, copies plc 18 (13 plain + 5 old scenario lines) and acr 13.
- costleg pre PASS: triggers as pinned, no foreign key onto pipeline_runs; copy 496,536 rows (sha256 34fad94073e0…), estimate 834,014,291 bytes (text), need 4,649,526,521, free 31,683,260,416; md5 of the 16 columns cd20450944e1…; PR0 4474, runs 4432. Run A: rc 0, run 4475 completed_with_warnings, no unknown-id halt; no_rate_line on the 16 = 18637, scenario WARN (menus) 18637, audit row 18637, N16 18637 (recorded, not gated).
- c2 PASS: 343 applied, ledger row recorded once. c3 PASS: parcel_cost_lines 34 = c1 18 + 16, the 16 exact rows, the 21 ids as a list, no renovation_basement_new row, checksum = pinned sha256, every other row, ledger row and archetype_cost_rates unchanged (rates md5 c0ae5aed74d8…).
- costleg post PASS: run B rc 0, run 4476 completed_with_warnings, no_rate_line on the 16 = 0, scenario WARN 0 (menus and audit row), lots with all 21 keys 1893.
- costleg back PASS: the 16 cost columns equal pre (md5 cd20450944e1…), runs 4475 and 4476 deleted, pipeline_runs back at 4432.
- How exact the put-back is: one md5_16 construction (costleg.zsh line 57, md5 of the per-row md5s in id order) gives both the pre value and the back value (compared at lines 155-158), and costback.sql.txt lines 23-28 compare directly that the copy's row count equals the parcels count with no copy id missing, while lines 6-14 check the run ids exactly.
- Job tree clean after the two runs; two new ignored before-image files (.gitignore:120).
- Hooks rc 0: step-validate --staged rc 0; gate.mjs --ci --base cbfee7ba1 rc 0; the three live-DB test files on a throw-away container: 3 files, 79 tests passed.
- r-restore PASS: the DOWN deleted the 16 ids and the 343 ledger row; fingerprint byte-equal to c1; locks released.

## Card steps (Description, "Steps, in order"; the card has no Acceptance Criteria or Definition of Done items)
1. Job files written, files only: DONE (gen/ hashes above; commits 923fcebb0, 9b58901ca).
2. Separate Sonnet seat before the rehearsal, CRITICAL or HIGH fixed and re-pinned: DONE (IDEMPOTENCY-LENS.md, GROUNDER-LENS.md, fixes, re-pin 4320e8c1d8f2, IDEMPOTENCY-LENS-2.md 0 CRITICAL, 0 HIGH).
3. Rehearsal in the card's order with every named check: DONE (REHEARSAL.pass, rehearse.out). The operator's word on the cost leg: RR-1016 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5396-5400; group 1 yes), copied into RUN.md.

## Still owed
- The output review of this card (compliance lens on the plan-protocol list), the separate grounder's GROUNDER.md, then the close. N1 (LOW) is open for that grounder.
- task-530 (dev, the operator's typed GO) is not this card.
- N1 (LOW, IDEMPOTENCY-LENS-2.md): rehearse.zsh line 35 does not remove an old teststack/costleg-back.txt; one-line fix rm -f $NS/costleg-back.txt, needed only before a second rehearsal; to the pile on the board (the orchestrator).
