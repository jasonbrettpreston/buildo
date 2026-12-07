Seat integration, plan PLAN-345-v1, board head 7560a30ab (the plan cites 89ad5d1bc; I read the files at the head the board worktree is on). I did not repeat the lens-round findings. I did not open FINDINGS-PLAN.md or the grounder ruling, so I cannot say which of the findings below it already holds.

### integration#1 HIGH: The fold does not know the new page is a report-schema output, so it neither resolves a conflict on it nor regenerates it. The plan's "regenerated at every fold" claim fails for the page.
Evidence:
- scripts/analysis/backlog-fold.mjs:123 builds the report-schema output set from `decl.outputs`, `const schemaOut = Object.values(decl?.outputs ?? {})`.
- scripts/surfaces/_schema/report-v2.decl.json:25-30 holds four outputs, none of them the page. The plan says the declaration is not touched (E "Not built", SW-STATUS) and that the page has "a constant output path".
- backlog-fold.mjs:228-230 (R9) refuses any merge conflict outside the generated set with "the merge conflicts outside the generated set". Every report card adds rows to the same group tables, so two report lanes will conflict on the page. Both the lane's page and the board's page are generated files nobody can hand-merge.
- backlog-fold.mjs:312-317 regenerates the family only when `plan.paths` or an unmerged path is in the family. A lane that changes only the list file or the page never triggers report-schema --write.
- backlog-fold.mjs:445-447 builds the R5 window set of rewritten paths from the same outputs, so the page is missing there too.
- src/tests/backlog/backlog-fold.logic.test.ts:78-80 (plantReport) stubs the report family through `decl.outputs` and will not catch this.
- Spec 137 §7.4 and the plan section 1 say "the fold regenerates report-schema".
Fix: Add to the plan, and to the Files line, scripts/analysis/backlog-fold.mjs and src/tests/backlog/backlog-fold.logic.test.ts. The report-schema entry of the family must append the constant page path to `schemaOut`, and the list file should be a trigger input for the family. Add a fold test in both directions: a lane that edits the list only has the page regenerated, and a conflict on the page is resolved by the writer and not refused by R9. Or state why decl.outputs is changed instead, and which goldens or fingerprints that moves. Add Spec 137 §7.4 to the Files line only if its sentence changes. The FW8 test in backlog-fold.logic.test.ts pins the R5 sentence, so check it.

### integration#2 HIGH: R6 edits task-132's Description and Files line, which changes its Plan hash, and the launch gate then refuses task-132 until its plan is grounded and fold-checked again.
Evidence:
- scripts/hooks/check-lane-close.mjs:769-773 (planHash): the hash is the title plus the whole body after the front matter.
- The same file, :857-858 refuses a GROUNDER-PLAN.md whose Plan line is not the hash "of the task as it is now". :887-888 does the same for FOLD-CHECK.md.
- docs/reports/reviews/task-132/GROUNDER-PLAN.md:119 and docs/reports/reviews/task-132/FOLD-CHECK.md:61 both hold `Plan: task-132 sha256:69d82ffd2696`.
- Plan R6 adds a Description line "Element ids delivered:", two Files entries, and edits to §2, §6 and §8 of task-132's plan, "without rewriting it".
- Only task-132 has a plan on the board among the LANE-REPORT cards. task-133, 210 and 211 are joined into it.
Fix: R6 and the section 0 order must say that adding the line and Files entries to task-132 changes the hash. The grounder must re-run the Plan line and the fold check must be redone, as a records step before 132 launches. Or give the line and Files entries to task-132 as an orchestrator edit made before its plan review closes. Name which, and add the step to the order "503 folds, push, 345 launches, then 132".

### integration#3 MED: A static import of report-schema.mjs into check-lane-close.mjs loads the whole by-law evaluator graph on every commit. It also exposes every commit to a break in those files.
Evidence:
- .husky/commit-msg:7 runs `node scripts/hooks/check-lane-close.mjs "$1"` on every commit, not only task-closing ones.
- scripts/analysis/report-schema.mjs imports `migrationColumns` from ./bylaw/maxbld-trace-lib.mjs.
- scripts/analysis/bylaw/maxbld-trace-lib.mjs:15-16 imports authored.mjs and agree.mjs. authored.mjs:35-38 imports dsl, evaluate, slice and text. That is about 4,500 lines (evaluate.mjs 1,973, slice 861, dsl 841, authored-fixtures 479, text 331), before agree.mjs and anything else they pull in.
- check-lane-close.mjs is also loaded by backlog-lane.mjs:24, backlog-next.mjs:59 and rule-lists.mjs:807, 816, 851, 1003 and 1042.
- There is no import cycle: report-schema.mjs imports nothing from scripts/hooks or backlog-*. The existing cycle rule-lists.mjs <-> check-lane-close.mjs (rule-lists.mjs:673) is untouched.
- Plan R4 only discusses "not protected".
- I did not time the load.
Fix: elementLineErrors must `await import()` the elements code only when the card is a report card (the trigger is already known from labels and Files). Or put loadElements and elementStates in a small new module with no trace-lib import. If a new module, add it to the Files line and to the mcfront-proof COPY. State the cost for non-report commits in the plan as "no import".

### integration#4 MED: The wiring in the plan does not match the real call sites of the launch gate and the close, and several details are unstated.
Evidence:
- planGateInner (check-lane-close.mjs:785-790) returns early for any type other than build or fix, before anything the plan adds. A LANE-REPORT card of another type is silently exempt. Say so in the plan.
- planGateAt (:897-912) and its input (:781) carry no `labels` and no `el`. `t.fm.labels` is on hand in planGateAt, but nothing passes it. The unit tests build planGateErrors input directly (src/tests/backlog/check-lane-close.logic.test.ts:1149 and :1220), with no labels and no readRepo reader for the list. elementLineErrors must treat absent labels as "not a report card". Say that the five C-tests build `labels` and the reader explicitly.
- Close path: the call at :1162 receives `taskText: resolveText`, whose Files line is the union of the launch and staged copies (:1155-1157). The plan's "Files entries cover report-page.json" must be read from that union, and the label from `mv.fm` (the staged copy), or narrowing the Files line drops the rule. The plan does not say which.
- The line match must be anchored at line start and limited to the Description. backlog/tasks/task-345*.md contains the phrase "Element ids delivered" six times, mostly prose (lines 5 to 11 of section A). An unanchored match would pass cards that only mention it.
- Close mode reads the list through readRepo (:62, index then HEAD) in the lane's tree. When the list file is absent, the plan gives no behaviour. State it. It cannot happen with the current hook and list landing in one fold, but a named refusal is better than a crash.
- The close path already skips a pure BUILT to DONE status move (task-478, :926 pureStatusMove). The seven BUILT report cards (484, 489, 491, 492, 497, 500, 506) are therefore not re-closed. Say so.
Fix: Add to section 2 (check-lane-close.mjs) these five points and one test each: wrong type, absent labels, union Files, anchored line, list absent.

### integration#5 MED: Making loadInputs call loadElements turns a missing input into a thrown ReportSchemaError (exit 2) for every consumer, not an RS-12 failure. The plan's temp-tree list is incomplete as stated.
Evidence:
- report-schema.mjs loadInputs (about :69-100) is the single reader. The plan says "loadInputs calls loadElements". The new inputs are hard-coded paths: docs/reports/plan-import/raw/2026-11-19/elements-by-inc.json and scripts/surfaces/_schema/report-page.json.
- Callers of RS.loadInputs: src/tests/report-schema.logic.test.ts, src/tests/surfaces/report-binding.logic.test.ts:12-20, report-footer-date, report-image-select, contract-binding and report-neighbours-source. All use the repo cwd and are fine.
- The only harness that copies report-schema.mjs into a temp root and runs it is src/tests/surfaces/mcfront-proof.infra.test.ts. COPY (:49-51) already copies scripts/surfaces whole, so the list file and report-page.json are there. It lacks elements-by-inc.json and the field-map page, which the plan adds. Canary b (:170-175) runs the generator --check, the gate --check (surface-validate, which spawns report-schema) and report-binding in the temp tree. Canary a and canaries c and d run locks that do not call loadInputs, but the page-drift --check still needs the COPY line.
- src/tests/surfaces/surface-validate.infra.test.ts:26 and surface-validate.logic.test.ts:23 replace report-schema with a stub that exits 0, and backlog-fold.logic.test.ts:80 stubs it too. None of these changes. surface-validate.logic.test.ts:407-410 only reads _schema/*.json for byte stability. The new list file is stable.
- The pre-commit line is .husky/pre-commit:42. surface-validate.mjs:27 also spawns it. src/tests/hooks-composition.infra.test.ts:340 pins the hook text, which does not change. docs/reports/generated/precommit-budget.json:104 records 0.09 s. Parsing the page table adds a little, but it should stay close to that.
Fix: Say in the plan that a missing or unreadable list input is an RS-12 FAIL line, or a ReportSchemaError with a named path, not a stack. Add a test for it in the existing report-schema.logic describe. Keep the mcfront-proof COPY as planned. Add that the other temp copies (surface-validate and backlog-fold) stub the generator and were checked.

### integration#6 LOW: backlog-brief --planner. The block must read the board, and nothing parses the output.
Evidence:
- backlog-brief.mjs:36-56 reads the card from `root` but Spec 137 §7.6 and HEAD from `headRoot = boardDir ?? root`.
- Plan section 2 says "fs for the CLI and the brief" without saying which root.
- Tests: src/tests/backlog/backlog-brief.logic.test.ts:168-195 (KT2, TY3) and :294-305 (KB1). Fixtures there are non-report cards, so no existing test gets a block. No script in scripts, src or .husky parses the --planner output. rule-lists.mjs:90 checks the traps line through knownTraps(), not the brief.
- The brief block needs a count over "every open card's line through readItems", which is `root`. In a lane that is the lane's tree, behind the board. The brief runs before launch, on the board, in the normal flow.
Fix: Say the block reads the list, page table and declaration from `headRoot`. State what it prints for a LANE-REPORT card when the board holds no list (fixtures and older boards): a one-line "no list" and not a die.

### integration#7 LOW: elements-by-inc.json becomes a load-bearing gate input. Nothing forbids that, but it is import-only data with one writer.
Evidence:
- It was written once, by commit 2cbf4017f. Its SHA256SUMS line is docs/reports/plan-import/raw/2026-11-19/SHA256SUMS:5.
- Its only reader today is scripts/analysis/plan-to-backlog.mjs:40 and :274, which verifies the sums first ("Reads ONLY the committed snapshot folder (... byte copies + SHA256SUMS, verified first)", plan-to-backlog.mjs:3).
- I found no rule, test or hook that forbids a gate reading docs/reports/plan-import/raw. Nothing marks the file "generated". src/tests/backlog/fixtures/raw/ holds a separate fixture copy with a different hash.
Fix: Add one sentence to section 2 saying the path is pinned and read as data, not regenerated. Optionally have RS-12 compare the file against SHA256SUMS, so a future re-import fails loudly. State that a new import date adds a new folder and never changes this one, so the plan's design pointer stays.

### integration#8 LOW: docs/reference, the system map and the protected-path order.
Evidence:
- scripts/generate-system-map.mjs:30 scans docs/reference with `pathPrefix 'docs/'`. src/tests/system-map.infra.test.ts:30 compares committed with generated. The only count pin I found in that test is :207 (89), which is the step counts and unrelated. I found no pin over docs/reference. There is no link check, and no lint-staged rule covers .md.
- Protected paths: scripts/analysis/rule-lists.json:32 lists check-lane-close.mjs, rule-lists.mjs, rule-lists.json, backlog-lib.mjs, deepseek-review.js and .husky/*. report-schema.mjs, backlog-brief.mjs and backlog-fold.mjs are not protected. Plan C2 is the only commit that touches a protected path and moves no task, so the §7.2 self-edit rule is met. The Files line names it. If integration#1 is accepted, the fold changes go in an unprotected commit.
- The page is not under the review exempt globs (rule-lists.json:264). The plan counts its 28,000 characters in the review diff, so it is consistent.
Fix: None required. The plan's section 5 should list `npm run system-map` after C1 only (already stated).

## Cards in flight (open or finished cards labelled LANE-REPORT, the label is on 21 cards)
The refusals apply to type build and fix only (integration#4). Every card below is type build except task-489 (fix).
- task-503: RUNNING on the board, closed on branch wf2/mcreport503, fold owed. Files names report-page.json, no line. It closed under the old hook, and the fold does not call closeErrors (grep: no closeErrors outside the hook), so it is not refused. A later re-close or a merge of the new board into the lane would be refused. Keep the order "503 folds first" explicit. C3 verifies seven rows for task-503 whose card never carries the line. That is accepted by the plan, but the row's "verified by" then names a card that the new rule would refuse at close.
- task-132: LATER, Files names report-page.json, no line. Refused at launch until it carries the line. Its Plan hash is a problem (integration#2).
- task-133, task-210, task-211: LATER, labelled LANE-REPORT, no line, no Files naming report-page.json (so "none" would pass). They are joined into task-132 (card 132 title). The plan does not say whether the line is added to them or they close as joined. State it.
- task-485: LATER (depends on task-502), no plan, no Files line. It would be refused at launch without a line; both 485 and 502 are pictures cards that will name report-page.json.
- task-502, task-289, task-135, task-137, task-138, task-139, task-212: LATER or WAITS, no plan yet, so each needs the line at planning time. backlog-next.mjs:59 and :74 run planGateAt on the next card of a label, so these show as not ready for one more reason.
- task-484, 489, 491, 492, 497, 500, 506: BUILT. A pure BUILT to DONE move is skipped (task-478), so they are not re-closed.
- task-345: itself. Label present, Files does not name report-page.json, "Element ids delivered: none" is at line 99, so it passes its own check.

## Complete file list (RR-0570)
In the plan's Files line already: the card; prereg-MF-120-1.json; docs/reports/panels/MF-120.json; .cursor/MCFRONTEND-QUEUE.md; scripts/surfaces/_schema/report-design-elements.json; scripts/analysis/report-schema.mjs; docs/reference/maxbld-report-field-map.md; docs/specs/00-architecture/00_system_map.md; scripts/hooks/check-lane-close.mjs; scripts/analysis/backlog-brief.mjs; docs/specs/02-web-admin/126_maxbld_surface_standard.md; docs/reports/generated/rule-lists-by-kind.md; src/tests/report-schema.logic.test.ts; src/tests/backlog/check-lane-close.logic.test.ts; src/tests/backlog/backlog-brief.logic.test.ts; src/tests/surfaces/mcfront-proof.infra.test.ts.

Missing from the Files line and either needed or at risk:
- scripts/analysis/backlog-fold.mjs (generatedSet, :123 and :136; integration#1).
- src/tests/backlog/backlog-fold.logic.test.ts (plantReport :78-80 and a new both-directions fold test).
- scripts/analysis/bylaw/maxbld-trace-lib.mjs and its imports are not edited, but are loaded into every commit-msg if the import stays static (integration#3).
- A new elements module, if integration#3 is taken as a separate file.
- docs/specs/00-architecture/137_mcqueue.md §7.4 only if the fold sentence changes (the FW8 test pins it).
- backlog/tasks/task-132 card (R6 edits, and its docs/reports/reviews/task-132/GROUNDER-PLAN.md and FOLD-CHECK.md re-run, integration#2).
- The Description line on each open LANE-REPORT card, written at that card's planning step.

Reviewed and unchanged, no red expected: .husky/pre-commit (line 42 same text), .husky/commit-msg, src/tests/hooks-composition.infra.test.ts, docs/reports/generated/precommit-budget.json, scripts/surfaces/surface-validate.mjs and its two tests (stub), scripts/analysis/backlog-lane.mjs and src/tests/backlog/backlog-lane.logic.test.ts (planGateAt at :1681-1710 non-report fixtures), scripts/analysis/backlog-next.mjs, scripts/analysis/rule-lists.mjs, scripts/analysis/plan-to-backlog.mjs, src/tests/surfaces/report-binding, report-footer-date, report-image-select, contract-binding and report-neighbours-source tests (repo cwd), scripts/generate-system-map.mjs and its test, scripts/analysis/policy-checks.mjs:3 (comment already names RS-12 as CHK.6).

Checked with no further finding: no fixture under src/tests/backlog or scripts uses the label LANE-REPORT or a Files line naming report-page.json, so no existing test fixture is newly refused.
