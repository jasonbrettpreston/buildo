# Review context for task-483 (no plan id) written 2026-12-02 by backlog-brief.mjs (round 4)

## Task
task-483 TOOLS.LATER Two lane tooling gaps found 2026-11-30: the brief's review diff misses generated files the close check counts; phone-only commits run neither the phone tests nor the web-side locks that read phone files
status: RUNNING · milestone: m-1 · assignee: @lane-mctool483 · labels: McFixV2

## Description
Opened by the operator's ruling RR-0617 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md, verbatim 'Add 2 and 3 to later tooling task not to be run now'). NOT to be run now. Two gaps, each seen on task-479 on 2026-11-30:
(2) The diff command the generated lane brief gives for the output review lists only Files-line paths, while scripts/hooks/check-lane-close.mjs counts every changed path of the task range except its exempt paths. A commit that regenerates docs/reports/generated/rule-lists-by-kind.md therefore closes with the refusal 'changed file(s) of the task range are in no chunk, so the review never saw them', after the review and the grounder have run (one chunk re-made, re-reviewed and re-ruled on task-479).
(3) .husky/pre-commit runs related tests only for staged src/ and scripts/ files, and lint-staged has no mobile entry: a commit of mobile/ files alone runs no phone test and none of the web-side locks that read phone files (src/tests/surfaces/nav-by-route.logic.test.ts). On task-479 three fixes passed their commit hook and failed the push station (the NAV lock, then one phone test).
No design is chosen here; the plan stage decides the smallest change for each.
Files: scripts/analysis/rule-lists.mjs, scripts/analysis/gates/generated-docs.mjs, docs/reports/generated/rule-lists-by-kind.md, scripts/hooks/check-lane-close.mjs, scripts/analysis/backlog-lane.mjs, src/tests/backlog/rule-lists.logic.test.ts, src/tests/backlog/check-lane-close.logic.test.ts, src/tests/backlog/backlog-lane.logic.test.ts, docs/specs/00-architecture/08_agents.md, docs/specs/00-architecture/137_mcqueue.md
2026-12-01 scope (operator rulings RR-0672, RR-0679, RR-0680, RR-0683): the card builds four items and one documentation item (2026-12-01 night: item 3, phone tests at commit, is HELD by the plan review and not built by this lane until the operator answers; see the plan's top block): one shared function for the brief's review diff and the close check, with the card's own task file out of the review binding; the grounder's file checked when written; phone tests at commit when phone files are staged; the rule-lists page no longer changes on every spec edit; and the lane practices and the large-review-file handling written into Spec 137, Spec 08 and the generated brief. The plan holds the detail.

## Acceptance criteria
- #1 The review diff a lane brief gives covers every path the close check counts, proven on a commit that regenerates a generated page
- #2 A commit of phone files alone runs the web-side locks that read phone files and the related phone tests, or is refused with a line naming how to run them

## Implementation Plan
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

#### PLAN-483-v2

Scope: the cut the operator approved in RR-0680, four items only. I read everything; I ran nothing that writes. Line numbers are at board HEAD 7a7df031c.

Left out, as RR-0680 says: cutting inside a file, exempting the register, telling later rounds what was rejected, carrying a station pass over, loosening the citation gate. Also left out: the plan-time page note (item 4 replaces it) and the severity note.

#### RULES QUOTED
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

#### FACTS FOUND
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

#### THE CHANGE

#### Item 1: one shared function for the review diff and the coverage set; the card's own task file out of the binding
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

#### Item 2: the grounder file's verdict lines checked when written
- outcomesCli (:1021-1046) also calls the existing `grounderErrors` (:352) with:
- `g`; the lensFiles it already reads;
- `findings: [...findingsIn(lensFiles), ...seatFindings(seatLines(g, rd), '<lane dir>/')]`, the composition the close uses at :640;
- `laneName` = the folder's basename; `assignees` from the HEAD copy of the task file named by TASK; `id` = task-N;
- `readRepo` = the close's own index-then-HEAD reader, lifted from inside check() (:881) to module level so both call one function.
- Its errors join `all` (:1043). No severity NOTE.
- **Intention touched and how it is kept.** Spec 08 §7 rule 4 and the close's verdict-line form (header :33-37). The same function runs earlier; the close is unchanged.
- **Copies of a rule:** none. This retires the scratch copy grounder-lines-check.mjs.
- **Sessions it would have saved:** 1 (mcapp480 s8); it shortens s6. HIGH.

#### Item 3: phone tests at commit when phone files are staged (phone half only)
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

#### Item 4: the rule-lists page stops going stale on every spec edit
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

#### TESTS FIRST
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

#### COMMITS IN ORDER (two build sessions at most)
0. **Launch** (orchestrator, board): task-483 RUNNING, the lane assignee, the Files line below, GROUNDER-PLAN.md.
1. **Session 1, commit 1 (small): item 4.** rule-lists.mjs renderPage, generated-docs.mjs note, the page regenerated (`rule-lists.mjs page --write`), the rule-lists tests. It goes first so that the spec notes of the later commits no longer move the page.
2. **Session 1, commit 2 (large): item 1.** check-lane-close.mjs (the two exports, `--review-diff`, the close calls), backlog-lane.mjs:193, the close and lane tests, the dated notes at 08:231 and 137:140. **Station run on this tip** (`station.sh suite`).
3. **Session 2, commit 3 (small): item 2.** outcomesCli and the module-level readRepo, with the O tests.
4. **Session 2, commit 4 (small): item 5a and 5b only (item 3 is held and not built).** The 137 note, the three practice lines in the brief and test L2. **Station run on this tip.** Item 3 and tests H1 to H4 are NOT made.
5. **Review round 1 inputs**, made with `check-lane-close.mjs --review-diff task-483` (the new command proves itself). Then the separate grounder (`--outcomes` now reports citation faults first). Then the "Review round 1" line.
6. **One closing commit:** BUILT, the final summary, the lane report. Records only, no protected path (self-edit rule :857).

- **Every work commit:** trailer `Task: task-483`, and the task file in the same diff (G3 hook). The ruling is cited as `Operator-Ruling: RR-0680 (...)`.
- **Regenerated:** rule-lists-by-kind.md (commit 1) (commit 1). precommit-budget.json is not regenerated (item 3 is held).

#### FILE-LIST CHECK
Files: scripts/analysis/rule-lists.mjs, scripts/analysis/gates/generated-docs.mjs, docs/reports/generated/rule-lists-by-kind.md, scripts/hooks/check-lane-close.mjs, scripts/analysis/backlog-lane.mjs, src/tests/backlog/rule-lists.logic.test.ts, src/tests/backlog/check-lane-close.logic.test.ts, src/tests/backlog/backlog-lane.logic.test.ts, docs/specs/00-architecture/08_agents.md, docs/specs/00-architecture/137_mcqueue.md

- CLAUDE.md comes off the line if Q3 is no.
- Whether every path resolves to a rule-table row: UNVERIFIED. The plan gate's `rule-lists.mjs resolve` will say.

#### WHAT COULD LOCK THE REPO OUT FOR THE FOUR LIVE LANES, AND HOW IT IS AVOIDED
- **The hook edit without a re-measure** would refuse EVERY later commit through check #52. Avoided: the re-measure is in the same commit (commit 4), and the live budget guard test runs before it.
- **A syntax fault in .husky/pre-commit.** Each worktree runs its own checkout's hooks (core.hooksPath `.husky`), so it would hit each lane only after it merges the board. Avoided: the `sh -n` guard. The block does nothing unless mobile/ is staged; the board auto-commit stages only backlog/.
- **Missing mobile/node_modules** refuses phone commits only. The station already demands the link (station.sh:32).
- **check-lane-close.mjs runs in commit-msg on EVERY commit** (.husky/commit-msg:7). A load error would refuse everything. Avoided: the test files import it; the lane's own commits 3 and 4 (item 2; items 5a and 5b) pass through the real hooks before any fold; the refactor of commit 2 is guarded by the whole existing V2.WHOLE suite.
- **Running lanes keep their launch brief and their inputs.** The own-file change only narrows `expected`. An old input that still holds its task file is compared exactly as today (backlog/ is optional at :935), so no new refusal can appear.
- **The page after a lane merges the board.** If the page conflicts, regenerate it with `page --write` (it is generated).

#### PUSH
The push asks the operator at the McBylaws prompt (R-KP), because commit 4 holds `.husky/pre-commit`, `docs/reports/generated/precommit-budget.json` and 124a, all in mcbylaws/protected-paths.json `protected`. None is in `layer23`, so there is no McBylaws-Task trailer, prereg or panel at commit (the same facts as task-488's fact 5). No other path on the Files line is protected.

#### OPEN QUESTIONS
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

## Implementation Notes
2026-12-01 operator ruling RR-0672 (verbatim: "1 yes as long as these dont circumvent the interntion of the rules") and RR-0671 ("Move it to right after task 488"): this card runs right after task-488 and gains eight measured improvements (measurement: ~/Buildo-scratch/lanes-20261201/PROCESS-MEASUREMENT-20261201.md). (1) a station pass carries over when only records files changed since the passed commit [needs a ruling when planned]; (2) every later review round, plan and output, is given the earlier rejected findings with the grounder's evidence (scripts/lib/review-template.js CONTEXT_SECTIONS; scripts/analysis/backlog-brief.mjs Prior reviews); (3) a later round reviews only what changed since the last round [needs a ruling when planned]; (4) a plan-time preflight: from the Files line, print the generated files that will move and what the gates will require (trailers, preregs, panel, loop and ledger records, commit order, which ids a message may name); (5) a resolver for the card-file conflict on board merges and one owner per card file after launch; (6) the grounder file checked for citation format and a leading severity word when written, and a dry-run mode on check-lane-close; the card's own file out of the review binding; (7) the scheduled board commit (scripts/board/board-commit.zsh) pauses during a fold; (8) BOARD-STATUS built from the working board. Condition from the operator: the plan states, for each item, which rule's intention it keeps and how; none may circumvent a rule. Also carried from 2026-12-01: the plan's Files list kept in two places; the decision-record requirement; whether the citation gate may accept a commit naming a row it adds itself (an operator question).

2026-12-02 taken on the board at lane launch (lane mctool483, worktree /Users/brettpreston_macmini/Buildo-wt-mctool483, branch wf2/mctool483), RR-0240

2026-12-02 session 1 commit 1 (item 4, RR-0680, plan Q1): the rule-lists page drops its characters column; the bare listBlocks call stays outside the try, so a missing document or section still stops page --check; tests P1 to P6 in src/tests/backlog/rule-lists.logic.test.ts written first (P1, P6 red on the parent).

2026-12-02 session 1 commit 2 (item 1, RR-0680; folds F4, F5, F8): check-lane-close.mjs exports launchCommitOf and coverageOf, used by the close, task-470's at(c), outcomesCli and the new --review-diff <task-N> mode (L and the lane from the board copy, the current Files line from the lane's own HEAD copy, the exempt list from the board table, the card's own task file out of the binding by the task-number pattern); the lane brief gives that one command; dated notes at Spec 08 (whole-change rule) and Spec 137 (close rule). Tests W1 to W6 and L1 written first.

Session 2 (2026-12-02): station PASS on 7057a0760 after the phone link fix (~/Buildo-scratch/push-station/pass/7057a0760a9807b23f3a66274c10a17d363864e8.pass). Commit 3, item 2: tests O1 to O4 (check-lane-close.logic.test.ts) red first, then --outcomes calls grounderErrors with the close's composition and the module-level readRepo.

Session 2: commit 3 9d64090a5 (item 2; red O1-O4, green 373 passed). Commit 4 (item 5): tests L2 (backlog-lane.logic.test.ts) and the fold F6 assertions on both lens-input refusal paths (rule-lists.logic.test.ts) red first; then the Spec 137 practices note (5a), the brief's three practice lines (5b), the Spec 08 large-review-file note and the two refusal tails worded per fold F9 (5c).

Round 1 output review inputs (records commit): diff by check-lane-close.mjs --review-diff task-483 on 28e5c9a44 (the card's own task file is not in it, as item 1 intends); context docs/reports/reviews/task-483/context-r3.md; lens-input at the default size, one part; out-code-review-p1.txt sha256:bbdc72edbcde findings:7 (MED 1, LOW 5, NIT 1). Station PASS on 28e5c9a44. Grounder owed.

Session 3 (review round 1 fix, grounder Heron-Rule-V2): FIX-LIST items 1-3. --outcomes reads the assignees from the card's HEAD copy, else the index copy, else refuses naming the unread list (#1 MED, L1); --review-diff reads the current Files line from the HEAD copy, else the index copy, else refuses (#3 LOW, L2); the two dropped spaces restored (#7 NIT). Tests O5, O6, R1, R2 red first (red-c5.out). Round 2 owed (non-test code changed).

## References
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
- RR-0390 task-430 output review size: option A, one larger review message, tried once — "Let's try A." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1961)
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
- RR-0429 Dated notes are kept short — "Keep notes short." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2202)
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
- RR-0462 Phone checks quick plan approved; a dead card carries only the label dead — "If a task has a dead label it should be the only label" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2392)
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
- RR-0390 task-430 output review size: option A, one larger review message, tried once (names RR-0390) — "Let's try A." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1961)
- RR-0429 Dated notes are kept short (names RR-0429) — "Keep notes short." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2202)
- RR-0462 Phone checks quick plan approved; a dead card carries only the label dead (names RR-0462) — "If a task has a dead label it should be the only label" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2392)
- RR-0550 generated 127 surface reports exempt from the output review (names RR-0550) — "a" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2845)

## Prior reviews and lane reports
### task-483 (this task)
- docs/reports/reviews/task-483/FINDINGS-PLAN.md
- docs/reports/reviews/task-483/FOLD-CHECK.md
- docs/reports/reviews/task-483/GROUNDER-PLAN.md
- docs/reports/reviews/task-483/TRIAGE-PLAN.md
- docs/reports/reviews/task-483/seat-integration-1.md
- docs/reports/reviews/task-483/seat-reality-check-1.md
- docs/reports/reviews/task-483/seat-regression-1.md
- docs/reports/lanes/2026-11-30/BL-MCAPP479/REPORT.md (lane report naming task-483)
- docs/reports/lanes/2026-12-02/mctool483/REPORT.md (lane report naming task-483)

## Dependencies
- (none)
