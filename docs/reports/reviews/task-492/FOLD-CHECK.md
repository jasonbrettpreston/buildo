# Fold check: task-492 plan review, round 1
Checked by: Marsh-Check-B2
Lane: mcapp492

1. PASS: GROUNDER-PLAN.md has 77 CONFIRMED lines and 37 REJECTED. TRIAGE-PLAN.md has 77 lines. A set comparison (comm) of the two id lists printed no difference. No id is repeated. All 21 distinct triage phrases occur in the card, each found once with grep -F. Note: the GROUNDER-PLAN.md and TRIAGE-PLAN.md files disappeared from docs/reports/reviews/task-492/ partway through my run. I had already read both in full and run the counts and the comparison. After that I could not re-read the CONFIRMED reasons.

2. PASS: I mapped the triage lines to the folds and read the CONFIRMED text for a sample. The checked pairs were ms-1#3 to F1, ms-1#4 to F15, ms-1#5 to F8, security#2 to F6, inc-1#1 to F12, reality-check#9 to F11, regression#7 to F13, eng-all#5 and #6 to F18 and F19, integration#12 and #3 to F21 and F22, and integration#10 to F10. Each fold addresses its finding. I found no fold that misses its finding.

3. PASS: Card lines 616 to 659 are F1 to F22. They match FOLDS.md lines 1 to 44 exactly (diff shows only FOLDS.md lines 45 to 49 extra). Those extra lines are the PILE block. Section 13 of the card holds the four PILE items. Each one is written "yes or no ... Recommendation", so they stand as undecided questions. The card ends with the tally line "77 folded, 0 task, 0 ruling, 0 wontfix, 0 pile".

4. PASS: Every replace or correct target is found in sections 0 to 11.
- F1: the line "story = playsStory(data.lotForm, remembered) && !reduceMotion;" and "For a story lot it draws" are in section 3.
- F3: "shows its own failure view in the stage's place" is in section 3.
- F5: "Not settled: the drawing part and the host list (Open Question 1)" is in section 9.
- F8: O1(b) and the section 0 claim that every code commit is refused are both present.
- F10: "their props member is regenerated from checkedProps" is in section 3.
- F11: the simulator fps sentence is in the section 8 Risks.
- F12: the Total line and the cut paragraph are in section 8.
- F14: the five-key list and the cover row text list are in section 3.
I found no contradiction between folds. F1, F2 and F4 agree on plays and story under Reduce Motion. F12 and PILE 4 agree on the 140,000 split.

5. PASS: F5 rests on RR-0708. I read its verbatim text, "yes to all.", and the Reading line, "(mine, not a ruling)", which the fold repeats. F9 uses the RR-0532 W8 A quote. F12 keeps the card's 140,000 and puts the split to the operator under RR-0693. F3 adds an optional ErrorBoundary prop. That is inside the card scope ("wrapped in the error boundary"), and the fold rests on fe.54 and the protected-paths dated note. The four open items (label wording, by-law header, pending-option word, pre-approved split) are in section 13.

6. PASS: The Files line holds 56 paths. All paths the folds edit are on it. These are ErrorBoundary.tsx and its phone test, fix-tune.logic.test.ts, report-failure.logic.test.ts, policy-ledger.json, buildFrame.property.test.ts, mobile/__mocks__/react-native-svg.js, surface-conformance, the golden test, the five props goldens, and Specs 100, 126, 135 and 136. build-card.ts, mcfront-proof and consumer-parcel-lookup.infra.test.ts are only read or run, so they need not be listed. No path is missing.

7. PASS: I checked these numbers by reading.
- Pins:
  - surface-conformance :427 is [18,8,37].
  - :862 is the module list.
  - :872 is the REPORT extras ['Svg','SvgPolygon','SvgLine'].
  - :801 is MOBILE_HOSTS.
  - :916 is the non-library count, 4. The seat wrote :919.
  - golden :262 is the REPORT list of 10 keys, so 11 with SvgXml.
  - golden :132 is the checked.ready.text pin.
  - golden :161 is ['ready','open','dates'].
  - golden :185 is the base signals.
  - golden :120 is T1.
  - fix-tune :81 is toBe(95).
  - fix-tune :84 is the last-three pin.
  - The slice(77,81) pin is at :83. The fold gives no line for it.
  - bindings.json :84 is REPORT_HOST. owns.components is at :29-33 of the binding descriptor.
  - The contract descriptor why at :666 says "95 field(s)".
- Counts:
  - The whitelist has 95 entries. id, text and label are present. story, options, title, bylaws, roll, settled, name and rest are absent, so 95 + 8 = 103.
  - The quote "W8 A (isnt it almost already built" is 34 characters. "yes to all." is 11.
  - RR-0532 is at MD line 2747.

8. PASS: The stop is concrete. F12 says that after C2 the lane measures the Part 1 diff and saves the figure. If Part 1 plus at least 81,000 for Part 2 is over 140,000, the lane STOPS before S. The named cut is C2|S, with S, W and N going to a successor card. There is no third part. The 81,000 matches the section 8 Part 2 table of 80,000 to 84,000. F11 adds a second stop at the fps measure before W.

Tidy points (not blocking):
- F12 says to measure "with git diff --stat". That gives lines, not characters. Say how characters are counted, for example git diff | wc -c.
- F8 says "49 paths" and says the orchestrator will add seven paths. The Files line already holds all 56, including those seven. Update the count and the sentence.
- F22 lists consumer-parcel-lookup.infra.test.ts :153 as a place where the count goes from 95 to 103. That test reads the count from the descriptor why text and has no literal to edit. It is in src/tests/, not src/tests/surfaces/, and is not on the Files line. Remove it from the list.
- F14 makes four content keys. The earlier plan text still says "five new keys" (BC1 and the section 3 content list) and "12 plus 3" for the slice. The folds do not name them for correction.
- F20 lists plan-engineering-eng-all#2 in its Answers line. The triage has no such line.
- F10 and F11 create a one-off script and fps.out under docs/reports/lanes/<date>/mcapp492/. These paths are not on the Files line. This matches the usual lane output convention, but state it.
- Two files in docs/reports/reviews/task-492/ vanished during the check. Confirm that GROUNDER-PLAN.md and TRIAGE-PLAN.md are still on disk. The card references both.

Verdict: PASS
Plan: task-492 sha256:4e8e32c86e25
