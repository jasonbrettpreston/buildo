
### regression#1 HIGH: Once any kind 'blueprint' row exists, the admin media list throws for every row, and the plan never names this path.
Evidence:
- `src/lib/media/list.ts:85` runs `pathFor(r.kind, ...)` over every row from the `SELECT ... FROM media_assets` at :79, which has no kind filter.
- `src/lib/media/contract.ts:122-125` throws "invalid kind" when `CONTRACT.kinds[kind]` is missing. `scripts/surfaces/_schema/media-contract.json:13-25` declares only `report_image` and `ad_creative`.
- `MediaKind = 'report_image' | 'ad_creative'` is at `contract.ts:15` and is also used at `list.ts:21` and `:65`.
- One blueprint row therefore breaks `listMedia()`, GET /api/admin/media and the admin page for all rows. The throw sits outside the try/catch at :86-92, so there is no per-row null fallback.
- Migration 300 (header) says the path is `<kind>/<asset_id>.<ext>`, so a blueprint object would also need a path template. The plan's "Not in scope" cuts `route.ts` and `list.ts` without recording this consequence.
- The task-502 Description calls the kind "derived", which is true. But the plan's "Kept green: media-contract (no contract change)" means no code path can write or list the new kind safely.
Fix:
- State in the plan that kind 'blueprint' rows are not created by any route until task-485.
- Either add a one-line guard to `list.ts` (skip or null-sign unknown kinds) and a test, or add the blueprint kind to `media-contract.json` and `MediaKind` in 502.
- Otherwise put in task-485's acceptance, by name, that `contract.ts` kinds, `MediaKind` and `list.ts` must change before the first blueprint row is loaded.
- Add a T-M2 or infra pin: "no blueprint row exists on dev until 485 lands".

### regression#2 HIGH: The selector's duplicate-rule guard fires across roles, so a main set and a concept set with the same rule make `selectImage` throw.
Evidence:
- `select.ts:50-52` builds `key = canon(rule, order)` for every set passed in, and throws "two sets with identical rules" or "two default sets for one scenario key". `canon` ignores role.
- The plan adds role and lets a main and a concept share (scenario_key, rule, position). Its own T-M2 accepts "main and concept at the same position", and the new index allows it.
- A concept default (rule NULL) plus a main default (rule NULL) is the normal data shape. If the caller passes both roles' sets, as one read of `media_assets` would, `selectImage` throws.
- The plan says only "selectImage gains a role filter". It does not say whether the filter runs before the validation loop.
- MF-38's guard exists so a mistaken duplicate fails loudly (9aac4b597 "OUTPUT panel folds"; test :109 'identical rules').
Fix:
- Apply the role filter first, then validate and dedupe within one role, in both `selectImage` and `selectConcepts`.
- Add T-S cases: a main {storeys:3} plus a concept {storeys:3} do not throw; two concept sets with identical rules still throw; two concept defaults still throw.
- Or include role in `canon` and say so.

### regression#3 MED: The upload route's duplicate check can now refuse something it used to accept, and nothing in the plan or in task-485 names that.
Evidence:
- `route.ts:136-142` checks `kind='report_image' AND scenario_key=$1 AND rule IS NULL AND position=$2` with no role.
- It wrongly refuses a main upload (always role 'main', rule NULL, route.ts:156) with POSITION_TAKEN when a concept row sits at the same NULL rule and position.
- The new index allows that pair, and T-M2 asserts it is accepted.
- It cannot let a duplicate through. The index (kind-scoped, NULLS NOT DISTINCT) still backstops two mains at one (scenario_key, rule, role, position), and the route only writes role 'main' and rule NULL.
- Once task-485 makes the route write role, the precheck must add `AND role = $3`.
- The index shape history: migration 300 header says "One ordered list per (scenario_key, rule)", created for MF-38's ordered fetch. Adding role keeps one ordered list per set per role, which preserves that intent.
- Two mains at different positions in one set remain legal. That matches O-1 b (`select.ts:5-6`, "the chosen set yields its lowest position"), so it is not a regression.
Fix:
- In the plan's "Facts", record the stricter-than-index precheck.
- Put "route precheck gains `AND role = $n`" in task-485's named scope.
- Add a T-M2 note that the route's precheck is deliberately left alone and why.

### regression#4 MED: A concept's blueprint target is never required to be a blueprint, and the plan's own rule for "derived" depends on it.
Evidence:
- The plan's CHECK `blueprint_asset_id IS NULL OR role='concept'` and a plain FK to `media_assets(asset_id)` let a concept link to itself, to a main picture, or to an ad_creative.
- RR-0632 ("blueprints are only for the concept drawings") and the plan's own wording ("the kind is the target row of the named link") imply the target must be kind 'blueprint'.
- RR-0652's concept-with-linked-blueprint idea also implies no self-link.
- Plan T-M2 tests only ad_creative-with-concept and main-with-link, never a wrong-kind target.
- A related fence: `ON DELETE SET NULL` silently drops the link when the blueprint is deleted via `[asset_id]/route.ts:86`.
Fix:
- Enforce target kind, either with a composite FK (unique (asset_id, kind), a link kind column fixed to 'blueprint') or a small constraint trigger. Also add `CHECK (blueprint_asset_id <> asset_id)`.
- Add T-M2 cases for a link to a main, a link to itself, and a link to an ad_creative, each refused.
- State that the silent SET NULL on blueprint delete is intended.

### regression#5 MED: The existing db test pins the old column list, the old index text and the 5-arm count, and the plan does not say they are re-pinned.
Evidence:
- `src/tests/db/media-assets.db.test.ts:66-68` pins exactly 11 columns. After 341 there are 13 columns on the plan's own statements, not 14. See the count check below.
- The index regex at :86 pins `(scenario_key, rule, "?position"?) ... WHERE (kind = 'report_image'::text)`. It fails on the new `rule, role, position` key.
- `arms toBe(5)` is at :60. Section 4 lists T-M2 only as additions.
- The plan's C3 says "14 columns" and the c3 block checks "14 columns", while the migration adds two columns to 11, which gives 13. Plan section 0 also says "11 columns" today.
- The `row()` helper at :51 supplies no role, which works only because of the default.
Fix:
- Name the two re-pins explicitly in C1 (columns list, index regex).
- Count the arms again after adding the new ones.
- Change 14 to 13 in C3, c3 and the Acceptance text, or list the extra column.

### regression#6 MED: The chooser's lot-size band is placed behind frontage_band, whose edges were never seeded, and the plan does not say who wins when they disagree.
Evidence:
- MF-38 (1ce0463d7, `report-images.json` $comment) ruled the order "storeys > corner > frontage band". The frontage edge values "land with the first frontage-conditioned image set (D-3 a)".
- `scripts/seeds/logic_variables.json` holds 0 `report_image_frontage` keys (grep count 0), and `selectImage` requires frontage edges or it throws (select.ts:36).
- The plan keeps `frontage_band` "unchanged" and adds only the lot-size keys. A caller of `selectImage` today cannot supply frontage edges from the settings table.
- Lot size and frontage can disagree: a wide frontage with a small lot, for example. Selection is lexicographic and conjunctive (`select.ts:84-100`). A set naming `frontage_band` beats any set naming only `lot_size_band`, and a set naming both needs both.
- RR-0652(b) and RR-0654 item 5 list the concept dimensions as roof form, storeys, lot-size band, corner and style. Frontage is not among them, and lot size is. The concept path would rank the ruled dimension last.
- Placing lot_size_band last is conceded in the plan as "a choice".
- Existing sets are not hurt. MF-38 shipped "default images only" and the route never writes rule, so every existing row has NULL rule.
- The storeys member change from `storeys_max` to a fitted value also cannot orphan a set. A missing fitted row gives null, which is "no match, fall to default" (test :73).
Fix:
- Say in the plan that `selectConcepts` ranks over a concept-only selector order (storeys, corner, lot_size_band), or that `frontage_band` is refused in concept rules.
- Say whether frontage edges are required when no frontage rule is present. Today they are required regardless, so a lot-size-only call would throw for lack of them.
- Record that the frontage keys are unseeded.
- Add a T-S case for the disagreement.

### regression#7 MED: `selectConcepts` may return [] where MF-38's rule was "step-wise fallback to the default", and the default-set case is not stated.
Evidence:
- `select.ts:7-8` and the test header say the "most specific matching set wins, step-wise fallback to the scenario default".
- `select.ts:72-77` handles this by excluding the empty rule from `best` and using `fallback`.
- The plan says `selectConcepts` returns "the most specific matching concept set's images ... or []".
- Does a concept set with rule NULL count as the fallback? Is a band with no set meant to show an empty carousel or the default concept set?
- The plan's "one main image per option, never none" is unchanged for mains. The role filter keeps the null-rule main default as fallback, and every old row is main. The path holds only if `selectImage` still ends with `fallback`, which should be pinned.
- Task-485:36 and its AC#1 require selection "by five dimensions and its role" and say nothing on fallback.
Fix:
- State it in the plan: either `selectConcepts` falls back to the concept default set (same pattern), or [] on no match is intended and why.
- Add the matching T-S case.
- Add a T-S case that `selectImage` still returns the main default when a concept set matches more specifically.

### regression#8 LOW: The band edge rule is only a copy of the frontage rule, not the operator's words, and the 0.09290304 conversion differs from the repo's existing unit constant.
Evidence:
- IMG-1 b (MORNING-DECISIONS.md:738) reads "Under 1000 sq ft 1000-2000,2000-3000,...". That does not say which side an exact edge goes on.
- `select.ts:24-29` is `<` and `>=`, which is a frontage rule copied across. The plan labels it "the same", but it is unruled.
- At the five edges, exact-sq-ft lots land correctly. The stored edge, rounded half-up to 2 places, is ≥ the stored value of a lot of exactly that area.
- 1000 sq ft = 92.90304, edge 92.90.
- 2000 sq ft = 185.80608, edge 185.81.
- 3000 sq ft = 278.70912, edge 278.71.
- 4000 sq ft = 371.61216, edge 371.61.
- 5000 sq ft = 464.5152, edge 464.52.
- A lot at 3000 sq ft is therefore in "3000_4000", and 5000 sq ft is in "5000_plus".
- Two edges round down (92.90, 371.61). Lots of 999.97 and 3999.97 sq ft (stored 92.90 and 371.61) are placed in the upper band. The error is under 0.01 m² and cannot be fixed at numeric(12,2).
- MORNING-DECISIONS.md:863 names concept sizes 1,500 / 3,000 / 5,000 sq ft, and two of those sit exactly on edges.
- `src/tests/units-module.infra.test.ts:36` pins `SQM_TO_SQFT = 10.7639`, a rounded constant elsewhere. No existing code uses 0.09290304.
Fix:
- Record in the plan and the migration header that the edge side is a choice. The 3,000 and 5,000 sq ft concept lots sit exactly on edges, and the operator's words do not say which band they belong to.
- Say that both conversions come from the same 10.7639104167 factor (used in `ingest-prereq-0u`) and not from the rounded unit constant, or reuse the units module.

### regression#9 LOW: The r-restore fingerprint and the settings delete can misfire after the job.
Evidence:
- r-restore refuses on any 'concept' row, link or blueprint row, which correctly protects data. But it also requires "the fingerprint must equal c1's", and c1's fingerprint covers all rows plus the index definition.
- A legitimate main picture uploaded by the route after c2 (the route still writes with the default) changes the row set, so the fingerprint cannot match. The restore would read as a failure when no row was lost.
- The restore then drops the role column. Role was 'main' on all remaining rows, so no information is lost, but rows made later survive only because the restore does not delete them. That should be said.
- The restore "deletes the five settings rows": any value the operator edited after the GO is lost without a note. `ON CONFLICT DO NOTHING` in the 301 and 338 form keeps edits on re-apply, but the restore does not.
- Restoring the 300 index (scenario_key, rule, position) would fail if a main and a concept shared a position, but the "refuses if any concept" rule covers that.
Fix:
- Compare the fingerprint against rows that existed at c1 (by asset_id), not the whole table, or say "refuse restore if new rows exist".
- State that the restore does not touch rows made after c2.
- Say that the restore removes the operator's edited band values.

### regression#10 MED: Task-485, task-125 and task-126 expectations that the cut-down plan no longer delivers have no named home.
Evidence:
- Task-485:29 expects "lot-size and style selectors" and "a place to load them". Plan 502 defers style, so style stays refused with no source and no owner. The grounder-planner-check section 4 said to "ask it on task-126 or task-485". Task-126 is dead (line 17), and task-485 does not list it.
- Task-125 (dead) expects the R-IMG2 lot flags (corner, irregular, through; standard first, variant next, fallback standard), a fixed side image per scenario, a summary photo equal to the main image smaller, and one scenario photo declared on every card including the renovation cards. Plan 502 delivers corner only. Irregular and through are not covered by RR-0654 item 5, which lists roof form, storeys, lot-size band, corner and style, so they look retired, but nothing records that.
- Task-126 (dead) expects the standard main image and side image per scenario, and "3 concept photos per scenario per lot-size band small/medium/large with lot shape". The six IMG-1 bands supersede small/medium/large, but "lot shape" is not carried anywhere. The plan says the picture files are "task-485's from dead task-126's text".
- Task-485 AC#3 ("pictured storeys equal fitted storeys") needs the caller to pass storeys_fit or storeys_fit_pitched. That is delivered only as a comment in report-images.json, not by a test with the option's real facts.
- Task-484 (BUILT) points the gallery and picture work at task-485 (lines 340, 409). Nothing in it depends on 502 directly.
Fix:
- Add one dated note on task-485 and one on task-502 listing each item and its owner. Style goes to a task or an operator question. Irregular and through are retired by RR-0654 or need a ruling. Lot shape and the side image are 485 or later. Summary photo and renovation cards belong to task-138 or 485.
- Put "route precheck role", "list and contract kind blueprint" and "style source" in task-485's acceptance.

Checked and holds: The kind CHECK was two kinds only because migration 300 was scoped to the admin media library (MF-37) with report_image and ad_creative. Widening it opens no database policy, because RLS is a single admin-select with no kind clause (300:40-42). The storage bucket policies are bucket-scoped, not kind-scoped. `[asset_id]/route.ts:80-86` takes the path from the row and has no kind switch. The upload request schema enum still accepts only two kinds, so the route cannot create a blueprint. The only exhaustive consumers of the kind list are `contract.ts`, `list.ts` and the media contract file, as in regression#1. The role DEFAULT 'main' means the upload route's INSERT (no role column, route.ts:156) still succeeds, and every existing row reads 'main'. `media_assets_report_order` was built for MF-38's "one ordered list per (scenario_key, rule)" fetch (300 header). Adding role keeps one ordered list per set per role, and the NULLS NOT DISTINCT shape is kept, so two NULL-rule mains at one position are still refused. The route's `rule IS NULL` precheck cannot let a duplicate through, because the index still backstops it. The existing selectors, order and test pins `:32` and `:48` change only as planned. A missing fitted storeys value gives null and falls to the main default, as before. The `canon`, `deferred` and missing-value throws are unchanged. Every existing picture row has rule NULL, so no existing picture set stops matching. Mains still fall back to the null-rule main set, so "one main image per option" holds when a band has no set. Edge placement of the five band values holds for lots of exactly the edge area (see regression#8). RLS is unchanged and adds no policy. The kind CHECK drop and remake is not blocked by existing data.

