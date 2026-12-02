Checked by: Wren-Check-K5
Verdict: PASS

1. Folded phrases: PASS. I grepped all 51 TRIAGE-PLAN.md phrases literally against the task file. 48 folded phrases are present. The 3 pile phrases (integration#3, integration#4, reality-check#10) are not in the plan, which is correct because pile means no plan change. Each fold does what the grounder's reason asks:
 - F1 (a) to (d) closes at BUILT, never DONE, acceptance unticked, status line "next: the 100-lot timing run", owner the orchestrator, with the operator's read-only database GO. It relabels Q1 to Q3 as orchestrator decisions and separates the operator's own words (ONE-4 a, :738) from the card's plan text.
 - F2 fixes the W2 bound at declaredRuns = 5 and forbids moving it. It makes W4 exact, gives W3 the parent total of 82, and moves G2 to GUARDS.
 - F3 adds the sha of dump-split.cjs, the generator and the parent sha to each .out file, and copies the script and generator into the lane record folder. It also covers the non-winning candidates, the owner-input variants, order independence and the 69-case coverage sentence.
 - F4 covers the closure-only caches, the S1 helper reading the same ids in order, the reverse-order guard and S2 out.
 - F5 and F6 carry the launch order and the corrections.

2. Contradictions. Each text a fold names as void is really present and is named in the top block, which says it overrides the READ FIRST block and the body:
 - READ FIRST bullet 2 "Q1 YES the lane closes at BUILT ..." is named in F1.
 - The READ FIRST commit 0 tail ("writes its queue edits as dated notes ... expects a text merge") is named in F5. The head of that bullet, "made by the LANE in its own worktree", agrees with F5 (3).
 - Section 8 step 0 header "(orchestrator ...)" and "Bump Next free id at :27" are named in F5. F5 (3) sets "Next free id: MB-115".
 - "25 lots × 3 add-on types" and "the script lives outside the repo" are named in F3.
 - The W2 "tightens the bound" sentence and the W3 and W4 count wording are named in F2.
 - G2 in the red list and its "red on the parent only because the helper does not exist" sentence are named in F2.
 - "S2 ... small and optional" is named in F4.
 - "none shared" and the three wrong cites are named in F6.
 - "Land after task-486's commit 0 is on the board" is named in F5.

 A builder reading top to bottom meets the fold block first and its explicit override rule, so none of the void text can be followed by mistake. Stale lines that are not named as void, all minor and none needing a fix:
 - Section 8 step 0 sub-bullets still say "Claim MB-114, round-loop1-87 and the next prereg round with mkdir ... round-228 (UNVERIFIED)" and "Add the MB-114 row after MB-111". The ids are already claimed per READ FIRST, and F5 (3) says "after the MB-113 row", so the override covers this.
 - Step 0 "Set task-82 to RUNNING" does not say who does it. F5 (3) says the lane makes commit 0, and the Files line is re-issued by the orchestrator.
 - Step 1 still says the "prereg-MB-27-52 shape" and lists the prereg fields without increment. F5 (4) and the F5 phrase "prereg-MB-113-4.json shape ... string field increment" override it, and the difference is additive.
 - Section 10 "No ruling, no database GO" holds for the lane. The GO needed for the timing run belongs to the owed step, per the top block and F1.
 - DONE appears only in the DoD template line #7, in a reference to TASK-62 being DONE, and in F1's "never DONE". No place says DONE or ticks acceptance.
 - The lane touches no database: section 5 says "no database", section 10 says the timing is "not in this lane", and the measure is on synthetic pools. The only database mention is the owed timing step, which is not the lane's.

3. Files line: PASS. The plan says "NOT LAUNCHED before step (1) of F5 is done (lane mcreport486 on the board)". READ FIRST says "the lane is not launched before that". F5 (2) has the orchestrator re-issue the Files line with round-87.json only after mcreport486 has merged with the rule-list row (f5dab2670). Nothing tells the lane to add a rule-list row itself. The only rule-list mentions are the OWED bullet and F5 (1), and both assign the row to lane mcreport486.

4. Outcome block: PASS. It reads "48 folded, 0 task, 0 ruling, 0 wontfix, 3 pile". TRIAGE-PLAN.md has 51 lines: 48 folded and 3 pile, so the counts match. The grounder has 51 CONFIRMED ids (a 52nd grep hit is a REJECTED line that contains the word). Of those, 30 are MED or higher. The outcome block has exactly 30 lines, and every MED or higher id appears with the correct severity and "folded". The 21 LOW and NIT ids have no line, which is allowed.

5. Commit order and session split: PASS.
 - Commit 0 is made by the lane with MB-114 after the MB-113 row and line 27 at "Next free id: MB-115", with no conflict.
 - The prereg is written alone with the task file, in the prereg-MB-113-4 shape with round 228 and increment "1".
 - The build commit holds rows.js, split.js, the test file, round-87.json (increment 1, regenerated after the last board merge, with both dump sides re-run), panels/MB-114.json and the outputs.
 - The closing commit is records only, status BUILT, with the build sha, the equal dump shas, the counts and the F1 (d) before/after synthetic timing. The 100-lot timing run stays owed and the acceptance stays unticked.
 - The plan has no separate two-session split of builder work. The only session wording is F3 (f), which keeps each dump side to one session, and that is coherent.

Plan: task-82 sha256:4a63ec7ae482
