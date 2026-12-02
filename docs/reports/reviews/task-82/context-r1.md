# Review context for task-82 (5.11) written 2026-12-01 by backlog-brief.mjs (round 1)

## Task
task-82 5.11 Speed up the garden-suite split pass (scripts/lib/compute/maxbld/split.js): same...
status: LATER · milestone: m-6 · assignee: @lane · labels: 5, plan:5.11, evidence:planned, unverified, comp:PAN, comp:FIVE, comp:SC, comp:STAT, comp:AV3, comp:BYL, comp:RDG, comp:ID, comp:BLD, comp:HS, comp:FIT, comp:STO, comp:DN

## Description
Full title: 5.11 Speed up the garden-suite split pass (scripts/lib/compute/maxbld/split.js): same candidate set, scoring and order, no search helper, no stored row added, outputs byte-identical on the whole D65 / key v2.1 candidate set (P5.10 outputs, INV-1, INV-3); timed on 100 lots (named list, fixed seed; includes random lots outside the cohort spread across zone-pool sizes, a proposal) before MB-38 (L.5); acceptance: stored-record reads p95 <= 1 s (ruled) and the first open inside the 35 s screen; no longer ahead of an all-lot fill

snapshot: docs/reports/plan-import/raw/2026-11-19/ (sequence.json sha256 12b1774a3bf4)
Estimate: GUESS unmeasured (no speed-up built); MEASURED context: split 7.5 to 21 s per lot, 97 percent of the one-lot time (storage-outcome/measure.md:23); orchestrator re-measure lots 35714, 337023, 105234: 7,968 / 8,915 / 9,658 ms with the split, 244 / 215 / 188 ms without

Plan text at the snapshot: RULED ONE-4 a: keep, start right after push 6; pass mark first-open p95 well under 35 s on 100 random lots
landingPush: push 9 (8.33) if ready, else push 10 (9.11); before L.5; J9 does not wait for it
slicePart: S2 (supports (2) the stored fill and (3) the garden-suite face number)
planNote: storage-policy: title timed on 100 lots (named list, fixed seed; includes random lots outside the cohort spread across zone-pool sizes, a proposal) before MB-38 (L.5); acceptance: stored-record reads p95 <= 1 s (ruled) and the first open inside the 35 s screen; no longer ahead of an all-lot fill (there is no fill; the figure serves the first-open compute and the owner-input recompute)
planNote: holistic: status WAITING 6.43; kept by McStorage policy v2 (first open up to 33.6 s as built against the 35 s screen); no longer ahead of an all-lot fill (the storage ruling answered the sitting that this status waits on)
planNote: answers-738: status RULED ONE-4 a: keep, start right after push 6; pass mark first-open p95 well under 35 s on 100 random lots (ONE-4 a (operator answer page, MORNING-DECISIONS.md:738))
who (plan text): lane
Files: .cursor/MCBYLAWS-QUEUE.md, scripts/lib/compute/maxbld/rows.js, scripts/lib/compute/maxbld/split.js, src/tests/steps/compute_maxbld_scenarios/increment5-split-speed.logic.test.ts, scripts/analysis/bylaw-validation/coa-expected/prereg-MB-114-1.json, docs/reports/panels/MB-114.json

## Acceptance criteria
- #1 Pre-register the expected moves, committed alone — "Pre-register the task's `rules[]` and expected moves" (.cursor/MCBYLAWS-QUEUE.md:109)
- #2 Failing tests are written into the plan and reviewed at plan altitude — "are written INTO the plan and reviewed at PLAN altitude" (docs/specs/00-architecture/08_agents.md:465)
- #3 `write_scope` declared in the brief — "The brief file opens with a front-matter block" (docs/specs/00-architecture/08_agents.md:144)
- #4 PLAN panel run with the lens set, never one generic pass — "NEVER run one generic pass" (docs/specs/00-architecture/08_agents.md:334)
- #5 Fold validated by a grounder that re-executes every claim — "one grounder re-executes every claim in the fold" (docs/specs/00-architecture/08_agents.md:458)
- #6 Built red first, then green, on the tip — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- #7 OUTPUT panel record committed with the work — "is committed with the work (R-KM)." (.cursor/MCBYLAWS-QUEUE.md:116)
- #8 McFrontend build only: queue row first — "No McFrontend work starts without its row in" (docs/specs/02-web-admin/126_maxbld_surface_standard.md:72)

## Implementation Plan
READ FIRST: what overrides the plan body (2026-12-01 evening)
- Pulled forward from increment 5 by the operator's instruction RR-0677 (MORNING-DECISIONS.md, verbatim: "If they arent optimized than reach into the next increments to have a plan or better create the tasks and label them") and his priority note RR-0658 ("We can even move beyond 1D if all teh files are dependent"). Section 0 shows it is safe: no seed, switch, catalogue row, stored row or hash moves; outputs byte-identical.
- The three open questions are decided (operator away; logged for him under "Orchestrator decisions 2026-12-01 evening"): Q1 YES the lane closes at BUILT with the 100-lot timing owed to a later read-only run that is not this lane's; Q2 YES S3 (a memo shared across candidates) stays out; Q3 YES a new queue row MB-114.
- Ids claimed in ~/Buildo-scratch/ids on 2026-12-01 for this card: MB-114, round-loop1-87, round-228. Lane name: mcengine82. Lane folder date: use the launch day's date where the plan says 2026-12-02.
- Commit 0 (the MB-114 queue row and the Next free id note) is made by the LANE in its own worktree, not on the board, so it cannot collide with a fold in progress; lane mcreport486 also edits .cursor/MCBYLAWS-QUEUE.md (its MB-113 row and the same Next free id line), so the lane writes its queue edits as dated notes in the form task-486 used and expects a text merge when the board is merged in by the orchestrator.
- The Files line below is the one line the tools read. The card's own task file and the lane's record folders (docs/reports/lanes/..., docs/reports/reviews/task-82/) are not on it: records are exempt and the task file is checked by its own rules.
Files: .cursor/MCBYLAWS-QUEUE.md, scripts/lib/compute/maxbld/rows.js, scripts/lib/compute/maxbld/split.js, src/tests/steps/compute_maxbld_scenarios/increment5-split-speed.logic.test.ts, scripts/analysis/bylaw-validation/coa-expected/prereg-MB-114-1.json, docs/reports/panels/MB-114.json
- OWED before launch: docs/reports/loop-records/1/round-87.json belongs on the Files line (the build commit adds it), but the rule-list row for docs/reports/loop-records/ (approved by RR-0666 item 2) is in lane mcreport486 commit f5dab2670 and not yet on the board, so the plan gate refuses the path today. It is added back to the Files line, in the Description and here, when that row is on the board; the lane is not launched before that.
- Lane practices (RR-0679): only the lane writes this card's file after launch; the orchestrator starts the grounder when the review inputs are committed; commit at a boundary, write NEXT.md early, run the station after the build commit.

PLAN-82-v1 (task-82 · 5.11 garden-suite split pass speed-up · McBylaws queue · lane to be named · stage 2 plan). I read everything without writing. Line numbers are at board HEAD 7a7df031c, /Users/brettpreston_macmini/Buildo-wt-board.

#### 0. Can it be pulled forward? Yes. It is safe.
- **What it depends on.** The card names TASK-62 (Push 6), which is DONE (backlog/tasks/task-62 …md:4). The ruling "ONE-4 a: keep, start right after push 6" (task-82 …md:57, :95) is met. The card must land "before MB-38". MB-38 WAITS on MB-46 (.cursor/MCBYLAWS-QUEUE.md:737), so there is nothing to race.
- **Later-increment behaviour.** None changes. Outputs stay byte-identical. No seed, switch, catalogue row, stored row or table changes.
- **Hashes and generated files: none shared.**
- table_version hashes only scripts/seeds/bylaw and scripts/analysis/bylaw (docs/reference/bylaw-layer2-input.json:2 $comment). This plan edits only scripts/lib/compute/maxbld/, so table_version does not move.
- No seed is edited, so no seed hash or settings_sha moves.
- expected-*.json and floors do not move if the output is byte-identical. task-486 holds expected-172.json and expected-4d.json. If a regeneration shows a move, STOP: the change is not byte-identical.
- The report fixtures pin scripts/surfaces schema hashes, not split.js (git show dc8bc58b7). They are untouched.
- **Files shared with task-486.** Only .cursor/MCBYLAWS-QUEUE.md, in two places:
- the "Next free id" line :27;
- the new MB row, placed next to where task-486 adds MB-113.
- Both are textual merge risks only. Land after task-486's commit 0 is on the board, or rebase the queue edits.
- **Loop record ids.** round-loop1-86 is claimed by task-486 (~/Buildo-scratch/ids/round-loop1-86/owner). We take 87. A loop record carries parent_commit and rounds_since_thresholds (loop-record.mjs:48, :51), so whichever lane lands second regenerates its record on the rebased base.
- **Files task-486 holds that this lane must not edit:** determinism.logic.test.ts, layer3-catalogue.json, switchboard.json, Spec 78, Spec 69a.
- **task-484:** no shared file. Its Files line is front-end only and uses MCFRONTEND-QUEUE, not MCBYLAWS.

#### 1. MB row and stage
- **There is no MB row.** The queue mentions 5.11 only at :379 ("UNMEASURED after 5.11"). The queue rule is "A task not listed here is not done" (queue:27).
- **The new row:** MB-114. MB-112 and MB-113 are claimed in ~/Buildo-scratch/ids; the queue line :27 still says MB-112, which is stale. MB-114 is UNVERIFIED until the lane claims it with mkdir.
- **Before any work under scripts/lib/compute, the queue requires:**
1. the row;
2. the prereg, committed alone (queue:109; the RR-0666 note lets it carry the task-82 file);
3. a loop record for the code commit (precedent adc2dffbe: rows.js plus docs/reports/loop-records/1/round-61.json, with the prereg committed alone just below);
4. a `McBylaws-Task: MB-114` trailer;
5. the panel record docs/reports/panels/MB-114.json (queue:116, R-KM);
6. the `Task: task-82` trailer with the task file in the diff (G3 hook).
- **Stage now:** 2 (plan with tests).

#### 2. Rules quoted
- **Card** (task-82 …md:52): "same candidate set, scoring and order, no search helper, no stored row added, outputs byte-identical on the whole D65 / key v2.1 candidate set (P5.10 outputs, INV-1, INV-3)".
- **Ruling ONE-4 a** (task-82 …md:57, :95; RR-0164): "keep, start right after push 6; pass mark first-open p95 well under 35 s on 100 random lots".
- **M-403** (69a:544): "candidate splits are the catalogue rows of M-390, scored by the evaluator, with the split disclosed and no search helper".
- **M-390/M-403 dated note** (69a:683): "each candidate re-runs the existing main-house rows with `buildable_depth_m` (and, on path A, the footprint) injected through the M-415 seam … The per-candidate evaluation is the M-415 seam re-run, not a search."
- **M-61** (69a:121, quoted at queue:101): "Layer 3 report fields are declared formulas, run by the one evaluator … No code names a zone, a scenario or a regulation id."
- **R-KM** (124a:1029): "No exception paths … each step code commit carries its panel record."
- **R-IZ** (124a:992; the card cites :988, which is 4 lines off): "no change adds a tool, field or rule its card or ruling did not name".
- **On/off switches.** M-476 (rows.js:335-337 cites it) puts a later revision of a formula behind its own switch. This change revises no formula, so it adds no switch. I did not find a rule that puts a pure speed change behind a switch (UNVERIFIED that none exists).
- **Process.**
- queue:107: "Changing a test assertion, a floor, an oracle case or a worked example is a ruling." So no existing assertion moves.
- 08_agents.md:490: "Red tests first, then the code, through the real hooks."
- **Principles served:** scalable, accurate (byte-identical), standardized (one path, no second runner).

#### 3. FACTS: where the time goes (read from code)
**Measured before.** These are recorded in ~/Buildo-scratch/lanes-20261117/storage-outcome/measure.md. I read the file; I did not re-run anything.
- The split is 7.5 to 21 s per lot. Without it, the lot takes 236 to 284 ms (item 8).
- The time grows with the zone pool size, 145 to 1,271 (item 2).
- CPU profile of lot 6640, 10.2 s in total (item 3):
- neighbour-facts.js median/onePerLot: 3.9 s;
- rows.js effectiveSwitches: 1.9 s;
- computeRowIn: 1.2 s;
- l3Env: 1.0 s;
- two-structure.js: 0.6 s.
- The golden-25 fixture pools are small, with no zone pool (item 1). So the golden 25 cannot show this cost unless the pools are enlarged.

**The loops in split.js:**
1. **Contexts.** chooseSplit (split.js:151-167) loops over 2 arms (vocab suite_height: suite_low, suite_tall) × paths × allocations. Path B has 1 allocation and path A has 3, so 8 contexts. splitResults (:205) does this for each add-on type; there are 3 garden-suite types per lot.
2. **Two fresh runners per candidate depth.** evaluate (split.js:41-49) makes 2 `rows.runRowsIn` calls. Each call builds a new runner with an empty memo (rows.js:482-484 → makeRunner :435-438). So every row in the closure of main GFA, width, storeys and the suite rows is recomputed for every depth.
3. **Row candidates are read one at a time, in every context** (split.js:97-103): one runRowsIn per `row` candidate. There are 8 common candidates, plus 3 on path B or 2 on path A (building-types.json split). Their values depend only on the arm and the inputs, yet they are recomputed in all 4 contexts of each arm.
4. **Crossings** (split.js:110-132): each interval between candidate points costs 2 evaluates, which is 4 runners. The common crossing declares refine_steps 12, so each sign change adds up to 12 more evaluates (split.js:129, refineRoot :76-85).
5. **Final scoring:** one evaluate per candidate depth (split.js:157-160).

**The repeated work in rows.js, for every computed expression row, in every runner:**
6. effectiveSwitches(switchboard, inputs) (rows.js:394, :49-56). It loops over the 170 switchboard rows, and each stateOf → findById scans those 170 again (rows.js:42-46), so about 170² steps per row. The result depends only on the switchboard and inputs.switches.
7. l3Env (rows.js:291-332) rebuilds all of these for every row:
 - targetUnits over 103 dsl_target entries, plus twoStructure.suiteTargetUnits over the same 103 (:296-297);
 - settingVals and settingDecls over 31 settings (:302, :317);
 - geometryDecls and factDecls (:298-301);
 - rowIds over 128 rows (:325);
 - and, when only `neighbours` is given (it always is: the step passes neighbours, not facts, per the comment at compute-maxbld-scen….js:422-425), factsLib.neighbourFacts (:306-308). That function de-duplicates and sorts the zone, street and ring pools for every row (neighbour-facts.js:24-32, :89-99).
 - None of this depends on the row. It depends only on (inputs, runName).
8. findById linear scans over the 128 catalogue rows, in run (rows.js:442), exprResult (:355-356) and withRuns (:282-286).
9. **Expression parsing.** evaluateL3Source parses the text again on every call (scripts/analysis/bylaw/evaluate-l3.mjs:581-583). That file is under scripts/analysis/bylaw/**, so editing it moves table_version, which task-486 re-binds. It is OUT of this card.

**Mutation check.** makeL3Env copies references only (evaluate-l3.mjs:288-309). A grep for writes found only env.switchesRead.push and the trace (:363-365). So handing the evaluator the same switch state, settings, facts and target objects for every row is read-only. The lane re-greps this in dsl.mjs and evaluate-l3.mjs as a plan check.

**Counts at the base.** catalogue 128 rows, 31 settings, 27 facts; vocab 103 dsl_target; switchboard 170 rows (read from the seeds with node -e, read-only).

**Timings.** Every speed-up figure in this plan is UNVERIFIED until the lane measures it (section 6).

#### 4. The change (smallest first)
**Edits:** scripts/lib/compute/maxbld/rows.js and scripts/lib/compute/maxbld/split.js.
- No new require, so the step-closure list (step-closure.logic.test.ts:24-49) is unchanged.
- No new export.
- No new string or number literal. Arm L is shrink-only: split.js may hold only "base"×2 and "/"×1 (mcbylaws/literal-allow.json:13810-13815), and rows.js only its baseline (:13601-). Build cache keys with Map objects keyed by runName or row id, never with a separator string.

**R1. Switch state once per runner (rows.js).**
- makeRunner computes `effectiveSwitches(seeds.switchboard, inputs)` once.
- computeRow/computeRowIn receive it and no longer call it at :394.
- It is exact, because the value depends only on (switchboard, inputs) and both are fixed within a runner.

**R2. The static env pieces once per runner (rows.js).**
- makeRunner builds, lazily and once each:
- targetUnits (with suiteTargetUnits);
- geometryDecls, factDecls, settingDecls;
- settingVals with the inputs.settings overlay;
- rowIds;
- a Map from catalogue id to row, holding the first match, which keeps findById's semantics.
- l3Env reads these instead of rebuilding them.
- Object key order is unchanged because they are built the same way.

**R3. Neighbour facts once per (runner, run) (rows.js).**
- A Map keyed by runName holds the result of `neighbourFacts(inputs.neighbours, cellsOfRun(inputs, runName).averaging_distance_m)`.
- The bt_units_floor merge (:311-312) stays as it is: it makes a new object for each env.
- It is exact, because the cells depend only on (inputs, runName).

**S1. Row candidates read once per arm, over one memo (split.js).**
- A new internal helper, rowCandidateValues(inputs, decl, arm), makes one `rows.runRowsIn([...every distinct row-kind id in common_candidates and every path's candidates], arm, inputs)` call.
- chooseSplit calls it once per arm and passes the result to candidateDepths as a sixth argument.
- candidateDepths then reads `num(vals[c.row])` instead of calling runRowsIn at :101. It keeps one path only: no test or other caller calls candidateDepths (grep of src/tests and scripts).
- It is exact: the memo is deterministic per (row, run), so a shared memo returns the same result as a fresh one. The declared order of the loop is unchanged, so `found` and `pts` are unchanged.

**Not in this card:**
- S2: trimming the crossing-bracket evaluations to rows a and b only. It is small and optional; do it only if the measure shows it is worth it.
- S3: a memo shared across candidates for the rows that do not read the injected depth or footprint (see Q2).
- The parse cache in evaluate-l3.mjs (point 9).

#### 5. How byte-identical is proven (no database)
1. **Before/after dump** (the proof of record; the script lives outside the repo).
 - Script: ~/Buildo-scratch/lanes-20261202/task82/dump-split.cjs.
 - Inputs: the golden-25 inputs, built the same way as inputsFor in src/tests/steps/compute_maxbld_scenarios/increment5-split.logic.test.ts:45-61, for 25 lots × 3 add-on types. Also the same lots with synthetic neighbour pools: zone and ring lists of 145, 450, 900 and 1,271 entries from a fixed-seed generator, plus street 110 as on lot 240011.
 - Output, as JSON.stringify at full precision:
   - chooseSplit's full return (best, options, evaluated, range, suiteWidth);
   - splitResults' emitted rows (row, status, value, flags, trace);
   - runAllRows for all 6 types.
   - Then the sha256 of the whole.
 - Run it on a git archive of the parent and on the build tree, the read-only method of measure.md. The two shas must be equal.
 - Save the outputs as docs/reports/lanes/2026-12-02/task82/dump-before.out and dump-after.out.
 - If task-486 lands first, re-run both sides on the rebased base.
2. **Existing oracles stay green and unchanged.**
 - increment5-split.logic.test.ts: 258 cells within 0.02 m², 12 refused.
 - increment5-split-d65.logic.test.ts.
 - golden-25.logic.test.ts: 175 cells and the seven compared cells. These are the "25-lot runs" and the "seven" that apply here.
 - increment2-worked-examples, increment3-worked-examples, increment6-renovation-examples, increment6-owner-input, option-runs, d8-read-wiring, disclosure-carriage, determinism, step-closure, and mcbylaws-literal (arm L).
 - The split tests compare within a tolerance, which is why item 1 is the exact proof.
3. **No hash is pinned in the repo.** Re-pinning one later would be a ruling (queue:107), and task-486's catalogue edits could move it. The exact in-repo guards (G1 and G2 below) compare two computations made in the same tree.

#### 6. Tests first
New file: src/tests/steps/compute_maxbld_scenarios/increment5-split-speed.logic.test.ts.
- The name does not start with "bylaw", so it is not layer23 and not oracle.
- SPEC LINK: 69a M-403, M-415; Spec 78 P5.10; task-82.
- It reuses golden25-harness and the inputsFor shape.
- Counts come from vi.spyOn on the module objects reached through createRequire: rows.runRowsIn, factsLib.neighbourFacts, catalogueLib.settingVals, catalogueLib.settingDecls, twoStructure.suiteTargetUnits. rows.js and split.js call all of these through their module objects (rows.js:297, :302, :307, :317; split.js:43, :47, :101).
- No wall clock is used.
- Run the file on the parent and save red-*.out under docs/reports/lanes/2026-12-02/task82/.

**RED on the parent:**
- **W1 static env once per runner.** For one `rows.runRowsIn([decl.main_gfa_row], 'suite_low', inputs with depth and footprint injected)` call on lot A0561 detached_house_garden_suite, settingVals, settingDecls and suiteTargetUnits are each called exactly 1 time.
- On the parent they are called once per computed expression row.
- **W2 neighbour facts once per run.** The same call with a synthetic zone pool of 1,271 calls neighbourFacts at most `declaredRuns` times, which is 1 plus the number of option values.
- The lane first records the parent count and confirms it is above that bound. If it is not, the lane tightens the bound to the runs actually seen in the result's traces.
- **W3 row candidates once per arm.** In chooseSplit on A0561 detached_house_garden_suite, the runRowsIn calls whose rowIds hold any row-kind candidate id number exactly armsOf(decl, S).length, which is 2.
- On the parent the count is (row candidates per path) × 8 contexts.
- **W4 the whole pass.** In chooseSplit with the 1,271 pool, neighbourFacts calls ≤ runRowsIn calls × declaredRuns length.
- **G2 equal row values.** For each arm, rowCandidateValues equals the values from separate one-row runRowsIn calls (toStrictEqual). candidateDepths with either set returns the same array.
- This is red on the parent only because the helper and the sixth argument do not exist yet. After that it is a guard.

**GUARDS (green on the parent and after):**
- **G1 seam equality.** For all 69 key cases (addon-key-v2.1-suite.json), every candidate in chooseSplit's `options` and `best`, recomputed by `candidateOf(evaluate(inputs, decl, ctx, c.d, []), …)`, is toStrictEqual to the stored candidate.
- The existing files listed in section 5 item 2, unchanged.

**MEASURE (not in the repo; informative only, the timings are UNVERIFIED):**
- ~/Buildo-scratch/lanes-20261202/task82/time-split.cjs.
- Before/after wall time and call counts per lot, on the synthetic pools, 3 repetitions.
- Saved as docs/reports/lanes/2026-12-02/task82/measure.out.

#### 7. Files
See the Files line in READ FIRST (the one line the tools read).

#### 8. Commit order
0. **Launch** (orchestrator; backlog and queue only).
 - Claim MB-114, round-loop1-87 and the next prereg round with mkdir in ~/Buildo-scratch/ids. The ledger shows round-227 as the last, so round-228 (UNVERIFIED).
 - Set task-82 to RUNNING with the Files line.
 - Add the MB-114 row after MB-111 (queue:1021-1026 form). Bump "Next free id" at :27 with an M-246 dated note.
 - Trailer: Task: task-82.
1. **Prereg, alone** (with the task file only, per RR-0666).
 - prereg-MB-114-1.json in the prereg-MB-27-52 shape: round, task MB-114, `rules`, plan_ref, every expected_moves/totals/figure_changes field empty or zero, expected_unchanged naming the golden 25 and the CoA 172 and 4d sets, expected_repin [].
 - The message cites no ids, so R-LE(a) treats it as the bootstrap commit.
 - Recommended rules: M-321, R-MA (the prereg rules, as in every MB-27 prereg) and M-403, M-415.
 - M-403 and M-415 read "RULED …; OWED MB-31" (69a:544, :562). Before writing the file, the lane runs the stage-1 C1 check, `node scripts/analysis/mcbylaws/gate.mjs --commit-msg <file>`, and the C4 tick (queue:108, :110). If either id comes back owed, drop it and keep M-321, R-MA and M-61. M-61 is RATIFIED; whether isRuled accepts RATIFIED is UNVERIFIED.
2. **Build commit, one commit.** It holds: rows.js, split.js, the test file, round-87.json (regenerated by the loop tool on this parent; zero scorer moves; a revert round of increment 1 as in round-61), panels/MB-114.json, the red/green/dump/measure outputs, the task file note and the queue status line.
 - Run the OUTPUT panel on the staged tree first, so the record's `output` is real.
 - Subject: `perf(78_optimal_lot_configuration): …(task-82)`. Whether the commit-msg hook allows "perf" is UNVERIFIED; if not, use fix, and check with gate.mjs --commit-msg.
 - Trailers:
   - `Spec-diff: N-A outputs byte-identical; no contract or owner spec text changes` (precedent adc2dffbe);
   - `Operator-Ruling: "ONE-4 a" (RR-0164)`;
   - `McBylaws-Task: MB-114`;
   - `Task: task-82`.
 - Before this commit the lane runs `npm run step:registry -- <slug>` and reads every row (scripts/CLAUDE.md). This is read-only.
3. **Review inputs round 1**, then the grounder record, then any fix and round 2, all in docs/reports/reviews/task-82/ (the task-488 pattern).
4. **Closing commit** (records only): BUILT; evidence = the build sha, the test names, the equal dump shas, the counts before and after, and the synthetic timings.
5. **Push.** The pre-push full suite runs. The McBylaws summary lists the protected paths (queue, prereg, panel record, loop record) and the operator answers y (R-KP; queue:117).

#### 9. What the gates ask, at each commit
- **Commit 0.** No layer23 path, so arms C and P are silent. The queue is protected, so it shows at push. G3: Task trailer.
- **Commit 1.** The prereg is layer23 (scripts/analysis/bylaw-validation/**). It is the sole prereg with no cited id, so arms C and P pass (cite-arms.mjs:187, panel.mjs:99). The loop check accepts the task file beside it (task-488, e583bffd4). G3: Task trailer and the task file.
- **Commit 2.** split.js and rows.js are layer23 (protected-paths.json:18).
- Arm C: the MB-114 prereg in the PARENT tree, with every rule RULED and every cited id in rules[] and not OWED (cite-arms.mjs:181-211).
- Arm P: panels/MB-114.json in the commit's own tree, with `task`, `plan` and `output` all non-empty (panel.mjs:31-37, :91-108).
- Arm L: no new literal.
- Loop gate: scripts/lib/compute/maxbld/** is code under the policy's layer23 (loop-gate-context.mjs:474), so the loop record must equal a regeneration and the prereg must have been committed alone first (R-MC).
- Pre-commit: typecheck, lint, and vitest related on the staged files.
- **Push.** Full suite, the loop gate at pre-push and CI, and the operator's y on the protected summary.

#### 10. What needs the operator
- No ruling, no database GO.
- Only the y at push, which every protected-path push needs.
- The card's own acceptance, "timed on 100 lots", needs read-only dev-DB reads, and that is not in this lane (Q1).

#### 11. Open questions
- **Q1.** Close this lane at BUILT, with the 100-lot timing owed to a later read-only run? Recommend **yes**. The lane cannot read the database; the synthetic pools reproduce the cost driver (measure.md items 2 and 3); and ONE-4 a's pass mark is a real-lot figure.
- **Q2.** Keep S3 (one memo shared across candidates for the rows that do not read depth or footprint) out of this card? Recommend **yes**. The 69a:683 note says each candidate "re-runs the existing main-house rows … through the M-415 seam". Skipping those rows reads as a ruling question; bring it as a separate card only if the after-measure is still far from the target.
- **Q3.** Use a new row MB-114 rather than filing under MB-27? Recommend **yes**. MB-27 would mean editing the shared docs/reports/panels/MB-27.json and adding to the MB-27 prereg chain. A new id keeps every gate file this lane writes its own.

## Implementation Notes
Dated note 2026-11-18 (M-246, prior text kept; RR-0164 · task-82 · Backlog; operator, verbatim: "ONE-4 a")

## References
- docs/reports/plan-import/raw/2026-11-19/sequence.json#5/5.11
- ~/Buildo-scratch/lanes-20261117/storage-outcome/OUTCOME.md#L16 sha256=f8d903a4e461
- ~/Buildo-scratch/lanes-20261117/inc-plan/5/BUILD-PASS.md#L1 sha256=1f5e65442637

## Documents
- backlog/docs/increments/doc-7 - Increment-5-requirements.md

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
- RR-0164 Answer ONE-4 — "ONE-4 a" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738)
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
m-6 Increment 5: garden suite add-on [5]

### Description

Increment 5: garden suite add-on

### Problems
- All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:13392) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:13398) "Display-text registry empty, so the renderer throws"
- Garden-suite face numbers not bound (~/Buildo-scratch/plan-gen/out/finalplan.json:13404) "Garden-suite face numbers not bound"
- 80,682 addon_cand rows stored, never shown (~/Buildo-scratch/plan-gen/out/finalplan.json:13413) "80,682 addon_cand rows stored, never shown"
- CoA: no owner, no catalogue rows (~/Buildo-scratch/plan-gen/out/finalplan.json:13419) "CoA: no owner, no catalogue rows"
- Cost lines exist for only 5 scenarios (~/Buildo-scratch/plan-gen/out/finalplan.json:13425) "Cost lines exist for only 5 scenarios"
- 8-10 s per lot (garden-suite split): slows a first open (up to 33.6 s measured) and owner input; the all-lot fill itself is dropped by the storage ruling (MORNING-DECISIONS.md:702) (~/Buildo-scratch/plan-gen/out/finalplan.json:13432) "8-10 s per lot (garden-suite split): slows a first open (up to 33.6 s measured) and owner input; the all-lot fill itself is dropped by the storage ruling (MORNING-DECISIONS.md:702)"

### Project objectives
- Objective: finish a completed project, a database that works and is ready (operator 2026-11-17) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "our objective is to finish a completed project ie a database that works and is ready"
- The database exists to service the designed report, details and search page (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "the database is created to service the existing report and details as clairfied in the McFrontend. This includes the search page"
- A task that serves neither a designed element nor a supporting function is most likely not relevant (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "If the ultimate numbers are not servicing this... or a supporting function the task most likely is not relevant or feeds old code"
- Five principles, keep it simple, no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3) "standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep"
- One plan only (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "we need one plan - we can only execute one plan"

### Increment objectives
- Increment 5 adds the garden suite add-on; laneway disclosed until MB-57 (origin:.cursor/MCBYLAWS-QUEUE.md:91) "Rear-suite add-on: garden suite (laneway disclosed until MB-57)"
- What the customer sees: garden suite cards on a detached house and houseplex (~/Buildo-scratch/lanes-20261117/req-elements/elements-by-inc.json:1895) "Garden suite add-on (rear suite with a detached house / houseplex; future cards)"
- The face is House size and cost plus Garden suite size and cost; gain is not on the card (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:235) "Suite card face = House: Max Build Size + Cost to Build; Garden suite: Max Build Size + Cost to Build. Gain is NOT on the card"

### Deliverable
- Done means the scenario works for a customer on a real lot on the real page (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "An increment is done only when, on a real lot on the real page"
- The nine parts: engine rows, storage as ruled, page section and binding, display text, public route, cost line, CoA per option, search hand-off, measured check (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "(1) engine rows right (answer key); (2) stored as ruled"
- Measured population: the designed element is populated, counted on the admin/tester page (~/Buildo-scratch/lanes-20261117/replan/SCENARIO-SLICES.md:44) "P12 Measured population"
- Measurable check: 5.7: Measured check C-5: every designed garden-suite element bound, served and populated on the admin/tes (~/Buildo-scratch/plan-gen/out/finalplan.json:13319) "Measured check C-5: every designed garden-suite element bound, served and populated on the admin/tes"
- Problem closed at the end of this group: All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:13392) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Problem closed at the end of this group: Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:13398) "Display-text registry empty, so the renderer throws"
- Problem closed at the end of this group: Garden-suite face numbers not bound (~/Buildo-scratch/plan-gen/out/finalplan.json:13404) "Garden-suite face numbers not bound"
- Problem closed at the end of this group: 80,682 addon_cand rows stored, never shown (~/Buildo-scratch/plan-gen/out/finalplan.json:13413) "80,682 addon_cand rows stored, never shown"
- Problem closed at the end of this group: CoA: no owner, no catalogue rows (~/Buildo-scratch/plan-gen/out/finalplan.json:13419) "CoA: no owner, no catalogue rows"
- Problem closed at the end of this group: Cost lines exist for only 5 scenarios (~/Buildo-scratch/plan-gen/out/finalplan.json:13425) "Cost lines exist for only 5 scenarios"
- Problem closed at the end of this group: 8-10 s per lot (garden-suite split): slows a first open (up to 33.6 s measured) and owner input; the all-lot fill itself is dropped by the storage ruling (MORNING-DECISIONS.md:702) (~/Buildo-scratch/plan-gen/out/finalplan.json:13432) "8-10 s per lot (garden-suite split): slows a first open (up to 33.6 s measured) and owner input; the all-lot fill itself is dropped by the storage ruling (MORNING-DECISIONS.md:702)"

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
- MF-ADDON draft: ~/Buildo-scratch/mcfrontend/MF-ADDON/draft.md (garden-suite card design)
- RESOLVE.md garden-suite card and MB-44 order: ~/Buildo-scratch/lanes-20261117/resolve-design/RESOLVE.md (garden-suite items A1-A5 and rulings R1-R9)
- Garden Suite Cards: https://claude.ai/artifact/AhP3UQgmGHjC66tWiUU4qA (garden-suite card design)
- Report Theme B · Daylight model (latest drawn mock; local report-themes/pub/B.html): https://claude.ai/artifact/LRAd9sbNHxyoDWhBcyZpyJ (latest drawn report; the current report = this mock + later rulings, base confirmed by the operator 2026-11-18)
- req-rulings/CHANGES.md (report element rulings after the brief): ~/Buildo-scratch/lanes-20261117/req-rulings/CHANGES.md (later rulings win over the brief)
- elements-by-inc.json (per-scenario report element list): ~/Buildo-scratch/lanes-20261117/req-elements/elements-by-inc.json (what the customer must see)
- LOT-VIEWS-RULE.md: ~/Buildo-scratch/mcfrontend/report-themes/LOT-VIEWS-RULE.md (lot view drawing rule)
- inc-plan/5 (review, sitting, push contents): ~/Buildo-scratch/lanes-20261117/inc-plan/5/SITTING.md (the increment plan reviewed under the protocol)
- mcbylaws inc5 WALK2: ~/Buildo-scratch/mcbylaws/inc5/WALK2-20261112.md (increment 5 rulings 2026-11-12)

### Rulings
- Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- Launch means users on the live customer report, not tester preview (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:568) "LAUNCH = users on the live report"
- McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- Colour ruling D-1 (2026-11-14): the built report must look like the Daylight B mock; this is a colour ruling, not a whole-layout approval (~/Buildo-scratch/mcfrontend/MF-83/plan.md:219) "the built report must look like the Daylight B mock"
- Earlier approval: dark mock v21 (2026-11-10); superseded for colour, summary, gallery, lot views and See details sheets by the later theme and rulings (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:866) "2026-11-10 mock v21: APPROVED (operator, verbatim)"
- Theme ruled: Daylight B (light) with the summary at the top (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1094) "RULING: report theme = B Daylight model (with the options-at-a-glance summary)"
- Report base confirmed by the operator: the published Report Theme B · Daylight model + the later rulings (CHANGES.md); identity of the published page vs pub/B.html being checked (REPORT-DELTA) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:665) "I have the artifact Report Theme b - Daylight  model"
- Garden-suite face = two size and cost pairs, gain not on the card (2026-11-14) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:235) "Suite card face = House: Max Build Size + Cost to Build"
- Operator direction 2026-11-17: fix the garden-suite card with MF-ADDON as its design (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:641) "fix the garden-suite card (MF-ADDON as its design"
- Laneway suite is held back but shown as a scenario card with no numbers until MB-57 (2026-11-15) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:339) "I think we hold on the laneway suite"
- The 80,682 addon_cand rows question (Q2 (a)); the restore ruling is open (q7) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:614) "Q2 (a) amended 2026-11-17: addon_cand_* rows may be stored until MB-111"
- Open question 4 (ONE-SITTING.md): 5.11: add the garden-suite split speed-up (same outputs, byte-identical, measured on 100 lots) before the MB-38 fill, an (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:14) "5.11: add the garden-suite split speed-up (same outputs, byte-identical, measured on 100 lots) before the MB-38 fill, an"
- Open question 6 (ONE-SITTING.md): Garden-suite card and binding (RESOLVE R2, R3, R4, R9): A1a classes and texts as written; split outputs bind by the new (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:16) "Garden-suite card and binding (RESOLVE R2, R3, R4, R9): A1a classes and texts as written; split outputs bind by the new"
- Open question 7 (ONE-SITTING.md): Stop storing the 14 addon_cand working rows (RESOLVE R5, R6, R7): new (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:17) "Stop storing the 14 addon_cand working rows (RESOLVE R5, R6, R7): new"
- Open question 8 (ONE-SITTING.md): RESOLVE R8 (offered extra): also stop storing the 26 further internal rows read by nothing? y / n. (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:18) "RESOLVE R8 (offered extra): also stop storing the 26 further internal rows read by nothing? y / n."
- Open question 20 (ONE-SITTING.md): Q-COA and Q-COAN (CO.1, CO.2: on the critical path): (a) status-only CoA rows land in the increment 8 seed window and nu (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:35) "Q-COA and Q-COAN (CO.1, CO.2: on the critical path): (a) status-only CoA rows land in the increment 8 seed window and nu"
- Open question 21 (ONE-SITTING.md): Q-5-COST (5.6): what prices the House tile on a garden-suite card? (a) the house type's existing cost line on main_gfa_w (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:36) "Q-5-COST (5.6): what prices the House tile on a garden-suite card? (a) the house type's existing cost line on main_gfa_w"

### Storage set-up
- McStorage policy v2: a lot's numbers (main page and See details) are computed on first open from the search page (behind the 35 s loading screen), on track, or on owner input; stored with the stamp (Layer 2 table_version, evaluator_version, settings sha); a stale record is never served and is recomputed; no record for unopened lots; no all-lot fill (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:704; ~/Buildo-scratch/lanes-20261117/storage-policy/McSTORAGE-POLICY-v2.md) "undefined"
- Loading screen: starts at the search pick, waits for the numbers up to 35,000 ms (LOAD.1 to LOAD.3); skipped for a re-opened lot (its record is read); no screen for owner input or the Tracked Lots list (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:696; ~/Buildo-scratch/mcfrontend/MF-62/plan.md:44) "undefined"
- The garden-suite split is 97 percent of the one-lot time: 0.1 to 33.6 s as built, median 10.9 s (20 lots); 0.24 s without it. 35 s covers the 20 measured lots; 5.11 is still needed for the ruled p95 <= 1 s on reads and for owner recompute (~/Buildo-scratch/lanes-20261117/storage-ondemand/REPORT.md:37) "undefined"
- ST-5 AMENDED 2026-11-18 (store on first open; prior text kept, superseded where it conflicts) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:126) "undefined"
- ST-3 AMENDED (Layer 3 sizing line and room check for the opened-lot store) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:75) "undefined"

### Register rulings of this group (operator words)
- RR-0012 2026-11-15: Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- RR-0014 undated: McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- RR-0060 2026-11-15: Laneway suite is held back but shown as a scenario card with no numbers until MB-57 (2026-11-15) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:339) "I think we hold on the laneway suite"
- RR-0137 2026-11-18: For increments 1b-10: all tasks present to fulfil each increment's objectives and deliverables (rulings most relevant, McStorage policy, compliance, project objectives; ensure relevancy); tasks optimised holistically, then within each increment, updated in the plan (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:729) "ensure all tasks are present to fufill the increments objectives and deliverables"
- RR-0143 2026-11-18: Concept photo lot-size bands: six bands, under 1000 sq ft, 1000-2000, 2000-3000, 3000-4000, 4000-5000, 5000+ (operator answer IMG-1 b; replaces the three-band rule) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "IMG-1 b, note: "Under 1000 sq ft 1000-2000,2000-3000,3000-4000, 4000-5000, 5000+""
- RR-0144 2026-11-18: Stored lot records are purged after 90 days unopened (operator answer PRG-1 a); tracked lots are never purged while tracked (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "PRG-1 a (purge after 90 days unopened)"
- RR-0145 2026-11-18: Tracked lots are refreshed in the background when the stamp moves (operator answer TRK-1 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "TRK-1 a (background refresh of tracked lots when the stamp moves)"
- RR-0154 2026-11-18: When a task completes the next ready task starts at once; a task blocked on an operator question goes to the answer page and work moves to the next unblocked task; nothing waits idle. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:754) "it should pull the next task as something completes or move to the next task if a question remains"
- RR-0163 2026-11-18: J4 (MB-90 cost-rate refresh with the 106.2 index rebase) runs now (ONE-2 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "ONE-2 a"
- RR-0164 2026-11-18: Keep 5.11 (garden-suite split speed-up, same outputs) and start it right after push 6; pass mark: first-open compute p95 well under 35 s on 100 random lots (ONE-4 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "ONE-4 a"
- RR-0168 2026-11-18: Garden-suite card House tile price: the house type's existing lineCost applied to main_gfa_with_suite_sqm (only if Spec 88 allows a per-type area override); operator note: "prices the same way as the main house but with a cost figure for a garden suite" (ONE-21 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "ONE-21 a"
- RR-0174 2026-11-18: Loading screen: the animation always runs its full set length (report_check_min_ms = 35,000 ms, default and maximum); the button to open the report shows when the lot's numbers are ready, at any time after the animation completes. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:779) "the animation still needs to be complete.. the button shows when its ready - anytime after the animation completes"
- RR-0176 2026-11-18: Loading screen: the animation keeps its own length (23 s today, may change later) and always runs to completion; the button to open the report shows only when the report AND See details are loaded, however long that takes (no 35 s cap); the 35,000 ms setting change (LOAD.3) is not needed now. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:785) "yes that is correct"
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
- RR-0217 2026-11-19: Concept photo gallery: three concept photos per scenario, each a different idea; options 1 and 2 add the 1,500 / 3,000 / 5,000 sq ft sizes. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:861) "we need three each"
- RR-0219 2026-11-19: Backlog-home plan v8 is authorized (PLAN LOCKED): loader + three gates + Backlog's browser; D1-D5, D7-D10 as recommended; every relevant spec note lands; every imported task carries all available information; the 1·A tasks are updated or removed against the plan through the panel. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:871) "approved. ensure that all the relevant specs are updated and all the increment tasks with all the new information that can be given to the tasks"

### Compliance codes in use
- PAN: Panel lenses on every plan item: compliance, grounding, reality, options, regression, integration, surrounding work, then final check (~/Buildo-scratch/panel-tools/PROTOCOL.md:9)
- FIVE: Five principles: standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3)
- SC: Simplicity guard: a task is added only if it fills one of the nine slice parts or one supporting function, with a source (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:25)
- STAT: One status line per row, replaced in the same commit as the work (Spec 137 rules 1 and 3) (origin:docs/specs/00-architecture/137_mcqueue.md:45)
- DN: A ruling enters its row as a verbatim dated note, prior text kept (M-246; Spec 137 rule 10) (origin:docs/specs/00-architecture/137_mcqueue.md:109)
- REN: Relay check: a claim that nothing covers it is checked by a grep of the full record and the search is quoted (~/Buildo-scratch/panel-tools/PROTOCOL.md:48)
- AV3: McDonald's Airtight V3: the step standard (Spec 122/124/132 path); no exception paths; calcs as data, switches, tests first (origin:docs/specs/01-pipeline/124_step_standard_policy.md:250)
- BYL: McBylaws process: by-law step conversion; queue row first; no code names a zone, scenario or regulation id (M-61) (origin:.cursor/MCBYLAWS-QUEUE.md:100)
- RDG: Every reading we made ourselves carries a confidence and an evidence pointer (M-481) (origin:docs/specs/01-pipeline/69a_mcbylaw_register.md:624)
- ID: Claim every MF, FE, MB, migration, prereg round, D and M number in the ID ledger before use (MCINC-8) (origin:docs/specs/00-architecture/08_agents.md:496)
- BLD: Build on the tip: red tests first, then code, through the real hooks (MCINC-4) (origin:docs/specs/00-architecture/08_agents.md:490)
- HS: Hooks plus the full suite on the current origin tip before anything is called ready (MCINC-4) (origin:docs/specs/00-architecture/08_agents.md:490)
- FIT: Design-fit gate: every stored or built value maps to a designed McFrontend element or a named supporting function; every designed number bound, served, populated (~/Buildo-scratch/panel-tools/PROTOCOL.md:25)
- RH: Rehearse every DB job on the local test stack, with the real hooks, before the go (MCINC-7; Spec 137 rule 9) (origin:docs/specs/00-architecture/08_agents.md:495)
- GO: Operator-typed GO on dev, one DB job at a time (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:84)
- STO: McStorage rulings ST-1..ST-8: headline record per (parcel, option); detail on demand; long form for bounded cohorts only (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:130)
- MCP: McProof: scope and answer key first, hand-derived from the by-law text; disputed items walked one at a time (Spec 08 11.8 MCINC-1) (origin:docs/specs/00-architecture/08_agents.md:486)
- DDV: Data-driven validation: test readings against permits, CoA and past research before asking the operator (operator 2026-10-31) (~/.claude/projects/-Users-brettpreston-macmini/memory/data-driven-bylaw-validation.md:3)

### Documents
- Requirements: backlog/docs/increments/doc-7 - Increment-5-requirements.md
- McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-7 - Increment-5-requirements.md#L20) and docs/reports/plan-import/raw/2026-11-19/elements-by-inc.json#5
- McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md#L112-L112 and docs/reports/plan-import/raw/2026-11-19/storage-by-group.json#5

## Document sections
Cap: 120 KB in total, 12 KB per block (document blocks below; an omitted block costs its notice against the total); a block that would pass the total is listed as omitted. Sections named in a link (#L<n>-<m> or a section title) are read; with none named, the first 12 KB.

### backlog/docs/increments/doc-7 - Increment-5-requirements.md lines 1-44 of 44
~~~
---
id: doc-7
title: Increment 5 requirements
type: specification
created_date: '2026-11-19T04:56:00Z'
updated_date: '2026-11-19T04:56:00Z'
---
# Increment 5 requirements

Source: elements-by-inc.json, built.json (as of origin 154e7b13f), matrix-verified.json, current.json of the snapshot docs/reports/plan-import/raw/2026-11-19.

## Built state
Nothing is built for the garden-suite or rear-suite cards: report-page.json has no section for them.
counts: {"BUILT":0,"BUILT-NO-DATA":0,"NOT BUILT":36}


## Scenario
Garden suite add-on (Option 5 of the current report: the ruled face of four tiles, MORNING-DECISIONS.md:235)

## Elements
| id | element | where | status | deliverers | built |
|---|---|---|---|---|---|
| SUM | Summary item at the top, one per option: smaller photo + option name + Max build estimate | main | NOT-BUILT | MF-83 GAP.1 | NOT BUILT |
| GS-HS | House: Max Build Size | main | NOT-BUILT | 5.3 5.5 | NOT BUILT |
| GS-HC | House: Cost to Build | main | NOT-BUILT | 5.6 | NOT BUILT |
| GS-SS | Garden suite: Max Build Size | main | NOT-BUILT | 5.3 5.5 | NOT BUILT |
| GS-SC | Garden suite: Cost to Build | main | NOT-BUILT | 5.6 | NOT BUILT |
| RULING | Garden-suite card face: House Max Build Size + Cost to Build; Garden suite Max Build Size + Cost to Build (gain not on the face) | main | NOT-BOUND, NOT-BUILT | 1.3 MB-44 MB-38 L.5b 5.1 5.3 5.5 | NOT BUILT |
| PIC | Main picture (fixed image chosen by scenario and lot type) | main | NOT-BUILT (GAP.2 READY) | MF-38 GAP.1 GAP.2 | NOT BUILT |
| GAL | Concept photo gallery behind the main picture | main | NOT-BUILT (GAP.2 READY) | MF-83 MF-38 GAP.1 GAP.2 | NOT BUILT |
| VIEW-A | From above (drawn from the real lot) | main | NOT-BOUND, NOT-BUILT, STORED-NOT-SERVED, CONTENT-STATIC | 5.3 L.12 MB-109 X:MB109-rehearse MB-88 MF-83 GAP.3 | NOT BUILT |
| VIEW-S | From the side (fixed image per scenario, labels from data) | main | NOT-BUILT (GAP.2 READY) | MB-88 MF-83 GAP.1 GAP.2 GAP.3 | NOT BUILT |
| R+22 | See details sentence on a lower option: "Adds a home, X m2 less floor area in total" | details | ruled after the brief | 5.5 | NOT BUILT |
| R+23 | Laneway suite as its own scenario card (title, one line, low confidence, no numbers) | main | ruled after the brief | MF-85 | NOT BUILT |
| B1 | Option label on the picture (Option 5 card) | main | NOT-BUILT | GAP.4 |  |
| B2 | Option title on the picture (Option 5 card) | main | NOT-BOUND | MB-94 GAP.4 |  |
| B11 | BY-LAW VARIANCES label (Option 5 card) | main | text |  |  |
| B12 | "Can you build bigger?" question (Option 5 card) | main | NOT-BUILT | 1.3 MB-44 MB-38 CO.S123 CO.2 CO.3 CO.6 MB-94 |  |
| B14 | "Did the neighbours build bigger?" question (Option 5 card) | main | NOT-BUILT | 1.3 7.2a MF-71 GAP.7 |  |
| B15 | MOST RECENT row and the project mini cards (Option 5 card) | main | NOT-BOUND | 1.3 GAP.7 |  |
| FALL | Lot view fallback line for Options 5-7 | main | NOT-BUILT | MF-83 |  |

## Scenarios (matrix-verified.json)
- Garden suite / rear-suite add-on on detached house and detached houseplex (laneway disclosed only): cards detached_house_garden_suite detached_houseplex_garden_suite; rows per category 0_lot=51 1_maxbuild=8 2_cost=13 3_images_side_above=16 4_coa_project=12 5_facts_header_image=20 6_details=34 7_search=38 suite_extra=45
~~~
(read the rest at backlog/docs/increments/doc-7 - Increment-5-requirements.md)

### Requirements: backlog/docs/increments/doc-7 - Increment-5-requirements.md (not readable: ENOENT; read it at Requirements: backlog/docs/increments/doc-7 - Increment-5-requirements.md)

### McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-7 - Increment-5-requirements.md (not readable: ENOENT; read it at McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-7 - Increment-5-requirements.md)

### McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md (not readable: ENOENT; read it at McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md)

## Decisions naming this task
- RR-0164 Answer ONE-4 (names 5.11, RR-0164) — "ONE-4 a" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738)
- RR-0666 loop check accepts prereg plus the card task file; rule-list row for loop records (names RR-0666) — "the loop check accepts a pre-registration commit that also holds the card" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3414)
- RR-0271 LOAD.1 drives the report now, ST.P1 split (names task-82) — "2. y" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1061)

## Prior reviews and lane reports
### task-82 (this task)
- docs/reports/lanes/2026-11-19/BL-R11/REPORT.md (lane report naming task-82)
- docs/reports/lanes/2026-11-19/BL-R12/REPORT.md (lane report naming task-82)
- docs/reports/lanes/2026-11-20/BL-STN1/REPORT.md (lane report naming task-82)
### task-62 (dependency)
- docs/reports/lanes/2026-11-19/BL-R13/REPORT.md (lane report naming task-62)
- docs/reports/lanes/2026-11-19/BL-R14/REPORT.md (lane report naming task-62)
- docs/reports/lanes/2026-11-19/BL-R15/REPORT.md (lane report naming task-62)

## Dependencies
- task-62 6.43 Push 6: the Part B commit, operator tty · status: DONE
  final summary: (none yet)
