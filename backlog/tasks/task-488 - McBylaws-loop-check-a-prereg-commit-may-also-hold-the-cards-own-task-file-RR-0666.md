---
id: TASK-488
title: >-
  McBylaws loop check: a prereg commit may also hold the card's own task file
  (RR-0666)
status: BUILT
assignee:
  - '@lane-mctool488'
created_date: '2026-12-01T17:35:00Z'
updated_date: '2026-12-01T20:57:00Z'
labels:
  - McFixV2
milestone: m-1
dependencies: []
references:
  - docs/reports/reviews/task-488/GROUNDER-PLAN.md
  - docs/reports/reviews/task-488/TRIAGE-PLAN.md
  - docs/reports/reviews/task-488/seat-integration-1.md
  - docs/reports/reviews/task-488/seat-regression-1.md
  - docs/reports/reviews/task-488/seat-reality-check-1.md
  - compliance:agents-s5-1to3 docs/specs/00-architecture/08_agents.md
  - compliance:agents-s7-s11 docs/specs/00-architecture/08_agents.md
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - compliance:inc-S backlog/docs/increments/doc-2 - Increment-S-requirements.md
  - compliance:ms-S backlog/milestones/m-1 - increment-1·b-search-[s].md
  - docs/reports/lanes/2026-12-01/mctool488/REPORT.md
  - docs/reports/lanes/2026-12-01/mctool488/GROUNDER.md
  - docs/reports/lanes/2026-12-01/mctool488/TRIAGE.md
type: fix
ordinal: 182210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The loop check's prereg-alone test (scripts/analysis/mcbylaws-loop/loop-prereg.mjs:96-97 and loop-door-authority.mjs:190-191) refuses every prereg commit made since the task-trailer hook (check-backlog-task.mjs, 3002ef51c) required the task file beside any scripts/ path. Operator ruling RR-0666 (backlog/decisions/decision-341): the loop check accepts a prereg commit that also holds the card's own task file, and nothing else; the trailer hook stays strict. Tests first. Blocks task-486's engine commit E1 at push.

Files: scripts/analysis/mcbylaws-loop/loop-task-file.mjs, scripts/analysis/mcbylaws-loop/loop-prereg.mjs, scripts/analysis/mcbylaws-loop/loop-door-authority.mjs, scripts/analysis/mcbylaws-loop/loop-door-git.mjs, src/tests/mcbylaws-loop-prereg.logic.test.ts, src/tests/mcbylaws-loop-door-authority.logic.test.ts, src/tests/mcbylaws-loop-door-git.logic.test.ts, docs/specs/01-pipeline/69a_mcbylaw_register.md, docs/specs/01-pipeline/124a_step_standard_policy_appendix.md, .cursor/MCBYLAWS-QUEUE.md
<!-- SECTION:DESCRIPTION:END -->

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
- [ ] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [x] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
## READ FIRST: what is void (plan review round 1, grounder Flint-Rule-K1)
The round 1 folds at the end of this plan override the text above them. Void in the body:
- THE CHANGE: the two bullets saying the hook's regex and task-file test are "moved here (not copied)"; Edits item 1 (check-backlog-task.mjs imports from the module). The hook scripts are NOT edited; the module holds its own copy and a parity test pins the copies equal (fold F1, F2).
- "the 4 script edits" is now 3; scripts/hooks/check-backlog-task.mjs is off the Files line.
- FACTS 1: "That copy is out of scope and is not touched" now reads: pinned by the parity test, not edited.
- The paragraph "Known limit to state in the code: gitTemp does not set core.quotepath=false ..." is void: the flag is added (fold F3).
- The orchestrator note that a future hook edit would prompt the operator at push is void.
- "Must stay green, unchanged" for the hook tests stands, and now also proves the hooks are untouched.

# PLAN-488-v1

Scope: the loop check's prereg-alone test lets a prereg's first commit also hold the card's own task file, and nothing else. Everything was read-only. Line numbers are at board HEAD 3364f6bac.

## RULES QUOTED
- **RR-0666** (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3414; backlog/decisions/decision-341): "the loop check accepts a pre-registration commit that also holds the card's own task file, and nothing else. That keeps \"the pre-registration is committed before the work\" intact and leaves the trailer hook strict. It is a tool change, ... on its own small card with tests first."
- **G3 hook** (scripts/hooks/check-backlog-task.mjs:2-3): a commit that changes code "must carry a `Task: task-N` trailer ... and that task or draft file must be in the same diff".
- **M-246** (69a:409): "a note appended to the row's status cell: it is dated, names its source, and keeps the prior status text as its prefix. It changes no line count, so no later line citation moves."
- **R-MC clause (4)** (124a:1049): "The prereg was committed once, alone, strictly before every change to each path it lists, and its content is the same at the tip as at its first commit".
- **R-KP** (124a:1033): "protected paths are listed in mcbylaws/protected-paths.json ... and the operator approves a one-screen summary of their changes".
- **Engineering standards** (00_engineering_standards.md:465): "A behavior-changing ruling updates ALL cited specs + runbooks in the SAME commit".
- **Card DoD #8** (124a:992, R-IZ): "no change adds a tool, field or rule its card or ruling did not name".

## FACTS FOUND
1. **How G3 finds the task file.** The hook has no exported function; the logic is inline:
   - check-backlog-task.mjs:25 `/^Task:\s*((?:task|draft)-\d+)\s*$/im` (the first match, lowercased at :27);
   - :28-29 the file matches when `f.toLowerCase().startsWith(\`${dir}${id} -\`) || f.toLowerCase() === \`${dir}${id}.md\``, with `dir` being backlog/tasks/ or backlog/drafts/.
   - The same lines are copied in check-task-files.mjs:51-55. That copy is out of scope and is not touched.
   - The hook ends with `process.exitCode = check(...)` at top level (:34), so importing it would run it.
2. **The two refusals.**
   - loop-prereg.mjs:96-97 `files.length !== 1 || files[0] !== preregFile` gives `prereg_commit_not_alone`. Its input comes from gitPreregHistory (:121-136), which reads no commit message.
   - loop-door-authority.mjs:190-191 is the same test (`oracle_door_prereg_not_alone`). Its input comes from loop-door-git.mjs preregHistory (:68-78), which reads no message either.
   - Callers: loop-gate-eval.mjs:209-210 (push and CI only), loop-gate-context.mjs:545, 652, 709, and loop-oracle-door.mjs:207. The history is held in memory and never written into a record.
3. **Evidence.** Commit 6f6fbc077 holds the task-486 file plus prereg-MB-113-1.json, with trailer `Task: task-486`. The probe ~/Buildo-scratch/lanes-20261201/mcreport486/s3/probe-alone.out gives `["prereg_commit_not_alone"]` for preregs -1, -2 and -3. `git show --name-only` sorts `backlog/` before `scripts/`, so the prereg is NOT files[0]: the new test must not depend on order.
4. **These checks already tolerate the task file. No change needed:**
   - cite-arms.mjs:183-187: the paths are filtered to layer23 before solePrereg (:104-110) is asked. backlog/** is not in `layer23` (mcbylaws/protected-paths.json).
   - panel.mjs:91 and :42-46 (isSolePrereg): same filter.
   - loop-oracle.mjs:143-146 preregOnly drops paths that classify to null. makeClassifier (:98-106) returns null for backlog paths.
   - loop-gate-context.mjs:400-418 preregCommittedAlone uses preregOnly.
   - Session 3 shows commits A, 0 and B got GATE OK through these arms (REPORT.md:3).
5. **What judges a commit to these files.**
   - scripts/analysis/mcbylaws-loop/**, 69a, 124a and .cursor/MCBYLAWS-QUEUE.md are in McBylaws `protected`, but none is in `layer23`.
   - So the commit-time hold, cite and panel arms do nothing (hold.mjs:35, cite-arms.mjs:184, panel.mjs:91). There is no McBylaws-Task trailer, prereg or panel record, and no MB queue row is needed.
   - The push asks the operator at the terminal (gate.mjs:568-584, R-KP).
   - The loop gate does not judge these files: no glob in loop-oracle.mjs:24-53 matches them, and no test name starts with `bylaw` (the src/tests/**/bylaw* glob).
6. **What a 69a note moves.** Rows are parsed in bylaw-register.mjs:147-189:
   - `notes` counts only separate `| |` rows (:159);
   - the status is the first keyword and the first date in the last cell (:133-140);
   - the family is the first clause in the rule cell.
   - So a note appended inside the M-321 status cell after "RULED 2026-10-22 ...; build OWED" leaves the keyword, date, OWED flag, headline and family unchanged. The rule map (bylaw-rule-map.json:5480-5488 stores id, status and anchor) and the Spec 133 handbook do not change.
   - table_version is a hash over scripts/seeds/bylaw and scripts/analysis/bylaw only (docs/reference/bylaw-layer2-input.json `$comment`), so it does not move. G-STOR is not touched.
   - A separate `| |` row would change the handbook's "+N dated notes" and shift line citations, so do not use it.
   - Today's table_version move came from something under scripts/analysis/bylaw (UNVERIFIED which file); nothing here touches that tree.
7. **124a.** The step rule map scripts/steps/_schema/rule-map.json is hand-kept ("Status lives here, not in byte-frozen register prose") and holds R-MC's headline only (:7607-7618), so it does not change. R-LZ, R-MA and R-MC already carry in-cell "Dated note" text (1030-1060).
8. **spec-split hashed blocks.** M19 covers 69a lines 37-131 and M36 covers 124a lines 935-947. Neither holds M-321 (69a:465) or R-LZ/R-MA/R-MC (124a:1046, 1047, 1049). 69a and 124a have no size budget (122_split_manifest.json `budgets`).
9. **Other "committed alone" text.** It is stated at .cursor/MCBYLAWS-QUEUE.md:109 (Process 2) and :232 (stage 6 row), and at 124a:1046 (R-LZ), :1047 (R-MA) and :1049 (R-MC).
   - The M-321 row text has no "alone". The rule only comes from loop-prereg.mjs:1, which cites M-321 for it.
   - Spec 137 and Spec 08: grep found no prereg-alone text.
   - Queue lines :405, :410, :474 and :648 are history records and are not changed.
10. **Security lens.** rule-lists.mjs:193 SEC_WORDS `auth(?!ored)` matches "loop-door-author**ity**", so lensSet (:194-202) adds the security lens to error-paths and code-review.

## THE CHANGE
**One shared module: `scripts/analysis/mcbylaws-loop/loop-task-file.mjs`.** It is pure and has a SPEC LINK header naming RR-0666 and check-backlog-task.mjs:25-29.
- `trailerTaskId(text)` holds the hook's :25 regex, moved here (not copied). It returns `'task-n'`, `'draft-n'` or null.
- `isTaskFileOf(id, f)` holds the hook's :28-29 test, moved here.
- `soleOrWithOwnTaskFile(files, sole, message)` returns true when:
  - `files` is exactly `[sole]`; or
  - `files` has exactly 2 strings, one is `sole`, `trailerTaskId(message)` starts with `task-`, and the other file passes `isTaskFileOf(id, other)`.
  - It never throws: non-arrays and non-strings return false.
- Why this location: the dir is McBylaws-protected, so a later loosening still needs the operator at push (R-KP). A copy under scripts/hooks would let the loop be loosened without that prompt.
- Draft trailers stay refused, because the ruling says "task file".

**Edits, all in one build commit:**
1. **check-backlog-task.mjs:25-29** imports `trailerTaskId` and `isTaskFileOf` from the module. Behaviour and messages stay byte-identical (`dir` is still computed for the message), so the hook stays strict.
2. **loop-prereg.mjs:97** becomes `if (!soleOrWithOwnTaskFile(first.files, preregFile, first.message)) out.push('prereg_commit_not_alone')`.
   - gitPreregHistory (:126) adds `message: g(['show','-s','--format=%B', sha])` to the FIRST commit only.
   - Header line 1 gains "(or with the card's own task file only, RR-0666)".
3. **loop-door-authority.mjs:191** gets the same call, with `first.message`.
4. **loop-door-git.mjs:72-76**: the first commit adds `message: git(root, [NRO, 'show', '-s', '--format=%B', sha])` and the other commits get `''`.

A missing message means the strict test, exactly as today, so every existing fixture keeps its result.

Known limit to state in the code: gitTemp does not set `core.quotepath=false`, so a non-ASCII task file name comes back quoted and is refused. This fails closed.

## TESTS FIRST
Write these and run them on the parent (the launch commit). The `own task file` cases and the new module/reader cases must be RED. The guard cases are green on the parent and must stay green. Save the outputs as red-*.out and green-*.out in the lane folder under docs/reports/lanes/. Do not use docs/reports/red-evidence/: its rule-list row is approved (RR-0666 (2)) but not yet in rule-lists.json.

**src/tests/mcbylaws-loop-prereg.logic.test.ts**
- New `describe` after :199 (the checkPreregHistory block, :165-200). Use `heir` with an added message, where TASK = `backlog/tasks/task-9 - card.md` and MSG = `prereg\n\nTask: task-9`:
  - T1: `[PREREG, TASK]` + MSG gives `[]`. RED.
  - T2: `[TASK, PREREG]` (git order) gives `[]`. RED.
  - T3: `backlog/tasks/task-9.md` gives `[]`. RED.
  - T4: another card's file (`task-8 - x.md`) gives `['prereg_commit_not_alone']`.
  - T5: prefix trap (`task-90 - x.md`) is refused.
  - T6: own task file + third path is refused.
  - T7: own + other task file is refused.
  - T8: no message or no trailer is refused.
  - T9: draft trailer + backlog/drafts file is refused.
  - T10: `[TASK]` without the prereg is refused.
  - T11: own-task first commit plus a later prereg commit gives exactly `['prereg_edited_after_first_commit']`. This is M-321; the queue cites it as 69a:455 and the row is now at 69a:465.
  - T12: alone is still `[]` (the existing :175-177 stays).
- Twin repos (:209-252, add to `Twin`):
  - `own_task`: commit `[PREREG_REL, 'backlog/tasks/task-9 - card.md']` with message `prereg\n\nTask: task-9`, then the round. Gives `[]`. RED.
  - `other_task`: same, but with the task-8 file. Refused.
  - Also assert that `gitPreregHistory(...).preregCommits[0].message` contains `Task: task-9`. RED.
- New describe for the module:
  - `trailerTaskId('x\n\nTask: TASK-9')` is `'task-9'`;
  - no trailer gives null;
  - `isTaskFileOf` cases for task, draft and the prefix trap.
  - RED, because the module is missing.

**src/tests/mcbylaws-loop-door-authority.logic.test.ts**
- In T2 #8 (:215-226), add: first commit `files [TASK, PREREG]` + message gives `[]`. RED.
- In T2 #7 (:189-213), add: other card's file, third path and no message each give `oracle_door_prereg_not_alone`.
- Also add: own task file plus a differing tip blob contains `oracle_door_prereg_edited` and does NOT contain `_not_alone`.

**src/tests/mcbylaws-loop-door-git.logic.test.ts**
- In T3 #4 (:127-223), add: a prereg committed with its own task file and a `Task:` trailer gives `commits[0].message` holding the trailer. RED.

**Must stay green, unchanged**
- src/tests/backlog/check-backlog-task.logic.test.ts:30-85
- backlog-gates-hardening.logic.test.ts:79, :89
- door-context T5 #6 (:271-278)

Run all of these by name before the commit. The pre-commit `related` run will not pick up the CLI-run hook tests.

## COMMITS IN ORDER
0. **Launch** (backlog only, done by the orchestrator): task-488 RUNNING, the lane assignee, the Files line below. If a separate grounder rules the plan, put GROUNDER-PLAN.md in the launch commit; then no plan-*.txt is needed (check-lane-close.mjs header).
1. **Build commit** (one commit, because the standards at :465 require the spec notes in the SAME commit). It holds the module, the 4 script edits, the 3 test files, the task file note, and the dated notes:
   - 69a M-321: in the **status cell** (M-246).
   - 124a R-MC, plus R-LZ and R-MA (they state "committed alone"): appended at the end of the rule cell, the 124a form.
   - Queue :109 and :232: appended **on the same line**, so no line moves.
   - Note text: "Dated note 2026-12-01 (M-246, prior text kept; task-488; RR-0666, operator verbatim \"Approved - 9 sessions is absurd to close a task approved 1\", MORNING-DECISIONS.md:3414, backlog/decisions/decision-341): the prereg's first commit may also hold the card's own task file (backlog/tasks/task-N, N from the commit's Task: trailer) and nothing else; the trailer hook stays strict."
   - In the note, do not use `#`, a clause number, a status keyword, or "Spec 124 R-x" text, because decision-log, the family/status parse and spec-split arm (iii) read those.
   - Subject: `fix(69a_mcbylaw_register): loop check accepts a prereg commit that also holds the card's own task file (task-488 commit 1)`.
   - Trailers: `Operator-Ruling: RR-0666 (...)` (the precedent is 6f6fbc077) and `Task: task-488`.
2. **Review inputs, round 1** (records only, docs/reports/reviews/task-488/): the lenses that `lensSet` and the brief name, i.e. code-review, error-paths and security, plus the compliance lists: agents-s5-1to3, agents-s7-s11, eng-all, plan-protocol.
3. **Grounder record**, then the "Review round 1" line in the task file, committed before any round 2 inputs.
4. If needed: a fix commit, then round 2 inputs made at the tip, then the grounder.
5. **One closing commit**: BUILT, the final summary, the lane report (with its TASK file), and the last round's line. Records only; no code and no protected path.
6. **Push**: the operator answers y at the McBylaws prompt (R-KP). Then task-486 merges the board and pushes E1.

## FILE-LIST CHECK
Files: scripts/analysis/mcbylaws-loop/loop-task-file.mjs, scripts/analysis/mcbylaws-loop/loop-prereg.mjs, scripts/analysis/mcbylaws-loop/loop-door-authority.mjs, scripts/analysis/mcbylaws-loop/loop-door-git.mjs, src/tests/mcbylaws-loop-prereg.logic.test.ts, src/tests/mcbylaws-loop-door-authority.logic.test.ts, src/tests/mcbylaws-loop-door-git.logic.test.ts, docs/specs/01-pipeline/69a_mcbylaw_register.md, docs/specs/01-pipeline/124a_step_standard_policy_appendix.md, .cursor/MCBYLAWS-QUEUE.md

**Rule-list rows matched**
- `lane-tools` matches scripts/analysis/** and scripts/hooks/** (its `not` only drops prereg-MF).
- `tests` matches src/tests/**.
- `specs-docs` matches docs/specs/**.
- `queue-records` matches `.cursor/*QUEUE*`.
- None of these paths is in rule-lists `protected_paths`, so the self-edit rule does not bite.

**What reads what moves.** No pins or generated files move.
- loop-prereg: importers loop-gate-eval.mjs:16 and loop-gate-context.mjs:745. Tests: -gate-eval, -gate-context, -gate-tip, -realdata, -prereg-join (UNVERIFIED that it reads history).
- loop-door-authority: importers loop-oracle-door.mjs:6 and loop-door-remote.mjs:10. Tests: door-eval, door-context, door-remote, oracle-door.
- loop-door-git: importer loop-gate-context.mjs:652.
- The hook: .husky/commit-msg:5 (unchanged), check-task-files.logic.test.ts:174, hooks-composition.infra.test.ts.
- 69a and 124a, pre-commit checks that should stay clean:
  - generate-bylaw-handbook --check (.husky/pre-commit:40): the rule map and 133 do not change;
  - generate-bylaw-layer2-input --check (:43): table_version does not change;
  - decision-log --check (:41);
  - spec-split-check --check (:45).
- 69a/124a/queue tests that must stay green at the station: mcbylaws-queue*.logic, mcbylaws-promises-*.logic, chat-rulings-register.logic, spec124-register-locks.logic, decision-log.logic, spec-split.infra, v3-label-enforcement.logic. That these tolerate an in-cell note is UNVERIFIED; it is the established form.

## CLOSE (rules for the lane)
1. One build session and one closing session. No third session; if one is needed, stop and report.
2. Each "Review round N" line for N below the last is committed in the task file BEFORE the next round's inputs are made. The last round's line goes in the closing commit.
3. After the last review inputs are committed, no commit touches the task file or any reviewed path until the one closing commit. The inputs must equal git diff at the tip (check-lane-close chunk binding).
4. Grounder cites:
   - never under docs/reports/lanes/;
   - never a line that occurs more than 3 times in its file;
   - never a path with spaces, so never the task file;
   - quotes of 20+ characters, distinct per finding;
   - REJECTED needs a reason of 30+ characters;
   - the grounder is not the lane.
5. The closing commit holds records only: no code, no hook, no spec.
6. No bypassed hooks. Full suite at the station before the push. The operator answers the McBylaws push prompt himself.

Files: scripts/analysis/mcbylaws-loop/loop-task-file.mjs, scripts/analysis/mcbylaws-loop/loop-prereg.mjs, scripts/analysis/mcbylaws-loop/loop-door-authority.mjs, scripts/analysis/mcbylaws-loop/loop-door-git.mjs, src/tests/mcbylaws-loop-prereg.logic.test.ts, src/tests/mcbylaws-loop-door-authority.logic.test.ts, src/tests/mcbylaws-loop-door-git.logic.test.ts, docs/specs/01-pipeline/69a_mcbylaw_register.md, docs/specs/01-pipeline/124a_step_standard_policy_appendix.md, .cursor/MCBYLAWS-QUEUE.md

## OPEN QUESTIONS FOR THE OPERATOR
None.

Notes for the orchestrator, not questions:
- The card's DoD cites 08:462 and 08:490; those lines are now 08:500 and 08:528.
- The helper's home in the McBylaws-protected dir means a future G3 hook edit to those two functions will also prompt the operator at push.

### Critical Files for Implementation
- /Users/brettpreston_macmini/Buildo-wt-board/scripts/analysis/mcbylaws-loop/loop-prereg.mjs
- /Users/brettpreston_macmini/Buildo-wt-board/scripts/analysis/mcbylaws-loop/loop-door-authority.mjs
- /Users/brettpreston_macmini/Buildo-wt-board/scripts/analysis/mcbylaws-loop/loop-door-git.mjs
- (read only, NOT edited; fold F1) scripts/hooks/check-backlog-task.mjs
- /Users/brettpreston_macmini/Buildo-wt-board/src/tests/mcbylaws-loop-prereg.logic.test.ts

## Round 1 folds (plan review round 1; grounder Flint-Rule-K1; these override the body where they differ)
F1 (THE CHANGE, module bullets and Edits item 1; also COMMITS IN ORDER item 1 and FILE-LIST CHECK). The hook scripts are not edited and one parity test pins the three copies equal: check-backlog-task.mjs and check-task-files.mjs stay byte-identical, loop-task-file.mjs holds its own copy of the trailer regex and the task-file test, and no hook imports a file of the McBylaws-protected dir, so a module load error can never block a commit. The module's SPEC LINK header names RR-0666 and check-backlog-task.mjs:25-29 as the source it matches.
Makes void: "`trailerTaskId(text)` holds the hook's :25 regex, moved here (not copied)"; "`isTaskFileOf(id, f)` holds the hook's :28-29 test, moved here"; Edits item 1 ("check-backlog-task.mjs:25-29 imports `trailerTaskId` and `isTaskFileOf` from the module. Behaviour and messages stay byte-identical..."); "the 4 script edits" (now 3); FACTS 1 "That copy is out of scope and is not touched" (now: pinned by the parity test, not edited); the Notes line "a future G3 hook edit to those two functions will also prompt the operator at push"; the Why-this-location line stays (it concerns the loop, not the hook).
Files line change: scripts/hooks/check-backlog-task.mjs is removed from the Files line (it is not edited)

F2 (TESTS FIRST, new describe for the module in src/tests/mcbylaws-loop-prereg.logic.test.ts). Add a parity test that reads loop-task-file.mjs, check-backlog-task.mjs and check-task-files.mjs as text and asserts each holds the same trailer regex source and the same task-file test (the startsWith id-dash or equals id.md form); the module part is RED, the two hook parts are green on the parent and must stay green. The hook tests under "Must stay green" remain as guards that the hooks are untouched.

F3 (THE CHANGE, Edits items 2 and 4; TESTS FIRST twin repos and door-git T3 #4). Add -c core.quotepath=false to the two show --name-only reads (gitPreregHistory in loop-prereg.mjs, and preregHistory in loop-door-git.mjs, placed before the NRO option), as check-backlog-task.mjs:11 does. Add one non-ASCII twin to each of the two tests, with the own task file named like backlog/tasks/task-9 - card·A.md (U+00B7) and the Task: task-9 trailer; it gives [] and is RED on the parent.
Makes void: the paragraph "Known limit to state in the code: gitTemp does not set `core.quotepath=false`, so a non-ASCII task file name comes back quoted and is refused. This fails closed."

F4 (THE CHANGE, module header and test names). The module header states that own means the one backlog/tasks file named by the trailer, and that check-task-files.mjs makes the prereg path appear in that task's Files line at commit time; no test name or note text claims the file belongs to the prereg's card by any other proof. Draft trailers stay a stated refuse-closed limit (as the plan already says).

Plan review round 1: 7 folded, 0 task, 0 ruling, 0 wontfix, 4 pile; grounder docs/reports/reviews/task-488/GROUNDER-PLAN.md; triage docs/reports/reviews/task-488/TRIAGE-PLAN.md
integration#2 MED folded Add -c core.quotepat
regression#1 MED folded Add -c core.quotepat
regression#4 MED folded no hook imports a fi
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-12-01 taken on the board at lane launch (lane mctool488, worktree /Users/brettpreston_macmini/Buildo-wt-mctool488, branch wf2/mctool488), RR-0240

2026-12-01 build session (lane mctool488): tests first. RR-0666 cases added to src/tests/mcbylaws-loop-prereg.logic.test.ts (T1-T12, three twin repos, module and parity describe), src/tests/mcbylaws-loop-door-authority.logic.test.ts (T2 #7 and #8) and src/tests/mcbylaws-loop-door-git.logic.test.ts (T3 #4 (g), ASCII and non-ASCII); proven red on the launch commit by a refused commit attempt (red.out in the lane folder). Build: scripts/analysis/mcbylaws-loop/loop-task-file.mjs (own copy of the G3 parse, hooks not edited, round 1 fold F1), the strict prereg-alone tests in loop-prereg.mjs and loop-door-authority.mjs call it, and both readers read the first commit message with core.quotepath=false (fold F3); dated notes in 69a M-321, 124a R-LZ, R-MA and R-MC, and queue lines 109 and 232.

2026-12-01 closing session (lane mctool488): grounder Slate-Rule-G4 ruled round 1 (8 findings: 7 REJECTED, 1 CONFIRMED LOW out-code-review-p2#1, outcome wontfix with the grounder's reason). DoD evidence: #1 the Description quotes loop-prereg.mjs:96-97 and RR-0666 (decision-341); #2 red.out then green.out; #3 e583bffd4 through the real hooks; #4 related run 153/153 and station PASS e583bffd4; #5 decision-341 and the dated notes in 69a M-321, 124a R-LZ/R-MA/R-MC; #6 e583bffd4 holds the task file and .cursor/MCBYLAWS-QUEUE.md; #8 grounder found no addition outside the card; #10 the close report ends with a STATUS line. Left open: #7 (task is BUILT, not DONE) and #9 (the task names no principles).
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Landed on wf2/mctool488: e583bffd4, the loop check accepts a prereg commit that also holds the card's own task file and nothing else (RR-0666, decision-341); the trailer hooks are not edited and a parity test pins the copies. Red: refused commit attempt on 6a9689040, 14 failed of 153 (red.out in the lane report dir); green: the landed commit, related run 153/153 through the real hooks (green.out); station PASS on e583bffd4 (suite 0 failed of 30198). Output review round 1: grounder Slate-Rule-G4, 7 rejected, 1 confirmed LOW (out-code-review-p2#1, wontfix); no round 2.

Review round 1: 0 fixed, 0 task, 0 ruling, 1 wontfix, 0 pile; grounder docs/reports/lanes/2026-12-01/mctool488/GROUNDER.md; triage docs/reports/lanes/2026-12-01/mctool488/TRIAGE.md
<!-- SECTION:FINAL_SUMMARY:END -->
