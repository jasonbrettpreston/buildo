# Fold check: task-497 plan review, round 1 (second check)
Checked by: Cedar-Check-F2
Lane: mcreport497

1. PASS: The card is committed (board commit a42e558a4 is now the tip). The ids of TRIAGE-PLAN.md still equal the 51 CONFIRMED ids of GROUNDER-PLAN.md. `git diff 2e496ebab HEAD` on TRIAGE-PLAN.md is empty, so it is unchanged. All 22 search phrases still occur in the card, including the three involved in the first-check corrections.

2. PASS: Carried forward. The sections of the plan are untouched, so the first check's read of F1 to F23 against the grounder's verdicts and fix items 1 to 12 stands.

3. PASS: Sections 12 and 13 equal FOLDS.txt. The only difference is the "## 13." heading against the PILE marker. The b4dbbe425..a42e558a4 diff does not touch them.

4. PASS: The three corrections from the first check stand in the card as I wrote them (F17, F21, and question 4 in section 13). The Replace targets are unchanged.

5. PASS: Carried forward. The RR cites are unchanged.

6. PASS: Carried forward. The diff changes no code cite.

7. PASS: Carried forward. No scope is added, no guard or test is eased, and no REJECTED finding is folded.

8. PASS: Carried forward from the second check. The PILE item 4 wording is now consistent with F11. The stale-U6 note and the other tidy points are listed below.

9. PASS: I read `git diff b4dbbe425 a42e558a4 -- backlog/tasks`.
- The card hunks are two. One is the front matter, where updated_date goes to 18:25 and a `references:` list of five files is added: GROUNDER-PLAN, TRIAGE-PLAN and the three seat files.
- The other is one hunk of 37 added lines after section 13's last line, "No other item only the operator can settle.", and before `<!-- SECTION:PLAN:END -->`.
- The only removed line in the whole diff is the old updated_date. Sections 1 to 13 of the plan and everything before them are untouched.
- The block has one header line and 35 outcome lines, 36 in all. The header is "Plan review round 1: 51 folded, 0 task, 0 ruling, 0 wontfix, 0 pile", with the grounder and triage paths.
- All 35 outcome lines are the HIGH and MED ids. I compared them to the grounder's 35 CONFIRMED HIGH and MED verdict lines, and the ids and severities match exactly. There are 5 HIGH: reality-check#1 and #2, integration#1, #2 and #3. The other 30 are MED.
- plan-compliance-mobile-90#1 reads MED, matching the grounder's ruling. Its "Clone reach, a named" duplicates (mobile-99-p1#2, ms-1#2, surface-136#2) also read MED.
- Each outcome line's search-phrase prefix is a prefix of that id's phrase in TRIAGE-PLAN.md. No id is mismatched, and all 35 are in the 51 triage ids.
- The 16 LOW and NIT ids have no outcome line in the block. Only the header counts them in "51 folded". I do not treat that as a fail, since the block carries HIGH and MED only.
- I did not recompute the plan hash. Plan: task-497 sha256:fc2e7b625995 is as the coordinator gave it.

RESULT: PASS

Tidy points for the launch brief (not fails):
- The card's U6 line and the "Tool refusal ... no Files: line" line are stale. The card has a Files line (124 paths), so the lane can run `rule-lists.mjs resolve` at once.
- report-schema.mjs also writes docs/reference/maxbld-report-v2.sample.json (header lines 17-20). F2 and F15 list three docs/reference paths. The orchestrator should treat sample.json as a seventh conditional path.
- The orchestrator adds the six conditional paths of F15 before launch, or the lane stops and hands back. The admin test and mobile/__tests__/reportPage.behaviour.test.tsx are the likeliest.
- Section 4's heading "red at the parent = the lane tip", Known traps 2 and 11, and section 11's "sets the card's Files line to section 10" are unfolded wording beside F15 and F1. The lane should follow the fold text.
- F9's "Left" reason for p1#4 turns false if the admin test joins the Files line. The p1#5 row covers it.
- The length-rule successor in F9 has no card id. The orchestrator may queue one.
- F12's Q1 "no" row does not list the F16 T6 (d) loop. F12 marks its consequences as derived.
- At launch the lane re-reads every line cite at the board tip after the task-494 fold.
- The lane claims round-236, or the next free round at launch. round-233 to round-235 are task-494's.

Verdict: PASS

Plan: task-497 sha256:fc2e7b625995
