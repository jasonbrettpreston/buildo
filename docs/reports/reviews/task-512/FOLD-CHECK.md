# Fold check: task-512 plan (PLAN-512-v4, round 2)

Checked by: Dunlin-Rule-P512b

Verdict: PASS

plan-compliance-inc-7#1 OK (FOLD A: "There is no arm B on this card" in section 8, P5)
plan-compliance-inc-7#2 OK (FOLD A)
plan-compliance-mobile-90#3 OK (FOLD A)
plan-compliance-ms-7#1 OK (FOLD A)
plan-compliance-plan-protocol#1 OK (FOLD A)
plan-compliance-step-132#1 OK (FOLD A)
plan-compliance-mobile-98#1 OK (FOLD B: "taken after prebuild, after pod install and after the build of step 5" in section 9 step 4)
plan-compliance-mobile-98#2 OK (FOLD B: "which is on a supported line (22.13 or newer on 22")
plan-compliance-mobile-99-p1#2 OK (FOLD C: "the orchestrator writes it with the parcelSearch line (RR-0694) before the close" in section 2)
plan-compliance-ms-7#5 OK (FOLD C)
plan-compliance-plan-protocol#2 OK (FOLD C)
plan-compliance-surface-136#2 OK (FOLD C)
plan-error-paths#1 OK (FOLD D: "the three sha256 it prints equal the S1 record" in C3)
plan-error-paths#2 OK (FOLD D)
plan-ux#2 OK (FOLD E: "farthest glyph corner (half-width and vertical offset taken together" in C2)
plan-compliance-inc-7#3 OK (ruling:RR-0385)
plan-compliance-ms-7#2 OK (ruling:RR-0385)
plan-compliance-step-132#2 OK (ruling:RR-0385)
plan-engineering-eng-all#2 OK (ruling:RR-0385)
plan-error-paths#4 OK (ruling:RR-0385)

Structure checks: git show 32fc04925 changes the card in 25 insertions and 7 deletions: the v4 head lines, the five replacements exactly as ruled in GROUNDER-PLAN.md, and the new Folds of round 2 block in section 12; no other plan line differs. The six fold phrases are found verbatim on the card.

Plan: task-512 sha256:7c9f8ac591b4
