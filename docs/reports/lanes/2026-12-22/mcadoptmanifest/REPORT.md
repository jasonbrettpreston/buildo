# REPORT · lane mcadoptmanifest · task-561 (MF-149, McAdopt card 3, ADOPT.GEN-2) · 2026-12-22

## What landed
- Commit 0 b5964dc2c (records): prereg-MF-149-1.json (round 290; totals copied by script from prereg-MF-157-1.json, round 298), the panel record, the launch review context. FE-05, FE-18 and FE-34 read RULED at the parent.
- C1 d92a6af62: scripts/surfaces/_schema/report-mock-manifest.json and its key extract scripts/surfaces/_schema/field-table-v34.keys.json (written by the lane builder build-manifest.mjs after a sha256 check of the signed table FIELD-TABLE-v34.md), gate RS-14 in scripts/analysis/report-schema.mjs, tests T1 to T10 and M1 to M7, typed factories, the RS-14 schema page row, red, planted and green evidence.
- C2 90b938788: two dated lines on docs/specs/02-web-admin/mcadopt-standard.md (after rule 7, under M3), the FE-34 in-cell note in Spec 135, Spec 136 regenerated (fe.34 Status line +2 to +3 dated notes).
- Review inputs bf14edcf8 (in-out-single.txt, 178,075 bytes over 17 files); grounder file 63b573d23; fix 0d62e7162; round records 9aaf87ae6.
- STATION PASS on 90b938788 (before the review) and on 0d62e7162 (the fix).

## Output review round 1 (single form, Output-Reviewer-P9)
7 confirmed (1 MED, 4 LOW, 2 NIT), 3 dropped, 0 CONFLICT; all seven fixed in one commit 0d62e7162, confirmed by FIX-CHECK.md (11 Fixed lines).
- review#1 MED: RS-14 now refuses a table row with no key extract entry of its kind under a group mapped to its element (T9 closure case).
- review#2 LOW: RS-14 refuses a legacy row whose key the extract prints under that element or lists as mock-only (T11).
- review#3 LOW: the manifest comment states AC 4 not met in part (below).
- review#4 LOW: the grammar lock checks each string by its field's closed values or pattern.
- review#5 NIT: the factory case asserts both pin lines and uses the key extract factory.
- review#6 LOW: the part attribute region is read as a content binding; the manifest gains the legacy row variances/nbr.region (owner task-566), legacy_max 212 to 213 (T12). Decision by the orchestrator under RR-1311, reversible: a later card drops the row and the read.
- review#7 NIT: the C1 green evidence files carry the full commit-msg hook line.

## Built counts (the builder's, after the fix)
382 rows: table 91 (content 66, field 21, position 4), legacy 213 (content 136, field 77), mock_only 78. Binding pairs 256 (content 163, field 92, position 1); table pairs by the same-element rule 27 content, 15 field, 1 position. legacy_max 213. 73 parts outside the 12 elements (owed to task-564 and task-565). Printed (+N) hidden totals 658 over 81 lists. Key extract 21,698 B (sha256 390dc849...), unchanged by the fix.

## AC 4: not met in part
77 of the 92 field pairs bound in the 12 standard elements are legacy rows naming a declaration path, not a signed table row, because the signed table prints a field only for the size, above and side, and cost elements and only the first six keys of each list. The route is an operator re-print of the table at a new sha, then one builder commit (plan section 13 item 2).

## Where the build differs from the plan
1. Rows: 382 against about 360; mock_only 78 against 57 to 67 (a key with several group tags takes one row per mapped element; the reviewer recomputed and dropped this as correct). Legacy 212 at C1 (the plan's about 213 counted the position pair), 213 after review#6.
2. Key extract 21,698 B against 15,000 expected (high 22,000).
3. C2 spec diff 32,958 B against 10,120 expected: the FE-34 row is one long line rewritten whole. Readings: C0 8,442; C1 144,931; C2 178,075; after the fix 191,067 (stop 230,000).
4. C2 built BEFORE the task-563 fold, with no board merge and no rebase, under the orchestrator's order ruling ~/Buildo-scratch/lanes-20261222/adopt561/ORDER-RULING-C2.txt (Order-Grounder-Q4; Spec 137 section 7.4), a difference from the plan grounder's D7 item 2. The inserts are separate hunks from task-563's section 1 note.
5. Region (review#6): RS-14 reads content, field and region, not only content and field as the plan wrote.
6. Logged choices: ad position rows are table rows on the first ruled (ad) row (M5 checks them, M3 skips them); mock_only rows under concepts are owned by task-567, all others by task-566; table_groups carry a basis and the above_side split rule; the extract uses the table's short group tags; T9's green flip is proven on RS-14 only; M2 pins the extract sha as a literal and re-hashes the file; absolute paths stripped from evidence; two red attempts at C1, one per test file.
7. The M7 test first matched "to lot" inside "to lot_details"; fixed with a word boundary before C1 landed.

## Acceptance
#1, #2 (not applicable, nothing drawn), #3 (green with RS-14; the RS-13 strict half vacuous, accepted is empty), #5 (mobile/src, src/lib, src/components: 0 lines added or removed, git diff --numstat fde7fef9d..0d62e7162; report-schema.mjs reused), #6, #7, #8 (met on the Reading of RR-1303), #9, #10, #11, #12 met. #4 not met in part (above), left unticked.

## Not verified
- Which card draws lot_size (owner task-566 is a membership-checked hint).
- Whether any printed field in the signed table is cut with an ellipsis (the builder grammar check passed on every key).
- The operator's confirm that RR-1303 covers the table at sha256 cf2a3c8c (a Reading; plan section 13 item 1).

STATUS: ready
