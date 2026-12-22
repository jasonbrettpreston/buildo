---
id: TASK-560
title: >-
  McAdopt card: the standard element set declared once in the report schema,
  with up to four ad positions per option, the ready and accepted lists and the
  gates RS-13 and RS-15 (ADOPT.GEN-1; RR-1260, RR-1262, RR-1270, RR-1286,
  RR-1287)
status: LATER
assignee: []
created_date: '2026-12-22T14:58:00Z'
updated_date: '2026-12-22T16:15:00Z'
labels:
  - LANE-REPORT
  - McFrontend
  - McAdopt
milestone: m-3
dependencies:
  - TASK-559
  - TASK-569
priority: high
type: build
ordinal: 231210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: McAdopt card: the standard element set declared once in the report schema, with up to four ad positions per option, the ready and accepted lists and the gates RS-13 and RS-15 (ADOPT.GEN-1; RR-1260, RR-1262, RR-1270, RR-1286, RR-1287)

This card is ADOPT.GEN-1. RS-13: report-schema.mjs refuses an option in the accepted list with any standard element cell empty. RS-15: report-schema.mjs refuses an option in the accepted list whose switch subset's evidence from ADOPT.COMPARE (task-559) is missing, older than the page-table sha, or not green. The accepted list: accepted is the list in scripts/surfaces/_schema/report-page.json of option section ids the report shows; only a switch-on card adds to it. A switch-on card is one of task-278 to task-284 (Part 2 mapping); each proves one option and adds it to accepted. The mapping: task-278 o1 and o2, task-279 o3, task-280 o4, task-281 o5, task-282 the renovations and 6c, task-283 semi, task-284 six-plex. o6 is the laneway suite option section (report-page.json:5274; ReportBinding.tsx:1169 and :1172 pair laneway_suite with o6). ready is the list in report-page.json of option section ids the projection lets through; an option not in ready is hidden. Neither list exists today. RS-13 to RS-15 are free; RS-0 to RS-9, RS-11 (report-schema.mjs:30) and RS-12 (scripts/analysis/policy-checks.mjs:3) are in use.

What it builds:
1. The standard element set declared once in a standard block of report-page.json, with ready and accepted. o5, o6 and o8 start outside ready (RR-1270 item 4). An option not ready is hidden in src/lib/report-projection/project.ts. RS-13 and RS-15 in scripts/analysis/report-schema.mjs.
2. A new option-literal scan test. The dead-example fix in src/tests/surfaces/report-page.logic.test.ts. The gaps-table pin in src/tests/report-schema.logic.test.ts.
3. Ad positions. Today's slot is position 1; positions 2 to 4 are added. The standard element ad slot becomes ad positions 1 to 4. Each position carries kind and on in the ad_placements block of report-presentation.json, the one home for position, max_slots and the Sponsored label (the ad-contract.json $comment). Those entries are authored in scripts/surfaces/_schema/seed-report-v2.mjs and regenerated, never hand-edited; ADOPT.STORED (task-569) seeds them first. Kinds are a closed list in data: land surveyor, architect or designer, developer or contractor, real estate agent (RR-1286 item 5). Their words are page-text keys. Positions 2 to 4 default to off. The switch is not a when on the section, because src/lib/surfaces/report/core.ts:726 refuses when on an ad section. core.ts reads on next to the slot. Off means no section, the same as an empty creative (core.ts:725, no empty box). RS-13 counts an option's ad element filled when position 1 is declared. An off position is not a gap.
4. The sponsor per user (RR-1287). Today the section ad_o2 (report-page.json:2912-2914) binds ad_scenario_detached_house_flat_or_shallow_roof, declared with source ad_slot:scenario_card (scripts/surfaces/_schema/report-v2.decl.json:2499-2507). The contract maps each building_type and design_option pair to a field (ad-contract.json scenario_fields), and the scenario_card placement targets that pair (report-presentation.json:242-249). core.ts:84-91 (slotOf) and :725-734 draw whatever string arrives. Targeting excludes user identity today (report-presentation.json:208). Nothing serves an offer into a report yet (src/tests/placements-serving-tripwire.logic.test.ts:4-6). ad_reno (report-page.json:8473) binds renovation_section.
What changes: (a) each position's field is declared with a source the server fills at request time for the signed-in caller, never stored in the per-lot record, which the customer read takes from the record table (project.ts:19). (b) A dated note on the report-presentation.json:208 text, written in seed-report-v2.mjs: the sponsor is per user, and targeting still never uses user-entered facts (FE-22, Spec 135:44). (c) A dated note on FE-23 (Spec 135:45), with docs/specs/02-web-admin/136_mcfrontend_handbook.md regenerated. (d) A dated note on Spec 126 section 11a.10 (the note at 126:932, and the row at 126:1139 if read as ruling text). Each note quotes RR-1287 verbatim. (e) Only o2 has an ad section today: ad_o2 is rebound to its per-user field, and the other options gain position-1 sections, with their goldens and fixtures. The per-scenario fields and the admin's scenario_card targeting (src/lib/placements/preview.ts:24-33, list.ts:16, over-cap.ts:12-15) stay until task-216 reworks serving, recorded as an owed row in report-page.json naming task-216. (f) Per-user field sources and slot property names avoid the words user, identity, target, income and audience, or the plan names the change to the FE-22 lock at src/tests/surfaces/ad-targeting-keys.logic.test.ts:53-57. (g) What data names a user's sponsor is a later product decision outside adoption (RR-1287). Until then every position shows nothing, which is correct: no box is drawn for an empty slot (core.ts:725).

Not on this card: drawing the positions (ADOPT.OPTION, task-566); the contract slots and the placement seed (ADOPT.STORED, task-569); serving a sponsor (task-216, rescoped after this card folds, when it also loses its dead label); the manifest (ADOPT.GEN-2, task-561).

Standard: docs/specs/02-web-admin/mcadopt-standard.md

Design source: the approved phone report mock.

Size: expected about 257,000 bytes of review diff, stop 310,000. R 140k, D 5k, G 26k, F 44k. Sized at registration, RR-1238; RR-1270 item 1.

Order and dependencies: it depends on ADOPT.COMPARE (task-559), whose evidence format RS-15 reads, and on ADOPT.STORED (task-569), because report-schema.mjs:258 refuses an ad_slot member that is not a contract slot. Card zero (task-558) is built and folded. ADOPT.GEN-2 (task-561) waits on this card.

Ids claimed in the ledger: MF-148, round-289. FE ids are claimed at plan time. No migration.

Named readers: src/tests/surfaces/handbook-rule-map.logic.test.ts (it reads every handbook Status line; :306 is the OWED pattern widened in task-558) and the system map, because this card adds dated notes to register rows and to Spec 126; src/tests/surfaces/ad-slot.golden.test.ts (FE-23's lock); src/tests/surfaces/report-honest.logic.test.ts; src/tests/placements-preview.logic.test.ts; src/tests/placements-contract.logic.test.ts; scripts/surfaces/_schema/seed-report-v2.mjs; scripts/surfaces/report-checks.mjs; scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json; the report-page fixtures; the generated reference docs.

Known failure points: the gaps-table and owner pins. Generator run order (B2): a hand edit of report-presentation.json fails seed-report-v2 --check (src/tests/report-schema.logic.test.ts:268-275) and the mcfront-proof gate. Unverified: whether RS checks refuse a declared but unbound field once ad_o2 is rebound; whether :208 has a test reader (trace at A2); whether a per-user value can ride the report response without touching the per-lot record. Shared failure points: readers in the plan-readers form, one path per line (scripts/analysis/plan-readers.mjs:286-295); triage quotes hold no asterisk, backtick or double quote; posting the plan review moves the plan hash, so the grounder re-issues after the post; a path under src/tests/surfaces needs a prereg file, a panel record and the McFrontend-Task trailer; the output review is one separate reviewer.

The plan carries the pre-plan checklist stages A to F in its own text (RR-1242).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 M1: answered by the plan's trap 15 line and a result line for every part of the standard.
- [ ] #2 M2: applies, because hiding o5, o6 and o8 and adding position-1 sections change the drawn report; the evidence from ADOPT.COMPARE for each touched option is regenerated at the current page-table sha and green, each failed pair fixed or ruled.
- [ ] #3 M3: the schema check is green at the first step and at close, and RS-13 runs strict for every option this card touches once it lands here.
- [ ] #4 M4: the kinds' words are page-text keys and the position fields come from the ad contract; no binding holds a literal.
- [ ] #5 M5: lines added and removed in the three named source trees are reported, with the option-literal scan and the per-scenario path named as reused or kept.
- [ ] #6 M6: both seat answers are recorded as finding lines and ruled by the grounder.
- [ ] #7 M7: the diff holds schema data and page-text keys only; no mock page file, mock-only text or trial data.
- [ ] #8 RS-13 refuses a planted accepted option with an empty standard element cell, and RS-15 refuses a planted accepted option with missing, stale or red evidence; each proven red then green.
- [ ] #9 ready and accepted exist in report-page.json; o5, o6 and o8 start outside ready and project.ts hides them.
- [ ] #10 The option-literal scan fails on a planted option literal in code.
- [ ] #11 Positions 1 to 4 are declared in the standard block, positions 2 to 4 default to off, and an off or empty position draws no section.
- [ ] #12 ad_o2 is rebound to its per-user field and the other options gain position-1 sections; the per-scenario fields and scenario_card targeting remain, with an owed row naming task-216.
- [ ] #13 The per-user ad fields pass the FE-22 lock at ad-targeting-keys.logic.test.ts:53-57 unchanged, or the plan names and makes the lock change.
- [ ] #14 The dated notes on FE-23, on Spec 126 section 11a.10 and on the :208 text each quote RR-1287 verbatim; seed-report-v2 --check passes; the handbook and the system map are regenerated and their locks pass.
- [ ] #15 The checklist stages A to F are in the plan (RR-1242).
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-22 (task-569, ADOPT.STORED): item 3's 'Today's slot is position 1' is read as: ad_position_1 is a new per-user slot that takes today's slot's place (the ad_o2 rebound of AC 12); task-569 seeds all four positions with on false and kind; turning position 1 on, with its kind, is this card's edit in the same seed block; positions 2 to 4 stay off. 'Kinds are a closed list in data' is read as declared by task-569 (position_kinds) and used by this card; caller_resolved_slots, the four slots, the four placements entries and migration 350 are task-569's and are not re-declared here (RR-1286 item 5, RR-1287). Undo: three new keys instead of four, one tuple. The preview refusal for the four positions stays until a later card adds the four position fields to the ad_present fixture. From the plan grounder's ruling on task-569 (integration#1, integration#6).
<!-- SECTION:NOTES:END -->
