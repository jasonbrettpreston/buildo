# Fold check: task-271 plan (PLAN-271-v2 as folded, round 1)

Checked by: Cairn-Ground-P271

On the board (~/Buildo-wt-board, head 71e04df3b, branch wf2/board), the task-271 card as it stands after the fold: the 36 pairs of FOLD-271.json applied through the backlog CLI, and the round block appended. Basis: GROUNDER-PLAN.md, TRIAGE-PLAN.md, QUESTIONS-RULED.md, the three seat reports and the lens inputs and outputs in docs/reports/reviews/task-271/ were read in the working tree. The card was compared with HEAD by git diff.

(1) PASS. The 36 pairs are present once each: A1 to A8 in the Implementation Plan header, section 1 and the policy ledger sentence, B1 to B28 in commit 0, S1, S2, M1 to M6, M9, T1, T2, T5, T7, T9, T10, the walks, section 6, section 7, section 8 and the Files line. No old text is left in any hunk. The only other change to the card is updated_date.

(2) PASS. The Files line is whole: the first `Files:` line gains src/tests/parcel-routes.security.test.ts and src/tests/parcel-tool-meter.logic.test.ts after src/tests/parcels-entitlement.infra.test.ts, and nothing else moved.

(3) PASS. The round block is inside the plan, before the plan end marker: one round line, "Plan review round 1: 62 folded, 0 task, 0 ruling, 0 wontfix, 8 pile; grounder docs/reports/reviews/task-271/GROUNDER-PLAN.md; triage docs/reports/reviews/task-271/TRIAGE-PLAN.md", then 42 outcome lines (14 HIGH, 28 MED), equal to what the gate computes from TRIAGE-PLAN.md.

(4) PASS. planHash covers the title and the body (check-lane-close.mjs:658-661), so references added by plan-prep do not move it. The hash is the Plan line below.

(5) PASS. planGateErrors for lane BL-MCAPP271, with the working-tree folder, this file and the Plan line below in memory, resolves 9 lists, rules 117 findings (91 lens, 26 seat) and returns no refusal about quotes, Ruled lines, Seat lines or outcomes. What remains is the Plan line in GROUNDER-PLAN.md, the five references on the card (plan-prep post) and the commit of the folder.

Verdict: PASS

Plan: task-271 sha256:7f18540dc3f4
