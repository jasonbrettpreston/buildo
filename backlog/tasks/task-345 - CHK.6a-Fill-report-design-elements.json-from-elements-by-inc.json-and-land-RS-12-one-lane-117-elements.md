---
id: TASK-345
title: >-
  Report page schema: every gap in the approved report gets its task, shown in
  one generated table (summary, lot information, Options 1 to 8, footer).
  Task-67 is joined into this card.
status: BUILT
assignee:
  - '@lane-mcreport345'
created_date: '2026-11-19T20:36:00Z'
updated_date: '2026-12-07T20:56:00Z'
labels:
  - F
  - plan:CHK.6
  - gap
  - LANE-REPORT
  - McFrontend
  - OPT(2026-12-07)
milestone: m-0
dependencies:
  - TASK-503
references:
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
  - docs/reports/lanes/2026-12-07/mcreport345/REPORT.md
  - docs/reports/lanes/2026-12-07/mcreport345/TRIAGE.md
  - docs/reports/lanes/2026-12-07/mcreport345/GROUNDER.md
priority: high
type: build
project: McIncrement
ordinal: 1006
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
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
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 The schema page shows Report gaps by section, in report order, with a task or NO TASK on every row.
- [x] #2 Its count line reads 142 gaps, 93 with a task, 49 NO TASK, 6 task-132 retirements and 23 not a gap, over 171 rows.
- [x] #3 TG1, TG2, TG4, P1, E-GAP and proof-slice each go red at the parent, then green.
- [x] #4 Canaries a to f (fe.15) are green.
- [x] #5 The station suite passes before the output review.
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
- [x] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [x] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [x] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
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
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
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

2026-12-07 lane mcreport345, acceptance evidence: #1 docs/reference/maxbld-report-v2-schema.md section Report gaps by section, rows in page order, every row a task or NO TASK (the generator refuses an untagged row; report-schema.mjs --check current, RS-0 to RS-11 PASS); #2 the count line at docs/reference/maxbld-report-v2-schema.md:43 reads 142 gaps, 93 with a task, 49 NO TASK, 6 task-132 retirements and 23 not a gap, over 171 rows (E-GAP asserts it); #3 red by a refused commit (red.out: P1, TG1 x2, TG2, TG4, E-GAP x3 and the proof-slice design-fit pin), green at 4912fe9a4 (green.out: 192 passed, GATE OK); #4 the station suite on b84844317 passed src/tests/surfaces/mcfront-proof.infra.test.ts (17 tests, canaries a to f), 0 failed; #5 STATION PASS on b84844317 (STATION.pass) before the review commit 13c395edc, records only after it. Current checks at 13c395edc: mobile surfaces ok, surface registry clean, rule-lists page current, report-schema current, page goldens current. Output review round 1: grounder Sable-Rule-P345O, 5 CONFIRMED (3 LOW, 2 NIT) all piled, 2 REJECTED, no round 2 (RR-0385); GROUNDER.md placed byte for byte (sha256 771d247b953e). DoD #6: the MF-120 queue row was written at the lane launch on the board (69ade9852).
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
task-345 (MF-120), lane mcreport345. Commit 0 96c3c9395 (prereg-MF-120-1, round 253); commit 1 4912fe9a4: every waiting part and owed entry of report-page.json carries a task tag, 73 owed entries join the owed list, report-schema.mjs prints Report gaps by section with the count line 142 gaps, 93 with a task, 49 NO TASK, 6 task-132 retirements, 23 not a gap over 171 rows; the design-fit proof row (task-67 joined) has blockedBy [] with its reason; page goldens and the landing sample re-captured by fingerprint only; commit 2 b84844317: the Spec 126 dated note. Tests first (red.out, green.out; hooks GATE OK). Station PASS on b84844317. Nothing retired (RR-0868). Output review round 1 in two parts: 5 confirmed, all LOW or NIT, piled.

Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 5 pile; grounder docs/reports/lanes/2026-12-07/mcreport345/GROUNDER.md; triage docs/reports/lanes/2026-12-07/mcreport345/TRIAGE.md
<!-- SECTION:FINAL_SUMMARY:END -->
