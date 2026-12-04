# Fold check: task-508 plan review, round 1
Checked by: Board-Check-A1 (a separate Claude Sonnet session; not the planner, not the grounder)
Verdict: PASS
Read at board head a1cbad2e0. The one dirty file in the tree is an unrelated card (task-492 mock review), so the task-508 files read are the committed ones.
1. Count PASS. The grounder file has 51 CONFIRMED or CONFLICT ids (43 CONFIRMED, 8 CONFLICT). TRIAGE-PLAN.md has 51 lines. A sorted diff of the two id lists is empty, there are no doubled ids, and no REJECTED id is triaged.
2. Form PASS. The triage has 43 "folded" and 8 "ruling:RR-0769", with no "task". Every CRITICAL, HIGH and MED id closes as folded or ruling. The card trailer ("43 folded, 0 task, 8 ruling") matches. The 33 trailer lines are the 25 MED-or-higher folded ids plus the 8 rulings.
3. Quotes PASS. All 43 folded quotes were grep-matched with a fixed-string search, and each stands verbatim in the card (integration#4, inc-3#1, eng-all#3 and reality-check#20 stand twice). I read the place of every CRITICAL, HIGH and MED fold against the grounder's smallest change.
   - integration#1 (CRITICAL): the decl, the 104 fixtures and the landing sample are in the Files line, section 6 and section 0, and the "--check only" claim is gone.
   - integration#2, integration#3, step-132#1, regression#1 (HIGH): the two sha re-pins, the grandfather entry with its reason, the closed-bounds Files entry, the vocabulary case, and "logic_variables.json is not pinned there" are all carried.
   - p1#2 (HIGH): the floor is taken as not holding, with case (f) rewritten.
   - integration#4 (HIGH): the web report compute, the task-143 hand-off and "339 before this code" are carried.
   - MED ids: all carried. These cover the 11-file bt_units list (s5#6, p2#4, p3#3, pp#3, integration#9, integration#10), the parse test and the closing form, green-both for (g) and (i) and the baseline of (g), the rollback switch and case (k), the house-type clause case, the report-file definition and fold order, the migration text test, the size and cap raise, and the dispatch line.
   - LOW and NIT checked and carried (about 16): s7#4, s7#6, p1#3, p2#3, p3#5, inc-3#2, ms-3#4, eng-all#3, ep#6, regression#11, integration#11, rc#2, rc#7, rc#10, rc#11, rc#14, rc#16, rc#20.
   - Only partly carried, advisory: integration#7. The grounder also wanted the Spec 131 note counted against the Spec 133 headroom. The card gives the expected few-byte move and a reviewed cap raise (140000 to 150000), but does not say the Spec 131 note adds to the headroom. The cap raise covers it, so this is not a failure.
4. Rulings PASS. All 8 ruling ids name RR-0769. MORNING-DECISIONS.md:4019-4023 gives section 2 "yes" ("the houseplex garden-suite type is hidden too (settles RR-0765)"), and decision-349 records the same. This matches the card's yes arm. The binding note of 2026-12-04 states that RR-0769 settles every RR-0765 reading, that the no arm (section 2.5) is history and not built, and that case (h) gains the gain-row (lc.33) assertion for plan-compliance-bylaw-133-p1#4. It also adds the red-first parser test at commit C.
   - Advisory: stale RR-0765 "open" wording remains at Description line 65, plan lines 134, 166 and 486, and section 2.5. The binding note overrides all of them. Tidying is optional.
5. Files line and order PASS.
   - The Files line holds the decl, 32 report-page and 72 surfaces fixture entries, web_landing.sample.json, closed-bounds.mjs, r-de-vocabulary.logic.test.ts, layer3-catalogue.logic.test.ts, the migration 339 infra test, Spec 131, 122_split_manifest.json, all 11 bt_units files, and the generated outputs and table_version files.
   - report-page has 33 entries because it also holds a non-json "props" entry.
   - Sections 7 commits A, B, C, D put the prereg and panels first, then the red tests, then the build with the migration and its text test before the seed. The generators run with --check inside D, and the loop record is written last. This can pass the hooks as written.
   - Labels (3, plan:3.1, evidence:planned, unverified, comp:PAN/FIVE/SC/STAT/BLD/HS/DN, R05, LANE-ENGINE), milestone m-4, dependency TASK-495, and the build order 508, 130, 507 are intact. task-130 lists TASK-508 as a dependency.
6. Rulings PASS. Nothing in the card contradicts RR-0758 (stored setting; the count is dropped), RR-0763 (own card; one GO may cover 338 and 339), RR-0764 (Option 5 is a garden suite with a detached house, detached_house_garden_suite, bt_units 1, does not move) or RR-0769 (the yes arm is built).
Plan: task-508 sha256:b8b5ae30c59c
