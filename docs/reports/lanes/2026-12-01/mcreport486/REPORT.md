# REPORT: mcreport486 (task-486, MB-113), lane close

Card: McReport card 3, closed on its engine half (dated note 2026-12-02; the report half, AC 1 and AC 3 are carried by task-491; RR-0691, RR-0693). The dev re-run of the compute job is its own DB card (RR-0696 item 4).

## What landed (wf2/mcreport486)
- E1 9d25bbe05: the three fitted rows rear_yard_fit_m, wall_storeys_fit, main_wall_height_fit_m in the catalogue and switchboard (RR-0654 items 1 and 2), prereg MB-113-4, the seven worked examples (RR-0662) as the oracle fixture, increment5-fitted-walls.logic.test.ts red then green.
- a3521ff67: the R1-1 flat-run pin gains the three rows.
- aac43869d: board f225f3c4a merged (109 conflicts resolved by their generators; queue and rule-lists.json kept both sides); STATION PASS.
- 81a244c57: scope note and context-r3; 6324bf0fe round 1 inputs (5 parts, 412,733 bytes, 54 paths); 2bbb6c462 outputs and FINDINGS.md (20: MED 5, LOW 11, NIT 4).
- e80a92c76: round 1 test-only fixes p3#2 and p5#1. Red: refused commit attempt on a throwaway copy (red.out: the two new checks fail, the identities test and the oracle and 5 m refusal stay green). Green: the landed commit's related run, 21 passed (green.out).

## Review round 1
Grounder Linden-Rule-H8 (GROUNDER.md, copied unchanged): 20 verdicts, 8 confirmed (all LOW or NIT), 12 rejected. TRIAGE.md: 2 fixed (e80a92c76), 6 wontfix. No round 2: the fix is test-only and STATION.pass holds the station pass of e80a92c76 (RR-0511). The p5#1 check is its own it at the end of the file rather than a line after line 88, so the grounder's cited lines 88 and 147 stay in place.

## Station
STATION PASS e80a92c76 (~/Buildo-scratch/push-station/pass/e80a92c76665c51f1c0a5d830ab626ec6b241175.pass). Earlier: aac43869d PASS, a3521ff67 PASS.
