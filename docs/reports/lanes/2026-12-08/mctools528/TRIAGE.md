# TRIAGE mctools528 (task-528), output round 1
out-code-review-p1#2 pile:"LOW, a failed spawn emits error then close so end() runs twice; only the dated file gets a duplicate child record, the result and exit code do not change; a code fix voids the review"
out-code-review-p1#3 pile:"LOW, cardEditRefusal is private and both callers pass T, so the fail-open default branch cannot be reached today; dead opt-in branch, not a live hole"
out-code-review-p1#7 pile:"NIT, the null initializer of text in launchStatus is dead because the catch returns before any use; wording of a declaration only"
out-code-review-p2#3 pile:"LOW, when node cannot be spawned write(null) throws a TypeError instead of naming the launch failure; the same pattern stands at :950, untouched by this card"
out-code-review-p2#4 pile:"LOW, a peer refresh run that removes its record between this run's readdir and read makes ENOENT escape and the run exit 1; nothing is written and the next tick retries"
out-code-review-p3#1 pile:"NIT, B1 is returned by the fixture helper but no caller reads it; test-only dead binding, no wrong result"
out-code-review-p3#2 pile:"NIT, the later-date string is computed on every commitBoard call and used only when later is true; harmless test-only work"
out-code-review-p3#3 pile:"NIT, a -1 index would still fail the test, only with a TypeError instead of an assertion message, and the fixture file is fixed"
Close notes: review size bound = 120,000 default (rule-lists.mjs); three parts by this card's one size decision (MORNING-DECISIONS.md:5243, an orchestrator log on RR-0968; input parts 49,543, 70,497 and 95,436 characters over a 213,673-character diff). No fix: the five non-test items would force a whole-range round 2, and the three test-only NITs are piled as ruled.
