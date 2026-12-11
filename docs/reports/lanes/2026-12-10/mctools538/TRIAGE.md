# TRIAGE mctools538 (task-538), output round 2

Outcome lines for the CONFIRMED ids of GROUNDER.md (Sonnet-Out-G538, round 2). The last line of an id is judged. The eight CONFIRMED ids (three LOW, five NIT; p1#2 lowered from MED to LOW by the grounder) are piled with the grounder's own reasons; the two REJECTED ids (p1#1, p2#3) need no line; fixes required before the close: none; no code or test change; no third round (RR-0385).

- out-code-review-p1#2 pile:"measure() on a missing list cannot arise: the hook sources the same file and PB1 pins the stages"
- out-code-review-p1#3 pile:"round 2 LOW: the unreadable pass still refuses (fail closed); only the reason text differs"
- out-code-review-p1#4 pile:"round 2 LOW: needs a stat error other than ENOENT; display only, no gate reads it"
- out-code-review-p1#5 pile:"round 2 LOW: os.homedir() is reached only when HOME is unset and no passwd entry resolves"
- out-code-review-p2#1 pile:"round 2 NIT: a wrong sha256 is already proved at CLI level by RD-M3"
- out-code-review-p2#2 pile:"round 2 NIT: a redundant guard in a test helper with no effect on what is proved"
- out-code-review-p2#4 pile:"round 2 NIT: a describe title that names only the hook text, no behaviour"
- out-code-review-p2#5 pile:"round 2 NIT: a variable name in a test pin, no behaviour"
