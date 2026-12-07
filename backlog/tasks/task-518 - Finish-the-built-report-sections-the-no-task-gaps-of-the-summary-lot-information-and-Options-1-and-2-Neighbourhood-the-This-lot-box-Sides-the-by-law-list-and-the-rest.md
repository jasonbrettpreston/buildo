---
id: TASK-518
title: >-
  Finish the built report sections: the no-task gaps of the summary, lot
  information and Options 1 and 2 (Neighbourhood, the This-lot box, Sides, the
  by-law list and the rest)
status: BUILT
assignee:
  - '@lane-mcreport518'
created_date: '2026-12-07T15:46:00Z'
updated_date: '2026-12-07T23:13:00Z'
labels:
  - LANE-REPORT
  - McFrontend
milestone: m-3
dependencies:
  - TASK-345
  - TASK-503
references:
  - docs/reports/reviews/task-518/GROUNDER-PLAN.md
  - docs/reports/reviews/task-518/TRIAGE-PLAN.md
  - docs/reports/reviews/task-518/seat-integration-1.md
  - docs/reports/reviews/task-518/seat-reality-check-1.md
  - docs/reports/reviews/task-518/seat-regression-1.md
  - compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:mobile-90 docs/specs/03-mobile/90_mobile_engineering_protocol.md
  - compliance:mobile-98 docs/specs/03-mobile/98_mobile_testing_protocol.md
  - compliance:mobile-99 docs/specs/03-mobile/99_mobile_state_architecture.md
  - compliance:step-132 docs/specs/01-pipeline/132_step_standard_handbook.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
  - >-
    compliance:ms-1 backlog/milestones/m-3 -
    increment-1·d-detached-house-+-shared-report-page-.md
  - docs/reports/lanes/2026-12-07/mcreport518/REPORT.md
  - docs/reports/lanes/2026-12-07/mcreport518/GROUNDER.md
  - docs/reports/lanes/2026-12-07/mcreport518/TRIAGE.md
priority: high
type: build
ordinal: 1007
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Card F (MF-121), approved by the operator on 2026-12-07 (RR-0867 item 1). It is cut by section (RR-0864). After its plan review round 1 it keeps the footer and lot information (C0 and C1 of PLAN-518-v2); the Options 1 and 2 size sheet (C2 and C3) moved to task-522 (MF-127), by the grounder's note (a) of Godwit-Rule-P518 (docs/reports/reviews/task-518/GROUNDER-PLAN.md:16) and the orchestrator's Reading under RR-0864 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4621). Sides and the By-laws that apply list are task-520 (RR-0871). The summary rail and the 8 Possibilities sheet (the This-lot box and the phone options sheet) are task-521 (RR-0864; RR-0871 Reading). Dead task-128 (GAP.5: neighbourhood) joins this card with the dead label, in the RR-0863 item 1 form; dead task-127 (GAP.4: version line, disclosure_count, B9.23) joins task-522.

type: build

What a person sees:
- About this lot:
- Neighbourhood shows the lot's stored neighbourhood name in place of "Not yet available", shown as stored (a City name with a trailing "(NN)" shows it).
- A lot outside every neighbourhood polygon (parcels.neighbourhood_id null, migration 196:23) shows the dash, the FE-64 no-value form, never a sample.
- "City lot record" (the existing page text sheet.now, page-text.json:73) sits after the Lot size value. The F2 row always shows the City's parcels.lot_size_sqm, as stored; no cross-field maths is shown (frontage × depth is never compared with the lot size on screen). An owner's entered size keeps its own section (C2 of the page).
- Footer, phone: "© MaxBLD". The web already shows it through the shared footer (ReportPage.tsx:281-310).
- Layout:
- 375 px: "City lot record" wraps under the Lot size value; the neighbourhood name wraps inside its row.
- Tablet and wide: the same single column as today.

Scope:
1. Neighbourhood through one new source kind, neighbourhoods:
 - resolver migration_column, table neighbourhoods, file migrations;
 - the member text names the join neighbourhoods.id = parcels.neighbourhood_id (neighbourhoods.id is the serial key, migration 013:5; parcels.neighbourhood_id is that id, 196:8, :23; the City id neighbourhood_id at 013:6 is the wrong key; name is at 013:7);
 - read inside the one static parcels statement;
 - an explicit producer branch; kind neighbourhoods binds rule text and column name only;
 - register row FE-66, its policy-ledger row and the panel MF-121 (first written with the source, Spec 126:782).
2. F2.1 "City lot record" and G4 the phone copyright as content parts.
3. The task-345 tag table follows the split: the face Sides parts and the o1 and o2 B9.22 owed entries are tagged task-520, the summary entries RR.2 and OS.1 task-521, unconditionally; task-345's P1 plant is re-pointed off the F2.1 owed entry.
4. Each closed gap removes its task-518 tag or owed entry in the same commit, and that commit re-runs node scripts/analysis/report-schema.mjs --write (task-345 R6).

Not in scope:
- The Options 1 and 2 size sheet (the lot rows Heritage, Ravine protection area, Corner lot; Buildable width; Front yard with "(estimated)"; the version line; "Cost to Build (estimate)"; the fixed notes, the exception note and the two counts): task-522.
- Sides and the By-laws that apply list (task-520).
- The summary rail and the 8 Possibilities sheet (task-521). The Option 1 and 2 "Max build size details" sheet is not task-521's; it is task-522's.
- Note 1, the floor-area limit sentence (B-current.html:1810): task-522 rewrites its owed entry.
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
- Runs before task-522, task-519 and task-521; task-520 runs after task-522; task-132 (re-planned) after them.
- No dev data run.

Element ids delivered: F16, F2.1, G4.

Files: backlog/tasks/task-518 - Finish-the-built-report-sections-the-no-task-gaps-of-the-summary-lot-information-and-Options-1-and-2-Neighbourhood-the-This-lot-box-Sides-the-by-law-list-and-the-rest.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-121-1.json, docs/reports/panels/MF-121.json, scripts/surfaces/_schema/binding-sources.json, docs/reports/policy/policy-ledger.json, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, scripts/surfaces/_schema/surface-rule-map.json, docs/specs/02-web-admin/136_mcfrontend_handbook.md, docs/reports/red-evidence/MF-121/, scripts/surfaces/_schema/report-page.json, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/seed-report-v2.mjs, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/_schema/report-presentation.json, src/lib/report-projection/read-stored.ts, src/lib/report-projection/project.ts, src/components/report/ReportPage.tsx, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/lib/schemas.ts, scripts/steps/_schema/src-sql-ledger.json, docs/reference/maxbld-report-v2-schema.md, docs/reference/maxbld-report-v2.sample.json, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, docs/specs/00-architecture/00_system_map.md, docs/reports/generated/rule-lists-by-kind.md, src/tests/surfaces/report-neighbourhood-source.logic.test.ts, src/tests/surfaces/report-binding.logic.test.ts, src/tests/surfaces/report-shell-fields.logic.test.ts, src/tests/surfaces/surface-conformance.logic.test.ts, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/report-page.ui.test.tsx, src/tests/customer-report-read.logic.test.ts, src/tests/customer-report-compute.logic.test.ts, src/tests/report-schema.logic.test.ts, mobile/__tests__/reportPage.behaviour.test.tsx, mobile/__tests__/reportScreens.golden.test.ts, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/, mobile/__tests__/fixtures/surfaces/, scripts/steps/_schema/consumer-registry.json, docs/specs/01-pipeline/57_source_neighbourhoods.md, docs/specs/01-pipeline/65_enrich_parcels.md, docs/specs/01-pipeline/67_maxbuild_bylaw_derivation.md, docs/specs/01-pipeline/78_optimal_lot_configuration.md, mobile/src/constants/reportPage.ts

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md):
- RR-0867 (:4599): "1. Approved - for the new task F - ensure it has a lane assigned, dpenedancies and our leanrings above ... 3. scope - yes". Ruled: scope = what v3 draws plus later rulings.
- RR-0866 (:4597): "We have a nieghborhood table - every lot has an neighborhood id. For me this is the only gap."
- RR-0871 (:4607): "A lable the lane and priority aw aell as everything else and ensure it runs after the parent task." Ruled: Sides and the By-laws list leave for the new by-law card.
- RR-0868 (:4601): "TASK 345 recommendations approved." Ruled: the rows v3 does not draw are kept and marked not a gap; nothing retired.
- RR-0864 (:4589): by section. The split of task-518 into task-518 and task-522 is the orchestrator's Reading under it (:4621), not an operator ruling.
- RR-0794 (:4170): draft v3 is the approved design.
- RR-0664 (:3400): "1. Go 2. why is this protected? What are you talking about. approved". This is the protected-file sign-off form.
- RR-0742 (:3845) item 2 (the neighbourhood name was not brought in on task-489); RR-0866 now asks for it.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 About this lot on A0175 shows a neighbourhood name, and a lot with no neighbourhood shows the dash.
- [x] #2 "City lot record" shows beside Lot size.
- [x] #3 The phone footer reads "© MaxBLD".
- [x] #4 The generated gap table reads 168 rows: 139 gaps, 90 with a task, 49 NO TASK, 6 retirements, 23 not a gap (re-derived at launch after task-345 folds).
- [x] #5 The executable McFront proof canaries a to f pass (mcfront-proof.infra.test.ts; fe.15).
- [x] #6 Every named test went red at the parent, then green, and the station suite passed.
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [x] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [x] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [x] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [x] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [ ] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [x] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [ ] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [x] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [ ] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
PLAN-518-v3. It replaces v2. It folds round 1 of the plan review (Godwit-Rule-P518, docs/reports/reviews/task-518/GROUNDER-PLAN.md): every CONFIRMED and CONFLICT finding that touches C0 and C1, and notes (a), (g) and (i). The C2 and C3 text moved to task-522 (PLAN-522-v1) unchanged except for its own folds. It also carries the fold check step 1 edits (grounder-foldcheck-step1.txt section (B), PLAN-518-v3 items 1 to 5, and the Q3 ruling of section (A)) and the step 1b cosmetic (grounder-foldcheck-step1b.txt section (B)).

Replaced sentences (stated rule 13):
- Replace section 5 "Over 160,000. At plan-prep, if measured over, the orchestrator takes one size ruling (Spec 137 §7.1; RR-0688 item 1): a 240,000 stop in three parts, as RR-0803 did for task-132." with the per-file basis table of section 5 (mobile-90#3, ms-1#2, integration#8, plan-protocol#5; note (a)).
- Replace the Questions line "Questions: none, except one size ruling if plan-prep measures over 160,000 (recommended: a 240,000 stop in three parts, the RR-0803 form)." with the Questions line below.
- Replace section 7 "If that is not done, task-518's C1 retags them. The figures above count them as tasked either way." with the unconditional retag of C1b (integration#5).
- Replace trap 5 "plus the six hand edits of the landing sample" and trap 9 "response fixtures carried over unchanged are rewritten only by report-capture.ts and report-page-capture.ts" (integration#2, #10, error-paths#6).
- Replace trap 11 "prereg (C0) and panel (C4) are each written once, last" (integration#6).
- Replace section 1 "report-binding: the sources pin goes from nine to ten (:52-55), with a dated comment." with the pin-update form of section 3 (ms-1#6).
- Replace "the readLotFacts loop (:195)" with ":194" and "name exists at 013:5" with "013:7" (cites re-read at 5784c2010, trap 4).
- Fold check step 1 (B) 518 item 1: replace "Board head ad881c00853907880760ebda58c7457a4c318cc7. Files the running task-503 changes (its Files line, task-503 card :86: report-page.json, page-text.json, report-presentation.json, report-v2.decl.json, web_landing.sample.json, report-page.logic and ui tests, admin-report-preview-live, customer-report-read, Spec 126) are cited by name and key; their line numbers are marked "at ad881c008" and re-grepped at launch after task-503 folds." and trap 4's "files the running task-503 changes are cited by name, their lines marked at ad881c008 and re-grepped at launch" with the head sentence in section 0.
- Fold check step 1 (B) 518 item 2: replace "F16 value (:2903-2907)" with ":2916-2921", "after F2's value (:2724-2730)" with ":2737-2748", "G4 (:2938-2943)" with ":2955-2960", and "(the T8 form, :336-360)" with "(the T8 form, from :352)".
- Fold check step 1 (B) 518 item 3: the C1a projection bullet ("the projection: a planted row with neighbourhood_name sends it as stored …") is removed from C1a and placed under C1b.
- Fold check step 1 (B) 518 item 4: replace "report-shell-fields: PARCEL_SQL (:114-129) also holds the neighbourhood subselect, keyed on neighbourhoods.id." with the STORED_SOURCE sentence of section 3.
- Fold check step 1 (B) 518 item 5: replace "Questions: none for the operator (RR-0839). One for the grounder: section 5 cuts C1 into C1a and C1b so each review part stays near 80,000 characters (GUESS 45,000-60,000 and 35,000-50,000)." with the Questions line below.
- Fold check step 1 (A) Q3: replace the C1b retag bullet's "every face Sides part and the o1 and o2 B9.22 owed entries that still read task-518 read task-520; the summary entries RR.2 and OS.1 read task-521. The launch grep lists them; if task-345 already tagged them, the grep is empty and the retag is recorded as already done." with the extended backstop of C1b, and the launch step "Grep the committed page table for every tag that still reads task-518 and list them (the input of the C1b retag, integration#5)" with its extended form in section 0.
- Fold check step 1b (B) 518 cosmetic: replace "2. task-503 folds." in the §0 Order list with "2. task-503 folded (43b61c2ab)."

Known traps: Spec 137 §7.6 sha256:dd765dcdab10

0. Head, order, launch
- Board head 5784c2010; task-503 is folded (43b61c2ab) and its changes are in HEAD; every line cite is re-read at 5784c2010 and re-grepped at launch.
- Order:
1. task-496 runs its database job.
2. task-503 folded (43b61c2ab).
3. The push.
4. task-345 launches and folds.
5. task-518 (this card).
6. Then task-522 (Options 1 and 2 sheet), task-519 and task-521, then task-520 (after task-522), and task-132 (re-planned), in the orchestrator's lane order. Each later card re-derives E-GAP and TG4 at launch.
- STOP at launch if task-345 or task-503 has not folded.
- Launch steps, each recorded in the lane report:
- Re-read "Next free id" (Spec 135:17, FE-66 at this head). task-519 then takes FE-67 and task-520 the next.
- Re-derive E-GAP (report-schema.logic.test.ts) and TG4 (report-page.logic.test.ts), which task-345 adds and which do not exist at this head, from the folded task-345 figures, and re-stamp the gap Acceptance line below (mobile-98#6).
- Re-read Spec 126 §11b.3 (126:971) and §11b.7 (126:1054), the MaxBLD page row and its rules, as fe.53 asks (Spec 136:190, which still names :963 and :1032), and record what was read (surface-136#8).
- Grep the committed page table for every tag that still reads task-518 and list them: the Sides, B9.22, RR.2 and OS.1 entries (integration#5) and any item that is task-522's (grounder Q3 backstop); this is the input of the C1b retag. Also list the P1 plant line task-345 committed.
- Re-grep every line cite in section 2.

1. Rules quoted first (DoD #1)
- Spec 126 §5.0 (126:373): "There is one source, and everything else is emitted from it."
- Spec 126:782: "Adding a source or a member needs a register row and a panel."
- FE-05 (Spec 135:27): no maths in the UI.
- FE-64 (Spec 135:86): the precedent for a stored source kind with its own table.
- FE-65 (Spec 135:87): the precedent for a new source kind with its own FE row and a pin bump.
- fe.41: a part with no data gives no part.
- Spec 08 §11.3: both directions.
- Spec 137:209: "A review range stays within about 80,000 characters of diff per part, two parts at most, no phases; a larger piece is its own card (RR-0688 item 3, RR-0690 decision 5, RR-0691); a size ruling is made once per card (RR-0688 item 1, RR-0702)."
- 124a R-IZ (:988).
- Principles served: accurate (the stored name or the dash, never a sample), single source (one source kind, one parcels statement), observable (the register row, the panel, the red evidence), understandable (the City lot record words).

2. Changes, per commit

C0: prereg-MF-121-1.json, alone with the card file.

C1a (review part 1): the neighbourhoods source kind.
- binding-sources.json:
- kind neighbourhoods {register FE-66, member "the name column of the neighbourhoods row whose id is parcels.neighbourhood_id; read inside the page producer's one static parcels statement", resolver migration_column, table neighbourhoods, file migrations};
- one dated note in $comment;
- no other kind or member kind.
- report-schema.mjs is not edited: :95 and :172-174 already resolve a non-parcels table's migration columns, and name is at 013:7.
- policy-ledger.json: {rule chk3-binding-source, item binding-sources.json, ruling MD:2026-12-07:4599, quote "Approved - for the new task F"}.
- The commit trailer is "Operator-Ruling: RR-0867 (MD:2026-12-07:4599, …), RR-0866 (MD:2026-12-07:4597, …)".
- The row shape follows scripts/analysis/policy-checks/lib.mjs:54-65; the trailer rule is :91-94.
- docs/reports/panels/MF-121.json: the first panel, in this commit, beside binding-sources.json (Spec 126:782; chk3 flags a staged binding-sources.json; precedents wrote the panel in the same commit) (integration#6).
- Spec 135:
- the FE-66 row (ruling, lock src/tests/surfaces/report-neighbourhood-source.logic.test.ts, red evidence docs/reports/red-evidence/MF-121/neighbourhood-source-lock-red.txt);
- the Next free id line goes to FE-67 by dated note;
- generate-surface-handbook.mjs then rewrites surface-rule-map.json and Spec 136.
- seed-report-v2.mjs declares the field neighbourhood_name, path parcel.neighbourhood.name, source neighbourhoods:name, rule text.
- The path is outside parcel.lot.*, so the report-schema.logic pin at :210 is not touched. The lane confirms by grep.
- read-stored.ts:
- PARCEL_SQL (:44-53) gains (SELECT n.name FROM neighbourhoods n WHERE n.id = parcels.neighbourhood_id) AS neighbourhood_name; the join is on the serial key neighbourhoods.id (013:5), at most one row;
- beside PARCEL_COLUMNS (:37) and RESOLUTION_COLUMNS (:39) it gains NEIGHBOURHOOD_COLUMNS (bindings of kind neighbourhoods) and NEIGHBOURHOOD_SELECTED = ['name'], with its load-time check in the RESOLUTION_SELECTED form (:58-59);
- the readLotFacts loop (:194) copies p.neighbourhood_name into columns['neighbourhoods.name'], keyed with the table prefix so it cannot collide with a parcels column.
- project.ts:
- the Source union (:103) gains {kind: 'neighbourhoods'; column};
- the kind check (:150) and the source construction (:151) accept it;
- a guard: kind neighbourhoods binds rule text only and column name only (regression#4);
- an explicit branch before the text-rule branch (:394): raw = lot.columns[`neighbourhoods.${column}`], then formatTextRule('text', raw) (format.ts:80). Today :396 reads lot.columns only for parcels, and the catalogue path after it would show nothing.
- Null, an empty or a whitespace name sends no value; core.ts:531 then builds the value part with the dash (fe.41 does not apply to a value part).
- Regenerate, each followed by --check (section 6): seed-report-v2.mjs; report-schema.mjs --write; src-sql-ledger.mjs; generate-surface-handbook.mjs; npm run system-map.

C1b (review part 2): the lot section, the footer and the tags.
- report-page.json (at 5784c2010; re-grepped at launch):
- F16 value (:2916-2921) goes from pending to field neighbourhood_name, key lot.neighbourhood.value, rule text;
- F2.1, a new lot_facts part after F2's value (:2737-2748), role row.source, content sheet.now, brief F2.1; kinds.lot_facts gains row.source. F2.1 passes the brief pattern (report-page.schema.json:27) as it stands; the pattern change is task-522's;
- G4 (:2955-2960) goes from pending to content footer.copyright;
- F16's and G4's task-518 tags and the F2.1 owed entry are removed (task-345 R6);
- the retag, unconditional (integration#5), extended as the backstop (grounder Q3): every face Sides part and the o1 and o2 B9.22 owed entries that still read task-518 read task-520; the summary entries RR.2 and OS.1 read task-521; any item that still reads task-518 and is task-522's (the C2/C3 items of v2) reads task-522. The launch grep lists them; if task-345 already tagged them, the grep is empty and the retag is recorded as already done.
- page-text.json: footer.copyright "© MaxBLD" (the shared footer's own text: SEARCH_CONTENT through pickFooterText, footerNode.ts:20-24), with a dated note. The other two content keys already exist: sheet.now "City lot record" (:73) and lot.neighbourhood "Neighbourhood" (:139) (step-132#3).
- Renderers:
- ReportPage.tsx lot_facts (:384-397) draws row.source after the F2 value in text-report-soft, joined by brief only (F2.1 is a sub-id of F2, the ofRow form at :45);
- ReportBinding.tsx draws it in the lot_facts case (:356-360) after the F2 value, through the same brief join as groupRows (:111), and marks it placed (the done() check at :124-131 throws otherwise);
- the phone copyright role is already drawn (:369);
- mobile/src/lib/schemas.ts is checked and stays unchanged: ReportPagePartSchema (:406) keeps role, brief, kind and text, and F2.1 carries no other member (mobile-90#1).
- Landing sample, the illustrative block only, by hand (integration#2):
- sections.lot "row.value#F16" "Sample Park" stays: it now fills the bound F16 value part;
- sections.footer "copyright" is deleted: G4 is now content with the same page text, so the sample shows the page text itself;
- the landing response_fixture (:305-376) carries no lot key and gains none; F16's value comes from the illustrative fill.
- Page golden response fixtures (src/tests/fixtures/report-page/*.json, all 32 carry the lot values): each response_fixture gains "lot.neighbourhood.value" by hand (trap 5); report-page-capture.ts then rewrites rendered_tree and fingerprint.
- Regenerate, each followed by --check: seed-report-v2.mjs (presentation); report-schema.mjs --write (R6); report-capture.ts; report-page-capture.ts (the landing fingerprint first); rule-lists.mjs page --write.
- MF-121.json is updated with the page parts.

C2: review records and MF-121.json finished, then the two-commit close. The queue row is the orchestrator's.

3. Tests, written first (red at the parent of their commit, then green). Each planted parcels row is built with the file's typed row builder makeStoredParcelRow (src/tests/factories.ts:921), passing neighbourhood_name through its Record part; factories.ts is not edited (eng#3).

C1a:
- New lock report-neighbourhood-source.logic.test.ts (the report-footer-date and report-neighbours-source form):
- the kind with FE-66, migration_column, table neighbourhoods;
- the committed field, with RS-1 green;
- RED: a member that is not a neighbourhoods column fails RS-1;
- RED: the same member under parcels fails;
- the parcels statement joins n.id = parcels.neighbourhood_id; RED: a planted statement joining n.neighbourhood_id (013:6, the City id);
- RED: neighbourhoods with a rule other than text, or a column other than name, is refused by pageBindings.
- report-binding: the sources pin goes from nine to ten (:50-55), with a dated comment. It cannot be red at the parent; the red evidence records it as a pin update, and the new lock carries the red-first proof (ms-1#6).
- report-shell-fields: PARCEL_SQL (:114-129) also holds the neighbourhood subselect (C1a); STORED_SOURCE (:25) gains neighbourhoods, in C1b where F16 binds it (the test pushes 'has no stored source' for any other kind at :42).
- surface-conformance: re-pinned for the new kind.

C1b:
- report-neighbourhood-source: F16 is bound with rule text and not pending; RED: F16 with no neighbourhood value renders the dash (built page text equals states.null_value) (mobile-90#2, step-132#1).
- report-neighbourhood-source, the projection: a planted row with neighbourhood_name sends it as stored ("Annex (95)" keeps its "(95)"); RED cases: a null neighbourhood_id (the subselect gives null), an empty name and a whitespace name each send no value (regression#8, reality-check#7).
- report-page.logic:
- F2 still binds lot_size_sqm (rule area_sqft_m2_dot, key lot.size), and F2.1 is a content part (row.source, sheet.now) with no field (ms-1#4);
- G4 is content;
- every bound content key of the page table resolves to a non-empty page text (step-132#3);
- RED plant: a page-text footer.copyright that differs from the shared footer's text, pickFooterText(SEARCH_CONTENT)['footer.copyright'] (footerNode.ts:24, the source the web report footer draws), fails, so the two copies cannot drift (integration#7; the RR-0773 item 1 form);
- P1 (task-345): its plant that drops "the only owed entry holding F2.1" is re-pointed to an owed entry that stays owed through task-522: the o1 R+15.C entry (NO TASK, RR-0868), confirmed by the launch grep (integration#5);
- TG4: 75 → 74 (lot 1 → 0).
- report-schema.logic E-GAP (grounder item 6, re-derived at launch; 518 first): rows 171 → 168, gaps 142 → 139, with a task 93 → 90, NO TASK 49, retirements 6, not a gap 23. The E-GAP line "The Neighbourhood row reads task-518" becomes "the face Sides row reads task-520".
- customer-report-read: the planted row gains neighbourhood_name; the lot-columns pin (the 8bfca734b form) gains neighbourhoods.name, with a dated comment; one planted row where frontage × depth differs from lot_size_sqm shows each value as stored (reality-check#8).
- customer-report-compute: checked against the shared readLotFacts (read-stored.ts:186-194); its planted parcels row (:88-91) gains neighbourhood_name only if its pin reads the lot columns (integration#9).
- report-page.ui:
- every target: "City lot record" is in the lot section (integration#3); the copyright skip at :42 stays (the web draws the shared footer);
- 375 px (the T8 form, from :352): from the F2.1 element and from the F16 value up to the lot row, no class fixes a width or stops the wrap (ms-1#3, eng#6).
- mobile reportPage.behaviour: the footer shows "© MaxBLD" with no pending suffix; "City lot record" shows after the Lot size value; F16 with no neighbourhood shows the dash; a 375 px View case (reportChecked.behaviour.test.tsx:77 form) shows the lot row with F2.1 inside it; ReportPageViewSchema.parse keeps F2.1's role and brief (mobile-90#1, mobile-99-p1#3).
- mobile reportScreens.golden: via the capture.
- Kept green: canaries a to f (mcfront-proof.infra.test.ts); report-no-maths; the FE-05 pin of 15 (report-page.logic.test.ts:64; no rule is added); the MF-106 heart-row word lock, which scans report-page.json, report-page.schema.json and read-stored.ts (no new text there carries a user key); the --check drift tests; the mobile suite.

4. Data sources (trap 8)
- neighbourhood_name: neighbourhoods.name through parcels.neighbourhood_id, read at page request in readLotFacts, which the admin preview, the customer read and the one-lot compute share. It holds a value when the link step has placed the lot's centroid in a polygon on that database, and is null outside every polygon (196:23).
- F2 and F2.1: parcels.lot_size_sqm shown as stored beside the fixed words; no cross-field maths on screen.
- G4: the page text footer.copyright, the same words as the shared footer.

5. Size (GUESS, not measured; plan-protocol#5 search quoted: Spec 137:209 above; RR-0688 item 3 (a larger piece is its own card); RR-0803 (the task-132 size ruling, the other form); RR-0864 and its Reading at MORNING-DECISIONS.md:4621 (the split, chosen over a size ruling as in RR-0871)). The split is the answer; no size ruling is asked for this card.
Exempt globs (scripts/analysis/rule-lists.json:10-24), not counted: src/tests/fixtures/surfaces/*/*.{mobile,web,admin,pdf}.json; src/tests/fixtures/report-page/*.{mobile,web,admin,pdf}.json; src/tests/fixtures/report-page/props/*.mobile.json; mobile/__tests__/fixtures/surfaces/*.goldens.json; docs/reports/generated/127-surface-registry.md and 127-surface-review-queue.md; docs/reports/loop-records/**; docs/reports/generated/rule-lists-by-kind.md. Counted although generated: web_landing.sample.json (not exempt, :9), report-v2.decl.json, report-presentation.json, src-sql-ledger.json, the schema doc and sample, surface-rule-map.json, Spec 136, the system map.
| File | Commit | Characters (GUESS) |
|---|---|---|
| prereg-MF-121-1.json | C0 | 1,000 |
| Spec 135 (FE-66 row new; :17 line 7,760 rewritten, counted twice) | C1a | 18,000 |
| binding-sources.json (kind; $comment line 2,047 counted twice) | C1a | 4,500 |
| policy-ledger.json | C1a | 500 |
| surface-rule-map.json, Spec 136 (generated) | C1a | 3,500 |
| seed-report-v2.mjs, report-v2.decl.json | C1a | 2,000 |
| read-stored.ts, project.ts | C1a | 5,500 |
| src-sql-ledger.json, schema doc, sample, system map | C1a | 7,500 |
| new lock test, binding, shell-fields, conformance pins | C1a | 10,000 |
| MF-121.json, red evidence | C1a | 3,000 |
| Part 1 (C0 + C1a) | | 45,000-60,000 |
| report-page.json (F16, F2.1, G4, kinds, tags, retag) | C1b | 4,000 |
| page-text.json (key; $comment line 3,796 counted twice) | C1b | 8,500 |
| report-presentation.json | C1b | 500 |
| ReportPage.tsx, ReportBinding.tsx | C1b | 3,000 |
| web_landing.sample.json (illustrative, lot and footer tree, fingerprint) | C1b | 3,500 |
| schema doc, sample (R6) | C1b | 2,500 |
| tests: lock additions, report-page.logic, report-schema.logic, customer-read and compute, ui, mobile behaviour | C1b | 18,000 |
| MF-121.json, red evidence | C1b | 1,000 |
| Part 2 (C1b + C2 close) | | 35,000-50,000 |
| Total | | 80,000-110,000 |
Review parts: part 1 = C0 + C1a; part 2 = C1b + C2. The FE-64 precedent (8bfca734b) was 107,195 characters in one commit; C1 is cut at the source-kind line so each part stays near 80,000 (see Questions).
Time: GUESS one and a half lane days.

6. Output review and commands
- Per Spec 08 :359, plus a Self-checklist (00_engineering_standards.md:288). Regression Guardian on the project.ts guard and the readLotFacts change.
- Related tests on each shared module (standards 10.2): npx vitest related src/lib/report-projection/read-stored.ts src/lib/report-projection/project.ts --run (eng#2).
- Generators and the PASS line each prints (plan-protocol#4):
- node scripts/surfaces/_schema/seed-report-v2.mjs --write, then --check: "seed-report-v2 current (decl, presentation, rulings, catalogue fields reproduce from report-v2-seed/)".
- node scripts/analysis/report-schema.mjs --write ("report-schema wrote N files; …"), then --check: "report-schema current; …".
- node scripts/analysis/src-sql-ledger.mjs --write, then --check: "src-sql-ledger: fresh, N file(s) (…), closed set holds, every column is in the catalog".
- node scripts/surfaces/generate-surface-handbook.mjs --write, then --check: "[<tag>] docs/specs/02-web-admin/136_mcfrontend_handbook.md is up to date (N rules)".
- npx tsx scripts/surfaces/report-capture.ts, then --check: "report-capture checked N goldens; 0 stale".
- npx tsx scripts/surfaces/report-page-capture.ts, then --check: "page goldens current (N and the landing sample)".
- npm run system-map: "✔ Generated docs/specs/00-architecture/00_system_map.md" (no --check mode).
- node scripts/analysis/rule-lists.mjs page --write, then page --check: "rule-lists: docs/reports/generated/rule-lists-by-kind.md is current".

7. Collisions and notes
- task-522 (MF-127): takes C2 and C3 of v2 and runs after this card. It owns the page schema brief pattern, the FE-64 dated note, the task-503 launch checks and dead task-127.
- task-519: FE-67 for it. Its :135, :218 and :302 name FE-66 and renumber to FE-67 at launch (integration#11). Its :61 "By-laws that apply list (task-518)" becomes task-520. Its :73 SW-RETIRE-OP1 line about B16 is moot (RR-0868). It re-derives E-GAP and TG4 after this card.
- task-345: before its launch the orchestrator tells it that task-518 C1b re-points its P1 plant off the F2.1 owed entry and retags the face Sides parts and o1 and o2 B9.22 to task-520 and RR.2 and OS.1 to task-521 (card :173, :201, :203, :265).
- task-521: holds the summary rail and the 8 Possibilities sheet only.
- task-128 (GAP.5, neighbourhood): closed by this card (dead label, RR-0863 item 1 form). task-127 is task-522's.

8. Switch points: none open. OP-1 is ruled by RR-0868: nothing retired in task-518. No operator decision is open (RR-0839; grounder note (i)).

Known traps block:
1: not applicable, every count pin of this card (E-GAP, TG4, P1, report-binding, customer-read, conformance) moves in exactly one commit, C1a or C1b, never in both.
2: applies, section 2 regenerations and the Files line: decl and presentation (seed-report-v2.mjs), schema doc and sample (report-schema.mjs), SQL ledger (src-sql-ledger.mjs), rule map and Spec 136 (generate-surface-handbook.mjs), report and page goldens and the landing tree (report-capture.ts, report-page-capture.ts), system map, rule-lists page.
3: applies, sections 2 and 4: messages name the register rows in words, and the FE id follows its own pattern (cite-parse.mjs:31). Trailers: Task task-518, McFrontend-Task MF-121, Operator-Ruling.
4: applies, section 0: board head 5784c2010; task-503 is folded (43b61c2ab) and its changes are in HEAD; every line cite is re-read at 5784c2010 and re-grepped at launch.
5: applies, C1b: the new key lot.neighbourhood.value is added by hand to all 32 page golden response fixtures; the captures rewrite only rendered_tree and fingerprint; the landing illustrative block is hand-edited (F16 kept, footer copyright deleted) and the landing response_fixture gains no key.
6: not applicable, no new file under any chk3 component glob; both renderers are edited in place and the new lock test sits under src/tests.
7: applies, section 3: the red tests and count pins found by grep are on the Files line: lock, binding, shell-fields, conformance, customer-read and compute, report-page logic and ui, report-schema E-GAP, mobile behaviour and goldens.
8: applies, section 4: Neighbourhood needs the link step and is null outside every polygon; F2.1 and G4 are fixed texts.
9: applies, C1b: the response_fixture of each page golden is written by the lane's hand edit, rendered_tree and fingerprint by report-page-capture.ts; the landing illustrative block by the lane's hand edit; the report goldens by report-capture.ts.
10: applies, the Description: the Files line is written once.
11: applies, section 2: prereg in C0; MF-121.json first written in C1a, updated in C1b and finished once, last, in C2.
12: applies, the Description layout line: 375 px wraps for City lot record and the name, a single column on tablet and wide; tested in section 3.
13: applies, the Description: null, empty and whitespace names show the dash (FE-64 form, core.ts:531); "© MaxBLD" is the shared footer's own text; "City lot record" is the existing sheet.now text.
14: applies, Not in scope and section 7: RR-0742 item 2 Neighbourhood, dead task-128 here and task-127 in task-522, the C2 and C3 items in task-522.

Acceptance:
- About this lot on A0175 shows a neighbourhood name, and a lot with no neighbourhood shows the dash.
- "City lot record" shows beside Lot size.
- The phone footer reads "© MaxBLD".
- The generated gap table reads 168 rows: 139 gaps, 90 with a task, 49 NO TASK, 6 retirements, 23 not a gap (re-derived at launch after task-345 folds).
- The executable McFront proof canaries a to f pass (mcfront-proof.infra.test.ts; fe.15).
- Every named test went red at the parent, then green, and the station suite passed.

Questions: None for the operator (RR-0839). The C1a/C1b cut at the commit line is confirmed by the grounder.

Plan review round 1: 71 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-518/GROUNDER-PLAN.md; triage docs/reports/reviews/task-518/TRIAGE-PLAN.md
plan-compliance-mobile-90#3 HIGH folded The split is the ans
plan-compliance-mobile-98#2 MED folded The C2 and C3 text m
plan-compliance-mobile-98#4 MED folded the fixed notes, the
plan-compliance-mobile-99-p1#1 HIGH folded the Options 1 and 2
plan-compliance-mobile-99-p1#2 MED folded The C2 and C3 text m
plan-compliance-ms-1#1 HIGH folded The Options 1 and 2
plan-compliance-ms-1#2 HIGH folded Review parts: part 1
plan-compliance-ms-1#3 MED folded 375 px (the T8 form,
plan-compliance-step-132#3 MED folded every bound content
plan-compliance-surface-136#1 MED folded It owns the page sch
plan-compliance-surface-136#6 MED folded the fixed notes, the
plan-ux#1 MED folded the fixed notes, the
plan-ux#2 MED folded The Options 1 and 2
integration#1 HIGH folded It owns the page sch
integration#2 HIGH folded Landing sample, the
integration#3 HIGH folded is in the lot sectio
integration#4 HIGH folded task-522 (MF-127): t
integration#5 HIGH folded the retag, unconditi
integration#6 MED folded the first panel, in
integration#7 MED folded a page-text footer.c
integration#8 MED folded Exempt globs (script
integration#9 MED folded checked against the
reality-check#1 HIGH folded The Options 1 and 2
reality-check#2 MED folded The Options 1 and 2
reality-check#3 MED folded The Options 1 and 2
reality-check#5 MED folded the fixed notes, the
regression#1 MED folded the fixed notes, the
regression#2 MED folded the fixed notes, the
regression#3 MED folded The Options 1 and 2
regression#4 MED folded a guard: kind neighb
regression#5 MED folded It owns the page sch
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
DATED NOTE 2026-12-07 (board record by the orchestrator): PLAN-518-v2 posted (the kept card after the split). Card F (task-518) measured too big for one card at the planner check (~/Buildo-scratch/lanes-20261207/mcreport518/grounder-planner-check.txt section 2). The operator ruled option A (RR-0871): Sides and the By-laws that apply list are task-520, which runs after its parent task-518; the This-lot box and the phone options sheet are task-521 under his section ruling RR-0864 (the orchestrator's reading, recorded in RR-0871). The grounder ruled the planner's other two questions answered (the protected-file sign-off by RR-0866 and RR-0867 item 1; the counts by draft v3, RR-0794 and RR-0867 item 3) and the retire switch settled by RR-0868 (nothing retired). The three plans were handed back together by the task-518 planner (planner-handback-v2.txt in the same folder). The card title is left as created, so the card file name on the Files line holds. Planning only: launches after task-345 folds (RR-0863), task-518 first.

DATED NOTE 2026-12-07 (board record by the orchestrator): PLAN-518-v3 posted, the fold of plan review round 1 (docs/reports/reviews/task-518/GROUNDER-PLAN.md), with the size sheet moved to task-522 (RR-0882 'one card' for task-522). The plan grounder passed steps 1 and 1b; no question for the operator. Posted on the operator's word of 2026-12-07 ('Do all these tasks'). Next: the grounder's triage, the round record, the fold check on the posted text.

2026-12-07 taken on the board at lane launch (lane mcreport518, worktree /Users/brettpreston_macmini/Buildo-wt-mcreport518, branch wf2/mcreport518), RR-0240

2026-12-07 commit 0 (lane mcreport518): prereg-MF-121-1.json (round 255, claimed in ~/Buildo-scratch/ids/round-255 by mkdir; FE-66 claimed in ~/Buildo-scratch/ids/FE-66) committed alone with this card file; its CoA totals copied by script from prereg-MF-120-1.json (round 253, the newest prereg on this tip); rules FE-05, FE-15, FE-18, FE-34, FE-64 (all RULED). Launch steps at dfe0e7851 (task-345 folded cf2f16acf, task-503 folded 43b61c2ab): (1) Next free id reads FE-66 (Spec 135:17), so the neighbourhoods source takes FE-66 and task-519 FE-67; (2) E-GAP reads 171 rows, 142 gaps, 93 with a task, 49 NO TASK, 6 retirements, 23 not a gap (report-schema.logic.test.ts:273) and TG4 75 owed entries, lot 1 (report-page.logic.test.ts:151-152): the plan's 168 / 139 / 90 / 49 / 6 / 23 and 74 stand; (3) fe.53: read Spec 126 §11b.3 row mobile_parcel_detail (126:980) and §11b.7 rows A4 (126:1078) and W6 (126:1097) and the §11b.7 notes after them: no route or page rule moves on this card; (4) the page table tags reading task-518 (report-page.json): owed RR.2, OS.1 (summary), F2.1 (lot), R+15, B9.21, B9.14.1, B9.22, B9 (o1 and o2); parts B9.16 above.row.value, B6 size.count, B7 cost.sub, B9 size.panel.notes_h, B9 size.panel.ver (o1 and o2), F16 row.value (lot), G4 copyright (footer). task-345 retagged none of them, so the C1b retag applies in full: B9.16 and B9.22 to task-520; RR.2 and OS.1 to task-521; R+15, B9.21, B9.14.1, B9 owed, B6, B7, notes_h and size.panel.ver to task-522 (task-522 card, Element ids delivered); F16, G4 and F2.1 closed here. The P1 plant task-345 committed is report-page.logic.test.ts:64-66 (drops the F2.1 owed entry).

Correction to the line above (same day, prior text kept): the §11b.3 row mobile_parcel_detail is at 126:975, not 126:980.

2026-12-07 commit 1a (lane mcreport518): the neighbourhoods source. Red first: the attempt with the new lock src/tests/surfaces/report-neighbourhood-source.logic.test.ts, the report-binding pin (ten sources) and the report-shell-fields subselect test staged with this card file alone, refused by the pre-commit hook (red evidence docs/reports/red-evidence/MF-121/neighbourhood-source-lock-red.txt).

2026-12-07 commit 1a deviation (recorded, not a re-plan): the plan's declaration path parcel.neighbourhood.name with the name neighbourhood_name fails RS-0 (report-schema.mjs:160, the name must be the path leaf), so the field is declared at parcel.neighbourhood.neighbourhood_name; still outside parcel.lot.*, so the report-schema.logic Q-7 pin (report-schema.logic.test.ts:213) is untouched, as the plan intends. The stored read keys the value columns['neighbourhoods.name'] as planned. surface-conformance did not need a re-pin in this commit (no renderer moved).

2026-12-07 commit 1b (lane mcreport518): the lot section, the footer and the tags. Red first: the attempt with the lock's (e) and (f) cases, report-page.logic (task-518 block, P1 plant re-pointed to R+15.C, TG4 74), report-schema.logic E-GAP (168), report-shell-fields (F16 bound), customer-report-read (the planted name, the lot-columns pin, the as-stored case), report-page.ui (T8 task-518) and the mobile behaviour block staged with this card file alone, refused by the pre-commit hook (red evidence docs/reports/red-evidence/MF-121/lot-footer-red.txt). customer-report-compute was checked against the shared readLotFacts (read-stored.ts): its planted lot (customer-report-compute.logic.test.ts:340) pins no lot columns, so it is unchanged (integration#9).

2026-12-07 deviation after commit 1a (recorded): the new subselect makes read-stored.ts a reader of parcels.neighbourhood_id and of neighbourhoods, so the consumer registry (scripts/steps/_schema/consumer-registry.json, gate D) and the generated Target Files blocks of Specs 57, 65, 67 and 78 (npm run target-files) move by their generators; the first commit 1b red attempt was refused by the target-files drift gate, not by a test. Per the precedent of task-500 (a path that moves joins the Files line by dated note), the Files line gains, through backlog task edit --description (only these paths appended): scripts/steps/_schema/consumer-registry.json, docs/specs/01-pipeline/57_source_neighbourhoods.md, docs/specs/01-pipeline/65_enrich_parcels.md, docs/specs/01-pipeline/67_maxbuild_bylaw_derivation.md, docs/specs/01-pipeline/78_optimal_lot_configuration.md, and mobile/src/constants/reportPage.ts (the phone class table: the City lot record line needs one value-column class and one source-line class; no class is typed in the binding). The registry and Target Files land in their own follow-up commit before the commit 1b red attempt.

2026-12-07 commit 1b red attempt 2 (after the registry follow-up 58eec764d): the same tests staged with this card file alone.

2026-12-07 commit 1b as built: report-page.json F16 bound (neighbourhood_name, text, lot.neighbourhood.value), F2.1 a new lot_facts content part (row.source, sheet.now) after the F2 value with kinds.lot_facts gaining row.source, G4 bound to content footer.copyright, the F2.1 owed entry and the F16 and G4 tags removed, and 22 tags retagged (B9.16 and B9.22 of o1 and o2 to task-520; RR.2 and OS.1 to task-521; R+15, B9.21, B9.14.1, B9 owed and the B6 size.count, B7 cost.sub, B9 size.panel.notes_h and size.panel.ver parts of o1 and o2 to task-522), one dated note in its $comment; page-text.json footer.copyright '© MaxBLD' with a dated note; ReportPage.tsx draws row.source on its own line under the row value (block, 13/18, report-soft, the approved report's .src line, B-current.html:215); ReportBinding.tsx groupRows takes an optional source role and draws the value and its source in one column (classes factValueCol and factSource in mobile/src/constants/reportPage.ts); mobile/src/lib/schemas.ts checked and unchanged (ReportPagePartSchema keeps role, brief, kind and text). The 32 page golden response fixtures and the 5 props page files gain lot.neighbourhood.value 'Annex (95)' by hand (lot.size position); the landing illustrative footer copyright is deleted (F16's 'Sample Park' stays); the props member is set by the scratch run (the task-503 tools/props.ts, copied to the lane folder; check REPRODUCED x5 at HEAD before, then write). Regenerated with --check: seed-report-v2, report-schema (168 rows: 139 / 90 / 49 / 6 / 23), report-capture (72), report-page-capture (45 and the landing), system map, rule-lists page; checked current: src-sql-ledger, surface handbook, consumer registry, emit-mobile-surfaces.

2026-12-07 station run 1 on 09eef454e: STATION FAIL at mobile-tests, one case (the 375 px case of the task-518 phone block: getByText found two 'City lot record' texts, the About this lot line and the Add lot size sheet's own sheet.now line). Test-only fix: the case finds the text inside report-lot and walks up to its value column (items-end), which also holds the Lot size value.

2026-12-07 station run 2 on 8b742cf53: mobile-tests green (the phone block passes); suite failed 2 cases in surface-conformance C-12 (ReportPage.tsx C-8 structural findings 187, pinned 186): the planned re-pin (plan section 3, 'surface-conformance: re-pinned'), now made with a dated comment, C-8 186 -> 187, C-2b unchanged.

2026-12-07 output review round 1 (lane mcreport518): STATION PASS on c48c12d3e (~/Buildo-scratch/push-station/pass/c48c12d3eadcac8fa6a0cd5c701584d5404faf4a.pass; runs 1 and 2 failed and were fixed test-only: the phone 375 px case and the planned C-12 re-pin). Context docs/reports/reviews/task-518/context-r3.md (backlog-brief.mjs). The whole-range diff (check-lane-close.mjs --review-diff task-518: 38 files, 196,197 characters) was cut by lens-input at file boundaries into three parts (p1 93,311, p2 96,475, p3 9,695 bytes with the template and context); the plan's GUESS was 80,000-110,000 in two parts, the measured range is larger (Spec 135 25,127, report-page.json 23,232, the schema page 16,771, the system map 11,628), so the part count exceeds Spec 137:209's two: reported to the orchestrator, not re-cut by hand. The code-review lens ran once per part; 14 findings (MED 6, LOW 6, NIT 2) in FINDINGS.md, none triaged: grounder owed.

2026-12-07 output review round 1 fix (grounder Sonnet-Rule-O518, read at 892942eae: 10 CONFIRMED, 4 REJECTED; all four deviations ACCEPTED): one test-only fix commit over three test files. mobile/__tests__/reportPage.behaviour.test.tsx: partText throws naming the part when it is missing (p1#2); the Neighbourhood label index is hoisted and asserted 0 or more in both states (p1#3). src/tests/surfaces/report-neighbourhood-source.logic.test.ts: rs1 asserts the RS-1 gate exists (p2#1); the scripted query of facts checks it is sent the parcels statement (p2#2); key() asserts the binding is found (p2#3). src/tests/surfaces/report-page.ui.test.tsx: not-null assertions on the lot section and the row.source element, src used plainly (p3#1, p3#6); the F2 and F16 parts asserted defined before .text (p3#2); the task-518 NO_WRAP width branch widened to any w-, min-w- or max-w- class (p3#3; ReportPage.tsx lot_facts carries none). p2#4 (NIT, project.ts) piled: no src edit, so the round-1 outputs stand under the test-only round skip (ROUND2.testOnlySkip) once STATION.pass of the fix is committed.

2026-12-07 dated note (deviation 4, the task-503 form): the phone behaviour block (task-518 About this lot and the footer on the phone, mobile/__tests__/reportPage.behaviour.test.tsx) is outside the web pre-commit related run, so its red is by reading (docs/reports/red-evidence/MF-121/lot-footer-red.txt) and its green is at the station (STATION PASS c48c12d3e, and the station run on the round-1 fix commit). The output review ran in three parts (lens-input cut of a 196,197-character diff), where Spec 137:209 allows two at most; the operator's once-per-card size ruling has been asked (recommended: three parts accepted for task-518 only, the RR-0830 form); the close waits on it.

2026-12-07 dated note (lane mcreport518, the close): the operator ruled RR-0916 (2026-12-07, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4724), verbatim "yes", to the question "Task-518 review size: may the three-part round stand for this card only? Recommended yes (Spec 137:209, in the form of RR-0830)." Ruled: the three-part output review round of task-518 stands, once, for this card only, and sets no precedent. Acceptance 1 is left unticked: the stored neighbourhood name and the dash are proven on planted and fixture lots (customer-report-read.logic.test.ts:632 and :669, the neighbourhood lock), but the live lot A0175 was not read (no DB in this lane; Dependencies: no dev data run); that dev read is left to the orchestrator.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Landed on wf2/mcreport518: ea68ef270 commit 0 (prereg-MF-121-1, round 255); 5453c403b C1a (the neighbourhoods binding source, FE-66, policy-ledger row, panel MF-121, PARCEL_SQL subselect, producer branch) and 58eec764d its follow-up (consumer registry, Target Files of Specs 57, 65, 67, 78); 09eef454e C1b (F16 bound, F2.1 City lot record, G4 phone footer, 22 tags retagged to task-520, task-521, task-522); 8b742cf53 and c48c12d3e test-only fixes from station runs 1 and 2; 892942eae output review round 1 records (code-review lens, three parts, 14 findings); 406d9ac1e the test-only round 1 fix (three test files); 05683bda4 STATION.pass of 406d9ac1e, GROUNDER.md and TRIAGE.md. Every commit through the real hooks (GATE OK, POLICY CHECKS OK). Red then green: docs/reports/red-evidence/MF-121/neighbourhood-source-lock-red.txt and lot-footer-red.txt, green in the landed commits; the phone behaviour block red by reading, green at the station. Station PASS on 406d9ac1e (suite 0 failed; mcfront-proof.infra.test.ts 17 tests passed); only records changed after it. Gap table 168 rows: 139 gaps, 90 with a task, 49 NO TASK, 6 retirements, 23 not a gap (docs/reference/maxbld-report-v2-schema.md). Grounder Sonnet-Rule-O518 (separate): 10 CONFIRMED (all LOW or NIT), 4 REJECTED, the four deviations accepted; outcomes check: 10 ids. Review round 2 skipped: test-only fix with a later station pass. The three-part round stands by RR-0916 (this card only). DoD 1 plan section 1; 2 and 3 the red files and hook tails; 4 station PASS; 5 dated rulings in the notes; 7 these shas; 9 the plan Principles line. OPEN: acceptance 1 on the live lot A0175 (no DB in this lane; dev read left to the orchestrator); DoD 6 (the MF-121 queue row) left to the orchestrator on the board.

Review round 1: 9 fixed, 0 task, 0 ruling, 0 wontfix, 1 pile; grounder docs/reports/lanes/2026-12-07/mcreport518/GROUNDER.md; triage docs/reports/lanes/2026-12-07/mcreport518/TRIAGE.md
<!-- SECTION:FINAL_SUMMARY:END -->
