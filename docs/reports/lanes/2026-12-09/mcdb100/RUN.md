# MB42-342 · migration 342 · MB-42: parcel_owner_inputs, the house details store of task-97 (rehearsal card J6, task-100; dev step task-163)

Status 2026-12-09 (lane mcdb100, task-100 step 1): files written in gen/, NOT BUILT, NOT PINNED, NOT REHEARSED. The orchestrator places this folder at ~/Buildo-scratch/dbjobs/MB42-342, copies gen/j342.zsh, gen/snap342.sql and gen/restore342.sql to ~/Buildo-scratch/dbjobs/_gen/, copies gen/build342.zsh to the folder and runs it after the job tree exists; the digest goes here and in REPORT.md. Update 2026-12-09 (orchestrator; GROUNDER-LENS.md IDEM#9): BUILT and PINNED (digest e6a71ca77e8a; rebuilt as cc01ea6d7f9c after the c1 fix), REHEARSED 2026-12-09 at the re-pin dfea5638149cbc996566c1c876f547a8cbdc05ab (digest 03f73ab4cfb5; REHEARSAL.pass).
Form: the MB94-343 form without the cost leg (_common blocks c1 to c4, r-release, r-restore; job.zsh from _gen/j342.zsh; snap.sql.txt; restore.sql.txt; migration.pinned.sql) plus two rehearsal-only pieces, blocks/sizeleg.zsh (the rolled-back size write) and blocks/schemacmp.zsh (the parcelOwnerInputs block compare), all in BLOCKS.sha256. rehearse.zsh is this job's own (gen/rehearse.zsh), not _common/rehearse.zsh.
Pin: dfea5638149cbc996566c1c876f547a8cbdc05ab on wf2/mcengine97 (re-pinned 2026-12-09 from 15af5a2b79c89648add871e2bf9dbb83d6a303d2 after the schema compare read DIFFERENT; route ~/Buildo-scratch/lanes-20261209/plan100/route-j342b-schemacmp.txt) (task-97's lane branch). The pin is task-97's fix commit of review round 1 (15af5a2b79c89648add871e2bf9dbb83d6a303d2, commit G) once it has its station pass, or the last commit that changes a J6-covered path if review round 2 changes one. build342.zsh reads it from the job tree's HEAD. It is on no remote branch; as with MB94-343, the dev run may go before a push.
Go token: `export GO='OPERATOR-GO MB42-342'` (every block refuses without it, rc 2). Target: `JOB_TARGET=dev` (default) or `teststack`.
Job tree: ~/Buildo-wt-dbj-342 (detached at the pin; both node_modules linked), made by the operator in his own terminal from ~/Buildo-scratch/lanes-20261209/make-job-tree-342.sh after the orchestrator writes the pin into it and dry-runs it (DRY=1). Hooks tree for the rehearsal: ~/Buildo-wt-dbj-342hk (made by rehearse.zsh, kept).

## Re-pin rule
Re-pin and re-rehearse when the task-97 lane changes any J6-covered path after the pin: migrations/342_parcel_owner_inputs.sql; the parcelOwnerInputs blocks of src/lib/db/generated/schema.ts or relations.ts; T3 (src/tests/db/parcel-owner-inputs.db.test.ts) or T2 (src/tests/migration-342-parcel-owner-inputs.infra.test.ts); src/lib/report-projection/read-stored.ts; src/tests/factories.ts. A re-pin means: the orchestrator writes the new sha into the command file, the operator removes the old job tree and makes the new one, the orchestrator rebuilds, and the seat reads the delta. Records-only commits after the pin do not move it (the pin stays an ancestor of the branch).
The branch wf2/mcengine97 is kept and never rebased until task-163 records 342 on dev: c1 refuses unless the pin is an ancestor of BRANCH (_common/c1.zsh:19).

## Blocks
| Block | Writes | What |
|---|---|---|
| c1 | no (locks + copies) | pinned tree and migration blob; DB target; 011, 305 and 316 applied, 342 unapplied; the table and its six relations absent; parcels.id an integer with a primary or unique key; auth.users present; dev only: 10 GiB free; locks; copies of the schema_migrations ledger and the anon and authenticated table grants; state fingerprint (snap fields: the table present, schema_migrations without 342 hash and count, the public relation names other than the six of 342, every policy, the client grants other than the new table) |
| c2 | yes | migrate --only=342 from the pinned tree (dry run first: "Would run 342" alone) |
| c3 | no | the 11 columns exactly (name, type, nullable, default); value_num 12,2; the nine CHECKs exactly; the three foreign keys and the primary key; the four indexes exactly; RLS on; 0 policies; 0 anon or authenticated grants; 0 rows; ledger checksum = pinned sha256; snap fields 2-6 equal c1's |
| sizeleg | yes, test stack only (REHEARSAL ONLY), rolled back | one transaction: sizes, five entries on one lot (footprint_m2 120, storeys 2, basement finished, empty_lot no, lawfully_existing_status yes), sizes, ROLLBACK; then rows = 0; teststack/sizeleg.txt |
| c4 | no | releases the locks |
| r-release | no | after a STOP that names it (before 342 is applied): moves run/ aside, releases |
| r-restore | undo | refuses if the table holds any row (the entries are facts; the migration's Runbook says export first: a human decision); else DROP TABLE IF EXISTS parcel_owner_inputs (its sequence and indexes go with it) and the 342 ledger row; fingerprint byte-equal to c1; releases |

sizeleg refuses unless JOB_TARGET=teststack, this job holds the test-stack dblock, the job is at step verified and no STOP is set. It writes no step marker. It is never in the dev line.

## Storage sizing (AC #4)
The exact G-STOR figure is not applicable to an empty new table: 342 adds no row, and rows arrive only when an owner enters the house (ST-4). The rolled-back size leg is the ST-3 measured test write in its rolled-back form (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:75 "exact G-STOR plus a measured test write"; :84-85): five entries on one lot, the heap, index and total sizes before and after, recorded in teststack/sizeleg.txt and REHEARSAL.pass (size=). The rolled-back pages stay in the test-stack table file until r-restore drops the table.

## Rehearsal (the orchestrator; test stack only)
Needs: the test-stack dblock and SUITE.lock free; the separate seat's read (IDEMPOTENCY-LENS.md) has no open CRITICAL or HIGH; the job tree exists at the pin; no ~/Buildo-wt-dbj-342hk. No start word is needed (RR-0709, RR-0839).
```
zsh -f ~/Buildo-scratch/dbjobs/MB42-342/rehearse.zsh > ~/Buildo-scratch/dbjobs/MB42-342/rehearse.out 2>&1
```
Order: c1, c2, c3, sizeleg, the hooks (hooks tree at the pin; drizzle-kit introspect on the test stack; schemacmp on the parcelOwnerInputs blocks; step-validate --staged; gate.mjs --ci --base; T3 alone; T2), r-restore, REHEARSAL.pass written last (t3=, dbtests_rc=, schema_block=, relations_block=, size=, rehearse_sha256=).
Pass marks: T3 rc 0 with "Test Files 1 passed (1)" and "Tests 6 passed (6)" and no summary line naming skipped or todo (the suite is describe.skipIf: a skipped run exits 0 with "6 skipped"); schema_block and relations_block equal or op_labels_only (grounder (4): only .op("...") is stripped, the rest is compared byte for byte, columns and order included; no block found fails; any column or constraint difference is DIFFERENT and a job stop; c3's exact index definitions must pass; the raw diff (raw_diff: lines) and both hashes of each block (block_sha256=) are kept in REHEARSAL.pass and teststack/schema-block.cmp); step-validate, gate and T2 rc 0; restore PASS.
A failed T3, a DIFFERENT compare or a NOBLOCK compare is a job stop: the stack is restored, REHEARSAL.fail is written, the regenerated files are kept in teststack/introspect/, and it goes back to the task-97 lane as a fix commit (the block copied verbatim, the b8ccecc2a form) before its close; then a re-pin, a new job tree, the seat on the delta and a re-rehearsal.
A second attempt writes rehearse2.out, after the operator removes ~/Buildo-wt-dbj-342hk in his own terminal.

## Recovery
- c1 stops after the lock: r-release.
- c2, c3 or sizeleg stops: rehearse.zsh runs the block HELD/STOP names (r-release if c2 stopped before its apply, else r-restore).
- c2 is not one transaction with the ledger (342 carries its own BEGIN/COMMIT; scripts/migrate.js:292-303): after a c2 stop with the table present and no 342 ledger row, r-restore (it drops the empty table). Never r-release once c2 has started its apply.
- A killed sizeleg: its transaction rolls back on the disconnect; HELD/STOP or the unexpected-exit marker names r-restore.
- A kill -9 leaves no hold file. Before anything is removed by hand, send the contents of the hold folder and of ~/Buildo-scratch/SUITE.lock to the orchestrator.
- After c4 on dev there is no block undo: the undo is restore342.sql run by hand (the @@MIG@@ placeholder resolved), operator only, and only while the table holds no row.
- r-restore's DROP TABLE also locks parcels and auth.users; the same quiet window applies (GROUNDER-LENS.md IDEM#3, 2026-12-09).

## What the GO covers on dev (task-163)
One new empty table (parcel_owner_inputs, its sequence, its four indexes, RLS on with no policy, the client grants revoked) and one schema_migrations row. No row, no logic variable, no switch. No pipeline run that writes parcels runs on dev during c2: 342 opens with a bare BEGIN and no lock_timeout, and its foreign key to parcels takes a lock on parcels, so c2 would queue behind a parcels writer; capture_running (common.zsh) matches only four process names (grounder F4). Nothing on dev reads the table until task-97 folds. It does not cover production or any planted row on dev. Update 2026-12-09 (orchestrator; GROUNDER-LENS.md IDEM#7): 342 takes locks on parcels AND auth.users (the two user foreign keys); run it in a quiet window with no pipeline writing parcels and no sign-in load, and if c2 hangs more than a minute, stop and tell the orchestrator before killing it.

## Operator command for task-163 (typed by the operator; never run by a lane or the orchestrator)
```
cd ~/Buildo-scratch/dbjobs/MB42-342/blocks && export JOB_TARGET=dev GO='OPERATOR-GO MB42-342' && zsh -f c1.zsh && zsh -f c2.zsh && zsh -f c3.zsh && zsh -f c4.zsh
# on a stop: the hold file names the next file (r-release before the first write, r-restore after c2 started)
```
c1 on dev refuses without a current REHEARSAL.pass (rehearsal-gate.zsh; RG_BRANCH=HEAD, the job tree at the pin), checks D-83 (pgtriple), 10 GiB free, the pin an ancestor of wf2/mcengine97 and 342 absent. It may run before or after MB94-343 on dev (neither job checks the other's migration); the two share the dev dblock, so never together.

## Built and rehearsed
- BLOCKS digest: cc01ea6d7f9c (build342-2.out, 2026-12-09, as printed: "MB42-342 digest cc01ea6d7f9c"; blocks/job.zsh sha256 3b29588c705f). Earlier build e6a71ca77e8a (build342.out) was refused at c1 by the fingerprint query (text || "char"); fixed in gen/ by casts (lane commit d87a6dfb2); the earlier hash list is kept as BLOCKS-e6a71ca77e8a.sha256.prev.
- Re-pin build: digest 03f73ab4cfb5 (build342-3.out, 2026-12-09, pin dfea5638149cbc996566c1c876f547a8cbdc05ab); seat delta IDEMPOTENCY-LENS-3.md: "DELTA: GENERATED BLOCKS AND PIN ONLY".
- Rehearsal 1 (rehearse-1.out): refused at c1 (the cast). Rehearsal 2 (rehearse.out): every leg rc 0, schema compare DIFFERENT (teststack/aborted-20261209t132003). Rehearsal 3 (rehearse3.out, 2026-12-09T18:39:33Z): PASS. From REHEARSAL.pass: blocks_sha256=03f73ab4cfb5f255...; hooks_rc=0; restore=PASS fingerprint_equal_c1=yes; t3=rc=0 passed=6 skipped=0; dbtests_rc=0; schema_block=equal; relations_block=equal; size before=0,32768,40960 after=8192,57344,73728 delta=8192,24576,32768 bytes (heap, indexes, total; five entries on one lot, rolled back, rows_after=0).
- Dev run (task-163; the operator's own terminal; RR-1031): 2026-12-09 14:39, c1 to c4, dev/job.log sha256 4ecfb56eb5fe5f06...: c3 PASS (rls_on true, policies 0, client_grants 0, rows 0, mig_checksum_is_pin 6e09fe5d...), job MB42-342-dev closed, dblock released.
