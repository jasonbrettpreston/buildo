# TRIAGE mcreport525 (task-525), output round 1

Outcome lines for the CONFIRMED ids of GROUNDER.md (Sonnet-Out-G525). The last line of an id is judged. The test-only fix of out-code-review-p10#5, out-code-review-p11#1 and out-code-review-p11#4 and its station run follow; their outcome lines are added with the fix sha.

- out-code-review-p2#1 pile:"LOW; an evidence-record wording point (the header says all assertion failures, the body names the one TypeError) with no gate effect"
- out-code-review-p2#2 pile:"LOW; a record wording point (20 held plus 1 removed) with no gate effect; the 114 + 21 = 135 total still closes"
- out-code-review-p2#5 pile:"LOW; a record layout point in the c7a addendum, not evidence of a defect; the Cause line that follows explains both runs"
- out-code-review-p2#6 pile:"NIT; a pasted diff plus sign and trailing comma on one evidence line, cosmetic in an evidence record"
- out-code-review-p3#3 pile:"LOW; a wording gap in a register note (dots and swipe not named; the approved mock has swipe and no dots), no code effect"
- out-code-review-p3#5 pile:"LOW; the lower case fe.54 slug is a missed cite with no failing check and no behaviour"
- out-code-review-p4#1 pile:"LOW; type hygiene: P.ref(-1) fails loud with a TypeError and the server builds every ref asked for, the same as the P.one casts beside it"
- out-code-review-p8#1 pile:"LOW; five is migration 341's position CHECK 1 to 5, so a raise needs a new migration anyway; one shared read of max_blueprints can come with it"
- out-code-review-p8#2 pile:"LOW; latent script hygiene: the gallery state reads its fixture from process.cwd(), which equals root for both callers today"
- out-code-review-p10#5 fixed:52e2a6e6a src/tests/report-pictures.logic.test.ts
- out-code-review-p11#1 fixed:52e2a6e6a src/tests/surfaces/report-page.logic.test.ts
- out-code-review-p11#4 fixed:52e2a6e6a src/tests/surfaces/report-page.ui.test.tsx
