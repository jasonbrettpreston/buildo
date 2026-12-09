# mcphone532 (task-532, MF-131): BUILT

Status line (Spec 137 rule 3): mcphone532 lane · task-532 BUILT · work a6b720194 (STATION PASS), review round 1 ruled by Sonnet-Rule-O532 (3 LOW pile, 4 REJECTED), closed; fold waits on rule R5 (task-97).

## Commits (wf2/mcphone532)
- 5f4935974 commit 0 (prereg-MF-131-1, round 266; MF-131 panel)
- 77ad4de34 C1 red (16 failed, 84 passed on the HEAD code)
- 5098d8863 commit 0b (prereg-MF-131-2, round 268, without FE-46; RR-1017)
- a6b720194 C2 green (the code and the generated outputs); STATION PASS (run a6b720194-20261209-104709, every step rc=0)
- 4ca7fbdd1 STATION.pass record
- 9e15bff78 output review round 1: inputs and outputs, FINDINGS.md, TASK, context-r3.md

## Review round 1
The lens was code-review, run once per part. Part 1 has 3 findings and part 2 has 4: 7 in all (MED 3, LOW 4). Both outputs end with "VERDICT: PASS on code correctness".
The first run of part 2 had no VERDICT line, and the close check refused the commit. I ran part 2 again with the same command, and the tool's new output replaced the old one.
The findings are listed in docs/reports/lanes/2026-12-09/mcphone532/FINDINGS.md. None is triaged or folded: the separate grounder rules first.

## Homes of the later items in section H (RR-1018; route ruling route-p532-homes.txt)
Where PLAN-532-v3 section H speaks of a separate or later card, those items now have homes on existing cards:
- task-132: the page-table items (legal-line order, the footer legal sentence, "Report" in amber, the "Not yet estimated" word).
- task-525: the three box frames (lot-size box, About this lot box, Add lot size sheet frame) and the cover shadow question.
- task-510: the loading cover and its hand-over to the page cover.
The board card is not edited for this.

## Deviations (card dated notes; route-p532-fe46.txt section 4)
1. The cover has no card shadow. The report-colours root pin stays, and this is the question for the operator walk (now on task-525).
2. reportScreen.mount.behaviour.test.tsx is on the Files line (added in 5098d8863).
3. The tiles keep flex-wrap.
4. The C1 cover test had a query bug, corrected in C2. A red-evidence note records it.

## Output review round 1, ruled (grounder Sonnet-Rule-O532; GROUNDER.md placed unedited by the save tool, committed in edc9dcb73)
- REJECTED: out-code-review-p1#1, p1#3, p2#1, p2#4.
- CONFIRMED LOW and piled: out-code-review-p1#2, p2#2, p2#3. TRIAGE.md has the three lines; check-lane-close.mjs --outcomes checked 3 ids with exit 0.
- No MED stands. There was no code or test fix, so no round 2. The four deviations are ALLOWED (route-p532-fe46.txt).

## Owed (not lane work)
- The operator walk (acceptance 7) against B5. At the walk, the cover-shadow question goes to the operator; its home is task-525 (RR-1018).
- The fold waits for task-97 to leave the review window (rule R5, the props goldens; card section E). After the fold, task-485, task-132, task-520 and task-525 re-read the shared hand files.
- The orchestrator writes the MF-131 queue row on the board (Definition of Done 6).
