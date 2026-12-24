---
id: TASK-277
title: >-
  ST.C1 Cost at open: for each option the page producer prices the record's size
  through...
status: LATER
assignee:
  - '@lane'
created_date: '2026-11-19T04:57:00Z'
updated_date: '2026-12-24T13:36:00Z'
due_date: '2026-11-26'
labels:
  - L
  - plan:ST.C1
  - unverified
  - missing-ref
  - R11
  - LANE-RECORDS
  - COST
  - McAdopt
  - McAdopt-SwitchOn
milestone: m-3
dependencies:
  - TASK-265
  - TASK-79
  - TASK-146
references:
  - docs/reports/plan-import/raw/2026-11-19/sequence.json#L/ST.C1
documentation:
  - backlog/docs/increments/doc-14 - Increment-L-requirements.md
priority: low
type: build
project: McIncrement
ordinal: 14021
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: ST.C1 Cost at open: for each option the page producer prices the record's size through Spec 88's exported lineCost (rate x escalation x adjustment x size) with the current Spec 88 rates and the SCENARIO_COST_LINES entries of 4.1 and 5.6, joined by (parcel, option); the price is computed at each open and NOT stored (no price in the Layer 3 record: M-67 kept); test: on the 1,921 cohort the producer's price equals the J10 captured price (sameness); no Spec 88 file edited (M-67 lock) + cost at open is kept only if fast: time it in L.5a (operator 2026-11-18 '3. depends how fast this is')

snapshot: docs/reports/plan-import/raw/2026-11-19/ (sequence.json sha256 12b1774a3bf4)
Estimate: GUESS 1 day

Plan text at the snapshot: PLANNED
landingPush: push 12
slicePart: cost
planNote: storage-policy-r1: title + cost at open is kept only if fast: time it in L.5a (operator 2026-11-18 '3. depends how fast this is') (operator answer 3)
who (plan text): lane (MB-86 owner)
Standard: docs/specs/02-web-admin/mcadopt-standard.md
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Pre-register the expected moves, committed alone — "Pre-register the task's `rules[]` and expected moves" (.cursor/MCBYLAWS-QUEUE.md:109)
- [ ] #2 Failing tests are written into the plan and reviewed at plan altitude — "are written INTO the plan and reviewed at PLAN altitude" (docs/specs/00-architecture/08_agents.md:465)
- [ ] #3 `write_scope` declared in the brief — "The brief file opens with a front-matter block" (docs/specs/00-architecture/08_agents.md:144)
- [ ] #4 PLAN panel run with the lens set, never one generic pass — "NEVER run one generic pass" (docs/specs/00-architecture/08_agents.md:334)
- [ ] #5 Fold validated by a grounder that re-executes every claim — "one grounder re-executes every claim in the fold" (docs/specs/00-architecture/08_agents.md:458)
- [ ] #6 Built red first, then green, on the tip — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [ ] #7 OUTPUT panel record committed with the work — "is committed with the work (R-KM)." (.cursor/MCBYLAWS-QUEUE.md:116)
- [ ] #8 McFrontend build only: queue row first — "No McFrontend work starts without its row in" (docs/specs/02-web-admin/126_maxbld_surface_standard.md:72)
- [ ] #9 M1: this card's plan carries a 15: line in its Known traps block and every checklist item A1 to F1 with the section that meets it and its result line.
- [ ] #10 M2: applies where the cost tiles and cost sheet change: once task-559 has folded, the evidence for each option it prices is generated, current and green.
- [ ] #11 M3: report-schema.mjs --check green; RS-13 strict for every option it prices once task-560 has landed RS-13.
- [ ] #12 M4: every price is computed on the server at open and served; the basis words are a page-text key; no number in a binding.
- [ ] #13 M5: lines added and removed in mobile/src, src/lib and src/components are reported, with what was deleted and reused (Spec 88 lineCost, unchanged).
- [ ] #14 M6: the integration seat and the reality-check seat answers for this card are on record as finding lines, each ruled by the grounder.
- [ ] #15 M7: the diff holds no mock page file, mock-only text or trial data.
- [ ] #16 Every manifest row of kind field and status table resolves to a declaration entry (by name or by its table_key); report-schema.mjs RS-14 fails with 'table field row <element>/<key> has no declaration entry' when one does not, proven red on the three cost keys parcel_cost_menu['scenario:<building_type>/<size field>'].area, .per_sqm and .total before the entries are added, and green after, with the at-open source kind named in binding-sources.json and the entries not stored (RR-0934, RR-0943).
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
- Dated note 2026-12-04 (owed from task-132; RR-0694, RR-0793, RR-0631; MORNING-DECISIONS.md:4164-4165, :3230-3231).
- The inner "Other roof form" block of Options 3 and 4, as the approved report draft v3 draws it (RR-0794): ~/Buildo-scratch/mcfrontend/report-themes/pub-v3/B-current.html:1237 and :1298, and Option 8 at :1548.
- It has a title naming the other roof form (for example "Houseplex (up to 4 Units) · Flat Roof", RR-0802), Size (up to), Cost to Build (estimate), and Size details and Cost details.
- RR-0793 holds it out of task-132 as later work. RR-0631 ("engine price both ... all options and options within options") gives the inner block its own engine cost.
- This card owns the block and its cost line. Its picture is owed on task-485.
- The block reads the non-headline roof's stored area; which form is the other one comes from the stored headline word through fitted_family.headline_pairing (task-130).
- Dated note 2026-12-04 (owed from task-132, task-133's clause; RR-0656 item 2, MORNING-DECISIONS.md:3351-3353; RR-0694).
- The house-with-a-secondary-suite cost line (SCENARIO_COST_LINES / J10) for Option 4's Cost to Build tile and cost sheet.
- Until the cost job runs, the page shows Not yet available (RR-0656 item 2).

Dated note 2026-12-08 (RR-0934, RR-0937, RR-0940; grounder Sonnet-Rule-COSTSET, ~/Buildo-scratch/queues-20261113/grounder-costset-1208.txt.last; prior text kept). Dependencies: task-215 dropped (dead, RR-0852); task-214 added (the cohort capture is the sameness reference) and task-146 added (the live rate table is the refreshed one, RR-0934). This card is the one open-time pricing path and the report binding for every option's cost, Options 1 to 7; Option 8 waits (RR-0940). Option 4's suite-house line exists (scripts/lib/parcel-cost.js:404, migration 317). The earlier note 'Until the cost job runs, the page shows Not yet available' is superseded: the price is computed at each open and not stored (policy v2 P9, backlog/docs/doc-16 line 38). The report gap rows that name task-214 as the data source are corrected by this card in scripts/surfaces/_schema/report-page.json and regenerated, never typed. The two stale-rate tests are not added (RR-0937 item 3).

Dated note 2026-12-08 (RR-0943; prior text kept). Operator, verbatim, RR-0943 (2026-12-08): 'We don't need this test or testing right now - validate later? should be straight forward - I can see teh sq footage'. The sameness test against the J10 capture is deferred (validate later), not built now; the dependency on task-214 added earlier today is dropped. This card waits on task-79 and task-146 only (task-265 is built).

Dated note 2026-12-08 (task-79, PLAN-79-v5 section 8 O1; plan review ruled by grounder Sonnet-Rule-PG79, fold check PASS, evidence commit 5a9c86111): the line definitions for the other-roof-form block (Options 3 and 4) and the six renovation costs are on task-79; this card prices them at open and binds them. It corrects the o1 to o8 'task-214' rows in report-page.json (o8 :189 keeps its text until Option 8 is released, RR-0940, but its owner reading task-214 is stale under RR-0943). Show Back and Expand with their own size and a 'before limits' word where the engine records that a limit binds (renovation.js:96): Back and Expand envelope are priced before the FSI and envelope limits that Back and up carries, so where a limit binds Back can price above Back and up. That wording is this card's page text; whether it can read that word from a stored row is UNVERIFIED; a capped back-only row would be a later engine card, not built. No operator question.

Dated note 2026-12-08 (operator RR-0950, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md, verbatim: "Sorry the report label is wrong for the Report  - Option 7 is back - look at the reno photo - just built back. And then the five we have - need to update the report here. 6 options including Option 7 - Back"): the report's Option 7 label 'Addition (Back/Up)' (approved draft v3, pub-v3/B-current.html) is wrong. Option 7 itself is Back; the options within it are Back and up, Expand envelope, Gut job, Basement renovation, Basement underpinning: six in all, matching RR-0944's six cost lines built on task-79. This card corrects the Option 7 text rows on the report page to that; the approved draft is revised with it. The exact on-screen wording of each of the six is the operator's to approve on the renovation loading mock (RR-0948, RR-0949). Orchestrator's reading: this card is the carrier because it already owns the Option 7 text rows; not a grounder's ruling.

Dated note 2026-12-09 (orchestrator; RR-1022 Q4; PLAN-191-v2): after task-191, reno_back_gfa_m2 is capped by the floor-space limits, so the Back size priced at open falls where the room is short (9 of the 73 key cases, e.g. L-A0175 52.18 to 7.892 m2). The Back and up total (reno_addition_gfa_m2) is unchanged. No cost line id changes.

Dated note 2026-12-09 (orchestrator; RR-1022 Q4; Spec 88 :146; PLAN-191-v3b): this note supersedes the note of the same date above. After task-191, renovation_addition/reno_back_gfa_m2 is the capped Back (revision switch formula:reno_back_gfa_m2:increment_6b), and parcel-cost.js prices that capped value; no uncapped row is kept. The Back price at open falls where the room is short (9 of the 73 key cases, for example L-A0175 52.18 to 7.892 m2) and is never above Back and up. reno_addition_gfa_m2 is unchanged. A floor that would drop Backs under 3 m is pending the operator and not built; if he chooses it, those Backs read not applicable and Back and up can shrink, by one later switch. No cost line id changes.

Dated note 2026-12-09 (orchestrator; RR-1022 Q4; RR-1025; Spec 88 :146; PLAN-191-v3e): this note supersedes the note of the same date above. After task-191, renovation_addition/reno_back_gfa_m2 is the capped Back, set to 0 where the fitted Back is shallower than 3 m (revision switch formula:reno_back_gfa_m2:increment_6b carries both), and parcel-cost.js prices that value; no uncapped row is kept. The Back price at open falls where the room is short (for example L-A0175 52.18 to 0 m2) and is never above Back and up. reno_addition_gfa_m2 moves on one numeric key case (N6-31, 27.978 to 0), because Back and up counts only the up part where no Back fits; on test-only lots with no wall width it reads not evaluated. No cost line id changes.

Dated note 2026-12-22 (M-246, prior text kept; board record by the orchestrator; RR-1185 (2026-12-18), operator, verbatim: "yes", to question 1 as pasted back to him (the three lines of the approved report to trim, one of them: keep "From recent Toronto building costs" and drop the date), ruled: the three lines are trimmed as recommended; RR-1267, operator, verbatim: "4. yes" (the label McAdopt); adoption plan revision 9, Part 2): this card is now a McAdopt card and applies docs/specs/02-web-admin/mcadopt-standard.md whole; it carries the Standard line in its Description and the acceptance lines M1 to M7, each answered for this card. Added: the cost panel's basis line shows the fixed words From recent Toronto building costs, with no date. The words exist in no schema or text file today, so they are added as a new page-text key, not bound from existing text.

Dated note 2026-12-22 (orchestrator; RR-1324, RR-1325, operator, verbatim: "That's good news! Accepted" and "ensure they are listed as Mcadoption cards so they dont get lost with a different lane name"; source: the database gap check ~/Buildo-scratch/lanes-20261222/field-db-check/GAP-TRACE.txt and the ruling of Gap-Grounder-R7, ~/Buildo-scratch/lanes-20261222/gapcards/GAP-GROUNDER-RULING.txt; database counts are the trace's): scope added to this card. (1) A declaration entry for the three printed cost keys (area, per_sqm, total of the scenario cost line; field-table-v34.keys.json:89-91; manifest rows report-mock-manifest.json:347-349, owner null today). (2) A source kind for a price made when the report opens; the closed set of binding sources has none today (report-schema.mjs RS-1); the plan names it. (3) The record that the printed key is the name of an at-open price and not a stored column: no stored cost menu holds a scenario key (0 of 416,187 per the trace). The existing stored menu lines stay. (4) The generator rule in the new acceptance line, so a field the signed table prints can no longer pass with no declaration entry. (5) The declaration's status word set to live for fields that hold data (171 read planned today) and the exception_number type corrected (declared text, stored integer). Cost stays priced at open, not stored (RR-0934, RR-0943); no stored-cost recompute is run. Order: after task-557 folds, because the declaration, its schema and report-schema.mjs are on task-557's Files line. task-566 (the cost row on the page) needs this card's entry.

Dated note 2026-12-23 (from task-565 fold): costParse and costFormat in mobile/src/lib/buildFrame.ts are tested on a priced fixture and the mock sample form only; when the server sends a priced cost.value, re-check T-R3 against the real format.
<!-- SECTION:NOTES:END -->
