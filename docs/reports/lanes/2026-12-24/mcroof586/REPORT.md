# task-586 (ROOF.FORMS) lane report, mcroof586, 2026-12-24

Commits (branch wf2/mcroof586, launch head 33b039f63):
- C0 1dcba0a10: the round 315 prereg, the panel record, the review context, the card note. Size after: 7,318 bytes.
- C0b 3e1aab628: red evidence only (docs/reports/red-evidence/MF-171/c0-red.txt) and the card note. Ruling A of a separate grounder (Commit-Form-Grounder-586): the pre-commit related run refuses a staged red test, so the red is the refused attempt and the tests land in C1. Size after: 13,092 bytes.
- C1 3525b51d5: the six source files, both test files, c1-green.txt, the card note. Hook tail: 68 test files passed, 5 skipped; 2,428 tests passed. Size after: 88,846 bytes (stop 120,000).

- RR-1398 red b3c2a0796: records only (c1b-red.txt: the refused attempt, the typecheck finds no title member) and the ruling, verbatim with its question, plus the shape grounder's note on the card.
- C1b fa43d1912: the pitched B member (title member, shown none, one condition; validator and strict schema one rule), the test cases, c1b-green.txt. Hook tail: 68 files passed, 2,431 tests. Size after: 101,005 bytes (stop 120,000).

Red then green:
- Red: the refused attempt (two tests + card, no source): typecheck refuses, the forms facts, roofFormsOf, validRoofForms and RoofFormsView missing (RF-1 to RF-5, RF-7 to RF-14).
- RF-6 GUARD: green on the C0 tree (48 tests); a scratch mutation in with-api-envelope.ts attaching roof_forms to every body turned its four body cases red (4 failed | 44 passed), then reverted (git diff --exit-code clean).
- Green: C1's own pre-commit hook.

Goldens: both capture checks current (56 page goldens and the landing sample; 72 surface goldens, 0 stale) and git diff --exit-code against 33b039f63 exit 0, at C0b, C1 and close. AC #2 names 40 and 32; the tools count 56 and 72 today; all byte-identical.

AC #3: task-575 AC #31 is present (the owed row, at 0bf4da1ea).

Station: PASS on 3525b51d5 (C1) and fa43d1912 (C1b).

RR-1398: shape ruled by Pitched-B-Shape-Grounder (read-only, sonnet) before any edit: title (flat or pitched) names the roof word the page draws; shown none = pitched B; the pitched form there is the all-null not-stored entry; the flat form carries gfa_flat_m2, Most space false and the B1 omissions. The grounder notes task-575 #31 still names shown as the pressed chip; under RR-1398 it is title (task-575 #32 is the orchestrator's; not edited here).

Not proven: nothing seen on a device (this card is server only; the phone reads the key under task-575); no dev or DB run (none on this card).
Note: GROUNDER.md Dropped lines cite review-diff line numbers, not file lines (report-page.ts has 176 lines; validFormPicture is core.ts:644).
