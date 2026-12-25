# RECOMPUTE.md: task-588, the safe dead-card list recomputed at the lane head (frozen at C1, written once)

Lane mcold588, branch wf2/mcold588. Lane head at the run: e75926366 (commit 0 only: the four source texts, context-r2.md and the task-588 pre-registration note; no other card edited). Board head at launch 75455b5c5. Origin wf1/mb-rulings 53cee2dbf. Run 2026-12-25 from the scratch folder /private/tmp/claude-501/s/271690984821/scratchpad/recompute, outside the repo.

## Scripts

- Saved originals: ~/Buildo-scratch/mcfrontend/oldcards/dead-scan.mjs sha256 bd7969e2da805ba149463807c9a2358908f0291ef89501160dccb9e2761f38d2, ~/Buildo-scratch/mcfrontend/oldcards/dead-scan2.mjs sha256 9993bc08e013a9f446b9115bf02bb136f6141d07247884906078b42301cc8e6a (both equal the plan's bd7969e2da80 and 9993bc08e013).
- Copies run, with only the constants of design ruling L2 changed (dead-scan.mjs:2 root and :76 output path; dead-scan2.mjs:2 root, :3 input path, :22 output path; dead-scan.mjs:23 already reads origin/wf1/mb-rulings and dead-scan2.mjs:15 already reads git log --all, so neither line changed): dead-scan.mjs sha256 7b0ba2d44327e2bdc0fda3a0fb1f6781f64a4f7d53641f53f926372f6d470c4a, dead-scan2.mjs sha256 e0650dcb703f792bb26995787c1a1a0592fde58acee12a192818034c068b9024. The diff against the originals:

```
2c2
< const R = '/Users/brettpreston_macmini/Buildo-wt-board';
---
> const R = '/Users/brettpreston_macmini/Buildo-wt-mcold588';
76c76
< fs.writeFileSync('/private/tmp/claude-501/s/271690984821/scratchpad/dead-scan.json', JSON.stringify(out, null, 1));
---
> fs.writeFileSync('/private/tmp/claude-501/s/271690984821/scratchpad/recompute/dead-scan.json', JSON.stringify(out, null, 1));
2,3c2,3
< const R = '/Users/brettpreston_macmini/Buildo-wt-board';
< const d = JSON.parse(fs.readFileSync('/private/tmp/claude-501/s/271690984821/scratchpad/dead-scan.json', 'utf8'));
---
> const R = '/Users/brettpreston_macmini/Buildo-wt-mcold588';
> const d = JSON.parse(fs.readFileSync('/private/tmp/claude-501/s/271690984821/scratchpad/recompute/dead-scan.json', 'utf8'));
22c22
< fs.writeFileSync('/private/tmp/claude-501/s/271690984821/scratchpad/dead-scan2.json', JSON.stringify(rows, null, 1));
---
> fs.writeFileSync('/private/tmp/claude-501/s/271690984821/scratchpad/recompute/dead-scan2.json', JSON.stringify(rows, null, 1));
```

- Run order: dead-scan.mjs (exit 0), then dead-scan2.mjs (exit 0). live-lines.mjs was not needed.

## Scan output, unchanged

dead-scan.mjs:
```
cards 588 dead 225 {"MERGED":20,"DONE":53,"DROPPED":46,"BUILT":55,"LATER":26,"WAITS":4,"OPERATOR":20,"RUNNING":1} commits 7988
live cards with a dead dep 70
```

dead-scan2.mjs:
```
other-branch-trailer among c1: 
c1 83 c1+2 78 draft-dep fails: task-139<-DRAFT-15
SAFE 16 task-103 task-106 task-107 task-108 task-109 task-145 task-158 task-159 task-166 task-169 task-171 task-206 task-261 task-400 task-408 task-416
status of SAFE {"MERGED":13,"DROPPED":3}
NAMED 62
task-2 MERGED liveBody: task-265 draftBody: - | scripts/other=1,src/tests=17 | hist 110
task-6 DROPPED liveBody: - draftBody: - | backlog/decisions=1 | hist 4
task-7 MERGED liveBody: task-453/task-478/task-493 draftBody: - | src/tests=75 | hist 1005
task-9 MERGED liveBody: task-478/task-488/task-493/task-498/task-527 draftBody: - | src/tests=82 | hist 207
task-10 MERGED liveBody: task-588 draftBody: - |  | hist 13
task-13 DROPPED liveBody: task-588 draftBody: - |  | hist 24
task-65 DROPPED liveBody: - draftBody: - | backlog/decisions=1 | hist 7
task-67 DROPPED liveBody: task-343/task-345 draftBody: - | queue-MCFRONTEND=1,backlog/decisions=5,scripts/other=2,src/tests=1 | hist 196
task-72 LATER liveBody: task-466/task-71 draftBody: - | queue-MCFRONTEND=1 | hist 74
task-75 DROPPED liveBody: task-484/task-521 draftBody: - | queue-MCFRONTEND=2 | hist 88
task-76 DROPPED liveBody: task-132/task-484/task-79 draftBody: - | queue-MCFRONTEND=2 | hist 82
task-77 DROPPED liveBody: task-130/task-495 draftBody: - | queue-MCBYLAWS=1,docs/specs=2,scripts/other=5,src/tests=2 | hist 202
task-98 DROPPED liveBody: task-534/task-541/task-556/task-97 draftBody: - | queue-MCBYLAWS=1,scripts/other=5,src/tests=3 | hist 235
task-110 MERGED liveBody: task-311/task-312/task-313 draftBody: - |  | hist 16
task-112 MERGED liveBody: task-311/task-312/task-313 draftBody: - |  | hist 16
task-125 DROPPED liveBody: task-485/task-502 draftBody: - |  | hist 60
task-127 DROPPED liveBody: task-132/task-343/task-345/task-484/task-486/task-518/task-522/task-535/task-536 draftBody: - | queue-MCFRONTEND=4,backlog/decisions=2,docs/specs=4,src/other=1 | hist 571
task-128 DROPPED liveBody: task-484/task-489/task-518 draftBody: - | queue-MCFRONTEND=3,scripts/other=2,src/tests=7 | hist 158
task-129 DROPPED liveBody: task-484 draftBody: - | queue-MCFRONTEND=2,scripts/other=1,src/other=1,src/tests=2 | hist 124
task-131 DROPPED liveBody: task-132 draftBody: DRAFT-19 | backlog/decisions=2,backlog/drafts+archive=1 | hist 32
task-133 DROPPED liveBody: task-130/task-132/task-277/task-495 draftBody: - | queue-MCFRONTEND=1,scripts/other=1 | hist 112
task-144 MERGED liveBody: task-487 draftBody: - |  | hist 10
task-148 DROPPED liveBody: - draftBody: - | backlog/decisions=1 | hist 3
task-149 DROPPED liveBody: - draftBody: - | backlog/decisions=1 | hist 2
task-165 DROPPED liveBody: - draftBody: - | backlog/decisions=1 | hist 2
task-189 DROPPED liveBody: task-188/task-487/task-94 draftBody: - | docs/specs=1,scripts/other=3,src/tests=1 | hist 138
task-210 DROPPED liveBody: task-132 draftBody: - | queue-MCFRONTEND=1,scripts/other=1,src/tests=1 | hist 79
task-211 DROPPED liveBody: task-132 draftBody: - | queue-MCFRONTEND=1,scripts/other=1,src/tests=1 | hist 91
task-212 DROPPED liveBody: task-221/task-281/task-535 draftBody: - |  | hist 6
task-218 DROPPED liveBody: task-487/task-500/task-519 draftBody: - |  | hist 98
task-219 DROPPED liveBody: task-487/task-500/task-519 draftBody: - |  | hist 94
task-220 DROPPED liveBody: task-221/task-284 draftBody: - |  | hist 3
task-255 DROPPED liveBody: task-256/task-260/task-288/task-290/task-536 draftBody: - | docs/specs=1 | hist 22
task-317 DROPPED liveBody: task-267/task-313/task-510/task-525/task-564/task-583 draftBody: - | queue-MCFRONTEND=4,backlog/decisions=3,backlog/other=1,docs/specs=4,repo-other=12,scripts/other=19,src/tests=5 | hist 816
task-349 DROPPED liveBody: task-285/task-343 draftBody: - |  | hist 11
task-370 DROPPED liveBody: - draftBody: - | backlog/decisions=4,src/tests=1 | hist 172
task-371 DROPPED liveBody: task-583/task-588 draftBody: - |  | hist 50
task-379 LATER liveBody: task-588 draftBody: - |  | hist 107
task-380 DROPPED liveBody: task-265 draftBody: - | backlog/decisions=2 | hist 186
task-382 DROPPED liveBody: task-388 draftBody: - |  | hist 63
task-385 LATER liveBody: task-588 draftBody: - |  | hist 43
task-386 DROPPED liveBody: - draftBody: - | backlog/decisions=4 | hist 16
task-397 DROPPED liveBody: - draftBody: - | backlog/decisions=1 | hist 20
task-398 DROPPED liveBody: task-588 draftBody: - |  | hist 18
task-402 DROPPED liveBody: - draftBody: - | docs/specs=1 | hist 139
task-403 LATER liveBody: task-588 draftBody: - |  | hist 24
task-404 LATER liveBody: task-588 draftBody: - | docs/specs=1 | hist 140
task-405 LATER liveBody: task-588 draftBody: - |  | hist 45
task-409 LATER liveBody: task-588 draftBody: - |  | hist 54
task-413 LATER liveBody: task-588 draftBody: - |  | hist 17
task-415 LATER liveBody: task-588 draftBody: - |  | hist 15
task-417 LATER liveBody: task-588 draftBody: - |  | hist 11
task-420 LATER liveBody: - draftBody: - | queue-MCBYLAWS=1,backlog/decisions=3 | hist 301
task-425 DROPPED liveBody: - draftBody: - | backlog/decisions=4 | hist 3
task-426 LATER liveBody: task-588 draftBody: - |  | hist 43
task-427 DROPPED liveBody: - draftBody: - | backlog/decisions=14 | hist 577
task-428 LATER liveBody: task-588 draftBody: - |  | hist 20
task-429 LATER liveBody: - draftBody: - | backlog/decisions=2 | hist 73
task-434 LATER liveBody: task-558 draftBody: - | queue-MCFRONTEND=2,docs/specs=22,src/tests=1 | hist 2891
task-443 LATER liveBody: - draftBody: - | backlog/decisions=2 | hist 6
task-447 LATER liveBody: - draftBody: - | backlog/decisions=4 | hist 1217
task-455 DROPPED liveBody: task-484/task-486/task-566 draftBody: - | queue-MCFRONTEND=1 | hist 131
```

## Condition 3 and the task-588 exemption

dead-scan2.mjs counts every live card body, so it lists the cards that only this card's body names under NAMED. The exemption: task-588's own body is not counted as naming, because the operator's yes answered exactly the question of putting the archive on this card. RR-1405 (2026-12-24, MORNING-DECISIONS.md:7618-7619), asked: 'Do you want me to add the archive of the safe dead cards to that records card, after a reader check?'; operator, verbatim: 'yes'. Every other naming by a live card still fails a card (task-371 is named by task-583 as well and stays failed). The exemption is applied by a separate reader of dead-scan2.json, not by an edit of the scan scripts:

```
import fs from 'node:fs';
const rows = JSON.parse(fs.readFileSync('dead-scan2.json', 'utf8'));
const c1 = rows.filter((x) => ['MERGED', 'DROPPED'].includes(x.status) || (['LATER', 'WAITS'].includes(x.status) && x.trailerExact === 0));
const c2 = c1.filter((x) => x.liveDeps.length === 0 && x.draftDeps.length === 0);
const safe = c2.filter((x) => Object.keys(x.nonHist).length === 0 && x.liveBody.filter((b) => b !== 'task-588').length === 0 && x.draftBody.length === 0);
console.log('SAFE with task-588 body exempt', safe.length, safe.map((x) => x.id).join(' '));
for (const x of safe) console.log(x.id, x.status, 'trailerExact', x.trailerExact, 'otherBranchTrailer', x.otherRefsTrailer, 'liveBody', x.liveBody.join('/') || '-', 'deadBodyCount', x.deadBody, 'hist', x.hist);
```

Its output:
```
SAFE with task-588 body exempt 29 task-10 task-13 task-103 task-106 task-107 task-108 task-109 task-145 task-158 task-159 task-166 task-169 task-171 task-206 task-261 task-379 task-385 task-398 task-400 task-403 task-405 task-408 task-409 task-413 task-415 task-416 task-417 task-426 task-428
task-10 MERGED trailerExact 0 otherBranchTrailer 0 liveBody task-588 deadBodyCount 1 hist 13
task-13 DROPPED trailerExact 0 otherBranchTrailer 0 liveBody task-588 deadBodyCount 0 hist 24
task-103 MERGED trailerExact 0 otherBranchTrailer 0 liveBody - deadBodyCount 0 hist 2
task-106 MERGED trailerExact 0 otherBranchTrailer 0 liveBody - deadBodyCount 0 hist 2
task-107 MERGED trailerExact 0 otherBranchTrailer 0 liveBody - deadBodyCount 0 hist 2
task-108 MERGED trailerExact 0 otherBranchTrailer 0 liveBody - deadBodyCount 0 hist 2
task-109 MERGED trailerExact 0 otherBranchTrailer 0 liveBody - deadBodyCount 0 hist 2
task-145 MERGED trailerExact 0 otherBranchTrailer 0 liveBody - deadBodyCount 0 hist 2
task-158 MERGED trailerExact 0 otherBranchTrailer 0 liveBody - deadBodyCount 0 hist 2
task-159 MERGED trailerExact 0 otherBranchTrailer 0 liveBody - deadBodyCount 0 hist 2
task-166 MERGED trailerExact 0 otherBranchTrailer 0 liveBody - deadBodyCount 0 hist 2
task-169 MERGED trailerExact 0 otherBranchTrailer 0 liveBody - deadBodyCount 0 hist 2
task-171 MERGED trailerExact 0 otherBranchTrailer 0 liveBody - deadBodyCount 0 hist 2
task-206 MERGED trailerExact 0 otherBranchTrailer 0 liveBody - deadBodyCount 1 hist 4
task-261 MERGED trailerExact 0 otherBranchTrailer 0 liveBody - deadBodyCount 0 hist 2
task-379 LATER trailerExact 0 otherBranchTrailer 0 liveBody task-588 deadBodyCount 1 hist 107
task-385 LATER trailerExact 0 otherBranchTrailer 0 liveBody task-588 deadBodyCount 0 hist 43
task-398 DROPPED trailerExact 0 otherBranchTrailer 0 liveBody task-588 deadBodyCount 0 hist 18
task-400 DROPPED trailerExact 0 otherBranchTrailer 0 liveBody - deadBodyCount 1 hist 87
task-403 LATER trailerExact 0 otherBranchTrailer 0 liveBody task-588 deadBodyCount 2 hist 24
task-405 LATER trailerExact 0 otherBranchTrailer 0 liveBody task-588 deadBodyCount 10 hist 45
task-408 DROPPED trailerExact 0 otherBranchTrailer 0 liveBody - deadBodyCount 0 hist 9
task-409 LATER trailerExact 0 otherBranchTrailer 0 liveBody task-588 deadBodyCount 1 hist 54
task-413 LATER trailerExact 0 otherBranchTrailer 0 liveBody task-588 deadBodyCount 0 hist 17
task-415 LATER trailerExact 0 otherBranchTrailer 0 liveBody task-588 deadBodyCount 0 hist 15
task-416 DROPPED trailerExact 0 otherBranchTrailer 0 liveBody - deadBodyCount 0 hist 3
task-417 LATER trailerExact 0 otherBranchTrailer 0 liveBody task-588 deadBodyCount 0 hist 11
task-426 LATER trailerExact 0 otherBranchTrailer 0 liveBody task-588 deadBodyCount 2 hist 43
task-428 LATER trailerExact 0 otherBranchTrailer 0 liveBody task-588 deadBodyCount 0 hist 20
```

Result: 29 cards pass conditions 1 to 3, the same 29 as the reader check SEAT-ARCHIVE.txt (271370f2df94).

Dead cards that name a listed id (dead-labelled, so not counted as naming, condition 3 in words): task-3 (DONE) names task-10; task-68 (BUILT) names task-206; task-375 (OPERATOR) names task-400; task-396 and task-406 (OPERATOR) name task-403. task-408 (dead, DROPPED) depends on task-398; both are on the list and move together. task-398 holds the assignee @lane-BL-FOLDCHECK; no folder of that name exists under docs/reports/lanes (checked by ls), so neither the fold's lane scan nor the close check's H10 scan fires. No live card or draft names task-398 or task-408 (grep of backlog/tasks and backlog/drafts; task-588 only). docs/reports hits are history (the hist column above).

## Condition 4

The rulings file ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md (7,627 lines) was searched for each of the 22 ids with the card prefix (task-, Task, card) and, for the seven open or dropped ids, for the bare number. The bare-number hits:

```
== 385 lines 4
  1385: ...nd B; tasks added to Increment 1·B: task-380 FIX.FRESH, 381 STD.HOOKS, 382 STD.SCAN, 383 STD.ROUTE, 384 STD.REPORT-OWN, 385 GATE.B-EXT, 386 VERIFY.ALL, 387 RULES.ACC, 388 MF.RULES (task-379 kept, cut scope)....
  1467: ...T, V2.LAYOUT, V2.PROOF; label McFix V2 on 397 to 402 and 405; 403 and 404 superseded; relevance notes on 366, 379, 382, 385, 386 (recommendations, statuses unchanged). Nothing launched....
  1609: ...he existing search binding. Recommended yes. - Task 409, storey heights, is in Increment 1·B. Recommended yes. - Record 385, 397, 400 and 404 as dropped, and 371 and 377 as closed superseded. Recommended yes."...
  7624: ... the 14 MERGED and 5 DROPPED as they read, and task-385, 403 and 413 set DROPPED first with RR-0998 and RR-1405 quoted (385 also with the 2026-11-20 "approved"), then archived; (2) seven stay: task-379 and 409 (kept or placed by operator ru...
== 398 lines 3
  458: ...- INC6-BUILD report (inc6/BUILD-LOG-20261116.md): module + 8 test files + mig 329/330 + seeds + dry run (N1 resolves 398,257 cells at 45; N2 0 cells: R-INC6-1 needed). F-9: seed edits change every Layer 3 row's content_sha → inc 6 needs ...
  1458: ...lestone objectives. 2. One coverage review of the table itself. 3. Do the coverage review first." and the McFix Z tasks 398 to 405....
  1921: ...es already built are kept; unbuilt gate cards are withdrawn ((a)3, (b)1, (e)): tasks 400, 402, 408, 416, 397 withdrawn; 398 and 371 withdrawn after a read-only look at their branches; 424 kept ("keep is quick"); 386 kept....
== 400 lines 19
  1414: ...- Size: 6 to 7 tasks. Typed page code about 975 -> about 625 lines; about +750 table rows, +400 schema. Acceptance: today's 41 goldens reproduced byte for byte; stop rule if the pilot cannot....
  1572: ...nchecked plan. - Task 399: no close without an outcome for every confirmed finding, so I cannot let findings drop. Task 400 is now functional to the best of our ability ."...
  1573: ...(section 6.4 roster for this subject, round 2, fold validation) runs on the resulting plans before any build; (4) "Task 400 is now functional to the best of our ability" is read as referring to task-410 (the whole-change check, ordered fini...
  1609: ...g search binding. Recommended yes. - Task 409, storey heights, is in Increment 1·B. Recommended yes. - Record 385, 397, 400 and 404 as dropped, and 371 and 377 as closed superseded. Recommended yes."...
  1921: ...5. GATES: gates already built are kept; unbuilt gate cards are withdrawn ((a)3, (b)1, (e)): tasks 400, 402, 408, 416, 397 withdrawn; 398 and 371 withdrawn after a read-only look at their branches; 424 kept ("keep is qu...
  3345: ...eadline. Decision 5 yes: concept image dimensions are roof form, storeys, lot-size band, corner, plus style. CoA 4: the 400/400/750/1,000 m reaches are a starting point, not final; investigate more. CoA 5 yes: a one-lot pilot may go ahead b...
  4159: ...Operator, verbatim: "approved 2. The task-499 stop: I recommend 400,000 characters in up to seven parts."...
  4160: ...ked (my message before): "Still waiting on you: 1. "Capture row yes" for task-508 ... 2. The task-499 stop: I recommend 400,000 characters in up to seven parts." (the range measured 357,651 after the notes step, over RR-0790's 320,000; the ...
  4161: ...Ruled: approved. task-499's stop is 400,000 characters and its output review runs in up to seven parts. Replaces RR-0790's 320,000 and five parts....
  4552: ...re now on the card's Files line and are counted; every single-file bound held. Option 1: four parts, the stop raised to 400,000, this card only, the 29 scorecard reports in their own part. Option 2: leave the 29 reports out of the review (a...
  4554: ...Reading (mine, not a ruling beyond his words): task-507 only, output review only; four parts; stop 400,000; bound 140,000 for the part holding explained-diffs.json alone and 110,000 for the other three; the 29 scorecard...
  4558: ...e code, migration, seeds and records), part 4 43,588 (the tests and two generated admin files); total 386,488 under the 400,000 stop; the lens setting --max 173400, under the tool's ceiling of 200,000 (RR-0716)....
== 403 lines 3
  118: ...ds y: McTest LOCAL thresholds: p95 ≤ 250 ms at S-50 and S-200, ≤ 500 ms at S-500; error rate ≤ 0.1 %; zero 5xx; 429 and 403 REPORT_LIMIT_REACHED reported as their own classes, never errors. Then wire S-50 into the nightly (MF81-10)....
  1467: ...- Tasks added: V2.LIST, V2.LAYOUT, V2.PROOF; label McFix V2 on 397 to 402 and 405; 403 and 404 superseded; relevance notes on 366, 379, 382, 385, 386 (recommendations, statuses unchanged). Nothing launch...
  7624: ...ruled: (1) the archive is 22 of the 29 the reader check passed: the 14 MERGED and 5 DROPPED as they read, and task-385, 403 and 413 set DROPPED first with RR-0998 and RR-1405 quoted (385 also with the 2026-11-20 "approved"), then archived; ...
== 408 lines 1
  1921: ...5. GATES: gates already built are kept; unbuilt gate cards are withdrawn ((a)3, (b)1, (e)): tasks 400, 402, 408, 416, 397 withdrawn; 398 and 371 withdrawn after a read-only look at their branches; 424 kept ("keep is quick"); 386...
== 413 lines 1
  7624: ...1) the archive is 22 of the 29 the reader check passed: the 14 MERGED and 5 DROPPED as they read, and task-385, 403 and 413 set DROPPED first with RR-0998 and RR-1405 quoted (385 also with the 2026-11-20 "approved"), then archived; (2) seve...
== 416 lines 1
  1921: ...5. GATES: gates already built are kept; unbuilt gate cards are withdrawn ((a)3, (b)1, (e)): tasks 400, 402, 408, 416, 397 withdrawn; 398 and 371 withdrawn after a read-only look at their branches; 424 kept ("keep is quick"); 386 kept...
```

Reading: :1385 placed 385 in Increment 1·B and the later 'approved' of 2026-11-20 (:1609-1610) to 'Record 385, 397, 400 and 404 as dropped' overtakes it; :1921 (RR-0385 item 5) withdraws 398, 400, 408 and 416; :1572-1573 'Task 400 is now functional' is read there as task-410; :1467 names 403 superseded; :7624 is the orchestrator's plan fold, not a ruling. No ruling is carried only by one of the 22 and still unbuilt, and no ruling keeps, cuts or places one of them. The 14 MERGED ids and task-13 have no hit with the card prefix.

The seven of the 29 that fail condition 4 and stay (design rulings A1 and A2): task-379 (kept with cut scope, :1385; owner of the report-compute parity lock), task-409 (placed in Increment 1·B, :1609-1610), task-426 (only repo copy of 'Yes change the working - obviously', :1749; three wording copies owed), task-428 (only repo copy of 'Mcfix cleanup is approved', :1797; part 2 owed), task-405 (only repo copy of 'I dont want to rule on every single fold'; cleanup verdict e), task-415 and task-417 (cleanup verdict e, left for the operator).

## Final list, 22

- 14 MERGED, archived as they read: task-10, 103, 106, 107, 108, 109, 145, 158, 159, 166, 169, 171, 206, 261.
- 5 DROPPED, archived as they read: task-13, 398, 400, 408, 416.
- 3 LATER, set DROPPED first with the rulings quoted, then archived: task-385, 403, 413.

Diff against the reader check's 29 (final list minus the 29: none, so it is a subset; the 29 minus the final list: the seven above):

```
final count 22 | reader check count 29
in final, not in the 29: none
in the 29, not in final: task-379 task-405 task-409 task-415 task-417 task-426 task-428
```

A failing or unobtainable script would have stopped the archive with nothing moved; both scripts ran with exit 0.
