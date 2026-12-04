---
id: TASK-507
title: >-
  McEngine: count the scenarios hidden because nothing fits
  (scenarios_not_buildable), the count cut from task-130
status: LATER
assignee: []
created_date: '2026-12-04T15:53:00Z'
updated_date: '2026-12-04T21:29:00Z'
labels:
  - McBylaws
  - LANE-ENGINE
milestone: m-3
dependencies:
  - TASK-508
  - TASK-130
priority: high
type: build
ordinal: 2011
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
2	**What it brings.** The Layer 3 run counts the scenarios it hides because nothing fits, and writes the count into records_meta as `scenarios_not_buildable`. Spec 78 says a permitted scenario whose principal envelope field is not buildable "is counted (`scenarios_not_buildable`) and never shown as a negative or zero size" (Spec 78 §6.6 Presentation rules, rule 8), and lists the counter among the records_meta counters (§P5.11). No code counts it today:
3	- The run's counts are listed at scripts/lib/compute/compute-maxbld-scenarios.js:321, :396, :448 and at scripts/lib/compute/maxbld/catalogue.js:15.
4	- records_meta only carries keys the descriptor `emits` names (compute module :713-716). Today those are rows_emitted, layer2_cell_unparseable and units_floor_refusals.
5	- A search of scripts, src and mobile finds the name only in spec text.
6	
7	**Type.** build (engine lane, LANE-ENGINE, McBylaws queue, priority high, RR-0762).
8	
9	**Scope.**
10	- One per-run counter, summed per lot and over the run. A scenario (one lot × one building type) counts once when its declared permission row reads `permitted` and its declared principal envelope row reads `not_buildable`.
11	- The pairs are data: a `not_buildable_census` declaration in scripts/seeds/bylaw/building-types.json, in the form of the `units_floor_census` precedent at :107. It covers the six non-renovation types:
12	  - the three principal types: `permitted` with `gfa_max_m2`;
13	  - the three garden-suite types: their `addon_of` type's `permitted` with `addon_main_gfa_m2`.
14	- One `emits` entry in the step descriptor.
15	- The key joins CORE_COUNTS (catalogue.js:15).
16	- Tests first. The vectors are the houseplex below 2 units (task-508's planted 0-unit and 1-unit inputs) and a lot narrower than its two side setbacks. A buildable scenario is not counted.
17	- One Spec 78 dated note.
18	- The whole-cohort witness re-capture on the test stack. The change moves the step's source fingerprint, so this is a named step (PLAN §3).
19	- No user-facing number changes, no page file, no migration, no setting.
20	
21	**Not in scope.**
22	- Hiding the row: task-508 (the houseplex floor) and task-132 (the page-level hide).
23	- Report text for a hidden scenario: task-132.
24	- The other Spec 78 §P5.11 counters: `scenarios_computed`, `scenarios_permitted`, `scenarios_not_permitted` (by clause) and `scenarios_not_evaluated` (by reason). A search of scripts, src and mobile finds none of them in code. The names appear only in a retired-name test list (src/tests/steps/compute_maxbld_scenarios/no-retired-import.logic.test.ts:50). They are named here as a line, not built without a ruling (see QUESTIONS 1).
25	- The six renovation types. The catalogue gives them no envelope row and no `permitted` row (a node read of layer3-catalogue.json: `permitted` and `gfa_max_m2` list only the three principal types), so they have no principal envelope field to count (see QUESTIONS 2).
26	
27	**Dependencies.**
28	- task-508 (frontmatter). It writes the houseplex floor that this card counts: the gfa_max_m2 revision behind formula:unit_count:increment_3 (staged Spec 78 note, item 7: "The count of hidden scenarios is task-507's").
29	- task-130 must fold first by the lane order (RR-0763 reading: 508 → 130 → 507). It shares the layer3-catalogue.logic.test.ts sha-pin block and the version-only generated group.
30	- The one capture of this card also records task-130's +4 rows per lot (PLAN §3).
31	
32	Files: scripts/lib/compute/compute-maxbld-scenarios.js, scripts/lib/compute/maxbld/catalogue.js, scripts/seeds/bylaw/building-types.json, scripts/compute-maxbld-scenarios.descriptor.json, src/tests/steps/compute_maxbld_scenarios/scenarios-not-buildable.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/layer3-catalogue.logic.test.ts, docs/specs/01-pipeline/78_optimal_lot_configuration.md, docs/reference/bylaw-layer2-input.json, docs/reference/maxbld-amendment-index.json, scripts/analysis/bylaw-validation/coa-expected/expected-172.json, scripts/analysis/bylaw-validation/coa-expected/expected-4d.json, docs/reports/storage-gates/MB-27L2-G-STOR.json, scripts/analysis/bylaw-validation/coa-expected/prereg-MB-119-1.json, docs/reports/panels/MB-119.json, docs/reports/golden/compute_maxbld_scenarios/post/standalone.json, docs/reports/witness/compute_maxbld_scenarios/post/standalone.trace.json, docs/reports/golden/compute_maxbld_scenarios/explained-diffs.json, docs/reports/golden/compute_maxbld_scenarios/recapture.json, docs/reports/loop-records/1/round-92.json, backlog/tasks/task-507 - McEngine-count-the-scenarios-hidden-because-nothing-fits-scenarios_not_buildable-the-count-cut-from-task-130.md
33	
34	**Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md):**
35	- RR-0758 (:3945): "TASK 130 - why doe we need to know the minimum units in a houseplex? we don't have a spot in a database table - we do need it - A. If we need it the answer is yes B. Yes"
36	- RR-0762 (:3969): "D1 yes, D2 yes Task 498 D1 yes D2 wide D3 a) yes b) No D4 a) yes b) yes Task 130 yes - make sure it is labelled with the right engine lane , dependancies and context from the other card.  Rate as high priority and ensure it is optimized - yes"
37	- RR-0763 (:3975): "yes - new cards - need the right labels and all the context, dependencies and run together with their parent card - no hald measures 1. task-498: raise to four review parts? 2. task-130: cut the houseplex floor and its migration into its own card? 3. Database run: one typed GO covering migration 338 and the new migration, if ready together? yess to all"
38	- RR-0544 (:2809), the clause on card size: "we also creating larger cards/tasks. This works better with out process so keep that in mind."
39	- RR-0775 (:4056): "- A (recommended): re-capture once on the test stack; no dev write now."
40	- RR-0779 (:4080): "do you need to make a card or something to remember your jobs because if you save to memory you will forget or not follow the right protocol - all approved"
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The run writes scenarios_not_buildable as Spec 78:556 and :1295 name it, for every scenario type
- [ ] #2 Tests first: the houseplex-below-2 lot and a lot narrower than its side setbacks are counted once each; a buildable scenario is not counted
- [ ] #3 No user-facing number and no page file changes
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
43	PLAN-507-v1. task-507: count the permitted scenarios whose principal envelope field is not buildable (records_meta scenarios_not_buildable)
44	Lane mcengine507, engine lane, type build. Execution provider: claude. Domain: Backend/Pipeline.
45	
46	## 0. Head and order
47	- Board head: 94b10dc423bf (read at this head this session).
48	- The task-508 lane was read at ed18c3ea3 plus its staged index (git show :<path>).
49	- Build order: task-508, then task-130, then this card (RR-0763 reading). The plan is written against the tree after both fold.
50	- Files this card shares with them, cited by section (trap 4: a running lane is changing them):
51	  - the step descriptor, `emits` block: task-508 stages a descriptor change (its setting key) but not `emits`;
52	  - Spec 78 §6.6 rule 8 and §P5.11: task-508 adds a P5.10 note, task-130 another;
53	  - layer3-catalogue.logic.test.ts, seed sha-pin block: task-508 and task-130 re-pin catalogue and switchboard, this card re-pins buildingTypes only;
54	  - the version-only group (bylaw-layer2-input.json, maxbld-amendment-index.json, expected-172.json, expected-4d.json, MB-27L2-G-STOR.json): every seed edit moves table_version (scripts/generate-bylaw-layer2-input.mjs:12-13, :76);
55	  - the four capture files, which task-508's MB118-RECAP job rewrites tonight.
56	- Not changed by either earlier card: the compute module, catalogue.js and building-types.json. The task-508 staged list was grepped and names none of them; the task-130 Files line names none of them.
57	- Every count and sha re-pin starts from the folded values of both cards.
58	
59	## 1. Rule quoted first
60	- Spec 78 §6.6 rule 8 (:556 at head): "a permitted scenario whose principal envelope field is `not_buildable:<clauses>` (e.g. a lot narrower than its two side setbacks) is **not shown as a scenario**. It is counted (`scenarios_not_buildable`) and never shown as a negative or zero size."
61	- Spec 78 §P5.11 (:1295 at head): "`scenarios_not_permitted` (by clause), `scenarios_not_buildable`, `scenarios_not_evaluated` (by reason)".
62	- The principal envelope field is gfa_max_m2. Task-508's staged Spec 78 note says: "built as the second revision of the principal envelope field gfa_max_m2" (staged 78:1236). On the garden-suite types the same figure is addon_main_gfa_m2, whose expression is `gfa_max_m2` (layer3-catalogue.json:294); the staged note (3) says it reads not_buildable 800.50(181) with gfa_max_m2.
63	- Precedent for a census declared as data: building-types.json:107-111 (`units_floor_census`), counted at compute :335-336.
64	- M-61: no id in code. The type and row pairs are data.
65	
66	## 2. What is built (the minimum)
67	1. **Data**, in building-types.json: `not_buildable_census` = { $comment, permission_row: "permitted", pairs: [ {type, permission_type, row} × 6 ] }.
68	   - Principal types: permission_type is the type itself, and row is gfa_max_m2.
69	   - Garden-suite types: permission_type is the `addon_of` type, and row is addon_main_gfa_m2.
70	   - Renovation types are not listed (DESC, Not in scope).
71	2. **Count.** `censusOf(rows, U, floorCensus, nbCensus)` (compute :316) gains `scenarios_not_buildable`. Per pair, it counts +1 when both of these hold within one lot's rows:
72	   - the permission_type's permission_row has status `permitted`;
73	   - the type's row has status `not_buildable`.
74	   - One scenario counts once, whatever other rows are also not_buildable.
75	3. **Plumbing.** The key is added to:
76	   - the census initialiser in oneParcel (:396), its copy list (:437), and the call at :436 (passing `L.seeds.buildingTypes.not_buildable_census`);
77	   - materializeParcels' matched object and sum list (:448, :455);
78	   - CORE_COUNTS (catalogue.js:15).
79	4. **Descriptor.** One `emits` entry: {key: scenarios_not_buildable, type: number, consumers: []}, the form of units_floor_refusals. compute() copies it into records_meta (:715).
80	5. **No exception path.** An absent declaration counts nothing, exactly as `fc` null does at :318, :336. A not_buildable row on a not_permitted type is not counted, by the rule's word "permitted".
81	6. **Spec 78.** One dated note (prior text kept) under §P5.11 records_meta counters, after task-130's note. It names the declaration, the pairs, the switch interplay (§6) and the counters left unbuilt.
82	7. **Not built.**
83	   - a switchboard row for the count (minimum first: a count changes no value; the declaration is the switch, §6);
84	   - the other §P5.11 counters (QUESTIONS 1);
85	   - the renovation types (QUESTIONS 2);
86	   - any admin display. The admin pipeline routes read records_meta (src/app/api/admin/pipelines/[slug]/route.ts, by grep), but whether they render an arbitrary key is UNVERIFIED.
87	
88	## 3. The capture question (the most important)
89	**This card triggers the whole-cohort witness re-capture. It cannot avoid it.**
90	- The gate: scripts/analysis/gates/witness.mjs:1030-1032. `if (trace.source_fingerprint !== currentFingerprint) { rows.push(\`FAIL:STALE:${slug}:${invocation}\`); continue; }`
91	- currentFingerprint is computed at scripts/analysis/step-validate.mjs:6196-6203 by `computeSourceFingerprint({ step, descriptorPath, notesPath, computePath })`.
92	- That function (scripts/analysis/capture-step-golden.js:341-355) hashes four files: the step file, the descriptor, the notes and the compute module.
93	- This card must edit two of the four:
94	  - the compute module (censusOf and the sum lists; nowhere else can sum a per-lot count);
95	  - the descriptor (`emits`; records_meta carries only declared emits, compute :715).
96	- No unfingerprinted placement exists. A data-only declaration still needs the compute module to read it.
97	
98	**Cost (named step J, below).**
99	- Duration: about 15 to 16 hours. INC6 run 1 was 6.24 h and run 2 5.99 h at 325 rows per lot (PRECHECK.md §6 item 2). At 419 rows per lot expect at least the 16 hours of the MB118 projection.
100	- The suite lock is held for the job's life, and lane station runs are held (the RR-0779 item 7 form).
101	- Storage: PRECHECK projects about 1,631 MiB against the 1,650 MiB line at 415 rows per lot (§6 item 1). task-130's +4 rows per lot add about 1%, about 1,640 MiB (my projection, UNVERIFIED). The job's STORAGE_OVER=report default applies (BRIEF.md line on the storage line).
102	- Migration 339 must be on the test stack. RR-0779 item 3 undoes it the morning after MB118, so job J re-applies it with `migrate --only=339` and undoes it after, unless dev has its GO by then.
103	
104	**Shared with task-130: yes, one run for both. No separate run is needed for task-130.**
105	- task-130 needs no capture of its own. Its plan says "No migration and no engine code" (task-130 card, PLAN-130-v3 header). Its Files line names none of the four fingerprinted files. So #44 stays PASS on its commit.
106	- Seed-only commits have landed without a capture before: MB-113 to MB-116 (JOB-PLAN.md:4).
107	- The capture at this card's commit runs on a tree that holds task-130's rows. It therefore records both cards, as MB118-RECAP records MB-113 to MB-116 (RR-0779 item 1). Its explained-diffs entry names task-130's +4 rows per lot and this card's records_meta key.
108	
109	**Shared with task-508: no.**
110	- Tonight's MB118-RECAP is pinned: its patch was pinned at 14:39 and the preflight met all its wanted values (PREFLIGHT-1500.out). It starts at 18:00 (RR-0778).
111	- This card has no reviewed plan. Adding it to that run would mean re-pinning the patch and reordering past task-130. Two test-stack runs is therefore the minimum on the test stack: MB118 tonight and job J here.
112	- The dev re-capture waits for the typed GO (RR-0775 reading). It can be one run covering task-508, task-130 and this card.
113	
114	**Joining this card into task-130 does not save a run**, because task-130 has none. It would also put task-130 (about 104,000 to 115,000, its §9) plus this card over the two-part bound. So no join.
115	
116	## 4. Data source and when it holds a value (trap 8)
117	- The count reads only the run's own emitted rows (censusOf over `out`, compute :436). It holds a value on every run that materializes at least one lot. An empty page returns 0 (:653).
118	- On the test stack it holds after job J. On dev it holds only after the dev re-capture under the operator's typed GO.
119	- The houseplex arm holds only while formula:unit_count:increment_3 (task-508) is on.
120	
121	## 5. Tests first (red, then green)
122	New file: src/tests/steps/compute_maxbld_scenarios/scenarios-not-buildable.logic.test.ts.
123	- SPEC LINK: Spec 78 §6.6 rule 8, §P5.11.
124	- Inputs are planted, in the forms of increment5-narrow-lot.logic.test.ts:18-33 and task-508's increment3-units-branches cases (e). There is no new fixture file.
125	- Lot 12389 (the card's text) is in no test or layer3 fixture (grep of src/tests/steps/compute_maxbld_scenarios and src/tests/fixtures/layer3: none). The planted 1-unit houseplex stands in for it, and job J's c3 prints the cohort count.
126	
127	Cases:
128	- **N1 data.** The declaration lists six pairs. Every row it names is a catalogue row carried by that type. The descriptor emits contain scenarios_not_buildable, and CORE_COUNTS contains it.
129	- **N2 houseplex below 2.** task-508's planted 1-unit houseplex with the permitted row `permitted` gives gfa_max_m2 not_buildable [800.50(181)]. censusOf counts 1. The detached_house rows of the same lot count 0.
130	- **N3 narrow lot.** Frontage below 2 × 0.45 m side setbacks makes buildable_width_m and gfa_max_m2 not_buildable on detached_house. Count 1. That gfa_max_m2 inherits not_buildable through rows.js:476 and :188 is UNVERIFIED, and N3 proves it.
131	- **N4 buildable.** The same type on a 12 m lot counts 0.
132	- **N5 not permitted.** A not_buildable headline with the permitted row `not_permitted` counts 0.
133	- **N6 once.** gfa_max_m2 and unit_area_m2 both not_buildable on one scenario count 1.
134	- **N7 garden suite.** The houseplex garden-suite type below 2 units with its addon_of type permitted counts 1 (staged task-508 note (3)).
135	- **N8 sum.** materializeParcels over two planted lots gives matched.scenarios_not_buildable = 2. compute() then puts it into records_meta via emits.
136	- **N9 switches.**
137	  - With formula:unit_count:increment_3 off, N2 counts 0 (the floor switch's off arm).
138	  - With the declaration removed, every case counts 0 (the census's off arm).
139	
140	Red and green:
141	- Red at commit B: censusOf has no key, so the expects of 1 meet undefined, and N1 fails on emits and CORE_COUNTS. The output is saved to docs/reports/lanes/<date>/mcengine507/red.out (exempt, rule-lists.json exempt list).
142	- Green at C. Each lock is proven both ways: N9 is the reverse direction.
143	
144	Re-pin:
145	- layer3-catalogue.logic.test.ts, the seed sha-pin block's buildingTypes entry (:66 at head). Hash only, a named move, computed from task-508's and task-130's folded file.
146	- No other count moves. Rows per lot stay 419 after task-130 (415 after task-508, PRECHECK §3; +4 by task-130 §5).
147	
148	Green by grep (trap 7):
149	- suite-unit-cap.logic.test.ts:71 (toContain, not an exact list);
150	- violations.test.ts:31-53 (single keys);
151	- option-runs.logic.test.ts:175;
152	- runner-plan.logic.test.ts:143.
153	- A grep for exact-key-list pins of the census, matched or emits objects found none.
154	- determinism, ring-audit and golden-25 pin no building-types sha (grep of their 64-hex pins).
155	- Any other red: STOP.
156	
157	## 6. Switch points
158	- **The census declaration.** Built arm: declared, six pairs. Off arm: absent, which counts 0. No code path differs.
159	- **Inherited value switches.** formula:unit_count:increment_3 (task-508; built arm on) and formula:buildable_width_m:increment_5 (built arm on) decide which rows are not_buildable. The count follows them and has no switch of its own (minimum first).
160	
161	## 7. Commits (no M-n, LC-n, R-XX, INV-n or BOOT-1 token in any message or trailer, cite-parse.mjs:31 class)
162	- **O1 (orchestrator, on the board):**
163	  - write the Files line;
164	  - the queue row MB-119 (next free id, .cursor/MCBYLAWS-QUEUE.md:27);
165	  - claim MB-119 and round-loop1-92;
166	  - plan review; OPT label after it passes (RR-0695).
167	- **A:** prereg-MB-119-1.json with the task file. It holds the expected counts N2 to N8, hand-derived. Message: `docs(69a_mcbylaw_register): MB-119 prereg 1, committed alone with the task file (task-507)`.
168	- **B:** the red test with the task file. Refused at N1 and N2; red.out is saved.
169	- **J (DB job, orchestrator, test stack only, RR-0775 form):** job MB119-RECAP in the MB118-RECAP folder form.
170	  - Pin the lane's staged C patch.
171	  - c1: checks and a copy of the start state.
172	  - c2: `migrate --only=339` if absent, then the whole-cohort capture, two runs.
173	  - c3:
174	    - run 1 = POP|0|moved (no new key: rows per lot 419 = MB118's 415 + task-130's 4, every key kept);
175	    - run 2 = POP|0|0;
176	    - records_meta.scenarios_not_buildable is printed;
177	    - storage is reported.
178	  - c4: release.
179	  - Morning: undo 339.
180	  - Cost about 16 hours overnight, suite lock held, idempotency lens seat first.
181	  - It writes the 4 files (the golden post, the witness trace, explained-diffs.json re-authored, recapture.json with its why). `_catalog.json` stays out (RR-0779 item 4).
182	- **C:** order is:
183	  1. building-types.json;
184	  2. compute module;
185	  3. catalogue.js;
186	  4. descriptor emits;
187	  5. the sha re-pin;
188	  6. the generators (§8);
189	  7. the Spec 78 note;
190	  8. the panel MB-119;
191	  9. the 4 capture files from J;
192	  10. loop record round-92, last.
193	  - #44 must PASS. step-validate --staged and gate --ci pass first.
194	  - Subject: `feat(78_optimal_lot_configuration): MB-119 the count of permitted scenarios hidden as not buildable (task-507)`.
195	  - The message carries the DB-job paragraph (test stack 127.0.0.1:55322, rows carry the test stack's lot stamp).
196	  - Trailers: Spec-diff, Operator-Ruling, McBylaws-Task, Task.
197	- **After C:** the station suite, the output review, a grounder with Observability and Reality-Check, close BUILT, fold as a merge.
198	
199	## 8. Generated outputs (trap 2)
200	| output | generator |
201	|---|---|
202	| bylaw-layer2-input.json | node scripts/generate-bylaw-layer2-input.mjs --write (table_version: building-types.json is under scripts/seeds/bylaw, :12-13) |
203	| maxbld-amendment-index.json | node scripts/analysis/phase3/generate-amendment-index.mjs --write |
204	| expected-172.json, expected-4d.json, MB-27L2-G-STOR.json | the table_version re-bind, the task-130 §6 form |
205	| golden post, witness trace | the capture script in job J |
206	| loop record round-92 | node scripts/analysis/mcbylaws-loop/loop-gate.mjs, written once, last |
207	
208	- Run with --check and expect no change: the Spec 133 handbook, maxbld-field-lineage, report-v2 decl and catalogue-fields, the field inventory.
209	- If any of them moves: STOP and re-plan. They are not on the Files line.
210	
211	## 9. Migrations, settings, report fit, rows per lot
212	- **Migrations:** none. Migration 339 (task-508) must be present on the test stack for J. Dev waits for the operator's typed GO (RR-0763 (3)).
213	- **Setting keys:** none. The count reads no logic variable. The declared-name throw (scripts/lib/step/config.js:38-44) is not reached by this card.
214	- **Report fields:** none bind. No stored row is added. The count is a records_meta value for the admin side and the audit only.
215	- **Rows per lot:** 415 (task-508) → 419 (task-130) → 419 here (+0).
216	
217	## 10. Size (Spec 137:209), a GUESS calibrated +15% (task-495 measured +15.3%, task-130 §9)
218	| part | chars |
219	|---|---|
220	| compute module | ~4,000 |
221	| building-types declaration | ~2,000 |
222	| catalogue.js + descriptor | ~800 |
223	| new test | ~12,000 |
224	| sha re-pin | ~600 |
225	| Spec 78 note | ~3,000 |
226	| version-only group | ~5,400 |
227	| prereg + panel | ~8,000 |
228	| captures: golden post (one line of 13,985 chars rewritten), trace (lines of ~12,000 and 3,000), explained-diffs (~116 lines in 517df6c22), recapture | ~70,000 |
229	| total ~106,000, calibrated | ~122,000 |
230	
231	- Two parts: part 1 is code, data, test and notes, about 41,000. Part 2 is the captures, about 80,000.
232	- Stop at C over 160,000.
233	
234	## 11. Risks
235	- The storage line (§3).
236	- A 16-hour job with someone needed in the morning.
237	- The run gate may skip run 1 if no upstream row has moved (PRECHECK query 12). Check it at the job's preflight.
238	- N3's propagation is UNVERIFIED.
239	- The task-130 rows have not been captured until J. If task-130's plan ever gains engine code, it needs its own run.
240	
241	## 12. UNVERIFIED
242	- the gfa_max_m2 propagation on a narrow lot;
243	- the garden-suite pair's permission reading;
244	- the admin display of arbitrary records_meta keys;
245	- whether the loop gate requires the prereg and panel for a census-only card (the task-508 form is followed);
246	- the 419-row storage projection;
247	- MB-119 and round-92 until claimed.
248	
249	Known traps: Spec 137 §7.6 sha256:dd765dcdab10
250	1: applies, §5: only the buildingTypes sha pin moves, at C only; rows per lot 419 carried from task-130, none moved twice.
251	2: applies, §8 table and the Files line: version-only group with its generators, capture files from job J.
252	3: applies, §7: MB-119 only; the token classes named for every message and trailer.
253	4: applies, §0: head 94b10dc423bf; files task-508 and task-130 change are cited by section only.
254	5: not applicable, the card adds a records_meta counter and no page-table key or response field.
255	6: not applicable, the only added file is a test, outside the client component globs (chk3-nothing-new.mjs:4).
256	7: applies, §5: grep found no exact-list census pin; the green-by-grep list and the one re-pin are named.
257	8: applies, §4: the run's own emitted rows; test stack after job J, dev after the GO.
258	9: applies, §7 J: explained-diffs and recapture re-written by J; _catalog.json is written by the capture script and left out of the commit (RR-0779 item 4).
259	10: applies, the Files line is only in the Description; this plan refers to it.
260	11: applies, §7 C: loop record round-92 written once, last.
261	12: not applicable, the card changes no page, screen or other user interface at any width.
262	13: not applicable, the card adds no copy, placeholder or no-value text anywhere on any surface.
263	14: applies, §2 item 7: task-130 §10 "The count: task-507" and task-508's note (7) carried; the other §P5.11 counters and the renovation types are named as not built.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-04 (M-246, prior text kept; RR-0762 · task-507 · Backlog; operator, verbatim: "D1 yes, D2 yes Task 498 D1 yes D2 wide D3 a) yes b) No D4 a) yes b) yes Task 130 yes")

2026-12-04 RR-0786 a (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4122): the operator rules that this card builds all five Spec 78 P5.11 scenario counters (scenarios_computed, scenarios_permitted, scenarios_not_permitted by clause, scenarios_not_buildable, scenarios_not_evaluated by reason), so one overnight capture covers them. The two breakdown counters (by clause, by reason) are DESIGNED in the plan first; if they do not fit the census pass or the size bound they come back to the operator. Plan v1 (~/Buildo-scratch/lanes-20261204/planners/raw-507-v1.txt) is superseded on scope: plan v2 owed, then plan review. The capture is a second overnight test-stack run with its own tracking card and start-time ruling; it also records task-130's 4 rows per lot.

Dated note 2026-12-04 (M-246, prior text kept; RR-0786 · task-507 · Backlog; operator, verbatim: "This is approved as well.")
<!-- SECTION:NOTES:END -->
