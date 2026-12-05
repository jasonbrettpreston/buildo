# Fold check: task-130 plan review, round 2
Checked by: Flint-Check-R7
Lane: mcengine130

Card: backlog/tasks/task-130 - 3.1-Houseplex-with-fewer-than-2-units-catalogue-row-change-behind-its-own-switch-sets....md. All 31 folded quotes sit on exactly one card line (grep -cF = 1 each).

plan-compliance-agents-s5-1to3#1 OK 306 dated note, header :13-14, describe and it() titles reworded
plan-compliance-agents-s5-1to3#4 OK 358 prereg records M-199, INV-13 with expected moves
plan-compliance-agents-s5-1to3#5 OK 292 bases re-read after task-508; differing base means STOP
plan-compliance-agents-s5-1to3#7 OK 155 GO-2 STOP-and-ask, no second arm, in sections 0, 7 and 11 (:155, :384, :440)
plan-compliance-agents-s7-s11#3 OK 292 the same re-pin bases and STOP rule
plan-compliance-agents-s7-s11#4 OK 282 reason text stated; evaluate-l3.mjs:400-404 and catalogue :105/:107 verified
plan-compliance-agents-s7-s11#7 OK 223 cap's why quoted at :70; raise and 150,000 STOP
plan-compliance-bylaw-133-p2#1 OK 384 GO-2 STOP, task-143 card:96, RR-0804 reading at MD:4234
plan-compliance-bylaw-133-p2#7 OK 359 0.85 ruling via the setting's citation (catalogue :225 verified)
plan-compliance-bylaw-133-p3#3 OK 358 Spec 133 CITE-4 rules checklist named
plan-compliance-inc-3#1 OK 360 tokens stay in prereg; no commit subject token (Spec 137 §7.6 trap 3 verified)
plan-compliance-inc-3#3 OK 440 section 11 item lists fold-before-GO-2 or STOP
plan-compliance-ms-3#2 OK 306 describe title :323 reworded to read from the key
plan-compliance-ms-3#3 OK 155 GO-2 order sentence copied into section 0
plan-compliance-ms-3#5 OK 360 rules tokens stay in prereg (cite-parse.mjs:11 regex verified)
plan-compliance-plan-protocol#2 OK 223 new why in same edit, sized from measure, over 150,000 STOP
plan-compliance-plan-protocol#3 OK 371 commit list carries dated note, header lines, describe and it() titles
plan-compliance-plan-protocol#4 OK 384 fallback is the card's own line
plan-compliance-plan-protocol#5 OK 349 each --write followed by --check; acceptance stated once
plan-compliance-plan-protocol#6 OK 292 bases re-read at launch head after task-508
plan-compliance-step-132#2 OK RR-0804 ruled "pairing yes": store fitted_family.headline_pairing on task-130 now; settles the conflict; card :78, :226 carry it, no "pending operator" text remains
plan-compliance-step-132#3 OK 358 M-199 and INV-13 named as prereg rules
plan-error-paths#5 OK 162 non-zero exit discards run, restart step 1, end gate before D (also :349)
integration#2 OK 314 reads revisions[0] best_of; verified catalogue :238 (base has none, revision switch formula:gfa_max_m2:increment_2)
integration#3 OK 306 dated note on R5 comment :288-290
reality-check#2 OK 307 cites :291-295, :314-315, :316, :288-290 checked in the test file
reality-check#3 OK 276 S3 cites evaluate-l3.mjs:188; verified (return of headline flags)
regression#1 OK 317 candidate roof_form equals own row's design_option; :244/:256/:271 verified
regression#2 OK 320 plants :340/:341/:345 spread pairingOf(CAT()); verified spreads ROOF_PAIRING
regression#3 OK 321 pairingOf throws named error; R5_REFUSED stays
regression#5 OK 306 header :13-14 and describe title reworded
regression#7 OK 312 ridge rule "not a general guard"

Binding notes: all ten are on the card in the Notes section (card :616-625, items 1-10). They match the folds (bases/STOP, :288-345 cites, live-revision best_of, roof_form check, 140,000/150,000, lv reason, GO-2 STOP, no M-n/INV-n token, INV-4/INV-6 not built, write-then-check). The grounder file itself contains no numbered list of ten, so I could not compare it item by item to the grounder's wording. I checked each note's content against the code and the folds instead. No plan text contradicts them.

Advisories:
- Card :586 still says ":313-314"; it is prior text kept, and :611 carries the dated correction to :314-315/:316.
- Note 9 cites scripts/lib/maxbld-lineage.js:31. NOT_ASSESSED there holds INV-4 and INV-6, as stated.
- The card has two different numbers on purpose: 160,000 (:108, :415) is the lane's review-size stop, and 150,000 (:223, :621) is the Spec 133 byte stop. There is no conflict.

Verdict: PASS
Plan: task-130 sha256:8ccdc1bc16d7
