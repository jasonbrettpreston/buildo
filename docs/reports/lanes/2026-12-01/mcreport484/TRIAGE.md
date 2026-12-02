# TRIAGE (task-484, lane mcreport484, review round 3)

One outcome line per CONFIRMED id of GROUNDER.md (grounder Birch-Rule-K3); the outcome words and reasons are the grounder's (grounder-r3/OUTCOMES.md). The fix is test-only (f4f5949ab), so no round 4 (test-only skip, STATION.pass of the fix commit). The round 2 triage is kept at ~/Buildo-scratch/lanes-20261201/mcreport484/grounder-r2/TRIAGE.md.

out-code-review-p1#3 wontfix:"stale first blocker in the MF-106 panel record; no gate or user reads it, and a panel edit would force a round 4"
out-code-review-p1#4 wontfix:"MF-106 queue Status line understates progress; the closing commit restates it at the BUILT flip"
out-code-review-p3#3 wontfix:"note order inside a Spec 135 FE-39 row is read by no gate and each note carries its date (rounds 1 and 2 reason holds)"
out-code-review-p5#2 wontfix:"a tracked lot whose list read failed shows an unselected heart only after a Track press on an already saved lot with the list down; rare, non-test edit would force a round 4"
out-code-review-p6#5 wontfix:"cloneOf runs twice in a capture script; a pure find that cannot diverge (rounds 1 and 2 reason holds)"
out-code-review-p7#7 wontfix:"pickRowOption comment says pure while favouritePick logs; comment-only, a non-test edit would force a round 4 (round 2 reason holds)"
out-code-review-p6#1 task:task-489
out-code-review-p8#2 fixed:f4f5949abdae0803db5a2f4b46778b0ab97430fc src/tests/surfaces/report-favourite.logic.test.ts
