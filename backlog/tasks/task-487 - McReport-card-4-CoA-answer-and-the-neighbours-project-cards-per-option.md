---
id: TASK-487
title: 'McReport card 4: CoA answer and the neighbours'' project cards, per option'
status: BUILT
assignee:
  - '@lane-mcreport487'
created_date: '2026-12-01T14:40:00Z'
updated_date: '2026-12-22T15:01:00Z'
labels:
  - McFrontend
milestone: m-3
dependencies: []
references:
  - >-
    decision:RR-0646 RR-0652 RR-0653 RR-0654 RR-0655 RR-0656 RR-0657
    ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md
  - docs/reports/reviews/task-487/GROUNDER-PLAN.md
  - docs/reports/reviews/task-487/TRIAGE-PLAN.md
  - docs/reports/reviews/task-487/seat-integration-1.md
  - docs/reports/reviews/task-487/seat-reality-check-1.md
  - docs/reports/reviews/task-487/seat-regression-1.md
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:step-132 docs/specs/01-pipeline/132_step_standard_handbook.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
  - >-
    compliance:ms-1 backlog/milestones/m-3 -
    increment-1·d-detached-house-+-shared-report-page-.md
  - docs/reports/lanes/2026-12-02/mcreport487/REPORT.md
  - docs/reports/lanes/2026-12-02/mcreport487/GROUNDER.md
  - docs/reports/lanes/2026-12-02/mcreport487/TRIAGE.md
type: build
ordinal: 181210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings: the build-bigger CoA answer and Did the neighbours build bigger, per option (Spec 126 items 9, 12, 13; operator 2026-11-11), with real project cards. A query takes one lot and one option and returns the decided CoA applications within that option's reach; the counts come from the same rows as the cards. Ruled: decided applications only (RR-0655 item 1); the variance asked and allowed line is shown when a notice variance is stored and left off when not (RR-0655 item 2); the floor-area line is shown only when a City permit is linked (RR-0657); the reaches 400, 400, 750 and 1,000 m are a starting point, not final (RR-0654); a one-lot pilot goes ahead before MB-94 e (RR-0654); Option 7 gets the same approach, scoped to applications that expand the envelope (RR-0656 item 3). The reach settings are a DB job (operator's typed GO). Joins: task-188, task-189, task-124, task-218, task-219 (the card rows fold into 219), task-263.

Approach ruled by the operator (RR-0653, RR-0656, verbatim: "Build the shell of the report and then move along option to option to make it operational"; "I like this approach - take on the shell and then we move through by option"). One larger card (RR-0544); the existing tasks named below JOIN this card and their text that contradicts later rulings is corrected as they join. The card opens with a field table: value drawn -> table.column or building_type/field_id -> stored, or missing and why (RR-0646: "the report should be a schema and match to the existing database fields"). A value with no stored field shows not yet available, never a sample number. The approved design is the round 4 report mock (RR-0634 frozen; filled from dev for lot 173273 at ~/Buildo-scratch/lanes-20261201/BL-REPORTFILL/B-filled.html, FILL-REPORT.md). Draft card list and field tables (read-only drafter, not re-checked): ~/Buildo-scratch/lanes-20261201/REPORT-CARDS/CARD-LIST-draft1.md; research: RESEARCH-engine-fields.md and RESEARCH-neighbours-coa.md in the same folder. Rulings file: ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md.
Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-110-1.json, src/lib/report-projection/neighbours.ts, src/tests/report-neighbours.logic.test.ts, src/tests/property/report-neighbours.property.test.ts, migrations/338_nearby_coa_reach_settings.sql, scripts/seeds/logic_variables.json, scripts/generate-logic-variable-groups.mjs, src/features/admin-controls/generated/logic-variable-groups.json, src/features/admin-controls/generated/logic-variable-effect.json, docs/reference/logic-variables-registry.md, src/tests/migration-338-nearby-coa-reach.infra.test.ts, src/tests/db/nearby-coa-reach-settings.db.test.ts, src/tests/logic-var-admin-declarations.logic.test.ts, src/tests/logic-vars-registry.infra.test.ts, src/tests/control-panel.logic.test.ts, docs/reference/maxbld-report-field-inventory.md, docs/reference/maxbld-report-field-inventory.json
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 For one lot and one option the page shows decided applications within the reach, and the summary counts equal the cards
- [ ] #2 A line with no stored source is left off, never estimated
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [x] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [x] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [x] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [x] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [x] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [x] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [ ] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [x] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [ ] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
PLAN REVIEW ROUND 1 FOLDS (2026-12-01 night; these override the READ FIRST block and the body where they differ; each fold names the text it makes void). Ruled by the separate plan grounder Alder-Rule-N6 (docs/reports/reviews/task-487/GROUNDER-PLAN.md): 66 findings, 37 confirmed, 29 rejected.
WHAT THIS LANE BUILDS NOW (F14): A0, A1 and A2a only. A2b and A3 wait for the operator's answers to Questions 1 to 4 below.
ORCHESTRATOR'S LAUNCH NOTES (the orchestrator's instructions, not the grounder's rulings; they only settle which text a builder follows where the folds and the older text below leave it open; fold check round 1 items 4a to 4f):
N1. The lane stops after A2a, runs the station on that tip, and reports. It touches no A2b or A3 path until the orchestrator says the operator has answered. The Files line is unchanged.
N2. A2a's tests build their planted rows inline in the test files. src/tests/factories.ts is not touched by this lane now; the createNeighbourRow factory of F12 waits until that path joins the Files line.
N3. The queue line of F9 (one dated line under MB-94 (d) naming migration 338) is the orchestrator's board commit and is needed only before A3, because there is no migration 338 until A3. A0, A1 and A2a need no queue line. F9's words "Before launch" and "goes in ... A0", and section 9 item 2 "Nothing else before launch", are read this way: the lane's A0 writes no queue file.
N4. A2a exports no key-name constants. The A2 body line "It exports the seven key names as constants" is void for A2a: the seven key-name constants, the bounds constants of F11, neighbourSettings and test (e) are A2b (F18); test (i), which compares the key names and bounds with the seed rows, lands in A3 with the migration and the seed, as section 6 and the Cut notes say (red on A2b, green with A3). A2a is selectNeighbours with tests (a) to (d), (f) to (h), (j), (k), the property test and the F15 superset test. Where F10 says "A2 then A3" it means A2b then A3.
N5. Section 5's "The station runs after A3", section 8, section 9 items 3 and 4, and section 11's bullet on the A2/A3 order apply only once A3 is released; for this lane's build now the station runs after A2a (N1).
N6. The list at the bottom headed "Open questions (each default is built meanwhile)" is the body's own list and is numbered apart from Questions 1 to 5 above: its item 1 (the since date) is Question 2 above, and its items 2 to 4 are Phase B questions. Its words "each default is built meanwhile" are void: nothing that depends on an open question is built now (F4, F14).
N7. The body's A0 bullets about the notes on tasks 218, 219, 124, 188, 189, 263 and 142, the archiving of draft-12 and the counts line are void for the lane, as READ FIRST says: the orchestrator makes those board records. The lane's A0 is its own card's note only (with F1's field table, F2's dated note and F5's rewording).
Open for the operator (the grounder's questions; each recommended yes; none is decided): Question 1: Option 7's neighbours are residential applications carrying the addition tag, mixed ones included, not project type Addition alone. Question 2: the since date stored as a number, 0 for all years, and cards_max bounds 1 to 10. Question 3: rows tagged secondary-suite are left out of houseplex. Question 4: a decision reading Not Approved or Disapproved counts as refused. Question 5: the summary count covers every decided row in reach while the strip shows the newest 5, so acceptance 1 means the same row set, not equal numbers.
F1 (voids Cut notes: "Dropped: v1 history, the field table, the existing-pieces proof, the walk, the Phase B tests. All stay in v2."; goes in A0 and the Cut notes): "A0's note on the card's own file carries the field table from PLAN-487-v2, each value mapped to table.column or building_type/field_id and stored, or missing with its reason, prior text kept; the existing-pieces proof and the walk stay in v2 for Phase B."
F2 (voids the reading of AC #1 as equal numbers; goes at section 6 under test (b) and in the A0 card note): "Counts are taken over all kept rows in reach and the cards are the newest cardsMax of those same rows, so a count can exceed the cards (the mock's sample answer reads 12 beside a strip of at most 5); the card gets a dated note that AC #1 means the same row set, pending Question 5, and test (b) stays as written."
F3 (goes in the task block): "Estimate (GUESS, not measured): Phase A is two sessions, the first for A0, A1 and A2a, the second for A2b and A3 after the operator's answers."
F4 (voids A3: "nearby_coa_since_date 0 (all years; Open question 1 default)" and section 9 item 1: "The default is built meanwhile; Phase A is not held."; goes in A3 and section 9): "Row nearby_coa_since_date waits for the operator's answer to Question 2: until it comes, no seed or migration text for that key is committed and A3 holds; selectNeighbours takes since as an ISO date or null so A2a does not depend on the stored form. If he answers yes, the seed min is 0 and max 99991231, neighbourSettings is the only real-date check, and it takes today as an argument and returns bad for a since date after it."
F5 (voids section 2 reading that RR-0656 gives Option 7 its own reach key; goes in section 2, the A3 trailer, the migration header and the A0 note): "The fifth key, its 400 and cards_max 5 rest on ASK 3 as put to him (PLAN-487-v1 Q2: the seven settings, renovation at 400 m under Q5, cards_max 5, reach bounds 50 to 3,000 m), not on RR-0656; cards_max and the since-date rule are planner bounds, not ruled (cards_max 1 to 10); items 4 and 5 map to the reach and pilot as the orchestrator's reading (MD:3345), so the card's word Ruled is reworded in A0. The migration header cites S126 item 12 plus the dated note owed, which adds the fifth key, cards_max and the since form; that note is on the Phase B list and lands before the operator's typed GO for Job 1."
F6 (voids section 4 row: "renovation_expand: project_type Addition (v1 Q5)"; goes in section 4): "Option 7's family is passed as data, and the planner default is scope_tags holding addition with coa_type_class residential, not project_type Addition alone (Question 1); A2 tests plant that family as data and pin neither choice."
F7 (goes in section 4 and section 6): "The houseplex family also excludes rows tagged secondary-suite (Question 3), and a new test (k) plants a secondary-suite row with structure_type 2 Unit - Detached that counts under secondary_suite only."
F8 (goes in A2): "The approved and refused patterns are matched case-insensitively and passed as data exactly as S126 item 12 words them; the module adds no negation guard, so a Not Approved row would class approved, until the operator answers Question 4."
F9 (voids section 1 claim "It touches no file held by tasks 484, 486, 476 or 481" as it stands for the queue; goes in section 3 and A0): "Before launch the orchestrator lands one dated line under MB-94 (d) in .cursor/MCBYLAWS-QUEUE.md naming migration 338, as its own board commit in a different hunk from lane mcreport486's lines 27 and 1027, so the Phase A push check passes; Phase A's Files line gains no queue path and the lane edits no file held by tasks 484, 486, 476 or 481."
F10 (voids section 7: "If #53 refuses the key names in code before they are in the seed: swap A2 and A3."; goes in A3 and section 7): "In A3 every seed row carries admin.group MaxBLD Report, min, max and a description equal to the migration's, and the 7 keys are added in the generator list in order and appear in logic-variable-groups.json in that order; section 7's swap line is deleted because A2 then A3 is the only order that passes #53."
F11 (goes in A2, with test (i)): "Bounds are exported constants in neighbours.ts that mirror the seed min and max, the REPORT_CHECK_BOUNDS form, pinned equal by test (i), so no policy literal hides in the module."
F12 (goes in section 5, before ready): "Pre-ready also runs the sql lint script on migration 338, and a createNeighbourRow factory goes in src/tests/factories.ts, whose path joins the Files line once no lane is found to hold it."
F13 (goes in A2 and section 6 as test (j)): "selectNeighbours also takes each family's reach_m and each row's distance_m: a missing or non-finite reach returns bad for that family and a row beyond reach is dropped; the order key is decision_date newest, then hearing_date, then application_number, nulls last, used for ordering only and never to decide a row; zero kept rows returns counts 0 and no cards, never NYA (test j); test (g) is a defensive guard because application_number is unique, not a model of re-hearings."
F14 (replaces section 5's single Phase A order; goes in section 5 and section 9): "Phase A runs in two parts: A0, A1 and A2a (selectNeighbours and its tests, rules passed as data) launch now; A2b (neighbourSettings) and A3 (migration, seed, generator, registry, control-panel and migration tests, DB test, job files) wait for the operator's answers to Questions 1 to 4 and the queue line in F9."
F15 (goes in A2 beside F8; voids nothing, adds): "The two definitions of decided are deliberately different, the report's citywide count uses (approv|refus) and the neighbours count uses S126 item 12's patterns, and a test pins S126's approved pattern as a superset of the report's decided pattern in src/lib/parcels/what-we-checked.ts, which neighbours.ts does not import."
F16 (goes in A2): "neighbours.ts imports nothing from admin, auth, usage or entitlement paths and writes no capitalised INSERT, UPDATE, DELETE or TRUNCATE even in a comment, because test T6 in customer-report-read.logic.test.ts scans every file of src/lib/report-projection."
F17 (goes in A3; voids the unqualified A3 words in the 336 form for the value column): "In A3 the number rows insert NULL for variable_value_json, the 306 and 312 form, and keep 336's header, ON CONFLICT DO NOTHING and comment-only DOWN."
F18 (goes in F14 and A3; refines F4 and F10): "The seven key-name constants ride in A2b, so A3 lands only after A2b, because the consumers scan counts migration 338 as a reader and only gate #53 on non-test source catches an unread seed key."
Outcome of plan review round 1: 32 folded, 5 pile.
plan-compliance-inc-1#2 MED folded A0's note on the car
plan-compliance-inc-1#3 MED folded the cards are the ne
plan-compliance-ms-1#1 MED folded A0's note on the car
plan-compliance-ms-1#3 MED folded the cards are the ne
plan-compliance-plan-protocol#3 MED folded A0's note on the car
plan-compliance-plan-protocol#6 MED folded the cards are the ne
plan-compliance-step-132#1 MED folded A0's note on the car
plan-compliance-step-132#2 MED folded Row nearby_coa_since
plan-compliance-step-132#3 MED folded the cards are the ne
plan-error-paths#1 MED folded a missing or non-fin
integration#1 HIGH folded lands one dated line
integration#2 MED folded every seed row carri
reality-check#1 HIGH folded the planner default 
reality-check#2 MED folded rest on ASK 3 as put
reality-check#3 MED folded Row nearby_coa_since
reality-check#5 MED folded The houseplex family
reality-check#6 MED folded the module adds no n

READ FIRST (2026-12-01 night): this is plan v3, the same decisions and build as v2, cut so the plan review fits the tool's size bound (the size setting was not raised). Phase A is planned in full and is what this lane builds now. Phase B is an outline: it gets its own plan text and its own plan review round on this card before any Phase B commit. The full v2 text stays at ~/Buildo-scratch/lanes-20261201/mcreport487/PLAN-487-v2.md. Id MF-110 is claimed for this card; lane name mcreport487.
One change to commit A0: the notes on the OTHER cards (tasks 218, 219, 124, 188, 189, 263, 142) and the archiving of draft-12 are board records, so the ORCHESTRATOR makes them on the board through the backlog CLI before launch, not the lane; the lane's A0 is only its own card's note. So no other card's file is on the Files line, which holds plain repo paths only:
Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-110-1.json, src/lib/report-projection/neighbours.ts, src/tests/report-neighbours.logic.test.ts, src/tests/property/report-neighbours.property.test.ts, migrations/338_nearby_coa_reach_settings.sql, scripts/seeds/logic_variables.json, scripts/generate-logic-variable-groups.mjs, src/features/admin-controls/generated/logic-variable-groups.json, src/features/admin-controls/generated/logic-variable-effect.json, docs/reference/logic-variables-registry.md, src/tests/migration-338-nearby-coa-reach.infra.test.ts, src/tests/db/nearby-coa-reach-settings.db.test.ts, src/tests/logic-var-admin-declarations.logic.test.ts, src/tests/logic-vars-registry.infra.test.ts, src/tests/control-panel.logic.test.ts
The lane runs no database. Migration 338 is written, not applied; Job 1 is rehearsed by the orchestrator on the test stack and run on dev only on the operator's own typed GO. Lane practices (RR-0679): only the lane writes this card's file after launch; the orchestrator starts the grounder when the review inputs are committed; commit at a boundary, write NEXT.md early, run the station after each large commit.

# PLAN-487-v3

PLAN: task-487, McReport card 4: the CoA answer and the neighbours' project cards, per option. Queue id MF-110 (claimed: ~/Buildo-scratch/ids/MF-110/owner).

v3 is v2 cut to fit the plan review. Same decisions, same build. Phase A is planned in full. Phase B is an outline. The full v2 text (82,495 characters) stays at ~/Buildo-scratch/lanes-20261201/mcreport487/PLAN-487-v2.md as the starting draft for the Phase B plan.

Planned read-only in /Users/brettpreston_macmini/Buildo-wt-board. Board and origin: 738e5145c. Lane tips: task-484 wf2/mcreport484 2d479ff88; task-486 wf2/mcreport486 a3521ff67; task-476 wf2/mcauth476 4d0614d30; task-481's Files lines are on its card at the board (lines 24, 49). I wrote nothing and ran nothing. Every file:line below was re-read at 738e5145c.

Short names: MD = ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md; QB = .cursor/MCBYLAWS-QUEUE.md; S126 = docs/specs/02-web-admin/126_maxbld_surface_standard.md; S135 = docs/specs/02-web-admin/135_mcfrontend_decisions_register.md; PP = mcbylaws/protected-paths.json; NYA = the ruled pending text "Not yet available".

Settled overlaps (as v2): draft-12 is the duplicate of this card's migration, so it joins as migration 338 and is archived in A0; task-188 and task-189 do not join (v1 Q9 default, approved by RR-0667 "DEFAULTS APPROVED") and keep the build-bigger field, which shows NYA.

## 1. Phase A in short

Phase A builds the reach settings and the pure neighbour selection: one settings migration (338, seven logic_variables rows), the same rows in the seed, the admin group list, and one pure module that classes, counts and picks neighbour CoA rows from given input. It adds no SQL in src, no table, step, route or component, and no frontend path. It touches no file held by tasks 484, 486, 476 or 481. It runs under the existing QB row MB-94 part (d), "The reach settings migration (operator DB job) and the server count (EI-D5)" (QB:698; row :688, status :689). The lane runs no database.

Why only this much: any SQL text in src regenerates scripts/steps/_schema/src-sql-ledger.json (src-sql-ledger.mjs --check at .husky/pre-commit:23), which task-484 holds. So the reads, the formatting, the source and every report file wait for Phase B.

## 2. Rulings Phase A rests on (verbatim)

- RR-0667 (MD:3417-3418): "ASK 1 approved.  ASK 2 : Approved - ensure we an existing component - if this is what is planned as opposed to creating one as per our policy ASK 3 Approved. DEFAULTS APPROVED". ASK 3 is the seven settings (~/Buildo-scratch/lanes-20261201/mcreport487/OPERATOR-ANSWERS.md: "Q2 settings: \"ASK 3 Approved.\""). "DEFAULTS APPROVED" covers v1 Q3 to Q10, including Q9. The rest of the line is about task-481.
- RR-0666 (MD:3413-3414): "Approved - 9 sessions is absurd to close a task approved 1. Which check gives way. Recommendation (UNVERIFIED): the loop check accepts a pre-registration commit that also holds the card's own task file, and nothing else." Built by task-488: soleOrWithOwnTaskFile (scripts/analysis/mcbylaws-loop/loop-task-file.mjs:28).
- RR-0655 (MD:3347-3348): "1 decided only 2. Add it? if we have it".
- RR-0657 (MD:3355-3356): "yes leave off - Floor area on a neighbour's card when no City permit is linked ...".
- RR-0656 (MD:3351-3352): "3. yes - here were are referring to expanding the envelope for the renovation scenario - still need the same COA approach as the other options ... the most pertenient is expanding the envelope." Hence Option 7's own reach key.
- RR-0654 (MD:3343-3344): "COa decisions - 1 yes 2. No 3. yes 4. Not necessarily, we need to investigate more - but it a good starting point to get it working 5. yes". Mapping items 4 and 5 to the reach and the pilot is the orchestrator's reading (MD:3345), not his words.
- RR-0646 (MD:3299-3300): "the report should be a schema and match to the existing database fields. I'm unclear when you talk about compute happening elsewhere to do a calculation.  I want a match with the existing database tables".
- RR-0652 (MD:3335-3336): "COA - No stored link for this scenario - what is the plan to capture these fields - scenario specific cases. ..."
- RR-0653 (MD:3339-3340): "Build the shell of the report and then move along option to option to make it operational."
- RR-0634 (MD:3242-3243): "After these changes to the reprot  - and we confirm the exact renovation scenario - that increment is complete - then we can build and leave any chages until the after its built".
- Operator 2026-11-10 (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:655-661): "1. 5 2. let's not do the link yet - also how should they be presented mini cards?" and "... With five projects this may take up too much space swieable sideways will work better." So the newest 5 (nearby_coa_cards_max 5), no cost.

Phase B rulings, by id only: RR-0664, RR-0668, RR-0672, RR-0681, RR-0632 (reading only), RR-0679 (lane practice).

## 3. Rules and facts Phase A relies on (board 738e5145c)

Design rules:
- S126 item 12 (:1189-1196): `nearby_coa_reach_m_detached` 400, `_secondary_suite` 400, `_rear_suite` 750, `_houseplex` 1000, `nearby_coa_since_date` NULL (all years), group "MaxBLD Report", "seeded by one settings migration (an operator DB job)". "The reach, and any date window, is always printed. \"Decided\" is keyed on the classified decision text only (approved: `approv|conditional|condition|modified`; refused: `refus`), never on `decision_date`. Counts are server counts (FE-05)."
- S126 item 9 (:1184): summary and cards "use the same per-scenario set"; the secondary-suite house is found by the `scope_tags` pattern, "moved out of the detached set".
- S126 §0b item 1 (:72): "No McFrontend work starts without its row in `.cursor/MCFRONTEND-QUEUE.md`". Phase A does no McFrontend work; its row is QB MB-94 (d).
- Spec 137 Rule 9 (docs/specs/00-architecture/137_mcqueue.md:122): "The DB writer is ONE lane, runs on an operator go, and holds the DB lock. Every DB job is rehearsed on the local test stack first".
- migrations/336_maxbld_plan_display_prices.sql:9-10: "Idempotent: ON CONFLICT (variable_key) DO NOTHING." and "WRITTEN, NOT APPLIED here: the orchestrator's DB job rehearses it on the test stack with the real hooks, then the operator's typed GO on dev."

Gate facts:
- PP "protected" (:35-45) holds scripts/seeds/logic_variables.json and scripts/analysis/bylaw-validation/coa-expected/**. PP "layer23" (:4-10) holds scripts/analysis/bylaw-validation/**. PP "frontend" (:20-31) holds no Phase A path.
- A layer23 commit needs a McBylaws-Task trailer and a prereg, except "a sole-parsed-prereg commit with no cite" (scripts/analysis/mcbylaws/cite-arms.mjs:103-110, :186). The panel record is needed only for frontend paths (scripts/analysis/mcbylaws/panel.mjs:72-75); the sole prereg is exempt (panel.mjs:7, :103).
- soleOrWithOwnTaskFile allows the prereg plus one other file: the backlog/tasks file of the `Task: task-N` trailer (loop-task-file.mjs:28-38). So A1 must carry `Task: task-487`.
- S135 at the board: FE-05 :27, FE-06 :28, FE-18 :40, FE-31 :53, FE-34 :56, FE-41 :63, FE-42 :64 are RULED. FE-39 :61 is OWED: not in rules[] and named by no message (cite-arms.mjs:160-167, FAIL:C:not-ruled, FAIL:C:owed).
- The policy check flags an ADDED non-test file under the component globs and any binding-sources change (scripts/analysis/policy-checks/chk3-nothing-new.mjs:3-7; docs/reports/policy/policy-config.json:3-8). Phase A does neither.
- Rule-list rows (scripts/analysis/rule-lists.json): queue-records :161-162; step-pipeline :90-91; storage :136-137; ui-app :110-111; reference-docs :199-200; panel-records :205-206; tests :235-236. No Phase A path needs the red-evidence row that only lane mcreport486 holds.
- Phase A paths against the Files lines (task-484 line 51 at 2d479ff88; task-486 lines 48, 516 at a3521ff67; task-476 lines 47, 399 at 4d0614d30; task-481 lines 24, 49 at the board): 0 hits, including task-124/142/188/189/218/219/263 and draft-12.

Settings facts:
- No nearby_coa_reach key exists (grep of src, scripts, migrations, mobile: 0 hits).
- Seed kinds are closed: 1092 number, 1 string, 4 list (scripts/seeds/logic_variables.json); the one string has an enum (:9702-9705). Free-text settings live only in src/lib/admin/text-settings.json, group "MaxBLD Stripe" (:3; src/lib/admin/control-panel.ts:183). So a NULL date has no clean home: Open question 1.
- .husky/pre-commit:28-29 runs generate-logic-variable-groups.mjs --check and generate-logic-vars-docs.mjs --check. The "MaxBLD Report" keys are data at scripts/generate-logic-variable-groups.mjs:1299-1304. src/tests/control-panel.logic.test.ts:238-241 lists them.
- Variable-effect (#53; scripts/analysis/gates/variable-effect.mjs:4-18): every seed key must be read by live code or badged; "A read is a whole-word occurrence of the key" in non-test source. Badge file: src/features/admin-controls/generated/logic-variable-effect.json.
- settings_sha hashes the catalogue's own settings only (src/lib/report-projection/settings-sha.ts:5-16): no stored record goes stale.
- Precedents: REPORT_CHECK_KEYS and readReportCheckPace (src/lib/parcels/report-check-pace.ts:13, :24) return `{ bad: string[] }` on a missing or out-of-bounds key; pinnedSetting (src/lib/report-projection/pinned-settings.ts:9).
- The DB-job form: ~/Buildo-scratch/dbjobs/_gen/j336.zsh (JOB and GO_WANT :2, NEED_APPLIED :6, DBTESTS :32) with restore336.sql; job folder ~/Buildo-scratch/dbjobs/MF86-336 (rehearse.zsh, REHEARSAL.pass, RUN.md). DB test form: src/tests/db/text-settings.db.test.ts.
- task-142 (WAITS) is "7.2 Rehearse J3: MB-94(d) reach settings". draft-12 (Draft) is "7.2a Write the MB-94(d) reach settings migration". task-218 (:19) and task-219 (:18) list DRAFT-12 as a dependency.
- The card's Joins sentence today: "Joins: task-188, task-189, task-124, task-218, task-219 (the card rows fold into 219), task-263."

Data facts the module's inputs mirror:
- coa_applications (src/lib/db/generated/schema.ts:1213): linked_permit_num :1226, scope_tags :1239, structure_type :1242, zoning_dominant_parcel_id :1269, rear_suite_type :1323.
- rear_suite_type is copied lot eligibility, not the application's subject: "'laneway'|'garden'|NULL (mutually exclusive by abuts_laneway)" (migrations/191_parcels_accessory_columns.sql:22; to coa by migrations/192_permits_coa_accessory_columns.sql:35). So the rear-suite family filters on structure_type.
- Classifier values (scripts/lib/coa-scope-classifier.js): project_type :20 (Addition), tag secondary-suite :156, Laneway / Rear Yard Suite :250, 3+ Unit - Detached :276, 2 Unit - Detached :277, SFD - Detached :286.
- coa_notice_variances (schema.ts:2849): target_status :2864, parse_status :2870, retired_at :2877; "retired_at IS NULL" for readers (migrations/252_coa_notice_variances.sql:17). permits.residential_sqm is "new-build total / addition delta" (migrations/198_permits_occupancy_columns.sql:24).

Ids (~/Buildo-scratch/ids): mig-337 is the highest claim and migrations/337 the last file, so 338; round-228 is the highest numeric round, so 229. Both are claimed by mkdir at use.

## 4. The families (passed to the module as data)

Every family also needs: decided (RR-0655 item 1), distance within reach, not the subject lot's own rows, and the since window when set.

| Option | Family and filter | Reach key (default) |
|---|---|---|
| o1, o2 Detached | detached: structure_type SFD - Detached, not tagged secondary-suite | nearby_coa_reach_m_detached (400) |
| o3 Houseplex | houseplex: structure_type 2 Unit - Detached or 3+ Unit - Detached | nearby_coa_reach_m_houseplex (1000) |
| o4 Secondary suite | secondary_suite: scope_tags holds secondary-suite | nearby_coa_reach_m_secondary_suite (400) |
| o5 Garden Suite + Detached | rear_suite: structure_type Laneway / Rear Yard Suite | nearby_coa_reach_m_rear_suite (750) |
| o7 Renovation (Expand Envelope) | renovation_expand: project_type Addition (v1 Q5) | nearby_coa_reach_m_renovation_expand (400) |
| o6, o8 | none: NYA (v1 Q6) | none |

## 5. Commits (Phase A)

Every commit carries `Task: task-487`. No Phase A commit touches a frontend path, so none carries McFrontend-Task or needs the panel record. Messages cite only RULED ids in the prereg's rules[]; A1 cites none. Every code commit shows its new or changed tests red on its parent, then green through the real hooks; the red output is kept in the lane folder. The station runs after A3. One full suite runs on the tip before "ready".

A0, records (backlog CLI only; queue-records row).
- The card: this plan, the Phase A Files line, and a dated note correcting the Joins sentence: "Dated note 2026-12-0x (RR-0667, MD:3418, 'DEFAULTS APPROVED', which approves PLAN-487 Q9 'no, they stay their own engine card'): the Joins line now reads: task-218 and task-219 join (the card rows fold into 219); draft-12 joins (it is migration 338); task-124 joins for the neighbours words only. task-188, task-189 and task-263 do not join: 188 and 189 stay their own engine card (the build-bigger field shows Not yet available), and 263 (the CoA cost line) stays WAITS in m-13." Via `backlog task edit 487 --append-notes` (flag UNVERIFIED; read --help first).
- Notes, prior text kept: task-218 (wording and the B15 redesign come into MF-110; the ruled copy replaces "Yes, N did"); task-219 (counts and cards come into MF-110; it cites S126 item 12, fixed reach, not "widen"); task-124 (the neighbours words register here; EI-D7 filled CoA copy stays with task-188); task-188 and task-189 (do not join; they own the build-bigger field); task-263 (does not join; the cost line shows NYA, RR-0656 item 2); task-142 (its J3 part is done by job MF110-338; its J4 part, absorbed task-144, stays open).
- draft-12: archived through the CLI (`backlog draft archive 12`, UNVERIFIED) with the note "joined task-487: migration 338 is this draft's work"; DRAFT-12 leaves the dependencies of task-218 and task-219. Counts: tasks added 0, archived 1.

A1, pre-registration (the prereg and the card's own task file only; RR-0666 / task-488; panel-records row).
- New scripts/analysis/bylaw-validation/coa-expected/prereg-MF-110-1.json, round 229, in the form of prereg-MF-104-1.json (board) and prereg-MF-108-1.json (lane mcreport486).
- The message cites no ids (cite-arms.mjs:103-110). Trailer `Task: task-487`.
- rules[]: FE-05, FE-06, FE-18, FE-31, FE-34, FE-41, FE-42. FE-39 is left out (OWED).
- rulings[]: RR-0634, RR-0646, RR-0652, RR-0653, RR-0654 (4, 5), RR-0655 (1, 2), RR-0656 (3), RR-0657, RR-0667 and the 2026-11-10 "1. 5" ruling, each with MD line and words (section 2).
- expected moves (whole card): logic_variables +7 keys, the groups file and the registry doc; binding-sources +1 source (nine); decl +2 fields; presentation +N digit-free texts; the page table (o1 to o8 neighbours parts, o2's pointer replaced, flags nbr_cards_o1..o8, new option roles); core.ts response key `projects`; report goldens re-stamped; report-page goldens recaptured plus 2 states x 4 targets plus props; the landing fingerprint (and words, Open question 3); src-sql-ledger and consumer-registry.
- expected unchanged: RECORD_SHAPE_SHA; every Layer 3 row, settings_sha and the catalogue sha; report-page.schema.json; bindings.json and SurfaceRenderer.tsx; the B2 digit list; Tracked Lots output.

A2, the pure selection module (red first).
- New src/lib/report-projection/neighbours.ts. No SQL, no formatting, no policy literals: every rule comes in as an argument.
- It exports the seven key names as constants (the REPORT_CHECK_KEYS style).
- `neighbourSettings(rows)`: bounds check. Reach 50 to 3,000 m; since_date 0 or a real YYYYMMDD date (Open question 1); cards_max 1 to 10. A bad or missing value returns `{ bad: [...] }` with the reason, never a throw.
- `selectNeighbours({ rows, families, approved, refused, since, cardsMax, subjectId })`: classes each row (refused when it matches `refused`; else approved when it matches `approved`; else dropped); keeps one row per application_number (newest decision_date, then hearing_date); drops the subject lot's rows and rows before `since`; counts approved and refused over the same kept rows; picks the newest `cardsMax` as cards; keeps a variance row only when retired_at is null, target_status is mapped, parse_status is pair, the units are equal and the item was approved or approved with conditions (RR-0655 item 2); keeps a floor area only from a linked permit with residential_sqm above 0 (RR-0657).
- Output is typed (numbers, ISO dates). Strings come in Phase B.
- New tests: src/tests/report-neighbours.logic.test.ts, src/tests/property/report-neighbours.property.test.ts.

A3, the settings migration and the seed (protected-path edit, signed off by RR-0667 ASK 3).
- New migrations/338_nearby_coa_reach_settings.sql in the 336 form: one `INSERT ... ON CONFLICT (variable_key) DO NOTHING` of nearby_coa_reach_m_detached 400, _secondary_suite 400, _rear_suite 750, _houseplex 1000, nearby_coa_reach_m_renovation_expand 400, nearby_coa_since_date 0 (all years; Open question 1 default), nearby_coa_cards_max 5. Descriptions byte-identical to the seed. Group "MaxBLD Report". Header: claim mig-338, SPEC LINK S126 item 12, "WRITTEN, NOT APPLIED here". DOWN is a comment only.
- scripts/seeds/logic_variables.json: the same 7 rows, type number, bounds as in A2.
- scripts/generate-logic-variable-groups.mjs: the 7 keys under "MaxBLD Report". Regenerated: src/features/admin-controls/generated/logic-variable-groups.json, docs/reference/logic-variables-registry.md, and logic-variable-effect.json only if it moves.
- src/tests/control-panel.logic.test.ts: the 7 keys join its list.
- New src/tests/migration-338-nearby-coa-reach.infra.test.ts (red first).
- Written, not run by the lane: src/tests/db/nearby-coa-reach-settings.db.test.ts: the 7 rows exist with the seed values; a re-apply inserts 0.
- Written outside the repo, not run: ~/Buildo-scratch/dbjobs/_gen/j338.zsh and restore338.sql in the j336 form. JOB=MF110-338, `GO_WANT="OPERATOR-GO MF110-338"`, PIN = the A3 commit, NEED_APPLIED "092 316" (plus 337 only if c1 shows it is needed, UNVERIFIED). Before: the 7 keys absent. After: the 7 keys present; rows equal the migration (md5 of each description); the ledger checksum equals the pin; seed and DB equal; row count is c1's plus 7; every other row unchanged. DBTESTS names the DB test. The undo refuses if any value differs from the migration's (an operator edit). The lane's only check is `zsh -n`.
- Trailers: `Operator-Ruling: RR-0667 (MD:2026-12-01:3418, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3418, "ASK 3 Approved.")` and `Task: task-487`. The protected seed edit also needs the operator's y at push.

## 6. Tests (Phase A; RED = red on the parent, then green; G = stays green)

src/tests/report-neighbours.logic.test.ts (planted rows; A2):
- (a) RED. Three decided detached rows in reach (two approved, one of them "Approved with conditions"; one refused) give approved 2, refused 1, 3 cards newest first; the cards' classes equal the counts (AC #1).
- (b) RED. Seven rows give counts over all 7 and 5 cards from those 7.
- (c) RED. An undecided row ("Deferred", null) is neither counted nor carded (RR-0655 item 1).
- (d) RED. A variance row is left off when retired, unmapped, not a pair, mixed units, or refused. The floor area is left off with no linked permit. Neither is estimated (AC #2).
- (e) RED. A missing setting, a reach outside 50 to 3,000, a since date that is not a real date, or no centroid each give `bad` naming the reason. No throw.
- (f) RED. A secondary-suite row on an SFD - Detached lot goes to secondary_suite, not detached (S126 item 9).
- (g) RED. The same application_number twice gives one card and one count.
- (h) RED. The subject lot's own application is excluded.
- (i) RED in A3, then G. The seven key names equal the seed keys (Cut notes).

src/tests/property/report-neighbours.property.test.ts (A2, RED): approved + refused = the decided kept rows; cards are a subset of the rows; the card count is min(rows, cardsMax); newest first; no application_number twice.

src/tests/migration-338-nearby-coa-reach.infra.test.ts (A3, RED): exactly one INSERT; keys and values equal the seed; descriptions byte-identical; no UPDATE; ON CONFLICT DO NOTHING. A planted value that differs from the seed goes red.

Guards (A3): src/tests/logic-var-admin-declarations.logic.test.ts, src/tests/logic-vars-registry.infra.test.ts, the two generator --check runs and #53 (G); src/tests/control-panel.logic.test.ts (G, edited; the edit is shown red on the parent).

src/tests/db/nearby-coa-reach-settings.db.test.ts: run only by the rehearsal driver; red before c2, green after c3.

## 7. Failure paths (Phase A)

- Until Phase B and Job 1 are both done, every neighbours value stays NYA, as today. Nothing is estimated.
- A bad or missing setting: `neighbourSettings` returns `bad` with key and reason; Phase B shows NYA with an admin lineage reason. Tested by (e).
- If #53 refuses the key names in code before they are in the seed: swap A2 and A3. Seed keys cannot be unread at A3, because A2 lands first.
- If the loop check refuses A1: stop and report; do not add files to A1.
- If any Phase A path appears on a lane's Files line before launch: stop and ask the orchestrator.

## 8. Database jobs Phase A does NOT run

- The lane never touches a database, not even a test container. It writes the DB test and the job constants and checks them by reading and `zsh -n`.
- Job 1 = MF110-338 (apply migration 338). The orchestrator, the one DB lane, rehearses first on the test stack: pin the A3 commit; `_gen/build.zsh` for 338 makes ~/Buildo-scratch/dbjobs/MF110-338/blocks with BLOCKS.sha256; `JOB_TARGET=teststack zsh -f rehearse.zsh` runs c1, c2, c3 with the real hooks, the DB test on a throw-away container (red before c2, green after c3), then r-restore with the fingerprint equal to c1's; then REHEARSAL.pass and RUN.md.
- The dev run needs the operator's own typed GO, while present, after REHEARSAL.pass, holding the DB lock:
`cd ~/Buildo-scratch/dbjobs/MF110-338/blocks`
`export JOB_TARGET=dev GO='OPERATOR-GO MF110-338'`
`zsh -f c1.zsh && zsh -f c2.zsh && zsh -f c3.zsh && zsh -f c4.zsh`
On a STOP, HELD/STOP names the next file: r-release before the first write, r-restore after c2 started.
- The build is not held by the GO. Phase B is built on planted rows.

## 9. What the operator must do (Phase A)

1. Answer Open question 1. The default is built meanwhile; Phase A is not held.
2. Nothing else before launch: the seed sign-off is RR-0667 ASK 3.
3. After the station, answer y at push for the protected seed edit.
4. After the orchestrator's REHEARSAL.pass, while present, type the three lines in section 8.

## 10. Phase B (outline only)

What it builds: the binding source `coa_neighbours` (the ninth) with its contract file and register row; decl fields and digit-free page texts; the read (REACH_SQL and one parameterised NEIGHBOURS_SQL, counted and capped by neighbours.ts; logError plus NYA on a throw); the projection, formatting and flags; the `projects` response key and validator in the drawing pattern; the cards drawn by the existing renderers as ordinary value and content parts (brief B15.n); neighbours parts on o1 to o8 (o2's pointer replaced; o6, o8 NYA; build-bigger NYA everywhere); queue row MF-110 with the MF-71 and MB-94 notes; the panel record; the S126 and FE-39 notes; goldens; the McTest row; the pilot read on lot 173273 under the operator's GO; the close.

Phase B files: v2's "Phase B Files" line: the two queues, docs/reports/panels/MF-110.json, Specs 126, 135, 136 and their generated files, the policy ledger, two red-evidence files, binding-sources.json and a new coa-neighbours-contract.json, the report seed, decl, presentation, page table and reference schema files, report-schema.mjs, core.ts, read-stored.ts, neighbours.ts, project.ts, format.ts, report-page.ts, stored-page.ts, src-sql-ledger.json, consumer-registry.json, ReportPage.tsx, ReportBinding.tsx, mobile reportPage.ts, the capture script, the landing sample, the report and report-page goldens, factories.ts and the report tests.

Depends on: task-484's fold (B0 to B2); task-486's report half folding (B3, B4; B2 waits if it is in flight the same day); the red-evidence rule-list row (task-486 f5dab2670, or Open question 4); FE-65 and FE-66 free at claim; Job 1 for real reach values on dev; Open questions 2 and 3.

Phase B gets its own plan text and its own plan review round on this card before any Phase B commit. Its Files line is widened then, through the backlog CLI. The starting draft is ~/Buildo-scratch/lanes-20261201/mcreport487/PLAN-487-v2.md (B0 to B5, the field table, the existing-pieces proof, the Phase B tests, the file-list check).

## 11. Unverified

- That mig-338 and round-229 are still free when claimed by mkdir.
- The backlog CLI flags for notes, draft archive and dependency removal.
- Whether #53 counts key names in a module with no importer as reads, and whether logic-variable-effect.json moves.
- Whether any gate refuses key names in code before they are in the seed (the A2/A3 order).
- Whether migration 337 must be applied before 338 on dev.

## Cut notes

- v2 wrote the Phase B Files line on the card as text at A0. v3 drops that: Phase B's Files line is widened at its own plan round.
- v2 marked test (i) a guard that "becomes equal at A3". A guard cannot be red in A2's commit, so v3 lands (i) in A3: red on A2, green with A3.
- Dropped: v1 history, the field table, the existing-pieces proof, the walk, the Phase B tests. All stay in v2.

See the Files line in READ FIRST and the Description (plain repo paths only).

Open questions (each default is built meanwhile):
1. Store nearby_coa_since_date as a number written YYYYMMDD, 0 = all years, in "MaxBLD Report" (the seed has no empty-date kind)? Recommend yes.
2. Count the phone's sideways strip, the existing ScrollView with its horizontal setting (first use in mobile/src), as an existing component under RR-0667 ASK 2? Recommend yes.
3. May the landing sample's neighbours words follow the mock (Option 2's pointer line goes; the sample card reads "12 Sample Ave", "Approved", "2025")? Recommend yes.
4. Optional: may the red-evidence rule-list row (lane mcreport486, f5dab2670) land on the board as its own one-row commit, so Phase B can start sooner? Recommend yes.

Plan review round 1: 32 folded, 0 task, 0 ruling, 0 wontfix, 5 pile; grounder docs/reports/reviews/task-487/GROUNDER-PLAN.md; triage docs/reports/reviews/task-487/TRIAGE-PLAN.md
plan-compliance-inc-1#2 MED folded A0's note on the car
plan-compliance-inc-1#3 MED folded the cards are the ne
plan-compliance-ms-1#1 MED folded A0's note on the car
plan-compliance-ms-1#3 MED folded the cards are the ne
plan-compliance-plan-protocol#3 MED folded A0's note on the car
plan-compliance-plan-protocol#6 MED folded the cards are the ne
plan-compliance-step-132#1 MED folded A0's note on the car
plan-compliance-step-132#2 MED folded Row nearby_coa_since
plan-compliance-step-132#3 MED folded the cards are the ne
plan-error-paths#1 MED folded a missing or non-fin
integration#1 HIGH folded lands one dated line
integration#2 MED folded every seed row carri
reality-check#1 HIGH folded the planner default
reality-check#2 MED folded rest on ASK 3 as put
reality-check#3 MED folded Row nearby_coa_since
reality-check#5 MED folded The houseplex family
reality-check#6 MED folded the module adds no n
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-12-02 taken on the board at lane launch (lane mcreport487, worktree /Users/brettpreston_macmini/Buildo-wt-mcreport487, branch wf2/mcreport487), RR-0240

A0 (2026-12-02, lane mcreport487, session 1): the card's own note (folds F1, F2, F5 and the Joins note; prior text kept).

FIELD TABLE (F1; from ~/Buildo-scratch/lanes-20261201/mcreport487/PLAN-487-v2.md:214-270, with folds F6 and F7 applied). Every neighbours value shows "Not yet available" until Phase B and Job 1 are both done; a value with no stored field is never a sample number.

Per option, the "By-law variances" block (o1 to o8):
| Value drawn | Source | Stored? |
|---|---|---|
| "By-law variances", "Can you build bigger?", "How?" | content var.label, q.bigger, btn.how (page-text.json:32-34) | content |
| Build-bigger answer | (building_type)/coa_status, coa_gfa_sqm | missing: no catalogue row (task-188 not built; FE-39 EI-D4); Not yet available on every option (v1 Q4, approved by RR-0667) |
| How? steps | none | pending as today (open item 19, the lawyer list) |
| "Did the neighbours build bigger?", "Most recent" | content q.neighbours, row.most_recent (page-text.json:35-36) | content |
| "Swipe" (touch) and "Scroll" (pointer) | new content nbr.swipe_touch, nbr.swipe_pointer (the mock's words) | content (Phase B) |
| Approved count | the family's decided coa_applications rows classed approved (S126 item 12 pattern) within reach of parcels.centroid_lat/lng; one row per application_number | stored rows; server count, after Phase B and Job 1 |
| Refused count | the same rows, decision matching the refused pattern (refus) | as above |
| Reach "400 m" | logic_variables.variable_value of nearby_coa_reach_m_<family>, server-formatted | missing until Job 1 (migration 338; A3 waits for Questions 1 to 4) |
| Since window | nearby_coa_since_date (stored form open: Question 2) | missing until Question 2 is answered and Job 1 runs |
| Answer sentence | a content template chosen by the server from the two counts (v1 Q3 approved), filled by the server | content plus the counts |
| Strip name (screen readers) | new content nbr.region "Most recent nearby projects, {label}" | content (Phase B) |

Each project card (up to the newest cards_max; one card per application_number):
| Value drawn (part role) | Source | Stored? |
|---|---|---|
| Address (nbr.card.address) | coa_applications.address | stored |
| Decision word (nbr.card.decision) | coa_applications.decision, classed approved or refused (S126 item 12), shown as content nbr.decision.approved / nbr.decision.refused | stored |
| Month (nbr.card.date) | coa_applications.decision_date; left off when null | stored |
| Description (nbr.card.desc) | coa_applications.description, verbatim | stored |
| Variance line (nbr.card.row.label / nbr.card.row.value) | coa_notice_variances target, required_value/unit, proposed_value/unit for that application_number; shown only when retired_at IS NULL, target_status 'mapped', parse_status 'pair', units equal, item approved or approved with conditions | stored when present; left off otherwise (RR-0655 item 2) |
| Floor area on the City permit | permits.residential_sqm where permit_num = coa_applications.linked_permit_num, residential_sqm > 0 | stored when linked; left off otherwise (RR-0657) |
| City file number | coa_applications.application_number | not drawn (as the mock) |
| Cost | none | never drawn (operator 2026-11-10) |

The family for each option (passed to the module as data, never literals in code):
| Option | Family | Filter on coa_applications | Reach key |
|---|---|---|---|
| o1, o2 Detached house | detached | structure_type 'SFD - Detached' and not tagged secondary-suite | nearby_coa_reach_m_detached (400) |
| o3 Houseplex | houseplex | structure_type '2 Unit - Detached' or '3+ Unit - Detached', and not tagged secondary-suite (F7, pending Question 3) | nearby_coa_reach_m_houseplex (1000) |
| o4 House with a secondary suite | secondary_suite | scope_tags holds secondary-suite | nearby_coa_reach_m_secondary_suite (400) |
| o5 Garden Suite + Detached house | rear_suite | structure_type 'Laneway / Rear Yard Suite' (not rear_suite_type) | nearby_coa_reach_m_rear_suite (750) |
| o6 Laneway Suite | none | Not yet available (v1 Q6) | none |
| o7 Renovation (Expand Envelope) | renovation_expand | planner default (F6, pending Question 1): scope_tags holds addition with coa_type_class residential, not project_type Addition alone | nearby_coa_reach_m_renovation_expand (400) |
| o8 Houseplex (6 Units) | none | Not yet available (v1 Q6) | none |
Every family also needs: decided (RR-0655 item 1); distance within reach from the parcel centroid; not the subject lot's own rows; the since window when set.

DATED NOTE 2026-12-02 on acceptance #1 (F2; pending Question 5): counts are taken over all kept rows in reach and the cards are the newest cardsMax of those same rows, so a count can exceed the cards (the mock's sample reads 12 beside a strip of at most 5). Acceptance #1 "the summary counts equal the cards" means the counts and the cards come from the same row set, not equal numbers. Test (b) stays as written.

DATED NOTE 2026-12-02 on the word "Ruled" in the Description (F5): the fifth reach key (nearby_coa_reach_m_renovation_expand), its 400, and nearby_coa_cards_max 5 rest on ASK 3 as put to the operator (PLAN-487-v1 Q2: the seven settings, renovation at 400 m under Q5, cards_max 5, reach bounds 50 to 3,000 m), approved by RR-0667 (MD:3418 "ASK 3 Approved."), not on RR-0656. cards_max 1 to 10 and the since-date rule are planner bounds, not ruled. RR-0654 items 4 and 5 map to "the reaches are a starting point" and "a one-lot pilot" as the orchestrator's reading (MD:3345), not the operator's words. So read the Description's "Ruled: ... the reaches 400, 400, 750 and 1,000 m are a starting point, not final (RR-0654); a one-lot pilot goes ahead before MB-94 e (RR-0654)" as: ruled for RR-0655 items 1 and 2, RR-0657 and RR-0656 item 3; orchestrator's reading for the two RR-0654 items. The S126 item 12 dated note that adds the fifth key, cards_max and the since form is on the Phase B list and lands before the operator's typed GO for Job 1.

DATED NOTE 2026-12-02 on Joins (RR-0667, MD:3418, "DEFAULTS APPROVED", which approves PLAN-487 Q9 "no, they stay their own engine card"): the Joins line now reads: task-218 and task-219 join (the card rows fold into 219); draft-12 joins (it is migration 338); task-124 joins for the neighbours words only. task-188, task-189 and task-263 do not join: 188 and 189 stay their own engine card (the build-bigger field shows Not yet available), and 263 (the CoA cost line) stays WAITS in m-13. The notes on those other cards and the archiving of draft-12 are the orchestrator's board records (launch note N7), not this lane's.

A1 (2026-12-02): prereg-MF-110-1.json written (round 229, claimed in ~/Buildo-scratch/ids/round-229; increment "1"; rules FE-05, FE-06, FE-18, FE-31, FE-34, FE-41, FE-42; totals copied from prereg-MF-102-1.json, round 220, the newest prereg on this tip). Committed alone with this card's own task file.

A2a (2026-12-02): selectNeighbours (src/lib/report-projection/neighbours.ts) with tests (a) to (d), (f) to (h), (j), (k), the property test and the F15 superset test; rules passed as data (F6, F7, F8, F13, F16). Red proven by a refused commit of the tests alone against a stub module; green by the landed commit.

DATED NOTE 2026-12-02 (lane mcreport487, session 2): the operator's answers to Questions 1 to 5 (MORNING-DECISIONS.md RR-0685 :3533 and RR-0686 :3539, verbatim) and what each changes in the plan. Prior text kept; where a ruling contradicts a fold, a launch note or the A0 field table, the text it replaces is named.
- Q1, RR-0685 "Q1 y": Option 7's neighbours (family renovation_expand) are residential applications carrying the addition tag, mixed ones included: include scope_tags holds addition and coa_type_class residential, no project_type condition, so a project_type Mixed row with the tag counts. This settles F6 and the A0 field table's o7 row ("planner default (F6, pending Question 1)"); section 4's "project_type Addition (v1 Q5)" stays void.
- Q2, RR-0686 "Q2. yes": nearby_coa_since_date is stored as a number written YYYYMMDD, 0 = all years (seed min 0, max 99991231, F4); nearby_coa_cards_max is a bounded admin setting. This releases F4's hold on the since-date row; neighbourSettings is the only real-date check and takes today as an argument (a since date after today is bad). Replaces the body's Open question 1 and section 9 item 1, and the A0 field table's "Since window ... stored form open: Question 2".
- Q3, RR-0685 "Option 3 - Houseplex is 3 or 4 Units (generally- I believe) - teh two 2 unit detached should be classified as a detached house iwth a secondary suite." and RR-0686 "Q3 yes neighbors only - unless there is a better way to extract secondary suite? If I was looking at a secondary suite I would be interested in duplexes and other secondary suite data.": for the neighbour families only (the engine's houseplex unit floor is untouched): houseplex = structure_type 3+ Unit - Detached (the classifier sets it for 3 or 4 units; 5 or more is Multiple Unit Building, scripts/lib/coa-scope-classifier.js:275-276), still not tagged secondary-suite; secondary_suite = scope_tags holds secondary-suite OR structure_type 2 Unit - Detached (a duplex). The family data gains includeAny (at least one condition matches) so the OR is data, not code. Replaces section 4's houseplex row ("2 Unit - Detached or 3+ Unit - Detached"), F7's houseplex wording, the A0 field table's o3 and o4 rows, and test (k)'s expectation (a 2 Unit - Detached row now counts under secondary_suite whether tagged or not). His question whether there is a better way to pick out secondary suites is answered by the orchestrator from the stored-signal list in the lane report.
- Q4, RR-0685 "This is a big problem if it exists - disapproved and refused are the same thing different from approved.  We would need to change the rule if this is true." and RR-0686 "Q4 approved": a decision reading Not Approved or Disapproved counts as refused. The refused pattern (data) is refus|disapprov|not\s+approv, matched case-insensitively and tested before the approved pattern. Replaces F8's "so a Not Approved row would class approved, until the operator answers Question 4" and the A2a test that pinned Not Approved as approved. S126 item 12's pattern wording is the orchestrator's dated note, not this lane's.
- Q5, RR-0685 "Q5 - can we should all of them to a maximum of 10." and RR-0686 "Q5 approved": the strip shows the decided neighbours up to a maximum of 10 cards and the summary keeps the full count of decided rows. nearby_coa_cards_max defaults to 10 with bounds 1 to 10. Replaces "nearby_coa_cards_max 5" in A3 and section 2 (operator 2026-11-10 "1. 5"), F5's "cards_max 5" as to the value (F5's "cards_max 1 to 10" are now ruled bounds, not planner bounds), and the A0 dated note's "a strip of at most 5". Acceptance #1 still means the same row set, not equal numbers (the A0 F2 note stands).

A2b (2026-12-02, session 2, e35ef19fe): neighbourSettings with the seven key-name constants, NEIGHBOUR_REACH_KEYS and the F11 bounds (cards_max 1 to 10 and default 10 per RR-0686 Q5; since 0 to 99991231 per RR-0686 Q2); includeAny on a family so the secondary-suite family (tag OR 2 Unit - Detached) is data; tests for the ruled families, the Q4 strings in mixed case and test (e). Red: 3 failed against a stub; green 19 passed through the pre-commit related run.
A3 (2026-12-02, session 2): migration 338 (claimed ~/Buildo-scratch/ids/mig-338) and the seven seed rows in MaxBLD Report from one list (descriptions byte-identical), the generator's MaxBLD Report list, the regenerated groups file and registry doc, the control-panel key list, the migration infra test, test (i), and the DB test (written, run only by the job's rehearsal). No database touched.

A3 HELD (2026-12-02, session 2): the A3 note above describes work that did NOT land. The A3 commit was refused twice: (1) without the report-field inventory the pre-commit gate stops on 'report-fields DRIFT: docs/reference/maxbld-report-field-inventory.md, docs/reference/maxbld-report-field-inventory.json — rerun with --write' (scripts/analysis/report-fields.mjs --check, .husky/pre-commit:35; the inventory header fingerprints scripts/seeds/logic_variables.json, so any seed edit moves it); (2) with the two regenerated files the commit-msg hook refuses: 'check-task-files: docs/reference/maxbld-report-field-inventory.json is outside the Files: line of task-487 ... Declare it on the task or move it to its own task.' (and the same for the .md). The Files line needs docs/reference/maxbld-report-field-inventory.md and docs/reference/maxbld-report-field-inventory.json before A3 can land (the lane does not edit the Description). The held A3 work is kept outside the repo: ~/Buildo-scratch/lanes-20261202/mcreport487/s2/A3-held.patch (sha256 e725ad83397517ba698f7ab645d3556d4f0abafbc325c85b7ec2c58661c91324) and s2/A3-held-files/; the related tests passed on it (59 passed, 3 skipped DB). Migration id 338 stays claimed. The tree is back at the A2b content for every A3 path.

DATED NOTE 2026-12-02 (lane mcreport487, session 2; orchestrator decision item 28 in MORNING-DECISIONS.md, a decision, not an operator ruling): the Files line in the Description gains docs/reference/maxbld-report-field-inventory.md and docs/reference/maxbld-report-field-inventory.json, nothing else on it changed. Why: the A3 commit was refused twice. Without the two files the pre-commit gate (scripts/analysis/report-fields.mjs --check, .husky/pre-commit:35) said: "report-fields DRIFT: docs/reference/maxbld-report-field-inventory.md, docs/reference/maxbld-report-field-inventory.json — rerun with --write". With them the commit-msg hook said: "check-task-files: docs/reference/maxbld-report-field-inventory.json is outside the Files: line of task-487 (Files: ...). Declare it on the task or move it to its own task." and the same line for docs/reference/maxbld-report-field-inventory.md. The inventory header records a sha256 of scripts/seeds/logic_variables.json, so any seed edit regenerates it; the hook's own text says "Declare it on the task"; the plan and its review missed this generator output. Both files change only in that header hash line and are written by the generator's own --write.

2026-12-02 (session 2; orchestrator decision item 30, by the precedent 3b60c8470): Rule 13 scorecard refresh after migration 338: 29 step reports under docs/reports, each run alone with step-validate --step=<slug> --fast --write (no --all, no database); every one moved in row 1 only (migrations count 319 -> 320). 17 runs exited 2 after writing, on the data-validator step that refuses with no database configured (no connection made).

DATED NOTE 2026-12-02 (closing session; RR-0691, MORNING-DECISIONS.md:3563, operator verbatim: "Rather than using phase for the larger cards - maybe the approach is just to appropiratly size the tasks on the baord themselves - then it is easier to follow."): this card closes at BUILT on its landed half (Phase A: the pure selection module, the settings check, migration 338 written and not applied, the seed rows and the admin group). The page half (Phase B: wiring the neighbours into the report read and page, acceptance #1's display and the rendering of acceptance #2) moves to a new card the orchestrator creates after the fold. Acceptance #1 and #2 stay open for that reason: the landed half proves them at the module level only (tests (a), (b), (d)), not on the page. Definition of Done #8 and #10 stay open: #8 because includeAny and NEIGHBOUR_REACH_KEYS are builder choices the card did not name (ruled on by the grounder's validation, not by the lane), #10 because it is about the close-out reply, not the card. The five follow-up items, verbatim from the grounder's FOLLOW-UP.md (Cedar-Rule-M4):
Items for the new page-half card (RR-0691):
1. Wire selectNeighbours and neighbourSettings into the report read and page (p1#3: only tests import them today). It owns the read, the format, the source and every report file.
2. The approved and refused patterns live there as code constants (the three-way form S126 item 12 and RR-0686 Q4: approved approv|conditional|condition|modified, refused refus|disapprov|not\s+approv). Add the pattern check and the Never throws wording there (p1#1), and decide whether cardsMax gets a top-level check (p1#2).
3. RR-0691 widens the secondary-suite family: tag OR 2 Unit - Detached OR 2 Unit - Semi-detached OR the permit work type Second Suite (New); Converted House stays out. Update the seed and migration 338 description of nearby_coa_reach_m_secondary_suite, the family data and its test, before the operator's typed GO for the DB job (migration is not applied). The work-type line needs the permit read, so a permit row type is new data.
4. Acceptance #1 (page shows decided applications) and the rendering of acceptance #2 (lines with no stored source left off) are the page half.
5. The Spec 126 item 12 dated note adding the fifth key, cards_max and the since form is still owed before the typed GO (card note F5).

Dated note 2026-12-22 (M-246, prior text kept; board record by the orchestrator; RR-1265, operator, verbatim: "we need to eliminate all tasks designed to do the same thing"; RR-1267, operator, verbatim: "2. yes"; grounder ruling on adoption plan revision 9, change 7): tasks 218 and 219, already joined into this card, are now status MERGED with merged-into: task-487, and are removed from its dependencies, so no dependency points at a card merged into this one. Status BUILT is unchanged.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Review round 1: 0 fixed, 0 task, 0 ruling, 3 wontfix, 0 pile; grounder docs/reports/lanes/2026-12-02/mcreport487/GROUNDER.md; triage docs/reports/lanes/2026-12-02/mcreport487/TRIAGE.md

Landed (wf2/mcreport487): A0 ee817fddf (card note, field table), A1 c5a1e24db (prereg-MF-110-1.json, round 229), A2a 4669d4adc (selectNeighbours), A2b e35ef19fe (neighbourSettings, the seven key names and bounds, the operator's answers RR-0685 and RR-0686 as family and pattern data), A3 c67aebc19 (migration 338, the seven seed rows in MaxBLD Report, generator list, registry, report-field inventory, tests), 5ff4923c5 (Rule 13 scorecard refresh, row 1 only), 0c52067de (round 1 records). Every code commit went through the real hooks, red then green; station PASS on 5ff4923c5 (~/Buildo-scratch/push-station/pass/5ff4923c54f8b98ed553502cccde2ce9e1bb1af4.pass). Migration 338 is WRITTEN, NOT APPLIED: the orchestrator's test-stack rehearsal of job MF110-338 (job files in the lane folder s2/jobs, j338.zsh pinned to c67aebc19) and the operator's typed GO on dev are owed. The page half (wiring into the report read and page, acceptance #1's display and the rendering of #2) moves to a new card (RR-0691); acceptance #1 and #2 stay open for it.
<!-- SECTION:FINAL_SUMMARY:END -->
