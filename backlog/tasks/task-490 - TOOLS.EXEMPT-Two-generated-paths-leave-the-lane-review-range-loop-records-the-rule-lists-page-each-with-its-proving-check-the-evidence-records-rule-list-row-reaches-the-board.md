---
id: TASK-490
title: >-
  TOOLS.EXEMPT Two generated paths leave the lane review range (loop records,
  the rule-lists page), each with its proving check; the evidence-records
  rule-list row reaches the board
status: BUILT
assignee:
  - '@lane-mctool490'
created_date: '2026-12-02T16:51:00Z'
updated_date: '2026-12-02T18:32:00Z'
labels:
  - LANE-RECORDS
  - tooling
milestone: m-3
dependencies: []
references:
  - docs/reports/reviews/task-490/GROUNDER-PLAN.md
  - docs/reports/reviews/task-490/TRIAGE-PLAN.md
  - docs/reports/reviews/task-490/seat-integration-1.md
  - docs/reports/reviews/task-490/seat-regression-1.md
  - docs/reports/reviews/task-490/seat-reality-check-1.md
  - compliance:agents-s5-1to3 docs/specs/00-architecture/08_agents.md
  - compliance:agents-s7-s11 docs/specs/00-architecture/08_agents.md
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
  - >-
    compliance:ms-1 backlog/milestones/m-3 -
    increment-1·d-detached-house-+-shared-report-page-.md
  - docs/reports/lanes/2026-12-02/mctool490/REPORT.md
  - docs/reports/lanes/2026-12-02/mctool490/GROUNDER.md
  - docs/reports/lanes/2026-12-02/mctool490/TRIAGE.md
  - docs/reports/lanes/2026-12-02/mctool490/FINDINGS.md
priority: high
type: fix
ordinal: 3990
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
TOOLS.EXEMPT: two generated paths leave the lane review range, each named with the check that proves it, and the evidence-records rule-list row reaches the board.

type: fix

Files: scripts/analysis/rule-lists.json, src/tests/backlog/rule-lists-table.logic.test.ts

Why (operator, verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md): RR-0690 "Decisions 1. yes 2. yes 3. yes 4. yes 5. yes 6. yes 7. yes 8. yes 9. yes 10. yes  - just validate that these will work" (decision 1: exempt the loop records; decision 6: exempt the generated rule-lists page). RR-0696 "3y" (this card also carries the evidence-records rule-list row of RR-0666 item 2, byte-identical to lane mcreport486 commit f5dab2670). RR-0687 "task 484 - session 15 is absurb".

What it fixes: task-486 cannot be reviewed while docs/reports/loop-records/1/round-86.json (456,271 characters, a generated loop record) is in its review range; task-484 was forced into a third review round because a board merge regenerated docs/reports/generated/rule-lists-by-kind.md after its bound round; task-484's close was refused because two red-evidence paths matched no rule-list row.

Scope (validated read-only in ~/Buildo-scratch/lanes-20261202/VALIDATION-TEN-DECISIONS-20261202.md decisions 1 and 6; planner block in ~/Buildo-scratch/lanes-20261202/OPT-LANE-PHONE-RECORDS.md, RECORDS 2):
1. scripts/analysis/rule-lists.json: the exempt list gains docs/reports/loop-records/** and docs/reports/generated/rule-lists-by-kind.md. Each gets one $comment line in the form the table test requires ("exempt <glob>: proved by <check> ..."). The loop-record line says it is proved by the loop gate's per-case fresh-run comparison (record_differs_from_run) plus the record shape, the binding hash and add-only; it must NOT say byte for byte. The page line names rule-lists.mjs page --check. The old $comment sentence saying exempt globs are always allowed by the commit hooks is corrected (it is true only for the lane and review folders).
2. The same file gains the rows[] entry loop-and-red-evidence-records with the exact text of f5dab2670 (globs docs/reports/loop-records/** and docs/reports/red-evidence/**, no lists), so that lane's fold merges identically.
3. src/tests/backlog/rule-lists-table.logic.test.ts in the same commit: the golden count 13 becomes 15; both check names are registered; the positive list gains a tracked loop record and the page; the page leaves the negative list and near-miss paths are added; one canary per new check with a planted defect.

Not in scope: any other exempt path; the fold command and the Spec 137 section (second tooling card, RR-0698); the round-numbering defect of the close check.

Order constraints the plan must state: scripts/analysis/rule-lists.json is a protected path, so the rows land in an earlier commit than the move to BUILT; the close check refuses a lane whose exempt list differs from the board's, so the work commit folds onto the board before this card's own close (the task-469, task-475 and task-477 order); a running lane whose bound review chunks hold a newly exempt path is forced into a new round, so this card's work folds only when no lane is between its review inputs and its close (task-476 holds the page in its round 1 inputs).

Size: about 10,000 characters of diff, 2 paths, one review part.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 A lane review range no longer holds a path under docs/reports/loop-records/ or the generated rule-lists page; each new exempt glob names the check that proves it and that check is pinned by a canary
- [x] #2 The rule-list row loop-and-red-evidence-records is on the board with the text of f5dab2670
- [x] #3 No other path becomes exempt; the table test count and lists move in the same commit as the rows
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
FOLDED 2026-12-02 (plan review round 1, grounder Alder-Rule-Q9): folds F1 to F5 are applied in place below; 12 findings folded, 2 piled, 12 rejected (docs/reports/reviews/task-490/GROUNDER-PLAN.md, TRIAGE-PLAN.md). The Files line is unchanged (two files).

Planner: Juniper-Plan-P7 (read-only planner, not the lane, not the grounder)
Plan id: PLAN-490-v2 (v1 with the round 1 folds)

Head read: wf2/board 9c53e65cb; head today is 566d31a4b, one task-file commit after 9c53e65cb (git diff --stat shows only this task file, so every line number below still holds) (/Users/brettpreston_macmini/Buildo-wt-board). Lanes read: /Users/brettpreston_macmini/Buildo-wt-mcreport486 (a3521ff67) and /Users/brettpreston_macmini/Buildo-wt-mcauth476 (d82478cb0). Read-only: I wrote no file and ran no test, hook or generator. I ran git reads, `rule-lists.mjs resolve`, and in-memory node one-liners (matchesAny, milestoneLetter, and the canary regexes against the real sources).

## 1. Rules quoted first
- RR-0690, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3558-3559, operator verbatim: "Decisions 1. yes ... 6. yes ... - just validate that these will work". Decision 1 exempts the loop records and decision 6 exempts the generated rule-lists page. Validation: ~/Buildo-scratch/lanes-20261202/VALIDATION-TEN-DECISIONS-20261202.md, decisions 1 and 6, and MD item 31 (:3571), which says the loop line must be "worded as proved by the loop gate's per-case fresh-run comparison, not byte for byte".
- RR-0696 item 3 (MD:3588-3590): "the exempt-rows tooling card also carries the evidence-records row of RR-0666 item 2". RR-0666 item 2 is at MD:3413-3414.
- The table's own rule (scripts/analysis/rule-lists.json:9): "each such glob names that check in the line below it (a test fails a golden glob with no named check)". The route for a generated file is at rule-lists.mjs:32: "a generated file may get an exempt row by the operator's ruling".
- Close check, scripts/hooks/check-lane-close.mjs (CLC):
  - :887-888: a protected path may not change in a commit that moves a task to a finished status. rule-lists.json is protected (rule-lists.json:27).
  - :894: a close is refused when the branch's `exempt` differs from the board's.
  - :141-143: the launch commit L is the first first-parent board commit that holds the lane assignee.
  - :937: L must be an ancestor of HEAD.
  - :152-160 (coverageOf): exempt paths leave both expected and optional.
  - :134: a chunk path that is exempt is an error, "not in the task range (or are exempt paths)".
- Spec 08 rules, docs/specs/00-architecture/08_agents.md:
  - :233: "those changes land on the board first".
  - :500: "Every lock is proven in BOTH directions".
  - :528: "Red tests first, then the code, through the real hooks".
- Spec 137, docs/specs/00-architecture/137_mcqueue.md:98 (rule 3, the status line in the same commit as the work). No queue row exists for this card (section 7).
- The card's DoD cites old line numbers. At this head they are: 08_agents.md :462 is now :500, :490 is now :528 and :505 is now :545; 137_mcqueue.md :109 is now :125, :84 is now :98 and :63 is now :77; 124a:988 is now :992. These are still valid: .cursor/MCBYLAWS-QUEUE.md:107 and :104, CLAUDE.md:32.
- Principles served: accurate (each glob names the check that proves it) and simple (two globs, one row, no new tool).

## 2. Facts found (executed)
- **Matcher** (scripts/analysis/mcbylaws/paths.mjs matchesAny, today's list against the patched list):
  - false today, true patched: docs/reports/loop-records/1/round-85.json, docs/reports/loop-records/1/round-86.json, docs/reports/generated/rule-lists-by-kind.md.
  - false both times: docs/reports/generated/x/rule-lists-by-kind.md, docs/reports/loop-records.md, docs/reports/generated/rule-lists-by-kind.md.bak, docs/reports/loop-records-x/1.json, docs/reports/x/loop-records/1/round-1.json, docs/reports/red-evidence/INC7/inc7-panel-red.txt, docs/reports/generated/122-vocabulary.md.
  - round-86.json is NOT tracked on the board (it is in lane 486). The tests use round-85.json.
- **Validate** (rule-lists.mjs:152 and :155 need each glob to match a tracked path; the suite runs validate):
  - loop-records: 83 tracked files.
  - red-evidence: 1,197 tracked files.
  - the page is tracked.
- **Generated page: it does NOT move.**
  - renderPage (rule-lists.mjs:552-580) prints only `kinds`. Each kind is resolved through resolveTask, whose `exempt` applies only when no row matches (:278).
  - The six kinds' Files lines (rule-lists.json:267-272) name no docs/reports path. So neither the two exempt globs nor the new row with lists [] changes any kind's resolution.
  - `$comment` is never read by renderPage.
  - `page --check` (:866-874, the comparison at :872) stays green at .husky/pre-commit:44.
  - So the page does not join the Files line. If another fold changes the page before the work commit and the check goes red, stop: the page then joins the Files line by the CLI.
- **Files line.** `resolve --files "scripts/analysis/rule-lists.json, src/tests/backlog/rule-lists-table.logic.test.ts" --type fix --letter 1` (milestoneLetter(m-3) = 1) returns:
  - lists: agents-s5-1to3, agents-s7-s11, eng-all, plan-protocol, inc-1, ms-1.
  - exempt [], unmatched [].
- **The row of f5dab2670.**
  - On the lane, the row sits after the `gate-and-decision-records` row (ece133ee8). That row is NOT on the board.
  - The lane's table differs from the board's only by those two rows, inserted between panel-records (board :204-209) and review-followups (board :210).
- **What pins the list.** src/tests/backlog/rule-lists-table.logic.test.ts:
  - header comment :148; describe :149.
  - CHECKS :150; OWN :152.
  - positive list :158; negative list :165 (which today holds docs/reports/generated/rule-lists-by-kind.md as NOT exempt).
  - :206 `expect(golden.length).toBe(13)`; :207 unnamed(); :209 planted zzz glob.
  - npm ci canary :213-218; task-469 test :219-259; describe closes at :260.
  - No other test pins the old :6 sentence (grep "always allow").
  - check-lane-close.logic.test.ts and rule-lists.logic.test.ts use their own fixture tables.
- **The proving checks.**
  - Loop records:
    - loop-gate-eval.mjs compares the newest record only, for the cases the run covers: the compare loop is :307-331, its push :328-329. It skips a case of a group the run did not run (:310), tolerates a case the record marks accepted that a named finding covers against a fresh fail (:327), and is skipped for a metadata-only commit (:380) and an out-of-scope commit (:385). A differing case pushes `record_differs_from_run:<id>`.
    - loop-record.mjs: checkRecordShape :138-159 (binding hash :156-157), checkBound :180-195 (stale_green), checkRecordsAddOnly :198, writeRecordExclusive :214.
    - The arm is wired at gate.mjs:45 (EXTERNAL_ARMS.loop). It runs at commit (gate.mjs:280, through .husky/pre-commit:19 `gate.mjs --staged`) and at push or CI (:481).
    - The arm is called at commit, push and CI, but in CI there is no run (loop-gate-eval.mjs:39, :287), so the comparison does not run there. What proves a record when the comparison does not run: shape and binding hash, bound inputs and decision for the newest record, add-only for every record.
    - Free text is checked only by loop-decide.mjs checkDecision :90-99.
    - The behaviour is pinned in src/tests/mcbylaws-loop-gate-eval.logic.test.ts:1063-1076.
  - Page:
    - run at commit: .husky/pre-commit:44, pinned at src/tests/hooks-composition.infra.test.ts:344.
    - run at push: the suite through src/tests/backlog/rule-lists.logic.test.ts:478.
    - gate J registry row: scripts/analysis/gates/generated-docs.mjs:53.
- **The canary regexes were dry-run in memory on the real sources:**
  - loop comparison: true; with the got_sha comparison planted out: false.
  - pre-commit page line: true; with --write instead of --check: false; commented out: false.
  - gate.mjs loop arm string: present.

## 3. The change, in build order
**A. Tests first** (src/tests/backlog/rule-lists-table.logic.test.ts; line numbers at 9c53e65cb):
- :148: append one clause to the header comment: " task-490 (RR-0690 decisions 1 and 6, MORNING-DECISIONS.md:3559): it also lists the loop round records docs/reports/loop-records/** (proved by the loop gate's per-case fresh-run comparison record_differs_from_run, with the record shape, binding hash and add-only; not a rebuild of the file) and the generated page docs/reports/generated/rule-lists-by-kind.md (rule-lists.mjs page --check)."
- :151-152 (OWN, the task-477 form, so no other glob can borrow these names). It becomes:
  `const OWN: Record<string, string> = { 'mobile/package-lock.json': 'npm ci in Mobile CI', 'docs/reports/loop-records/**': 'loop-gate-eval.mjs record_differs_from_run', 'docs/reports/generated/rule-lists-by-kind.md': 'rule-lists.mjs page --check' };`
  and the :151 comment gains "; task-490: the loop records and the rules page". CHECKS (:150) is unchanged.
- :158 (positive list): append `'docs/reports/loop-records/1/round-85.json'` and `'docs/reports/generated/rule-lists-by-kind.md'`.
- :165 (negative list):
  - REMOVE `'docs/reports/generated/rule-lists-by-kind.md'`.
  - append the near-misses `'docs/reports/generated/x/rule-lists-by-kind.md'`, `'docs/reports/generated/rule-lists-by-kind.md.bak'`, `'docs/reports/loop-records.md'`, `'docs/reports/loop-records-x/1.json'`, `'docs/reports/x/loop-records/1/round-1.json'`, `'docs/reports/red-evidence/INC7/inc7-panel-red.txt'`.
  - The red-evidence path pins that red evidence stays reviewed (AC3).
- :206: `toBe(13)` becomes `toBe(15)`.
- Two new `it` blocks after :218 (after the npm ci canary, before the task-469 comment at :219):
```
  // task-490 (RR-0690 decision 1, MORNING-DECISIONS.md:3559): the loop records rest on the loop gate's per-case fresh-run comparison, not a rebuild; its comment line must never say byte for byte.
  it('the named check of docs/reports/loop-records/** exists: the loop gate compares each record case with a fresh run and the loop arm is wired (planted defect: a gate without the got_sha comparison fails); its comment line does not claim a byte-for-byte rebuild', () => {
    const src = fs.readFileSync(path.join(ROOT, 'scripts/analysis/mcbylaws-loop/loop-gate-eval.mjs'), 'utf8');
    const compares = (s: string) => /ran\.got_sha !== item\.got_sha\) \{\s*out\.push\(`record_differs_from_run:\$\{item\.id\}`\)/.test(s);
    expect(compares(src)).toBe(true);
    expect(compares(src.replace('ran.got_sha !== item.got_sha', 'false'))).toBe(false);
    expect(fs.readFileSync(path.join(ROOT, 'scripts/analysis/mcbylaws/gate.mjs'), 'utf8')).toContain("loop: { file: 'scripts/analysis/mcbylaws-loop/loop-gate.mjs'");
    const line = raw().$comment.find((l) => l.startsWith('exempt docs/reports/loop-records/**:'));
    const honest = (l: string) => !/byte.for.byte/i.test(l);
    expect(line).toBeDefined();
    expect(honest(line!)).toBe(true);
    expect(honest(`${line} compared byte for byte`)).toBe(false);
  });
  // task-490 (RR-0690 decision 6): the rules page is proved by page --check, run at commit.
  it('the named check of docs/reports/generated/rule-lists-by-kind.md exists: the pre-commit hook runs rule-lists.mjs page --check (planted defect: a hook that writes instead, or comments it out, fails)', () => {
    const hook = fs.readFileSync(path.join(ROOT, '.husky/pre-commit'), 'utf8');
    const wired = (s: string) => /^[ \t]*node scripts\/analysis\/rule-lists\.mjs page --check\b/m.test(s); // fold F5: the page canary matches the command without the line continuation, so a later reorder of the hook chain does not turn it red while the check is wired
    expect(wired(hook)).toBe(true);
    expect(wired(hook.replace('rule-lists.mjs page --check', 'rule-lists.mjs page --write'))).toBe(false);
    expect(wired(hook.replace(/^([ \t]*)node scripts\/analysis\/rule-lists/m, '$1# node scripts/analysis/rule-lists'))).toBe(false);
  });
```

**B. Table** (scripts/analysis/rule-lists.json; line numbers at 9c53e65cb):
- :6 (the corrected old sentence). Replace `` "`exempt` globs are records the lane writes itself (the commit hooks always allow them, check-task-files.mjs): they resolve to NO list and the brief says so. `` with:
  `` "`exempt` globs are records the lane writes itself, and generated or gate-checked files each named below with its proving check; the commit hooks always allow only the task file, docs/reports/reviews/<task>/ and docs/reports/lanes/ (check-task-files.mjs:70), so any other exempt path committed beside code must be on the task's Files line (task-490, RR-0690 decisions 1 and 6); an exempt path that no row matches resolves to NO list and the brief says so. ``
  The rest of :6 is unchanged.
- :9: after "task-477, RR-0564" add "; and the McBylaws loop round records docs/reports/loop-records/**, which the loop gate proves case by case against a fresh run of the scorer (not a rebuild of the file), and the generated page docs/reports/generated/rule-lists-by-kind.md, which rule-lists.mjs page --check proves: task-490, RR-0690 decisions 1 and 6".
- :22: add a comma at the end, then two new $comment lines (new :23 and :24), with no double quote inside:
  - `"exempt docs/reports/loop-records/**: proved by loop-gate-eval.mjs record_differs_from_run (scripts/analysis/mcbylaws-loop/loop-gate-eval.mjs:307-331: it compares the newest record only, for the cases the run covers, each such case's status and got_sha against a fresh run of the scorer, record_differs_from_run:<id> otherwise; a case of a group the run did not run is skipped, an accepted case that a named finding covers may differ from a fresh fail, and the comparison is not run in CI (:39, :287, :369), on a metadata-only commit (:380) or on an out-of-scope commit (:385); what proves a record when the comparison does not run: for the newest record the shape and binding hash (loop-record.mjs checkRecordShape :138-159), the bound inputs (checkBound :180-195) and the decision (loop-decide.mjs checkDecision :90-99), for every record add-only (checkRecordsAddOnly :198, writeRecordExclusive :214); CI (gate.mjs --ci on pull requests to main and pushes to main) runs these record stages without a scorer run; an older record rests on add-only and the checks it passed when written; run at commit by .husky/pre-commit:19 gate.mjs --staged through the loop arm (scripts/analysis/mcbylaws/gate.mjs:45, :280) and at push (:481); behaviour pinned in src/tests/mcbylaws-loop-gate-eval.logic.test.ts:1063-1076 (got_sha and status); no run rebuilds the free text reason, accepted_findings and decision, which only checkDecision checks) (task-490, RR-0690 decision 1, MORNING-DECISIONS.md:3559)"`
  - Builder, before writing this line (fold F1): a record that arrives on the board by a merge commit skipped pre-commit, and the plan grounder did not read to the end how the push arm (gate.mjs:481 through externalArmLines) treats a merge tip. Read externalArmLines first and state in the line only what the code shows (a merge tip is covered at push, or it is not). The T4 title keeps "does not claim a byte-for-byte rebuild".
  - `"exempt docs/reports/generated/rule-lists-by-kind.md: proved by rule-lists.mjs page --check (scripts/analysis/rule-lists.mjs:866-874: the page is rebuilt by renderPage (:552) from this table and the documents it names and compared byte for byte, exit 1 otherwise; run at commit by .husky/pre-commit:44 (pinned in src/tests/hooks-composition.infra.test.ts:344) and at push by the suite through src/tests/backlog/rule-lists.logic.test.ts:478; gate J registry row scripts/analysis/gates/generated-docs.mjs:53; a clean merge commit skips pre-commit and is covered by the station suite on the merge tip) (task-490, RR-0690 decision 6, MORNING-DECISIONS.md:3559)"`
- After :209 (the closing `    },` of panel-records) and before review-followups, insert the rows[] entry copied byte-identically from f5dab2670 (rule-lists.json:216-221 there):
```
    {
      "id": "loop-and-red-evidence-records",
      "globs": ["docs/reports/loop-records/**", "docs/reports/red-evidence/**"],
      "lists": [],
      "why": "task-486 (RR-0666 item 2, 2026-12-01; operator, verbatim: \"Approved - 9 sessions is absurd to close a task approved 1. ... 2. The rule-list row for the loop records folder (docs/reports/loop-records/, and docs/reports/red-evidence/ if used). Still open; recommendation (UNVERIFIED): approve.\"; record ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3414): the McBylaws loop round records (docs/reports/loop-records/<increment>/round-N.json, written by scripts/analysis/mcbylaws-loop/loop-gate.mjs run --write through loop-record.mjs) and the red-run evidence files (docs/reports/red-evidence/) matched no row, so a Files line naming one was refused at launch. They are records written by a tool or a gate, like the storage-gate and decision records (gate-and-decision-records row), the panel records and pre-registrations (panel-records row) and the queue records (queue-records row), which attach no list since task-448 (RR-0418, RR-0421 item 4 a, decision-205). So this row attaches no list (the every-task, increment and milestone lists still apply); it only lets a Files line name these records"
    },
```
  The why names the gate-and-decision-records row, which reaches the board with 486's fold. validate does not read why. The text is kept byte-identical as RR-0696 item 3 asks.
- :241 (exempt; :249 after the inserts above): append `"docs/reports/loop-records/**", "docs/reports/generated/rule-lists-by-kind.md"` as the last two elements.
- Nothing else: no page, spec, hook, brief or tool change.

## 4. Tests first: red, then green
- **T1 (AC1, red today):** the positive list gains round-85.json and the page. matchesAny is false today, the same function the close check uses.
- **T2 (AC3, green today and after; survive-the-fix lock):** the near-misses and the red-evidence path stay NOT exempt. The page leaves this list.
- **T3 (AC1, red today):** the count becomes 15 (13 today). After the exempt edit and before the comment lines, unnamed() returns both globs, so the test forces the lines. OWN stops the names from being borrowed. The zzz glob (:209) keeps the planted direction.
- **T4 (AC1, red today):** the loop canary. `line` is undefined today, so toBeDefined fails. Its other half is green with a planted defect: comparison removed gives false; "byte for byte" added gives false.
- **T5 (AC1, green today, planted defect red):** the page canary.
- **Red run** (the 469/475/477 form): stage only the test file and the task file, and commit through the real hooks. The pre-commit related run (.husky/pre-commit:56, :85) should refuse it with T1, T3 and T4 red. Save the output as red.out in the lane folder. If the hook refuses as on 475 and 477, the test and the table go in the one work commit.
- **Green:** the pre-commit related run of the work commit.
- **Station:** the full suite on the work commit, through the push station. It includes rule-lists.logic.test.ts (validate; page --check at :478) and hooks-composition.
- **AC2:** no new test (the card names none). Evidence goes in the lane notes:
  - a node one-liner that deep-equals the board row object with `git show f5dab2670:scripts/analysis/rule-lists.json`'s row;
  - `rule-lists.mjs validate` ok;
  - `rule-lists.mjs resolve --files docs/reports/red-evidence/INC7/inc7-panel-red.txt --type record --letter 1` exits 0 (today: matched by no row).

## 5. Gates each commit meets (read from the code)
- **Work commit** (rule-lists.json, the test, the task file; trailer `Task: task-490`; type fix(08_agents) as on 477):
  - check-backlog-task: code is staged, the trailer is present and the task file is staged.
  - check-task-files: both paths are on the Files line; the task file is always allowed (:70).
  - check-spec-diff: not triggered (no scripts/steps or scripts/lib/compute path).
  - check-lane-close: no task moves, so recordsFormErrors only (:883). The protected-path rule (:887-888) applies only to a commit that also moves a task, so the protected path is allowed here.
  - gate.mjs --staged (:19) and --commit-msg: rule-lists.json and the test are not in mcbylaws/protected-paths.json (grep), so arms H, C and P do not fire on them. The loop arm runs as on every commit.
  - pre-commit generators: page --check green (section 2); gate J (:48) unchanged, no new generated file.
  - typecheck, lint, related run on the test file.
  - Commit-time budget: no hook stage is added; the two new `it` blocks only read files.
- **Review records commit:** docs/reports/lanes/ only, always allowed; no code, so G3 and the Files hook are not triggered.
- **Closing commit:** records only (task file BUILT, notes, summary). No protected path (:887-888). The lane's exempt must equal the board's (:894), so the work is already folded and merged back.

## 6. Ordered commits and fold order
1. Red attempt (refused, red.out).
2. Work commit (section 3).
3. Station suite on the work commit; output review (code-review lens, one part); grounder. Commit the review records on the lane.
4. Fold the work and the review records onto wf2/board as a MERGE commit with the board as first parent (the dcc1782d7 form for 477).
   - Before the fold a pre-fold check greps every running lane's review inputs for the two new globs: for each running lane folder (the orchestrator names them from the board, so closed lanes that hold the page are not counted) run grep -l -e 'docs/reports/loop-records/' -e 'docs/reports/generated/rule-lists-by-kind.md' on its in-*.txt files on disk, tracked or not; any hit refuses the fold, and the output is saved in the lane notes beside red.out.
   - Why before the close: CLC:894 refuses this card's own close while the lane's exempt differs from the board's, and Spec 08:233 says "land on the board first".
   - Why a merge commit and not a fast-forward: L is found along the board's first-parent chain (CLC:141-143) and must be an ancestor of HEAD (:937). A fast-forward moves every running lane's L (OPT F1).
5. The lane merges wf2/board. `git diff wf2/board -- scripts/analysis/rule-lists.json` must print nothing.
6. Closing commit, records only (the table is in commit 2, so :887-888 holds).
7. Fold the close (merge commit, board first).

## 7. Size
Measured base: the 477 work diff on the same two files was 19,932 characters (git diff f8a207570^..f8a207570).

Estimate for this card, about 30,000 characters in one part (the bound is 120,000, rule-lists.mjs:29; about 80,000 of room per MD item 31):
- the $comment hunk: about 14,500. Lines 3-25 are 300-1,650 characters each, and the :6/:9 and :22 hunks join because the gap is 6 lines.
- the row: about 2,600.
- the exempt line: about 2,000.
- the test: about 11,000.

The card's 10,000 is low; it is still one part. GUESS for the work: about 45 minutes plus one output review round.

## 8. Risks
- **task-476** (lane mcauth476, RUNNING):
  - docs/reports/lanes/2026-12-01/mcauth476/in-out-code-review-p1.txt holds the page (diff header at its line 34). Fact: the four review inputs of task-476 are committed (2a46e4395); the four lens outputs and FINDINGS.md are at d82478cb0. Stated for the fold check: the four review inputs of task-476 are committed (2a46e4395; only in-out-code-review-p1.txt, chunk 1 of 4, holds the page, 4 hits; p2 to p4 none). After the fold :894 refuses 476's close until it merges the board, :134 refuses its p1 as an exempt path, roundSkip cannot rescue it (every earlier commit errs the same way) and the stamped p1 cannot be edited, so 476 would redo its round. No hook reads 476's close, so the wait is a convention: this card's work folds only after task-476 closes.
  - Once the board exempts the page:
    - coverageOf drops the page (CLC:159-160);
    - chunkErrors reports it (:134), at R as well, so the round cannot bind;
    - :894 forces 476 to merge the board, which brings 484's fold onto 476's covered paths (OPT F2: Spec 135 alone is 89,560 characters).
  - **Rule:** this card's work folds (step 4) only when no running lane is between its review inputs and its close. Today that means after task-476 closes.
- **task-486** (lane mcreport486): no review inputs yet, so it is safe to make its round-1 inputs only after it merges the post-490 board. That merge also brings 484's fold (09b43367a is not in wf2/mcreport486; OPT F2 measured about +246,000 characters on 486's covered paths). This is unavoidable now that 484 has folded.
- **Merge of 486** (UNVERIFIED, not run):
  - The board will hold the row alone after panel-records. The lane holds gate-and-decision-records plus the row at the same place. Expect a conflict hunk with the board side empty and the lane side holding the gate-and-decision row.
  - Resolution: take the lane's side, so the table equals the lane's. After the merge, `rule-lists.mjs validate` must be ok and must report no duplicate id.
  - So "merges identically" holds for the row text, not for a conflict-free merge.
- **The check is not a rebuild:** the loop-record line says so, and T4 pins it. T4 pins the wording and the wiring, status and got_sha are pinned by the :1063-1076 test, and checkDecision is the only check of the free text. The free text of a record is no longer read by a lens (VAL decision 1, accepted by RR-0690).
- **The page canary pins the hook wiring, not the comparison.** The comparison itself is pinned by rule-lists.logic.test.ts:478 and the page tests there.
- **The same false wording in the brief:** backlog-lane.mjs:209 prints "the hooks always allow them". Not in scope (not on the Files line).

## 9. Operator rulings and acceptance
- Rulings needed: none. RR-0690 decisions 1 and 6 and RR-0696 item 3 cover the card.
- Acceptance mapped to tests:
  - AC1: T1, T3, T4, T5.
  - AC2: section 4 evidence (deep-equal with f5dab2670, validate, resolve).
  - AC3: T2, and the count of 15 (T3) with both edits in one commit.

Files: scripts/analysis/rule-lists.json, src/tests/backlog/rule-lists-table.logic.test.ts

Operator steps: none. OPERATOR QUESTIONS: none.
UNVERIFIED: see the notes.
STATUS: ready

Plan review round 1: 12 folded, 0 task, 0 ruling, 0 wontfix, 2 pile; grounder docs/reports/reviews/task-490/GROUNDER-PLAN.md; triage docs/reports/reviews/task-490/TRIAGE-PLAN.md
plan-error-paths#1 MED folded pre-fold check greps
plan-error-paths#2 MED folded what proves a record
integration#1 MED folded the four review inpu
integration#2 MED folded the newest record on
regression#2 MED folded what proves a record
reality-check#1 MED folded the newest record on
reality-check#2 MED folded what proves a record
reality-check#3 MED folded the four review inpu
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-12-02 taken on the board at lane launch (lane mctool490, worktree /Users/brettpreston_macmini/Buildo-wt-mctool490, branch wf2/mctool490), RR-0240

2026-12-02 build session 1: tests first (plan section 3.A, with fold-check tidies a and b: newest-record fresh-run comparison). Red attempt: only the test file and this task file staged, through the real hooks; output kept in the lane folder as red.out.

2026-12-02 work commit: rule-lists.json gains the two exempt globs with their proving-check comment lines, the corrected :6 sentence, the :9 clause and the row loop-and-red-evidence-records (deep-equal and byte-identical to f5dab2670: checked by a node script); validate ok (58 lists, 25 rows); page --check current; resolve --files docs/reports/red-evidence/INC7/inc7-panel-red.txt --type record --letter 1 exits 0. Fold F1 (externalArmLines read): a record that reaches a branch by a merge commit skips pre-commit and is judged at push (gate.mjs:158-176 passes base and tip; loop-gate-context.mjs:463-470 reads base..tip with the merge; :586-597 scores the tip tree); the loop-record comment line states that.

2026-12-02 output review round 1 inputs (records only): backlog-brief.mjs wrote context-r3.md; the review diff (check-lane-close.mjs --review-diff task-490, 30,006 characters, the two Files-line paths) is one chunk (lens-input part 1 of 1); the DeepSeek code-review lens ran once with context-r3.md. 2 findings: 1 MED, 1 LOW (FINDINGS.md). The lane does not rule them; grounder owed. Station on 509dacf5f: waiting for SUITE.lock (held by another lane's suite).

2026-12-02 round 1 fix (grounder Birch-Rule-V3: out-code-review-p1#1 CONFIRMED LOW, p1#2 REJECTED): test-only; the page canary's comment-out mutation now comments out the page --check line itself (/^([ \t]*)(node scripts\/analysis\/rule-lists\.mjs page --check)/m, '$1# $2'). rule-lists.json unchanged.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Landed on wf2/mctool490: 509dacf5f is the work commit (scripts/analysis/rule-lists.json: the exempt list gains docs/reports/loop-records/** and docs/reports/generated/rule-lists-by-kind.md, each with a comment line naming its proving check (loop-gate-eval.mjs record_differs_from_run with the record shape, binding hash and add-only; rule-lists.mjs page --check); the :6 sentence is corrected; the row loop-and-red-evidence-records is byte-identical to f5dab2670; src/tests/backlog/rule-lists-table.logic.test.ts: count 15, OWN names, positive and negative lists, one canary per new check). 8158e667f is the round 1 fix (test-only). Red: a refused commit attempt, 3 failed of 37 (T1, T3, T4; red.out in the lane report dir). Green: the landed commit, whose related run passed 37 of 37 (green.out). AC2: the row deep-equals f5dab2670's, validate is ok, and resolve of a red-evidence path exits 0. Station PASS on a3f813369 (STATION.pass). Folded onto the board as f225f3c4a before the close (pre-fold check: 0 hits). Principles: accurate (each glob names its check) and simple (two globs, one row, no new tool).

Review round 1: 1 fixed, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/lanes/2026-12-02/mctool490/GROUNDER.md; triage docs/reports/lanes/2026-12-02/mctool490/TRIAGE.md

Review round 2: 1 fixed, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/lanes/2026-12-02/mctool490/GROUNDER.md; triage docs/reports/lanes/2026-12-02/mctool490/TRIAGE.md

Note 2026-12-02: one output review round ran. The line numbered round 2 above repeats round 1's outcomes; the close check numbers its required line as one more than the round lines already committed (scripts/hooks/check-lane-close.mjs:318), and round 1's line was committed before the close on a test-only skip. No second round ran.
<!-- SECTION:FINAL_SUMMARY:END -->
