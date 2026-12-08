# REPORT: lane mcreport522, task-522 (MF-127), stage 1, 2026-12-07

## What landed (branch wf2/mcreport522, no push, no fold, no DB)
- 5da6ba92c C0: prereg-MF-127-1.json (round 258, claimed ~/Buildo-scratch/ids/round-258; CoA totals copied by script from prereg-MF-121-1.json) alone with the card. The card gained the commit 0 note (launch steps measured) and the DoD #8 cite moved 124a :988 -> :992 by the backlog CLI (remove 8-10, re-add 8-10; the diff is the one number). No hook refused it. Note: the card hash now differs from the GROUNDER-PLAN.md Plan line 977e41bec06b (the edit the grounder's ruling 5 asked for; planOnBoard does not compare the hash at close, check-lane-close.mjs:562).
- 0777bcdd2 C1 (review part 1): the three lot rows (R+15), Buildable width (B9.21), Front yard + (estimated) (B9.14.1, role size.row.sub, flags yard_o1/yard_o2), the version line (bylaw_version, source bylaw_resolution_lots:table_version, rule version_line; guard dispatched on rule), tile.cost.sub "(estimate)", the corner lineage CASE (F7 moves with it), the brief pattern, Spec 135 FE-64 dated note, MF-127.json panel, regenerations, landing illustrative hand edit, 32 page fixtures, props member by tools/props.ts.
- 3284f5054 C1 fix (test only): the phone tile test (the station found the pending cost badge drawn first).
- 571a7a02f C1 fix 2: the §2.3 why comment on the new ReportBinding rows line; the C-12 conformance pin of ReportPage.tsx re-measured C-2b 97 -> 98, C-8 187 -> 190 (deviation: the plan expected only a staging comment).

## Launch facts (measured at 74f6763ba)
- task-518 BUILT and folded (0362782ac). Next free id FE-67 (this card takes none).
- Launch grep: report-page.json:2 is a comment hit (not a bound part); owed B9.21 :117/:177/:255, B9.14.1 :123/:183/:261; pending-id list report-page.logic.test.ts:54; no bound part.
- Baselines: 168 rows, 139 gaps, 90 with a task, 49 NO TASK, 6, 23; TG4 74. Measured after C1: 158 rows, 129 / 80 / 49 / 6 / 23; TG4 68 (o1 7, o2 8). The plan figures hold.
- contentProblems (task-518) reused for the row.front_setback RED, not duplicated.

## Deviations (recorded on the card, for the grounder)
1. Field path parcel.bylaw_results.bylaw_version (RS-0: leaf = name).
2. Phone join: picker.rows extended with the groupRows source form via one shared predicate ofBrief, not the size sheet moved onto groupRows (groupRows would give two values to the two B9.2 labels and three to the R+15 labels; the stop clause is kept).
3. versionLine tests in report-footer-date.logic.test.ts (the FE-64 lock), not src/tests/format.logic.test.ts (another module's formatter).
4. The value column reuses class factValueCol; one new class L.rowSub.
5. Two gated-lot pins re-pinned (customer-report-read T5b, customer-report-compute C5): the lot rows and the version line are lot facts sent on a gated lot (plan regression#8: they show on a not-evaluated option).

## Red / green
- Red: docs/reports/red-evidence/MF-127/c1-red.txt: the attempt with the nine test files and the card staged, code set aside (tools/aside.mjs), refused by the pre-commit typecheck (VERSION_RULE, versionLine missing). UNVERIFIED: the typecheck stopped the hook before the related test run, so the individual re-pins were not each seen failing at the parent; customer-report-compute and the (d) re-index were re-pinned after the red attempt (found by the first green attempt).
- Green: 0777bcdd2 hook run: 51 files passed, 1447 tests passed (lane dir green-c1.out).
- Station on 0777bcdd2: FAIL (one phone test). On 3284f5054: FAIL (non-null ceiling, C-12 pin). On 571a7a02f: STATION PASS (30001 tests passed; ~/Buildo-scratch/push-station/pass/571a7a02f855651202e41afed635417793285a79.pass).

## Not done (left)
- C2 (notes and counts), the station on the last work commit, the output review (two parts), the grounder hand-off, C3 close. See NEXT.md.
- ~/Buildo-scratch/ids/MF-127/owner reads "lane: (not launched)"; the lane did not write into the orchestrator's claim; the ids check may want it to name wf2/mcreport522.

## Stage 2 (fresh session, 2026-12-07 evening)
- 53d655023 C2 (review part 2): notes and counts. Page texts panel.note.front_estimated, .simple_box, .storeys, .narrowest, .exception, panel.notes_h, tile.size.count; format.ts EXCEPTION_NOTE_RULE + exceptionNote; project.ts the exception_note guard (parcels exception_number only), the load check of {number}, the flags sheet_o1/o2, reason_o1/o2, exception_o1/o2, width_o2 (the exception value is sent for a shown option only); core.ts the fill widened to option sections ([...labels, ...notes].length; notes.length; 0 notes leaves the heading out) and the assertPage fill check; web ol; phone numbered rows (L.noteRow, L.noteMarker; L.panelNotes + flex-1); Spec 135 FE-41 and FE-34 dated notes; MF-127.json note; landing illustrative and response fixture; page golden response fixtures by hand (v21 an exception lot x604); regenerations.
- 6b179a7ab C2 fix (test only): two existing phone pins that read the chip absent (station on 53d655023 failed mobile-tests: reportScreens.golden CR MED-1, reportPage.behaviour See details label).
- Measured gap table after C2: 154 rows, 125 gaps, 74 with a task, 51 NO TASK, 6, 23 (the plan figures). TG4 68 unchanged.
- Red: docs/reports/red-evidence/MF-127/c2-red.txt: type-clean attempt (typecheck passed), refused by the related run: 24 failed in 6 files, 404 passed. The phone behaviour file did not run in that attempt (UNVERIFIED red); its four new tests passed in the station run on 53d655023.
- Green: 53d655023 hook run 61 files passed (1845 tests); lane dir green-c2.out.
- Station: FAIL on 53d655023 (mobile-tests, the two pins above); see station-c2fix.out for 6b179a7ab.
- 6dcafb137 C2 fix 2 (test only): the C-12 conformance pin of ReportPage.tsx, C-8 190 -> 192 (the notes ol and li); C-2b unchanged at 98. The station on 6b179a7ab failed only this pin; its mobile-tests passed.
- STATION PASS on 6dcafb137: ~/Buildo-scratch/push-station/pass/6dcafb1371ce84ef6ee7cdff72530c85aa1a42af.pass (30017 tests passed in the 6b179a7ab run, which failed only the C-12 pin).
- OUTPUT REVIEW NOT RUN (stopped by the size ruling): the close check's review diff (check-lane-close.mjs --review-diff task-522) is 297,977 characters over 36 files. RR-0882 sets the stop at 200,000. Measured at the commit lines: part 1 (74f6763ba..571a7a02f, C0 + C1 + fixes) is 180,477; part 2 (571a7a02f..6dcafb137, C2 + fixes) is 174,372. Largest file: Spec 135 at 65,090 (each register row is one line, so a dated note reprints the whole row). Context file context-r2.md is 139,291 characters.
- Lane gate: plain run GATE FAIL, on moved refs only (Buildo-wt-board, Buildo-wt-mcengine188, Buildo-wt-mcreport522 HEADs; none is origin). With --allow-ref-move: GATE PASS (mcreport522), scope 348 changed since snapshot.

## Stage 3 (2026-12-08, size ruled by RR-0920 (b))
- Card notes (backlog CLI): the RR-0920 (b) size ruling with the measured figures; one list of every deviation of stages 1 and 2 (16 items) for the reviewers and the grounder.
- Context: docs/reports/reviews/task-522/context-r3.md (backlog-brief.mjs --stage 1, after the two notes).
- Review diff (check-lane-close.mjs --review-diff task-522): 297,977 characters, 36 files, byte-identical to stage 2's, unchanged after the review commit.
- lens-input chunk counts by bound: 120,000 gives 5; 160,000 to 190,000 give 3; 193,203 is the least bound that gives 2 (search to 100). Used 193,300 for lens-input --max and the review tool --max-chars 193300 --ruling RR-0920 (the tool printed "Size bound: 193300 (RR-0920)").
- Chunks (cut at file boundaries by the tool, not at the commit lines; the close check regenerates tool chunks): p1 155,989 characters, 16 paths (docs, mobile, scripts/analysis, src-sql-ledger, report-page.json, report-page.schema.json, report-presentation.json); p2 144,653 characters, 20 paths (page-text, decl, seed, landing, web renderer, projection, core.ts, tests).
- Commit 4b3ac82aa: review records (inputs, outputs, TASK, FINDINGS.md, context-r3, card notes). Hooks green (no src staged).
- Findings: 9 (p1: HIGH 1, LOW 2, NIT 1; p2: LOW 4, NIT 1). p1 verdict FAIL (the phone marker cast), p2 PASS. Nothing fixed before the grounder (RR-0359).
- current-checks: emit-mobile-surfaces --check ok; surface registry clean; rule-lists page current; report-schema current, RS gates PASS.

## Stage 4 (2026-12-08, round 1 fixes; STOPPED before round 2 on the size bound)
- Grounder Sonnet-Rule-O522 round 1 read in full (grounder-out-r1.txt.last; GROUNDER-r1.md sha256 dd0c9951590e..., not placed, not edited).
- Red first, the phone file run on its own (mobile jest, one file): the new lock (no string Text child of the open o1/o2 sheets; markers note.marker.0..N-1; six keys in the slice) failed at the parent 4b3ac82aa (1 failed, 45 passed: the four o1 markers "1."-"4." were strings, nothing else). Deviation 13b: with ReportBinding.tsx and reportPage.ts written at 571a7a02f (commit 2 code set aside), the four commit 2 phone tests and the lock failed ("part o1.42.size.panel.notes ... is not placed"), 31 failed / 15 passed overall; files restored byte for byte. Evidence: docs/reports/red-evidence/MF-127/r1-phone-red.txt.
- Fix a853619e5 (real hooks, GATE OK): marker = { content: `note.marker.${i}` } (no cast, no array copy, no maths); NOTE_MARKER_KEYS (six) in SCREEN_CONTENT_KEYS; six content keys "1."-"6." in mobile_parcel_detail.content.json, slice re-emitted; header ref line; ofBrief why comment (p1#2); read-stored.ts uses VERSION_RULE (p2#1); listitem pin toBe(4), measured first (p1#4); web "RED (planted)" retitled "LOCK (green both)" (dev 11); card Files line widened by the two content paths + dated note (backlog CLI; no refusal). Green: the two phone files alone 68 passed; mobile typecheck clean; no golden or pin moved.
- STATION PASS on a853619e5: ~/Buildo-scratch/push-station/pass/a853619e51fbad1889029c643f4476a80dd6156f.pass.
- 86b33a5b0: the Review round 1 line in the Final Summary (4 fixed, 0 task, 0 ruling, 0 wontfix, 1 pile; grounder GROUNDER-r1.md, triage TRIAGE-r1.md in the lane scratch dir), its own commit, before any round 2 input (task-516 form 7155eb577).
- Round 2 STOPPED: review diff now 311,474 characters over 39 files (+13,497, +4.5% on 297,977). lens-input chunk counts: 120,000 -> 5; 160,000 to 200,000 -> 3; 210,000+ -> 2; least bound for 2 chunks is about 206,445 (search to 100), over the 200,000 ceiling (RR-0716). At 200,000: p1 135,602, p2 137,474, p3 41,716 characters (input files). At 206,445: p1 167,671, p2 146,659. No lens ran; no round 2 file written.
- Growth by file: ReportBinding.tsx +3,697, reportPage.behaviour.test.tsx +3,302, r1-phone-red.txt +3,387 (new), mobile_parcel_detail.json +1,155 (new), content.json +901 (new), read-stored.ts +824, report-page.ui.test.tsx +198. context-r4.md (+1,560 on r3) is in the room too.
- docs/reports/reviews/task-522/context-r4.md is left untracked (made by backlog-brief before the measure; the lane guard refused its removal as a worktree removal); a new context is made at the round anyway.
- Current checks: emit-mobile-surfaces ok; report-schema current, RS gates PASS; surface registry clean; rule-lists page current. Gate: plain FAIL on moved refs only (Buildo-wt-board, -mcengine188, -mcrecords502, -mcreport522; none origin); --allow-ref-move GATE PASS.

## Stage 5 (2026-12-08, review round 2 in three parts by RR-0922 item 1)
- Card note (backlog CLI, append-notes): RR-0922 item 1, operator verbatim "1 y", round 2 in three parts, once, this card only, no bound over 200,000; measured figures (diff 311,474 / 39 files; least three-chunk bound 150,260 with the stale context-r4, sizes 111,510 / 109,844 / 93,438).
- Context: docs/reports/reviews/task-522/context-r5.md (backlog-brief.mjs --stage 1 after the note; 151,654 chars). context-r4.md stays untracked and stale (not committed; the tool numbers by file count, so r5 was made).
- lens-input: 151,332 is the least bound that gives three chunks with context-r5 (151,331 gives four); used 151,400 (rounded to the hundred, the round 1 form). Inputs p1 111,510, p2 109,844, p3 93,438. Review tool --max-chars 151400 --ruling RR-0922, one bare call per part, in parallel; each output prints "Size bound: 151400 (RR-0922)". No empty reply, no re-run.
- Outputs: out-code-review-p1.txt sha256 67abeedaa570406394edd5afb2629f69c5aae495026c648dd0322e9fcc63d95f (7 findings); p2 2aaea9275e0e4503bc9daa9e5a76c41bde5b035582dc1ed0414508997b72aff5 (4); p3 8b0af5e9d83a75ef4e9302a01d70c5f35daba207f4739e76109f21bcc68a2794 (4, p3#1 a bare "BUG severity=none" line). All three verdicts PASS. FINDINGS.md sha256 2102166f1cbb6fa29fcb0fe1f1a2635137faeb9e48528a2173c12affc3e8ec04.
- Commit 4a4b0e45f (real hooks, GATE OK, POLICY CHECKS OK). Review diff byte-identical after it. Nothing fixed (RR-0359).
- current-checks: surfaces ok (8, 55 goldens); surface registry clean; rule-lists page current; report-schema current, RS gates PASS.

## Stage 6 (2026-12-08, close; round 2 ruled by Sonnet-Rule-O522b)
- Precedent copied: the task-523 two-round close (records commit b55daa1ee, closing commit 58e180993): GROUNDER.md and TRIAGE.md in a records commit of their own, then the closing commit with the card and REPORT.md only, same trailers (Operator-Ruling, Spec-diff, Task, McFrontend-Task).
- GROUNDER-r2.md compared with the fenced block of grounder-out-r2.txt.last (cmp: identical), placed by cp as GROUNDER.md, sha256 124e22f6f7e2c5bf8c49d86a3f2bd46e1e7d6614ebda178bcb1257c850cb607f (11,083 bytes). TRIAGE.md: heading plus the nine pile lines exactly as the grounder listed them. check-lane-close.mjs --outcomes: checked 9 ids, clean (the round 2 ids that reuse round 1 names raised nothing).
- e8ecb05f3 records commit (real hooks, GATE OK, POLICY CHECKS OK).
- Card through the backlog CLI: the stage 6 dated note (round 2 ruled, departures (a) to (d) accepted and the mapping confirmed, UNVERIFIED for the operator walk, acceptance at the close); references to the three repo copies; acceptance 1 to 8 ticked, 9 and 10 left open with reasons; DoD 1, 2, 3, 4, 5, 7, 9 ticked, 6, 8, 10 open with reasons; the Final Summary with the round 1 line kept word for word and the Review round 2 line (0 fixed, 0 task, 0 ruling, 0 wontfix, 9 pile); status BUILT.
- No code or test changed after round 2. context-r4.md untracked, in no commit.
