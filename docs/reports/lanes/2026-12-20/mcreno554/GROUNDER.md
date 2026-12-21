Grounder: Sonnet-Review-554
Lane: mcreno554
Form: single
Reviewed: 49094eb8bc2105a7e4960426bc93aa0e273b34b2
Diff-sha256: 2bac88eec0466f560add8b024c07a348b8d72d76057caa3c80573115aed27bbb
Findings: 4
Dropped after verifying: 3

# GROUNDER (task-554, MF-142, single form)

Summary. No CRITICAL, HIGH or MEDIUM defect found. The new arm in project.ts, est_o7, the R2b narrowing and R2c, the pairing by position, the sample fills and the owed and count pins all check out against the code. Four LOW findings follow.

Ruled: n/a at this stage (the TRIAGE outcomes are the lane's to write).

## Findings

review#1 CONFIRMED scripts/surfaces/_schema/report-page.json:2 "six B17 owed entries (the From above and From the side views) are tagged task-554" [LOW because the page table's own $comment (line 2) still says the six B17 entries are tagged task-554, which this diff makes false: they are now task-288 and six VIEW-S entries are task-126. The Spec 126 note for FE-72 says the sentence is "covered here" and the diff leaves it unedited. DoD 6/AC9: no text should still say task-554 owns an owed entry. The lock T6 only checks the owed array, not the comment. Fold: rewrite the clause in the same file with a dated "prior text" note, then regenerate the copies that fingerprint the file.]

review#2 CONFIRMED src/tests/customer-report-read.logic.test.ts:963 "expect({ ...r.response.flags, est_o9: true }).not.toEqual(r.response.flags);" [LOW because the "pin 8 twin" half of this case is a tautology: spreading an extra key into a copy can never equal the original, so it asserts nothing about the producer. The real protection is the line above it (the only est_ key is est_o7). AC13 asks for a planted twin that bites. Fold: plant est_o9 into the producer's flag set, or declare est_o9 in a copy of the page table and expect the producer-set check to fail, or delete the line.]

review#3 CONFIRMED docs/reports/red-evidence/MF-142/c3-red.txt:19 "The new case fails on the helper unchanged: the o3 reno_back_depth_fit_m twin" [LOW because the C3 red evidence never shows the R2c twins (o7 with storeys_fit, upper_storey_depth_fit_m or units_fit; o10 with reno_back_depth_fit_m) red on their own. Run (b) stops at the first failed expect, the o7 "expected []" line, before R2c is reached. Run (c) stops at the first o3 toContain, because bestOf was emptied as well as R2c removed. The file itself says the R2c twins "are not reached" and "would read red". AC13 and "proven in both directions" are met in logic but not shown. Fold: record one run with only the R2c line removed from the helper (bestOf kept) and its failing lines, or split the R2c twins into their own it().]

review#4 CONFIRMED src/tests/steps/compute_maxbld_scenarios/increment5-fitted-family.logic.test.ts:178 "if (!outsideIds.has(f) || !(Array.isArray(types) ? types : [types]).includes(scenario)) out.push(" [LOW because R2c is keyed on the scenario's building type, not the section. Verified against layer3-catalogue.json: fitted_family.outside holds reno_back_depth_fit_m, reno_back_footprint_fit_m2 and reno_up_fit_gfa_m2, all typed renovation_addition. So o9 (also scenario renovation_addition) can bind a Back figure, and o7 or o9 can bind reno_up_fit_gfa_m2, both green. Before the C3 change every family row on any no-slash section was red (R2b). The message says "a Back figure", but the check is wider. o3 and o4 are fully kept: bestOf comes from headline_pairing.building_type (houseplex, suite), and the twins show red for o3 reno_back_depth_fit_m and for units_flat on o7. o5 to o8 have scenario null, so R4 holds them. Fold: either narrow the allow-list to the two reno_back_* ids for o7 only, or word the message and the comment to say "an outside row of its own type".]

## Dropped

src/tests/report-pictures.logic.test.ts:107 The TA6 twins that read null already pass before C2 (c2-red.txt:284 says so). The positive control is red before and the twins are the standing protection, so this is a documented design, not a defect.
src/tests/customer-report-read.logic.test.ts:1 The TA10 (e) case and the admin new-build reason twin pass before C2 (c2-red.txt:285). They are scope guards for the arm and the arm's scope was read in project.ts, so no gap was found.
src/lib/report-projection/project.ts:636 Arm ordering and reasons: the arm runs only when shownAs is still 'shown' after hidden, gated, headline-hidden and implausible. The reason is set after lot_size_implausible and not_in_engine_population. It binds only the o7.side.height field (o9 to o13 have no binding), and it fires only for the two words read from building-types.json. All checked, nothing to report.

## Checks that held (for the lane, not findings)

1. project.ts arm (plan 3.11). Order checked against hidden, gated and implausible. Cost, size and figure keys are absent for a not_evaluated o7 (TA10 a, o7Keys is []). est_o7 is false when no Addition value is sent, and only the Addition row sets it (TA4, TA5).
2. Lock change (74bd24127). R2b now tests fitted_family.headline_pairing.building_type. o3 and o4 are held exactly as before. R2c is the new arm. Copies and units_flat stay red on every no-slash section. Only findings 3 and 4 apply.
3. Re-pins. Dated comments with the prior value are present on all of these:
   - the B1 floor (71 to 78)
   - RECORD_FIELDS (31 to 38)
   - the schema line (124/102/173 to 165/143/214)
   - report-pictures :76 and :83
   - PINNED_OWNERS
   - TG4 (33 to 39)
   - the T2 role lists, which are hand-written compositions of HEAD, FACE, TILES, LOT4, BACK7 and TAIL, not taken from the run
   - the gallery lock and RENO_FLAGS
   - BRIEF_IDS plus B9.17.1
   Each has a planted twin. c2-red.txt lists 37 failures, which I counted, and c1-red.txt lists 5, which also match. Only the twins named in the Dropped section lack a red-before.
4. Pairing. Web Rows pairs the k-th label with vs[i] by position. The sub joins by ofRow, a brief-prefix match, so B9.17.1 joins only B9.17. A not-computed row still builds a dash part, so positions stay aligned (TA2, TA3, web TA7, phone TA8). The core.ts size.count fill counts size.row.label parts, so o7 reads 11 (4+7), which matches the sample. lot_facts matches by brief, not position.
5. Sample fills. o7: 270 sq ft x 2 storeys = 540; 4.32 m x 5.81 m = 25.1 m² (shown 25); Rear = 28.40 - 6.00 - 12.00 - 4.32 = 6.08. o9 to o13 footprint x storeys equals each size tile. 14 fills on o7 (7 face + 7 sheet) and 35 on the five. The TA9 twin (297) bites. No pending part remains in the sample.
6. Status texts and owed. The six texts are present in seed-report-v2.mjs and report-presentation.json, and agree. B17 x6 is task-288 and VIEW-S x6 is task-126. No task-554 tag remains in the owed array. Owed total 39. The schema gap arithmetic is internally consistent: +35 pending and +6 VIEW-S = +41.
7. Records. FE-72 row, fe.71 dated note, Spec 126 note, fe.72 handbook line and rule map all state what the code does (reason from the height row word; No Back fits only for back_below_min_depth). The Spec 136 text equals the register row text.
8. DoD 8. Nothing unnamed found. The C3 helper edit is named by route ruling C3, and the card's Files line was amended, per c3-red.txt:2. The diff is 270,126 bytes, under the 400,000 bound (AC14).

## Validation

- plan: not read. The card PLAN-554-v4 and the three route rulings were not opened (blindness rule). Plan statements were taken only from the diff's own comments, the register FE-72 row and the c1, c2 and c3 evidence files (c2-red.txt:1-12, c3-red.txt:1-19).
- findings: read the whole diff (270,126 bytes, 3,965 lines, 30 files) in three passes cut at file boundaries. Pass 1: lines 1-2054. This covers the schema reference page, panel record, red evidence c1/c2/c3, Specs 126/135/136, the two phone tests, the prereg file and report-page.json in full. Pass 2: lines 2055-3167. This covers report-presentation.json, page-text.json, decl.json, seed-report-v2.mjs, the rule map and web_landing.sample.json in full. Pass 3: lines 3168-3965. This covers project.ts and all 10 test files in full. No file was only spot-checked. Code cites were also checked at HEAD 49094eb8b: project.ts:308 and 628-650, increment5-fitted-family lines 120-215, ReportPage.tsx:48 and 66-88 and 340-365, ReportBinding.tsx:266 and 573, core.ts:441-443 and 851-880. layer3-catalogue.json fitted_family.outside and headline_pairing were read with a read-only node one-liner.
- descriptors: the generated files were checked against their sources, not line by line. The schema reference page was checked by gap-count arithmetic against report-page.json (it was not regenerated). Spec 136 fe.72 was compared with the register FE-72 row. The rule map was checked against the new register row. The two presentation files were checked against seed-report-v2.mjs. The goldens and fixtures under src/tests/fixtures are not in the review diff (exempt). I did not read them, and the web TA7 and phone page_renovation locks rest on them.
- milestone: AC1-AC12 and AC16-AC20 were checked against the diff and the code as above. AC13 is met except for findings 2 and 3. AC14 was checked (270,126 bytes). AC15 (dated notes on task-276, task-126 and task-288) was not verified, because card notes are outside the read scope. AC9 holds in the page table, with the line-2 comment exception in finding 1.
- exploit: findings 2 and 4 were checked by reading the lock code and the catalogue data (reno_up_fit_gfa_m2 and the reno_back_* rows all typed renovation_addition). I ran nothing, per the brief.
- red-green: c1-red.txt (5 failures, matches the five TA8 cases), c2-red.txt (37 failures, counted, matches the case list) and c2-green.txt (155 phone tests and the web related run) were read. c3-red.txt:1-30 was read (see finding 3).
