Checked by: Wagtail-Rule-P522
Findings:
- I read the card as it is now (the working-tree card with the Plan review round block placed by plan-prep post) and compared its plan section with the text checked at step 2a (planner-handback-v2b.txt, lines 12 to 372). Every line of that text is on the card. The only line not on the card is the hand-back's Title line, which is front matter.
- All 60 CONFIRMED findings of GROUNDER-PLAN.md are folded, with no CONFLICT ids. Each has a folded line in TRIAGE-PLAN.md (60 lines, sha256 f56219010f4167afb6e9f3cdd49f966ab37df37867704d9126ed77edf70b905d, which I confirmed by my own shasum). Every quote is on the card now (exact after whitespace squash, at least 20 characters, no backtick, asterisk or double quote). No finding is missing from the triage and none is extra. The card's Plan review round 1 block reads 60 folded, 0 task, 0 ruling, 0 wontfix, 0 pile.
- The step 2a rulings landed exactly:
- Q1: the -w -F launch grep with B9.21 added, and the six owed entries and the pending-id list named.
- Q3: yard_o2 true, yard_o1 false, and the o2.row.buildable_width value in the landing fixture.
- The Q2 sentence appended to the C1 landing line.
- No REJECTED finding was folded: no tablet md: layout, no note 1 built, no clone-fill removal, no FE-64 amendment for exception_note, no marker sent by the server, no gate on the front-yard note, no pending text for the floor-area note.
- After plan-prep post the card differs from the checked text only in front matter and in the appended Plan review round block.
- No cite of GROUNDER-PLAN.md moved at the board head (b26514de3). All 92 verdict lines were re-tested with parseVerdicts of the close check, using this reading of its rules. The quote must be on its cited line after whitespace squash, and the cited line may occur at most 3 times in its file. Result: 0 bad. The three seat sha256 values and the lens Ruled lines are unchanged. Only the last Plan line needs re-stamping.
- No question for the operator is open (RR-0839).
- UNVERIFIED: nothing was run (no test, generator, capture or migration). The E-GAP and TG4 figures are re-derived at launch. The cites carried from v1 in the plan are pointers, re-derived by grep at launch. I did not run the gate's own grounderErrors or plan-gate functions end to end. My re-test is the print-only reading of their rules above.
Verdict: PASS
Plan: task-522 sha256:977e41bec06b
