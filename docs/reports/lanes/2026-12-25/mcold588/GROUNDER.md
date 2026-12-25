Grounder: Output-Reviewer-588-R1
Lane: mcold588
Form: single
Reviewed: 57665c6a28584a9571722a81edf8d975a200e7bd
Diff-sha256: feaf793e3460de18a88e8275e1493f781e8a334a989fd125e01edd4e533112a1
Findings: 4
Dropped after verifying: 3

Diff-sha256 note: I regenerated the diff with `node scripts/hooks/check-lane-close.mjs --review-diff task-588` in the lane worktree (94,504 bytes). I did not read the lane's saved in-out-single.txt (blindness). The other session reports that the hash matches the saved file.

Ruled: review#1 is a cite-accuracy finding; review#2 to review#4 confirm lane claims. No operator ruling is cited for anything beyond what its verbatim text holds.

review#1 CONFIRMED src/tests/surfaces/surface-conformance.logic.test.ts:1332 "it('a config with only UNRESEARCHED keys, no entries, or null entries gives no bounds and no crash'" [LOW because the task-395 note cites this pin as :1331-1333 with no drift mark, but line 1331 is the closing of the previous test and the pin test opens at :1332 (its first expect is :1333). The task-545 acceptance line #15 cites ":1333", so the two cards disagree by one line. The note's other pin cite, :1273-1275, is right. Fold: correct the cite in a dated note, no code change.]

review#2 CONFIRMED scripts/analysis/backlog-status-check.mjs:32 "const log = hasHead ? git(['log', '--format=%x01%H%x02%(trailers:key=Task,valueonly)', 'HEAD']).stdout : '';" [LOW because this confirms the lane's recorded deviation (status check shows 8 findings after, not about 22 more). The check reads Task trailers through git's trailer parser. C4 99e044fd1 has its Task: task-588 line in a paragraph before a separate blank-line-separated Co-Authored-By paragraph, so only the last paragraph is parsed as trailers. The lane's explanation is right and I rule the deviation correct. Fold: advisory, none needed. A later move commit that wants the trailer counted should put Task: in the final paragraph.]

review#3 CONFIRMED scripts/hooks/check-lane-close.mjs:1291 "const finished = new Set((boardTable?.finished_statuses ?? ['BUILT', 'DONE', 'MERGED']).map((s) => String(s).toUpperCase()));" [NIT because it confirms the true basis the task-377 note gives for DROPPED. The finished set is BUILT, DONE and MERGED (the table agrees at scripts/analysis/rule-lists.json:31), and :1301 `if (!finished.has(status)) continue;` skips DROPPED. Spec 137_mcqueue.md:84 reads "DROPPED | Closed by an operator ruling. The ruling is quoted. No expiry." The note's cites are right. The task-377 Recommendation deviation is also right: the 2026-12-24 task-583 note does not hold the old Recommendation line, and the 2026-12-25 note does keep it ("Prior text kept, the description lines before this change: ... Recommendation: leave at OPERATOR ..."). I rule that deviation fine.]

review#4 CONFIRMED src/lib/surfaces/generated/validate-descriptor.mjs:41 "if (v && typeof v === 'object') for (const k of Object.keys(v)) { if (k === 'x-draft') continue; walk(v[k]); }" [NIT because it confirms the claim behind the task-545 acceptance line #15 and the task-378 and task-395 notes. unresearchedCount walks the whole descriptor, config included, and scripts/surfaces/screen-checks.mjs:215-216 refuses the word per converted descriptor with "SV-DESC ... UNRESEARCHED left". The missing part is the planted-defect proof, as the notes say. The line holds one acceptance line (#15) and nothing else was added to task-545.]

## Dropped
mobile/src/hooks/useParcelLookup.ts:314 The task-373 note cites :314-317; line 314 is the end of a comment and the hook is at :315-317, but the range covers it. This is a cosmetic NIT with no consequence.
scripts/analysis/backlog-status-check.mjs:32 The lane's deviation that 15 dead cards stay READY, not the plan's 9, could not be verified. It needs card notes and lane files, which blindness forbids, so I cannot rule it.
docs/specs/01-pipeline/69a_mcbylaw_register.md:697 The task-90 note names A-ST5b and the ceiling clause at :700 with drift from :698. Lines 697 and 700 exist and are the ST-5 and ST-3 dated notes, but the tester-rows wording is truncated in my read, so I cannot confirm it character by character.

## Proof commands re-run at 57665c6a2 (HEAD of /Users/brettpreston_macmini/Buildo-wt-mcold588)
1. Blob equality per pair, C4 = 99e044fd1. For each R100 pair I compared `git rev-parse 99e044fd1^:<old>`, `git rev-parse 99e044fd1:<new>` and `git rev-parse HEAD:<new>`. Result: 22 pairs "EQ", 0 "NE", and no old path exists in the worktree (no EXISTS line).
2. `git diff --find-renames=100% --name-status 99e044fd1^ 99e044fd1` printed 22 lines, all R100 (a status count shows `22 R100` and nothing else).
3. `git ls-tree --name-only HEAD backlog/archive/tasks/` lists 22 files, and none of the 22 old backlog/tasks paths exists at HEAD.
4. The 22 renamed ids are exactly: task-10, 13, 103, 106, 107, 108, 109, 145, 158, 159, 166, 169, 171, 206, 261, 385, 398, 400, 403, 408, 413, 416. This matches the lane's final list. The seven kept (379, 405, 409, 415, 417, 426, 428) are not renamed; task-405 and task-428 still sit in backlog/tasks and carry only a note.
5. Extra checks. `git diff 8594b9d84^ 8594b9d84` and `git diff 2917ffb90^ 2917ffb90` have the same stable patch-id (b676f4f7002a3f0ee11931171aca4fdb929b192f). Both change two files, the task-496 card and docs/reports/reviews/task-496/context-r2.md. Against 75455b5c5 the only status lines that moved on cards still on the board are task-377 OPERATOR to DROPPED and task-496 RUNNING to OPERATOR. The other status lines in that diff are the archived cards' deletions. No label was added to a surviving card. The 22 archived cards lose their labels only because the files moved. Task-385, 403 and 413 were set DROPPED in d6aeb2caa with the RR-0998 and RR-1405 ruling lines, then archived. The 15 notes all contain the "Ruled by class, not one by one" clause, counted by grep on the HEAD card files. This covers the 15 cards: 354, 366, 372, 373, 374, 376, 377, 378, 381, 383, 384, 389, 395, 411, 90.

Spot-checked cites that hold at HEAD, as the notes say (drift marked where the notes mark it): reportScreens.golden.test.ts:33 and :354; Spec 100:191; parcelScreens.golden.test.ts:127, :385-386, :393; rule-lists.mjs:384, :407, :412, :619; rule-lists.json:271; check-lane-close.mjs:60, :841, :1298, :1301, :1327, :1347, :1351; CoaClassificationPanel.tsx:280; buildAnimation.ts:61; units.js:32; write.js:312; project.ts:618 and :639; semiQuestion.ts:28; semi-question.tsx:88; ReportPage.tsx:679, :684, :695; footerNode.ts:7; sliceConfig.ts:14-16, :18, :21; useParcelLookup.ts:362 and :368; useParcelPageHooks.ts:16, :21-22, :35; parcelPageHooks.test.tsx:25; lookup-flow.ts:38; lot-size route.ts:61 against :74; customer-report-read.logic.test.ts:811 and :824; surface-conformance.logic.test.ts:1100, :1111, :1119, :1273; bindings.json:29; lookup route.ts:124-129; schemas.ts:204 against types.ts:15; Spec 135:53.

## Validation
- plan: read the task-588 Implementation Plan through `node_modules/.bin/backlog task view task-588 --plain`: lines 3 to 45 (Files, status and label rules, archive description). I checked the 15 notes, task-377, task-496 and task-545 against it and found no other deviation.
- findings: scripts/analysis/backlog-status-check.mjs:28-36, scripts/hooks/check-lane-close.mjs:1291 and :1301, src/tests/surfaces/surface-conformance.logic.test.ts:1273 and :1331-1334.
- descriptors: src/lib/surfaces/generated/validate-descriptor.mjs:35-43 and scripts/surfaces/screen-checks.mjs:205-217.
- milestone: none. The diff changes records only and moves no milestone. I checked it through the `git diff -U0` status and label lines.
- exploit: none. No code or tool is changed, only card files and the archive moves; I checked the archive with proof commands 1 to 3.
- red-green: none. This is a records-only task with no test written, and I read no red-n.out files (the Spec 08_agents DoD lines #2 and #4 do not apply to records-only).
