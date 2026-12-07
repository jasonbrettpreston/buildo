# Review context for task-345 (CHK.6) written 2026-12-07 by backlog-brief.mjs (round 6)

## Task
task-345 Report page schema: every gap in the approved report gets its task, shown in one generated table (summary, lot information, Options 1 to 8, footer). Task-67 is joined into this card.
status: RUNNING · milestone: m-0 · assignee: @lane-mcreport345 · labels: F, plan:CHK.6, gap, LANE-REPORT, McFrontend, OPT(2026-12-07)

## Description
What it brings: one table on the schema page the repo already generates, docs/reference/maxbld-report-v2-schema.md. It covers the whole report in report order. Each row names the task that owns a gap, or says NO TASK. The table is printed from the page schema itself (scripts/surfaces/_schema/report-page.json), so a gap with no task cannot be hidden or forgotten. Each later card that closes a gap removes that gap's tag in the same commit, and the table shrinks as work lands.

type: build

What a person sees:
- On the generated schema page: a section Report gaps by section, with the columns section | element | waiting on | task, and one count line. The count line prints five figures: gaps, with a task, NO TASK, task-132 retirements and not a gap.
- On the report itself: nothing changes on any target. The page goldens move only by the fingerprint of the page schema.

Scope:
1. The one design list. The closed list of the P1 test (BRIEF_IDS in report-page.logic.test.ts) becomes the draft v3 elements. It stays page-wide and exact both ways. P1 checks the set of ids only.
2. 73 owed entries. Each element v3 draws that the schema lacks joins the existing owed list, with a section, a why written as Name: reason, and a task.
3. A task tag on every waiting part and owed entry. The value is a task-N (or a list of them) or the words NO TASK, optionally followed by a bracket. Two bracket forms classify a row: NO TASK (not a gap: ...) and task-132 (retire: ...). The existing why texts are not rewritten.
4. Nothing is retired in this card (RR-0868): the rows v3 does not draw are kept and tagged as not a gap. Switch point SW-RETIRE-OP1 holds the full edit set of a later retire ruling, which task-518 would carry.
5. The generated table. report-schema.mjs reads report-page.json and prints the table and the count line on the schema page it already writes.
6. The form-only tests, each direction proven red.
7. Re-capture. The fingerprint of the page goldens and of the landing sample is re-captured.
8. Spec 126 note. One dated note in the REPORT section, then rule-lists.mjs page --write.
9. Task-67 joins. The design-fit proof row (scripts/analysis/proof-slices.json:12) gets blockedBy as an empty list with a reason, and its pin (src/tests/proof-slice.logic.test.ts:278) follows.

Not in scope:
- any binding, field, source or engine change;
- the declaration (report-v2.decl.json is untouched, so the 72 report goldens do not move);
- the work of task-518, task-519, task-132, task-135, task-138 and task-186;
- the per-section lock, the snapshots and the launch/close line, all dropped by RR-0866;
- the separate list file and the per-card verified tally of PLAN-345-v2, which RR-0863 superseded;
- releasing the Backs onto a laneway hold (RR-0661 Q3, his to release; parcels.abuts_laneway is stored);
- removing any row from the page (RR-0868: kept and tagged as not a gap);
- a repo check against the draft v3 mock (RR-0868).

Dependencies:
- task-503 folds first. Its 16 bindings land before the tags are written.
- The push (RR-0762 D2; RR-0856).
- task-62 is DONE and the orchestrator drops it.
- task-518 and task-519 depend on this card. task-132 runs behind this card (RR-0868) and is re-planned after it.

Element ids delivered: none

Files: backlog/tasks/task-345 - CHK.6a-Fill-report-design-elements.json-from-elements-by-inc.json-and-land-RS-12-one-lane-117-elements.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-120-1.json, docs/reports/panels/MF-120.json, scripts/surfaces/_schema/report-page.json, scripts/analysis/report-schema.mjs, docs/reference/maxbld-report-v2-schema.md, src/tests/surfaces/report-page.logic.test.ts, src/tests/report-schema.logic.test.ts, src/tests/fixtures/report-page/, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, scripts/analysis/proof-slices.json, src/tests/proof-slice.logic.test.ts, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/reports/generated/rule-lists-by-kind.md

(MF-120 is the queue id of this card, claimed by the orchestrator. If the CLI title edit renames the card file, the orchestrator replaces the first Files entry once with the new name.)

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md):
- RR-0866 (:4597): "yes whole report - let's add this to task 345 - simple solution. ... What I want to know is which Task this is linked to and can it be combined with another task. the fixes and tasks arent clear in the artifact". Ruled: the smallest fix on the existing set-up, for the whole report in one pass.
- RR-0867 (:4599): "1. Approved - for the new task F ... 2. Approved new task s ... 3. scope - yes. How will these new cards work with the existing cards and tasks ... Start the planning for task 345". This created task-518 (card F, MF-121) and task-519 (card S, MF-122).
- RR-0868 (2026-12-07): "TASK 345 recommendations approved." Ruled:
 - OP-1: the rows draft v3 does not draw are kept and marked not a gap; nothing is retired by task-345, and task-518 retires what he later rules.
 - OP-2: the size-sheet Confidence line stays NO TASK, shown on the generated table.
 - OP-3: no repo check against the v3 mock.
 - task-132 runs behind task-345.
- RR-0863 (:4582): task-67 joins task-345 and takes the dead label as joined.
- RR-0864 (:4589): section by section, in the order of the report.
- Operator, 2026-12-07: "you need to use a generaotr or you will forget or miss some".
- RR-0794 (:4170): the approved design is draft v3, pub-v3/B-current.html.
- RR-0646 (:3299): "the report should be a schema and match to the existing database fields".

## Acceptance criteria
- #1 The schema page shows Report gaps by section, in report order, with a task or NO TASK on every row.
- #2 Its count line reads 142 gaps, 93 with a task, 49 NO TASK, 6 task-132 retirements and 23 not a gap, over 171 rows.
- #3 TG1, TG2, TG4, P1, E-GAP and proof-slice each go red at the parent, then green.
- #4 Canaries a to f (fe.15) are green.
- #5 The station suite passes before the output review.

## Implementation Plan
PLAN-345-v4. task-345: every gap of the approved report recorded in the page schema with its task, and printed in one generated table. Default D: nothing retired (RR-0868).

Known traps: Spec 137 §7.6 sha256:dd765dcdab10

0. Head, lanes, order
- Board head 09f9783ec. Cites are re-read there.
- task-503 is RUNNING (closed, fold owed). It holds report-page.json, report-page.logic.test.ts, Spec 126, the page goldens and the landing sample. These are cited by name or test name only, except where a round 2 seat quoted a line at this head.
- Order:
 1. task-496 runs its database job.
 2. task-503 folds.
 3. The push.
 4. This card launches and folds.
 5. task-518 and task-519.
 6. task-132, re-planned (behind this card, RR-0868).
- STOP at launch if the 16 parts of task-503 are not bound on the board.

1. Rules quoted first (DoD #1)
- Spec 126 5.0 (126:373): There is one source, and everything else is emitted from it. The page schema stays the one registry.
- Spec 136 fe.34 (FE-34): report-page.json is the one contract of the page.
- fe.06 says confidence is always shown. So the cost-sheet Confidence row stays on the page, tagged as not a gap. The size-sheet Confidence owed entry (R+15.C) stays NO TASK, shown on the generated table (RR-0868).
- fe.56 (FE-56) and Spec 08 11.3 (08_agents.md:500): Every lock is proven in BOTH directions.
- fe.15 (FE-15): the canaries.
- fe.48 (FE-48): the scratch mock is a reference, never copied in.
- Spec 124 R-HM (124_step_standard_policy.md:268): a generator --check gates names, types, presentation and pending states; its outputs are generated, never hand-edited.
- Spec 137 7.1 (:209): about 80,000 characters of diff per part, two parts at most.
- 124a R-IZ (:992): no tool, field or rule the card or ruling did not name.
- Principles served: observable, standardized, accurate, understandable, simple (RR-0860; RR-0866).

2. Changes per file

Boundary (00_engineering_standards.md 10.2): the edits under scripts/ are the page schema data and its doc generator, so there are no data-entry path changes.

Derivation from generated-gaps.tsv (114 rows = 112 waiting parts + 2 owed entries). It was recomputed read-only with the tag rule below; the command is named in R4.
- task-503's fold binds 16 Option 1 parts (their reasons name task-495). That leaves 96 waiting parts and 2 owed entries: 98 rows in the schema.
- Adding 73 owed entries gives 171 rows.
- Not a gap: 23. Six neighbours no-data fallbacks, 1 lot-size sheet error line, 10 undrawn parts on o1 and o2 (B9.12 x2, B9.13 x2, B10.5 cost.row.value x2, cost.badge x2, cost.rate x2), 2 size-sheet Sides parts, 3 B10.6 parts (o1 to o3) and 1 footer owed entry.
- task-132 retirements: 6.
- Gaps: 142 = 171 - 23 - 6. That is 70 waiting in the schema after the fold, plus 72 drawn by v3 and not in the schema.
- With a task: 93 = 30 tagged parts and owed entries + 63 new owed entries.
- NO TASK: 49 = 40 + 9.

The row rule: a row is not a gap when its tag begins NO TASK (not a gap:. A row is a task-132 retirement when its tag contains (retire:. Every other row is a gap, with a task or NO TASK. The count line counts rows; a table row is one group of parts, and each group holds one part today.

scripts/surfaces/_schema/report-page.json (C1):
- (a) The task key goes on each of the 96 waiting parts, on its own line before why, so no existing line changes:

| Tag | Parts |
|---|---|
| NO TASK (data: task-214) | 20: cost value o1 to o8; cost sheet rows B10.1 to B10.4 o1 to o3 |
| task-518 | 12: face Sides 2, version line 2, detail count 2, Notes heading 2, (estimate) 2, Neighbourhood 1, phone copyright 1 |
| NO TASK (not a gap: v3 draws no such row) | 10: the undrawn parts on o1 and o2 |
| NO TASK (data: task-188) | 8: Can you build bigger, o1 to o8 |
| NO TASK (not a gap: fallback text beside a bound value) | 6 |
| task-132 | 6: Option 3 rows |
| task-132 (retire: v3 draws no such row) | 6: Option 3 B9.6, B9.8, B9.10, B10.5, cost.badge, cost.rate |
| NO TASK (not a gap: drawn as the B10 note) | 3: B10.6, o1 to o3 |
| NO TASK (cost wording, open item 24) | 3: the B10 note |
| NO TASK (no cost date stored, open item 24) | 3 |
| task-519 | 3: B15 x2 and B16 |
| NO TASK (held: RR-0060) | 3: Option 6 |
| task-186, task-187 | 3: Option 8 |
| NO TASK (not a gap: v3 draws Sides on the face only) | 2: the two size-sheet Sides parts |
| NO TASK (How? steps, open item 19) | 2 |
| task-135, task-78 | 2 |
| task-138, task-78 | 2 |
| NO TASK (held: RR-0661 Q3) | 1: Backs onto a laneway |
| NO TASK (not a gap: the server sends the refusal text, MF-19) | 1 |

 Sum: 96.
 - B10.6 and the B10 note are one element, so the B10.6 row part is tagged not a gap and only the note carries the gap.
 - B16, the Option 2 pointer, keeps its part and is tagged task-519 until the strip lands.
 - The face Sides parts carry task-518, and the two sheet Sides parts are tagged NO TASK (not a gap: v3 draws Sides on the face only).
- (b) The 2 existing owed entries get a section and a task: picture B4 (section options) gets task-485, task-502; ad D2 (section o3) gets task-216.
- (c) The 73 new owed entries, each with brief, section, why (written Name: reason) and task:

| Section | Entries | Tags |
|---|---|---|
| summary | 3 | tile pictures task-485 (hand-walked); This-lot box and phone options sheet task-518 (hand-walked) |
| lot | 1 | City lot record task-518 (hand-walked) |
| o1 | 10 | 3 task-485 (gallery, blueprint, side picture); 5 task-518 (sheet lot rows, Buildable width, Front yard label and (estimated), by-law list, five-notes shape); 2 NO TASK (size-sheet Confidence R+15.C, Building bigger title) |
| o2 | 11 | the same 10, plus the project strip task-519 |
| o3 | 14 | 3 task-485; 8 task-132 (incl. Storeys reads the by-law limit); 1 task-519; 2 NO TASK |
| o4 | 15 | 3 task-485; 9 task-132 (incl. Suite Size, task-289 named too); 1 task-519; 2 NO TASK |
| o5 | 6 | 2 task-485; 4 task-135, task-78 (task-289 for the views) |
| o6 | 1 | NO TASK (held: RR-0060) |
| o7 | 4 | task-138, task-137, task-78 |
| o8 | 7 | 2 task-485; 5 task-186, task-187 |
| footer | 1 | the dropped Sources sentence, ruled by fe.64 and task-127: NO TASK (not a gap: ruled, fe.64, task-127) |

 Sum: 73. 63 have a task, 9 are NO TASK gaps, and 1 is not a gap.
 - task-518 carries 12 parts and 13 owed entries, 25 in all.
 - Owed entries by section, existing 2 included: summary 3, lot 1, options 1, o1 10, o2 11, o3 15, o4 15, o5 6, o6 1, o7 4, o8 7, footer 1. Total 75.
 - Ids: GAL, BP, VIEW-S, R+15, R+15.C, B9.21, B9.14.1, B9.22, RR.2, OS.1, F2.1, ROOF, SUITE, GS-HS, GS-SS, GS-SC, R+22, REN, REN-UB, RIMG, R+24, R+31. A fix owed on a bound part (Option 3 Storeys, the Option 1 and 2 notes shape) is an owed entry carrying the brief of that part.
 - No entry uses the word favourite (the report-favourite word lock).
- (d) $comment: one dated note for RR-0866, RR-0867 and RR-0868.
- Why the new key is safe: core.ts builds a pending part from role, brief, pending and text only (src/lib/surfaces/report/core.ts:540-543), and nothing checks the part keys of the table. The task key never reaches a built tree. report-page.schema.json validates trees, so it is unchanged.

scripts/analysis/report-schema.mjs (C1):
- loadInputs (:69) also reads report-page.json. It wraps the read and the parse of report-page.json in a ReportSchemaError that names the file. A raw SyntaxError would otherwise come from readJson at :45.
- It checks the shape of every part and owed entry before grouping. A part needs a brief and a role; an owed entry needs a brief, section, why and task. A failure is a named error.
- render (:526) adds the section Report gaps by section, inserted after the Gates table.
 - The columns are section | element | waiting on | task.
 - Rows run in the section order of the page.
 - Waiting parts are grouped by section, brief, role, task and why; owed entries come one per row.
 - The element cell of a waiting row is the page text of its label part. The element cell of an owed row is the text of its why before the first colon.
 - Waiting on is the why, whole.
- The count line prints the five figures.
- The section shows task ids only, never their status.
- Its provenance line names scripts/surfaces/_schema/report-page.json and Spec 126 5.0. The SPEC LINK headers of report-schema.mjs and of its test name the same.

docs/reference/maxbld-report-v2-schema.md: regenerated. It gains 171 table rows.

src/tests/surfaces/report-page.logic.test.ts (C1):
- BRIEF_IDS gains the new owed ids. Nothing is removed from it.
- New tests TG1, TG2 and TG4 (section 3).
- The T3 pin of task-503 is untouched (default D).

src/tests/report-schema.logic.test.ts: new test E-GAP.

scripts/analysis/proof-slices.json:12: blockedBy becomes an empty list with the reason "design fit is the generated gap table of task-345 (RR-0863 item 1); RS-12 is not built". The chk3-nothing-new row at :9 is the precedent for an empty list. The pin at src/tests/proof-slice.logic.test.ts:278 is re-pinned to an empty list. The test at :46 fails on a DONE blocker, so with an empty list the row stays green after this card reaches DONE.

Fixtures (C1): npx tsx scripts/surfaces/report-page-capture.ts re-stamps the report-page.json fingerprint in the 32 page goldens and the landing sample. No tree, illustrative key or response fixture changes, and the props member is not touched. report-page.ui.test.tsx has no pin on these rows (a grep of it for the undrawn rows returns none), so it is edited only if the captured fixtures move.

Spec 126 (C2): one dated note in the REPORT section, at most 600 characters, recording RR-0866, the task tag and the generated table. Then node scripts/analysis/rule-lists.mjs page --write.

Data sources (trap 8): everything reads committed files only, never the database. The tags say nothing about values on dev.

3. Tests (written first; red at the parent of the commit, then green)
Every plant is a mutated structuredClone copy of loadInputs, or of the page table, never the committed file.
- TG1: every waiting part and every owed entry has a task matching ^(task-\d+(, task-\d+)*|NO TASK)( \(.+\))?$, and every owed entry has a section.
 - Red at the parent (no tags).
 - Plants, each red: a part with no task; a tag task-; a tag maybe; an owed entry with no section.
- TG2: first asserts that the set of task ids read from the tags is not empty, so it is red at the parent.
 - It then reads every task-N token, bracketed ones included, and matches the prefix task-N followed by a space and a dash in backlog/tasks (the read of proof-slice.logic.test.ts:47). So a tag may name only cards present on the board when the lane launches.
 - No status is read.
 - Plant: task-99999, red.
- TG4: pins 75 owed entries by section, as listed in 2(c).
 - Red at the parent.
 - Plant: drop one owed entry, red.
- P1, the existing test with the list updated.
 - Red at the parent: the new ids are not placed.
 - Plants, both red: the plant drops the only owed entry holding F2.1; an id not in the list is added.
- E-GAP (report-schema.logic.test.ts): the schema page holds the section header. E-GAP asserts the five figures 142, 93, 49, 6 and 23 and the printed row count 171. The Neighbourhood row reads task-518.
 - Red at the parent.
 - Plants: an untagged part in a copy makes render throw a named error; a broken JSON copy gives the named error, not a SyntaxError.
- proof-slice.logic.test.ts:278: re-pinned to an empty list. Red at the parent.
- The red of TG1 and TG2 at the parent is recorded in the C1 commit body.
- Kept green:
 - report-binding, contract-binding, report-image-select and report-footer-date;
 - the --check drift test (report-schema.logic.test.ts:50);
 - mcfront-proof canaries a to f;
 - the report-favourite word lock;
 - the T3 pin of task-503;
 - the mobile suite.

4. Commits in order
- C0: prereg-MF-120-1.json, alone with the card file.
- C1: report-page.json (tags and owed entries); report-schema.mjs; report-page.logic.test.ts; report-schema.logic.test.ts; proof-slices.json and proof-slice.logic.test.ts; the regenerated schema page; the re-captured fingerprints. TG1, TG2, TG4, P1, E-GAP and proof-slice go red, then green.
- C2: the Spec 126 note and rule-lists-by-kind.md.
- C3: the review records and MF-120.json, then the two-commit close. The queue status line is the orchestrator's, on the board.

5. Regenerations (in C1 unless noted; each followed by --check)
1. node scripts/analysis/report-schema.mjs --write.
2. npx tsx scripts/surfaces/report-page-capture.ts.
3. In C2: node scripts/analysis/rule-lists.mjs page --write.
4. After all commits: the station suite before the output review, and node scripts/violations/generate-surface-registry.mjs --check.

6. Size estimate
Characters of diff. Hand rows are a GUESS calibrated x1.3 to x1.8; generated rows are computed; goldens are exempt (rule-lists.json:264).

| Item | Characters |
|---|---|
| report-page.json: 98 task lines of about 40 | 4,000 |
| report-page.json: 73 owed entries of about 220 | 16,000 |
| page-table tests (list, TG1, TG2, TG4, plants) | 6,000 |
| report-schema.mjs (read, shape check, render) and E-GAP | 6,000 |
| proof-slices.json and its test | 400 |
| landing sample fingerprint | 500 |
| Spec 126 note | 800 |
| prereg and panel | 8,500 |
| Hand subtotal | about 42,000 raw, 55,000 to 76,000 calibrated |
| generated table, 171 rows at 150 to 250 characters a row | about 26,000 to 43,000 |
| Total | about 81,000 to 119,000 |

Two parts within RR-0689, under the 160,000 stop. If measured over, STOP and ask.
Time: GUESS one lane day (basis: task-503, a page-table card of similar size).

7. Output review
- Per Spec 08 :359: the code-review lens on the diff, the hook checks, and one separate read-only grounder that also checks the diff against this plan and each acceptance line.
- Before the output review, the lane writes a Self-checklist (00_engineering_standards.md:288) of 5 to 10 items, PASS or FAIL each against the actual diff. The items come from the acceptance lines and Spec 126 5.0.

8. Risks, collisions and the notes for other cards
- R1, task-503: this card launches after its fold. Its T3 pin is untouched under default D.
- R2, task-132: its plan adds B9.21 and B9.14.1 to BRIEF_IDS and places B9.6 and B9.7 through owed. After this card those ids are present. Its re-plan must add section and task to its owed entries (B9.6, B9.7, B9.8 to B9.10, B9.21, B9.14.1), or TG1 rejects them. It then converts its tagged rows, including the six retirements.
- R3, presentation keys: RS-4 reads top-level registry keys only (report-schema.mjs:223, :226). Nothing fails when row.coverage or row.fsi go unused; only row.cost_conf is also used by o3.
- R4, the census:
 - The 114 rows come from gaps.cjs, which writes generated-gaps.tsv. It is read-only over report-page.json and is saved beside its output at ~/Buildo-scratch/lanes-20261207/mcreport345/gaps.cjs.
 - The tags were derived from that file by the derive-tags command, also kept there (derive-tags.cjs).
 - The 73 owed entries come from compare-mock, a one-off read-only comparison of the words of the mock with the words of each section's page parts, kept there as compare-mock.cjs, plus a hand walk for things drawn without words. The hand-walked rows are labelled.
 - Because draft v3 lives outside the repo (fe.48), the check against draft v3 stays outside the repo. P1 is the two-way check inside it. No repo check against the v3 mock is built (RR-0868).
- R5, task-67: dead label as joined (RR-0863 item 1). Its design-fit row has an empty blockedBy with a reason.
- R6, every later report card: from this card on, any commit that touches report-page.json also runs node scripts/analysis/report-schema.mjs --write. The pre-commit check refuses otherwise. This applies to task-127, task-132, task-264, task-518 and task-519.
- Note for task-518: in the same commit that closes a gap, remove its task tag or owed entry in report-page.json and regenerate the schema page. Your 25 rows are 12 parts and 13 owed entries; the size-sheet Sides parts are tagged not a gap. If he later rules retire, the retirement is yours, with the edit set of SW-RETIRE-OP1 (RR-0868).
- Note for task-519: you draw the strip on Options 1 to 4. Replace the parts and owed entries tagged task-519, and remove the Option 2 pointer B16 when the cards draw.
- Note for task-132: convert or retire your tagged Option 3 and 4 rows. Add section and task to your owed entries. Re-ground your plan after this card folds.

How the new cards work with the existing cards and tasks:
1. task-345 goes first. It writes a tag on every gap, either the task that owns it or NO TASK, and the schema page prints them all.
2. task-518 finishes the built sections (summary, lot information, Options 1 and 2), including Neighbourhood.
3. task-519 draws the neighbours' project strip on Options 1 to 4.
4. task-132, task-135, task-138 and task-186 keep their own options; their gaps are already tagged with their names.
5. task-214 (cost run), task-188 (CoA data) and task-485/502 (pictures) keep their data. Where no card wires a data item onto the page, the row says NO TASK with its data owner.
6. Each card removes its tags as it closes gaps, so the table shrinks and anything left shows its task or NO TASK.

9. Switch points

| Switch | Status | Built arm |
|---|---|---|
| SW-FORM (simple form, whole report) | RULED (RR-0866) | sections 2 to 4 |
| SW-TAG (a task key, no why rewrite) | grounder ruled fold | 2 (a) |
| SW-TEST (form and existence only) | grounder ruled fold | TG1, TG2 |
| SW-TASK67 (dead label as joined) | RULED (RR-0863 item 1) | proof-slices.json |
| SW-RETIRE-OP1 (retire the rows v3 does not draw) | RULED (RR-0868): not built | the edit set below, kept as the note for task-518 |

SW-RETIRE-OP1 is a switch point, not built. RR-0868 keeps the rows and tags them as not a gap. If he later rules retire, task-518 carries it, and this is the full edit set:
- One count: 11 value parts, 6 label parts, 6 items. The 11 value parts, each by brief and role:
 - B9.12 size.row.value and B9.13 size.row.value on o1 and o2;
 - B10.5 cost.row.value on o1 and o2;
 - B7 cost.badge and B7 cost.rate on o1 and o2;
 - B16 nbr.pointer on o2.
 Their 6 label parts go too. So do the two B9.16 size.row.value parts, if the sheet Sides are included.
- Drop B9.12, B9.13 and B16 from BRIEF_IDS with a dated comment (the task-484 E1 precedent in report-page.logic.test.ts), and add a plant that puts one back.
- Drop the Lot coverage and Floor space index rows from O1_SIZE and O2_SIZE (13 rows become 11), and add them to the red-at-parent list.
- Delete the illustrative keys in the landing sample before the capture: size.row.value B9.12 and B9.13 on o1, o2 and o4 to o7; cost.rate on those six; the common nbr.pointer. The sample line rises to about 12,000 characters. Run the capture clean after the fold of task-503.
- The T3 pin of task-503 goes from five to three. The task-503 pins of B9.12 and B9.13 would be knowingly reversed.
- Cite each group by its real source:
 - the pill: his words, open-questions.md:1087-1088;
 - the Confidence row: the orchestrator Reading on that line;
 - Lot coverage and Floor space index: no ruling;
 - B16: no ruling.

Known traps block:
1: not applicable, every count pin (the P1 list, TG4, E-GAP figures, proof-slice) moves in one commit (C1) only, with the generated page regenerated in that same commit.
2: applies, section 5 and the Files line: docs/reference/maxbld-report-v2-schema.md (report-schema.mjs), the page goldens and landing sample fingerprints (report-page-capture.ts), rule-lists-by-kind.md (rule-lists.mjs page).
3: applies, section 4: commit messages name rows in words; the trailers carry only task-345 and MF-120.
4: applies, section 0: cites re-read at 09f9783ec; files held by task-503 are cited by name except round 2 seat lines, and the lane launches after its fold.
5: not applicable, no value key is added or removed: nothing is retired and the task tag never reaches a built tree (core.ts:540-543).
6: not applicable, no new file is added under any chk3 component glob; the change is data, tests and the existing generator.
7: applies, section 3: report-page.logic, report-schema.logic and proof-slice.logic were found by grep and are on the Files line; report-page.ui has no pin; any other red joins by dated note.
8: applies, section 2 Data sources: tags read committed files only; no database read and no claim about dev values.
9: applies, section 2 Fixtures: the response fixtures and trees are carried over unchanged by report-page-capture.ts, the named writer; only the fingerprint moves.
10: applies, the Description: the Files list is written once.
11: applies, section 4: the prereg (C0) and the panel record (C3) are each written once, last.
12: not applicable, nothing changes on the report page itself under default D; no layout, row or text moves on any target.
13: applies, section 2: no placeholder copy is added; the existing pending texts are kept and only tagged.
14: applies, Not in scope and R6: the v1/v2 items and every later report card are covered by the regenerate-on-touch note (R6) and the dropped list.

Acceptance:
- The schema page shows Report gaps by section, in report order, with a task or NO TASK on every row.
- Its count line reads 142 gaps, 93 with a task, 49 NO TASK, 6 task-132 retirements and 23 not a gap, over 171 rows.
- TG1, TG2, TG4, P1, E-GAP and proof-slice each go red at the parent, then green.
- Canaries a to f (fe.15) are green.
- The station suite passes before the output review.

Questions: none (OP-1 to OP-3 ruled by RR-0868).

Superseded plan review round 1: 63 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-345/GROUNDER-PLAN.md; triage docs/reports/reviews/task-345/TRIAGE-PLAN.md
Superseded round 1 plan-compliance-agents-s5-1to3#1 HIGH folded #1 (gen-design-eleme
Superseded round 1 plan-compliance-agents-s5-1to3#2 MED folded the new 190 is deriv
Superseded round 1 plan-compliance-agents-s5-1to3#4 MED folded in a copy, set verif
Superseded round 1 plan-compliance-agents-s5-1to3#6 MED folded The places a cut cou
Superseded round 1 plan-compliance-agents-s5-1to3#7 MED folded The MF-120 queue sta
Superseded round 1 plan-compliance-agents-s7-s11#1 HIGH folded Every rule list is o
Superseded round 1 plan-compliance-agents-s7-s11#3 MED folded the code-review lens
Superseded round 1 plan-compliance-inc-F#1 HIGH folded are replaced by the
Superseded round 1 plan-compliance-inc-F#6 MED folded B9.8 to B9.10 are ta
Superseded round 1 plan-compliance-ms-F#1 HIGH folded node scripts/analysi
Superseded round 1 plan-compliance-ms-F#2 HIGH folded lists 190 elements d
Superseded round 1 plan-compliance-ms-F#3 HIGH folded and #4 (D1 to D5 red
Superseded round 1 plan-compliance-ms-F#4 HIGH folded A part is bound when
Superseded round 1 plan-compliance-ms-F#5 MED folded owed: every reason t
Superseded round 1 plan-compliance-ms-F#6 MED folded the orchestrator mak
Superseded round 1 plan-compliance-plan-protocol#1 HIGH folded task-67's two-way ga
Superseded round 1 plan-compliance-plan-protocol#2 MED folded Bound means a declar
Superseded round 1 plan-compliance-plan-protocol#4 MED folded Until he rules, task
Superseded round 1 plan-compliance-plan-protocol#6 MED folded the four column defi
Superseded round 1 plan-compliance-surface-136#1 HIGH folded the two-way gate D1
Superseded round 1 plan-compliance-surface-136#2 HIGH folded (gen-design-elements
Superseded round 1 plan-compliance-surface-136#3 MED folded Total: 190, derived
Superseded round 1 plan-compliance-surface-136#4 HIGH folded not linked to the pa
Superseded round 1 plan-error-paths#1 MED folded A missing or unreada
Superseded round 1 plan-error-paths#2 MED folded a card may credit ro
Superseded round 1 plan-ux#1 HIGH folded Tests E1 to E12, C1
Superseded round 1 plan-ux#2 MED folded Reasons: every disti
Superseded round 1 plan-ux#3 MED folded the caveat sentence,
Superseded round 1 plan-ux#5 MED folded T is the number of e
Superseded round 1 integration#1 MED folded At a fold the page i
Superseded round 1 integration#2 HIGH folded The separate grounde
Superseded round 1 integration#3 MED folded loads only this modu
Superseded round 1 integration#4 MED folded The line is matched
Superseded round 1 reality-check#1 HIGH folded Of the owed, about 4
Superseded round 1 reality-check#2 MED folded field-map page (gene
Superseded round 1 regression#1 HIGH folded docs/reference/maxbl
Superseded round 1 regression#2 MED folded The fold code does n
Superseded round 1 regression#3 HIGH folded This is on the criti
Superseded round 1 regression#4 MED folded check-task-files alr
Superseded round 1 regression#6 MED folded Verified means bound

Plan review round 1: 58 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-345/GROUNDER-PLAN.md; triage docs/reports/reviews/task-345/TRIAGE-PLAN.md
plan-compliance-agents-s5-1to3#1 MED folded Derivation from gene
plan-compliance-agents-s5-1to3#2 HIGH folded first asserts that t
plan-compliance-agents-s5-1to3#3 MED folded The count line print
plan-compliance-agents-s5-1to3#5 MED folded the check against dr
plan-compliance-agents-s7-s11#1 HIGH folded E-GAP asserts the fi
plan-compliance-agents-s7-s11#2 HIGH folded The red of TG1 and T
plan-compliance-agents-s7-s11#4 MED folded a table row is one g
plan-compliance-agents-s7-s11#5 MED folded compare-mock, a one-
plan-compliance-inc-F#1 HIGH folded A row is a task-132
plan-compliance-inc-F#2 HIGH folded It then reads every
plan-compliance-inc-F#4 MED folded The 114 rows come fr
plan-compliance-ms-F#1 HIGH folded Gaps: 142 = 171 - 23
plan-compliance-ms-F#2 HIGH folded BRIEF_IDS gains the
plan-compliance-plan-protocol#1 HIGH folded task-132 retirements
plan-compliance-plan-protocol#2 HIGH folded matches the prefix t
plan-compliance-plan-protocol#3 MED folded The tags were derive
plan-compliance-surface-136#1 HIGH folded So the cost-sheet Co
plan-compliance-surface-136#2 MED folded The row rule: a row
plan-compliance-surface-136#3 MED folded The Neighbourhood ro
plan-compliance-surface-136#4 MED folded P1 is the two-way ch
plan-compliance-surface-136#5 MED folded the dropped Sources
plan-engineering-eng-all#3 MED folded the lane writes a Se
plan-error-paths#2 MED folded a broken JSON copy g
plan-ux#1 HIGH folded task-503's fold bind
plan-ux#2 MED folded B16, the Option 2 po
integration#1 HIGH folded so with an empty lis
integration#2 HIGH folded Drop B9.12, B9.13 an
integration#3 MED folded Drop the Lot coverag
integration#4 HIGH folded Delete the illustrat
integration#5 MED folded RS-4 reads top-level
reality-check#1 MED folded the two sheet Sides
reality-check#3 MED folded the plant drops the
reality-check#5 MED folded Nothing fails when r
reality-check#7 HIGH folded blockedBy becomes an
regression#1 HIGH folded BRIEF_IDS gains the
regression#2 HIGH folded Drop the Lot coverag
regression#3 HIGH folded Run the capture clea
regression#4 MED folded design fit is the ge
regression#5 MED folded any commit that touc

## Implementation Notes
2026-11-19 taken on the board at lane launch (lane BL-CHK6A, worktree /Users/brettpreston_macmini/Buildo-wt-chk6a, branch wf1/inc1b-chk6a), RR-0240

2026-11-19 HELD: launched by the script, not built. Operator: "That's a large build." The RR-0303 condition ("if it isnt a big job") is not met in the operator's words; waits for the operator's decision on task-342.

Dated note 2026-11-19 (M-246, prior text kept; RR-0306 · task-345 · Backlog; operator, verbatim: "I would agree")

2026-11-19 (R15, task-346): stays LATER by RR-0305 and RR-0306 (decision-91); not needed by task-68; tied up from the Loose ends task (task-343).

DATED NOTE 2026-12-07 (board record by the orchestrator; RR-0860, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4563, operator, verbatim: "Let's ground this plan - add the right label update the task and run it next before option3 and 4. [...] Build as we go - we show see the field to databse - should be observable , standardized, accurate and understandable - minimal scope and simple"): the LATER hold of the 2026-11-19 task-342 ruling is lifted for the build-as-you-go form only: the list seeded with every element of the approved report (draft v3), rows verified per report card, a close check on a card's element ids delivered line, the count visible. Labels LANE-REPORT and McFrontend added; order 1006 (after task-503, before task-132); priority high. The body is replaced by the reviewed plan at the plan stage (planner brief ~/Buildo-scratch/lanes-20261207/mcreport345/PLANNER-BRIEF.md); task-67 is settled in that plan. No OPT label until the plan review passes (RR-0695). No build commit before the push (RR-0762 D2).

Dated note 2026-12-07 (orchestrator record; RR-0860, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4563-4568; plan grounder Heron-Rule-P345, docs/reports/reviews/task-345/GROUNDER-PLAN.md): acceptance criteria #1 (gen-design-elements.mjs --check), #2 (117 elements with design_refs) and #4 (D1 to D5 red and green cases in tests/report-design-fit.test.mjs) are replaced by the list in the Acceptance Criteria block; old #3 (report-schema --check prints RS-12 PASS) is kept within the new #1. The basis is RR-0860's Asked line (:4565) and Ruled line (:4566), which are the orchestrator's record, not the operator's words: tasks 345 and 67 change from one fill of 117 elements to the build-as-you-go form. His verbatim words (:4564) include "minimal scope and simple"; they do not name the generator, so dropping it is the orchestrator's reading. The old 117 counted distinct ids (117 with E1, 116 without); the new 190 is derived and counts each id once per group. No design_ref is built, and the two-way gate D1 to D5 is not built; task-67 stays live.

DATED NOTE 2026-12-07 (board record by the orchestrator): PLAN-345-v3 replaces v2. The operator withdrew the separate-list form (RR-0863) and ruled the simple form on the existing page schema, whole report, one pass (RR-0866), with scope = what draft v3 draws plus later rulings and two new cards for the no-task gaps, task-518 and task-519 (RR-0867). The plan was written from generated lists (~/Buildo-scratch/lanes-20261207/mcreport345/generated-gaps.tsv; his words: "you need to use a generaotr or you will forget or miss some") and the grounder Heron-Rule-P345 checked the gap list first (grounder-gap-list.txt, nine corrections, all folded). The title, type and dependencies are set with it: task-503 replaces task-62 (DONE). Task-67 joins this card.

DATED NOTE 2026-12-07 (board record by the orchestrator): PLAN-345-v4 replaces v3 after plan review round 2 (nine lens outputs, 46 findings; three seats, 24 findings; grounder Wren-Rule-P345R2 ruled all 70, fold required). The operator approved the grounder's three recommendations (RR-0868, verbatim "TASK 345 recommendations approved."): the rows draft v3 does not draw are kept and marked not a gap, nothing is retired by this card; the size-sheet Confidence line stays NO TASK; no repo check against the v3 mock; task-132 runs behind this card. The round 2 grounder file was placed by the orchestrator byte for byte on his yes (RR-0869; the RR-0826 route) and confirmed by the grounder by sha256 29c59806e631.

2026-12-07 taken on the board at lane launch (lane mcreport345, worktree /Users/brettpreston_macmini/Buildo-wt-mcreport345, branch wf2/mcreport345), RR-0240

2026-12-07 lane mcreport345, commit 0: prereg-MF-120-1.json (round 253, claimed by the lane in ~/Buildo-scratch/ids/round-253 by mkdir) lands alone with this card before any frontend path moves. Launch check: task-503 is folded on the board (43b61c2ab); its 16 Option 1 parts are bound, and the page table holds 96 waiting parts and 2 owed entries, as plan section 2 counts.

2026-12-07 lane mcreport345: tests written first (P1 plant, TG1, TG2, TG4 in report-page.logic.test.ts; E-GAP in report-schema.logic.test.ts; the design-fit pin in proof-slice.logic.test.ts); red proven by a refused commit with only the tests and this card staged.

2026-12-07 lane mcreport345, commit 1: the tags and the 73 owed entries written into report-page.json by a one-off script from the plan rule (tag rule of derive-tags.cjs, entries of plan section 2(c)); report-schema.mjs prints Report gaps by section; the count line reads 142 gaps, 93 with a task, 49 NO TASK, 6 task-132 retirements and 23 not a gap, over 171 rows; the design-fit proof row has an empty blockedBy with its reason; 32 page goldens and the landing sample re-captured (fingerprint only). Red at the parent: 9 tests failed in the refused commit (P1, TG1 x2, TG2, TG4, E-GAP x3, the design-fit pin). Judgement calls within the plan's per-section counts: the o3 eight task-132 entries are lot view values, Storeys wrong link, sheet fitted rows, Buildable width, Front yard (estimated), sheet lot rows, by-law list and Other roof form; the o4 nine are lot view values, By-law specifications, See details and count, cost tile wording, size sheet, cost sheet, Other roof form, Suite Size and by-law list; the o5 two task-485 entries are the gallery and the side picture; the o6 entry uses brief B17; the summary tile pictures use brief A4; the footer Sources entry uses brief G2.

2026-12-07 deviation from plan section 4 (recorded, not re-planned): the panel record docs/reports/panels/MF-120.json lands in commit 1, not C3, because the commit gate (scripts/analysis/mcbylaws/panel.mjs runFrontend) refuses a McFrontend surface commit without it in its own tree (FAIL:P:no-record); task-497 placed its record in commit 1 the same way.

2026-12-07 lane mcreport345, commit 2: one dated note in Spec 126 (522 characters, after the task-503 note of the report page notes); rule-lists.mjs page --write left rule-lists-by-kind.md unchanged (no list resolves differently), so that file has no diff.

2026-12-07 lane mcreport345: STATION PASS on b84844317 (~/Buildo-scratch/push-station/pass/b8484431794e630fd72b3ac1ae881e487abb7d67.pass). Output review round 1: the code-review lens on the whole range (check-lane-close --review-diff, 11 files, 125,305 characters) cut by lens-input into two parts, context context-r5.md; 10 findings (MED 3, LOW 7) listed in docs/reports/lanes/2026-12-07/mcreport345/FINDINGS.md, none triaged. Grounder owed: the separate grounder rules every finding in GROUNDER.md before any fold (RR-0359).

2026-12-07 correction to the note above: the first lens run omitted the context sections, so its prompt hash did not match and the review commit was refused by check-lane-close; the lens was re-run on the same two inputs with --context context-r5.md and the five sections. The findings now listed are 7 (MED 3, LOW 2, NIT 2), none triaged; grounder owed.

## References
- docs/reports/plan-import/raw/2026-11-19/elements-by-inc.json
- scripts/surfaces/_schema/report-v2.decl.json
- ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md#L1160
- docs/reports/reviews/task-345/GROUNDER-PLAN.md
- docs/reports/reviews/task-345/TRIAGE-PLAN.md
- docs/reports/reviews/task-345/seat-integration-1.md
- docs/reports/reviews/task-345/seat-reality-check-1.md
- docs/reports/reviews/task-345/seat-regression-1.md
- docs/reports/reviews/task-345/seat-integration-2.md
- docs/reports/reviews/task-345/seat-reality-check-2.md
- docs/reports/reviews/task-345/seat-regression-2.md
- compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
- compliance:eng-all docs/specs/00_engineering_standards.md
- compliance:agents-s5-1to3 docs/specs/00-architecture/08_agents.md
- compliance:agents-s7-s11 docs/specs/00-architecture/08_agents.md
- compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
- compliance:inc-F backlog/docs/increments/doc-1 - Increment-F-requirements.md
- compliance:ms-F backlog/milestones/m-0 - increment-1·a-foundations-[f].md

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
- RR-0359 Nothing is folded before the grounder has ruled — "That's ridiculous to fold before the grounder review - the focus is on getting it right" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1687)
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
- RR-0794 the approved report design is draft v3 — "obviously the current one" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4171)
- RR-0166 Answer ONE-12
- RR-0799 the report value ladder
- RR-0803 task-132 size
- RR-0741 ridge the other way
- RR-0656 costs read Not yet available
- RR-0804 roof pairing table stored now on task-130
- RR-0805 one bounded push of d3ca67d6c approved; the small test fix goes by the small-fix card path, not an orchestrator commit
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
- RR-0060 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready — "I think we hold on the laneway suite" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:339)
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
- RR-0303 design-elements file: produce now if not a big job — "if it needs to be produced at some point - we should do it now - if it isnt a big job" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1160)
- RR-0306 task-342 answered: the proof tool does not wait for the design-fit check — "I would agree" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1178)
- RR-0307 task-340 answered: A.6 is built now from the existing entitlement read, compliant and researched first
- RR-0308 Semi question mock approved (task-319)
- RR-0309 Regenerated semi mock approved (task-319 stage 2)
- RR-0310 A.6 reset date served as a Toronto-time label (task-320)
- RR-0311 A.6 zero reports left still shows the line (task-352 question 1)
- RR-0312 No plan: an error page with a way to sign up (task-352 question 2)
- RR-0313 Search box says Enter a Toronto address (task-352 question 3)
- RR-0314 Outside-Toronto notice stays

## Milestone
m-0 Increment 1·A Foundations [F]

### Description

Increment F (re-opened, scenario slice)

### Objectives
- Foundations first: lane tooling, the eight automatic policy checks, the rulings register with its rebuild gate, and task status from evidence, so every later slice is checked in seconds and statuses cannot drift (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:724) "Operator, verbatim: "y - add these taks to our first incrememnt which is confusing search first, launch shared and increment 1""

### Deliverable
- Every commit checked automatically against the policies (scope, no special cases, nothing new without a ruling, no client maths, McStorage, design fit, ID and status words); task status computed from evidence; panels run through one command with truncation re-runs and a seat digest (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:725) "Ruling: the infra freeze is lifted for the named list only: eight automatic checks (scope; no special cases; nothing new without a ruling; n"

### Specs
- Spec 08 agent architecture (panels, DeepSeek substrate, failure modes): origin:docs/specs/00-architecture/08_agents.md
- PROTOCOL.md: ~/Buildo-scratch/panel-tools/PROTOCOL.md
- Build approach (panel-compiled): ~/Buildo-scratch/lanes-20261117/build-approach/REPORT.md
- inc6-guard RULES.md: ~/Buildo-scratch/inc6-guard/RULES.md
- MORNING-DECISIONS.md: ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md

### Register rulings of this group (operator words)
- RR-0136 2026-11-18: Increment 1·A (group F: INFRA.1-6, CHK.0-CHK.8) starts now: every task goes through the panel (seat K, CONTEXT block), then the build pass (PROTOCOL.md step F), then the build (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:729) "Let's start increment 1a - with the panels on all the tasks, build pass and then build"
- RR-0137 2026-11-18: For increments 1b-10: all tasks present to fulfil each increment's objectives and deliverables (rulings most relevant, McStorage policy, compliance, project objectives; ensure relevancy); tasks optimised holistically, then within each increment, updated in the plan (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:729) "ensure all tasks are present to fufill the increments objectives and deliverables"
- RR-0139 2026-11-18: Operator: run push 6 (lane PUSH6 runs the runbook; the operator does step 17); re-sort the plan; open decisions go to the answer page where the operator answers them (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:733) "1. let's push it 2. yes resort 3. add open decision to the artifact where I can answer them."
- RR-0140 2026-11-18: Question from the operator: another approach to pushes and GOs (options on the answer page as PG-1); not a ruling yet (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:733) "Is there another approach to my pushes and GO's? It really slows down the work"
- RR-0141 2026-11-18: Q-LT-1 answered y: the lanes.mjs claims registry is acceptable (a lock, not a message channel; Spec 08 dated note :151) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:733) "4. y"
- RR-0146 2026-11-18: Pushes and GOs: approval file AND push station (operator answer PG-1 d) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "PG-1 d (approval file AND push station)"
- RR-0147 2026-11-18: The lane policy is named McLane (operator answer NAME-1 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "NAME-1 a (McLane)"
- RR-0149 2026-11-18: Increment 1·A tooling (INFRA.1-6, CHK.0-8) is built in the Buildo repo under its hooks, suite, CI and history; not in ~/Buildo-scratch and not in a separate repo. Added to the infra-freeze named list. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:744) "Add to the named list.."
- RR-0150 2026-11-18: Infra freeze lifted for the named list only: the eight automatic checks, the rulings register and rebuild gate, and the lane tooling INFRA.1-6, all built in the Buildo repo under its hooks, suite, CI and history (no scratch-side parts, no separate repo). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:744) "Add to the named list.."
- RR-0152 2026-11-18: Increment 1·A re-uses existing repo mechanisms and drops the tasks that duplicate them (INFRA.1 via deepseek-exec SUB-ENG-1; guard.mjs dropped, hook into scripts/hooks; CHK.0 via decision-log R-HK; CHK.2 extends gate E/ledger; CHK.4 dropped, duplicate of report-no-maths MF-16; CHK.7 extends mcbylaws-queue-check); the list is panelled before build. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:750) "yes to re-use obviosouly, yes drop - run the panel as always"
- RR-0154 2026-11-18: When a task completes the next ready task starts at once; a task blocked on an operator question goes to the answer page and work moves to the next unblocked task; nothing waits idle. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:754) "it should pull the next task as something completes or move to the next task if a question remains"
- RR-0159 2026-11-18: Push 6: the plain-recapture question (R-CZ #38) goes to the R-MD panel. Increment 1·A panel scope: only tasks that change shape; tasks that only move get a home check, no content re-review. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:764) "y - what a mess - why is the panel revisting every task"
- RR-0161 2026-11-18: Work pulling (pull the next task on completion; a blocked task moves on) is a question for the Increment 1·A review panel, built into the gates; not an orchestrator commitments list. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:769) "this doesnt go to the commiments is was a question for Q2 incr 1a that is doing the review"
- RR-0186 2026-11-18: Increment-6 protection rules 1, 3, 7 and 9 are closed (D7 done); suites and pushes only through the push station and the operator; DB jobs only on the operator typed GO; rules 2, 4, 5, 6, 8, 10, 11 stay until push 6 lands. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:805) "y and your not following the McQueue rules"
- RR-0190 2026-11-18: Lane launches need an authorized plan for any repo worktree they write; every register row is marked operator words or orchestrator reading and only operator words feed reviews as rulings; orchestrator replies that recommend or name a ruling must cite file:line, an RR id or UNVERIFIED (enforced by hooks). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:813) "close the gap.  fix teh register"
- RR-0192 2026-11-18: Questions come to the operator only on database structure, the frontend, the user experience and storage; everything else is decided under the six-criteria rule, reviewed and logged as a McRecommendation card for audit. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:819) "I dont provide oversight on questions beyond the databse strcuture, the frontend the user experience and storage"
- RR-0193 2026-11-18: McRecommendations: every recommendation is a card in the repo decision log with customer / UX / space / DB-logic framing, options, rulings (operator words only), sources, research kept separate from the recommendation status (judgment only, reviewed, proven), five principles, what it serves, computed confidence and outcome. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:817) "the recommendation should be framed with an explanation that speaks to what I know"
- RR-0195 2026-11-18: Push the ready Increment 1·A commits (CHK.5, CHK.3) through the push station now, overriding inc6-guard rule 2 for them; push 6 rebases on top later. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:823) "Push them.  We need to make some progress"
- RR-0196 2026-11-18: CHK.5 and CHK.3 are not pushed before push 6; inc6-guard rule 2 stands (origin moves only by push 6); the CHK commits go right after push 6. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:825) "dont do itl... if its going to make another mess"
- RR-0200 2026-11-18: Recommendation tracking: Backlog.md decision records and Langfuse (self-hosted, Docker) are reviewed by the repo review; installed only if the review agrees (infra freeze lifted for these two tools on that condition). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:833) "Install if the review agrees"
- RR-0202 2026-11-18: The increment plan moves into the repo queue rows (Spec 137); the Backlog board generated from them is the working board, showing per task its increment, decisions and research (review/run) IDs. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:837) "I need to be able to see the board and the categories and the decisions and the research ids for each"
- RR-0203 2026-11-18: The move of the increment plan into the repo queues is done by a committed generator with --check, from a committed raw snapshot; nothing hand-copied. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:839) "use a generator"
- RR-0205 2026-11-18: The increment plan lives in Backlog.md in the repo (milestones = increments, assignees = lanes, priority/ordinal, dependencies, decision and research refs per task); the operator organises on the board; queue rows stay and are linked by id; loaded once by an import script. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:843) "yes of course"
- RR-0207 2026-11-19: Backlog: every feature is used; each increment's objectives, rulings, citations and storage objectives move over; the existing process (handbooks, Spec 08) is carried over; process documents are updated; the move is structured so the system is actually used. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:847) "Make sure opus actually uses the system"
- RR-0208 2026-11-19: The board data exists in the artifact and the procedures in Spec 08; the failure is scratch work, made-up responses and wrong reviewer context; hence the gates and full Backlog use. Each new gate is assessed as necessary or not, with how to do it right. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:848) "determine if the new gates etc are necessary and how to do this right"
- RR-0210 2026-11-19: The lane policy is named McLane in the Spec 08 and Spec 137 dated notes of the Backlog-home plan; McDecision is not adopted. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:852) "Let's stick with McLane for a name."
- RR-0212 2026-11-19: The Backlog-home plan is the loader plus the three enforcement pieces, with Backlog's own browser as the board; the v7 board job, mirror synchroniser, import verifier and structural gate are dropped (simple, no scope creep). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:867) "we needd the loader and the three gates"
- RR-0214 2026-11-19: Increment 1·A is not replaced by the Backlog plan; after the move every task on the board is re-checked for relevancy against the plan (kept / merged / changed) before 1·B starts. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:857) "ensure the tasks are updated and relevancy determined in light of the plan"
- RR-0219 2026-11-19: Backlog-home plan v8 is authorized (PLAN LOCKED): loader + three gates + Backlog's browser; D1-D5, D7-D10 as recommended; every relevant spec note lands; every imported task carries all available information; the 1·A tasks are updated or removed against the plan through the panel. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:871) "approved. ensure that all the relevant specs are updated and all the increment tasks with all the new information that can be given to the tasks"

### Documents
- Requirements: backlog/docs/increments/doc-1 - Increment-F-requirements.md
- McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-1 - Increment-F-requirements.md#L12) and docs/reports/plan-import/raw/2026-11-19/elements-by-inc.json has no key F: none in the snapshot (2026-11-19)
- McStorage policy for this increment: none in the snapshot (2026-11-19): doc-16 section 5 has no row for group F; docs/reports/plan-import/raw/2026-11-19/storage-by-group.json has no key F: none in the snapshot (2026-11-19)

## Document sections
Cap: 120 KB in total, 12 KB per block (document blocks below; an omitted block costs its notice against the total); a block that would pass the total is listed as omitted. Sections named in a link (#L<n>-<m> or a section title) are read; with none named, the first 12 KB.

### Requirements: backlog/docs/increments/doc-1 - Increment-F-requirements.md (not readable: ENOENT; read it at Requirements: backlog/docs/increments/doc-1 - Increment-F-requirements.md)

### McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-1 - Increment-F-requirements.md (not readable: ENOENT; read it at McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-1 - Increment-F-requirements.md)

### McStorage policy for this increment: none in the snapshot (2026-11-19): doc-16 section 5 has no row for group F; docs/reports/plan-import/raw/2026-11-19/storage-by-group.json has no key F: none in the snapshot (2026-11-19) (not readable: ENOENT; read it at McStorage policy for this increment: none in the snapshot (2026-11-19): doc-16 section 5 has no row for group F; docs/reports/plan-import/raw/2026-11-19/storage-by-group.json has no key F: none in the snapshot (2026-11-19))

## Decisions naming this task
- RR-0359 Nothing is folded before the grounder has ruled (names RR-0359) — "That's ridiculous to fold before the grounder review - the focus is on getting it right" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1687)
- RR-0762 task-506 three review parts and Not yet available on Options 4 to 8; task-498 the cut, the wide push check and the fold rules; the count card cut from task-130 (names RR-0762) — "D1 yes, D2 yes Task 498 D1 yes D2 wide D3 a) yes b) No D4 a) yes b) yes Task 130 yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3969)
- RR-0794 the approved report design is draft v3 (names RR-0794) — "obviously the current one" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4171)
- RR-0060 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready (names RR-0060) — "I think we hold on the laneway suite" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:339)
- RR-0303 design-elements file: produce now if not a big job (names CHK.6, RR-0303) — "if it needs to be produced at some point - we should do it now - if it isnt a big job" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1160)
- RR-0306 task-342 answered: the proof tool does not wait for the design-fit check (names task-345, CHK.6, RR-0306) — "I would agree" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1178)

## Prior reviews and lane reports
### task-345 (this task)
- docs/reports/reviews/task-345/FINDINGS-PLAN.md
- docs/reports/reviews/task-345/FOLD-CHECK.md
- docs/reports/reviews/task-345/GROUNDER-PLAN-r1.md
- docs/reports/reviews/task-345/GROUNDER-PLAN.md
- docs/reports/reviews/task-345/TRIAGE-PLAN-r1.md
- docs/reports/reviews/task-345/TRIAGE-PLAN.md
- docs/reports/reviews/task-345/seat-integration-1.md
- docs/reports/reviews/task-345/seat-integration-2.md
- docs/reports/reviews/task-345/seat-reality-check-1.md
- docs/reports/reviews/task-345/seat-reality-check-2.md
- docs/reports/reviews/task-345/seat-regression-1.md
- docs/reports/reviews/task-345/seat-regression-2.md
- docs/reports/lanes/2026-11-19/BL-PROOF/REPORT.md (lane report naming task-345)
- docs/reports/lanes/2026-11-19/BL-R14/REPORT.md (lane report naming task-345)
- docs/reports/lanes/2026-11-19/BL-R15/REPORT.md (lane report naming task-345)
- docs/reports/lanes/2026-11-20/BL-V2LIST/REPORT.md (lane report naming task-345)
### task-503 (dependency)
- docs/reports/reviews/task-503/FINDINGS-PLAN.md
- docs/reports/reviews/task-503/FOLD-CHECK.md
- docs/reports/reviews/task-503/GROUNDER-PLAN-r1.md
- docs/reports/reviews/task-503/GROUNDER-PLAN.md
- docs/reports/reviews/task-503/TRIAGE-PLAN-r1.md
- docs/reports/reviews/task-503/TRIAGE-PLAN.md
- docs/reports/reviews/task-503/seat-integration-1.md
- docs/reports/reviews/task-503/seat-reality-check-1.md
- docs/reports/reviews/task-503/seat-regression-1.md
- docs/reports/lanes/2026-12-06/mcreport503/REPORT.md (lane report naming task-503)

## Dependencies
- task-503 Option 1 on the report page: bind the fitted house figures once card B (task-495) lands and the dev re-run has run · status: BUILT
  final summary: Work commits on wf2/mcreport503: 968fdeed1 (C0, prereg-MF-113-2, round 247), 71ea15b22 (C1, Option 1 bound to the pitched fitted rows: 16 value parts, T1 to T9 red then green through the hook, c1-red.out 20 failed, c1-green.out 308 passed), 879ad714b (C2, Option 5 Garden Suite + Detached House, Option 6 Laneway Suite + Detached House, side label Main wall height, phone copies, regenerations, Spec 126 note; N1 and N4 red then green, c2-red.out and c2-green.out; N2 and N3 green by the station's mobile-tests step). Hooks green on every commit; STATION PASS on 879ad714b (every step rc=0). Output review round 1 (records 7a16d5657): the code-review lens on the whole range in one part, 2 MED findings, both REJECTED by grounder Avocet-Rule-O503; no fix, no round 2. Principles served: standardization (the Option 2 twin form and one length rule), accuracy (every value read from its stored field, the null dash when absent), understandability (the ruled names and draft v3 label). DoD #6 (queue row) is left to the orchestrator on the board; the fold waits for the dev read of lot 173273 (RR-0786).

Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/lanes/2026-12-06/mcreport503/GROUNDER.md; triage none (both findings REJECTED, no CONFIRMED or CONFLICT id)
