Seat: reality-check
Task: task-573

Method: I measured with ~/Buildo/node_modules/.bin/biome. My copies are under /private/tmp/claude-501/s/271690984821/scratchpad/rc/. They hold src, mobile, .gitignore, package.json and tsconfig from the new and old scratch trees, each with its own biome.json (the original config, or the original plus !!mobile/** as the last entry). I did this because --config-path against a config in another folder makes the include globs resolve against that folder, so it checks 0 files. The given trees were not touched.

Each run was started in the background with a 20 s limit, and I stopped only the process I started. The run script is rc/run2.sh.

Biome is in the commit worktree's package; I used the ~/Buildo binary as asked. The repo HEAD is now a56b436a4, not the 2b890d09a the plan read. I did not re-check whether that changes any cited file.

(1) The original config on the new tree, one file (src/app/api/admin/app-health/cache.ts): NOT FINISHED after 20 s. I stopped it, so it is not a pass. Hang confirmed.

(2) With !!mobile/** as the last entry: exit 0, 1 s, last line "Checked 1 file in 131ms. No fixes applied." Confirmed.

(3) With the entry, folder src/app/api on the new tree: exit 0, 1 s, "Checked 86 files in 128ms. No fixes applied."
- Zero diagnostics: no errors, no warnings, and no Found line.
- git ls-files src/app/api gives 86, so the count matches.
- The OLD tree with the original config finished too: exit 0, 1 s, "Checked 86 files in 152ms", also with zero diagnostics.
- The two trees differ in 4 api files (parcels/house-details/route.ts, parcels/lookup/types.ts, parcels/tracked/route.ts, parcels/tracked/types.ts), and possibly more, because I cut the diff listing at 4 lines. The unchanged files give the same result. The lint cover is unchanged, and the old tree gives a real before-run.

(4) A floating promise in src/app/api/zz/float.ts, in my copy with the entry present: exit 1, "lint/nursery/noFloatingPromises" reported at 3:3, "Found 1 error." The rule still fires.

(5) Cited lines:
- Correct: package.json:62-72, biome.json:9-13, biome.json:52 (noFloatingPromises inside the override), .husky/pre-commit-checks.sh:43 and :48, hooks-composition.infra.test.ts:21, :453 and :624-631, check-task-files.mjs:10, spec :311-312.
- Wrong: biome.json:33 is only a closing brace. The top-level noFloatingPromises line is :32.
- Wrong: biome.json:37 is the opening brace of the override object. The override's includes line is :38.

(6) The size table looks plausible. The plan text itself is about 11 KB, so the card and plan row could sit nearer its 10,000 high figure. That is still far below the 40,000 stop.

### reality-check#1 LOW: two biome.json line cites are off by one
Cite: .husky/pre-commit-checks.sh:43 "npx lint-staged --allow-empty"
Why: Section 2 puts noFloatingPromises at biome.json:33, but that line is a closing brace and the rule is at :32. Section 5 puts the src/app/api override at biome.json:37, but that is the opening brace and the includes line is :38. The lane's evidence, which copies these cites, would then point at the wrong lines. The other cites I checked are right.
Fix: Change :33 to :32 and :37 to :38.

### reality-check#2 LOW: the plan says the before cover cannot be run, but it can
Cite: package.json:63 "biome check --no-errors-on-unmatched"
Why: Section 5 (COVER.md) says before cannot be run because it hangs, and falls back to a config diff. The tree of commit b3058156e finishes with the original config: 86 files checked and zero diagnostics, the same as the new tree with the entry. So acceptance 4 can be met by a real measured before-run on an exported old tree. A diff of the config alone does not show that the checked file list is the same.
Fix: In COVER.md, run the same folder command on an exported b3058156e tree with the original config and save both Checked 86 lines and the file lists.

Clean: package.json:62-72, the hang and the fix (1 s, Checked 1 file), the 86-file count, the zero diagnostics, noFloatingPromises still firing, the .husky, hooks-composition, check-task-files and spec cites, and the size table all check out. UNVERIFIED: whether the --verbose --max-diagnostics=0 flags in section 5 are accepted by biome 2.4.12, and the HEAD difference above.