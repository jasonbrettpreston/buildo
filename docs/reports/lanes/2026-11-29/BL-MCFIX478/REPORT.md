# REPORT: BL-MCFIX478 (task-478, stage 1)

Status line (Spec 137 rule 3): BL-MCFIX478 lane · task-478 work landed (1bd4604f8), output review round 1 done, grounder owed; task stays RUNNING.

## Operator-only steps
None for this lane. The fold onto wf2/board and the station push are the usual ones. After the fold, the plan's section 8 proof (three `backlog task edit N -s DONE --append-notes ...` on the board, then the board job) is the orchestrator's.

## Commits (branch wf2/mcfix478, worktree /Users/brettpreston_macmini/Buildo-wt-mcfix478)
- 1bd4604f8 fix(08_agents): task-478 work commit (scripts/hooks/check-lane-close.mjs, scripts/board/board-commit.zsh, the two test files, the task notes, docs/reports/reviews/task-478/context-r2.md). Landed through the real hooks.
- records commit (this report): docs/reports/lanes/2026-11-29/BL-MCFIX478/ (TASK, in-out-code-review.txt, out-code-review.txt, FINDINGS.md, REPORT.md), docs/reports/reviews/task-478/context-r3.md, task notes.

## What changed (exactly the plan as folded)
- Part (a): `export function pureStatusMove({ headText, stagedText, finished })` above check(); one skip line after the equal-status skip with the backlog-only and board-ancestry conditions (`staged.every(p => p.startsWith('backlog/')) && boardRef && git merge-base --is-ancestor HEAD <boardRef>`); one clause in the header comment.
- Part (b): board-commit.zsh line 15 became two lines with the array named LN (never L): the WARN line carries every `check-lane-close:` line joined by ` | `, else the last three lines.
- Checked by hand before the commit: pureStatusMove is true on CLI-written files (pinned backlog 1.55.3, notes appended and notes created, with and without a Description) and on the board copies of task-269, task-466 and task-468 (HEAD of /Users/brettpreston_macmini/Buildo-wt-board) with a simulated DONE edit.

## Red and green (through the pre-commit related run; never the runner directly)
- Red: lane folder red.out (sha256 9f0c2d27fd64...): commit attempt with only the two test files and the task file staged, refused, 9 failed | 243 passed (252). Red: T1, T2, T3, T8, T9, T10, T11, T12c, T12d. Green both ways (lock tests, as planned): T4 (22 cases), T5, T6, T7, T12a, T12b.
- Green: work commit 1bd4604f8, related run 363 passed (363), 3 files (green.out, sha256 06bd459a4468...).
- Refused attempts kept in the lane folder: red-attempt1-rpc-timeout.out, green-attempt1-rpc-timeout.out, green-attempt2-T8.out.

## Current-checks on 1bd4604f8
emit-mobile-surfaces --check "surfaces ok (8 surfaces, 55 goldens)"; generate-surface-registry --check "clean — no drift (180 rows, 180 descriptors)"; rule-lists page --check "docs/reports/generated/rule-lists-by-kind.md is current".

## Output review round 1
- Lens: code review only (every rule list is output_off; no compliance or engineering file made). Context docs/reports/reviews/task-478/context-r3.md (written by backlog-brief.mjs before the round; sha256 0d3a23b86dd1...), five --section entries as the brief words them.
- docs/reports/lanes/2026-11-29/BL-MCFIX478/out-code-review.txt sha256:fcb01f27e2a0 findings:3 (input in-out-code-review.txt sha256 60b8ab5fd967..., the whole-change diff from the launch commit d8bd63643 to HEAD over the four Files paths, the brief's exact command).
- Findings: out-code-review#1 DEFER LOW (board-commit.zsh filter anchored at line start), #2 DEFER LOW (board-jobs harness has no husky trailer after the hook), #3 DEFER NIT (a cast in T9). No CRITICAL, HIGH or MED, so no fix round by the round rule (LOW and NIT are recorded, not fixed). The lane does not rule on them: FINDINGS.md lists them; GROUNDER.md is owed from a separate grounder.

## Departures
1. Test shape: T4 and T12 are one test per case (not one loop test), and the task-478 describe has a beforeEach that waits one timer turn: two commit runs stopped on the test worker's 60 s report-channel timeout after a long run of synchronous scenarios (red-attempt1-rpc-timeout.out, green-attempt1-rpc-timeout.out). Same assertions.
2. Part (a) notes-block removal: the block is removed with the blank lines on both sides and replaced by one blank-line separator, and the bodies are compared with leading and trailing newlines trimmed (the plan's regex took only the newlines before the block). Both real CLI shapes compare equal; the comparison outside the block is otherwise byte for byte.
3. Part (a) placement count: section markers are counted as whole lines only (green-attempt2-T8.out: T8 "marker inside a longer line in the plan, unchanged" was false when the count read markers inside longer lines). This is the plan's own wording ("A marker inside a longer line is ordinary text and is compared").
4. T6 (b) passes the context file text explicitly (ctx: CTX_FILE) because the type of the scenario options does not allow ctx: undefined; same staged path.
5. T12 (e) (ATTACK 9 stays refused) is carried as the T4 case "assignee dropped (ATTACK 9 shape)"; the existing ATTACK 9 test is unchanged and green.

## UNVERIFIED
- That the real board edit of task-269, task-466 and task-468 changes no other line (simulated only; the plan's section 8 run after the fold proves it).
- That the real hook's refusal lines start at column 0 in board-commit's captured output (fail() writes "check-lane-close: " first, check-lane-close.mjs:53; not run through husky here; finding #1 and #2 are on this).
- scripts/board/board-ff.zsh is not touched; whether BOARD-STATUS-6421.txt carries the reason is the operator's open question (not in this card).

## Close note
Not closed. After the grounder rules: TRIAGE.md, the Final Summary block, the close commit. If task-477 folds a rule-table change onto wf2/board first, this branch must merge wf2/board with a merge commit before the close.

STATUS: ready-for-grounder

## Round 1 fix and round 2 (added 2026-11-29)
Grounder Cairn-Ground-O478 ruled round 1: 4 ids; out-code-review#1 and #2 REJECTED, #3 CONFIRMED NIT (pile), grounder#1 CONFIRMED MED (fixed). Round-1 files kept outside the folder: ~/Buildo-scratch/lanes-20261129/BL-MCFIX478/grounder-r1/GROUNDER.md (sha256 036ecca3eae8) and TRIAGE-r1-as-committed.md (<FIX-SHA> = 10569aceb; sha256 e964acaa7f51; check-lane-close --outcomes on a copy: checked 2 ids, rc 0).
- Fix red (fix-red.out): refused, 2 failed | 246 passed (248): the new T4 case and T8 (its false loop). The new T8 true-direction line was NOT reached in the red run (it sits after the failing loop); its red side is unproven, for the grounder to rule.
- Fix green: 10569aceb, 359 passed (359), 2 files (fix-green.out).
- Merge: the whole board tip was refused by the cite-arms gate (task-265 MB/MF folds; merge-commit.out) and backed out with git merge --abort as the orchestrator directed; then 911824a34 merges the task-477 close fold d3811394a (table change; rule-lists.json equal to the board tip).
- 1b1b10024: the Final Summary gains the Review round 1 line and "grounder#1 MED fixed 10569ac", in a commit of its own.
- Round 2 (same names): context-r4.md; out-code-review.txt over the whole range; findings in FINDINGS.md. Current-checks on the branch head all clean.

STATUS: ready-for-grounder-r2

## Round 2 ruled (added 2026-11-29)
Grounder Cairn-Ground-O478 ruled round 2: 3 lens ids, all REJECTED; 0 CONFIRMED, 0 CONFLICT; no fix, no third round. GROUNDER.md (sha256 a17bc40cde28) and TRIAGE.md (sha256 227e3988c52f) copied byte for byte into docs/reports/lanes/2026-11-29/BL-MCFIX478/ (round 1's stay in ~/Buildo-scratch/lanes-20261129/BL-MCFIX478/grounder-r1/). check-lane-close --outcomes on the folder: "checked 0 ids", rc 0. No Review round 2 line added to the Final Summary (the close demands one only for a round with a CONFIRMED or CONFLICT id, check-lane-close.mjs:284; optional, left out). Not closed: one operator question on this card is open (board-ff.zsh). Status stays RUNNING.

## RR-0568: board-ff.zsh joins the card; round 3 (added 2026-11-29)
Operator, verbatim: "4. yes add it - approved" (RR-0568). scripts/board/board-ff.zsh added to both Files lines through the CLI (resolve: same six lists, exempt [], unmatched []).
- Red (ff-red.out): T13 and its twin with the task file alone: refused, 1 failed | 6 passed (7); T13 red, the twin green both ways.
- 8847d717f: board-ff.zsh line 12 became two lines (W = the newest " WARN commit refused" line of .board/board-commit.log from column 21 to 320; the merge-skipped WARN appends "; last refusal: $W" only when W is not empty; no log or an empty log leaves the line as today). Green: 7 passed (7).
- Sample status line: "6421: <sha> WARN uncommitted backlog/ changes; merge skipped; last refusal: WARN commit refused: check-lane-close: task-466: out-code-review: chunk 1 of 6 is not what git diff prints | check-lane-close: task-468: x <date> <time>".
- 01a8f1904: the Final Summary gains "Review round 2: 0 fixed, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder ~/Buildo-scratch/lanes-20261129/BL-MCFIX478/grounder-r2/GROUNDER.md; triage ~/Buildo-scratch/lanes-20261129/BL-MCFIX478/grounder-r2/TRIAGE.md" (the close counts the round as 1 + the round lines in HEAD's Final Summary, check-lane-close.mjs:287, so this round is round 3).
- Round 3 (same names): context-r5.md; out-code-review.txt over the whole range; FINDINGS.md: 5 findings (1 BUG HIGH, 1 DEFER MED, 2 DEFER LOW, 1 DEFER NIT); grounder owed. Round 2's GROUNDER.md and TRIAGE.md removed from the folder (kept byte-equal in grounder-r2/).

STATUS: ready-for-grounder-r3

## Round 3 ruled (added 2026-11-29)
Grounder Cairn-Ground-O478 ruled round 3 at fa3355637: 7 ids (5 lens, 2 its own): 4 CONFIRMED (3 LOW, 1 NIT, all pile), 3 REJECTED (the HIGH glob finding rejected by experiment under zsh -f). No fix, no further round; the two optional improvements of its FIXES.md are not made. GROUNDER.md (sha256 d7796ed30b58) and TRIAGE.md (sha256 84dc43ead6f1) copied byte for byte into the lane folder. check-lane-close --outcomes: "checked 4 ids", rc 0.
The line "Review round 3: 0 fixed, 0 task, 0 ruling, 0 wontfix, 4 pile; grounder docs/reports/lanes/2026-11-29/BL-MCFIX478/GROUNDER.md; triage docs/reports/lanes/2026-11-29/BL-MCFIX478/TRIAGE.md" belongs in the CLOSING commit, not before it: the close numbers the round as 1 + the round lines in HEAD's Final Summary (check-lane-close.mjs:287). Run in memory (outcomeErrors on the real files): with the line staged in the close and HEAD holding rounds 1-2, no Final Summary error; with the line committed first, the close demands "Review round 4" and refuses.
Not closed (status RUNNING): station suite, then the fold of the work, then the close, then the close fold (the 469/475/477 order).

Correction (2026-11-29): the round-3 GROUNDER.md was re-issued by the grounder (sha256 35f52733bf96; the refused one kept as grounder-r3/GROUNDER-v1.md, sha256 d7796ed30b58): the close strips stars and backticks from verdict lines before reading the quote (check-lane-close.mjs:139), so the two quotes ending in ":*})" for out-code-review#1 and #2 were "not on board-commit.zsh:15". Same verdicts, quotes without a star. --outcomes: checked 4 ids, rc 0.
