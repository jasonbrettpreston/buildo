Grounder: Plan-Grounder-T5
Lane: mcadoptmotion
Checked by: Plan-Grounder-T5
Read: PLAN-563-v4.txt whole (836 lines); the card's plan section at board commit 53072a1b0, which equals v4 line for line (lines 1-835 and the last line) with the posted Plan review round block appended after it; the posted block: the line "Plan review round 1: 63 folded, 0 task, 0 ruling, 0 wontfix, 0 pile" with its grounder and triage references, and 20 finding lines (id, severity, folded). The block adds no plan text and changes no line number. Also read FOLD-RECORD.txt (63 lines) against v4, GROUNDER-PLAN.raw.txt (all 71 verdict quotes re-read at the head), and the RR-1306 edits.
Insert check: lines 569 and 570 are the report-page.ui.test.tsx and globals.css reader lines exactly as issued. Both readers are right: report-page.ui.test.tsx:727-730 reads the css as lines and landing-sample.css :104 and :105 stay adjacent when :79 goes, and globals.css:6 imports the whole file.
Fold quotes: each of the 63 quotes occurs on exactly one line of the plan text, has 20 or more characters, holds no double quote, backtick or asterisk, and is unique to its id. The posted block's lines repeat folded quotes, so the card now holds each quote on more than one line; the check is on the plan text above the block (lines 1-836), where each is on exactly one line.
Findings (v4 lines, unchanged by the posted block):
plan-compliance-inc-1#1 folded as ruled, F-23, line 220
plan-compliance-inc-1#2 folded as ruled, F-15, line 101
plan-compliance-inc-1#3 folded as ruled, F-16, line 647
plan-compliance-inc-1#4 REJECTED, no fold
plan-compliance-inc-1#5 folded as ruled, F-12 (amended by RR-1306), line 197
plan-compliance-mobile-90#1 REJECTED, no fold
plan-compliance-mobile-90#2 folded as ruled, F-17, line 704
plan-compliance-mobile-90#3 folded as ruled, F-14, F-1 and F-12, line 729
plan-compliance-mobile-90#4 folded as ruled, F-19, line 678
plan-compliance-mobile-90#5 folded as ruled, F-35, line 821
plan-compliance-mobile-90#6 REJECTED, no fold
plan-compliance-mobile-98#1 folded as ruled, F-1, line 116
plan-compliance-mobile-98#2 folded as ruled, F-12 (amended by RR-1306), line 197
plan-compliance-mobile-98#3 folded as ruled, F-2, line 37
plan-compliance-mobile-98#4 REJECTED, no fold
plan-compliance-mobile-99#1 folded as ruled, F-14, line 30
plan-compliance-mobile-99#2 folded as ruled, F-15, line 101
plan-compliance-mobile-99#3 folded as ruled, F-17, line 701
plan-compliance-ms-1#1 folded as ruled, F-37, line 636
plan-compliance-ms-1#2 folded as ruled, F-15, line 101
plan-compliance-ms-1#3 folded as ruled, F-24, line 17
plan-compliance-ms-1#4 folded as ruled, F-17, line 702
plan-compliance-ms-1#5 folded as ruled, F-17, line 704
plan-compliance-ms-1#6 folded as ruled, F-18, line 699
plan-compliance-plan-protocol#1 folded as ruled, F-20, line 667
plan-compliance-plan-protocol#2 folded as ruled, F-15, line 101
plan-compliance-plan-protocol#3 folded as ruled, F-20, line 503
plan-compliance-plan-protocol#4 folded as ruled, F-20, line 752
plan-compliance-surface-136#1 folded as ruled, F-1, line 116
plan-compliance-surface-136#2 folded as ruled, F-22, line 21
plan-compliance-surface-136#3 folded as ruled, F-22, line 637
plan-compliance-surface-136#4 folded as ruled, F-12 and F-13, line 198
plan-compliance-surface-136#5 folded as ruled, F-8, line 766
plan-compliance-surface-136#6 folded as ruled, F-23, line 220
plan-engineering-eng-all#1 folded as ruled, F-30, line 436
plan-engineering-eng-all#2 folded as ruled, F-21, line 664
plan-engineering-eng-all#3 folded as ruled, F-19, line 679
plan-engineering-eng-all#4 REJECTED, no fold
plan-error-paths#1 folded as ruled, F-12, line 192
plan-error-paths#2 REJECTED, no fold
plan-error-paths#3 folded as ruled, F-31, line 257
plan-error-paths#4 REJECTED, no fold
plan-ux#1 folded as ruled, F-1, line 116
plan-ux#2 folded as ruled, F-12 (amended by RR-1306), line 197
plan-ux#3 folded as ruled, F-13, line 198
plan-ux#4 folded as ruled, F-5 (amended by RR-1306), line 218
plan-ux#5 folded as ruled, F-18, line 699
integration#1 folded as ruled, F-5 (amended by RR-1306), line 218
integration#2 folded as ruled, F-2, line 147
integration#3 folded as ruled, F-3, line 146
integration#4 folded as ruled, F-8, line 168
integration#5 folded as ruled, F-25 and F-26, line 182
integration#6 folded as ruled, F-33, line 129
integration#7 folded as ruled, F-24, line 17
integration#8 folded as ruled, F-36, line 750
integration#9 folded as ruled, F-19, line 677
reality-check#1 folded as ruled, F-9, line 738
reality-check#2 folded as ruled, F-9, line 405
reality-check#3 folded as ruled, F-9 and F-38, line 739
reality-check#4 folded as ruled, F-32, line 409
reality-check#5 folded as ruled, F-12 (amended by RR-1306), line 197
reality-check#6 folded as ruled, F-10, line 240
reality-check#7 REJECTED, no fold
regression#1 folded as ruled, F-3, line 146
regression#2 folded as ruled, F-1, line 116
regression#3 folded as ruled, F-1 and F-2, line 147
regression#4 folded as ruled, F-8, line 168
regression#5 folded as ruled, F-27, line 414
regression#6 folded as ruled, F-6 and F-7, line 209
regression#7 folded as ruled, F-28, line 470
regression#8 folded as ruled, F-29, line 399
Count: 63 folded, 8 rejected, 71 in all. The posted block says 63 folded, 0 task, 0 ruling, 0 wontfix, 0 pile, which matches.
Other checks:
- PHONE_VIEW, reading (a): consistent. Lines 42, 174 and 364 add it in C3. Lines 174 and 343 say C2 adds none, and the old export at buildScene.ts:353 stays through C2. Lines 136, 200, 202, 401 and 408 only read it, and they read ENGINE_NUMBERS.PHONE_VIEW or run after C3.
- Commits C0 to C5 each typecheck on their face:
- C2 holds the return-member line, the thumb rewire, and loaderEngine, glowOf and MODEL_ROWS below END.
- C3 deletes the old region and adds ISO_VB, one-argument thumbSVG and PHONE_VIEW. buildFrame no longer imports them.
- C4 removes the dead defs svg and css rule together with their pins.
- RR-1306 amendments are carried everywhere. A grep for 1.4375, 1.44, 8725, never re-pinned, own timing, operator look item, pinned look and lsa-sage leaves only the intended lines. Those are prior values kept for undo (lines 52, 195, 217, 218, 221, 484) and the defs ruling.
- Size table: the figures are 204,000 expected / 322,000 high, stop 340,000, path C4 202k and C5 204k, decision point 322,000. The rows sum to about 203,000 and about 320,000, so the stated totals are rounded up by 1,000 to 2,000. This is inside "about".
- Form lines: intact.
- Known traps is at lines 3 and 771.
- Ids claimed: MF-151 is at line 801.
- Failure-path labels are at lines 760-766.
- Checklist A to F result lines are at lines 640-688, plus the Frontend Boundary Check line.
- Files line: 23 paths, landing-sample.css after LandingSampleAnimation.tsx.
- Readers of landing-sample.css: complete (lines 568-570 plus the web-landing.ui pins at :840-841).
Verdict: PASS
Plan: task-563 sha256:25ca37845fc0
