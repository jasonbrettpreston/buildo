# TRIAGE mcphone510 (task-510), output review round 1

Outcome lines for the CONFIRMED ids of GROUNDER.md (Sonnet-Rule-O510, ruled at 16e4b74fe). Five LOW and one NIT are piled with the grounder's reasons; the one REJECTED id (p1#2) needs no line. No MED stands, so no code or test change and no round 2 (RR-0385).

- out-code-review-p1#1 pile:"zero-width measure is a degenerate input, no upstream guard but screen width is real; one-line guard left for a later pass"
- out-code-review-p1#3 pile:"NIT, two predicates disagree only on a degenerate coverH of 0 that onLayout does not report"
- out-code-review-p1#4 pile:"STILL_FRAME is read by buildFrame.logic.test.ts:188-190; cost is one small object at load"
- out-code-review-p1#5 pile:"thumbXmls cache misses only during the 0.6 s stage growth; constant scale afterwards"
- out-code-review-p1#6 pile:"BA16 weak against a typo in COVER_KEYS; the fifteen keys exist and BA16b and BA17 pin the cover"
- out-code-review-p1#7 pile:"all four address parts carry role address in report-page.json, so no part is dropped; coverage gap only"
