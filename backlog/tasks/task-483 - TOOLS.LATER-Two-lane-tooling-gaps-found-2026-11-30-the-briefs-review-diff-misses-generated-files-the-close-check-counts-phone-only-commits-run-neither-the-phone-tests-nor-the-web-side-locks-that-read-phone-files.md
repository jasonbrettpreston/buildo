---
id: TASK-483
title: >-
  TOOLS.LATER Two lane tooling gaps found 2026-11-30: the brief's review diff
  misses generated files the close check counts; phone-only commits run neither
  the phone tests nor the web-side locks that read phone files
status: BUILT
assignee:
  - '@lane-mctool483'
created_date: '2026-11-30T19:41:00Z'
updated_date: '2026-12-02T15:40:00Z'
labels:
  - McFixV2
milestone: m-1
dependencies: []
references:
  - docs/reports/reviews/task-483/GROUNDER-PLAN.md
  - docs/reports/reviews/task-483/TRIAGE-PLAN.md
  - docs/reports/reviews/task-483/seat-integration-1.md
  - docs/reports/reviews/task-483/seat-regression-1.md
  - docs/reports/reviews/task-483/seat-reality-check-1.md
  - compliance:agents-s5-1to3 docs/specs/00-architecture/08_agents.md
  - compliance:agents-s7-s11 docs/specs/00-architecture/08_agents.md
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - compliance:inc-S backlog/docs/increments/doc-2 - Increment-S-requirements.md
  - compliance:ms-S backlog/milestones/m-1 - increment-1·b-search-[s].md
  - docs/reports/lanes/2026-12-02/mctool483/REPORT.md
  - docs/reports/lanes/2026-12-02/mctool483/GROUNDER.md
  - docs/reports/lanes/2026-12-02/mctool483/TRIAGE.md
type: fix
ordinal: 177210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Opened by the operator's ruling RR-0617 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md, verbatim 'Add 2 and 3 to later tooling task not to be run now'). NOT to be run now. Two gaps, each seen on task-479 on 2026-11-30:
(2) The diff command the generated lane brief gives for the output review lists only Files-line paths, while scripts/hooks/check-lane-close.mjs counts every changed path of the task range except its exempt paths. A commit that regenerates docs/reports/generated/rule-lists-by-kind.md therefore closes with the refusal 'changed file(s) of the task range are in no chunk, so the review never saw them', after the review and the grounder have run (one chunk re-made, re-reviewed and re-ruled on task-479).
(3) .husky/pre-commit runs related tests only for staged src/ and scripts/ files, and lint-staged has no mobile entry: a commit of mobile/ files alone runs no phone test and none of the web-side locks that read phone files (src/tests/surfaces/nav-by-route.logic.test.ts). On task-479 three fixes passed their commit hook and failed the push station (the NAV lock, then one phone test).
No design is chosen here; the plan stage decides the smallest change for each.
Files: scripts/analysis/rule-lists.mjs, scripts/analysis/gates/generated-docs.mjs, docs/reports/generated/rule-lists-by-kind.md, scripts/hooks/check-lane-close.mjs, scripts/analysis/backlog-lane.mjs, src/tests/backlog/rule-lists.logic.test.ts, src/tests/backlog/check-lane-close.logic.test.ts, src/tests/backlog/backlog-lane.logic.test.ts, docs/specs/00-architecture/08_agents.md, docs/specs/00-architecture/137_mcqueue.md
2026-12-01 scope (operator rulings RR-0672, RR-0679, RR-0680, RR-0683): the card builds four items and one documentation item (2026-12-01 night: item 3, phone tests at commit, is HELD by the plan review and not built by this lane until the operator answers; see the plan's top block): one shared function for the brief's review diff and the close check, with the card's own task file out of the review binding; the grounder's file checked when written; phone tests at commit when phone files are staged; the rule-lists page no longer changes on every spec edit; and the lane practices and the large-review-file handling written into Spec 137, Spec 08 and the generated brief. The plan holds the detail.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 The review diff a lane brief gives covers every path the close check counts, proven on a commit that regenerates a generated page
- [ ] #2 A commit of phone files alone runs the web-side locks that read phone files and the related phone tests, or is refused with a line naming how to run them
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [x] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [x] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [x] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [x] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [x] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [ ] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [x] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [x] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [x] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
PLAN REVIEW ROUND 1 FOLDS (2026-12-01 night; these override the READ FIRST block and the body where they differ). Ruled by the separate plan grounder Quartz-Rule-P7 (docs/reports/reviews/task-483/GROUNDER-PLAN.md): 41 findings, 26 confirmed, 15 rejected.
ITEM 3 IS HELD (orchestrator decision under the six criteria, operator away; logged for him): the phone-test block in the commit hook is NOT built by this lane. Reason: the grounder found the commit-time budget evidence at 33.19 s against a pinned 33.2 s cap, so the forced re-measure may come out over, and a re-pin needs the operator's ruling (the grounder's Question 1, not the plan's Q1; recommended: item 3 leaves this card for its own card). The four item 3 paths are off the Files line (the commit hook, its budget evidence, the hooks-composition test and Spec 124a). READ FIRST (A) Q2 and Q3 and Item 3 in the body are void for this lane. Folds F1, F2, F3 and F7 below are kept on record and travel with item 3 to its own card. The lane builds items 1, 2, 4 and 5 only: commits and tests H1 to H4 are not made. The plan's Q1 (rule-lists characters column dropped) is unchanged and still built. Acceptance criterion #2 of the card (a commit of phone files alone runs the phone tests, or is refused) is item 3's outcome: this lane does NOT meet it and does NOT tick it; the acceptance text is the operator-approved scope and is left as written; the lane closes at BUILT with that one box open and names it as owed to item 3's card in its Final Summary.
F1 (budget over-run; integration#1, reality-check#2). Add to the plan, under "WHAT COULD LOCK THE REPO OUT" and in Item 3: "Commit 4 re-measures on a quiet host with the other lanes idle; if registry_s comes out above 33.2 or docs_only_s above 25.3, the lane does not commit the hook, sets STATUS blocked, and the re-pin (a seed change plus a migration, as migration 334) is put to the operator, with the other commits kept." Makes void the plan's "Avoided: the re-measure is in the same commit (commit 4)" as the only guard. It is dropped entirely if the operator moves item 3 out (Question 1).
F2 (hook chain; reality-check#1, integration#7). Add to Item 3 and test H4: "Line 86 of .husky/pre-commit, the bare fi, becomes fi && \ and the phone block follows as the last statement of the chain, so a failing related run still fails the hook; H4 adds a case that a hook text whose related run is replaced by false fails the chain." Makes void the plan's block start "STAGED_MOBILE=... && \" placed "after the web related run" as a new unchained statement.
F3 (deletes; plan-error-paths#1, integration#6). Replace in Item 3's block and test H1 "--diff-filter=ACMR" with: "STAGED_MOBILE uses --diff-filter=ACMRD, so a deleted or moved-out phone file also triggers the whole suite; H1 pins that flag set." Makes void "git diff --cached --name-only --diff-filter=ACMR | grep -E '^mobile/'" in the plan's block and in H1.
F4 (review-diff inputs; regression#1, integration#9). Replace Item 1 step 3's "the board copy of the task file (as :890)" with: "--review-diff takes the lane name and L from the board copy as the close does (:899, launchCommitOf), and reads the current Files line from the lane's own HEAD copy of the task file (the copy the close sees at the records commit), never the board copy; it has its own dispatch arm before the fall-through to check(), proved by W1; W5 is run with the Files line widened on the lane's branch."
F5 (brief pins; integration#3, reality-check#4, regression#10). Replace L1's "The pins near :322 and :326 are kept or updated only where the diff wording moves." with: "The pins at :318, :319 and :321 are rewritten RED-first (the hand-built flags, the -S@lane- log regex, the exclude pathspec string); :320 stays, so the brief keeps that sentence; the DIFF_ARGS import at backlog-lane.mjs:25 is dropped with the hand-built command."
F6 (message pins; integration#4, reality-check#3). Replace in 5c "the pins of those two messages (rule-lists.logic.test.ts :561, :579; backlog-lane.logic.test.ts :322, :326) are updated RED-first" with: "Neither :561 nor :579 reads the message tail, and :326 pins the brief sentence at backlog-lane.mjs:193, which is unchanged; one new RED assertion is added in the :579 test that stderr contains DEEPSEEK_REVIEW_MAX_CHARS and exempt row, and the same for the second refusal path (:450)."
F7 (R-AG; integration#5, regression#5, reality-check#7, reality-check#8). Replace Item 3's "R-AG: commit-time checks stay scoped (related only, never the full suite)" and the Cost line with: "R-AG says pre-commit runs only cheap staged-scoped gates; with Q2 a commit that stages a phone file also runs the whole phone suite, a fixed 5-14 s step run only when phone files are staged, at 4 workers, outside the timed stages like gate J2, and still at pre-push. The dated R-AG bullet in 124a says so openly as a loosening and records the one timed run of the exact Q2 line; the CLAUDE.md:33 sentence owed is recorded in the lane report." Makes void "7-11 s" and "related only, never the full suite".
F8 (own file; regression#2). In the 08:231 and 137:140 notes and Item 1's "stays checked by its own rules: status, round lines, Files line, the launch copy" use: "The card's own file is not reviewed; its Description, Acceptance and Plan are not re-checked after the review; it stays checked for id, board copy, milestone, type, assignee, launch copy and the closing-commit staging rule." Makes void the claim that it stays checked by "status, round lines, Files line".
F9 (standing form; regression#9). Replace in READ FIRST 5c "the note says 'by the operator's ruling or a recorded orchestrator decision under the six criteria (2026-11-08)'" and the planned refusal text "the orchestrator raises DEEPSEEK_REVIEW_MAX_CHARS for this round by a recorded decision" with: "the note and the two refusal texts say only that a hand-written file over the room is reviewed whole by raising DEEPSEEK_REVIEW_MAX_CHARS for that round by the operator's ruling naming the task, the file and the number; the orchestrator-decision form is written only if the operator says yes."
F10 (line numbers, one place; reality-check#5, reality-check#6, reality-check#9, reality-check#10, integration#8, regression#7). Add under FACTS: "Line corrections: rule-lists.logic.test.ts describe :477, title :478, characters pin :483 (:482 only lists the kinds), and the shrunken-document test title at :488 reworded; rule-lists.mjs the bare listBlocks call is :566, outside the try that starts at :569, and it stays; the comments at :13 and :549 that say sizes or characters are reworded; gates/generated-docs.mjs note text is :54; check-lane-close.mjs entries :931, expectedPaths :935, optionalPaths :936; hooks-composition.infra.test.ts live budget check :401-405 and stage-list pin :407-412." Makes void the plan's :476, :482, :567, :53 and :935/:931-934/:400-404/:406-411 cites.

READ FIRST: what overrides the plan body (2026-12-01 evening)
A. Decisions on the plan's three open questions (operator away; logged for him in ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md under "Orchestrator decisions 2026-12-01 evening"):
- Q1 is YES: the rule-lists page drops its characters column (the mechanism of approved item 4, RR-0680 "the rule-lists page stops going stale on every spec edit").
- Q2 is YES: when phone files are staged the commit runs the WHOLE phone suite, not only related tests. In item 3's hook block drop "--findRelatedTests", "--passWithNoTests" and the path list (no sed, tr or xargs): the line is "npm --prefix mobile run test:ci -- --coverage=false --silent --maxWorkers=4 || exit 1". Test H2 pins that line; the behaviour proof is one run of it with its time recorded.
- Q3 is NOT decided: CLAUDE.md is NOT edited by this card and is off the Files line. The lane records in its report that CLAUDE.md item 5 is owed one dated sentence, for the operator's yes or no.
B. Item 5, added by the operator's instruction RR-0683 (MORNING-DECISIONS.md, verbatim: "Are your practices added to spec 08 or McLane - where do you keep these for reference? ... and details about large review files.  We should be updating these correct with the tooling file"): the lane practices and the large-review-file handling are written where lanes and the orchestrator read them, not kept in memory.
- 5a. ONE dated note (M-246 form, short: RR-0429 keeps notes in Spec 08 and Spec 137 short) in docs/specs/00-architecture/137_mcqueue.md beside the lane rules, citing RR-0679 and RR-0683, with the three practices: (1) after launch only the lane writes its card file, through the backlog CLI in its own worktree; the orchestrator sends rulings as text and makes the board merges into the lane; (2) the orchestrator starts the separate grounder when the review inputs are committed, and the grounder file is checked (item 2's --outcomes) before the closing session; (3) a lane commits at a boundary and writes its next-steps file before its context runs out, and runs the station after each large commit, not once at the end.
- 5b. The generated lane brief says the same three lines: backlog-lane.mjs prints them in the brief text it already builds (the planner of the build session finds the exact place next to line 193; no new file, no new check). Test first in src/tests/backlog/backlog-lane.logic.test.ts: L2 RED the brief holds the three practice lines.
- 5c. Large review files, ONE dated note at docs/specs/00-architecture/08_agents.md:231 beside "one file alone over the room is refused naming it", citing RR-0390, RR-0550, RR-0564, RR-0678 and RR-0680: a file is never cut inside (refused 2026-11-20 and again RR-0678); a GENERATED file with a check that proves it may join the exempt list by a ruling (RR-0550, RR-0564); a HAND-WRITTEN file over the room is reviewed whole by raising the review size setting DEEPSEEK_REVIEW_MAX_CHARS for that round only, recorded as a decision naming the task, the file and the number (RR-0390 on Spec 135; RR-0680 for task-484). And the two refusal texts in scripts/analysis/rule-lists.mjs (:439, :450) end with what to do: "a generated file: ask for an exempt row; a hand-written file: the orchestrator raises DEEPSEEK_REVIEW_MAX_CHARS for this round by a recorded decision (Spec 08 note 2026-12-01)" in place of "report it to the orchestrator" alone. Tests first: the pins of those two messages (rule-lists.logic.test.ts :561, :579; backlog-lane.logic.test.ts :322, :326) are updated RED-first; the refusal itself is unchanged (guard: a file over the room is still refused at the default bound).
- Item 5 adds no check and no copy of a rule: it is text in one spec note each, the brief, and two messages. It lands in commit 2 (5c with the 08 note already there) and a small commit 4 after commit 3 (5a, 5b; commit 4 is item 3 in the body and is not made, so this one is the lane's last work commit). Whether the 5c standing form (the orchestrator may raise the setting by a recorded decision without asking each time) is what the operator wants is put to him in the morning; until he answers, the note says "by the operator's ruling or a recorded orchestrator decision under the six criteria (2026-11-08)".
These lines override the plan body where they differ.

# PLAN-483-v2

Scope: the cut the operator approved in RR-0680, four items only. I read everything; I ran nothing that writes. Line numbers are at board HEAD 7a7df031c.

Left out, as RR-0680 says: cutting inside a file, exempting the register, telling later rounds what was rejected, carrying a station pass over, loosening the citation gate. Also left out: the plan-time page note (item 4 replaces it) and the severity note.

## RULES QUOTED
- **RR-0680** (MORNING-DECISIONS.md:3480): operator, verbatim, "yes". What was put to him: "build one shared diff function for the brief and the close check with the card's own file out of the review binding; the grounder's file checked when written; phone tests at commit when phone files are staged (the phone half only); the rule-lists page stops going stale on every spec edit."
- **RR-0672** (:3441), the condition: "1 yes as long as these dont circumvent the interntion of the rules".
- **The whole-change rule:**
- Spec 08 (08_agents.md:231, (2)): every file changed from L to HEAD that the Files line covers, minus the exempt paths, "is in exactly one chunk whose text equals what `git diff` (the pinned flag set `DIFF_ARGS`) prints for it".
- Spec 137 (137_mcqueue.md:140): the close is refused "when a file changed from the task's launch commit that its Files line covers is not in a review chunk"; the closing commit may stage "task files".
- **Grounder rulings:** Spec 08 §7 rule 4 (08_agents.md:351) "Every DeepSeek finding is adjudicated by a tool-..."; the close's verdict-line form is in the check-lane-close.mjs header (:33-37).
- **R-AG** (124a:148): the full suite runs at pre-push; pre-commit runs cheap, scoped checks.
- **R-EC** (precommit-budget.mjs:1-18): the budget evidence is keyed to the live hook's sha256, fast check #52.
- **The page's stated purpose** (rule-lists.mjs:556): "A missing or shrunken document shows here as a changed row."
- **Gate J** (gates/generated-docs.mjs:53): the page is "generated + checkable"; `page --check` exits 1 on drift.
- **Same-commit rule** (00_engineering_standards.md:465): "A behavior-changing ruling updates ALL cited specs + runbooks in the SAME commit".
- **No rule copies** (SECOND-LOOK.md:47): "no change may add a copy of a rule. Make one function shared, or make one check give way."

## FACTS FOUND
1. **One rule kept in several places today.**
 - The brief builds its review diff by hand at backlog-lane.mjs:193. It uses the launch Files line only, and `git log ... -S@lane-<lane>` for L.
 - The close builds its own set at check-lane-close.mjs:903-937: L at :906, launch plus current Files at :931-934, diffOf at :937.
 - outcomesCli works out L a third time (:1033-1039).
2. **The task file in a chunk.** Chunks are compared per chunk against `git diff` of the chunk's own paths (:113-120). If the review diff still holds the card's task file, the round-line commit breaks chunk 1, whatever the expected set says (mcapp480 REPORT.md:132; the grounder's item G2 b). So the review diff itself must leave that file out.
3. **--outcomes skips the citation checks.** grounderErrors (:352-391) runs only inside the close (:640, :729). The `--outcomes` mode (outcomesCli :1021-1046) does not call it, so lanes built scratch copies (grounder-lines-check.mjs).
4. **The page.**
 - renderPage (rule-lists.mjs:550-575) writes a characters column per list and in the total row (:562, :571, :573).
 - `page --check` (:864-870) refuses any byte difference, and pre-commit runs it on every commit (.husky/pre-commit:44).
 - Every dated note added to a list document changes the count, so the page goes stale. It changed in 11 commits since 2026-11-26 (git log). It cost mcauth476 s2 (refused-c3-rulelists.out) and parts of 486 s1 and 480 s2 (SECOND-LOOK §5).
 - A missing file or a missing section heading makes listBlocks throw (rule-lists.mjs:102, :106), and that throw is outside renderPage's try (:567). So `page --check` fails on a missing document whatever the columns are.
 - The test at rule-lists.logic.test.ts:488-503 pins "appending a line makes --check fail"; :482 pins the characters column.
5. **How jest finds related phone tests** (mobile jest 30.5.2, read in node_modules).
 - `findRelatedTestsFromPattern` resolves each path with `path.resolve(config.cwd, p)` (@jest/core build/index.js:543-546).
 - So absolute paths work, and paths relative to mobile/ work. Repo-relative `mobile/...` paths would resolve wrongly.
 - The walk follows reverse imports transitively and includes a changed test file itself (jest-resolve-dependencies build/index.js:103-151).
 - `--findRelatedTests` cannot be combined with `--watchAll`, so the hook must use `test:ci` (`jest --coverage --ci`), not `test`.
 - jest exits 1 when it finds no tests unless `--passWithNoTests` (jest-cli build/index.js:325), so the flag is needed for a phone file with no tests.
 - Whether jest's dependency reader counts `jest.mock('<module>')` calls as imports is UNVERIFIED.
6. **What the phone tests cost.** Station logs, the mobile-tests step measured as the gap between the two log files' write times:
 - 884ce675b 11 s, e549652e2 8 s, 72ec9fa89 7 s, 8bfca734b 7 s, 22579e62d 7 s, bc0f6a0b3 8 s.
 - jest prints "Test Suites: 80 passed ... Tests: 1279 passed ... Time: 5.717 s".
 - A related run is at most that. The time is settled by reading; no measuring step is needed first.
7. **Budget lock.** precommit-budget.mjs:81-82 refuses when `hook_sha256` differs from the live hook. That is fast check #52, which step-validate runs in `--staged --fast`, and pre-commit runs that (.husky/pre-commit:49). hookStages stops at the `RELATED_FILES=` line (:58). A block placed after that line leaves the timed stage list unchanged, but the hook's hash still moves.
8. **The pre-commit composition test** refuses the strings `npm run test` and `vitest run` (hooks-composition.infra.test.ts:49-52). `npm --prefix mobile run test:ci` matches neither; pre-push uses the same form (pre-push-checks.sh:13).
9. **McBylaws protected paths** (mcbylaws/protected-paths.json `protected`): `.husky/*`, `docs/reports/generated/precommit-budget.json` and `docs/specs/**/124a_step_standard_policy_appendix.md`. None of these is in `layer23`. Not protected: check-lane-close.mjs, rule-lists.mjs, backlog-lane.mjs, gates/generated-docs.mjs, 08, 137, CLAUDE.md.
10. **Which task-484 station failures the phone half would have caught.** Commit file lists are from `git show --name-only`; import lines are from reading the tests.
  - **Caught at commit (pending the jest.mock question in fact 5):**
    - The phone failures of 884ce675b ("FAIL mobile-tests 7 suites / 66 tests", mcreport484 REPORT.md:98).
    - reportScreens.golden imports `@/components/surfaces/SurfaceRenderer` and `@/constants/reportPage` (:18-19). Commit 3 (265e79167) staged ReportBinding.tsx, and commit 5 staged SurfaceRenderer.tsx and reportPage.ts.
    - trackedScreens.golden imports TrackedBinding (:15), which commit 4 (d574dd410) staged.
    - reportScreen.mount requires the `[parcelId]` route (:49), which commit 5 staged.
    - The 1-test failure of e549652e2 (T2 line order): that commit staged the test itself.
  - **NOT caught (all web tests, which this half does not run):**
    - the four failures of 72ec9fa89: non-null-assertion-comment, search-parser-guard, surfaces/report-honest-k2, surfaces/surface-validate pin;
    - site-footer.ui on 8bfca734b (which staged no phone file);
    - admin-report-preview-live (484 s9);
    - mcapp480 s2 (fix-tune and the surfaces tests).
  - **Expected saving:** two station runs of about 15 min each, and the two fix rounds they used, in 484 s7. s7 would still have met the web failures. About half a session; confidence low to medium.

## THE CHANGE

### Item 1: one shared function for the review diff and the coverage set; the card's own task file out of the binding
**Where the rule lives after the change.** check-lane-close.mjs keeps the one copy:
1. Export `launchCommitOf({ ref, laneAssign, file })`, the body of :906. The close (:906) and outcomesCli (:1038) call it.
2. Export `coverageOf({ L, end, launchTask, nowTask, exempt, ownFile })`, the body of :929-937 and :946. It returns `{expected, optional, diffOf}`:
 - `expected` = the paths changed L..end that the launch or current Files line covers, minus the exempt paths, **minus `ownFile`** (the card's own task file, `boardFile ?? mv.f`);
 - `optional` is unchanged (:935), and backlog/ already holds the own file;
 - `diffOf` = the git call at :937, unchanged.

 The close calls it at :929-937; task-470's `at(c)` (:946) calls it with `end = c`.
3. A new CLI mode `check-lane-close.mjs --review-diff <task-N>`, beside `--outcomes` (:1047). It finds the board ref (BOARD_REFS :133), the board copy of the task file (as :890), the lane assignee (board copy, else HEAD copy, the close's order at :899), L by launchCommitOf, and the exempt list from the same board table the close reads (:818-864). It prints `diffOf(expected)` to stdout and writes nothing; the lane redirects it to its diff file. It refuses when L or the expected set is empty, with the close's own wording.
4. backlog-lane.mjs:193: the hand-built `git -c core.quotepath=false diff ... $(git log ... -S@lane-...) ...` becomes `node scripts/hooks/check-lane-close.mjs --review-diff <task> > <diff file>`. The rest of the line is unchanged.
5. In the same commit, dated notes (M-246 form) at 08:231 and 137:140: the review diff and the close come from one function, and the card's own task file is a record, not part of the reviewed work.

- **Intention touched and how it is kept.** Spec 08:231 (2) and 137:140: every changed file of the work is reviewed, whole. The brief and the close now use one function, so the review sees exactly what the close demands, launch and current Files lines together. Only the card's own task file leaves, and it stays checked by its own rules: status, round lines, Files line, the launch copy (F8/F11 :902), and the closing-commit staging rule. Another card's file, and any code a lane adds to its Files line, stay demanded (the grounder's two refusal tests below).
- **Copies of a rule:** removes two (the brief's set and outcomesCli's L). Adds none.
- **Sessions it would have saved:** 1 (mcapp480 s7); 2 together with item 2 (s6). The grounder's table: HIGH.

### Item 2: the grounder file's verdict lines checked when written
- outcomesCli (:1021-1046) also calls the existing `grounderErrors` (:352) with:
- `g`; the lensFiles it already reads;
- `findings: [...findingsIn(lensFiles), ...seatFindings(seatLines(g, rd), '<lane dir>/')]`, the composition the close uses at :640;
- `laneName` = the folder's basename; `assignees` from the HEAD copy of the task file named by TASK; `id` = task-N;
- `readRepo` = the close's own index-then-HEAD reader, lifted from inside check() (:881) to module level so both call one function.
- Its errors join `all` (:1043). No severity NOTE.
- **Intention touched and how it is kept.** Spec 08 §7 rule 4 and the close's verdict-line form (header :33-37). The same function runs earlier; the close is unchanged.
- **Copies of a rule:** none. This retires the scratch copy grounder-lines-check.mjs.
- **Sessions it would have saved:** 1 (mcapp480 s8); it shortens s6. HIGH.

### Item 3: phone tests at commit when phone files are staged (phone half only)
.husky/pre-commit gets a block after the `RELATED_FILES=` line (inside the staged-dependent tail, so hookStages :58 is unchanged), after the web related run:

```sh
STAGED_MOBILE="$(git diff --cached --name-only --diff-filter=ACMR | grep -E '^mobile/' || true)" && \
if [ -n "$STAGED_MOBILE" ]; then
[ -e mobile/node_modules ] || { echo "pre-commit: phone files staged but mobile/node_modules is missing: link it (worktree-link-both-node-modules) and commit again"; exit 1; }
printf '%s\n' "$STAGED_MOBILE" | sed "s#^#$PWD/#" | tr '\n' '\0' | xargs -0 npm --prefix mobile run test:ci -- --coverage=false --silent --passWithNoTests --maxWorkers=4 --findRelatedTests || exit 1
fi
```

- jest's own import graph picks the tests. There is no list of tests in the hook.
- Absolute paths, because of fact 5. `--maxWorkers=4` matches the pre-commit's 4 under R-CQ.
- In the same commit:
- `node scripts/analysis/precommit-budget.mjs --measure`, run with an empty index (precommit-budget.mjs:133), and the new docs/reports/generated/precommit-budget.json committed (fact 7);
- a dated R-AG bullet in 124a (precedent 124a:229);
- a dated sentence in CLAUDE.md item 5 (precedent "Dated 2026-11-24 (task-462 ...)", CLAUDE.md:34), only if Q3 is yes.
- **Intention touched and how it is kept.** R-AG: commit-time checks stay scoped (related only, never the full suite), and the full phone suite still runs at push (pre-push-checks.sh:13). It adds a check and loosens none. R-EC: the budget is re-measured in the same commit.
- **Copies of a rule:** none. Which phone tests run is decided by jest from imports; nothing hand-kept.
- **Cost:** at most the whole phone suite, 7-11 s (fact 6), and only on commits that stage mobile/ files.
- **Sessions it would have saved:** about 0.5 (484 s7: two station runs and two fix rounds). See fact 10 for what it does NOT catch. Confidence low to medium.

### Item 4: the rule-lists page stops going stale on every spec edit
**Change in rule-lists.mjs renderPage:**
- Drop the characters column: the header at :562, the cell at :571, the `chars` sum and the total cell at :573. The `c` computation goes, but listBlocks is still called, so a missing file or section still throws.
- Keep the list, document, selection and parts columns.
- The sentence at :556 becomes: "Parts are the lens-input files for one list at a material of 30,000 characters. A missing document or section stops the page (page --check fails naming it); a list whose part count changes shows here as a changed row."
- gates/generated-docs.mjs:53 note: "with sizes and part counts" becomes "with part counts".
- The page is regenerated in the same commit.

**What the page can no longer detect:** a list document that grows or shrinks inside its kept sections without changing its part count.

**What still detects that:**
- (a) listBlocks throws on a missing file or section heading (rule-lists.mjs:102, :106), so `page --check` and every lens-input fail;
- (b) a spec edit on a card's Files line is in the review diff, and the close demands it in a chunk (137:140);
- (c) the close's whole-list recompute refuses committed inputs whose list parts differ from the list as it is now (check-lane-close.mjs:430);
- (d) a change large enough to move a part count still changes the page.

- **Intention touched and how it is kept.** Gate J (generated-docs.mjs): the page stays generated and `--check`ed. The page's purpose: it still shows what each kind of work receives and in how many parts; a missing document still refuses. Only the "shrunken" half becomes coarser (Q1).
- **Copies of a rule:** none; it removes a column.
- **Sessions it would have saved:** 1 (mcauth476 s2), plus parts of 486 s1 and 480 s2 (SECOND-LOOK §5). Medium.

## TESTS FIRST
Write these and run them on the launch commit. RED = must fail there. Guard = green there and green after. Save red-*.out and green-*.out in the lane folder under docs/reports/lanes/.

**src/tests/backlog/rule-lists.logic.test.ts** (describe V2.LIST, :476)
- P1 RED: in the fixture of :488, appending "one more rule line" to a list document leaves `page --check` at exit 0. The :499-502 expectation is rewritten.
- P2 guard: deleting a whole-file list document → `page --check` exits non-zero, stderr contains "is missing".
- P3 guard: removing a listed section heading → non-zero, stderr names the list.
- P4 guard: a hand edit of the page → exit 1 naming rule-lists-by-kind.md.
- P5 guard: a table change (a list added to the kind) → exit 1.
- P6 RED: the real page has no "characters" header, and rows match `| <id> | <doc> | <selection> | <parts> |`. The :482 regex is rewritten.
- Guard: the real page `--check` passes and the gate J lines (:477-486) stay.

**src/tests/backlog/check-lane-close.logic.test.ts** (describe V2.WHOLE, :470)
- W1 RED: `--review-diff task-N` on the default scenario prints exactly the material that :125 builds by hand.
- W2 RED: the Files line widened after launch to docs/reports/generated/rule-lists-by-kind.md (a page regenerated in range) → `--review-diff` includes it, and the close is clean on inputs made from it (card AC #1).
- W3 RED: the lane's Files line names its own task file; a round-line commit after the inputs changes that file → the close is clean, and the file is absent from `--review-diff`.
- W4 guard (the grounder's first refusal test): the Files line names ANOTHER task's file, changed in range; inputs without it → refused "in no chunk".
- W5 guard (the grounder's second refusal test): the lane widens its Files line after launch to a code file and changes it; inputs without it → refused "in no chunk", and `--review-diff` includes it.
- W6 guard: `--review-diff` with no launch commit refuses with the close's wording and exits 1.
- O1 RED: `--outcomes` on a lane whose GROUNDER.md quote is not on its cited line → prints the close's line "finding <id>: the quote is not on <file>:<line>", exit 1.
- O2 RED: a cited line that occurs more than 3 times → refused.
- O3 RED: a verdict citing docs/reports/lanes/... → refused.
- O4 guard (no copy): on the same fixture, the `--outcomes` refusal line equals the close's refusal line byte for byte.
- Guards: :698 (control: "checked 1 ids", exit 0), :797 (an unparsed verdict is refused), :501 (closing-commit paths), and the whole V2.WHOLE fix-round describe (:524+).

**src/tests/backlog/backlog-lane.logic.test.ts**
- L1 RED: the brief names `node scripts/hooks/check-lane-close.mjs --review-diff <task>` and no longer holds `-S@lane-`. The pins near :322 and :326 are kept or updated only where the diff wording moves.

**src/tests/hooks-composition.infra.test.ts**
- H1 RED: pre-commit sets `STAGED_MOBILE` from `git diff --cached --name-only --diff-filter=ACMR` filtered `^mobile/`, AFTER the `RELATED_FILES=` line.
- H2 RED: it runs `npm --prefix mobile run test:ci -- --coverage=false --silent --passWithNoTests --maxWorkers=4 --findRelatedTests` on `$PWD/`-prefixed paths through `tr '\n' '\0' | xargs -0`.
- H3 RED: it refuses with a line naming mobile/node_modules when the link is missing.
- H4 RED: a copy of the hook with the block stripped is caught (the :239 pattern).
- Guards:
- invokesFullSuite is false;
- `budget.hookStages(PRE_COMMIT)` equals the committed evidence's stage list (:406-411);
- the live budget check passes after the re-measure (:400-404);
- the related-run pins (:86-139);
- J2 (:224-242);
- `sh -n .husky/pre-commit` exits 0 (new guard).

**Behaviour proof** (lane evidence, not a test file): run the exact jest command by hand on `$PWD/mobile/src/components/surfaces/ReportBinding.tsx`. Record the suites it selects and the time; reportScreens.golden is expected. Run it once more on a phone file with no tests: exit 0 (passWithNoTests).

## COMMITS IN ORDER (two build sessions at most)
0. **Launch** (orchestrator, board): task-483 RUNNING, the lane assignee, the Files line below, GROUNDER-PLAN.md.
1. **Session 1, commit 1 (small): item 4.** rule-lists.mjs renderPage, generated-docs.mjs note, the page regenerated (`rule-lists.mjs page --write`), the rule-lists tests. It goes first so that the spec notes of the later commits no longer move the page.
2. **Session 1, commit 2 (large): item 1.** check-lane-close.mjs (the two exports, `--review-diff`, the close calls), backlog-lane.mjs:193, the close and lane tests, the dated notes at 08:231 and 137:140. **Station run on this tip** (`station.sh suite`).
3. **Session 2, commit 3 (small): item 2.** outcomesCli and the module-level readRepo, with the O tests.
4. **Session 2, commit 4 (small): item 5a and 5b only (item 3 is held and not built).** The 137 note, the three practice lines in the brief and test L2. **Station run on this tip.** Item 3 and tests H1 to H4 are NOT made.
5. **Review round 1 inputs**, made with `check-lane-close.mjs --review-diff task-483` (the new command proves itself). Then the separate grounder (`--outcomes` now reports citation faults first). Then the "Review round 1" line.
6. **One closing commit:** BUILT, the final summary, the lane report. Records only, no protected path (self-edit rule :857).

- **Every work commit:** trailer `Task: task-483`, and the task file in the same diff (G3 hook). The ruling is cited as `Operator-Ruling: RR-0680 (...)`.
- **Regenerated:** rule-lists-by-kind.md (commit 1) (commit 1). precommit-budget.json is not regenerated (item 3 is held).

## FILE-LIST CHECK
Files: scripts/analysis/rule-lists.mjs, scripts/analysis/gates/generated-docs.mjs, docs/reports/generated/rule-lists-by-kind.md, scripts/hooks/check-lane-close.mjs, scripts/analysis/backlog-lane.mjs, src/tests/backlog/rule-lists.logic.test.ts, src/tests/backlog/check-lane-close.logic.test.ts, src/tests/backlog/backlog-lane.logic.test.ts, docs/specs/00-architecture/08_agents.md, docs/specs/00-architecture/137_mcqueue.md

- CLAUDE.md comes off the line if Q3 is no.
- Whether every path resolves to a rule-table row: UNVERIFIED. The plan gate's `rule-lists.mjs resolve` will say.

## WHAT COULD LOCK THE REPO OUT FOR THE FOUR LIVE LANES, AND HOW IT IS AVOIDED
- **The hook edit without a re-measure** would refuse EVERY later commit through check #52. Avoided: the re-measure is in the same commit (commit 4), and the live budget guard test runs before it.
- **A syntax fault in .husky/pre-commit.** Each worktree runs its own checkout's hooks (core.hooksPath `.husky`), so it would hit each lane only after it merges the board. Avoided: the `sh -n` guard. The block does nothing unless mobile/ is staged; the board auto-commit stages only backlog/.
- **Missing mobile/node_modules** refuses phone commits only. The station already demands the link (station.sh:32).
- **check-lane-close.mjs runs in commit-msg on EVERY commit** (.husky/commit-msg:7). A load error would refuse everything. Avoided: the test files import it; the lane's own commits 3 and 4 (item 2; items 5a and 5b) pass through the real hooks before any fold; the refactor of commit 2 is guarded by the whole existing V2.WHOLE suite.
- **Running lanes keep their launch brief and their inputs.** The own-file change only narrows `expected`. An old input that still holds its task file is compared exactly as today (backlog/ is optional at :935), so no new refusal can appear.
- **The page after a lane merges the board.** If the page conflicts, regenerate it with `page --write` (it is generated).

## PUSH
The push asks the operator at the McBylaws prompt (R-KP), because commit 4 holds `.husky/pre-commit`, `docs/reports/generated/precommit-budget.json` and 124a, all in mcbylaws/protected-paths.json `protected`. None is in `layer23`, so there is no McBylaws-Task trailer, prereg or panel at commit (the same facts as task-488's fact 5). No other path on the Files line is protected.

## OPEN QUESTIONS
1. **Q1.** May the rule-lists page drop its characters column, so that a document that grows or shrinks inside its sections, without changing its part count, no longer shows on the page? Recommend YES.
 - Grounds: the page went stale in 11 commits since 2026-11-26 and cost mcauth476 s2.
 - A missing file or section still stops the page (rule-lists.mjs:102, :106).
 - Spec edits are reviewed in the diff (137:140), and committed lens inputs are re-checked against the current list (check-lane-close.mjs:430).
2. **Q2.** Should the commit run the WHOLE phone suite when phone files are staged, rather than only the related tests? Recommend YES.
 - It costs 7-11 s (station logs; jest "Time: 5.717 s").
 - It does not depend on jest finding imports: reportScreens.golden reads generated JSON with fs (reportScreens.golden.test.ts:24, :338), and whether `jest.mock` counts as an import is UNVERIFIED.
 - The change is one edit: drop `--findRelatedTests` and the paths.
3. **Q3.** May commit 4 add one dated sentence to CLAUDE.md item 5 naming the phone tests at commit? Recommend YES.
 - CLAUDE.md item 5 states the pre-commit composition.
 - The same-commit rule (00_engineering_standards.md:465) asks every cited document to move with the change.
 - Precedent: CLAUDE.md:34 "Dated 2026-11-24 (task-462, RR-0462)".
Plan review round 1: 23 folded, 0 task, 0 ruling, 0 wontfix, 3 pile; grounder docs/reports/reviews/task-483/GROUNDER-PLAN.md; triage docs/reports/reviews/task-483/TRIAGE-PLAN.md
plan-error-paths#1 MED folded a deleted or moved-o
integration#1 HIGH folded the lane does not co
integration#3 MED folded pins at :318, :319 a
integration#4 MED folded one new RED assertio
integration#5 MED folded says so openly as a 
integration#6 MED folded a deleted or moved-o
regression#1 HIGH folded current Files line f
regression#2 MED folded Description, Accepta
regression#5 MED folded outside the timed st
regression#9 MED folded by the operator's ru
reality-check#1 HIGH folded so a failing related
reality-check#2 HIGH folded is put to the operat
reality-check#3 MED folded one new RED assertio
reality-check#4 MED folded pins at :318, :319 a
reality-check#7 MED folded a fixed 5-14 s step
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-12-01 operator ruling RR-0672 (verbatim: "1 yes as long as these dont circumvent the interntion of the rules") and RR-0671 ("Move it to right after task 488"): this card runs right after task-488 and gains eight measured improvements (measurement: ~/Buildo-scratch/lanes-20261201/PROCESS-MEASUREMENT-20261201.md). (1) a station pass carries over when only records files changed since the passed commit [needs a ruling when planned]; (2) every later review round, plan and output, is given the earlier rejected findings with the grounder's evidence (scripts/lib/review-template.js CONTEXT_SECTIONS; scripts/analysis/backlog-brief.mjs Prior reviews); (3) a later round reviews only what changed since the last round [needs a ruling when planned]; (4) a plan-time preflight: from the Files line, print the generated files that will move and what the gates will require (trailers, preregs, panel, loop and ledger records, commit order, which ids a message may name); (5) a resolver for the card-file conflict on board merges and one owner per card file after launch; (6) the grounder file checked for citation format and a leading severity word when written, and a dry-run mode on check-lane-close; the card's own file out of the review binding; (7) the scheduled board commit (scripts/board/board-commit.zsh) pauses during a fold; (8) BOARD-STATUS built from the working board. Condition from the operator: the plan states, for each item, which rule's intention it keeps and how; none may circumvent a rule. Also carried from 2026-12-01: the plan's Files list kept in two places; the decision-record requirement; whether the citation gate may accept a commit naming a row it adds itself (an operator question).

2026-12-02 taken on the board at lane launch (lane mctool483, worktree /Users/brettpreston_macmini/Buildo-wt-mctool483, branch wf2/mctool483), RR-0240

2026-12-02 session 1 commit 1 (item 4, RR-0680, plan Q1): the rule-lists page drops its characters column; the bare listBlocks call stays outside the try, so a missing document or section still stops page --check; tests P1 to P6 in src/tests/backlog/rule-lists.logic.test.ts written first (P1, P6 red on the parent).

2026-12-02 session 1 commit 2 (item 1, RR-0680; folds F4, F5, F8): check-lane-close.mjs exports launchCommitOf and coverageOf, used by the close, task-470's at(c), outcomesCli and the new --review-diff <task-N> mode (L and the lane from the board copy, the current Files line from the lane's own HEAD copy, the exempt list from the board table, the card's own task file out of the binding by the task-number pattern); the lane brief gives that one command; dated notes at Spec 08 (whole-change rule) and Spec 137 (close rule). Tests W1 to W6 and L1 written first.

Session 2 (2026-12-02): station PASS on 7057a0760 after the phone link fix (~/Buildo-scratch/push-station/pass/7057a0760a9807b23f3a66274c10a17d363864e8.pass). Commit 3, item 2: tests O1 to O4 (check-lane-close.logic.test.ts) red first, then --outcomes calls grounderErrors with the close's composition and the module-level readRepo.

Session 2: commit 3 9d64090a5 (item 2; red O1-O4, green 373 passed). Commit 4 (item 5): tests L2 (backlog-lane.logic.test.ts) and the fold F6 assertions on both lens-input refusal paths (rule-lists.logic.test.ts) red first; then the Spec 137 practices note (5a), the brief's three practice lines (5b), the Spec 08 large-review-file note and the two refusal tails worded per fold F9 (5c).

Round 1 output review inputs (records commit): diff by check-lane-close.mjs --review-diff task-483 on 28e5c9a44 (the card's own task file is not in it, as item 1 intends); context docs/reports/reviews/task-483/context-r3.md; lens-input at the default size, one part; out-code-review-p1.txt sha256:bbdc72edbcde findings:7 (MED 1, LOW 5, NIT 1). Station PASS on 28e5c9a44. Grounder owed.

Session 3 (review round 1 fix, grounder Heron-Rule-V2): FIX-LIST items 1-3. --outcomes reads the assignees from the card's HEAD copy, else the index copy, else refuses naming the unread list (#1 MED, L1); --review-diff reads the current Files line from the HEAD copy, else the index copy, else refuses (#3 LOW, L2); the two dropped spaces restored (#7 NIT). Tests O5, O6, R1, R2 red first (red-c5.out). Round 2 owed (non-test code changed).

Session 4: round 1 records committed (GROUNDER.md re-issued against 9d4ba2803, TRIAGE.md, --outcomes clean, Review round 1 line in Final Summary). Round 2 output review inputs (records commit): diff by check-lane-close.mjs --review-diff task-483 on 0a3e5a669, 107,395 characters, 10 Files-line paths; context docs/reports/reviews/task-483/context-r4.md; lens-input at the default size, two chunks (p1: 9 files, p2: src/tests/backlog/rule-lists.logic.test.ts); out-code-review-p1.txt sha256:91cf9da9d741 findings:4 (MED 1, LOW 3); out-code-review-p2.txt sha256:cebe98aaea2d findings:0. Grounder owed (round 2).

DATED NOTE 2026-12-02 (board record by the orchestrator): the rule-list row loop-and-red-evidence-records, approved by the operator in RR-0666 item 2 and first written in lane mcreport486 (f5dab2670, unfolded), is placed on the board now with the same text, because task-484's close was refused for two red-evidence paths matched by no row. No exempt path is added; the row has no lists.

CORRECTION 2026-12-02 (orchestrator): the note above is void. The row was NOT placed on the board: the commit was refused (check-task-files: scripts/analysis/rule-lists.json is outside the Files line of task-483) and the edit was taken back. The row stays in lane mcreport486 until that lane folds.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Review round 1: 3 fixed, 0 task, 0 ruling, 3 wontfix, 0 pile; grounder docs/reports/lanes/2026-12-02/mctool483/GROUNDER.md; triage docs/reports/lanes/2026-12-02/mctool483/TRIAGE.md

out-code-review-p1#1 MED fixed 9d4ba28

Review round 2: 0 fixed, 0 task, 0 ruling, 1 wontfix, 0 pile; grounder docs/reports/lanes/2026-12-02/mctool483/GROUNDER.md; triage docs/reports/lanes/2026-12-02/mctool483/TRIAGE.md

Landed on wf2/mctool483: 66907a21e item 4 (the rule-lists page drops its characters column, so a spec edit no longer moves it); 7057a0760 item 1 (one shared function, launchCommitOf and coverageOf, for the review diff and the close's coverage set; check-lane-close.mjs --review-diff task-N; the card's own task file out of the binding); 9d64090a5 item 2 (--outcomes runs the close's own grounder check, so a verdict line is checked when the grounder file is written); 28e5c9a44 item 5 (the three lane practices and the large-review-file handling in Spec 137, Spec 08, the brief and the two refusal texts); 9d4ba2803 review round 1 fix (#1 MED, #3, #7). Each test was red first and green through the real hooks (red-c1..c5.out, green-c1..c5.out in docs/reports/lanes/2026-12-02/mctool483). Station PASS on 7057a0760, 28e5c9a44 and 9d4ba2803 (~/Buildo-scratch/push-station/pass/<sha>.pass). Acceptance criterion 1 is proven by the two review rounds: the diff made by --review-diff holds docs/reports/generated/rule-lists-by-kind.md, regenerated by 66907a21e, and the close check accepts the chunks as the whole task range. Review round 2 (grounder Heron-Rule-V2): 4 findings, 1 CONFIRMED LOW wontfix, 3 REJECTED; no code change, no round 3.

Item 3, the phone tests at commit, was held by the orchestrator's recorded decision because it needs four paths off the Files line and a ruling on the commit-time budget cap; it goes to its own card. Acceptance criterion 2 stays open, so the card closes at BUILT, not DONE.

Principles served: standardization (one shared function for the review diff and the close), observability (verdict lines checked when written), understandability (practices and refusal texts written down), keep it simple (no new tool; the rule-lists page loses a column).
<!-- SECTION:FINAL_SUMMARY:END -->
