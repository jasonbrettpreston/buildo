# Fold check: task-509 (PLAN-509-v2)

Checked by: Marten-Rule-G509

Basis: GROUNDER-PLAN.md of task-509, round 1 (lens 43 findings: 28 CONFIRMED, 15 REJECTED; seats 22 findings: 21 CONFIRMED, 1 REJECTED; no CONFLICT; folds F1 to F11). I compared the board file of task-509 at board head 8e54fe8ff (plan v1) with the card as it stands (plan v2) with git diff and the card view, fold by fold, then re-checked after six fold-check edits. TRIAGE-PLAN.md has 49 outcome lines, one per CONFIRMED id, all folded; I confirmed that the ids are exactly the 49 CONFIRMED ids, that no REJECTED id has a line, that nothing of MED or higher is piled, and that each folded quote is on the card and belongs to the fold named for its id. Read-only; no test or hook run.

Where each fold sits on the card (Implementation Plan, PLAN-509-v2):
- F1 (1(d) cut; L3 parity pin; UNVERIFIED line): section 1(d), section 1 Pins, section UNVERIFIED. Ids: s5-1to3#2, inc-1#1, ms-1#5, plan-protocol#1, eng-all#1, regression#1.
- F2 (the gate: M4a, M4b, MERGE_HEAD absent versus unreadable, failed reads give CANNOT, the Revert, merge heads and Merge-subject rules, M2, M5 to M9, the H5 pin, the fold-shape note, the push note): section 1(a), 1(b) and section 0. Ids: error-paths#1, #2, regression#3, #6, integration#1, #2, #7, reality-check#1.
- F3 (the 1(c) sentence for either maker, appended to :218): section 1(c). Ids: integration#4 (with F7).
- F4 (item 2: board ref, no Task, no assignee, no launch, L not an ancestor, A/M/D, octopus, T2f to T2l): section 2(a) and the red tests. Ids: error-paths#3, #4, regression#7, integration#3, reality-check#6.
- F5 (item 4 fallback and FW3): section 4. Ids: regression#4.
- F6 (item 5: bounded retry R1 to R3, config and FB0/FB1 dropped, summary and UNVERIFIED lines): section 5, Summary, UNVERIFIED. Ids: s7-s11#7, inc-1#3, ms-1#8, plan-protocol#4, #6, regression#8, integration#6, reality-check#2.
- F7 (item 6 PENDING, authority paragraph, class limit (d), first-parent B, literal pathspecs, separate switch, :729 message, N3 to N6, strict result, operator line, C7 appended to :366): section 6 and Summary. Ids: s5-1to3#3, #4, s7-s11#2, #3, #5, inc-1#5, ms-1#7, plan-protocol#3, eng-all#3, regression#2, integration#4, #5, reality-check#3.
- F8 (size, split by the tool, commit order, flake first): Summary, section 0, section 7. Ids: s5-1to3#1, reality-check#4.
- F9 (authority per commit; frozen lines named in section 8; trap 14): section 0, section 8, Known traps block. Ids: inc-1#4, plan-protocol#2, #5.
- F10 (task-130 note): Cost of C7. Ids: plan-protocol#7.
- F11 (cite corrections and housekeeping): sections 3, 5, 6, Summary. Ids: integration#8, reality-check#5.

The two NOT APPLIED items, ruled in the first check:
- (a) '(gate.mjs:297-325)' was not in section 1(b); the only such string was in the Critical files list. 1(b) already carries :297-319 and :304. Only the Critical files line needed changing (edit 1).
- (b) the two C7 bullets disagreed. The appended-to-the-:366-line form stays; the v1 bullet was struck and its M-246 form tag moved into the new bullet (edit 5).

The six fold-check edits, each on the card:
1. Critical files, gate.mjs: ':297-325' now ':297-319'.
2. Critical files, check-lane-close.mjs: ':585-620' now ':590-620' and ':1076' now ':1080'.
3. Summary first bullet: board head now 8e54fe8ff5a4f38254e10e2285950e9c212f273f, 'Its only changes since b0338f0d2 are the task-509 card and its plan v1'.
4. Known traps line 4: 'every cite re-read at 8e54fe8ff' and 'change no code path on the Files line'.
5. The v1 C7 bullet is struck; the remaining C7 bullet reads 'the Spec 08 note (M-246 form, the form of 3c16befd9) is appended to the :366 line (no line moves)'.
6. Description: 'a fix round skips its second review only for changes made to comply with the rules (RR-0814)'.

Nothing is added to the card that the round 1 ruling did not name beyond the Plan id and Head read lines, the F-label tags on the commit list and the updated stamp. No REJECTED id has a fold. FOR THE OPERATOR 1 to 5 stand open and are not decided by the card.

Verdict: PASS

Plan: task-509 sha256:efa3d983605c
