# REPORT: lane mctool493, task-493 (TOOLS.LANE-LIFE)

Built: A1 to A5 of the plan (section 6 and fold F18). A6 (D4, the Superseded lines of F5) is not built here and moves to task-498 (RR-0727 "2. yes", RR-0725); open items 6 to 8 are settled by that for this card. D11, D12 and folds F11 to F16 are task-498's (RR-0716).

Work commits (wf2/mctool493), each through the real hooks, red first then green (evidence in this folder: red-A1.out, red-A1-R3-draft.out, red-A2.out .. red-A5.out, green-A1.out .. green-A5.out, red-fix-r1.out, green-fix-r1.out):
- ffe2b88fb A1: D1 with F1 (the round line before a test-only close stands, close mode only); D2 with F2 (cite rules 1 to 13 in the grounder brief; a card or backlog/ cite refused).
- 081488e35 A2: D3 with the F5 parts (plan-prep review --new-round, -r<N> copies); D5 with F6 (--max-chars N --ruling RR-NNNN, ceiling 200000, one rule copy sizeBound, enforced by deepseek-review.js); D6 with F4 (a code card must be build or fix; fixture default build); F3 (dirtyOutside).
- bf8e1ed91 A3: D13 (Spec 137 section 7, the McLane policy) with F15 and F17; D7 with F7 (7.6, 14 traps; plan-prep checks the line and block); D8 (backlog-brief.mjs --planner).
- 83c9ef35e A4: D9 with F9 (the Validation section required where the launch commit holds VALIDATION_LABELS; --main defaults to the board); D10 :209 with F10.
- 9f87ea13e A5: rule-lists.json line 23 (D10, F10); D14 with F8 (a staged card is named by its Task trailer; look-back 6 of 200).
- a0ed61de6 merge of the origin tip 7be7f8e39 (RR-0727 order).
- c884c5026 round 1 fix of out-code-review-p1#1 (MED): a lowered size bound reaches the plan-prep spawns and is labelled.

Size of the review range: 95,373 after A2; 139,354 after A4; 152,294 after A5 and after the merge; 153,851 after the round 1 fix; two review parts.
Station: PASS on a0ed61de6 and on 31e81dbe1 (~/Buildo-scratch/push-station/pass/31e81dbe1348cebd601d62b12b0b2f61838d494b.pass); only records and the task file were added after 31e81dbe1.
Review: round 1, 11 findings, grounder Alder-Rule-T4 (1 MED fixed, 6 LOW/NIT pile to task-498; files kept at ~/Buildo-scratch/lanes-20261203/mctool493/grounder-r1/). Round 2 over the whole range, 13 findings, grounder Elm-Rule-V9: no CRITICAL or HIGH, 9 LOW/NIT recorded as pile, carried to task-498.
Deviations: D1 limited to close mode; RT1 dropped an outputLists assertion wrong for a check card; E1 moved to an exempt path; the check-backlog-task chain test runs on an index copy equal to HEAD; deepseek-review.js prints a lowered bound (the round 1 fix's DR5).
STATUS: ready
