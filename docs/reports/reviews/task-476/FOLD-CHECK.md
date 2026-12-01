# Fold check: task-476 plan, round 1 folds

Checked by: Ledger-Fold-A7
Verdict: PASS

A builder reading top to bottom would build the right thing. The new "READ FIRST: what is void in the text below" section (card line 54) states my three fixes as rules that win over the older text. The older sentences are left below it and declared void. Nothing must be rewritten before launch. Two advisories are at the end of item 6. This is read-only again; I wrote nothing. The earlier /tmp/x file is still unexplained and probably not mine.

Item 1. I took every distinct folded:"<phrase>" in docs/reports/reviews/task-476/TRIAGE-PLAN.md. I ran a fixed-string grep for each against the whole plan (card lines 53-510). All appear literally with exact characters and capitals; none is missing. The 15 pile: entries carry no phrase check.

Item 2. Folds 1 to 20 on the card are word for word the numbered lines of FOLDS.md: 20 of 20 match. QA to QD diff empty against QUESTIONS.md. Nothing was dropped, softened or changed. The orchestrator's note (card line 421) that task-486 takes MF-108 is intact.

Item 3. Both Files lines are identical to each other. They end with src/tests/maxbld-resend.infra.test.ts, then scripts/surfaces/_schema/surface-rule-map.json. surface-rule-map.json exists. maxbld-resend.infra.test.ts does not exist yet; fold 7 names it as the new file this plan creates. The other absent paths are also named as new: prereg-MF-105-1.json, docs/reports/panels/MF-105.json (both Commit 0) and mobile/__tests__/confirmScreen.behaviour.test.tsx (Commit 4).

Item 4. The operator's answers are written truthfully, and the new READ FIRST section keeps them so.
- RR-0661 for O1, Q1, Q2, Q3, Q5, Q7 and Q8 matches MD:3375-3377.
- RR-0662 item 2 for QA is Continue to /terms-accept?redirect=/subscribe for now, until the RR-0594 server check exists.
- RR-0662 item b for QB is label Search an address, target MAXBLD_POST_LOGIN.
- The earlier overreach is fixed. READ FIRST point 2 now says "QC and QD were not put to him; their built defaults stand." The RR-0662 block's own sentence "QC and QD keep their built defaults." (line 415) is also not a ruling, but READ FIRST point 2 qualifies it.
- Line 515, the dated note in Implementation Notes, still holds only the header and his verbatim words. This is minor and not a ruling claim.

Item 5. TRIAGE-PLAN.md has exactly six ruling:RR-0662 lines: inc-1-2#2, mobile-98#1, ms-1-2#1, regression#1 (QA) and ms-1-2#3, regression#9 (QB). The plan states the ruled behaviour in READ FIRST point 1 and in the RR-0662 block.

Item 6. I judged each earlier problem against the void list.
- Fix 1 is complete and exact. Point 1 names the four stale sentences: "they wait for the operator", fold 1's "Q4: see fold 3 (built default differs)" and "Q6: see fold 4", the heading "(each default is built meanwhile)" for QA and QB, and QA's "Built meanwhile: Continue goes straight to /subscribe with no terms hop". It also gives the built target. The CONFIRMED_CONTINUE_TARGET value is stated, and the Password saved target is MAXBLD_POST_LOGIN.
- Fold 3's own sentence "Built default: Continue goes straight to /subscribe with no terms hop" is not named by quote. It is covered by the RR-0662 block's supersede statement and by point 1's value for the constant, so this is enough.
- Fix 2 is covered. Point 3 voids "the Commit 1 sentence that a generic error reads sent", "always returns" sent and "one outcome ok true always". That is the Section 5 line "resend success, generic error and over_email_send_rate_limit each read {code:'sent'}" plus lines 192 and 210. Point 3 also states the rule: a transport or 5xx failure returns code error, starts no hold and shows no spam line.
- Fix 3 is covered. Point 4 voids "HELD for operator item O1", R7 and the O1 default. It moves the icon name, the banner icon and the new-name-renders test to commit 2. It leaves commit 6 with only the FE-62 note in Spec 135 and the regenerated Spec 136, waiting on task-480 and task-484, not O1. The old Section 5 Commit 6 test lines are not quoted, but "the test that the new name renders are in commit 2" is unambiguous.
- Point 5 voids Commit 0's "Next free id to MF-106" and states the larger-value rule with MF-106 and MF-107 for task-484 and MF-108 for task-486.
- Advisory 1: Section 6 lines still say "one outcome for every address" for Resend. Fold 12 reads as the same rule (every GoTrue answer reads sent), so there is no conflict.
- Advisory 2: QB's "Option: target /parcel-tool as built" is now moot, and the Q6 default A at section 13 is replaced by fold 1.

Item 7. This card is MF-105 in the Files line, Commit 0, "Claim MF-105", READ FIRST point 5 and fold 5. The task-486 = MF-108 note is at line 421 and again in READ FIRST point 5.

Plan: task-476 sha256:5bf7ff3b82a7
