# Review context for task-522 (no plan id) written 2026-12-08 by backlog-brief.mjs (round 5)

## Task
task-522 The Options 1 and 2 size sheet: lot rows, version line, notes and counts
status: RUNNING · milestone: m-3 · assignee: @lane-mcreport522 · labels: LANE-REPORT, McFrontend

## Description
Card S (MF-127), a section card under RR-0864, split out of task-518 by its plan grounder's ruling (Godwit-Rule-P518, docs/reports/reviews/task-518/GROUNDER-PLAN.md note (a); the orchestrator's Reading at ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4621). It carries C2 and C3 of PLAN-518-v2, moved, with the grounder's folds; in this plan they are commits C1 and C2. Parent task-518 runs first. Dead task-127 (GAP.4: version line, disclosure_count, B9.23) joins it with the dead label, in the RR-0863 item 1 form. Its size is ruled: RR-0882 ("one card"), two review parts at the commit lines, stop 200,000.

type: build

What a person sees:
- Options 1 and 2, "Max build size details":
- three new rows first in the sheet, as v3 draws them (B-current.html:1806): Heritage, Ravine protection area and Corner lot (Yes / No / dash). Corner lot reads the dash, not a false No, on a lot the centreline step has not enriched;
- a Buildable width row (front_rear_wall_width_m, both units) after Footprint; it shows the stored scenario value as stored, never clamped, and the dash wherever the option has no stored row. Options 1 and 2 keep their B17 Width rows in From above as well;
- "Front setback" becomes "Front yard", with "(estimated)" after the value. When the value is absent the row shows the dash with no "(estimated)" beside it;
- the foot line "Calculated 11 Nov 2026 · by-law data version 4e7ea5d1" (the lot's by-law results date, Toronto day, and the first 8 of the 64 hex of its table_version, the v3 form);
- a lot with no by-law results row shows the dash.
- Options 1 and 2 notes, a numbered list, in the v3 order (B-current.html:1810 and :1845; a Reading of RR-0794, not a ruling):
- the existing not-evaluated reason first, only on a not-evaluated option and only when it has a sentence;
- Option 2, when it shows a wall width, adds "The front and rear walls are taken at the narrowest width of the lot." directly after the reason note, before the fixed notes;
- three fixed notes on a shown option: "The front yard depth is estimated; a survey confirms it.", "The house is worked out as a simple box on the lot.", "Storeys are counted from the height and a minimum ceiling height.";
- on a shown option of a lot with a zoning exception: "This lot is in zoning exception area x604; some of its rules may replace the base rules." (v3 wording, the default pending RR-0742 item 3).
- Counts: the heading reads "Notes (N)" (the notes shown). The tile count chip reads the bare number N, as v3 draws it (rows shown plus notes shown). The server counts both from the built parts. The rule is derived from the v3 formula (rows plus notes), not a quoted ruling: on A0175 Option 1 it is 13 rows at head + 4 new rows = 17 rows, and 3 fixed notes + the exception note = 4 notes, so the chip reads 21 and the heading "Notes (4)". v3 prints 18 on a different row set.
- Options 1 and 2 tiles: "Cost to Build (estimate)".
- Layout:
- 375 px: the new rows are ordinary sheet rows. "(estimated)" stays on the Front yard row and wraps under the number. The version line wraps to two lines. The notes are a numbered list.
- Tablet and wide: the same single column as today.

Scope:
1. The version line on the existing kind bylaw_resolution_lots: one declared field bylaw_version (source bylaw_resolution_lots:table_version); a branch that reads both columns of the same row; the pairing guard dispatched on rule; a dated note on the FE-64 row records the second member and amends its one-rule sentence to two rules.
2. Page-only rows and words over declared fields and content keys; the Corner lot lineage guard; the page schema brief pattern widened for R+15 and B9.14.1.
3. Notes and counts: page texts for the fixed notes; one producer rule for the exception note; the sheet, reason, exception, width and yard flags; a server count through the existing core.ts fill mechanism, widened from the summary to the option sheets, built with array lengths.
4. Each closed gap removes its task-518 tag or owed entry in the same commit, and that commit re-runs node scripts/analysis/report-schema.mjs --write (task-345 R6).

Not in scope:
- Note 1, the floor-area limit sentence (B-current.html:1810). No declared field or catalogue row holds it. Its owed entry stays, rewritten to "NO TASK (no stored field holds the floor-area limit sentence)".
- A stored flag for "(estimated)" (a database column or an owner-measurement marker): none is needed now; the page flags yard_o1 and yard_o2 gate the part on the value being present (fe.41) and store nothing; when an owner measurement feeds front_setback_used_m (layer3-catalogue.json:232), a later card adds the stored flag.
- Footer and lot information (task-518) (F7 moves only through the shared Corner lot guard of Scope 2).
- Sides and the By-laws that apply list (task-520).
- The summary rail and the 8 Possibilities sheet (task-521).
- The size-sheet Confidence row (R+15.C, NO TASK, RR-0868).
- Cost values and cost wording (NO TASK; task-214 data).
- Options 3 to 8 (task-132 builds Options 3 and 4).
- The neighbours strip and B16 (task-519).
- Retiring rows: nothing (RR-0868).
- The draft's single-total storeys form (task-503 note :484): still left to the design sweep.

Dependencies:
- task-518 (parent, DONE first); through it task-345 and task-503 folded and the push.
- task-503 is BUILT and folded (43b61c2ab); at 5784c2010 it bound none of row.estimated, B9.14.1, row.front_yard or row.buildable_width. Its note :484 (do not bind them in this card) is superseded for Front yard (estimated) and Buildable width only, and its note :497 (the "(estimated)" part) is superseded by this card. The orchestrator records one dated note on the task-503 card through the backlog CLI (Spec 137 rule 4 form); that note is a record, not a launch condition.
- The size ruling is made: RR-0882 ("one card"), two review parts at the commit lines, stop 200,000.
- Runs before task-520, task-132 (re-planned).
- No dev data run.

Element ids delivered: R+15 (o1, o2), B9.21 (o1, o2), B9.14.1 (o1, o2), B7 cost.sub (o1, o2), B9 size.panel.ver (o1, o2; closes B9.23), B6 size.count (o1, o2), B9 size.panel.notes_h (o1, o2), B9 size.panel.notes (o1, o2). disclosure_count is closed by size.count and notes_h together.

Files: backlog/tasks/task-522 - The-Options-1-and-2-size-sheet-lot-rows-version-line-notes-and-counts.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-127-1.json, docs/reports/panels/MF-127.json, docs/reports/red-evidence/MF-127/, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, scripts/surfaces/_schema/surface-rule-map.json, docs/specs/02-web-admin/136_mcfrontend_handbook.md, scripts/surfaces/_schema/report-page.json, scripts/surfaces/_schema/report-page.schema.json, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/seed-report-v2.mjs, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/_schema/report-presentation.json, src/lib/report-projection/read-stored.ts, src/lib/report-projection/project.ts, src/lib/report-projection/format.ts, src/lib/surfaces/report/core.ts, src/components/report/ReportPage.tsx, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/lib/schemas.ts, mobile/src/constants/reportPage.ts, scripts/steps/_schema/src-sql-ledger.json, docs/reference/maxbld-report-v2-schema.md, docs/reference/maxbld-report-v2.sample.json, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, docs/specs/00-architecture/00_system_map.md, docs/reports/generated/rule-lists-by-kind.md, src/tests/surfaces/report-footer-date.logic.test.ts, src/tests/surfaces/report-shell-fields.logic.test.ts, src/tests/surfaces/surface-conformance.logic.test.ts, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/report-page.ui.test.tsx, src/tests/surfaces/report-honest-k2b.logic.test.ts, src/tests/surfaces/report-no-maths.logic.test.ts, src/tests/admin-report-preview-live.logic.test.ts, src/tests/customer-report-read.logic.test.ts, src/tests/customer-report-compute.logic.test.ts, src/tests/report-schema.logic.test.ts, src/tests/format.logic.test.ts, mobile/__tests__/reportPage.behaviour.test.tsx, mobile/__tests__/reportScreens.golden.test.ts, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/, mobile/__tests__/fixtures/surfaces/, scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json, mobile/src/generated/surfaces/mobile_parcel_detail.json

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md):
- RR-0882 (:4631): "one card". The size ruling for task-522, this card only (Spec 137:209, a size ruling is made once per card; the RR-0803 and RR-0702 form): one card in two review parts cut at the commit lines, stop 200,000.
- RR-0864 (:4589): "If we need multiple cards - let's build it by section - summary, lot information, section 1 etc." The split is the orchestrator's Reading (:4621).
- RR-0867 (:4599) item 3: "scope - yes". Ruled: scope = what v3 draws plus later rulings. v3 draws "4.37 m (estimated)", the version line, the fixed notes and the counts.
- RR-0794 (:4170): draft v3 is the approved design (the fixed notes at B-current.html:1810 and :1845, the version line at :1812).
- RR-0868 (:4601): the rows v3 does not draw are kept and marked not a gap; nothing retired.
- RR-0871 (:4607): Sides and the By-laws list are task-520's.
- RR-0742 (:3845) item 3: not answered ("he asks what it means"); the exception sentence is built in v3 wording as the default, pending it.
- open-questions.md (~/Buildo-scratch/mcfrontend/phase1/) :1087-1088: "Final: cost tile keeps its "Cost to Build (estimate)" label" and "why do we only have 5 notes - all the bylaws that apply should in here?". The second is met by task-520's list.

## Acceptance criteria
- #1 Options 1 and 2 sheets show Heritage, Ravine protection area, Corner lot and Buildable width; Corner lot shows the dash on a never-enriched lot, on the sheet and on F7 (About this lot).
- #2 Options 1 and 2 show "Front yard … (estimated)" and no "Front setback"; a lot with no value shows the dash alone.
- #3 Options 1 and 2 sheets end "Calculated <date> · by-law data version <8 hex>".
- #4 Options 1 and 2 tiles read "Cost to Build (estimate)".
- #5 Options 1 and 2 show their fixed notes only when shown, the exception note only on an exception lot, the reason note first only on a not-evaluated option, and "Notes (N)" equal to the notes shown.
- #6 The tile count chip reads the bare number N, as v3 draws it, equal to the rows shown plus the notes shown.
- #7 The generated gap table reads 154 rows: 125 gaps, 74 with a task, 51 NO TASK, 6 retirements, 23 not a gap (re-derived at launch).
- #8 The executable McFront proof canaries a to d pass in mcfront-proof.infra.test.ts (fe.15); e and f are the FE-25 and FE-26 db tests, not run here (no dev data run).
- #9 The output review ran in two parts at the commit lines within the 200,000 stop of RR-0882.
- #10 Every test this card adds or re-pins went red at the parent, then green; the tests kept green are listed as unchanged; the station suite passed (run by the lane).

## Implementation Plan
PLAN-522-v2: PLAN-522-v1 with plan review round 1 folded. Every CONFIRMED finding of Wagtail-Rule-P522 (docs/reports/reviews/task-522/GROUNDER-PLAN.md: 60 CONFIRMED, 32 REJECTED, 0 CONFLICT) is folded as its fold list F1 to F24 rules; nothing rejected is folded. The size ruling stays RR-0882 ("one card"). The count chip reads the bare number (F7), from RR-0794 and RR-0867 item 3; it is not an operator question (RR-0839).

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

Replaced sentences, plan review round 1 (stated rule 13; Wagtail-Rule-P522 fold list):
- F1: replace "The existing F7 row and its goldens move: a never-enriched lot reads the dash there too." with the F7 sentence in C1 Corner lot; AC #1 gains the F7 dash; the Not in scope line "Footer and lot information (task-518)." gains "(F7 moves only through the shared Corner lot guard of Scope 2)".
- F2: Scope 3 "the sheet, reason, exception and width flags" becomes "the sheet, reason, exception, width and yard flags"; the Not in scope line "A stored flag for "(estimated)"" is rewritten as in ms-1#2; the C2 lines "width_o2: true only when sheet_o2 and the producer sent o2.row.buildable_width;" and "yard_o1, yard_o2 (built in C1): true only when the producer sent o<o>.row.front." become the values-hold forms in C2.
- F3: the section 0 Check and launch grep lines and the section 7 task-503 bullet move to the -F grep and "finds no bound part for any of them (B9.14.1 and B9.21 exist only as owed entries)".
- F4: AC #8 becomes canaries a to d; AC #10 is restated red-first for added or re-pinned tests; the section 3 Kept green line names canaries a to d; section 6 gains the canary run and the station suite.
- F5: the C1 line "E-GAP: 168 → 158 rows, gaps 129, with a task 80, NO TASK 49." and the C2 line "E-GAP: 158 → 154 rows, gaps 125, with a task 74, NO TASK 51." become the pinned-sentence form.
- F6: the Description notes bullets and C2 (a) to (d) are put in the v3 order; the sentence "v3 orders floor-area, front yard, simple box, storeys, exception (B-current.html:1809); the card's list is a list, not an order." is replaced.
- F7: "The tile reads "(N details)"" becomes "The tile count chip reads the bare number N, as v3 draws it" in the Description, AC #6 and C2; tile.size.count "({count} details)" becomes "{count}"; the test strings "(21 details)", "(18 details)" and "(17 details)" become 21, 18 and 17; section 5 quotes the search.
- F8: B-current.html :1805 becomes :1806, :1811 becomes :1812, and ":1809 and :1845" / ":1809, :1845" become ":1810 and :1845" / ":1810, :1845" in the Description, the Rulings block, C1 and C2.
- F9, F16: the C1 and C2 landing sample lines are rewritten (o3 and o8 own fills; sheet_o1 false).
- F10: the C1 and C2 customer-report-read lines and trap 1 are rewritten.
- F14: "the pending-chip skip at :43 is replaced" becomes "the pending-chip skip at :43 stays".
- F15: the C1 B9.14 join sentence names groupRows and the stop clause.
- F17: "no worded reason gives "(17 details)" and "Notes (0)"" is replaced.
- F23: the Dependencies and section 0 task-503 sentences are scoped to Front yard (estimated) and Buildable width for :484.
- F24: the section 0 head bullet, trap 4, "124a R-IZ (:988).", the section 4 Buildable width line and trap 1's TG4 wording are replaced.
The full v1 sentences are listed in the fold report (3) REPLACED.

Known traps: Spec 137 §7.6 sha256:dd765dcdab10

0. Head, order, launch
- Board head: the cites carried from v1 were read at 5784c2010 and the cites v2 adds were read at dfe0e7851; task-503 is folded (43b61c2ab) and its changes are in HEAD; every cite in sections 2 and 3 is a pointer to be re-derived by grep at launch after the task-518 fold; the Replace cite moves apply to the posted text only.
- Order: task-496 job, task-503 folded (43b61c2ab), the push, task-345 folds, task-518 DONE, then task-522 (this card); task-520 after it; task-519, task-521 and task-132 (re-planned) in the orchestrator's lane order.
- STOP at launch if task-518 is not DONE.
- Launch steps, each recorded in the lane report:
- Check (regression#5, note (d)): task-503 is folded; the launch grep below finds no bound part for any of row.estimated, B9.14.1, row.front_yard or row.buildable_width (B9.14.1 and B9.21 exist only as owed entries). C1 reuses a hit only if it is a bound part with a role, and then does not create it. Note :484 of task-503 is superseded for Front yard (estimated) and Buildable width only; note :497 is superseded by this card.
- Launch grep so C1 reuses what exists: git grep -n -w -F -e row.estimated -e B9.14.1 -e B9.21 -e row.front_yard -e row.buildable_width -- scripts src mobile; at the board head it prints six owed entries in report-page.json (brief B9.21 at :123, :183, :261 and B9.14.1 at :129, :189, :267) and the pending-id list at report-page.logic.test.ts:52, and no bound part; C1 reuses a hit only if it is a bound part with a role.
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
- 124a R-IZ (:992): "adds no scope its ruling did not name". The card's DoD #8 cites :988, which is the R-IV row at this head; the orchestrator moves that cite to :992 through the backlog CLI.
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
- Corner lot (note (b); reality-check#1, regression#3): is_corner_lot (:44, read bare; NOT NULL DEFAULT false, migration 174:18) becomes CASE WHEN centreline_dataset_version_when_enriched IS NULL THEN NULL ELSE is_corner_lot END AS is_corner_lot, the is_through_lot form (:47; the K2 comment :40). F7 (Corner lot, About this lot) reads the same PARCEL_SQL column, so it moves with the one K2 guard, the form of F5, F6 and through lot (read-stored.ts :45-47). This is the named consequence of Scope 2 (the Corner lot lineage guard) and AC #1, not task-518 work. The F7 goldens that move are listed in section 3. The orchestrator records a dated note on the task-518 card (a record, not a launch condition). The column is not aliased and the guard is not dropped; the K2 guard on F5 and F6 is the existing rule, so no ruling is needed (F7 resting on K2 is a Reading of the standing form at read-stored.ts :40-47, not a ruling). This ends the earlier deferral of task-484 (:498, :531) and task-489 (:73, :436), which left the read bare as a scope call; the K2 comment at read-stored.ts :40-43 is extended, with a dated note, to name the corner read.
- format.ts: VERSION_RULE = 'version_line', and a pure versionLine(resolvedAt, hex, text, dmy) that returns text with {date} = formatDataDate(resolvedAt, dmy) (:97-101) and {version} = the first 8 of hex, or null when either is absent (8 of 64 hex is the v3 form, B-current.html:1812).
- project.ts:
- the guard (:156) dispatches on rule (regression#4): (kind === 'bylaw_resolution_lots') === (rule is data_date or version_line); data_date only with column resolved_at; version_line only with column table_version;
- the known-rules line (:159) gains VERSION_RULE;
- the branch at :388 dispatches on b.rule: data_date as today; version_line fills the page text panel.size.ver through versionLine with formatDateDmyFixed; otherwise no value (the dash). The page text is read once at load with a check that it holds {date} and {version} (the NBR_TEXT check form, :230-231).
- the flags yard_o1 and yard_o2, set beside the nbr flags: true only when values holds a non-empty o<o>.row.front. A null value sends no key (project.ts:411), so a dash row gives false. Both names join the closed flags list in report-page.json (:9).
- Spec 135: a dated note on the FE-64 row records the second member table_version (Spec 126:782 "a member") and states that it amends "rule binds this source only and this source only that rule" to two rules, data_date and version_line, citing RR-0867 item 3 as a Reading (scope is what v3 draws; v3 draws the line). No new id. binding-sources.json is not edited, so no policy-ledger row and no Operator-Ruling trailer; generate-surface-handbook.mjs rewrites surface-rule-map.json and Spec 136 (surface-136#1).
- docs/reports/panels/MF-127.json: the first panel, in this commit, with the FE-64 member (integration#6).
- o1 and o2 size.panel.ver are bound and their tags removed. B9.23 (the version line) closes here.
- report-page.json $comment: one dated note (prior text kept) supersedes "Sides, Coverage, FSI and the version line stay pending" for the version line, and records the role size.row.sub and the yard flags, citing RR-0867 item 3 and RR-0794 (regression#7).
- page-text.json, every new C1 key with its text (ms-1#1, step-132#3, ux#2, ux#3): row.front_yard "Front yard", row.buildable_width "Buildable width", row.estimated "(estimated)", tile.cost.sub "(estimate)", panel.size.ver "Calculated {date} · by-law data version {version}" (mirroring footer.data_as_of at :69); row.front_setback (:19) is removed. lot.heritage, lot.ravine and lot.corner exist (:65-67). One dated note.
- o1 and o2 sheet rows (report-page.json, at 5784c2010):
- three lot rows, first in the sheet (v3 order, B-current.html:1806): labels lot.heritage, lot.ravine, lot.corner; values bound to the declared is_heritage_designated, is_in_ravine_protection_area, is_corner_lot (seed-report-v2.mjs:474-476) with rule yes_no; keys o1.row.heritage, o1.row.ravine, o1.row.corner and the o2 twins. The brief of each label and value part is R+15 (integration#1).
- B9.21 after Footprint: label row.buildable_width, value front_rear_wall_width_m (a catalogue scenario value, report-v2.decl.json:398-404, status planned; not a lot column), rule len_ft_m_paren, keys o1.row.buildable_width and o2.row.buildable_width, distinct from o1.above.width (B17, report-page.json:608) and o2.above.width (B17, :1301), which both stay in From above (prereg-MF-113-1.json:31). The value is the stored scenario row's, shown as stored, never clamped; the dash wherever the option has no stored row. Option 1 is not assumed always a dash (layer3-catalogue.json:241 has no roof-form limit) (note (c), reality-check#2). Options 1 and 2 read the same stored row (one row per lot and building type, both detached_house); the dash means no stored computed row for the lot (reality-check#4).
- B9.14: label row.front_setback (:894 o1, :1587 o2; the only two parts using the key) becomes row.front_yard "Front yard"; then one content part, role size.row.sub, brief B9.14.1, content row.estimated "(estimated)", when yard_<o>. kinds.option gains size.row.sub (not size.row.label, so the count does not take it) (mobile-98#2). The join is by brief only: the sub part is drawn after the value whose brief is its parent (B9.14.1 → B9.14), the ofRow form of ReportPage.tsx:45, in Rows (:60-72) on the web; on the phone the join reuses groupRows (ReportBinding.tsx:110, the task-484 join of a label with the value parts whose brief is its brief or a sub-id of it), extended to take the size.row.sub role, and adds no second pairing form (ux#4, regression#3). Stop clause, carried from task-132 (:1038): if one value per label cannot be kept in either renderer, STOP. This is the form task-132 :435 and :1038 plan; task-522 builds the join in both renderers first.
- ReportBinding.tsx :249-250, the closed size panel (integration#3, regression#2): the closed branch marks every size.row.sub part beside the label and value roles (mark places only the first part of a role, :123), so done() does not throw on a default phone render.
- mobile/src/constants/reportPage.ts (integration#4): one new L key, L.rowSub, the sub text that wraps under the number on the Front yard row.
- "(estimated)" rests on RR-0794 (v3 draws "4.37 m (estimated)") and RR-0867 item 3; front_setback_used_m follows the owner mean, then the neighbour quartile, then the zone default (layer3-catalogue.json:232), so the fixed text is true for every report lot until an owner measurement feeds it; no stored flag exists or is needed now; the owner-measurement case is named for a later card (note (d), reality-check#3).
- B7 cost.sub becomes content tile.cost.sub "(estimate)" (open-questions.md:1087; it shows beside "Not yet available" until the cost run, reality-check#9). The tile already draws label and sub as two elements (ReportPage.tsx:116-118), so no join is built for the tile (mobile-98#3).
- Owed R+15, B9.21 and B9.14.1 (o1, o2) and the cost.sub and ver tags are removed.
- report-page.schema.json:27 (integration#1, note (g); owner confirmed by the grounder, Q4): the brief pattern ^[A-H][0-9]+([.][0-9]+)?$ becomes ^([A-H][0-9]+([.][0-9]+){0,2}|R[+][0-9]+)$, so B9.14.1 and R+15 pass; task-132 is told that task-522 owns the pattern. At launch the pattern is checked against task-345's committed P1 list. The two-dot form is general on purpose (task-520 builds rows with brief B9.22.n); the RED set stays B9.14.1.2, R15, R+ and I1 failing (mobile-90#4).
- Every row.front_setback site (grounder item 4; at 5784c2010, re-grepped at launch):
- report-page.json :894 and :1587: content becomes row.front_yard.
- page-text.json:19: removed, row.front_yard added.
- report-presentation.json:299: regenerated by the seed.
- web_landing.sample.json :1135, :1804, :2916, :3552, :4188, :4824 are inside rendered_tree (:377 onward) and are rebuilt by report-page-capture.ts; no hand edit.
- Test grep at this head: no file under src/tests or mobile/__tests__ names row.front_setback except the captured page goldens; violations.test.ts:355 is a different column. The lane re-greps.
- Landing sample, the illustrative block only, by hand (integration#2, integration#1): the current common texts of "size.panel.ver" and "cost.sub" are first copied, unchanged, into the own parts of o3 and its clone o8 in illustrative.options (o3 keeps those parts pending until task-132, and a pending part left unfilled throws "parts left pending", report-page-capture.ts:138); then common "size.panel.ver" is retargeted to "Calculated 11 Nov 2026 · by-law data version 4e7ea5d1" (the bound part needs a fill, the capture throws on a dash), and it reaches o1, o2 and the clones o4 to o7 only; common "cost.sub" is deleted (the content part carries the same text); common fills are added for the new value rows of o1, o2 and the clones o4 to o7: "size.row.value#R+15" "No" and "size.row.value#B9.21" "19.1 ft (5.81 m)". The landing response_fixture gains yard_o2 true (it already holds the o2.row.front value, web_landing.sample.json:321) and yard_o1 false (o1 is listed not_evaluated there and holds no o1.row.front), and gains the value o2.row.buildable_width "19.1 ft (5.81 m)" so that width_o2 true in C2 holds under the values-hold rule. The capture rewrites rendered_tree and fingerprint. The check is the existing assertion that applyIllustrative(raw(), ill) does not throw on the committed sample (web-landing.logic.test.ts:423), run in this commit. Deleting a common fill without first copying it to o3 and o8 turns :423 red, so that assertion is the red-then-green proof.
- Page golden response fixtures (src/tests/fixtures/report-page/*.json): each gains the new value keys (o1 and o2 row.heritage, row.ravine, row.corner, row.buildable_width, size.ver) and the yard flags by hand (trap 5).
- Same regenerations as task-518 (section 6).
- node scripts/analysis/report-schema.mjs --write runs in this commit after the tags and owed entries are removed, and --check prints its PASS line "report-schema current; …" (Scope 4, F20).

C2, review part 2: notes and counts.
- page-text.json, the fixed notes (grounder item 8; RR-0794, B-current.html:1810, :1845), one dated note:
- panel.note.front_estimated "The front yard depth is estimated; a survey confirms it.";
- panel.note.simple_box "The house is worked out as a simple box on the lot.";
- panel.note.storeys "Storeys are counted from the height and a minimum ceiling height.";
- panel.note.narrowest "The front and rear walls are taken at the narrowest width of the lot." (o2 only);
- panel.note.exception "This lot is in zoning exception area x{number}; some of its rules may replace the base rules.";
- panel.notes_h "Notes ({count})";
- tile.size.count "{count}" (the bare number, as v3 draws the chip; F7).
- x604 (note (h), regression#8): the x{number} sentence is v3 wording, approved by RR-0794, built as the default pending RR-0742 item 3. A no changes only the page text panel.note.exception and the F13 row form; F13 stays plain digits.
- Text checks (error-paths#3): panel.note.exception is read once at load with a check that it holds {number} (the NBR_TEXT check form, project.ts:230-231); assertPage checks that the page text of every part with a fill holds {count}.
- report-page.json, o1 and o2 notes, each role size.panel.notes, brief B9, in this order (inc-1#2, ux#5): (a) the existing reason value part (permitted, reason_text) first, keeping its key, when reason_<o> (it shows only on a not-evaluated option; report-honest-k2b.logic.test.ts:101-103 pins it first); (b) on o2 the narrowest note, when width_o2; (c) the three fixed content notes, when sheet_<o>; (d) one value part bound to exception_number, rule exception_note, when exception_<o>. This is the v3 order (B-current.html:1810 for Option 1, :1845 for Option 2; the floor-area note is not built): on Option 2 the order is reason, narrowest, front yard, simple box, storeys, exception. The card's order and v3's differ only on Option 2; v3's is built because RR-0794 makes v3 the approved design, a Reading, not a ruling.
- Flags (trap 8; regression#2, mobile-98#4, reality-check#6, note (f)), set by project.ts beside the nbr flags (:428-431), each a total function, each in the table's closed flags list:
- sheet_o1, sheet_o2: true only when the option's shown_as is shown (project.ts:360-366);
- reason_o1, reason_o2: true only when the reason sentence is a non-empty string (the :384-385 predicate);
- exception_o1, exception_o2: true only when sheet_<o> and the formatted exception number (exception_number::text, read-stored.ts:50, the F13 value) is non-empty;
- width_o2: true only when values holds a non-empty o2.row.buildable_width; a null value sends no key (project.ts:411), so a dash row gives false;
- yard_o1, yard_o2 (built in C1): true only when values holds a non-empty o<o>.row.front.
A not-evaluated option still builds its sheet (project.ts:381): it shows the reason note when worded and no fixed, narrowest or exception note. Its rows (regression#8): the new yes_no parcels rows (Heritage, Ravine protection area, Corner lot) are not lot-measure columns (project.ts:379), so they show; the catalogue-sourced rows, Buildable width among them, read the dash; the version line shows.
- format.ts: EXCEPTION_NOTE_RULE = 'exception_note' and a pure exceptionNote(number, text); the producer fills the page text. The guard: exception_note binds exception_number only; :159 gains it.
- Counts (note (e)):
- size.count (B6) and size.panel.notes_h (B9) become content parts with fill: details and fill: notes;
- core.ts widens the existing fill mechanism (:563-575, summary fill: count, built as a Set size at :570) to option sections: after an option section is built, notes is the list of its built size.panel.notes parts and labels the list of its built size.row.label parts; fill notes is notes.length; fill details is [...labels, ...notes].length, the length of the combined list (the FE-05 form, no PlusToken). Per section, never shared;
- a dash row is counted (its label is built); size.row.sub is not a row; a sentenceless reason is never built (reason_<o> false) and never counted;
- what size.count reads on a not-evaluated option: its rows plus the reason note, e.g. 17 rows and a worded reason give the chip 18 and "Notes (1)"; no worded reason builds no size.panel.notes_h part (a fill part with a notes count of 0 is left out by core.ts) and the chip reads 17 (ux#3);
- assertPage (core.ts:620) gains the check that a table part with fill is a content part and the fill is count, details or notes (integration#9);
- no field is declared and no flagged rule is bound, so fe05_flagged_rules stays at 15 (report-page.logic.test.ts:64); version_line and exception_note are not in the flagged list, confirmed by git grep -n -e version_line -e exception_note -- scripts/surfaces/_schema/report-page.json returning no fe05_flagged_rules hit (regression#6).
- The renderers draw size.panel.notes as a numbered list (surface-136#6, ux#1): the web replaces one() at ReportPage.tsx:144 with an ol (list-decimal) of T parts, the browser numbering them; the phone replaces P.text at ReportBinding.tsx:235 with one row per note whose marker is `${[...all.slice(0, i), p].length}.`, the array-length form (no plus, no numeral; ReportBinding.tsx:13-14). The count chip is already drawn when not pending on both (ReportPage.tsx:86, :98; ReportBinding.tsx:212-218); the phone UNSHOWN entry (:64) stays for a pending chip. The phone notes container takes the role list and each note row the role listitem, passed through node props as the header role is (ux#6). Two new L keys in mobile/src/constants/reportPage.ts: L.noteRow (the numbered note row) and L.noteMarker (its marker) (integration#4).
- ReportBinding.tsx :249-250, the closed size panel (integration#3, regression#2): the closed branch marks every size.panel.notes part, not the first only; the notes loop covers the expanded and open paths.
- Spec 135 (surface-136#4): FE-41 and FE-34 each get a dated note (prior text kept): the fill is widened to the option size sheet (the tile count and the Notes heading), citing card Scope 3, RR-0794 and RR-0867 item 3 as a Reading; no new id. The handbook regenerates as in section 6.
- report-page.json $comment: one dated note (prior text kept) records the sheet, reason, exception and width flags and the fill widening to the option sheets, citing RR-0867 item 3 and RR-0794 (regression#7).
- The two five-notes owed entries (o1, o2) are rewritten to note 1 only, tagged "NO TASK (no stored field holds the floor-area limit sentence)" (grounder item 7). The B6 and notes_h tags are removed. disclosure_count closes here.
- Landing sample illustrative (integration#2, integration#1, reality-check#5): the current common texts of "size.count", "size.panel.notes_h" and "size.panel.notes" are copied, unchanged, into the own parts of o3 and o8 (o3 keeps those parts pending until task-132), then deleted from common (they would overwrite the built count and every note); the landing response_fixture sets sheet_o1 false (o1 is listed not_evaluated there), sheet_o2 and width_o2 true, and reason_o1 and exception_o1 as the fixture o1 reason and exception number give them (at this head the fixture holds neither, so both are false). Landing o1 and its clones o4 to o7 then render no note part and no Notes heading (0 notes; F17), re-derived at the capture. The existing web-landing.logic.test.ts:423 assertion that applyIllustrative(raw(), ill) does not throw runs in this commit. Page golden response fixtures gain the sheet, exception and width flags by hand.
- Same regenerations. MF-127.json updated.
- node scripts/analysis/report-schema.mjs --write runs in this commit after the owed entries are rewritten and the tags removed, and --check prints its PASS line "report-schema current; …" (Scope 4, F20).

C3: review records and MF-127.json finished, then the two-commit close. The queue row is the orchestrator's. The orchestrator labels task-127 dead (joined) through the backlog CLI in the RR-0863 item 1 form at the two-commit close, beside the queue row; the lane report records the command and its output (mobile-99-p1#3).

3. Tests, written first (red at the parent of their commit, then green). Planted parcels rows use makeStoredParcelRow (src/tests/factories.ts:921), passing table_version through its Record part (eng#3).

C1:
- report-footer-date: a new test (not a red re-pin) pins the exact list of bylaw_resolution_lots field names, ['bylaw_version', 'resolved_at']; the :52 test stays (integration#9, regression#4).
- New REDs (project.ts guard): data_date on table_version refused; version_line on resolved_at refused; version_line on parcels refused; a text rule on bylaw_resolution_lots refused.
- format.logic: versionLine gives "Calculated 11 Nov 2026 · by-law data version 4e7ea5d1" from resolved_at and hex "4e7ea5d17e90…"; a 04:30 UTC row (2026-11-12T04:30:00Z) gives the Toronto day 11 Nov 2026; either value null gives null (ms-1#1, reality-check#4). A fast-check property: for any 64-hex input the emitted version is its first 8 characters, and a null date or hex gives null (eng#3).
- customer-report-read: the resolution-columns pin ['resolved_at'] becomes ['resolved_at', 'table_version'] (dated); the 8 hex shown is a prefix of the table_version STAMP_SQL reads for the same planted lot (regression#9). EXPECTED_CURRENT and EXPECTED_GATED (whole-object toEqual pins, :158, :189) are re-pinned for the new values (the o1 and o2 lot rows, buildable width, the version line from a planted table_version and resolved_at) and the yard flags, each with a dated comment (integration#2).
- customer-report-compute: checked against the shared readLotFacts; re-pinned only if its pin reads the lot columns.
- report-shell-fields (:114-129): PARCEL_SQL holds the corner CASE; RED plant: a bare is_corner_lot is refused; a planted row with null lineage gives the dash on F7 and on the o1 and o2 Corner lot rows (reality-check#1). The corner CASE joins GUARDED_READS (:115) and the plant loop, paired by name, not by index (regression#5).
- report-honest-k2b (integration#5): a dated re-pin filters byCol (:54) to section lot (as :42 and :49 do) and adds one assertion per option row key (o1.row.heritage, o1.row.ravine, o1.row.corner and the o2 twins).
- surface-conformance: a dated staging comment only; its pin is measured, not moved (integration#8).
- admin-report-preview-live "the page rules … are exactly the rules the page table binds" (:130-139) gains version_line only (mobile-99-p1#1).
- report-page.logic:
- O1_SIZE and O2_SIZE (O2_SIZE :506, O1_SIZE :522) rewritten with the R+15 rows, B9.21 and B9.14 reading row.front_yard; test (c) (:568) rewritten: the version line is bound, B9.16 stays pending until task-520; the index-based mutation tests re-indexed; each with a dated comment (integration#4);
- the o2 label slice pin (:636 at dfe0e7851) is re-pinned by label name (Storeys, Storeys below the main walls, Height, in that order) with a dated comment; the mutation tests at :661 and :664 are named with the re-indexed ones (regression#4);
- the o1 and o2 pending sets shrink by name;
- RED: a page-text key row.front_setback that comes back;
- the brief pattern both ways: R+15 and B9.14.1 pass; B9.14.1.2, R15, R+ and I1 fail assertPage (integration#1);
- the o1 and o2 tiles read label tile.cost.label and sub tile.cost.sub ("Cost to Build", "(estimate)") (inc-1#4);
- every bound content key resolves to a non-empty page text; the version line reads the exact string on a planted tree;
- RED: a planted lot with no front_setback_used_m row shows the dash alone with no "(estimated)" (yard_<o> false); a lot with no stored front_rear_wall_width_m row shows the dash on Buildable width for both options, and a stored 0 shows 0.0 ft (0.00 m), unclamped (mobile-99-p2#3, reality-check#4);
- RED: a lot with no bylaw_resolution_lots row (resolved_at and table_version null) sends no size.ver value, so the o1 and o2 sheets show the dash alone; and Corner lot with null lineage shows the dash on the sheet and on F7 (error-paths#1).
- report-page.ui: B9.14.1 is drawn after the B9.14 value on every target; 375 px class cases (the T8 form, from :352) for "(estimated)" and the version line (ms-1#3, eng#6); the size.panel.ver part is the last part of the o1 and o2 sheet on every target (mobile-99-p2#4); the no-results lot and the null-front-yard lot show the dash alone on web (error-paths#1, mobile-99-p2#3).
- mobile reportPage.behaviour: "(estimated)" is on the Front yard row after the value; the tiles read "Cost to Build" and "(estimate)" (mobile-90#4); a 375 px View case (reportChecked.behaviour.test.tsx:77 form); ReportPageViewSchema.parse keeps role and brief of the new o1 and o2 parts (mobile/src/lib/schemas.ts:406-416 checked, not edited; the join uses brief only) (mobile-90#1, mobile-99-p1#3); a sub part never shifts the k-th label and k-th value pairing of later rows (regression#3); RED: a closed-panel build with a sub part builds without throwing (the golden totality walk T1) (integration#3, regression#2); the no-results lot shows the dash alone on the phone (error-paths#1).
- report-page.ui and the mobile goldens via the captures.
- E-GAP pin sentence: 129 gaps, 80 with a task, 49 NO TASK, 6 task-132 retirements and 23 not a gap, over 158 rows (re-derived at launch; the board head reads 171 rows before task-518 folds). TG4: 74 → 68 (o1 10 → 7, o2 11 → 8).

C2:
- report-page.logic:
- the fill over the committed o1 and o2 sections: 17 rows; the chip 21 and "Notes (4)" with an exception number, "Notes (3)" without one (mobile-98#2);
- RED: one extra lot row moves details; one extra note part moves both (mobile-99-p1#2);
- o1 and o2 with different note counts in one build each read their own figure (error-paths#4);
- RED: a fill on a non-content part fails assertPage;
- a fast-check property: on generated option sections, details equals the built label parts plus the built note parts and notes_h equals the note parts (eng#4);
- a not-evaluated option (planted implausible lot, LOT_SIZE_IMPLAUSIBLE) shows the reason note only, and its count reads rows plus that note; an empty reason gives no note part (regression#2, mobile-98#4); the same plant asserts the row values (the three lot rows shown, Buildable width the dash, the version line shown) and the details figure (regression#8);
- RED: a not-evaluated option with no worded reason builds no size.panel.notes_h part and its chip reads 17 (ux#3);
- RED: a lot with no stored front_rear_wall_width_m row shows no narrowest note on o2 (mobile-99-p2#3);
- RED: a planted panel.note.exception text missing {number} is refused at load, and a planted fill text missing {count} is refused by assertPage (error-paths#3).
- report-no-maths: a plant of rows + notes in a temp copy of the fill is refused by the walk (regression#1).
- report-honest-k2b: checked green; the reason part stays first and keeps its key (:101-109).
- format.logic: exception_number 604 gives "This lot is in zoning exception area x604; some of its rules may replace the base rules." (mobile-98#5).
- customer-report-read: the flags sheet_o1, sheet_o2, reason_o1, reason_o2, exception_o1, exception_o2 and width_o2 and the exception value join EXPECTED_CURRENT and EXPECTED_GATED once, with a dated comment (the yard flags moved in C1) (integration#2).
- admin-report-preview-live rules pin gains exception_note.
- report-page.ui: the pending-chip skip at :43 stays (Option 3 is pending until task-132), and a second skip is added beside it for size.count on an expanded layout (the TOGGLE_ROLES form; PanelButton returns null when open, ReportPage.tsx:79), with a plant; RED: remove the pending skip and the o3 case goes red (regression#1); the notes list draws as an ol with as many li as note parts, in the v3 order (integration#3, reality-check#3); web, phone and pdf draw as many rows as the count says (reality-check#5).
- mobile reportPage.behaviour: the notes show markers "1." to "N." in the v3 order (ux#1, reality-check#3); the notes container carries the role list and each note row the role listitem (ux#6); a closed panel with 4 notes builds without throwing (the golden totality walk T1), and RED: a closed-panel build with two notes (integration#3, regression#2); a not-evaluated option with no worded reason marks no Notes heading (ux#3).
- E-GAP pin sentence: 125 gaps, 74 with a task, 51 NO TASK, 6 task-132 retirements and 23 not a gap, over 154 rows (re-derived at launch). TG4 stays 68: the two owed entries stay and are rewritten.
- Kept green, unchanged: canaries a to d (mcfront-proof.infra.test.ts); customer-report-compute (unless its pin reads the lot columns); report-no-maths and report-honest-k2b on their existing tests (each new plant or re-pin named above goes red first); the FE-05 pin of 15; the MF-106 heart-row word lock (report-page.json, report-page.schema.json and read-stored.ts carry no user key); the --check drift tests; web-landing.logic (:423); the mobile suite.

4. Data sources (trap 8)
- Version line: the lot's one bylaw_resolution_lots row (resolved_at, table_version). It holds a value after the by-law results step has run for the lot.
- Lot rows: parcels columns; Corner lot holds a value only after the centreline step enriched the lot.
- Buildable width: the lot's one stored scenario row for the building type (parcel_maxbld_scenarios, front_rear_wall_width_m); Options 1 and 2 read the same stored row; the dash means no stored computed row for the lot.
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
Search for the count wording (2026-12-07; plan-protocol#7, F7): MORNING-DECISIONS.md and mcfrontend/phase1/open-questions.md hold no ruling for the chip or notes wording; draft v3 B-current.html draws the chip as a bare number. The chip therefore reads the bare number (RR-0794, RR-0867 item 3); words in the chip would be a later card, not a launch condition.
Time: GUESS two lane days.

6. Output review and commands
- Per Spec 08 :359, plus a Self-checklist (00_engineering_standards.md:288). Regression Guardian on the project.ts guard change, the corner CASE, the front_setback key removal and the fill widening. The review is run in the two parts above under RR-0882 (stop 200,000).
- Related tests (standards 10.2): npx vitest related src/lib/report-projection/read-stored.ts src/lib/report-projection/project.ts src/lib/report-projection/format.ts src/lib/surfaces/report/core.ts --run (eng#2).
- Also run, for the phone style constants: npx vitest run src/tests/surfaces/report-colours.logic.test.ts (integration#4).
- Canaries (inc-1#5): npx vitest run src/tests/surfaces/mcfront-proof.infra.test.ts runs canaries a to d (CANARIES, :26); e and f are the FE-25 and FE-26 db tests (OWNED_ELSEWHERE, :27), not run here (no dev data run); its PASS line goes in the lane report.
- Station suite (mobile-98#3, plan-protocol#5): run by the lane on its last work commit before the output review (backlog-lane.mjs practice 4; RR-0751, RR-0839); the PASS line goes in the lane report.
- Standards 10.2 (eng#1): the scripts/ files edited are the report surface single-source declaration and its generated outputs (Spec 126 5.0), not how data enters the database; no migration and no pipeline script is touched.
- Generators and PASS lines, as task-518 section 6: seed-report-v2.mjs --write / --check ("seed-report-v2 current …"); report-schema.mjs --write / --check ("report-schema current; …"); src-sql-ledger.mjs --write / --check ("src-sql-ledger: fresh, …"); generate-surface-handbook.mjs --write / --check ("[<tag>] docs/specs/02-web-admin/136_mcfrontend_handbook.md is up to date (N rules)"); npx tsx scripts/surfaces/report-capture.ts / --check ("report-capture checked N goldens; 0 stale"); npx tsx scripts/surfaces/report-page-capture.ts / --check ("page goldens current (N and the landing sample)"); npm run system-map ("✔ Generated docs/specs/00-architecture/00_system_map.md"); rule-lists.mjs page --write / --check ("rule-lists: docs/reports/generated/rule-lists-by-kind.md is current") (plan-protocol#4).
- Push review (before the operator tty step; plan-protocol#6): C0 to C3 (card, generated files, tests), the full suite and the gates through the real hooks, the trailers Task task-522 and McFrontend-Task MF-127, no new FE id (Next free id FE-66 unchanged), and the operator tty step.

7. Collisions and notes
- task-503 (BUILT, folded 43b61c2ab): its note :484 ("do not bind them in this card") is superseded for Front yard (estimated) and Buildable width only (its single-total storeys form stays with the design sweep), and its note :497 (the o1 and o2 Front yard "(estimated)" part) is superseded by this card; it bound neither. The orchestrator records a dated note on its card through the backlog CLI; the launch grep finds no bound part for any of them (B9.14.1 and B9.21 exist only as owed entries).
- task-132: task-522 creates row.buildable_width, row.front_yard, row.estimated, the role size.row.sub, the B9.14.1 join and the widened brief pattern first. task-132 :435, :514, :606, :669, :720, :1038 and :1039 drop their creation and reuse them. task-132:134 "as on Option 2" now means bound (version, counts, notes). task-132:179 B9.22 belongs to task-520.
- task-520: runs after this card; B9.16 (Sides) stays pending for it.
- core.ts is shared with task-520, task-519 and task-521 (fold order 522 then 520); task-520's expansion rows must not use the roles size.row.label or size.panel.notes, or task-520 re-pins 17, 21 and 4 (integration#7).
- task-519 launches after task-522; its E-GAP and TG4 baselines are the task-522 end state (154 rows, TG4 68); task-521 likewise (regression#9).
- task-521: holds the summary rail and the 8 Possibilities sheet only; the Option 1 and 2 sheet is this card's (mobile-98#1).
- task-127 (GAP.4): closed by this card (dead label, RR-0863 item 1 form): the version line (B9.23 by size.panel.ver), disclosure_count (size.count and notes_h). B1 and B2 are already built and are not gaps; the 23 not-a-gap figure is re-derived at launch (inc-1#3).
- The footer date (G2, FE-64) and the version line stay two fields of one source kind.

8. Switch points: none open. The size ruling is RR-0882 ("one card"): two review parts at the commit lines, stop 200,000. RR-0742 item 3 is built as the default, pending.

Known traps block:
1: applies, section 3: E-GAP moves in C1 and C2; TG4 moves in C1 only; the preview rules pin moves in C1 (version_line) and C2 (exception_note), customer-read moves in C1 (columns, values, yard flags) and C2 (the other flags); each re-pin is written in its own commit.
2: applies, section 2 regenerations and the Files line: decl and presentation (seed-report-v2.mjs), schema doc and sample (report-schema.mjs), SQL ledger (src-sql-ledger.mjs), rule map and Spec 136 (generate-surface-handbook.mjs), report and page goldens and the landing tree (report-capture.ts, report-page-capture.ts), system map, rule-lists page.
3: applies, section 2: messages name the FE-64 row in words, and an FE id follows its own pattern (cite-parse.mjs:31). Trailers: Task task-522, McFrontend-Task MF-127.
4: applies, section 0: the cites carried from v1 were read at 5784c2010 and the cites v2 adds at dfe0e7851; every cite in sections 2 and 3 is a pointer to be re-derived by grep at launch after the task-518 fold; the Replace cite moves apply to the posted text only.
5: applies, C1 and C2: every new value key and flag is added by hand to the page golden response fixtures; the landing illustrative block is hand-edited (the five common texts copied to o3 and o8 own parts, ver retargeted, cost.sub, size.count, notes_h and notes deleted from common, R+15 and B9.21 fills added) and its response_fixture gains the flags; the captures rewrite only rendered_tree and fingerprint.
6: not applicable, no new file under any chk3 component glob; both renderers are edited in place and every test file already exists.
7: applies, section 3: the red tests and pins found by grep are on the Files line: footer-date, shell-fields (GUARDED_READS), conformance (staging comment), report-page logic (:636 by name) and ui, honest-k2b (byCol), no-maths, preview, customer read (EXPECTED_CURRENT, EXPECTED_GATED) and compute, format, report-schema E-GAP, mobile behaviour and goldens.
8: applies, section 4 and the C2 flag list: each value and flag names its source and when it holds a value.
9: applies, C1 and C2: response fixtures and the landing illustrative block are written by the lane's hand edit; rendered_tree and fingerprint by report-page-capture.ts; the report goldens by report-capture.ts.
10: applies, the Description: the Files line is written once.
11: applies, section 2: prereg in C0; MF-127.json first written in C1, updated in C2 and finished once, last, in C3.
12: applies, the Description layout line: 375 px wraps, a numbered notes list, a single column on tablet and wide; tested in section 3.
13: applies, the Description: null shows the dash (FE-64 form) with no "(estimated)" beside it; absent notes give no part (fe.41), and a zero notes count gives no Notes heading; "(estimated)" rests on RR-0794 and RR-0867 item 3; "(estimate)" is from open-questions.md:1087; the x604 sentence is v3 wording pending RR-0742 item 3; the count chip's bare number is what v3 draws (RR-0794, RR-0867 item 3; the search is quoted in section 5).
14: applies, Not in scope and section 7: dead task-127 items (labelled in C3), task-503 notes :484 (Front yard (estimated) and Buildable width only) and :497, the single-total storeys form left to the design sweep, note 1 not built and named, the owner-measurement case for a later card.

Acceptance:
- Options 1 and 2 sheets show Heritage, Ravine protection area, Corner lot and Buildable width; Corner lot shows the dash on a never-enriched lot, on the sheet and on F7 (About this lot).
- Options 1 and 2 show "Front yard … (estimated)" and no "Front setback"; a lot with no value shows the dash alone.
- Options 1 and 2 sheets end "Calculated <date> · by-law data version <8 hex>".
- Options 1 and 2 tiles read "Cost to Build (estimate)".
- Options 1 and 2 show their fixed notes only when shown, the exception note only on an exception lot, the reason note first only on a not-evaluated option, and "Notes (N)" equal to the notes shown.
- The tile count chip reads the bare number N, as v3 draws it, equal to the rows shown plus the notes shown.
- The generated gap table reads 154 rows: 125 gaps, 74 with a task, 51 NO TASK, 6 retirements, 23 not a gap (re-derived at launch).
- The executable McFront proof canaries a to d pass in mcfront-proof.infra.test.ts (fe.15); e and f are the FE-25 and FE-26 db tests, not run here (no dev data run).
- The output review ran in two parts at the commit lines within the 200,000 stop of RR-0882.
- Every test this card adds or re-pins went red at the parent, then green; the tests kept green are listed as unchanged; the station suite passed (run by the lane).

Questions: none for the operator: the size ruling is RR-0882 ("one card"): two review parts at the commit lines, stop 200,000.

Plan review round 1: 60 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-522/GROUNDER-PLAN.md; triage docs/reports/reviews/task-522/TRIAGE-PLAN.md
plan-compliance-inc-1#4 MED folded F7 (Corner lot, Abou
plan-compliance-mobile-90#1 HIGH folded so it moves with the
plan-compliance-mobile-98#1 HIGH folded F7 moves only throug
plan-compliance-mobile-98#3 MED folded Station suite (mobil
plan-compliance-mobile-98#4 MED folded E-GAP pin sentence:
plan-compliance-mobile-99-p1#2 HIGH folded The corner CASE join
plan-compliance-mobile-99-p1#3 MED folded The orchestrator lab
plan-compliance-mobile-99-p2#1 HIGH folded a planted row with n
plan-compliance-mobile-99-p2#3 MED folded RED: a planted lot w
plan-compliance-ms-1#1 HIGH folded Corner lot shows the
plan-compliance-ms-1#2 MED folded the page flags yard_
plan-compliance-ms-1#5 MED folded Kept green, unchange
plan-compliance-plan-protocol#1 MED folded Launch grep so C1 re
plan-compliance-plan-protocol#2 MED folded RED plant: a bare is
plan-compliance-plan-protocol#3 MED folded the sheet, reason, e
plan-compliance-plan-protocol#5 MED folded the station suite pa
plan-compliance-step-132#3 MED folded conformance (staging
plan-compliance-step-132#4 MED folded the K2 comment at re
plan-compliance-surface-136#4 MED folded FE-41 and FE-34 each
plan-error-paths#1 MED folded RED: a lot with no b
plan-error-paths#3 MED folded RED: a planted panel
plan-ux#1 MED folded F7 and on the o1 and
plan-ux#3 MED folded RED: a not-evaluated
integration#1 HIGH folded Deleting a common fi
integration#2 HIGH folded EXPECTED_CURRENT and
integration#3 HIGH folded the closed branch ma
integration#4 MED folded mobile/src/constants
reality-check#1 MED folded The tile count chip
reality-check#5 MED folded the landing response
regression#1 HIGH folded the pending-chip ski
regression#2 HIGH folded a closed panel with
regression#3 MED folded if one value per lab
regression#4 MED folded the o2 label slice p

## Implementation Notes
DATED NOTE 2026-12-07 (board record by the orchestrator): PLAN-522-v1 posted: commits C2 and C3 of PLAN-518-v2 moved here with the grounder's folds; the size ruling is RR-0882 (operator, verbatim: 'one card'): two review parts at the commit lines, stop 200,000. Not yet reviewed: its own plan review comes next (lenses, three seats, plan grounder). Posted on the operator's word of 2026-12-07 ('Do all these tasks'). This plan carries the retag of the task-345 rows it takes over (not passed to the task-345 lane, whose card may not change after review).

DATED NOTE 2026-12-07 evening (board record by the orchestrator): PLAN-522-v2 posted, the fold of plan review round 1 (docs/reports/reviews/task-522/GROUNDER-PLAN.md, commit 7af1eb91e: 60 CONFIRMED, 32 REJECTED, 0 CONFLICT). The planner folded the grounder's fold list F1 to F24; the grounder then ruled the planner's four questions (two exact replacements, four items stand) and said the text is ready to post. No question for the operator: the count on the size tile is the bare number draft v3 draws (RR-0794; RR-0867 item 3). Owed by the orchestrator through the backlog tool: the Definition of Done #8 cite moves from :988 to :992 (the grounder's ruling 5). Next: the grounder's triage, the round record, the fold check on the posted text. The planner's REPLACED list follows, placed as handed back.

(3) REPLACED

v2 sentences replaced in this pass:
- "- Launch grep so C1 reuses what exists: git grep -n -F -e row.estimated -e B9.14.1 -e row.front_yard -e row.buildable_width -- scripts src mobile; at launch it finds the owed entries (brief B9.14.1 and B9.21) and no bound part; C1 reuses a hit only if it is a bound part with a role." (ruling 1)
- "The landing response_fixture gains the flags yard_o1 and yard_o2 true." (ruling 3. This is also the v1 sentence; in v2 it was carried unchanged inside the rewritten C1 landing line.)
- In the same C1 landing line, one sentence is appended after "…(web-landing.logic.test.ts:423), run in this commit." (ruling 2). No text is removed.

v1 sentences changed by v2, quoted in full:
- "- three new rows first in the sheet, as v3 draws them (B-current.html:1805): Heritage, Ravine protection area and Corner lot (Yes / No / dash). Corner lot reads the dash, not a false No, on a lot the centreline step has not enriched;"
- "- Options 1 and 2 notes, a numbered list, in this order:"
- "- three fixed notes on a shown option: "The front yard depth is estimated; a survey confirms it.", "The house is worked out as a simple box on the lot.", "Storeys are counted from the height and a minimum ceiling height.";" (moved; text unchanged)
- "- Option 2, when it shows a wall width, adds "The front and rear walls are taken at the narrowest width of the lot.";"
- "- Counts: the heading reads "Notes (N)" (the notes shown). The tile reads "(N details)" (rows shown plus notes shown). The server counts both from the built parts. The rule is derived from the v3 formula (rows plus notes), not a quoted ruling: on A0175 Option 1 it is 13 rows at head + 4 new rows = 17 rows, and 3 fixed notes + the exception note = 4 notes, so "(21 details)", "Notes (4)". v3 prints 18 on a different row set."
- "3. Notes and counts: page texts for the fixed notes; one producer rule for the exception note; the sheet, reason, exception and width flags; a server count through the existing core.ts fill mechanism, widened from the summary to the option sheets, built with array lengths."
- "- A stored flag for "(estimated)": none is needed now; when an owner measurement feeds front_setback_used_m (layer3-catalogue.json:232), a later card adds it."
- "- Footer and lot information (task-518)."
- "- task-503 is BUILT and folded (43b61c2ab); at 5784c2010 it bound none of row.estimated, B9.14.1, row.front_yard or row.buildable_width. Its notes :484 (do not bind them in this card) and :497 (the "(estimated)" part) are superseded by this card. The orchestrator records one dated note on the task-503 card through the backlog CLI (Spec 137 rule 4 form); that note is a record, not a launch condition."
- Files line: one entry inserted (mobile/src/constants/reportPage.ts, after mobile/src/lib/schemas.ts). It is not re-quoted here because the brief says the Files line is not repeated.
- "- RR-0794 (:4170): draft v3 is the approved design (the fixed notes at B-current.html:1809 and :1845, the version line at :1811)."
- "- Board head 5784c2010; task-503 is folded (43b61c2ab) and its changes are in HEAD; every line cite is re-read at 5784c2010 and re-grepped at launch."
- "- Check (regression#5, note (d)): task-503 is folded; the launch grep below finds none of row.estimated, B9.14.1, row.front_yard or row.buildable_width at 5784c2010. If it finds any at launch, C1 reuses them and does not create them. Notes :484 and :497 of task-503 are superseded by this card."
- "- Launch grep so C1 reuses what exists: git grep -n -e "row.estimated" -e "B9.14.1" -e "row.front_yard" -- scripts src mobile."
- "- 124a R-IZ (:988)."
- "The existing F7 row and its goldens move: a never-enriched lot reads the dash there too."
- "- format.ts: VERSION_RULE = 'version_line', and a pure versionLine(resolvedAt, hex, text, dmy) that returns text with {date} = formatDataDate(resolvedAt, dmy) (:97-101) and {version} = the first 8 of hex, or null when either is absent (8 of 64 hex is the v3 form, B-current.html:1811)."
- "- three lot rows, first in the sheet (v3 order, B-current.html:1805): labels lot.heritage, lot.ravine, lot.corner; values bound to the declared is_heritage_designated, is_in_ravine_protection_area, is_corner_lot (seed-report-v2.mjs:474-476) with rule yes_no; keys o1.row.heritage, o1.row.ravine, o1.row.corner and the o2 twins. The brief of each label and value part is R+15 (integration#1)."
- "The join is by brief only: the sub part is drawn after the value whose brief is its parent (B9.14.1 → B9.14), the ofRow form of ReportPage.tsx:45, in Rows (:60-72) and in the phone P.rows (ReportBinding.tsx:237) (ux#4)."
- "- Landing sample, the illustrative block only, by hand (integration#2): common "size.panel.ver" is retargeted to "Calculated 11 Nov 2026 · by-law data version 4e7ea5d1" (the bound part needs a fill, the capture throws on a dash); common "cost.sub" is deleted (the content part carries the same text); common fills are added for the new value rows of o1, o2 and the clones o4 to o7: "size.row.value#R+15" "No" and "size.row.value#B9.21" "19.1 ft (5.81 m)". The landing response_fixture gains the flags yard_o1 and yard_o2 true. The capture rewrites rendered_tree and fingerprint."
- "- page-text.json, the fixed notes (grounder item 8; RR-0794, B-current.html:1809, :1845), one dated note:"
- "- tile.size.count "({count} details)"."
- "- report-page.json, o1 and o2 notes, each role size.panel.notes, brief B9, in this order (inc-1#2, ux#5): (a) the existing reason value part (permitted, reason_text) first, keeping its key, when reason_<o> (it shows only on a not-evaluated option; report-honest-k2b.logic.test.ts:101-103 pins it first); (b) the three fixed content notes, when sheet_<o>; (c) on o2 the narrowest note, when width_o2; (d) one value part bound to exception_number, rule exception_note, when exception_<o>."
- "v3 orders floor-area, front yard, simple box, storeys, exception (B-current.html:1809); the card's list is a list, not an order."
- "- width_o2: true only when sheet_o2 and the producer sent o2.row.buildable_width;"
- "- yard_o1, yard_o2 (built in C1): true only when the producer sent o<o>.row.front."
- "- what size.count reads on a not-evaluated option: its rows plus the reason note, e.g. 17 rows and a worded reason give "(18 details)" and "Notes (1)"; no worded reason gives "(17 details)" and "Notes (0)";"
- "- Landing sample illustrative (integration#2): common "size.count", "size.panel.notes_h" and "size.panel.notes" are deleted (they would overwrite the built count and every note); the landing response_fixture gains sheet_o1, sheet_o2 and width_o2 true."
- "- E-GAP: 168 → 158 rows, gaps 129, with a task 80, NO TASK 49. TG4: 74 → 68 (o1 10 → 7, o2 11 → 8)."
- "- the fill over the committed o1 and o2 sections: 17 rows; "(21 details)" and "Notes (4)" with an exception number, "Notes (3)" without one (mobile-98#2);"
- "- customer-report-read: the flags sheet_o1, sheet_o2, reason_o1, reason_o2, exception_o1, exception_o2, width_o2 and yard_o1, yard_o2 join the response flags pin once, with a dated comment."
- "- report-page.ui: size.count is skipped on an expanded layout as TOGGLE_ROLES are (PanelButton returns null when open, ReportPage.tsx:79), with a plant; the pending-chip skip at :43 is replaced; the notes list draws as an ol with as many li as note parts (integration#3); web, phone and pdf draw as many rows as the count says (reality-check#5)."
- "- mobile reportPage.behaviour: the notes show markers "1." to "N." in order (ux#1)."
- "- E-GAP: 158 → 154 rows, gaps 125, with a task 74, NO TASK 51. TG4 stays 68: the two owed entries stay and are rewritten."
- "- Kept green: canaries a to f; report-no-maths; the FE-05 pin of 15; the MF-106 heart-row word lock (report-page.json, report-page.schema.json and read-stored.ts carry no user key); the --check drift tests; the mobile suite."
- "- Buildable width: the option's stored scenario row (parcel_maxbld_scenarios, front_rear_wall_width_m); absent rows give the dash."
- "- task-503 (BUILT, folded 43b61c2ab): its notes :484 ("do not bind them in this card") and :497 (the o1 and o2 Front yard "(estimated)" part) are superseded by this card; it bound neither. The orchestrator records a dated note on its card through the backlog CLI; the launch grep finds what exists so C1 reuses it."
- "1: applies, section 3: E-GAP and TG4 move in C1 and C2, the preview rules pin moves in C1 (version_line) and C2 (exception_note), customer-read moves in C1 (columns) and C2 (flags); each re-pin is written in its own commit."
- "4: applies, section 0: board head 5784c2010; task-503 is folded (43b61c2ab) and its changes are in HEAD; every line cite is re-read at 5784c2010 and re-grepped at launch."
- "5: applies, C1 and C2: every new value key and flag is added by hand to the page golden response fixtures; the landing illustrative block is hand-edited (ver retargeted, cost.sub, size.count, notes_h and notes deleted, R+15 and B9.21 fills added) and its response_fixture gains the flags; the captures rewrite only rendered_tree and fingerprint."
- "7: applies, section 3: the red tests and pins found by grep are on the Files line: footer-date, shell-fields, conformance, report-page logic and ui, honest-k2b, no-maths, preview, customer read and compute, format, report-schema E-GAP, mobile behaviour and goldens."
- "13: applies, the Description: null shows the dash (FE-64 form) with no "(estimated)" beside it; absent notes give no part (fe.41); "(estimated)" rests on RR-0794 and RR-0867 item 3; "(estimate)" is from open-questions.md:1087; the x604 sentence is v3 wording pending RR-0742 item 3."
- "14: applies, Not in scope and section 7: dead task-127 items, task-503 notes :484 and :497, note 1 not built and named, the owner-measurement case for a later card."
- "- Options 1 and 2 sheets show Heritage, Ravine protection area, Corner lot and Buildable width; Corner lot shows the dash on a never-enriched lot."
- "- The tile reads "(N details)", equal to the rows shown plus the notes shown."
- "- The executable McFront proof canaries a to f pass (mcfront-proof.infra.test.ts; fe.15)."
- "- Every named test went red at the parent, then green, and the station suite passed."

v1 sentences kept whole, with text appended after them:
- the C3 line
- the C1 format.logic line
- the C1 customer-report-read line
- the C1 report-shell-fields line
- "every bound content key resolves to a non-empty page text; the version line reads the exact string on a planted tree."
- the C1 report-page.ui line
- the C1 mobile reportPage.behaviour line (its "checked unchanged" became "checked, not edited")
- the C2 not-evaluated test line

2026-12-07 taken on the board at lane launch (lane mcreport522, worktree /Users/brettpreston_macmini/Buildo-wt-mcreport522, branch wf2/mcreport522), RR-0240

DATED NOTE 2026-12-07 (lane mcreport522, commit 0): prereg-MF-127-1.json, round 258 (claimed in ~/Buildo-scratch/ids/round-258 by the lane by mkdir), alone with the card; every CoA total copied by script from prereg-MF-121-1.json (round 255, the newest prereg on this tip). Launch steps (section 0), measured at the launch head 74f6763ba: (1) task-518 is BUILT and folded (0362782ac). (2) The launch grep (git grep -n -w -F -e row.estimated -e B9.14.1 -e B9.21 -e row.front_yard -e row.buildable_width -- scripts src mobile) prints the comment at report-page.json:2 (a comment, not a bound part), the owed entries B9.21 at report-page.json :117, :177, :255 and B9.14.1 at :123, :183, :261, and the pending-id list at report-page.logic.test.ts:54; no bound part, so C1 creates them. (3) The next free register id is FE-67 (FE-66 taken by task-518); this card takes no FE id. (4) Gap-table baselines at this head: 168 rows, 139 gaps, 90 with a task, 49 NO TASK, 6 retirements, 23 not a gap; TG4 74 (the plan figures; the plan deltas give 158/129/80 after C1 and 154/125/74 after C2, TG4 68). (5) The every-content-part test of task-518 (contentProblems, report-page.logic.test.ts) is reused, not duplicated. (6) DoD #8 cite moved from 124a :988 to :992 by the backlog CLI (the plan grounder ruling 5; the quoted words are on :992). The orchestrator claim ~/Buildo-scratch/ids/MF-127/owner reads lane (not launched); the lane did not write into it.

DATED NOTE 2026-12-07 (lane mcreport522, commit 1, review part 1): built as planned, with these recorded deviations for the grounder. (1) The declared field is bylaw_version with path parcel.bylaw_results.bylaw_version (RS-0 needs the path leaf to equal the name; source bylaw_resolution_lots:table_version as planned). (2) The phone join of the size.row.sub part extends picker.rows (the k-th label with the k-th value) with the optional source role of groupRows, joined by the one shared brief predicate ofBrief, instead of moving the size sheet onto groupRows: groupRows joins every value part by brief, and the size sheet has two labels of brief B9.2 (Storeys, Storeys below the main walls) and three of R+15, so groupRows would put two or three values on one label (the stop clause, one value per label, is kept this way; no second pairing form: rows keeps its pairing and the sub join is the groupRows source form). (3) The versionLine tests sit in report-footer-date.logic.test.ts (the FE-64 lock) rather than src/tests/format.logic.test.ts, which tests the lead-feed formatter of another module. (4) The new rows use the existing class factValueCol for the value column and one new class L.rowSub. (5) The props member of the five page props goldens is set by the scratch run tools/props.ts (the task-518 precedent; REPRODUCED x5 at HEAD before writing). (6) Gap table measured after commit 1: 158 rows, 129 gaps, 80 with a task, 49 NO TASK, 6 retirements, 23 not a gap; TG4 68 (o1 7, o2 8).

DATED NOTE 2026-12-07 (lane mcreport522): the station suite on 0777bcdd2 failed one phone test of commit 1 (the tile test read the first two texts, and the pending cost badge is drawn first); fixed in a test-only commit that reads the label and its sub-line where the label is.

DATED NOTE 2026-12-07 (lane mcreport522): the station suite on 3284f5054 failed two checks of commit 1: the §2.3 non-null assertion ceiling of ReportBinding.tsx (the new rows join line lacked its why comment; added, the groupRows form) and the C-12 structural pin of ReportPage.tsx (the Front yard row value cell holds the value and its sub part: C-2b 97 -> 98, C-8 187 -> 190, re-measured and re-pinned with a dated comment, the task-497 and task-518 form; the plan said the conformance pin would only gain a staging comment, so this re-pin is a recorded deviation).

DATED NOTE 2026-12-07 (lane mcreport522 stage 2, commit 2): C2 notes and counts built as the plan's C2: page texts panel.note.front_estimated, panel.note.simple_box, panel.note.storeys, panel.note.narrowest, panel.note.exception (v3 wording, the default pending RR-0742 item 3), panel.notes_h 'Notes ({count})', tile.size.count '{count}'; format.ts EXCEPTION_NOTE_RULE and exceptionNote; project.ts the exception_note guard (parcels exception_number only), the load check of {number}, the flags sheet_o1, sheet_o2, reason_o1, reason_o2, exception_o1, exception_o2, width_o2; core.ts the fill widened to option sections (fill details = [...labels, ...notes].length, fill notes = notes.length; a notes count of 0 leaves the heading out) and the assertPage fill check; web ol, phone numbered rows (L.noteRow, L.noteMarker; L.panelNotes gains flex-1 so the note wraps beside its marker); Spec 135 FE-41 and FE-34 dated notes; the landing illustrative and the page golden response fixtures by hand (v21 is an exception lot x604, so o1 reads chip 21 and Notes (4)). Measured gap table: 154 rows, 125 gaps, 74 with a task, 51 NO TASK, 6 retirements, 23 not a gap (the plan figures). Deviations for the grounder: (1) the exceptionNote tests sit in report-page.logic (format.logic.test.ts tests another module, as C1 deviation 3); (2) the phone marker is a string child built from the list (the one shown text that is not a part); (3) L.panelNotes gains flex-1 (no third new class).

DATED NOTE 2026-12-07 (lane mcreport522, commit 2 fix): the station on 53d655023 failed two existing phone tests that pinned the count chip absent on Options 1 and 2 (reportScreens.golden OUTPUT fold CR MED-1 counted every served chip; reportPage.behaviour read the See details label without the chip). Both re-pinned with dated comments: the planted o1 chip is counted on o1 alone; the label reads 'See details|21' and 'Hide details|21'. The four new phone tests of commit 2 passed in that station run. Test only.

DATED NOTE 2026-12-07 (lane mcreport522, commit 2 fix 2): the station on 6b179a7ab failed only the C-12 conformance pin of ReportPage.tsx (C-8 structural findings 192, pinned 190: the notes ol and its li); re-pinned C-8 190 -> 192 with a dated comment, C-2b unchanged at 98. Test only.

DATED NOTE 2026-12-08 (lane mcreport522 stage 3): size ruling RR-0920 part (b) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4751), operator, verbatim: "yes to both and dev Go for picutres and yes picture card concept carousel and see blueprint can move to a new card - ensure it runs right after and is labeled with the right lane and priority". Asked: may the task-522 output review run in two parts on about 298,000 characters. Ruled: yes, once, for this card only, over the RR-0882 stop of 200,000; it sets no precedent (Reading, not a ruling: the RR-0830 and RR-0916 form; Spec 137 section 7.1). Measured by stage 2 with check-lane-close.mjs --review-diff task-522: 297,977 characters over 36 files; part 1 (74f6763ba..571a7a02f, C0, C1 and its fixes) 180,477; part 2 (571a7a02f..6dcafb137, C2 and its fixes) 174,372. Two parts at the commit lines, no third part. This replaces the 200,000 stop of RR-0882 for this review only; acceptance #9 and the plan sentences that name the 200,000 stop are read with it (their text is not edited).

DATED NOTE 2026-12-08 (lane mcreport522 stage 3, for the output reviewers and the grounder): every deviation recorded by the lane in stages 1 and 2, in one list. (1) The declared field path is parcel.bylaw_results.bylaw_version (RS-0: the path leaf equals the name). (2) The phone joins the rows through picker.rows with one shared brief predicate ofBrief, not by moving the size sheet onto groupRows (groupRows would give two values to the two B9.2 labels and three to the R+15 labels). (3) The versionLine tests sit in report-footer-date.logic.test.ts (the FE-64 lock), not src/tests/format.logic.test.ts (another module). (4) The phone value column reuses factValueCol; the one new class is L.rowSub. (5) Two gated-lot pins were re-pinned (customer-report-read T5b, customer-report-compute C5): the lot rows and the version line are lot facts sent on a gated lot. (6) The C-12 conformance pin of ReportPage.tsx was re-measured in C1 (C-2b 97 -> 98, C-8 187 -> 190) where the plan expected only a staging comment. (7) The exceptionNote tests sit in report-page.logic.test.ts, not format.logic.test.ts (the reason of 3). (8) The phone list marker ("1." and so on) is a plain string cast to Ref, the one shown text in the binding that is not a part (the binding header says every shown text is a ref); the T3 golden check does not catch it, the props goldens being closed panels. (9) L.panelNotes gains flex-1 so a note wraps beside its marker, not a third new class. (10) The exception value is sent only for a shown option; a gated lot's T5b test refuses option keys, so EXPECTED_GATED carries no exception value. (11) The web count-chip skip on the expanded layout is the plan's second skip; the "RED: remove the pending skip" test is written as a check that Option 3's chip is pending and not drawn. (12) C2 re-pinned two existing phone tests (6b179a7ab) and the C-12 pin again, C-8 190 -> 192 (6dcafb137). Records: (13) the C1 re-pins were never seen red (the pre-commit typecheck refused the red attempt before the related run; customer-report-compute C5 and the (d) re-index were re-pinned after it); the C2 phone behaviour tests did not run in the C2 red attempt (seen green only). (14) The DoD item 8 cite edit (124a :988 -> :992, commit 0) moved the card's plan hash away from the Plan line 977e41bec06b of GROUNDER-PLAN.md. (15) RR-0920 (b) replaces the 200,000 stop of RR-0882 for this review; acceptance #9 is read with it. (16) The review parts are cut by lens-input at file boundaries over the whole range (the close check regenerates the chunks), not at the commit lines the plan names.

DATED NOTE 2026-12-08 (lane mcreport522 stage 4, review round 1 fix): the separate output grounder Sonnet-Rule-O522 (read at 4b3ac82aa) ruled round 1: CONFIRMED p1#1 (re-rated MED), p1#2, p1#4, p2#1 (fix now), p2#3 (pile); REJECTED p1#3, p2#2, p2#4, p2#5; deviations 8, 11 and 13b rejected with a compliant form each, the rest accepted; round 2 over the whole range owed (non-test fix). The fix, exactly the grounder's list: the phone note marker is the content ref note.marker.<index> (six keys note.marker.0 to note.marker.5, texts 1. to 6., in the screen content file and the re-emitted slice, in SCREEN_CONTENT_KEYS; no cast, no array copy, no maths); the why comment on the ofBrief non-null assertion; read-stored.ts compares to VERSION_RULE; the listitem pin exact (measured 4); the web test titled RED (planted) retitled as a green-both lock. Red first: the new lock (no string Text child of the open o1 and o2 sheets; the six keys in the slice) failed at the parent, and the four commit 2 phone tests failed with the commit 2 code set aside, the phone file run on its own (docs/reports/red-evidence/MF-127/r1-phone-red.txt). The Files line is widened by the two content paths (scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json, mobile/src/generated/surfaces/mobile_parcel_detail.json): widening adds review (check-lane-close.mjs counts the launch and the current Files line together).

DATED NOTE 2026-12-08 (lane mcreport522 stage 5): size ruling RR-0922 item 1 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4782), operator, verbatim: "1 y". Asked: "May task-522's second review round run in three parts, once, for this card only, with nothing over 200,000 characters?" Ruled: output review round 2 runs in three parts, once, for this card only, no bound above 200,000 (RR-0716); it sets no precedent (Reading, not a ruling: the RR-0916 form used for task-518; Spec 137 section 7.1, a size ruling is made once per card). Measured before this note (check-lane-close.mjs --review-diff task-522 at 86b33a5b0): 311,474 characters over 39 files (round 1: 297,977 over 36). lens-input with the lens-code-review template: 150,260 is the least bound that gives three chunks (150,259 gives four; 200,000 gives three of 135,602, 137,474 and 41,716); at 150,260 the input files are about 111,510, 109,844 and 93,438 characters. The chunks are cut by lens-input at file boundaries; the sizes as built with the round 2 context are in that round's FINDINGS.md.

## References
- docs/reports/reviews/task-522/GROUNDER-PLAN.md
- docs/reports/reviews/task-522/TRIAGE-PLAN.md
- docs/reports/reviews/task-522/seat-integration-1.md
- docs/reports/reviews/task-522/seat-reality-check-1.md
- docs/reports/reviews/task-522/seat-regression-1.md
- compliance:eng-all docs/specs/00_engineering_standards.md
- compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
- compliance:mobile-90 docs/specs/03-mobile/90_mobile_engineering_protocol.md
- compliance:mobile-98 docs/specs/03-mobile/98_mobile_testing_protocol.md
- compliance:mobile-99 docs/specs/03-mobile/99_mobile_state_architecture.md
- compliance:step-132 docs/specs/01-pipeline/132_step_standard_handbook.md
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
- RR-0803 task-132 size — "size yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4225)
- RR-0741 ridge the other way
- RR-0656 costs read Not yet available
- RR-0804 roof pairing table stored now on task-130
- RR-0805 one bounded push of d3ca67d6c approved; the small test fix goes by the small-fix card path, not an orchestrator commit
- RR-0167 Answer ONE-13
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
- RR-0803 task-132 size (names RR-0803) — "size yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4225)

## Prior reviews and lane reports
### task-522 (this task)
- docs/reports/reviews/task-522/FINDINGS-PLAN.md
- docs/reports/reviews/task-522/FOLD-CHECK.md
- docs/reports/reviews/task-522/GROUNDER-PLAN.md
- docs/reports/reviews/task-522/TRIAGE-PLAN.md
- docs/reports/reviews/task-522/seat-integration-1.md
- docs/reports/reviews/task-522/seat-reality-check-1.md
- docs/reports/reviews/task-522/seat-regression-1.md
- docs/reports/lanes/2026-12-07/mcreport518/REPORT.md (lane report naming task-522)
### task-518 (dependency)
- docs/reports/reviews/task-518/FINDINGS-PLAN.md
- docs/reports/reviews/task-518/FOLD-CHECK.md
- docs/reports/reviews/task-518/GROUNDER-PLAN.md
- docs/reports/reviews/task-518/TRIAGE-PLAN.md
- docs/reports/reviews/task-518/seat-integration-1.md
- docs/reports/reviews/task-518/seat-reality-check-1.md
- docs/reports/reviews/task-518/seat-regression-1.md
- docs/reports/lanes/2026-12-07/mcreport518/REPORT.md (lane report naming task-518)

## Dependencies
- task-518 Finish the built report sections: the no-task gaps of the summary, lot information and Options 1 and 2 (Neighbourhood, the This-lot box, Sides, the by-law list and the rest) · status: BUILT
  final summary: Landed on wf2/mcreport518: ea68ef270 commit 0 (prereg-MF-121-1, round 255); 5453c403b C1a (the neighbourhoods binding source, FE-66, policy-ledger row, panel MF-121, PARCEL_SQL subselect, producer branch) and 58eec764d its follow-up (consumer registry, Target Files of Specs 57, 65, 67, 78); 09eef454e C1b (F16 bound, F2.1 City lot record, G4 phone footer, 22 tags retagged to task-520, task-521, task-522); 8b742cf53 and c48c12d3e test-only fixes from station runs 1 and 2; 892942eae output review round 1 records (code-review lens, three parts, 14 findings); 406d9ac1e the test-only round 1 fix (three test files); 05683bda4 STATION.pass of 406d9ac1e, GROUNDER.md and TRIAGE.md. Every commit through the real hooks (GATE OK, POLICY CHECKS OK). Red then green: docs/reports/red-evidence/MF-121/neighbourhood-source-lock-red.txt and lot-footer-red.txt, green in the landed commits; the phone behaviour block red by reading, green at the station. Station PASS on 406d9ac1e (suite 0 failed; mcfront-proof.infra.test.ts 17 tests passed); only records changed after it. Gap table 168 rows: 139 gaps, 90 with a task, 49 NO TASK, 6 retirements, 23 not a gap (docs/reference/maxbld-report-v2-schema.md). Grounder Sonnet-Rule-O518 (separate): 10 CONFIRMED (all LOW or NIT), 4 REJECTED, the four deviations accepted; outcomes check: 10 ids. Review round 2 skipped: test-only fix with a later station pass. The three-part round stands by RR-0916 (this card only). DoD 1 plan section 1; 2 and 3 the red files and hook tails; 4 station PASS; 5 dated rulings in the notes; 7 these shas; 9 the plan Principles line. OPEN: acceptance 1 on the live lot A0175 (no DB in this lane; dev read left to the orchestrator); DoD 6 (the MF-121 queue row) left to the orchestrator on the board.

Review round 1: 9 fixed, 0 task, 0 ruling, 0 wontfix, 1 pile; grounder docs/reports/lanes/2026-12-07/mcreport518/GROUNDER.md; triage docs/reports/lanes/2026-12-07/mcreport518/TRIAGE.md
