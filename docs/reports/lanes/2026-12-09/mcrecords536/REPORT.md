# REPORT: lane mcrecords536, task-536 (RECORDS.STANDARDS), record card

Status line (Spec 137 rule 3): BUILT · task-536 · lane mcrecords536 · launched by backlog-lane.mjs · not folded

## What landed (worktree /Users/brettpreston_macmini/Buildo-wt-mcrecords536, branch wf2/mcrecords536, base 8292d27de)
- e998fc18f S1, the pre-registration, committed alone (the task-526 S1 form of c166521f8): the launch context file docs/reports/reviews/task-536/context-r1.md (sha256 46dcd4507e1f) and the card with the pre-registration note. 2 files.
- 49c2b7226 S2, the notes: texts A (FE-42), B (FE-39), C (FE-06), D (FE-64) in Spec 135 and E (Spec 126 section 11a.7, new paragraph at :887 after the MF-124 note), <NNN> = 536, written 2026-12-09; Spec 136 regenerated. 4 files.
- Both commits carry Task: task-536, Operator-Ruling (RR-1006 MORNING-DECISIONS.md:5340 and RR-1007 :5346, with the verbatim quotes), Spec-diff and the session attribution line. Hooks ran (GATE OK, POLICY CHECKS OK); no hook bypassed.

## Quote check (before S2)
Every operator quote of texts A to E found character for character with grep -F (script: node, reading the card's NOTE TEXTS block): MORNING-DECISIONS.md RR-1006 :5340, RR-1007 :5346, RR-1005 :5335, RR-1002 :5317, RR-0991 :5253, RR-0995 :5275, RR-0877 :4619 (both), RR-0632 :3235 (both), RR-0986 :5225 ("3. yes"), RR-0874 :4613, RR-0920 :4752, RR-0964 :5087, RR-0996 :5281, RR-0997 :5287, RR-1000 :5305 ("3 y"), RR-1001 :5311 (items 3, 4, 6), RR-0937 :4893, RR-0940 :4909, RR-0934 :4876, RR-0943 :4924, RR-0762 :3969 ("D2 yes"); the R-IMG remark at ~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1144. Also checked (not operator words): Spec 126:863 "there is no carousel, no dots, no swipe" and "0-1 b"; mock B-draft-v4-candidate-5.html "House: Cost to Build" :1346, "Garden suite: Cost to Build" :1348, "Laneway Suite: Cost to Build" :1388, the Sources sentence :1602, "1 / 4" :1101 (split by a span tag). No mismatch; nothing repaired.

## STOP conditions: none hit
- generate-surface-handbook.mjs --write then --check: exit 0, 67 rules; no throw.
- scripts/surfaces/_schema/surface-rule-map.json sha256 518d58daf2dc before and after; not in the diff.
- Spec 136: only the Status lines of fe.06 (+3 to +4 dated notes), fe.39 (+5 to +6), fe.42 (+1 dated note, none before), fe.64 (+2 to +3) move; header still "Rules rendered: 67 ... 19 OWED".
- parseRegisterRows (scripts/analysis/mcbylaws/cite-parse.mjs:98) on Spec 135 before and after: 67 rows, 0 differences in status or lock list (FE-39 stays OWED; no new lock path).
- No new reading anywhere; the FE-39 reading dated 2026-12-09 (lane mcrecords526) is still the last note, unedited. The restated FE-39 reading is not landed (owed to the other-pages handbook card, 2026-12-10 or later).

## Points for the grounder (facts, not rulings)
1. The 2026-12-08 FE-39 note (prior text, kept) ends "The reading is restated by the next note." With B inserted, the note right after it is now B; the reading it means follows B. Not edited (prior text kept); recorded in the card S2 note.
2. AC #7 ("runs within one part of about 80,000 characters") cannot hold: the review diff from check-lane-close.mjs --review-diff is 92,994 characters, of which Spec 135 alone is 81,973 (the four long rows printed old and new, plus three context rows each side). lens-input split it into 3 chunks (126 / 135 / 136), giving surface-136 15 parts, plan-protocol 6, engineering eng-all 18. The close check has no part cap (scripts/hooks/check-lane-close.mjs:123-165 checks coverage only).
3. Compliance lens on eng-all was not run: the brief's "Files to produce" names out-compliance-surface-136 and out-compliance-plan-protocol only, and the task-526 precedent folder holds no out-compliance-eng-all; eng-all is reviewed by the engineering lens (as task-526). If the orchestrator wants a compliance pass on eng-all too, lens-input --list eng-all makes 18 more parts.
4. Station: not run (asked of the orchestrator; the test stack is busy). AC #7 also asks for a station pass on the last work commit 49c2b7226; it is owed before close.
5. Owed elsewhere (unchanged by this card): the page table footer report-page.json:451 still says the Sources sentence is left off (text D says a build card follows); RR-1009 not in this card.

## Review round 1
- Context: docs/reports/reviews/task-536/context-r2.md (written by backlog-brief.mjs before the lens inputs).
- Diff: /Users/brettpreston_macmini/Buildo-scratch/lanes-20261209/mcrecords536/review.diff (check-lane-close.mjs --review-diff task-536).
- Folder: docs/reports/lanes/2026-12-09/mcrecords536/ (TASK, in-/out- pairs, FINDINGS.md). Findings untriaged; grounder owed.
- Commits: cace26a10 (round 1 inputs: TASK, 39 in-* files, context-r2.md, card note), d3b94ccab (39 out-* files unedited, FINDINGS.md, card note).
- Findings: 78 (2 CRIT, 5 HIGH, 24 MED, 46 LOW, 1 NIT, by the lens's own severity word). The two CRIT lines (out-compliance-plan-protocol-p3#1, -p5#1) say in their own text that no clause is violated. Recurring themes for the grounder: Spec 136 still prints the old fe.06 / fe.64 headlines (route ruling question 4, open point (h)); report-page.json:451 contradicts text D until a build card; RR-0873 and RR-0938 cited without verbatim quotes (the card's "Not yet checked"); the 2026-12-08 FE-39 "next note" wording (point 1 above); AC #7 size.
- Not fixed, not folded: nothing changes before the grounder rules.

## Paths
- Report: /Users/brettpreston_macmini/Buildo-scratch/lanes-20261209/mcrecords536/REPORT.md
- Review folder: /Users/brettpreston_macmini/Buildo-wt-mcrecords536/docs/reports/lanes/2026-12-09/mcrecords536/ (FINDINGS.md, TASK, 39 in/out pairs)
- Context: /Users/brettpreston_macmini/Buildo-wt-mcrecords536/docs/reports/reviews/task-536/context-r2.md
- Diff: /Users/brettpreston_macmini/Buildo-scratch/lanes-20261209/mcrecords536/review.diff

## Grounder, folds, station, merge, close
- Grounder Sonnet-Rule-O536 ruled round 1 (GROUNDER.md, committed 0ef0aa4cf): 10 CONFIRMED (2 MED, 8 LOW), 68 REJECTED (both CRIT lines), 0 CONFLICT. Its points 1 to 5: AC 7 met under Spec 137 line 209 (F1); the eng-all list was reviewed by the engineering lens set; the 2026-12-08 FE-39 pointer needs no change; the CRIT lines are form artefacts; the old headlines and report-page.json are owned elsewhere (F3).
- Folds (card only, no spec text, no round 2): 265692141, F1 (AC 7 sentence replaced, quoted) and F3 (owed elsewhere: RR-1007 search and others and the RR-1011 answers to the other-pages handbook card; the mock aside; fe.06, fe.64, fe.42 headlines to the small handbook code card; report-page.json :450 and :451 to a build card).
- F2: STATION PASS on 265692141 (contains 49c2b7226), run by the orchestrator through the push station; pass file ~/Buildo-scratch/push-station/pass/265692141daff36d2e4ba00bee53e64c29339f04.pass; result line on the card (296c3ee60).
- TRIAGE.md: 8 LOW pile; out-compliance-plan-protocol-p4#1 fixed:265692141 (the card); out-compliance-surface-136-p5#1 task:task-132 (296c3ee60).
- fd69f4dc7: merge of wf2/board 138070cbe into the lane (route ruled by Sonnet-Rule-O536, check-lane-close.mjs:1108): no conflict, 59 files under backlog/ and docs/reports/reviews/ only, so the task-132 note naming p5#1 is readable. After it: generate-surface-handbook --check up to date (67 rules; header 67 in force, 19 OWED); --review-diff task-536 is 92,994 characters, byte-identical to the round 1 diff; --outcomes checked 10 ids, exit 0.
- Close: status BUILT through the backlog CLI in the closing commit (records only). Not folded.

STATUS: BUILT · task-536 · lane mcrecords536 · not folded
