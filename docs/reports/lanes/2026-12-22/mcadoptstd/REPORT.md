# REPORT · lane mcadoptstd · task-558 (PLAN-558-v3) · 2026-12-22

STATUS: BUILT. The work is committed through the real hooks, STATION PASS on 3bf3cdbbc (the last work commit), and output review round 1 is ruled. The closing commit holds records only.

## Commits
- C1 8595c83b9: red evidence red-C1.out (refused attempt: FP1 expected 15, got 14; 1 failed, 131 passed) and the card. The re-pin itself lands in C2, as in the task-556 C1 precedent; the route grounder ruled this compliant.
- C2 da7dfcf4d: docs/specs/02-web-admin/mcadopt-standard.md (8,272 characters), trap 15 at 137_mcqueue.md:241 (306 characters), dated notes on 126:79 and the FE-48 row (135:70) with no line moved, 136:176 and 00_system_map.md:113 regenerated, the FP1 re-pin to 15, context-r2.md.
- Commit 0b 069872285: prereg-MF-146-1.json (round 287), docs/reports/panels/MF-146.json, and the card (Files line plus the reader-missed note).
- C3 3bf3cdbbc: handbook-rule-map.logic.test.ts:306. The OWED branch of C-T3 now accepts the generator's " · +N dated note(s)" suffix. This reader was missed by the plan; the station found it on da7dfcf4d and the route grounder ruled route (a).
- Review inputs 178eb9ef0: in-out-single.txt (53,336 bytes, 10 files) and TASK.
- Grounder file 4558b3b4b: GROUNDER.md (reviewer-558-out): 5 CONFIRMED (4 LOW, 1 NIT), 5 dropped, 0 CONFLICT.

## Checks
- Generators: handbook --write then --check exit 0 (74 rules); surface-rule-map.json byte-identical; system map has one new row (122 specs); spec-split-check clean; rule-lists page current; planner brief prints 15 traps (hash a3e9643dc17f).
- One-copy check: outside the card and reviews/task-558, the standard's text is found only in the file itself and in this card's review diff, docs/reports/lanes/2026-12-22/mcadoptstd/in-out-single.txt.
- Station: FAIL on da7dfcf4d (handbook-rule-map C-T3, FE-48), then PASS on 3bf3cdbbc.

## Triage
review#1 is piled (the adoption names are defined when the adoption cards are registered). review#2 to review#5 are wontfix. No fix was made after the review.
