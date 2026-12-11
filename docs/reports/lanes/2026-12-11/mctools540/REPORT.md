# REPORT mctools540 (task-540, TOOLS.PROCESS)

Lane mctools540, worktree Buildo-wt-mctools540, branch wf2/mctools540, launch commit f20990daa (the review form at launch: lens, no REVIEW_FORM there).

## Work commits
- f0fd6a606 commit 1 (J): the loop gate's commit-time exemption for a pre-registration committed alone in a one-head merge (RR-1095). Tests J1 to J7; red-J.out (J1, J7 red), green 86 passed.
- 0f3816cf8 commit 2 (A and H): the pin route (scripts/hooks/pin-tests.mjs and the pre-commit list) and the report-page expiry floor test. red-A1 (PT1 to PT4 and the fork-cap pin red), green; red-A2 after the commit (a planted 2026-12-11 expiry refused by the pin route, bytes restored). Budget re-measured on a commit-2-only worktree with the photo-analysis daemon paused (RR-1113): docs-only 24.23 s, registry 35.02 s (limits 25.3 and 37.5 unchanged). Worst-case pin route: 3 tests, 12.81 s runner time.
- 08573419f commits 3 and 4 joined (B, D pile, E and G), ruled by Sonnet-Grounder-540-Split (G's code shares functions with B, D and E). red-3.out: 20 red at their assertions; red-3-B2d.out: B2d red again after a test fix; green 652 passed.
- 7219b7f16 commit 5: the Spec 08 dated note (G, B, D), the several-lane id check in MCINC-8 (once), the Spec 137 7.2 note.

## Checks
- STATION PASS on 7219b7f16 (push-station pass file 7219b7f16a0f917021fe80ef05e368e609b91fc6.pass).
- Review range (check-lane-close.mjs --review-diff task-540): 166,378 characters, under the 180,000 halt.
- B0: the four preregs of mcdb496 each have one add commit (ced3eeaa9, a92783f26, 53100562c, 734141ffc); the lane fixture board holds no check-lane-close.mjs.

## Output review (lens form)
- fc1233d49: code-review in three parts (lens-input), context-r4.md; 16 findings.
- ce492cf80: GROUNDER.md (Sonnet-Grounder-540-Out, saved unedited by save-report) and TRIAGE.md: 9 CONFIRMED (2 LOW, 7 NIT) piled, 7 REJECTED, nothing to fix; --outcomes checked 9 ids.

## Not tested (grounder of the split, section (c); no code added, RR-1056)
The --outcomes single branch, the save-report single-form branch, the E2 re-read at the Reviewed commit, backlog-lane boardForm() on an unreadable board file, and the git reads check() passes to the close beyond the scenario cases.
