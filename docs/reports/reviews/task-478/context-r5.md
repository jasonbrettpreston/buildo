# Review context for task-478 (no plan id) written 2026-11-29 by backlog-brief.mjs (round 5)

## Task
task-478 McFixV2 close check: a pure status move of an already finished card (BUILT to DONE after the push) is not re-closed, and a refused board commit names the refusing task
status: RUNNING · milestone: m-1 · assignee: @lane-BL-MCFIX478 · labels: McFixV2

## Description
Opened by the operator's ruling RR-0565 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md, 2026-11-29, verbatim: 'Recommendation accepted and let's add the done-mark problem. This is the only tooling fix permitted'). Problem, measured 2026-11-29: after cards 3, 7 and 8 (task-269, task-466, task-468) were folded and pushed, 'backlog task edit N -s DONE --append-notes' on the board was refused at the board's auto-commit for about two hours, and silently. scripts/hooks/check-lane-close.mjs re-runs the whole close for any staged task file whose status is finished and differs from HEAD's (the skip at about :812 is for an equal status only); on the board that close cannot pass for a folded card: the diff from the launch commit to the board HEAD is no longer the lane's chunks, the round-1 output binds at the lane commit and later folds touch the covered paths, GROUNDER quotes are read at HEAD where lines moved, and a new 'Review round N' block is demanded. No folded lane-built build or fix card has gone BUILT to DONE through the check since it landed (cb026342c, 2026-11-20). scripts/board/board-commit.zsh keeps only the first three lines of a refused commit's output (hook noise) in .board/board-commit.log and writes no status, so BOARD-STATUS-6421.txt said only 'WARN uncommitted backlog/ changes; merge skipped'. Change, two parts, nothing else: (a) the close check skips a task when HEAD's copy is already in a finished status and the staged copy differs from it only in the status line (to another finished status), updated_date and the Implementation Notes section; any other difference (Final Summary, acceptance criteria, Files line, assignee, type, plan, description, references) keeps the full close, and a move from a status that is not finished keeps the full close; (b) board-commit.zsh logs the check-lane-close lines of a refused commit (not the first three lines of output) so the refusing task and reason are named where the board status is read. Must not weaken: a lane cannot skip its own close by any status trick; a fix after a review still voids the round. Evidence and option table: ~/Buildo-scratch/lanes-20261129/done-mark/INVESTIGATION.md.
Files: scripts/hooks/check-lane-close.mjs, scripts/board/board-commit.zsh, scripts/board/board-ff.zsh, src/tests/backlog/check-lane-close.logic.test.ts, src/tests/backlog/board-jobs.logic.test.ts

## Acceptance criteria

## Implementation Plan
Planner: Cairn-Plan-478
Plan id: PLAN-478-v1

Head read: wf2/board bf2383fc0 (/Users/brettpreston_macmini/Buildo-wt-board), 16 commits ahead of origin/wf1/mb-rulings 92fab6e9d. The card was untracked when I began (board e9ae40a7b) and is committed unchanged at bf2383fc0. Read-only: I wrote no file in the repo and ran no test, hook, generator or model call. I ran read-only git, `rule-lists.mjs resolve`, one in-memory `node -e` read (milestoneLetter), and `zsh -f -c` on sample strings to try the part (b) expression. No env file was opened. The board head at the plan review is d98c76fe5; the commits since bf2383fc0 touch only backlog/, docs/reports/reviews and docs/reports/lanes (checked), so the hook, the board scripts, the tests, parseFM and the table are as read.

Note on the text below: this plan never writes the two NOTES comment marker lines or the Implementation Notes heading at the start of a line, because the backlog CLI finds the notes section by those strings and this text will live in the plan section of task-478.

#### 1. Rules quoted first
- **The ruling, RR-0565**, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2921, operator verbatim: "Recommendation accepted and let's add the done-mark problem. This is the only tooling fix permitted". Read as (:2923): "Beyond the lockfile card (RR-0564) and the DONE-mark fix, no tooling fix is permitted".
- **Scope**, same file :2887, operator verbatim: "let's try to limit scope creep in the future - we just want to get this working first".
- **The status words**, docs/specs/00-architecture/137_mcqueue.md:77: "DONE | The work landed and the evidence exists (the `MB-nn@sha` or `MF-nn@sha` stamp, where the queue requires it). No expiry." :78: "BUILT | Built and committed locally; not yet pushed or not yet landed." :85: MERGED "The row is the same task as another row." Neither line, nor Spec 08, says who sets DONE or when.
- **What the close check promises today**, 137_mcqueue.md:134 (COMPLY.2 note): "`scripts/hooks/check-lane-close.mjs` refuses the commit that sets BUILT or DONE without them". Spec 08, docs/specs/00-architecture/08_agents.md:229, item (3): it "refuses a commit that sets a lane's task BUILT or DONE unless" the lane report holds the outputs and the grounder file.
- **The close check, scripts/hooks/check-lane-close.mjs** (read at bf2383fc0):
  - :4-5: it runs "for EVERY staged task file ... whose status moves, in the index, to a finished status ... (a wrong trailer, no trailer or the board's auto-commit does not avoid it)".
  - :797: `finished` comes from the board table (`finished_statuses`, default BUILT, DONE, MERGED); rule-lists.json:25 holds the same three.
  - :798: `staged` is the list of staged paths. :800: the task file pattern (backlog/tasks or backlog/archive/tasks).
  - :803-807: the staged blob is read with `git show :<f>` and parsed with parseFM (scripts/analysis/backlog-lib.mjs:53-71); a staged status that is not finished is no move.
  - :809: S3, during a merge a staged blob equal to MERGE_HEAD's blob is no move.
  - :811-812: HEAD's copy is `git show HEAD:<f>`; S9, an archived file falls back to HEAD's backlog/tasks copy of the same name.
  - :814, the equal-status skip: `if (was.status === 0 && String(headFm.status ?? '').toUpperCase() === status) continue;`. The card and the investigation say about :812; it is :814.
  - :815: anything else is a move and gets the full close.
  - :818: no move means only `recordsFormErrors` (staged lane out-*.txt files).
  - :821-823: a commit that changes a protected path may not also move a task to finished. rule-lists.json:26 lists check-lane-close.mjs among the protected paths.
  - :845: `codeStaged`, the code paths `^(src|scripts|mobile|migrations)/`.
- **Why the full close cannot pass for a folded card on the board** (each read in the code):
  - The range is recomputed from the launch commit L to HEAD (:871, :894, :902). On the board HEAD carries later folds, so a chunk "is not what git diff prints for its paths" (:113-117).
  - Round 1 binds at the commit it reviewed; covered paths changed after it are a fix after review (:613-617; roundSkip at :495 stands only for test-only fixes with a STATION.pass).
  - Grounder quotes are read by line number from the index, else HEAD (:846, :384-385); lines have moved.
  - The round count is 1 plus the round lines in HEAD's Final Summary (:285-286), so a new round line is demanded (:290-292).
- **Other hooks on the same commit**: .husky/commit-msg runs check-backlog-task.mjs and check-task-files.mjs before the close check. check-backlog-task.mjs:30: a code commit naming a task must stage the task file: "Update the task (status, notes, final summary) and stage it in this commit". check-task-files.mjs:11: exempt when no code file is staged.
- **The board job**, scripts/board/board-commit.zsh:4: "a failing hook is a WARN line in the log and the edits stay in the tree for the next run". :12 stages backlog only. :14 writes the whole output to the log. :15 writes the WARN line with the first three lines only.
- **Spec 08 tests**, 08_agents.md:500: "Every lock is proven in BOTH directions (fails on the old shape, passes on the new) before red is claimed". :528: "Red tests first, then the code, through the real hooks." The card's Definition of Done cites :462, :490 and :505 (now :500, :528, :545), 137_mcqueue.md:109 and :84 (now :125 and :98), and 124a:988 (now :992). Stale numbers only; the quotes are right.

#### 2. Facts found (executed)
**The measured problem, from .board/board-commit.log**
- 2026-11-29 08:57:20, 09:07:50 and 09:19:07: `commit rc=1`, then the full output (about 775 lines each), then `WARN commit refused: GATE OK [step-churn-complexity] clean ... FREEZE-1 honest`. The first three lines are pre-commit noise.
- The refusing lines are in the log, not lost. In the 09:07:50 entry: `check-lane-close: task-466: out-code-review: chunk 1 of 6 ... is not what git diff prints for its paths`, `... the round-1 output binds at d51a29508 (the commit it reviewed); 70 covered path(s) changed after it`, the same for task-468 (binds at b43a834a4, 11 paths), 17 grounder lines "the quote is not on ...", and "the task's Final Summary lacks 1 of 1 required line(s) ... Review round 3" and "... Review round 2". The 09:19:07 entry has 34 check-lane-close lines.
- So the card's sentence "keeps only the first three lines of a refused commit's output ... in .board/board-commit.log" is half right. The log keeps everything (:14). Only the WARN line, the one line a person reads, keeps the first three (:15). Part (b) changes that WARN line.
- 09:22:41 rc=0: commit 3c43da476 took task-472 (type record) BUILT to DONE.
- Some refusal lines do not carry a task id (the grounder lines and the Final Summary line come from outcomeErrors without the id). The lines with `task-466:` and `task-468:` name the tasks. That is enough for this card; no hook text changes.

**What a real DONE edit changes in a file**
- 3c43da476, task-472 (`git diff 3c43da476~1 3c43da476 -- <task-472 file>`): exactly three changes. Line 6 `status: BUILT` to `status: DONE`. Line 10 `updated_date` value. Inside the notes section, one blank line and one note line (`2026-11-29: pushed (origin/wf1/mb-rulings 92fab6e9d).`) before the NOTES END marker line. Nothing else. The BUILT copy before it was written by the lane's close commit 11be77c36.
- When a card has no notes section, `--append-notes` creates one. Seen (none of these cards held a Final Summary yet) in 6d5e37ec4 (task-473), 22856feed (task-471), cee03f03f (task-470), 6840aeb8f (task-469) and f83ee61fa (task-475): one blank line, the Implementation Notes heading line, one blank line, the BEGIN marker line, the note, the END marker line, inserted after the previous section (after the DoD end marker or the plan end marker), before the Final Summary heading when there is one (inferred from the canonical order: notes come before the Final Summary on all 116 cards that hold both; T9 proves it with the real CLI).
- When a card has no updated_date line, the CLI adds one after created_date (35467f2a9 task-474; 4b0cf7ab1 task-16).
- Churn check: over every "board edits" commit since 2026-11-20 I counted the changed front matter keys. Apart from new files, only status, updated_date and assignee change often. The few milestone, labels, ordinal and type lines I opened were real edits (for example 4b0cf7ab1: milestone m-2 to m-13 under RR-0501). The AC and checkbox lines that changed were real AC edits (task-470, task-452, task-462). I found no reformatting of untouched lines.
- Line classes that change on `backlog task edit N -s DONE --append-notes '...'`, the complete list: (1) the front matter status line; (2) the front matter updated_date line, changed or added; (3) the notes section: lines appended inside it, or the whole section created with its heading and blank lines. The rule lets any text inside the notes block change, not only appends: the full close reads no notes text, only whether a notes block exists (check-lane-close.mjs:525), and the card says the Implementation Notes section may differ, so no prefix check is added. Every other line class is untouched: id, title and its folded lines, assignee list, created_date, labels, milestone, dependencies, references, type, ordinal, the Description (with the Files line), AC, DoD, the plan, the Final Summary.

**The three cards on the board (HEAD bf2383fc0)**
- task-269: status BUILT (line 6), updated_date line 10, one notes section (heading :376, BEGIN :378, END :446), Final Summary :448-466 with Review round 1 and 2 lines.
- task-466: BUILT, notes heading :372, BEGIN :374, END :418, Final Summary :420-456.
- task-468: BUILT (line 4), notes heading :444, BEGIN :446, END :506, Final Summary :508-542.
- Each holds exactly one BEGIN and one END marker line and no other text containing the marker. Each last commit (5ba988d7b, 1576f427c, 32696ecff) is on origin/wf1/mb-rulings, so DONE is true by 137:77. The board tree is clean for all three.

**The tests today**
- src/tests/backlog/check-lane-close.logic.test.ts: `taskText()` (:17-19) builds a task file with no notes and no updated_date; `scenario()` (:89-211) builds a temp repo with a base commit (the task at `before`, default RUNNING), a lane work commit, then optional `afterFold` (a commit after the lane work, so it sets HEAD's copy), then the staged task (`taskFileText` replaces it whole), lane files from `mutate`, a context file unless `ctx: false`, references unless `refs: false`; `refused()` (:213-217) asserts exit 1 and a pattern and logs `ATTACK n: REFUSED: ...`. The highest ATTACK number is 51.
- Locks that touch this rule and must stay green: ATTACK 1 (:386, MERGED from RUNNING is checked), ATTACK 2b (:393, the board message is checked), ATTACK 10 (:410, protected path plus a move), the exempt test (:418-421, BUILT to BUILT passes), S9 (:1353-1359, archiving a finished task is no move). No test today has a finished HEAD and a different finished staged status, so none expects that refusal.
- src/tests/backlog/board-jobs.logic.test.ts (51 lines): runs the real zsh scripts against temp repos. `pair()` makes a remote and a clone; `job(name, p)` runs `zsh -f scripts/board/<name>` with BOARD_ROOT and BOARD_STATUS_FILE; `run()` (helpers.ts:28-33) strips GIT_* variables. Today it tests only an empty run and a good commit. Nothing tests a refused commit.
- The pinned backlog binary is usable in tests: helpers.ts `backlogBin()`, `makeProject()` (:103-111, statuses include BUILT, MERGED and DONE), `mk()`. backlog-brief-context.logic.test.ts:169 and :190 already run `backlog task edit ... --append-notes`.

**Where the board job runs and where its status is read**
- ~/Library/LaunchAgents/com.maxbld.board-commit.plist runs `/bin/zsh -f /Users/brettpreston_macmini/Buildo-wt-board/scripts/board/board-commit.zsh` every 600 s. So the fix takes effect when it is folded onto the board. No plist change.
- scripts/board/board-ff.zsh:12 writes `WARN uncommitted backlog/ changes; merge skipped` to BOARD-STATUS-6421.txt and reads nothing from board-commit.log. board-ff.zsh is not on the Files line (see Not in this card).

#### 3. The change, in build order
1. **Tests first** (section 4), in the two test files of the Files line.
2. **Part (a), scripts/hooks/check-lane-close.mjs.**
   - One exported pure function, placed above check() (near :776):

     `export function pureStatusMove({ headText, stagedText, finished })`

     Inputs: `headText`, the HEAD blob of the task file (for an archived file, HEAD's backlog/tasks copy, as :811-812 already reads it); `stagedText`, the index blob (:803); `finished`, the Set of upper-case finished words (:797).
     Output: `true` only when every condition holds, else `false`. It never throws; anything it cannot read is `false` (full close, fail closed).
     1. Both texts open with a front matter block: a first line `---` and the first later line `---`, found with the same regex parseFM uses (backlog-lib.mjs:54), so the two splits cannot differ.
     2. In each front matter, exactly one top-level line starts `status:` and at most one starts `updated_date:`.
     3. The parseFM status of each copy, upper-cased, is in `finished`. The words may differ or be equal.
     4. In each body (after the front matter), the NOTES marker lines are whole lines, compared exactly as check-lane-close.mjs:525 spells the BEGIN marker, and the END marker the same way. Either there is no marker line, or exactly one BEGIN line and, after it, exactly one END line. Any other count or order is `false`. A marker inside a longer line is ordinary text and is compared.
     5. The front matter with its `status:` line and its `updated_date:` line removed is byte-equal in the two copies.
     6. The body with its notes block removed is byte-equal in the two copies. The notes block is: the newlines just before it, then an optional Implementation Notes heading line and the blank lines after it, then the BEGIN marker line through the END marker line. In regex terms the builder removes, with the m flag, `\n*(?:^## Implementation Notes\n+)?^<BEGIN marker>$[\s\S]*?^<END marker>$` (the markers written out in the code, not in this plan). Removing it from a body that has none changes nothing. Where the block sits is compared too: in each copy the text before the BEGIN marker line must hold as many BEGIN comment markers of sections as END ones (the same regex counts both), so the block lies between two sections and never inside the Description, the plan, the AC, the DoD or the Final Summary (a block there would be removed before the comparison and would hide text the close reads). Run on task-269, task-466 and task-468 with a simulated DONE edit: true; with the block inserted inside the Final Summary markers, inside the Description or inside the plan: false.
     Why this covers both real shapes: with notes in both copies, both lose the same span and the rest must match. With notes only in the staged copy, the created span (blank line, heading, blank line, markers) is removed whole and leaves the text that HEAD had, because the CLI inserts it between two sections that were already separated by one blank line (checked on the six examples above).
   - One line in check(), directly after :814:

     `if (was.status === 0 && staged.every((p) => p.startsWith('backlog/')) && boardRef && git(['merge-base', '--is-ancestor', 'HEAD', boardRef]).status === 0 && pureStatusMove({ headText: was.stdout, stagedText: now.stdout, finished })) continue;`

     With a one-line comment: task-478 (RR-0565), a card already finished at HEAD whose staged copy changes only the status (to another finished word), updated_date and the notes is no move; a commit that stages any path outside backlog/, or whose HEAD is not an ancestor of the board ref, keeps the full close (a fix after a review still voids the round).
   - Why the `backlog/` condition: check-backlog-task.mjs:30 makes every code commit stage its task file. Without the condition, a lane could commit a code fix after its review together with a notes line and DONE, and the move would be skipped. With it, that commit gets the full close as today, and :613-617 refuses the fix after review. The board job stages backlog only (board-commit.zsh:12), so the board edit always meets it. It also keeps the self-edit rule meaningful: a commit that stages a protected path is not under backlog/, so a pure DONE in it gets the full close and :822-823 as today.
   - Why the ancestry condition, git merge-base --is-ancestor HEAD <boardRef> (boardRef is computed at :786; a null boardRef, or any exit other than 0, keeps the full close): the two-commit variant of section 5. A lane closes BUILT in full, commits code under any Task trailer while the card stays BUILT (equal status, so :814 checks nothing), then sets a pure DONE. Before this card that DONE re-ran the full close and :613-617 refused the fix after review; without this condition it would be skipped. On a lane branch the lane tip is ahead of the board ref, so HEAD is not an ancestor of it and the DONE gets the full close. On the board HEAD is the board ref, in the board job and in a fold merge alike. Run at d98c76fe5: the board worktree exits 0; a branch with commits the board lacks (wf2/board-move, 2 ahead) exits 1. The commit message is not used: a lane can write the board job's message (header comment, :4-5, and ATTACK 2b). The equal-status skip at :814 is not touched; its hole stays out of scope (RR-0565).
   - One clause in the header comment (:4-5): "a task already finished at HEAD whose staged copy differs only in the status (to another finished word), updated_date and the notes, in a commit that stages only backlog/ paths and whose HEAD is an ancestor of the board ref, is no move (task-478, RR-0565); the skip trusts that HEAD's finished status was closed".
   - Nothing else in the file changes. The S3 and S9 allowances, the equal-status skip, the table keys from the board and every check of the full close stay as they are.
3. **Part (b), scripts/board/board-commit.zsh**, line 15 becomes two lines:

   `LN=(${(f)OUT}); CL=(${(M)LN:#check-lane-close:*}); (( $#CL )) || CL=(${LN[$(( $#LN > 3 ? $#LN - 2 : 1 )),-1]})`

   `[ $RC -eq 0 ] || warn "commit refused: ${(j: | :)CL}"`

   - The WARN line now holds every `check-lane-close:` line of the output, joined by ` | `. The array is LN and never L: L is the log path set at :6 and used by warn at :8 (`>> $L`), so no variable on line 15 may be named L (run in zsh: after L=(${(f)OUT}) the type of L is array; with LN it stays scalar and the sample lines come out as above). Output lines without that prefix (the continuation lines of a refusal) stay in the log above the WARN line, and the fallback is the last three lines of the output whatever hook wrote them. With none (another hook refused), it holds the last three lines of the output, which in a commit-msg refusal are the refusing hook's own lines (the hooks stop at the first failure, .husky/commit-msg uses `&&`).
   - Tried with `zsh -f -c` on sample text: two lines with a check-lane-close line among noise give only that line; five lines with none give the last three; two lines give both; empty output gives an empty tail.
   - The plain `[-3,-1]` slice of a two-line array is empty in zsh (tried), so the index is computed.
   - :14 (the full output into the log) and the `exit 0` stay. The WARN line can be long (34 lines on 09:19:07); it is one line of the log either way.
4. Nothing else: no flag, no env switch, no status word, no new tool, no table change, no spec change (see Not in this card).

#### 4. Tests first
Each test is named with what makes it red today. The red is taken as on task-475: commit the tests alone through the hooks; the pre-commit related run refuses (evidence red.out in the lane folder), then tests and code go in the one work commit, whose related run is the green.

New describe at the end of check-lane-close.logic.test.ts: "task-478 (RR-0565): a pure status move of an already finished card". Shared parts: `HEADTXT`, a folded card at HEAD: `taskText({ status: 'BUILT' })` with an `updated_date` line after the status line, a notes section holding one line, and a Final Summary holding one `Review round 1:` line, set at HEAD by `laneWork: { [TASK]: HEADTXT }` with `folded: true`, so HEAD is the board ref and an ancestor of it (afterFold would put HEAD ahead of the board ref). `done(t, word)` rewrites only the status line, the updated_date value and appends one note line inside the notes section. Every scenario of T1 to T3 uses `mutate: () => ({})`, `ctx: false` and `refs: false`, so there is no lane report and the full close cannot pass. scenario() still stages the lane directory (it writes GROUNDER.md there, lens-input writes the in- files there, and it ends with git add -A), so every scenario of T1 to T4 and T7 also passes `afterStage: (d) => run('git', ['reset', '-q', '--', 'docs/reports/lanes'], { cwd: d })`, which leaves the task file as the only staged path (T6 adds its one extra path).

- **T1 (red today, green after): a folded BUILT card goes DONE with one note.** `scenario({ laneWork: { [TASK]: HEADTXT }, folded: true, taskFileText: done(HEADTXT, 'DONE'), msg: 'docs(137_mcqueue): board edits 2026-11-29 10:00\n', ... })` exits 0. Red: today the status differs at :814, so the full close runs and exits 1 ("holds a TASK file naming exactly task-7").
- **T2 (red, green): the notes section is created by the DONE edit.** HEAD copy without a notes section and with a Final Summary; staged copy with DONE, a new updated_date line and the section inserted in the CLI's form before the Final Summary heading. Exits 0. Red as T1.
- **T3 (red, green): finished to finished in other words.** BUILT to MERGED, and DONE to BUILT (HEAD copy DONE via laneWork), each changing only status, updated_date and notes. Each exits 0. Red as T1. Decision on DONE to BUILT: allowed by the same rule. HEAD already holds the stronger word; the copy was either closed in full or reached DONE by this skip from a closed copy; BUILT claims less.
- **T4, ATTACK 52 (green both ways, survive-the-fix lock): any other difference keeps the full close.** One loop over `done(HEADTXT, 'DONE')` plus one more change, each refused with exit 1: the title; the assignee list (a second assignee); the type (build to fix); the milestone; a references line added; a labels line added; a dependencies item added; the Files line (one path added); one Description sentence; an AC line ticked; a plan line; a `Review round 2:` line added to the Final Summary; any Final Summary text changed; a second `status:` line in the front matter; a `status: DONE` line added in the body (not stripped); a second BEGIN marker line; the END marker line moved above the BEGIN line; the notes END marker moved down so the Final Summary falls inside the notes; the whole notes block, holding a Review round 2 line, moved inside the Final Summary markers; the same block moved inside the Description; the same block inserted inside the plan. Each case logs its ATTACK 52 line.
- **T5, ATTACK 53 (green both ways): a move from a status that is not finished keeps the full close.** HEAD copy RUNNING (laneWork, folded), staged copy DONE, and a second case BUILT, differing only in status, updated_date and notes: refused. This is "a lane sets RUNNING to BUILT directly (full close)".
- **T6, ATTACK 54 (green both ways): a pure DONE in a commit that stages anything outside backlog/ keeps the full close.** (a) `staged: { 'src/a.ts': ... }` with the pure DONE copy: refused (today and after; the full close names the change outside the reviewed range, :918-919). (b) a staged `docs/reports/reviews/task-7/context-r1.md` (`ctx` left on): refused. (c) a staged `.husky/commit-msg`: refused, with the self-edit line of :823.
- **T7, ATTACK 55 (green both ways): out and back in two commits.** Commit 1, BUILT to RUNNING with a body edit: already allowed today (:807; asserted by the existing exempt test, `status: 'RUNNING'` exits 0). Commit 2, modelled by a HEAD copy at RUNNING with that edit (laneWork, folded) and a staged copy at DONE differing only in status, updated_date and notes: refused, because HEAD is not finished. So the pair opens no hole: going back to finished is a full close.
- **T8 (red: the export does not exist, so `typeof m.pureStatusMove` is 'undefined'): the pure function on literal texts.** True: notes appended; notes created; updated_date changed; updated_date added; BUILT to DONE, BUILT to MERGED, DONE to BUILT. False: each class of T4; HEAD status RUNNING; staged status RUNNING; a text with no front matter; an empty text; a marker inside a longer line in the plan when the plan line also changes.
- **T9 (red: the export does not exist): the real CLI edit passes and other CLI edits do not.** With `makeProject()` and `mk()` (pinned backlog 1.55.3): create a task with `--ac one`, then `backlog task edit N -s BUILT --plan 'P' --final-summary 'Review round 1: ...' --append-notes 'first'`; read the file (A). Then `backlog task edit N -s DONE --append-notes 'pushed (origin/wf1/mb-rulings abc1234).'`; read it (B). `pureStatusMove(A, B)` is true, and the changed lines of A to B are only the status line, the updated_date line and notes lines (asserted line by line, so a future CLI that reformats other lines turns this red). Second task with a Final Summary and no notes before the DONE edit (the one real case of the creation shape): true. From A, `-s DONE --final-summary 'other'`: false. From A, `-s DONE --check-ac 1`: false. (The builder checks the flag names with `backlog task edit --help` first.)
- **T10, board-jobs.logic.test.ts (red today, green after): a refused commit names the refusing task in the WARN line.** In the clone, `git config core.hooksPath <dir>`, with an executable `commit-msg` that prints four `GATE OK noise n` lines, then `check-lane-close: task-9: the reason` to stderr, then `trailing`, and exits 1. Edit backlog/tasks/task-1.md and run the job. Assert: exit 0; HEAD unchanged; `git status --porcelain -- backlog` not empty; the last line of `.board/board-commit.log` matches `/ WARN commit refused: check-lane-close: task-9: the reason$/` and does not contain `GATE OK`. Red: today the WARN line holds the three noise lines.
- **T11, board-jobs.logic.test.ts (red, green): with no check-lane-close line, the WARN line holds the last lines.** The hook prints four noise lines then `hook-x: refused: the why` and exits 1. The WARN line ends with `hook-x: refused: the why`. Red: today the first three lines only.
- **T12, ATTACK 56 (green both ways): the ancestry condition and the other new paths each have a lock.** (a) ancestry: the HEAD copy set by laneWork with the board ref left at the base (no folded) and the pure DONE staged: refused, since the lane tip is ahead of the board ref; the same with `folded: true`: exits 0. T1 to T4, T6 and T7 use the folded shape for this reason: with the HEAD copy set by afterFold, HEAD is ahead of the board ref and each would be refused by the ancestry condition, so none would test its own condition. (b) two task files in one commit, one pure DONE and one real move (otherTask): refused. (c) a merge (mergeHead 'other') staging the pure DONE exits 0, as a plain commit does; with one body line changed: refused. (d) the archive path (finalTaskPath under backlog/archive/tasks) with the pure DONE exits 0; with a body change: refused. (e) ATTACK 9 (assignee dropped in the closing copy) stays refused. The builder confirms (c) and (d) by running them.
- **Invocation:** lane-guard B6 refused `npm run test -- <paths>` on task-471, so red and green come from the pre-commit related run, as on task-475. The full suite runs only through the push station, on the work commit.

#### 5. Attack cases, and why each stays refused
- **A lane sets RUNNING to BUILT directly.** HEAD is not finished, so the new line does not apply; full close (T5).
- **A lane commits BUILT with a failing close, then sets DONE.** The first BUILT cannot land: it is a move from RUNNING and is checked in full. Only a bypassed hook (`--no-verify`) lands it, which is outside the check today (Not in this card).
- **A card BUILT at HEAD gets a body or Final Summary edit plus DONE.** The body outside the notes is compared byte for byte; any change there is a full close (T4).
- **BUILT to a status that is not finished and back, in two commits.** Commit 1 is not checked today: :807 skips a staged status that is not finished, so a body edit rides along. Commit 2 has HEAD not finished, so it is a full close (T7). The pair opens no hole. The unchecked commit 1 is pre-existing (:807) and harmless, because the full close of commit 2 judges the edited copy.
- **DONE to BUILT with nothing else.** Allowed by the same rule (T3); reasoning in T3.
- **A fix commit to code after the review with only a status move on the task file.** In one commit: refused, by the `backlog/` condition, then the full close (:613-617 or :918-919) (T6). In two commits (code with the task left at BUILT and a notes line, then a pure DONE): the first commit is equal status and skipped at :814 today, so no close check sees it; check-task-files.mjs only checks the Files line and check-backlog-task.mjs only the trailer. Before this card the later DONE re-ran the full close and would have refused it on a lane branch; it still does, by the ancestry condition of section 3 (the lane tip is ahead of the board ref, T12). This is a hole that exists today at :814 (any commit while the task stays BUILT is unchecked). On a lane branch this card does not make it easier to reach (ancestry, above). A path-history test ("no covered path changed since the card became finished") is not used: run at d98c76fe5, the paths under src, scripts, mobile and migrations changed since the folding commits are 124 for task-466 (3fbe55f59), 75 for task-468 (a99a48fa6) and 0 for task-269 (92fab6e9d), so it would refuse the very edit this card must let through for two of the three cards (the 70 above counted from the round-1 binding, not from the fold). The pre-existing :814 hole on the board itself stays out of scope by RR-0565; listed below.
- **A body edit while BUILT, then a pure DONE.** The same :814 skip: BUILT to BUILT with any body edit is no move today (the exempt test at :420 passes such a copy). Then the pure DONE compares with that edited HEAD and is skipped. Before this card the DONE re-ran the full close on the edited copy. Pre-existing at :814; out of scope; listed below.

#### 6. Risks
- **A CLI that reformats.** If a DONE edit ever rewrites another line (quoting, folding, checkbox form), the rule refuses it and the board stays refused, loudly now. T9 pins the line classes of the pinned 1.55.3 binary. The three cards' copies were written by their lanes' close commits, as task-472's was before its DONE edit changed only the three classes. Whether the CLI leaves each of the three files untouched apart from the three classes is UNVERIFIED until the edit is made.
- **DONE with other edits in the same CLI call.** `--check-ac`, `--check-dod` or `--final-summary` in the DONE edit change compared lines and get the full close, which fails on the board. The DONE edit must be status and notes only (section 9).
- **Other pending board edits in the same auto-commit.** All are under backlog/. A card not finished, or equal in status, is no move as today. If any card in the commit is a real move, the commit is refused and the WARN line names it.
- **task-477 is open on the same table** (status LATER, Files: rule-lists.json and its test). This card does not touch the table. If task-477 folds first and changes `exempt`, this lane must merge wf2/board before its close (:829), as PLAN-475-v1 section 6 describes.
- **The lane's own close.** check-lane-close.mjs is a protected path (rule-lists.json:26). The work commit (tests, hook, zsh, task notes) moves no task to finished; the close (BUILT) is a later records-only commit, as on task-470 and task-475 (:821-823).
- **Long WARN lines.** On 09:19:07 the joined line would be about 34 lines of text. It is still one log line; the full output stays above it.

Files: scripts/hooks/check-lane-close.mjs, scripts/board/board-commit.zsh, scripts/board/board-ff.zsh, src/tests/backlog/check-lane-close.logic.test.ts, src/tests/backlog/board-jobs.logic.test.ts

Files line check: `node scripts/analysis/rule-lists.mjs resolve --files "<the line>" --type fix --letter S` (letter S: milestone m-1, milestoneLetter run in memory) exits 0 with `exempt` [] and `unmatched` []. Per path: scripts/hooks/check-lane-close.mjs and scripts/board/board-commit.zsh match the lane-tools row (agents-s5-1to3, agents-s7-s11, eng-all); the two test files match the tests row (eng-all); every_task adds plan-protocol; the letter adds inc-S and ms-S. All six are in `output_off` (rule-lists.json:247), so the output review is the code-review lens. All four paths are tracked (`git ls-files`). The task file, docs/reports/reviews/task-478/ and docs/reports/lanes/ are always allowed by the Files hook (check-task-files.mjs:10). No generated file changes: the close check and the board script feed no generator I found, and the rule-list page is built from kinds (rule-lists.mjs:549), which this card does not touch. No spec note is required by a hook: check-spec-diff.mjs triggers only on scripts/steps/, scripts/lib/compute/ and descriptor files.

#### 7. Not in this card
- **The reason on BOARD-STATUS-6421.txt.** board-ff.zsh:12 could append the last WARN line of .board/board-commit.log to its status line (one line), but board-ff.zsh is not on the Files line. With this card the reason is in the WARN line of .board/board-commit.log only: the card's part (b) wording, 'named where the board status is read', is met for the log and not for BOARD-STATUS-6421.txt, which board-ff.zsh writes. Whether to add board-ff.zsh and one board-jobs test line to the Files line is the operator's call, put to him as the one question below; this plan does not widen the card.
- **The equal-status skip at check-lane-close.mjs:814**: body edits and code commits while a card stays finished are not checked. Pre-existing; see section 5.
- **Commits made with `--no-verify`.** No commit-msg hook sees them. Pre-existing. The new skip trusts that a card finished at HEAD was closed: a BUILT that landed with --no-verify, or by a hand edit made outside the hooks, can now go to DONE with no close, where before this card that DONE was a full close that would have looked at it. It is the same trust the equal-status skip at :814 already places in HEAD's finished status, and the header comment clause says so.
- **A dated note in Spec 08.** 08_agents.md:229 and 137_mcqueue.md:134 say the check refuses a commit that sets BUILT or DONE without the records. After this card that is true except for a pure status move of a card already finished. No hook or rule I found forces the note, and the card says "nothing else". If the orchestrator wants it, one line after 08_agents.md:241 (end of 5.3) and 08_agents.md on the Files line: "Dated note 2026-11-29 (M-246, prior text kept; task-478; RR-0565): a card already finished at HEAD whose staged copy differs only in its status (to another finished word), updated_date and notes, in a commit that stages only backlog/ paths, is not re-closed; any other change, a move from a status not finished, any path outside backlog/, or a HEAD the board does not hold keeps the full close." (08_agents.md resolves to eng-all, plan-protocol, inc-S, ms-S; unmatched [].)
- **Task ids on every refusal line.** The grounder and Final Summary lines of the close check carry no task id. Not changed.
- **The stale line numbers in the card's Definition of Done** (section 1).
- **The missing SPEC LINK header of board-jobs.logic.test.ts** (pre-existing; no hook enforces it that I found).

Operator steps: none. The fold onto the board and the station push are the usual ones.

OPERATOR QUESTIONS: one. The card says a refused board commit is named where the board status is read. BOARD-STATUS-6421.txt is written by scripts/board/board-ff.zsh, which is not on the Files line, so this plan meets that wording for .board/board-commit.log only. Add scripts/board/board-ff.zsh and one board-jobs test to the card (a one-line change so the status file also carries the last refusal; recommended), or accept the log as the place the reason is read? The plan launches either way (see QUESTIONS-RULED.md in docs/reports/reviews/task-478).

UNVERIFIED:
- That `backlog task edit N -s DONE --append-notes` leaves every other line of the board copies of task-269, task-466 and task-468 unchanged (not run; evidence: task-472 in 3c43da476 and the churn check of section 2). T9 proves it for files the CLI wrote.
- That `-s` with `--check-ac` and `--final-summary` is accepted in one call on 1.55.3 (the flags exist and are in use: scripts/analysis/backlog-brief.mjs:190 and backlog-brief-context.logic.test.ts:20 and :169; T9 makes the call).
- That `core.hooksPath` in the temp clone is honoured by `git commit` with the host's global git config (T10 and T11 assert the refusal, so a wrong setup fails loudly).
- That the pre-commit related run refuses a red test-only commit here as it did on task-475.
- The investigation's history count (no folded lane build or fix card went BUILT to DONE through the check since cb026342c, 2026-11-20 08:43) was not recounted; I checked only task-440 (2e841147f, a direct close) and task-472.
- The investigation's line numbers: :812 is :814, :807 (S3) is :809, :792 is :793, :833 is :831, :866 is :871; the rest match.

#### 8. Proof it fixes the problem
After the fold of this card onto wf2/board (the hook and the zsh script run from the board worktree), in /Users/brettpreston_macmini/Buildo-wt-board:

1. `backlog task edit 466 -s DONE --append-notes '2026-11-29: pushed (origin/wf1/mb-rulings 92fab6e9d).'`
2. `backlog task edit 468 -s DONE --append-notes '2026-11-29: pushed (origin/wf1/mb-rulings 92fab6e9d).'`
3. `backlog task edit 269 -s DONE --append-notes '2026-11-29: pushed (origin/wf1/mb-rulings 92fab6e9d).'`
4. Wait for the board job (launchd, every 600 s), or run it once: `zsh -f scripts/board/board-commit.zsh`. Then `grep 'commit rc=' .board/board-commit.log | tail -1` reads `commit rc=0` (the log's last line is hook output, so `tail -1` alone does not show it) and `git log -1 --stat` shows the three task files, plus any other board edit pending at that time.

Why each passes, walking the rule over what the edit changes (same for the three; line numbers of each HEAD copy from section 2):
- The board job stages backlog only (board-commit.zsh:12), so `staged.every(p => p.startsWith('backlog/'))` holds.
- For task-466: HEAD's copy (`git show HEAD:<file>`, :811) has `status: BUILT` (line 6), in `finished`. The staged copy has `status: DONE`, in `finished`. Condition 3 holds.
- Front matter: each copy has one status line and one updated_date line (line 10); the edit changes only those two. With them removed, the front matter is byte-equal. Condition 2 and 5 hold.
- Body: one BEGIN marker line (:374) and one END marker line (:418) in each copy; the edit adds one blank line and the note line before the END line. With the block from the blank lines before the heading (:372) through the END line removed, the two bodies are byte-equal: the Description with its Files line, AC, DoD, the plan, and the Final Summary (:420-456, with its round lines) are untouched. Conditions 4 and 6 hold.
- So `pureStatusMove` returns true and the line after :814 skips task-466: it is no move. The same walk holds for task-468 (status line 4, updated_date line 8, notes :444-506, Final Summary :508-542) and task-269 (status line 6, updated_date line 10, notes :376-446, Final Summary :448-466).
- With no move, check() returns `recordsFormErrors` (:818), which checks staged lane out-*.txt files only; none is staged, so it returns 0. None of the refusals in the 09:07:50 entry can occur: the range, chunk, binding, quote and round checks belong to the full close, which is not run.
- The other commit-msg hooks: check-backlog-task.mjs and check-task-files.mjs are exempt with no code staged (check-task-files.mjs:11), as they were for task-472's DONE in 3c43da476, which landed rc=0 with the same message form.
- If any of the three edits changed another line, the commit is refused as today, and the WARN line now reads `commit refused: check-lane-close: task-NNN: ...`, naming the card and the reason.

STATUS: ready

Plan review round 1: 14 folded, 0 task, 0 ruling, 0 wontfix, 4 pile; grounder docs/reports/reviews/task-478/GROUNDER-PLAN.md; triage docs/reports/reviews/task-478/TRIAGE-PLAN.md
plan-error-paths#1 HIGH folded the lane tip is ahea
plan-error-paths#4 MED folded the same trust the e
integration#1 HIGH folded so no variable on li
integration#2 MED folded this plan does not w
reality-check#1 MED folded the log's last line
regression#1 HIGH folded git(['merge-base', '
regression#2 MED folded the whole notes bloc

## Implementation Notes
2026-11-29 taken on the board at lane launch (lane BL-MCFIX478, worktree /Users/brettpreston_macmini/Buildo-wt-mcfix478, branch wf2/mcfix478), RR-0240

2026-11-29 red: tests T1-T12 added first (check-lane-close.logic.test.ts task-478 block, board-jobs.logic.test.ts T10/T11); commit attempt with only the tests and the task file staged (red.out in the lane folder).

2026-11-29 red (lane folder red.out): commit attempt with only the tests and the task file staged was refused by the pre-commit related run, 9 failed | 243 passed (252): T1, T2, T3, T8, T9, T10, T11, T12c, T12d red; T4 (22 cases), T5, T6, T7, T12a, T12b green both ways as planned. A first attempt (red-attempt1-rpc-timeout.out) stopped on a worker report-channel timeout because T4 ran 22 synchronous scenarios in one test; T4 and T12 were split into one test per case (departure: test shape only).

2026-11-29 departure (part a): the notes block is removed with the blank lines on both sides and replaced by one blank-line separator, and the body is compared with leading and trailing newlines trimmed (the plan's regex took only the newlines before the block); the CLI places the created section before the next heading with its blank line after it, so both forms compare equal. Checked on CLI-written files (pinned 1.55.3) and on the board copies of task-269, task-466 and task-468 with a simulated DONE edit: true.

2026-11-29 green: work commit 1bd4604f8 landed through the real hooks; pre-commit related run 363 passed (363), 3 files (green.out in the lane folder). Two earlier work-commit attempts were refused and are kept: green-attempt1-rpc-timeout.out (the worker report channel timed out after a long run of synchronous scenarios; fixed by one timer turn before each task-478 test, test shape only) and green-attempt2-T8.out (T8 'a marker inside a longer line in the plan, unchanged' was false: the placement count read markers inside longer lines; fixed by counting whole-line section markers only, as the plan words it: a marker inside a longer line is ordinary text and is compared).

2026-11-29 current-checks on 1bd4604f8: emit-mobile-surfaces --check 'surfaces ok (8 surfaces, 55 goldens)'; generate-surface-registry --check 'clean, no drift (180 rows, 180 descriptors)'; rule-lists page --check 'is current'.

2026-11-29 output review round 1: out-code-review.txt sha256:fcb01f27e2a0 findings:3 (out-code-review#1 DEFER LOW, #2 DEFER LOW, #3 DEFER NIT); FINDINGS.md in docs/reports/lanes/2026-11-29/BL-MCFIX478; grounder owed (task stays RUNNING).

2026-11-29 round-1 fix (grounder Cairn-Ground-O478, grounder#1 CONFIRMED MED, FIXES.md): red first, the two test lines alone (the OTHER_CHANGES case 'whole-line Final Summary markers inside the notes' and a T8 true-direction line for a marker quoted inside a longer note line); commit attempt refused by the related run (fix-red.out in the lane folder).

2026-11-29 fix red (fix-red.out): refused, 2 failed | 246 passed (248): the T4 case 'whole-line Final Summary markers inside the notes' (exit 0, expected 1) and T8 (its false loop: true, expected false; the new true-direction line sits after that loop, so its red-side run was not reached). Fix: one line in bodyRest of pureStatusMove, a whole-line section marker inside the notes returns null (full close).

2026-11-29 merge of the task-477 close fold d3811394a (an ancestor of wf2/board; rule-lists.json unchanged from it to the board tip) into wf2/mcfix478 with a merge commit, after the fix 10569aceb and before the round-2 records, so the branch table equals the board's for the close. A first merge of the whole board tip (task-265 folds) was refused by the cite-arms gate (FAIL:C:no-task, no-mf-task, P:no-record; merge-commit.out) and backed out with git merge --abort as the orchestrator directed.

2026-11-29 output review round 2 (whole range, same names): context-r4.md, out-code-review.txt sha256:f6059d1f9488 findings:3 (out-code-review#1 DEFER MED, #2 DEFER LOW, #3 DEFER LOW); FINDINGS.md; grounder owed. Current-checks clean on the branch head.

2026-11-29 round 2 ruled by Cairn-Ground-O478: 3 lens ids REJECTED, no fix, no third round; GROUNDER.md and TRIAGE.md of round 2 copied into the lane folder; --outcomes: checked 0 ids, rc 0. Not closed: the board-ff.zsh operator question is open.

2026-11-29 RR-0568 (operator, typed 2026-11-29, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md, end of file), verbatim: "4. yes add it - approved" (item 4: should scripts/board/board-ff.zsh join task-478, a one-line change and one test, so BOARD-STATUS-6421.txt carries the last refused board commit's reason). scripts/board/board-ff.zsh is added to the Files line in the Description and in the plan; nothing else in either changes.

2026-11-29 RR-0568 red: T13 and its twin added to board-jobs.logic.test.ts; commit attempt with the test and the task file alone (ff-red.out).

2026-11-29 RR-0568 red (ff-red.out): refused, 1 failed | 6 passed (7): T13 red; the twin green both ways. Change: board-ff.zsh line 12 became two lines: W is the newest ' WARN commit refused' line of .board/board-commit.log from column 21 to 320 (one line, at most 300 characters; empty, quietly, with no log), and the merge-skipped WARN appends '; last refusal: $W' only when W is not empty.

## References
- docs/reports/reviews/task-478/GROUNDER-PLAN.md
- docs/reports/reviews/task-478/TRIAGE-PLAN.md
- docs/reports/reviews/task-478/seat-integration-1.md
- docs/reports/reviews/task-478/seat-reality-check-1.md
- docs/reports/reviews/task-478/seat-regression-1.md
- compliance:agents-s5-1to3 docs/specs/00-architecture/08_agents.md
- compliance:agents-s7-s11 docs/specs/00-architecture/08_agents.md
- compliance:eng-all docs/specs/00_engineering_standards.md
- compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
- compliance:inc-S backlog/docs/increments/doc-2 - Increment-S-requirements.md
- compliance:ms-S backlog/milestones/m-1 - increment-1·b-search-[s].md
- docs/reports/lanes/2026-11-29/BL-MCFIX478/REPORT.md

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
- RR-0501 Increment 1-C plan approved: McApp four cards first, then McWeb three with wiring; polish and later items to the last increment — "So we have four mega tasks for McApp - that looks good and three for McWeb." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2608)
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
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards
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
- RR-0164 Answer ONE-4
- RR-0165 Answer ONE-5
- RR-0166 Answer ONE-12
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
m-1 Increment 1·B Search [S]

### Description

Increment S (re-opened, scenario slice)

### Problems
- None named in the S brief (docs/reports/plan-import/raw/2026-11-19/search-brief.json carries inc, deliverable and specs only).
- Found by the R10 validation pass (task-316, 2026-11-19), text left as found: the first two Storage set-up lines below still say a 35 s loading screen and LOAD.3; RR-0176 (decision-43, supersedes RR-0174) rules no 35 s cap and LOAD.3 dropped (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:785) "yes that is correct"
- Found by the R10 validation pass: two Storage set-up lines and four Register rulings lines end with the word undefined where a quote belongs (generator defect, draft task on backlog-brief.mjs); doc-16 section 5 row S still reads LOAD.1 to LOAD.3 (backlog/docs/doc-16 - McStorage-policy-v2.md:108)

### Project objectives
- Objective: finish a completed project, a database that works and is ready (operator 2026-11-17) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "our objective is to finish a completed project ie a database that works and is ready"
- The database exists to service the designed report, details and search page (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "the database is created to service the existing report and details as clairfied in the McFrontend. This includes the search page"
- A task that serves neither a designed element nor a supporting function is most likely not relevant (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "If the ultimate numbers are not servicing this... or a supporting function the task most likely is not relevant or feeds old code"
- Five principles, keep it simple, no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3) "standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep"
- One plan only (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "we need one plan - we can only execute one plan"

### Increment objectives
- Search comes before increment 1: the search page, then (1) address confusion, (2) lot confusion (docs/reports/plan-import/raw/2026-11-19/search-brief.json inc; ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:673) "because we have done this plan by increments what about the "This Lot" information (Main page) and details as well as t"
- The search identifies two-or-more parcels at one address, a mis-typed address, or a possible semi lot, and wires each to the report; the semi calculation stays in Increment 7 (7.25) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:796) "Maybe the search portion done now with the page."
- What the customer sees: the 65 designed search elements A (search page), B (address confusion), C (lot confusion, lot map), D (semi question page), E (web search pages), F (landing entry), G (hand-off to the report) (backlog/docs/increments/doc-2 - Increment-S-requirements.md:27) "| id | element | where | status | deliverers | built |"

### Objectives
- Search comes before increment 1: the search page, then (1) address confusion, (2) lot confusion; most of it is already built (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:673) "Operator, verbatim: "because we have done this plan by increments what about the "This Lot" information (Main page) and details as well as t"

### Deliverable
- A user types any Toronto address, resolves address or lot confusion through the designed pages (choose your lot, and the three states: intersection, no lot linked, many lots), and lands on the report (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:682) "Readings: (1) Q-GAP-0 image hold R-IMG1..3 LIFTED (dated note owed, M-246 form). (2) Q-GAP-2 "Most space": every option, a tie goes to the l"
- The search pages follow the Daylight product standard (small pages v8); today they are still old dark on origin (mobile/src/constants/parcelSearch.ts:58) (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1100) "R-D1 Daylight is the product standard: small pages (v8), landing (v10+), report (B v3: summary + concept gallery), demo "

### Specs
- Spec 89 parcel cost model tool (search parser rules): origin:docs/specs/02-web-admin/89_parcel_cost_model_tool.md
- Spec 126 MaxBLD surface standard: origin:docs/specs/02-web-admin/126_maxbld_surface_standard.md
- Current search (latest rendering + later rulings): ~/Buildo-scratch/lanes-20261117/search-delta/CURRENT-SEARCH.md
- MORNING-DECISIONS.md: ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md
- McFrontend phase1 open-questions.md (search and small-pages rulings): ~/Buildo-scratch/mcfrontend/phase1/open-questions.md
- PROTOCOL.md: ~/Buildo-scratch/panel-tools/PROTOCOL.md

### Rulings
- Search pages come first in the plan, before increment 1 (RR-0005) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:673) "the search pages should be even before the increment 1"
- Search parser: fix the street direction guard and the unit-token strip before launch (RR-0166) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "ONE-12 a"
- W5 choose your parcel on the web is deferred and the web live switch stays off (RR-0170) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "ONE-35 b"
- Lot map: the street name on the road comes from the map's own road labels (RR-0172) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:775) "Map's road labels (Recommended)"
- The 'faces the street' rule question was withdrawn by the operator (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:774) "why does this matter? do you not know how to do the lookup?"
- Loading screen: the animation keeps its own length and always runs to completion; the button waits for the report AND See details; LOAD.3 not needed (RR-0176, supersedes RR-0174 which said 35,000 ms) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:785) "yes that is correct"
- The customer read module W (1.3) is built now in Increment 1 (RR-0178) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:789) "1. it has to happen now - read the objectives"
- A load-failure page is a task, built from the other small pages (RR-0179) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:789) "2. Add it as a task using the othr mini pages as a template"
- Web recent-search chips (E.6) stay deferred (RR-0180) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:789) "3. This can stay defferred for now"
- 1·B builds A.6 and C.12 as their own tasks and identifies the semi lot; the semi calculation stays in 7.25 (RR-0182) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:796) "Maybe the search portion done now with the page."
- The semi question page is designed like the other small pages: a v8 mock for approval, then built (RR-0184) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:801) "also need a semi question page similar to a min page"
- Small pages: Daylight ("modern") is the product standard (R-D1) (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1098) "Just looking at the small pages - love it! Let's go with modern."
- Increment 1·B starts as a validation pass of its tasks, the semi page placeholder, the McFrontend fields and page tasks, dependencies and the prior panel records (RR-0257) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1019) "This work has been done - just validation."

### Storage set-up
- McStorage policy v2: a lot's numbers (main page and See details) are computed on first open from the search page (behind the 35 s loading screen), on track, or on owner input; stored with the stamp (Layer 2 table_version, evaluator_version, settings sha); a stale record is never served and is recomputed; no record for unopened lots; no all-lot fill (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:704; ~/Buildo-scratch/lanes-20261117/storage-policy/McSTORAGE-POLICY-v2.md) "undefined"
- Loading screen: starts at the search pick, waits for the numbers up to 35,000 ms (LOAD.1 to LOAD.3); skipped for a re-opened lot (its record is read); no screen for owner input or the Tracked Lots list (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:696; ~/Buildo-scratch/mcfrontend/MF-62/plan.md:44) "undefined"
- Search shows addresses only; the pick (lookup hit) starts the one-lot compute (LOAD.1) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:696) "undefined"
- ST-5 AMENDED 2026-11-18 (store on first open; prior text kept, superseded where it conflicts) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:126) "undefined"

### Register rulings of this group (operator words)
- RR-0005 2026-11-18: Search pages first in the plan, before increment 1 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:673) "Operator, verbatim: "because we have done this plan by increments what about the "This Lot" information (Main page) and details as well as t"
- RR-0137 2026-11-18: For increments 1b-10: all tasks present to fulfil each increment's objectives and deliverables (rulings most relevant, McStorage policy, compliance, project objectives; ensure relevancy); tasks optimised holistically, then within each increment, updated in the plan (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:729) "ensure all tasks are present to fufill the increments objectives and deliverables"
- RR-0144 2026-11-18: Stored lot records are purged after 90 days unopened (operator answer PRG-1 a); tracked lots are never purged while tracked (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "PRG-1 a (purge after 90 days unopened)"
- RR-0145 2026-11-18: Tracked lots are refreshed in the background when the stamp moves (operator answer TRK-1 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "TRK-1 a (background refresh of tracked lots when the stamp moves)"
- RR-0154 2026-11-18: When a task completes the next ready task starts at once; a task blocked on an operator question goes to the answer page and work moves to the next unblocked task; nothing waits idle. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:754) "it should pull the next task as something completes or move to the next task if a question remains"
- RR-0166 2026-11-18: Search parser (1.4): fix the two defects before launch (street direction guard, unit-token strip), with two labels and one dated note on Spec 89 line 33 (ONE-12 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "ONE-12 a"
- RR-0170 2026-11-18: W5 (choose your parcel) on the web: deferred; the web live switch stays off (ONE-35 b) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "ONE-35 b"
- RR-0172 2026-11-18: Lot map: the street name on the road comes from the map's own road labels; no new data read or drawing code. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:775) "Map's road labels (Recommended)"
- RR-0174 2026-11-18: Loading screen: the animation always runs its full set length (report_check_min_ms = 35,000 ms, default and maximum); the button to open the report shows when the lot's numbers are ready, at any time after the animation completes. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:779) "the animation still needs to be complete.. the button shows when its ready - anytime after the animation completes"
- RR-0176 2026-11-18: Loading screen: the animation keeps its own length (23 s today, may change later) and always runs to completion; the button to open the report shows only when the report AND See details are loaded, however long that takes (no 35 s cap); the 35,000 ms setting change (LOAD.3) is not needed now. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:785) "yes that is correct"
- RR-0178 2026-11-18: MB-44: T now, per-increment checks now, and the customer read module W (1.3) built NOW in Increment 1 (not after J9 in increment 8), because McStorage policy v2 computes at the search pick (MD:704). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:789) "1. it has to happen now - read the objectives"
- RR-0179 2026-11-18: New task: the load-failure page shown when a lot's report or See details fails to load, built from the other small pages (small-pages-v8) as its template. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:789) "2. Add it as a task using the othr mini pages as a template"
- RR-0180 2026-11-18: Web recent-search chips (E.6) stay deferred. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:789) "3. This can stay defferred for now"
- RR-0182 2026-11-18: Increment 1·B builds A.6 (reports-left line, app search page) and C.12 (help link) as their own tasks; the search identifies two-or-more parcels, a mis-typed address, or a possible semi lot; the search portion and the semi question page are done now with the wiring (link) to the report; the semi calculation stays in Increment 7 (7.25). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:796) "Maybe the search portion done now with the page."
- RR-0184 2026-11-18: The semi question page is designed like the other small pages (small-pages-v8 Daylight): a mock from the v8 template for operator approval, then built (SRCH.SEMI). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:801) "also need a semi question page similar to a min page"
- RR-0186 2026-11-18: Increment-6 protection rules 1, 3, 7 and 9 are closed (D7 done); suites and pushes only through the push station and the operator; DB jobs only on the operator typed GO; rules 2, 4, 5, 6, 8, 10, 11 stay until push 6 lands. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:805) "y and your not following the McQueue rules"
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
- RR-0214 2026-11-19: Increment 1·A is not replaced by the Backlog plan; after the move every task on the board is re-checked for relevancy against the plan (kept / merged / changed) before 1·B starts. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:857) "ensure the tasks are updated and relevancy determined in light of the plan"
- RR-0219 2026-11-19: Backlog-home plan v8 is authorized (PLAN LOCKED): loader + three gates + Backlog's browser; D1-D5, D7-D10 as recommended; every relevant spec note lands; every imported task carries all available information; the 1·A tasks are updated or removed against the plan through the panel. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:871) "approved. ensure that all the relevant specs are updated and all the increment tasks with all the new information that can be given to the tasks"

### Compliance codes in use
- None named: no 1·B task (task-12, 13, 14, 68, 69, 266, 267, 268, and the promoted and created task-317 to task-325) carries a comp: label (checked on the task files, 2026-11-19).

### Decisions
Every file in backlog/decisions whose Groups line names S or whose Tasks named line names a 1·B plan id (checked 2026-11-19, R10):
- decision-1: RR-0005 2026-11-18 · Operator direction: page-level lot information in increme
- decision-15: RR-0137 Operator: completeness, holistic and per-increment optimisation
- decision-20: RR-0144 Operator answer PRG-1: purge rule
- decision-21: RR-0145 Operator answer TRK-1: tracked lots refresh
- decision-27: RR-0154 Work pulling
- decision-36: RR-0166 Answer ONE-12
- decision-40: RR-0170 Answer ONE-35
- decision-41: RR-0172 Search lot map street name
- decision-42: RR-0174 Loading screen
- decision-43: RR-0176 Loading screen
- decision-44: RR-0178 MB-44 W timing
- decision-45: RR-0179 Load-failure page
- decision-46: RR-0180 Web recent-search chips
- decision-47: RR-0182 Search identification and semi wiring
- decision-48: RR-0184 Semi question page design
- decision-49: RR-0186 Inc6 protection window
- decision-51: RR-0190 Enforcement
- decision-52: RR-0192 Operator oversight scope
- decision-53: RR-0193 McRecommendations
- decision-58: RR-0202 Backlog working board
- decision-59: RR-0203 Backlog working board
- decision-60: RR-0205 Backlog home of the plan
- decision-61: RR-0207 Backlog: use all features, bring content and process over, ensure use
- decision-62: RR-0208 Gates: assess necessity; Backlog to make the process followed and reviews validated
- decision-63: RR-0210 McLane is the lane policy name
- decision-64: RR-0212 Backlog plan v8 scope: loader + three gates
- decision-65: RR-0214 1·A not replaced; relevancy pass after the move
- decision-68: RR-0219 Backlog plan v8 approved

### Documents
- Requirements: backlog/docs/increments/doc-2 - Increment-S-requirements.md
- McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-2 - Increment-S-requirements.md#L27) and docs/reports/plan-import/raw/2026-11-19/elements-by-inc.json#S
- McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md#L108-L108 and docs/reports/plan-import/raw/2026-11-19/storage-by-group.json#S

## Document sections
Cap: 120 KB in total, 12 KB per block (document blocks below; an omitted block costs its notice against the total); a block that would pass the total is listed as omitted. Sections named in a link (#L<n>-<m> or a section title) are read; with none named, the first 12 KB.

### Requirements: backlog/docs/increments/doc-2 - Increment-S-requirements.md (not readable: ENOENT; read it at Requirements: backlog/docs/increments/doc-2 - Increment-S-requirements.md)

### McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-2 - Increment-S-requirements.md (not readable: ENOENT; read it at McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-2 - Increment-S-requirements.md)

### McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md (not readable: ENOENT; read it at McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md)

## Decisions naming this task
- RR-0501 Increment 1-C plan approved: McApp four cards first, then McWeb three with wiring; polish and later items to the last increment (names RR-0501) — "So we have four mega tasks for McApp - that looks good and three for McWeb." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2608)

## Prior reviews and lane reports
### task-478 (this task)
- docs/reports/reviews/task-478/FINDINGS-PLAN.md
- docs/reports/reviews/task-478/FOLD-CHECK.md
- docs/reports/reviews/task-478/GROUNDER-PLAN.md
- docs/reports/reviews/task-478/QUESTIONS-RULED.md
- docs/reports/reviews/task-478/TRIAGE-PLAN.md
- docs/reports/reviews/task-478/seat-integration-1.md
- docs/reports/reviews/task-478/seat-reality-check-1.md
- docs/reports/reviews/task-478/seat-regression-1.md
- docs/reports/lanes/2026-11-29/BL-MCFIX478/REPORT.md (lane report naming task-478)

## Dependencies
- (none)
