---
id: TASK-518
title: >-
  Finish the built report sections: the no-task gaps of the summary, lot
  information and Options 1 and 2 (Neighbourhood, the This-lot box, Sides, the
  by-law list and the rest)
status: LATER
assignee: []
created_date: '2026-12-07T15:46:00Z'
updated_date: '2026-12-07T17:09:00Z'
labels:
  - LANE-REPORT
  - McFrontend
milestone: m-3
dependencies:
  - TASK-345
  - TASK-503
priority: high
type: build
ordinal: 1007
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Card F (MF-121), approved by the operator on 2026-12-07 (RR-0867 item 1). It is cut by section (RR-0864). Sides and the By-laws that apply list left it for task-520 (RR-0871). The This-lot box and the phone options sheet left it for task-521 (RR-0864; RR-0871 Reading). Dead task-127 (GAP.4: version line, disclosure_count, B9.23) and dead task-128 (GAP.5: neighbourhood) join it with the dead label, in the RR-0863 item 1 form.

type: build

What a person sees:
- About this lot:
  - Neighbourhood shows the lot's stored neighbourhood name in place of "Not yet available".
  - A lot outside every neighbourhood polygon shows the dash, the FE-64 no-value form, never a sample.
  - "City lot record" (the existing page text sheet.now) sits beside the Lot size value. The F2 row always shows the City's parcels.lot_size_sqm. An owner's entered size keeps its own section (C2).
- Footer, phone: "© MaxBLD". The web already shows it through the shared footer (ReportPage.tsx:310).
- Options 1 and 2, "Max build size details":
  - three new rows: Heritage, Ravine protection area and Corner lot (Yes / No / dash);
  - a Buildable width row (front_rear_wall_width_m, both units);
  - "Front setback" becomes "Front yard", with "(estimated)" after the value;
  - the foot line "Calculated 11 Nov 2026 · by-law data version 4e7ea5d1" (the lot's by-law results date and the first 8 hex of its table_version);
  - a lot with no by-law results row shows the dash.
- Options 1 and 2 notes:
  - three fixed notes on both options: "The front yard depth is estimated; a survey confirms it.", "The house is worked out as a simple box on the lot.", "Storeys are counted from the height and a minimum ceiling height.";
  - Option 2 adds "The front and rear walls are taken at the narrowest width of the lot.";
  - on a lot with a zoning exception: "This lot is in zoning exception area x604; some of its rules may replace the base rules.";
  - the existing not-evaluated reason, only when it has a sentence.
- Counts: the heading reads "Notes (N)" (the notes shown). The tile reads "(N details)" (rows shown plus notes shown). The server counts both. Because the build shows the rows the page table holds, the count differs from v3's 18. For example, on A0175 Option 1 it is 17 rows + 4 notes = "(21 details)", "Notes (4)". That follows the ruled "count what the sheet shows".
- Options 1 and 2 tiles: "Cost to Build (estimate)".
- Layout:
  - 375 px: the new rows are ordinary sheet rows. "(estimated)" stays on the Front yard row and wraps under the number. "City lot record" wraps under the Lot size value. The version line wraps to two lines. The notes are a numbered list.
  - Tablet and wide: the same single column as today.

Scope:
1. Neighbourhood through one new source kind, neighbourhoods:
   - resolver migration_column, table neighbourhoods, file migrations;
   - the member text names the join neighbourhoods.id = parcels.neighbourhood_id (migration 196:8, :23; the City id neighbourhood_id at 013:6 is the wrong key);
   - read inside the one static parcels statement;
   - an explicit producer branch;
   - register row FE-66, its policy-ledger row and the panel MF-121.
2. The version line on the existing kind bylaw_resolution_lots:
   - one declared field bylaw_version (source bylaw_resolution_lots:table_version);
   - a branch that reads both columns of the same row;
   - the pairing guard tightened both ways;
   - a dated note on the FE-64 row records the second member.
3. Page-only rows and words over declared fields and content keys.
4. Notes and counts:
   - page texts for the fixed notes;
   - one producer rule for the exception note;
   - three flags;
   - a server count through the existing core.ts fill mechanism, widened from the summary to the option sheets.
5. Each closed gap removes its task-518 tag or owed entry in the same commit, and that commit re-runs node scripts/analysis/report-schema.mjs --write (task-345 R6).

Not in scope:
- Note 1, the floor-area limit sentence (B-current.html:1810). No declared field or catalogue row holds it: I searched layer3-catalogue.json's 154 ids and found no binding-limit field. Its owed entry stays, rewritten to "NO TASK (no stored field holds the floor-area limit sentence)".
- Sides and the By-laws that apply list (task-520).
- The This-lot box and the options sheet (task-521).
- The size-sheet Confidence row (R+15.C, NO TASK, RR-0868).
- Backs onto a laneway (RR-0661 Q3).
- Cost values and cost wording (NO TASK; task-214 data).
- Options 3 to 8.
- The neighbours strip and B16 (task-519).
- Retiring rows: RR-0868 ruled OP-1. Nothing is retired in task-518.

Dependencies:
- task-345 folded.
- task-503 folded.
- The push (RR-0762 D2).
- Runs before task-519, task-521, task-132 (re-planned) and task-520.
- No dev data run.

Element ids delivered: F16, F2.1, G4, R+15 (o1, o2), B9.21 (o1, o2), B9.14.1 (o1, o2), B7 cost.sub (o1, o2), B9 size.panel.ver (o1, o2), B6 size.count (o1, o2), B9 size.panel.notes_h (o1, o2), B9 size.panel.notes (o1, o2).

Files: backlog/tasks/task-518 - Finish-the-built-report-sections-the-no-task-gaps-of-the-summary-lot-information-and-Options-1-and-2-Neighbourhood-the-This-lot-box-Sides-the-by-law-list-and-the-rest.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-121-1.json, docs/reports/panels/MF-121.json, scripts/surfaces/_schema/binding-sources.json, docs/reports/policy/policy-ledger.json, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, scripts/surfaces/_schema/surface-rule-map.json, docs/specs/02-web-admin/136_mcfrontend_handbook.md, docs/reports/red-evidence/MF-121/, scripts/surfaces/_schema/report-page.json, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/seed-report-v2.mjs, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/_schema/report-presentation.json, src/lib/report-projection/read-stored.ts, src/lib/report-projection/project.ts, src/lib/report-projection/format.ts, src/lib/surfaces/report/core.ts, src/components/report/ReportPage.tsx, mobile/src/components/surfaces/ReportBinding.tsx, scripts/steps/_schema/src-sql-ledger.json, docs/reference/maxbld-report-v2-schema.md, docs/reference/maxbld-report-v2.sample.json, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, docs/specs/00-architecture/00_system_map.md, docs/reports/generated/rule-lists-by-kind.md, src/tests/surfaces/report-neighbourhood-source.logic.test.ts, src/tests/surfaces/report-footer-date.logic.test.ts, src/tests/surfaces/report-binding.logic.test.ts, src/tests/surfaces/report-shell-fields.logic.test.ts, src/tests/surfaces/surface-conformance.logic.test.ts, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/report-page.ui.test.tsx, src/tests/admin-report-preview-live.logic.test.ts, src/tests/customer-report-read.logic.test.ts, src/tests/report-schema.logic.test.ts, src/tests/format.logic.test.ts, mobile/__tests__/reportPage.behaviour.test.tsx, mobile/__tests__/reportScreens.golden.test.ts, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/, mobile/__tests__/fixtures/surfaces/

If the CLI title edit renames the card file, the orchestrator replaces the first Files entry once.

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md):
- RR-0867 (:4599): "1. Approved - for the new task F - ensure it has a lane assigned, dpenedancies and our leanrings above ... 3. scope - yes". Ruled: scope = what v3 draws plus later rulings.
- RR-0866 (:4597): "We have a nieghborhood table - every lot has an neighborhood id. For me this is the only gap."
- RR-0871 (:4607): "A lable the lane and priority aw aell as everything else and ensure it runs after the parent task." Ruled: Sides and the By-laws list leave for the new by-law card.
- RR-0868 (:4601): "TASK 345 recommendations approved." Ruled: the rows v3 does not draw are kept and marked not a gap; nothing retired.
- RR-0864 (:4589): by section.
- RR-0794 (:4170): draft v3 is the approved design.
- RR-0664 (:3400): "1. Go 2. why is this protected? What are you talking about. approved". This is the protected-file sign-off form.
- open-questions.md (~/Buildo-scratch/mcfrontend/phase1/) :1087-1088: "Final: cost tile keeps its "Cost to Build (estimate)" label" and "why do we only have 5 notes - all the bylaws that apply should in here?". The second is met by task-520's list.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 About this lot on A0175 shows a neighbourhood name, and a lot with no neighbourhood shows the dash.
- [ ] #2 "City lot record" shows beside Lot size.
- [ ] #3 The phone footer reads "© MaxBLD".
- [ ] #4 Options 1 and 2 sheets show Heritage, Ravine protection area, Corner lot and Buildable width.
- [ ] #5 Options 1 and 2 show "Front yard … (estimated)" and no "Front setback".
- [ ] #6 Options 1 and 2 sheets end "Calculated <date> · by-law data version <8 hex>".
- [ ] #7 Options 1 and 2 tiles read "Cost to Build (estimate)".
- [ ] #8 Options 1 and 2 show their fixed notes, the exception note only on an exception lot, and "Notes (N)" equal to the notes shown.
- [ ] #9 The tile reads "(N details)", equal to the rows shown plus the notes shown.
- [ ] #10 The generated gap table reads 154 rows: 125 gaps, 74 with a task, 51 NO TASK, 6 retirements, 23 not a gap (re-derived at launch).
- [ ] #11 Every named test went red at the parent, then green, and the station suite passed.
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
PLAN-518-v2. It replaces v1. It folds the planner check (grounder-planner-check.txt) items 1 to 9, RR-0868 and RR-0871.

Known traps: Spec 137 §7.6 sha256:dd765dcdab10

0. Head, order, launch
- Board head 0f7da1866.
- Order:
  1. task-496 runs its database job.
  2. task-503 folds.
  3. The push.
  4. task-345 launches and folds.
  5. task-518 (this card).
  6. Then task-519, task-521, task-132 (re-planned) and task-520, in the orchestrator's lane order. Each later card re-derives E-GAP and TG4 at launch.
- STOP at launch if task-345 or task-503 has not folded.
- At launch the lane re-reads "Next free id" (Spec 135:17, FE-66 at this head). task-519 takes FE-67 and task-520 the next.

1. Rules quoted first (DoD #1)
- Spec 126 §5.0 (126:373): "There is one source, and everything else is emitted from it."
- Spec 126 :782: "Adding a source or a member needs a register row and a panel."
- FE-05 (Spec 135:27): no maths in the UI. Both counts are made by the server.
- FE-64 (Spec 135, the footer date row): the precedent.
- fe.41: a part with no data gives no part. This is why the flags exist.
- Spec 08 §11.3: both directions.
- Spec 137 §7.1 (:209): about 80,000 per part, two parts at most; a size ruling once per card.
- 124a R-IZ (:988).
- Principles: accurate, single source, observable, understandable.

2. Changes, per commit

C0: prereg-MF-121-1.json, alone with the card file.

C1, part 1: lot information and footer.
- binding-sources.json:
  - kind neighbourhoods {register FE-66, member "the name column of the neighbourhoods row whose id is parcels.neighbourhood_id; read inside the page producer's one static parcels statement", resolver migration_column, table neighbourhoods, file migrations};
  - one dated note in $comment;
  - no other kind or member kind.
  - report-schema.mjs is not edited: :95 and :172-174 already resolve any table's migration columns, and name exists at 013:5.
- policy-ledger.json: {rule chk3-binding-source, item binding-sources.json, ruling MD:2026-12-07:4599, quote "Approved - for the new task F"}.
  - The commit trailer is "Operator-Ruling: RR-0867 (MD:2026-12-07:4599, …), RR-0866 (MD:2026-12-07:4597, …)".
  - The row shape follows policy-checks/lib.mjs:54-65; the trailer rule is :91-94.
- Spec 135:
  - the FE-66 row (ruling, lock src/tests/surfaces/report-neighbourhood-source.logic.test.ts, red evidence docs/reports/red-evidence/MF-121/neighbourhood-source-lock-red.txt);
  - the Next free id line goes to FE-67 by dated note;
  - generate-surface-handbook.mjs then rewrites surface-rule-map.json and Spec 136.
- seed-report-v2.mjs declares the field neighbourhood_name, path parcel.neighbourhood.name, source neighbourhoods:name, rule text.
  - The path is outside parcel.lot.*, so the report-schema.logic pin at :210 is not touched. The lane confirms by grep.
- read-stored.ts:
  - PARCEL_SQL (:44 block) gains (SELECT n.name FROM neighbourhoods n WHERE n.id = parcels.neighbourhood_id) AS neighbourhood_name;
  - the derived lists near :39-41 gain NEIGHBOURHOOD_COLUMNS (bindings of kind neighbourhoods) and NEIGHBOURHOOD_SELECTED = ['name'], with its load-time check in the RESOLUTION_SELECTED form (:58-59);
  - the readLotFacts loop (:195) copies p.neighbourhood_name into columns['neighbourhoods.name'], keyed with the table prefix so it cannot collide with a parcels column.
- project.ts:
  - the Source union (:103) gains {kind: 'neighbourhoods'; column};
  - the kind check (:150) and the source construction (:151) accept it;
  - a guard: kind neighbourhoods binds rule text only;
  - an explicit branch before the text-rule branch (:396): raw = lot.columns[`neighbourhoods.${column}`], then formatTextRule('text', raw) (format.ts:80-81). Today :396 reads lot.columns only for parcels, and :407 falls to the catalogue path, which would show nothing.
  - Null sends no value.
- report-page.json:
  - F16 goes from pending to field neighbourhood_name, key lot.neighbourhood.value, rule text;
  - F2.1, a new lot_facts part, takes role row.source, content sheet.now, after F2's value (kinds.lot_facts gains row.source);
  - G4 goes from pending to content footer.copyright;
  - F16's and G4's task-518 tags and the F2.1 owed entry are removed.
- page-text.json: footer.copyright "© MaxBLD".
- Renderers:
  - ReportPage.tsx draws row.source after the F2 value in report-soft;
  - ReportBinding.tsx draws it in the lot_facts case (:356-360);
  - the phone copyright role is already drawn (:369).
- Regenerate, each followed by --check:
  - seed-report-v2.mjs;
  - report-schema.mjs --write;
  - src-sql-ledger.mjs;
  - report-capture.ts;
  - report-page-capture.ts (the landing fingerprint first);
  - npm run system-map;
  - rule-lists.mjs page --write.

C2, part 2a: Options 1 and 2 rows, words and the version line.
- Version line, both columns (grounder item 2):
  - seed-report-v2.mjs declares bylaw_version (source bylaw_resolution_lots:table_version, rule version_line).
  - read-stored.ts:
    - PARCEL_SQL gains (SELECT encode(l.table_version,'hex') FROM bylaw_resolution_lots l WHERE l.parcel_id = parcels.id) AS table_version. The column is bytea since migration 295:36.
    - RESOLUTION_SELECTED becomes ['resolved_at','table_version'].
    - RESOLUTION_COLUMNS also takes resolved_at whenever a version_line binding exists, so the date is present even if the footer binding ever goes.
    - Why the parcels statement and not the hex table_version STAMP_SQL already reads (:60, into LotStamp.table_version, project.ts:59): readLotFacts is the one read that report-compute.ts also shares (read-stored.ts:186-188), and FE-64 put its column in the same place.
  - format.ts: VERSION_RULE = 'version_line'.
  - project.ts:
    - the guard (:156) becomes both ways: (kind === 'bylaw_resolution_lots') === (rule is data_date or version_line); data_date only with column resolved_at; version_line only with column table_version;
    - the known-rules line (:159) gains VERSION_RULE;
    - a branch beside the data_date branch (:388): date = formatDataDate(lot.columns.resolved_at, formatDateDmyFixed), ver = first 8 of lot.columns.table_version; only when both exist, value = page text panel.size.ver "Calculated {date} · by-law data version {version}"; otherwise no value (the dash).
  - Spec 135: a dated note on the FE-64 row records the second member table_version (Spec 126 :782 "a member"). No new id. binding-sources.json is not edited in C2.
  - o1 and o2 size.panel.ver are bound and their tags removed.
- o1 and o2 sheet rows:
  - three lot rows: labels lot.heritage, lot.ravine, lot.corner; values bound to is_heritage_designated, is_in_ravine_protection_area, is_corner_lot with rule yes_no; keys o1.row.heritage and so on;
  - B9.21: label row.buildable_width "Buildable width", value front_rear_wall_width_m, rule len_ft_m_paren;
  - B9.14: label row.front_setback becomes row.front_yard "Front yard", then a content part row.estimated "(estimated)", brief B9.14.1, joined to the B9.14 row by its sub-id. This is the form task-132 :435 and :1038 plan; task-518 now builds the join in both renderers first.
  - B7 cost.sub becomes content tile.cost.sub "(estimate)".
  - Owed R+15, B9.21 and B9.14.1 (o1, o2) and the cost.sub and ver tags are removed.
- Every row.front_setback site (grounder item 4; at 0f7da1866, re-grepped at launch):
  - report-page.json :881 (o1) and :1571 (o2): content becomes row.front_yard. These are the only two parts using the key.
  - page-text.json:19: the key row.front_setback "Front setback" is removed, and row.front_yard "Front yard" is added. No other part uses the old key.
  - report-presentation.json:299: regenerated by the seed.
  - web_landing.sample.json :1135, :1804, :2916, :3552, :4188, :4824: each "content": "row.front_setback" becomes "row.front_yard" by hand, before the capture.
  - The fixtures under src/tests/fixtures/report-page/ are rewritten by report-page-capture.ts.
  - Test grep at this head: no file under src/tests or mobile/__tests__ names row.front_setback; violations.test.ts:355 is a different column. The lane re-greps.
- Same regenerations as C1.

C3, part 2b: notes and counts.
- page-text.json, the fixed notes (grounder item 8):
  - panel.note.front_estimated "The front yard depth is estimated; a survey confirms it.";
  - panel.note.simple_box "The house is worked out as a simple box on the lot.";
  - panel.note.storeys "Storeys are counted from the height and a minimum ceiling height.";
  - panel.note.narrowest "The front and rear walls are taken at the narrowest width of the lot." (o2 only, B-current.html:1845);
  - panel.note.exception "This lot is in zoning exception area x{number}; some of its rules may replace the base rules.";
  - panel.notes_h "Notes ({count})";
  - tile.size.count "({count} details)".
- report-page.json, o1 and o2 notes, in v3 order, each role size.panel.notes, brief B9:
  - (a) the existing reason value part (permitted, reason_text), with when reason_<o>;
  - (b) the fixed content notes;
  - (c) one value part bound to exception_number (the declared field), rule exception_note, when lot_exception.
- Flags: lot_exception, reason_o1, reason_o2 join report-page.json flags. project.ts sets them beside the nbr flags (:426-430), from the lot's exception_number and the reason sentence. fe.41: no data gives no part.
- format.ts: EXCEPTION_NOTE_RULE = 'exception_note', a producer rule in the data_date form. Its page text is filled by project.ts.
  - The guard: exception_note binds exception_number only.
  - :159 gains it.
- Counts:
  - size.count (B6) and size.panel.notes_h (B9) become content parts with fill: details and fill: notes;
  - core.ts widens the existing fill mechanism (:563-575, summary fill: count) to option sections: after an option section is built, fill notes is the number of its built size.panel.notes parts; fill details is the number of its built size.row.label parts plus that notes number;
  - no field is declared and no flagged rule is bound, so fe05_flagged_rules stays at 15 and its pin does not move;
  - the two new rules (version_line, exception_note) are not in the flagged list. The lane confirms (grounder item 9).
- The renderers draw size.panel.notes as a list (web: an ol of T parts; phone: one P.text per part). ReportPage.tsx:144 today uses one().
- The two five-notes owed entries (o1, o2) are rewritten to note 1 only, tagged "NO TASK (no stored field holds the floor-area limit sentence)" (grounder item 7). The B6 and notes_h tags are removed.
- Same regenerations.

C4: review records and MF-121.json, then the two-commit close. The queue row is the orchestrator's.

3. Tests, written first (red at the parent of their commit, then green)

C1:
- New lock report-neighbourhood-source.logic.test.ts (the report-footer-date form):
  - the kind with FE-66, migration_column, table neighbourhoods;
  - the committed field, with RS-1 green;
  - RED: a member that is not a neighbourhoods column fails RS-1;
  - RED: the same member under parcels fails;
  - F16 is bound with rule text and not pending;
  - the parcels statement joins n.id = parcels.neighbourhood_id; RED: a planted statement joining n.neighbourhood_id;
  - null sends no value;
  - RED: neighbourhoods with a rule other than text is refused by pageBindings.
- report-binding: the sources pin goes from nine to ten (:52-55), with a dated comment.
- report-shell-fields, customer-report-read (planted row gains neighbourhood_name) and surface-conformance are re-pinned.
- report-page.logic: F2.1 is placed; G4 is content. RED plant: a copyright text that differs from the shared footer's footer.copyright (static-page.json) fails, so the two copies cannot drift (the RR-0773 item 1 form).
- mobile reportPage.behaviour: the footer shows "© MaxBLD"; "City lot record" shows.
- task-345 E-GAP and TG4 (grounder item 6, re-derived; 518 first): rows 171 → 168, gaps 142 → 139, with a task 93 → 90, NO TASK 49, retirements 6, not a gap 23. TG4: 75 → 74 (lot 1 → 0). The E-GAP line "The Neighbourhood row reads task-518" becomes "the face Sides row reads task-520".

C2:
- report-footer-date: "the committed declaration: one field" (:52) becomes two fields, with a dated comment.
- New tests:
  - RED: data_date on table_version is refused;
  - RED: version_line on resolved_at is refused;
  - RED: version_line on parcels is refused.
- format.logic: "Calculated 11 Nov 2026 · by-law data version 4e7ea5d1" from a planted row (resolved_at, table_version hex "4e7ea5d17e90…"); the Toronto day at midnight; either column null gives no value.
- admin-report-preview-live "the page rules … are exactly the rules the page table binds" gains version_line. Its second move, exception_note, is in C3; both re-pins are written here (trap 1).
- report-page.logic:
  - o1 and o2 lot rows, B9.21 and B9.14.1 placed, and B9.14 reads row.front_yard;
  - the o1 and o2 pending sets shrink by name;
  - RED: a page-text key row.front_setback that comes back.
- report-page.ui and the mobile goldens via the captures.
- reportPage.behaviour: "(estimated)" is on the Front yard row.
- E-GAP: 168 → 158 rows, gaps 129, with a task 80, NO TASK 49.
- TG4: 74 → 68 (o1 10 → 7, o2 11 → 8).

C3:
- report-page.logic:
  - the count on a planted A0175-like tree: o1 "(21 details)" and "Notes (4)" with an exception number, "Notes (3)" without one;
  - RED: one extra note part, and the count moves;
  - RED: a fill on a non-content part fails assertPage.
- customer-report-read: the flags lot_exception, reason_o1 and reason_o2 join the response flags pin once, with a dated comment.
- admin-report-preview-live rules pin gains exception_note.
- E-GAP: 158 → 154 rows, gaps 125, with a task 74, NO TASK 51. TG4 stays 68: the two owed entries stay and are rewritten.
- Kept green:
  - canaries a to f;
  - report-no-maths;
  - the FE-05 pin of 15;
  - the report-favourite word lock;
  - the --check drift test;
  - the mobile suite.

4. Data sources (trap 8)
- neighbourhood_name: neighbourhoods.name through parcels.neighbourhood_id, read at page request in readLotFacts, which the admin preview, the customer read and the one-lot compute share. It holds a value when the link step has placed the lot's centroid in a polygon on that database, and is null outside every polygon.
- Version line: the lot's one bylaw_resolution_lots row (resolved_at, table_version). It holds a value after the by-law results step has run for the lot.
- Flags: lot_exception follows parcels.exception_number. reason_<o> follows the producer's own not-evaluated reason.

5. Size (GUESS, on the review's -U3 basis, rule-lists.mjs:39; precedents: FE-64 8bfca734b 107,195; task-497 fold 91,712; task-491 fold 128,259)
| Part | Commit | Characters |
|---|---|---|
| 1 | C1: Neighbourhood kind, register row, lock, ledger, read, producer, F2.1, G4, pins, generated | 90,000-110,000 |
| 2a | C2: version line, rows, words, front_yard sites, join | 55,000-75,000 |
| 2b | C3: notes, flags, counts, list rendering | 35,000-50,000 |
| Total | | 180,000-235,000 |
Over 160,000. At plan-prep, if measured over, the orchestrator takes one size ruling (Spec 137 §7.1; RR-0688 item 1): a 240,000 stop in three parts, as RR-0803 did for task-132.
Time: GUESS two to three lane days.

6. Output review: per Spec 08 :359, plus a Self-checklist (00_engineering_standards.md:288). Regression Guardian on the project.ts guard change, the front_setback key removal and the fill widening.

7. Collisions and notes
- task-503: its card :482 (note 5, "do not bind them in this card") and :495 (the o1 and o2 Front yard "(estimated)" part, "uses the sub-id row join that task-132 builds") are superseded by task-518. task-518 builds the o1 and o2 part and the join. The orchestrator notes task-503.
- task-132:
  - task-518 creates row.buildable_width, row.front_yard, row.estimated and the B9.14.1 join first. task-132 :435, :514, :606, :669, :720, :1038 and :1039 drop their creation and reuse them.
  - task-132:134 "as on Option 2" now means bound (version, counts, notes).
  - task-132:179 B9.22 belongs to task-520.
- task-519: FE-67 for it. Its :61 "By-laws that apply list (task-518)" becomes task-520. Its :73 SW-RETIRE-OP1 line about B16 is moot (RR-0868). It re-derives E-GAP and TG4 after this card.
- task-345: before its launch, its tag table (card :173, :201, :203) should name task-520 for the face Sides parts and the o1 and o2 B9.22 owed entries, and task-521 for RR.2 and OS.1. Both cards exist on the board, so TG2 passes. If that is not done, task-518's C1 retags them. The figures above count them as tasked either way.

8. Switch points: none open. OP-1 is ruled by RR-0868: nothing retired in task-518. E2 and E3 are written in as rulings (sections 2 and 3).

Known traps block:
1: applies, section 3: E-GAP and TG4 move in C1, C2 and C3; the preview rules pin moves in C2 and C3. Every re-pin is written in its own commit.
2: applies, section 2 regenerations and the Files line: decl and presentation (seed-report-v2.mjs), schema doc and sample (report-schema.mjs), SQL ledger (src-sql-ledger.mjs), rule map and Spec 136 (generate-surface-handbook.mjs), report and page goldens (report-capture.ts, report-page-capture.ts), system map, rule-lists page.
3: applies, sections 2 and 4: messages name the register rows in words, and the FE id follows its own pattern (cite-parse.mjs:31). Trailers: Task task-518, McFrontend-Task MF-121, Operator-Ruling.
4: applies, section 0: cites re-read at 0f7da1866. Files held by the running task-503 are cited by name; the asked site lines are marked "at 0f7da1866" and re-grepped at launch.
5: applies, C1 to C3: every new page-table key (neighbourhood, o1 and o2 lot rows, buildable width, version) updates the response fixtures, page goldens and landing-sample fills through the captures, plus the six hand edits of the landing sample.
6: not applicable, no new file under any chk3 component glob; both renderers are edited in place and the new lock test sits under src/tests.
7: applies, section 3: the red tests found by grep are on the Files line: binding, footer-date, shell-fields, conformance, customer-read, preview rules, report-page logic and ui, format, mobile behaviour and goldens, E-GAP and TG4.
8: applies, section 4: Neighbourhood needs the link step; the version line needs a by-law results row; each flag names its source.
9: applies, section 2: response fixtures carried over unchanged are rewritten only by report-capture.ts and report-page-capture.ts, the named writers.
10: applies, the Description: the Files line is written once.
11: applies, section 2: prereg (C0) and panel (C4) are each written once, last.
12: applies, the Description layout line: 375 px wraps, a numbered notes list, a single column on tablet and wide.
13: applies, the Description: null shows the dash (FE-64 form); absent notes give no part (fe.41); "(estimate)" is from open-questions.md:1087; "© MaxBLD" is the shared footer's own text.
14: applies, Not in scope and section 7: RR-0742 item 2 Neighbourhood, dead task-127 and task-128 items, task-503 notes :482 and :495, and note 1 not built and named.

Acceptance:
- About this lot on A0175 shows a neighbourhood name, and a lot with no neighbourhood shows the dash.
- "City lot record" shows beside Lot size.
- The phone footer reads "© MaxBLD".
- Options 1 and 2 sheets show Heritage, Ravine protection area, Corner lot and Buildable width.
- Options 1 and 2 show "Front yard … (estimated)" and no "Front setback".
- Options 1 and 2 sheets end "Calculated <date> · by-law data version <8 hex>".
- Options 1 and 2 tiles read "Cost to Build (estimate)".
- Options 1 and 2 show their fixed notes, the exception note only on an exception lot, and "Notes (N)" equal to the notes shown.
- The tile reads "(N details)", equal to the rows shown plus the notes shown.
- The generated gap table reads 154 rows: 125 gaps, 74 with a task, 51 NO TASK, 6 retirements, 23 not a gap (re-derived at launch).
- Every named test went red at the parent, then green, and the station suite passed.

Questions: none, except one size ruling if plan-prep measures over 160,000 (recommended: a 240,000 stop in three parts, the RR-0803 form).
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
DATED NOTE 2026-12-07 (board record by the orchestrator): PLAN-518-v2 posted (the kept card after the split). Card F (task-518) measured too big for one card at the planner check (~/Buildo-scratch/lanes-20261207/mcreport518/grounder-planner-check.txt section 2). The operator ruled option A (RR-0871): Sides and the By-laws that apply list are task-520, which runs after its parent task-518; the This-lot box and the phone options sheet are task-521 under his section ruling RR-0864 (the orchestrator's reading, recorded in RR-0871). The grounder ruled the planner's other two questions answered (the protected-file sign-off by RR-0866 and RR-0867 item 1; the counts by draft v3, RR-0794 and RR-0867 item 3) and the retire switch settled by RR-0868 (nothing retired). The three plans were handed back together by the task-518 planner (planner-handback-v2.txt in the same folder). The card title is left as created, so the card file name on the Files line holds. Planning only: launches after task-345 folds (RR-0863), task-518 first.
<!-- SECTION:NOTES:END -->
