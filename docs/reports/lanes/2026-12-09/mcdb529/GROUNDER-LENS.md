Ruling on the seat's read of MB94-343 (IDEMPOTENCY-LENS.md, digest bdeaf56e7594), against the built blocks and the cost step's code.

F1 HIGH: VALID, FIX NOW. costleg.zsh:88 ends `die $REC "an earlier costleg pre left files..."` with REC=r-release (:86). costleg writes no HELD/step, so a second `pre` after a PASS is allowed at c1-done and then names r-release. r-release.zsh:13-15 only checks 343 unapplied and moves run/ aside, so the copy goes while run A's columns and run row stay. Fix in gen/costleg.zsh: change :88 to `die report`; leave :86 (a run A failure runs back first via the rehearse.zsh recover). Do not edit r-release, r-restore or c4: they are standard copies (standing rule: standard forms unchanged).
F2 MED: VALID, DEFER. Only a manual r-restore before back is exposed (rehearse.zsh runs back first). No code. Add a line to gen/RUN.md: never run r-release or r-restore by hand while run/costleg-pre.env exists and teststack/costleg-back.txt does not read backout=PASS.
F3 MED: VALID, FIX NOW. costback.sql.txt:7 `IF n <> @@NRUNS@@` makes a re-run after COMMIT raise. Change to `IF n <> @@NRUNS@@ AND n <> 0` in gen/costback.sql. The UPDATE is guarded (:38-44), the DELETE (:45) then matches nothing, and the foreign-row check at :10-14 still holds.
F4 MED: VALID, FIX NOW. post (costleg.zsh:128-131) has no guard, a second post runs B again and back stops at :150 with columns rewritten. Add at the start of post in gen/costleg.zsh: `(( $(wc -l < $RIDF) < 2 )) || die report "run B already ran in this attempt"`. RIDF is in run/ and moves aside with the attempt; do not use teststack/costleg-B.txt, which survives r-release and would block a second rehearsal.
F5 MED: VALID, DEFER the code, add a RUN.md line now. Settled: the step inserts its row first (scripts/lib/step/ledger.js openLedgerRow `INSERT INTO pipeline_runs ... RETURNING id`, :227) and finalizes in a finally UPDATE (:273), so a kill -9 leaves a running row costleg never recorded. back then stops on the count (costback.sql.txt:7), which is safe. prx is already in job.log (costleg.zsh:64). Add a line in gen/RUN.md near :36: after a killed run, read prx in job.log, list the slug rows above it, send both to the orchestrator; deleting them is a human decision.
F6, F11: VALID, NO ACTION (wording in rehearse.zsh, not worth a re-pin).
F7: VALID, NO ACTION (the overwritten STOP survives in job.log).
F8: VALID, NO ACTION (RUN.md:38 covers it, same as the 339 precedent).
F9: NOT VALID as a defect, NO ACTION. scripts/migrate.js:292-303 is BEGIN, the file, the ledger INSERT, COMMIT, with ROLLBACK on error, so the ledger-only check at r-release.zsh:13 is sound.
F10: NOT VALID, NO ACTION. Descriptor writes[0] lists exactly the 16 columns and writes[1] retracts the same 16; scripts/lib/step/write.js has no updated_at; costleg.zsh:94 already refuses any trigger firing on those columns or on every column.
F12: NOT VALID as a defect, NO ACTION (the MB42 undo compares ids at or below its PR0 and the count above, not the sequence).

Ordered steps for the lane:
1. gen/costleg.zsh: change :88 to `die report`; add the RIDF guard at the start of post.
2. gen/costback.sql: apply the F3 guard change.
3. gen/RUN.md: add the F2 and F5 lines.
4. Change nothing else.
5. The orchestrator rebuilds and re-pins (new BLOCKS.sha256 digest).
6. Re-run the dry tests: back re-run is a no-op, a second pre and a second post refuse, BLOCKS.sha256 verifies.

Seat re-read: only the changed files after the rebuild (costleg.zsh, costback.sql.txt, the new BLOCKS.sha256 digest, plus a diff check that nothing else moved), confirming F1, F3 and F4 closed and no new CRITICAL or HIGH. RUN.md's rehearsal line is then satisfied.

Card plan and Files line: neither is touched by any fix; the Files line stays `docs/reports/lanes/2026-12-09/mcdb529/`.

Operator: nothing goes to him. The cost leg is covered by his RR-1016, and the standard-form rule is why c4, r-release and r-restore stay unedited.

The earlier route ruling (task-529 plan) is unchanged: place the plan and launch as mcdb529 with Files `docs/reports/lanes/2026-12-09/mcdb529/`; the order must put task-531's O1 after MB42-RECAP's undo and after 529.

STATUS: ruled. F1, F3 and F4 FIX NOW as small edits in gen/costleg.zsh and gen/costback.sql; F2 and F5 DEFER with gen/RUN.md lines; F6 to F12 no action. Re-pin and a seat re-read of the changed files only; the rehearsal waits for that.
