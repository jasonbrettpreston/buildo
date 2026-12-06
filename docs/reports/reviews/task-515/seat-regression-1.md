### regression#1 MED: The old clause was written to keep card-file merge conflicts and the "merge before launch or station" step with one owner, the orchestrator. The new wording moves that job to the lane, and no rule or check carries the old guard.
Evidence:
- docs/specs/00-architecture/137_mcqueue.md:154: "(1) after launch only the lane writes its card file, through the backlog CLI in its own worktree; the orchestrator sends rulings as text and makes the board merges into the lane". The clause is one half of a pair. Only the lane writes the card, and the orchestrator does the merges, so the lane never has to resolve a board-side edit of its own card.
- ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3475-3477 (RR-0679): "(1) after launch only the lane writes its card file and the orchestrator does the board merges". MORNING-DECISIONS.md:3495-3497 (RR-0683) names the problem as "card-file conflicts, idle waits for the grounder, and late discovery of failures". RR-0670 (:3431-3433) is the precedent. The orchestrator resolved the card-file merge conflicts in the task-484 and task-486 lane worktrees, "keeping both sides (board date line, lane notes, then board notes)". Item 11 of the 2026-12-01 evening decisions (:3511) records the orchestrator merging origin into lane mcreport484 so the station would accept the lane.
- The guard is not carried elsewhere.
  - backlog-fold.mjs R6 (scripts/analysis/backlog-fold.mjs:207) refuses a fold when the card "was edited on the board after the branch point: merge the board into the lane first". It says nothing about who merges.
  - The commit-time check from 3d41d1bb6 ("whoever makes the merge") judges only the trailers and the combined diff of the merge. The plan itself says this.
  - ~/.claude/hooks/lane-guard.mjs has no merge rule. Spec 137 §7.3 (:210) lists no B-rule that stops a lane running `git merge`.
  - Spec 137 §7.4 (:218) says only that a lane merges "a named board commit, never the latest tip". It says nothing about card-file conflicts.
- The new text "makes the board merges into its own worktree" does not say who resolves a card-file conflict when the board edited the lane's card. Practice 1's first half ("only the lane writes its card file") now makes the lane the resolver by implication, but RR-0820 does not say so.
- Proposed fix: no extra rule. Reword to "...; the lane makes the board merges into its own worktree, of a board commit the orchestrator names, and resolves a card-file conflict keeping both sides". Otherwise record in the plan that the card-file-conflict guard is deliberately dropped (RR-0820 settles who merges, not conflict handling).
Blame: scripts/analysis/backlog-lane.mjs:168 and 137_mcqueue.md:154 both come from 28e5c9a44 (task-483 commit 4, item 5a/5b, 2026-12-01, "the lane practices ... written into Spec 137"). `git log -S"makes the board merges into the lane"` over both files returns only that commit.

### regression#2 MED: Three BUILT cards state the old rule in their own standing lane rules and will contradict the new brief and note.
Evidence:
- backlog/tasks/task-491 - McReport-card-3b-...md:383: "The lane merges no other lane and not the board. The orchestrator makes the board merges into the lane (137:154, practice 1)." The card is BUILT.
- backlog/tasks/task-492 - McApp-card-the-phone-loading-animation-...md:514: "The lane merges no other lane and not the board. The orchestrator makes board merges into the lane (137:154)." The card is BUILT.
- backlog/tasks/task-494 - McEngine-card-A-...md:464: "The lane merges no other lane and not the board." The card is BUILT.
- Plan section 5 lists task-483, 491 and 509 as "records, not changed". It does not mention 492 or 494. It also says "No other ... file states who makes the board merges", which is false for 492 and 494. The census of cards is incomplete and Known trap 4 (cites re-read) is overclaimed.
- These are plan text of finished cards, so leaving them is defensible. But a lane that is relaunched or rebuilt from one of these cards would carry "not the board". The plan should name them as left alone on purpose, or note the stale statement.
Blame: task-509 plan (backlog/tasks/task-509*.md:180) shows the contradiction was already known: "Practice 1 ... says the orchestrator 'makes the board merges into the lane'; 7.4 ... says a running lane 'merges a named board commit'. Both are written and no ruling joins them." 3d41d1bb6's body says "Who makes the merge is not decided here: practice 1 and its 2026-12-02 note are unchanged". Blame for the 7.4 and 7.5 text is bf8e1ed91 (task-493 A3, via `git log -S` on both sentences).

### regression#3 LOW: The new brief says "of a board commit the orchestrator names". That only partly matches the 7.4 text and could be read as a new duty on the orchestrator.
Evidence:
- 137_mcqueue.md:218: "A running lane merges another lane's fold before its own close only when that fold touches none of its covered paths ... it merges a named board commit, never the latest tip". It does not say who names the commit.
- 137_mcqueue.md:221 (7.5): "After a push every running lane merges the pushed tip before its next station run". The pushed tip is the tip, not "a commit the orchestrator names". The new clause fits 7.4 but not 7.5. Section 7.5 is a tip merge by every running lane without any naming.
- The card's acceptance criterion #1 asks for "of a board commit the orchestrator names", so the plan follows the card. But the card text, the brief and the note still do not fully "agree" with 7.5. The plan's claim "as sections 7.4 and 7.5 say" is slightly overstated.
- The lane brief's separate MERGE_LINE (scripts/analysis/backlog-lane.mjs:173) already covers the trailer and `--no-commit` form for "a named board commit, whoever makes it". The wording stays consistent with it.

### regression#4 LOW: The 2026-12-02 note keeps the old text, so the same spec holds two statements of practice 1 until the reader finds the new note.
Evidence:
- The plan keeps 137_mcqueue.md:154 byte for byte and adds a later dated note (Rule 10, :125 "A ruling enters a row as a verbatim dated note"). The plan keeps SP3 (src/tests/backlog/backlog-brief.logic.test.ts:325), which finds that line, green.
- The brief text will say the lane merges. The note at :154 still says "the orchestrator ... makes the board merges into the lane", so the contradiction RR-0819 complained of remains literally in the file, next to the new note. The "prior text kept" form (M-246) is the standing convention, so this is acceptable. The new note should open with words like "supersedes the last clause of (1) above" so a reader of :154 alone is not misled. The planned text says "practice 1's last clause now reads ...", which does this adequately.

### regression#5 LOW: Test L2 gets a new assertion that reads Spec 137 and finds a line by `startsWith('Dated note ') && includes('task-515')`. It is a weak anchor and it adds a coupling to the spec.
Evidence:
- src/tests/backlog/backlog-lane.logic.test.ts:397-405 (L2). Existing assertions at :399-403 are all kept and none weakened. The plan adds, and removes none.
- The `.not.toContain('makes the board merges into the lane')` assertion is sound. It covers both brief variants and is the red-first lock.
- The new spec-reading assertion depends on any line starting "Dated note " that mentions task-515. A later note about task-515 (for example a fold note) would be found first, so the `find` could pick the wrong line. It also uses `fs`, `path` and `ROOT` which the plan says L3 already uses (L3 at :407-411 reads the spec the same way, so this holds).
- The scope is acceptable and the pattern matches L3.

Checked and found no problem:
- Existing L2 assertions (backlog-lane.logic.test.ts:399-403): the head of practice 1, practices 2 and 3, the `--outcomes` text and the station text are all unchanged. The plan only appends to the practice 1 clause, so :399 (which stops at "writes its card file") stays green.
- L3 (:407-411) reads the 7.4 sentence "A merge of a named board commit into a lane, whoever makes it,"; 7.4 is not edited, so L3 and MERGE_LINE (backlog-lane.mjs:173) survive.
- SO1 (:414-421, practice 4) is untouched. PRACTICE_4 (backlog-lane.mjs:174) is a separate constant.
- 3d41d1bb6 (commit-time merge-message check, task-509 C2): it judges a merge "whoever makes it" and its message says "Who makes the merge is not decided here". So its guard (a wrong merge message is refused) is independent of who merges. The plan's claim in the card is accurate.
- Spec 08 (docs/specs/00-architecture/08_agents.md): `grep -n "practice"` finds no statement of practice 1 or of who merges. Line 548 (TKT-5, "lane-to-lane facts go through the orchestrator") concerns facts, not merges. No contradiction arises. The 2026-12-02 practices are recorded only in Spec 137 :154 and the brief (the 28e5c9a44 commit touched 08_agents.md line 231 only for the review-size note).
- Other statements of practice 1: `git grep -i "practice 1"` over docs/specs, scripts, src/tests, .cursor and CLAUDE.md finds only 137_mcqueue.md:154 and :212, backlog-lane.mjs:166-170 and the tests. The planner brief (backlog-brief.mjs) does not restate it.
- scripts/analysis/backlog-fold.mjs:207 ("merge the board into the lane first") names no owner and needs no change.
- lane-guard (~/.claude/hooks/lane-guard.mjs): `grep -i merge` gives no match, so a lane running `git merge --no-ff --no-commit <commit>` is not blocked by any rule I could find. B4 and B5 in Spec 137 §7.3 (:210) cover push, reset, stash, amend, checkout, switch and restore, not merge. UNVERIFIED: I did not read lane-guard.mjs line by line. The grep only shows no "merge" token.
- Spec 137 §7.4 and §7.5 (:218, :221) and the Known traps hash (§7.6) are unchanged by the plan, so the whole-file review-list note in the card holds.
- Other places in Spec 137 that say the orchestrator merges: `grep -i orchestrator.*merge` over docs/specs, scripts, src/tests and .cursor shows only :154 in this area. Hits in docs/specs/00-architecture/plan-protocol.md:42 and the 124a rows concern merging sittings, not board merges.
- The ruling chain RR-0819, RR-0820 and RR-0821 (MORNING-DECISIONS.md:4321-4334) is quoted accurately in the plan, and RR-0820's wording "the lane makes the board merges into a running lane" is what the new clause says.

STATUS: DONE