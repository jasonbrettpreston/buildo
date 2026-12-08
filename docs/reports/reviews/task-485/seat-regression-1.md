# Seat report: regression, task-485 plan PLAN-485-v3, round 1
Board head read: 35429a7c0 (a fresh `git log -1`; the plan names c634b0ee4). Print-only. Nothing was run or written.

Opened in full: the task-485 card, including the plan. Opened in part: context-r1.md (lines 1-80 only, it repeats the card) and the brief (line 98 to the end). Rulings read through the repo specs that quote them, not in MORNING-DECISIONS.md itself. Task-502 files read from commit bbe714fff: migration 341, select.ts, report-images.json and the select test.

Per-file check. I found a past fix, guard or pin the plan would drop, weaken or turn red in each of these:
- the admin media route, contract and list
- media-contract.json and its tests
- the Supabase admin and signer code
- report-page.json and its tests
- the web and phone renderers
- SurfaceRenderer and bindings.json
- the select chooser

I found no loss in these:
- the 401 and 403 checks on the admin routes. They stay, because the plan keeps `verifyAdminAuth` as the first line and the session-only check.
- the upload validation (content-length, magic bytes, 3 MB cap). The plan does not touch them.

### regression#1 HIGH: the plan's VIEW-S tag text "NO TASK: ..." fails the tag grammar, so the generator throws and TG1 goes red
- Cite: src/tests/surfaces/report-page.logic.test.ts:105 `const TAG_RE = /^(task-\d+(, task-\d+`. The generator carries the same pattern at scripts/analysis/report-schema.mjs:533.
- Why it is there: task-345 (MF-120, RR-0866, RR-0868, commit 4912fe9a4) fixed the tag as task-N, a list of them, or NO TASK, followed by an optional bracket written " (...)". A colon is not allowed.
- Effect: `report-schema.mjs` throws `ReportSchemaError` ("a malformed task") on the committed table. Tests TG1 "the committed table has no untagged or malformed row" go red. The "NO TASK" form in AC #7 and section 5 item 5 cannot be built as written.
- Fix: Replace, quoted, "NO TASK: side-elevation drawing part kind unruled (task-497 card :62; Spec 126:75)" with "NO TASK (side-elevation drawing part kind unruled; task-497 card :62; Spec 126:75)" in the Description, AC #7, section 5 item 5, trap 13 and the C3 report-page.logic list, and add: "report-page.logic.test.ts TG1 and report-schema.mjs accept this tag form unchanged."

### regression#2 HIGH: a main upload that requires corner, storeys and frame contradicts AC #6 and turns existing tests red that the plan does not list
- Cite: src/lib/media/contract.ts:68 `for (const field of CONTRACT.kinds[kind]?.requires ?? []) {`. The kind's requires list is scripts/surfaces/_schema/media-contract.json:15.
- Why it is there: MF-37 contract: report_image requires scenario_key and position only. AC #6 says "Today's uploads still insert and read main". Migration 341 says "every insert by today's upload route (route.ts names no role) reads role 'main'".
- Effect: the plan (section 2, route.ts and C1) makes main require storeys, corner and frame and answers 400 without storeys. These pins turn red:
- src/tests/media-contract.logic.test.ts:143 `scenario_key: sk, position: 0 }).success).toBe(true);`
- src/tests/media-contract.logic.test.ts:126, the exact property list `['alt', 'file', 'kind', 'position', 'scenario_key']`. The plan names only the :131 pin.
- src/tests/admin-media.infra.test.ts:202 and :211 (the 23505 race and the duplicate precheck both post `{kind:'report_image', scenario_key, position}`).
- src/tests/admin-media.infra.test.ts:239, "report_image without position".
- A second loss: the scenario default set (rule NULL), which the chooser's fallback serves (select.ts:83), can no longer be uploaded at all.
- Fix: Add to section 2: "A report_image post with no role and none of corner, storeys or frame still validates and inserts as role main with rule NULL (the scenario default set); a post that names any of them must name all of that role's keys. The six pins above (media-contract.logic.test.ts:126 and :143, admin-media.infra.test.ts:202, :211 and :239) are re-pointed in C1 and named in trap 7." If the operator intends to retire the default set, the plan must say so and cite the ruling.

### regression#3 HIGH: the chooser throws on a `frame` rule key, and the existing edges test turns red
- Cite: src/lib/surfaces/report-images/select.ts:50 `not a selector (${order.join(', ')})`.
- Why it is there: MF-38 OUTPUT-panel fold. A rule key that is not a selector throws, so a typo never goes silent. The identical-rules and duplicate-position checks also run before matching.
- Effect: the plan says frame "filters before the main list is matched". It does not say that frame is removed from `rule` first, or added to `selectors` in report-images.json.
- If it is left in the rule, chooseSet throws for every key that has a frame.
- The `canon` function would ignore frame, so a phone set and a desktop set with the same corner and storeys collide as "two sets with identical rules", unless the filter runs before validation.
- Separate: src/tests/surfaces/report-image-select.logic.test.ts:127 `{ narrow_max: 15, wide_min: 9 }), 'edges');` (and :128) asserts that bad edges throw with a default set only. Under "edges checked only when a main set names frontage_band" it goes red. The plan lists "lazy frontage edges" tests but not these two existing ones.
- Fix: Add to section 2: "selectImage drops sets that name another frame, then removes frame from the remaining sets' rules, before the role, selector, identical-rule and duplicate-position checks run; a frame value outside report-images.json frames.ids throws. The two edges assertions at report-image-select.logic.test.ts:127 and :128 are re-pointed to a set that names frontage_band."

### regression#4 MED: the mobile REPORT components pin in the surface conformance test is not listed
- Cite: src/tests/surfaces/surface-conformance.logic.test.ts:889 `toEqual(['Svg', 'SvgPolygon', 'SvgLine', 'SvgXml']);`
- Why it is there: MF-83 and task-492 pinned the REPORT component list that the C-8m lock reads. Adding Image to COMPONENTS and to bindings.json mapping.mobile.REPORT turns this red. The plan names only the reportScreens.golden pin (trap 1). The C-8m keys-equal check on the table also fires.
- The reading of a new component kind: Spec 126 :75 says "Every build reuses the existing components, bindings and patterns", and a new component kind is an operator ruling. The MF-38 O-1 b ruling (MCFRONTEND-QUEUE.md:294) concerns a single image per option on the web figure. Reading (d) is the planner's own. The SvgXml precedent (task-492, RR-0708) was the same kind of reading, so it can stand, but "Questions: none" hides it.
- Fix: Add to trap 7 and C3: "src/tests/surfaces/surface-conformance.logic.test.ts:889 gains 'Image' once, in C3, with a dated comment; the file joins the Files line." Add to the plan: "Reading (d) rests on the task-492 SvgXml precedent and is pending operator confirmation; a no changes only the Image part (the picture box stays empty on the phone)."

### regression#5 MED: the owed-by-section count pin is not listed
- Cite: src/tests/surfaces/report-page.logic.test.ts:159 `const PINNED = { summary: 3, options: 1, o1: 10`.
- Why it is there: TG4 pins 74 owed entries by section (task-345; moved once by task-518). Removing the A4 and B4 owed entries makes it summary 2, with options gone, and 72 in total. The plan lists only P1 (trap 7).
- Another lane (mcreport522) also moves this pin, so the order of changes matters.
- Fix: Add to C3 and trap 7: "TG4 PINNED at report-page.logic.test.ts:159 moves once, in C4, to summary 2 with no options key and 72 entries, with a dated comment; the lane re-reads the pin after the task-522 fold."

### regression#6 MED: a phone Image would sit under the label, title and tag with no shade layer
- Cite: mobile/src/constants/reportPage.ts:120 `picture: 'relative h-[240px] overflow-hidden rounded-[14px] bg-report-sky',`. The web has the shade at src/components/report/ReportPage.tsx:213 `bg-[linear-gradient(0deg,transparent_50%,var(--color-report-shade)_100%)]`.
- Why it is there: commit def519325 (MF-57). The shade (white at 72%) is drawn over the picture so the ink title and label stay readable. MF-38's follow-up note records WCAG 1.4.3 contrast work on the caption. The phone binding (ReportBinding.tsx:292) has ground, head and tag nodes and no shade node, though `report-shade` exists in mobile/tailwind.config.js.
- Fix: Add to section 6, Phone app: "the phone picture box draws a shade View with the same report-shade colour, from the top down, between the Image and the label, title and tag, as ReportPage.tsx:213 does; the reportPage.behaviour test pins its presence."

### regression#7 MED: user-facing signing is a ruling owed by MF-38, and the plan builds it on a reading
- Cite: docs/specs/00-architecture/114_rls_policy_catalog.md:385 `Signing for entitled users (report_image on the report) is a ruling owed by MF-38 (batch item 4).` Spec 126:631 repeats it: `user-facing signing is owed by MF-38 (item 4)`.
- Why it is there: the admin-only bucket policies (migration 300) were chosen on purpose. src/lib/supabase/admin.ts:31 is the only service-role factory, and its header limits it to `.auth.admin.*`. The plan adds a second service-role reader with a justification of its own, but cites no operator ruling.
- The signer's path guard `report_image/` and `blueprint/` cannot tell a main picture from a concept photo, because the path holds no role (pathFor: `{kind}/{asset_id}.{ext}`). Allowing `blueprint/` signs for a card the plan says is task-525's (trap 8: nothing added that the card did not name).
- Fix: Replace, quoted, "It refuses any path outside `report_image/` and `blueprint/`." with "It refuses any path outside `report_image/`; the role main restriction is the SQL's alone, and the signer is given only the asset paths that SQL returned." Add under Questions: "Spec 114:385 leaves entitled-user signing to a ruling; the plan builds it on a service-role factory with a written justification (admin.ts:17-18) and asks the operator to confirm."

### regression#8 MED: the signed-URL TTL and timeout are admin-preview settings, and the signing runs on the lookup path before the meter
- Cite: scripts/seeds/logic_variables.json:10394 `the lifetime of each preview signed URL the admin media list min` (group Admin Media, 60 to 3600 s, default 600). Timeout: media_storage_timeout_ms, default 15000, max 60000.
- Why it is there: MF-37. The admin list is the only signer, so an operator editing the setting for the admin library also changes the customer's picture lifetime.
- Effect on the phone: a report left open past the TTL gets expired URLs, and the plan's onError removes the Image, so the picture vanishes. The signing call is made in lookup-flow.ts:162 `const page = pageResponse === null ? null : mobilePageView(pageResponse);`, before the meter at src/app/api/parcels/lookup/route.ts:132 `const m = await withTransaction((client) => openReport(client, ctx.uid, ref));`. A lot that ends in 403 REPORT_LIMIT_REACHED has already paid a storage round trip, up to 15 s on a stalled network.
- Fix: Add to section 3: "The picture read is given its own timeout, no longer than the lookup's own budget, and a refused-by-meter lot is accepted as paying one signing call (or the read moves after the meter). The customer TTL is the media_signed_url_ttl_seconds value; the setting's description is updated in the same commit to name both users. A picture whose URL has expired is redrawn by the next lookup; the phone test pins that no stale Image is kept."

### regression#9 MED: the web picture has no load-error state, and the plan names one only for the phone
- Cite: src/components/report/ReportView.tsx:51 `<img src={im.src} alt={im.alt} className={fill ? 'block min-h-0 w-full flex-1 object-cover'`.
- Why it is there: MF-38 ruled "empty is nothing" for a missing picture. The reused web Picture is a plain img with no onError and no hook, so an expired or failed URL draws the browser's broken-image icon plus alt text inside the 204 px box.
- Stated states: loading (the box background shows, which is fine), no picture (kept), gated lot (images absent when picture_facts is absent). Image load error is covered on the phone only.
- Fix: Add to C3 report-page.ui: "a Picture whose image fails to load is removed and the empty box is shown (the ui test fires the error event); no broken image and no caption stay." Fix the reading that web and phone draw the same state (AC #4).

### regression#10 MED: AC #3 and the empty-state sentence are false while a scenario default set exists
- Cite: src/lib/surfaces/report-images/select.ts:83 `const chosen = best ?? (fallback && fallback.images.length ? fallback : null);`
- Why it is there: the operator's 2026-11-09 "targeted scenario images" ruling: the most specific set wins, with a step-wise fallback to the scenario default. A default set (rule NULL) is storey-agnostic.
- Effect: AC #3 "never another storey count" and the Description line "A picture with a different storey count is never shown instead" hold only if no default set is loaded. Today's uploads, which AC #6 keeps, are default sets.
- Fix: Replace, quoted, "never another storey count" in AC #3 (card and plan) with "never another storey count, unless a scenario default picture (no corner, storeys or frame named) is loaded; that default is shown, as today (MF-38)." Add a C3 test: "a default set is served when no set matches."

### regression#11 LOW: AC #6 says the page goldens are otherwise unchanged, but the five props goldens hold the 240 px class
- Cite: src/tests/fixtures/report-page/props/page_v21.mobile.json:4108 `relative h-[240px] overflow-hidden rounded-[14px] bg-report-sky` (and the other four props goldens).
- The plan changes 240 to 204 in the phone constant (reportPage.ts:120) and the web box (h-60 in ReportPage.tsx:211). The five props goldens change, which the plan admits in C4, but AC #6 contradicts it.
- Fix: Replace, quoted, "the page table, response fixtures and page goldens are otherwise unchanged" with "the page table's parts, the response fixtures and the page response goldens are unchanged; the five props goldens change only in the picture box height, the summary tile and the Image."

### regression#12 LOW: a concept delete with several storage objects has one boolean to report
- Cite: src/app/api/admin/media/types.ts:46 `export const MediaDeleteMetaSchema = z.object({ object_removed: z.boolean() });`
- Why it is there: MF-37. The row and its audit commit first, and a failed object removal is "an orphan object, never an orphan row" ([asset_id]/route.ts, header lines 5-9).
- Effect: the plan removes the concept's objects and every blueprint object after commit but does not say how the one flag or the log stages work for several.
- Fix: Add to section 2 [asset_id]/route.ts: "object_removed is false when any of the removals fails; each failure is logged with stage media_delete_remove and its asset_id; every blueprint gets its own media_delete audit row (the plan already says one each)."

### regression#13 LOW: an alt with a brace is accepted by the upload and makes the chooser throw for the whole option
- Cite: src/lib/surfaces/report-images/select.ts:21 `const PLACEHOLDER = /[{}]/;` (thrown at :61 as "alt is required, non-blank and concrete").
- Why it is there: MF-38. The alt must be concrete, so a template placeholder cannot reach the page. The admin contract allows 1 to 500 characters of anything.
- Effect: one upload with `{` or `}` in alt silently blanks that scenario key's picture (the plan logs and gives no picture). The blank is only found when someone checks the logs.
- Fix: Add to C1: "the request_schema alt carries a pattern that refuses { and } (the MF-42 subset allows pattern), pinned by a test in media-contract.logic.test.ts."

### regression#14 LOW: the new signer must not copy the undocumented non-null assertion from admin.ts
- Cite: src/lib/supabase/admin.ts:31 `createSupabaseJsClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, secretKey, {`. The ceiling pin is src/tests/non-null-assertion-comment.logic.test.ts:89 `'src/lib/supabase/admin.ts': 1,`.
- Why it is there: Spec 00_engineering_standards §2.3. Test A fails for any new file with an undocumented `!` above its pin.
- Fix: Add to section 3 signer: "the URL is read without a non-null assertion and fails closed when unset; no entry is added to the non-null-assertion pin."

UNVERIFIED
- I did not open MORNING-DECISIONS.md. The rulings cited (RR-0874, RR-0877, RR-0915, RR-0920 (d) and others) were read only as the plan and the specs quote them.
- I did not read context-r1.md past line 80, the brief before line 98, or task-502's card and its section 9. The task-525 card, task-188 and the other lanes' diffs were not read.
- Whether the phone keeps a lookup response in a persistent cache (a longer life than the signed URL TTL) was not found in `mobile/src` (a grep for persistQueryClient and AsyncStorage found only the auth files). The expiry effect in regression#8 is stated from the TTL values alone.
- I did not check whether the F08 upload form (RJSF from the request schema) can show role-specific fields without if/then, which the MF-42 subset refuses. The plan does not say how one form serves three kinds.
- I did not open the F08 descriptors, the admin goldens or the admin_media content, or src/tests/surfaces/admin-media.golden.test.ts (not on the Files line, but it rebuilds the 17 admin media goldens byte for byte).
- Whether a signing call that fails or times out on the phone's lookup is handled inside the 500 branch of the route was not traced. I read the plan's statement that "pictures never fail the page" only.
- The line numbers for select.ts and its test are at the board head, which has the pre-task-502 chooser (selectors storeys, corner, frontage_band). Branch bbe714fff reorders them to corner, storeys, frontage_band and adds the roles and `selectConcepts`. regression#3 and regression#10 hold in both.
