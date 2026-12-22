Seat: reality-check
Head: edcb6144eed7bf4a79c1168e7ffa2f5a77e1e901
Plan: task-562 at edcb6144eed7bf4a79c1168e7ffa2f5a77e1e901 (PLAN-562-v3)

Method. I read PLAN-562-v3 whole, the card, v29-engine.js, v29-motion.js, v29-settings.js, v29-parts.js, v33-parts.js, the old mobile/src/lib/buildScene.ts and buildAnimation.ts, the schema (docs/reference/maxbld-report-v2.schema.json and scripts/surfaces/_schema/report-v2.decl.json, which report-schema.mjs generates and checks), the page fixtures under src/tests/fixtures/report-page/, and RR-1274 (MORNING-DECISIONS.md:6948). I ran only grep, sed, wc, shasum and node -e reads of fixtures and schema. I wrote nothing. I did not run report-schema.mjs.

The card shows no report field. The engine and sections are typed constants, and the fit's input is the only link to report data (plan 12 M4; section 10). So the first question is answered as: no mock field is shown, and the only schema contact is the fit's later max-build input. Where fields do exist, I list them below.

Verified correct:
- grow 14 is at v29-settings.js:15.
- PV 1.875 is at v29-motion.js:19.
- ease is at :18, xy at :103, restsOn at :104, growU at :105, rowFix at :106-135, liftH at :137. The call sites the plan cites (growU :109 and :118) are right.
- PA is read only by needT and allow (:24-25), so keeping it out of this card is right.
- v29-parts.js and the v33-parts.js :7-8 and :12-14 cites are right. The V23S.look26.stone and .shingle lines (settings :107-108) exist.
- All six byte counts and sha prefixes match shasum: 92,639, 17,884, 18,427, 16,487, 10,554 and 18,605.
- Mock line counts match: 1,131 lines in the engine, 71 in v33-parts.

I could not reach a database through the repo's read tools without risking a write. Real lot ranges are therefore UNVERIFIED, and I used the schema and the fixtures instead.

### reality-check#1 HIGH (mine): The frames budget (18,000 expected, 35,000 high, for all three sets) is too small for the scene frames alone, so the 350,000 stop is probably passed.
- Plan 3.6 stores "numbers, piece lists, ids and counts … whole". Only the SVG strings are reduced to sha plus length.
- The scene input list is 2 instances x 8 options x 3 times = 48 frames. Each frame holds piecesAt(t), thetaAt, camAt, optionAt, landAt, marks and two shas.
- Mock BUILD_SEQUENCES (v29-engine.js:226-268) hold about 39 box or gable calls over 8 rows, so a frame holds roughly 6 to 10 pieces. Each piece carries id, kind, a 6-number box, material and an `in` block, about 110 bytes or more as JSON. I estimate 40 to 80 KB for the scene file alone.
- sections.parity.json is 7 wall materials x about 9 parts, each returning pieces with skin detail, plus compile() framed whole for two materials. I expect a similar size or larger.
- Plan 11 puts the high total at 326,700 against a 350,000 stop, with a margin of 23,300. An estimate of 100 KB or more for the frames breaks that margin.
- Plan 3.6 undo says whole values would add "about +30,000 per set" only for SVG. The piece lists are already stored whole at the base figure.
Change asked: Replace the 18,000/35,000 frames row with a figure measured from one generated scene file. Or store piece lists as per-frame sha plus count, with whole values only for the numbers that are not pieces. Re-state the margin before C1. If it passes the stop, say so in the plan now rather than leaving it to a grounder at the first commit.

### reality-check#2 MED: The plan never names the schema field, unit or name behind any engine input, because the engine takes none today. The mock's lot, corner and lane inputs have no matching schema fields or units.
- The old buildScene.ts takes no lot figure. buildAnimation.ts:1-4 says "no lot figure" and the typical lot is fixed (buildScene.ts:80, "x 0-7.6, y 0-37"). So no name or unit mismatch exists in the repo today.
- The mock engine takes CFG.lot {w,d} in metres, defaulting to 7.6 x 37 (v29-engine.js:581). It also takes CFG.corner (:877, :931, :950), garden front or back (:46), and an always-present LANE = 6 constant (:581). All house geometry is fixed model coordinates: x 0.9-6.7, y 6-23, storeys at 2.8 m (:226-268). Lot w and d drive only the city, the plate and the tint.
- The schema numeric fields are all `x-status: planned`, nullable numbers in m or m²: buildable_width_m, front_setback_used_m, footprint_max_m2, gfa_max_m2, height_max_m, depth_fit_m, rear_yard_fit_m, wall_storeys (docs/reference/maxbld-report-v2.schema.json, scenarios.cards[]). Lot level has frontage_m, is_corner_lot and lot_size_sqm in report-v2.decl.json.
- There is no lot depth field and no lane field. Of the mock's inputs (lot width and depth, corner, lane), only corner and the lot area have a schema field.
- The phone page carries display strings only: "o1.row.max" = "2,670 sq ft (248 m²)", "o1.row.buildable_width" = "19.1 ft (5.81 m)", "o1.row.corner" = "No" (src/tests/fixtures/report-page/lot_view_shape.mobile.json). The numbers are not on the phone.
- The plan's EngineConfig types lot, corner and lane as typed optional members (3.1 S4) with no units or source.
Change asked: In 3.1, state the unit (m) and the intended source for EngineConfig.lot, corner and lane. Say that no schema field exists for lot depth or lane, and that the phone page holds text, not numbers, so task-563 and task-568 must not parse the text.

### reality-check#3 MED: The parity inputs cover only the default 7.6 x 37 lot, a straight lot, three storeys and the eight fixed options. They cover none of the edge lots the card asks about.
- Plan 3.6 and 3.1 S4 frame only the default and the garden 'front' instances. The garden back (default) and front cases are covered, which is good.
- Not framed: CFG.lot with a narrow or wide lot (the cityLayer sha is taken only at 7.6 x 37), corner true (v29-engine.js:877, :931, :950), setLane, and rows or reno storeys of 1 to 4. Corner is "typed optional, off" and lane is typed only.
- The fixtures show real lots at 284 m² (lot.size "3,057 sq ft · 284 m²"), with buildable width 5.81 to 8.20 m and storeys 2 to 3. The 7.6 x 37 default (281 m²) matches that lot, so the default frames are plausible. Narrow, corner and lane lots are UNVERIFIED against real stored data.
- The mock's width of 5.8 m (x 0.9-6.7) equals the fixture o1 buildable width of 5.81 m. Wider fixture options (8.20 m) do not change the engine's pieces, so the engine does not follow the lot.
Change asked: Add to 3.6 a short synthetic list: lot w x d of about 4.5 x 30 and 15 x 45, corner true, and one setLane call. Or state that these are out and name the card that owns them (task-563, task-568 or task-537), so the gap is a written choice.

### reality-check#4 MED: conceptFit's maxBuild is untyped, and the rule shape is share-only, so the operator's later values will probably need a reshape.
- RR-1274 (MORNING-DECISIONS.md:6948-6951): "make the plans fit the max build or close to it.. with rules for decks etc.". Its reading says the engine fits the plan to "the option's max build on that lot".
- Plan 3.5 gives conceptFit(concept, maxBuild, rules) with no type for maxBuild. It does not say which of gfa_max_m2 (total over storeys) or footprint_max_m2 (ground) is meant. The schema has both, and flat and pitched variants (footprint_fit_m2 and footprint_fit_pitched_m2, height_fit_m and height_fit_pitched_m). The fixture o3 and o4 rows show only _pitched fields.
- The plan's rules hold one body.targetShare and, per element, counts and maxShare. A deck, porch or steps rule could be in metres, a count, a depth limit, a rear-yard limit or a height limit. None of those can be stated with maxShare.
- Plan 3.5 flags the rule shape as "the planner's proposal under RR-1292" and says it will be "re-reviewed with them". So a reshape is accepted in advance. Still, the maxBuild input type is the part a later rule would need and it is the part left out.
- The frames' "boundary of each rule key" test the shape the plan invented, not a rule the operator gave.
Change asked: Type maxBuild as an object: {gfaM2, footprintM2, widthM, depthM, heightM, storeys, roof: 'flat'|'pitched'}, all nullable and in the schema's m and m² (null makes the fit return evaluated false). Or say explicitly that it is a single GFA figure, and record that a second input is a rework.

### reality-check#5 MED: The size split between buildScene.ts and buildAnimation.ts looks wrong, so the buildAnimation row is too low and the buildScene row too high.
- Plan 3.2 moves the engine's tables out of v29-engine.js: lines :57-140 (5,234 B) and :210-409 (22,143 B), plus BUILD_CAMERA_V4 (:1051, 1,077 B) and FRAMES and PHONE_VIEW. That is about 28,000 to 29,000 bytes of the 92,639-byte engine file.
- Plan 11 gives buildScene.ts 94,000 expected and 113,000 high. That is the whole engine file and leaves nothing for the ~28 KB that goes out. buildAnimation.ts gets 8,000 expected and 22,000 high, below the 27,400 B of table text alone before types.
- The plan notes that "the buildAnimation high assumes most mock tables equal or reuse the old ones" (11, last line). The old file has 26,266 B. 3.2 says BUILD_TIMING, BUILD_CAMERA, BUILD_STAGE and BUILD_STOPS differ, so they are new copies, and BUILD_SEQUENCES (:226-409) is not listed as reusable.
- The totals may nearly cancel, but the two rows are each off by about 20 KB and the C1 measurement the plan promises would catch it only after the first commit.
- The other byte figures in the plan's 3.4 (the six file sizes) are plausible and correct.
Change asked: Re-split the two rows: about 65,000 to 80,000 for buildScene.ts and 30,000 to 40,000 for buildAnimation.ts, keeping the sum near the same.

### reality-check#6 LOW: The plan says the only constant growU, restsOn and rowFix read is PV, but they also carry inline literals.
- Plan 3.1 reads: "The only R value the three read is R.grow … The only constant is PV." The code also holds 0.93 (growU :105, liftH :137), 1.25 (:109), 600 (default u), the side threshold 6 (:118), 0.05 and 0.06 (restsOn :104, :116), 1e-3 and the OD default {d:0,u:360} (:129). All of these are inline in the function text and port as written.
- The plan's "order of arithmetic is kept as the mock writes it" covers them, and the record names the file by sha, so no number is lost. The sentence is just inaccurate, and ENGINE_MOTION = { grow, PV } does not hold 0.93.
Change asked: Reword the sentence to "no table constant but PV; the inline literals 0.93, 1.25 and the rest stay in the function text as the mock writes them", or hold 0.93 in ENGINE_MOTION.

### reality-check#7 LOW (mine): The engine draws a fixed model whose heights differ from the fixture option rows, and the report has 13 options against the engine's 8. Nothing on this card shows it, but the fit is the only bridge.
- The engine's option 1 is three 2.8 m storeys plus a 2.4 m roof, about 10.8 m (v29-engine.js:228-229). Fixture o1 reads storeys "2", height "19.6 ft (5.98 m)" (lot_view_shape.mobile.json). Option 2 draws about 10.6 m against a fixture 9.50 m, 3 storeys.
- The fixtures hold o1 to o13 (renovation.mobile.json). The engine's options are 8 (BUILD_OPTION_KEYS). The mapping from page options to engine rows is not on this card.
- With no caller, nothing shows on screen here, so the plausibility check is moot for this card.
Change asked: Add one sentence to section 8 saying the report-option to engine-row mapping and the height gap are for task-563 and task-568 to settle. No code change here.

What I could not verify:
- UNVERIFIED: real stored lot ranges (frontage, depth, corner and lane rates, storeys). I used the schema and fixtures only.
- UNVERIFIED: the frame byte sizes in #1. They are my estimate from piece counts, not a measured file.
- UNVERIFIED: that the node:vm load in L1 works, and that the TS port is bit-equal. I ran nothing.
- UNVERIFIED: whether the phone page will carry any numeric max-build value. The fixtures hold text only, and that is for task-568's planner as the plan says.

STATUS: complete