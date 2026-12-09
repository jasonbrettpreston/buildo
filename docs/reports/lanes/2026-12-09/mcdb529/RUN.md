# MB94-343 · migration 343 · MB-94: the 16 scenario cost lines of task-79 (6 garden-suite, 6 renovation, 4 other roof form)

Status 2026-12-09: BUILT and PINNED by the orchestrator (digest 4320e8c1d8f2), REHEARSED PASS 2026-12-09. The orchestrator copies gen/j343.zsh, gen/snap343.sql and gen/restore343.sql to ~/Buildo-scratch/dbjobs/_gen/, copies gen/build343.zsh to this folder and runs it; the digest goes here and in REPORT.md.
Form: the MB118-339 form (_common blocks c1 to c4, r-release, r-restore; job.zsh from _gen/j343.zsh; snap.sql.txt; restore.sql.txt; migration.pinned.sql) plus the test-stack cost leg (blocks/costleg.zsh and blocks/costback.sql.txt), all in BLOCKS.sha256. rehearse.zsh is this job's own (gen/rehearse.zsh), not _common/rehearse.zsh.
Pin: c9fbc07ea163e4a2457ab5085a713f0187af3201 on wf2/board (the fold commit of task-79; it holds migration 343 and the C3 cost code). It is on no remote branch: whether the pin must be pushed before the dev run is task-530's question.
Go token: `export GO='OPERATOR-GO MB94-343'` (every block refuses without it, rc 2). Target: `JOB_TARGET=dev` (default) or `teststack`.
Job tree: ~/Buildo-wt-dbj-343 (detached at the pin; both node_modules linked; made by the orchestrator). Hooks tree for the rehearsal: ~/Buildo-wt-dbj-343hk (made by rehearse.zsh, kept).

## Blocks
| Block | Writes | What |
|---|---|---|
| c1 | no (locks + copies) | pinned tree and migration blob, DB target, 205, 248, 298, 316 and 317 applied, 343 unapplied, none of the 16 ids present, the scenario ids exactly the five old ones, 13 plain lines, the 7 archetypes present, no renovation_basement_new row; locks; copies of parcel_cost_lines and archetype_cost_rates; state fingerprint (snap fields: the 16-id count, the other parcel_cost_lines rows hash and count, schema_migrations without 343 hash and count, archetype_cost_rates hash) |
| costleg pre | yes, test stack only (REHEARSAL ONLY) | the parcels trigger list as pinned (trg_parcels_abutments_invalidation, trg_parcels_geom_invalidation) and no UPDATE trigger on the 16 cost columns; no foreign key onto pipeline_runs; free disk at least 3 x the copy estimate + 2 GiB; a copy of parcels id + the 16 cost columns (teststack/run/bk-pcost.copy); the 16-column md5, PR0 and the run count; N16 (recorded); run A of compute_parcel_cost_estimates (exit 0, exactly one new run row, no unknown-id halt; no_rate_line on the 16 lines and the scenario WARN recorded) |
| c2 | yes | migrate --only=343 from the pinned tree (dry run first: "Would run 343" alone) |
| c3 | no | the 16 rows with their exact archetype, base_confidence and NULL fit_permitted_values; the 21 scenario ids exactly, as a list; no renovation_basement_new row; ledger checksum = pinned sha256; rows = c1 copy + 16 (34 expected); every other parcel_cost_lines row, every other schema_migrations row and archetype_cost_rates unchanged (snap fields 2-6) |
| costleg post | yes, test stack only (REHEARSAL ONLY) | run B: exit 0, exactly one new run row, no unknown-id halt, no_rate_line 0 on the 16 lines, the scenario WARN 0 (menus; the audit row too when it reads a number) |
| costleg back | yes, test stack only (REHEARSAL ONLY) | costback.sql.txt in one transaction: the run rows above PR0 must be exactly the leg's recorded ids; the 16 columns restored from the copy where they differ; the leg's run rows deleted by id; then the 16-column md5 and the pipeline_runs count equal pre's |
| c4 | no | releases the locks |
| r-release | no | after a STOP that names it (before 343 is applied): moves run/ aside, releases |
| r-restore | undo | deletes the 16 rows only if each still holds 343's archetype and base_confidence and a NULL fit_permitted_values (refuses otherwise: an admin edit is a human decision), and the 343 ledger row; fingerprint byte-equal to c1; releases |

costleg refuses unless JOB_TARGET=teststack, this job holds the test-stack dblock, and the job is at its step (pre: c1-done; post: verified; back: c1-done to verified). It writes no step marker. It is never in the dev line.

## Rehearsal (the orchestrator; test stack only)
Needs: MB42-RECAP's c4 has released both locks; the separate seat's read (IDEMPOTENCY-LENS.md) has no open CRITICAL or HIGH; the job tree exists; the operator's word on the cost leg (asked 2026-12-09, recommended yes).
```
zsh -f ~/Buildo-scratch/dbjobs/MB94-343/rehearse.zsh > ~/Buildo-scratch/dbjobs/MB94-343/rehearse.out 2>&1
```
Order: c1, costleg pre (run A), c2, c3, costleg post (run B), costleg back, the hooks (step-validate --staged, gate.mjs --ci --base, the three tests on a throw-away container), r-restore, REHEARSAL.pass written last (with cost_A, cost_B, backout, acr_md5, rehearse_sha256). A second attempt writes rehearse2.out, after the operator removes ~/Buildo-wt-dbj-343hk in his own terminal.
Run order on the test stack (PLAN-529-v2 section 1): MB42-RECAP c2 to c4; this rehearsal (before or after MB42's undo); MB42's undo; task-531 O1; task-100 J6.

## The operator's word on the cost leg (RR-1016, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5396-5400, copied exactly)
## RR-1016 (2026-12-09)
Operator, verbatim: "1 y 2 all yes 3 what is the big issue with the loading screen - seems traightforwad  - please explain these"
Ruled: group 1 yes. Group 2 all six yes (footer Sources sentence on task-132; task-132 alone removes the cost badge, per sq ft row and Confidence row on Options 1 to 3; one small mock card for the size-sheet Confidence row; Option 6 states on task-135 by a note and one Option 8 page card after Increment 8; MB-31 moves to task-186 and the footer clause to the footer owner before the dead cards are removed; I may write the dated notes on tasks 132, 262, 276, 277 and 135). Group 3: not ruled; he asks for an explanation.

## Recovery
- c1 stops after the lock: r-release (the leg has not started).
- costleg pre stops (HELD/STOP names r-release; 343 not applied): rehearse.zsh runs costleg back, then r-release.
- c2, c3 or costleg post stops: rehearse.zsh runs costleg back, then the block HELD/STOP names (r-restore; r-release if c2 stopped before its apply).
- costleg back stops (HELD/STOP names report): nothing else runs; the lock is kept; send teststack/costleg-back.console, teststack/job.log and the hold folder contents to the orchestrator. The copy teststack/run/bk-pcost.copy and its .sha256 stay in place.
- c2 is not one transaction with the ledger: after a c2 stop with the 16 rows present and the 343 ledger row absent, r-restore (it deletes the rows). Never r-release once c2 has started its apply.
- Never run r-release or r-restore by hand while teststack/run/costleg-pre.env exists and teststack/costleg-back.txt does not read backout=PASS: run costleg back first, or the copy moves aside while the cost columns stay rewritten (GROUNDER-LENS F2).
- After a killed cost run (costleg pre or post), read the run's pipeline_runs max id before it ("run A|B: ... (pipeline_runs max id before: N)" in teststack/job.log), list the compute_parcel_cost_estimates rows above it, and send both to the orchestrator: costleg back stops on an unrecorded row, and deleting it is a human decision (GROUNDER-LENS F5).
- A kill -9 leaves no hold file. Before anything is removed by hand, send the contents of the hold folder and of ~/Buildo-scratch/SUITE.lock to the orchestrator.
- After c4 on dev there is no block undo: the undo is restore343.sql run by hand (the @@MIG@@ placeholder resolved), operator only, and the rows are deleted before any code revert (343 header :15-16; an unknown parcel_cost_lines id halts the cost step on older code, parcel-cost.js:460-461).
- r-release and r-restore move run/ aside (never delete it): after a PASS the moved copy bk-pcost.copy can be removed by the operator to free its disk.

## What the GO covers on dev (task-530)
16 parcel_cost_lines rows and one schema_migrations row; no table or column change; no rate. The GO runs no cost step: on dev the 16 lines state no_rate_line until 343 is applied, and the next cost run after 343 prices them. It does not cover production or the cost-capture cards (RR-0943).

## Operator command for task-530 (typed by the operator; never run by a lane or the orchestrator)
```
cd ~/Buildo-scratch/dbjobs/MB94-343/blocks && export JOB_TARGET=dev GO='OPERATOR-GO MB94-343' && zsh -f c1.zsh && zsh -f c2.zsh && zsh -f c3.zsh && zsh -f c4.zsh
# on a stop: the hold file names the next file (r-release before the first write, r-restore after c2 started)
```
c1 on dev refuses without a current REHEARSAL.pass (rehearsal-gate.zsh; RG_BRANCH=HEAD, the job tree at the pin).

## Built and rehearsed
- BLOCKS digest: 4320e8c1d8f2 (build343.zsh, 2026-12-09, second build after GROUNDER-LENS F1, F3, F4; first build bdeaf56e7594; blocks/BLOCKS.sha256, 15 files; MIG_BLOB 42ae17b3eb41, MIG_SHA 255b4281)
- Rehearsal: PASS 2026-12-09T16:16:05Z on the test stack (REHEARSAL.pass; blocks 4320e8c1d8f2; run A no_rate_line on the 16 = 18637, run B = 0, lots with all 21 keys 1893; backout PASS, the 16 cost columns equal pre; restore PASS, fingerprint equal c1; hooks rc 0; rehearse.out)
