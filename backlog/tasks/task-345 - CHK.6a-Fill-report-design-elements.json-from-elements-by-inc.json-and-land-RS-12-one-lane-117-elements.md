---
id: TASK-345
title: >-
  Report page schema: every gap in the approved report gets its task, shown in
  one generated table (summary, lot information, Options 1 to 8, footer).
  Task-67 is joined into this card.
status: LATER
assignee: []
created_date: '2026-11-19T20:36:00Z'
updated_date: '2026-12-07T15:54:00Z'
labels:
  - F
  - plan:CHK.6
  - gap
  - LANE-REPORT
  - McFrontend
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
priority: high
type: build
project: McIncrement
ordinal: 1006
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings: one table on the schema page the repo already generates, docs/reference/maxbld-report-v2-schema.md. It covers the whole report in report order, with one row per gap and the task that owns it, or the words NO TASK. The table is printed from the page schema itself (scripts/surfaces/_schema/report-page.json), so a gap with no task cannot be hidden or forgotten. Each later card that closes a gap removes that gap's tag in the same commit, so the table shrinks as work lands.

type: build

What a person sees:
- **On the generated schema page:** a section "Report gaps by section" with the columns section | element | waiting on | task, and a count line: gaps, with a task, NO TASK.
- **On the report itself (Options 1 and 2 only):** five things draft v3 does not draw are gone:
 - the Lot coverage row and the Floor space index row in the size details;
 - the Confidence row in the cost details;
 - the pill and the per-sq-ft line on the cost tile;
 - Option 2's "Same projects as Option 1" line.
 Nothing else moves on any target. Layout is unchanged: the sheets just lose rows. At 375 px and on tablet the single column is the same.

Scope:
1. **The one design list.** The P1 test's closed list (BRIEF_IDS, report-page.logic.test.ts) becomes draft v3's elements, still page-wide, still exact both ways (P1 is "the page table covers the brief and binds only what exists").
2. **73 owed entries.** Each element v3 draws that the schema lacks joins the existing owed list, carrying `section`, `why` and `task`.
3. **A `task` tag on every waiting part.** One short key goes on each pending part and each owed entry. The value is a task-N (or a list of them), or the words NO TASK, optionally followed by a bracket: "(data: task-214)", "(held: RR-0060)", "(not a gap: ...)". The existing `why` texts are not rewritten.
4. **11 retirements.** The 11 waiting parts v3 does not draw on Options 1 and 2 are removed, with their 6 label parts. The 6 on Option 3 stay, tagged task-132.
5. **The generated table.** report-schema.mjs reads report-page.json and prints the table and count line on the schema page it already writes.
6. **The form-only test.** It proves both directions red.
7. **Re-capture.** The page goldens, the mobile views and the landing sample are re-captured.
8. **Spec 126 note.** One dated note in the REPORT section, then rule-lists.mjs page --write.
9. **Task-67 joins.** It is removed from the design-fit proof row's blockedBy (scripts/analysis/proof-slices.json:12), and the pin is updated (src/tests/proof-slice.logic.test.ts:278).

Not in scope:
- any binding, field, source or engine change;
- the declaration (report-v2.decl.json is untouched, so the 72 report goldens do not move);
- the work of task-518, task-519, task-132, task-135, task-138 and task-186;
- the per-section lock, the snapshots and the launch/close line, all dropped by RR-0866;
- the separate list file and the per-card verified tally of PLAN-345-v2, which RR-0863 superseded;
- the cost tile's "(estimate)" wording (ruled fixed text; task-518 for Options 1 and 2, task-132 for Option 3);
- releasing the Backs-onto-a-laneway hold (RR-0661 Q3, his to release; parcels.abuts_laneway is stored).

Dependencies:
- task-503 folds first. Its 16 bindings land before the tags are written.
- The push (RR-0762 D2; RR-0856).
- task-62 is DONE and the orchestrator drops it.
- task-518 and task-519 depend on this card. task-132 depends on it and is re-planned after it.

Element ids delivered: none

Files: backlog/tasks/task-345 - CHK.6a-Fill-report-design-elements.json-from-elements-by-inc.json-and-land-RS-12-one-lane-117-elements.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-120-1.json, docs/reports/panels/MF-120.json, scripts/surfaces/_schema/report-page.json, scripts/analysis/report-schema.mjs, docs/reference/maxbld-report-v2-schema.md, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/report-page.ui.test.tsx, src/tests/report-schema.logic.test.ts, src/tests/fixtures/report-page/, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, scripts/analysis/proof-slices.json, src/tests/proof-slice.logic.test.ts, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/reports/generated/rule-lists-by-kind.md

(MF-120 is this card's queue id, claimed by the orchestrator. If the CLI title edit renames the card file, the orchestrator replaces the first Files entry once with the new name.)

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md):
- RR-0866 (:4597): "yes whole report - let's add this to task 345 - simple solution. ... What I want to know is which Task this is linked to and can it be combined with another task. the fixes and tasks arent clear in the artifact". Ruled: the smallest fix on the existing set-up, for the whole report in one pass. The per-section lock, the snapshots and the lane-tool line are dropped.
- RR-0867 (:4599): "1. Approved - for the new task F ... 2. Approved new task s ... 3. scope - yes. How will these new cards work with the existing cards and tasks ... Start the planning for task 345". This created task-518 (card F, MF-121) and task-519 (card S, MF-122). Scope is what draft v3 draws plus later rulings.
- RR-0863 (:4582): task-67 joins task-345 and takes the dead label as joined. PLAN-345-v2 is not needed.
- RR-0864 (:4589): the update goes section by section, in the report's order.
- Operator, 2026-12-07: "you need to use a generaotr or you will forget or miss some".
- RR-0794 (:4170): the approved design is draft v3, pub-v3/B-current.html.
- RR-0646 (:3299): "the report should be a schema and match to the existing database fields".
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The schema page shows "Report gaps by section", in report order, with a task or NO TASK on every row.
- [ ] #2 Its count line reads 147 gaps (74 in the schema today plus 73 drawn by v3 and not in the schema): 94 with a task and 53 NO TASK. The Option 3 retirements owned by task-132 and the 7 not-a-gap rows are shown separately.
- [ ] #3 TG1 to TG3, P1, E-GAP and proof-slice each go red at the parent, then green.
- [ ] #4 Canaries a to f (fe.15) are green.
- [ ] #5 The station suite passes before the output review.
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
PLAN-345-v3. task-345: every gap of the approved report recorded in the page schema with its task, and printed in one generated table.

Known traps: Spec 137 §7.6 sha256:dd765dcdab10

0. Head, lanes, order
- **Head.** Board head 9a195a242. Cites are re-read there.
- **Held files.** task-503 is RUNNING (closed, fold owed). It holds report-page.json, report-page.logic.test.ts, report-page.ui.test.tsx, Spec 126, the page goldens and the landing sample. These are cited by name or test name only (trap 4).
- **Order:** task-496 runs its database job, then task-503 folds, then the push. Then this card launches and folds, then task-518 and task-519, then task-132 (re-planned).
- **STOP at launch** if task-503's 16 parts are not bound on the board: o1's Depth, Width, Front, Rear, Footprint, Storeys, Height and Main wall height, on the face and in the size sheet. The tag counts below assume they are.

1. Rules quoted first (DoD #1)
- Spec 126 §5.0 (126:371-372): "There is one source, and everything else is emitted from it." The page schema stays the one registry.
- Spec 136 §fe.34 (FE-34): report-page.json is the page's one contract.
- §fe.56 (FE-56) and Spec 08 §11.3 (08_agents.md:500): "Every lock is proven in BOTH directions".
- §fe.15 (FE-15): the canaries.
- §fe.48 (FE-48): the scratch mock is a reference, never copied in. The comparison that found the 73 elements is a one-off, and its output is hand-committed data.
- Spec 124 R-HM (124_step_standard_policy.md:268): "a generator --check gates names, types, presentation and pending states; its outputs are generated, never hand-edited."
- Spec 137 §7.1 (:209): about 80,000 characters of diff per part, two parts at most.
- 124a R-IZ (:992): no tool, field or rule the card or ruling did not name.
- Principles served: observable, standardized, accurate, understandable, simple (RR-0860; RR-0866).

2. Changes per file

scripts/surfaces/_schema/report-page.json (C1):
- **(a) The `task` key** goes on each remaining waiting part, inserted on its own line before `why`, so no existing line changes. After the fold there are 112 − 16 bound − 11 retired = 85 waiting parts:

| Tag | Parts |
|---|---|
| task-518 | 14 (Sides 4; version line 2; detail count 2; Notes heading 2; "(estimate)" 2; Neighbourhood 1; phone © 1) |
| task-132 | 12 (6 Option 3 rows plus 6 Option 3 retirements it owns) |
| NO TASK (data: task-214) | 20 (cost value o1 to o8; cost sheet rows o1 to o3) |
| NO TASK (data: task-188) | 8 ("Can you build bigger?" o1 to o8) |
| NO TASK (cost wording or date) | 9 (open item 24) |
| NO TASK (How? steps) | 2 (open item 19, lawyer check) |
| task-519 | 2 |
| task-135, task-78 | 2 |
| task-138, task-78 | 2 |
| task-186, task-187 | 3 (o8 size 2, o8 neighbours 1) |
| NO TASK (held: RR-0060) | 3 (o6 size 2, o6 neighbours 1) |
| NO TASK (held: RR-0661 Q3) | 1 (Backs onto a laneway) |
| NO TASK (not a gap) | 7 (six neighbours no-data fallbacks, the lot-size sheet error line) |

 Sum: 14 + 12 + 20 + 8 + 9 + 2 + 2 + 2 + 2 + 3 + 3 + 1 + 7 = 85.
- **(b) The 2 existing owed entries** get a `task` key: picture B4 gets task-485, task-502; ad D2 gets task-216.
- **(c) 73 new owed entries**, each {brief, section, why, task}, by section:

| Section | Entries | Tags |
|---|---|---|
| summary | 3 | tile pictures task-485 (hand-walked); This-lot box task-518 (hand-walked); phone options sheet task-518 (hand-walked) |
| lot | 1 | "City lot record" task-518 (hand-walked) |
| o1 | 10 | gallery, blueprint, side picture task-485; sheet lot rows, Buildable width, "Front yard"/(estimated), by-law list, five-notes shape task-518; Confidence and Building bigger title NO TASK |
| o2 | 11 | the same 10, plus the project strip task-519 |
| o3 | 14 | 3 task-485; 8 task-132 (incl. "Storeys reads the by-law limit", the wrong link); strip task-519; 2 NO TASK |
| o4 | 15 | 3 task-485; 9 task-132 (incl. Suite Size, which also names task-289); strip task-519; 2 NO TASK |
| o5 | 6 | 2 task-485; 4 task-135, task-78 (task-289 for the views) |
| o6 | 1 | NO TASK (held: RR-0060) |
| o7 | 4 | task-138, task-137, task-78 |
| o8 | 7 | 2 task-485; 5 task-186, task-187 |
| footer | 1 | wording differs from v3, NO TASK (judgement) |

 Sum: 3 + 1 + 10 + 11 + 14 + 15 + 6 + 1 + 4 + 7 + 1 = 73.
 - Each entry uses the design id where the import has one: GAL, BP, VIEW-S, R+15, B9.21, B9.14.1, B9.22, RR.2, OS.1, ROOF, SUITE, GS-HS, GS-SS, GS-SC, R+22, REN, REN-UB, RIMG, R+24, R+31.
 - Two ids are new: F2.1 and R+15.C (the sheet Confidence).
 - A "fix owed" on a bound part (o3 Storeys, the o1/o2 notes shape) is an owed entry carrying that part's brief.
 - No entry uses the word favourite (report-favourite.logic.test.ts word lock).
- **(d) Retire on o1 and o2**, 11 waiting parts and their 6 label parts:
 - Lot coverage, label and value: o1 and o2;
 - Floor space index, label and value: o1 and o2;
 - the cost-sheet Confidence row, label and value: o1 and o2;
 - the cost tile pill (cost.badge): o1 and o2;
 - the per-sq-ft line (cost.rate): o1 and o2;
 - Option 2's pointer (B16).
 None of these sends a value key, so no response fixture changes. Their page-text keys stay referenced by o3 until task-132, so RS-4 stays green.
- **(e) $comment.** One dated note for RR-0866 and RR-0867.
- **Proof the new key is safe.** core.ts builds a pending part from role, brief, pending and text only (src/lib/surfaces/report/core.ts:539-542), and nothing checks the table's part keys. The `task` key never reaches a built tree. The built-tree schema (report-page.schema.json) validates trees, not the table, so it is unchanged. P1's "every part has exactly one binding" counts field, content, pending and ref only, so it is unaffected.

scripts/analysis/report-schema.mjs (C1):
- loadInputs (:69) also reads scripts/surfaces/_schema/report-page.json.
- render (:526) adds a section "Report gaps by section" to the markdown output: section | element | waiting on | task.
 - Rows run in the page's section order.
 - Pending parts are grouped by (section, brief, role, task, why). Owed entries come one per row.
 - The element name comes from the label part's page text, or from the owed entry's `why`.
 - "waiting on" is the `why`, whole.
- It adds a count line: gaps, with a task, NO TASK, not a gap.
- It prints task ids only, never their status, so a board status change cannot cause drift.
- An absent or malformed table is a named ReportSchemaError, not a stack.

docs/reference/maxbld-report-v2-schema.md: regenerated by report-schema.mjs --write. It gains the table, about 155 rows.

src/tests/surfaces/report-page.logic.test.ts (C1):
- The BRIEF_IDS list gains the new owed ids. The P1 equality stays exact.
- New tests TG1 to TG3 (section 3).
- After task-503's fold, its T3 pending-set pin on o1 goes from five to three (above Sides, sheet Sides, version line).

src/tests/surfaces/report-page.ui.test.tsx: re-pinned only where it draws the retired rows on o1/o2. The lane greps for Coverage, Floor space index, the cost Confidence row, cost.rate and nbr.pointer.

src/tests/report-schema.logic.test.ts: new test E-GAP (section 3).

scripts/analysis/proof-slices.json:12: blockedBy ["task-345", "task-67"] becomes ["task-345"]. src/tests/proof-slice.logic.test.ts:278 is re-pinned the same way.

Fixtures (C1): `npx tsx scripts/surfaces/report-page-capture.ts` rewrites the page goldens, the mobile views (props/) and the landing sample's tree and fingerprint. The capture never changes a response fixture (report-page-capture.ts:5), so their named writer is that script. The props member is set by the mobile scratch run, last, as task-503 did.

Spec 126 (C2): one dated note in the REPORT section, at most 600 characters, recording RR-0866, the task tag, the generated table and the retirements. Then `node scripts/analysis/rule-lists.mjs page --write`.

Data sources (trap 8): everything reads committed files only. No database is read. The tags say nothing about values on dev.

3. Tests (written first; red at the commit's parent, then green)
- **TG1.** Every pending part and every owed entry has `task` matching ^(task-\d+(, task-\d+)*|NO TASK)( \(.+\))?$.
 - Red at the parent: no tags.
 - Red plants: a pending part with no `task`; a tag "task-"; a tag "maybe".
 - Green on the tree.
- **TG2.** Every task-N named has a card file under backlog/tasks/ (the existence read of proof-slice.logic.test.ts:46-55). No status is read, per the grounder.
 - Red plant: task-99999.
- **TG3.** o1 and o2 hold no Lot coverage, Floor space index, cost-sheet Confidence, cost.badge, cost.rate or pointer part.
 - Red at the parent.
 - Plant: restore one part; it is red.
- **P1 (existing test, list updated).**
 - Red at the parent, where the new owed ids are not placed.
 - Plants, both red: drop one owed entry; add an id not in the list.
- **E-GAP (report-schema.logic.test.ts).**
 - The schema page holds the "Report gaps by section" header and the count line.
 - The Neighbourhood row reads task-518.
 - A NO TASK row is present.
 - Red at the parent.
 - A planted untagged part in a copy of the inputs makes render throw a named error.
- **proof-slice.logic.test.ts:278.** Re-pinned to ['task-345']. Red at the parent.
- **Kept green:** report-binding, contract-binding, report-image-select, report-footer-date (their loadInputs callers read the repo); mcfront-proof canaries a to f (its temp copy already copies scripts/surfaces whole); report-favourite's word lock; the mobile suite.

4. Commits in order
- **C0.** prereg-MF-120-1.json, alone with the card file.
- **C1.**
 - Paths: report-page.json (tags, owed entries, retirements); report-schema.mjs; report-page.logic.test.ts and report-page.ui.test.tsx; report-schema.logic.test.ts; proof-slices.json and proof-slice.logic.test.ts; the regenerated docs/reference/maxbld-report-v2-schema.md; the captured fixtures and landing sample.
 - Expected: TG1 to TG3, P1, E-GAP and proof-slice red, then green.
- **C2.** The Spec 126 note and rule-lists-by-kind.md.
- **C3.** The review records and MF-120.json, then the two-commit close (Spec 137 §7.2). The MF-120 queue status line is written by the orchestrator on the board, because the close commit holds records only.

5. Regenerations (in C1 unless noted; each followed by --check)
1. node scripts/analysis/report-schema.mjs --write. This regenerates docs/reference/maxbld-report-v2-schema.md.
2. npx tsx scripts/surfaces/report-page-capture.ts.
3. The props scratch run, last.
4. In C2: node scripts/analysis/rule-lists.mjs page --write.
After all commits: the station suite before the output review; npm --prefix mobile run test:ci; node scripts/violations/generate-surface-registry.mjs --check.

6. Size (characters of diff; hand rows are a GUESS, calibrated ×1.3 to ×1.8; the generated page is computed and not calibrated; goldens are exempt, rule-lists.json:264)

| Item | Characters |
|---|---|
| report-page.json: 85 added `task` lines of about 40 | 3,400 |
| report-page.json: 73 owed entries of about 220 | 16,000 |
| report-page.json: 17 retired parts of about 200 | 3,400 |
| page-table tests (list, TG1 to TG3, re-pins) | 5,500 |
| report-schema.mjs and its test | 5,000 |
| proof-slices.json and its test | 300 |
| landing sample (fingerprint and the retired rows) | 3,000 |
| Spec 126 note | 800 |
| prereg and panel | 8,500 |
| Hand subtotal | about 46,000 raw, 60,000 to 83,000 calibrated |
| generated table (about 155 rows of about 100) | 16,000 |
| Total | about 76,000 to 99,000 |

One or two parts, within RR-0689. If the measured diff passes 160,000, STOP and ask.

7. Output review
Per Spec 08 :359: the code-review lens on the diff, the commit hook's checks, and one separate read-only grounder that also checks the diff against this plan and each acceptance line. Every rule list is off at output.

8. Risks, collisions and the notes for other cards
- **R1, task-503 T3.** The pin goes from five to three after the fold. This card launches after the fold, so the tags never touch the 16 parts.
- **R2, task-132's plan.** It adds B9.21 and B9.14.1 to BRIEF_IDS and places B9.6 and B9.7 through owed. After this card those ids are already in the list, with owed entries tagged task-132. Its plan is re-cited and re-grounded: it converts them instead of adding them.
- **R3, presentation keys.** The keys of the retired rows (row.coverage, row.fsi, row.cost_conf) stay in use by o3. When task-132 retires the o3 parts, it must also drop those keys, or RS-4 fails.
- **R4, the hand-walked rows.** The owed entries come from a one-off comparison plus a hand walk. An element v3 draws without words and that nobody walked can still be missed. The table and the review are the check.
- **R5, task-67.** It takes the dead label as joined (RR-0863 item 1). This card's C1 removes it from proof-slices.json:12, and the proof-slice test pin follows. The design-fit row stays "not built", which is true.
- Note for task-518 (the orchestrator copies it to the card): in the same commit that closes a gap, remove that gap's `task` tag or owed entry in report-page.json and regenerate the schema page. A gap you leave keeps "task-518", or is re-tagged with a reason.
- Note for task-519: you draw the strip on Options 1 to 4. Replace the o1 parts and the o2 to o4 owed entries tagged task-519 with bound parts in the same commit. The pointer is already gone.
- Note for task-132: convert your tagged Option 3 and 4 owed entries and pending parts to bound parts or retire them, including the six Option 3 retirements and their page-text keys. Your BRIEF_IDS additions are already present. Re-ground your plan after this card folds.

How the new cards work with the existing cards and tasks:
1. task-345 goes first. It writes a tag on every gap: the task that owns it, or NO TASK. The schema page prints them all.
2. task-518 finishes the built sections (summary, lot information, Options 1 and 2), including Neighbourhood.
3. task-519 draws the neighbours' project strip on Options 1 to 4.
4. task-132, task-135, task-138 and task-186 keep their own options. Their gaps are already tagged with their names.
5. task-214 (cost run), task-188 (CoA data) and task-485/502 (pictures) keep their data. Where no card wires a data item onto the page, the row says NO TASK with its data owner.
6. Each card removes its tags as it closes gaps. The table shrinks, and anything left shows its task or NO TASK.

9. Switch points
| Switch | Status | Built arm |
|---|---|---|
| SW-FORM (simple form, whole report) | RULED (RR-0866) | sections 2 to 4 |
| SW-TAG (a `task` key, no `why` rewrite) | grounder's ruled fold | section 2 (a) |
| SW-RETIRE (17; 11 here, 6 with task-132) | grounder's ruled fold | C1 |
| SW-TEST (form and existence only, no status) | grounder's ruled fold | TG1, TG2 |
| SW-TASK67 (dead label as joined) | RULED (RR-0863 item 1) | proof-slices.json |

Known traps block:
1: not applicable, every count pin (the T3 pending set, the P1 list, proof-slice) moves in one commit (C1) only, and the generated page is regenerated in that same commit.
2: applies, section 5 and the Files line: docs/reference/maxbld-report-v2-schema.md (report-schema.mjs), the page goldens, mobile views and landing sample (report-page-capture.ts and the props run), rule-lists-by-kind.md (rule-lists.mjs page).
3: applies, section 4: commit messages name rows in words; the trailers carry only task-345 and MF-120.
4: applies, section 0: cites re-read at 9a195a242; files held by task-503 are cited by name or test name only, and the lane launches after its fold.
5: not applicable, no value key is added or removed: every retired part is pending and sends no key, and the task tag never reaches a built tree (core.ts:539-542).
6: not applicable, no new file is added under any chk3 component glob; the change is data, tests and the existing generator.
7: applies, section 3: report-page.logic, report-page.ui, report-schema.logic and proof-slice.logic were found by grep and are on the Files line; any other red joins by dated note.
8: applies, section 2 Data sources: tags read committed files only; no database read and no claim about dev values.
9: applies, section 2 Fixtures: the page goldens' response fixtures are carried over unchanged by report-page-capture.ts, the named writer; the props member is set by the props scratch run.
10: applies, the Description: the Files list is written once.
11: applies, section 4: the prereg (C0) and the panel record (C3) are each written once, last.
12: applies, the Description: rows disappear from the Option 1 and 2 sheets and cost tile; no new layout; at 375 px and on tablet the same single column.
13: applies, section 2 (d): no placeholder copy is added; the removed rows' pending texts go, under RR-0794 (v3 draws none of them).
14: applies, Not in scope: the v1/v2 items (the list file, the per-card tally, the per-section lock, the launch/close line) are listed as dropped by RR-0863 and RR-0866.

Acceptance:
- The schema page shows "Report gaps by section", in report order, with a task or NO TASK on every row.
- Its count line reads 147 gaps (74 in the schema today plus 73 drawn by v3 and not in the schema): 94 with a task and 53 NO TASK. The Option 3 retirements owned by task-132 and the 7 not-a-gap rows are shown separately.
- TG1 to TG3, P1, E-GAP and proof-slice each go red at the parent, then green.
- Canaries a to f (fe.15) are green.
- The station suite passes before the output review.

Questions: none. RR-0863, RR-0866 and RR-0867 rule everything this plan needs. The laneway hold is his own RR-0661 Q3. The page owner of the cost and "Can you build bigger?" rows is shown as NO TASK for him to see; it is not asked here.

Plan review round 1: 63 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-345/GROUNDER-PLAN.md; triage docs/reports/reviews/task-345/TRIAGE-PLAN.md
plan-compliance-agents-s5-1to3#1 HIGH folded #1 (gen-design-eleme
plan-compliance-agents-s5-1to3#2 MED folded the new 190 is deriv
plan-compliance-agents-s5-1to3#4 MED folded in a copy, set verif
plan-compliance-agents-s5-1to3#6 MED folded The places a cut cou
plan-compliance-agents-s5-1to3#7 MED folded The MF-120 queue sta
plan-compliance-agents-s7-s11#1 HIGH folded Every rule list is o
plan-compliance-agents-s7-s11#3 MED folded the code-review lens
plan-compliance-inc-F#1 HIGH folded are replaced by the
plan-compliance-inc-F#6 MED folded B9.8 to B9.10 are ta
plan-compliance-ms-F#1 HIGH folded node scripts/analysi
plan-compliance-ms-F#2 HIGH folded lists 190 elements d
plan-compliance-ms-F#3 HIGH folded and #4 (D1 to D5 red
plan-compliance-ms-F#4 HIGH folded A part is bound when
plan-compliance-ms-F#5 MED folded owed: every reason t
plan-compliance-ms-F#6 MED folded the orchestrator mak
plan-compliance-plan-protocol#1 HIGH folded task-67's two-way ga
plan-compliance-plan-protocol#2 MED folded Bound means a declar
plan-compliance-plan-protocol#4 MED folded Until he rules, task
plan-compliance-plan-protocol#6 MED folded the four column defi
plan-compliance-surface-136#1 HIGH folded the two-way gate D1
plan-compliance-surface-136#2 HIGH folded (gen-design-elements
plan-compliance-surface-136#3 MED folded Total: 190, derived
plan-compliance-surface-136#4 HIGH folded not linked to the pa
plan-error-paths#1 MED folded A missing or unreada
plan-error-paths#2 MED folded a card may credit ro
plan-ux#1 HIGH folded Tests E1 to E12, C1
plan-ux#2 MED folded Reasons: every disti
plan-ux#3 MED folded the caveat sentence,
plan-ux#5 MED folded T is the number of e
integration#1 MED folded At a fold the page i
integration#2 HIGH folded The separate grounde
integration#3 MED folded loads only this modu
integration#4 MED folded The line is matched
reality-check#1 HIGH folded Of the owed, about 4
reality-check#2 MED folded field-map page (gene
regression#1 HIGH folded docs/reference/maxbl
regression#2 MED folded The fold code does n
regression#3 HIGH folded This is on the criti
regression#4 MED folded check-task-files alr
regression#6 MED folded Verified means bound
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
<!-- SECTION:NOTES:END -->
