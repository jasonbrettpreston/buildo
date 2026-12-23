---
id: TASK-561
title: >-
  McAdopt card: the mock manifest built from the signed field table, with gate
  RS-14 (ADOPT.GEN-2; RR-1263, RR-1269, RR-1276)
status: BUILT
assignee:
  - '@lane-mcadoptmanifest'
created_date: '2026-12-22T14:58:00Z'
updated_date: '2026-12-23T00:27:00Z'
labels:
  - LANE-REPORT
  - McFrontend
  - McAdopt
milestone: m-3
dependencies:
  - TASK-560
references:
  - docs/reports/reviews/task-561/GROUNDER-PLAN.md
  - docs/reports/reviews/task-561/TRIAGE-PLAN.md
  - docs/reports/reviews/task-561/seat-integration-1.md
  - docs/reports/reviews/task-561/seat-reality-check-1.md
  - docs/reports/reviews/task-561/seat-regression-1.md
  - compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:agents-s5-1to3 docs/specs/00-architecture/08_agents.md
  - compliance:agents-s7-s11 docs/specs/00-architecture/08_agents.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
  - >-
    compliance:ms-1 backlog/milestones/m-3 -
    increment-1·d-detached-house-+-shared-report-page-.md
  - docs/reports/lanes/2026-12-22/mcadoptmanifest/REPORT.md
  - docs/reports/lanes/2026-12-22/mcadoptmanifest/GROUNDER.md
  - docs/reports/lanes/2026-12-22/mcadoptmanifest/TRIAGE.md
priority: high
type: build
ordinal: 232210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: McAdopt card: the mock manifest built from the signed field table, with gate RS-14 (ADOPT.GEN-2; RR-1263, RR-1269, RR-1276)

This card is ADOPT.GEN-2. The signed field table is the latest mock field table whose sha256 his sign-off ruling names; GEN-2 commits it as the manifest's source. The manifest is scripts/surfaces/_schema/report-mock-manifest.json, built by this card from the signed field table, keyed by standard element and key, not per option. RS-14: report-schema.mjs refuses a page-table binding whose field or page-text key has no row in the manifest, and refuses a manifest whose pinned field-table sha256 differs from the signed field table.

What it builds:
1. The new manifest, scripts/surfaces/_schema/report-mock-manifest.json. It pins the field table's sha256 and the version of the approved phone report mock it was made from. This is one of the two places a mock version is named; the other is the ENGINE-1 port record.
2. RS-14 in scripts/analysis/report-schema.mjs.
3. Tests for both, and the generated reference docs.
4. The ad rows. The field table marks 13 rows ruled (ad). They take manifest rows for ad positions 1 to 4, the positions ADOPT.GEN-1 (task-560) declares.

The renovation gap is gone. The latest field table reads 14 options, all measured, 0 rows not measured. The six renovation options are reached through the &hd=1 page switch.

Precondition, in this order: the operator's sign-off of the field table as an RR id; then a dated note on this card quoting it; then the manifest. The table to sign is the latest one at his sign-off. The next mock round re-runs the table and adds the ad positions and the saved concept. task-17 closes on the same signed table (RR-1269 item 4).

Not on this card: the standard element set and the ready and accepted lists (ADOPT.GEN-1, task-560); anything drawn; the engine (ADOPT.ENGINE-1, task-562). No mock label or sample value enters the manifest.

Standard: docs/specs/02-web-admin/mcadopt-standard.md

Design source: the approved phone report mock and its signed field table, both pinned by sha256 in the manifest.

Size: expected about 206,000 bytes of review diff, stop 230,000. R 55k, D 0, G 90k, F 44k. Sized at registration, RR-1238; RR-1270 item 1.

Order and dependencies: it depends on ADOPT.GEN-1 (task-560). The operator's sign-off is written here in prose and not as a dependency, because an RR id cannot be a dependency entry and would block forever. Card zero (task-558) is built and folded. ADOPT.LOADER (task-564) waits on this card.

Ids claimed in the ledger: MF-149, round-290. FE ids are claimed at plan time. No migration.

Known failure points: the sign-off may come after ADOPT.GEN-1 folds; this card does not start its manifest without it. The generated reference docs follow the generator run order (B2), with every file written named. Field keys in the manifest are schema data, not mock-only text; mock labels and sample values stay out. Named readers: report-schema.mjs and its outputs, src/tests/report-schema.logic.test.ts, and every test that reads report-page.json bindings, traced at A2. Shared failure points: readers in the plan-readers form, one path per line (scripts/analysis/plan-readers.mjs:286-295); triage quotes hold no asterisk, backtick or double quote; posting the plan review moves the plan hash, so the grounder re-issues after the post; a path under src/tests/surfaces needs a prereg file, a panel record and the McFrontend-Task trailer; the output review is one separate reviewer.

The plan carries the pre-plan checklist stages A to F in its own text (RR-1242).

Files: scripts/surfaces/_schema/report-mock-manifest.json, scripts/surfaces/_schema/field-table-v34.keys.json, scripts/analysis/report-schema.mjs, src/tests/report-schema.logic.test.ts, src/tests/report-mock-manifest.logic.test.ts, src/tests/factories.ts, docs/reference/maxbld-report-v2-schema.md, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/mcadopt-standard.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-149-1.json, docs/reports/panels/MF-149.json, docs/reports/red-evidence/MF-149/
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 M1: answered by the plan's trap 15 line and a result line for every part of the standard.
- [x] #2 M2: not applicable; the manifest and RS-14 change nothing the report draws.
- [x] #3 M3: the schema check is green with RS-14 added, and RS-13 runs strict for every accepted option.
- [ ] #4 M4: the manifest is the trace itself: every manifest row names its field-table row or page-text key.
- [x] #5 M5: lines added and removed in the three named source trees are reported (expected none), with the generator named as reused.
- [x] #6 M6: both seat answers are recorded as finding lines and ruled by the grounder.
- [x] #7 M7: the manifest holds field keys and sha pins only; no mock label, sample value, page file or trial data is in the diff.
- [x] #8 The operator's sign-off RR id is quoted in a dated note on this card before the manifest is written.
- [x] #9 The manifest is keyed by standard element and key, not per option, and pins the field table's sha256 and the mock version.
- [x] #10 RS-14 refuses a planted binding with no manifest row and a planted mismatched sha, proven red then green.
- [x] #11 The ad rows ruled (ad) take manifest rows for ad positions 1 to 4.
- [x] #12 The checklist stages A to F are in the plan (RR-1242).
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
PLAN-561-v2 · task-561 · McAdopt card 3 (ADOPT.GEN-2) · MF-149 · round 290 · lane mcadoptmanifest · type build
Board head read: 8c0654b79141d8644678d312f48643b3d6d154f0 (task-560 folded at aae87bd62). Re-read for this fold at 6df2b3ca2: git diff 8c0654b79 HEAD outside docs/reports/reviews touches only the task-561 card file, so no cited file changed since 8c0654b79. The standard (docs/specs/02-web-admin/mcadopt-standard.md) is cited by section heading and by the text of rule 7 and the M3 line until task-563 (RUNNING, the standard on its Files line) folds; at this head rule 7 is :20 and M3 is :72, and both are re-read at C2 (trap 4).
Domain: Backend/Pipeline (scripts/analysis, scripts/surfaces/_schema) plus doc notes. Execution provider: claude.
The Files line is the Description's Files line as the plan grounder ruled it (A4 section 5 plus the key extract and src/tests/factories.ts, GROUNDER-PLAN D1 and D9 item 16). It is not repeated here.
Not listed there, and exempt under scripts/analysis/rule-lists.json:264: the throwaway builder build-manifest.mjs and the SIZE-Cn.txt readings, both in docs/reports/lanes/<launch date>/mcadoptmanifest/. The key extract scripts/surfaces/_schema/field-table-v34.keys.json is a counted file on the Files line. No copy of the signed table is committed anywhere (D1).
Ruled basis for every open choice below: the plan grounder ruling docs/reports/reviews/task-561/GROUNDER-PLAN.md (Plan-Grounder-V8), decisions D1 to D9, under RR-1292.

## 1. Sources and what was measured at the head
- Signed table: FIELD-TABLE-v34.md, 46,812 B, sha256 cf2a3c8cb1c3e196459d708123e68cd9451aadb5c3f514acd7925394d9befe3f, at ~/Buildo-scratch/lanes-20261222/mock-phone-report-v34/FIELD-TABLE-v34.md (the older path RR-1303 names is not used; D7 item 9). The sha is named in RR-1303's Reading line, the orchestrator's, not in the operator's words: it is a Reading. The plan proceeds on that Reading under RR-1292, and an operator confirm is owed and does not block (section 13).
- Signed mock: report-phone-v34.html, sha256 156fcf3517666d6508df220551318c90dbbc7712daa0a19fbe8effa6f875d076 (card note RR-1303). The mock version is "v34".
- Mock: ~/Buildo-scratch/lanes-20261222/mock-phone-report-v34/FIELD-TABLE-v34.md "14 options, all measured (0 rows not measured)"
- Mock: ~/Buildo-scratch/lanes-20261222/mock-phone-report-v34/FIELD-TABLE-v34.md "ad rows ruled: 13"
- Mock: ~/Buildo-scratch/lanes-20261222/mock-phone-report-v34/FIELD-TABLE-v34.md "Mock-only keys shown: 81 in 11 groups"
- Ruling: RR-1303 "Let's sign off on the mock"
- Ruling: RR-1276 "the fields by the signed field table"
- Ruling: RR-1287 "each slot's sponsor should come from data per user"
- Ruling: RR-1292 "move forward on a grounded recommendation that can be reversed later if he disagrees"
- Page table at the head:
- The standard block is at scripts/surfaces/_schema/report-page.json:634, ready at :708 (o1, o2, o3, o4, o7, o9 to o13) and accepted at :720 (empty).
- standard.elements maps 9 elements to role prefixes, lot_size and lot_details to the sections lot_size and lot, and ad to positions ad_position_1 to ad_position_4.
- Bindings under the 12 elements (my node read; the reality-check seat reproduced it exactly):
- 255 (element, key) pairs: 162 content pairs over 139 distinct page-text keys, all in page-text.json, and 93 field pairs over 60 distinct fields.
- One matching rule: a binding is a table pair only when the signed table shows its key or field under the same element's group (through table_groups). By that rule about 27 content and 15 field pairs are table pairs (42), and about 213 pairs are legacy, 78 of them field pairs. The builder prints the governing figures; the plan says about.
- No page binding uses any of the 81 mock-only keys, and none of the 81 is in page-text.json. So RS-14 can be green on the real tree at C1.
- The part attribute `key` is the response key the server sends formatted text under (page table $comment). It is not a page-text key. RS-14 checks only `content` and `field`, plus the ad section's `field`.
- Expected manifest size: about 360 rows (255 binding rows, about 48 table-only rows, about 57 to 67 mock_only rows), about 137 B a row with the kind field. The builder prints the real counts; the A4 estimate of 275 is superseded.

## 2. Known traps
Known traps: Spec 137 §7.6 sha256:a3e9643dc17f
1: applies, section 6 C1 and C3: the report-schema.logic test count moves in C1, and again in C3 if a fix lands. No test pins that count. The prereg expected_tests list names T1 to T4 for both commits. The gap-row pin at src/tests/report-schema.logic.test.ts:340 (213) holds, because the page table does not move.
2: applies, section 6 C1 and C2: docs/reference/maxbld-report-v2-schema.md is written by node scripts/analysis/report-schema.mjs --write. docs/specs/02-web-admin/136_mcfrontend_handbook.md is written by node scripts/surfaces/generate-surface-handbook.mjs --write. The manifest and the key extract are written by the lane builder. All four are on the Files line. schema.json, types.ts and sample.json are rewritten byte-equal (trap 9).
3: applies, section 6 commit messages: rows are named in words ("the page schema contract row", "the decisions register"). The only ids are in the trailers Task: task-561 and McFrontend-Task: MF-149.
4: applies, header and section 6 C2: every cite was read at 8c0654b79 and re-read at 6df2b3ca2. The standard, which task-563 (a running lane) changes, is cited by heading and by its rule 7 and M3 text, and is re-read at C2.
5: not applicable, no page-table key is added or removed: report-page.json, the response fixtures, the page goldens and the landing sample are untouched.
6: not applicable, the chk3 component glob is src/components/report/** (src/tests/policy-checks-chk5.logic.test.ts:21) and this card adds no file under it.
7: applies, section 4: every red test and pin was found by grep from A2-READERS-tool-2.out and the integration seat, and named. None is re-pinned. The new cases are listed in section 5.3.
8: applies, section 5.2: RS-14 reads the manifest and the key extract, both in scripts/surfaces/_schema, at every --check, --write and loadInputs call, and reads nothing under docs/reports/lanes. Both files hold values in every tree that copies scripts/surfaces, the mcfront-proof copy included (src/tests/surfaces/mcfront-proof.infra.test.ts:49-58).
9: applies, section 6 C1: the schema page's other members (maxbld-report-v2.schema.json, .types.ts, .sample.json) carry over unchanged. Their named writer is report-schema.mjs --write, and the --check drift test at src/tests/report-schema.logic.test.ts:55-58 proves it.
10: applies, Description: the Files line is written once, in the Description.
11: applies, section 6 close: the panel record's output and verdict, the station, the reviewer file and the round records are each written once, last. A re-issued record takes the next number.
12: not applicable, the card draws nothing: no screen, layout, 375px or tablet change; the manifest and RS-14 are schema data and a gate.
13: not applicable, the card adds no no-value or placeholder copy: RS-14 carries no note and renders the same row in every tree (D5, D7 item 8).
14: applies, section 5.5: the task-560 fold carried review finding 4 (the evidence file pattern, and the ad position naming ad_oN_pK) and the owed rule 7 wording. Both are answered there.
15: applies, sections 8 to 11: the standard is applied whole, with one result line per standard section in section 8, both seat questions and the Regression seat with their instruments, checklist A to F with result lines, and M1 to M7 answered.

## 3. Failure paths
null: applies, section 5.2: readManifest and readKeyExtract return a sentinel for an absent file and RS-14 FAILs with one named line (manifest missing, extract missing); loadInputs never throws for either. A table row's owner is null and is legal; a legacy or mock_only row with a null owner FAILs.
link expired: not applicable, this card reads repo files only; it has no link, signed URL or cached link that could lapse.
request fails: not applicable, RS-14 is deterministic file reading with no network, no DB and no served request (report-schema.mjs:32).
row absent: applies, sections 5.2 and 5.3: a binding with no manifest row FAILs RS-14 (the core red), and the line ends with the manifest path. A missing manifest or extract is always a FAIL; there is no absent-copy PASS (D5).
user not entitled: not applicable, no user, entitlement or served data is read or written; the gate runs at commit and test time only.
Reduce Motion: not applicable, nothing is drawn or animated; the manifest and RS-14 change nothing the report draws (M2).
read error: applies, section 5.2: an unparsable manifest or extract gives a sentinel, never a throw from loadInputs, and RS-14 FAILs with one named line (manifest unparsable, extract unparsable); the CLI then exits 1 on that FAIL (report-schema.mjs:985).
Database: adds no table, the card adds schema data in two JSON files and one gate in a generator; no migration and no DB read.

## 4. Readers (plan-readers on the Files line at the folded head; A2-READERS-tool-2.out; integration seat)
Changed (on the Files line): scripts/analysis/report-schema.mjs, src/tests/report-schema.logic.test.ts, src/tests/factories.ts, docs/reference/maxbld-report-v2-schema.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/mcadopt-standard.md.
Importers:
.husky/pre-commit-checks.sh: not changed, it runs report-schema.mjs --check (:35) on the full disk tree; the manifest, the extract, RS-14 and the regenerated schema page land together in C1, so the check stays green.
scripts/analysis/gates/rule-map.mjs: not changed, it reads Spec 136 line ids as text; the regenerated fe.34 entry changes only its note count from +2 to +3 dated notes.
scripts/analysis/mcbylaws/mcbylaws-queue-check.mjs: not changed, it reads FE row ids and status words in Spec 135; the in-cell note keeps six cells and the RULED status.
scripts/surfaces/generate-surface-handbook.mjs: not changed, it is the writer of Spec 136 and counts dated notes at :146; it is run with --write in C2.
scripts/analysis/backlog-fold.mjs: not changed, at :118-131 it lists the _schema outputs of the report family from the seed and the declaration; the manifest and the extract are inputs, not outputs.
Test:
src/tests/surfaces/report-image-select.logic.test.ts: not changed, it imports loadInputs (:14) on the real root, where the manifest and the extract exist; the new inputs are plain JSON and loadInputs never throws for them.
Golden folders:
mobile/__tests__/fixtures/surfaces/: not changed, the goldens are copied by the mcfront-proof copy (:57); no binding, page table or fingerprint file moves.
src/tests/fixtures/report-page/: not changed, the page and props goldens are read at backlog-fold:84 and hooks-composition:715; report-page.json and FP_FILES (scripts/surfaces/report-checks.mjs:22-28) do not move.
src/tests/fixtures/surfaces/: not changed, the surface goldens are copied by mcfront-proof and surface-validate; neither new _schema file is in FP_FILES and no declared field changes.
src/tests/fixtures/mcbylaws-gate/gate-driver.mjs: not changed, it drives the frontend gate over Spec 135 text; an in-cell note keeps the row parse.
Folder-copying readers:
src/tests/surfaces/report-generator.logic.test.ts: not changed, at :39 it copies the _schema folder into a temp tree and runs no report-schema there, so the two new files ride along unread.
src/tests/surfaces/report-generator-building-type-list.logic.test.ts: not changed, at :43 it copies the _schema folder into a temp tree and runs no report-schema there.
src/tests/surfaces/report-generated-only.infra.test.ts: not changed, at :46 it copies the _schema folder into a temp tree and runs no report-schema there.
Count or pin:
src/tests/backlog/backlog-fold.logic.test.ts: not changed, at :99 it writes a stub report-schema.mjs into a temp board; it never runs the real gate.
src/tests/hooks-composition.infra.test.ts: not changed, :350 is a string in the command list; the hook command does not change.
src/tests/mcbylaws-frontend.logic.test.ts: not changed, at :279, :347, :432 and :439 it writes synthetic registers or names the path as a protected path; nothing reads the FE-34 cell.
src/tests/mcbylaws-gate.logic.test.ts: not changed, at :566 it writes a synthetic FE register into a temp repo; the real FE-34 text is not read.
src/tests/spec-notes-1b.logic.test.ts: not changed, it reads named earlier notes in Spec 135 by text; it does not touch FE-34 or count notes.
src/tests/surfaces/contract-binding.logic.test.ts: not changed, at :27 it checks RS-1 only through loadInputs and evaluate, and at :151 it parses register rows for status and locks, which the in-cell note does not alter.
src/tests/surfaces/handbook-rule-map.logic.test.ts: not changed, :494 pins the handbook path; FE-34 in CLIPPED_TODAY (:106) is about the Ruling cell headline, while the note goes in the Status cell.
src/tests/surfaces/mcadopt-cards.logic.test.ts: not changed, the stems at :27 stay in the Description and the Standard line stays alone; COPY_MARKERS (:20) are not written into any other file.
src/tests/surfaces/mcfront-proof.infra.test.ts: not changed, COPY (:49-58) copies scripts/surfaces, so the manifest and the extract come along; RS-14 reads only _schema, so the copied schema page renders the same and surface-validate --check stays green; its plants do not touch the page table.
src/tests/surfaces/register-locks-resolve.infra.test.ts: not changed, it matches the FE row head and resolves Lock tokens; the note adds no Lock token and keeps the row head.
src/tests/surfaces/render-smoke.logic.test.ts: not changed, at :161 it parses register rows for status and locks only; the FE-34 status and locks are unchanged.
src/tests/surfaces/report-binding.logic.test.ts: not changed, at :16-44 it evaluates RS-1 through loadInputs on the real root and lists report-schema.mjs among the seed-side files by name.
src/tests/surfaces/report-bylaw-results-source.logic.test.ts: not changed, at :27 it calls loadInputs and evaluate and reads one named earlier gate; RS-14 is a new entry it does not look at.
src/tests/surfaces/report-footer-date.logic.test.ts: not changed, at :30 it calls loadInputs and evaluate and reads a named earlier gate only; the added gate entry is ignored.
src/tests/surfaces/report-generator-fields.logic.test.ts: not changed, at :43 it copies the _schema folder into a temp tree with no report-schema run, and at :235-237 it runs --check on the committed tree expecting status 0 and no FAIL, which C1 keeps; :234 is a case title only.
src/tests/surfaces/report-neighbourhood-source.logic.test.ts: not changed, at :37 it calls loadInputs and evaluate and reads a named earlier gate; :125 reads the v21 golden, which does not move.
src/tests/surfaces/report-neighbours-source.logic.test.ts: not changed, :20 is the generator path constant; it checks the coa_neighbours gate, which this card does not touch.
src/tests/surfaces/rules-acc-notes.logic.test.ts: not changed, at :19 it reads Spec 135 text for named notes; it does not count notes or read FE-34.
src/tests/surfaces/spec-paths.infra.test.ts: not changed, :13-14 pin the Spec 135 and 136 paths, which keep their names and locations.
src/tests/surfaces/surface-validate.infra.test.ts: not changed, at :26 it writes stub generators into a fixture root; it never runs the real report-schema gate.
src/tests/surfaces/surface-validate.logic.test.ts: not changed, at :23 and :52 it stubs report-schema (:147 stubs a FAIL), and at :413-420 it runs the real gate --check on the real tree twice and hashes every json in _schema; the manifest and the extract are hashed there, left unchanged by the run, and stay green.
scripts/hooks/pin-tests.mjs: not changed, the scripts/surfaces/ prefix (:34) already covers both new _schema files, and the pin rows :33, :53 and :58 name tests that do not move.
Other readers checked by grep:
src/tests/surfaces/option-literal-scan.logic.test.ts: not changed, it scans only src/lib, src/components, src/app and mobile/src (:15); scripts/ is out of scope.
scripts/analysis/report-compare.mjs: not changed, ELEMENT_MAP (:83) and DEFAULT_SHA_EXCLUDES (:170) are not read by RS-14; the manifest is not in the drawn sha.
src/tests/surfaces/scratch-mocks-not-in-repo.logic.test.ts: not changed, it scans paths and pinned hashes repo-wide and markers under mobile/, src/ and scripts/; no table copy is committed, the extract name and sha are not barred, and neither new file holds a marker.
Read results named (regression seat item 6): --dry-report (report-schema.mjs:971) calls loadInputs and is unaffected because loadInputs never throws for the new inputs; every caller of loadInputs and evaluate passes ROOT and structuredClones the inputs; the temp-root tests in report-schema.logic call only readPage and readEvidence; gate() (:325) is not widened; the Spec 135 FE-34 and Spec 136 note counts are as the seat read.

## 5. Design
5.1 The manifest (scripts/surfaces/_schema/report-mock-manifest.json) and the key extract
- Key extract scripts/surfaces/_schema/field-table-v34.keys.json (D1), written by the builder only after it checks the signed file's sha equals cf2a3c8c:
- table: name, sha256 and byte size of the signed table; mock: version v34.
- entries: one per (element group, kind, key or field) printed in the 154 option rows, with the first option row id that shows it.
- hidden_totals: the printed (+N) figure of each list, and their sum.
- mock_only: all 81 mock-only keys with their group tags, group other and v33.ad.* included, keys only.
- No on-screen text, no sample value, no sponsor name, no unkeyed text.
- Manifest top-level keys:
- $comment: provenance, RR-1303 (the table sha as a Reading), the A4 ruling, GROUNDER-PLAN, and the printed-key rule: a key behind (+N) is legacy even where the mock shows it, because only a printed key can name a signed table row.
- version: 1.
- mock: { version "v34", file "report-phone-v34.html", sha256 156fcf35... }.
- field_table: { name "FIELD-TABLE-v34.md", sha256 cf2a3c8c..., extract "scripts/surfaces/_schema/field-table-v34.keys.json", extract_sha256 <built value> }.
- table_groups: the machine form of the prose map in report-page.json standard.$comment, plus the three label-data groups ruled in A4 2(c): bubble to title, chips to title, blueprints to concepts.
- legacy_max: the integer count of legacy rows at build (this ruling, D9 item 19).
- rows.
- Rows: one per line, sorted by element then key. Each row has exactly the closed fields element, key, kind, status, source and owner (D7 item 4).
- element is one of the 12 STANDARD_ELEMENTS (report-schema.mjs:180).
- kind is content, field or position. A binding matches a row only when its kind is equal.
- status is one of table, legacy or mock_only. Legacy means: bound on the page, no table row under that element, owner one of task-564 to task-568. So RS-14 bites only on bindings added after C1.
- table rows:
- source "FIELD-TABLE-v34.md <option-id> · <element group>": the first option row that shows the key under the same element's group (M4).
- owner is null.
- legacy rows:
- source "page-text:<key>" for a content binding.
- source "decl:<field path>" for a field binding (AC #4 not met for these; section 12, item i).
- owner: concepts to task-567, ad to task-566, lot_size and lot_details to task-566, every other option element to task-566. Which card draws lot_size is UNVERIFIED; the owner is membership-checked only, and a later card re-owns a row by editing it in its own commit. The undo is one builder field.
- the legacy ad row for the field renovation_section, bound by the ad section ad_reno (ad_o8 binds ad_position_1), source decl:ui.ad_slots.renovation_section, owner task-566.
- mock_only rows:
- source "FIELD-TABLE-v34.md mock-only keys · <group>".
- owner is one of task-564 to task-568, checked by RS-14 (D7 item 3): concept-window words task-567, the other words task-566.
- They have no text and no sample value. RS-14 refuses a binding to one.
- Adoption of a mock-only key, transition (a) (D3): the adopting card adds the page-text key exactly as the table's key (for example v32.build), binds it, and in the same commit flips the row from mock_only to table, source naming the table row or the mock-only list entry for its group, owner null. It adds no key the signed table does not list; a key the table lacks needs a new signed table. legacy_max is untouched.
- Ad rows:
- ad_position_1 to ad_position_4, kind position, each a table row naming the table's Ad slot row.
- sponsored_label (table) and ad.opens_advertiser_s_site (mock_only).
- The six v33.ad.* keys get no rows (RR-1287).
- No row has an option field. No concept, model or plan-sheet row exists (RR-1295, RR-1296 stand-in).
- above_side keys: a key bound on the page takes the page's element; an unbound key goes to side if it holds "side", else to above. This rule is recorded in table_groups.
- A key that is both shown in a row and listed mock-only is mock_only.
- The closure set: the extract's entries and its mock-only list.
- It excludes the group other (eight keys, no element, D2) and v33.ad.*; both stay in the extract with their tag.
- It excludes keys named only in the callout sections (v31.fit_of_max, v31.save_concept_named), which are not in the 11 element groups.
- Legacy majority, plainly: about 55 percent of the manifest rows and 80 to 84 percent of the 255 binding pairs are legacy, so the manifest works as a shrink-only ratchet, not a table-derived list; the table-governed parts are the table rows, the mock_only rows and the pinned shas.
- Builder: docs/reports/lanes/<date>/mcadoptmanifest/build-manifest.mjs, committed and exempt.
- Inputs: the signed field table at its scratch path, read by the builder only, its sha checked first; and report-page.json, page-text.json and report-v2.decl.json.
- It reads no mock page file, no labels/ft34.json and no trial data, and writes nothing outside the lane folder and the two _schema files.
- It reads the committed manifest first and refuses to write a higher legacy_max, or to overwrite hand-edited owners, without an explicit re-pin flag (D9 item 19).
- It prints its counts into the lane NEXT.md: rows by status and kind, table pairs by the same-element rule, legacy field pairs, the bindings outside the 12 elements by section, and the sum of the (+N) hidden totals.
5.2 RS-14 (scripts/analysis/report-schema.mjs)
- Header gate list (:27-32) gains "RS-14 the mock manifest". The line is rewritten, and priced twice.
- New exports:
- MANIFEST_PATH and KEY_EXTRACT_PATH.
- readManifest(root): the parsed manifest, or a sentinel { absent } or { unparsable } (D9 item 18); never throws.
- readKeyExtract(root): the parsed extract with its raw-byte sha256, or the same sentinels; never throws.
- elementBindings(page, elements): every (element, kind, key, section) from content and field of the parts. Role elements are matched over option sections only, through roleMatches (:222), as standardCells does (:222-245). Page-section elements use their section's parts. The ad element uses the ad sections' field.
- loadInputs (:139-175) gains manifest and keyExtract, both plain JSON.
- Gate RS-14 is pushed after RS-13 (:598) and before RS-15. It FAILs on each of these, each as one named line:
- manifest missing, manifest unparsable, extract missing, extract unparsable.
- A shape breach: a top key, the six closed row fields, a status, a kind, an unknown element, a duplicate (element, key), a table row with a non-null owner, a legacy or mock_only row whose owner is not one of task-564 to task-568, or legacy rows over legacy_max.
- "manifest field_table.sha256 <x> differs from the extract's recorded table sha256 <y>".
- "extract sha256 <x> differs from the manifest pin field_table.extract_sha256 <y>".
- A binding with no row: "<section>: <element> <kind> binding <key> has no manifest row (scripts/surfaces/_schema/report-mock-manifest.json)".
- A binding to a mock_only row: "<section>: <element> binding <key> names a mock_only row".
- A key bound as both kinds under one element: "<element>: <key> is bound as both content and field".
- A legacy row that no binding uses (stale): "legacy row <element>/<key> is bound by no page part".
- Sources of the refusals: the mock_only binding refusal and the shrink-only growth refusal are A4 2(b) and 2(c) (A4-SCOPE-RULING.txt:25-45); the stale legacy refusal, legacy_max, table_groups, kind and the mock_only owner check are GROUNDER-PLAN D7 items 3 and 4 and D9 items 8 and 19.
- RS-14 reads only _schema, so its rendered row is the same in every tree; the gate carries no notes and gate() (:325) is not widened.
- Option literals: none, so the option-literal scan is unaffected.
5.3 Tests (invocation: no runner is called directly; every case runs in the pre-commit related run at the commit attempt)
- Every planted input is built through typed factories added to src/tests/factories.ts: createMockManifestRow, createMockManifest, createMockKeyExtract and createMockPagePart (types ManifestRow, Manifest, KeyExtract, PagePart). A planted copy is structuredClone(RS.loadInputs(ROOT)) with one named patch made through them.
- src/tests/report-schema.logic.test.ts, new describe 'RS-14 the mock manifest (MF-149 C1)':
- T1 green: the committed tree, RS-14 PASS, failing [].
- T2 red no row: push createMockPagePart({ role: 'size.label', content: 'zz.planted' }) onto o1; failing contains 'o1: size content binding zz.planted has no manifest row (scripts/surfaces/_schema/report-mock-manifest.json)'.
- T3 red field: the same with field 'zz_field'; failing contains 'o1: size field binding zz_field has no manifest row'.
- T4 red pin: manifest.field_table.sha256 = '0'.repeat(64); failing contains 'differs from the extract's recorded table sha256'.
- T5 red extract pin: field_table.extract_sha256 = 'f'.repeat(64); failing contains 'differs from the manifest pin field_table.extract_sha256'.
- T6 red mock_only: bind content 'v32.build' under concepts on o1; failing contains 'o1: concepts binding v32.build names a mock_only row'.
- T7 red shape: one case each for a stale legacy row, legacy rows over legacy_max, an ownerless legacy row, an ownerless and an out-of-range mock_only row, a table row with owner 'task-566', an unknown status, an unknown kind and an extra row field; each failing line named.
- T8 red kind: one key bound as content and as field under size; failing contains 'size: zz.both is bound as both content and field'; a content binding does not satisfy a field row of the same key.
- T9 flip (D3): green, v32.build added to the page text, bound under concepts and its row flipped to table with a valid source, PASS; red, the same with the row left mock_only (T6 line); red, a binding of a key the extract does not list with no row (T2 form); red, a flipped row with owner not null (shape line); red, a flip that raises the legacy count (over legacy_max).
- T10 sentinels: inputs.manifest = { absent: true } gives 'manifest missing' with no throw; { unparsable: true } gives 'manifest unparsable'; the same two for the extract; readManifest and readKeyExtract on an empty temp dir return the absent sentinel, and on a broken file the unparsable one; render of the real tree is unchanged.
- src/tests/report-mock-manifest.logic.test.ts (new, SPEC LINK to the standard and FE-34):
- M1 shape: the six closed fields, keyed by element and key, no option field.
- M2 pins: mock sha 156fcf35, field_table.sha256 equal to the literal cf2a3c8c (the RR-1303 Reading value) and extract_sha256 equal to the built value.
- M3 closure against the extract: every table row's (element, kind, key) is an extract entry under a group mapped to that element, and its source names that entry's row; every extract entry in the 11 groups, less group other and v33.ad.* by name, has a table or mock_only row; every mock_only key is in the extract's mock-only list.
- M4 legacy: the count is pinned shrink-only with a prior-pin comment on each change; each source resolves in page-text.json or the declaration.
- M5 ad: the position rows equal ad-contract.json caller_resolved_slots; no v33.ad.* row.
- M6 grammar (M7): every string in the manifest and the extract, $comment aside, matches its field's key pattern or the fixed source pattern, and no string holds a space except in $comment, in source, and in the three printed cost fields, which must equal one fixed pattern, parcel_cost_menu['scenario:<building_type>/<size field>'] followed by .total, .per_sqm or .area, exactly as the signed table prints them (ruled, CONFLICT 1). No mock text is quoted in any test.
- M7 table_groups: each pair appears in standard.$comment.
- RED: a factory-built planted copy for each of M1 to M7.
5.4 Spec notes (C2)
- mcadopt-standard.md, rule 7 text unchanged: one new dated line after rule 7, "Dated note 2026-12-22 (M-246, prior text kept; MF-149 · McFrontend queue · lane mcadoptmanifest, task-561; ...)", quoting the task-560 ready-list wording verbatim from the card note and RR-1270 item 4 by the quote tool, with the sentence that rule 7 reads against the ready list until its owner amends it.
- mcadopt-standard.md, a second dated line under M3 (the A1 dated note under A1 is the precedent): "M3: report-schema.mjs --check is green; once ADOPT.GEN-2 has landed, RS-14 holds for the 12 standard elements' bindings."
- Both inserts are anchored on the rule 7 and M3 text, not on line numbers.
- 135 FE-34 (line 56, 3,279 B): an in-cell dated note at the end of the Status cell. It names the manifest, the extract, RS-14, the closed statuses and RR-1303 (sha as a Reading). It has no bar, no Lock token and status unchanged.
- 136 is regenerated: the fe.34 entry starts at line 133 (the 693-byte rule line, which does not change); its note count goes from +2 to +3 dated notes on the Status line that follows it, line 134 (105 B plus newline), which is the only line rewritten and counts twice (ruled, CONFLICT 2). surface-rule-map.json holds no note count and does not move.
5.5 Task-560 review finding 4 (carried)
- RS-14 does not read the evidence file pattern (EVIDENCE_RE at :194, RS-15's). The manifest does not read the ad_oN_pK section naming either: ad rows are keyed by the position field ad_position_K, and RS-14 reads the ad section's field binding, never its id.
- So the ad_oN_pK naming stays fixed only by the standard.$comment comment until task-566 draws those sections and adds the lock (task-566 note). The evidence pattern stays RS-15's.

## 6. Commits, in order
Each commit carries the trailers Task: task-561 and McFrontend-Task: MF-149. Messages name rows in words.
How red evidence is made: a commit attempt with only the test file(s), src/tests/factories.ts and the task file staged, made before the source edits exist on disk. The pre-commit related run refuses it. The run's output is saved as red evidence. No test runner is called directly.
How green evidence is made (C1, C2, C3): a commit attempt with the whole set staged and a message without the Task trailer. The pre-commit hook runs green; then the commit-msg hook refuses the message. The saved green run is of the same staged set minus the evidence files. The hook order (.husky/pre-commit first, then .husky/commit-msg, whose fifth step check-backlog-task.mjs refuses a code commit with no Task trailer) is read at .husky/commit-msg:5 and is confirmed again by the first use at C1; the result line is recorded at C1.
Fallback (D6): if the first use at C1 cannot make a green capture, C1 and C2 only may save their green in an evidence-only commit C2g made before the station; C3 has no fallback, and the lane stops and reports at E2.
Size reading after each commit: node scripts/hooks/check-lane-close.mjs --review-diff task-561 | wc -c, saved under docs/reports/lanes/<date>/mcadoptmanifest/.
C0 (records)
- Files: prereg-MF-149-1.json (round 290; rules FE-05, FE-18, FE-34, each read RULED by cite-parse isRuled at the parent; expected_tests T1 RS-14 and T2 the manifest), docs/reports/panels/MF-149.json (plan written, output empty until close), the task file.
- C0 commits no table copy; the signed table stays at its scratch path and only the builder reads it.
- It lands alone, before any scripts/surfaces path moves: cite-arms reads the prereg at the parent, and panel.mjs:10-13 reads the record in the commit's own tree.
- Red: none (records only).
- Reading: expected 9,700, high 11,000, saved as SIZE-C0.txt.
C1 (the manifest, the extract and RS-14, one commit as A4 section 4 rules)
- Files: scripts/surfaces/_schema/report-mock-manifest.json and scripts/surfaces/_schema/field-table-v34.keys.json (builder output), scripts/analysis/report-schema.mjs, src/tests/report-schema.logic.test.ts, src/tests/report-mock-manifest.logic.test.ts, src/tests/factories.ts, docs/reference/maxbld-report-v2-schema.md (one new RS-14 row; written by --write), and five evidence files in docs/reports/red-evidence/MF-149/: c1-rs14-red.txt, c1-rs14-planted.txt, c1-manifest-red.txt, c1-rs14-green.txt, c1-manifest-green.txt.
- Exempt files: build-manifest.mjs.
- Red, two kinds kept apart: c1-rs14-red.txt and c1-manifest-red.txt are the tests-only commit attempt refused (no gate RS-14 exists, no manifest file); c1-rs14-planted.txt is a run of the shipped gate, node scripts/analysis/report-schema.mjs --check, over planted copies in a temp tree (a planted o1 part with no row, a pin of 64 zeros, a binding to a mock_only row), each refused with its named line (D9 item 15; CONFLICTS 4).
- Green: as described above.
- B2 run order: build-manifest.mjs, then report-schema.mjs --write, then --check. Every file written is named. An off-list write is restored and named.
- Reading: expected 129,600, high 182,700, saved as SIZE-C1.txt.
C2 (spec notes)
- Files: mcadopt-standard.md (two dated lines), 135 (FE-34 in-cell note), 136 (generate-surface-handbook.mjs --write).
- Red: none. These are dated notes with no id row; the handbook-rule-map lock and --check are green.
- C2 lands after task-563 folds, rebased, after a re-read of the standard; its insert is anchored on the rule 7 text.
- If C1 is green before task-563 folds, the lane stops at C1 and reports to the orchestrator, which relays; it does not ask the operator.
- Reading: expected 139,720, high 194,600, saved as SIZE-C2.txt.
Station, then the output review: one separate reviewer, with the reviewer file committed before any fix (E3).
C3 (only if the output review finds a fix)
- The fix, its test and its red and green evidence land in ONE commit: docs/reports/red-evidence/MF-149/c3-<name>-red.txt and -green.txt. The green method is used here with no alternative: a green saved in a later commit would be a covered path changed after the fix (check-lane-close.mjs:665, :773-785). No fix lands without both.
- Before the fix, the lane writes the 3 to 5 item sibling-bug list for the finding fixed (E1b).
- Reading: expected 147,720, high 208,600, saved as SIZE-C3.txt.
Close
- The panel output and verdict are written once, last (the file is new in the range, so it counts once at its final size).
- Then the station, close, the fold dry run and the fold by the tool (E5).

## 7. Size (bytes of review diff; lanes folder exempt; stop 230,000; M measured at the head from a file, G guess)
| Row | Commit | Expected | High | Label |
|---|---|---|---|---|
| Prereg (new file) | C0 | 6,800 | 7,500 | G |
| Panel record (new file, final size) | C0/close | 2,900 | 3,500 | G |
| Manifest, about 360 rows at about 137 B | C1 | 55,000 | 80,000 | M |
| Key extract in _schema (counted) | C1 | 15,000 | 22,000 | G |
| RS-14 code and headers | C1 | 10,000 | 14,000 | M |
| Schema page RS-14 row | C1 | 400 | 700 | M |
| Tests, two files (plan 19,000 x 1.4, plus flip, owner, kind, grammar, sentinel cases) | C1 | 28,000 | 40,000 | G |
| Typed factory additions in src/tests/factories.ts | C1 | 1,500 | 2,500 | G |
| Evidence, five files | C1 | 10,000 | 12,500 | M |
| 135 FE-34 line rewritten whole | C2 | 7,900 | 8,600 | M |
| Standard notes, two dated lines | C2 | 2,000 | 3,000 | G |
| 136 fe.34 Status line (106 B, counted twice) | C2 | 220 | 300 | M |
| Fix commit C3 | C3 | 8,000 | 14,000 | G |
| Card file, if the close counts it (UNVERIFIED) | all | 0 | 3,000 | G |
| **Total** | | **147,720** | **211,600** | |
- Readings by commit (cumulative, expected / high): C0 9,700 / 11,000; C1 129,600 / 182,700; C2 139,720 / 194,600; C3 147,720 / 208,600; close 147,720 / 211,600.
- Stop and report: any saved reading above 215,000, or the C1 reading above 190,000 (raised by the grounded route and logged, not asked; RR-1238 Reading).
- The stop itself is 230,000. The high leaves 18,400 under it, so no split (RR-1238, RR-1221).
- Registered: expected about 206,000, kept as the reference.

## 8. Checklist A to F (standard section 4), and the standard part by part
Standard result lines (cited by heading now and by line at the C2 re-read):
- Section 1, the mock is the standard: applied; the fields come from the signed table through the key extract, no page file, mock-only text or trial data enters the repo (D1), and the table sha is a Reading.
- Section 2, rules 1 to 12: rules 3, 5, 11 and 12 apply (one element set, closed sources, nothing cut, rulings quoted); rule 7 gains the dated note in C2; rules 1, 2, 6, 8, 9 and 10 do not apply because the card draws nothing; rule 4 is met by reusing report-schema.mjs.
- Section 3, seat questions: asked unchanged, plus the Regression seat (section 10).
- Section 4, checklist A to F: the lines below.
- Section 5, M1 to M7: section 9.
A1 done: A1-SIZE-AND-DRAFT-FILES.txt (/Users/brettpreston_macmini/Buildo-scratch/lanes-20261222/adopt561/A1-SIZE-AND-DRAFT-FILES.txt). Result: registered stop 230,000, no split. Re-priced in section 7: high 211,600.
A2 done: A2-READERS-tool-2.out (/Users/brettpreston_macmini/Buildo-scratch/lanes-20261222/adopt561/A2-READERS-tool-2.out), plan-readers at the folded head, exit 0, 654 lines. Result: every reader named in section 4, with the integration seat's additions.
A3 done (planner, read at the head): ~/Buildo-scratch/ids holds MF-149 and round-290. No prereg-MF-149-*, panels/MF-149.json or red-evidence/MF-149 exists at 8c0654b79, and no prereg holds round 290. Result: free.
A4 done: A4-SCOPE-RULING.txt (/Users/brettpreston_macmini/Buildo-scratch/lanes-20261222/adopt561/A4-SCOPE-RULING.txt), as amended by GROUNDER-PLAN D1 to D9. Result: scope, Files line and notes ruled; operator items in section 13, none blocking.
A5 named step, owner orchestrator. Result line owed: whether the 7.6 trap texts change before this plan is posted. The plan carries sha256:a3e9643dc17f.
B1 done, section 4. Result: every not-changed reader was traced by reading. Folder lines are used only for the four golden folders, each with one reason.
B2 done, section 6 C1 and C2. Result: run order build-manifest, then report-schema --write, then --check; generate-surface-handbook --write; every file written named.
B3 done, Description. Result: plain paths and every generated output. No new spec path, so no system map change. No queue file.
B4 done, section 6. Result: the RS-14 and manifest tests, the code and the red and green evidence are in C1. The id appears only in the trailer.
B5 done, section 7. Result: expected 147,720, high 211,600, stop 230,000, stop and report at 215,000 (C1 at 190,000).
B6 not applicable: no migration and no DB step.
B7 done, sections 2 and 3. Result: 15 trap lines and 7 failure lines in the tool's form.
B8 done. Result: no queue-file or card-file cite in this plan.
B9 named step, owner lane at C0. Result line owed: FE-05, FE-18 and FE-34 read RULED (A4 2(f) reads them RULED in Spec 135; isRuled is re-run at the C0 parent).
B10 not applicable: no migration.
C1 named step, owner orchestrator: measure the real lens prompt before the first run and set the bound once.
C2 done: plan-readers, then the plan-prep review dry run, then the real run. The Ruling quotes sit under ## RR-NNNN ( headings (RR-1276, RR-1287, RR-1292 and RR-1303 have headings).
C3 done: seats asked as in standard section 3, with the integration seat given every file and test in section 4, plus the Regression seat.
C4 done: GROUNDER-PLAN.md rules every finding before this fold.
C5 done, owner planner: one fold, replacing text; plan length before 35,802 B (PLAN-561-v1), after 48,870 B (PLAN-561-v2).
C6 named step, owner orchestrator: a plan edit wipes the review block, so the post step is run again.
D1 to D5 named steps, owner orchestrator: queue row before the final re-issue; the card Files line edit and the notes in NOTES OWED before the fold check; fold check and re-issue; save by dry run then for real; name scan of the brief; launch dry run, launch, one Agent call with the BRIEF-FILE line.
E1 named step, owner lane: copy this checklist into NEXT.md, a wide related test run at the first edit, and record the commit-msg hook order result at C1.
E1b named step, owner lane: at the first green run of C1, the 5 to 10 item self-skeptical checklist from standard sections 1 and 5, each marked PASS or FAIL before the run; at any C3, the 3 to 5 item sibling-bug list for the finding fixed.
E2 named step, owner lane: an off-list path, a reading over 215,000 or a contradiction goes to the grounder; the lane goes on, except at C3 with no green capture, where it stops and reports.
E3 named step, owner lane: station before the output review; the reviewer file committed before any fix.
E4 named step, owner lane: reviewer brief with the close rules in full and the fix commit's files from git; a re-issued record takes the next number.
E5 named step, owner lane: close, fold dry run, fold by the tool, queue row BUILT, station on the board, push check, push line.
E6 named step, owner lane and orchestrator: after the push line, no board write until he has pushed.
F1 named step, owner lane: counts come from files (builder counts, SIZE-Cn.txt, git numstat). Nothing is called done without its result line. Unverified items are marked.

## 9. Acceptance lines
#1 M1: met by trap 15 (section 2) and the standard result lines in section 8.
#2 M2: not applicable. The card draws nothing.
#3 M3: met in part. --check has no FAIL and RS-13 stays WARN (12); the RS-13 strict half holds vacuously because accepted is empty and the card touches no option; it is ticked as vacuous, not as proven, and the first accepted option is the first real proof.
#4 M4: NOT MET IN PART. Met for table rows and legacy content rows. Not met for the legacy field rows, about 78 of 93 field pairs by the same-element rule (the builder prints the figure), because the signed table prints a field only for the size, above and side, and cost elements and prints only the first six keys of each list; those rows name decl:path, and lot_details (15 field pairs) has no field in the table at all.
#5 M5: lines added and removed in mobile/src, src/lib and src/components are expected 0/0, reported from git diff --numstat at close. The generator reused is report-schema.mjs; nothing is deleted.
#6 M6: the three seat files (docs/reports/reviews/task-561/seat-integration-1.md, seat-reality-check-1.md, seat-regression-1.md) hold the answers as finding lines, ruled in GROUNDER-PLAN.md.
#7 M7: met after D1. The manifest and the extract hold keys and sha pins only, proven by the closed-grammar test M6; no table copy, mock text or sample value is committed, and no test quotes mock text.
#8: met on the Reading. The card's dated note quotes RR-1303 verbatim before any manifest; RR-1303 signs the mock, and the table sha is the orchestrator's Reading in its Reading line. The lane proceeds under RR-1292; an operator confirm is owed (section 13); undo is a re-pin and rebuild in one commit by the builder.
#9: met by C1. Rows are keyed by element and key, with no option field, and the manifest pins the table and mock sha256 and the version v34. About 55 percent of the rows are legacy, so the manifest is a shrink-only ratchet with table-governed table rows, mock_only rows and pins.
#10: met by C1. The red cases are a planted binding with no row and a planted mismatched pin, with red, planted and green evidence in C1. RS-14 bites on the extract's recorded table sha and on the extract's own sha; the signed table file is outside the repo, so nothing in the repo re-hashes it after the fact; the builder does, once, when it builds.
#11: met by C1. The ad rows ad_position_1 to ad_position_4 name the table's Ad slot (ruled, ad) row and equal caller_resolved_slots.
#12: met by section 8.

## 10. Seat questions (pasted unchanged from standard section 3; answers are the seat files; GROUNDER-PLAN.md rules them)
Integration: instruments section 4 and A2-READERS-tool-2.out; answers docs/reports/reviews/task-561/seat-integration-1.md.
Reality check: instruments report-schema.mjs and its outputs, report-page.json and report-v2.decl.json, plus --dry-report; real stored data read only; answers docs/reports/reviews/task-561/seat-reality-check-1.md.
Regression: question, what earlier decisions and tests does this card's change touch or contradict (the RS gates, the mcfront-proof copy, the hook order, the register notes)? Instruments report-schema.mjs, the .husky hook files and the Spec 135 register; answers docs/reports/reviews/task-561/seat-regression-1.md.
Parts shaped only for this card (integration item 7): the above-or-side rule for unbound keys, the three label-data group assignments, the throwaway builder, and the extract file name pinned to v34. A re-pin by the builder keeps existing owners and legacy_max, or is by hand with the re-pin flag; the next mock round (v35) adds a new extract file name and moves the pins and KEY_EXTRACT_PATH in one commit by the builder.

## 11. Lane steps
- Follow commit order C0, C1, C2 (after task-563 folds), then station, output review, C3 if needed, and close.
- A fix made after the output review lands with its red and green evidence in ONE commit. No fix lands without both.
- Re-run the builder only by its lane-folder script. A table re-pin (a new signed sha) is one commit by the same builder.

## 12. Where the plan settles for less than an acceptance line (ruled in GROUNDER-PLAN.md)
(i) AC #4 M4, not met in part: about 78 of the 93 field pairs are legacy field rows naming decl:<path>, not a field-table row or a page-text key, because the signed table prints a field only for the size, above and side, and cost elements; lot_details (15 field pairs) has no field in the table at all. The route is an operator re-print (section 13).
(ii) Scope of RS-14: the plan grounder rules that the card's page-table binding clause is read under AC #9 (rows keyed by one of the 12 standard elements), so RS-14 governs bindings of parts in those elements; A4 2(b) (A4-SCOPE-RULING.txt:25-32) reads: RS-14 checks only the bindings of parts in the 12 standard elements, found through standard.elements. The bindings outside them, measured at 73 parts (61 distinct section and key pairs) by the seat in the sections address, summary, title page, lot_size_entered, house_details, legal, footer and sheet, are owed to task-564 and task-565; the builder prints the figure and the earlier 87 is dropped as unreproduced. Undo: A4's undo, add the legacy rows (about 15,000 to 20,000 bytes).
(iii) AC #3 M3: --check has no FAIL with RS-13 at WARN (12); the RS-13 strict half is vacuous because accepted is empty, ticked as vacuous until the first accepted option.
(iv) Card sentence "refuses a manifest whose pinned sha differs from the signed field table": RS-14 compares the pin with the extract's recorded table sha and the extract's own bytes in every tree, the proof copy included; the signed file itself is re-hashed only by the builder, once.
(v) RR-1276: the signed table prints only the first six keys of each list; the builder prints the sum of the (+N) hidden totals; a key behind (+N) is legacy even where the mock shows it, because only the printed key can name a signed table row, and the manifest comment says so.
(vi) The manifest rests on a key extract of the signed table, not the table file.

## 13. Operator-only items (none blocks the lane; RR-1292)
1. Confirm that RR-1303's sign-off covers FIELD-TABLE-v34.md at sha256 cf2a3c8cb1c3e196459d708123e68cd9451aadb5c3f514acd7925394d9befe3f (his words name the mock only; the sha is the Reading). Undo: a re-pin by the builder.
2. Sign or decline a re-print of the field table with every key and field of each list and fields for every element, at a new sha; until then the legacy field rows stay.
3. Only if he wants the table byte copy committed: a written carve-out of FE-48 and standard section 1. Not asked.
The heart-colour note is already on task-567 and task-568 (A4 section 6).

Ids claimed: MF-149

Plan review round 1: 75 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-561/GROUNDER-PLAN.md; triage docs/reports/reviews/task-561/TRIAGE-PLAN.md
integration#1 HIGH folded transition (a) (D3):
integration#2 MED folded lot_size and lot_det
integration#3 MED folded at :413-420 it runs
integration#4 MED folded C2 lands after task-
integration#5 MED folded owner is one of task
reality-check#4 MED folded Expected manifest si
reality-check#7 MED folded a key behind (+N) is
regression#1 MED folded A missing manifest o
regression#2 MED folded No copy of the signe
plan-compliance-agents-s5-1to3#1 HIGH folded Not met for the lega
plan-compliance-agents-s5-1to3#2 HIGH folded the plan grounder ru
plan-compliance-agents-s5-1to3#3 MED folded no table copy, mock
plan-compliance-agents-s7-s11#1 HIGH folded Regression: question
plan-compliance-agents-s7-s11#2 HIGH folded The bindings outside
plan-compliance-agents-s7-s11#3 HIGH folded (AC #4 not met for t
plan-compliance-agents-s7-s11#4 MED folded C0 commits no table
plan-compliance-agents-s7-s11#5 MED folded no runner is called
plan-compliance-agents-s7-s11#6 MED folded met on the Reading.
plan-compliance-inc-1#1 HIGH folded not a field-table ro
plan-compliance-inc-1#2 HIGH folded are owed to task-564
plan-compliance-inc-1#3 HIGH folded No mock text is quot
plan-compliance-inc-1#4 MED folded RS-14 compares the p
plan-compliance-ms-1#1 HIGH folded Met for table rows a
plan-compliance-ms-1#2 HIGH folded The manifest and the
plan-compliance-ms-1#3 HIGH folded Both files hold valu
plan-compliance-ms-1#4 MED folded The sha is named in
plan-compliance-plan-protocol#1 HIGH folded because the signed t
plan-compliance-plan-protocol#2 HIGH folded The manifest and the
plan-compliance-plan-protocol#3 HIGH folded Operator-only items
plan-compliance-plan-protocol#4 HIGH folded RS-14 governs bindin
plan-compliance-plan-protocol#5 MED folded Sources of the refus
plan-compliance-plan-protocol#8 MED folded (iii) AC #3 M3: --ch
plan-compliance-surface-136#1 HIGH folded (vi) The manifest re
plan-compliance-surface-136#2 HIGH folded every string in the
plan-compliance-surface-136#3 HIGH folded those rows name decl
plan-compliance-surface-136#4 MED folded c1-rs14-planted.txt
plan-compliance-surface-136#5 MED folded Undo: A4's undo, add
plan-compliance-surface-136#6 MED folded an operator confirm
plan-compliance-surface-136#7 MED folded the standard is appl
plan-engineering-eng-all#1 MED folded Every planted input
plan-engineering-eng-all#2 MED folded E1b named step, owne
plan-error-paths#1 MED folded the parsed manifest,
plan-error-paths#2 MED folded RS-14 reads only _sc
plan-error-paths#3 MED folded It reads the committ
plan-ux#1 MED folded in the sections addr
plan-ux#2 MED folded RS-14 reads only _sc
plan-ux#3 MED folded Confirm that RR-1303
plan-ux#4 MED folded Legacy majority, pla
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-22 (plan grounder of task-560, MF-148): From task-560 (MF-148): the standard's rule 7 reads 'An option shows only when its switch-on card adds it to the accepted list'. task-560 built ready as the display switch and accepted as the gate of RS-13 and RS-15 (accepted empty hides every option, which RR-1262 does not ask). Proposed wording for the standard's owner: '7. An option shows only when it is in the ready list; its switch-on card proves it and adds it to accepted (RS-13, RS-15); the laneway option (o6) has no switch-on card and stays outside ready (RR-1262, RR-1270 item 4).' Also: the table-to-key map is in standard.$comment; RS-15 states are missing, stale, red, green, stub; o5, o6, o8 are stub until they have an app test page.

Dated note 2026-12-22 (RR-1303, operator, verbatim: "Mock Review (1) concepts title (swiped up) - 5 DESgin Concepts above (2) Bubble heart - 1 Beside the title (3) Bold figure - Figure as the main bubble figures.  Only possible improvements - the heart colour - on brand for the report (b) add more trial material and concepts for the engine - can we also add this later.  Let's sign off on the mock - if you can just include a note to change the heart colour than we are good.  No new mock"): the signed mock is phone report mock v34 (report-phone-v34.html sha256 156fcf3517666d6508df220551318c90dbbc7712daa0a19fbe8effa6f875d076) read with Concepts title 5, Bubble heart 1 and Bold figure 2. Orchestrator reading, reversible: this is his sign-off of that mock's field table, FIELD-TABLE-v34.md sha256 cf2a3c8cb1c3e196459d708123e68cd9451aadb5c3f514acd7925394d9befe3f (lane folder lanes-20261222/mock-phone-report-v34), the precondition of this card.

Dated note 2026-12-22 (from task-560, folded at aae87bd62; output review by Output-Reviewer-R7; ruled list docs/reports/red-evidence/MF-148 and the lane report docs/reports/lanes/2026-12-22/mcadoptgen/REPORT.md): review finding 4 carried here: the evidence file pattern is not read by gate RS-15, and the ad position naming (ad_oN_pK) is fixed only by a comment. The plan for this card says whether RS-14 or the manifest reads either.

2026-12-22 taken on the board at lane launch (lane mcadoptmanifest, worktree /Users/brettpreston_macmini/Buildo-wt-mcadoptmanifest, branch wf2/mcadoptmanifest), RR-0240

2026-12-22 commit 0 (lane mcadoptmanifest): prereg-MF-149-1.json (round 290; totals copied by script from prereg-MF-157-1.json, round 298, the newest prereg on this tip; rules FE-05, FE-18, FE-34 each read RULED by cite-parse isRuled at the parent fde7fef9d, B9 result), docs/reports/panels/MF-149.json and the launch review context context-r2.md. The signed field table FIELD-TABLE-v34.md was re-hashed at launch: sha256 cf2a3c8cb1c3e196459d708123e68cd9451aadb5c3f514acd7925394d9befe3f, equal to the Reading. No table copy is committed.

2026-12-22 C1 (lane mcadoptmanifest): builder docs/reports/lanes/2026-12-22/mcadoptmanifest/build-manifest.mjs read the signed table (sha256 checked equal to cf2a3c8c) and wrote the key extract and the manifest; red evidence first (tests-only commit attempts refused), then RS-14 in report-schema.mjs, the schema page by report-schema.mjs --write, and green.

2026-12-22 C1 green capture (E1 result line): the whole C1 set staged less the evidence files with a message lacking the Task trailer; the pre-commit hook passed (31 files, 1762 tests passed, RS-14 PASS) and then the commit-msg hook (check-backlog-task.mjs, .husky/commit-msg step 5) refused the message, so the hook order is confirmed and the D6 fallback is not needed. Builder counts: 381 rows (table 91, legacy 212, mock_only 78; content 279, field 98, position 4); table pairs by the same-element rule 27 content, 15 field, 1 position; legacy pairs 135 content, 77 field; legacy_max 212; 73 parts outside the 12 elements; hidden (+N) total 658 over 81 lists. mock_only rows 78 against the plan's 57 to 67 (above the plan's high; the builder counts govern).

2026-12-22 C2 (lane mcadoptmanifest): built BEFORE the task-563 fold, a difference from the plan grounder's D7 item 2 (C2 after task-563 folds, rebased), under the orchestrator's order ruling ~/Buildo-scratch/lanes-20261222/adopt561/ORDER-RULING-C2.txt (Order-Grounder-Q4): no board merge and no rebase before this lane's close (Spec 137 section 7.4, the standard is a covered path); the two inserts are anchored on the rule 7 text and the M3 line, separate hunks from task-563's one dated note in section 1, which this lane did not touch. Files: mcadopt-standard.md (two dated lines), Spec 135 FE-34 in-cell note, Spec 136 by generate-surface-handbook.mjs --write (only the fe.34 Status line, +2 to +3 dated notes; surface-rule-map.json rewritten byte-equal). Review inputs wait until the orchestrator says task-563 has folded (fold rule R5). For the output reviewer.

2026-12-22 review inputs (lane mcadoptmanifest): after task-563 folded into the board (912f1bfa0), with no merge into this lane, the single-form review diff (check-lane-close.mjs --review-diff task-561 at 90b938788, 178,075 bytes over 17 files) is saved once as docs/reports/lanes/2026-12-22/mcadoptmanifest/in-out-single.txt beside the TASK file. STATION PASS 90b938788 came first. For the reviewer, the differences from the plan: 381 rows (mock_only 78 above the plan's 57 to 67), the key extract 21,698 B, the C2 spec diff 32,958 B (the FE-34 row rewritten whole), C2 built before the task-563 fold under ORDER-RULING-C2.txt, and the logged choices in the lane REPORT.md.

2026-12-22 output review round 1 (lane mcadoptmanifest): the one separate reviewer's file (Output-Reviewer-P9) saved by save-report (dry run, save, cmp equal; 9961 bytes) as docs/reports/lanes/2026-12-22/mcadoptmanifest/GROUNDER.md: 7 findings CONFIRMED (review#1 MED; review#2, #3, #4, #6 LOW; review#5, #7 NIT), 3 dropped after verifying, 0 CONFLICT. Committed before any fix; all seven are fixed in one fix commit.

2026-12-22 fix of output review round 1 (lane mcadoptmanifest): one fix commit for review#1 to review#7; red first (tests-only commit attempt refused), then the gate closure rules, the region binding with its legacy row (legacy_max 212 to 213 with the prior-pin comment), the manifest comment sentence on AC 4, the per-field grammar lock, the factory case and the full hook lines in the green files. AC 4 is not met in part: 77 of the 92 field pairs bound in the 12 standard elements are legacy rows naming a declaration path, not a signed table row, because the signed table prints a field only for the size, above and side, and cost elements and only the first six keys of each list.

2026-12-22 output review round 1 records (lane mcadoptmanifest): FIX-CHECK.md (Output-Reviewer-P9, 11 Fixed lines at 0d62e7162) saved by save-report (dry run, save, cmp equal); TRIAGE.md: review#1 to review#7 fixed:0d62e7162; STATION.pass of 0d62e7162; SIZE-C3 191,067. check-lane-close.mjs --outcomes: checked 7 ids (single form); its only lines are the five quote-moved lines of fixed findings whose reviewed line the fix changed (re-read at the Reviewed commit by the close).
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
M5: mobile/src 0, src/lib 0, src/components 0 lines added or removed (git diff --numstat fde7fef9d..0d62e7162 -- mobile/src src/lib src/components); generator reused: scripts/analysis/report-schema.mjs (gate RS-14), nothing deleted. Landed: the mock manifest scripts/surfaces/_schema/report-mock-manifest.json (382 rows: table 91, legacy 213, mock_only 78; keyed by standard element and key; pins the mock v34, the signed table sha256 cf2a3c8c as the Reading of RR-1303, and the key extract field-table-v34.keys.json), RS-14 with tests, dated notes on the standard and FE-34, Spec 136 regenerated; work commits b5964dc2c, d92a6af62, 90b938788, fix 0d62e7162; STATION PASS 0d62e7162; hooks green on every commit. AC 4 not met in part: 77 of the 92 field pairs are legacy declaration rows (the signed table prints fields for three elements and six keys a list); AC 3's strict RS-13 half is vacuous (accepted empty). C2 was built before the task-563 fold under ORDER-RULING-C2.txt. The region read (review#6) is the orchestrator's decision under RR-1311, reversible.

Review round 1: 7 fixed, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/lanes/2026-12-22/mcadoptmanifest/GROUNDER.md; triage docs/reports/lanes/2026-12-22/mcadoptmanifest/TRIAGE.md
review#1 MED fixed 0d62e71
review#2 LOW fixed 0d62e71
review#3 LOW fixed 0d62e71
review#4 LOW fixed 0d62e71
review#5 NIT fixed 0d62e71
review#6 LOW fixed 0d62e71
review#7 NIT fixed 0d62e71
<!-- SECTION:FINAL_SUMMARY:END -->
