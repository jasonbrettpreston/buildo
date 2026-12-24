Grounder: Plan-Grounder-K7
Lane: mctrue583
Checked by: Plan-Grounder-K7
Read: the card as folded again (backlog task view task-583 --plain), compared line by line with the copy I checked in the first fold check (diff of the two); docs/reports/reviews/task-583/TRIAGE-PLAN.md (64 lines); my previous FOLD-CHECK defect list. I changed nothing.

1. Triage lines and quotes
- All 63 CONFIRMED or CONFLICT ids still have one triage line each. Every folded:"..." quote was tested again with grep -F against the new card text, and none is missing. ms-1#3 (REJECTED) still has no line, as it should not.
- Result: pass.

2. Fold: texts and design rulings A1 to Z1
- The diff of the old and new card shows changes in exactly these places:
  - the Updated date;
  - the Description first bullet of Old lane cards;
  - one new line after the patch grep invariant;
  - the three commit size lines C1 to C3;
  - operator point 1 (facts, recommended, default);
  - operator point 2 (new (d) line and the recommended line);
  - operator point 3 recommended;
  - operator point 4 title and recommended;
  - Open choice 8.
- Every other line is identical. No ruling was softened, cut or added in this pass.
- Result: pass.

3. New claims not ruled
- The new text of each of the six places is word for word what I set as the required text, including the added Do not mark them BUILT, the weekly-snapshot default and the RR-1376 and RR-1221 grounds.
- The Row form line reads: The MB-26 rows use the sub-item Row form: a line - Row MB-26b (MB-54) · <title> · sub-item of MB-26 (queue note), then the Status: line. This matches the E4 form.
- Open choice 8 reads: The four MB-26 rows. Undo: remove the four rows.
- Nothing new was introduced. Result: pass.

4. Files line
- Unchanged by the diff. It remains the 26 card files plus docs/reports/reviews/task-583/, with no protected path and without task-236, 307, 308, 496, 584 or a queue file.
- Result: pass.

5. Acceptance lines
- AC 1 to AC 8 are unchanged by the diff and still match H1 to H8.
- Operator point 2 now has line (d), so task-533 conditional and the out-of-scope cards task-307, task-308 and task-236 are said as a point for the operator. Nothing now asks for less than RR-1377 item 2 without saying so.
- Result: pass.

6. Checklist A to F, traps, operator points
- The checklist A to F with result lines, the 15 known traps with the hash a3e9643dc17f, and the failure-path block are unchanged and present.
- The four operator points carry Recommended with grounds and Default. The line that the lane never waits on any operator point is present. The dead count now reads Twenty.
- Result: pass.

Defects found: 0
Verdict: PASS
Plan: task-583 sha256:acfdcf8e698e

