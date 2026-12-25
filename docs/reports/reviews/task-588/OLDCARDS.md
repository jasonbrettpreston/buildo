# OLDCARDS.md: task-588, the old-card verdicts, the true-ups, the archive figures and the operator list (written once, at C7)

Lane mcold588, branch wf2/mcold588. Heads at launch: board wf2/board 75455b5c5, lane HEAD 75455b5c5, origin wf1/mb-rulings 53cee2dbf. Decision records on the board at the branch point (entered by the orchestrator before launch, board commit 34a749bd4): decision-373 (RR-1405) and decision-374 (RR-1403). The lane ran no decision tool. Records only: no code, test or spec rule changed.

## 1. Sources on record (C0)

| text | path | sha256 |
|---|---|---|
| Old-Card-Checker-A (task-354, 366, 376, 381, 383) | docs/reports/reviews/task-588/CHECKER-A.txt | b5077c9bf0ba576f441ef88cfd0d3914e00e934d6ba7d87748d704d32862c723 |
| Old-Card-Checker-B (task-389, 411, 90, 373, 377) | docs/reports/reviews/task-588/CHECKER-B.txt | b210856a4b753725c20923a3aad36fe9285ea35dfdafe2b08d72ab3abc8dfd46 |
| Old-Card-Checker-C (task-378, 395, 372, 374, 384) | docs/reports/reviews/task-588/CHECKER-C.txt | ca01d31c9051969c101e702976064695b8066c9472fcd6aa970915da70eaff23 |
| Reader check | docs/reports/reviews/task-588/SEAT-ARCHIVE.txt | 271370f2df943769340d8484c711a56990f7b141e933f79870e2badc9b68c13a |

All four equal the plan's hashes; each is a byte-for-byte copy of the saved file in ~/Buildo-scratch/mcfrontend/oldcards/. No source was missing or empty.

## 2. Verdicts on the 15 cards (C6a, C6b)

| card | checker | verdict | MED items and owner | by-class N (lane FINDINGS file) | checker's own count | task-583 sentence |
|---|---|---|---|---|---|---|
| task-354 | A | SOUND | none | UNVERIFIED (BL-MOBILECI has no FINDINGS file) | none stated | yes |
| task-366 | A | SOUND WITH OPEN ITEMS, all LOW | none | 178 (BL-COMPLY2) | 178 | yes |
| task-376 | A | SOUND WITH OPEN ITEMS (defect 4 a record gap, AC 3 not met) | none | 162 id lines (BL-FIXSPECS; its own total line says 132 lens lines) | 162 | yes |
| task-381 | A | SOUND WITH OPEN ITEMS, all LOW | none | 144 (BL-HOOKS3) | none stated | yes |
| task-383 | A | SOUND WITH OPEN ITEMS, all LOW | none | 154 (BL-THINROUTE, fix round 1) | 70 | yes |
| task-389 | B | SOUND WITH OPEN ITEMS, LOW | none | 201 id lines, 195 BUG or DEFER (BL-LEGAL) | about 200 | yes |
| task-411 | B | SOUND WITH OPEN ITEMS, all LOW | none | 232 (BL-AREAFACTOR) | 232 (about 190 by class) | yes |
| task-90 | B | SOUND WITH OPEN ITEMS | A-ST3 ceiling clause; A-ST5b: operator list, policy wording, no code owner (RR-1018) | UNVERIFIED (BL-STN1 FINDINGS holds own F-1 to F-12; lens findings in TRIAGE.md) | none stated | yes |
| task-373 | B | SOUND WITH OPEN ITEMS, LOW | none | 123 id lines, 121 BUG or DEFER (BL-FIXSEMI) | 121 | yes |
| task-377 | B | SUPERSEDED, set DROPPED | none (C1 parity lock owed to task-379) | 102 (BL-VERIFYC) | VERIFY.md C2 to C4 read through REPORT.md | yes |
| task-378 | C | SOUND WITH OPEN ITEMS | UNRESEARCHED gap: owner task-545 | 125 (BL-FIXTUNE) | 325 (method note), about 150 (UNVERIFIED list) | yes |
| task-395 | C | SOUND WITH OPEN ITEMS | UNRESEARCHED gap: owner task-545 | 325 (BL-CFGBOUNDS) | 325 | yes |
| task-372 | C | SOUND WITH OPEN ITEMS, LOW | none | 82 (BL-FIXPROJ count line: plan 44, output 38) | none stated | no (text absent) |
| task-374 | C | SOUND WITH OPEN ITEMS, LOW | none | 129 (BL-FIXFOOT) | 129 (section), 162 (method note) | no (text absent) |
| task-384 | C | SOUND WITH OPEN ITEMS | three shrink-only pin holes: task-285, long-lived and undated (confirmed by reading, not edited) | 194 and 305 id lines (BL-REPORTOWN, BL-REPORTOWN2) | 229 and 359 (the files' line counts) | no (text absent) |

All lane folders are under docs/reports/lanes/2026-11-20/. Counts are BUG or DEFER id lines counted by the lane from each FINDINGS.md. No HIGH defect is live among the findings the checkers read. No card moved to BUILT or DONE; only task-377 (OPERATOR to DROPPED) and task-496 (RUNNING to OPERATOR) changed status. No label changed. The Grounded: and Recommendation: lines on the 14 cards other than task-377 are unchanged.

## 3. Cites re-read at the lane head (board head 75455b5c5, lane head fb0039071)

| card | cite as the checker gave it | at the lane head |
|---|---|---|
| task-354 | mobile/__tests__/reportScreens.golden.test.ts:33, :354; parcelScreens.golden.test.ts:393, :127; Spec 100:191 | yes |
| task-366 | rule-lists.mjs:407, :412, :384, :619; rule-lists.json:271; check-lane-close.mjs:1298, :1347, :1351, :1327, :1317, :1289, :60 | yes |
| task-366 | rule-lists.mjs:560-565 and :875-880 | yes (milestoneLetter at :559-565; the letter read at :879) |
| task-376 | Spec 100:136, :134; contract_parcels_lookup.descriptor.json:6; lookup route.ts:124-129; Spec 135:53 | yes |
| task-381 | useParcelPageHooks.ts:15, :20-21, :34 | drift: :16, :21-22, :35 |
| task-383 | lookup-flow.ts:38; lot-size/route.ts:61, :74; customer-report-read.logic.test.ts:824 | yes |
| task-383 | customer-report-read.logic.test.ts:809 (T10 toEqual) | drift: :811 |
| task-389 | site-footer.logic.test.ts:78; search-parity.golden.test.ts:51, :81, :118; parcelSearch.ts:324; SearchBinding.tsx:266 | yes |
| task-389 | parcelScreens.golden.test.ts:386 | drift: the test name is at :385 |
| task-411 | mobile/src/lib/schemas.ts:204; types.ts:15 (src/app/api/leads/detail/[id]/types.ts); buildAnimation.ts:61 | yes |
| task-90 | 69a_mcbylaw_register.md:698 (ceiling clause) | drift: the ceiling clause waits at :700; A-ST5b at :697 |
| task-373 | semiQuestion.ts:28-36; semi-question.tsx:88-90; useParcelLookup.ts:314-317 | yes (storeAnswer at :89, the hook at :315) |
| task-377 | report-compute.ts:146 | yes |
| task-378 | sliceConfig.ts:15 (throw) | drift: throw at :16, written :14-16 |
| task-378 | useParcelLookup.ts:362 against :368 | the checker's own drift (function at :362, staleTime at :368) |
| task-378 | fix-tune.logic.test.ts:33, :76 | yes, at src/tests/fix-tune.logic.test.ts |
| task-395 | surface-conformance.logic.test.ts:1273-1275, :1331-1333; sliceConfig.ts:21-26 | yes |
| task-395 | sliceConfig.ts:13 (sliceNumber), :17 (null check) | drift: :14, :18 |
| task-372 | CoaClassificationPanel.tsx:280; project.ts:618-621, :639; units.js:32; write.js:312 (scripts/lib/step/write.js, reads '10.7639104167') | yes |
| task-374 | ReportPage.tsx:679, :14, :684, :695; footerNode.ts:7 | yes |
| task-384 | surface-conformance.logic.test.ts:1105-1117 (pin function) | drift: :1111-1122 |
| task-384 | surface-conformance.logic.test.ts:1100 (isDisplayText), :1119 (count compare); bindings.json:29-31; binding_web_report.descriptor.json:127-128 | yes |
| task-545 line | validate-descriptor.mjs:35; screen-checks.mjs:215-216; emit-mobile-surfaces.mjs:69, :103; screen-checks.logic.test.ts:64; Spec 126:398, :960 | yes |

## 4. The true-ups

- task-377 (C6b): DROPPED with the ruling line, the two rewritten lines and a dated note with the true basis (design rulings F1 and F2). The diff showed the status, the updated date, the ruling line, the two rewritten lines and the note, and nothing else. The fallback (F3) was not needed.
- task-496 (C2, C6b): commit 8594b9d84 cherry-picked with --no-commit and committed with git commit -C 8594b9d84 through the real hooks as 2917ffb90 (patch id 18ab94f149f9 for both). Then the Grounded: and Recommendation: lines of design ruling G2, the dated note quoting RR-1404, and the status OPERATOR, set last. Branch wf2/mcdb496 still holds the one commit 8594b9d84, now carried here as 2917ffb90; do not merge the branch (it would conflict on the card's updated_date line and the notes tail) and do not prune it until the operator has seen the fold; deleting the branch is the operator's act, not the lane's.
- task-545 (C6b): one acceptance line, #15, text H2. The lane head shows the emitter still skips non-numbers (emit-mobile-surfaces.mjs:69) and no generated slice carries the word (0 files under mobile/src/generated/surfaces), so the line was added. The diff showed one acceptance line and the updated date.
- task-285: confirmed by reading only (WAITS, m-13, priority low, due 2026-11-19; the dated note of 2026-12-22 carries the three holes and a correction note says the owed line stands). Not edited.
- Pointer notes: task-405 and task-428 (C6a).

## 5. The archive (C1, C3, C4, C5)

- Recompute: RECOMPUTE.md (C1, 95ee4852c). 29 pass conditions 1 to 3, the same 29 as the reader check; condition 4 keeps seven; the final list of 22 is a subset of the 29.
- C3 (d6aeb2caa): task-385, 403 and 413 set DROPPED with a ruling line quoting RR-0998 and RR-1405 (385 also the approval of 2026-11-20), one dated note each, status last.
- C4 (99e044fd1c97d1ab280e5871da64deb989b90d39): the 22 moves, card tool, lane worktree, moves only.
- C5: ARCHIVE-PROOF.md: 22 R100 lines, blob equal 22 of 22.
- The 22: task-10, 103, 106, 107, 108, 109, 145, 158, 159, 166, 169, 171, 206, 261 (MERGED, as they read); task-13, 398, 400, 408, 416 (DROPPED, as they read); task-385, 403, 413 (set DROPPED first).
- Undo: node_modules/.bin/backlog task restore task-N per id in a worktree, or one git revert of C4. Never delete. The 22 carry no note; a later ruling that names one needs restore, edit and archive again.
- No hook checks the archive. Spec 137 section 5 names backlog/tasks only; a first-use archive note in Spec 137 and a weekly-check line for the archive folder are spec edits left to the orchestrator (design ruling M2); none is made here.

## 6. Figures before and after

| figure | before (lane head 75455b5c5) | after (lane head 4b37d1b37) | plan |
|---|---|---|---|
| cards in backlog/tasks | 588 | 566 | 588 to 566 |
| cards in backlog/archive/tasks | 0 | 22 | 22 |
| READY | 85 | 83 | 85 to 83 |
| OVERDUE | 195 | 195 | 195 |
| DUE | 0 | 0 | 0 |
| OPERATOR | 30 | 30 (task-377 left, task-496 joined) | 30 |
| status check | 8 findings (FAIL b), 123 warnings | 8 findings, 123 warnings | 8, then about 22 more FAIL b |
| rule-lists check-tasks | exit 0 (254 lines) | exit 0 (250 lines: archived cards no longer listed) | exit 0 |
| rule-lists page --check | current | current | unchanged |
| backlog doctor | no duplicate ids | no duplicate ids | no new duplicate ids |

Commands: node scripts/analysis/backlog-next.mjs --today 2026-12-24; node scripts/analysis/backlog-status-check.mjs; node scripts/analysis/rule-lists.mjs check-tasks; node scripts/analysis/rule-lists.mjs page --check; node_modules/.bin/backlog doctor.

Differences explained, figures not moved:
- Status check: no new FAIL b. The check reads Task trailers with git's trailer parser (backlog-status-check.mjs:32, %(trailers:key=Task)), which reads only the last paragraph of a message; this lane's messages, like the task-583 precedent (a22a76a97, 4f3b5225b), end with a separate Co-Authored-By paragraph, so their Task lines are not parsed there. The commit-time hooks passed every commit. The check is advisory and wired to no hook.
- READY: 385 and 403 left READY when set DROPPED, a correction, not a loss. Dead-labelled cards still READY after the change: task-379, 390, 391, 392, 393, 394, 401, 404, 405, 409, 428, 429, 434, 443, 447 (the plan listed nine of these; 390 to 394 and 401 are also READY and dead).
- Bytes: the 22 moved files hold 95,694 bytes at C4; the plan's 92,984 was measured before C3 added the ruling lines and notes to three of them.

Readers of an archived card: backlog-lib.mjs readItems reads backlog/tasks and backlog/drafts only, so every tool on it stops seeing the 22; backlog-next and backlog-brief read an archived dependency as not done or absent; mcadopt-cards keeps only the McAdopt label (none of the 22 has it); proof-slice and report-page TG2 and TG3 read none of the 22. The station run is the check of the tests that read live cards.

## 7. For the operator, listed once (operator points 1 to 5, defaults applied)

The lane waited on none of these (RR-1229, RR-1311). Each default is applied and reversible.

1. Operator point 1, seven cards taken off the archive list (this archives 22, less than his yes to 29): task-379 (kept with cut scope, 'task-379 kept, cut scope', MORNING-DECISIONS.md:1385; owns the report-compute parity lock); task-409 ('approved', :1609-1610, to 'Task 409, storey heights, is in Increment 1·B. Recommended yes.'); task-426 (only repo copy of 'Yes change the working - obviously', :1749; three wording copies owed); task-428 (only repo copy of 'Mcfix cleanup is approved', :1797; part 2 owed); task-405 (only repo copy of 'I dont want to rule on every single fold'; cleanup verdict e); task-415 and task-417 (cleanup verdict e). Recommended: keep the seven until the two quotes are decision records and the owed work sits on a live card, and until he says merge into 386 or keep for 405, 415 and 417; 379 and 409 only by a new ruling. Default applied: all seven stay; the archive is 22.
2. Operator point 2, by class: on the 15 cards the named, HIGH, MED and code-level findings were ruled one by one and the rest by class, with the count on each note (section 2). This asks for less than RR-1403 read as finding by finding. Recommended: class ruling with counts is enough; name a card for a one-by-one pass on a new card. Default applied: by class, counts stated.
3. Operator point 3: task-385 was approved dropped on 2026-11-20 and read LATER; it is now DROPPED with his word quoted and archived (undo: restore). task-404 was approved dropped too, still reads LATER and stays only because Spec 08 names it. Recommended: set 404 DROPPED on the same approval (card 428 still owns that move). Default applied: 404 left unchanged and listed.
4. Operator point 4, task-90's two storage policy points, policy wording with no code owner (RR-1018): the A-ST3 ceiling clause is unruled (69a:700); for A-ST5b (the tester's 309 rows) he answered 'whatever is prudent' (MORNING-DECISIONS.md:719) but the register still reads OPEN (69a:697). Recommended: rule the ceiling after the task-273 measure; accept 'whatever is prudent' as no special case for testers (A-ST5b not adopted). Default applied: both stay open and listed.
5. Operator point 5, the dead cards not archived:
   - The 49 that pass conditions 1 and 2 but are named somewhere, by place (SEAT-ARCHIVE.txt C(2)): live card bodies only (11): 110, 112, 125, 144, 212, 218, 219, 220, 349, 371, 382; backlog/decisions only (12): 6, 65, 148, 149, 165, 397, 386, 425, 427, 429, 443, 447; docs/specs plus live notes (3): 255, 402, 404; queue row prose (7): 72, 75, 76, 133, 455, 420, 434; code, test or data text (16; the reader check heads this group 13 but lists 16): 2, 7, 9, 67, 77, 98, 127, 128, 129, 189, 210, 211, 317, 370, 380, 131. The lane recompute gives the same 49 (62 named, less the 13 named only by this card's body).
   - The 5 that fail condition 2: task-179 (dependents 197, 221, 297, 299), task-187 (196, 202, 221, 295), task-215 (221, 233), task-217 (221), task-139 (draft-15).
   - The 12 records-only cards with a trailer (fail condition 1 as read): 80, 81, 190, 216, 357, 391, 392, 393, 394, 401, 414, 504 (357 and 391 to 394 carry McAdopt-SwitchOn).
   - The 203 that stay, counted: 142 fail condition 1 (DONE 53, BUILT 55, OPERATOR 20, RUNNING 1, WAITS 4, LATER with a trailer 9; the 12 are among them), 5 fail condition 2, 49 are named, 7 are taken off the list.
   Recommended: leave them; the 11 named only in live card bodies are the first candidates once those notes are re-pointed. Default applied: all stay on the board with the label dead.

## 8. Not built here, and the owner

- The UNRESEARCHED planted-defect proof: task-545 (acceptance line #15).
- The three pin holes: task-285, long-lived and undated.
- The task-90 policy points, the close route of the OPERATOR cards (RR-1400 point 1), task-404 and the seven kept cards: the operator.
- The Spec 137 archive note and the weekly-check line: the orchestrator.
- Deleting branch wf2/mcdb496: the operator.

## 9. Deviations from the plan text, recorded

- task-377 Recommendation line: the plan's text says the earlier Recommendation is prior text kept in the 2026-12-24 note, but that note does not hold it (grep: the words leave at OPERATOR appeared only in the description). The line written says the 2026-12-25 note of lane mcold588, which quotes both old lines verbatim. Undo: a later note.
- task-428 pointer note: it says task-377 is set DROPPED in the next commit of this lane (C6a came before C6b).
- The C3 commit message carries the RR-0447 trailer without its date; C4 carries it with 2026-11-24 (RR-0447 is dated 2026-11-24, not 2026-11-23). No amend was made.
- Status-check figure and the READY dead list differ from the plan as explained in section 6.
