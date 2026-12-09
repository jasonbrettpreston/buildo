# Review context for task-191 (no plan id) written 2026-12-09 by backlog-brief.mjs (round 1)

## Task
task-191 Option 7 best fit: the maximum distance back and the fitted Back (depth, width, footprint, rear yard, height, main wall), Back capped by the floor-space limits, the up part cut first in Back and up; Gut job and the basement sizes computed without the new-house size
status: WAITS · milestone: m-8 · assignee: @lane · labels: 6c, evidence:planned, comp:BLD, R09, LANE-ENGINE, comp:FIT

## Description
Option 7 best-fit engine card (increment 6c, Engine lane). Plan: PLAN-191-v2 (Implementation Plan field).

type: build

Operator RR-1001 item 4 (2026-12-09, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5309), verbatim: "back - the max distance back needs to be calculated and a best fit made - same for back and up. Basement and basement underpinning required no bylaw work - whatever the existing house is."
Operator RR-1022 (MD:5432), verbatim: "TASK 191 - approved - follow the standardized approach". Reading (orchestrator, not a ruling; grounder Sonnet-Rule-PLANQ, ~/Buildo-scratch/lanes-20261209/route-planq-510-191.txt): the five items as recommended. Q1 this is the engine card. Q2 the existing house depth is the entered footprint divided by the detached wall width, its front wall at the front setback used, the assumption shown. Q3 Back keeps its fitted size and the up part is cut when room is short. Q4 Back alone is capped by the floor-space limits (this changes the approved key's Back value on 9 cases). Q5 Gut job and both basement sizes are computed even when the new-house size cannot be worked out.

What it builds, in the McIncrement recipe (Spec 08 section 11.8): the McProof key first, re-derived and checked by two seats. Nine catalogue rows on renovation_addition: the existing depth, the maximum distance back, the fitted depth, width, footprint, rear yard, height and main wall of the Back addition, and the up part after Back. One revision of the Back size with its own switch, four envelope facts from the detached house rows, the envelope refusal limited to Back/Back and up and Expand (as data), and one flag word for the depth assumption. Expand is unchanged. Nothing is shown on the page until task-138 binds the rows. Task-277 prices the new Back size at open. The old scope (not_applicable no CoA form, LC-49) is withdrawn: Option 7 reads "Not yet available" (RR-0762 D2; mock B5 :1472). The gaps-table tag R+24 is retagged to task-138 (TG3). The test-stack witness re-capture is a second job on task-533 (RR-1018, RR-0477). No migration, no dev step.

Ids: MB-121, round-loop1-95; MF-134, round-270, round-271 (claimed 2026-12-09 in ~/Buildo-scratch/ids).

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MB-121-1.json, docs/reports/panels/MB-121.json, backlog/tasks/task-191 - R6-COA-Renovation-CoA-rows-coa_status-not_applicable-no_coa_form-LC-49-on-RA-RI....md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-134-1.json, docs/reports/panels/MF-134.json, scripts/seeds/bylaw/layer3-catalogue.json, scripts/seeds/bylaw/building-types.json, scripts/seeds/bylaw/switchboard.json, scripts/lib/compute/maxbld/renovation.js, scripts/lib/compute/compute-maxbld-scenarios.js, src/tests/fixtures/layer3/increment-6/examples.json, src/tests/steps/compute_maxbld_scenarios/increment6c-best-fit.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/increment6-renovation-examples.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/increment6-owner-input.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/increment6c-owner-inputs.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/layer3-catalogue.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/switchboard.logic.test.ts, scripts/surfaces/_schema/report-page.json, src/tests/surfaces/report-page.logic.test.ts, scripts/surfaces/_schema/report-v2-seed/catalogue-fields.json, scripts/surfaces/_schema/report-v2.decl.json, docs/reference/maxbld-report-v2-schema.md, docs/reference/maxbld-report-v2.schema.json, docs/reference/maxbld-report-v2.types.ts, docs/reference/maxbld-report-field-inventory.json, docs/reference/maxbld-report-field-inventory.md, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/, docs/reference/bylaw-layer2-input.json, docs/reference/maxbld-amendment-index.json, scripts/analysis/bylaw-validation/coa-expected/expected-172.json, scripts/analysis/bylaw-validation/coa-expected/expected-4d.json, docs/reports/storage-gates/MB-27L2-G-STOR.json, docs/reports/golden/compute_maxbld_scenarios/explained-diffs.json, docs/reports/golden/compute_maxbld_scenarios/post/standalone.json, docs/reports/golden/compute_maxbld_scenarios/recapture.json, docs/reports/loop-records/1/round-95.json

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

#### 0. Three facts the hand-back plan missed
1. **A test-stack witness re-capture is needed.** The step check refused task-97's build commit: "#44 WITNESS compute_maxbld_scenarios (pending): FAIL:STALE" (task-533 card, Description). This card moves the same seeds and step file. Its capture joins task-533 (§7).
2. **The close needs the R+24 retag.** TG3 fails a BUILT card named before a bracket (src/tests/surfaces/report-page.logic.test.ts:185-205; PINNED_OWNERS :196 holds task-191). R+24 reads "task-138, task-191" (scripts/surfaces/_schema/report-page.json:400-403; docs/reference/maxbld-report-v2-schema.md:178). TG3's own words are "retag to the next owner", so the tag becomes task-138.
3. **The hand-back's task-97 cites have moved [97-tip]:**
 - the envelope refusal is renovation.js:72;
 - env_fsi_cap_m2 is gone;
 - units_max is now `units_row` (ruling O97C), and `cell_reads` was added (ruling O97D), in building-types.json renovation :254-290;
 - the reno rows are layer3-catalogue.json:339-359 and the facts :183-192.

#### 1. Goal, in the operator's terms
After this card and the page card (task-138), on the Option 7 card of a lot whose owner entered house details:
- **Back:** the main picture and "Shown: Back" draw the best-fit back addition. These are the seven figures B5 draws at :1414-1423: how far back it goes, width, rear yard left, footprint, storeys, height and main wall height. Its "Size (up to)" never exceeds the floor-space limits (Q4).
- **Back and up:** keeps Back's fitted part and cuts only the up part when room is short (Q3).
- **Gut job and both basements:** show their sizes even where the new-house size cannot be worked out (Q5).
- **Expand:** unchanged.

Before task-138 nothing he sees moves. No page row is stored and no page text changes (task-97 §3; project.ts:387).

#### 2. Rules quoted first
- RR-1001 item 4 (MORNING-DECISIONS.md:5309): "back - the max distance back needs to be calculated and a best fit made - same for back and up. Basement and basement underpinning required no bylaw work - whatever the existing house is."
- RR-1022 (MD:5432): "TASK 191 - approved - follow the standardized approach". The reading (MD:5440) stands for Q1 to Q5 (Sonnet-Rule-PLANQ).
- MCINC-1 to MCINC-4 and MCINC-8 (docs/specs/00-architecture/08_agents.md:524-534). McProof uses two seats, with any disagreement taken to the operator (08_agents.md:520).
- McLane §7.1-§7.6 (docs/specs/00-architecture/137_mcqueue.md:208-238).
- Increment entry rule (.cursor/MCBYLAWS-QUEUE.md:83). Row 7 reads the increment-6 renovation rows (:96).
- Design fit (MD:641; docs/specs/00-architecture/plan-protocol.md:21). View figures come from stored fields (RR-1011 item 7 reading, MD:5368; RR-1002 item 3).
- RR-0762 D2 (MD:3968).
- RR-0477 (MD:2496), RR-0709, RR-1018 (MD:5409), RR-0544 (MD:2808), RR-0694 (MD:3578), RR-0839 (MD:4435).
- Size: 137_mcqueue.md:209; RR-0968.

#### 3. McProof answer key (MCINC-1), before any engine code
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

#### 4. Measured impact map (MCINC-2)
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

#### 5. One decision list (MCINC-3)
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

#### 6. What is built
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

#### 7. Database or capture job
- **Test-stack witness re-capture:** yes. It joins task-533 (note (c)). It runs after 191's build commit is staged and pinned, and after task-533's task-97 job ends.
- No migration, so no J6 and no dev GO for this card.
- **Dev version refresh:** one dated line on task-496 (GO-2; task-132 card :188). Not a close condition.

#### 8. Ids and Files
**Ids (MCINC-8).** Re-read the ledger at claim.
- task-191 keeps MB-121 and round-loop1-95. Both were free at 67e4fea07: neither is in ~/Buildo-scratch/ids.
- It takes the next free MF and the next two free prereg rounds at O1. Expected: MF-134, round-270 and round-271. MF-133 and round-269 are taken by task-510.
- Below, MF-134 means that claimed MF id.

**Files line.** It is written once, in the Description (§(b)).
- The commit 0 pair (prereg-MB-121-1.json and panels/MB-121.json) comes first.
- The compute step file is added from task-97's Files line text (card :91) by a file, never typed in a command, because of lane-guard B1. The writers are run and not listed: report-capture.ts, report-page-capture.ts, the Layer 2 input and amendment generators, and the key generator.

#### 9. Commits in order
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

#### 10. Size (MEASURED = git diff | wc -c of the named precedent)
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

#### 11. Collisions and launch preconditions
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

#### (d) What the close needs beyond the code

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

## Implementation Notes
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

## References
- docs/reports/plan-import/raw/2026-11-19/sequence.json#6c/R6-COA
- docs/specs/01-pipeline/131_lot_configuration_policy.md#L78 sha256=701807d428f8
- ~/Buildo-scratch/mcbylaws/inc6/DECISIONS-v2.md#L322 sha256=1525f43c9fe3
- ~/Buildo-scratch/lanes-20261117/inc-plan/6/BUILD-PASS.md#L1 sha256=1f885a4c8126

## Documents
- backlog/docs/increments/doc-9 - Increment-6c-requirements.md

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
- RR-0477 phone test now; batching rule adopted — "batch items that touch the same files or the same kind of file and need no database step. Keep anything with a database step or its own operator question on its own card." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2496)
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
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards — "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809)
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
- RR-0666 loop check accepts prereg plus the card task file; rule-list row for loop records
- RR-0743 Migration 338: the measured seven-row write is enough for the storage-sizing line
- RR-0746 task-489 major street row shows the stored value; task-495 roof pairing stays in tests
- RR-0749 task-501 builds the measure first; the child process and its plan review findings go to task-505
- RR-0762 task-506 three review parts and Not yet available on Options 4 to 8; task-498 the cut, the wide push check and the fold rules; the count card cut from task-130 — "D1 yes, D2 yes Task 498 D1 yes D2 wide D3 a) yes b) No D4 a) yes b) yes Task 130 yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3969)
- RR-0763 task-498 four review parts; the houseplex floor and its migration cut from task-130 into its own card; one typed GO may cover migration 338 and the new migration
- RR-0758 task-130 the houseplex minimum of 2 units is a new stored setting with its migration; the count is dropped from the card
- RR-0768 answers list: houseplex garden suite hidden too; task-499 switch points 1 to 13 as recommended
- RR-0769 answers: semi animation card; houseplex garden suite hidden too; task-499 switch points
- RR-0165 Answer ONE-5
- RR-0771 task-499: screen reader, Reduce Motion, 30 frames a second, the server's off as the switch
- RR-0772 Option 6 name in the report
- RR-0770 animation check list is fixed content
- RR-0773 animation names route and lookup endings
- RR-0775 task-508 witness re-capture on the test stack
- RR-0779 overnight re-capture: ten items approved, tracking card
- RR-0777 task-503: Option 5 name, the All the numbers rows, landing names
- RR-0786 icon approved; five counters; one dev pass; two GOs; the capture trap
- RR-0785 task-512 questions approved: two-tone wordmark, mock size, task-510 line, image script
- RR-0794 the approved report design is draft v3
- RR-0166 Answer ONE-12
- RR-0799 the report value ladder
- RR-0803 task-132 size
- RR-0741 ridge the other way
- RR-0656 costs read Not yet available
- RR-0804 roof pairing table stored now on task-130
- RR-0805 one bounded push of d3ca67d6c approved; the small test fix goes by the small-fix card path, not an orchestrator commit
- RR-0922 the phone draws report pictures with expo-image, added to the closed component list (task-485 Q1); task-522 round 2 in three parts; the down chevron icon
- RR-0923 signed-in customers are shown the report's main pictures through short-lived server-signed links (task-485 Q2); delivery to be best in class
- RR-0989 the six named departures are dropped from task-485; the card matches the most recent mock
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
m-8 Increment 6c: owner inputs [6c]

### Description

Increment 6c: owner inputs

### Problems
- All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:20736) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:20743) "Display-text registry empty, so the renderer throws"
- 80,682 addon_cand rows stored, never shown (~/Buildo-scratch/plan-gen/out/finalplan.json:20749) "80,682 addon_cand rows stored, never shown"
- CoA: no owner, no catalogue rows (~/Buildo-scratch/plan-gen/out/finalplan.json:20755) "CoA: no owner, no catalogue rows"
- Cost lines exist for only 5 scenarios (~/Buildo-scratch/plan-gen/out/finalplan.json:20761) "Cost lines exist for only 5 scenarios"
- Dated note 2026-12-09 (M-246, prior text kept; task-534 RECORDS.SWEEP, lane mcrecords534; this direct edit allowed by RR-1008, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5350, operator, verbatim: "yes. the planner can update the milestones"; the problem lines above stay as written): "All-lot headline fill not built (MB-38)" is overtaken: the 2026-11-18 storage ruling computes a lot's numbers on its first open and stores them, with no all-lot fill (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:702-705; McStorage policy v2, backlog/docs/doc-16). "CoA: no owner, no catalogue rows" is overtaken: task-188 built the CoA catalogue rows (fold be89b3751). "Cost lines exist for only 5 scenarios" is overtaken: task-79 added the 16 new cost lines (fold c9fbc07ea). RR-1001, asked "4. Option 7: follow the mock and show "By-law variances: Not yet available"?", operator, verbatim: "What I told you about Option 7 earlier regarding the mock - the back option is shown in the summary and the main image - but is reported in its own box as well within the report as seen in the mock" and "4. I have a question about this because we need best fit here as well - expand envelope is the same as a new build, gut job - doesnt change any bylaws, back - the max distance back needs to be calculated and a best fit made - same for back and up.  Basement and basement underpinning required no bylaw work - whatever the existing house is.  Just two back and back up and envelope mirror deaaaaatched house.  We should be able to do this."

### Project objectives
- Objective: finish a completed project, a database that works and is ready (operator 2026-11-17) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "our objective is to finish a completed project ie a database that works and is ready"
- The database exists to service the designed report, details and search page (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "the database is created to service the existing report and details as clairfied in the McFrontend. This includes the search page"
- A task that serves neither a designed element nor a supporting function is most likely not relevant (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "If the ultimate numbers are not servicing this... or a supporting function the task most likely is not relevant or feeds old code"
- Five principles, keep it simple, no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3) "standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep"
- One plan only (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "we need one plan - we can only execute one plan"

### Increment objectives
- Owner-input one-lot re-evaluation is the 6c work (MB-89, MB-42, MB-96) (~/Buildo-scratch/lanes-20261117/replan/SCENARIO-SLICES.md:27) "Owner-input one-lot re-evaluation (renovation, semi): MB-89 / INC-6c"
- ST-4: rows computed on demand when the owner enters the house; none stored for a lot without that input (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:112) "When the owner enters the house, the rows are computed on demand by the same pure core"
- The owner enters the existing house on the renovation cards, not on new-build cards (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:726) "the existing-house input belo"

### Deliverable
- Done means the scenario works for a customer on a real lot on the real page (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "An increment is done only when, on a real lot on the real page"
- The nine parts: engine rows, storage as ruled, page section and binding, display text, public route, cost line, CoA per option, search hand-off, measured check (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "(1) engine rows right (answer key); (2) stored as ruled"
- Measured population: the designed element is populated, counted on the admin/tester page (~/Buildo-scratch/lanes-20261117/replan/SCENARIO-SLICES.md:44) "P12 Measured population"
- Measurable check: R6-CHECK: One measured page check for renovation: card bound, served, populated when an owner entry exists (ex (~/Buildo-scratch/plan-gen/out/finalplan.json:20709) "One measured page check for renovation: card bound, served, populated when an owner entry exists (ex"
- Problem closed at the end of this group: All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:20736) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Problem closed at the end of this group: Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:20743) "Display-text registry empty, so the renderer throws"
- Problem closed at the end of this group: 80,682 addon_cand rows stored, never shown (~/Buildo-scratch/plan-gen/out/finalplan.json:20749) "80,682 addon_cand rows stored, never shown"
- Problem closed at the end of this group: CoA: no owner, no catalogue rows (~/Buildo-scratch/plan-gen/out/finalplan.json:20755) "CoA: no owner, no catalogue rows"
- Problem closed at the end of this group: Cost lines exist for only 5 scenarios (~/Buildo-scratch/plan-gen/out/finalplan.json:20761) "Cost lines exist for only 5 scenarios"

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
- Spec 88 parcel cost model: origin:docs/specs/01-pipeline/88_parcel_cost_model.md (cost lines)
- optimize-6c DECISIONS-6c.md: ~/Buildo-scratch/lanes-20261117/optimize-6c/DECISIONS-6c.md (6c sitting)
- owner-inputs REPORT.md: ~/Buildo-scratch/lanes-20261117/owner-inputs/REPORT.md (owner input design)
- req-rulings/CHANGES.md (report element rulings after the brief): ~/Buildo-scratch/lanes-20261117/req-rulings/CHANGES.md (later rulings win over the brief)
- Semi Lot Check: https://claude.ai/artifact/Qkv5RrKC9yCPHD2oWa1ZKV (semi question page)

### Rulings
- Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- Launch means users on the live customer report, not tester preview (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:568) "LAUNCH = users on the live report"
- McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- Colour ruling D-1 (2026-11-14): the built report must look like the Daylight B mock; this is a colour ruling, not a whole-layout approval (~/Buildo-scratch/mcfrontend/MF-83/plan.md:219) "the built report must look like the Daylight B mock"
- Earlier approval: dark mock v21 (2026-11-10); superseded for colour, summary, gallery, lot views and See details sheets by the later theme and rulings (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:866) "2026-11-10 mock v21: APPROVED (operator, verbatim)"
- Theme ruled: Daylight B (light) with the summary at the top (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1094) "RULING: report theme = B Daylight model (with the options-at-a-glance summary)"
- Report base confirmed by the operator: the published Report Theme B · Daylight model + the later rulings (CHANGES.md); identity of the published page vs pub/B.html being checked (REPORT-DELTA) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:665) "I have the artifact Report Theme b - Daylight  model"
- Increment 6 list approved, 6c items included (2026-11-17) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:623) "APPROVED: all 59 increment 6 recommendations as resolved"
- MB-90 cost-rate sub-points R-1..R-4 are not in the plan now (2026-11-17) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:637) "LATER, no sitting now"
- Open question 9 (ONE-SITTING.md): Increment 6c groups 1-7 and call-out A: approve all seven group lines, with the 6c notes joining the push-6 records comm (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:19) "Increment 6c groups 1-7 and call-out A: approve all seven group lines, with the 6c notes joining the push-6 records comm"
- Open question 10 (ONE-SITTING.md): O-15 (e) (6c.4): is the keyed Drive set a candidate pool for the proof draw? (i) yes, with the three held map commits' l (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:20) "O-15 (e) (6c.4): is the keyed Drive set a candidate pool for the proof draw? (i) yes, with the three held map commits' l"
- Open question 11 (ONE-SITTING.md): Refresh lines (6c.23, 6c.24, 6c.26): six rows get status wording (MF-86, MF-66, MB-109, MF-87, MF-69, MB-74 read LATER w (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:21) "Refresh lines (6c.23, 6c.24, 6c.26): six rows get status wording (MF-86, MF-66, MB-109, MF-87, MF-69, MB-74 read LATER w"
- Open question 1 (ONE-SITTING.md): AL.9 (new, integration pass): fix the one rehearsal-script defect (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:11) "AL.9 (new, integration pass): fix the one rehearsal-script defect"

### Storage set-up
- McStorage policy v2: a lot's numbers (main page and See details) are computed on first open from the search page (behind the 35 s loading screen), on track, or on owner input; stored with the stamp (Layer 2 table_version, evaluator_version, settings sha); a stale record is never served and is recomputed; no record for unopened lots; no all-lot fill (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:704; ~/Buildo-scratch/lanes-20261117/storage-policy/McSTORAGE-POLICY-v2.md) "undefined"
- Renovation rows exist only where the owner has entered the house (ST-4); on entry they are computed and stored with the stamp for that lot; no screen covers it, the card shows "updating" (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:112) "undefined"
- ST-4 AMENDED (owner input is the third trigger, stored with stamp) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:105) "undefined"
- ST-5 AMENDED 2026-11-18 (store on first open; prior text kept, superseded where it conflicts) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:126) "undefined"

### Register rulings of this group (operator words)
- RR-0012 2026-11-15: Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- RR-0014 undated: McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- RR-0137 2026-11-18: For increments 1b-10: all tasks present to fulfil each increment's objectives and deliverables (rulings most relevant, McStorage policy, compliance, project objectives; ensure relevancy); tasks optimised holistically, then within each increment, updated in the plan (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:729) "ensure all tasks are present to fufill the increments objectives and deliverables"
- RR-0144 2026-11-18: Stored lot records are purged after 90 days unopened (operator answer PRG-1 a); tracked lots are never purged while tracked (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "PRG-1 a (purge after 90 days unopened)"
- RR-0145 2026-11-18: Tracked lots are refreshed in the background when the stamp moves (operator answer TRK-1 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "TRK-1 a (background refresh of tracked lots when the stamp moves)"
- RR-0154 2026-11-18: When a task completes the next ready task starts at once; a task blocked on an operator question goes to the answer page and work moves to the next unblocked task; nothing waits idle. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:754) "it should pull the next task as something completes or move to the next task if a question remains"
- RR-0162 2026-11-18: AL.9 (rehearsal-script fix) moves from After-launch into 6c, right after push 6 and before the first rehearsal (6c.9) (ONE-1 y) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "ONE-1 "y""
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
- RR-0219 2026-11-19: Backlog-home plan v8 is authorized (PLAN LOCKED): loader + three gates + Backlog's browser; D1-D5, D7-D10 as recommended; every relevant spec note lands; every imported task carries all available information; the 1·A tasks are updated or removed against the plan through the panel. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:871) "approved. ensure that all the relevant specs are updated and all the increment tasks with all the new information that can be given to the tasks"

### Compliance codes in use
- PAN: Panel lenses on every plan item: compliance, grounding, reality, options, regression, integration, surrounding work, then final check (~/Buildo-scratch/panel-tools/PROTOCOL.md:9)
- FIVE: Five principles: standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3)
- SC: Simplicity guard: a task is added only if it fills one of the nine slice parts or one supporting function, with a source (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:25)
- STAT: One status line per row, replaced in the same commit as the work (Spec 137 rules 1 and 3) (origin:docs/specs/00-architecture/137_mcqueue.md:45)
- DN: A ruling enters its row as a verbatim dated note, prior text kept (M-246; Spec 137 rule 10) (origin:docs/specs/00-architecture/137_mcqueue.md:109)
- REN: Relay check: a claim that nothing covers it is checked by a grep of the full record and the search is quoted (~/Buildo-scratch/panel-tools/PROTOCOL.md:48)
- MCP: McProof: scope and answer key first, hand-derived from the by-law text; disputed items walked one at a time (Spec 08 11.8 MCINC-1) (origin:docs/specs/00-architecture/08_agents.md:486)
- DDV: Data-driven validation: test readings against permits, CoA and past research before asking the operator (operator 2026-10-31) (~/.claude/projects/-Users-brettpreston-macmini/memory/data-driven-bylaw-validation.md:3)
- FIT: Design-fit gate: every stored or built value maps to a designed McFrontend element or a named supporting function; every designed number bound, served, populated (~/Buildo-scratch/panel-tools/PROTOCOL.md:25)
- STO: McStorage rulings ST-1..ST-8: headline record per (parcel, option); detail on demand; long form for bounded cohorts only (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:130)
- BYL: McBylaws process: by-law step conversion; queue row first; no code names a zone, scenario or regulation id (M-61) (origin:.cursor/MCBYLAWS-QUEUE.md:100)
- BLD: Build on the tip: red tests first, then code, through the real hooks (MCINC-4) (origin:docs/specs/00-architecture/08_agents.md:490)
- HS: Hooks plus the full suite on the current origin tip before anything is called ready (MCINC-4) (origin:docs/specs/00-architecture/08_agents.md:490)
- RH: Rehearse every DB job on the local test stack, with the real hooks, before the go (MCINC-7; Spec 137 rule 9) (origin:docs/specs/00-architecture/08_agents.md:495)
- GO: Operator-typed GO on dev, one DB job at a time (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:84)
- ID: Claim every MF, FE, MB, migration, prereg round, D and M number in the ID ledger before use (MCINC-8) (origin:docs/specs/00-architecture/08_agents.md:496)
- AV3: McDonald's Airtight V3: the step standard (Spec 122/124/132 path); no exception paths; calcs as data, switches, tests first (origin:docs/specs/01-pipeline/124_step_standard_policy.md:250)
- RDG: Every reading we made ourselves carries a confidence and an evidence pointer (M-481) (origin:docs/specs/01-pipeline/69a_mcbylaw_register.md:624)
- PUSH: Pushes are the operator only: own terminal y, one y and one suite per push; one push per landing set (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:83)
- MAP: McIncrement impact map measured on the current origin tip (MCINC-2) and one decision list (MCINC-3) (origin:docs/specs/00-architecture/08_agents.md:487)

### Documents
- Requirements: backlog/docs/increments/doc-9 - Increment-6c-requirements.md
- McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-9 - Increment-6c-requirements.md#L15) and docs/reports/plan-import/raw/2026-11-19/elements-by-inc.json#6c
- McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md#L113-L113 and docs/reports/plan-import/raw/2026-11-19/storage-by-group.json#6c

## Document sections
Cap: 120 KB in total, 12 KB per block (document blocks below; an omitted block costs its notice against the total); a block that would pass the total is listed as omitted. Sections named in a link (#L<n>-<m> or a section title) are read; with none named, the first 12 KB.

### backlog/docs/increments/doc-9 - Increment-6c-requirements.md lines 1-21 of 21
~~~
---
id: doc-9
title: Increment 6c requirements
type: specification
created_date: '2026-11-19T04:56:00Z'
updated_date: '2026-11-19T04:56:00Z'
---
# Increment 6c requirements

Source: elements-by-inc.json, built.json (as of origin 154e7b13f), matrix-verified.json, current.json of the snapshot docs/reports/plan-import/raw/2026-11-19.

## Scenario
Owner inputs (cross-references: each element is shown in full under its own group; its owner-input task is in this group, 6c.6 and 6c.7)

## Elements
| id | element | where | status | deliverers | built |
|---|---|---|---|---|---|
| H0 | Cross-reference: Add lot size sheet (page, every scenario) | main | AVAILABLE, NOT-BUILT | 1.3 6c.7 6c.6 1.1 |  |
| C2 | Cross-reference: After-entry line (replaces C1 once a lot size is entered) (page, every scenario) | main | USER-INPUT | 6c.7 6c.6 |  |
| R+24 | Cross-reference: Existing-house input on the renovation cards | main | ruled after the brief | R6-CARD 6c.7 MF-19 |  |
| R+25 | Cross-reference: Owner question "lawfully existing" on the renovation card; unanswered = relief applies with disclosure | main | ruled after the brief | R6-CARD 6c.7 |  |
~~~
(read the rest at backlog/docs/increments/doc-9 - Increment-6c-requirements.md)

### Requirements: backlog/docs/increments/doc-9 - Increment-6c-requirements.md (not readable: ENOENT; read it at Requirements: backlog/docs/increments/doc-9 - Increment-6c-requirements.md)

### McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-9 - Increment-6c-requirements.md (not readable: ENOENT; read it at McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-9 - Increment-6c-requirements.md)

### McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md (not readable: ENOENT; read it at McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md)

## Decisions naming this task
- RR-0477 phone test now; batching rule adopted (names RR-0477) — "batch items that touch the same files or the same kind of file and need no database step. Keep anything with a database step or its own operator question on its own card." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2496)
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards (names RR-0544) — "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809)
- RR-0762 task-506 three review parts and Not yet available on Options 4 to 8; task-498 the cut, the wide push check and the fold rules; the count card cut from task-130 (names RR-0762) — "D1 yes, D2 yes Task 498 D1 yes D2 wide D3 a) yes b) No D4 a) yes b) yes Task 130 yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3969)

## Prior reviews and lane reports
### task-191 (this task)
- (none)
### task-97 (dependency)
- docs/reports/reviews/task-97/FINDINGS-PLAN.md
- docs/reports/reviews/task-97/FOLD-CHECK.md
- docs/reports/reviews/task-97/GROUNDER-PLAN.md
- docs/reports/reviews/task-97/TRIAGE-PLAN.md
- docs/reports/reviews/task-97/seat-integration-1.md
- docs/reports/reviews/task-97/seat-reality-check-1.md
- docs/reports/reviews/task-97/seat-regression-1.md
- docs/reports/lanes/2026-12-08/mcrecords79/REPORT.md (lane report naming task-97)
- docs/reports/lanes/2026-12-09/mcphone532/REPORT.md (lane report naming task-97)
- docs/reports/lanes/2026-12-09/mcrecords534/REPORT.md (lane report naming task-97)
- docs/reports/lanes/2026-12-09/mcreport535/REPORT.md (lane report naming task-97)

## Dependencies
- task-97 6c.6 INC-6c owner inputs and one-lot re-evaluation · status: RUNNING
  final summary: (none yet)
