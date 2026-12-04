# Fold check: task-130 plan review, round 1
Checked by: Cedar-Check-F2 (a separate Claude Sonnet session; not the planner, not the grounder)
Verdict: PASS
Read at board head fda7807c5 (Read tool and plain grep only): the task-130 card, TRIAGE-PLAN.md, GROUNDER-PLAN.md, and the task-508 card for the moved points only.
Count checked: 73 of 73. TRIAGE-PLAN.md has 73 lines, no id doubled and none missing against the 64 CONFIRMED and 9 CONFLICT grounder lines. Split: 39 folded, 8 task:task-508, 17 ruling:RR-0763, 9 ruling:RR-0758. The task-130 review block reads "39 folded, 8 task, 26 ruling". It carries 17 "ruling RR-0763" lines (the 17 RR-0763 ids, i.e. the 15 earlier ones plus step-132#7 and plan-ux#2) and no "task task-508" line.
Quotes: all 39 folded quotes stand verbatim in the card, exactly once each.
Task outcomes: the 8 task:task-508 ids are LOW or NIT only (bylaw-133-p3#1, plan-protocol#6, step-132#5, eng-all#4, reality-check#5, reality-check#6, regression#5, regression#7). step-132#7 (MED) and plan-ux#2 (MED) are now ruling:RR-0763, in both the triage and the card block.
The five earlier failures:
- 1: step-132#7 and plan-ux#2 are now "MED ruling RR-0763" in the card block and ruling:RR-0763 in the triage. Carried in task-508 plan section 2.1 and case (e).
- 2: regression#5. task-508 section 5 says "src/tests/report-record.logic.test.ts and src/tests/report-record.infra.test.ts, and admin-report-preview-live.logic.test.ts" stay green. Line 333 adds "admin-report-preview-live.logic.test.ts stays green beside case (i)". Case (i), the golden units of 2 or more, is also in the prereg.
- 3: eng-all#4. task-508 section 5 says "the settings registry test src/tests/logic-vars-registry.infra.test.ts (after npm run logic-vars-docs), logic-var-admin-declarations, retired-rows, no-retired-import, seed-p5-9-p5-12, phase3-code-link". The settings-drift pinned list is still re-pinned.
- 4: integration#6. task-130 section 0 now reads "Fold order with the report lanes: task-489 (folded at af56aba22) and task-500 (folded at ad3a173bd) are on the board; task-506 (LATER, directly after task-500) and task-508 ... share report-v2.decl.json ...". The four generators follow. Trap 4 says "fold order with task-489, task-500, task-506 and task-508".
- 5: integration#7. Line 321 reads: "Write no M-n, LC-n, R-XX, INV-n, BOOT-1 or "Spec 133 section m.N" token in the messages of commits A, B, C and D or in any of their trailers (Spec-diff, Operator-Ruling, McBylaws-Task, McFrontend-Task, Task)".
- The LOW point: the rules list is now ["M-199", "INV-13"]. The ruling of the 0.85 share ("item 7 of the MB-27 increment-6 decision list") is carried by the setting's own citation, not as a rules[] token.
Nothing else regressed:
- Dependencies are still TASK-122 and TASK-508. The build order 508, 130, 507 is unchanged.
- The Files line is still present, and the prior checks 6 to 9 hold.
- Minor, not blocking: the plan heading in the card still reads "PLAN-130-v3" although it is plan v4. The dated note still names the earlier re-read head bd0f3c0f5. Neither contradicts the plan.
Plan: task-130 sha256:44bf140efddb
