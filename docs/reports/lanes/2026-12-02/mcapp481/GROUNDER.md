# Grounder ruling: task-481, round 1
Grounder: Sorrel-Rule-B5
Lane: mcapp481

Ruled: out-code-review-p1.txt sha256:d39ae705f231 findings:2
Ruled: out-code-review-p2.txt sha256:3dd6b8774929 findings:3

out-code-review-p1#1 REJECTED src/components/surfaces/web/sampleScene.ts:360 "Its floors' morph sources are not in Option 7, so they are re-timed as drops." The web scene and the approved demo carry the same f1/f2/f3 morph rows for option 8, and buildScene SPECS re-times them as drops exactly as sampleScene.ts:505 does (same constants: drop 6, d 120+190 per piece, u 520). The reviewer's "silent fallback" is the documented, faithful port, not a defect.
out-code-review-p1#2 CONFIRMED mobile/__tests__/buildScene.logic.test.ts:126 "S9 buildScene.ts types no number of the timing table" LOW: the guard collects only table numbers of 100 or more, so a retyped 4.6, 0.45, 0.5 or 0.55 would pass; the claim is broader than the check. The card's S9 says "no number from the timing table", so the test should cover the decimals.
out-code-review-p2#1 REJECTED src/components/surfaces/web/sampleScene.ts:523 "const kept = sp.map[p.id]; if (kept && (!kept.in || kept.in.from)) continue;" The web scene and demo have this same clause. In the eight data rows no kept id has a from naming a different piece while the previous option also holds that id (options 3 and 4 morph from themselves and are covered by sources.has; options 5, 6 and 8 have no id overlap with a cross-morph). Latent only, nothing a homeowner sees.
out-code-review-p2#2 CONFIRMED mobile/src/lib/buildScene.ts:259 "const vol = (b: readonly number[]): number =>" LOW: true, vol has no caller (the lens gave line 196; it is at 259). Harmless dead code, and no lint rule here (no noUnused setting in either tsconfig) requires removal.
out-code-review-p2#3 REJECTED src/tests/parcel-lookup-gate.infra.test.ts:107 "const RAW_Q = '5 elm st secret-typed-text';" RAW_Q is entirely lower case, so the lower-cased haystack does match it and the assertion is not vacuous today. The upper-case risk is hypothetical.
