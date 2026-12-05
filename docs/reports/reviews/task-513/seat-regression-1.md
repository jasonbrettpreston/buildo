regression#1 LOW | src/tests/mcbylaws-frontend.logic.test.ts:425 | The call has no status check, so a cut-off or failed list could pass silently in future. This is a later card, not a flaw in this plan.
Blame: 2942704dc (MB-67, 2026-11-06) wrote the line with no status check. Nothing in its history chose the default limit.
A silent pass needs the list to be missing paths the real policy relies on. deadGlobLines would then name a dead glob, so the test fails loudly. Today pending_globs is [] (read from mcbylaws/protected-paths.json), so :452 and :457 pass on any list. The planted case at :454 fails on a cut-off list, as it does today.
Task-471 met the same question and kept to its one-line scope. GROUNDER-PLAN.md plan-error-paths#1 said splitting the catch was "a multi-line edit in three files, beyond RR-0539 'the three one-line changes'". It was folded as a note and recorded on task-343 (TRIAGE-PLAN.md:3). Adding `expect(r.status).toBe(0)` here would break AC#1 "nothing else in the two files changes" and 124a:992. Proposed fix: leave it, and name it in the plan as out of scope with a pointer to task-343. Optionally open a LOW card.

I checked the other points and found no problem:
- **Why each call is written as it is.** register-locks-resolve.infra.test.ts:88 has two origins. d96f3fecf (2026-11-09) wrote the `git ls-files src/tests/surfaces` call. c4acc49dd (2026-11-09, MF-43 fold) widened it to the whole tree with no option change. That commit's comment is about rule 5, not the buffer. Neither commit chose the default limit on purpose.
- **Status check at :89.** `expect(r.status).toBe(0)` stays, because the plan edits only line 88's options. It still fails loudly on a git error. With maxBuffer 64 MiB, an overflow can no longer reach it as a false red.
- **Tests that pass today only because the list is cut off.** I read every use of TRACKED and `tracked` in both files.
- In register-locks-resolve.infra.test.ts, TRACKED appears at :94, :128, :132 to :221 and in `new Set([...TRACKED, lock])` at :175 and :208. The planted locks are all src/tests/surfaces paths or invented names. The one non-surfaces lock, in the :219 whole-tree fold test, resolves only with a complete list.
- In mcbylaws-frontend.logic.test.ts, `tracked` is used at :444, :452, :454 and :457. A complete list can only add matches, which can only reduce dead globs. The :457 control matches nothing because pending_globs is [].
- So no test can go red on a complete list.
- **Round-2 skip (08_agents.md:366).** It covers a TEST_ROOT-only fix plus a later STATION.pass. Both paths are under src/tests, and the plan has the station suite at steps 5 and 8. The note's residual, "a fix deleting or weakening a test still matches TEST_ROOT", does not apply: the change only adds an option.
- **Other readers of the growing list.** I grepped bare `'ls-files']` calls in scripts and src. Every whole-tree reader other than the two named already has a 64 MiB limit.
- src/tests/surfaces/nav-tab-switch.logic.test.ts:103 passes it.
- scripts/analysis/mcbylaws/git-util.mjs:27 passes it (MAX_BUFFER).
- I did not verify the git() helper behind loop-gate-run.mjs:387. It is a script, not a test.
- The census of 19 test calls is not contradicted.

STATUS: 1 findings.
