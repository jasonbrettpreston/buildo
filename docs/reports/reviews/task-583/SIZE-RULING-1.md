Grounder: Size-Grounder-583
Lane: mctrue583

Verified:
- `node scripts/hooks/check-lane-close.mjs --review-diff task-583 | wc -c` run from the worktree gives 118,228. This matches the question.
- `wc -c QUEUE-ROWS.patch` gives 110,746. The question says 109,770.
- `wc -c QUEUE-ROWS-MB496.patch` gives 8,663. The question says 8,593.
- The two patches total 119,409, against 118,363 in the question. Both files are untracked and were last modified at 17:49, so they were rewritten after the question's figures were taken.
- `QUEUE-ROWS.patch` alone is 746 bytes over the 110,000 per-part stop.
- I did not re-measure the 55,644 figure at -U0, the added-line counts, or the C1 and C2 sizes. I took those from the question.
- I did not measure TRUEUP.md or the lane report copies, because they do not exist yet.
- Projection: part 1 is 118,228. Part 2 is 119,409 plus TRUEUP.md of about 20,000 to 30,000, so about 139,000 to 149,000. The total is about 257,000 to 268,000, over the 190,000 stop.

Ruling: option (a), with two review parts and no split. Nothing is re-edited. The stops for this card only:
- Part 1, the 26 card files: 125,000. The measured 118,228 is 6,772 under it.
- Part 2, the two patches plus TRUEUP.md: 160,000. The measured 119,409 plus a TRUEUP.md of up to 30,000 is 149,409, which leaves 10,591 spare.
- Total: 290,000. The lane report copies count inside the total. They must stay under about 20,000, which is what is left after the 268,000 high case.
- The review stays at two parts, part 1 cards and part 2 patches. Option (c) is refused. Option (b) is refused.
- Re-measure after the patches are final, after TRUEUP.md is written, and again before making `in-out-single.txt`. A reading over 125,000, 160,000 or 290,000 goes to a grounder again.

Grounds:
- J1 ordains the route. GROUNDER-PLAN-2.md:112: "This ruling is the grounded raise under RR-1238. The review is two parts: part 1 the cards, part 2 the patches. The stop becomes 190,000 total and 110,000 per part, and a reading over either goes to a grounder, not to the operator."
- J1 fixes two parts and gives its own undo. GROUNDER-PLAN-2.md:112: "Undo: shorten the dated notes (they are about 450 bytes) and stop at the single-line form."
- RR-1238 (MORNING-DECISIONS.md:6744) forbids a split and requires a logged raise. It says: "A card is never split after its plan is written, and a size bound met on a planned or reviewed card (lens bound, review ceiling, review-diff stop) is raised by the grounded route and logged, not asked." Option (c) would be a split of the review after the plan, and the review would no longer be two parts. The operator's own words are at :6742: "seperating a card after the plan ... makes no sense".
- C3 and C5 force the patch bulk, so part 2 cannot shrink.
  - GROUNDER-PLAN-2.md:84 (C3): "with one line of context (-U1) and no --unidiff-zero".
  - GROUNDER-PLAN-2.md:86 (C5): "git apply --check without unidiff-zero or fuzz must pass ... with the @@ lines removed, must equal the patch".
  - Dropping the context or the dated notes would break the apply test.
- C4 requires TRUEUP.md and the patch bytes in the review. GROUNDER-PLAN-2.md:85: "For each queue file ... for each row the exact old line and the exact new line plus the dated note. The patch bytes are also in the reviewer's input."
- Spec 137 §7.1 (docs/specs/00-architecture/137_mcqueue.md:209) says "A review range stays within about 80,000 characters of diff per part, two parts at most, no phases; a larger piece is its own card (RR-0688 item 3, RR-0690 decision 5, RR-0691); a size ruling is made once per card (RR-0688 item 1, RR-0702)."
  - This card is already past 80,000 per part.
  - J1 accepted that, since RR-1238 bars making the excess its own card. This ruling confirms that J1 is still in force and only moves the stops.
  - The "once per card" rule is met: J1 sized the card, and this reading is made inside J1's own route, "a reading over either goes to a grounder".
  - Two parts at most is kept. A third part would break it.
- RR-1270 (MORNING-DECISIONS.md:6931) shows the operator accepts large review diffs: "the adoption cards may run to about 350,000 bytes of review diff, the count returning to about 9; reviews of that size are divided into parts." This card's roughly 268,000 is under that figure. I read it as support only. It is stated for adoption cards, so it does not by itself authorise a third part on this card.
- RR-0702 (:3615) is the precedent for more review parts. It was an operator ruling for one named card, so it does not apply here.
- Option (b) saves 25,000 to 35,000 on part 1 only. Part 1 is only 8,228 over its old stop and would be 6,772 under the new one. It would cost 22 more card edits and still leave part 2 unchanged. That is the opposite of RR-1238's "most work done ... in the least time".

Lane changes before the review: none to the cards, the patches or the plan. Two steps are needed.
1. Record this ruling and the corrected patch figures (110,746, 8,663, 119,409) in the card's Size note and the lane report. Use the new stops of 125,000, 160,000 and 290,000. The question's figures of 109,770 and 8,593 are stale.
2. Do not change the patches to hit a size. Any later patch rewrite means measuring again before the review.

Undo: drop this raise and return to J1's stops of 190,000 and 110,000 by shortening the 22 card notes to the one-line form, as J1 states. That would still leave part 2 about 10,000 to 40,000 over its stop. This is no reason to hold the review.

Addendum from Size-Grounder-583 (lane mctrue583). The ruling I delivered used a TRUEUP.md of 20,000-30,000 bytes. It changes with your figures, and I have not measured TRUEUP.md myself.

1. Option (a) still holds. Two parts, no split, nothing re-edited. Only the stops move, and I did not check the 60,000 or the 80,000 figure.
 - Part 1 stop stays 125,000.
 - Part 2 (the two patches plus TRUEUP.md): about 119,409 + 80,000 = about 199,400 in your high case. Stop 215,000.
 - Total stop 345,000 (about 316,000 projected, plus the lane report copies). RR-1270 (MORNING-DECISIONS.md:6931) accepts about 350,000 bytes of review diff for the adoption cards. 345,000 is under that figure, but the RR-1270 quote is about adoption cards, so use it as support only.
 - This still goes through the RR-1238 route (MORNING-DECISIONS.md:6744): a grounded raise that is logged, not asked.

2. TRUEUP.md cannot hold the replacement table by reference to the patch hunks. C4 (GROUNDER-PLAN-2.md:85) requires "for each row the exact old line and the exact new line plus the dated note". C5 (:86) has a fresh agent regenerate the patch from the TRUEUP.md replacement table, and a second agent diff the regenerated bytes against that table. A pointer into the patch would make that check circular, so the table stays whole.

3. If you want TRUEUP.md smaller without touching C4, the only safe cut is the two tables other than the replacement table. Keep the check results as short result lines, not as pasted output. Do not shorten the old, new or note text of any row.

4. If TRUEUP.md lands over 85,000 or the patches change again, measure again. A reading over 215,000 for part 2 or 345,000 for the total goes back to a grounder.

Please save this addendum with the size ruling.
