# Fold check: task-494 plan review, round 1 (fourth check)
Checked by: Maple-Check-D3
Lane: mcengine494

1. PASS: I read the card at board commit 48fefe5ed (`git log --oneline -1` shows "task-494 plan v5, one cite corrected in the size fold"). `git diff HEAD` on the card is empty.
- TRIAGE-PLAN.md has 59 lines. A sorted diff of its ids against the 59 CONFIRMED ids in GROUNDER-PLAN.md was empty. There is no duplicate id and no extra id.
- It holds 19 distinct search phrases. Each occurs in the card, once, except "Q6 is no longer open", which occurs 3 times.
- The two changed phrases ("A no to PILE 1 flips it" and "Where the size numbers come from: ceiling two parts") are still in the card and the triage.

2. PASS: Carried forward. Read at 4bd33e77a, in full for the 6 grounder-HIGH ids and for 20 others. A diff of the card between 4bd33e77a and 48fefe5ed changes exactly two lines. One is updated_date in the front matter. The other is the F19 line, which is the F19 text that FOLDS.txt now holds. The 6 HIGH ids and 20 others were read against F1 through F21. F19 still answers p1#8, p3#7, inc-1#6 and plan-protocol#8.

3. PASS: Section 18 equals FOLDS.txt. `diff` of the F1 to F21 lines was empty (21 folds). Section 19 holds the 7 items, identical to the PILE lines in FOLDS.txt, and the Q2/Q3/Q6 closing line matches. No fold decides a section 19 item. The no-paths from the third check are unchanged, since the diff shows only the F19 line moved. F1 names the §4 A0097 row and the test S1 key line. F3 says only the confidence word changes. F9 gives the PILE 1 and PILE 6 no-paths.

4. PASS: Carried forward at 4bd33e77a, and unchanged by the diff.
- F21's Replace targets, including the section 8 one at card line 462, are each found word for word in lines 1 to 646.
- Counts agree: switchboard 183, catalogue 140, stored rows 339, CORE_ROWS 385, W3b 1,870, +51 = 27 + 24, Files line 139 = 104 + 35.
- F10's W3a: scripts/seeds/bylaw/vocab.json design_options holds roof_form (2 options) and suite_height (2 options). One base run plus 4 gives 5.
- F1 and F14 agree on where the total shows: the summary line only.
- No ambiguous bare F-id in any fold body.

5. PASS: F19 now matches MORNING-DECISIONS.md.
- Held. "Ceiling two parts is ruled (RR-0690 decision 5, :3559-3560)": :3559 is the operator's "5. yes" and :3560 puts decision 5 as target about 100,000, ceiling two parts, no file over about 80,000.
- Held. The quote at :3564 is word for word: "Rather than using phase for the larger cards - maybe the approach is just to appropiratly size the tasks on the baord themselves - then it is easier to follow."
- Held. The no-phases reading is called the orchestrator's, with the file's own words at :3565, "Reading (mine, not a ruling)". F19 does not call no phases ruled.
- Held. "Decision 5 as put (:3560) said 'phases when over'" is in the file at :3560.
- Held. Item 31 (:3571) says the true room is about 80,000 characters of diff per part because the 120,000 bound includes the context, so "a validated measure, not a ruling" holds.
- Held. 160,000 is called derived from two parts of 80,000, not ruled, in F19, and F20 repeats it. The stop-and-report at commit D is unchanged. The lane STOPS over 160,000 and the operator decides.
- I searched all of section 18 and section 19 for "phase". Only F19 mentions it, and F19 no longer calls it ruled. No other fold or section 19 item calls no phases ruled.
- RR-0708's two checks are still whole in §4 and §5. No fold eases a guard or test (RR-0672).

6. PASS: Carried forward at 4bd33e77a. The Files line has 139 paths, written once, with no duplicates. The four fold additions are on it. Every path a fold edits or creates is on it, or is under docs/reports/lanes, which check-task-files.mjs always allows. rows.js is off the line, and F10 says it is not edited. The 4bd33e77a to 48fefe5ed diff changes no path.

7. PASS: Carried forward at 4bd33e77a. 22 file:line facts read, covering split.js:259, :229-231, :56-58, layer3-catalogue.json:140 and :228, core.ts:345, increment2-revisions:170, increment5-fitted:77-82, layer3-catalogue test :116, and the re-pin lines. Also vocab.json, rows.js:582 and the MORNING-DECISIONS.md lines. The only change since is the F19 text, which I read against :3559, :3560, :3564, :3565 and :3571.

Verdict: PASS

Tidy points for the lane:
- Card line 117, in the §1 list headed "Operator rulings", cites RR-0689 and RR-0691 for right-sized cards. The RR-0691 quote is the operator's own words, so it is accurate. But RR-0691's no-phases reading is the orchestrator's, as F19 now says. Consider moving that cite under "Repo rules" or adding "(operator's words)".
- Card lines 56 and 545 say "no phases" as plain plan statements. They are consistent with F19's wording and need no change.

Plan: task-494 sha256:579ca18b2a07
