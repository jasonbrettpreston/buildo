# Review context for task-561 (no plan id) written 2026-12-22 by backlog-brief.mjs (round 1)

## Task
task-561 McAdopt card: the mock manifest built from the signed field table, with gate RS-14 (ADOPT.GEN-2; RR-1263, RR-1269, RR-1276)
status: LATER · milestone: m-3 · assignee: none · labels: LANE-REPORT, McFrontend, McAdopt

## Description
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

## Acceptance criteria
- #1 M1: answered by the plan's trap 15 line and a result line for every part of the standard.
- #2 M2: not applicable; the manifest and RS-14 change nothing the report draws.
- #3 M3: the schema check is green with RS-14 added, and RS-13 runs strict for every accepted option.
- #4 M4: the manifest is the trace itself: every manifest row names its field-table row or page-text key.
- #5 M5: lines added and removed in the three named source trees are reported (expected none), with the generator named as reused.
- #6 M6: both seat answers are recorded as finding lines and ruled by the grounder.
- #7 M7: the manifest holds field keys and sha pins only; no mock label, sample value, page file or trial data is in the diff.
- #8 The operator's sign-off RR id is quoted in a dated note on this card before the manifest is written.
- #9 The manifest is keyed by standard element and key, not per option, and pins the field table's sha256 and the mock version.
- #10 RS-14 refuses a planted binding with no manifest row and a planted mismatched sha, proven red then green.
- #11 The ad rows ruled (ad) take manifest rows for ad positions 1 to 4.
- #12 The checklist stages A to F are in the plan (RR-1242).

## Implementation Plan
PLAN-561-v1 · task-561 · McAdopt card 3 (ADOPT.GEN-2) · MF-149 · round 290 · lane mcadoptmanifest · type build
Board head read: 8c0654b79141d8644678d312f48643b3d6d154f0 (task-560 folded at aae87bd62). Every file:line below was read at this head. The one exception: the standard (docs/specs/02-web-admin/mcadopt-standard.md) is cited by section heading, not by line, because task-563 (RUNNING) has it on its Files line (trap 4; see CONFLICTS 2).
Domain: Backend/Pipeline (scripts/analysis, scripts/surfaces/_schema) plus doc notes. Execution provider: claude.
The Files line is the Description's Files line, as the A4 ruling section 5 gives it. It is not repeated here.
Not listed there, and exempt under scripts/analysis/rule-lists.json:264 (`docs/reports/lanes/**`): the committed table copy docs/reports/lanes/<launch date>/mcadoptmanifest/FIELD-TABLE-v34.md, the throwaway builder build-manifest.mjs, and the SIZE-Cn.txt readings. All three sit in the same lane folder. This follows the A4 ruling's reading in section 5.

#### 1. Sources and what was measured at the head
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

#### 2. Known traps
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

#### 3. Failure paths
null: applies, section 5.2: readManifest returns null for an absent manifest, and RS-14 then FAILs "manifest missing"; loadInputs never throws for it. A table row's owner is null and is legal; a legacy row with a null owner FAILs.
link expired: not applicable, this card reads repo files only; it has no link, signed URL or cached link that could lapse.
request fails: not applicable, RS-14 is deterministic file reading with no network, no DB and no served request (report-schema.mjs:32).
row absent: applies, sections 5.2 and 5.3: a binding with no manifest row FAILs RS-14 (the core red). An absent table copy is a PASS with a note, which covers the proof copy (A4 ruling 2(a)).
user not entitled: not applicable, no user, entitlement or served data is read or written; the gate runs at commit and test time only.
Reduce Motion: not applicable, nothing is drawn or animated; the manifest and RS-14 change nothing the report draws (M2).
read error: applies, section 5.2: an unparsable manifest or table copy raises the named ReportSchemaError, the same form as readPage at report-schema.mjs:134-136. The CLI then exits 2 (:986-989).
Database: adds no table, the card adds schema data in a JSON file and one gate in a generator; no migration and no DB read.

#### 4. Readers (plan-readers on the Files line at the folded head; A2-READERS-tool-2.out)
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

#### 5. Design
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

#### 6. Commits, in order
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

#### 7. Size (bytes of review diff; lanes folder exempt; stop 230,000)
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

#### 8. Checklist A to F (standard section 4)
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

#### 9. Acceptance lines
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

#### 10. Seat questions (pasted unchanged from standard section 3 at plan review; answers recorded as finding lines; the grounder rules)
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

#### 11. Lane steps
- Follow commit order C0, C1, C2, then station, output review, C3 if needed, and close.
- A fix made after the output review lands with its red and green evidence in ONE commit. No fix lands without both.
- Re-run the builder only by its lane-folder script. A table re-pin (the A4 undo) is one commit by the same builder.

#### 12. Where the plan settles for less than an acceptance line (for the grounder to rule)
(i) AC #4 M4: legacy field rows (about 70 of the 93 field pairs) name a declaration field (decl:<path>), not a field-table row or a page-text key. The table shows a field only in its first few listed fields, and the lot facts not at all.
(ii) Card sentence on RS-14 (and AC #10's scope): RS-14 checks only bindings under the 12 standard elements (A4 2(b)). The 87 other bindings (address, summary, footer, legal, house_details, sheet) are not checked; they are owed to task-564 and task-565.
(iii) AC #3 M3: "RS-13 runs strict for every accepted option" holds vacuously, because accepted is empty.
(iv) Card sentence "refuses a manifest whose pinned sha differs from the signed field table": in a tree without the lanes folder (the mcfront-proof copy) the sha check cannot bite, and RS-14 passes with a note. The bite is on the real tree, in the pre-commit --check and the logic test.
(v) "Fields come from the signed table" (RR-1276): only keys the table actually prints can be table rows. Keys behind "(+N)" are legacy, even where the mock shows them.

#### 13. Operator-only items
None. The heart-colour note is already on task-567 and task-568 (A4 section 6).

Ids claimed: MF-149

## Implementation Notes
Dated note 2026-12-22 (plan grounder of task-560, MF-148): From task-560 (MF-148): the standard's rule 7 reads 'An option shows only when its switch-on card adds it to the accepted list'. task-560 built ready as the display switch and accepted as the gate of RS-13 and RS-15 (accepted empty hides every option, which RR-1262 does not ask). Proposed wording for the standard's owner: '7. An option shows only when it is in the ready list; its switch-on card proves it and adds it to accepted (RS-13, RS-15); the laneway option (o6) has no switch-on card and stays outside ready (RR-1262, RR-1270 item 4).' Also: the table-to-key map is in standard.$comment; RS-15 states are missing, stale, red, green, stub; o5, o6, o8 are stub until they have an app test page.

Dated note 2026-12-22 (RR-1303, operator, verbatim: "Mock Review (1) concepts title (swiped up) - 5 DESgin Concepts above (2) Bubble heart - 1 Beside the title (3) Bold figure - Figure as the main bubble figures.  Only possible improvements - the heart colour - on brand for the report (b) add more trial material and concepts for the engine - can we also add this later.  Let's sign off on the mock - if you can just include a note to change the heart colour than we are good.  No new mock"): the signed mock is phone report mock v34 (report-phone-v34.html sha256 156fcf3517666d6508df220551318c90dbbc7712daa0a19fbe8effa6f875d076) read with Concepts title 5, Bubble heart 1 and Bold figure 2. Orchestrator reading, reversible: this is his sign-off of that mock's field table, FIELD-TABLE-v34.md sha256 cf2a3c8cb1c3e196459d708123e68cd9451aadb5c3f514acd7925394d9befe3f (lane folder lanes-20261222/mock-phone-report-v34), the precondition of this card.

Dated note 2026-12-22 (from task-560, folded at aae87bd62; output review by Output-Reviewer-R7; ruled list docs/reports/red-evidence/MF-148 and the lane report docs/reports/lanes/2026-12-22/mcadoptgen/REPORT.md): review finding 4 carried here: the evidence file pattern is not read by gate RS-15, and the ad position naming (ad_oN_pK) is fixed only by a comment. The plan for this card says whether RS-14 or the manifest reads either.

## References
- (none)

## Documents
- (none)

## Decisions in force (titles; the ones this task names carry the operator's words)
- RR-0005 2026-11-18 · Operator direction: page-level lot information in increme
- RR-0087 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0315 Plan: go on sections A and B; tasks added to Increment 1B
- RR-0316 Plan: close check folded as built
- RR-0317 Plan: review enforcement only
- RR-0318 Plan: section E accepted
- RR-0319 C2 failed compute: error screen with Try again, not counted
- RR-0320 C3 legal line at the bottom of the phone search page
- RR-0321 D13 semi page buttons 48 px is the operator ruling
- RR-0322 C5 engine numbers to every paying user at once
- RR-0323 D1 freshness compare left until stored records exist
- RR-0324 Semi page cache write accepted as built
- RR-0088 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0325 Phone keeps its 3 retries (reading)
- RR-0326 Web search legal line at the bottom (reading)
- RR-0327 Page structure to table-driven pages: the five items go ahead
- RR-0328 The app is not in use, in development
- RR-0329 Task 370 dropped from Increment 1B (reading of the answer)
- RR-0330 Six-row table as put, including task-348 answered (reading)
- RR-0331 Report meter stays in the lookup route
- RR-0332 A McFix task may file under the McFrontend row that built what it fixes
- RR-0333 A task is not complete until it works
- RR-0334 Five reviewer-input items agreed, existing mechanisms first
- RR-0092 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0335 Rule 3 two-commit close for lane build and fix tasks
- RR-0336 Items 0 to 8 approved for task-399 and task-375
- RR-0337 Two binding checks added to the existing tasks, full panel on them
- RR-0338 Low-priority findings go to a review pile; Reality-Check and Integration on the additions
- RR-0339 Hardening rounds are warranted and bounded
- RR-0340 Four uncovered parts of the six steps go into the plans, with a second pass
- RR-0341 Loading screen gives up after 60 seconds
- RR-0342 Regression and Reality-Check seats in the lane protocol, by their written triggers
- RR-0343 Compliance documents on a task are labelled as compliance
- RR-0344 Reviews re-run; BUILT needs an output review; seats on plans
- RR-0099 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0345 Pre-launch steps by hand for task-375 then scripted
- RR-0346 The lane fixes and closes a grounder verifies the orchestrator routes
- RR-0347 Reality-Check runs when it cannot be told that no figure changes
- RR-0348 The tool-having seats run on the plan only
- RR-0349 Starting shape compliance on plan and output
- RR-0350 Build authorized tonight open questions grounded and taken as approved
- RR-0351 The cross-read adversary pass is not needed
- RR-0352 Design gaps 1 and 2 resolved now, the plan reviewed first
- RR-0353 The 29 scorecards are resolved the right way
- RR-0354 The spec wording on the cross-read adversary is changed
- RR-0136 Operator: start Increment 1·A
- RR-0355 Scorecard plan agreed, push as soon as possible, gaps in parallel
- RR-0356 A plan for the output review of the built tasks, with a grounded recommendation
- RR-0357 GO for the scorecards, given in the chat before the rehearsal
- RR-0358 The scorecard rehearsal is waived if it gives no benefit
- RR-0359 Nothing is folded before the grounder has ruled
- RR-0360 CLAUDE.md loses the cross check; the wording 'stays available on request' is approved
- RR-0361 Built tasks: ground the old findings and include them in a new pass; plan not approved
- RR-0362 GO on the queue row for migration 334 so the push can be retried
- RR-0363 The protocol shape: rules for the reviewer; plan review, grounding, fold, build, output review, grounding, fold; no review of paperwork
- RR-0364 Medium and low findings recorded not fixed; paperwork tasks get a grounder check, no review
- RR-0137 Operator: completeness, holistic and per-increment optimisation
- RR-0365 Cut the task-423 plan to the five adjustments; panel review, ground, present with tasks ready
- RR-0366 The tasks of the task-423 plan are pre-approved; output reviews limited to something reasonable
- RR-0367 Paperwork yes; plan findings ruled once yes; fix-only re-review held; important medium findings are fixed
- RR-0368 Go on step 1 of the rules sections: the check plus Spec 137, Spec 08 and the engineering standards
- RR-0369 Output round 1 fixes mediums with highs and criticals; round 2 is highs and criticals only
- RR-0370 Task-419 closing round approved on condition; station option C plus the one line; spec rules sections as later board tasks
- RR-0371 Round caps: two rounds on the plan, then to the operator; three rounds on the output
- RR-0372 Task-423 fix round; per-document form stays the default; joining decided by a three-run measure in task-427
- RR-0373 RR-0372 is withdrawn: the operator did not approve it
- RR-0374 Task-423 fix round approved (step 1); rules sections approved when they arrive (step 2)
- RR-0139 Operator: push 6, re-sort, answer page
- RR-0375 Task-423 closes if it is verified
- RR-0376 Step 2 re-scoped: Spec 137 and Spec 08 left as they are; engineering standards rule list and handbook; a look at what front-end tasks attach beside Spec 136
- RR-0377 RR-0376 is planning only: nothing starts on the step 2 re-scope
- RR-0378 Review-inputs plan approved and running: handbook plus relevant engineering sections; fresh context; rules-checked line; tasks 427 and 425 removed
- RR-0379 Step 1 runs in parallel; handbook rules are added over time
- RR-0380 Plan 431 questions: surface specs dropped once the handbook holds the critical items; engineering sent by parts now; sections 8, 10, 12 to both sides; by-law tasks gain no engineering rules
- RR-0381 Task-433: the lane reviews with a copy of the launch-commit compliance template (grounded fix approved)
- RR-0382 Engineering standards get a dated note: UI library lines superseded by Spec 126 for the front end
- RR-0383 Plan 431 question 3: tasks that edit the surface specs keep those specs attached
- RR-0384 Task-430 scope approved: stop the handbook clipping, lines reflect their dated notes, add the 13 lines (item 9 a pointer)
- RR-0140 Operator: faster pushes and GOs asked
- RR-0385 McFix Final plan: Opus plans and builds, engineering seat, two rounds, validation without the operator, unbuilt gates withdrawn, tests are the focus
- RR-0386 Task-367: gates parked, handbook tests start fresh; landing gates A and B is a later decision with its own card
- RR-0387 McFixReborn: each built task gets its own output review and confirmed findings are fixed by ordinary fix tasks; no new infrastructure; old findings dropped
- RR-0388 McFixReborn waits until the new tests are in place
- RR-0389 The model conflict is resolved by updating the key specs and docs themselves
- RR-0390 task-430 output review size: option A, one larger review message, tried once
- RR-0391 a card to widen the security lens; McFixReborn next once these close
- RR-0392 one push for all four; no other infrastructure beyond this
- RR-0393 McFixReborn next, continued after tasks 424 and 386
- RR-0394 security lens option A: API routes and library code
- RR-0141 Operator: Q-LT-1
- RR-0395 one small task adds the missing handbook lines before task-439 lands
- RR-0396 the handbook task adds the R-22 line only; no seam sentence on fe.49
- RR-0397 chain more pushes together: fewer, larger pushes
- RR-0398 the one-list task writes one Files entry with a star (option A)
- RR-0399 rule fe.36 is marked partly in the rule look
- RR-0400 R-22 only was not a limit; what is best governs
- RR-0401 investigate the typed 10 percent circulation text on the houseplex option
- RR-0402 circulation text: option A, drop the percent; card opened
- RR-0403 circulation text fix merged into task-442; no separate process for task-447
- RR-0404 planner redirect approved: task-447 planner returns a section for task-442
- RR-0143 Operator answer IMG-1: six lot-size bands
- RR-0405 houseplex size basis wording: the basement, not shared stairs and halls
- RR-0406 McFixReborn label on the tasks that process covers
- RR-0407 next push as soon as possible; does not wait for task-442
- RR-0408 McFixReborn in merged groups by shared files; map validated before anything proceeds
- RR-0409 McFixReborn map: the three hand-written schema files are reviewed; a plan is needed for the oversized files
- RR-0410 McFixReborn map: the script with no rule-list row is not reviewed
- RR-0411 McFixReborn label stays on task 349; merged groups move forward
- RR-0412 task 386 merged into McFixReborn; tasks 442 and 367 run once the push lands
- RR-0413 task-367: the three handbook rows flip to RULED with their tests; the operator confirms the three rows
- RR-0414 task 442 re-makes only its three changed lists; five McFixReborn map decisions
- RR-0012 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0144 Operator answer PRG-1: purge rule
- RR-0415 McFixReborn group reviews outside a lane: liked, to be grounded; tasks 442 and 367 to be running
- RR-0416 Operator pre-approves removing lane work folders to free disk space
- RR-0417 FE-51 tab switch may read RULED with its two named owned exceptions
- RR-0418 Rule lists per task are cut down by turning lists off in the table
- RR-0419 The rule-list table edit is approved as one task
- RR-0421 Rule-list decisions 1 to 4: all four recommendations approved
- RR-0420 Review-cost problems join the rule-list plan: plan, ground, then recommend
- RR-0422 Review-cost task: Minimum package, decision 1 stays at a
- RR-0423 Review-cost task: two small fixes added, plan approved, move forward
- RR-0424 Task 448 also corrects the close check's refusal-message sentence
- RR-0145 Operator answer TRK-1: tracked lots refresh
- RR-0425 Push order: 442 and 367 first, task 448 later
- RR-0426 Task 448: stale launch-script comment fixed; by-law pre-registrations unchanged
- RR-0427 DONE record moves for the pushed tasks, as one batch
- RR-0428 The seven pushed tasks stay BUILT; no review for the DONE word
- RR-0429 Dated notes are kept short
- RR-0430 The six unlabelled running tasks join McFixReborn
- RR-0431 McFixReborn: each set of files reviewed once, output only
- RR-0432 McFixReborn: fold the six first; progress in the orchestrator's table
- RR-0433 The six fold as they are; the group review is their one output review
- RR-0434 McFixReborn proceeds as per the status table
- RR-0146 Operator answer PG-1: pushes and GOs
- RR-0435 The orchestrator may do the merge edits and the test fix for the six
- RR-0436 Option 1 confirmed for the remaining folds
- RR-0437 Task 388 left out of the folds; nine paperwork notes approved
- RR-0438 Task 349 D3: the public web report page is wired at launch
- RR-0439 McFixReborn review calls: 120,000 characters; each list reads only its own files
- RR-0440 plan to drop the planning and process lists from reviews
- RR-0441 McFixReborn reading seats: reality check and integration run, code review dropped
- RR-0442 the search opens a lot on an exact match
- RR-0443 report limit: top-up or higher-subscription screen; questions grounded before they reach the operator; partial address = pick from close addresses
- RR-0444 fold the McFixReborn findings
- RR-0147 Operator answer NAME-1
- RR-0445 limit and reactivate screens: mobile first, also on the web, follow the earlier process
- RR-0446 several-lots map stays as built; no-plan page joins the limit-screen task
- RR-0447 clean the board (label dead), review all tasks, then add the search-fix tasks
- RR-0448 the search-fix cards are created as 8 merged tasks
- RR-0450 queue rules and orchestrator note off for code reviews; step handbook for compute only; three questions replace the five principles
- RR-0452 tooling plan approved; the three questions are not added
- RR-0453 Real addresses stay in the task 449 test rows
- RR-0454 No switch on exact match; task 14 after launch; limit and no-plan screens wait for the buying work
- RR-0455 Task 452: web waits for switch-on; card split; spring is one card in Increment 1·C
- RR-0456 Semi question page gets a time limit; a zero-second rate limit retries once
- RR-0149 Increment 1·A tooling location
- RR-0457 Output review shape agreed: code review, mechanical checks, one validating grounder; plan to follow
- RR-0458 Output review shape applies to all cards; plan shown against the agreed actions as one small task
- RR-0459 Smaller output review: no error-paths review at output; task created with label ProcessImprovement
- RR-0460 Phone tests local first; inline report it link accepted; proof for new phone tests
- RR-0461 Card 461 clean seat report: run a fresh integration seat
- RR-0462 Phone checks quick plan approved; a dead card carries only the label dead
- RR-0463 Task 458 haptic feedback moves to Increment 1C
- RR-0464 Task 460: no separate security review at output; the validating grounder reads the sensitive files
- RR-0465 task 455 (a confidence word per reading) moves to Increment 1·D beside task 76
- RR-0466 task 452 limit screen keeps the notice box, first line emphasised, new wording
- RR-0150 Infra freeze named list
- RR-0467 task 452 line three is wording A; station runs on the fix commit before the review
- RR-0468 task 452 failed-read notice on the limit screen: Something went wrong on our side. Please try again.
- RR-0469 task 452 the limit screen's own code file WallBinding.tsx is confirmed
- RR-0471 iPhone run: free Apple account, phone may reach the Mac on the home Wi-Fi, GO for a read-only test database check
- RR-0472 GO: bring the local test database up to the current migrations
- RR-0473 Yes: install CocoaPods and copy the Google settings file, local only
- RR-0474 External drive left alone; tasks 463, 456 and 454 worked overnight
- RR-0475 answers to the six morning questions
- RR-0476 phone test next; two process questions asked
- RR-0477 phone test now; batching rule adopted
- RR-0152 Increment 1·A re-use and drops
- RR-0478 sign-up allow-list entry confirmed (task-456)
- RR-0479 brief lines and the batching line, without the lane process
- RR-0480 phone test: onboarding flag for one test user on the local test database
- RR-0481 phone test: report switch on locally, onboarding flag for the at-limit test user
- RR-0482 phone walk findings: sort, rule, batch into larger cards; fold 454 and seed the test stack
- RR-0483 search box the Google way, Enter wired, a card for the report counter
- RR-0484 dev GO for the six task-454 settings rows
- RR-0485 phone walk rulings: semi inside the search card, range check 1.C, no onboarding question, no report without pricing, loading animation always, Enter opens the lot
- RR-0486 McFixV2: phone walk fixes go into five existing cards, relabelled; go given
- RR-0487 task-465 search box mock approved
- RR-0154 Work pulling
- RR-0488 dead label only for absorbed cards; pushed cards move on to done; phone walk a standing proof step; search proof split
- RR-0489 search proof reduced to four steps: phone walk, one database read, pointer to passing tests, known gaps list
- RR-0490 load failure: keep the built sentence; animation finishes before a failure shows; no-report screen with the address; give-up time pending a mock
- RR-0491 loading screen endings mock approved, loading line centred
- RR-0492 loading: a failure shows right away; lines stay on the ending screens for now; changes RR-0490 3 b
- RR-0493 loading: 60 seconds is the failure limit; the label Checks for this lot is shown; no-report shows at once (as read)
- RR-0494 loading: a lot with no report shows the no-report screen at once
- RR-0495 search box: the type-more prompt line is dropped; a too-short entry on Enter shows No lot found
- RR-0496 app first: the app tasks grouped as McApp (incl. saving a lot or report); McWeb pages; McLive and McNightlyTests proposed for later
- RR-0497 loading plan: 1 A, 2 A, 3 A; saving a lot is McApp; no cloud database move until the increments are complete
- RR-0156 Push 6 literal test
- RR-0498 McApp and McWeb: Account first version yes; nightly tests later; card for plans, success and cancel pages; 8 db test failures onto the loose-ends card; paid test user to its limit on the test database
- RR-0499 the MaxBLD app lives inside the one project (A); search page not converted to table rows; Expo upgrade yes
- RR-0500 saving a lot builds now with McApp
- RR-0501 Increment 1-C plan approved: McApp four cards first, then McWeb three with wiring; polish and later items to the last increment
- RR-0502 review skip list: add the generated phone picture copies (card 465 blocker)
- RR-0503 card 313 front door: no-plan user reaches search and sees the notice (1 A); start-up screen differences accepted (3 A)
- RR-0504 stay with A: the MaxBLD app stays inside the one project
- RR-0505 card 313: a deleted account reaches search with the no-plan notice until card 2 (A)
- RR-0506 McApp: the phone icon logo joins card 313; card 469 order: build, station, review, grounder, fold, close
- RR-0507 the phone icon is the approved House Mark with the MaxBLD brand name added at the top
- RR-0157 Push 6 R-MD
- RR-0508 phone icon: MaxBLD inside the square just above the house; BLD in the agreed colour
- RR-0509 phone icon: the mark alone, no name inside (replaces RR-0507 and RR-0508)
- RR-0510 card 313 title is stale; retitled to match RR-0499
- RR-0511 Review process trimmed: plan folds critical and high only; round 2 narrowed; generic plan review off; security on security items
- RR-0512 Fable is added as the planner; Opus stays the writer
- RR-0513 Review-trim plan approved, with suggestions A, B and C added
- RR-0514 Review-trim card 470: piece 2 deferred to task-414; mediums still fixed in the plan; contact files not personal data
- RR-0515 Start Increment 1C (McApp card 1) while the second phone walk findings are sorted
- RR-0516 Walk changes: no Continue on the semi question, no-report screen centred without checks, outside-Toronto message on Enter and when the city is typed
- RR-0517 Mock v2: search page, suggestions and no-report accepted; loading keeps the approved animation, the wheel of checks and the late button
- RR-0014 McSTORAGE-RULINGS.md:5
- RR-0159 Push 6 recapture; 1·A panel scope
- RR-0518 Loading animation stops on the cover with the live button, builds all options as a fixed set, button timing kept
- RR-0519 Loading animation: counter never lands on a made-up number, real sizes on the cover; one animation for every lot
- RR-0520 McApp card 1: the start-up page and the front-door gate approved as new components
- RR-0521 The three sign-in navigation fixes move from McApp card 1 to McApp card 2
- RR-0522 Lane guard accepts Fable for the planner
- RR-0523 McApp card 2: no-plan page at the front door; delete by a second screen; no plan name; Q1 and Q3 to be mocked
- RR-0524 McApp card 2: sign-in boxes on the sign-in page itself, no Back step
- RR-0525 McApp card 2: four new button actions, the Account binding and the Delete account page approved
- RR-0526 Docs-only fixes keep round 2; McApp card 2 Account binding file approved
- RR-0527 Semi lots get their own loading animation; interior renovation zooms inside by a cut-away
- RR-0161 Work pulling
- RR-0528 Walk fixes split in two cards: search-page fixes, loading-animation work
- RR-0529 McWeb checkout card: text boxes on the existing settings card, map saved automatically, manual drill closes it, retitle
- RR-0530 File-list check: do it without its own process, or inside a bigger task
- RR-0531 Start card 3 plan and walk-fix drafts; card 7 waits for checkout
- RR-0532 Walk-fix cards: W1 A, W2 A, W4 B, W5 A, W6 B, W8 A, W9 yes; W3 the animation wheel with real numbers or none; W7 to be shown
- RR-0533 Card 3: the earlier Tracked Lots mock is the design; the cut-down sketch is rejected
- RR-0534 W7 A; the animation's end cover is the approved report's own top with the landing-page icon
- RR-0535 Card 3: own table; new parts approved; report button reads Tracked; Q3 Q4 open
- RR-0536 Card 3: the three added sentences approved
- RR-0537 Tracked Lots row shows the favourite; heart is a report function next increment; CoA number for the favourite wanted
- RR-0162 Answer ONE-1
- RR-0538 Tracked Lots: largest option until a favourite; the number source left to the orchestrator's recommendation (A or C); \"View report\", branded
- RR-0539 Recommendations accepted: fix card for the three history-read tests; \"Largest option: …\"; icon beside \"View report\"
- RR-0541 McWeb card 7: existing Stripe prices; Daylight; page after purchase A; new parts approved
- RR-0542 Tracked Lots: empty size slot Not yet evaluated; Address not published; option names approved; largest option stands
- RR-0543 Tracked Lots list source C (stored result only); task-265 planned now
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards
- RR-0545 the landing page is the MaxBLD Lot Intelligence artifact in Daylight
- RR-0546 McWeb card 9 with web account delete approved; card 8 form button approved; every web and app page is Daylight
- RR-0547 the form button on the web Account page approved; card 9 approved
- RR-0548 McWeb card 9 answers Q1 B Q2 B Q3 A
- RR-0163 Answer ONE-2
- RR-0549 McWeb card 9 five new parts approved
- RR-0550 generated 127 surface reports exempt from the output review
- RR-0551 cut McWeb card 8 lane now on card 7 unfolded branch
- RR-0552 task-475 also adds a review-table row for the step scorecard reports
- Card 8 wording on the plans pages approved: Go to Account; Cancel any time in Account > Manage plan.
- All of card 8's new Account-page wording approved
- RR-0555 store on first open: record-table choice A, task-265 creates the empty record table now
- RR-0586 extra report cost removed; five web page decisions
- RR-0662 heart follows Track pattern; terms page for now; storage-gate rule-list row
- RR-0663 Option 2 size sheet reads the fitted house rows
- RR-0164 Answer ONE-4
- RR-0664 footer date source row approved and local probes go
- RR-0666 loop check accepts prereg plus the card task file; rule-list row for loop records
- RR-0743 Migration 338: the measured seven-row write is enough for the storage-sizing line
- RR-0746 task-489 major street row shows the stored value; task-495 roof pairing stays in tests
- RR-0749 task-501 builds the measure first; the child process and its plan review findings go to task-505
- RR-0762 task-506 three review parts and Not yet available on Options 4 to 8; task-498 the cut, the wide push check and the fold rules; the count card cut from task-130
- RR-0763 task-498 four review parts; the houseplex floor and its migration cut from task-130 into its own card; one typed GO may cover migration 338 and the new migration
- RR-0758 task-130 the houseplex minimum of 2 units is a new stored setting with its migration; the count is dropped from the card
- RR-0768 answers list: houseplex garden suite hidden too; task-499 switch points 1 to 13 as recommended
- RR-0769 answers: semi animation card; houseplex garden suite hidden too; task-499 switch points
- RR-0165 Answer ONE-5
- RR-0771 task-499: screen reader, Reduce Motion, 30 frames a second, the server's off as the switch
- RR-0772 Option 6 name in the report
- RR-0770 animation check list is fixed content
- RR-0773 animation names route and lookup endings
- RR-0775 task-508 witness re-capture on the test stack
- RR-0779 overnight re-capture: ten items approved, tracking card
- RR-0777 task-503: Option 5 name, the All the numbers rows, landing names
- RR-0786 icon approved; five counters; one dev pass; two GOs; the capture trap
- RR-0785 task-512 questions approved: two-tone wordmark, mock size, task-510 line, image script
- RR-0794 the approved report design is draft v3
- RR-0166 Answer ONE-12
- RR-0799 the report value ladder
- RR-0803 task-132 size
- RR-0741 ridge the other way
- RR-0656 costs read Not yet available
- RR-0804 roof pairing table stored now on task-130
- RR-0805 one bounded push of d3ca67d6c approved; the small test fix goes by the small-fix card path, not an orchestrator commit
- RR-0922 the phone draws report pictures with expo-image, added to the closed component list (task-485 Q1); task-522 round 2 in three parts; the down chevron icon
- RR-0923 signed-in customers are shown the report's main pictures through short-lived server-signed links (task-485 Q2); delivery to be best in class
- RR-0989 the six named departures are dropped from task-485; the card matches the most recent mock
- RR-1096 Migration 342: the measured rolled-back write is enough for the storage-sizing line
- RR-0167 Answer ONE-13
- RR-1135 task-550 lands as built; acceptance item 3 (the bottom checklist fully visible) closes as not met; a fit card follows if the phone look shows it still cut off
- RR-0168 Answer ONE-21
- RR-0169 Answer ONE-22
- RR-0028 open-questions.md:1088
- RR-0170 Answer ONE-35
- RR-0172 Search lot map street name
- RR-0174 Loading screen
- RR-0176 Loading screen
- RR-0178 MB-44 W timing
- RR-0179 Load-failure page
- RR-0180 Web recent-search chips
- RR-0182 Search identification and semi wiring
- RR-0184 Semi question page design
- RR-0186 Inc6 protection window
- RR-0044 2026-11-18 · Operator direction: page-level lot information in increme
- RR-0188 Push 6 recapture
- RR-0190 Enforcement
- RR-0192 Operator oversight scope
- RR-0193 McRecommendations
- RR-0195 Push CHK.5/CHK.3
- RR-0196 Push CHK.5/CHK.3
- RR-0198 Push 6 recapture
- RR-0200 Recommendation tracking tools
- RR-0202 Backlog working board
- RR-0203 Backlog working board
- RR-0060 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0205 Backlog home of the plan
- RR-0207 Backlog: use all features, bring content and process over, ensure use
- RR-0208 Gates: assess necessity; Backlog to make the process followed and reviews validated
- RR-0210 McLane is the lane policy name
- RR-0212 Backlog plan v8 scope: loader + three gates
- RR-0214 1·A not replaced; relevancy pass after the move
- RR-0215 Images round 4 directions
- RR-0217 Concept gallery scope
- RR-0219 Backlog plan v8 approved
- 2026-11-18 re-use ruling: drop INFRA.2 guard.mjs and CHK.4 (operator words)
- RR-0080 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- Q-H2 drop the J5 storeys backfill chain (7.7-7.9, 7.23)
- RR-0232 Open decisions: grounding and verified recommendation
- RR-0233 Operator expertise scope
- RR-0235 McLane brief: full context from milestone, reviews and decisions
- RR-0242 One-command lane launch
- RR-0248 Increment 1·A parallel lanes
- RR-0264 Semi page placeholder in 1·B
- RR-0270 Web search footer: once, approved
- RR-0273 Shared footer component
- RR-0271 LOAD.1 drives the report now, ST.P1 split
- RR-0081 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0277 Search fuzzy matching reuses the permit address spec
- RR-0278 Report meter counts on report production only
- RR-0281 No clear-search button (A.11 not required)
- RR-0282 Daylight restyle token substitutions stay as built
- RR-0284 Lot map: two data reads allowed (C.5 footprint, C.7 card line)
- RR-0299 SRCH.C12 support address is a placeholder until launch
- RR-0300 1·B blockers as OPERATOR tasks
- RR-0298 Status changes only by the launch script
- RR-0301 task-341 approved: run tasks 121, 122, 123 now, then LOAD.1, LOAD.2, LOAD.4
- RR-0302 Loose ends task per milestone
- RR-0086 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0303 design-elements file: produce now if not a big job
- RR-0306 task-342 answered: the proof tool does not wait for the design-fit check
- RR-0307 task-340 answered: A.6 is built now from the existing entitlement read, compliant and researched first
- RR-0308 Semi question mock approved (task-319)
- RR-0309 Regenerated semi mock approved (task-319 stage 2)
- RR-0310 A.6 reset date served as a Toronto-time label (task-320)
- RR-0311 A.6 zero reports left still shows the line (task-352 question 1)
- RR-0312 No plan: an error page with a way to sign up (task-352 question 2)
- RR-0313 Search box says Enter a Toronto address (task-352 question 3)
- RR-0314 Outside-Toronto notice stays

## Milestone
m-3 Increment 1·D Detached house + shared report page [1]

### Description

Increments 1-2: detached house

### Problems
- Customer report returns nothing (page:null until MB-44) (~/Buildo-scratch/plan-gen/out/finalplan.json:1426) "Customer report returns nothing (page:null until MB-44)"
- All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:1433) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:1441) "Display-text registry empty, so the renderer throws"
- Report declaration generated from the catalogue, not designed (design-fit) (~/Buildo-scratch/plan-gen/out/finalplan.json:1447) "Report declaration generated from the catalogue, not designed (design-fit)"
- CoA: no owner, no catalogue rows (~/Buildo-scratch/plan-gen/out/finalplan.json:1453) "CoA: no owner, no catalogue rows"
- Dated note 2026-12-09 (M-246, prior text kept; task-534 RECORDS.SWEEP, lane mcrecords534; this direct edit allowed by RR-1008, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5350, operator, verbatim: "yes. the planner can update the milestones"; the problem lines above stay as written): "Customer report returns nothing (page:null until MB-44)" is overtaken: the report shell, task-484, is BUILT (fold 09b43367a). "All-lot headline fill not built (MB-38)" is overtaken: the 2026-11-18 storage ruling computes a lot's numbers on its first open and stores them, with no all-lot fill (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:702-705; McStorage policy v2, backlog/docs/doc-16). "Report declaration generated from the catalogue, not designed (design-fit)" is overtaken: task-345 built the report page table that gives every gap of the approved report its task (fold cf2f16acf). "CoA: no owner, no catalogue rows" is overtaken: task-188 built the CoA catalogue rows (fold be89b3751). RR-1001, asked "5. Move the cost card from the launch milestone into 1·D?", operator, verbatim: "5. y": the cost card, task-277, belongs to 1·D (m-3), not to the launch gate (the card's own milestone field is not changed by this note). RR-1001 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5309), asked "1. Merge into the 12 cards above?", operator, verbatim: "As per teh Questions. yes - but which milestone do they go into and is this updated". The 12 cards are a proposal in ~/Buildo-scratch/lanes-20261209/COVERAGE-MAP-20261209.md, not built and not yet placed in milestones. RR-1005 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5333), operator, verbatim: "Well let's stick with the side view images and then get the picture tuner and use the picture tuner to create them now." RR-1006 (:5338), verbatim: "We need to record this stadnardization policy as well.  This should be held in McFrotnend or McReport as our standard and the Mcokc report should note this as well - so there is no confusion". RR-1007 (:5344), verbatim in part: "We have a number of things for the handbook - standard forms for the costs, main image, side view, top view, blueprints, bylaw variances. We need to ensure the McFront-end handbook reflects the mock report design." The side view is a saved image on every option, and the standard is to be held in the McFrontend handbook; neither is written yet.

### Project objectives
- Objective: finish a completed project, a database that works and is ready (operator 2026-11-17) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "our objective is to finish a completed project ie a database that works and is ready"
- The database exists to service the designed report, details and search page (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "the database is created to service the existing report and details as clairfied in the McFrontend. This includes the search page"
- A task that serves neither a designed element nor a supporting function is most likely not relevant (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "If the ultimate numbers are not servicing this... or a supporting function the task most likely is not relevant or feeds old code"
- Five principles, keep it simple, no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3) "standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep"
- One plan only (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "we need one plan - we can only execute one plan"

### Increment objectives
- Increment 1 adds the detached house core numbers only; cases are the 25 golden cases (origin:.cursor/MCBYLAWS-QUEUE.md:87) "Detached house, core numbers only"
- Increment 2 adds the clause-required refinements only (origin:.cursor/MCBYLAWS-QUEUE.md:88) "Detached house, clause-required refinements only"
- What the customer sees: Option 1 pitched roof and Option 2 flat roof (~/Buildo-scratch/lanes-20261117/req-elements/elements-by-inc.json:3) "Detached house (Option 1 pitched roof, Option 2 flat roof)"
- The shared slice pieces are built once with this first slice (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "the route (MB-44 W), the headline table (MB-38), the text registry, the cost capture, the CoA mechanism, the check"

### Deliverable
- Done means the scenario works for a customer on a real lot on the real page (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "An increment is done only when, on a real lot on the real page"
- The nine parts: engine rows, storage as ruled, page section and binding, display text, public route, cost line, CoA per option, search hand-off, measured check (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "(1) engine rows right (answer key); (2) stored as ruled"
- Measured population: the designed element is populated, counted on the admin/tester page (~/Buildo-scratch/lanes-20261117/replan/SCENARIO-SLICES.md:44) "P12 Measured population"
- Measurable check: 1.6: Measured check C-1 = the existing L3b design-fit check: every stored headline field is a value or a  (~/Buildo-scratch/plan-gen/out/finalplan.json:1363) "Measured check C-1 = the existing L3b design-fit check: every stored headline field is a value or a "
- Problem closed at the end of this group: Customer report returns nothing (page:null until MB-44) (~/Buildo-scratch/plan-gen/out/finalplan.json:1426) "Customer report returns nothing (page:null until MB-44)"
- Problem closed at the end of this group: All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:1433) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Problem closed at the end of this group: Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:1441) "Display-text registry empty, so the renderer throws"
- Problem closed at the end of this group: Report declaration generated from the catalogue, not designed (design-fit) (~/Buildo-scratch/plan-gen/out/finalplan.json:1447) "Report declaration generated from the catalogue, not designed (design-fit)"
- Problem closed at the end of this group: CoA: no owner, no catalogue rows (~/Buildo-scratch/plan-gen/out/finalplan.json:1453) "CoA: no owner, no catalogue rows"

### Specs
- Spec 08 agents (11.8 McIncrement recipe, 11.9 ticket header): origin:docs/specs/00-architecture/08_agents.md (process every increment follows)
- Spec 137 McQueue (status line, rules 1-12): origin:docs/specs/00-architecture/137_mcqueue.md (where each task lives and how its status is kept)
- Spec 122 pipeline step optimization: origin:docs/specs/01-pipeline/122_pipeline_step_optimization.md (step standard (Airtight V3))
- Spec 124 step standard policy and 124a appendix (Airtight V3 register rows): origin:docs/specs/01-pipeline/124_step_standard_policy.md (register rules every step change meets)
- Spec 132 step standard handbook: origin:docs/specs/01-pipeline/132_step_standard_handbook.md (the Airtight V3 handbook)
- Spec 133 by-law handbook: origin:docs/specs/01-pipeline/133_bylaw_handbook.md (by-law step rules)
- PROTOCOL.md research and build protocol: ~/Buildo-scratch/panel-tools/PROTOCOL.md (lenses 1-9, design fit, operating rules)
- PLAN-PROTOCOL.md scenario slices (done-definition, the 9 parts): ~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md (what done means for an increment)
- McSTORAGE-RULINGS.md (ST-1..ST-8): ~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md (storage rulings)
- SCENARIO-SLICES.md (section 0a re-cut, 0c checklist): ~/Buildo-scratch/lanes-20261117/replan/SCENARIO-SLICES.md (the nine slice parts per scenario)
- MORNING-DECISIONS.md: ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md (operator rulings, newest at the bottom)
- ONE-SITTING.md (open questions, numbered): ~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md (every open ruling)
- Spec 78 optimal lot configuration: origin:docs/specs/01-pipeline/78_optimal_lot_configuration.md (building-type rules and report fields)
- Spec 131 lot configuration policy (LC rules): origin:docs/specs/01-pipeline/131_lot_configuration_policy.md (CoA and renovation status rules)
- Spec 126 MaxBLD surface standard: origin:docs/specs/02-web-admin/126_maxbld_surface_standard.md (report bindings and display text rules)
- Spec 135 McFrontend decisions register: origin:docs/specs/02-web-admin/135_mcfrontend_decisions_register.md (FE rules for report elements)
- Spec 88 parcel cost model: origin:docs/specs/01-pipeline/88_parcel_cost_model.md (cost lines)
- Spec 89 parcel cost model tool (search): origin:docs/specs/02-web-admin/89_parcel_cost_model_tool.md (search parser rules)
- Spec 100 mobile parcel cost tool: origin:docs/specs/03-mobile/100_mobile_parcel_cost_tool.md (mobile payload tiers)
- McFrontend phase1 open-questions.md (report rulings): ~/Buildo-scratch/mcfrontend/phase1/open-questions.md (dated report rulings)
- REPORT-LAYOUT-BRIEF-v4.md (superseded where CHANGES.md differs): ~/Buildo-scratch/mcfrontend/fields/REPORT-LAYOUT-BRIEF-v4.md (B-sections per element)
- MF-83 plan (Daylight colour ruling D-1): ~/Buildo-scratch/mcfrontend/MF-83/plan.md (colour entry and condition at line 219)
- req-rulings/CHANGES.md (report element rulings after the brief): ~/Buildo-scratch/lanes-20261117/req-rulings/CHANGES.md (later rulings win over the brief)
- elements-by-inc.json (per-scenario report element list): ~/Buildo-scratch/lanes-20261117/req-elements/elements-by-inc.json (what the customer must see)
- LOT-VIEWS-RULE.md: ~/Buildo-scratch/mcfrontend/report-themes/LOT-VIEWS-RULE.md (lot view drawing rule)
- Report Theme B · Daylight model (latest drawn mock; local report-themes/pub/B.html): https://claude.ai/artifact/LRAd9sbNHxyoDWhBcyZpyJ (latest drawn report; the current report = this mock + later rulings, base confirmed by the operator 2026-11-18)
- Daylight B Report Colours: https://claude.ai/artifact/N91HBpVkcX24DRcCMNVX4p (report colour keys)
- Fixed Image Candidates: https://claude.ai/artifact/RyQ7nMKmMXtdkzerixu8gQ (fixed option pictures)
- inc-plan/1-2 (review, sitting, push contents): ~/Buildo-scratch/lanes-20261117/inc-plan/1-2/SITTING.md (the increment plan reviewed under the protocol)
- mcbylaws inc2 open-questions: ~/Buildo-scratch/mcbylaws/inc2/open-questions.md (increment 2 decisions)

### Rulings
- Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- Launch means users on the live customer report, not tester preview (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:568) "LAUNCH = users on the live report"
- McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- Colour ruling D-1 (2026-11-14): the built report must look like the Daylight B mock; this is a colour ruling, not a whole-layout approval (~/Buildo-scratch/mcfrontend/MF-83/plan.md:219) "the built report must look like the Daylight B mock"
- Earlier approval: dark mock v21 (2026-11-10); superseded for colour, summary, gallery, lot views and See details sheets by the later theme and rulings (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:866) "2026-11-10 mock v21: APPROVED (operator, verbatim)"
- Theme ruled: Daylight B (light) with the summary at the top (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1094) "RULING: report theme = B Daylight model (with the options-at-a-glance summary)"
- Report base confirmed by the operator: the published Report Theme B · Daylight model + the later rulings (CHANGES.md); identity of the published page vs pub/B.html being checked (REPORT-DELTA) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:665) "I have the artifact Report Theme b - Daylight  model"
- Increment 2 adds the main-wall share caps only (2026-11-03, Q1 option a); street-side yard and front-yard averaging were already in (origin:.cursor/MCBYLAWS-QUEUE.md:88) "increment 2 adds the main-wall share caps (x.40.10(2)) only"
- Cost tile carries no confidence pill; size tile keeps its badge (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1088) "fine lose the pill but everything else stays that lien"
- Can you build bigger shows Not yet evaluated until MB-38/MB-44; no feeding of the legacy variance model (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1124) "numbers wait for MB-38/MB-44"
- Status word where no row is stored: Not yet estimated; never 0 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:592) "amend M-367 label to"
- FSI cap line stays in See details (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1145) "FSI cap line stays in See details"
- Open question 5 (ONE-SITTING.md): MB-44 order and the three dated notes W needs (RESOLVE R10, R11, R12), plus wiring What-we-checked into the route (gap Q (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:15) "MB-44 order and the three dated notes W needs (RESOLVE R10, R11, R12), plus wiring What-we-checked into the route (gap Q"
- Open question 12 (ONE-SITTING.md): Gap Q1 (1.4): fix the two search-parser defects (street direction guard, unit-token strip) before launch? (a) yes, with (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:22) "Gap Q1 (1.4): fix the two search-parser defects (street direction guard, unit-token strip) before launch? (a) yes, with"
- Open question 13 (ONE-SITTING.md): Gap Q3 (1.1): customer rule for lots under 50 m2 or over 5,000 m2: (a) show the not-evaluated state with one closed reas (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:23) "Gap Q3 (1.1): customer rule for lots under 50 m2 or over 5,000 m2: (a) show the not-evaluated state with one closed reas"
- Open question 17 (ONE-SITTING.md): Gap Q8 + Q11 (1.5, and the permits.storeys chain 7.7, 7.8, 7.9, 7.23): serve null for storeys 0 (key kept, Spec 100 Tier (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:27) "Gap Q8 + Q11 (1.5, and the permits.storeys chain 7.7, 7.8, 7.9, 7.23): serve null for storeys 0 (key kept, Spec 100 Tier"
- Open question 20 (ONE-SITTING.md): Q-COA and Q-COAN (CO.1, CO.2: on the critical path): (a) status-only CoA rows land in the increment 8 seed window and nu (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:35) "Q-COA and Q-COAN (CO.1, CO.2: on the critical path): (a) status-only CoA rows land in the increment 8 seed window and nu"

### Storage set-up
- McStorage policy v2: a lot's numbers (main page and See details) are computed on first open from the search page (behind the 35 s loading screen), on track, or on owner input; stored with the stamp (Layer 2 table_version, evaluator_version, settings sha); a stale record is never served and is recomputed; no record for unopened lots; no all-lot fill (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:704; ~/Buildo-scratch/lanes-20261117/storage-policy/McSTORAGE-POLICY-v2.md) "undefined"
- Loading screen: starts at the search pick, waits for the numbers up to 35,000 ms (LOAD.1 to LOAD.3); skipped for a re-opened lot (its record is read); no screen for owner input or the Tracked Lots list (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:696; ~/Buildo-scratch/mcfrontend/MF-62/plan.md:44) "undefined"
- Page parts shared by all scenarios (header, summary, About this lot, lot-size box, See details rows) are in the same record (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:700) "undefined"
- ST-5 AMENDED 2026-11-18 (store on first open; prior text kept, superseded where it conflicts) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:126) "undefined"
- ST-6 AMENDED (one list, record columns of an opened lot) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:153) "undefined"
- ST-3 AMENDED (Layer 3 sizing line and room check for the opened-lot store) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:75) "undefined"

### Register rulings of this group (operator words)
- RR-0012 2026-11-15: Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- RR-0014 undated: McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- RR-0028 undated: Cost tile carries no confidence pill; size tile keeps its badge (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1088) "fine lose the pill but everything else stays that lien"
- RR-0044 2026-11-18: Search pages come first in the plan, before increment 1 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:673) "the search pages should be even before the increment 1"
- RR-0137 2026-11-18: For increments 1b-10: all tasks present to fulfil each increment's objectives and deliverables (rulings most relevant, McStorage policy, compliance, project objectives; ensure relevancy); tasks optimised holistically, then within each increment, updated in the plan (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:729) "ensure all tasks are present to fufill the increments objectives and deliverables"
- RR-0143 2026-11-18: Concept photo lot-size bands: six bands, under 1000 sq ft, 1000-2000, 2000-3000, 3000-4000, 4000-5000, 5000+ (operator answer IMG-1 b; replaces the three-band rule) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "IMG-1 b, note: "Under 1000 sq ft 1000-2000,2000-3000,3000-4000, 4000-5000, 5000+""
- RR-0144 2026-11-18: Stored lot records are purged after 90 days unopened (operator answer PRG-1 a); tracked lots are never purged while tracked (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "PRG-1 a (purge after 90 days unopened)"
- RR-0145 2026-11-18: Tracked lots are refreshed in the background when the stamp moves (operator answer TRK-1 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "TRK-1 a (background refresh of tracked lots when the stamp moves)"
- RR-0154 2026-11-18: When a task completes the next ready task starts at once; a task blocked on an operator question goes to the answer page and work moves to the next unblocked task; nothing waits idle. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:754) "it should pull the next task as something completes or move to the next task if a question remains"
- RR-0165 2026-11-18: MB-44: T now, per-increment checks now, W built after J9 in increment 8, with the three dated notes (RESOLVE R10, R11, R12), as recommended (ONE-5 y) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "ONE-5 "y""
- RR-0167 2026-11-18: Lots under 50 m2 or over 5,000 m2 show the "Not yet evaluated" state with one closed reason and no number (1.1) (ONE-13 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "ONE-13 a"
- RR-0174 2026-11-18: Loading screen: the animation always runs its full set length (report_check_min_ms = 35,000 ms, default and maximum); the button to open the report shows when the lot's numbers are ready, at any time after the animation completes. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:779) "the animation still needs to be complete.. the button shows when its ready - anytime after the animation completes"
- RR-0176 2026-11-18: Loading screen: the animation keeps its own length (23 s today, may change later) and always runs to completion; the button to open the report shows only when the report AND See details are loaded, however long that takes (no 35 s cap); the 35,000 ms setting change (LOAD.3) is not needed now. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:785) "yes that is correct"
- RR-0178 2026-11-18: MB-44: T now, per-increment checks now, and the customer read module W (1.3) built NOW in Increment 1 (not after J9 in increment 8), because McStorage policy v2 computes at the search pick (MD:704). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:789) "1. it has to happen now - read the objectives"
- RR-0190 2026-11-18: Lane launches need an authorized plan for any repo worktree they write; every register row is marked operator words or orchestrator reading and only operator words feed reviews as rulings; orchestrator replies that recommend or name a ruling must cite file:line, an RR id or UNVERIFIED (enforced by hooks). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:813) "close the gap.  fix teh register"
- RR-0192 2026-11-18: Questions come to the operator only on database structure, the frontend, the user experience and storage; everything else is decided under the six-criteria rule, reviewed and logged as a McRecommendation card for audit. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:819) "I dont provide oversight on questions beyond the databse strcuture, the frontend the user experience and storage"
- RR-0193 2026-11-18: McRecommendations: every recommendation is a card in the repo decision log with customer / UX / space / DB-logic framing, options, rulings (operator words only), sources, research kept separate from the recommendation status (judgment only, reviewed, proven), five principles, what it serves, computed confidence and outcome. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:817) "the recommendation should be framed with an explanation that speaks to what I know"
- RR-0202 2026-11-18: The increment plan moves into the repo queue rows (Spec 137); the Backlog board generated from them is the working board, showing per task its increment, decisions and research (review/run) IDs. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:837) "I need to be able to see the board and the categories and the decisions and the research ids for each"
- RR-0203 2026-11-18: The move of the increment plan into the repo queues is done by a committed generator with --check, from a committed raw snapshot; nothing hand-copied. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:839) "use a generator"
- RR-0205 2026-11-18: The increment plan lives in Backlog.md in the repo (milestones = increments, assignees = lanes, priority/ordinal, dependencies, decision and research refs per task); the operator organises on the board; queue rows stay and are linked by id; loaded once by an import script. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:843) "yes of course"
- RR-0207 2026-11-19: Backlog: every feature is used; each increment's objectives, rulings, citations and storage objectives move over; the existing process (handbooks, Spec 08) is carried over; process documents are updated; the move is structured so the system is actually used. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:847) "Make sure opus actually uses the system"
- RR-0208 2026-11-19: The board data exists in the artifact and the procedures in Spec 08; the failure is scratch work, made-up responses and wrong reviewer context; hence the gates and full Backlog use. Each new gate is assessed as necessary or not, with how to do it right. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:848) "determine if the new gates etc are necessary and how to do this right"
- RR-0210 2026-11-19: The lane policy is named McLane in the Spec 08 and Spec 137 dated notes of the Backlog-home plan; McDecision is not adopted. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:852) "Let's stick with McLane for a name."
- RR-0212 2026-11-19: The Backlog-home plan is the loader plus the three enforcement pieces, with Backlog's own browser as the board; the v7 board job, mirror synchroniser, import verifier and structural gate are dropped (simple, no scope creep). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:867) "we needd the loader and the three gates"
- RR-0215 2026-11-19: Images round 4: sets A and D only; every option and the corner/through lot variants; basement seen through the land; one rotation, one plane thickness, one palette across sets and options. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:857) "Set A and Set D were the best overall"
- RR-0217 2026-11-19: Concept photo gallery: three concept photos per scenario, each a different idea; options 1 and 2 add the 1,500 / 3,000 / 5,000 sq ft sizes. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:861) "we need three each"
- RR-0219 2026-11-19: Backlog-home plan v8 is authorized (PLAN LOCKED): loader + three gates + Backlog's browser; D1-D5, D7-D10 as recommended; every relevant spec note lands; every imported task carries all available information; the 1·A tasks are updated or removed against the plan through the panel. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:871) "approved. ensure that all the relevant specs are updated and all the increment tasks with all the new information that can be given to the tasks"

### Compliance codes in use
- PAN: Panel lenses on every plan item: compliance, grounding, reality, options, regression, integration, surrounding work, then final check (~/Buildo-scratch/panel-tools/PROTOCOL.md:9)
- FIVE: Five principles: standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3)
- SC: Simplicity guard: a task is added only if it fills one of the nine slice parts or one supporting function, with a source (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:25)
- STAT: One status line per row, replaced in the same commit as the work (Spec 137 rules 1 and 3) (origin:docs/specs/00-architecture/137_mcqueue.md:45)
- BLD: Build on the tip: red tests first, then code, through the real hooks (MCINC-4) (origin:docs/specs/00-architecture/08_agents.md:490)
- HS: Hooks plus the full suite on the current origin tip before anything is called ready (MCINC-4) (origin:docs/specs/00-architecture/08_agents.md:490)
- DN: A ruling enters its row as a verbatim dated note, prior text kept (M-246; Spec 137 rule 10) (origin:docs/specs/00-architecture/137_mcqueue.md:109)
- FIT: Design-fit gate: every stored or built value maps to a designed McFrontend element or a named supporting function; every designed number bound, served, populated (~/Buildo-scratch/panel-tools/PROTOCOL.md:25)
- BYL: McBylaws process: by-law step conversion; queue row first; no code names a zone, scenario or regulation id (M-61) (origin:.cursor/MCBYLAWS-QUEUE.md:100)
- STO: McStorage rulings ST-1..ST-8: headline record per (parcel, option); detail on demand; long form for bounded cohorts only (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:130)
- MCP: McProof: scope and answer key first, hand-derived from the by-law text; disputed items walked one at a time (Spec 08 11.8 MCINC-1) (origin:docs/specs/00-architecture/08_agents.md:486)
- DDV: Data-driven validation: test readings against permits, CoA and past research before asking the operator (operator 2026-10-31) (~/.claude/projects/-Users-brettpreston-macmini/memory/data-driven-bylaw-validation.md:3)
- AV3: McDonald's Airtight V3: the step standard (Spec 122/124/132 path); no exception paths; calcs as data, switches, tests first (origin:docs/specs/01-pipeline/124_step_standard_policy.md:250)
- RDG: Every reading we made ourselves carries a confidence and an evidence pointer (M-481) (origin:docs/specs/01-pipeline/69a_mcbylaw_register.md:624)
- ID: Claim every MF, FE, MB, migration, prereg round, D and M number in the ID ledger before use (MCINC-8) (origin:docs/specs/00-architecture/08_agents.md:496)
- REN: Relay check: a claim that nothing covers it is checked by a grep of the full record and the search is quoted (~/Buildo-scratch/panel-tools/PROTOCOL.md:48)

### Documents
- Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md
- McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md#L34) and docs/reports/plan-import/raw/2026-11-19/elements-by-inc.json#1
- McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md#L109-L109 and docs/reports/plan-import/raw/2026-11-19/storage-by-group.json#1

## Document sections
Cap: 120 KB in total, 12 KB per block (document blocks below; an omitted block costs its notice against the total); a block that would pass the total is listed as omitted. Sections named in a link (#L<n>-<m> or a section title) are read; with none named, the first 12 KB.

### Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md (not readable: ENOENT; read it at Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md)

### McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md (not readable: ENOENT; read it at McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md)

### McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md (not readable: ENOENT; read it at McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md)

## Decisions naming this task
- (none)

## Prior reviews and lane reports
### task-561 (this task)
- docs/reports/reviews/task-561/READERS-PLAN.md
- docs/reports/lanes/2026-12-22/mcadoptgen/REPORT.md (lane report naming task-561)
### task-560 (dependency)
- docs/reports/reviews/task-560/FINDINGS-PLAN.md
- docs/reports/reviews/task-560/FOLD-CHECK-2.md
- docs/reports/reviews/task-560/FOLD-CHECK.md
- docs/reports/reviews/task-560/GROUNDER-PLAN-2.md
- docs/reports/reviews/task-560/GROUNDER-PLAN-3.md
- docs/reports/reviews/task-560/GROUNDER-PLAN.md
- docs/reports/reviews/task-560/READERS-PLAN.md
- docs/reports/reviews/task-560/TRIAGE-PLAN.md
- docs/reports/reviews/task-560/seat-integration-1.md
- docs/reports/reviews/task-560/seat-reality-check-1.md
- docs/reports/reviews/task-560/seat-regression-1.md
- docs/reports/lanes/2026-12-22/mcadoptgen/REPORT.md (lane report naming task-560)
- docs/reports/lanes/2026-12-22/mcadoptstored/REPORT.md (lane report naming task-560)

## Dependencies
- task-560 McAdopt card: the standard element set declared once in the report schema, with up to four ad positions per option, the ready and accepted lists and the gates RS-13 and RS-15 (ADOPT.GEN-1; RR-1260, RR-1262, RR-1270, RR-1286, RR-1287) · status: BUILT
  final summary: M5: mobile/src +0 -0, src/lib +46 -13 (core.ts, project.ts, tracked.ts), src/components 0 (git diff --numstat ba68dee72..825931f60; 825931f60 adds one comment line to scripts/analysis/report-compare.mjs, outside the three trees); reused: the per-scenario ad path kept for the tree path (owed row on ad_o2 naming task-216); new: the option-literal scan. M2: the third --ruled run (-r3, drawn sha f2ac13f3) reads green, open 0, for o1 to o4, o7 and o9 to o13 with every failed row ruled to task-566 or task-567 (ruled-560.json, 106 entries); o5, o6 and o8 stub. review#1 fix check: docs/reports/lanes/2026-12-22/mcadoptgen/FIX-CHECK-3.md. AC#3 left unticked: RS-13 is strict for an accepted option and WARN for a ready one (review#6 piled under the plan grounder's reading); accepted is empty.

Review round 1: 1 fixed, 0 task, 0 ruling, 0 wontfix, 5 pile; grounder docs/reports/lanes/2026-12-22/mcadoptgen/GROUNDER.md; triage docs/reports/lanes/2026-12-22/mcadoptgen/TRIAGE.md
review#1 MED fixed 825931f
