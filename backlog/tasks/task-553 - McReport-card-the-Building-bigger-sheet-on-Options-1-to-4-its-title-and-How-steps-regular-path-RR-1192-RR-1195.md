---
id: TASK-553
title: >-
  McReport card: the Building bigger sheet on Options 1 to 4, its title and How?
  steps (regular path, RR-1192, RR-1195)
status: BUILT
assignee:
  - '@lane-mcreport553'
created_date: '2026-12-18T20:58:00Z'
updated_date: '2026-12-20T02:30:00Z'
labels:
  - LANE-REPORT
  - McFrontend
milestone: m-3
dependencies:
  - TASK-132
references:
  - docs/reports/reviews/task-553/GROUNDER-PLAN.md
  - docs/reports/reviews/task-553/TRIAGE-PLAN.md
  - docs/reports/reviews/task-553/seat-integration-1.md
  - docs/reports/reviews/task-553/seat-reality-check-1.md
  - docs/reports/reviews/task-553/seat-regression-1.md
  - compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:mobile-90 docs/specs/03-mobile/90_mobile_engineering_protocol.md
  - compliance:mobile-98 docs/specs/03-mobile/98_mobile_testing_protocol.md
  - compliance:mobile-99 docs/specs/03-mobile/99_mobile_state_architecture.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
  - >-
    compliance:ms-1 backlog/milestones/m-3 -
    increment-1·d-detached-house-+-shared-report-page-.md
  - docs/reports/lanes/2026-12-20/mcreport553/REPORT.md
  - docs/reports/lanes/2026-12-20/mcreport553/GROUNDER.md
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
- RR-0960 (:5063-5066): "every report task references the mock design (the approved report draft, RR-0794: pub-v3/B-current.html); the build is of the actual mock", read with RR-1070 (:5722-5725): candidate 5 is the approved mock.

What this card builds: the Building bigger sheet on Options 1 to 4, from candidate 5. Every sheet reads, word for word: the title "Building bigger"; the steps "You apply to the City's Committee of Adjustment for a minor variance.", "Neighbours are notified and can comment at a public hearing.", "The Committee decides. Its decision can be appealed."; the note "Approval is not guaranteed." The note sits inside the same sheet block as the steps in the mock, so it is built with them (RR-0960). Candidate 5 also draws the How? link and the same sheet on Options 5 to 8 (:1354, :1394, :1472, :1563; sheets :1976-2085). They are not built here: RR-1192 item 3 and RR-1195 name Options 1 to 4, and the page table has no bigger.how part on Options 5 to 8. The new page texts are common keys, so those options bind them when their cards build the link.

What it does not build: the floor-area sentence (dropped by RR-1185). The sentence "The drawings on the card show the house that best fits this lot, not the most the rules allow." IS built on the Options 1 and 2 size sheets (RR-1198 item 2; the dated note of 2026-12-18; acceptance 11), and the two note-1 owed entries are removed.

The rows (scripts/surfaces/_schema/report-page.json at 5279c2dfa):
- Owed B13 "Building bigger title": o1 :133, o2 :157, o3 :175, o4 :223.
- The pending bigger.how.steps parts: o1 :1672, o2 :2573, o3 :3652, o4 :4758.
- The o1 and o2 B9 note-1 owed entries, :121 and :145.

Design source: draft v4 candidate 5, ~/Buildo-scratch/lanes-20261208/report-draft-v4-c3/B-draft-v4-candidate-5.html. The How? links: :1121, :1192, :1252, :1313. The sheets: :1836 (o1), :1871 (o2), :1906-1911 (o3), :1941 (o4), each with three steps and the note.
Today, web: the sheet's title is the question words (src/components/report/ReportPage.tsx:541) and the steps are read as one part (one(s, 'bigger.how.steps')). Phone: mobile/src/components/surfaces/ReportBinding.tsx:572 draws them as one Text. The landing sample fills common bigger.how.steps with "Apply to the Committee of Adjustment for a minor variance." (web_landing.sample.json:60). The sheet title part must not take the role title: task-132 locks one title part for the page summary (its plan section 2.3). Role names are the planner's.

What the operator will see change: on Options 1 to 4, on the phone and the web report, the How? link opens a sheet headed "Building bigger" with the three steps and the note, in place of the placeholder and the question words. Nothing else on the page changes.

Why regular, not light (Spec 137 7.1, note at :211): report-page.json is off light.allow (scripts/analysis/rule-lists.json:267; scripts/analysis/rule-lists.mjs:448). New page-text keys change the key set, which is refused (rule-lists.mjs:489; test src/tests/backlog/rule-lists.logic.test.ts:1482). The golden folders are directory entries, which are refused (same test :1463).

Order: after task-132 folds, because task-132 makes the o3 and o4 parts and writes this card's id into the tags (dependency TASK-132, as task-520 depends on its parent, RR-0871). With task-552 (same seed, goldens, landing sample and report-page tests), one at a time and never side by side (RR-1194, the orchestrator's reading). Launch order is the orchestrator's; no dependency is set between the two cards. Neither card types the other's texts. Related, not blocking: task-15, the lawyer check of the How? steps, a before-launch item that RR-1195 says "was not a reason".

Ids: MF-140. Line 5 of .cursor/MCFRONTEND-QUEUE.md still reads "Next free id: MF-139", which ~/Buildo-scratch/ids/MF-139/owner gives to task-552. MF-140 has no ledger folder; the orchestrator claims it by mkdir before plan-prep. The plan carries the line "Ids claimed: MF-140". One queue row, one pre-registration (prereg-MF-140-1.json) and one panel record. The Spec 135 FE id is the next free one at launch. No MB id, no migration.

Files: backlog/tasks/task-553 - McReport-card-the-Building-bigger-sheet-on-Options-1-to-4-its-title-and-How-steps-regular-path-RR-1192-RR-1195.md, .cursor/MCFRONTEND-QUEUE.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-140-1.json, docs/reports/panels/MF-140.json, docs/reports/red-evidence/MF-140/, scripts/surfaces/_schema/report-page.json, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/report-presentation.json, scripts/surfaces/_schema/report-v2.decl.json, docs/reference/maxbld-report-v2-schema.md, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, scripts/surfaces/_schema/surface-rule-map.json, src/lib/surfaces/report/core.ts, src/components/report/ReportPage.tsx, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/constants/reportPage.ts, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/report-page.ui.test.tsx, src/tests/surfaces/web-landing.logic.test.ts, src/tests/surfaces/surface-conformance.logic.test.ts, src/tests/surfaces/report-colours.logic.test.ts, src/tests/report-schema.logic.test.ts, mobile/__tests__/reportPage.behaviour.test.tsx, mobile/__tests__/reportScreens.golden.test.ts, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/, src/tests/report-roof-pair.logic.test.ts
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Options 1 to 4 each show the Building bigger sheet as candidate 5 draws it: the title "Building bigger" (B13), the three steps in candidate 5 order and the note "Approval is not guaranteed.". Each is a content part bound to a new page-text key, on web and phone, and How? opens the sheet; the title part does not take the role title. A test pins the key-to-text table and the part order per option. It is red on the parent first (output under docs/reports/red-evidence/MF-140/), then green.
- [x] #2 The floor-area sentence is built nowhere (RR-1185). In the page table Options 3 to 8 gain no best-fit note. The best-fit sentence on Options 1 and 2 is item 11.
- [x] #3 report-page.json: the four B13 owed entries and the two note-1 owed entries are removed, and no bigger.how.steps part is left pending on any of Options 1 to 4. No other part, tag or owed entry changes. task-553 leaves PINNED_OWNERS (report-page.logic.test.ts:208); PINNED_NO_TASK_GAPS (:251) does not move; the owed-by-section pin (:310, :313) and the gap sentence, row count and notes-row pin in src/tests/report-schema.logic.test.ts (:326, :328, :336) are re-pinned, each with its prior pin in a dated comment.
- [x] #4 The common bigger.how.steps fill leaves web_landing.sample.json (the fill matches by role, so left in it would overwrite the three steps; the :152 refusal does not apply). Apart from the five sheet parts on each of the eight options, the best-fit note on Option 2 alone (Notes (4) to Notes (5), chip 21 to 22; in the sample Option 1 is not evaluated, so Options 1 and 5 to 7 carry no note) and the three input hashes, the sample is unchanged, and its content is illustrative.
- [x] #5 Phone: the How? detail draws the title, the steps and the note. reportPage.behaviour.test.tsx :115-123 and reportScreens.golden.test.ts :697 are re-pinned to the new parts; reportScreens.golden.test.ts :388-389 are checked, not edited (they pin the detail key only). The new phone texts set no fixed height and no font cap, so they follow the phone's text size setting (RR-1185, the five responsive decisions).
- [x] #6 Every writer's --check passes: seed-report-v2, report-schema, report-capture, report-page-capture, the surface handbook generator, and the phone report golden with its props written. The tracked goldens are checked with node_modules/.bin/tsx --tsconfig mobile/tsconfig.json scripts/surfaces/tracked-golden-capture.ts --check. docs/reference/maxbld-report-v2-schema.md changes only in the ten gap rows of items 3 and 11 and the count sentence.
- [x] #7 Spec records: a new Spec 135 FE row records the Building bigger sheet (its parts, keys and where each is drawn); its Spec 136 line is regenerated with scripts/surfaces/_schema/surface-rule-map.json; Spec 126 gains one dated note (M-246, prior text kept).
- [x] #8 Unchanged: the Can you build bigger? answer parts and their tags (task-262, task-276), btn.how, every option title, the six texts of task-552, the cost-form removals of task-132, and every file off the Files line.
- [x] #9 The station suite passes on the last work commit. The McFrontend gate runs: queue row MF-140, prereg, panel record. The plan review and the output review run as for any regular card.
- [ ] #10 The operator looks at the How? sheet on the phone and web report and confirms the wording, the step icons, the number dots and the two residuals (the phone dot reads '1.' and the glyph ends are square), and the web sheet without a bar (owed row ii: no option name above the title and no Back control at the top), or names what differs. If he has not by the close, this item stays open at BUILT, as task-551's item 10 and task-552's item did. The lawyer check (task-15) is separate and does not hold this card.
- [x] #11 Options 1 and 2 show 'The drawings on the card show the house that best fits this lot, not the most the rules allow.' as the first fixed size-sheet note, under the same flag (sheet_o1, sheet_o2); the two note-1 entries are removed and the pins re-pinned; the sentence's key and text are pinned.
- [x] #12 The McFront proof canaries a to d pass in src/tests/surfaces/mcfront-proof.infra.test.ts (fe.15; the station suite runs them; no edit); e and f are the FE-25 and FE-26 db tests, not run here (no dev data run).
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [x] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [x] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [x] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [x] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [ ] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [ ] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [x] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [ ] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [x] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
PLAN-553-v2
task-553 (MF-140), regular path. On Options 1 to 4, phone and web, How? opens a sheet headed "Building bigger" with three numbered steps and the note "Approval is not guaranteed.", in place of the placeholder and the question words. The Options 1 and 2 size sheets gain the best-fit sentence as a note (RR-1198, the card's 2026-12-18 note and acceptance 11). Six new page texts, parts in the page table, one small change in each of the two drawing files, and no new component, colour, flag, field or request (four phone classes of existing tokens).

Known traps: Spec 137 §7.6 sha256:fada09fc2c1c

0. Head, lanes, ids, order
- Head: 4d1682eb1 (wf2/board). The cites were read at 5279c2dfa; since then only this card and the plan review files moved (git diff --name-only), and the cites the round-1 folds add were read at 4d1682eb1. task-132 (the dependency) is folded and BUILT; task-552 is folded (43f66ce5d), so the two cards do not run side by side.
- Trap 4: no cited file may be under change by a live lane. This is re-checked at launch; if the board moves first, plan-prep refresh runs (Spec 137 7.7).
- Ids: MF-140 is held for this card (~/Buildo-scratch/ids/MF-140/owner names task-553). The prereg round is the next free one (round-279 is task-552's), claimed by the orchestrator by mkdir before C0. The Spec 135 row takes the next free FE number at launch (FE-69 is the last row; Next free id reads FE-70). FE ids have ledger folders (~/Buildo-scratch/ids/FE-38 to FE-69; FE-69 is owned by mcreport525), so the orchestrator claims ids/FE-70 by mkdir at launch, as task-525 did. The plan claims MF-140 only, as the card says.
- The MF-140 queue row is the orchestrator's, written on the board at launch and at fold. The lane does not edit .cursor/MCFRONTEND-QUEUE.md.
- Size: section 8. The stop is measured after C2.

1. Rules quoted first (DoD 1)
- RR-1192 item 3 (MORNING-DECISIONS.md:6461-6464) and RR-1195 (:6476-6479): the Options 1 to 4 Building bigger title and How? steps are this card's.
- RR-1198 item 2 (:6500-6503): the Options 1 and 2 size sheet shows the best-fit sentence, as the mock does.
- RR-1185 (:6426-6429): the floor-area sentence is dropped; the five responsive decisions hold.
- RR-0960 (the build is of the actual mock) read with RR-1070 (candidate 5 is the approved mock, replacing draft v3 for every card): the build is of draft v4 candidate 5 (sha256 e10b4adbfee6, 2269 lines).
- Standing rules: build with existing components, bindings and patterns; the minimum; Daylight; DB fields are the key. This card binds no stored field: the six texts are fixed page texts, the content source of fe.18.
- Spec 136: fe.02 and fe.18 (parts and page texts, declared), fe.05 (no numeral or maths in the UI: the web list is numbered by the browser, the phone markers are content refs), fe.06 (the note always shows with the steps), fe.07 (phone, web, admin and PDF draw the same parts), fe.33 (every shown text is a ref), fe.43 (the details sheet), fe.46 and fe.48 (existing pieces; the mock is a design input), fe.53 (Spec 126 11b.7 read first), fe.56 (locks red first), fe.57 (list roles, 44 px targets unchanged), fe.61 (Daylight tokens only).
- Spec 132: no pipeline step changes. x-tooling.1 applies: commits go through the hooks, every generator check runs, and no full suite runs from the session.
- Spec 137 7.1 (137_mcqueue.md:209, :211): the Files line once; the regeneration order.
- Boundary (Engineering Standards 10.2, 00_engineering_standards.md:224; the section 11 boundary check): the scripts/ paths of the Files line are surface seed data and a prereg record, not pipeline scripts or migrations; no script or lib file is edited, the generators are run; the same reading as task-551 and task-552.

2. What is built (C2)
2.1 Six page texts in scripts/surfaces/_schema/report-v2-seed/page-text.json, ASCII, byte for byte as the mock holds them. No $comment note is added (none is required; the record is the Spec 135 row, the Spec 126 note and the card; this keeps the 12,142-character line out of the diff).
- After btn.how (:48): how.h "Building bigger"; how.step.1 "You apply to the City's Committee of Adjustment for a minor variance."; how.step.2 "Neighbours are notified and can comment at a public hearing."; how.step.3 "The Committee decides. Its decision can be appealed."; how.note "Approval is not guaranteed."
- Before panel.note.narrowest (:15): panel.note.best_fit "The drawings on the card show the house that best fits this lot, not the most the rules allow."
- The keys are common to every option, so Options 5 to 8 bind the same keys when their own cards build the link (launch scope); this card adds no part there.
2.2 scripts/surfaces/_schema/report-page.json
- kinds.option (:376-377): add the roles bigger.how.h and bigger.how.note; bigger.how.steps stays.
- On o1 (:1672-1676), o2 (:2573), o3 (:3652) and o4 (:4758): the one pending bigger.how.steps part is replaced by five content parts, brief B13, in this order after bigger.how: bigger.how.h (how.h), three bigger.how.steps (how.step.1, how.step.2, how.step.3), bigger.how.note (how.note). No when, no task, no fill. Several parts of one role in table order is the size.panel.notes form.
- The title part has the role bigger.how.h, never title (task-132's one-title lock, report-page.logic.test.ts:560, :575).
- On o1 after the reason part (:1297-1303) and on o2 after it (:2192-2198, so before narrowest :2200): one part { role size.panel.notes, brief B9, content panel.note.best_fit, when sheet_o1 or sheet_o2 }. This is the mock's order (the sentence is in note 1, ahead of the narrowest note). The reason part stays first.
- owed: the four B13 entries (briefs at :133, :157, :175, :223) and the two B9 note-1 entries (:121, :145) are removed. No other part, tag or owed entry changes. No task-553 tag is left in the table.
2.3 Flags (trap 8). sheet_o1 and sheet_o2 are existing response flags: true when the option's shown_as is shown (src/lib/report-projection/project.ts:734), which is set per response from the stored permitted row's status (:600-613). A not-evaluated or hidden option sends false, so it shows no best-fit note. reason_oN is sent only for a not-evaluated option (:612, :653), so reason and sheet never hold together (:734-736; pinned for the implausible lot by report-page.logic.test.ts:1157-1158) and, with the reason part absent, Option 2 shows at most six notes (best-fit, narrowest, three fixed, exception): the six phone markers note.marker.0 to .5 are enough and F02 is not touched. The How? parts carry no flag: they show wherever bigger.how shows.
2.4 scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json: the common fill bigger.how.steps (:60) is removed. fillOf (report-page-capture.ts:78-85) matches a part by role and the new parts have that role, so a fill left in would overwrite the three steps of every option with one text and nothing throws (the :152 throw needs a key that names no part); the pin of 4.1 (f) holds it. The capture then rewrites the sample: all eight options gain the five sheet parts. In the sample Option 1 is the not-evaluated option (response_fixture not_evaluated o1, sheet_o1 false), so only Option 2 gains the best-fit note, its Notes (4) becoming Notes (5) and its chip 21 becoming 22; Options 1 and 5 to 7 (clones of o1) gain no note and keep chip 17; Options 3, 4 and 8 gain the sheet parts only. The sample content is illustrative; report-page-capture.ts is not edited. Three input hashes move (report-presentation.json, report-v2.decl.json, report-page.json); nothing else moves.
2.5 src/components/report/ReportPage.tsx (web, admin preview, PDF, landing sample)
- Three path constants in the form of HEART_PATH (:23), CHEVRON_PATH (:333) and PREV_PATH (:417), one small steps const beside Notes (2.7), and one small const beside Notes (:90-95): the sheet body, drawn from existing pieces only: T for the title (as h4, with the id it is given, in the class of the size sheet heading at :222), the steps const (an ordered list, each li holding the circle, glyph and counter dot, then the step text), and T as p for the note in the class the steps line has today (:541).
- :541: both branches (the Detail dialog and the inline block) draw that body in place of the single steps T. The Detail's title id becomes the sheet title's id when the title part is present, so the dialog is named "Building bigger"; otherwise it stays the question's id.
- T and the steps const draw nothing for a missing part, so an option without the parts is unchanged. No new token: the classes are utilities of existing report-* tokens.
2.6 mobile/src/components/surfaces/ReportBinding.tsx
- notesList (:275-287) takes the role and a key tag, defaulting to size.panel.notes and size, so the size sheet's keys and testIDs are byte-identical; the steps reuse it with bigger.how.steps and how, with the existing marker refs note.marker.0 to .2, and each row draws the circle with its glyph and the marker in the dot before the text (the classes of 2.7).
- The steps node (:572) keeps its key and testID (<option>-how-steps) and holds: the title Text (class panelH, role header) only when details are inline; the steps list; the note Text (class howSteps).
- In sheet mode the title is the bar's heading: head (:646) reads bigger.how.h when the option has it, else bigger.q as today.
- Totality (:176-183): when How? is closed every bigger.how.steps part, the title and the note are marked (:585 marks only the first today); the title is also marked whenever it is not drawn.
- mobile/src/constants/reportPage.ts gains the four classes of 2.7, beside badge28 (:195). src/lib/surfaces/report/core.ts and ReportPageHost.tsx need no change: the role list is data (core.ts:704), and the host draws the detail and bar trees as given.
2.7 The step icons and number dots (RULING 1 of GROUNDER-PLAN.md, which overrules the earlier departure). Drawn as candidate 5 draws them (CSS :640 and :655, markup :1840 and the same shape at :1875, :1910, :1945): each step is a 36 px round amber-soft circle holding a 20 px glyph in report-amber-ink (document, speech bubble, check), a 17 px report-amber-ink dot at its top left carrying the step number in report-card, and the text 8 px lower. No new component kind, no new token, no new Icon name. Phone: three glyph helpers in ReportBinding.tsx beside tick (:933; the document glyph of :907 is the form), drawn with Svg, SvgPolygon and SvgLine in H.amberInk; four classes in reportPage.ts (the step row with the 8 px text offset, the 36 px circle, the 17 px dot with its ring, the dot text 11 on 17 bold); the dot digit is the existing note.marker refs. Web: three path constants and one small steps const beside Notes in ReportPage.tsx (the round amber-soft badge of :488 is the form); the number is the browser list counter (an ordered list with list-none and a counter on the dot), the white digit is text-report-card and the dot ring a border or ring, never text-white and never shadow-report-card. The circle is report-amber-soft (#fdf1d8) against the mock's #fdf1dc, accepted and named. Residuals (ruled by grounder Sonnet-Plan-G553, owed row (i)): the phone dot reads '1.' and the glyph ends are square.

3. Spec records (C2), exact text; the date is the day the lane writes it
N1, Spec 135: one new row after the last row (:91), numbered the next free FE number (shown here as FE-NN):
| FE-NN | The Building bigger sheet of Options 1 to 4 (brief B13; draft v4 candidate 5 :1837-1841) is five content parts per option in table order: the title `bigger.how.h` (page text `how.h`), three `bigger.how.steps` parts (`how.step.1` to `how.step.3`) and the note `bigger.how.note` (`how.note`); How? (`bigger.how`) opens it. The title part never takes the role title. The web draws the title, the steps as an ordered list (each step a round glyph circle with a number dot from the browser counter) and the note inside the How? sheet, whose dialog is named by the title; the phone draws the steps in the notes row form, each with its glyph circle and the existing `note.marker.<index>` ref in the dot, the note under them, and the title as the See details bar heading (in the body when details are inline). On Options 1 and 2 the size sheet shows the page text `panel.note.best_fit` as a note under `sheet_o1` and `sheet_o2`. The floor-area sentence is built nowhere (RR-1185). Options 5 to 8 bind the same page texts when their cards build the link. The lawyer check of the steps stays owed (126 11b.7 item 11; task-15). | 126 11b.7; FE-43; FE-18; FE-05; FE-33; FE-07 | D pass (parts and page texts only), P pass (fixed text, no user key), F pass (no request and no value), S pass (the notes list and the details sheet reused), H pass (the note "Approval is not guaranteed." always shows with the steps), E pass (phone and web draw the same parts) | Operator, verbatim: RR-1192 item 3 "1 yes 2 yes 3 yes"; RR-1195 "yes."; RR-1198 "2. Obvioulsy - the best fit? See mock and everything we have been working on."; RR-1185 for the dropped floor-area sentence; RR-1070 "1 yes - only teh most recent approved." (candidate 5 is the approved mock). | RULED <date> (RR-1192, RR-1195, RR-1198), lock landed with the task-553 work commit (red evidence `docs/reports/red-evidence/MF-140/c1-red.txt`). Lock: `src/tests/surfaces/report-page.logic.test.ts` |
N1b, Spec 135 line 17: 'Next free id' becomes FE-71 with a dated M-246 note in the form of the FE-69 note (the Spec 136 generator throws unless the line is the last row plus one, generate-surface-handbook.mjs:133). The first value on the line changes from FE-70 to FE-71 inside its backticks, and this note is inserted directly after it, before the 2026-12-11 note (the numbers are today's; if another row lands first they are the next pair):
Dated note <date> (M-246, prior text kept; MF-140 · McFrontend queue · lane <lane>, task-553 C2; RR-1192 item 3, RR-1195; Spec 135 rule 3 form): the line read "Next free id: FE-70" before this note; FE-70 (the Building bigger sheet) is taken by this card (id claimed in ~/Buildo-scratch/ids/FE-70) and lands with its lock, so the first value on the line, the one the Spec 136 generator reads, is FE-71.
N2, Spec 126 11b.7: one ">" line and the note after :1257 (the task-552 note), before the section 12 heading (:1259):
> Dated note <date> (M-246, prior text kept, items 1 to 20 unchanged; MF-140 · McFrontend queue · lane <lane>, task-553; RR-1192 item 3, operator, verbatim: "1 yes 2 yes 3 yes"; RR-1195, operator, verbatim: "yes."; RR-1198, operator, verbatim: "2. Obvioulsy - the best fit? See mock and everything we have been working on."; RR-1070, operator, verbatim: "1 yes - only teh most recent approved."): on Options 1 to 4 How? opens the Building bigger sheet: the title "Building bigger", three numbered steps with their icons and the note "Approval is not guaranteed." (draft v4 candidate 5), all fixed page texts (Spec 135, the row of this date). The Options 1 and 2 size sheets show "The drawings on the card show the house that best fits this lot, not the most the rules allow." as a note while the option is shown; the floor-area sentence is built nowhere (RR-1185). The lawyer check of the steps (item 11, MF-58, MF-72; task-15 holds the before-launch hand) stands. The Re-tags bullet of item 20 is closed by this note, its text kept.
- scripts/surfaces/_schema/surface-rule-map.json gains the two entries of the new row in the form of fe.69 (:304) and FE-69 (:1058); Spec 136 is regenerated (one new line after :238 and the count line).
- Neither text holds " | " inside a cell, "OWED:" or "Current reading:".

4. Tests: every pin old and new (trap 7). Edited first; red first; every lock has a planted twin seen to fail.
4.1 New describe appended at the end of src/tests/surfaces/report-page.logic.test.ts, "task-553 the Building bigger sheet and the best-fit note (MF-140)"; the comment above it names SPEC LINK: 126 11b.7, FE-NN:
  (a) the key-to-text table: one toEqual of the six keys of 2.1 against report-presentation.json page. Red, then green.
  (b) the part order: for o1 to o4 the parts whose role starts bigger.how, as [role, content], equal the six pairs of 2.2 (btn.how first); none is pending or tagged; o5 to o8 have none. Twin: a clone with steps 2 and 3 swapped must not equal.
  (c) the title lock: the roles of the parts bound to how.h are four times bigger.how.h. Twin: one renamed to title must not equal.
  (d) the note cap, two pins. Table: with the reason part absent no option has more than six size.panel.notes parts (twin: a planted seventh fails). Projection: in report-page.logic.test.ts, with projectStoredPage (imported at :18) in the form of the file's project helper (:1083): the helper for a shown option (:1173) and the implausible lot (:1157), and a direct call with its own rows for a lot with no engine rows (rows empty) and for a hidden option (one permitted row of status not_permitted), because the helper's first row is the fixed permitted row and reaches neither; in each, flags.sheet_o1 and flags.reason_o1, and sheet_o2 and reason_o2, are never both true. If the direct call cannot build the hidden case, the lane says so in a dated note and pins the other three. A dated comment on the property at :1144 says it builds seven notes by design and that the phone's six markers are held by the projection pin. The phone's notesList still throws on a seventh note.
  (e) the floor-area sentence: no page text matches /floor-area limit|caps this house/. Twin: a planted text matches.
  (f) the sample pin, in src/tests/surfaces/web-landing.logic.test.ts: illustrative.common holds no bigger.how.steps key; in each of the eight sample options the bigger.how.steps parts read the three page texts in order, followed by the note and preceded by the title; only Option 2 holds a panel.note.best_fit part. Red on the parent (the fill and one steps part), then green. Twin: the fill put back into a clone of the sample must fail.
4.2 Re-pins in report-page.logic.test.ts, each with its prior pin in a dated comment:
- :208 PINNED_OWNERS loses task-553.
- :310 PINNED becomes { o1: 2, o2: 1, o3: 8, o4: 2, o5: 4, o6: 1, o7: 4, o8: 5 } and :313 33 becomes 27, with the describe title (:299). PINNED_NO_TASK_GAPS (:251) and its 22 do not move.
- :1094-1099: the notes order gains ['panel.note.best_fit', sheet flag] after the reason pair on both options.
- :1107-1118: o1 '21', 'Notes (4)' become '22', 'Notes (5)' and its notes lead with the sentence; o2 '22', 'Notes (5)' become '23', 'Notes (6)' with the sentence before the narrowest note; the no-exception case '20', 'Notes (3)' becomes '21', 'Notes (4)'.
- :1125 and :1130: '22', 'Notes (4)' becomes '23', 'Notes (5)'; '22', 'Notes (5)' becomes '23', 'Notes (6)'.
- :1161 and :1170 (not evaluated) do not move: sheet is false there.
4.3 src/tests/report-schema.logic.test.ts: the sentence at :326 and the row count at :328 are re-pinned from the regenerated table, each with its prior pin in a dated comment in the file's form: prior pin for :326 the sentence '85 gaps, 63 with a task, 22 NO TASK, 0 task-132 retirements and 43 not a gap, over 128 rows.', for :328 128 rows, for :336 the two task-553 rows (expected: ten rows fewer, 75 gaps, 53 with a task, 22 NO TASK, 118 rows; the lane pins what the writer prints and records any difference with its reason); :336 becomes an empty list, and rows.filter((r) => r.includes('task-553')) toEqual([]) is pinned as well, with a planted twin (a Size sheet notes owed row re-added must fail).
4.4 src/tests/surfaces/report-page.ui.test.tsx: one new case per target: for o1 to o4 the How? block holds the title text, an ol whose three li hold, in order, an aria-hidden glyph svg and the step text (the badge number is the browser counter, so no numeral is pinned), and the note; on sheet targets the dialog's aria-labelledby resolves to exactly one element holding "Building bigger". Red, then green. The dialog count (:62) and the notes case (:538-542) read the view and need no edit.
4.5 src/tests/surfaces/surface-conformance.logic.test.ts:92: the ReportPage.tsx pin is re-measured from the C2 hook run and re-pinned only if it moved, prior pin in a dated comment.
4.6 mobile/__tests__/reportPage.behaviour.test.tsx (C1):
- :115-123: with How? open the texts under report-o1-how-steps equal ['1.', step 1, '2.', step 2, '3.', step 3, the note], and the detail bar shows "Building bigger"; each step row holds its glyph Svg node by key and its marker. Twin: a row with no glyph fails.
- :536-547: o2 reads markers 1. to 6., the sentence first, 'Notes (6)' and the chip 23. :555: 4 becomes 5. :570-571: each marker list gains one.
- Fit (acceptance 5): the three steps, the note and the best-fit note each pass whole() (:455, lifted one scope up unchanged): the Text's children are a one-item list, [children].flat() toEqual([text]), with no maxFontSizeMultiplier and no allowFontScaling false. Its planted twins (:472-476) stay.
4.7 mobile/__tests__/reportScreens.golden.test.ts (C1):
- :685 is retitled "How? heads with its sheet title"; :697 ['title', 'bigger.q'] becomes ['title', 'bigger.how.h'], looped over o1 to o4; one planted table with How? and no title part reads bigger.q (the fallback of ReportBinding.tsx:646 stays, so a later option binding the link without the title part draws a heading).
- :388-389 are read and stay as they are: they pin the detail key o1-how-steps and its absence from the page, and the plan keeps that key and testID (2.6); the new parts of the open sheet are pinned at :697 (title and heading roles) and at reportPage.behaviour.test.tsx :115-123. Acceptance 5 reads :388-389 as checked, not edited.
- reportLayoutProblems and textProblems (:699 runs them on the bar) also run on the open How? detail tree: this is the 375 px layout check, since no jest run measures a width; the device look at 360 and 375 is acceptance 10.
- T1 totality (:205-222) is the lock that every new part is placed in the closed and open trees; it and the layout checks cover the new glyph and dot nodes.
4.8 Checked and expected green with no edit: report-honest-k2b.logic.test.ts:109 (the first notes part is still the reason part); report-sheet-a11y.ui.test.tsx (the lot size sheet only); report-colours.logic.test.ts (no new class of a token it counts); parity.golden.test.ts (it reads row fields, not page parts). web-landing.logic.test.ts gains 4.1 (f).
- C2's pin route also runs surface-conformance (re-pinned by 4.5), report-colours, report-no-maths, surface-validate, contract-binding, render-smoke and report-page-expiry-floor (scripts/hooks/pin-tests.mjs); all but surface-conformance are expected green with no edit. report-colours counts the shadow-report-card uses of reportPage.ts and ReportPage.tsx (7 in each, :101 and :117), so the dot ring uses none.
- The McFront proof canaries a to d pass in src/tests/surfaces/mcfront-proof.infra.test.ts (fe.15; the station suite runs them; no edit); e and f are the FE-25 and FE-26 db tests, not run here (no dev data run). Nothing is built for them.
- Any other red is a STOP with a dated note, never an edit off the Files line.
4.9 Count pins: each moves once, at C2 (owed 33 to 27, gap rows 128 to 118, the notes and chip counts). The golden counts (36 page, 72 report, 14 props) do not move.

5. Commits, in order. Each message names task-553 and MF-140 and carries Task: task-553, McFrontend-Task: MF-140 and Operator-Ruling lines; the register row is named in words, with no FE-n, M-n, LC-n, R-XX, INV-n or BOOT-1 token. Every commit that stages a src, scripts or mobile path stages the card with one CLI dated note; the Files line is untouched.
- C0 records: prereg-MF-140-1.json and docs/reports/panels/MF-140.json with the card, before any surface path moves. The prereg: rules FE-05, FE-07, FE-18 and FE-43; no by-law moves; every CoA total copied by script from prereg-MF-139-1.json; expected_tests the test files that 4.1 to 4.7 edit (web-landing.logic.test.ts included); expected_other_moves the generated files of section 6; plan_ref PLAN-553-v2.
- C1 phone tests red: the two phone test files of 4.6 and 4.7, docs/reports/red-evidence/MF-140/c1-red.txt and the card. No push between C1 and C2 green; the C1 phone red is run as npm --prefix mobile run test:ci -- --coverage=false --silent followed by the two file paths, the pre-push form, so it writes no coverage; then the phone typecheck. The web red is a refused commit: the web test edits of 4.1 to 4.4 are staged alone on the HEAD texts, the hook's related run refuses, its output is saved, and the edits are unstaged again (lane-guard refuses a direct web run; the mcphone552 form). c1-red.txt holds the HEAD sha, both outputs cut to the failing names, the green-both-ways twins as passing, and a 5 to 10 item checklist drawn from the rules of section 1.
- C2, ONE work commit: the web test edits; page-text.json, report-page.json and the sample fill; ReportPage.tsx, ReportBinding.tsx and reportPage.ts; every regenerated file of section 6; N1, N1b, N2, the rule map and Spec 136; c2-green.txt; the card. Table and drawing code move together because the phone binding throws on an unplaced part.
- Measured stop after C2: node scripts/hooks/check-lane-close.mjs --review-diff task-553, counted in characters. Over the bound of section 8: STOP before the station; a grounder rules (RR-1199 reading).
- The station suite runs on C2 with a clean tree, before any review input. Then one records-only commit with TASK and in-out-single.txt; one separate reviewer; GROUNDER.md saved by save-report and committed before any fix.
- A fix is a new work commit with the card note, then the station again. Saved run output under docs/reports/red-evidence/ counts as a non-test path at the close, so a fix that adds or edits it needs FIX-CHECK.md signed by the reviewer, not by the lane. No path is edited after its confirmation.
- Before the close: grep src/tests, mobile/__tests__ and scripts/tests for task-553 named as an open card (PINNED_OWNERS is the one place today and 4.2 removes it).
- Close: one records-only commit, status BUILT by the CLI. Acceptance 10 stays open at BUILT if the operator has not looked.

6. Regeneration (C2), in the order of Spec 137:211, each writer followed by its --check:
- node scripts/surfaces/_schema/seed-report-v2.mjs --write: report-presentation.json (six new page lines) and report-v2.decl.json (inputs hash only).
- node scripts/analysis/report-schema.mjs --write: docs/reference/maxbld-report-v2-schema.md, the ten gap rows (:61, :63, :65, :79, :81, :83, :103, :108, :136, :140) and the count sentence (:45) only.
- npx tsx scripts/surfaces/report-capture.ts: the 72 report goldens (fingerprint).
- npx tsx scripts/surfaces/report-page-capture.ts: the 36 page goldens, the view of the page props goldens and web_landing.sample.json (2.4).
- The phone golden test with REPORT_PROPS_WRITE=1 (the only writer of the props member; trap 9), then the same without the variable.
- Check only: node_modules/.bin/tsx --tsconfig mobile/tsconfig.json scripts/surfaces/tracked-golden-capture.ts --check (the form its header requires) and emit-mobile-surfaces.mjs --check (no content.json changes).
- node scripts/surfaces/generate-surface-handbook.mjs --write, then --check (no hook runs it).
- No response fixture changes (trap 5): the new parts are content parts and send no value key.

7. Layout (trap 12). Four classes are added (2.7), none changed; no text has a fixed height, a line cap or a font cap, so every new text follows the phone's text size.
- The reused classes are noteRow (reportPage.ts:245), panelNotes (:244) and howSteps (:265): no h-, no line cap, no font cap. The only fixed sizes are the 36 px circle and the 17 px dot of the new classes, never on a step text; the Fit check of 4.6 stays the font-cap pin.
- RR-1198 item 3 (cut text at 200 percent accepted; no more lines) and RR-1200 (Large text handling 1, Follow fully) govern large text: no cap, no fixed text height, cut text accepted; the longer best-fit note is item 2 of the same ruling, not a reflow.
- Phone at 360 and 375: the sheet is the existing bottom sheet. Each step is a row of the circle (with its glyph and dot), a gap and the text (flex-1, 14 px on 20); the circle and gap take 48 px, so the longest step (69 characters) wraps to two or three lines and the row grows. The note is one line. The bar heading "Building bigger" (15 characters, 17 px) is one line. The best-fit note (94 characters) wraps to three or four lines in the notes list.
- Tablet: the phone column stays capped at 430 px and centred (mobile/src/constants/reportPage.ts:66), as today; the RR-1185 tablet rule is owed elsewhere (task-552 owed row ii).
- Web: the How? dialog keeps max-w-[430px] (ReportPage.tsx:126); the list is the steps list (the circle, then the text, 14 px on 20). Admin and PDF draw the same body inline.
- Estimated from character counts and the class table, not measured on a device; the look is acceptance 10.

8. Size of the review diff (goldens and props exempt), estimated by file with the repo's DIFF_ARGS and the line lengths at 5279c2dfa (not re-measured):
- tests about 39,500; records about 26,000; the landing sample about 11,000; ReportPage.tsx and ReportBinding.tsx about 17,500; reportPage.ts about 1,200; Spec 135 about 31,000 (the new row and line 17 whole for N1b); the md about 11,200; Spec 126 about 4,500; Spec 136 and the rule map about 4,200; page-text, presentation and decl about 3,600; report-page.json about 9,000.
- Total about 159,000 (range 142,000 to 185,000), the figures of GROUNDER-PLAN.md RULING 1. The bound is Spec 137 7.1 (about 80,000 characters per part, two parts at most, so about 160,000); no ruling names task-553 (RR-1194 names task-552 only). The middle of the estimate is inside it by about 1,000; the top of the range is not. The output review is the single form (check-lane-close.mjs:583), with no tool size check, so the stop is the measured one of section 5. Over 160,000: STOP, a grounder rules a raise with --max-chars N --ruling RR-NNNN, ceiling 200,000 (RR-0716; the RR-1199 reading).
- If the measured total is over the bound, the recommended remedy the grounder rules on is to cut c2-green.txt to the summary lines.

9. Carried, moved and not built
- Carried: task-132's re-tags (its plan 2.4; Spec 126 :1254); the card's 2026-12-18 note (RR-1198); task-552 section 9, which names this card for the sheet and the sentence.
- Not built here: the Can you build bigger? answer parts (task-262, task-276); a How? link on Options 5 to 8 (the page table has none there today and this card adds none; owed row iv); the floor-area sentence (RR-1185, nowhere); the size-sheet Confidence rows (R+15.C, NO TASK); the dash (it stays as it is).
- Owed rows (i) to (iv), placed by the orchestrator on an existing card before this card closes (RR-1018):
  (i) the two residuals of 2.7 (the phone dot reads '1.' and the glyph ends are square; dot-free marker refs need the F02 content file and round ends need bindings.json, both off this card's Files line);
  (ii) the mock's sheet bar on the web (the option name above the title and "Back to the report"): the web Detail dialog has no bar today;
  (iii) the lawyer check of the steps (task-15), before launch;
  (iv) the How? link and the Building bigger sheet on Options 5 to 8 (the page table has none, the page texts are common keys).

Known traps block:
1: not applicable, no count is moved by two commits: C1 commits phone tests only and every count pin moves once, at C2 (section 4.9).
2: applies, section 6 and the Files line: presentation and decl by seed-report-v2, the md by report-schema, the goldens by the two captures, the props member by the props writer, the sample by report-page-capture, Spec 136 by generate-surface-handbook.
3: applies, section 5: messages carry no FE-n, M-n, LC-n, R-XX, INV-n or BOOT-1 token and name the register row in words.
4: applies, section 0: head 4d1682eb1, no cited file moved since the cites were read; live lanes re-checked at launch.
5: applies, sections 2.4 and 6: no value key is added so no response fixture moves; every page golden is rewritten and the one landing fill is removed.
6: not applicable, the only new files are the prereg, the panel record and the red evidence, none under a chk3 component glob.
7: applies, section 4: every pin found by grep at 5279c2dfa is re-pinned old and new; any other red is a STOP.
8: applies, section 2.3: sheet_o1 and sheet_o2 read the option's shown_as from the stored permitted row at response time.
9: applies, section 6: the props writer (REPORT_PROPS_WRITE=1) writes the props member of the page props goldens.
10: applies, the Files line is written once, in the Description; this plan refers to it.
11: applies, section 5: reviewer and grounder files are written once with save-report and committed before any fix; the card status moves once, at close.
12: applies, section 7.
13: applies, sections 2.2 and 2.3: the pending placeholder on the steps is removed and no placeholder copy is added; a not-evaluated option shows no best-fit note; the texts are sourced to the mock lines quoted below.
14: applies, section 9.

Failure-path block:
null: not applicable, the six texts are fixed page texts with no value, so no null can reach them; null figures elsewhere keep the dash as today.
link expired: not applicable, the card adds no signed link, picture or expiry; a cached link that lapses later is the same untouched case.
request fails: not applicable, the card adds no request; the texts are compiled into the presentation file the page already reads.
row absent: applies, section 2.3: with no stored permitted row the option is not evaluated, sheet_oN is false and the best-fit note is not shown; the How? sheet is fixed text and is the same.
user not entitled: not applicable, the entitlement gate runs before any page is built and the card adds no route or gate.
Reduce Motion: not applicable, the card adds no motion; the sheet opens through the existing dialog and bottom sheet, unchanged.
read error: not applicable, the texts need no read of their own; a failed report read keeps its own screen, which this card does not change.

Ruling: RR-1192 "1 yes 2 yes 3 yes"
Ruling: RR-1192 "3. May the Options 1 and 2 wording rows move off task-132 to a later card?"
Ruling: RR-1195 "yes."
Ruling: RR-1195 "Options 3 and 4 have the same sheet."
Ruling: RR-1198 "2. Obvioulsy - the best fit? See mock and everything we have been working on."
Ruling: RR-1185 "drop the floor-area sentence and keep the next sentence"
Ruling: RR-1185 "large text follows the phone's setting with no cap on the main figures"
Ruling: RR-0960 "the build is of the actual mock"
Ruling: RR-1070 "1 yes - only teh most recent approved."
Ruling: RR-1070 "candidate 5 of 2026-12-08"
Ruling: RR-1199 "why do you keep stopping for this stuff?"
Mock: ~/Buildo-scratch/lanes-20261208/report-draft-v4-c3/B-draft-v4-candidate-5.html "Building bigger</h2>"
Mock: ~/Buildo-scratch/lanes-20261208/report-draft-v4-c3/B-draft-v4-candidate-5.html "You apply to the City's Committee of Adjustment for a minor variance."
Mock: ~/Buildo-scratch/lanes-20261208/report-draft-v4-c3/B-draft-v4-candidate-5.html "Neighbours are notified and can comment at a public hearing."
Mock: ~/Buildo-scratch/lanes-20261208/report-draft-v4-c3/B-draft-v4-candidate-5.html "The Committee decides. Its decision can be appealed."
Mock: ~/Buildo-scratch/lanes-20261208/report-draft-v4-c3/B-draft-v4-candidate-5.html "Approval is not guaranteed."
Mock: ~/Buildo-scratch/lanes-20261208/report-draft-v4-c3/B-draft-v4-candidate-5.html "The drawings on the card show the house that best fits this lot, not the most the rules allow."

Database: adds no table, the work changes page texts, page table parts, two drawing files, generated copies, tests and spec records, with no migration and no stored row.
Ids claimed: MF-140

Readers of the Files line that the work does not change:
- mobile/app/(app)/parcel-tool/[parcelId].tsx: not changed, it mounts the report through the binding's exports, whose names and types stay.
- mobile/src/components/surfaces/BuildAnimation.tsx: not changed, it reads class names of reportPage.ts by key; four keys are added and none is changed or removed.
- mobile/src/components/surfaces/ReportPageHost.tsx: not changed, it draws the detail and bar trees as the binding returns them and keys on no role.
- mobile/src/components/surfaces/SearchBinding.tsx: not changed, it reads class names of reportPage.ts by key; four keys are added and none is changed or removed.
- mobile/src/hooks/useTrackedLots.ts: not changed, it imports a type and a helper of the binding that this card leaves as they are.
- scripts/analysis/gates/rule-map.mjs: not changed, it names the rule map and Spec 136 paths for the shared write and check shell; the generator is run, not edited.
- scripts/analysis/mcbylaws/mcbylaws-queue-check.mjs: not changed, it checks queue rows and register rows by form; the new row has the six cells of every row.
- scripts/analysis/report-schema.mjs: not changed, the writer of the schema page is run with --write and --check, not edited.
- scripts/surfaces/emit-mobile-surfaces.mjs: not changed, it reads only states.lifecycle of the presentation; its --check passes with no write.
- scripts/surfaces/generate-surface-handbook.mjs: not changed, the handbook writer is run with --write and --check; the new row meets its parse rules.
- scripts/surfaces/report-capture.ts: not changed, the writer of the report goldens is run, not edited.
- scripts/surfaces/report-page-capture.ts: not changed, the writer of the page goldens and the landing sample is run, not edited; only the sample's fill is edited.
- scripts/violations/generate-surface-registry.mjs: not changed, it prints the Spec 126 path in its SPEC LINK lines and reads none of the notes.
- src/app/admin/placements-preview/page.tsx: not changed, it imports core.ts, which this card does not edit.
- src/app/admin/report-preview/goldens.ts: not changed, it imports the goldens by path; their content moves by the capture writers.
- src/app/admin/report-preview/page.tsx: not changed, it mounts ReportPage with the same props; the sheet body is drawn inside it.
- src/components/report/ReportView.tsx: not changed, it reads the loading and lifecycle texts of the presentation, none of the six new keys.
- src/components/surfaces/web/LandingSampleAnimation.tsx: not changed, it imports core.ts types only, and core.ts is not edited.
- src/components/surfaces/web/StaticBinding.tsx: not changed, it mounts ReportPage for the landing sample with the same props.
- src/components/surfaces/web/sampleScene.ts: not changed, it imports core.ts types only, and core.ts is not edited.
- src/lib/parcels/lookup-flow.ts: not changed, it imports core.ts, which this card does not edit; no response key is added.
- src/lib/parcels/lot-size-entry.ts: not changed, it reads the lot size sheet texts of the presentation by key, none of the six new keys.
- src/lib/parcels/lot-view-rule.ts: not changed, it reads the lot view flags of the page table, which this card does not touch.
- src/lib/parcels/report-page.ts: not changed, it builds the page through core.ts with the same inputs; content parts need no value.
- src/lib/placements/contract.ts: not changed, it reads only the ad placements of the presentation; no ad section moves.
- src/lib/placements/preview.ts: not changed, it imports two report goldens for the ad preview; their content moves by the capture writer.
- src/lib/report-projection/pictures.ts: not changed, it reads the picture parts of the page table, which this card does not touch.
- src/lib/report-projection/project.ts: not changed, it binds only field parts and sets the existing sheet flags; content parts are not bindings.
- src/lib/surfaces/maxbld-landing.ts: not changed, it serves the landing sample by path and reads its illustrative bigger and nearby values, which stay.
- src/lib/surfaces/report/data.ts: not changed, it loads the declaration, presentation and page table by path; their content is pinned by the page tests.
- mobile/__tests__/: not changed, except the two phone tests on the Files line; the other phone tests and fixtures read content, goldens and props by path or key and pin none of the moved texts or counts (grep of section 4).
- src/tests/: not changed, except the tests and the two golden folders on the Files line; the other tests read the table, texts, goldens, register or handbook by path or key and pin none of the moved texts or counts (grep of section 4); any red is a STOP under trap 7.

Plan review round 1: 38 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-553/GROUNDER-PLAN.md; triage docs/reports/reviews/task-553/TRIAGE-PLAN.md
plan-compliance-inc-1#1 MED folded Drawn as candidate 5
plan-compliance-mobile-90#1 MED folded read with RR-1070 (c
plan-compliance-mobile-90#2 MED folded three glyph helpers
plan-compliance-ms-1#1 MED folded the web sheet withou
plan-compliance-ms-1#2 MED folded RR-1070, operator, v
plan-compliance-plan-protocol#1 MED folded a 36 px round amber-
plan-engineering-eng-all#1 MED folded Boundary (Engineerin
plan-ux#1 MED folded the step icons, the
integration#1 MED folded so only Option 2 gai
reality-check#1 MED folded Options 1 and 5 to 7
reality-check#2 MED folded RR-1070 (:5722-5725)
reality-check#3 MED folded No new component kin
regression#1 MED folded fillOf (report-page-
regression#2 MED folded flags.sheet_o1 and f
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-18 (orchestrator; RR-1198, operator verbatim: "2. Obvioulsy - the best fit? See mock and everything we have been working on."): yes, the Options 1 and 2 size sheets show the best-fit sentence. The acceptance item added today is in the words the card's grounder gave for a yes. The Description's paragraph "What it does not build" and acceptance item 2 are read under this ruling: the sentence IS built, the two note-1 owed entries are removed and not rewritten as NO TASK. The floor-area sentence is still built nowhere (RR-1185).

2026-12-20 taken on the board at lane launch (lane mcreport553, worktree /Users/brettpreston_macmini/Buildo-wt-mcreport553, branch wf2/mcreport553), RR-0240

2026-12-20 session 1 (lane mcreport553): launched on plan PLAN-553-v2; commit 0 registers prereg-MF-140-1 (round 280, claimed in ~/Buildo-scratch/ids/round-280 by the orchestrator) and the panel record MF-140.json, with the launch review context docs/reports/reviews/task-553/context-r3.md; no surface path moves; no database touched.

2026-12-20 C1 (lane mcreport553): the phone tests of plan 4.6 and 4.7 committed red, with docs/reports/red-evidence/MF-140/c1-red.txt (phone run on the held tree; the web red is the refused commit attempt of the plan 4.1 to 4.4 edits, unstaged again until C2). Deviations recorded (test re-pins the plan's grep missed, the same cause, each with its prior pin in a dated comment): reportPage.behaviour.test.tsx :98 and :101 'See details|21' and 'Hide details|21' become 22 (the o1 sheet gains the best-fit note); report-page.logic.test.ts :1173 notesOf(o2)[0] NARROW becomes [BEST_FIT, NARROW] and :1176 FIXED becomes [BEST_FIT, ...FIXED] (a shown option leads with the best-fit note).

2026-12-20 C2 (lane mcreport553): the six page texts, the page table (five sheet parts on Options 1 to 4, the best-fit note on Options 1 and 2, the six owed entries removed), the landing fill removed, the web and phone sheet body, every regenerated file, the Spec 135 row FE-70 with the id line at FE-71, the Spec 126 note, the rule map and Spec 136, the web tests held since C1, docs/reports/red-evidence/MF-140/c2-green.txt. Deviation recorded: the phone takes five classes, not four (stepRow, stepCircle, stepDot, stepDotText and stepText): NativeWind has no child selector, so the 8 px text offset of plan 2.7 is a class of the step text; none is a new token. The projection pin of plan 4.1 (d) built all four cases (shown, implausible lot, no engine rows, hidden option), so no case is dropped. The schema count is the plan's expected figure (75 gaps, 118 rows).

2026-12-20 STOP before C2 lands (lane mcreport553; plan 4.8 'Any other red is a STOP with a dated note'): the C2 pre-commit related run refused the commit with two reds the plan did not name. (1) src/tests/surfaces/report-page.ui.test.tsx:562, the task-522 chip pin ['21', '22'] reads ['22', '23'] (the best-fit note adds one note on o1 and o2, the cause of the planned re-pins). (2) src/tests/surfaces/web-landing.logic.test.ts:142-143, the MF-76 F12 sample claims lock bans the word guaranteed, and the ruled mock note 'Approval is not guaranteed.' (RR-1192 item 3, RR-1195, draft v4 candidate 5 :1841) now reaches the landing sample on all eight options. Both files are on the Files line. Held for a grounder ruling; C2 is staged, not committed.

2026-12-20 ruling Sonnet-Route-553-C2 (plan 4.8 STOP): report-page.ui.test.tsx:562 re-pinned ['21','22'] to ['22','23'], a missed pin of plan 4.2/4.4 (trap 7), same cause as the 4.2 re-pins (best-fit note on o1 and o2); prior pin in a dated comment in the file. A grep of src/tests and mobile/__tests__ for other '21', '22', '23' and Notes (4)/(5) pins on Options 1 and 2 found none left.

2026-12-20 ruling Sonnet-Route-553-C2 (plan 4.8 STOP): web-landing.logic.test.ts F12 (:142-143) exempts the exact ruled note 'Approval is not guaranteed.' (RR-1192 item 3, RR-1195, Spec 126 EI-D7 item 13), as LEGAL is exempt in claimsProblems; planted twins 'Approval is guaranteed.', the note with extra words, and 'Guaranteed approval.' still fail. The lock was a plan-level lane rule (aad56b804), no RR orders it; the report page has no claims check. The task-15 lawyer check of the How? steps stays before launch (Spec 126 11b.7 item 11). Twin red by a mutation run and the sample red: docs/reports/red-evidence/MF-140/c2-twins.txt.

2026-12-20 ruling Sonnet-Route-553-C2 (Point 4; plan 4.8 STOP): the station (144064841) failed src/tests/report-roof-pair.logic.test.ts:162-182, task-132's digest of the o1, o2, o5, o6 and o7 parts of report-page.json, two cases (the pin and the planted-twin case, which compares to the pin). The only changes in those sections are this card's ruled parts (plan 2.2 and 2.3: five sheet parts and the best-fit note on o1 and o2); o5, o6 and o7 untouched (git diff 35126f89a 144064841). The file was off the Files line; the plan's readers list named it only as an importer of core.ts, and the folder line 'src/tests/: not changed' missed it (trap 7). Added to the Files line as a test-only path by the form of the task-485 decision of 2026-12-10 (29b5ba5cb; basis RR-0570); re-pinned with the prior pin 7fac95954259 in a dated comment.

2026-12-20 task-553 review size: measured 172,529 characters (review-diff, single form, at 73166b48d), ruled up to 200,000 by grounder Sonnet-Route-553-C2 on the RR-1199 reading (a size overrun on a reviewed plan is ruled by a grounder), ceiling RR-0716, RR-0968 expand-first, this card's one size ruling (RR-0702); the plan's one lever (c2-green.txt cut to summary lines) was already used; orchestrator to log the raise. STATION PASS on 73166b48d came first; the three is-it-current checks pass.

2026-12-20 output review round 1 (lane mcreport553): the separate reviewer's file (Sonnet-Review-553, single form, Reviewed 3d8bb7f9d) saved unedited by save-report as docs/reports/lanes/2026-12-20/mcreport553/GROUNDER.md: 0 findings, 4 dropped after verifying, 0 CONFLICT; no fix is owed.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
task-553 (MF-140), lane mcreport553, the Building bigger sheet on Options 1 to 4 (the title, three numbered steps with their icons and the note) and the best-fit note on the Options 1 and 2 size sheets, web and phone, built on PLAN-553-v2. Commits: C0 7df8a7798 (prereg-MF-140-1, round 280, and the panel record); C1 35126f89a (phone tests red by a run: 9 failed of 138; web edits red by a refused attempt: 17 failed of 386; c1-red.txt); C2 144064841 (six page texts, the page table parts and owed entries, the landing fill, the web and phone sheet body, every regenerated file, Spec 135 FE-70, Spec 126 note, Spec 136; pre-commit related run 22 files and 777 tests green; the route ruling Sonnet-Route-553-C2 points 1 and 2, c2-twins.txt); C2 follow-up 73166b48d (the task-132 digest pin re-pinned, its path added to the Files line, Point 4; c2-digest.txt); review inputs 3d8bb7f9d (in-out-single.txt, 172529 characters, within the 200,000 ruled for task-553 on the RR-1199 reading (RR-0716 ceiling)); grounder file 8e9eeb549. STATION PASS on 73166b48d (STATION.pass). Every writer's --check passes; the whole phone suite green (85 suites, 1548 tests). Acceptance 10 (the operator's look at the How? sheet) stays open at BUILT.

Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/lanes/2026-12-20/mcreport553/GROUNDER.md; triage none (no CONFIRMED or CONFLICT id; check-lane-close --outcomes: checked 0 ids (single form))
<!-- SECTION:FINAL_SUMMARY:END -->
