# Fold check: task-142 plan review, round 1
Checked by: Cedar-Check-F3
Lane: mcdb142

1. PASS: TRIAGE-PLAN.md lines 1-9 carry one folded line for each of the 9 CONFIRMED ids. Each quote is present word for word in card section 13 (F1 to F9). TRIAGE-PLAN.md is unchanged.
2. PASS: F1 to F9 say what the CONFIRMED verdicts asked, no less and no more. The RR-0734 quote is whole in section 1 (line 109), the C1 trailer (line 149) and the section 9 note (line 206), and F7 names sections 4 and 9 and the card. The only cut quote left is the earlier dated note of 2026-12-03, which is kept as written. The old texts in section 8 steps 6 and 10, section 3's heading and the RR-0690 wording are each replaced by name in F4, F5, F6, F8 and F9.
3. PASS: The facts are unchanged. 08_agents.md:533, MCBYLAWS-QUEUE.md:245, check-lane-close.mjs:29, staleness-disposition.json:398-400, catalogue.js:75-84 and MORNING-DECISIONS.md:3804 each read as the folds state them. I did not re-read c1.zsh:28 or c1.zsh:19.
4. PASS: TRIAGE-PLAN.md lines 10-13 carry ruling:RR-0743 for the four CONFLICT ids. MORNING-DECISIONS.md:3851 reads "yes task 142". F10 and acceptance #4 say no more than he ruled. decision-342 exists and quotes him exactly.
5. PASS: Acceptance #1 to #3 cite 08_agents.md:533 (twice) and MCBYLAWS-QUEUE.md:245, and each quoted sentence is on its cited line. Acceptance #4 quotes McSTORAGE-RULINGS.md:75.
6. PASS: Apart from the posted block and References, the card text is unchanged from the corrected version. No REJECTED finding was folded and nothing unasked was added.
7. PASS: The "Known traps: Spec 137 §7.6 sha256:dd765dcdab10" line (card line 104) and the "## 7. Known traps" block are unchanged. Plan sections 2 to 12 and folds F1 to F10 are byte-unchanged since commit 9dc896445.
- Re-read at board commit 2203a840e: Commit 2203a840e changes only the card, and git status shows the card clean. Against 9dc896445 the card differs only by updated_date, the five References (GROUNDER-PLAN.md, TRIAGE-PLAN.md and the three seat files) and the posted block. The block header reads "9 folded, 0 task, 4 ruling, 0 wontfix, 0 pile", which matches TRIAGE-PLAN.md. It lists nine id lines: the four ruling ids (HIGH, RR-0743) and five MED folded ids. check-lane-close.mjs:185-187 reads "the severities the plan folds ... a plan severity outside it is recorded (pile, wontfix, task, ruling), as LOW and NIT are" and sets PLAN_FOLD = ['CRITICAL', 'HIGH', 'MED']. So the block holds exactly the HIGH and MED outcomes, as the tool intends. The four LOW folded ids (step-132#5, integration#7, reality-check#2 and #5) are folded in F1, F3, F5 and F8 and have outcome lines in TRIAGE-PLAN.md (lines 1, 3, 5 and 8). My earlier point about the block is withdrawn, and the card text is now committed.

Verdict: PASS

Plan: task-142 sha256:7e735e45d923
