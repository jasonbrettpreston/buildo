# TRIAGE (task-484, lane mcreport484, review round 2)

One outcome line per CONFIRMED id of GROUNDER.md (grounder Alder-Rule-J7); the outcome words and reasons are the grounder's (grounder-r2/OUTCOMES.md). out-code-review-p3#2 is fixed now instead of on the follow-up card (the orchestrator's word, session 15: round 3 is required anyway). The round 1 triage is kept at ~/Buildo-scratch/lanes-20261201/mcreport484/grounder-r1/TRIAGE.md.

out-code-review-p2#2 wontfix:"stale line pointers (:1120, 126:1150) for a phrase now at 126 line 1154; no gate reads them and a Spec 126 edit forces round 3"
out-code-review-p3#1 wontfix:"note order inside a Spec 135 row is read by no gate and each note carries its date (round 1 reason holds)"
out-code-review-p4#2 wontfix:"dead extra parameter on line(), harmless; a non-test edit forces round 3"
out-code-review-p4#5 wontfix:"the picture has no testID so the assertion needs a non-test change; placement is by construction and locked on web (round 1 reason holds)"
out-code-review-p4#6 wontfix:"fold 8 test pins the favourite rows exactly and the dated comment explains the narrowed guard"
out-code-review-p5#3 wontfix:"descriptor prose in the census file says next commit for landed code; no gate reads it; non-test edit would force round 3"
out-code-review-p6#4 wontfix:"a capture script, a pure find called twice; harmless (round 1 reason holds)"
out-code-review-p6#5 wontfix:"style only (single child Fragment, index in key); renders correctly"
out-code-review-p7#4 wontfix:"comment says pure over a function that logs a warning; comment-only, non-test edit forces round 3"
out-code-review-p6#1 task:task-489
out-code-review-p3#2 fixed:f1f6e6862 docs/specs/02-web-admin/135_mcfrontend_decisions_register.md
out-code-review-p7#5 fixed:c4d1813df src/tests/report-record.logic.test.ts
out-code-review-p8#3 fixed:c4d1813df src/tests/surfaces/report-page.logic.test.ts
out-code-review-p8#4 fixed:c4d1813df src/tests/surfaces/report-favourite.logic.test.ts
