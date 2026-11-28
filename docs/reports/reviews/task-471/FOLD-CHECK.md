# Fold check: task-471 plan (PLAN-471-v1 as folded, round 1 with FOLD-471.json)

Checked by: Cairn-Ground-P471

Basis: ~/Buildo-wt-board, branch wf2/board, head 767001070, the uncommitted working copy: the task file modified, the evidence folder docs/reports/reviews/task-471 untracked. Read-only. Everything ran in memory with node and the board's own functions: planHash and planGateErrors (scripts/hooks/check-lane-close.mjs), readTable, resolveTask.

(1) PASS. The card as it stands.
- Every new text of the fold is present. I checked 10 key sentences: the Planned sentence, the 1,050,614-byte and 5,254-line head sentence, the overflow-at-64-MB note, the 60 s timeout clause, the whole #154 test green, the card-tracked sentence, the stop-under-1048576 guard, the red-on-the-lane-base sentence, the settled scope name and "Two points are not verified". All were found.
- None of the replaced old texts is left: "UNVERIFIED: which scope name", "the task-471 card file is untracked", "Three points are not verified" and the scope-name bullet.
- There are exactly two `Files:` lines, identical: one in the Description, one in the plan section 6.
- There is exactly one plan end marker.

(2) PASS. The round block on the card is the one round line "Plan review round 1: 8 folded, 0 task, 0 ruling, 0 wontfix, 5 pile; grounder docs/reports/reviews/task-471/GROUNDER-PLAN.md; triage docs/reports/reviews/task-471/TRIAGE-PLAN.md". It has no outcome lines because no confirmed id is CRITICAL, HIGH or MED (13 LOW). The counts match the triage: 8 folded, 5 pile.

(3) PASS. The evidence folder.
- The files are context-r1.md, plan-error-paths.txt, FINDINGS-PLAN.md, GROUNDER-PLAN.md, TRIAGE-PLAN.md, QUESTIONS-RULED.md and the three seat files.
- Ruled: plan-error-paths.txt sha256:97c4245b089d findings:3 matches the file.
- The Seat lines match the files on disk: integration 19826d01d5b1, reality-check d4b8d2d86c6b, regression 6cea0d4cbfae.
- The task's references hold the decision reference, GROUNDER-PLAN.md, TRIAGE-PLAN.md and the three seat files, so the 5 references added by post are all present.

(4) PASS. The Files line resolves to four lists (eng-all, plan-protocol, inc-S, ms-S) with no error. Type fix takes the lean branch, so no compliance outputs are owed. The one plan lens output plan-error-paths.txt is the only lens file needed.

(5) PASS. planGateErrors was run in memory for lane BL-MCFIX471 on the current task file, this folder, GROUNDER-PLAN.md plus the Plan line appended as its last line, and a FOLD-CHECK of this form (Checked by, Verdict: PASS, last Plan line). It returned zero errors: 4 lists, 13 findings. The Plan hash is the planHash of the card as it now stands.

Verdict: PASS

Plan: task-471 sha256:193d421ea414
