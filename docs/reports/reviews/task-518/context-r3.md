# Review context for task-518 (no plan id) written 2026-12-07 by backlog-brief.mjs (round 3)

## Task
task-518 Finish the built report sections: the no-task gaps of the summary, lot information and Options 1 and 2 (Neighbourhood, the This-lot box, Sides, the by-law list and the rest)
status: RUNNING · milestone: m-3 · assignee: @lane-mcreport518 · labels: LANE-REPORT, McFrontend

## Description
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

## Acceptance criteria
- #1 About this lot on A0175 shows a neighbourhood name, and a lot with no neighbourhood shows the dash.
- #2 "City lot record" shows beside Lot size.
- #3 The phone footer reads "© MaxBLD".
- #4 The generated gap table reads 168 rows: 139 gaps, 90 with a task, 49 NO TASK, 6 retirements, 23 not a gap (re-derived at launch after task-345 folds).
- #5 The executable McFront proof canaries a to f pass (mcfront-proof.infra.test.ts; fe.15).
- #6 Every named test went red at the parent, then green, and the station suite passed.

## Implementation Plan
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

## Implementation Notes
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

## References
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
- RR-0664 footer date source row approved and local probes go — "why is this protected? What are you talking about. approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3400)
- RR-0666 loop check accepts prereg plus the card task file; rule-list row for loop records
- RR-0743 Migration 338: the measured seven-row write is enough for the storage-sizing line
- RR-0746 task-489 major street row shows the stored value; task-495 roof pairing stays in tests
- RR-0749 task-501 builds the measure first; the child process and its plan review findings go to task-505
- RR-0762 task-506 three review parts and Not yet available on Options 4 to 8; task-498 the cut, the wide push check and the fold rules; the count card cut from task-130 — "D1 yes, D2 yes Task 498 D1 yes D2 wide D3 a) yes b) No D4 a) yes b) yes Task 130 yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3969)
- RR-0763 task-498 four review parts; the houseplex floor and its migration cut from task-130 into its own card; one typed GO may cover migration 338 and the new migration
- RR-0758 task-130 the houseplex minimum of 2 units is a new stored setting with its migration; the count is dropped from the card
- RR-0768 answers list: houseplex garden suite hidden too; task-499 switch points 1 to 13 as recommended
- RR-0769 answers: semi animation card; houseplex garden suite hidden too; task-499 switch points
- RR-0165 Answer ONE-5
- RR-0771 task-499: screen reader, Reduce Motion, 30 frames a second, the server's off as the switch
- RR-0772 Option 6 name in the report
- RR-0770 animation check list is fixed content
- RR-0773 animation names route and lookup endings — "1. recommendation 2. recommendation" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4044)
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
- RR-0664 footer date source row approved and local probes go (names RR-0664) — "why is this protected? What are you talking about. approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3400)
- RR-0762 task-506 three review parts and Not yet available on Options 4 to 8; task-498 the cut, the wide push check and the fold rules; the count card cut from task-130 (names RR-0762) — "D1 yes, D2 yes Task 498 D1 yes D2 wide D3 a) yes b) No D4 a) yes b) yes Task 130 yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3969)
- RR-0773 animation names route and lookup endings (names RR-0773) — "1. recommendation 2. recommendation" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4044)
- RR-0794 the approved report design is draft v3 (names RR-0794) — "obviously the current one" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4171)
- RR-0803 task-132 size (names RR-0803) — "size yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4225)

## Prior reviews and lane reports
### task-518 (this task)
- docs/reports/reviews/task-518/FINDINGS-PLAN.md
- docs/reports/reviews/task-518/FOLD-CHECK.md
- docs/reports/reviews/task-518/GROUNDER-PLAN.md
- docs/reports/reviews/task-518/TRIAGE-PLAN.md
- docs/reports/reviews/task-518/seat-integration-1.md
- docs/reports/reviews/task-518/seat-reality-check-1.md
- docs/reports/reviews/task-518/seat-regression-1.md
### task-345 (dependency)
- docs/reports/reviews/task-345/FINDINGS-PLAN.md
- docs/reports/reviews/task-345/FOLD-CHECK.md
- docs/reports/reviews/task-345/GROUNDER-PLAN-r1.md
- docs/reports/reviews/task-345/GROUNDER-PLAN.md
- docs/reports/reviews/task-345/TRIAGE-PLAN-r1.md
- docs/reports/reviews/task-345/TRIAGE-PLAN.md
- docs/reports/reviews/task-345/seat-integration-1.md
- docs/reports/reviews/task-345/seat-integration-2.md
- docs/reports/reviews/task-345/seat-reality-check-1.md
- docs/reports/reviews/task-345/seat-reality-check-2.md
- docs/reports/reviews/task-345/seat-regression-1.md
- docs/reports/reviews/task-345/seat-regression-2.md
- docs/reports/lanes/2026-11-19/BL-PROOF/REPORT.md (lane report naming task-345)
- docs/reports/lanes/2026-11-19/BL-R14/REPORT.md (lane report naming task-345)
- docs/reports/lanes/2026-11-19/BL-R15/REPORT.md (lane report naming task-345)
- docs/reports/lanes/2026-11-20/BL-V2LIST/REPORT.md (lane report naming task-345)
- docs/reports/lanes/2026-12-07/mcreport345/REPORT.md (lane report naming task-345)
### task-503 (dependency)
- docs/reports/reviews/task-503/FINDINGS-PLAN.md
- docs/reports/reviews/task-503/FOLD-CHECK.md
- docs/reports/reviews/task-503/GROUNDER-PLAN-r1.md
- docs/reports/reviews/task-503/GROUNDER-PLAN.md
- docs/reports/reviews/task-503/TRIAGE-PLAN-r1.md
- docs/reports/reviews/task-503/TRIAGE-PLAN.md
- docs/reports/reviews/task-503/seat-integration-1.md
- docs/reports/reviews/task-503/seat-reality-check-1.md
- docs/reports/reviews/task-503/seat-regression-1.md
- docs/reports/lanes/2026-12-06/mcreport503/REPORT.md (lane report naming task-503)

## Dependencies
- task-345 Report page schema: every gap in the approved report gets its task, shown in one generated table (summary, lot information, Options 1 to 8, footer). Task-67 is joined into this card. · status: BUILT
  final summary: task-345 (MF-120), lane mcreport345. Commit 0 96c3c9395 (prereg-MF-120-1, round 253); commit 1 4912fe9a4: every waiting part and owed entry of report-page.json carries a task tag, 73 owed entries join the owed list, report-schema.mjs prints Report gaps by section with the count line 142 gaps, 93 with a task, 49 NO TASK, 6 task-132 retirements, 23 not a gap over 171 rows; the design-fit proof row (task-67 joined) has blockedBy [] with its reason; page goldens and the landing sample re-captured by fingerprint only; commit 2 b84844317: the Spec 126 dated note. Tests first (red.out, green.out; hooks GATE OK). Station PASS on b84844317. Nothing retired (RR-0868). Output review round 1 in two parts: 5 confirmed, all LOW or NIT, piled.

Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 5 pile; grounder docs/reports/lanes/2026-12-07/mcreport345/GROUNDER.md; triage docs/reports/lanes/2026-12-07/mcreport345/TRIAGE.md
- task-503 Option 1 on the report page: bind the fitted house figures once card B (task-495) lands and the dev re-run has run · status: BUILT
  final summary: Work commits on wf2/mcreport503: 968fdeed1 (C0, prereg-MF-113-2, round 247), 71ea15b22 (C1, Option 1 bound to the pitched fitted rows: 16 value parts, T1 to T9 red then green through the hook, c1-red.out 20 failed, c1-green.out 308 passed), 879ad714b (C2, Option 5 Garden Suite + Detached House, Option 6 Laneway Suite + Detached House, side label Main wall height, phone copies, regenerations, Spec 126 note; N1 and N4 red then green, c2-red.out and c2-green.out; N2 and N3 green by the station's mobile-tests step). Hooks green on every commit; STATION PASS on 879ad714b (every step rc=0). Output review round 1 (records 7a16d5657): the code-review lens on the whole range in one part, 2 MED findings, both REJECTED by grounder Avocet-Rule-O503; no fix, no round 2. Principles served: standardization (the Option 2 twin form and one length rule), accuracy (every value read from its stored field, the null dash when absent), understandability (the ruled names and draft v3 label). DoD #6 (queue row) is left to the orchestrator on the board; the fold waits for the dev read of lot 173273 (RR-0786).

Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/lanes/2026-12-06/mcreport503/GROUNDER.md; triage none (both findings REJECTED, no CONFIRMED or CONFLICT id)
