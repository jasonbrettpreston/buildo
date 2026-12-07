---
id: TASK-521
title: 'The summary section: the This-lot box and the phone options sheet'
status: LATER
assignee: []
created_date: '2026-12-07T17:02:00Z'
updated_date: '2026-12-07T17:09:00Z'
labels:
  - LANE-REPORT
  - McFrontend
milestone: m-3
dependencies:
  - TASK-518
priority: medium
type: build
ordinal: 1011
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Card M (MF-126), the summary-section card under RR-0864 (recorded in the RR-0871 Reading). Dead task-75 (right rail, options sheet) is carried only where v3 still draws it.

type: build

What a person sees:
- At 1100 px and wider: the page becomes two columns, with a sticky rail on the right (v3 B-current.html :76, :270-278, :299). The rail holds:
  - "8 Possibilities" (the option list, the same built items as the summary, which then hides at that width as v3's .glance does);
  - "This lot": Lot size, Frontage × depth, Zone, and an "All lot details" link to About this lot (:1590-1593).
- Below 1100 px, on the web and on the phone: tapping the address in the bar opens a bottom sheet titled "8 Possibilities" with the same option list and a Close button (:2079-2084).
- Layout:
  - 375 px: the sheet is full width with a max height of 60vh, and every row is a 44 px target.
  - Tablet: no rail; the sheet as on the phone.
  - Wide: the rail.

Scope:
1. Rail and sheet parts in the summary section that reference built parts:
   - the existing option refs (core.ts summary resolution, :560-588);
   - new refs to the lot section's F2, F3 and F4 parts;
   - so no value is copied (FE-18) and no new field is added.
2. Page texts: rail.lot.h "This lot", rail.lot.all "All lot details", sheet.options.close "Close". The heading reuses summary.heading with the fill count.
3. The web layout in ReportPage.tsx (grid at min-[1100px], sticky aside). The sheet reuses the page's existing sheet pattern (the lot-size sheet kind). The phone draws the sheet from the address section in ReportBinding.tsx, with existing pieces.
4. The RR.2 and OS.1 owed entries are removed, and each commit runs report-schema --write.

Not in scope:
- anything task-518, task-519 and task-520 hold;
- a units switch (card 75).

Dependencies:
- task-518 (parent, runs first);
- after the push and task-345.

Element ids delivered: RR.2, OS.1.

Files: backlog/tasks/task-521 - The-summary-section-the-This-lot-box-and-the-phone-options-sheet.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-126-1.json, docs/reports/panels/MF-126.json, scripts/surfaces/_schema/report-page.json, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/seed-report-v2.mjs, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/_schema/report-presentation.json, src/lib/surfaces/report/core.ts, src/components/report/ReportPage.tsx, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/constants/reportPage.ts, docs/reference/maxbld-report-v2-schema.md, docs/reference/maxbld-report-v2.sample.json, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/report-page.ui.test.tsx, src/tests/report-schema.logic.test.ts, mobile/__tests__/reportPage.behaviour.test.tsx, mobile/__tests__/reportScreens.golden.test.ts, src/tests/fixtures/report-page/, mobile/__tests__/fixtures/surfaces/

seed-report-v2.mjs is listed because the seed regenerates the presentation and the declaration's provenance line.

Rulings (verbatim, MORNING-DECISIONS.md):
- RR-0864 (:4589): "If we need multiple cards - let's build it by section - summary, lot information, section 1 etc."
- RR-0871 (:4607) and its Reading.
- RR-0794 (:4170).
- RR-0867 item 3 (:4599).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 At 1100 px and wider the page shows a right rail with "8 Possibilities" and "This lot" (Lot size, Frontage × depth, Zone, All lot details).
- [ ] #2 Below 1100 px and on the phone, tapping the address opens the "8 Possibilities" sheet.
- [ ] #3 Every named test went red, then green, and the station suite passed.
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
PLAN-521-v1.
Known traps: Spec 137 §7.6 sha256:dd765dcdab10

0. Order: after task-518 folds. Re-read the summary and lot sections at launch.

1. Rules: FE-18 (refs, never copies); FE-41 and fe.41; FE-36 (route links); FE-45 (sheet open state is device state); fe.46 (no new component kind); Spec 137 §7.1.

2. Changes
C0: the prereg.
C1, one part:
- report-page.json summary parts with refs to the lot parts; kinds.summary gains the rail and sheet roles;
- core.ts resolves a ref to a lot section part in the existing ref form;
- page texts;
- ReportPage.tsx layout and the sheet;
- ReportBinding.tsx sheet from the address;
- mobile layout keys;
- RR.2 and OS.1 owed entries removed;
- regenerate (seed, report-schema --write, report-page-capture).
C2: records and the close.

3. Tests, written first:
- report-page.logic: rail parts are refs only; RED: a copied value is refused;
- the This-lot refs resolve to F2, F3 and F4;
- a hidden option has no rail or sheet item;
- report-page.ui: the rail shows at 1100 px and wider and the summary hides there; the sheet opens from the address and closes with Close and Escape;
- mobile behaviour: the sheet opens from the address and lists the drawn options;
- E-GAP and TG4 re-derived at launch: two owed entries leave summary.

4. Data sources: none new. It uses the built option and lot parts (parcels.lot_size_sqm, frontage_m, depth_m, zone_label, already read).

5. Size: GUESS -U3 60,000-90,000 in one or two parts, under 160,000. There is no measured precedent.

Known traps block:
1: not applicable, every pin this card moves (E-GAP, TG4, the summary vocabulary) moves in C1 only, its single work commit.
2: applies, the Files line: presentation and decl (seed-report-v2.mjs), schema doc and sample (report-schema.mjs), goldens and landing fingerprint (report-page-capture.ts).
3: applies, section 2: rows named in words; trailers task-521 and MF-126; no register row is added.
4: applies, section 0: cites re-read at 0f7da1866; the summary and lot sections are re-read after task-518 folds.
5: applies, C1: the new summary roles and refs update the fixtures, goldens and landing fills through the capture.
6: not applicable, no new file under a chk3 component glob; the rail and sheet are drawn inside the existing renderers.
7: applies, section 3: report-page logic and ui and the mobile behaviour and golden tests are on the Files line, found by grep.
8: not applicable, no new data read; every value is a reference to parts already built from parcels columns read today.
9: applies, C1: carried-over fixtures are rewritten only by report-page-capture.ts, the named writer.
10: applies, the Description: the Files line is written once.
11: applies, section 2: prereg first and panel last, each written once.
12: applies, the Description layout lines: 375 px sheet, tablet without a rail, rail at 1100 px.
13: applies, the Description: a hidden or undrawn option has no item, and the existing summary rules carry the no-value words.
14: applies, the Description: dead task-75 is carried only where v3 draws it, and RR.2 and OS.1 come from task-345's owed list.

Acceptance:
- At 1100 px and wider the page shows a right rail with "8 Possibilities" and "This lot" (Lot size, Frontage × depth, Zone, All lot details).
- Below 1100 px and on the phone, tapping the address opens the "8 Possibilities" sheet.
- Every named test went red, then green, and the station suite passed.

Questions: none.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
DATED NOTE 2026-12-07 (board record by the orchestrator): PLAN-521-v1 posted. Card F (task-518) measured too big for one card at the planner check (~/Buildo-scratch/lanes-20261207/mcreport518/grounder-planner-check.txt section 2). The operator ruled option A (RR-0871): Sides and the By-laws that apply list are task-520, which runs after its parent task-518; the This-lot box and the phone options sheet are task-521 under his section ruling RR-0864 (the orchestrator's reading, recorded in RR-0871). The grounder ruled the planner's other two questions answered (the protected-file sign-off by RR-0866 and RR-0867 item 1; the counts by draft v3, RR-0794 and RR-0867 item 3) and the retire switch settled by RR-0868 (nothing retired). The three plans were handed back together by the task-518 planner (planner-handback-v2.txt in the same folder). The card title is left as created, so the card file name on the Files line holds. Planning only: launches after task-345 folds (RR-0863), task-518 first.
<!-- SECTION:NOTES:END -->
