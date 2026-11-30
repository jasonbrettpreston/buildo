# TRIAGE BL-MCWEB474 (task-474), ROUND 6 (grounder Cairn-Ground-O474-R6, the output review round r6 at the tip 21011a954): 47 CONFIRMED (2 HIGH, 4 MED, 26 LOW, 15 NIT) and 16 REJECTED over 63 lens ids. 11 fixed (cheap same-line edits listed as FIXES in GROUNDER.md; the placeholder <SHA> in each fixed line is replaced by the fix commit sha, a commit that touches the path named, before the close check), 1 ruling (p4#1: the four Help question rows link to answers that are not written, the approved design built as ordered by RR-0586; the orchestrator files RR-0586 as a decision record, none exists under backlog/decisions) and 35 pile. The HIGH p10#1 (surface-validate.logic.test.ts pins 667 strings, the tip prints 669, conformance pins 669) is FIXED by the same-line edit. RR-0385 gives no round after this one.
out-code-review-p1#2 fixed:6cc4be6d4 .cursor/MCFRONTEND-QUEUE.md
out-code-review-p1#6 pile:"the MF-100 Status line next field is stale; the line is replaced at the close flip (Spec 137 rule 1 and 3), repeat of round 3 p1#3, record keeping only (RR-0385 round 6, LOW)"
out-code-review-p2#1 pile:"the phone pin of 40 counts 38 colours and 2 shadows under a colour label; the exact colour set is pinned by report-colours.logic.test.ts:42 and :45, repeat of round 3 p2#1 (RR-0385 round 6, LOW)"
out-code-review-p3#1 fixed:6cc4be6d4 scripts/surfaces/_schema/census/web-product.json
out-code-review-p3#2 pile:"the web_help data_story still states the declared inbox read that no part makes since RR-0620 item 2, which keeps it in the contract unused; stale prose, decided with the Help send task-476 (RR-0385 round 6, LOW)"
out-code-review-p3#3 pile:"the duplicate readStoredRecord reference in contracts.json is task-265 board content (commit 4fa169ce0) that arrived by the board merge, not this card work; no action here (RR-0385 round 6, NIT)"
out-code-review-p3#4 pile:"converted-surfaces.json has no dated note for the 39 to 40 move; wording only, repeat of round 1 p3#6 and round 3 p4#3 (RR-0385 round 6, LOW)"
out-code-review-p4#1 ruling:RR-0586
out-code-review-p4#2 pile:"the Enterprise Contact us link names a Help topic that is not an option and lands on General without breaking; re-pointing five hrefs and goldens waits for the Help send task-476 (RR-0385 round 6, LOW)"
out-code-review-p4#3 pile:"the web_help descriptor still declares the inbox read that RR-0620 item 2 keeps in the contract unused; stale prose, same family as p3#2, decided with the Help send task-476 (RR-0385 round 6, LOW)"
out-code-review-p4#4 fixed:6cc4be6d4 scripts/surfaces/parcel_product/F06/surfaces/web_account_delete.descriptor.json
out-code-review-p4#6 pile:"the schema comment says four roles carry no content key while visual is a fifth; sentence only (RR-0385 round 6, NIT)"
out-code-review-p5#1 pile:"the sample capture holds a Size per unit includes row with a duplicated figure that the landing never draws; the sample is illustrative by RR-0602 and is replaced by task-16 (RR-0385 round 6, LOW)"
out-code-review-p6#1 pile:"the summary rebuild in the capture generator copies text without a kind check; the committed sample has no part without text and --check compares the whole file; harden with task-16 (RR-0385 round 6, LOW)"
out-code-review-p6#3 pile:"the unused map parameter s in LandingSampleAnimation has no compiler or lint effect; tidy only (RR-0385 round 6, NIT)"
out-code-review-p6#4 pile:"applyIllustrative types ill as non-optional but reads it as optional; an absent block fails loudly and the committed sample has one; typing tidy (RR-0385 round 6, LOW)"
out-code-review-p7#1 pile:"figuresNode keeps an empty head array that is spread into the stack; dead code, repeat of round 3 p6#2 (RR-0385 round 6, NIT)"
out-code-review-p7#2 pile:"four WEB_STATIC_LAYOUT keys have no reader; harmless dead keys, delete when StaticBinding is next edited, for example by task-480 (RR-0385 round 6, LOW)"
out-code-review-p7#3 pile:"the hint branch reuses the form ends at its send message for a misplaced hint; diagnostic wording on a build-defect throw only (RR-0385 round 6, LOW)"
out-code-review-p7#4 pile:"only the first hero gets the wordmark and nav only check; no committed page has a second hero (counted); defensive only (RR-0385 round 6, LOW)"
out-code-review-p7#5 pile:"landing ticks all carry a value slot today and keepValued drops an unread one; the boldUnit throw is a build-defect guard only (RR-0385 round 6, LOW)"
out-code-review-p7#6 pile:"the title null guard in heroNode cannot fire because only titled heroes reach it; dead guard (RR-0385 round 6, NIT)"
out-code-review-p7#8 pile:"landingPlans runs plansNode only for its checks and discards the tree; a cost and a drift risk, none today (RR-0385 round 6, NIT)"
out-code-review-p8#1 pile:"the narrow layout is computed once at start as in the approved artifact index.html:1185-1187; a resize across 400 px keeps it; fix with the shared engine card task-481 (RR-0385 round 6, LOW)"
out-code-review-p8#2 pile:"VIEW is pinned to app so the web arms cannot run; the engine mode switch is kept for the shared engine of RR-0608 and task-481 (RR-0385 round 6, LOW)"
out-code-review-p8#3 pile:"a summary ref without digits would give a NaN size; the committed sample has numeric sizes for every item so none today (RR-0385 round 6, LOW)"
out-code-review-p8#6 pile:"H0 is a function scope variable read only inside fitHeight; tidy only (RR-0385 round 6, NIT)"
out-code-review-p8#7 pile:"a resize while paused on seek redraws T_READY; seek is a test and walk hook, not a person control (RR-0385 round 6, NIT)"
out-code-review-p9#1 fixed:6cc4be6d4 src/tests/surfaces/static-page.logic.test.ts
out-code-review-p9#2 fixed:6cc4be6d4 src/tests/surfaces/static-page.logic.test.ts
out-code-review-p9#3 pile:"the planted icon row case filters a local copy and is a tautology; the real row proof above it can fail; repeat of round 3 p7#7 (RR-0385 round 6, LOW)"
out-code-review-p9#4 pile:"the signed out plans case does not assert TRY_AGAIN absent but asserts no status read and no account link, which is where the code acts; test hygiene (RR-0385 round 6, LOW)"
out-code-review-p9#5 pile:"the non-null bangs in the colour ratio case give a TypeError instead of a named failure; still red, key set pinned at :42 (RR-0385 round 6, LOW)"
out-code-review-p9#6 pile:"a dead disjunct in the terms box absence case; the includes check carries the claim (RR-0385 round 6, NIT)"
out-code-review-p9#7 pile:"the mailto plants spread a fresh literal to override one field; duplication only (RR-0385 round 6, NIT)"
out-code-review-p9#8 pile:"two assertions exercise a local helper only and the third reads the route resolver; test hygiene (RR-0385 round 6, NIT)"
out-code-review-p10#1 fixed:6cc4be6d4 src/tests/surfaces/surface-validate.logic.test.ts
out-code-review-p10#3 fixed:6cc4be6d4 src/tests/surfaces/static-web-binding.ui.test.tsx
out-code-review-p10#4 pile:"a dead ternary picks the plans state and the 1120 column is asserted only as not 608, 768 or 480; the case still fails for a narrow class; tidy (RR-0385 round 6, LOW)"
out-code-review-p10#5 fixed:6cc4be6d4 src/tests/surfaces/static-web-binding.ui.test.tsx
out-code-review-p10#6 fixed:6cc4be6d4 src/tests/surfaces/web-landing.logic.test.ts
out-code-review-p11#1 pile:"two inert css guard rules and their two assertions match nothing in the landing frame; harmless, remove them together when the frame is next edited (RR-0385 round 6, LOW)"
out-code-review-p11#2 pile:"the render doc comment sits above the textOf comment; wording only, repeat of round 3 p9#1 (RR-0385 round 6, LOW)"
out-code-review-p11#3 pile:"a local const named act shadows the imported act inside one test body that never calls it; hygiene (RR-0385 round 6, LOW)"
out-code-review-p11#4 fixed:6cc4be6d4 src/tests/surfaces/web-subscribe.ui.test.tsx
out-code-review-p11#5 pile:"the planted fault picks the fact part by index; a changed order turns the case red rather than silently green; hygiene (RR-0385 round 6, NIT)"
out-code-review-p11#7 fixed:6cc4be6d4 src/tests/surfaces/web-landing.ui.test.tsx
