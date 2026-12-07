---
id: TASK-520
title: Sides and the By-laws that apply list in the size sheet (Options 1 to 4)
status: LATER
assignee: []
created_date: '2026-12-07T17:02:00Z'
updated_date: '2026-12-07T18:32:00Z'
labels:
  - LANE-REPORT
  - McFrontend
milestone: m-3
dependencies:
  - TASK-518
  - TASK-522
priority: high
type: build
ordinal: 1009
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Card B (MF-125), asked by the operator on 2026-12-07 (RR-0871 option A; RR-0693 met by his ask). It is the card task-132:179 waits for (B9.22).

type: build

What a person sees:
- On the From above face of Options 1 to 4, Sides shows the side yard the by-law requires, in both units (for example "3.0 ft (0.9 m)"), in place of "Not yet available". The value is the option's class, principal structure, target side_setback_m from bylaw_resolution_results.
- In each Option 1 to 4 size sheet, "By-laws that apply (N)" appears:
  - chips for All and the five categories: Size and height, Setbacks, Coverage and density, Units, Overlays and exceptions, each with its count;
  - one row per by-law: a label, the clause (evidence_ref), and a value in words (a number in its unit, "No limit", "Does not apply", "Not yet evaluated"), as v3 :1811 draws it;
  - the overlay rows (zoning exception, ravine, heritage) come from the lot rows.
- Layout:
  - 375 px: the chips wrap onto rows of 44 px targets, and each by-law row stacks label, clause and value.
  - Tablet and wide: label, clause and value in one row.
  - The phone draws the same list. Chip state is device state (FE-45).

Scope:
1. One new source kind, bylaw_results, over the view bylaw_resolution_results (schema.ts:3690; one row per lot, class and target). Its member is "<structure>.<target>" for the option's class, plus the option view bylaw_resolution_option_results (:3705) for the roof-split targets.
   - Register row: the next free id after FE-66 and FE-67 (FE-68 expected; re-read at launch).
   - A ledger row and the panel MF-125.
   - report-schema.mjs learns to resolve a view's columns, because RS-1 today reads only table columns (:95).
2. Sides on the four faces (B9.16 above.row.value o1 to o4), rule len_ft_m_paren.
3. The list:
   - a response key bylaws {<o>: [row]} with a validator in the validDrawing and validProjects form (core.ts :428-437);
   - a bylaws: true part that expands into rows with brief B9.22.n;
   - an empty or absent list gives no part (fe.41);
   - labels and categories for the targets are data in one contract file, scripts/surfaces/_schema/bylaw-results-contract.json, in the coa-neighbours-contract form, with content keys bylaw.target.<target>;
   - the target set per option is the set v3 draws (B-current.html :1811, :1846, :1881, :1916), hand-walked and labelled.
4. Values in words are made by the server (FE-05). The face Sides uses len_ft_m_paren. The list's "0.9 m each" form is a new server text, so len1_each stays flagged and unbound, and the FE-05 pin stays at 15.
5. Tags task-520 are removed as each gap closes, and each commit runs report-schema --write.

Not in scope:
- the size-sheet Sides rows (not a gap, RR-0868);
- the size-sheet Confidence row (NO TASK);
- Options 5 to 8;
- everything task-518, task-519 and task-521 hold.

Dependencies:
- task-518 (parent, runs first; RR-0871 "ensure it runs after the parent task").
- task-132 folded: Options 3 and 4 stand on task-132's rebuilt o3 and o4 sheets.
- After the push and task-345.

How the Options 3 and 4 parts stand on task-132:
- task-132 rebuilds the o3 and o4 sections. Its :134 leaves Sides "as on Option 2" (pending), and its :179 leaves B9.22 unowned.
- This card launches after task-132 folds, re-reads those sections, and adds the o3 and o4 face Sides bindings and the o3 and o4 list parts to task-132's final sheets.
- task-132's re-plan tags its o3 and o4 face Sides parts and B9.22 owed entries task-520 and does not build them.
- If the operator orders this card before task-132, task-132 re-grounds against these parts instead. No phases (RR-0691).

Element ids delivered: B9.16 above.row.value (o1 to o4), B9.22 (o1 to o4).

Files: backlog/tasks/task-520 - Sides-and-the-By-laws-that-apply-list-in-the-size-sheet-Options-1-to-4.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-125-1.json, docs/reports/panels/MF-125.json, scripts/surfaces/_schema/binding-sources.json, docs/reports/policy/policy-ledger.json, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, scripts/surfaces/_schema/surface-rule-map.json, docs/specs/02-web-admin/136_mcfrontend_handbook.md, docs/reports/red-evidence/MF-125/, scripts/surfaces/_schema/bylaw-results-contract.json, scripts/analysis/report-schema.mjs, scripts/surfaces/_schema/report-page.json, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/seed-report-v2.mjs, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/_schema/report-presentation.json, src/lib/report-projection/read-stored.ts, src/lib/report-projection/project.ts, src/lib/report-projection/format.ts, src/lib/surfaces/report/core.ts, src/components/report/ReportPage.tsx, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/constants/reportPage.ts, scripts/steps/_schema/src-sql-ledger.json, docs/reference/maxbld-report-v2-schema.md, docs/reference/maxbld-report-v2.sample.json, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, docs/specs/00-architecture/00_system_map.md, docs/reports/generated/rule-lists-by-kind.md, src/tests/surfaces/report-bylaw-results-source.logic.test.ts, src/tests/surfaces/report-binding.logic.test.ts, src/tests/surfaces/report-shell-fields.logic.test.ts, src/tests/surfaces/surface-conformance.logic.test.ts, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/report-page.ui.test.tsx, src/tests/admin-report-preview-live.logic.test.ts, src/tests/customer-report-read.logic.test.ts, src/tests/report-schema.logic.test.ts, mobile/__tests__/reportPage.behaviour.test.tsx, mobile/__tests__/reportScreens.golden.test.ts, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/, mobile/__tests__/fixtures/surfaces/

Rulings (verbatim, MORNING-DECISIONS.md):
- RR-0871 (:4607): "A lable the lane and priority aw aell as everything else and ensure it runs after the parent task." Ruled: option A.
- RR-0867 item 3 (:4599): scope = what v3 draws plus later rulings.
- RR-0794 (:4170).
- open-questions.md:1088: "all the bylaws that apply should in here?".
- The protected-file sign-off: RR-0871 (MD:2026-12-07:4607), quote "A lable the lane and priority aw aell as everything else", in the RR-0664 form.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Options 1 to 4 faces show Sides in both units from the stored by-law results.
- [ ] #2 Each Option 1 to 4 sheet shows "By-laws that apply (N)", chips with counts, and one row per by-law with its clause.
- [ ] #3 A lot with no results shows no list and Sides shows the dash.
- [ ] #4 Every named test went red, then green, and the station suite passed.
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
PLAN-520-v1.
Known traps: Spec 137 §7.6 sha256:dd765dcdab10

0. Order: after task-518 and task-132 fold. STOP if either has not. Re-read "Next free id" (Spec 135:17) and the o3 and o4 sections at launch.

1. Rules: Spec 126 §5.0 (:373) and :782; FE-05; FE-45; fe.41; fe.42 (a server structure is checked and dropped whole); FE-64 and FE-65 (new-kind precedents); task-519's projects response key (the list precedent); Spec 137 §7.1.

2. Changes
C0: the prereg.
C1, part 1: the source and Sides.
- binding-sources.json kind bylaw_results with a register row, ledger row and trailer.
- report-schema.mjs resolves the members against the view's columns in its migration, and reads the contract (the readNeighboursContract form, :86).
- read-stored.ts: one static BYLAW_RESULTS_SQL by parcels.id and the option's class, unioned with the option view for the roof-split targets.
- project.ts: an explicit kind branch and guards in both directions.
- The o1 to o4 face Sides parts are bound.
C2, part 2: the list.
- The contract file, the content keys, and core.ts (bylaws response key, validator, expansion, assertPage refusal outside an option section).
- The renderers draw the list and chips on the web, and the list and chips on the phone with existing pieces (no new component file; fe.46).
- The overlay rows reuse the lot fields.
C3: records and the close.

3. Tests, written first:
- the new lock: kind, RS-1 both directions, the join by class, null gives no value;
- report-binding: the sources pin goes from ten to eleven;
- a validator plant: a bad row is dropped whole;
- empty gives no part;
- the count of the "(N)" heading and each chip;
- Sides on the o1 to o4 faces;
- the E-GAP and TG4 re-derivation at launch;
- the mobile behaviour test.

4. Data sources: bylaw_resolution_results and bylaw_resolution_option_results, read at page request. They hold values after the by-law results step for the lot. A gated lot (lot_gate) shows "Not yet evaluated" per row.

5. Size, GUESS -U3:
| Part | Characters |
|---|---|
| C1 (the FE-64 analog plus a view resolver) | 100,000-125,000 |
| C2 (the task-506 and task-519 analog, smaller) | 80,000-115,000 |
| Total | 180,000-240,000 |
Over 160,000, so a size ruling at plan-prep.

Known traps block:
1: applies, section 3: the sources pin, E-GAP and TG4 move in C1 and C2, each re-pinned in its commit.
2: applies, the Files line: the same generators as task-518, plus src-sql-ledger for the new statement.
3: applies, section 2: register rows named in words and the FE pattern; trailers task-520, MF-125, Operator-Ruling.
4: applies, section 0: cites re-read at 0f7da1866; the task-132 and task-518 files are re-read at launch, after both fold.
5: applies, C1 and C2: new keys and the bylaws response key update the fixtures, goldens and landing fills through the captures.
6: not applicable, no new file under a chk3 component glob; the contract is schema data and the renderers are edited in place.
7: applies, section 3: binding, conformance, customer-read, preview, page and mobile tests found by grep are on the Files line.
8: applies, section 4: the values exist only after the by-law results step, and a gated lot shows the pending words.
9: applies, section 2: carried-over fixtures are rewritten only by the two capture writers.
10: applies, the Description: the Files line is written once.
11: applies, section 2: prereg first and panel last, each written once.
12: applies, the Description layout lines for 375 px, tablet and phone.
13: applies, the Description: the no-value words are the page's existing pending texts and v3's "No limit" and "Does not apply".
14: applies, Dependencies: task-132:134 and :179 carried, and the size-sheet Sides kept as not a gap (RR-0868).

Acceptance:
- Options 1 to 4 faces show Sides in both units from the stored by-law results.
- Each Option 1 to 4 sheet shows "By-laws that apply (N)", chips with counts, and one row per by-law with its clause.
- A lot with no results shows no list and Sides shows the dash.
- Every named test went red, then green, and the station suite passed.

Questions: none, except one size ruling if plan-prep measures over 160,000.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
DATED NOTE 2026-12-07 (board record by the orchestrator): PLAN-520-v1 posted. Card F (task-518) measured too big for one card at the planner check (~/Buildo-scratch/lanes-20261207/mcreport518/grounder-planner-check.txt section 2). The operator ruled option A (RR-0871): Sides and the By-laws that apply list are task-520, which runs after its parent task-518; the This-lot box and the phone options sheet are task-521 under his section ruling RR-0864 (the orchestrator's reading, recorded in RR-0871). The grounder ruled the planner's other two questions answered (the protected-file sign-off by RR-0866 and RR-0867 item 1; the counts by draft v3, RR-0794 and RR-0867 item 3) and the retire switch settled by RR-0868 (nothing retired). The three plans were handed back together by the task-518 planner (planner-handback-v2.txt in the same folder). The card title is left as created, so the card file name on the Files line holds. Planning only: launches after task-345 folds (RR-0863), task-518 first.
<!-- SECTION:NOTES:END -->
