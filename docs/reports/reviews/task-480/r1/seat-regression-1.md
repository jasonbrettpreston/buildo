# Seat: regression: task-480 plan (PLAN-v2)
Saved by: the orchestrator, from the seat's hand-back message, verbatim. The seat ran as a read-only agent and wrote no file in the repo; no word of the findings below is the orchestrator's.

Basis: Head sha cd4a41c5e9aa28ce339aa1951a22a95f33630baa (branch wf2/board). I read the whole task-480 card and the RR-0575 to RR-0577 entries, plus RR-0532 for W1, W2 and W6. I read these code and spec sites: types.ts:40-60, route.ts:100-140, lookup-flow.ts:120-150, lotForm.ts, semi-question.tsx:28-100, useParcelLookup.ts:150-235, ReportPageHost.tsx:70-80, authStore.ts:118-130, parcelSearchMatch.ts:60-68 and :388-396, static-page.logic.test.ts:148-158, parcelScreens.golden.test.ts:252-262, and Spec 100 notes :131, :133, :171 and :173. I used `git log -S` on the Continue row, the latch and the refusal. I ran only read-only commands. I did not run any test.

## Checked and clean
- **Meter and hold on the server.** The meter (route.ts:117-131) counts only when `page` is produced and the lot is not held. Plan item 14 leaves it unchanged and adds red tests: fast plus answered on an unsure lot returns lines, page null, meter `not_produced`. A stored lot returns the page and counts once. Fast alone stays held. That keeps the RR-0278 intent.
- **Compute.** The fast read never computes (lookup-flow.ts, `compute: fast === undefined`), so lifting the hold for fast does not open a path to the multi-second compute.
- **Lookup flow.** The plan's correction that lookup-flow.ts needs no logic change matches the code. Line 130 is `const held = lotForm?.unsure === true && semi !== 'answered';`, and the fast-checked read is already guarded by `!held`.
- **Latch and Try again.** The plan keeps the latch (semi-question.tsx:65) and the built error with Try again. The wait bound from task-457 stays in force.
- **Sign-out reset.** The new store is reset beside `useRecentSearchesStore.getState().reset()` (authStore.ts, the PIPEDA comment at :118-125). `storeReset.coverage` is on the red list.
- **Shared code.** PageTableBinding is shared with the wall. The plan names byte-identical wall goldens as the test, so the new bar role does not change the wall.
- **Search content file.** The web reads the content file, and the plan lists every web reader. The key-use test accepts a key used by either target.
- **Ruled items.** The estimate line, the outside-Toronto line, the clock icon and the 24 px gap are RULED. I report none of them as gaps.
- **Enter-only message.** Item 8 does not undo RR-0483, because that ruling was about executing a search. Showing the message while typing runs nothing. The plan also keeps the comma and M-postal-code limit (PSM:63-68).
- **Miss with the lines.** `miss_lines.mobile.json` is kept, redrawn rather than deleted.

## Findings

### regression#1 HIGH: The plan stores the semi answer on the phone but never says the report read still sends `semi=answered`. Without that flag the server holds the page, so a remembered lot would sit in loading with no page.
Evidence:
- lotForm.ts:30: `return data?.lotForm?.unsure === true && semiParam !== SEMI_ANSWERED; // only the exact sentinel means answered (a stray param asks, never skips)`. The ruled design was "asks, never skips".
- lookup-flow.ts:130: `const held = lotForm?.unsure === true && semi !== 'answered';`. This holds the page of an unsure lot, set in task-360 (Spec 100 note :131).
- useParcelLookup.ts:181: `const report = useParcelLookup(parcelId, semi, fastDone);`. The `semi` value comes from the route param alone.
- Plan section 2, item 10 says only "new store ... Reset at sign-out". It does not say that the screen reads the store and passes `semi=answered` to the report read.
- It also says nothing about the override. lotForm.ts:8 and :41 show the override travels only as the `lotFormOverride` route param.

The intent at risk: the server hold, and so the meter, depend on the flag. If `needsSemiQuestion` is loosened to read the store and the flag is not sent, the lot opens with `page: null`, never counts and never loads. If the store answer is not also kept as the override, the "yes" answer is lost. A stray stored value must also never skip the question: the store has to be keyed by lot and reset on sign-out.

Minimum fix: state in the plan that the report route and the read take `semi=answered` and the override from the store when the route lacks them, and add a red test for "reopen an answered unsure lot returns a page".

### regression#2 MED: The Continue row existed so a tap only selects. Plan item 10 makes the answer permanent on the phone, and the plan does not name the mis-tap risk or a way to change it.
Evidence:
- semi-question.tsx:60: `// Continue: the answered lookup, stored under the report's key, then the report; never throws, a second press while it runs is ignored.`
- Select-then-continue was built at 9fea46277 (SRCH.SEMI stage 2).
- The plan deletes the Continue row and the `selected` state (semi-question.tsx:28). It remembers the answer per lot (W1 A), so a wrong tap on a lot-form question can no longer be corrected on this phone.
- Item 9 says "a failed tap still offers Try again", but the existing `retry` (semi-question.tsx:90) only clears `submitError`. The page then shows the question again with no selection. The plan does not say whether Try again re-runs the answer that was tapped.

The intent at risk: a guard against an accidental answer that changes the report. The failed-tap retry path is also a change. I found no spec or ruling text that states a mis-tap rationale. The rulings (WALK:4, RR-0577) do ask for the tap to move on, so I treat this as a risk to disclose, not a reversal.

Minimum fix: have Try again re-run the tapped answer, and say in the plan how a remembered answer can be changed or cleared, or record the operator's acceptance that it cannot.

### regression#3 MED: Item 12 reverses the ruled "lines stay as far as they got" for a miss, and the plan neither cites the ruling nor says it supersedes it.
Evidence:
- ReportPageHost.tsx:78: `const loading = checked && screen && screen !== 'view' ? checkedProps(checked, lineElapsedMs, screen) : lifecycleProps(lifecycle);`
- Spec 100 note 2026-11-25 (:173): "on both endings the lines stay as far as they got (RR-0492 item 2)". RR-0494 A rules that the miss ending shows Back to search at once.
- The plan's item 12 says "a miss always draws lifecycleProps" (centred, no check lines). It names MD:2681 only. It does not name RR-0492 item 2.
- `error_lines` keeps the lines, so error and miss now differ, and the plan does not say why.

The intent at risk: RR-0492 item 2, "the user sees how far the check got". The walk finding appears to override it, since the card item 12 says "no check lines". The override must be recorded.

Minimum fix: add a dated note to Spec 100 that names RR-0492 item 2 as superseded for the miss ending only, and cite the ruling in the plan's item 12.

### regression#4 MED: Q3 option A (the plan's recommendation) removes the guard that ties every web footer to `search.legal`. It also drops the operator's 2026-11-11 words from the search pages. RR-0577 was shown the search page only.
Evidence:
- static-page.logic.test.ts:154: `if (first['footer.legal'] !== SEARCH['search.legal']) out.push('footer.legal differs from search.legal');`
- parcelScreens.golden.test.ts:259-260 and :262: "add not legal advice as well" supersedes the earlier wording on the search and report pages. `LEGAL_TEXT` is the long line.
- The legal-line rulings of 2026-11-10 (items 16 and 5) say the disclaimer must be on the search page. The lawyer check (MF-72) now covers the short line.

The intent at risk: one disclaimer everywhere. After option A the web search footer reads shorter than the other footers, and the lawyer check covers two texts.

Minimum fix: if A is chosen, keep :153 (footer.legal equals the long line) and replace :154 with an explicit pinned `search.legal` string, plus a dated note naming the 2026-11-11 phrase as dropped from the search pages on purpose.

### regression#5 LOW: The estimate line moves from "under the address input, before results" to pinned at the bottom, and the plan does not cite the 2026-11-10 placement ruling it moves away from.
Evidence:
- parcelScreens.golden.test.ts:257: `// search page"; wording ruling 2026-11-10 item 5 "all three accepted": "Search: under the address input, before results. Never only in a modal`
- Plan item 6 pins it above the navigation bar, after the ScrollView.

The intent at risk: the line must always be visible, "never only in a modal or collapsible". A pinned line meets that, but only if the keyboard and the drop-down never hide it.

Minimum fix: add a red test that the line is rendered outside the scroll in every search state, and cite the ruling and the walk item 6 in a dated note.

## UNVERIFIED
- The 83 Ulster / 202 Lippincott bar-title case. I found no code or test naming "Ulster". "202 Lippincott" appears only in review packs. I could not confirm why the stored address was used for the bar title. The plan's `addr` route param is URL text from the phone, so a deep link could show arbitrary text in the bar. I did not check this.
- Whether the semi page handles a 403 (a lot at the limit) from the new fast answered read. It is now the first read on that page.
- Accessibility of a navigating tap (a screen reader's double-tap). I found no spec text on it.
- Whether `tasks/lessons.md`, `review_followups.md` or a `*.regression.test.ts` file pins the semi flow. I did not search them.
