Checked by: Larch-Check-P5
Verdict: PASS

Plan file: `/Users/brettpreston_macmini/Buildo-wt-board/backlog/tasks/task-82 - 5.11-Speed-up-the-garden-suite-split-pass-scripts-lib-compute-maxbld-split.js-same....md`. Every line number below is a line of that file. I wrote nothing to disk and ran only `git show`, grep and Read.

## 1. TRIAGE phrases and what the surrounding text does

All 14 folds are PRESENT and DO what FOLDS.md asks.

| Fold | Phrase | Result | Plan line |
|---|---|---|---|
| F1 | "No case is dropped, and R3 is never built without its red" | PRESENT, DOES. The W2 STOP is at :269. The W5 estimate and STOP (N and k in red.out, the 18 ratio, 13 rows, the spy positive control) are at :275. | :269, :275 |
| F2 | "stays module-private and split.js:172's export line is unchanged" | PRESENT, DOES. The G2-through-chooseSplit text is written out in full. | :251 |
| F3 | "right after the suite_width_row read at split.js:152" | PRESENT, DOES. It covers the once-per-arm call, the allocation-only paths, the narrowed first-error order and the G4 mixed case. | :250 |
| F4 | "on the first l3Env call inside exprResult (rows.js:357)" | PRESENT, DOES. The R1 state, the throw-not-stored rule and the rowIds / settings overlay / read-only sharing / G3 text are all there. | :234, :241 |
| F5 | "The D65 candidate set is these same cases" | PRESENT, DOES. The replaced sentence is also done. | :301, :315 |
| F6 | "sha256 of the bytes after the BODY line is equal" | PRESENT, DOES | :296, :297, :305 |
| F7 | "stored-record read p95 against the card's 1 s" | PRESENT, DOES | :323, :365, :436 |
| F8 | "It changes nothing in this card: slicePart S2" | PRESENT, DOES | :420 |
| F9 | "The prereg carries no sha value, because none exists" | PRESENT, DOES | :343 |
| F10 | "never rewrites a record (nextRound, writeRecordExclusive, EEXIST)" | PRESENT, DOES | :351, :368, :450 |
| F11 | "every rule list is off at output, rule-lists.json output_off" | PRESENT, DOES | :361 |
| F12 | "W6. Catalogue reads once" | PRESENT, DOES | :271, :276, :280, :284 |
| F13 | "rewrite the dead cites on the card's AC and DoD lines" | PRESENT, DOES. The cite list and "Files lines are not touched" are present. | :335 |
| F14 | "round 228 is a free gap below them" | PRESENT, DOES | :120 |

The pile item has no phrase to check (see item 6).

## 2. Every part of every fold applied

- **F1:** both parts are applied, W2 at :269 and W5 at :275.
- **F2:** the S1 replacement is at :251. The Principles line now reads "no new export" (:164). The G2 bullet is rewritten (:280).
- **F3:** the single replacement sentence is applied (:250).
- **F4:** the R2 lead sentence is replaced (:234). The extra rowIds / overlay / shared-read-only bullet follows the piece list (:241).
- **F5:** the new D65 bullet follows D1 (:301). The sentence in item 2 is replaced (:315).
- **F6:** all three parts are applied. The header and BODY line are at :296. The body-sha equality replaces the whole-file rule at :297. The dump-split.cjs re-implementation text follows D4 (:305).
- **F7:** all three parts are applied. The closing-record sentence is at :323, the O3 addition at :365 and the section 9 table row at :436.
- **F8:** the RR-0271 text replaces "None new." (:420).
- **F9:** the prereg `expected_unchanged` text is replaced (:343).
- **F10:** all three parts are applied. The flags text is at :351. The section 7 line reads "mode value UNVERIFIED (read at step 3)" (:368). The first section 10 bullet says the same (:450).
- **F11:** the step 5 text is replaced (:361).
- **F12:** all five parts are applied.
  - W4 bound: :271
  - W5 STOP: :275 (rewritten by F1, and W4 refers to it)
  - W6: :276
  - G2 addition: :280
  - G5: :284
- **F13:** the new O1 (e) is placed after (d) (:335).
- **F14:** all six parts are applied.
  - (a) is at :120.
  - (b) is at :118 and :313.
  - (c) is at :336.
  - (d) is at :255 (see TIDY 1).
  - (e) is at :391.
  - (f) "STATUS: ready" is at :447.

## 3. Old replaced sentences

None remain. I grepped for each replaced sentence quoted in FOLDS.md. Every one returned 0 hits:

- "Correction to v1"
- "The two whole-file sha256"
- "Each .out file opens with the sha256"
- "ready (after O1)"
- "after the early return"
- "inside the arm loop"
- "165 equal rows"
- "That is why D1 to D6"
- "D1-D6 dump shas"
- "ratio is fixed in the plan"
- "None new."
- "exact flags are UNVERIFIED"
- "no new export beyond"
- "newest prereg shape"

The v2 W2/W5 "the case is dropped" sentences and the v2 "G2 cannot run on the parent" sentence are also gone.

## 4. Self-contradiction checks

- **(a) F2 and rowCandidateValues.** No text says the helper is exported, that a test calls it directly, or that split.js:172 changes.
  - :164, :251 and :280 all say module-private, "no new export" and "export line unchanged".
  - :188 says "No test pins split.js's export list". That is consistent.
  - :248 and :250 use the helper only inside chooseSplit.
- **(b) Drop rules.** None remain in the plan body. The only "dropped" hits are the six `folded` trace lines at :460, :466, :470, :476, :479 and :484, which quote the search phrase "No case is dropped". The STOP rules are at :269, :271, :275 and :276.
- **(c) Whole-file sha comparison.** None remain.
  - The prereg step 1 text at :343 says "body sha256 equals".
  - Section 5 at :297 compares only the body sha, plus the two script shas.
  - Section 9 at :430 says "the Files line" and has no sha text.
  - Two short phrases are loose: "dump shas equal" (:354, in a Spec-diff trailer) and "the equal dump shas" (:362). They are a body-sha abbreviation, not a whole-file comparison (see TIDY 4).
- **(d) O1 (a) to (c).** Marked done at e392a09fe, with "Only (d) and (e) remain" (:336).
- **(e) Files lines.** The Description Files line (:73) and the plan's last Files line (:441) are identical. Both hold the same six paths:
  - scripts/lib/compute/maxbld/rows.js
  - scripts/lib/compute/maxbld/split.js
  - src/tests/steps/compute_maxbld_scenarios/increment5-split-speed.logic.test.ts
  - scripts/analysis/bylaw-validation/coa-expected/prereg-MB-114-1.json
  - docs/reports/panels/MB-114.json
  - docs/reports/loop-records/1/round-87.json

  `grep '^Files:'` on the folded card and on the 08fdb26ce card gives the same two identical lines. The folds did not change either. The FOLDED header says so (:105).

## 5. Orchestrator consistency edits

- **G2 bullet (:280).** It agrees with F2. It runs through chooseSplit with a passthrough spy and compares against separate one-row calls. The F12 clause is appended verbatim in substance. It does not go beyond the grounder.
- **"G2 has no meaning on the parent ..." (:281).** This replaces v2's "G2 cannot run on the parent: it calls the new helper". The reason changes because the helper is private. The sentence is a necessary consequence of F2 and keeps the v2 rule that W3 carries the red. It agrees, and goes slightly beyond the grounder's wording.
- **FOLDED header paragraph (:105).** It goes beyond the folds but changes nothing in the plan. Its counts match TRIAGE-PLAN.md: 52 folded and 1 piled, which is 53 lines. It says the Files line is unchanged and explains that the old F-labels refer to round 1.
- **Plan id (:108).** "PLAN-82-v3 ... Was PLAN-82-v2" is a pure id and provenance edit. It agrees.
- **Beyond the brief:** the trailing "Plan review round 1: 52 folded ..." block (:458-485) was not listed in your brief. See TIDY 3.

## 6. Pile item

The pile item (integration#6) has a reason in TRIAGE-PLAN.md: "the no-new-literal limit of the plan already forbids what the two directory-scan tests ban, so no plan step is owed". The plan's "No new string or number literal" limit is at :225, and the plan carries no edit for it. FOLDS.md says the same ("no plan change"). OK.

## TIDY (not blocking)

1. :255 keeps a leftover from the replaced v2 sentence. After F14 (d) it repeats itself: "...which moves table_version (generate-bylaw-layer2-input.mjs:40). It lives under scripts/analysis/bylaw/**, which moves table_version (generate-bylaw-layer2-input.mjs:40)." Delete the second sentence, from "It lives under" to the end of the line.
2. :288 says "refuses with W1 to W5 red". F12 added W6, which is also red on the parent. Change it to "W1 to W6 red". Section 4's header at :265 already covers W6 by saying "each records the parent count".
3. The trailing block at :458-485 was not in the folds. It lists 27 of the 52 folded findings. Its phrases are cut at about 20 characters ("folded every rule list is o"). It is labelled "round 1", while :108 says the review is "redone in full". If check-lane-close or another gate parses these lines, confirm the format. The block is outside the plan text, so it is not a contradiction.
4. :250 now ends with "It passes the values to candidateDepths as a required sixth argument ...". The F3 replacement ends with the G4 sentence, so "It" refers to the helper only by inference. Suggest "The helper's values are passed to candidateDepths ...". Separately, :354 and :362 say "dump shas equal". "dump body shas equal" would match F6.
5. :336 correctly marks the :70, :142 and :143 numbers in :329 as stale, but :329 itself still reads "(Description :70 ... READ FIRST :142)". That is fine, because (b) is marked done.

Plan: task-82 sha256:5fbddac7b0a4
