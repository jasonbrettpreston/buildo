# Seat: reality-check: task-477 plan (PLAN-477-v1)
Saved by: the orchestrator, from the seat's hand-back message, verbatim. The seat ran as a read-only agent and wrote no file in the repo; no word of the findings below is the orchestrator's.


Basis: I re-ran every "Facts found" item of PLAN-477-v1 read-only at board head e9ae40a7b. I read scripts/analysis/rule-lists.json, rule-lists.mjs, backlog-lane.mjs, check-lane-close.mjs, the test file and .github/workflows/mobile-ci.yml, and I spot-checked the cited spec lines. I ran in-memory node only: matchesAny, the test's `unnamed` logic on a patched copy of the table, the T4 regexes, buildLensInputs over the saved diff, and `rule-lists.mjs resolve`. I ran no test, hook or npm command. I wrote nothing. Every number and every line cite in the plan's sections 2 and 7 holds. The only drift is on the plan's own side facts (listed below). The proof claim holds in code and in memory. npm ci's refusal behaviour stays UNVERIFIED (the plan says so).

## Checked and clean
- **Table cites.** `$comment` rule is :9. The last comment line is :21 and `]` is :22, so the new line goes at :22 as the plan says. `exempt` is :240 with 14 globs. Row `mobile` is :154-157 with `mobile/**`. The `lane-tools` row is :166-170. `output_off` is :247. `protected_paths` is :26 and holds rule-lists.json. The `phone` kind is :268.
- **Tool cites.** rule-lists.mjs has BOUND at :29 and RESERVE at :30. The first refusal is :439, the second form :450, `unitMax` :426, `finalLen` :431-432, the exempt validate :153, the exempt resolve :276, renderPage :550 and the lens-input arm :824. backlog-lane.mjs:193 holds the exclude-glob loop over `ruleTable.exempt`. check-lane-close.mjs has :131, :785, :829, :844, :900 and :924 where the plan says. The `:829` text reads "the exempt ... differs" in the loop over the four keys.
- **Test cites.** The describe is :149 and `CHECKS` is :150 with 5 names. The exempt list is :156 and holds 17 paths. The not-exempt list is :163 and holds 15. `golden` is :203, `toBe(12)` is :204, `unnamed` is :205 and the planted glob is :207. I ran the real table: 14 exempt, 12 golden. With the glob added there are 13 golden. The test fails with `['mobile/package-lock.json']` if no comment line exists, and passes with the planned line. So the 12 to 13 pin and the forced comment line are right.
- **Matcher.** `mobile/package-lock.json` is false today and true patched. These are false patched: mobile/package.json, package-lock.json, package.json, mobile/x/package-lock.json, mobile/package-lock.json.bak and x/mobile/package-lock.json. `git ls-files | grep package-lock.json$` gives exactly mobile/package-lock.json and package-lock.json.
- **T4 regexes.** The real mobile-ci.yml gives true. Replacing `npm ci` with `npm install` gives false. This is what the plan claims.
- **mobile-ci.yml.** `npm ci --legacy-peer-deps` is at :29, :48 and :78. `cache-dependency-path` is at :28, :47 and :77. `working-directory: mobile` is declared at :21, :40 and :70 (the plan's wording "at :29" means the command, which is fine). Triggers are :3-13: pull_request on mobile/**, push to main on mobile/**, and workflow_dispatch. Nothing runs on a push of wf2/board.
- **Pre-commit.** .husky/pre-commit has `page --check` at :44 and generate-surface-registry at :38. The lockfile appears in no hook. The generated page has 0 hits for "exempt".
- **Resolve.** For "mobile/package-lock.json, mobile/package.json" with type build and letter 1-2, I got mobile-90, mobile-98, mobile-99, surface-136, eng-front, eng-shared, plan-protocol, inc-1-2 and ms-1-2, with `exempt` [] and `unmatched` []. The Files line of the lane's card (task-467, :39) names the literal `mobile/package-lock.json`, so a row (not the exempt list) resolves it, as the plan says.
- **Rulings.** MORNING-DECISIONS.md :2887, :2915-2918, :2920-2923 and :1975-1976 carry the quoted words. The "stays in the review ... npm ci refuses" sentence is in the :2916 verbatim.
- **Diff sizes.** out-r1.diff is 1,067,827 characters (1,067,988 bytes) over 31 files. The lockfile is 981,649. Without it there are 30 files and 86,178 characters. The top files are .cursor/MCFRONTEND-QUEUE.md 31,043, expoSdkPins.test.ts 7,215, nativeProjectConfig.test.ts 5,461, notificationHandler.behaviour.test.tsx 4,792, flightCardSwipe.ui.test.tsx 4,562, prereg-MF-101-1.json 4,443 and mobile/package.json 3,790. Every one of these matches the plan.
- **One-input claim, executed.** I called buildLensInputs in memory with the lane's real context-r3.md (8,911 characters) and the lens-code-review template. With the lockfile it throws the lane's exact text: "at most 106296 fit one input beside the rule list part of 0". With the lockfile removed it returns 1 file of 87,864 characters, which is under 120,000. The compliance and engineering templates also give 1 file, and so do context-r1 and r2. So the remainder fits one lens input, with no chunking and no second blocker.
- **Branches.** wf2/mcapp467 is at 0a3a49698, 7 ahead, its table diff against the board is empty, and its merge-base is 3548e142f. wf2/mcweb474 is 9 ahead with an empty table diff. wf2/dbj336 is 0 ahead with an empty table diff.

### reality-check#1 LOW: the plan says wf2/mcstor265 is 2 ahead of the board, and it is 3 now
Evidence: plan section 5 reads "wf2/mcstor265 (2 ahead)". `git rev-list --count wf2/board..wf2/mcstor265` prints 3 at board head e9ae40a7b. The table diff is still empty.
Why it matters: the lane has moved since the plan was written, so the "live lane" list is not frozen. The window risk is unchanged, because the table is still equal, so the lane will still be refused at close until it merges the board.
Minimum fix: write "3 ahead" or drop the counts. The plan already lists "whether wf2/mcstor265 ... are live lanes" as UNVERIFIED.

### reality-check#2 LOW: the card's DoD cites are stale, and the plan corrects only some of them
Evidence: the plan fixes 08_agents.md :462 and :490 (now :500 and :528) and 124a :988 (now :992). The DoD in the card file also cites 137_mcqueue.md :109, :84 and :63, and 08_agents.md :505. They now sit at:
- "A ruling enters a row as a verbatim dated note": :125 (:109 is Rule 6 text).
- "The status line changes in the same commit as the work": :98 (:84 is a table row).
- "The work landed and the evidence exists": :77 (:63 is other text).
- "Every reply ends with one line": 08_agents.md:545 (:505 is a heading).
Why it matters: DoD items #5, #6, #7 and #10 quote the rule with a cite that no longer holds. The DoD is the check the close reads for "quote the rule first".
Minimum fix: add one line to section 1 mapping these four cites to the current lines, as it already does for the other three.

### reality-check#3 NIT: the head note says the card file is untracked, and it is tracked now
Evidence: plan header "the task-477 card file is untracked on the board today (`git status` shows it as `??`); it must be committed before launch". `git status` now shows ` M` for the card (it was committed in e9ae40a7b, and the plan text is the uncommitted change). `git log -- backlog/tasks/task-477*` gives e9ae40a7b. Only docs/reports/reviews/task-477/ and task-478 are `??`.
Why it matters: wording only. Step 1 of section 6 ("Commit the task-477 card (untracked on the board today)") is now "commit the plan edit".
Minimum fix: change "untracked ... must be committed" to "tracked; the plan text is uncommitted".

### reality-check#4 NIT: T4 does not tie `npm ci` to the mobile folder
Evidence: T4 is `/working-directory: mobile\b/.test(y) && /^\s*- run: npm ci\b/m.test(y)`. The two regexes are independent. I ran it with every `working-directory: mobile` changed to `working-directory: web`: it returns false, so it is not blind there. But it would stay true if only one job kept `working-directory: mobile` (:21 and :40 and :70) while the other jobs' `npm ci` moved elsewhere. The plan's own :29, :48 and :78 cites are not pinned.
Why it matters: the plan words T4 as "Mobile CI runs npm ci in mobile/". The proof is weaker than the sentence. This is not a flaw in the exemption.
Minimum fix: either reword T4 to "Mobile CI still has a `working-directory: mobile` and an `npm ci` step", or say it pins the pair loosely.
