# BEFORE (task-573): base tree, before the biome.json edit

Probe: Buildo-scratch/lanes-20261223/mcfix573/tools/probe.mjs runs the command in its own process group with a time limit; on timeout the whole group (the node wrapper and the native biome child) is stopped by its group id. Judged on four signals: error empty, signal null, status 0, a "Checked N file" line present. A stopped run is NOT FINISHED, never a pass. Flags checked first with biome check --help (biome 2.4.12): --verbose and --max-diagnostics are accepted.

Result: NOT FINISHED at 60.02 s (stopped by the 60 s limit; signal SIGKILL; no Checked line). Never a pass.

```
command: ~/Buildo-wt-mcfix573/node_modules/.bin/biome check --no-errors-on-unmatched src/app/api/admin/app-health/cache.ts
cwd: ~/Buildo-wt-mcfix573
limit_s: 60
elapsed_s: 60.02
error: (empty)
signal: SIGKILL
status: null
timed_out: true
checked_line: (absent)
group_left_after: none
VERDICT: NOT FINISHED / NOT A PASS

--- output ---

[probe] TIMEOUT: group 54925 members before kill:
54925 54925 54924 node ~/Buildo-wt-mcfix573/node_modules/.bin/biome check --no-errors-on-unmatched src/app/api/admin/app-health/cache.ts
54926 54925 54925 ~/Buildo/node_modules/@biomejs/cli-darwin-arm64/biome check --no-errors-on-unmatched src/app/api/admin/app-health/cache.ts
```
