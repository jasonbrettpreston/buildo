Grounder: Sonnet-Reviewer-132-Out
Lane: mcreport132
Form: single
Reviewed: 7e7a7d9f3c078dbdd7e51c5943c337c858ecf923
Diff-sha256: 71c68a37de7baf21a4c93c5d59b9e87925cbb1656cfb3fdc00edd5b333fe055e
Findings: 3
Dropped after verifying: 5

Ruled: review#1, review#2 and review#3 are each CONFIRMED against the code or evidence file at the Reviewed commit; none is a ruling or an operator question.

review#1 CONFIRMED src/tests/surfaces/report-shell-fields.logic.test.ts:47 "a part of role legal; its number is ruled text." [LOW because the digit check in shellProblems is exempt for every content part of role legal in any shell section, not only the footer legal.line sentence whose 100% the C3 comment names. A new legal-role part with a number in its text would pass. The red evidence says this pin cannot go red. Fold: narrow the exemption to the one key (p.content !== 'legal.line'), or pin the exempt set by key. The cite moved to the comment line (47, identical at the Reviewed commit and at HEAD) because the fix rewrote the code line that was line 48 at the Reviewed commit.]

review#2 CONFIRMED src/tests/admin-report-preview-live.logic.test.ts:414 "!['o4.row.max', 'o4.row.homes'].includes(x.key))) {" [LOW because the C-4 loop (plan section 4: every bound Option 4 face and sheet key, measured against the step's own rows) leaves out o4.row.max and o4.row.homes. The regex also never matches o4.size.value. Only o1 and o2 homes (line 361) and o3 max (the hp block) are compared elsewhere in this file, and grep finds no o4 compare, so Option 4 Max build size (gfa_max_m2) and Homes (units_max) are never checked against the stored rows. Fold: add expectKey calls for o4.size.value, o4.row.max and o4.row.homes, or name where they are compared.]

review#3 CONFIRMED docs/reports/red-evidence/MF-119/c2-red.txt:2 "their red is the static read of the held ReportBinding.tsx (no o4 unit opener, no o4 panels)" [MED because AC #2 (every lock proven both ways) and AC #6 (red first, then green) have no refused run for the phone pins. The C2 phone pins (reportScreens.golden o4 unit opener, o4 panels) are red only by a static read of the held file. c3-red.txt line 2 says the same for the C3 phone pins (accent Text, footer legal and Sources line) and for the two C3 phone behaviour test edits. Neither mobile suite is in the root related run, and the green is only the phone run. Fold: a refused phone run on the held tree, or a dated note that these pins carry static-read red evidence only.]

## Dropped
src/tests/surfaces/report-page.logic.test.ts:749 The pv pin staying at 10 (plan said 12) is right: the synthetic fixture sets roof_pitched_o4, so only o4.unit.value_pitched and o4.unit.unit_pitched are built, and neither matches the regex ending in .(value|unit).
scripts/surfaces/_schema/report-page.schema.json:27 The change is one added alternation SUITE in the brief pattern plus a dated comment; report-page.logic.test.ts tests SUITE passing and SUITE.1, SUITE2, SUIT and SUITES failing, so it is proven both ways.
src/components/surfaces/web/sampleScene.ts:57 Only the title line changed (lead plus accent joined, split at the last space): the title words and the amber last word Report are unchanged, and the landing ui test reads the sentence The Building Possibilities Report.
src/tests/report-roof-pair.logic.test.ts:299 The Suite Size box showing the pending text in all three slots (value, unit, m2) on a lot with no fitted set is what plan 2.4 prescribes as triples over pending available, and the R5 test pins it, so it is not a defect against the plan.
src/tests/surfaces/surface-conformance.logic.test.ts:92 The ReportPage.tsx renderer pin was re-measured at C3 (131 to 130, 296) with a dated comment and the prior pin, and git log shows no later change to ReportPage.tsx. I could not re-run the measure here, and the other pin files were unchanged.

## Validation
- plan: context-r10.md lines 29-452 (PLAN-132-v7B sections 2.1 to 2.9, 4, 5, 9) read against the diff; project.ts, pictures.ts, core.ts, ReportPage.tsx, ReportPageToggles.tsx, ReportBinding.tsx and the page-table o4 parts at HEAD
- findings: report-shell-fields.logic.test.ts:47 and the exemption code line (line 48 at the Reviewed commit); admin-report-preview-live.logic.test.ts:414 and :361; red-evidence/MF-119/c2-red.txt:2 and c3-red.txt:2, each re-read at the Reviewed commit
- descriptors: not applicable, no descriptor file changed in the diff; none read
- milestone: none; the card's milestone m-4 was not checked against the code
- exploit: no exploit read; guards checked in the diff and at HEAD were project.ts roofArmOf and roofFlags (fail closed on null flags, two words, an unknown word, no key), the FLOOR_TYPES hidden path (only o3 has a scenario among the houseplex types), roofFor and the by-law list skip on a plain title, the R2b narrowing (still red on a copied or unpaired family row), and the R6 and R6b plants
- red-green: red-evidence c1a to c3 in the diff, lines 243-453. C1a, C1b and C2 root runs were refused with failing-test lists. The phone pins at C2 and C3 are a static read, not a refused run (review#3). The legal exemption in report-shell-fields is stated as unable to go red (review#1).
