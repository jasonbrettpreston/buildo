---
id: TASK-541
title: >-
  TOOLS.PLAN - the plan-stage tools: a readers list, a failure-path checklist,
  mock and ruling values by script, ids re-checked at refresh, database steps
  state their grants (RR-1084, RR-1085)
status: LATER
assignee: []
created_date: '2026-12-11T15:18:00Z'
updated_date: '2026-12-11T21:09:00Z'
labels:
  - LANE-RECORDS
milestone: m-3
dependencies:
  - TASK-540
priority: high
type: fix
project: McIncrement
ordinal: 212210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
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

Files: scripts/analysis/plan-readers.mjs, scripts/analysis/rule-lists.mjs, scripts/analysis/backlog-brief.mjs, scripts/analysis/backlog-lane.mjs, scripts/hooks/check-lane-close.mjs, docs/specs/00-architecture/137_mcqueue.md, src/tests/backlog/plan-readers.logic.test.ts, src/tests/backlog/rule-lists.logic.test.ts, src/tests/backlog/backlog-brief.logic.test.ts, src/tests/backlog/check-lane-close.logic.test.ts, src/tests/backlog/backlog-lane.logic.test.ts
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
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The readers list, given a Files line, prints each reader with file:line, grouped as importer, test, snapshot or golden, count or pin, and generated output with its generator. It writes no file outside the evidence folder.
- [ ] #2 Replay: run on task-485's Files line (docs/reports/reviews/task-485/context-r1.md:59) at the commit before its fold, it lists the five props goldens and the other files the grounder found. The grounder's file (docs/reports/reviews/task-485/GROUNDER-PLAN.md:19) names the golden finding, where the plan said "no stored snapshot moves". The list must show mobile/src/constants/reportPage.ts:120 and its goldens. The test fixture is that range.
- [ ] #3 plan-prep review refuses a plan whose readers list holds a path that is neither on the Files line nor named "not changed, <reason of 30+ characters>". A red-then-green test exists.
- [ ] #4 plan-prep review refuses a plan without the failure-path block, or one with a missing case line. Tested in both directions. backlog-brief --planner prints the block.
- [ ] #5 A plan quoting a mock value or ruling text absent from its source file is refused. One quoting a present value passes. The copy tool returns the exact line.
- [ ] #6 plan-prep refresh and the launch dry run refuse a plan claiming an id with an owner other than the plan's lane, or a migration number already in migrations/. A test uses a fixture ledger. No ledger file is edited.
- [ ] #7 A plan adding a table with no grants and RLS statement is refused. One with it passes.
- [ ] #8 Every new rule line sits once in the spec. The existing tests in src/tests/backlog/ stay green. The real commit hooks pass.
<!-- AC:END -->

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
# PLAN-541-v1: TOOLS.PLAN. The plan-stage tools: a readers list run by plan-prep review, a failure-path block, mock and ruling quotes found by script, claimed ids re-checked by the launch gate (the launch, its dry run and plan-prep refresh), and a grants and row-level-security line for a new table (RR-1084, RR-1085).

**Board HEAD:** 3ed59a67205612605a1254d779bfc0e2372246fa. Every cite below was re-read at this head. It is after the task-540 fold (eec6fe0cb), so every rule-lists.mjs, check-lane-close.mjs, backlog-brief.mjs, backlog-lane.mjs and 137 cite is the post-540 text.

**Card:** type fix. Lane mctools541, label LANE-RECORDS, milestone m-3, priority high. Lane folder: docs/reports/lanes/<date>/mctools541/.

**Review form:** REVIEW_FORM is 'single' at this head (scripts/hooks/check-lane-close.mjs:583), and this card is type fix. So the lane launches in the single form that task-540 left:
- in-out-single.txt;
- one reviewer, launched with `backlog-brief.mjs --reviewer`;
- FIX-CHECK.md for a fix after Reviewed;
- the pin route at commit.

**Files line:** no change. The card's Files line is the one list, in the Description (trap 10).
- No generated output moves (section 3.7).
- scripts/analysis/backlog-lane.mjs is expected to stay unchanged (section 3.4). It stays listed: a listed path that is not staged is allowed.

**Ids claimed:** none.

Known traps: Spec 137 §7.6 sha256:dd765dcdab10

## 0. Rules and rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md)

- **RR-1084** (MD:5884): "1-4 yes. Let's do one card for 5.  which is more valuable or can we done both on one card.  Teh test make sense to the report page but we need flexibility to continually update the report page if we make changes. Thoughts. Pushing".
- Item 5 ("Plan-stage tools and front-end tests: plan them as cards?") is one card.
- **RR-1085** (MD:5889): "CArd 1 tooling - let's run it first and then CArd 2 plan stage tools - let's run it second in the tooling lane".
- Its Ruled line names four tools: "the readers list, the failure-path checklist, mock and ruling values copied by script, ids re-checked at refresh".
- The database line (P5) is not in that list. It is built because the card names it (DoD #8).
- The log's Reading: the report-page tests are not placed by this card.
- **RR-1091** (MD:5921): "Both tooling cards should have TASK numbers and lane lables.  Start Tooling TASK 1 and have Tooling TASK 2 Next. ..."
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

## 1. Size (GUESS, characters of review diff)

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

## 2. Running lanes and the landing rule (Spec 137 §7.4, :218)

Live lane worktrees at this head (git worktree list):
- mcdb496 (task-496, Files `.cursor/MCBYLAWS-QUEUE.md`). It covers no path this card changes.
- mcdb100, mcengine191, mcreport485, mcreport520, mcreport525, mctools538, mctools539 and mctools540. These are folded or closed lanes. NOT VERIFIED for each one beyond `backlog-fold.mjs --push-check`, which printed "no lane blocks a push".

The landing rule:
- This card changes none of base_ref, finished_statuses, protected_paths or exempt in scripts/analysis/rule-lists.json, so R5 does not refuse its fold.
- No plan cite is into a file a running lane changes (trap 4).
- task-542 (LATER, depends on this card) shares check-lane-close.mjs, rule-lists.mjs and 137. It is planned after this fold.
- The cards waiting on the board (task-542, task-547, task-548 and others) are unaffected until their next plan review. The new blocks are checked at plan-prep review only, like the traps (7.6), and the 7.6 hash line changes for them then (section 5).
- The ids check runs in the gate for every waiting card, but only on a plan that carries an `Ids claimed:` line. No waiting plan carries one today (the form is new), so no waiting launch is refused by it.

## 3. What changes, item by item (functions and lines at 3ed59a672)

### 3.1 P1. The readers list (new scripts/analysis/plan-readers.mjs)

**Today:**
- No tool exists. A grep of scripts/ for "readers", "impact" and "who reads" finds none.
- The Files-line side is checked by scripts/hooks/check-task-files.mjs. The reader side is checked only by the seat prompt of RR-0570.

**Reused, read only (none of these files changes):**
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
- It writes nothing without `--out`. `--out` is refused unless it is a path directly inside docs/reports/reviews/<task>/ (AC#1).
- An entry that is a directory or a glob expands to the tracked files it covers at the rev.

It prints one section per group. Each reader line is `<reader path>:<line>  <Files path it reads>  <how>`. The groups:
1. **importer.** A non-test file with an import, require, dynamic import, mock or re-export specifier that resolves to the Files path. Resolution is by grep on the file stem, then the specifier is resolved against:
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

`--cite <path>:<line>` prints:
- that line's text at the rev;
- the nearest preceding top-level `export` line (the export that holds it);
- the importers that name that export.

plan-prep review passes every `path:line` token in the plan field whose path is on the Files line as a `--cite`.

**Stated limit:**
- A reader is found only by grep, one hop. A path built from strings at run time, or a reader of a reader, is not listed (the "wrong assumption" class of the card).
- The writers are the fold's set only.
- The tool lists readers. It does not judge them.

**Exports:**
- `readersOf({ root, rev, entries, cites })`, which returns `{ groups, cites }`;
- `renderReaders(result)`;
- `unexplainedReaders({ result, entries, planField })`.

**The refusal (AC#3).** In `reviewPhase` (rule-lists.mjs:744), after the knownTrapsError refusal (:759-762) and before `notDirty()` (:763):
- plan-prep review imports plan-readers.mjs dynamically (the precedent of the check-lane-close.mjs import at :805) and runs `readersOf` on the card's Files line at the board HEAD.
- It refuses when any reader path (groups 1 to 5; never a writer script itself) is neither covered by a Files entry (`coveredBy`) nor named by a plan line `<path>: not changed, <reason of 30 or more characters>`. A path ending in / covers the files under it.
- The refusal names the first five such paths and the count, and prints the command that lists them.
- On a pass, outside --dry-run, it writes `READERS-PLAN.md` into the evidence folder for the seat and the grounder. This is the FINDINGS-PLAN.md precedent (:810): rewritten by each review run, and the earlier one stays in history once committed.
- The name is not `plan-*.txt`, so the gate never reads it as a lens output (check-lane-close.mjs:1044).

### 3.2 P2. The failure-path block

**Today:** `knownTraps` (rule-lists.mjs:73-86) reads 7.6 and counts the numbered lines. `knownTrapsError` (:88-107) checks one line per trap. plan-prep review refuses at :759-762. Traps 8 and 13 touch null and placeholder values only.

**Change:**
- The 7.6 note (section 5) adds seven case lines `- failure case: <name>`: null, link expired, request fails, row absent, user not entitled, Reduce Motion, read error. They do not start with a digit, so `knownTraps().items` and the KT1 cap (backlog-brief.logic.test.ts:126-145) still count 14.
- `knownTraps` gains `cases`: the names on those lines, read from the same section text.
- New `failurePathsError(planField, kt, taskId)`, in the knownTrapsError form:
- one plan line per case, `<case>: applies, <where in the plan>` or `<case>: not applicable, <reason of 30 or more characters>`;
- the case name is matched case-insensitively;
- refused: no case line at all ("without the block"), a missing case, two lines for one case, an empty place, a reason under 30 characters.
- A board whose 7.6 lists no case refuses (fail closed).
- plan-prep review calls it right after knownTrapsError.
- The planner brief prints it with no code change: it prints `kt.text`, the whole of 7.6 (backlog-brief.mjs:47-59).

### 3.3 P3. Mock and ruling values by script

**Today:** none. Trap 13 (137:237) is text, and backlog-brief.mjs has no "mock" code.

**Where the sources are (verified):**
- Approved mocks are scratch files outside the repo, one per card. For example `~/Buildo-scratch/lanes-20261125/mcfixv2-465/MOCK-465-approved.html` (cited by 126_maxbld_surface_standard.md) and `~/Buildo-scratch/mcfrontend/fields/REPORT-MOCK-v21-APPROVED.html` (cited by .cursor/MCFRONTEND-QUEUE.md).
- So the plan names the file in the quote.
- The rulings log is ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md, one `## RR-NNNN` section per ruling.

**The marked forms.** One per line, anywhere in the plan field:
- `Mock: <file> "<exact text>"`. The file is repo-relative or starts with ~/.
- `Ruling: RR-NNNN "<exact text>"`.

**New `quoteErrors({ planField, root, home })`:**
- A Mock quote passes only when the file is readable and one of its lines contains the text exactly.
- A Ruling quote passes only when the RR-NNNN section exists (from its heading to the next `## `) and one of its lines contains the text exactly.
- No whitespace is squashed. The log keeps the operator's double spaces.
- Every failure is one refusal naming the quote. An unreadable source refuses (fail closed).
- Unmarked quotes are not checked. This is the stated limit, and the 7.6 note says quotes use the forms.
- The log path is `path.join(os.homedir(), 'Buildo-scratch/queues-20261113/MORNING-DECISIONS.md')`, the `STATION_LOCK` pattern (:964). Tests set HOME, as the save-report tests do (backlog-lane.logic.test.ts:770, :1432).

**The copy tool:** `node scripts/analysis/rule-lists.mjs quote (--ruling RR-NNNN | --mock <file>) --find "<text>"`.
- It prints each matching line as `<file>:<n>: <the exact line>`, and for one match the ready plan line.
- It exits 3 with one stderr line when nothing matches. It writes nothing.
- The usage line at :1549 gains `quote`. No test pins that text (grep).

plan-prep review calls `quoteErrors` after the failure-path check.

### 3.4 P4. Ids at refresh and launch

**Today:**
- `refreshPhase` (rule-lists.mjs:1229-1327) re-proves cites only (`repointCites` :1093, `proveMove` :1060).
- It returns "nothing to refresh" when `planGateAt` passes (:1257-1258), and otherwise ends in `launch()`, which is the launch dry run (:1252-1253).
- The launch gate is `planGateAt` (check-lane-close.mjs:1108-1127). It is called by the launch and its dry run (backlog-lane.mjs:97), by refresh (:1257) and by backlog-next --lanes (backlog-next.mjs:76, :95). None of them reads ~/Buildo-scratch/ids.
- The ledger check runs only before a push (~/Buildo-scratch/ids/check.mjs; README "Check (MCINC-8 ...)"; 08_agents.md:535).

**The plan line:** `Ids claimed: none` or `Ids claimed: MF-141, FE-70, MB-122, migration 347`. The kinds MF, FE and MB, and migration, are the ones the card names. D, M and round are out (section 9).
- New `idsClaimed(planField)` in rule-lists.mjs parses it.
- plan-prep review refuses a plan with no such line, two lines, or an unparsable token. The check is at review only, like the traps.

**New pure `planIdErrors({ id, lane, claims, ownerOf, migrations })`** in check-lane-close.mjs. For each claim:
- **mig-N or <kind>-N with no ledger folder:** refused, "<id> is not claimed in the ledger".
- **An owner file that is empty or absent:** refused.
- **An owner that does not name the lane:** refused, "<id> is owned by another lane: <first owner line>".
- The lane must appear as a whole word, or as wf2/<lane>. This is the README rule "names neither the branch nor the lane", made exact.
- **A migration number that is already a `migrations/<n>_*.sql` at the board HEAD:** refused, "migration <n> is already on the board: <file>".

**Wiring:**
- `planGateInner` calls it only when the plan field holds an `Ids claimed:` line that is not none. A plan without the line is untouched, so every existing gate fixture stays green.
- `planGateAt` passes:
- `ownerOf`, which reads `<home>/Buildo-scratch/ids/<kind>-<n>/owner` and gives null for a missing folder and '' for a missing file;
- the `migrations/` listing at HEAD.
- A missing ledger folder, when ids are claimed, is one refusal (fail closed).

So, with no other change:
- the launch and its dry run refuse (backlog-lane.mjs:97-98, exit 3);
- plan-prep commit's gate run refuses (rule-lists.mjs:936, :949-951);
- plan-prep refresh exits 3, naming the id in "the launch gate also refuses" (:1257, :1318-1324);
- backlog-next --lanes shows the card as not ready.

The ledger is read, never written: no mkdir, no write.

**backlog-lane.mjs needs no code change.** Its gate call already goes through `planGateAt`, and HOME is the test seam. If the lane finds a reason to touch it, the reason goes in NEXT.md first.

### 3.5 P5. Database steps

**Today:** no planner line. Evidence: task-97 (HIGH-FINDINGS-handback.txt:131, :184, :220 "A planner line: every new table states its grants and REVOKE").

**New `databaseErrors({ planField, entries, headHas })`** in rule-lists.mjs.
- **It applies when either holds:**
- the Files line names a `migrations/*.sql` path that is absent at the board HEAD;
- the plan text holds `CREATE TABLE` (case-insensitive).
- **Then the plan must hold one of these:**
- one line per table, `Table <name>: grants <text holding GRANT or REVOKE>; row level security <text holding "row level security" or RLS>`;
- or `Database: adds no table, <reason of 30 or more characters>`.
- **Each table named after `CREATE TABLE` in the plan needs its own Table line.**
- **Refused:** a missing line, a line missing either part, or a table with no line.
- **Stated limit:** a table added by a migration that is neither on the Files line nor written as CREATE TABLE in the plan is not seen.

plan-prep review calls it after quoteErrors.

### 3.6 Brief lines (backlog-brief.mjs)

**`--planner` (:42-63)** prints these after `kt.text` and before the traps line:
- `node scripts/analysis/plan-readers.mjs --task <id>`, and the `<path>: not changed, <reason>` form;
- the `Ids claimed:` form;
- the quote command.

The failure-path cases, the quote forms and the Table line are printed from 7.6 itself.

**`--grounder plan`** (grounderBrief, :283) gains one line: the readers list is `READERS-PLAN.md` in the evidence folder.

### 3.7 Generated outputs (trap 2)

- **docs/reports/generated/rule-lists-by-kind.md** does not move:
- the page renders only the lists a kinds row resolves (rule-lists.mjs:634-660);
- queue-137 is attached by no row (rule-lists.json:176, "no row attaches them");
- rule-lists.json and the templates are unchanged.
- The lane confirms with `node scripts/analysis/rule-lists.mjs page --check` after the spec edit (halt rule).
- **The system map** did not move when task-540 added scripts/hooks/pin-tests.mjs: the fold eec6fe0cb changed only precommit-budget.json under the generated outputs.
- The lane runs `node scripts/generate-system-map.mjs` in its worktree after commit 1. If `git status` shows 00_system_map.md changed, it restores the file and halts (Files line change through the orchestrator).
- NOT VERIFIED that a new scripts/analysis file is outside the map's listing.
- **docs/reports/generated/precommit-budget.json** does not move: no .husky file changes, so hook_sha256 is unchanged.

## 4. Tests written first

Each test is red by a refused commit attempt that stages only the tests and the card, saved as red-<n>.out, then green.
- A test fails at its own assertion. A new module is reached by a spawn or by a dynamic import inside the `it` body, so a missing file is an assertion failure and not a collection error (the task-540 red-3 note).
- Tests never read the real ledger or rulings log: HOME is a temp folder holding a fixture ledger and log (homeDir, backlog-lane.logic.test.ts:770).

### P1 (src/tests/backlog/plan-readers.logic.test.ts, new, SPEC LINK header to 137 §7.1)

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
- **R4:** an old rev that lacks a PIN_TESTS test does not throw.

### P2, P3, P5 and the ids line form (src/tests/backlog/rule-lists.logic.test.ts)

- **FP1:** `knownTraps` on the real 137 gives 7 cases and 14 items.
- **FP2:** `failurePathsError` refuses each case: no block, one case missing, a duplicate, a 29-character reason. It passes the full block.
- **Q1:** a Ruling quote present in its fixture RR section passes. One absent, one in another section, and an unknown RR id are refused.
- **Q2:** the same for Mock, plus an unreadable file.
- **Q3:** the `quote` CLI prints `<file>:<n>: <line>` and exits 0, or exits 3 with one stderr line, and writes nothing.
- **DB1:** a new migration on the Files line with no Table line is refused; with the line it passes. A CREATE TABLE name without its line is refused. `Database: adds no table, <30+>` passes.
- **IC1:** `idsClaimed` parses `none` and the four kinds and refuses a bad token.

### P4 (src/tests/backlog/check-lane-close.logic.test.ts)

- **ID1:** `planIdErrors` cases:
- a fixture owner naming the lane passes;
- another lane is refused, naming the id;
- no folder is refused;
- an empty owner is refused;
- a migration already in the listing is refused;
- a lane name that is only a substring of the owner text is refused.
- **ID2:** `planGateErrors` on a plan with no `Ids claimed:` line returns the same errors as before; the existing gate fixtures are untouched.

### plan-prep and the launch (src/tests/backlog/backlog-lane.logic.test.ts)

- **Re-pin:** the `ktBlock` helper (:767) gains the seven case lines and `Ids claimed: none`. This is the one helper every plan-prep fixture plan uses (:784, :807, :1282, :1382, :1386, :1390, :1913).
- Trap 7: it is the only exact plan form the change breaks.
- The traps-block refusals (:1391-1393) still fire first, because the new checks run after knownTrapsError.
- **PR1 (AC#3):**
- plan-prep review on a fixture whose Files path has a test importer not on the Files line is refused, naming it.
- With a `<path>: not changed, <30+>` line it passes the readers check, and READERS-PLAN.md is in the evidence folder.
- --dry-run writes nothing.
- **PR2 (AC#4):** a plan without the block, and one with a case missing, are each refused at review.
- **PR3 (AC#5, AC#7):** a bad Ruling quote is refused; a new-migration plan with no Table line is refused.
- **PR4 (AC#6):** with HOME holding a fixture ledger:
- the launch dry run of a plan claiming MF-900 owned by `lane: mcother` exits 3, naming MF-900;
- a claimed migration whose file is on the fixture board is refused;
- an owner naming the lane passes the ids check;
- `plan-prep refresh` on the same card exits 3 and names the id;
- the fixture ledger's bytes are unchanged after every case.

### Brief and spec (src/tests/backlog/backlog-brief.logic.test.ts)

- **PB1 (AC#4):** `--planner` prints every `- failure case:` line of the real 7.6, the plan-readers command, the `Ids claimed:` form and the quote command, and writes no file.
- **PB2:** `--grounder plan` names READERS-PLAN.md.
- **SP5 (AC#8):** each new rule fragment (the 7.6 note's lead words, each case line, the 7.1 sentence's lead words) occurs exactly once in the real 137.
- KT1 and KT2 stay green unchanged.

## 5. Spec text: the one place each rule is written

### Spec 137 §7.6: a dated note and the case list after item 14 (137_mcqueue.md:238), inside 7.6

"Dated note D (M-246, prior text kept; task-541, lane mctools541; operator, verbatim, RR-1084 "1-4 yes. Let's do one card for 5.", RR-1085 "CArd 2 plan stage tools - let's run it second in the tooling lane"):
- Every plan also carries a failure-path block, one line per case below: `<case>: applies, <where in the plan>` or `<case>: not applicable, <reason of 30 or more characters>`.
- It quotes a mock value as `Mock: <file> "<exact text>"` and ruling text as `Ruling: RR-NNNN "<exact text>"`. Each is found on one line of its source (the mock file; the RR-NNNN section of the rulings log) and is copied with `node scripts/analysis/rule-lists.mjs quote`.
- When its Files line names a new migration, or its text holds CREATE TABLE, it carries one line per table: `Table <name>: grants <the GRANT or REVOKE statement>; row level security <the statement>` (the Spec 114 class). Otherwise it carries `Database: adds no table, <reason of 30 or more characters>`.
- plan-prep review refuses a plan without them; they are bound by the Plan hash."

Then seven lines: `- failure case: null`, `- failure case: link expired`, `- failure case: request fails`, `- failure case: row absent`, `- failure case: user not entitled`, `- failure case: Reduce Motion`, `- failure case: read error`.

This changes the 7.6 hash line, so a waiting plan copies the new line at its next review (a review-only check). Trap 15 stays free.

### Spec 137 §7.1: one sentence appended to the 7.1 paragraph (:209)

"Dated note D (M-246, prior text kept; task-541, lane mctools541; operator, verbatim, RR-1085 "CArd 2 plan stage tools - let's run it second in the tooling lane"): plan-prep review runs `node scripts/analysis/plan-readers.mjs` on the Files line at the board head, writes READERS-PLAN.md into the plan evidence folder, and refuses a plan whose listed reader is neither on the Files line nor named `<path>: not changed, <reason of 30 or more characters>`; every plan carries `Ids claimed: none` or the MF, FE and MB ids and migration numbers it claims, and the launch gate (the launch, its dry run and plan-prep refresh) refuses a claimed id with no ledger folder or whose owner file does not name the lane, and a migration number already in migrations/."

No Spec 08 and no plan-protocol.md text: the card names neither, and 137 is the McLane page (137:206). D is the lane's commit date.

## 6. Commits (through the real hooks; each carries `Task: task-541`; rules named in words, trap 3; no M-n, LC-n, R-XX, INV-n or BOOT-1 token)

**The commit budget** (scripts/seeds/logic_variables.json:9777, :9787):
- No commit changes .husky or a timed stage, so precommit-budget.json is not re-measured. The task-540 figures (24.23 s, 35.02 s) stand against 25.3 and 37.5.
- No PIN_TESTS row reads a path this card changes (pin-tests.mjs:21-70), so the pin route adds 0 s.
- What commits 1 to 3 add is the related run's time for the new and changed backlog tests (the untimed tail). The lane records each commit's hook seconds in NEXT.md.
- Whether a scripts/analysis commit is a "registry-input" commit for the budget class is NOT VERIFIED. No budget file changes either way.

### B0 (read-only)

1. Re-read every cite at the lane base.
2. Grep and record in NEXT.md:
 - every use of `ktBlock`, `knownTraps`, `knownTrapsError`, `planGateErrors`, `planGateAt`, `refreshPhase`, the usage line and `--planner` in src/tests;
 - every test that asserts the planner brief's or the plan-prep review's exact output;
 - the reader findings of docs/reports/reviews/task-485/GROUNDER-PLAN.md (for R3).
3. Check that a fixture plan-prep board's Files line (`scripts/analysis/x.mjs, src/tests/`, backlog-lane.logic.test.ts:382) has no reader the new check would refuse. If it has one, the fix is in the fixture plan (RR-1056).

### Commit 1 (P1 tool)

- Stages: plan-readers.mjs, plan-readers.logic.test.ts, the card.
- Red: red-1.out.
- Subject: `fix(137_mcqueue): task-541 P1, the readers list of a Files line by grep: importers, tests, goldens, pin and count tests, and generated outputs with their writers (RR-1085)`.
- After it: the system-map check (section 3.7).
- Budget: related run only.

### Commit 2 (P1 refusal, P2, P3, P5, the ids line form, the brief lines and the 7.6 note)

- Stages: rule-lists.mjs, backlog-brief.mjs, 137_mcqueue.md (7.6 only), rule-lists.logic.test.ts, backlog-brief.logic.test.ts, backlog-lane.logic.test.ts, the card.
- The 7.6 text lands with the code because `failurePathsError` reads its cases from it (fail closed without it).
- Red: red-2.out.
- Then `page --check`.

### Commit 3 (P4)

- Stages: check-lane-close.mjs, check-lane-close.logic.test.ts, backlog-lane.logic.test.ts (PR4), the card.
- Red: red-3.out.
- check-lane-close.mjs is a protected path. It lands in a commit before the close (137:212).

### Commit 4 (docs)

- Stages: 137_mcqueue.md (the 7.1 sentence) only. Budget: docs only (25.3).
- The body carries the `Spec-diff:` line.

### Then

1. The station suite on commit 4 (lane practice 4).
2. The size measure (section 1).
3. The single-form output review (in-out-single.txt, `backlog-brief.mjs --reviewer`, GROUNDER.md through save-report --dry-run then save).
4. Fixes with STATION.pass and FIX-CHECK.md.
5. The two-commit close.
6. The fold.

## 7. Halt rules

- R3 cannot find the five props goldens or report-colours: the grep design is wrong; ask for a grounder before going on.
- The system map or rule-lists-by-kind.md moves.
- A test outside the B0 list turns red.
- Any step would write into ~/Buildo-scratch/ids.
- The review diff is above 180,000 characters.
- Under these checks, the card's own plan, or the plan of a waiting card, would be refused at launch with no ids line. This must not happen: the gate checks ids only when claimed.

## 8. Outside the repo (orchestrator or operator steps)

- **The ledger:** read only (card, "OUTSIDE THE REPO"). This card does not depend on the RR-1082 change of check.mjs.
- **Notice to the orchestrator:** from this fold on, a claim made for a planned card names the planned lane in its owner file, as FE-69's owner does ("lane: mcreport525"). An owner reading "lane: (not launched)" (for example mig-343) is refused at that card's launch if its plan claims the id.
- **Notice to the operator:** plan-prep review now refuses a plan with an unexplained reader, a missing failure-path or ids line, a quote not in its source, or a new table without its grants line. Planning a card takes longer, and the time is moved from the output review (RR-1083).

## 9. Not built on this card (carried)

- **P6, the state file:** the card's recommendation. It is a build-stage practice with a commit rule and an unmeasured saving. It goes to a later card.
- **The report-page tests of RR-1084 item 5:** not placed by this card (RR-1085 reading).
- **D, M and prereg-round ids in the launch check:** the card names migration, MF, FE and MB only.
- **Transitive readers, and readers found only at run time:** the stated limit of 3.1.
- **Unmarked quotes:** the stated limit of 3.3.
- **Re-pointing the card's boilerplate Definition of Done cites:** 08_agents.md:462, :490 and :505 are now :501, :529 and :546. As task-540 decision 11, nobody re-points them.

## 10. Acceptance (card items)

- AC#1: R1, R2.
- AC#2: R3 (at 6a7d848e8; see the question outside this plan).
- AC#3: PR1 and the red of commit 2.
- AC#4: FP1, FP2, PR2, PB1.
- AC#5: Q1 to Q3, PR3.
- AC#6: ID1, ID2, PR4.
- AC#7: DB1, PR3.
- AC#8: SP5, the green runs, the real hooks.

## 11. Planner decisions (grounded)

1. **The ids check sits in planGateAt and runs only on a plan that claims ids.** Then the launch, its dry run, plan-prep commit, refresh and backlog-next agree, through one reader.
2. **HOME is the seam for the ledger and the rulings log** (the STATION_LOCK precedent). No new flag.
3. **The failure cases are read from 7.6.** It is the one source, read like the traps.
4. **The new blocks are checked at plan-prep review only,** like the traps (137:224). The ids are also checked at the gate, because the card asks for it.
5. **READERS-PLAN.md follows FINDINGS-PLAN.md.**
6. **Unchanged: the review form, the pin route and the close** as task-540 left them.

## Known traps
1: not applicable, no test count is moved by two commits; the one exact form re-pinned is the ktBlock helper, changed in commit 2 only
2: applies, section 3.7: no generated output moves (page, system map, budget json); each is checked after its commit and a move halts the lane
3: applies, section 6: subjects and bodies name the rules in words and carry no M-n, LC-n, R-XX, INV-n or BOOT-1 token
4: applies, header and section 2: every cite re-read at 3ed59a672; no cite into a file a running lane changes (mcdb496 covers only .cursor/MCBYLAWS-QUEUE.md)
5: not applicable, no page-table key is added or removed and no response fixture, page golden or landing sample changes here
6: not applicable, the new files are scripts/analysis/plan-readers.mjs and a test under src/tests/backlog, outside every chk3 component glob
7: applies, section 4 and B0: ktBlock (backlog-lane.logic.test.ts:767) re-pinned; KT1, KT2 and every gate fixture stay green because the new checks run after the traps check and ids only when claimed
8: applies, sections 3.3 and 3.4: the ledger is read from HOME/Buildo-scratch/ids at each gate call and the rulings log from HOME at each review
9: not applicable, no capture runs on this card and no golden member is carried over or rewritten by any writer here
10: applies, header: the Files line stays written once in the Description; the plan refers to it and changes nothing on it
11: applies, section 3.1: READERS-PLAN.md is rewritten by each review run, like FINDINGS-PLAN.md, and the earlier copy stays in history; the lane's red-n.out files take next numbers
12: not applicable, there is no UI change; every product and page file is untouched on this card under RR-1056
13: applies, section 3.3: a quoted ruling or mock value must be found in its named source, so placeholder copy names its source by rule
14: applies, section 9: P6, the RR-1084 front-end tests and the other carried items are in the not-built list
<!-- SECTION:PLAN:END -->
