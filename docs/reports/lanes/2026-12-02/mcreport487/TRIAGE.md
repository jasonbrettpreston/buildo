# TRIAGE mcreport487 (task-487), review round 1 (grounder Cedar-Rule-M4; outcomes from its OUTCOMES.md): 5 findings, 3 CONFIRMED (LOW 1, NIT 2), 2 REJECTED (p1#2, p1#3). 0 fixed, 0 task, 0 ruling, 3 wontfix, 0 pile. No fix, no round 2.
out-code-review-p1#1 wontfix:"the two patterns are caller code constants, not settings or stored data, so no stored value can reach new RegExp; a typo fails the first test run"
out-code-review-p1#4 wontfix:"the not-found branch is a harmless one-term guard no key can reach; a non-test edit would force a round 2 for no user gain"
out-code-review-p1#5 wontfix:"the type admits undefined on purpose because test (j) of fold F13 plants it to prove the guard; typing polish only"
