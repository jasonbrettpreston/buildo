# Fold check: task-497 plan review, round 1 (second check)
Checked by: Cedar-Check-F2
Lane: mcreport497

1. PASS: The card is committed at board commit b4dbbe425, "task-497 plan v3, three fold corrections after the first fold check". `git diff HEAD` on the card is empty, and 2e496ebab is an ancestor.
- `git diff 2e496ebab b4dbbe425` on TRIAGE-PLAN.md is empty, so it is unchanged from the first check. It still has 51 lines, its ids equal the 51 CONFIRMED ids of GROUNDER-PLAN.md, and the "Answers" lines of the folds still name the same 51 ids once each.
- The `f5a7a2246..b4dbbe425` stat shows the card (4 insertions, 4 deletions) plus TRIAGE-PLAN.md. TRIAGE-PLAN.md appears only because it first landed after f5a7a2246.
- All 22 triage search phrases still occur in the card. The three involved phrases are present: "a node five or six lines of about 165" (twice), "so the sole-prereg exemption holds" (twice), and the question 4 text.

2. PASS: Carried forward. The card diff f5a7a2246..b4dbbe425 changes exactly four lines.
- updated_date goes to 18:15.
- The F17 line changes.
- The F21 line changes.
- Question 4 changes in section 13.
- Nothing else is touched, so the first check's read of F1 to F23 against the grounder's verdicts and fix items 1 to 12 stands. F17 still answers reality-check#7, and F21 still answers integration#10.

3. PASS: Lines 659 to 745 of the card (F1 to F23) equal the F1 to F23 lines of FOLDS.txt. Section 13 (the four questions plus "No other item only the operator can settle.") equals the PILE block. The only differences are the "## 13." heading against the "PILE" marker and the PLAN:END comment.

4. PASS: The two first-check defects are fixed, and the diff touches nothing else.
- F21 now reads "the task-491 fold F7 message rule of section 5 (Message rule (F7)) is for commit 1". This is the sentence I gave, and it stands once in the card.
- F17's replacement now reads: "about 21,800 (21,800 is the low end: 132 nodes × 165; at 190 the nodes cost about 25,100, and the total with F10 and F16 would then be about 78,000 to 82,000, which can pass the 80,000 stop)". The two totals "73,000 to 77,000" and "75,000 to 79,000" are unchanged.
- All 31 Replace targets still stand word for word in plan v1, since no Replace text moved. The F17 Replace targets are the same two table rows.

5. PASS: Carried forward. The diff touches no RR cite, so the first check's reading of RR-0652 (f), RR-0704 item 5, RR-0705, RR-0706, RR-0632, RR-0713 and RR-0703 against MORNING-DECISIONS.md stands. No fold decides Q1 to Q4. Question 4 is reworded only to match F11's code fact. Every fold still names the sentences it replaces.

6. PASS: Carried forward. The diff touches none of the 27 file:line facts. The changed lines hold no new code cites.

7. PASS: Carried forward. The three corrections add no scope and ease no guard or test. They add a size caveat, a disambiguating phrase, and a corrected question wording.

8. PASS: PILE item 4 and section 13 item 4 now ask whether the Option 4 to 7 trees "show both faces, filled with illustrative text, because they clone Option 1 (capture throws if a part is left pending)". This agrees with F11 and with F12's Open question 4. The remaining items are tidy only and are listed below.

Verdict: PASS

Tidy points for the launch brief (not fails):
- The card's U6 line and the "Tool refusal ... no Files: line" line are stale. The card now has a Files line (124 paths), so the lane can run `rule-lists.mjs resolve` at once.
- report-schema.mjs also writes docs/reference/maxbld-report-v2.sample.json (header lines 17-20). F2 and F15 list three docs/reference paths. The orchestrator should treat sample.json as a seventh conditional path, since an unlisted rewrite is refused.
- The orchestrator adds the six conditional paths of F15 before launch, or the lane stops and hands back. The admin test and mobile/__tests__/reportPage.behaviour.test.tsx are the likeliest.
- Section 4's heading "red at the parent = the lane tip", Known traps 2 and 11, and section 11's "sets the card's Files line to section 10" are unfolded wording beside F15 and F1. They read loosely, so the lane should follow the fold text.
- F9's "Left" reason for p1#4 ("a test this card does not otherwise change") turns false if the admin test joins the Files line. The p1#5 row covers that case.
- The length-rule successor in F9 has no card id. The orchestrator may queue one.
- F12's Q1 "no" row does not list the F16 T6 (d) loop, which also drops its o2.side.wall_storeys twin. F12 marks its consequences as derived.
- At launch the lane re-reads every line cite at the board tip after the task-494 fold: the catalogue :221, :228, :275 and :348, the decl, and the generated files.
- The lane claims round-236, or the next free round at launch. round-233 to round-235 are task-494's.

RESULT: PASS