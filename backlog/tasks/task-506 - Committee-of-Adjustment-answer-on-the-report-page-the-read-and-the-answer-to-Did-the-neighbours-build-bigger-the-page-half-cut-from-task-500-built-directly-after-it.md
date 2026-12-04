---
id: TASK-506
title: >-
  Committee of Adjustment answer on the report page: the read and the answer to
  Did the neighbours build bigger (the page half cut from task-500, built
  directly after it)
status: LATER
assignee: []
created_date: '2026-12-04T14:42:00Z'
updated_date: '2026-12-04T14:53:00Z'
labels:
  - LANE-REPORT
  - McFrontend
milestone: m-3
dependencies:
  - TASK-500
priority: high
type: build
ordinal: 911
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings: the report page answers "Did the neighbours build bigger?" for Options 1 to 5 and 7, on web and on the phone. The answer counts the decided Committee of Adjustment applications nearby of the option's family: how many were approved, how many were refused, and how far it looked. The values come from the stored applications and the reach settings, and the server writes the sentence. Options 6 and 8, and any lot whose settings or read are missing, show Not yet available. This is commit 4 of task-500's first plan. It was cut from task-500 by RR-0748 and made its own card by RR-0755.

What a person sees, option by option (the reach is printed in both units by the one length rule, src/lib/report-projection/format.ts:60-62; the sample sentences use the starting reaches of migrations/338_nearby_coa_reach_settings.sql:20-26):
- Option 1 and Option 2 (detached house): "At least 3 nearby applications to build bigger were approved within 1,312.3 ft (400.00 m), some with conditions. 1 were refused."
- Option 3 (houseplex, 1,000 m): the same sentence for the houseplex family, "within 3,280.8 ft (1,000.00 m)". The question and the answer are new on this card.
- Option 4 (secondary suite, 400 m), Option 5 (garden suite, 750 m, "2,460.6 ft (750.00 m)") and Option 7 (renovation that expands the envelope, 400 m): the same answer for their families. These cards newly show the "By-law variances" heading, "Can you build bigger?" (not yet estimated, as on Options 1 to 3) and the neighbours question.
- Options 6 and 8: the same block, with "Not yet available" for the neighbours answer. These options have no family.
- No approved application but some refused: "No nearby applications to build bigger were approved within {reach}. {refused} were refused."
- No decided application at all: "We found no decided {family} applications within {reach} in the City records we could classify."
- When a since date is set, the sentence also prints " since {date}".
- Until migration 338 runs on dev (task-143), and on any lot with no centroid or a failed read, every answer reads "Not yet available". The report still loads.
- An admin sees the same page in the live preview. The lineage also gives the reason (the bad setting keys, a missing centroid, or a failed read).
- The landing sample shows an illustrative ruled sentence in place of "Yes. 2 nearby approvals built bigger.".
- On the phone and on web at 375 px, the sentence wraps inside the existing question box. Tablet and wide use the same one column. No renderer code changes.

type: build

Lane: mcreport506, the report lane (LANE-REPORT). Priority high. It is sorted directly after task-500. It launches as soon as task-500 folds (RR-0755).

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md):
- RR-0755 (:3923): "yes. create the successor card ensure all the details from the task 500 are present - also specificy the lane - optimization etc. and priority to ensure we dont build one and forget the other - they need to be built together one after the other". Reading (:3926): same lane (report), high priority, sorted directly after task-500, depends on task-500, launches as soon as task-500 folds. The optimization label is set only after its plan review passes (RR-0695).
- RR-0748 (:3881): "can you load up the mock 8 for me. task 495 y task 500 sure.  Task 501 - I have no idea about this! Child process for what? what are we talking about? does it meet the five principles?" Reading (:3884): task-500 is cut after commit 3. Commit 4 is this card.
- RR-0751 (:3899): "yes to both ...". Item 1 (:3900): the full station suite runs before the output review.
- RR-0667 (:3418): "ASK 1 approved. ... DEFAULTS APPROVED". ASK 1 is the coa_neighbours source. DEFAULTS covers PLAN-487-v1 Q3 (the none-approved sentence), Q4, Q6 (Options 6 and 8 show Not yet available) and Q7 (read at open) (~/Buildo-scratch/lanes-20261201/mcreport487/PLAN-487-v1.md:534, :535, :540, :541).
- RR-0706 (:3639): "They all get the same treatment even the About the Lot". The reach in both units rests on this ruling by reading only (seat-reality-check-1 #13).
- RR-0661 (:3376): "A1 yes A2 yes ...". A2 is the text "Not yet available" for a value with no stored value.
- RR-0668 (:3423): "... the landing page the numbers just need to match asample report".
- RR-0646 (:3300): "... the report should be a schema and match to the existing database fields ...".
- RR-0655 (:3348): "1 decided only 2. Add it? if we have it ...".
- RR-0656 (:3352): "... 3. yes - here were are referring to expanding the envelope for the renovation scenario - still need the same COA approach as the other options ...".
- RR-0685 (:3533), RR-0686 (:3539), RR-0690 (:3559), RR-0691 (:3564): the five families and the patterns. task-500 builds them.
- RR-0634 (:3243): the frozen round 4 mock (Daylight B).
- RR-0693 (:3574): "1 yes 2 yes". RR-0731 (:3786): "... all tasks should have lane labels ...". RR-0732 (:3792): "yes yes (RR-0693)".

Replaces (RR-0693): commit 4 of PLAN-500-v1, which is section 12 of PLAN-500-v2.

Plan: PLAN-506-v1.
- Queue row MF-110, stage 2. Pre-registration prereg-MF-110-3, round 241. No new register id: the source row is task-500's.
- Size (GUESS): about 100,000 characters raw (two parts) and about 166,000 calibrated, which is over the two-part ceiling. The plan has a size stop after commit 1 and asks question 1.

Not in scope:
- The neighbours family, the Spec 126 note, the coa_neighbours source, its contract file and its register row. These are task-500's.
- The project cards strip, Most recent and Swipe, Option 2's pointer, the How? steps and the McTest row. These are a later card (questions 2 to 4).
- The "Can you build bigger?" answer (task-188).
- Migration 338 on dev and the database jobs (task-143). The pilot read on lot 173273.
- Q-A's by-law rows (question 5).
- The live web mount (task-287).
- Production.

Depends on: task-500, which must be folded. This card reads its contract file, its binding source and its widened family. Real values on dev only after migration 338 runs (task-143). Shared paths: task-495 (running) holds the decl, the reference schema docs, the landing sample, the page goldens and the customer-report-compute test. task-501 (running) holds src/lib/parcels/report-compute.ts. Whichever card folds second re-runs the generators and the captures.

Files: backlog/tasks/task-506 - Committee-of-Adjustment-answer-on-the-report-page-the-read-and-the-answer-to-Did-the-neighbours-build-bigger-the-page-half-cut-from-task-500-built-directly-after-it.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-110-3.json, docs/reports/panels/MF-110.json, src/lib/report-projection/read-stored.ts, src/lib/report-projection/project.ts, src/lib/report-projection/format.ts, src/lib/parcels/report-page.ts, src/lib/parcels/report-compute.ts, scripts/surfaces/_schema/report-page.json, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/seed-report-v2.mjs, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/_schema/report-presentation.json, docs/reference/maxbld-report-v2-schema.md, docs/reference/maxbld-report-v2.sample.json, docs/reference/maxbld-report-v2.schema.json, docs/reference/maxbld-report-v2.types.ts, scripts/steps/_schema/src-sql-ledger.json, scripts/steps/_schema/consumer-registry.json, docs/specs/01-pipeline/55_source_parcels.md, docs/specs/00-architecture/00_system_map.md, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/, src/tests/factories.ts, src/tests/db/coa-neighbours.db.test.ts, src/tests/customer-report-read.logic.test.ts, src/tests/customer-report-compute.logic.test.ts, src/tests/admin-report-preview-live.logic.test.ts, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/report-page.ui.test.tsx, src/tests/surfaces/report-neighbours-source.logic.test.ts, src/tests/surfaces/report-shell-fields.logic.test.ts
<!-- SECTION:DESCRIPTION:END -->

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

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
# PLAN-506-v1: task-506, the stored neighbours read and the answer to "Did the neighbours build bigger?" on the report page (commit 4 of PLAN-500-v1)

Known traps: Spec 137 §7.6 sha256:dd765dcdab10

**Launch gate.** This card launches only when task-500 is folded. Its plan review may run before that. Every cite marked "re-read after task-500 folds" points into a file task-500 creates or changes. The lane re-reads those cites at launch and corrects them by dated note.

Head: ee9de0d7bbdf31045e4075dc01aac2901e8424d3 (wf2/board). I re-read every other cite at this head. No code path changed between 1f0f963fc (PLAN-500-v2) and ee9de0d7b; only three docs commits landed. This was a read-only plan: nothing was written, run or tested.
- Lane: mcreport506. Type: build. Domain: Cross-Domain (the stored read, the projection, the page table, the page texts and generated files; no renderer code).
- Queue row: MF-110, stage 2 (section 13).

Short names:
- MD = ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md
- S126 = docs/specs/02-web-admin/126_maxbld_surface_standard.md
- S135 = docs/specs/02-web-admin/135_mcfrontend_decisions_register.md
- HB = docs/specs/02-web-admin/136_mcfrontend_handbook.md
- S137 = docs/specs/00-architecture/137_mcqueue.md
- RP = scripts/surfaces/_schema/report-page.json
- PT = scripts/surfaces/_schema/report-v2-seed/page-text.json
- CT = scripts/surfaces/_schema/coa-neighbours-contract.json (task-500's new file; re-read after task-500 folds)
- NYA = the ruled text "Not yet available" (PT:103 pending.available; RR-0661 A2)

## 0. Order, shared files and what task-500 leaves for this card

Built on task-500's landed files (re-read after task-500 folds):
- CT: the members (answer), the five families, the option-to-family map, the approved and refused patterns, the template keys (nbr.answer.some, nbr.answer.none_approved, nbr.answer.zero, nbr.since, nbr.family.<id>) and the setting key names (PLAN-500-v2:95, :186).
- scripts/surfaces/_schema/binding-sources.json: the source coa_neighbours, resolver contract_id, register row FE-65 (PLAN-500-v2:181-185).
- scripts/analysis/report-schema.mjs: RS-1 checks a coa_neighbours member against CT. This needs the loadInputs reader that seat-regression-1 #1 asks for.
- src/lib/report-projection/neighbours.ts: NeighbourPermit gains work, which may be optional (seat-regression-1 #2), and NeighbourFilterField gains permit_work. Cites at this head: selectNeighbours :142, cardsOk :153, NEIGHBOUR_SETTING_KEYS :189, neighbourSettings :249. All are re-read after task-500 folds.
- src/tests/surfaces/report-neighbours-source.logic.test.ts (task-500's T3). This card adds the projection pairing case to it.

Running holders (no line is cited in their files; trap 4):
- task-495 (RUNNING, MF-115) holds report-v2.decl.json, catalogue-fields.json, the reference schema docs, web_landing.sample.json, the page goldens and src/tests/customer-report-compute.logic.test.ts. Whichever card folds second re-runs section 6. Nothing is hand-merged (S137:218).
- task-501 (RUNNING, MF-116) holds src/lib/parcels/report-compute.ts. This card changes one call there (the projectStoredPage call in computeLot) and cites no line in it. If task-501 is not folded at launch, the fold merge resolves the two edits (question 6).

Cites at this head that this card changes:
- src/lib/report-projection/read-stored.ts: PARCEL_SQL :33, readLotFacts :144, readStoredPage :157, readStoredRecord :180.
- src/lib/report-projection/project.ts: Source :90, the kind check :130-131, the data_date pairing :133, the known rules :136, the footer template :194-196, BOUND_FIELDS and RECORD_SHAPE_SHA :205-212 (catalogue only, so the shape sha does not move), the value loop :297-335, the flags :346.
- src/lib/report-projection/format.ts: DATA_DATE_RULE :87, int :58-59, len_ft_m_paren :60-62.
- src/lib/parcels/report-page.ts: readCustomerRecord :61-65.
- src/lib/admin/report-preview-live/stored-page.ts:70 is the only caller of readStoredPage. src/lib/parcels/tracked.ts:186 calls readStoredRecord with no neighbours and stays unchanged.

No database step on this card. T10 is run by the orchestrator only, on a throw-away container.

## 1. Rulings (verbatim in the Description; MD lines)

- RR-0755 (:3923, reading :3926): this card, its lane and its order.
- RR-0748 (:3881, reading :3884): the cut of task-500 after commit 3.
- RR-0751 (:3899, item 1 :3900): the station suite runs before the output review.
- RR-0667 (:3418): ASK 1 (the source); DEFAULTS covers PLAN-487-v1 Q3 (:534, the none-approved sentence; seat-reality-check-1 #14 found it is new text, not S126 item 13), Q4 (:535), Q6 (:540) and Q7 (:541, read at open, never stored in the record).
- RR-0706 (:3639): the reach in both units, by reading only (seat-reality-check-1 #13; question 7).
- RR-0661 (:3376) A2: NYA. RR-0668 (:3423): the landing numbers match a sample report.
- RR-0646 (:3300), RR-0655 (:3348), RR-0656 (:3352), RR-0634 (:3243).
- Size: S137:209, "A review range stays within about 80,000 characters of diff per part, two parts at most". Raise precedents: RR-0722 (:3721) and RR-0740 (:3836). Counter-ruling: RR-0721 (:3716).
- RR-0693 (:3574), RR-0695 (:3583), RR-0731 (:3786), RR-0732 (:3792).

## 2. Rules quoted first

HB:
- fe.05 (:46) "no maths in the UI".
- fe.06 (:49) "Honest display".
- fe.18 (:85) "every displayed field binds to a source in the closed set".
- fe.31 (:124) the reuse rule.
- fe.34 (:133) one page-tree contract.
- fe.44 (:163) "store METRIC only. The page producer sends each number pre-formatted in both units".
- fe.54 (:193) "An unhandled state is a FAIL".

Correction to v1: HB :169 is fe.46 "Libraries". It is not a binding rule. The new binding's ruling is RR-0667 ASK 1 under fe.18.

S126:
- item 12 (:1197-1203): "The reach, and any date window, is always printed. "Decided" is keyed on the classified decision text only".
- item 13 (:1205-1207): the some sentence and the zero sentence.

S135 status:
- RULED: FE-05 :27, FE-06 :28, FE-18 :40, FE-31 :53, FE-34 :56, FE-54 :76. FE-65 is RULED once task-500 folds (re-read after task-500 folds).
- OWED, never named in a message: FE-39 :61, FE-44 :66, FE-46 :68.

## 3. What the page shows (field table; every shown number is bound to a stored field)

| Shown | Source | When it holds a value |
|---|---|---|
| "Did the neighbours build bigger?" | content q.neighbours (PT:36) | always |
| Answer sentence (o1, o2, o3, o4, o5, o7) | new decl field nbr_answer, source coa_neighbours:answer, rule neighbours_answer. A server-filled page template, in the footer form (project.ts:194-196; pairing in the :133 form) | the seven logic_variables settings pass neighbourSettings (neighbours.ts:249), the lot has a centroid (parcels centroid_lat and centroid_lng, migrations/016_parcel_centroids.sql), and the read did not throw |
| {approved} / {refused} | the family's decided coa_applications rows in reach, one per application_number (selectNeighbours, neighbours.ts:142), rule int (format.ts:58-59) | stored coa rows, counted by the server |
| {reach} | logic_variables nearby_coa_reach_m_<family>, rule len_ft_m_paren (format.ts:60-62): "1,312.3 ft (400.00 m)" | after migration 338 runs on dev (task-143 GO) |
| {since} | nearby_coa_since_date. 0 means all years and nothing is printed; otherwise " since {date}" in the footer date form | same |
| {family} (zero sentence only) | content nbr.family.<id>, digit-free: detached house, houseplex, secondary suite, garden suite, addition | always |
| NYA in place of the answer | pending available; the why names the reach settings (migration 338, task-143) and the read | when any condition above fails |
| o6, o8 answer | pending available; why: no family (PLAN-487-v1 Q6, RR-0667) | always |
| "Can you build bigger?" answer | unchanged pending "estimated" on o1 to o3. o4 to o8 get the same (question 8). task-188 owns it | not on this card |
| Most recent, Swipe, project cards (o1); pointer (o2) | unchanged pending parts | a later card (questions 2 to 4) |

Templates in PT, all digit-free (the B2 lock, admin-report-preview-live.logic.test.ts:208-262):
- nbr.answer.some: S126 item 13 with "{reach}" in place of "{reach} m".
- nbr.answer.none_approved: "No nearby applications to build bigger were approved within {reach}. {refused} were refused."
- nbr.answer.zero: S126 item 13 with "{reach}".
- nbr.since: " since {date}".
- The five family words.

Which template is used:
- approved ≥ 1: some.
- approved 0 and refused ≥ 1: none_approved.
- no decided rows: zero.
- The reach is printed in every case.

**Showing the answer or NYA.** The answer and its NYA twin are two parts of role nbr.answer. Each has a `when` on a new closed flag pair, nbr_read_<o> and nbr_unread_<o>. That is 12 flags in RP "flags" (RP:9-21), for o1, o2, o3, o4, o5 and o7.
- This is the existing flag mechanism (core.ts:477-481) with the part-level precedent RP:508 (tag when most_space_o1).
- core.ts:511 and :545 drop parts that are not shown, so each renderer sees one nbr.answer part.
- The projection sends exactly one flag of each pair true. A test pins this.
- A field part with no value would show the dash (core.ts:531). The pair makes the answer read NYA instead.

**Layout (trap 12): no renderer change.**
- Web: ReportPage.tsx :243 turns the variances block on with var_label. The neighbours QA box is at :259-270.
- Phone: ReportBinding.tsx :297 turns the variances block on. The neighbours QA box is at :268-277.
- RP: o3 (:1772) gains nbr.q and the nbr.answer pair. o4 (:2233), o5 (:2300) and o7 (:2400) gain var_label, bigger.q, bigger.answer, nbr.q and the nbr.answer pair. o6 (:2350) and o8 (:2450) gain the same with one nbr.answer pending available. o1 (:1066) and o2 (:1750) replace their single pending nbr.answer with the pair.
- Briefs reused: B11, B12, B14.
- At 375 px the sentence wraps inside the QA tile. Tablet and wide use the same one column (RR-0661, as v1).
- Daylight B tokens are unchanged.
- The mock's "Yes, 12 did (within 400 m). 3 refused." is replaced by the ruled copy (RR-0667 DEFAULTS).
- RP's $comment (RP:2) is one line of 5,358 characters, and PT's $comment is one line of 2,992 (MEASURED). Neither is rewritten. The dated note sits in the commit and the prereg.

## 4. Tests first (red at the parent, then green), named per commit

C1 (the read):
- **T10** src/tests/db/coa-neighbours.db.test.ts (new):
  - 399 m is in and 401 m is out.
  - The bounding box never drops an in-reach row.
  - The lot's own application is out.
  - A duplicate application_number gives one card.
  - The statement is static and parameterised.
  - Written by the lane, run only by the orchestrator on a throw-away container (npm run test:db). Red: the file does not typecheck at the parent, because readCoaNeighbours is not exported.

C2 (the projection and the page):
- **T6** src/tests/customer-report-read.logic.test.ts:
  - The flags pins at :167 and :180 gain the 12 flags.
  - A planted read gives the some, none_approved and zero sentences, with the reach in both units.
  - Bad settings give nbr_unread true and no value.
  - A throwing neighbours read still serves the report (logError, nbr_unread).
  - A hidden option has no parts.
  - The fence at :343-365 stays green: '@/lib/logger' passes BAD_IMPORT (:345), and no SQL text holds a write verb (:352).
- **T7** src/tests/admin-report-preview-live.logic.test.ts:
  - The :134 rule set gains NEIGHBOURS_RULE (once).
  - The B2 audit (:247-262) stays green: no digit in a new text, and the scanned count stays ≥ 90.
  - The lineage names the neighbours reason.
- **T8** src/tests/surfaces/report-page.logic.test.ts and report-page.ui.test.tsx:
  - The o3 to o8 parts.
  - The pair shows exactly one part.
  - o6 and o8 read NYA.
  - Unchanged: BRIEF_IDS (:35, used :54); the fe05 count `flagged.size toBe(15)` (:64); the panels count 6 (ui :51); the 37 files (:709).
- **T9** src/tests/customer-report-compute.logic.test.ts:
  - The computed path carries the answer.
  - The scripted fake pool answers REACH_SQL and NEIGHBOURS_SQL on both sides of the C2 parity check.
- **T3 addition** src/tests/surfaces/report-neighbours-source.logic.test.ts (re-read after task-500 folds): the projection refuses neighbours_answer on any other source, and coa_neighbours with any other rule (the project.ts:133 form). This moved here from task-500 (PLAN-500-v2:112).
- **STORED_SOURCE** src/tests/surfaces/report-shell-fields.logic.test.ts:25. PLAN-500-v2:316 says it must admit coa_neighbours. At this head the check skips option roles outside FRAME_ROLES (:21, :37), and nbr.answer is not a frame role. So it is expected to stay green unchanged (question 9). If it turns red, it gets the one re-pin in the 8bfca734b form (dated comment, prior pin kept).

Kept green, not edited (v1 section 4 plus the seat reports):
- report-record.logic (RECORD_SHAPE_SHA).
- surface-conformance (no markup change).
- report-mobile SV-SBIND.
- report-no-maths.
- report-honest and report-honest-k2 (:28-37 reads only options with a size panel).
- report-footer-date.
- the tracked tests (tracked.ts reads no neighbours).
- report-neighbours.logic, including F16 (no import line in neighbours.ts) and the F15 superset test.
- migration-338-nearby-coa-reach.infra.test.ts.
- report-binding (nine sources after task-500; no tenth).

Red attempts: each code commit's tests are staged alone first. The refusal is saved as red.out, written once, last (trap 11).

## 5. Commits in order

Trailers on every commit:
- `Task: task-506`.
- `McFrontend-Task: MF-110` on frontend paths.
- `Operator-Ruling:` the section 1 lines the commit rests on.
- C1 and C2 also carry `Spec-diff: N-A ...` (scripts/steps paths are staged; the task-489 precedent).

Message rules:
- Name only prereg FE ids. Never FE-39, FE-44 or FE-46.
- No M-n, LC-n, R-XX, INV-n, BOOT-1, MB-94 or MF-71 token.
- Check each message with `node scripts/analysis/mcbylaws/gate.mjs --commit-msg <file>`.

Before launch (orchestrator, board):
- Confirm task-500 is folded.
- Claim round-241 (section 13).
- Add the MF-110 stage 2 dated note.
- Put this plan and the Files line on the card.

**C0** (alone with the card file; scripts/analysis/mcbylaws-loop/loop-prereg.mjs:99): prereg-MF-110-3.json, in the form of prereg-MF-106-2.json.
- Rules: FE-05, FE-06, FE-18, FE-31, FE-34, FE-54, and FE-65 if it is RULED at launch (question 10).
- Expected moves:
  - decl +1 field;
  - presentation and PT + digit-free texts;
  - RP +12 flags and the o1 to o8 parts;
  - the report goldens, page goldens, props page views and the landing;
  - src-sql-ledger, consumer-registry, Spec 55, the system map.
- Expected unchanged:
  - RECORD_SHAPE_SHA, settings_sha and the field inventory;
  - report-page.schema.json and bindings.json;
  - binding-sources.json and CT;
  - SurfaceRenderer.tsx and both renderers;
  - report-v2.rulings.json and catalogue-fields.json.

**C1 (the read; red first: T10):**
- read-stored.ts gains two static statements and one function:
  - REACH_SQL: the seven keys of logic_variables (NEIGHBOUR_SETTING_KEYS, neighbours.ts:189), plus CURRENT_DATE as today.
  - NEIGHBOURS_SQL:
    - $1 is the parcel pk, $2 the largest family reach, $3 and $4 the patterns (a decided pre-filter only).
    - The subject centroid comes from parcels. A lat/lng box first, then ST_MakePoint(...)::geography distance (the src/features/leads/lib/get-lead-feed.ts:179 form) over coa_applications latitude and longitude (migrations/133_extend_coa_applications_lead_id.sql:29).
    - LATERAL json_agg of coa_notice_variances (retired_at IS NULL) and of permits (permit_num, residential_sqm, work) through linked_permit_num (migrations/009_coa_applications.sql:18), newest revision first.
    - No counting or capping in SQL.
  - readCoaNeighbours(db, lot) runs neighbourSettings (:249) and then selectNeighbours (:142), with the families, map and patterns read from CT.
- factories.ts: planted coa, variance and permit rows (beside makeCoaNoticeVariance :781).
- Generators: section 6 steps 5, 6, 7 and 12.
- **SIZE STOP**: run `node scripts/hooks/check-lane-close.mjs --review-diff task-506 | wc -c`. Go on to C2 only if the measure plus 115,000 (C2 calibrated) is at most 160,000, or the operator has answered question 1 yes. Otherwise the lane closes on C0 and C1 (the read, with no page change), and C2 becomes the next card in the RR-0713 form.

**C2 (projection and page; red first: T6 to T9 and the T3 addition):**
- project.ts:
  - Source (:90, :130-131) gains coa_neighbours.
  - ProjectInput (:86) gains the neighbours result.
  - The rule neighbours_answer pairs with this source only (the :133 form). Its constant NEIGHBOURS_RULE goes in format.ts beside DATA_DATE_RULE (:87) and joins the known rules (:136).
  - The values `<o>.nbr.answer` are filled from the PT templates with formatPageRule int and len_ft_m_paren (M_TO_FT, as :332).
  - The flag pairs join the flags at :346.
  - A lineage reason: settings bad (the key list), centroid missing, or unavailable.
- read-stored.ts:
  - readStoredPage (:157) always reads the neighbours (admin preview, stored-page.ts:70).
  - readStoredRecord (:180) reads them only with `{ neighbours: true }`. report-page.ts readCustomerRecord (:64) passes it. tracked.ts:186 is unchanged and reads none.
  - A throw goes to logError('report-neighbours', err, {parcelId}). The result is then unavailable and the report still serves (fe.54).
- report-compute.ts: computeLot passes the neighbours to its projectStoredPage call (held by task-501; no line cited).
- PT: the templates and family words. seed-report-v2.mjs: the decl field nbr_answer.
- RP: section 3.
- The T3 addition. STORED_SOURCE only if red.
- Generators: section 6 steps 2 to 4 and 8 to 12.

**After C2 (or after C1 if cut), the lane's order of work:**
1. The full station suite on a clean, quiet worktree: no other full suite or dev-DB writer running (CLAUDE.md R-CQ). It runs BEFORE the output review inputs are made (RR-0751 item 1). It is not run from a session (S137:215, B6).
2. `--review-diff task-506`, then the output review in parts at --max 80000.
3. The grounder. Its brief carries the current form from the close check (RR-0751 item 2).
4. The review records and the panel record docs/reports/panels/MF-110.json (task-500 creates it; this card updates it, as task-489 did for MF-106 in 120790a34), written once, last.
5. The two-commit close.
6. The fold as a merge commit with the board as first parent (S137:218).

## 6. Generated outputs, each with its generator (v1 steps 2 to 11, plus the system map)

2. `node scripts/surfaces/_schema/seed-report-v2.mjs --write` (C2): writes the decl and the presentation. report-v2.rulings.json and catalogue-fields.json are expected unchanged. If either moves, it joins the Files line by dated note. catalogue-fields.json is task-495's.
3. `node scripts/analysis/report-schema.mjs --write` (C2): schema.md and sample.json. Also .schema.json and .types.ts, which are listed and may not move.
4. `node scripts/analysis/report-fields.mjs --check` only. It is expected unchanged.
5. `node scripts/analysis/src-sql-ledger.mjs --write` (C1): the two new statements (read-stored entry, src-sql-ledger.json:3154).
6. `node scripts/analysis/gates/consumer-registry.mjs --write` (C1): rows for coa_applications, coa_notice_variances, permits, logic_variables and the parcels centroid.
7. `npm run target-files` (C1): the Spec 55 block (55_source_parcels.md:99-113). Any other spec block it moves joins by dated note quoting the check's text. UNVERIFIED which.
8. `npx tsx scripts/surfaces/report-capture.ts` (C2): 72 report goldens carry the fingerprint (73 files; states.json has none, seat-reality-check-1 #1). The decl and presentation are FP inputs (report-checks.mjs:22-28).
9. `npx tsx scripts/surfaces/report-page-capture.ts` (C2): the 32 page goldens, the props page views and the landing tree and fingerprint. Hand-set first (trap 5; the capture never changes fixtures, report-page-capture.ts:5):
   - Every response fixture gains the 12 flags. That is the 32 page goldens and the 5 props page_ files (report-page.logic.test.ts:709 counts 37). v21 gets nbr_read true with filled sentences. The others get nbr_unread true.
   - The landing fills gain the flags and an illustrative ruled sentence in place of "Yes. 2 nearby approvals built bigger." (RR-0668).
10. The props `props` member has no writer. It is set by the task-489 / task-497 scratch run, once, last. Then run `npm --prefix mobile run test:ci -- --coverage=false --silent`.
11. Checks:
    - report-page-capture --check.
    - `node scripts/violations/generate-surface-registry.mjs --check`.
    - A diff review of every golden: only the new parts, the flags, the answer and the fingerprint lines may move.
12. `npm run system-map` (C1): the new db test carries a SPEC LINK, and the map lists test files under their spec (as coa-notice-variances.db.test.ts). This step was not in v1.

## 7. Pins that move (each once)

- C2:
  - customer-report-read flags :167 and :180;
  - admin-report-preview-live :134;
  - the report and page golden fingerprints and the landing.
- Unchanged:
  - BRIEF_IDS :35 and the fe05 count :64;
  - the ui panels :51 and the 37 files :709;
  - RECORD_SHAPE_SHA;
  - surface-conformance;
  - the B2 list;
  - the field inventory;
  - report-footer-date;
  - report-binding (task-500 moves it once, 8 to 9);
  - STORED_SOURCE (question 9).
- No count moves in two commits.

## 8. Size (GUESS; basis: PLAN-500-v1 section 8 and per-file diffs of 8bfca734b MEASURED at ee9de0d7b)

Measured in 8bfca734b:
- project.ts 5,789;
- PT 5,538;
- read-stored.ts 3,727;
- panel MF-106.json 3,150;
- admin test 2,169;
- format.ts 1,370;
- landing 1,269;
- customer-report-read 1,201.

Exempt from the review diff (scripts/analysis/rule-lists.json:255): the goldens, the page goldens, the props files and the lanes folder (red.out).

| Commit | Characters |
|---|---|
| C0 (prereg and card) | 9,000 |
| C1 (read 7,000; T10 5,000; ledger and registry 5,000; Spec 55 and system map 2,000; factories 2,000; context 1,500) | 22,500 |
| C2 (project 7,000; format 1,000; RP 12,000; PT, decl, presentation and reference 14,000; T6 to T9 20,000; T3 addition 1,500; landing 6,000; report-page and report-compute 1,500; panel 3,000; context 3,500) | 69,500 |
| **Total raw** | **about 101,000** (v1's whole first plan was about 156,000; this half is about 65 percent of it) |

Calibrated (tasks 491 and 497 ran about 65 percent over): about 166,000. That is over two review parts of about 80,000 (S137:209).

The cut is named: after C1 (about 31,500 raw, about 52,000 calibrated, one part). The SIZE STOP in C1 decides, unless question 1 is answered first.

## 9. Open questions (yes/no; the lane builds the default)

1. Raise this card's limit to three review parts (about 170,000), so the answer reaches the page on this card? Default: no raise. The C1 size stop decides. Recommended yes, because RR-0755 says the two are built together (MD:3923; precedents RR-0722 :3721 and RR-0740 :3836; S137:209 "a size ruling is made once per card").
2. (v1 Q2) Make the project cards strip (cards, Most recent/Swipe, o2's pointer, the How? sheet) its own later card? Default yes (S137:209; RR-0691 MD:3564; RR-0693 MD:3574). It does not block this card.
3. (v1 Q3, Q-D) Count the phone's horizontal ScrollView as an existing component for that strip? Default yes (RR-0667 ASK 2, MD:3418). Strip card only.
4. (v1 Q4, Q-E) Make the landing's neighbours words follow the mock (o2's pointer goes; one sample card)? Default yes (RR-0668 MD:3423, RR-0634 MD:3243). Strip card only. This card changes only the landing's nbr.answer fill.
5. (v1 Q5, Q-A) Keep the by-law results rows (Sides, step-back, 29 rows) off this card? Default yes (PLAN-500-v1:355).
6. Launch before task-501 folds, with report-compute.ts resolved at the fold merge? Default yes (S137:218; task-501 holds the file, PLAN section 0).
7. Print the reach in both units, "within 1,312.3 ft (400.00 m)" by format.ts:60-62, rather than S126 item 13's "{reach} m"? Default yes (RR-0706 MD:3639 by reading; HB fe.44 :163, OWED at S135:66). v1's example "1,312 ft (400 m)" is not what the rule prints.
8. Give o4 to o8's "Can you build bigger?" the same "not yet estimated" as o1 to o3 (v1 section 3), not NYA (PLAN-487-v1 Q4 default, :535)? Default yes, as v1 (RR-0667 DEFAULTS, MD:3418). It is a UNVERIFIED reading which default governs.
9. Leave STORED_SOURCE (report-shell-fields.logic.test.ts:25) unchanged, because the check skips nbr.answer (:21, :37)? Default yes. It is re-pinned only if it turns red (PLAN-500-v2:316 said "must admit").
10. Put FE-65 in the prereg rules once task-500 makes it RULED? Default yes (prereg-MF-106-2.json $comment: "rules[] holds RULED Spec 135 rows only"). Re-read after task-500 folds.

## 10. Failure paths

- Before migration 338 runs on dev: every answer reads NYA, and the admin lineage names the settings.
- No centroid: NYA (neighbours.ts:272).
- The read throws: logError and NYA; the report still serves (fe.54).
- No decided rows: the zero sentence, with the reach printed.
- A bad pattern in CT: bad, never a throw (task-500's T1).
- A non-integer cards_max: bad (neighbours.ts:153).
- Query time: measured at the test-stack rehearsal (UNVERIFIED that the stack holds coa rows). If it is over the S126 §11a.8 budget (:885), stop and ask; an index is a new migration.
- The ruled copy can print "1 were refused". The words stay as ruled and the sentence is flagged at the walk.

## 11. Not built here

- task-500's work (section 0).
- The strip, Swipe/Scroll, o2's pointer, the How? steps and the McTest row (task-487 follow-up item 4: acceptance #1's cards and #2's variance and floor-area lines).
- The build-bigger answer (task-188).
- task-143 and the pilot read.
- Q-A's by-law rows.
- The live web mount (task-287).

task-487 follow-up item 1 is built here (C1, C2).

## 12. Acceptance

1. The answer on web and phone for o1 to o5 and o7 (T6, T8, the props tests).
2. NYA for o6 and o8, and for missing settings, centroid or read (T6, T8).
3. The 375 px wrap in the QA box (ReportPage.tsx:259-270; ReportBinding.tsx:268-277).
4. The three sentences with the reach in both units (T6, T7).

## 13. Queue row

Ids:
- MF-110 is claimed (~/Buildo-scratch/ids/MF-110, owner task-487). task-500 uses it for stage 1, and this card is stage 2. No new MF id is claimed. Next free id stays MF-117 (.cursor/MCFRONTEND-QUEUE.md:5).
- The ids folder holds up to round-239. task-500 claims round-240, so the orchestrator claims round-241 before launch, after checking it with ls.
- No FE id is claimed. S135:17 says FE-65, which is task-500's.

Heading at launch: **MF-110 Report: the neighbours family, the source, then the answer on the page (tasks 500 and 506; RR-0748, RR-0755) — RUNNING** (E)

Dated note (one line): Dated note 2026-12-04 (M-246; MF-110 · McFrontend queue · task-506 · lane mcreport506 · stage 2; RR-0755, `~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md`:3923, operator, verbatim: "yes. create the successor card ensure all the details from the task 500 are present - also specificy the lane - optimization etc. and priority to ensure we dont build one and forget the other - they need to be built together one after the other"; RR-0751 (:3899), operator, verbatim: "yes to both"): row written by the orchestrator on the board; launches when task-500 folds; round-241 claimed in ~/Buildo-scratch/ids before launch; commits 0 to 2: the pre-registration, the stored neighbours read, and the answer to "Did the neighbours build bigger?" on web and phone for Options 1 to 5 and 7, with Not yet available for Options 6 and 8 and where settings or the read are missing; the full station suite runs before the output review; size stop after commit 1 (S137:209).

## 14. Carried from task-500 (PLAN-500-v2 section 12 and PLAN-500-v1 commit 4)

- read-stored REACH_SQL, NEIGHBOURS_SQL, readCoaNeighbours (v2:300) → C1.
- report-page.ts and report-compute.ts (v2:301) → C2.
- project.ts source, pairing, values, flag pairs, lineage (v2:302) → C2.
- format.ts rule constant (v2:303) → C2.
- PT templates and family words (v2:304) → section 3, C2.
- seed, decl, presentation, RP 12 flags and o3 to o8 parts (v2:305) → section 3, C2, section 6 step 2.
- reference docs, src-sql-ledger, consumer-registry, Spec 55 (v2:306) → section 6 steps 3, 5, 6, 7.
- factories.ts (v2:307) → C1.
- response fixtures, landing fills, props member (v2:308) → section 6 steps 9, 10.
- T6 (v2:311) → section 4. T7 (v2:312) → section 4. T8 (v2:313) → section 4. T9 (v2:314) → section 4. T10 (v2:315) → section 4, C1.
- STORED_SOURCE (v2:316) → section 4, question 9.
- Acceptance lines (v2:318-322) → section 12.
- Field table, layout, failure paths, generator steps 2 to 11 (v2:324) → sections 3, 10, 6.
- v1 Q2 to Q5 (v2:326) → questions 2 to 5.
- v1 UNVERIFIED: `when` pairs, logger fence, RS-2 whitelist, query time (v2:326) → UNVERIFIED below.
- Projection pairing test (v2:112) → T3 addition.
- fe.05, fe.06, fe.34, fe.44 (v2:73) → section 2.
- Page failure paths (v2:277) → section 10.
- task-487 follow-up item 1 (v2:289) → section 11.
- v1 C4 Spec-diff trailer, the logError path, `{ neighbours: true }`, tracked.ts unchanged, kept-green list, the C4 pins, the after-C4 steps (PLAN-500-v1:255-283, :199, :315-318) → sections 4, 5, 7.
- v1 Q6 (reach units) → question 7.

## Known traps
1: applies, section 7 (the customer-report-read flags and admin :134 move once, in C2; report-binding is task-500's; no count moves in two commits).
2: applies, section 6 (every generated output with its generator and on the Description Files line, the system map included; rulings, catalogue-fields and any further target-files block join by dated note only if they drift).
3: applies, section 5 (only prereg FE ids; no FE-39, FE-44, FE-46, M-n, LC-n, R-XX, INV-n, BOOT-1, MB-94 or MF-71; gate.mjs --commit-msg).
4: applies, section 0 (cites re-read at ee9de0d7b; task-500's files marked for re-read after its fold; no line cited in task-495's or task-501's held files).
5: applies, section 6 step 9 (12 flags and the new parts: 32 page goldens, 5 props page_ fixtures and the landing fills hand-set before the capture).
6: not applicable, no new file under the chk3 component globs; the new files are a db test and fixture content, and no renderer component is added.
7: applies, sections 4 and 7 (grep found customer-report-read :167/:180, admin :134, report-page.logic :35/:54/:64/:709, ui :51 and report-shell-fields :25; kept-green list stated).
8: applies, section 3 (the flags read logic_variables, which hold values only after migration 338 runs on dev by task-143's GO, plus parcels centroid and coa_applications rows; NYA otherwise).
9: applies, section 6 step 10 (the props member has no writer; set once, last, then the phone tests).
10: applies, the Files list is in the card Description only; this plan refers to it.
11: applies, sections 4 and 5 (red.out, the review records and the panel record written once, last; round-241 claimed once by the orchestrator).
12: applies, section 3 Layout (no renderer change; 375 px wraps in the QA tile; tablet and wide one column).
13: applies, section 3 (NYA from PT:103, RR-0661 A2, with a why naming migration 338 and task-143; o6 and o8 NYA per PLAN-487-v1 Q6 under RR-0667; the none-approved sentence named as RR-0667 DEFAULTS text, not S126 item 13).
14: applies, section 14 (every PLAN-500-v2 section 12 line and every v1 commit 4 item is mapped; the strip, How? and McTest are on the not-built list).

## UNVERIFIED

- `when` pairs: core.ts:511 and :545 drop parts that are not shown, and no role-uniqueness rule was found by grep. Whether report-page.logic or assertPage refuses two parts of one role is still UNVERIFIED. Fallback: one field part showing the ruled dash, put to the grounder.
- Logger fence: '@/lib/logger' passes BAD_IMPORT (customer-report-read.logic.test.ts:345). VERIFIED by reading; no run.
- RS-2: it judges parcels-kind fields only (report-schema.mjs:193), so it does not ask a coa_neighbours field for an S-001 path. VERIFIED by reading.
- Query time, and whether the test stack holds coa rows.
- Which spec blocks target-files moves besides Spec 55.
- That round-241 stays unclaimed until the orchestrator claims it.
- task-500's landed shapes: the CT keys, the permit work field and the RS-1 reader. Re-read after task-500 folds.
- That the measured size matches the GUESS.
<!-- SECTION:PLAN:END -->
