Grounder: Schema-Rule-K3
Lane: mcadoptgen
Checked by: Schema-Rule-K3

Read: PLAN-560-v2 in full outside section 9 (lines 1-361 and 524-617), the v1-to-v2 diff of the section 9 reader lines, FOLD-RECORD.txt and NOTES-v2.txt. The plan copy equals the plan text on the card, 69,894 characters (under 70,000). I opened report-page.logic.test.ts :505-520 and :560-570 to check P5 and P6. Plan line numbers are in PLAN-560-v2.txt.

P5 re-word is right. The test at :510-515 sets the first ad section's field to null and asserts that no ad section is left. After the card the first ad section is ad_o1 on the shared field ad_position_1, so nulling it drops every ad and the test passes unchanged. A hold is correct, and my v1 move was wrong. P6 addition is right. :568 plants a parts defect on the first ad section and expects the message RR-SLOT ad_o2: an ad section has no parts. The first ad section in the committed web golden becomes ad_o1, so the message moves.

agents-s5-1to3#4 folded as ruled, F-6, line 548
agents-s5-1to3#5 folded as ruled, F-16, line 552
agents-s7-s11#1 folded as ruled, F-16, line 528
agents-s7-s11#2 folded as ruled, F-11, line 164
agents-s7-s11#3 folded as ruled, F-14, lines 35 and 349
agents-s7-s11#4 folded as ruled, F-7, line 43
inc-1#1 folded as ruled, F-6, line 85
inc-1#2 folded as ruled, F-6, line 548
inc-1#3 folded as ruled, F-11, line 129
inc-1#4 folded as ruled, F-12, line 138
inc-1#5 folded as ruled, F-16, line 232
inc-1#6 folded as ruled, F-7, line 43
mobile-90#1 folded as ruled, F-14, line 35
mobile-90#2 folded as ruled, F-6, line 548
mobile-90#3 folded as ruled, F-7, line 101
mobile-98#1 folded as ruled, F-16, line 232
mobile-98#2 folded as ruled, F-11, line 131
mobile-99#1 folded as ruled, F-11, line 164
mobile-99#2 folded as ruled, F-7, line 99
ms-1#1 folded as ruled, F-6, line 548
ms-1#2 folded as ruled, F-14, line 35
ms-1#3 folded as ruled, F-16, line 552
ms-1#4 folded as ruled, F-11, line 164
ms-1#5 folded as ruled, F-7, line 104
plan-protocol#1 folded as ruled, F-6, line 549
plan-protocol#2 folded as ruled, F-11, line 165
plan-protocol#3 folded as ruled, F-7, line 43
plan-protocol#4 folded as ruled, F-11, line 129
surface-136#1 folded as ruled, F-6, lines 34 and 548
surface-136#2 folded as ruled, F-11, line 163
surface-136#3 folded as ruled, F-11, lines 164 and 166
surface-136#4 folded as ruled, F-16, line 230
eng-all#1 folded as ruled, F-16, line 5
error-paths#1 folded as ruled, F-5, line 174
error-paths#3 folded as ruled, F-12, line 136
error-paths#4 folded as ruled, F-8, line 94
error-paths#5 folded as ruled, F-13, line 197
error-paths#6 folded as ruled, F-16, line 356
error-paths#7 folded as ruled, F-8, line 93
ux#1 folded as ruled (CONFLICT kept as the planner's reading), F-14, lines 35 and 36
ux#2 folded as ruled, F-11, line 129
ux#3 folded as ruled, F-2, line 119
integration#1 folded as ruled, F-4, line 297 (:632-634 at 299, :844 at 301)
integration#2 folded as ruled, F-5, line 173
integration#3 folded as ruled, F-9, line 66
integration#4 folded as ruled, F-9, line 60
integration#5 folded as ruled, F-10, line 158
integration#6 folded as ruled, F-4, line 288
integration#7 folded as ruled, F-14, section 9 line for mcadopt-cards.logic.test.ts
integration#8 folded as ruled, F-7, line 100
integration#9 folded as ruled, F-9, line 228
integration#10 folded as ruled, F-9, line 148
reality-check#1 folded as ruled, F-1, line 110
reality-check#2 folded as ruled, F-2, section 9 line for tracked.ts and lines 117-125
reality-check#3 folded as ruled, F-3, line 317
reality-check#4 folded as ruled, F-7, line 81
reality-check#5 folded as ruled, F-15, line 537
reality-check#6 folded as ruled, F-5, line 189
reality-check#7 folded as ruled, F-3, line 317
reality-check#8 folded as ruled, F-16, line 238
regression#1 folded as ruled, F-2, line 120
regression#2 folded as ruled, F-1, lines 70-71 and 298
regression#3 folded as ruled, F-5, line 185
regression#4 folded as ruled, F-11, line 130
regression#5 folded as ruled, F-11, line 283
regression#6 folded as ruled, F-10, line 158
regression#7 folded as ruled, F-12, line 137
regression#8 folded as ruled, F-4, line 275
regression#9 folded as ruled, F-16, line 268

Closing: F-1 to F-16 all landed as ruled. The Files line additions (tracked.ts, parcels-tracked.infra.test.ts, the dry-report mode) are at lines 42-43. I found no other change against v1 beyond the planner's notes: the section 9 reader lines differ only by the tracked.ts and parcels-tracked.infra changes and the six added readers, and the P5 hold and P6 addition are right. The planner's task-561 and task-278 note texts match my ruling. The other notes owed (task-566, task-216, task-281 and 284, task-563, task-564) are left to the orchestrator, as the planner's notes say. Three planner quotes failed (surface-136#1 under 20 characters, surface-136#3 and regression#3 not found as written); I replaced them in TRIAGE-PLAN.md with quotes I verified occur exactly once. No finding needs re-ruling.
Verdict: PASS
Plan: task-560 sha256:de850c3ec7be
