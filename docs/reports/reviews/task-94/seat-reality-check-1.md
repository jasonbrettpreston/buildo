# Seat: reality-check: task-94 plan (PLAN-94-v1)
Saved by: the orchestrator, from the seat's hand-back message, verbatim. The seat ran as a read-only agent and wrote no file in the repo; no word of the findings below is the orchestrator's.

Overall: the three notes are true. I found no CRITICAL or HIGH problem. The Q-MF7 text is reproduced faithfully, and the Q-4 reading matches Spec 131:78. I did not look for the unreadable-env-file or runner items and did not touch them.

### reality-check#1 MED: N1 says "after MB-35/MB-38" but never notes that MB-38 is now WAITS MB-46, and the EI-D4 ruling puts the rows at MB-38/MB-44
Evidence:
- ~/Buildo-scratch/mcfrontend/CARD-Q-FE.answered.md:76: "the CoA catalogue rows come after MB-35/MB-38, with the u fit (M-70) as their entry condition". N1 reproduces this faithfully.
- .cursor/MCBYLAWS-QUEUE.md:737-738: "MB-38 Shadow and switch-over, groups 1–4 — WAITS MB-46", "Status: WAITS · since 2026-11-17".
- mcbylaws/sources/cards/CARD-COA-TIER-PLACEMENT.answered.md: the field is declared now and reads not_evaluated "until the M-65 u fit lands at MB-38 / MB-44".
Why it matters: a reader of the note alone sees "after MB-35/MB-38" and cannot tell that the earliest entry point is gated on MB-46. Q-MF7 says MB-35/MB-38 and EI-D4 says MB-38/MB-44, so two rulings give different anchors with nothing joining them.
Smallest plan change: add one clause to N1: "MB-38 currently WAITS MB-46 (Q:737); EI-D4 (2026-11-12) names MB-38/MB-44 for the u fit." Add `MB-38` and `MB-46` to the (c) string checks.

### reality-check#2 LOW: N3 states "one quantity, two names" as fact, but the two are only plausibly the same
Evidence:
- CARD-COA-TIER-PLACEMENT.answered.md:3 and :12 describe `<building_type>/coa_gfa_max_m2`, a per-building-type Layer 3 catalogue row.
- S78:1234 describes `coa_gfa_sqm` as a per-scenario registry row computed as "AOR(s) × u_form". It is computed per lot and scenario, not stored per building type.
- scripts/lib/maxbld-coa-tier.js:78 has `out.coa_gfa_sqm = r.gfa;`, so the name is live in code. `coa_gfa_max_m2` appears in no code, seed, migration or catalogue (only the card, task-94, plan-import, and the review folder).
Why it matters: "one quantity" is the planner's reading, not a ruling. The plan's own premise 3 says Q-COAN, which decides the name, is open. N3 does hedge ("This note renames nothing"), but the identity claim is still stated flatly.
Smallest plan change: reword to "is read as the same CoA size ... (orchestrator reading; Q-COAN open)". The `coa_gfa_sqm` name stays: it is stored in code today and the catalogue has no `coa_gfa_max_m2`.

### reality-check#3 LOW: the stale-suite hit list is incomplete; the same sentence sits in a second place
Evidence:
- .cursor/maxbld-fold5-compliance-2026-10-18.md:55: "The suite has no CoA figure, and `coa_gfa_sqm` covers the main building only."
- docs/specs/01-pipeline/131_lot_configuration_policy.md:77 is the LC-49 row and is followed by the :78 note, so it is fine.
- The only other hit is S78:1241, which the plan covers.
Why it matters: the planner left fold5 out knowingly and said so in §5. A reader grepping "no CoA figure" will hit a dated compliance snapshot with no pointer. This is minor because the file is dated 2026-10-18 and is a record.
Smallest plan change: leave fold5 untouched, but put it in the N2/Q-4 task-file summary as "known stale snapshot, not edited". Nothing is needed in the test.

### reality-check#4 LOW: the red test pins strings, not the stale-contradiction fact
Evidence:
- Plan §3 commit 1: the (b) checks look for the "Dated note 2026-11-30 (M-246, prior text kept; task-94" prefix and the (c) word lists.
- The host file src/tests/spec-notes-1b.logic.test.ts:7 states the same pattern: "Each case pins one confirmed stale line to the dated note".
Why it matters: the test does fail before and pass after, and it fails for the right reason, because the note is absent. It also guards that prior text is kept (check a), which is the real value. It cannot catch the note drifting from the ruling. That is acceptable for a records-only card, and it is consistent with task-444.
Smallest plan change: none required. Optionally add to the Q note check that `ONE-SITTING.md` and `Q-COAN` are named, so a later reader finds the open question.

### reality-check#5 LOW: N2 repeats "the suite columns carry none" inside the quoted stale phrase
Evidence: S78:1241 reads "no CoA figure: `coa_gfa_sqm` covers the main building only; the suite columns carry none (RULED, LC-49)". S78:1203-1205 gives the suite columns `suite_coa_gfa_sqm`, `suite_coa_increment_sqm` and `suite_coa_status`.
Why it matters: the row is stale, and N2 states the current rule correctly, including that `coa_gfa_sqm` still covers the main building only. The only exposure is that the note appends rather than strikes, which M-246 requires.
Smallest plan change: none.

## Confirmed true (no change needed)
- Q-MF7 text, line, operator quote "Q-Mf7 a." and the "dated queue note is owed" wording are exact. REPORT-LAYOUT-v2:137 also names it. Q-MF7 is not yet recorded in the queue.
- NOT-DOING-coa-ufit (Q:1386-1387) exists as the plan describes. Q-COA is absent from MORNING-DECISIONS.md (grep returned nothing). RR-0607 (:3120) is the go-ahead, and nothing in MORNING-DECISIONS un-drops the u fit. The plan is right that nothing is un-dropped.
- S78:1249 and S131:78 already carry the Q-4 amendment; S78:1241 is the only stale row in Spec 78.
- Operator question 1: I found no answer anywhere. The ONE-SITTING.md:35 question 20 is still a reading, and the plan's option A is sensible.

## UNVERIFIED
- Whether `coa_gfa_sqm` is a stored DB column. It is a code and lineage field and is in the schema JSON, but I did not search migrations beyond the `max_newbuild_coa_gfa_sqm` and `opt_coa_gfa_sqm` hits. I did not check scripts/seeds/bylaw/layer3-catalogue.json for CoA rows.
- Whether any November ruling between RR-0575 and RR-0609 touches CoA. A grep for "CoA" with suite or garden in MORNING-DECISIONS.md found no hits for these, but I did not read the entries one by one. I did not find the CoA-notice garden-suite placement ruling.
- Whether the pre-commit hooks pick up the red test or reject a Record line under a Not doing row. I did not run anything.
