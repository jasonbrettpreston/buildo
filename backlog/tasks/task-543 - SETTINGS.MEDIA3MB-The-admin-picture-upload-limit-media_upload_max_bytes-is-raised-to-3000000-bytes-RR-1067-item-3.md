---
id: TASK-543
title: >-
  SETTINGS.MEDIA3MB The admin picture upload limit media_upload_max_bytes is
  raised to 3,000,000 bytes (RR-1067 item 3)
status: LATER
assignee: []
created_date: '2026-12-11T16:17:00Z'
updated_date: '2026-12-23T03:41:00Z'
labels:
  - LANE-REPORT
  - McAdopt
milestone: m-3
dependencies: []
priority: high
type: build
project: McIncrement
ordinal: 214210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Why:
- RR-1067 item 3 (operator, verbatim: "yes,yes,yes" to "Export copies under 3 MB to load now") allows picture copies under 3 MB.
- The live limit is the seed default of 2,000,000 bytes (scripts/seeds/logic_variables.json:10379-10384, max 3,000,000), read by readMediaLimits (src/lib/media/contract.ts:218).
- task-126's batch import and the admin upload refuse files of 2,000,000 to 3,000,000 bytes until it is raised.

What:
- The seed default of media_upload_max_bytes becomes 3,000,000 (equal to its max).
- A new migration (GUESS 345, claimed in the id ledger) updates the logic_variables row.
- The generated logic-variables registry is re-made by its writer.
- The request bound stays under 4.5 MB: 3,000,000 × 4/3 + 65,536 is 4,065,536 (contract.ts:179-184; the lock at src/tests/media-contract.logic.test.ts:269).

Database:
- A database step (RR-0477), in the task-539 form: the test stack first (RR-0709), then dev only on the operator's typed GO in his terminal.

Not in scope:
- Any bound above 3,000,000 (readMediaLimits fails closed past the seed max).
- Server-side resizing.

Files: scripts/seeds/logic_variables.json, migrations/345_media_upload_max_bytes_3mb.sql, src/tests/migration-345-media-upload-max-bytes.infra.test.ts, docs/reference/logic-variables-registry.md, src/tests/media-contract.logic.test.ts

The planner confirms the generated registry's writer and any field inventory the seed moves, in the task-539 Files form.

Dependency (planner): - None for the code. Runs before any load of files over 2,000,000 bytes. - Labels: LANE-SETTINGS (or the lane the orchestrator names). Priority: high.

Text: planner Opus-Plan-126 (read-only), from its PLAN-126-v3 hand-back (~/Buildo-scratch/lanes-20261211/plan126/PLAN-126-v3-handback.txt); its text, not a ruling. The lane label is the orchestrator's reading. The plan is made and reviewed before any lane; the migration number in the Files line is the planner's guess until claimed in the id ledger.
Standard: docs/specs/02-web-admin/mcadopt-standard.md
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 A test written first, proven red then green: the seed default of media_upload_max_bytes is 3,000,000 and stays within its max.
- [ ] #2 The migration sets the row to 3,000,000 and is idempotent (a second run changes nothing); its infra test is proven both ways.
- [ ] #3 The request bound lock (media-contract.logic :269) stays green at 3,000,000.
- [ ] #4 Rehearsed on the test stack; dev runs only on the operator's typed GO; the dev check reads 3,000,000.
- [ ] #5 After dev, a 2.5 MB file is accepted by the admin upload and by the batch import's --write on the test stack.
- [ ] #6 M1: this card's plan carries a 15: line in its Known traps block and every checklist item A1 to F1 with the section that meets it and its result line.
- [ ] #7 M2: not applicable: a setting raised by seed and migration; the report draws nothing new.
- [ ] #8 M3: report-schema.mjs --check stays green; no option's elements change.
- [ ] #9 M4: not applicable: no field is shown; the limit is a registered logic variable read on the server.
- [ ] #10 M5: lines in mobile/src, src/lib and src/components are reported (none expected), with what was deleted and reused (the existing readMediaLimits and seed row).
- [ ] #11 M6: the integration seat and the reality-check seat answers for this card are on record as finding lines, each ruled by the grounder.
- [ ] #12 M7: the diff holds the seed, the migration, its test and the regenerated registry only; no mock page file, mock-only text or trial data.
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [ ] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [ ] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [ ] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [ ] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [ ] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [ ] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [ ] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [ ] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [ ] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated 2026-12-11 (orchestrator; GROUNDER-PLAN task-546, integration#1 CONFIRMED): migration number 345 is task-546's (ids/mig-345). This card takes 346 (ids/mig-346 claimed today). The Files line and the GUESS 345 sentence are corrected by this card's own planner in its hand-back, not by hand. Its Files line also needs docs/reference/maxbld-report-field-inventory.json and .md, because any seed edit moves their seed sha. Whichever of task-546 and this card folds second regenerates the registry doc and the inventory on the merged tree (Spec 137 section 7.4).

Dated note 2026-12-22 (M-246, prior text kept; board record by the orchestrator; RR-1269, operator, verbatim: "2. this will be the nomenclature for the saved iamge file names", read as list B item 2 and confirmed by RR-1270, operator, verbatim: "1-4 yes"; RR-1272, operator, verbatim: "the lot size doesnt make sense - but the current max build size for the option does"; RR-1274; RR-1267, operator, verbatim: "4. yes" (the label McAdopt); adoption plan revision 9, Part 2): this card is now a McAdopt card and applies docs/specs/02-web-admin/mcadopt-standard.md whole; it carries the Standard line in its Description and the acceptance lines M1 to M7, each answered for this card. The concept-detail fields that revision 7 of the adoption plan proposed to add in this card's migration are DROPPED and are not added here: a concept's name and details come from the saved image file names (RR-1269 item 2), and the size the bubble shows is the engine's fit to the option's max build (RR-1272, RR-1274). Correction to revision 8 of the plan: this card already holds mig-346 (~/Buildo-scratch/ids/mig-346/owner), as the note of 2026-12-11 says. Whether it still needs a migration is settled at its plan.

Dated note 2026-12-22 (Scope-Grounder-K3 for task-126; RR-1315, RR-1316): task-126's --export mode makes every picture a WebP under 2,000,000 bytes, so this card is not on the picture load's path. It stays registered (RR-1221) and is done only if files over 2,000,000 bytes are wanted. It shares src/tests/media-contract.logic.test.ts with task-126 and must not run beside it.
<!-- SECTION:NOTES:END -->
