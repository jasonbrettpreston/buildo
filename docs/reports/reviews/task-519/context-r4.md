# Review context for task-519 (no plan id) written 2026-12-08 by backlog-brief.mjs (round 4)

## Task
task-519 The neighbours' project strip on the report page: Most recent, Swipe and the project cards (Options 1 to 4)
status: RUNNING · milestone: m-3 · assignee: @lane-mcreport519 · labels: LANE-REPORT, McFrontend

## Description
type: build

Card S, approved by the operator 2026-12-07 (RR-0867 item 2, RR-0865; RR-0693 met). This is the later card that task-500 and task-506 deferred to (task-506 card :97 and its questions 2 to 4). Lane mcreport519 (LANE-REPORT, McFrontend). Priority high. Queue row MF-122 (claimed, ~/Buildo-scratch/ids/MF-122). Register row: the next free id at launch (expected FE-67; task-518 takes FE-66).

What a person sees:
- Under "Did the neighbours build bigger?" on Options 1 to 4, a "Most recent" line, then "Swipe" on touch or "Scroll" on a pointer with a chevron, then a sideways row of project cards, newest first.
- Up to nearby_coa_cards_max cards (10; RR-0685 and RR-0686 Q5; migrations/338_nearby_coa_reach_settings.sql:26). They come from the same rows the answer counts (Spec 126 item 9).
- Each card shows:
- the address;
- Approved or Refused, with the month and year ("Mar 2026"; left off when there is no decision date);
- the City's description, verbatim (three lines on screen, the full text for screen readers);
- one line per stored variance item, "<what> allowed" for a granted item or "<what> asked" for a refused item, with "from → to" in both units by the one length rule and the one area rule (RR-0705, RR-0706);
- "Floor area on the City permit" when a permit is linked (RR-0657).
- No cost and no link (operator 2026-11-10).
- Option 2 shows its own strip with the same cards as Option 1, and the "Same projects as Option 1" pointer goes (draft v3, RR-0794).
- When no decided application is nearby, or the answer reads Not yet available, there is no strip, no "Most recent" and no "Swipe". Task-506's answer sentence stands alone (FE-06).
- Layout:
- Phone and web at 375 px: cards about 80% wide, the next card peeking, scrolling sideways inside the option card.
- Tablet and wide: the same single row.
- The landing sample shows the named sample's four cards on Options 1 to 4, with no "Not yet" text (RR-0668, RR-0667 reply 6).

Scope:
- The read exists and already returns the cards. selectNeighbours builds them (src/lib/report-projection/neighbours.ts:76-84, :196-205) and queryCoaNeighbours passes them through (src/lib/report-projection/read-stored.ts:268-285). There is no SQL change.
- This card adds:
- the contract member "projects", the rule neighbours_cards and the new template keys;
- the variance item's own decision on each card line;
- the projection of the cards under the response key `projects` (RR-0667 ASK 2), checked in the validDrawing form;
- the page parts on o1 to o4 and the four flags nbr_cards_o1..o4;
- the texts, including the 22 target words;
- the web and phone renderers, built from existing pieces only;
- the landing fill and the landing clone rule of the capture;
- the McTest row.
- It closes the six task-519 rows of the generated gap table: o1 B15 nbr.swipe, o1 B15 nbr.projects, o2 B16 nbr.pointer, and the owed "project strip" entries on o2, o3 and o4.

Not in scope:
- the How? steps;
- the "Can you build bigger?" answer (task-188);
- the "By-laws that apply" list (task-520, after task-518's re-plan);
- strips on Options 5 to 8 (task-135, task-138, task-186; draft v3 draws none);
- the City file number. It was ruled "shown as text, no link" on 2026-11-10 (open-questions.md:655-661), but draft v3 dropped it, and the scope is v3 plus later rulings (RR-0794, RR-0867 item 3). So it is an operator-ruled item that v3 dropped, and it is not drawn;
- the live web mount (task-287);
- any database job.

Dependencies:
- task-345, which tags the six rows first. Its plan is ~/Buildo-scratch/lanes-20261207/mcreport345/PLAN-345-v4.md: 142 gaps, 93 with a task, 49 NO TASK, 6 task-132 retirements and 23 not a gap, over 171 rows, with 75 owed entries.
- RR-0868: task-345 retires nothing, and task-132 runs behind task-345.
- Built cards it stands on: task-487, task-500, task-506 and task-143 (migration 338 applied on dev 2026-12-05).
- Order: after the push (RR-0762 D2); task-503 (43b61c2ab) and task-345 (cf2f16acf; its capture ran clean after task-503, PLAN-345-v4:298) are folded; then task-518, which runs before this card. task-518 is cut by section: the Options 1 and 2 size sheet went to task-522, Sides and the By-laws that apply list to task-520, and the This-lot box and the phone options sheet to task-521 (PLAN-518-v2:6, :55-56; PLAN-522-v1 section 0). The report cards run in sequence. task-132 is re-planned behind task-345 (RR-0868).
- Shared paths with task-503, task-518, task-522 and every report card that folds before this one: report-page.json, the goldens and response fixtures, the landing, the schema docs, and the E-GAP and TG4 figures. The shared-path rule: the second folder takes the board's side of those paths, re-runs the generators of plan section 6, and re-derives E-GAP and TG4 from the generated table. Nothing is hand-merged. With the order above this card folds after task-518; task-522, task-520 and task-521 are cut from task-518 and fold before or after this card in the orchestrator's lane order (PLAN-522-v1 section 0), so whichever of them folds second takes the board's side.
- B16: PLAN-518-v2 already leaves B16 to this card; task-518's list does not carry B16. This card owns B16 and removes it.
- task-132 draws no strip. Its re-plan reads the o3 and o4 strip parts as kept, the nbr_ flag pin as 16, and "o4 has no nbr.pointer" as still true. Its o4 strip comes from this card, not from the o2 frame copy.

Element ids delivered:
- B15 on o1, o2, o3 and o4: the roles nbr.recent, nbr.swipe, nbr.scroll and nbr.projects;
- B15.1 to B15.10, the card parts built per card;
- B16 retired (o2 nbr.pointer deleted; B16 leaves BRIEF_IDS).

Files: backlog/tasks/task-519 - The-neighbours-project-strip-on-the-report-page-Most-recent-Swipe-and-the-project-cards-Options-1-to-4.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-122-1.json, docs/reports/panels/MF-122.json, scripts/surfaces/_schema/coa-neighbours-contract.json, src/lib/report-projection/neighbours.ts, src/lib/report-projection/read-stored.ts, src/lib/report-projection/project.ts, src/lib/report-projection/format.ts, src/lib/surfaces/report/core.ts, scripts/surfaces/_schema/report-page.json, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/seed-report-v2.mjs, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/_schema/report-presentation.json, scripts/surfaces/_schema/surface-rule-map.json, scripts/surfaces/report-page-capture.ts, docs/reference/maxbld-report-v2-schema.md, docs/reference/maxbld-report-v2.schema.json, docs/reference/maxbld-report-v2.types.ts, docs/reference/maxbld-report-v2.sample.json, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, docs/reports/generated/rule-lists-by-kind.md, docs/reports/red-evidence/MF-122/projects-part-lock-red.txt, docs/specs/00-architecture/00_system_map.md, src/components/report/ReportPage.tsx, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/constants/reportPage.ts, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, tests/e2e/scenarios.json, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/, src/tests/surfaces/report-projects-part.logic.test.ts, src/tests/surfaces/report-neighbours-source.logic.test.ts, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/report-page.ui.test.tsx, src/tests/surfaces/web-landing.logic.test.ts, src/tests/customer-report-read.logic.test.ts, src/tests/admin-report-preview-live.logic.test.ts, src/tests/format.logic.test.ts, src/tests/property/report-card-format.property.test.ts, src/tests/report-neighbours.logic.test.ts, src/tests/report-schema.logic.test.ts, mobile/__tests__/reportScreens.golden.test.ts, mobile/__tests__/reportPage.behaviour.test.tsx, src/tests/surfaces/surface-conformance.logic.test.ts

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md):
- RR-0867 (:4599): "1. Approved - for the new task F ... 2. Approved new task s - add the McLane and rpiority and all above 3. scope - yes." Item 2 is this card. Item 3 sets the scope: what v3 draws plus later rulings.
- RR-0865 (:4596 area): "it looks like we need a card for the Neighbors project cards, most recent, swipe?"
- RR-0868 (:4601): "TASK 345 recommendations approved. ... let's put TASK 132 behind TASK 345. I like the priortization of the report tasks". Ruled: task-345 retires nothing; task-132 runs behind task-345; the order of the report cards stands.
- RR-0667 (:3418): "ASK 1 approved. ASK 2 : Approved - ensure we an existing component - if this is what is planned as opposed to creating one as per our policy ASK 3 Approved. DEFAULTS APPROVED ... 6. ... none of the options should have Not yet or Not yet available. This is critical."
- RR-0668 (:3423): "... the landing page the numbers just need to match asample report".
- RR-0655 (:3348): "1 decided only 2. Add it? if we have it". Item 2: the variance asked and allowed line shows when stored.
- RR-0657 (:3356): "yes leave off". The floor area is left off when no permit is linked.
- RR-0685 (:3533): "Q5 - can we should all of them to a maximum of 10." RR-0686 (:3539): "Q5 approved".
- RR-0705 (:3635): "1. great ! - we need a standardized approach".
- RR-0706 (:3639): "They all get the same treatment even the About the Lot".
- RR-0794 (:4171): "Oh could you use the wrong draft - obviously the current one - which we worked on and perfected". Draft v3 is the design.
- RR-0839 (:4435): "a question shouldnt be asked and ruled if the protocol already covers it".
- Operator 2026-11-10 (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:655-661): "1. 5 2. let's not do the link yet - also how should they be presented mini cards?" and "the coa evdience doesnt require costs in this section ... With five projects this may take up too much space swieable sideways will work better." The count of 5 is replaced by RR-0685 and RR-0686 Q5.

## Acceptance criteria
- #1 On a lot with nearby decisions, Options 1 to 4 show "Most recent", "Swipe" and up to 10 cards, newest first, from the rows the answer counts (T2, T5).
- #2 Option 2 shows its own cards and no pointer line, and B16 is retired (T5).
- #3 Each variance line says "allowed" or "asked" by that item's own decision. An approved application's refused item reads "asked" (T2).
- #4 No card shows a cost or a link. A variance or floor-area line shows only when one is stored. Lengths and areas are in both units (T2, T3).
- #5 With no nearby decisions, or with Not yet available, there is no strip, "Most recent" or "Swipe" (T1, T5, T7).
- #6 On a phone and at 375 px the cards scroll sideways inside the option card. Tablet and wide show one row (T7, T8).
- #7 The landing shows the named sample's four cards on Options 1 to 4, with no "Not yet" text (capture --check, web-landing).
- #8 The generated gap table no longer lists the six task-519 rows (report-schema --check, E-GAP, TG4).
- #9 Canaries a to f are green. The station suite passes before the review. The measured size is within the two-part cap, or the one size ruling is recorded.

## Implementation Plan
#### PLAN-519-v3: task-519, the neighbours' project strip on Options 1 to 4

Known traps: Spec 137 §7.6 sha256:dd765dcdab10

- Head: cf2f16acf8cc8ac7bf3704c75afea7541e4e11a1 (the fold of task-345, which holds the fold of task-503, 43b61c2abbb8f474dbba919ed4df4a813919b443). The head at launch is the one that binds; every cite is re-read there. The cites below were re-read at the board head fe7238f5dc15289dc0e0901f8499505fdcfcd4eb, which differs from cf2f16acf in no file under src, mobile, scripts, docs/specs, docs/reference, tests or migrations. The files task-503 changed are those listed by git diff --name-only ad881c008 43b61c2ab -- src mobile scripts docs/specs docs/reference tests migrations; the files task-345 changed are those listed by git diff --name-only 43b61c2ab cf2f16acf -- src mobile scripts docs/specs docs/reference tests migrations.
- Lane: mcreport519. Domain: Cross-Domain.
- MF-122. Register row: the next free id read from Spec 135:17 at launch (expected FE-67: the line reads FE-66 at this head, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md:17, and task-518 runs first and takes FE-66, PLAN-518-v2:296). It is claimed in ~/Buildo-scratch/ids at launch. If task-518 has folded, this card takes the board's side of the Spec 135:17 note and the Spec 136 table. Below, "the register row" means that id. Red evidence stays keyed by MF-122.
- Round id: the next free id after round-252, claimed by the orchestrator at launch.
- No database step.
- The cites into task-518's files are re-read at launch, because that card is not folded. task-503 (43b61c2ab) and task-345 (cf2f16acf) are folded: their changes to the shared paths are on the board and the cites below into those files were re-read at fe7238f5d.

#### 1. Rules quoted first

Handbook (docs/specs/02-web-admin/136_mcfrontend_handbook.md):
- fe.02 declared, not coded (:37): the scripts/surfaces/_schema files are the front end's own generator inputs;
- fe.05 "no maths in the UI";
- fe.06 honest display;
- fe.15 canaries a to f;
- fe.18 the closed binding set;
- fe.31 reuse (:124);
- fe.33 one render smoke per archetype per platform;
- fe.34 one page-tree contract;
- fe.41 a part with no data gives no part;
- fe.42 a server structure is checked and dropped whole when invalid;
- fe.44 both units (a handbook line; OWED in Spec 135, so not a prereg rule);
- fe.46 libraries (:169): a new component kind is a ruling (a handbook line; not a prereg rule);
- fe.54 an unhandled state is a FAIL;
- fe.65 (:226): the contract holds the members and the page-text template keys.

Domain basis for editing scripts/surfaces/_schema: docs/specs/00_engineering_standards.md:224 ("Frontend WFs must NOT modify files in `scripts/`...") binds frontend WFs. This card declares Cross-Domain (CLAUDE.md Domain Rules), and the scripts/surfaces/_schema files it edits are the front end's own generator inputs (fe.02, Spec 136:37), as in every earlier McFrontend report card. No operator question (RR-0839).

Spec 126 (docs/specs/02-web-admin/126_maxbld_surface_standard.md):
- item 9 (:1198), the same per-scenario set;
- item 12, decided only, and the reach printed;
- items 14 to 18 (task-500's note).

Engineering standards (docs/specs/00_engineering_standards.md):
- :15 "Card and row layouts MUST stack vertically on mobile": this card records the exception (section 5, S126 note), because the operator ruled a sideways row on 2026-11-10 and RR-0794 makes v3 the design;
- :100 typed factories, never untyped inline mocks;
- :379 a pure unit conversion has a fast-check property test.

Format: src/lib/report-projection/format.ts:15-19, "Every report length uses len_ft_m_paren, the ONE length rule".

#### 2. What exists and is reused

- The read: queryCoaNeighbours (read-stored.ts:268-285), readCoaNeighbours (:331), and neighboursOrUnavailable (:344), which keeps catching only the neighbours read. The DB today is already read (REACH_SQL, read-stored.ts:77; passed to the settings check at :271).
- The selection: selectNeighbours (neighbours.ts:153). Its cards are the newest cardsMax kept rows.
- The settings: neighbourSettings (:271) and the seven keys of migration 338.
- NEIGHBOURS_SQL already returns every variance item of any decision, and the permits (read-stored.ts:86-103).
- The source coa_neighbours. binding-sources.json is unchanged (:54-59, generic member text), and RS-1 checks members against the contract (scripts/analysis/report-schema.mjs:179).
- The pattern of a response key plus a validator: drawings and validDrawing (src/lib/surfaces/report/core.ts:422, :428-437, :482-489).
- The flags: the `when` mechanism (core.ts:477-481).
- The rules: len_ft_m_paren and area_sqft_m2_paren (format.ts:19). The passed-in day formatter precedent: formatDateDmyFixed (src/lib/parcels/lot-size-entry.ts:121), already imported by project.ts:30.
- The renderers: T, Rows and QA on the web (ReportPage.tsx); P.text, P.mark and node on the phone (ReportBinding.tsx). The admin and pdf page views draw through ReportPage.tsx (src/app/admin/report-preview/page.tsx:9-41).
- ScrollView: already in the REPORT component set (scripts/surfaces/_schema/bindings.json:83; SurfaceRenderer.tsx:31). renderNode passes props through (:219-232). Svg and SvgLine are drawn by the REPORT renderer today (ReportBinding.tsx:161-165).
- The web inline svg with aria-hidden: ReportPage.tsx:32.
- Typed factories: makeCoaNoticeVariance (src/tests/factories.ts:781), makeCoaNeighbourApplication (:840), makeCoaNeighbourPermit (:863) and makeNeighbourRow (:984).
- Proof that the strip uses only existing pieces (RR-0667 ASK 2): PLAN-487-v2:500-517. The one first use is the `horizontal` prop of ScrollView. A prop is not a new component kind (fe.46). The plan review checks it; it is not an operator question (RR-0839).

#### 3. What the page shows

| Shown | Source | When |
|---|---|---|
| "Most recent" | content row.most_recent, with `when: nbr_cards_<o>` added | 1 or more sent cards |
| "Swipe" (touch), "Scroll" (pointer), chevron | new content nbr.swipe_touch "Swipe", nbr.swipe_pointer "Scroll" (v3's words); roles nbr.swipe and nbr.scroll, same `when`; the chevron is drawn beside the word on both | as above; the phone draws nbr.swipe and marks nbr.scroll |
| Strip name for screen readers | new content nbr.region "Most recent nearby projects, {label}"; {label} is the option's own label text (page text option.<o>.label, e.g. "Option 1", page-text.json:113), filled per option by the producer | as above |
| The projects entry | field-only: `{role: "nbr.projects", brief: "B15", field: "nbr_projects", rule: "neighbours_cards", key: "<o>.nbr.projects", projects: true, region: "nbr.region"}`; `region` is a table-level key outside the four binding kinds; decl field nbr_projects, source coa_neighbours:projects | the projection never writes values for this key |
| Address | coa_applications.address, verbatim, trimmed and whitespace-collapsed | required; a card with no address is dropped whole and counted in the lineage |
| Approved / Refused | the card's decision class → content nbr.decision.approved / nbr.decision.refused | required |
| Month and year | decision_date → month_year ("Mar 2026") | optional: left off when null, and left off (and counted) when after the DB today |
| Description | coa_applications.description, verbatim, whitespace collapsed, no length cap | optional: left off when null or empty after trimming |
| Variance line | label: nbr.var.allowed "{what} allowed" when the ITEM's own decision is approved or approved_with_conditions, nbr.var.asked "{what} asked" when the ITEM is refused; {what} = content nbr.target.<target>; the label is filled by the producer and sent as text. from and to: m by len_ft_m_paren (cm converted to m by the server first), m2 by area_sqft_m2_paren, pct "{v}%" to one decimal, half-up, a trailing .0 left off, ratio to two decimals, storeys, spaces and units as int; between them the arrow (content nbr.arrow "→", hidden from assistive tech) and its screen-reader word (content nbr.arrow_sr "to") | optional: only kept items (live, mapped, a pair, the same unit; decision approved, approved_with_conditions or refused). Dropped and counted in the lineage: an item with decision unknown or pending; a target with no word; a non-whole storeys or count value; a pair whose formatted from and to strings are equal; on a Refused card, any approved or approved_with_conditions item (point (c)); a duplicate item (same target, required_value, required_unit, proposed_value and proposed_unit as an earlier kept item; the first in read order is kept; the read carries no item_ordinal or source member and gets none, point (f)). Lines are pre-filtered before the card is built, so a dropped line never drops the card |
| Floor area on the City permit | content nbr.permit_area "Floor area on the City permit"; permits.residential_sqm, the first linked permit above 0, by area_sqft_m2_paren | optional: only when linked (RR-0657) and the rounded area is at least 1 m2 |
| nbr_cards_<o> (o1 to o4) | true when nbr_read_<o> is true and the validated, printable card list actually sent for <o> has 1 or more cards; derived from the page table's projects parts, not a literal list | logic_variables (migration 338, applied on dev 2026-12-05), the parcels centroid and coa_applications, read at open, never stored; planted rows in tests |

The 22 target words, for the walk (content keys, cheap to edit):
- v3 draws five of them: Height (height_m), Side yard (side_setback_m), Building depth (building_depth_m), Floor space index (fsi) and Rear yard (rear_setback_m).
- v3's sixth word, "Suite size" (o4, "45% to 52%", pub-v3/B-current.html:1318), is a mock sample. No target in scripts/lib/coa-notices/target-map.json yields it, so it is not built.
- The other 17: Floor area (gfa_m2), Lot coverage (lot_coverage_pct), Storeys (height_storeys), Main wall height (main_wall_height_m), Front yard (front_setback_m), Street side yard (side_setback_street_m), Building length (building_length_m), Lot area (required_lot_area_m2), Lot frontage (required_lot_frontage_m), Front soft landscaping (front_soft_landscaping_pct), Front landscaping (front_landscaping_pct), Rear soft landscaping (rear_soft_landscaping_pct), Parking spaces (parking_spaces), Driveway width (driveway_width_m), Units (dwelling_units_max), Platform area (platform_area_m2), Encroachment (encroachment_m).
- The 16 words the grounder named exclude Floor area; Floor area (gfa_m2) is the 22nd target. All words are digit-free.

Response and core:
- The response gains `projects: { <o>: { region: <filled nbr.region text>, cards: [card, …] } }`, sent only for options with 1 or more valid cards (the region text travels inside each option's projects member, as the line labels travel inside the cards; validProjects requires region to be a non-empty string).
- The card: required keys address and decision (a content key); optional keys date, desc, area and lines; each line is {label, from, to}. Every leaf is a non-empty string.
- The builder (project.ts) is total and never throws: it trims and collapses whitespace, omits an empty optional leaf, pre-filters lines to kept items with a word, and only then builds the card and runs validProjects. A bad card is dropped and counted in the lineage.
- core.ts: PAGE_RESPONSE_KEYS gains `projects`. `validProjects` is in the validDrawing form: closed keys, the required keys present, every leaf a non-empty string, content keys that exist. An invalid card is dropped whole. project.ts runs the same validProjects on the list before sending, so the flag is derived from the list sent.
- buildPage handles a `projects: true` part before the field branch (core.ts:523; :521 is the ref return). It emits one nbr.region content part (the sent region text), then for card n, all with brief B15.n: nbr.card.address, nbr.card.decision (content), nbr.card.date, nbr.card.desc, then per kept line in order the triple nbr.card.row.label, nbr.card.row.from, nbr.card.row.to with the arrow parts nbr.card.row.arrow and nbr.card.row.arrow_sr (content), then nbr.card.area_label (content) and nbr.card.area. Every built card value part carries field nbr_projects and rule neighbours_cards, so assertPage (core.ts:644) passes.
- Grouping: web and phone take a card's parts by brief B15.n, in order; a card's lines are the consecutive label/from/to triples. The web one() helper (first part of a role) is not used for card parts.
- An empty or absent list gives no parts (fe.41).
- assertPage refuses a projects part outside an option section.
- report-page.schema.json is unchanged. Its brief pattern `^[A-H][0-9]+([.][0-9]+)?$` (:27) passes B15.1 to B15.10.

Layout (trap 12):
- Web at 375 px: cards `w-[80%] max-w-[280px] shrink-0 snap-start` in a `flex flex-nowrap items-start overflow-x-auto snap-x` row (precedent DataQualityDashboard.tsx:158), in a focusable named region (tabIndex 0, aria-label from nbr.region). The 80% basis and the 280 px cap are v3's own numbers (pub-v3/B-current.html:181, outside the repo). "Swipe" or "Scroll" is chosen by a CSS media variant, with no JS; an inline svg chevron with aria-hidden sits beside the word (ReportPage.tsx:32 form). The words and chevron are aria-hidden. The description is line-clamped to 3 by a class only; its node text is the whole City string, with no JS slice and no extra accessibilityLabel.
- Tablet and wide: the same row, never wrapped or stacked, with a right-edge fade.
- Phone: ScrollView `horizontal`, accessibilityLabel from the nbr.region part, of View and Text cards. New REPORT_PAGE_LAYOUT keys (mobile/src/constants/reportPage.ts:164-167 neighbours) for the card width (about 80%, with v3's 280 px cap), the row gap and the end padding that leave the next card peeking. Text numberOfLines 3 for the description; the Text holds the whole string. The chevron uses Svg and SvgLine beside the word; the word and chevron View is hidden from assistive tech (accessibilityElementsHidden and importantForAccessibility no-hide-descendants).
- v3's phone "2 then Show all" CSS (B-current.html:396-401) is unused by any strip in v3, and the operator's words are "swieable sideways". Sideways is built.
- Daylight tokens are unchanged.

#### 4. Tests first (red at the parent, then green)

C1:
- T1, new: src/tests/surfaces/report-projects-part.logic.test.ts, the register row's lock. Red evidence: docs/reports/red-evidence/MF-122/projects-part-lock-red.txt. It checks:
- a card with an extra key (a planted `cost` key and a planted `href` key), a number leaf, an empty string or an unknown content key is dropped whole;
- a card with no date and no description stays; a card whose description is empty after trimming stays without it; a card with an unknown target on an otherwise valid card stays, without that line;
- a card with two lines builds two label/from/to triples, in order, under B15.n;
- ten cards build B15.1 to B15.10;
- an empty or absent list gives no parts, no "Most recent" and no "Swipe"; when every card is dropped, there is no strip;
- an option with an empty or missing region draws no strip;
- a projects part outside an option section fails;
- card n's parts carry B15.n; every built card value part carries field nbr_projects and rule neighbours_cards, and assertPage passes on the built tree;
- the table entry is field-only (one binding; region under its own key);
- `projects` is a response key.
- T2: src/tests/customer-report-read.logic.test.ts, planted rows from makeNeighbourRow, makeCoaNoticeVariance and makeCoaNeighbourPermit (src/tests/factories.ts:984, :781, :863).
- Planted rows give cards on o1 to o4, newest first, capped at cards_max, with o2 equal to o1.
- Each option's card count equals min(approved plus refused, cards_max) from the same selection.
- Mixed case: an approved application with one approved and one refused item prints "<what> allowed" and "<what> asked".
- A refused application's refused items print "asked"; a Refused card's approved item is dropped and counted.
- An item with decision unknown or pending, or an unmapped target, drops its line; a duplicated item prints once (the key in the section 3 table); a pair whose from and to strings are equal is dropped and counted.
- A description that is empty, and an unknown target on an otherwise valid card: the card stays.
- A decision date after the DB today: the date part is left off and counted.
- No linked permit, or a rounded area under 1 m2, gives no floor-area line.
- Every card addressless: no projects, nbr_cards false, the sentence still served, dropped cards counted. A non-finite value: that line dropped, the report served.
- The nbr_projects binding gets no value in `values` (defect 5).
- Bad or unavailable reads give no projects and nbr_cards false.
- NBR_UNREAD (:157; used at :187, :200, :409, :415) gains the four nbr_cards flags as false, once, with a dated comment and the prior pin kept.
- T3: src/tests/format.logic.test.ts covers month_year plus the pct, ratio, count and cm-to-m forms only: one row per unit family (m, cm to m, m2, pct with its rounding, ratio, storeys, spaces, units), and a non-whole storeys or count value giving null. Lengths and areas reuse len_ft_m_paren and area_sqft_m2_paren, which are already pinned. These card formatters are not page-table rules, so they are not added to PAGE_RULES or TEXT_RULES.
- Property test, new: src/tests/property/report-card-format.property.test.ts (fast-check; precedent report-length and report-sqft-rounding property tests): total and bounded output, the cm-to-m round trip, month_year of an ISO date.
- T4: src/tests/surfaces/report-neighbours-source.logic.test.ts. The contract check at :69 and the pin at :126 are re-pinned once to `{ neighbours_answer: 'coa_neighbours', neighbours_cards: 'coa_neighbours' }`, with a dated comment and the prior pin kept. The test at :192-195 is re-pinned once (the six answer keys plus the four o1 to o4 projects keys), with a dated comment and the prior pin kept. Members are ["answer", "projects"]. The contract templates gain nbr.var.allowed, nbr.var.asked, nbr.region, nbr.decision.approved, nbr.decision.refused, nbr.swipe_touch, nbr.swipe_pointer, nbr.arrow, nbr.arrow_sr, nbr.permit_area and nbr.target.*, checked here and by RS-1. The neighbours_cards rule pairs with coa_neighbours only, both ways (project.ts:153). The member must be in the contract (:154).
- T5: src/tests/surfaces/report-page.logic.test.ts.
- The o1 to o4 strip parts carry `when: nbr_cards_<o>`, and o2 has no nbr.pointer.
- Ten cards build and assertPage passes; when every card is dropped, there are no strip parts.
- B16 leaves BRIEF_IDS (:43) once, with a dated comment in the task-484 E1 form (:44) that cites RR-0794 and RR-0867 item 3 as superseding the one-card reading. P1 (:59-62, and the task-345 plants after it) stays green.
- Every target-map.json target has an nbr.target word (read from the file); no two target words are equal, and none equals the permit label.
- :885 moves from 12 to 16 and :910 is re-pinned, once each, with a dated comment and the prior pin kept.
- :80 stays 15: fe05_flagged_rules is not touched. :88 is not re-pinned: the field-only entry counts one binding.
- T6: src/tests/report-neighbours.logic.test.ts, planted rows from the same factories. Test (d) (:100)'s "a refused item is left off" is re-pinned once at :111, :113 and :115: a refused item is kept and carries decision refused, every item gains its `decision`, and unknown is still left off. The dated comment cites RR-0655 item 2 and RR-0867 item 3 and says the old pin was task-487's reading of RR-0655 item 2. This is unconditional.
- Admin: src/tests/admin-report-preview-live.logic.test.ts:136 gains NEIGHBOURS_CARDS_RULE in the bound-rule set, once, with a dated comment and the prior pin kept. :137 (fe05_flagged_rules never bound) stays green, because neighbours_cards is not in that list. The B2 digit audit stays green, because the new texts are digit-free.
- report-schema.logic.test.ts:
- E-GAP moves by the six rows closed: from 142/93/49/6/23 over 171 rows to 136/87/49/6/23 over 165 rows;
- TG4 moves from 75 to 72 (o2 11→10, o3 15→14, o4 15→14; pinned at report-page.logic.test.ts:152);
- task-345 is folded (cf2f16acf): at fe7238f5d the schema page test (report-schema.logic.test.ts) reads 142 gaps, 93 with a task, 49 NO TASK, 6 task-132 retirements and 23 not a gap, over 171 rows, and TG4 pins 75 owed entries. All figures are re-derived at launch from the generated table and again at fold under the shared-path rule (section 6).

C2:
- T7: src/tests/surfaces/report-page.ui.test.tsx.
- The strip draws; every built strip part of the v21 tree is drawn (by data-part), which is the placement check for the web, admin and pdf views.
- The region is named from nbr.region and focusable.
- The card carries the width classes (80% basis, 280 px cap); the row carries flex-nowrap and items-start and has no md: stacking class, so tablet and wide stay one row.
- At 375 px the cards scroll inside the option card (precedent search-web-binding.ui.test.tsx); a stress case with 8 lines and a 3,000-character description still draws one row.
- The description node's text equals the raw description; the clamp is a class only.
- The chevron svg is beside Swipe or Scroll; the words and chevron are aria-hidden.
- There is no anchor href and no currency text in the strip.
- No strip shows without cards.
- T8: mobile/__tests__/reportScreens.golden.test.ts and reportPage.behaviour.test.tsx.
- A horizontal ScrollView of View and Text cards, with accessibilityLabel from nbr.region.
- The card carries the width key; the row's gap and end padding keys leave the next card in view.
- The description Text holds the raw description, with numberOfLines 3 and no added accessibilityLabel.
- The chevron is Svg and SvgLine beside the word; the word and chevron are hidden from assistive tech.
- On v21 the binding throws nothing: nbr.scroll is marked, nbr.region is consumed, every B15.n group is placed.
- The :308 plant on role nbr.swipe stays valid.
- Landing: src/tests/surfaces/web-landing.logic.test.ts. o1 to o4 draw four cards; the card counts equal the sentence counts (3 approved, 1 refused); a clone of o1 beyond o4 has no strip role and no "Not yet" text.

States (fe.31: every state covered):
- No new golden states. The v21 response carries cards on o1 to o4 on every target, so "strip present" is covered on web, phone, admin and pdf.
- The other page goldens carry nbr_cards false, so "strip absent" is covered on every target.
- Every existing o1 golden changes (the Swipe and projects pending lines go); the recapture is expected. A dated note beside pending_texts in report-page.json says pending.classified has no user after this card (test :212 unchanged).
- The 37-file pin (report-page.logic.test.ts:852) does not move.

Kept green:
- report-mobile SV-SBIND, report-golden-parity, parity.golden;
- report-honest, -k2, -k2b, report-no-maths, report-colours;
- nav-by-route, surface-conformance;
- render-smoke and jest-expo (fe.33);
- web-landing ui, and the existing web-landing logic pins (:379-381, no pending, not yet or dash text; :416-425, the planted throws), which stay green after the capture change;
- mcfront-proof canaries a to f;
- report-binding (nine sources);
- report-record (RECORD_SHAPE_SHA is catalogue only);
- report-most-space :47;
- property report-neighbours (cards are a subset, newest first);
- handbook-rule-map;
- src-sql-ledger and consumer-registry (no new SQL).

Red attempts: each code commit's tests are staged alone first. The refusal is saved as red.out, written once, last.

#### 5. Commits

C0: prereg-MF-122-1.json, alone with the card file.
- Rules: FE-05, FE-06, FE-18, FE-31, FE-34, FE-41, FE-42, FE-54 and FE-65, all RULED.
- FE-44 stays out: Spec 136 fe.44 reads OWED with its lock owed, and the prereg rule "rules[] holds RULED Spec 135 rows only" keeps it out (task-506 precedent; prereg-MF-110-1 to -3 list only RULED ids).
- A dated note says the card is Cross-Domain (CLAUDE.md Domain Rules) and the scripts/surfaces edits are the front end's own generator inputs (fe.02, Spec 136:37).

C1 (the server half; red first T1 to T6, the property test and the admin re-pin):
- The contract gains the member "projects", the rule neighbours_cards and the template keys of T4.
- neighbours.ts:
- VARIANCE_KEEP decisions gain refused (:90), and the comment at :89 is updated to say so, citing RR-0655 item 2 and RR-0867 item 3;
- NeighbourCard.variances items gain `decision`, the item's own decision (:82, :127-137);
- keptVariances dedupes duplicated items on target plus both values and units, the first in read order kept (the read carries no item_ordinal or source member; no SQL change);
- no import line is added (F16).
- read-stored.ts and project.ts: the 'read' result of CoaNeighboursRead (project.ts:93-96, read-stored.ts:288) gains today, the DB today already read (read-stored.ts:77, :269-273; no SQL text change); the projection uses it to omit and count a future decision date, and T2 plants one.
- format.ts: month_year, which takes the day formatter as a parameter supplied by project.ts (formatDateDmyFixed, as the footer date does; no import and no second month table); the pct (one decimal, half-up, a trailing .0 left off), ratio, count (null on a non-whole value) and cm forms; and NEIGHBOURS_CARDS_RULE beside NEIGHBOURS_RULE (:91).
- project.ts:
- :153 pairs both rules with coa_neighbours only, and :159 knows NEIGHBOURS_CARDS_RULE;
- the value loop (:369-376) branches on b.source.member: "answer" takes the sentence, and "projects" writes no value;
- the projects builder fills `projects[<o>]` from n.result[family].cards: total, never throwing, line labels by each item's own decision and point (c), the region text filled with the option label, then validProjects;
- the nbr_cards_<o> flags join at :426-431, from the validated list sent;
- the lineage counts dropped cards and dropped lines.
- core.ts: section 3.
- report-page.json:
- flags +4;
- o1 to o4 strip parts (o1: nbr.recent and nbr.swipe re-bound with `when`, plus nbr.scroll and the field-only projects entry; o2, o3 and o4: the same set added after the nbr.answer pair);
- o2 nbr.pointer deleted;
- kinds.option gains the card roles;
- the six task-519 tags and owed entries removed;
- the pending.classified dated note;
- fe05_flagged_rules not touched.
- page-text.json: the texts.
- seed-report-v2.mjs: decl field nbr_projects.
- S135 register row and the Spec 136 handbook line, regenerated by generate-surface-handbook.mjs (section 6 step 4), with the lock and the red evidence; described in words in the message.
- S126: one dated note under item 9 (:1198): the strip, cards_max, the item-decision label; the empty case; the drop rule (decision unknown or pending, no word, non-whole counts, equal strings, a granted item on a Refused card; each counted in the lineage); a pair against its bound is the pipeline's guard (Spec 129:172 C14 WARN, 3 of 490 pairs) and a direction check in the page is a later card line, not this card; the refused-item reversal of task-487's reading of RR-0655 item 2; the measured added payload of the v21 sample's projects member (FE-04 is OWED, so it is recorded, not judged); the sideways row as an exception to 00_engineering_standards.md:15, under the operator's 2026-11-10 words and RR-0794; the touch-or-pointer word chosen by CSS as a known approximation (a touch laptop driven by a mouse is told Swipe).
- Generators: section 6 steps 1 to 5.

C2 (the renderers; red first T7, T8 and the landing test):
- ReportPage.tsx (inside Option, the neighbours QA at :259-270; :270, the nbr.projects ?? nbr.pointer line, is replaced), ReportBinding.tsx (:270-278; :277-278, the nbr.projects and nbr.pointer lines, are replaced; nbr.scroll is marked, nbr.region consumed, each B15.n group placed, so the throw at :124-130 stays silent) and reportPage.ts;
- report-page-capture.ts: point (d) (section 6 step 7);
- the landing;
- the goldens;
- tests/e2e/scenarios.json gains the row report_neighbours, which WAITS (fe.40; carried from task-506 :97);
- generators: steps 6 to 10.

After C2:
- The self-checklist (00_engineering_standards.md:288):
- no strip without sent cards;
- the o2 pointer is gone and B16 is out of BRIEF_IDS;
- each line is labelled by its item's own decision, and a Refused card has no allowed line;
- the projects binding has no value;
- no cost and no link;
- 375 px, tablet and wide;
- the flags are derived from the table and the sent list;
- every re-pin was made once;
- the six tags are removed;
- no capitalised write verb in comments (customer-report-read.logic.test.ts:442 over every file of src/lib/report-projection; report-neighbours.logic.test.ts:322 for neighbours.ts).
- The station suite before the review inputs (RR-0751).
- `--review-diff task-519`, then the output review at --max 80000.
- The grounder.
- The review records and MF-122.json, written once, last.
- The two-commit close, then the fold as a merge commit, under the shared-path rule (section 6).

Messages: only prereg FE ids; the register row is named in words until RULED. Never FE-39, FE-44 or FE-46. No M-n, LC-n, R-XX, INV-n or BOOT-1 token. Checked by gate.mjs --commit-msg.

#### 6. Generated outputs and their generators

1. `node scripts/surfaces/_schema/seed-report-v2.mjs --write`: the decl (field and provenance) and the presentation.
2. `node scripts/analysis/report-schema.mjs --write`: schema.md, .schema.json, .types.ts and .sample.json (rule R6 of task-345).
3. `node scripts/analysis/rule-lists.mjs page --write`: rule-lists-by-kind.md.
4. `node scripts/surfaces/generate-surface-handbook.mjs --write`: Spec 136 and surface-rule-map.json (a new FE row always moves both; the FE-65 commit 99c440350 regenerated both).
5. `node scripts/analysis/report-fields.mjs --check`. If it drifts, the inventory pair joins the Files line by dated note.
6. Hand-set first (trap 5):
 - v21 gains `projects` for o1 to o4 (the four cards below) and nbr_cards true;
 - every other response fixture gains the four flags as false;
 - the landing response_fixture carries the same four cards and gains nbr_cards_o1 to nbr_cards_o4 true, so the numbers match the sample report (RR-0668) and no "Not yet" text shows (RR-0667 reply 6);
 - the landing's common fills nbr.swipe ("Swipe ›"), nbr.projects and nbr.pointer (web_landing.sample.json:70-72) are deleted (v3 draws no pointer; RR-0867 item 3);
 - the four sample cards (invented Sample Avenue addresses, dates not after today, targets from the 22 words, no Suite size; 3 approved and 1 refused, equal to the sentence at web_landing.sample.json:69), newest first:
 1. 12 Sample Avenue, Approved, Mar 2026, "Construct a two-storey rear addition.", Height allowed 32.8 ft (10.00 m) → 35.8 ft (10.90 m);
 2. 18 Sample Avenue, Approved, Jan 2026, "Construct a second-storey addition.", Side yard allowed 3.9 ft (1.20 m) → 3.0 ft (0.90 m);
 3. 25 Sample Avenue, Approved, Nov 2025, "Construct a new detached house.", Floor space index allowed 0.60 → 0.75, Floor area on the City permit 3,444 sq ft (320 m²);
 4. 31 Sample Avenue, Refused, Aug 2025, "Construct a rear deck and addition.", Rear yard asked 24.6 ft (7.50 m) → 19.7 ft (6.00 m).
7. report-page-capture.ts, point (d): in clone(), a clone whose id is not o1 to o4 drops the strip roles (nbr.recent, nbr.swipe, nbr.scroll, nbr.region, nbr.card.*) from the copy, so Options 5 to 8 draw no strip. o4's clone of o1 replaces its built section (report-page-capture.ts:104), so it keeps o1's copied strip, and card value parts (brief B15 or B15.n) with their built text are exempt from the "cloned value left unfilled" throw (:77). Then `npx tsx scripts/surfaces/report-capture.ts`, then `npx tsx scripts/surfaces/report-page-capture.ts`. A throw exits non-zero and fails the run; none is expected after this change.
8. The props `props` member is set by the task-489 scratch writer, once, last. Then, under Node 22 (Spec 98:128), `npm --prefix mobile run test:ci -- --coverage=false --silent`.
9. `npm run system-map`.
10. Checks:
 - report-page-capture --check;
 - report-schema --check;
 - generate-surface-handbook --check;
 - generate-surface-registry --check;
 - emit-mobile-surfaces --check;
 - rule-map --check;
 - src-sql-ledger --check and consumer-registry --check, both unchanged.

Shared-path rule (second folder): the launch re-ground re-reads report-page.json, the goldens, the response fixtures, the landing and the schema docs on the board's side and re-runs steps 1 to 10. At fold, this card (the second folder against task-503, task-345, task-518 and any report card folded before it) takes the board's side of those shared paths, re-runs steps 1 to 10, and re-derives E-GAP and TG4 from the generated table. Nothing is hand-merged.

#### 7. Pins that move (each once, in C1)

- customer-report-read :157;
- report-neighbours-source :69, :126 and :192-195;
- report-page.logic :43 (B16), :885 and :910;
- admin-report-preview-live :136;
- report-neighbours test (d) at :111, :113 and :115;
- E-GAP and TG4 (re-derived at launch and at fold).

Unchanged: :80, :88, :852, BRIEF_IDS except B16, RECORD_SHAPE_SHA, report-binding, and the phases keys. No count moves in two commits.

#### 8. Size (GUESS)

Basis: MEASURED, task-506's 115,901 characters of review diff (fixtures excluded) in its page commit 29dec6aa3 (as recorded in v2). The goldens are exempt from the review range (rule-lists.json `exempt`). The parts below are GUESS.

| Part | Characters |
|---|---|
| C0 | 9,000 |
| C1: project 8,500; core 6,500; format 2,500; neighbours 3,000; read 500; contract 1,500; RP 8,000; PT 6,000; seed, decl, presentation and reference 12,000; S135, handbook, rule map and S126 9,000; T1 9,000; T2 9,000; T3 1,500; property 2,500; T4 2,500; T5 5,000; T6 1,000; admin 1,000; E-GAP and TG4 1,000; context 3,000 | about 93,500 |
| C2: web 7,000; phone 7,000; constants 1,500; capture 2,500; T7 7,500; T8 8,000; landing 8,000; landing test 2,000; McTest 500; panel 3,000; context 3,000 | about 50,000 |
| Total | about 152,500 raw |

- Calibrated (v2's factor, 1.24 to 1.64): about 190,000 to 250,000 (GUESS).
- Both ends are above the two-part cap of 160,000 (S137:209: "two parts at most"). The plan does not expect to fit the cap. AC 9 is met by the one size ruling in the RR-0762 D1 form when the measure is above 160,000, not by fitting the cap.
- Hard stop: 160,000 measured, by `node scripts/hooks/check-lane-close.mjs --review-diff task-519 | wc -c` after C2. Above it, the lane stops before the station, and the orchestrator puts the card's one size ruling to the operator in the RR-0762 D1 form (three parts, stop 240,000). Expect to spend it.

#### 9. Failure paths

- No settings, no centroid, a bad pattern, a failed read or a timeout: the answer reads Not yet available, nbr_cards is false, and there is no strip. The report still serves (fe.54). This state is ruled: FE-06 (Spec 135:28, "Never 0, never a sample number."), its RR-0661 A2 note (page-text.json comment: pending.available "Not yet available" (a value with no stored field; never a sample number)), and the approved card's own line ("When no decided application is nearby, or the answer reads Not yet available, there is no strip"). RR-0667 reply 6 ("none of the options should have Not yet or Not yet available") was narrowed by RR-0668 ("the landing page the numbers just need to match asample report") to the landing sample, which step 6 fills with numbers.
- Zero decided rows: the zero sentence, and no strip.
- Every card dropped by the builder or validator: nbr_cards false, no strip, the sentence served, the drops counted (fe.41).
- An invalid card from the server: dropped whole (fe.42). A response with no flag gives no strip (fail closed, core.ts:480).
- An item with decision unknown or pending, an unmapped target, mixed units (m and cm pairs included), a non-whole count, equal from and to strings, or a granted item on a Refused card: that line is dropped and the lineage counts it.
- The card builder runs outside neighboursOrUnavailable (read-stored.ts:344), so it is total and never throws.

#### 10. Not built here

- the How? steps;
- task-188's answer;
- task-520's list;
- the strips on Options 5 to 8;
- the City file number. It was ruled "shown as text" on 2026-11-10, then dropped by draft v3, so it is not drawn under RR-0794 and RR-0867 item 3;
- a direction check of a pair against its bound (the pipeline's guard; a later card line);
- task-287.

Board records for the orchestrator, outside any commit: task-218 is done by task-506, and task-219 is joined into this card. Both are already labelled dead and joined under task-487. task-518's list does not carry B16; this card owns it (PLAN-518-v2:61 and :296). The note for task-132's re-plan is in Dependencies.

#### Known traps
1: applies, section 7 (customer-report-read :157, report-neighbours-source :69, :126 and :192-195, report-page.logic :43, :885 and :910, admin :136, report-neighbours (d) :111, :113 and :115, E-GAP and TG4; each moves once in C1 with a dated comment and the prior pin kept; no count moves in two commits; E-GAP and TG4 are re-derived at launch and again at fold under the section 6 shared-path rule: board's side, generators re-run, nothing hand-merged).
2: applies, section 6 (every generated output, with its generator, is on the Files line: the decl, presentation, schema docs, rule lists, Spec 136 and surface-rule-map.json by generate-surface-handbook.mjs, goldens, landing, system map and red evidence; the inventory joins by dated note only if it drifts).
3: applies, section 5 (only prereg FE ids; the register row in words until RULED; never FE-39, FE-44 or FE-46 in a message; gate.mjs --commit-msg).
4: applies, header and section 6 (head at launch, cites re-read; read here at fe7238f5d; task-518's files are re-read at launch (task-503, 43b61c2ab, and task-345, cf2f16acf, are folded), the shared paths re-read on the board's side, steps 1 to 10 re-run, and E-GAP and TG4 re-derived then and at fold).
5: applies, section 6 step 6 (the four flags and `projects` are hand-set in every page golden, props page_ file and the landing response_fixture, the landing flags true, before the capture).
6: not applicable, no file is added under a chk3 component glob; the new files are logic tests, one property test and one red-evidence text, and the strip is markup inside existing renderer functions.
7: applies, sections 4 and 7 (grep found customer-report-read :157, report-neighbours-source :69, :126 and :192, report-page.logic :43, :61, :80, :88, :852, :885 and :910, admin :136 and :137, report-neighbours (d) :111, :113 and :115, and mobile golden :308; the kept-green list is stated).
8: applies, section 3 (nbr_cards_<o> reads logic_variables (migration 338, applied on dev 2026-12-05), the parcels centroid and coa_applications at open, from the validated list sent; the DB today from REACH_SQL; planted rows in tests).
9: applies, section 6 step 8 (the props member has no writer; it is set once, last, by the task-489 scratch writer).
10: applies, the Files line is in the Description only.
11: applies, section 5 (red.out, the review records and MF-122.json are written once, last; the round id is claimed once by the orchestrator).
12: applies, section 3 Layout (375 px, tablet and wide stated; asserted in T7 and T8).
13: applies, sections 3 and 9 (the empty case uses task-506's zero sentence and Not yet available (pending.available, RR-0661 A2, FE-06); the swipe words are v3's (RR-0794); the target words are content keys listed for the walk).
14: applies, sections 10 and Scope (task-506's carried strip, pointer and McTest row; task-487 follow-up item 4 and acceptance #1 and #2; PLAN-487-v2 B4 and B5; tasks 218 and 219 recorded).

Acceptance:
1. On a lot with nearby decisions, Options 1 to 4 show "Most recent", "Swipe" and up to 10 cards, newest first, from the rows the answer counts (T2, T5).
2. Option 2 shows its own cards and no pointer line, and B16 is retired (T5).
3. Each variance line says "allowed" or "asked" by that item's own decision. An approved application's refused item reads "asked" (T2).
4. No card shows a cost or a link. A variance or floor-area line shows only when one is stored. Lengths and areas are in both units (T2, T3).
5. With no nearby decisions, or with Not yet available, there is no strip, "Most recent" or "Swipe" (T1, T5, T7).
6. On a phone and at 375 px the cards scroll sideways inside the option card. Tablet and wide show one row (T7, T8).
7. The landing shows the named sample's four cards on Options 1 to 4, with no "Not yet" text (capture --check, web-landing).
8. The generated gap table no longer lists the six task-519 rows (report-schema --check, E-GAP, TG4).
9. Canaries a to f are green. The station suite passes before the review. The measured size is within the two-part cap, or the one size ruling is recorded.

Questions: none for the operator. All five earlier questions are answered by rulings:
- Q1 by RR-0667 ASK 2;
- Q2 by RR-0668, RR-0667 reply 6 and RR-0867 item 3;
- Q3 by RR-0655 item 2 and RR-0867 item 3;
- Q4 is dropped as a blocker; the target words go to the walk as content keys;
- Q5 by RR-0705, RR-0706 and format.ts:15-19.

Plan review round 1: 71 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-519/GROUNDER-PLAN.md; triage docs/reports/reviews/task-519/TRIAGE-PLAN.md
plan-compliance-inc-1#1 HIGH folded the validated, print
plan-compliance-inc-1#2 MED folded for the card width (
plan-compliance-inc-1#3 MED folded its node text is the
plan-compliance-inc-1#6 MED folded At fold, this card (
plan-compliance-mobile-90#1 MED folded the row gap and the
plan-compliance-mobile-90#2 MED folded an inline svg chevro
plan-compliance-mobile-90#4 MED folded Text numberOfLines 3
plan-compliance-mobile-90#5 MED folded task-522 and every r
plan-compliance-mobile-98#1 MED folded The description node
plan-compliance-mobile-98#3 MED folded The chevron svg is b
plan-compliance-mobile-99-p1#1 MED folded The description Text
plan-compliance-mobile-99-p1#2 MED folded The card carries the
plan-compliance-mobile-99-p1#3 MED folded a card with no date
plan-compliance-mobile-99-p1#7 MED folded The chevron uses Svg
plan-compliance-mobile-99-p2#2 MED folded The description is l
plan-compliance-mobile-99-p2#4 MED folded The shared-path rule
plan-compliance-mobile-99-p2#5 MED folded is the option's own
plan-compliance-ms-1#1 MED folded a card with two line
plan-compliance-ms-1#3 MED folded gains nbr_cards_o1 t
plan-compliance-ms-1#6 MED folded The description Text
plan-compliance-plan-protocol#1 MED folded has no md: stacking
plan-compliance-surface-136#1 MED folded Register row: the ne
plan-compliance-surface-136#2 MED folded The contract templat
plan-compliance-surface-136#4 MED folded its node text is the
plan-engineering-eng-all#2 MED folded Property test, new:
plan-error-paths#1 HIGH folded Every card dropped b
plan-ux#2 MED folded leave the next card
plan-ux#5 MED folded accessibilityLabel f
integration#1 HIGH folded in clone(), a clone
integration#2 HIGH folded the table entry is f
integration#3 MED folded The test at :192-195
integration#4 MED folded Register row: the ne
integration#6 MED folded task-503 (43b61c2ab)
integration#7 MED folded nbr.scroll is marked
regression#1 HIGH folded o4's clone of o1 rep
regression#2 MED folded The card builder run
regression#3 MED folded which is the placeme
reality-check#1 MED folded a Refused card's app
reality-check#3 MED folded a card with an unkno
reality-check#5 MED folded to one decimal, half
reality-check#8 MED folded the four sample card

## Implementation Notes
DATED NOTE 2026-12-07 (board record by the orchestrator): PLAN-519-v2 posted. The operator asked for planning of the next queued cards (2026-12-07: "let's start planning for the next queued tasks in addition to TASK 345 ... We can only plan these tasks"). The planner's first hand-back was checked by a read-only grounder before anything went to the operator (RR-0359): it ruled all five of the planner's questions answered by standing rulings or dropped (RR-0667 ASK 2, RR-0668, RR-0655 item 2, RR-0705, RR-0706, RR-0867 item 3; RR-0839), and found eleven plan defects, all folded in v2 (~/Buildo-scratch/lanes-20261207/mcreport519/grounder-planner-check.txt and planner-handback-v2.txt). Planning only: no build commit before the push (RR-0762 D2); this card launches after task-345 folds.

DATED NOTE 2026-12-07 (board record by the orchestrator): PLAN-519-v3 posted, the fold of plan review round 1 (docs/reports/reviews/task-519/GROUNDER-PLAN.md). The plan grounder's fold check step 1 passed with items 1 to 10 applied by the planner; no question for the operator; the register id is the next free one at launch. Posted on the operator's word of 2026-12-07 ('Do all these tasks'). Next: the grounder's triage, the round record, the fold check on the posted text.

DATED NOTE 2026-12-07 evening (board record by the orchestrator): PLAN-519-v3 re-posted in its final text (the planner's pass v3e). It applies the plan grounder's two rulings on the planner's questions (core.ts:523; the cites re-pointed after the folds of task-503 and task-345; TG4 o3 15 to 14) and the grounder's final Head sentence, which names the two folds by sha and the two git diff commands in place of a prose list of files. The grounder ruled the text ready to post. No question for the operator. Next: the grounder's triage, the round record, the fold check on the posted text. The planner's REPLACED list follows, placed as handed back (the grounder's item 10).

(3) REPLACED (each v2 sentence that v3 changes, quoted from PLAN-519-v2; sentences only added to are marked "extended"; then each v3 sentence replaced in each later pass, quoted in full)
Description:
- "Queue row MF-122 (claimed, ~/Buildo-scratch/ids/MF-122). Register row FE-66."
- "the contract member "projects" and the rule neighbours_cards;"
- "the landing fill;"
- "the "By-laws that apply" list (task-518);"
- "Order: after the push (RR-0762 D2), then task-345, then task-518 and task-519, then task-132 re-planned (PLAN-345-v4 order)."
- "Shared paths with task-518: report-page.json, the goldens, the landing, the schema docs, and the E-GAP and TG4 figures. Whichever card folds second takes the board's side of those files, re-runs the generators of plan section 6, and re-derives E-GAP and TG4 from the generated table. Nothing is hand-merged."
- "task-518's SW-RETIRE-OP1 list also names B16. This card owns B16 and removes it, so task-518 drops B16 from its list."
- The "Files:" line (v3 adds src/lib/report-projection/read-stored.ts, scripts/surfaces/_schema/surface-rule-map.json, scripts/surfaces/report-page-capture.ts, src/tests/surfaces/web-landing.logic.test.ts, src/tests/property/report-card-format.property.test.ts).
Plan header:
- "# PLAN-519-v2: task-519, the neighbours' project strip on Options 1 to 4"
- "Head: 09f9783ec8abb00331ca3b735458e842957c5719."
- "MF-122. FE-66 (next free, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md:17)."
- "Every cite was re-read at this head. The cites into task-345's and task-518's files are re-read at launch, because neither card is folded."
Section 1 (fe.02, the Domain basis paragraph and the Engineering standards list are added):
- "fe.44 both units;"
- "fe.46 libraries (:169): a new component kind is a ruling;"
- "fe.65 (:226)."
- "item 9, the same per-scenario set;"
Section 2:
- "The read: queryCoaNeighbours (read-stored.ts:268-285), readCoaNeighbours (:331), and neighboursOrUnavailable (:344), which keeps catching only the neighbours read." (extended)
- "The rules: len_ft_m_paren and area_sqft_m2_paren (format.ts:19)." (extended)
- "The renderers: T, Rows and QA on the web (ReportPage.tsx); P.text and node on the phone (ReportBinding.tsx)."
- "ScrollView: already in the REPORT component set (scripts/surfaces/_schema/bindings.json:83; SurfaceRenderer.tsx:31). renderNode passes props through (:219-232)." (extended)
Section 3 table rows (v2 text):
- "| "Most recent" | content row.most_recent, with `when: nbr_cards_<o>` added | 1 or more cards |"
- "| "Swipe" (touch), "Scroll" (pointer), chevron | new content nbr.swipe_touch "Swipe", nbr.swipe_pointer "Scroll" (v3's words); roles nbr.swipe and nbr.scroll, same `when` | as above; the phone draws nbr.swipe only |"
- "| Strip name for screen readers | new content nbr.region "Most recent nearby projects, {label}" | as above |"
- "| The projects entry | `{role: "nbr.projects", brief: "B15", field: "nbr_projects", rule: "neighbours_cards", key: "<o>.nbr.projects", projects: true, content: "nbr.region"}`; decl field nbr_projects, source coa_neighbours:projects | the projection never writes values for this key (section 5, C1) |"
- "| Address | coa_applications.address, verbatim | a card with no address is dropped whole |"
- "| Approved / Refused | the card's decision class → content nbr.decision.approved / nbr.decision.refused | always |"
- "| Month and year | decision_date → month_year ("Mar 2026") | left off when null |"
- "| Description | coa_applications.description, verbatim | left off when null |"
- "| Variance line | label: content nbr.var.allowed "{what} allowed" when the ITEM's own decision is approved or approved_with_conditions, nbr.var.asked "{what} asked" when the ITEM is refused; {what} = content nbr.target.<target>; from and to: m by len_ft_m_paren (cm converted to m by the server first), m2 by area_sqft_m2_paren, pct "{v}%", ratio to two decimals, storeys, spaces and units as int | only kept items (live, mapped, a pair, the same unit; decision approved, approved_with_conditions or refused); an item with decision unknown, or a target with no word, is dropped (fail closed; the lineage counts it) |"
- "| Floor area on the City permit | permits.residential_sqm, the first linked permit above 0, by area_sqft_m2_paren | only when linked (RR-0657) |"
- "| nbr_cards_<o> (o1 to o4) | true when nbr_read_<o> is true and the family has 1 or more cards; derived from the page table's projects parts, not a literal list | logic_variables (migration 338, applied on dev 2026-12-05), the parcels centroid and coa_applications, read at open, never stored; planted rows in tests |"
Section 3 Response and core:
- "The response gains `projects: { <o>: [card, …] }`, sent only for options with 1 or more cards."
- "core.ts: PAGE_RESPONSE_KEYS gains `projects`. `validProjects` is in the validDrawing form: closed keys, every leaf a non-empty string, content keys that exist. An invalid card is dropped whole."
- "buildPage handles a `projects: true` part before the value branch. It emits one nbr.region content part, then for card n the value parts nbr.card.address, .date, .desc, .row.from, .row.to and .area, and the content parts nbr.card.decision and .row.label, each with brief B15.n."
Section 3 Layout:
- "Web at 375 px: cards about 80% wide (max 280 px) with `flex overflow-x-auto snap-x` (precedent DataQualityDashboard.tsx:158), in a focusable named region (tabIndex 0, aria-label). "Swipe" or "Scroll" is chosen by a CSS media variant, with no JS. The description is line-clamped to 3."
- "Tablet and wide: one row with a right-edge fade."
- "Phone: ScrollView `horizontal` of View and Text cards. Text numberOfLines 3 for the description. The chevron uses Svg and SvgLine. Classes are new keys in REPORT_PAGE_LAYOUT (mobile/src/constants/reportPage.ts:164-167)."
Section 4:
- "T1, new: src/tests/surfaces/report-projects-part.logic.test.ts, the FE-66 lock."
- "a card with an extra key, a number leaf, an empty string or an unknown content key is dropped whole;"
- "an empty or absent list gives no parts, no "Most recent" and no "Swipe";"
- "card n's parts carry B15.n;"
- "T2: src/tests/customer-report-read.logic.test.ts."
- "A refused application's refused items print "asked"."
- "An item with decision unknown, or an unmapped target, drops its line."
- "No linked permit gives no floor-area line."
- "T3: src/tests/format.logic.test.ts covers month_year plus the pct, ratio, count and cm-to-m forms only."
- "T4: src/tests/surfaces/report-neighbours-source.logic.test.ts. The contract check at :69 and the pin at :126 are re-pinned once to `{ neighbours_answer: 'coa_neighbours', neighbours_cards: 'coa_neighbours' }`, with a dated comment and the prior pin kept. Members are ["answer", "projects"]. The neighbours_cards rule pairs with coa_neighbours only, both ways (project.ts:153). The member must be in the contract (:154)." (extended with :192-195 and the templates)
- "B16 leaves BRIEF_IDS (:37) once, with a dated comment in the task-484 E1 form (:38)."
- "Every target-map.json target has an nbr.target word (read from the file)."
- ":64 stays 15: fe05_flagged_rules is not touched."
- "T6: src/tests/report-neighbours.logic.test.ts. Test (d)'s "a refused item is left off" is re-pinned once: a refused item is kept and carries decision refused, and unknown is still left off. Dated comment, citing RR-0655 item 2 and RR-0867 item 3."
- "TG4 moves from 75 to 72 (o2 11→10, o3 15→14, o4 15→14);"
- "all figures are re-derived at launch from the generated table after task-345 folds."
- "T7: src/tests/surfaces/report-page.ui.test.tsx. The strip draws. The region is named and focusable. At 375 px the cards scroll inside the option card (precedent search-web-binding.ui.test.tsx). No strip shows without cards."
- "T8: mobile/__tests__/reportScreens.golden.test.ts and reportPage.behaviour.test.tsx. A horizontal ScrollView of View and Text cards. The :308 plant on role nbr.swipe stays valid."
- "The 37-file pin (report-page.logic.test.ts:709) does not move."
- "web-landing logic and ui;"
Section 5:
- "FE-44 is quoted in section 1 but is OWED in S135, so the prereg rule "rules[] holds RULED Spec 135 rows only" keeps it out (task-506 precedent)."
- "A dated note says the card is Cross-Domain and the scripts/surfaces edits are generator inputs."
- "C1 (the server half; red first T1 to T6 and the admin re-pin):"
- "The contract gains the member "projects" and the rule neighbours_cards."
- "VARIANCE_KEEP decisions gain refused (:90);"
- "format.ts: month_year, the pct, ratio, count and cm forms, and NEIGHBOURS_CARDS_RULE beside NEIGHBOURS_RULE (:91)."
- "the projects builder fills `projects[<o>]` from n.result[family].cards, with each line labelled by its item's own decision;"
- "the nbr_cards_<o> flags join at :426-431;"
- "the lineage counts dropped lines."
- "o1 to o4 strip parts (o1: nbr.recent and nbr.swipe re-bound with `when`, plus nbr.scroll and the projects entry; o2, o3 and o4: the same set added after the nbr.answer pair);"
- "S135 FE-66 row and handbook fe.66, with the lock and the red evidence; described in words in the message."
- "S126: one dated note under item 9 (the strip, cards_max, the item-decision label, the empty case)."
- "Generators: section 6 steps 1 to 4."
- "C2 (the renderers; red first T7 and T8):"
- "ReportPage.tsx (inside Option, the neighbours QA at :259-270), ReportBinding.tsx (:270-278) and reportPage.ts;"
- "generators: steps 5 to 9."
- "no strip without cards;"
- "each line is labelled by its item's own decision;"
- "375 px;"
- "the flags are derived from the table;"
- "The two-commit close, then the fold as a merge commit."
- "Messages: only prereg FE ids. No M-n, LC-n, R-XX, INV-n or BOOT-1 token. Checked by gate.mjs --commit-msg."
Section 6:
- "4. `node scripts/analysis/report-fields.mjs --check`. If it drifts, the inventory pair joins the Files line by dated note." (renumbered 5; new step 4 added)
- "5. Hand-set first (trap 5):" (renumbered 6)
- "v21 gains `projects` for o1 to o4: the named sample's 4 cards (3 approved, 1 refused) and nbr_cards true;"
- "the landing response_fixture carries the same 4 cards, so the numbers match the sample report (RR-0668) and no "Not yet" text shows (RR-0667 reply 6);"
- "the landing's illustrative fills nbr.pointer "See the nearby approvals", nbr.projects and nbr.swipe are deleted (v3 draws no pointer; RR-0867 item 3)."
- "6. `npx tsx scripts/surfaces/report-capture.ts`, then `npx tsx scripts/surfaces/report-page-capture.ts`. The cloned-value and left-pending throws stay silent."
- "7. The props `props` member is set by the task-489 scratch writer, once, last. Then `npm --prefix mobile run test:ci -- --coverage=false --silent`."
- "rule-map --check (surface-rule-map.json joins only if it drifts);"
Section 7:
- "report-neighbours-source :69 and :126;"
- "report-neighbours test (d);"
- "E-GAP and TG4."
- "Unchanged: :64, :709, BRIEF_IDS except B16, RECORD_SHAPE_SHA, report-binding, and the phases keys."
Section 8:
- "Basis: task-506 measured 115,901 characters of review diff (fixtures excluded) in its page commit 29dec6aa3."
- "| C1: project 7,000; core 5,500; format 2,500; neighbours 2,000; contract 1,000; RP 8,000; PT 6,000; seed, decl, presentation and reference 12,000; S135, handbook and S126 7,000; T1 6,000; T2 6,000; T3 1,500; T4 2,000; T5 4,500; T6 1,000; admin 1,000; E-GAP and TG4 1,000; context 3,000 | about 77,000 |"
- "| C2: web 6,000; phone 6,000; constants 1,500; T7 5,000; T8 6,000; landing 8,000; McTest 500; panel 3,000; context 3,000 | about 39,000 |"
- "| Total | about 125,000 raw |"
- "Calibrated: about 155,000 to 205,000."
- "That is two parts of 80,000 at the low end. The high end passes the two-part cap of 160,000 (S137:209)."
Section 9:
- "No settings, no centroid, a bad pattern, a failed read or a timeout: the answer reads Not yet available, nbr_cards is false, and there is no strip. The report still serves (fe.54)." (extended)
- "An item with decision unknown, an unmapped target, or mixed units: that line is dropped and the lineage counts it."
Section 10:
- "task-518's list;"
- "Board records for the orchestrator, outside any commit: task-218 is done by task-506, and task-219 is joined into this card. Both are already labelled dead and joined under task-487. The note for task-132's re-plan is in Dependencies." (extended with the B16 line)
Known traps (v2 lines, each re-worded in v3):
- "1: applies, section 7 (customer-report-read :153, report-neighbours-source :69 and :126, report-page.logic :37, :745 and :770, admin :136, report-neighbours (d), E-GAP and TG4; each moves once in C1 with a dated comment and the prior pin kept; no count moves in two commits)."
- "2: applies, section 6 (every generated output, with its generator, is on the Files line, the system map and red evidence included; the inventory and rule map join by dated note only if they drift)."
- "3: applies, section 5 (only prereg FE ids, FE-66 in words until RULED, FE-44 never named; gate.mjs --commit-msg)."
- "4: applies, header and section 4 (cites re-read at 09f9783ec, including customer-report-read :153 and migration 338 :26; task-345's and task-518's files are re-read at launch, and E-GAP and TG4 are re-derived then)."
- "5: applies, section 6 step 5 (the four flags and `projects` are hand-set in every page golden, props page_ file and the landing response_fixture before the capture)."
- "6: not applicable, no file is added under a chk3 component glob; the new files are one logic test and one red-evidence text, and the strip is markup inside existing renderer functions."
- "7: applies, sections 4 and 7 (grep found customer-report-read :153, report-neighbours-source :69 and :126, report-page.logic :37, :54, :64, :709, :745 and :770, admin :136 and :137, report-neighbours (d) and mobile golden :308; the kept-green list is stated)."
- "8: applies, section 3 (nbr_cards_<o> reads logic_variables (migration 338, applied on dev 2026-12-05), the parcels centroid and coa_applications at open; planted rows in tests)."
- "9: applies, section 6 step 7 (the props member has no writer; it is set once, last, by the task-489 scratch writer)."
- "13: applies, sections 3 and 9 (the empty case uses task-506's zero sentence and Not yet available (pending.available, RR-0661 A2); the swipe words are v3's (RR-0794); the target words are content keys listed for the walk)."
Questions: "Questions: none. All five earlier questions are answered by rulings:"
Pass v3c (v3 sentences replaced by the grounder's first rulings Q1 to Q4, quoted from the card as posted):
- Card 71 (Q3): "Order: after the push (RR-0762 D2); task-345 runs its capture clean after the fold of task-503 (PLAN-345-v4:298); then task-345; then task-518, which runs before this card."
- Card 71 (Q4): "task-518 is cut by section: Sides and the By-laws that apply list went to task-520 and the This-lot box and the phone options sheet to task-521 (PLAN-518-v2:6, :55-56)."
- Card 72 (Q4): "Shared paths with task-503, task-518 and every report card that folds before this one: report-page.json, the goldens and response fixtures, the landing, the schema docs, and the E-GAP and TG4 figures."
- Card 72 (Q4): "With the order above, this card is the second folder."
- Card 138 (Q3): "- The cites into task-345's, task-503's and task-518's files are re-read at launch, because those cards are not folded."
- Card 161 (Q2 item 2): "- item 9 (:1194), the same per-scenario set;"
- Card 215 (Q1): "buildPage handles a `projects: true` part before the field branch (core.ts:521)."
- Card 254 (Q2 item 3): "- NBR_UNREAD (:153; used at :177, :190, :399, :405) gains the four nbr_cards flags as false, once, with a dated comment and the prior pin kept."
- Card 263 (Q2 item 4): "- :745 moves from 12 to 16 and :770 is re-pinned, once each, with a dated comment and the prior pin kept."
- Card 295 (Q2 item 5): "- The 37-file pin (report-page.logic.test.ts:712) does not move."
- Card 347 (Q2 item 6): "- S126: one dated note under item 9 (:1194): the strip, cards_max, the item-decision label; the empty case; the drop rule (decision unknown or pending, no word, non-whole counts, equal strings, a granted item on a Refused card; each counted in the lineage); a pair against its bound is the pipeline's guard (Spec 129:172 C14 WARN, 3 of 490 pairs) and a direction check in the page is a later card line, not this card; the refused-item reversal of task-487's reading of RR-0655 item 2; the measured added payload of the v21 sample's projects member (FE-04 is OWED, so it is recorded, not judged); the sideways row as an exception to 00_engineering_standards.md:15, under the operator's 2026-11-10 words and RR-0794; the touch-or-pointer word chosen by CSS as a known approximation (a touch laptop driven by a mouse is told Swipe)."
- Card 411 (Q2 item 7): "- customer-report-read :153;"
- Card 413 (Q2 item 8): "- report-page.logic :37 (B16), :745 and :770;"
- Card 418 (Q2 item 9): "Unchanged: :64, :72, :712, BRIEF_IDS except B16, RECORD_SHAPE_SHA, report-binding, and the phases keys."
- Card 457, trap 1 (Q2 item 10): "1: applies, section 7 (customer-report-read :153, report-neighbours-source :69, :126 and :192-195, report-page.logic :37, :745 and :770, admin :136, report-neighbours (d) :111, :113 and :115, E-GAP and TG4; each moves once in C1 with a dated comment and the prior pin kept; no count moves in two commits; E-GAP and TG4 are re-derived at launch and again at fold under the section 6 shared-path rule: board's side, generators re-run, nothing hand-merged)."
- Card 460, trap 4 (Q2 item 12 and Q3): "4: applies, header and section 6 (head at launch, cites re-read; read here at ad881c008; task-345's, task-503's and task-518's files are re-read at launch, the shared paths re-read on the board's side, steps 1 to 10 re-run, and E-GAP and TG4 re-derived then and at fold)."
- Card 463, trap 7 (Q2 item 11): "7: applies, sections 4 and 7 (grep found customer-report-read :153, report-neighbours-source :69, :126 and :192, report-page.logic :37, :54, :64, :72, :712, :745 and :770, admin :136 and :137, report-neighbours (d) :111, :113 and :115, and mobile golden :308; the kept-green list is stated)."
Pass v3d (v3c sentences replaced by the grounder's second rulings, quoted from planner-handback-v3c.txt):
- v3c 54 (Order): "Order: after the push (RR-0762 D2); task-503 is folded (43b61c2ab) and task-345 runs its capture clean after it (PLAN-345-v4:298); then task-345; then task-518, which runs before this card."
- v3c 93: "- The cites into task-345's and task-518's files are re-read at launch, because those cards are not folded. task-503 is folded (43b61c2ab): its changes to the shared paths are on the board and the cites below into those files were re-read at 91d8c913a."
- v3c 116: "- item 9 (:1196), the same per-scenario set;"
- v3c 133: "binding-sources.json is unchanged (:54-59, generic member text), and RS-1 checks members against the contract (scripts/analysis/report-schema.mjs:170)."
- v3c 216: "B16 leaves BRIEF_IDS (:37) once, with a dated comment in the task-484 E1 form (:38) that cites RR-0794 and RR-0867 item 3 as superseding the one-card reading."
- v3c 216: "P1 (:50-55) stays green."
- v3c 218: "- :802 moves from 12 to 16 and :827 is re-pinned, once each, with a dated comment and the prior pin kept."
- v3c 219: "- :64 stays 15: fe05_flagged_rules is not touched."
- v3c 219: ":72 is not re-pinned: the field-only entry counts one binding."
- v3c 224: "- TG4 moves from 75 to 72 (o2 11→10, o3 14→13, o4 15→14);"
- v3c 225: "- all figures are re-derived at launch from the generated table after task-345 folds, and again at fold under the shared-path rule (section 6)."
- v3c 249: "A dated note beside pending_texts in report-page.json says pending.classified has no user after this card (test :129 unchanged)."
- v3c 250: "- The 37-file pin (report-page.logic.test.ts:769) does not move."
- v3c 302: "- S126: one dated note under item 9 (:1196): the strip, cards_max, the item-decision label; the empty case; the drop rule (decision unknown or pending, no word, non-whole counts, equal strings, a granted item on a Refused card; each counted in the lineage); a pair against its bound is the pipeline's guard (Spec 129:172 C14 WARN, 3 of 490 pairs) and a direction check in the page is a later card line, not this card; the refused-item reversal of task-487's reading of RR-0655 item 2; the measured added payload of the v21 sample's projects member (FE-04 is OWED, so it is recorded, not judged); the sideways row as an exception to 00_engineering_standards.md:15, under the operator's 2026-11-10 words and RR-0794; the touch-or-pointer word chosen by CSS as a known approximation (a touch laptop driven by a mouse is told Swipe)."
- v3c 324: "- no capitalised write verb in comments (customer-report-read :352)."
- v3c 368: "- report-page.logic :37 (B16), :802 and :827;"
- v3c 373: "Unchanged: :64, :72, :769, BRIEF_IDS except B16, RECORD_SHAPE_SHA, report-binding, and the phases keys."
- v3c 412, trap 1: "1: applies, section 7 (customer-report-read :157, report-neighbours-source :69, :126 and :192-195, report-page.logic :37, :802 and :827, admin :136, report-neighbours (d) :111, :113 and :115, E-GAP and TG4; each moves once in C1 with a dated comment and the prior pin kept; no count moves in two commits; E-GAP and TG4 are re-derived at launch and again at fold under the section 6 shared-path rule: board's side, generators re-run, nothing hand-merged)."
- v3c 415, trap 4: "4: applies, header and section 6 (head at launch, cites re-read; read here at 91d8c913a; task-345's and task-518's files are re-read at launch (task-503 is folded, 43b61c2ab), the shared paths re-read on the board's side, steps 1 to 10 re-run, and E-GAP and TG4 re-derived then and at fold)."
- v3c 418, trap 7: "7: applies, sections 4 and 7 (grep found customer-report-read :157, report-neighbours-source :69, :126 and :192, report-page.logic :37, :54, :64, :72, :769, :802 and :827, admin :136 and :137, report-neighbours (d) :111, :113 and :115, and mobile golden :308; the kept-green list is stated)."
Pass v3e (the v3d sentence replaced by the grounder's Head-sentence ruling, quoted from planner-handback-v3d.txt):
- v3d 88 (Head): "- Head: ad881c00853907880760ebda58c7457a4c318cc7 (the board head of this fold). The head at launch is the one that binds; every cite is re-read there. No code path changed between v2's head 09f9783ec and ad881c008 (git diff --stat over src, mobile, scripts, docs/specs, docs/reference, migrations and tests is empty), and the cites below were re-read at ad881c008."

2026-12-08 taken on the board at lane launch (lane mcreport519, worktree /Users/brettpreston_macmini/Buildo-wt-mcreport519, branch wf2/mcreport519), RR-0240

2026-12-08 commit 0 (lane mcreport519): prereg-MF-122-1.json, round 263 (claimed in ~/Buildo-scratch/ids/round-263 by the lane by mkdir), committed alone with this card before any frontend path moves; its CoA totals are copied by script from prereg-MF-128-1.json (round 259, the newest prereg on this tip). The register row of this card is FE-67, the next free id read from Spec 135:17 at launch (task-518 took FE-66), claimed in ~/Buildo-scratch/ids/FE-67 by the lane. Launch head 4302fe57d (task-518 and task-522 folded): the plan cites are launch-time pointers and are re-read at this head before use.

2026-12-08 C1 red first: the C1 tests (the lock report-projects-part.logic, customer-report-read, format.logic, the card-format property test, report-neighbours-source, report-page.logic, report-neighbours, admin-report-preview-live, report-schema) staged alone with this card against the parent code; the refused commit is the red evidence (docs/reports/red-evidence/MF-122/projects-part-lock-red.txt).

2026-12-08 C2 red first: the C2 tests (report-page.ui T7, web-landing.logic, the phone reportScreens.golden T8 and reportPage.behaviour) staged with this card against the parent code, the C1 tests still staged from the C1 red attempt (no unstaging step is open to the lane); the refused commit is red2.out in the lane folder.

2026-12-08 the work commit (C1 and C2 as one commit), as built. Server: neighbours.ts keeps a refused item and gives every kept item its own decision, and leaves off a duplicate item (target, values and units; first kept); the read hands over the DB today (read-stored.ts, no SQL change); format.ts gains NEIGHBOURS_CARDS_RULE, monthYear (the day form passed in), formatCardValue (m and cm by len_ft_m_paren, m2 by area_sqft_m2_paren, pct one decimal half-up with no trailing .0, ratio two decimals, whole counts) and CARD_UNITS; core.ts gains the response key projects, validProjectCard and validProjects (the validDrawing form) and the projects part of buildPage (the strip name, then card n's parts under B15.n; assertPage refuses a projects part outside an option section); project.ts pairs neighbours_answer with the member answer and neighbours_cards with the member projects, builds the cards (projectCard: total, line labels by the item's own decision, a granted item on a Refused card left off, a future date left off), validates them with validProjects, sets nbr_cards_o1 to o4 from the list sent, writes no value for the projects key, and counts in lineage.projects the cards, lines and dates left off. Table and texts: flags +4; o1 to o4 the strip parts on nbr_cards_<o>; o2 nbr.pointer deleted (B16 retired); kinds.option + nbr.scroll, nbr.region and the card roles, - nbr.pointer; the six task-519 rows closed; page-text +10 card texts and the 22 target words; the contract members answer and projects, the rule neighbours_cards, the templates; decl field nbr_projects. Register row FE-67 (lock report-projects-part.logic, red evidence docs/reports/red-evidence/MF-122/projects-part-lock-red.txt), Next free id FE-68, Spec 136 and surface-rule-map.json by the generator, Spec 126 item 19. Renderers: ReportPage.tsx (Swipe on touch and Scroll on a pointer by the pointer-coarse variant, a chevron, all aria-hidden; the strip a focusable region named by nbr.region through aria-labelledby, one flex-nowrap row, cards w-[80%] max-w-[280px] shrink-0 snap-start, the description line-clamp-3, the arrow aria-hidden with its word sr-only); ReportBinding.tsx (a horizontal ScrollView named by the nbr.region part holding one View row of View and Text cards, Swipe and an Svg chevron in a View hidden from assistive tech, nbr.scroll marked, the arrow Text read as its word, the description numberOfLines 3); reportPage.ts the card keys (w-[80vw] max-w-[280px], gap 10, end padding 24), the unused pointer key removed. Capture: the clone rule (a clone outside o1 to o4 drops the strip roles; card value parts exempt from the unfilled throw). Landing: the three common fills nbr.swipe, nbr.projects and nbr.pointer deleted, o4's strip named Option 4, the four strip flags true and the four sample cards. Goldens: v21 projects on o1 to o4 with nbr_cards true, every other page golden the four flags false (hand-set), then report-capture (72 goldens, fingerprints), report-page-capture (45 and the landing), the props member by the task-489 scratch writer. McTest: lot case L-REPORT-NEIGHBOURS (the report_neighbours row, WAITS), owner MF-110 because MF-122 has no queue heading yet (scripts/mctest/lib.cjs queueIds; the orchestrator writes queue rows). Measured: E-GAP 119 gaps, 68 with a task, 51 NO TASK, 6 task-132 retirements and 23 not a gap over 148 rows (was 125/74/51/6/23 over 154 at launch); TG4 65 (o2 7, o3 14, o4 14; was 68); the v21 sample's projects member adds 3,793 characters to the 7,891-character response (942 per option; FE-04 is OWED, recorded, not judged). Deviations: (1) C1 and C2 land as one work commit: the goldens bind the renderers, so the server half alone fails its related ui run, and the C2 red attempt left the C1 tests staged (no unstaging step is open to the lane); C2's red is a refused commit at typecheck (red2.out). (2) report-neighbours test (d): the planted refused item moved to its own target (side_setback_m 1.2 to 0.9) because the plan's duplicate key (target, values and units) treats variance({ decision: 'refused' }) as a duplicate of variance(); a pending item and a duplicate are planted. (3) The pending.classified note is in the report-page.json $comment (JSON has no comment beside pending_texts). (4) The region is named by aria-labelledby on an sr-only part (the existing web test needs every part text on the page). (5) lineage.projects counts what the builder leaves off; an item whose decision is unknown or pending never reaches it (selectNeighbours keeps granted and refused items only). Checks: report-page-capture, report-capture, report-schema, generate-surface-handbook, generate-surface-registry, emit-mobile-surfaces, rule-lists page, report-fields, src-sql-ledger and consumer-registry --check all current; system map regenerated.

2026-12-08 station run 1 on 658785c6a failed at mobile-tests (fail file ~/Buildo-scratch/push-station/fail/658785c6a1a3c923f3c4410c4ae06e7b8ffa4025.fail; 4 of 1448): (1) totality: nbr.scroll is now a declared unshown role of the phone (UNSHOWN option, dated comment, prior list kept) instead of a mark; (2) page_all_null: the capture's all-null page state also sends no project cards and the strip flags false (a card is a value too; dated comment); (3) the lot-view no-drawing pin counts lot-view Svgs only (the chevron is an Svg; dated comment, prior pin kept); (4) the phone 375 px test finds Swipe with the hidden elements included (the word is hidden from assistive tech by design). The props member re-set by the scratch writer.

2026-12-08 session 2: the board commit da66247c8 (the MF-122 queue row, written late by the orchestrator) merged into the lane (cca604de1); the McTest row L-REPORT-NEIGHBOURS moves from owner MF-110 to MF-122, its waits_on no longer names the routing.

2026-12-08 station run 2 on e455fc411 failed at suite (8 of 31,063; fail file ~/Buildo-scratch/push-station/fail/e455fc4114d3961d101e2b579ace364f7c65347d.fail; mobile tests green): (1) report-no-maths and its canary b: core.ts numbered card n with i + 1; it now takes the length push returns (the SurfaceRenderer brandSplit form); (2) the non-null ceiling of ReportBinding.tsx (9 above 5): the strip keeps each card part with its index, so no index is looked up again; (3) surface-conformance C-12: the strip adds hand-built elements to ReportPage.tsx; re-measured C-2b 98 to 103 and C-8 192 to 214 (dated comment, prior pin kept), display text 0.

Dated note 2026-12-08 (task-519, after the station suite on e455fc411 failed, fail file ~/Buildo-scratch/push-station/fail/e455fc4114d3961d101e2b579ace364f7c65347d.fail): src/tests/surfaces/surface-conformance.logic.test.ts joins the Files line by this note: its C-12 pin of the web report renderer counts the hand-built elements the strip adds (re-measured C-2b 98 to 103, C-8 192 to 214, dated comment, prior pin kept). The Description changes only by that one Files entry.

2026-12-08 station run 3 on d0107b84f failed at suite (2 of the web suite; fail file ~/Buildo-scratch/push-station/fail/d0107b84fdb26f77662343730f6c1d44c56dcb48.fail): report-no-maths over the binding modules found the literal 3 (numberOfLines of the card description) in ReportBinding.tsx, and the McFront proof canary b runs that lock; the count moves to the constants file as REPORT_CARD.descLines (the REPORT_HEART form). A copy of the no-maths scanner finds nothing in ReportBinding.tsx, core.ts and ReportPage.tsx.

DATED NOTE 2026-12-08 (lane mcreport519, output review round 1): size ruling RR-0947 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4975), operator, verbatim: "519 yes". Asked: may the task-519 output review run in five parts over the whole change, nothing exempt (the review tool has no per-card exemption). Ruled: yes; this card's one size ruling (AC 9), in place of the exemption of RR-0946 item 1 (:4967, "1 y"). Measured: check-lane-close.mjs --review-diff task-519 at 634abee9f prints 323,546 characters over 42 files (319,992 at e455fc411 before the three station fixes). lens-input cut it at file boundaries into five chunks under a bound of 124,700 (the least hundred that gives five; 120,000, the default, gives six); the review tool runs once per part with --max-chars 124700 --ruling RR-0947. STATION PASS on 634abee9f (~/Buildo-scratch/push-station/pass/634abee9fa8c83f63aab397130978a399a920612.pass) before the inputs were made (RR-0751).

2026-12-08 output review round 1 inputs and outputs committed: the code-review lens on the whole range in five parts (RR-0947), 27 findings (HIGH 1, MED 7, LOW 18, NIT 1) listed untriaged in docs/reports/lanes/2026-12-08/mcreport519/FINDINGS.md; grounder owed (a separate grounder rules every finding before any fix or fold, RR-0359).

2026-12-08 output review round 1 fold, red first: the three fold tests (report-projects-part.logic: the arrow, arrow word and permit label texts, and projects not true; customer-report-read T2: a decision date that is not a real day) staged with this card against the code before the fold; the refused commit is red-r1.out in the lane folder.

2026-12-08 output review round 1 fold (grounder Sonnet-Rule-OG519, its four CONFIRMED findings, in its order): (1) p4#2 MED, core.ts: the arrow, arrow word and permit label texts are checked like the region, one RR-CONTENT defect per missing key; (2) p4#6 LOW, core.ts assertPage: a projects value other than true is an RR-PAGE defect; (3) p4#4 LOW, project.ts: a decision date that is not a real day is counted in dates_dropped; (4) p5#6 NIT, report-page.logic: the count dropped from the brief-ids comment. Red first: red-r1.out (three tests failing on their assertions). The 23 rejected findings are not folded. Every page golden and the landing stay current (capture --check).

## References
- docs/reports/reviews/task-519/GROUNDER-PLAN.md
- docs/reports/reviews/task-519/TRIAGE-PLAN.md
- docs/reports/reviews/task-519/seat-integration-1.md
- docs/reports/reviews/task-519/seat-reality-check-1.md
- docs/reports/reviews/task-519/seat-regression-1.md
- compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
- compliance:eng-all docs/specs/00_engineering_standards.md
- compliance:mobile-90 docs/specs/03-mobile/90_mobile_engineering_protocol.md
- compliance:mobile-98 docs/specs/03-mobile/98_mobile_testing_protocol.md
- compliance:mobile-99 docs/specs/03-mobile/99_mobile_state_architecture.md
- compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
- compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
- compliance:ms-1 backlog/milestones/m-3 - increment-1·d-detached-house-+-shared-report-page-.md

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
- RR-0359 Nothing is folded before the grounder has ruled — "That's ridiculous to fold before the grounder review - the focus is on getting it right" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1687)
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
- RR-0762 task-506 three review parts and Not yet available on Options 4 to 8; task-498 the cut, the wide push check and the fold rules; the count card cut from task-130 — "D1 yes, D2 yes Task 498 D1 yes D2 wide D3 a) yes b) No D4 a) yes b) yes Task 130 yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3969)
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
- RR-0794 the approved report design is draft v3 — "obviously the current one" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4171)
- RR-0166 Answer ONE-12
- RR-0799 the report value ladder
- RR-0803 task-132 size
- RR-0741 ridge the other way
- RR-0656 costs read Not yet available
- RR-0804 roof pairing table stored now on task-130
- RR-0805 one bounded push of d3ca67d6c approved; the small test fix goes by the small-fix card path, not an orchestrator commit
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
- RR-0359 Nothing is folded before the grounder has ruled (names RR-0359) — "That's ridiculous to fold before the grounder review - the focus is on getting it right" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1687)
- RR-0762 task-506 three review parts and Not yet available on Options 4 to 8; task-498 the cut, the wide push check and the fold rules; the count card cut from task-130 (names RR-0762) — "D1 yes, D2 yes Task 498 D1 yes D2 wide D3 a) yes b) No D4 a) yes b) yes Task 130 yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3969)
- RR-0794 the approved report design is draft v3 (names RR-0794) — "obviously the current one" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4171)

## Prior reviews and lane reports
### task-519 (this task)
- docs/reports/reviews/task-519/FINDINGS-PLAN.md
- docs/reports/reviews/task-519/FOLD-CHECK.md
- docs/reports/reviews/task-519/GROUNDER-PLAN.md
- docs/reports/reviews/task-519/TRIAGE-PLAN.md
- docs/reports/reviews/task-519/seat-integration-1.md
- docs/reports/reviews/task-519/seat-reality-check-1.md
- docs/reports/reviews/task-519/seat-regression-1.md
### task-345 (dependency)
- docs/reports/reviews/task-345/FINDINGS-PLAN.md
- docs/reports/reviews/task-345/FOLD-CHECK.md
- docs/reports/reviews/task-345/GROUNDER-PLAN-r1.md
- docs/reports/reviews/task-345/GROUNDER-PLAN.md
- docs/reports/reviews/task-345/TRIAGE-PLAN-r1.md
- docs/reports/reviews/task-345/TRIAGE-PLAN.md
- docs/reports/reviews/task-345/seat-integration-1.md
- docs/reports/reviews/task-345/seat-integration-2.md
- docs/reports/reviews/task-345/seat-reality-check-1.md
- docs/reports/reviews/task-345/seat-reality-check-2.md
- docs/reports/reviews/task-345/seat-regression-1.md
- docs/reports/reviews/task-345/seat-regression-2.md
- docs/reports/lanes/2026-11-19/BL-PROOF/REPORT.md (lane report naming task-345)
- docs/reports/lanes/2026-11-19/BL-R14/REPORT.md (lane report naming task-345)
- docs/reports/lanes/2026-11-19/BL-R15/REPORT.md (lane report naming task-345)
- docs/reports/lanes/2026-11-20/BL-V2LIST/REPORT.md (lane report naming task-345)
- docs/reports/lanes/2026-12-07/mcrecords502/REPORT.md (lane report naming task-345)
- docs/reports/lanes/2026-12-07/mcreport345/REPORT.md (lane report naming task-345)

## Dependencies
- task-345 Report page schema: every gap in the approved report gets its task, shown in one generated table (summary, lot information, Options 1 to 8, footer). Task-67 is joined into this card. · status: BUILT
  final summary: task-345 (MF-120), lane mcreport345. Commit 0 96c3c9395 (prereg-MF-120-1, round 253); commit 1 4912fe9a4: every waiting part and owed entry of report-page.json carries a task tag, 73 owed entries join the owed list, report-schema.mjs prints Report gaps by section with the count line 142 gaps, 93 with a task, 49 NO TASK, 6 task-132 retirements, 23 not a gap over 171 rows; the design-fit proof row (task-67 joined) has blockedBy [] with its reason; page goldens and the landing sample re-captured by fingerprint only; commit 2 b84844317: the Spec 126 dated note. Tests first (red.out, green.out; hooks GATE OK). Station PASS on b84844317. Nothing retired (RR-0868). Output review round 1 in two parts: 5 confirmed, all LOW or NIT, piled.

Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 5 pile; grounder docs/reports/lanes/2026-12-07/mcreport345/GROUNDER.md; triage docs/reports/lanes/2026-12-07/mcreport345/TRIAGE.md
