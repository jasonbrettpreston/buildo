---
id: TASK-519
title: >-
  The neighbours' project strip on the report page: Most recent, Swipe and the
  project cards (Options 1 to 4)
status: LATER
assignee: []
created_date: '2026-12-07T15:46:00Z'
updated_date: '2026-12-07T16:51:00Z'
labels:
  - LANE-REPORT
  - McFrontend
milestone: m-3
dependencies:
  - TASK-345
priority: high
type: build
ordinal: 1008
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
type: build

Card S, approved by the operator 2026-12-07 (RR-0867 item 2, RR-0865; RR-0693 met). This is the later card that task-500 and task-506 deferred to (task-506 card :97 and its questions 2 to 4). Lane mcreport519 (LANE-REPORT, McFrontend). Priority high. Queue row MF-122 (claimed, ~/Buildo-scratch/ids/MF-122). Register row FE-66.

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
  - the contract member "projects" and the rule neighbours_cards;
  - the variance item's own decision on each card line;
  - the projection of the cards under the response key `projects` (RR-0667 ASK 2), checked in the validDrawing form;
  - the page parts on o1 to o4 and the four flags nbr_cards_o1..o4;
  - the texts, including the 22 target words;
  - the web and phone renderers, built from existing pieces only;
  - the landing fill;
  - the McTest row.
- It closes the six task-519 rows of the generated gap table: o1 B15 nbr.swipe, o1 B15 nbr.projects, o2 B16 nbr.pointer, and the owed "project strip" entries on o2, o3 and o4.

Not in scope:
- the How? steps;
- the "Can you build bigger?" answer (task-188);
- the "By-laws that apply" list (task-518);
- strips on Options 5 to 8 (task-135, task-138, task-186; draft v3 draws none);
- the City file number. It was ruled "shown as text, no link" on 2026-11-10 (open-questions.md:655-661), but draft v3 dropped it, and the scope is v3 plus later rulings (RR-0794, RR-0867 item 3). So it is an operator-ruled item that v3 dropped, and it is not drawn;
- the live web mount (task-287);
- any database job.

Dependencies:
- task-345, which tags the six rows first. Its plan is ~/Buildo-scratch/lanes-20261207/mcreport345/PLAN-345-v4.md: 142 gaps, 93 with a task, 49 NO TASK, 6 task-132 retirements and 23 not a gap, over 171 rows, with 75 owed entries.
- RR-0868: task-345 retires nothing, and task-132 runs behind task-345.
- Built cards it stands on: task-487, task-500, task-506 and task-143 (migration 338 applied on dev 2026-12-05).
- Order: after the push (RR-0762 D2), then task-345, then task-518 and task-519, then task-132 re-planned (PLAN-345-v4 order).
- Shared paths with task-518: report-page.json, the goldens, the landing, the schema docs, and the E-GAP and TG4 figures. Whichever card folds second takes the board's side of those files, re-runs the generators of plan section 6, and re-derives E-GAP and TG4 from the generated table. Nothing is hand-merged.
- task-518's SW-RETIRE-OP1 list also names B16. This card owns B16 and removes it, so task-518 drops B16 from its list.
- task-132 draws no strip. Its re-plan reads the o3 and o4 strip parts as kept, the nbr_ flag pin as 16, and "o4 has no nbr.pointer" as still true. Its o4 strip comes from this card, not from the o2 frame copy.

Element ids delivered:
- B15 on o1, o2, o3 and o4: the roles nbr.recent, nbr.swipe, nbr.scroll and nbr.projects;
- B15.1 to B15.10, the card parts built per card;
- B16 retired (o2 nbr.pointer deleted; B16 leaves BRIEF_IDS).

Files: backlog/tasks/task-519 - The-neighbours-project-strip-on-the-report-page-Most-recent-Swipe-and-the-project-cards-Options-1-to-4.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-122-1.json, docs/reports/panels/MF-122.json, scripts/surfaces/_schema/coa-neighbours-contract.json, src/lib/report-projection/neighbours.ts, src/lib/report-projection/project.ts, src/lib/report-projection/format.ts, src/lib/surfaces/report/core.ts, scripts/surfaces/_schema/report-page.json, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/seed-report-v2.mjs, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/_schema/report-presentation.json, docs/reference/maxbld-report-v2-schema.md, docs/reference/maxbld-report-v2.schema.json, docs/reference/maxbld-report-v2.types.ts, docs/reference/maxbld-report-v2.sample.json, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, docs/reports/generated/rule-lists-by-kind.md, docs/reports/red-evidence/MF-122/projects-part-lock-red.txt, docs/specs/00-architecture/00_system_map.md, src/components/report/ReportPage.tsx, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/constants/reportPage.ts, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, tests/e2e/scenarios.json, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/, src/tests/surfaces/report-projects-part.logic.test.ts, src/tests/surfaces/report-neighbours-source.logic.test.ts, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/report-page.ui.test.tsx, src/tests/customer-report-read.logic.test.ts, src/tests/admin-report-preview-live.logic.test.ts, src/tests/format.logic.test.ts, src/tests/report-neighbours.logic.test.ts, src/tests/report-schema.logic.test.ts, mobile/__tests__/reportScreens.golden.test.ts, mobile/__tests__/reportPage.behaviour.test.tsx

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
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 On a lot with nearby decisions, Options 1 to 4 show "Most recent", "Swipe" and up to 10 cards, newest first, from the rows the answer counts (T2, T5).
- [ ] #2 Option 2 shows its own cards and no pointer line, and B16 is retired (T5).
- [ ] #3 Each variance line says "allowed" or "asked" by that item's own decision. An approved application's refused item reads "asked" (T2).
- [ ] #4 No card shows a cost or a link. A variance or floor-area line shows only when one is stored. Lengths and areas are in both units (T2, T3).
- [ ] #5 With no nearby decisions, or with Not yet available, there is no strip, "Most recent" or "Swipe" (T1, T5, T7).
- [ ] #6 On a phone and at 375 px the cards scroll sideways inside the option card. Tablet and wide show one row (T7, T8).
- [ ] #7 The landing shows the named sample's four cards on Options 1 to 4, with no "Not yet" text (capture --check, web-landing).
- [ ] #8 The generated gap table no longer lists the six task-519 rows (report-schema --check, E-GAP, TG4).
- [ ] #9 Canaries a to f are green. The station suite passes before the review. The measured size is within the two-part cap, or the one size ruling is recorded.
<!-- AC:END -->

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
# PLAN-519-v2: task-519, the neighbours' project strip on Options 1 to 4

Known traps: Spec 137 §7.6 sha256:dd765dcdab10

- Head: 09f9783ec8abb00331ca3b735458e842957c5719.
- Lane: mcreport519. Domain: Cross-Domain.
- MF-122. FE-66 (next free, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md:17).
- Round id: the next free id after round-252, claimed by the orchestrator at launch.
- No database step.
- Every cite was re-read at this head. The cites into task-345's and task-518's files are re-read at launch, because neither card is folded.

## 1. Rules quoted first

Handbook (docs/specs/02-web-admin/136_mcfrontend_handbook.md):
- fe.05 "no maths in the UI";
- fe.06 honest display;
- fe.15 canaries a to f;
- fe.18 the closed binding set;
- fe.31 reuse (:124);
- fe.33 one render smoke per archetype per platform;
- fe.34 one page-tree contract;
- fe.41 a part with no data gives no part;
- fe.42 a server structure is checked and dropped whole when invalid;
- fe.44 both units;
- fe.46 libraries (:169): a new component kind is a ruling;
- fe.54 an unhandled state is a FAIL;
- fe.65 (:226).

Spec 126:
- item 9, the same per-scenario set;
- item 12, decided only, and the reach printed;
- items 14 to 18 (task-500's note).

Format: src/lib/report-projection/format.ts:15-19, "Every report length uses len_ft_m_paren, the ONE length rule".

## 2. What exists and is reused

- The read: queryCoaNeighbours (read-stored.ts:268-285), readCoaNeighbours (:331), and neighboursOrUnavailable (:344), which keeps catching only the neighbours read.
- The selection: selectNeighbours (neighbours.ts:153). Its cards are the newest cardsMax kept rows.
- The settings: neighbourSettings (:271) and the seven keys of migration 338.
- NEIGHBOURS_SQL already returns every variance item of any decision, and the permits (read-stored.ts:86-103).
- The source coa_neighbours. binding-sources.json is unchanged (:54-59, generic member text), and RS-1 checks members against the contract (scripts/analysis/report-schema.mjs:170).
- The pattern of a response key plus a validator: drawings and validDrawing (src/lib/surfaces/report/core.ts:422, :428-437, :482-489).
- The flags: the `when` mechanism (core.ts:477-481).
- The rules: len_ft_m_paren and area_sqft_m2_paren (format.ts:19).
- The renderers: T, Rows and QA on the web (ReportPage.tsx); P.text and node on the phone (ReportBinding.tsx).
- ScrollView: already in the REPORT component set (scripts/surfaces/_schema/bindings.json:83; SurfaceRenderer.tsx:31). renderNode passes props through (:219-232).
- Proof that the strip uses only existing pieces (RR-0667 ASK 2): PLAN-487-v2:500-517. The one first use is the `horizontal` prop of ScrollView. A prop is not a new component kind (fe.46). The plan review checks it; it is not an operator question (RR-0839).

## 3. What the page shows

| Shown | Source | When |
|---|---|---|
| "Most recent" | content row.most_recent, with `when: nbr_cards_<o>` added | 1 or more cards |
| "Swipe" (touch), "Scroll" (pointer), chevron | new content nbr.swipe_touch "Swipe", nbr.swipe_pointer "Scroll" (v3's words); roles nbr.swipe and nbr.scroll, same `when` | as above; the phone draws nbr.swipe only |
| Strip name for screen readers | new content nbr.region "Most recent nearby projects, {label}" | as above |
| The projects entry | `{role: "nbr.projects", brief: "B15", field: "nbr_projects", rule: "neighbours_cards", key: "<o>.nbr.projects", projects: true, content: "nbr.region"}`; decl field nbr_projects, source coa_neighbours:projects | the projection never writes values for this key (section 5, C1) |
| Address | coa_applications.address, verbatim | a card with no address is dropped whole |
| Approved / Refused | the card's decision class → content nbr.decision.approved / nbr.decision.refused | always |
| Month and year | decision_date → month_year ("Mar 2026") | left off when null |
| Description | coa_applications.description, verbatim | left off when null |
| Variance line | label: content nbr.var.allowed "{what} allowed" when the ITEM's own decision is approved or approved_with_conditions, nbr.var.asked "{what} asked" when the ITEM is refused; {what} = content nbr.target.<target>; from and to: m by len_ft_m_paren (cm converted to m by the server first), m2 by area_sqft_m2_paren, pct "{v}%", ratio to two decimals, storeys, spaces and units as int | only kept items (live, mapped, a pair, the same unit; decision approved, approved_with_conditions or refused); an item with decision unknown, or a target with no word, is dropped (fail closed; the lineage counts it) |
| Floor area on the City permit | permits.residential_sqm, the first linked permit above 0, by area_sqft_m2_paren | only when linked (RR-0657) |
| nbr_cards_<o> (o1 to o4) | true when nbr_read_<o> is true and the family has 1 or more cards; derived from the page table's projects parts, not a literal list | logic_variables (migration 338, applied on dev 2026-12-05), the parcels centroid and coa_applications, read at open, never stored; planted rows in tests |

The 22 target words, for the walk (content keys, cheap to edit):
- v3 draws five of them: Height (height_m), Side yard (side_setback_m), Building depth (building_depth_m), Floor space index (fsi) and Rear yard (rear_setback_m).
- v3's sixth word, "Suite size" (o4, "45% to 52%", pub-v3/B-current.html:1318), is a mock sample. No target in scripts/lib/coa-notices/target-map.json yields it, so it is not built.
- The other 17: Floor area (gfa_m2), Lot coverage (lot_coverage_pct), Storeys (height_storeys), Main wall height (main_wall_height_m), Front yard (front_setback_m), Street side yard (side_setback_street_m), Building length (building_length_m), Lot area (required_lot_area_m2), Lot frontage (required_lot_frontage_m), Front soft landscaping (front_soft_landscaping_pct), Front landscaping (front_landscaping_pct), Rear soft landscaping (rear_soft_landscaping_pct), Parking spaces (parking_spaces), Driveway width (driveway_width_m), Units (dwelling_units_max), Platform area (platform_area_m2), Encroachment (encroachment_m).
- The 16 words the grounder named exclude Floor area; Floor area (gfa_m2) is the 22nd target. All words are digit-free.

Response and core:
- The response gains `projects: { <o>: [card, …] }`, sent only for options with 1 or more cards.
- core.ts: PAGE_RESPONSE_KEYS gains `projects`. `validProjects` is in the validDrawing form: closed keys, every leaf a non-empty string, content keys that exist. An invalid card is dropped whole.
- buildPage handles a `projects: true` part before the value branch. It emits one nbr.region content part, then for card n the value parts nbr.card.address, .date, .desc, .row.from, .row.to and .area, and the content parts nbr.card.decision and .row.label, each with brief B15.n.
- An empty or absent list gives no parts (fe.41).
- assertPage refuses a projects part outside an option section.
- report-page.schema.json is unchanged. Its brief pattern `^[A-H][0-9]+([.][0-9]+)?$` (:27) passes B15.1 to B15.10.

Layout (trap 12):
- Web at 375 px: cards about 80% wide (max 280 px) with `flex overflow-x-auto snap-x` (precedent DataQualityDashboard.tsx:158), in a focusable named region (tabIndex 0, aria-label). "Swipe" or "Scroll" is chosen by a CSS media variant, with no JS. The description is line-clamped to 3.
- Tablet and wide: one row with a right-edge fade.
- Phone: ScrollView `horizontal` of View and Text cards. Text numberOfLines 3 for the description. The chevron uses Svg and SvgLine. Classes are new keys in REPORT_PAGE_LAYOUT (mobile/src/constants/reportPage.ts:164-167).
- v3's phone "2 then Show all" CSS (B-current.html:396-401) is unused by any strip in v3, and the operator's words are "swieable sideways". Sideways is built.
- Daylight tokens are unchanged.

## 4. Tests first (red at the parent, then green)

C1:
- T1, new: src/tests/surfaces/report-projects-part.logic.test.ts, the FE-66 lock. Red evidence: docs/reports/red-evidence/MF-122/projects-part-lock-red.txt. It checks:
  - a card with an extra key, a number leaf, an empty string or an unknown content key is dropped whole;
  - an empty or absent list gives no parts, no "Most recent" and no "Swipe";
  - a projects part outside an option section fails;
  - card n's parts carry B15.n;
  - `projects` is a response key.
- T2: src/tests/customer-report-read.logic.test.ts.
  - Planted rows give cards on o1 to o4, newest first, capped at cards_max, with o2 equal to o1.
  - Mixed case: an approved application with one approved and one refused item prints "<what> allowed" and "<what> asked".
  - A refused application's refused items print "asked".
  - An item with decision unknown, or an unmapped target, drops its line.
  - No linked permit gives no floor-area line.
  - The nbr_projects binding gets no value in `values` (defect 5).
  - Bad or unavailable reads give no projects and nbr_cards false.
  - NBR_UNREAD (:153; used at :177, :190, :399, :405) gains the four nbr_cards flags as false, once, with a dated comment and the prior pin kept.
- T3: src/tests/format.logic.test.ts covers month_year plus the pct, ratio, count and cm-to-m forms only. Lengths and areas reuse len_ft_m_paren and area_sqft_m2_paren, which are already pinned. These card formatters are not page-table rules, so they are not added to PAGE_RULES or TEXT_RULES.
- T4: src/tests/surfaces/report-neighbours-source.logic.test.ts. The contract check at :69 and the pin at :126 are re-pinned once to `{ neighbours_answer: 'coa_neighbours', neighbours_cards: 'coa_neighbours' }`, with a dated comment and the prior pin kept. Members are ["answer", "projects"]. The neighbours_cards rule pairs with coa_neighbours only, both ways (project.ts:153). The member must be in the contract (:154).
- T5: src/tests/surfaces/report-page.logic.test.ts.
  - The o1 to o4 strip parts carry `when: nbr_cards_<o>`, and o2 has no nbr.pointer.
  - B16 leaves BRIEF_IDS (:37) once, with a dated comment in the task-484 E1 form (:38). P1 (:50-55) stays green.
  - Every target-map.json target has an nbr.target word (read from the file).
  - :745 moves from 12 to 16 and :770 is re-pinned, once each, with a dated comment and the prior pin kept.
  - :64 stays 15: fe05_flagged_rules is not touched.
- T6: src/tests/report-neighbours.logic.test.ts. Test (d)'s "a refused item is left off" is re-pinned once: a refused item is kept and carries decision refused, and unknown is still left off. Dated comment, citing RR-0655 item 2 and RR-0867 item 3. This is unconditional.
- Admin: src/tests/admin-report-preview-live.logic.test.ts:136 gains NEIGHBOURS_CARDS_RULE in the bound-rule set, once, with a dated comment and the prior pin kept. :137 (fe05_flagged_rules never bound) stays green, because neighbours_cards is not in that list. The B2 digit audit stays green, because the new texts are digit-free.
- report-schema.logic.test.ts:
  - E-GAP moves by the six rows closed: from 142/93/49/6/23 over 171 rows to 136/87/49/6/23 over 165 rows;
  - TG4 moves from 75 to 72 (o2 11→10, o3 15→14, o4 15→14);
  - all figures are re-derived at launch from the generated table after task-345 folds.

C2:
- T7: src/tests/surfaces/report-page.ui.test.tsx. The strip draws. The region is named and focusable. At 375 px the cards scroll inside the option card (precedent search-web-binding.ui.test.tsx). No strip shows without cards.
- T8: mobile/__tests__/reportScreens.golden.test.ts and reportPage.behaviour.test.tsx. A horizontal ScrollView of View and Text cards. The :308 plant on role nbr.swipe stays valid.

States (fe.31: every state covered):
- No new golden states. The v21 response carries cards on o1 to o4 on every target, so "strip present" is covered on web, phone, admin and pdf.
- The other page goldens carry nbr_cards false, so "strip absent" is covered on every target.
- The 37-file pin (report-page.logic.test.ts:709) does not move.

Kept green:
- report-mobile SV-SBIND, report-golden-parity, parity.golden;
- report-honest, -k2, -k2b, report-no-maths, report-colours;
- nav-by-route, surface-conformance;
- render-smoke and jest-expo (fe.33);
- web-landing logic and ui;
- mcfront-proof canaries a to f;
- report-binding (nine sources);
- report-record (RECORD_SHAPE_SHA is catalogue only);
- report-most-space :47;
- property report-neighbours (cards are a subset, newest first);
- src-sql-ledger and consumer-registry (no new SQL).

Red attempts: each code commit's tests are staged alone first. The refusal is saved as red.out, written once, last.

## 5. Commits

C0: prereg-MF-122-1.json, alone with the card file.
- Rules: FE-05, FE-06, FE-18, FE-31, FE-34, FE-41, FE-42, FE-54 and FE-65, all RULED.
- FE-44 is quoted in section 1 but is OWED in S135, so the prereg rule "rules[] holds RULED Spec 135 rows only" keeps it out (task-506 precedent).
- A dated note says the card is Cross-Domain and the scripts/surfaces edits are generator inputs.

C1 (the server half; red first T1 to T6 and the admin re-pin):
- The contract gains the member "projects" and the rule neighbours_cards.
- neighbours.ts:
  - VARIANCE_KEEP decisions gain refused (:90);
  - NeighbourCard.variances items gain `decision`, the item's own decision (:82, :127-137);
  - no import line is added (F16).
- format.ts: month_year, the pct, ratio, count and cm forms, and NEIGHBOURS_CARDS_RULE beside NEIGHBOURS_RULE (:91).
- project.ts:
  - :153 pairs both rules with coa_neighbours only, and :159 knows NEIGHBOURS_CARDS_RULE;
  - the value loop (:369-376) branches on b.source.member: "answer" takes the sentence, and "projects" writes no value;
  - the projects builder fills `projects[<o>]` from n.result[family].cards, with each line labelled by its item's own decision;
  - the nbr_cards_<o> flags join at :426-431;
  - the lineage counts dropped lines.
- core.ts: section 3.
- report-page.json:
  - flags +4;
  - o1 to o4 strip parts (o1: nbr.recent and nbr.swipe re-bound with `when`, plus nbr.scroll and the projects entry; o2, o3 and o4: the same set added after the nbr.answer pair);
  - o2 nbr.pointer deleted;
  - kinds.option gains the card roles;
  - the six task-519 tags and owed entries removed;
  - fe05_flagged_rules not touched.
- page-text.json: the texts.
- seed-report-v2.mjs: decl field nbr_projects.
- S135 FE-66 row and handbook fe.66, with the lock and the red evidence; described in words in the message.
- S126: one dated note under item 9 (the strip, cards_max, the item-decision label, the empty case).
- Generators: section 6 steps 1 to 4.

C2 (the renderers; red first T7 and T8):
- ReportPage.tsx (inside Option, the neighbours QA at :259-270), ReportBinding.tsx (:270-278) and reportPage.ts;
- the landing;
- the goldens;
- tests/e2e/scenarios.json gains the row report_neighbours, which WAITS (fe.40; carried from task-506 :97);
- generators: steps 5 to 9.

After C2:
- The self-checklist (00_engineering_standards.md:288):
  - no strip without cards;
  - the o2 pointer is gone and B16 is out of BRIEF_IDS;
  - each line is labelled by its item's own decision;
  - the projects binding has no value;
  - no cost and no link;
  - 375 px;
  - the flags are derived from the table;
  - every re-pin was made once;
  - the six tags are removed;
  - no capitalised write verb in comments (customer-report-read :352).
- The station suite before the review inputs (RR-0751).
- `--review-diff task-519`, then the output review at --max 80000.
- The grounder.
- The review records and MF-122.json, written once, last.
- The two-commit close, then the fold as a merge commit.

Messages: only prereg FE ids. No M-n, LC-n, R-XX, INV-n or BOOT-1 token. Checked by gate.mjs --commit-msg.

## 6. Generated outputs and their generators

1. `node scripts/surfaces/_schema/seed-report-v2.mjs --write`: the decl (field and provenance) and the presentation.
2. `node scripts/analysis/report-schema.mjs --write`: schema.md, .schema.json, .types.ts and .sample.json (rule R6 of task-345).
3. `node scripts/analysis/rule-lists.mjs page --write`: rule-lists-by-kind.md.
4. `node scripts/analysis/report-fields.mjs --check`. If it drifts, the inventory pair joins the Files line by dated note.
5. Hand-set first (trap 5):
   - v21 gains `projects` for o1 to o4: the named sample's 4 cards (3 approved, 1 refused) and nbr_cards true;
   - every other response fixture gains the four flags as false;
   - the landing response_fixture carries the same 4 cards, so the numbers match the sample report (RR-0668) and no "Not yet" text shows (RR-0667 reply 6);
   - the landing's illustrative fills nbr.pointer "See the nearby approvals", nbr.projects and nbr.swipe are deleted (v3 draws no pointer; RR-0867 item 3).
6. `npx tsx scripts/surfaces/report-capture.ts`, then `npx tsx scripts/surfaces/report-page-capture.ts`. The cloned-value and left-pending throws stay silent.
7. The props `props` member is set by the task-489 scratch writer, once, last. Then `npm --prefix mobile run test:ci -- --coverage=false --silent`.
8. `npm run system-map`.
9. Checks:
   - report-page-capture --check;
   - generate-surface-registry --check;
   - emit-mobile-surfaces --check;
   - rule-map --check (surface-rule-map.json joins only if it drifts);
   - src-sql-ledger --check and consumer-registry --check, both unchanged.

## 7. Pins that move (each once, in C1)

- customer-report-read :153;
- report-neighbours-source :69 and :126;
- report-page.logic :37 (B16), :745 and :770;
- admin-report-preview-live :136;
- report-neighbours test (d);
- E-GAP and TG4.

Unchanged: :64, :709, BRIEF_IDS except B16, RECORD_SHAPE_SHA, report-binding, and the phases keys. No count moves in two commits.

## 8. Size (GUESS)

Basis: task-506 measured 115,901 characters of review diff (fixtures excluded) in its page commit 29dec6aa3. The goldens are exempt from the review range (rule-lists.json `exempt`).

| Part | Characters |
|---|---|
| C0 | 9,000 |
| C1: project 7,000; core 5,500; format 2,500; neighbours 2,000; contract 1,000; RP 8,000; PT 6,000; seed, decl, presentation and reference 12,000; S135, handbook and S126 7,000; T1 6,000; T2 6,000; T3 1,500; T4 2,000; T5 4,500; T6 1,000; admin 1,000; E-GAP and TG4 1,000; context 3,000 | about 77,000 |
| C2: web 6,000; phone 6,000; constants 1,500; T7 5,000; T8 6,000; landing 8,000; McTest 500; panel 3,000; context 3,000 | about 39,000 |
| Total | about 125,000 raw |

- Calibrated: about 155,000 to 205,000.
- That is two parts of 80,000 at the low end. The high end passes the two-part cap of 160,000 (S137:209).
- Hard stop: 160,000 measured, by `node scripts/hooks/check-lane-close.mjs --review-diff task-519 | wc -c` after C2. Above it, the lane stops before the station, and the orchestrator puts the card's one size ruling to the operator in the RR-0762 D1 form (three parts, stop 240,000). Expect to spend it.

## 9. Failure paths

- No settings, no centroid, a bad pattern, a failed read or a timeout: the answer reads Not yet available, nbr_cards is false, and there is no strip. The report still serves (fe.54).
- Zero decided rows: the zero sentence, and no strip.
- An invalid card from the server: dropped whole (fe.42). A response with no flag gives no strip (fail closed, core.ts:480).
- An item with decision unknown, an unmapped target, or mixed units: that line is dropped and the lineage counts it.

## 10. Not built here

- the How? steps;
- task-188's answer;
- task-518's list;
- the strips on Options 5 to 8;
- the City file number. It was ruled "shown as text" on 2026-11-10, then dropped by draft v3, so it is not drawn under RR-0794 and RR-0867 item 3;
- task-287.

Board records for the orchestrator, outside any commit: task-218 is done by task-506, and task-219 is joined into this card. Both are already labelled dead and joined under task-487. The note for task-132's re-plan is in Dependencies.

### Known traps
1: applies, section 7 (customer-report-read :153, report-neighbours-source :69 and :126, report-page.logic :37, :745 and :770, admin :136, report-neighbours (d), E-GAP and TG4; each moves once in C1 with a dated comment and the prior pin kept; no count moves in two commits).
2: applies, section 6 (every generated output, with its generator, is on the Files line, the system map and red evidence included; the inventory and rule map join by dated note only if they drift).
3: applies, section 5 (only prereg FE ids, FE-66 in words until RULED, FE-44 never named; gate.mjs --commit-msg).
4: applies, header and section 4 (cites re-read at 09f9783ec, including customer-report-read :153 and migration 338 :26; task-345's and task-518's files are re-read at launch, and E-GAP and TG4 are re-derived then).
5: applies, section 6 step 5 (the four flags and `projects` are hand-set in every page golden, props page_ file and the landing response_fixture before the capture).
6: not applicable, no file is added under a chk3 component glob; the new files are one logic test and one red-evidence text, and the strip is markup inside existing renderer functions.
7: applies, sections 4 and 7 (grep found customer-report-read :153, report-neighbours-source :69 and :126, report-page.logic :37, :54, :64, :709, :745 and :770, admin :136 and :137, report-neighbours (d) and mobile golden :308; the kept-green list is stated).
8: applies, section 3 (nbr_cards_<o> reads logic_variables (migration 338, applied on dev 2026-12-05), the parcels centroid and coa_applications at open; planted rows in tests).
9: applies, section 6 step 7 (the props member has no writer; it is set once, last, by the task-489 scratch writer).
10: applies, the Files line is in the Description only.
11: applies, section 5 (red.out, the review records and MF-122.json are written once, last; the round id is claimed once by the orchestrator).
12: applies, section 3 Layout (375 px, tablet and wide stated; asserted in T7 and T8).
13: applies, sections 3 and 9 (the empty case uses task-506's zero sentence and Not yet available (pending.available, RR-0661 A2); the swipe words are v3's (RR-0794); the target words are content keys listed for the walk).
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

Questions: none. All five earlier questions are answered by rulings:
- Q1 by RR-0667 ASK 2;
- Q2 by RR-0668, RR-0667 reply 6 and RR-0867 item 3;
- Q3 by RR-0655 item 2 and RR-0867 item 3;
- Q4 is dropped as a blocker; the target words go to the walk as content keys;
- Q5 by RR-0705, RR-0706 and format.ts:15-19.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
DATED NOTE 2026-12-07 (board record by the orchestrator): PLAN-519-v2 posted. The operator asked for planning of the next queued cards (2026-12-07: "let's start planning for the next queued tasks in addition to TASK 345 ... We can only plan these tasks"). The planner's first hand-back was checked by a read-only grounder before anything went to the operator (RR-0359): it ruled all five of the planner's questions answered by standing rulings or dropped (RR-0667 ASK 2, RR-0668, RR-0655 item 2, RR-0705, RR-0706, RR-0867 item 3; RR-0839), and found eleven plan defects, all folded in v2 (~/Buildo-scratch/lanes-20261207/mcreport519/grounder-planner-check.txt and planner-handback-v2.txt). Planning only: no build commit before the push (RR-0762 D2); this card launches after task-345 folds.
<!-- SECTION:NOTES:END -->
