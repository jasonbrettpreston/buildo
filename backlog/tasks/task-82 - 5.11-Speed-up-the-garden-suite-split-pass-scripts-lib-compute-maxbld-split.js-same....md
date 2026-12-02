---
id: TASK-82
title: >-
  5.11 Speed up the garden-suite split pass
  (scripts/lib/compute/maxbld/split.js): same...
status: LATER
assignee:
  - '@lane'
created_date: '2026-11-19T04:57:00Z'
updated_date: '2026-12-02T15:25:00Z'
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
priority: medium
type: build
project: McIncrement
ordinal: 7010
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
Files: .cursor/MCBYLAWS-QUEUE.md, scripts/lib/compute/maxbld/rows.js, scripts/lib/compute/maxbld/split.js, src/tests/steps/compute_maxbld_scenarios/increment5-split-speed.logic.test.ts, scripts/analysis/bylaw-validation/coa-expected/prereg-MB-114-1.json, docs/reports/panels/MB-114.json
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
PLAN REVIEW ROUND 1 FOLDS (2026-12-01 night; these override the READ FIRST block and the body where they differ; each fold names the text it makes void). Ruled by the separate plan grounder Birch-Rule-M3 (docs/reports/reviews/task-82/GROUNDER-PLAN.md): 95 findings, 51 confirmed, 44 rejected.
Open for the operator (grounder Q-A, recommended yes): may the 100-lot timing run on real lots, which needs a read-only dev database read and so his own GO, be its own owed step after task-82 is BUILT and before MB-38, with the card left unticked until it is recorded? The lane does not wait for the answer; it builds to BUILT as F1 says.
NOT LAUNCHED before step (1) of F5 is done (lane mcreport486 on the board).
F1 (timing, close state, operator words). Goes in READ FIRST bullet 2, section 2 ONE-4 a bullet, section 8 step 4, section 10 last bullet and section 11 Q1. It makes void: "The three open questions are decided (operator away; logged for him under "Orchestrator decisions 2026-12-01 evening"): Q1 YES the lane closes at BUILT with the 100-lot timing owed to a later read-only run that is not this lane's" and the Q1 "Recommend **yes**" wording. Sentences to add:
 (a) The three open questions are orchestrator decisions (operator away, logged for him), not operator rulings; Q2 and Q3 stand as decided, and Q1 stands only as restated in the next three sentences.
 (b) The lane closes at BUILT and never DONE: the card's acceptance lines stay unticked, and the status line reads BUILT with next: the 100-lot timing run (named list, fixed seed, random lots spread across zone-pool sizes) before MB-38, owner the orchestrator, which needs the operator's read-only dev database GO.
 (c) The operator's own words are only ONE-4 a (MORNING-DECISIONS.md:738); keep, start right after push 6 and the pass mark of first-open p95 well under 35 s on 100 random lots are the card's plan text (RR-0164 register row), and stored-record reads p95 <= 1 s is storage-policy text that this lane does not claim.
 (d) The closing commit records, for one slow synthetic lot (the 1,271-entry pool), the wall time and call counts before and after, marked informative and set against the 35 s screen; if the after figure is still far from the screen, S2 and S3 come back as a separate card for the operator.

F2 (section 6, the red tests). It makes void: "The lane first records the parent count and confirms it is above that bound. If it is not, the lane tightens the bound to the runs actually seen in the result's traces."; "On the parent the count is (row candidates per path) × 8 contexts."; "neighbourFacts calls ≤ runRowsIn calls × declaredRuns length"; and "This is red on the parent only because the helper and the sixth argument do not exist yet. After that it is a guard." Sentences to add:
 (a) W2's bound is fixed in the plan at declaredRuns (5 on the 1,271-entry lot: base, roof_form 2, suite_height 2); the lane records the parent count first and may not move the bound, and if the parent count is not above 5 the case is dropped and the recorded parent count stays as the red evidence.
 (b) W4 is exact: neighbourFacts calls are at most the runRowsIn calls times the runs actually read, with the parent and after counts recorded before the bound is written.
 (c) W3 states the parent total, 82 single-row candidate calls (41 per arm), and 2 after.
 (d) G2 moves from RED to GUARDS: it is written with the helper, and W3 carries the equality red.

F3 (section 5 item 1, the dump). It makes void: "Inputs: ... for 25 lots × 3 add-on types. Also the same lots with synthetic neighbour pools: zone and ring lists of 145, 450, 900 and 1,271 entries", the output list ending "Then the sha256 of the whole.", and "the script lives outside the repo". Sentences to add:
 (a) dump-split.cjs also hashes the candidateDepths arrays for every arm, path and allocation and each evaluate result at full precision, so a non-winning candidate that moves shows in the sha.
 (b) The dump adds owner-input variants on three lots: a switch override, an inputs.settings overlay, inputs.facts supplied, an inputs.rows injection, and the no-neighbours case.
 (c) It runs all lots in one process in a fixed shuffled order and again in declared order, and records the message thrown for an unknown run, an unknown row and an unknown candidate id.
 (d) Each .out file begins with the sha256 of dump-split.cjs, the fixed-seed pool generator text and the git-archive parent sha, and the script and generator are copied into the lane record folder.
 (e) The 25 golden lots hold all 69 key v2.1 cases (23 key lots, 22 with candidates, A0388 refused by its stored cell), so the dump covers the whole D65 / key v2.1 candidate set; two golden lots have no key entry and run through inputsFor without it.
 (f) The golden pools run on all 25 lots for 3 types; pool sizes 145, 450, 900 and 1,271 run on six lots, which keeps each side to one session.

F4 (section 4 and section 6). It makes void: "S2: trimming the crossing-bracket evaluations to rows a and b only. It is small and optional; do it only if the measure shows it is worth it." Sentences to add:
 (a) The R1, R2 and R3 caches live in the makeRunner closure only, never at module or seeds scope, are built lazily after the notModelled return, and the id Map skips non-objects and keeps the first match.
 (b) The S1 helper reads exactly the ids candidateDepths would read, in the declared order, and an unknown candidate id still throws the same message.
 (c) A guard test computes one lot's rows in reverse order and in declared order over fresh runners and compares them with toStrictEqual, and runs two lots with different pools in one process.
 (d) S2 is out of this card, as S3 is.

F5 (launch order and the queue). Goes in READ FIRST, section 0 "Files shared with task-486", section 8 steps 0 and 1. It makes void: "so the lane writes its queue edits as dated notes in the form task-486 used and expects a text merge when the board is merged in by the orchestrator", "Both are textual merge risks only. Land after task-486's commit 0 is on the board, or rebase the queue edits.", and "0. **Launch** (orchestrator; backlog and queue only)" with its "Bump "Next free id" at :27". Sentence to add:
 Launch order: (1) lane mcreport486 merges onto the board, carrying the loop-records rule-list row (f5dab2670) and queue line 27 reading Next free id: MB-114; (2) the orchestrator re-issues the Files line with docs/reports/loop-records/1/round-87.json in the card, the Description and READ FIRST, and the plan gate resolves it; (3) the lane is cut from that tip and makes commit 0 itself (the word orchestrator in section 8 step 0 is struck): the MB-114 row after the MB-113 row, and line 27 set to Next free id: MB-115, with no text conflict; (4) prereg-MB-114-1.json is written in the prereg-MB-113-4.json shape with round 228 and the string field increment set to the string 1, committed alone with the task file; (5) round-87.json uses increment 1 and is regenerated after the last merge of the board, and both dump sides are re-run on that base.

F6 (corrections, one fold). Sentence to add in section 0 and section 2: Corrections: the plan cite 08_agents.md:490 is really :528 (line 490 is blank); the cite task-82 card :57, :95 is :57, :62 (:95 is the plan marker); loop-record.mjs and loop-gate-context.mjs sit in scripts/analysis/mcbylaws-loop/; the step-closure range :24-49 is :24-51; and "Hashes and generated files: none shared" reads: rows.js is a staleness.fingerprint_inputs entry of the step descriptor (compute-maxbld-scenarios.descriptor.json:148) and is recorded as descriptive in staleness-disposition.json:342, nothing hashes it, and no stored hash or pin moves. It makes void the three wrong cites and the words "none shared".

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

## 0. Can it be pulled forward? Yes. It is safe.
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

## 1. MB row and stage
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

## 2. Rules quoted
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

## 3. FACTS: where the time goes (read from code)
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

## 4. The change (smallest first)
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

## 5. How byte-identical is proven (no database)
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

## 6. Tests first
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

## 7. Files
See the Files line in READ FIRST (the one line the tools read).

## 8. Commit order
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

## 9. What the gates ask, at each commit
- **Commit 0.** No layer23 path, so arms C and P are silent. The queue is protected, so it shows at push. G3: Task trailer.
- **Commit 1.** The prereg is layer23 (scripts/analysis/bylaw-validation/**). It is the sole prereg with no cited id, so arms C and P pass (cite-arms.mjs:187, panel.mjs:99). The loop check accepts the task file beside it (task-488, e583bffd4). G3: Task trailer and the task file.
- **Commit 2.** split.js and rows.js are layer23 (protected-paths.json:18).
- Arm C: the MB-114 prereg in the PARENT tree, with every rule RULED and every cited id in rules[] and not OWED (cite-arms.mjs:181-211).
- Arm P: panels/MB-114.json in the commit's own tree, with `task`, `plan` and `output` all non-empty (panel.mjs:31-37, :91-108).
- Arm L: no new literal.
- Loop gate: scripts/lib/compute/maxbld/** is code under the policy's layer23 (loop-gate-context.mjs:474), so the loop record must equal a regeneration and the prereg must have been committed alone first (R-MC).
- Pre-commit: typecheck, lint, and vitest related on the staged files.
- **Push.** Full suite, the loop gate at pre-push and CI, and the operator's y on the protected summary.

## 10. What needs the operator
- No ruling, no database GO.
- Only the y at push, which every protected-path push needs.
- The card's own acceptance, "timed on 100 lots", needs read-only dev-DB reads, and that is not in this lane (Q1).

## 11. Open questions
- **Q1.** Close this lane at BUILT, with the 100-lot timing owed to a later read-only run? Recommend **yes**. The lane cannot read the database; the synthetic pools reproduce the cost driver (measure.md items 2 and 3); and ONE-4 a's pass mark is a real-lot figure.
- **Q2.** Keep S3 (one memo shared across candidates for the rows that do not read depth or footprint) out of this card? Recommend **yes**. The 69a:683 note says each candidate "re-runs the existing main-house rows … through the M-415 seam". Skipping those rows reads as a ruling question; bring it as a separate card only if the after-measure is still far from the target.
- **Q3.** Use a new row MB-114 rather than filing under MB-27? Recommend **yes**. MB-27 would mean editing the shared docs/reports/panels/MB-27.json and adding to the MB-27 prereg chain. A new id keeps every gate file this lane writes its own.

Plan review round 1: 48 folded, 0 task, 0 ruling, 0 wontfix, 3 pile; grounder docs/reports/reviews/task-82/GROUNDER-PLAN.md; triage docs/reports/reviews/task-82/TRIAGE-PLAN.md
plan-compliance-agents-s5-1to3#1 HIGH folded the status line read
plan-compliance-agents-s5-1to3#3 MED folded W2's bound is fixed
plan-compliance-agents-s7-s11#3 MED folded G2 moves from RED to
plan-compliance-agents-s7-s11#4 MED folded W2's bound is fixed
plan-compliance-bylaw-133-p1#2 HIGH folded the status line read
plan-compliance-bylaw-133-p1#5 MED folded W2's bound is fixed
plan-compliance-bylaw-133-p2#1 HIGH folded the status line read
plan-compliance-bylaw-133-p2#3 MED folded W2's bound is fixed
plan-compliance-bylaw-133-p2#5 MED folded are orchestrator dec
plan-compliance-bylaw-133-p3#2 HIGH folded the status line read
plan-compliance-inc-5#1 HIGH folded the status line read
plan-compliance-inc-5#5 MED folded W2's bound is fixed
plan-compliance-ms-5#1 HIGH folded the status line read
plan-compliance-ms-5#2 MED folded the wall time and ca
plan-compliance-plan-protocol#1 HIGH folded the status line read
plan-compliance-plan-protocol#8 MED folded W2's bound is fixed
plan-compliance-step-132#1 HIGH folded the status line read
plan-compliance-step-132#6 MED folded S2 is out of this ca
plan-error-paths#2 MED folded W2's bound is fixed
plan-error-paths#4 MED folded computes one lot's r
plan-error-paths#5 MED folded the wall time and ca
integration#2 HIGH folded line 27 set to Next
reality-check#1 HIGH folded in the prereg-MB-113
reality-check#6 MED folded operator's own words
reality-check#7 MED folded two golden lots have
reality-check#8 MED folded W4 is exact: neighbo
regression#1 HIGH folded also hashes the cand
regression#2 MED folded adds owner-input var
regression#3 MED folded computes one lot's r
regression#4 HIGH folded the status line read
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-11-18 (M-246, prior text kept; RR-0164 · task-82 · Backlog; operator, verbatim: "ONE-4 a")
<!-- SECTION:NOTES:END -->
