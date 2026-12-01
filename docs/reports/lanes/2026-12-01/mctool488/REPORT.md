STATUS: mctool488 lane (task-488) · closing session: grounder file and outcome placed, task BUILT, closing commit through the real hooks (sha and station below)

# REPORT: mctool488 (task-488, RR-0666), build and close

## Commits (branch wf2/mctool488, worktree ~/Buildo-wt-mctool488; nothing pushed)
- e583bffd4 fix(69a_mcbylaw_register): loop check accepts a prereg commit that also holds the card's own task file (task-488 commit 1). The work: new scripts/analysis/mcbylaws-loop/loop-task-file.mjs; loop-prereg.mjs, loop-door-authority.mjs, loop-door-git.mjs; the three loop test files; dated notes in 69a M-321, 124a R-LZ/R-MA/R-MC, .cursor/MCBYLAWS-QUEUE.md lines 109 and 232; the task file; context-r2.md. Trailers Operator-Ruling: RR-0666, Task: task-488. Real hooks passed (pre-commit related run 153/153).
- c528cdbcc docs(137_mcqueue): round 1 output review inputs (records only).
- closing commit (records only): docs/reports/lanes/2026-12-01/mctool488/{GROUNDER.md, TRIAGE.md, REPORT.md} and the task file (BUILT, Final Summary, DoD ticks, references). Sha in the scratch REPORT.md and NEXT.md.

## Evidence
- Red: red.out (lane report dir): commit attempt on 6a9689040 with only the tests and task file staged, refused, 14 failed / 139 passed (the planned RED cases).
- Green: green.out: the landed commit e583bffd4, related run 153/153.
- Station: STATION PASS e583bffd4 (~/Buildo-scratch/push-station/pass/e583bffd4c4936a72bce6d7c2a03f33a4d996258.pass; suite 0 failed of 30198).
- Hooks not edited (fold F1); parity test pins the three copies (F2); core.quotepath=false on both readers (F3).

## Output review round 1
- Lens: code-review, split p1/p2 (diff over the room). 8 findings: MED 2, LOW 4, NIT 2.
- Grounder Slate-Rule-G4 (separate, not the lane): 7 REJECTED, 1 CONFIRMED LOW (out-code-review-p2#1). GROUNDER.md copied byte for byte from the grounder's output (sha256 4579553d7bfa...).
- Outcome: out-code-review-p2#1 wontfix (the grounder's reason, verbatim) in TRIAGE.md. No fix, so no round 2.
- Review round 1 line: 0 fixed, 0 task, 0 ruling, 1 wontfix, 0 pile.
- check-lane-close.mjs --outcomes on the lane dir: "checked 1 ids", rc=0.

## Open points for the orchestrator
- GROUNDER.md has no Validation section (the brief's VALIDATION duty, task-460). The close check does not enforce it (no "Validation" string in scripts/hooks/*.mjs), and the lane may not write the grounder's text, so it is left as the grounder wrote it.
- DoD #7 (DONE carries evidence) is left open: the task is BUILT, not DONE. DoD #9 (principles named) is left open: the task text names no principles. The task has no Acceptance Criteria.
