# Review context for task-541 (no plan id) written 2026-12-11 by backlog-brief.mjs (round 3)

## Task
task-541 TOOLS.PLAN - the plan-stage tools: a readers list, a failure-path checklist, mock and ruling values by script, ids re-checked at refresh, database steps state their grants (RR-1084, RR-1085)
status: RUNNING · milestone: m-3 · assignee: @lane-mctools541 · labels: LANE-RECORDS

## Description
Why: plan-stage errors are the largest class of confirmed findings. About 340 critical/high plan findings over ten days (HIGH-FINDINGS-handback.txt:179-184, ~/Buildo-scratch/process-review-20261211/) group as follows.
- Plan missed a file, test, count or golden that reads what it changes: about 93, 27% (:179).
- Missing failure path: about 74, 22% (:180).
- Plan, card or ruling text disagree: about 71, 21% (:181).
- Wrong assumption about what the code or data already does: about 47, 14% (:182).
- Stale cite or id taken: about 18, 5% (:183).
- Database step: about 18, 5% (:184).
Build-stage evidence: GROUNDER-PROCESS-handback.txt:122-135 (O1 readers, O3 ids, O4 mock departures); MEASURE-B-525-538-539-handback.txt:52 (task-525 stops from plan slips).

What:
P1 READERS LIST.
- Today: no tool exists. A grep of scripts/ for "readers", "impact" and "who reads" found no such tool. scripts/analysis/narrow-panel.mjs does not exist.
- The only form is trap 7 as text (137_mcqueue.md:231) and the seat prompt of RR-0570 (MORNING-DECISIONS.md:2945, "No code, no card").
- The Files-line side is checked (scripts/hooks/check-task-files.mjs, 137 section 7.1). The reader side is not.
- Change: add a script (planner and plan-prep run it) that lists, for each path on the Files line, the importers, tests, snapshots, count and pin tests, generated outputs with their generators, and writers' --check lists. plan-prep review writes the list into the evidence folder for the seat and grounder. A listed reader that is neither on the Files line nor named "not changed, <reason>" in the plan is refused.
P2 FAILURE-PATH CHECKLIST.
- Today: knownTrapsError (rule-lists.mjs:88-107) checks one line per trap. plan-prep review refuses the plan at rule-lists.mjs:760. The list has 14 of 15 traps (137:225-238). Trap 8 and 13 touch null and placeholder values only.
- Change: a fixed block in every plan, same line form as 7.6, with the fixed cases null, link expired, request fails, row absent, user not entitled, Reduce Motion and read error. The planner brief prints it. plan-prep review refuses a plan without it.
P3 MOCK AND RULING VALUES BY SCRIPT.
- Today: none. Trap 13 (137:237) is text only, and backlog-brief.mjs has no "mock" code (grep).
- Change: a tool that copies a quoted number or word from the approved mock file or the rulings log by exact match. plan-prep review refuses a plan whose quoted mock value or ruling text is not found in its source. Where the mock file is and how a plan marks a quote are open (see 5).
P4 IDS AT REFRESH.
- Today: refreshPhase (rule-lists.mjs:1229-1290) re-proves only cites (repointCites, proveMove). It never reads ~/Buildo-scratch/ids. A grep of rule-lists.mjs and backlog-lane.mjs for ids/ledger found no ledger read. The ledger check lives outside the repo (~/Buildo-scratch/ids/check.mjs, README:7-12, used before a push, Spec 08 section 11.8).
- Change: plan-prep refresh and the launch dry run re-check every migration number, MF, FE and MB id the plan claims, against the ledger folders and the board. A taken id or a different owner is a refusal naming the id.
P5 DATABASE STEPS.
- Today: no planner line. Evidence: task-97, a new table was readable by anonymous users because the REVOKE was missing (HIGH-FINDINGS-handback.txt:~127; :184).
- Change: add a planner line, and have plan-prep refuse a plan that adds a table without its grants and row-level-security statement. The repo has no existing rule text on this (grep of the three specs for grant and RLS found only unrelated lines: NOT VERIFIED beyond that).
P6 STATE FILE (candidate).
- Today: task-525's NEXT.md was 38,178 bytes and was re-read at each restart (GROUNDER-PROCESS-handback.txt:~108). The grounder proposed a state file of about 40 lines at each commit (:111), size "small if text only" (:116). The hook for it does not exist, and the time saved is unmeasured (:118).
- Recommendation: it does NOT belong here. It is a build-stage lane practice with a commit rule, and it needs its own measurement. Put it on a later card, or on card 1 if card 1 touches the brief text. Decide on the planner's first read.

Ruling (verbatim from MORNING-DECISIONS.md):
- RR-1084. Asked: "5. Plan-stage tools and front-end tests: plan them as cards?" Operator: "1-4 yes. Let's do one card for 5.  which is more valuable or can we done both on one card.  Teh test make sense to the report page but we need flexibility to continually update the report page if we make changes. Thoughts. Pushing"
- RR-1085. Asked: Card 1 tooling, Card 2 the report page tests, "If you want item 5 strictly as one card holding both parts, say so". Operator: "CArd 1 tooling - let's run it first and then CArd 2 plan stage tools - let's run it second in the tooling lane". The log's reading is that the report-page tests are not placed by this card and are asked about once.
- RR-1091. Asked: "2. Go on Card 1 and task-126 planning now?" Operator: "Both tooling cards should have TASK numbers and lane lables.  Start Tooling TASK 1 and have Tooling TASK 2 Next.  start the fix widened TASK 126 - and then complete TASK 100. how long will each of TASK 163,496 and TASK 530 take?"
- RR-0570 is the basis for P1 (file-list check, 2026-11-29): "add it."
- RR-1083 is the yardstick: about 30% faster is worth about 5% quality. This card is time moved to plan stage with no quality cost (O1 and O4 say "Quality cost: none").

Order: second in the tooling lane (RR-1085, RR-1091). It launches only after card 1 folds, because shared files are likely: scripts/hooks/check-lane-close.mjs, scripts/analysis/backlog-brief.mjs, scripts/analysis/rule-lists.mjs and 137_mcqueue.md. Spec 137 section 7.4 bars a change to a tool a running lane uses (cited in task-538's description).

Files: scripts/analysis/plan-readers.mjs, scripts/analysis/rule-lists.mjs, scripts/analysis/backlog-brief.mjs, scripts/analysis/backlog-lane.mjs, scripts/hooks/check-lane-close.mjs, docs/specs/00-architecture/137_mcqueue.md, src/tests/backlog/plan-readers.logic.test.ts, src/tests/backlog/rule-lists.logic.test.ts, src/tests/backlog/backlog-brief.logic.test.ts, src/tests/backlog/check-lane-close.logic.test.ts, src/tests/backlog/backlog-lane.logic.test.ts, scripts/analysis/backlog-fold.mjs, src/tests/backlog/backlog-fold.logic.test.ts
(The planner must add generated outputs that move, for example rule-lists-by-kind.md, and any spec 08 or plan-protocol line.)

Spec lines that gain rule text (one copy each):
- 137 section 7.1 (:208), one sentence on the readers list and the id re-check at refresh.
- 137 section 7.6 (:223-238), the failure-path block, the mock/ruling quote rule and the database line. Trap 15 is the one free slot of 15.
- plan-protocol.md is only a possible home: no matching lines found.

OUTSIDE THE REPO (the drafter's text):
- The ledger ~/Buildo-scratch/ids/check.mjs changes under RR-1082 (several lane names). This card reads the ledger and must not depend on that change landing. The ledger must be read, not edited.
- No database step.

Open questions for the planner and what the drafter did not verify (Sonnet-Draft-Tools2, a read-only drafter; its text, not a ruling):
- Not read: the full text of every checked test; the lane-guard hook; where the approved mock file lives and its form (P3).
- The tooling card 1 number, and exactly which files it changes. The overlap above is likely, not read.
- HIGH-FINDINGS was read at the table (:179-184). Its "about 340" total is stated by the caller. The file itself says 338 distinct errors.
- The HIGH-FINDINGS line number for the task-97 grants finding is about :127 (not re-read exactly).
- Whether the readers list should run importer greps only or also the writers' --check lists (O1 proposes both).
- The 15-trap cap leaves one slot. The failure-path block and the database line must be a block outside the list, or the list is re-cut.
- A list is only as good as its greps, so it will not catch a reader found by a string built at run time (trap 8, "wrong assumption"). The planner should state this limit.
- The front-end test card of RR-1084 item 5 is not placed by this card (RR-1085 reading). The operator has not answered which of the two parts is the more valuable.
- P6 placement is open (the grounder's recommendation is separate).

## Acceptance criteria
- #1 The readers list, given a Files line, prints each reader with file:line, grouped as importer, test, snapshot or golden, count or pin, and generated output with its generator. It writes no file outside the evidence folder.
- #2 Replay: run on task-485's Files line (docs/reports/reviews/task-485/context-r1.md:59) at commit 6a7d848e8 (the task-485 plan grounder's commit; at 640bc546a, the fold's first parent, line 120 of reportPage.ts is a comment), it lists the five props goldens and the other files of the grounder's file (docs/reports/reviews/task-485/GROUNDER-PLAN.md:19) that a resolved import or a full-path read reaches. The list must show mobile/src/constants/reportPage.ts:120 and its goldens. The replay proves the list's contents only: that Files line already holds reportPage.ts and the five goldens, so it does not show the item 3 refusal would have fired. The test fixture is that range.
- #3 plan-prep review refuses a plan whose readers list holds a path that is neither on the Files line nor named "not changed, <reason of 30+ characters>". A red-then-green test exists. A reader is a resolved import, require, spawn or read of the full path, never a stem, a comment or a prose mention. A red-then-green test on a fixture proves the refusal.
- #4 plan-prep review refuses a plan without the failure-path block, or one with a missing case line. Tested in both directions. backlog-brief --planner prints the block.
- #5 A plan quoting a mock value or ruling text absent from its source file is refused. One quoting a present value passes. The copy tool returns the exact line.
- #6 plan-prep refresh and the launch dry run refuse a plan claiming an id whose owner file names neither the plan's lane nor, as its first task id, this card, or a migration number already in migrations/. A test uses a fixture ledger. No ledger file is edited.
- #7 A plan adding a table with no grants and RLS statement is refused. One with it passes.
- #8 Every new rule line sits once in the spec. The existing tests in src/tests/backlog/ stay green. The real commit hooks pass.

## Implementation Plan
#### PLAN-541-v2: TOOLS.PLAN. The plan-stage tools: a readers list run by plan-prep review, a failure-path block, mock and ruling quotes found by script, claimed ids re-checked by the launch gate (the launch, its dry run and plan-prep refresh), and a grants and row-level-security line for a new table (RR-1084, RR-1085).

**Board HEAD:** 3ed59a67205612605a1254d779bfc0e2372246fa. Every cite below was re-read at this head. It is after the task-540 fold (eec6fe0cb), so every rule-lists.mjs, check-lane-close.mjs, backlog-brief.mjs, backlog-lane.mjs and 137 cite is the post-540 text.
Board head now 27aa7059b: only the card changed since 3ed59a672; B0 re-reads every cite at the lane base.

**v2** folds plan review round 1 as ruled by grounder Sonnet-Grounder-541-Plan (docs/reports/reviews/task-541/GROUNDER-PLAN.md): every CONFIRMED and CONFLICT fold, word for word where it could be placed.

**Card:** type fix. Lane mctools541, label LANE-RECORDS, milestone m-3, priority high. Lane folder: docs/reports/lanes/<date>/mctools541/.

**Review form:** REVIEW_FORM is 'single' at this head (scripts/hooks/check-lane-close.mjs:583), and this card is type fix. So the lane launches in the single form that task-540 left:
- in-out-single.txt;
- one reviewer, launched with `backlog-brief.mjs --reviewer`;
- FIX-CHECK.md for a fix after Reviewed;
- the pin route at commit.

**Files line, as it will stand:** the card's line plus scripts/analysis/backlog-fold.mjs and src/tests/backlog/backlog-fold.logic.test.ts. The orchestrator adds them through the card tool before the fold check (integration#4). The Files line is the one list, in the Description (trap 10); the plan refers to it and does not repeat it.
- No generated output moves (section 3.7).
- scripts/analysis/backlog-lane.mjs is expected to stay unchanged (section 3.4). It stays listed: a listed path that is not staged is allowed.

Ids claimed: none

Known traps: Spec 137 §7.6 sha256:dd765dcdab10

#### 0. Rules and rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md)

- **RR-1084** (MD:5884): "1-4 yes. Let's do one card for 5.  which is more valuable or can we done both on one card.  Teh test make sense to the report page but we need flexibility to continually update the report page if we make changes. Thoughts. Pushing".
  - Item 5 ("Plan-stage tools and front-end tests: plan them as cards?") is one card.
- **RR-1085** (MD:5889): "CArd 1 tooling - let's run it first and then CArd 2 plan stage tools - let's run it second in the tooling lane".
  - Its Ruled line names four tools: "the readers list, the failure-path checklist, mock and ruling values copied by script, ids re-checked at refresh".
  - The database line (P5) is not in that list. It is built because the card names it (DoD #8).
  - The log's Reading: the report-page tests are not placed by this card.
- **RR-1091** (MD:5921): "Both tooling cards should have TASK numbers and lane lables.  Start Tooling TASK 1 and have Tooling TASK 2 Next."
- **RR-0570** (MD:2947): "add it." This is the basis of P1. It was a seat prompt then: "No code, no card" (MD:2946).
- **RR-0711** (MD:3665): "... The planner could be told these up front." This is the basis of 7.6 and the planner brief.
- **RR-1083** (MD:5879) is the yardstick: "If we can go 30% faster and sacrifice 5% of output quality ...". It is not an approval.
- **RR-1056** (MD:5638): "we are not chaning how the code runs to pass this test". No product file changes. A test is fixed in the test.
- **RR-0839** (MD:4436): "a question shouldnt be asked and ruled if the protocol already covers it".
- **RR-0968** (MD:5115) is the size precedent: "expanding the size first ... add the card as a lat resort".
- **Spec 137 §7.1** (137_mcqueue.md:209): "A review range stays within about 80,000 characters of diff per part, two parts at most".
- **Spec 137 §7.6** (:223-238): at most 15 traps. A trap joins on two cards or by name in a ruling.
  - The database finding is on one card (task-97, HIGH-FINDINGS-handback.txt:131 "the REVOKE step was missing"; the card says :127).
  - So the database line cannot be trap 15. It sits in the 7.6 note below, outside the numbered list.
- **Spec 114** (docs/specs/00-architecture/114_rls_policy_catalog.md:69, :71) is the existing practice the database line points to: "RLS on, no policy, the client grants revoked in the migration (pre-approved D-86)".
  - The card says "no existing rule text"; this corrects it.

#### 1. Size (GUESS, characters of review diff)

| Item | Estimate |
| --- | --- |
| P1 plan-readers.mjs | 30,000 |
| P1 test | 18,000 |
| P1 call in plan-prep review | 6,000 |
| P2, P3, P5 checks and the quote command (rule-lists.mjs) | 14,000 |
| Their tests (rule-lists, backlog-lane) | 16,000 |
| Planner and grounder brief lines (backlog-brief.mjs) and their tests | 6,000 |
| P4 ids in the gate (check-lane-close.mjs) and its tests (check-lane-close, backlog-lane) | 16,000 |
| Spec 137 (7.6 note and case list, 7.1 sentence) | 4,000 |
| **Total** | **about 110,000**: two parts, under 160,000 |

Halt rule (the task-540 form):
1. After the last work commit, the lane runs `node scripts/hooks/check-lane-close.mjs --review-diff task-541 | wc -c` and records the number in NEXT.md.
2. Above 180,000: the orchestrator decides a third part once, on the RR-0968 words, and tells the operator as a notice.
3. Past about 200,000: P5 is cut first, to a later card.

#### 2. Running lanes and the landing rule (Spec 137 §7.4, :218)

Live lane worktrees at this head (git worktree list):
- mcdb496 (task-496, Files `.cursor/MCBYLAWS-QUEUE.md`). It covers no path this card changes.
- mcdb100, mcengine191, mcreport485, mcreport520, mcreport525, mctools538, mctools539 and mctools540. These are folded or closed lanes. NOT VERIFIED for each one beyond `backlog-fold.mjs --push-check`, which printed "no lane blocks a push".

The landing rule:
- This card changes none of base_ref, finished_statuses, protected_paths or exempt in scripts/analysis/rule-lists.json, so R5 does not refuse its fold.
- No plan cite is into a file a running lane changes (trap 4).
- task-542 (LATER, depends on this card) shares check-lane-close.mjs, rule-lists.mjs and 137. It is planned after this fold.
- task-542, task-547 and task-548 are planned after this fold, so their cites, their ktBlock use and their Known traps line carry the new text (their dependencies lines name TASK-541 or TASK-547; RR-1112 does not name 541).
- The cards waiting on the board (task-542, task-547, task-548 and others) are unaffected until their next plan review. The new blocks are checked at plan-prep review only, like the traps (7.6), and the 7.6 hash line changes for them then (section 5).
- task-524, task-132 and task-546 are LATER with a reviewed plan; each needs the new 7.6 hash, the failure-path block and an Ids claimed line at its next plan-prep review or --new-round; task-546 (migrations/345 on its Files line) also needs a Table or Database line, and its mig-345 owner passes by R3.
- The ids check runs in the gate for every waiting card, but only on a plan that carries an `Ids claimed:` line. No waiting plan carries one today (the form is new), so no waiting launch is refused by it.
- The scheduled fold starts no child for an ids-only refusal.

#### 3. What changes, item by item (functions and lines at 3ed59a672)

#### 3.1 P1. The readers list (new scripts/analysis/plan-readers.mjs)

**Today:**
- No tool exists. A grep of scripts/ for "readers", "impact" and "who reads" finds none.
- The Files-line side is checked by scripts/hooks/check-task-files.mjs. The reader side is checked only by the seat prompt of RR-0570.

**Reused, read only** (none of these files changes for P1; backlog-fold.mjs changes for P4 only, section 3.4):
- `filesEntries` (rule-lists.mjs:261), `coveredBy` (:326) and `TEST_ROOT` (:276).
- `pinTestsFor` and `PIN_TESTS` (scripts/hooks/pin-tests.mjs:21, :79; task-540).
- `generatedSet(show)` (scripts/analysis/backlog-fold.mjs:104-139). This is the fold's own writer set:
  - the rule lists whose generated_by is a script;
  - the rule-lists page;
  - the system map;
  - the report family seed-report-v2, report-schema, report-capture and report-page-capture, with their run and --check commands.

**The tool.**
- Command: `node scripts/analysis/plan-readers.mjs (--task task-N | --files "<Files line text>") [--root <dir>] [--at <rev>] [--cite <path>:<line>]... [--out docs/reports/reviews/task-N/READERS-PLAN.md]`.
- It reads only through git at the rev (default HEAD): `git grep -n` at the rev, `git ls-tree -r --name-only <rev>`, and `git show <rev>:<path>`. So a replay at an old commit reads that commit's tree.
- A Files entry or --cite path that is absent at the rev yields an empty set and prints one line <path>: absent at <rev>; exit codes 1 (no match) and 128 (no such path) of git grep, git ls-tree and git show are read and never thrown; an absent entry is not a refusal by itself (a card creates files).
- Every git call of plan-readers.mjs runs with cwd set to the root and env gitFreeEnv() (rule-lists.mjs:56).
- It writes nothing without `--out`. `--out` is refused unless it is a path directly inside docs/reports/reviews/<task>/ (AC#1).
- An entry that is a directory or a glob expands to the tracked files it covers at the rev.

It prints one section per group. Each reader line is `<reader path>:<line>  <Files path it reads>  <how>`. The groups:
1. **importer.** A non-test file with an import, require, dynamic import, mock or re-export specifier that resolves to the Files path, resolved (by the readers rule below) against:
   - the file's folder (relative);
   - `@/` as src/ for a root file;
   - `@/` as mobile/src/ and `@app/` as mobile/app/ for a file under mobile/ (tsconfig.json:22-24, mobile/tsconfig.json:10-16);
   - the extensions '', .ts, .tsx, .js, .mjs, .cjs, .jsx, .json and /index.*.

   A non-test file that names the Files path as a string literal (it reads the file as text) is an importer, marked "reads as text".
2. **test.** A test file (TEST_ROOT, or a name `*.test.*`) that imports the Files path by the same resolution, at line N.
3. **snapshot or golden.**
   - For each test of groups 2 and 4: every string literal on one of its lines that names a tracked file or folder under a `fixtures/`, `golden/` or `__snapshots__/` path, expanded to its files at the rev.
   - Also `__snapshots__/<test name>.snap` beside the test.

   The line printed is the golden path, then "read at <test>:<line>".
4. **count or pin.**
   - A test that names the Files path as a string literal, at its line.
   - Every `pinTestsFor` row, at the line of its `test:` entry in pin-tests.mjs. Rows whose test is absent at the rev are dropped, so an old rev never throws.
5. **generated output.**
   - A Files path that is an output of a `generatedSet` writer, or lies under one of its folders, prints its generator run and check commands.
   - A Files path in a writer's forward import closure, made by the same resolver, prints every output of that writer, its run and check commands, and the import line that reaches it.

**The readers rule (R1):**
A reader of a Files path is a line that (a) imports, requires, dynamically imports, mocks or re-exports a specifier that resolves to the path (relative, @/, @app/, the extensions and /index.* as listed); or (b) holds the path's full repo-relative text as a string literal on a code line that opens or runs it (spawn, exec, execFile, readFile, readFileSync, existsSync, path.join or path.resolve, git show, or node <path> in a shell script) or assigns it to a constant (one hop: the constant's line is the reader); or (c) is a test, golden, pin or generated-output reader of groups 2 to 5.
Never a file-stem match, never a comment or a prose mention; a spec path counts only when a script opens it.
Skipped roots: docs/, backlog/, node_modules/, .git/, every .md, .mdc and .txt file, and any line whose first non-blank characters are //, /*, * or # (a trailing comment on a code line is not skipped: stated limit).
One folder line <folder>/: not changed, <reason of 30 or more characters> covers the files under it only for the groups test, snapshot or golden, and count or pin; an importer, a spawner or a generated output is named one by one.
The refusal prints every unexplained reader at once, one line path:line group, and the count; there is no first-five cut and no cap (no ruling gives a number; the list is about 22 files for this card's own Files line, of which at least 8 are comment lines the comment rule drops).
RR-0570 ('add it.': list every file and test that reads what the plan moves) still holds: importers, spawners, tests, goldens (group 3), pin tests (group 4) and generated outputs (group 5) are listed.

`--cite <path>:<line>` prints:
- that line's text at the rev;
- the nearest preceding top-level `export` line (the export that holds it);
- the importers that name that export.

plan-prep review passes every `path:line` token in the plan field whose path is on the Files line as a `--cite`.

**Stated limit:**
- A reader is found only by grep, one hop. A path built from strings at run time, or a reader of a reader, is not listed (the "wrong assumption" class of the card).
- A path built from a constant (path.join(REPO, SCHEMA, 'bindings.json')) and a basename-only mention are not listed.
- The writers are the fold's set only.
- The tool lists readers. It does not judge them.

**Exports:**
- `readersOf({ root, rev, entries, cites })`, which returns `{ groups, cites }`;
- `renderReaders(result)`;
- `unexplainedReaders({ result, entries, planField })`.

**The refusal (AC#3).** In `reviewPhase` (rule-lists.mjs:746), after the knownTrapsError refusal (:759-762) and before `notDirty()` (:763):
- plan-prep review imports plan-readers.mjs dynamically (the precedent of the check-lane-close.mjs import at :807) and runs `readersOf` on the card's Files line at the board HEAD.
- It refuses when any reader path (groups 1 to 5; never a writer script itself) is neither covered by a Files entry (`coveredBy`) nor named by a plan line `<path>: not changed, <reason of 30 or more characters>`. A path ending in / covers the files under it, as the readers rule limits it.
- The refusal prints every unexplained reader at once (the readers rule above).
- On a pass, outside --dry-run, it writes `READERS-PLAN.md` into the evidence folder for the seat and the grounder. This is the FINDINGS-PLAN.md precedent (:810): rewritten by each review run, and the earlier one stays in history once committed.
- The name is not `plan-*.txt`, so the gate never reads it as a lens output (check-lane-close.mjs:1038).
- The readers, quote, failure-path and database checks print nothing to stdout when they pass and write no file in --dry-run (READERS-PLAN.md is written only outside --dry-run); a refusal uses refuse().

#### 3.2 P2. The failure-path block

**Today:** `knownTraps` (rule-lists.mjs:73-86) reads 7.6 and counts the numbered lines. `knownTrapsError` (:88-107) checks one line per trap. plan-prep review refuses at :759-762. Traps 8 and 13 touch null and placeholder values only.

**Change:**
- The 7.6 note (section 5) adds seven case lines `- failure case: <name>`: null, link expired (the line reads "link expired, including a cached link that lapses later"), request fails, row absent, user not entitled, Reduce Motion, read error.
  - They do not start with a digit, so `knownTraps().items` and the KT1 cap (backlog-brief.logic.test.ts:126-145) still count 14.
  - The match key is the text before the first comma, so the other six names are unchanged.
- `knownTraps` gains `cases`: the names on those lines, read from the same section text.
- New `failurePathsError(planField, kt, taskId)`, in the knownTrapsError form:
  - one plan line per case, `<case>: applies, <where in the plan>` or `<case>: not applicable, <reason of 30 or more characters>`;
  - the case name is matched case-insensitively;
  - refused: no case line at all ("without the block"), a missing case, two lines for one case, an empty place, a reason under 30 characters.
  - A board whose 7.6 lists no case refuses (fail closed).
- This block checks that each case has a line; it does not find a case the plan missed.
- plan-prep review calls it right after knownTrapsError.
- The planner brief prints it with no code change: it prints `kt.text`, the whole of 7.6 (backlog-brief.mjs:47-59).

#### 3.3 P3. Mock and ruling values by script

**Today:** none. Trap 13 (137:237) is text, and backlog-brief.mjs has no "mock" code.

**Where the sources are (verified):**
- Approved mocks are scratch files outside the repo, one per card. For example `~/Buildo-scratch/lanes-20261125/mcfixv2-465/MOCK-465-approved.html` (cited by 126_maxbld_surface_standard.md) and `~/Buildo-scratch/mcfrontend/fields/REPORT-MOCK-v21-APPROVED.html` (cited by .cursor/MCFRONTEND-QUEUE.md).
- So the plan names the file in the quote.
- The rulings log is ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md, one `## RR-NNNN` section per ruling.

**The marked forms.** One per line, at the start of a trimmed line (an optional '- ' bullet allowed; no backtick or bold mark before it; a line inside a fenced block is not scanned):
- `Mock: <file> "<exact text>"`. The file is repo-relative or starts with ~/.
- `Ruling: RR-NNNN "<exact text>"`.

A marked line whose source or id is wrapped in angle brackets (<file>, RR-NNNN) is a template and is skipped.

**New `quoteErrors({ planField, root, home })`:**
- A Mock quote passes only when the file is readable and one of its lines contains the text exactly.
- A Ruling quote passes only when the RR-NNNN section exists (from its heading to the next `## `) and one of its lines contains the text exactly.
- No whitespace is squashed. The log keeps the operator's double spaces.
- Every failure is one refusal naming the quote. An unreadable source refuses (fail closed).
- The quoted text of a Ruling line runs from the first double quote after the id to the last double quote on the plan line; inner double quotes are part of the text and are copied exactly as the log holds them (with any backslash).
- A quote lies within one line of the log; a ruling that wraps is quoted one line piece at a time.
- A Ruling line for an id with no ## RR-NNNN heading (rulings before RR-0480) refuses with 'RR-NNNN has no heading: quote it as Mock: ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md "<text>"', which matches anywhere in the log.
- A short quote matches anywhere on a line, so the check is a backstop for a missing quote, not for a misquoted one.
- Unmarked quotes are not checked. This is the stated limit, and the 7.6 note says quotes use the forms.
- The log path is `path.join(process.env.HOME, 'Buildo-scratch/queues-20261113/MORNING-DECISIONS.md')`. It reads HOME as R3 point (4) of 3.4 says (unset or empty refuses). Tests set HOME, as the save-report tests do (backlog-lane.logic.test.ts:770, :1432).
- The readers, quote, failure-path and database checks print nothing to stdout when they pass and write no file in --dry-run (READERS-PLAN.md is written only outside --dry-run); a refusal uses refuse().

**The copy tool:** `node scripts/analysis/rule-lists.mjs quote (--ruling RR-NNNN | --mock <file>) --find "<text>"`.
- It prints each matching line as `<file>:<n>: <the exact line>`, and for one match the ready plan line.
- It exits 3 with one stderr line when nothing matches. It writes nothing.
- The usage line at :1549 gains `quote`. No test pins that text (grep).

plan-prep review calls `quoteErrors` after the failure-path check.

#### 3.4 P4. Ids at refresh and launch

**Today:**
- `refreshPhase` (rule-lists.mjs:1229-1327) re-proves cites only (`repointCites` :1093, `proveMove` :1060).
- It returns "nothing to refresh" when `planGateAt` passes (:1257-1258), and otherwise ends in `launch()`, which is the launch dry run (:1252-1253).
- The launch gate is `planGateAt` (check-lane-close.mjs:1108-1127). It is called by the launch and its dry run (backlog-lane.mjs:97), by refresh (:1257) and by backlog-next --lanes (backlog-next.mjs:76, :95). None of them reads ~/Buildo-scratch/ids.
- The ledger check runs only before a push (~/Buildo-scratch/ids/check.mjs; README "Check (MCINC-8 ...)"; 08_agents.md:535).

**The plan line:** `Ids claimed: none` or `Ids claimed: MF-141, FE-70, MB-122, migration 347`. The kinds MF, FE and MB, and migration, are the ones the card names. D, M and round are out (section 9).
- New `idsClaimed(planField)` in rule-lists.mjs parses it.
- It scans the trimmed lines of the plan field that begin Ids claimed: (the knownTrapsError line form, rule-lists.mjs:89); a line that begins with a bullet, a bold mark or a backtick, or sits inside a fenced block, is not scanned, so a plan may quote the form in prose; no scanned line, two scanned lines or an unparsable token refuses.
- plan-prep review refuses a plan with no such line, two lines, or an unparsable token. The check is at review only, like the traps.

**New pure `planIdErrors({ id, lane, claims, ownerOf, migrations })`** in check-lane-close.mjs. For each claim:
- **mig-N or <kind>-N with no ledger folder:** refused, "<id> is not claimed in the ledger".
- **An owner file that is empty or absent:** refused.
- **The owner rule (R3):**
  - (1) The gate reads <HOME>/Buildo-scratch/ids/<kind>-<n>/owner by one read of exactly that name, the call check.mjs makes; a folder with no owner file, or with only OWNER.txt, CLAIM.txt or claim.txt, refuses with <id>: no owner file named owner (found: <names>).
  - (2) An owner passes when its text (a) names the plan's lane as a whole token: not preceded by a letter, digit, underscore, dot or hyphen, not followed by a letter, digit, underscore or hyphen, nor by a dot and a name character, case-sensitive, so wf2/mctools541 and lane: mctools541 pass and mctools54 does not (never looser than check.mjs; skipped when the lane is empty); or (b) the first task id in the text (task-N not followed by a digit) is this card's.
    - The task id is accepted because the orchestrator's claims before a launch read lane: (not launched) with task: task-502 (mig-341), task-97 (mig-342), task-79 (mig-343), task-546 (mig-345) and task-543 (mig-346).
    - It is the first task id only, because mig-346's text also names task-546, so task-546's plan claiming mig-346 refuses.
  - (3) This card rewrites no owner line (AC#6, README, RR-1082); the push check of check.mjs is unchanged and still wants the branch or the lane in the text (pending the operator's yes or no on appending the lane at launch; a no changes nothing in this card).
  - (4) HOME is process.env.HOME only; unset or empty refuses with <id>: HOME is not set, the ids ledger cannot be read, only when ids are claimed; no os.homedir fallback and no relative path; the rulings-log path of 3.3 uses the same read.
- **A migration number that is already a `migrations/<n>_*.sql` at the board HEAD:** refused, "migration <n> is already on the board: <file>".
- Every ids refusal line of planGateAt begins ids: .

**Wiring:**
- `planGateInner` calls it only when the plan field holds an `Ids claimed:` line that is not none. A plan without the line is untouched, so every existing gate fixture stays green.
- planGateInner reads the plan field itself, once, before the grounder branch; the ids check runs whether or not GROUNDER-PLAN.md exists.
- `planGateAt` passes:
  - `ownerOf`, which reads `<home>/Buildo-scratch/ids/<kind>-<n>/owner` and gives null for a missing folder and '' for a missing file;
  - the `migrations/` listing at HEAD.
- A missing ledger folder, when ids are claimed, is one refusal (fail closed).

So, with no other change:
- the launch and its dry run refuse (backlog-lane.mjs:97-98, exit 3);
- plan-prep commit's gate run refuses (rule-lists.mjs:936, :949-951);
- plan-prep refresh exits 3, naming the id in "the launch gate also refuses" (:1257, :1318-1324);
- backlog-next --lanes shows the card as not ready.

**The scheduled fold:** In refreshWaiting (backlog-fold.mjs:882), when every error of the first gate run begins ids: , no refresh child is started and the status line reads refresh: not run: ids only (refresh cannot repair an id claim). backlog-fold.mjs is not in protected_paths (rule-lists.json:32).

The ledger is read, never written: no mkdir, no write.

**backlog-lane.mjs needs no code change.** Its gate call already goes through `planGateAt`, and HOME is the test seam. If the lane finds a reason to touch it, the reason goes in NEXT.md first.

#### 3.5 P5. Database steps

**Today:** no planner line. Evidence: task-97 (HIGH-FINDINGS-handback.txt:131, :184, :220 "A planner line: every new table states its grants and REVOKE").

**New `databaseErrors({ planField, entries, headHas })`** in rule-lists.mjs.
- **It applies when either holds:**
  - the Files line names a `migrations/*.sql` path that is absent at the board HEAD;
  - a fenced block of the plan holds CREATE TABLE (case-insensitive); plan prose never triggers the check.
- **Then the plan must hold one of these:**
  - one line per table: 'Table <name>: REVOKE ALL ON <name> FROM anon, authenticated; ENABLE ROW LEVEL SECURITY' (one line per table; the check requires the REVOKE statement for that table name and the words ENABLE ROW LEVEL SECURITY, case-insensitive, whitespace squashed; a multi-line Table heading is refused until written as one line; the Spec 114 default is cited);
  - or `Database: adds no table, <reason of 30 or more characters>`.
- **Each table named after CREATE TABLE inside a fenced block of the plan needs its own Table line.**
- **Refused:** a missing line, a line missing either part, or a table with no line.
- **Stated limit:** a table added by a migration that is neither on the Files line nor written as CREATE TABLE in the plan is not seen.

plan-prep review calls it after quoteErrors.

#### 3.6 Brief lines (backlog-brief.mjs)

**`--planner` (:42-63)** prints these after `kt.text` and before the traps line:
- `node scripts/analysis/plan-readers.mjs --task <id>`, and the `<path>: not changed, <reason>` form;
- the `Ids claimed:` form;
- the quote command.

The failure-path cases, the quote forms and the Table line are printed from 7.6 itself.

**`--grounder plan`** (grounderBrief, :283) gains one line, printed only when READERS-PLAN.md exists in the evidence folder, placed before the final Plan: line, which stays last.

#### 3.7 Generated outputs (trap 2)

- **docs/reports/generated/rule-lists-by-kind.md** does not move:
  - the page renders only the lists a kinds row resolves (rule-lists.mjs:634-660);
  - queue-137 is attached by no row (rule-lists.json:176, "no row attaches them");
  - rule-lists.json and the templates are unchanged.
  - The lane confirms with `node scripts/analysis/rule-lists.mjs page --check` after the spec edit (halt rule).
- **The system map** did not move when task-540 added scripts/hooks/pin-tests.mjs: the fold eec6fe0cb changed only precommit-budget.json under the generated outputs.
  - The lane runs node scripts/generate-system-map.mjs and the system-map drift test after commits 1, 2 and 4 (commits 2 and 4 edit 137).
  - If `git status` shows 00_system_map.md changed, it restores the file and halts (Files line change through the orchestrator).
  - The 7.1 and 7.6 text holds no backticked src/lib, src/app or src/components path (the generator reads them when a spec has no Operating Boundaries).
  - NOT VERIFIED that a new scripts/analysis file is outside the map's listing.
- **docs/reports/generated/precommit-budget.json** does not move: no .husky file changes, so hook_sha256 is unchanged.

#### 4. Tests written first

Each test is red by a refused commit attempt that stages only the tests and the card, saved as red-<n>.out, then green.
- A test fails at its own assertion. A new module is reached by a spawn or by a dynamic import inside the `it` body, so a missing file is an assertion failure and not a collection error (the task-540 red-3 note).
- Tests never read the real ledger or rulings log: HOME is a temp folder holding a fixture ledger and log (homeDir, backlog-lane.logic.test.ts:770).

#### P1 (src/tests/backlog/plan-readers.logic.test.ts, new, SPEC LINK header to 137 §7.1)

- **R1**, on a fixture git repo:
  - a module, its relative importer and its alias importer;
  - a test that imports it;
  - a test that reads it as text and holds a `fixtures/x/` literal;
  - a `__snapshots__` file.

  Each lands in its group with file:line. A Files path under a `generatedSet` output folder prints the generator and check commands. Nothing is written.
- **R2:** `--out` outside docs/reports/reviews/<task>/ is refused (exit 2) and writes nothing. Inside it, the file holds the printed text.
- **R3 (replay, AC#2):** on the real repo at 6a7d848e8 (the task-485 plan grounder's commit; mobile/src/constants/reportPage.ts:120 there reads `picture: 'relative h-[240px] overflow-hidden rounded-[14px] bg-report-sky',`), with the Files line read from docs/reports/reviews/task-485/context-r1.md:59 and `--cite mobile/src/constants/reportPage.ts:120`. The list holds:
  - the cite with its export REPORT_PAGE_LAYOUT (:36);
  - test mobile/__tests__/reportScreens.golden.test.ts:19;
  - goldens read at its :25 (`DIR = path.join(REPO, 'src/tests/fixtures/report-page/props')`): the five page_*.mobile.json props goldens of the grounder's plan-compliance-inc-1#1 (GROUNDER-PLAN.md:19) among them;
  - count or pin src/tests/surfaces/report-colours.logic.test.ts:47, :82 and :97;
  - test src/tests/surfaces/report-failure.logic.test.ts:15.

  B0 lists the other reader findings of that grounder file. R3 asserts each one the grep rules can find, and its comment names the rest as the stated limit.

  It proves list contents only; the refusal is proved by PR1. The readers the rules do not reach are the stated limit: ReportPage.tsx:349, route.ts:141, .husky/pre-push-checks.sh:12, report-record.ts:31.
- **R4:** an old rev that lacks a PIN_TESTS test does not throw.
- **R5:** a Files line holding an absent path and a --cite of an absent path exit 0 with the absent line and no stack trace.
- **R6:** a fixture plants these mentions:
  - a comment mention, a docs/ mention and a stem-only mention: none listed;
  - a spawn line and a readFileSync line: listed.
- **R7:** readersOf on a fixture repo with GIT_DIR and GIT_INDEX_FILE set in the test's environment to another repo returns the fixture's readers.

#### P2, P3, P5 and the ids line form (src/tests/backlog/rule-lists.logic.test.ts)

- **FP1:** `knownTraps` on the real 137 gives 7 cases and 14 items.
- **FP2:** `failurePathsError` refuses each case: no block, one case missing, a duplicate, a 29-character reason. It passes the full block.
- **Q1:** a Ruling quote present in its fixture RR section passes. One absent, one in another section, and an unknown RR id are refused.
- **Q2:** the same for Mock, plus an unreadable file.
- **Q3:** the `quote` CLI prints `<file>:<n>: <line>` and exits 0, or exits 3 with one stderr line, and writes nothing.
- **Q4:** a plan that prints both templates in prose and in backticks passes; the same forms at the start of a line with a missing source or an unknown id refuse.
- **Q5:** these cases:
  - a quote with inner double quotes;
  - a pre-0480 id, refused with the Mock-form text;
  - the Mock form, which passes.
- **DB1:**
  - A new migration on the Files line with no Table line is refused; with the line it passes.
  - A CREATE TABLE name without its line is refused.
  - `Database: adds no table, <30+>` passes.
  - 'grants: none, no REVOKE' refuses; a REVOKE for another table name refuses.
- **DB2:** a plan whose prose names CREATE TABLE and whose Files line names no new migration passes with no Table line.
- **IC1:** `idsClaimed` parses `none` and the four kinds and refuses a bad token.
- **IC2:**
  - A plan with one real line and the form quoted in a bullet and in backticks passes, and re-running review on it passes.
  - Two real lines refuse.

#### P4 (src/tests/backlog/check-lane-close.logic.test.ts)

- **ID1:** `planIdErrors` cases:
  - a fixture owner naming the lane passes;
  - another lane is refused, naming the id;
  - no folder is refused;
  - an empty owner is refused;
  - a migration already in the listing is refused;
  - a lane name that is only a substring of the owner text is refused.
  - (5) ID1 adds: mig-342's text passes for task-97 and refuses for task-98; mig-346's text refuses for task-546; mctools54 in mctools541 refuses; an OWNER.txt-only folder refuses; an empty lane with a task-only owner passes by (b); HOME unset and HOME empty each refuse.
- **ID2:** `planGateErrors` on a plan with no `Ids claimed:` line returns the same errors as before; the existing gate fixtures are untouched.
- **ID3:** a plan claiming an unclaimed id with no GROUNDER-PLAN.md returns both the missing-grounder line and the ids line.

#### P4, the scheduled fold (src/tests/backlog/backlog-fold.logic.test.ts)

- **FW1** (with the refreshBin seam):
  - A waiting card whose gate refuses only with an ids line starts no child.
  - A card with another refusal still starts one.

#### plan-prep and the launch (src/tests/backlog/backlog-lane.logic.test.ts)

- **Re-pin:** the `ktBlock` helper (:767) gains the seven case lines and `Ids claimed: none`. This is the one helper every plan-prep fixture plan uses (:784, :807, :1282, :1382, :1386, :1390, :1913).
  - Trap 7: it is the only exact plan form the change breaks.
  - The traps-block refusals (:1391-1393) still fire first, because the new checks run after knownTrapsError.
- **Re-pin:** backlog-lane.logic.test.ts:925-932 (the review --dry-run test). Two assertions are added:
  - the first output line is still the brief command;
  - no READERS-PLAN.md exists after the run.
- **PR1 (AC#3):**
  - plan-prep review on a fixture whose Files path has a test importer not on the Files line is refused, naming it.
  - With a `<path>: not changed, <30+>` line it passes the readers check, and READERS-PLAN.md is in the evidence folder.
  - --dry-run writes nothing.
- **PR1b:** plan-prep review on a plan whose Files line names a new file reaches the readers check without a crash.
- **PR2 (AC#4):** a plan without the block, and one with a case missing, are each refused at review.
- **PR3 (AC#5, AC#7):** a bad Ruling quote is refused; a new-migration plan with no Table line is refused.
- **PR4 (AC#6):** with HOME holding a fixture ledger:
  - the launch dry run of a plan claiming MF-900 owned by `lane: mcother` exits 3, naming MF-900;
  - a claimed migration whose file is on the fixture board is refused;
  - an owner naming the lane passes the ids check;
  - `plan-prep refresh` on the same card exits 3 and names the id;
  - the fixture ledger's bytes are unchanged after every case.

#### Brief and spec (src/tests/backlog/backlog-brief.logic.test.ts)

- **PB1 (AC#4):** `--planner` prints every `- failure case:` line of the real 7.6, the plan-readers command, the `Ids claimed:` form and the quote command, and writes no file.
- **PB2:** `--grounder plan` names READERS-PLAN.md when the file exists. With no file, no line is printed.
- **SP5 (AC#8):** each new rule fragment (the 7.6 note's lead words, each case line, the 7.1 sentence's lead words) occurs exactly once in the real 137.
- KT1 and KT2 stay green unchanged.

#### 5. Spec text: the one place each rule is written

#### Spec 137 §7.6: a dated note and the case list after item 14 (137_mcqueue.md:238), inside 7.6

"Dated note D (M-246, prior text kept; task-541, lane mctools541; operator, verbatim, RR-1084 "1-4 yes. Let's do one card for 5.", RR-1085 "CArd 2 plan stage tools - let's run it second in the tooling lane"):
- Every plan also carries a failure-path block, one line per case below: `<case>: applies, <where in the plan>` or `<case>: not applicable, <reason of 30 or more characters>`.
  - This block checks that each case has a line; it does not find a case the plan missed.
- It quotes a mock value as `Mock: <file> "<exact text>"` and ruling text as `Ruling: RR-NNNN "<exact text>"`. Each is found on one line of its source (the mock file; the RR-NNNN section of the rulings log) and is copied with `node scripts/analysis/rule-lists.mjs quote`.
  - The quoted text of a Ruling line runs from the first double quote after the id to the last double quote on the plan line; inner double quotes are part of the text and are copied exactly as the log holds them (with any backslash).
  - A quote lies within one line of the log; a ruling that wraps is quoted one line piece at a time.
  - A Ruling line for an id with no ## RR-NNNN heading (rulings before RR-0480) refuses with 'RR-NNNN has no heading: quote it as Mock: ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md "<text>"', which matches anywhere in the log.
- When its Files line names a new migration, or a fenced block of its text holds CREATE TABLE, it carries one line per table: 'Table <name>: REVOKE ALL ON <name> FROM anon, authenticated; ENABLE ROW LEVEL SECURITY' (one line per table; the check requires the REVOKE statement for that table name and the words ENABLE ROW LEVEL SECURITY, case-insensitive, whitespace squashed; a multi-line Table heading is refused until written as one line; the Spec 114 default is cited). Otherwise it carries `Database: adds no table, <reason of 30 or more characters>`.
- plan-prep review refuses a plan without them; they are bound by the Plan hash."

Then seven lines:
- `- failure case: null`
- `- failure case: link expired, including a cached link that lapses later`
- `- failure case: request fails`
- `- failure case: row absent`
- `- failure case: user not entitled`
- `- failure case: Reduce Motion`
- `- failure case: read error`

This changes the 7.6 hash line, so a waiting plan copies the new line at its next review (a review-only check). Trap 15 stays free.

#### Spec 137 §7.1: one sentence appended to the 7.1 paragraph (:209)

"Dated note D (M-246, prior text kept; task-541, lane mctools541; operator, verbatim, RR-1085 "CArd 2 plan stage tools - let's run it second in the tooling lane"): plan-prep review runs `node scripts/analysis/plan-readers.mjs` on the Files line at the board head, writes READERS-PLAN.md into the plan evidence folder, and refuses a plan whose listed reader is neither on the Files line nor named `<path>: not changed, <reason of 30 or more characters>`; every plan carries `Ids claimed: none` or the MF, FE and MB ids and migration numbers it claims, and the launch gate (the launch, its dry run and plan-prep refresh) refuses a claimed id with no ledger folder or whose owner file names neither the lane nor, as its first task id, this card, and a migration number already in migrations/."

No Spec 08 and no plan-protocol.md text: the card names neither, and 137 is the McLane page (137:206). D is the lane's commit date.

#### 6. Commits (through the real hooks; each carries `Task: task-541`; rules named in words, trap 3; no M-n, LC-n, R-XX, INV-n or BOOT-1 token)

**The commit budget** (scripts/seeds/logic_variables.json:9777, :9787):
- No commit changes .husky or a timed stage, so precommit-budget.json is not re-measured.
- B0 re-reads tooling_precommit_budget_docs_only_s and tooling_precommit_budget_registry_s (scripts/seeds/logic_variables.json) at the lane base and records both in NEXT.md; the plan quotes no fixed figure (at 27aa7059b they read 25.3 and 37.5, and task-546 may re-pin them first).
- No PIN_TESTS row reads a path this card changes (pin-tests.mjs:21-70), so the pin route adds 0 s.
- What commits 1 to 3 add is the related run's time for the new and changed backlog tests (the untimed tail). The lane records each commit's hook seconds in NEXT.md.
- Whether a scripts/analysis commit is a "registry-input" commit for the budget class is NOT VERIFIED. No budget file changes either way.

#### B0 (read-only)

1. Re-read every cite at the lane base.
2. Grep and record in NEXT.md:
   - every use of `ktBlock`, `knownTraps`, `knownTrapsError`, `planGateErrors`, `planGateAt`, `refreshPhase`, the usage line and `--planner` in src/tests;
   - every test that asserts the planner brief's or the plan-prep review's exact output;
   - the reader findings of docs/reports/reviews/task-485/GROUNDER-PLAN.md (for R3).
3. Check that a fixture plan-prep board's Files line (`scripts/analysis/x.mjs, src/tests/`, backlog-lane.logic.test.ts:382) has no reader the new check would refuse. If it has one, the fix is in the fixture plan (RR-1056).
4. B0 runs readersOf on this card's own Files line and records the count.

#### Commit 1 (P1 tool)

- Stages: plan-readers.mjs, plan-readers.logic.test.ts, the card.
- Red: red-1.out.
- Subject: `fix(137_mcqueue): task-541 P1, the readers list of a Files line by grep: importers, tests, goldens, pin and count tests, and generated outputs with their writers (RR-1085)`.
- After it: the system-map check (section 3.7).
- Budget: related run only.

#### Commit 2 (P1 refusal, P2, P3, P5, the ids line form, the brief lines and the 7.6 note)

- Stages: rule-lists.mjs, backlog-brief.mjs, 137_mcqueue.md (7.6 only), rule-lists.logic.test.ts, backlog-brief.logic.test.ts, backlog-lane.logic.test.ts, the card.
- The 7.6 text lands with the code because `failurePathsError` reads its cases from it (fail closed without it).
- Red: red-2.out.
- Then `page --check`.

#### Commit 3 (P4)

- Stages: check-lane-close.mjs, backlog-fold.mjs, check-lane-close.logic.test.ts, backlog-fold.logic.test.ts (FW1), backlog-lane.logic.test.ts (PR4), the card.
- Red: red-3.out.
- check-lane-close.mjs is a protected path. It lands in a commit before the close (137:212).

#### Commit 4 (docs)

- Stages: 137_mcqueue.md (the 7.1 sentence) only. Budget: docs only (25.3).
- The body carries the `Spec-diff:` line.

#### Then

1. The station suite on commit 4 (lane practice 4).
2. The size measure (section 1).
3. The single-form output review (in-out-single.txt, `backlog-brief.mjs --reviewer`, GROUNDER.md through save-report --dry-run then save).
4. Fixes with STATION.pass and FIX-CHECK.md.
5. The two-commit close.
6. The fold.

#### 7. Halt rules

- R3 cannot find the five props goldens or report-colours: the grep design is wrong; ask for a grounder before going on.
- The system map or rule-lists-by-kind.md moves.
- A test outside the B0 list turns red.
- Any step would write into ~/Buildo-scratch/ids.
- The review diff is above 180,000 characters.
- Under these checks, the card's own plan, or the plan of a waiting card, would be refused at launch with no ids line. This must not happen: the gate checks ids only when claimed.

#### 8. Outside the repo (orchestrator or operator steps)

- **The ledger:** read only (card, "OUTSIDE THE REPO"). This card does not depend on the RR-1082 change of check.mjs.
- **Notice to the orchestrator:** A claim made for a planned card may name the card (task-N) as its first task id; the gate accepts it.
  - An owner reading "lane: (not launched)" or "lane to be named at launch" passes by its first task id, for example mig-345 and mig-346, which the old rule would have refused for task-546 and task-543.
- **Pending, not needed by this card:** the operator's yes or no on whether the orchestrator may append the lane name at launch to an owner file it created itself. The push check of check.mjs is unchanged and still wants the branch or the lane in the text; a no changes nothing in this card (R3 point 3).
- **Notice to the operator:** plan-prep review now refuses a plan with an unexplained reader, a missing failure-path or ids line, a quote not in its source, or a new table without its grants line. Planning a card takes longer, and the time is moved from the output review (RR-1083).

#### 9. Not built on this card (carried)

- **P6, the state file:** the card's recommendation. It is a build-stage practice with a commit rule and an unmeasured saving. It goes to a later card.
- **The report-page tests of RR-1084 item 5:** not placed by this card (RR-1085 reading).
- **D, M and prereg-round ids in the launch check:** the card names migration, MF, FE and MB only.
- **Transitive readers, and readers found only at run time:** the stated limit of 3.1.
- **Unmarked quotes:** the stated limit of 3.3.
- **A minimum length for a quote:** piled until the first lane's data (plan-error-paths#7).
- **Re-pointing the card's boilerplate Definition of Done cites:** 08_agents.md:462, :490 and :505 are now :501, :529 and :546. As task-540 decision 11, nobody re-points them.

#### 10. Acceptance (card items)

- AC#1: R1, R2.
- AC#2: R3 at 6a7d848e8 (list contents only). AC#3: PR1 and the red of commit 2 (the refusal).
- AC#4: FP1, FP2, PR2, PB1.
- AC#5: Q1 to Q3, PR3.
- AC#6: ID1, ID2, PR4.
- AC#7: DB1, PR3.
- AC#8: SP5, the green runs, the real hooks.

#### 11. Planner decisions (grounded)

1. **The ids check sits in planGateAt and runs only on a plan that claims ids.** Then the launch, its dry run, plan-prep commit, refresh and backlog-next agree, through one reader.
2. **HOME is the seam for the ledger and the rulings log.** It is process.env.HOME only (R3 point 4). No new flag.
3. **The failure cases are read from 7.6.** It is the one source, read like the traps.
4. **The new blocks are checked at plan-prep review only,** like the traps (137:224). The ids are also checked at the gate, because the card asks for it.
5. **READERS-PLAN.md follows FINDINGS-PLAN.md.**
6. **Unchanged: the review form, the pin route and the close** as task-540 left them.

#### Known traps
1: not applicable, no test count is moved by two commits; the one exact form re-pinned is the ktBlock helper, changed in commit 2 only
2: applies, section 3.7: no generated output moves (page, system map, budget json); each is checked after its commit and a move halts the lane
3: applies, section 6: subjects and bodies name the rules in words and carry no M-n, LC-n, R-XX, INV-n or BOOT-1 token
4: applies, header and section 2: every cite re-read at 3ed59a672 and the fold cites at 27aa7059b, B0 re-reads at the lane base; no cite into a file a running lane changes (mcdb496 covers only .cursor/MCBYLAWS-QUEUE.md)
5: not applicable, no page-table key is added or removed and no response fixture, page golden or landing sample changes here
6: not applicable, the new files are scripts/analysis/plan-readers.mjs and a test under src/tests/backlog, outside every chk3 component glob
7: applies, section 4 and B0: ktBlock (backlog-lane.logic.test.ts:767) and the review --dry-run test (:925-932) re-pinned; KT1, KT2 and every gate fixture stay green because the new checks run after the traps check and ids only when claimed
8: applies, sections 3.3 and 3.4: the ledger is read from HOME/Buildo-scratch/ids at each gate call and the rulings log from HOME at each review
9: not applicable, no capture runs on this card and no golden member is carried over or rewritten by any writer here
10: applies, header: the Files line stays written once in the Description; the orchestrator adds backlog-fold.mjs and its test through the card tool (integration#4); the plan refers to it and does not repeat it
11: applies, section 3.1: READERS-PLAN.md is rewritten by each review run, like FINDINGS-PLAN.md, and the earlier copy stays in history; the lane's red-n.out files take next numbers
12: not applicable, there is no UI change; every product and page file is untouched on this card under RR-1056
13: applies, section 3.3: a quoted ruling or mock value must be found in its named source, so placeholder copy names its source by rule
14: applies, section 9: P6, the RR-1084 front-end tests and the other carried items are in the not-built list

Plan review round 1: 32 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-541/GROUNDER-PLAN.md; triage docs/reports/reviews/task-541/TRIAGE-PLAN.md
plan-error-paths#1 MED folded a line that begins w
plan-error-paths#2 HIGH folded an absent entry is n
plan-error-paths#3 MED folded A marked line whose
plan-error-paths#4 MED folded a fenced block of th
integration#1 HIGH folded for example mig-345
integration#2 MED folded a folder with no own
integration#3 MED folded HOME is process.env.
integration#4 MED folded no refresh child is
integration#7 MED folded B0 runs readersOf on
reality-check#1 HIGH folded AC#2: R3 at 6a7d848e
reality-check#2 HIGH folded It proves list conte
reality-check#3 HIGH folded Never a file-stem ma
reality-check#4 HIGH folded there is no first-fi
reality-check#7 MED folded a ruling that wraps
reality-check#8 MED folded the check requires t
reality-check#9 MED folded This block checks th
regression#1 HIGH folded the first task id in
regression#2 MED folded In refreshWaiting (b
regression#3 MED folded no os.homedir fallba
regression#4 MED folded The readers, quote,
regression#5 MED folded Every git call of pl
regression#6 MED folded A Ruling line for an

## Implementation Notes
Dated note 2026-12-11 (orchestrator, records only): PLAN-541-v2 is the planner's fold of plan review round 1 as ruled by the separate grounder Sonnet-Grounder-541-Plan (docs/reports/reviews/task-541/GROUNDER-PLAN.md). By its ruling the Files line gains the fold tool and its test (the scheduled fold starts no refresh child for an ids-only refusal), and acceptance items 2, 3 and 6 take its wording. Its three CONFLICT findings are resolved by RR-1082 (no owner file is edited) and RR-0570 (the readers list).

2026-12-11 taken on the board at lane launch (lane mctools541, worktree /Users/brettpreston_macmini/Buildo-wt-mctools541, branch wf2/mctools541), RR-0240

## References
- docs/reports/reviews/task-541/GROUNDER-PLAN.md
- docs/reports/reviews/task-541/TRIAGE-PLAN.md
- docs/reports/reviews/task-541/seat-integration-1.md
- docs/reports/reviews/task-541/seat-reality-check-1.md
- docs/reports/reviews/task-541/seat-regression-1.md
- compliance:agents-s5-1to3 docs/specs/00-architecture/08_agents.md
- compliance:agents-s7-s11 docs/specs/00-architecture/08_agents.md
- compliance:eng-all docs/specs/00_engineering_standards.md
- compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
- compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
- compliance:ms-1 backlog/milestones/m-3 - increment-1·d-detached-house-+-shared-report-page-.md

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
- RR-0480 phone test: onboarding flag for one test user on the local test database — "approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2510)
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
- RR-0666 loop check accepts prereg plus the card task file; rule-list row for loop records
- RR-0743 Migration 338: the measured seven-row write is enough for the storage-sizing line
- RR-0746 task-489 major street row shows the stored value; task-495 roof pairing stays in tests
- RR-0749 task-501 builds the measure first; the child process and its plan review findings go to task-505
- RR-0762 task-506 three review parts and Not yet available on Options 4 to 8; task-498 the cut, the wide push check and the fold rules; the count card cut from task-130
- RR-0763 task-498 four review parts; the houseplex floor and its migration cut from task-130 into its own card; one typed GO may cover migration 338 and the new migration
- RR-0758 task-130 the houseplex minimum of 2 units is a new stored setting with its migration; the count is dropped from the card
- RR-0768 answers list: houseplex garden suite hidden too; task-499 switch points 1 to 13 as recommended
- RR-0769 answers: semi animation card; houseplex garden suite hidden too; task-499 switch points
- RR-0165 Answer ONE-5
- RR-0771 task-499: screen reader, Reduce Motion, 30 frames a second, the server's off as the switch
- RR-0772 Option 6 name in the report
- RR-0770 animation check list is fixed content
- RR-0773 animation names route and lookup endings
- RR-0775 task-508 witness re-capture on the test stack
- RR-0779 overnight re-capture: ten items approved, tracking card
- RR-0777 task-503: Option 5 name, the All the numbers rows, landing names
- RR-0786 icon approved; five counters; one dev pass; two GOs; the capture trap
- RR-0785 task-512 questions approved: two-tone wordmark, mock size, task-510 line, image script
- RR-0794 the approved report design is draft v3
- RR-0166 Answer ONE-12
- RR-0799 the report value ladder
- RR-0803 task-132 size
- RR-0741 ridge the other way
- RR-0656 costs read Not yet available
- RR-0804 roof pairing table stored now on task-130
- RR-0805 one bounded push of d3ca67d6c approved; the small test fix goes by the small-fix card path, not an orchestrator commit
- RR-0922 the phone draws report pictures with expo-image, added to the closed component list (task-485 Q1); task-522 round 2 in three parts; the down chevron icon
- RR-0923 signed-in customers are shown the report's main pictures through short-lived server-signed links (task-485 Q2); delivery to be best in class
- RR-0989 the six named departures are dropped from task-485; the card matches the most recent mock
- RR-1096 Migration 342: the measured rolled-back write is enough for the storage-sizing line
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
m-3 Increment 1·D Detached house + shared report page [1]

### Description

Increments 1-2: detached house

### Problems
- Customer report returns nothing (page:null until MB-44) (~/Buildo-scratch/plan-gen/out/finalplan.json:1426) "Customer report returns nothing (page:null until MB-44)"
- All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:1433) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:1441) "Display-text registry empty, so the renderer throws"
- Report declaration generated from the catalogue, not designed (design-fit) (~/Buildo-scratch/plan-gen/out/finalplan.json:1447) "Report declaration generated from the catalogue, not designed (design-fit)"
- CoA: no owner, no catalogue rows (~/Buildo-scratch/plan-gen/out/finalplan.json:1453) "CoA: no owner, no catalogue rows"
- Dated note 2026-12-09 (M-246, prior text kept; task-534 RECORDS.SWEEP, lane mcrecords534; this direct edit allowed by RR-1008, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5350, operator, verbatim: "yes. the planner can update the milestones"; the problem lines above stay as written): "Customer report returns nothing (page:null until MB-44)" is overtaken: the report shell, task-484, is BUILT (fold 09b43367a). "All-lot headline fill not built (MB-38)" is overtaken: the 2026-11-18 storage ruling computes a lot's numbers on its first open and stores them, with no all-lot fill (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:702-705; McStorage policy v2, backlog/docs/doc-16). "Report declaration generated from the catalogue, not designed (design-fit)" is overtaken: task-345 built the report page table that gives every gap of the approved report its task (fold cf2f16acf). "CoA: no owner, no catalogue rows" is overtaken: task-188 built the CoA catalogue rows (fold be89b3751). RR-1001, asked "5. Move the cost card from the launch milestone into 1·D?", operator, verbatim: "5. y": the cost card, task-277, belongs to 1·D (m-3), not to the launch gate (the card's own milestone field is not changed by this note). RR-1001 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5309), asked "1. Merge into the 12 cards above?", operator, verbatim: "As per teh Questions. yes - but which milestone do they go into and is this updated". The 12 cards are a proposal in ~/Buildo-scratch/lanes-20261209/COVERAGE-MAP-20261209.md, not built and not yet placed in milestones. RR-1005 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5333), operator, verbatim: "Well let's stick with the side view images and then get the picture tuner and use the picture tuner to create them now." RR-1006 (:5338), verbatim: "We need to record this stadnardization policy as well.  This should be held in McFrotnend or McReport as our standard and the Mcokc report should note this as well - so there is no confusion". RR-1007 (:5344), verbatim in part: "We have a number of things for the handbook - standard forms for the costs, main image, side view, top view, blueprints, bylaw variances. We need to ensure the McFront-end handbook reflects the mock report design." The side view is a saved image on every option, and the standard is to be held in the McFrontend handbook; neither is written yet.

### Project objectives
- Objective: finish a completed project, a database that works and is ready (operator 2026-11-17) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "our objective is to finish a completed project ie a database that works and is ready"
- The database exists to service the designed report, details and search page (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "the database is created to service the existing report and details as clairfied in the McFrontend. This includes the search page"
- A task that serves neither a designed element nor a supporting function is most likely not relevant (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "If the ultimate numbers are not servicing this... or a supporting function the task most likely is not relevant or feeds old code"
- Five principles, keep it simple, no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3) "standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep"
- One plan only (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "we need one plan - we can only execute one plan"

### Increment objectives
- Increment 1 adds the detached house core numbers only; cases are the 25 golden cases (origin:.cursor/MCBYLAWS-QUEUE.md:87) "Detached house, core numbers only"
- Increment 2 adds the clause-required refinements only (origin:.cursor/MCBYLAWS-QUEUE.md:88) "Detached house, clause-required refinements only"
- What the customer sees: Option 1 pitched roof and Option 2 flat roof (~/Buildo-scratch/lanes-20261117/req-elements/elements-by-inc.json:3) "Detached house (Option 1 pitched roof, Option 2 flat roof)"
- The shared slice pieces are built once with this first slice (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "the route (MB-44 W), the headline table (MB-38), the text registry, the cost capture, the CoA mechanism, the check"

### Deliverable
- Done means the scenario works for a customer on a real lot on the real page (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "An increment is done only when, on a real lot on the real page"
- The nine parts: engine rows, storage as ruled, page section and binding, display text, public route, cost line, CoA per option, search hand-off, measured check (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "(1) engine rows right (answer key); (2) stored as ruled"
- Measured population: the designed element is populated, counted on the admin/tester page (~/Buildo-scratch/lanes-20261117/replan/SCENARIO-SLICES.md:44) "P12 Measured population"
- Measurable check: 1.6: Measured check C-1 = the existing L3b design-fit check: every stored headline field is a value or a  (~/Buildo-scratch/plan-gen/out/finalplan.json:1363) "Measured check C-1 = the existing L3b design-fit check: every stored headline field is a value or a "
- Problem closed at the end of this group: Customer report returns nothing (page:null until MB-44) (~/Buildo-scratch/plan-gen/out/finalplan.json:1426) "Customer report returns nothing (page:null until MB-44)"
- Problem closed at the end of this group: All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:1433) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Problem closed at the end of this group: Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:1441) "Display-text registry empty, so the renderer throws"
- Problem closed at the end of this group: Report declaration generated from the catalogue, not designed (design-fit) (~/Buildo-scratch/plan-gen/out/finalplan.json:1447) "Report declaration generated from the catalogue, not designed (design-fit)"
- Problem closed at the end of this group: CoA: no owner, no catalogue rows (~/Buildo-scratch/plan-gen/out/finalplan.json:1453) "CoA: no owner, no catalogue rows"

### Specs
- Spec 08 agents (11.8 McIncrement recipe, 11.9 ticket header): origin:docs/specs/00-architecture/08_agents.md (process every increment follows)
- Spec 137 McQueue (status line, rules 1-12): origin:docs/specs/00-architecture/137_mcqueue.md (where each task lives and how its status is kept)
- Spec 122 pipeline step optimization: origin:docs/specs/01-pipeline/122_pipeline_step_optimization.md (step standard (Airtight V3))
- Spec 124 step standard policy and 124a appendix (Airtight V3 register rows): origin:docs/specs/01-pipeline/124_step_standard_policy.md (register rules every step change meets)
- Spec 132 step standard handbook: origin:docs/specs/01-pipeline/132_step_standard_handbook.md (the Airtight V3 handbook)
- Spec 133 by-law handbook: origin:docs/specs/01-pipeline/133_bylaw_handbook.md (by-law step rules)
- PROTOCOL.md research and build protocol: ~/Buildo-scratch/panel-tools/PROTOCOL.md (lenses 1-9, design fit, operating rules)
- PLAN-PROTOCOL.md scenario slices (done-definition, the 9 parts): ~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md (what done means for an increment)
- McSTORAGE-RULINGS.md (ST-1..ST-8): ~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md (storage rulings)
- SCENARIO-SLICES.md (section 0a re-cut, 0c checklist): ~/Buildo-scratch/lanes-20261117/replan/SCENARIO-SLICES.md (the nine slice parts per scenario)
- MORNING-DECISIONS.md: ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md (operator rulings, newest at the bottom)
- ONE-SITTING.md (open questions, numbered): ~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md (every open ruling)
- Spec 78 optimal lot configuration: origin:docs/specs/01-pipeline/78_optimal_lot_configuration.md (building-type rules and report fields)
- Spec 131 lot configuration policy (LC rules): origin:docs/specs/01-pipeline/131_lot_configuration_policy.md (CoA and renovation status rules)
- Spec 126 MaxBLD surface standard: origin:docs/specs/02-web-admin/126_maxbld_surface_standard.md (report bindings and display text rules)
- Spec 135 McFrontend decisions register: origin:docs/specs/02-web-admin/135_mcfrontend_decisions_register.md (FE rules for report elements)
- Spec 88 parcel cost model: origin:docs/specs/01-pipeline/88_parcel_cost_model.md (cost lines)
- Spec 89 parcel cost model tool (search): origin:docs/specs/02-web-admin/89_parcel_cost_model_tool.md (search parser rules)
- Spec 100 mobile parcel cost tool: origin:docs/specs/03-mobile/100_mobile_parcel_cost_tool.md (mobile payload tiers)
- McFrontend phase1 open-questions.md (report rulings): ~/Buildo-scratch/mcfrontend/phase1/open-questions.md (dated report rulings)
- REPORT-LAYOUT-BRIEF-v4.md (superseded where CHANGES.md differs): ~/Buildo-scratch/mcfrontend/fields/REPORT-LAYOUT-BRIEF-v4.md (B-sections per element)
- MF-83 plan (Daylight colour ruling D-1): ~/Buildo-scratch/mcfrontend/MF-83/plan.md (colour entry and condition at line 219)
- req-rulings/CHANGES.md (report element rulings after the brief): ~/Buildo-scratch/lanes-20261117/req-rulings/CHANGES.md (later rulings win over the brief)
- elements-by-inc.json (per-scenario report element list): ~/Buildo-scratch/lanes-20261117/req-elements/elements-by-inc.json (what the customer must see)
- LOT-VIEWS-RULE.md: ~/Buildo-scratch/mcfrontend/report-themes/LOT-VIEWS-RULE.md (lot view drawing rule)
- Report Theme B · Daylight model (latest drawn mock; local report-themes/pub/B.html): https://claude.ai/artifact/LRAd9sbNHxyoDWhBcyZpyJ (latest drawn report; the current report = this mock + later rulings, base confirmed by the operator 2026-11-18)
- Daylight B Report Colours: https://claude.ai/artifact/N91HBpVkcX24DRcCMNVX4p (report colour keys)
- Fixed Image Candidates: https://claude.ai/artifact/RyQ7nMKmMXtdkzerixu8gQ (fixed option pictures)
- inc-plan/1-2 (review, sitting, push contents): ~/Buildo-scratch/lanes-20261117/inc-plan/1-2/SITTING.md (the increment plan reviewed under the protocol)
- mcbylaws inc2 open-questions: ~/Buildo-scratch/mcbylaws/inc2/open-questions.md (increment 2 decisions)

### Rulings
- Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- Launch means users on the live customer report, not tester preview (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:568) "LAUNCH = users on the live report"
- McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- Colour ruling D-1 (2026-11-14): the built report must look like the Daylight B mock; this is a colour ruling, not a whole-layout approval (~/Buildo-scratch/mcfrontend/MF-83/plan.md:219) "the built report must look like the Daylight B mock"
- Earlier approval: dark mock v21 (2026-11-10); superseded for colour, summary, gallery, lot views and See details sheets by the later theme and rulings (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:866) "2026-11-10 mock v21: APPROVED (operator, verbatim)"
- Theme ruled: Daylight B (light) with the summary at the top (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1094) "RULING: report theme = B Daylight model (with the options-at-a-glance summary)"
- Report base confirmed by the operator: the published Report Theme B · Daylight model + the later rulings (CHANGES.md); identity of the published page vs pub/B.html being checked (REPORT-DELTA) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:665) "I have the artifact Report Theme b - Daylight  model"
- Increment 2 adds the main-wall share caps only (2026-11-03, Q1 option a); street-side yard and front-yard averaging were already in (origin:.cursor/MCBYLAWS-QUEUE.md:88) "increment 2 adds the main-wall share caps (x.40.10(2)) only"
- Cost tile carries no confidence pill; size tile keeps its badge (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1088) "fine lose the pill but everything else stays that lien"
- Can you build bigger shows Not yet evaluated until MB-38/MB-44; no feeding of the legacy variance model (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1124) "numbers wait for MB-38/MB-44"
- Status word where no row is stored: Not yet estimated; never 0 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:592) "amend M-367 label to"
- FSI cap line stays in See details (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1145) "FSI cap line stays in See details"
- Open question 5 (ONE-SITTING.md): MB-44 order and the three dated notes W needs (RESOLVE R10, R11, R12), plus wiring What-we-checked into the route (gap Q (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:15) "MB-44 order and the three dated notes W needs (RESOLVE R10, R11, R12), plus wiring What-we-checked into the route (gap Q"
- Open question 12 (ONE-SITTING.md): Gap Q1 (1.4): fix the two search-parser defects (street direction guard, unit-token strip) before launch? (a) yes, with (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:22) "Gap Q1 (1.4): fix the two search-parser defects (street direction guard, unit-token strip) before launch? (a) yes, with"
- Open question 13 (ONE-SITTING.md): Gap Q3 (1.1): customer rule for lots under 50 m2 or over 5,000 m2: (a) show the not-evaluated state with one closed reas (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:23) "Gap Q3 (1.1): customer rule for lots under 50 m2 or over 5,000 m2: (a) show the not-evaluated state with one closed reas"
- Open question 17 (ONE-SITTING.md): Gap Q8 + Q11 (1.5, and the permits.storeys chain 7.7, 7.8, 7.9, 7.23): serve null for storeys 0 (key kept, Spec 100 Tier (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:27) "Gap Q8 + Q11 (1.5, and the permits.storeys chain 7.7, 7.8, 7.9, 7.23): serve null for storeys 0 (key kept, Spec 100 Tier"
- Open question 20 (ONE-SITTING.md): Q-COA and Q-COAN (CO.1, CO.2: on the critical path): (a) status-only CoA rows land in the increment 8 seed window and nu (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:35) "Q-COA and Q-COAN (CO.1, CO.2: on the critical path): (a) status-only CoA rows land in the increment 8 seed window and nu"

### Storage set-up
- McStorage policy v2: a lot's numbers (main page and See details) are computed on first open from the search page (behind the 35 s loading screen), on track, or on owner input; stored with the stamp (Layer 2 table_version, evaluator_version, settings sha); a stale record is never served and is recomputed; no record for unopened lots; no all-lot fill (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:704; ~/Buildo-scratch/lanes-20261117/storage-policy/McSTORAGE-POLICY-v2.md) "undefined"
- Loading screen: starts at the search pick, waits for the numbers up to 35,000 ms (LOAD.1 to LOAD.3); skipped for a re-opened lot (its record is read); no screen for owner input or the Tracked Lots list (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:696; ~/Buildo-scratch/mcfrontend/MF-62/plan.md:44) "undefined"
- Page parts shared by all scenarios (header, summary, About this lot, lot-size box, See details rows) are in the same record (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:700) "undefined"
- ST-5 AMENDED 2026-11-18 (store on first open; prior text kept, superseded where it conflicts) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:126) "undefined"
- ST-6 AMENDED (one list, record columns of an opened lot) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:153) "undefined"
- ST-3 AMENDED (Layer 3 sizing line and room check for the opened-lot store) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:75) "undefined"

### Register rulings of this group (operator words)
- RR-0012 2026-11-15: Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- RR-0014 undated: McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- RR-0028 undated: Cost tile carries no confidence pill; size tile keeps its badge (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1088) "fine lose the pill but everything else stays that lien"
- RR-0044 2026-11-18: Search pages come first in the plan, before increment 1 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:673) "the search pages should be even before the increment 1"
- RR-0137 2026-11-18: For increments 1b-10: all tasks present to fulfil each increment's objectives and deliverables (rulings most relevant, McStorage policy, compliance, project objectives; ensure relevancy); tasks optimised holistically, then within each increment, updated in the plan (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:729) "ensure all tasks are present to fufill the increments objectives and deliverables"
- RR-0143 2026-11-18: Concept photo lot-size bands: six bands, under 1000 sq ft, 1000-2000, 2000-3000, 3000-4000, 4000-5000, 5000+ (operator answer IMG-1 b; replaces the three-band rule) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "IMG-1 b, note: "Under 1000 sq ft 1000-2000,2000-3000,3000-4000, 4000-5000, 5000+""
- RR-0144 2026-11-18: Stored lot records are purged after 90 days unopened (operator answer PRG-1 a); tracked lots are never purged while tracked (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "PRG-1 a (purge after 90 days unopened)"
- RR-0145 2026-11-18: Tracked lots are refreshed in the background when the stamp moves (operator answer TRK-1 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "TRK-1 a (background refresh of tracked lots when the stamp moves)"
- RR-0154 2026-11-18: When a task completes the next ready task starts at once; a task blocked on an operator question goes to the answer page and work moves to the next unblocked task; nothing waits idle. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:754) "it should pull the next task as something completes or move to the next task if a question remains"
- RR-0165 2026-11-18: MB-44: T now, per-increment checks now, W built after J9 in increment 8, with the three dated notes (RESOLVE R10, R11, R12), as recommended (ONE-5 y) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "ONE-5 "y""
- RR-0167 2026-11-18: Lots under 50 m2 or over 5,000 m2 show the "Not yet evaluated" state with one closed reason and no number (1.1) (ONE-13 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "ONE-13 a"
- RR-0174 2026-11-18: Loading screen: the animation always runs its full set length (report_check_min_ms = 35,000 ms, default and maximum); the button to open the report shows when the lot's numbers are ready, at any time after the animation completes. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:779) "the animation still needs to be complete.. the button shows when its ready - anytime after the animation completes"
- RR-0176 2026-11-18: Loading screen: the animation keeps its own length (23 s today, may change later) and always runs to completion; the button to open the report shows only when the report AND See details are loaded, however long that takes (no 35 s cap); the 35,000 ms setting change (LOAD.3) is not needed now. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:785) "yes that is correct"
- RR-0178 2026-11-18: MB-44: T now, per-increment checks now, and the customer read module W (1.3) built NOW in Increment 1 (not after J9 in increment 8), because McStorage policy v2 computes at the search pick (MD:704). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:789) "1. it has to happen now - read the objectives"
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
- RR-0215 2026-11-19: Images round 4: sets A and D only; every option and the corner/through lot variants; basement seen through the land; one rotation, one plane thickness, one palette across sets and options. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:857) "Set A and Set D were the best overall"
- RR-0217 2026-11-19: Concept photo gallery: three concept photos per scenario, each a different idea; options 1 and 2 add the 1,500 / 3,000 / 5,000 sq ft sizes. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:861) "we need three each"
- RR-0219 2026-11-19: Backlog-home plan v8 is authorized (PLAN LOCKED): loader + three gates + Backlog's browser; D1-D5, D7-D10 as recommended; every relevant spec note lands; every imported task carries all available information; the 1·A tasks are updated or removed against the plan through the panel. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:871) "approved. ensure that all the relevant specs are updated and all the increment tasks with all the new information that can be given to the tasks"

### Compliance codes in use
- PAN: Panel lenses on every plan item: compliance, grounding, reality, options, regression, integration, surrounding work, then final check (~/Buildo-scratch/panel-tools/PROTOCOL.md:9)
- FIVE: Five principles: standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3)
- SC: Simplicity guard: a task is added only if it fills one of the nine slice parts or one supporting function, with a source (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:25)
- STAT: One status line per row, replaced in the same commit as the work (Spec 137 rules 1 and 3) (origin:docs/specs/00-architecture/137_mcqueue.md:45)
- BLD: Build on the tip: red tests first, then code, through the real hooks (MCINC-4) (origin:docs/specs/00-architecture/08_agents.md:490)
- HS: Hooks plus the full suite on the current origin tip before anything is called ready (MCINC-4) (origin:docs/specs/00-architecture/08_agents.md:490)
- DN: A ruling enters its row as a verbatim dated note, prior text kept (M-246; Spec 137 rule 10) (origin:docs/specs/00-architecture/137_mcqueue.md:109)
- FIT: Design-fit gate: every stored or built value maps to a designed McFrontend element or a named supporting function; every designed number bound, served, populated (~/Buildo-scratch/panel-tools/PROTOCOL.md:25)
- BYL: McBylaws process: by-law step conversion; queue row first; no code names a zone, scenario or regulation id (M-61) (origin:.cursor/MCBYLAWS-QUEUE.md:100)
- STO: McStorage rulings ST-1..ST-8: headline record per (parcel, option); detail on demand; long form for bounded cohorts only (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:130)
- MCP: McProof: scope and answer key first, hand-derived from the by-law text; disputed items walked one at a time (Spec 08 11.8 MCINC-1) (origin:docs/specs/00-architecture/08_agents.md:486)
- DDV: Data-driven validation: test readings against permits, CoA and past research before asking the operator (operator 2026-10-31) (~/.claude/projects/-Users-brettpreston-macmini/memory/data-driven-bylaw-validation.md:3)
- AV3: McDonald's Airtight V3: the step standard (Spec 122/124/132 path); no exception paths; calcs as data, switches, tests first (origin:docs/specs/01-pipeline/124_step_standard_policy.md:250)
- RDG: Every reading we made ourselves carries a confidence and an evidence pointer (M-481) (origin:docs/specs/01-pipeline/69a_mcbylaw_register.md:624)
- ID: Claim every MF, FE, MB, migration, prereg round, D and M number in the ID ledger before use (MCINC-8) (origin:docs/specs/00-architecture/08_agents.md:496)
- REN: Relay check: a claim that nothing covers it is checked by a grep of the full record and the search is quoted (~/Buildo-scratch/panel-tools/PROTOCOL.md:48)

### Documents
- Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md
- McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md#L34) and docs/reports/plan-import/raw/2026-11-19/elements-by-inc.json#1
- McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md#L109-L109 and docs/reports/plan-import/raw/2026-11-19/storage-by-group.json#1

## Document sections
Cap: 120 KB in total, 12 KB per block (document blocks below; an omitted block costs its notice against the total); a block that would pass the total is listed as omitted. Sections named in a link (#L<n>-<m> or a section title) are read; with none named, the first 12 KB.

### Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md (not readable: ENOENT; read it at Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md)

### McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md (not readable: ENOENT; read it at McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md)

### McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md (not readable: ENOENT; read it at McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md)

## Decisions naming this task
- RR-0480 phone test: onboarding flag for one test user on the local test database (names RR-0480) — "approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2510)

## Prior reviews and lane reports
### task-541 (this task)
- docs/reports/reviews/task-541/FINDINGS-PLAN.md
- docs/reports/reviews/task-541/FOLD-CHECK.md
- docs/reports/reviews/task-541/GROUNDER-PLAN-2.md
- docs/reports/reviews/task-541/GROUNDER-PLAN.md
- docs/reports/reviews/task-541/TRIAGE-PLAN.md
- docs/reports/reviews/task-541/seat-integration-1.md
- docs/reports/reviews/task-541/seat-reality-check-1.md
- docs/reports/reviews/task-541/seat-regression-1.md
### task-540 (dependency)
- docs/reports/reviews/task-540/FINDINGS-PLAN.md
- docs/reports/reviews/task-540/FOLD-CHECK.md
- docs/reports/reviews/task-540/GROUNDER-PLAN-2.md
- docs/reports/reviews/task-540/GROUNDER-PLAN.md
- docs/reports/reviews/task-540/TRIAGE-PLAN.md
- docs/reports/reviews/task-540/seat-integration-1.md
- docs/reports/reviews/task-540/seat-reality-check-1.md
- docs/reports/reviews/task-540/seat-regression-1.md
- docs/reports/lanes/2026-12-11/mctools540/REPORT.md (lane report naming task-540)

## Dependencies
- task-540 TOOLS.PROCESS - the review switch (single reviewer by default, lens one value away), drifting pins in the commit quick run, no second output round, mechanical files, LOW and NIT piled, grounder dry run, fold at close (RR-1084, RR-1086) · status: BUILT
  final summary: task-540 (TOOLS.PROCESS), lane mctools540. Commit 1 f0fd6a606 (J): the loop gate exempts a pre-registration committed alone at the commit of a one-head merge (RR-1095). Commit 2 0f3816cf8 (A, H): the pin route runs drifting pin tests at the commit; the report-page expiry floor; budget re-measured within the unchanged limits (24.23 s, 35.02 s). Commits 3 and 4 joined 08573419f (B, D, E, G; ruled by Sonnet-Grounder-540-Split): a confirmed fix stands without round 2 (FIX-CHECK.md), LOW and NIT citing only docs/reports are piled by default, save-report --dry-run, and the review switch REVIEW_FORM (single by default, lens one value away, read at the launch commit). Commit 5 7219b7f16: the Spec 08 and Spec 137 dated notes and the several-lane id check in MCINC-8. STATION PASS on 7219b7f16; review range 166,378 characters; output review in the lens form (this lane's launch holds no REVIEW_FORM). Status BUILT, not DONE: DoD #7 (DONE evidence) and #9 (principles; the card names none) stay open.

Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 9 pile; grounder docs/reports/lanes/2026-12-11/mctools540/GROUNDER.md; triage docs/reports/lanes/2026-12-11/mctools540/TRIAGE.md
