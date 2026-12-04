Grounder: Pine-Rule-K4
Lane: mctool498
Ruled: out-code-review-p1.txt sha256:8eb9ac44db74 findings:7
Ruled: out-code-review-p2.txt sha256:871d580bfcae findings:7
Ruled: out-code-review-p3.txt sha256:35a7ef48e825 findings:4
out-code-review-p1#1 CONFIRMED scripts/analysis/backlog-fold.mjs:293 "if (stop()) return stop();" MED: replace each of the four sites (lines 293, 309, 327, 342) with const s = stop(); if (s) return s; so the first call's lines are returned
out-code-review-p1#2 CONFIRMED scripts/analysis/backlog-brief.mjs:40 "if (a.grounder !== undefined) process.exit(await grounderBrief());" LOW: in grounderBrief replace console.log(lines.join with await new Promise((r) => process.stdout.write(text + newline, r)) so the exit comes after the flush; the suggested top-level return is not valid in an ES module
out-code-review-p1#3 REJECTED scripts/analysis/backlog-next.mjs:73 "const gate = lane ? planGateAt({ board: root, taskId: next.id, lane }) : null;" planGateAt at check-lane-close.mjs:896 declares table = null and reads the default table itself (ruleTable ??= readTable()), so omitting it is correct
out-code-review-p1#4 CONFIRMED scripts/analysis/backlog-next.mjs:65 "const headOf = (p) => { const r = spawnSync('git', ['show'," LOW: import gitFreeEnv from rule-lists.mjs and pass env: gitFreeEnv() so a hook-set GIT_DIR cannot point it at the wrong repository
out-code-review-p1#5 REJECTED scripts/analysis/backlog-fold.mjs:370 "return usage('--push-check takes only --board');" args() in backlog-lib.mjs creates the _ key only when a positional word is given, and main refuses any positional word at the line above, so _ never reaches this check
out-code-review-p1#6 CONFIRMED scripts/analysis/backlog-fold.mjs:103 "The generated set G of a tree read with" NIT: change the JSDoc to say it returns { set, family, landing } (the return at line 135)
out-code-review-p1#7 CONFIRMED scripts/analysis/backlog-brief.mjs:237 "let dir = a.dir && a.dir !== true ? path.resolve(String(a.dir)) : null;" LOW: add if (a.dir === true) die('backlog-brief: --dir needs a folder') before it
out-code-review-p2#1 CONFIRMED scripts/analysis/rule-lists.mjs:987 "const root = path.resolve(home(str('root', '~/Buildo-wt-board')));" MED: when kind is glane, refuse unless --root is given (the usage line already shows it as optional, so make it required for glane)
out-code-review-p2#2 CONFIRMED scripts/analysis/rule-lists.mjs:1008 "const outputs = (re) => (fs.existsSync(dir) ? fs.readdirSync(dir)" MED: for kinds gplan and glane, refuse when lensFiles is empty (before the write at the mkdirSync step)
out-code-review-p2#3 CONFIRMED scripts/analysis/rule-lists.mjs:984 "const kind = seatM ? 'seat' : { 'GROUNDER-PLAN.md': 'gplan'," LOW: put the table in a const NAMES and use Object.hasOwn(NAMES, name) ? NAMES[name] : undefined
out-code-review-p2#4 REJECTED scripts/hooks/check-lane-close.mjs:749 "if (build && i.validationRequired !== false)" the fail-closed default is deliberate and pinned by the VR1 canary test (check-lane-close.logic.test.ts:1926); closeErrors has one caller, line 1108, which always sets the field
out-code-review-p2#5 REJECTED scripts/hooks/check-lane-close.mjs:905 "const headTasks = g('ls-tree', '--name-only', 'HEAD', 'backlog/tasks/')" a TypeError from a failed spawn still stops the call, so it still fails closed; only the message form differs, and a git spawn failure is not a case the tool has to handle
out-code-review-p2#6 CONFIRMED scripts/analysis/rule-lists.mjs:1024 "const seats = clc.seatLines(text, plans ? readDisk : readRepo);" LOW: after seatLines, add a refusal line for each seat whose text is null (copy the message at check-lane-close.mjs:259)
out-code-review-p2#7 REJECTED src/tests/backlog/backlog-brief.logic.test.ts:278 "expect(m.knownTraps(b)!.line).not.toBe(m.knownTraps(d)!.line);" a missing 7.6 in the fixture already fails the test, with a TypeError instead of an assertion message; nothing passes wrongly
out-code-review-p3#1 REJECTED src/tests/backlog/check-lane-close.logic.test.ts:94 "const RLX = createRequire(import.meta.url)(path.join(ROOT, 'scripts/analysis/rule-lists.mjs'))" readTable, joinLists and buildLensInputs are exported now (rule-lists.mjs lines 54, 202, 485); the expected-refusal cases at line 443 match the rule-lists.json message, and every other scenario throws at line 169 if an export is gone
out-code-review-p3#2 CONFIRMED src/tests/backlog/backlog-fold.logic.test.ts:169 "it('F16: a card edited on the board after the branch point is refused;" LOW: add the control as F14 does, a second board through closedLane and expect(fold(c).status).toBe(0)
out-code-review-p3#3 REJECTED src/tests/backlog/check-lane-close.logic.test.ts:104 "const context = RTX.extractSections(fs.readFileSync(arg('context')" both calls to lensInput (lines 168 and 181) pass --context, --material and --out, so the missing-flag case does not arise today
out-code-review-p3#4 REJECTED src/tests/backlog/backlog-fold.logic.test.ts:100 "const card = path.join(b.board, 'backlog/tasks', fs.readdirSync(" the test only needs some card file edited to get the R2 refusal, which names no card, so which entry is taken does not change the result

## Validation
- plan: none (rulings read from the code and the form file; the card was not needed)
- findings: backlog-fold.mjs:273-342, backlog-brief.mjs:40 and 224-281, backlog-next.mjs:60-78, rule-lists.mjs:975-1060, check-lane-close.mjs:217-259 and 575-590 and 749 and 896-915
- descriptors: none
- milestone: none
- exploit: none
- red-green: none

Counts: kept 10, not kept 8, for the operator 0

Grounder: Pine-Rule-K4

Refusals: none (one grep over src/tests exited 1 on a zsh glob with no match; I re-ran it in another form and nothing was refused).

Reasoning on the two HIGH findings:

p1#1 (stop called twice). I ruled it MED, not HIGH. I traced every path in foldStep. stop() is `state.signal ? fail(...) : null`, and it is only called at lines 293, 309, 327 and 342. If there is no signal, both calls return null and nothing happens.

With a signal, the first stop() runs fail(). The state of the board after that is correct: the merge is aborted and the paths this run made are removed. The second stop() runs fail() again. HEAD still equals `before`, but there is now no MERGE_HEAD, so the abort branch is skipped. The caller gets only "backlog-fold: FAILED at step N (sha): interrupted by SIGINT".

What the person running the fold loses:
- The "the merge was aborted; the board is back at X with a clean status" line.
- The "N path(s) the writers made could not be removed" warning, because the removal happens in the first call whose result is discarded.

The "git merge --abort failed, recover by hand" warning does mostly come back. The second call sees MERGE_HEAD still present, tries the abort again, and normally fails again with the same text.

So after Ctrl-C the person gets exit code 1 and a bare FAILED line. They are not told whether the board is clean, and leftover files go unreported. This only happens on INT or TERM, which is why I ruled MED.

p1#2 (process.exit after console.log). I ruled it LOW. The lane's 11,712-byte form went into a file. Node writes to files synchronously, so nothing was cut, and the file has all 18 findings.

Truncation needs a pipe, output larger than the pipe buffer, and a slow reader. On macOS the pipe buffer starts at 16 KB, and a form with more findings could pass that. 11.7 KB is under it. The risk is real but latent.

The same pattern is at line 59, where the planner path does `process.exit(0)` after `console.log`. It is not in the findings.

The suggested fix does not work. `return;` at the top level of an ES module is a syntax error, and setting `process.exitCode` alone would let the planner and brief code below run. The fix I give above keeps the exit and flushes first.
