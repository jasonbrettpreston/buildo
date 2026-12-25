### integration#1 HIGH: The -U0 patch cannot be applied safely to a board that has moved. Any hunk that only adds lines goes in at its stated line number with no check, and the plan's fallback only catches hunks that fail.
Evidence:
scripts/analysis/backlog-fold.mjs:647 "never pushes, never writes queue rows, never runs the station"
scripts/analysis/backlog-fold.mjs:378 "--next takes only --board and --dry-run"
Plan steps C4 and "Conflicts" say both patches are made with git diff -U0 and applied with --unidiff-zero. If a hunk fails, the orchestrator rebuilds that row by hand.

With --unidiff-zero, git apply does not anchor hunks at the file start or end. A hunk with a "-" line is matched by the text of that line, searched outward from the stated line number. So a replaced Status: line still finds its row after a shift. If two hunks match, the one nearest the stated line wins.

A hunk with no "-" line has an empty preimage and matches at the stated line, wherever it is. This is my reading of git's apply code, which I did not run. Pure-add hunks in this patch would be:
- the dated-note lines, if any is cut into its own hunk;
- the new "MB-26 held sub-items" subsection and its rows.

On a moved board these land at the wrong place and `git apply --check` still passes, because nothing fails. The plan's "if a hunk fails" fallback never fires.

The board has already moved: HEAD is 3826e1dfb and the plan was written at 9a0366fe1. Two commits have landed since, though the two queue files are unchanged in them. The orchestrator also adds rows to the queue files at launches and folds, and the next-free-id lines change. The queues put new rows above older ones, so a new row shifts every line below it, including the Status: lines the patch replaces. The plan says MF-165 and MB-124 may be written at any time.

The scratch-index check runs on the unmoved head, so it cannot see this either. After a shifted apply, arm Q (which reads headings only) and the promises check would still pass. The queue tests would too. A note under the wrong row is therefore not caught by any check.

The plan also never says how the patch gets made. Making it needs an edited copy of each queue file. The lane never edits a queue file, and the files are not on the Files line. The paths inside the patch must read a/.cursor/... and b/.cursor/..., or `git apply` will not find the files.

Change the plan to: in C4, make the patch from a scratch copy of each queue file at the merged head, with `git diff --no-index` and the a/ and b/ prefixes rewritten to the .cursor paths. Use -U1 and apply without --unidiff-zero, so every hunk has a context line to anchor it. If a patch with no "-" line in a hunk must stay -U0, put the added note lines in the same hunk as the Status: line they follow. TRUEUP.md records the blob id of each queue file at the patch base. The orchestrator's apply step reads: "if the blob ids at the board head differ from the recorded base, apply with `git apply --check` and `git apply`, then compare `git diff -U0` of the two queue files with the patch ignoring the @@ lines; any difference means rebuild by hand from TRUEUP.md." Also say that `--check` passing proves nothing about placement.

### integration#2 MED: Moving the cards from RUNNING to WAITS changes tool behaviour. Twenty-one landed cards become READY in the board's READY list, and two of them (task-307 and task-308) could be launched with no plan gate. The plan does not say so.
Evidence:
scripts/analysis/backlog-next.mjs:39 "const ready = (t) => !t.draft && ['LATER', 'WAITS'].includes(status(t))"
scripts/analysis/backlog-lane.mjs:69 "if (status !== 'LATER' && status !== 'WAITS') refuse("
scripts/analysis/backlog-lane.mjs:96 "if (gateType === 'build' || gateType === 'fix') {"
scripts/analysis/backlog-next.mjs:103 "RUNNING with no live lane (no worktree on its branch"
scripts/analysis/backlog-fold.mjs:58 "if (st !== 'RUNNING' && st !== 'BUILT') continue;"
scripts/analysis/backlog-fold.mjs:812 "if (t.draft || !['LATER', 'WAITS'].includes(String(t.fm.status ?? '').toUpperCase())) continue;"

What each tool does with a card after the move:
- **Fold tool, live lanes (`liveLanes`):** it only lists RUNNING or BUILT cards whose lane branch has a worktree. These cards have none, so moving them off RUNNING changes nothing there.
- **Fold tool, waiting-cards refresh (`waitingCards`):** it takes LATER or WAITS cards only when docs/reports/reviews/<id>/GROUNDER-PLAN.md exists at HEAD. I listed the review folders of all 29 cards and none holds one, so the refresh ignores them. That plan claim is true.
- **Board lane lines (`backlog-next.mjs --lanes`):** the "RUNNING with no live lane" lines for the 23 old lane cards stop printing.
- **Label lines:** none of the 25 WAITS cards has a LANE- label, so the "next card of this label" lines do not change.
- **READY list (`backlog-next.mjs`):** `ready()` accepts a card in LATER or WAITS whose dependencies are all DONE. These cards enter the list:
  - Twenty cards have `dependencies: []`: task-307, 308, 354, 366, 368, 372, 373, 374, 375, 376, 377, 378, 381, 383, 384, 387, 389, 406, 407 and 411.
  - task-90 depends only on TASK-62, which is DONE.
  - So the READY count rises by 21.
  - task-395 and task-396 depend on TASK-378, which will be WAITS, not DONE, so they stay out. task-236 depends on TASK-235, which is WAITS, so it stays out. task-99 is already ready as LATER.
- **Launch (`backlog-lane.mjs`):** it accepts any LATER or WAITS card. Its plan gate (the check that a reviewed plan is on the board) runs only for type build or fix, and no card has a GROUNDER-PLAN, so build and fix cards are refused. task-307 and task-308 are type record, so that gate is skipped and they can be launched. Their stale @lane- assignees would then be replaced by the take.
- **Waits-on field:** no hook, test or tool requires a "waits on" field or reason on a card in WAITS. Only queue rows must name what they wait on, inside `next`. The only machine-readable ways to wait are the dependencies list and a `when: <id> DONE` line in the description.
- **Dependents:** among the 29, only task-278 is edited without a status change. The cards that depend on a moved card stay not-ready exactly as before, because only DONE counts and only 517, 533 and 91 become DONE.
  - task-99 has dependents task-136 and task-164.
  - task-236 has dependent task-237.
  - task-278 has dependents task-279, 280, 281, 282 and 292.
  - task-375 has dependents task-412, 414, 416 and 418.
  - task-378 has dependents task-395 and task-396.
  - task-406 has dependents task-410, 420 and 422.
  - task-407 has dependent task-410.
  - No card depends on task-517, 533 or 91, and no `when:` line names them. I grepped the card dependencies lists and `when:` lines.

The plan's count is also off. The WAITS moves are 25 cards (task-236 plus the 24 that P1 lists). P1 says 24 and omits task-236.

Change the plan to:
1. Add to Verify-first and to the card note text: "the move to WAITS puts the card in the READY list of backlog-next.mjs; do not launch it until P1 is ruled." Have the lane run `node scripts/analysis/backlog-next.mjs` (read-only) before the first C2 commit and after C3, and copy the READY count and the new READY ids into TRUEUP.md.
2. State "25 cards move to WAITS (P1's 24 plus task-236)" everywhere P1, C1, C2 and C3 count them.
3. Tell the orchestrator, in P1, that task-307 and task-308 are launchable record cards. If the operator does not want any of them launchable, the only machine-readable hold is a dependency or a `when:` line. Both are outside this card's named edits, so put that to the operator as a choice and do not add it by default.

### integration#3 MED: The plan says "the 29 card files have 0 readers". That is wrong. Readers that scan the cards directory exist, and the plan does not name them. None of them trips on these edits.
Evidence:
src/tests/surfaces/mcadopt-cards.logic.test.ts:50 "const files = [...mdFiles(path.join(root, 'backlog/tasks'))"
src/tests/proof-slice.logic.test.ts:46 "every blockedBy task resolves to a task file that is not DONE"
src/tests/surfaces/report-page.logic.test.ts:188 "const OPEN_STATUSES = new Set(['LATER', 'WAITS', 'RUNNING']);"
scripts/analysis/backlog-status-check.mjs:62 "for (const t of readItems(root)) {"

plan-readers finds files by path string, one hop. It cannot see a reader that lists the directory. The real readers are:
- **mcadopt-cards test:** it reads every card labelled exactly McAdopt for a Standard line, M1 to M7 acceptance lines and forward-name sentences in the description. task-278 carries McAdopt. The dependency edit and an appended note leave the description and acceptance untouched, so it passes. task-99 carries only McAdopt-SwitchOn, which does not match.
- **proof-slice test:** a blockedBy task must not be DONE. The blockedBy ids in proof-slices.json are task-266, 267, 287, 123 and 265. None is among the 29.
- **report-page TG3:** every owner id of the committed table must be open (LATER, WAITS or RUNNING, no dead label). The pinned owners are task-135, 262, 276, 277 and 288. None is among the 29. Moving three cards to DONE and others to WAITS cannot trip it.
- **backlog-status-check, backlog-next and backlog-fold:** covered in integration#2 and integration#5.
- **Card-file tests in src/tests/backlog:** they use synthetic fixtures.
- **Check hooks:** check-lane-close.mjs, check-task-files.mjs and check-backlog-task.mjs are covered under their own headings below.

Change the plan to: in "Readers block" and trap 7, replace "0 readers" with "plan-readers lists 0 path-string readers; directory-scanning readers are backlog-next.mjs, backlog-fold.mjs (liveLanes, waitingCards), backlog-lane.mjs, backlog-status-check.mjs, mcadopt-cards.logic.test.ts (task-278 only), proof-slice.logic.test.ts and report-page.logic.test.ts TG3; none of the 29 trips them (read at the board head)". Add those three tests to the station list for the card-edit commits.

### integration#4 MED: The close-refusal note text names a line number per card, and the plan's grouping behind it is not safe. For a lane card, check-lane-close can refuse for a different reason than "no TASK file".
Evidence:
scripts/hooks/check-lane-close.mjs:1369 "if (!L) { errors.push(noLaunchLine(id, full, laneAssign, mv.f)); continue; }"
scripts/hooks/check-lane-close.mjs:841 "holds a TASK file naming exactly ${id}"

Your question 2, both claims in code: 808 and 841 are right.
- **:805 to :808:** closeErrors reads the lane name from the assignees as /^@lane-(.+)$/. With no match, a build, fix or check card is refused, and any other type returns []. The assignees it reads are the staged, HEAD and board copies together (`allAssignees`). task-99 has a bare @lane, which does not match, so a finished word is refused there. Job and decision cards fall through to `return []`. task-517 and 533 are type job and task-91 is type decision, all with no lane assignee. In the moves loop they get no launch commit `L`, so they take the early return. The three DONE moves do pass the close check.
- **:841:** for a card with a lane assignee, `mine` is the lane folders whose TASK file names the card. I checked docs/reports/lanes. The 21 old lane cards whose lane folders exist (BL-MOBILECI, BL-FIXPROJ, BL-FIXFOOT, BL-REPORTOWN2, BL-STN1, BL-COMPLY2, BL-GROUND, BL-FIXSEMI, BL-GATE375, BL-FIXSPECS, BL-VERIFYC, BL-FIXTUNE, BL-HOOKS3, BL-THINROUTE, BL-RULESACC, BL-LEGAL, BL-CFGBOUNDS, BL-MASSING, BL-V2LIST, BL-V2LAYOUT, BL-AREAFACTOR) have no TASK file. BL-R8b and BL-R8c have no folder at all.

But for a card with a lane assignee, check() first looks for the launch commit on the board, and refuses at :1369 with "no launch commit found" and moves on. For cards launched by hand before the launch script, that is the refusal the check actually gives, and it comes before :841. So the plan's note text, which quotes ":<808 or 841>: <no lane assignee | its lane left no report naming it>", may be false for individual cards. The plan marks them TO VERIFY but gives the lane no way to run the close check without staging a finished word.

Change the plan to: change the note text to "the close check (scripts/hooks/check-lane-close.mjs) refuses BUILT or DONE on this card: <reason the lane read>", with the reason being the one the lane traced for that card:
- no lane assignee (:808);
- no launch commit found (:1369);
- no TASK file naming the card (:841).

Per card, the lane runs `git log refs/heads/wf2/board --first-parent --reverse -S<@lane-name> -- <card file>`. It does not run it on a group basis. It records the three-way result in TRUEUP.md, and it never writes a line number it did not read for that card.

### integration#5 MED: The new "MB-26 held sub-items" subsection can trip the promises check. Its heading and its row lines must not begin with an id.
Evidence:
scripts/analysis/mcbylaws-promises/promise-ids.mjs:69 "return head ? line.slice(head[0].length) : null;"
scripts/analysis/mcbylaws-promises/promise-ids.mjs:32 "const at = (line) => /^## /.test(line);"
scripts/analysis/mcbylaws-promises/promise-register.mjs:71 "if (entry === null) { lines.push("
scripts/analysis/mcbylaws/mcbylaws-queue-check.mjs:81 "const list = new RegExp("
scripts/analysis/mcbylaws-promises/promise-sources.mjs:22 "(docs\/specs\/[A-Za-z0-9._/-]+?\.md)"

`extractRows` reads every line of the McBylaws queue and takes the first id each line begins with. It sees headings (#, ##, ###), bullets, table rows and bold lines. First occurrence wins. A row id that is new to the file becomes a promise row, and the register join then reports `FAIL:R:no-artifact:<id>` for it.

The real queue already has a leading MB-26 (the heading) and a leading MB-26a (in a table row). It has no leading MB-26b, MB-26c or MB-26d. The existing status-section rows start with "- Row <id> · ...", which does not begin with an id, so they are safe.

The plan names the subsection "MB-26 held sub-items" and says the patch adds Status: lines for MB-26a to MB-26d, but it gives no exact row-line form. Three ways to get it wrong:
- A heading "### MB-26 held sub-items" starts with MB-26. That is not a new row, but it sets the owner for every later line until the next ## heading.
- A bullet "- MB-26b ..." at column 0 would create a new promise row, so the check turns red with no-artifact. It would also hit the DONE-list regex in arm Q (Q3, `- MB-nn` lines must carry MB-nn@sha), if the number has no letter suffix, such as "- MB-54 ...".
- Any new cited path matching the promises closure patterns, such as docs/specs/...md, CARD-...answered.md or mcbylaws/sources/...md, pulls that file in and its ids become rows. The plan forbids the untracked and the mcbylaws/sources paths. A tracked docs/specs/ path is also not safe.

Arm Q's Q2 reads headings only. Q3 reads DONE headings and bullet lines that begin "- MB-<digits>". Q1 reads every MB-nn@sha token. A row with no heading, such as the MB-26b row, is therefore invisible to arm Q.

Change the plan to: in Verify-first, pin the subsection form: the heading is "### Held sub-items of MB-26 (MB-53, MB-54, MB-55, MB-56)" (a heading that does not start with an id), the row lines are "- Row MB-26a (MB-53) · <title> · sub-item of MB-26 (queue note)" followed by "  Status: <WORD> · since D · expires ... · next: ...", and the subsection sits before the next ## heading in the status section. Add to the grep check in C4: no patch line that begins, after any bullet, indent, #, | or bold marker, with MB- or MF- followed by digits (other than the existing Status: and Dated note lines), and no cited path under docs/specs/ or ending answered.md. Also run the promises check before and after as the plan does.

### integration#6 LOW: backlog-status-check will report about 26 FAIL lines on the C1 to C3 trailers. It is not wired into any hook.
Evidence:
scripts/analysis/backlog-status-check.mjs:89 "Task: ${id} was ${st} at that commit, not RUNNING"
scripts/analysis/backlog-status-check.mjs:5 "(b) a `Task:` trailer in the range naming a task that was not RUNNING at that commit"

Check (b) fails any `Task:` trailer in the range whose card was not RUNNING at that commit. BUILT or DONE counts only on the newest commit carrying that trailer. The plan's commits name cards at WAITS (25 cards) and LATER (task-278), so about 26 FAIL b lines would appear. The three DONE moves are fine, because DONE on the newest trailer commit is allowed. Nothing wires the tool into a hook, so no commit is blocked. It is a tool for the orchestrator and the push window.

Change the plan to: add one sentence to the Conflicts or Commits section: "backlog-status-check.mjs --range over this lane reports FAIL b for the WAITS cards and task-278; this is the tool's rule about a RUNNING card, expected and not a defect of the commits."

### integration#7 LOW: The list of tests that read the real queue omits one. It is safe under the plan, but it should be on the station list.
Evidence:
src/tests/surfaces/surface-conformance.logic.test.ts:353 "expect(queueProblems(m, fs.readFileSync(path.join(REPO, m.queue), 'utf8'))).toEqual([]);"
scripts/surfaces/screen-checks.mjs:524 "if (m && !heads.has(m[1])) heads.set(m[1], /\bDONE\b/.test(line));"

The plan's Generators section names 7 tests. surface-conformance.logic.test.ts reads the real McFrontend queue and fails if a row the surface manifest names (MF-37, MF-40, MF-46) has a DONE heading. It reads heading lines only, so it is safe while headings stay unchanged. It would not be safe if the "Open choices 2" undo (flip heading words) ever touched those rows.

I read the real-queue readers among the 38 count-or-pin entries in PLAN-READERS-1.txt. Most are fixtures:
- mcbylaws-frontend, mcbylaws-gate, mcbylaws-id-ledger, mcbylaws-loop-gate-context, mcbylaws-promises-* and mcbylaws-queue(-fe) write their own queue text.
- chat-rulings-register.logic.test.ts:737 and check-backlog-task.logic.test.ts:60 only name the path as a string.
Of the 7, these read the real queue by heading or text slice:
- mcfrontend-queue.infra reads headings and ## sections.
- mcfrontend-status.infra reads the header paragraph and the "## Phase 2" and "## Not doing" sections.
- search-follow-ups reads rows by `\n**MF-` slices.
- lot-map-help-link and spec-notes-1b read rows and line order.
- web-landing reads the "## Increments" table rows.
- auth-class-parity reads one `**<id> ` string.
None of those reads a Status: line. None of the sweep rows are the MF-53 row they slice.

Change the plan to: add surface-conformance.logic.test.ts to the 7-test list (8 tests).

### integration#8 LOW: The fold tool runs by itself from a launchd job, and it will never apply the queue patch or remind anyone to. The MB496 patch has no owner in any tool.
Evidence:
scripts/board/launchd/com.maxbld.board-fold.plist:6 "backlog-fold.mjs</string><string>--next"
scripts/analysis/backlog-fold.mjs:60 "Live: a RUNNING or BUILT card"

The launchd job runs `backlog-fold.mjs --next`, which folds each closed lane in turn and never writes queue rows. The fold's own "queue:" reminder comes only from McBylaws-Task and McFrontend-Task trailers, and the plan commits carry neither. So as soon as lane mctrue583 is closed it can be folded automatically, and nothing prints that QUEUE-ROWS.patch is owed. The plan's own sequence ("the orchestrator applies the patch at the fold") depends on the orchestrator noticing. QUEUE-ROWS-MB496.patch, held until mcdb496 closes, is the same.

Change the plan to: add to P2 and to the Conflicts section that the fold of mctrue583 may run on its own at close. The orchestrator applies QUEUE-ROWS.patch directly after the fold and then runs arm Q and the promises check. The MB496 patch is listed as an owed item with its trigger, "after mcdb496 is closed or retired", in the operator list.

### integration#9 NIT: Two cites in the Definition of Done point at the wrong lines of Spec 137.
Evidence:
docs/specs/00-architecture/137_mcqueue.md:98 "The status line changes in the same commit as the work."
docs/specs/00-architecture/137_mcqueue.md:77 "| DONE | The work landed and the evidence exists"

Definition of Done #6 cites 137_mcqueue.md:84 and #7 cites :63. The text is at :98 and :77. The cites in the plan body (:59, :89, :125, :209) are right. The hook header at scripts/hooks/check-backlog-task.mjs:8 carries the same stale ":84".

Change the plan to: leave the generated Definition of Done alone (it is the tool's text), and in the plan body write that the two cites are stale in the template (Rule 3 is at :98, the DONE row at :77).

integration: 9 findings

Verified true
- **D14 trailers:** check-backlog-task.mjs:27 to :31 refuses a staged added or modified card that no `Task:` trailer names. A trailer naming a card that is not staged is accepted unless code is staged. Seventeen Task: lines in one message pass this check. A merge or a message with no trailer is exempt.
- **Commit-msg chain:** validate-commit-msg.sh reads the first non-comment line only (docs(137_mcqueue): ... passes). check-lesson-routing.sh triggers only on a body line that starts CRITICAL or HIGH. check-spec-diff.mjs triggers only on step and compute paths. policy-checks.mjs checks ledger rows only. gate.mjs judges the staged paths. I found no limit on the number of trailers.
- **Close check, :808 and :841:** both claims hold, as in integration#4. The job and decision cards (task-517, 533, 91) are exempt: they return [] and have no launch commit.
- **Fold tool and launch tool:** the plan's claim that none of the 29 has a GROUNDER-PLAN.md is true (I listed each review folder), so the fold refresh and `lane-guard` N1 do not fire. `lane-guard.mjs` is at ~/.claude/hooks, outside the repo. N1 applies only to a LATER or WAITS card whose plan is grounded.
- **WAITS rule:** no hook, test or tool requires a waits-on field on a card in WAITS.
- **Arm Q:** it reads headings (`**MB-nn` and `**MF-nn`) for status words, DONE stamps and READY. It reads every `MB-nn@sha` or `MF-nn@sha` token for existence and ancestry. It never reads a Status: line. A replaced Status: line, a dated note (it starts "Dated note", not "- MB-" or "- MF-") and a DONE stamp of the form MF-nn@sha with the sha an ancestor of the tip all pass. BUILT, FROZEN and DROPPED are not in arm Q's heading word list, but headings are unchanged. Nothing reads since, expires or next as dates.
- **Generated outputs:** the fold's generated set contains no card or queue content. The pre-commit generator check I saw (generate-programme-backlog) reads neither.
- **Tests that read the real queue:** the mcfrontend-queue, mcfrontend-status, search-follow-ups, lot-map-help-link, auth-class-parity, web-landing and spec-notes-1b tests read heading, section, row-slice and table text. They do not read a Status: line, so a patch that changes only Status: lines and adds note lines inside a row cannot trip them. Placing a note under the wrong row could trip the row-slice tests, which is why integration#1 matters.

UNVERIFIED
- Whether git's apply treats an add-only -U0 hunk exactly as in integration#1. I read the behaviour from git's source as I remember it. I ran no `git apply`, which was out of bounds.
- Whether `backlog task edit --dep` accepts the DRAFT-6 and DRAFT-15 ids that task-278 carries (the CLI is a compiled binary). Whether `-s DONE` through the card tool archives or moves a card file. Whether any CLI edit rewrites parts of the card body beyond the named fields.
- Whether each old lane card has a launch commit on wf2/board (integration#4).
- Whether the board-commit launchd job (scripts/board/board-commit.zsh) commits lane-worktree card edits. It acts on the board only.
- plan-to-backlog.mjs reads Status: lines and expires dates (line 92). It is an importer and no hook or test calls it. I did not trace whether anything runs it.