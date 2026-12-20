# mcreport553 (task-553, MF-140): lane report, session 1

Plan PLAN-553-v2, regular path, review form single. Worktree /Users/brettpreston_macmini/Buildo-wt-mcreport553, branch wf2/mcreport553.

## Commits
- 7df8a7798 commit 0: prereg-MF-140-1.json (round 280; CoA totals copied by script from prereg-MF-139-1.json), docs/reports/panels/MF-140.json, docs/reports/reviews/task-553/context-r3.md, card.
- 35126f89a C1: the two phone tests red (a run on the held tree: 9 failed, 129 passed) and docs/reports/red-evidence/MF-140/c1-red.txt, which also holds the web red (the refused commit attempt of the plan 4.1 to 4.4 edits: 17 failed, 369 passed).
- 144064841 C2: the whole plan in one work commit (page texts, page table, landing fill, web and phone drawing code, phone classes, every regenerated file, the Spec 135, 126 and 136 records, the web tests, c2-green.txt, c2-twins.txt). Pre-commit related run 22 files and 777 tests green; pin route 7 files and 214 tests green.
- 73166b48d C2 follow-up: the task-132 digest pin of src/tests/report-roof-pair.logic.test.ts re-pinned and the path added to the card's Files line (c2-digest.txt).
- 3d8bb7f9d review inputs: docs/reports/lanes/2026-12-20/mcreport553/in-out-single.txt (172,529 characters) and TASK; reviewer prompt in REVIEWER-PROMPT.txt (this folder).

- 8e9eeb549 output review round 1 grounder file: Sonnet-Review-553, single form, Reviewed 3d8bb7f9d: 0 findings, 4 dropped after verifying, 0 CONFLICT, saved unedited by save-report (3586 bytes) as GROUNDER.md. No fix owed; no TRIAGE.md (no CONFIRMED or CONFLICT id; check-lane-close --outcomes: checked 0 ids (single form)).
- Close: records only (REPORT.md, STATION.pass of 73166b48d, card BUILT).

## For the reviewer: what was ruled after the plan (route grounder Sonnet-Route-553-C2, ROUTE-RULING-C2.txt and ROUTE-RULING-C2-point4.txt in this folder)
- src/tests/surfaces/report-page.ui.test.tsx:562 re-pinned ['21','22'] to ['22','23']: a missed pin of plan 4.2/4.4, the same cause (the best-fit note on o1 and o2). Ruled by the route grounder.
- src/tests/surfaces/web-landing.logic.test.ts F12: the exact ruled note 'Approval is not guaranteed.' is exempt as an exact string only (as LEGAL is in claimsProblems), with planted twins; the twin was shown red by a mutation run (c2-twins.txt). Ruled by the route grounder.
- src/tests/report-roof-pair.logic.test.ts: task-132's digest of the o1, o2, o5, o6 and o7 parts re-pinned to the Received value of the station run on 144064841, as a Files-line addition (the form of task-485's 29b5ba5cb); o5, o6 and o7 are unchanged (git diff 35126f89a 144064841). Ruled by the route grounder.
- 2026-12-20 task-553 review size: measured 172,529 characters (review-diff, single form, at 73166b48d), ruled up to 200,000 by grounder Sonnet-Route-553-C2 on the RR-1199 reading (a size overrun on a reviewed plan is ruled by a grounder), ceiling RR-0716, RR-0968 expand-first, this card's one size ruling (RR-0702); the plan's one lever (c2-green.txt cut to summary lines) was already used; orchestrator to log the raise.

## Deviations recorded on the card (Implementation Notes)
- Phone reportPage.behaviour.test.tsx :98 and :101 chip 21 to 22; web report-page.logic.test.ts :1173 and :1176 re-pinned (a shown option leads with the best-fit note): the same cause, missed by the plan's grep.
- The phone takes five step classes, not four (NativeWind has no child selector, so the 8 px text offset is its own class stepText); no new token.
- The projection pin of plan 4.1 (d) built all four cases.

## Checks
- Before the close: the three is-it-current checks pass again; a grep of src/tests, mobile/__tests__ and scripts for task-553 finds no use of it as an open card (PINNED_OWNERS no longer names it; the report-schema planted twin tags an owed row task-553 but the schema writer reads no card status).
- Every writer's --check passes (seed-report-v2, report-schema, report-capture, report-page-capture, generate-surface-handbook, tracked-golden-capture, emit-mobile-surfaces); the whole phone suite 85 suites, 1548 tests green on the C2 tree.
- Is-it-current checks on 73166b48d: emit-mobile-surfaces, generate-surface-registry, rule-lists page, all --check pass.
- Station: STATION PASS on 73166b48d (pass file 73166b48d788352e2624d7133b632c6783806e42.pass); the earlier FAIL on 144064841 was the task-132 digest pin, re-pinned in 73166b48d.
- Acceptance 10 (the operator's look at the How? sheet) stays open at BUILT unless he looks; owed rows (i) to (iv) of plan section 9 are for the orchestrator to place.

STATUS: ready (close staged; held for the orchestrator to place owed rows (i) to (iv))
