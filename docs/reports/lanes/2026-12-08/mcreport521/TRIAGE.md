# TRIAGE mcreport521 (task-521), output round 1
out-code-review-p1#3 pile:"LOW, phone host flag stays set when the options tree goes null; reachable only on a refetch with no drawn option; a code fix voids the station pass and the review"
out-code-review-p1#5 pile:"NIT, report-options-body testID is unused but mirrors the report-sheet root and is held by five props goldens; no wrong output"
out-code-review-p2#1 pile:"LOW, the item. branch in refProblem returns what the final return returns; dead but harmless, it states the item rule in code"
out-code-review-p2#3 pile:"NIT, the summary-case comment names close as drawn by the Rail; the Rail draws no close part; comment wording only"
out-code-review-p3#1 pile:"LOW, the railOf cast hides a null box; a missing box still fails every call site, only with a TypeError instead of an assertion message"
out-code-review-p3#3 pile:"LOW, the lotValues find falls back to an empty list, so a missing About this lot row has no found check of its own; it fails today on the dash text"
out-code-review-p3#5 pile:"LOW, the a11y test casts the rail to non-null; a missing box throws a TypeError instead of an assertion message; the test still fails"
Also piled (not verdict ids; grounder sections D and the stale-comment note, NIT):
- mock difference 1: the box rows draw no 1 px divider between rows and the value sits left when it wraps (mock .rows :210-212); card text has a long value wrap under its label.
- mock difference 2: the aside and its nav both take the heading as their accessible name, where the mock names the aside "Report summary".
- mock difference 3: the phone bar chevron is 18 px in the muted colour, against the mock's 16 px t3.
- stale comments: ReportBinding.tsx:692-694 and SurfaceRenderer.tsx:35 still read Question 1 PENDING; RR-0922 item 2 answered yes; reword when a later edit touches those files.
Close notes: review size bound = 120,000 default (rule-lists.mjs); three parts by RR-0975 item 2 (input parts 90,931, 91,188 and 13,387 characters over a 192,508-character diff).
