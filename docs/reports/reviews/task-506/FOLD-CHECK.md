# Fold check: task-506 plan review, round 1
Checked by: Cedar-Check-K3
Verdict: PASS

Read at board head 6d875ff29 (Read tool and plain grep only): the card (Description, Acceptance, Files line, PLAN-506-v2 sections 0 to 15, Known traps, UNVERIFIED, the review block, the three dated notes), GROUNDER-PLAN.md, TRIAGE-PLAN.md, decision-345 (RR-0762), the task-500 FOLD-CHECK.md model. For check 8 I also grepped neighbours.ts:36-50 and report-page-capture.ts. The first full read was at 51b5d3333. This body is that read updated for the re-made surface-136 lens at 6d875ff29.

Count checked: 60 of 60. GROUNDER-PLAN.md holds 55 CONFIRMED, 51 REJECTED and 5 CONFLICT lines (I counted each by grep). TRIAGE-PLAN.md holds 60 outcome lines: 55 folded and 5 ruling:RR-0762. No id is missing or doubled. The card's block "55 folded, 0 task, 5 ruling, 0 wontfix, 0 pile" matches. The 5 conflicts are inc-1#1, ms-1#1, ms-1#6, plan-protocol#1 and step-132#4.

Checks 1 to 4 per id:
- Every folded quote is in the card text, verbatim, and the text around it does what the verdict asks. The text of each (line numbers are the card's):
  - Role pair: ms-1#2, step-132#3, ep#5, ux#1 and surface-136#1 are all carried at line 278. The dash fallback is gone, the fallback is the NYA value part, and the pair is pinned in T8 (327). reality-check#9 moves the item out of UNVERIFIED (663).
  - {since}: inc-1#3 and ux#4 are carried at 253, 260-266, 314 and 429. The slot is in all three templates, is filled only when the date is not 0, and T6 pins both sentences.
  - Landing: ms-1#4 and plan-protocol#4 are carried at 475-478, with one named sample (3 approved, 1 refused, 400 m), nbr_read true on all eight options, the capture's throws, and the byte compare.
  - Re-point: inc-1#2, reality-check#1 and regression#13 are carried at 138, 339 and section 14. Only the re-point sentence itself still says "PLAN-500-v2". No "round-239" is left.
  - Red pins: regression#1, #2 and #3 are carried at 312, 313 and 320. Each is a once-only re-pin with a dated comment and the prior pin kept, and report-most-space is on the Files line.
  - Read: ep#1 and ep#2 are carried at 300-302, 306, 409 and 417-418. They give the 1/cos(lat) widening, T10 rows at 400.000 m and due east and west, and the statement-timeout form with logError and NYA.
  - Other findings, by line: eng#1 (414), eng#3 (445, nine PASS/FAIL items before the station suite), eng#4 (331), eng#5 (338, and the property file is on the Files line), eng#6 (389), eng#7 (411, columns match neighbours.ts:38-48), ep#4 (277, T6 case at 316), integration#1 to #6 and #8 to #12 (356, 464, 354, 421, 603, 385, 169, 172, 484, 358, 468), reality-check#2, #4, #7, #10, #15 and #16 (279, 536, 600, 275, 252, 568), regression#5 to #11 and #14 (436, 426, 432, 483, 477, 328, 319, 280), and plan-protocol#2 and #7 and inc-1#6 (383, 540).
- The three new surface-136 outcomes:
  - #1 (HIGH): quote at line 278, "If it were ever refused, the fallback is one value part whose projected value is the NYA text (pending.available)". The verdict asks the dash fallback deleted, NYA kept as the only no-value text, and the pair pinned in T8. Line 278 carries all three, and Acceptance 4 and T8 (327) repeat the pin. It does what the verdict asks.
  - #3 (LOW): quote at line 352, "The page goldens already carry every renderer, so no new T8 case is needed." It sits in the kept-green item that names parity.golden.test.ts and report-golden-parity.logic.test.ts, run at C2. The verdict also says "PDF included". The card says "every renderer" and does not name PDF. I count that as carried, but it is the thinnest of the three.
  - #7 (MED): quote at line 590, "each executable: a planted defect in a temp copy exits non-zero and a clean copy exits zero." This is section 12 item 8, canaries a to f, with owners named. The card's Acceptance 8 repeats it. The Acceptance block stays as the board's form has it, as the verdict says.
- Check 4, the five ruling:RR-0762 ids. The operator's words are "D1 yes, D2 yes", and decision-345 names task-506 for both.
  - The first four are D1 (three review parts, the card's one size ruling). The card carries it at lines 30, 70, 51, 206 and 536-540.
  - ms-1#6 is D2 (Not yet available on Options 4 to 8). The card carries it at lines 36, 75, 257, 329 and in trap 13.
  - All five are questions the ruling settles.
- Check 5: there are no task:, wontfix: or pile: outcomes, so nothing to test.

Re-check of the surface-136 lens at 6d875ff29:
- The 57 outcome lines other than surface-136 are byte-identical to the ones I read before. I compared the file now with my earlier read line by line. The old surface-136 lines (#2 to #6) are replaced by #1, #3 and #7, so 62 minus 5 plus 3 gives 60. My earlier checks of those 57 stand.
- The five now-rejected findings (#2 hedge on the refused count, #4 toggle, #5 since slot and data_date, #6 props golden per state, #8 engine values before MB-38) did not change scope. The card holds no hedge on the refused count and no toggle. The since slot does not use the data_date rule. No extra props-golden case was added. Options 1 to 3 keep "not yet estimated" while D2 sets Options 4 to 8 to NYA.
- The new dated note (third note) says eight findings, three confirmed and all already carried, five rejected, fe.65 met. It names two stale wordings for the lane to read correctly: section 2 does not quote fe.65, and sections 2 and 14 still say FE-65 is ruled once task-500 folds. The plan text does say that at lines 163, 242, 388 and 550, so the note matches the plan and adds no behaviour change.
- Review block lines for surface-136: #1 HIGH folded and #7 MED folded are present at lines 683 and 684. #3 is LOW and rightly absent. The block's id lines still follow the HIGH and MED rule.

Whole-card checks, unchanged from the first read:
- Check 6: no rejected verdict changed scope.
- Check 7: the Files line covers every file the plan edits, with none missing. Conditional files (the field inventory, rulings, catalogue-fields, rule-map and rule-lists files) are listed by dated note only if they drift. The queue file is written by the orchestrator in a board commit.
- Check 8: the dated note of the grounder's re-read (the read's own client, the admin preview gap) does not contradict the plan. Two gaps remain for the lane.
  - Plan line 666 still words the client question as open, while the note settles it.
  - The :128, T9 and phases pools name only REACH_SQL and NEIGHBOURS_SQL matchers. The note adds BEGIN and set_config matchers.
  - The admin preview gap (c) is left to commit 1.

Stale wording, not a carry failure: the heading of section 15 (card line 632) still reads "GROUNDER-PLAN.md: 57 confirmed, 48 rejected, 5 conflict". The grounder file now says 55 confirmed and 51 rejected. The round block at line 673 is right. Fix the heading by dated note if you want it clean.

Defects: none that stop the fold.

Plan: task-506 sha256:e5a4549710d9
