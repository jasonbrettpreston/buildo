# TRIAGE (task-484, lane mcreport484, review round 1)

One outcome line per CONFIRMED id of GROUNDER.md (grounder Cedar-Rule-H9); the outcome words and reasons are the grounder's (grounder-r1/OUTCOMES.md). The fixed lines are added after the fix commit, naming its sha.

out-code-review-p2#5 wontfix:"the wording sits in three identical decl notes and the generated schema doc; no reader or gate depends on the zone note, and a regen for one clause is not worth a diff"
out-code-review-p3#1 wontfix:"note order inside a Spec 135 row is not read by any gate and the dated prefix of each note gives its date; reordering a long row risks a lock diff for no reader benefit"
out-code-review-p4#4 wontfix:"the web placement is locked in report-favourite.logic.test.ts and the phone row is spliced before the picture by construction in heartRow; a phone assertion needs a testID on the picture view and a golden re-make for a placement already ruled and built"
out-code-review-p6#1 wontfix:"no mount passes the heart prop until MB-44 builds the live web mount; the ReportPage header states the empty-to-clear contract that the mount action must map to null, and the prop is optional so nothing posts today"
out-code-review-p6#4 wontfix:"a pure find over a fixed list called twice cannot diverge today; it is a capture script, not shipped code, and a change would only need re-checking the landing sample"
out-code-review-p1#1 fixed:37a98fa65 .cursor/MCFRONTEND-QUEUE.md
out-code-review-p4#1 fixed:37a98fa65 src/lib/parcels/tracked.ts
out-code-review-p7#6 fixed:37a98fa65 src/tests/surfaces/report-favourite.logic.test.ts
out-code-review-p7#7 fixed:37a98fa65 src/tests/admin-report-preview-live.logic.test.ts
out-code-review-p8#2 fixed:37a98fa65 src/tests/surfaces/surface-conformance.logic.test.ts
out-code-review-p8#3 fixed:37a98fa65 src/tests/surfaces/report-mobile.logic.test.ts
out-code-review-p8#4 fixed:37a98fa65 src/tests/surfaces/report-honest-k2b.logic.test.ts
