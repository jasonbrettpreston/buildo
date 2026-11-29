# Seat: integration: task-477 plan (PLAN-477-v1)
Saved by: the orchestrator, from the seat's hand-back message, verbatim. The seat ran as a read-only agent and wrote no file in the repo; no word of the findings below is the orchestrator's.


Basis: Board head is e9ae40a7b (wf2/board), the head the plan read. The card file is tracked at that commit, and only the plan text is an uncommitted change (`git status` shows ` M`). I read the card and plan, the test at :140-215, rule-lists.json (:2-30, :240), rule-lists.mjs (:153, :246-280), check-lane-close.mjs (:131, :780-930), backlog-lane.mjs:193 and :204, check-task-files.mjs, backlog-brief.mjs, .husky/pre-commit, mobile-ci.yml, and the 467 and 269 task cards. I ran read-only git (merge-base, diff, ls-tree, merge-tree, merge-file on process substitution, `git diff` with exclude pathspecs) and in-memory node. I wrote nothing, ran no test, hook or generator, and did not run lens-input or npm. Caveat: the merge-file runs used synthetic copies of the fix hunks (sed on the board copies, in memory). They are not the real hunks.

## Checked and clean
- Readers of `exempt`. I grepped scripts, src/tests, .husky, .github and .claude. Only these read the key:
  - rule-lists.mjs:153 (validate) and :276 (resolve).
  - check-lane-close.mjs:829, :844, :900-911 and :924.
  - backlog-lane.mjs:193 (the diff command) and :204 (the brief line, which prints only `resolved.exempt`).
  - Tests: rule-lists-table.logic.test.ts, rule-lists.logic.test.ts:704-709 (golden paths only), and fixture-table tests (check-lane-close.logic.test.ts:24, :591-609; backlog-lane.logic.test.ts:582; rule-lists.logic.test.ts:119).
- backlog-brief.mjs has no `exempt`, `exclude` or table read. plan-prep (rule-lists.mjs:584-800) has no `exempt` read. check-task-files.mjs imports only `filesEntries`, and its "always allowed" set is hard-coded (:70). scripts/board/* does not read the table. No move is needed in any of them.
- The 477 and 478 Files lines do not overlap (478 is check-lane-close.mjs, board-commit.zsh and two tests). The order of the two cards does not matter.
- The exclude pathspec works beside a literal Files entry. I ran `git diff --stat 3548e142f wf2/mcapp467 -- mobile/package-lock.json mobile/package.json ':(exclude,glob)mobile/package-lock.json'`. It listed only mobile/package.json. The same form with `.cursor/MCFRONTEND-QUEUE.md` kept that file. The plan's step 8 works.
- Test line cites are right: `CHECKS` at :150, the exempt list at :156, the not-exempt list at :163, the filter at :203 and `toBe(12)` at :204.
- Simulated merge of the fix hunks into each lane that has the board's table today. I used `git merge-file --diff3 <lane> <merge-base> <board+fix>` on the test file and on rule-lists.json (hunks at :9, after :21, at :240 for the json; :148, :150, :156, :163, :204 for the test). Conflict markers were 0 for both files on wf2/mcapp467, wf2/mcstor265, wf2/mcweb474, wf2/dbj336 and wf2/mcapp269. `git merge-tree --write-tree` on the unpatched board shows only task-file and lane-record conflicts for 269 (its own task file and BL-MCAPP269 records). It shows none for 467, 265, 474 or dbj336.
- Board changes since 467's merge-base (3548e142f) touch only backlog task files and docs/reports/lanes and reviews. None is on 467's Files line, so the merge adds no material to 467's range.
- 467's own edit to mobile-ci.yml is `node-version` 20 to 22 on three lines. T4's two regexes still pass on wf2/mcapp467's copy of the file. I ran them, and the planted-defect direction (`npm ci` replaced by `npm install`) returns false.
- .husky/pre-commit:44 `page --check` is unaffected. The by-kind page has 0 "exempt" hits, and resolve is unchanged for a row-matched path.
- Work-commit shape. 1293cbf16 (469) and dd7d8e901 (475) each changed the table, the one test file and the task file, and neither moved the task status. The same shape avoids the protected-path refusal at check-lane-close.mjs:821.

## Findings
### integration#1 MED: the plan's window list and step 6 leave out wf2/mcapp269, a live lane that merges the new hunks into its own review material
- Evidence, plan §5: "wf2/mcapp467 (7 ahead), wf2/mcstor265 (2 ahead), wf2/mcweb474 (9 ahead), wf2/dbj336 (0 ahead, a fast-forward)". I ran `git diff wf2/board <branch> -- scripts/analysis/rule-lists.json` over every refs/heads/wf2 branch. Six branches have a table equal to the board's today. These are 467, 265, 474, dbj336, mcapp269 and mcapp269b. The plan names four.
- wf2/mcapp269 is 3 ahead and 23 behind, with no worktree (`git worktree list` shows none). Its task-269 card on the branch has `status: RUNNING` and `@lane-BL-MCAPP269`. Its last commit is "task-269 output review round 2 records (lane BL-MCAPP269); round-2 grounder owed". It is mid-review.
- After the fold, 269's table differs from the board's in `exempt`. Check-lane-close.mjs:829 will refuse its close until it merges the board.
- It also differs in a second way. Its Files line names both touched files. The card holds `src/tests/backlog/rule-lists-table.logic.test.ts` and `scripts/analysis/rule-lists.json`, and the branch also has its own edit to the test (`EXPECTED_UNROUTED`, :76 and :137-140). So after the merge the 477 hunks join 269's L..HEAD range. The saved round-2 diff and chunks must be re-made, or the close check's "changed file(s) of the task range are in no chunk" or exact-diff check refuses. The 467 card does not have this problem; the plan's §6 sentence "this card's hunks do not join 467's review material" is true only for 467.
- Why it matters: this is the same gap the task-475 integration seat raised (in#1, in#4). A merge of the board into 269 is clean (0 markers, run above), but the lane will hit a refusal it was not warned about.
- Minimum fix to the plan text: add wf2/mcapp269 to §5 and to step 6 ("each merges wf2/board before it closes a task"). Add one sentence that 269's Files line names both files, so after the merge its round-2 diff is re-made and its chunks hold the 477 hunks. wf2/mcapp269b is 0 ahead with no worktree, so one clause of "not a lane" is enough.

### integration#2 LOW: the plan says the card file is untracked, but it is tracked, and the plan text is the uncommitted part
- Evidence, plan head: "the task-477 card file is untracked on the board today (`git status` shows it as `??`); it must be committed before launch". Now `git status --short` shows ` M backlog/tasks/task-477 - ...md`, and `git log -- backlog/tasks/task-477*` gives e9ae40a7b. Untracked today are task-478 and docs/reports/reviews/task-477/ (the seat files and context-r1.md).
- Why it matters: step 1 ("Commit the task-477 card (untracked ...)") will mislead the orchestrator about what is being committed. It is the plan block and the review evidence, not the card.
- Minimum fix: reword the head note and step 1 to "the card is tracked at e9ae40a7b; the plan block and docs/reports/reviews/task-477/ are uncommitted and are committed by the backlog CLI and plan-prep".

### integration#3 NIT: T4's two regexes are independent, so they do not prove that the `npm ci` line runs inside `working-directory: mobile`
- Evidence, plan T4: `/working-directory: mobile\b/.test(y) && /^\s*- run: npm ci\b/m.test(y)`.
- A workflow that keeps the `working-directory: mobile` line in one job and moves `npm ci` to another job would still pass. mobile-ci.yml today has `working-directory: mobile` at :21, :40 and :70 with `npm ci` at :29, :48 and :78.
- Why it matters: little. The check is a drift guard, and the plan already says the comment line is prose. No fix is needed beyond optionally saying "(a presence check, not a per-job proof)" in the T4 text.

## Not checked (UNVERIFIED)
- The real merges with the fix's actual hunks. The fix is not written. The merge-file runs used a synthetic transformation, and the :9 comment edit was part of the json run only as a one-line sed.
- Whether the pre-commit hook lets a red-only test commit through.
- lens-input on 467's material (not run), and the plan's one-chunk estimate in §7.
- Whether wf2/mcstor265, wf2/mcweb474 and wf2/dbj336 close inside the window.
- The status of task-269 on the board versus its branch. The board copy of the card reads `status: BUILT` (first `^status` hit in `backlog/tasks/task-269*.md`), while the lane copy reads `RUNNING`. I did not read the history to see why.

STATUS: ready
