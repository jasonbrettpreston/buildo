# Seat: reality-check: task-475 plan (PLAN-475-v1)
Saved by: the orchestrator, from the seat's hand-back message, verbatim. The seat ran as a read-only agent and wrote no file in the repo; no word of the findings below is the orchestrator's.


Basis: I read .husky/pre-commit, the generator's main() check arm, the surface-registry standing test and the rule-lists.mjs room code. I measured diff sizes from the saved 269 diff by splitting on `diff --git`, and from git for the 466 range (merge-base 4c9f16372) and the 466 to 468 range. I recomputed the exempt counts from the real table with node. I did not run the lens-input tool, any test, hook or model call. The proof claim and the counts hold. One real gap sits beside the proof: a clean merge skips the pre-commit hook. The size picture is better than feared, with no second wall after the fix, but the "room" figure depends on the output review carrying no rule list.

## Checked and clean
- Pre-commit line. .husky/pre-commit:38 is `node scripts/violations/generate-surface-registry.mjs --check &&`. It is unconditional. It is not gated on staged paths and has no merge or skip branch. It is also not hidden behind a conditional, as the `STAGED_LIB` and `RELATED_FILES` blocks are.
- The check arm compares both files byte for byte. main() (generate-surface-registry.mjs, ~1605-1621) builds `{md, queue}` fresh and compares them with strict `!==` against the committed files:
  - If `curQ !== queue`, it prints DRIFT for QUEUE_OUT and does `process.exit(1)`.
  - If `current !== md`, it prints DRIFT for OUT_PATH and does `process.exit(1)`.
  - A missing file reads as null and also fails.
  - It then checks descriptor drift in both directions, again with exit 1.
  - So both files are compared, and the claim is real.
- Working tree versus index. The hook's first step is `scripts/hooks/check-partial-staging.sh` (the "hook tests the INDEX" comment). A staged file with unstaged edits is refused before any check reads the tree. The tree equals the index when --check runs.
- The standing test is as described. In src/tests/surface-registry.infra.test.ts:
  - ~111-115 runs `--check` and expects code 0 with no DRIFT.
  - ~246-255 is "RED canary: a tampered census makes --check fail" and expects code 1 and DRIFT.
  - ~294-300 is "the review queue exists, is drift-locked" and checks one card per governed entry.
  - The `it` titles sit within a line or two of the plan's :113, :246 and :294.
- Counts. Run in node on the real table:
  - `exempt` has 12 globs today, so 14 after the change.
  - The filter `!startsWith('docs/reports/')` gives 10 today, and still gives 10 with the two paths added, because both new paths start with `docs/reports/`. So the plan is right that the :174 filter hides the new entries.
  - The filter "everything except lanes/** and reviews/**" gives 10 today and 12 after. The plan's 12 needs the filter change, and the plan makes it.
- CHECKS, the :146 line, today holds four names, and the new name is needed. A comment line "...proved by...generate-surface-registry.mjs --check" is therefore forced by the test, as the plan says.
- 269 material, 115 files, after removing the two files. The saved diff splits to 115 `diff --git` segments, and the sizes match the lane's refusal figures (116650 and 102380). The largest remaining diffs are below.
- Per-file room. The refusal text gives `avail - RESERVE - listRoom = 90662` with listRoom 0, so `avail` is about 91462. RESERVE is 800 (rule-lists.mjs:30) and BOUND is 120000 (:29). The template .claude/review-templates/lens-code-review.md is 4250 characters. Per-file room is about 90.6k when the list part is 0.

| diff (269 range, exempt two removed) | chars | fits 90,662? |
|---|---|---|
| scripts/surfaces/_schema/census/contracts.json | 64,323 | yes |
| .../F17/contracts/contract_parcels_tracked.descriptor.json | 32,326 | yes |
| .../census/mobile-product.json | 32,033 | yes |
| .../_schema/bindings.json | 29,477 | yes |
| .../F17/surfaces/mobile_tracked_lots.descriptor.json | 27,640 | yes |
| src/tests/parcels-tracked.infra.test.ts | 23,502 | yes |
| mobile/src/components/surfaces/TrackedBinding.tsx | 16,159 | yes |

  src/lib/db/generated/schema.ts is on the 269 path list but is not in the top 15 (so under 12,560). No package lock file appears in the 269 or 466 ranges.

| diff (466 range, minus exempt lanes/ and reviews/ globs) | chars | fits? |
|---|---|---|
| docs/reports/generated/127-surface-review-queue.md | 83,642 | yes alone, but the plan exempts it anyway |
| docs/reports/generated/127-surface-registry.md | 54,258 | same |
| scripts/surfaces/_schema/census/web-product.json | 38,165 | yes |
| scripts/surfaces/_schema/static-page.json | 28,479 | yes |
| src/tests/fixtures/surfaces/web_plans/empty.web.json | 24,000 | yes (the .web.json goldens glob exempts it) |
| src/tests/surfaces/web-subscribe.logic.test.ts | 19,326 | yes |
| src/components/surfaces/web/StaticBinding.tsx | 18,406 | yes |
| docs/specs/02-web-admin/136_mcfrontend_handbook.md | 3,724 | yes |
| scripts/surfaces/_schema/surface-rule-map.json | 853 | yes |

  The 466 range is 111 files, 10,168 insertions. docs/reports/reviews/task-466/context-r2.md (108,452) is already exempt by the `docs/reports/reviews/**` glob.
- Other generated reports. The only other docs/reports/generated file in the 269 and 466 ranges is rule-lists-by-kind.md: 1,811 characters in 269 and 2,757 in 466. No third file is near the wall.
- Card 8 (wf2/mcweb468). Its range over 466 holds no generated file today (41 files, all reviews and board records). The exemption is by path, so it covers whatever 468 regenerates, once its table matches the board's.
- Card 9 (task-474). It has a task file but no branch yet, so I could not measure it. The same path-based coverage applies.

## Findings
rc#1 MED. The "proven by --check on every commit" claim has a hole for clean merge commits, and the plan's own step 6 uses them.
- Claim: the pre-commit hook proves every change to the two files.
- Evidence: `ls .husky` shows commit-msg, pre-commit, pre-push, pre-push-checks.sh and prepare-commit-msg, with no pre-merge-commit. Git does not run pre-commit for a merge that completes without conflicts. Plan step 6 merges wf2/board into the 269 and 466 lanes. Those lanes regenerate the same two files, and so does the board once 471 and 475 land. A conflict-free merge can combine two census edits into a registry that --check would call stale, and no commit-time check sees it. In this plan, 269 and 466 both conflict in their task file, so pre-commit does run for those two merges. The hole is general and would apply to the card 8 and card 9 merges.
- What does catch it: the pre-push suite runs the full test suite (.husky/pre-push-checks.sh:14, `npm run test`), and that includes the test at :113 of surface-registry.infra.test.ts. It is a push-time catch, not commit-time. The plan already runs a station suite on each merge tip, so the proof still lands, just later.
- Smallest fix: make the plan's "proven by" wording honest. In the $comment lines and the plan text, say "proven at commit by --check and at push by the surface-registry.infra test (:113, :294); a clean merge commit is covered by the station suite on the merge tip". Nothing else needs adding, since the ruling says nothing else changes.

rc#2 LOW. The room figure of about 90.6k holds only because the output review carries no rule list.
- Evidence: the refusal says "rule list part of 0". The code gives `listRoom = min(avail/2, avail - RESERVE - big)`. With contracts.json (64,323) as the biggest file, a list part would have to stay at or under about 26.3k, or `avail - RESERVE - listRoom < big` throws "cannot be split inside a file". The 466 case has 38.2k as its biggest, leaving about 52k of list room.
- This is probably fine for the output review, where the lens lists are `output_off`. If a lane's review does carry a list, contracts.json could be the next refusal on 269.
- Smallest fix: no change to the table. Add one sentence to the plan's risks: "after the fix, the largest remaining 269 file is contracts.json at 64,323, which fits only if the list part stays under about 26k; if the next lens-input refuses it, report it and do not widen the exempt list."

rc#3 LOW. A card 8 claim in the plan's step list is unmeasurable today. 468 has made no generated-file change yet, so I cannot say what its registry diff will weigh. Once it builds on 466's regenerated files, its registry diff against the board will carry 466's 54k plus its own, and could pass the wall if the files were not exempt. This is another reason the exemption is by path. The operator can hear now that no third file is at risk, and that these two regenerate on every web card.

## Not checked
- I did not read src/tests/hooks-composition.infra.test.ts:332, which the plan says locks the pre-commit line.
- I did not run the generator's --check, the standing test or --self-test. They are read-only claims from source only.
- I did not read scripts/analysis/gates/generated-docs.mjs:49 and :55, or the close-check line numbers in check-lane-close.mjs (:785, :829, :887-901).
- I did not compute the exact `avail` from the template and system prompt, since that would need the tool's internals. I used the refusal's own 90,662 figure.
- I did not measure the 466 to 468 range beyond confirming it holds only review records, and I did not measure task-474, which has no branch.
- I did not test whether a merge commit on this machine skips pre-commit. R1 rests on git's documented behaviour plus the absence of a pre-merge-commit hook in .husky.

STATUS: ready
