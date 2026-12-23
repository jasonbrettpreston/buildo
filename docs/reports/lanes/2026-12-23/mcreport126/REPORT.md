# REPORT · lane mcreport126 · task-126 (MF-158, GAP.2 Pictures in) · 2026-12-23

## What landed
- C0 d0954602f (prereg-MF-158-1.json, round 299, alone); C0b 63da91662 (the panel record docs/reports/panels/MF-158.json, the review context, the card); C0c f09034118 (prereg-MF-158-2.json, round 301, rules FE-14, FE-31, FE-54; decision RR-1332).
- C1 3f754c23b: the phone first-open fix (mobile/src/hooks/useParcelLookup.ts: a found fast page is stored stale, so the report read follows and the pictures show on the first open); P tests.
- C2 b32c11d25: the storey enum [2,3,4] in the media contract (minimum 2 and maximum 4 kept), S1, S2, the 10 admin goldens.
- Merge efab4de23 of the named board commit 2c2cd0e3c (the linter fix of task-573).
- C3 eff02a2ad: src/lib/media/write.ts (buildMediaRow, checkPlace, storeMediaAsset: the INSERT, writeAdminAudit and storage.upload in one transaction, moved whole from the route); the route calls it; W2, W4, W5; descriptors, census, registry and ledger regenerated.
- C4 1579f4bda: scripts/surfaces/media-import.ts (dry run by default, --export to WebP with the rename rule, --write with an admin sign-in), media-import-rules.json, I1 to I18, the I6 mutation proof.
- C5 7e617028a: a later blueprint links to its stored concept by place (FIND_STORED_CONCEPT_SQL), D1 to D10, the DB1 arm.
- C6 4a8e10dd0: report-pictures.ts --side (the From the side stills from the tuner's side picture, one still for four places), the import reads a side manifest, R1 to R8 and R10.
- C7 e2e99447a (tests and card) and e949aa90f (data): the six renovation side keys, the enum, the label keys, the admin help line (32 places), K1 to K6 and R9.
- C8 f6fa4ddde: the Spec 126 11a.7 dated note.
- C9 51bed226d: the api.infra admin audit lock reads the one shared media write (AUDITED_HELPERS, closed list of one, pinned by a second assertion; decision RR-1334); evidence c67841e1a.
- Review inputs 71161cc0a (in-out-single.txt, 252,889 bytes over 50 files); grounder file 349723d91; fix bbea316de; round records bc61459bc and 4e4d65a3e (TRIAGE.md, STATION.pass, FIX-CHECK.md).
- STATION PASS on c67841e1a (before the review) and on bbea316de (the fix).

## Output review round 1 (single form, Output-Grounder-M8)
4 confirmed (all LOW), 7 dropped, 0 CONFLICT; all four fixed in one commit bbea316de, confirmed by FIX-CHECK.md (5 Fixed lines).
- review#1 LOW: the import reads nothing outside the given folder (a manifest name that is not a plain file name, or a real path out through a link, is refused by name); I20.
- review#2 LOW: a manifest row's file must match the sha256 and bytes the picture tool wrote; one still serving four rows still loads; I21.
- review#3 LOW: I4 covers a key outside report-images.json (unknown house-form, unknown option, a legacy stem with no place).
- review#4 LOW: the audit body pin reads code with comments and strings blanked, needs statement-start awaits inside the transaction callback; inverse arms.
- Also the reviewer's note: I19, the refused sign-in of --write.

## Where the build differs from the plan (accepted by the reviewer)
1. Storeys: the enum [2,3,4] with minimum 2 and maximum 4 kept (plan section 4 C2, the contract line).
2. buildMediaRow takes (body, decoded) (card line 232).
3. storeMediaAsset takes withTx and storage, not db (card line 234).
4. The rename table is derived from picture_keys (card lines 270, 446; I16).
5. "short" is fewer than the fullest cell of the same place (card line 330).
6. Suite side rows are not made (plan section 3e).
7. One side PNG serves four manifest rows; manifest rows are checked against the tool's sha256 and bytes, not by the named-file duplicate check (plan section 3e).
8. KEPT_O7 gains five /side twins, not six (plan section 5, K3).
9. C3 over its per-commit cap (39,338 against 37,000; cause: prereg 2).
Slips recorded: the C7 red is a direct-run red (e2e99447a landed unrefused); the #20 comparison was not run after C7 (see Acceptance).

## Acceptance
#1 to #16, #19, #21 (report-schema.mjs --check exit 0, RS-13 WARN, RS-14 PASS), #22, #23, #24 (seat-integration-2.md and seat-reality-check-2.md, ruled in GROUNDER-PLAN-2.md), #25 met. #17 and #18 open, owner task-544 (the test-stack load, the typed GO, the operator's phone walk). #20 open with #18, owner task-544 (decision RR-1335): the comparison (report-compare.mjs run, --out in this lane folder, one attempt, 15-minute limit) was NOT RUN TO A RESULT: the phone app on web at port 8099 served the Expo starter page ("Welcome to Expo"), so [data-testid="report-host"] never showed; 7 of 12 measures timed out at 120 s each and the limit stopped the run; nothing was written to the --out folder; the run log is compare-run.log beside this file.
M5: mobile/src/hooks/useParcelLookup.ts +8 -8; src/lib/media/write.ts +174 -0 (the route's write moved whole and reused by the import); src/components 0 (git diff --numstat d0954602f~1 bbea316de).

## Not verified
- DB1 (src/tests/db/media-assets.db.test.ts arm (i)) not run: needs a test database; first proven by task-544's test-stack load.
- The pictures on the phone: the operator's walk (#18).

STATUS: ready
