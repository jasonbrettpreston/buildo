# Review context for task-520 (no plan id) written 2026-12-11 by backlog-brief.mjs (round 4)

## Task
task-520 Sides and the By-laws that apply list in the size sheet (Options 1 to 4)
status: RUNNING · milestone: m-3 · assignee: @lane-mcreport520 · labels: LANE-REPORT, McFrontend

## Description
Card B (MF-125), asked by the operator on 2026-12-07 (RR-0871 option A; RR-0693 met by his ask). Since 2026-12-10 it builds Options 1 and 2 only. Sides and the list on Options 3 and 4 moved to task-132's rebuild of those sections (the split; RR-1072). The title is kept as created, so the card file name on the Files line does not change.

type: build

Design source: draft v4 candidate 5 of 2026-12-08, ~/Buildo-scratch/lanes-20261208/report-draft-v4-c3/B-draft-v4-candidate-5.html (c5 below). It is the approved report mock for every card (RR-1070). No earlier edition is used (RR-1068).

What a person sees:
- On the From above face of Options 1 and 2, Sides shows the side yard the by-law requires, in both units by the report's one length rule, for example 3.0 ft (0.90 m). Today it reads Not yet available. c5:1105 and :1176 draw it.
  - The value is the side_setback_m row of the principal structure for the option's class (detached_house) in bylaw_resolution_results.
- In the Option 1 and Option 2 size sheets, "By-laws that apply (N)" appears, as c5:1821 and :1856 draw it:
  - six chips: All and the five categories Size and height, Setbacks, Coverage and density, Units, Overlays and exceptions, each with its count;
  - the rows grouped under the five category headings, each heading with its count;
  - one row per by-law: a label, the clause (evidence_ref; blank where c5 draws none) and a value in words;
  - the three overlay rows (zoning exception, ravine, heritage) come from the lot fields the size sheet lot rows already bind.
- The value words: a length feet first with metres in brackets, an area in sq ft with m² in brackets (RR-0705 item 1, RR-0706), a percent, a plain ratio, a slope as c5 draws it (5 up for 3 across), a whole count, "No limit", "Does not apply" and "Not yet evaluated". The side yard row adds the word each.
- A lot with no stored by-law results shows no list, and Sides shows the dash.
- Layout:
  - At every width, as c5 draws it: the chips are one sticky row that scrolls sideways, each chip at least 44 px high; each by-law row shows the label with its clause under it (small) and the value to the right; there is no 768 px mode. The phone draws the same row shape, with the chips in a horizontal ScrollView (the task-519 strip form).
  - Chip state is device state (FE-45).

Scope:
1. One new source kind, bylaw_results, over the views bylaw_resolution_results and bylaw_resolution_option_results (as migrations/329 creates them; the generated src/lib/db/generated/schema.ts is stale and not relied on). A member is "<structure>.<target>", with the roof form for the roof-split targets.
   - Register row FE-68 (Spec 135:17 reads "Next free id: FE-68" at cdd3afd10).
   - A policy-ledger row and the panel MF-125.
   - report-schema.mjs learns to resolve a view; today it reads table columns only (report-schema.mjs:85, migrationColumns).
   - The operator approved the new kind in the protected file (RR-1068).
2. Sides on the o1 and o2 faces (B9.16 above.row.value), rule len_ft_m_paren.
3. The list on o1 and o2:
   - a response key bylaws {<o>: [row]} with a validator;
   - a bylaws: true part that expands into parts with brief B9.22.n;
   - labels, categories, units and the c5 line of each target are data in one contract file, scripts/surfaces/_schema/bylaw-results-contract.json, with content keys bylaw.target.<target>;
   - the 26 by-law targets c5 draws, plus the 3 overlay rows.
4. The server writes every value word (FE-05). The flagged rule len1_each is not bound; the FE-05 pin of 15 holds.
5. Each closed gap loses its task-520 tag in its own commit. The o3 and o4 B9.22 owed entries are re-tagged task-132. Each commit runs report-schema --write.

Not in scope:
- Sides and the list on Options 3 and 4: task-132 rebuilds those sections and places both with this card's source.
- the size-sheet Sides rows (not a gap, RR-0868);
- the size-sheet Confidence row;
- Options 5 to 8;
- a McTest row (FE-40 asks none per card, and no ruling names one);
- the unit switch c5 draws (the reader's choice of unit): the operator noted it in RR-1075 item 1 (the mock gives the user the choice but this is fine for now); no work on this card;
- everything task-485, task-518, task-519, task-521 and task-522 hold.

Dependencies:
- Built and folded: task-518 (0362782ac), task-522 (9cb835a0d), task-345 (cf2f16acf).
- task-485 folds first: it is RUNNING in lane mcreport485 and shares 24 Files-line paths with this card.
- task-525 runs behind this card (RR-1066), then task-132 (RR-1075 item 4; plan section 1).

Element ids delivered: B9.16 above.row.value (o1, o2), B9.22 (o1, o2).

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md):
- RR-0871 (:4607): "A lable the lane and priority aw aell as everything else and ensure it runs after the parent task." Ruled: option A.
- RR-0867 item 3 (:4599): "3. scope - yes" (scope = what the mock draws plus later rulings).
- RR-1068 (:5712): "TASK 520 - yes, what is TASK 132 and is it still relevant - determine this first or can it be merged with 132 - ensure the most recent addition of the mock report is followed (do not I repeat do not use an ealier addition)". Ruled: the new by-law results source kind in the protected file is approved for task-520; the most recent mock edition is followed.
- RR-1070 (:5724): "1 yes - only teh most recent approved." Ruled: c5 replaces draft v3 for every card. It replaces RR-0794 (draft v3) for this card.
- RR-1072 (:5735): "if they are independent of each other and not dependant - the one that is ready goes first".
- RR-1066 (:5700): "add 525 to behind 520".
- RR-0705 item 1 (:3635) and RR-0706 (:3639): one both-units rule for every length on the report ("They all get the same treatment even the About the Lot").
- RR-0868 (:4601): the size-sheet rows the mock does not draw are kept and marked not a gap.
- RR-1075 (:5751): "1 yes - the mock gives the user the choice but this is fine for now 2 please explain 3. yes 4. yes". Ruled: the by-laws list shows both units for lengths, for now; the output review runs in as many parts of about 80,000 characters as the build needs, nothing exempt; the order is task-485, task-520, task-525, then task-132.
- RR-1076 (:5756): "Item 2 yes". Ruled: in the Overlays and exceptions group a lot in the ravine protection area reads "In the area", a heritage designated lot reads "Designated", and a lot with no zoning exception number shows no zoning exception row (the count follows).
- open-questions.md:1088: "all the bylaws that apply should in here?".

Files: backlog/tasks/task-520 - Sides-and-the-By-laws-that-apply-list-in-the-size-sheet-Options-1-to-4.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-125-1.json, docs/reports/panels/MF-125.json, docs/reports/red-evidence/MF-125/, scripts/surfaces/_schema/binding-sources.json, docs/reports/policy/policy-ledger.json, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, scripts/surfaces/_schema/surface-rule-map.json, scripts/surfaces/_schema/bylaw-results-contract.json, scripts/analysis/report-schema.mjs, scripts/surfaces/_schema/report-page.json, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/seed-report-v2.mjs, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/_schema/report-presentation.json, scripts/surfaces/report-page-capture.ts, src/lib/report-projection/read-stored.ts, src/lib/report-projection/project.ts, src/lib/report-projection/format.ts, src/lib/surfaces/report/core.ts, src/components/report/ReportPage.tsx, src/components/report/ReportPageToggles.tsx, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/constants/reportPage.ts, scripts/steps/_schema/src-sql-ledger.json, docs/reference/maxbld-report-v2-schema.md, docs/reference/maxbld-report-v2.schema.json, docs/reference/maxbld-report-v2.types.ts, docs/reference/maxbld-report-v2.sample.json, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, docs/specs/00-architecture/00_system_map.md, docs/reports/generated/rule-lists-by-kind.md, src/tests/surfaces/report-bylaw-results-source.logic.test.ts, src/tests/surfaces/report-binding.logic.test.ts, src/tests/surfaces/report-shell-fields.logic.test.ts, src/tests/surfaces/surface-conformance.logic.test.ts, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/report-page.ui.test.tsx, src/tests/surfaces/report-favourite.logic.test.ts, src/tests/surfaces/web-landing.logic.test.ts, src/tests/admin-report-preview-live.logic.test.ts, src/tests/customer-report-read.logic.test.ts, src/tests/report-schema.logic.test.ts, src/tests/format.logic.test.ts, src/tests/property/report-bylaw-value.property.test.ts, mobile/__tests__/reportPage.behaviour.test.tsx, mobile/__tests__/reportScreens.golden.test.ts, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/, mobile/src/components/surfaces/ReportPageHost.tsx, mobile/src/components/surfaces/SurfaceRenderer.tsx, src/tests/surfaces/nav-by-route.logic.test.ts, src/tests/mctest/sweep.logic.test.ts, src/lib/parcels/report-page.ts, src/tests/parcels-tracked.infra.test.ts, src/tests/report-record.infra.test.ts, src/lib/parcels/report-compute.ts, src/tests/customer-report-compute.logic.test.ts, src/tests/report-compute-phases.logic.test.ts

## Acceptance criteria
- #1 On a lot with a stored side_setback_m row, the Option 1 and Option 2 From above faces show Sides by the rule len_ft_m_paren (3.0 ft (0.90 m) for 0.9) on the web page, the admin preview and the phone.
- #2 On a lot with no by-law result rows, or when the by-law read throws, Sides shows the dash and neither Option 1 nor Option 2 shows a By-laws that apply list; the page still serves.
- #3 A gated lot shows "Not yet evaluated" in each list row, and Sides shows the dash.
- #4 Each Option 1 and Option 2 sheet shows "By-laws that apply (N)" with N equal to the rows sent, six chips and five group headings with their counts, All equal to the sum of the five, and one row per by-law with its label, clause and value; on the c5 sample the counts are 29, 16, 7, 1, 2 and 3.
- #5 Every list value is a server text: a number in its unit, "No limit", "Does not apply" or "Not yet evaluated"; a number row with no number is not shown.
- #6 All is selected when the sheet opens; a tap on a chip shows only its category and marks it selected; the counts do not change; nothing is stored.
- #7 Chips are at least 44 px high at every width and sit in one sticky row that scrolls sideways; a row has its clause under its label and its value to the right at every width, on the web and the phone.
- #8 binding-sources.json holds eleven kinds; register row FE-68 has its lock and red evidence; the policy-ledger row cites RR-1068.
- #9 No task-520 tag remains in the page table; the Option 3 and 4 B9.22 entries read task-132; report-schema --check passes.
- #10 Every named test went red, then green, and the station suite passed.

## Implementation Plan
PLAN-520-v3. Planner, read-only, 2026-12-10. Every cite was read at board head cdd3afd10; the pass 2 cites were read again at b854e34d6.
Known traps: Spec 137 §7.6 sha256:dd765dcdab10
Domain: Cross-Domain (CLAUDE.md Domain Rules). The scripts/surfaces/_schema files and scripts/analysis/report-schema.mjs this card edits are the front end's own generator inputs (fe.02), as in PLAN-519-v3; Engineering Standards 10.2 binds a frontend workflow, so no operator question.

Sources of this plan
- Round 1 reviewed PLAN-520-v1, the card's plan field at board head 764634666 (docs/reports/reviews/task-520/context-r1.md:73 holds the same text). Grounder Sonnet-Plan-G520 ruled 98 findings: 66 CONFIRMED (52 MED, 14 LOW), 31 REJECTED, 1 CONFLICT. This plan folds every CONFIRMED finding and the CONFLICT as RR-1068 answered it. No CRITICAL or HIGH was confirmed in the first lens round; the pass 2 seats confirmed one HIGH (regression#1), so a second lens round follows (Spec 08:365, RR-0385).
- The mock is c5 (RR-1070). v1 cited draft v3; each cite is re-pointed to c5 by line: v3 :1811 is c5:1821 (Option 1 list) and v3 :1846 is c5:1856 (Option 2 list). v3 :1881 and :1916 are c5:1891 and :1926, the Option 3 and 4 lists, now task-132's. The four list lines are the same bytes in both editions; only the line number moved.
- Pass 2: the three seats read v2, and the grounder ruled their 26 findings (24 CONFIRMED with 1 HIGH, 2 REJECTED) and changed five pass 1 lines (R-GATE, R-C2, R-RND and the two layout folds). v3 folds them all. The layout is now c5's at every width. The operator answered the four plan questions in RR-1075 and RR-1076 (section 14).
- In the 24 paths this card shares with the running task-485, every cite is by content (a function, constant, role or test name), never by line, and the lane re-reads each after the task-485 fold (trap 4). Lines are cited only in files task-485 does not change.

0. Order and launch gate
STOP unless all of these hold at launch:
- task-518, task-522 and task-345 are BUILT or DONE on the board head (folds 0362782ac, 9cb835a0d and cf2f16acf).
- task-485 is folded into the board. It is RUNNING in lane mcreport485 (tip a92783f26 at this head).
- the push of 2026-12-10 is made (RR-1062, Ruled line: no other task is started until the push; RR-1065: he is pushing). The orchestrator states the push state; the lane does not infer the push state. No later push is waited for: RR-1066 puts the next push after task-485, this card, task-525 and task-538.
- no lane whose Files line shares a path with this card is RUNNING, or BUILT and unfolded. task-485 shares 24 paths: the page table, its seed text and three seed outputs, core.ts, project.ts, read-stored.ts, ReportPage.tsx, ReportPageToggles.tsx, ReportBinding.tsx, ReportPageHost.tsx, SurfaceRenderer.tsx, reportPage.ts, the SQL ledger, the landing sample, the page fixtures, the system map and six tests. One folds before the other launches (Spec 137 7.4: a fold refuses to change the covered paths of a running lane; 7.6 trap 4).
The launch tools check none of these (Spec 137 7.1 lists their refusals and a dependency is not one), so this step is the only gate.
Re-read "Next free id" (Spec 135:17) and the o1 and o2 sections at launch. FE-68 and the prereg round of prereg-MF-125-1 are claimed with mkdir ~/Buildo-scratch/ids/<kind>-<n> and an owner file before use (Spec 08 11.8 MCINC-8): FE-68 as ids/FE-68, the round as the next free ids/round-<n> (task-519 claimed round-263 for prereg-MF-122-1; round-272 is the highest today). A failed mkdir means the number is taken, so the next is used. MF-125 is already claimed for this card (ids/MF-125/owner, 2026-12-07).

1. The split from task-132, and whether the two cards are independent
- What moved: the o3 and o4 face Sides and the o3 and o4 lists leave this card for task-132's rebuild (planner hand-back of 2026-12-10, sections 4 and 5; the RR-1072 reading). This card builds o1 and o2.
- task-520 needs nothing of task-132. At cdd3afd10 the parts it binds exist: in the page table, the o1 and o2 face parts with role above.row.value and brief B9.16 read pending available and task task-520, and the o1 and o2 owed entries with brief B9.22 read task-520. The o1 and o2 size sheets the list joins were built by task-522. task-132's scope is o3, o4 and page-wide items; none of them is a part this card reads.
- task-132 needs task-520 for the moved parts. The o3 section has no part with a role starting above.row (its face holds only the B17 label lotview.above.label), and the o4 section holds only its tiles, the bigger question and the neighbours strip. task-132 builds those faces and sheets. Under the split it binds Sides and places the list with this card's source kind, contract file, response key and expansion, which exist only after this card folds.
- 23 paths of this card's Files line are also on task-132's (the page table and its seed, project.ts, ReportPage.tsx, ReportPageToggles.tsx, ReportBinding.tsx, the generated docs, the fixtures and seven tests), so the two never run at once (Spec 137 7.4).
- Shared pins (TG3 owners, TG4 by section, the E-GAP sentence) are re-derived by whichever card folds second. No test of either card asserts a part the other builds.
- The list's Not yet evaluated word is this card's server text from the contract. It is not the pending text evaluated that task-132 adds to report-page.schema.json:43, so the list does not wait for it.
- Plainly: the two cards are not independent. The dependency runs one way: task-132 depends on task-520, and task-520 does not depend on task-132. The operator ruled the order task-485, task-520, task-525, then task-132 (RR-1075 item 4; RR-1066). If task-132 went first, it would leave its o3 and o4 Sides and lists owed, and a later card would add them to its sheets.

2. Rules
Spec 126 5.0 and its gap rule (A card that closes a gap removes its tag in the same commit.); Spec 126 11a.1 (binding-sources.json is protected); FE-05; FE-45; fe.41; fe.42 (a server structure is checked and dropped whole); FE-54; FE-64, FE-65 and FE-67 (new-kind and part precedents); task-519's projects response key and part (the list precedent); Spec 135:63 (a heading is a content template filled with the count of items, server-built); Spec 90 section 9 and Engineering Standards 1.1 (44 px targets); Spec 99 (no new store or blob); Spec 137 7.1.

3. Changes
C0: the prereg and the panel.
- prereg-MF-125-1.json and docs/reports/panels/MF-125.json, committed alone with the card (the task-485 C0 form), each written once by its tool.

C1, part 1: the source and Sides.
- Register: binding-sources.json kind bylaw_results with ONE register row FE-68 that rules the source kind, the page part bylaws: true and its five closed chip categories, in the FE-67 form, with its lock src/tests/surfaces/report-bylaw-results-source.logic.test.ts and red evidence under docs/reports/red-evidence/MF-125/. A second row only if the lane finds that form does not fit.
- The protected-file sign-off is RR-1068 (MORNING-DECISIONS.md:5712, quoted in the Description), which answers the round 1 CONFLICT. The policy-ledger row chk3-binding-source@binding-sources.json quotes it, and the Operator-Ruling trailer names RR-1068, not RR-0871 or RR-0867.
- Trailers: Task: task-520, McFrontend-Task: MF-125, Operator-Ruling: RR-1068, and Spec-diff naming Spec 135 and 136. src-sql-ledger.json is under scripts/steps, so a commit that stages it carries a spec file or Spec-diff: N-A with a reason.
- Spec 136 and surface-rule-map.json are regenerated by scripts/surfaces/generate-surface-handbook.mjs --write.
- report-schema.mjs, the view resolver: a new function in report-schema.mjs reads the newest migration that creates each view (CREATE OR REPLACE VIEW; migrations/329 today, the reno-targets migration). It takes the column names of the select list, the (structure, target) pairs of the VALUES list, and the option of each option-view pair. migrationColumns in scripts/analysis/bylaw/maxbld-trace-lib.mjs reads CREATE TABLE and ALTER TABLE only and stays unchanged. The contract is read in the readNeighboursContract form (report-schema.mjs:68). RS-1 then holds both ways: a member that is no pair of its view fails, and a column the contract reads that its view lacks fails.
- read-stored.ts: one static BYLAW_RESULTS_SQL by parcels.id and the option's class, unioned with the option view for the roof-split targets:
  (a) the projected columns are listed (class, structure, target, option as null for the class view, status, value_kind, value, evidence_ref, lot_gate), with no select star;
  (b) each target is read from exactly one view, named in the contract, and there is one row per (class, structure, target, option), so a target in both views cannot return twice;
  (c) the read runs in both readers: readStoredPage (admin preview, on its Queryable with no time limit of its own, as the neighbours read) and readStoredRecord, where an opts flag bylaws: true, passed only by report-page.ts:65 beside neighbours: true, gates it, so the Tracked Lots list (no opts) pays no query; the customer read takes its own client under the existing neighbours statement time limit (readNeighboursTimeoutMs, ownClientTransaction), with no new setting; each path is caught by a new wrapper (neighboursOrUnavailable is typed to CoaNeighboursRead, so it is not reused): a thrown or timed-out read is logged with the parcel id and gives zero rows, so the list gives no part and Sides shows the dash; each path has its own red test that throws the read; the one other reader of these views, src/lib/parcels/what-we-checked.ts, is untouched;
  (d) before any reviewer approves the statement, the exact union is parse-run once with PREPARE on the test stack, with host and current_database() printed, and the output is kept in docs/reports/red-evidence/MF-125/.
  One read serves both options: o1 and o2 are both class detached_house. o1 takes the pitched rows of the option view and o2 the flat_or_shallow_roof rows (c5:1821 and :1856 differ only in Upper storey step-back: Does not apply against 1.4 m). The statement is registered in src-sql-ledger.json.
- project.ts: an explicit bylaw_results kind branch with guards in both directions, as the coa_neighbours branch has them: the bylaws rule binds only bylaw_results, and bylaw_results binds only Sides and the list part. It builds the Sides value and the bylaws rows. bylaw_results joins the source kind list of the table-build guard in project.ts, BYLAWS_RULE joins its known-rule list (the const known line), and the paired-rule guard (beside the coa_neighbours pairing) says: BYLAWS_RULE binds bylaw_results only, and a bylaw_results field binds len_ft_m_paren (Sides) or BYLAWS_RULE (the list) only; len_ft_m_paren stays allowed on the other kinds.
- Sides: the o1 and o2 face Sides parts are bound to the member principal.side_setback_m of the option's class with the rule len_ft_m_paren (format.ts:19, PAGE_RULES), through one new declared field of report-v2.decl.json (source bylaw_results:principal.side_setback_m) written by seed-report-v2.mjs, and the Sides test asserts the literal 3.0 ft (0.90 m) for a stored 0.9 m. The list part has one declared field too (field-only, the nbr_projects form). The writer order is seed-report-v2 --write, report-schema --write, generate-surface-handbook --write, then the captures. This corrects the round 1 fold text, which wrote 0.9 m in the brackets: the one length rule prints metres to two decimals (format.ts:60-62), so the page reads 0.90 m, as Rear and Front do today.
- Tags: C1 removes the task-520 tag of the two face Sides parts it binds, and runs report-schema --write before the commit, because the pre-commit report-schema --check (.husky/pre-commit:42) refuses a stale output. C1 also rewrites the why text of the size-sheet Sides row (section 7 (3)).

C2, part 2: the list.
- The contract file scripts/surfaces/_schema/bylaw-results-contract.json, the content keys and core.ts, in six parts.
  (a) Hand-walk. The lane walks the two c5 headings (c5:1821 for Option 1, c5:1856 for Option 2). It writes every target with its label, category, view (class view or option view), unit (scripts/seeds/bylaw/vocab.json) and the c5 line it came from, so the target set has one named source, c5. The five chip labels and their order are data there. The counts the walk finds are pinned per option. The planner's own walk of c5 found 29 rows on each option (16+7+1+2+3: 26 by-law targets and 3 overlay rows):
    - Size and height (16): fsi, height_m, height_storeys, main_wall_height_m, main_wall_side_share_pct, main_wall_front_rear_share_pct, roof_slope_max, element_width_pct, entrance_height_m, attic_counted_clearance_m, attic_qualifying_clearance_m, attic_qualifying_share_pct, attic_qualifying_area_m2, building_depth_m, building_length_m, upper_storey_setback_m;
    - Setbacks (7): front_setback_m, front_setback_fallback_m, averaging_distance_m, rear_setback_m, side_setback_m, side_setback_street_m, lane_centreline_setback_m;
    - Coverage and density (1): lot_coverage_pct;
    - Units (2): dwelling_units_max, bedrooms;
    - Overlays and exceptions (3): the overlay rows below.
    The roof-split targets height_m, main_wall_height_m and upper_storey_setback_m read the option view; the other 23 read the class view. No Option 3 or 4 entry is written; task-132 adds them from c5:1891 and :1926.
  (b) The value words: section 4.
  (c) The response key bylaws {<o>: [row]} with a validator in the validProjects form of core.ts. The keys are closed: cat, label, clause and value. The key bylaws joins PAGE_RESPONSE_KEYS in core.ts; a plant in section 7 (3) proves an unknown key is refused, bylaws is accepted and a non-object bylaws is refused. The clause key is required and holds the evidence_ref text, or the empty string where evidence_ref is null (c5:1821 draws Building length, Street-side yard and Lot coverage with a blank clause). A row that is not valid is dropped whole.
  (d) The expansion in core.ts, on the server, builds the heading count, each chip count, each group heading count and the row order from the rows that survive the validator. It does no arithmetic: src/tests/surfaces/report-no-maths.logic.test.ts scans core.ts, so every count is the length of the list of surviving rows, and the brief B9.22.n is the length push returns, the form core.ts uses for brief B15.n. The heading is a content template filled on the server with that count (Spec 135:63). An empty or absent list gives no part (fe.41); absent data leaves the part out (Spec 135:63, H pass). The renderers on web and phone only show and filter by the category a row carries; they neither count nor sort. A row whose clause is the empty string builds no clause part (no value part, no dash), so the live sweep (emptyShown in scripts/mctest/lib.cjs) sees no blank part; one contract test in section 7 (3) and one case in src/tests/mctest/sweep.logic.test.ts prove such a row passes the sweep rule.
  (e) assertPage refuses a bylaws part outside an option section, in the form of the task-519 guard in core.ts assertPage (a projects part is only in an option section).
  (f) How a row names its chip category: by existing part members only, a role per category (bylaws.row.<cat>.label, .clause and .value, with bylaws.chip.<cat> and bylaws.group.<cat>). PagePartSchema in src/app/api/parcels/lookup/types.ts is strict, and the phone's ReportPagePartSchema in mobile/src/lib/schemas.ts drops unknown members, so no member is added and neither schema file is on the Files line. parcels-lookup-page.logic.test.ts, which parses the committed mobile view through the strict schema, stays green as the proof.
- The overlay rows. The three overlay rows (zoning exception from parcels exception_number, Ravine from is_in_ravine_protection_area, Heritage from is_heritage_designated, the fields the size sheet lot rows already bind) are rows of category Overlays and exceptions as c5 draws them (3 rows in its count), each value from its lot field and never from a contract target, so none is counted twice. A NULL heritage or ravine flag (a lot not enriched) reads Not yet evaluated and the row stays, so N and All do not change (fe.39); an exception number that is NULL has no exception row (RR-1076; the counts follow); one test pins each of the three cases. All equals the sum of the five chips, which a test asserts. The c5 words (c5:1821): label Zoning exception x<number>, clause 900.2.10(<number>), value Applies; some rules may replace the base rules; Ravine protection area, Not in the area; Heritage, Not designated. The words c5 does not draw are ruled by RR-1076: a lot in the ravine protection area reads In the area, a heritage designated lot reads Designated, and a lot with no exception number has no exception row.
- The renderers draw the list and chips with existing pieces (no new component file; fe.46):
  - ReportPage.tsx draws the web page and the admin preview (src/app/admin/report-preview/page.tsx imports it). The chips are native buttons with data attributes the server wrote.
  - A web chip tap goes through the page's one client island, ReportPageToggles.tsx: its one delegated handler sets aria-pressed and hides the other groups. nav-by-route.logic.test.ts pins that one handler, so no second handler is added.
  - ReportBinding.tsx draws the phone.
  - No pdf page renderer exists; the pdf view is the tree built for that target, covered by the fixtures.
  (a) Chips: All is selected on open; a tap selects one chip and narrows the rows to its category; the selected chip reads selected (aria-pressed on web, accessibilityState selected on the phone); the heading count and the chip counts never change on a tap. The selection is device state (FE-45): on the web the one delegated handler of ReportPageToggles.tsx; on the phone ReportUi gains one member chip (option to category, absent means All) in ReportBinding.tsx, ReportActions gains select_chip(option, category) in SurfaceRenderer.tsx with its case, REPORT_UI gains selectChip in ReportPageHost.tsx, and closeDetail resets chip as it resets panel and how; reportProps filters the rows by ui.chip; nothing is stored, no store, no MMKV, so no Spec 99 amendment. The client does no counting or sorting.
  (b) Layout: each chip is at least 44 px high at every width (Spec 90 section 9; Engineering Standards 1.1). As c5 draws it at every width (c5:437-440 and :127-132), the chips sit in one sticky row that scrolls sideways (flex none, overflow-x auto, min-height 44 px), and each row has its clause under its label (small) and its value to the right; there is no 768 px mode and no md: row class, because the report column and the details sheet are at most 430 px at every viewport. The phone draws the same row shape, with the chips in a horizontal ScrollView (the task-519 strip form). There is one class-string assertion for each of these in report-page.ui.test.tsx (web) and reportPage.behaviour.test.tsx (phone, from reportPage.ts), on the chip row (flex none, overflow-x auto, 44 px) and on the row structure, and one tap test on each.
- Tags: C2 removes the o1 and o2 B9.22 owed entries it closes and re-tags the o3 and o4 B9.22 owed entries task-132 (the split), so task-520 leaves the page table before its card turns BUILT (TG3 reads every tag owner as an OPEN card). C2 runs report-schema --write before its commit.
- The landing clone rule in report-page-capture.ts: a clone (o4 to o8, cloned from o1) drops the bylaws roles, in the STRIP_ROLES form; the face Sides value is filled in the landing fill of every option that carries the face, so the capture's unfilled-value throw holds. page_all_null drops bylaws as it drops projects.

C3: records and the close (the card with the last work; the queue row MF-125 is written by the orchestrator on the board, Spec 137 7.1, so the queue file is not on the Files line).

4. Value words and data states
One word per state:
- A lot with no result rows shows no list, and Sides shows the dash (the bound value part's own dash in core.ts, as Rear and Front show it).
- A gated lot (lot_gate set; migrations/282 holds every code at not evaluated) has rows, so each contract target in its list reads "Not yet evaluated" and Sides shows the dash. The gated rows exist by the migrations/282 constraint bylaw_resolution_lots_gated_all_not_evaluated; the gated-lot test of section 7 reads that shape. No database run is owed for it.
- An evaluated row reads a number in its unit, "No limit" or "Does not apply", by the (status, value_kind) map held in the contract file: applies with number is the number in its unit; applies with unlimited or unregulated is No limit (codes 1 and 2 are both applies with no number in migrations/329, and c5 draws No limit for such a row); not_applicable is Does not apply; not_evaluated is Not yet evaluated. A pair c5 does not draw is left out, not guessed.
- A number row with no number is dropped whole, and the counts follow the rows that remain. A count row (storeys, units, bedrooms) whose stored number is not whole is dropped the same way, and the AC5 test has one case for it.
Sides on a lot with no row or a gated lot shows the dash, never the pending text. The Description's word Not yet available names the owed part this card binds today; fe.39 Not yet available is for a value with no stored field, which this one has.
The server text step: the list value is one pure function, bylawValueText, in format.ts, a new server text in format.ts, not the flagged rule len1_each. Its rule constant BYLAWS_RULE sits beside NEIGHBOURS_CARDS_RULE.
- It reuses formatCardValue (task-519) for m, m2, pct, storeys and units: lengths and areas in both units (RR-0705 item 1, RR-0706). Deviations from c5, each with its source: D1 both units in the list where c5 draws metres only (RR-0705 item 1 and RR-0706 rule every length on the report; RR-1070 chooses the mock edition, not the unit rule; RR-1075 item 1 keeps both units for now); D2 0.90 m where c5 writes 0.9 m, one string; D3 the overlay words c5 does not draw (RR-1076).
- The each form only joins a formatted length and the content word each: 3.0 ft (0.90 m) each.
- A ratio reads to two decimals with trailing zeros left off: fsi reads 0.6 × lot area, as c5 draws it.
- A slope reads as c5 draws it, 5 up for 3 across: the smallest whole run from 1 to 12 whose rise gives the stored ratio to two decimals, else run 1. The slope text is a conversion formatCardValue does not do, so the property test src/tests/property/report-bylaw-value.property.test.ts is on the Files line (Engineering Standards 12.12); the each text needs none.
- The FE-05 pin of 15 and the unbound check already stand in report-page.logic.test.ts (flagged.size) and admin-report-preview-live.logic.test.ts (fe05_flagged_rules), so no new pin is added. TEXT_RULES is not changed (report-honest-k2b pins it).

5. Data sources and when they hold a value
- Sides and the list read bylaw_resolution_results and bylaw_resolution_option_results at page request, by parcels.id and class detached_house.
- Both views hold rows for a lot only after the by-law results step has written its bylaw_resolution_lots row at the array width the applied migration names. The apply of 329 is owned by McBylaws (INC6), not by this card. Dev holds 329: the INC6-NIGHT row of .cursor/MCBYLAWS-QUEUE.md (:1354-1356, migration 329 reload, width 73) is DONE since 2026-11-17 with b5 PASS (counts, width 73), and the dev migrate log of 2026-12-09 (~/Buildo-scratch/dbjobs/MB42-342/dev/c2-mig.out) holds back only 279, 288, 291, 334 and 337. The header line WRITTEN, NOT APPLIED in migration 329 is its text from before that night, and the generated src/lib/db/generated/schema.ts (width 61) is stale; this plan does not rely on it. A lot with no row, or a row of another width (each view reads one width only), gives zero rows: no list, and Sides shows the dash.
- A gated lot has rows whose codes are all not evaluated.
- The overlay rows read parcels exception_number, is_in_ravine_protection_area and is_heritage_designated, which read-stored.ts already reads for the size sheet lot rows.

6. Generated outputs and their writers
- report-v2.decl.json and report-presentation.json: seed-report-v2.mjs --write (from page-text.json and its rules; both are on the Files line).
- docs/reference/maxbld-report-v2-schema.md, .schema.json, .types.ts and .sample.json: report-schema.mjs --write. A new declared field moves all four; task-519 moved the same four.
- src/tests/fixtures/report-page/ (goldens and props) and web_landing.sample.json: report-page-capture.ts.
- src/tests/fixtures/surfaces/report/: report-capture.ts --write then --check in C1 and C2, a fingerprint re-stamp only (its response_fixture is a legacy stub and stays as it is); mobile/__tests__/fixtures/surfaces/ is untouched and leaves the Files line.
- Spec 136 and surface-rule-map.json: generate-surface-handbook.mjs --write.
- 00_system_map.md: npm run system-map. rule-lists-by-kind.md: rule-lists.mjs page --write.
- Response fixtures: the response_fixture member of each golden is authored and carried over unchanged by the captures, so its writer is the lane, by hand, in the task-519 form. The lane adds the bylaws key and the o1 and o2 Sides value keys to every response fixture of src/tests/fixtures/report-page/ only. The captures then rebuild rendered_tree, fingerprint, the props and the landing fill. Each writer runs with --check before its commit.

7. Tests, written first
One entry per test with file, case, fixture, red assertion on the old shape, green assertion on the new shape and run mode (each file's own runner):
(1) report-bylaw-results-source.logic.test.ts (new lock, C1): kind bylaw_results present (red: absent); RS-1 both ways (a contract member that is no pair of its view fails; a contract column the view lacks fails); the join by class (o1 and o2 read detached_house; a wrong class fails); member principal.side_setback_m.
(2) report-binding.logic.test.ts (C1): the sources pin, ten to eleven (red on ten).
(3) report-page.logic.test.ts:
  - C1: the face test (a) both Sides read Not yet available (RR-0661 A2) is re-pinned to the new state, and the T3 test of the ONE pending set (four wait) to three; the FACE table row of above.sides gets its field, rule and key; the nine face keys become ten (the KEYS length count and the O1 and O2 key lists), o1.above.sides and o2.above.sides join the TWIN and golden key checks and every golden and props fixture; each re-pin has its old-red and new-green assertion; Sides on o1 and o2: 3.0 ft (0.90 m) for a stored 0.9 m, and the dash is asserted in the Sides test for no row and for a gated lot; a thrown read gives zero rows.
  - C1: the size-sheet test (c) B9.16 reads Not yet available on both options (task-520) is re-titled, and its comment says the size-sheet B9.16 row is NO TASK, not a task-520 gap; the why of the size-sheet B9.16 row (NO TASK, RR-0868) is rewritten to say the row is not drawn by c5 and the contradiction with the list is accepted, with the T3 pending set at three.
  - C2: a validator plant: a row with no label, a clause key that is missing or not a string, or a non-string value is dropped whole, and the heading count and every chip count equal the drawn rows after the plant.
  - C2: an empty or absent list gives no part; All equals the sum of the five chips with the three overlay rows counted once.
  - C2: one test per state, each with its own fixture row: a number in its unit, No limit, Does not apply, Not yet evaluated, and a number row with no number dropped.
  - C2: the test reads the five labels and their order from the contract; brief ids B9.22.1 upward; the clause on every row equals its stored evidence_ref, or is blank; no target twice across the two views; the c5 counts 29, 16, 7, 1, 2 and 3 on the sample.
  - C2: the TG3 owners pin (PINNED_OWNERS) loses task-520; the TG4 PINNED map loses one entry on o1 and one on o2.
(4) report-schema.logic.test.ts: the E-GAP count sentence and row count (C1 and C2); the face Sides rows assertion of the schema-page test changes in C1 from two rows reading task-520 to none.
(5) report-page.ui.test.tsx (web) and reportPage.behaviour.test.tsx (phone, C2): the tap and the layout assertions of section 3 (the chip row and the row structure, the same at every width), including the 375 px assertion in report-page.ui.test.tsx; on the phone, REPORT_UI_CLOSED gains chip, selectChip sets and clears a category, closeDetail resets chip, and select_chip reaches the host; each red on the old shape.
(6) report-favourite.logic.test.ts (C2): it counts aria-pressed="true" in the whole page and pins 1; the All chips add one per sheet, so it re-pins to the heart buttons only. This re-pin is not a red-first test: the old whole-page count turns red only when the chips land and the heart-scoped count is green before and after; line 55 and the o2 pressed, o1 not pressed pair stay; the red-first test of the chips is the tap test of AC6.
(7) admin-report-preview-live.logic.test.ts (C2): the exact bound-rule list gains BYLAWS_RULE.
(8) format.logic.test.ts and the new property test (C2): bylawValueText for each unit and word; the slope text gives back the stored ratio to two decimals for every whole rise and run up to 12.
(9) web-landing.logic.test.ts (C1 and C2): Sides is filled on every option that carries the face; the list is on o1 and o2 only; no dash or empty text.
(10) reportScreens.golden.test.ts (C1 and C2): the part-index and props pins move with the new parts; customer-report-read, report-shell-fields and surface-conformance are re-read at launch and re-pinned in the commit that moves them. The props goldens carry the chip member of REPORT_UI_CLOSED.
(11) nav-by-route.logic.test.ts (C2): the pinned report action names gain select_chip, and the ReportPageToggles row keeps one handler (red on the old list).
(12) src/tests/mctest/sweep.logic.test.ts (C2): one case: a by-law row whose clause is the empty string builds no blank part and passes the sweep rule (red: a blank clause part is flagged).
Every lock is proven in both directions before red is claimed.
Guards kept green, not on the Files line: report-no-maths.logic.test.ts, report-honest-k2b.logic.test.ts, consumer-parcel-lookup.infra.test.ts, register-locks-resolve.infra.test.ts (a duplicate FE id fails), handbook-rule-map.logic.test.ts, report-projects-part.logic.test.ts, parcels-tracked.infra.test.ts (the Tracked path never reads by-laws), and TG3b (24 NO TASK gaps and 12 retire rows, unchanged). tracked.ts and parcels-tracked.infra.test.ts join the launch re-read list as guards kept green. report-record.infra.test.ts, report-record.logic.test.ts, customer-report-compute.logic.test.ts and parcels-lookup-page.logic.test.ts are found by grep at launch and any that turns red or holds a moved count joins the Files line (trap 7).

8. Commit order and re-pins
- C0: the prereg and the panel, alone with the card.
- C1 red: the C1 tests staged alone; the pre-commit related run refuses; the failing lines go to docs/reports/red-evidence/MF-125/c1-red.txt; nothing lands.
- C1 green: register, ledger, view resolver, SQL, the read in both readers with the report-page.ts flag, kind branch and guard lists, the declared fields, Sides on o1 and o2, tags, writers. Re-pins: the sources pin (ten to eleven), the face Sides test and FACE row, the face keys (nine to ten) with the TWIN and golden key checks, the T3 pending set (four to three), the schema-page face Sides rows, the size-sheet test title, and the E-GAP sentence (two gaps fewer than the value task-485 leaves, GUESS).
- C2 red: the C2 tests staged alone, the same way, into c2-red.txt.
- C2 green: the contract, content keys, PAGE_RESPONSE_KEYS, core.ts, format.ts, renderers, toggles, the phone chip state (ReportUi, ReportActions, REPORT_UI), capture rule, the o3 and o4 re-tag. Re-pins: the E-GAP sentence again (two gaps fewer again, GUESS), TG4 (o1 and o2 one fewer each), the TG3 owners pin (task-520 leaves), the exact bound-rule list, the favourite count, the mobile part indexes and props goldens, REPORT_UI_CLOSED, the nav-by-route action names and the sweep case.
- C3: records and the close.

9. Size, GUESS
Source: task-519, the nearest analog (a new kind, a list part on Options 1 to 4, the same generated files), measured 320,044 characters of review diff at 23042f5ab (MORNING-DECISIONS.md, the orchestrator log before RR-0946). This card has two options, not four, and adds a view resolver and the value texts.
| Part | Characters (GUESS) |
|---|---|
| C1: source, view resolver, Sides, re-pins and writers | 90,000-130,000 |
| C2: contract, list, renderers, value texts, fixtures | 140,000-200,000 |
| Total | 230,000-330,000 |
Spec 137:209 allows about 80,000 a part and two parts, so this card needs its one size ruling: RR-1075 item 3 lets the output review run in as many parts of about 80,000 characters as the build needs, nothing exempt.

10. Known traps block
1: applies, sections 7 and 8: the sources pin (ten to eleven, C1), the T3 pending set, the face Sides test, the FACE row and the face keys nine to ten (C1), the schema-page Sides rows (C1), the E-GAP sentence (both C1 and C2, each re-pinned), TG4 and the TG3 owners pin (C2), each re-pinned in the commit that closes the gap; the TG3 owners pin moves when task-520 leaves it with its last tag.
2: applies, section 6: every generated output on the Files line is named with its writer, and each writer runs --write then --check in its commit.
3: applies, section 8: commit messages name MF-125 and FE-68 (the FE pattern of cite-parse.mjs:31) and the rulings in words; no M-n, LC-n, R-XX, INV-n or BOOT-1 token.
4: applies, the plan header and section 0: cites re-pointed at board head cdd3afd10; in the 24 paths shared with task-485 they are by content and re-read after the task-485 fold.
5: applies, section 6: the new response key bylaws and the Sides value keys go into every response fixture of src/tests/fixtures/report-page/, its page and props goldens and the landing fill; the report surface goldens take a fingerprint re-stamp only.
6: not applicable, no file is added under a chk3 component glob: the renderers and constants are edited in place, and the contract is schema data outside those roots.
7: applies, section 7: every test found by grep that turns red or holds a moved pin is on the Files line; the guards that stay green are named there.
8: applies, section 5: the views hold rows only after the by-law results step writes the lot row at the applied width; a gated lot holds not-evaluated rows.
9: applies, section 6: the response_fixture members of src/tests/fixtures/report-page/ are written by the lane by hand; the captures write the rest.
10: applies, the Description: the Files line is written once, and this plan only refers to it.
11: applies, C0 and section 13: the prereg, panel, red evidence and grounder files are each written once by their tool; a second write takes the next number.
12: applies, section 3 C2 renderers part (b): c5 layout at every width; the column is at most 430 px.
13: applies, section 4: Sides no-value is the page's dash (null_value, report-presentation.json), never the pending text; the list words are a number in its unit, No limit, Does not apply and Not yet evaluated, all made by the server (FE-05); each word names its source (c5:1821 or the contract).
14: applies, sections 1 and 11: task-132:136 (Sides as on Option 2) and :181 (B9.22 unowned) are answered by the split; the size-sheet Sides stays not a gap (RR-0868); task-522's exception number (F13) feeds the overlay row.

11. Not built here
- Sides and the list on o3 and o4 (task-132).
- A McTest row: FE-40 makes the catalogue one data file; it asks no row per card.
- A new part member or kind, or either schema file.
- Spec 126: task-519 added a dated item there; no rule text of it moves for this card.
- The unit switch c5 draws: noted by the operator (RR-1075 item 1), not built here.
- The task-132 card body (:115, :136, :181) still reads B9.22 unowned and Sides Not yet available after C2 re-tags the o3 and o4 entries task-132. TG3 passes, because the owner card is open; the mismatch is accepted until task-132's own rewrite against c5.

12. UNVERIFIED
- That the push of 2026-12-10 finished (the task-485 card says it has).
- The E-GAP, TG3 and TG4 values task-485 leaves (its plan expects 116 gaps and 92 with a task, and TG3 at eight owners).
- Whether the test stack holds migration 329 (dev holds it, section 5). The code ships safe either way: without 329 the read gives zero rows, so no list and Sides shows the dash (AC2). AC1 and AC4 are proven on a stack where 329 is applied; the PREPARE output of C1 (d) records host, current_database() and the view comment text, which names the migration live; if no stack holds 329 at the red and green runs, those two criteria are closed as fixture-proved with a dated note that the live proof is owed after the McBylaws apply, and the card is not blocked on it.
- That unregulated rows are the ones c5 draws as No limit.
- That stored roof_slope_max values give 5 up for 3 across on c5's sample lot.
- That no test outside section 7 reads the o1 or o2 part count; the lane greps again at launch.
- All sizes.
- The phone chip strip as a horizontal ScrollView: c5 is a web mock, so this is derived from task-519's strip form.

13. Owed before plan-prep post
- The seat reports are written (seat-integration-1.md, seat-reality-check-1.md, seat-regression-1.md) and ruled in pass 2 (26 findings: 24 CONFIRMED with 1 HIGH, 2 REJECTED); GROUNDER-PLAN.md is saved again with the Seat lines and the five changed pass 1 lines.
- TRIAGE-PLAN.md with one outcome line per CONFIRMED finding of both passes and the CONFLICT.
- Pass 2 confirmed one HIGH (regression#1, the phone chip state). Whether plan-prep review runs --new-round for it is the orchestrator's (Spec 08:365, RR-0385; the reading at MORNING-DECISIONS.md:1783).
- Orchestrator steps for task-132 and task-525: (1) done on 2026-12-10: TASK-520 is in task-132's front-matter dependencies; front matter is outside the Plan hash (check-lane-close.mjs planHash comment), so task-132's reviewed plan folder is not voided. (2) task-132's body lines :115, :136 and :181 wait for its own rewrite against c5 (a body edit voids its plan hash). (3) task-525's overlap is checked when it has a Files line; its place behind this card stands on RR-1066 (add 525 to behind 520).
- FOLD-CHECK.md by the plan grounder, then the last Plan line.

14. Operator answers (no question is open)
1. Size: answered by RR-1075 item 3. The output review runs in as many parts of about 80,000 characters as the build needs (GUESS 230,000-330,000 in all), nothing exempt.
2. Overlay words c5 does not draw: answered by RR-1076. A lot in the ravine protection area reads In the area, a heritage designated lot reads Designated, and a lot with no zoning exception number has no exception row (the count follows).
3. Order: answered by RR-1075 item 4: task-485, task-520, task-525, then task-132. task-132 depends on this card (section 1).
4. Units: answered by RR-1075 item 1. The list shows both units for lengths, for now (for example 0.9 m reads 3.0 ft (0.90 m) each). He noted that the mock gives the user the choice of unit; that switch is not built here (section 11).

Plan review round 1: 91 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-520/GROUNDER-PLAN.md; triage docs/reports/reviews/task-520/TRIAGE-PLAN.md
plan-compliance-agents-s5-1to3#1 MED folded by the (status, valu
plan-compliance-agents-s5-1to3#2 MED folded so this step is the
plan-compliance-agents-s5-1to3#3 MED folded The lane walks the t
plan-compliance-agents-s5-1to3#4 MED folded cites re-pointed at
plan-compliance-agents-s5-1to3#6 MED folded The renderers draw t
plan-compliance-agents-s5-1to3#7 MED folded each re-pinned in th
plan-compliance-agents-s7-s11#1 MED folded the exact union is p
plan-compliance-agents-s7-s11#3 MED folded One entry per test w
plan-compliance-agents-s7-s11#4 MED folded Every lock is proven
plan-compliance-agents-s7-s11#5 MED folded an owner file before
plan-compliance-inc-1#3 MED folded Sides on a lot with
plan-compliance-inc-1#4 MED folded The counts the walk
plan-compliance-inc-1#5 MED folded the push of 2026-12-
plan-compliance-inc-1#6 MED folded a new server text in
plan-compliance-mobile-90#1 MED folded by existing part mem
plan-compliance-mobile-90#2 MED folded they neither count n
plan-compliance-mobile-98#2 MED folded task-518, task-522 a
plan-compliance-mobile-98#6 MED folded It writes every targ
plan-compliance-mobile-98#7 MED folded the dash is asserted
plan-compliance-mobile-99-p1#1 MED folded a new server text in
plan-compliance-mobile-99-p1#2 MED folded C1 removes the task-
plan-compliance-mobile-99-p1#3 MED folded nothing is stored, n
plan-compliance-mobile-99-p1#4 MED folded There is one class-s
plan-compliance-mobile-99-p1#5 MED folded The lane walks the t
plan-compliance-mobile-99-p2#2 MED folded STOP unless all of t
plan-compliance-mobile-99-p2#3 MED folded so the target set ha
plan-compliance-mobile-99-p2#4 MED folded Each commit runs rep
plan-compliance-ms-1#2 MED folded The Description's wo
plan-compliance-ms-1#3 MED folded the pre-commit repor
plan-compliance-ms-1#5 MED folded The clause key is re
plan-compliance-ms-1#6 MED folded The five chip labels
plan-compliance-ms-1#8 MED folded The protected-file s
plan-compliance-plan-protocol#1 MED folded unit (scripts/seeds/
plan-compliance-plan-protocol#2 MED folded C2 removes the o1 an
plan-compliance-plan-protocol#3 MED folded folds 0362782ac, 9cb
plan-compliance-plan-protocol#5 MED folded the bound value part
plan-compliance-step-132#1 MED folded TG3 reads every tag
plan-compliance-step-132#2 MED folded STOP unless all of t
plan-compliance-step-132#3 MED folded The flagged rule len
plan-compliance-surface-136#3 MED folded ONE register row FE-
plan-compliance-surface-136#4 MED folded The heading is a con
plan-compliance-surface-136#5 MED folded fe.39 Not yet availa
plan-engineering-eng-all#2 MED folded including the 375 px
plan-error-paths#1 MED folded each path has its ow
plan-error-paths#3 MED folded a target in both vie
plan-error-paths#4 MED folded every count is the l
plan-error-paths#5 MED folded A lot with no result
plan-error-paths#6 MED folded each value from its
plan-ux#2 MED folded a tap selects one ch
plan-ux#3 MED folded each row has its cla
plan-ux#5 MED folded the list words are a
integration#1 MED folded a fingerprint re-sta
integration#2 MED folded an opts flag bylaws:
integration#3 MED folded are found by grep at
integration#4 MED folded A row whose clause i
integration#6 MED folded front matter is outs
reality-check#1 MED folded The code ships safe
reality-check#2 MED folded neighboursOrUnavaila
reality-check#3 MED folded A NULL heritage or r
reality-check#4 MED folded the chips are one st
regression#1 HIGH folded REPORT_UI gains sele
regression#2 MED folded The key bylaws joins
regression#3 MED folded the nine face keys b
regression#4 MED folded tracked.ts and parce
regression#5 MED folded the mismatch is acce
regression#8 MED folded there is no 768 px m

## Implementation Notes
DATED NOTE 2026-12-07 (board record by the orchestrator): PLAN-520-v1 posted. Card F (task-518) measured too big for one card at the planner check (~/Buildo-scratch/lanes-20261207/mcreport518/grounder-planner-check.txt section 2). The operator ruled option A (RR-0871): Sides and the By-laws that apply list are task-520, which runs after its parent task-518; the This-lot box and the phone options sheet are task-521 under his section ruling RR-0864 (the orchestrator's reading, recorded in RR-0871). The grounder ruled the planner's other two questions answered (the protected-file sign-off by RR-0866 and RR-0867 item 1; the counts by draft v3, RR-0794 and RR-0867 item 3) and the retire switch settled by RR-0868 (nothing retired). The three plans were handed back together by the task-518 planner (planner-handback-v2.txt in the same folder). The card title is left as created, so the card file name on the Files line holds. Planning only: launches after task-345 folds (RR-0863), task-518 first.

2026-12-11 taken on the board at lane launch (lane mcreport520, worktree /Users/brettpreston_macmini/Buildo-wt-mcreport520, branch wf2/mcreport520), RR-0240

2026-12-11 session 1 (lane mcreport520): C0 records commit, prereg-MF-125-1.json (round 273, claimed in ~/Buildo-scratch/ids/round-273) and docs/reports/panels/MF-125.json, written once by the lane tool from prereg-MF-130-1.json (round 272, the newest prereg on this tip), alone with the card before any surface path moves.

2026-12-11 session 1: C1 red attempt, the five C1 test files staged alone with the card (the lock report-bylaw-results-source.logic.test.ts and the re-pins of report-binding, report-page, report-schema and customer-report-read); the page data, declaration, register and fixtures held at HEAD during the attempt (method in docs/reports/red-evidence/MF-125/c1-red.txt).

2026-12-11 session 1: C1 green. Deviations from the plan text, each named for the output grounder: (1) the contract file lands in C1 with the views, the read columns and the one target principal.side_setback_m (the plan places the contract in C2 and reads it in C1 in the readNeighboursContract form); C2 adds the list targets, labels, categories and units. (2) BYLAWS_RULE, the list declared field and its guard pairing land in C2 with the list part; C1's guard is: bylaw_results binds a contract target with len_ft_m_paren only. (3) The Sides value is also withheld for an option not shown (the shownPermitted gate every face value takes), besides no row, a gated lot and a row with no number. (4) The no-row, gated and thrown-read Sides cases are in the new lock report-bylaw-results-source.logic.test.ts, not report-page.logic.test.ts. (5) customer-report-read.logic.test.ts T4 call order re-pinned 9 to 14 (the by-law read on its own client); its fake answers the by-law statement with no rows. (6) web-landing.logic.test.ts is unchanged in C1: its existing nothing-pending test covers the filled Sides of the sample. PREPARE (plan C1 (d)) is the orchestrator's: statement handed back in the lane folder (PREPARE-C1d.sql).

DATED NOTE 2026-12-11 (lane mcreport520, session 2; the task-480/485/487 form; basis RR-0570 and Spec 137 7.6 trap 7; orchestrator log MORNING-DECISIONS.md "task-520 Files line widened", not a ruling): five paths join the Files line, by the separate grounder Sonnet-Files-G520 (lane folder GROUNDER-FILES-G520-handback.txt). The hook text that names the route: "Declare it on the task or move it to its own task" (scripts/hooks/check-task-files.mjs:73). (1) src/tests/parcels-tracked.infra.test.ts and src/tests/report-record.infra.test.ts, a test-fixture change only (grounder ask 1: "Ask 1 granted. The fix is right and is a test-fixture change, not a code change"): the track POST and the record writer reach the customer read (ensureLotRecord -> readOrComputeLot -> readCustomerRecord, bylaws: true), so each fake pool answers the by-law statement with no rows; the expectation of 1 logError is kept. Plan line 272's sentence "the Tracked path never reads by-laws" is true of the list path (GET, readStoredRecord with no opts) and not of the POST path through ensureLotRecord. (2) src/lib/parcels/report-compute.ts, src/tests/customer-report-compute.logic.test.ts and src/tests/report-compute-phases.logic.test.ts (grounder ask 2: "Ask 2 is inside the card: build it now. AC 1 and AC 4 require Sides and the list on the page the customer actually sees, and the computed path is one of the pages shown."): a reader the plan missed, a deviation for the output review: computeLot passes bylaws (bylawResultsOrNone(() => readBylawResults(lot), lot.parcel_id)) into projectStoredPage, so the computed first-open page carries Sides (C1) and the list (C2), equal to the stored read; red first in customer-report-compute.logic.test.ts C2b (Sides half in C1, the list half in C2). No plan text changes.

2026-12-11 session 2: C1 green with the computed path. Departure (7): every fake pool's by-law line matches the by-law read on its own text (NULL::text AS option) rather than the grounder's /FROM bylaw_resolution_results/, because the compute batch statement (WITH page AS) reads the same view and the view-name matcher answered it with no rows (computeLot then gave null in five unrelated tests; first red attempt discarded, c1b-computed-red.txt).

2026-12-11 session 2: station on fa0de2c81 FAIL (mobile-tests: reportScreens.golden T1, the five page props goldens drew the o1 and o2 face Sides in the pending style). The props member rewritten by the lane's scratch run of reportProps(view) (the REPORT_PROPS_WRITE form of reportScreens.golden.test.ts:27-35, the task-485 form; tools/props-write.ts in the lane folder): 9 lines, the Sides value class only.

2026-12-11 session 2: C2 red attempt, the C2 test files staged alone with the card; the C2 data and generated files held at the C1 tip and the two value functions of format.ts held as signature-only stubs during the attempt (method in docs/reports/red-evidence/MF-125/c2-red.txt). The phone test file is staged too, but the pre-commit related run does not run the phone tests (jest); its red is not proven by the hook.

2026-12-11 session 2: C2 green. Departures for the output grounder: (8) ReportUi.chip is optional (chip?: Record<string, string>) so the phone tests' ReportUi literals without it still type; REPORT_UI_CLOSED carries chip: {}. (9) The chips are always six and the groups always five (a category with no row shows 0), AC 4's form. (10) The list is placed in the size sheet after the All the numbers rows and before the version line (c5:1821 draws it after the notes, before the footer line). (11) The value words are page texts bylaw.* named by the contract (values, overlays, categories, heading, all); the overlay rows are built only when the option has 1 or more by-law rows. (12) The list is built for an option whether or not it is shown (a gated lot's rows read Not yet evaluated, AC 3); Sides keeps the shown gate. (13) core.ts reads the categories as (categories ?? []) so the module loads on a C1-form contract (the red method). (14) report-page.ui.test.tsx T7 face Sides re-pinned in C2 (a C1 pin the C1 runs did not reach). (15) The phone red is not proven by the hook (jest is not in the related run).

2026-12-11 session 2: departure (16): the FE-05 digit audit (admin-report-preview-live.logic.test.ts B2, whose list only shrinks) refuses a digit in a page text, so the roof slope label reads Roof slope above the second storey (c5:1821 draws 2nd storey) and the zoning exception clause form 900.2.10({number}) is contract data (overlays exception clause_form) filled by the producer, not a page text.

2026-12-11 session 2: station on 51312e667 FAIL (mobile-tests: the new phone test compared whole chip nodes, whose styles follow the selection); the comparison now reads the count part refs only. Test-only fix.

2026-12-11 session 2: station on a05379050 FAIL (surface-conformance C-12: the web renderer structural pin; ReportPage.tsx C-2b 111 to 113, C-8 239 to 256 from the list's hand-built elements); re-pinned with a dated comment (the task-485 and task-521 form). Test-only fix.

2026-12-11 session 2: STATION PASS on 7aebec780 (~/Buildo-scratch/push-station/pass/7aebec780519bbf9ff94b10711fd4f2d47000687.pass), after two test-only station fixes (a05379050 phone chip test, 7aebec780 renderer structural pin). Is-it-current checks on the tip: emit-mobile-surfaces ok (8 surfaces, 55 goldens), surface-registry clean (182), rule-lists page current. Output review round 1: context-r3.md (backlog-brief.mjs); --review-diff task-520 at 7aebec780: 54 files, 337,059 characters, nothing exempt; lens-input cut it into 4 parts; the code-review lens once per part, bare command. docs/reports/lanes/2026-12-11/mcreport520/: in-out-code-review-p1..p4, out-code-review-p1..p4, TASK, FINDINGS.md: 23 findings, HIGH 2 (p3#1, p4#1), MED 7, LOW 14. Untriaged: grounder owed; no fix before it rules.

2026-12-11 session 4: the round 1 grounder file GROUNDER.md (Sonnet-Out-G520R1) placed unedited by rule-lists.mjs save-report (every cite re-checked, rc 0): 23 verdicts, 4 CONFIRMED (all LOW: p2#5, p3#2, p4#1, p4#2), 19 REJECTED (the HIGH p3#1 included), 0 CONFLICT, and its Validation section. TRIAGE.md opened; the four fixes follow in one commit.

2026-12-11 session 4: round 1 fix red attempt: the five changed test files staged alone with the card, with the roof-form check of bylawContractProblems switched off in memory of the working tree (one line) and page-text.json and the landing sample not yet changed (method in docs/reports/red-evidence/MF-125/r1-red.txt).

DATED NOTE 2026-12-11 (lane mcreport520, session 4; round 1 ruled by the separate grounder Sonnet-Out-G520R1 and its follow-up on departure 16). (1) Correction of the session 2 review note: Replace, quoted: "FINDINGS.md: 23 findings: HIGH 2 (p3#1, p4#1), MED 7, LOW 14" with "FINDINGS.md: 23 findings by lens grade: HIGH 1 (p3#1), MED 9, LOW 8, NIT 5" (the counts of the discarded no-context runs); the commit message of 54ed5c293 keeps the stale count, a known error of a records commit (no amend). After the ruling: 0 HIGH, 4 CONFIRMED (all LOW), 19 REJECTED. (2) Departure 7: the fake pools match the by-law read on its own text (NULL::text AS option), not the /FROM bylaw_resolution_results/ line of the Files-G520 ruling, because the compute batch statement reads the same view (the first computed red attempt failed five unrelated tests, c1b-computed-red.txt); the fakes still end in a throw. (3) Departure 16 (A), the grounder ruling: the roof slope label is restored to the c5 words Roof slope above the 2nd storey (RR-0796, RR-1070, RR-0839), its ordinal a dated kind-position entry of the digit audit (route (i)). (4) Departure 16 (B), recorded only: the clause form 900.2.10({number}) stays contract data as the reviewed plan gives it; the fe.05 and R3-02 flag is an output-record note, no change and no question. (5) Departure 15: the phone red stays unproven. The phone test file can be run only by jest, which the pre-commit related run does not run, and the only allowed route for a test run from a lane session is the push station, which runs the whole suite on a clean committed tip; holding the phone code at its pre-C2 state would need a commit of old code or a checkout, both outside the rules. Owed as a proof by the orchestrator. (6) EXTRA 1 (plan test 9, the web-landing C2 half): built; the landing sample response gains the bylaws rows of the v21 fixture and web-landing.logic.test.ts pins the list on Options 1 and 2 only, every part a text. (7) EXTRA 2 (plan test 11, nav-by-route): not built, a departure: nav-by-route.logic.test.ts:65 says disclosure actions are not in its scope (select_chip is a disclosure action), and its one-handler row for ReportPageToggles.tsx still holds; the chip tap is proven by report-page.ui.test.tsx and the phone action by reportPage.behaviour.test.tsx. (8) EXTRA 4: core.ts reads the categories without the ?? [] guard (the red method of this round does not need a C1-form contract). Fixes: p2#5 and p3#2 in report-bylaw-results-source.logic.test.ts, p4#1 in report-page.logic.test.ts, p4#2 in report-schema.logic.test.ts; red evidence docs/reports/red-evidence/MF-125/r1-red.txt.

2026-12-11 session 4: EXTRA 1 detail: the landing sample's bylaws rows carry illustrative words for the three rows the v21 fixture reads Not yet evaluated (Front yard, From the lane centre line, Bedrooms), because the landing sample shows no pending or not-yet text anywhere (RR-0602, RR-0603; web-landing.logic.test.ts).

2026-12-11 session 4: TRIAGE.md outcome lines: out-code-review-p2#5, p3#2, p4#1 and p4#2 fixed:cce73f342.

## References
- docs/reports/reviews/task-520/GROUNDER-PLAN.md
- docs/reports/reviews/task-520/TRIAGE-PLAN.md
- docs/reports/reviews/task-520/seat-integration-1.md
- docs/reports/reviews/task-520/seat-reality-check-1.md
- docs/reports/reviews/task-520/seat-regression-1.md
- compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
- compliance:eng-all docs/specs/00_engineering_standards.md
- compliance:agents-s5-1to3 docs/specs/00-architecture/08_agents.md
- compliance:agents-s7-s11 docs/specs/00-architecture/08_agents.md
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
- RR-0385 McFix Final plan: Opus plans and builds, engineering seat, two rounds, validation without the operator, unbuilt gates withdrawn, tests are the focus — "proceed. Are there any more questions - Label all realted tasks McFix Final. Ensure the previously mentioned tasks outside this plan are either updated or deleted or kept" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1915)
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
- RR-0385 McFix Final plan: Opus plans and builds, engineering seat, two rounds, validation without the operator, unbuilt gates withdrawn, tests are the focus (names RR-0385) — "proceed. Are there any more questions - Label all realted tasks McFix Final. Ensure the previously mentioned tasks outside this plan are either updated or deleted or kept" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1915)
- RR-0794 the approved report design is draft v3 (names RR-0794) — "obviously the current one" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4171)

## Prior reviews and lane reports
### task-520 (this task)
- docs/reports/reviews/task-520/FINDINGS-PLAN.md
- docs/reports/reviews/task-520/FOLD-CHECK-2.md
- docs/reports/reviews/task-520/FOLD-CHECK.md
- docs/reports/reviews/task-520/GROUNDER-PLAN-2.md
- docs/reports/reviews/task-520/GROUNDER-PLAN-3.md
- docs/reports/reviews/task-520/GROUNDER-PLAN-4.md
- docs/reports/reviews/task-520/GROUNDER-PLAN.md
- docs/reports/reviews/task-520/REFRESH-PLAN-1.md
- docs/reports/reviews/task-520/TRIAGE-PLAN.md
- docs/reports/reviews/task-520/seat-integration-1.md
- docs/reports/reviews/task-520/seat-reality-check-1.md
- docs/reports/reviews/task-520/seat-regression-1.md
- docs/reports/lanes/2026-12-07/mcreport518/REPORT.md (lane report naming task-520)
- docs/reports/lanes/2026-12-09/mcphone532/REPORT.md (lane report naming task-520)
### task-518 (dependency)
- docs/reports/reviews/task-518/FINDINGS-PLAN.md
- docs/reports/reviews/task-518/FOLD-CHECK.md
- docs/reports/reviews/task-518/GROUNDER-PLAN.md
- docs/reports/reviews/task-518/TRIAGE-PLAN.md
- docs/reports/reviews/task-518/seat-integration-1.md
- docs/reports/reviews/task-518/seat-reality-check-1.md
- docs/reports/reviews/task-518/seat-regression-1.md
- docs/reports/lanes/2026-12-07/mcengine188/REPORT.md (lane report naming task-518)
- docs/reports/lanes/2026-12-07/mcrecords502/REPORT.md (lane report naming task-518)
- docs/reports/lanes/2026-12-07/mcreport518/REPORT.md (lane report naming task-518)
- docs/reports/lanes/2026-12-07/mcreport522/REPORT.md (lane report naming task-518)
- docs/reports/lanes/2026-12-08/mcphone523/REPORT.md (lane report naming task-518)
- docs/reports/lanes/2026-12-08/mcreport521/REPORT.md (lane report naming task-518)
### task-522 (dependency)
- docs/reports/reviews/task-522/FINDINGS-PLAN.md
- docs/reports/reviews/task-522/FOLD-CHECK.md
- docs/reports/reviews/task-522/GROUNDER-PLAN.md
- docs/reports/reviews/task-522/TRIAGE-PLAN.md
- docs/reports/reviews/task-522/seat-integration-1.md
- docs/reports/reviews/task-522/seat-reality-check-1.md
- docs/reports/reviews/task-522/seat-regression-1.md
- docs/reports/lanes/2026-12-07/mcreport518/REPORT.md (lane report naming task-522)
- docs/reports/lanes/2026-12-07/mcreport522/REPORT.md (lane report naming task-522)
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
- docs/reports/lanes/2026-12-07/mcrecords502/REPORT.md (lane report naming task-345)
- docs/reports/lanes/2026-12-07/mcreport345/REPORT.md (lane report naming task-345)
### task-485 (dependency)
- docs/reports/reviews/task-485/FINDINGS-PLAN.md
- docs/reports/reviews/task-485/FOLD-CHECK-2.md
- docs/reports/reviews/task-485/FOLD-CHECK.md
- docs/reports/reviews/task-485/GROUNDER-PLAN-2.md
- docs/reports/reviews/task-485/GROUNDER-PLAN-3.md
- docs/reports/reviews/task-485/GROUNDER-PLAN-r1.md
- docs/reports/reviews/task-485/GROUNDER-PLAN.md
- docs/reports/reviews/task-485/TRIAGE-PLAN-r1.md
- docs/reports/reviews/task-485/TRIAGE-PLAN.md
- docs/reports/reviews/task-485/seat-integration-1.md
- docs/reports/reviews/task-485/seat-integration-2.md
- docs/reports/reviews/task-485/seat-reality-check-1.md
- docs/reports/reviews/task-485/seat-reality-check-2.md
- docs/reports/reviews/task-485/seat-regression-1.md
- docs/reports/reviews/task-485/seat-regression-2.md
- docs/reports/lanes/2026-12-07/mcrecords502/REPORT.md (lane report naming task-485)
- docs/reports/lanes/2026-12-09/mcphone510/REPORT.md (lane report naming task-485)
- docs/reports/lanes/2026-12-09/mcphone532/REPORT.md (lane report naming task-485)
- docs/reports/lanes/2026-12-10/mcreport485/REPORT.md (lane report naming task-485)

## Dependencies
- task-518 Finish the built report sections: the no-task gaps of the summary, lot information and Options 1 and 2 (Neighbourhood, the This-lot box, Sides, the by-law list and the rest) · status: BUILT
  final summary: Landed on wf2/mcreport518: ea68ef270 commit 0 (prereg-MF-121-1, round 255); 5453c403b C1a (the neighbourhoods binding source, FE-66, policy-ledger row, panel MF-121, PARCEL_SQL subselect, producer branch) and 58eec764d its follow-up (consumer registry, Target Files of Specs 57, 65, 67, 78); 09eef454e C1b (F16 bound, F2.1 City lot record, G4 phone footer, 22 tags retagged to task-520, task-521, task-522); 8b742cf53 and c48c12d3e test-only fixes from station runs 1 and 2; 892942eae output review round 1 records (code-review lens, three parts, 14 findings); 406d9ac1e the test-only round 1 fix (three test files); 05683bda4 STATION.pass of 406d9ac1e, GROUNDER.md and TRIAGE.md. Every commit through the real hooks (GATE OK, POLICY CHECKS OK). Red then green: docs/reports/red-evidence/MF-121/neighbourhood-source-lock-red.txt and lot-footer-red.txt, green in the landed commits; the phone behaviour block red by reading, green at the station. Station PASS on 406d9ac1e (suite 0 failed; mcfront-proof.infra.test.ts 17 tests passed); only records changed after it. Gap table 168 rows: 139 gaps, 90 with a task, 49 NO TASK, 6 retirements, 23 not a gap (docs/reference/maxbld-report-v2-schema.md). Grounder Sonnet-Rule-O518 (separate): 10 CONFIRMED (all LOW or NIT), 4 REJECTED, the four deviations accepted; outcomes check: 10 ids. Review round 2 skipped: test-only fix with a later station pass. The three-part round stands by RR-0916 (this card only). DoD 1 plan section 1; 2 and 3 the red files and hook tails; 4 station PASS; 5 dated rulings in the notes; 7 these shas; 9 the plan Principles line. OPEN: acceptance 1 on the live lot A0175 (no DB in this lane; dev read left to the orchestrator); DoD 6 (the MF-121 queue row) left to the orchestrator on the board.

Review round 1: 9 fixed, 0 task, 0 ruling, 0 wontfix, 1 pile; grounder docs/reports/lanes/2026-12-07/mcreport518/GROUNDER.md; triage docs/reports/lanes/2026-12-07/mcreport518/TRIAGE.md
- task-522 The Options 1 and 2 size sheet: lot rows, version line, notes and counts · status: BUILT
  final summary: task-522 (MF-127): commits 5da6ba92c (commit 0), 0777bcdd2 (C1, review part 1: the lot rows, Buildable width, Front yard (estimated), the version line, the cost tile sub), 3284f5054 and 571a7a02f (C1 fixes), 53d655023 (C2, review part 2: the notes and counts), 6b179a7ab and 6dcafb137 (C2 fixes), 4b3ac82aa (review round 1 records), a853619e5 (round 1 fix; station pass, the last work commit), 86b33a5b0 (round 1 line), 4a4b0e45f (review round 2 records), e8ecb05f3 (round 2 grounder and triage). Round 1 in two parts under RR-0920 (b), round 2 in three parts under RR-0922 item 1, for this card only. Round 2: 9 CONFIRMED (LOW or NIT, piled), 6 REJECTED; no fix after round 2. Acceptance 9 and 10 left open (reasons in the notes). BUILT; not folded.

Review round 1: 4 fixed, 0 task, 0 ruling, 0 wontfix, 1 pile; grounder /Users/brettpreston_macmini/Buildo-scratch/lanes-20261207/mcreport522/GROUNDER-r1.md (round 1 as issued by Sonnet-Rule-O522 at 4b3ac82aa, sha256 dd0c9951590e, never placed in the lane folder); triage /Users/brettpreston_macmini/Buildo-scratch/lanes-20261207/mcreport522/TRIAGE-r1.md (fix a853619e5, STATION PASS)

Review round 2: 0 fixed, 0 task, 0 ruling, 0 wontfix, 9 pile; grounder docs/reports/lanes/2026-12-07/mcreport522/GROUNDER.md; triage docs/reports/lanes/2026-12-07/mcreport522/TRIAGE.md
- task-345 Report page schema: every gap in the approved report gets its task, shown in one generated table (summary, lot information, Options 1 to 8, footer). Task-67 is joined into this card. · status: BUILT
  final summary: task-345 (MF-120), lane mcreport345. Commit 0 96c3c9395 (prereg-MF-120-1, round 253); commit 1 4912fe9a4: every waiting part and owed entry of report-page.json carries a task tag, 73 owed entries join the owed list, report-schema.mjs prints Report gaps by section with the count line 142 gaps, 93 with a task, 49 NO TASK, 6 task-132 retirements, 23 not a gap over 171 rows; the design-fit proof row (task-67 joined) has blockedBy [] with its reason; page goldens and the landing sample re-captured by fingerprint only; commit 2 b84844317: the Spec 126 dated note. Tests first (red.out, green.out; hooks GATE OK). Station PASS on b84844317. Nothing retired (RR-0868). Output review round 1 in two parts: 5 confirmed, all LOW or NIT, piled.

Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 5 pile; grounder docs/reports/lanes/2026-12-07/mcreport345/GROUNDER.md; triage docs/reports/lanes/2026-12-07/mcreport345/TRIAGE.md
- task-485 McReport card 2: the main pictures from the picture tuner, drawn as the most recent mock draws them, and the place to load all three kinds of picture · status: BUILT
  final summary: task-485 (McReport card 2, MF-130), lane mcreport485. C0 a92783f26 (prereg-MF-130-1, round 272, and the MF-130 panel record). C2 165754ba6, 81c1b848f, e3aadd231, 29b5ba5cb: the place to load main pictures, 3D concepts and blueprints, keyed by picture place, with the frame filter. C4: f7d97c348 the customer picture read, its signer and the lookup wiring; 2e0dc9798 and 0d2eb3b4a the phone pictures with the Expo image component, the number badge and the tiles; 9654d94ba departure ruling 6; 8d51dcfc6 departure rulings 1 and 2; 0794f0c91 and 2bb73e205 the web drawing as candidate 5 draws it; 72a826a28 the page table and the three spec notes; 2ba265a60 the render tool scripts/surfaces/report-pictures.ts. 2993d6f86 the live-database picture store evidence. Round 1 fix 574db3e8f (out-code-review-p5#1); STATION PASS on 574db3e8f, the last work commit (STATION.pass). Status BUILT: AC 1, 3, 9 and 10 are met; AC 2, 4, 5, 6, 7, 8 and 11 stay open (the session 9 note names each reason). NOT VERIFIED: the storage bucket check (media-assets.db arm d) and the signer against real Storage; expo-image on a device; the web drawing and the landing sample in a real browser; the four interior option sets of 2026-12-06, which the tool cannot render until the operator re-saves them.

Review round 1: 1 fixed, 0 task, 0 ruling, 0 wontfix, 25 pile; grounder /Users/brettpreston_macmini/Buildo-scratch/lanes-20261210/mcreport485/GROUNDER-round1-as-committed-574db3e8f.md (round 1 as ruled, Sonnet-Out-G485, outputs at f95381ba5, fix 574db3e8f); triage /Users/brettpreston_macmini/Buildo-scratch/lanes-20261210/mcreport485/TRIAGE-round1-as-committed-574db3e8f.md

Review round 2: 0 fixed, 0 task, 0 ruling, 0 wontfix, 25 pile; grounder docs/reports/lanes/2026-12-10/mcreport485/GROUNDER.md; triage docs/reports/lanes/2026-12-10/mcreport485/TRIAGE.md
