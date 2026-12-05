# TRIAGE: task-499, output review round 1 (lane mcapp499)

Outcome lines for every CONFIRMED id of GROUNDER.md (grounder Finch-Rule-O499). The one MED is fixed in a test-only commit; the 13 LOW and NIT ids are recorded, not fixed (RR-0385). No line for a REJECTED id.

out-code-review-p2#2 fixed:3ba533625 mobile/__tests__/buildScene.logic.test.ts
out-code-review-p2#1 pile:"LOW: the server-line id template is already proven by positive getByTestId calls at :170 and :259; a positive assertion in W12 or W15 is a later tidy-up"
out-code-review-p2#3 pile:"LOW: the W case lands at 46,000 ms instead of 45,500, so the 45,000 boundary is not pinned, but its outcome (View report on arrival) still holds"
out-code-review-p2#4 pile:"LOW: a missing build.report_name key would fail with a TypeError at the slice instead of a readable message; only the failure text is affected"
out-code-review-p2#6 pile:"NIT: the subtraction of 0 in the S-case point helper is a no-op left from an earlier offset; removing it changes nothing the test checks"
out-code-review-p2#7 pile:"LOW: the storyRowsOf call casts the fixture with as never; a later tidy-up casts it to PageView so the type check stays on"
out-code-review-p3#2 pile:"LOW, app code: rows and options are matched by position, which holds for the o1..o8 summary order today; keying rows by option id is a later card"
out-code-review-p3#4 pile:"NIT, app code: the check-date nodes are built before the early return at :539; moving them after it is a later tidy-up"
out-code-review-p4#1 pile:"LOW, app code: the Reduce Motion read has no catch; a rejection falls back to the animated story and no such failure has been shown"
out-code-review-p4#4 pile:"LOW, app code: the plan-level tk field is never read by listAt (the per-item tk is); dropping the dead field is a later tidy-up"
out-code-review-p4#6 pile:"LOW, app code: a zero stage width would give an Infinity stroke width, which fails the draw and reaches onFailed as a stage failure, not a crash"
out-code-review-p4#7 pile:"NIT, app code: both ?? arms of THUMB_ASPECT are dead because ISO_VB is an as const tuple; removing them is a later tidy-up"
out-code-review-p5#1 pile:"LOW, test-only: the BC9 slice works today because listAt follows planOf; an expect that the end index is past the start would guard a reorder"
out-code-review-p5#3 pile:"NIT, test-only: the two module mocks in build-animation-content.logic.test.ts do nothing because neither imported file goes through the @/ alias"
