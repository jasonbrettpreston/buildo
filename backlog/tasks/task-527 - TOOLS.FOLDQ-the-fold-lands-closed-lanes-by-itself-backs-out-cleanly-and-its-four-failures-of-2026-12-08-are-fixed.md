---
id: TASK-527
title: >-
  TOOLS.FOLDQ - the fold lands closed lanes by itself, backs out cleanly, and
  its four failures of 2026-12-08 are fixed
status: BUILT
assignee:
  - '@lane-mctools527'
created_date: '2026-12-08T17:22:00Z'
updated_date: '2026-12-08T21:34:00Z'
labels:
  - LANE-RECORDS
milestone: m-3
dependencies: []
references:
  - docs/reports/reviews/task-527/GROUNDER-PLAN.md
  - docs/reports/reviews/task-527/TRIAGE-PLAN.md
  - docs/reports/reviews/task-527/seat-integration-1.md
  - docs/reports/reviews/task-527/seat-reality-check-1.md
  - docs/reports/reviews/task-527/seat-regression-1.md
  - compliance:agents-s5-1to3 docs/specs/00-architecture/08_agents.md
  - compliance:agents-s7-s11 docs/specs/00-architecture/08_agents.md
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
  - >-
    compliance:ms-1 backlog/milestones/m-3 -
    increment-1·d-detached-house-+-shared-report-page-.md
  - docs/reports/lanes/2026-12-08/mctools527/REPORT.md
  - docs/reports/lanes/2026-12-08/mctools527/GROUNDER.md
  - docs/reports/lanes/2026-12-08/mctools527/TRIAGE.md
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
5. `--next` folds two closed lanes in order, skips an R5-refused lane, never starts when MERGE_HEAD exists, and writes its full output to a dated file; a run lock stops two folds at once; it does not start while a station suite runs on the board or while the operator's STOP file exists (RR-0945 item 1); a lane that failed is skipped until its tip changes; a start refused for a held lock, a station run, MERGE_HEAD or STOP is logged with its reason on every tick.
6. Close check: refuses a lane whose merge-tree against the board head has conflicts outside the generated set, or whose card was edited on the board since the branch point (R6), as grounder point 5 put it and RR-0936 item 3 accepted; it fails closed when the card cannot be read.
7. (E4 fold part, RR-0945 item 3) No fold failure after the merge began prints a hand step except verifyParents' corrective merge, a merge concluded on its own or by something else, and an abort refused by a person's edit on a merged path.
(E1, the fold's board status file, and E3, the launch printout, are carried to task-528: size ruling of plan grounder Sonnet-Rule-PG527; operator RR-0946 item 2.)
Spec lines to amend (SPEC 7.4):
 Old: "A leading lane commit that registers a pre-registration alone with the card (and its panel record) is folded first as its own merge."
 New: "Leading merges of the board are walked past; a leading lane commit that registers a pre-registration alone with the card (and its panel record) is folded first as its own merge. `--next` folds each closed lane in turn, backs out its own failed merge, saves its full output, and never pushes."
 Old (practice 1): "...of a board commit the orchestrator names"
 New: "... and its proving merge comes before its last station run; a later merge needs a new close."
 Old (7.4): "the report family: the landing sample from the board's side, then seed-report-v2"
 New: each conflicted generated file first takes the board's copy, or the lane's when only the lane changed a golden's or the landing sample's authored members; one both sides changed is refused before any write; a landing sample that merged clean keeps the merged copy; then seed-report-v2 (full text: the plan, section 4 b).
 New sentence (7.2): the close also refuses a lane whose merge with the board head conflicts outside the generated set, or whose card was edited on the board since the branch point (full text: the plan, section 4 c).
Operator, RR-0945 (2026-12-08), verbatim: "yes to all - oh god another tooling card" to: the STOP hold file; a second tooling card for the plan refresh after a fold; widening this card by E1, E3 and E4 for the fold's own steps; this card in the Records lane.
Files: scripts/analysis/backlog-fold.mjs, src/tests/backlog/backlog-fold.logic.test.ts, scripts/hooks/check-lane-close.mjs, src/tests/backlog/check-lane-close.logic.test.ts, scripts/analysis/backlog-lane.mjs, src/tests/backlog/backlog-lane.logic.test.ts, scripts/board/launchd/com.maxbld.board-fold.plist, docs/specs/00-architecture/137_mcqueue.md
<!-- SECTION:DESCRIPTION:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [x] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [x] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [x] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [x] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [ ] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [x] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [x] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [ ] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [ ] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
PLAN-527-v4: TOOLS.FOLDQ, the fold lands closed lanes by itself, backs out cleanly, and its four failures of 2026-12-08 are fixed
Board HEAD c9c680ebe51236e4a5836cb7ff887f5b102a5472 (every cite below read at it). Type fix, lane mctools527, lane folder docs/reports/lanes/<date>/mctools527/. Files: the card's Description (the Files line is written once there; this plan never repeats it). v2 replaces v1: it adds the ruling on the orchestrator's enforcement items E1 to E4 (card note of 2026-12-08), section 10.
Rulings: RR-0936 (operator, verbatim, "yes to all  - if this will solve the proble"; items 1 freeze lifted for the automatic landing mode, 2 a scheduled job may fold, never pushing, never writing queue rows, 3 the narrowed close check of grounder Sonnet-Rule-S1208 point 5); RR-0762 D3 (a); RR-0842 (R5 unchanged); RR-0928; RR-0931 ("the lane is responsible for folding": met by the close-time proof of section 3; the landing stays the tool's); RR-0820. Operator, 2026-12-08, verbatim, on a saved note as the fix: "the memory wouldn't help at all - please !!". The measure: after a fold, nothing depends on the orchestrator remembering a practice. Done only when each failure of 2026-12-08 is reproduced as a test red today and green after (RR-0936 condition). E4 (fold steps) is in scope (RR-0945 item 3); E1 and E3 move to task-528 (Size ruling).

0. Line-stable rule (keeps live cites true)
Cites into backlog-fold.mjs and the other tools:
- Spec 137 7.4 (137_mcqueue.md:218), backlog-lane.mjs:173 (MERGE_LINE) and backlog-brief.logic.test.ts:163 (SP4) cite backlog-fold.mjs:208-212 and :292.
- backlog-fold.mjs:410, :413 and :491, rule-lists.mjs:777 and :803, and 08_agents.md:497 cite check-lane-close.mjs:57-70, :172-174, :604, :692-712, :1013-1015 and :1060.
- rule-lists.mjs:712 cites backlog-lane.mjs:84. backlog-lane.mjs is edited only below :173 and at :168, so :84 holds, and rule-lists.mjs is imported, never edited.
Therefore:
- Every edit in backlog-fold.mjs lines 1-292 is in place, with no net added or removed line. New logic goes into new functions after windowRefusal (:495), above the main guard.
- In check-lane-close.mjs nothing is inserted above :1106.
- The new import is a second statement on the same physical line :56, import { foldProof } from '../analysis/backlog-fold.mjs'; (no line is added, so every line below keeps its number). The import is static because check() is synchronous. backlog-fold.mjs never imports check-lane-close.mjs statically.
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
- Record the fold's own paths. Right after git merge --no-ff --no-commit returns, record the merge's own staged set once (git diff --cached --name-only, with the unmerged paths). The fold's own paths are exactly two sets: the generated set (inSet over gs.set and gs.family, the landing sample included) and that staged set. R2 proves the board clean at start (an untracked review file of another card aside, rule-lists.mjs:58-60), so no other path is the fold's.
- Stage only generated paths. Before the abort, stage (git add --, deletions included) only the paths inside the generated set whose work tree differs from the index (git diff --name-only filtered by inSet). Nothing else is staged, so a saved review file, a session's spec edit and a card edit under backlog/ stay exactly as they are.
- Why, from git's own text (man git-reset, the working, index, HEAD, target table, git 2.56.0), with the target HEAD:
- work tree B, index B, HEAD C becomes C: a staged edit is lost, so a person's path is never staged;
- work tree B, index C, HEAD C stays B: an unstaged edit on a path the merge never touched is kept;
- a path whose index differs from HEAD and whose work tree differs from the index is disallowed: the blocking case.
So a person's edit on a merged path outside the generated set still blocks the abort, and the one hand line names that path (the residual case). A writer's rewrite of a generated path is staged, and the abort ends with a clean status. The man text is not a run: FQ-D1c settles it on the host.
- Then `git merge --abort`, then remove only the untracked paths the run made (as today).
- Report HEAD, MERGE_HEAD and the status after.
- Commit filter. At the commit, `changed` (:337) keeps a tracked path only when it is inside the generated set (the merge's own paths are already in the index). `made` (the untracked paths a child created, record()) keeps a path only when it is inside the generated set or outside backlog/ and docs/reports/reviews/. So a concurrent card edit, a saved review file or a session's spec edit never rides into a fold commit, and the abort never removes it.
Tests (backlog-fold.logic.test.ts):
- FQ-D1, red today. The lane edits docs/src.txt and hand-edits docs/gen.md; the board is untouched; a family check fails (flag check-fail-report-capture, report fixture).
- Today: exit 1, "git merge --abort failed", MERGE_HEAD left (the task-522 state of 2026-12-08).
- After: exit 1, unchanged(b, before), no operator command.
- FQ-D1b. A stub writer (flag) makes three changes mid-run, then a check fails: it edits another card under backlog/tasks, creates an untracked docs/reports/reviews/task-9/seat.md, and edits a tracked docs/spec.md outside the generated set.
- After: HEAD same, no MERGE_HEAD, all three still in the tree, the two edits unstaged, the new file untracked with its text unchanged.
- In the success variant none of the three is in the fold commit.
- FQ-D1c. A stub writer rewrites a tracked generated path the merge did not touch, then a check fails. After, the status is clean (acceptance 1).
- FQ-D1d. A person's edit (flag) on a merged path outside the generated set, then a check fails: exit 1, the abort refused, MERGE_HEAD left, and the one hand line names the path (the residual case, allowed by FQ-E4).

D2. Writers crash on their own conflicted outputs.
Cause:
- R9 (:223-230) lets conflicts inside the generated set through.
- foldStep runs the writers on a tree still holding conflict markers. seed-report-v2.mjs:113 parses report-v2.decl.json; report-capture.ts:25 and report-page-capture.ts:37 parse every golden.
- Unmerged generated paths are only added after the writers (:338).
- Task-188 at daae44441: 107 conflicts (fold-hand-1208/conflicts-188-3.txt), and the seed writer met the markers (RR-0925 log).
Fix:
- New export resolveGenerated. R9 calls it at plan time, so it refuses before any write and the dry run shows it.
- It is applied right after `git merge --no-commit` (:292), before any writer, with its base taken per step as git merge-base HEAD <step sha>. At plan time the base is the merge base of the head and T as a whole.
- A both-sides authored change found at a step the plan did not refuse fails the step closed before any write (the D1 path).
- For each unmerged path in the generated set:
(a) A JSON file under the report-capture or page-golden dirs, or the landing sample. Its authored members are per family: exactly what the writer copies or reads back from the old file.
  - Report goldens (GOLDEN_DIR/<state>.<target>.json, report-capture.ts:26-31) and page goldens (PAGE_GOLDEN_DIR/<state>.<target>.json, report-page-capture.ts:38-43): author harness, spec, surface, state, target and response_fixture; rebuild rendered_tree and fingerprint.
  - The landing sample (LANDING_SAMPLE, report-page-capture.ts:142-153): authors harness, spec, surface, address, illustrative and response_fixture; rebuilds rendered_tree and fingerprint.
  - A props golden (PAGE_GOLDEN_DIR/props/*.json, report-page-capture.ts:179-199): authors only props. The writer rebuilds harness, spec, surface, state, target, response_fixture, view, lifecycle, screen, elapsed_ms and checked.
  - Any other JSON in these dirs (for example states.json): authored whole.
  - REBUILT_MEMBERS is a map from family to its rebuilt members, read from the source text of the two capture files.
  Resolution:
  - Lane's authored members equal the merge base's: take the board's copy.
  - Board's authored members equal the base's: take the lane's copy.
  - Both changed: refuse in R9, naming the path.
  - A props golden changed on both sides in props is refused (trap 9). One changed on both sides in view or response_fixture is not refused (the writer rebuilds them) and takes the board's copy.
(b) Any other generated output: the board's copy.
- Written with git show and git add. A path absent on the chosen side is removed with `git rm --cached` and an unlink. No checkout or restore (the F7 canary).
- The dry run's writers line prints "conflicted generated: n (board's copy a, lane's copy b)" in place of "landing sample from HEAD".
Tests:
- FQ-D2, red today. The task-188 shape: the 104 golden names of conflicts-188-3.txt, the decl json, the schema md and the landing sample. Both sides change rendered_tree; the lane's authored members equal the base's. The stub writers JSON.parse their inputs as the real ones do.
- Today: exit 1, "seed-report-v2.mjs --write failed" with a parse error.
- After: exit 0; 107 resolved; no <<<<<<< line at HEAD; parents [old, T].
- FQ-D2b. A golden whose response_fixture both sides changed is refused in R9 (exit 3, nothing written); dry and live stderr are equal. A lane-only authored change takes the lane's copy.
- FQ-D2c. Three cases:
- a props golden where both sides changed view resolves to the board's copy;
- one where both changed props is refused;
- a page golden where both changed rendered_tree resolves to the board's copy.
- FQ-D2d. A golden that conflicts only at the final merge.
- FQ-M. For each family the test reads the capture source and asserts that the rebuilt members of REBUILT_MEMBERS equal what the writer builds and does not copy from the old file: for report, page and landing sample, rendered_tree and fingerprint; for props goldens, every key of the written object except props. The authored set is the rest. The capture files are read, not changed.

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
- FQ-D3b controls. Each of these stops the walk: a leading merge carrying a hand change, a leading merge of a non-board branch, and a leading octopus merge (three parents).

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
- FQ-D4b. The sample merges clean with the lane changing illustrative and the board changing response_fixture. The merged copy is kept and the stub writer's throw decides: exit 1 and the board backed out clean (D1), not a silent landing.
- FQ-D4c. A conflicted sample where only the lane changed an authored member takes the lane's copy.
Re-pin F20 (backlog-fold.logic.test.ts:321):
- Its stub samples change from the landing stub to JSON with members.
- It gains two cases: a sample whose non-rebuilt member (address or illustrative) differs on both sides is refused in R9 before any write; a sample whose only difference is rendered_tree takes the board's copy.
- It keeps its assertion that sample resolution is logged before the family writers run (it is the only test that pins that order).

2. The --next mode
Usage: `node scripts/analysis/backlog-fold.mjs --next [--board <dir>] [--dry-run]`. Any other flag exits 2.

Run lock:
- Every live fold (--lane and --next) takes <board git dir>/backlog-fold.lock (`git rev-parse --git-path backlog-fold.lock`), created exclusively and holding the pid and start time.
- The lock is written whole by one exclusive create (flag wx), as the pid and the start time from ps -o lstart= -p pid.
- It is taken over when:
- the text is empty or unparseable and the file is older than 60 seconds;
- the pid is dead;
- the pid is alive and its ps start time differs from the recorded one (a recycled pid).
- Otherwise it is held: exit 3, and the summary line names the pid and the lock's age.
- The 60 seconds is derived (no ruling gives it). Pending the operator's view, a no changes the constant only.

Refuses to start (exit 3, nothing merged, one summary-log line):
- a MERGE_HEAD or index.lock on the board;
- the station lock, read with stationLockError(board) of rule-lists.mjs. It is added to the existing rule-lists.mjs import line of backlog-fold.mjs, in place; the file is imported, never edited; no second parser; the path follows HOME, so a test sets HOME. A lock naming the board, an unreadable lock and a lock not in the push station's form each refuse (fail closed). The fold prints this refusal after its own prefix, backlog-fold: refused: N6:, because stationLockError's text says a save is refused;
- <board>/.board/STOP exists (RR-0945 item 1).
A refused start never retries inside the run. The dead cases (a crashed suite's lock, a killed git's index.lock, a residual MERGE_HEAD, a forgotten STOP file) need the operator. So every refused start writes its reason and the age of the blocking file (mtime) into its summary line on every tick (section 2, Output).

Steps:
1. Candidates: liveLanes(board) at stage "closed, fold owed", read from the card at the lane worktree HEAD (laneStage :76-83).
2. Order: by the close commit's committer time (the R4 search, :192-193), oldest first; ties by lane name.
3. Skip a lane with a failure marker for its tip (~/Buildo-scratch/folds/failed/<lane>-<tip9>.txt).
4. For each lane:
 - planFold. A refusal (R5 included) skips the lane, logged.
 - Then the F11 re-read (:393), then foldStep through the real hooks.
 - On success, record the shas and the owed station and queue lines.
 - On a failure the step is backed out (D1) and landed steps stay. Write the marker once and stop (exit 1).
Child bounds (--next only):
- Each child of a --next run has a bound CHILD_MAX_MS: 30 minutes for a writer or a check, and 60 minutes for the commit child. These are derived (no ruling gives them); pending the operator's view, a no changes the constants only.
- On expiry, state.signal is set to TIMEOUT, the child gets SIGTERM and after 10 seconds SIGKILL, and the existing stop() path runs fail() (the D1 abort). The marker is written and the run exits 1 with the lock released.
- --lane runs keep no bound.
- Test FQ-N11: foldNext takes childMaxMs as a parameter; a stub child that sleeps past a test-sized bound ends exit 1, with no MERGE_HEAD, the marker written and the lock released.
5. A lane whose worktree is gone is not seen; it is folded with --lane by hand.

Output:
- ~/Buildo-scratch/folds/<YYYY-MM-DD>/fold-<HHMMSS>-<pid>.txt: every plan and refusal, and every child's argv, exit code and full output. Written whenever at least one candidate was seen, refusal lines included; a run with no candidate writes only its summary line.
- --lane live runs write the same file.
- One summary line per run in ~/Buildo-scratch/folds/fold-next.log: the time, the exit code, the landed count and, for a refused start or a refused candidate, the first refusal text of each.
- --next --dry-run writes nothing.
- It never pushes (F7 canary). It never writes queue rows (owed rows printed, F19 form). It never runs the station.

Scheduled job:
- New scripts/board/launchd/com.maxbld.board-fold.plist (precedent: com.maxbld.board-commit and scripts/board/board-commit.zsh:1-18).
- ProgramArguments: /opt/homebrew/opt/node@24/bin/node /Users/brettpreston_macmini/Buildo-wt-board/scripts/analysis/backlog-fold.mjs --next.
- An EnvironmentVariables dict in the plist with PATH set to /opt/homebrew/opt/node@24/bin:/opt/homebrew/bin:/usr/bin:/bin:/usr/sbin:/sbin (the value board-commit.zsh:5 exports; the precedent for the key is com.maxbld.board-browser-6421.plist:8; no wrapper script, no new file).
- StartInterval 1200. RunAtLoad false. Output to <board>/.board/board-fold.out (.gitignore:122).
- Loaded by the operator, once, in his own terminal:
cp ~/Buildo-wt-board/scripts/board/launchd/com.maxbld.board-fold.plist ~/Library/LaunchAgents/ && launchctl load -w ~/Library/LaunchAgents/com.maxbld.board-fold.plist

Who sees what:
- A session sees only its command text. lane-guard B4 (:121-124) and B5 (:125-131) match git subcommands written in the command; `node .../backlog-fold.mjs --next` holds none, and the tool's own git calls are child processes the hook never sees. A2 (:59-76) is for Agent calls only. B2 (:91-99) stops a session from creating or removing a STOP file.
- The launchd job is not a Claude session, so no hook or classifier sees it, and lane-guard needs no change.
- Commit hooks:
- each fold step's commit runs the whole .husky/pre-commit (Spec 137 7.4) and the mcbylaws gate (cite-arms.mjs:187, :157, :193);
- commit-msg: check-task-files exempts the merge (check-task-files.mjs:11); check-lane-close skips a move whose blob is MERGE_HEAD's (check-lane-close.mjs:1033).
- board-commit waits on MERGE_HEAD and index.lock (board-commit.zsh:11-12).
- board-ff.zsh (every 600 s, git merge --ff-only) is not changed:
- with MERGE_HEAD present, git refuses a merge itself (you have not concluded your merge);
- after the first landing the board holds unpushed commits, so its WARN ff-only refused line is the normal state;
- each step reads HEAD at its own start and verifyParents compares to it, so a fast-forward between two steps is seen.
Test FQ-N3b, in backlog-fold.logic.test.ts (not board-jobs): board-ff.zsh runs with BOARD_ROOT on a fixture board that holds a MERGE_HEAD and has a remote ahead; HEAD, index and MERGE_HEAD are unchanged. The git refusal under MERGE_HEAD is UNVERIFIED until this test runs. If it fails, add the MERGE_HEAD skip to board-ff.zsh and put that file on the Files line (a Description change asked for first).
Tests: FQ-N1 to FQ-N9 and FQ-O, as in v1:
- N1: two lanes in order.
- N2: an R5 skip, then the fold on the next run.
- N3: MERGE_HEAD means no start.
- N3b: board-ff under MERGE_HEAD changes nothing (above).
- N4: lock.
- N4b: an empty lock, an unparseable lock past the age, and a live pid with a different start time are each taken over.
- N5: failure marker and stop.
- N6: SUITE.lock.
- N6b: an unreadable lock and an odd-form lock are refusals, not "no lock".
- N7: plist: ProgramArguments, StartInterval 1200, RunAtLoad false, and the EnvironmentVariables PATH holding node@24/bin and /opt/homebrew/bin.
- N8: STOP (RR-0945 item 1).
- N9: dry run writes nothing.
- N10: a modified docs/reports/reviews file at start gives exit 3 with R2 named in the summary line.
- N11: the child bound (above).
- O: the full writer output in the file.
- O2: a run where every candidate is refused at R5 writes the dated file and names each reason in the summary line.

3. The narrowed close check (acceptance 6; RR-0936 item 3)
Where: check-lane-close.mjs, in check(), directly after the closing brace of the if (laneAssign && full) block (:1106; the block spans :1100-:1106 and its :1103 line is the launch-ancestor refusal). It is a statement of the same per-task loop, with cwd = process.cwd(), boardRef, boardFile (the board's card path, :1085) and L in scope. It runs only when L is set, so a card without a lane assignee, a lane with no launch commit and the merge-blob skip are passed over before it.
What it checks: unless the board ref is an ancestor of HEAD, it calls foldProof({ cwd, head: boardRef, tip: 'HEAD', cardRel: boardFile }), the R9 and R6 code planFold uses. It refuses:
(a) merge-tree conflicts outside the generated set, or a both-sides authored change;
(b) the card blob changed on the board since the merge base (R6, grounder point 5).
The refusal names the paths, the board sha and the remedy. It is fail closed.
- foldProof refuses (fail closed) when the card blob is empty at the head or at the merge base. The close check passes the board's card path boardFile, not the lane's.
- foldProof runs every git call through gitIn (gitFreeEnv), so the hook's GIT_INDEX_FILE and related variables never reach it.
- The refusal text ends: merge the board into the lane, then close again.
- A lane that touched a file the board also changed is now refused at close, where it used to be refused only at fold. That is the consequence of the check RR-0936 item 3 accepted.
Protected path: rule-lists.json:32 lists the check. Spec 137:212 says the change lands in a commit before the close, enforced at check-lane-close.mjs:1052-1054. RR-0936 item 3 is the operator's word on the content.
Tests: FC1 to FC5, as in v1:
- FC1: a same-line conflict is refused.
- FC2: a generated-only board change is accepted.
- FC3: HEAD already contains the board.
- FC4: the card was edited on the board.
- FC5: a fold-merge commit is skipped.
- FC6: a lane cut from an older board with no conflict and no card edit still closes.
- FC7: the board renamed the card since the branch point; the close is refused as edited.
- FC8: the proof runs with GIT_INDEX_FILE set, as in the hook, and answers from the lane.
- FQ-CIRC: the two modules load in either order (node -e import of each first), and a text assertion that backlog-fold.mjs holds no static import of check-lane-close.mjs.
Stated cost: every commit-msg run (.husky/commit-msg:7) now loads backlog-fold.mjs, so a syntax error there blocks every commit, the fix included. The pre-commit typecheck and the fold test are the guard.

4. Spec 137 lines to amend
Each old text is on the page at c9c680ebe.
(a) 7.4, :218, verbatim: "A leading lane commit that registers a pre-registration alone with the card (and its panel record) is folded first as its own merge."
New: "Leading merges of the board are walked past; a leading lane commit that registers a pre-registration alone with the card (and its panel record) is folded first as its own merge. `--next` folds each closed lane in turn, backs out its own failed merge, saves its full output, and never pushes (dated 2026-12-08, task-527; operator, verbatim, RR-0936 "yes to all  - if this will solve the proble"; before it the walk stopped at a leading board merge and planned no pre-registration step; the launchd job com.maxbld.board-fold runs --next, loaded by the operator)."
(b) 7.4, :218: "the report family: the landing sample from the board's side, then seed-report-v2" is replaced by:
"the report family: each conflicted generated file first takes the board's copy, or the lane's when only the lane changed a golden's or the landing sample's authored members, and one both sides changed is refused before any write; a landing sample that merged clean keeps the merged copy (dated 2026-12-08, task-527, RR-0936; before it the landing sample was always taken from the board's side); then seed-report-v2"
Also: "it stages the paths its own writers changed and undoes its own unfinished merge".
The merge sentence at the end of the line is untouched (L3, SP4).
(c) 7.2, :212, one new sentence: "The close also refuses a lane whose merge with the board head conflicts outside the generated set, or whose card was edited on the board since the branch point (dated 2026-12-08, task-527; RR-0936 item 3)."
(d) Practice 1. Prior text kept. One note is appended to line 137_mcqueue.md:154: "Dated note 2026-12-08 (M-246, prior text kept; task-527, lane mctools527; operator, verbatim, RR-0936 "yes to all  - if this will solve the proble"): practice 1's last clause now reads "the orchestrator sends rulings as text; the lane makes the board merges into its own worktree, of a board commit the orchestrator names, and its proving merge comes before its last station run; a later merge needs a new close"."
The brief carries the same clause (backlog-lane.mjs:168, in place).
Pins that stay true: backlog-lane.logic.test.ts:399, :408, :410-412, :440; FW8; SP1, SP2, SP4; KT1 and the 7.6 hash. L2 gains one assertion.
Generated files that move: none. The system map row 137 holds the title only (00_system_map.md:22), and the rule-lists page holds no Spec 137 text.

5. What this card must not change, and the proof
Not changed: R4 (:188-198); R5 and windowRefusal (:199-203, :424-495); the review range and coverageOf (check-lane-close.mjs:183); the four close keys and the table; push rules and --push-check (:141-156); hand folds; the proving merge practice as a gate (still a practice; the close check proves its effect); report-page-capture.ts; save-report and plan-prep (rule-lists.mjs untouched).
New code in backlog-fold.mjs keeps the words push, reset, stash, checkout, switch, restore, --amend, --no-verify and --force out of every quoted argv and message string (the --next usage text, the lock and TIMEOUT messages included); F7 stays green unchanged.
Tests that stay green unchanged:
- backlog-fold.logic.test.ts: F1-F19 and F20b-F23 (incl. F2, F14, F18 R4; F3 R5; F7 canary; F13; F17, F17b; F19); FW1-FW12; LV1; PK1-PK3; F20 re-pinned only as in D4.
- check-lane-close.logic.test.ts: the whole file.
- backlog-lane.logic.test.ts: L2, L3, SO1, and every existing launch-gate case.
- backlog-brief.logic.test.ts: SP1, SP2, SP4, KT1, KT2.
- board-jobs.logic.test.ts.
- backlog-next.logic.test.ts (its --lanes view is unchanged).
- hooks-composition.infra.test.ts.

6. Commits, size, lens set
The Files line is the Description's (D-1). Generated outputs moved: none. Every commit carries Task: task-527 and Operator-Ruling: RR-0936, is red first with red evidence in the lane folder, and has no row ids in its message.
1. fix(137_mcqueue): the fold stages its own writers' changes before it undoes its merge, keeps a cleanly merged landing sample, and never commits a board edit made during it (task-527 commit 1, D1 and D4)
2. fix(137_mcqueue): the fold resolves conflicted generated files before its writers read them and walks past a leading board merge to the pre-registration steps (task-527 commit 2, D2 and D3)
3. fix(137_mcqueue): the fold's --next mode, its run lock, its full output file and the launchd job com.maxbld.board-fold (task-527 commit 3)
4. fix(137_mcqueue): a lane's close proves its fold: a conflict with the board head outside the generated set, or its card edited on the board, refuses the close (task-527 commit 4, protected path, landed before the close)
5. fix(137_mcqueue): practice 1 says the proving merge comes before the last station run, and the brief says it (task-527 commit 5)
Then the station suite on commit 5, the review inputs, the review, a separate grounder, and the close (records only).
Size, estimated from precedent folds measured with git diff <fold>^1 <fold> outside docs/reports and backlog:
- task-516 fold 390bbd278: 46,168 characters for 270 changed lines, about 171 per line.
- task-498 fold 51177d4d9: 260,078 for 2,051 lines.
- task-493 fold 7fec3208e: 152,983 for 873 lines.
The plan-review folds add about 40 lines of code and about 130 lines of tests, about 29,000 characters. With E1, E3, FQ-D2r, FQ-D3r and FQ-D4r moved to task-528 (grounder size ruling), the parts are as follows, derived from the plan's own per-line figure, not measured; at the bound, not under it:
- Part 1, about 70,000: backlog-fold.mjs, the plist, Spec 137, backlog-lane.mjs, check-lane-close.mjs.
- Part 2, about 80,000: the four test files.
Stop and ask if the measured review range (check-lane-close.mjs --review-diff task-527) exceeds 160,000 or either part exceeds 80,000. If that happens, the next to move to task-528 are FQ-N3b, FQ-N10, then FC7 and FC8. Never moved: a defect test (FQ-D1 to FQ-D4), --next, the run lock, the close check and the Spec 137 text. Nothing is trimmed.
Lens set (rule-lists.mjs:278-287, type fix): plan: error-paths; out: code-review; compliance lists resolved with milestone letter 1: agents-s5-1to3, agents-s7-s11, eng-all, plan-protocol, inc-1, ms-1. The card needs milestone m-3 (as tasks 498, 509 and 516) before launch; resolve refuses a fix task without one.
Known traps: Spec 137 §7.6 sha256:dd765dcdab10
Known traps:
1: not applicable, no test count of backlog-fold, check-lane-close or backlog-lane tests is pinned anywhere (grep of src, scripts and .husky at c9c680ebe)
2: applies, section 4 last line and section 6: no generated output moves; the system map and rule-lists page --check prove it
3: applies, section 6 commit subjects carry no row id; M-246 appears only inside the Spec 137 note text
4: applies, every cite read at c9c680ebe; section 0 keeps the cited lines of the tools stable (rule-lists.mjs:712 included); report-page-capture.ts (task-519's Files) is read, not changed
5: not applicable, no page-table key is added or removed and no golden or fixture file is edited in the repository
6: not applicable, the one new file is under scripts/board/launchd, outside the chk3 component globs of policy-config.json:3-8
7: applies, section 1 D4 (F20 re-pin and its two new cases), section 4 pins, section 5 list of tests that stay green
8: applies, section 2: the stage from the lane card at its worktree HEAD, the order from the close commit time, the station lock (stationLockError) and STOP read at run start, the lock's pid start time from ps
9: applies, section 1 D2: the props golden authors only `props` (its writer is the mobile binding, asserted by mobile/__tests__/reportScreens.golden.test.ts), never overwritten
10: applies, the Files line is written once in the Description (D-1); this plan refers to it
11: applies, section 2: one output file per run under a new name, one failure marker per lane tip, the lock written whole by one exclusive create, the summary log append only
12: not applicable, the change has no user interface; the fold tool, a hook, the launch command and a launchd job only
13: not applicable, no no-value or placeholder copy shown to a user; tool output lines only
14: applies, section 5: F19 (owed station and queue lines, no queue write) and F13 (verifyParents) stay green and are kept by --next

7. Risks and what stops each
- Fold while lanes build: they share only the object store; R5 is unchanged.
- Fold while the operator pushes (7.5): a station suite on the board means no start. The STOP file (RR-0945 item 1) covers the gap between the station pass and `git push`.
- Two folds at once: the run lock, plus R2 and the F11 re-read.
- Lane closed on a stale board: the close-time proof at close; later, a R9 or R6 refusal skips the lane with the reason; oldest close first.
- Disk: no worktree is made; outputs are about 1 MB per run at most, in scratch; an ENOSPC writer failure is backed out by D1.
- A person's edit on a path the merge itself changed, outside the generated set, during a fold: the abort refuses, and the line names the path (one of the four hand cases, E4 below; FQ-D1d).
- A repeat failure is skipped until the lane's tip changes.
- Other board writers (save-report, plan-prep; rule-lists.mjs is imported, not edited):
- A modified or staged file of theirs in docs/reports/reviews makes R2 refuse a fold. An untracked review file of any card does not (rule-lists.mjs:58-60). --next logs that reason in its dated file and summary line (section 2).
- plan-prep's commit phase checks only index.lock, so a plan-prep commit during a fold's MERGE_HEAD would conclude the merge. The step-3 check (backlog-fold.mjs:342-345) catches it as the concluded-by-something-else hand case.
- Making plan-prep and save-report refuse during a live fold is rule-lists.mjs work for task-528, whose text is to say so (section 11). Test FQ-N10.
- Between two --next steps no MERGE_HEAD exists, so board-commit may commit backlog/ then. Each step reads HEAD at its own start and verifyParents compares to it, so that commit is harmless inside a lane's merges. Between runs, R2 and the F11 re-read refuse a dirty backlog/ or a moved head.

8. Operator questions
Q1, Q2 and Q3 of v2 are answered: RR-0945, verbatim, "yes to all - oh god another tooling card".
Q4 of v3 is answered: RR-0946 item 2 (operator, verbatim, "1 y 2whatever is recommended - just get it done 3. launch now"); E1 moves to task-528 with E3, as the grounder recommended.
Operator questions: none.
Pending (derived, not questions; a no changes the constants only): the child bounds of 30 and 60 minutes (section 2) and the lock age of 60 seconds (section 2).

9. The Implementation Notes proposal (first note) and route grounder Sonnet-Route-P519 section 4: OUT of task-527, to the second card. Reasons as v1 section 9:
- protected rule-lists.mjs;
- the write-once rule, which needs the operator;
- a re-made lens still needs a grounder;
- size;
- the four-failures condition.
Mechanical: a cite whose 20-plus character quote occurs exactly once at the new head is re-pointed; a lens whose list material sha changed is re-made; the Plan hash is recomputed.
Grounder or orchestrator: a quote not found or found twice; every finding of a re-made lens; the round-block lines from TRIAGE-PLAN.md.

10. The enforcement items E1 to E4 (orchestrator's reading, card note 2026-12-08): ruled here

E1, OUT, to task-528 (size ruling; ruled RR-0946 item 2). The full text is in section 11.

E2, OUT, to task-528 (RR-0945 item 2; lands right after task-527).
- What: `plan-prep refresh --task N --lane L` changes rule-lists.mjs (protected, rule-lists.json:32) and save-report's write-once rule (Spec 137:212).
- Cost there: rule-lists.mjs about +200 lines, tests about +250, a Spec 137 :212 note; about 80,000 to 100,000 characters, its own two-part review.
- Order:
- The second card lands after task-527. It reads E1's status file to know which cards to refresh.
- Its fold step runs only the mechanical part (moved cites, re-made changed lenses, successor names).
- It sends a re-made lens's new findings to a separate grounder and never rules them itself (Spec 08 section 7 rule 4).
- Until it lands, a refused start or candidate is visible in this card's dated file and summary line.

E3, OUT, to task-528 (size ruling). The full text is in section 11.

E4, SPLIT. In task-527: no fold step needs a hand step.
- After D1 to D4, the only hand lines the fold still prints after the merge began (exit 1) are four named cases:
- verifyParents' corrective merge (:100);
- "the merge was concluded by something else" (:345);
- the abort refused because a person edited a merged path outside the generated set (:281, section 7, FQ-D1d);
- git merge concluded on its own (:295, kept as a hand case, same class as :345).
- The exit-3 refusals before any write (R5 :484, R6 :207, R7 :212, R9 :230) also print by hand and are outside E4. Under --next they skip the lane and log; the lane merges the board and closes again, or a person folds by hand (hand folds are not in scope).
- Test FQ-E4 runs every exit-1 failure test of this file and asserts that by hand appears only on the four lines named, matched by their fixed text, so a new by hand line fails it.
- Cost: about +15 test lines.
OUT, to task-528: no placement of a plan-review file needs a hand copy (successor names; RR-0945 item 2).

What still depends on a person after task-527 lands (said plainly):
- the operator loads the job once;
- the operator pushes (B4);
- the orchestrator writes queue rows (RR-0936 item 2 keeps that from the job);
- the dead start cases of section 2 (a crashed suite's lock, a killed git's index.lock, a residual MERGE_HEAD, a forgotten STOP file), named with their age in the summary line on every tick;
- the orchestrator or a separate grounder refreshes a waiting plan, until task-528 lands. task-528 also carries E1 and E3, which print that need at every fold and every launch.

11. Carried to task-528
1. E1, the fold's board status file.
- After each landed lane, --next and --lane call planGateAt (check-lane-close.mjs:897-909, read-only, dynamic import as backlog-next.mjs:59) on the new board HEAD. It covers every LATER or WAITS card that has docs/reports/reviews/<id>/GROUNDER-PLAN.md at HEAD, with the lane from that file's Lane header (backlog-next.mjs:74 form).
- The gate result is for the card as on disk and the review folder at HEAD (planGateAt reads the card with readItems).
- It rewrites, whole, a status file of its own, ~/Buildo-scratch/backlog-pilot/BOARD-STATUS-FOLD.txt. Not BOARD-STATUS.txt, which auto-board.zsh rewrites whole every 10 minutes; board-ff.zsh:4-7 keeps its own file for the same reason.
- The status file is written to a temp name and renamed.
- Content: one header line (board sha, time, the push check result from liveLanes) and one line per card: id, lane, "gate ok" or "refused n", and the first refusal line. The same lines are appended to the run's dated output file.
- --dry-run prints the lines and writes nothing. --next also refreshes the file when it lands nothing but the board head changed since the file was written.
- A gate read error is written as that card's line, and the fold still exits 0.
- Tests:
- FQ-E1a: refused after a rule-list fold; no line for a card without a review folder.
- FQ-E1b: a read error is written as that card's line.
- FQ-E1c: --dry-run writes no status file.
- Spec 137 7.4 status-file clause: after "and never pushes" in the new 7.4 text of task-527 section 4 (a), add "; after each landing it writes the launch gate result of every waiting card with a plan review folder to its own board status file".
2. E3, the launch command.
- backlog-lane.mjs, in its gate block (:91-94; additions below :173), prints two lines before the plan gate result, in dry and live runs alike:
- "push: <the push check verdict and its blocking lanes>", from a new pushState() export of backlog-fold.mjs that reuses liveLanes and leaves pushCheck untouched;
- "waiting cards: <the E1 status file's header time and its refused count>", or "waiting cards: no status since <sha>" when the file is older than the board HEAD.
- E3 prints no status for a missing or unparseable file.
- Information only: no new refusal.
- Tests:
- LE3a: both lines before "plan gate ok".
- LE3b: the push line names an unfolded lane.
- LE3c: a stale file is said.
- Spec 137 7.2 sentence: "The launch command prints the push check and the fold's board status before its plan gate result."
3. The three real-history tests, read only, it.skipIf the objects are absent; git show and git diff only, no object written:
- FQ-D2r: for head 13fcaa2b3 and T daae44441, every path changed on both sides is inside generatedSet(head), and resolveGenerated picks the board's copy for each.
- FQ-D3r: the walk over ec9039cf9..daae44441 with head 8fe7d41a3 gives steps 5d95ed2b2 and 1ef17af2d.
- FQ-D4r: for 217f9d763 and 0dbc9a6cf the landing sample is not a both-sides path; the lane blob holds the fill and the board blob does not.
4. plan-prep and save-report refuse during a live fold. rule-lists.mjs (protected) checks MERGE_HEAD and the fold's run lock (<board git dir>/backlog-fold.lock) before any write or commit, not only index.lock (rule-lists.mjs:928). So a plan-prep commit can no longer conclude a fold's merge (today caught only as backlog-fold.mjs:342-345's hand case).
5. E2 and E4 placement: plan-prep refresh with successor file names (RR-0945 item 2), as section 10 E2.
6. If the stop of section 6 trips: FQ-N3b, FQ-N10, then FC7 and FC8, in that order.

Plan review round 1: 28 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-527/GROUNDER-PLAN.md; triage docs/reports/reviews/task-527/TRIAGE-PLAN.md
plan-error-paths#2 MED folded A refused start neve
plan-error-paths#3 HIGH folded Each child of a --ne
plan-error-paths#4 MED folded The lock is written
integration#1 HIGH folded Stage only generated
integration#2 HIGH folded keeps a tracked path
reality-check#1 MED folded A props golden chang
reality-check#2 HIGH folded Nothing else is stag
reality-check#4 MED folded An EnvironmentVariab
regression#1 HIGH folded Any other JSON in th
regression#2 MED folded It gains two cases:
regression#3 HIGH folded FQ-D1b. A stub write
regression#4 MED folded the only hand lines
regression#5 MED folded foldProof refuses (f
regression#6 MED folded foldProof runs every
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-08 (orchestrator; a proposal for the planner and the plan grounder to rule, not part of the approved draft): on 2026-12-08 a re-pointed plan review file for task-519 could not be placed: save-report refuses an existing name (trap 11) and the session may not copy it by hand; the operator placed it (RR-0941, commit 649103546), and a re-made single lens then needed a whole new round. Consider whether this card, or a later one, gives the review tool a step that re-points moved cites and re-makes one lens after a fold. Operator on closing, verbatim: 'the lane is responsible for folding' (RR-0931).

Dated note 2026-12-08 (operator feedback, verbatim: 'how do you stay on track and follow your own rules above - most likely you will forget about this in 10 minutes and then make the same mistake - does the tooling card runnning help with this.' and, on a saved note as the answer: 'the memory wouldn't help at all - please !!'). The orchestrator's reading, for the planner and the plan grounder to rule, not yet approved scope: the practices that failed today must be enforced by the tools, not remembered. Proposed as acceptance items: (E1) after each landing the fold itself runs the launch dry run on every waiting card that has a review folder and writes the result (card, refusal count, first refusal) into the board status file, so the true state is printed, never recalled; (E2) the refresh of a waiting plan's records is a tool step (plan-prep refresh, route grounder Sonnet-Route-P519), run by the fold, with moved cites done mechanically and only a changed rule list's new findings sent to a grounder; (E3) the launch output prints the push state and the waiting cards' state so a launch is never reported ready without them; (E4) no step of a fold, a refresh or a placement needs a file copied by hand. Measured today: four folds made the gate refuse tasks 519 (43 lines), 521 (48), 485 (32), 132 (21).

2026-12-08 taken on the board at lane launch (lane mctools527, worktree /Users/brettpreston_macmini/Buildo-wt-mctools527, branch wf2/mctools527), RR-0240

2026-12-08 lane mctools527, commit 1: D1, D4 and D2 land together (deviation from plan section 6, which puts D2 with D3 in commit 2): the F20 re-pin and FQ-D4c take a conflicted landing sample through resolveGenerated, so D4's removal of the HEAD write cannot be green without D2; commit 2 then carries D3 alone. Red evidence in the lane folder (red-1.out).

2026-12-08 commit 1 landed 72834f5e4 (D1, D2, D4; red: lane folder red-1.out, 12 failed; green: green-1.out, 65 passed). Commit 2: D3, the leading board merge walked past (FQ-D3, FQ-D3b).

2026-12-08 commit 2 landed ed25e6971 (D3; red: red-2.out, 2 failed, FAIL:C:no-rules; green: green-2.out, 67 passed). Commit 3: --next, the run lock, the dated output file and summary line, the child bounds, the launchd job com.maxbld.board-fold, FQ-E4, and the Spec 137 7.4 text (a) and (b).

2026-12-08 commit 3 landed 1ca9a6158 (--next, run lock, output, launchd job, FQ-E4, Spec 137 7.4 (a) and (b); red: red-3.out, 15 failed; green: green-3.out, 84 passed; FQ-N3b was green before the change: git refuses the board-ff fast-forward under MERGE_HEAD, so board-ff.zsh needs no change). Commit 4: the close proves the fold (protected path, its own commit before the close), FC1 to FC8, FQ-CIRC, Spec 137 7.2 (c).

2026-12-08 commit 4 landed 0ae137d7e (protected path, its own commit: the close proves the fold; red: red-4.out, 4 failed (FC1, FC4, FC7, FC8); green: green-4.out, 413 passed). Commit 5: practice 1 in Spec 137 (note on 137_mcqueue.md:154) and in the brief (backlog-lane.mjs:168), L2 gains the assertions.

2026-12-08 commit 5 landed 5036f0d13 (practice 1 in Spec 137 and the brief; red: red-5.out, L2 failed; green: green-5.out, 132 passed). Review range measured before the station: check-lane-close.mjs --review-diff task-527 = 138,742 characters (8 files: code and spec 71,223, tests 67,505), under the 160,000 stop; nothing moved to task-528.

2026-12-08 review round 1 inputs: STATION PASS afaa2c981; context-r3.md; code-review lens in two parts (lens-input), 13 findings (p1: 6, p2: 7) listed in docs/reports/lanes/2026-12-08/mctools527/FINDINGS.md. Grounder owed: a separate grounder rules every finding in docs/reports/lanes/2026-12-08/mctools527/GROUNDER.md; the lane rules none.

2026-12-08 session 2: grounder Sonnet-Rule-OG527 ruled the 13 round-1 findings (8 CONFIRMED, 5 REJECTED). Fold commit A: out-code-review-p1#2 (a lock holding a live pid with no start time is held; FQ-N4c), p1#5 (a failed git add before the abort is named as that; FQ-D1e), p1#6 (comment wording). GROUNDER.md is not placed until the folds, the station and round 2 are done (orchestrator route ruling).

2026-12-08 fold A landed e541b5447 (red: red-6.out, FQ-D1e and FQ-N4c failed; green: green-6.out). Fold commit B: out-code-review-p1#4 (a throw after the merge began backs out through fail(); main and foldNext keep the child output and the summary names the throw; FQ-O3; injection: a lane directory at the seed writer's path makes the step's generatedSet read throw EISDIR after the merge began, the grounder's getter trick not used).

2026-12-08 fold B landed 16f3e2018 (red: red-7.out, FQ-O3 failed with the board left mid-merge; green: green-7.out). Fold commit C, tests only: out-code-review-p2#1 (FQ-E4 runs its own exit-1 shapes and is the first block of the file), p2#2 (the source filter exempts only the refusal return shape; planted line), p2#4 (a missing FQ-M anchor throws naming it), p2#6 (the FC board commits pass commit.gpgsign=false; FC1 signing case). Red: the new cases with the old helpers.

2026-12-08 fold C landed 19b6b1770 (tests only; red: red-8.out; green: green-8.out). Proving merge 9aeaa8c2a of board commit 90559fdb9, no conflict. STATION PASS 9aeaa8c2a. Round 2 inputs on the whole range (146,044 characters, context-r4.md), same names: 9 findings (p1: 5, p2: 4) in docs/reports/lanes/2026-12-08/mctools527/FINDINGS.md; round 1 outputs kept in the lane scratch folder round1/. Round 2 grounder owed; GROUNDER.md is placed once, last.

2026-12-08 close (lane mctools527): round 2 grounder Sonnet-Rule-OG527 at 3d2899386: 4 CONFIRMED all LOW, piled (p1#2, p1#3, p1#4, p2#2; for task-528, listed to the orchestrator), 5 REJECTED. GROUNDER.md placed once by save-report (6e035466f). STATION PASS on 9aeaa8c2a, after which only records changed. The card holds its acceptance in the Description (no acceptance checklist to tick); the evidence per item is in the Final Summary. DoD 6 (queue row) is the orchestrator's; DoD 9 and 10 left open (the card names no principles; the close-out reply is the hand-back).
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Review round 1: 8 fixed, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder /Users/brettpreston_macmini/Buildo-scratch/lanes-20261208/mctools527/GROUNDER-527-final.md (round 1 as issued by Sonnet-Rule-OG527 at bc3566451, sha256 246e1bfc1c78, never placed in the lane folder); triage /Users/brettpreston_macmini/Buildo-scratch/lanes-20261208/mctools527/TRIAGE-r1.md (fixes e541b5447, 16f3e2018, 19b6b1770; STATION PASS on 9aeaa8c2a)

task-527: commits 72834f5e4 (D1, D2, D4), ed25e6971 (D3), 1ca9a6158 (--next, run lock, output, launchd job, E4, Spec 137 7.4), 0ae137d7e (the close proves the fold, protected path), 5036f0d13 (practice 1), afaa2c981 and bc3566451 (review round 1 records), e541b5447, 16f3e2018, 19b6b1770 (round 1 fixes), 9aeaa8c2a (board merge 90559fdb9; STATION PASS ~/Buildo-scratch/push-station/pass/9aeaa8c2a7af96cd2287c42bb515014c0cd8f977.pass), 3d2899386 (round 2 records), a4a6c299b, 6e035466f; hooks green on every work commit, red then green per test (lane scratch red-N.out, green-N.out). Acceptance evidence: 1 FQ-D1, FQ-D1b, FQ-D1c, FQ-D1d; 2 FQ-D2 (107 conflicts), FQ-D2b to D2d, FQ-M; 3 FQ-D3, FQ-D3b; 4 FQ-D4, FQ-D4b, FQ-D4c; 5 FQ-N1 to FQ-N11, FQ-N3b, FQ-N4b, FQ-N4c, FQ-N6b, FQ-O, FQ-O2, FQ-O3; 6 FC1 to FC8, FQ-CIRC; 7 FQ-E4, FQ-D1e. Open facts, not passes: --next has never run on the real board; the launchd job com.maxbld.board-fold is not loaded (the operator loads it once after the fold); the second-layer catch in foldNext (a throw out of fail itself) has no test; the lock takeover race the grounder noted (two ticks on the same stale lock) is not fixed; the three derived constants (child bounds 30 and 60 minutes, lock age 60 seconds) are pending the operator's view.

Review round 2: 0 fixed, 0 task, 0 ruling, 0 wontfix, 4 pile; grounder docs/reports/lanes/2026-12-08/mctools527/GROUNDER.md; triage docs/reports/lanes/2026-12-08/mctools527/TRIAGE.md
<!-- SECTION:FINAL_SUMMARY:END -->
