# Fold check: task-498 plan review, round 1
Checked by: Birch-Check-K3
Verdict: PASS

Read at board head 07c57065b (Read tool and plain grep only): the card (Description, Acceptance, Files line, PLAN-498-v2 with its Plan review round 1 block, the notes), GROUNDER-PLAN.md, TRIAGE-PLAN.md, decision-345 (RR-0762), decision-346 (RR-0763), task-509's card. The first read was at dd74952c8, where this check gave FAIL on two findings. This is the re-check after the planner's 13 replacements.
Count checked: 63 of 63. GROUNDER-PLAN.md holds 62 CONFIRMED lines and 1 CONFLICT line (integration#1), plus 28 REJECTED. TRIAGE-PLAN.md holds 63 outcome lines: 58 folded and 5 ruling, with 0 task, 0 wontfix and 0 pile. The id sets are identical, with none missing, none doubled and none extra.

Checks 1 to 4 per id:
- Check 1 passes for all 63 ids.
- Check 2 passes. All 58 folded:"..." quotes are still in the card text verbatim. The replacements touched no quoted passage. Zero quotes are missing, and the plan-protocol#3 quote now matches the Q1 text.
- Check 3 passes for all 58 folded ids, including the two earlier failures:
  - plan-compliance-agents-s5-1to3#3 and its same-change ids (s7#4, inc-1#2, ms-1#1) are now carried.
    - Q1 names task-414 and the RR-0752 join, RR-0704 items 4 to 6 and RR-0544, and says a yes was an explicit reversal.
    - Q11 now has a "What moves to task-509" bullet naming task-414's narrowed round 2 with the RR-0752 join reversed, RR-0704 items 4 to 6 (phone suite, Spec 135 short notes, CLAUDE.md sentence), RR-0544, and the nine recorded findings.
  - plan-compliance-plan-protocol#3 is now carried. Q1, Q6, Q7, Q8, Q9, Q10 and Q11 each hold their own "Record search:" sentence naming the decisions-file search and what it found. Q8's points to its own call line in C4 and the Description. The triage quote "Record search: the decisions-file header search found RR-0762 at MD:3968, with its Ruled line at MD:3971" is in Q1.
  - The other folded ids are unchanged from my first read, where I found the text around each quote makes the change the verdict asks for.
- Check 4 passes, unchanged.
  - The four RR-0763 rulings (s5#1, s7#3, ms-1#3, reality-check#2) are size verdicts, and the card carries four review parts with a hard stop above about 320,000.
  - integration#1 is settled by RR-0762 D2 wide. The card carries the wide push check.
  - The other consequences of RR-0762 and RR-0763 are all on the card.
- Check 5: there are no task:, wontfix: or pile: outcomes, so it does not apply.

Whole-card checks:
- Check 6 passes. No REJECTED verdict changed scope.
- Check 7 passes. The Files line covers every file the plan edits. The two new files, backlog-fold.mjs and its test, are on it.
- Check 8 passes. Everything moved to the successor card is named on task-509, including the nine finding ids. Nothing was dropped.
- Check 9 passes. The earlier gap, the plan promising a clean status after an abort without saying how, is closed.
  - C4 now has the fold read `git status --porcelain --untracked-files=all` after each writer, record every untracked path that appeared, and after `git merge --abort` remove only those recorded paths file by file (no git clean). A path it cannot remove is printed and the command exits 1.
  - F20b creates a new untracked output and then fails a check. F22 does the same under SIGINT and SIGTERM. Both expect no untracked path left, `--untracked-files=all` status empty, and HEAD unchanged.
  - The grounder's re-read note, points (1) and (2), now agrees with the plan.
  - C1's lensCountErrors takes already filtered files, and the close call site keeps its :696 plan-evidence filter.
- Wording points settled:
  - Section 0 and trap 6 both say two new files (backlog-fold.mjs and its test).
  - The Description and Q11 say the orchestrator created task-509 on 2026-12-04. It exists, with labels LANE-RECORDS and tooling, dependency TASK-498, and ordinal 891.
- The round block is posted again as "Plan review round 1: 58 folded, 0 task, 5 ruling, 0 wontfix, 0 pile; grounder ...; triage ...". It matches the triage counts.
  - It is followed by 37 id/severity/outcome lines. That is the 36 HIGH or MED CONFIRMED ids plus integration#1, the CONFLICT, listed as HIGH. No HIGH or MED id is missing. (My first read said 35, which was a miscount.)
- GROUNDER-PLAN.md is unchanged except its last line, which now reads the new Plan sha256:37671f3b50e1.

Defects: none.

Plan: task-498 sha256:37671f3b50e1
