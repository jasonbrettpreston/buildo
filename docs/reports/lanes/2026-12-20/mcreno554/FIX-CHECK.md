Grounder: Sonnet-Review-554
Lane: mcreno554
Fixed: review#1 6a3eede81de32adeead1be33ec0dde3959725535 scripts/surfaces/_schema/report-page.json:2 "six B17 owed entries (the From above drawing of each renovation option) are tagged task-288"
Fixed: review#2 6a3eede81de32adeead1be33ec0dde3959725535 src/tests/customer-report-read.logic.test.ts:973 "estProblems(r.response.flags, [...page.flags, 'est_o9'])"
Fixed: review#3 6a3eede81de32adeead1be33ec0dde3959725535 src/tests/steps/compute_maxbld_scenarios/increment5-fitted-family.logic.test.ts:296 "for (const [sid, f, type] of [['o7', 'storeys_fit', 'renovation_addition']"
Fixed: review#4 6a3eede81de32adeead1be33ec0dde3959725535 src/tests/steps/compute_maxbld_scenarios/increment5-fitted-family.logic.test.ts:178 "if (!outsideIds.has(f) || !(Array.isArray(types) ? types : [types]).includes(scenario)) out.push("

Remarks (checked at commit 6a3eede81, read-only).

review#1. The active sentence in the $comment on line 2 now says the six B17 entries are task-288 and the six VIEW-S entries are task-126, followed by a dated note. One "tagged task-554" remains on that line (grep count 1). It sits inside the dated note, quoted as the prior task-138 text. That is the "prior text kept" form, not a live claim. The regenerated copies carry only the new fingerprint, 6d788ea8654af770. The fingerprint copies are the 44 fixture files and web_landing.sample.json, one line each. I checked the landing sample's diff and it is that single line.

review#2. The tautology is gone. estProblems compares the est_ keys the producer sends with the est_ flags the table declares.
- Line 972 expects no problems on the real table.
- Line 973 plants est_o9 into a copy of the declared flags and expects the exact mismatch string.
- The line-971 assertion on est_o7 only, and the real-table check on line 972, are the real guards. fix1-red.txt lists the pin 8 twin case failing when the producer sends no est flag, so the check bites in that direction too.
- I did not re-run anything.

review#3. The four R2c twins are now four separate it() cases. Line 296 is the for-loop over the four twins (o7 storeys_fit, upper_storey_depth_fit_m, units_fit and o10 reno_back_depth_fit_m). Lines 297-299 are the case body, which asserts the exact single R2c line. The original case keeps the R2b assertions and the units_flat one. fix1-red.txt records the planted helper with only the R2c push disabled and bestOf kept. In that run the four R2c cases fail on their own and the o3 R2b twins stay green. c3-red.txt part (d) records the same. The cited quote is from line 296 and has no backtick, asterisk or double quote.

review#4. The wording now matches the check. The message reads "a family row that is not an outside row of its own building type <scenario>". The check is the same expression: the row must be in fitted_family.outside and its building_type must include the section's scenario. The dated comment names the consequence. R2c allows reno_back_depth_fit_m, reno_back_footprint_fit_m2 and reno_up_fit_gfa_m2 on renovation_addition, so o7 and o9, not only the two Back figures o7 binds. It cites the route ruling for keeping the allow-list wide. I accept the wording fold. The allow-list stays unnarrowed, as that ruling defines it. The cited line 178 holds a backtick later in the line, but my quote is the part before it and holds none, as in the first issue.

Scope of the commit. It touches the page table comment, two test files, two red-evidence files, the task card (updated_date and a note), 44 fixture fingerprints and the landing sample fingerprint. Nothing under src/lib, mobile, docs/specs, docs/reference or report-presentation.json moves.
