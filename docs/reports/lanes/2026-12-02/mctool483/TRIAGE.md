# TRIAGE mctool483 (task-483), review round 1 (grounder Heron-Rule-V2; outcomes from its OUTCOMES.md): 7 findings, 6 CONFIRMED (MED 1, LOW 4, NIT 1), 1 REJECTED (#2). 3 fixed in 9d4ba2803, 0 task, 0 ruling, 3 wontfix, 0 pile.
out-code-review-p1#1 fixed:9d4ba2803 scripts/hooks/check-lane-close.mjs
out-code-review-p1#3 fixed:9d4ba2803 scripts/hooks/check-lane-close.mjs
out-code-review-p1#4 wontfix:"diagnostic path only for a card renamed since the board, the refusal still fires and fails closed, and the close arm has the same pre-existing form"
out-code-review-p1#5 wontfix:"the refusal is correct and only the wording is narrow for a lane whose only covered change is its own card"
out-code-review-p1#6 wontfix:"the line still fails closed and names the git command to re-run, so the status number is a diagnostic detail"
out-code-review-p1#7 fixed:9d4ba2803 src/tests/backlog/check-lane-close.logic.test.ts
