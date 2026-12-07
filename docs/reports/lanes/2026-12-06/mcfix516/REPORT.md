# REPORT: task-516, lane mcfix516

Status line: task-516 · no queue row · lane mcfix516 · close

## What landed
- 840f5b6c1 (work A, RR-0751, RR-0839): scripts/analysis/backlog-lane.mjs PRACTICE_4 now says the lane runs the station suite on its last work commit with the worktree clean, writes nothing until the run ends, one suite at a time, makes its review inputs only after STATION PASS read with station.sh status, and the orchestrator writes nothing into the lane worktree while the run is live; Spec 137 :154 keeps its prior text and gains one dated note 2026-12-06 at the end of the same line; case SO1 pins the brief and the note. Green evidence e39f02d47.
- 7a09b22d2 (work C, RR-0842): part C whole (scripts/analysis/backlog-fold.mjs windowRefusal and laneLaunchOf, the fold test F3, FO1 and FW1 to FW9, Spec 137 7.4 edited mid-line, red-C-fold.out, the card), committed by a lane error under the subject of the part A evidence commit; the planned subject was "fix(137_mcqueue): the fold waits only for a window lane whose covered paths or close-check settings it changes (RR-0842)". Kept as is (orchestrator; both grounders ruled it compliant). Green evidence 479afaf26.
- 39dda717f (work B, RR-0840 Q1): the three brand images mobile/assets/icon.png, adaptive-icon.png and splash-lockup.png join the exempt key of scripts/analysis/rule-lists.json, each with a shape-only $comment naming brand-images.logic.test.ts (g); the table test moves the count 15 to 18 and adds the named-check case. Green evidence 0dbc8d701. Board copy 0805861e4 (orchestrator), merged into the lane in 5994dc7ce (the card hand resolved in the form of 80ef23f5a).
- ad2391878 (round 1 fixes #1, #3, #5): R5 refuses on an unreadable on-disk card and reads the writer set of the head table and the merged tree together; FW10 and FW12; the FW5e window typed.
- 920fba64c (round 2 fix #3): Spec 137 7.4 names all four Files sources (launch commit, tip, on disk, board head); FW8 pins it.

## Evidence
- Red, each a test-only attempt refused by the pre-commit related run: red-A-SO1.out (1 failed of 132), red-C-fold.out (18 failed of 49), red-B-exempt.out (3 failed of 41), red-r1fix-fold.out (FW10, FW12: 2 failed of 51; the first attempt with FW11 is red-r1fix-fold-with-FW11.out, #2 then ruled unreachable), red-r2fix-FW8.out (1 failed of 51).
- Green: green-A-SO1.out (132 passed), green-C-fold.out (49), green-B-exempt.out (41), green-r1fix-fold.out (51), green-r2fix-FW8.out (51).
- Station: STATION PASS 4ff6d0eb6, 7155eb577 and bb6d2cb23 (~/Buildo-scratch/push-station/pass/bb6d2cb2316eb27fc053c4a4f59d076e2aa5cea6.pass), each run by the lane on a clean worktree (RR-0751); after bb6d2cb23 only records changed (the lane folder and the card: 8db7cbc6c, e7ff1935d, ff311a5b1, 1d134bcf0, 5a0143c4c and this close).
- Current checks before the close (RR-0513): emit-mobile-surfaces --check ok (8 surfaces, 55 goldens), generate-surface-registry --check clean, rule-lists page --check current.
- Stops: 1 (cites at base) held; 4 (backlog-fold.mjs :208-212 and :292) held after part C and after each fix; 5 (end of :218) held in every edit.
- Review: round 1, code-review lens on the whole range (64,283 bytes, one part), 5 findings; grounder Marten-Rule-O516: #1, #3 MED and #5 LOW fixed in ad2391878, #2 and #4 rejected; files kept in ~/Buildo-scratch/lanes-20261206/mcfix516/grounder-r1/. Round 2 on the whole range (67,044 bytes, one part), 5 findings; grounder Vale-Rule-O516b: #3 LOW fixed in 920fba64c, #1, #2, #4, #5 wontfix; files kept in ~/Buildo-scratch/lanes-20261206/mcfix516/grounder-r2/ (e7ff1935d). Round 3, the extra output review pass the operator allowed for this card only (RR-0853, "allow one extra review pass for this card only") after the round 2 fix changed a covered non-test path: the whole range at HEAD (67,137 bytes, one part, ff311a5b1), 4 findings; grounder Reed-Rule-O516c: all four (LOW 2, NIT 2) wontfix, no fix, nothing to the operator. check-lane-close.mjs --outcomes: checked 4 ids.

## UNVERIFIED
- The narrowed R5 applies only from the fold after this card's own fold; this card's fold meets the blanket R5 on the board.
- The review-diff sizes are byte counts (wc -c), not character counts.

STATUS: ready
