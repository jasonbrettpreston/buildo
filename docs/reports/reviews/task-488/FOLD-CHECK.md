# Fold check: task-488, plan review round 1
Checked by: Birch-Fold-C2

1. PASS: GROUNDER-PLAN.md has 11 CONFIRMED ids: plan-error-paths#4, integration#1, #2, #3, #7, regression#1, #2, #4, #5, reality-check#1, #2. TRIAGE-PLAN.md has exactly those 11 lines, one each. No REJECTED id appears in it.

2. PASS: All four folded phrases appear literally in the plan.
- F1 (line 243) holds "hook scripts are not edited and one parity test pins the three copies equal" and "no hook imports a file of the McBylaws-protected dir".
- F3 holds "Add -c core.quotepath=false to the two show --name-only reads".
- F4 holds "own means the one backlog/tasks file named by the trailer".

3. PASS: I grepped every mention of check-backlog-task and hooks/. No live line tells the builder to edit the hook or import into it.
- Line 239 now reads "(read only, NOT edited; fold F1) scripts/hooks/check-backlog-task.mjs".
- Line 245 now reads "Files line change: scripts/hooks/check-backlog-task.mjs is removed from the Files line (it is not edited)".
- Line 121 (Edits item 1, the hook importing from the module) is void: it is named in READ FIRST (line 51) and in the F1 "Makes void" list (line 244).
- Lines 111-112 ("moved here (not copied)"), line 176 ("the 4 script edits"), line 75 (FACTS 1 "not touched"), line 130 (the core.quotepath "Known limit") and line 233 (the future hook edit note) are void. Each is named in READ FIRST or in the F1/F3 void lists.
- Lines 27, 64, 73, 110, 168, 194 and 247 are references or the read-only parity test, not edit instructions.
- Non-blocking: F3 says each non-ASCII twin "gives []". That fits the prereg twin repo. The door-git test would assert the files and message instead. A builder can infer this.

4. PASS: The Description Files line and both plan Files lines (lines 191 and 226) are identical, and `grep '^Files: ' | uniq -c` returns one group of 3. None holds scripts/hooks/check-backlog-task.mjs. Each lists the module, the three loop scripts, the three test files, 69a, 124a and the queue. The F2 parity test only reads the hook files, so no extra path is needed.

5. PASS: The outcome line reads "7 folded, 0 task, 0 ruling, 0 wontfix, 4 pile" and matches TRIAGE-PLAN.md (7 folded, 4 pile). It has lines for integration#2, regression#1 and regression#4, which are the only confirmed ids at MED or higher.

6. PASS: soleOrWithOwnTaskFile accepts only [sole], or exactly 2 files where one is the prereg and the other is the task-N file named by the Task: trailer. Draft trailers, another card's file, a prefix trap, a third path and a missing message are all refused (T4 to T10). The hooks are not edited and are only read by the parity test. The core.quotepath flag changes how names are read, not what is accepted.

Verdict: PASS
Plan: task-488 sha256:e516f41ce710
