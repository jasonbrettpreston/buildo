Checked by: Wren-Check-K4
Verdict: PASS

Note: two small tidy edits recommended, listed at the end; neither is a contradiction of a fold.

1. The 12 folded lines. All 12 quoted phrases are PRESENT in the task text and all 12 DO what the grounder asks.
- plan-error-paths#1, "pre-fold check greps every running lane's review inputs for the two new globs": PRESENT, DOES. It sits in section 6 step 4 (plan line 163) with the grep -l command, the running-lanes-only rule, the refuse-on-hit rule and the saved output. It is not repeated in section 8; see point 2, F4.
- plan-error-paths#2, regression#2 and reality-check#2, "what proves a record when the comparison does not run": PRESENT, DOES. Lowercase in the 3.B comment line (plan line 115). Capitalised in section 2 (plan line 60). Both say what proves a record in CI: shape and hash, bound inputs and decision for the newest record, add-only for all.
- plan-error-paths#4, "the page canary matches the command without the line continuation": PRESENT, DOES. It is in the T5 code comment (plan line 102). The regex is `/^[ \t]*node scripts\/analysis\/rule-lists\.mjs page --check\b/m`, with no `&&` and no continuation. The write-instead and comment-out defects are kept (plan lines 103 to 104).
- integration#1 and reality-check#3, "the four review inputs of task-476 are committed (2a46e4395)": PRESENT (twice, plan line 183), DOES. "untracked" is gone and the lane read is now d82478cb0.
- integration#2 and reality-check#1, "the newest record only, for the cases the run covers": PRESENT in section 2 (plan line 57) and in the 3.B comment line (plan line 115), DOES.
- integration#5 and reality-check#4, "head today is 566d31a4b, one task-file commit after 9c53e65cb": PRESENT (plan line 5), DOES.
- reality-check#5, "the compare loop is :307-331, its push :328-329": PRESENT (plan line 57), DOES. The 3.B line also cites :307-331.

2. Folds F1 to F5.
- F1a (section 2): applied. Departure: the grounder's "called at commit (gate.mjs:280) and at push and CI (gate.mjs:481)" became "The arm is called at commit, push and CI" with no cites (plan line 60). The loop-gate-eval cites :39 and :287 are kept. The meaning is unchanged. The cites remain in the section 3.B comment line? No: the grounder's own replacement text for that line also dropped them, so this matches the instruction.
- F1b (3.B comment line): applied word for word (plan line 115). The builder instruction is reworded but keeps the meaning (plan line 116). It says to read externalArmLines first and state only what the code shows, and the T4 title still says "does not claim a byte-for-byte rebuild".
- F1c (section 8, "The check is not a rebuild"): applied word for word (plan line 194).
- F2: applied with one small departure. The grounder's "so 476 would redo round 1" became "so 476 would redo its round" (plan line 183). The meaning is the same. The Lanes-read line now has (d82478cb0).
- F3: applied word for word (plan line 5).
- F4: applied in section 6 step 4 only. The grounder also wrote "and the section 8 task-476 rule gain". Section 8 has no pre-fold grep text; the nearest line is "this card's work folds only after task-476 closes". This is a small omission, and the section 6 text is enough to make the check operative.
- F5: applied. The regex and the sentence are both present, as a code comment (plan line 102).
- The FOLDED header paragraph (plan lines 1 to 2 of the plan) says "12 folded, 2 piled, 12 rejected". That matches TRIAGE-PLAN.md (12 folded, 2 pile), and 26 minus 14 is 12.

3. v1 against v2. A line diff of the plan body (plan text only) shows these changed lines.
- Planner and Plan id lines: now PLAN-490-v2, and the FOLDED header is added. This is bookkeeping and is not F1 to F5.
- v1 line 4: Head read (F3) and the lane sha afe1095c8 changed to d82478cb0 (F2).
- v1 line 56: replaced (F1a).
- v1 line 59: replaced (F1a).
- v1 line 101: the regex changed, and the F5 sentence is added.
- v1 line 114: replaced, and the builder line is added after it (F1b).
- New line after v1 line 159: the pre-fold grep (F4).
- v1 line 180: replaced (F2).
- v1 line 191: extended (F1c).
- One blank line appears at the end of the plan.
Nothing falls outside F1 to F5 except the Plan id and FOLDED header lines.

4. Consistency after the folds. The old phrases are all gone: "afe1095c8", "untracked", "loop-gate-eval.mjs:20", ":307-330" and the old `&& \\$` regex. Nothing in section 4 or the acceptance criteria uses the old regex. There is no sentence that says "not run in CI" as the only CI statement. There are three loose leftovers.
- Plan line 87, the T4 title: "the loop gate compares each record case with a fresh run".
- Plan line 74, the header comment clause for :148: "the loop gate's per-case fresh-run comparison".
- Plan line 113, the :9 text: "proves case by case against a fresh run of the scorer".
These now overclaim a little, because the comparison covers the newest record only and does not run in CI. They do not contradict a fold, and the 3.B line states the limits precisely. A tidy is recommended below.

5. The new comment line (plan line 115).
- It has no double quote inside. I extracted it and wrapped it in double quotes, and JSON.parse accepts it (1491 characters).
- The Files line is exactly `scripts/analysis/rule-lists.json, src/tests/backlog/rule-lists-table.logic.test.ts` (card lines 21 and 264).
- The acceptance criteria #1 to #3 agree with the folded plan. No criterion mentions the regex or per-case wording.

6. The two piles. Both reasons are sound.
- integration#3: the 3.B line now names src/tests/mcbylaws-loop-gate-eval.logic.test.ts:1063-1076 "(got_sha and status)". The cited test at :1063 does check got_sha, and its block mentions status. The T4 canary is the wiring check only.
- regression#4: src/tests/backlog/rule-lists.logic.test.ts:382 runs `resolve --files <page>` and expects status 0. The exempt branch at scripts/analysis/rule-lists.mjs:278 resolves an exempt path with no error. So the page becoming exempt keeps that test green.

Recommended tidy edits (optional):
a. Plan line 87: change "compares each record case with a fresh run" to "compares the newest record's covered cases with a fresh run".
b. Plan lines 74 and 113: change "per-case fresh-run comparison" and "case by case against a fresh run" to "newest-record fresh-run comparison".
c. Section 8, task-476 bullet: add "Before the fold, run the pre-fold check of section 6 step 4."

Plan: task-490 sha256:7e33187fa3fc
