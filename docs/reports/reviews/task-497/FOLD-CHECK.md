# Fold check: task-497 plan review, round 1 (third check)
Checked by: Cedar-Check-F2
Lane: mcreport497

1. PASS: Carried forward. The card is committed (the board tip is 68e36bb31). TRIAGE-PLAN.md is unchanged, and its 51 ids equal the CONFIRMED ids.

2. PASS: Carried forward. The plan field is untouched, so the first check's read of F1 to F23 against the grounder's verdicts and fix items 1 to 12 stands.

3. PASS: Carried forward. Sections 12 and 13 equal FOLDS.txt, and the diff does not touch them.

4. PASS: Carried forward. The three corrections stand, and no Replace target moved.

5. PASS: Carried forward. The RR cites are unchanged.

6. PASS: Carried forward. The code cites are unchanged. The new base facts are in item 10.

7. PASS: Carried forward. No scope is added.

8. PASS: Carried forward. The Files-line tidy points are now acted on (see item 10).

9. PASS: Carried forward. The outcome block (1 header line plus 35 HIGH and MED lines) is untouched by this diff and still agrees with the grounder's severities and with TRIAGE-PLAN.md.

10. PASS: I read `git diff a42e558a4 68e36bb31 -- backlog/tasks`.
- (a) The diff has three hunks on the card, and none is in the plan field, which still runs from PLAN:BEGIN at :72 to PLAN:END at :789.
  - The first changes updated_date to 18:52.
  - The second changes the Files line (line 34).
  - The third adds a "## Implementation Notes" block after PLAN:END, with a dated note about the seven added paths and the base 0ec47667e. It sits outside the plan field.
  - Sections 1 to 13 and the outcome block are untouched.
- (b) The Files line goes from 124 to 131 paths. A sorted diff of the old and new lines shows exactly seven added paths, and no others added or removed:
  - docs/reference/maxbld-report-v2-schema.md
  - docs/reference/maxbld-report-v2.sample.json
  - docs/reference/maxbld-report-v2.schema.json
  - docs/reference/maxbld-report-v2.types.ts
  - mobile/__tests__/reportPage.behaviour.test.tsx
  - scripts/surfaces/_schema/report-v2-seed/catalogue-fields.json
  - src/tests/admin-report-preview-live.logic.test.ts
  - Each of the seven exists at the board tip. There is no duplicate path on the line.
- (c) The seven agree with fold F15's six conditional paths (the admin test, the three docs/reference files, catalogue-fields.json, and the phone behaviour test) plus the seventh I flagged, maxbld-report-v2.sample.json.
- Base facts on the post-494 board (the tip contains 0ec47667e, the task-494 fold merge):
  - The ids folder holds round-230 to round-235 and no round-236 or higher, so round-236 is still free. F3's claim that task-494 holds 233 to 235 is unchanged.
  - The four catalogue rows exist in scripts/seeds/bylaw/layer3-catalogue.json, each at a new line. These are the numbers the folds cite as :221, :228, :275 and :348:

    | Row | Line before the 494 fold | Line now |
    |---|---|---|
    | buildable_width_m | :221 | :226 |
    | front_rear_wall_width_m | :228 | :233 |
    | depth_fit_m | :275 | :280 |
    | main_wall_height_fit_m | :348 | :353 |

  - Each row has moved by 5 lines. The folds already say every cite is re-read on this base, and the lane records the moves as dated corrections.

Verdict: PASS

Tidy points for the launch brief (not fails):
- Re-read on the post-494 base, the catalogue cites move to buildable_width_m :226, front_rear_wall_width_m :233, depth_fit_m :280 and main_wall_height_fit_m :353. The lane should confirm the expressions are unchanged for the first three. The fourth (main_wall_height_fit_m) is rewritten by 494, as F4 says, so the lane re-reads its real A0561 oracle values.
- The decl, the generated files and the other line cites are likewise re-read at the post-494 tip, with a dated correction in the card notes for each moved line.
- The card's U6 line and the "Tool refusal ... no Files: line" line are stale. The Files line exists (now 131 paths), so the lane can run `rule-lists.mjs resolve` at once.
- Section 4's heading "red at the parent = the lane tip", Known traps 2 and 11, and section 11's "sets the card's Files line to section 10" are unfolded wording beside F15 and F1. The lane should follow the fold text.
- F9's "Left" reason for p1#4 ("a test this card does not otherwise change") now reads false if the lane edits the admin test, which is on the line. The p1#5 row covers that case.
- The length-rule successor in F9 has no card id. The orchestrator may queue one.
- F12's Q1 "no" row does not list the F16 T6 (d) loop.
- The lane claims round-236, or the next free round at launch.

Plan: task-497 sha256:ef5cc6c5dd55
