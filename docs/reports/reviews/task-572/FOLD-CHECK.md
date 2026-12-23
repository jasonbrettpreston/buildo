Grounder: Plan-Grounder-R4
Lane: mcloader572
Checked by: Plan-Grounder-R4
Read: PLAN-572-v3.txt (66,845 bytes, whole, 485 lines; equal to the card's plan section) against PLAN-572-v2.txt by diff (eight changed lines and one deleted row, nothing else), PLANNER-EDITS-3.txt, my GROUNDER-PLAN.md (89 lines, 55 CONFIRMED, 18 REJECTED), my design rulings D1 to D16, TRIAGE-PLAN.md (55 lines), PLANNER-HANDBACK-FOLD.txt (CONFLICTS and NOTES), and the code at the worktree head 0e25d2acb. That head is 3dfff7973 plus docs-only commits (git diff --stat 3dfff7973..HEAD over mobile and src is empty), so every code cite reads the same at 3dfff7973. v3 line numbers below: a v2 line after the deleted section 7 row (v2:296) is one lower.

Findings, one line per CONFIRMED id with its v3 line.
plan-compliance-inc-1#1 v3:59, 113, 137-139, T38 266. #3 v3:74-75, 250, 295. #4 v3:463-482 (section 14), 484-485 (section 15), 11-12.
plan-compliance-mobile-90#2 v3:137-139, 59, 113. #3 v3:467, 113, T3 231. #5 v3:450, 455, 480.
plan-compliance-mobile-98#2 v3:59, 137. #3 v3:484-485. #4 v3:104, T35 263. #6 v3:53 (closeReframe 900, mock :3322); skipOut not added, ruled below.
plan-compliance-mobile-99#2 v3:139, T38 266. #3 v3:450, 455. #4 v3:54 (listOut 300, mock :8421); skipOut not added, ruled below.
plan-compliance-ms-1#2 v3:138, T37 265. #3 v3:55, 473. #4 v3:450, 455, 480.
plan-compliance-plan-protocol#1 v3:466 (section 14 item 3), 129, T18 246, and the card note. #2 v3:468, 59, 137. #3 v3:54-55.
plan-compliance-surface-136#2 v3:458. #4 v3:450, 455. #5 v3:263, 104.
plan-engineering-eng-all#1 v3:15. #4 v3:T32 260 (buildFrame.property, C2 277). #6 v3:149.
plan-error-paths#2 v3:98, 216, T12 240. #3 v3:106, T42 270, 129.
plan-ux#2 v3:97, T13 241, T1 and T2 229-230 (no skip output). #4 v3:425-426, 135.
integration#1 v3:138, T16 244. integration#2 v3:63, 262 (T34), 299 (F10 row, C4), 251 (T23: S9 unchanged), 303 (S9 kept unchanged); the number-set row is gone and no line names :157-164 or the number set. integration#3 v3:105, 58, 63. integration#4 v3:187, 253. integration#5 v3:298, 176-183, 190; F21 kept at 174, ruled below. integration#6 v3:188, 253. integration#7 v3:76, 461, 475. integration#8 v3:319, 119.
reality-check#1 v3:93, 86, T11 239. #2 v3:141-142, 218, T39 267. #3 v3:124, T7 235. #4 v3:136, T41 269. #5 v3:136, 419, 78, T15 243. #6 v3:140, T15-T16 243-244, 421. #7 v3:107, 129, T18 246. #8 v3:429, 434.
regression#1 v3:239, 93. #2 v3:110, 131, T9 237, T8 236. #3 v3:116, 115, 264, 297. #4 v3:134, T14 242. #5 v3:114, 133, T27 255. #6 v3:141, T39 267. #7 v3:135, 99, 148, 472. #8 v3:55, 97, 473. #9 v3:87, T40 268. #10 v3:89, 165.

Design rulings, each checked in the plan's own text.
- D1 v3:93, 85-86, T11 239, 469. D2 v3:110, 131, T8-T9 236-237. D3 v3:115-116, 128, T36 264, 470. D4 v3:134, T14 242. D5 v3:114, 133, T27 255, 221, 479. D6 v3:141-142, T39 267. D7 v3:135, 99, 148, 427, 472. D8 v3:55, 87, 97, T13 241, T40 268, 473. D9 v3:59, 113, 137-139, T37-T38 265-266, 468. D10 v3:63, 105, 58, 319, 262 and now also 251 and 303 (the S9 half is folded). D11 v3:74-76, 250, 461, 475; counts agree at 74, 250, 294 (57 to 81), 310 (25 slice lines), 247 (BC2 plus 24), 75 and 295 (SCREEN_CONTENT_KEYS plus 25, SHELL 4 to 5). D12 v3:124, 136, T7 235, T41 269, 78. D13 v3:140, 244, 421, 476. D14 v3:106-107, 129, T18 246, T42 270. D15 v3:429, 434, 478. D16 v3:284-285, 378, 387; the plan expects 314,500, 500 under the 315,000 stop-and-report line, registered 285,000 / 315,000 / 345,000 unchanged, commit sums 8,000 to 314,500 add up.

The first check failed on four items; they are now in, each read on the corrected v3 line.
1. Number set (integration#2): v3 section 7 has no row for the number set at buildScene.logic :157-164 (the row is deleted; sections 7 rows now v3:293-303). T23 at v3:251 reads :71 still 39790 and S9 unchanged and green with the new phone groups. v3:303 and 167 agree. IN.
2. T26 (v3:254) now reads markXmlOf and wordmarkParts exported, with no closing clause; T14 (v3:242, C5 at 281) carries the brand line assertion with wordmarkParts, markXmlOf and build.report_name; 2.13 BA9 and BA14 row (v3:180) says BA14 deleted at C4 and its brand line assertion moves to T14 at C5; BA23 (v3:184) still covers the corner mark at C4. IN.
3. T6 (v3:234) reads the label and word text sizes x0.92 at width 360, nothing from the closing; T41 (v3:269, C5 at 281) carries closeHead and closeNum x0.92 at width 360. IN.
4. stillFrameOf row (v3:162) now reads :395, matching 2.1 line 38 and the code. IN.

Rulings on the planner's own departures, unchanged from the first check and still accepted: skipOut 220 not added (v3:55, 473), consistent with D8, mock :8413 cited and undo recorded; F21 kept (v3:174); BA23 and cover.wordmark kept (v3:60, 184); BC5 kept; size 314,500 disclosed with the E2 route (v3:284-285, 464).

Other checks.
- No REJECTED finding is folded (own-line word, checked skip gate, loaderOf length, press hold, canaries, feature flag, spring, groupDigits all absent). Nothing is cut or deferred (RR-1221); acceptance 8 has its owner and close step at v3:450, 455, 480.
- Tests T1 to T42 each sit in one commit row; the commit sizes add up; the 2.13 table, section 7, sections 10 and 11 and the failure-path block (v3:216-224) agree with each other. Every one of the four edits sits in a commit that can pass it.
- No line number I cited in the first check is misleading in v3; the v3 numbers above replace them (every number after the deleted row is one lower).
- The code cites hold at the head. All 73 cites of GROUNDER-PLAN.md were re-read at 3dfff7973 by script (quote present on the line, 20 or more characters, no double quote, backtick or asterisk, unique, line occurs at most 3 times): 0 problems.
Verdict: PASS
Plan: task-572 sha256:5082e94c3360
