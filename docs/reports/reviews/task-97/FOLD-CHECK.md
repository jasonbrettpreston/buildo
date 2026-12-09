FOLD-CHECK for task-97 (joined task-98), PLAN-97-v4, plan review round 1.
Checked by: Sonnet-Rule-PG97
Lane header of GROUNDER-PLAN.md: mcengine97 (the checker is not the lane and not an assignee).
Board head read: 2e5a84685 (differs from the checked f0f03dacf only by the deleted clause and updated_date). Card read from git (HEAD blob); planHash recomputed with the close check: 1a94f6bb6ed7 (board head 2e5a84685).

What I re-executed against the card at that head:
- All 66 CONFIRMED findings (F1 to F37) are folded as ruled. Each replaced v3 sentence is gone (searched the card for the old sentences: GREATEST over active rows, the v3 content_sha sentence, semi examples excluded, the old close hold, Estimate: UNMEASURED, element ids delivered, value_word NULL, the old Questions line: no hits).
- The Files line differs from v3's by exactly the 11 paths the folds need (project.ts, src-sql-ledger test, customer-report-compute and report-compute-phases tests, the four RecordInputs-literal tests, factories.ts, the offboarding descriptor, census/jobs.json) and drops none.
- No approved McProof key value is changed (examples.json is not on the Files line; T1 keeps a differing real-lot envelope as a STOP and an oracle ruling).
- F23: the census counts are read from out.matched, which is what materializeRows returns (the step core :525 and :535); the plan's reading is correct.
- F5: rls_class_b.test.sql plan(10) becomes plan(12) for the two added arms (zero rows, no policy), the same shape as 337's 8 to 10; correct.
- Card changes the planner lists for other cards and queue rows (task-98, task-138, task-213, task-485, task-132, task-100, task-163, task-504, task-277, INC-6c row, MB-94, MB-42, MF-129 row) are the ones ruled; they are orchestrator steps at launch.

Verdict: PASS
Plan: task-97 sha256:88b5ba2bdf84
