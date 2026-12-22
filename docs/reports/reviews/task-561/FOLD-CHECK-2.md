Grounder: Plan-Grounder-V8
Lane: mcadoptmanifest
Checked by: Plan-Grounder-V8
Read: PLAN-561-v3.txt (339 lines, whole) against my ruling GROUNDER-PLAN-2.md, the four conflict rulings, NOTES-v2.txt, and the board at b98bf9edd. The card's plan section was diffed against PLAN-561-v3.txt: lines 1 to 338 are identical and line 339 (Ids claimed: MF-149) is the same; the only addition is the posted block after it, the Plan review round 1 line (75 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-561/GROUNDER-PLAN.md; triage docs/reports/reviews/task-561/TRIAGE-PLAN.md) and 50 reference lines (id, severity, folded and the first words of the quote). The Files line on the card (13 paths) is as read before; the notes on tasks 564 to 568 are present, task-278 and task-563 hold none.
Findings, one line per id with its v3 line (REJECTED ids are not folded and are not in the plan: reality-check#3, plan-compliance-agents-s7-s11#7, plan-compliance-inc-1#7, plan-ux#6):
integration#1 v3:136. integration#2 v3:130. integration#3 v3:96. integration#4 v3:227. integration#5 v3:134. integration#6 v3:122. integration#7 v3:318. integration#8 v3:2.
reality-check#1 v3:159. reality-check#2 v3:23. reality-check#4 v3:26. reality-check#5 v3:253. reality-check#6 v3:131. reality-check#7 v3:330. reality-check#8 v3:326. reality-check#9 v3:303.
regression#1 v3:50. regression#2 v3:5. regression#3 v3:209. regression#4 v3:196. regression#5 v3:166. regression#6 v3:171.
plan-compliance-agents-s5-1to3#1 v3:304. #2 v3:327. #3 v3:307. #4 v3:328. #5 v3:264.
plan-compliance-agents-s7-s11#1 v3:317. #2 v3:327. #3 v3:129. #4 v3:213. #5 v3:173. #6 v3:308.
plan-compliance-inc-1#1 v3:326. #2 v3:327. #3 v3:192. #4 v3:329. #5 v3:303. #6 v3:306.
plan-compliance-ms-1#1 v3:304. #2 v3:307. #3 v3:37. #4 v3:9. #5 v3:303. #6 v3:2. #7 v3:117.
plan-compliance-plan-protocol#1 v3:304. #2 v3:31. #3 v3:333. #4 v3:327. #5 v3:170. #6 v3:239. #7 v3:265. #8 v3:328.
plan-compliance-surface-136#1 v3:331. #2 v3:192. #3 v3:304. #4 v3:220. #5 v3:327. #6 v3:9. #7 v3:44. #8 v3:203.
plan-engineering-eng-all#1 v3:174. #2 v3:292.
plan-error-paths#1 v3:157. #2 v3:171. #3 v3:151. #4 v3:156. #5 v3:120.
plan-ux#1 v3:327. #2 v3:84. #3 v3:334. #4 v3:147. #5 v3:113. #7 v3:303.
Decisions: D1 carried (v3:5, 37, 106-111, 116, 149, 213, 331; no table copy anywhere, the extract in scripts/surfaces/_schema read by RS-14 at 156-158 and 162-165; the cost-field grammar exception at 192). D2 carried (145; the task-565 note holds the eight keys). D3 carried (136, 184). D4 carried (23, 147, 304, 309, 326, 330, 334-335; AC 4 NOT MET IN PART with the one same-element rule). D5 carried (50, 171, 185). D6 carried (208-209, 232, 293). D7 carried (items 1 to 9 at 130, 227-228, 134 and 163, 120-122 and 163, 166, 26 and 244, 196-197, 171, 9). D8 carried (section 7 at 239-260: rows sum to 147,720 and 211,600; cumulative C0 9,700 / 11,000, C1 129,600 / 182,700, C2 139,720 / 194,600, C3 147,720 / 208,600, close 147,720 / 211,600; the stop 230,000 leaves 18,400; stop-and-report 215,000 and C1 190,000 at 258, 278, 293). D9 items 1 to 19 carried. Conflicts: 1 at 192; 2 at 200, 253, 256-259; 3 at 131 (ad_reno only); 4 at 220, no edit.
Other checks: commits C0 to C3 are buildable in order (C0 records only with no table copy; C1 holds the manifest, extract, RS-14, both tests, factories, the schema page and five evidence files; C2 after task-563 folds; C3 in one commit); the form lines are intact (the Known traps line at 29, 15 trap lines at 30-44, the failure-path labels at 47-54, the last plan line Ids claimed: MF-149; B7 says 7 failure lines while eight labels stand, as in v1); the Files line holds the 13 paths including scripts/surfaces/_schema/field-table-v34.keys.json and src/tests/factories.ts; the notes owed are on tasks 564 to 568, task-278 none. Not blocking: the plan's first line still reads PLAN-561-v2 (the fold's own label).
Verdict: PASS
Plan: task-561 sha256:86b64ca58ec1
