Grounder: Sonnet-Review-138
Lane: mcreno138
Form: single
Reviewed: 7a95a329be2783285975263b838f2f438cd29bda
Diff-sha256: 9e1176e98cb715ab583c9291e8da188c1ab2ec1afdbf0e15aa98252965b4a3b9
Findings: 3
Dropped after verifying: 3

Ruled: no operator ruling is changed by this review. RR-1222, RR-1225 to RR-1229 and the four lane rulings (Sonnet-Route-138-C2, -C3, -C4 and Sonnet-Size-138) were applied in the diff as I read it. I found no ruling fix that is wrong. I found no lock loosened past what its planted twin or exact list covers, apart from finding 1.

Overall: the six renovation sections o7 and o9 to o13 meet the card's acceptance criteria #1 to #10, #12, #13, #15 and #19 as the diff shows them. Spot checks of the generated copies matched their authored sources. No blur class is added.
- Page table: the five new sections match the o9 section character for character once the id, field and scenario are normalised (five identical md5 values). The six scenario and size-field pairs match the card's section 2 table.
- Shown rule: project.ts shows an option only from the stored row of its own size field, and hides it when there is no row. A computed row shows it, a not_applicable row hides it and a not_evaluated row shows it waiting.
- Pictures and labels: mainKeyOf and pictureLabelOf are total and never throw. The heart and gallery label fall back to the title.
- See details: the spoken name is built in core.ts, drawn sr-only on the web and set as accessibilityLabel on the phone. In the open state the web island swaps the name for Hide details.
- Digest: I recomputed the roof-pair digest over o1, o2, o5 and o6 from the committed report-page.json with a read-only node expression. It equals the pin 8304972f... exactly.

review#1 CONFIRMED src/tests/report-record.logic.test.ts:141 "expect(RECORD_FIELDS.length).toBe(31);" [LOW because the record-shape pin for the new renovation fields is a bare count where an exact list was possible: lines 142 to 146 name the suite, pitched-fitted and fitted fields, but none of the six renovation size fields. Scenario: the swap in this card of one reno_* field for another size field keeps 31 and stays green, while RECORD_TYPES is exact on line 140. Smallest fix: add for (const f of ['reno_back_gfa_m2','reno_addition_gfa_m2','reno_expand_gain_m2','reno_existing_gfa_m2','reno_basement_underpinned_m2','reno_basement_finish_m2']) expect(RECORD_FIELDS).toContain(f); with the prior count kept in the dated comment.]
review#2 CONFIRMED docs/reports/red-evidence/MF-141/c2-green.txt:22 "admin-report-preview-live B1 (a) floor 23 -> 71" [LOW because the red-green evidence stops at C3. The re-pinned and narrowed locks of C4 (storyRowsOf by option id, W4 and the W4b planted twin in reportChecked.behaviour) and C5 (media-contract placeProblems, report-honest-k2 subProblems) have planted twins in the tests but no red-n output or note showing the old code failed them. Scenario: a reader cannot see from the evidence folder that W4b or the K2 twin were red before the C4 and C5 code and test edits. Smallest fix: add a short C4 and C5 section to c2-green.txt, or a c4-c5 file, with the refused-attempt or throwaway result for each twin.]
review#3 CONFIRMED src/lib/surfaces/report/core.ts:874 "const see = SUFFIX_ROLES[String(p.role)];" [NIT because SUFFIX_ROLES is an Object.freeze literal that inherits Object.prototype. A role string such as constructor would read a function and take the suffix branch (it would then push an RR-PAGE problem). The role list is closed by kinds.option, so it is unreachable today. Smallest fix: use Object.hasOwn(SUFFIX_ROLES, String(p.role)) or a Map.]

## Dropped
src/lib/report-projection/project.ts:618 On a gated lot a renovation option with a stored row stays not_evaluated, and a not_applicable row does not hide it. I checked this against the card's section 3.3, which says a gated lot keeps its guard. The code matches the plan, so it is not a defect.
src/tests/report-roof-pair.logic.test.ts:173 The digest pin 8304972f... is suspected stale, since it is stated to come from the C1 run. I recomputed it from report-page.json for o1, o2, o5 and o6 and it matches.
src/tests/media-contract.logic.test.ts:195 The narrowed key lock might admit a wrong option. Not a defect: placeProblems requires the five kept o7 keys to carry exactly o9 to o13, and the list of kept keys is pinned exactly. The planted twins cover option, key and words.

## Validation
- plan: backlog task-138 section 2 table (scenarios and size fields), section 3.3 (shown rule and the gated line), section 3.4 (words); the diff report-page.json lines 1044 to 3424, report-presentation.json and page-text.json lines 3426 to 3502; all matched.
- findings: in-out-single.txt passes 2 to 4 read in full; pass 1 read at the spec rows, ReportBinding.tsx, red-evidence, phone tests and report-images.json, but not the generated maxbld-report-v2-schema.md body, the panel record, or the MF-141 prereg totals. The generated landing sample rendered_tree (lines 3881 to 5862) was spot-checked only. Findings are verified against project.ts:618, core.ts:874 and report-record.logic.test.ts:141.
- descriptors: none beyond the F17 content names tracked.option_name_o9 to o13 (diff lines 5863 to 5878), the generated mobile_tracked_lots.json lines 814 to 836, and the surface-rule-map FE-71 entry (lines 3516 to 3548). I did not run the generator checks.
- milestone: none; no milestone file is in this diff.
- exploit: none. I looked for a plant that keeps a lock green after a regression and found none beyond finding 1. The planted twins in media-contract, report-honest-k2, admin-report-preview-live B1 (e1 to e3) and report-compute-owner-input O8 each fail on their named plant by reading.
- red-green: docs/reports/red-evidence/MF-141/c1-red.txt lines 1 to 73 (22 web and 18 phone failures before the code) and docs/reports/red-evidence/MF-141/c2-green.txt lines 1 to 22 (the writers, the phone run, the pre-commit run). That covers C1 to C3 only; C4 and C5 are in finding 2. Label: red-green holds for C1 to C3.
