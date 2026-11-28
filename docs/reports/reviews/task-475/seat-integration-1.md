# Seat: integration: task-475 plan (PLAN-475-v1)
Saved by: the orchestrator, from the seat's hand-back message, verbatim. The seat ran as a read-only agent and wrote no file in the repo; no word of the findings below is the orchestrator's.


Basis: Board head is now 6d35e85cb. The plan read 14015a6ba, and the two commits since are docs-only: 6d35e85cb is the queue edit and aba0425f1 is the task-468 plan evidence. Neither touches the table or the test. I read the card and plan, the test at :140-215, rule-lists.json (:2-19, :128, :232), validateTable (rule-lists.mjs:126-160), backlog-lane.mjs:193, check-lane-close.mjs:825-926, the commit-msg hooks, and the 1293cbf16 stat. I ran read-only git (merge-base, merge-tree --write-tree, diff, merge-file -p, for-each-ref, worktree list) and in-memory node on the board's table and matcher. Nothing was written and no tests or hooks ran. One simulation caveat: the merge-file check used a synthetic version of the fix's hunks, built in memory.

## Checked and clean
- Test line numbers are right. The describe is at :144-177 on the board. CHECKS is :146, the must-be-exempt list :149-155, the must-not-be list :156-162, and the :174 filter, :175 `toBe(10)` and :176-177 `unnamed` are as stated. The plan's :174 filter / :175 count are the test file's :174 filter and the `toBe(10)` count line.
- The :174 trap is real. In memory the board table gives 12 entries and the old filter counts 10. With the two paths added, the old filter still counts 10 and a filter excluding only `docs/reports/lanes/**` and `docs/reports/reviews/**` counts 12. The plan's new filter and the 12 are right.
- Matcher results in memory with the two paths appended: both exempt (true). The three not-exempt guards, docs/reports/generated/rule-lists-by-kind.md, 122-vocabulary.md and generated/x/127-surface-registry.md, all return false. The first two exist on disk, so they are real guards.
- validateTable on the board table plus the two paths returns `[]`. The board alone also returns `[]`. The rule-lists.mjs:153 "exempt glob matches no tracked path" check is quiet because both files are tracked.
- Nothing else is pinned on the exempt list.
  - rule-lists.logic.test.ts:701-709 tests golden shape only.
  - check-lane-close.logic.test.ts and backlog-lane.logic.test.ts use fixture tables (backlog-lane.logic.test.ts:582 uses `exempt: []`).
  - hooks-composition.infra.test.ts mentions the exempt word, not the list or its length.
  - A grep for `$comment` outside rule-lists-table.logic.test.ts finds no test reading the comment lines.
- Existing $comment form: lines :10-19 are `"exempt <glob>: proved by <check> (...)"`. :19 is the last element of the array, with no trailing comma and the closing bracket on the next line. Line 232 is a single-line `"exempt": [ ... ],` array whose last element is `"mobile/__tests__/fixtures/surfaces/*.goldens.json"`. Appending at the end is therefore right, and the new comment lines go after :19 with a comma added to :19. This is the 469 form.
- Merge of the board into each waiting lane, run today with `git merge-tree --write-tree --name-only`:
  - wf2/mcapp269 (merge-base bade22736, 12 behind the board): the only conflict is its own task file, backlog/tasks/task-269 - LS.4-MF-51-v1-tracked-lots-list-API-... .md. rule-lists.json and the test auto-merge.
  - wf2/mcweb466 (merge-base 4c9f16372, 9 behind): the only conflict is backlog/tasks/task-466 - McWeb-plans-success-and-cancel-pages-... .md.
  - wf2/mcweb468: clean, and it is 0 behind.
  - wf2/dbj335 and wf2/dbj336: clean.
  - This matches the plan's section 6.
- The 269 lane's own hunks sit clear of the fix. `git diff wf2/board...wf2/mcapp269 -U0` shows rule-lists.json line 128 only, and the test at :76 (3 lines) and :137-140. The fix touches rule-lists.json at :9, after :19 and at :232, and the test at :144 and below. I tested this with `git merge-file -p --diff3 <269 tip> <bade22736> <board plus a synthetic fix>` for both files. Each gave 0 conflict markers. Git also needs a context line between hunks, and the gaps here are 4 or more lines in the test (:140 to :144, with :141-143 between) and over 100 lines in the json. The plan's "keep every edit at or below :144" is sufficient.
- The board's table has not changed since either lane's merge-base. `git diff bade22736 wf2/board -- <both files>` is empty, so only the fix's hunks arrive on a merge.
- Question 4. The brief's diff command is built from the exempt list at backlog-lane.mjs:193 (the `':(exclude,glob)'` join), so an already-launched brief keeps the old list. check-lane-close.mjs:844 sets `const exempt = boardTable.exempt ?? []`. :900-901 compute `expectedPaths` and `optionalPaths` from that list, and the F10 pin at :923 keeps it for a task that owns the table (269 does), so the close check recomputes with the board's list regardless of the brief. Plan step 8 (append the two excludes to the re-made diff) is therefore needed only so the saved chunks match what the check expects.
- Question 5. validate-commit-msg.sh takes `type(NN_spec): ...` with 2 or 3 digits and an optional letter. 1293cbf16 used `fix(08_agents): ...` with `Task: task-469` as the trailer, and its stat shows only the table, the test and the task file, with no spec. The fold, close and records commits used `docs(08_agents)`. The hooks run in the order validate-commit-msg, lesson-routing, check-spec-diff, check-backlog-task, check-task-files (Files line, `Task: task-N` trailer), check-lane-close. Scope `fix(08_agents)` with trailer `Task: task-475` fits, and the card's Files line covers the two files.

## Findings
in#1 MED. The window after the fold covers more lanes than the plan names, and the plan's own step 6 omits one. Executed: `git for-each-ref refs/heads/wf2` lists 99 branches (wf2/board included). Whether the table differs from the board's today is `git diff wf2/board <branch> -- scripts/analysis/rule-lists.json`. Open branches whose table equals the board's today, and so will differ after the fold, are:
   - wf2/mcweb466 and wf2/mcweb468. 468 is 0 behind and will merge 466. If 468 merges 466 before 466 has merged the new board, 468 gets the OLD table and :829 refuses its close. 468 needs its own `git merge wf2/board` after the fold, in addition to 466's.
   - wf2/dbj335 (62d6e07c8) and wf2/dbj336 (6d5e37ec4), the record cards 472 and 473. Both are ancestors of the board with no commits of their own (merge-base equals tip). Both are 7 to 8 behind, and both have live worktrees. Their table equals the board's today only because they have no commits. After the fold they differ, so either closing a task fails :829 until it merges the board. Record cards are not exempt, because :829 runs on any move to a finished status.
   - Branches that differ today whatever happens, so the fold adds nothing: wf2/mcapp271, mcapp313, mcweb71, mcfix267, mcfix465, mcfix470 and the older branches (about 80, from the DIFF-table scan). The only branch with its own edit to the table or the test is wf2/mcapp269 (the loop of own edits since merge-base printed only that).
   - Smallest fix: add to section 5 and step 6, "after the fold, wf2/mcweb468, wf2/dbj335 and wf2/dbj336 each merge wf2/board before they close a task. 468 merges the board before it merges 466". The plan's "check dbj335/336" becomes a named step.
in#2 LOW. The plan's head and its unverified list are stale or already answerable. The plan says board 14015a6ba and "not simulated". The board is 6d35e85cb, and the merge was simulated here (see Checked and clean). The task-269 lane is 12 behind, not as measured at plan time.
   - Fix: record in the plan that the simulated merges conflict only in the two task files, and that the fix's hunks merge clean for 269 (merge-file, 0 markers).
in#3 LOW. Plan step 8 and the risks section say to re-make the diff with "the brief's command plus the two excludes". The brief text (backlog-lane.mjs:193) is fixed at launch, and backlog-brief.mjs has no exclude list (grep for "exclude" returns nothing). The orchestrator must therefore add the two arguments by hand. Name the form `':(exclude,glob)docs/reports/generated/127-surface-registry.md'` and `':(exclude,glob)docs/reports/generated/127-surface-review-queue.md'`, appended after the existing exclude arguments, as the plan does. This is already correct in substance. The only change is to say that the saved diff, not the brief, is what the close check compares (the chunks must equal what `git diff` prints for the :900 paths). Fix wording only.
in#4 LOW. The merge route itself works as the plan says, but one point is unstated. After the merge, the 269 range L..HEAD for rule-lists.json and the test includes the fix's hunks, and both files are on 269's Files line, so they enter 269's material. That is as the plan says. For 466 and 468 neither file is on the Files line, so they stay out. No change needed beyond a sentence that 468's Files line should be checked at its own plan review.

## Not checked
- The real merge with the fix's actual hunks (the fix is not written yet). The merge-file run used a synthetic transformation and covered the two files only. The :9 comment-line edit was not part of the synthetic run. It is far from line 128, and 269's changes sit at :128 only.
- Whether the pre-commit hook lets a red-only test commit through, and whether the generator checks pass on each lane's merged tree.
- Chunk counts and sizes for 269's lens input after the merge.
- Whether lens-input accepts 269's material (not run).
- The plan's other 6 lens findings (FINDINGS-PLAN.md), which I did not repeat.
- The station suite and pass files.
- The ~80 older wf2 branches were counted, not inspected one by one.

STATUS: ready
