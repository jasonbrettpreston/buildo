# Fold check: task-508 plan review, round 1
Checked by: Board-Check-A1 (a separate Claude Sonnet session; not the planner, not the grounder)
Verdict: PASS
Re-read at board head 7337f3e10. The card diff since a1cbad2e0 is only the updated_date, the review block count (43 to 44 folded), and one new dated note. The Files line and plan v4 text are unchanged.
1. Count PASS. The grounder file has 116 verdicts (44 CONFIRMED, 64 REJECTED, 8 CONFLICT) and 12 Ruled lines. TRIAGE-PLAN.md has 52 lines. A sorted diff of the 52 CONFIRMED or CONFLICT ids against the 52 triage ids is empty. There are no doubled ids, none missing, and no REJECTED id is triaged.
2. Form PASS. The triage has 44 folded and 8 ruling:RR-0769, with no task line. The new id plan-compliance-surface-136#3 is LOW and folded, which is allowed.
3. New fold PASS, with a note. The quote "A stored headline stamped under the old formula stops being served after this card" stands once, verbatim, in the card's new binding note of 2026-12-04 (item 4). The note carries the grounder's change: all three hashes move, so a stored record's stamp differs and it is recomputed (fe.39). It also names the report-record tests already on the kept-green list (plan line 376) as the lock, and says no new test is needed. Note: the grounder asked for one sentence "to section 2.2". The note instead says "say so in the section 2.2 text of the lane report". It is binding on the lane and so is part of the card, but plan section 2.2 itself is untouched. This is advisory, not a failure. Item (5) of the note also settles that the MF-118 row exists and the claims are made.
4. Review block PASS. The block now reads "44 folded, 0 task, 8 ruling, 0 wontfix, 0 pile", which matches the triage. The trailer lists 8 ruling lines and 25 folded lines for the CRITICAL, HIGH and MED ids. The LOW and NIT folds are in the triage only, as before.
5. No regression PASS. All 43 earlier folded quotes were matched verbatim in my first check, and the plan text is unchanged since. I spot-checked these HIGH folds and found each still in place.
   - integration#2: the two sha re-pins at section 5.
   - integration#3 and step-132#1: the closed-bounds grandfather entry with its reason, and the vocabulary case.
   - p1#2: the floor taken as not holding, with case (f).
   - integration#4: 339 applied before this code reaches any report-serving database.
   - The CRITICAL integration#1 is also intact: the decl, the 104 fixtures and the landing sample are in the Files line.
   - The Files line, labels, the TASK-495 dependency, commits A to D, and the build order 508, 130, 507 are intact. The 8 RR-0769 rulings, decision-349 and the yes arm are as before.
   - The two earlier advisories still stand. The integration#7 Spec 131 headroom is only partly carried, and stale "RR-0765 open" wording remains in the Description, plan lines 134, 166 and 486, and section 2.5. The binding notes override both.
6. The five REJECTED handbook findings (surface-136 #1, #2, #4, #5, #6) hold against the v4 text.
   - #1: it only restates the lens output format and makes no claim about the card.
   - #2: Description line 70 and section 1 ("The count is task-507's") say the count is task-507's, and the card's scope authority is RR-0763, not RR-0758 B.
   - #4: MF-118 is claimed in Description line 90, in the Files line (prereg-MF-118-1.json and panels/MF-118.json), in section 7 commit A, and by the section 6 generators. Note (5) now clears the "next free id" wording too.
   - #5: the MB-118 prereg is a JSON record, not the decisions spec. The Lock is the Spec 131 dated note in section 2.2.
   - #6: section 3 adds no row, section 6 line 389 says catalogue-fields.json stays byte-equal, and report-generator-fields is not in the card, with 0 hits.
7. Rulings RR-0758, RR-0763, RR-0764 (Option 5 is detached_house_garden_suite) and RR-0769 are unchanged and not contradicted.
Plan: task-508 sha256:e7a5744e048f
