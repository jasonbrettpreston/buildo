# Review context for task-475 (no plan id) written 2026-11-28 by backlog-brief.mjs (round 3)

## Task
task-475 McFixV2 review table: the two generated 127 surface reports are exempt from the output review (unblocks the output reviews of task-269 and task-466)
status: RUNNING · milestone: m-1 · assignee: @lane-BL-MCFIX475 · labels: McFixV2

## Description
Opened by the operator's ruling RR-0550 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md, verbatim 'a' to option A: exempt the two generated reports from the review, as the generated goldens are). The output review of task-269 cannot start: `rule-lists.mjs lens-input` refuses docs/reports/generated/127-surface-registry.md (116,650 characters of diff) and docs/reports/generated/127-surface-review-queue.md (102,380) because a file cannot be split inside one lens input (scripts/analysis/rule-lists.mjs:439, bound 120,000 at :29); the close check demands every non-exempt changed path of the Files line in a chunk (scripts/hooks/check-lane-close.mjs:887-901, :124-126). Both files are written by scripts/violations/generate-surface-registry.mjs and its --check runs in the pre-commit hook. task-466 regenerates the same two files. Change: the `exempt` list of scripts/analysis/rule-lists.json (:232) gains the two paths, nothing else; tests pinned on the list move red first. Measured for the planner: the close check takes `exempt` from the BOARD ref and refuses a branch whose table differs from the board's (check-lane-close.mjs:785, :829, :844, :922-924), so the plan must say how the lanes of task-269 (wf2/mcapp269) and task-466 (wf2/mcweb466) come to carry the same table without a reset, stash or amend.
Added by RR-0552 (same file, verbatim "A"): this card also adds ONE row to the table matching the step scorecard reports (docs/reports/*-assessment.md), because D-91 put 29 such paths on the Files lines of task-269 and task-466 and the close check resolves the Files line (check-lane-close.mjs:522; rule-lists.mjs:278 "matched by no row"). Plan: PLAN-475-v1 with ADDENDUM A.
Files: scripts/analysis/rule-lists.json, src/tests/backlog/rule-lists-table.logic.test.ts

## Acceptance criteria

## Implementation Plan
Planner: Cairn-Plan-475
Plan id: PLAN-475-v1

Head read: wf2/board 14015a6ba (/Users/brettpreston_macmini/Buildo-wt-board), 14 commits ahead of origin/wf1/mb-rulings 67089ff4b. Read-only: I wrote no files and ran no tests, hooks, generators or model calls. I ran read-only git, `rule-lists.mjs resolve`, and in-memory `node -e` reads (the glob matcher, diff sizes, template sizes). I did not run lens-input.

#### 1. Rules quoted first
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

#### 2. Facts found (executed)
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

#### 3. The change, in build order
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

#### 4. Tests first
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

#### 5. Risks
- **A window on the board.** From the fold of the fix until a lane merges the board, :829 refuses that lane's close, loudly: the refusal names the key ("the exempt of this branch's table ... differs from the board's"), so a stalled close is seen at once. Four open lane branches have a table equal to the board's today and will differ after the fold (`git diff wf2/board wf2/<branch> -- scripts/analysis/rule-lists.json` is empty for each, run 2026-11-28 at board f83ee61fa): wf2/mcweb466, wf2/mcweb468, wf2/dbj335 (task 472, no commit of its own) and wf2/dbj336 (task 473, no commit of its own). wf2/mcapp269 differs only by its own row edit at :128, with `exempt` equal, and will differ in `exempt` too. Every one of the five merges wf2/board before it closes any task (step 6). The other worktree branches checked (mcapp271, mcapp313, mcweb71, mcfix267, mcfix465, mcfix469, mcfix470, mcfix471) are ancestors of the board, 0 commits ahead: no open work.
- **The lanes' briefs print the old diff command.** The output-review diff must be re-made with the two new `':(exclude,glob)...'` arguments; the close check recomputes with the board's list either way (:900).
- **Review of the exemption itself.** The fix lane's own review material is the table and test diff (small, one input).
- **A proving-check claim in a comment line** is prose. The enforced part is that the check name appears; the facts behind it are cited in section 2.

#### 6. The two waiting lanes (question 2)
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

#### 7. Does lens-input then accept the task-269 material (question 3)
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

#### A1. The row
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

#### A2. Checks and tests the row moves
- **validateTable** (rule-lists.mjs:126-160): run in memory on the board table plus the row plus the two exempt paths, it returns no problem lines (it returns none today either). The glob matches tracked paths, the id is unique, `eng-all` is defined, and `why` is present. The `kinds` self-check still resolves every kind.
- **Row pins in tests:** none. No test in src/tests/backlog pins the row count or the list of row ids of the real table. The `toHaveLength` hits in rule-lists-table.logic.test.ts (:286) and rule-lists.logic.test.ts are about other things.
- **Generated page:** unchanged. `renderPage` (rule-lists.mjs:550-575) is built only from `kinds`, and no kind's example Files line names a scorecard, so docs/reports/generated/rule-lists-by-kind.md does not regenerate and does not join the Files line.
- **Spec text:** none to move. Spec 137:136 and :138 name row ids inside dated history notes of task-439 and task-448; they do not enumerate the rows. Spec 08 has no row list.
- **Merge with the 269 lane:**
  - Table: the row's hunk sits at about :183, 55 lines below the lane's hunk at :128 and 49 above `exempt` at :232.
  - Test file: the new test goes after the `resolve` test that ends at :169 (see A4), below the lane's hunk that ends at :140.

#### A3. Proof it fixes the problem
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

#### A4. Tests first for the row
Same file, src/tests/backlog/rule-lists-table.logic.test.ts, inside the same `describe`, placed directly after the test that ends at :169. One new test in the form of the :163 test:
- **Case 1 (red today):** `resolve --files docs/reports/2026-09-11-batch1-i1-assert-global-coverage-assessment.md --type record --letter S` exits 0, with `exempt` equal to [] and lists `['eng-all', 'plan-protocol', 'inc-S', 'ms-S']`. Today the CLI exits 3 with "refused: Files path(s) matched by no row" (executed on 14015a6ba), so the red lands at the status assertion.
- **Case 2 (green both ways, a survive-the-fix lock on the glob's width):** `docs/reports/review_followups.md` still resolves through its own row, and a top-level report that is not an assessment (for example docs/reports/2026-10-20-operator-queue-snapshot.md) is still refused with exit 3.
- **Case 3 (red today):** the real table has a row whose globs match all 49 tracked `docs/reports/*-assessment.md` files and no tracked path outside the top level of docs/reports.
- **Build order:** this test joins the red test commit of PLAN-475-v1 section 4. The row lands in the same work commit as the exempt edit.

#### A5. Files line and resolve for task-475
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

## Implementation Notes
Dated note 2026-11-28 (M-246, prior text kept; RR-0552 · task-475 · Backlog; operator, verbatim: "A")

2026-11-28 taken on the board at lane launch (lane BL-MCFIX475, worktree /Users/brettpreston_macmini/Buildo-wt-mcfix475, branch wf2/mcfix475), RR-0240

2026-11-28 red attempt (PLAN-475-v1 step 3): test-only commit tried with src/tests/backlog/rule-lists-table.logic.test.ts and the task file staged; the pre-commit related run decides whether it lands (evidence red.out in the lane folder).

2026-11-28 red (PLAN-475-v1 step 3, folded): the pre-commit related run refused the test-only commit (exit 1; 3 failed, 31 passed in src/tests/backlog/rule-lists-table.logic.test.ts): :153 docs/reports/generated/127-surface-registry.md expected false to be true; :173 the scorecard resolve exit 3 'matched by no row' (expected 0); :197 expected 10 to be 12. Evidence red.out in ~/Buildo-scratch/lanes-20261128/BL-MCFIX475. So the test and the table go in the one work commit. Table: exempt gains the two literal paths at the end; two $comment lines after :19 naming generate-surface-registry.mjs --check; one clause in the :9 comment; row step-scorecards (docs/reports/*-assessment.md, eng-all) after generated-127, before policy-reports. rule-lists.mjs validate: ok 58 lists, 24 rows.

2026-11-28 points for the output review (lane BL-MCFIX475, not rulings): (1) A4 case 3 pins the count of tracked docs/reports/*-assessment.md at 49 (the plan's 'all 49', ADDENDUM A1/A4); a scorecard report added later moves that test. (2) Two assertions beyond the plan's wording: A4 case 2 also asserts that docs/reports/review_followups.md resolves to exactly [plan-protocol, inc-S, ms-S] (the value in the plan's ADDENDUM A UNVERIFIED note) and that the refusal of docs/reports/2026-10-20-operator-queue-snapshot.md says 'matched by no row'. (3) The red was taken by the pre-commit hook's refusal of the test-only commit (no red commit landed; evidence red.out: 3 failed at :153, :173, :197), so test and table are in the one work commit dd7d8e901 (PLAN-475-v1 step 3 folded form). Station pass on e55094c27 (28,549 tests).

## References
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
- RR-0392 one push for all four; no other infrastructure beyond this — "Push for all 4. I  don't think we need any other infastrcuture beyond this.. we are good to go!" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1975)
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
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards
- RR-0545 the landing page is the MaxBLD Lot Intelligence artifact in Daylight
- RR-0546 McWeb card 9 with web account delete approved; card 8 form button approved; every web and app page is Daylight
- RR-0547 the form button on the web Account page approved; card 9 approved
- RR-0548 McWeb card 9 answers Q1 B Q2 B Q3 A
- RR-0163 Answer ONE-2
- RR-0549 McWeb card 9 five new parts approved
- RR-0550 generated 127 surface reports exempt from the output review — "a" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2845)
- RR-0551 cut McWeb card 8 lane now on card 7 unfolded branch
- RR-0552 task-475 also adds a review-table row for the step scorecard reports — "A" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2855)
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
- RR-0392 one push for all four; no other infrastructure beyond this (names RR-0392) — "Push for all 4. I  don't think we need any other infastrcuture beyond this.. we are good to go!" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1975)
- RR-0550 generated 127 surface reports exempt from the output review (names RR-0550) — "a" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2845)
- RR-0552 task-475 also adds a review-table row for the step scorecard reports (names task-475, RR-0552) — "A" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2855)

## Prior reviews and lane reports
### task-475 (this task)
- docs/reports/reviews/task-475/FINDINGS-PLAN.md
- docs/reports/reviews/task-475/FOLD-CHECK.md
- docs/reports/reviews/task-475/GROUNDER-PLAN.md
- docs/reports/reviews/task-475/QUESTIONS-RULED.md
- docs/reports/reviews/task-475/TRIAGE-PLAN.md
- docs/reports/reviews/task-475/seat-integration-1.md
- docs/reports/reviews/task-475/seat-reality-check-1.md
- docs/reports/reviews/task-475/seat-regression-1.md

## Dependencies
- (none)
