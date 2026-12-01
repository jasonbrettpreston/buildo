# Fold check: task-486 plan, round 1 folds

Checked by: Ledger-Fold-F2
Verdict: PASS

This is a re-check of the card as it now stands at board tip. I read the card top to bottom, the TRIAGE-PLAN.md, the FOLDS.md and QUESTIONS.md, the RR-0662 decision file, and MORNING-DECISIONS.md under both RR-0662 and RR-0663.

Item 1. PASS. I took every distinct folded:"..." phrase in TRIAGE-PLAN.md and searched the Implementation Plan (line 57 to the PLAN:END marker) for each as an exact, case-sensitive fixed string. None is missing. The loop printed no MISSING line. The old sentences were left in place, so the phrases stay literal.

Item 2. PASS. Folds 1 to 48 are all still on the card with the same meaning. Nothing was dropped, softened or changed. The stale parts of folds 1, 20 and 24 and of round-1 Q1 (E1 waits, STATUS: blocked) are named void by READ FIRST item 5. That is a declaration over left-in-place text, not an edit to the folds. I checked that the declaration names those places explicitly.

Item 3. PASS. The Description Files line (line 33) and the plan Files line (line 501) are identical, with 164 paths.
- scripts/analysis/rule-lists.json and docs/reports/generated/rule-lists-by-kind.md are now on both lines. That was the required fix, and it is done.
- Every fold 9 add is present: the row-count tests, web-landing test and sample, report-lot-size-rule, factories.ts, 69a register, the props files, both panel records and prereg-MF-108-1.json.
- The two deliberate omissions are correctly absent: docs/reports/storage-gates/MB-27L2-G-STOR.json and docs/reports/decisions/2026-12-01-task-486.json.
- The two removals are correctly absent: docs/reports/panels/task-486.json and src/lib/report-projection/read-stored.ts.

Item 4. PASS. The RR-0662 block still matches his verbatim words: the rule-list row approved (route A), Option 1 views Not yet available as a temporary state, side elevation values only, and the seven worked examples approved. It still says the size sheet question was not answered. READ FIRST items 6 and 7 now declare that superseded by RR-0663 and say all five questions are answered. RR-0654 decisions 1 and 2 are quoted verbatim at the RULES QUOTED section, and fold 4 closes the parapet with M-459 and RR-0654 item 2. I found no sentence that claims more than his words support.

RR-0663 is stated truthfully, with two non-blocking notes:
- His full text is "Absolutely  - approved Recommendation: the fitted house (UNVERIFIED). It matches the Max build figure and the drawings beside it; the by-law limits stay available in See details." The card quotes it up to "the fitted house" and presents that as verbatim, with no ellipsis. The meaning is unchanged. The "by-law limits stay in See details" part is in the recommendation he approved.
- The four rows the card names (Storeys, Footprint, Depth, Height) match the question put to him.
- RR-0663 has no backlog/decisions file yet and is not in the card's front-matter decision references. The decision record from the card itself is MORNING-DECISIONS.md, which is cited. Add the dated note and the reference after launch, as the orchestrator's own reading says.

Item 5. PASS. integration#1 and regression#6 read ruling:RR-0662 in TRIAGE-PLAN.md (lines 115 and 116). The plan states the order in two places. The RR-0662 block states it. READ FIRST "Commit 0, in this order" also states it. Commit 0 does the id claims, the queue rows, the rule-list row with its generated page, the Spec 69a row and the Spec 78 note, then stops at the boundary. The orchestrator then puts the G-STOR and decisions records on the Files line, and E1 re-binds only table_version in the same commit.

Item 6. PASS. A builder reading top to bottom meets READ FIRST before any old text. Its void list covers each of my previous contradictions 6a to 6h:
- 1: R2 and the layer2 source kind, including the "decision Q4" field-table mentions.
- 2: the rear refuse, its audit count, test case and the round9 claim.
- 3: the parapet Q1 and its switchable alternative. This also covers the stale mentions at the plan's opening findings, the by-law text facts, and the risk line.
- 4: "claim MF-105".
- 5: E1 waits, blocked, and STATUS: blocked, including folds 1, 20 and 24, the OPEN ITEM, the orchestrator note and round-1 Q1.
- 6: the by-law-capacity relabel. The Description sentence was also rewritten, and the remaining mentions (line 324 and original Q3 at line 524) are void by name.
- 7: the old Q1 to Q5 numbering, which also covers "Answer Q1-Q5" in the operator steps.
- The Commit 0 order is given and overrides the old Commit 0 bullet list.

The list is exact and complete as far as I can tell. The card says plainly that "this list and they win". Leaving the old sentences in place is acceptable, because each is declared void by name. One small non-blocking remark: READ FIRST does not name the decision-log commit (fold 33) in the Commit 0 order. Fold 33 covers it.

Item 7. PASS. Fold 10 and READ FIRST item 4 give MB-113 for the engine row and MF-108 for the surface row, claimed by mkdir, with the MF claim after tasks 476 and 484. The Files line carries panels/MB-113.json, panels/MF-108.json, prereg-MB-113-1.json and prereg-MF-108-1.json. The old "claim MF-105" is declared void.

Plan: task-486 sha256:31ed9d98fa5b
