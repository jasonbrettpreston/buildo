# Seat: regression: task-477 plan (PLAN-477-v1)
Saved by: the orchestrator, from the seat's hand-back message, verbatim. The seat ran as a read-only agent and wrote no file in the repo; no word of the findings below is the orchestrator's.


Basis: PLAN-477-v1 read whole (task file, Implementation Plan). History read: `git log` of rule-lists.json and rule-lists-table.logic.test.ts, then full diffs of 1293cbf16 (task-469) and dd7d8e901 (task-475). Checked against the tree at e9ae40a7b: the describe at rule-lists-table.logic.test.ts:149-208, rule-lists.mjs:140-160 (validate) and :274-279 (resolve), check-lane-close.mjs :127, :530, :829, :844, :900-911, .github/workflows/mobile-ci.yml, and a grep of every reader of `exempt` under scripts, src/tests, .husky and mobile/__tests__. I ran nothing and wrote nothing. Read-only greps only.

## Checked and clean

What each existing guard is for, and whether the plan keeps it:
- Named-check rule. Test at :199-208 (from 1293cbf16 and dd7d8e901). It fails an exempt glob that no `$comment` line names as "<glob> ... proved by ... <check>". The plan keeps it. T3 adds the check name to CHECKS and moves the count 12 to 13. The count is a hard pin, so the new line cannot be skipped. The planted-glob direction at :207 stays.
- The 12-glob filter at :203 excludes only the two record globs (`docs/reports/lanes/**` and `docs/reports/reviews/**`). The new glob is not hidden by it. I confirmed the diff of dd7d8e901 produced this filter, and the plan relies on the same filter.
- Not-exempt pins (:163). 1293cbf16 added the near-miss paths (nested golden, notes.json, parcelScreens test) and dd7d8e901 added three more. They stop a later widening. The plan adds `mobile/package.json`, `package-lock.json`, `package.json` and `mobile/x/package-lock.json`. That is the same survive-the-fix form. A `mobile/**`, `mobile/*.json` or `**/package-lock.json` widening goes red.
- "Matches no tracked path". rule-lists.mjs:153 is `for (const g of table.exempt ?? []) if (!any(g)) bad.push(...)`. It is run on the real table by rule-lists.logic.test.ts:18. `git ls-files` shows exactly `mobile/package-lock.json` and `package-lock.json` tracked, so the new literal glob matches one path. The guard still bites on a later rename of the lockfile, by design.
- Resolve unchanged. rule-lists.mjs:276 consults `exempt` only when no row matches. The `mobile` row matches the lockfile, so lists do not change. No existing test needs a changed value other than the count.
- The only readers of the table's `exempt` are check-lane-close.mjs (:844, :900-911, :829 equality) and the diff-exclude argument printed by backlog-lane.mjs:193. check-task-files.mjs does not read the table's `exempt`. I grepped scripts/hooks and found none. The comment's "commit hooks always allow them" is loose prose, and the plan does not rely on it. No hook gate on committing the lockfile is lifted.
- The :829 equality window and the old-brief diff command are already named in the plan's section 5.
- No local test compares mobile/package-lock.json with mobile/package.json. I grepped mobile/__tests__, src/tests, scripts and .husky. Only src/tests/web-library-css.logic.test.ts and scripts/lib/exec-tools.js mention a lockfile, and both are about the root one. The plan's "none found" is true.

### regression#1 MED: this is the first exempt glob whose named check does not rebuild and compare, and the test pool of check names does not know the difference
Evidence: rule-lists-table.logic.test.ts:205 `unnamed = (globs, comment) => globs.filter((g) => !CHECKS.some((c) => new RegExp(esc(g) + '[^\\n]*proved by[^\\n]*' + esc(c)).test(comment)))`. Plan section 3 adds the CHECKS entry `'npm ci in Mobile CI'`.
The 12 existing globs each name a check that rebuilds the file or validates it against its sources (goldenProblems, screenArm, report-page-capture.ts --check, emit-mobile-surfaces.mjs --check, generate-surface-registry.mjs --check). All of them run in the suite or at pre-commit. The lockfile check agrees with package.json but does not rebuild. It runs only on a pull request or a push to main under mobile/** (mobile-ci.yml:5-12). The plan says so honestly in its comment line and risks.
Why it matters: CHECKS is one shared pool. Any later exempt glob can now satisfy the named-check rule by writing "proved by npm ci in Mobile CI" on its line, and the test cannot tell the check applies to that file. The rule that a glob names the check that proves it is weaker for the new entry, as the plan's own risk section concedes in prose only.
Minimum fix to the plan text: bind the check to its glob in the test. For example make T3 or T4 assert the new line by exact glob, `expect(text).toMatch(/exempt mobile\/package-lock\.json: proved by npm ci in Mobile CI/)`. Or keep `npm ci in Mobile CI` out of the shared CHECKS and give the lockfile glob its own explicit pin. Either way the name cannot be borrowed by another glob. This is a test wording change only and stays inside the two Files.

### regression#2 LOW: T4's proof that "the named check exists" is looser than the claim
Evidence: plan T4 `runsNpmCi = (y) => /working-directory: mobile\b/.test(y) && /^\s*- run: npm ci\b/m.test(y)`. The workflow (mobile-ci.yml) sets `working-directory: mobile` under `defaults.run` in each job, then `- run: npm ci --legacy-peer-deps` as a separate step.
Why it matters: the two regexes are tested independently over the whole file. `\b` also matches `working-directory: mobile-old`. The test stays green if npm ci moves to a job that is not the Jest job, or the lockfile cache line is dropped. The planted-defect direction (`npm ci` replaced by `npm install`) is real, and it is the failure that matters most, so this is not a hole in the main lock. It is looser than its title.
Minimum fix to the plan text: use `working-directory: mobile$` with the `m` flag, and also require `cache-dependency-path: mobile/package-lock.json`. Or change the T4 title to say "some job runs npm ci in a mobile working directory".

### regression#3 LOW: one more width pin for the glob is cheap and fits the 475 "survive-the-fix" form
Evidence: plan T2 list: `mobile/package.json`, `package-lock.json`, `package.json`, `mobile/x/package-lock.json`.
A widening to `mobile/package-lock.*` or `mobile/package-lock.json*` is not caught. The plan's own matcher run showed `mobile/package-lock.json.bak` is false today, but T2 does not pin it.
Why it matters: the card says "Nothing else is exempted". The pin is a one-string addition in the list the plan already edits.
Minimum fix to the plan text: add `'mobile/package-lock.json.bak'` to the T2 list (the :163 list).

### regression#4 NIT: a second behaviour change from the exemption is not named in the plan
Evidence: check-lane-close.mjs:530 (F1): "a build or fix task whose range holds no file outside the exempt paths ... is refused". After this change a lane that touches only mobile/package-lock.json has no review material, so its close is refused loudly. Also :127 refuses a chunk that names an exempt path.
Why it matters: both are correct and fail closed. A lane that already saved a chunk holding the lockfile fails at close (task-467's round 1 was never chunked, per section 7, so no known lane is hit). The plan's section 5 lists the :829 window but not these two.
Minimum fix to the plan text: one sentence in section 5: "a lane whose only change is the lockfile, or whose saved chunks name it, is refused at close (check-lane-close.mjs:127, :530); fail-closed, no known lane affected."

UNVERIFIED: that npm ci with `--legacy-peer-deps` refuses a lockfile out of step with package.json (npm's documented behaviour, no run). That a red test-only commit passes the real pre-commit hook (the plan already marks this). That the :127 and :530 refusals fire as read (read, not run).
