---
id: TASK-475
title: >-
  McFixV2 review table: the two generated 127 surface reports are exempt from
  the output review (unblocks the output reviews of task-269 and task-466)
status: BUILT
assignee:
  - '@lane-BL-MCFIX475'
created_date: '2026-11-28T16:05:00Z'
updated_date: '2026-11-28T17:39:00Z'
labels:
  - McFixV2
milestone: m-1
dependencies: []
references:
  - docs/reports/reviews/task-475/GROUNDER-PLAN.md
  - docs/reports/reviews/task-475/TRIAGE-PLAN.md
  - docs/reports/reviews/task-475/seat-integration-1.md
  - docs/reports/reviews/task-475/seat-reality-check-1.md
  - docs/reports/reviews/task-475/seat-regression-1.md
  - compliance:agents-s5-1to3 docs/specs/00-architecture/08_agents.md
  - compliance:agents-s7-s11 docs/specs/00-architecture/08_agents.md
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - compliance:inc-S backlog/docs/increments/doc-2 - Increment-S-requirements.md
  - compliance:ms-S backlog/milestones/m-1 - increment-1·b-search-[s].md
  - docs/reports/lanes/2026-11-28/BL-MCFIX475/REPORT.md
  - docs/reports/lanes/2026-11-28/BL-MCFIX475/GROUNDER.md
  - docs/reports/lanes/2026-11-28/BL-MCFIX475/TRIAGE.md
type: fix
ordinal: 169210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Opened by the operator's ruling RR-0550 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md, verbatim 'a' to option A: exempt the two generated reports from the review, as the generated goldens are). The output review of task-269 cannot start: `rule-lists.mjs lens-input` refuses docs/reports/generated/127-surface-registry.md (116,650 characters of diff) and docs/reports/generated/127-surface-review-queue.md (102,380) because a file cannot be split inside one lens input (scripts/analysis/rule-lists.mjs:439, bound 120,000 at :29); the close check demands every non-exempt changed path of the Files line in a chunk (scripts/hooks/check-lane-close.mjs:887-901, :124-126). Both files are written by scripts/violations/generate-surface-registry.mjs and its --check runs in the pre-commit hook. task-466 regenerates the same two files. Change: the `exempt` list of scripts/analysis/rule-lists.json (:232) gains the two paths, nothing else; tests pinned on the list move red first. Measured for the planner: the close check takes `exempt` from the BOARD ref and refuses a branch whose table differs from the board's (check-lane-close.mjs:785, :829, :844, :922-924), so the plan must say how the lanes of task-269 (wf2/mcapp269) and task-466 (wf2/mcweb466) come to carry the same table without a reset, stash or amend.
Added by RR-0552 (same file, verbatim "A"): this card also adds ONE row to the table matching the step scorecard reports (docs/reports/*-assessment.md), because D-91 put 29 such paths on the Files lines of task-269 and task-466 and the close check resolves the Files line (check-lane-close.mjs:522; rule-lists.mjs:278 "matched by no row"). Plan: PLAN-475-v1 with ADDENDUM A.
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
- .husky/pre-commit:38 runs `node scripts/violations/generate-surface-registry.mjs --check` on every commit made by `git commit`; src/tests/hooks-composition.infra.test.ts:332 locks that line. A conflict-free `git merge` makes its commit through the pre-merge-commit hook, not pre-commit (git help githooks, read), and .husky holds no pre-merge-commit hook, so that merge commit is not checked at commit; the push suite and the station suite on the merge tip cover it.
- The generator's check arm (generate-surface-registry.mjs:1605-1621) compares the review queue (:1610) and the registry (:1615) with what the census generates, and exits 1 with DRIFT.
- Standing proof in the push suite: src/tests/surface-registry.infra.test.ts:113 (registry byte-identical) and :294 (queue drift-locked).
- **What the check proves and what it does not:** render equals census; census inputs stay in review. Each report is what the census generates; a wrong census row that generates a consistently wrong report passes the check. No census path (scripts/surfaces/_schema/census/*.json, bindings.json) is in an exempt glob (matcher run in memory on the list with the two paths added), so the inputs stay in the review material. The golden exemptions carry the same residual risk (c8efb23f5).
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
   - :144 comment gains one dated clause (task-475, RR-0550) that calls the two files generated reports, not goldens (the c8efb23f5 wording stays precise).
   - Keep every edit at or below :144. The 269 lane's hunk ends at :140, and adjacent hunks would conflict at its merge.
2. **Table**, scripts/analysis/rule-lists.json:
   - :232 `exempt` gains the two literal paths at the END of the list.
   - Two `$comment` lines after :19, one per path, in the existing form: "exempt docs/reports/generated/127-surface-registry.md: proved by generate-surface-registry.mjs --check (scripts/violations/generate-surface-registry.mjs: the file is rebuilt from the census and compared, DRIFT and exit 1 otherwise; run at commit by .husky/pre-commit and at push by the suite through src/tests/surface-registry.infra.test.ts, red proof its tampered-census canary; a clean merge commit skips pre-commit and is covered by the station suite on the merge tip) (task-475, RR-0550 MORNING-DECISIONS.md:2844)", and the same for the review queue.
   - One clause in the :9 comment naming the two generated reports, as 469 did for the phone copies.
   - Why the comment lines are inside "nothing else changes": the table's own rule (:9) requires them, and they are the 469 form (1293cbf16: table 7 lines, test, task file).
3. Nothing else: no page, no spec, no hook, no tool.

## 4. Tests first
- **Red today, at the designed assertions** (shown in memory on 14015a6ba):
  - The :149 test fails on the two new paths (the matcher returns false).
  - The :170 test fails at `toBe(12)` (10 today).
- **After the list edit but without the comment lines**, :176 `unnamed` returns the two paths, so the comment lines are forced by the test.
- **Green** with the list and the comment lines.
- **Survive-the-fix lock:** the three new not-exempt paths are green both ways. They would go red if someone used a `docs/reports/generated/**` glob. A rename or deletion of either file turns rule-lists.mjs validate red by design (rule-lists.mjs:153, run in memory with a ghost path: "exempt glob ... matches no tracked path"; rule-lists.logic.test.ts:18 runs validate in the suite).
- **Invocation:** lane-guard B6 refused `npm run test -- <paths>` on task-471 (its Implementation Notes). So:
  - Red is shown by committing the test alone first through the hooks, if the pre-commit related run reports it. UNVERIFIED whether the hook lets a red test commit through; if not, the in-memory matcher run above on the lane base is the red evidence, as 471 did.
  - Green is the pre-commit related run of the work commit.
- **Full suite:** only through the push station, on the work commit.

## 5. Risks
- **A window on the board.** From the fold of the fix until a lane merges the board, :829 refuses that lane's close, loudly: the refusal names the key ("the exempt of this branch's table ... differs from the board's"), so a stalled close is seen at once. Four open lane branches have a table equal to the board's today and will differ after the fold (`git diff wf2/board wf2/<branch> -- scripts/analysis/rule-lists.json` is empty for each, run 2026-11-28 at board f83ee61fa): wf2/mcweb466, wf2/mcweb468, wf2/dbj335 (task 472, no commit of its own) and wf2/dbj336 (task 473, no commit of its own). wf2/mcapp269 differs only by its own row edit at :128, with `exempt` equal, and will differ in `exempt` too. Every one of the five merges wf2/board before it closes any task (step 6). The other worktree branches checked (mcapp271, mcapp313, mcweb71, mcfix267, mcfix465, mcfix469, mcfix470, mcfix471) are ancestors of the board, 0 commits ahead: no open work.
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
- **466 and 468:** neither file is on its Files line (checked with coveredBy on the board and lane copies of both cards, 2026-11-28), so nothing is added.
- **Station:** the merge commit is a new tip. The pass on 2c0d6d3c0 does not cover it; each lane needs a new station suite run on its merge tip (pass files are per sha, station.sh).

Step list for the orchestrator:
1. Record this plan on task-475 with the backlog CLI. Narrow the card's Files line to the line below (the two extra test files are not touched; leaving them is harmless but untrue).
2. Plan review evidence, then launch: `node scripts/analysis/backlog-lane.mjs --task task-475 --lane BL-MCFIX475` (own worktree from the board head).
3. Lane: a test commit (red) only if the hook lets it through (.husky/pre-commit:56 and :85 pass a staged src or scripts test file to the related-tests run, which a red test fails; read, not run); otherwise the red is the in-memory run of section 4 on the lane base, written in the lane's Implementation Notes, and the test goes in the work commit. Work commit (table, test, task file; trailer `Task: task-475`), station suite on the work commit, output review (code-review lens), grounder.
4. Fold the work and review records onto the board (merge commit). The lane does NOT close before this (:829).
5. Lane closes (records only), then fold the close. This is the 469 order.
6. After the fold of the fix, five worktrees each run `git merge wf2/board` before they close any task: ~/Buildo-wt-mcapp269 and ~/Buildo-wt-mcweb466 (resolve the task-file conflict keeping both sides' notes and commit the merge through the hooks), ~/Buildo-wt-mcweb468 (it merged wf2/mcweb466 at 76af6776d, which carries the old table, and has commits beyond it, tip abcab6543 when last read; wf2/mcweb468 merges wf2/board itself, not through wf2/mcweb466), and ~/Buildo-wt-dbj335 and ~/Buildo-wt-dbj336 (0 commits ahead of the board, so the merge is a fast-forward). After each merge the lane runs `node scripts/analysis/rule-lists.mjs validate` (expect "rule-lists: ok") and `git diff wf2/board -- scripts/analysis/rule-lists.json`, which must be empty for 466, 468, dbj335 and dbj336 and show only 269's own row edit at about :128 for 269: :829 compares only the exempt key, so a hand-resolved merge that dropped the rows edit or a $comment line would otherwise pass it. Both commands exist; no new tool.
7. Station suite on each merge tip, one at a time.
8. Per lane, before the lens inputs: run backlog-brief for the next context-rN.md, then re-make the diff with the brief's command plus `':(exclude,glob)docs/reports/generated/127-surface-registry.md' ':(exclude,glob)docs/reports/generated/127-surface-review-queue.md'` appended after the existing exclude arguments (the brief is fixed at launch, backlog-lane.mjs:193, and backlog-brief.mjs holds no exclude list), echo the command and check that it holds both arguments before lens-input (a diff made with the old list brings the two files back and lens-input refuses them); the saved diff, not the brief, is what the close check compares with git diff of the paths it expects (check-lane-close.mjs:900-902). Then lens-input, then the output reviews.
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
- The 269 merge of the fix's real hunks is not run before the fix exists. Executed on 2026-11-28 at board f83ee61fa (board 8d20c0ef5 now, 4 commits since 14015a6ba, none under scripts or src): `git diff wf2/board...wf2/mcapp269 -U0` shows rule-lists.json line 128 only and the test file :76 and :137-140, clear of the fix at :9, :19-20, :232 and :144 and below; wf2/mcapp269 is 13 commits behind the board and wf2/mcweb466 10.
- Whether the pre-commit hook lets a red test-only commit through, or the red must be shown in memory as on 471.
- That the pre-commit generator checks pass on each lane's merged tree.
- The exact chunk count for 269 and the post-merge sizes.
- Whether other open lane branches (dbj335, dbj336, others marked RUNNING) are due to close inside the window.
- The 466 sizes are measured from its merge-base, not from its launch commit L.

STATUS: ready

PLAN-475-v1 ADDENDUM A (RR-0552)

Head read: wf2/board 14015a6ba, unchanged since PLAN-475-v1. Read-only as before: read-only git, the `resolve` CLI, and in-memory node imports of `resolveTask`, `validateTable` and the glob matcher. No files written; no tests, hooks or generators run.

Rule: RR-0552, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2854-2857, operator verbatim "A"; read as "task-475 carries both table changes: the two exempt paths (RR-0550) and one new row matching the step scorecard reports. Nothing else."

## A1. The row
Insert it after the `generated-127` row (rule-lists.json:177-182) and before `policy-reports` (:183-184), in the same form:

```
    {
      "id": "step-scorecards",
      "globs": ["docs/reports/*-assessment.md"],
      "lists": ["eng-all"],
      "why": "task-475 (RR-0552, MORNING-DECISIONS.md:2854): the step assessment reports at the top of docs/reports carry the generated validation scorecard (written by scripts/analysis/step-validate.mjs --write under Spec 124a Rule 13; found by file name, step-validate.mjs:1013); a card that refreshes the scorecards names them on its Files line and no row matched them, so the Files line was refused; like the other generated reports this row attaches eng-all only"
    },
```

- **No `not` key.** Nothing needs excluding (see the match set below).
- **What identifies a scorecard report.** There is no registry of paths. step-validate finds a step's report by file name: step-validate.mjs:1013 tests `^\d{4}-\d{2}-\d{2}-(pilot\d+|batch\d+-i\d+|batch\d+-p\d+-\d+)-.*-assessment\.md$`, and `writeScorecard` (:4777, called at :6410) writes the block into it.
- **What the glob matches.** The matcher turns it into `/^docs\/reports\/[^/]*-assessment\.md$/` (one path segment). Run over the tracked files it matches 49, all at the top of docs/reports:
  - the 29 named on the Files lines of task-269 and task-466 (the same 29 paths on both lane copies, read with filesEntries; all 29 tracked and all match);
  - 20 more step assessment reports not on either Files line (git ls-files minus the 29; the plan first said 42 and 7, a miscount corrected on 2026-11-28), among them batch4-p1-1-permits, batch5-p1-1-assert-entity-tracing, batch5-p1-2-assert-network-health, batch5-p1-3-assert-staleness, batch5-p3-5-compute-phase-calibration, batch5-p4-4-link-coa and batch5-p5-1-classify-lifecycle-phase.
- **Whether the other 20 are right.** Yes: all 49 hold the heading "Validation scorecard (generated)" (49 of 49 by grep, run again), so the 20 are the same kind of file and will need the row at the next refresh.
- **What it does not match.** The other 88 top-level docs/reports files, and anything in a subfolder. No existing row matches a scorecard path today, so there is no overlap.
- **A narrower glob is not possible.** The glob language has no digit class, so the pilot/batch shape cannot be expressed; `*-assessment.md` at one level is already exact on today's tree.
- **Lists: `eng-all`, as on `generated-reports` and `generated-127`.**
  - Output review: `eng-all` is in `output_off` (rule-lists.json:239), so no list is added there.
  - Plan review: a card that names a scorecard gets `eng-all`, which both waiting cards already have.
- **Load.** The scorecard diffs are in the review material because the Files line covers them; the row does not change that. In the saved task-269 diff they are 29 files, 25,842 characters in total, the largest 1,025. That is about a quarter of one chunk.

## A2. Checks and tests the row moves
- **validateTable** (rule-lists.mjs:126-160): run in memory on the board table plus the row plus the two exempt paths, it returns no problem lines (it returns none today either). The glob matches tracked paths, the id is unique, `eng-all` is defined, and `why` is present. The `kinds` self-check still resolves every kind.
- **Row pins in tests:** none. No test in src/tests/backlog pins the row count or the list of row ids of the real table. The `toHaveLength` hits in rule-lists-table.logic.test.ts (:286) and rule-lists.logic.test.ts are about other things.
- **Generated page:** unchanged. `renderPage` (rule-lists.mjs:550-575) is built only from `kinds`, and no kind's example Files line names a scorecard, so docs/reports/generated/rule-lists-by-kind.md does not regenerate and does not join the Files line.
- **Spec text:** none to move. Spec 137:136 and :138 name row ids inside dated history notes of task-439 and task-448; they do not enumerate the rows. Spec 08 has no row list.
- **Merge with the 269 lane:**
  - Table: the row's hunk sits at about :183, 55 lines below the lane's hunk at :128 and 49 above `exempt` at :232.
  - Test file: the new test goes after the `resolve` test that ends at :169 (see A4), below the lane's hunk that ends at :140.

## A3. Proof it fixes the problem
Run in memory: `resolveTask` on the board table, and on the board table plus the row and the two exempt paths; type build, letter 1-2. The task files were read with `git show <branch>:<file>`.

| Task file read from | Table | Result |
| --- | --- | --- |
| wf2/mcapp269 (task-269) | today | refused: "Files path(s) matched by no row ...: docs/reports/2026-08-25-pilot1-assert-schema-assessment.md, ..." |
| wf2/mcapp269 (task-269) | with the row | unmatched [], exempt 0; lists step-132, eng-all, surface-136, agents-s5-1to3, agents-s7-s11, mobile-90, mobile-98, mobile-99, plan-protocol, inc-1-2, ms-1-2 |
| wf2/mcweb466 (task-466) | today | refused, same message |
| wf2/mcweb466 (task-466) | with the row | unmatched [], exempt 0; lists surface-136, eng-all, step-132, plan-protocol, inc-1-2, ms-1-2 |
| wf2/board (task-269, launch-side copy) | today and with the row | the same 11 lists as the lane copy with the row |
| wf2/board (task-466, launch-side copy) | today and with the row | the same 6 lists as the lane copy with the row |

- **No list is new for either card.** With the row, each lane copy resolves to exactly the lists its board copy resolves to today.
- **So the row creates no new demand at close.**
  - The close check asks for one plan compliance output per resolved list for a build task (check-lane-close.mjs:697-700). Both cards already have `eng-all` among their plan evidence lists.
  - At output every one of these lists is off (`output_off`).
  - The refusal at :522-523 (`r.error`) goes away.
- **The lanes get the row by the same route as the exempt change:** the merge of wf2/board in PLAN-475-v1 section 6. The close check judges a lane by the table at its merge-base with the board, or by its own branch table for 269 if its launch Files line names the table (:922-926). After the merge both contain the row.

## A4. Tests first for the row
Same file, src/tests/backlog/rule-lists-table.logic.test.ts, inside the same `describe`, placed directly after the test that ends at :169. One new test in the form of the :163 test:
- **Case 1 (red today):** `resolve --files docs/reports/2026-09-11-batch1-i1-assert-global-coverage-assessment.md --type record --letter S` exits 0, with `exempt` equal to [] and lists `['eng-all', 'plan-protocol', 'inc-S', 'ms-S']`. Today the CLI exits 3 with "refused: Files path(s) matched by no row" (executed on 14015a6ba), so the red lands at the status assertion.
- **Case 2 (green both ways, a survive-the-fix lock on the glob's width):** `docs/reports/review_followups.md` still resolves through its own row, and a top-level report that is not an assessment (for example docs/reports/2026-10-20-operator-queue-snapshot.md) is still refused with exit 3.
- **Case 3 (red today):** the real table has a row whose globs match all 49 tracked `docs/reports/*-assessment.md` files and no tracked path outside the top level of docs/reports.
- **Build order:** this test joins the red test commit of PLAN-475-v1 section 4. The row lands in the same work commit as the exempt edit.

## A5. Files line and resolve for task-475
The row lives in the table and its test lives in the same test file, so the line is unchanged.

`resolve --type fix --letter S` on that line (run for PLAN-475-v1, and the row does not change it): agents-s5-1to3, agents-s7-s11, eng-all, plan-protocol, inc-S, ms-S; `exempt` [] and `unmatched` []. No generated file joins the commit.

UNVERIFIED:
- Executed on 2026-11-28 (resolveTask in memory on the board table plus the row): a scorecard path with type record, letter S resolves with `exempt` [] and `unmatched` [], lists `['eng-all', 'plan-protocol', 'inc-S', 'ms-S']`, the same for type fix; the builder still confirms at red/green.
- Executed on 2026-11-28: docs/reports/2026-10-20-operator-queue-snapshot.md is tracked and `rule-lists.mjs resolve --files <it> --type record --letter S` exits 3 today with "matched by no row", and still does on the patched table; docs/reports/review_followups.md resolves with lists plan-protocol, inc-S, ms-S (exit 0).
- Executed on 2026-11-28 (filesEntries and coveredBy): the board copy of task-269's Files line does not name the table and the lane copy does; tasks 466 and 468 name neither the table nor the test file in either copy. Both tables hold the row after the merge, so the result is the same at :924.
- The letter: both cards are milestone m-2 and milestoneLetter returns 1-2 for m-2 (executed on 2026-11-28).
- The merge cleanliness points of PLAN-475-v1: hunk positions checked as in the first UNVERIFIED list; the real merge is not run until the fix exists.

STATUS: ready

Plan review round 1: 12 folded, 0 task, 0 ruling, 0 wontfix, 5 pile; grounder docs/reports/reviews/task-475/GROUNDER-PLAN.md; triage docs/reports/reviews/task-475/TRIAGE-PLAN.md
plan-error-paths#1 MED folded Every one of the fiv
plan-error-paths#2 MED folded a hand-resolved merg
in#1 MED folded Four open lane branc
rc#1 MED folded a clean merge commit
rg#1 MED folded render equals census
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-11-28 (M-246, prior text kept; RR-0552 · task-475 · Backlog; operator, verbatim: "A")

2026-11-28 taken on the board at lane launch (lane BL-MCFIX475, worktree /Users/brettpreston_macmini/Buildo-wt-mcfix475, branch wf2/mcfix475), RR-0240

2026-11-28 red attempt (PLAN-475-v1 step 3): test-only commit tried with src/tests/backlog/rule-lists-table.logic.test.ts and the task file staged; the pre-commit related run decides whether it lands (evidence red.out in the lane folder).

2026-11-28 red (PLAN-475-v1 step 3, folded): the pre-commit related run refused the test-only commit (exit 1; 3 failed, 31 passed in src/tests/backlog/rule-lists-table.logic.test.ts): :153 docs/reports/generated/127-surface-registry.md expected false to be true; :173 the scorecard resolve exit 3 'matched by no row' (expected 0); :197 expected 10 to be 12. Evidence red.out in ~/Buildo-scratch/lanes-20261128/BL-MCFIX475. So the test and the table go in the one work commit. Table: exempt gains the two literal paths at the end; two $comment lines after :19 naming generate-surface-registry.mjs --check; one clause in the :9 comment; row step-scorecards (docs/reports/*-assessment.md, eng-all) after generated-127, before policy-reports. rule-lists.mjs validate: ok 58 lists, 24 rows.

2026-11-28 points for the output review (lane BL-MCFIX475, not rulings): (1) A4 case 3 pins the count of tracked docs/reports/*-assessment.md at 49 (the plan's 'all 49', ADDENDUM A1/A4); a scorecard report added later moves that test. (2) Two assertions beyond the plan's wording: A4 case 2 also asserts that docs/reports/review_followups.md resolves to exactly [plan-protocol, inc-S, ms-S] (the value in the plan's ADDENDUM A UNVERIFIED note) and that the refusal of docs/reports/2026-10-20-operator-queue-snapshot.md says 'matched by no row'. (3) The red was taken by the pre-commit hook's refusal of the test-only commit (no red commit landed; evidence red.out: 3 failed at :153, :173, :197), so test and table are in the one work commit dd7d8e901 (PLAN-475-v1 step 3 folded form). Station pass on e55094c27 (28,549 tests).

2026-11-28 output round 1 fix (grounder Cairn-Ground-O475, GROUNDER.md sha256 0249b73cb6c5: 3 CONFIRMED, 3 REJECTED): the three edits of FIXES-475.json applied as written, test file only (rule-lists-table.logic.test.ts): out-code-review#1 the pinned 49 becomes toBeGreaterThan(0); #3 the git ls-files status is asserted; #2 a nested counter-example docs/reports/generated/x-assessment.md is not matched by the row. Green is the hook related run of the fix commit (fix-green.out in the lane folder).
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Landed: the review exempt list gains docs/reports/generated/127-surface-registry.md and 127-surface-review-queue.md, each named in $comment with generate-surface-registry.mjs --check (RR-0550); a new row step-scorecards matches docs/reports/*-assessment.md and attaches eng-all (RR-0552). Work dd7d8e901, round 1 fix b4b1b44cc (test only), station PASS on 33016cea2, folded to the board at 4ef22a58b.

Review round 1: 3 fixed, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/lanes/2026-11-28/BL-MCFIX475/GROUNDER.md; triage docs/reports/lanes/2026-11-28/BL-MCFIX475/TRIAGE.md
out-code-review#1 MED fixed b4b1b44
<!-- SECTION:FINAL_SUMMARY:END -->
