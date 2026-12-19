Grounder: Sonnet-Reviewer-132-Out
Lane: mcreport132
Fixed: review#3 0ae5b0f580e4bc9fa9a7742255cc2fece26b1bbb docs/reports/red-evidence/MF-119/c2-red.txt:79 "Summary: Tests 2 failed, 37 passed, 39 total (C2 phone pins red on the parent tree)."
Fixed: review#3 0ae5b0f580e4bc9fa9a7742255cc2fece26b1bbb docs/reports/red-evidence/MF-119/c3-red.txt:43 "Second held run, after the fix commit adds a positive check to its served-page test"

Verified at HEAD (read from git diff 7e7a7d9f3..0ae5b0f58 and the files).

1. review#1, answered. In report-shell-fields.logic.test.ts the digit exemption is now p.content !== 'legal.line', and the p.role !== 'legal' clause is gone. The new test plants a footer part with role legal under the key planted.legal and the text "Accurate to 95% only." It expects the problem "footer.legal#G1: content text carries a number: Accurate to 95% only." The same test checks that the real footer legal part gives no problem, so it is proven both ways. I did not run it.

2. review#2, answered. admin-report-preview-live.logic.test.ts now compares o4.size.value (area_sqft), o4.row.max (area_sqft_m2_paren) and o4.row.homes (int) with the stored house_with_secondary_suite gfa_max_m2 and units_max rows. The compare is null-safe, and each key is counted in o4Sent when it is sent. The C-4 test now requires each of the three keys to be sent on at least one of the 25 cases, so the compare cannot pass with nothing compared. I did not run it.

3. review#3, answered. The two evidence files only gained new dated sections; line 2 of each is unchanged (the diff shows appends only).
   - c2-red.txt: its section records a phone run on the held C2 parent tree. The command is jest on reportScreens.golden, and it names the two failing tests. The summary reads 2 failed, 37 passed, 39 total (line 79).
   - c3-red.txt: the first held run had 7 failed of 163 with reportScreen.mount.behaviour green. The file says plainly that its C3 edit was only a widening that cannot fail on a tree without the Sources line. The second run, after the positive check was added in this commit, had 8 failed, with the mount test among the failures (line 43).
   - The new check in reportScreen.mount.behaviour.test.tsx is expect(screen.getByText(SOURCES)).toBeTruthy(). getByText throws when the Sources sentence is not on the served page, so it can fail, and the C3 evidence says it did go red on the parent tree.
   - The evidence is the lane's own record. I could not re-run the phone suites here.

4. Paths changed after 7e7a7d9f3 are exactly six. They are the card file under backlog/, c2-red.txt, c3-red.txt, reportScreen.mount.behaviour.test.tsx, admin-report-preview-live.logic.test.ts and report-shell-fields.logic.test.ts. No src, mobile/src, scripts or schema file changed.
