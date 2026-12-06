### reality-check#1 LOW: The plan keeps every other line of backlog-lane.mjs unchanged, but the comment at scripts/analysis/backlog-lane.mjs:172 cites "137_mcqueue.md:218" for the 7.4 merge sentence. The plan's section 3(b) inserts two lines after :154, so 7.4 moves to :220 and 7.5 to :223.
- scripts/analysis/backlog-lane.mjs:172: "// task-509 C2 (plan section 1(c)): the board-merge sentence of Spec 137 7.4 (137_mcqueue.md:218), in every brief; L3 reads it from 7.4 ..."
- It is the only cite to a 137_mcqueue.md line above :154 in scripts, src, .cursor, docs/specs or CLAUDE.md. A grep of those paths found no other.
- The plan's "Nothing else in the file changes: not the :166 comment ..." does not mention it. The cite goes stale after the change.
- No test reads it. The effect is a stale comment only. Either leave it and say so, or change it, which then edits a second line of the script that the card did not name.

### reality-check#2 LOW: The card's own Definition of Done cites are stale. The plan does not repeat them, and its own cites are correct, so this only matters if the DoD text is copied into the task or the close-out.
- 08_agents.md:462 "Every lock is proven in BOTH directions" is really :500. Line 462 is a Roster Manager table row.
- 08_agents.md:490 "Red tests first, then the code, through the real hooks." is really :528. Line 490 is blank.
- 08_agents.md:505 "Every reply ends with one line" is now :545 (TKT-2). Line 505 is "### 11.5 Roster consequences".
- 124a_step_standard_policy_appendix.md:988 "no change adds a tool, field or rule its card or ruling did not name" is really :992 (row R-IZ). Line 988 is row R-IV.
- 137_mcqueue.md:109 "A ruling enters a row as a verbatim dated note." is really :125 (Rule 10). Line 109 is "**Rule 6. A weekly snapshot...**".
- 137_mcqueue.md:84 "The status line changes in the same commit as the work" is really :98 (Rule 3). Line 84 is a status-line format row.
- 137_mcqueue.md:63 "The work landed and the evidence exists" is really :77 (the DONE row of the status table).
- Still correct: .cursor/MCBYLAWS-QUEUE.md:107 "Quote the rule first", .cursor/MCBYLAWS-QUEUE.md:104 "Each task names the ones it serves", CLAUDE.md:32 "Never declare a task done until", scripts/analysis/rule-lists.json:54.

### reality-check#3 NIT: Plan section 1 quotes RR-0539 as "A small fix card through a lane: the three one-line changes, the full suite". That is a truncated quote, not a full one.
- MORNING-DECISIONS.md:2783 reads: `"accepted - A. A small fix card through a lane: the three one-line changes, the full suite, then one push carrying the fix and both cards (my recommendation; ...)"`.
- The plan's text stops at "the full suite" with no "..." and no closing mark that it is cut. The words are all there and in order, so it is accurate as a partial quote.

### reality-check#4 NIT: Plan section 7 step 7 and the Known traps say the lanes' state is "RUNNING" and that their merge-base diffs are empty. I confirmed the diffs and the RUNNING status. I did not confirm the plan's claim that the three lanes have "launched" in the sense RR-0821 means.
- backlog/tasks/task-512*, task-130* and task-503* each have `status: RUNNING` at the board HEAD.
- `git worktree list` shows Buildo-wt-mcapp512 a8276c9b5 [wf2/mcapp512], Buildo-wt-mcengine130 af14cb2b0 [wf2/mcengine130] and Buildo-wt-mcreport503 968fdeed1 [wf2/mcreport503].

### Checked and found true
- Board HEAD is b47ab56b1, as the plan says.
- Lane branch diffs: `git diff --stat HEAD...<branch> -- scripts/analysis/backlog-lane.mjs docs/specs/00-architecture/137_mcqueue.md src/tests/backlog/backlog-lane.logic.test.ts` printed nothing for all three branches.
  - wf2/mcapp512 (tip a8276c9b5) merge-base is 04abf9b2b.
  - wf2/mcengine130 (tip af14cb2b0) merge-base is bb923a237.
  - wf2/mcreport503 (tip 968fdeed1) merge-base is b47ab56b1.
  - So no running lane changes any of the three files.
- Rulings in ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:
  - RR-0819 heading is at :4320 and the verbatim quote at :4321. The quote matches the plan, including the cites to 137_mcqueue.md:154, :218 and :221.
  - RR-0820 verbatim "frozen yes - lane merges yes" is at :4327. The "Ruled (1)" text is at :4329 and matches the plan's quote.
  - RR-0821 verbatim "let's run it and get this right." is at :4332. The ruling about the lean set and folding after 512, 130 and 503 is at :4334.
  - RR-0539 heading is at :2779 and the operator's words are at :2783.
- Spec 137 lines:
  - :125 is "**Rule 10. A ruling enters a row as a verbatim dated note.**"
  - :154 is the 2026-12-02 dated note, and its practice (1) ends "the orchestrator sends rulings as text and makes the board merges into the lane;". Practices (2) to (4) follow on the same line.
  - :155 is blank and :156 is "## 5. The weekly snapshot". After the plan's insert (one blank line plus the note), "## 5." would sit at :158.
  - :218 is §7.4. It holds the plan's quoted phrases "A running lane merges another lane's fold before its own close only when that fold touches none of its covered paths", "it merges a named board commit, never the latest tip", and "A merge of a named board commit into a lane, whoever makes it".
  - :221 is §7.5 and contains "After a push every running lane merges the pushed tip before its next station run".
- 08_agents.md:500 "Every lock is proven in BOTH directions" and :528 "4. (MCINC-4, M-491) Build on the tip. Red tests first, then the code, through the real hooks." are as quoted.
- 124a_step_standard_policy_appendix.md:992 is the R-IZ row and contains "(1) no change adds a tool, field or rule its card or ruling did not name".
- scripts/analysis/backlog-lane.mjs:
  - :166 is the comment, :167 is `const PRACTICE_LINES = [`, and :168 is practice 1.
  - :216 is `extra: [ticket, MODEL_LINE, ...PRACTICE_LINES, MERGE_LINE, ...`.
  - The "Old:" string `the orchestrator sends rulings as text and makes the board merges into the lane.',` matches the bytes of :168 exactly. A grep with the full trailing `',` anchored at end of line returned a count of 1.
  - The old clause appears in only two places outside docs/reports and backlog/tasks: backlog-lane.mjs:168 and 137_mcqueue.md:154. backlog-fold.mjs:207 is an R6 refusal that says "merge the board ..." and does not name who merges, as the plan says.
- src/tests/backlog/backlog-lane.logic.test.ts:
  - :397-405 is case L2. :399 pins only 'Lane practice 1 (RR-0679, RR-0683; Spec 137 note 2026-12-02): after launch only the lane writes its card file'.
  - `fs` (:7), `path` (:9) and `ROOT` (:10, from ./helpers) are imported. L3 at :407-413 already uses all three on the same spec file.
- src/tests/backlog/backlog-brief.logic.test.ts:138 is the KT1 test of the 7.6 lines, capped at 1..15. :325 is the SP3 find on 'Dated note 2026-12-02 (M-246, prior text kept; task-483 item 5a' with `toContain('(4) the orchestrator runs the station suite')`. Both survive the plan: the 12-02 note is kept and 7.6 is untouched.
- Red before, green after, reasoned from the code:
  - Before the change, the brief holds only the old clause. The new `toContain('the orchestrator sends rulings as text; the lane makes ...')` fails at the first new assertion.
  - After the change, the new :168 string contains that exact substring. It does not contain 'makes the board merges into the lane', because the new clause reads "the lane makes the board merges into its own worktree". No other brief line (MERGE_LINE at :173, practices 2 to 4) holds that phrase.
  - The L2 :399 head assertion is still true after the change.
  - The note assertions would pass after the change. The plan's note line starts with "Dated note ", contains "task-515" and "RR-0820", and holds the quoted new clause verbatim.
  - No existing line of 137_mcqueue.md contains "task-515", so `.find()` selects only the new note.
  - The L3 7.4 regex and the 12-02 note for SP3 are unaffected.
- The plan's dated note follows the form of the existing notes. Compare :152 and :154: "Dated note <date> (M-246, prior text kept; <card/lane>; operator, verbatim, RR-xxxx, `~/Buildo-scratch/...MORNING-DECISIONS.md:NNNN` "<quote>"): ...". The plan's note matches that form. The dated-note builder at scripts/analysis/backlog-decision.mjs:64 uses the same opening, `Dated note ${date} (M-246, prior text kept; ...`. Notes sit on their own line with a blank line between them, as the plan has it.
- The plan cites "RR-0820" in the note and quotes "frozen yes - lane merges yes" correctly.
- Rule-lists: scripts/analysis/rule-lists.json:54 is `"queue-137": { "file": "docs/specs/00-architecture/137_mcqueue.md", "whole": true, "generated_by": "hand-written" }`, so the whole-file review-list claim is true.
- The old clause appears in backlog/tasks/task-483, task-491 and task-509 and in docs/reports. I did not enumerate every docs/reports file. They are records outside the three files.

UNVERIFIED: whether the plan's full list of docs/reports files that quote the old clause is complete. I did not enumerate them. I did not check the plan's hook, station or lane-guard claims, such as "lane-guard B6" and the "Trailer: Task: task-515 only" form. I did not run any generator or hook.

STATUS: DONE