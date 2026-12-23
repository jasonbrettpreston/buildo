Seat: integration
Task: task-126

### integration#1 MED: an admin helper by uid already exists, and the plan hedges on building one
Cite: src/lib/auth/verify-admin.ts:240 "export async function isProfileAdmin(db: Queryable, uid: string): Promise<boolean> {"
Why: Plan 3d adds isAdminUser(db, uid) in C4 only if L1 finds no uid-based helper, and marks that UNVERIFIED. The helper exists. isProfileAdmin(db, uid) reads profiles.is_admin, takes a Queryable, short-circuits non-UUID uids and lets DB errors propagate. Its own comment says verifyAdminAuth reads the same flag. Building a second helper breaks RR-1329.
Fix: Replace the hedge with a fixed statement. media-import --write calls isProfileAdmin from src/lib/auth/verify-admin.ts:240 and adds no helper. Drop isAdminUser from write.ts and from section 10 (M5). Test I14 uses that function.

### integration#2 MED: test I6 for AC 14 is circular
Cite: src/app/api/admin/media/route.ts:152 "const rule = buildRule(body);"
Why: AC 14 asks that the import's row equal what POST /api/admin/media would write. Plan 3d moves this computation into buildMediaRow, which both the route and the import will call. Plan I6 compares the import's row with the row the route builds, through buildMediaRow, requestValidator and buildRule. That compares one function with itself. It stays green if buildMediaRow is wrong, and it stays green if the route stops calling it.
Fix: Rewrite I6 so the expected side is independent. Drive the real POST handler through the admin-media.infra harness with the fake pool and storage for the same file. Capture the INSERT params and storage call. Compare them field by field with what storeMediaAsset receives from the import. Also add a mutation proof. Change one field in buildMediaRow and show both W1 and I6 go red.

### integration#3 MED: the dry run cannot see a taken place or a stored concept, and the plan does not say so against AC 12 and 13
Cite: src/app/api/admin/media/route.ts:81 "That place is already taken for this concept"
Why: AC 13 wants a duplicate place refused by file name before any write. AC 12 wants the dry run to print each row. The plan's dry run needs no database. It checks only places repeated inside the run (4e). It prints "concept to be resolved at write" for blueprints and uses the seed limit of 2,000,000. The checks for a place taken in the store (m, n, o, p, D3 to D9) run only in the --write pre-pass. So the dry run can print "42 to load, 0 refused, exit 0" for a set where --write then refuses. This settles for less than the AC and says so only in pieces.
Fix: State in section 12, #12 and #13, that dry-run duplicate and concept checks cover the run only. Either add a read-only --check-store option (the pool, checkPlace and findStoredConcept, no insert) so the operator can run a full dry run against the test stack, or print one closing line: "taken places and stored concepts are not checked without --check-store".

### integration#4 LOW: the AC 11 cite points at the wrong test, in a file task-557 also edits
Cite: src/tests/parcels-lookup-page.logic.test.ts:251 "the fast read and a lookup with no page read no pictures"
Why: The plan and the card cite :249 as the fast-read skip pin. Line 249 is inside the earlier test, "without picture facts, or with no picture chosen". The skip test starts at :251. task-557's Files line also lists this test file, so any line number will move when 557 folds.
Fix: Cite the test by name, "the fast read and a lookup with no page read no pictures", in section 4 L1, section 6 and AC 11. Name its current line :251, to be re-read at L1.

### integration#5 MED: census/contracts.json and the generated registry are written by this card, and by task-557 if it changes the lookup response
Cite: scripts/surfaces/parcel_product/F02/contracts/contract_parcels_lookup.descriptor.json:686 "The response is an explicit pick-by-name of 115 field(s)"
Why: C1 and C3 hand-edit census/contracts.json and regenerate docs/reports/generated/127-surface-registry.md. The lookup contract records its response field count (115) in the descriptor, the census (contracts.json:22714) and the registry. fix-tune.logic.test.ts:85 pins 115. task-557 changes src/app/api/parcels/lookup/types.ts, and its card adds server counts to the response. That would change the same descriptor, census and registry, none of which is on 557's Files line. Whether 557 does this is UNVERIFIED, because I did not read 557's plan. If it does, the second lane to fold gets a text conflict in a generated file and a stale --check. The plan's shared-path text covers only the two fixture folders. The plan also quotes census line numbers (:23365, :32085 and others), which move if 557 edits the census above them.
Fix: Add a section 8 line. The registry and census are shared with task-557. After the board is merged at fold, the lane re-runs generate-surface-registry.mjs, then --check, then src-sql-ledger --check. It finds the six cites by text, never by the quoted census line. Name this as the second-folder step next to the report-page-capture --check re-run.

### integration#6 LOW: a new file under src/lib falls under the option-literal scan, and the plan names no guard
Cite: src/tests/surfaces/option-literal-scan.logic.test.ts:15 "const TREES = ['src/lib', 'src/components', 'src/app', 'mobile/src'];"
Why: This test walks every non-test .ts file under src/lib and src/app. It fails on any quoted option id from o1 to o13 in a file that is not in its baseline. src/lib/media/write.ts is new, and route.ts is edited. Section 6 and the trap list name chk3 but not this scan. The plan's rename and findStoredConcept text is data-driven, so it is probably fine. Nothing in the plan states or tests that write.ts holds no option literal.
Fix: Add a line to section 6 (not changed: option-literal-scan.logic.test.ts) and to L1. write.ts and route.ts must carry no quoted option ids. media-import.ts is under scripts/, which is out of scope for the scan, but its tests may use them.

### integration#7 MED: the stale-page fix leaves a seam that tasks 565 and 566 must rebuild, and the plan does not name it
Cite: mobile/src/hooks/useParcelLookup.ts:219 "const running = !opened && !ended && !(pageIn && linesDone && storyDone);"
Why: After C1 the stale fast page makes pageIn true. The report can open on the picture-less page. The pictures land later, and the plan accepts "no height is reserved" and one downward move of the content. The task-565 card moves the loader slot onto the report's own picture. The task-566 card makes the option component with its own standard elements. Both will redraw that frame, so they will have to reserve the picture height or hold the open for pictures. Locks P4 and P10 and the layout line in 3c then change. task-572 shares useParcelLookup.ts and the open gate. The plan records none of this.
Fix: Add a dated seam line in 3c and section 14. The open on a picture-less page and the late picture box belong to task-565 and task-566. P4 is the lock to re-pin. The three code lines stay the owner of when the report read is sent. Nothing else in this card needs rebuilding by task-564, 567 or 572. The chips and option lists do not touch these lines. Task 567 reads only stored concepts and alt. Task 544 loads through this card's tool.

### integration#8 LOW: a comment in the edited hook says the descriptor cites do not move
Cite: mobile/src/hooks/useParcelLookup.ts:392 "the line cites of the descriptors into this file"
Why: Line 392 says the descriptor line cites into this file (useParcelEntitlement) do not move. C1 adds comment lines above useParcelEntitlement and moves them by design. The plan's comment list (3c) names :153-154 and the two headers, not :392.
Fix: Add :392 to the C1 comment edits as a dated note that the cites were re-pinned by task-126 to the new line. Keep the prior text.

### integration#9 NIT: a Spec 126 line cite in a test comment will move when the 11a.7 note is added
Cite: src/tests/report-neighbours.logic.test.ts:23 "S126 item 12's approved pattern, as worded"
Why: This comment cites 126_maxbld_surface_standard.md:1196. C8 appends a note after :891 and shifts it. The cite is comment text only, so no test goes red. It is a reader of a line in an edited file that the plan's reader list and not-changed lines do not name.
Fix: Add a not-changed line for src/tests/report-neighbours.logic.test.ts saying the :1196 cite is a comment and drifts by the note's line count. Re-point the cite only if a card edits that file.

### integration#10 LOW: this card's phone tests read fixtures that task-557 regenerates, and the plan has no order-both-ways check
Cite: mobile/__tests__/reportChecked.behaviour.test.tsx:55 "const VIEW = rj('src/tests/fixtures/report-page/props/page_v21.mobile.json').view as Json;"
Why: Tests P3, P7, P9 and P11 sit in reportChecked, which builds its pages from src/tests/fixtures/report-page/props. task-557 regenerates those files, and it changes the strict page schema in mobile/src/lib/schemas.ts. Plan 8 covers only this card's --check runs. If 557 folds first, a P test that builds its page inline, or edits a fixture with fields hard-coded, can go red after the merge. The same applies to P1 and P2 in useParcelLookup.test.ts, which go through fetchParcelLookup and its schema parse. In the other order, the C12 re-pin and W1 to W18 read the same fixtures.
Fix: Add to section 5 and L1 that P1 to P11 build every page from VIEW or PAGE (the golden fixture), never an inline page shape, and that images or links are added by spreading the fixture. The second folder re-runs the full reportChecked, reportPage and useParcelLookup mobile set after the merge, as it re-runs the --check commands.

### integration#11 NIT: a hash helper that exists is not exported, and the plan will write it again
Cite: scripts/surfaces/report-pictures.ts:215 "const sha256 = (b: Buffer | string)"
Why: Plan 3d reuses outsideRepo from report-pictures.ts, which is exported at :208. It needs sha256 for the duplicate-picture refusal (4d), and that helper is not exported. brand-images.ts has the same local copy. The plan does not say whether media-import.ts adds a third copy or exports this one. RR-1329 favours the existing one.
Fix: In C4 either export sha256 from report-pictures.ts (a one-word change on a file already on the line) or state that media-import.ts takes it from there. Do not copy it.

Clean: Question 1 file-list claims checked and holding at HEAD 99014b2ef.
- The six useParcelEntitlement cites are at contract_parcels_entitlement.descriptor.json :364, :368 and :404, and census/contracts.json :23365, :23369 and :23405.
- The registry holds exactly one :354 cite, at :1298.
- The media sentence "written only by this library's routes" is at :59 of each of the three media descriptors, at contracts.json :32085, :32442 and :32794, and at registry :4263, :4333 and :4403.
- The review-queue file has no such sentence.
- The goldens: six upload and four delete files fingerprint media-contract.json and the surface descriptor and content, not the contract descriptors. So C3 needs no golden rewrite.
- admin_media (list) fingerprints neither, which matches the plan.
- The src-sql-ledger has one row for route.ts, and gate-consumer-registry and migration-341 :17 and :93 read it as the plan says.
- No other cite into useParcelLookup.ts past line 153 exists outside the six.
- Question 3: sharp (brand-images.ts:141,149), outsideRepo, decodeDataUrl, requestValidator, buildRule, readMediaLimits, createMediaStorage, writeAdminAudit and withTransaction are all reused correctly. The only reuse miss is isProfileAdmin (#1).
- Question 4: the plan states its own shortfalls on ACs 10, 17, 18 and 20. The only unstated one is #3.
- Question 5: the only true shared writes are the two fixture folders, already handled, and #5 above. No path is changed by both cards otherwise, and no test of this card goes red when 557 folds first except through #10.