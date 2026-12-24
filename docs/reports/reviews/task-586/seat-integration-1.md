Seat-Integration-R1, plan review of task-586 (head dba49d228 in Buildo-wt-board). Read-only, no tests run, nothing written. P:n means line n of the output of `backlog task view task-586 --plain`.

### integration#1 HIGH: the plan puts a logError call in lookup-flow.ts, which turns the flow-purity test red; src/tests/ is not "not changed"
Evidence:
src/tests/consumer-parcel-lookup.infra.test.ts:39 "const flowIsPure = (src: string): boolean => flowImports(src).every("
src/tests/consumer-parcel-lookup.infra.test.ts:96 "the flow file imports no logger, no entitlement and no meter code"
src/lib/parcels/lookup-flow.ts:21 "This module still writes nothing and imports no logger"
P:163 "A throw in a copy build is caught: logError(" (the flow would call logError)
Line 39 of the test also rejects any logError, logWarn or logInfo token in the flow file. The same test file has a pin that the flow holds no non-null assertion (line 41). `readFastChecked` is the precedent: its problem is returned to the route, which logs it.
Change the plan to:
- Do not call logError in lookup-flow.ts.
- Choose one: (a) build the per-form sections in a helper in src/lib/parcels/report-page.ts, which imports no logger today and is not in the flow-purity scan. Add that file to the Files line, and add a test that the helper logs and drops one option's member. Or (b) return a problem string in LookupFlowResult, as `checkedProblem` does. The route then logs it, so src/app/api/parcels/lookup/route.ts joins the Files line.
- In the Readers block replace the blanket "src/tests/: not changed" with a named line for consumer-parcel-lookup.infra.test.ts, and say the flow gets no logger token and no `!` after an identifier.
- Add to the plan's Constraints that no new `!` goes into the five files. Only core.ts is named today (P:157). The pin in non-null-assertion-comment.logic.test.ts fails any unpinned file with a bare `!`.

### integration#2 HIGH: the other form's section would carry the shown form's concept gallery, by-law list and (on o3) unit area
Evidence:
src/lib/parcels/lookup-flow.ts:181 "const page = pageResponse === null ? null : mobilePageView("
src/lib/report-projection/pictures.ts:266 "Each option's concept key is its main key"
src/lib/report-projection/project.ts:902 "const roof = roofFor(o.id, o.roof);"
src/lib/report-projection/project.ts:907 "if (Object.keys(lists).length) response.bylaws = lists;"
P:159 "carries the same concepts and sides as :181" and P:248-249 (per-form unit area, by-law list, concept and side pictures are "not built").
The copy is built from `{...pageResponse, concepts, sides}`.
- `bylaws` is chosen from the shown arm's roof (project.ts:902).
- Concepts are chosen under the shown form's main picture key (pictures.ts:266).
- On the page table, o3.unit.* binds only unit_area_m2 with no roof flag. I checked this with a node scan of report-page.json. o4 has per-form unit keys.
So the pitched section of a flat-shown o3 would draw the flat roof's gallery slides, the flat roof's by-law rows and the shown unit area under the pitched title. That is a wrong figure and picture on the roof chip the card exists to make live, and no RF test would catch it. RF-3 checks only title and size.
Change the plan to:
- In the copy built for the other form, remove from the response: the `bylaws` entry of that option, the `concepts` and `sides` entries of that option, and the values of o3.unit.* (the page-table parts bound to unit_area_m2).
- Rely on the existing rule that no value sends no part (the dash or the part left out).
- Add to RF-3 a case: the section for the non-shown form of o3 holds no gal.*, view.picture or bylaws parts, no unit values, and its by-law count heading is absent.
- Reword Not built to say "the other form's section omits these".

### integration#3 MED: the other form's picture is chosen with the shown form's storeys, and the pipeline is keyed by option id
Evidence:
src/lib/report-projection/pictures.ts:285 "const chooseFrames = (rows: MediaRow[], facts: Record<string, PictureFacts>,"
src/lib/report-projection/pictures.ts:290 "const asked = { storeys: clampStoreys(f.storeys), corner: f.corner,"
P:150 "the main key mainKeyOf(option, {...facts, roof: form.roof}) of each stored form that is not shown"
`chooseFrames`, `framesOf` and `readAndSign` all key their maps by option id. They take storeys from facts[option], which is the shown arm's storeys. So the plan's one-line "adds a key" gives the pitched picture at the flat arm's storey set, and a second key for the same option has no slot in `keyOf`.
Change the plan to:
- In readAndSign, build a derived `keyOf` and `facts` for each (option, other form) with that form's own `storeys` and `roof`, and run `chooseFrames` and `framesOf` on it.
- Put the results in `forms[option][form]`.
- State that `labelOf` and `field` use the real option id.
- Add RF-1 cases: o3 flat stored 3 storeys and pitched stored 4 storeys, and the pitched picture is the 4-storey set. Also assert that `images`, `concepts` and `sides` are unchanged when `forms` is present.

### integration#4 MED: the plan contradicts itself on the shown form's section when that form is not "stored"
Evidence:
P:116 "RF-4: a form that is not stored has section, scene and picture null."
P:160 "The shown form's section is the page's own section, so it is not rebuilt."
src/lib/report-projection/project.ts:714 "return [id, bt !== undefined && shownPermitted.has(id) ? roofArmOf(stored, bt, HEADLINE_PAIRING) : ROOF_NONE];"
`shown` comes from the headline word (the fitted set). `stored` comes from the footprint row. The two can differ: the headline is flat but the flat footprint row is refused. The plan does not say what the shown form's member is then, and the phone cannot tell a null section meaning "not stored" from "this is the page".
Change the plan to:
- Say that the shown form always carries the page's own section, scene and picture, with `stored` as computed.
- Say that RF-4 applies to the form that is not shown.
- Add a test lot with shown=flat and stored.flat=false.

### integration#5 MED: `shown` loses the title form when the fit is none (pitched B), so task-575 and task-578 cannot draw the pressed chip from this key alone
Evidence:
src/lib/report-projection/project.ts:231 "const fit = c.fitted === 'base' ? 'flat' : c.fitted === 'pitched' ? 'pitched' : 'none';"
src/lib/report-projection/project.ts:232 "return { fit, title, roof: c.roof_form };"
P:137 "shown is roofArms[id].fit (:712-715)."
For a pitched B headline (title pitched, fit none), roof_forms says `shown: none`. Meanwhile scenes.o3.roof says pitched, and the page title says pitched. task-578 reads the stored roof form from scenes. So the two disagree, and the phone must guess which chip is pressed. Flat can still be stored and pressable.
Change the plan to:
- Add `title: flat | pitched | plain` per option, next to `shown`. This is the roofArms `title` value and is already computed.
- Or set `shown` to the title form and add `fitted: boolean`.
- Add an RF-1 case for a pitched-B lot (shown none, title pitched, flat stored). Name the pressed chip rule in the owed row of task-575 (AC #3).

### integration#6 MED: the per-form size reads gfa_flat_m2 and gfa_pitched_m2, but the shown section reads gfa_max_m2; the limit card (task-587) can split them
Evidence:
src/lib/report-projection/project.ts:362 "const sizeFieldOf = (section: string): string | null => {" (for o3 and o4 it returns gfa_max_m2, the headline row)
P:115 "The size comes from gfa_flat_m2 or gfa_pitched_m2"
P:147 "Size is consistent: footprint_fit_pitched_m2 refuses unless gfa_pitched_m2 equals pitched A"
task-587 changes the catalogue to cap sizes at 10,000 sq ft. If the cap lands on gfa_max_m2 only, or on one candidate, the non-shown form shows an uncapped size next to a capped shown form. If the cap lands on the candidates, the headline word and `shown` can move.
Change the plan to:
- Add a test that for each stored form, the size text of roof_forms equals the text the page itself shows when that form is the shown one. Build the same rows with the headline word flipped.
- Add an owed row on task-587: the cap must cover gfa_flat_m2, gfa_pitched_m2 and gfa_max_m2 together, and the task-586 test must stay green or be re-pinned by name.
- State in the plan that `stored` and `shown` are re-derived at every read from the stored rows. That is why the key survives a recompute with no stamp change.

### integration#7 LOW: three Readers-block reasons are false in detail; the conclusions hold
Evidence:
scripts/surfaces/report-page-capture.ts:22 "import { houseResponseOf } from '../../src/lib/report-projection/project';"
scripts/surfaces/report-page-capture.ts:48 "rendered_tree: buildPage(g.response_fixture, reportCtx),"
src/lib/admin/report-preview-live/stored-page.ts:70 "const stored = await readStoredPage(db, parcelId, opts.current);"
P:258 "it writes the page goldens and landing fill from projectStoredPage responses"
P:268 "it uses projectStoredPage's response, which is unchanged; the forms facts sit beside it"
P:281 "src/tests/: not changed, these tests and pins read a touched file but assert no member this card adds"
- The page-capture script never calls projectStoredPage. It rebuilds goldens from hand-authored fixtures through buildPage, and imports `houseResponseOf` from project.ts. The goldens cannot move, but for a different reason.
- stored-page.ts calls readStoredPage and uses only the response and the lineage. It never touches picture_facts.
- The src/tests/ line is false for consumer-parcel-lookup.infra.test.ts (finding 1).
Change the plan to:
- Reword P:258 to "rebuilds goldens from hand-authored response fixtures through buildPage; imports only houseResponseOf from project.ts, which is not edited".
- Reword P:268 to "reads readStoredPage, uses the response and the lineage only".
- Fix P:281 as in finding 1.

### integration#8 LOW: "Shares no file with task-578" is false as written; AC #2 wording is ambiguous
Evidence:
P:29 "Shares no file with task-578"
P:253 "The folders are also on task-578, which does change them"
P:40 "no file on task-578's Files line is changed, generated files included"
Both Files lines hold src/tests/fixtures/report-page/ and src/tests/fixtures/surfaces/report/. task-578 also holds web_landing.sample.json. A file-overlap check will flag the card. AC #2 as written cannot be met as a literal rule, because the folders are on task-578's line and are only left unchanged here.
Change the plan to:
- Reword P:29 to "shares two folders on the Files line with task-578 and changes no byte in either".
- Reword AC #2 to "no file task-586 changes is on task-578's Files line".
- Keep the git diff --exit-code check on the three paths.
- Add: the check is against the head at close, because task-578 regenerates these paths when it folds.

### integration#9 LOW: forward note for task-575. The owed row of AC #3 omits the whitelist and the phone schema mirror
Evidence:
src/tests/fix-tune.logic.test.ts:86 "task-574 (dated 2026-12-23, MF-161 C2): + scenes and roof (storeys is listed)"
scripts/surfaces/screen-checks.mjs:41 "const whitelistOf = (d) => (Array.isArray(d?.inputs?.field_whitelist) ? d.inputs.field_whitelist : []);"
The key was added to the contract whitelist and the phone schema when the phone started to bind scenes. A phone read of roof_forms will need the same, and the count pin of 120 will move then. It does not move in task-586 (see the verified claims below). The phone schema in mobile/src/lib/schemas.ts must also get a lenient schema for roof_forms. The plan names only the read.
Change the plan to:
- Add to the owed text of task-575 #29: a lenient roof_forms schema in mobile/src/lib/schemas.ts (a bad value dropped whole, the lookup kept, like scenes), a whitelist append if a bound screen reads it, and the pin move in fix-tune.logic.test.ts.

### integration#10 NIT: roof_forms already names a number in the page table
Evidence:
src/tests/report-categories.logic.test.ts:63 "category: 'nb', roof_forms: 1, parts: []" (a planted section key that must stay refused)
scripts/surfaces/_schema/report-page.json:3063 uses roof_forms as a section number (1 or 2).
The page-view key would be an object under the same name, on a different level.
Change the plan to:
- Add one sentence in Design 5 that the page-view key is unrelated to the table's section count.
- Keep the report-categories planted case green. It is a section-level key and stays refused.
- If the name is still free to change, prefer a distinct one (for example roof_views). Task-575 #29 and task-579 #24 already use the name, so renaming costs three card edits.

integration: 10 findings

Verified true. Checked in code, no change needed.
- **Golden bytes.** The golden folders and web_landing.sample.json cannot move from this card's changes.
  - The fingerprint hashes only the schema files (FP_FILES plus report-page.json and report-page.schema.json, report-checks.mjs:22-28).
  - rendered_tree is buildPage of a stored fixture (report-page-capture.ts:48).
  - The card does not edit buildPage, pageViewOf or the page table. It adds only a type member and a new validator in core.ts.
- **Contract whitelist.** Counts and house are absent from it; scenes, images, concepts and sides are present. The count is 120 and the pin stays green. No test compares schema keys to the whitelist.
- **Server schema.** ReportPageViewSchema and ConsumerParcelLookupResponseSchema are strict today and refuse roof_forms (parcels-lookup-page.logic.test.ts:159-171). No other strict validator sits on the response path.
  - The admin lookup types hold no page schema.
  - Admin stored-page and the tracked routes never see the page view.
  - There is no response cache in the route or the flow.
  - The phone ReportPageViewSchema is a plain z.object, so it strips the key.
- **Importer pins.** The pins on report-page.ts (T10 in customer-report-read.logic.test.ts) and on the signer (supabase-report-media-signer.security.test.ts:36) hold, since no new importer is added. Neither the option-literal scan nor the no-maths scan is hit if the plan's own constraints are kept.
  - The option-literal scan baseline is pictures.ts only.
  - The no-maths scan covers core.ts: `+` and `Number` are banned there, so validRoofForms must use the closed() style of validScene.
- **Tests that stay green.** Whole-object asserts exist only for pictureFactsOf on o1 and o2 (report-pictures.logic.test.ts:108) and for scenes with an o1-only FACTS (parcels-lookup-page.logic.test.ts:249-262). The mocked readOptionPictureSet there returns no `forms`, so those stay green. The picture-facts asserts on o3 and o4 read single members, as do the customer-report-read ones. report-roof-pair, report-lotset-mirror, parcels-tracked and the admin preview tests do the same.
- **Where the readers sit.** read-stored.ts, report-compute.ts, report-record.ts and tracked.ts pass picture_facts through as a value, so they need no edit. RECORD_FIELDS already holds the pitched fitted fields and gfa_flat_m2 and gfa_pitched_m2 for all three building types, so no new SQL is needed.

UNVERIFIED:
- The sample of 25 tests: I read about 20 by assertion, and the rest only by grep. I did not open every file under src/tests/ named by the plan-readers run (58 tests, 312 goldens). I did not read mobile/__tests__ beyond the schema and golden tests.
- The size estimates and byte counts, and the claim that the 2.23 ms build and 71 KB payload hold.
- Whether the "per-form by-law list needs a record-shape change" claim is true. I did not test it. Finding 2 asks only for omission.
- Whether task-578's rail key adds a section-level field that the strict server PageSectionSchema would refuse. That card's files are in another worktree and I did not read them.
- I did not run either capture --check script, because the brief forbids running generators.