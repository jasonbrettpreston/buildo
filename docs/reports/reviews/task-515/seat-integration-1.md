### integration#1 MED: The two inserted lines (blank + new note) move every line of Spec 137 after :154 down by 2. The plan checks that nothing pins the sentence, but never checks what cites or reads those later line numbers. Several live records do.
Evidence (read-only, wf2/board b47ab56b1 unless a branch is named):
- docs/specs/00-architecture/137_mcqueue.md:155 is blank and :156 is "## 5. The weekly snapshot". After the edit 7.4 (:218) becomes :220, 7.5 (:221) becomes :223, 7.6 (:223) becomes :225, and the file goes from 238 to 240 lines.
- `git grep` of branch wf2/mcengine130 shows docs/reports/reviews/task-130/GROUNDER-PLAN-r1.md:24, :28, :41, :53 and :55 citing 137_mcqueue.md:212, :218, :221, :227 and :238. Each has a quote that must sit on that exact line.
- Branch wf2/mcreport503 shows docs/reports/reviews/task-503/GROUNDER-PLAN-r1.md:47 citing 137_mcqueue.md:236.
- The task-130 card cites 137_mcqueue.md:227. The task-498, 495, 501, 505, 509 and 132 cards cite :209, :215 or :218.
- scripts/hooks/check-lane-close.mjs:62 (`readRepo` reads `:path`, then `HEAD:path`) and :473-480 (`cited.includes(q)` else "the quote is not on <file>:<line>") re-check a cited line against whatever tree the lane holds at the time. Once the board fold of task-515 is merged into a lane (137_mcqueue.md:218, "A running lane merges another lane's fold ... only when that fold touches none of its covered paths"; :221 "After a push every running lane merges the pushed tip"), any grounder file of that lane that cites a 137 line of :155 or later fails that check.
- check-lane-close.mjs:838 re-runs `grounderErrors` on GROUNDER-PLAN.md. That is in the launch-gate branch; at close :1109 only calls `planOnBoard`. So the plan grounders are most likely safe. The output GROUNDER.md of lanes 512, 130 and 503 (:747) is not yet written, so I could not check it. UNVERIFIED.
- Precedent for a fix that shifts nothing: the 2026-12-04 addition (task-498, practice 4) was appended inside the :154 line (`Dated 2026-12-04 (task-498; RR-0751, verbatim "yes to both"): (4)` is in :154). Appending the task-515 note to that same line keeps :155 onward in place. The plan's own test, `.find(l => l.startsWith('Dated note ') && l.includes('task-515'))`, and SP3 (src/tests/backlog/backlog-brief.logic.test.ts:325, which takes the first line starting with the 2026-12-02 prefix) would both still pass. The cost is a longer :154 line.

### integration#2 LOW: A cite of 137_mcqueue.md:218 in a file the plan edits goes stale, and the plan says nothing else in that file changes.
Evidence:
- scripts/analysis/backlog-lane.mjs:172: "the board-merge sentence of Spec 137 7.4 (137_mcqueue.md:218)". After the +2 shift 7.4 is at :220.
- Plan section 3a says "Nothing else in the file changes".
- The card's own Description cites :218 and :221, and the task-509 and task-498 cards cite :218. Cards are records, so only the code comment matters.
- No test reads these comment cites. L3 (src/tests/backlog/backlog-lane.logic.test.ts:408-410) reads 7.4 by regex, `/A merge of a named board commit into a lane, whoever makes it,[^\n]*/`, not by line.
- The comment goes stale only if finding 1 is not taken. Appending to :154 (finding 1) avoids it.

### integration#3 LOW: The card's stated reason for the fold order ("Spec 137 is a whole-file review list (rule-lists.json:54)") no longer holds in the tree.
Evidence:
- scripts/analysis/rule-lists.json:54 only defines `queue-137`.
- Line :173 ("Spec 137 (queue-137) and doc-17 (orchestrator-doc17) are off this row too, so no row att...") and :268 (`output_off` names queue-137) show no row attaches it.
- src/tests/backlog/rule-lists-table.logic.test.ts:474: `for (const l of ['queue-137', 'orchestrator-doc17']) expect(r.lists, ...).not.toContain(l)`.
- Plan section 9 agrees (queue-137 is not attached), so plan section 9 is right and the card's Order paragraph is stale. The real exposure of a Spec 137 change to lanes 512, 130 and 503 is the line-cite shift in finding 1, not a rule list.
- The "fold after 512, 130 and 503 have launched" ordering is still sound. I confirmed that `git diff` of the merge-base to wf2/mcapp512, wf2/mcengine130 and wf2/mcreport503, limited to the three paths, is empty.

### integration#4 LOW: 00_system_map.md row 137 stays unchanged only if the new note holds no backticked `src/...` path.
Evidence:
- scripts/generate-system-map.mjs:84-100 falls back to scanning the whole spec for backticked `src/(lib|app|components)/...` and `src/tests/...test.ts` paths when the spec has no "### Target Files" section.
- docs/specs/00-architecture/00_system_map.md:22 currently reads `| 137 | ... | McQueue | — | — | DRAFT |`.
- The plan's note text has backticks only around `~/Buildo-scratch/.../MORNING-DECISIONS.md:4327`, so it is safe.
- Status comes from the header (generate-system-map.mjs:55-58, `> **Status: DRAFT**` at 137_mcqueue.md:3), which is untouched.
- system-map.infra.test.ts runs in .husky/pre-commit, so the commit would refuse if a `src/` path crept in. The plan's section 6 claim holds, but its reason ("reads the spec's number, title and status") leaves out this scan.

### integration#5 NIT: .claude/review-templates/packs/queue.md is a verbatim copy of 137_mcqueue.md:33-176 that does not hold the 2026-12-02 note.
Evidence:
- .claude/review-templates/packs/queue.md:2 reads "Source: docs/specs/00-architecture/137_mcqueue.md:33-176", and the file has 151 lines.
- `grep "Dated note 2026-12-02"` and `grep "orchestrator sends rulings"` on it return nothing, so it was already stale before this card.
- No test or script references `packs/queue`. The only refs under scripts, src/tests and .husky are README.md:130 and :138, which describe packs in general.
- The plan does not need to touch it. Its range cite will be wrong by 2 more lines after the edit.

### Checked and found no problem
- **Practice 1 sentence, one source:**
  - Only scripts/analysis/backlog-lane.mjs:168 holds the clause. It sits in PRACTICE_LINES (:167) and reaches every brief through `extra` at :216.
  - The only other holder is 137_mcqueue.md:154. `git grep -niE "board merge|merges? the board|sends rulings as text"` finds no other live file. backlog-fold.mjs:207 says "merge the board into the lane first" without naming who. MERGE_LINE (backlog-lane.mjs:173) says "whoever makes it".
  - Records under docs/reports and backlog/tasks quote the old clause. None is read by a check.
- **Tests that pin the sentence:**
  - Only L2 (src/tests/backlog/backlog-lane.logic.test.ts:397-405) does, and :399 pins only the head: "after launch only the lane writes its card file".
  - No other file in src/tests names "Lane practice". No snapshot matchers in src/tests/backlog.
  - The brief hash is computed at run time (backlog-lane.mjs:242), and T2 (:274) only compares the printed hash to the file.
  - T1 (:221-231) checks the Opus/Sonnet lines only.
- **Tests that survive the spec edit:**
  - L3 (:408-411) reads 7.4 by regex.
  - SP3 (backlog-brief.logic.test.ts:325) takes the first line starting 'Dated note 2026-12-02 (M-246, prior text kept; task-483 item 5a'.
  - SP4 (:160) and KT1 (:138-143) read sections "### 7.4 Fold" and "### 7.6 Known traps for planners" by heading. Neither changes.
  - The `sectionOf` helper stops at the next `\n#{2,3} `.
  - Every other spec read is a `copyFileSync` of the whole spec into a fixture board (backlog-lane.logic.test.ts:710, backlog-brief.logic.test.ts:134).
- **Known traps hash:** I recomputed the whitespace-squashed sha256 of the 7.6 section (rule-lists.mjs:74-85) with shell tools and got dd765dcdab10. It matches the plan, and 7.6 is untouched, so the hash does not move. The 7.6 item cites point to docs/reports files, not to 137 lines.
- **Plan text re-read:** :154 and :168 match the plan's quotes. :155 is blank and :156 is "## 5.". The text after :154 holds practices (1) to (4), with the 2026-12-04 addition on the same line.
- **Dated-note readers:**
  - Nothing caps or counts dated notes in the spec. The note-prefix greps in scripts, src/tests and .husky found only SP3 above, the unrelated fixture MARKs in spec-notes-1b.logic.test.ts and consumer-parcel-lookup.infra.test.ts, and notes in other files.
  - 137 has 17 "^Dated note" lines (:16 to :198). None contains "task-515", so the plan's `.find(... includes('task-515'))` would find only the new note.
  - mcbylaws-id-ledger.logic.test.ts reads the queue files, not 137.
  - No hook enforces "prior text kept" on the spec.
- **Generated outputs:**
  - docs/reports/generated/rule-lists-by-kind.md has no 137 or queue-137 text (`git grep` returns nothing) and no per-spec hash column. The page --check reads the table, not 137.
  - precommit-budget.json is a timing record.
  - generated-docs.mjs only checks that generated files have owners.
  - spec-split-check covers Specs 119-124 only. Spec 137 is not in its family.
- **Rule-list wiring (plan section 5 claim):** no row attaches queue-137. This is pinned at rule-lists-table.logic.test.ts:474, and rule-lists.logic.test.ts:67-74 asserts the same for the mobile and web paths. Section 9 of the plan is correct.
- **Commit gate for the three paths, trailer `Task: task-515` alone:**
  - mcbylaws/protected-paths.json lists `layer23`, `frontend`, `protected` and `literal_scope`. None matches scripts/analysis/backlog-lane.mjs, src/tests/backlog/backlog-lane.logic.test.ts or docs/specs/00-architecture/137_mcqueue.md. In `protected`, the docs/specs entries name only the 133, 69a, 124a, 131, 131a and 135 files, and scripts/analysis/mcbylaws/** is not the same as scripts/analysis/.
  - gate.mjs:625-639 returns early when no protected change is staged.
  - check-spec-diff.mjs does not trigger. Its TRIGGER_RES are scripts/steps/, scripts/lib/compute/ and `*.descriptor.json`, so no "Spec-diff: N-A" line is owed.
  - check-task-files.mjs:62-69 accepts the three Files-line paths, the task file and docs/reports/lanes/. The precedent commit 3d41d1bb6 ended with `Task: task-509` alone and touched the same three kinds of path (though it also touched mcbylaws/gate.mjs).
- **Spec 137 changes elsewhere:** the merge-base diff of the three paths to wf2/mcapp512, wf2/mcengine130 and wf2/mcreport503 is empty. So the fold cannot conflict with those lanes on these paths. Other RUNNING and BUILT cards that name 137 or backlog-lane.mjs on their Files lines are old cards (task-366, 375, 399 and so on). I did not check whether any of them has a live worktree. UNVERIFIED.
- **Not checked:** the panel-tools/brief.mjs outside the repo (invoked at backlog-lane.mjs:238) could hold a length cap on `extra` lines. The new sentence is longer by about 100 characters. UNVERIFIED. I ran no tests, hooks or generators.

STATUS: DONE