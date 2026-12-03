---
id: TASK-82
title: >-
  5.11 Speed up the garden-suite split pass
  (scripts/lib/compute/maxbld/split.js): same...
status: LATER
assignee:
  - '@lane'
created_date: '2026-11-19T04:57:00Z'
updated_date: '2026-12-03T12:46:00Z'
due_date: '2026-11-26'
labels:
  - '5'
  - plan:5.11
  - evidence:planned
  - unverified
  - comp:PAN
  - comp:FIVE
  - comp:SC
  - comp:STAT
  - comp:AV3
  - comp:BYL
  - comp:RDG
  - comp:ID
  - comp:BLD
  - comp:HS
  - comp:FIT
  - comp:STO
  - comp:DN
  - LANE-ENGINE
milestone: m-6
dependencies:
  - TASK-62
references:
  - docs/reports/plan-import/raw/2026-11-19/sequence.json#5/5.11
  - >-
    ~/Buildo-scratch/lanes-20261117/storage-outcome/OUTCOME.md#L16
    sha256=f8d903a4e461
  - >-
    ~/Buildo-scratch/lanes-20261117/inc-plan/5/BUILD-PASS.md#L1
    sha256=1f5e65442637
  - docs/reports/reviews/task-82/GROUNDER-PLAN.md
  - docs/reports/reviews/task-82/TRIAGE-PLAN.md
  - docs/reports/reviews/task-82/seat-integration-1.md
  - docs/reports/reviews/task-82/seat-regression-1.md
  - docs/reports/reviews/task-82/seat-reality-check-1.md
documentation:
  - backlog/docs/increments/doc-7 - Increment-5-requirements.md
priority: high
type: build
project: McIncrement
ordinal: 2000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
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
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Pre-register the expected moves, committed alone — "Pre-register the task's `rules[]` and expected moves" (.cursor/MCBYLAWS-QUEUE.md:109)
- [ ] #2 Failing tests are written into the plan and reviewed at plan altitude — "are written INTO the plan and reviewed at PLAN altitude" (docs/specs/00-architecture/08_agents.md:465)
- [ ] #3 `write_scope` declared in the brief — "The brief file opens with a front-matter block" (docs/specs/00-architecture/08_agents.md:144)
- [ ] #4 PLAN panel run with the lens set, never one generic pass — "NEVER run one generic pass" (docs/specs/00-architecture/08_agents.md:334)
- [ ] #5 Fold validated by a grounder that re-executes every claim — "one grounder re-executes every claim in the fold" (docs/specs/00-architecture/08_agents.md:458)
- [ ] #6 Built red first, then green, on the tip — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [ ] #7 OUTPUT panel record committed with the work — "is committed with the work (R-KM)." (.cursor/MCBYLAWS-QUEUE.md:116)
- [ ] #8 McFrontend build only: queue row first — "No McFrontend work starts without its row in" (docs/specs/02-web-admin/126_maxbld_surface_standard.md:72)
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
Planner: read-only planner (not the lane, not the grounder)
Plan id: PLAN-82-v2. It is PLAN-82-v1 (card task-82, section "Implementation Plan" lines 146-359) with the round-1 folds F1 to F6 (card :102-134) applied, brought forward to today's board. The plan review is redone in full on this text.

Head read: wf2/board e9d3bc8b5 (/Users/brettpreston_macmini/Buildo-wt-board; `git rev-parse --short HEAD` = e9d3bc8b5, branch wf2/board). Read-only: I wrote no file. I ran no test, hook, generator, checkout or database command, and I opened no env file. I ran git reads, grep, `rule-lists.mjs resolve`, and in-memory `node -e` reads of the seed JSON files.

## 0. What moved since PLAN-82-v1 (7a7df031c) and OPT-LANE-ENGINE card 2 (932245d92)
- **rows.js and split.js have not changed.** `git log 7a7df031c..HEAD -- scripts/lib/compute/` is empty. Every rows.js and split.js line that v1 cites still holds: split.js:41-49, :89-135, :143-170, :172; rows.js:42-56, :291-332, :394, :435-449, :482-493.
- **What task-486's fold (e9d3bc8b5) changed in the inputs of the files this card touches:**
  - The catalogue grew from 128 to 131 rows: rear_yard_fit_m, wall_storeys_fit and main_wall_height_fit_m, flat card, principal types only (`git diff e9d3bc8b5^1 e9d3bc8b5 -- scripts/seeds/bylaw/layer3-catalogue.json`). The switchboard grew from 170 to 173 rows (same diff, switchboard.json:92-94).
    - So v1's counts "128 rows" and "170 switchboard rows" (card :210, :223) now read 131 and 173. The per-row cost v1 describes (effectiveSwitches is about n² per row) grows slightly.
    - No split row reads the three new rows. They are appended last and only read each other. So split outputs at the board tip are the outputs to keep.
    - runAllRows for the three principal types now returns 3 more rows (determinism.logic.test.ts:73 now pins "one hundred and sixty-five"). So the "before" side of the dump MUST be taken at e9d3bc8b5 or later, never at 7a7df031c.
  - round-86.json is now the newest loop record (docs/reports/loop-records/1/round-86.json). Its `inputs` bind both rows.js and split.js (node read: both true; this confirms OPT F2). An edit to either file therefore needs a new record, round-87 (loop-record.mjs checkBound :180-195, per PLAN-490-v2 §2).
  - prereg-MB-113-4.json (round 227) is the newest prereg shape, so round-228 is ours. The ids MB-114, round-loop1-87 and round-228 are claimed for task-82 (~/Buildo-scratch/ids/<id>/owner, "task-82 ... lane mcengine82").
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

## 1. Rules quoted first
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
- **Principles served:** scalable (first-open cost), accurate (byte-identical), standardized (one runner path, no second runner, no new export beyond the one in §3 S1).

## 2. Facts found (executed reads)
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

## 3. The change, in build order (edits only in rows.js and split.js)
Shared limits:
- No new require, so step-closure EXPECTED_LOCAL (step-closure.logic.test.ts:24-51) is unchanged.
- No new string or number literal. Cache keys use Map objects keyed by runName or row id, never a separator string.
- No change to any formula, seed, switch or stored field.

**R1. Switch state once per runner (rows.js).**
- makeRunner (rows.js:435-449) computes `effectiveSwitches(seeds.switchboard, inputs)` lazily, once.
- computeRow and computeRowIn receive it instead of calling it at :394.
- It is exact: the value depends only on (switchboard, inputs.switches), and both are fixed within one runner. The state object is passed as env.switches (rows.js:319) and read only (§2).

**R2. The static env pieces once per runner (rows.js).**
- Built lazily in the makeRunner closure, after the notModelled return (F4 (a)):
  - targetUnits, including suiteTargetUnits (:294-297)
  - geometryDecls and factDecls (:298-301)
  - settingVals with the inputs.settings overlay (:302-303)
  - settingDecls (:317)
  - rowIds (:325)
  - a Map from catalogue id to row: first match kept, non-objects skipped, for run (:442), exprResult (:355-356) and withRuns (:282-286)
- Per row as today: cells (per run), optionalTargets, inputFlags, readRow, and the bt_units_floor merge (:311-312), which still makes a new object per env.

**R3. Neighbour facts once per (runner, run) (rows.js).**
- A Map keyed by runName holds `neighbourFacts(inputs.neighbours, cellsOfRun(inputs, runName).averaging_distance_m).facts`, used only when `inputs.facts` is absent (:305-308).

**S1. Row candidates once per arm (split.js).**
- A new helper `rowCandidateValues(inputs, decl, arm)` makes one `rows.runRowsIn(ids, arm, inputs)` call. `ids` are the row-kind candidate ids in declared order: common_candidates, then each path's candidates in decl.paths order (F4 (b)). This is the order in which the parent's contexts first meet them, so an unknown id throws the same `runRow: unknown row <id>` (rows.js:489) first.
- The kind is filtered by `decl.kinds.row`, never by a quoted word (increment6-split-literals.logic.test.ts:38-45).
- chooseSplit calls the helper inside the arm loop, after the early return at split.js:149. It passes the values to candidateDepths as a required sixth argument, and candidateDepths reads `num(vals[c.row])` at :101.
- **Correction to v1 "No new export"** (card :230): G2 needs the helper. So split.js:172's export line gains `rowCandidateValues`, beside the test-only internals it already exports (evaluate, candidateOf, candidateDepths). Nothing pins the export list (§2).

**Out of scope:**
- S2 (bracket trimming) and S3 (a memo shared across candidates; 69a:683) are out (F4 (d), card :138 Q2).
- The parse cache in evaluate-l3.mjs (:581-583) is out. It lives under scripts/analysis/bylaw/**, which moves table_version (generate-bylaw-layer2-input.mjs:40).

## 4. Tests first: red, then green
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
- **W2. Neighbour facts once per run.** The same call with the 1,271 pool calls neighbourFacts at most 5 times (declaredRuns). The bound is fixed and may not move. If the parent count is not above 5, the case is dropped and the parent count stays as red evidence (F2 (a)).
- **W3. Row candidates once per arm.** In chooseSplit on A0561 detached_house_garden_suite, runRowsIn calls whose rowIds hold any row-kind candidate id: 82 on the parent (41 per arm, §2), exactly 2 after (F2 (c)).
- **W4. The whole pass.** chooseSplit with the 1,271 pool: neighbourFacts calls ≤ runRowsIn calls × the runs actually read. Both counts are recorded before the bound is written (F2 (b)).
- **W5 (new in v2; locks R1, which v1 left without a test).**
  - Method: a Proxy over `seeds.switchboard` counts reads of `.rows` during the W1 call. The test runs with `{...S, switchboard: proxy}`, and S itself is never changed.
  - Parent: effectiveSwitches plus 173 stateOf scans per row (rows.js:45, :51).
  - After: at most one tenth of the parent count. The ratio is fixed in the plan. If the parent count does not reach 10× the after count, the case is dropped and the counts are kept as evidence (the F2 (a) rule).

**GUARDS** (written now; green on the parent where they compile, and after):
- **G1. Seam equality.** For all 69 key cases (src/tests/fixtures/layer3/golden-25/addon-key-v2.1-suite.json), every candidate in chooseSplit's `options` and `best`, recomputed by `candidateOf(evaluate(inputs, decl, ctx, c.d, []), decl, ctx, widthMin)`, is toStrictEqual to the stored one.
- **G2. Helper equality.** For each arm, rowCandidateValues equals separate one-row runRowsIn calls (toStrictEqual), and candidateDepths with either set returns the same array.
  - G2 cannot run on the parent: it calls the new helper. It is not counted as red evidence; W3 carries the red (F2 (d)).
- **G3. Order and isolation (F4 (c)).** One lot's rows computed in reverse order and in declared order over fresh runners are toStrictEqual. Two lots with different pools run in one process, A then B then A, and the two A results are equal (no cache leaks across runners).
- **G4. Messages (F3 (c)).** An unknown run, row and candidate id throw `runRowsIn: unknown run x` (rows.js:485), `runRow: unknown row x` (:489), and the same message through chooseSplit.

**Red run** (the 490/486 form):
- The prereg commit is already HEAD. Stage only the test file and the task file and commit through the real hooks.
- The pre-commit related run (.husky/pre-commit:85) refuses with W1 to W5 red. The output is saved as docs/reports/lanes/<launch date>/mcengine82/red.out.
- Nothing lands, so HEAD stays the prereg commit, which the loop gate needs (§2).
- A lock is shown failing on the old shape before red is claimed (08:500). If a spy reads 0 calls on the parent, the spy is broken: fix the test before claiming red.

**Green:** the pre-commit related run and J2 (full src/tests/steps/) of the build commit.

## 5. Output identity: how it is proven, with no database job by the lane
1. **Dump, the proof of record.** The script is docs/reports/lanes/<date>/mcengine82/dump-split.cjs plus its fixed-seed pool generator, copied in the folder; .mjs lane tools are tracked there already (docs/reports/lanes/2026-11-20/BL-COMPLY/tools/build2.mjs).
   - Each .out file opens with the sha256 of the script, the generator and the archive's commit sha (F3 (d)).
   - It is run on `git archive` of the launch base (at or after e9d3bc8b5, §0) and on the build tree; the read-only method is measure.md line 2. The two whole-file sha256 values must be equal.
   - It is saved as dump-before.out and dump-after.out.
   - Content, in JSON.stringify at full precision:
     - (D1) chooseSplit's full return; every candidateDepths array per arm, path and allocation; every evaluate result (F3 (a)); for 25 golden lots × 3 add-on types. These hold all 69 key v2.1 cases (F3 (e)).
     - (D2) splitResults' emitted rows.
     - (D3) runAllRows for all 12 building types (correction from 6).
     - (D4, new in v2) the step compute's rows arm over the golden batch: `materializeRows(goldenBatch().rows, {config, lookups})`, as customer-report-compute.logic.test.ts:111-116 and runtime-loader.logic.test.ts:57 build it (golden25-harness.ts:123). These are the stored rows themselves, with content_sha, so "same stored outputs" is shown directly.
     - (D5) pools 145, 450, 900 and 1,271 on six lots (F3 (f)).
     - (D6) the owner-input variants (F3 (b)), the shuffled and declared lot orders, and the three error messages (F3 (c)).
   - If any sha differs: STOP. The change is not output-identical.
2. **Existing oracles, unchanged and green** (no assertion edited; queue :107):
   - increment5-split.logic.test.ts:80 ("equal totals within 0.02 m2 on 258 cells")
   - increment5-split-d65.logic.test.ts:80-115
   - golden-25.logic.test.ts:121 (175 cells) and :161, :204
   - determinism.logic.test.ts:73 (165 equal rows)
   - increment2/3 worked examples, increment6-owner-input, option-runs, d8-read-wiring, disclosure-carriage(-stale), runtime-loader, customer-report-compute, step-closure, mcbylaws-literal(-real-scope), increment6-split-literals
   - The split tests compare within tolerance. That is why D1 to D6 are the exact proof.
3. **The loop record.** round-87 regenerated on the build tree must show zero case moves against the scorer run (revert round, R-LZ 124a:1046). This proves the CoA scorer's verdicts unchanged. Whether that scorer reaches split.js is UNVERIFIED, so it is a guard, not the split proof.
4. **Stored hashes cannot move:**
   - The stored shas are seedShas plus settings and layer2 stamps (compute-maxbld-scenarios.js:114-121), with no code hash.
   - table_version hashes scripts/seeds/bylaw, scripts/analysis/bylaw, assembly.mjs and the generator. evaluator_version hashes evaluate.mjs and dsl.mjs (generate-bylaw-layer2-input.mjs:37-44).
   - expected-172.json and expected-4d.json pin table_version only (9d25bbe05 message), and it does not move.
5. **Timing, before and after, no database:**
   - time-split.cjs (lane folder) on the same git archive and the build tree, synthetic pools, 3 repetitions. It records wall ms and the W-counts per lot as measure.out, marked informative.
   - The closing record states the 1,271-entry figure against the 35 s screen (F1 (d)).
   - The real 100-lot timing needs a read-only dev database read. It is orchestrator step O3, never a lane step (137:122; RR-0686).

## 6. Ordered commits and fold order
- **O1. Orchestrator, board, before launch** (decision 4; VAL:236-244; the board must be committed because backlog-lane.mjs refuses a board that is dirty outside backlog/, VAL:242):
  - (a) Add the queue heading `**MB-114 Speed up the garden-suite split pass, output-identical (task-82) — RUNNING**` after the MB-113 row (MCBYLAWS-QUEUE.md:1029). Set line 27's first value to `Next free id: **MB-115**`, with an M-246 dated note naming MB-114 (arm Q, mcbylaws-queue-check.mjs:282-289).
  - (b) Through the backlog CLI, replace BOTH Files lines of the card (Description :70, the one check-task-files reads first, check-task-files.mjs:6; and READ FIRST :142) with the Files line below. Delete the OWED line at :143.
  - (c) Write PLAN-82-v2 into the card. Its top block voids, by quotation:
    - F5 (3) "the lane is cut from that tip and makes commit 0 itself"
    - READ FIRST bullet 4 (card :140)
    - the "Open for the operator" line (card :103), which becomes the RR-0686 ruling note (137:125 form)
  - (d) Redo the plan review: all eight lists (§2), plan-error-paths, the integration, reality-check and regression seats, a separate grounder, then FOLD-CHECK. The OPT label goes on only after that (RR-0695).
- **L. Launch** from that board tip (backlog-lane.mjs:149). Lane mcengine82.
- **1. Prereg, alone with the task file.**
  - File: prereg-MB-114-1.json in the prereg-MB-113-4.json shape:
    - `round` 228, `task` "MB-114", `increment` "1"
    - `rules` ["M-403","M-415","M-321","R-MA"]
    - every expected_moves, totals and figure_changes field empty or zero, `expected_repin` []
    - `expected_unchanged`: the golden 25, the 172, 4d and cumulative sets, and the D1-D6 dump shas
    - `expected_tests`: the new file and the §5 item 2 files
  - Message: `docs(69a_mcbylaw_register): MB-114 prereg 1, committed alone with the task file (task-82)`.
  - It cites no M-, LC- or R- id. It passes as the sole-prereg bootstrap (cite-arms.mjs:187) and avoids `FAIL:C:owed` (§2).
  - Trailer: `Task: task-82`. The prereg is under scripts/, so it must be on the Files line.
- **2. Red attempt** (§4). Refused, nothing lands, red.out saved.
- **3. Build commit**, directly on commit 1 (loop-gate-context.mjs:305-309).
  - Contents: rows.js, split.js, the test, panels/MB-114.json, the task-file note, and the lane records (red.out, green.out, dump-*.out, measure.out, the two scripts).
  - Then round-87.json, written LAST after everything is staged (the 9d25bbe05 practice), by the loop tool's `run` with increment 1 and decision revert. The exact flags are UNVERIFIED (loop-gate.mjs:15, :18).
  - Subject: `refactor(78_optimal_lot_configuration): MB-114 the garden-suite split pass reads static env, switch state, neighbour facts and row candidates once, output-identical (task-82)`.
  - Trailers:
    - `Spec-diff: N-A outputs byte-identical (dump shas equal); no contract or owner spec text changes`
    - `Operator-Ruling: RR-0164 ("ONE-4 a"), RR-0686 ("Task82 - yes")`
    - `McBylaws-Task: MB-114`
    - `Task: task-82`
  - No M-id anywhere in the message.
  - Before staging, run `npm run step:registry -- compute_maxbld_scenarios` and read every row (scripts/CLAUDE.md). It is read-only.
- **4. Station:** the full pre-push list on commit 3, including `step-validate.mjs --all --fast` (.husky/pre-push-checks.sh:9) and step-conformance Rule 13. All expected unchanged (§7).
- **5. Output review:** the inputs (one part), committed; then the separate grounder; then a fix round only if one is found.
- **6. Closing commit**, records only: the task file at BUILT, never DONE (F1 (b)), with "next: the 100-lot timing, owner the orchestrator, his read-only dev GO" and the evidence (the build sha, the test names, the equal dump shas, the counts and timings). The round line goes here only on a test-only skip (MD item 37). No queue edit by the lane.
- **7. Fold:** a merge commit on wf2/board, board as first parent (MD item 34(b)). The orchestrator sets the MB-114 status line to BUILT on the board at the fold (decision 4).
- **O3. Owed, orchestrator:** the 100-lot timing (named list, fixed seed, random lots across zone-pool sizes) on dev, read-only, under the operator's GO, before MB-38 (MCBYLAWS-QUEUE.md:738). It is never this lane's step.

## 7. Generated outputs and the integration check
**Generated outputs on the Files line:** only docs/reports/loop-records/1/round-87.json. Generator: `node scripts/analysis/mcbylaws-loop/loop-gate.mjs run ...` (loop-gate.mjs:13-18; flags UNVERIFIED).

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

## 8. Size, conflicts and risks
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

## 9. Operator rulings and acceptance
**Rulings:**
- None new.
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

- The card's own timing acceptance ("timed on 100 lots ... p95") stays unticked until O3 is recorded (F1 (b)).
- DoD #6 ("queue row in the same commit") is satisfied by the board edits O1 (a) and step 7 under decision 4 (VAL:236-238).

Files: scripts/lib/compute/maxbld/rows.js, scripts/lib/compute/maxbld/split.js, src/tests/steps/compute_maxbld_scenarios/increment5-split-speed.logic.test.ts, scripts/analysis/bylaw-validation/coa-expected/prereg-MB-114-1.json, docs/reports/panels/MB-114.json, docs/reports/loop-records/1/round-87.json

Operator steps:
- none for the lane
- O3 needs his read-only dev database GO (already answered "yes" in RR-0686; the GO itself is given at run time)

STATUS: ready (after O1)

## 10. UNVERIFIED (the planner could not confirm these by reading)
- The exact `loop-gate.mjs run` flags that write round-87. Only the flag names are read (loop-gate.mjs:15, :18). Task-486's precedent text says "run --write through loop-record.mjs" (in-out-code-review-p3.txt:782), but `--write` is not in VALUE_FLAGS.
- That vi.spyOn on the createRequire'd module objects sees rows.js's own calls. The source shows module-object calls (§2), but only the red run proves it.
- The parent counts for W1, W2 and W5, and so whether W5's 10× ratio holds. Nothing was run.
- Whether the loop scorer's cases reach rows.js or split.js, beyond the binding (§5 item 3).
- All size and time estimates (§8), and the runtime of G1 (69 cases) under J2.
- The identity of OPT's "Option 5 engine card" (OPT :134). No card's Files line names these paths.
- Whether any lane other than this one plans a loop record before this card's build commit (none found by grep of backlog/tasks).
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-11-18 (M-246, prior text kept; RR-0164 · task-82 · Backlog; operator, verbatim: "ONE-4 a")
<!-- SECTION:NOTES:END -->
