---
id: TASK-527
title: >-
  TOOLS.FOLDQ - the fold lands closed lanes by itself, backs out cleanly, and
  its four failures of 2026-12-08 are fixed
status: LATER
assignee:
  - '@lane'
created_date: '2026-12-08T17:22:00Z'
updated_date: '2026-12-08T17:49:00Z'
labels:
  - LANE-RECORDS
milestone: m-3
dependencies: []
priority: high
type: fix
ordinal: 3990
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Drafted by grounder Sonnet-Rule-S1208 (~/Buildo-scratch/queues-20261113/grounder-strategy-1208.txt.last), placed as written. Approved by the operator, RR-0936 (2026-12-08), verbatim: "yes to all  - if this will solve the proble" to: lift the tooling freeze for the automatic landing mode; a scheduled job may run the fold while he is away (it never pushes and never writes queue rows); accept the narrowed close check. The card is not done until each of the four failures of 2026-12-08 is shown fixed (his condition: "if this will solve the problem").

What it brings: Closing a lane no longer needs the operator's hands. Four defects that broke today's folds are fixed (the tool's own abort, generated files read while conflicted, a leading board merge, lane-added sample fills dropped). A `--next` mode folds closed lanes one after another, each on the then-current board, saves the full output, and on any failure backs itself out and reports. Lanes keep building meanwhile.
Type: fix
Rulings quoted: RR-0762 D3 (a) "the fold command may undo its own unfinished merge"; RR-0842 "Q2 yes" (R5 stays as is); RR-0928 "two days in a row a fold left the board needing him"; RR-0933 "1 yes"; RR-0544 "larger cards work better with the process"; RR-0820 "lane merges yes". Operator, 2026-12-08: "this would defeat the purpose of the lanes".
What is built: backlog-fold.mjs R1 to R9, a prereg-first two-step merge, --dry-run, the abort path, --push-check; the board-commit job waits on MERGE_HEAD.
Not in scope: push (B4); queue rows (orchestrator); any change to R4, R5 or the review range; hand folds; the lane's own proving merge (already practice 1).
Acceptance:
1. D1: with the landing sample written and unstaged, a failed step ends with the board at its old head and a clean status, no operator command.
2. D2: a fold whose merge conflicts in the decl json and the page goldens takes the board's copy, regenerates, and the writers exit 0 (task-188 case: 107 conflicts).
3. D3: a lane whose first commit merges the board folds with its pre-registration step planned; the commit gate accepts (task-188 at 0a045bb4d, 13fcaa2b3, be89b3751).
4. D4: fills the lane added to the landing sample survive; no "cloned value left unfilled" (task-522, 9cb835a0d).
5. `--next` folds two closed lanes in order, skips an R5-refused lane, never starts when MERGE_HEAD exists, and writes its full output to a dated file; a run lock stops two folds at once; it does not start while a station suite runs on the board or while the operator's STOP file exists (RR-0945 item 1); a lane that failed is skipped until its tip changes.
6. Close check: refuses a lane whose merge-tree against the board head has conflicts outside the generated set, or whose card was edited on the board since the branch point (R6), as grounder point 5 put it and RR-0936 item 3 accepted.
7. (E1, RR-0945 item 3) After each landing the fold rewrites its own board status file with the launch gate result of every waiting card that has a plan review folder.
8. (E3, RR-0945 item 3) The launch command prints the push check and the waiting cards' state before its gate result.
9. (E4 fold part, RR-0945 item 3) No fold failure prints a hand step except verifyParents' corrective merge, a merge concluded by something else, and a board edit made on a merged path during the fold.
Spec lines to amend (SPEC 7.4):
 Old: "A leading lane commit that registers a pre-registration alone with the card (and its panel record) is folded first as its own merge."
 New: "Leading merges of the board are walked past; a leading lane commit that registers a pre-registration alone with the card (and its panel record) is folded first as its own merge. `--next` folds each closed lane in turn, backs out its own failed merge, saves its full output, and never pushes."
 Old (practice 1): "...of a board commit the orchestrator names"
 New: "... and its proving merge comes before its last station run; a later merge needs a new close."
 Old (7.4): "the report family: the landing sample from the board's side, then seed-report-v2"
 New: each conflicted generated file first takes the board's copy, or the lane's when only the lane changed a golden's or the landing sample's authored members; one both sides changed is refused before any write; a landing sample that merged clean keeps the merged copy; then seed-report-v2 (full text: the plan, section 4 b).
 New sentence (7.2): the close also refuses a lane whose merge with the board head conflicts outside the generated set, or whose card was edited on the board since the branch point; the launch command prints the push check and the fold's board status before its plan gate result (full text: the plan, section 4 c).
 7.4 also gains the status-file clause of E1 (the plan, section 4 a).
Operator, RR-0945 (2026-12-08), verbatim: "yes to all - oh god another tooling card" to: the STOP hold file; a second tooling card for the plan refresh after a fold; widening this card by E1, E3 and E4 for the fold's own steps; this card in the Records lane.
Files: scripts/analysis/backlog-fold.mjs, src/tests/backlog/backlog-fold.logic.test.ts, scripts/hooks/check-lane-close.mjs, src/tests/backlog/check-lane-close.logic.test.ts, scripts/analysis/backlog-lane.mjs, src/tests/backlog/backlog-lane.logic.test.ts, scripts/board/launchd/com.maxbld.board-fold.plist, docs/specs/00-architecture/137_mcqueue.md
<!-- SECTION:DESCRIPTION:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [ ] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [ ] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [ ] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [ ] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [ ] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [ ] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [ ] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [ ] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [ ] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
PLAN-527-v2: TOOLS.FOLDQ, the fold lands closed lanes by itself, backs out cleanly, and its four failures of 2026-12-08 are fixed
Board HEAD c9c680ebe51236e4a5836cb7ff887f5b102a5472 (every cite below read at it). Type fix, lane mctools527, lane folder docs/reports/lanes/<date>/mctools527/. Files: the card's Description (the Files line is written once there; this plan never repeats it). v2 replaces v1: it adds the ruling on the orchestrator's enforcement items E1 to E4 (card note of 2026-12-08), section 10.
Rulings: RR-0936 (operator, verbatim, "yes to all  - if this will solve the proble"; items 1 freeze lifted for the automatic landing mode, 2 a scheduled job may fold, never pushing, never writing queue rows, 3 the narrowed close check of grounder Sonnet-Rule-S1208 point 5); RR-0762 D3 (a); RR-0842 (R5 unchanged); RR-0928; RR-0931 ("the lane is responsible for folding": met by the close-time proof of section 3; the landing stays the tool's); RR-0820. Operator, 2026-12-08, verbatim, on a saved note as the fix: "the memory wouldn't help at all - please !!". The measure: after a fold, nothing depends on the orchestrator remembering a practice. Done only when each failure of 2026-12-08 is reproduced as a test red today and green after (RR-0936 condition). E1, E3 and E4 (fold steps) are in scope only on the operator's yes to Q3.

0. Line-stable rule (keeps live cites true)
Cites into backlog-fold.mjs:
- Spec 137 7.4 (137_mcqueue.md:218), backlog-lane.mjs:173 (MERGE_LINE) and backlog-brief.logic.test.ts:163 (SP4) cite backlog-fold.mjs:208-212 and :292.
- backlog-fold.mjs:410, :413 and :491, rule-lists.mjs:777 and :803, and 08_agents.md:497 cite check-lane-close.mjs:57-70, :172-174, :604, :692-712, :1013-1015 and :1060.
Therefore:
- Every edit in backlog-fold.mjs lines 1-292 is in place, with no net added or removed line. New logic goes into new functions after windowRefusal (:495), above the main guard.
- In check-lane-close.mjs nothing is inserted above :1103. The new import is appended to the existing import line :56.
- backlog-lane.mjs is edited only below :173, except :168 in place.
- Test FQ-L pins :292 and :208-212.
- Fallback if this cannot hold: re-point all three cite sites in the same commit. That adds src/tests/backlog/backlog-brief.logic.test.ts to Files, a Description change asked for first.

1. The four defects (cause, fix, test red today and green after)

D1. The tool's own abort is blocked by its own unstaged write.
Cause:
- foldStep writes the landing sample from HEAD into the work tree without staging it (backlog-fold.mjs:316-320).
- On 2026-12-08 the merge had changed that path (index differs from HEAD; lane blob b47903d7e). A writer then failed. fail() runs `git merge --abort` (:279-280), which is `reset --merge` and refuses a merged path with unstaged changes.
- The tool printed "recover by hand: git merge --abort (the operator)" (:281). The board was left mid-merge (RR-0927 log; recovered by `git add -u` then `git merge --abort`, RR-0928 log).
- Any writer that rewrites a path the merge changed hits the same block.
Fix, inside fail() (:275-289, in place; the helper is new, after :495):
- At merge start, record the work-tree-versus-index dirty set (normally empty).
- Before the abort, stage only the paths that became dirty during the run and are not under backlog/. Writers never write backlog/; the board browser and sessions do.
- Then `git merge --abort`, then remove only the untracked paths the run made (as today).
- Report HEAD, MERGE_HEAD and the status after.
- At the commit, `changed` (:337) leaves out backlog/ paths outside the merge's own staged set, so a concurrent card edit never rides into a fold commit.
Tests (backlog-fold.logic.test.ts):
- FQ-D1, red today. The lane edits docs/src.txt and hand-edits docs/gen.md; the board is untouched; a family check fails (flag check-fail-report-capture, report fixture).
- Today: exit 1, "git merge --abort failed", MERGE_HEAD left (the task-522 state of 2026-12-08).
- After: exit 1, unchanged(b, before), no operator command.
- FQ-D1b. A stub writer (flag) edits another card under backlog/tasks mid-run, then a check fails. After: HEAD same, no MERGE_HEAD, the edit still in the tree, unstaged. In the success variant the edit is not in the fold commit.

D2. Writers crash on their own conflicted outputs.
Cause:
- R9 (:223-230) lets conflicts inside the generated set through.
- foldStep runs the writers on a tree still holding conflict markers. seed-report-v2.mjs:109 parses report-v2.decl.json; report-capture.ts:25 and report-page-capture.ts:37 parse every golden.
- Unmerged generated paths are only added after the writers (:338).
- Task-188 at daae44441: 107 conflicts (fold-hand-1208/conflicts-188-3.txt), and the seed writer met the markers (RR-0925 log).
Fix:
- New export resolveGenerated, called by R9 at plan time (so it refuses before any write and the dry run shows it) and applied right after `git merge --no-commit` (:292), before any writer.
- For each unmerged path in the generated set:
(a) a JSON file under the report-capture or page-golden dirs, or the landing sample. The members other than REBUILT_MEMBERS (rendered_tree, fingerprint) are its authored members.
  - Lane's authored members equal the merge base's: take the board's copy.
  - Board's authored members equal the base's: take the lane's copy.
  - Both changed: refuse in R9, naming the path.
  - The carried `props` member of the props/ goldens is authored (trap 9), so a both-sides change there fails closed.
(b) any other generated output: the board's copy.
- Written with git show and git add. A path absent on the chosen side is removed with `git rm --cached` and an unlink. No checkout or restore (the F7 canary).
- The dry run's writers line prints "conflicted generated: n (board's copy a, lane's copy b)" in place of "landing sample from HEAD".
Tests:
- FQ-D2, red today. The task-188 shape: the 104 golden names of conflicts-188-3.txt, the decl json, the schema md and the landing sample. Both sides change rendered_tree; the lane's authored members equal the base's. The stub writers JSON.parse their inputs as the real ones do.
- Today: exit 1, "seed-report-v2.mjs --write failed" with a parse error.
- After: exit 0; 107 resolved; no <<<<<<< line at HEAD; parents [old, T].
- FQ-D2b. A golden whose response_fixture both sides changed is refused in R9 (exit 3, nothing written); dry and live stderr are equal. A lane-only authored change takes the lane's copy.
- FQ-D2r, real history, read only (it.skipIf the objects are absent). For head 13fcaa2b3 and T daae44441, every path changed on both sides is inside generatedSet(head), and resolveGenerated picks the board's copy for each. It uses git show and git diff only and writes no object.
- FQ-M. REBUILT_MEMBERS is exactly the members report-capture.ts and report-page-capture.ts build in their `next` objects (source read), and `props` is not one of them. The capture files are read, not changed.

D3. A leading board merge hides the pre-registration steps.
Cause:
- The walk (:232-243) runs `git diff-tree --no-commit-id --name-only -r`. For a merge commit that prints nothing, so the walk breaks with no steps.
- Task-188's first first-parent commit is 28e059388 (parents fe7238f5d, ec9039cf9). The dry run planned "1 merge(s)" (fold-hand-1208/dry-188.txt).
- The gate refused FAIL:C:no-rules (cite-arms.mjs:157, :193; only a prereg-only commit passes alone, solePrereg :104-110, :187).
- The hand fold landed it as 0a045bb4d, 13fcaa2b3 and be89b3751.
Fix: on the existing lines, step past a first-parent commit when all three hold:
- it has two parents;
- its second parent is an ancestor of the board head;
- its tree equals `git merge-tree --write-tree <c^1> <c^2>`.
Otherwise stop, as today.
Tests:
- FQ-D3, red today. The lane's first commit merges a later board commit, then a prereg with its panel record and the card, then a second prereg with the card, then the work, then the close. A fixture pre-commit flag "prereg-gate" refuses a staged non-prereg path while HEAD holds no coa-expected/prereg-* file, printing FAIL:C:no-rules.
- Today: one merge, refused, exit 1, the board clean.
- After: three merges, parents [old, c0], [s1, c1], [s2, T], exit 0.
- FQ-D3b controls. A leading merge carrying a hand change, and a leading merge of a non-board branch, each stop the walk.
- FQ-D3r, real history, read only (skipIf). The walk over ec9039cf9..daae44441 with head 8fe7d41a3 gives steps 5d95ed2b2 and 1ef17af2d.

D4. The landing sample taken from HEAD drops fills the lane added.
Cause:
- backlog-fold.mjs:316-320 always overwrites the landing sample with HEAD's copy.
- Task-522 added illustrative.common["size.row.value#R+15"] (lane blob at 0dbc9a6cf). The board blob 53c8553ea at 217f9d763 lacks it.
- report-page-capture.ts:77 throws "landing sample: o4.size.row.value (R+15) is a cloned value left unfilled" (fold-hand-1208/try1-12.txt). The hand fold 9cb835a0d passed on the merged copy (RR-0931).
- report-page-capture.ts is a correct guard and is not changed.
Fix: delete the HEAD write (:316-320, in place). A sample that merged clean keeps the merged copy; a conflicted sample goes through resolveGenerated.
Tests:
- FQ-D4, red today. The task-522 shape: the lane adds the fill and the board leaves the sample alone; the stub throws the real :77 text when the fill is missing.
- Today: exit 1, then the abort fails and MERGE_HEAD is left.
- After: exit 0, and the fill is at HEAD.
- FQ-D4r, real, read only (skipIf). For 217f9d763 and 0dbc9a6cf the sample is not a both-sides path; the lane blob holds the fill and the board blob does not.
Re-pin: F20 (backlog-fold.logic.test.ts:321). Its stub samples change `{"landing":...}` to `{"rendered_tree":...}`, so the board's copy is chosen by D2's rule.

2. The --next mode
Usage: `node scripts/analysis/backlog-fold.mjs --next [--board <dir>] [--dry-run]`. Any other flag exits 2.

Run lock:
- Every live fold (--lane and --next) takes <board git dir>/backlog-fold.lock (`git rev-parse --git-path backlog-fold.lock`), created exclusively and holding the pid and start time.
- A dead pid's lock is taken over. A held lock means exit 3.

Refuses to start (exit 3, nothing merged, one summary-log line):
- a MERGE_HEAD or index.lock on the board;
- ~/Buildo-scratch/SUITE.lock whose owner line names the board worktree;
- (only if Q1 is yes) <board>/.board/STOP exists.

Steps:
1. Candidates: liveLanes(board) at stage "closed, fold owed", read from the card at the lane worktree HEAD (laneStage :76-83).
2. Order: by the close commit's committer time (the R4 search, :192-193), oldest first; ties by lane name.
3. Skip a lane with a failure marker for its tip (~/Buildo-scratch/folds/failed/<lane>-<tip9>.txt).
4. For each lane:
 - planFold. A refusal (R5 included) skips the lane, logged.
 - Then the F11 re-read (:393), then foldStep through the real hooks.
 - On success, record the shas and the owed station and queue lines, then run the E1 board-state pass (section 10).
 - On a failure the step is backed out (D1) and landed steps stay. Write the marker once and stop (exit 1).
5. A lane whose worktree is gone is not seen; it is folded with --lane by hand.

Output:
- ~/Buildo-scratch/folds/<YYYY-MM-DD>/fold-<HHMMSS>-<pid>.txt: every plan and refusal, and every child's argv, exit code and full output. Written only when a lane was planned.
- --lane live runs write the same file.
- One summary line per run in ~/Buildo-scratch/folds/fold-next.log.
- --next --dry-run writes nothing.
- It never pushes (F7 canary). It never writes queue rows (owed rows printed, F19 form). It never runs the station.

Scheduled job:
- New scripts/board/launchd/com.maxbld.board-fold.plist (precedent: com.maxbld.board-commit and scripts/board/board-commit.zsh:1-18).
- ProgramArguments: /opt/homebrew/opt/node@24/bin/node /Users/brettpreston_macmini/Buildo-wt-board/scripts/analysis/backlog-fold.mjs --next.
- PATH as board-commit.zsh:5. StartInterval 1200. RunAtLoad false. Output to <board>/.board/board-fold.out (.gitignore:122).
- Loaded by the operator, once, in his own terminal:
cp ~/Buildo-wt-board/scripts/board/launchd/com.maxbld.board-fold.plist ~/Library/LaunchAgents/ && launchctl load -w ~/Library/LaunchAgents/com.maxbld.board-fold.plist

Who sees what:
- A session sees only its command text. lane-guard B4 (:121-124) and B5 (:125-131) match git subcommands written in the command; `node .../backlog-fold.mjs --next` holds none, and the tool's own git calls are child processes the hook never sees. A2 (:59-76) is for Agent calls only. B2 (:91-99) stops a session from creating or removing a STOP file.
- The launchd job is not a Claude session, so no hook or classifier sees it, and lane-guard needs no change.
- Commit hooks:
- each fold step's commit runs the whole .husky/pre-commit (Spec 137 7.4) and the mcbylaws gate (cite-arms.mjs:187, :157, :193);
- commit-msg: check-task-files exempts the merge (check-task-files.mjs:11); check-lane-close skips a move whose blob is MERGE_HEAD's (check-lane-close.mjs:1033).
- board-commit waits on MERGE_HEAD and index.lock (board-commit.zsh:11-12).
Tests: FQ-N1 to FQ-N9 and FQ-O, as in v1:
- N1: two lanes in order.
- N2: an R5 skip, then the fold on the next run.
- N3: MERGE_HEAD means no start.
- N4: lock.
- N5: failure marker and stop.
- N6: SUITE.lock.
- N7: plist.
- N8: STOP (if Q1).
- N9: dry run writes nothing.
- O: the full writer output in the file.

3. The narrowed close check (acceptance 6; RR-0936 item 3)
Where: check-lane-close.mjs, after :1103, for a lane task with a launch commit.
What it checks: unless the board ref is an ancestor of HEAD, it calls foldProof({ cwd, head: boardRef, tip: 'HEAD', cardRel }), the R9 and R6 code planFold uses. It refuses:
(a) merge-tree conflicts outside the generated set, or a both-sides authored change;
(b) the card blob changed on the board since the merge base (R6, grounder point 5).
The refusal names the paths, the board sha and the remedy. It is fail closed.
Protected path: rule-lists.json:32 lists the check. Spec 137:212 says the change lands in a commit before the close, enforced at check-lane-close.mjs:1052-1054. RR-0936 item 3 is the operator's word on the content.
Tests: FC1 to FC5, as in v1:
- FC1: a same-line conflict is refused.
- FC2: a generated-only board change is accepted.
- FC3: HEAD already contains the board.
- FC4: the card was edited on the board.
- FC5: a fold-merge commit is skipped.

4. Spec 137 lines to amend
Each old text is on the page at c9c680ebe.
(a) 7.4, :218, verbatim: "A leading lane commit that registers a pre-registration alone with the card (and its panel record) is folded first as its own merge."
New: "Leading merges of the board are walked past; a leading lane commit that registers a pre-registration alone with the card (and its panel record) is folded first as its own merge. `--next` folds each closed lane in turn, backs out its own failed merge, saves its full output, and never pushes; after each landing it writes the launch gate result of every waiting card with a plan review folder to its own board status file (dated 2026-12-08, task-527; operator, verbatim, RR-0936 "yes to all  - if this will solve the proble"; before it the walk stopped at a leading board merge and planned no pre-registration step; the launchd job com.maxbld.board-fold runs --next, loaded by the operator)."
The status-file clause stands only on Q3 yes.
(b) 7.4, :218: "the report family: the landing sample from the board's side, then seed-report-v2" is replaced by:
"the report family: each conflicted generated file first takes the board's copy, or the lane's when only the lane changed a golden's or the landing sample's authored members, and one both sides changed is refused before any write; a landing sample that merged clean keeps the merged copy (dated 2026-12-08, task-527, RR-0936; before it the landing sample was always taken from the board's side); then seed-report-v2"
Also: "it stages the paths its own writers changed and undoes its own unfinished merge".
The merge sentence at the end of the line is untouched (L3, SP4).
(c) 7.2, :212, one new sentence: "The close also refuses a lane whose merge with the board head conflicts outside the generated set, or whose card was edited on the board since the branch point (dated 2026-12-08, task-527; RR-0936 item 3)."
On Q3 yes it also gets: "The launch command prints the push check and the fold's board status before its plan gate result (task-527)."
(d) Practice 1. Prior text kept. One note is appended to line 137_mcqueue.md:154: "Dated note 2026-12-08 (M-246, prior text kept; task-527, lane mctools527; operator, verbatim, RR-0936 "yes to all  - if this will solve the proble"): practice 1's last clause now reads "the orchestrator sends rulings as text; the lane makes the board merges into its own worktree, of a board commit the orchestrator names, and its proving merge comes before its last station run; a later merge needs a new close"."
The brief carries the same clause (backlog-lane.mjs:168, in place).
Pins that stay true: backlog-lane.logic.test.ts:399, :408, :410-412, :440; FW8; SP1, SP2, SP4; KT1 and the 7.6 hash. L2 gains one assertion.
Generated files that move: none. The system map row 137 holds the title only (00_system_map.md:22), and the rule-lists page holds no Spec 137 text.

5. What this card must not change, and the proof
Not changed: R4 (:188-198); R5 and windowRefusal (:199-203, :424-495); the review range and coverageOf (check-lane-close.mjs:183); the four close keys and the table; push rules and --push-check (:141-156; E3 reads liveLanes, it does not change the check); hand folds; the proving merge practice as a gate (still a practice; the close check proves its effect); report-page-capture.ts; save-report and plan-prep (rule-lists.mjs untouched).
Tests that stay green unchanged:
- backlog-fold.logic.test.ts: F1-F19 and F20b-F23 (incl. F2, F14, F18 R4; F3 R5; F7 canary; F13; F17, F17b; F19); FW1-FW12; LV1; PK1-PK3; F20 re-pinned only as in D4.
- check-lane-close.logic.test.ts: the whole file.
- backlog-lane.logic.test.ts: L2, L3, SO1, and every existing launch-gate case (E3 only adds lines before the gate result).
- backlog-brief.logic.test.ts: SP1, SP2, SP4, KT1, KT2.
- board-jobs.logic.test.ts.
- backlog-next.logic.test.ts (its --lanes view is unchanged).
- hooks-composition.infra.test.ts.

6. Commits, size, lens set
The Files line is the Description's (D-1). Generated outputs moved: none. Every commit carries Task: task-527 and Operator-Ruling: RR-0936, is red first with red evidence in the lane folder, and has no row ids in its message.
1. fix(137_mcqueue): the fold stages its own writers' changes before it undoes its merge, keeps a cleanly merged landing sample, and never commits a board edit made during it (task-527 commit 1, D1 and D4)
2. fix(137_mcqueue): the fold resolves conflicted generated files before its writers read them and walks past a leading board merge to the pre-registration steps (task-527 commit 2, D2 and D3)
3. fix(137_mcqueue): the fold's --next mode, its run lock, its full output file and the launchd job com.maxbld.board-fold (task-527 commit 3)
4. fix(137_mcqueue): after each landing the fold writes the launch gate state of every waiting reviewed card to its own board status file, and the launch command prints the push check and that state first (task-527 commit 4, E1 and E3; only on Q3 yes)
5. fix(137_mcqueue): a lane's close proves its fold: a conflict with the board head outside the generated set, or its card edited on the board, refuses the close (task-527 commit 5, protected path, landed before the close)
6. fix(137_mcqueue): practice 1 says the proving merge comes before the last station run, and the brief says it (task-527 commit 6)
Then the station suite on commit 6, the review inputs, the review, a separate grounder, and the close (records only).
Size, estimated from precedent folds measured with git diff <fold>^1 <fold> outside docs/reports and backlog:
- task-516 fold 390bbd278: 46,168 characters for 270 changed lines, about 171 per line.
- task-498 fold 51177d4d9: 260,078 for 2,051 lines.
- task-493 fold 7fec3208e: 152,983 for 873 lines.
Without E1 and E3: about 730 changed lines, about 125,000 to 140,000 characters. With them: about +110 lines, about +20,000, so about 145,000 to 160,000.
Parts:
- Part 1, about 75,000: backlog-fold.mjs, the plist, Spec 137, backlog-lane.mjs, check-lane-close.mjs.
- Part 2, about 80,000: the four test files.
Stop and ask if the measured review range (check-lane-close.mjs --review-diff task-527) exceeds 160,000 or either part exceeds 80,000. If that happens, E3 and its tests move to the second card (section 10), not trimmed.
Lens set (rule-lists.mjs:278-287, type fix): plan: error-paths; out: code-review; compliance lists resolved with milestone letter 1: agents-s5-1to3, agents-s7-s11, eng-all, plan-protocol, inc-1, ms-1. The card needs milestone m-3 (as tasks 498, 509 and 516) before launch; resolve refuses a fix task without one.
Known traps: Spec 137 §7.6 sha256:dd765dcdab10
Known traps:
1: not applicable, no test count of backlog-fold, check-lane-close or backlog-lane tests is pinned anywhere (grep of src, scripts and .husky at c9c680ebe)
2: applies, section 4 last line and section 6: no generated output moves; the system map and rule-lists page --check prove it
3: applies, section 6 commit subjects carry no row id; M-246 appears only inside the Spec 137 note text
4: applies, every cite read at c9c680ebe; section 0 keeps the cited lines of both tools stable; report-page-capture.ts (task-519's Files) is read, not changed
5: not applicable, no page-table key is added or removed and no golden or fixture file is edited in the repository
6: not applicable, the one new file is under scripts/board/launchd, outside the chk3 component globs of policy-config.json:3-8
7: applies, section 1 D4 (F20 re-pin), section 4 pins, section 5 list of tests that stay green
8: applies, sections 2 and 10: the stage from the lane card at its worktree HEAD, the order from the close commit time, SUITE.lock and STOP at run start, the gate state from planGateAt at the new board HEAD after each landing
9: applies, section 1 D2: the carried `props` member is authored (its writer is the mobile binding, asserted by mobile/__tests__/reportScreens.golden.test.ts), never overwritten
10: applies, the Files line is written once in the Description (D-1); this plan refers to it
11: applies, sections 2 and 10: one output file per run under a new name, one failure marker per lane tip, the status file rewritten whole by its one writer, the summary log append only
12: not applicable, the change has no user interface; the fold tool, a hook, the launch command and a launchd job only
13: not applicable, no no-value or placeholder copy shown to a user; tool output lines only
14: applies, section 5: F19 (owed station and queue lines, no queue write) and F13 (verifyParents) stay green and are kept by --next

7. Risks and what stops each
- Fold while lanes build: they share only the object store; R5 is unchanged.
- Fold while the operator pushes (7.5): a station suite on the board means no start; Q1's STOP file covers the gap between the station pass and `git push`; otherwise the operator unloads the job before pushing.
- Two folds at once: the run lock, plus R2 and the F11 re-read.
- Lane closed on a stale board: the close-time proof at close; later, a R9 or R6 refusal skips the lane with the reason; oldest close first.
- Disk: no worktree is made; outputs are about 1 MB per run at most, in scratch; an ENOSPC writer failure is backed out by D1.
- A board-browser edit on a path the merge itself changed during a fold: the abort may refuse, and the line names the path (the one residual hand case, E4 below).
- A repeat failure is skipped until the lane's tip changes.
- E1 cost per landing: planGateAt per waiting reviewed card, read-only, a few seconds each. It never blocks the fold, never writes the repo, and a gate read error is written as that card's line.

8. Operator questions (yes/no)
Q1. May the fold job skip its run while a STOP file you create at ~/Buildo-wt-board/.board/STOP exists, so you can hold it before a push? Recommend yes. No ruling covers a hold; Spec 137 7.5; RR-0936 "verify saftey check".
Q2. May the plan-review refresh after a fold be its own second tooling card, with the freeze lifted for it and numbered successor names allowed in place of "a name is written once"? Every re-made lens's findings would still be ruled by a separate grounder. Recommend yes (Spec 137:212; RR-0936 lifted the freeze for the landing mode only).
Q3. Widen task-527 to include enforcement items E1, E3 and E4 for the fold's own steps, with E2 and E4 for placing review files going to the second card of Q2, landing right after task-527? Recommend yes.

9. The Implementation Notes proposal (first note) and route grounder Sonnet-Route-P519 section 4: OUT of task-527, to the second card. Reasons as v1 section 9:
- protected rule-lists.mjs;
- the write-once rule, which needs the operator;
- a re-made lens still needs a grounder;
- size;
- the four-failures condition.
Mechanical: a cite whose 20-plus character quote occurs exactly once at the new head is re-pointed; a lens whose list material sha changed is re-made; the Plan hash is recomputed.
Grounder or orchestrator: a quote not found or found twice; every finding of a re-made lens; the round-block lines from TRIAGE-PLAN.md.

10. The enforcement items E1 to E4 (orchestrator's reading, card note 2026-12-08): ruled here

E1, IN (on Q3 yes): after each landing, the fold writes the true state of every waiting card.
- What: after each landed lane, --next and --lane call planGateAt (check-lane-close.mjs:897-909, read-only, dynamic import as backlog-next.mjs:59) on the new board HEAD. It covers every LATER or WAITS card that has docs/reports/reviews/<id>/GROUNDER-PLAN.md at HEAD, with the lane from that file's Lane header (backlog-next.mjs:74 form).
- Where: it rewrites, whole, a status file of its own, ~/Buildo-scratch/backlog-pilot/BOARD-STATUS-FOLD.txt.
- Not BOARD-STATUS.txt, because auto-board.zsh rewrites that file whole every 10 minutes. board-ff.zsh:4-7 keeps its own file for the same reason.
- Content: one header line (board sha, time, the push check result from liveLanes) and one line per card: id, lane, "gate ok" or "refused n", and the first refusal line.
- The same lines are appended to the run's dated output file.
- --dry-run prints the lines and writes nothing. --next also refreshes the file when it lands nothing but the board head changed since the file was written.
- Cost: backlog-fold.mjs about +45 lines, tests about +50; about 15,000 characters; no new file.
- Tests:
- FQ-E1a: after a fold that changes a rule-list document, a waiting reviewed card's line reads "refused" with its first refusal, and a waiting card without a review folder has no line.
- FQ-E1b: a gate read error is written as that card's line, and the fold still exits 0.
- FQ-E1c: --dry-run writes no status file.
- Why in: it is the measure the operator named. After a fold the state is printed by the tool, never recalled.

E2, OUT, to the second card (Q2; lands right after task-527).
- What: `plan-prep refresh --task N --lane L` changes rule-lists.mjs (protected, rule-lists.json:32) and save-report's write-once rule (Spec 137:212).
- Cost there: rule-lists.mjs about +200 lines, tests about +250, a Spec 137 :212 note; about 80,000 to 100,000 characters, its own two-part review.
- Order:
- The second card lands after task-527. It reads E1's status file to know which cards to refresh.
- Its fold step runs only the mechanical part (moved cites, re-made changed lenses, successor names).
- It sends a re-made lens's new findings to a separate grounder and never rules them itself (Spec 08 section 7 rule 4).
- Until it lands, E1's file names every card needing a refresh, so none is reported ready by memory.

E3, IN (on Q3 yes): the launch command cannot report ready without the push state and the waiting cards' state.
- What: backlog-lane.mjs, in its gate block (:91-94; additions below :173), prints two lines before the plan gate result, in dry and live runs alike:
- "push: <the push check verdict and its blocking lanes>", from a new pushState() export of backlog-fold.mjs after :495 that reuses liveLanes and leaves pushCheck untouched;
- "waiting cards: <the E1 status file's header time and its refused count>", or "waiting cards: no status since <sha>" when the file is older than the board HEAD.
- Information only: no new refusal (R5, the gate and push rules are unchanged).
- Cost: backlog-lane.mjs about +12 lines, backlog-fold.mjs about +15, tests about +30; about 6,000 characters.
- Tests:
- LE3a: a launch dry run prints both lines before "plan gate ok".
- LE3b: with an unfolded live lane, the push line names it.
- LE3c: with a stale status file, the waiting line says so.

E4, SPLIT. In task-527: no fold step needs a hand step.
- After D1 to D4, the only hand lines the fold still prints are three named residual cases:
- verifyParents' corrective merge (:100);
- "the merge was concluded by something else" (:345);
- a board-browser edit on a merged path (section 7).
- Test FQ-E4 runs every failure test of this file and asserts that "by hand" appears only in those three.
- Cost: about +15 test lines.
OUT, to the second card: no placement of a plan-review file needs a hand copy (successor names; Q2).

What still depends on a person after task-527 lands (said plainly):
- the operator loads the job once;
- the operator pushes (B4);
- the orchestrator writes queue rows (RR-0936 item 2 keeps that from the job);
- the orchestrator or a separate grounder refreshes a waiting plan, until the second card lands. E1 and E3 make the need visible at every fold and every launch.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-08 (orchestrator; a proposal for the planner and the plan grounder to rule, not part of the approved draft): on 2026-12-08 a re-pointed plan review file for task-519 could not be placed: save-report refuses an existing name (trap 11) and the session may not copy it by hand; the operator placed it (RR-0941, commit 649103546), and a re-made single lens then needed a whole new round. Consider whether this card, or a later one, gives the review tool a step that re-points moved cites and re-makes one lens after a fold. Operator on closing, verbatim: 'the lane is responsible for folding' (RR-0931).

Dated note 2026-12-08 (operator feedback, verbatim: 'how do you stay on track and follow your own rules above - most likely you will forget about this in 10 minutes and then make the same mistake - does the tooling card runnning help with this.' and, on a saved note as the answer: 'the memory wouldn't help at all - please !!'). The orchestrator's reading, for the planner and the plan grounder to rule, not yet approved scope: the practices that failed today must be enforced by the tools, not remembered. Proposed as acceptance items: (E1) after each landing the fold itself runs the launch dry run on every waiting card that has a review folder and writes the result (card, refusal count, first refusal) into the board status file, so the true state is printed, never recalled; (E2) the refresh of a waiting plan's records is a tool step (plan-prep refresh, route grounder Sonnet-Route-P519), run by the fold, with moved cites done mechanically and only a changed rule list's new findings sent to a grounder; (E3) the launch output prints the push state and the waiting cards' state so a launch is never reported ready without them; (E4) no step of a fold, a refresh or a placement needs a file copied by hand. Measured today: four folds made the gate refuse tasks 519 (43 lines), 521 (48), 485 (32), 132 (21).
<!-- SECTION:NOTES:END -->
