# Seat report: integration, task-521, plan round 1 (PLAN-521-v2), board head c634b0ee4

Method. I grepped the board head for every reader of what the plan moves. I diffed the running lanes' worktrees against their merge base with the board head. The three lanes you named were checked: mcreport522 at 4b3ac82aa, mcphone523 at 9ecf93cda, mcrecords502 at bbe714fff. I also checked mcengine188, which the plan names.

### integration#1 HIGH: the summary is read "per option id" in three places, and a built lot ref must carry an option string, so each reader gains a ninth "lot" item, anchor and story row; the phone test that pins 8 rows is on neither list — mobile/src/components/surfaces/ReportBinding.tsx:623 "const ids = [...new Set(s.parts.flatMap((p) => (p.option === undefined ? [] : [p.option])))];"
- The same grouping is in ReportPage.tsx:325, ReportBinding.tsx:330 and storyRowsOf (:623).
- assertPage demands `typeof p.option === 'string'` for every ref (core.ts:645).
- mobile/__tests__/reportChecked.behaviour.test.tsx:464 holds `expect(rows).toHaveLength(8);`. It is not on the Files line, the red list or the kept-green list.
- Fix: Add to Scope 4 and 5 that the web summary list, the phone summary and storyRowsOf take their item ids only from parts whose role starts with "item.". Name the option value a built lot part carries. Add mobile/__tests__/reportChecked.behaviour.test.tsx to the Files line and to the red list, with a case that storyRowsOf still returns 8 rows on a view that holds the lot.* parts.

### integration#2 HIGH: the box "card shadow" in section 5 breaks a test that pins exactly two uses of shadow-report-card in ReportPage.tsx; the test is not on the Files line — src/tests/surfaces/report-colours.logic.test.ts:92 "expect(w.split('shadow-report-card').length - 1).toBe(2);"
- Today the two uses are the option card and the lot-size box (ReportPage.tsx:206 and :352). :98 pins the phone twin at 2 in the same way.
- The sheet uses existing classes, so only the web box is hit.
- Fix: Change section 5 so the box carries no shadow-report-card class. Otherwise add src/tests/surfaces/report-colours.logic.test.ts to the Files line and re-pin :92 to 3 with a dated comment naming the box.

### integration#3 HIGH: the shell test accepts a summary part only if it has field, content, ref or pending; a table part carrying only `from` hits its final "no binding" branch; the file is not on the Files line — src/tests/surfaces/report-shell-fields.logic.test.ts:50 "} else if (p.pending !== undefined) {"
- Line 19 puts summary in SHELL_SECTIONS. Line 49 requires a ref to sit in a summary. Line 53 is `else out.push(...no binding)`.
- The S1 case at :66 runs this over the committed table.
- Fix: State in Scope 1 which binding key a lot.label or lot.value table part carries beside `from` (ref with option, or content). Add src/tests/surfaces/report-shell-fields.logic.test.ts to the Files line and to the red list, with a case that a summary part with `from` is accepted only for the six lot roles.

### integration#4 MED: ReportPage's root is also the landing page's embedded sample, so root classes added at 1100 px for the box would change the landing — src/components/report/ReportPage.tsx:460 "<div data-report-page data-target={view.target}"
- StaticBinding.tsx:1210 renders `<ReportPage ... 'sample' ...>` for web_landing.
- Section 5 says "The root gains min-[68.75rem]:grid-cols-[minmax(0,430px)_320px] gap-x-8 max-w-[782px]" with no condition. The landing summary has no list.heading and draws no box.
- web-landing.ui.test.tsx:74-76 slices the html at this element.
- Fix: Say in section 5 that the two-column root classes are added only when the summary holds list.heading. Add a case to report-page.ui.test.tsx that the landing's embedded page keeps today's single-column root class string.

### integration#5 MED: section 0 names the wrong running lanes and omits mcphone523 — src/tests/surfaces/surface-conformance.logic.test.ts:294 "S-sbind ok (26 surfaces, 674 strings)"
- The plan names 188 and 502 as the running lanes, and 522 only as a prerequisite.
- task-188 is already closed BUILT.
- task-502 (mcrecords502) changes Spec 126, docs/reports/generated/127-surface-registry.md and 127-surface-review-queue.md. It does not change rule-lists-by-kind.md, so the plan's sentence about 502 is wrong.
- task-523 (mcphone523) is missing from the plan. It edits :294 in this same test file (674 to 683, on a different hunk from the plan's pin at :52). It also edits these files:
- three goldens in mobile/__tests__/fixtures/surfaces/
- census/mobile-product.json, web-product.json and contracts.json
- 127-surface-registry.md
- SearchBinding.tsx
- authPage.ts and lotMap.ts
- Overlap with mcreport522 is large: 27 explicit paths plus both fixture folders, the same files the plan changes.
- Fix: Replace the running-lanes sentence in section 0 with: "Running at launch: task-522 (mcreport522) shares report-page.json, report-page.schema.json, report-presentation.json, page-text.json, report-v2.decl.json, core.ts, ReportPage.tsx, ReportBinding.tsx, reportPage.ts, Spec 135, Spec 136, the schema page and sample, the landing sample, both fixture folders and four test files; task-523 (mcphone523) shares surface-conformance.logic.test.ts only; task-502 (mcrecords502) shares nothing on the Files line."

### integration#6 MED: the Files line holds a folder with no report file in it, which also falsely overlaps task-523 — scripts/surfaces/report-page-capture.ts:25 "export const PAGE_GOLDEN_DIR = 'src/tests/fixtures/report-page';"
- The phone props goldens live under src/tests/fixtures/report-page/props. The only files in mobile/__tests__/fixtures/surfaces/ are the account, search, opening, wall, semi, tracked and disambiguation goldens.
- Naming that folder lets a commit edit other lanes' goldens past check-task-files.
- Fix: Delete mobile/__tests__/fixtures/surfaces/ from the Files line.

### integration#7 MED: the pins and the landing order in section 0 and section 3 are the pre-522 numbers, and task-520's place in the order is never stated — src/tests/report-schema.logic.test.ts:276 "139 gaps, 90 with a task, 49 NO TASK"
- At mcreport522 HEAD (4b3ac82aa) the pins are:
- E-GAP: 154 rows, 125 gaps, 74 with a task, 51 NO TASK.
- TG4: 68 entries, with o1 at 7 and o2 at 8. At the board head :159 reads "const PINNED = { summary: 3, options: 1, o1: 10".
- ReportPage pin: C-2b 98, C-8 192. The board head :52 reads 97 and 187.
- task-522's card says "task-521 likewise" starts from its end state, and records the fold order as 522 then 520.
- task-520 (depends on 518 and 522) changes the same report-page.json, TG4, E-GAP, core.ts and ReportBinding.tsx.
- The card's frontmatter lists only TASK-518 as a dependency.
- Fix: Replace the three baselines in section 3 with "task-522's end state plus whatever task-519 and task-520 add, re-derived by grep at launch". State in section 0 the fold order "task-522, then task-520 and task-519 in the orchestrator's order, then task-521". Add TASK-519, TASK-520 and TASK-522 to the card's dependencies.

### integration#8 MED: trap 4 says "applies" and "never line-cited", but the plan line-cites many files task-522 (running) changes, and one cite is already wrong at the board head — src/lib/surfaces/report/core.ts:575 "const o = drawn.get(p.option);"
- The plan cites core.ts:575 as the count fill. At c634b0ee4 the count is at :570 and the replace at :574.
- At the 522 head, 12 of 16 cites I tested had moved. Examples:
- report-page.json:81 and :87 (RR.2 and OS.1) are at :90 and :96.
- report-presentation.json:378 now reads `entered.end`.
- ReportBinding.tsx:329 and :580 and reportPage.ts:193 have moved.
- Description line 1 also quotes report-page.json:81 and :87. At the board head the "why" text is at report-page.json:84.
- Fix: Re-read core.ts:575 (the count fill is :570 and :574). Strike every line cite into files task-522 changes from the plan text and name each by its content. Make trap 4 read "applies: task-522's files are cited by content only".

### integration#9 LOW: the plan's regenerate list is complete for outputs but does not match what the pre-commit hook runs, and the hook omits four of them — .husky/pre-commit:38 "node scripts/violations/generate-surface-registry.mjs --check"
- The hook also runs report-fields --check, decision-log --check, report-schema --check, rule-lists page --check (:44), the generated-docs gate and the system-map test.
- The hook does not run emit-mobile-surfaces, generate-surface-handbook, report-capture or report-page-capture --check, and neither does pre-push. Those four are caught only by tests (the related run) and the station.
- The census is not edited, so surface-registry and report-fields should stay clean.
- Fix: Add to the C1 post-regenerate runs `node scripts/violations/generate-surface-registry.mjs --check` and `node scripts/analysis/report-fields.mjs --check`, expected clean. Say the other four --check runs are proved by the related vitest run and the station.

### integration#10 LOW: the phone props tool the plan names is hard-wired to task-518's worktree — scripts/surfaces/report-page-capture.ts:160 "page_option_hidden: (r) => ({ ...r, hidden: ['o1'] }),"
- ~/Buildo-scratch/lanes-20261207/mcreport518/tools/props.ts sets `const REPO = '/Users/brettpreston_macmini/Buildo-wt-mcreport518'`.
- It writes only the five page_* props goldens. The lifecycle and checked props are carried over by the capture and do not change.
- Fix: In trap 9 and C1 say the copied props.ts gets REPO set to the mcreport521 worktree before write mode runs, and that it rewrites only page_all_null, page_no_ad, page_not_evaluated, page_option_hidden and page_v21.

### integration#11 LOW: reportProps is matched by a regex on its three-parameter signature — src/tests/surfaces/report-favourite.logic.test.ts:66 "expect(src).toMatch(/export function reportProps"
- Line 72 matches the `case 'heart':` return in SurfaceRenderer by regex too.
- Fix: State in Scope 5 that reportProps keeps its three parameters and the new actions are added as cases beside `case 'heart':`. Otherwise add src/tests/surfaces/report-favourite.logic.test.ts to the Files line.

### integration#12 LOW: three exact per-file counts of unexplained non-null assertions cover files this plan edits — src/tests/non-null-assertion-comment.logic.test.ts:37 "'mobile/src/components/surfaces/ReportBinding.tsx': 5,"
- The other two are ReportPage.tsx at 4 (:64) and core.ts at 1 (:93). A new `!` over the pin is red, and the file is on no list.
- Fix: Add to C1 that the new code in ReportBinding.tsx, ReportPage.tsx and core.ts adds no non-null assertion without a comment, and name src/tests/non-null-assertion-comment.logic.test.ts in the kept-green list.

### integration#13 LOW: the placed-id test is pinned to a closed list, and Scope 1 gives list.heading no element id — src/tests/surfaces/report-page.logic.test.ts:54 "'GAL', 'BP', 'VIEW-S', 'R+15', 'R+15.C'"
- P1 requires the placed ids to equal BRIEF_IDS. A brief outside that list turns it red.
- RR.2 and OS.1 are in the list (:54), so they stay.
- Fix: In Scope 1 name the element id of list.heading (RR.2 or OS.1), and say no id is added to BRIEF_IDS.

### integration#14 LOW: two copies of the web renderer pin text sit in generated or census files that the plan neither updates nor lists, and are already stale — scripts/surfaces/_schema/census/web-product.json:5618 "C-2b 105 and C-8 213 structural findings pinned"
- The same text is at scripts/surfaces/platform_shared/F14/surfaces/binding_web_report.descriptor.json:204. Both say ReportPage 92 and 171; the test pin (surface-conformance.logic.test.ts:52) is 97 and 187.
- Task-523 also edits the census shards.
- Fix: Say in section 3 that those two quotes of 105 and 213 are already stale and are left alone (not on the Files line). Otherwise add both paths to the Files line.

### integration#15 NIT: the S-sbind, S-screen and report-golden count pins do not move; say so so no one re-pins them — scripts/surfaces/_schema/converted-surfaces.json:22 "admin_contract_fanout"
- mobile_parcel_detail sits in the `report` list, not `converted`. The S-sbind pin at surface-conformance.logic.test.ts:294 (26 surfaces, 674 strings) and the S-screen golden count are therefore unaffected.
- The report-capture fingerprint covers ad-contract, binding-sources, presentation, report-tree.schema and decl (report-checks.mjs). The 72 report goldens restamp by that line only.
- The page goldens fingerprint also covers report-page.json and report-page.schema.json. That is 32 page goldens, 13 props files and the landing sample.
- Fix: Add one line to section 3: "Not moved: S-sbind 674, S-screen 148, MOBILE_HOSTS imports and the REPORT_HOST list, because mobile_parcel_detail is a report surface and the host gains no import."

### integration#16 NIT: a navigation-lock test scans every file the plan adds code to, and its comment lists the disclosure actions by name — src/tests/surfaces/nav-by-route.logic.test.ts:65 "Disclosure actions (toggle_panel, toggle_how, open_sheet, close_sheet, select) are not here."
- It walks src/components/report and mobile/src/components/surfaces.
- open_options and close_options are not in NAV_ACTIONS, so it should stay green. The box links are `<a href="#...">`.
- Fix: Add src/tests/surfaces/nav-by-route.logic.test.ts to the kept-green list in section 3.

## What reads, pins or generates from each thing the plan moves (full list; "not listed" means not on the Files line and not on a red or re-pin list)

Page table report-page.json (the summary section, the `from` key, the two owed entries):
- On the plan's lists:
- report-page.schema.json, report-page-capture.ts, core.ts
- report-page.logic.test.ts (P1 :54, TG4 :159, :206-208 twin)
- report-schema.mjs → docs/reference/maxbld-report-v2-schema.md (gap rows 49-50)
- report-schema.logic.test.ts (E-GAP :276-278)
- the page goldens, the props goldens, the landing sample
- NOT listed:
- report-shell-fields.logic.test.ts (#3)
- report-colours.logic.test.ts (#2)
- reportChecked.behaviour.test.tsx (#1)
- report-favourite.logic.test.ts (#11)
- non-null-assertion-comment.logic.test.ts (#12)
- nav-by-route.logic.test.ts (#16)
- Readers that need no edit if the work is correct, none on the lists:
- admin-report-preview-live.logic.test.ts (scans every `page` text for digits; "{count} Possibilities" has none)
- report-honest*, report-lot-size-rule, report-most-space, report-neighbourhood-source and customer-report-read (buildPage only)
- parcels-lookup-page.logic.test.ts, which the plan does name
- handbook-rule-map.logic.test.ts (Spec 135, 136 and rule-map, fine once regenerated)

Schema pattern, report-page.schema.json:27:
- It is the only consumer of the brief pattern. The server and phone schemas accept any option string (lookup/types.ts:162-176, mobile/src/lib/schemas.ts:404).

Page texts (page-text.json → report-presentation.json → report-v2.decl.json inputs hash):
- On the lists: the seed, report-capture and report-page-capture, and the sample and schema page.
- Also moved: the 72 report goldens (fingerprint line only), the 32 page goldens and the landing sample.
- NOT listed: report-colours.logic.test.ts and report-checked.logic.test.ts (NAME_FILES :363, which only scans these files for banned tokens, should be fine).

Phone content, mobile_parcel_detail.content.json → generated slice:
- Readers:
- reportPage.behaviour:168 (slice keys equal SCREEN_CONTENT_KEYS)
- build-animation-content.logic.test.ts (BC2)
- report-mobile, report-favourite, report-failure
- reportChecked.behaviour and reportScreen.mount.behaviour, which load the file
- Only the first is on the plan's lists.

Component files:
- ReportPage.tsx is read by report-page.ui.test.tsx, report-colours, site-footer.logic, surface-conformance (pin :52), the web census, rule-lists-table.logic, surface-registry.infra and mount smoke tests.
- ReportPage.tsx is also embedded by StaticBinding.tsx:1210 on the landing (#4).
- ReportBinding, ReportPageHost and SurfaceRenderer:
- the SurfaceRenderer actions are used by LotMap, Search, Account and the other screens through the same `Ctx.actions` type
- tests that read them: reportScreens.golden, reportPage.behaviour, surfaceRenderer.smoke, lotMapPage.behaviour, parcelScreens.golden (:287 import list), daylightSearchPages.golden (:85) and semi-question-design (:135)
- the host's import list, MOBILE_HOSTS at surface-conformance :807 and :926, stays unchanged only if no new import is added

Spec 135 FE-41 → surface-rule-map.json and Spec 136:
- Both are on the Files line. .claude/review-templates/packs/fe-135-p4.md holds a snapshot copy of the row. It is ungated and not regenerated, so leave it.
- Spec 136 cite lines :85, :124, :133, :139, :166 and :202 were each checked at the board head.

Pre-commit generators and gates (.husky/pre-commit):
- report-fields, surface-registry, report-schema, rule-lists page, decision-log, generated-docs, spec-split-check (clean at this head) and the system-map test.
- The plan changes nothing that moves the registry, spec-split or report-fields. rule-lists-by-kind.md moves only if a part count moves.
- check-task-files: the first `Files:` line wins. The Files line also holds prereg-MF-126-1.json under scripts/analysis/bylaw-validation/coa-expected/ and docs/reports/panels/MF-126.json, so both commit 0 paths are covered.
- Prereg rounds taken are 253 through 259 (MF-120 to MF-128). MF-126 has no queue row yet. The plan says it claims the round at launch.

## Landing order
522 (running) lands first. Then 520 and 519. 523 and 502 touch almost nothing of this plan. The second lander re-runs the seed, report-schema, report-capture, report-page-capture and props tool, because the fingerprint lines, `inputs_sha256_16` and the 168/154-row pins all conflict textually. See #5 and #7 for the exact fixes.

sha256: not computed. The final text is not in a file I may write; run `shasum -a 256` on the saved file.

UNVERIFIED:
- Whether the built lot ref keeps an option string, and which one, is the plan's own build choice (#1 and #3 are conditional on it).
- The 522 end-state numbers come from the unmerged mcreport522 worktree (4b3ac82aa). They may move again before it folds.
- I did not open Spec 136 in whole or any draft v3 file. I ran no generator or test, so every "stays green" is by reading.
- The per-file overlap list is by path name only (diff against each lane's merge base). I did not compare hunks, except for surface-conformance.logic.test.ts.
