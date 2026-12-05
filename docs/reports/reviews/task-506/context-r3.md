# Review context for task-506 (no plan id) written 2026-12-04 by backlog-brief.mjs (round 3)

## Task
task-506 Committee of Adjustment answer on the report page: the read and the answer to Did the neighbours build bigger (the page half cut from task-500, built directly after it)
status: RUNNING · milestone: m-3 · assignee: @lane-mcreport506 · labels: LANE-REPORT, McFrontend

## Description
What it brings: the report page answers "Did the neighbours build bigger?" for Options 1 to 5 and 7, on web and on the phone. The answer counts the decided Committee of Adjustment applications near the lot that belong to the option's family: how many were approved, how many were refused, and how far the search reached. The values come from the stored applications and the reach settings, and the server writes the sentence. Options 6 and 8 show Not yet available, and so does any lot whose settings or read are missing. This was commit 4 of task-500's first plan. RR-0748 cut it from task-500 and RR-0755 made it its own card. RR-0762 D1 lets this card run to three review parts, so commits 0 to 2 are all built here.

What a person sees, option by option. The reach is printed in both units by the one length rule (src/lib/report-projection/format.ts:60-62; Spec 126 items 14 to 18, task-500). The sample sentences use the starting reaches of migrations/338_nearby_coa_reach_settings.sql:20-26:
- Options 1 and 2 (detached house): "At least 3 nearby applications to build bigger were approved within 1,312.3 ft (400.00 m), some with conditions. 1 were refused."
- Option 3 (houseplex, 1,000 m): the same sentence for the houseplex family, "within 3,280.8 ft (1,000.00 m)". The question and the answer are new on this card.
- Option 4 (secondary suite, 400 m), Option 5 (garden suite, 750 m, "2,460.6 ft (750.00 m)") and Option 7 (renovation that expands the envelope, 400 m): the same answer for their families. These cards newly show the "By-law variances" heading, "Can you build bigger?" and the neighbours question. On Options 4 to 8, "Can you build bigger?" reads "Not yet available" (RR-0762 D2). Options 1 to 3 keep "not yet estimated".
- Options 6 and 8: the same block, with "Not yet available" for the neighbours answer. These options have no family.
- No approved application but some refused: "No nearby applications to build bigger were approved within {reach}. {refused} were refused."
- No decided application at all: "We found no decided {family} applications within {reach} in the City records we could classify."
- When a since date is set (not 0), each sentence also prints " since {date}" right after the reach.
- Until migration 338 runs on dev (task-143), and on any lot with no centroid, a failed or timed-out read, or a bad contract pattern, the answer reads "Not yet available". The report still loads.
- An admin sees the same page in the live preview. The lineage also gives the reason: the bad setting keys, a missing centroid, or a failed read.
- The landing sample shows a ruled sentence with the numbers of one named stored sample, on all eight options, in place of "Yes. 2 nearby approvals built bigger.".
- On the phone and on web at 375 px, the sentence wraps inside the existing question box. Tablet and wide use the same one column. No renderer code changes.

type: build

Lane: mcreport506, the report lane (LANE-REPORT). Priority high. It is sorted directly after task-500 and launches as soon as task-500 folds (RR-0755). The orchestrator sets the optimization label only after this plan review records PASS (RR-0695).

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md):
- RR-0762 (:3968, words :3969, ruled :3971): "D1 yes, D2 yes ...". task-506 D1 yes: three review parts. This is the card's one size ruling (S137:209). D2 yes: Not yet available on Options 4 to 8 in place of not yet estimated (the pending.available text, RR-0661).
- RR-0755 (:3923): "yes. create the successor card ensure all the details from the task 500 are present - also specificy the lane - optimization etc. and priority to ensure we dont build one and forget the other - they need to be built together one after the other". Reading (:3926): same lane (report), high priority, sorted directly after task-500, depends on task-500, launches as soon as task-500 folds. The optimization label is set only after its plan review passes (RR-0695).
- RR-0748 (:3881): "can you load up the mock 8 for me. task 495 y task 500 sure.  Task 501 - I have no idea about this! Child process for what? what are we talking about? does it meet the five principles?" Reading (:3884): task-500 is cut after commit 3, and commit 4 is this card.
- RR-0751 (:3899): "yes to both ...". Item 1 (:3900): the full station suite runs before the output review.
- RR-0667 (:3418): "ASK 1 approved. ... DEFAULTS APPROVED". ASK 1 is the coa_neighbours source. DEFAULTS covers PLAN-487-v1 Q3 (the none-approved sentence), Q4, Q6 (Options 6 and 8 show Not yet available) and Q7 (read at open) (~/Buildo-scratch/lanes-20261201/mcreport487/PLAN-487-v1.md:534, :535, :540, :541).
- RR-0706 (:3639): "They all get the same treatment even the About the Lot". By reading, the reach in both units rests on this ruling and on task-500's Spec 126 note (items 14 to 18), which rests on FE-44 and the queue note at .cursor/MCFRONTEND-QUEUE.md:799.
- RR-0661 (:3376): "A1 yes A2 yes ...". A2 is the text "Not yet available" for a value that has no stored value.
- RR-0668 (:3423): "... the landing page the numbers just need to match asample report".
- RR-0646 (:3300): "... the report should be a schema and match to the existing database fields ...".
- RR-0655 (:3348): "1 decided only 2. Add it? if we have it ...".
- RR-0656 (:3352): "... 3. yes - here were are referring to expanding the envelope for the renovation scenario - still need the same COA approach as the other options ...".
- RR-0685 (:3533), RR-0686 (:3539), RR-0690 (:3559), RR-0691 (:3564): the five families and the patterns. task-500 built them (coa-neighbours-contract.json).
- RR-0634 (:3243): the frozen round 4 mock (Daylight B).
- RR-0693 (:3574): "1 yes 2 yes". RR-0731 (:3786): "... all tasks should have lane labels ...". RR-0732 (:3792): "yes yes (RR-0693)".

Replaces (RR-0693): commit 4 of PLAN-500-v1. That is section 12 of PLAN-500-v3, "Carried to task-506".

Plan: PLAN-506-v2 (the plan review round 1 is folded in; RR-0762 settles the five conflict ids).
- Queue row MF-110, stage 2. Pre-registration prereg-MF-110-3, round 241. No new register id: the source row FE-65 is task-500's.
- Size (GUESS): about 118,000 characters raw. Calibrated, that is about 150,000 by task-500's measured ratio and about 195,000 by the older one, so two to three review parts. RR-0762 D1 allows three. The hard stop is 240,000 measured.

Acceptance:
1. Options 1 to 5 and 7 show the ruled answer on web and on the phone, with the reach in both units, and with " since {date}" only when the since date is not 0 (T6, T8, the props tests).
2. Options 6 and 8 show Not yet available for the neighbours answer. So does any option whose settings, centroid or read are missing, bad or timed out, and the report still serves (T6, T8).
3. "Can you build bigger?" reads Not yet available on Options 4 to 8 (RR-0762 D2) and "not yet estimated" on Options 1 to 3 (T8).
4. Exactly one nbr.answer part shows per option, and a response with no nbr flag shows no answer line (T8, buildPage).
5. The sentence wraps inside the question box at 375 px (T8, report-page.ui.test.tsx).
6. The three sentences and the property case hold: the reach is always printed and exactly one of three sentences is used (T6, T7, report-neighbours.property).
7. The landing sample carries one named sample's numbers on all eight options and passes the web-landing scan.
8. The McFront proof canaries a to f (fe.15) are green, and each planted defect in a temp copy exits non-zero.
9. The kept-green list of plan section 4 is green at C2, and the full station suite passes before the output review.

Not in scope:
- task-500's work: the neighbours family, the Spec 126 note, the coa_neighbours source, its contract file and its register row.
- The project cards strip, Most recent and Swipe, Option 2's pointer, the How? steps and the McTest row. These go to a later card (questions 2 to 4).
- The "Can you build bigger?" answer itself (task-188). This card changes only its pending text on Options 4 to 8.
- Migration 338 on dev and the database jobs (task-143). The pilot read on lot 173273.
- Q-A's by-law rows (question 5).
- The live web mount (task-287).
- Production.

Depends on: task-500, which must be folded. This card reads task-500's contract file, its binding source and its widened family. Real values appear on dev only after migration 338 runs (task-143). task-495 and task-501 are folded on the board (508dbef03, 9efccddf6). Shared paths: task-130 (LATER, card B's successor on the engine lane) also holds the decl, the reference schema docs, the landing sample, the page and report goldens and the customer-report-compute test. Whichever card folds second takes the board's side of the landing sample and the goldens, then re-runs plan section 6 steps 2, 3, 8 and 9 and the phone tests.

Files: backlog/tasks/task-506 - Committee-of-Adjustment-answer-on-the-report-page-the-read-and-the-answer-to-Did-the-neighbours-build-bigger-the-page-half-cut-from-task-500-built-directly-after-it.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-110-3.json, docs/reports/panels/MF-110.json, src/lib/report-projection/read-stored.ts, src/lib/report-projection/project.ts, src/lib/report-projection/format.ts, src/lib/parcels/report-page.ts, src/lib/parcels/report-compute.ts, src/lib/parcels/report-record.ts, scripts/surfaces/_schema/report-page.json, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/seed-report-v2.mjs, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/_schema/report-presentation.json, docs/reference/maxbld-report-v2-schema.md, docs/reference/maxbld-report-v2.sample.json, docs/reference/maxbld-report-v2.schema.json, docs/reference/maxbld-report-v2.types.ts, scripts/steps/_schema/src-sql-ledger.json, scripts/steps/_schema/consumer-registry.json, docs/specs/01-pipeline/55_source_parcels.md, docs/specs/01-pipeline/43_chain_sources.md, docs/specs/00-architecture/00_system_map.md, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/, src/tests/factories.ts, src/tests/db/coa-neighbours.db.test.ts, src/tests/customer-report-read.logic.test.ts, src/tests/customer-report-compute.logic.test.ts, src/tests/report-compute-phases.logic.test.ts, src/tests/report-most-space.logic.test.ts, src/tests/report-record.infra.test.ts, src/tests/parcels-tracked.infra.test.ts, src/tests/steps/compute_maxbld_scenarios/increment5-fitted-family.logic.test.ts, src/tests/admin-report-preview-live.logic.test.ts, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/report-page.ui.test.tsx, src/tests/surfaces/report-neighbours-source.logic.test.ts, src/tests/surfaces/report-shell-fields.logic.test.ts, src/tests/property/report-neighbours.property.test.ts

## Acceptance criteria

## Implementation Plan
#### PLAN-506-v2: task-506, the stored neighbours read and the answer to "Did the neighbours build bigger?" on the report page (commit 4 of PLAN-500-v1; section 12 of PLAN-500-v3)

Known traps: Spec 137 §7.6 sha256:dd765dcdab10

**Launch gate.** This card launches only when task-500 is folded. Its cites into task-500's files were read on wf2/mcreport500 at f4c4bda6f (BUILT, closing, not folded). Read-only, I read what task-500 actually landed, not what its plan promised. Every cite marked "re-read after task-500 folds" points into a file task-500 creates or changes. The lane re-reads those cites at launch and corrects any that moved by dated note.

Head: 2f67d14bdc23007858010fc401f6a46d1d479606 (wf2/board). task-495 (508dbef03) and task-501 (9efccddf6) are folded. I re-read every board cite at this head. Since v1's head ee9de0d7b, the only cited code that moved is src/lib/parcels/report-compute.ts (task-501): computeLot is now :95 and its projectStoredPage call is :128. This was a read-only plan: nothing was written, run or tested.
- Lane: mcreport506. Type: build. Domain: Cross-Domain (the stored read, the projection, the page table, the page texts and generated files; no renderer code).
- Queue row: MF-110, stage 2 (section 13).

Short names:
- MD = ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md
- S126 = docs/specs/02-web-admin/126_maxbld_surface_standard.md
- S135 = docs/specs/02-web-admin/135_mcfrontend_decisions_register.md
- HB = docs/specs/02-web-admin/136_mcfrontend_handbook.md
- S137 = docs/specs/00-architecture/137_mcqueue.md
- RP = scripts/surfaces/_schema/report-page.json
- PT = scripts/surfaces/_schema/report-v2-seed/page-text.json
- CT = scripts/surfaces/_schema/coa-neighbours-contract.json (landed by task-500 in 99c440350)
- NYA = the ruled text "Not yet available" (PT:103 pending.available; RR-0661 A2)
- V3 = ~/Buildo-scratch/lanes-20261204/planners/PLAN-500-v3.md (the plan on task-500's card)

#### 0. Order, shared files and what task-500 leaves for this card

Cite re-point (round 1): every PLAN-500-v2 cite is re-pointed to PLAN-500-v3 and to what task-500 landed. v3 has no commit 4; its section 12 (PLAN-500-v3:331-362) lists what this card carries. Each item is mapped in section 14.

What task-500 landed (wf2/mcreport500 at f4c4bda6f; re-read after task-500 folds):
- CT (99c440350):
- members ["answer"] (:4);
- rules neighbours_answer → coa_neighbours (:5-7);
- the five families as an array of entries, each with id, include, includeAny, exclude, reach_key and text (:8-62);
- options o1 to o5 and o7 (:63-70);
- patterns (:71-74);
- template keys (:75-81);
- the seven setting names (:82-90).
The page field source is coa_neighbours:answer.
- scripts/surfaces/_schema/binding-sources.json: the source coa_neighbours, register FE-65, resolver contract_id, file CT. The source count is nine.
- scripts/analysis/report-schema.mjs: readNeighboursContract (:62-66), its loadInputs entry (:86) and the RS-1 member check (:170). This answers v1's "needs the loadInputs reader".
- src/lib/report-projection/neighbours.ts:
- NeighbourRow :20-35 (variances and permits required);
- NeighbourVariance :38-48;
- NeighbourPermit :51, with work optional;
- NeighbourFilterField :55, with permit_work;
- selectNeighbours :153;
- NEIGHBOUR_SETTING_KEYS :211 and NEIGHBOUR_REACH_KEYS :222;
- neighbourSettings :271, which reports centroid:missing at :294;
- the reach test at :183 keeps a row whose distance_m is at most the reach.
Deviation recorded on task-500's card: a pattern that does not compile now returns bad, naming approved or refused, for every family. This card reads that as NYA on every family option, with the lineage naming the pattern.
- S126 dated note at :1211, items 14 to 18: the five families, the fifth reach key, since as YYYYMMDD with 0 for all years, cards_max, the widened refused pattern, the reach in both units, and the none-approved sentence. The both-units queue note it cites is .cursor/MCFRONTEND-QUEUE.md:799.
- S135: the FE-65 row (:87, RULED, lock src/tests/surfaces/report-neighbours-source.logic.test.ts). Next free id is FE-66 (:17).
- src/tests/surfaces/report-neighbours-source.logic.test.ts (T3). This card adds the projection pairing case to it.
- The second deviation recorded on task-500's card: report-v2.decl.json's provenance line moved (seed-report-v2.mjs:567 hashes binding-sources.json), so each golden moved two fingerprint lines. A fold that moves binding-sources.json or the decl therefore runs seed-report-v2.mjs --write before the captures.

Holders of shared generated files (no line is cited in their files; trap 4):
- task-495 and task-501 are folded. Question 6 of v1 falls away: report-compute.ts is on the board and :128 is cited.
- task-130 (LATER, MF-116 on its card) is a third holder of report-v2.decl.json, catalogue-fields.json, the reference schema docs, web_landing.sample.json, the page and report goldens and src/tests/customer-report-compute.logic.test.ts (its card's Files line and its table at :235, :258, :260).
- Whichever card folds second re-runs section 6 steps 2, 3, 8 and 9 and the phone tests. Nothing is hand-merged (S137:218).
- task-130's own MF-116 id clash is for its card to fix.
- Fold note (from today's second fold of task-495): on a second fold, the landing sample and the goldens start from the board's side, before any capture runs. Then seed-report-v2.mjs --write and the captures run. The two fold-time checks are report-page-capture --check and generate-surface-registry --check.

Cites at this head that this card changes:
- src/lib/report-projection/read-stored.ts:
- PARCEL_SQL :33;
- the MB-93 guards :45-48;
- readLotFacts :144;
- "A thrown query propagates" :155;
- readStoredPage :157;
- readStoredRecord :180.
- src/lib/report-projection/project.ts:
- ProjectInput :86;
- Source :90;
- the MB-93 kind check :130-131;
- the data_date pairing :133;
- the known rules :136;
- the footer template :194-196;
- BOUND_FIELDS and RECORD_SHAPE_SHA :205-212 (catalogue only, so the shape sha does not move);
- the value loop :297-335;
- the flags :346.
- src/lib/report-projection/format.ts: int :58-59, len_ft_m_paren :60-62, DATA_DATE_RULE :87; formatDateDmyFixed is passed by project.ts (:28, :310).
- src/lib/parcels/report-page.ts: readCustomerRecord :61-65.
- src/lib/parcels/report-compute.ts: computeLot :95, the projectStoredPage call :128, phases :131-134.
- src/lib/parcels/report-record.ts:
- RECORD_TIMEOUT_SETTING :40;
- TIMEOUT_SET_SQL :43;
- readRecordTimeoutMs :161, not exported today.
- src/lib/admin/report-preview-live/stored-page.ts:70 is the only caller of readStoredPage. src/lib/parcels/tracked.ts:186 calls readStoredRecord with no neighbours and stays unchanged.

No database step on this card. T10 is run by the orchestrator only, on a throw-away container.

#### 1. Rulings (verbatim in the Description; MD lines)

- RR-0762 (:3968, words :3969, ruled :3971), today:
- D1 yes: three review parts. This is the card's one size ruling (S137:209), so C0 to C2 are all built here and the size stop and the successor-card step fall away (section 8).
- D2 yes: "Can you build bigger?" on Options 4 to 8 reads NYA (pending.available, RR-0661), not "not yet estimated".
- RR-0755 (:3923, reading :3926): this card, its lane and its order.
- RR-0748 (:3881, reading :3884): the cut of task-500 after commit 3.
- RR-0751 (:3899, item 1 :3900): the station suite runs before the output review.
- RR-0667 (:3418): ASK 1 (the source). DEFAULTS covers PLAN-487-v1:
- Q3 (:534): the none-approved sentence. It is new text, not S126 item 13; task-500 quotes it in S126 item 18.
- Q4 (:535).
- Q6 (:540).
- Q7 (:541): read at open, never stored in the record.
- RR-0706 (:3639): the reach in both units, by reading, now written in task-500's S126 note (items 14 to 18, resting on FE-44 and MCFRONTEND-QUEUE.md:799).
- RR-0661 (:3376) A2: NYA. RR-0668 (:3423): the landing numbers match a sample report.
- RR-0646 (:3300), RR-0655 (:3348), RR-0656 (:3352), RR-0634 (:3243).
- RR-0693 (:3574), RR-0695 (:3583), RR-0731 (:3786), RR-0732 (:3792).

#### 2. Rules quoted first

HB:
- fe.05 (:46) "no maths in the UI".
- fe.06 (:49) "Honest display".
- fe.15 (:76) the McFront proof canaries a to f "are in the plan's acceptance criteria".
- fe.18 (:85) "every displayed field binds to a source in the closed set".
- fe.31 (:124) the reuse rule.
- fe.33 (:130) "One render smoke per archetype per platform".
- fe.34 (:133) one page-tree contract.
- fe.44 (:163) "store METRIC only. The page producer sends each number pre-formatted in both units".
- fe.54 (:193) "An unhandled state is a FAIL".

HB :169 is fe.46 "Libraries". It is not a binding rule. The new binding's ruling is RR-0667 ASK 1 under fe.18 (FE-65).

S126:
- item 12 (:1197-1203): "The reach, and any date window, is always printed. "Decided" is keyed on the classified decision text only".
- item 13 (:1205-1207): the some sentence and the zero sentence.
- items 14 to 18 (task-500's note, :1211 on its branch; re-read after task-500 folds).

S135 status:
- RULED: FE-05 :27, FE-06 :28, FE-18 :40, FE-31 :53, FE-34 :56, FE-54 :76, and FE-65 (:87 on task-500's branch, RULED once folded).
- OWED, never named in a message: FE-39 :61, FE-44 :66, FE-46 :68.

#### 3. What the page shows (field table; every shown number is bound to a stored field)

| Shown | Source | When it holds a value |
|---|---|---|
| "Did the neighbours build bigger?" | content q.neighbours (PT:36) | always |
| Answer sentence (o1, o2, o3, o4, o5, o7) | New decl field nbr_answer, source coa_neighbours:answer, rule neighbours_answer. A server-filled page template in the footer form (project.ts:194-196); pairing in the :133 form. | The seven logic_variables settings pass neighbourSettings (neighbours.ts:271); the lot has a centroid (parcels centroid_lat and centroid_lng, migrations/016_parcel_centroids.sql); the family result is not bad; the read did not throw or time out. |
| {approved} / {refused} | The family's decided coa_applications rows in reach, one per application_number (selectNeighbours, neighbours.ts:153). Rule int (format.ts:58-59). | Stored coa rows, counted by the server. |
| {reach} | logic_variables nearby_coa_reach_m_<family key from CT>: the reach_key of the family entry in CT, so the garden suite reads nearby_coa_reach_m_rear_suite. Rule len_ft_m_paren (format.ts:60-62): "1,312.3 ft (400.00 m)". | After migration 338 runs on dev (task-143 GO). |
| {since} | nearby_coa_since_date. The slot is filled from nbr.since only when nearby_coa_since_date is not 0, in the footer date form (formatDateDmyFixed, project.ts:310). 0 means all years and the slot is empty. | Same. |
| {family} (zero sentence only) | content nbr.family.<id>, digit-free: detached house, houseplex, secondary suite, garden suite, addition. | Always. |
| NYA in place of the answer | pending available. The why names the owner task task-143 (migration 338 settings) and the read. | When any condition above fails. |
| o6, o8 answer | pending available. The why names the owner task task-487 (no family; PLAN-487-v1 Q6, RR-0667). | Always. |
| "Can you build bigger?" answer | o1 to o3: unchanged pending estimated. o4 to o8: pending available, NYA (RR-0762 D2), with the why naming the owner task task-188. | Not on this card. |
| Most recent, Swipe, project cards (o1); pointer (o2) | Unchanged pending parts. | A later card (questions 2 to 4). |

Templates in PT, all digit-free (the B2 audit, admin-report-preview-live.logic.test.ts:208-262). Each carries a {since} slot in nbr.answer.some, nbr.answer.none_approved and nbr.answer.zero, right after {reach}:
- nbr.answer.some: S126 item 13 with "{reach}{since}" in place of "{reach} m".
- nbr.answer.none_approved: "No nearby applications to build bigger were approved within {reach}{since}. {refused} were refused."
- nbr.answer.zero: S126 item 13 with "{reach}{since}".
- nbr.since: " since {date}".
- The five family words.
- T6 pins the with-date and without-date sentences.

Which template is used:
- approved ≥ 1: some.
- approved 0 and refused ≥ 1: none_approved.
- no decided rows: zero.
- The reach is printed in every case.

**Showing the answer or NYA.** The answer and its NYA twin are two parts of role nbr.answer. Each has a `when` on a new closed flag pair, nbr_read_<o> and nbr_unread_<o>. That is 12 flags in RP "flags" (RP:9-21).
- The flag pairs are built from a list of the six family options (o1 to o5 and o7), not ALL_OPTION_IDS. That list is the keys of CT options.
- This is the existing flag mechanism (core.ts:477-481). The part-level precedent is RP:508 (tag when most_space_o1).
- Each pair is a total function of one result. nbr_read_<o> is true exactly when that option's family result is present and not bad. nbr_unread_<o> is its negation, so no third state exists. An undefined neighbours result gives read false and unread true (T6 case).
- core.ts:511 and :545 drop parts that are not shown, so one visible part renders. Core has no role-uniqueness rule (core.ts:509-545 checks duplicate value keys only), so the pair stands. If it were ever refused, the fallback is one value part whose projected value is the NYA text (pending.available), never the dash that core.ts:531 prints for an empty value. It is pinned in T8 before lock: the pair shows exactly one part.
- o1 and o2 nbr.answer change from pending classified to the pair. pending.classified stays in use by the other nbr parts (nbr.recent, the swipe, the cards).
- Every new NYA twin carries an owner task in why, as report-shell-fields.logic.test.ts:51 asks. A one-line check is in T8.

**Layout (trap 12): no renderer change.**
- Web: ReportPage.tsx :243 turns the variances block on with var_label. The neighbours QA box is at :259-270.
- Phone: ReportBinding.tsx :297 turns the variances block on. The neighbours QA box is at :268-277.
- RP:
- o3 (:1772) gains nbr.q and the nbr.answer pair.
- o4 (:2233), o5 (:2300) and o7 (:2400) gain var_label, bigger.q, bigger.answer (pending available), nbr.q and the nbr.answer pair.
- o6 (:2350) and o8 (:2450) gain the same, with bigger.answer pending available and one nbr.answer pending available.
- o1 (:1066) and o2 (:1750) replace their single pending classified nbr.answer with the pair.
- Briefs reused: B11, B12, B14.
- At 375 px the sentence wraps inside the QA tile. This is asserted in T8. Tablet and wide use the same one column (RR-0661, as v1).
- Daylight B tokens are unchanged.
- The mock's "Yes, 12 did (within 400 m). 3 refused." is replaced by the ruled copy (RR-0667 DEFAULTS).
- RP's $comment (RP:2) is one line of 5,358 characters, and PT's $comment is one line of 2,992 (MEASURED). Neither is rewritten. The dated note sits in the commit and the prereg.

#### 4. Tests first (red at the parent, then green), named per commit

C1 (the read):
- **T10** src/tests/db/coa-neighbours.db.test.ts (new):
- 399 m is in, exactly 400.000 m is in (neighbours.ts:183 keeps distance_m at most the reach), and 401 m is out.
- East-west edge rows: 399 m due east and due west are in, which proves the widened longitude span.
- The bounding box never drops an in-reach row.
- The lot's own application is out.
- A duplicate application_number gives one card.
- The statement is static and parameterised.
- A statement that passes the timeout gives the logError and NYA path.
- Written by the lane and run only by the orchestrator on a throw-away container (npm run test:db). Red: the file does not typecheck at the parent, because readCoaNeighbours is not exported.

C2 (the projection and the page):
- **T6** src/tests/customer-report-read.logic.test.ts:
- The flags pins at :167 and :180 gain the 12 flags.
- The query-sequence pin customer-report-read.logic.test.ts:302-307 (expect(calls).toHaveLength(4)) is re-pinned once. It names the neighbours calls (REACH_SQL, NEIGHBOURS_SQL and the timeout statements) after the record read, with a dated comment and the prior pin kept. The no-neighbours reads (tracked, readStoredRecord without the option) keep the 4-call shape.
- The scripted pool gains REACH_SQL and NEIGHBOURS_SQL matchers placed before :128. :128 answers any logic_variables text with one keyless row. The new matchers give seven keyed rows and planted coa rows. A script without them stays for the tracked and no-neighbours cases.
- A planted read gives the some, none_approved and zero sentences, with the reach in both units, each with and without a since date.
- Bad settings give nbr_unread true and no value.
- An undefined neighbours result gives nbr_read false and nbr_unread true.
- A throwing or timed-out neighbours read still serves the report (logError, nbr_unread).
- A hidden option has no parts.
- The fence at :343-365 stays green. '@/lib/logger' passes BAD_IMPORT (:345). No file text holds a write verb (:352), comments included. So SQL comments and dated notes in read-stored.ts, project.ts and format.ts must avoid the capitalised INSERT, UPDATE, DELETE and TRUNCATE.
- src/tests/report-most-space.logic.test.ts: report-most-space.logic.test.ts:47 is re-pinned to the most_space_ keys only (filter by prefix), once, with a dated comment and the prior pin kept. src/tests/property/report-most-space.property.test.ts reads no flags (its one flags hit is the comment at :1), so it stays unchanged.
- **T7** src/tests/admin-report-preview-live.logic.test.ts:
- The :134 rule set gains NEIGHBOURS_RULE (once).
- The B2 audit (:247-262) stays green: no digit in a new text, and the scanned count stays ≥ 90.
- The lineage names the neighbours reason.
- **T8** src/tests/surfaces/report-page.logic.test.ts and report-page.ui.test.tsx:
- The o3 to o8 parts.
- Pinned before lock: the pair shows exactly one part.
- A buildPage test: a response with no nbr flag shows no answer line (fail closed). It sits beside the T6 test that the projection always sends the pair.
- o6 and o8 read NYA for the neighbours answer. o4 to o8 read NYA for "Can you build bigger?" (RR-0762 D2). o1 to o3 keep "not yet estimated".
- Every new NYA twin carries an owner task in why.
- A 375 px wrap assertion in report-page.ui.test.tsx (precedent search-web-binding.ui.test.tsx): the answer text stays inside the QA box.
- Unchanged: BRIEF_IDS (:35, used :54); the fe05 count `flagged.size toBe(15)` (:64); the panels count 6 (ui :51); the 37 files (:709).
- **T9** src/tests/customer-report-compute.logic.test.ts:
- The computed path carries the answer.
- The scripted fake pool answers REACH_SQL and NEIGHBOURS_SQL on both sides of the C2 parity check.
- src/tests/report-compute-phases.logic.test.ts (task-501): its scripted pool `use` (:72-83) throws on an unexpected query (:81). It gains the same two matchers before :81, once, with a dated comment. The seven phase keys (:87) do not move: the neighbours read time falls inside project_ms.
- **T3 addition** src/tests/surfaces/report-neighbours-source.logic.test.ts: the projection refuses neighbours_answer on any other source, and refuses coa_neighbours with any other rule (the project.ts:133 form). This moved here from task-500 (PLAN-500-v3:122).
- **Property** src/tests/property/report-neighbours.property.test.ts: one case. For any approved and refused counts, reach and since date, the reach is always printed and exactly one of the three sentences is used. len_ft_m_paren already has report-length.property.test.ts.
- **STORED_SOURCE** src/tests/surfaces/report-shell-fields.logic.test.ts:25. PLAN-500-v3:352 says it "must admit coa_neighbours". At this head the check skips option roles outside FRAME_ROLES. Re-read at launch: nbr.answer is not a frame role (report-shell-fields.logic.test.ts:21, :37), so it is expected to stay green unchanged. If it turns red, it gets the one re-pin in the 8bfca734b form (dated comment, prior pin kept).

Kept green, not edited, run at the C2 gate:
- report-record.logic (RECORD_SHAPE_SHA).
- surface-conformance (no markup change).
- report-mobile SV-SBIND.
- report-no-maths.
- report-honest, report-honest-k2 (:28-37 reads only options with a size panel) and report-honest-k2b.
- report-footer-date.
- The tracked tests (tracked.ts reads no neighbours).
- report-neighbours.logic, including F16 (no import line in neighbours.ts) and the F15 superset test.
- migration-338-nearby-coa-reach.infra.test.ts.
- report-binding (nine sources after task-500; no tenth).
- Golden parity (round 1): parity.golden.test.ts and report-golden-parity.logic.test.ts, run at C2. The page goldens already carry every renderer, so no new T8 case is needed.
- render-smoke.logic.test.ts and the phone jest-expo run (fe.33).
- web-landing.logic.test.ts: the new landing sentence passes its banned-word scan.
- src-sql-ledger.logic.test.ts and gate-consumer-registry.infra.test.ts (C1 and C2).
- report-lot-size-rule, parcel-lot-form, placements-contract and parcels-tracked.infra tests (they read RP or the projection).
- engine-inputs-bind.logic.test.ts.
- report-length.property.test.ts, run at C2.
- report-fields.infra.test.ts (the field inventory).
- mcfront-proof.infra.test.ts (canaries a to d; section 12).

Red attempts: each code commit's tests are staged alone first. The refusal is saved as red.out, written once, last (trap 11).

#### 5. Commits in order

Trailers on every commit:
- `Task: task-506`.
- `McFrontend-Task: MF-110` on frontend paths.
- `Operator-Ruling:` the section 1 lines the commit rests on (C2 carries RR-0762).
- C1 and C2 also carry `Spec-diff: N-A ...` (scripts/steps paths are staged; the task-489 precedent).

Message rules:
- Name only prereg FE ids. Never FE-39, FE-44 or FE-46.
- No M-n, LC-n, R-XX, INV-n, BOOT-1, MB-94 or MF-71 token.
- Check each message with `node scripts/analysis/mcbylaws/gate.mjs --commit-msg <file>`.
- Comments and dated notes in every edited source file avoid the capitalised INSERT, UPDATE, DELETE and TRUNCATE (customer-report-read :352 matches comments too).

Before launch (orchestrator, board):
- Confirm task-500 is folded.
- Claim round-241 (section 13).
- Write the MF-110 stage 2 row (section 13).
- Put this plan and the Files line on the card.
- Set the optimization label (orchestrator, after PASS; RR-0695 reading under RR-0755). In words: the orchestrator sets the optimization label only after this plan review records PASS.

Step 0 at launch (lane, before C0 is staged): run npm run target-files once on the board before C1, against the C1 change. Every spec block it moves besides Spec 55 joins the Files line by dated note before C1 is staged (scripts/hooks/check-task-files.mjs:70-71 refuses an unlisted path).

**C0** (alone with the card file; scripts/analysis/mcbylaws-loop/loop-prereg.mjs:99): prereg-MF-110-3.json, in the form of prereg-MF-110-2.json (task-500's, round 240).
- Rules: FE-05, FE-06, FE-18, FE-31, FE-34, FE-54 and FE-65. FE-65 is RULED once task-500 folds, so it is listed by the prereg rule "rules[] holds RULED Spec 135 rows only".
- A dated note: the card is Cross-Domain, and the scripts/surfaces edits are generator-owned inputs re-run in section 6 (the 8bfca734b precedent).
- Expected moves:
- decl +1 field (and its provenance line);
- presentation and PT + digit-free texts;
- RP +12 flags and the o1 to o8 parts;
- the report goldens, page goldens, props page views and the landing;
- src-sql-ledger, consumer-registry, Spec 55, the system map.
- Expected unchanged:
- RECORD_SHAPE_SHA, settings_sha and the field inventory;
- report-page.schema.json and bindings.json;
- binding-sources.json and CT;
- SurfaceRenderer.tsx and both renderers;
- report-v2.rulings.json and catalogue-fields.json.

**C1 (the read; red first: T10):**
- read-stored.ts gains two static statements and one function:
- REACH_SQL: the seven keys of logic_variables (NEIGHBOUR_SETTING_KEYS, neighbours.ts:211), plus CURRENT_DATE as today.
- NEIGHBOURS_SQL:
  - $1 is the parcel pk, $2 the largest family reach, and $3 and $4 the patterns (a decided pre-filter only).
  - The subject centroid comes from parcels.
  - First a lat/lng box: the latitude half-span is $2/111,320 degrees, and the longitude half-span is widened by 1/cos(lat) of the subject centroid.
  - Then ST_MakePoint(...)::geography distance (the src/features/leads/lib/get-lead-feed.ts:179 form) over coa_applications latitude and longitude (migrations/133_extend_coa_applications_lead_id.sql:29) gives distance_m. The reach test stays in selectNeighbours.
  - A LATERAL json_agg of coa_notice_variances (retired_at IS NULL). The coa_notice_variances columns: target, target_status, parse_status, decision, required_value, required_unit, proposed_value, proposed_unit, retired_at (the NeighbourVariance fields, neighbours.ts:38-48).
  - A LATERAL json_agg of permits (permit_num, residential_sqm, work) through linked_permit_num (migrations/009_coa_applications.sql:18), newest revision first.
  - No counting or capping in SQL.
  - Dated bound line (round 1). No LIMIT: the counts must cover every decided row in reach, and a LIMIT would falsify them. The read is bounded by the reach box (largest reach 1,000 m, migration 338:23) and the decided pre-filter. cards_max caps only the cards (neighbours.ts).
- readCoaNeighbours(db, lot):
  - It runs neighbourSettings (:271) and then selectNeighbours (:153), with the families (including each reach_key), the option map and the patterns read from CT.
  - It is bounded with the existing statement-timeout form (report-record.ts:43, setting parcel_tool_meter_statement_timeout_ms, read as readRecordTimeoutMs does at :161, which C1 exports; no new setting).
  - A timeout throws like any failed read. C2 routes it through the same logError and NYA path.
- report-record.ts: export readRecordTimeoutMs (one word; no behaviour change).
- factories.ts: planted coa, variance and permit rows (beside makeCoaNoticeVariance :781).
- Generators: section 6 steps 5, 6, 7 and 12. C1 stages the regenerated ledger with read-stored.ts.
- Size measure (report only, not a stop): `node scripts/hooks/check-lane-close.mjs --review-diff task-506 | wc -c`, recorded in the notes.

**C2 (projection and page; red first: T6 to T9, the T3 addition and the property case):**
- project.ts:
- C2 widens Source and the :130 kind check together (Source :90 and :130-131 gain coa_neighbours). The read-stored MB-93 guards (:45-48) look only at parcels columns and ignore other kinds.
- ProjectInput (:86) gains the neighbours result.
- The rule neighbours_answer pairs with this source only (the :133 form). Its constant NEIGHBOURS_RULE goes in format.ts beside DATA_DATE_RULE (:87) and joins the known rules (:136).
- The values `<o>.nbr.answer` are filled from the PT templates with formatPageRule int and len_ft_m_paren (M_TO_FT, as :332). The {since} slot is filled from nbr.since with formatDateDmyFixed only when the since date is not 0.
- The flag pairs join the flags at :346. They are built from the six family options only, each pair a total function of one result (section 3).
- A lineage reason: settings bad (the key list), centroid missing, pattern bad, or unavailable (thrown or timed out).
- By reading, C2 confirms that the new field is outside the tranche-1 check (report-checks.mjs:45).
- read-stored.ts:
- readStoredPage (:157) always reads the neighbours (admin preview, stored-page.ts:70).
- readStoredRecord (:180) reads them only with `{ neighbours: true }`. report-page.ts readCustomerRecord (:64) passes it. tracked.ts:186 is unchanged and reads none.
- Only the neighbours read is caught, with logError('report-neighbours', err, {parcelId}). The result is then unavailable and the report still serves (fe.54). The parcels, stamp and rows reads still propagate, as read-stored.ts:155 says.
- report-compute.ts: computeLot (:95) runs the neighbours read, caught the same way, and passes it to its projectStoredPage call (:128). Its time falls inside project_ms, so the phases keep their seven keys.
- PT: the templates with the {since} slot, the family words, and the o4 to o8 bigger pending available. seed-report-v2.mjs: the decl field nbr_answer.
- RP: section 3.
- The T3 addition, the property case, and the report-most-space and report-compute-phases edits. STORED_SOURCE only if red.
- Generators: section 6 steps 2 to 4 and 8 to 12, in that order (step 2, the seed, before the captures).
- Size measure after C2: the hard stop (section 8).

**After C2, the lane's order of work:**
0. Step 0, the self-checklist (docs/specs/00_engineering_standards.md:288): 5 to 10 items, each PASS or FAIL, written in the notes before the station suite:
 - the pair shows one part on every option;
 - the six family options only carry flags;
 - since 0 prints nothing;
 - only the neighbours read is caught;
 - no capitalised write verb in a comment;
 - the landing carries the named sample on all eight options;
 - every re-pin was made once, with its prior pin kept;
 - the target-files blocks are on the Files line;
 - Options 4 to 8 read NYA for bigger.
1. The full station suite on a clean, quiet worktree: no other full suite or dev-DB writer running (CLAUDE.md R-CQ). It runs BEFORE the output review inputs are made (RR-0751 item 1). It is not run from a session (S137:215, B6).
2. `--review-diff task-506`, then the output review in parts at --max 80000 (up to three parts, RR-0762 D1).
3. The grounder. Its brief carries the current form from the close check (RR-0751 item 2).
4. The review records and the panel record docs/reports/panels/MF-110.json (task-500 created it; this card updates it, as task-489 did for MF-106 in 120790a34), written once, last.
5. The two-commit close.
6. The fold, as a merge commit with the board as first parent (S137:218), with the fold note of section 0.

#### 6. Generated outputs, each with its generator

Order: step 2 (seed) runs before steps 8 and 9 (captures), because the decl and its provenance are fingerprint inputs (report-checks.mjs:22-28).

2. `node scripts/surfaces/_schema/seed-report-v2.mjs --write` (C2): writes the decl (field and provenance line) and the presentation. report-v2.rulings.json and catalogue-fields.json are expected unchanged. If either moves, it joins the Files line by dated note.
3. `node scripts/analysis/report-schema.mjs --write` (C2): schema.md and sample.json. Also .schema.json and .types.ts, which are listed and may not move.
4. `node scripts/analysis/report-fields.mjs --check` only. It is expected unchanged. If it drifts, docs/reference/maxbld-report-field-inventory.md and .json join the Files line by dated note, as for the rulings and catalogue-fields.
5. `node scripts/analysis/src-sql-ledger.mjs --write` (C1): the two new statements (read-stored entry, src-sql-ledger.json:3154). Staged with read-stored.ts.
6. `node scripts/analysis/gates/consumer-registry.mjs --write` (C1): rows for coa_applications, coa_notice_variances, permits, logic_variables and the parcels centroid.
7. `npm run target-files` (C1): the Spec 55 block (55_source_parcels.md:99-113). Every other block it moves was listed before C1 (section 5, step 0).
8. `npx tsx scripts/surfaces/report-capture.ts` (C2): the 72 report goldens carry the fingerprint (73 files; states.json has none).
9. `npx tsx scripts/surfaces/report-page-capture.ts` (C2): the 32 page goldens, the props page views, and the landing tree and fingerprint. Hand-set first (trap 5; the capture never changes fixtures, report-page-capture.ts:5):
 - Every response fixture gains the 12 flags: the 32 page goldens and the 5 props page_ files (report-page.logic.test.ts:709 counts 37). v21 gets nbr_read true with filled sentences. The others get nbr_unread true.
 - The landing (round 1): the landing sentence carries the numbers of one named stored sample, the v21 sample with 3 approved, 1 refused and 400 m. Its fixture sets nbr_read true and nbr_unread false for the six family options. o6 and o8 on the landing are clones of o1 and o3 (web_landing.sample.json:213-214, :275-276). So nbr_read is true for all eight options as the landing shows them, each pair shows exactly one part, and no Not yet text shows (RR-0667 reply 6, RR-0668).
 - Every repeat of "Yes. 2 nearby approvals built bigger." (:69 and the text lines after it) is replaced.
 - The capture's two throws must stay silent: the cloned-value throw (:77) and the left-pending throw (:138). The unused-key throw (:136) also holds.
 - Then the capture compares the landing sample byte for byte (report-page-capture.ts:209), and web-landing.logic.test.ts runs.
10. The props `props` member has no writer. It is set by the task-489 / task-497 scratch run, once, last. Then run `npm --prefix mobile run test:ci -- --coverage=false --silent`.
11. Checks:
  - report-page-capture --check.
  - `node scripts/violations/generate-surface-registry.mjs --check`.
  - rule-map.mjs --check and rule-lists.mjs page --check (scripts/analysis/gates/rule-map.mjs, scripts/analysis/rule-lists.mjs), check-only. scripts/surfaces/_schema/surface-rule-map.json and docs/reports/generated/rule-lists-by-kind.md join the Files line only if they drift.
  - emit-mobile-surfaces --check runs at C2 and is expected unchanged (it reads only the lifecycle texts, scripts/surfaces/emit-mobile-surfaces.mjs:21).
  - A diff review of every golden: only the new parts, the flags, the answer and the fingerprint lines may move.
12. `npm run system-map` (C1): the new db test carries a SPEC LINK, and the map lists test files under their spec (as coa-notice-variances.db.test.ts).

#### 7. Pins that move (each once)

- C2:
- customer-report-read flags :167 and :180;
- customer-report-read query sequence :302-307 (dated comment, prior pin kept);
- report-most-space :47 (dated comment, prior pin kept);
- report-compute-phases scripted pool (two matchers; no count moves);
- admin-report-preview-live :134;
- the report and page golden fingerprints and the landing (report-golden-parity.logic.test.ts reads them).
- Unchanged:
- BRIEF_IDS :35 and the fe05 count :64;
- the ui panels :51 and the 37 files :709;
- RECORD_SHAPE_SHA;
- surface-conformance;
- the B2 list;
- the field inventory;
- report-footer-date;
- report-binding (task-500 moved it once, 8 to 9);
- STORED_SOURCE (if red, once);
- the phases keys :87.
- No count moves in two commits.

#### 8. Size (GUESS; basis: per-file diffs of 8bfca734b MEASURED at ee9de0d7b, and task-500 measured 113,363 against its 89,000 raw and 147,000 calibrated guess)

Measured in 8bfca734b:
- project.ts 5,789;
- PT 5,538;
- read-stored.ts 3,727;
- panel MF-106.json 3,150;
- admin test 2,169;
- format.ts 1,370;
- landing 1,269;
- customer-report-read 1,201.

Exempt from the review diff (scripts/analysis/rule-lists.json:255): the goldens, the page goldens, the props files and the lanes folder (red.out).

| Commit | Characters |
|---|---|
| C0 (prereg with the dated note, and card) | 9,000 |
| C1 (read with the widened box, timeout and bound line 9,000; report-record export 500; T10 with the edge rows 6,500; ledger and registry 5,000; Spec 55, other target-files blocks and the system map 2,500; factories 2,000; context 2,000) | 27,500 |
| C2 (project 7,500; format 1,000; RP 12,500; PT, decl, presentation and reference 14,000; T6 with the :302 and :128 re-pins 14,000; report-most-space 1,000; T7 3,000; T8 with the pair, no-flag and 375 px cases 7,000; T9 and the phases matchers 4,000; T3 addition 1,500; property case 2,000; landing 6,000; report-page and report-compute 1,500; panel 3,000; context 3,500) | 81,500 |
| **Total raw** | **about 118,000** |

Calibrated (GUESS):
- About 150,000 by task-500's ratio: 113,363 measured against 89,000 raw, about 27 percent over.
- About 195,000 by the older ratio (tasks 491 and 497, about 65 percent over).
- That is two to three review parts of about 80,000.

Size ruling: RR-0762 D1 (MD:3969, :3971) lets this card run to three review parts. RR-0722 and RR-0740 were rulings on other cards. S137:209 makes one size ruling per card, so D1 is this card's one ruling. C0 to C2 are all built here, and the C1 size stop and the successor-card step fall away.

Hard stop: 240,000 measured characters (three parts of 80,000), measured after C2 by `node scripts/hooks/check-lane-close.mjs --review-diff task-506 | wc -c`.
- Above it, the lane stops before the station suite, folds nothing, and reports the measure to the orchestrator for the operator. The card's one size ruling is spent.
- If the operator then rules a cut, any successor card is created with LANE-REPORT, McFrontend, priority high and an ordinal directly after task-506 (RR-0731, RR-0755).

#### 9. Open questions (yes/no; the lane builds the default)

Settled by RR-0762: v1 Q1 (size, D1) and Q8 (bigger on Options 4 to 8, D2).

Settled by the record since v1:
- Q6: task-501 is folded.
- Q7: the reach in both units is in task-500's S126 note.
- Q9: STORED_SOURCE is a plan statement in section 4.
- Q10: FE-65 is RULED once task-500 folds, so the prereg rule lists it.

Carried for the strip card. They do not block this card, and nothing here depends on them:
2. (v1 Q2) Make the project cards strip (cards, Most recent/Swipe, o2's pointer, the How? sheet) its own later card? Default yes (S137:209; RR-0691 MD:3564; RR-0693 MD:3574).
3. (v1 Q3, Q-D) Count the phone's horizontal ScrollView as an existing component for that strip? Default yes (RR-0667 ASK 2, MD:3418). Strip card only.
4. (v1 Q4, Q-E) Make the landing's neighbours words follow the mock (o2's pointer goes; one sample card)? Default yes (RR-0668 MD:3423, RR-0634 MD:3243). Strip card only. This card changes only the landing's nbr.answer fill.
5. (v1 Q5, Q-A) Keep the by-law results rows (Sides, step-back, 29 rows) off this card? Default yes (PLAN-500-v1:355).

#### 10. Failure paths

- Before migration 338 runs on dev: every answer reads NYA, and the admin lineage names the settings.
- No centroid: NYA (neighbours.ts:294, centroid:missing).
- The read throws or passes the statement timeout: logError and NYA. The report still serves (fe.54). Only the neighbours read is caught.
- A bad pattern in CT: bad for every family, never a throw (task-500's recorded deviation). All six family options read NYA, and the lineage names the pattern.
- A non-integer cards_max: bad (neighbours.ts, cardsMax bounds).
- No decided rows: the zero sentence, with the reach printed.
- No neighbours flag in a response: no answer line (fail closed, core.ts:480).
- Query time: measured at the test-stack rehearsal (UNVERIFIED that the stack holds coa rows). The statement timeout bounds it. If it is over the S126 §11a.8 budget (:885), stop and ask; an index is a new migration.
- The ruled copy can print "1 were refused". The some sentence can print 0 were refused (approved ≥ 1, refused 0). Both words stay as ruled (item 13, RR-0667 DEFAULTS), and the sentences are flagged as walk notes, not an operator copy question.

#### 11. Not built here

- task-500's work (section 0).
- The strip, Swipe/Scroll, o2's pointer, the How? steps and the McTest row (task-487 follow-up item 4: acceptance #1's cards and #2's variance and floor-area lines).
- The build-bigger answer itself (task-188). This card sets only its pending text on o4 to o8 (RR-0762 D2).
- task-143 and the pilot read.
- Q-A's by-law rows.
- The live web mount (task-287).

task-487 follow-up item 1 is built here (C1, C2).

#### 12. Acceptance

1. The answer on web and phone for o1 to o5 and o7 (T6, T8, the props tests).
2. NYA for o6 and o8, and for missing settings, centroid, pattern, read or timeout (T6, T8).
3. "Can you build bigger?" reads NYA on o4 to o8 and "not yet estimated" on o1 to o3 (T8; RR-0762 D2).
4. The pair shows exactly one part, and a response with no nbr flag shows no answer line (T8).
5. The 375 px wrap in the QA box, asserted in report-page.ui.test.tsx (T8).
6. The three sentences with the reach in both units and the {since} slot (T6, T7), and the property case.
7. The landing carries the named sample on all eight options (web-landing.logic, report-page-capture --check).
8. Canaries a to f (fe.15, HB:76), each executable: a planted defect in a temp copy exits non-zero and a clean copy exits zero.
 - Canaries a to d: src/tests/surfaces/mcfront-proof.infra.test.ts (:129-202).
 - Canary e (FE-25, MF-22) and canary f (the error count) at their owners, named at :10.
 - task-500 excused itself because no page changed. This card changes page parts, so they apply.
9. The kept-green list of section 4 at C2, and the station suite before the output review.

#### 13. Queue row

Ids:
- MF-110 is claimed (~/Buildo-scratch/ids/MF-110, owner task-487). task-500 uses it for stage 1, and this card is stage 2. No new MF id is claimed. Next free id stays MF-117 (.cursor/MCFRONTEND-QUEUE.md:5).
- The ids folder holds up to round-240 (task-500). round-241 stays free, and the orchestrator claims it before launch after checking it with ls.
- No FE id is claimed. FE-65 is task-500's, and FE-66 is the next free id (S135:17 on task-500's branch).

The row, its dated note and its status line are written by the orchestrator on the board in a board commit. A lane commit may stage only the task file, the review folder and lanes (scripts/hooks/check-task-files.mjs:70). The current stage 1 heading is .cursor/MCFRONTEND-QUEUE.md:464.

Heading at launch: **MF-110 Report: the neighbours family, the source, then the answer on the page (tasks 500 and 506; RR-0748, RR-0755) — RUNNING** (E)

Dated note (one line): Dated note 2026-12-04 (M-246; MF-110 · McFrontend queue · task-506 · lane mcreport506 · stage 2; RR-0755, `~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md`:3923, operator, verbatim: "yes. create the successor card ensure all the details from the task 500 are present - also specificy the lane - optimization etc. and priority to ensure we dont build one and forget the other - they need to be built together one after the other"; RR-0751 (:3899), operator, verbatim: "yes to both"; RR-0762 (:3968), operator, verbatim: "D1 yes, D2 yes"): row written by the orchestrator on the board in a board commit; launches when task-500 folds; round-241 claimed in ~/Buildo-scratch/ids before launch; commits 0 to 2: the pre-registration, the stored neighbours read, and the answer to "Did the neighbours build bigger?" on web and phone for Options 1 to 5 and 7, with Not yet available for Options 6 and 8 and where settings or the read are missing, and Not yet available for "Can you build bigger?" on Options 4 to 8; the full station suite runs before the output review; up to three review parts (RR-0762 D1, S137:209), hard stop 240,000.

#### 14. Carried from task-500 (PLAN-500-v3 section 12, :331-362, and PLAN-500-v1 commit 4)

- read-stored REACH_SQL, NEIGHBOURS_SQL, readCoaNeighbours (v3:336) → C1.
- report-page.ts and report-compute.ts (v3:337) → C2.
- project.ts source, pairing, values, flag pairs, lineage (v3:338) → C2.
- format.ts rule constant (v3:339) → C2.
- PT templates and family words, q.neighbours :36, NYA :103 (v3:340) → section 3, C2.
- seed, decl, presentation, RP 12 flags and o3 to o8 parts (v3:341) → section 3, C2, section 6 step 2.
- Reference docs, src-sql-ledger, consumer-registry, Spec 55 (v3:342) → section 6 steps 3, 5, 6, 7.
- factories.ts (v3:343) → C1.
- Response fixtures, landing fills, props member (v3:344) → section 6 steps 9, 10.
- T6 (v3:347), T7 (v3:348), T8 (v3:349), T9 (v3:350), T10 (v3:351) → section 4.
- STORED_SOURCE (v3:352) → section 4.
- Acceptance lines (v3:354-358) → section 12. The ReportPage.tsx QA box was re-read at :259-270.
- Field table, layout, failure paths, generator steps 2 to 11 (v3:360) → sections 3, 10, 6.
- v1 Q2 to Q5 and the UNVERIFIED items on `when` pairs, the logger fence, RS-2 and query time (v3:362) → section 9 and UNVERIFIED (the `when` pair is settled; section 3).
- Projection pairing test (v3:122) → T3 addition.
- Template keys (v3:102; CT :75-81) → section 3.
- fe.05, fe.06, fe.34, fe.44 → section 2.
- task-487 follow-up item 1 → section 11.
- v1 C4 Spec-diff trailer, the logError path, `{ neighbours: true }`, tracked.ts unchanged, kept-green list, the C4 pins, the after-C4 steps (PLAN-500-v1:255-283, :199, :315-318) → sections 4, 5, 7.
- v1 Q6 (reach units) → task-500's S126 note; section 9.

#### 15. Plan review round 1 (folded; GROUNDER-PLAN.md: 57 confirmed, 48 rejected, 5 conflict settled by RR-0762)

- Cites re-pointed to V3 and to task-500's landed files.
- The role pair is settled, the dash fallback is deleted, and one part is pinned in T8.
- The {since} slot is in the three templates.
- The three red pins (:302, :128, report-most-space :47) are re-pinned once, with the prior pin kept.
- Kept-green and Files additions; task-130 as the third holder; the fold note and the fold-time checks.
- The queue row is written by the orchestrator in a board commit. Target-files blocks are listed before C1.
- The landing sample is named, with the capture's throws.
- Canaries a to f, the 375 px assertion, the property case, the step-0 self-checklist and the C0 dated note.
- Read correctness: the widened longitude span, the statement timeout, the flag pair as a total function, the bound line, the variance columns.
- Smaller edits: the six-option flag list, the neighbours-only catch, the write-verb fence on comments, the no-flag buildPage test, the NYA owner why, the reach key by family key, the 0 were refused walk note, round-240, the optimization label.

#### Known traps
1: applies, section 7 (customer-report-read flags :167/:180 and sequence :302, report-most-space :47, admin :134 and the phases pool move once, in C2, each with a dated comment and the prior pin kept; report-binding is task-500's; no count moves in two commits).
2: applies, section 6 (every generated output with its generator and on the Description Files line, the system map included; the seed runs before the captures; rulings, catalogue-fields, the field inventory, the rule map and rule-lists join by dated note only if they drift; every other target-files block is listed before C1).
3: applies, section 5 (only prereg FE ids; no FE-39, FE-44, FE-46, M-n, LC-n, R-XX, INV-n, BOOT-1, MB-94 or MF-71; gate.mjs --commit-msg).
4: applies, section 0 (cites re-read at 2f67d14bd and on task-500's branch at f4c4bda6f; task-500's files marked for re-read after its fold; task-130 named as the third holder, with no line cited in its held files; the fold note starts the landing and goldens from the board's side).
5: applies, section 6 step 9 (12 flags and the new parts: 32 page goldens, 5 props page_ fixtures and the landing fills hand-set before the capture; the landing names its sample and keeps the capture's throws silent).
6: not applicable, no new file under the chk3 component globs; the new files are a db test and fixture content, and no renderer component is added.
7: applies, sections 4 and 7 (grep found customer-report-read :128/:167/:180/:302/:352, report-most-space :47, admin :134, report-compute-phases :81/:87, report-page.logic :35/:54/:64/:709, ui :51 and report-shell-fields :21/:25/:37/:51; kept-green list stated).
8: applies, section 3 (the flags read logic_variables, which hold values only after migration 338 runs on dev by task-143's GO, plus the parcels centroid and coa_applications rows; NYA otherwise).
9: applies, section 6 step 10 (the props member has no writer; set once, last, then the phone tests).
10: applies, the Files list is in the card Description only; this plan refers to it.
11: applies, sections 4 and 5 (red.out, the review records and the panel record written once, last; round-241 claimed once by the orchestrator; the queue row written once, in a board commit).
12: applies, section 3 Layout (no renderer change; 375 px wraps in the QA tile, asserted in T8; tablet and wide one column).
13: applies, section 3 (NYA from PT:103, RR-0661 A2, with a why naming task-143; o6 and o8 NYA per PLAN-487-v1 Q6 under RR-0667, why naming task-487; bigger on o4 to o8 NYA per RR-0762 D2, why naming task-188; the none-approved sentence named as RR-0667 DEFAULTS text, S126 item 18).
14: applies, section 14 (every PLAN-500-v3 section 12 line and every v1 commit 4 item is mapped; the strip, How? and McTest are on the not-built list).

#### UNVERIFIED

- Moved out of UNVERIFIED (round 1): the `when` pair. No role-uniqueness rule was found (core.ts:509-545 checks duplicate value keys only), and one visible part renders. It is pinned in T8.
- Logger fence: '@/lib/logger' passes BAD_IMPORT (customer-report-read.logic.test.ts:345). VERIFIED by reading; no run.
- RS-2: it judges parcels-kind fields only (report-schema.mjs:193), so it does not ask a coa_neighbours field for an S-001 path. VERIFIED by reading.
- The statement-timeout form needs one client and one transaction (set_config local, report-record.ts:43). Whether the db handed to readStoredPage (stored-page.ts:70) and to computeLot's pool can open one is re-read at C1. If not, readCoaNeighbours takes a client from the pool in the report-record.ts form.
- Query time, and whether the test stack holds coa rows.
- Which spec blocks target-files moves besides Spec 55 (settled at step 0, before C1).
- That round-241 stays unclaimed until the orchestrator claims it.
- That task-500's landed shapes (CT keys, neighbours.ts lines, the RS-1 reader) survive its fold unchanged. Re-read after task-500 folds.
- That the measured size matches the GUESS.

Plan review round 1: 55 folded, 0 task, 5 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-506/GROUNDER-PLAN.md; triage docs/reports/reviews/task-506/TRIAGE-PLAN.md
plan-compliance-inc-1#1 HIGH ruling RR-0762
plan-compliance-inc-1#2 MED folded every PLAN-500-v2 ci
plan-compliance-inc-1#3 MED folded Each carries a {sinc
plan-compliance-ms-1#1 HIGH ruling RR-0762
plan-compliance-ms-1#2 HIGH folded Core has no role-uni
plan-compliance-plan-protocol#1 HIGH ruling RR-0762
plan-compliance-plan-protocol#2 MED folded Set the optimization
plan-compliance-step-132#3 MED folded the fallback is one
plan-compliance-step-132#4 MED ruling RR-0762
plan-compliance-surface-136#1 HIGH folded If it were ever refu
plan-compliance-surface-136#7 MED folded each executable: a p
plan-engineering-eng-all#3 MED folded Step 0, the self-che
plan-engineering-eng-all#4 MED folded A 375 px wrap assert
plan-error-paths#1 MED folded the longitude half-s
plan-error-paths#2 MED folded the existing stateme
plan-error-paths#4 MED folded nbr_unread_<o> is it
plan-error-paths#5 MED folded so one visible part
plan-ux#1 HIGH folded never the dash that
plan-ux#4 MED folded filled from nbr.sinc
integration#1 MED folded report-lot-size-rule
integration#2 MED folded step 2 (seed) runs b
integration#3 MED folded web-landing.logic.te
integration#4 MED folded C1 stages the regene
integration#5 MED folded written by the orche
integration#6 MED folded run npm run target-f
integration#8 MED folded task-130 (LATER, MF-
reality-check#1 MED folded v3 has no commit 4;
reality-check#2 MED folded o1 and o2 nbr.answer
regression#1 HIGH folded customer-report-read
regression#2 HIGH folded REACH_SQL and NEIGHB
regression#3 HIGH folded report-most-space.lo
regression#6 MED folded C2 widens Source and
regression#9 MED folded the cloned-value thr
regression#13 MED folded nbr.answer is not a

## Implementation Notes
Dated note 2026-12-04 (M-246, prior text kept; RR-0762 · task-506 · Backlog; operator, verbatim: "D1 yes, D2 yes Task 498 D1 yes D2 wide D3 a) yes b) No D4 a) yes b) yes Task 130 yes")

Dated note 2026-12-04 (M-246; task-506 plan review round 1, the grounder's re-read at 43d3ccb27, Birch-Rule-N6): (a) the since slot directly after the reach complies with Spec 126 item 12 (docs/specs/02-web-admin/126_maxbld_surface_standard.md:1204, the reach and any date window is always printed; no position is set). (b) The plan's UNVERIFIED line on the read's time limit is settled: no caller can hand the read one client and one transaction (src/lib/report-projection/read-stored.ts:20 Queryable holds only query; src/lib/parcels/report-page.ts:64 and src/lib/parcels/report-compute.ts:98 pass the shared pool), so the read takes its own client in the form of src/lib/parcels/report-record.ts:174-175 (withTransaction, src/lib/db/client.ts:129), and the fake-pool tests need matchers for the BEGIN and set_config statements. (c) One gap for the lane to settle at commit 1 and report: the admin preview (src/lib/admin/report-preview-live/stored-page.ts:70) receives only a Queryable, so say there whether that one read goes through the pool or runs without the time limit. Six verdict cites were re-issued after today's folds; verdicts unchanged.

Dated note 2026-12-04 (M-246; task-506 plan review round 1, the handbook compliance lens re-made against the handbook as it stands after the task-500 fold (rule fe.65 added), ruled again by the same separate grounder, Birch-Rule-N6, at dd74952c8): eight findings, three confirmed and all three already carried by this plan, five rejected. fe.65 is met by the plan. Two stale wordings for the lane to read correctly, no behaviour change: section 2 does not quote fe.65 (docs/specs/02-web-admin/136_mcfrontend_handbook.md:226), and sections 2 and 14 still say FE-65 is ruled once task-500 folds and is on its branch; task-500 is folded (ad3a173bd) and FE-65 is on the board.

2026-12-04 taken on the board at lane launch (lane mcreport506, worktree /Users/brettpreston_macmini/Buildo-wt-mcreport506, branch wf2/mcreport506), RR-0240

2026-12-04 session 1 (lane mcreport506): commit 0 is prereg-MF-110-3.json (round 241, claimed in ~/Buildo-scratch/ids/round-241) alone with this card file. Rules FE-05, FE-06, FE-18, FE-31, FE-34, FE-54 and FE-65 (FE-65 RULED on the board since the task-500 fold ad3a173bd). Every CoA total is copied from prereg-MF-110-2.json (round 240). The three dated notes of 2026-12-04 were read before commit 1.

2026-12-04 commit 1 red (T10): src/tests/db/coa-neighbours.db.test.ts staged with factories.ts and this card while read-stored.ts is at its parent; the pre-commit typecheck refuses it (readCoaNeighbours, InTransaction and Queryable-based read not exported).

Dated note 2026-12-04 (task-506 commit 1, plan section 5 step 0): npm run target-files against the commit 1 change moves one block, docs/specs/01-pipeline/43_chain_sources.md (the compute_centroids consumers line gains src/lib/report-projection/read-stored.ts, table parcels: 2 columns), not Spec 55 (55_source_parcels.md is unchanged). Spec 43 joins the Files line before commit 1 is staged. npm run system-map leaves 00_system_map.md unchanged.

2026-12-04 commit 1 (the read), as built. read-stored.ts gains REACH_SQL (the seven settings, the DB date and the lot centroid, always one row), NEIGHBOURS_SQL (the decided coa_applications rows in the box, with the geography distance, the live notice variances and the linked permits newest revision first; no count, no cap, no LIMIT, the dated bound line in the file header), queryCoaNeighbours (on the client it is given) and readCoaNeighbours (its own client and transaction through withTransaction, the lock and statement time limits from the existing setting parcel_tool_meter_statement_timeout_ms with the seed bounds; no new setting). The time limit (answer to the second dated note, item c): the customer read (readStoredRecord with neighbours, report-page.ts) and the one-lot compute (report-compute.ts) take readCoaNeighbours on the shared pool, bounded. The admin preview (stored-page.ts:70) receives only a Queryable, so readStoredPage runs queryCoaNeighbours on that Queryable without the statement time limit: storedPageResponse has no caller outside its tests (git grep), and the read stays bounded by the box of the largest reach (1,000 m at the migration 338 values) and the decided pre-filter. Deviations: (1) report-record.ts is not changed and readRecordTimeoutMs is not exported, because read-stored.ts importing report-record.ts makes an import cycle (report-record.ts imports report-page.ts and report-compute.ts, which import read-stored.ts); read-stored.ts holds its own reader of the same setting with the same seed bounds and the same statement texts, and report-record.infra.test.ts:326 pins report-record.ts constants, so they do not move. (2) The box divides by 110,000 m per degree, not 111,320: a degree of latitude is 110,574 m at the equator to 111,694 m at the poles, so 111,320 would make the box about 0.7 m narrower than a 400 m reach north and south at Toronto and drop a row at the edge; 110,000 keeps the box wider than the reach at every latitude. (3) A pattern that does not compile is checked before the database is asked, so the read returns bad naming it and never sends a bad regular expression to Postgres. (4) T10 plants edge rows at 399 m and 399.9 m (coa coordinates are DECIMAL(10,7), about 1 cm), so exactly 400.000 m stays with the selectNeighbours logic test. Generators: src-sql-ledger --write (the read-stored entry), consumer-registry --write (coa_applications, coa_notice_variances, permits, logic_variables and parcels rows), target-files (Spec 43 only), system-map (unchanged). T10 red: red-c1.out in the lane folder (typecheck refuses the test at the parent).

2026-12-04 commit 2 red: the twelve test files of commit 2 (T6, T7, T8, T9, the T3 addition, the property case, the report-most-space and report-compute-phases re-pins, the two infra fakes, factories.ts) staged with this card while every non-test path of commit 2 is at its parent; the pre-commit refusal is red-c2.out in the lane folder.

2026-12-04 commit 2 (the projection and the page), as built. project.ts: Source and the kind check gain coa_neighbours; the neighbours_answer rule (format.ts NEIGHBOURS_RULE) pairs with that source only, each only with the other, and only with a member the contract holds; ProjectInput gains neighbours (CoaNeighboursRead); neighboursSentence fills nbr.answer.some, nbr.answer.none_approved or nbr.answer.zero with int counts, the len_ft_m_paren reach and, only when the since date is not 0, nbr.since in the footer date form; the twelve flags nbr_read_<o> and nbr_unread_<o> for the six options of the contract map, a total function of one written answer; the lineage gains neighbours {status not_read, read, bad (the keys named) or unavailable}. read-stored.ts: readStoredPage always reads the neighbours (on its Queryable, no time limit); readStoredRecord reads them only with { neighbours: true } (report-page.ts readCustomerRecord); computeLot reads them before its projection (inside project_ms; the seven phase keys do not move); only that read is caught (neighboursOrUnavailable: logError report-neighbours with the parcel id, then unavailable). By reading, the new field is outside the tranche-1 check (report-checks.mjs:30 and :227 judge the REPORT tree nodes; the 72 report goldens moved two fingerprint lines only). Page table: 12 flags; o1 and o2 nbr.answer is the pair; o3 gains nbr.q and the pair; o4, o5 and o7 gain the variances block (var_label, bigger.q, bigger.answer pending available naming task-188, nbr.q, the pair); o6 and o8 the same with one nbr.answer pending available naming task-487; every Not yet available twin of the pair names task-143. page-text.json: the three sentences with {reach}{since}, nbr.since and the five family words, digit-free. Generated: the decl field nbr_answer (scenarios.cards[].coa.nbr_answer, source coa_neighbours:answer) and its provenance, the presentation, the reference schema.md, .schema.json and .types.ts (sample.json unchanged), the 72 report goldens (fingerprint only), the 32 page goldens, the props page views and the landing (fixtures hand-set first: v21 reads 3 approved and 1 refused at the migration 338 reaches, the other states unread; the landing carries the v21 Option 1 sentence on all eight options), the props member by the task-489 scratch writer once, the src-sql-ledger (BEGIN, COMMIT, ROLLBACK of the own client). Checks: report-page-capture --check, report-capture --check, generate-surface-registry --check, rule-lists page --check, emit-mobile-surfaces --check, src-sql-ledger --check, consumer-registry --check, report-fields --check all current; target-files and system-map unchanged. Deviations: (1) the neighbours read takes its own pool client (read-stored.ts ownClientTransaction: connect, BEGIN, COMMIT or ROLLBACK, release), not withTransaction as commit 1 had it: withTransaction is the record write's transaction, and report-record.infra.test.ts counts its openings and statements; the own client keeps the two transactions apart and the fake pools answer BEGIN and set_config, as the second dated note expected. (2) Two tests outside the plan's Files line join it by this note: src/tests/report-record.infra.test.ts and src/tests/parcels-tracked.infra.test.ts (the customer record read inside readOrComputeLot and the track POST now read the neighbours); each gains connect on its pool fake and one line answering the neighbours statements, with a dated comment, no assertion moved. (3) Two pins beyond plan section 7, each once with a dated comment and the prior pin kept: admin-report-preview-live L3 call count 4 to 5 (the preview reads REACH_SQL on its handle) and report-page.logic P3a's planted response drops the o5 to o8 values of the sections it drops. Step 0 self-checklist (docs/specs/00_engineering_standards.md:288): the pair shows one part on every option PASS (T8); only the six family options carry flags PASS (12 flags from the contract map); since 0 prints nothing PASS (T6n); only the neighbours read is caught PASS (T6n, a thrown record read still propagates); no capitalised write verb in a comment PASS (grep of the added lines, the customer-report-read fence); the landing carries the named sample on all eight options PASS (one sentence on o1 to o8, no Not yet text); every re-pin once with its prior pin kept PASS; the target-files blocks on the Files line PASS (Spec 43); Options 4 to 8 read Not yet available for bigger PASS (T8). T8 red: red-c2.out in the lane folder.

Dated note 2026-12-04 (task-506, after the station suite on 29dec6aa3 failed, fail file ~/Buildo-scratch/push-station/fail/29dec6aa3f4238d84b606b23cea06ad52f1101f5.fail): src/tests/steps/compute_maxbld_scenarios/increment5-fitted-family.logic.test.ts (three cases) read R4: o5 binds nbr_answer, not a split output (and o7). R4 locks the stored engine rows an option with no scenario may bind (the split outputs); the neighbours answer reads the coa_neighbours source, never a stored engine row. The test joins the Files line by this note and R4 skips the parts of rule neighbours_answer, with a dated comment, prior rule kept in words; no other station step failed (mobile tests and typecheck green). The station runs again on the fix commit before the output review.

## References
- docs/reports/reviews/task-506/GROUNDER-PLAN.md
- docs/reports/reviews/task-506/TRIAGE-PLAN.md
- docs/reports/reviews/task-506/seat-integration-1.md
- docs/reports/reviews/task-506/seat-reality-check-1.md
- docs/reports/reviews/task-506/seat-regression-1.md
- compliance:step-132 docs/specs/01-pipeline/132_step_standard_handbook.md
- compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
- compliance:eng-all docs/specs/00_engineering_standards.md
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
- RR-0164 Answer ONE-4
- RR-0664 footer date source row approved and local probes go
- RR-0666 loop check accepts prereg plus the card task file; rule-list row for loop records
- RR-0743 Migration 338: the measured seven-row write is enough for the storage-sizing line
- RR-0746 task-489 major street row shows the stored value; task-495 roof pairing stays in tests
- RR-0749 task-501 builds the measure first; the child process and its plan review findings go to task-505
- RR-0762 task-506 three review parts and Not yet available on Options 4 to 8; task-498 the cut, the wide push check and the fold rules; the count card cut from task-130 — "D1 yes, D2 yes Task 498 D1 yes D2 wide D3 a) yes b) No D4 a) yes b) yes Task 130 yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3969)
- RR-0763 task-498 four review parts; the houseplex floor and its migration cut from task-130 into its own card; one typed GO may cover migration 338 and the new migration
- RR-0758 task-130 the houseplex minimum of 2 units is a new stored setting with its migration; the count is dropped from the card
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
- RR-0762 task-506 three review parts and Not yet available on Options 4 to 8; task-498 the cut, the wide push check and the fold rules; the count card cut from task-130 (names task-506, RR-0762) — "D1 yes, D2 yes Task 498 D1 yes D2 wide D3 a) yes b) No D4 a) yes b) yes Task 130 yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3969)

## Prior reviews and lane reports
### task-506 (this task)
- docs/reports/reviews/task-506/FINDINGS-PLAN.md
- docs/reports/reviews/task-506/FOLD-CHECK.md
- docs/reports/reviews/task-506/GROUNDER-PLAN.md
- docs/reports/reviews/task-506/TRIAGE-PLAN.md
- docs/reports/reviews/task-506/seat-integration-1.md
- docs/reports/reviews/task-506/seat-reality-check-1.md
- docs/reports/reviews/task-506/seat-regression-1.md
- docs/reports/lanes/2026-12-04/mcreport500/REPORT.md (lane report naming task-506)
### task-500 (dependency)
- docs/reports/reviews/task-500/FINDINGS-PLAN.md
- docs/reports/reviews/task-500/FOLD-CHECK.md
- docs/reports/reviews/task-500/GROUNDER-PLAN.md
- docs/reports/reviews/task-500/TRIAGE-PLAN.md
- docs/reports/reviews/task-500/seat-integration-1.md
- docs/reports/reviews/task-500/seat-reality-check-1.md
- docs/reports/reviews/task-500/seat-regression-1.md
- docs/reports/lanes/2026-12-04/mcdb142/REPORT.md (lane report naming task-500)
- docs/reports/lanes/2026-12-04/mcreport500/REPORT.md (lane report naming task-500)

## Dependencies
- task-500 Committee of Adjustment answer and neighbours on the report page (the page half of task-487; joins tasks 218 and 219) · status: BUILT
  final summary: Landed (commits 0 to 3, the cut after commit 3, RR-0748): 1c4827147 prereg-MF-110-2 (round 240); 89e571f96 the Spec 126 note, items 14 to 18; 75ea6b114 the secondary-suite family widened to 2 Unit - Semi-detached and a linked permit whose work is Second Suite (New), never throwing on a missing permits array, a null work or a bad pattern (T1, T2 red then green); 99c440350 the coa_neighbours binding source, its contract file, the RS-1 member check, the Spec 135 source row with its lock, the ledger row, the panel record and the regenerated files (T3, T4, T5 red then green; red evidence docs/reports/red-evidence/MF-110/neighbours-source-lock-red.txt). Every commit through the real hooks. Station PASS on 5ddf16d56 before the output review (RR-0751). Deviation acknowledged by the grounder: each golden and the landing sample moved two fingerprint lines (binding-sources.json and the decl), the decl's provenance line the only decl change; the Files line gained the decl. No page change. Carried to task-506: NITs out-code-review-p2#1 and p2#2, and the second fold re-runs seed-report-v2 --write, report-schema --write and both captures.

Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 2 pile; grounder docs/reports/lanes/2026-12-04/mcreport500/GROUNDER.md; triage docs/reports/lanes/2026-12-04/mcreport500/TRIAGE.md
