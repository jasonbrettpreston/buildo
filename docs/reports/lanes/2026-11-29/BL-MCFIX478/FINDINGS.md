# Findings, task-478 output review round 2 (lane BL-MCFIX478)

Listed by `node scripts/analysis/rule-lists.mjs findings --dir docs/reports/lanes/2026-11-29/BL-MCFIX478` on 2026-11-29 over the whole range (launch d8bd63643 to HEAD, the four Files paths), after the round-1 fix 10569aceb; the lane does not rule on them; grounder owed (round 2 resolves CRITICAL and HIGH; a confirmed MED gets the ruling:RR-0385 outcome from the grounder).

```
Ruled: out-code-review.txt sha256:f6059d1f9488 findings:3
out-code-review#1	DEFER severity=MED — scripts/hooks/check-lane-close.mjs "} catch { return false; }" — the catch swallows every error (a TypeError on unusual file content, or a ReferenceError if a helper is renamed) with no log, so a latent bug silently disables the skip and reinstates the exact task-478 board refusal with no diagnostic — log once in the catch (e.g. `catch (e) { console.error('check-lane-close: pureStatusMove failed', e); return false; }`) so a broken skip is visible.
out-code-review#2	DEFER severity=LOW — scripts/hooks/check-lane-close.mjs "return body.replace(new RegExp(`\\n*(?:^## Implementation Notes\\n+)?^${esc(NB)}$[\\s\\S]*?^${esc(NE)}$\\n*`, 'm'), '\n\n');" — `esc(...)` is called but I cannot see `esc` defined in check-lane-close.mjs (only the test file defines its own `esc`); if it is absent in module scope this throws and the broad catch turns the skip off — verify `esc` is in scope in the .mjs and exported/imported, not only in the test.
out-code-review#3	DEFER severity=LOW — scripts/board/board-commit.zsh "CL=(${(M)LN:#check-lane-close:*})" — only lines that begin with `check-lane-close:` are kept, so a multi-line refusal (an indented continuation or `git`/hook line naming the real cause) is dropped and the log shows only the first fragment — consider keeping the matched line plus the following N lines, or fall back when the matched set is empty.
```
