# Review context for task-82 (5.11) written 2026-12-03 by backlog-brief.mjs (round 4)

## Task
task-82 5.11 Speed up the garden-suite split pass (scripts/lib/compute/maxbld/split.js): same...
status: RUNNING · milestone: m-6 · assignee: @lane-mcengine82 · labels: 5, plan:5.11, evidence:planned, unverified, comp:PAN, comp:FIVE, comp:SC, comp:STAT, comp:AV3, comp:BYL, comp:RDG, comp:ID, comp:BLD, comp:HS, comp:FIT, comp:STO, comp:DN, LANE-ENGINE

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
Files: scripts/lib/compute/maxbld/rows.js, scripts/lib/compute/maxbld/split.js, src/tests/steps/compute_maxbld_scenarios/increment5-split-speed.logic.test.ts, scripts/analysis/bylaw-validation/coa-expected/prereg-MB-114-1.json, docs/reports/panels/MB-114.json, docs/reports/loop-records/1/round-87.json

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
FOLDED 2026-12-03 (plan review round on PLAN-82-v2, grounder Aspen-Rule-D7): folds F1 to F14 are applied in place below; 52 findings folded, 1 piled, 37 rejected (docs/reports/reviews/task-82/GROUNDER-PLAN.md, TRIAGE-PLAN.md). The Files line is unchanged (six paths). The round-1 fold labels this text cites (F1 (b), F2 (a), F3 (d) and the like, "card :102-134") name the round-1 fold list, which is in history at e392a09fe^ and no longer on the card.

Planner: read-only planner (not the lane, not the grounder)
Plan id: PLAN-82-v3 (v2 with the folds of its plan review). Was PLAN-82-v2. It is PLAN-82-v1 (card task-82, section "Implementation Plan" lines 146-359) with the round-1 folds F1 to F6 (card :102-134) applied, brought forward to today's board. The plan review is redone in full on this text.

Head read: wf2/board e9d3bc8b5 (/Users/brettpreston_macmini/Buildo-wt-board; `git rev-parse --short HEAD` = e9d3bc8b5, branch wf2/board). Read-only: I wrote no file. I ran no test, hook, generator, checkout or database command, and I opened no env file. I ran git reads, grep, `rule-lists.mjs resolve`, and in-memory `node -e` reads of the seed JSON files.

#### 0. What moved since PLAN-82-v1 (7a7df031c) and OPT-LANE-ENGINE card 2 (932245d92)
- **rows.js and split.js have not changed.** `git log 7a7df031c..HEAD -- scripts/lib/compute/` is empty. Every rows.js and split.js line that v1 cites still holds: split.js:41-49, :89-135, :143-170, :172; rows.js:42-56, :291-332, :394, :435-449, :482-493.
- **What task-486's fold (e9d3bc8b5) changed in the inputs of the files this card touches:**
  - The catalogue grew from 128 to 131 rows: rear_yard_fit_m, wall_storeys_fit and main_wall_height_fit_m, flat card, principal types only (`git diff e9d3bc8b5^1 e9d3bc8b5 -- scripts/seeds/bylaw/layer3-catalogue.json`). The switchboard grew from 170 to 173 rows (same diff, switchboard.json:92-94).
    - So v1's counts "128 rows" and "170 switchboard rows" (card :210, :223) now read 131 and 173. The per-row cost v1 describes (effectiveSwitches is about n² per row) grows slightly.
    - No split row reads the three new rows. They are appended last and only read each other. So split outputs at the board tip are the outputs to keep.
    - runAllRows for the three principal types now returns 3 more rows (determinism.logic.test.ts:73 is a stale title; the pin is toHaveLength(312) at :76, 303 plus 9). So the "before" side of the dump MUST be taken at e9d3bc8b5 or later, never at 7a7df031c.
  - round-86.json is now the newest loop record (docs/reports/loop-records/1/round-86.json). Its `inputs` bind both rows.js and split.js (node read: both true; this confirms OPT F2). An edit to either file therefore needs a new record, round-87 (loop-record.mjs checkBound :180-195, per PLAN-490-v2 §2).
  - prereg-MB-113-4.json (round 227) is the newest MB-113 prereg and the shape to copy. The tree also holds prereg-MF-110-1 (round 229) and prereg-MF-109-1 (round 230), so round 228 is a free gap below them. No check orders prereg rounds: checkPreregShape needs only an integer >= 0 (coa-round.mjs:226), and the gate joins the prereg by task name from HEAD (loop-gate-context.mjs:217-233, :305-315). The ids MB-114, round-loop1-87 and round-228 are claimed for task-82 (~/Buildo-scratch/ids/<id>/owner, "task-82 ... lane mcengine82").
  - Through task-490's fold (f225f3c4a, db5bfb0b5), rule-lists.json has two new rows:
    - `loop-and-red-evidence-records` (rule-lists.json:219)
    - `gate-and-decision-records` (:213)
    - and the exempt list now carries `docs/reports/loop-records/**` (rule-lists.json:255).
    - So the v1 launch blocker "plan gate refuses round-87" (card :143) is gone. `rule-lists.mjs resolve` on the Files line below exits 0 with unmatched []. Round-87 also leaves the review range: exempt paths drop out of coverage and chunks (CLC :152-160, :134, per PLAN-490-v2 §1). That removes the "about 450,000 characters" size problem (OPT :130).
- **Cites that moved** (the card's AC/DoD lines need these at the plan rewrite):
  - 08_agents.md: :465 → :503 ("written INTO the plan"), :334 → :351 ("NEVER ... generic pass"), :458 → :492 (grounder), :490 → :528, :462 → :500, :505 → :545. :144 holds.
  - 137_mcqueue.md: :109 → :125, :84 → :98, :63 → :77.
  - 124a: :988 → :992.
  - MCBYLAWS-QUEUE.md: MB-38 :737 → :738. The MB-113 row is at :1029. :104, :107, :109 and :116 still hold.
- **Decisions since v1 that change the plan text:**
  - RR-0690 decision 4: the orchestrator writes queue rows on the board. Validation: VAL:236-244, "WORKS (no tool change)". It voids F5 (3) "the lane ... makes commit 0 itself" and the queue path on the Files line.
  - RR-0691 (MD:3564-3565): no phases.
  - RR-0688 item 3 (MD:3548): the review range stays inside the default size.
  - RR-0686 "Task82 - yes" (MD:3539) answers grounder Q-A. The "Open for the operator" line at card :103 becomes a ruling note.
  - RR-0695 (MD:3583): the OPT label only after the plan review passes.
  - MD item 34(b): every fold is a merge commit with the board as first parent.
  - MD item 37: on a test-only skip, the round line goes only in the closing commit.

#### 1. Rules quoted first
- **Card** (task-82 card :58): "same candidate set, scoring and order, no search helper, no stored row added, outputs byte-identical on the whole D65 / key v2.1 candidate set (P5.10 outputs, INV-1, INV-3)".
- **ONE-4 a** (MD:738; RR-0164 dated note at card :397): "keep, start right after push 6; pass mark first-open p95 well under 35 s on 100 random lots". These are the operator's own words; F1 (c) at card :108 stands.
- **RR-0686** (MD:3539), operator verbatim: "Task82 - yes (the report needs to be ready for after teh animation runs)". It answers grounder Q-A: the 100-lot timing on real lots is an owed orchestrator step after BUILT and before MB-38 (MD item 7, :3507).
- **M-403** (69a:544): "... no search helper; a tie goes to the larger main (LC-22)".
- **The M-390/M-403 note** (69a:683): "each candidate re-runs the existing main-house rows with `buildable_depth_m` (and, on path A, the footprint) injected through the M-415 seam; only the P5.10 output rows and the fitted rows are stored." This is why S3 stays out (card :138 Q2).
- **R-KM** (124a:1029): "No exception paths ... each step code commit carries its panel record."
- **R-IZ** (124a:992): "no change adds a tool, field or rule its card ... did not name".
- **Spec 124:168**, Rule 2 "Compute is just compute": the edit stays pure. There is no ctx, IO, clock or env, and no new require (step-closure.logic.test.ts:24-51).
- **Spec 122 §6.2** (cited by gates/logic-version.mjs:1-9): `logic_version` is hand-bumped only when the step's ANSWER changes. The descriptor holds `"logic_version": "none"` and `"trigger": "none"` (scripts/compute-maxbld-scenarios.descriptor.json:168, :142). An output-identical change bumps nothing.
- **Spec 137:**
  - Rule 2 (137:95): one task, one row.
  - Rule 3 (137:98) with its two-commit-close amendment (137:100).
  - Rule 9 (137:122): the DB writer is one lane on an operator go; build lanes run no database job.
  - The RR-0679 lane practices (137:156).
- **Queue process:**
  - :107: "Changing a test assertion, a floor, an oracle case or a worked example is a ruling", so no existing assertion moves.
  - :109: the prereg is committed alone.
  - :116: the OUTPUT panel record is committed with the work (R-KM).
- **Spec 08:**
  - :500: "Every lock is proven in BOTH directions".
  - :503: "the failing tests ... are written INTO the plan".
  - :528: "Red tests first, then the code, through the real hooks."
- **The standing rule** (task brief): same outputs before and after. The acceptance test is output identity (§5).
- **Principles served:** scalable (first-open cost), accurate (byte-identical), standardized (one runner path, no second runner, no new export).

#### 2. Facts found (executed reads)
**Candidates** (node read of scripts/seeds/bylaw/building-types.json `split`):
- 8 common row-kind candidates. Path B has 3 row candidates and 1 allocation; path A has 2 row candidates and 3 allocations.
- So the parent makes 41 single-row candidate calls per arm and 82 per chooseSplit (2 arms; vocab suite_height has 2 options). This confirms F2 (c).
- No crossing `a`/`b` id is a row-candidate id (all `addon_cand_*` ids are row-kind only). So W3's filter is clean.

**Runs and pools:**
- declaredRuns = 5: base, flat_or_shallow_roof, pitched, suite_low, suite_tall (vocab.json design_options; rows.js:228-233). This confirms F2 (a).
- 103 dsl_target entries, 31 settings, 27 facts.
- 12 building types, not 6 (building-types.json rows). v1 §5 item 1 "runAllRows for all 6 types" reads 12.

**Read-only evaluator** (re-check of the v1 mutation claim):
- makeL3Env copies references only (evaluate-l3.mjs:288-309).
- The only writes are `t.push` (trace, :276) and `env.switchesRead.push` (:365).
- A grep of evaluate.mjs, dsl.mjs and evaluate-l3.mjs for assignment, Object.assign or delete into settingVals, facts, targetUnits, settingDecls, switches, factDecls or geometryDecls finds nothing.

**Spies see the calls:**
- rows.js calls `catalogueLib.settingVals` (:302), `catalogueLib.settingDecls` (:317), `twoStructure.suiteTargetUnits` (:297) and `factsLib.neighbourFacts` (:307) through module objects.
- split.js calls `rows.runRowsIn` through the module object (:43, :47, :101, :147, :152, :221).
- catalogue.js settingDecls (:63) does not call settingVals (:75).

**Who calls the internals:**
- No test or script calls candidateDepths (grep of src/tests and scripts). No test pins split.js's export list (grep "Object.keys(split").
- No open card's Files line names a scripts/lib/compute/maxbld path (grep of backlog/tasks; only BUILT task-442 and this card match).
- No open card names loop-records.
- task-97 (WAITS) has no Files line. The "Option 5 engine card" in OPT :134 could not be found by path.

**Gate facts:**
- Commit types: validate-commit-msg.sh:24 allows only `feat|fix|refactor|test|docs|chore`. "perf" is refused, which resolves v1's UNVERIFIED (card :329). Use `refactor`.
- Arm C:
  - rules[] ids need register status RULED (cite-parse.mjs:113-119, RULED_STATUSES = ['RULED']; cite-arms.mjs:199-202).
  - M-403 (69a:544) and M-415 (69a:562) read "RULED ...; OWED MB-31", which parses as RULED. So they may sit in rules[].
  - But M-321, M-403 and M-415 are in Spec 133 §3 "Rows with an OWED marker" (133:1830; rows :1849, :1919, :1937). A commit MESSAGE that cites any of them fails `FAIL:C:owed` (cite-arms.mjs:203-207).
  - So no commit message of this lane cites an M- or LC- id. Precedent: E1 of task-486 (9d25bbe05) cites only RR ids.
  - M-61 is RATIFIED (69a:121), not RULED, so it cannot be in rules[]. This resolves v1's UNVERIFIED (card :326).
- Loop gate:
  - At commit time the prereg is joined from HEAD, the commit directly below (loop-gate-context.mjs:217-233, :305-309). So the prereg commit must be the direct parent of the build commit.
  - The prereg must be alone or with the task file (loop-prereg.mjs:99). Task-486's precedent: 66661f35f, then 9d25bbe05 directly above it.
  - The record decision is `revert` for increment 1 (R-LZ, 124a:1046; round-86 decision "revert").
- Arm P: `docs/reports/panels/MB-114.json` must parse, have `task` = "MB-114", and have non-empty `plan` and `output` (panel.mjs:27-35). The MB-113 precedent writes `output` as "OUTPUT review owed at the lane output stage ..." (docs/reports/panels/MB-113.json).
- Arm L is shrink-only and reports only excess over the baseline (literal-scan.mjs:5, :101):
  - split.js may hold `base`×2 and `/`×1 (mcbylaws/literal-allow.json:13810-13815, pinned at mcbylaws-literal.logic.test.ts:183-193).
  - split.js may not contain a quoted `'row'`, `'crossing'`, etc., and must keep reading `decl.kinds.row` and the rest (increment6-split-literals.logic.test.ts:30-50).
  - rows.js may not exceed its baseline (literal-allow.json:13601-13677; mcbylaws-literal-real-scope.logic.test.ts:35-40).
- Arm Q: a queue heading at or above "Next free id" is `id-unclaimed` (mcbylaws-queue-check.mjs:282-289). So the MB-114 row and Next free id MB-115 land together, on the board, before launch (§6 step O1).
- Files check:
  - It applies only when a src, scripts, mobile or migrations path is staged (check-task-files.mjs:49).
  - It always allows the task file, docs/reports/reviews/task-82/ and docs/reports/lanes/ (:69).
  - It reads the FIRST `Files:` line of the task (:6), which is card :70 (the Description), not the READ FIRST line at :142.
- Spec-diff: any staged scripts/lib/compute/ path needs `Spec-diff: N-A <why ≥10 chars>` (check-spec-diff.mjs:11, :50).
- Gate J2: a staged scripts/lib/compute/ path runs the whole src/tests/steps/ suite at commit (.husky/pre-commit:57-66).

**Rule lists** (`rule-lists.mjs resolve --files <Files line> --type build --letter 5`; milestone m-6 is "increment-5-garden-suite-add-on-[5]") return:
- lists: step-132, bylaw-133, eng-all, agents-s5-1to3, agents-s7-s11, plan-protocol, inc-5, ms-5
- exempt [], unmatched [], exit 0.

#### 3. The change, in build order (edits only in rows.js and split.js)
Shared limits:
- No new require, so step-closure EXPECTED_LOCAL (step-closure.logic.test.ts:24-51) is unchanged.
- No new string or number literal. Cache keys use Map objects keyed by runName or row id, never a separator string.
- No change to any formula, seed, switch or stored field.

**R1. Switch state once per runner (rows.js).**
- makeRunner (rows.js:435-449) computes `effectiveSwitches(seeds.switchboard, inputs)` lazily, once.
- computeRow and computeRowIn receive it instead of calling it at :394.
- It is exact: the value depends only on (switchboard, inputs.switches), and both are fixed within one runner. The state object is passed as env.switches (rows.js:319) and read only (§2).

**R2. The static env pieces once per runner (rows.js).**
- Built lazily in the makeRunner closure, on the first l3Env call inside exprResult (rows.js:357), never at runner creation and not merely after the notModelled return (:392). The switched-off (:402), injected-row (:404, the M-415 seam the split pass uses), option-not-listed (:406), status (:408) and non-expr (:417) returns come first today and must build nothing, because suiteTargetUnits throws on a prefix collision (two-structure.js:93) and the parent never reaches it there. A piece that throws is not stored, so it throws again at the next row as today. R1's state is built on the first row that passes notModelled, where effectiveSwitches is called today (:394). Pieces:
  - targetUnits, including suiteTargetUnits (:294-297)
  - geometryDecls and factDecls (:298-301)
  - settingVals with the inputs.settings overlay (:302-303)
  - settingDecls (:317)
  - rowIds (:325)
  - a Map from catalogue id to row: first match kept, non-objects skipped, for run (:442), exprResult (:355-356) and withRuns (:282-286)
- rowIds keeps the exact `toList(cat.rows).map((r) => r.id)` form of :325, built at the same first use, and is not derived from the id Map, so a null catalogue row throws the same TypeError at the first expression row. The settings overlay (:303) is applied once, to the cached settingVals object, never to a base shared with another runner. The cached targetUnits, geometryDecls, factDecls, settingVals, settingDecls and rowIds are shared by every row of one runner and are read only (evaluate-l3.mjs reads them with has() and indexing; §2); G3 is their guard.
- Per row as today: cells (per run), optionalTargets, inputFlags, readRow, and the bt_units_floor merge (:311-312), which still makes a new object per env.

**R3. Neighbour facts once per (runner, run) (rows.js).**
- A Map keyed by runName holds `neighbourFacts(inputs.neighbours, cellsOfRun(inputs, runName).averaging_distance_m).facts`, used only when `inputs.facts` is absent (:305-308).

**S1. Row candidates once per arm (split.js).**
- A new helper `rowCandidateValues(inputs, decl, arm)` makes one `rows.runRowsIn(ids, arm, inputs)` call. `ids` are the row-kind candidate ids in declared order: common_candidates, then each path's candidates in decl.paths order (F4 (b)). This is the order in which the parent's contexts first meet them, so an unknown id throws the same `runRow: unknown row <id>` (rows.js:489) first.
- The kind is filtered by `decl.kinds.row`, never by a quoted word (increment6-split-literals.logic.test.ts:38-45).
- chooseSplit calls the helper once per arm, right after the suite_width_row read at split.js:152 and before the path loop, so the parent's first call in the arm loop still comes first. The helper takes only paths that have at least one allocation, because the parent never reads the candidates of a path with none. The first-error order across contexts is knowingly narrowed: an error from a candidate row of an arm now comes before an evaluate error of an earlier path of the same arm. This concerns malformed seeds only and touches no valid input. G4 pins the unknown-id messages on seeds where every path has an allocation, plus one mixed case of two unknown ids that pins the first in declared order. It passes the values to candidateDepths as a required sixth argument, and candidateDepths reads `num(vals[c.row])` at :101.
- **No new export (R-IZ, 124a:992).** `rowCandidateValues` stays module-private and split.js:172's export line is unchanged. It batches the same one-row reads of the same candidate set; it adds no candidate and searches nothing, so it is not a search helper in M-403's sense. G2 runs through chooseSplit: a passthrough vi.spyOn on rows.runRowsIn captures the one call per arm whose ids hold row-kind candidate ids, and the test compares that call's result with separate one-row runRowsIn calls for the same ids (toStrictEqual). candidateDepths, already exported, is called once with the separate values and once with the captured ones, and the arrays are compared.

**Out of scope:**
- S2 (bracket trimming) and S3 (a memo shared across candidates; 69a:683) are out (F4 (d), card :138 Q2).
- A parse cache for evaluate-l3.mjs is out: evaluateL3Source calls parseExpr at :581-583 and the file has no cache today; one would live under scripts/analysis/bylaw/**, which moves table_version (generate-bylaw-layer2-input.mjs:40). It lives under scripts/analysis/bylaw/**, which moves table_version (generate-bylaw-layer2-input.mjs:40).

#### 4. Tests first: red, then green
New file: src/tests/steps/compute_maxbld_scenarios/increment5-split-speed.logic.test.ts.
- Header: `// SPEC LINK: docs/specs/01-pipeline/69a_mcbylaw_register.md M-403, M-415; docs/specs/01-pipeline/78_optimal_lot_configuration.md P5.10; task-82`.
- It imports from golden25-harness.ts (ROOT, req, readJson, seeds, goldenLotsWithEnv) and the inputsFor shape of increment5-split.logic.test.ts:45-61.
- Synthetic pools come from a fixed-seed LCG inside the test: zone and ring lists of 1,271 entries, and street 110 as on lot 240011 (measure.md item 2).
- Not layer23: the name does not match `src/tests/**/bylaw*` (protected-paths.json layer23).
- No wall clock.

**RED on the parent** (each records the parent count and the after count in the lane's red.out and green.out):
- **W1. Static env once per runner.** One `rows.runRowsIn([decl.main_gfa_row], 'suite_low', withDepthAndFootprint)` call on A0561 detached_house_garden_suite.
  - Red on the parent: settingVals, settingDecls and suiteTargetUnits are called once per computed expression row (rows.js:297, :302, :317).
  - After: each is called exactly 1 time.
- **W2. Neighbour facts once per run.** The same call with the 1,271 pool calls neighbourFacts at most 5 times (declaredRuns). The bound is fixed and may not move. If the parent count is not above 5, red is not shown: the lane STOPS before any rows.js edit, writes the count to red.out and reports to the orchestrator. No case is dropped, and R3 is never built without its red (08_agents.md:500).
- **W3. Row candidates once per arm.** In chooseSplit on A0561 detached_house_garden_suite, runRowsIn calls whose rowIds hold any row-kind candidate id: 82 on the parent (41 per arm, §2), exactly 2 after (F2 (c)).
- **W4. The whole pass.** chooseSplit with the 1,271 pool: neighbourFacts calls ≤ 5 × runRowsIn calls (5 = declaredRuns, the F2 (a) number, fixed now; after R3 each runner builds the facts at most once per run). Both counts are recorded in red.out and the bound does not move; the STOP rule of W5 applies.
- **W5 (new in v2; locks R1, which v1 left without a test).**
  - Method: a Proxy over `seeds.switchboard` counts reads of `.rows` during the W1 call. The test runs with `{...S, switchboard: proxy}`, and S itself is never changed.
  - Parent: effectiveSwitches plus 173 stateOf scans per row (rows.js:45, :51).
  - Estimate read now from the committed seeds. Each effectiveSwitches call reads switchboard.rows 174 times (1 at rows.js:51, 173 at :45). The W1 call computes at most 31 expression rows (the main_gfa_row closure with the two injected rows cut; a static node read of layer3-catalogue.json). After R1 each row still reads .rows about k = 3 to 4 times (stateOf at :398 twice, readingSwitches once). The ratio is therefore about 18, and 10× needs at least 13 rows. After: at most one tenth of the parent count, fixed now. The lane records N and k in red.out. If the parent count does not reach 10× the after count the lane STOPS: R1 is not built without red, no case is dropped, and the orchestrator rules. W1's exact after-count of 1 for each static piece is the positive control for the spy; a spy that reads 0 on the parent is broken.
- **W6. Catalogue reads once.** The W1 call with a Proxy over `seeds.catalogue` counting reads of `geometry_inputs`, `facts` and `rows`. Parent: `geometry_inputs` and `facts` once per computed expression row (rows.js:299, :301), `rows` several times per row (:325, :355, :442, :282). After: `geometry_inputs` exactly 1, `facts` exactly 1, `rows` at most one tenth of the parent count, fixed now. Same STOP rule as W5. This locks the geometryDecls, factDecls, rowIds and id-Map hoists.

**GUARDS** (written now; green on the parent where they compile, and after):
- **G1. Seam equality.** For all 69 key cases (src/tests/fixtures/layer3/golden-25/addon-key-v2.1-suite.json), every candidate in chooseSplit's `options` and `best`, recomputed by `candidateOf(evaluate(inputs, decl, ctx, c.d, []), decl, ctx, widthMin)`, is toStrictEqual to the stored one.
- **G2. Helper equality (through chooseSplit; the helper is module-private, fold F2).** A passthrough vi.spyOn on rows.runRowsIn captures the one call per arm whose ids hold row-kind candidate ids; its result equals separate one-row runRowsIn calls for the same ids (toStrictEqual), and candidateDepths called with either set returns the same array; and for every context of both paths on all 25 golden lots × 3 types, every row-kind candidate id that candidateDepths reads is a key of the captured batch result.
  - G2 has no meaning on the parent: the one batched call per arm does not exist there. It is not counted as red evidence; W3 carries the red (F2 (d)).
- **G3. Order and isolation (F4 (c)).** One lot's rows computed in reverse order and in declared order over fresh runners are toStrictEqual. Two lots with different pools run in one process, A then B then A, and the two A results are equal (no cache leaks across runners).
- **G4. Messages (F3 (c)).** An unknown run, row and candidate id throw `runRowsIn: unknown run x` (rows.js:485), `runRow: unknown row x` (:489), and the same message through chooseSplit.
- **G5. Id Map semantics.** A seeds copy whose catalogue has a duplicated row id (the second copy with a different expression) and a numeric entry (not null: a null entry throws at rowIds, :325, and that throw is kept). runRowIn returns the first copy's value and the numeric entry causes no error in the id lookup. Green on the parent and after.

**Red run** (the 490/486 form):
- The prereg commit is already HEAD. Stage only the test file and the task file and commit through the real hooks.
- The pre-commit related run (.husky/pre-commit:85) refuses with W1 to W5 red. The output is saved as docs/reports/lanes/<launch date>/mcengine82/red.out.
- Nothing lands, so HEAD stays the prereg commit, which the loop gate needs (§2).
- A lock is shown failing on the old shape before red is claimed (08:500). If a spy reads 0 calls on the parent, the spy is broken: fix the test before claiming red.

**Green:** the pre-commit related run and J2 (full src/tests/steps/) of the build commit.

#### 5. Output identity: how it is proven, with no database job by the lane
1. **Dump, the proof of record.** The script is docs/reports/lanes/<date>/mcengine82/dump-split.cjs plus its fixed-seed pool generator, copied in the folder; .mjs lane tools are tracked there already (docs/reports/lanes/2026-11-20/BL-COMPLY/tools/build2.mjs).
   - Each .out file opens with a header (the sha256 of dump-split.cjs, the sha256 of the generator, and the commit sha of the archive or tree), then a line BODY, then the body.
   - It is run on `git archive` of the launch base (at or after e9d3bc8b5, §0) and on the build tree; the read-only method is measure.md line 2. The header differs between the two sides by construction (the commit sha) and is not compared. The proof is that the sha256 of the bytes after the BODY line is equal on both sides, each side printing it as its last line, and that the two script shas in the headers are equal (one script file runs on both sides).
   - It is saved as dump-before.out and dump-after.out.
   - Content, in JSON.stringify at full precision:
     - (D1) chooseSplit's full return; every candidateDepths array per arm, path and allocation; every evaluate result (F3 (a)); for 25 golden lots × 3 add-on types. These hold all 69 key v2.1 cases (F3 (e)).
     - The D65 candidate set is these same cases. increment5-split-d65.logic.test.ts reads KEY from addon-key-v2.1-suite.json (:24) and its lots from goldenLotsWithEnv, and chooses with chooseSplit (:70), so every D65 lot is one of the 25 golden lots and D1 dumps its full return, candidate arrays and evaluate results. The 69 key cases fall on 23 of the 25 lots; the other 2 lots are dumped too. No separate D65 dump is needed. INV-1 and INV-3 constrain the P5.10 output rows (78:1168-1169), which D2 dumps.
     - (D2) splitResults' emitted rows.
     - (D3) runAllRows for all 12 building types (correction from 6).
     - (D4, new in v2) the step compute's rows arm over the golden batch: `materializeRows(goldenBatch().rows, {config, lookups})`, as customer-report-compute.logic.test.ts:111-116 and runtime-loader.logic.test.ts:57 build it (golden25-harness.ts:123). These are the stored rows themselves, with content_sha, so "same stored outputs" is shown directly.
       golden25-harness.ts is TypeScript and a git archive tree has no vitest, so dump-split.cjs re-implements from committed JSON and CommonJS libraries only: seeds() with HEADLINE_ON, goldenLotsWithEnv and goldenBatch (fixtures: src/tests/fixtures/layer3/golden-25/parcels-rows.json, inputs.jsonl, expected.jsonl; docs/reference/bylaw-layer2-input.json; scripts/seeds/bylaw/layer2-scope.json, layer2-map.json, vocab.json; scripts/seeds/logic_variables.json). config is the seedConfig form of runtime-loader.logic.test.ts (for each name in the descriptor's config.logic_variables, the default from logic_variables.json); lookups is goldenBatch().raw. The same script file is hashed into both sides.
     - (D5) pools 145, 450, 900 and 1,271 on six lots (F3 (f)).
     - (D6) the owner-input variants (F3 (b)), the shuffled and declared lot orders, and the three error messages (F3 (c)).
   - If any sha differs: STOP. The change is not output-identical.
2. **Existing oracles, unchanged and green** (no assertion edited; queue :107):
   - increment5-split.logic.test.ts:80 ("equal totals within 0.02 m2 on 258 cells")
   - increment5-split-d65.logic.test.ts:80-115
   - golden-25.logic.test.ts:121 (175 cells) and :161, :204
   - determinism.logic.test.ts:73-76 (312 equal rows)
   - increment2/3 worked examples, increment6-owner-input, option-runs, d8-read-wiring, disclosure-carriage(-stale), runtime-loader, customer-report-compute, step-closure, mcbylaws-literal(-real-scope), increment6-split-literals
   - The split tests compare within tolerance and are green guards, not the identity witness; D1 to D6 are the exact proof, and D1 covers the D65 set.
3. **The loop record.** round-87 regenerated on the build tree must show zero case moves against the scorer run (revert round, R-LZ 124a:1046). This proves the CoA scorer's verdicts unchanged. Whether that scorer reaches split.js is UNVERIFIED, so it is a guard, not the split proof.
4. **Stored hashes cannot move:**
   - The stored shas are seedShas plus settings and layer2 stamps (compute-maxbld-scenarios.js:114-121), with no code hash.
   - table_version hashes scripts/seeds/bylaw, scripts/analysis/bylaw, assembly.mjs and the generator. evaluator_version hashes evaluate.mjs and dsl.mjs (generate-bylaw-layer2-input.mjs:37-44).
   - expected-172.json and expected-4d.json pin table_version only (9d25bbe05 message), and it does not move.
5. **Timing, before and after, no database:**
   - time-split.cjs (lane folder) on the same git archive and the build tree, synthetic pools, 3 repetitions. It records wall ms and the W-counts per lot as measure.out, marked informative.
   - The closing record states the 1,271-entry figure against the 35 s screen (F1 (d)) as informative only, not the ONE-4 a pass mark (real lots, O3).
   - The real 100-lot timing needs a read-only dev database read. It is orchestrator step O3, never a lane step (137:122; RR-0686).

#### 6. Ordered commits and fold order
- **O1. Orchestrator, board, before launch** (decision 4; VAL:236-244; the board must be committed because backlog-lane.mjs refuses a board that is dirty outside backlog/, VAL:242):
  - (a) Add the queue heading `**MB-114 Speed up the garden-suite split pass, output-identical (task-82) — RUNNING**` after the MB-113 row (MCBYLAWS-QUEUE.md:1029). Set line 27's first value to `Next free id: **MB-115**`, with an M-246 dated note naming MB-114 (arm Q, mcbylaws-queue-check.mjs:282-289).
  - (b) Through the backlog CLI, replace BOTH Files lines of the card (Description :70, the one check-task-files reads first, check-task-files.mjs:6; and READ FIRST :142) with the Files line below. Delete the OWED line at :143.
  - (c) Write PLAN-82-v2 into the card. Its top block voids, by quotation:
    - F5 (3) "the lane is cut from that tip and makes commit 0 itself"
    - READ FIRST bullet 4 (card :140)
    - the "Open for the operator" line (card :103), which becomes the RR-0686 ruling note (137:125 form)
  - (d) Redo the plan review: all eight lists (§2), plan-error-paths, the integration, reality-check and regression seats, a separate grounder, then FOLD-CHECK. The OPT label goes on only after that (RR-0695).
  - (e) Through the backlog CLI, rewrite the dead cites on the card's AC and DoD lines to the lines in §0 "Cites that moved" (08_agents.md AC2 :465 to :503, AC4 :334 to :351, AC5 :458 to :492, AC6 and DoD 3 :490 to :528, DoD 2 :462 to :500, DoD 10 :505 to :545; 137_mcqueue and 124a likewise), the quoted words unchanged. The Files lines are not touched.
  - (a) to (c) are done at e392a09fe: the MB-114 row is at .cursor/MCBYLAWS-QUEUE.md:1038 and Next free id MB-115 at :27, PLAN-82-v2 is on the card, and the Files lines are now at card :70 and :426. The line numbers :70, :142 and :143 above are stale. Only (d) and (e) remain.
- **L. Launch** from that board tip (backlog-lane.mjs:149). Lane mcengine82.
- **1. Prereg, alone with the task file.**
  - File: prereg-MB-114-1.json in the prereg-MB-113-4.json shape:
    - `round` 228, `task` "MB-114", `increment` "1"
    - `rules` ["M-403","M-415","M-321","R-MA"]
    - every expected_moves, totals and figure_changes field empty or zero, `expected_repin` []
    - `expected_unchanged`: the golden 25, the 172, 4d and cumulative sets, and the D1-D6 dump bodies, stated as an equality (the build tree's body sha256 equals the launch-base archive's, both recorded in dump-before.out and dump-after.out at step 3). The prereg carries no sha value, because none exists at step 1.
    - `expected_tests`: the new file and the §5 item 2 files
  - Message: `docs(69a_mcbylaw_register): MB-114 prereg 1, committed alone with the task file (task-82)`.
  - It cites no M-, LC- or R- id. It passes as the sole-prereg bootstrap (cite-arms.mjs:187) and avoids `FAIL:C:owed` (§2).
  - Trailer: `Task: task-82`. The prereg is under scripts/, so it must be on the Files line.
- **2. Red attempt** (§4). Refused, nothing lands, red.out saved.
- **3. Build commit**, directly on commit 1 (loop-gate-context.mjs:305-309).
  - Contents: rows.js, split.js, the test, panels/MB-114.json, the task-file note, and the lane records (red.out, green.out, dump-*.out, measure.out, the two scripts).
  - Then round-87.json, written LAST after everything is staged (the 9d25bbe05 practice), by the loop tool's `run` with increment 1 and decision revert. The flags are read: write is a BOOL flag and mode, increment, decision and reason are VALUE flags (loop-gate.mjs:15, :18), so `run --increment 1 --decision revert --reason <text> --write` is expressible; the mode value is read from loop-gate-run.mjs:649-735 and the 9d25bbe05 precedent. Run it first WITHOUT --write (the dry run writes nothing, loop-gate-run.mjs:741-744) and check the case count. Then write ONCE, last. The writer takes the next round number from the records on disk and never rewrites a record (nextRound, writeRecordExclusive, EEXIST), so a second --write makes round-88, outside the Files line. If the build commit is refused after the write, delete the unstaged round-87.json and repeat; never write twice.
  - Subject: `refactor(78_optimal_lot_configuration): MB-114 the garden-suite split pass reads static env, switch state, neighbour facts and row candidates once, output-identical (task-82)`.
  - Trailers:
    - `Spec-diff: N-A outputs byte-identical (dump shas equal); no contract or owner spec text changes`
    - `Operator-Ruling: RR-0164 ("ONE-4 a"), RR-0686 ("Task82 - yes")`
    - `McBylaws-Task: MB-114`
    - `Task: task-82`
  - No M-id anywhere in the message.
  - Before staging, run `npm run step:registry -- compute_maxbld_scenarios` and read every row (scripts/CLAUDE.md). It is read-only.
- **4. Station:** the full pre-push list on commit 3, including `step-validate.mjs --all --fast` (.husky/pre-push-checks.sh:9) and step-conformance Rule 13. All expected unchanged (§7).
- **5. Output review** (the launch brief of backlog-lane.mjs governs the exact commands; every rule list is off at output, rule-lists.json output_off): the code-review lens on the diff, its input committed beside its output (in-out-code-review.txt, one part, §8); the hook checks already run at step 3; then one separate read-only grounder, whose name is not the lane's, writes GROUNDER.md with one verdict per finding; then TRIAGE.md with one outcome line per CONFIRMED or CONFLICT finding in the forms check-lane-close.mjs:174 reads; then a fix round only if one is found.
- **6. Closing commit**, records only: the task file at BUILT, never DONE (F1 (b)), with "next: the 100-lot timing, owner the orchestrator, his read-only dev GO" and the evidence (the build sha, the test names, the equal dump shas, the counts and timings). The round line goes here only on a test-only skip (MD item 37). No queue edit by the lane.
- **7. Fold:** a merge commit on wf2/board, board as first parent (MD item 34(b)). The orchestrator sets the MB-114 status line to BUILT on the board at the fold (decision 4).
- **O3. Owed, orchestrator:** the 100-lot timing (named list, fixed seed, random lots across zone-pool sizes) on dev, read-only, under the operator's GO, before MB-38 (MCBYLAWS-QUEUE.md:738). It is never this lane's step.
  - It also records the stored-record read p95 against the card's 1 s on the same list. The lane claims neither figure: stored-record reads p95 <= 1 s is storage-policy text (round-1 F1 (c)), this change touches no read path (rows.js and split.js are compute only, and there is no fill), and the card stays unticked until both are recorded.

#### 7. Generated outputs and the integration check
**Generated outputs on the Files line:** only docs/reports/loop-records/1/round-87.json. Generator: `node scripts/analysis/mcbylaws-loop/loop-gate.mjs run ...` (loop-gate.mjs:13-18; mode value UNVERIFIED (read at step 3)).

**Does a change under scripts/lib/compute/ move these? No to each:**
- **The step scorecards.**
  - The G-shape compute scan reads `harness.computePathFor(step)`, which is scripts/lib/compute/compute-maxbld-scenarios.js (step-validate.mjs:1145-1162), not maxbld/*.js.
  - The vitest-independent slice compares report, ledger, descriptor and captures (step-conformance.infra.test.ts:2447-2455).
  - Fingerprint_inputs are checked for being real imports and adjudicated, never hashed (logic-version.mjs:17-29; staleness-disposition.json:342 "nothing hashes it").
  - The only fleet-wide drift on record was a migrations count (MD item 30, :3566), and this card adds no migration.
- **A golden capture's lib_fingerprint.** It is sha256 over `scripts/lib/step/**` only (gates/captures.mjs:74, :250-290; step-validate.mjs:2374-2386).
- **The system map.** It names no maxbld test or lib file (grep of 00_system_map.md: 0 hits). A new step test file is listed by no generated file (task-486's new test appears only in its card and preregs).
- **table_version, evaluator_version and the report-field files:** §5 item 4.

**What imports or pins what this plan changes, and which turn red:**
- rows.js is required by about 25 test files (grep list: bylaw-switchboard-confidence, bylaw-m72-forms, bylaw-mb27l2-mech-attic, and under steps/compute_maxbld_scenarios: increment2/3/5 files, option-runs, switchboard, ring-audit, footprint-switch, comparison-rounding, increment5-fitted-walls and others).
  - None counts calls, so none turns red if outputs are identical. Any red there means outputs moved: stop.
- split.js is required by increment5-split.logic.test.ts:81, :104, :119 and increment5-split-d65.logic.test.ts:69. Same rule.
- The text pins turn red only on a forbidden edit:
  - mcbylaws-literal.logic.test.ts:183-193 and increment6-split-literals.logic.test.ts:30-50 (a quoted kind word or a new literal in split.js)
  - mcbylaws-literal-real-scope.logic.test.ts:28-40 (a new literal in rows.js)
  - step-closure.logic.test.ts:24-51 (a new require)
  - no-retired-import.logic.test.ts:17-25 (a retired word)
- The compute (compute-maxbld-scenarios.js:20, :24, :435) and its descriptor (:148 fingerprint_inputs) are unchanged.
- The new test file is red on the parent by design (§4).
- src/tests/mcbylaws-loop-prereg.logic.test.ts:643-656 reads every committed zero-move prereg-MB-<n>-<k>.json and runs check() on it; the new prereg must satisfy checkPreregShape (schema coa-round-prereg-v1, integer round, non-empty $comment and plan_ref, expected_moves array, expected_totals of integers) and the rules checks, or the pre-push suite turns red.

#### 8. Size, conflicts and risks
**Size** (review range = diffs; the task-486 inputs are diffs, in-out-code-review-p1.txt header; round-87 is exempt):

| File | Estimate |
|---|---|
| rows.js diff (file is 28,441 characters) | about 8,000-12,000 |
| split.js diff (14,816) | about 4,000-6,000 |
| new test | about 15,000-22,000 (task-486's new test is 13,961) |
| prereg (MB-113-4 is 9,016) | about 9,000 |
| panel record (MB-113 is 2,751) | about 3,000 |
| **Total** | **about 40,000-52,000, one part** |

This is inside 80,000 and the 120,000 bound (rule-lists.mjs:29). There are 5 non-exempt paths. GUESS for the work: 2 lane sessions.

**Conflicts:**
- No open card's Files line names rows.js, split.js or loop-records (§2).
- If any lane lands a newer loop record first, round-87 and both dump sides are regenerated on the merged base (F5 (5)).

**Traps:**
- Any commit between the prereg and the build commit breaks the HEAD prereg join (loop-gate-context.mjs:217-233). Merges of the board go BEFORE commit 1.
- "perf" is refused (validate-commit-msg.sh:24).
- Citing M-403, M-415 or M-321 in a message fails arm C (cite-arms.mjs:203-207).
- J2 runs the whole steps suite at commit (.husky/pre-commit:57-66).
- The scheduled fold order with other lanes follows MD item 34 and RR-0688 item 2 (no push while a lane sits between its last round and its close).

#### 9. Operator rulings and acceptance
**Rulings:**
- RR-0271 (MD:1061, ruling 2, operator "2. y"): ST.P1 is split at the record write, LOAD.1 carries the compute half, and task-265 depends on task-82. It changes nothing in this card: slicePart S2, the Files line, the scope and the owed timing stand; its only effect is the dependency edge. No step of this plan needs to honour it. No other new ruling.
- ONE-4 a (MD:738, RR-0164) and RR-0686 ("Task82 - yes", MD:3539) cover the scope and the owed timing.
- Q2 (S3 out) and Q3 (a new row) stay orchestrator decisions (F1 (a)).

**Acceptance mapped:**

| Item | Evidence |
|---|---|
| AC1 (prereg alone) | step 1 |
| AC2 (tests in plan) | §4 |
| AC3 (write_scope) | the Files line |
| AC4 (lens set) | O1 (d) |
| AC5 (grounder) | O1 (d) and step 5 |
| AC6 (red, then green) | §4 |
| AC7 (OUTPUT panel record) | step 3 |
| AC8 (McFrontend) | not applicable: no frontend path (protected-paths.json frontend globs) |
| Card timing acceptance (first-open p95 on 100 lots; stored-record reads p95 <= 1 s) | O3 only; unticked until recorded |

- The card's own timing acceptance ("timed on 100 lots ... p95") stays unticked until O3 is recorded (F1 (b)).
- DoD #6 ("queue row in the same commit") is satisfied by the board edits O1 (a) and step 7 under decision 4 (VAL:236-238).

Files: scripts/lib/compute/maxbld/rows.js, scripts/lib/compute/maxbld/split.js, src/tests/steps/compute_maxbld_scenarios/increment5-split-speed.logic.test.ts, scripts/analysis/bylaw-validation/coa-expected/prereg-MB-114-1.json, docs/reports/panels/MB-114.json, docs/reports/loop-records/1/round-87.json

Operator steps:
- none for the lane
- O3 needs his read-only dev database GO (already answered "yes" in RR-0686; the GO itself is given at run time)

STATUS: ready

#### 10. UNVERIFIED (the planner could not confirm these by reading)
- The mode value for `loop-gate.mjs run` (read at step 3; fold F10).
- That vi.spyOn on the createRequire'd module objects sees rows.js's own calls. The source shows module-object calls (§2), but only the red run proves it.
- The parent counts for W1, W2 and W5, and so whether W5's 10× ratio holds. Nothing was run.
- Whether the loop scorer's cases reach rows.js or split.js, beyond the binding (§5 item 3).
- All size and time estimates (§8), and the runtime of G1 (69 cases) under J2.
- The identity of OPT's "Option 5 engine card" (OPT :134). No card's Files line names these paths.
- Whether any lane other than this one plans a loop record before this card's build commit (none found by grep of backlog/tasks).

Plan review round 1: 52 folded, 0 task, 0 ruling, 0 wontfix, 1 pile; grounder docs/reports/reviews/task-82/GROUNDER-PLAN.md; triage docs/reports/reviews/task-82/TRIAGE-PLAN.md
plan-compliance-agents-s7-s11#1 MED folded every rule list is o
plan-compliance-agents-s7-s11#7 MED folded No case is dropped,
plan-compliance-bylaw-133-p1#1 MED folded stored-record read p
plan-compliance-bylaw-133-p2#1 MED folded The D65 candidate se
plan-compliance-bylaw-133-p2#3 MED folded stored-record read p
plan-compliance-bylaw-133-p2#6 MED folded The prereg carries n
plan-compliance-bylaw-133-p3#1 MED folded The D65 candidate se
plan-compliance-bylaw-133-p3#3 MED folded No case is dropped,
plan-compliance-inc-5#1 MED folded stays module-private
plan-compliance-inc-5#2 MED folded stored-record read p
plan-compliance-inc-5#4 MED folded The D65 candidate se
plan-compliance-inc-5#5 MED folded No case is dropped,
plan-compliance-ms-5#1 MED folded stored-record read p
plan-compliance-ms-5#8 MED folded W6. Catalogue reads
plan-compliance-plan-protocol#1 MED folded The D65 candidate se
plan-compliance-step-132#1 MED folded It changes nothing i
plan-compliance-step-132#2 MED folded stays module-private
plan-compliance-step-132#4 MED folded No case is dropped,
plan-compliance-step-132#5 MED folded The D65 candidate se
plan-engineering-eng-all#1 MED folded W6. Catalogue reads
plan-engineering-eng-all#2 MED folded No case is dropped,
plan-error-paths#1 HIGH folded sha256 of the bytes
plan-error-paths#6 MED folded never rewrites a rec
integration#2 MED folded on the first l3Env c
regression#1 MED folded right after the suit
reality-check#3 MED folded No case is dropped,
reality-check#4 MED folded sha256 of the bytes

## Implementation Notes
Dated note 2026-11-18 (M-246, prior text kept; RR-0164 · task-82 · Backlog; operator, verbatim: "ONE-4 a")

2026-12-03 taken on the board at lane launch (lane mcengine82, worktree /Users/brettpreston_macmini/Buildo-wt-mcengine82, branch wf2/mcengine82), RR-0240

2026-12-03 session 1 (lane mcengine82): step 1 of plan section 6, prereg-MB-114-1.json (round 228, zero moves, totals copied from prereg-MF-110-1.json) committed alone with this task file.

2026-12-03 session 1: red attempt (plan section 4): the new test increment5-split-speed.logic.test.ts staged alone with this task file on the prereg commit af356a0e6; the pre-commit related run must refuse it with W1 to W6 red; output in docs/reports/lanes/2026-12-03/mcengine82/red.out.

2026-12-03 session 1: red shown: the red attempt was refused by the pre-commit related run on af356a0e6 (HEAD unchanged), W1 to W6 red with the parent counts W1 36/36/36, W2 36, W3 82 of 1311, W4 38661 vs bound 6555, W5 7258, W6 36/36/155 (docs/reports/lanes/2026-12-03/mcengine82/red.out); G1, G2 equality, G3, G4, G5 green on the parent; the G2 batch test fails on the parent by nature (not red evidence, fold F2 (d)).
Build: rows.js R1 (switch state once per runner), R2 (static env pieces and a catalogue id map once per runner, built at first use), R3 (neighbour facts once per runner and run); split.js S1 (row candidates read once per arm by the module-private rowCandidateValues; candidateDepths takes the values as a sixth argument; the export line is unchanged). After counts: W1 1/1/1, W2 3, W3 2, W4 2610 vs bound 6155, W5 298, W6 1/1/2.
Output identity: dump-split.cjs (D1 to D6) on git archive of the launch base 7b0f48378 and on the build tree: body sha256 5cb7371da00e0bb7abe22a694cff2a4b8e4490d9c45e10744b872edf983f0a5f on both sides, script shas equal (dump-before.out, dump-after.out). Dump wall time 869 s before, 108 s after (informative).
npm run step:registry for the step printed nothing (exit 0): the step is not among the registry rows (29 rows, none for this step), so no row to read.

## References
- docs/reports/plan-import/raw/2026-11-19/sequence.json#5/5.11
- ~/Buildo-scratch/lanes-20261117/storage-outcome/OUTCOME.md#L16 sha256=f8d903a4e461
- ~/Buildo-scratch/lanes-20261117/inc-plan/5/BUILD-PASS.md#L1 sha256=1f5e65442637
- docs/reports/reviews/task-82/GROUNDER-PLAN.md
- docs/reports/reviews/task-82/TRIAGE-PLAN.md
- docs/reports/reviews/task-82/seat-integration-1.md
- docs/reports/reviews/task-82/seat-regression-1.md
- docs/reports/reviews/task-82/seat-reality-check-1.md
- docs/reports/reviews/task-82/seat-integration-2.md
- docs/reports/reviews/task-82/seat-regression-2.md
- docs/reports/reviews/task-82/seat-reality-check-2.md
- compliance:step-132 docs/specs/01-pipeline/132_step_standard_handbook.md
- compliance:bylaw-133 docs/specs/01-pipeline/133_bylaw_handbook.md
- compliance:eng-all docs/specs/00_engineering_standards.md
- compliance:agents-s5-1to3 docs/specs/00-architecture/08_agents.md
- compliance:agents-s7-s11 docs/specs/00-architecture/08_agents.md
- compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
- compliance:inc-5 backlog/docs/increments/doc-7 - Increment-5-requirements.md
- compliance:ms-5 backlog/milestones/m-6 - increment-5-garden-suite-add-on-[5].md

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
- RR-0666 loop check accepts prereg plus the card task file; rule-list row for loop records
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
- RR-0271 LOAD.1 drives the report now, ST.P1 split — "2. y" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1061)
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
- RR-0271 LOAD.1 drives the report now, ST.P1 split (names task-82, RR-0271) — "2. y" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1061)

## Prior reviews and lane reports
### task-82 (this task)
- docs/reports/reviews/task-82/FINDINGS-PLAN.md
- docs/reports/reviews/task-82/FOLD-CHECK.md
- docs/reports/reviews/task-82/GROUNDER-PLAN.md
- docs/reports/reviews/task-82/TRIAGE-PLAN.md
- docs/reports/reviews/task-82/seat-integration-1.md
- docs/reports/reviews/task-82/seat-integration-2.md
- docs/reports/reviews/task-82/seat-reality-check-1.md
- docs/reports/reviews/task-82/seat-reality-check-2.md
- docs/reports/reviews/task-82/seat-regression-1.md
- docs/reports/reviews/task-82/seat-regression-2.md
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
