# Review context for task-490 (no plan id) written 2026-12-02 by backlog-brief.mjs (round 3)

## Task
task-490 TOOLS.EXEMPT Two generated paths leave the lane review range (loop records, the rule-lists page), each with its proving check; the evidence-records rule-list row reaches the board
status: RUNNING · milestone: m-3 · assignee: @lane-mctool490 · labels: LANE-RECORDS, tooling

## Description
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

## Acceptance criteria
- #1 A lane review range no longer holds a path under docs/reports/loop-records/ or the generated rule-lists page; each new exempt glob names the check that proves it and that check is pinned by a canary
- #2 The rule-list row loop-and-red-evidence-records is on the board with the text of f5dab2670
- #3 No other path becomes exempt; the table test count and lists move in the same commit as the rows

## Implementation Plan
FOLDED 2026-12-02 (plan review round 1, grounder Alder-Rule-Q9): folds F1 to F5 are applied in place below; 12 findings folded, 2 piled, 12 rejected (docs/reports/reviews/task-490/GROUNDER-PLAN.md, TRIAGE-PLAN.md). The Files line is unchanged (two files).

Planner: Juniper-Plan-P7 (read-only planner, not the lane, not the grounder)
Plan id: PLAN-490-v2 (v1 with the round 1 folds)

Head read: wf2/board 9c53e65cb; head today is 566d31a4b, one task-file commit after 9c53e65cb (git diff --stat shows only this task file, so every line number below still holds) (/Users/brettpreston_macmini/Buildo-wt-board). Lanes read: /Users/brettpreston_macmini/Buildo-wt-mcreport486 (a3521ff67) and /Users/brettpreston_macmini/Buildo-wt-mcauth476 (d82478cb0). Read-only: I wrote no file and ran no test, hook or generator. I ran git reads, `rule-lists.mjs resolve`, and in-memory node one-liners (matchesAny, milestoneLetter, and the canary regexes against the real sources).

#### 1. Rules quoted first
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

#### 2. Facts found (executed)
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

#### 3. The change, in build order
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

#### 4. Tests first: red, then green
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

#### 5. Gates each commit meets (read from the code)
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

#### 6. Ordered commits and fold order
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

#### 7. Size
Measured base: the 477 work diff on the same two files was 19,932 characters (git diff f8a207570^..f8a207570).

Estimate for this card, about 30,000 characters in one part (the bound is 120,000, rule-lists.mjs:29; about 80,000 of room per MD item 31):
- the $comment hunk: about 14,500. Lines 3-25 are 300-1,650 characters each, and the :6/:9 and :22 hunks join because the gap is 6 lines.
- the row: about 2,600.
- the exempt line: about 2,000.
- the test: about 11,000.

The card's 10,000 is low; it is still one part. GUESS for the work: about 45 minutes plus one output review round.

#### 8. Risks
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

#### 9. Operator rulings and acceptance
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

## Implementation Notes
2026-12-02 taken on the board at lane launch (lane mctool490, worktree /Users/brettpreston_macmini/Buildo-wt-mctool490, branch wf2/mctool490), RR-0240

2026-12-02 build session 1: tests first (plan section 3.A, with fold-check tidies a and b: newest-record fresh-run comparison). Red attempt: only the test file and this task file staged, through the real hooks; output kept in the lane folder as red.out.

2026-12-02 work commit: rule-lists.json gains the two exempt globs with their proving-check comment lines, the corrected :6 sentence, the :9 clause and the row loop-and-red-evidence-records (deep-equal and byte-identical to f5dab2670: checked by a node script); validate ok (58 lists, 25 rows); page --check current; resolve --files docs/reports/red-evidence/INC7/inc7-panel-red.txt --type record --letter 1 exits 0. Fold F1 (externalArmLines read): a record that reaches a branch by a merge commit skips pre-commit and is judged at push (gate.mjs:158-176 passes base and tip; loop-gate-context.mjs:463-470 reads base..tip with the merge; :586-597 scores the tip tree); the loop-record comment line states that.

## References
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
- RR-0418 Rule lists per task are cut down by turning lists off in the table — "IT was these" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2144)
- RR-0419 The rule-list table edit is approved as one task
- RR-0421 Rule-list decisions 1 to 4: all four recommendations approved — "1-4 recommendations approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2161)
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
m-3 Increment 1·D Detached house + shared report page [1]

### Description

Increments 1-2: detached house

### Problems
- Customer report returns nothing (page:null until MB-44) (~/Buildo-scratch/plan-gen/out/finalplan.json:1426) "Customer report returns nothing (page:null until MB-44)"
- All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:1433) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:1441) "Display-text registry empty, so the renderer throws"
- Report declaration generated from the catalogue, not designed (design-fit) (~/Buildo-scratch/plan-gen/out/finalplan.json:1447) "Report declaration generated from the catalogue, not designed (design-fit)"
- CoA: no owner, no catalogue rows (~/Buildo-scratch/plan-gen/out/finalplan.json:1453) "CoA: no owner, no catalogue rows"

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
- RR-0418 Rule lists per task are cut down by turning lists off in the table (names RR-0418) — "IT was these" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2144)
- RR-0421 Rule-list decisions 1 to 4: all four recommendations approved (names RR-0421) — "1-4 recommendations approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2161)
- RR-0666 loop check accepts prereg plus the card task file; rule-list row for loop records (names RR-0666) — "the loop check accepts a pre-registration commit that also holds the card" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3414)

## Prior reviews and lane reports
### task-490 (this task)
- docs/reports/reviews/task-490/FINDINGS-PLAN.md
- docs/reports/reviews/task-490/FOLD-CHECK.md
- docs/reports/reviews/task-490/GROUNDER-PLAN.md
- docs/reports/reviews/task-490/TRIAGE-PLAN.md
- docs/reports/reviews/task-490/seat-integration-1.md
- docs/reports/reviews/task-490/seat-reality-check-1.md
- docs/reports/reviews/task-490/seat-regression-1.md

## Dependencies
- (none)
