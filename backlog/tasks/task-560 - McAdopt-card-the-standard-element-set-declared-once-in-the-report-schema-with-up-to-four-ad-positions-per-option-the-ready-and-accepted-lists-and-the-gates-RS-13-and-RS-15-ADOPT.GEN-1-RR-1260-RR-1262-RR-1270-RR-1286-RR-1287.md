---
id: TASK-560
title: >-
  McAdopt card: the standard element set declared once in the report schema,
  with up to four ad positions per option, the ready and accepted lists and the
  gates RS-13 and RS-15 (ADOPT.GEN-1; RR-1260, RR-1262, RR-1270, RR-1286,
  RR-1287)
status: BUILT
assignee:
  - '@lane-mcadoptgen'
created_date: '2026-12-22T14:58:00Z'
updated_date: '2026-12-22T21:54:00Z'
labels:
  - LANE-REPORT
  - McFrontend
  - McAdopt
milestone: m-3
dependencies:
  - TASK-559
  - TASK-569
references:
  - docs/reports/reviews/task-560/GROUNDER-PLAN.md
  - docs/reports/reviews/task-560/TRIAGE-PLAN.md
  - docs/reports/reviews/task-560/seat-integration-1.md
  - docs/reports/reviews/task-560/seat-reality-check-1.md
  - docs/reports/reviews/task-560/seat-regression-1.md
  - compliance:agents-s5-1to3 docs/specs/00-architecture/08_agents.md
  - compliance:agents-s7-s11 docs/specs/00-architecture/08_agents.md
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
  - compliance:mobile-90 docs/specs/03-mobile/90_mobile_engineering_protocol.md
  - compliance:mobile-98 docs/specs/03-mobile/98_mobile_testing_protocol.md
  - compliance:mobile-99 docs/specs/03-mobile/99_mobile_state_architecture.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
  - >-
    compliance:ms-1 backlog/milestones/m-3 -
    increment-1·d-detached-house-+-shared-report-page-.md
  - docs/reports/lanes/2026-12-22/mcadoptgen/REPORT.md
  - docs/reports/lanes/2026-12-22/mcadoptgen/GROUNDER.md
  - docs/reports/lanes/2026-12-22/mcadoptgen/TRIAGE.md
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

Files: scripts/analysis/report-schema.mjs, scripts/analysis/report-compare.mjs, scripts/surfaces/_schema/report-page.json, scripts/surfaces/_schema/report-presentation.json, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/_schema/seed-report-v2.mjs, scripts/surfaces/_schema/report-v2-seed/page-text.json, src/lib/report-projection/project.ts, src/lib/parcels/tracked.ts, src/lib/surfaces/report/core.ts, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, docs/reference/maxbld-report-v2-schema.md, docs/reference/maxbld-report-field-inventory.json, docs/reference/maxbld-report-field-inventory.md, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, src/tests/report-schema.logic.test.ts, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/option-literal-scan.logic.test.ts, src/tests/surfaces/ad-targeting-keys.logic.test.ts, src/tests/surfaces/report-mobile.logic.test.ts, src/tests/surfaces/report-compare.logic.test.ts, src/tests/customer-report-read.logic.test.ts, src/tests/report-lot-size-rule.logic.test.ts, src/tests/report-roof-pair.logic.test.ts, src/tests/admin-report-preview-live.logic.test.ts, src/tests/parcels-tracked.infra.test.ts, mobile/__tests__/reportScreens.golden.test.ts, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-148-1.json, docs/reports/panels/MF-148.json, docs/reports/red-evidence/MF-148/
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 M1: answered by the plan's trap 15 line and a result line for every part of the standard.
- [x] #2 M2: applies, because hiding o5, o6 and o8 and adding position-1 sections change the drawn report; the evidence from ADOPT.COMPARE for each touched option is regenerated at the current page-table sha and green, each failed pair fixed or ruled.
- [ ] #3 M3: the schema check is green at the first step and at close, and RS-13 runs strict for every option this card touches once it lands here.
- [x] #4 M4: the kinds' words are page-text keys and the position fields come from the ad contract; no binding holds a literal.
- [x] #5 M5: lines added and removed in the three named source trees are reported, with the option-literal scan and the per-scenario path named as reused or kept.
- [x] #6 M6: both seat answers are recorded as finding lines and ruled by the grounder.
- [x] #7 M7: the diff holds schema data and page-text keys only; no mock page file, mock-only text or trial data.
- [x] #8 RS-13 refuses a planted accepted option with an empty standard element cell, and RS-15 refuses a planted accepted option with missing, stale or red evidence; each proven red then green.
- [x] #9 ready and accepted exist in report-page.json; o5, o6 and o8 start outside ready and project.ts hides them.
- [x] #10 The option-literal scan fails on a planted option literal in code.
- [x] #11 Positions 1 to 4 are declared in the standard block, positions 2 to 4 default to off, and an off or empty position draws no section.
- [x] #12 ad_o2 is rebound to its per-user field and the other options gain position-1 sections; the per-scenario fields and scenario_card targeting remain, with an owed row naming task-216.
- [x] #13 The per-user ad fields pass the FE-22 lock at ad-targeting-keys.logic.test.ts:53-57 unchanged, or the plan names and makes the lock change.
- [x] #14 The dated notes on FE-23, on Spec 126 section 11a.10 and on the :208 text each quote RR-1287 verbatim; seed-report-v2 --check passes; the handbook and the system map are regenerated and their locks pass.
- [x] #15 The checklist stages A to F are in the plan (RR-1242).
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
PLAN-560-v2 · task-560 · ADOPT.GEN-1, McAdopt card 2 · lane mcadoptgen · McFrontend MF-148, round-289 · board wf2/board: cites read at 506a1a4f5. The re-grep and readers were re-run at ea280099c; only records commits landed in between (task-562 and task-560 review records, board edits), none of them touching this card's paths. · Standard: docs/specs/02-web-admin/mcadopt-standard.md, applied whole (sections 12, 13 and 14) · one fold of the plan grounder's rulings (docs/reports/reviews/task-560/GROUNDER-PLAN.md, F-1 to F-16) · task-559 and task-569 are folded in.

0. HEAD, IDS, PATH, ORDER
- Type build, labels LANE-REPORT, McFrontend, McAdopt. Full plan stage: core.ts is on the light table's refused list, and so is scripts/surfaces.
- This is a schema and gate card, not a frontend WF. The scripts paths are its registered Files line, so the frontend boundary check is ticked with that note.
- Ids (A3): MF-148 and round-289 are in ~/Buildo-scratch/ids. At the head there is no panel, prereg, red-evidence folder or spec cite of MF-148.
- FE ids: none claimed. RR-1287 lands as dated notes on FE-23, on Spec 126 section 11a.10 and on the targeting_excludes text. RR-1260 and RR-1262 land as the gates RS-13 and RS-15 with their tests.
- Undo: if the plan grounder wants a register row, claim FE-75 (the highest at head is FE-74) at D2, with one lock, report-schema.logic.test.ts.
- The prereg rules are FE-05, FE-15, FE-18, FE-22, FE-23, FE-34 and FE-54. Each reads RULED in Spec 135, with no OWED marker in its Status cell (B9).
- No migration and no database step (B6 not applicable).
- Depends on task-559 (evidence format) and task-569 (slots, position_kinds, placements). task-561 waits on this card.
- The orchestrator writes the queue row MF-148 before the fold check (D1). This plan cites no queue line and no card file line.

1. RULINGS AND MOCK QUOTED (each sits under its ## RR-NNNN ( heading)
Ruling: RR-1260 "standard for everyone."
Ruling: RR-1262 "in the future we can tun on new options only when they are ready."
Ruling: RR-1270 "1-4 yes and you can check these"
Ruling: RR-1286 "I just want to ability to add these - switch on and off."
Ruling: RR-1287 "when the ad slots are declared in the standard element set, each slot's sponsor should come from data per user, not per option."
Ruling: RR-1266 "The mock itself is great because it has all the key tests and things we need - text size, storeys, lot, lane, phone width and phone height as well as sstate."
Ruling: RR-1267 "1. yes 2. yes 3. yes 4. yes"
Ruling: RR-1292 "move forward on a grounded recommendation - that we can reverse later if I disagree"
Ruling: RR-1221 "all the tasks need to be done"
Ruling: RR-1238 "seperating a card after the plan"
Ruling: RR-1242 "are A thru F in the plan - if not - you will forget or move forward to quickly - needs to actually happen"
Ruling: RR-1295 "obviously, we dont need these images but the pitched roof was a test for all the options onve we find the blueprints or create them"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v32.html ".opt > .ph-spon { order:8 }"
- The mock is v32, sha256 c7bb82118f733c422bef7a1921844aa7f0c7780427289090407175c07d8b51b2. It is the accepted mock; v33 and v34 are not used as a source here.
- The quoted rule places the Sponsored block inside each option, which is why every option gets an anchored ad section.
- RR-1295, with RR-1296 confirming it, changes neither the wording of the concepts cell nor the ready list. Under both, an option shows concepts only once its own blueprints exist as data.
- The concepts cell (section 3.1) is declaration level: it is filled when the option's table parts gal, bp or view exist with no why. It is never counted filled from the pitched roof stand-in or any runtime picture.
- ready is the display switch and is not widened because concepts render.
- Concept presence per option stays runtime data. Drawing the window for every option belongs to task-567 and task-568.
- Wording tension, flagged with no edit: standard rule 7 says an option shows "when its switch-on card adds it to the accepted list". On this card ready is the display switch, and accepted gates RS-13 and RS-15 only.
- A note is owed, with proposed wording (section 8, on task-561). The standard file and the card Description are not edited (mcadopt-cards COPY_MARKERS), and C0 writes the note through the backlog CLI.
- The reading that ready is the display switch stands. Undo: make accepted the display switch, which hides every option now.

2. FILES LINE
The Files list is written once, in the Description. It differs from the registered line as follows:
- Added: scripts/analysis/report-compare.mjs and src/tests/surfaces/report-compare.logic.test.ts (section 3.7).
- Added: mobile/__tests__/reportScreens.golden.test.ts (its :352 message names the first ad section).
- Added: src/lib/parcels/tracked.ts and src/tests/parcels-tracked.infra.test.ts (section 3.4a).
- Added, as evidence tooling: report-schema.mjs --dry-report (the usage line gains the mode). It is the instrument of M3 and of the reality seat.
- Removed: docs/reports/loop-records/mcadopt/. That folder is a loop-oracle regeneration glob and a protected path. The evidence goes to the lane folder docs/reports/lanes/<launch date>/mcadoptgen/, which check-task-files always admits, as for the task-559 tables.
- Not added: report-page.schema.json. The built-page schema does not move: the option anchor is table only, like after_option.

3. WHAT IS BUILT

3.1 The standard block, in report-page.json, with three new top-level keys
- standard.elements maps the 12 RR-1260 names to part-role prefixes or a page section:
- concepts: gal, bp, view
- title: label, number, title, tag
- bylaw_specs: spec_label, bylaws
- size: size, unit
- cost: cost
- above: above, lotview
- side: side
- variances: var_label, nbr
- bigger: bigger
- ad: positions ad_position_1 to ad_position_4, filled by an ad section whose option key names the option. Position 1 is ad_oN. Position K, for K from 2 to 4, is ad_oN_pK, bound to ad_position_K, with the same option key and brief D1. RS-13 reads position 1 only.
- lot_size: page section lot_size
- lot_details: page section lot
- standard.$comment records:
- the grouping to report-compare ELEMENT_MAP: above plus side is above_side, and variances plus bigger is variances. There is no second map, and task-561 keys on the 12;
- the field-table map: 3D concepts to concepts, Title to title, By-law specifications to bylaw_specs, Cost to build to cost, Max build size to size, From above / from the side to above plus side, By-law variances to variances, Build bigger with projects to bigger, Ad slot to ad, Known lot size to lot_size, Lot details to lot_details;
- the confidence word, which is the size element (part size.badge, rule confidence), so there is no 13th key;
- the position convention above.
- standard.evidence holds the glob docs/reports/lanes/*/*/compare-<option>-subset-*.json, which RS-15 reads.
- ready is o1, o2, o3, o4, o7, o9, o10, o11, o12, o13, in table order.
- o6 (laneway) and o8 (six-plex) are left out under RR-1270 item 4 (laneway and six-plex hidden until each has a switch-on card; answered 1-4 yes).
- o5 is named by neither his words nor that item. It is left out by the card text (What it builds 1, AC 9) and RR-1292, and is reported to the operator as his choice (pending). A no adds o5 to ready (one id), then L3, L7 and L9.
- accepted is [] (only a switch-on card adds to it).
- No key or value uses the words favourite, favorite, user_id, user_tracked_lots or uid (report-favourite USER_KEY scan).
- The three keys are exactly report-compare DEFAULT_SHA_EXCLUDES, so the drawn sha ignores them. The page goldens' fingerprint does not: every commit that edits report-page.json re-runs report-page-capture (section 4).
- Undo: remove the three keys and RS-13 and RS-15. No consumer exists before task-561.

3.2 RS-13 in report-schema.mjs (the strict standard check)
- Shape: ready is a subset of the option section ids; accepted is a subset of ready; neither list has duplicates; standard.elements has exactly the 12 names. The positions list equals ad-contract.json caller_resolved_slots in both directions, so it has one home.
- Cell rule:
- A role cell is filled when at least one part with a matching role prefix has no why (a label part counts).
- A value part that waits is not a gap by this rule. The dry report prints those parts in a waiting values column (size.value, cost.value, bigger.answer, nbr.answer), so a cell with no empty mark is not read as proof that real data fills it.
- A page cell is filled when the section exists.
- The ad cell is filled when an ad section has option equal to the id and position 1 is declared; an off position is not a gap.
- Failing lists every empty cell of an accepted option. Warnings list every empty cell of a ready but not accepted option. Both are deterministic from report-page.json, so the rendered schema page stays reproducible.
- Expected dry report after C4 and at C7, confirmed by the run. At C2 no ad section carries an option key, so the ad cell is empty for all 13 options, and the C2 run says so.
- o1 to o4: no empty cell.
- o7 and o9 to o13: bylaw_specs and bigger empty.
- o5 and o8 (not ready, reported in the dry report only): bylaw_specs, above and side empty.
- o6: concepts, bylaw_specs, above and side empty.
- Undo: drop the gate.

3.3 RS-15 in report-schema.mjs (the evidence check)
- For each accepted option, the newest evidence table must exist under the standard.evidence glob. Newest is by header.startedAt, ties broken by the higher -rN suffix. Two tables with equal startedAt and different verdicts are refused.
- A table is stale when header.drawnSha differs from drawnSha(page text, the inlined DEFAULT_SHA_EXCLUDES), or when header.shaExcludes differs from that inlined list.
- A table is red when header.verdict is not exactly "green: open 0".
- An absent lanes folder is read as no evidence. That keeps the mcfront-proof gate copy, which has no docs/reports/lanes, green while accepted is empty.
- RS-15 has failing only, no warnings, so the rendered schema page does not depend on which evidence files exist.
- The dry report is a new read-only mode, report-schema.mjs --dry-report.
- It prints one line per option, all 13: the ready and accepted flags, the RS-13 empty cells, the waiting values, and the RS-15 state.
- The RS-15 states are missing, stale, red, green and stub. Stub is a table with no verdict because the option has no app test page (o5, o6, o8); stub fails for an accepted option.
- It writes nothing. The usage line gains the mode; --write and --check are unchanged.
- drawnSha is inlined, about five lines using node:crypto. Importing it from report-compare.mjs would break the mcfront-proof gate copy, whose COPY list holds report-schema.mjs but not report-compare.mjs.
- A parity test in report-schema.logic.test.ts asserts that both functions give the same value on the committed page text and on a planted text, and that both DEFAULT_SHA_EXCLUDES lists are equal.
- Undo: import from report-compare.mjs and add the path to the mcfront-proof COPY list (that test then joins the Files line). For the mode alone: drop it and read cells from --check.
- RS-14 stays free for task-561. RS-12 is cited by policy-checks.mjs:3 and not used.

3.4 Hiding by ready, in project.ts
- In projectStoredPage, after the per-option loop, each id of ALL_OPTION_IDS (:339) that is not in reportPage.ready and not already hidden is pushed to hidden, in table order. It is also removed from not_evaluated if present, so no id sits in both lists.
- o5, o6 and o8 are not in OPTIONS (pageOptions, scenario options only), so today they are in neither list and have no lineage entry. They get none now.
- Result: hidden becomes the record's own hidden ids followed by o5, o6 and o8. This is a customer-visible removal: the three not yet available cards of RR-0661 Q3 stop showing, and the summary heading reads 4 options where it read 7 (10 where it read 13 with house details).
- project.ts exports pageReadyIds(), the ready list in table order.
- Stored records are not rewritten; the rule applies at every read and compute through projectStoredPage.
- The flag's source: ready is read from report-page.json at module load and always holds a value. RS-13 refuses a malformed list.
- The project.ts :338 comment is rewritten in the dated form, "task-560 (MF-148, dated 2026-12-22; RR-1270 item 4): ...; prior: ...", keeping the prior text.
- Undo: delete the loop and the export.

3.4a Tracked lots favourite, in tracked.ts
- tracked.ts takes a READY set from pageReadyIds().
- favouritePick returns null for a favourite not in ready, so the row falls back to Option 1 by a code rule.
- noLineagePick takes the favourite only when it is also in ready.
- FAVOURITE_OPTIONS, the closed list a heart may save, is unchanged. A stored o5 favourite survives and shows again when o5 joins ready.
- Why not a hidden lineage entry for the three ids instead: that writes lineage rows for ids that were never evaluated, moves record and pin shapes, and leaves noLineagePick still naming them.
- Pin P21 moves (section 5). :439 and :598-599 hold.
- UNVERIFIED: whether the Tracked Lots row's saved-concept field still draws for a non-ready favourite. The lane checks it at the c3 red.
- Undo: drop 3.4a, the pin and the two paths.

3.5 Ad positions and the sponsor per user
- seed-report-v2.mjs:734: `on: i === 0`. Position 1 (kind land_surveyor) is on; positions 2 to 4 stay off (AC 11). The ruled choice (RR-1292) follows the task-569 dated note on the card. Undo: one boolean, then section 4 steps L2 to L9.
- seed-report-v2.mjs:724, the targeting_excludes text. The seed itself calls it knowingly stale for the four positions; it is rewritten in the seed to: "user identity and user-entered facts and income (targeting runs server-side on the lot / scenario context only; FE-22); the four ad positions are declared per signed-in caller, and serving a sponsor to a caller is owed to task-216 (nothing is served yet)".
- The dated note, 2026-12-22, quotes RR-1287 verbatim and keeps verbatim the prior text, user identity (targeting runs server-side on the lot / scenario context only).
- The note states that targeting never uses user-entered facts (FE-22, Spec 135:44).
- The seed's :730-733 comment is rewritten in the prior form, keeping the old wording as prior.
- Nothing else in the presentation changes.
- No key is added to the tree slot object (it is closed; FE-22 lock). The decl entries ad_position_1 to ad_position_4 keep their task-569 source, ad_slot:<slot>, and the POSITION_NOTE. Their names and sources hold none of the words user, identity, target, income or audience, so the FE-22 lock at ad-targeting-keys.logic.test.ts:53-57 passes unchanged (AC 13).
- Per-user value: no stored record carries ad_position_1, and the customer read takes values from the record table, so at runtime the value is absent and no ad section draws. Serving a sponsor is task-216's. Goldens carry a value only through the fixture rename F4 (section 4).
- core.ts slotOf: it reads the placement entry for the slot with an optional chain. It returns null when the entry is missing, or when its on is false for a caller-resolved slot (ad_position_1 to 4).
- An absent on means on only for the three older placements, which carry none.
- The existing red in positionFindings already refuses a position entry with no on, so positions 2 to 4 stay off by default.
- A c4 plant: a missing placement entry draws nothing and does not throw. Undo: one line.
- Page-text keys ad.kind.land_surveyor, ad.kind.architect_designer, ad.kind.developer_contractor and ad.kind.real_estate_agent go in report-v2-seed/page-text.json. Their words are "Land surveyor", "Architect or designer", "Developer or contractor" and "Real estate agent", from RR-1286 item 5 as the card states. They are ruled data, not mock text.
- A new lock in ad-targeting-keys positionFindings: every position_kinds entry has an ad.kind.<kind> key (M4). Drawing the kind is task-566's.
- Undo: delete the keys and the lock.

3.6 The ad sections and the option anchor (core.ts, report-page.json)
- ad_o2 at :2913 is rebound in place to field ad_position_1, keeps brief D1, and gains option "o2".
- Twelve new sections, ad_o1 and ad_o3 to ad_o13, each `{kind:'ad', id, field:'ad_position_1', option:'oN', brief, parts:[]}`.
- Brief D1, except ad_o3, which carries D2 so that every brief in BRIEF_IDS stays placed (P1 check).
- A comment at ad_o3 says it carries D2 only so that every brief stays placed.
- One shared field binds all 13 sections (RR-1287 "per user, not per option"). core.ts has no refusal of a duplicate page ad field: the table pass only calls keys.add.
- ad_reno (:8474, renovation_section) is kept.
- Table order: title, address, summary, o1, lot_size, lot_size_entered, ad_o1, o2, ad_o2, o3, ad_o3, o4, ad_o4, o5, ad_o5, o6, ad_o6, house_details, o7, ad_o7, o9, ad_o9, o10, ad_o10, o11, ad_o11, o12, ad_o12, o13, ad_o13, ad_reno, o8, ad_o8, legal, lot, footer, sheet.
- core.ts table pass, ad branch (:723-733): an ad section's option key, when present, must name an option section id ("RR-PAGE <id>: option <x> is not an option section"). It is validated in the same form as the existing option checks.
- core.ts ordering (:943-968):
- The scenarioOf anchoring (:943, :953, :961) is deleted.
- Ad sections with an option are skipped in the first pass. At option oN's turn, every ad section with option oN is placed, in table order, after oN and after oN's after_option-anchored sections (today's o2, lot_size, ad_o2 order when o1 is hidden).
- They are dropped when oN is hidden or not_evaluated (D-7, unchanged behaviour). An ad section with no option (ad_reno) keeps its table place.
- slotOf keeps its scenario argument for the tree path (report-checks.mjs:139).
- After the rename, the landing sample and the goldens draw one sponsor box per shown option (13 in the sample). This is accepted as illustrative content (RR-0602, RR-0603); no ad count is pinned.
- Undo: remove the one key from the sample values, then L7.
- Owed rows:
- The o3 D2 row (:152-157) is removed (o3 now has ad_o3).
- One row is added: section ad_o2, brief D1. Task cell: "NO TASK (owed: per-user sponsor serving and scenario_card targeting rework)".
- Its why: "the per-scenario ad_scenario_* fields and scenario_card targeting stay until task-216 reworks serving per user (RR-1287); the o3 houseplex key ad_scenario_detached_houseplex stays undeclared (open item 17); the per-user targeting key must be a declared database key (FE-22)".
- The Task cell is NO TASK because TG3 refuses a dead owner and report-schema.logic :352 refuses task-216 in a Task cell. The why cell naming task-216 is the grounder's reading of AC 12.
- The 22 NO TASK count is a swap: one row closed, one opened.
- Undo: move the name into the Task cell only together with task-216's board edit, the :352 edit and PINNED_OWNERS 7.
- The per-scenario fields and the scenario_card placement remain declared (AC 12). ad_scenario_detached_house_flat_or_shallow_roof becomes declared and unbound, as ad_scenario_detached_house_pitched already is at head.
- Layout: no component changes. The existing ad aside (ReportPage.tsx:765-771, ReportBinding) draws each section full width at 375px and tablet alike. An off or empty position draws nothing, never an empty box.
- Undo: restore scenarioOf, delete the 12 sections, and rebind ad_o2.

3.7 report-compare.mjs: recording rulings (needed for M2)
- run() hardcodes header.ruled to [], and parseArgs has no flag for rulings, so a failed pair cannot be ruled today and M2 green is unreachable (the o1 baseline has 34 open).
- Add --ruled <file>. One entry shape: {option, group, count, key?, ruling, why}.
- count is required: the failed rows of that group for that option when ruled.
- key is optional and narrows the match to one pair.
- tableFor takes the entries as an optional last parameter. header.ruled keeps the matched entries with their matched row counts.
- Without the flag, the output is byte-identical: old header.ruled arrays keep open as failed minus ruled.length.
- Before any browser spawn, the run validates:
- the file shape;
- option names (known to OPTIONS);
- group names (known to ELEMENT_MAP);
- an integer count of at least 1;
- no duplicates.
- After measurement, it refuses, and writes nothing, when:
- an entry's matched rows differ from its count ("ruled entry now matches N rows, ruled M");
- an entry matches no row.
- open is the failed rows matched by no entry; verdict is "green: open 0" only at open 0.
- A later regression in a ruled group therefore appears at the next measure as a count mismatch, and that card must re-rule it.
- Every ad group fails by design on all options that have rows (o1 to o4, o7, o9 to o13): the app draws no box because no stored value exists, while the mock draws a Sponsored box. Each is ruled whole to task-566, one entry per option with its count.
- o5, o6 and o8 write stub tables with no rows (page null), so they take no entry. Other failed groups go to the drawing card the grounder names.
- A fixed group has its entry deleted, and run 2 is made without it.
- The :213-220 test ("reads open as failed minus ruled") keeps passing. New cases: a narrowed key, a stale entry, a count drift refused, and an absent flag giving byte-identical output.
- Undo: drop the flag. M2 is then reported as current, not green, under a grounder ruling (E2).

3.8 The option-literal scan (new test)
- It scans non-test files under src/lib, src/components, src/app and mobile/src for quoted literals 'o1' to 'o13' and 'ad_oN', skipping comment lines.
- A baseline keyed by file, with the sorted list of its literals, is kept inside the test. The counts below are the lists' lengths:
- src/lib/report-projection/pictures.ts 2
- src/app/api/parcels/tracked/types.ts 1
- mobile/src/components/surfaces/ReportBinding.tsx 1 (the eight-id list counts as one line)
- mobile/src/lib/trackedLots.ts 1
- A new or swapped literal fails, whether in a new file or a listed one. A stale baseline entry fails.
- task-564 shrinks the list. report-page-capture.ts (tooling) is out of scope.
- This card's own code adds no literal: core.ts reads s.option, and project.ts and tracked.ts read ready from the table.
- Undo: delete the test.

3.9 Dated notes (each quotes RR-1287 verbatim, with no backtick, no OWED marker and no path)
- Spec 135 FE-23 (:45): the note goes at the end of the Status cell, in-cell, so the table stays contiguous for parseRegisterRows. FE-23's lock list stays ad-slot.golden.test.ts.
- Spec 126 section 11a.10: a new "> Dated note 2026-12-22" paragraph after :932.
- It adds: "o5, o6 and o8 stop showing their RR-0661 Q3 placeholders until each is in ready; prior: they showed."
- rules-acc-notes windows end at the next Dated note, and the task-387 notes sit at :814 and :1021, so neither moves.
- 126:1139 is a table row, not ruling text, and is not edited.
- The handbook is regenerated: the fe.23 line goes from "+1 dated note" to "+2 dated notes".
- The system map is re-run and must show no diff: no spec path or Testing Mandate changes.

4. GENERATORS AND CHECKS (ruling item 9 order; numbered lane steps, each with its check)
- L1, F4 fixture key rewrite: rename response_fixture.values.ad_scenario_detached_house_flat_or_shallow_roof to ad_position_1, keeping its position and value.
- Files: the 40 report-page goldens, the 8 props goldens and web_landing.sample.json (response_fixture.values).
- The 8 surfaces/report ad_slot goldens keep the scenario field (tree path).
- Tool: a throwaway node script outside the repo, ~/Buildo-scratch/lanes-20261222/adopt560/f4-rename.mjs. It parses each file and writes JSON.stringify(g, null, 2) + "\n", the capture form.
- Check: git diff --numstat shows 49 files, each "1 1". Anything else is restored before the next step.
- L2: node scripts/surfaces/_schema/seed-report-v2.mjs --write, then --check (exit 0, no stderr).
- L3: node scripts/analysis/report-schema.mjs --write, then --check: "report-schema current", with RS-13 WARN and RS-15 PASS.
- L4: node scripts/analysis/report-fields.mjs --write, then --check (the inventory .json and .md).
- L5: node scripts/surfaces/generate-surface-handbook.mjs --write, then --check (the handbook and surface-rule-map.json; the rule map is expected unchanged by git diff).
- L6: npx tsx scripts/surfaces/report-capture.ts, then --check. This restamps the 72 tree goldens, because FP_FILES includes the decl and the presentation.
- L7: npx tsx scripts/surfaces/report-page-capture.ts twice, then --check. It rebuilds rendered_tree, view and fingerprint, and the landing tree. Its PAGE_FP_FILES include report-page.json.
- The restamp churn is accepted; report-page-capture.ts stays off the Files line.
- L8: the props member, through the existing off-by-default write mode REPORT_PROPS_WRITE=1 in mobile/__tests__/reportScreens.golden.test.ts. This is the named writer of the member the capture carries over (trap 9). Then a normal run of that file.
- L9: report-page-capture --check and report-capture --check again. assertPage and the c4 red "an ad section with option o99 is accepted" show that the closed page schema still passes.
- L10: node scripts/surfaces/surface-validate.mjs --check (its S-gen spawns seed, schema, emit-mobile-theme and emit-mobile-surfaces --check) and node scripts/surfaces/emit-mobile-surfaces.mjs --check.
- L11: node scripts/generate-system-map.mjs, then git diff on 00_system_map.md: expected no change. Also run src/tests/system-map.infra.test.ts. If the map moves, docs/specs/00-architecture/00_system_map.md is on-list by the grounder's ruling.
- L12, last (M2): runs only after the LAST report-page.json edit.
- Run 1: node scripts/analysis/report-compare.mjs run --mock ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v32.html --sha c7bb8211... (full) --set subset --options o1,o2,o3,o4,o5,o6,o7,o8,o9,o10,o11,o12,o13 --card task-560 --out docs/reports/lanes/<launch date>/mcadoptgen.
- The grounder rules each failed group, with counts, written to ruled-560.json in the same folder.
- Run 2 adds --ruled; it writes -r1 tables and never overwrites.
- Then report-schema.mjs --dry-report, with its output saved to dry-report-560.txt in the lane folder, and report-schema --check again.
- Before C7 the dry report is re-run and must show no stale table.
- Ordering trap: the drawn sha covers report-page.json minus standard, ready and accepted. Any later page-table edit makes the evidence stale; L12 is then re-run, and the newest table wins (section 3.3).
- Commits that edit report-page.json (C2 and C4) each re-run L3, L7 and L9 before staging.
- An off-list write by any generator is restored and named in the commit body (B2).

5. TESTS FIRST AND PIN TABLE
Red evidence rule: before any source file of a commit is staged, that commit's new and re-pinned tests run against the unchanged source. Trimmed failing lines (test name and assertion, under 15,000 bytes) are saved, then the green run of the same files. Paths, under ~/Buildo-wt-mcadoptgen/docs/reports/red-evidence/MF-148/:
- c1-ruled-red.txt and c1-ruled-green.txt (the --ruled flag): a matched failed row stays open; an unmatched entry is accepted; a count drift is accepted; a narrowed key matches every pair; an absent flag changes the output.
- c2-rs13-red.txt and c2-rs13-green.txt:
- an accepted o5 with empty cells is not refused;
- an accepted id not in ready is not refused;
- a duplicate in ready is not refused;
- a positions list differing from caller_resolved_slots is not refused.
- c2-rs15-red.txt and c2-rs15-green.txt:
- an accepted o1 with no evidence passes;
- with a stale drawnSha it passes;
- with a different shaExcludes it passes;
- with verdict "open 3" it passes;
- an accepted o5 with a stub table passes;
- equal startedAt with different verdicts passes;
- the drawnSha and exclude-list parity case;
- the --dry-report mode is missing.
- c3-hide-red.txt and c3-hide-green.txt (o5, o6 and o8 absent from hidden; the four-test pins).
- c3-tracked-red.txt and c3-tracked-green.txt (an o5 favourite still sends o5; noLineagePick names o5).
- c4-ads-red.txt and c4-ads-green.txt:
- position 1 on:false still draws ad sections;
- a missing placement entry throws;
- an ad section with option "o99" is accepted;
- ad_o1 is not placed after o1;
- two ad sections on one option are not placed in table order;
- 13 ad sections on one field are refused;
- a not_evaluated o4 keeps ad_o4;
- a kind with no page-text key passes the lock;
- the order pins.
- c5-scan-red.txt and c5-scan-green.txt (a planted 'o3' literal in a fresh file under src/lib passes; a swapped literal in a listed file passes; a stale baseline entry passes).
- The ~ path names the lane worktree; if the lane runs elsewhere, the same repo-relative path applies.

Pins (each moves once, in the commit named; trap 1). Every re-pin keeps the existing comment and appends "task-560 (MF-148, dated 2026-12-22; RR-1270 item 4): prior pin ...".
- P1, C4, report-page.logic SCREEN_ORDER (:78): 25 kinds become 37 (12 ad entries added in table order).
- P2, C4, report-page.logic :429-433: the when-on-ad plant now names the first ad section, ad_o1. The message becomes "RR-PAGE ad_o1: an ad section takes no when".
- P3, C4, report-page.logic :516-529: the order lists gain the ad sections at their options. The null plant at :527 becomes r.values.ad_position_1 = null and expects no ad section at all (the shared field).
- P4, C4, report-page.logic :530-535 (D-7): the not_evaluated lists gain the shown options' ad sections. "not_evaluated o2 has no ad_o2" stays.
- P5, C4, report-page.logic :510-515: re-grep hit (toBe(false) on any ad). It holds unchanged: nulling the shared field ad_position_1 drops every ad section. The lane confirms at the c4 run.
- P6, C4, report-page.logic :563-568: the assertPage plants name ad_position_1, and the parts plant at :568 names ad_o1.
- P7, C4, report-page.logic T11 (:2259): ['o13', 'ad_reno', 'o8'] becomes ['o13', 'ad_o13', 'ad_reno'].
- P8, C4, report-page.logic PINNED_NO_TASK_GAPS (:283-289): 'o3 D2 owed' becomes 'ad_o2 D1 owed', with the comment prior pin 'o3 D2 owed'.
- P9, C4, report-page.logic TG3 dead example (:263-272): a made-up id, task-77776, through a fake card() returning {status:'LATER', dead:true}, also used for the owed[0] plant.
- P10, C4, report-mobile.logic :74-84: the buildPage ids with o1 to o4 hidden become [title, address, summary, o5, lot_size, ad_o5, o6, ad_o6, o7, ad_o7, o9, ad_o9, o10, ad_o10, o11, ad_o11, o12, ad_o12, o13, ad_o13, o8, ad_o8, legal, lot, footer, sheet]. Exact ids are taken from the run.
- P11, C4, mobile/__tests__/reportScreens.golden.test.ts:352: 'ReportBinding: ad section ad_o2 has no ad' becomes ad_o1. :234, :236 and :290 hold.
- P12, C4, ad-targeting-keys GREEN pin: KINDS.map gives [false, k, 1, 'Sponsored'] for positions 2 to 4 and true for position 1. The new kind-key case is added. :176 position_kinds holds.
- P13, C3, customer-report-read :243 and :261 only, as [...RENO6, 'o5', 'o6', 'o8']. :189 stays (RENO6 also feeds the flags and lot facts).
- :875 'toBe("7 options")' becomes '4 options' (13 minus 6 renovation minus 3 not ready).
- P14, C3, report-lot-size-rule :96, :129, both arms of :168 (RENO_IDS or []), :193 and :202: each hidden list is followed by o5, o6, o8. :194 holds, because OPTION_IDS is scenario options only.
- P15, C3, report-roof-pair :135 and :141: the same tail.
- P16, C3, admin-report-preview-live :569 and :628: the same tail. :49, :557 and :561 hold (response keys unchanged).
- P17, C2 then C4, report-schema.logic E-GAP sentence "164 gaps, 142 with a task, 22 NO TASK, 0 task-132 retirements and 49 not a gap, over 213 rows."
- It is expected unchanged in C4 (one NO TASK row removed, one added).
- If the regenerated table differs, re-pin from the table with a prior-pin comment, in C4 only.
- P18, C1, report-compare.logic: :213-220 holds; the new --ruled cases are added.
- P19, C4, report-page.logic :353 PINNED owed by section: o3 8 becomes 7, and ad_o2: 1 appears, with a prior-pin comment. The 38 total and the :354 title hold.
- P20, C3 and C4: the project.ts :338 comment (C3) and the report-page.logic :520 comment (C4) are rewritten as "...; prior: o5 to o8 carry no scenario, so the server never hides them", in the dated form.
- P20b, C4, report-page.logic :632-634: rewritten, because ad_o4 now exists and binds ad_position_1. The nbr.pointer half is kept.
- P21, C3, parcels-tracked.infra :679-682: the Option 5 favourite case becomes the Option 1 fallback, with a prior-pin comment. Reading (the c3 run settles the exact tuple): ['o5', 'o1', null, '2,670 sq ft · 248 m²'].
- P22, C4, report-page.logic :844 KINDS: an ad follows each shown option on v21. Reading (the run settles it): ['title','address','summary','option','lot_size','ad','option','ad','option','ad','option','ad','option','ad','option','ad','option','ad','legal','lot_facts','footer','sheet'].
- Re-grep duty: before the first edit of C4, the lane re-greps report-page.logic, report-mobile.logic, report-compare.logic, ad-targeting-keys, web-landing.logic, web-landing.ui, the four hidden-pin tests and parcels-tracked.infra for:
- any literal list of section ids or kinds;
- any per-section count map;
- any toBe(false) on an ad id;
- any count of ad sections.
Each new hit joins this table in the commit that moves it. The planner's re-grep at ea280099c found the hits above (P5, P6 at :568, P19, P20b, P22).
- Re-grep holds (opened):
- report-page.logic :661 and :669 (headings from patched hidden lists, not projection), :881 and :899 (option ids), :2325 (ad_reno absent);
- customer-report-read :429, :460 and :534, and :874-880 (hiddenProblems over the six renovation ids only);
- admin-report-preview-live :636, :643, :745 and :779;
- parcels-tracked.infra :306-348 and :674-722, except :682;
- web-landing.logic :396 and :406;
- web-landing.ui :708, :794-810 and :724 (no ad id, Sponsored text or ad count anywhere in the file).
- Not moved (opened):
- report-schema.logic :49-52 (no FAIL; RS-13 is WARN, which is not FAIL), :268-275 (seed --check) and the :352 regex (no task-216 in a Task cell);
- report-page.logic :2303-2305. hiddenProblems locks every fixture hidden list to the six renovation ids, so the goldens deliberately show the pre-ready page. That page draws o5, o6 and o8 and repeats one sponsor value seven times in v21, and the admin preview shows that artefact. Real pages come from projectStoredPage and are pinned by P13 to P16;
- customer-report-read :725 (DECLARED_TOP);
- customer-report-compute :339 (not_evaluated only).

6. COMMITS AND TRAILERS (a code commit names its task; each carries Task: task-560 and McFrontend-Task: MF-148; messages name rows in words, never an FE, M or R token)
- C0, records: prereg-MF-148-1.json (rules FE-05, FE-15, FE-18, FE-22, FE-23, FE-34, FE-54; round 289), docs/reports/panels/MF-148.json, and the card through the backlog CLI (plan and notes, including the section 8 note on task-561).
- C1: report-compare.mjs --ruled and the report-compare.logic tests, with c1 evidence.
- C2:
- in report-page.json, the standard block plus ready and accepted;
- in report-schema.mjs, RS-13, RS-15, the inline drawnSha and --dry-report;
- the report-schema.logic tests;
- the regenerated schema page;
- L7 and L9 (page fingerprints);
- c2 evidence.
- C3: the project.ts hiding and pageReadyIds, tracked.ts (3.4a), P13 to P16, P20 (project.ts) and P21, with c3 evidence.
- C4:
- core.ts (anchor, on, scenario branch deleted);
- report-page.json (13 ad sections, owed rows);
- the seed (on, targeting_excludes and its note);
- page-text kinds;
- L1 to L10 outputs (decl, presentation, inventory, goldens, props, landing sample);
- P1 to P12, P17, P19, P20 (report-page.logic), P20b and P22;
- c4 evidence.
- C5: the option-literal scan test and c5 evidence.
- C6: the Spec 135 FE-23 note, the Spec 126 note, the handbook regenerated (L5), and L11.
- C7, records: the lane-folder evidence (L12 tables, ruled-560.json, dry-report-560.txt) and the M5 result line. Written once, last; a re-run takes the next -rN.
- The size is measured after every commit (section 11). An id row, its test and its red evidence land in one commit (B4).

7. DATABASE
No migration, table, column, index or policy. Stored report records keep their hidden lists, and stored favourites are untouched; ready applies at read and compute. No dev apply and no operator GO.

8. LEFT TO OTHER CARDS
- task-561 (ADOPT.GEN-2): RS-14 and the manifest keyed on the 12 names. Note, written at C0, exact text: "From task-560 (MF-148): the standard's rule 7 reads 'An option shows only when its switch-on card adds it to the accepted list'. task-560 built ready as the display switch and accepted as the gate of RS-13 and RS-15 (accepted empty hides every option, which RR-1262 does not ask). Proposed wording for the standard's owner: '7. An option shows only when it is in the ready list; its switch-on card proves it and adds it to accepted (RS-13, RS-15); the laneway option (o6) has no switch-on card and stays outside ready (RR-1262, RR-1270 item 4).' Also: the table-to-key map is in standard.$comment; RS-15 states are missing, stale, red, green, stub; o5, o6, o8 are stub until they have an app test page."
- task-564: moves the option lists to data and shrinks the scan baseline.
- task-566: draws positions 1 to 4 (as table rows ad_oN_pK, with no core.ts change) and the kind words, and owns every failed ad pair ruled in M2, with row counts.
- task-567 and task-565 own failed concepts and frame pairs; other groups go to the drawing card the grounder names.
- task-216: rescoped after this card folds. It loses its dead label, edits report-schema.logic :352 to drop 216 from the regex, moves PINNED_OWNERS to 7, and puts task-216 in the ad_o2 owed row's Task cell.
- task-278 to task-284: the switch-on cards. Each fills its option's empty cells (section 3.2) and adds the option to accepted under RS-13 and RS-15.
- Each accepted edit restamps the page goldens and the landing sample sha lines. The churn is accepted; the undo is in the grounder ruling.
- Owed on task-278, exact text: "From task-560: the mcfront-proof gate copy has no docs/reports/lanes (src/tests/surfaces/mcfront-proof.infra.test.ts:50). The card that first adds an id to accepted adds the lanes evidence path to that copy list. Each accepted edit restamps page goldens and the landing sample sha lines."
- Overlap:
- task-562 edits 126:79, 135:70 (FE-48) and the handbook. This card's rows are 135:45, in-cell, and 126 after :932; neither shifts the other's line.
- task-546 regenerates the field inventory.
- Whichever card folds second re-reads Spec 135, 126 and 136 on the post-fold tree, regenerates the handbook (L5) and the inventory (L4) with --write, re-runs handbook-rule-map and register-locks-resolve, and never hand-merges a generated file.

9. READERS (traced by reading at 506a1a4f5 and re-run at ea280099c; plan-readers lists 72 importers and 73 tests)
.husky/pre-commit-checks.sh: not changed, it names report-schema.mjs to run --check; the CLI modes --write and --check keep their form
scripts/analysis/gates/rule-map.mjs: not changed, it reads handbook rule lines; L5 regenerates the handbook and only the fe.23 note count moves
scripts/analysis/mcbylaws/mcbylaws-queue-check.mjs: not changed, it reads register rows by id; the FE-23 note is in-cell and adds no row
scripts/surfaces/emit-mobile-surfaces.mjs: not changed, it reads presentation page settings only; position on and targeting text are not read
scripts/surfaces/generate-surface-handbook.mjs: not changed, the generator is run by L5 and counts dated notes per row as it already does
scripts/surfaces/house-details-golden-capture.ts: not changed, it captures the house details surface; this card leaves that section untouched
scripts/surfaces/report-capture.ts: not changed, it is run at L6 and restamps fingerprints; its code reads no ad order or ready list
scripts/surfaces/report-page-capture.ts: not changed, it is run at L7; AD_FIELDS is derived from the table so the rebind needs no code edit
scripts/violations/generate-surface-registry.mjs: not changed, it reads Spec 126 headings; the new paragraph adds no heading or registry row
src/app/admin/placements-preview/page.tsx: not changed, it renders placements through core; the slot on read keeps slotOf's signature
src/app/admin/report-preview/goldens.ts: not changed, it imports named report-page goldens; the files are regenerated in place, same names
src/app/admin/report-preview/page.tsx: not changed, it calls buildPage on goldens; the new ad sections draw through the existing ad case
src/app/api/parcels/tracked/route.ts: not changed, it validates a saved favourite against FAVOURITE_OPTIONS, which stays the closed list unchanged
src/components/report/ReportPage.tsx: not changed, its ad case renders any ad section with a value; thirteen ids need no new branch
src/components/report/ReportView.tsx: not changed, it reads presentation labels for the tree view; on and targeting text are not displayed
src/components/surfaces/web/LandingSampleAnimation.tsx: not changed, it plays the landing sample tree regenerated at L7 by its section kinds
src/components/surfaces/web/sampleScene.ts: not changed, it builds the landing scene from option sections; ad sections are not scene input
src/components/surfaces/web/StaticBinding.tsx: not changed, it binds static web surfaces to presentation texts; no text it reads changes
src/lib/admin/report-preview-live/stored-page.ts: not changed, it counts response.hidden for display; the longer list needs no code change
src/lib/parcels/consumer-lookup.ts: not changed, it imports projection types and helpers whose signatures this card keeps exactly
src/lib/parcels/lookup-flow.ts: not changed, it calls core page builders by signature; the ad anchor lives inside buildPage only
src/lib/parcels/lot-size-entry.ts: not changed, it reads the lot size entry texts from the presentation; those keys are untouched
src/lib/parcels/lot-view-rule.ts: not changed, it reads lot view parts by section id; the new top-level keys and ad sections are ignored
src/lib/parcels/report-compute.ts: not changed, it calls projectStoredPage; its response now carries the ready tail in hidden by design
src/lib/parcels/report-page.ts: not changed, it sends the page response and mobile view built by core; no shape or key changes
src/lib/parcels/report-record.ts: not changed, it imports RECORD_FIELDS and the record shape sha; neither depends on hidden or ads
src/lib/parcels/tracked.ts: changed (3.4a). favouritePick returns null for a favourite not in ready and noLineagePick refuses it, so the row falls back to Option 1; FAVOURITE_OPTIONS is unchanged.
src/lib/parcels/what-we-checked.ts: not changed, it imports projection helpers for the checked list; no option visibility is read there
src/lib/placements/contract.ts: not changed, it reads placement keys and disclosures; on is not read there and the preview refusal stays
src/lib/placements/preview.ts: not changed, it previews slots through core with fixtures; caller-resolved slots stay refused as task-569 built
src/lib/report-projection/pictures.ts: not changed, its two option literals are in the scan baseline; picture choice reads no ad or ready
src/lib/report-projection/read-stored.ts: not changed, it calls projectStoredPage and passes the response through; hidden grows by design
src/lib/surfaces/maxbld-account.ts: not changed, it imports countTrackedLots only; the count of tracked lots does not read ready or favourites
src/lib/surfaces/maxbld-landing.ts: not changed, it loads the landing sample regenerated at L7; the sample keeps its keys except the F4 rename
src/lib/surfaces/report/data.ts: not changed, it loads decl, presentation and page JSON as data; new top-level page keys pass through unread
src/tests/customer-report-compute.logic.test.ts: not changed, its :339 pins not_evaluated only; the ready tail goes to hidden, not not_evaluated
src/tests/db/coa-neighbours.db.test.ts: not changed, it reads neighbour values from the projection; hidden and ads are not asserted
src/tests/db/user-tracked-lots.db.test.ts: not changed, it saves and reads favourites o2 and null through setFavourite, which this card leaves as is
src/tests/factories.ts: not changed, it builds stored rows typed by projection exports; no factory output names hidden or an ad field
src/tests/format.logic.test.ts: not changed, it tests projection formatters; the formatters and their inputs are untouched by this card
src/tests/parcels-lookup-page.logic.test.ts: not changed, it renders lookup pages through core; it asserts no ad id, order or hidden list
src/tests/parcels-tracked.infra.test.ts: changed: P21; :439 and :598-599 hold
src/tests/placements-preview.logic.test.ts: not changed, it pins preview texts and the caller-resolved refusal; on is not read by preview
src/tests/property/report-card-format.property.test.ts: not changed, it fuzzes card formatters in the projection; hidden is not in its property
src/tests/property/report-compare.property.test.ts: not changed, it fuzzes judge and tableFor without ruled; the flag is optional and inert
src/tests/property/report-length.property.test.ts: not changed, it fuzzes length formatting through the projection; no option list involved
src/tests/property/report-most-space.property.test.ts: not changed, it fuzzes the most space pick over shown options with scenarios only
src/tests/property/report-neighbours.property.test.ts: not changed, it fuzzes neighbour cards; no option visibility or ad is asserted
src/tests/property/report-sqft-rounding.property.test.ts: not changed, it fuzzes square foot rounding; the formatter is untouched here
src/tests/report-checked-producer.logic.test.ts: not changed, it builds the checked list with core; it asserts no ad section or order
src/tests/report-house-details-flags.logic.test.ts: not changed, it pins house details flags from the projection; hidden is not asserted
src/tests/report-most-space.logic.test.ts: not changed, it reads the most space option among scenario options; o5, o6, o8 were never candidates
src/tests/report-pictures.logic.test.ts: not changed, it pins picture facts per scenario option; the ready loop adds no picture entry
src/tests/report-projection-settings.logic.test.ts: not changed, it pins projection settings constants; none is added or moved here
src/tests/report-record.infra.test.ts: not changed, it checks the record shape sha and columns; the record shape is not touched
src/tests/report-record.logic.test.ts: not changed, it pins record field types; no stored field is added for ad positions by design
src/tests/surfaces/ad-slot.golden.test.ts: not changed, it runs the tree ad slot goldens, which keep the scenario field; slotOf keeps scenario
src/tests/surfaces/engine-inputs-bind.logic.test.ts: not changed, it pins engine input bindings in the projection; ads are not engine inputs
src/tests/surfaces/mcadopt-cards.logic.test.ts: not changed, it reads the card text only; the Description phrases it pins are not edited
src/tests/surfaces/mcfront-proof.infra.test.ts: not changed, report-schema.mjs imports nothing new (drawnSha inlined) and RS-15 reads an absent lanes folder as empty
src/tests/surfaces/new-row-zero-code.golden.test.ts: not changed, it adds a decl row in a copy and renders; the ad anchor is not exercised
src/tests/surfaces/parity.golden.test.ts: not changed, it compares targets of the same tree goldens restamped at L6; parity holds by build
src/tests/surfaces/report-bylaw-results-source.logic.test.ts: not changed, it binds bylaw results through the projection; no gate it calls moves
src/tests/surfaces/report-checked.logic.test.ts: not changed, its :364 name scan covers page-text; the four kind words hold no retired name
src/tests/surfaces/report-favourite.logic.test.ts: not changed, its USER_KEY scan reads report-page.json text; no new key or value matches it
src/tests/surfaces/report-footer-date.logic.test.ts: not changed, it reads the footer date binding; RS gates it loads add none it asserts
src/tests/surfaces/report-gallery.logic.test.ts: not changed, it builds gallery sections with core by option; the ad order is not asserted
src/tests/surfaces/report-honest-k2b.logic.test.ts: not changed, it reads option values by id from the projection; hidden is not pinned
src/tests/surfaces/report-image-select.logic.test.ts: not changed, it calls loadInputs; the new evidence read tolerates an absent folder
src/tests/surfaces/report-neighbourhood-source.logic.test.ts: not changed, it imports report-schema and binds the neighbourhood text only
src/tests/surfaces/report-neighbours-source.logic.test.ts: not changed, it runs report-schema gates by id; RS-13 and RS-15 are new ids it ignores
src/tests/surfaces/report-page.ui.test.tsx: not changed, its first aside is not inside an option and the ad markup is unchanged by this card
src/tests/surfaces/report-projects-part.logic.test.ts: not changed, it reads v21 response values; the F4 rename touches only the ad key
src/tests/surfaces/report-render.logic.test.ts: not changed, it renders tree goldens with core; tree ad slots keep their scenario path
src/tests/surfaces/report-sheet-a11y.ui.test.tsx: not changed, it renders the options sheet; sheet items come from option sections only
src/tests/surfaces/report-shell-fields.logic.test.ts: not changed, it reads v21 response_fixture values by shell keys; the ad key is not one
src/tests/surfaces/report-view.ui.test.tsx: not changed, it renders tree goldens; the restamp moves fingerprints, not the rendered nodes
src/tests/surfaces/site-footer-route.ui.test.tsx: not changed, it renders the footer through core; the footer section is untouched
src/tests/surfaces/site-footer.ui.test.tsx: not changed, it renders the footer node; no ad, option order or hidden list is read
src/tests/surfaces/web-landing.logic.test.ts: not changed, :678 counts 13 option sections in the sample; ads do not count as options
src/tests/surfaces/web-landing.ui.test.tsx: not changed, it reads the landing sample; the lane reads :700-815 at the first run and names any ad pin it finds (planner re-grep at ea280099c: no ad id, Sponsored text or ad count in the file)
tests/e2e/report-compare.measure.ts: not changed, it measures pairs from the plan file; rulings apply after measurement in tableFor
src/tests/admin-placements-seed.logic.test.ts: not changed, it pins the placements seed rows of migration 350; no migration is added here
src/tests/backlog/backlog-brief.logic.test.ts: not changed, it names the mobile golden test as a fixture string for the brief tool only
src/tests/backlog/backlog-fold.logic.test.ts: not changed, it stubs report-schema.mjs as a writer; the CLI write mode keeps its form
src/tests/backlog/check-lane-close.logic.test.ts: not changed, it names report paths as close fixtures; no path it names is renamed
src/tests/backlog/check-task-files.logic.test.ts: not changed, it pins the docs/reports/lanes allowance that the evidence home relies on
src/tests/backlog/plan-readers.logic.test.ts: not changed, it names the mobile golden test as a string fixture of the readers tool
src/tests/backlog/rule-lists-table.logic.test.ts: not changed, :158 and :563-570 pin the exempt and light lists; core.ts already refused light
src/tests/db/admin-placements.db.test.ts: not changed, it reads placement rows in the database; no placement row is written here
src/tests/hooks-composition.infra.test.ts: not changed, :349 names the schema gate step; the hook step and its command do not change
src/tests/mcbylaws-frontend.logic.test.ts: not changed, it reads register rows by id and status; FE-23 stays RULED with the same lock
src/tests/mcbylaws-gate.logic.test.ts: not changed, it drives the gate with its own fixture driver; no report file it copies is renamed
src/tests/mctest/sweep.logic.test.ts: not changed, it sweeps test files for headers; the new scan test carries its SPEC LINK header
src/tests/media-contract.logic.test.ts: not changed, :37 and :185 read option ids by kind; the option count stays thirteen
src/tests/non-null-assertion-comment.logic.test.ts: not changed, it scans for unexplained non-null assertions; new code adds none
src/tests/parcel-cost-scenario.logic.test.ts: not changed, :405 reads options by id; no option section is added or removed
src/tests/parcel-lot-view.logic.test.ts: not changed, :27 reads the drawing block of the table; drawing is not edited here
src/tests/placements-serving-tripwire.logic.test.ts: not changed, nothing serves an offer yet and this card adds no serving path
src/tests/report-page-expiry-floor.logic.test.ts: not changed, the F4 rename leaves expires_at as is, so every golden stays above the floor
src/tests/spec-notes-1b.logic.test.ts: not changed, it checks the task-376 marker only; the new notes carry no such marker
src/tests/steps/compute_maxbld_scenarios/increment5-fitted-family.logic.test.ts: not changed, :24 reads options by id; the ids stay
src/tests/surfaces/build-animation-content.logic.test.ts: not changed, it reads build animation texts in the presentation; none moves
src/tests/surfaces/contract-binding.logic.test.ts: not changed, :151 pins FE-32 RULED with its lock; the FE-23 note adds no lock path
src/tests/surfaces/handbook-rule-map.logic.test.ts: not changed, its :303-306 RULED pattern allows the dated note suffix; L5 keeps --check
src/tests/surfaces/mcfrontend-status.infra.test.ts: not changed, it reads register statuses; no row changes status on this card
src/tests/surfaces/register-locks-resolve.infra.test.ts: not changed, the notes hold no backticked path, so every lock still resolves
src/tests/surfaces/render-smoke.logic.test.ts: not changed, :78 counts 17 admin states and :161 pins FE-33; neither moves here
src/tests/surfaces/report-binding.logic.test.ts: not changed, its SEED_SIDE list names report-schema.mjs as a seed input; no path renamed
src/tests/surfaces/report-generator-fields.logic.test.ts: not changed, :234 runs report-schema --check, which stays green with RS-13 WARN
src/tests/surfaces/report-golden-parity.logic.test.ts: not changed, it compares the decl to tree goldens restamped at L6 by build
src/tests/surfaces/report-honest-k2.logic.test.ts: not changed, its options() reads option sections by id; ad sections are not options
src/tests/surfaces/report-honest.logic.test.ts: not changed, :30 pins 72 tree goldens; this card adds no golden state, only restamps
src/tests/surfaces/report-no-maths.logic.test.ts: not changed, it walks core and components for arithmetic; the anchor adds no maths
src/tests/surfaces/rules-acc-notes.logic.test.ts: not changed, its windows end at the next Dated note; the 126 note follows :932, after them
src/tests/surfaces/screen-fixture.ts: not changed, it reads the Spec 126 path as a static identity value; the path does not move
src/tests/surfaces/spec-paths.infra.test.ts: not changed, :13-14 map Spec 135 and 136 to their paths; neither path moves
src/tests/surfaces/surface-goldens.ts: not changed, it maps surfaces to golden tests by name; no surface or test is renamed here
src/tests/surfaces/surface-validate.infra.test.ts: not changed, it stubs report-schema.mjs in a temp tree; the CLI path is the same
src/tests/surfaces/surface-validate.logic.test.ts: not changed, pin row :33 counts descriptor strings; L10 confirms S-sbind is unmoved
src/tests/surfaces/user-input-provenance.logic.test.ts: not changed, :89-107 read decl states and lot_size_entered parts; both untouched
mobile/__tests__/reportChecked.behaviour.test.tsx: not changed, it pins checked rows from props goldens; :482 and :512 count cover cells
mobile/__tests__/reportPage.behaviour.test.tsx: not changed, :84-102 find report-ad_o2 by unique id and keep their D-7 and no-ad results
mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx: not changed, it mounts the screen gate; ad sections are not gate input
mobile/__tests__/reportScreen.mount.behaviour.test.tsx: not changed, it mounts the report from props goldens without ad assertions
mobile/__tests__/useParcelLookup.test.ts: not changed, it drives the lookup hook with stubs; no page response key it reads changes
src/tests/fixtures/surfaces/admin_advertiser_entry/: not changed, its goldens fingerprint their own contract and content files, none of this card's files
src/tests/fixtures/surfaces/admin_lot_size_revert/: not changed, its goldens fingerprint their own contract and content files, none of this card's files
src/tests/fixtures/surfaces/admin_media_delete/: not changed, its goldens fingerprint their own contract and content files, none of this card's files
src/tests/fixtures/surfaces/admin_media_upload/: not changed, its goldens fingerprint their own contract and content files, none of this card's files
src/tests/fixtures/surfaces/admin_media/: not changed, its goldens fingerprint their own contract and content files, none of this card's files
src/tests/fixtures/surfaces/admin_offers/: not changed, its goldens list placement keys, not on; fingerprints name only its own files
src/tests/fixtures/surfaces/admin_placements/: not changed, its goldens list placement keys, not on; fingerprints name only its own files
src/tests/fixtures/surfaces/mobile_parcel_account/: not changed, its goldens fingerprint their own content files, none of this card's files
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/: not changed, its goldens fingerprint their own content files only
src/tests/fixtures/surfaces/mobile_parcel_opening/: not changed, its goldens fingerprint their own content files, none of this card's files
src/tests/fixtures/surfaces/mobile_parcel_search/: not changed, its goldens fingerprint their own content files, none of this card's files
src/tests/fixtures/surfaces/mobile_parcel_semi_question/: not changed, its goldens fingerprint their own content files only, not report ones
src/tests/fixtures/surfaces/mobile_parcel_wall/: not changed, its goldens fingerprint their own content files, none of this card's files
src/tests/fixtures/surfaces/mobile_tracked_lots/: not changed, its goldens fingerprint their own content files, none of this card's files
src/tests/fixtures/surfaces/report_house_details_entry/: not changed, its goldens fingerprint the house details contract, which is untouched
src/tests/fixtures/surfaces/report_lot_size_entry_area/: not changed, its goldens fingerprint the lot size entry contract, which is untouched
src/tests/fixtures/surfaces/report_lot_size_entry/: not changed, its goldens fingerprint the lot size entry contract, which is untouched
src/tests/fixtures/surfaces/web_account_delete/: not changed, its goldens fingerprint their own content files, none of this card's files
src/tests/fixtures/surfaces/web_account/: not changed, its goldens fingerprint their own content files, none of this card's files
src/tests/fixtures/surfaces/web_checkout_cancel/: not changed, its goldens fingerprint their own content files, none of this card's files
src/tests/fixtures/surfaces/web_checkout_success/: not changed, its goldens fingerprint their own content files, none of this card's files
src/tests/fixtures/surfaces/web_help/: not changed, its goldens fingerprint their own content files, none of this card's files
src/tests/fixtures/surfaces/web_landing/: not changed, its goldens hold no ad key and fingerprint the landing content, not the sample
src/tests/fixtures/surfaces/web_maxbld_error/: not changed, its goldens fingerprint their own content files, none of this card's files
src/tests/fixtures/surfaces/web_plans/: not changed, its goldens fingerprint their own content files, none of this card's files
src/tests/fixtures/surfaces/web_privacy/: not changed, its goldens fingerprint their own content files, none of this card's files
src/tests/fixtures/surfaces/web_terms/: not changed, its goldens fingerprint their own content files, none of this card's files
mobile/__tests__/fixtures/surfaces/: not changed, emit-mobile-surfaces copies eight non-report surfaces there; no report golden is copied
mobile/__tests__/fixtures/account.situations.json: not changed, account situations for phone tests; no report page key or ad id inside
mobile/__tests__/fixtures/parcelSearch.situations.json: not changed, search situations for phone tests; no report page key or ad id inside
mobile/__tests__/fixtures/wall.situations.json: not changed, paywall situations for phone tests; no report page key or ad id inside
src/tests/fixtures/layer3/: not changed, layer3 bylaw fixtures are read by tests that also read report files; none holds a page key
src/tests/fixtures/cost/: not changed, cost fixtures feed cost tests; no option visibility, ad field or page-table key is in them
src/tests/fixtures/mcbylaws-gate/gate-driver.mjs: not changed, the gate driver copies its own fixture set; it names no ad or ready key

10. SEAT QUESTIONS
The seats get section 3 of the standard unchanged, the mock path and sha, the field table, this plan with every later card, and the card (C3). The answers go on record as finding lines, ruled by the grounder before any fold (M6).
- Integration: is every reader in section 9 right? Are core.ts ordering, the slotOf on read and the project.ts ready loop consistent with task-561 and task-566?
- Reality check, with the instruments report-schema.mjs and the page table: does --dry-report match section 3.2 for every option? Does stored data leave ad_position_1 absent for every lot?
- Regression: fence archaeology on the deleted scenarioOf anchoring (core.ts :943-968) and on the new project.ts and tracked.ts ready rules. Sonnet with tools; its Seat line is in GROUNDER-PLAN.md.

11. SIZE BY GROUP (review diff bytes; fixtures and generated outputs counted as registered)
- Sources: about 39k, high 59k (report-schema 9k, report-compare 4k, core 6k, project 3k, seed 5k, presentation 3k, decl 3.5k, page-text 1.2k, page.json 10k).
- Tests: about 64k, high 100k (A4 54k/86k, plus report-compare 5k, the mobile golden 1k and the parity test 3k).
- Specs: about 17k, high 22k.
- docs/reference: about 6.5k, high 10.5k.
- Landing sample: about 11k, high 15k.
- Records: about 36k, high 48.5k.
- Total expected about 201k, high about 298k, stop 310k (registered 257k/310k).
- Adds from the grounder rulings: tracked fix 6.6k/10k, pins 4k/6k, --ruled 5.5k/9k, RS-15 states and columns 5k/8.5k, others 6k/9.5k.
- Goldens are exempt and count nothing.
- The lane measures after every commit and decides with a grounder (E2) at 280k, before C5. Past 310k it stops adding. No split (RR-1238); a raise is the operator's.

12. M1 TO M7
- M1: this plan's trap 15 line and section 13.
- M2: applies. L12 regenerates the subset evidence at the current drawn sha after the last page edit. Failed ad pairs are ruled to task-566, and other groups to their drawing cards, through --ruled.
- Every ad group fails by design on o1 to o4, o7 and o9 to o13 and is ruled whole to task-566, with row counts, in ruled-560.json.
- Result line: verdict per option.
- M3: report-schema --check is green at the first step and at close.
- RS-13 is strict (FAIL) for accepted options and WARN for ready options. accepted is empty on this card, so no option fails now, and the strict path is proven by the c2 planted reds. This is the grounder's reading of the standard's M3 and of AC 3: making ready options with empty cells FAIL would turn --check red for o7 and o9 to o13, against green.
- --dry-report covers all 13 options, o5, o6 and o8 included, and is saved in the lane folder.
- M4: the kinds' words are page-text keys with a lock; the position fields come from the ad contract; no binding holds a literal.
- M5: lines added and removed are reported for mobile/src (0), src/lib (core.ts, project.ts, tracked.ts) and src/components (0).
- The counts come from git diff --numstat on the three trees and are written in the C7 result line.
- Deleted: the scenarioOf anchoring.
- Reused: the drawnSha logic (inlined, with parity), slotOf, the existing ad case and the capture tools.
- Kept: the per-scenario fields, and slotOf scenario for the tree path.
- Added: the option-literal scan.
- M6: section 10.
- M7: the diff holds schema data, page-text keys, tests and records only; no mock file, mock text or trial data.

13. STANDARD PART BY PART (result line at close for each)
- Rules 1 and 2: M2 as above. Text sizes are measured by the subset.
- Rule 3: one block in report-page.json, no second structure.
- Rule 4: section 12 M5.
- Rules 5 and 6: no maths added; an empty ad draws nothing (disclosures unchanged).
- Rule 7: ready hides o5, o6 and o8 as a visible removal (3.4); o6 stays hidden; the wording note is on task-561 (section 8).
- Rules 8 and 9: not applicable, no concept or fit change (RR-1295 reading in section 1).
- Rule 10: on is data.
- Rule 11: nothing cut.
- Rule 12: RR-1287 quoted in three dated notes.

14. CHECKLIST A TO F (copied into NEXT.md and ticked in order, E1)
- A1: sized. A2: readers gathered (A2 file; plan-readers re-run at ea280099c). A3: MF-148 confirmed free. A4: scope ruled (items 1 to 12). A5: section 7.6 texts unchanged since the brief.
- B1: section 9. B2: section 4. B3: section 2. B4: section 6. B5: section 11. B6: not applicable. B7: tail blocks. B8: no queue or card line cited. B9: section 0.
- C1 to C6: lens measured; plan-readers, then the dry run; seats; grounder rulings; one fold; post step re-run.
- D1 to D5: queue row, card notes before the fold check, re-issue, name scan, launch.
- E1 to E6: wide related run at the first edit; E2 rulings; station before the review; the reviewer brief; close and fold by the tool; no board write after the push line.
- F1: counts from files; unverified items marked.

15. UNVERIFIED (first step, who runs it)
- That the 13 ad sections on one field pass assertPage and build the section 3.6 order: lane, C4 red then green.
- That the gaps sentence stays 164/142/22/213: lane, L3 in C4; re-pin per P17 if not.
- That the RS-13 dry report matches section 3.2: lane, --dry-report after C4 and at C7; reality seat.
- That surface-rule-map.json, the system map and S-sbind do not move: lane, L5, L11 and L10.
- That the M2 subset run is green after rulings: lane runs L12; the grounder rules each failed group with counts.
- That the exact P10, P13 to P16, P21 and P22 lists match the run: lane, C3 and C4 reds.
- That an unbound declared ad field is accepted by every RS gate: lane, L3 (pitched is already unbound at head).
- That the Tracked Lots saved concept still draws for a non-ready favourite: lane, c3 red.

Failure-path block:
null: applies, sections 3.5 and 3.6 (a null or absent ad_position_1 draws no ad section, P5; a missing placement entry draws nothing) and 3.3 (a missing evidence file reads as missing)
link expired: not applicable, no signed link or expiring URL is read or written by the gates, the anchor or the projection
request fails: applies, sections 3.7 and 4 L12 (report-compare refuses and writes nothing when the measure run fails or a ruled count drifts; RS-15 then reads missing evidence)
row absent: applies, section 3.5 (no stored record carries ad_position_1, so the section drops), 3.4 (an option with no rows still hides by ready) and 3.4a (a non-ready favourite falls back to Option 1)
user not entitled: not applicable, entitlement is decided before the report read and this card changes no access gate or route
Reduce Motion: not applicable, no motion or animation is added; ad sections are static blocks drawn by the existing components
read error: applies, sections 3.3 (a broken page table or an unparsable evidence table is the named ReportSchemaError, exit 2; equal-time tables with different verdicts are refused) and 5 (planted)

Database: adds no table, no column and no migration; stored report records are not rewritten and the ready list applies at read

Ids claimed: MF-148

Known traps: Spec 137 §7.6 sha256:a3e9643dc17f
1: applies, section 5 (each pin moves once in the commit named; P17 moves only in C4 if at all)
2: applies, sections 2 and 4 (every generated output with its generator, flags, order and check)
3: applies, section 6 (messages name rows in words, no M-n, LC-n, R-XX, INV-n, BOOT-1 or FE-n token)
4: applies, the plan heading (cites read at 506a1a4f5, re-grep at ea280099c) and section 8 (task-562 and task-546 overlap re-read step)
5: applies, section 4 L1 and L7 (three page-table keys and the ad rebind: every response fixture, page golden and the landing sample)
6: not applicable, no new file falls under a chk3 component glob; the only new files are a test and records
7: applies, section 5 (pin table found by grep, the re-grep duty and its hits) and section 9 (every reader opened, with reasons)
8: applies, section 3.4 (ready is read from report-page.json at load, always set) and 3.5 (on from the presentation; ad_position_1 never stored)
9: applies, section 4 L6 to L8 (tree goldens by report-capture, page goldens and sample by report-page-capture, props by REPORT_PROPS_WRITE=1)
10: applies, section 2 (the Files list is written once, in the Description)
11: applies, section 4 L12 and section 6 C7 (evidence written once, last; a re-run takes the next -rN)
12: applies, section 3.6 (no component change; the existing ad block draws full width at 375px and tablet)
13: applies, section 3.5 (the kind words name RR-1286 item 5 as their source; an absent sponsor draws nothing, never a placeholder)
14: applies, section 8 (what task-561, 564, 566, 216 and 278 to 284 carry)
15: applies, sections 12, 13 and 14 (the standard applied whole: the mock, the seat questions, checklist A to F, M1 to M7)

Plan review round 1: 69 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-560/GROUNDER-PLAN.md; triage docs/reports/reviews/task-560/TRIAGE-PLAN.md
plan-compliance-agents-s5-1to3#4 MED folded RS-13 is strict (FAI
plan-compliance-agents-s7-s11#3 MED folded A note is owed, with
plan-compliance-inc-1#1 MED folded At C2 no ad section
plan-compliance-mobile-90#1 MED folded The standard file an
plan-compliance-mobile-90#2 MED folded accepted is empty on
plan-compliance-ms-1#1 MED folded making ready options
plan-compliance-ms-1#2 MED folded C0 writes the note t
plan-compliance-plan-protocol#1 MED folded --dry-report covers
plan-compliance-surface-136#1 MED folded On this card ready i
plan-error-paths#1 MED folded count is required: t
plan-error-paths#3 MED folded core.ts slotOf: it r
plan-error-paths#4 MED folded or when header.shaEx
plan-ux#1 HIGH folded The reading that rea
plan-ux#2 MED folded the four ad position
plan-ux#3 MED folded favouritePick return
integration#1 HIGH folded P19, C4, report-page
integration#2 MED folded One entry shape: {op
integration#3 MED folded the confidence word,
integration#4 MED folded Position K, for K fr
integration#5 MED folded This is accepted as
reality-check#1 MED folded This is a customer-v
reality-check#2 MED folded src/lib/parcels/trac
reality-check#3 MED folded hiddenProblems locks
reality-check#4 MED folded The dry report print
reality-check#5 MED folded Total expected about
reality-check#6 MED folded Every ad group fails
regression#1 MED folded noLineagePick takes
regression#2 MED folded o5 is named by neith
regression#3 MED folded an entry's matched r
regression#4 MED folded keeps verbatim the p
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-22 (task-569, ADOPT.STORED): item 3's 'Today's slot is position 1' is read as: ad_position_1 is a new per-user slot that takes today's slot's place (the ad_o2 rebound of AC 12); task-569 seeds all four positions with on false and kind; turning position 1 on, with its kind, is this card's edit in the same seed block; positions 2 to 4 stay off. 'Kinds are a closed list in data' is read as declared by task-569 (position_kinds) and used by this card; caller_resolved_slots, the four slots, the four placements entries and migration 350 are task-569's and are not re-declared here (RR-1286 item 5, RR-1287). Undo: three new keys instead of four, one tuple. The preview refusal for the four positions stays until a later card adds the four position fields to the ad_present fixture. From the plan grounder's ruling on task-569 (integration#1, integration#6).

2026-12-22 taken on the board at lane launch (lane mcadoptgen, worktree /Users/brettpreston_macmini/Buildo-wt-mcadoptgen, branch wf2/mcadoptgen), RR-0240

2026-12-22 commit 0 (lane mcadoptgen): prereg-MF-148-1.json (round 289; totals copied by script from prereg-MF-157-1.json, round 298, the newest prereg on this tip; rules FE-05, FE-15, FE-18, FE-22, FE-23, FE-34, FE-54 each read RULED by cite-parse isRuled at the parent), docs/reports/panels/MF-148.json and the launch review context context-r2.md. The section 8 note on task-561 and the owed note on task-278 already landed on the board at 366b359cf (by the card tool), so C0 does not write them again. RR-1301 (operator, verbatim: Garden Suite + House is hidden until turned on) answers the plan's pending o5 wording: o5 stays outside ready as built.

C1 (report-compare --ruled, plan 3.7): red by a commit attempt with the test and card only, then the code.

C2 (standard, ready, accepted, RS-13, RS-15, --dry-report; plan 3.1 to 3.3): red by a commit attempt with the test and card only, then the code.

C3 (o5, o6, o8 hidden by ready in project.ts; the tracked favourite fallback; plan 3.4, 3.4a): red by a commit attempt with the re-pinned tests and card only, then the code.

C4 (ad positions and the option anchor; plan 3.5, 3.6): re-grep done before the first edit (report-page.logic, report-mobile.logic, report-compare.logic, ad-targeting-keys, web-landing.logic and .ui, the four hidden-pin tests, parcels-tracked.infra): no hit beyond the plan's pin table (P1 to P12, P19, P20, P20b, P22); web-landing.logic and web-landing.ui hold no ad id, Sponsored text or ad count. Red by a commit attempt with the re-pinned tests and card only, then the code.

C5 (the option-literal scan, plan 3.8): baseline of four files and five lines (pictures.ts two lines, tracked/types.ts, ReportBinding.tsx, trackedLots.ts). Red by a commit attempt with the scan holding a baseline short of the trackedLots.ts entry (the lock fires on the real tree), then the full baseline.

C6 (plan 3.9): the FE-23 note in-cell at the end of its Status cell and the Spec 126 section 11a.10 note after the MF-20 note, each quoting RR-1287 verbatim, with no backtick, no OWED marker and no path; the handbook regenerated (FE-23 +2 dated notes); the system map does not move (L11).

C7 (L12, M2, M5): run 1 subset tables at drawn sha f2ac13f3 (the first attempt timed out in the harness: the board checkout's phone packages lack react-native-web; per task-559 TRIAL.md the lane replaced its own mobile/node_modules link with its own npm ci install). The grounder ruled every failed group (GROUNDER-C7.md): option parts, ad and the lot sections to task-566, concepts and bubble to task-567. ruled-560.json 90 entries; run 2 (-r2) open 124 = 88 hit rows (group null, no entry can match) + 36 bubble rows (not in the element map, refused by the --ruled check per plan 3.7). M2 current, not green (plan E2). The plan was wrong on the ad reason (the box is drawn, it fails on edges) and on o9 (no failed ad row). M5: mobile/src +0 -0; src/lib +46 -13 (core.ts +17 -8, project.ts +21 -1, tracked.ts +8 -4); src/components +0 -0; the option-literal scan new, the per-scenario path kept for the tree.

Station PASS on 544f57801 (1329 test files passed, 2 skipped; phone typecheck and phone tests rc=0). Output review round 1 inputs: the single-form review diff (check-lane-close --review-diff task-560 at 544f57801, 217,453 bytes over 42 files, under the 310,000 stop, nothing cut) as in-out-single.txt beside the TASK file.

Output review round 1 (Output-Reviewer-R7, single form): GROUNDER.md saved as issued through save-report (15448 bytes, byte-identical); 6 findings (review#1 MED, review#2 to review#6 LOW, all CONFIRMED), 6 dropped after verifying, 0 CONFLICT. Committed before any outcome.

C8 (output review round 1 review#1, MED; the output grounder's fix ruling, Output-Reviewer-R7): --ruled takes an optional kind; group null is admitted only with kind hit, cut or overlap; UNMAPPED_GROUPS holds bubble; kind joins the duplicate id and the label. Red by a commit attempt with only the test and card staged, then the tool change; then the 124 open rows ruled (hit to task-566, bubble to task-567) in a third --ruled run.

C8 records: ruled-560.json gains 10 hit entries (to task-566; o1 to o3 12, o4 6, o7 6, o9 to o13 8) and 6 bubble entries (to task-567; o7, o9 to o13, 6 each), counts read from the -r2 tables; the third --ruled run (-r3) reads green: open 0 for o1 to o4, o7 and o9 to o13, o5, o6, o8 stub, drawn sha f2ac13f3 unchanged; dry report RS-15 green for the ten; --check RS-13 WARN (12), RS-15 PASS; accepted []. No page-table edit before or between.

Round 1 records: review#1 fixed by 0a09d6628 (the output grounder's fix ruling; FIX-CHECK.md signed by Output-Reviewer-R7, saved by save-report byte-identical); STATION.pass is the push station's pass of 836ae3d02 (the last commit touching covered paths), copied with the home folder written as ~ (the brief's evidence rule); review#2 to review#6 piled to their owners. Two earlier outcome attempts for review#1 were refused by the outcomes check before the fix: pile (not allowed for a MED) and ruling:RR-1292 (no decision record).

2026-12-22 C8b: the C8 evidence files (c8-ruled-red.txt, c8-ruled-green.txt) are listed with scripts/analysis/report-compare.mjs in one commit (a doc-comment line and one final line in each evidence file), so one fix check covers the three files; the green evidence had been committed in the records commit 836ae3d02, apart from its fix 0a09d6628. No behaviour change.

2026-12-22 round 1 records (2): FIX-CHECK-3.md (Output-Reviewer-R7, three Fixed lines at 825931f60) saved by save-report byte-identical; TRIAGE.md review#1 now fixed:825931f60; STATION.pass is the station's pass of 825931f60 with the home folder written as ~.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
M5: mobile/src +0 -0, src/lib +46 -13 (core.ts, project.ts, tracked.ts), src/components 0 (git diff --numstat ba68dee72..825931f60; 825931f60 adds one comment line to scripts/analysis/report-compare.mjs, outside the three trees); reused: the per-scenario ad path kept for the tree path (owed row on ad_o2 naming task-216); new: the option-literal scan. M2: the third --ruled run (-r3, drawn sha f2ac13f3) reads green, open 0, for o1 to o4, o7 and o9 to o13 with every failed row ruled to task-566 or task-567 (ruled-560.json, 106 entries); o5, o6 and o8 stub. review#1 fix check: docs/reports/lanes/2026-12-22/mcadoptgen/FIX-CHECK-3.md. AC#3 left unticked: RS-13 is strict for an accepted option and WARN for a ready one (review#6 piled under the plan grounder's reading); accepted is empty.

Review round 1: 1 fixed, 0 task, 0 ruling, 0 wontfix, 5 pile; grounder docs/reports/lanes/2026-12-22/mcadoptgen/GROUNDER.md; triage docs/reports/lanes/2026-12-22/mcadoptgen/TRIAGE.md
review#1 MED fixed 825931f
<!-- SECTION:FINAL_SUMMARY:END -->
