---
id: TASK-522
title: 'The Options 1 and 2 size sheet: lot rows, version line, notes and counts'
status: LATER
assignee: []
created_date: '2026-12-07T18:32:00Z'
updated_date: '2026-12-07T20:45:00Z'
labels:
  - LANE-REPORT
  - McFrontend
milestone: m-3
dependencies:
  - TASK-518
priority: high
type: build
ordinal: 1012
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Card S (MF-127), a section card under RR-0864, split out of task-518 by its plan grounder's ruling (Godwit-Rule-P518, docs/reports/reviews/task-518/GROUNDER-PLAN.md note (a); the orchestrator's Reading at ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4621). It carries C2 and C3 of PLAN-518-v2, moved, with the grounder's folds; in this plan they are commits C1 and C2. Parent task-518 runs first. Dead task-127 (GAP.4: version line, disclosure_count, B9.23) joins it with the dead label, in the RR-0863 item 1 form. Its size is ruled: RR-0882 ("one card"), two review parts at the commit lines, stop 200,000.

type: build

What a person sees:
- Options 1 and 2, "Max build size details":
- three new rows first in the sheet, as v3 draws them (B-current.html:1805): Heritage, Ravine protection area and Corner lot (Yes / No / dash). Corner lot reads the dash, not a false No, on a lot the centreline step has not enriched;
- a Buildable width row (front_rear_wall_width_m, both units) after Footprint; it shows the stored scenario value as stored, never clamped, and the dash wherever the option has no stored row. Options 1 and 2 keep their B17 Width rows in From above as well;
- "Front setback" becomes "Front yard", with "(estimated)" after the value. When the value is absent the row shows the dash with no "(estimated)" beside it;
- the foot line "Calculated 11 Nov 2026 · by-law data version 4e7ea5d1" (the lot's by-law results date, Toronto day, and the first 8 of the 64 hex of its table_version, the v3 form);
- a lot with no by-law results row shows the dash.
- Options 1 and 2 notes, a numbered list, in this order:
- the existing not-evaluated reason first, only on a not-evaluated option and only when it has a sentence;
- three fixed notes on a shown option: "The front yard depth is estimated; a survey confirms it.", "The house is worked out as a simple box on the lot.", "Storeys are counted from the height and a minimum ceiling height.";
- Option 2, when it shows a wall width, adds "The front and rear walls are taken at the narrowest width of the lot.";
- on a shown option of a lot with a zoning exception: "This lot is in zoning exception area x604; some of its rules may replace the base rules." (v3 wording, the default pending RR-0742 item 3).
- Counts: the heading reads "Notes (N)" (the notes shown). The tile reads "(N details)" (rows shown plus notes shown). The server counts both from the built parts. The rule is derived from the v3 formula (rows plus notes), not a quoted ruling: on A0175 Option 1 it is 13 rows at head + 4 new rows = 17 rows, and 3 fixed notes + the exception note = 4 notes, so "(21 details)", "Notes (4)". v3 prints 18 on a different row set.
- Options 1 and 2 tiles: "Cost to Build (estimate)".
- Layout:
- 375 px: the new rows are ordinary sheet rows. "(estimated)" stays on the Front yard row and wraps under the number. The version line wraps to two lines. The notes are a numbered list.
- Tablet and wide: the same single column as today.

Scope:
1. The version line on the existing kind bylaw_resolution_lots: one declared field bylaw_version (source bylaw_resolution_lots:table_version); a branch that reads both columns of the same row; the pairing guard dispatched on rule; a dated note on the FE-64 row records the second member and amends its one-rule sentence to two rules.
2. Page-only rows and words over declared fields and content keys; the Corner lot lineage guard; the page schema brief pattern widened for R+15 and B9.14.1.
3. Notes and counts: page texts for the fixed notes; one producer rule for the exception note; the sheet, reason, exception and width flags; a server count through the existing core.ts fill mechanism, widened from the summary to the option sheets, built with array lengths.
4. Each closed gap removes its task-518 tag or owed entry in the same commit, and that commit re-runs node scripts/analysis/report-schema.mjs --write (task-345 R6).

Not in scope:
- Note 1, the floor-area limit sentence (B-current.html:1810). No declared field or catalogue row holds it. Its owed entry stays, rewritten to "NO TASK (no stored field holds the floor-area limit sentence)".
- A stored flag for "(estimated)": none is needed now; when an owner measurement feeds front_setback_used_m (layer3-catalogue.json:232), a later card adds it.
- Footer and lot information (task-518).
- Sides and the By-laws that apply list (task-520).
- The summary rail and the 8 Possibilities sheet (task-521).
- The size-sheet Confidence row (R+15.C, NO TASK, RR-0868).
- Cost values and cost wording (NO TASK; task-214 data).
- Options 3 to 8 (task-132 builds Options 3 and 4).
- The neighbours strip and B16 (task-519).
- Retiring rows: nothing (RR-0868).

Dependencies:
- task-518 (parent, DONE first); through it task-345 and task-503 folded and the push.
- task-503 is BUILT and folded (43b61c2ab); at 5784c2010 it bound none of row.estimated, B9.14.1, row.front_yard or row.buildable_width. Its notes :484 (do not bind them in this card) and :497 (the "(estimated)" part) are superseded by this card. The orchestrator records one dated note on the task-503 card through the backlog CLI (Spec 137 rule 4 form); that note is a record, not a launch condition.
- The size ruling is made: RR-0882 ("one card"), two review parts at the commit lines, stop 200,000.
- Runs before task-520, task-132 (re-planned).
- No dev data run.

Element ids delivered: R+15 (o1, o2), B9.21 (o1, o2), B9.14.1 (o1, o2), B7 cost.sub (o1, o2), B9 size.panel.ver (o1, o2; closes B9.23), B6 size.count (o1, o2), B9 size.panel.notes_h (o1, o2), B9 size.panel.notes (o1, o2). disclosure_count is closed by size.count and notes_h together.

Files: backlog/tasks/task-522 - The-Options-1-and-2-size-sheet-lot-rows-version-line-notes-and-counts.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-127-1.json, docs/reports/panels/MF-127.json, docs/reports/red-evidence/MF-127/, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, scripts/surfaces/_schema/surface-rule-map.json, docs/specs/02-web-admin/136_mcfrontend_handbook.md, scripts/surfaces/_schema/report-page.json, scripts/surfaces/_schema/report-page.schema.json, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/seed-report-v2.mjs, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/_schema/report-presentation.json, src/lib/report-projection/read-stored.ts, src/lib/report-projection/project.ts, src/lib/report-projection/format.ts, src/lib/surfaces/report/core.ts, src/components/report/ReportPage.tsx, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/lib/schemas.ts, scripts/steps/_schema/src-sql-ledger.json, docs/reference/maxbld-report-v2-schema.md, docs/reference/maxbld-report-v2.sample.json, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, docs/specs/00-architecture/00_system_map.md, docs/reports/generated/rule-lists-by-kind.md, src/tests/surfaces/report-footer-date.logic.test.ts, src/tests/surfaces/report-shell-fields.logic.test.ts, src/tests/surfaces/surface-conformance.logic.test.ts, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/report-page.ui.test.tsx, src/tests/surfaces/report-honest-k2b.logic.test.ts, src/tests/surfaces/report-no-maths.logic.test.ts, src/tests/admin-report-preview-live.logic.test.ts, src/tests/customer-report-read.logic.test.ts, src/tests/customer-report-compute.logic.test.ts, src/tests/report-schema.logic.test.ts, src/tests/format.logic.test.ts, mobile/__tests__/reportPage.behaviour.test.tsx, mobile/__tests__/reportScreens.golden.test.ts, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/, mobile/__tests__/fixtures/surfaces/

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md):
- RR-0882 (:4631): "one card". The size ruling for task-522, this card only (Spec 137:209, a size ruling is made once per card; the RR-0803 and RR-0702 form): one card in two review parts cut at the commit lines, stop 200,000.
- RR-0864 (:4589): "If we need multiple cards - let's build it by section - summary, lot information, section 1 etc." The split is the orchestrator's Reading (:4621).
- RR-0867 (:4599) item 3: "scope - yes". Ruled: scope = what v3 draws plus later rulings. v3 draws "4.37 m (estimated)", the version line, the fixed notes and the counts.
- RR-0794 (:4170): draft v3 is the approved design (the fixed notes at B-current.html:1809 and :1845, the version line at :1811).
- RR-0868 (:4601): the rows v3 does not draw are kept and marked not a gap; nothing retired.
- RR-0871 (:4607): Sides and the By-laws list are task-520's.
- RR-0742 (:3845) item 3: not answered ("he asks what it means"); the exception sentence is built in v3 wording as the default, pending it.
- open-questions.md (~/Buildo-scratch/mcfrontend/phase1/) :1087-1088: "Final: cost tile keeps its "Cost to Build (estimate)" label" and "why do we only have 5 notes - all the bylaws that apply should in here?". The second is met by task-520's list.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Options 1 and 2 sheets show Heritage, Ravine protection area, Corner lot and Buildable width; Corner lot shows the dash on a never-enriched lot.
- [ ] #2 Options 1 and 2 show "Front yard … (estimated)" and no "Front setback"; a lot with no value shows the dash alone.
- [ ] #3 Options 1 and 2 sheets end "Calculated <date> · by-law data version <8 hex>".
- [ ] #4 Options 1 and 2 tiles read "Cost to Build (estimate)".
- [ ] #5 Options 1 and 2 show their fixed notes only when shown, the exception note only on an exception lot, the reason note first only on a not-evaluated option, and "Notes (N)" equal to the notes shown.
- [ ] #6 The tile reads "(N details)", equal to the rows shown plus the notes shown.
- [ ] #7 The generated gap table reads 154 rows: 125 gaps, 74 with a task, 51 NO TASK, 6 retirements, 23 not a gap (re-derived at launch).
- [ ] #8 The executable McFront proof canaries a to f pass (mcfront-proof.infra.test.ts; fe.15).
- [ ] #9 The output review ran in two parts at the commit lines within the 200,000 stop of RR-0882.
- [ ] #10 Every named test went red at the parent, then green, and the station suite passed.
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
PLAN-522-v1. It is C2 and C3 of PLAN-518-v2 moved here (Description and sections 2 to 7), with every CONFIRMED and CONFLICT finding of Godwit-Rule-P518 that touches them folded as ruled, and notes (a) to (i) where they apply. It carries the fold check step 1 edits (grounder-foldcheck-step1.txt section (B), PLAN-522-v1 items 1 to 5), the operator's size ruling RR-0882, and the fold check step 1b edits (grounder-foldcheck-step1b.txt section (B), PLAN-522-v1 items 1 to 6).

Commit names (fold check step 1 (B) 522 item 5): this plan's commits are C0, C1, C2, C3. The grounder's ruling calls them C0, C2, C3, C4 (v2's names): its C2 is this plan's C1 (rows, words, version line), its C3 this plan's C2 (notes and counts), its C4 this plan's C3 (the close).

Replaced sentences (stated rule 13):
- Replace "Its second move, exception_note, is in C3; both re-pins are written here (trap 1)." with: C1 re-pins version_line only; C2 re-pins exception_note (mobile-99-p1#1).
- Replace "fill details is the number of its built size.row.label parts plus that notes number" with the array-length form of C2 (regression#1).
- Replace "web_landing.sample.json :1135, :1804, :2916, :3552, :4188, :4824: each "content": "row.front_setback" becomes "row.front_yard" by hand, before the capture." with: no hand edit; those six sites are rendered_tree, rebuilt by the capture (integration#10, error-paths#6).
- Replace "Flags: lot_exception, reason_o1, reason_o2 join report-page.json flags." with the flags of C2 (regression#2, mobile-98#4, note (f); combined flags confirmed by the grounder, Q5).
- Replace "That follows the ruled "count what the sheet shows"." with "derived from the v3 formula (rows plus notes), not a quoted ruling" (reality-check#5, note (e)).
- Replace "The renderers draw size.panel.notes as a list (web: an ol of T parts; phone: one P.text per part)." with the numbering of C2 (surface-136#6, ux#1).
- Replace "RED: a fill on a non-content part fails assertPage." with the same RED plus the assertPage check that makes it true (integration#9).
- Replace section 5 of v2 and its Questions line with section 5 below (note (a)).
- Replace "C4: review records and MF-121.json" with "C3: review records and MF-127.json" (integration#6).
- Fold check step 1 (B) 522 item 1: replace "Board head ad881c00853907880760ebda58c7457a4c318cc7. Files the running task-503 changes (report-page.json, page-text.json, report-presentation.json, report-v2.decl.json, web_landing.sample.json, report-page.logic and ui tests, admin-report-preview-live, customer-report-read) are cited by name and key; their lines are marked "at ad881c008" and re-grepped at launch." and trap 4 with the head form; move the cites ":881 and :1571" to ":894 and :1587", ":504-520" to "O2_SIZE :506, O1_SIZE :522", ":555-559" to ":568", ":336-360" to "from :352", "(13 each at ad881c008)" to "(13 each at 5784c2010)".
- Fold check step 1 (B) 522 item 2: replace "distinct from o2.above.width (B17, report-page.json:1280-1286), which stays in From above (prereg-MF-113-1.json:31)" with the sentence in C1 B9.21.
- Fold check step 1 (B) 522 item 3, as amended by RR-0882: replace "Questions: none for the operator (RR-0839). For the grounder: part 1 (C0 + C2) is guessed at 85,000-110,000 characters and the card at 140,000-185,000, against about 80,000 per part and two parts (Spec 137:209); the per-file figures are in section 5.", the §8 text "No operator decision is open (RR-0839; note (i))." and the §5 closing "(Questions)" with the RR-0882 sentence ("Questions: none for the operator: the size ruling is RR-0882 ("one card"): two review parts at the commit lines, stop 200,000"). The fold check's "PENDING … the plan builds the recommended default … a split answer moves C3 and C4 to a new card" wording is not carried: the operator answered.
- Fold check step 1 (B) 522 item 4: src/tests/surfaces/surface-conformance.logic.test.ts is added to the Files line.
- Fold check step 1b (B) 522 item 1: replace the Dependencies line "- Launch precondition: the task-503 note edit (its :482 and :495 contradict) made through the backlog tool." with "- task-503 is BUILT and folded (43b61c2ab); at 5784c2010 it bound none of row.estimated, B9.14.1, row.front_yard or row.buildable_width. Its notes :484 … are superseded by this card. … that note is a record, not a launch condition."
- Fold check step 1b (B) 522 item 2: replace "- STOP at launch if task-518 is not DONE, or the task-503 note edit is not on the board." with "- STOP at launch if task-518 is not DONE."
- Fold check step 1b (B) 522 item 3: replace "- Precondition (regression#5, note (d)): the orchestrator has edited task-503's note :482 ("do not bind them in this card") against :495 (the o1 and o2 "(estimated)" part) through the backlog tool." with the "Check (regression#5, note (d))" launch step in section 0.
- Fold check step 1b (B) 522 item 4: replace the §7 bullet "- task-503: its card :482 (note 5, "do not bind them in this card") and :495 (the o1 and o2 Front yard "(estimated)" part) contradict; the note edit through the backlog tool is this card's launch precondition, and the launch grep finds what exists so C1 reuses it." with the task-503 bullet in section 7.
- Fold check step 1b (B) 522 item 5: replace trap 14's "task-503 notes :482 and :495" with "task-503 notes :484 and :497".
- Fold check step 1b (B) 522 item 6: replace "task-496 job, task-503 folds, the push" in the §0 Order bullet with "task-496 job, task-503 folded (43b61c2ab), the push".

Known traps: Spec 137 §7.6 sha256:dd765dcdab10

0. Head, order, launch
- Board head 5784c2010; task-503 is folded (43b61c2ab) and its changes are in HEAD; every line cite is re-read at 5784c2010 and re-grepped at launch.
- Order: task-496 job, task-503 folded (43b61c2ab), the push, task-345 folds, task-518 DONE, then task-522 (this card); task-520 after it; task-519, task-521 and task-132 (re-planned) in the orchestrator's lane order.
- STOP at launch if task-518 is not DONE.
- Launch steps, each recorded in the lane report:
- Check (regression#5, note (d)): task-503 is folded; the launch grep below finds none of row.estimated, B9.14.1, row.front_yard or row.buildable_width at 5784c2010. If it finds any at launch, C1 reuses them and does not create them. Notes :484 and :497 of task-503 are superseded by this card.
- Launch grep so C1 reuses what exists: git grep -n -e "row.estimated" -e "B9.14.1" -e "row.front_yard" -- scripts src mobile.
- Re-read O1_SIZE and O2_SIZE (report-page.logic.test.ts, O2_SIZE :506, O1_SIZE :522), test (c) (:568) and the index-based mutation tests after task-503 (integration#4).
- Re-derive E-GAP and TG4 after task-518 and re-stamp the gap Acceptance line (mobile-98#6).
- Re-read Spec 126 §11b.3 (126:971) and §11b.7 (126:1054), as fe.53 asks (Spec 136:190), and record it (surface-136#8).
- Re-count the o1 and o2 size.row.label parts (13 each at 5784c2010) for the A0175 derivation.
- Re-read "Next free id" (Spec 135:17): this card takes no FE id.

1. Rules quoted first (DoD #1)
- Spec 126 §5.0 (126:373): "There is one source, and everything else is emitted from it."
- Spec 126:782: "Adding a source or a member needs a register row and a panel."
- FE-05 (Spec 135:27): no maths in the UI. Both counts are made by the server, with array lengths (report-no-maths.logic.test.ts:28 scans src/lib/surfaces/report and bans PlusToken at :31 and any numeral but 0 and 1 at :39).
- FE-64 (Spec 135:86): "rule binds this source only and this source only that rule".
- fe.41: a part with no data gives no part. This is why the flags exist.
- Spec 78 6.6 rule 5 (project.ts:381): a not-evaluated option shows its stored reason in See details.
- Spec 08 §11.3: both directions.
- Spec 137:209: about 80,000 characters per part, two parts at most; a larger piece is its own card; a size ruling once per card. For this card the size ruling is RR-0882.
- 124a R-IZ (:988).
- Principles served: accurate (Corner lot never a false No; values as stored), single source (one fill mechanism, one version source), observable (version line, counts), understandable (fixed notes, "(estimated)").

2. Changes, per commit

C0: prereg-MF-127-1.json, alone with the card file.

C1, review part 1: Options 1 and 2 rows, words, the version line and the Corner lot guard.
- Version line, both columns (grounder item 2):
- seed-report-v2.mjs declares bylaw_version (source bylaw_resolution_lots:table_version, rule version_line).
- read-stored.ts:
  - PARCEL_SQL (:44-53) gains (SELECT encode(l.table_version,'hex') FROM bylaw_resolution_lots l WHERE l.parcel_id = parcels.id) AS table_version. The column is bytea since migration 295:36. parcel_id is the key of bylaw_resolution_lots (282:56), so it is the same one row as resolved_at.
  - RESOLUTION_SELECTED (:58) becomes ['resolved_at','table_version'].
  - RESOLUTION_COLUMNS (:39) also takes resolved_at whenever a version_line binding exists, so the date is present even if the footer binding ever goes.
  - Why the parcels statement and not the hex table_version STAMP_SQL already reads (:60, bylaw_resolution_lot_stamps, into LotStamp.table_version): readLotFacts is the one read that report-compute.ts also shares (read-stored.ts:186-194), and FE-64 put its column in the same place. The customer sees the version line from bylaw_resolution_lots.table_version; the stamp's table_version stays the admin lineage's (project.ts lineage layer2_table_version). A test asserts the two agree for a lot (regression#9, reality-check#4).
  - Corner lot (note (b); reality-check#1, regression#3): is_corner_lot (:44, read bare; NOT NULL DEFAULT false, migration 174:18) becomes CASE WHEN centreline_dataset_version_when_enriched IS NULL THEN NULL ELSE is_corner_lot END AS is_corner_lot, the is_through_lot form (:47; the K2 comment :40). The existing F7 row and its goldens move: a never-enriched lot reads the dash there too.
- format.ts: VERSION_RULE = 'version_line', and a pure versionLine(resolvedAt, hex, text, dmy) that returns text with {date} = formatDataDate(resolvedAt, dmy) (:97-101) and {version} = the first 8 of hex, or null when either is absent (8 of 64 hex is the v3 form, B-current.html:1811).
- project.ts:
  - the guard (:156) dispatches on rule (regression#4): (kind === 'bylaw_resolution_lots') === (rule is data_date or version_line); data_date only with column resolved_at; version_line only with column table_version;
  - the known-rules line (:159) gains VERSION_RULE;
  - the branch at :388 dispatches on b.rule: data_date as today; version_line fills the page text panel.size.ver through versionLine with formatDateDmyFixed; otherwise no value (the dash). The page text is read once at load with a check that it holds {date} and {version} (the NBR_TEXT check form, :230-231).
- Spec 135: a dated note on the FE-64 row records the second member table_version (Spec 126:782 "a member") and states that it amends "rule binds this source only and this source only that rule" to two rules, data_date and version_line, citing RR-0867 item 3 as a Reading (scope is what v3 draws; v3 draws the line). No new id. binding-sources.json is not edited, so no policy-ledger row and no Operator-Ruling trailer; generate-surface-handbook.mjs rewrites surface-rule-map.json and Spec 136 (surface-136#1).
- docs/reports/panels/MF-127.json: the first panel, in this commit, with the FE-64 member (integration#6).
- o1 and o2 size.panel.ver are bound and their tags removed. B9.23 (the version line) closes here.
- page-text.json, every new C1 key with its text (ms-1#1, step-132#3, ux#2, ux#3): row.front_yard "Front yard", row.buildable_width "Buildable width", row.estimated "(estimated)", tile.cost.sub "(estimate)", panel.size.ver "Calculated {date} · by-law data version {version}" (mirroring footer.data_as_of at :69); row.front_setback (:19) is removed. lot.heritage, lot.ravine and lot.corner exist (:65-67). One dated note.
- o1 and o2 sheet rows (report-page.json, at 5784c2010):
- three lot rows, first in the sheet (v3 order, B-current.html:1805): labels lot.heritage, lot.ravine, lot.corner; values bound to the declared is_heritage_designated, is_in_ravine_protection_area, is_corner_lot (seed-report-v2.mjs:474-476) with rule yes_no; keys o1.row.heritage, o1.row.ravine, o1.row.corner and the o2 twins. The brief of each label and value part is R+15 (integration#1).
- B9.21 after Footprint: label row.buildable_width, value front_rear_wall_width_m (a catalogue scenario value, report-v2.decl.json:398-404, status planned; not a lot column), rule len_ft_m_paren, keys o1.row.buildable_width and o2.row.buildable_width, distinct from o1.above.width (B17, report-page.json:608) and o2.above.width (B17, :1301), which both stay in From above (prereg-MF-113-1.json:31). The value is the stored scenario row's, shown as stored, never clamped; the dash wherever the option has no stored row. Option 1 is not assumed always a dash (layer3-catalogue.json:241 has no roof-form limit) (note (c), reality-check#2).
- B9.14: label row.front_setback (:894 o1, :1587 o2; the only two parts using the key) becomes row.front_yard "Front yard"; then one content part, role size.row.sub, brief B9.14.1, content row.estimated "(estimated)", when yard_<o>. kinds.option gains size.row.sub (not size.row.label, so the count does not take it) (mobile-98#2). The join is by brief only: the sub part is drawn after the value whose brief is its parent (B9.14.1 → B9.14), the ofRow form of ReportPage.tsx:45, in Rows (:60-72) and in the phone P.rows (ReportBinding.tsx:237) (ux#4). This is the form task-132 :435 and :1038 plan; task-522 builds the join in both renderers first.
- "(estimated)" rests on RR-0794 (v3 draws "4.37 m (estimated)") and RR-0867 item 3; front_setback_used_m follows the owner mean, then the neighbour quartile, then the zone default (layer3-catalogue.json:232), so the fixed text is true for every report lot until an owner measurement feeds it; no stored flag exists or is needed now; the owner-measurement case is named for a later card (note (d), reality-check#3).
- B7 cost.sub becomes content tile.cost.sub "(estimate)" (open-questions.md:1087; it shows beside "Not yet available" until the cost run, reality-check#9). The tile already draws label and sub as two elements (ReportPage.tsx:116-118), so no join is built for the tile (mobile-98#3).
- Owed R+15, B9.21 and B9.14.1 (o1, o2) and the cost.sub and ver tags are removed.
- report-page.schema.json:27 (integration#1, note (g); owner confirmed by the grounder, Q4): the brief pattern ^[A-H][0-9]+([.][0-9]+)?$ becomes ^([A-H][0-9]+([.][0-9]+){0,2}|R[+][0-9]+)$, so B9.14.1 and R+15 pass; task-132 is told that task-522 owns the pattern. At launch the pattern is checked against task-345's committed P1 list.
- Every row.front_setback site (grounder item 4; at 5784c2010, re-grepped at launch):
- report-page.json :894 and :1587: content becomes row.front_yard.
- page-text.json:19: removed, row.front_yard added.
- report-presentation.json:299: regenerated by the seed.
- web_landing.sample.json :1135, :1804, :2916, :3552, :4188, :4824 are inside rendered_tree (:377 onward) and are rebuilt by report-page-capture.ts; no hand edit.
- Test grep at this head: no file under src/tests or mobile/__tests__ names row.front_setback except the captured page goldens; violations.test.ts:355 is a different column. The lane re-greps.
- Landing sample, the illustrative block only, by hand (integration#2): common "size.panel.ver" is retargeted to "Calculated 11 Nov 2026 · by-law data version 4e7ea5d1" (the bound part needs a fill, the capture throws on a dash); common "cost.sub" is deleted (the content part carries the same text); common fills are added for the new value rows of o1, o2 and the clones o4 to o7: "size.row.value#R+15" "No" and "size.row.value#B9.21" "19.1 ft (5.81 m)". The landing response_fixture gains the flags yard_o1 and yard_o2 true. The capture rewrites rendered_tree and fingerprint.
- Page golden response fixtures (src/tests/fixtures/report-page/*.json): each gains the new value keys (o1 and o2 row.heritage, row.ravine, row.corner, row.buildable_width, size.ver) and the yard flags by hand (trap 5).
- Same regenerations as task-518 (section 6).

C2, review part 2: notes and counts.
- page-text.json, the fixed notes (grounder item 8; RR-0794, B-current.html:1809, :1845), one dated note:
- panel.note.front_estimated "The front yard depth is estimated; a survey confirms it.";
- panel.note.simple_box "The house is worked out as a simple box on the lot.";
- panel.note.storeys "Storeys are counted from the height and a minimum ceiling height.";
- panel.note.narrowest "The front and rear walls are taken at the narrowest width of the lot." (o2 only);
- panel.note.exception "This lot is in zoning exception area x{number}; some of its rules may replace the base rules.";
- panel.notes_h "Notes ({count})";
- tile.size.count "({count} details)".
- x604 (note (h), regression#8): the x{number} sentence is v3 wording, approved by RR-0794, built as the default pending RR-0742 item 3. A no changes only the page text panel.note.exception and the F13 row form; F13 stays plain digits.
- report-page.json, o1 and o2 notes, each role size.panel.notes, brief B9, in this order (inc-1#2, ux#5): (a) the existing reason value part (permitted, reason_text) first, keeping its key, when reason_<o> (it shows only on a not-evaluated option; report-honest-k2b.logic.test.ts:101-103 pins it first); (b) the three fixed content notes, when sheet_<o>; (c) on o2 the narrowest note, when width_o2; (d) one value part bound to exception_number, rule exception_note, when exception_<o>. v3 orders floor-area, front yard, simple box, storeys, exception (B-current.html:1809); the card's list is a list, not an order.
- Flags (trap 8; regression#2, mobile-98#4, reality-check#6, note (f)), set by project.ts beside the nbr flags (:428-431), each a total function, each in the table's closed flags list:
- sheet_o1, sheet_o2: true only when the option's shown_as is shown (project.ts:360-366);
- reason_o1, reason_o2: true only when the reason sentence is a non-empty string (the :384-385 predicate);
- exception_o1, exception_o2: true only when sheet_<o> and the formatted exception number (exception_number::text, read-stored.ts:50, the F13 value) is non-empty;
- width_o2: true only when sheet_o2 and the producer sent o2.row.buildable_width;
- yard_o1, yard_o2 (built in C1): true only when the producer sent o<o>.row.front.
A not-evaluated option still builds its sheet (project.ts:381): it shows the reason note when worded and no fixed, narrowest or exception note.
- format.ts: EXCEPTION_NOTE_RULE = 'exception_note' and a pure exceptionNote(number, text); the producer fills the page text. The guard: exception_note binds exception_number only; :159 gains it.
- Counts (note (e)):
- size.count (B6) and size.panel.notes_h (B9) become content parts with fill: details and fill: notes;
- core.ts widens the existing fill mechanism (:563-575, summary fill: count, built as a Set size at :570) to option sections: after an option section is built, notes is the list of its built size.panel.notes parts and labels the list of its built size.row.label parts; fill notes is notes.length; fill details is [...labels, ...notes].length, the length of the combined list (the FE-05 form, no PlusToken). Per section, never shared;
- a dash row is counted (its label is built); size.row.sub is not a row; a sentenceless reason is never built (reason_<o> false) and never counted;
- what size.count reads on a not-evaluated option: its rows plus the reason note, e.g. 17 rows and a worded reason give "(18 details)" and "Notes (1)"; no worded reason gives "(17 details)" and "Notes (0)";
- assertPage (core.ts:620) gains the check that a table part with fill is a content part and the fill is count, details or notes (integration#9);
- no field is declared and no flagged rule is bound, so fe05_flagged_rules stays at 15 (report-page.logic.test.ts:64); version_line and exception_note are not in the flagged list, confirmed by git grep -n -e version_line -e exception_note -- scripts/surfaces/_schema/report-page.json returning no fe05_flagged_rules hit (regression#6).
- The renderers draw size.panel.notes as a numbered list (surface-136#6, ux#1): the web replaces one() at ReportPage.tsx:144 with an ol (list-decimal) of T parts, the browser numbering them; the phone replaces P.text at ReportBinding.tsx:235 with one row per note whose marker is `${[...all.slice(0, i), p].length}.`, the array-length form (no plus, no numeral; ReportBinding.tsx:13-14). The count chip is already drawn when not pending on both (ReportPage.tsx:86, :98; ReportBinding.tsx:212-218); the phone UNSHOWN entry (:64) stays for a pending chip.
- The two five-notes owed entries (o1, o2) are rewritten to note 1 only, tagged "NO TASK (no stored field holds the floor-area limit sentence)" (grounder item 7). The B6 and notes_h tags are removed. disclosure_count closes here.
- Landing sample illustrative (integration#2): common "size.count", "size.panel.notes_h" and "size.panel.notes" are deleted (they would overwrite the built count and every note); the landing response_fixture gains sheet_o1, sheet_o2 and width_o2 true. Page golden response fixtures gain the sheet, exception and width flags by hand.
- Same regenerations. MF-127.json updated.

C3: review records and MF-127.json finished, then the two-commit close. The queue row is the orchestrator's.

3. Tests, written first (red at the parent of their commit, then green). Planted parcels rows use makeStoredParcelRow (src/tests/factories.ts:921), passing table_version through its Record part (eng#3).

C1:
- report-footer-date: a new test (not a red re-pin) pins the exact list of bylaw_resolution_lots field names, ['bylaw_version', 'resolved_at']; the :52 test stays (integration#9, regression#4).
- New REDs (project.ts guard): data_date on table_version refused; version_line on resolved_at refused; version_line on parcels refused; a text rule on bylaw_resolution_lots refused.
- format.logic: versionLine gives "Calculated 11 Nov 2026 · by-law data version 4e7ea5d1" from resolved_at and hex "4e7ea5d17e90…"; a 04:30 UTC row (2026-11-12T04:30:00Z) gives the Toronto day 11 Nov 2026; either value null gives null (ms-1#1, reality-check#4).
- customer-report-read: the resolution-columns pin ['resolved_at'] becomes ['resolved_at', 'table_version'] (dated); the 8 hex shown is a prefix of the table_version STAMP_SQL reads for the same planted lot (regression#9).
- customer-report-compute: checked against the shared readLotFacts; re-pinned only if its pin reads the lot columns.
- report-shell-fields (:114-129): PARCEL_SQL holds the corner CASE; RED plant: a bare is_corner_lot is refused; a planted row with null lineage gives the dash on F7 and on the o1 and o2 Corner lot rows (reality-check#1).
- admin-report-preview-live "the page rules … are exactly the rules the page table binds" (:130-139) gains version_line only (mobile-99-p1#1).
- report-page.logic:
- O1_SIZE and O2_SIZE (O2_SIZE :506, O1_SIZE :522) rewritten with the R+15 rows, B9.21 and B9.14 reading row.front_yard; test (c) (:568) rewritten: the version line is bound, B9.16 stays pending until task-520; the index-based mutation tests re-indexed; each with a dated comment (integration#4);
- the o1 and o2 pending sets shrink by name;
- RED: a page-text key row.front_setback that comes back;
- the brief pattern both ways: R+15 and B9.14.1 pass; B9.14.1.2, R15, R+ and I1 fail assertPage (integration#1);
- the o1 and o2 tiles read label tile.cost.label and sub tile.cost.sub ("Cost to Build", "(estimate)") (inc-1#4);
- every bound content key resolves to a non-empty page text; the version line reads the exact string on a planted tree.
- report-page.ui: B9.14.1 is drawn after the B9.14 value on every target; 375 px class cases (the T8 form, from :352) for "(estimated)" and the version line (ms-1#3, eng#6).
- mobile reportPage.behaviour: "(estimated)" is on the Front yard row after the value; the tiles read "Cost to Build" and "(estimate)" (mobile-90#4); a 375 px View case (reportChecked.behaviour.test.tsx:77 form); ReportPageViewSchema.parse keeps role and brief of the new o1 and o2 parts (mobile/src/lib/schemas.ts:406-416 checked unchanged; the join uses brief only) (mobile-90#1, mobile-99-p1#3).
- report-page.ui and the mobile goldens via the captures.
- E-GAP: 168 → 158 rows, gaps 129, with a task 80, NO TASK 49. TG4: 74 → 68 (o1 10 → 7, o2 11 → 8).

C2:
- report-page.logic:
- the fill over the committed o1 and o2 sections: 17 rows; "(21 details)" and "Notes (4)" with an exception number, "Notes (3)" without one (mobile-98#2);
- RED: one extra lot row moves details; one extra note part moves both (mobile-99-p1#2);
- o1 and o2 with different note counts in one build each read their own figure (error-paths#4);
- RED: a fill on a non-content part fails assertPage;
- a fast-check property: on generated option sections, details equals the built label parts plus the built note parts and notes_h equals the note parts (eng#4);
- a not-evaluated option (planted implausible lot, LOT_SIZE_IMPLAUSIBLE) shows the reason note only, and its count reads rows plus that note; an empty reason gives no note part (regression#2, mobile-98#4).
- report-no-maths: a plant of rows + notes in a temp copy of the fill is refused by the walk (regression#1).
- report-honest-k2b: checked green; the reason part stays first and keeps its key (:101-109).
- format.logic: exception_number 604 gives "This lot is in zoning exception area x604; some of its rules may replace the base rules." (mobile-98#5).
- customer-report-read: the flags sheet_o1, sheet_o2, reason_o1, reason_o2, exception_o1, exception_o2, width_o2 and yard_o1, yard_o2 join the response flags pin once, with a dated comment.
- admin-report-preview-live rules pin gains exception_note.
- report-page.ui: size.count is skipped on an expanded layout as TOGGLE_ROLES are (PanelButton returns null when open, ReportPage.tsx:79), with a plant; the pending-chip skip at :43 is replaced; the notes list draws as an ol with as many li as note parts (integration#3); web, phone and pdf draw as many rows as the count says (reality-check#5).
- mobile reportPage.behaviour: the notes show markers "1." to "N." in order (ux#1).
- E-GAP: 158 → 154 rows, gaps 125, with a task 74, NO TASK 51. TG4 stays 68: the two owed entries stay and are rewritten.
- Kept green: canaries a to f; report-no-maths; the FE-05 pin of 15; the MF-106 heart-row word lock (report-page.json, report-page.schema.json and read-stored.ts carry no user key); the --check drift tests; the mobile suite.

4. Data sources (trap 8)
- Version line: the lot's one bylaw_resolution_lots row (resolved_at, table_version). It holds a value after the by-law results step has run for the lot.
- Lot rows: parcels columns; Corner lot holds a value only after the centreline step enriched the lot.
- Buildable width: the option's stored scenario row (parcel_maxbld_scenarios, front_rear_wall_width_m); absent rows give the dash.
- Flags: as listed in C2; exception follows parcels.exception_number; reason follows the producer's own not-evaluated reason; sheet follows shown_as.
- Every value is shown as stored; no cross-field maths on screen.

5. Size (GUESS, not measured; the search quoted: Spec 137:209; RR-0688 item 3; RR-0803; RR-0864 and its Reading at :4621; the ruling RR-0882). Exempt globs (scripts/analysis/rule-lists.json:10-24), not counted: src/tests/fixtures/surfaces/*/*.{mobile,web,admin,pdf}.json; src/tests/fixtures/report-page/*.{mobile,web,admin,pdf}.json; src/tests/fixtures/report-page/props/*.mobile.json; mobile/__tests__/fixtures/surfaces/*.goldens.json; docs/reports/generated/127-surface-*.md; docs/reports/loop-records/**; docs/reports/generated/rule-lists-by-kind.md. Counted although generated: web_landing.sample.json (166,779 at head; not exempt), report-v2.decl.json, report-presentation.json, src-sql-ledger.json, the schema doc and sample, surface-rule-map.json, Spec 136, the system map.
| File | Commit | Characters (GUESS) |
|---|---|---|
| prereg-MF-127-1.json | C0 | 1,000 |
| Spec 135 FE-64 row (2,559, counted twice) and note | C1 | 5,500 |
| surface-rule-map.json, Spec 136 | C1 | 3,000 |
| report-page.json o1, o2 rows, kinds | C1 | 6,000 |
| report-page.schema.json | C1 | 500 |
| page-text.json (keys; $comment 3,796 counted twice) | C1 | 9,500 |
| report-presentation.json, seed, decl | C1 | 3,500 |
| read-stored.ts, project.ts, format.ts | C1 | 6,000 |
| ReportPage.tsx, ReportBinding.tsx (join) | C1 | 4,000 |
| src-sql-ledger.json, schema doc, sample | C1 | 8,500 |
| web_landing.sample.json (o1, o2, clones o4 to o7, illustrative) | C1 | 18,000 |
| tests (report-page.logic 10,000; footer-date, format, preview, customer read and compute, shell-fields, ui, mobile 19,000) | C1 | 29,000 |
| MF-127.json, red evidence | C1 | 3,000 |
| Part 1 (C0 + C1) | | 85,000-110,000 |
| report-page.json notes, flags, fills | C2 | 6,000 |
| page-text.json (keys; $comment counted twice) | C2 | 9,000 |
| core.ts (fill, assertPage), project.ts (flags), format.ts | C2 | 8,500 |
| ReportPage.tsx, ReportBinding.tsx (list) | C2 | 3,500 |
| web_landing.sample.json (notes on six options, illustrative) | C2 | 12,000 |
| schema doc | C2 | 2,000 |
| tests (report-page.logic with property 11,000; no-maths, k2b, format, customer read, preview, ui, mobile 12,000) | C2 | 23,000 |
| MF-127.json | C2, C3 | 1,500 |
| Part 2 (C2 + C3) | | 55,000-75,000 |
| Total | | 140,000-185,000 |
Review parts: part 1 = C0 + C1; part 2 = C2 + C3. On this basis part 1 is over about 80,000 characters and the total may pass 160,000. The size ruling is RR-0882 ("one card"): two review parts at the commit lines, stop 200,000.
Time: GUESS two lane days.

6. Output review and commands
- Per Spec 08 :359, plus a Self-checklist (00_engineering_standards.md:288). Regression Guardian on the project.ts guard change, the corner CASE, the front_setback key removal and the fill widening. The review is run in the two parts above under RR-0882 (stop 200,000).
- Related tests (standards 10.2): npx vitest related src/lib/report-projection/read-stored.ts src/lib/report-projection/project.ts src/lib/report-projection/format.ts src/lib/surfaces/report/core.ts --run (eng#2).
- Generators and PASS lines, as task-518 section 6: seed-report-v2.mjs --write / --check ("seed-report-v2 current …"); report-schema.mjs --write / --check ("report-schema current; …"); src-sql-ledger.mjs --write / --check ("src-sql-ledger: fresh, …"); generate-surface-handbook.mjs --write / --check ("[<tag>] docs/specs/02-web-admin/136_mcfrontend_handbook.md is up to date (N rules)"); npx tsx scripts/surfaces/report-capture.ts / --check ("report-capture checked N goldens; 0 stale"); npx tsx scripts/surfaces/report-page-capture.ts / --check ("page goldens current (N and the landing sample)"); npm run system-map ("✔ Generated docs/specs/00-architecture/00_system_map.md"); rule-lists.mjs page --write / --check ("rule-lists: docs/reports/generated/rule-lists-by-kind.md is current") (plan-protocol#4).

7. Collisions and notes
- task-503 (BUILT, folded 43b61c2ab): its notes :484 ("do not bind them in this card") and :497 (the o1 and o2 Front yard "(estimated)" part) are superseded by this card; it bound neither. The orchestrator records a dated note on its card through the backlog CLI; the launch grep finds what exists so C1 reuses it.
- task-132: task-522 creates row.buildable_width, row.front_yard, row.estimated, the role size.row.sub, the B9.14.1 join and the widened brief pattern first. task-132 :435, :514, :606, :669, :720, :1038 and :1039 drop their creation and reuse them. task-132:134 "as on Option 2" now means bound (version, counts, notes). task-132:179 B9.22 belongs to task-520.
- task-520: runs after this card; B9.16 (Sides) stays pending for it.
- task-521: holds the summary rail and the 8 Possibilities sheet only; the Option 1 and 2 sheet is this card's (mobile-98#1).
- task-127 (GAP.4): closed by this card (dead label, RR-0863 item 1 form): the version line (B9.23 by size.panel.ver), disclosure_count (size.count and notes_h). B1 and B2 are already built and are not gaps; the 23 not-a-gap figure is re-derived at launch (inc-1#3).
- The footer date (G2, FE-64) and the version line stay two fields of one source kind.

8. Switch points: none open. The size ruling is RR-0882 ("one card"): two review parts at the commit lines, stop 200,000. RR-0742 item 3 is built as the default, pending.

Known traps block:
1: applies, section 3: E-GAP and TG4 move in C1 and C2, the preview rules pin moves in C1 (version_line) and C2 (exception_note), customer-read moves in C1 (columns) and C2 (flags); each re-pin is written in its own commit.
2: applies, section 2 regenerations and the Files line: decl and presentation (seed-report-v2.mjs), schema doc and sample (report-schema.mjs), SQL ledger (src-sql-ledger.mjs), rule map and Spec 136 (generate-surface-handbook.mjs), report and page goldens and the landing tree (report-capture.ts, report-page-capture.ts), system map, rule-lists page.
3: applies, section 2: messages name the FE-64 row in words, and an FE id follows its own pattern (cite-parse.mjs:31). Trailers: Task task-522, McFrontend-Task MF-127.
4: applies, section 0: board head 5784c2010; task-503 is folded (43b61c2ab) and its changes are in HEAD; every line cite is re-read at 5784c2010 and re-grepped at launch.
5: applies, C1 and C2: every new value key and flag is added by hand to the page golden response fixtures; the landing illustrative block is hand-edited (ver retargeted, cost.sub, size.count, notes_h and notes deleted, R+15 and B9.21 fills added) and its response_fixture gains the flags; the captures rewrite only rendered_tree and fingerprint.
6: not applicable, no new file under any chk3 component glob; both renderers are edited in place and every test file already exists.
7: applies, section 3: the red tests and pins found by grep are on the Files line: footer-date, shell-fields, conformance, report-page logic and ui, honest-k2b, no-maths, preview, customer read and compute, format, report-schema E-GAP, mobile behaviour and goldens.
8: applies, section 4 and the C2 flag list: each value and flag names its source and when it holds a value.
9: applies, C1 and C2: response fixtures and the landing illustrative block are written by the lane's hand edit; rendered_tree and fingerprint by report-page-capture.ts; the report goldens by report-capture.ts.
10: applies, the Description: the Files line is written once.
11: applies, section 2: prereg in C0; MF-127.json first written in C1, updated in C2 and finished once, last, in C3.
12: applies, the Description layout line: 375 px wraps, a numbered notes list, a single column on tablet and wide; tested in section 3.
13: applies, the Description: null shows the dash (FE-64 form) with no "(estimated)" beside it; absent notes give no part (fe.41); "(estimated)" rests on RR-0794 and RR-0867 item 3; "(estimate)" is from open-questions.md:1087; the x604 sentence is v3 wording pending RR-0742 item 3.
14: applies, Not in scope and section 7: dead task-127 items, task-503 notes :484 and :497, note 1 not built and named, the owner-measurement case for a later card.

Acceptance:
- Options 1 and 2 sheets show Heritage, Ravine protection area, Corner lot and Buildable width; Corner lot shows the dash on a never-enriched lot.
- Options 1 and 2 show "Front yard … (estimated)" and no "Front setback"; a lot with no value shows the dash alone.
- Options 1 and 2 sheets end "Calculated <date> · by-law data version <8 hex>".
- Options 1 and 2 tiles read "Cost to Build (estimate)".
- Options 1 and 2 show their fixed notes only when shown, the exception note only on an exception lot, the reason note first only on a not-evaluated option, and "Notes (N)" equal to the notes shown.
- The tile reads "(N details)", equal to the rows shown plus the notes shown.
- The generated gap table reads 154 rows: 125 gaps, 74 with a task, 51 NO TASK, 6 retirements, 23 not a gap (re-derived at launch).
- The executable McFront proof canaries a to f pass (mcfront-proof.infra.test.ts; fe.15).
- The output review ran in two parts at the commit lines within the 200,000 stop of RR-0882.
- Every named test went red at the parent, then green, and the station suite passed.

Questions: none for the operator: the size ruling is RR-0882 ("one card"): two review parts at the commit lines, stop 200,000.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
DATED NOTE 2026-12-07 (board record by the orchestrator): PLAN-522-v1 posted: commits C2 and C3 of PLAN-518-v2 moved here with the grounder's folds; the size ruling is RR-0882 (operator, verbatim: 'one card'): two review parts at the commit lines, stop 200,000. Not yet reviewed: its own plan review comes next (lenses, three seats, plan grounder). Posted on the operator's word of 2026-12-07 ('Do all these tasks'). This plan carries the retag of the task-345 rows it takes over (not passed to the task-345 lane, whose card may not change after review).
<!-- SECTION:NOTES:END -->
