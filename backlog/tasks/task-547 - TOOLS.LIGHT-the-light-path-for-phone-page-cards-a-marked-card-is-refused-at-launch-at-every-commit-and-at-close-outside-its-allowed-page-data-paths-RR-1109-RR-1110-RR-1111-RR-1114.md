---
id: TASK-547
title: >-
  TOOLS.LIGHT - one light path for phone and web page fixes: no plan review, one
  final output check, refused off an allow list (RR-1109 to RR-1128)
status: LATER
assignee: []
created_date: '2026-12-11T20:00:00Z'
updated_date: '2026-12-12T15:10:00Z'
labels:
  - LANE-RECORDS
milestone: m-3
dependencies:
  - TASK-541
  - TASK-540
priority: high
type: build
project: McIncrement
ordinal: 218210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings (stated plainly)
- A card marked "Path: light" skips the plan stage: no planner, no plan lens round, no seats, no plan grounder, no plan triage, no fold check, no plan refresh. It keeps one final grounder check on the output (the single review form task-540 built), the commit hooks, the station suite and his look on the phone.
- It is refused at launch, at every commit and at close unless every changed path is on one allow list. Anything off the list goes to the full path.
- Qualifies, phone and web, the report included: look, wording, animation values and piece rows; removing, moving or reorganizing existing elements in a component; a scene, zoom or rotation added to an existing animation; edits to the existing drawing code.
- Never on this path: schema, database, API, engine, legal text, a new animation, a new component.
- Time saved is NOT MEASURED. On two large report cards the plan stage was 55% and 69% of elapsed time (the grounder's reading of commit times, waiting included). This card times its first three uses.
- This one card replaces the earlier heavy drafts of task-547 and task-548 (task-548 is dropped into it, RR-1127). It builds no AST parser and no hand-kept list except the allow list in scripts/analysis/rule-lists.json.

Type: build. This card is tooling and itself runs on the full path.

Rulings, verbatim, with ids
- RR-1115, operator: "Yes the schema needs to full path - but changes to the repor tin the phone or the web - should be able to take that light path correct"
- RR-1117, operator: "small components - I just want to ensure that animation changes, re-drawing main images or side images are in the light path - correct?"
- RR-1118, operator: "The middle path or the light path adding a scene to an animation for the loadin adding a zoom or a rotation etc this should be a light or middle path but adding a new animation would be the full path."
- RR-1119, operator: "The thing abut the drawing code is we can see if it errors because we run it right away.. it should be included"
- RR-1120, operator: "task 548 should include add a scen, zoom or rotation animation, drawing code as well as reorganzise - why a new list - the last thing we need is more issues closing - has to be simple but effective - not cumbersome and more problems..."
- RR-1121, operator: "Maybe you dont understand the objective we are trying to improve efficiency not creating complex taks that dont work and slow things down even more - that is the opposite of the objective - needs things that work - maintain quality but also actually get tasks done. creating new lists or checks that dont fulfill a purpose or protect quality then are adding to what we are trying to remove.  The key principles must be maintained - ie schema's etc. this is not an exercise in creating bloat or checks that dont do anything"
- RR-1126, operator: "I think we still need a grounder check on the output or something for a code change - that is cheap isnt it. One path with a final grounder"
- RR-1127, operator: "one card - thoughts on one grounder for the plan as well.  Over kill?" The grounder ruled no check before the build: the final grounder is given the card's intent, its Files line and the rulings it quotes.
- RR-1128, operator: "1. y 2 y 3?  - are we talking about the lane here - what lane would this run?" Ruled yes: the first three light cards are timed and a defect he reports pauses the path; a station pass is required before a light card closes. Not answered: whether report-presentation.json and row-labels.json join the allow list; they stay off it until he says.
- RR-1056, operator: "we are not chaning how the code runs to pass this test."
- RR-1083, operator: "If we can go 30% faster and sacrifice 5% of output quality (maybe by ehancing testing for FRont-end) that is worth it"

The design, as the grounder ruled it (Sonnet-Grounder, hand-backs GROUNDER-SHORT-ONE-CARD-handback.txt and GROUNDER-SHORT-POINT8-handback.txt in ~/Buildo-scratch/lanes-20261211/lightpath/; the planner re-reads every cite)
- One marker line on the card, "Path: light". One function in scripts/analysis/rule-lists.mjs, called at launch (dry run included), at every commit (scripts/hooks/check-task-files.mjs) and at close (scripts/hooks/check-lane-close.mjs), on the card's changed paths only. An unmarked card behaves as today.
- Every Files entry is an exact file (no directory, no glob). Every changed path is on the allow list and has status M, never A, except the records a lane writes.
- The allow list (key light.allow in scripts/analysis/rule-lists.json; the planner confirms each entry against the tree): mobile/app/**, mobile/src/components/**, mobile/src/constants/*.ts, mobile/src/lib/buildScene.ts, mobile/src/lib/buildFrame.ts; src/components/report/*.tsx, src/components/surfaces/web/**, src/app/(maxbld)/** except admin/**; scripts/surfaces/**/*.content.json except web_terms.content.json and web_privacy.content.json; scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/mobile-theme.json, scripts/surfaces/_schema/web-theme.json; the generated outputs their writers produce (mobile/src/generated/surfaces/*.json, src/lib/surfaces/web/theme.generated.json, src/tests/fixtures/surfaces/**, src/tests/fixtures/report-page/**); tests under mobile/__tests__/** and src/tests/surfaces/**; the lane's own records. Everything else is refused: descriptors, other schema files, src/lib/**, src/app/api/**, migrations/, supabase/, scripts/surfaces/*.mjs and *.ts (the checkers and generators), scripts/analysis/**, scripts/hooks/**, docs/specs/**, mcbylaws/**.
- Launch: a marked build card needs no plan evidence (one early return in the plan gate, keyed to the marker and the qualifier).
- Close: the single-form GROUNDER.md as today, and, new, a STATION.pass whose sha is in the lane range with no covered path changed after it (reuse stationProblem). Phone files get no typecheck or tests at commit, only in the station suite, so this makes RR-1119 true by machine.
- One guard on words: a diff to page-text.json touching a key that matches legal, sponsored, not_evaluated or pending is refused.
- The reviewer's prompt for a marked card (scripts/analysis/backlog-brief.mjs) tells it to judge the change against the card's one-line intent, its Files line and each quoted ruling, and names this path's risks.
- Kept unchanged: every pre-commit check, chk3, the surface validator, the Files-line check, the station suite, the McFrontend gate (prereg, queue row, panel record). The pin in src/tests/surfaces/surface-conformance.logic.test.ts stays exact both ways.
- Not on this card: the picture tuner (a re-draw changes no repo file), Spec 08, tasks 540, 541 and 542.

Open, for the planner to settle by reading the code: whether the close's plan-stage lines and the scheduled fold's plan refresh behave for a card with no GROUNDER-PLAN.md (if the fold needs a change, scripts/analysis/backlog-fold.mjs and its test join the Files line); the per-card cost of the McFrontend records.

Text: orchestrator, from drafter Sonnet-Drafter (DRAFT-SHORT-ONE-CARD-handback.txt) as corrected by the grounder's ruling. Nothing here is an operator ruling except the quoted lines.

Files: scripts/analysis/rule-lists.mjs, scripts/analysis/rule-lists.json, scripts/analysis/backlog-lane.mjs, scripts/analysis/backlog-brief.mjs, scripts/hooks/check-task-files.mjs, scripts/hooks/check-lane-close.mjs, docs/reports/generated/rule-lists-by-kind.md, docs/specs/00-architecture/137_mcqueue.md, src/tests/backlog/rule-lists.logic.test.ts, src/tests/backlog/rule-lists-table.logic.test.ts, src/tests/backlog/backlog-lane.logic.test.ts, src/tests/backlog/backlog-brief.logic.test.ts, src/tests/backlog/check-task-files.logic.test.ts, src/tests/backlog/check-lane-close.logic.test.ts
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 A card marked "Path: light" whose Files line holds a directory, a glob, a path off the allow list or a file with status A (records excepted) is refused at launch, the dry run included. A qualifying card passes. Fixtures are real past Files lines with one planted case each; web_terms.content.json and scripts/surfaces/surface-validate.mjs must be refused.
- [ ] #2 The same function refuses at every commit and at close, on the card's changed paths only. An unmarked card behaves as today.
- [ ] #3 A marked build card launches with no plan evidence. Its close needs the single-form GROUNDER.md as today and a STATION.pass whose sha is in the lane range with no covered path changed after it.
- [ ] #4 A diff to page-text.json that touches a key matching legal, sponsored, not_evaluated or pending is refused.
- [ ] #5 The reviewer's prompt for a marked card tells it to judge the change against the card's one-line intent, its Files line and each quoted ruling, and to say where it does not match. It names the path's risks: honest-state text or a label on a removed element; a removal that strands an action; Reduce Motion and still-frame states; a drawn value against the page's own value; a weakened or skipped test; a pin raised without an added element; a wrong position against the mock.
- [ ] #6 Every pre-commit check, the station suite and the McFrontend gate still run on a light card; a light commit without their records is refused as today.
- [ ] #7 The key light is in the pinned-key list the close reads from the board.
- [ ] #8 The elapsed time of the first three light cards, launch to fold, is recorded beside the last ten page cards, with the output review time. A defect the operator reports on a light card pauses the path until he rules.
- [ ] #9 One short paragraph in Spec 137 section 7.1 states the rule. Nothing else is added to the specs.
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

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-12-12: rewritten as the one light path card under RR-1120, RR-1121, RR-1126, RR-1127 and RR-1128 (the earlier text was the heavy draft he rejected). task-548 is dropped into this card.
<!-- SECTION:NOTES:END -->
