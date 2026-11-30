# Seat: regression: task-74 plan (PLAN-74-v1)
Saved by: the orchestrator, from the seat's hand-back message, verbatim. The seat ran as a read-only agent and wrote no file in the repo; no word of the findings below is the orchestrator's.

I read the plan whole and the code and specs it touches. Nothing was run and nothing was written.

### regression#1 HIGH: the plan reads "no number" as also removing lot.size and sheet.record, and that undoes a pinned R-2 behaviour
Evidence:
- src/tests/admin-report-preview-live.logic.test.ts:382-399 (R-2): "every option carries the reason and its sentence; no number is sent". The same test then expects `Object.keys(response.values)...toEqual(['lot.size', 'sheet.record'])`. In R-2, "no number" meant no option numbers, and the lot's own size stayed on the page.
- decision-37 says only "show the 'Not yet evaluated' state with one closed reason and no number". The operator's words are just "ONE-13 a".
- The plan's own earlier lens already flagged this: docs/reports/reviews/task-74/FINDINGS-PLAN.md, plan-compliance-inc-1#1 (HIGH). It says the pasted ruling names no lot-size suppression, and that inc-1 records F2 as "AVAILABLE ... BUILT".

Why it matters: this removes a customer-visible lot size that was deliberately shown on not-evaluated lots. The plan's OFF list calls the R-2 test "green unedited" only because every golden lot is inside the window, so the test would never exercise the new behaviour.

Smallest plan change: ask the operator whether "no number" includes the lot's own size. Until he answers, drop L3 and keep lot.size and sheet.record. For an out-of-window lot this would show the implausible size next to "Not yet evaluated". If L3 stays, record his words as a pasted ruling in commit 0.

### regression#2 HIGH: "the lot-size reason wins" (question 1 A) overwrites specific closed reasons on lots that are already not evaluated
Evidence:
- project.ts:250 sets `reason: shownAs === 'not_evaluated' && noEngineRows ? NOT_IN_ENGINE_POPULATION : null`.
- project.ts:259-260: `const reason = options[b.section]?.reason ?? (r && r.status === NOT_EVALUATED ? r.reason : null)`. The producer reason is read first and the stored row's reason is the fallback.
- Today, a gated or part-stored lot that is out of window shows its stored sentence. report-presentation.json has `no_existing_house`, `exception_not_authored`, `needs_user_input:semi_lot` and `coa_factor_unfitted`.
- The semi_half state (presentation.json:157-163) uses `headline_closed_reason: "not_evaluated:needs_user_input:semi_lot"` and a prompt. The sentence is "Enter your house details to see renovation options".
- The plan's L5 and Q1 A override these.

Why it matters:
- Customer-visible text changes for lots that are already not evaluated. An out-of-window semi lot loses its prompt and the "no existing house" sentence.
- Admin counts by reason shift. The no-rows reason `not_in_engine_population` moves to `lot_size_implausible` on about 6,200 lots. The plan says nothing about this.
- The plan says "nothing else changes", and that is not true for these lots.

Smallest plan change: add a sentence that says so. Add a test that pins the reason precedence on gated and part-stored out-of-window lots. Name the shift in the commit 0 prereg ("expected moves"). Or take question 1 B for lots that already carry a stored reason.

### regression#3 HIGH: L6 shows options that are hidden today (not_permitted, not_applicable, not_buildable) as "Not yet evaluated"
Evidence:
- report-presentation.json:77-81: `"hidden": ["not_permitted","not_applicable","not_buildable"]`.
- project.ts:244: `if (!gated && status !== null && HIDDEN_STATES.includes(status)) shownAs = 'hidden'`.
- The plan's L2 says `hidden` is empty.
- Spec 126:63 lists "not_evaluated and not_modelled always shown, never hidden", and does not list hidden statuses. Hiding them was the MB-93 design, in commit 7833f5a95: "hidden statuses hide".

Why it matters:
- A lot where a type is stored as not permitted would show a card reading "Not yet evaluated" for an option the engine decided is not allowed. That is a false statement, and it widens what the customer sees.
- This is the same point as plan-compliance-inc-1#2.

Smallest plan change: keep hidden options hidden. Order the rule as gated, then hidden, then lot-size on the remaining options. Only options that would have been shown, or are already not evaluated, become `lot_size_implausible`. Drop L6 or flip it to "stays hidden".

### regression#4 MED: the admin lineage flag keeps its meaning, but the plan leaves "banner" and the seed text stale
Evidence:
- project.ts:304 `lot_size_implausible: lotSize !== null && (...)` was added in 7833f5a95. The commit message says "the implausible lot-size flag (D-7 a)" and "Not here: the page live mode, banner... the customer route".
- project.ts:87 says "outside them the banner flags it".
- The only reader I found of the flag is src/tests/admin-report-preview-live.logic.test.ts:463. The flag is also asserted in the pinned-window tests and carried by src/lib/parcels/tracked.ts through Lineage. I found no exporter and no admin page that reads it.

Why it matters:
- Showing numbers on out-of-window lots was an interim scope fence ("not here: the customer route"), not a ruled choice. The plan is right to reuse the flag unchanged, and I found nothing else that depends on its meaning.
- The plan updates the project.ts:87 comment only implicitly. The seed descriptions at logic_variables.json:8197 and :8207 still say it "sets the admin lineage flag" (question 4).

Smallest plan change: edit the :87 comment in commit 2. Take question 4 A, or record a defer in commit 0.

### regression#5 MED: no validator rejects a missing lot.size, but a missing value renders as a dash
Evidence:
- src/lib/surfaces/report/core.ts:529-531: `const v = values[p.key]; if (!(v === undefined || v === null || typeof v === 'string'))` is only an error for non-strings. Line 531 gives `text: typeof v === 'string' && v !== '' ? v : dash`.
- tracked.ts:117 picks only options with `shown_as === 'shown'`. With every option not evaluated, a Tracked Lots row gets null option fields. That matches the intent.
- I found nothing in src or mobile that treats `lot.size` or `sheet.record` as required.

Why it matters: a required-field rejection is unlikely, but the page header shows "—" where the size was. That is a visible change, and L7 should assert it.

Smallest plan change: add a dash assertion to L7. Check that the tracked row for an out-of-window lot is null-fielded.

### regression#6 MED: the restamp is kept honest in a separate commit, but only if commit 1 carries nothing else
Evidence:
- The fingerprint check is src/tests/surfaces/report-golden-parity.logic.test.ts:77-83. It checks the response_fixture hash and the input-file hashes.
- The task-411 precedent is f00af29ed. Its proof file docs/reports/red-evidence/task-411/restamp-fingerprint-only.txt shows "105 files changed, 210 insertions(+), 210 deletions(-)" with fingerprint-only hunks.
- MF-20 7b152d7e1 used the same wording ("fingerprints only"). That commit also added 8 new goldens, so "restamp only" was not exclusive there.
- The plan puts the registry edit, the capture runs and the proof in commit 1, and the projection in commit 2.

Why it matters: the split is good, since commit 1 changes no projection output. The restamp is only honest if the proof diffs the goldens against the commit's parent and shows only fingerprint lines. It is also not strictly true that the 105 goldens are untouched in commit 1: the registry content change is itself the hash input.

Smallest plan change: make the proof file diff the goldens only (`-- src/tests/fixtures scripts/surfaces/parcel_product`) with "other than fingerprint lines: 0". Add a step that compares the response_fixture and tree sections byte-for-byte. Re-run the capture after task-474 folds, as the plan already says.

### regression#7 LOW: the reason list is closed by convention, not by an enum or a count pin
Evidence:
- report-presentation.json:21-27 is a plain map generated from seed-report-v2.mjs.
- I found no "N reasons" pin in src/tests or scripts.
- The handbook's one-message-node rule and fe.35 cover the lifecycle loading tree. fe.35 concerns the loading state and does not touch option panel reasons, so it is not affected.
- The closed list is named in Spec 126 11a.3, whose dated notes are at :809-812. The plan puts its note "after :810" in the middle of a run of notes, while note :809 is the not_in_engine_population precedent.

Why it matters: low risk. The only closure is prose in Spec 126. The handbook fe.39 text (136:148) also names `not_in_engine_population` as "a new reason", so it should be extended.

Smallest plan change: put the Spec 126 note directly after the :809 note, not after :810. Add one sentence to fe.39 or mention it in the note. Check `report-schema.mjs --check` (the plan already lists this as unverified).

### regression#8 LOW: collisions with the three cards in flight look clean, with one dependence
Evidence:
- task-480 (reads item 12 and 13, loading screen) lists only `report-page/props/*.mobile.json`. Those props goldens do not carry the report-presentation fingerprint (grep found none).
- task-474 rewrites web_landing.sample.json and shares Spec 126 and the F06 folder.
- task-479 shares only the queue file.

Why it matters: a restamp done before task-474 folds would be stale. The plan already says to run it after the fold. The loading-screen "Lot: <area>" line (what-we-checked.ts:119) is still in task-480's loading screen redraw, so question 3 A (leave it) avoids colliding.

Smallest plan change: none beyond stating that commit 1 waits for task-474's fold. Re-check the F06 file after the fold.

## UNVERIFIED
- I did not run any test or capture tool, so I cannot confirm that the 105 goldens change fingerprint-only.
- I did not read tracked.ts end to end, so I cannot confirm that a null row is handled everywhere a Tracked Lots row is drawn.
- I did not search the phone code for readers of `lot.size`. I only checked src/lib and src/app, and found none.
- I did not find the full set of admin pages that print lineage reasons. A count by reason may exist in an admin export I did not search.
- The affected-lot counts (4,297 and 1,923) are quoted from comments, not checked.
- I did not read the remaining FINDINGS-PLAN lens outputs, which may already cover some of these points.
