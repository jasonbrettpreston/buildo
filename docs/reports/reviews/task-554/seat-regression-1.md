Seat: regression
Head: 55251c0afa2d13fd98c2cf90386e79e58d90f814

Plan: task-554 at 55251c0afa2d13fd98c2cf90386e79e58d90f814

### regression#1 MED: Step 3.11 writes a stored row's reason into `lineage.options[o7].reason`. That field is documented as producer-decided reasons only.
- **Where the intent is written:** src/lib/report-projection/project.ts:81-82 says `reason` is set only for the closed reasons this producer itself decides (`not_in_engine_population`, `lot_size_implausible`), and that "a stored row's own reason stays in `fields`".
- **Where the intent is tested:** admin-report-preview-live.logic.test.ts:591-594 is titled "a lot with rows is never labelled by the producer ... its own reason stays in fields". It asserts `reason` is null for every option, but only against a `detached_house` row, so it will not go red.
- **History:** MB-94(c) (commit 40cbd77b1) and task-74 (5f90d6a1c) added those two producer words.
- **What the plan does:** it sets `options[o7].reason = 'back_below_min_depth'` or `'no_back_room'` from the height row.
- **What the plan keeps:** the shown rule, the reason_text path and the status text all keep working.
- **What would be lost:** the documented "producer vs stored" split in the lineage, and the true meaning of that admin-visible field. Nothing in the plan updates the comment or the test, so the drift would be silent.
- **Smallest change, either of two:**
  1. Keep `options[o7].reason` null. In the reason_text reader (project.ts:665-672), when the option is not_evaluated and the size row is computed, take the reason from the `<o>.side.height` row. The shown_as arm stays as planned.
  2. Keep the plan, but amend the comment at project.ts:81-82 and the lineage type. Add a dated re-pin note and a lock that a stored reason reaches `options.reason` only through this arm.
- **Verified OK:**
  - customer-report-read (c) and (d) (:871-887) are not contradicted. The new arm reads the height row only, and a comma-joined size-row reason still maps to no status text.
  - No existing test plants a not_applicable height row beside a computed size. The test files that name these reasons are the engine tests plus the generated decl and catalogue-fields data.
  - The existing guards survive if the arm is applied only when `shownAs` is still 'shown'. The code order is: `hidden` (no row); `gated` (needs !gated); headline; `implausible`; then the new arm. The gated, hidden and implausible results are then unchanged. If the arm runs before the implausible line, the reason expression at :626 still returns `LOT_SIZE_IMPLAUSIBLE` first, so the result is the same either way.

### regression#2 MED: Removing the six B17 owed entries drops the only table-visible record of two gaps that stay real after this card. They are the drawing producer and the side-picture source.
- **What the entries covered:** their `why` text says "From above and From the side: the lot views", which includes the drawing and the side picture.
- **Intent:** RR-1018, "find an existing card and add". The plan does this by adding notes 9.1 to 9.3 to cards task-276, task-126 and task-288.
- **What task-525 shows:** the five VIEW-S owed entries on o1 to o5 were closed only when C7 built the picture producer. See the comments at report-page.logic.test.ts:~207 and the gallery lock at report-gallery.logic.test.ts:~187-191 ("owed VIEW-S toEqual []").
- **What this plan does instead:** it places `view.picture` and `lotview.above` parts that cannot draw, because `sideKeyOf` has no key for these options (pictures.ts:71-73) and lot-view.ts:5 is "NOT WIRED". It then removes the owed entries.
- **What stays visible:** the 35 pending parts tagged task-276 are the same gap-table rows. report-schema.mjs gapTable groups pending parts and owed entries the same way, and TG3 `tagRows` (report-page.logic :178-181) counts both. So that protection is kept.
- **What is lost:** the drawing and side-picture gaps will have no row in the generated gap table or in TG4. They will exist only in card notes.
- **One difference between TG3 and TG4:** TG4 counts owed entries only, so pending parts never show in its map. That is by design, and TA11 locks them.
- **Smallest change, either of two:**
  1. Keep one owed entry per section for the side picture (brief VIEW-S, tag task-126) and one for the drawing (B17, tag task-288) on the six sections. Re-pin TG4 to match, and have the gallery lock expect VIEW-S owed on exactly those six.
  2. Or state in plan section 6 that this narrows task-525's closure on purpose. Make the re-pinned gallery lock require that every section with `view.picture` but no side key in report-images.json carries a task-126 tag.

### regression#3 MED: Making the o7 storeys fact non-null changes which main picture and concept gallery o7 chooses on every real lot with a computed Back. The plan does not say so.
- **How it works today:** `pictureFactsOf` reads the `<o>.side.storeys` binding. It is null today because o7 has no such binding.
- **What the new binding does:** `chooseFrames` (pictures.ts:195-205) and `chooseConcepts` (:177) use `clampStoreys(f.storeys)` for o7's fixed key `o7/renovation_addition/back`, so o7's chosen picture and concepts can now vary with the Back's storeys.
- **Intent:** task-138 (7adbb28c2) chose a fixed key for o7. The null storeys came from there being no storeys part on o7, not from a ruling that o7's pictures must ignore storeys.
- **Why this matters:** the Back's storeys describe only the Back. They are not the whole house's storeys, which is what o1 and o2 use for the same selector. Whether any o7 media row carries a `storeys` rule is unverified.
- **Smallest change:** add a sentence to 3.9 or 5 row 11 that this is intended (AC7) and that the landing sample and gallery are unaffected. They are, because the sample sends no `sides` or `concepts`. Also grep the media rule rows for `o7/renovation_addition/back` before launch.

### regression#4 LOW: Pin 11 (report-pictures.logic.test.ts :76 and :83) should not move o7 out of the null list.
- **Why o7 is null there today:** `allRows` (:21) plants no renovation rows, so o7 is hidden under task-138. The list assertion at :76 is `for o of [o3..o8] storeys null`. It is not stale.
- **What changes:** nothing in `allRows` changes, so :76 stays green as is.
- **What the plan risks:** "re-pinned: o7 reads the fitted storeys" read literally would delete o7 from the null list. That loses the guard that a hidden or no-row o7 gives null.
- **Smallest change:** keep o7 in the :76 null list and in :83's `[null, null]`. Add a new case with renovation rows planted, asserting o7 reads the fitted storeys. Add twins for a not_applicable height row (o7 not_evaluated gives null) and for an o7 that is not shown.

### regression#5 LOW: T2 (report-page.logic :2015-2033) is "from the run", which can launder a wrong order.
- **What T2 protects:** an exact role list per section. `want` is `ROLES` for the five and `[...ROLES, 'nbr.answer']` for o7.
- **What the plan changes:** after the plan, o7's face and sheet carry seven bound pairs plus a sub part, while the five carry face pairs only. T2's single `ROLES` constant must split into one list for o7 and one for the five.
- **Risk:** a list taken from the run cannot detect an unpaired label, a mis-ordered sub, or the sub placed before its value. Renderers pair the k-th label with the k-th value, ReportPage.tsx:~58-66 and ReportBinding.tsx:~128-144.
- **Smallest change:** write the o7 and five lists by hand from 3.2 and 3.3. Order matters: label then value adjacent, `size.row.sub` after the B9.17 value, all seven pairs after B9.1 and before `size.panel.ver`. Keep the planted twin that moves the sub.

### regression#6 LOW: Inverted T6 is checked by tag, so a re-tag would pass.
- **What T6 protects today:** `viewProblems` filters `e.task === 'task-554'`. The plan's twin is "a planted B17 owed entry on o7 is red".
- **The gap:** a B17 owed entry on o7 re-tagged task-126 or task-288 would stay green under a tag-only check. PINNED_OWNERS and TG4 would catch it only by count or owner, and both would also catch it.
- **Smallest change:** invert T6 to "no owed entry with brief B17 on any of the six sections, and each of the six holds `lotview.above`, `above.label`, `side.label` and `view.picture`". That is a lock on the new state, not just the removal of the old one. TA1 mostly covers this, so make T6 reference it rather than duplicate it.

### regression#7 LOW: B9.21 gets a second meaning.
- **Current meaning:** on o1, o2 and o3, B9.21 is the sheet-only "Buildable width" row. It has the `width_o2` flag, task-522 comment at report-page.logic.test.ts:~65, and the `row.buildable_width` text.
- **What the plan does:** it reuses B9.21 on o7 for the Back width, `reno_back_width_m`.
- **Why the plan's choice is explainable:** on the face, Option 1's Width is B17 (`above.row.label=above.width`), with no sheet counterpart. B9.17 is Depth, B9.11 Footprint, B9.15 Rear, B9.2 Storeys, B9.3 Height and B9.18 Main wall on o1 to o3. The plan's other brief ids match those meanings.
- **Risk:** one brief id on two options means two quantities. A reader keyed by brief, such as the sample fills (keyed role#brief per section) or Spec 126 notes, would mix them.
- **Smallest change:** say in the Spec 126 dated note that B9.21 on o7 is the Back width and not the buildable width, or use a new sub-id.

### regression#8 LOW: The planned report-gallery re-pin loosens task-525's "no side part without a source" and the plan does not replace it.
- **What task-525 locked (report-gallery.logic :187-191):** `view.picture` only on o1 to o5, under VIEW-S, with `when side_<o>` and `side: true`. Flags `side_o1` to `side_o5` only. core.ts:1024-1025 enforces that `view.*` sits only in an option section under VIEW-S. core.ts:802-808 drops the part when `response.sides` has no valid picture for it, which is fe.41.
- **What is lost:** on the six new sections the part can never draw, because `sideKeyOf` returns null. The lock "eleven sections" only counts them.
- **Smallest change:** in the re-pinned lock name the six as the set whose key is owed (task-126), and make any twelfth section holding `view.picture` red. The planted twin should be `view.picture` on o8, as in section 6.
- **Verified OK:** the buildPage own-flag logic needs no edit, because `side_<o>` is set only for declared flags.

### regression#9 NIT: Locks in section 5 whose protection I confirmed is kept.
- **PINNED_OWNERS and the TG3 owner rule (:217, :223-228):** it protects "a tag names only open cards" (RR-1018). task-554 leaves because its last tags go. Owners after the change are task-135, task-262, task-276, task-277 and task-556, all open. The title text "pinned 8" is already stale and should be updated in the same comment.
- **Owed map and length (TG4 :325/:328):** the plan's map {o1:2,o2:1,o3:8,o4:2,o5:4,o6:1,o7:2,o8:5,o9:1,o10:1} is consistent with `owedBySection` omitting zero keys and with task-138's own "27 -> 33" note (six B17 entries). The 27 follows.
- **NO TASK 22:** pending parts are tagged task-276, so none is a NO TASK gap.
- **report-schema :330 and :332:** gapTable groups by [section, brief, role, task, why]. The 35 pending parts have seven distinct briefs per section, so they stay 35 rows. Expected 153 gaps, 131 with a task and 202 rows follows: 173 + 35 - 6 = 202.
- **customer-report-read RENO_FLAGS (:174) and maps (:225, :243):** adding `est_o7:false` only on o7 is consistent. `est_o7` is true on every computed Addition, as the plan says, because renovation.js:112-114 flags every numeric row.
- **report-record (:141):** the 31 to 38 pin and the seven names have a record-flags read path. `recordStoredRows` (read-stored.ts:270) keeps `flags`, so `est_o7` works on stored records too.
- **admin B1 (a) floor and (a2) list:** (a2) at :217-220 will gain seven o7 pairs. That is the "from the run" list the plan names in pin 10. Its title ("exactly the six") and comment must also be re-pinned. (e1)-(e3) are unaffected.
- **Status texts:** no test or script pins the `status_text` key list as a closed set.
  - The only machine readers are report-checks.mjs:58 and :82 (a not_evaluated reason needs a text, so three added keys are safe) and core.ts:75.
  - report-lot-size-rule reads three keys by name only.
  - The comma-joined case in customer-report-read (d) still yields no sentence.
- **Prefix matching of briefs:** `ofBrief` (ReportPage.tsx:~46; the phone mirror is ReportBinding.tsx:~125) is `vb === b || vb.startsWith(b + '.')`.
  - B9.17.1 joins to B9.17 only.
  - 'B9.17.1' does not start with 'B9.1.', and 'B9.2' does not capture B9.21.
  - I found no other prefix matcher in src/, mobile/ or scripts/.
  - BRIEF_IDS already holds B9.2, B9.3, B9.11, B9.15, B9.17 and B9.18 as options of o1 to o3. B9.21 and B9.14.1 are in the second list. B9.17.1 is new, so pin 1 is right.

### regression#10 NIT: Section 3.7 "no edit" claims checked.
- **core.ts:** `view.*` parts are allowed only in an option section under VIEW-S (:1024). `drawings` and `sides` keys must be option ids (:666, :686). Nothing is closed to the six sections. Holds.
- **pictures.ts:** storeys is read from the binding `<o>.side.storeys` in project.ts (the `storeysOf` function near the end, and `pictureFactsOf`). pictures.ts itself needs no edit. Holds, apart from the behavioural change in #3.
- **Renderers:** ReportPage.tsx:268 and ReportBinding.tsx:573 already pass `size.row.sub` for every option, generically. Holds.
- **report-page-capture.ts:** the sample filter and the `PAGE_STATES` `renovation` entry are generic. The capture throws "parts left pending" or "illustrative keys name no part" if the 14 + 35 fills are wrong, which the plan already expects.
- **Landing sample and animation:** sampleScene.ts reads only the summary section by option id (`sceneOptionsOf`, :31-45; `sceneCoverOf`, :49+). Nothing reads o7 or the five by position or count. The lock at web-landing.logic.test.ts:403-411 only forbids pending, "not yet" and the dash anywhere. "(estimated)" passes. No change needed there.
- **tracked.ts:152-177:** a favourite o7 with no Back now gets name only instead of "0 sq ft". This is an improvement and needs no re-pin.

## Unverified
- Whether any o7 media row carries a `storeys` rule in the picture library (matters for #3).
- Whether the golden-25 harness lot with a house entry yields a Back, so whether any harness-based admin test now sees o7 as not_evaluated. This is not a pin-table item and would show only in the run.
- Which side-labels config rows exist for o7. `sideKeyOf` returns null, so I read none.
- The ordering claim "arm after implausible" is not stated precisely in the plan. I showed it is benign either way, because the reason expression is evaluated in order.
- I did not run anything, as instructed. The mock lines and RR texts are quoted from the plan and the grounder pack as given.
