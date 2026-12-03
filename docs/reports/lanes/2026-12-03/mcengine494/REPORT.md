# REPORT: task-494 (MB-115 / MF-112), lane mcengine494

Engine card A: the fitted family declared as data (fitted_family in layer3-catalogue.json), Option 5's fitted house (seven addon_*_fit copies reading the main with the suite) and the house-plus-suite totals on the three garden-suite types, read ONCE at the split's chosen candidate through building-types.json split.outputs.at_choice (eight stored outputs per garden-suite type); the family lock, the report-line locks R1, R2, R2b, R4 and R3, and the work-count guard (counts, no wall clock).

Commits: A 746536bab (MF-112 prereg, round 233), B e277d56ba (MB-115 prereg 1, round 234), B' 9d2f029f5 (prereg 2, round 235, increment 1, the loop gate's remedy), D 04fd3c6e1 (build), E 5c94a2c0a and later records, fix b69ee9bbc (round 1 p2#1, test-only), merge 4ccee3ade (origin tip 7be7f8e39, station requirement), round line dc6841a36, round 2 inputs e0fec90cc and outputs 71c21585e.

Evidence: red.out (commit C refused on the parent: F1, S1, W2 at their designed assertions), green.out (D: GATE OK, steps suite and related run green), fix-red.out / fix-green.out (round 1 fix), six-outputs.out (the parent pin of the six split outputs, 25 of 25 hashes equal), commit-D-refused.out (the loop gate on prereg 1).

Measured: catalogue 140 rows, switchboard 183, stored rows per parcel 339 (+27), core runtime rows 385 per parcel (+51), 66 golden garden-suite cases with a choice, 41 compute the fitted house, 25 refuse fitted_storeys_above_max where the pitched form leads (4, 12, 9), total = main + suite on 66 of 66. Review diff 200,662 characters after the merge (RR-0722 raised this card's limit); round 1 two parts, round 2 three parts.

Reviews: round 1 (grounder Hazel-Rule-W8): 1 fixed, 6 pile; round 2 (grounder Rowan-Rule-K3): 13 pile, 0 fixed; 19 findings carried to task-495 (card B). Station PASS on the merge tip 4ccee3ade and on the closing tip (see the task Final Summary).

Operator rulings: RR-0707, RR-0708, RR-0716 (section 19, yes to all), RR-0722 (size limit raised for this card); RR-0654 (3), RR-0655 (4).
