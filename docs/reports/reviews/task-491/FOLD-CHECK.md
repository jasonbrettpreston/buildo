# Fold check: task-491 plan review, round 1
Checked by: Birch-Check-F7
Lane: mcreport491

1. PASS: GROUNDER-PLAN.md has 42 lines marked CONFIRMED. TRIAGE-PLAN.md has 42 lines (wc -l), and the two id sets are identical (diff of the sorted ids was empty). No id is repeated. All 21 distinct phrases in TRIAGE-PLAN.md were searched with grep -F against the card file, and each appears exactly once (count 1 each). One example is "commit 2 re-pins 18 to 19, named (RR-0663)" in the F1 text at card line 442 or later.

2. PASS, with one note on how the phrase is attached. I read each finding's CONFIRMED text in GROUNDER-PLAN.md against its fold.
- plan-compliance-surface-136#5 and plan-ux#2 are about the pin at report-shell-fields:103, `toEqual(['len2','len2'])`, and RR-0706. R1 is the right fold: it moves the lot frontage and depth parts to len_ft_m_paren. The :103 test edit itself is in R2 (T10). Both are in the same commit and both are in the card.
- mobile-98#2, mobile-98#4, error-paths#1, reality-check#3, reality-check#4 and integration#4 map to F4. F4 names wall_storeys_fit 2 with the limit row 3 unbound, lot A0561 (4 and 3), the o1 front key, and the Width, above and side assertions.
- integration#1, integration#2 and mobile-99-p2#4 map to F2 (remove o1 keys, add the o2 wall_storeys key to the landing fixture).
- integration#3, reality-check#1 and regression#1 map to F1 (11, 18, 19).
- integration#5 and regression#3 map to F5. The triage phrase is the compared-floor phrase, but the o1.row.homes assertion at :462 is in the same F5 bullet list.
- regression#2 and ms-1#4 map to F6 (25-lot loop and the four-argument wrapper).
- regression#5 maps to F3, regression#4 to F16, regression#6 to F17.
- ms-1#5, error-paths#3 and plan-ux#1 map to F18 (the dash). The Not yet available change is in the pile as P1.
- mobile-90#6, mobile-99-p1#2, mobile-99-p2#3, plan-protocol#2 and plan-ux#5 map to F19.
- mobile-90#3, eng-all#2 and eng-all#6 map to F20 (375px).
- plan-protocol#5 maps to F21.
- integration#6 to #13 map to F7 to F14 in order.
- reality-check#2 maps to F15.
- No mapped fold fails to address its finding.

3. PASS: I compared FOLDS.md line by line with the card using grep -qxF. All of F1 to F21 and R1 to R7 are identical to the card's lines 442 to 497. P1 to P4 are identical in section 13 (card line 499 onward). Section 13 is headed "Left for the operator (not folded)". P1 says "Operator decision". P3 says "operator to confirm the drop". P4 is marked a close-out statement, not a plan change.

4. PASS: Section 12's opening sentence (card line 441) says the fold text stands and the earlier sentence it names does not. I looked for each target sentence in the v2 text (lines 61 to 438) and found them all:
- F1 at line 312 (the T3 line).
- F2 at 238.
- F3 at 237.
- F4 (T2 sentence and expected list) at 305 to 311.
- F5 at 314 to 317.
- F8 at 350.
- F10 at 203.
- F11 at 435.
- F18 at 400.
- F21 at 288.
- R2 first bullet at 198.
- R5 at 214.
- R7 at 292 (Not built here bullet), 397 (Two length forms bullet) and 428 (decision 4).
- F12's wrong cites (core.ts:493, :563) are in T6/T4 at 321 and 317.
- No target is missing.
- The "Add" folds (F6, F7, F9, F13, F14, F15, F16, F17, F19, F20, R1, R3, R4, R6) have no sentence to replace, so they can't clash.

5. PASS: Nothing widens the card.
- No units toggle. R5 says "no units switch, RR-0661 Q6, the report-units lock stays owed".
- The dash versus Not yet available change is in the pile (P1), and F18 locks the dash with T2.
- No new component kind. F9 uses only existing briefs, and BRIEF_IDS stays unchanged.
- F19 and P3 drop the lot-view fallback line (not built here), which narrows the card.
- RR-0706 is quoted verbatim in the MORNING-DECISIONS.md reading (lines 3638 to 3641). R1 to R7 apply it to About this lot lengths only, and P2 holds the search map len1 question back.

6. PASS: src/tests/surfaces/report-shell-fields.logic.test.ts is on the Files line at card line 38, which has 137 comma-separated entries. These are also on the line:
- admin-report-preview-live.logic.test.ts, format.ts, project.ts and report-record.logic.test.ts.
- web_landing.sample.json and report-page.json.
- All 32 report-page goldens and all 5 props/page_*.mobile.json files.
- The decl, catalogue-fields and Spec 135 files.
Paths named in folds but not on the line are only read, imported or run, not edited:
- report-page-capture.ts, increment5-fitted-walls.logic.test.ts, reportPage.behaviour.test.tsx, geometry.ts (imported only) and MCBYLAWS-QUEUE.md (cited only).
- states.json is conditional under F11, which says to add it to the Files line before commit if capture moves it.
No path is missing.

7. PASS:
- Record count: F1 gives 11, minus 1 (footprint_max_m2), plus 8 named fields = 18, then plus front_rear_wall_width_m = 19. I counted the eight names and the title at src/tests/report-record.logic.test.ts:111 says "eleven of them" (and :114 is `toBe(11)`).
- Factor: scripts/seeds/logic_variables.json:8213 has 3.28084, pinned min equal to max.
- About this lot: 7.61 × 3.28084 = 24.97, so "25.0 ft (7.61 m)". 33.57 × 3.28084 = 110.14, so "110.1 ft (33.57 m)".
- Landing fills: 10 × 3.28084 = 32.81, so "32.8 ft (10.00 m)". 28.4 × 3.28084 = 93.18, so "93.2 ft (28.40 m)".
- F4 strings: 52.5, 17.2, 18.2, 43.3, 14.3 and 25.4 are correct. 19.1 for 5.81 m is correct. 76.626 m² gives 825 sq ft.
- Counts: F2's 32 goldens are 8 states × 4 targets. F14's six fitted fields and F1's eight fitted fields are consistent.

8. PASS, thin margin. R6 puts part 1 at about 68,000-73,000 and the total at about 123,000-133,000 against the 160,000 limit, but it counts only the shell-fields file as new. These are not in that figure:
- F6 G25f loop: about 3-4k.
- F5 T4 rewrites, F4 T2/T6 expected lists and second case, T10, T0 examples: about 3-4k together.
- F2 and F3 landing response_fixture and fill edits, and the R5 and F16 notes: about 2k.
My estimate is part 1 at about 72,000-79,000 and part 2 at about 56,000-61,000. That is two parts, each under 80,000, but part 1 could reach the limit. I recommend naming a hard size check in the plan: measure the non-exempt diff of commits 0 to 1 before review. If it is over 80,000, move the landing sample or Spec 135/136 text to commit 2 and hand back. Total is still well under 160,000.

Tidy points (not blocking):
- Section 9 (card line 410) still says "the 136 paths". R6 and section 12 say 137. The fold stands, but the lane may stop on the mismatch.
- v2 line 424 (section 10 decision 1) still calls len2 "the existing len2 the operator ruled", and lines 80 and 200 still mention len2. R2 and R7 retire len2 but replace only decision 4, so these stay as history.
- FINDINGS-PLAN.md says "0 pile", but section 13 has four pile items (P1 to P4). Re-word it.
- regression#3's triage phrase is the compared-floor phrase. The o1 homes assertion it is about is in the same F5 list.
- F5 cites :308-309 for G25 where v2 said :306-310. The lane should check the line numbers.
- F4 gives the o2.above.footprint string with a dot, '825 sq ft · 77 m²', and the o2.row.footprint string with brackets, '825 sq ft (77 m²)'. This is correct for two different rules, but T6 should be written carefully.
Verdict: PASS
Plan: task-491 sha256:db878eec9f18
