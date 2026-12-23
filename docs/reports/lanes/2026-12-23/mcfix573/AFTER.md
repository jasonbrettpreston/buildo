# AFTER (task-573): lane worktree, after the biome.json edit (acceptance 3)

Probe: Buildo-scratch/lanes-20261223/mcfix573/tools/probe.mjs runs the command in its own process group with a time limit; on timeout the whole group (the node wrapper and the native biome child) is stopped by its group id. Judged on four signals: error empty, signal null, status 0, a "Checked N file" line present. A stopped run is NOT FINISHED, never a pass. Flags checked first with biome check --help (biome 2.4.12): --verbose and --max-diagnostics are accepted.

Result: FINISHED in 0.23 s, all four signals: error empty, signal null, status 0, "Checked 1 file in 151ms. No fixes applied." No biome process of the lane was left before or after (read-only ps listing, count 0).

```
command: ~/Buildo-wt-mcfix573/node_modules/.bin/biome check --no-errors-on-unmatched src/app/api/admin/app-health/cache.ts
cwd: ~/Buildo-wt-mcfix573
limit_s: 15
elapsed_s: 0.23
error: (empty)
signal: null
status: 0
timed_out: false
checked_line: Checked 1 file in 151ms. No fixes applied.
group_left_after: none
VERDICT: FINISHED (all four signals)

--- output ---
Checked 1 file in 151ms. No fixes applied.
```
