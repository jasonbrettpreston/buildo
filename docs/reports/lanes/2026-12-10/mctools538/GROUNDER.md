Grounder: Sonnet-Out-G538
Lane: mctools538
Ruled: out-code-review-p1.txt sha256:5dc20c0fa45d findings:5
Ruled: out-code-review-p2.txt sha256:da887b27ba4d findings:5

out-code-review-p1#1 REJECTED scripts/analysis/backlog-lane.mjs:246 "if (real) spec.extra[0] = real; }" The premise is literally true (on the --spec path briefSpec is what is written, line 249, and briefSpec holds the given file's extra plus only the lens line spec.extra[last] and MODEL_LINE, lines 193-197, so the placeholder and the real ticket are never in it). It is not a defect of this card. The pre-card code had the same shape: the merged copy was built from the given file's own extra, so the --spec path never carried a ticket from the lane. The card's plan text is the same: "After G1, spec.extra[0] becomes the real ticket. The rest is as today." (task-538 card line 311). The placeholder cannot leak into the brief on the spec path, because it is not in briefSpec. No acceptance line (#2, T4) asks for the ticket on that path.

out-code-review-p1#2 CONFIRMED scripts/analysis/precommit-budget.mjs:137 "return fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : '';" LOW because measure() (line 153) does read a missing list as empty and would time zero stages, but the lens MED is lowered since the case cannot arise in a working tree. The hook sources that file (.husky/pre-commit:20) and would fail first. The check path is RED on a missing list, which is deliberate (comment at line 134). hooks-composition PB1 (lines 675-676) pins the committed evidence stages to the list's stages. No acceptance line makes a strict measure due now. Fold: pile is allowed. A fix would be non-test code (throw in measure()), which needs a third round, so pile it.

out-code-review-p1#3 CONFIRMED scripts/hooks/check-lane-close.mjs:1432 "list.push({ name: j, text: fs.readFileSync(path.join(dir, j, 'REHEARSAL.pass'), 'utf8') });" LOW because an unreadable pass file is swallowed as absent: wrong remedy text, but the refusal direction is correct (fail closed). Fold: pile allowed (round 2 LOW); a fix would be non-test code.

out-code-review-p1#4 CONFIRMED scripts/analysis/backlog-next.mjs:109 "let st; try { st = fs.statSync(p); } catch { return null; }" LOW because a non-ENOENT stat error prints the lock as free. It needs EACCES or ELOOP on the scratch dir. Fold: pile allowed; a fix would be non-test code.

out-code-review-p1#5 CONFIRMED scripts/analysis/backlog-next.mjs:106 "const scratch = path.join(process.env.HOME || os.homedir(), 'Buildo-scratch');" LOW because the line sits outside any try, against the doc comment at line 84 ("a read error is printed, never thrown"). os.homedir() is reached only when HOME is unset, and it throws only if no passwd entry resolves, which is remote. Fold: pile allowed; a fix would be non-test code.

out-code-review-p2#1 CONFIRMED src/tests/backlog/check-lane-close.logic.test.ts:2400 "a wrong port or a wrong sha256 each gives one line" NIT because the body (lines 2404 to 2407) exercises the missing entry and the wrong port 55323 but no wrong sha256. RD-M3 (line 2360) covers a wrong sha256 at CLI level. Fold: pile allowed; a fix would be test-only.

out-code-review-p2#2 CONFIRMED src/tests/backlog/check-lane-close.logic.test.ts:2337 "if (passes) fs.mkdirSync(path.join(h, 'Buildo-scratch/dbjobs'), { recursive: true });" NIT because the same guard is repeated on line 2338. Fold: pile allowed; a fix would be test-only.

out-code-review-p2#3 REJECTED src/tests/capture-guard.logic.test.ts:374 "const svPath = require('node:path').join(__dirname, '../../scripts/analysis/step-validate.mjs');" The file builds require with createRequire (lines 13 and 15) and uses require throughout (line 337 too), so this is the file's own style. It has no top-level import of path or spawnSync to hoist. This repeats round 1 p2#6, rejected for the same reason.

out-code-review-p2#4 CONFIRMED src/tests/hooks-composition.infra.test.ts:407 "keyed to the hook text" NIT because the describe title names only the hook text, while the evidence is now keyed to the hook and the list (precommit-budget.mjs:94). Fold: pile allowed; a fix would be a test-only title change.

out-code-review-p2#5 CONFIRMED src/tests/backlog/rule-lists-table.logic.test.ts:251 "const hook = fs.existsSync(listPath) ? fs.readFileSync(listPath, 'utf8') : '';" NIT because the variable named hook holds the check list. Fold: pile allowed; a fix would be a test-only rename.

## Validation
- plan: backlog/tasks/task-538 card lines 57, 305, 311 and 318 (T4 and the ticket text), read at 15849fd96
- findings: out-code-review-p1.txt and out-code-review-p2.txt as pasted in GROUNDER-OUT-PROMPT-r2.md; every cite re-read at 15849fd96
- descriptors: none
- milestone: none
- exploit: none
- red-green: none (no test run; RD-M9 read only, src/tests/backlog/check-lane-close.logic.test.ts:2390)
