Grounder: Sonnet-Review-554
Lane: mcreno554
Fixed: review#1 6a3eede81de32adeead1be33ec0dde3959725535 scripts/surfaces/_schema/report-page.json:2 "six B17 owed entries (the From above drawing of each renovation option) are tagged task-288"
Fixed: review#1 6a3eede81de32adeead1be33ec0dde3959725535 scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json:12237 "scripts/surfaces/_schema/report-page.json"
Fixed: review#2 6a3eede81de32adeead1be33ec0dde3959725535 src/tests/customer-report-read.logic.test.ts:973 "estProblems(r.response.flags, [...page.flags, 'est_o9'])"
Fixed: review#2 6a3eede81de32adeead1be33ec0dde3959725535 docs/reports/red-evidence/MF-142/fix1-red.txt:12 "task-554 the Back figures: est_o7 and the No Back fits rule (TA4, TA5, TA10) > pin 8 twin"
Fixed: review#3 6a3eede81de32adeead1be33ec0dde3959725535 src/tests/steps/compute_maxbld_scenarios/increment5-fitted-family.logic.test.ts:296 "for (const [sid, f, type] of [['o7', 'storeys_fit', 'renovation_addition']"
Fixed: review#3 6a3eede81de32adeead1be33ec0dde3959725535 docs/reports/red-evidence/MF-142/c3-red.txt:32 "## (d) Added 2026-12-20 (output review round 1, review#3 of Sonnet-Review-554): the R2c twins red on their own"
Fixed: review#3 6a3eede81de32adeead1be33ec0dde3959725535 docs/reports/red-evidence/MF-142/fix1-red.txt:16 "task-554 R2c: o10 binding reno_back_depth_fit_m is red"
Fixed: review#4 6a3eede81de32adeead1be33ec0dde3959725535 src/tests/steps/compute_maxbld_scenarios/increment5-fitted-family.logic.test.ts:178 "if (!outsideIds.has(f) || !(Array.isArray(types) ? types : [types]).includes(scenario)) out.push("

Remarks (checked at commit 6a3eede81, read-only).

The three files the close check named:
- docs/reports/red-evidence/MF-142/c3-red.txt. Part (d), from line 32, was added for review#3. It records the four R2c cases failing on their own with only the R2c push disabled and bestOf kept. It serves review#3 only. Lines 1-31 are unchanged.
- docs/reports/red-evidence/MF-142/fix1-red.txt. A new file whose line 1 says it proves review#2 and review#3. Line 12 is the new pin 8 twin failing when the producer stops sending est_o7 (review#2). Lines 16-19 are the four R2c cases failing on their own (review#3). Its header (line 4) says three fingerprint locks were red in the same run only because review#1's comment edit was not yet regenerated. That is a note, not a separate change, and it serves review#1's follow-through.
- scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json. The hunk is a single line, 12237, in the fingerprint block. It changes the report-page.json fingerprint from 2b8641a5747eded8 to 6d788ea8654af770. It follows review#1's comment edit. Nothing else in the file moves. That makes review#1's quote an unquoted stretch of the line, and the hex value alone is under 20 characters.

None of the three holds a change that serves no finding, so none is left without a Fixed line.

Other points, unchanged from before:
- review#1. The $comment on line 2 now reads task-288 and task-126 for the six B17 and six VIEW-S entries. One "tagged task-554" remains inside the dated note, quoted as the prior task-138 text, which is the "prior text kept" form.
- review#2. estProblems compares the producer's est_ flags with the table's declared ones. Line 973 plants est_o9 and expects the exact mismatch string. fix1-red.txt shows the case failing when the producer sends no est flag.
- review#3. The four R2c twins are four separate cases (lines 296-299). Each is red on its own in fix1-red.txt.
- review#4. The message now says an outside row of its own building type, which is the check. The allow-list is unchanged, and the dated comment says what it admits. The cited line holds a backtick later on the line. My quote is the part before it and holds none.
- Scope. The commit changes the page table comment, two test files, two red-evidence files, the task card, 44 fixture fingerprints and the landing sample fingerprint. Nothing under src/lib, mobile, docs/specs or docs/reference moves.
