# Review context for task-487 (no plan id) written 2026-12-02 by backlog-brief.mjs (round 3)

## Task
task-487 McReport card 4: CoA answer and the neighbours' project cards, per option
status: RUNNING · milestone: m-3 · assignee: @lane-mcreport487 · labels: McFrontend

## Description
What it brings: the build-bigger CoA answer and Did the neighbours build bigger, per option (Spec 126 items 9, 12, 13; operator 2026-11-11), with real project cards. A query takes one lot and one option and returns the decided CoA applications within that option's reach; the counts come from the same rows as the cards. Ruled: decided applications only (RR-0655 item 1); the variance asked and allowed line is shown when a notice variance is stored and left off when not (RR-0655 item 2); the floor-area line is shown only when a City permit is linked (RR-0657); the reaches 400, 400, 750 and 1,000 m are a starting point, not final (RR-0654); a one-lot pilot goes ahead before MB-94 e (RR-0654); Option 7 gets the same approach, scoped to applications that expand the envelope (RR-0656 item 3). The reach settings are a DB job (operator's typed GO). Joins: task-188, task-189, task-124, task-218, task-219 (the card rows fold into 219), task-263.

Approach ruled by the operator (RR-0653, RR-0656, verbatim: "Build the shell of the report and then move along option to option to make it operational"; "I like this approach - take on the shell and then we move through by option"). One larger card (RR-0544); the existing tasks named below JOIN this card and their text that contradicts later rulings is corrected as they join. The card opens with a field table: value drawn -> table.column or building_type/field_id -> stored, or missing and why (RR-0646: "the report should be a schema and match to the existing database fields"). A value with no stored field shows not yet available, never a sample number. The approved design is the round 4 report mock (RR-0634 frozen; filled from dev for lot 173273 at ~/Buildo-scratch/lanes-20261201/BL-REPORTFILL/B-filled.html, FILL-REPORT.md). Draft card list and field tables (read-only drafter, not re-checked): ~/Buildo-scratch/lanes-20261201/REPORT-CARDS/CARD-LIST-draft1.md; research: RESEARCH-engine-fields.md and RESEARCH-neighbours-coa.md in the same folder. Rulings file: ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md.
Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-110-1.json, src/lib/report-projection/neighbours.ts, src/tests/report-neighbours.logic.test.ts, src/tests/property/report-neighbours.property.test.ts, migrations/338_nearby_coa_reach_settings.sql, scripts/seeds/logic_variables.json, scripts/generate-logic-variable-groups.mjs, src/features/admin-controls/generated/logic-variable-groups.json, src/features/admin-controls/generated/logic-variable-effect.json, docs/reference/logic-variables-registry.md, src/tests/migration-338-nearby-coa-reach.infra.test.ts, src/tests/db/nearby-coa-reach-settings.db.test.ts, src/tests/logic-var-admin-declarations.logic.test.ts, src/tests/logic-vars-registry.infra.test.ts, src/tests/control-panel.logic.test.ts, docs/reference/maxbld-report-field-inventory.md, docs/reference/maxbld-report-field-inventory.json

## Acceptance criteria
- #1 For one lot and one option the page shows decided applications within the reach, and the summary counts equal the cards
- #2 A line with no stored source is left off, never estimated

## Implementation Plan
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

#### PLAN-487-v3

PLAN: task-487, McReport card 4: the CoA answer and the neighbours' project cards, per option. Queue id MF-110 (claimed: ~/Buildo-scratch/ids/MF-110/owner).

v3 is v2 cut to fit the plan review. Same decisions, same build. Phase A is planned in full. Phase B is an outline. The full v2 text (82,495 characters) stays at ~/Buildo-scratch/lanes-20261201/mcreport487/PLAN-487-v2.md as the starting draft for the Phase B plan.

Planned read-only in /Users/brettpreston_macmini/Buildo-wt-board. Board and origin: 738e5145c. Lane tips: task-484 wf2/mcreport484 2d479ff88; task-486 wf2/mcreport486 a3521ff67; task-476 wf2/mcauth476 4d0614d30; task-481's Files lines are on its card at the board (lines 24, 49). I wrote nothing and ran nothing. Every file:line below was re-read at 738e5145c.

Short names: MD = ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md; QB = .cursor/MCBYLAWS-QUEUE.md; S126 = docs/specs/02-web-admin/126_maxbld_surface_standard.md; S135 = docs/specs/02-web-admin/135_mcfrontend_decisions_register.md; PP = mcbylaws/protected-paths.json; NYA = the ruled pending text "Not yet available".

Settled overlaps (as v2): draft-12 is the duplicate of this card's migration, so it joins as migration 338 and is archived in A0; task-188 and task-189 do not join (v1 Q9 default, approved by RR-0667 "DEFAULTS APPROVED") and keep the build-bigger field, which shows NYA.

#### 1. Phase A in short

Phase A builds the reach settings and the pure neighbour selection: one settings migration (338, seven logic_variables rows), the same rows in the seed, the admin group list, and one pure module that classes, counts and picks neighbour CoA rows from given input. It adds no SQL in src, no table, step, route or component, and no frontend path. It touches no file held by tasks 484, 486, 476 or 481. It runs under the existing QB row MB-94 part (d), "The reach settings migration (operator DB job) and the server count (EI-D5)" (QB:698; row :688, status :689). The lane runs no database.

Why only this much: any SQL text in src regenerates scripts/steps/_schema/src-sql-ledger.json (src-sql-ledger.mjs --check at .husky/pre-commit:23), which task-484 holds. So the reads, the formatting, the source and every report file wait for Phase B.

#### 2. Rulings Phase A rests on (verbatim)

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

#### 3. Rules and facts Phase A relies on (board 738e5145c)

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

#### 4. The families (passed to the module as data)

Every family also needs: decided (RR-0655 item 1), distance within reach, not the subject lot's own rows, and the since window when set.

| Option | Family and filter | Reach key (default) |
|---|---|---|
| o1, o2 Detached | detached: structure_type SFD - Detached, not tagged secondary-suite | nearby_coa_reach_m_detached (400) |
| o3 Houseplex | houseplex: structure_type 2 Unit - Detached or 3+ Unit - Detached | nearby_coa_reach_m_houseplex (1000) |
| o4 Secondary suite | secondary_suite: scope_tags holds secondary-suite | nearby_coa_reach_m_secondary_suite (400) |
| o5 Garden Suite + Detached | rear_suite: structure_type Laneway / Rear Yard Suite | nearby_coa_reach_m_rear_suite (750) |
| o7 Renovation (Expand Envelope) | renovation_expand: project_type Addition (v1 Q5) | nearby_coa_reach_m_renovation_expand (400) |
| o6, o8 | none: NYA (v1 Q6) | none |

#### 5. Commits (Phase A)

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

#### 6. Tests (Phase A; RED = red on the parent, then green; G = stays green)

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

#### 7. Failure paths (Phase A)

- Until Phase B and Job 1 are both done, every neighbours value stays NYA, as today. Nothing is estimated.
- A bad or missing setting: `neighbourSettings` returns `bad` with key and reason; Phase B shows NYA with an admin lineage reason. Tested by (e).
- If #53 refuses the key names in code before they are in the seed: swap A2 and A3. Seed keys cannot be unread at A3, because A2 lands first.
- If the loop check refuses A1: stop and report; do not add files to A1.
- If any Phase A path appears on a lane's Files line before launch: stop and ask the orchestrator.

#### 8. Database jobs Phase A does NOT run

- The lane never touches a database, not even a test container. It writes the DB test and the job constants and checks them by reading and `zsh -n`.
- Job 1 = MF110-338 (apply migration 338). The orchestrator, the one DB lane, rehearses first on the test stack: pin the A3 commit; `_gen/build.zsh` for 338 makes ~/Buildo-scratch/dbjobs/MF110-338/blocks with BLOCKS.sha256; `JOB_TARGET=teststack zsh -f rehearse.zsh` runs c1, c2, c3 with the real hooks, the DB test on a throw-away container (red before c2, green after c3), then r-restore with the fingerprint equal to c1's; then REHEARSAL.pass and RUN.md.
- The dev run needs the operator's own typed GO, while present, after REHEARSAL.pass, holding the DB lock:
`cd ~/Buildo-scratch/dbjobs/MF110-338/blocks`
`export JOB_TARGET=dev GO='OPERATOR-GO MF110-338'`
`zsh -f c1.zsh && zsh -f c2.zsh && zsh -f c3.zsh && zsh -f c4.zsh`
On a STOP, HELD/STOP names the next file: r-release before the first write, r-restore after c2 started.
- The build is not held by the GO. Phase B is built on planted rows.

#### 9. What the operator must do (Phase A)

1. Answer Open question 1. The default is built meanwhile; Phase A is not held.
2. Nothing else before launch: the seed sign-off is RR-0667 ASK 3.
3. After the station, answer y at push for the protected seed edit.
4. After the orchestrator's REHEARSAL.pass, while present, type the three lines in section 8.

#### 10. Phase B (outline only)

What it builds: the binding source `coa_neighbours` (the ninth) with its contract file and register row; decl fields and digit-free page texts; the read (REACH_SQL and one parameterised NEIGHBOURS_SQL, counted and capped by neighbours.ts; logError plus NYA on a throw); the projection, formatting and flags; the `projects` response key and validator in the drawing pattern; the cards drawn by the existing renderers as ordinary value and content parts (brief B15.n); neighbours parts on o1 to o8 (o2's pointer replaced; o6, o8 NYA; build-bigger NYA everywhere); queue row MF-110 with the MF-71 and MB-94 notes; the panel record; the S126 and FE-39 notes; goldens; the McTest row; the pilot read on lot 173273 under the operator's GO; the close.

Phase B files: v2's "Phase B Files" line: the two queues, docs/reports/panels/MF-110.json, Specs 126, 135, 136 and their generated files, the policy ledger, two red-evidence files, binding-sources.json and a new coa-neighbours-contract.json, the report seed, decl, presentation, page table and reference schema files, report-schema.mjs, core.ts, read-stored.ts, neighbours.ts, project.ts, format.ts, report-page.ts, stored-page.ts, src-sql-ledger.json, consumer-registry.json, ReportPage.tsx, ReportBinding.tsx, mobile reportPage.ts, the capture script, the landing sample, the report and report-page goldens, factories.ts and the report tests.

Depends on: task-484's fold (B0 to B2); task-486's report half folding (B3, B4; B2 waits if it is in flight the same day); the red-evidence rule-list row (task-486 f5dab2670, or Open question 4); FE-65 and FE-66 free at claim; Job 1 for real reach values on dev; Open questions 2 and 3.

Phase B gets its own plan text and its own plan review round on this card before any Phase B commit. Its Files line is widened then, through the backlog CLI. The starting draft is ~/Buildo-scratch/lanes-20261201/mcreport487/PLAN-487-v2.md (B0 to B5, the field table, the existing-pieces proof, the Phase B tests, the file-list check).

#### 11. Unverified

- That mig-338 and round-229 are still free when claimed by mkdir.
- The backlog CLI flags for notes, draft archive and dependency removal.
- Whether #53 counts key names in a module with no importer as reads, and whether logic-variable-effect.json moves.
- Whether any gate refuses key names in code before they are in the seed (the A2/A3 order).
- Whether migration 337 must be applied before 338 on dev.

#### Cut notes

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

## Implementation Notes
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

## References
- decision:RR-0646 RR-0652 RR-0653 RR-0654 RR-0655 RR-0656 RR-0657 ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md
- docs/reports/reviews/task-487/GROUNDER-PLAN.md
- docs/reports/reviews/task-487/TRIAGE-PLAN.md
- docs/reports/reviews/task-487/seat-integration-1.md
- docs/reports/reviews/task-487/seat-reality-check-1.md
- docs/reports/reviews/task-487/seat-regression-1.md
- compliance:eng-all docs/specs/00_engineering_standards.md
- compliance:step-132 docs/specs/01-pipeline/132_step_standard_handbook.md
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
- RR-0664 footer date source row approved and local probes go — "why is this protected? What are you talking about. approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3400)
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
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards (names RR-0544) — "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809)
- RR-0664 footer date source row approved and local probes go (names RR-0664) — "why is this protected? What are you talking about. approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3400)
- RR-0666 loop check accepts prereg plus the card task file; rule-list row for loop records (names RR-0666) — "the loop check accepts a pre-registration commit that also holds the card" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3414)

## Prior reviews and lane reports
### task-487 (this task)
- docs/reports/reviews/task-487/FINDINGS-PLAN.md
- docs/reports/reviews/task-487/FOLD-CHECK.md
- docs/reports/reviews/task-487/GROUNDER-PLAN.md
- docs/reports/reviews/task-487/TRIAGE-PLAN.md
- docs/reports/reviews/task-487/seat-integration-1.md
- docs/reports/reviews/task-487/seat-reality-check-1.md
- docs/reports/reviews/task-487/seat-regression-1.md
### task-218 (dependency)
- (none)
### task-219 (dependency)
- (none)

## Dependencies
- task-218 GAP.7 Report v22 wording not yet in the page: neighbours answer 'Yes, N did (within... · status: LATER
  final summary: (none yet)
- task-219 LINK.MF-71 Link to MF-71 (Did the neighbours build bigger? server counts per... · status: LATER
  final summary: (none yet)
