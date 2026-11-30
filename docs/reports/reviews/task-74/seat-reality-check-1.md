# Seat: reality-check: task-74 plan (PLAN-74-v1)
Saved by: the orchestrator, from the seat's hand-back message, verbatim. The seat ran as a read-only agent and wrote no file in the repo; no word of the findings below is the orchestrator's.

Overall: the page projection change is sound for the report page on web and phone. Read paths I checked: `readStoredRecord`, the on-demand compute, the Tracked Lots list. Several customer-visible numbers still sit outside it, and two claims are untrue or unproven. No tests were run. I read code only.

### reality-check#1 HIGH: the lookup API still sends the lot area as a number for an out-of-window lot, and the plan says nothing changes there
Evidence:
- src/lib/parcels/consumer-lookup.ts:37 `'lot_size_sqm', 'lot_size_sqft',` is in CONSUMER_HEADLINE_COLS.
- The withheld list (:50-57) does not include them.
- src/lib/parcels/consumer-lookup.ts:163 `costMenu: { menu: null, scalars: null }`.
- The fast-read payload `parcel.areas` therefore carries the raw `lot_size_sqm` and `lot_size_sqft` for every lot.
- The map lots are already filtered (consumer-lookup.ts:237 `area: plausibleSize(l.lot_size_sqm) ? ... : null`).
- The plan's section 3 says "Handlers, routes ... do not change". Plan section 2 only checks the map.
Why it matters: the plan hides the number in the page view, not in the server response. The ruling's "no number" holds only if no customer surface draws `parcel.areas`. My grep found only the admin tool `src/components/admin/ParcelCostTool.tsx:296` drawing it. I found no web or phone use, but an installed app version could. The numbers are in the response body for every caller.
Smallest plan change: either add a test that no customer component reads `parcel.areas.lot_size_*`, or add a one-line withhold of those two keys when out of window, in consumer-lookup.ts. Name the choice in the plan. L2 and L3 also assert the page response, not the API body.

### reality-check#2 MED: the loading screen shows the area number, and plan question 3 recommends leaving it
Evidence:
- src/lib/parcels/what-we-checked.ts:120 `out.push({ key: 'area', value: fmtArea(area) });`.
- It reads `lot.lot_size_sqm` at :119 with no window test.
- It is sent on the fast read (lookup-flow.ts, `whatWeChecked: fastChecked?.checked`).
Why it matters: it is the same customer, the same lot, seconds before the report. The search card already shows "Not available" for the same lot (RR-0444 2c, MORNING-DECISIONS.md:2291). The ruling says "no number". Option A leaves one customer-visible number for exactly the lots the card exists to protect, and the plan's own "Nothing else changes" summary hides this.
Smallest plan change: make 3 B the default. Reuse `LOT_SIZE_PLAUSIBLE_M2` in what-we-checked.ts. It is an hour of work, and it lets the "no number for a customer" claim be made without a caveat. If the operator keeps A, state it as a known exception in the task note.

### reality-check#3 HIGH: the billing statement in the plan (section 10) is unsupported, and the code contradicts it
Evidence:
- src/app/api/parcels/lookup/route.ts:125 `if (access === 'parcel_tool' && body.parcel && parcelRef !== null && !hasEvaluatedOption(body.parcel)) meter = 'not_evaluated';`
- consumer-lookup.ts:66-70 `hasEvaluatedOption` reads `parcel.costMenu.menu`.
- consumer-lookup.ts:163 sets `costMenu.menu` to `null` for every lot.
- route.ts:119-120 `a hit with no evaluated option is served and NOT counted (meter not_evaluated)`. This is a ruling, "1 b 2 a", 2026-11-12.
- consumer-lookup.ts:60-62 says "Today the legacy menu is withheld ... so no lookup counts".
Fact: the meter looks at the legacy cost menu, not the page. As built today, opening any report, in or out of window, goes to `not_evaluated` and is not counted. The branch at :128-133 (`openReport`) is not reached while the menu is null. So the plan's parenthesis "true today for not_in_engine_population lots" is wrong in its reason. Metering does not depend on the page's not-evaluated state.
Why it matters: this is the operator's call, but the plan states a billing fact from the wrong path. Once a later card (MB-94) puts scenario lines into the menu, the meter would count an out-of-window lot only if the menu carries a number for it. The new rule does not touch that.
Smallest plan change: replace the unverified line with this evidence. Add one operator question: "should an out-of-window lot count against reports once the meter reads engine lines? 1 b 2 a suggests no". No code change.

### reality-check#4 MED: L7 may not exercise the phone path a customer actually gets
Evidence:
- The plan's L7 uses `buildPage` then `pageViewOf` (web and mobile targets).
- The lookup flow (lookup-flow.ts, the `mobilePageView(pageResponse)` call) uses `src/lib/parcels/report-page.ts:69 export function mobilePageView(response: Json)`.
- Plan premise "pageViewOf(buildPage(response), {target:'mobile'})" is cited from lookup/types.ts:152.
Why it matters: the plan's UNVERIFIED line admits it has not checked that the mobile target renders the panel reason. If `mobilePageView` filters keys differently, L7 passes while the phone shows nothing.
Smallest plan change: add a test through `mobilePageView(projectStoredPage(...).response)` for an out-of-window lot. It should assert that the phone body has the sentence and no `lot.size` or `sheet.record` values. If the report is meant to draw all options as "Not yet evaluated" (RR-0578), assert that on the phone tree too.

### reality-check#5 MED: Tracked Lots is covered only by accident, and there is no test
Evidence:
- src/lib/parcels/tracked.ts:119 `if (lineage.options[o.id]?.shown_as !== SHOWN) continue;`
- tracked.ts:145 `pageForVerdict(stored) === null`.
Why it matters: once the projection forces `shown_as: not_evaluated`, `pickRowOption` returns no size, which is the right behaviour. The plan lists "web, phone, Tracked Lots" in its card sentence (section 1) but no L-test covers the list. A later change to `pickRowOption` could re-leak. I found no alert or push code that carries a lot area. I grepped src and only tracked.ts and the admin funnel mention tracking.
Smallest plan change: add L9: `pickRowOption` on the lineage from an out-of-window lot returns `maxBuild: null`.

### reality-check#6 MED: an owner-entered size is judged against the city size, and the two windows differ
Evidence:
- project.ts:287 `const lotSize = num(lot.columns[LOT_SIZE_COLUMN]);` reads the city size.
- read-stored.ts:45-49 reads the owner entry only as `input_stamp`.
- logic_variables.json:10698 and :10708 `user_lot_size_*_sqm` defaults are 46.45 and 4645.15, not 50 and 5000.
Why it matters: the plan defers this ("left for the card that turns the switch on") and says the entry is switched off. Once it is on, an owner who corrects a 22,820 m2 city size to 600 m2 would still see "Not yet evaluated". An owner who enters 48 m2 passes entry, then is blocked by the report rule. The plan does not yet say which size the ruling means. The ruling says "recorded size".
Smallest plan change: add a line to section 8 or the task note saying that the rule reads `parcels.lot_size_sqm` only, so the owner-entry card must decide it. Add an `it.todo` or a pinned test so the later card cannot miss it. Do not widen this plan.

### reality-check#7 LOW: question 1 and question 5 are already answered by the ruling text
Evidence:
- decision-37 Context: "Lots under 50 m2 or over 5,000 m2 show the "Not yet evaluated" state with one closed reason and no number".
- SITTING.md:41 `(a) ... in the customer projection`.
- The only other ONE-13 text is MORNING-DECISIONS.md:738, "ONE-13 a", with no question text.
Why it matters:
- Q1 ("which reason wins for no-rows or gated"): "one closed reason" for every such lot makes A (the size reason always) the direct reading. B would give an out-of-window lot a different reason when it has no rows, which the ruling does not allow. Present Q1 as a reading to confirm, not an open choice.
- Q5 B (a Layer 3 database gate) contradicts "the customer projection" in the chosen option (a). Drop it as an option.
- Q2 is not ruled. RR-0578 says the unevaluated parts read "Not yet evaluated". Option B, the bare words, matches that ruling and the existing not_in_engine_population registry line (PR:26 `"not_evaluated:not_in_engine_population": "Not yet evaluated"`). Option A adds a digit-free but unruled explanation. If the sentence is new customer text, say it needs his approval. I did not find a registry rule that forbids it.
- Q3 is partly answered by "no number".
- Q4 is housekeeping.

### reality-check#8 LOW: bounds, null and strata, as read
- Inclusive/exclusive: the ruling says "under 50 or over 5,000", so 50 and 5000 are inside. The planned `<` and `>` agree (project.ts:304). The search card uses the same inclusive test (consumer-lookup.ts:228). L4 pins this.
- Null size: the plan keeps today's behaviour for null (shown, with numbers). The ruling is silent on null. Say this out loud in the task note, since "a lot with no recorded size" is the likelier real case for strata and multi-part lots. I found no strata-specific handling in the projection; it reads one `lot_size_sqm`.
- The ruling file itself is thin: decision-37 holds the rule only in its Context line, plus a pile of unrelated 2026-11-18 entries. The link from ONE-13 to SITTING Q3 option (a) rests on that Context line. I found no question text for ONE-13 in the files I read.

### reality-check#9 NIT: stored records and cache
Not a finding against the plan. The plan's claim holds: `readStoredRecord` (read-stored.ts:166-180) re-projects from stored rows at every read, so existing records need no restamp. Share links and emails: I found no code path that renders the report outside the projection, other than the items above.

## UNVERIFIED
- Whether any installed phone build or web component draws `parcel.areas.lot_size_*`. My grep found only the admin tool.
- The mobile path for a not-evaluated option (`mobilePageView`). I did not read it.
- Whether the landing sample and "share links or cached pages" exist. I found nothing for share links. The landing sample is a golden fixture, not live data.
- Whether `openReport` counts a lot once the cost menu carries numbers (MB-94). I read only the route's gating.
- The golden restamp, the registry text rules for a new reason sentence, and the "one closed reason" meaning for gated lots. I did not read them.
- Strata and multi-part lot handling beyond the single `lot_size_sqm` column.
