Grounder: Sonnet-Reviewer-541-Out
Lane: mctools541
Form: single
Reviewed: dcb8f6274b40d3a4f870b5cf50ccca0fe36da462
Diff-sha256: 3a2e5ca2a3d421f41d72c52c2f01081816c2c0be8bcb5b54b34945386bbe8761
Findings: 3
Dropped after verifying: 3

Ruled: review#1 HIGH, review#2 LOW, review#3 LOW (Sonnet-Reviewer-541-Out, single reviewer; nothing here is an operator ruling).

review#1 CONFIRMED scripts/hooks/check-lane-close.mjs:1119 "const esc = lane.replace(" HIGH because laneNamed escapes the lane with a mangled replacement string. It should be '\\$&' (the sibling esc at line 64 of the same file has it right) but the committed text is '\\export function planGateAt(...) {'. Every regex-special character in the lane, and the lane grammar at scripts/analysis/backlog-lane.mjs:40 allows ".", is replaced by that junk text. A card whose lane is dotted (for example mc.tools) and whose ids owner file names the lane, but not the card as first task id, is refused with "names neither the lane" even though the owner rule R3 says it passes. The launch, its dry run and plan-prep refresh all go through planGateAt, so a lawful card is refused. No test uses a lane with a special character, so none would catch this. Fix: reuse the existing esc (line 64) or write '\\$&' (fold: R3 owner rule, laneNamed whole-token match).

review#2 CONFIRMED scripts/analysis/plan-readers.mjs:189 "for (const f of files) add({ group: 'snapshot or golden'," LOW because the readers list prints every file under a fixture-folder literal one by one (G.under(c) at the group 3 step), so one folder literal in a reader test gives hundreds of printed lines; the refusal side does not flood, because unexplainedReaders lets one folder line "<folder>/: not changed, <reason>" cover the group, so the plan needs only a handful of folder lines. Point 4 below. Not a wrong result, a planning-readability cost (fold: readers rule R1).

review#3 CONFIRMED scripts/hooks/check-lane-close.mjs:1117 "export function laneNamed(text, lane) {" LOW because the new laneNamed and planIdErrors were inserted between the doc comment of planGateAt (the comment ending "calls this one function.") and planGateAt itself at line 1144. The planGateAt doc now sits above laneNamed and planGateAt has none. Documentation only, no behaviour change.

Point 4 (299 readers): not a defect in the rule's meaning but a printing flood, and it can be made smaller at one place. The cause is src/tests/backlog/rule-lists-table.logic.test.ts:265, where the array of folders 'src/tests/fixtures/surfaces', 'mobile/src/generated/surfaces' and 'mobile/__tests__/fixtures/surfaces' is read with fs.cpSync, and src/tests/backlog/backlog-fold.logic.test.ts:84, where RG and PG name 'src/tests/fixtures/surfaces/report' and 'src/tests/fixtures/report-page'. plan-readers.mjs matches a literal holding a fixtures, golden or __snapshots__ segment and lists each file under that folder (line 189). I did not run the tool (it was out of bounds for a read-only pass), so the count 299 and the 279 goldens are the lane's figures and I did not reproduce them. Smallest correct change: when a literal names a folder (G.under returns more than one file, or the literal is not a file path), add one reader line "<folder>/ (N files)" instead of one line per file, so the line cost matches the plan's folder-line cover. unexplainedReaders already treats a folder line as covering all files under it, so it needs no change.

## Dropped
scripts/analysis/rule-lists.mjs:924 the readers check runs before the dry-run return but writes only after it, so a dry run writes nothing; I looked for a write outside the evidence folder and found none. Nothing to report.
scripts/analysis/rule-lists.mjs:1000 quoteErrors reads a Mock source path with path.join(root, source) with no check for "..", so a source can point outside the repo; it is read-only and only says found or not found, so I could not stand a finding on it and dropped it.
scripts/analysis/rule-lists.mjs:74 the added section text changes the Known traps sha256 line, so a plan carrying the old line is refused at its next review; that follows from any edit to section 7.6 and was not shown to be unplanned, so I dropped it.

## Validation
- plan: not read; the brief's blindness rule bars card notes and docs/reports/reviews, so GROUNDER-PLAN-2.md and the card plan were not opened; the changed code was read in git diff 81fddc884..dcb8f6274 and at the head (scripts/analysis/plan-readers.mjs, scripts/analysis/rule-lists.mjs:74-250 and :903-955, scripts/hooks/check-lane-close.mjs:1002-1160, scripts/analysis/backlog-fold.mjs:879-885)
- findings: scripts/hooks/check-lane-close.mjs:1119, scripts/hooks/check-lane-close.mjs:64, scripts/analysis/backlog-lane.mjs:40, scripts/analysis/plan-readers.mjs:189
- descriptors: Reviewed commit and Diff-sha256 taken from the brief and from shasum of the saved in-out-single.txt (hash only, content not read); path and line facts checked with grep -n at the head
- milestone: none
- exploit: failure paths read in failurePathsError, databaseErrors, idsClaimed, planIdErrors and quoteErrors; the dotted lane case traced by hand, not run
- red-green: not checked; the lane's red-n.out files were not read; the tests read in the diff are src/tests/backlog/backlog-lane.logic.test.ts (task-541 PR1 to PR4) and src/tests/backlog/check-lane-close.logic.test.ts (task-541 ID1 to ID3)
