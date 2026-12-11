# REPORT mcreport520 (task-520, MF-125): Sides and the By-laws that apply list, Options 1 and 2

STATUS: BUILT (not DONE). Two output review rounds; round 2 all five CONFIRMED findings piled (LOW and NIT); no third round.

## What landed (wf2/mcreport520)
- ced3eeaa9 C0: prereg-MF-125-1.json (round 273) and the panel record MF-125.
- fa0de2c81 C1: the source kind bylaw_results (register row FE-68, its lock, the policy-ledger row under RR-1068), the bylaw-results-contract.json, the view resolver viewDefs in report-schema.mjs (RS-1 both ways), BYLAW_RESULTS_SQL in read-stored.ts (admin preview, the customer read with bylaws: true, the computed first-open page in report-compute.ts), Sides on the Option 1 and 2 faces by the one length rule; the Files line widened by the lane under grounder Sonnet-Files-G520; the PREPARE parse-run evidence c1d-prepare-teststack.txt.
- a3657afc3, a05379050, 7aebec780: test-only station fixes (phone props goldens, the phone chip test, the web renderer structural pin).
- 51312e667 C2: the By-laws that apply list on Options 1 and 2 (26 by-law targets and 3 overlay rows, six chips, five groups, rows under B9.22.n) on the web, the admin preview and the phone; the value words written by the server (bylawValueText); the o3 and o4 owed entries re-tagged task-132.
- 54ed5c293 review round 1 records; f58807206 round 1 grounder (Sonnet-Out-G520R1); cce73f342 round 1 fixes (4 LOW, the c5 roof slope label restored, the landing list); 27e38384e outcome lines; 98c82e17c Final Summary round 1 line.
- 7cf63bfc3 review round 2 records; a42b1cec8 round 2 grounder (Sonnet-Out-G520R2) and TRIAGE.md (5 pile).
- STATION PASS 7aebec780 and 27e38384e (~/Buildo-scratch/push-station/pass/).

## Departures and their rulings (one line each; card Implementation Notes hold the full text)
1. Contract file in C1 with one target: allowed (Sonnet-Out-G520R1).
2. BYLAWS_RULE and the list field in C2: allowed.
3. Sides withheld for an option not shown: allowed.
4. No-row, gated and thrown-read Sides tests in the new lock: allowed.
5. customer-report-read call order 9 to 14: allowed (trap 7).
6. web-landing unchanged in C1: allowed; the C2 half built in cce73f342 (EXTRA 1).
7. Fake pools match the by-law read on its own text: allowed (the compute batch reads the same view).
8. ReportUi.chip optional: allowed.
9. Six chips and five groups always: allowed (AC4).
10. The list before the version line: allowed.
11. Value words as bylaw.* page texts named by the contract: allowed.
12. The list built whether or not the option is shown: allowed (AC3).
13. core.ts categories guard: allowed as a NIT; removed in cce73f342.
14. T7 face Sides re-pinned in C2: allowed.
15. Phone red not proven by the hook: not allowed as it stands; still open (owed proof).
16. (A) roof slope label: restored to the c5 words by ruling (RR-0796, RR-1070, RR-0839) in cce73f342; (B) the clause form 900.2.10({number}) as contract data: allowed, fe.05 and R3-02 flag recorded only.

## Open proofs (not verified here)
- AC1 and the live half of AC4: a real lot with stored by-law rows on a stack where migration 329 is applied and the by-law night has run (the PREPARE run parsed and planned only); owed by the orchestrator.
- AC7: that the chips stick, scroll sideways and measure at least 44 px on a real phone and a real browser (class strings only proven); owed.
- AC10 and DoD #2: the phone test red is unproven (jest is not in the pre-commit related run, and the only allowed test route from a lane is the station on a clean committed tip); one C2 red was a collection-time failure.

## Review notes
- Round 2 ran at the 150,000 lens bound for task-520 round 2 only (ruling RR-0968).
- Round 2 parts 1 and 2 came back with an empty answer twice each (no usage line) and gave a VERDICT on the third run on the unchanged input; the failed attempts are kept in the lane scratch folder.
- Known error: the commit message of 54ed5c293 carries the stale counts of the discarded no-context runs (HIGH 2, MED 7, LOW 14); the card carries the correction (Replace, quoted).
