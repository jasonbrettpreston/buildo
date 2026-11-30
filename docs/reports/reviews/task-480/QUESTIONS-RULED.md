# task-480 plan panel, round 1: questions ruled by the plan grounder (Cairn-Ground-P480)

Operator questions: five, carried to the operator and not yet answered (Q1 to Q5 below). Everything else is ruled here. No ruling outcome (ruling:RR-NNNN) is used on any id, so no outcome waits for a decision record: the lane launches on the folded plan with the built default of each question stated in the plan text.

Authority and bounds (MD = ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md), each read at its heading.
- RR-0575, MD:2969: two larger cards; item 14's server change stays on this card; clock icon yes (a new entry in the closed icon list); the content of the draft cards yes.
- RR-0576, MD:2975: the by-law date line appears only with View report; the heading fix covers the bar title only (the body address line goes to its own card).
- RR-0577, MD:2980: the mock's wording is approved for the estimate line ("This is an estimate, not 100% accurate.") and the outside-Toronto line ("MaxBLD covers Toronto addresses only."); 24 px between the semi question and the first answer, 12 between answers; the district line: he likes it, "I'd leave it off this card", whether it is built here is asked once.
- RR-0532, MD:2746: W1 A (semi answer remembered on this phone), W2 A (heading shows the address typed or tapped), W4 B, W5 A, W6 B, W8 A, W9 yes (W3, W4, W7, W8 are the animation, task-481).
- RR-0533, MD:2751: build from the approved mock whole; RR-0544, MD:2808: larger cards; RR-0545 and RR-0546, MD:2818 and :2823: every web and app page is Daylight.
- RR-0516, MD:2676 (no Continue; no-report screen centred without checks, replaces RR-0492 item 2; outside-Toronto message on Enter and when the city is typed), RR-0517 and RR-0518, MD:2680 and :2684 (screens 1, 2 and 4 accepted; View report appears only after the checks complete; button timing kept).
- RR-0558 (limit scope creep) and RR-0367 item 2 as kept by RR-0514 and RR-0511: CRITICAL, HIGH and MED are folded; LOW and NIT are folded in a few words or piled. RR-0359: nothing is folded before a separate grounder has ruled.

## Point 1: reality-check#1 and regression#1, a remembered semi answer must also send semi=answered (ruled alike, HIGH)
- True and run. The report screen reads semi from the route param alone (useParcelLookup.ts:181, [parcelId].tsx), the server holds an unsure lot's page without semi=answered (lookup-flow.ts:130) and the meter reads semi_pending (route.ts), so a lot reopened from Recent searches (no route param) would open on no page. The override (lotFormOverride) is read nowhere in the app yet (lotForm.ts:8), so the store keeps it the way the route carries it.
- Smallest closing: needsSemiQuestion, the fast read and the report read take semi=answered and the override from the route first and the store second, plus the red test "reopen an answered unsure lot with no route param, expect a page and no redirect". Folded once in item 10 and commit 3.

## Point 2: where addr comes from (integration#6, reality-check#2, inc-1-2#2, mobile-98#2)
- RR-0532 W2 A is "the address typed or tapped". A tapped row carries that row's address; a typed Enter and a recent chip tap (which re-runs the search) carry the typed text; the map page, the semi redirect and a deep link carry none and keep the stored address. It is added in the parcelSearchRoute wrapper of PSM (parcelSearchCore.ts stays untouched), so lotMap.ts and lotMapPage.behaviour.test.tsx do not move. A miss has a parcel id and its route carries addr, so the no-report bar shows it (the mock's screen 4 draws the address at the top). Length cap 120, plain text (reality-check#10); a check against the stored address would undo W2 A (plan-security#1 piled).

## Point 3: the web goldens (integration#2, the largest find of the round)
- search-parity.golden.test.ts needs the web tree to carry every ref and the block order of the phone tree, and the web golden is searchWebTree(situation) (search-web-binding.ui.test.tsx). The new Recent searches title therefore goes into searchWebTree (WSB) and the twelve .web.json files change (two for props, all twelve for the content and descriptor fingerprint, which SV-SCREEN checks). No script writes them; the lane writes them with one uncommitted node call. WSB, the twelve files and src/tests/search-routing.logic.test.ts (integration#3) are the Files additions (plain paths in SUMMARY.md).

## Point 4: findings answered by a ruling (REJECTED)
- No-report screen without lines (regression#3): RR-0516 item 2 replaces RR-0492 item 2. The second line and the tile (inc-1-2#3, ms-1-2#2): the accepted screen 4, RR-0517 and RR-0533. No pinned View report while the lines play (mobile-98#3, ms-1-2#3): RR-0517 and RR-0518. Dark twins (mobile-90#1 folded as one rule sentence, not a dark look): RR-0546. Reanimated spring and haptic (eng-all#1): Reanimated is a stand-in in every build.

## Operator questions (carried; each with the default built now)

Q1. "Placeholder grey: the mock's #a39a8b on white is 2.8 to 1, under the 4.5 guide. May the placeholder, and the small grey lines, use the mock's lighter grey as a dated exception in Spec 117?"
- What the rules require: Spec 117 section 3.5 asks 4.5 to 1 for text and a contrast check on any new token; the app already uses report-soft #655f55 (5.61 to 1 on the page, 6.32 on white) for small grey lines and says why at parcelSearch.ts:277 (the mock's #8a8172 is under AA); report-soft is lighter than the present placeholder #4d4841, so "lighter" is met without an exception. The mock's grey, and report-field #8a8172 (3.4 to 1), need his dated exception. Built now: report-soft everywhere small, report-field only for the Clock icons (icons need 3 to 1).
- Recommendation: keep report-soft (no exception); the field keeps its spoken label.
- Answer "mock's grey" costs: one class change in parcelSearch.ts for the placeholder, a dated Spec 117 exception (the file is already on the Files line), and a golden refresh.
- Answer "keep report-soft" costs: nothing more (built).

Q2. "Should the district line (for example North York) under each suggestion be built on this card?"
- What the rules require: RR-0577 repeats "I'd leave it off this card" but he likes it, so the reading is asked once. The data does not send a district today (a suggestion is only parcelId and address; address_points has no municipality column).
- Recommendation: a later card, after he chooses a neighbourhood name or a true former municipality.
- Answer "build it here" costs: one more commit, the two suggest queries, the candidate shape on server and phone, the contract descriptor, the gate test, both search bindings and both sets of search goldens; the ruling "no area line" (P35-D15 b) is reversed; the server change stops being validation only.
- Answer "later card" costs: nothing here (built now: no district line).

Q3. "One legal line or two: change the search page's estimate line only (the web search footer then reads shorter than the other web footers), or shorten every web footer too?"
- What RR-0577 covered: the search page's estimate line wording, shown on the search page only; it did not show the nine web footers or the equality test (static-page.logic.test.ts:154); his 2026-11-11 words "add not legal advice as well" (parcelScreens.golden.test.ts:260-261) are dropped from the search pages by either option.
- Recommendation: A (built now): change search.legal only; keep :153; replace :154 with an exact pinned search.legal string and a dated note naming the dropped phrase.
- Answer A costs: nothing more; the eight F06 web descriptors and census/web-product.json keep a sentence ("the legal line equals the search page's search.legal") that is history until a later card edits it.
- Answer B costs: nine web content files, static-page.logic.test.ts:39, web-landing tests (:57, :33), web_landing.sample.json, the eight descriptors and their census copies, and the fingerprint refresh of eight pages' web goldens; it moves ruled text he has not seen.

Q4. "When he taps a wrong semi answer there is no way to change it on that phone until sign-out. Is that accepted, or does the report need a way to change the remembered answer?"
- What the rules require: W1 A remembers the answer on this phone; the card says a tap moves on and an answered lot is not asked again; nothing rules a change control. Built now: final until sign-out; a failed tap writes nothing and Try again shows the question again.
- Recommendation: accept (no new control; the post-report correction can be a later card).
- Answer "add a way to change it" costs: a new control on the report or the semi page (a new part and its goldens), a store clear for one lot, and a card of its own.
- Answer "accept" costs: nothing more.

Q5. "Item 8 shows the outside-Toronto message while typing for the 42 listed cities after a comma, and for postal codes not starting with M. Does he want it for any city after a comma that is not a Toronto name?"
- What the rules require: RR-0516 says when the city is typed; his walk words were "ottawa or any city"; PSM:63-68 gives the reason for the list (a broader match would refuse real Toronto addresses, since Markham, Milton and Hamilton are Toronto street names). "108 yonge ottawa" with no comma shows nothing until Enter either way.
- Recommendation: keep the list (built now).
- Answer "any city after a comma" costs: a change to isOutsideToronto (shared with the web search), the risk of refusing a mistyped Toronto neighbourhood, and a red test per false positive.
- Answer "keep the list" costs: a city not on the list shows the message only after Enter.

Launch: the lane launches on the folded plan; no decision record is needed or claimed: the questions are carried, not ruled. His answers, when they come, are recorded as decisions and applied as card changes on the board (FOLD-RULING-NOTE.md says what changes for each).
Grounded: the rulings above; every claim re-executed on 2026-11-30 (board head a470112d2).
Recommendation: land the card with the folds of FOLD.json; put the five questions to the operator.
