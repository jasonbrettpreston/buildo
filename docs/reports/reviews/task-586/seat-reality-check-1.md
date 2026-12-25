Seat-Reality-R2, task-586 plan review. Method: read-only. I read the plan as printed by the backlog view (P:<n> is the line in that printout). I read c3-rows.tsv (851,003 rows, 1,921 lots) with awk and read project.ts, pictures.ts, report-page.json, report-images.json and layer3-catalogue.json. I did not open the fixtures; see the end.

Core counts (c3-rows.tsv, per lot, by building type):

| Count | o3 (detached_houseplex) | o4 (house_with_secondary_suite) |
|---|---|---|
| footprint_fit_m2 and footprint_fit_pitched_m2 both computed | 1,700 | 1,899 |
| flat only | 210 | 11 |
| neither | 11 | 11 |
| pitched only | 0 | 0 |
| headline flat, both forms stored | 1,371 | 1,889 |
| headline flat, pitched not stored | 126 | 9 |
| headline pitched A (both stored) | 328 | 10 |
| headline pitched B (pitched not stored) | 84 | 2 |
| headline not_buildable or not_evaluated | 12 | 11 |

- o3 headline flat, both stored: 1,371. The 1,700 "both" lots are these 1,371, the 328 A lots, and one not_buildable lot, which the floor rule hides.
- o3 headline flat, pitched not stored: 126. The row is not_evaluated on 125 of them. One has gfa_pitched_m2 computed (B).
- o4 pitched-not-stored lots: 6 of the 9 are the "B greater than A" lots, whose pitched size is B but nothing is fitted. The other 3 have no pitched size at all.
- o3 headline gaps: 7 not_buildable, 5 not_evaluated. o4: 6 not_buildable, 5 not_evaluated.

### reality-check#1 HIGH: on a pitched-B lot (o3 84, o4 2) the page's title, picture and size are pitched, but roof_forms says shown "none" and pitched stored false, so the toggle has no form to mark
Evidence:
- project.ts:231 "const fit = c.fitted === 'base' ? 'flat' : c.fitted === 'pitched' ? 'pitched' : 'none';" gives fit none for pitched B, while the same arm returns title 'pitched' and roof 'pitched' (project.ts:220-233).
- c3-rows.tsv, gfa_max_m2 flag headline:gfa_pitched_b_m2: o3 84 lots, o4 2 lots. On all 86, footprint_fit_pitched_m2 is not_evaluated, so stored is false.
- On those lots gfa_pitched_m2 is computed and equals B, and B is greater than A. The headline gfa_max_m2 equals the pitched B size. The match max(gfa_flat, gfa_pitched) equals gfa_max holds on 1,909 of 1,909 o3 lots and 1,910 of 1,910 o4 lots.
- What the pitched section would show: section null, scene null, picture null (P:116 RF-4). The page itself draws a pitched title, a pitched main picture and the B size.
- The flat form is stored on every B lot, and its size is smaller than the page headline. On o3 the flat form's unit area is also wrong (see #3).
- P:137 "shown is roofArms[id].fit" is well defined for flat and pitched A. For B and for no headline word it is "none", and "none" cannot tell the phone which form the page is drawing.

Change the plan to:
- Add a closed member `title` ('flat' | 'pitched' | 'plain'), taken from roofArms[id].title, to each roof_forms entry, its closed schema (P:167-168) and validRoofForms (P:156).
- Say in P:137 and RF-1 that shown is the fitted form and title is the drawn word.
- Add an RF case "pitched B": shown none, title pitched, flat stored true, pitched stored false.
- Add a line to the plan: the phone must not leave the toggle with no form marked on a B lot. That is owed on task-575.

### reality-check#2 MED: a roof option that is shown but has neither form stored still gets a member with all-null forms (o4 on 7 lots, o3 on 1 lot)
Evidence:
- project.ts:681 "if (shownAs === 'shown' && headlineStatus !== null && HIDDEN_STATES.includes(headlineStatus)) shownAs = 'hidden';" applies only to FLOOR_TYPES, so it hides o3 (houseplex) on not_buildable, but not o4.
- c3-rows.tsv, house_with_secondary_suite, permitted and gfa_max_m2 status: 6 lots are permitted with gfa_max_m2 not_buildable, and 1 lot is permitted with gfa_max_m2 not_evaluated. On these 7, both footprint rows are not_buildable or not_evaluated. The option is shown and roofArms is ROOF_NONE, so P:137-141 gives a member of shown none with flat and pitched both stored false.
- o3: the same applies to 1 lot (permitted, gfa_max_m2 not_evaluated). The 7 o3 not_buildable lots are hidden by the floor rule and get no member.
- P:117 RF-5 and P:92 ("no rows at all means the option is not shown and gets no member") cover only an option that is not shown. fe.41 (no value sends no part, P:63) says a member that carries no value should not be sent.

Change the plan to:
- In Design item 1 and in RF-5 / RF-2: omit the option's roof_forms member when neither form is stored.
- Add the lot cases "o4 permitted, headline not_buildable" and "o3 permitted, headline not_evaluated" to RF-2's four lots (P:114).

### reality-check#3 MED: o3 unit area is not per form. On the other form's section it is built from the headline size and is overstated (o3 412 lots)
Evidence:
- layer3-catalogue.json:292 "(1 ratio − lv(houseplex_circulation_share)) × (gfa_max_m2 + footprint_max_m2)" is unit_area_m2 for o3. It reads the headline gfa_max_m2. report-page.json binds o3.unit.value, o3.unit.unit, o3.unit.m2 and o3.row.unit_size to unit_area_m2 with no roof flag.
- P:142 recomputes only the bindings whose field equals sizeFieldOf(id), which is gfa_max_m2. The unit parts are not recomputed.
- I estimated the overstatement by scaling the stored unit_area_m2 by the flat size ratio. The inputs are stored rows, but the scaling is my own, not a stored value. The flat form on pitched-A o3 lots: 328 lots, mean 4.4 percent too high, max 7.5 percent. The flat form on pitched-B o3 lots: 84 lots, mean 6.0 percent, max 10.6 percent. Example: lot 337012 flat 706.6 m2 against headline 747.7 m2, with stored unit area 224.298.
- Where the two sizes tie (o3 1,371 lots), the unit area is the same and correct.
- unit_count is not an issue. It is 4 on 1,909 o3 lots, 0 on 1 lot, and not form-dependent on any lot.
- o4 does not have this problem. Its unit area is per form: layer3-catalogue.json:388 "lv(compute_maxbld_scenarios_suite_interior_gfa_share) × min(footprint_fit_m2" is the flat row and :390 "lv(compute_maxbld_scenarios_suite_interior_gfa_share) × min(footprint_fit_pitched_m2" is the pitched row. report-page.json binds them as o4.unit.value (when roof_flat_o4) and o4.unit.value_pitched (when roof_pitched_o4). suite_interior_sqm is computed on 1,910 lots and suite_interior_pitched_sqm on 1,899, the same as the footprint rows.
- P:248 says per-form unit area "needs a record-shape change". That is wrong for o4, and wrong in kind for o3: only one stored row (unit_area_m2) is headline-based.

Change the plan to:
- In Design item 1: for o3, in a form's copy, remove the unit.* and row.unit_size parts whenever that form's size differs from the headline size. That is the flat form on the 328 A lots and 84 B lots. Keep them when the sizes tie.
- Add an RF assertion for it.
- Reword P:248: o4 is already per form; only o3 unit area is owed.

### reality-check#4 MED: the copied page response carries the shown form's by-law list, concepts and side picture into the other form's section
Evidence:
- P:159 builds the copy with "the same concepts and sides as :181".
- project.ts:902 "const roof = roofFor(o.id, o.roof);" builds each roof option's by-law list from the title arm's roof, and project.ts:896-904 puts it in response.bylaws. A copy built from the page response keeps the shown form's list and concepts.
- The flat section on a pitched-A lot (o3 328, o4 10) would carry the pitched by-law list and the pitched concept gallery. The side picture would also be the shown form's, since a side key exists for both forms of o3 and o4 in report-images.json.
- This contradicts the plan's own "not built" line at P:248 and P:249.
- bylaws: bylawRowsOf takes the roof as an argument, so a per-form list may be possible without a record change. I did not check whether input.bylaws holds both roof forms (UNVERIFIED).

Change the plan to:
- In Design item 4: in each copy, delete response.bylaws[id], response.concepts[id] and response.sides[id] for the option, so those parts drop by fe.41. Or build the by-law list with the form's roof.
- Add an RF case: the other form's section has no gallery, side picture or by-law list that belong to the shown form.

### reality-check#5 MED: footprint_fit_pitched_m2 equals footprint_fit_m2 on every lot where both are computed, so the toggle changes the "From above" footprint on none of 3,598 lots
Evidence:
- c3-rows.tsv (o3 + o4): lots with both computed 1,700 + 1,899. The two values agree within 0.001 on 3,599 of 3,599, split by headline: o3 flat 1,371 and o3 A 328; o4 flat 1,889 and o4 A 10. Example lot 337012: flat 249.2, pitched 249.2, footprint_max_m2 also 249.2.
- On the A lots the pitched size is larger (lot 337012: 706.6 against 747.7 m2), but the footprint is the same.
- The catalogue says the pitched footprint is a different, pitched floor area over wall storeys plus plate share (layer3-catalogue.json fitted_family.pitched.own.footprint_fit_m2). The data does not show it differing. I do not know whether this is a cap or a bug; it is UNVERIFIED and sits outside this card.
- What does differ per form on the sampled lots: height_fit, main wall height, wall_storeys (lot 205238: wall storeys 2 against 1) and the size.

Change the plan to:
- Add a note in Not built or Open choices: the footprint line of the two sections is identical on all lots in the dev run, so the toggle visibly changes heights, wall height and wall storeys, and the size on A lots only.
- Raise the footprint equality as a separate data question for the recompute lane.
- Do not rely on the footprint to show the toggle works in any test or picture check.

### reality-check#6 NIT: stored (footprint row) is the right witness, ties are well defined, and the not-shown size never exceeds the headline
Evidence:
- c3-rows.tsv, o3 and o4: where footprint_fit_m2 is computed, the form's other rows are also computed on 100 percent of lots. That covers storeys_fit, depth_fit, height_fit, main_wall_height_fit, wall_storeys_fit, rear_yard_fit and gfa_flat_m2. The count of holes is 0 for flat. The same holds for pitched, using the _pitched rows and gfa_pitched_m2. There are no lots with footprint computed and gfa_flat_m2 not computed.
- Pitched fitted is never computed with gfa_pitched_m2 not equal to A: footprint_fit_pitched_m2 is not_evaluated on all 84 + 2 B-headline lots. That agrees with P:147.
- Not-shown size at most the headline: on every lot gfa_max_m2 equals the larger of gfa_flat_m2 and gfa_pitched_m2 (1,909 o3, 1,910 o4, 0 exceptions).
- Ties: o3 flat-headline lots with gfa_pitched_m2 equal to gfa_flat_m2: 1,371 (and 1,372 counting the B>A lot). o4: 1,889 (1,895 by the loose count). On all of them the headline word is flat, so shown is flat and the pitched form is stored with an identical size. On the 328 + 10 A lots flat is strictly smaller; there are 0 ties with an A headline word.
- Others: o3 flat 1,497 headline lots, of which 126 have pitched not stored; the 125 not_evaluated ones also have gfa_pitched_m2 not_evaluated.
- Storeys (e): storeys_fit computed on 1,910 o3 lots and 1,910 o4; storeys_fit_pitched computed on 1,700 o3 and 1,899 o4, so it is filled on exactly the stored-pitched lots. o3 values are 2, 3, 4, with 1,700 of 1,700 flat equal pitched. o4 values 2, 3, 4 (2: 1,887 flat and 1,881 pitched; 3: 16 and 12; 4: 7 and 6).
- Pictures (f): report-images.json lists main keys for both forms of o3 and o4 (pick roof) and side keys for both forms, and storey_sets is [2,3,4]. Every storeys value in the data (2 to 4) is a declared set, and pictures.ts clampStoreys keeps others in range.
- The ids in ROOF_OPTIONS are all that can be read; the actual media rows are not checked (see end).

Change the plan to:
- Keep the footprint witness. Say in P:229 that the rows listed above were checked on the dev run at 0 holes.
- Add tie lots (headline flat, pitched stored, equal size) to RF-1 and RF-3.

### Sample lots (g): both forms stored, from c3-rows.tsv (flat / pitched)
| Lot (type) | Headline | Footprint m2 | Storeys | Wall storeys | Height m | Size m2 |
|---|---|---|---|---|---|---|
| 337012 (o3) | pitched A | 249.2 / 249.2 | 3 / 3 | 2 / 2 | 8.048 / 10 | 706.6 / 747.7 |
| 205238 (o3) | flat (tie) | 139.5 / 139.5 | 2 / 2 | 2 / 1 | 5.536 / 7.488 | 279.0 / 279.0 |
| 216666 (o3) | flat (tie) | 115.8 / 115.8 | 4 / 4 | 4 / 4 | 10.56 / 11 | 463.4 / 463.4 |
| 283723 (o4) | pitched A | 176.5 / 176.5 | 3 / 3 | 2 / 2 | 8.048 / 9.5 | 500.3 / 529.4 |
| 410720 (o4) | flat (tie) | 54.2 / 54.2 | 4 / 4 | 4 / 4 | 10.56 / 13 | 216.9 / 216.9 |

- Main wall height on lot 205238 is 5.236 against 4.988. On lot 283723 it is 5.236 against 7.
- Lot 337012 has unit area 224.298 (headline-based; see #3). Lot 283723 suite interior is 149.991 on both forms.
- Lot 12389 (o3) has footprints of 25.5 on both forms and gfa_max_m2 not_buildable. It is hidden by the floor rule and correctly gets no member.
- The values are plausible: heights run from 5.5 to 13 m and sizes from 217 to 748 m2. The one oddity is the identical footprints (#5).

reality-check: 6 findings

UNVERIFIED:
- No database read, so I did not check which media_assets rows exist for each form and storeys set. Only the key and set declarations were read.
- I did not open the fixtures under src/tests/fixtures/report-page/ or src/tests/fixtures/report-lots/. All counts come from c3-rows.tsv, a dev recompute, not production.
- Whether input.bylaws holds both roof forms (#4) is not checked.
- Why footprint_fit_pitched_m2 always equals footprint_fit_m2 (#5) is not known.
- I did not run tests or the projection code. Behaviour is read from code and from stored rows.
- P:89-93 "link expired", "request fails" and "row absent" were read as stated. I did not test them.