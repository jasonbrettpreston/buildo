# Review context for task-477 (no plan id) written 2026-11-29 by backlog-brief.mjs (round 3)

## Task
task-477 McFixV2 review table: mobile/package-lock.json is exempt from the output review (unblocks the output review of task-467)
status: RUNNING · milestone: m-1 · assignee: @lane-BL-MCFIX477 · labels: McFixV2

## Description
Opened by the operator's ruling RR-0564 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md, 2026-11-29, verbatim 'approved' to the recommendation: add mobile/package-lock.json to the review tool's exempt list, by a small fix card with tests, as task-469 (RR-0502) and task-475 (RR-0550) did for generated files). The output review of task-467 (Expo upgrade, lane BL-MCAPP467, built at 0a3a49698 on wf2/mcapp467) cannot start: rule-lists.mjs lens-input exits 1 with 'rule-lists: file mobile/package-lock.json is 981649 characters of diff and cannot be split inside a file: at most 106296 fit one input beside the rule list part of 0 (bound 120000); report it to the orchestrator'. The lockfile is written by npm from mobile/package.json, which stays in the review; Mobile CI's npm ci refuses a lockfile that is out of step with package.json. Change: the exempt list of scripts/analysis/rule-lists.json gains the one glob mobile/package-lock.json with its comment line naming the check; tests pin the glob, the named check and that mobile/package.json and the root package-lock.json are NOT exempt. Nothing else is exempted.
Files: scripts/analysis/rule-lists.json, src/tests/backlog/rule-lists-table.logic.test.ts

## Acceptance criteria

## Implementation Plan
Planner: Cairn-Plan-477
Plan id: PLAN-477-v1

Head read: wf2/board e9ae40a7b (/Users/brettpreston_macmini/Buildo-wt-board); first read at e78fc5d53, and the one commit since touches no path under scripts, src, .husky or .github. Read-only: I wrote no file in the repo and ran no test, hook, generator, migration, npm command or model call. I ran read-only git, `rule-lists.mjs resolve`, and in-memory `node -e` reads (the glob matcher, validateTable, resolveTask, milestoneLetter, splitDiff over the lane's saved diff). I did not run lens-input. Note: the task-477 card is tracked (e9ae40a7b); the board job commits backlog/ and plan-prep commits docs/reports/reviews/task-477/ before launch.

#### 1. Rules quoted first
- **The ruling, RR-0564**, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2915-2918, operator verbatim "approved" to: "add mobile/package-lock.json to the review tool's exempt list. ... The lockfile is generated from package.json, which stays in the review, and Mobile CI's npm ci refuses a lockfile that is out of step with it." Read as (:2918): "the glob mobile/package-lock.json in the exempt list of scripts/analysis/rule-lists.json, its $comment naming the check (npm ci in Mobile CI), tests pinning it; nothing else exempted."
- **RR-0565**, same file :2920-2923, operator verbatim: "This is the only tooling fix permitted". Read as: "task-477 stays as cut".
- **RR-0558**, same file :2887, operator verbatim: "let's try to limit scope creep in the future - we just want to get this working first".
- **RR-0392**, same file :1975-1976: "(2) no other infrastructure is needed beyond this." No new tool, field, flag or rule.
- **The table's own rule**, scripts/analysis/rule-lists.json:9 (`$comment`): "each such glob names that check in the line below it (a test fails a golden glob with no named check). This exempts the REVIEW MATERIAL only ...; list resolution is unchanged".
- **Close check**, scripts/hooks/check-lane-close.mjs:
  - :785 "the keys that decide what is checked (base_ref, finished_statuses, protected_paths, exempt) come from the BOARD ref, never from the lane's own table".
  - :829 refuses when "the exempt of this branch's table ... differs" from the board's.
  - :844 `const exempt = boardTable.exempt ?? []`; :900 `expectedPaths = cov.filter((p) => !matchesAny(exempt, p))`.
  - :922-924 (F10): a task whose Files line names the table is judged by its branch table, with `pin` forcing exempt from the board.
  - :821-823: a protected path may not change in the commit that also closes a task (rule-lists.json is protected, rule-lists.json:26).
  - :131 `BOARD_REFS = ['refs/heads/wf2/board', 'refs/remotes/origin/wf2/board']`.
- **Spec 08**, docs/specs/00-architecture/08_agents.md:233: "a lane whose own table differs from the board's in any of those four keys is refused ... (a task that changes them is refused too: those changes land on the board first)". :500 "Every lock is proven in BOTH directions (fails on the old shape, passes on the new)". :528 "Red tests first, then the code, through the real hooks". The card's DoD cites :462 and :490; at this head they are :500 and :528. 124a:988 is now :992; its 137_mcqueue.md cites :109, :84 and :63 are now :125, :98 and :77, and 08_agents.md:505 is now :545 ("no change adds a tool, field or rule its card or ruling did not name").
- **Queue rule**, .cursor/MCBYLAWS-QUEUE.md:107 "Quote the rule first"; :104 "Each task names the ones it serves" (this card serves simple and accurate: one glob, and the review sees what a person can review).

#### 2. Facts found (executed)
**The bound and the refusal**
- scripts/analysis/rule-lists.mjs:29 `BOUND = 120000`; :30 `RESERVE = 800`.
- :439 is the refusal the lane met: the largest file of the diff is tested against `avail - RESERVE - listRoom`, and "file ... cannot be split inside a file: at most N fit one input beside the rule list part of M (bound 120000)". :450 is the second form, per file, after the head is measured.
- The lane's refusal text (~/Buildo-scratch/lanes-20261129/BL-MCAPP467/lens-input.log) says "at most 106296 fit one input beside the rule list part of 0". So for that lens and context, avail is 107,096 and the fixed part is about 12,704.

**How `exempt` is applied**
- **Review diff:** lens-input does NOT read `exempt` (rule-lists.mjs:824-850 reads the material file as given). The exclusion is in the diff command the launch brief prints: scripts/analysis/backlog-lane.mjs:193 appends `':(exclude,glob)<g>'` for every glob of the table at launch. The BL-MCAPP467 BRIEF.md holds the 14 globs of today's list, so its diff must be re-made with one more argument.
- **Files-line resolve:** rule-lists.mjs:274-276. A Files entry that a row matches gets that row's lists; `exempt` is consulted only when no row matches. mobile/package-lock.json is matched by the `mobile` row (`mobile/**`, rule-lists.json:154-157). Run in memory (resolveTask, Files "mobile/package-lock.json, mobile/package.json", type build, letter 1-2): the same lists on today's table and on the patched table (mobile-90, mobile-98, mobile-99, surface-136, eng-front, eng-shared, plan-protocol, inc-1-2, ms-1-2); `exempt` [] both times. List resolution is unchanged.
- **Close check:** check-lane-close.mjs:844 and :900 subtract the board's exempt from the paths the chunks must hold; :829 refuses a lane whose own exempt differs.
- **Validate:** rule-lists.mjs:153 "exempt glob ... matches no tracked path". `git ls-files` on the board lists mobile/package-lock.json, mobile/package.json and package-lock.json (all tracked). validateTable in memory: today [], patched [], and with a ghost glob `mobile/ghost-lock.json` it returns "exempt glob mobile/ghost-lock.json matches no tracked path". So validate stays quiet with the new glob, and a later rename of the lockfile turns it red by design (rule-lists.logic.test.ts:18 runs validate in the suite).

**What the tests pin today** (src/tests/backlog/rule-lists-table.logic.test.ts, describe at :149)
- :147-148 the header comment of the describe.
- :150 `CHECKS` = 5 names: goldenProblems, screenArm, report-page-capture.ts --check, emit-mobile-surfaces.mjs --check, generate-surface-registry.mjs --check.
- :156 paths that must be exempt (17 paths).
- :163 paths that must NOT be exempt.
- :203 `golden = t.exempt.filter((g) => g !== 'docs/reports/lanes/**' && g !== 'docs/reports/reviews/**')`; :204 `expect(golden.length).toBe(12)`. The list holds 14 globs today, 12 of them named-check globs.
- :205-207 every such glob needs a `$comment` line "<glob> ... proved by ... <check>"; the planted glob `src/tests/fixtures/zzz/*.json` keeps the other direction.
- The filter at :203 does not hide the new glob (it is neither of the two record globs), so the count moves 12 to 13 and the comment line is forced.
- No other test moves: backlog-lane.logic.test.ts:321 expects the first two exclude arguments adjacent (appending at the end is safe); check-lane-close.logic.test.ts and rule-lists.logic.test.ts use their own fixture tables (:98, :119). No spec sentence lists the globs (08_agents.md:231 and :233 name the keys only).

**The matcher on the new glob** (scripts/analysis/mcbylaws/paths.mjs matchesAny, in memory, today's list plus the glob)
- mobile/package-lock.json: false today, true patched.
- false both times: mobile/package.json, package-lock.json, package.json, mobile/x/package-lock.json, mobile/package-lock.json.bak, mobile/node_modules/.package-lock.json, x/mobile/package-lock.json.
- `git ls-files | grep package-lock.json$` gives exactly two files: mobile/package-lock.json and package-lock.json. The literal glob matches one tracked path.

**The named check, and how it differs from the two predecessors**
- .github/workflows/mobile-ci.yml runs `npm ci --legacy-peer-deps` in `working-directory: mobile` at :29 (job unit-tests, :16-31), :48 (maestro-ios) and :78 (eas-update); `cache-dependency-path: mobile/package-lock.json` at :28, :47, :77.
- npm's documented behaviour: "If dependencies in the package lock do not match those in package.json, npm ci will exit with an error, instead of updating the package lock." UNVERIFIED-by-run (I did not run npm). The lane's own log ~/Buildo-scratch/lanes-20261129/BL-MCAPP467/hop58-npm-ci-clean.log ends with npm warnings and no error line (read, not run).
- **When it runs:** mobile-ci.yml:3-13: on a pull_request that touches `mobile/**`, on a push to main that touches `mobile/**`, and by hand (workflow_dispatch). It does NOT run on a push of wf2/board or of a lane branch, and not at commit. It also runs whenever someone does a clean install with `npm ci` in mobile/.
- **The honest difference:** the task-469 and task-475 checks rebuild the exempt file and compare it byte for byte (emit-mobile-surfaces.mjs --check; generate-surface-registry.mjs --check, at .husky/pre-commit:38). npm ci does not rebuild the lockfile. It proves that the lockfile agrees with mobile/package.json and installs; it does not prove the lockfile is what a fresh `npm install` would write. And it runs in CI and at install, not in the pre-commit hook.
- **Does any pre-commit or push-suite step catch a stale mobile lockfile:** none found. .husky/pre-commit, .husky/pre-push and .husky/pre-push-checks.sh hold no `npm ci`, `npm install` or `package-lock` (grep). pre-push-checks.sh:12-13 run mobile-typecheck and mobile-tests on the installed mobile/node_modules, which is not built from the branch lockfile (a worktree uses a link, CLAUDE.md Prime Directive 5). The only test that reads a lockfile is src/tests/web-library-css.logic.test.ts:119-123, and it reads the ROOT package-lock.json. scripts/lib/exec-tools.js:96 names the root package-lock.json in an engine fence, not a check.

**Not exempt, and must stay so**
- mobile/package.json and the root package-lock.json are false under the patched list (above). Both are pinned in T2.

**Generated page**
- No change. docs/reports/generated/rule-lists-by-kind.md holds no "exempt" text (grep count 0). renderPage (rule-lists.mjs:549-585) is built from `kinds`, `lists` and resolveTask of each kind's example Files line; no kind names the lockfile (the phone kind is `mobile/src/app/`, rule-lists.json:268), and resolve does not change for a row-matched path. .husky/pre-commit:44 `page --check` stays green. The page does not join the Files line.

**This card's Files line**
- `rule-lists.mjs resolve --files "scripts/analysis/rule-lists.json, src/tests/backlog/rule-lists-table.logic.test.ts" --type fix --letter S` exits 0: agents-s5-1to3 and agents-s7-s11 (row lane-tools, rule-lists.json:166-170), eng-all (rows lane-tools and tests, :234-236), plan-protocol (every task), inc-S, ms-S; `exempt` [] and `unmatched` []. milestoneLetter(m-1) returns S (in memory). All are in `output_off` (rule-lists.json:247), so they apply to the plan review only.
- Both paths are tracked (`git ls-files`).

#### 3. The change, in build order
1. **Test first**, src/tests/backlog/rule-lists-table.logic.test.ts (section 4 gives T1-T4):
   - :150 `CHECKS` stays the five names; a constant `OWN = { 'mobile/package-lock.json': 'npm ci in Mobile CI' }` goes beside it, and :205 `unnamed` tries `OWN[g] ? [OWN[g]] : CHECKS` for each glob, so no other glob can borrow the npm ci name and the lockfile glob can name no other check.
   - :156 list gains `'mobile/package-lock.json'`.
   - :163 list gains `'mobile/package.json'`, `'package-lock.json'`, `'package.json'`, `'mobile/x/package-lock.json'`, `'mobile/package-lock.json.bak'`.
   - :204 becomes `toBe(13)`.
   - :148 header comment gains one dated clause: "task-477 (RR-0564, MORNING-DECISIONS.md:2915): it also lists mobile/package-lock.json, written by npm from mobile/package.json, which npm ci in Mobile CI checks against package.json (not a byte-for-byte rebuild)." The 469 and 475 commits did the same; no test pins the text.
   - One new `it` (T4) placed after the test that ends at :208 and before the task-469 test at :211.
2. **Table**, scripts/analysis/rule-lists.json:
   - :240 `exempt` gains `"mobile/package-lock.json"` as the LAST element.
   - :21 gains a comma at its end, and one `$comment` line follows it (new :22), in the existing form:
     `"exempt mobile/package-lock.json: proved by npm ci in Mobile CI (.github/workflows/mobile-ci.yml: its three jobs run npm ci --legacy-peer-deps in mobile/; npm ci exits with an error, and does not rewrite the lockfile, when mobile/package.json and the lockfile disagree; it runs on a pull request or a push to main that touches mobile/** and at every clean install, not in the pre-commit hook or the push suite; it is not a byte-for-byte rebuild like the checks above; the file is written by npm from mobile/package.json, which stays in the review) (task-477, RR-0564 MORNING-DECISIONS.md:2915)"`
     No double quote inside the string.
   - :9 gains half a clause after "task-475, RR-0550": "; and mobile/package-lock.json, which npm ci in Mobile CI checks against mobile/package.json: task-477, RR-0564". The 469 and 475 commits did the same so the sentence stays true; no test pins it.
   - Why the comment lines are inside "nothing else": the table's own rule (:9) and the test at :205-206 require the named check, and they are the 469 and 475 form (1293cbf16, dd7d8e901: table, this one test file, task file).
3. Nothing else: no page, spec, hook, tool, flag, row or workflow change.

#### 4. Tests first
All in the describe at rule-lists-table.logic.test.ts:149. "Red" means it fails on today's table.
- **T1 (red today): the lockfile is exempt.** :156 gains `mobile/package-lock.json`; `matchesAny(exempt, p)` must be true, the same function the close check uses (:900). Red today: the matcher returns false (in memory).
- **T2 (green today and after; survive-the-fix lock): the neighbours are NOT exempt.** :163 gains `mobile/package.json`, `package-lock.json`, `package.json`, `mobile/x/package-lock.json`, `mobile/package-lock.json.bak`, each expected false. It goes red if someone widens the glob (`**/package-lock.json`, `mobile/*.json`, `mobile/package*`, `mobile/package-lock.json*`). This pins the card's demand that mobile/package.json and the root lockfile stay in the review.
- **T3 (red today): the named check.** `OWN` (section 3) binds the lockfile glob to `'npm ci in Mobile CI'` and the name is not added to `CHECKS`; :204 becomes `toBe(13)`. Red today at the count (12). After the list edit but before the comment line, :206 `unnamed(golden, text)` returns `['mobile/package-lock.json']`, so the comment line is forced by the test. :207 keeps the planted-defect direction.
- **T4 (green today; its red is a planted defect): the named check exists.** New `it`: "the named check of mobile/package-lock.json exists: Mobile CI runs npm ci in mobile/ (planted defect: a workflow without it fails)":
  ```
  const ci = fs.readFileSync(path.join(ROOT, '.github/workflows/mobile-ci.yml'), 'utf8');
  const runsNpmCi = (y: string) => y.split(/^  (?=[a-z-]+:$)/m).some((j) => /working-directory: mobile$/m.test(j) && /^\s*- run: npm ci\b/m.test(j));
  expect(runsNpmCi(ci)).toBe(true);
  expect(runsNpmCi(ci.replace(/npm ci/g, 'npm install'))).toBe(false);
  ```
  It reads one job at a time (the file is split at the job keys), so the working-directory line and the npm ci step must be in the same job. It goes red if Mobile CI stops running npm ci in mobile/, which is the check the exemption rests on. It does not run npm (no network, no install in the suite).
- **Red run:** as on task-475: stage the test file alone with the task file and commit through the real hooks. The pre-commit related-tests run (.husky/pre-commit:54 and :85: a staged src test file is passed to the related-tests run) should refuse it with T1 and T3 failing; save the output as red.out in the lane folder. If the hook refuses (as it did on 475), the test and the table go in the one work commit. Lane-guard refuses the test script with path arguments (task-471 notes), so the hook is the runner.
- **Green:** the pre-commit related-tests run of the work commit (table, test, task file; trailer `Task: task-477`).
- **Full suite:** only through the push station, on the work commit.

#### 5. Risks
- **A window on the board.** From the fold of this card until a lane merges wf2/board, :829 refuses that lane's close, loudly ("the exempt of this branch's table ... differs from the board's"). wf2 lane branches whose table equals the board's today and so will differ after the fold (`git diff wf2/board <branch> -- scripts/analysis/rule-lists.json` empty, run at e9ae40a7b): wf2/mcapp467 (7 ahead), wf2/mcstor265 (4 ahead at bf2383fc0, and moving), wf2/mcweb474 (9 ahead), wf2/dbj336 (closed and folded at caffa424f, task-473, so no lane waits on it). Each merges wf2/board before it closes any task. The wf1 branches and the folded mcfix branches already differ from the board's table and are not lanes waiting on this check; not touched.
- **What the exemption gives up.** Nobody reads the lockfile diff. npm ci catches a lockfile out of step with mobile/package.json. It does not catch a lockfile that agrees with package.json but differs from what npm would write (for example a changed resolved URL or integrity hash, or a different transitive version inside the same range). mobile/package.json stays in the review; the residual risk is the content of the lock inside the ranges. This is the trade the ruling accepted.
- **The check is not local.** No pre-commit or push-suite step checks the lockfile (section 2). Mobile CI runs only on a pull request or a push to main touching mobile/**. Until then a stale lockfile is caught only by a person running `npm ci` in mobile/. The task-467 lane already plans to wait for a Mobile CI run before its close (its NEXT.md: "Commit 7 (close) waits for the Mobile CI run").
- **The lane's brief prints the old diff command.** The output-review diff must be re-made with `':(exclude,glob)mobile/package-lock.json'` appended; the close check recomputes with the board's list either way (:900).
- **A proving-check claim in a comment line is prose.** The test enforces only that the name appears; T4 pins that the workflow still runs npm ci in mobile/.

#### 6. The waiting lane (task-467)
**Route the checks accept: the lane merges wf2/board with a merge commit**, after this card's work fold. No reset, stash, amend or rebase; no push to origin is needed first, because :131 reads the local board branch.

Facts, read on the board:
- wf2/mcapp467 is at 0a3a49698 (worktree /Users/brettpreston_macmini/Buildo-wt-mcapp467), merge-base with the board 3548e142f.
- Its `exempt` equals the board's today (empty table diff).
- No path is changed on both sides since the merge-base (`comm` of the two `git diff --name-only` lists is empty), so the merge is expected clean. UNVERIFIED until the real merge.
- Neither scripts/analysis/rule-lists.json nor the test file is on task-467's Files line (lane copy and board copy, lines 39 and 268 of the card), so this card's hunks do not join 467's review material after the merge.

Step list for the orchestrator:
1. Record this plan with the backlog CLI (the card is tracked); plan-prep commits the review folder.
2. Plan review, then launch: `node scripts/analysis/backlog-lane.mjs --task task-477 --lane BL-MCFIX477` (own worktree from the board head).
3. Lane: red (section 4), work commit, station suite on the work commit, output review (code-review lens; the material is small, one input), grounder.
4. Fold the work and review records onto the board (merge commit). The lane does NOT close before this (:829).
5. Lane closes (records only), then fold the close. This is the 469 and 475 order.
6. ~/Buildo-wt-mcapp467 runs `git merge wf2/board` and commits the merge through the hooks. Then `node scripts/analysis/rule-lists.mjs validate` (expect "rule-lists: ok") and `git diff wf2/board -- scripts/analysis/rule-lists.json` (must print nothing). The same for the other three branches of section 5 before any of them closes.
7. Station suite on the 467 merge tip (a new sha; the earlier pass does not cover it).
8. Before the lens inputs: a fresh context-rN.md with backlog-brief, then re-make the diff with the brief's command plus `':(exclude,glob)mobile/package-lock.json'` appended after the existing exclude arguments. Echo the command and check it holds the argument (a diff made with the old list brings the lockfile back and lens-input refuses it again). Then lens-input, then the output review.
9. The push of the board is the operator's, through the station.

#### 7. Does lens-input then accept the task-467 material
Yes, by the code; not run.
- Measured (splitDiff in memory over ~/Buildo-scratch/lanes-20261129/BL-MCAPP467/out-r1.diff): 1,067,988 bytes, 1,067,827 characters, 31 files. mobile/package-lock.json is 981,649 of it.
- Without the lockfile: 30 files, 86,178 characters. The largest remaining per-file diffs: .cursor/MCFRONTEND-QUEUE.md 31,043; mobile/__tests__/expoSdkPins.test.ts 7,215; mobile/__tests__/nativeProjectConfig.test.ts 5,461; mobile/__tests__/notificationHandler.behaviour.test.tsx 4,792; mobile/__tests__/flightCardSwipe.ui.test.tsx 4,562; scripts/analysis/bylaw-validation/coa-expected/prereg-MF-101-1.json 4,443; mobile/package.json 3,790. Every other file is under 3,000.
- **No other single file is over the room** (106,296). The largest is 31,043, with about 75,000 to spare. No second blocker.
- By the code: the first path of buildLensInputs (rule-lists.mjs:426) gives `unitMax = 107,096 - 86,178 - 800 = 20,118`, at least 0 for a lens with no list, so the diff is not cut. The final length check (:430-433) adds the stamp and a head whose path list is 1,225 characters: about 12,704 + 86,178 + 1,500, roughly 100,400, under 120,000. So expect one input, chunk 1 of 1. If the fresh context is larger, the tool falls back to cutting at file boundaries (:434-453), and no file is near the room.
- After the merge the diff is re-made, so the figures move slightly (a new context-rN, any board change on 467's Files line).

Files: scripts/analysis/rule-lists.json, src/tests/backlog/rule-lists-table.logic.test.ts

Files line check: `resolve --type fix --letter S` on that line attaches agents-s5-1to3, agents-s7-s11, eng-all, plan-protocol, inc-S and ms-S; `exempt` and `unmatched` are empty. All are in `output_off`, so they apply to the plan review only. The task file, docs/reports/reviews/task-477/ and docs/reports/lanes/ are always allowed by the Files hook. No generated file changes.

Operator steps: none.

Not in this card:
- Any wider lockfile policy (a local lockfile check in pre-commit or the push suite, `npm ci --dry-run`, or a rebuild-and-compare check).
- The root package-lock.json (stays in the review).
- mobile/package.json (stays in the review).
- Splitting a single file inside lens-input, or any change to the bound.
- Any change to Mobile CI, the hooks, the brief or the close check.
- The DONE-mark problem (RR-0565; its own card after investigation).

OPERATOR QUESTIONS: none.

UNVERIFIED:
- npm ci refusing a lockfile out of step with package.json: npm's documented behaviour; not run.
- Whether a pull request will exist for task-467 so Mobile CI runs before landing (mobile-ci.yml:7-13 runs on pull_request and on push to main only).
- Whether the pre-commit hook lets a red test-only commit through (on task-475 it refused it).
- The one-chunk estimate in section 7: computed from the code and the lane's refusal numbers, with the context of round 1; lens-input was not run.
- That the 467 merge of wf2/board is clean: no shared paths today; the real merge is not run until this card folds.
- Whether wf2/mcstor265, wf2/mcweb474 and wf2/dbj336 are live lanes due to close inside the window.

STATUS: ready

Plan review round 1: 11 folded, 0 task, 0 ruling, 0 wontfix, 1 pile; grounder docs/reports/reviews/task-477/GROUNDER-PLAN.md; triage docs/reports/reviews/task-477/TRIAGE-PLAN.md
plan-error-paths#1 MED folded the working-director
regression#1 MED folded so no other glob can

## Implementation Notes
2026-11-29 taken on the board at lane launch (lane BL-MCFIX477, worktree /Users/brettpreston_macmini/Buildo-wt-mcfix477, branch wf2/mcfix477), RR-0240

2026-11-29 red: tests T1-T4 written first (rule-lists-table.logic.test.ts); red attempt = commit of the test and task file only, refused by the pre-commit related run (red.out in the lane folder).

2026-11-29 work: rule-lists.json exempt gains mobile/package-lock.json (last element), its $comment line naming npm ci in Mobile CI, and the half clause in the V2.LIST round 7 comment; red run 2 failed / 33 passed of 35 (T1 :159, T3 :206); green is the work commit's pre-commit related run. No departure from PLAN-477-v1.

## References
- docs/reports/reviews/task-477/GROUNDER-PLAN.md
- docs/reports/reviews/task-477/TRIAGE-PLAN.md
- docs/reports/reviews/task-477/seat-integration-1.md
- docs/reports/reviews/task-477/seat-reality-check-1.md
- docs/reports/reviews/task-477/seat-regression-1.md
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
- RR-0502 review skip list: add the generated phone picture copies (card 465 blocker) — "465 a" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2613)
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
- RR-0502 review skip list: add the generated phone picture copies (card 465 blocker) (names RR-0502) — "465 a" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2613)
- RR-0550 generated 127 surface reports exempt from the output review (names RR-0550) — "a" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2845)

## Prior reviews and lane reports
### task-477 (this task)
- docs/reports/reviews/task-477/FINDINGS-PLAN.md
- docs/reports/reviews/task-477/FOLD-CHECK.md
- docs/reports/reviews/task-477/GROUNDER-PLAN.md
- docs/reports/reviews/task-477/QUESTIONS-RULED.md
- docs/reports/reviews/task-477/TRIAGE-PLAN.md
- docs/reports/reviews/task-477/seat-integration-1.md
- docs/reports/reviews/task-477/seat-reality-check-1.md
- docs/reports/reviews/task-477/seat-regression-1.md

## Dependencies
- (none)
