# TRIAGE (task-497, lane mcreport497, output review round 1)
Grounder: Birch-Rule-M6 (GROUNDER.md in this folder, copied unchanged). 8 ids ruled: 7 CONFIRMED (4 LOW, 3 NIT), 1 REJECTED; Fix needed: none.
Round 1 resolves CRITICAL, HIGH and MED; LOW and NIT are recorded, not fixed (Spec 08 dated note 2026-11-22, RR-0385). No successor card exists yet: each recorded finding is for a later report card to take or leave; no card is created here.

out-code-review-p1#1 pile:"LOW test-strength note: widen the phone T8 width check beyond w-[, min-w- and md: (the face adds no width class today); for a later report card to take or leave"
out-code-review-p1#2 pile:"NIT comment wording: the padded bad ref o1.027 versus the +22 narrative; the case still throws as meant; for a later report card to take or leave"
out-code-review-p1#3 pile:"NIT typing only: type ROWS as Record<'above' | 'side', number> and drop the cast; the test goes red either way; for a later report card to take or leave"
out-code-review-p2#1 pile:"LOW failure-message quality: assert the o2 B9.16 part exists before reading pending; the test already goes red; for a later report card to take or leave"
out-code-review-p2#2 pile:"LOW helper guard: a label count equal to the value count inside faceRowsOf; no wrong result can pass (T7 and T8 count rows); for a later report card to take or leave"
out-code-review-p2#3 pile:"NIT plant tidiness: delete pending instead of pending: undefined; JSON.stringify drops it, so the RED case holds; for a later report card to take or leave"
out-code-review-p2#4 REJECTED by the grounder (the 37-file count is the plan's own tripwire); no outcome needed.
out-code-review-p2#5 pile:"LOW test-strength note: extend the web T7 pattern to sm:, lg:, xl: and 2xl: and share one pattern with the phone test; for a later report card to take or leave"

Recorded without an id (the findings tool counts only BUG/DEFER lines): the bare NIT line in out-code-review-p2.txt, FACE in report-page.logic.test.ts re-types the FaceRow tuple (declare const FACE: FaceRow[]); carried for the same later report card, not fixed.
