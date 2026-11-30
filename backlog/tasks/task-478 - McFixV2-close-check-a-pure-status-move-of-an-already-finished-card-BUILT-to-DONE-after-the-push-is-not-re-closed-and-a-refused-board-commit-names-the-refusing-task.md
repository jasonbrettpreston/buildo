---
id: TASK-478
title: >-
  McFixV2 close check: a pure status move of an already finished card (BUILT to
  DONE after the push) is not re-closed, and a refused board commit names the
  refusing task
status: DONE
assignee:
  - '@lane-BL-MCFIX478'
created_date: '2026-11-29T15:08:00Z'
updated_date: '2026-11-29T19:46:00Z'
labels:
  - McFixV2
milestone: m-1
dependencies: []
references:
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
  - docs/reports/lanes/2026-11-29/BL-MCFIX478/GROUNDER.md
  - docs/reports/lanes/2026-11-29/BL-MCFIX478/TRIAGE.md
type: fix
ordinal: 172210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Opened by the operator's ruling RR-0565 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md, 2026-11-29, verbatim: 'Recommendation accepted and let's add the done-mark problem. This is the only tooling fix permitted'). Problem, measured 2026-11-29: after cards 3, 7 and 8 (task-269, task-466, task-468) were folded and pushed, 'backlog task edit N -s DONE --append-notes' on the board was refused at the board's auto-commit for about two hours, and silently. scripts/hooks/check-lane-close.mjs re-runs the whole close for any staged task file whose status is finished and differs from HEAD's (the skip at about :812 is for an equal status only); on the board that close cannot pass for a folded card: the diff from the launch commit to the board HEAD is no longer the lane's chunks, the round-1 output binds at the lane commit and later folds touch the covered paths, GROUNDER quotes are read at HEAD where lines moved, and a new 'Review round N' block is demanded. No folded lane-built build or fix card has gone BUILT to DONE through the check since it landed (cb026342c, 2026-11-20). scripts/board/board-commit.zsh keeps only the first three lines of a refused commit's output (hook noise) in .board/board-commit.log and writes no status, so BOARD-STATUS-6421.txt said only 'WARN uncommitted backlog/ changes; merge skipped'. Change, two parts, nothing else: (a) the close check skips a task when HEAD's copy is already in a finished status and the staged copy differs from it only in the status line (to another finished status), updated_date and the Implementation Notes section; any other difference (Final Summary, acceptance criteria, Files line, assignee, type, plan, description, references) keeps the full close, and a move from a status that is not finished keeps the full close; (b) board-commit.zsh logs the check-lane-close lines of a refused commit (not the first three lines of output) so the refusing task and reason are named where the board status is read. Must not weaken: a lane cannot skip its own close by any status trick; a fix after a review still voids the round. Evidence and option table: ~/Buildo-scratch/lanes-20261129/done-mark/INVESTIGATION.md.
Files: scripts/hooks/check-lane-close.mjs, scripts/board/board-commit.zsh, scripts/board/board-ff.zsh, src/tests/backlog/check-lane-close.logic.test.ts, src/tests/backlog/board-jobs.logic.test.ts
<!-- SECTION:DESCRIPTION:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [x] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [x] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [x] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [x] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [x] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [x] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [x] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [x] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [x] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
Planner: Cairn-Plan-478
Plan id: PLAN-478-v1

Head read: wf2/board bf2383fc0 (/Users/brettpreston_macmini/Buildo-wt-board), 16 commits ahead of origin/wf1/mb-rulings 92fab6e9d. The card was untracked when I began (board e9ae40a7b) and is committed unchanged at bf2383fc0. Read-only: I wrote no file in the repo and ran no test, hook, generator or model call. I ran read-only git, `rule-lists.mjs resolve`, one in-memory `node -e` read (milestoneLetter), and `zsh -f -c` on sample strings to try the part (b) expression. No env file was opened. The board head at the plan review is d98c76fe5; the commits since bf2383fc0 touch only backlog/, docs/reports/reviews and docs/reports/lanes (checked), so the hook, the board scripts, the tests, parseFM and the table are as read.

Note on the text below: this plan never writes the two NOTES comment marker lines or the Implementation Notes heading at the start of a line, because the backlog CLI finds the notes section by those strings and this text will live in the plan section of task-478.

## 1. Rules quoted first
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

## 2. Facts found (executed)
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

## 3. The change, in build order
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

## 4. Tests first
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

## 5. Attack cases, and why each stays refused
- **A lane sets RUNNING to BUILT directly.** HEAD is not finished, so the new line does not apply; full close (T5).
- **A lane commits BUILT with a failing close, then sets DONE.** The first BUILT cannot land: it is a move from RUNNING and is checked in full. Only a bypassed hook (`--no-verify`) lands it, which is outside the check today (Not in this card).
- **A card BUILT at HEAD gets a body or Final Summary edit plus DONE.** The body outside the notes is compared byte for byte; any change there is a full close (T4).
- **BUILT to a status that is not finished and back, in two commits.** Commit 1 is not checked today: :807 skips a staged status that is not finished, so a body edit rides along. Commit 2 has HEAD not finished, so it is a full close (T7). The pair opens no hole. The unchecked commit 1 is pre-existing (:807) and harmless, because the full close of commit 2 judges the edited copy.
- **DONE to BUILT with nothing else.** Allowed by the same rule (T3); reasoning in T3.
- **A fix commit to code after the review with only a status move on the task file.** In one commit: refused, by the `backlog/` condition, then the full close (:613-617 or :918-919) (T6). In two commits (code with the task left at BUILT and a notes line, then a pure DONE): the first commit is equal status and skipped at :814 today, so no close check sees it; check-task-files.mjs only checks the Files line and check-backlog-task.mjs only the trailer. Before this card the later DONE re-ran the full close and would have refused it on a lane branch; it still does, by the ancestry condition of section 3 (the lane tip is ahead of the board ref, T12). This is a hole that exists today at :814 (any commit while the task stays BUILT is unchecked). On a lane branch this card does not make it easier to reach (ancestry, above). A path-history test ("no covered path changed since the card became finished") is not used: run at d98c76fe5, the paths under src, scripts, mobile and migrations changed since the folding commits are 124 for task-466 (3fbe55f59), 75 for task-468 (a99a48fa6) and 0 for task-269 (92fab6e9d), so it would refuse the very edit this card must let through for two of the three cards (the 70 above counted from the round-1 binding, not from the fold). The pre-existing :814 hole on the board itself stays out of scope by RR-0565; listed below.
- **A body edit while BUILT, then a pure DONE.** The same :814 skip: BUILT to BUILT with any body edit is no move today (the exempt test at :420 passes such a copy). Then the pure DONE compares with that edited HEAD and is skipped. Before this card the DONE re-ran the full close on the edited copy. Pre-existing at :814; out of scope; listed below.

## 6. Risks
- **A CLI that reformats.** If a DONE edit ever rewrites another line (quoting, folding, checkbox form), the rule refuses it and the board stays refused, loudly now. T9 pins the line classes of the pinned 1.55.3 binary. The three cards' copies were written by their lanes' close commits, as task-472's was before its DONE edit changed only the three classes. Whether the CLI leaves each of the three files untouched apart from the three classes is UNVERIFIED until the edit is made.
- **DONE with other edits in the same CLI call.** `--check-ac`, `--check-dod` or `--final-summary` in the DONE edit change compared lines and get the full close, which fails on the board. The DONE edit must be status and notes only (section 9).
- **Other pending board edits in the same auto-commit.** All are under backlog/. A card not finished, or equal in status, is no move as today. If any card in the commit is a real move, the commit is refused and the WARN line names it.
- **task-477 is open on the same table** (status LATER, Files: rule-lists.json and its test). This card does not touch the table. If task-477 folds first and changes `exempt`, this lane must merge wf2/board before its close (:829), as PLAN-475-v1 section 6 describes.
- **The lane's own close.** check-lane-close.mjs is a protected path (rule-lists.json:26). The work commit (tests, hook, zsh, task notes) moves no task to finished; the close (BUILT) is a later records-only commit, as on task-470 and task-475 (:821-823).
- **Long WARN lines.** On 09:19:07 the joined line would be about 34 lines of text. It is still one log line; the full output stays above it.

Files: scripts/hooks/check-lane-close.mjs, scripts/board/board-commit.zsh, scripts/board/board-ff.zsh, src/tests/backlog/check-lane-close.logic.test.ts, src/tests/backlog/board-jobs.logic.test.ts

Files line check: `node scripts/analysis/rule-lists.mjs resolve --files "<the line>" --type fix --letter S` (letter S: milestone m-1, milestoneLetter run in memory) exits 0 with `exempt` [] and `unmatched` []. Per path: scripts/hooks/check-lane-close.mjs and scripts/board/board-commit.zsh match the lane-tools row (agents-s5-1to3, agents-s7-s11, eng-all); the two test files match the tests row (eng-all); every_task adds plan-protocol; the letter adds inc-S and ms-S. All six are in `output_off` (rule-lists.json:247), so the output review is the code-review lens. All four paths are tracked (`git ls-files`). The task file, docs/reports/reviews/task-478/ and docs/reports/lanes/ are always allowed by the Files hook (check-task-files.mjs:10). No generated file changes: the close check and the board script feed no generator I found, and the rule-list page is built from kinds (rule-lists.mjs:549), which this card does not touch. No spec note is required by a hook: check-spec-diff.mjs triggers only on scripts/steps/, scripts/lib/compute/ and descriptor files.

## 7. Not in this card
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

## 8. Proof it fixes the problem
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
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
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

2026-11-29 output review round 3 (RR-0568 widening; whole range, same names): context-r5.md, out-code-review.txt sha256:989f0f78815d findings:5 (#1 BUG HIGH, #2 DEFER MED, #3 DEFER LOW, #4 DEFER LOW, #5 DEFER NIT); FINDINGS.md; grounder owed. Round 2's GROUNDER.md and TRIAGE.md moved out of the folder (grounder-r2/). Current-checks clean.

2026-11-29 round 3 ruled by Cairn-Ground-O478: 4 CONFIRMED (3 LOW, 1 NIT, piled), 3 REJECTED; no fix. GROUNDER.md and TRIAGE.md of round 3 copied into the lane folder; --outcomes: checked 4 ids, rc 0. The Review round 3 line goes in the closing commit (the close counts HEAD's round lines; simulated).

2026-11-29 round-3 GROUNDER.md replaced by the grounder's re-issue (sha256 35f52733bf96; was d7796ed30b58, kept as grounder-r3/GROUNDER-v1.md): the close strips stars and backticks from a verdict line before it reads the quote (check-lane-close.mjs:139), so the quotes of out-code-review#1 and #2 ending in ':*})' were refused as not on scripts/board/board-commit.zsh:15. Same verdicts; quotes without a star. --outcomes: checked 4 ids, rc 0.

2026-11-29: pushed (origin/wf1/mb-rulings 431530676).
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Review round 1: 1 fixed, 0 task, 0 ruling, 0 wontfix, 1 pile; grounder ~/Buildo-scratch/lanes-20261129/BL-MCFIX478/grounder-r1/GROUNDER.md; triage ~/Buildo-scratch/lanes-20261129/BL-MCFIX478/grounder-r1/TRIAGE-r1-as-committed.md
grounder#1 MED fixed 10569ac

Review round 2: 0 fixed, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder ~/Buildo-scratch/lanes-20261129/BL-MCFIX478/grounder-r2/GROUNDER.md; triage ~/Buildo-scratch/lanes-20261129/BL-MCFIX478/grounder-r2/TRIAGE.md

What landed (RR-0565, operator 2026-11-29: "Recommendation accepted and let's add the done-mark problem. This is the only tooling fix permitted"; RR-0568, operator 2026-11-29: "4. yes add it - approved"): (a) scripts/hooks/check-lane-close.mjs: pureStatusMove and one skip line, so a card already finished at HEAD whose staged copy changes only the status (to another finished word), updated_date and the notes, in a commit that stages only backlog/ paths and whose HEAD is an ancestor of the board ref, is not re-closed (work 1bd4604f8, fix 10569aceb for grounder#1: a whole-line section marker inside the notes keeps the full close); (b) scripts/board/board-commit.zsh: the WARN line of a refused board commit holds its check-lane-close lines (1bd4604f8); (c) scripts/board/board-ff.zsh (RR-0568): the merge-skipped status line carries the last refusal (8847d717f). Tests T1-T13 in check-lane-close.logic.test.ts and board-jobs.logic.test.ts, each red first through the pre-commit related run, then green (1bd4604f8: 363 passed; 10569aceb: 359 passed; 8847d717f: 7 passed); all commits through the real hooks; station PASS on 22ec4c882; folded onto wf2/board as a2e448b2c. Principles served: standardization (one close rule for every finished card), observability (the refusing task is named in the log and the status file), accuracy (the full close still runs for any other change). Owed after BUILT: the post-fold proof of plan section 8 on the board (DONE edits of task-466, task-468, task-269 and the board job reading commit rc=0).

Review round 3: 0 fixed, 0 task, 0 ruling, 0 wontfix, 4 pile; grounder docs/reports/lanes/2026-11-29/BL-MCFIX478/GROUNDER.md; triage docs/reports/lanes/2026-11-29/BL-MCFIX478/TRIAGE.md
<!-- SECTION:FINAL_SUMMARY:END -->
