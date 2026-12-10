---
id: TASK-520
title: Sides and the By-laws that apply list in the size sheet (Options 1 to 4)
status: LATER
assignee: []
created_date: '2026-12-07T17:02:00Z'
updated_date: '2026-12-10T20:28:00Z'
labels:
  - LANE-REPORT
  - McFrontend
milestone: m-3
dependencies:
  - TASK-518
  - TASK-522
  - TASK-345
  - TASK-485
priority: high
type: build
ordinal: 1009
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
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
  - 375 px on the web: the chips wrap, each chip is a 44 px target, and each by-law row stacks label, clause and value.
  - Tablet and wide on the web (768 px and up): label, clause and value sit in one row.
  - The phone app draws the same list, with each row stacked at every width and 44 px chips.
  - Chip state is device state (FE-45).

Scope:
1. One new source kind, bylaw_results, over the views bylaw_resolution_results and bylaw_resolution_option_results (src/lib/db/generated/schema.ts:3779 and :3794). A member is "<structure>.<target>", with the roof form for the roof-split targets.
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
- everything task-485, task-518, task-519, task-521 and task-522 hold.

Dependencies:
- Built and folded: task-518 (0362782ac), task-522 (9cb835a0d), task-345 (cf2f16acf).
- task-485 folds first: it is RUNNING in lane mcreport485 and shares 22 Files-line paths with this card.
- task-525 runs behind this card (RR-1066), then task-132 (RR-1072; plan section 1).

Element ids delivered: B9.16 above.row.value (o1, o2), B9.22 (o1, o2).

[The Files line above sits here, unchanged, as the one Files line of the card.]

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md):
- RR-0871 (:4607): "A lable the lane and priority aw aell as everything else and ensure it runs after the parent task." Ruled: option A.
- RR-0867 item 3 (:4599): "3. scope - yes" (scope = what the mock draws plus later rulings).
- RR-1068 (:5712): "TASK 520 - yes, what is TASK 132 and is it still relevant - determine this first or can it be merged with 132 - ensure the most recent addition of the mock report is followed (do not I repeat do not use an ealier addition)". Ruled: the new by-law results source kind in the protected file is approved for task-520; the most recent mock edition is followed.
- RR-1070 (:5724): "1 yes - only teh most recent approved." Ruled: c5 replaces draft v3 for every card. It replaces RR-0794 (draft v3) for this card.
- RR-1072 (:5735): "if they are independent of each other and not dependant - the one that is ready goes first".
- RR-1066 (:5700): "add 525 to behind 520".
- RR-0705 item 1 (:3635) and RR-0706 (:3639): one both-units rule for every length on the report ("They all get the same treatment even the About the Lot").
- RR-0868 (:4601): the size-sheet rows the mock does not draw are kept and marked not a gap.
- open-questions.md:1088: "all the bylaws that apply should in here?".

Files: backlog/tasks/task-520 - Sides-and-the-By-laws-that-apply-list-in-the-size-sheet-Options-1-to-4.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-125-1.json, docs/reports/panels/MF-125.json, docs/reports/red-evidence/MF-125/, scripts/surfaces/_schema/binding-sources.json, docs/reports/policy/policy-ledger.json, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, scripts/surfaces/_schema/surface-rule-map.json, scripts/surfaces/_schema/bylaw-results-contract.json, scripts/analysis/report-schema.mjs, scripts/surfaces/_schema/report-page.json, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/seed-report-v2.mjs, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/_schema/report-presentation.json, scripts/surfaces/report-page-capture.ts, src/lib/report-projection/read-stored.ts, src/lib/report-projection/project.ts, src/lib/report-projection/format.ts, src/lib/surfaces/report/core.ts, src/components/report/ReportPage.tsx, src/components/report/ReportPageToggles.tsx, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/constants/reportPage.ts, scripts/steps/_schema/src-sql-ledger.json, docs/reference/maxbld-report-v2-schema.md, docs/reference/maxbld-report-v2.schema.json, docs/reference/maxbld-report-v2.types.ts, docs/reference/maxbld-report-v2.sample.json, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, docs/specs/00-architecture/00_system_map.md, docs/reports/generated/rule-lists-by-kind.md, src/tests/surfaces/report-bylaw-results-source.logic.test.ts, src/tests/surfaces/report-binding.logic.test.ts, src/tests/surfaces/report-shell-fields.logic.test.ts, src/tests/surfaces/surface-conformance.logic.test.ts, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/report-page.ui.test.tsx, src/tests/surfaces/report-favourite.logic.test.ts, src/tests/surfaces/web-landing.logic.test.ts, src/tests/admin-report-preview-live.logic.test.ts, src/tests/customer-report-read.logic.test.ts, src/tests/report-schema.logic.test.ts, src/tests/format.logic.test.ts, src/tests/property/report-bylaw-value.property.test.ts, mobile/__tests__/reportPage.behaviour.test.tsx, mobile/__tests__/reportScreens.golden.test.ts, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/, mobile/__tests__/fixtures/surfaces/
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 On a lot with a stored side_setback_m row, the Option 1 and Option 2 From above faces show Sides by the rule len_ft_m_paren (3.0 ft (0.90 m) for 0.9) on the web page, the admin preview and the phone.
- [ ] #2 On a lot with no by-law result rows, or when the by-law read throws, Sides shows the dash and neither Option 1 nor Option 2 shows a By-laws that apply list; the page still serves.
- [ ] #3 A gated lot shows "Not yet evaluated" in each list row, and Sides shows the dash.
- [ ] #4 Each Option 1 and Option 2 sheet shows "By-laws that apply (N)" with N equal to the rows sent, six chips and five group headings with their counts, All equal to the sum of the five, and one row per by-law with its label, clause and value; on the c5 sample the counts are 29, 16, 7, 1, 2 and 3.
- [ ] #5 Every list value is a server text: a number in its unit, "No limit", "Does not apply" or "Not yet evaluated"; a number row with no number is not shown.
- [ ] #6 All is selected when the sheet opens; a tap on a chip shows only its category and marks it selected; the counts do not change; nothing is stored.
- [ ] #7 Chips are at least 44 px high at every width; at 375 px the chips wrap and each row stacks; from 768 px a row is one line on the web; the phone stacks at every width.
- [ ] #8 binding-sources.json holds eleven kinds; register row FE-68 has its lock and red evidence; the policy-ledger row cites RR-1068.
- [ ] #9 No task-520 tag remains in the page table; the Option 3 and 4 B9.22 entries read task-132; report-schema --check passes.
- [ ] #10 Every named test went red, then green, and the station suite passed.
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
PLAN-520-v2. Planner, read-only, 2026-12-10. Every cite was read at board head cdd3afd10.
Known traps: Spec 137 §7.6 sha256:dd765dcdab10
Domain: Cross-Domain (CLAUDE.md Domain Rules). The scripts/surfaces/_schema files and scripts/analysis/report-schema.mjs this card edits are the front end's own generator inputs (fe.02), as in PLAN-519-v3; Engineering Standards 10.2 binds a frontend workflow, so no operator question.

Sources of this plan
- Round 1 reviewed PLAN-520-v1, the card's plan field at board head 764634666 (docs/reports/reviews/task-520/context-r1.md:73 holds the same text). Grounder Sonnet-Plan-G520 ruled 98 findings: 66 CONFIRMED (52 MED, 14 LOW), 31 REJECTED, 1 CONFLICT. This plan folds every CONFIRMED finding and the CONFLICT as RR-1068 answered it. No CRITICAL or HIGH was confirmed, so plan-prep post follows with no new round (Spec 08:365, RR-0385).
- The mock is c5 (RR-1070). v1 cited draft v3; each cite is re-pointed to c5 by line: v3 :1811 is c5:1821 (Option 1 list) and v3 :1846 is c5:1856 (Option 2 list). v3 :1881 and :1916 are c5:1891 and :1926, the Option 3 and 4 lists, now task-132's. The four list lines are the same bytes in both editions; only the line number moved.
- In the 22 paths this card shares with the running task-485, every cite is by content (a function, constant, role or test name), never by line, and the lane re-reads each after the task-485 fold (trap 4). Lines are cited only in files task-485 does not change.

0. Order and launch gate
STOP unless all of these hold at launch:
- task-518, task-522 and task-345 are BUILT or DONE on the board head (folds 0362782ac, 9cb835a0d and cf2f16acf).
- task-485 is folded into the board. It is RUNNING in lane mcreport485 (tip a92783f26 at this head).
- the push of 2026-12-10 is made (RR-1062, Ruled line: no other task is started until the push; RR-1065: he is pushing). The orchestrator states the push state; the lane does not infer the push state. No later push is waited for: RR-1066 puts the next push after task-485, this card, task-525 and task-538.
- no lane whose Files line shares a path with this card is RUNNING, or BUILT and unfolded. At cdd3afd10 task-485 shares 22 paths: the page table, its seed text and three seed outputs, core.ts, project.ts, read-stored.ts, ReportPage.tsx, ReportPageToggles.tsx, ReportBinding.tsx, reportPage.ts, the SQL ledger, the landing sample, the page fixtures, the system map and six tests. One folds before the other launches (Spec 137 7.4: a fold refuses to change the covered paths of a running lane; 7.6 trap 4).
The launch tools check none of these (Spec 137 7.1 lists their refusals and a dependency is not one), so this step is the only gate.
Re-read "Next free id" (Spec 135:17) and the o1 and o2 sections at launch. FE-68 and the prereg round of prereg-MF-125-1 are claimed with mkdir ~/Buildo-scratch/ids/<kind>-<n> and an owner file before use (Spec 08 11.8 MCINC-8): FE-68 as ids/FE-68, the round as the next free ids/round-<n> (task-519 claimed round-263 for prereg-MF-122-1; round-272 is the highest today). A failed mkdir means the number is taken, so the next is used. MF-125 is already claimed for this card (ids/MF-125/owner, 2026-12-07).

1. The split from task-132, and whether the two cards are independent
- What moved: the o3 and o4 face Sides and the o3 and o4 lists leave this card for task-132's rebuild (planner hand-back of 2026-12-10, sections 4 and 5; the RR-1072 reading). This card builds o1 and o2.
- task-520 needs nothing of task-132. At cdd3afd10 the parts it binds exist: in the page table, the o1 and o2 face parts with role above.row.value and brief B9.16 read pending available and task task-520, and the o1 and o2 owed entries with brief B9.22 read task-520. The o1 and o2 size sheets the list joins were built by task-522. task-132's scope is o3, o4 and page-wide items; none of them is a part this card reads.
- task-132 needs task-520 for the moved parts. The o3 section has no part with a role starting above.row (its face holds only the B17 label lotview.above.label), and the o4 section holds only its tiles, the bigger question and the neighbours strip. task-132 builds those faces and sheets. Under the split it binds Sides and places the list with this card's source kind, contract file, response key and expansion, which exist only after this card folds.
- 23 paths of this card's Files line are also on task-132's (the page table and its seed, project.ts, ReportPage.tsx, ReportPageToggles.tsx, ReportBinding.tsx, the generated docs, the fixtures and seven tests), so the two never run at once (Spec 137 7.4).
- Shared pins (TG3 owners, TG4 by section, the E-GAP sentence) are re-derived by whichever card folds second. No test of either card asserts a part the other builds.
- The list's Not yet evaluated word is this card's server text from the contract. It is not the pending text evaluated that task-132 adds to report-page.schema.json:43, so the list does not wait for it.
- Plainly: the two cards are not independent. The dependency runs one way: task-132 depends on task-520, and task-520 does not depend on task-132. On RR-1072 the order is task-485, task-520, task-525 (RR-1066), then task-132. If task-132 went first, it would leave its o3 and o4 Sides and lists owed, and a later card would add them to its sheets.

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
  (c) the read is caught in the neighboursOrUnavailable form of read-stored.ts (FE-54, task-506): a thrown or timed-out read is logged with the parcel id and gives zero rows, so the list gives no part and Sides shows the dash; a red test throws the read;
  (d) before any reviewer approves the statement, the exact union is parse-run once with PREPARE on the test stack, with host and current_database() printed, and the output is kept in docs/reports/red-evidence/MF-125/.
  One read serves both options: o1 and o2 are both class detached_house. o1 takes the pitched rows of the option view and o2 the flat_or_shallow_roof rows (c5:1821 and :1856 differ only in Upper storey step-back: Does not apply against 1.4 m). The statement is registered in src-sql-ledger.json.
- project.ts: an explicit bylaw_results kind branch with guards in both directions, as the coa_neighbours branch has them: the bylaws rule binds only bylaw_results, and bylaw_results binds only Sides and the list part. It builds the Sides value and the bylaws rows.
- Sides: the o1 and o2 face Sides parts are bound to the member principal.side_setback_m of the option's class with the rule len_ft_m_paren (format.ts:19, PAGE_RULES), and the Sides test asserts the literal 3.0 ft (0.90 m) for a stored 0.9 m. This corrects the round 1 fold text, which wrote 0.9 m in the brackets: the one length rule prints metres to two decimals (format.ts:60-62), so the page reads 0.90 m, as Rear and Front do today.
- Tags: C1 removes the task-520 tag of the two face Sides parts it binds, and runs report-schema --write before the commit, because the pre-commit report-schema --check (.husky/pre-commit:42) refuses a stale output.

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
  (c) The response key bylaws {<o>: [row]} with a validator in the validProjects form of core.ts. The keys are closed: cat, label, clause and value. The clause key is required and holds the evidence_ref text, or the empty string where evidence_ref is null (c5:1821 draws Building length, Street-side yard and Lot coverage with a blank clause). A row that is not valid is dropped whole.
  (d) The expansion in core.ts, on the server, builds the heading count, each chip count, each group heading count and the row order from the rows that survive the validator. It does no arithmetic: src/tests/surfaces/report-no-maths.logic.test.ts scans core.ts, so every count is the length of the list of surviving rows, and the brief B9.22.n is the length push returns, the form core.ts uses for brief B15.n. The heading is a content template filled on the server with that count (Spec 135:63). An empty or absent list gives no part (fe.41); absent data leaves the part out (Spec 135:63, H pass). The renderers on web and phone only show and filter by the category a row carries; they neither count nor sort.
  (e) assertPage refuses a bylaws part outside an option section, in the form of the task-519 guard in core.ts assertPage (a projects part is only in an option section).
  (f) How a row names its chip category: by existing part members only, a role per category (bylaws.row.<cat>.label, .clause and .value, with bylaws.chip.<cat> and bylaws.group.<cat>). PagePartSchema in src/app/api/parcels/lookup/types.ts is strict, and the phone's ReportPagePartSchema in mobile/src/lib/schemas.ts drops unknown members, so no member is added and neither schema file is on the Files line. parcels-lookup-page.logic.test.ts, which parses the committed mobile view through the strict schema, stays green as the proof.
- The overlay rows. The three overlay rows (zoning exception from parcels exception_number, Ravine from is_in_ravine_protection_area, Heritage from is_heritage_designated, the fields the size sheet lot rows already bind) are rows of category Overlays and exceptions as c5 draws them (3 rows in its count), each value from its lot field and never from a contract target, so none is counted twice. All equals the sum of the five chips, which a test asserts. The c5 words (c5:1821): label Zoning exception x<number>, clause 900.2.10(<number>), value Applies; some rules may replace the base rules; Ravine protection area, Not in the area; Heritage, Not designated. The words c5 does not draw are Question 2; its default is built.
- The renderers draw the list and chips with existing pieces (no new component file; fe.46):
  - ReportPage.tsx draws the web page and the admin preview (src/app/admin/report-preview/page.tsx imports it). The chips are native buttons with data attributes the server wrote.
  - A web chip tap goes through the page's one client island, ReportPageToggles.tsx: its one delegated handler sets aria-pressed and hides the other groups. nav-by-route.logic.test.ts pins that one handler, so no second handler is added.
  - ReportBinding.tsx draws the phone.
  - No pdf page renderer exists; the pdf view is the tree built for that target, covered by the fixtures.
  (a) Chips: All is selected on open; a tap selects one chip and narrows the rows to its category; the selected chip reads selected (aria-pressed on web, accessibilityState selected on the phone); the heading count and the chip counts never change on a tap. The selection is component state per option sheet (FE-45 device state: no store, no MMKV, not persisted, so no Spec 99 amendment). The client does no counting or sorting.
  (b) Layout: each chip is at least 44 px high at every width (Spec 90 section 9; Engineering Standards 1.1). At 375 px chips wrap onto rows, and a row stacks label, clause and value. From 768 px (tablet and wide) a row is label, clause and value in one line. The phone stacks at every width (ReportBinding has no width branch). There is one class-string assertion for each of these in report-page.ui.test.tsx (web) and reportPage.behaviour.test.tsx (phone, from reportPage.ts), and one tap test on each.
- Tags: C2 removes the o1 and o2 B9.22 owed entries it closes and re-tags the o3 and o4 B9.22 owed entries task-132 (the split), so task-520 leaves the page table before its card turns BUILT (TG3 reads every tag owner as an OPEN card). C2 runs report-schema --write before its commit.
- The landing clone rule in report-page-capture.ts: a clone (o4 to o8, cloned from o1) drops the bylaws roles, in the STRIP_ROLES form; the face Sides value is filled in the landing fill of every option that carries the face, so the capture's unfilled-value throw holds. page_all_null drops bylaws as it drops projects.

C3: records and the close (the queue row and the card in the same commit as the last work).

4. Value words and data states
One word per state:
- A lot with no result rows shows no list, and Sides shows the dash (the bound value part's own dash in core.ts, as Rear and Front show it).
- A gated lot (lot_gate set; migrations/282 holds every code at not evaluated) has rows, so each contract target in its list reads "Not yet evaluated" and Sides shows the dash. The gated rows exist by the migrations/282 constraint bylaw_resolution_lots_gated_all_not_evaluated; the gated-lot test of section 7 reads that shape. No database run is owed for it.
- An evaluated row reads a number in its unit, "No limit" or "Does not apply", by the (status, value_kind) map held in the contract file: applies with number is the number in its unit; applies with unlimited or unregulated is No limit (codes 1 and 2 are both applies with no number in migrations/329, and c5 draws No limit for such a row); not_applicable is Does not apply; not_evaluated is Not yet evaluated. A pair c5 does not draw is left out, not guessed.
- A number row with no number is dropped whole, and the counts follow the rows that remain.
Sides on a lot with no row or a gated lot shows the dash, never the pending text. The Description's word Not yet available names the owed part this card binds today; fe.39 Not yet available is for a value with no stored field, which this one has.
The server text step: the list value is one pure function, bylawValueText, in format.ts, a new server text in format.ts, not the flagged rule len1_each. Its rule constant BYLAWS_RULE sits beside NEIGHBOURS_CARDS_RULE.
- It reuses formatCardValue (task-519) for m, m2, pct, storeys and units: lengths and areas in both units (RR-0705 item 1, RR-0706). c5's metric-only list text (11 m) is the v3 text carried unchanged, and RR-0706 (2026-12-03) is a later ruling than that text.
- The each form only joins a formatted length and the content word each: 3.0 ft (0.90 m) each.
- A ratio reads to two decimals with trailing zeros left off: fsi reads 0.6 × lot area, as c5 draws it.
- A slope reads as c5 draws it, 5 up for 3 across: the smallest whole run from 1 to 12 whose rise gives the stored ratio to two decimals, else run 1. The slope text is a conversion formatCardValue does not do, so the property test src/tests/property/report-bylaw-value.property.test.ts is on the Files line (Engineering Standards 12.12); the each text needs none.
- The FE-05 pin of 15 and the unbound check already stand in report-page.logic.test.ts (flagged.size) and admin-report-preview-live.logic.test.ts (fe05_flagged_rules), so no new pin is added. TEXT_RULES is not changed (report-honest-k2b pins it).

5. Data sources and when they hold a value
- Sides and the list read bylaw_resolution_results and bylaw_resolution_option_results at page request, by parcels.id and class detached_house.
- Both views hold rows for a lot only after the by-law results step has written its bylaw_resolution_lots row at the array width the applied migration names. A lot with no row, or a row of another width (each view reads one width only), gives zero rows: no list, and Sides shows the dash.
- A gated lot has rows whose codes are all not evaluated.
- The overlay rows read parcels exception_number, is_in_ravine_protection_area and is_heritage_designated, which read-stored.ts already reads for the size sheet lot rows.

6. Generated outputs and their writers
- report-v2.decl.json and report-presentation.json: seed-report-v2.mjs --write (from page-text.json and its rules; both are on the Files line).
- docs/reference/maxbld-report-v2-schema.md, .schema.json, .types.ts and .sample.json: report-schema.mjs --write. A new declared field moves all four; task-519 moved the same four.
- src/tests/fixtures/report-page/ (goldens and props) and web_landing.sample.json: report-page-capture.ts.
- src/tests/fixtures/surfaces/report/ and mobile/__tests__/fixtures/surfaces/: report-capture.ts, unchanged.
- Spec 136 and surface-rule-map.json: generate-surface-handbook.mjs --write.
- 00_system_map.md: npm run system-map. rule-lists-by-kind.md: rule-lists.mjs page --write.
- Response fixtures: the response_fixture member of each golden is authored and carried over unchanged by the captures, so its writer is the lane, by hand, in the task-519 form. The lane adds the bylaws key and the o1 and o2 Sides value keys to every response fixture of both fixture folders. The captures then rebuild rendered_tree, fingerprint, the props and the landing fill. Each writer runs with --check before its commit.

7. Tests, written first
One entry per test with file, case, fixture, red assertion on the old shape, green assertion on the new shape and run mode (each file's own runner):
(1) report-bylaw-results-source.logic.test.ts (new lock, C1): kind bylaw_results present (red: absent); RS-1 both ways (a contract member that is no pair of its view fails; a contract column the view lacks fails); the join by class (o1 and o2 read detached_house; a wrong class fails); member principal.side_setback_m.
(2) report-binding.logic.test.ts (C1): the sources pin, ten to eleven (red on ten).
(3) report-page.logic.test.ts:
  - C1: the T3 test of the ONE pending set (four wait) re-pinned to three, the face Sides no longer pending; Sides on o1 and o2: 3.0 ft (0.90 m) for a stored 0.9 m, and the dash is asserted in the Sides test for no row and for a gated lot; a thrown read gives zero rows.
  - C2: a validator plant: a row with no label, a clause key that is missing or not a string, or a non-string value is dropped whole, and the heading count and every chip count equal the drawn rows after the plant.
  - C2: an empty or absent list gives no part; All equals the sum of the five chips with the three overlay rows counted once.
  - C2: one test per state, each with its own fixture row: a number in its unit, No limit, Does not apply, Not yet evaluated, and a number row with no number dropped.
  - C2: the test reads the five labels and their order from the contract; brief ids B9.22.1 upward; the clause on every row equals its stored evidence_ref, or is blank; no target twice across the two views; the c5 counts 29, 16, 7, 1, 2 and 3 on the sample.
  - C2: the TG3 owners pin (PINNED_OWNERS) loses task-520; the TG4 PINNED map loses one entry on o1 and one on o2.
(4) report-schema.logic.test.ts: the E-GAP count sentence and row count (C1 and C2); the face Sides rows assertion of the schema-page test changes in C1 from two rows reading task-520 to none.
(5) report-page.ui.test.tsx (web) and reportPage.behaviour.test.tsx (phone, C2): the tap and the layout assertions of section 3, including the 375 px assertion in report-page.ui.test.tsx.
(6) report-favourite.logic.test.ts (C2): it counts aria-pressed="true" in the whole page and pins 1; the All chips add one per sheet, so it re-pins to the heart buttons only (red on the old count).
(7) admin-report-preview-live.logic.test.ts (C2): the exact bound-rule list gains BYLAWS_RULE.
(8) format.logic.test.ts and the new property test (C2): bylawValueText for each unit and word; the slope text gives back the stored ratio to two decimals for every whole rise and run up to 12.
(9) web-landing.logic.test.ts (C1 and C2): Sides is filled on every option that carries the face; the list is on o1 and o2 only; no dash or empty text.
(10) reportScreens.golden.test.ts (C1 and C2): the part-index and props pins move with the new parts; customer-report-read, report-shell-fields and surface-conformance are re-read at launch and re-pinned in the commit that moves them.
Every lock is proven in both directions before red is claimed.
Guards kept green, not on the Files line: report-no-maths.logic.test.ts, nav-by-route.logic.test.ts, report-honest-k2b.logic.test.ts, parcels-lookup-page.logic.test.ts, consumer-parcel-lookup.infra.test.ts, register-locks-resolve.infra.test.ts (a duplicate FE id fails), handbook-rule-map.logic.test.ts, report-projects-part.logic.test.ts, and TG3b (24 NO TASK gaps and 12 retire rows, unchanged).

8. Commit order and re-pins
- C0: the prereg and the panel, alone with the card.
- C1 red: the C1 tests staged alone; the pre-commit related run refuses; the failing lines go to docs/reports/red-evidence/MF-125/c1-red.txt; nothing lands.
- C1 green: register, ledger, view resolver, SQL, kind branch, Sides on o1 and o2, tags, writers. Re-pins: the sources pin (ten to eleven), the T3 pending set (four to three), the schema-page face Sides rows, and the E-GAP sentence (two gaps fewer than the value task-485 leaves, GUESS).
- C2 red: the C2 tests staged alone, the same way, into c2-red.txt.
- C2 green: the contract, content keys, core.ts, format.ts, renderers, toggles, capture rule, the o3 and o4 re-tag. Re-pins: the E-GAP sentence again (two gaps fewer again, GUESS), TG4 (o1 and o2 one fewer each), the TG3 owners pin (task-520 leaves), the exact bound-rule list, the favourite count, the mobile part indexes.
- C3: records and the close.

9. Size, GUESS
Source: task-519, the nearest analog (a new kind, a list part on Options 1 to 4, the same generated files), measured 320,044 characters of review diff at 23042f5ab (MORNING-DECISIONS.md, the orchestrator log before RR-0946). This card has two options, not four, and adds a view resolver and the value texts.
| Part | Characters (GUESS) |
|---|---|
| C1: source, view resolver, Sides, re-pins and writers | 90,000-130,000 |
| C2: contract, list, renderers, value texts, fixtures | 140,000-200,000 |
| Total | 230,000-330,000 |
Spec 137:209 allows about 80,000 a part and two parts, so this card needs its one size ruling (Question 1).

10. Known traps block
1: applies, sections 7 and 8: the sources pin (ten to eleven, C1), the T3 pending set (C1), the schema-page Sides rows (C1), the E-GAP sentence (both C1 and C2, each re-pinned), TG4 and the TG3 owners pin (C2), each re-pinned in the commit that closes the gap; the TG3 owners pin moves when task-520 leaves it with its last tag.
2: applies, section 6: every generated output on the Files line is named with its writer, and each writer runs --write then --check in its commit.
3: applies, section 8: commit messages name MF-125 and FE-68 (the FE pattern of cite-parse.mjs:31) and the rulings in words; no M-n, LC-n, R-XX, INV-n or BOOT-1 token.
4: applies, the plan header and section 0: cites re-pointed at board head cdd3afd10; in the 22 paths shared with task-485 they are by content and re-read after the task-485 fold.
5: applies, section 6: the new response key bylaws and the Sides value keys go into every response fixture, page golden, props golden and the landing fill.
6: not applicable, no file is added under a chk3 component glob: the renderers and constants are edited in place, and the contract is schema data outside those roots.
7: applies, section 7: every test found by grep that turns red or holds a moved pin is on the Files line; the guards that stay green are named there.
8: applies, section 5: the views hold rows only after the by-law results step writes the lot row at the applied width; a gated lot holds not-evaluated rows.
9: applies, section 6: the response_fixture members are written by the lane by hand; the captures write the rest.
10: applies, the Description: the Files line is written once, and this plan only refers to it.
11: applies, C0 and section 13: the prereg, panel, red evidence and grounder files are each written once by their tool; a second write takes the next number.
12: applies, section 3 C2 renderers part (b) and the Description layout lines: 375 px, tablet and wide on the web; the phone at every width.
13: applies, section 4: Sides no-value is the page's dash (null_value, report-presentation.json), never the pending text; the list words are a number in its unit, No limit, Does not apply and Not yet evaluated, all made by the server (FE-05); each word names its source (c5:1821 or the contract).
14: applies, sections 1 and 11: task-132:136 (Sides as on Option 2) and :181 (B9.22 unowned) are answered by the split; the size-sheet Sides stays not a gap (RR-0868); task-522's exception number (F13) feeds the overlay row.

11. Not built here
- Sides and the list on o3 and o4 (task-132).
- A McTest row: FE-40 makes the catalogue one data file; it asks no row per card.
- A new part member or kind, or either schema file.
- Spec 126: task-519 added a dated item there; no rule text of it moves for this card.

12. UNVERIFIED
- That the push of 2026-12-10 finished (the task-485 card says it has).
- The E-GAP, TG3 and TG4 values task-485 leaves (its plan expects 116 gaps and 92 with a task, and TG3 at eight owners).
- Which by-law migration is applied on dev (329 says WRITTEN, NOT APPLIED; the generated schema.ts holds an older view text). The column set is the same in both.
- That unregulated rows are the ones c5 draws as No limit.
- That stored roof_slope_max values give 5 up for 3 across on c5's sample lot.
- That no test outside section 7 reads the o1 or o2 part count; the lane greps again at launch.
- All sizes.

13. Owed before plan-prep post
- The seat reports (integration, reality-check, regression), their findings ruled, and GROUNDER-PLAN.md saved again with Seat lines.
- TRIAGE-PLAN.md with one outcome line per CONFIRMED finding and the CONFLICT.
- FOLD-CHECK.md by the plan grounder, then the last Plan line.

14. Questions for the operator (each default is built)
1. Size: the measured review diff is over 160,000 (GUESS 230,000-330,000). Default: review in as many 80,000 parts as measured over the whole change, nothing exempt (the RR-0947 form; RR-0968: expand first).
2. Overlay words c5 does not draw: a designated lot, a lot in the ravine area, and a lot with no exception number. Default: Designated, In the area, and no exception row (the counts follow).
3. Order: task-132 depends on this card (section 1). Default: task-485, task-520, task-525, then task-132.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
DATED NOTE 2026-12-07 (board record by the orchestrator): PLAN-520-v1 posted. Card F (task-518) measured too big for one card at the planner check (~/Buildo-scratch/lanes-20261207/mcreport518/grounder-planner-check.txt section 2). The operator ruled option A (RR-0871): Sides and the By-laws that apply list are task-520, which runs after its parent task-518; the This-lot box and the phone options sheet are task-521 under his section ruling RR-0864 (the orchestrator's reading, recorded in RR-0871). The grounder ruled the planner's other two questions answered (the protected-file sign-off by RR-0866 and RR-0867 item 1; the counts by draft v3, RR-0794 and RR-0867 item 3) and the retire switch settled by RR-0868 (nothing retired). The three plans were handed back together by the task-518 planner (planner-handback-v2.txt in the same folder). The card title is left as created, so the card file name on the Files line holds. Planning only: launches after task-345 folds (RR-0863), task-518 first.
<!-- SECTION:NOTES:END -->
