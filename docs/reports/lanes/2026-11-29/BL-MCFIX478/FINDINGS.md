# Findings, task-478 output review round 1 (lane BL-MCFIX478)

Listed by `node scripts/analysis/rule-lists.mjs findings --dir docs/reports/lanes/2026-11-29/BL-MCFIX478` on 2026-11-29; the lane does not rule on them; grounder owed.

```
Ruled: out-code-review.txt sha256:fcb01f27e2a0 findings:3
out-code-review#1	DEFER severity=LOW — scripts/board/board-commit.zsh:15 "CL=(${(M)LN:#check-lane-close:*})" — the filter matches only lines whose first character is "c"; the hook's real stderr banner is not in this diff, and both board-commit tests inject the string themselves ("echo 'check-lane-close: task-9: the reason' >&2"), so a different banner or an indented continuation line silently degrades to the raw tail and the refusing reason is lost, without any error — widen to "${(M)LN:#*check-lane-close:*}" (or grep -c) and keep the tail as a logged fallback, and confirm once against a real refused board commit.
out-code-review#2	DEFER severity=LOW — src/tests/backlog/board-jobs.logic.test.ts "git(p.local, 'config', 'core.hooksPath', hooks);" together with "expect(last).toMatch(/ WARN commit refused: .*hook-x: refused: the why$/);" — the harness repoints core.hooksPath at a bare hook, so nothing (husky's own "commit-msg script failed" trailer) is printed after the hook; in the real repo that trailer lands last, so the anchored "$" assertion does not model the production log it is meant to pin — assert the reason is contained, not terminal, or keep husky in the loop for one case.
out-code-review#3	DEFER severity=NIT — src/tests/backlog/check-lane-close.logic.test.ts ".find((f) => f.toLowerCase().startsWith(`${id} `)) as string" — the cast hides string | undefined, so a task file that mk() named differently turns into "path.join(..., undefined)" TypeError instead of a readable failure — capture the result and throw "task file not found for " + id when it is undefined.
```
