---
id: TASK-553
title: >-
  McReport card: the Building bigger sheet on Options 1 to 4, its title and How?
  steps (regular path, RR-1192, RR-1195)
status: LATER
assignee: []
created_date: '2026-12-18T20:58:00Z'
updated_date: '2026-12-18T21:32:00Z'
labels:
  - LANE-REPORT
  - McFrontend
milestone: m-3
dependencies:
  - TASK-132
priority: high
type: build
ordinal: 224210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Why: the Options 1 to 4 wording rows left task-132 by ruling. Rulings, verbatim (log ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md):
- RR-1007 (:5344-5347), item 1 asked: "1. The Options 1 to 4 wording rows (the floor-area note, the "Building bigger" title, the "How?" steps) go to task-132?" Operator: "yes to all".
- RR-1016 (:5396-5399), group 2 ruled: "Group 2 all six yes (footer Sources sentence on task-132; task-132 alone removes the cost badge, per sq ft row and Confidence row on Options 1 to 3; ..." The cost-form removals stay on task-132 (its plan section 9).
- RR-1192 (:6461-6464): "1 yes 2 yes 3 yes". Ruled item 3: "The Options 1 and 2 wording rows (RR-1007 item 1, RR-1016) move off task-132 to a later card."
- RR-1195 (:6476-6479): "yes." Ruled: "yes: the Options 3 and 4 Building bigger title and How? steps move off task-132 to the same later card as the Options 1 and 2 wording rows (RR-1192 item 3)."
- RR-1185 (:6426-6429), the operator's text holds, after his pasted question 1 (the log's own marker, not his words: "[pasted: question 1, the three lines of the approved report to trim: drop the floor-area sentence and keep the next sentence; drop the "4 units share 4,680 sq ft" total and keep the words; keep "From recent Toronto building costs" and drop the date]"), the words ". yes - The "Saved option / Undo" toast". Ruled: "Yes: the three lines of the approved report (RR-0794) are trimmed as recommended."
- RR-0960 (:5063-5066): "every report task references the mock design (the approved report draft, RR-0794: pub-v3/B-current.html); the build is of the actual mock".

What this card builds: the Building bigger sheet on Options 1 to 4, from candidate 5. Every sheet reads, word for word: the title "Building bigger"; the steps "You apply to the City's Committee of Adjustment for a minor variance.", "Neighbours are notified and can comment at a public hearing.", "The Committee decides. Its decision can be appealed."; the note "Approval is not guaranteed." The note sits inside the same sheet block as the steps in the mock, so it is built with them (RR-0960). Options 5 to 8 have no How? link in candidate 5 and are not built here.

What it does not build: the floor-area sentence (dropped by RR-1185). The sentence "The drawings on the card show the house that best fits this lot, not the most the rules allow." is NOT built here: that "the next sentence" is this one is a reading of the log's paraphrase, the mock's label table gives it no owner, and it changes what a customer sees. It is one question to the operator. Until he answers, the two Options 1 and 2 note-1 owed entries are rewritten by this card to "NO TASK (owed: RR-1185 drops the floor-area sentence and keeps the next one; whether the page shows that sentence is the operator's open question)". No note is added to Options 1 and 2.

The rows (scripts/surfaces/_schema/report-page.json at def9311b5; the lines move when task-132 commits):
- Owed B13 "Building bigger title": o1 :113, o2 :131, o3 :191, o4 :257.
- The pending bigger.how.steps parts (open item 19): o1 :1729 and o2 :2656. task-132 adds bigger.how and a pending bigger.how.steps on o3 (C1b) and o4 (C2).
- The o1 and o2 B9 note-1 owed entries, :101 and :119.
task-132 re-tags every one of these rows to this card at C1b (Options 1 and 2, o3) and C2 (o4) (task-132 plan section 2.4, "Owed and tags").

Design source: draft v4 candidate 5, ~/Buildo-scratch/lanes-20261208/report-draft-v4-c3/B-draft-v4-candidate-5.html. The How? links: :1121, :1192, :1252, :1313. The sheets: :1836 (o1), :1871 (o2), :1906-1911 (o3), :1941 (o4), each with three steps and the note.
Today, web: the sheet's title is the question words (src/components/report/ReportPage.tsx:538) and the steps are read as one part (one(s, 'bigger.how.steps')). Phone: mobile/src/components/surfaces/ReportBinding.tsx:559 draws them as one Text. The landing sample fills common bigger.how.steps with "Apply to the Committee of Adjustment for a minor variance." (web_landing.sample.json:64). The sheet title part must not take the role title: task-132 locks one title part for the page summary (its plan section 2.3). Role names are the planner's.

What the operator will see change: on Options 1 to 4, on the phone and the web report, the How? link opens a sheet headed "Building bigger" with the three steps and the note, in place of the placeholder and the question words. Nothing else on the page changes.

Why regular, not light (Spec 137 7.1, note at :211): report-page.json is off light.allow (scripts/analysis/rule-lists.json:267; scripts/analysis/rule-lists.mjs:448). New page-text keys change the key set, which is refused (rule-lists.mjs:489; test src/tests/backlog/rule-lists.logic.test.ts:1482). The golden folders are directory entries, which are refused (same test :1463).

Order: after task-132 folds, because task-132 makes the o3 and o4 parts and writes this card's id into the tags (dependency TASK-132, as task-520 depends on its parent, RR-0871). With task-552 (same seed, goldens, landing sample and report-page tests), one at a time and never side by side (RR-1194, the orchestrator's reading). Launch order is the orchestrator's; no dependency is set between the two cards. Neither card types the other's texts. Related, not blocking: task-15, the lawyer check of the How? steps, a before-launch item that RR-1195 says "was not a reason".

Ids: MF-140. Line 5 of .cursor/MCFRONTEND-QUEUE.md still reads "Next free id: MF-139", which ~/Buildo-scratch/ids/MF-139/owner gives to task-552. MF-140 has no ledger folder; the orchestrator claims it by mkdir before plan-prep. The plan carries the line "Ids claimed: MF-140". One queue row, one pre-registration (prereg-MF-140-1.json) and one panel record. The Spec 135 FE id is the next free one at launch. No MB id, no migration.

Files: backlog/tasks/task-553 - McReport-card-the-Building-bigger-sheet-on-Options-1-to-4-its-title-and-How-steps-regular-path-RR-1192-RR-1195.md, .cursor/MCFRONTEND-QUEUE.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-140-1.json, docs/reports/panels/MF-140.json, docs/reports/red-evidence/MF-140/, scripts/surfaces/_schema/report-page.json, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/report-presentation.json, scripts/surfaces/_schema/report-v2.decl.json, docs/reference/maxbld-report-v2-schema.md, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, scripts/surfaces/_schema/surface-rule-map.json, src/lib/surfaces/report/core.ts, src/components/report/ReportPage.tsx, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/constants/reportPage.ts, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/report-page.ui.test.tsx, src/tests/surfaces/web-landing.logic.test.ts, src/tests/surfaces/surface-conformance.logic.test.ts, src/tests/surfaces/report-colours.logic.test.ts, src/tests/report-schema.logic.test.ts, mobile/__tests__/reportPage.behaviour.test.tsx, mobile/__tests__/reportScreens.golden.test.ts, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Options 1 to 4 each show the Building bigger sheet as candidate 5 draws it: the title "Building bigger" (B13), the three steps in candidate 5 order and the note "Approval is not guaranteed.". Each is a content part bound to a new page-text key, on web and phone, and How? opens the sheet; the title part does not take the role title. A test pins the key-to-text table and the part order per option. It is red on the parent first (output under docs/reports/red-evidence/MF-140/), then green.
- [ ] #2 The floor-area sentence is built nowhere (RR-1185). The sentence "The drawings on the card show the house that best fits this lot, not the most the rules allow." is built nowhere by this card unless the operator rules yes before launch, in which case a dated note on this card adds one item for it. The o1 and o2 B9 note-1 owed entries read NO TASK (owed: ...) as the Description states, and Options 1 to 8 gain no note.
- [ ] #3 report-page.json: the four B13 owed entries are removed, and no bigger.how.steps part is left pending on any of Options 1 to 4. No other part, tag or owed entry changes except the two note-1 entries of item 2. This card's id is not left in PINNED_OWNERS (report-page.logic.test.ts :201); PINNED_NO_TASK_GAPS (:241) gains the two note-1 entries; the owed-by-section pin (:286) and the gap-row count and count sentence in src/tests/report-schema.logic.test.ts (:310-317) are re-pinned, each with its prior pin in a dated comment.
- [ ] #4 The common bigger.how.steps fill leaves web_landing.sample.json (the capture refuses an illustrative key that names no part, scripts/surfaces/report-page-capture.ts:152). Apart from the new texts and the input hashes the sample is unchanged.
- [ ] #5 Phone: the How? detail draws the title, the steps and the note. reportPage.behaviour.test.tsx :115-120 and reportScreens.golden.test.ts :368-369 are re-pinned to the new parts. The new phone texts set no fixed height and no font cap, so they follow the phone's text size setting (RR-1185, the five responsive decisions).
- [ ] #6 Every writer's --check passes: seed-report-v2, report-schema, report-capture, report-page-capture, the surface handbook generator, and the phone report golden with its props written. docs/reference/maxbld-report-v2-schema.md changes only in the gap rows of items 2 and 3.
- [ ] #7 Spec records: a new Spec 135 FE row records the Building bigger sheet (its parts, keys and where each is drawn); its Spec 136 line is regenerated with scripts/surfaces/_schema/surface-rule-map.json; Spec 126 gains one dated note (M-246, prior text kept).
- [ ] #8 Unchanged: the Can you build bigger? answer parts and their tags (task-262, task-276), btn.how, every option title, the six texts of task-552, the cost-form removals of task-132, and every file off the Files line.
- [ ] #9 The station suite passes on the last work commit. The McFrontend gate runs: queue row MF-140, prereg, panel record. The plan review and the output review run as for any regular card.
- [ ] #10 The operator looks at the How? sheet on the phone and web report and confirms the wording, or names what differs. If he has not by the close, this item stays open at BUILT, as task-551's item 10 and task-552's item did. The lawyer check (task-15) is separate and does not hold this card.
- [ ] #11 Options 1 and 2 show 'The drawings on the card show the house that best fits this lot, not the most the rules allow.' as the first fixed size-sheet note, under the same flag (sheet_o1, sheet_o2); the two note-1 entries are removed and the pins re-pinned; the sentence's key and text are pinned.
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
Dated note 2026-12-18 (orchestrator; RR-1198, operator verbatim: "2. Obvioulsy - the best fit? See mock and everything we have been working on."): yes, the Options 1 and 2 size sheets show the best-fit sentence. The acceptance item added today is in the words the card's grounder gave for a yes. The Description's paragraph "What it does not build" and acceptance item 2 are read under this ruling: the sentence IS built, the two note-1 owed entries are removed and not rewritten as NO TASK. The floor-area sentence is still built nowhere (RR-1185).
<!-- SECTION:NOTES:END -->
