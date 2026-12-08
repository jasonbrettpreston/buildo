# Review context for task-527 (no plan id) written 2026-12-08 by backlog-brief.mjs (round 4)

## Task
task-527 TOOLS.FOLDQ - the fold lands closed lanes by itself, backs out cleanly, and its four failures of 2026-12-08 are fixed
status: RUNNING · milestone: m-3 · assignee: @lane-mctools527 · labels: LANE-RECORDS

## Description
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

## Acceptance criteria

## Implementation Plan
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

## Implementation Notes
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

## References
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
- compliance:ms-1 backlog/milestones/m-3 - increment-1·d-detached-house-+-shared-report-page-.md

## Documents
- (none)

## Decisions in force (titles; the ones this task names carry the operator's words)
- RR-0005 2026-11-18 · Operator direction: page-level lot information in increme
- RR-0087 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0315 Plan: go on sections A and B; tasks added to Increment 1B
- RR-0316 Plan: close check folded as built
- RR-0317 Plan: review enforcement only
- RR-0318 Plan: section E accepted
- RR-0319 C2 failed compute: error screen with Try again, not counted
- RR-0320 C3 legal line at the bottom of the phone search page
- RR-0321 D13 semi page buttons 48 px is the operator ruling
- RR-0322 C5 engine numbers to every paying user at once
- RR-0323 D1 freshness compare left until stored records exist
- RR-0324 Semi page cache write accepted as built
- RR-0088 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0325 Phone keeps its 3 retries (reading)
- RR-0326 Web search legal line at the bottom (reading)
- RR-0327 Page structure to table-driven pages: the five items go ahead
- RR-0328 The app is not in use, in development
- RR-0329 Task 370 dropped from Increment 1B (reading of the answer)
- RR-0330 Six-row table as put, including task-348 answered (reading)
- RR-0331 Report meter stays in the lookup route
- RR-0332 A McFix task may file under the McFrontend row that built what it fixes
- RR-0333 A task is not complete until it works
- RR-0334 Five reviewer-input items agreed, existing mechanisms first
- RR-0092 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0335 Rule 3 two-commit close for lane build and fix tasks
- RR-0336 Items 0 to 8 approved for task-399 and task-375
- RR-0337 Two binding checks added to the existing tasks, full panel on them
- RR-0338 Low-priority findings go to a review pile; Reality-Check and Integration on the additions
- RR-0339 Hardening rounds are warranted and bounded
- RR-0340 Four uncovered parts of the six steps go into the plans, with a second pass
- RR-0341 Loading screen gives up after 60 seconds
- RR-0342 Regression and Reality-Check seats in the lane protocol, by their written triggers
- RR-0343 Compliance documents on a task are labelled as compliance
- RR-0344 Reviews re-run; BUILT needs an output review; seats on plans
- RR-0099 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0345 Pre-launch steps by hand for task-375 then scripted
- RR-0346 The lane fixes and closes a grounder verifies the orchestrator routes
- RR-0347 Reality-Check runs when it cannot be told that no figure changes
- RR-0348 The tool-having seats run on the plan only
- RR-0349 Starting shape compliance on plan and output
- RR-0350 Build authorized tonight open questions grounded and taken as approved
- RR-0351 The cross-read adversary pass is not needed
- RR-0352 Design gaps 1 and 2 resolved now, the plan reviewed first
- RR-0353 The 29 scorecards are resolved the right way
- RR-0354 The spec wording on the cross-read adversary is changed
- RR-0136 Operator: start Increment 1·A
- RR-0355 Scorecard plan agreed, push as soon as possible, gaps in parallel
- RR-0356 A plan for the output review of the built tasks, with a grounded recommendation
- RR-0357 GO for the scorecards, given in the chat before the rehearsal
- RR-0358 The scorecard rehearsal is waived if it gives no benefit
- RR-0359 Nothing is folded before the grounder has ruled
- RR-0360 CLAUDE.md loses the cross check; the wording 'stays available on request' is approved
- RR-0361 Built tasks: ground the old findings and include them in a new pass; plan not approved
- RR-0362 GO on the queue row for migration 334 so the push can be retried
- RR-0363 The protocol shape: rules for the reviewer; plan review, grounding, fold, build, output review, grounding, fold; no review of paperwork
- RR-0364 Medium and low findings recorded not fixed; paperwork tasks get a grounder check, no review
- RR-0137 Operator: completeness, holistic and per-increment optimisation
- RR-0365 Cut the task-423 plan to the five adjustments; panel review, ground, present with tasks ready
- RR-0366 The tasks of the task-423 plan are pre-approved; output reviews limited to something reasonable
- RR-0367 Paperwork yes; plan findings ruled once yes; fix-only re-review held; important medium findings are fixed
- RR-0368 Go on step 1 of the rules sections: the check plus Spec 137, Spec 08 and the engineering standards
- RR-0369 Output round 1 fixes mediums with highs and criticals; round 2 is highs and criticals only
- RR-0370 Task-419 closing round approved on condition; station option C plus the one line; spec rules sections as later board tasks
- RR-0371 Round caps: two rounds on the plan, then to the operator; three rounds on the output
- RR-0372 Task-423 fix round; per-document form stays the default; joining decided by a three-run measure in task-427
- RR-0373 RR-0372 is withdrawn: the operator did not approve it
- RR-0374 Task-423 fix round approved (step 1); rules sections approved when they arrive (step 2)
- RR-0139 Operator: push 6, re-sort, answer page
- RR-0375 Task-423 closes if it is verified
- RR-0376 Step 2 re-scoped: Spec 137 and Spec 08 left as they are; engineering standards rule list and handbook; a look at what front-end tasks attach beside Spec 136
- RR-0377 RR-0376 is planning only: nothing starts on the step 2 re-scope
- RR-0378 Review-inputs plan approved and running: handbook plus relevant engineering sections; fresh context; rules-checked line; tasks 427 and 425 removed
- RR-0379 Step 1 runs in parallel; handbook rules are added over time
- RR-0380 Plan 431 questions: surface specs dropped once the handbook holds the critical items; engineering sent by parts now; sections 8, 10, 12 to both sides; by-law tasks gain no engineering rules
- RR-0381 Task-433: the lane reviews with a copy of the launch-commit compliance template (grounded fix approved)
- RR-0382 Engineering standards get a dated note: UI library lines superseded by Spec 126 for the front end
- RR-0383 Plan 431 question 3: tasks that edit the surface specs keep those specs attached
- RR-0384 Task-430 scope approved: stop the handbook clipping, lines reflect their dated notes, add the 13 lines (item 9 a pointer)
- RR-0140 Operator: faster pushes and GOs asked
- RR-0385 McFix Final plan: Opus plans and builds, engineering seat, two rounds, validation without the operator, unbuilt gates withdrawn, tests are the focus
- RR-0386 Task-367: gates parked, handbook tests start fresh; landing gates A and B is a later decision with its own card
- RR-0387 McFixReborn: each built task gets its own output review and confirmed findings are fixed by ordinary fix tasks; no new infrastructure; old findings dropped
- RR-0388 McFixReborn waits until the new tests are in place
- RR-0389 The model conflict is resolved by updating the key specs and docs themselves
- RR-0390 task-430 output review size: option A, one larger review message, tried once
- RR-0391 a card to widen the security lens; McFixReborn next once these close
- RR-0392 one push for all four; no other infrastructure beyond this
- RR-0393 McFixReborn next, continued after tasks 424 and 386
- RR-0394 security lens option A: API routes and library code
- RR-0141 Operator: Q-LT-1
- RR-0395 one small task adds the missing handbook lines before task-439 lands
- RR-0396 the handbook task adds the R-22 line only; no seam sentence on fe.49
- RR-0397 chain more pushes together: fewer, larger pushes
- RR-0398 the one-list task writes one Files entry with a star (option A)
- RR-0399 rule fe.36 is marked partly in the rule look
- RR-0400 R-22 only was not a limit; what is best governs
- RR-0401 investigate the typed 10 percent circulation text on the houseplex option
- RR-0402 circulation text: option A, drop the percent; card opened
- RR-0403 circulation text fix merged into task-442; no separate process for task-447
- RR-0404 planner redirect approved: task-447 planner returns a section for task-442
- RR-0143 Operator answer IMG-1: six lot-size bands
- RR-0405 houseplex size basis wording: the basement, not shared stairs and halls
- RR-0406 McFixReborn label on the tasks that process covers
- RR-0407 next push as soon as possible; does not wait for task-442
- RR-0408 McFixReborn in merged groups by shared files; map validated before anything proceeds
- RR-0409 McFixReborn map: the three hand-written schema files are reviewed; a plan is needed for the oversized files
- RR-0410 McFixReborn map: the script with no rule-list row is not reviewed
- RR-0411 McFixReborn label stays on task 349; merged groups move forward
- RR-0412 task 386 merged into McFixReborn; tasks 442 and 367 run once the push lands
- RR-0413 task-367: the three handbook rows flip to RULED with their tests; the operator confirms the three rows
- RR-0414 task 442 re-makes only its three changed lists; five McFixReborn map decisions
- RR-0012 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0144 Operator answer PRG-1: purge rule
- RR-0415 McFixReborn group reviews outside a lane: liked, to be grounded; tasks 442 and 367 to be running
- RR-0416 Operator pre-approves removing lane work folders to free disk space
- RR-0417 FE-51 tab switch may read RULED with its two named owned exceptions
- RR-0418 Rule lists per task are cut down by turning lists off in the table
- RR-0419 The rule-list table edit is approved as one task
- RR-0421 Rule-list decisions 1 to 4: all four recommendations approved
- RR-0420 Review-cost problems join the rule-list plan: plan, ground, then recommend
- RR-0422 Review-cost task: Minimum package, decision 1 stays at a
- RR-0423 Review-cost task: two small fixes added, plan approved, move forward
- RR-0424 Task 448 also corrects the close check's refusal-message sentence
- RR-0145 Operator answer TRK-1: tracked lots refresh
- RR-0425 Push order: 442 and 367 first, task 448 later
- RR-0426 Task 448: stale launch-script comment fixed; by-law pre-registrations unchanged
- RR-0427 DONE record moves for the pushed tasks, as one batch
- RR-0428 The seven pushed tasks stay BUILT; no review for the DONE word
- RR-0429 Dated notes are kept short
- RR-0430 The six unlabelled running tasks join McFixReborn
- RR-0431 McFixReborn: each set of files reviewed once, output only
- RR-0432 McFixReborn: fold the six first; progress in the orchestrator's table
- RR-0433 The six fold as they are; the group review is their one output review
- RR-0434 McFixReborn proceeds as per the status table
- RR-0146 Operator answer PG-1: pushes and GOs
- RR-0435 The orchestrator may do the merge edits and the test fix for the six
- RR-0436 Option 1 confirmed for the remaining folds
- RR-0437 Task 388 left out of the folds; nine paperwork notes approved
- RR-0438 Task 349 D3: the public web report page is wired at launch
- RR-0439 McFixReborn review calls: 120,000 characters; each list reads only its own files
- RR-0440 plan to drop the planning and process lists from reviews
- RR-0441 McFixReborn reading seats: reality check and integration run, code review dropped
- RR-0442 the search opens a lot on an exact match
- RR-0443 report limit: top-up or higher-subscription screen; questions grounded before they reach the operator; partial address = pick from close addresses
- RR-0444 fold the McFixReborn findings
- RR-0147 Operator answer NAME-1
- RR-0445 limit and reactivate screens: mobile first, also on the web, follow the earlier process
- RR-0446 several-lots map stays as built; no-plan page joins the limit-screen task
- RR-0447 clean the board (label dead), review all tasks, then add the search-fix tasks
- RR-0448 the search-fix cards are created as 8 merged tasks
- RR-0450 queue rules and orchestrator note off for code reviews; step handbook for compute only; three questions replace the five principles
- RR-0452 tooling plan approved; the three questions are not added
- RR-0453 Real addresses stay in the task 449 test rows
- RR-0454 No switch on exact match; task 14 after launch; limit and no-plan screens wait for the buying work
- RR-0455 Task 452: web waits for switch-on; card split; spring is one card in Increment 1·C
- RR-0456 Semi question page gets a time limit; a zero-second rate limit retries once
- RR-0149 Increment 1·A tooling location
- RR-0457 Output review shape agreed: code review, mechanical checks, one validating grounder; plan to follow
- RR-0458 Output review shape applies to all cards; plan shown against the agreed actions as one small task
- RR-0459 Smaller output review: no error-paths review at output; task created with label ProcessImprovement
- RR-0460 Phone tests local first; inline report it link accepted; proof for new phone tests
- RR-0461 Card 461 clean seat report: run a fresh integration seat
- RR-0462 Phone checks quick plan approved; a dead card carries only the label dead
- RR-0463 Task 458 haptic feedback moves to Increment 1C
- RR-0464 Task 460: no separate security review at output; the validating grounder reads the sensitive files
- RR-0465 task 455 (a confidence word per reading) moves to Increment 1·D beside task 76
- RR-0466 task 452 limit screen keeps the notice box, first line emphasised, new wording
- RR-0150 Infra freeze named list
- RR-0467 task 452 line three is wording A; station runs on the fix commit before the review
- RR-0468 task 452 failed-read notice on the limit screen: Something went wrong on our side. Please try again.
- RR-0469 task 452 the limit screen's own code file WallBinding.tsx is confirmed
- RR-0471 iPhone run: free Apple account, phone may reach the Mac on the home Wi-Fi, GO for a read-only test database check
- RR-0472 GO: bring the local test database up to the current migrations
- RR-0473 Yes: install CocoaPods and copy the Google settings file, local only
- RR-0474 External drive left alone; tasks 463, 456 and 454 worked overnight
- RR-0475 answers to the six morning questions
- RR-0476 phone test next; two process questions asked
- RR-0477 phone test now; batching rule adopted
- RR-0152 Increment 1·A re-use and drops
- RR-0478 sign-up allow-list entry confirmed (task-456)
- RR-0479 brief lines and the batching line, without the lane process
- RR-0480 phone test: onboarding flag for one test user on the local test database
- RR-0481 phone test: report switch on locally, onboarding flag for the at-limit test user
- RR-0482 phone walk findings: sort, rule, batch into larger cards; fold 454 and seed the test stack
- RR-0483 search box the Google way, Enter wired, a card for the report counter
- RR-0484 dev GO for the six task-454 settings rows
- RR-0485 phone walk rulings: semi inside the search card, range check 1.C, no onboarding question, no report without pricing, loading animation always, Enter opens the lot
- RR-0486 McFixV2: phone walk fixes go into five existing cards, relabelled; go given
- RR-0487 task-465 search box mock approved
- RR-0154 Work pulling
- RR-0488 dead label only for absorbed cards; pushed cards move on to done; phone walk a standing proof step; search proof split
- RR-0489 search proof reduced to four steps: phone walk, one database read, pointer to passing tests, known gaps list
- RR-0490 load failure: keep the built sentence; animation finishes before a failure shows; no-report screen with the address; give-up time pending a mock
- RR-0491 loading screen endings mock approved, loading line centred
- RR-0492 loading: a failure shows right away; lines stay on the ending screens for now; changes RR-0490 3 b
- RR-0493 loading: 60 seconds is the failure limit; the label Checks for this lot is shown; no-report shows at once (as read)
- RR-0494 loading: a lot with no report shows the no-report screen at once
- RR-0495 search box: the type-more prompt line is dropped; a too-short entry on Enter shows No lot found
- RR-0496 app first: the app tasks grouped as McApp (incl. saving a lot or report); McWeb pages; McLive and McNightlyTests proposed for later
- RR-0497 loading plan: 1 A, 2 A, 3 A; saving a lot is McApp; no cloud database move until the increments are complete
- RR-0156 Push 6 literal test
- RR-0498 McApp and McWeb: Account first version yes; nightly tests later; card for plans, success and cancel pages; 8 db test failures onto the loose-ends card; paid test user to its limit on the test database
- RR-0499 the MaxBLD app lives inside the one project (A); search page not converted to table rows; Expo upgrade yes
- RR-0500 saving a lot builds now with McApp
- RR-0501 Increment 1-C plan approved: McApp four cards first, then McWeb three with wiring; polish and later items to the last increment
- RR-0502 review skip list: add the generated phone picture copies (card 465 blocker)
- RR-0503 card 313 front door: no-plan user reaches search and sees the notice (1 A); start-up screen differences accepted (3 A)
- RR-0504 stay with A: the MaxBLD app stays inside the one project
- RR-0505 card 313: a deleted account reaches search with the no-plan notice until card 2 (A)
- RR-0506 McApp: the phone icon logo joins card 313; card 469 order: build, station, review, grounder, fold, close
- RR-0507 the phone icon is the approved House Mark with the MaxBLD brand name added at the top
- RR-0157 Push 6 R-MD
- RR-0508 phone icon: MaxBLD inside the square just above the house; BLD in the agreed colour
- RR-0509 phone icon: the mark alone, no name inside (replaces RR-0507 and RR-0508)
- RR-0510 card 313 title is stale; retitled to match RR-0499
- RR-0511 Review process trimmed: plan folds critical and high only; round 2 narrowed; generic plan review off; security on security items
- RR-0512 Fable is added as the planner; Opus stays the writer
- RR-0513 Review-trim plan approved, with suggestions A, B and C added
- RR-0514 Review-trim card 470: piece 2 deferred to task-414; mediums still fixed in the plan; contact files not personal data
- RR-0515 Start Increment 1C (McApp card 1) while the second phone walk findings are sorted
- RR-0516 Walk changes: no Continue on the semi question, no-report screen centred without checks, outside-Toronto message on Enter and when the city is typed
- RR-0517 Mock v2: search page, suggestions and no-report accepted; loading keeps the approved animation, the wheel of checks and the late button
- RR-0014 McSTORAGE-RULINGS.md:5
- RR-0159 Push 6 recapture; 1·A panel scope
- RR-0518 Loading animation stops on the cover with the live button, builds all options as a fixed set, button timing kept
- RR-0519 Loading animation: counter never lands on a made-up number, real sizes on the cover; one animation for every lot
- RR-0520 McApp card 1: the start-up page and the front-door gate approved as new components
- RR-0521 The three sign-in navigation fixes move from McApp card 1 to McApp card 2
- RR-0522 Lane guard accepts Fable for the planner
- RR-0523 McApp card 2: no-plan page at the front door; delete by a second screen; no plan name; Q1 and Q3 to be mocked
- RR-0524 McApp card 2: sign-in boxes on the sign-in page itself, no Back step
- RR-0525 McApp card 2: four new button actions, the Account binding and the Delete account page approved
- RR-0526 Docs-only fixes keep round 2; McApp card 2 Account binding file approved
- RR-0527 Semi lots get their own loading animation; interior renovation zooms inside by a cut-away
- RR-0161 Work pulling
- RR-0528 Walk fixes split in two cards: search-page fixes, loading-animation work
- RR-0529 McWeb checkout card: text boxes on the existing settings card, map saved automatically, manual drill closes it, retitle
- RR-0530 File-list check: do it without its own process, or inside a bigger task
- RR-0531 Start card 3 plan and walk-fix drafts; card 7 waits for checkout
- RR-0532 Walk-fix cards: W1 A, W2 A, W4 B, W5 A, W6 B, W8 A, W9 yes; W3 the animation wheel with real numbers or none; W7 to be shown
- RR-0533 Card 3: the earlier Tracked Lots mock is the design; the cut-down sketch is rejected
- RR-0534 W7 A; the animation's end cover is the approved report's own top with the landing-page icon
- RR-0535 Card 3: own table; new parts approved; report button reads Tracked; Q3 Q4 open
- RR-0536 Card 3: the three added sentences approved
- RR-0537 Tracked Lots row shows the favourite; heart is a report function next increment; CoA number for the favourite wanted
- RR-0162 Answer ONE-1
- RR-0538 Tracked Lots: largest option until a favourite; the number source left to the orchestrator's recommendation (A or C); \"View report\", branded
- RR-0539 Recommendations accepted: fix card for the three history-read tests; \"Largest option: …\"; icon beside \"View report\"
- RR-0541 McWeb card 7: existing Stripe prices; Daylight; page after purchase A; new parts approved
- RR-0542 Tracked Lots: empty size slot Not yet evaluated; Address not published; option names approved; largest option stands
- RR-0543 Tracked Lots list source C (stored result only); task-265 planned now
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards — "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809)
- RR-0545 the landing page is the MaxBLD Lot Intelligence artifact in Daylight
- RR-0546 McWeb card 9 with web account delete approved; card 8 form button approved; every web and app page is Daylight
- RR-0547 the form button on the web Account page approved; card 9 approved
- RR-0548 McWeb card 9 answers Q1 B Q2 B Q3 A
- RR-0163 Answer ONE-2
- RR-0549 McWeb card 9 five new parts approved
- RR-0550 generated 127 surface reports exempt from the output review
- RR-0551 cut McWeb card 8 lane now on card 7 unfolded branch
- RR-0552 task-475 also adds a review-table row for the step scorecard reports
- Card 8 wording on the plans pages approved: Go to Account; Cancel any time in Account > Manage plan.
- All of card 8's new Account-page wording approved
- RR-0555 store on first open: record-table choice A, task-265 creates the empty record table now
- RR-0586 extra report cost removed; five web page decisions
- RR-0662 heart follows Track pattern; terms page for now; storage-gate rule-list row
- RR-0663 Option 2 size sheet reads the fitted house rows
- RR-0164 Answer ONE-4
- RR-0664 footer date source row approved and local probes go
- RR-0666 loop check accepts prereg plus the card task file; rule-list row for loop records
- RR-0743 Migration 338: the measured seven-row write is enough for the storage-sizing line
- RR-0746 task-489 major street row shows the stored value; task-495 roof pairing stays in tests
- RR-0749 task-501 builds the measure first; the child process and its plan review findings go to task-505
- RR-0762 task-506 three review parts and Not yet available on Options 4 to 8; task-498 the cut, the wide push check and the fold rules; the count card cut from task-130 — "D1 yes, D2 yes Task 498 D1 yes D2 wide D3 a) yes b) No D4 a) yes b) yes Task 130 yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3969)
- RR-0763 task-498 four review parts; the houseplex floor and its migration cut from task-130 into its own card; one typed GO may cover migration 338 and the new migration
- RR-0758 task-130 the houseplex minimum of 2 units is a new stored setting with its migration; the count is dropped from the card
- RR-0768 answers list: houseplex garden suite hidden too; task-499 switch points 1 to 13 as recommended
- RR-0769 answers: semi animation card; houseplex garden suite hidden too; task-499 switch points
- RR-0165 Answer ONE-5
- RR-0771 task-499: screen reader, Reduce Motion, 30 frames a second, the server's off as the switch
- RR-0772 Option 6 name in the report
- RR-0770 animation check list is fixed content
- RR-0773 animation names route and lookup endings
- RR-0775 task-508 witness re-capture on the test stack
- RR-0779 overnight re-capture: ten items approved, tracking card
- RR-0777 task-503: Option 5 name, the All the numbers rows, landing names
- RR-0786 icon approved; five counters; one dev pass; two GOs; the capture trap
- RR-0785 task-512 questions approved: two-tone wordmark, mock size, task-510 line, image script
- RR-0794 the approved report design is draft v3
- RR-0166 Answer ONE-12
- RR-0799 the report value ladder
- RR-0803 task-132 size
- RR-0741 ridge the other way
- RR-0656 costs read Not yet available
- RR-0804 roof pairing table stored now on task-130
- RR-0805 one bounded push of d3ca67d6c approved; the small test fix goes by the small-fix card path, not an orchestrator commit
- RR-0167 Answer ONE-13
- RR-0168 Answer ONE-21
- RR-0169 Answer ONE-22
- RR-0028 open-questions.md:1088
- RR-0170 Answer ONE-35
- RR-0172 Search lot map street name
- RR-0174 Loading screen
- RR-0176 Loading screen
- RR-0178 MB-44 W timing
- RR-0179 Load-failure page
- RR-0180 Web recent-search chips
- RR-0182 Search identification and semi wiring
- RR-0184 Semi question page design
- RR-0186 Inc6 protection window
- RR-0044 2026-11-18 · Operator direction: page-level lot information in increme
- RR-0188 Push 6 recapture
- RR-0190 Enforcement
- RR-0192 Operator oversight scope
- RR-0193 McRecommendations
- RR-0195 Push CHK.5/CHK.3
- RR-0196 Push CHK.5/CHK.3
- RR-0198 Push 6 recapture
- RR-0200 Recommendation tracking tools
- RR-0202 Backlog working board
- RR-0203 Backlog working board
- RR-0060 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0205 Backlog home of the plan
- RR-0207 Backlog: use all features, bring content and process over, ensure use
- RR-0208 Gates: assess necessity; Backlog to make the process followed and reviews validated
- RR-0210 McLane is the lane policy name
- RR-0212 Backlog plan v8 scope: loader + three gates
- RR-0214 1·A not replaced; relevancy pass after the move
- RR-0215 Images round 4 directions
- RR-0217 Concept gallery scope
- RR-0219 Backlog plan v8 approved
- 2026-11-18 re-use ruling: drop INFRA.2 guard.mjs and CHK.4 (operator words)
- RR-0080 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- Q-H2 drop the J5 storeys backfill chain (7.7-7.9, 7.23)
- RR-0232 Open decisions: grounding and verified recommendation
- RR-0233 Operator expertise scope
- RR-0235 McLane brief: full context from milestone, reviews and decisions
- RR-0242 One-command lane launch
- RR-0248 Increment 1·A parallel lanes
- RR-0264 Semi page placeholder in 1·B
- RR-0270 Web search footer: once, approved
- RR-0273 Shared footer component
- RR-0271 LOAD.1 drives the report now, ST.P1 split
- RR-0081 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0277 Search fuzzy matching reuses the permit address spec
- RR-0278 Report meter counts on report production only
- RR-0281 No clear-search button (A.11 not required)
- RR-0282 Daylight restyle token substitutions stay as built
- RR-0284 Lot map: two data reads allowed (C.5 footprint, C.7 card line)
- RR-0299 SRCH.C12 support address is a placeholder until launch
- RR-0300 1·B blockers as OPERATOR tasks
- RR-0298 Status changes only by the launch script
- RR-0301 task-341 approved: run tasks 121, 122, 123 now, then LOAD.1, LOAD.2, LOAD.4
- RR-0302 Loose ends task per milestone
- RR-0086 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0303 design-elements file: produce now if not a big job
- RR-0306 task-342 answered: the proof tool does not wait for the design-fit check
- RR-0307 task-340 answered: A.6 is built now from the existing entitlement read, compliant and researched first
- RR-0308 Semi question mock approved (task-319)
- RR-0309 Regenerated semi mock approved (task-319 stage 2)
- RR-0310 A.6 reset date served as a Toronto-time label (task-320)
- RR-0311 A.6 zero reports left still shows the line (task-352 question 1)
- RR-0312 No plan: an error page with a way to sign up (task-352 question 2)
- RR-0313 Search box says Enter a Toronto address (task-352 question 3)
- RR-0314 Outside-Toronto notice stays

## Milestone
m-3 Increment 1·D Detached house + shared report page [1]

### Description

Increments 1-2: detached house

### Problems
- Customer report returns nothing (page:null until MB-44) (~/Buildo-scratch/plan-gen/out/finalplan.json:1426) "Customer report returns nothing (page:null until MB-44)"
- All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:1433) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:1441) "Display-text registry empty, so the renderer throws"
- Report declaration generated from the catalogue, not designed (design-fit) (~/Buildo-scratch/plan-gen/out/finalplan.json:1447) "Report declaration generated from the catalogue, not designed (design-fit)"
- CoA: no owner, no catalogue rows (~/Buildo-scratch/plan-gen/out/finalplan.json:1453) "CoA: no owner, no catalogue rows"

### Project objectives
- Objective: finish a completed project, a database that works and is ready (operator 2026-11-17) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "our objective is to finish a completed project ie a database that works and is ready"
- The database exists to service the designed report, details and search page (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "the database is created to service the existing report and details as clairfied in the McFrontend. This includes the search page"
- A task that serves neither a designed element nor a supporting function is most likely not relevant (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "If the ultimate numbers are not servicing this... or a supporting function the task most likely is not relevant or feeds old code"
- Five principles, keep it simple, no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3) "standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep"
- One plan only (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "we need one plan - we can only execute one plan"

### Increment objectives
- Increment 1 adds the detached house core numbers only; cases are the 25 golden cases (origin:.cursor/MCBYLAWS-QUEUE.md:87) "Detached house, core numbers only"
- Increment 2 adds the clause-required refinements only (origin:.cursor/MCBYLAWS-QUEUE.md:88) "Detached house, clause-required refinements only"
- What the customer sees: Option 1 pitched roof and Option 2 flat roof (~/Buildo-scratch/lanes-20261117/req-elements/elements-by-inc.json:3) "Detached house (Option 1 pitched roof, Option 2 flat roof)"
- The shared slice pieces are built once with this first slice (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "the route (MB-44 W), the headline table (MB-38), the text registry, the cost capture, the CoA mechanism, the check"

### Deliverable
- Done means the scenario works for a customer on a real lot on the real page (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "An increment is done only when, on a real lot on the real page"
- The nine parts: engine rows, storage as ruled, page section and binding, display text, public route, cost line, CoA per option, search hand-off, measured check (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "(1) engine rows right (answer key); (2) stored as ruled"
- Measured population: the designed element is populated, counted on the admin/tester page (~/Buildo-scratch/lanes-20261117/replan/SCENARIO-SLICES.md:44) "P12 Measured population"
- Measurable check: 1.6: Measured check C-1 = the existing L3b design-fit check: every stored headline field is a value or a  (~/Buildo-scratch/plan-gen/out/finalplan.json:1363) "Measured check C-1 = the existing L3b design-fit check: every stored headline field is a value or a "
- Problem closed at the end of this group: Customer report returns nothing (page:null until MB-44) (~/Buildo-scratch/plan-gen/out/finalplan.json:1426) "Customer report returns nothing (page:null until MB-44)"
- Problem closed at the end of this group: All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:1433) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Problem closed at the end of this group: Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:1441) "Display-text registry empty, so the renderer throws"
- Problem closed at the end of this group: Report declaration generated from the catalogue, not designed (design-fit) (~/Buildo-scratch/plan-gen/out/finalplan.json:1447) "Report declaration generated from the catalogue, not designed (design-fit)"
- Problem closed at the end of this group: CoA: no owner, no catalogue rows (~/Buildo-scratch/plan-gen/out/finalplan.json:1453) "CoA: no owner, no catalogue rows"

### Specs
- Spec 08 agents (11.8 McIncrement recipe, 11.9 ticket header): origin:docs/specs/00-architecture/08_agents.md (process every increment follows)
- Spec 137 McQueue (status line, rules 1-12): origin:docs/specs/00-architecture/137_mcqueue.md (where each task lives and how its status is kept)
- Spec 122 pipeline step optimization: origin:docs/specs/01-pipeline/122_pipeline_step_optimization.md (step standard (Airtight V3))
- Spec 124 step standard policy and 124a appendix (Airtight V3 register rows): origin:docs/specs/01-pipeline/124_step_standard_policy.md (register rules every step change meets)
- Spec 132 step standard handbook: origin:docs/specs/01-pipeline/132_step_standard_handbook.md (the Airtight V3 handbook)
- Spec 133 by-law handbook: origin:docs/specs/01-pipeline/133_bylaw_handbook.md (by-law step rules)
- PROTOCOL.md research and build protocol: ~/Buildo-scratch/panel-tools/PROTOCOL.md (lenses 1-9, design fit, operating rules)
- PLAN-PROTOCOL.md scenario slices (done-definition, the 9 parts): ~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md (what done means for an increment)
- McSTORAGE-RULINGS.md (ST-1..ST-8): ~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md (storage rulings)
- SCENARIO-SLICES.md (section 0a re-cut, 0c checklist): ~/Buildo-scratch/lanes-20261117/replan/SCENARIO-SLICES.md (the nine slice parts per scenario)
- MORNING-DECISIONS.md: ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md (operator rulings, newest at the bottom)
- ONE-SITTING.md (open questions, numbered): ~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md (every open ruling)
- Spec 78 optimal lot configuration: origin:docs/specs/01-pipeline/78_optimal_lot_configuration.md (building-type rules and report fields)
- Spec 131 lot configuration policy (LC rules): origin:docs/specs/01-pipeline/131_lot_configuration_policy.md (CoA and renovation status rules)
- Spec 126 MaxBLD surface standard: origin:docs/specs/02-web-admin/126_maxbld_surface_standard.md (report bindings and display text rules)
- Spec 135 McFrontend decisions register: origin:docs/specs/02-web-admin/135_mcfrontend_decisions_register.md (FE rules for report elements)
- Spec 88 parcel cost model: origin:docs/specs/01-pipeline/88_parcel_cost_model.md (cost lines)
- Spec 89 parcel cost model tool (search): origin:docs/specs/02-web-admin/89_parcel_cost_model_tool.md (search parser rules)
- Spec 100 mobile parcel cost tool: origin:docs/specs/03-mobile/100_mobile_parcel_cost_tool.md (mobile payload tiers)
- McFrontend phase1 open-questions.md (report rulings): ~/Buildo-scratch/mcfrontend/phase1/open-questions.md (dated report rulings)
- REPORT-LAYOUT-BRIEF-v4.md (superseded where CHANGES.md differs): ~/Buildo-scratch/mcfrontend/fields/REPORT-LAYOUT-BRIEF-v4.md (B-sections per element)
- MF-83 plan (Daylight colour ruling D-1): ~/Buildo-scratch/mcfrontend/MF-83/plan.md (colour entry and condition at line 219)
- req-rulings/CHANGES.md (report element rulings after the brief): ~/Buildo-scratch/lanes-20261117/req-rulings/CHANGES.md (later rulings win over the brief)
- elements-by-inc.json (per-scenario report element list): ~/Buildo-scratch/lanes-20261117/req-elements/elements-by-inc.json (what the customer must see)
- LOT-VIEWS-RULE.md: ~/Buildo-scratch/mcfrontend/report-themes/LOT-VIEWS-RULE.md (lot view drawing rule)
- Report Theme B · Daylight model (latest drawn mock; local report-themes/pub/B.html): https://claude.ai/artifact/LRAd9sbNHxyoDWhBcyZpyJ (latest drawn report; the current report = this mock + later rulings, base confirmed by the operator 2026-11-18)
- Daylight B Report Colours: https://claude.ai/artifact/N91HBpVkcX24DRcCMNVX4p (report colour keys)
- Fixed Image Candidates: https://claude.ai/artifact/RyQ7nMKmMXtdkzerixu8gQ (fixed option pictures)
- inc-plan/1-2 (review, sitting, push contents): ~/Buildo-scratch/lanes-20261117/inc-plan/1-2/SITTING.md (the increment plan reviewed under the protocol)
- mcbylaws inc2 open-questions: ~/Buildo-scratch/mcbylaws/inc2/open-questions.md (increment 2 decisions)

### Rulings
- Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- Launch means users on the live customer report, not tester preview (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:568) "LAUNCH = users on the live report"
- McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- Colour ruling D-1 (2026-11-14): the built report must look like the Daylight B mock; this is a colour ruling, not a whole-layout approval (~/Buildo-scratch/mcfrontend/MF-83/plan.md:219) "the built report must look like the Daylight B mock"
- Earlier approval: dark mock v21 (2026-11-10); superseded for colour, summary, gallery, lot views and See details sheets by the later theme and rulings (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:866) "2026-11-10 mock v21: APPROVED (operator, verbatim)"
- Theme ruled: Daylight B (light) with the summary at the top (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1094) "RULING: report theme = B Daylight model (with the options-at-a-glance summary)"
- Report base confirmed by the operator: the published Report Theme B · Daylight model + the later rulings (CHANGES.md); identity of the published page vs pub/B.html being checked (REPORT-DELTA) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:665) "I have the artifact Report Theme b - Daylight  model"
- Increment 2 adds the main-wall share caps only (2026-11-03, Q1 option a); street-side yard and front-yard averaging were already in (origin:.cursor/MCBYLAWS-QUEUE.md:88) "increment 2 adds the main-wall share caps (x.40.10(2)) only"
- Cost tile carries no confidence pill; size tile keeps its badge (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1088) "fine lose the pill but everything else stays that lien"
- Can you build bigger shows Not yet evaluated until MB-38/MB-44; no feeding of the legacy variance model (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1124) "numbers wait for MB-38/MB-44"
- Status word where no row is stored: Not yet estimated; never 0 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:592) "amend M-367 label to"
- FSI cap line stays in See details (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1145) "FSI cap line stays in See details"
- Open question 5 (ONE-SITTING.md): MB-44 order and the three dated notes W needs (RESOLVE R10, R11, R12), plus wiring What-we-checked into the route (gap Q (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:15) "MB-44 order and the three dated notes W needs (RESOLVE R10, R11, R12), plus wiring What-we-checked into the route (gap Q"
- Open question 12 (ONE-SITTING.md): Gap Q1 (1.4): fix the two search-parser defects (street direction guard, unit-token strip) before launch? (a) yes, with (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:22) "Gap Q1 (1.4): fix the two search-parser defects (street direction guard, unit-token strip) before launch? (a) yes, with"
- Open question 13 (ONE-SITTING.md): Gap Q3 (1.1): customer rule for lots under 50 m2 or over 5,000 m2: (a) show the not-evaluated state with one closed reas (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:23) "Gap Q3 (1.1): customer rule for lots under 50 m2 or over 5,000 m2: (a) show the not-evaluated state with one closed reas"
- Open question 17 (ONE-SITTING.md): Gap Q8 + Q11 (1.5, and the permits.storeys chain 7.7, 7.8, 7.9, 7.23): serve null for storeys 0 (key kept, Spec 100 Tier (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:27) "Gap Q8 + Q11 (1.5, and the permits.storeys chain 7.7, 7.8, 7.9, 7.23): serve null for storeys 0 (key kept, Spec 100 Tier"
- Open question 20 (ONE-SITTING.md): Q-COA and Q-COAN (CO.1, CO.2: on the critical path): (a) status-only CoA rows land in the increment 8 seed window and nu (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:35) "Q-COA and Q-COAN (CO.1, CO.2: on the critical path): (a) status-only CoA rows land in the increment 8 seed window and nu"

### Storage set-up
- McStorage policy v2: a lot's numbers (main page and See details) are computed on first open from the search page (behind the 35 s loading screen), on track, or on owner input; stored with the stamp (Layer 2 table_version, evaluator_version, settings sha); a stale record is never served and is recomputed; no record for unopened lots; no all-lot fill (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:704; ~/Buildo-scratch/lanes-20261117/storage-policy/McSTORAGE-POLICY-v2.md) "undefined"
- Loading screen: starts at the search pick, waits for the numbers up to 35,000 ms (LOAD.1 to LOAD.3); skipped for a re-opened lot (its record is read); no screen for owner input or the Tracked Lots list (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:696; ~/Buildo-scratch/mcfrontend/MF-62/plan.md:44) "undefined"
- Page parts shared by all scenarios (header, summary, About this lot, lot-size box, See details rows) are in the same record (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:700) "undefined"
- ST-5 AMENDED 2026-11-18 (store on first open; prior text kept, superseded where it conflicts) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:126) "undefined"
- ST-6 AMENDED (one list, record columns of an opened lot) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:153) "undefined"
- ST-3 AMENDED (Layer 3 sizing line and room check for the opened-lot store) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:75) "undefined"

### Register rulings of this group (operator words)
- RR-0012 2026-11-15: Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- RR-0014 undated: McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- RR-0028 undated: Cost tile carries no confidence pill; size tile keeps its badge (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1088) "fine lose the pill but everything else stays that lien"
- RR-0044 2026-11-18: Search pages come first in the plan, before increment 1 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:673) "the search pages should be even before the increment 1"
- RR-0137 2026-11-18: For increments 1b-10: all tasks present to fulfil each increment's objectives and deliverables (rulings most relevant, McStorage policy, compliance, project objectives; ensure relevancy); tasks optimised holistically, then within each increment, updated in the plan (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:729) "ensure all tasks are present to fufill the increments objectives and deliverables"
- RR-0143 2026-11-18: Concept photo lot-size bands: six bands, under 1000 sq ft, 1000-2000, 2000-3000, 3000-4000, 4000-5000, 5000+ (operator answer IMG-1 b; replaces the three-band rule) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "IMG-1 b, note: "Under 1000 sq ft 1000-2000,2000-3000,3000-4000, 4000-5000, 5000+""
- RR-0144 2026-11-18: Stored lot records are purged after 90 days unopened (operator answer PRG-1 a); tracked lots are never purged while tracked (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "PRG-1 a (purge after 90 days unopened)"
- RR-0145 2026-11-18: Tracked lots are refreshed in the background when the stamp moves (operator answer TRK-1 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "TRK-1 a (background refresh of tracked lots when the stamp moves)"
- RR-0154 2026-11-18: When a task completes the next ready task starts at once; a task blocked on an operator question goes to the answer page and work moves to the next unblocked task; nothing waits idle. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:754) "it should pull the next task as something completes or move to the next task if a question remains"
- RR-0165 2026-11-18: MB-44: T now, per-increment checks now, W built after J9 in increment 8, with the three dated notes (RESOLVE R10, R11, R12), as recommended (ONE-5 y) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "ONE-5 "y""
- RR-0167 2026-11-18: Lots under 50 m2 or over 5,000 m2 show the "Not yet evaluated" state with one closed reason and no number (1.1) (ONE-13 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "ONE-13 a"
- RR-0174 2026-11-18: Loading screen: the animation always runs its full set length (report_check_min_ms = 35,000 ms, default and maximum); the button to open the report shows when the lot's numbers are ready, at any time after the animation completes. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:779) "the animation still needs to be complete.. the button shows when its ready - anytime after the animation completes"
- RR-0176 2026-11-18: Loading screen: the animation keeps its own length (23 s today, may change later) and always runs to completion; the button to open the report shows only when the report AND See details are loaded, however long that takes (no 35 s cap); the 35,000 ms setting change (LOAD.3) is not needed now. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:785) "yes that is correct"
- RR-0178 2026-11-18: MB-44: T now, per-increment checks now, and the customer read module W (1.3) built NOW in Increment 1 (not after J9 in increment 8), because McStorage policy v2 computes at the search pick (MD:704). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:789) "1. it has to happen now - read the objectives"
- RR-0190 2026-11-18: Lane launches need an authorized plan for any repo worktree they write; every register row is marked operator words or orchestrator reading and only operator words feed reviews as rulings; orchestrator replies that recommend or name a ruling must cite file:line, an RR id or UNVERIFIED (enforced by hooks). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:813) "close the gap.  fix teh register"
- RR-0192 2026-11-18: Questions come to the operator only on database structure, the frontend, the user experience and storage; everything else is decided under the six-criteria rule, reviewed and logged as a McRecommendation card for audit. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:819) "I dont provide oversight on questions beyond the databse strcuture, the frontend the user experience and storage"
- RR-0193 2026-11-18: McRecommendations: every recommendation is a card in the repo decision log with customer / UX / space / DB-logic framing, options, rulings (operator words only), sources, research kept separate from the recommendation status (judgment only, reviewed, proven), five principles, what it serves, computed confidence and outcome. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:817) "the recommendation should be framed with an explanation that speaks to what I know"
- RR-0202 2026-11-18: The increment plan moves into the repo queue rows (Spec 137); the Backlog board generated from them is the working board, showing per task its increment, decisions and research (review/run) IDs. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:837) "I need to be able to see the board and the categories and the decisions and the research ids for each"
- RR-0203 2026-11-18: The move of the increment plan into the repo queues is done by a committed generator with --check, from a committed raw snapshot; nothing hand-copied. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:839) "use a generator"
- RR-0205 2026-11-18: The increment plan lives in Backlog.md in the repo (milestones = increments, assignees = lanes, priority/ordinal, dependencies, decision and research refs per task); the operator organises on the board; queue rows stay and are linked by id; loaded once by an import script. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:843) "yes of course"
- RR-0207 2026-11-19: Backlog: every feature is used; each increment's objectives, rulings, citations and storage objectives move over; the existing process (handbooks, Spec 08) is carried over; process documents are updated; the move is structured so the system is actually used. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:847) "Make sure opus actually uses the system"
- RR-0208 2026-11-19: The board data exists in the artifact and the procedures in Spec 08; the failure is scratch work, made-up responses and wrong reviewer context; hence the gates and full Backlog use. Each new gate is assessed as necessary or not, with how to do it right. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:848) "determine if the new gates etc are necessary and how to do this right"
- RR-0210 2026-11-19: The lane policy is named McLane in the Spec 08 and Spec 137 dated notes of the Backlog-home plan; McDecision is not adopted. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:852) "Let's stick with McLane for a name."
- RR-0212 2026-11-19: The Backlog-home plan is the loader plus the three enforcement pieces, with Backlog's own browser as the board; the v7 board job, mirror synchroniser, import verifier and structural gate are dropped (simple, no scope creep). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:867) "we needd the loader and the three gates"
- RR-0215 2026-11-19: Images round 4: sets A and D only; every option and the corner/through lot variants; basement seen through the land; one rotation, one plane thickness, one palette across sets and options. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:857) "Set A and Set D were the best overall"
- RR-0217 2026-11-19: Concept photo gallery: three concept photos per scenario, each a different idea; options 1 and 2 add the 1,500 / 3,000 / 5,000 sq ft sizes. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:861) "we need three each"
- RR-0219 2026-11-19: Backlog-home plan v8 is authorized (PLAN LOCKED): loader + three gates + Backlog's browser; D1-D5, D7-D10 as recommended; every relevant spec note lands; every imported task carries all available information; the 1·A tasks are updated or removed against the plan through the panel. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:871) "approved. ensure that all the relevant specs are updated and all the increment tasks with all the new information that can be given to the tasks"

### Compliance codes in use
- PAN: Panel lenses on every plan item: compliance, grounding, reality, options, regression, integration, surrounding work, then final check (~/Buildo-scratch/panel-tools/PROTOCOL.md:9)
- FIVE: Five principles: standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3)
- SC: Simplicity guard: a task is added only if it fills one of the nine slice parts or one supporting function, with a source (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:25)
- STAT: One status line per row, replaced in the same commit as the work (Spec 137 rules 1 and 3) (origin:docs/specs/00-architecture/137_mcqueue.md:45)
- BLD: Build on the tip: red tests first, then code, through the real hooks (MCINC-4) (origin:docs/specs/00-architecture/08_agents.md:490)
- HS: Hooks plus the full suite on the current origin tip before anything is called ready (MCINC-4) (origin:docs/specs/00-architecture/08_agents.md:490)
- DN: A ruling enters its row as a verbatim dated note, prior text kept (M-246; Spec 137 rule 10) (origin:docs/specs/00-architecture/137_mcqueue.md:109)
- FIT: Design-fit gate: every stored or built value maps to a designed McFrontend element or a named supporting function; every designed number bound, served, populated (~/Buildo-scratch/panel-tools/PROTOCOL.md:25)
- BYL: McBylaws process: by-law step conversion; queue row first; no code names a zone, scenario or regulation id (M-61) (origin:.cursor/MCBYLAWS-QUEUE.md:100)
- STO: McStorage rulings ST-1..ST-8: headline record per (parcel, option); detail on demand; long form for bounded cohorts only (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:130)
- MCP: McProof: scope and answer key first, hand-derived from the by-law text; disputed items walked one at a time (Spec 08 11.8 MCINC-1) (origin:docs/specs/00-architecture/08_agents.md:486)
- DDV: Data-driven validation: test readings against permits, CoA and past research before asking the operator (operator 2026-10-31) (~/.claude/projects/-Users-brettpreston-macmini/memory/data-driven-bylaw-validation.md:3)
- AV3: McDonald's Airtight V3: the step standard (Spec 122/124/132 path); no exception paths; calcs as data, switches, tests first (origin:docs/specs/01-pipeline/124_step_standard_policy.md:250)
- RDG: Every reading we made ourselves carries a confidence and an evidence pointer (M-481) (origin:docs/specs/01-pipeline/69a_mcbylaw_register.md:624)
- ID: Claim every MF, FE, MB, migration, prereg round, D and M number in the ID ledger before use (MCINC-8) (origin:docs/specs/00-architecture/08_agents.md:496)
- REN: Relay check: a claim that nothing covers it is checked by a grep of the full record and the search is quoted (~/Buildo-scratch/panel-tools/PROTOCOL.md:48)

### Documents
- Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md
- McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md#L34) and docs/reports/plan-import/raw/2026-11-19/elements-by-inc.json#1
- McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md#L109-L109 and docs/reports/plan-import/raw/2026-11-19/storage-by-group.json#1

## Document sections
Cap: 120 KB in total, 12 KB per block (document blocks below; an omitted block costs its notice against the total); a block that would pass the total is listed as omitted. Sections named in a link (#L<n>-<m> or a section title) are read; with none named, the first 12 KB.

### Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md (not readable: ENOENT; read it at Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md)

### McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md (not readable: ENOENT; read it at McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md)

### McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md (not readable: ENOENT; read it at McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md)

## Decisions naming this task
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards (names RR-0544) — "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809)
- RR-0762 task-506 three review parts and Not yet available on Options 4 to 8; task-498 the cut, the wide push check and the fold rules; the count card cut from task-130 (names RR-0762) — "D1 yes, D2 yes Task 498 D1 yes D2 wide D3 a) yes b) No D4 a) yes b) yes Task 130 yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3969)

## Prior reviews and lane reports
### task-527 (this task)
- docs/reports/reviews/task-527/FINDINGS-PLAN.md
- docs/reports/reviews/task-527/FOLD-CHECK.md
- docs/reports/reviews/task-527/GROUNDER-PLAN.md
- docs/reports/reviews/task-527/TRIAGE-PLAN.md
- docs/reports/reviews/task-527/seat-integration-1.md
- docs/reports/reviews/task-527/seat-reality-check-1.md
- docs/reports/reviews/task-527/seat-regression-1.md
- docs/reports/lanes/2026-12-08/mctools527/REPORT.md (lane report naming task-527)

## Dependencies
- (none)
