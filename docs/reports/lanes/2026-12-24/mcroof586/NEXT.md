# NEXT: lane mcroof586 (task-586, ROOF.FORMS) — handover at the clean C0 boundary, 2026-12-24

## Done
- Claim + start snapshot (START.snapshot.json). Launch head 33b039f63 (file LAUNCH_HEAD) = the baseline for the golden diff checks.
- C0 landed 1dcba0a10 through the real hooks (GATE OK, POLICY CHECKS OK): prereg-MF-171-1.json (round 315; rules FE-67, FE-68, both read RULED at 33b039f63 by cite-parse isRuled; totals copied by script tools/mk-c0.mjs from prereg-MB-122-2.json, round 313, the newest round), docs/reports/panels/MF-171.json, docs/reports/reviews/task-586/context-r2.md, card note. Message keeps the ids out of subject/body (B4), trailers Task/McFrontend-Task.
- Measured review-diff size after C0: 7,318 bytes (check-lane-close.mjs --review-diff task-586 | wc -c) vs the 120,000 stop.
- Grounder ruling (GROUNDER-COMMIT-FORM.md, Commit-Form-Grounder-586): RULING A. The plan's C0b cannot land red tests (pre-commit related run refuses). So:
  C0b = refused attempt (two test files + card staged, nothing else) saved as docs/reports/red-evidence/MF-171/c0-red.txt, plus the RF-6 scratch mutation run (red) and revert, plus both capture --check outputs and git diff --exit-code vs 33b039f63 on the three golden paths; the LANDED C0b holds only docs/reports/red-evidence/MF-171/ and the card note.
  C1 = the six source files + both test files (hook tail = green evidence). Record this deviation in Implementation Notes (cite the grounder file; copy it into docs/reports/reviews/task-586/ or the lane report dir at close).

## Left (in order)
1. Write src/tests/report-roof-forms.logic.test.ts (RF-1..5, 7..14) and the RF-6 GUARD block in src/tests/parcel-routes.security.test.ts. Builders: reuse the report-roof-pair.logic.test.ts pattern (makeStoredScenarioRow/makeLotStamp from ./factories; LOT/CUR literals; headline(bt, ['headline:gfa_flat_m2'|'headline:gfa_pitched_a_m2'|'headline:gfa_pitched_b_m2']); fit(bt, {...}) rows). Types from production: PictureFacts, FormFacts, RoofFormsView.
2. C0b per ruling A; report measured size.
3. C1 build (design below); capture checks + git diff --exit-code on src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json vs 33b039f63; measured size; C1 evidence opens with the 9-item PASS/FAIL list (plan "Commits").
4. Station suite (bash ~/Buildo-scratch/push-station/station.sh suite /Users/brettpreston_macmini/Buildo-wt-mcroof586), clean tree, one run.
5. Output review single form (brief line 146): --review-diff > docs/reports/lanes/2026-12-24/mcroof586/in-out-single.txt + TASK file (task-586); reviewer prompt from backlog-brief.mjs --reviewer; GROUNDER.md via save-report; TRIAGE.md; close tool; confirm task-575 AC #31 (AC #3). No fold, no push.

## Design facts gathered (verified in the tree at 33b039f63)
- project.ts: ROOF_OPTIONS = ['o3','o4'] from flags roof_flat_<o> (:201). roofArms at :712-715; roofArmOf fit flat|pitched|none (:220-233). boundFieldOf :367; sizeFieldOf :362. Value loop :720-803; catalogue text/number branches :782-802 (extract catalogueText(b,r); formatTextRule never returns '' so "undefined for null or empty" keeps output identical). storeysOf/storeysOfArm :911-924 (keys <o>.side.storeys / <o>.side.storeys_pitched). pictureFactsOf call :928. FLAT_ROOF_FORM='flat_or_shallow_roof', PITCHED_ROOF_FORM='pitched' (:208-209).
- Page table: o3/o4 size keys size.value/unit/m2/badge + row.max bind gfa_max_m2; o4.unit.badge ALSO binds gfa_max_m2 (confidence) — decide: recompute every key bound to the section's size field (field-based rule) and note it. Form size field = sizeFieldOf of the option section whose scenario roof names the form: o2 -> gfa_flat_m2, o1 -> gfa_pitched_m2. Footprint: row.footprint (footprint_fit_m2, flat) / row.footprint_pitched (footprint_fit_pitched_m2).
- Per-form parts are gated by the part key "when": roof_flat_<o>/roof_pitched_<o> (o4 suite parts are per form: suite_interior_sqm / suite_interior_pitched_sqm). o3 unit area = parts with role unit.* / row.unit_size bound to unit_area_m2 with NO "when": rule "drop every value bound to the field of the section's unit.value part when that part carries no when" (o4 gives none).
- o3.above.sides is a bylaw_results binding (R4 in report-roof-pair test shows it) -> dropped in the other form's copy with every bylaw_results value key; delete that option's bylaws/concepts/sides entries in new map objects.
- Other form flags: roof_F true, other two false; title_F true, others false; most_space_<o> false.
- pictures.ts: PictureFacts :28 (add forms?: type-only import from project.ts); readOptionPictureSet :392 has its own deadline and never throws (NO_PICTURES); sceneFactsOf :142 ignores extra members; Queryable not exported (use Parameters<typeof readOptionPictureSet>[0]).
- core.ts: PageView :434 (add roof_forms?), SceneView :439, closed() :512, validScene/validScenes :598-606, validSide :620 (reuse for a picture: validSide(p) && no labels). No arithmetic tokens (report-no-maths scan).
- report-page.ts: pinned line "import { buildPage, pageViewOf } from '@/lib/surfaces/report/core';" (parcels-lookup-page T-B3 :222) and the only db import '@/lib/db/client'; add roofFormsOf(pageResponse, page, pictureFacts, set, {db, signer, opts}) never throws, logs stage report_roof_forms / report_roof_forms_dropped (option, form; no parcel). customer-report-read T6 BAD_IMPORT has no logger/pictures term; T10 importer list unchanged.
- lookup-flow.ts: pinned lines :29 mobilePageView import and :30 report-record import (test :219, :220) stay; add a second import line from report-page; no logger token, no "!" (consumer-parcel-lookup.infra.test.ts :39-41). Call after images/concepts/sides are on the page (after :190), only when fast === undefined && page && pictureFacts; set page.roof_forms when non-null. Hoist the picture opts into one const so both calls share it.
- types.ts: lift the scenes object (:226) into a const; add roof_forms optional strict: record(option, {shown: enum flat|pitched, flat: Form, pitched: Form}).strict(), Form = {stored, section: PageSectionSchema.nullable(), scene: Scene.nullable(), picture: PageImageSchema.nullable()}.strict() with superRefine (stored false -> all null; stored true -> section).
- RF-6 harness: parcel-routes.security.test.ts mocks readOrComputeLot (:52), readLotForm (:43, unsure false), logger, db; limit-reached needs openReport -> limit_reached (parcel-lookup-gate.infra.test.ts :321 is the model; GOLDEN = fixtures/report-page/props/page_v21.mobile.json). Scratch mutation for the GUARD: add roof_forms to every body in one shared place, run, save red, revert (git diff --exit-code clean after).
- Plan cost note: only names in files; never type the runner name or guarded step names in a Bash call (lane-guard B1 blocked one heredoc).

## Files
- Lane dir: BRIEF.md, G1-task-586.md, task.json, START.snapshot.json, LAUNCH_HEAD, tools/mk-c0.mjs, msg-c0.txt, c0-commit.out, GROUNDER-COMMIT-FORM.md, NEXT.md.
- Commits on wf2/mcroof586: 1dcba0a10 (C0).

## UPDATE (same sitting, later)
- C0b landed 3e1aab628 (red evidence + card only, ruling A). Size after C0b 13,092.
- C1 landed 3525b51d5 (six source + two tests + c1-green.txt + card note): hook tail 68 files passed, 2428 tests. Size after C1 88,846 (< 120,000).
- Golden checks clean at C0b and C1 (56 page goldens + landing sample current; 72 surface goldens 0 stale; git diff --exit-code vs 33b039f63 exit 0).
- AC #3: task-575 AC #31 present (backlog/tasks/task-575 ...:90, at 0bf4da1ea).
- Station suite run 1 on 3525b51d5 started (station-1.out). Then: review inputs commit (in-out-single.txt + TASK + REPORT copy), reviewer (Explore, sonnet, prompt in reviewer-prompt.txt), GROUNDER.md via save-report, TRIAGE.md, close.
- Station PASS on 3525b51d5 (station-1.out).
- RR-1398 taken in: shape grounder GROUNDER-RR1398.md; red b3c2a0796 (c1b-red.txt); C1b fa43d1912 (hook tail 68 files, 2431 tests). Size after C1b 101,005.
- Station PASS fa43d1912; review round 1 done (3 LOW: 1 pile, 2 wontfix); close commit next.
