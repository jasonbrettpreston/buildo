---
id: TASK-489
title: report shell follow-ups (task-484 round 2)
status: BUILT
assignee:
  - '@lane-mcreport489'
created_date: '2026-12-02T14:38:00Z'
updated_date: '2026-12-04T14:09:00Z'
labels:
  - McFrontend
  - LANE-REPORT
milestone: m-3
dependencies:
  - TASK-484
references:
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
  - >-
    compliance:ms-1 backlog/milestones/m-3 -
    increment-1·d-detached-house-+-shared-report-page-.md
  - docs/reports/lanes/2026-12-04/mcreport489/REPORT.md
  - docs/reports/lanes/2026-12-04/mcreport489/GROUNDER.md
  - docs/reports/lanes/2026-12-04/mcreport489/TRIAGE.md
type: fix
ordinal: 900
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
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
# PLAN-489-v3: task-489, report shell follow-ups (task-484 round 2) and task-128's eight About this lot rows

Known traps: Spec 137 §7.6 sha256:dd765dcdab10

Head: 9dc896445 (wf2/board). Every cite was re-read at this head. The commits since v2's head 239ca590e (c6603e9d9, 9c983af8a, 7cff35795, 9dc896445) are records commits that change only backlog card files (git diff --name-only 239ca590e 9dc896445 lists only backlog/tasks/). Lane: mcreport489. Queue row: MF-106. Type: fix. Domain: Cross-Domain (the report page table and component, the tracked route types, the parcels read).

## 0. Rulings and scope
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

## 1. Rules quoted first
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

## 2. The rows (field table; parcels columns from src/lib/db/generated/schema.ts, table starts :884)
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

## 3. The heart fix (Q-C yes)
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

## 4. Tests first (red at the parent, then green)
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

## 5. Commits in order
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

## 6. Generated outputs (commit 2), in order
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

## 7. Pins that move (each moves once, in commit 2; commit 1 moves none)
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

## 8. Size (measured, calibrated)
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

## 9. Questions and their answers (none is open)
- **RULED yes by the operator (RR-0746, 2026-12-04, MORNING-DECISIONS.md:3869, verbatim: 1 yes 2. reco approved): Abuts a major street (plan-error-paths#3 and reality-check#5; follows RR-0742 item 1).**
- **The question as it was asked (answered yes, RR-0746):** "The Abuts a major street row shows Yes or No from what is stored. A Yes is reliable. A No can be wrong: if the major-streets map was out of date on the run that checked the lot, the lot is saved as No, and nothing records that it happened; a road section the map does not cover also gives No. The page cannot tell those from a real No. Show Yes or No now, as you ruled on 3 December, with a later card to make the No trustworthy? Or show Not yet available until that card lands?"
- **Recommendation and default built:** show Yes or No now (RR-0742 item 1), with the limit stated in section 2 and the later card under Not built here.
- **Q2 (answered, RR-0742 item 2, "2no"):** the neighbourhood row stays Not yet available; the name source is under Not built here.
- **Q3 (RR-0742 item 3 reads "3 ?"; now an explanation only, no answer needed).**
- The default built is the plain form: PARCEL_SQL reads `exception_number::text`, and F13 uses the existing text rule, so the number shows as stored (1234).
- The int rule would have put a comma every three digits (format.ts:25-34, :58-59), which is wrong for a by-law exception identifier. His own question asked about a plain whole number.
- **Plain words for the operator:** "The by-law exception number, such as 1234, shows exactly as written in the by-law, with no comma. Nothing for you to decide unless you want it shown differently."
- No new rule and no fe.46 ruling are needed. The fallback is in section 2.

## 10. Queue row (MF-106, .cursor/MCFRONTEND-QUEUE.md:766; the orchestrator writes it on the board at launch)
"Dated note 2026-12-04 (M-246; MF-106 · task-489, lane mcreport489; RR-0738, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3825, operator, verbatim: "yes to both"; RR-0742, same file :3846, operator, verbatim: "1 y 2no 3 ?"): task-489 launches as one card: the heart's empty-favourite-to-null mapping with its test, and task-128's eight About this lot rows (seven read from their parcels columns, through lot, irregular and zoning ambiguous through lineage reads, the exception number in plain digits; abuts a major street from parcels.on_policy_road per RR-0742 item 1, its stale-map limit ruled yes by the operator (RR-0746); neighbourhood Not yet available per RR-0742 item 2); prereg-MF-106-2 (round 239). Status RUNNING; next: the task-489 output review."
- A join note on MF-85 (About this lot): the eight rows land on task-489.
- The lane does not touch the queue file.

## 11. Not built here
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

## Known traps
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

## UNVERIFIED
- The measured diff: all sizes are estimates from measured analogs.
- Whether lots loaded before migration 022 hold is_irregular false with a frontage.
- How many lots carry a stale-layer or unmapped-road false in on_policy_road.
- The range of zoning_holding values and of exception_number.
- The census mobile-product.json writer (task-484 commit 2 mirrored it).
- Whether admin :411 and :432 move.
- rule-lists.mjs resolve was not run; rows were read by hand.

## Folds from plan review round 1 (grounder Birch-Rule-R6)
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
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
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

2026-12-04 output review round 2 at HEAD 709b8cfb4 (whole range from check-lane-close --review-diff, 83,122 characters, two parts at --max 80,000; context-r5.md): out-code-review-p1.txt (4 findings) and out-code-review-p2.txt (3 findings) re-made under the round-1 names with their inputs; FINDINGS.md lists the 7 ids. The lane does not rule them: grounder owed.

2026-12-04 round 2 records: GROUNDER.md is the round 2 grounder file of Maple-Rule-P2, copied byte for byte (sha256 896592d07558); 5 REJECTED, 2 CONFIRMED LOW (p2#1, p2#3) wontfix in TRIAGE.md; outcomes check: checked 2 ids. REPORT.md committed in the lane folder so the worktree is clean for the station.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Landed on wf2/mcreport489 (no push, no fold): f217a2032 commit 0 prereg-MF-106-2 (round 239); 120790a34 commit 1 the heart clear (favouriteBodyFromForm, ReportHeart comment, report-favourite b2 and e; red red1.out typecheck TS2305, green 21 files 511 tests); 750cf1389 commit 2 the eight About this lot rows with every generator (red 16 tests failed, green 34 files 1814 tests); 9149b5635 seed comment fix after the station's MF-10 word scan; review records cbe7eb2f0, 709b8cfb4 (round 1) and f279b8dfd (round 2). Every commit through the real hooks, none bypassed.

Review round 1: 0 fixed, 0 task, 0 ruling, 2 wontfix, 0 pile; grounder /Users/brettpreston_macmini/Buildo-scratch/lanes-20261204/mcreport489/grounder-r1/GROUNDER.md (round 1 as ruled, outputs at 750cf1389; committed at 709b8cfb4); triage /Users/brettpreston_macmini/Buildo-scratch/lanes-20261204/mcreport489/grounder-r1/TRIAGE.md

Review round 2: 0 fixed, 0 task, 0 ruling, 2 wontfix, 0 pile; grounder docs/reports/lanes/2026-12-04/mcreport489/GROUNDER.md; triage docs/reports/lanes/2026-12-04/mcreport489/TRIAGE.md
<!-- SECTION:FINAL_SUMMARY:END -->
