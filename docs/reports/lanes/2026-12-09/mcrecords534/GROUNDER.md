Grounder: Sonnet-Rule-O534
Lane: mcrecords534

Ruled: out-compliance-plan-protocol.txt sha256:d5abf61932db findings:7

out-compliance-plan-protocol#1 REJECTED docs/reports/reviews/task-534/context-r2.md:29 "a card whose evidence does not match stays open and is listed" Tasks 35, 42 and 104 are left open on purpose, and REPORT.md lists them under "For the operator" (35 and 104: A-ST3 ceiling clause and A-ST5b still wait; 42: the record map verifies alignment order 1 only). git diff 55c1dacd5..HEAD shows no status change on the three cards, which is what the card says to do. The finding wrongly treats open as unmet.

out-compliance-plan-protocol#2 REJECTED docs/specs/00-architecture/137_mcqueue.md:77 "The work landed and the evidence exists" Both cards carry evidence. Task-36 names the landing sha 517df6c22, the file docs/reports/loop-records/1/round-85.json and the quoted commit message "loop record round-85". Task-60 names bd1f246cc, quotes its subject and gives the 42 regenerated scorecard files (git show bd1f246cc --stat lists them under docs/reports). That work is a regeneration with no rule line to quote, so the subject line is the landed line. Optional polish, not required: add one scorecard path to the task-60 note.

out-compliance-plan-protocol#3 REJECTED docs/specs/00-architecture/137_mcqueue.md:125 "A ruling enters a row as a verbatim dated note." RR-1000 item 1 ("1. y", MORNING-DECISIONS.md:5303-5305) came after the card text was written. The card's own Implementation Notes carry a dated note, prior text kept, that quotes the Description sentence it replaces ("task-208: not changed; it waits for the operator's word."). The card changes the Description by dated note, and Spec 137 Rule 10 keeps prior text. So no contradiction is left that needs an outcome. The task-208 card was DROPPED with RR-1000 quoted (git diff shows status WAITS to DROPPED plus the note). Acceptance 2 is stale only in the sense the note already records.

out-compliance-plan-protocol#4 CONFIRMED docs/reports/reviews/task-534/context-r2.md:21 "placed only under its Description or Problems section" MED because the notes on m-3, m-6, m-7, m-8 and m-13 carry fresh rulings (RR-1001 items 2, 4 and 5, plus RR-1005 to RR-1007) and a coverage-map status line, beyond S4's overtaken Problems lines. The orchestrator's resume message is not a ruling, and no dated note on task-534 records a basis for the wider content. The RR-1008 Reading names only "S4 and the task-115" notes, and the card's own note (2) cites RR-1008 for S4 and task-115 only. The RR-1008 conditions are met, checked by git diff 55c1dacd5..HEAD -- backlog/milestones. Zero lines are removed. One note line is added per file (two on m-13), each under Problems, or Description on m-13. No front matter, Project objectives, Increment objectives or Objectives line changed. The finding's own point holds only for scope, not for those conditions. Smallest compliant outcome: do not strip the notes, since a strip is a second milestone edit. Add one dated note on task-534 through the card tool. It should record that the orchestrator asked for the rulings to be carried in the milestone notes, say this was not in the card's S4 text and is not a ruling, list the extra rulings carried by id, and say the operator or orchestrator confirms. If they decline, remove only the non-overtaken sentences in a follow-up under RR-1008.

out-compliance-plan-protocol#5 REJECTED docs/reports/reviews/task-534/context-r2.md:32 "Each milestone note keeps prior text and sits under Description or Problems" The four milestones have no overtaken Problems line to note. m-0, m-5 and m-14 have no Problems section at all (their headings run Description, Objectives or Project objectives, Deliverable, Specs, and so on). m-1's Problems lines already carry a dated annotation from the task-316 pass ("text left as found" against RR-0176), so there is nothing new to add. REPORT.md states m-0, m-1, m-5 and m-14 got no note because nothing on them is overtaken, which is the per-milestone statement the finding asks for. The "CoA" and "Cost lines" lines the finding cites are not in m-5.

out-compliance-plan-protocol#6 REJECTED docs/reports/reviews/task-534/context-r2.md:33 "DEAD-CHECK.md lists every dead card, removable or held with its reason" DEAD-CHECK.md exists in the lane report folder, added in commit a99b5f721. Its header gives 221 dead cards: 56 kept back with reasons and 165 removable. It has a "Counts per milestone" table (m-0: 19 dead, 2 held, 17 removable; m-1: 134, 24, 110; and so on) and the command list. I did not recount the 221 against the board, only confirmed the counts and structure. The orchestrator recomputes at removal.

out-compliance-plan-protocol#7 REJECTED scripts/hooks/check-backlog-task.mjs:30 "stage it in its own commit or name it in a Task: trailer" Checked per commit (git show --name-only against git log --format=%B 55c1dacd5..HEAD). Every commit's Task: lines name each card staged plus task-534. 644eb960f has task-36. 3facda6eb has 20 cards (33, 37, 38, 40, 41, 43, 44, 47 to 56, 60, 172, 238). 13b5921e2 has 98, 208 and 504. c12cdecf3 has 213 and 79. 084b52a59 has 115. a99b5f721 and 65cb2922b stage only task-534. Every commit also carries an Operator-Ruling line.

Notes (not verdict lines):
- Only #4 is CONFIRMED, so the lane needs only the one dated note on task-534 described there.
- Tasks 35, 42 and 104 and the owed list are correctly reported as open. The card does not require them to be DONE.
- The S1 count in the task-534 card (Files and S1 lists) includes 35, 42 and 104. REPORT.md S1 line omits them from the DONE list by design.

## Validation
- plan: docs/reports/reviews/task-534/context-r2.md:15-35 (card S1, S4, S5, acceptance 1 to 7) and the card file's Implementation Notes (three dated notes)
- findings: docs/reports/lanes/2026-12-09/mcrecords534/out-compliance-plan-protocol.txt (7 findings) and FINDINGS.md
- descriptors: none
- milestone: backlog/milestones m-0, m-1, m-5, m-14 headings and Problems sections; m-3, m-6, m-7, m-13 note text via git diff 55c1dacd5..HEAD -- backlog/milestones
- exploit: none
- red-green: none
