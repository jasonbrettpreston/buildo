# Seat: integration: task-94 plan (PLAN-94-v1)
Saved by: the orchestrator, from the seat's hand-back message, verbatim. The seat ran as a read-only agent and wrote no file in the repo; no word of the findings below is the orchestrator's.

Overall: the plan fits the files as they are. I found no CRITICAL or HIGH. The Spec 78 and queue bounds, the three edit sites and the readers all check out. The findings are citation drift and one lane-hygiene point. Nothing was run; I only read files.

### integration#1 MED: the plan's test-file citations are stale, so the "add one block" instruction points at the wrong lines
Evidence: the plan says task-444 "added one describe block at :98-127" in src/tests/spec-notes-1b.logic.test.ts. The file is 165 lines. The task-444 block is `describe('FINAL.1b: the old model rule carries the task-444 dated note, prior text kept'` at :139-165. Lines 98-127 are the Spec 126 and Spec 135 D3-ext blocks.
Why it matters: the builder is told to mirror a block at the wrong place. The real pattern to copy is :139-165: `lines.findIndex` for the prior text (a), `findIndex(i > at && startsWith(...))` for the note (b), and a nearest-heading bound.
Smallest plan change: cite :139-165. Append the new describe after :165. Do not reuse the module-level `MARK`/`noteIn` (:23-31), which are task-376's marker. Define a task-94 marker constant.

### integration#2 LOW: Spec 137 cite for "status line changes in the same commit as the work" is wrong
Evidence: the plan cites `137_mcqueue.md:84`. Line 84 is a status-table row (`| DROPPED | Closed by an operator ruling. The ruling is quoted. No expiry. |`). The text is at :98, `**Rule 3. The status line changes in the same commit as the work.**`. The other cites check out: :59 `**Rule 1.** Every row has ONE status line, REPLACED...` and :125 `**Rule 10. A ruling enters a row as a verbatim dated note.**`
Why it matters: the reviewer will not find the quote at the cited line.
Smallest plan change: replace :84 with :98 in premise text and section 3.

### integration#3 LOW: N1 cites an untracked card path that the promise-closure reader pattern-matches
Evidence: scripts/analysis/mcbylaws-promises/promise-sources.mjs `PATTERNS` has `/(CARD-[A-Za-z0-9._-]+\.answered\.md)(?![A-Za-z0-9_/-])/g` with no lookbehind. N1's `~/Buildo-scratch/mcfrontend/CARD-Q-FE.answered.md` therefore maps to `mcbylaws/sources/CARD-Q-FE.answered.md`, which is not tracked (`git ls-files | grep -c CARD-Q-FE` gives 0). The closure then yields `FAIL:R:source-untracked:` (:80).
Why it matters: low risk. The queue already cites many untracked cards (for example `~/Buildo-scratch/p2close/CARD-coa-park.answered.md`, 4 hits). I found no hook, package.json script or CI wiring that calls the promise check. N3's `mcbylaws/sources/cards/CARD-COA-TIER-PLACEMENT.answered.md` is tracked, so it is fine.
Smallest plan change: add one sentence to section 5 saying the promise-closure reader is not wired to a hook and N1 adds one more untracked card cite of the existing kind. Optionally write N1's cite as `CARD-Q-FE.answered` plus `:70-76` to avoid the pattern.

### integration#4 LOW: commit 0 and the worktree's dirty state
Evidence: `git status` shows the task-94 task file modified and `backlog/tasks/task-74 - 1.1-...md` modified. `docs/reports/reviews/task-74/` is untracked. `docs/reports/reviews/task-94/` already exists in the tree and is not listed as untracked. The plan says commit 0 "carries" those review files.
Why it matters: the Files line names the task-94 file only. Staging by directory or `-a` would sweep in task-74's files, and the Files check would refuse. The task-94 review folder may already be committed.
Smallest plan change: add "stage by explicit path; task-74's file and folder stay out" to section 3. Say whether the task-94 review folder is already committed.

### integration#5 NIT: tip is stale
Evidence: the plan reads tip 7058e77cb. HEAD is ca58dc5b4, and 7058e77cb is an ancestor. The queue and Spec 78 line numbers I checked still hold at HEAD.
Smallest plan change: restate the tip as ca58dc5b4.

## Verified citations (all hold at HEAD unless a finding says otherwise)
- Queue: :1153 `- The CoA u-fit: LC-60.`, :1386 `- Row NOT-DOING-coa-ufit · CoA u-fit (LC-60) · Not doing list`, :1387 Status DROPPED `since 2026-10-30`, :1388 `- Row NOT-DOING-family-map-arm` (N1 lands between :1387 and :1388). :104 "Each task names the ones it serves." :27 "Next free id: **MB-112**". :1298 Row/Record form. :675 "the DB part of MB-35" and :737 the MB-38 heading.
- Spec 78 generated block is :1105 (`<!-- generated:maxbld-lineage-fields -->`) to :1217 (`<!-- /generated:maxbld-lineage-fields -->`). :1106 is "do not hand-edit". :1200 is inside it. :1234 (`**The CoA fields** (registry rows ...`) and :1241 (`| rear-suite add-on | none | no CoA figure ... (RULED, LC-49) |`) are both outside it. They sit in P5.10a, which starts at :1230, before P5.11 at :1259 and P5.12 at :1313. The other generated blocks are :1463-1493 and :1591-1607. :1203-1205 are the `suite_coa_*` rows, :1249 is the RULED paragraph, and S131:78 is the Q-4 note.
- `coa_gfa_max_m2` appears only in the task-94 file, CARD-COA-TIER-PLACEMENT.answered.md, the plan-import json and the review folder. No record maps it.
- `.cursor/MCBYLAWS-QUEUE.md` is in `protected` in mcbylaws/protected-paths.json. Spec 78 and the test file are not.

## Readers and pins: no breakage found
- mcbylaws-queue-check.mjs: the id ledger counts only `**MB-nn` headings (`headingCounts`, not prose). N1 adds no heading, so there is no id-unclaimed or duplicate risk. Q1 to Q5 read headings and the DONE list.
- NOT-DOING rows: no script, test or hook parses them (grep of scripts, src, docs/specs and mcbylaws/*.json found none).
- Spec 78 disclosure parsers (`disclosureCodes`, `lintDisclosureTemplates` in maxbld-trace-lib.mjs) read only `### P5.12`..`### P5.13` (:1313-1394). N2 and N3 are outside it.
- Generators: generate-maxbld-lineage reads the JSON and only renders blocks. generate-answer-tracker lists S78 as an input path only (no hash). generate-bylaw-handbook lists S78 in `NAMED_PATHS` as an existence check only. 122_split_manifest.json lists the path with no hash.
- Generated pages: rule-lists-by-kind.md prints sizes for rule-list documents only. Neither the queue nor Spec 78 is a list. It would not go stale. The 127 registry pages cite the S78 path only.
- Other readers of S78 text: coa-tier.logic.test.ts :40-42 and report-fields.infra.test.ts :35 (a `kind ∈` regex) match different text. The remaining readers match different rows or sections: spec134-resolve-bylaws :47 (the `| | *Dated note 2026-10-20 (D-1;` row), bylaw-front-setback-reliability :55, bylaw-exc-w2-apply :158/:177, seed-p5-9-p5-12 :24, bylaw-answers-batch-5 :28 and -6 :27, bylaw-golden-lots :41. I did not read every assertion in the latter group (see UNVERIFIED).
- Line-number cites into S78: 124a:1097 cites "Spec 78:1232-1236". Both Spec 78 edits are in place with no line-count change, so it stays valid.
- Existing cases in spec-notes-1b.logic.test.ts pin no line counts. They use `findIndex`, `indexOf` and `toHaveLength(7)` on a descriptor. The queue case at :139 locates its sentence by text, so N1's insertion at :1388 is safe.
- Siblings: task-124 and task-188 cite S78#L1192, inside the generated block and untouched. task-189 cites S78#L1226-1228, also untouched. None of the three cites Q :1153/:1386/:1387, S78 :1234/:1241, or the test file.

## File list (RR-0570)
| path | what it reads or pins | on the Files line |
|---|---|---|
| .cursor/MCBYLAWS-QUEUE.md | edited: N1 Record line | yes |
| docs/specs/01-pipeline/78_optimal_lot_configuration.md | edited: N2 at :1241, N3 at :1234 | yes |
| src/tests/spec-notes-1b.logic.test.ts | edited: new describe appended after :165 | yes |
| backlog/tasks/task-94 - CO.1-...md | edited: status and notes | yes |
| scripts/analysis/mcbylaws/mcbylaws-queue-check.mjs | queue headings, DONE list, "Next free id", id ledger | no (unaffected) |
| scripts/analysis/mcbylaws-promises/promise-sources.mjs | queue cite closure (see #3) | no (unaffected, not hook-wired) |
| scripts/analysis/mcbylaws/gate.mjs and mcbylaws/protected-paths.json | protected-path tty "y" at push | no (behaviour only) |
| scripts/hooks/check-backlog-task.mjs | Task trailer and task file in the same diff | no (the task file is on the Files line) |
| scripts/analysis/plan-to-backlog.mjs, scripts/mctest/lib.cjs | read queue text | no (unaffected) |
| src/tests/mcbylaws-queue.logic.test.ts and the other mcbylaws-* tests | fixtures, or the queue by heading | no (unaffected) |
| scripts/analysis/bylaw/generate-maxbld-lineage.mjs and docs/reference/maxbld-field-lineage.json | the S78 generated blocks :1105-1217 and :1463-1493 | no (untouched) |
| scripts/analysis/bylaw/maxbld-trace-lib.mjs and generate-answer-tracker.mjs | S78 P5.12 only (:1313-1394), plus the path as an input | no (unaffected) |
| scripts/generate-bylaw-handbook.mjs | S78 path in `NAMED_PATHS` (existence) | no (unaffected) |
| docs/reports/generated/rule-lists-by-kind.md and scripts/analysis/rule-lists.mjs | sizes of rule-list documents only | no (not stale) |
| docs/reports/generated/envelope-answer-tracker.json and 127-surface-registry.md | S78 path only | no (not stale) |
| docs/specs/01-pipeline/124a_step_standard_policy_appendix.md :1097 | cite "Spec 78:1232-1236" | no (still valid) |
| the other src/tests files that read S78 (coa-tier, report-fields.infra, spec134, bylaw-answers-batch-5 and -6, and so on) | other rows or sections | no (unaffected) |
| task-124, task-188, task-189 task files | cite S78 :1192 and :1226-1228 | no (disjoint lines) |

## UNVERIFIED
- I did not open every assertion in the S78-reading tests (bylaw-exc-w2-apply, seed-p5-9-p5-12, bylaw-answers-batch-5 and -6, bylaw-golden-lots). I confirmed by grep that none matches `rear-suite add-on`, `The CoA fields` or `RULED, LC-49`, and that the lineage generator reads only JSON.
- I did not run the lineage `--check`, the generated-docs gate or any test.
- I did not confirm that the promise check is un-wired everywhere (CI workflows were grepped, found nothing). I did not open the Q-MF7 source file outside the repo.
- Whether the task-94 review folder is already committed (it is not untracked; I did not run `git log` on it).
