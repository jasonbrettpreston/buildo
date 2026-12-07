# TRIAGE: task-130, output review round 1 (lane mcengine130)

Outcome lines for every CONFIRMED id of GROUNDER.md (grounder Stint-Rule-O130). All eight are LOW or NIT and recorded, not fixed (RR-0385), with the grounder's reasons, taken as the grounder recommended them. No line for a REJECTED id (p1#2, p2#1, p2#3, p2#5, p2#6, p3#2, p3#4).

out-code-review-p1#1 pile:"display-only extra pipe, same shape as 8 older register rows incl. the adjacent task-495 note; a register-wide cleanup is its own card; a fix forces the review to be re-made"
out-code-review-p1#3 pile:"panel record head still names prereg 1; prereg-MB-117-2 and the card notes carry the supersession; a doc wording slip with no behaviour change"
out-code-review-p1#4 pile:"wrong golden-run sentence in a prereg that is not edited in place; no total or move depends on it; correct statement is in the card notes and prereg-MB-117-2"
out-code-review-p2#2 pile:"test hardening only; refuse_reasons exists at layer3-catalogue.json:136 and an absent key would still fail red with a TypeError"
out-code-review-p2#4 pile:"pitched tag of the two suite rows is pinned at increment6-suite-size.logic.test.ts:202; adding the ids to the loop is redundant hardening"
out-code-review-p3#1 pile:"S1 at increment6-suite-size.logic.test.ts:94-101 already requires status computed and the hand value, so an uncomputed suite is red there"
out-code-review-p3#3 pile:"early return is correct for uncomputed gfa_max_m2; the computed-without-word case is hardening and S3 plant asserts the word on A0561"
out-code-review-p3#5 pile:"NIT; 0.45 literal in one assertion while :213 pins the cell to the fixture value, so drift would show red first"
