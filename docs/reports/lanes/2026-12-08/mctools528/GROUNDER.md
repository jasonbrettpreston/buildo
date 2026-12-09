Grounder: Sonnet-Rule-OG528
Lane: mctools528
Ruled: out-code-review-p1.txt sha256:3dc934a461ec findings:7
Ruled: out-code-review-p2.txt sha256:052ad9a7cb56 findings:4
Ruled: out-code-review-p3.txt sha256:5da32fa8441a findings:3
out-code-review-p1#1 REJECTED scripts/analysis/backlog-fold.mjs:415 "try { await afterRun({ board, signals: state0, childMaxMs: CHILD_MAX_MS, refreshBin: null, say, err, lines }); }" the --lane path returns at backlog-fold.mjs:397 (if dry, say dry run, return 0) before it takes the lock, so line 415 is never reached with --dry-run; the foldNext call is guarded by !dry and this one needs no guard
out-code-review-p1#2 CONFIRMED scripts/analysis/backlog-fold.mjs:858 "c.on('close', (code, sig) => end(code ?? sig));" LOW because a failed spawn (for example the board cwd or node binary gone) emits error then close, so end() runs twice and the child text is pushed into children twice; resolve is first-wins, so only the dated file gets a duplicate record and no result or exit code changes; fold: pile
out-code-review-p1#3 CONFIRMED scripts/analysis/backlog-fold.mjs:518 "if (T === null) return null;" LOW because cardEditRefusal is a private function with two callers (backlog-fold.mjs:207 and :797), both pass T, so the fail-open default cannot be reached today; it is a dead opt-in branch, not a live hole; fold: pile
out-code-review-p1#4 REJECTED scripts/analysis/backlog-fold.mjs:582 "if (!fb) return { refuse:" PLAN-528-v3 section 1 defines foldBase to return null with no cause and prescribes the fail-closed wording of :746 (cannot be read, fail closed); applyResolution runs only after planFold already read the same base at :205, so the lost git stderr text is by plan and nearly unreachable
out-code-review-p1#5 REJECTED scripts/analysis/backlog-fold.mjs:763 "const why = [...lines].reverse().find((x) => x.startsWith('backlog-fold: refused: '))" landPlan returns code 3 only at backlog-fold.mjs:697 and calls err with the backlog-fold: refused: prefix first, which pushes that line into lines, so the latest match is always this lane's own refusal and no earlier lane's text can be taken
out-code-review-p1#6 REJECTED scripts/analysis/backlog-brief.mjs:257 "const file = nextRecord(fs.readdirSync(dir), mode === 'plan' ? 'GROUNDER-PLAN' : 'GROUNDER');" backlog-brief.mjs:249 dies when dir does not exist or is not a folder before line 251 and this line are reached, so ENOENT cannot happen here; the two listings are synchronous reads microseconds apart in a one-shot print, so a disagreement is not a real case
out-code-review-p1#7 CONFIRMED scripts/analysis/backlog-lane.mjs:255 "try { text = fs.readFileSync(home('~/Buildo-scratch/backlog-pilot/BOARD-STATUS-FOLD.txt'), 'utf8'); } catch { return; }" NIT because the initializer on :254 is dead (the catch returns before any use; the cite is this line because :254 is shorter than 20 characters); fold: pile
out-code-review-p2#1 REJECTED scripts/hooks/check-lane-close.mjs:1228 "const g = rd(latestRecord(fs.readdirSync(abs), 'GROUNDER'));" outcomesCli returns at :1222 when the path is missing or not a directory ("no lane directory", exit 1) before :1228, and planOutcomesCli (:1266) is reached only through that same guard, so readdirSync always gets a directory and the old "no GROUNDER.md in" branch is unchanged
out-code-review-p2#2 REJECTED scripts/analysis/rule-lists.mjs:1317 "changed.some((x) => e.includes(x.lens.replace(/^plan-(compliance|engineering)-/, '')))" seatOf (rule-lists.mjs:197) returns only engineering or compliance, so every lens name is plan-compliance-<id> or plan-engineering-<id> and the two-name strip covers every seat that exists; no other seat lens can be misfiled
out-code-review-p2#3 CONFIRMED scripts/analysis/rule-lists.mjs:1253 "process.stdout.write(gx.stdout); process.stderr.write(gx.stderr); return gx.status ?? 1; };" LOW because when node cannot be spawned (not on PATH) spawnSync returns null stdout and stderr and write(null) throws a TypeError instead of naming the launch failure; the same pattern is already at :950 in the commit phase, untouched by this card; fold: pile
out-code-review-p2#4 CONFIRMED scripts/analysis/rule-lists.mjs:1275 "const readRec = (n) => parseRefresh(fs.readFileSync(path.join(evAbs, n), 'utf8'));" LOW because a peer refresh run whose commit failed removes its new REFRESH-PLAN-n.md (keepOrRemove, :1298) between this run's readdir and read, so ENOENT escapes uncaught and the run exits 1 with a stack; nothing is written and the next tick retries; fold: pile
out-code-review-p3#1 CONFIRMED src/tests/backlog/backlog-fold.logic.test.ts:1125 "return { l, c0, B1, T: headOf(l.wt) };" NIT because B1 is returned but no caller reads it (the only uses of B1 are lines 1122 and 1125); fold: pile
out-code-review-p3#2 CONFIRMED src/tests/backlog/backlog-fold.logic.test.ts:1116 "G(b.board, 'add', '-A'); const when =" NIT because the date is computed on every commitBoard call and used only when later is true; harmless; fold: pile
out-code-review-p3#3 CONFIRMED src/tests/backlog/backlog-lane.logic.test.ts:1992 "const k = ls.findIndex((l) => !l.startsWith('#') && / [a-z]/.test(l) && l.length > 40);" NIT because a -1 would still fail the test, only with a TypeError instead of an assertion, and the fixture file is fixed; fold: pile

Smallest compliant fix per confirmed finding (all LOW and NIT; none needs an operator question):
- p1#2: pile. A fix is a done flag in end() in refreshChild (scripts/analysis/backlog-fold.mjs), with a test first that spawns with a missing cwd and expects one children entry. It touches non-test code, so it would add a whole-range round 2; the effect is a duplicate log record only.
- p1#3: pile. A fix is to make T required in cardEditRefusal (backlog-fold.mjs) and drop the default and the branch. It touches non-test code, so it would add a round 2; the function is private and both callers pass T.
- p1#7: pile. A fix is to write let text; in launchStatus (scripts/analysis/backlog-lane.mjs). It touches non-test code.
- p2#3: pile. A fix is gx.stdout ?? '' and gx.stderr ?? '' in refreshPhase's launch (scripts/analysis/rule-lists.mjs), ideally with :950 in the same change. It touches non-test code.
- p2#4: pile. A fix is a try/catch returning null in readRec (rule-lists.mjs refreshPhase), test first with a record removed mid-loop. It touches non-test code.
- p3#1, p3#2, p3#3: pile. These are test-only edits (src/tests/backlog), with no round 2 and no test-first step. They are free to fix if the lane edits those tests anyway.
- If the lane chooses to fix any non-test LOW above, it ends in a whole-range round 2.

Lane differences from the plan (ruled; not findings)

1. FQ-D2r reads "every path changed on both sides" as "every conflicted path". This is a plan sentence the card must correct by a dated note.
- The sentence is in task-527's card (backlog/tasks/task-527 ... .md:454). task-528 carries it only through its note (3), which names the cases and not that wording.
- I checked the real history. With fold base 1ef17af2d, 113 paths changed on both sides of 13fcaa2b3 and daae44441. The test pins the 107 that git merge-tree reads as conflicted, which is the rule the fold enforces: R9 refuses conflicts outside the generated set (backlog-fold.mjs mergeRefusal). The other six merge clean, so reading it as "conflicted" is within the intent as built.
- The commit 7 note on the card states the reading but does not name the replaced sentence (the brief's rule 13 requires that). Add this note to the task-528 card:
  "Dated note 2026-12-08 (lane mctools528, task-528; a correction of a test list line, not a ruling). Replace, quoted: 'every path changed on both sides is inside generatedSet(head)' (the FQ-D2r line of the task-527 card). On the real history (head 13fcaa2b3, T daae44441, fold base 1ef17af2d) 113 paths changed on both sides, 6 of them outside the generated set, and those 6 merge clean. FQ-D2r asserts instead that the 107 paths git merge-tree reads as conflicted are exactly the both-sides paths inside generatedSet(head), that none of the 6 is conflicted, and that resolveGenerated takes the board's copy for each. That is the rule the fold enforces (R9: a conflict outside the generated set refuses)."

2. The test-only refreshBin parameter is within the plan and rules as built.
- Section 5 names stub children for FQ-RF3, FQ-RF4 and FQ-RF5, and no other way to name the child is possible.
- It is a parameter of foldNext and refreshWaiting with a null default. backlog-fold.mjs:380 and :415 never set it, and there is no flag or env path, so it is not production-reachable.
- This differs from task-527's rejected fail() seam, which was production-reachable. DoD 8 does not bite.
- No note is needed.

3. The status words "not run: stopped by <signal>" and "<id> - read error: ..." are within the plan.
- The plan says a signal stops further children and "A read error is that card's line", and gives no word for the stopped card.
- launchStatus counts only lines matching refused n:, so the extra words cannot break it.
- Spec 137 7.7 (137_mcqueue.md:241) does not list the words, and the plan's 7.7 text does not require them. No change.

4. Which runs refresh, as built, is within the plan.
- The refresh runs on every --next run that neither refused its start nor failed, including a run with no candidate, and on --lane after a landing.
- That matches section 5 ("every run", "unless the run refused its start or failed") and the FQ-RF2 later-tick case.
- The dry run is excluded at :784, and the --lane path returns before :415.

5. walkPast exported in place is within the plan, under route ruling R528G.
- The ruling is a grounder ruling, not an operator ruling.
- The edit is one word on :618. It is outside the :1-292 line-stable range, and FQ-L is untouched.
- The export adds no tool, flag or rule, so DoD 8 holds.
- The commit 7 note already records it. No change.

6. --remake commits nothing, which is within the plan.
- Sections 3.3 and 3.5 give a commit only for the REFRESH-PLAN record (step 9).
- The owed line tells the user to commit the re-made files. plan-prep commit (the commit phase, rule-lists.mjs :930 onward) commits the whole review folder once a GROUNDER-PLAN file exists, so the path is not a dead end.
- RM1 commits them by hand in the test before saving GROUNDER-PLAN-2.md.

7. The in-place edits of rule-lists.mjs :743, :772-775 and :779 are within the plan.
- The commit 4 diff shows only same-count hunks at those lines, and no line above :975 moved.
- Section 3.3 itself says --remake uses "the same lens-input and review argv as plan-prep review (:779, :775)", which requires sharing those lines.
- The only cites into rule-lists.mjs are the stale prose :96 cites, so none is made false.
- The plan's in-place list names only :15 and :689. Optionally record the extra lines in the same note as item 1: "rule-lists.mjs :743, :772-:775 and :779 were edited in place, with no line moved, in commit 4."

## Validation
- plan: the card via backlog task view task-528 --plain (plan sections 0 to 11 at card lines 58-426, DoD at lines 45-56, notes at lines 475-506); RR-0945, RR-0946, RR-0962 and RR-0968 in MORNING-DECISIONS.md:4953-4958, :4967-4972, :5079 and :5114-5118; REPORT.md, REPORT-session4.md, REPORT-session5.md, REPORT-session6.md and route-r528g.txt.last in the lane scratch folder; task-527 card :454 for the FQ-D2r sentence
- findings: docs/reports/lanes/2026-12-08/mctools528/FINDINGS.md and the brief's 14 finding lines; the code and tests cited above were read at head 68ada45ef
- descriptors: none
- milestone: card header line 14 (m-3); the milestone file itself none
- exploit: traced p1#1 through backlog-fold.mjs:389-415 and :784; p1#2 at :849-859; p1#3 through :207, :513-518 and :797; p1#5 through :696-697 and :763; p2#1 through check-lane-close.mjs:1221-1228; p2#2 through rule-lists.mjs:197 and :1146-1317; p2#4 through rule-lists.mjs:1275-1302; git read-only: comm of the two both-sides diff lists on 1ef17af2d gives 113 paths
- red-green: none; no test was run, and the lane's red and green results were read only from REPORT-session4.md, REPORT-session5.md and REPORT-session6.md
