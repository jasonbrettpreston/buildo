# Review context for task-553 (no plan id) written 2026-12-20 by backlog-brief.mjs (round 3)

## Task
task-553 McReport card: the Building bigger sheet on Options 1 to 4, its title and How? steps (regular path, RR-1192, RR-1195)
status: RUNNING · milestone: m-3 · assignee: @lane-mcreport553 · labels: LANE-REPORT, McFrontend

## Description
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

Files: backlog/tasks/task-553 - McReport-card-the-Building-bigger-sheet-on-Options-1-to-4-its-title-and-How-steps-regular-path-RR-1192-RR-1195.md, .cursor/MCFRONTEND-QUEUE.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-140-1.json, docs/reports/panels/MF-140.json, docs/reports/red-evidence/MF-140/, scripts/surfaces/_schema/report-page.json, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/report-presentation.json, scripts/surfaces/_schema/report-v2.decl.json, docs/reference/maxbld-report-v2-schema.md, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, scripts/surfaces/_schema/surface-rule-map.json, src/lib/surfaces/report/core.ts, src/components/report/ReportPage.tsx, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/constants/reportPage.ts, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/report-page.ui.test.tsx, src/tests/surfaces/web-landing.logic.test.ts, src/tests/surfaces/surface-conformance.logic.test.ts, src/tests/surfaces/report-colours.logic.test.ts, src/tests/report-schema.logic.test.ts, mobile/__tests__/reportPage.behaviour.test.tsx, mobile/__tests__/reportScreens.golden.test.ts, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/

## Acceptance criteria
- #1 Options 1 to 4 each show the Building bigger sheet as candidate 5 draws it: the title "Building bigger" (B13), the three steps in candidate 5 order and the note "Approval is not guaranteed.". Each is a content part bound to a new page-text key, on web and phone, and How? opens the sheet; the title part does not take the role title. A test pins the key-to-text table and the part order per option. It is red on the parent first (output under docs/reports/red-evidence/MF-140/), then green.
- #2 The floor-area sentence is built nowhere (RR-1185). In the page table Options 3 to 8 gain no best-fit note. The best-fit sentence on Options 1 and 2 is item 11.
- #3 report-page.json: the four B13 owed entries and the two note-1 owed entries are removed, and no bigger.how.steps part is left pending on any of Options 1 to 4. No other part, tag or owed entry changes. task-553 leaves PINNED_OWNERS (report-page.logic.test.ts:208); PINNED_NO_TASK_GAPS (:251) does not move; the owed-by-section pin (:310, :313) and the gap sentence, row count and notes-row pin in src/tests/report-schema.logic.test.ts (:326, :328, :336) are re-pinned, each with its prior pin in a dated comment.
- #4 The common bigger.how.steps fill leaves web_landing.sample.json (the fill matches by role, so left in it would overwrite the three steps; the :152 refusal does not apply). Apart from the five sheet parts on each of the eight options, the best-fit note on Option 2 alone (Notes (4) to Notes (5), chip 21 to 22; in the sample Option 1 is not evaluated, so Options 1 and 5 to 7 carry no note) and the three input hashes, the sample is unchanged, and its content is illustrative.
- #5 Phone: the How? detail draws the title, the steps and the note. reportPage.behaviour.test.tsx :115-123 and reportScreens.golden.test.ts :697 are re-pinned to the new parts; reportScreens.golden.test.ts :388-389 are checked, not edited (they pin the detail key only). The new phone texts set no fixed height and no font cap, so they follow the phone's text size setting (RR-1185, the five responsive decisions).
- #6 Every writer's --check passes: seed-report-v2, report-schema, report-capture, report-page-capture, the surface handbook generator, and the phone report golden with its props written. The tracked goldens are checked with node_modules/.bin/tsx --tsconfig mobile/tsconfig.json scripts/surfaces/tracked-golden-capture.ts --check. docs/reference/maxbld-report-v2-schema.md changes only in the ten gap rows of items 3 and 11 and the count sentence.
- #7 Spec records: a new Spec 135 FE row records the Building bigger sheet (its parts, keys and where each is drawn); its Spec 136 line is regenerated with scripts/surfaces/_schema/surface-rule-map.json; Spec 126 gains one dated note (M-246, prior text kept).
- #8 Unchanged: the Can you build bigger? answer parts and their tags (task-262, task-276), btn.how, every option title, the six texts of task-552, the cost-form removals of task-132, and every file off the Files line.
- #9 The station suite passes on the last work commit. The McFrontend gate runs: queue row MF-140, prereg, panel record. The plan review and the output review run as for any regular card.
- #10 The operator looks at the How? sheet on the phone and web report and confirms the wording, the step icons, the number dots and the two residuals (the phone dot reads '1.' and the glyph ends are square), and the web sheet without a bar (owed row ii: no option name above the title and no Back control at the top), or names what differs. If he has not by the close, this item stays open at BUILT, as task-551's item 10 and task-552's item did. The lawyer check (task-15) is separate and does not hold this card.
- #11 Options 1 and 2 show 'The drawings on the card show the house that best fits this lot, not the most the rules allow.' as the first fixed size-sheet note, under the same flag (sheet_o1, sheet_o2); the two note-1 entries are removed and the pins re-pinned; the sentence's key and text are pinned.
- #12 The McFront proof canaries a to d pass in src/tests/surfaces/mcfront-proof.infra.test.ts (fe.15; the station suite runs them; no edit); e and f are the FE-25 and FE-26 db tests, not run here (no dev data run).

## Implementation Plan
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

## Implementation Notes
Dated note 2026-12-18 (orchestrator; RR-1198, operator verbatim: "2. Obvioulsy - the best fit? See mock and everything we have been working on."): yes, the Options 1 and 2 size sheets show the best-fit sentence. The acceptance item added today is in the words the card's grounder gave for a yes. The Description's paragraph "What it does not build" and acceptance item 2 are read under this ruling: the sentence IS built, the two note-1 owed entries are removed and not rewritten as NO TASK. The floor-area sentence is still built nowhere (RR-1185).

2026-12-20 taken on the board at lane launch (lane mcreport553, worktree /Users/brettpreston_macmini/Buildo-wt-mcreport553, branch wf2/mcreport553), RR-0240

## References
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
- RR-0762 task-506 three review parts and Not yet available on Options 4 to 8; task-498 the cut, the wide push check and the fold rules; the count card cut from task-130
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
- RR-0922 the phone draws report pictures with expo-image, added to the closed component list (task-485 Q1); task-522 round 2 in three parts; the down chevron icon
- RR-0923 signed-in customers are shown the report's main pictures through short-lived server-signed links (task-485 Q2); delivery to be best in class
- RR-0989 the six named departures are dropped from task-485; the card matches the most recent mock
- RR-1096 Migration 342: the measured rolled-back write is enough for the storage-sizing line
- RR-0167 Answer ONE-13
- RR-1135 task-550 lands as built; acceptance item 3 (the bottom checklist fully visible) closes as not met; a fit card follows if the phone look shows it still cut off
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
- Dated note 2026-12-09 (M-246, prior text kept; task-534 RECORDS.SWEEP, lane mcrecords534; this direct edit allowed by RR-1008, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5350, operator, verbatim: "yes. the planner can update the milestones"; the problem lines above stay as written): "Customer report returns nothing (page:null until MB-44)" is overtaken: the report shell, task-484, is BUILT (fold 09b43367a). "All-lot headline fill not built (MB-38)" is overtaken: the 2026-11-18 storage ruling computes a lot's numbers on its first open and stores them, with no all-lot fill (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:702-705; McStorage policy v2, backlog/docs/doc-16). "Report declaration generated from the catalogue, not designed (design-fit)" is overtaken: task-345 built the report page table that gives every gap of the approved report its task (fold cf2f16acf). "CoA: no owner, no catalogue rows" is overtaken: task-188 built the CoA catalogue rows (fold be89b3751). RR-1001, asked "5. Move the cost card from the launch milestone into 1·D?", operator, verbatim: "5. y": the cost card, task-277, belongs to 1·D (m-3), not to the launch gate (the card's own milestone field is not changed by this note). RR-1001 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5309), asked "1. Merge into the 12 cards above?", operator, verbatim: "As per teh Questions. yes - but which milestone do they go into and is this updated". The 12 cards are a proposal in ~/Buildo-scratch/lanes-20261209/COVERAGE-MAP-20261209.md, not built and not yet placed in milestones. RR-1005 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5333), operator, verbatim: "Well let's stick with the side view images and then get the picture tuner and use the picture tuner to create them now." RR-1006 (:5338), verbatim: "We need to record this stadnardization policy as well.  This should be held in McFrotnend or McReport as our standard and the Mcokc report should note this as well - so there is no confusion". RR-1007 (:5344), verbatim in part: "We have a number of things for the handbook - standard forms for the costs, main image, side view, top view, blueprints, bylaw variances. We need to ensure the McFront-end handbook reflects the mock report design." The side view is a saved image on every option, and the standard is to be held in the McFrontend handbook; neither is written yet.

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
- RR-0794 the approved report design is draft v3 (names RR-0794) — "obviously the current one" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4171)

## Prior reviews and lane reports
### task-553 (this task)
- docs/reports/reviews/task-553/FINDINGS-PLAN.md
- docs/reports/reviews/task-553/FOLD-CHECK.md
- docs/reports/reviews/task-553/GROUNDER-PLAN-2.md
- docs/reports/reviews/task-553/GROUNDER-PLAN.md
- docs/reports/reviews/task-553/READERS-PLAN.md
- docs/reports/reviews/task-553/TRIAGE-PLAN.md
- docs/reports/reviews/task-553/seat-integration-1.md
- docs/reports/reviews/task-553/seat-reality-check-1.md
- docs/reports/reviews/task-553/seat-regression-1.md
- docs/reports/lanes/2026-12-18/mcreport132/REPORT.md (lane report naming task-553)
### task-132 (dependency)
- docs/reports/reviews/task-132/FINDINGS-PLAN.md
- docs/reports/reviews/task-132/FOLD-CHECK-2.md
- docs/reports/reviews/task-132/FOLD-CHECK.md
- docs/reports/reviews/task-132/GROUNDER-PLAN-2.md
- docs/reports/reviews/task-132/GROUNDER-PLAN-3.md
- docs/reports/reviews/task-132/GROUNDER-PLAN-r1.md
- docs/reports/reviews/task-132/GROUNDER-PLAN.md
- docs/reports/reviews/task-132/READERS-PLAN.md
- docs/reports/reviews/task-132/TRIAGE-PLAN-r1.md
- docs/reports/reviews/task-132/TRIAGE-PLAN.md
- docs/reports/reviews/task-132/seat-integration-1.md
- docs/reports/reviews/task-132/seat-integration-2.md
- docs/reports/reviews/task-132/seat-integration-3.md
- docs/reports/reviews/task-132/seat-reality-check-1.md
- docs/reports/reviews/task-132/seat-reality-check-2.md
- docs/reports/reviews/task-132/seat-reality-check-3.md
- docs/reports/reviews/task-132/seat-regression-1.md
- docs/reports/reviews/task-132/seat-regression-2.md
- docs/reports/reviews/task-132/seat-regression-3.md
- docs/reports/lanes/2026-12-06/mcengine130/REPORT.md (lane report naming task-132)
- docs/reports/lanes/2026-12-06/mcreport503/REPORT.md (lane report naming task-132)
- docs/reports/lanes/2026-12-07/mcreport345/REPORT.md (lane report naming task-132)
- docs/reports/lanes/2026-12-08/mcreport519/REPORT.md (lane report naming task-132)
- docs/reports/lanes/2026-12-09/mcphone510/REPORT.md (lane report naming task-132)
- docs/reports/lanes/2026-12-09/mcphone532/REPORT.md (lane report naming task-132)
- docs/reports/lanes/2026-12-09/mcrecords536/REPORT.md (lane report naming task-132)
- docs/reports/lanes/2026-12-09/mcreport535/REPORT.md (lane report naming task-132)
- docs/reports/lanes/2026-12-11/mcreport520/REPORT.md (lane report naming task-132)
- docs/reports/lanes/2026-12-11/mcreport525/REPORT.md (lane report naming task-132)
- docs/reports/lanes/2026-12-18/mcreport132/REPORT.md (lane report naming task-132)
- docs/reports/lanes/2026-12-19/mcphone552/REPORT.md (lane report naming task-132)

## Dependencies
- task-132 Options 3 and 4 on the report page: the houseplex and the house with a secondary suite, built from the approved draft v3 (joined: task-133, task-210, task-211) · status: BUILT
  final summary: task-132 (MF-119), lane mcreport132, Options 3 and 4 on the report page, built on PLAN-132-v7B. Commits: C0 baa6aee03 (prereg-MF-119-1, round 278, and the panel record); C1a b372fd220 (the roof and title flags from the stored headline word through the catalogue pairing key, one cost form on Options 1 and 2); merge 7893ed99e (the task-553 card); C1b 2c0e9066a (the Option 3 body and name); C2 1882235b7 (the Option 4 body with the Suite Size box; the page tree schema admits SUITE); C3 cfa94a6ec (point A: the legal line before About this lot, the footer legal sentence and Sources line, the amber Report word); review inputs 7e7a7d9f3 (in-out-single.txt, 437620 characters, within the 560,000 of RR-1199); fix 0ae5b0f58 (review#1 to review#3). Each work commit red by a refused commit first; the phone pins of C2 and C3 red by a run on the held parent trees. STATION PASS on 0ae5b0f58 (the first run failed on two spawn timeouts in tests the card does not touch; the unchanged re-run passed). Files-line additions: report-page.schema.json and sampleScene.ts by orchestrator decisions (grounders ALLOW, not rulings) and nine test paths, test-only.

Review round 1: 3 fixed, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/lanes/2026-12-18/mcreport132/GROUNDER.md; triage docs/reports/lanes/2026-12-18/mcreport132/TRIAGE.md
review#3 MED fixed 0ae5b0f
