### integration#1 NIT: scripts/analysis/mcbylaws/panel.mjs:30-36 recordOk binds the panel record to the task id only, not to the diff
This is an observation, not a defect in the plan. recordOk passes when obj.task equals the id and plan and output are non-empty strings. It reads nothing about the commit's files. Reusing docs/reports/panels/MF-98.json untouched therefore passes arm P, and the precedent b5286d4e5 did the same with MF-93: `git show --stat` shows it edited src/tests/surfaces/register-locks-resolve.infra.test.ts and added no panel or prereg file. Proposed fix: no change on this card; note only.

Checked (unchanged from my first report):
- Gate arms for MF-98. cite-arms.mjs runFrontend (about :145-170) needs the trailer and a prereg in the parent tree with every rule RULED. prereg-MF-98-1.json is present in scripts/analysis/bylaw-validation/coa-expected/, and mcbylaws/APPROVED is tracked. The MF-98 panel record is already tracked, so the Files line needs no extra path.
- Protected paths. mcbylaws/protected-paths.json:63 lists `src/tests/mcbylaws-*` as protected and :23 lists `src/tests/surfaces/**` as frontend. The plan's reading holds: this is the owner-y prompt at push, not a prompt file or oracle-door entry. The plan already says the push is the operator's.
- Readers of the two files' text. The only code reader is handbook-rule-map.logic.test.ts:264, which regexes FLIP_PENDING out of register-locks-resolve.infra.test.ts; that text is untouched. mcbylaws-queue-fe.logic.test.ts:73 is only a comment. Every other hit is a spec, review-pack or lane-report text mention. I found no line-number pin, hash or census.
- Other whole-tree reads near 1 MiB. Whole-tree `git ls-files` is 1,120,789 bytes (1,120,476 with -z). I found no whole-tree call left without a limit:
- scripts/analysis/policy-checks.mjs:21 has maxBuffer 1<<28.
- scripts/analysis/rule-lists.mjs:139 has 1<<28.
- scripts/analysis/mcbylaws/git-util.mjs:27 has MAX_BUFFER.
- mcbylaws-loop-gate-commands.logic.test.ts:83 goes through the loop-gate-run.mjs git helper, which has MAX_BUFFER.
- All remaining `ls-files` calls in src/tests and scripts take a pathspec, so none is near the limit.
- Running lanes. `git diff --name-only <board HEAD> -- <the two files>` in ~/Buildo-wt-mcapp499 and ~/Buildo-wt-mcengine508 printed nothing for either file, so neither lane touches them.

STATUS: 1 findings
