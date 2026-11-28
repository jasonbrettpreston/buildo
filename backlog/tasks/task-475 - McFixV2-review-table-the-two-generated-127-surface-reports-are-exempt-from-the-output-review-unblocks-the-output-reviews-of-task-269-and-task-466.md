---
id: TASK-475
title: >-
  McFixV2 review table: the two generated 127 surface reports are exempt from
  the output review (unblocks the output reviews of task-269 and task-466)
status: LATER
assignee: []
created_date: '2026-11-28T16:05:00Z'
updated_date: '2026-11-28T16:24:00Z'
labels:
  - McFixV2
milestone: m-1
dependencies: []
type: fix
ordinal: 169210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Opened by the operator's ruling RR-0550 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md, verbatim 'a' to option A: exempt the two generated reports from the review, as the generated goldens are). The output review of task-269 cannot start: `rule-lists.mjs lens-input` refuses docs/reports/generated/127-surface-registry.md (116,650 characters of diff) and docs/reports/generated/127-surface-review-queue.md (102,380) because a file cannot be split inside one lens input (scripts/analysis/rule-lists.mjs:439, bound 120,000 at :29); the close check demands every non-exempt changed path of the Files line in a chunk (scripts/hooks/check-lane-close.mjs:887-901, :124-126). Both files are written by scripts/violations/generate-surface-registry.mjs and its --check runs in the pre-commit hook. task-466 regenerates the same two files. Change: the `exempt` list of scripts/analysis/rule-lists.json (:232) gains the two paths, nothing else; tests pinned on the list move red first. Measured for the planner: the close check takes `exempt` from the BOARD ref and refuses a branch whose table differs from the board's (check-lane-close.mjs:785, :829, :844, :922-924), so the plan must say how the lanes of task-269 (wf2/mcapp269) and task-466 (wf2/mcweb466) come to carry the same table without a reset, stash or amend.
Files: scripts/analysis/rule-lists.json, src/tests/backlog/rule-lists-table.logic.test.ts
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
Planner: Cairn-Plan-475
Plan id: PLAN-475-v1

Head read: wf2/board 14015a6ba (/Users/brettpreston_macmini/Buildo-wt-board), 14 commits ahead of origin/wf1/mb-rulings 67089ff4b. Read-only: I wrote no files and ran no tests, hooks, generators or model calls. I ran read-only git, `rule-lists.mjs resolve`, and in-memory `node -e` reads (the glob matcher, diff sizes, template sizes). I did not run lens-input.

## 1. Rules quoted first
- **The ruling, RR-0550**, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2844-2847: operator verbatim "a"; read as "The exempt list of scripts/analysis/rule-lists.json gains the two generated 127 reports; nothing else changes; a fix card through a lane, then the output reviews of task-269 and task-466 run." Option A as put: "exempt the two generated reports from the review, as the generated goldens are ..., their correctness being proven by the generator's own --check in the pre-commit hook; a change to the review rule table, by a small fix card through a lane with its test."
- **RR-0392**, same file :1975-1976: "(2) no other infrastructure is needed beyond this." No new tool, field or rule.
- **The table's own rule**, scripts/analysis/rule-lists.json:9 (`$comment`): "each such glob names that check in the line below it (a test fails a golden glob with no named check). This exempts the REVIEW MATERIAL only ...; list resolution is unchanged".
- **Close check**, scripts/hooks/check-lane-close.mjs:
  - :785 "the keys that decide what is checked (base_ref, finished_statuses, protected_paths, exempt) come from the BOARD ref, never from the lane's own table".
  - :829 refuses when "the exempt of this branch's table ... differs from the board's".
  - :844 `const exempt = boardTable.exempt ?? []`.
  - :922-924 (F10): a task whose Files line names the table is judged by its branch table "with every field that decides what is reviewed (exempt, ...) still the range base's".
  - :821-822: a protected path may not change in the commit that also closes a task.
  - :131: `BOARD_REFS = ['refs/heads/wf2/board', 'refs/remotes/origin/wf2/board']`, so the local board branch is read first.
- **Spec 08**, docs/specs/00-architecture/08_agents.md:500 (locks proven both directions) and :528 ("Red tests first, then the code, through the real hooks"). The card's Definition of Done cites these at :462 and :490, which are stale line numbers.

## 2. Facts found (executed)
**The table and its tests**
- `exempt` is one line, rule-lists.json:232, with 12 globs. Both new paths are tracked (`git ls-files`), so validateTable's "exempt glob ... matches no tracked path" (rule-lists.mjs:153) stays quiet.
- Only src/tests/backlog/rule-lists-table.logic.test.ts:144-177 pins the real list:
  - :146 `CHECKS`, the names of the proving checks.
  - :149-155 paths that must be exempt.
  - :156-162 paths that must not be.
  - :174-175 `golden = t.exempt.filter((g) => !g.startsWith('docs/reports/'))` and `expect(golden.length).toBe(10)`.
  - :176-177 every such glob needs a `$comment` line "<glob> ... proved by ... <check>".
- **The :174 filter would hide the new entries.** Both start with `docs/reports/`, so the count stays 10 and no proving-check line is demanded. Run in memory: today the matcher gives false, false for the two paths; with them added, the old filter counts 10 and a filter that leaves out only the lanes and reviews globs counts 12.
- **No other test moves.** The card's Files line names two more test files that need no edit:
  - rule-lists.logic.test.ts:701-709 tests golden shape only.
  - check-lane-close.logic.test.ts uses its own fixture table (:24).
  - backlog-lane.logic.test.ts:321 expects the first two exclude arguments adjacent, so appending at the end is safe.
- **No spec sentence enumerates the list.** 08_agents.md:231 and :233 name the keys only. The task-469 work commit 1293cbf16 touched the table, this one test file and the task file, and no spec. So the dated-note cap does not come into play.
- **No generated page changes.** docs/reports/generated/rule-lists-by-kind.md has no "exempt" text; the page is built from kinds, lists and sizes (rule-lists.mjs:549).
- **Briefs.** The exempt list is printed only into the launch brief's diff command as `':(exclude,glob)<g>'` arguments (backlog-lane.mjs:193). backlog-brief.mjs does not print it. The two waiting lanes' launch briefs therefore carry the old exclude list.

**What keeps the two files proven (question 4)**
- .husky/pre-commit:38 runs `node scripts/violations/generate-surface-registry.mjs --check` on every commit; src/tests/hooks-composition.infra.test.ts:332 locks that line.
- The generator's check arm (generate-surface-registry.mjs:1605-1621) compares the review queue (:1610) and the registry (:1615) with what the census generates, and exits 1 with DRIFT.
- Standing proof in the push suite: src/tests/surface-registry.infra.test.ts:113 (registry byte-identical) and :294 (queue drift-locked).
- Red proof already exists: :246 "a tampered census makes --check fail". No new red-proof test is needed, unlike task-469.
- scripts/analysis/gates/generated-docs.mjs:49 and :55 list both files with `has_check: true`.

**The task-469 and task-471 precedents (how a table fix reached the board, origin and a waiting lane)**
- Each fix lane was its own worktree and branch cut from the board head (backlog-lane.mjs:149 `git worktree add -b <branch> <wt> <board HEAD>`): wf2/mcfix469, wf2/mcfix471.
- Each fold was a merge commit on the board: 7be07be67 (parents 6de96db8e and 45e1ef20b) for 469; 67089ff4b (parents e129168e4 and 7ea956a85) for 471.
- 471 reached origin by the operator's station push of the board: origin/wf1/mb-rulings is 67089ff4b.
- **469 folded in two steps, forced by :829.** The work and review records folded first (7be07be67), then the lane closed (a675ba3cd, parent 7be07be67), then the close folded (1c95d801c). A fix lane that changes `exempt` cannot close until the board carries the same list.
- **The waiting lane then merged the board.** 2af96802f "Merge branch 'wf2/board' into wf2/mcfix465" was made two minutes after the 469 fold, with one conflict (its own task file) resolved in the merge commit. Its output review ran after that; it closed (3f833813e) and folded (88d96104e). The close check accepted this route.

**The two waiting lanes today**
- wf2/mcapp269 (tip 2c0d6d3c0, merge-base with the board bade22736):
  - The lane already edits scripts/analysis/rule-lists.json (line 128, the `rows` key only, commit 4444fe564) and rule-lists-table.logic.test.ts (:76 and :137-140).
  - Its lane copy of the Files line names both files.
  - Its `exempt` equals the board's today.
- wf2/mcweb466 (tip d51a29508, merge-base 4c9f16372): table identical to the board's; the table is not on its Files line.
- For each lane the only path changed on both sides since the merge-base is its own task file. Both sides changed line 10 and both appended at the same place (after :388 for 269, after :376 for 466), so the merge will conflict in the task file, as 465's did.

## 3. The change, in build order
1. **Test first**, src/tests/backlog/rule-lists-table.logic.test.ts:
   - :146 `CHECKS` gains `'generate-surface-registry.mjs --check'`.
   - :152 list gains the two paths.
   - :158 list gains `docs/reports/generated/rule-lists-by-kind.md`, `docs/reports/generated/122-vocabulary.md` and `docs/reports/generated/x/127-surface-registry.md`.
   - :174 filter becomes "every glob other than `docs/reports/lanes/**` and `docs/reports/reviews/**`"; :175 count becomes 12.
   - :144 comment gains one dated clause (task-475, RR-0550).
   - Keep every edit at or below :144. The 269 lane's hunk ends at :140, and adjacent hunks would conflict at its merge.
2. **Table**, scripts/analysis/rule-lists.json:
   - :232 `exempt` gains the two literal paths at the END of the list.
   - Two `$comment` lines after :19, one per path, in the existing form: "exempt docs/reports/generated/127-surface-registry.md: proved by generate-surface-registry.mjs --check (scripts/violations/generate-surface-registry.mjs: the file is rebuilt from the census and compared, DRIFT and exit 1 otherwise; run on every commit by .husky/pre-commit; standing proof src/tests/surface-registry.infra.test.ts, red proof its tampered-census canary) (task-475, RR-0550 MORNING-DECISIONS.md:2844)", and the same for the review queue.
   - One clause in the :9 comment naming the two generated reports, as 469 did for the phone copies.
   - Why the comment lines are inside "nothing else changes": the table's own rule (:9) requires them, and they are the 469 form (1293cbf16: table 7 lines, test, task file).
3. Nothing else: no page, no spec, no hook, no tool.

## 4. Tests first
- **Red today, at the designed assertions** (shown in memory on 14015a6ba):
  - The :149 test fails on the two new paths (the matcher returns false).
  - The :170 test fails at `toBe(12)` (10 today).
- **After the list edit but without the comment lines**, :176 `unnamed` returns the two paths, so the comment lines are forced by the test.
- **Green** with the list and the comment lines.
- **Survive-the-fix lock:** the three new not-exempt paths are green both ways. They would go red if someone used a `docs/reports/generated/**` glob.
- **Invocation:** lane-guard B6 refused `npm run test -- <paths>` on task-471 (its Implementation Notes). So:
  - Red is shown by committing the test alone first through the hooks, if the pre-commit related run reports it. UNVERIFIED whether the hook lets a red test commit through; if not, the in-memory matcher run above on the lane base is the red evidence, as 471 did.
  - Green is the pre-commit related run of the work commit.
- **Full suite:** only through the push station, on the work commit.

## 5. Risks
- **A window on the board.** From the fold of the fix until a lane merges the board, :829 refuses that lane's close. This applies to every open lane branch, not only 269 and 466: check wf2/dbj335 and wf2/dbj336 (tasks 472, 473) before they close.
- **The lanes' briefs print the old diff command.** The output-review diff must be re-made with the two new `':(exclude,glob)...'` arguments; the close check recomputes with the board's list either way (:900).
- **Review of the exemption itself.** The fix lane's own review material is the table and test diff (small, one input).
- **A proving-check claim in a comment line** is prose. The enforced part is that the check name appears; the facts behind it are cited in section 2.

## 6. The two waiting lanes (question 2)
**Route the checks accept: each lane merges wf2/board with a merge commit**, after the fix's work fold. No reset, stash, amend or rebase; no push to origin is needed first, because :131 reads the local board branch.

Why not the other routes:
- **Identical edit by the lane.** It would pass :829 once the board has the fix, and 269 has the table on its Files line. But 466 does not, the test file would have to be duplicated too, and it is a lane writing what its own review need not cover. Rejected.
- **Origin first.** Not required by any check.

What the merge does at close:
- The merge-base becomes the board tip, so `table.exempt` equals the board's (:829 passes).
- The launch commit L stays an ancestor (:873).
- **269:** the L..HEAD diff of rule-lists.json and rule-lists-table.logic.test.ts now also holds the fix's hunks. Both are on 269's Files line, so they ride in 269's review material (small).
- **466:** neither file is on its Files line, so nothing is added.
- **Station:** the merge commit is a new tip. The pass on 2c0d6d3c0 does not cover it; each lane needs a new station suite run on its merge tip (pass files are per sha, station.sh).

Step list for the orchestrator:
1. Record this plan on task-475 with the backlog CLI. Narrow the card's Files line to the line below (the two extra test files are not touched; leaving them is harmless but untrue).
2. Plan review evidence, then launch: `node scripts/analysis/backlog-lane.mjs --task task-475 --lane BL-MCFIX475` (own worktree from the board head).
3. Lane: test commit (red), work commit (table, test, task file; trailer `Task: task-475`), station suite on the work commit, output review (code-review lens), grounder.
4. Fold the work and review records onto the board (merge commit). The lane does NOT close before this (:829).
5. Lane closes (records only), then fold the close. This is the 469 order.
6. In ~/Buildo-wt-mcapp269: `git merge wf2/board`, resolve the task-file conflict keeping both sides' notes, and commit the merge through the hooks. The same in ~/Buildo-wt-mcweb466.
7. Station suite on each merge tip, one at a time.
8. Per lane, before the lens inputs: run backlog-brief for the next context-rN.md, then re-make the diff with the brief's command plus `':(exclude,glob)docs/reports/generated/127-surface-registry.md' ':(exclude,glob)docs/reports/generated/127-surface-review-queue.md'`, then lens-input, then the output reviews.
9. The push of the board (fix, then the lanes when folded) is the operator's, through the station.

## 7. Does lens-input then accept the task-269 material (question 3)
Yes, by the code; not run.
- With no list, lens-input cuts the diff at file boundaries and refuses only a single file over the room (rule-lists.mjs:439, :453).
- The room for one file is `avail - RESERVE`. Computed in memory with lens-code-review.md and the sections of 269's context-r2.md that the tool sends (9,931 characters): fixed 13,724, avail 106,076, one-file room about 105,276 less the stamp and head.
- The saved diff is 842,923 characters in 115 files. Without the two reports it is 623,893 in 113 files; the largest is scripts/surfaces/_schema/census/contracts.json at 64,323, which fits with about 40,000 to spare. Expect roughly 7 to 9 chunks.
- After the merge the diff must be re-made, so the figures move slightly (the fix's hunks, and a new context-rN).
- **466:** the same reasoning. Measured merge-base to tip, the largest non-exempt file is scripts/surfaces/_schema/census/web-product.json at 38,106 against a room of about 110,000.

Files: scripts/analysis/rule-lists.json, src/tests/backlog/rule-lists-table.logic.test.ts

Files line check: `resolve --type fix --letter S` on that line attaches agents-s5-1to3, agents-s7-s11, eng-all, plan-protocol, inc-S and ms-S; `exempt` and `unmatched` are empty. All are in `output_off`, so they apply to the plan review only. The task file, docs/reports/reviews/task-475/ and docs/reports/lanes/ are always allowed by the Files hook. No generated file changes.

OPERATOR QUESTIONS: none.

UNVERIFIED:
- That the 269 merge is clean in rule-lists-table.logic.test.ts (its hunk ends at :140, the fix starts at :144) and in rule-lists.json (:128 against :9, :19-20, :232). Not simulated.
- Whether the pre-commit hook lets a red test-only commit through, or the red must be shown in memory as on 471.
- That the pre-commit generator checks pass on each lane's merged tree.
- The exact chunk count for 269 and the post-merge sizes.
- Whether other open lane branches (dbj335, dbj336, others marked RUNNING) are due to close inside the window.
- The 466 sizes are measured from its merge-base, not from its launch commit L.

STATUS: ready
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-11-28 (M-246, prior text kept; RR-0552 · task-475 · Backlog; operator, verbatim: "A")
<!-- SECTION:NOTES:END -->
