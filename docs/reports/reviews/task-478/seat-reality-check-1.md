# Seat: reality-check: task-478 plan (PLAN-478-v1)
Saved by: the orchestrator, from the seat's hand-back message, verbatim. The seat ran as a read-only agent and wrote no file in the repo; no word of the findings below is the orchestrator's.


Basis: I read the task-478 card and plan whole. I re-read check-lane-close.mjs (head comment, :279-292, :384, :495, :525, :613-617, :776-850, :871-919), board-commit.zsh whole, board-ff.zsh:10-16, parseFM (backlog-lib.mjs:53), the test helpers and the two test files at the cited lines. I read .board/board-commit.log for 2026-11-29 08:57 to 10:17. I transcribed the plan's pureStatusMove rule into node (my transcription, not repo code; it lives in the session scratchpad only, outside the repo; the repo was not written, no hook, test or generator was run). I ran it over every modified task-file pair in git history (1691 pairs; 369 finished-to-finished; 272 with a status move), over the three current board copies with a simulated DONE edit, over a no-notes variant of each, and over 13 attack variants. I ran the part (b) zsh expression on sample text with `zsh -f -c`. The plan's central claim holds and the rule passes every real pair. One proof step is wrong (the `tail -1` check), and the "notes created before the Final Summary" shape has no real example. Board HEAD is now e50b5b443; the plan read bf2383fc0. Those two commits differ in none of the hook, board scripts, tests, parseFM or rule-lists.json.

## Checked and clean
- Central claim, real pairs. I ran the rule on every history pair where both copies are finished. 369 pairs: 88 pass; the 281 that fail are same-status real body edits (for example 8ec1e1a7f), which :814 skips anyway. All 19 status-changing pairs pass (BUILT to DONE in 3c43da476, 2e7626e8a x5 and 0ac819862 x12; DONE to BUILT in 1cf77aeb8). All 19 were notes-appended pairs. None added an updated_date line or created a notes section.
- 3c43da476 task-472: exactly the three changes the plan names (status line, updated_date value, blank line plus one note line before the END marker). The rule returns true.
- Current board copies (working tree equals HEAD for all three). Simulated edit: status to DONE, updated_date changed, one blank line plus one note line before the END marker.
  - task-466 (status :6, updated_date :10, notes heading :372, BEGIN :374, END :418, Final Summary :420-456): true. MERGED instead of DONE: true.
  - task-468 (status :4, updated_date :8, notes :444-506, Final Summary :508-542): true. MERGED: true.
  - task-269 (status :6, updated_date :10, notes :376-446, Final Summary :448-466): true. MERGED: true.
  - Each has exactly one whole-line BEGIN, one END and one Implementation Notes heading. All line numbers match the plan.
- No notes section yet: I stripped the notes block from each of the three copies, then simulated the DONE edit with the heading, markers and note inserted before the Final Summary heading. All three return true.
- Attack variants on task-466 return false: title change, extra assignee, Final Summary line changed, Review round 2 line added, AC ticked, plan edit, `status:` line added outside the notes, second BEGIN, END moved below the Final Summary, no front matter. Staged RUNNING returns false. HEAD RUNNING returns false.
- Line cites in check-lane-close.mjs: :797, :798, :800, :803, :808-809 (S3), :811, :814 (the card's :812 is :814), :815, :818, :821-823, :845, :846 all match. So do :871, :894, :902, :918-919, :613-617, :495, :285-286, :384 and the head comment :4-5. rule-lists.json:25-26 and :247 match.
- Board scripts: board-commit.zsh :12, :14 and :15 match, and the zsh script's :4 comment matches. board-ff.zsh:12 writes `WARN uncommitted backlog/ changes; merge skipped` and does not read board-commit.log.
- Log evidence: `commit rc=1` at 08:57:20, 09:07:50 and 09:19:07, then rc=0 at 09:22:41 (3c43da476), 09:24:14 and 09:25:12. Each refused entry is 775 lines. The WARN line holds only the first three lines (GATE OK, step-churn-complexity, generate-template-freeze). The 09:19:07 entry holds 34 `check-lane-close:` lines, and the plan's quoted lines for task-466 and task-468 match.
- Part (b) expression on sample text, run in zsh: a check-lane-close line among noise gives only that line. Five lines with no match give the last three. Two lines give both. Empty output gives empty. A multi-line message keeps only its prefixed lines.
- Tests: the highest numbered attack is 51 (check-lane-close.logic.test.ts:667). ATTACK 1 is at :386, 2b at :393, 10 at :410, the exempt test at :418-421 and S9 at :1353. taskText is at :17-19 and refused() at :213-217. Opts has afterFold and taskFileText, and :118 and :122 use them. board-jobs.logic.test.ts is 51 lines with pair() and job(). helpers.ts run() strips GIT_* and makeProject() is at :103-111.
- The pinned binary is 1.55.3 (`backlog --version`, package.json:144). `task edit --help` lists `-s`, `--check-ac`, `--final-summary` and `--append-notes`. This clears two of the plan's UNVERIFIED items (the flag names).
- Stale cites in the card's DoD: :462, :490 and :505 of 08_agents.md are now other text. :500 (BOTH directions), :528 (Red tests first) and :545 (STATUS line) match. 137_mcqueue.md:77, :78 and :134 match.
- All three cards' last commits (5ba988d7b, 1576f427c, 32696ecff) are on origin/wf1/mb-rulings.

## Findings
### reality-check#1 MED: Proof step 4 says `tail -1 .board/board-commit.log` reads `commit rc=0`, but the last log line is hook output.
- Plan section 8, step 4: "Then `tail -1 .board/board-commit.log` reads `commit rc=0`".
- board-commit.zsh:14 writes `commit rc=$RC\n$OUT` (print -r, so the `\n` is literal on the first line). That puts the full hook output (about 735 lines) after the rc text. I ran `tail -1` on the live log: it prints `POLICY CHECKS OK (commit-msg): 0 file(s)`.
- Why it matters: the proof the card relies on, "the three edits commit", cannot be read the way the plan says, and a person may wrongly judge a good run as failed.
- Fix: replace the check with `git log -1 --stat` showing the three task files, or `grep 'commit rc=' .board/board-commit.log | tail -1`, or "the log's newest line starting with a date is not a WARN line".

### reality-check#2 LOW: The plan claims six real examples of the CLI creating a notes section before the Final Summary heading. No real pair has a Final Summary in the HEAD copy, so that placement is untested.
- Plan section 2: "Seen in 6d5e37ec4 ... f83ee61fa ... before the Final Summary heading when there is one."
- I scanned all 162 history pairs where notes were created. Zero of the HEAD copies hold a `## Final Summary` heading. 6d5e37ec4 has no task-file status pair at all. Finished cards with a Final Summary and no notes section do not exist in the tree (0 of 116 cards that have a Final Summary lack notes). In all 116 cards that hold both, notes come before the Final Summary.
- So for a finished card with no notes, T2's "before the Final Summary" shape matches the canonical order only by inference. My in-memory result for that shape is true, but it rests on the plan's assumed insertion.
- Why it matters: this is low risk today (all three target cards already have notes), and T9's real-CLI run will settle it. But the plan states it as "seen".
- Fix: reword the sentence to "seen with no Final Summary; with one the canonical order puts notes first; T9 proves it", or make T9's second case (a card with a Final Summary and no notes) an explicit requirement.

### reality-check#3 LOW: The rule lets any text inside the notes block change, but the plan, card and T4 describe notes as append-only.
- Plan section 2: "lines appended inside it". Rule condition 6 removes the whole notes block from both bodies before comparing.
- Run on task-466: deleting an existing 2026-11-28 notes line from the staged copy still returns true (also a `status: DONE` line added inside the notes returns true).
- Why it matters: it widens "differs only in the Implementation Notes section" to allow rewriting earlier notes, which hold review-round evidence. The card text says the section may differ, so this matches the card. The plan should say so and not call it an append.
- Fix: say in section 3 and section 5 that notes content is free, or add a prefix check (HEAD's notes inner text must be a prefix of the staged one) and a T4 case for it.

### reality-check#4 NIT: The plan's UNVERIFIED list still includes the CLI flag names, and the head SHA is stale.
- `backlog task edit --help` on 1.55.3 lists `-s`, `--check-ac`, `--final-summary`, `--append-notes`. The "UNVERIFIED: flag names" item can be dropped. The card file is also modified in the worktree, and board HEAD is e50b5b443, not bf2383fc0 (no relevant file differs).
- Fix: drop the flag UNVERIFIED line and name the current board HEAD at fold time.
