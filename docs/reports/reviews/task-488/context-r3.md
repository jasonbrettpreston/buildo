# Review context for task-488 (no plan id) written 2026-12-01 by backlog-brief.mjs (round 3)

## Task
task-488 McBylaws loop check: a prereg commit may also hold the card's own task file (RR-0666)
status: RUNNING · milestone: m-1 · assignee: @lane-mctool488 · labels: McFixV2

## Description
The loop check's prereg-alone test (scripts/analysis/mcbylaws-loop/loop-prereg.mjs:96-97 and loop-door-authority.mjs:190-191) refuses every prereg commit made since the task-trailer hook (check-backlog-task.mjs, 3002ef51c) required the task file beside any scripts/ path. Operator ruling RR-0666 (backlog/decisions/decision-341): the loop check accepts a prereg commit that also holds the card's own task file, and nothing else; the trailer hook stays strict. Tests first. Blocks task-486's engine commit E1 at push.

Files: scripts/analysis/mcbylaws-loop/loop-task-file.mjs, scripts/analysis/mcbylaws-loop/loop-prereg.mjs, scripts/analysis/mcbylaws-loop/loop-door-authority.mjs, scripts/analysis/mcbylaws-loop/loop-door-git.mjs, src/tests/mcbylaws-loop-prereg.logic.test.ts, src/tests/mcbylaws-loop-door-authority.logic.test.ts, src/tests/mcbylaws-loop-door-git.logic.test.ts, docs/specs/01-pipeline/69a_mcbylaw_register.md, docs/specs/01-pipeline/124a_step_standard_policy_appendix.md, .cursor/MCBYLAWS-QUEUE.md

## Acceptance criteria

## Implementation Plan
#### READ FIRST: what is void (plan review round 1, grounder Flint-Rule-K1)
The round 1 folds at the end of this plan override the text above them. Void in the body:
- THE CHANGE: the two bullets saying the hook's regex and task-file test are "moved here (not copied)"; Edits item 1 (check-backlog-task.mjs imports from the module). The hook scripts are NOT edited; the module holds its own copy and a parity test pins the copies equal (fold F1, F2).
- "the 4 script edits" is now 3; scripts/hooks/check-backlog-task.mjs is off the Files line.
- FACTS 1: "That copy is out of scope and is not touched" now reads: pinned by the parity test, not edited.
- The paragraph "Known limit to state in the code: gitTemp does not set core.quotepath=false ..." is void: the flag is added (fold F3).
- The orchestrator note that a future hook edit would prompt the operator at push is void.
- "Must stay green, unchanged" for the hook tests stands, and now also proves the hooks are untouched.

#### PLAN-488-v1

Scope: the loop check's prereg-alone test lets a prereg's first commit also hold the card's own task file, and nothing else. Everything was read-only. Line numbers are at board HEAD 3364f6bac.

#### RULES QUOTED
- **RR-0666** (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3414; backlog/decisions/decision-341): "the loop check accepts a pre-registration commit that also holds the card's own task file, and nothing else. That keeps \"the pre-registration is committed before the work\" intact and leaves the trailer hook strict. It is a tool change, ... on its own small card with tests first."
- **G3 hook** (scripts/hooks/check-backlog-task.mjs:2-3): a commit that changes code "must carry a `Task: task-N` trailer ... and that task or draft file must be in the same diff".
- **M-246** (69a:409): "a note appended to the row's status cell: it is dated, names its source, and keeps the prior status text as its prefix. It changes no line count, so no later line citation moves."
- **R-MC clause (4)** (124a:1049): "The prereg was committed once, alone, strictly before every change to each path it lists, and its content is the same at the tip as at its first commit".
- **R-KP** (124a:1033): "protected paths are listed in mcbylaws/protected-paths.json ... and the operator approves a one-screen summary of their changes".
- **Engineering standards** (00_engineering_standards.md:465): "A behavior-changing ruling updates ALL cited specs + runbooks in the SAME commit".
- **Card DoD #8** (124a:992, R-IZ): "no change adds a tool, field or rule its card or ruling did not name".

#### FACTS FOUND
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

#### THE CHANGE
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

#### TESTS FIRST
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

#### COMMITS IN ORDER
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

#### FILE-LIST CHECK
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

#### CLOSE (rules for the lane)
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

#### OPEN QUESTIONS FOR THE OPERATOR
None.

Notes for the orchestrator, not questions:
- The card's DoD cites 08:462 and 08:490; those lines are now 08:500 and 08:528.
- The helper's home in the McBylaws-protected dir means a future G3 hook edit to those two functions will also prompt the operator at push.

#### Critical Files for Implementation
- /Users/brettpreston_macmini/Buildo-wt-board/scripts/analysis/mcbylaws-loop/loop-prereg.mjs
- /Users/brettpreston_macmini/Buildo-wt-board/scripts/analysis/mcbylaws-loop/loop-door-authority.mjs
- /Users/brettpreston_macmini/Buildo-wt-board/scripts/analysis/mcbylaws-loop/loop-door-git.mjs
- (read only, NOT edited; fold F1) scripts/hooks/check-backlog-task.mjs
- /Users/brettpreston_macmini/Buildo-wt-board/src/tests/mcbylaws-loop-prereg.logic.test.ts

#### Round 1 folds (plan review round 1; grounder Flint-Rule-K1; these override the body where they differ)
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

## Implementation Notes
2026-12-01 taken on the board at lane launch (lane mctool488, worktree /Users/brettpreston_macmini/Buildo-wt-mctool488, branch wf2/mctool488), RR-0240

2026-12-01 build session (lane mctool488): tests first. RR-0666 cases added to src/tests/mcbylaws-loop-prereg.logic.test.ts (T1-T12, three twin repos, module and parity describe), src/tests/mcbylaws-loop-door-authority.logic.test.ts (T2 #7 and #8) and src/tests/mcbylaws-loop-door-git.logic.test.ts (T3 #4 (g), ASCII and non-ASCII); proven red on the launch commit by a refused commit attempt (red.out in the lane folder). Build: scripts/analysis/mcbylaws-loop/loop-task-file.mjs (own copy of the G3 parse, hooks not edited, round 1 fold F1), the strict prereg-alone tests in loop-prereg.mjs and loop-door-authority.mjs call it, and both readers read the first commit message with core.quotepath=false (fold F3); dated notes in 69a M-321, 124a R-LZ, R-MA and R-MC, and queue lines 109 and 232.

## References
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
- RR-0550 generated 127 surface reports exempt from the output review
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
- RR-0666 loop check accepts prereg plus the card task file; rule-list row for loop records — "the loop check accepts a pre-registration commit that also holds the card" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3414)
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
- RR-0666 loop check accepts prereg plus the card task file; rule-list row for loop records (names RR-0666) — "the loop check accepts a pre-registration commit that also holds the card" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3414)

## Prior reviews and lane reports
### task-488 (this task)
- docs/reports/reviews/task-488/FINDINGS-PLAN.md
- docs/reports/reviews/task-488/FOLD-CHECK.md
- docs/reports/reviews/task-488/GROUNDER-PLAN.md
- docs/reports/reviews/task-488/TRIAGE-PLAN.md
- docs/reports/reviews/task-488/seat-integration-1.md
- docs/reports/reviews/task-488/seat-reality-check-1.md
- docs/reports/reviews/task-488/seat-regression-1.md

## Dependencies
- (none)
