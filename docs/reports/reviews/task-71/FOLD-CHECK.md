# Fold check: task-71 plan (PLAN-71-v2 as folded, round 1)

Checked by: Cairn-Ground-P71

On the board (~/Buildo-wt-board, head 9219900e1, branch wf2/board), the task-71 card as it stands after the fold: the 25 pairs of FOLD-71.json applied through the backlog CLI, FOLD-71b.json (one pair: the round-block line of surface-136#3) applied, and the round block appended. Basis: GROUNDER-PLAN.md, TRIAGE-PLAN.md, QUESTIONS-RULED.md, the three seat reports and the lens inputs and outputs in docs/reports/reviews/task-71/ were read in the working tree. The card was read in the working tree as it stands.

(1) PASS. The 25 pairs are present once each (plan, Description, Files line, tests, steps, risks); no old text is left. The step-132 plan lens (the list the ledger path adds) is in the folder as in-plan-compliance-step-132.txt and plan-compliance-step-132.txt and is ruled once (plan-compliance-step-132#1, REJECTED, one bundled lens line, every claim already ruled).

(2) PASS. The Files line is whole: it is still one line starting `Files: `, read by filesEntries as 18 entries (16 before). It gained src/features/admin-controls/components/ConfirmSyncModal.tsx (after GlobalConfigCard.tsx) and scripts/steps/_schema/src-sql-ledger.json (last), and nothing else moved. There is no second `Files:` in the card. The resolver now answers eng-all, surface-136, step-132, plan-protocol, inc-1-2, ms-1-2 (6 lists, no error); step-132 is added by the ledger path and its output is committed beside the other eight.

(3) PASS. The round block is inside the plan, before the plan end marker: one round line, "Plan review round 1: 39 folded, 0 task, 0 ruling, 0 wontfix, 3 pile; grounder docs/reports/reviews/task-71/GROUNDER-PLAN.md; triage docs/reports/reviews/task-71/TRIAGE-PLAN.md", then 30 outcome lines (11 HIGH, 19 MED) equal to what the gate computes from TRIAGE-PLAN.md. The surface-136#3 line, which had only 18 characters of its quote, now carries the full 20 characters (pair b).

(4) PASS. planHash covers the title and the body (check-lane-close.mjs:658-661), so the references added by plan-prep do not move it. The hash is the Plan line below.

(5) PASS. planGateErrors for lane BL-MCWEB71, with the working-tree folder (9 plan outputs, 72 findings: 54 lens ids and 18 seat ids), this file, the corrected GROUNDER-PLAN.md, the five references in the card and the Plan line below in memory, returns no refusal: 6 lists, 72 findings. What remains is the references on the card (plan-prep post) and the commit of the folder.

Verdict: PASS

Plan: task-71 sha256:289a533b8cda
