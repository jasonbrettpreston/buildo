# Fold check: task-489 plan review, round 1
Checked by: Spruce-Check-K2
Lane: mcreport489

1. PASS (one caveat). The grounder lists 22 CONFIRMED ids: plan-error-paths 1-2, plan-ux 2, integration 1-8, reality-check 1-4 and 9, regression 1-5 and 7. TRIAGE-PLAN.md has exactly 22 folded lines for them. All 22 quoted phrases are present word for word in the card. Each also sits in the card's "Folds from plan review round 1" block (now lines 462-483). Nine phrases match in the plan body only apart from case or verb form, so a case-sensitive grep finds them only on the fold line:
   - plan-ux#2: body line 411 reads "The default built is the plain form".
   - integration#4: line 110.
   - integration#7: line 302.
   - reality-check#1: line 148.
   - regression#1: line 220.
   - regression#7: line 262.
   - regression#5: line 329 reads "the lane also reviews the diff of each golden and the landing sample", not "review the diff of ...".
   Nothing is missing. The caveat is that the quote lock is satisfied by the fold block itself for those nine.

2. PASS. Each of the 22 folds is applied in place and nothing beyond what the verdict asked.
   - is_irregular and zoning_is_ambiguous CASE reads: lines 139, 143, 147-156, 220, 223-233.
   - Helper: lines 196-199.
   - Plain exception number: Description line 28 (no "int" left), table line 142, lines 411-412. The int rule is mentioned only to say why it is not used.
   - FACT_COLUMNS +7: line 230.
   - Spec-diff trailer: line 287, and the Spec 100 note: line 289.
   - Heart cites :23 and :30: line 110 and trap 8 (line 444).
   - Phone tests and test:ci: lines 279-281.
   - Seed writes four files: lines 302-306.
   - Golden review step: line 329.
   - Heart comment intent facts: lines 187-194.
   No old contradicting text remains for any of them.

3. PASS. Every cited code line reads as the plan says.
   - load-parcels.js:412 `frontageM = dims ? dims.frontage_m : null`. :427 writes frontage_m. :436 `is_irregular: dims ? dims.is_irregular : false`.
   - enrich-parcels.js:413 writes ba.zoning_base_source_id. :416 `COALESCE(ba.zoning_is_ambiguous, false)`. :390 is the base_agg source id, NULL when no base row matched.
   - format.ts:25-34 `grouped` puts a comma every three digits. :58-59 is the int rule. :79 is yes_no. :80 is text (a non-empty string shown as stored). :69-72 is the ruled dash.
   - types.ts:20-22: favourite is `z.string().min(1).max(OPTION_ID_MAX).nullable()`, required and strict. So `value === '' ? null : (value ?? undefined)` refuses null, missing and non-string values.
   - ReportPage.tsx:23 is the ReportHeart type. :30 is `value={on ? '' : s.id}`. The comment is :10-13.

4. PASS.
   - The two CONFLICT ids (plan-error-paths#3, reality-check#5) carry ruling:RR-0746 in TRIAGE-PLAN.md lines 23-24.
   - MORNING-DECISIONS.md:3869 reads "1 yes 2. reco approved", under the RR-0746 heading at :3868.
   - decision-343 exists, quotes the words exactly and cites :3869.
   - The plan says no more than item 1 ruled: the stored Yes or No shows now, the limit is written down (section 2, lines 161-164), a later card is named (line 429).
   - Item 2 of the ruling (task-495) is not pulled in.
   - A grep of the final card finds none of "pending the operator", "put back", "if he says no", "what a no would change" or "open for".
   - The remaining mentions are all ruled:
     - Description lines 29 and 64 state the ruling.
     - Lines 102, 125 and 144 say RULED.
     - Section 9 is headed "none is open" (line 405).
     - Line 406 says RULED yes.
     - Line 407 is headed "The question as it was asked (answered yes, RR-0746)".
     - Line 417 (queue row) says "ruled yes by the operator (RR-0746)".
     - T4 line 231 now reads "on_policy_road only, ruled by the operator, RR-0746".
   - Line 429 says the later card "needs the operator's word". That is about the later card, not this question.

5. PASS. None of the 15 rejected ids is among the 22 fold lines. Their subjects (live mount comment, empty exception, repeat PATCH, dash explanation, why key, label copy, contract cites, factory row, inventory file) are not added as work. One note: line 434 names integration#9 as "rejected; no test pins them". It adds no work, and lists a stale-cite item under "Not built here". Harmless, but it records a rejected finding.

6. PASS. The Files line (Description line 40 at the first read, line numbers after the front matter grew by 6) is plain comma-separated paths. It covers everything the plan changes: the card, prereg, MF-106.json, the heart files, the seed, decl, presentation, report-page.json, page-text, descriptor, census, schema.md and sample, read-stored, ledger, registry, Spec 55, the landing sample, both fixture directories, factories, all 9 pinned tests and admin-report-preview-live. The two inventory files are off it, and the stated reason holds.
   - report-fields.mjs:36 `DECL_PATH = 'scripts/surfaces/_schema/report-fields.decl.json'`.
   - :93-131 read only that decl, vocab.json, the lineage snapshot, logic_variables.json and witness traces.
   - The S-001 comment at ~469-473 says S-001 is no longer declared and the arm is skipped when the decl names none.
   - So report-v2.decl.json is not an input, and the "joins by dated note if drift" rule is sound.

7. PASS. The Known traps line is at the head of the plan ("Known traps: Spec 137 §7.6 sha256:dd765dcdab10"). The Known traps block is at lines 436-450, traps 1-14. Traps 2, 4, 5, 7, 8 and 13 are updated for the folds. I did not recompute the sha256.

- Re-read at board commit 8ecc1c71a: the card was re-read with the Read tool and checked by grep.
  - The posted round block (card lines 485-498) agrees with TRIAGE-PLAN.md and the grounder.
  - Its header "22 folded, 0 task, 2 ruling, 0 wontfix, 0 pile" matches TRIAGE-PLAN.md (22 folded lines, 2 ruling lines).
  - It lists 13 ids, which are all the HIGH or MED outcomes: plan-error-paths 1 (HIGH, folded), 2 (HIGH, folded), 3 (MED, ruling RR-0746); plan-ux 2 (HIGH, folded); integration 1 (HIGH, folded), 6 (MED, folded); reality-check 1, 2, 3 (HIGH, folded), 5 (MED, ruling RR-0746); regression 1, 2 (HIGH, folded), 3 (MED, folded).
  - Each listed id's outcome and phrase prefix match its TRIAGE-PLAN.md line. Each severity matches the grounder text. The two ruling ids carry no severity word in the grounder lines, so their MED comes from the seat or lens severity.
  - No HIGH or MED outcome is missing. The remaining 11 folded ids are LOW or NIT, absent from the block as designed (PLAN_FOLD, check-lane-close.mjs:185-187), and all are in TRIAGE-PLAN.md.
  - The five References in the front matter (GROUNDER-PLAN, TRIAGE-PLAN and the three seat files) are present.
  - The Implementation Notes dated note is unchanged.
  - Items 1 to 3 and 5 to 7 are unaffected by the edits, apart from line numbers.

Verdict: PASS

Plan: task-489 sha256:aa43276b34a6
