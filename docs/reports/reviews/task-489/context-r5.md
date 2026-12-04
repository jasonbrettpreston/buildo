# Review context for task-489 (no plan id) written 2026-12-04 by backlog-brief.mjs (round 5)

## Task
task-489 report shell follow-ups (task-484 round 2)
status: RUNNING · milestone: m-3 · assignee: @lane-mcreport489 · labels: McFrontend, LANE-REPORT

## Description
What it brings: two things on the report page.

(1) The heart's web press can clear a favourite. The web mount's heart action maps the form's empty favourite to null before PATCH /api/parcels/tracked (the body is favourite min(1) nullable, strict), through a tested helper, and the ReportHeart comment says so (task-484 review round 2, out-code-review-p6#1). Only the empty string clears; a missing or non-string value is refused.

(2) task-128's eight About this lot rows.
- Through lot, irregular, sixplex area, holding zone, exception number, zoning ambiguous and abuts a major street read from their parcels columns.
- Through lot, irregular and zoning ambiguous are read through their lineage columns (centreline version, frontage_m, zoning_base_source_id), so an unchecked lot shows the dash, not No.
- The exception number is shown in plain digits (exception_number read as text, the existing text rule; 1234, never 1,234).
- Abuts a major street reads parcels.on_policy_road as Yes or No (RR-0742 item 1). A No saved while the major-streets map was out of date can be wrong; the operator ruled the row shows the stored value now, with the limit written down and a later card to fix it (RR-0746, MORNING-DECISIONS.md:3869, operator, verbatim: 1 yes 2. reco approved; decision-343).
- Neighbourhood shows the ruled Not yet available text (page-text.json pending.available; RR-0661 A2; RR-0742 item 2).

type: fix

Rulings:
- RR-0738 (2026-12-03, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3825), operator, verbatim: "yes to both" (Q-B: the eight rows are kept and built on task-489; Q-C: the heart fix is built now as a tested helper).
- RR-0742 (2026-12-03, same file :3846), operator, verbatim: "1 y 2no 3 ?" (1: abuts a major street shows the stored value, parcels.on_policy_road; 2: the neighbourhood name is not brought in on this card; 3: not answered, explained in the plan: plain digits are built).
- Also RR-0661 A2, RR-0646, RR-0652, RR-0662.
- Rule: Spec 136 fe.63 (docs/specs/02-web-admin/136_mcfrontend_handbook.md:220), "or null to clear"; fe.06; fe.18; fe.34.

Files: backlog/tasks/task-489 - report-shell-follow-ups-task-484-round-2.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-106-2.json, docs/reports/panels/MF-106.json, src/components/report/ReportPage.tsx, src/app/api/parcels/tracked/types.ts, src/tests/surfaces/report-favourite.logic.test.ts, scripts/surfaces/_schema/seed-report-v2.mjs, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/_schema/report-presentation.json, scripts/surfaces/_schema/report-page.json, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.descriptor.json, scripts/surfaces/_schema/census/mobile-product.json, docs/reference/maxbld-report-v2-schema.md, docs/reference/maxbld-report-v2.sample.json, src/lib/report-projection/read-stored.ts, scripts/steps/_schema/src-sql-ledger.json, scripts/steps/_schema/consumer-registry.json, docs/specs/01-pipeline/55_source_parcels.md, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/, src/tests/factories.ts, src/tests/report-schema.logic.test.ts, src/tests/surfaces/report-shell-fields.logic.test.ts, src/tests/surfaces/report-honest-k2b.logic.test.ts, src/tests/surfaces/engine-inputs-bind.logic.test.ts, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/report-page.ui.test.tsx, src/tests/customer-report-read.logic.test.ts, src/tests/admin-report-preview-live.logic.test.ts, docs/specs/01-pipeline/62_source_centreline.md, docs/specs/01-pipeline/65_enrich_parcels.md, docs/specs/01-pipeline/67_maxbuild_bylaw_derivation.md, docs/specs/01-pipeline/78_optimal_lot_configuration.md

Generators (the plan, section 6):
- seed-report-v2.mjs: decl, presentation (it also writes the rulings and catalogue-fields files, expected unchanged)
- report-schema.mjs: docs/reference schema and sample
- report-fields.mjs: --check only; the field inventory is expected unchanged (it reads its own report-fields.decl.json), so its two files are not on the Files line
- src-sql-ledger.mjs: ledger
- gates/consumer-registry.mjs: consumer registry
- npm run target-files: Spec 55 block
- report-capture.ts: report goldens
- report-page-capture.ts: page goldens, props, landing sample
- the props `props` member is set by hand, once, last; then the phone tests run

Not in scope:
- the live web mount (task-287);
- favourite-first ordering;
- the corner-lot lineage read;
- the laneway row;
- the neighbourhood name source (a later card that needs the operator's word, RR-0742 item 2);
- a new plain page rule (the text rule shows plain digits; the rule is only a fallback);
- a trustworthy major-street No (a later card: per-lot freshness of the major-street layer, or NULL on a stale run);
- the task-484 round-2 wontfix NITs;
- task-497's LOW findings.

Ruled by the operator (RR-0746, MORNING-DECISIONS.md:3869, operator, verbatim: 1 yes 2. reco approved; decision-343): the Abuts a major street row shows the stored Yes or No now; the limit is written down (plan section 2); a later card makes the No trustworthy.

Queue row: MF-106 (the orchestrator writes the dated note on the board at launch). Prereg: prereg-MF-106-2, round 239 (the lane claims it). No DB step.

Size: about 145,000 characters calibrated (about 88,000 raw), so two review parts at 80,000. Stop at 160,000; over it, the eight rows become a successor card at the commit 1 / commit 2 boundary, put to the operator.

Depends on: task-484 (folded 09b43367a).

## Acceptance criteria

## Implementation Plan
#### PLAN-489-v3: task-489, report shell follow-ups (task-484 round 2) and task-128's eight About this lot rows

Known traps: Spec 137 §7.6 sha256:dd765dcdab10

Head: 9dc896445 (wf2/board). Every cite was re-read at this head. The commits since v2's head 239ca590e (c6603e9d9, 9c983af8a, 7cff35795, 9dc896445) are records commits that change only backlog card files (git diff --name-only 239ca590e 9dc896445 lists only backlog/tasks/). Lane: mcreport489. Queue row: MF-106. Type: fix. Domain: Cross-Domain (the report page table and component, the tracked route types, the parcels read).

#### 0. Rulings and scope
- **RR-0738** (2026-12-03; heading at ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3824, words at MORNING-DECISIONS.md:3825). Operator, verbatim: "yes to both".
- Ruled (MD:3827): "Q-B yes, the eight extra About this lot rows (through lot, irregular, sixplex area, holding zone, exception number, zoning ambiguous, abuts a major street, neighbourhood) are kept and built on task-489. Q-C yes, the heart fix is built now as a tested helper."
- The question he answered (~/Buildo-scratch/lanes-20261202/OPT-LANE-REPORT.md:466) said "abuts a major street shows NYA because it has no column".
- **RR-0742** (2026-12-03; heading at MD:3845, words at MORNING-DECISIONS.md:3846). Operator, verbatim: "1 y 2no 3 ?".
- Ruled (MD:3848): "1 yes, the abuts a major street row shows the stored value (parcels.on_policy_road). 2 no, the neighbourhood name is not brought in on this card; the row reads Not yet available. 3 not answered: he asks what it means; to be explained."
- It answers v1's Q1 (yes) and Q2 (no). Plan review found a limit of the item 1 answer (a stored No can be wrong). That was put to him as one question and RULED yes by the operator (RR-0746, 2026-12-04, MORNING-DECISIONS.md:3869, verbatim: 1 yes 2. reco approved) (section 9). Item 3 is now an explanation only: the plain form is built (section 9).
- **Card scope:** out-code-review-p6#1 (~/Buildo-scratch/lanes-20261201/mcreport484/grounder-r2/GROUNDER.md:36). The MB-44 web mount passes a heart action that maps the form's empty favourite to null before PATCH /api/parcels/tracked. It comes with a test, and the ReportHeart comment says so. Plus task-128's eight rows (RR-0738), with F15 bound (RR-0742 item 1).
- **Rows source:** the operator's rulings of 2026-11-10 (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:674, :678). Line :678 reads "Added to the lot details: abuts a major street (parcels.on_policy_road, migrations 165/277) and neighbourhood details".
- **Other rulings used:**
- RR-0646 (the report matches existing database fields; MD:3299);
- RR-0661 A2 (Not yet available for a value with no field; words at MD:3376);
- RR-0652 and RR-0662 (the heart; words at MD:3336 and MD:3384).
- **Corrections to OPT-LANE-REPORT.md CARD 2 at this head:**
- The ReportHeart type is at src/components/report/ReportPage.tsx:23. The hidden favourite input is at ReportPage.tsx:30 (`value={on ? '' : s.id}`). The comment is at :10-13. (v2 wrongly cited :21 and :31.)
- The strict body is src/app/api/parcels/tracked/types.ts:20-22 (favourite `z.string().min(1).max(OPTION_ID_MAX).nullable()`, required, not optional).
- The mount still throws at src/app/(maxbld)/parcel-tool/[parcelId]/page.tsx:20-21; task-287 is WAITS.
- parcels.on_policy_road EXISTS: src/lib/db/generated/schema.ts:932, a nullable boolean with no default (migrations/165_parcels_zoning_columns.sql:63; migrations/277_enrich_parcels_major_street_variables.sql:23).
- The neighbourhood name is NOT a parcels column: parcels.neighbourhood_id is at :1004, and the name is neighbourhoods.name at :1137.
- task-484 is folded (09b43367a).
- **Lane branches:** no running wf2/mc* lane changes a cited file.
- wf2/mcapp269 holds 3 commits that are not on the board. They are 2026-11-28 review records of task-269, which is DONE and was folded at 92fab6e9d. It is not a running lane.
- task-495 (card B, status LATER) lists some of the same generated outputs on its Files line: report-v2.decl.json, maxbld-report-v2-schema.md, web_landing.sample.json and the src/tests/fixtures/report-page/ goldens. Whichever card folds second re-runs the generators of section 6 on top of the first.

#### 1. Rules quoted first
- **fe.63** (docs/specs/02-web-admin/136_mcfrontend_handbook.md:220): "the page option section id from a closed server list, or null to clear".
- **fe.05** (:46): "no maths in the UI". The helper is outside the no-maths scan folders (src/tests/surfaces/report-no-maths.logic.test.ts:28) and does no arithmetic. The plain exception number is a SQL cast in the producer's read, not UI maths.
- **fe.06** (:49): honest display. A yes/no column that a writer fills with false when it has no data is read through a lineage column, as K2 does (src/lib/report-projection/read-stored.ts:29-33).
- This card applies that to is_through_lot, is_irregular and zoning_is_ambiguous (section 2).
- on_policy_road has no per-lot lineage column, so it is read bare and its limit is stated (section 2; RULED yes by the operator (RR-0746, 2026-12-04, MORNING-DECISIONS.md:3869, verbatim: 1 yes 2. reco approved), section 9).
- **fe.18** (:85): the closed binding sources (the protected scripts/surfaces/_schema/binding-sources.json). No new source kind.
- **fe.34** (:133): one page-tree contract.
- **fe.46** (:169): "a new library, a new component kind or a new binding outside §11b.5 is an operator ruling before it is built".
- The rows reuse the existing Rows component (web ReportPage.tsx lot_facts :384) and groupRows (phone, mobile/src/components/surfaces/ReportBinding.tsx:357).
- No new page rule: the exception number uses the existing text rule (section 2).
- **Spec 132:** attached through scripts/steps/_schema/** (rule-lists.json row step-pipeline). The src SQL ledger and target-files checks run at pre-commit (.husky/pre-commit:22-23).
- **Spec-diff hook** (scripts/hooks/check-spec-diff.mjs:50, `N_A_RE = /^Spec-diff: N-A (\S.*)$/`): commit 2 stages a descriptor.json and scripts/steps paths, so it carries a Spec-diff: N-A trailer with its why (section 5).
- **Spec 137** section 7.6 (traps below) and :84 (status line). The orchestrator moves MF-106 (RR-0690 decision 4).

#### 2. The rows (field table; parcels columns from src/lib/db/generated/schema.ts, table starts :884)
| Row (label, proposed) | Brief id | Source and read | Rule | What the dash means |
|---|---|---|---|---|
| Through lot | F9 | is_through_lot :952 (NOT NULL DEFAULT false), read as `CASE WHEN centreline_dataset_version_when_enriched IS NULL THEN NULL ELSE is_through_lot END AS is_through_lot` (:954; migration 174:19) | yes_no | not yet checked (centreline enrichment not run) |
| Irregular lot | F10 | is_irregular :906 (DEFAULT false, nullable; migration 022:6), read as `CASE WHEN frontage_m IS NULL THEN NULL ELSE is_irregular END AS is_irregular` | yes_no | not measured (no frontage) |
| In the sixplex area | F11 | in_sixplex_area :1044 (NULL by design when unclassified, check :1057), read bare | yes_no | not classified |
| Holding zone | F12 | zoning_holding :911 (text), read bare, shown as stored (the holding symbol, as the zone string is shown) | text | none or not known |
| Exception number | F13 | exception_number :926 (integer, nullable, no default), read as `exception_number::text AS exception_number`, shown in plain digits (1234, never 1,234) | text | none or not known |
| Zoning is ambiguous | F14 | zoning_is_ambiguous :941 (nullable; migration 165:73), read as `CASE WHEN zoning_base_source_id IS NULL THEN NULL ELSE zoning_is_ambiguous END AS zoning_is_ambiguous` (zoning_base_source_id :939; migration 165:71) | yes_no | no base zone matched, or zoning not yet run |
| Abuts a major street | F15 | on_policy_road :932 (nullable, no default; migration 165:63), read bare, no CASE (RR-0742 item 1; RULED yes by the operator (RR-0746, 2026-12-04, MORNING-DECISIONS.md:3869, verbatim: 1 yes 2. reco approved), section 9) | yes_no | not yet checked (enrich_parcels pass 1 not run) |
| Neighbourhood | F16 | none on this card (the name is neighbourhoods.name :1137; RR-0742 item 2) | pending "available" | Not yet available (the ruled text, not the dash) |

- **Why is_irregular is guarded (plan-error-paths#1, reality-check#1):**
- The loader writes is_irregular false when dims is null: scripts/lib/compute/load-parcels.js:436 `is_irregular: dims ? dims.is_irregular : false`.
- In that same case frontage_m is null: :412 `const frontageM = dims ? dims.frontage_m : null;`, written at :427.
- So frontage_m bounds the false, and no new column is needed.
- A lot whose dims exist but whose frontage is null also shows the dash. That is the honest side.
- UNVERIFIED: lots loaded before migration 022 may hold the default false with a frontage.
- **Why zoning_is_ambiguous is guarded (reality-check#2):**
- enrich_parcels writes `COALESCE(ba.zoning_is_ambiguous, false) AS zoning_is_ambiguous` (scripts/lib/compute/enrich-parcels.js:416). A lot with no matched base-zone row is written No.
- The same select writes `ba.zoning_base_source_id` (:413), which is NULL when no base row matched (base_agg :390).
- A lot that was never run is already NULL (migration 165:73, no default).
- **The holding zone and exception rows (reality-check#4):** in both columns NULL also means "none" (no holding provision, no exception). On these two rows the dash means none or not known. This is the ruled dash (fe.06), with no new word on the page. The range of stored values stays under UNVERIFIED.
- **When on_policy_road holds a value (trap 8):**
- Writer: enrich_parcels pass 1. The membership arm is enrich-parcels.js:148. The name-plus-distance or corner/through-flank join is at :302-306.
- It is NULL until pass 1 has run on the lot (the page then shows the dash). After pass 1 it is true or false.
- The limit, stated plainly: a Yes is reliable. A No may come from either of two causes:
  - a major-street layer that was stale at run time: the pass writes `false AS` the column (:315-318), the stale set is run-level (:293), and no per-lot column records it;
  - a section of road the Major Streets map does not hold (:295-297).
- The page cannot tell either kind of No from a real No. This card shows the stored Yes or No (RR-0742 item 1). The later card is named under Not built here. The operator ruled this (RR-0746; section 9).
- **Not yet available text source:** scripts/surfaces/_schema/report-v2-seed/page-text.json:103 `"pending.available": "Not yet available"`, reached through report-page.json `pending_texts.available`. Ruled RR-0661 A2.
- F16 uses the same part form as the laneway row F8 (`{"role":"row.value","brief":"F8","pending":"available","why":...}`, report-page.json:2595-2599).
- F16's `why` names RR-0738 and RR-0742 item 2.
- **F15 part:** the K2 field-part form of F7 (report-page.json:2585-2590): `field` on_policy_road, `rule` yes_no, `key` lot.major_street.value.
- **F13 part:** a field part with `rule` text (the form of the zone row, report-page.json:2552).
- **The text type passes the checks (verified by reading):**
- RS-3 checks only that the column exists in the migrations (scripts/analysis/report-schema.mjs:202-208). RS-2 checks only the whitelist path (:200).
- The decl type text maps to string (:392, :419), and no gate compares the decl type with the column type.
- project.ts:314-322 hands a parcels column to formatTextRule, and the text rule shows a non-empty string as stored (format.ts:80).
- So F13 is declared type text, source parcels:exception_number.
- Fallback, only if a check refuses it at the lane: a new plain page rule (src/lib/report-projection/format.ts PAGE_RULES :19 and a case beside :58, with pins at src/tests/admin-report-preview-live.logic.test.ts:110-127 and :134). format.ts is then added to the Files line by dated note.
- **The ruled dash:** src/lib/report-projection/format.ts:69-72 (a refused value sends nothing; Spec 78 section 6.6 rule 5). yes_no is at :79, text at :80.
- **Labels:** new page texts lot.through, lot.irregular, lot.sixplex, lot.holding, lot.exception, lot.ambiguous, lot.major_street, lot.neighbourhood.
- Words are proposed from the operator's 2026-11-10 list (open-questions.md:674, :678).
- No digits, so the B2 digits lock stays green (src/tests/admin-report-preview-live.logic.test.ts:208-215; the scan floor at :253 is `>= 90`, so it does not move).
- **Brief ids F9 to F16:** new, beyond REPORT-LAYOUT-BRIEF-v4. They get a dated comment in the closed list (src/tests/surfaces/report-page.logic.test.ts:34-40), as task-484 did for A2.x and F3.x.
- **Layout:** appended after F8 in the lot section, in the existing list.
- At 375 px the label sits left and the value right in the flex row; long labels wrap.
- Tablet and wide use the same one column (RR-0661 Q6).

#### 3. The heart fix (Q-C yes)
- **Comment:** ReportPage.tsx:10-13 is rewritten in place as the same 4 lines, so the line cites into the file do not move.
- The rewrite must keep the MF-106 intent facts the lines hold today:
  - the heart comes from an OPTIONAL host prop (the FE-60 act shape);
  - no prop draws nothing (the admin preview and the landing stay as they are; the live web mount waits MB-44);
  - it sits in a row above the picture (top right of the frame, not on the image);
  - its name is the phone's page texts (heart.mark, heart.marked) with the option's label part;
  - the page itself carries no user key.
- It adds that the mount's server action passes the form's favourite through favouriteBodyFromForm (src/app/api/parcels/tracked/types.ts). That helper maps the empty value posted on the hearted option to null before PATCH /api/parcels/tracked (strict body: an option id or null).
- No quoted field or target literal goes in. The quoted-name scan at src/tests/surfaces/report-page.ui.test.tsx:92-96 is rerun after the edit.
- **Helper:** appended after types.ts:51 (the last line), so the cites :1, :4, :15, :19 and :38 elsewhere do not move:
`export const favouriteBodyFromForm = (parcelId: string, value: unknown) => TrackedFavouriteBodySchema.safeParse({ parcel_id: parcelId, favourite: value === '' ? null : (value ?? undefined) });`
- Only the empty string becomes null (a clear).
- A missing value (null from FormData.get, or undefined) becomes undefined. The schema has no optional favourite, so it refuses. A non-string (a number, a File) is refused by `z.string()`. So a missing or non-string value is refused and never parses as a clear (plan-error-paths#2).
- It has a one-line comment citing fe.63 and out-code-review-p6#1.
- The parameter is `unknown`, not FormData. mobile/ names this file only in comments (mobile/src/hooks/useTrackedLots.ts:8, mobile/src/lib/trackedLots.ts:10).
- knip treats src/app/** as entries (knip.json).

#### 4. Tests first (red at the parent, then green)
- **T1**, src/tests/surfaces/report-favourite.logic.test.ts (b2): the o2 form posts favourite "" and every other form posts its own id.
- It is green at the parent, because it pins the hidden favourite input at ReportPage.tsx:30.
- Red is shown by a planted copy kept in the lane folder and removed before the commit (task-484 round 2 precedent).
- **T2**, same file (e):
- '' → { parcel_id, favourite: null };
- 'o3' → 'o3';
- null refused (not a clear);
- missing (undefined) refused;
- a non-string (5, and a Blob) refused;
- TrackedFavouriteBodySchema refuses '' directly;
- round trip from T1's markup.
- Red at the parent: the import does not resolve.
- **T3**, src/tests/surfaces/report-shell-fields.logic.test.ts:
- The lot field list at :101 gains the seven bound fields: is_through_lot, is_irregular, in_sixplex_area, zoning_holding, exception_number, zoning_is_ambiguous, on_policy_road.
- F13 is a field part with rule text. F15 is a field part (on_policy_road, yes_no). F16 alone is pending "available", with a why that names RR-0742 item 2.
- PARCEL_SQL carries the three lineage CASE reads, `exception_number::text AS exception_number`, and bare in_sixplex_area, zoning_holding and on_policy_road.
- A planted red for each CASE-guarded column: a copy of PARCEL_SQL with a bare is_through_lot, a bare is_irregular, or a bare zoning_is_ambiguous read fails the same assertion. A bare exception_number read is red as well.
- Red at the parent: :101 lacks the seven fields.
- **T4**, src/tests/surfaces/report-honest-k2b.logic.test.ts:
- The exact yes_no lot column list at :42 gains is_through_lot, is_irregular, in_sixplex_area, zoning_is_ambiguous and on_policy_road.
- It gets a planted red per new member (the list without that member fails).
- A dated comment says which members are CASE-guarded (is_through_lot, is_irregular, zoning_is_ambiguous) and which are read bare (on_policy_road only, ruled by the operator, RR-0746; in_sixplex_area is NULL by design).
- :44-51 gain the cases: on_policy_road true sends 'Yes'; null sends nothing; plus the null cases of the other four.
- A planted red for each CASE-guarded column, through the same PARCEL_SQL assertion as T3.
- Red at the parent: :42 is exact.
- **T5**, src/tests/report-schema.logic.test.ts: the parcel.lot.* path and source list at :193, and the live list at :198-207 (task-484 commit 2 form), gain the seven fields. Red at the parent: :193 is exact. RS-2 and RS-3 PASS.
- **T6**, src/tests/surfaces/engine-inputs-bind.logic.test.ts:21: FACT_COLUMNS gains the seven bound columns, not eight. The check at :28 fails only on a bound column missing from the list, and the lineage columns are never bound.
- **T7**, src/tests/surfaces/report-page.logic.test.ts: BRIEF_IDS gains F9 to F16 (dated comment); the lot section order.
- **T8**, src/tests/surfaces/report-page.ui.test.tsx: eight new rows are drawn in order. At 375 px each row is one flex line (label, value), with no new element kind.
- **T9**, src/tests/customer-report-read.logic.test.ts:158, :169: the stored values map gains the seven new value keys (lot.major_street.value among them) from a planted row. Exception number '1234' sends '1234'. Nulls send nothing.
- **T10**, report-favourite (a): stays green unedited (no new key holds favourite or uid).
- **Load lock (no edit):** read-stored.ts:38 throws "MB-93: page field source parcels:<column> is not in the static parcels read" while a new field is bound and PARCEL_SELECTED (:37) lacks it. It is green once :37 gains the seven.
- **Readers kept green, not edited:**
- src/tests/surfaces/report-footer-date.logic.test.ts:104 reads PARCEL_SQL by regex, so PARCEL_SQL stays one static template literal.
- The factory consumers src/tests/parcels-tracked.infra.test.ts and src/tests/report-record.infra.test.ts.
- The phone tests in section 5.
- **Red attempts:**
- T2 is staged alone with the card file for commit 1.
- T3 to T9 are staged alone for commit 2.
- Each refusal is saved as lane red.out (written once, last; a second write takes the next number).

#### 5. Commits in order
- **Before commit 0:**
- The lane claims round-239. It is free in ~/Buildo-scratch/ids at this head; round-236 is task-497's, and round-237, round-238 and round-loop1-89 are task-495's (card B).
- The orchestrator writes this plan, the Description Files line on the card and the MF-106 note (section 10).
- **Commit 0 (records, alone, with the card file; .cursor/MCBYLAWS-QUEUE.md:109):** prereg-MF-106-2.json in the form of prereg-MF-108-2.json, with:
- task MF-106, round 239, plan_ref PLAN-489-v3;
- rules ["FE-05", "FE-06", "FE-18", "FE-34", "FE-63"] (all RULED; Spec 136 status lines);
- expected_moves [] and the CoA totals copied from prereg-MF-106-1.json;
- expected_other_moves:
  - the heart mapping;
  - eight About this lot rows: seven bound (three through lineage CASE reads, the exception number in plain digits, abuts a major street per RR-0742 item 1) and neighbourhood Not yet available per RR-0742 item 2;
  - the generated surface files follow.
- The gate reads the newest prereg-MF-106-k (scripts/analysis/mcbylaws/cite-arms.mjs:83-99, findFrontendPrereg).
- **Commit 1 (the heart):** the comment, the helper, T1, T2, and a 4-line task-489 note in docs/reports/panels/MF-106.json. No generated output moves.
- **Commit 2 (the rows), hand edits:**
- **seed-report-v2.mjs:** a new per-column loop after the task-484 loop (seed :487-489), source parcels:<column>, with type text for zoning_holding and exception_number and boolean for the five yes/no columns.
  - The K2 loop at :474 is left as it is: on_policy_road does not join it, because its note "null (never enriched) shows the dash" is false for on_policy_road.
  - The generated note is worded per column:
    - through lot: null until the centreline enrichment has run, the dash;
    - irregular: null when the lot has no measured frontage, the dash;
    - sixplex: null when unclassified, the dash;
    - holding and exception: null means none or not known, the dash; the exception number read as text, plain digits;
    - ambiguous: null when no base zone matched or zoning not yet run, the dash;
    - major street: Yes is reliable; a No may come from a stale major-street layer or from road the map does not hold; null until enrich_parcels pass 1, the dash.
- **report-page.json:** the lot section F9 to F16 (F13 and F15 field parts, F16 pending).
- **page-text.json:** eight labels.
- **read-stored.ts:**
  - PARCEL_SQL (:31-36) gains the three CASE reads, the exception cast and the three bare reads, as one static template.
  - PARCEL_SELECTED (:37) gains the seven names.
  - The K2 comment at :29 gains one line naming the new guards.
- **mobile_parcel_detail.descriptor.json:** the S-001 field_whitelist gains seven paths (RS-2), with the census mobile-product.json mirror.
- **factories.ts:** StoredParcelRow (:854) gains only the seven columns the select returns (the CASE aliases back to the bound name; no lineage column). They default to null so the admin response-key pins (:411, :432) stay as they are.
- T3 to T9.
- **Commit 2, then the generators (section 6).**
- **Phone test run after step 9 (props), before commit 2 is called done:** `npm --prefix mobile run test:ci -- --coverage=false --silent` (the pre-push form, .husky/pre-push-checks.sh:13).
- It covers the phone tests that read the regenerated props fixtures: mobile/__tests__/reportScreens.golden.test.ts:115 (`reportProps(viewOf(n))` equals `g.props`), mobile/__tests__/reportPage.behaviour.test.tsx:38 and mobile/__tests__/reportScreen.mount.behaviour.test.tsx:54.
- Pre-commit runs them only when phone files are staged (RR-0704 item 5), and none are. Pre-push runs them again.
- **Trailers on commits 1 and 2:**
- `Task: task-489`
- `McFrontend-Task: MF-106`
- `Operator-Ruling: RR-0738 (2026-12-03, MD:3825, "yes to both"), RR-0742 (2026-12-03, MD:3846, "1 y 2no 3 ?"), RR-0661 (MD:3376, "A2 yes"), RR-0662 (MD:3384, "1. reco approved")`
- The cites name the MORNING-DECISIONS.md line that carries the words (the headings are :3824 and :3845).
- **Commit 2 also carries:** `Spec-diff: N-A the seven S-001 whitelist paths and the regenerated ledger, registry and Spec 55 block follow the declared rows; no spec text moves here`.
- The precedent is the trailers of task-484 commits 2 and 3 (ded8f47f9, 265e79167).
- The why covers Spec 100: no Spec 100 section 3.2 dated note is added (docs/specs/03-mobile/100_mobile_parcel_cost_tool.md:137 recorded task-484's five paths). This card's seven paths are named in the commit 2 message and in the MF-106 panel note.
- **Message rules:** messages name only the prereg FE ids (scripts/analysis/mcbylaws/cite-parse.mjs:31). They write no M-n, LC-n, R-XX, INV-n or BOOT-1 token and do not write MB-44. Each draft is run through `node scripts/analysis/mcbylaws/gate.mjs --commit-msg <file>`.
- **Pre-commit checks:** typecheck, lint, the related unit tests, and the --check generators.
- **After commit 2:**
- station;
- the size stop (section 8);
- output review in two parts at --max 80000 (task-497 precedent, MD:3771);
- grounder;
- commit 3: review records;
- commit 4: the two-commit close;
- fold as a merge commit with the board as first parent.

#### 6. Generated outputs (commit 2), in order
1. `node scripts/surfaces/_schema/seed-report-v2.mjs --write` (the flags are exactly --write or --check, seed :33-34). The seed writes four files:
 - scripts/surfaces/_schema/report-v2.decl.json (seven decl fields with their per-column notes; the decl sample lot_facts_159_angus gains parcel.lot.exception_number: null, seed :534, once the path is declared);
 - scripts/surfaces/_schema/report-presentation.json (eight labels);
 - report-v2.rulings.json (seed :577) and report-v2-seed/catalogue-fields.json (seed :578): both expected unchanged. If either moves, it joins the Files line by dated note.
 - Then --check by hand.
2. `node scripts/analysis/report-schema.mjs --write`: docs/reference/maxbld-report-v2-schema.md and docs/reference/maxbld-report-v2.sample.json.
 - These are the two that task-484 commit 2 (ded8f47f9) moved.
 - If --check names .types.ts or .schema.json, they join by dated note. ded8f47f9 added decl fields without moving them.
3. `node scripts/analysis/report-fields.mjs --check` only. No change is expected:
 - it reads its own report-fields.decl.json (report-fields.mjs:36), plus vocab, the lineage snapshot, logic variables and witness traces (:93-131);
 - S-001 is not declared there (:469-473), so report-v2.decl.json is not read;
 - task-484 commit 2 (ded8f47f9) did not move the inventory.
 - The two inventory files are off the Files line. If --check drifts, they join by dated note.
4. `node scripts/analysis/src-sql-ledger.mjs --write`: scripts/steps/_schema/src-sql-ledger.json (pre-commit :23).
5. `node scripts/analysis/gates/consumer-registry.mjs --write` (flags at :1091, :1096): scripts/steps/_schema/consumer-registry.json (read-stored rows per parcels column, :6447 form, the seven among them).
6. `npm run target-files`: the docs/specs/01-pipeline/55_source_parcels.md block (pre-commit :22).
7. `npx tsx scripts/surfaces/report-capture.ts`: the 72 report goldens in src/tests/fixtures/surfaces/report/ (fingerprint; decl and presentation are fingerprint inputs).
8. `npx tsx scripts/surfaces/report-page-capture.ts` writes:
 - the page goldens and response fixtures in src/tests/fixtures/report-page/;
 - the props views in src/tests/fixtures/report-page/props/;
 - the landing sample tree and fingerprint in scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json.

 Hand-set first (trap 5; the capture never changes fixtures, report-page-capture.ts:5):
 - each response_fixture `values` map gains the seven new value keys, lot.major_street.value among them;
 - the landing sample's row text fills: F9 to F15 take sample values (F13 plain digits; F15 a Yes or No, like F5 to F7 at web_landing.sample.json:5590-5603), and F16 follows the F8 pending-row precedent.
9. **Props `props` member:** no writer exists; capture carries it over (report-page-capture.ts:13-15). The lane sets it from reportProps(view) by the scratch run task-497 used, after proving the run reproduces the parent. Written once, last. Then the phone test run of section 5.
10. **Checks:**
  - `npx tsx scripts/surfaces/report-page-capture.ts --check`. It proves only that the files match the generator, so the lane also reviews the diff of each golden and the landing sample. Each must show only the F9 to F16 additions, the seven value keys and the fingerprint lines. Anything else stops the lane.
  - `node scripts/violations/generate-surface-registry.mjs --check` (pre-commit :38). If it drifts, docs/reports/generated/127-surface-registry.md and 127-surface-review-queue.md join by dated note.
  - `node scripts/analysis/rule-lists.mjs page --check` (unchanged: no Spec 135 or 136 edit).

#### 7. Pins that move (each moves once, in commit 2; commit 1 moves none)
- report-shell-fields:101 (lot field list, +7) and the new PARCEL_SQL read assertions.
- report-honest-k2b:42 (yes_no lot columns, +5, with a dated comment) and :44-51 (cases).
- report-schema :193 and :198-207 (parcel.lot.* lists, +7).
- engine-inputs-bind:21 FACT_COLUMNS (+7).
- report-page.logic:34-40 BRIEF_IDS (+8).
- customer-report-read:158, :169 (+7 keys).
- The 72 report-golden, 32 page-golden and landing fingerprints.
- **Unchanged:**
- surface-conformance ReportPage.tsx { C-2b 97, C-8 186 } (src/tests/surfaces/surface-conformance.logic.test.ts:50). There is no markup change, and the C-2b/C-8 count is AST-based and ignores comments.
- S-sbind strings (no phone content key).
- RECORD_SHAPE_SHA (catalogue fields only, src/lib/report-projection/project.ts:205-211).
- The B2 digits audit (no digits in the labels; floor :253 is >= 90).
- Admin response keys :411 and :432 (factories default the new columns to null; if red, re-pinned with a dated comment).
- The rule-set pin at admin-report-preview-live:134 (no new rule; text and yes_no are already bound).
- report-footer-date:104 (PARCEL_SQL stays one template).
- The field inventory (section 6 step 3).

#### 8. Size (measured, calibrated)
- **Measured analogs at this head:**
- task-484 commit 2 ded8f47f9 (5 fields declared): 19,853 characters non-exempt (card 4,379, report-schema test 3,399, decl 3,219, schema.md 2,861, seed 2,546).
- task-484 commit 3 265e79167: read-stored 2,224, src-sql-ledger 752, Spec 55 2,478, engine-inputs-bind 1,431, landing 3,991, customer-report-read 3,577, report-shell-fields 9,485.
- prereg-MF-108-2 5,743 bytes.
- panel note 1,000 (4e4f73517).
- task-497: about 400 characters per report-page.json part.
- **Raw estimate (v3: the three CASE reads and the exception cast, planted reds, per-column notes; the field inventory dropped):**

| Item | Characters |
|---|---|
| prereg | 6,000 |
| card notes | 4,500 |
| panel | 1,000 |
| heart (comment, helper, T1, T2) | 8,400 |
| seed (per-column loop and notes) | 4,000 |
| decl | 5,500 |
| reference docs | 6,000 |
| descriptor and census | 2,150 |
| report-schema test | 3,650 |
| report-page.json (16 parts) | 6,400 |
| page-text | 1,300 |
| presentation | 1,500 |
| read-stored | 3,000 |
| ledger | 1,150 |
| consumer-registry | 1,900 |
| Spec 55 | 2,700 |
| engine-inputs-bind | 1,450 |
| report-shell-fields (with planted reds) | 5,600 |
| k2b (per-member reds, dated comment) | 2,400 |
| customer-report-read | 2,800 |
| report-page.logic | 2,000 |
| ui | 1,500 |
| admin (if moved) | 2,000 |
| factories | 800 |
| landing | 4,000 |
| field inventory | 0 (not moved) |
| hunk context | 6,000 |
| **Total** | **about 88,000** |

- **Calibrated** (tasks 491 and 497 ran about 65 percent over): about 145,000. Commit 1 is about 31,000; commit 2 is about 114,000.
- **Against the limits:** over the 80,000 part size and still under the 160,000 two-part ceiling (RR-0690 decision 5; MD:3722), with about 15,000 to spare. Review in two parts.
- **Hard stop:** after commit 2, run `node scripts/hooks/check-lane-close.mjs --review-diff task-489 | wc -c`. Over 160,000, the lane stops before review and hands back the number and the per-file split.
- **Where a cut would fall:** after commit 1.
- The heart part stays on task-489 (about 31,000).
- Commit 2, the eight rows, would become a successor card (RR-0693 form, as task-491 to task-497).
- This plan decides nothing.

#### 9. Questions and their answers (none is open)
- **RULED yes by the operator (RR-0746, 2026-12-04, MORNING-DECISIONS.md:3869, verbatim: 1 yes 2. reco approved): Abuts a major street (plan-error-paths#3 and reality-check#5; follows RR-0742 item 1).**
- **The question as it was asked (answered yes, RR-0746):** "The Abuts a major street row shows Yes or No from what is stored. A Yes is reliable. A No can be wrong: if the major-streets map was out of date on the run that checked the lot, the lot is saved as No, and nothing records that it happened; a road section the map does not cover also gives No. The page cannot tell those from a real No. Show Yes or No now, as you ruled on 3 December, with a later card to make the No trustworthy? Or show Not yet available until that card lands?"
- **Recommendation and default built:** show Yes or No now (RR-0742 item 1), with the limit stated in section 2 and the later card under Not built here.
- **Q2 (answered, RR-0742 item 2, "2no"):** the neighbourhood row stays Not yet available; the name source is under Not built here.
- **Q3 (RR-0742 item 3 reads "3 ?"; now an explanation only, no answer needed).**
- The default built is the plain form: PARCEL_SQL reads `exception_number::text`, and F13 uses the existing text rule, so the number shows as stored (1234).
- The int rule would have put a comma every three digits (format.ts:25-34, :58-59), which is wrong for a by-law exception identifier. His own question asked about a plain whole number.
- **Plain words for the operator:** "The by-law exception number, such as 1234, shows exactly as written in the by-law, with no comma. Nothing for you to decide unless you want it shown differently."
- No new rule and no fe.46 ruling are needed. The fallback is in section 2.

#### 10. Queue row (MF-106, .cursor/MCFRONTEND-QUEUE.md:766; the orchestrator writes it on the board at launch)
"Dated note 2026-12-04 (M-246; MF-106 · task-489, lane mcreport489; RR-0738, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3825, operator, verbatim: "yes to both"; RR-0742, same file :3846, operator, verbatim: "1 y 2no 3 ?"): task-489 launches as one card: the heart's empty-favourite-to-null mapping with its test, and task-128's eight About this lot rows (seven read from their parcels columns, through lot, irregular and zoning ambiguous through lineage reads, the exception number in plain digits; abuts a major street from parcels.on_policy_road per RR-0742 item 1, its stale-map limit ruled yes by the operator (RR-0746); neighbourhood Not yet available per RR-0742 item 2); prereg-MF-106-2 (round 239). Status RUNNING; next: the task-489 output review."
- A join note on MF-85 (About this lot): the eight rows land on task-489.
- The lane does not touch the queue file.

#### 11. Not built here
- The live web mount (task-287).
- Favourite-first ordering (RR-0661 Q1).
- is_corner_lot's lineage CASE (task-484 fold 13; flagged, unchanged).
- Backs onto a laneway (F8 stays Not yet available, RR-0661 Q3).
- **The neighbourhood name source.** It would read neighbourhoods.name through parcels.neighbourhood_id. That needs a new binding source kind in the protected binding-sources.json (fe.18; a Spec 135 row with lock and red evidence, as FE-64 was).
- The measured analog 8bfca734b is 107,195 characters, about +45,000 raw for this card.
- It is a later card that needs the operator's word (RR-0742 item 2).
- **A later card, the trustworthy major-street No:** record the major-street layer's freshness per lot, or write NULL instead of false on a stale run (enrich-parcels.js:315-318). on_policy_road can then be read through a lineage CASE, like the three rows here. This card needs the operator's word (section 9).
- A new plain page rule: not built. The text rule shows plain digits; the rule is only the section 2 fallback.
- The nine task-484 round-2 wontfix NITs, including p6#5 at ReportPage.tsx:46: not named on the card, and it could move C-8.
- task-497's seven LOW findings (MF-113).
- The lot details behind a disclosure button (2026-11-10 ruling, open-questions.md:683): the frozen mock RR-0634 draws the list; not changed.
- The stale contract cites in scripts/surfaces/parcel_product/F17/contracts/contract_parcels_tracked.descriptor.json:21 (integration#9 rejected; no test pins them).

#### Known traps
1: applies, section 7 (every count pin moves once, in commit 2; commit 1 moves none; FACT_COLUMNS +7).
2: applies, section 6 (every generated output with its generator; all on the Description Files line; the seed's rulings and catalogue files and the field inventory are expected unchanged and stay off it, joining by dated note only if they drift).
3: applies, section 5 Trailers (messages name only the prereg FE ids; no M-n, LC-n, R-XX, INV-n, BOOT-1, and no MB-44; commit 2 carries Spec-diff: N-A with its why).
4: applies, section 0 (every cite re-read at 9dc896445; the commits since 239ca590e touch only backlog cards; the ReportPage.tsx cites corrected to :23 and :30; the ruling cites on the lines that carry the words; no running lane changes a cited file).
5: applies, section 6 step 8 (eight new page rows, seven value keys: response fixtures, page goldens and landing fills move together; F13 fills plain digits, F15 a Yes or No).
6: not applicable, no new file is added under any chk3 component glob; the helper goes in the existing types.ts and the rows reuse Rows.
7: applies, sections 4 and 7 (grep found report-shell-fields:101, k2b:42 and :44-51, report-schema:193 and :198-207, engine-inputs-bind:21, report-page.logic:34-40, customer-report-read:158 and :169, admin :411 and :432, all on the Files line; report-footer-date:104, the two factory infra tests and the three phone tests are kept green, not edited).
8: applies, sections 2 and 3 (each row's column and when it holds a value: is_through_lot bounded by the centreline lineage, is_irregular by frontage_m, zoning_is_ambiguous by zoning_base_source_id, in_sixplex_area NULL unclassified, on_policy_road NULL until pass 1 and false on a stale layer or unmapped road; the helper reads the form value of ReportPage.tsx:30 at the press).
9: applies, section 6 step 9 (the props `props` member has no writer; the hand step is written once, last, then the phone test run).
10: applies, the Files line is in the card Description only; this plan refers to it.
11: applies, sections 4 and 5 (red.out and review records written once, last; a second write takes the next number; the lane claims round-239 once).
12: applies, section 2 Layout (375 px: label left and value right, wrapping; tablet and wide one column; T8).
13: applies, section 2 (F16's Not yet available from page-text.json:103, ruled RR-0661 A2, its why naming RR-0742 item 2; the seven others show the dash from format.ts:69-72, with what the dash means stated per row; on the holding and exception rows it means none or not known; labels from open-questions.md:674 and :678).
14: applies, section 11 (task-484 folds 13 and 16, the round-2 NITs, task-497's LOWs, the neighbourhood name source and the trustworthy major-street No are listed).

#### UNVERIFIED
- The measured diff: all sizes are estimates from measured analogs.
- Whether lots loaded before migration 022 hold is_irregular false with a frontage.
- How many lots carry a stale-layer or unmapped-road false in on_policy_road.
- The range of zoning_holding values and of exception_number.
- The census mobile-product.json writer (task-484 commit 2 mirrored it).
- Whether admin :411 and :432 move.
- rule-lists.mjs resolve was not run; rows were read by hand.

#### Folds from plan review round 1 (grounder Birch-Rule-R6)
- plan-error-paths#1: section 2 table and the is_irregular note, "CASE WHEN frontage_m IS NULL THEN NULL ELSE is_irregular END AS is_irregular"; T3 and T4 planted reds.
- plan-error-paths#2: section 3 Helper, "favourite: value === '' ? null : (value ?? undefined)"; T2 null, missing and non-string refused.
- plan-ux#2: section 9 Q3, "the default built is the plain form"; the Description's line (2).
- integration#1: section 5, "Spec-diff: N-A the seven S-001 whitelist paths" on commit 2.
- integration#2: section 5, "no Spec 100 section 3.2 dated note is added", covered by the Spec-diff why.
- integration#3: section 6 step 3, "it reads its own report-fields.decl.json"; the estimate and the two inventory paths dropped.
- integration#4: section 0, "the hidden favourite input is at ReportPage.tsx:30" and the type at :23; T1 and trap 8.
- integration#5: section 4 T6, "FACT_COLUMNS gains the seven bound columns, not eight"; factories in section 5.
- integration#6: section 5, the three phone tests and "npm --prefix mobile run test:ci -- --coverage=false --silent".
- integration#7: section 6 step 1, "the seed writes four files", rulings and catalogue expected unchanged, flags resolved.
- integration#8: section 4 Readers kept green, "report-footer-date.logic.test.ts:104" and the two factory infra tests.
- reality-check#1: section 2, "the loader writes is_irregular false when dims is null".
- reality-check#2: section 2 table, "CASE WHEN zoning_base_source_id IS NULL THEN NULL ELSE zoning_is_ambiguous END AS zoning_is_ambiguous"; T3 and T4 planted reds.
- reality-check#3: section 2 F13, "exception_number::text AS exception_number" with the text rule; the check reading and the fallback.
- reality-check#4: section 2 holding and exception rows, "the dash means none or not known".
- reality-check#9: sections 0 and 5, "MORNING-DECISIONS.md:3825" and :3846 (the lines that carry the words).
- regression#1: section 4 T3 and T4, "a planted red for each CASE-guarded column".
- regression#2: section 3 Helper, "a missing or non-string value is refused".
- regression#3: section 4 T4, "a planted red per new member" and the dated comment on guarded and bare members.
- regression#4: section 3 Comment, the rewrite must "keep the MF-106 intent facts"; the scan at ui :92-96 is rerun.
- regression#5: section 6 step 10, "review the diff of each golden and the landing sample".
- regression#7: section 5 seed, "the generated note is worded per column"; the K2 loop left as it is.

Plan review round 1: 22 folded, 0 task, 2 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-489/GROUNDER-PLAN.md; triage docs/reports/reviews/task-489/TRIAGE-PLAN.md
plan-error-paths#1 HIGH folded CASE WHEN frontage_m
plan-error-paths#2 HIGH folded favourite: value ===
plan-error-paths#3 MED ruling RR-0746
plan-ux#2 HIGH folded the default built is
integration#1 HIGH folded Spec-diff: N-A the s
integration#6 MED folded npm --prefix mobile
reality-check#1 HIGH folded the loader writes is
reality-check#2 HIGH folded CASE WHEN zoning_bas
reality-check#3 HIGH folded exception_number::te
reality-check#5 MED ruling RR-0746
regression#1 HIGH folded a planted red for ea
regression#2 HIGH folded a missing or non-str
regression#3 MED folded a planted red per ne

## Implementation Notes
2026-12-03 label added in the records pass the operator ordered (RR-0731: "all tasks should have lane labels"; RR-0732: "yes yes (RR-0693)"); no scope change.

Dated note 2026-12-04 (M-246, prior text kept; RR-0746 · task-489 · Backlog; operator, verbatim: "1 yes 2. reco approved")

2026-12-04 taken on the board at lane launch (lane mcreport489, worktree /Users/brettpreston_macmini/Buildo-wt-mcreport489, branch wf2/mcreport489), RR-0240

2026-12-04 session 1 (lane mcreport489): commit 0, prereg-MF-106-2.json (round 239, claimed in ~/Buildo-scratch/ids/round-239) alone with this card file; no by-law path moves, so the CoA totals are copied from prereg-MF-106-1.json; prereg-MF-106-1.json is not edited.

2026-12-04 commit 1 red: report-favourite.logic.test.ts (b2) and (e) staged alone with this card; the import of favouriteBodyFromForm does not resolve at the parent.

2026-12-04 commit 1 (the heart): the ReportHeart comment (ReportPage.tsx:10-13, rewritten in place as 4 lines), favouriteBodyFromForm appended to src/app/api/parcels/tracked/types.ts, report-favourite.logic.test.ts (b2) and (e), the MF-106 panel note. Red: the attempt with the test and card alone was refused by the pre-commit typecheck (TS2305: favouriteBodyFromForm is not exported), lane red1.out.

2026-12-04 commit 2 red: T3 to T9 (report-shell-fields, report-honest-k2b, report-schema, engine-inputs-bind, report-page logic and ui, customer-report-read) staged alone with this card; lane red2.out.

Dated note 2026-12-04 (commit 2, plan section 6 step 6 and trap 2): the target-files generator also moved the generated consumer blocks of docs/specs/01-pipeline/62_source_centreline.md, 65_enrich_parcels.md, 67_maxbuild_bylaw_derivation.md and 78_optimal_lot_configuration.md (one line each: the read-stored consumer row gains the new parcels columns it reads, among them the lineage columns centreline_dataset_version_when_enriched and zoning_base_source_id); they join the Files line by this dated note with their generator. report-v2.rulings.json, catalogue-fields.json and the field inventory did not move (report-fields --check current); generate-surface-registry --check clean; rule-lists page --check current; report-page-capture --check current.
2026-12-04 commit 2 hand steps: each page golden and props response_fixture values map gained the seven value keys (37 files); the landing sample illustrative lot fills gained F9 to F16 (F13 900 plain digits, F15 No, F16 the F8 precedent: label and a sample name); the props member of the five page_* props goldens set from reportProps(view) by the task-484 s5/props.ts run (run first with --check on the parent props: changed 0), written once. A diff review of the 110 golden and landing files shows only the F9 to F16 parts, the seven value keys, the fills and the fingerprints.
2026-12-04 deviation (plan section 5, phone test run): the lane did not start the phone test command itself, because lane standing rule 18 forbids every direct runner call and every package test script form; no phone file is staged, so the pre-commit phone run does not fire; the three phone tests that read the props fixtures (reportScreens.golden, reportPage.behaviour, reportScreen.mount.behaviour) run at the push station (pre-push). The props member was regenerated from the binding's own output, the value reportScreens.golden asserts equal.

Dated note 2026-12-04 (Files line): the commit 2 attempt was refused by check-task-files for the four generated Spec blocks named in the note above (62, 65, 67, 78); the lane appended exactly those four paths to the Description Files line through backlog task edit --description (whole Description, only the four paths appended, nothing else changed), under the plan's rule that a generated output that moves joins the Files line by dated note (plan section 6, trap 2). Flagged to the orchestrator for confirmation.

2026-12-04 output review round 1 (context-r3.md; diff from check-lane-close --review-diff, 83,103 characters, under the 160,000 stop; two parts at --max 80,000): out-code-review-p1.txt (2 findings, PASS) and out-code-review-p2.txt (8 findings, FAIL), inputs beside them, FINDINGS.md lists the 10 ids. The lane does not rule them: grounder owed (a separate grounder writes GROUNDER.md in docs/reports/lanes/2026-12-04/mcreport489/).

2026-12-04 station on cbe7eb2f0 FAILED (fail/cbe7eb2f0...fail): report-binding.logic.test.ts MF-10 done-condition (the retired-source word scan of the seed-side files) found the word in the commit 2 seed comment, and mcfront-proof canary b control runs that lock. Fix commit: the seed comment says through a CASE on their enrichment column instead (comment only; seed --check current, no generated file moves). The review round 1 files were not yet ruled (grounder owed), so the lane re-makes them on the whole range after this fix under the same names.

2026-12-04 records: GROUNDER.md (grounder Linden-Rule-K6, committed unedited) and TRIAGE.md (p2#6 LOW and p2#8 NIT wontfix; outcomes check: checked 2 ids). context-r4.md was written by backlog-brief before the grounder file arrived (for a re-made round that the grounder's ruling makes moot); committed as written. Station 2 on 9149b5635: every step rc 0 (mobile-tests rc 0) but FAIL, the worktree changed during the run (these record files); station 3 refused an unclean worktree, so the records are committed first.

2026-12-04 the closing commit was refused by check-lane-close (the round-1 review binds at 750cf1389; fix 9149b5635 touched scripts/surfaces/_schema/seed-report-v2.mjs after it, so the whole-range round 2 at HEAD is owed; and the round line wording is 0 fixed). Status set back to RUNNING; output review round 2 at HEAD under the same names, grounder owed.

## References
- docs/reports/reviews/task-489/GROUNDER-PLAN.md
- docs/reports/reviews/task-489/TRIAGE-PLAN.md
- docs/reports/reviews/task-489/seat-integration-1.md
- docs/reports/reviews/task-489/seat-reality-check-1.md
- docs/reports/reviews/task-489/seat-regression-1.md
- compliance:eng-all docs/specs/00_engineering_standards.md
- compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
- compliance:step-132 docs/specs/01-pipeline/132_step_standard_handbook.md
- compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
- compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
- compliance:ms-1 backlog/milestones/m-3 - increment-1·d-detached-house-+-shared-report-page-.md
- docs/reports/lanes/2026-12-04/mcreport489/REPORT.md
- docs/reports/lanes/2026-12-04/mcreport489/GROUNDER.md
- docs/reports/lanes/2026-12-04/mcreport489/TRIAGE.md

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
- RR-0662 heart follows Track pattern; terms page for now; storage-gate rule-list row — "1. reco approved 2. yes approved b approved 3. approved add rule list Question Option1 0 that's fine its temproary - question 2 - sure q3 - unclear what this is asking - seven examples - approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3384)
- RR-0663 Option 2 size sheet reads the fitted house rows
- RR-0164 Answer ONE-4
- RR-0664 footer date source row approved and local probes go
- RR-0666 loop check accepts prereg plus the card task file; rule-list row for loop records
- RR-0743 Migration 338: the measured seven-row write is enough for the storage-sizing line
- RR-0746 task-489 major street row shows the stored value; task-495 roof pairing stays in tests — "1 yes 2. reco approved" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3869)
- RR-0165 Answer ONE-5
- RR-0166 Answer ONE-12
- RR-0167 Answer ONE-13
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
- RR-0662 heart follows Track pattern; terms page for now; storage-gate rule-list row (names RR-0662) — "1. reco approved 2. yes approved b approved 3. approved add rule list Question Option1 0 that's fine its temproary - question 2 - sure q3 - unclear what this is asking - seven examples - approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3384)
- RR-0746 task-489 major street row shows the stored value; task-495 roof pairing stays in tests (names task-489, RR-0746) — "1 yes 2. reco approved" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3869)

## Prior reviews and lane reports
### task-489 (this task)
- docs/reports/reviews/task-489/FINDINGS-PLAN.md
- docs/reports/reviews/task-489/FOLD-CHECK.md
- docs/reports/reviews/task-489/GROUNDER-PLAN.md
- docs/reports/reviews/task-489/TRIAGE-PLAN.md
- docs/reports/reviews/task-489/seat-integration-1.md
- docs/reports/reviews/task-489/seat-reality-check-1.md
- docs/reports/reviews/task-489/seat-regression-1.md
- docs/reports/lanes/2026-12-01/mcreport484/REPORT.md (lane report naming task-489)
- docs/reports/lanes/2026-12-04/mcreport489/REPORT.md (lane report naming task-489)
### task-484 (dependency)
- docs/reports/reviews/task-484/FINDINGS-PLAN.md
- docs/reports/reviews/task-484/FOLD-CHECK.md
- docs/reports/reviews/task-484/GROUNDER-PLAN.md
- docs/reports/reviews/task-484/TRIAGE-PLAN.md
- docs/reports/reviews/task-484/seat-integration-1.md
- docs/reports/reviews/task-484/seat-reality-check-1.md
- docs/reports/reviews/task-484/seat-regression-1.md
- docs/reports/lanes/2026-12-01/mcauth476/REPORT.md (lane report naming task-484)
- docs/reports/lanes/2026-12-01/mcreport484/REPORT.md (lane report naming task-484)

## Dependencies
- task-484 McReport card 1: the report shell (header, summary, About this lot, option card frame, footer, not-yet-available states, the heart on the option) · status: BUILT
  final summary: Review round 1: 7 fixed, 0 task, 0 ruling, 5 wontfix, 0 pile; grounder /Users/brettpreston_macmini/Buildo-scratch/lanes-20261201/mcreport484/grounder-r1/GROUNDER.md (round 1 as ruled, outputs at 407af8040); triage /Users/brettpreston_macmini/Buildo-scratch/lanes-20261201/mcreport484/grounder-r1/TRIAGE.md

out-code-review-p4#1 MED fixed 37a98fa

Review round 2: 4 fixed, 1 task, 0 ruling, 9 wontfix, 0 pile; grounder /Users/brettpreston_macmini/Buildo-scratch/lanes-20261201/mcreport484/grounder-r2/GROUNDER.md (round 2 as ruled, outputs at 98142aac6); triage /Users/brettpreston_macmini/Buildo-scratch/lanes-20261201/mcreport484/grounder-r2/TRIAGE.md

out-code-review-p3#2 MED fixed f1f6e68

Review round 3: 1 fixed, 1 task, 0 ruling, 6 wontfix, 0 pile; grounder docs/reports/lanes/2026-12-01/mcreport484/GROUNDER.md; triage docs/reports/lanes/2026-12-01/mcreport484/TRIAGE.md

Closing summary (2026-12-02, lane mcreport484, session 16). What landed: commit 0 0181cc35d (MF-106/MF-107 rows, prereg, panel); commit 1 795bc0810 (shell dated notes); commit 2 ded8f47f9 (address and lot facts declared); commit 3 265e79167 (page table and projection: eight option frames, Not yet available, Most space); commit 4 d574dd410 (PATCH /api/parcels/tracked favourite write path, Tracked Lots row shows it); commit 5 884ce675b (the heart on each option frame, phone and web) with station fixes e549652e2, 72ec9fa89, 5546f81d8; footer date 8bfca734b with 22579e62d; Option 8 name bc0f6a0b3 (RR-0674, RR-0676). Review: round 1 (42 findings, grounder Cedar-Rule-H9) fixes 237292361 and 37a98fa65; round 2 (40 findings, grounder Alder-Rule-J7) fixes c4d1813df and f1f6e6862; round 3 (34 findings, grounder Birch-Rule-K3, 8 confirmed, no MED) test-only fix f4f5949ab, no round 4 (test-only skip; STATION.pass of f4f5949ab committed). Follow-up card task-489 (out-code-review-p6#1: the MB-44 web mount maps the empty favourite to null). Owed: the six OPERATOR QUESTIONS above (defaults built); the MF-106 queue Status line, which the orchestrator moves on the board at the fold; AC #2 stays open until the live web mount of the heart (MB-44 / MF-44) - the phone writes the favourite today.
