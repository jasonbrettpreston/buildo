---
id: TASK-586
title: >-
  Side-lane server card: both roof forms of an option sent to the phone,
  additive and server only (ROOF.FORMS; MF-171; RR-1393, RR-1350; split from the
  limit work, RR-1394)
status: LATER
assignee: []
created_date: '2026-12-24T19:16:00Z'
updated_date: '2026-12-24T19:43:00Z'
labels:
  - LANE-RECORDS
  - McBylaws
milestone: m-3
dependencies: []
priority: high
type: build
ordinal: 257210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Why: the phone is sent one roof form per option although the stored rows hold both forms on most lots (o3 on 1,700 lots, o4 on 1,899, Seat-Reality-J2 on task-578), so the roof toggle the mock draws cannot go live (RR-1350).

What: one optional page key roof_forms by option id, for every option whose page-table section has two roof forms; per form: stored (true when that form's fitted rows are computed), the option section built for that form with its own title and size, the scene for that form, and its main picture or null; and which form is shown. Derived from the stored rows by the projection; no new SQL; no page-table, presentation, declaration or contract-whitelist change; no phone file; no catalogue change, so no stored-record stamp moves and no recompute is needed. The current phone draws exactly what it draws today.

Ruling: RR-1393, operator, verbatim: "maybe just 10K for both and the upper limit - can we combine this will another similar task - like this - let's resolve these with one card or task for the side lane if possible" and "Let's create the task if the grounder agrees." RR-1350 (the roof chips change the picture and the page).

Dated note 2026-12-24 (RR-1394, orchestrator decision under RR-1238 and RR-1292, reversible): SPLIT BEFORE THE PLAN. The planner measured the three-part card at about 420,000 to 460,000 bytes against the 350,000 stop and found the limit part regenerates report goldens that task-578 holds. This card keeps Part A. The build size limit, the cost-rate refresh and the recompute are task-587 (MB-124), launched after task-578 folds.

Not in scope: any phone file (the phone read of roof_forms and the pressable roof chip are an owed row on task-575); the page table, presentation, declaration, page text and report goldens (task-578 holds them); per-form unit area and per-form by-law list (need a record-shape change; named for a later card); concept and side pictures per form; the build size limit (task-587).

Size at registration (RR-1238, planner's measure): about 60,000 to 80,000 bytes; stop 120,000. The lane reports size at each commit.

Shares no file with task-578 (planner and Scope-Grounder-E3; the plan repeats the check with plan-readers, generated files included).

Operator-only: nothing; the push is his as always.

Ids: MF-171 (claimed). Queue: the McFrontend queue; the row is written at launch. Scope reports: ~/Buildo-scratch/mcbylaws/roof-q8/SCOPE-GROUNDER-E3.txt; planner ~/Buildo-scratch/mcbylaws/card586/PLANNER-REPORT-1.txt. Files line: set by the plan.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Tests first, proven red then green: report-roof-forms (two forms per roof option; stored flags; a form's section carries that form's title and size; flat-stored, pitched-stored, both and none lots; an unrelated option untouched; not-entitled and read-error responses carry no key).
- [ ] #2 The page response carries roof_forms for every option with two roof forms, validated by a closed server schema; with the key removed the response is byte-identical to today's; no file on task-578's Files line is changed, generated files included; the 40 report-page goldens and 32 surface goldens do not move.
- [ ] #3 The owed row on task-575 (the phone reads roof_forms; the roof chip is pressable when that form is stored; pressing swaps section, scene and picture) is confirmed present at close.
- [ ] #4 The checklist stages A to F are in the plan (RR-1242); the lane reports size at each commit against the stop.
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
