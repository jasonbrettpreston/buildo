# REPORT — lane mcreport518, task-518 (MF-121), 2026-12-07
Status line (Spec 137 rule 3): mcreport518 lane · task-518 RUNNING, work landed, STATION PASS, output review round 1 filed, grounder owed.

## Landed (worktree /Users/brettpreston_macmini/Buildo-wt-mcreport518, branch wf2/mcreport518; no push, no DB)
- ea68ef270 C0: prereg-MF-121-1.json (round 255, claimed by mkdir; FE-66 claimed by mkdir), alone with the card.
- 5453c403b C1a: neighbourhoods binding source (FE-66 register row + lock src/tests/surfaces/report-neighbourhood-source.logic.test.ts, red evidence docs/reports/red-evidence/MF-121/neighbourhood-source-lock-red.txt), policy-ledger row (MD:2026-12-07:4599), panel MF-121, decl field neighbourhood_name, PARCEL_SQL subselect on neighbourhoods.id = parcels.neighbourhood_id, project.ts kind + guard (text rule, name column only) + producer branch.
- 58eec764d C1a follow-up: consumer-registry.json and generated Target Files of Specs 57/65/67/78 (gate D / target-files drift).
- 09eef454e C1b: F16 bound, F2.1 content part (row.source, sheet.now), G4 content footer.copyright "© MaxBLD"; 22 task-518 tags retagged (task-520: B9.16, B9.22; task-521: RR.2, OS.1; task-522: the o1/o2 size-sheet items); renderers (ReportPage.tsx, ReportBinding.tsx, 2 classes in mobile/src/constants/reportPage.ts); fixtures; props scratch run. Red evidence docs/reports/red-evidence/MF-121/lot-footer-red.txt (23 failed of 267).
- 8b742cf53, c48c12d3e: test-only fixes from station runs 1 and 2 (phone 375 px case; planned C-12 re-pin C-8 186 -> 187).
- 892942eae: output review round 1 inputs/outputs, FINDINGS.md, TASK, context-r3.md.

## Evidence
- STATION PASS c48c12d3e: ~/Buildo-scratch/push-station/pass/c48c12d3eadcac8fa6a0cd5c701584d5404faf4a.pass
- Gap table: 168 rows, 139 gaps, 90 with a task, 49 NO TASK, 6 retirements, 23 not a gap (docs/reference/maxbld-report-v2-schema.md:44).
- Red: s1/red1a.keep (typecheck refusal), s1/red1b.keep (related run, 23 failed). Green: c1a.out, c1b.out (related runs green), station run 3.

## Deviations (each recorded on the card)
1. Decl path is parcel.neighbourhood.neighbourhood_name (plan said parcel.neighbourhood.name; RS-0 requires name = path leaf).
2. Files line extended by dated note (task-500 precedent): consumer-registry.json, Specs 57/65/67/78, mobile/src/constants/reportPage.ts.
3. Review diff measured 196,197 chars -> lens-input cut THREE parts (Spec 137:209 says two at most; plan GUESS 80-110k). Not re-cut by hand. Orchestrator decision needed on whether this stands (task-503 precedent: grounder accepted an oversize part).
4. P1 plant drops all four R+15.C owed entries (o1-o4), not "the o1 entry".
5. The mobile behaviour block is outside the web pre-commit related run; its red is not hook-proven, it was proven green at the station only.

## Review round 1: 14 findings (MED 6, LOW 6, NIT 2), untriaged, in docs/reports/lanes/2026-12-07/mcreport518/FINDINGS.md. GROUNDER owed (a separate grounder writes GROUNDER.md there).

## Left
grounder -> fix round if CONFIRMED MED+ (non-test fixes force a round 2 under the same names) -> TRIAGE.md outcomes -> closing commit (REPORT.md copy, GROUNDER/TRIAGE, STATION.pass, status BUILT with --check-ac).

STATUS: blocked

## Stage 2 (2026-12-07, resume after grounder Sonnet-Rule-O518 round 1)
- 406d9ac1e test-only fix commit (three test files exactly as the fix list; project.ts untouched, p2#4 piled), plus two dated card notes (the fix; the phone red-by-reading and the three-part size ruling pending). Pre-commit related run green (65 tests), GATE OK, POLICY CHECKS OK; npm run typecheck and mobile tsc clean.
- STATION PASS 406d9ac1e: ~/Buildo-scratch/push-station/pass/406d9ac1e301451a05a8ffb4d1264a7badf91af3.pass (sha256 50d1d762dd48...); run log s1/station-r1fix.out.
- GROUNDER-r1.md copied byte for byte (sha256 aa827731510b... verified after the copy), staged with STATION.pass and TRIAGE.md, then check-lane-close.mjs --outcomes REFUSED 11 verdict lines ("the quote is not on <path>:<line>": p1#1, p1#2, p1#3, p2#1, p2#2, p2#3, p3#1, p3#2, p3#3, p3#4, p3#6): the test-only fix moved every cited line. Per the brief: not edited, unstaged, removed from the worktree; nothing committed. The grounder re-issues those verdicts citing the lines now at HEAD (the NO ROUND 2 form says so).
- Gate: 17 moved refs, all Buildo-wt-* HEADs, none origin; re-run with --allow-ref-move: GATE PASS (mcreport518).
- current-checks: emit-mobile-surfaces --check ok; generate-surface-registry --check clean; rule-lists page --check current.
- TRIAGE.md drafted at ~/Buildo-scratch/lanes-20261207/mcreport518/TRIAGE.md (fixed:406d9ac1e lines and the p2#4 pile line).
STATUS: blocked (grounder re-issue of 11 verdict lines at HEAD 406d9ac1e; operator size ruling for the three-part round)

## Stage 3 (2026-12-07, resume after the grounder re-issue at 406d9ac1e)
- GROUNDER-r1b.md copied byte for byte to docs/reports/lanes/2026-12-07/mcreport518/GROUNDER.md (sha256 26fe16ae6ac059bacc5511531df1675d6cf8d74a2b7c4cffaf39ac08338b72e4 verified after the copy); STATION.pass = ~/Buildo-scratch/push-station/pass/406d9ac1e301451a05a8ffb4d1264a7badf91af3.pass (sha256 50d1d762dd48... identical after copy); TRIAGE.md as drafted (nine fixed:406d9ac1e, p2#4 pile).
- check-lane-close.mjs --outcomes: "checked 10 ids", exit 0.
- 05683bda4 records commit (precedent copied: 87ffe1561, task-499 STATION.pass of the test-only fix, plus c8e814a04 for the byte-for-byte grounder placement form; Task: task-518 trailer, records only). Hooks: GATE OK, POLICY CHECKS OK.
- current-checks: emit-mobile-surfaces --check ok (8 surfaces, 55 goldens); generate-surface-registry --check clean (182 rows); rule-lists page --check current.
STATUS: blocked (operator size ruling for the three-part round, Spec 137:209; then the two-commit close)

## Stage 4 (2026-12-07, the close, after RR-0916)
- RR-0916 (2026-12-07, MORNING-DECISIONS.md:4724, operator "yes"): the three-part output review round of task-518 stands, once, for this card only; no precedent. Recorded on the card as a dated note through the backlog CLI.
- Closing commit (records only), precedent copied: 475512366 (close task-499 BUILT, the test-only fix with STATION.pass, no round 2), with the Operator-Ruling trailer form of 9c1549a70 (task-512 close). Card: dated note, Final Summary with "Review round 1: 9 fixed, 0 task, 0 ruling, 0 wontfix, 1 pile; grounder ...; triage ..." (no MED line: every CONFIRMED id is LOW or NIT), references to REPORT.md, GROUNDER.md, TRIAGE.md in docs/reports/lanes/2026-12-07/mcreport518/, DoD 1, 2, 3, 4, 5, 7, 9 ticked (the task-499 set), AC 2 to 6 ticked, status BUILT.
- AC 1 left unticked: the neighbourhood name is proven on planted and fixture lots ('Annex (95)', customer-report-read.logic.test.ts:632, :669) and the dash case in the lock, but no read of the live lot A0175 was made (no DB in this lane, "No dev data run"); that dev read is the orchestrator's, as for task-503 (RR-0786).
