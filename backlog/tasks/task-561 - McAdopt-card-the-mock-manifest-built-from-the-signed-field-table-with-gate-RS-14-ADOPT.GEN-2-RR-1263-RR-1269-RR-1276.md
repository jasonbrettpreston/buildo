---
id: TASK-561
title: >-
  McAdopt card: the mock manifest built from the signed field table, with gate
  RS-14 (ADOPT.GEN-2; RR-1263, RR-1269, RR-1276)
status: LATER
assignee: []
created_date: '2026-12-22T14:58:00Z'
updated_date: '2026-12-22T22:25:00Z'
labels:
  - LANE-REPORT
  - McFrontend
  - McAdopt
milestone: m-3
dependencies:
  - TASK-560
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

Files: scripts/surfaces/_schema/report-mock-manifest.json, scripts/analysis/report-schema.mjs, src/tests/report-schema.logic.test.ts, src/tests/report-mock-manifest.logic.test.ts, docs/reference/maxbld-report-v2-schema.md, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/mcadopt-standard.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-149-1.json, docs/reports/panels/MF-149.json, docs/reports/red-evidence/MF-149/
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 M1: answered by the plan's trap 15 line and a result line for every part of the standard.
- [ ] #2 M2: not applicable; the manifest and RS-14 change nothing the report draws.
- [ ] #3 M3: the schema check is green with RS-14 added, and RS-13 runs strict for every accepted option.
- [ ] #4 M4: the manifest is the trace itself: every manifest row names its field-table row or page-text key.
- [ ] #5 M5: lines added and removed in the three named source trees are reported (expected none), with the generator named as reused.
- [ ] #6 M6: both seat answers are recorded as finding lines and ruled by the grounder.
- [ ] #7 M7: the manifest holds field keys and sha pins only; no mock label, sample value, page file or trial data is in the diff.
- [ ] #8 The operator's sign-off RR id is quoted in a dated note on this card before the manifest is written.
- [ ] #9 The manifest is keyed by standard element and key, not per option, and pins the field table's sha256 and the mock version.
- [ ] #10 RS-14 refuses a planted binding with no manifest row and a planted mismatched sha, proven red then green.
- [ ] #11 The ad rows ruled (ad) take manifest rows for ad positions 1 to 4.
- [ ] #12 The checklist stages A to F are in the plan (RR-1242).
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
PLAN-561-v1 · task-561 · McAdopt card 3 (ADOPT.GEN-2) · MF-149 · round 290 · lane mcadoptmanifest · type build
Board head read: 8c0654b79141d8644678d312f48643b3d6d154f0 (task-560 folded at aae87bd62). Every file:line below was read at this head. The one exception: the standard (docs/specs/02-web-admin/mcadopt-standard.md) is cited by section heading, not by line, because task-563 (RUNNING) has it on its Files line (trap 4; see CONFLICTS 2).
Domain: Backend/Pipeline (scripts/analysis, scripts/surfaces/_schema) plus doc notes. Execution provider: claude.
The Files line is the Description's Files line, as the A4 ruling section 5 gives it. It is not repeated here.
Not listed there, and exempt under scripts/analysis/rule-lists.json:264 (`docs/reports/lanes/**`): the committed table copy docs/reports/lanes/<launch date>/mcadoptmanifest/FIELD-TABLE-v34.md, the throwaway builder build-manifest.mjs, and the SIZE-Cn.txt readings. All three sit in the same lane folder. This follows the A4 ruling's reading in section 5.

## 1. Sources and what was measured at the head
- Signed table: FIELD-TABLE-v34.md, 46,812 B, sha256 cf2a3c8cb1c3e196459d708123e68cd9451aadb5c3f514acd7925394d9befe3f. I re-hashed it now; it matches the A4 ruling and the card's RR-1303 note. Its real path is ~/Buildo-scratch/lanes-20261222/mock-phone-report-v34/FIELD-TABLE-v34.md, not mcfrontend/small-pages-v9/ (CONFLICTS 1).
- Signed mock: report-phone-v34.html, sha256 156fcf3517666d6508df220551318c90dbbc7712daa0a19fbe8effa6f875d076 (card note RR-1303). The mock version is "v34".
- Mock: ~/Buildo-scratch/lanes-20261222/mock-phone-report-v34/FIELD-TABLE-v34.md "14 options, all measured (0 rows not measured)"
- Mock: ~/Buildo-scratch/lanes-20261222/mock-phone-report-v34/FIELD-TABLE-v34.md "ad rows ruled: 13"
- Mock: ~/Buildo-scratch/lanes-20261222/mock-phone-report-v34/FIELD-TABLE-v34.md "Mock-only keys shown: 81 in 11 groups"
- Ruling: RR-1303 "Let's sign off on the mock"
- Ruling: RR-1276 "the fields by the signed field table"
- Ruling: RR-1287 "each slot's sponsor should come from data per user"
- Page table at the head:
  - The standard block is at scripts/surfaces/_schema/report-page.json:634, ready at :708 (o1, o2, o3, o4, o7, o9 to o13) and accepted at :720 (empty).
  - standard.elements maps 9 elements to role prefixes, lot_size and lot_details to the sections lot_size and lot, and ad to positions ad_position_1 to ad_position_4.
- Bindings under the 12 elements (my node read; this replaces the A4 count marked UNVERIFIED):
  - 255 (element, key) pairs: 162 content pairs over 139 distinct page-text keys, all in page-text.json, and 93 field pairs over 60 distinct fields.
  - About 39 content pairs and 23 field pairs name a key or field that the table shows.
  - No page binding uses any of the 81 mock-only keys, and none of the 81 is in page-text.json. So RS-14 can be green on the real tree.
- The part attribute `key` is the response key the server sends formatted text under (page table $comment). It is not a page-text key. RS-14 checks only `content` and `field`, plus the ad section's `field`.
- Expected manifest size: about 390 rows (255 binding rows, about 75 table-only rows, about 55 mock_only rows, with overlap removed). A4 estimated 275.

## 2. Known traps
Known traps: Spec 137 §7.6 sha256:a3e9643dc17f
1: applies, section 6 C1 and C3: the report-schema.logic test count moves in C1, and again in C3 if a fix lands. No test pins that count. The prereg expected_tests list names T1 to T4 for both commits. The gap-row pin at src/tests/report-schema.logic.test.ts:340 (213) holds, because the page table does not move.
2: applies, section 6 C1 and C2: docs/reference/maxbld-report-v2-schema.md is written by node scripts/analysis/report-schema.mjs --write. docs/specs/02-web-admin/136_mcfrontend_handbook.md is written by node scripts/surfaces/generate-surface-handbook.mjs --write. Both are on the Files line. schema.json, types.ts and sample.json are rewritten byte-equal (trap 9).
3: applies, section 6 commit messages: rows are named in words ("the page schema contract row", "the decisions register"). The only ids are in the trailers Task: task-561 and McFrontend-Task: MF-149.
4: applies, header and CONFLICTS 2: every cite was read at 8c0654b79. The standard is cited by heading only, because task-563, a running lane, changes it.
5: not applicable, no page-table key is added or removed: report-page.json, the response fixtures, the page goldens and the landing sample are untouched.
6: not applicable, the chk3 component glob is src/components/report/** (src/tests/policy-checks-chk5.logic.test.ts:21) and this card adds no file under it.
7: applies, section 4: every red test and pin was found by grep from A2-READERS-tool-2.out and named. None is re-pinned. The new cases are listed in section 5.3.
8: applies, section 5.2: RS-14 reads the manifest from scripts/surfaces/_schema at every --check, --write and loadInputs call. It reads the table copy by glob under docs/reports/lanes. That copy has bytes only in a full tree; it is absent in the mcfront-proof copy, whose COPY list is at src/tests/surfaces/mcfront-proof.infra.test.ts:49-58.
9: applies, section 6 C1: the schema page's other members (maxbld-report-v2.schema.json, .types.ts, .sample.json) carry over unchanged. Their named writer is report-schema.mjs --write, and the --check drift test at src/tests/report-schema.logic.test.ts:55-58 proves it.
10: applies, Description: the Files line is written once, in the Description.
11: applies, section 6 close: the panel record's output and verdict, the station, the reviewer file and the round records are each written once, last. A re-issued record takes the next number.
12: not applicable, the card draws nothing: no screen, layout, 375px or tablet change; the manifest and RS-14 are schema data and a gate.
13: applies, section 5.2: the only no-value text is the RS-14 gate note "table not in this tree", from A4 ruling section 2(a). It is held on the gate object and never rendered.
14: applies, section 5.5: the task-560 fold carried review finding 4 (the evidence file pattern, and the ad position naming ad_oN_pK) and the owed rule 7 wording. Both are answered there.
15: applies, sections 8 to 11: the standard is applied whole. The mock is the standard, both seat questions are given with their instruments, checklist A to F has result lines, and M1 to M7 are answered.

## 3. Failure paths
null: applies, section 5.2: readManifest returns null for an absent manifest, and RS-14 then FAILs "manifest missing"; loadInputs never throws for it. A table row's owner is null and is legal; a legacy row with a null owner FAILs.
link expired: not applicable, this card reads repo files only; it has no link, signed URL or cached link that could lapse.
request fails: not applicable, RS-14 is deterministic file reading with no network, no DB and no served request (report-schema.mjs:32).
row absent: applies, sections 5.2 and 5.3: a binding with no manifest row FAILs RS-14 (the core red). An absent table copy is a PASS with a note, which covers the proof copy (A4 ruling 2(a)).
user not entitled: not applicable, no user, entitlement or served data is read or written; the gate runs at commit and test time only.
Reduce Motion: not applicable, nothing is drawn or animated; the manifest and RS-14 change nothing the report draws (M2).
read error: applies, section 5.2: an unparsable manifest or table copy raises the named ReportSchemaError, the same form as readPage at report-schema.mjs:134-136. The CLI then exits 2 (:986-989).
Database: adds no table, the card adds schema data in a JSON file and one gate in a generator; no migration and no DB read.

## 4. Readers (plan-readers on the Files line at the folded head; A2-READERS-tool-2.out)
Changed (on the Files line): scripts/analysis/report-schema.mjs, src/tests/report-schema.logic.test.ts, docs/reference/maxbld-report-v2-schema.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/mcadopt-standard.md.
Importers:
.husky/pre-commit-checks.sh: not changed, it runs report-schema.mjs --check (:35) on the full disk tree; the manifest, RS-14 and the regenerated schema page land together in C1, so the check stays green.
scripts/analysis/gates/rule-map.mjs: not changed, it reads Spec 136 line ids as text; the regenerated fe.34 line changes only its note count from +2 to +3 dated notes.
scripts/analysis/mcbylaws/mcbylaws-queue-check.mjs: not changed, it reads FE row ids and status words in Spec 135; the in-cell note keeps six cells and the RULED status.
scripts/surfaces/generate-surface-handbook.mjs: not changed, it is the writer of Spec 136 and counts dated notes at :146; it is run with --write in C2.
Test:
src/tests/surfaces/report-image-select.logic.test.ts: not changed, it imports loadInputs (:14) on the real root, where the manifest and table copy exist; the new inputs are plain JSON and do not throw.
Golden folders:
mobile/__tests__/fixtures/surfaces/: not changed, the goldens are copied by the mcfront-proof copy (:57); no binding, page table or fingerprint file moves.
src/tests/fixtures/report-page/: not changed, the page and props goldens are read at backlog-fold:84 and hooks-composition:715; report-page.json and FP_FILES (scripts/surfaces/report-checks.mjs:22-28) do not move.
src/tests/fixtures/surfaces/: not changed, the surface goldens are copied by mcfront-proof and surface-validate; the manifest is not in FP_FILES and no declared field changes.
src/tests/fixtures/mcbylaws-gate/gate-driver.mjs: not changed, it drives the frontend gate over Spec 135 text; an in-cell note keeps the row parse.
Count or pin:
src/tests/backlog/backlog-fold.logic.test.ts: not changed, at :99 it writes a stub report-schema.mjs into a temp board; it never runs the real gate.
src/tests/hooks-composition.infra.test.ts: not changed, :350 is a string in the command list; the hook command does not change.
src/tests/mcbylaws-frontend.logic.test.ts: not changed, at :279, :347, :432 and :439 it writes synthetic registers or names the path as a protected path; nothing reads the FE-34 cell.
src/tests/mcbylaws-gate.logic.test.ts: not changed, at :566 it writes a synthetic FE register into a temp repo; the real FE-34 text is not read.
src/tests/spec-notes-1b.logic.test.ts: not changed, it reads named earlier notes in Spec 135 by text; it does not touch FE-34 or count notes.
src/tests/surfaces/contract-binding.logic.test.ts: not changed, at :27 it checks RS-1 only through loadInputs and evaluate, and at :151 it parses register rows for status and locks, which the in-cell note does not alter.
src/tests/surfaces/handbook-rule-map.logic.test.ts: not changed, :494 pins the handbook path; FE-34 in CLIPPED_TODAY (:106) is about the Ruling cell headline, while the note goes in the Status cell.
src/tests/surfaces/mcadopt-cards.logic.test.ts: not changed, the stems at :27 stay in the Description and the Standard line stays alone; COPY_MARKERS (:20) are not written into any other file.
src/tests/surfaces/mcfront-proof.infra.test.ts: not changed, COPY (:49-58) copies scripts/surfaces, so the manifest comes along, and leaves out the lanes folder, so RS-14 passes on an absent table copy; RS-14 renders the same row either way (section 5.2), so the copied schema page shows no drift under surface-validate --check.
src/tests/surfaces/register-locks-resolve.infra.test.ts: not changed, it matches the FE row head and resolves Lock tokens; the note adds no Lock token and keeps the row head.
src/tests/surfaces/render-smoke.logic.test.ts: not changed, at :161 it parses register rows for status and locks only; the FE-34 status and locks are unchanged.
src/tests/surfaces/report-binding.logic.test.ts: not changed, at :16-44 it evaluates RS-1 through loadInputs on the real root and lists report-schema.mjs among the seed-side files by name.
src/tests/surfaces/report-bylaw-results-source.logic.test.ts: not changed, at :27 it calls loadInputs and evaluate and reads one named earlier gate; RS-14 is a new entry it does not look at.
src/tests/surfaces/report-footer-date.logic.test.ts: not changed, at :30 it calls loadInputs and evaluate and reads a named earlier gate only; the added gate entry is ignored.
src/tests/surfaces/report-generator-fields.logic.test.ts: not changed, at :235-237 it runs --check on the committed tree expecting status 0 and no FAIL, which C1 keeps; :234 is a case title only.
src/tests/surfaces/report-neighbourhood-source.logic.test.ts: not changed, at :37 it calls loadInputs and evaluate and reads a named earlier gate; :125 reads the v21 golden, which does not move.
src/tests/surfaces/report-neighbours-source.logic.test.ts: not changed, :20 is the generator path constant; it checks the coa_neighbours gate, which this card does not touch.
src/tests/surfaces/rules-acc-notes.logic.test.ts: not changed, at :19 it reads Spec 135 text for named notes; it does not count notes or read FE-34.
src/tests/surfaces/spec-paths.infra.test.ts: not changed, :13-14 pin the Spec 135 and 136 paths, which keep their names and locations.
src/tests/surfaces/surface-validate.infra.test.ts: not changed, at :26 it writes stub generators into a fixture root; it never runs the real report-schema gate.
src/tests/surfaces/surface-validate.logic.test.ts: not changed, at :23 and :52 it stubs report-schema (:147 stubs a FAIL); its pin row in pin-tests.mjs:33 holds.
scripts/hooks/pin-tests.mjs: not changed, the scripts/surfaces/ prefix (:34) already covers the manifest, and the pin rows :33, :53 and :58 name tests that do not move.
Other readers checked by grep:
src/tests/surfaces/option-literal-scan.logic.test.ts: not changed, it scans only src/lib, src/components, src/app and mobile/src (:15); scripts/ is out of scope.
scripts/analysis/report-compare.mjs: not changed, ELEMENT_MAP (:83) and DEFAULT_SHA_EXCLUDES (:170) are not read by RS-14; the manifest is not in the drawn sha.
src/tests/surfaces/scratch-mocks-not-in-repo.logic.test.ts: not changed, it scans paths and pinned hashes repo-wide and markers under mobile/, src/ and scripts/ only; the table copy name and sha are not barred, and the manifest holds no marker.

## 5. Design
5.1 The manifest (scripts/surfaces/_schema/report-mock-manifest.json)
- Top-level keys:
  - $comment: provenance, RR-1303, A4 ruling.
  - version: 1.
  - mock: { version "v34", file "report-phone-v34.html", sha256 156fcf35... }.
  - field_table: { name "FIELD-TABLE-v34.md", sha256 cf2a3c8c... }.
  - table_groups: the machine form of the prose map in report-page.json standard.$comment, plus the three label-data groups ruled in A4 2(c): bubble to title, chips to title, blueprints to concepts.
  - legacy_max: the integer count of legacy rows at build.
  - rows.
- Rows: one per line, sorted by element then key. Each row has exactly the closed fields element, key, status, source and owner.
  - element is one of the 12 STANDARD_ELEMENTS (report-schema.mjs:180).
  - key is a page-text key, a declaration field or an ad position.
  - status is one of table, legacy or mock_only.
- table rows:
  - source "FIELD-TABLE-v34.md <option-id> · <element group>": the first table row whose Keys or fields column shows the key (M4).
  - owner is null.
- legacy rows:
  - source "page-text:<key>" for a content binding.
  - source "decl:<field path>" for a field binding (see section 12, item i).
  - owner is one of task-564 to task-568. My reading: concepts to task-567, ad to task-566, lot_size and lot_details to task-564, every other option element to task-566. The undo is one field in the builder.
- mock_only rows:
  - source "FIELD-TABLE-v34.md mock-only keys · <group>".
  - owner is the adopting card.
  - They have no text and no sample value. RS-14 refuses a binding to one.
- Ad rows:
  - ad_position_1 to ad_position_4, each a table row naming the table's Ad slot row.
  - sponsored_label and ad.opens_advertiser_s_site get table and mock_only rows respectively.
  - The six v33.ad.* keys get no rows (RR-1287).
- No row has an option field. No concept, model or plan-sheet row exists (RR-1295, RR-1296 stand-in).
- above_side keys:
  - A key bound on the page takes the page's element.
  - An unbound key goes to side if it holds "side", else to above. This rule is recorded in table_groups.
- A key that is both shown in a row and listed mock-only is mock_only.
- The closure set: the Keys and fields columns of the 154 option rows, plus the mock-only lists with their group tags.
  - It excludes the group other (report.add, report.inside, report.m, shell.*; see CONFLICTS 4).
  - It excludes v33.ad.*.
  - It excludes keys named only in the callout sections (v31.fit_of_max, v31.save_concept_named), which are not in the 11 element groups.
- Keys hidden behind a "(+N)" are not shown, so they cannot be table rows; a bound one is legacy (section 12, item v).
- Builder: docs/reports/lanes/<date>/mcadoptmanifest/build-manifest.mjs, committed and exempt.
  - Inputs, repo files only: the committed table copy, report-page.json, page-text.json and report-v2.decl.json.
  - It reads no mock page file, no labels/ft34.json and no trial data.
  - It prints its counts (rows by status, legacy_max) into the lane NEXT.md.
5.2 RS-14 (scripts/analysis/report-schema.mjs)
- Header gate list (:27-32) gains "RS-14 the mock manifest". The line is rewritten, and priced twice.
- New exports:
  - MANIFEST_PATH.
  - readManifest(root): null when the file is absent, a named error when unparsable.
  - readFieldTable(root, name): every docs/reports/lanes/*/*/<name> file as { file, sha256 } over raw bytes, [] when the folder or file is absent, a named error when unreadable. It walks the folder the way readEvidence does (:199-220).
  - elementBindings(page, elements): every (element, kind, key, section) from content and field of the parts. Role elements match through roleMatches (:222), the same matching standardCells uses (:228-245). Page-section elements use their section's parts. The ad element uses the ad sections' field.
- loadInputs (:139-175) gains manifest and fieldTable, both plain JSON.
- Gate RS-14 is pushed after RS-13 (:598) and before RS-15. It FAILs on each of these, each as one named line:
  - The manifest is missing.
  - A shape breach: a top key, the closed row fields, a status, an unknown element, a duplicate (element, key), a legacy row without a task-564 to task-568 owner, or more legacy rows than legacy_max.
  - A table copy whose sha256 differs from field_table.sha256: "<file>: sha256 <x> differs from the manifest pin <y>".
  - A binding with no row: "<section>: <element> binding <key> has no manifest row".
  - A binding to a mock_only row: "<section>: <element> binding <key> names a mock_only row".
  - A legacy row that no binding uses (stale): "legacy row <element>/<key> is bound by no page part".
- An absent table copy PASSes. The gate object then carries notes: ["table not in this tree"], with failing [] and warnings [].
- The rendered row (render :885) prints only id, state, question, failing and the warnings count. RS-14 never warns, so the schema page is byte-identical with or without the lanes copy. This is required because the mcfront-proof copy runs report-schema.mjs --check through scripts/surfaces/surface-validate.mjs:27 against the copied page.
- Option literals: none, so the option-literal scan is unaffected.
5.3 Tests
- src/tests/report-schema.logic.test.ts, new describe 'RS-14 the mock manifest (MF-149 C1)', about 9 cases:
  - The committed tree PASSes with no notes, and the lanes copy exists with the pinned sha. This is the real-tree bite the A4 ruling asks for, because the proof copy cannot give it.
  - RED: a planted o1 part {role:'size.label', content:'zz.planted'} is refused with no row.
  - RED: a planted field zz_field is refused.
  - RED: field_table.sha256 set to 64 zeros is refused as differs.
  - RED: a binding to v32.build in concepts is refused as mock_only.
  - RED: a stale legacy row, a legacy count over legacy_max, an ownerless legacy row, an unknown status and an extra row field are each refused.
  - An absent copy (fieldTable = []) PASSes with the note, and render gives identical markdown with and without the copy.
  - A null manifest FAILs without a throw.
  - readManifest and readFieldTable on an empty temp dir return null and [], and an unparsable manifest gives the named error.
- src/tests/report-mock-manifest.logic.test.ts (new, SPEC LINK to the standard and FE-34):
  - Shape and closed fields.
  - Keyed by element and key; no option field.
  - The mock and table pins equal RR-1303.
  - Two-way closure against the committed table copy.
  - Every table row's key and source row are found in the table text.
  - Legacy count pinned shrink-only (a prior-pin comment on each change).
  - Legacy sources resolve in page-text.json or the declaration.
  - Mock_only keys are in the table's mock-only lists.
  - The ad rows equal ad-contract.json caller_resolved_slots, and no v33.ad.* row exists.
  - M7 scan: none of the quoted mock-only texts or the unkeyed sample strings in the table (for example the sample sponsor names) appears in the manifest text.
  - table_groups: each pair appears in standard.$comment.
  - RED: planted copies of the manifest for each check.
5.4 Spec notes (C2)
- mcadopt-standard.md: one new line after rule 7 in section 2, "Dated note 2026-12-22 (M-246, prior text kept; MF-149 · McFrontend queue · lane mcadoptmanifest, task-561; ...)". It carries:
  - the task-560 rule 7 wording, quoted verbatim from the card note;
  - RR-1270 item 4, quoted verbatim by the quote tool;
  - the A4 M3 line: "M3: report-schema.mjs --check is green; once ADOPT.GEN-2 has landed, RS-14 holds for the 12 standard elements' bindings."
  - It is a new line, so prior text is kept.
- 135 FE-34 (line 56, 3,279 B): an in-cell dated note at the end of the Status cell. It names the manifest, RS-14, the closed statuses and RR-1303. It has no bar, no Lock token and status unchanged.
- 136 is regenerated: the fe.34 line goes from "+2 dated notes" to "+3" (line 134). Resolved from the A4 UNVERIFIED: 136 does move. surface-rule-map.json holds no note count and does not move.
5.5 Task-560 review finding 4 (carried)
- RS-14 does not read the evidence file pattern (EVIDENCE_RE at :194, RS-15's). The manifest does not read the ad_oN_pK section naming either: ad rows are keyed by the position field ad_position_K, and RS-14 reads the ad section's field binding, never its id.
- So the ad_oN_pK naming stays fixed only by the standard.$comment comment until task-566 draws those sections. The evidence pattern stays RS-15's.
- No change is made here. Both stay with their owners: RS-15 (task-560's piled item) and task-566.

## 6. Commits, in order
Each commit carries the trailers Task: task-561 and McFrontend-Task: MF-149. Messages name rows in words.
How red evidence is made: a commit attempt with only the test file(s) and the task file staged, made before the source edits exist on disk. The pre-commit related run refuses it. The run's output is saved as red evidence. No runner is called directly.
How green evidence is made: a commit attempt with the whole set staged and a message without the Task trailer. The pre-commit hook runs green; then .husky/commit-msg:5 (check-backlog-task) refuses the message. The saved run is staged, and the commit is made with the full message. This lets red and green land in the commit they prove. The hook order is to be confirmed at E1 (UNVERIFIED).
Size reading after each commit: node scripts/hooks/check-lane-close.mjs --review-diff task-561 | wc -c, saved under docs/reports/lanes/<date>/mcadoptmanifest/.
C0 (records)
- Files: prereg-MF-149-1.json (round 290; rules FE-05, FE-18, FE-34, each read RULED by cite-parse isRuled at the parent; expected_tests T1 RS-14 and T2 the manifest), docs/reports/panels/MF-149.json (plan written, output empty until close), the task file.
- Exempt files: docs/reports/lanes/<date>/mcadoptmanifest/FIELD-TABLE-v34.md, a byte copy whose sha is checked equal to cf2a3c8c before commit.
- It lands alone, before any scripts/surfaces path moves: cite-arms reads the prereg at the parent, and panel.mjs:10-13 reads the record in the commit's own tree.
- Red: none (records only).
- Reading: expected 9,700, high 11,000, saved as SIZE-C0.txt.
C1 (the manifest and RS-14, one commit as A4 section 4 rules)
- Files: scripts/surfaces/_schema/report-mock-manifest.json (builder output), scripts/analysis/report-schema.mjs, src/tests/report-schema.logic.test.ts, src/tests/report-mock-manifest.logic.test.ts, docs/reference/maxbld-report-v2-schema.md (one new RS-14 row; written by --write), docs/reports/red-evidence/MF-149/c1-rs14-red.txt, c1-rs14-green.txt, c1-manifest-red.txt, c1-manifest-green.txt.
- Exempt files: build-manifest.mjs.
- Red: a commit attempt with only the two tests and the task file staged. The RS-14 cases are expected to fail with "no gate RS-14" or "RS.readManifest is not a function", and the manifest test with ENOENT on the manifest.
- Green: as described above.
- B2 run order: build-manifest.mjs, then report-schema.mjs --write, then --check. Every file written is named. An off-list write is restored and named.
- Reading: expected 113,700, high 155,700, saved as SIZE-C1.txt.
C2 (spec notes)
- Files: mcadopt-standard.md (one new line), 135 (FE-34 in-cell note), 136 (generate-surface-handbook.mjs --write).
- Red: none. These are dated notes with no id row; the handbook-rule-map lock and --check are green.
- It lands after task-563 folds, or after a re-read of the standard at launch (CONFLICTS 2).
- Reading: expected 123,200, high 166,800, saved as SIZE-C2.txt.
Station, then the output review: one separate reviewer, with the reviewer file committed before any fix (E3).
C3 (only if the output review finds a fix)
- The fix, its test and its red and green evidence land in ONE commit: docs/reports/red-evidence/MF-149/c3-<name>-red.txt and -green.txt, made as described above. No fix lands without both.
- Reading: expected 131,200, high 180,800, saved as SIZE-C3.txt.
Close
- The panel output and verdict are written once, last (the file is new in the range, so it counts once at its final size).
- Then the station, close, the fold dry run and the fold by the tool (E5).

## 7. Size (bytes of review diff; lanes folder exempt; stop 230,000)
| Row | Commit | Expected | High |
|---|---|---|---|
| Prereg (new file) | C0 | 6,800 | 7,500 |
| Panel record (new file, final size) | C0/close | 2,900 | 3,500 |
| Manifest, about 390 rows at about 150 B each | C1 | 60,000 | 85,000 |
| RS-14 code plus header lines (rewritten lines count twice) | C1 | 9,000 | 13,000 |
| Schema page RS-14 row | C1 | 400 | 700 |
| Tests, two files (plan 19,000 x 1.4) | C1 | 26,600 | 36,000 |
| Evidence, 4 files at 2,000 / 2,500 | C1 | 8,000 | 10,000 |
| 135 FE-34 line rewritten whole (3,279 x 2 + 1,300 note) | C2 | 7,900 | 8,600 |
| Standard note line (new) | C2 | 1,400 | 2,200 |
| 136 fe.34 status line (x 2) | C2 | 200 | 300 |
| Fix commit: code and test, plus 2 evidence files | C3 | 8,000 | 14,000 |
| Card file, if the close counts it (UNVERIFIED) | all | 0 | 3,000 |
| **Total** | | **131,200** | **183,800** |
- Records band (prereg, panel, all evidence): expected 21,700, high 28,000. Each item is priced where it lands.
- Stop and report: any saved reading above 200,000, or the C1 reading above 165,000.
- The stop itself is 230,000. The high leaves 46,200 under it, so no split (RR-1238, RR-1221).
- Registered: expected about 206,000. This plan's expected figure is lower because the table is exempt.

## 8. Checklist A to F (standard section 4)
A1 done: A1-SIZE-AND-DRAFT-FILES.txt (/Users/brettpreston_macmini/Buildo-scratch/lanes-20261222/adopt561/A1-SIZE-AND-DRAFT-FILES.txt). Result: registered stop 230,000, no split. Re-priced in section 7: high 183,800.
A2 done: A2-READERS-tool-2.out (/Users/brettpreston_macmini/Buildo-scratch/lanes-20261222/adopt561/A2-READERS-tool-2.out), plan-readers at the folded head, exit 0, 654 lines. Result: every reader named in section 4.
A3 done (planner, read at the head): ~/Buildo-scratch/ids holds MF-149 and round-290. No prereg-MF-149-*, panels/MF-149.json or red-evidence/MF-149 exists at 8c0654b79, and no prereg holds round 290. Result: free.
A4 done: A4-SCOPE-RULING.txt (/Users/brettpreston_macmini/Buildo-scratch/lanes-20261222/adopt561/A4-SCOPE-RULING.txt). Result: scope, Files line and notes ruled; no operator item; CONFLICTS 3 and 4 are for the grounder.
A5 named step, owner orchestrator. Result line owed: whether the 7.6 trap texts change before this plan is posted. The plan carries sha256:a3e9643dc17f.
B1 done, section 4. Result: every not-changed reader was traced by reading. Folder lines are used only for the four golden folders, each with one reason.
B2 done, section 6 C1 and C2. Result: run order build-manifest, then report-schema --write, then --check; generate-surface-handbook --write; every file written named.
B3 done, Description. Result: plain paths and both generated outputs. No new spec path, so no system map change. No queue file.
B4 done, section 6. Result: the RS-14 and manifest test, the code and the red and green evidence are in C1. The id appears only in the trailer.
B5 done, section 7. Result: expected 131,200, high 183,800, stop 230,000, stop and report at 200,000.
B6 not applicable: no migration and no DB step.
B7 done, sections 2 and 3. Result: 15 trap lines and 7 failure lines in the tool's form.
B8 done. Result: no queue-file or card-file cite in this plan.
B9 named step, owner lane at C0. Result line owed: FE-05, FE-18 and FE-34 read RULED (A4 2(f) reads them RULED in Spec 135; isRuled is re-run at the C0 parent).
B10 not applicable: no migration.
C1 named step, owner orchestrator: measure the real lens prompt before the first run and set the bound once.
C2 named step, owner orchestrator: plan-readers, then the plan-prep review dry run, then the real run. The Ruling quotes sit under ## RR-NNNN ( headings (checked: RR-1276, RR-1287 and RR-1303 have headings).
C3 named step, owner orchestrator: seats asked as in standard section 3, with the integration seat given every file and test in section 4.
C4 named step, owner grounder: rule every finding before any fold, with the cite rules in full in the brief.
C5 named step, owner planner: one fold, replacing text, with the plan length recorded before and after.
C6 named step, owner orchestrator: a plan edit wipes the review block, so the post step is run again.
D1 to D5 named steps, owner orchestrator: queue row before the final re-issue; card notes before the fold check; fold check and re-issue; save by dry run then for real; name scan of the brief; launch dry run, launch, one Agent call with the BRIEF-FILE line.
E1 named step, owner lane: copy this checklist into NEXT.md, a wide related test run at the first edit, and confirm the commit-msg hook order for green capture.
E2 named step, owner lane: an off-list path, a reading over 200,000 or a contradiction goes to the grounder; the lane goes on.
E3 named step, owner lane: station before the output review; the reviewer file committed before any fix.
E4 named step, owner lane: reviewer brief with the close rules in full and the fix commit's files from git; a re-issued record takes the next number.
E5 named step, owner lane: close, fold dry run, fold by the tool, queue row BUILT, station on the board, push check, push line.
E6 named step, owner lane and orchestrator: after the push line, no board write until he has pushed.
F1 named step, owner lane: counts come from files (builder counts, SIZE-Cn.txt, git numstat). Nothing is called done without its result line. Unverified items are marked.

## 9. Acceptance lines
#1 M1: met by trap 15 (section 2) and sections 8 to 11, which apply the standard whole.
#2 M2: not applicable. The card draws nothing.
#3 M3: met by C1. --check is green with RS-14. RS-13 is strict for every accepted option, but accepted is empty and the card touches no option (section 12, item iii).
#4 M4: met for table rows (each names its table row) and legacy content rows (page-text key). Legacy field rows fall short (section 12, item i).
#5 M5: lines added and removed in mobile/src, src/lib and src/components are expected 0/0, reported from git diff --numstat at close. The generator reused is report-schema.mjs; nothing is deleted.
#6 M6: section 10. Owner: the grounder rules.
#7 M7: met in the review diff. The manifest holds keys and sha pins only, proven by the M7 scan in the manifest test. The lanes table copy is the one exception (CONFLICTS 3).
#8: already met. The card's dated note quotes RR-1303 verbatim, before any manifest.
#9: met by C1. Rows are keyed by element and key, with no option field, and the manifest pins the table and mock sha256 and the version v34.
#10: met by C1. The red cases are a planted binding with no row and a planted mismatched sha, with red and green evidence in C1.
#11: met by C1. The ad rows ad_position_1 to ad_position_4 name the table's Ad slot (ruled, ad) row and equal caller_resolved_slots.
#12: met by section 8.

## 10. Seat questions (pasted unchanged from standard section 3 at plan review; answers recorded as finding lines; the grounder rules)
Integration instruments: section 4 and A2-READERS-tool-2.out.
- Expected backward finding: every reader is changed or named not changed.
- Expected forward findings:
  - legacy rows are shaped for task-564 to task-568 to delete or re-key;
  - mock_only rows are for task-565, task-567 and task-568;
  - the ad rows are for task-566.
  - The one part shaped only for this card is the absent-table PASS for the proof copy, owed to task-278.
Reality check instruments: report-schema.mjs and its outputs, report-page.json and report-v2.decl.json, plus --dry-report. Real stored data is read only.
- Expected first answer: the card shows no field.
- The manifest's 21 table field pairs and its legacy field rows name declaration fields that RS-1 already checks.
- Expected second answer: not applicable, nothing shown.

## 11. Lane steps
- Follow commit order C0, C1, C2, then station, output review, C3 if needed, and close.
- A fix made after the output review lands with its red and green evidence in ONE commit. No fix lands without both.
- Re-run the builder only by its lane-folder script. A table re-pin (the A4 undo) is one commit by the same builder.

## 12. Where the plan settles for less than an acceptance line (for the grounder to rule)
(i) AC #4 M4: legacy field rows (about 70 of the 93 field pairs) name a declaration field (decl:<path>), not a field-table row or a page-text key. The table shows a field only in its first few listed fields, and the lot facts not at all.
(ii) Card sentence on RS-14 (and AC #10's scope): RS-14 checks only bindings under the 12 standard elements (A4 2(b)). The 87 other bindings (address, summary, footer, legal, house_details, sheet) are not checked; they are owed to task-564 and task-565.
(iii) AC #3 M3: "RS-13 runs strict for every accepted option" holds vacuously, because accepted is empty.
(iv) Card sentence "refuses a manifest whose pinned sha differs from the signed field table": in a tree without the lanes folder (the mcfront-proof copy) the sha check cannot bite, and RS-14 passes with a note. The bite is on the real tree, in the pre-commit --check and the logic test.
(v) "Fields come from the signed table" (RR-1276): only keys the table actually prints can be table rows. Keys behind "(+N)" are legacy, even where the mock shows them.

## 13. Operator-only items
None. The heart-colour note is already on task-567 and task-568 (A4 section 6).

Ids claimed: MF-149
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-22 (plan grounder of task-560, MF-148): From task-560 (MF-148): the standard's rule 7 reads 'An option shows only when its switch-on card adds it to the accepted list'. task-560 built ready as the display switch and accepted as the gate of RS-13 and RS-15 (accepted empty hides every option, which RR-1262 does not ask). Proposed wording for the standard's owner: '7. An option shows only when it is in the ready list; its switch-on card proves it and adds it to accepted (RS-13, RS-15); the laneway option (o6) has no switch-on card and stays outside ready (RR-1262, RR-1270 item 4).' Also: the table-to-key map is in standard.$comment; RS-15 states are missing, stale, red, green, stub; o5, o6, o8 are stub until they have an app test page.

Dated note 2026-12-22 (RR-1303, operator, verbatim: "Mock Review (1) concepts title (swiped up) - 5 DESgin Concepts above (2) Bubble heart - 1 Beside the title (3) Bold figure - Figure as the main bubble figures.  Only possible improvements - the heart colour - on brand for the report (b) add more trial material and concepts for the engine - can we also add this later.  Let's sign off on the mock - if you can just include a note to change the heart colour than we are good.  No new mock"): the signed mock is phone report mock v34 (report-phone-v34.html sha256 156fcf3517666d6508df220551318c90dbbc7712daa0a19fbe8effa6f875d076) read with Concepts title 5, Bubble heart 1 and Bold figure 2. Orchestrator reading, reversible: this is his sign-off of that mock's field table, FIELD-TABLE-v34.md sha256 cf2a3c8cb1c3e196459d708123e68cd9451aadb5c3f514acd7925394d9befe3f (lane folder lanes-20261222/mock-phone-report-v34), the precondition of this card.

Dated note 2026-12-22 (from task-560, folded at aae87bd62; output review by Output-Reviewer-R7; ruled list docs/reports/red-evidence/MF-148 and the lane report docs/reports/lanes/2026-12-22/mcadoptgen/REPORT.md): review finding 4 carried here: the evidence file pattern is not read by gate RS-15, and the ad position naming (ad_oN_pK) is fixed only by a comment. The plan for this card says whether RS-14 or the manifest reads either.
<!-- SECTION:NOTES:END -->
