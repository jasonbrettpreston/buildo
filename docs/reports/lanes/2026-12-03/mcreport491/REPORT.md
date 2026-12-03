# REPORT mcreport491 (task-491, McReport card 3b), session 1
Landed on wf2/mcreport491:
- 45cea5263 commit 0: prereg-MF-108-2.json (round 231, claimed ~/Buildo-scratch/ids/round-231) alone with the card file.
- 4e4f73517 commit 1: the length rule len_ft_m_paren (feet first, metres in brackets; len2 retired, RR-0705, RR-0706); the Option 2 size sheet reads the stored fitted rows (RR-0663); the Option 1 fitted rows read Not yet available, only its front setback used is bound (RR-0703 item 2); Side setbacks and the version line Not yet available; About this lot frontage and depth on the new rule; three row labels and row.wall_storeys; Spec 135 units row dated note, Spec 136 regenerated; fixtures, goldens, props and landing sample. Red first: red.out (typecheck); green through the real hooks (c1-green.out: 28 files, 961 tests passed).
- 387819abd: the cut recorded on the card (plan section 7; review diff 118,106 characters after commit 1). Commit 2 (From above and From the side) became task-497 (RR-0713).
- a32a5e0ee: output review round 1 records (context-r3.md; lens-input p1 101,299 and p2 18,847 characters at the default bound; out-code-review-p1.txt findings:5, out-code-review-p2.txt findings:5; FINDINGS.md). The review command refused by the permission classifier was approved by RR-0717.
Station: PASS on 387819abd (~/Buildo-scratch/push-station/pass/387819abdb98c5cf764ef5de999a4bcf6f5e6926.pass); no code or test changed after it.
Review round 1: grounder Linden-Rule-P6: 10 findings, 9 CONFIRMED (LOW 5, NIT 4; the lens MED p1#2 lowered to LOW), 1 REJECTED. 0 fixed, 9 pile (carried to task-497 for its plan to take or leave). No round 2.
Stated deviation: every landing-sample length fill takes the new form, Options 3 and 8 included (RR-0705 item 1, RR-0706); accepted by the grounder; no test pins them.
Acceptance: AC #1 met for the size sheet, About this lot lengths and See details rows; its From above and From the side part moves to task-497. AC #2 moves whole to task-497. Both stay open on this card.
Before the dev re-run of the compute job, a stored lot shows the ruled null dash (not Not yet available) for rear_yard_fit_m, wall_storeys_fit and main_wall_height_fit_m (plan fold F18); the page is dark behind the web switch. The lot-view fallback line is not built (fold F19: no drawing producer). Option 1's fitted values wait for task-495 (MB-116) and its dev re-run.
Operator steps: the owner's y at push (Spec 135, the panel record, src/tests/fixtures/surfaces/**). No DB step.
STATUS: ready
