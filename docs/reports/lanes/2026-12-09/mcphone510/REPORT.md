# Lane mcphone510 · task-510 (MF-133) · the loading screen's last frame is the report page's cover, drawn as the page draws it

Plan: PLAN-510-v3b as on the card (no re-plan). Rulings: RR-1017 ("yes they shouldbe the same", MORNING-DECISIONS.md:5401), RR-1018 (:5409), RR-1019 (:5414), RR-0771 B (:4031).

## Commits on wf2/mcphone510 (all through the real hooks, none bypassed)
- 53100562c commit 0: prereg-MF-133-1.json (round 269; CoA totals from prereg-MF-131-2.json by script; rules FE-05, FE-06, FE-07, FE-18, FE-31, each RULED; FE-46 omitted, OWED), docs/reports/panels/MF-133.json, context-r2.md, card note.
- 2fc878378 C1: the phone tests red on 53100562c (14 failed, 42 passed; docs/reports/red-evidence/MF-133/c1-phone-red.txt); the root two proven red by a refused commit attempt (3 failed; c1-root-red.txt).
- 55151775f C2: the code, build.cover_max, the regenerated phone slice and the root two tests green (hook related run: 2 files, 14 passed).
- a2b7892c8 STATION.pass of 55151775f (mcbylaws-gate, step-validate-staged, step-validate-all, spec-split, typecheck, mobile-typecheck, mobile-tests and the suite rc=0).
- 16e4b74fe output review round 1 inputs and outputs: --review-diff 107,058 characters, 17 paths, two lens-input parts, the code-review lens once per part with context-r3.md; 7 findings in FINDINGS.md.
- fd9e7a471 GROUNDER.md (Sonnet-Rule-O510, placed by the save tool, unedited) and TRIAGE.md: 6 CONFIRMED (5 LOW, 1 NIT) piled, 1 REJECTED; check-lane-close.mjs --outcomes: checked 6 ids.

## What changed for the user
At the end of the loading story the stage now ends on the same cover card the report page opens on: MaxBLD with BLD in amber, the house mark beside the title with the TM, the address, and the eight options three across, each with its picture, label, name, Max build: and its size (or Loading… / Not yet evaluated). The cover is drawn whole, scaled to fit the stage; the stage grows to the room measured above the ready line and View report. Under Reduce Motion the whole cover is drawn at page size with the still list, in a scroll.

## Deviations (recorded on the card)
1. The root two tests land green in C2 (the hook refuses a red root test); proven red by a refused commit.
2. BuildAnimation.tsx takes REPORT_GLANCE on its existing reportPage import line (the page's two-line title limit).
3. BUILD_STAGE gains the derivation's numbers typed from the classes (cover.column, fitPad, stillPad, live right/bottom/item, thumb share 0.315 and h 56) beside endH.
4. The fit is rounded down to four places (a rounded-up fit passed the stage by 0.02 pt).
5. BA19 reads the scene's top anchor from its class string.

## Review round 1
0 fixed, 0 task, 0 ruling, 0 wontfix, 6 pile (p1#1, #3, #4, #5, #6, #7); p1#2 REJECTED. No MED stands; no code or test change after the review; no round 2.

## Open, not this lane's
- The View report reach gap (plan section H): on 667 pt phones and the tablet base stage View report sits under the shelf at the end of the loading screen. As the grounder ruled, it is the orchestrator's item to place on an existing card (RR-1018, RR-0694), with the A or B question for the operator.
- The page heading and Not yet estimated (task-132), the page glance pictures (task-485), the cover shadow (task-525); the renovation loader stays parked on this card.
- Optional, not a gate: the operator's look on the phone (RR-1019).
