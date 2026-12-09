---
id: TASK-191
title: >-
  Option 7 best fit: the maximum distance back and the fitted Back (depth,
  width, footprint, rear yard, height, main wall), Back capped by the
  floor-space limits, the up part cut first in Back and up; Gut job and the
  basement sizes computed without the new-house size
status: WAITS
assignee:
  - '@lane'
created_date: '2026-11-19T04:57:00Z'
updated_date: '2026-12-09T17:07:00Z'
due_date: '2026-11-26'
labels:
  - 6c
  - evidence:planned
  - comp:BLD
  - R09
  - LANE-ENGINE
  - comp:FIT
milestone: m-8
dependencies:
  - TASK-97
references:
  - docs/reports/plan-import/raw/2026-11-19/sequence.json#6c/R6-COA
  - >-
    docs/specs/01-pipeline/131_lot_configuration_policy.md#L78
    sha256=701807d428f8
  - ~/Buildo-scratch/mcbylaws/inc6/DECISIONS-v2.md#L322 sha256=1525f43c9fe3
  - >-
    ~/Buildo-scratch/lanes-20261117/inc-plan/6/BUILD-PASS.md#L1
    sha256=1f885a4c8126
documentation:
  - backlog/docs/increments/doc-9 - Increment-6c-requirements.md
priority: high
type: build
project: McIncrement
ordinal: 2120
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Option 7 best-fit engine card (increment 6c, Engine lane). Plan: PLAN-191-v2 (Implementation Plan field).

type: build

Operator RR-1001 item 4 (2026-12-09, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5309), verbatim: "back - the max distance back needs to be calculated and a best fit made - same for back and up. Basement and basement underpinning required no bylaw work - whatever the existing house is."
Operator RR-1022 (MD:5432), verbatim: "TASK 191 - approved - follow the standardized approach". Reading (orchestrator, not a ruling; grounder Sonnet-Rule-PLANQ, ~/Buildo-scratch/lanes-20261209/route-planq-510-191.txt): the five items as recommended. Q1 this is the engine card. Q2 the existing house depth is the entered footprint divided by the detached wall width, its front wall at the front setback used, the assumption shown. Q3 Back keeps its fitted size and the up part is cut when room is short. Q4 Back alone is capped by the floor-space limits (this changes the approved key's Back value on 9 cases). Q5 Gut job and both basement sizes are computed even when the new-house size cannot be worked out.

What it builds, in the McIncrement recipe (Spec 08 section 11.8): the McProof key first, re-derived and checked by two seats. Nine catalogue rows on renovation_addition: the existing depth, the maximum distance back, the fitted depth, width, footprint, rear yard, height and main wall of the Back addition, and the up part after Back. One revision of the Back size with its own switch, four envelope facts from the detached house rows, the envelope refusal limited to Back/Back and up and Expand (as data), and one flag word for the depth assumption. Expand is unchanged. Nothing is shown on the page until task-138 binds the rows. Task-277 prices the new Back size at open. The old scope (not_applicable no CoA form, LC-49) is withdrawn: Option 7 reads "Not yet available" (RR-0762 D2; mock B5 :1472). The gaps-table tag R+24 is retagged to task-138 (TG3). The test-stack witness re-capture is a second job on task-533 (RR-1018, RR-0477). No migration, no dev step.

Ids: MB-121, round-loop1-95; MF-134, round-270, round-271 (claimed 2026-12-09 in ~/Buildo-scratch/ids).

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MB-121-1.json, docs/reports/panels/MB-121.json, backlog/tasks/task-191 - R6-COA-Renovation-CoA-rows-coa_status-not_applicable-no_coa_form-LC-49-on-RA-RI....md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-134-1.json, docs/reports/panels/MF-134.json, scripts/seeds/bylaw/layer3-catalogue.json, scripts/seeds/bylaw/building-types.json, scripts/seeds/bylaw/switchboard.json, scripts/lib/compute/maxbld/renovation.js, scripts/lib/compute/compute-maxbld-scenarios.js, src/tests/fixtures/layer3/increment-6/examples.json, src/tests/steps/compute_maxbld_scenarios/increment6c-best-fit.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/increment6-renovation-examples.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/increment6-owner-input.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/increment6c-owner-inputs.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/layer3-catalogue.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/switchboard.logic.test.ts, scripts/surfaces/_schema/report-page.json, src/tests/surfaces/report-page.logic.test.ts, scripts/surfaces/_schema/report-v2-seed/catalogue-fields.json, scripts/surfaces/_schema/report-v2.decl.json, docs/reference/maxbld-report-v2-schema.md, docs/reference/maxbld-report-v2.schema.json, docs/reference/maxbld-report-v2.types.ts, docs/reference/maxbld-report-field-inventory.json, docs/reference/maxbld-report-field-inventory.md, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/, docs/reference/bylaw-layer2-input.json, docs/reference/maxbld-amendment-index.json, scripts/analysis/bylaw-validation/coa-expected/expected-172.json, scripts/analysis/bylaw-validation/coa-expected/expected-4d.json, docs/reports/storage-gates/MB-27L2-G-STOR.json, docs/reports/golden/compute_maxbld_scenarios/explained-diffs.json, docs/reports/golden/compute_maxbld_scenarios/post/standalone.json, docs/reports/golden/compute_maxbld_scenarios/recapture.json, docs/reports/loop-records/1/round-95.json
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
PLAN-191-v2 (task-191; lane mcengine191; board head 67e4fea07; task-97 lane head 2f4c18cb3, not yet folded)

Read-only. I wrote nothing, ran no test, touched no database and opened no env file. I read code with `git show`/`git diff` from the board repo. The key counts in §3 come from one earlier `node -e` over stdin that wrote nothing; I did not re-run it, because the key file did not move in the fix.

Cites marked [97-tip] are read at 2f4c18cb3 (wf2/mcengine97). That lane is RUNNING, so every [97-tip] cite is re-read after its fold (trap 4). Other cites are at board head 67e4fea07. Lane: engine. Type: build. Provider: claude.

**Changes from v1**
- The grounder ruling ~/Buildo-scratch/lanes-20261209/route-planq-510-191.txt (Sonnet-Rule-PLANQ) is applied. No question goes to the operator.
- O-a is decided: the capture joins task-533 by a dated note, and it runs after 191's build.
- Ids are re-numbered: MB-121 and round-loop1-95 stay. The MF id and the two prereg rounds are taken at claim. MF-133 and round-269 are now in the ledger (task-510).
- **Re-read after the fix commit 15af5a2b7.** That commit and the records commit 2f4c18cb3 changed only:
- src/lib/parcels/report-compute.ts
- src/lib/report-projection/read-stored.ts
- src/tests/report-compute-owner-input.logic.test.ts
- the task-97 card and its lane report files

`git diff ec75a5e54 2f4c18cb3 -- scripts src/tests/steps` is empty. The one moved cite: report-compute-owner-input.logic.test.ts pairs is now :194 (was :186) and the 443-row pin is now :197 (was :189). Every other [97-tip] cite stands.

Known traps: Spec 137 §7.6 sha256:dd765dcdab10

## 0. Three facts the hand-back plan missed
1. **A test-stack witness re-capture is needed.** The step check refused task-97's build commit: "#44 WITNESS compute_maxbld_scenarios (pending): FAIL:STALE" (task-533 card, Description). This card moves the same seeds and step file. Its capture joins task-533 (§7).
2. **The close needs the R+24 retag.** TG3 fails a BUILT card named before a bracket (src/tests/surfaces/report-page.logic.test.ts:185-205; PINNED_OWNERS :196 holds task-191). R+24 reads "task-138, task-191" (scripts/surfaces/_schema/report-page.json:400-403; docs/reference/maxbld-report-v2-schema.md:178). TG3's own words are "retag to the next owner", so the tag becomes task-138.
3. **The hand-back's task-97 cites have moved [97-tip]:**
 - the envelope refusal is renovation.js:72;
 - env_fsi_cap_m2 is gone;
 - units_max is now `units_row` (ruling O97C), and `cell_reads` was added (ruling O97D), in building-types.json renovation :254-290;
 - the reno rows are layer3-catalogue.json:339-359 and the facts :183-192.

## 1. Goal, in the operator's terms
After this card and the page card (task-138), on the Option 7 card of a lot whose owner entered house details:
- **Back:** the main picture and "Shown: Back" draw the best-fit back addition. These are the seven figures B5 draws at :1414-1423: how far back it goes, width, rear yard left, footprint, storeys, height and main wall height. Its "Size (up to)" never exceeds the floor-space limits (Q4).
- **Back and up:** keeps Back's fitted part and cuts only the up part when room is short (Q3).
- **Gut job and both basements:** show their sizes even where the new-house size cannot be worked out (Q5).
- **Expand:** unchanged.

Before task-138 nothing he sees moves. No page row is stored and no page text changes (task-97 §3; project.ts:387).

## 2. Rules quoted first
- RR-1001 item 4 (MORNING-DECISIONS.md:5309): "back - the max distance back needs to be calculated and a best fit made - same for back and up. Basement and basement underpinning required no bylaw work - whatever the existing house is."
- RR-1022 (MD:5432): "TASK 191 - approved - follow the standardized approach". The reading (MD:5440) stands for Q1 to Q5 (Sonnet-Rule-PLANQ).
- MCINC-1 to MCINC-4 and MCINC-8 (docs/specs/00-architecture/08_agents.md:524-534). McProof uses two seats, with any disagreement taken to the operator (08_agents.md:520).
- McLane §7.1-§7.6 (docs/specs/00-architecture/137_mcqueue.md:208-238).
- Increment entry rule (.cursor/MCBYLAWS-QUEUE.md:83). Row 7 reads the increment-6 renovation rows (:96).
- Design fit (MD:641; docs/specs/00-architecture/plan-protocol.md:21). View figures come from stored fields (RR-1011 item 7 reading, MD:5368; RR-1002 item 3).
- RR-0762 D2 (MD:3968).
- RR-0477 (MD:2496), RR-0709, RR-1018 (MD:5409), RR-0544 (MD:2808), RR-0694 (MD:3578), RR-0839 (MD:4435).
- Size: 137_mcqueue.md:209; RR-0968.

## 3. McProof answer key (MCINC-1), before any engine code
**Where.** Scratch, extending the approved chain:
- ~/Buildo-scratch/mcbylaws/inc6/mcproof/handcalc-reno-v3.landed.mjs, then build/mk-fixture6.landed.mjs and landed2.mjs. examples.json says "Do not hand-edit".
- New: handcalc-reno-v4 (best fit plus Q4 and Q5; imports no repo code).
- New: mk-fixture6.landed3.mjs. It adds `input.fit` (buildable depth, wall width, front setback, wall storeys, and the height and main-wall cells, from the landed detached_house rows) and the new `expect.RA` fields.
- The key sha256 goes in the MB prereg (commit 0). The regenerated src/tests/fixtures/layer3/increment-6/examples.json lands at commit C.

**Who checks.** A second seat that did not write the key re-derives every hand-worked case (stage 4; Claude and DeepSeek; 08_agents.md:520). Any dispute goes to the operator one item at a time. Any missing stage is listed in D-0. The key stays PROVISIONAL until both seats agree.

**What moves (counted read-only over all 73 cases):**
- **Q4 moves back_gfa on 9 cases:** L-A0175 52.18→7.892; UB-A0175-FIN 52.18→7.892; N6-13 113.6→72.396; N6-20 222.04→0; N6-25-pool 432.5→219; N6-30 136.53→47.978; N6-31 222.04→27.978; N6-34 and N6-34-base 91.02→67.978.
- **Q5 moves 7 cases:** N6-02-analog, N6-02-analog-b, N6-05-landed, N6-06-landed, N6-14, N6-14-analog, N6-32-amb.
- RI, RF, UB and RB now compute from the owner entry.
- RI units stay not_evaluated units_max_not_stored.
- RA and RE keep the house-row refusal.
- **No other existing value moves.** reno_addition_gfa_m2 is unchanged, because min(up + min(back, R), R) = min(up + back, R).
- **`binds` keeps reading the uncapped sum.** Otherwise N6-20 would flip from fsi_room to fits.

**Hand-worked cases:**

| Case | Expected |
|---|---|
| L-A0175 | back 7.892, up_fit 0. The fit figures need the A0175 cells read at key time (UNVERIFIED). |
| L-A0289 | back 31.26, up_fit 86.052 |
| H-A0097-1 | back 175.0734, up_fit 205.14 |
| E3 | back 18.72, up_fit 18.324, with recorded synthetic fit inputs |
| E2 | distance 0, depth 0, up_fit 182.494 |
| N6-13 | back 72.396, up_fit 0 |
| N6-20 | back 0, binds stays fsi_room |
| N6-02-analog | reno_existing 60, RF 60, UB 60, RB not_applicable basement_exists |
| N6-04-pool | null lot depth: only the rear yard is not_evaluated |
| one new edge case | height above the limit: refused fitted_height_above_max (edges 47→48) |

**Derived identities:**
- distance × wall width = reno_back_footprint_m2 at 4 dp (front_rear_wall_width_m = footprint_max_m2 ÷ buildable_depth_m, catalogue [97-tip] :242);
- depth_fit ≤ distance;
- up_fit + back = reno_addition_gfa_m2.

**The mock's sample is illustrative.** Its Addition 4.5, Width 5.8 and Footprint 26 match L-A0175 before Q4. Its Rear 13.5 does not fit the formula (about 12.1). Its Height 8.2 and Main wall 5.3 at 2 storeys are unexplained. This is the page card's sample text (UNVERIFIED).

## 4. Measured impact map (MCINC-2)
**How it is measured.** After task-97's fold, the lane runs the work in a throwaway sandbox on the tip and runs the named tests (08_agents.md:525). Anything not run is UNVERIFIED.

**Known now:**
- Key: §3.
- Stored dev rows: none move. The batch has no owner_input (ST-4, renovation.js:17-20). Row counts are unchanged: determinism 397, runner-plan 2×443, runtime-loader 25×443, report-compute-owner-input :197 = 443 [97-tip].
- Goldens: 104 files move, one line each (the decl fingerprint). MEASURED analog: task-188 at be89b3751, 104 files, 104/104 lines.
- Generated surface set, MEASURED for task-188's 8 rows:

| File | Characters |
|---|---|
| catalogue-fields.json | 2,625 |
| report-v2.decl.json | 3,229 |
| maxbld-report-v2.schema.json | 4,329 |
| maxbld-report-v2.types.ts | 1,739 |
| maxbld-report-v2-schema.md | 2,995 |
| field-inventory pair | 491 + 803 |
| landing sample | 901 |

- table_version moves (bbd437a8… [97-tip]) in bylaw-layer2-input.json, maxbld-amendment-index.json, expected-172.json and expected-4d.json :17, and MB-27L2-G-STOR.json :29.
- Stored records read out_of_date (project.ts:424). They are computed live at open and never served stale.
- Capture files: explained-diffs.json, post/standalone.json and recapture.json under docs/reports/golden/compute_maxbld_scenarios/ (task-97 analog, MEASURED).

**Red, then re-pinned:**
- layer3-catalogue.logic.test.ts PINNED_SHA [97-tip] :50, :66, :75 (catalogue 6c7cd595…, switchboard 1e06507d…, buildingTypes 8bcfdbd4…);
- switchboard.logic.test.ts:41, 208→218;
- increment6-renovation-examples.logic.test.ts: NUMBERS.RA gains the new fields; EDGES 47→48 (:114); examples stay 26 (:93);
- increment6-owner-input.logic.test.ts:241-254: "every row not_evaluated" becomes RA and RE refused, the rest computed;
- increment6c-owner-inputs.logic.test.ts: MAP (:35-50) gains rows; the "no relation between back and back and up" line becomes the identities;
- report-page.logic.test.ts:196: PINNED_OWNERS goes from 10 to 9.

**UNVERIFIED:**
- the scorecards (no migration);
- handbook --check, expected 0 bytes;
- the lineage check;
- whether rows.js stops a renovation type where detached_house is not permitted (this matters for N6-05/06 under Q5);
- how evaluate-l3 reads a {not_evaluated} fact;
- whether a fitted_family copy can declare part of an id map;
- whether the explained-diffs.json diff passes the 120,000 lens bound (task-97 needed RR-1021).

**Layer 2 night:** none (MCINC-5).

## 5. One decision list (MCINC-3)
**Ruled by RR-1022.** The reading stands (Sonnet-Rule-PLANQ); the orchestrator writes it as a dated note on task-191.
- Q1 yes: task-191 is the Option 7 best-fit engine card.
- Q2 yes: existing depth = entered footprint ÷ the detached wall width, with the front wall at front_setback_used_m. A flag word carries the assumption; its page text is task-138's.
- Q3 yes: Back keeps its fit and the up part is cut.
- **Q4 yes, listed plainly for the plan review.** Back alone is capped at min(FSI room, envelope room). This changes approved key values on 9 cases (§3): L-A0175, UB-A0175-FIN, N6-13, N6-20, N6-25-pool, N6-30, N6-31, N6-34, N6-34-base. The re-derived key still needs both seats before any engine code.
- Q5 yes: the envelope refusal applies to renovation_addition and renovation_expand only, held as data in a building-types `renovation.envelope_gated` list.

**Answered by a rule, not asked:**
- The not_applicable:no_coa_form scope is withdrawn (RR-0762 D2; B5 :1472).
- TASK-160 is dropped as a dependency (MCBYLAWS-QUEUE.md:83; semi reads Back, BUILD-PLAN.md :182-186). TASK-188 is dropped (BUILT).
- Q4 is a revision of reno_back_gfa_m2 with its own switch (formula:reno_back_gfa_m2:increment_6c). Precedents: the revision switches pinned in the switchboard.logic.test.ts:41 comment.
- Design fit removes reno_after_storeys and reno_after_height_m: no designed element (B5 :1435, :1492).
- Kept as supporting rows: reno_up_fit_gfa_m2 (Q3), reno_back_distance_max_m (RR-1001 item 4), reno_ex_depth_m (an input of Rear and of the distance). reno_back_width_m is stored for the Width figure.
- R+24 is retagged to "task-138" (TG3, report-page.logic.test.ts:191).
- **O-a is decided:** the capture joins task-533 by a dated note (RR-1018, RR-0477, Spec 137:152; Sonnet-Rule-PLANQ). It runs after 191's build, so task-533's PASS for task-97 is not held up.
- Not this card's:
- PLAN-138 Q6 is answered by RR-0762 D2.
- PLAN-138 Q7 and Q8 belong to task-138.
- PLAN-138 Q9 (milestone text) is the orchestrator's.

**Open for the operator:** none.

## 6. What is built
Cites are [97-tip].
- **building-types.json `renovation`:**
- `fit_rows` {depth_m: buildable_depth_m, wall_width_m: front_rear_wall_width_m, front_setback_m: front_setback_used_m, wall_storeys: wall_storeys};
- 4 facts: env_buildable_depth_m, env_wall_width_m, env_front_setback_m, env_wall_storeys;
- `envelope_gated`;
- one flag word for Q2.
- **renovation.js:**
- the :72 refusal applies to envelope_gated types only;
- RA gains back_distance_max, back_depth_fit, back_width, back_footprint_fit, back_rear_yard, back_height, back_main_wall and up_fit_gfa;
- back_gfa = min(raw, rooms); binds stays on raw;
- renovationInputs passes the fit facts, with the {not_evaluated} form for a non-number (evaluate-l3.mjs:447-458);
- arm L holds.
- **The compute step (scripts/lib/compute/compute-maxbld-scen*.js), renovationOf (:457-485):** reads R.fit_rows from the detached_house rows, with no status merge.
- **layer3-catalogue.json, 9 rows on renovation_addition:**
- reno_ex_depth_m;
- reno_back_distance_max_m;
- reno_back_depth_fit_m;
- reno_back_width_m;
- reno_back_footprint_fit_m2;
- reno_back_rear_yard_m (lot_depth_m − env_front_setback_m − reno_ex_depth_m − depth_fit);
- reno_back_height_m and reno_back_main_wall_m: the forms at :291 and :362 with reno_back_storeys, and min(reno_back_storeys; env_wall_storeys), on l2(height_m) and l2(main_wall_height_m). They are a fitted_family copy if a partial id map is allowed, else rows plus a token-equality lock;
- reno_up_fit_gfa_m2.

Plus 1 revision, 4 facts, and 2 audit entries in the form of :145-146.
- **switchboard.json:** 10 switches, ON.
- **report-page.json:402:** the tag becomes "task-138".

**Design fit, each new or changed row against B5 :1414-1423, :1435, :1492:**

| Row | Mock element |
|---|---|
| reno_back_depth_fit_m | Addition |
| reno_back_width_m | Width |
| reno_back_rear_yard_m | Rear |
| reno_back_footprint_fit_m2 | Footprint |
| reno_back_storeys | storeys |
| reno_back_height_m | Height |
| reno_back_main_wall_m | Main wall height |
| reno_back_gfa_m2 | Back Size |

**Every designed Option 7 number, bound or owed:**
- box sizes and views: task-138;
- costs: task-277 and task-138;
- B12: built; the real answer is task-262 and task-276;
- B14: bound;
- size-sheet by-law list: task-138 with task-520's reader;
- size-sheet Confidence row: owner UNVERIFIED (RR-1016 group 2);
- provenance line and R+24: task-138.

## 7. Database or capture job
- **Test-stack witness re-capture:** yes. It joins task-533 (note (c)). It runs after 191's build commit is staged and pinned, and after task-533's task-97 job ends.
- No migration, so no J6 and no dev GO for this card.
- **Dev version refresh:** one dated line on task-496 (GO-2; task-132 card :188). Not a close condition.

## 8. Ids and Files
**Ids (MCINC-8).** Re-read the ledger at claim.
- task-191 keeps MB-121 and round-loop1-95. Both were free at 67e4fea07: neither is in ~/Buildo-scratch/ids.
- It takes the next free MF and the next two free prereg rounds at O1. Expected: MF-134, round-270 and round-271. MF-133 and round-269 are taken by task-510.
- Below, MF-134 means that claimed MF id.

**Files line.** It is written once, in the Description (§(b)).
- The commit 0 pair (prereg-MB-121-1.json and panels/MB-121.json) comes first.
- The compute step file is added from task-97's Files line text (card :91) by a file, never typed in a command, because of lane-guard B1. The writers are run and not listed: report-capture.ts, report-page-capture.ts, the Layer 2 input and amendment generators, and the key generator.

## 9. Commits in order
1. **O1 (orchestrator):**
 - claim the ids;
 - write the MB-121 and MF-134 queue rows and move the next-free lines;
 - card-tool edits (§(a), §(b)): the RR-1022 reading note on task-191, and the prior text kept as dated notes (M-246);
 - the notes in §(c);
 - plan review, then the grounder, then OPT, then the launch dry run.
2. **0:** prereg-MB-121-1.json and panels/MB-121.json, alone with the task file. rules[] carries ruled rows only, plus the §4 moves and the key sha256.
3. **0b:** prereg-MF-134-1.json and panels/MF-134.json.
4. **C (red):**
 - examples.json regenerated;
 - new increment6c-best-fit.logic.test.ts:
   - T1: rows, facts, switches, envelope_gated, flag word; validateCatalogue returns [];
   - T2: identities;
   - T3: Q5 scope;
   - T4: a missing fit fact touches only its dependent rows;
   - T5: revision switch off gives the uncapped Back;
   - T6: binds unchanged on 73 cases;
 - extensions and re-pins (§4);
 - red.out;
 - `npx vitest run` on the named files only.
5. **D:**
 1. Code, in this order: building-types → switchboard → catalogue → renovation.js → compute step → report-page.json retag.
 2. Generators, each `--write` then `--check`, in this order:
    - generate-bylaw-layer2-input, then generate-amendment-index, then the table_version re-bind (else STOP);
    - seed-report-v2;
    - report-schema;
    - report-fields;
    - report-capture.ts and report-page-capture.ts (golden gate: fingerprint line only);
    - handbook --check and spec-split-check.
 3. Then the capture files from task-533, the PASS/FAIL list, and round-95 last.
 
 Subject: `feat(78_optimal_lot_configuration): MB-121 Option 7 best fit: the fitted Back and its distance back, Back capped by the floor-space limits, the up part cut first, Gut job and basements without the new-house size (task-191)`
6. **Then:** station, output review in 2 parts, separate grounder, close, fold (backlog-fold.mjs).

## 10. Size (MEASURED = git diff | wc -c of the named precedent)
**Part 1, about 63,500:**

| Item | Characters |
|---|---|
| MB prereg | 10,000 (prereg-MB-42-1: 9,794 MEASURED) |
| catalogue | 15,000 (task-486, 3 rows: 9,700 MEASURED) |
| switchboard | 5,500 (task-188: 4,441 MEASURED) |
| building-types | 2,500 (task-97: 4,083 MEASURED) |
| renovation.js | 5,000 (task-97: 5,326 MEASURED) |
| compute step | 1,500 GUESS |
| new test | 18,000 (increment5-fitted-walls: 14,895 MEASURED) |
| re-pins | 6,000 |

**Part 2, about 54,500:**

| Item | Characters |
|---|---|
| examples.json | 25,000 GUESS |
| generated surface set | 19,000 (about 17,100 MEASURED for 8 rows) |
| MF prereg | 5,500 (MF-123: 5,501 MEASURED) |
| table_version files | 3,500 MEASURED |
| retag and TG3 pin | 1,500 |

**Total** about 118,000 GUESS, in 2 parts. Goldens and loop records are exempt.

**Risk:** explained-diffs.json was 138,942 for task-97 (RR-1021). If it repeats, one size ruling is asked once (137:209).

## 11. Collisions and launch preconditions
**Collisions:**
- **task-97:** every engine file and the generated set (card :91). Launch waits for its fold, which waits on task-533's PASS, task-100 J6 and task-163's GO. The 163→162 dependency loop must be removed first (PLAN-124 top item 1).
- **Report lane (tasks 132, 520, 485, 525, 277):** they share report-v2.decl.json, both golden folders, the landing sample and the schema md. task-132 also shares report-page.json and report-page.logic.test.ts. Landing is serial (137:218). The second to fold merges the board and re-runs the writers (PLAN-97-v4 §8).
- **task-138:** depends on 191.
- **task-533 and task-496:** they hold the test stack. The capture holds the suite lock (task-533 step 5).

**Launch preconditions:**
1. task-97 folded.
2. Key approved by two seats.
3. Impact map measured.
4. Ids claimed after re-reading the ledger.
5. Plan review, grounder, OPT and dry run passed.
6. No Report card is between its review inputs and its close on a shared path.

Known traps
1: applies, section 4 and section 9 commit C: re-pins named once each: switchboard 208 to 218, EDGES 47 to 48, PINNED_OWNERS 10 to 9, and the three PINNED_SHA pins after task-97's re-pin
2: applies, section 8, section 9 commit D and the Files line in (b): every generated output with its writer and command
3: applies, section 9: ids MB-121 and the claimed MF id only, rows named in words in every subject
4: applies, header and section 0: every [97-tip] cite is re-read after task-97's fold; fix commit 15af5a2b7 moved only the :194 and :197 pins, which are re-read
5: not applicable, no page-table key is added or removed; the R+24 retag changes one tag value only and the goldens move by the decl fingerprint line only
6: not applicable, the only new file is a test, and chk3 exempts test files (chk3-nothing-new.mjs:23 isTest), so no chk3 ledger row is owed
7: applies, section 4: every test the change turns red and every count or exact-list pin was found by grep and is on the Files line and re-pinned
8: applies, section 6 and trap note: owner facts from parcel_owner_inputs through computeLot (no dev rows, web switch off); fit facts from the same run's detached_house rows; lot depth from geometry
9: applies, section 9 commit D: the goldens and landing sample are written by report-capture.ts and report-page-capture.ts under the one-line fingerprint gate
10: applies, section 8 and (b): the Files line is written once, in the Description
11: applies, section 9 commit D: the loop record round-95 is written once, last
12: not applicable, this is an engine-only card with no page, sheet or form change, so no 375px or tablet layout exists to state
13: applies, section 5 and section 6: refusal and flag words reuse renovation.words and the fitted_* refuse words; the Q2 flag's page text is task-138's (note in (c))
14: applies, section 0, section 7 and (c): PLAN-138 sections 4.4 and 4.5, task-97 section 11, PLAN-124 section B.1 step 2, and the task-533 capture gap are carried

**Remaining UNVERIFIED:** the A0175 fit inputs; the partial fitted_family copy; the rows.js permission stop; the null fact; the scorecard and handbook moves; the explained-diffs size; the §7.6 hash; the Confidence owner; and the retitled task file name (the card tool writes it, and the orchestrator reads it back with `ls backlog/tasks | grep '^task-191 '` before writing the Files line).

## (d) What the close needs beyond the code

| # | What | Who | When it can start |
|---|---|---|---|
| 1 | McProof key: handcalc-reno-v4, mk-fixture6.landed3, second-seat re-derivation, any dispute to the operator | key author plus a second seat (Claude and DeepSeek) | Now, in scratch (no repo file); must finish before any engine code |
| 2 | Plan review, grounder, OPT, launch dry run | orchestrator | Now; the launch dry run is after task-97's fold |
| 3 | O1: id claims (re-read the ledger), queue rows, card edits, the §(c) notes | orchestrator | Card text and notes now; claims at O1 |
| 4 | Witness re-capture (second job on task-533): pin 191's staged commit, builder lane, re-run-safety seat, read-only preflight, run, compare, hand the captures to the lane | orchestrator, a builder lane, a seat | The job folder can be ported in parallel with the build. The run starts after 191's build commit is staged and after task-533's task-97 job has ended PASS |
| 5 | The operator's start-time word for the test-stack run (task-533 step 5 form) | operator, typed | When item 4 is ready to run |
| 6 | Lane copies the three capture files, re-runs the step check and loop dry run, commits; round-95 last | lane mcengine191 | After item 4 PASS |
| 7 | Station, output review in 2 parts (one size ruling only if a part or explained-diffs exceeds its bound), separate grounder, close BUILT | lane, then orchestrator | After item 6 |
| 8 | Fold (backlog-fold.mjs), then the queue row | orchestrator | After the close, outside any Report lane's window |
| 9 | Test-stack undo of this job's migrations, if any (task-533 step 8 form) | orchestrator | After the lane's commit lands |

Not needed: no migration, no J6, no dev GO, no Layer 2 night. The dev version refresh rides on task-496 GO-2 and is not a close condition. The push is the operator's, as always (Spec 137 §7.5).

STATUS: PLAN-191-v2 is ready for plan review with no operator question. The launch waits on task-97's fold and on the McProof key being approved by two seats. The capture runs on task-533 after 191's build, behind task-97's job.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-09 (orchestrator; M-246, prior text kept; RR-1022, PLAN-191-v2): the card is retitled and its Description replaced from PLAN-191-v2. Prior title: R6-COA Renovation CoA rows: coa_status = not_applicable:no_coa_form (LC-49) on RA RI.... Prior Description, verbatim:
Full title: R6-COA Renovation CoA rows: coa_status = not_applicable:no_coa_form (LC-49) on RA RI RB now; RE RF UB after the Q6 approval (LC-49 names three rows, so six ids is an amendment, panel C); reuses the CoA mechanism of increment 1-2, renovation half only

snapshot: docs/reports/plan-import/raw/2026-11-19/ (sequence.json sha256 12b1774a3bf4)
Estimate: [object Object]

Plan text at the snapshot: WAITING on inc1-2 CoA rows; RE RF UB part waits on R6-Q6 (no pack line supports a regression-pass hold)
landingPush: push 9a (8.20a, with CO.2)
slicePart: (7) CoA per option
planNote: coa: dependsOn ["CO.2","6c.6","7.20"] (alias SL-COA-S123 mechanism resolves to CO.2; the semi renovation line (SL-COA-S56) folds in and waits the 7.20 semi type (seat I, G: no separate task))
planNote: coa: landingPush push 9a (with CO.2) (the seed window, not push 9)
planNote: integrate: dependsOn ["CO.2","6c.6","7.20"] (lane patch intended set (inc-plan/*/seq-patch.json changes[]), not applied because merge-inc.mjs reads only "add ..." text, not a JSON array)
planNote: integrate: landingPush push 9a (8.20a, with CO.2) (coa/PUSHES.md: R6-COA rides 9a with CO.2; 6/PUSHES.md row "9" is superseded; 8.20a depends on R6-COA)
who (plan text): lane
<!-- SECTION:NOTES:END -->
