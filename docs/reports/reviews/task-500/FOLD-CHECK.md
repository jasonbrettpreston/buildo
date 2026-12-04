# Fold check: task-500 plan review, round 1
Checked by: Juniper-Check-P4
Verdict: PASS

Read at board head 2932a3e3a (Read tool and plain grep only): the card (Description, Acceptance, Files line, PLAN-500-v3, the Plan review round 1 block, Known traps), GROUNDER-PLAN.md, TRIAGE-PLAN.md, DESC-500-v2.md, PLAN-500-v2.md (Known traps diff only), check-lane-close.mjs lines 815-850, PLAN-487-v1.md lines 530-542.
Count checked: 48 of 48. The grounder file holds 48 CONFIRMED lines. TRIAGE-PLAN.md holds 48 outcome lines, one per id, no id missing or doubled.
Checks 1 to 4 per id:
- Every quote is in the card text, verbatim.
- The text around each quote makes the change the verdict asks for.
- Every "same change as" id has its named change folded: ms-1#4 and inc-1#3 with regression#3; inc-1#1 and reality-check#13 with ms-1#5; inc-1#4 and reality-check#14 with ux#4; inc-1#5 and ms-1#6 with integration#4; ux#2 with integration#3; plan-protocol#3 with inc-1#2; plan-protocol#4 with surface-136#6; eng#5 and reality-check#7 with regression#11; ep#4 and reality-check#10 and regression#10 with integration#2; integration#7 with integration#6; integration#19 with reality-check#1; regression#2 with integration#17; regression#1 with integration#5; eng#3 with ep#2; surface-136#2 with s7-s11#3.
Whole-card checks:
- No rejected verdict was acted on. ms-1#2 and surface-136#7 keep 2 Unit - Detached as it was. ux#1 is met by the cite only, and item 13's "{reach} m} is read as "{reach}" in the note.
- The Files line is identical to the v2 Files line. No fold added a file. The three report-schema.mjs edits, the word check and the new T1/T2/T3 cases all sit in files already listed.
- Known traps: the line "Known traps: Spec 137 §7.6 sha256:dd765dcdab10" is unchanged from v2. The block has traps 1 to 14, each as "n: applies, <where>" or "n: not applicable, <reason>", within the 15 limit. The diff against v2 shows only the folded items.
- The review block is in the close check's form (line 809-812): "Plan review round 1: 48 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder ...; triage ...". It is followed by 19 id/severity/folded/20-character-quote lines, which matches the 19 CONFIRMED lines of HIGH or MED severity (3 HIGH and 16 MED).
- Size: the commit sizes 9,000 + 6,500 + 12,500 + 61,000 add to 89,000 raw. The C3 items add to about 60,800. 89,000 x 1.65 is about 147,000. The ceiling margin is about 13,000. The size is stated as two parts under Spec 137:209, and the Description agrees. The three report-schema.mjs edits are counted at 3,500.
- Consistency: the Description and plan agree on 72 goldens (73 files), 32 page goldens, task-506, round-240, FE-65 and FE-66, and the Q6 wording. There is no leftover "not yet created", "orchestrator creates it" or ledger fallback or UNVERIFIED line (the only "fallback" hit is the review block saying it was dropped). Q6 is settled, not an operator question.
- The none-approved sentence is quoted as its source has it. PLAN-487-v1.md:534 reads "No nearby applications to build bigger were approved within {reach} m. {refused} were refused." The card line 298 matches it, and RR-0667 DEFAULTS is cited.

Defects: none.

Plan: task-500 sha256:d4dc665e994b
