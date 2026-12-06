integration#1 MED: The plan's test line cites are stale after task-515's fold, so Stop 1 and the lane's re-read would trip on them.
Evidence: backlog-lane.logic.test.ts now has L2 at :397, L3 at :415 and SO1 at :422, with the practice 4 pin at :425. The plan says SO1 is :414-423, the pin is :417 and L3 is :407-412. The card Description also says "pinned at ...logic.test.ts:417". backlog-lane.mjs:174 (PRACTICE_4), Spec 137 :154 and :218, backlog-brief SP3 (:316, pin at :325) and SP4 (:163) are where the plan says.
Fix: Re-cite SO1 as :422-431, the pin as :425 and L3 as :415-420, in the plan and in the card Description. Say in section 7 that the task-515 and task-512 preconditions are now met, since all three folds are in HEAD.

### integration#2 MED: The covered-path test refuses every fold for any window lane whose Files line covers a path the fold's writers always rewrite. The plan only checked task-512.
Evidence: backlog-fold.mjs:104-137, `generatedSet` always includes docs/reports/generated/rule-lists-by-kind.md and docs/specs/00-architecture/00_system_map.md, plus every rule-list file with a `generated_by`. The plan puts all of these in P on every fold and does not drop exempt paths (plan 3C). A lane whose Files names `docs/specs/00-architecture/` or `docs/specs/`, or the rules page, is then refused by R5 on every fold until its close. The narrowing gives nothing for that lane. Section 12 item 4 and FW3 only test a fixture writer.
Fix: Say plainly in section 12, and in the 7.4 sentence if the operator agrees, that such a lane still blocks every fold. Or limit writer outputs to the ones the fold actually changes (the writer's diff after the merge, not its output list).

### integration#3 LOW: The plan's reader census omits backlog-next.mjs, a second reader of `liveLanes`.
Evidence: backlog-next.mjs:58-63 imports `liveLanes` and reads only `l.label`, `l.task` and `l.stage`. Spec 137 and backlog-fold.logic.test.ts also name the function. LV1 (backlog-fold.logic.test.ts:390-401) reads only `x.lane`, `x.stage` and `x.branch`. Adding `cardFile` breaks none of them. pushCheck (:141-156) reads `.lane`, `.task`, `.stage`, `.tip` and `.worktree`.
Fix: Name backlog-next.mjs in section 5 as a reader that the added field does not affect.

### integration#4 NIT: The plan's cite for the table test positive and negative lists is off by a few lines. The real anchors are given below.
Evidence: In rule-lists-table.logic.test.ts, OWN is :152 and the count `toBe(15)` is :206, both as the plan says. The positive case is :155 and the negative case is :162. The "named check" case form is :213 and the honesty check is :227-230. The plan says :158 and :165.
Fix: Re-cite when the lane re-reads its cites.

Required file list (at HEAD a55129278):
1. PRACTICE_4 and the practice 4 sentence:
 - scripts/analysis/backlog-lane.mjs:174 (definition) and :216 (use).
 - src/tests/backlog/backlog-lane.logic.test.ts SO1 (:422-431).
 - src/tests/backlog/backlog-brief.logic.test.ts SP3 (:316-325), which pins "(4) the orchestrator runs the station suite" at :154.
 - docs/specs/00-architecture/137_mcqueue.md:154.
 - No other file in src, scripts, .claude, .cursor, CLAUDE.md or Spec 08 holds the sentence. The plan names all four.
2. The `exempt` key and the table's $comment lines:
 - Code: scripts/analysis/rule-lists.mjs:237 (validateTable), :360 (resolveTask) and :33 (OVER_ROOM text); scripts/hooks/check-lane-close.mjs:183-191, :1015, :1060, :1075, :1153 and :1323.
 - Tests: src/tests/backlog/rule-lists-table.logic.test.ts, rule-lists.logic.test.ts (:161, :636, :646, :762-770, :1212), check-lane-close.logic.test.ts (:618-637, own fixtures) and backlog-lane.logic.test.ts (:648 and :1360).
 - Text: backlog-lane.mjs:202.
 - .husky/pre-commit:44 (page --check).
 - The plan names the code and the table test. It does not list rule-lists.logic.test.ts:762-770, a positive-only check that the three new globs cannot break.
3. R5, `liveLanes` and its fields, and Spec 137 :218:
 - scripts/analysis/backlog-fold.mjs.
 - scripts/analysis/backlog-next.mjs:58-63.
 - src/tests/backlog/backlog-fold.logic.test.ts (F3 :111-116, FO1 :188-195, LV1, PK1-3).
 - scripts/analysis/backlog-lane.mjs:173 (MERGE_LINE cites :208-212 and :292).
 - backlog-lane.logic.test.ts L3.
 - backlog-brief.logic.test.ts SP1, SP2 and SP4 (:163 reads ":292").
 - Spec 137 :218.
 - Cites into the fold file exist only at :208-212 and :292, which keep their numbers. Cites into 137_mcqueue.md are :154, :218 and :221.

Checked and found sound:
- (a) backlog-lane.mjs:174, SO1, Spec 137 :154 and :218 are present. Task-515's note is already on :154 as "Dated note 2026-12-06 (M-246, prior text kept; task-515, lane mcfix515;". Appending a third note on the same line collides with nothing. L2 finds the line by its "Dated note 2026-12-02" prefix and counts the task-515 marker once. SP3 reads the same prefix. L3 reads to the end of :218, which part C does not touch. No cap exists on the length of :154, and there is no size budget for 137.
- (b) mobile/assets/icon.png, adaptive-icon.png and splash-lockup.png are tracked. scripts/surfaces/brand-images.ts writes exactly these three (:135). brand-images.logic.test.ts holds the three `decodePng(ASSET(...))` cases (:136, :146, :151), and mobile/__tests__/appIcon.test.ts exists. app.json uses splash-lockup.png (:46). validateTable (:237) accepts the three globs because all three are tracked. In the table test, OWN (:152), the count 15 to 18 (:206), the positive list and the negative list are the only moves. The $comment array ends at :25, after the rule-lists-by-kind line at :24. The rules page renders neither exempt nor $comment.
- (c) The remedy matches check-lane-close.mjs:999-1000 word for word. b0338f0d2 and 80ef23f5a exist. `tableLaunchErrors` returns [] for a commit on the board branch. A merge whose staged table equals the MERGE_HEAD blob also passes, and the card's Files line names the table anyway. Nothing in the fold R1-R9, `pushCheck` or station.sh refuses a board commit followed by a lane merge. R6 is not hit, because the board commit does not touch the card. UNVERIFIED: whether a merge that adds no file change commits cleanly under the real hooks.
- (d) `coveredBy(entries, p)` (rule-lists.mjs:326) and `filesEntries(body)` (:261) are exported with the signatures the plan uses. `filesEntries` returns null when there is no Files line. `cardFile` is already computed inside the :71 call, so the added field is additive. `merge-tree --write-tree` is already used at :225 and `log -S` is plain git, and `git --version` gives 2.56.0. The edits at :20, :71, :199 and :203 add no lines, so :208-212 and :292 hold. UNVERIFIED: the :71 one-line replacement was read, not run.
- (e) No refusing hook is missed. check-spec-diff triggers only on scripts/steps/, scripts/lib/compute/ and *.descriptor.json, none of which this card touches. The Files line covers every path in the card, plus the two additions in plan section 11. No lane-guard hook exists in .husky or scripts/hooks. The plan's pre-commit page --check and generated-output stops are right.

STATUS: DONE
