---
id: TASK-520
title: Sides and the By-laws that apply list in the size sheet (Options 1 to 4)
status: BUILT
assignee:
  - '@lane-mcreport520'
created_date: '2026-12-07T17:02:00Z'
updated_date: '2026-12-11T04:47:00Z'
labels:
  - LANE-REPORT
  - McFrontend
milestone: m-3
dependencies:
  - TASK-518
  - TASK-522
  - TASK-345
  - TASK-485
references:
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
  - >-
    compliance:ms-1 backlog/milestones/m-3 -
    increment-1·d-detached-house-+-shared-report-page-.md
  - docs/reports/lanes/2026-12-11/mcreport520/REPORT.md
  - docs/reports/lanes/2026-12-11/mcreport520/GROUNDER.md
  - docs/reports/lanes/2026-12-11/mcreport520/TRIAGE.md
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
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 On a lot with a stored side_setback_m row, the Option 1 and Option 2 From above faces show Sides by the rule len_ft_m_paren (3.0 ft (0.90 m) for 0.9) on the web page, the admin preview and the phone.
- [x] #2 On a lot with no by-law result rows, or when the by-law read throws, Sides shows the dash and neither Option 1 nor Option 2 shows a By-laws that apply list; the page still serves.
- [x] #3 A gated lot shows "Not yet evaluated" in each list row, and Sides shows the dash.
- [x] #4 Each Option 1 and Option 2 sheet shows "By-laws that apply (N)" with N equal to the rows sent, six chips and five group headings with their counts, All equal to the sum of the five, and one row per by-law with its label, clause and value; on the c5 sample the counts are 29, 16, 7, 1, 2 and 3.
- [x] #5 Every list value is a server text: a number in its unit, "No limit", "Does not apply" or "Not yet evaluated"; a number row with no number is not shown.
- [x] #6 All is selected when the sheet opens; a tap on a chip shows only its category and marks it selected; the counts do not change; nothing is stored.
- [ ] #7 Chips are at least 44 px high at every width and sit in one sticky row that scrolls sideways; a row has its clause under its label and its value to the right at every width, on the web and the phone.
- [x] #8 binding-sources.json holds eleven kinds; register row FE-68 has its lock and red evidence; the policy-ledger row cites RR-1068.
- [x] #9 No task-520 tag remains in the page table; the Option 3 and 4 B9.22 entries read task-132; report-schema --check passes.
- [ ] #10 Every named test went red, then green, and the station suite passed.
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [ ] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [x] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [x] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [x] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [x] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [ ] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [x] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [ ] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [x] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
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
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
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

2026-12-11 sessions 5 and 6: output review round 2 (a non-test file changed in cce73f342). context-r4.md (backlog-brief.mjs); --review-diff task-520 at 98c82e17c: 463,261 characters, nothing exempt; the lens bound 150,000 for this round only (orchestrator decision, ruling RR-0968; lens-input --max 150000, each lens call --max-chars 150000 --ruling RR-0968); lens-input cut 5 parts; the code-review lens once per part with --context context-r4.md and the five --section values. Parts 1 and 2 came back with an empty answer twice (no usage line); each was run again on its unchanged input after a wait (attempt 3, both with a VERDICT); the failed attempts are kept in the lane scratch folder. The round 1 in- and out- files are replaced under the same names. FINDINGS.md: 24 findings by lens grade: HIGH 1, MED 3, LOW 14, NIT 6. Untriaged: the round 2 grounder is owed; no fix before it rules.

2026-12-11 session 8, the close (BUILT, not DONE). Acceptance evidence (grounder Sonnet-Out-G520R2 section (2)): AC2 report-bylaw-results-source.logic.test.ts (no row, gated, no number; a thrown read logged, zero rows; the page still serves) and report-page.logic.test.ts (e); AC3 report-page.logic.test.ts (e) and the lock; AC4 report-page.logic.test.ts (b) on the c5 sample (29, 16, 7, 1, 2, 3) and report-page.ui.test.tsx; AC5 report-page.logic.test.ts (c) and (f), format.logic.test.ts, report-bylaw-value.property.test.ts; AC6 report-page.ui.test.tsx and reportPage.behaviour.test.tsx; AC8 report-binding.logic.test.ts (eleven kinds), register FE-68 with its lock and red evidence, the policy-ledger row (MD:2026-12-10:5712, the RR-1068 text); AC9 report-schema.logic.test.ts and report-page.logic.test.ts (h), STATION PASS 27e38384e. Left open: AC1 (a real lot with stored by-law rows on a stack with migration 329 and the by-law night: owed by the orchestrator), AC7 (a real phone and a real browser: owed), AC10 (the phone red is unproven). Definition of Done ticked: 1, 3 (every commit through the real hooks, none bypassed: each commit's hook output is kept in the lane scratch folder), 4 (STATION PASS 27e38384e), 5, 6 (the queue row is the board's, the ec9f989cb form), 8, 10. Left open: 2 (the phone red unproven, one C2 red a collection failure), 7 (DONE needs the real-stack and real-device proofs), 9 (the card does not name the principles it serves; no evidence to show).
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
task-520 (card B, MF-125), lane mcreport520, BUILT. C0 ced3eeaa9 (prereg and panel); C1 fa0de2c81 (the bylaw_results source FE-68, its contract and view resolver, the by-law read on the admin preview, the customer read and the computed page, Sides on the Option 1 and 2 faces); C2 51312e667 (the By-laws that apply list on Options 1 and 2, web, admin preview and phone); station fixes a3657afc3, a05379050, 7aebec780; round 1 fixes cce73f342; STATION PASS 7aebec780 and 27e38384e; every commit through the real hooks. Open: AC1 and AC4 live data (a real lot on a stack with migration 329 and the by-law night), AC7 real device and browser, AC10 and DoD 2 the phone red (unproven). Report: docs/reports/lanes/2026-12-11/mcreport520/REPORT.md.

Review round 1: 4 fixed, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder /Users/brettpreston_macmini/Buildo-scratch/lanes-20261211/mcreport520/GROUNDER-round1-as-committed-cce73f342.md (round 1 as ruled, Sonnet-Out-G520R1, outputs at 54ed5c293, fix cce73f342); triage /Users/brettpreston_macmini/Buildo-scratch/lanes-20261211/mcreport520/TRIAGE-round1-as-committed-cce73f342.md
Review round 2: 0 fixed, 0 task, 0 ruling, 0 wontfix, 5 pile; grounder docs/reports/lanes/2026-12-11/mcreport520/GROUNDER.md; triage docs/reports/lanes/2026-12-11/mcreport520/TRIAGE.md
<!-- SECTION:FINAL_SUMMARY:END -->
