Seat: reality-check
Head: 55251c0afa2d13fd98c2cf90386e79e58d90f814
Plan: task-554 at 55251c0afa2d13fd98c2cf90386e79e58d90f814

### reality-check#1 HIGH: The 35 waiting rows are meaningless on Gut job and both basement options, and the mock says the five carry no figures.
- The plan, 3.4, gives o9 to o13 the same seven rows: Addition, Width, Rear, Footprint, Storeys, Height, Main wall height. Each reads "Not yet evaluated" with `task: task-276`.
- Mock v26, report-phone-v26.html:5937-5938 and RR-1224/1225, says the five "carry none (no invented figures)". `RENO_NEW` at :5940 has `'option-r5': null, 'option-r6': null`, so the basements have no above-ground new piece at all.
- A basement finish, an underpinning and a Gut job have no Addition, no Rear and no Main wall height of a Back. The engine has no such row for them, and none is planned. Per option, renovation.js computes only:
  - RE: envelope_gfa, existing_gfa, gain.
  - RI: unit counts and suite_max_interior.
  - RB, RF and UB: one area each.
- The `task-276` tag promises a figure that will never exist for those rows. The row set is invented by the planner, not by a ruling.
- What a phone user sees per option:
  - Two headings, "From above" and "From the side".
  - Seven label lines, each with "Not yet evaluated" beside it: 4 rows above, 3 rows below.
  - That is 9 lines, 14 text cells. No picture or drawing draws, because lotView returns [] with no drawing and no producer sends one.
  - The 35 rows are every option's figures, all pending.
- Rulings that touch it: RR-1198 (one phrase), fe.39 and fe.06 (show the phrase, not 0), design-for-launch-scope, and RR-1225 ("standard, all options are the same"). They cover the views, not an invented seven-row set.
- Smallest change, for the grounder to rule:
  - Give o9 the seven rows. Its Back figures exist, and Back and up does have a Back part.
  - Give o10 (Expand) only rows that mean something, or none.
  - For o11 to o13, carry the two headings with a single waiting line, or carry the views with no rows until task-276 names the real set. Do not carry seven rows.
  - Rewrite AC8 and the 35 count accordingly.

### reality-check#2 MED: The "0 sq ft" defect the plan fixes for o7 is left in place for o9 and o10, and the plan says "o9 is unchanged".
- Same type renovation_addition. up_fit = max(0, addition - back) (renovation.js:110).
- Engine tests expect rows with Back 0 and up_fit 0:
  - increment6c-best-fit.logic.test.ts:255 (N6-31).
  - :256 (N6-20).
  - :258 (N6-19).
- On those rows addition_gfa is therefore 0.
- o9's size row (reno_addition_gfa_m2) is computed 0, so project.ts:618 shows o9 at "0 sq ft".
- o10 (reno_expand_gain_m2 = gRoom, computed 0 when the house fills the envelope) also shows "0 sq ft".
- This is the same class as the defect AC16 fixes, and it breaks the fe.39 "never 0" rule.
- It is outside the RR-1025 words, which speak of Back only.
- Smallest change: record it as an owed row or decision for the grounder, or extend the rule to a computed 0 on o9 and o10. Otherwise AC16's "o9 is unchanged" locks the defect in with a twin.

### reality-check#3 MED: "(estimated)" sits on Addition only. Rear, the figure that truly depends on the assumed existing depth, carries no mark.
- The existing depth is never entered. It is always fp / env_wall_width_m (renovation.js:96). Spec 78 and task-191 Q2 (RR-1022) say the assumption is shown by a flag.
- Rear is lotDepth - front - exD - dfit (:100), so it moves directly with the assumed existing depth.
- Addition is back/nb/wall and uses only the assumed width, not the existing depth.
- The engine sets the flag on every computed value of five rows (:112-114). So "(estimated)" shows on every real Addition. It is constant and tells the user nothing new.
- Footprint is back/nb, and the assumption does not touch it. The flag there is superfluous.
- The flag is not set on Width (task-191 §6.3 says "a, b, d, f and g only"). That is consistent with the plan.
- Smallest change: also mark Rear. 3.6 already notes B9.15.1 would extend it with no renderer edit. Say in the description that "(estimated)" is permanent on a shown Back, not conditional ("when the stored depth was assumed" reads as occasional).

### reality-check#4 MED: Meaning of the face figures. Each is the Back's, or the lot's buildable width, not the house's. The labels do not say so.
- Width = env_wall_width_m, the buildable detached-house wall width, with the existing house "taken as wide as this wall" (layer3-catalogue.json:196, :403). It is not the Back's own width, and not the house's.
- Storeys = reno_back_storeys (catalogue :347). It is not the entered storeys.
  - In zone R it is min(Smax, ceil(entered)): 1 gives 1, 1.5 gives 2, 2 gives 2, 3 gives min(Smax,3). The ceil is at renovation.js:167.
  - In any other zone it is Smax, even on a bungalow.
  - Fixture N6-13 gives gfa 72.396 over footprint 18.099, so 4 storeys. Height is 10.56 m.
- Height and Main wall height are the Back's fitted height and wall for that storey count.
- Footprint is the per-storey Back footprint = back_gfa / storeys. The size tile and the B9.1 row show GFA, which is footprint x storeys.
- Invariants, from the code:
  - footprint = depth x width. Exact up to 4-decimal rounding (:98-99).
  - gfa = footprint x storeys. Exact, since footprint_fit = back/nb.
  - lotDepth = front + exDepth + depth + rear. Exact (:100). The user cannot check it, because front and the existing depth are not drawn on o7.
  - rear >= 0, by the beyond-lot refusal (:99-101).
  - Back depth >= plate_min_dimension_m, else the Back is 0 (:68-72).
  - The engine does not guarantee that the rear equals the required yard when a limit clips the Back. Rear is then larger than required. That is honest, but nothing says "clipped".
- Smallest change: have the o7 labels or the sheet row notes say "Back" for Storeys, Height and Main wall height, as the mock does. Do not reuse Option 1's labels as if they were the house's. Add a Back qualifier to the face labels, or record that this is a deliberate reading.

### reality-check#5 MED: The landing sample's o7 fills contradict each other and the engine.
- The sample size tile (web_landing.sample.json:242-243) is 540 sq ft (50 m²).
- The planned fills, from v26 RENO_FIG :5941, are footprint 281 sq ft (26 m²) with storeys 2. The gfa invariant gives 562 sq ft (52 m²), not 540 (50 m²).
- Height 8.2 m for 2 storeys is off by the engine's own arithmetic. From the fixtures, N6-13 gives 4 storeys at 10.56 m and H-A0097-1 gives 3 storeys at 8.048 m. That is a 2.512 m step, so 2 storeys is about 5.5 m. 8.2 m is the engine's 3-storey value. I derived this from two fixtures and did not read the setting values.
- The five's fills are invented numbers. A basement finish with "Addition 4.5 m" and "Rear 13.5 m" illustrates something that cannot exist. This links to reality-check#1.
- Smallest change:
  - Choose a footprint that gives 540 sq ft at 2 storeys: about 25.1 m² (270 sq ft).
  - Take height and main wall from the 2-storey engine value.
  - Fill the five with the same internally consistent set, or only the rows that exist for them.

### reality-check#6 MED: "No Back fits" fires by reading the Height row. That is sound, but two outcomes fall outside the plan, and "no_back_room" reads as pending when the engine did evaluate.
- Height is the right signal, and it is the only place the below-minimum versus no-room reason lives.
  - The catalogue guard is "reno_back_gfa_m2 = 0 m2". Both height and main wall use it and give not_applicable no_back_room or back_below_min_depth (catalogue :406-407; renovation.js:102-107).
  - The two not_applicable reasons are only those two (building-types.json:390-392). Single words, never comma-joined.
  - The comma-joined form is only needs_user_input:<field,field>. That occurs only in refused(), where every row is not_evaluated and the size row is not computed, so the new arm never sees it.
  - I found no existing_depth_beyond_lot,fit_inputs_missing form in the code. The size and Height rows never carry that list.
- With no Back (L-A0175 style, test :250), the engine writes:
  - Size 0, computed.
  - Depth 0, computed.
  - Footprint 0, computed.
  - Width computed (5.81).
  - Rear computed (16.69).
  - Height and Main wall not_applicable.
  - Storeys computed.
  - Under the plan's rule none of these is sent, because the option is not shown (project.ts:654 and :714 gate on shownPermitted).
- Height computed but Back 0 cannot occur.
- Back above 0 with Height not computed can occur, and the plan draws it as a dash beside a positive size tile:
  - N6-40-height: Back 72.396, Height not_evaluated fitted_height_above_max (test :269).
  - H-A0097-1 and E5: Back 175, Main wall not_evaluated condition_unknown:flat_or_shallow_roof (:253).
  - The user sees a positive Back with "—" and gets no reason. The engine says "refused and counted, never clipped".
  - RR-1198 says one phrase for dashes, but the plan sends the dash. The existing Option 1 path may do the same. I did not check it.
- N6-04-pool is the case where the fit input is missing but Back is 0: size 0 computed, Height not_applicable no_back_room (test :260). It reads "Not yet evaluated" under the plan. That is acceptable.
- The inputs-missing words that really reach the size row are missing_input:env_wall_width_m and the house_row_ words (test :283, :343). Neither has a status text, so See details is empty. The plan's added "not_evaluated:fit_inputs_missing" covers only the zero-width case (N6-41-zero-width).
- 3.11's cross-reference "(see OPEN 1)" is dangling, since the v3 plan has no OPEN 1.
- The text for no_back_room as "Not yet evaluated" is loose. The engine evaluated it and the answer is "no room", for example E2 where the house fills the envelope.
- Smallest change:
  - Fix the stale cross-reference.
  - Either add "No Back fits" for no_back_room as a one-key option, or record the choice.
  - Add a status text for missing_input:env_wall_width_m.
  - State what a Back with a refused Height shows.

### reality-check#7 LOW: The sheet rows have no stated rule, and the plan's face rules are incomplete.
- 3.2 gives rules only for Addition (len_ft_m_paren), Footprint (area_sqft_m2_dot) and Storeys (int). Width, Rear, Height and Main wall have none stated. 3.3 gives no rule for any of the seven sheet rows.
- In the existing sample the same figure takes a different rule on face and sheet:
  - Face: "1,355 sq ft · 126 m²".
  - Sheet: "1,355 sq ft (126 m²)".
- The stored units are m, m2 and storeys. The catalogue rows say so, and the rules exist (74 len_ft_m_paren, 9 area_sqft_m2_dot, 17 area_sqft_m2_paren, 34 int in report-page.json).
- Smallest change: list the rule per row for the face and the sheet. Footprint on the sheet should be area_sqft_m2_paren.

### reality-check#8 LOW: The cost side is covered, by the plan's design, but the plan does not say so.
- With Back 0 the cost line is refused, not_evaluated area_not_priceable (parcel-cost.js:531). SCENARIO_COST_LINES (:416) prices Back at its capped size, "0 where no Back fits".
- The cost tile does not read o7 as "0" or "$0". After the plan's rule the option is not shown, so no cost value is sent (project.ts:714).
- Say in 3.11 that the cost tile and cost sheet follow that same path. Add a test.

## Unverified
- No local database. psql refused the connection on localhost:5432, so item 7 used the golden-25 expected rows (increment6c-best-fit.logic.test.ts:250-263) only.
- Corner lots: renovation.js and building-types.json carry no corner-specific handling. I did not trace the detached_house envelope for a corner lot.
- I did not read the setting values behind the engine's height step, so the 2-storey height of about 5.5 m is derived from two fixtures.
- Whether the engine's "clipped" Back is reported anywhere on the page was not checked.
- How Option 1 renders a not-computed figure ("—" or "Not yet evaluated") was not checked.
- I did not read the mock beyond :5930-5945.
- Whether the report's cost tile shows a pending phrase for a not-shown option was not checked in the tile bindings.
