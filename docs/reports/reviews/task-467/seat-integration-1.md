# Seat: integration: task-467 plan (PLAN-467-v2)
Saved by: the orchestrator, from the seat's hand-back message, verbatim. The seat ran as a read-only agent and wrote no file in the repo; no word of the findings below is the orchestrator's.


Basis: Board worktree /Users/brettpreston_macmini/Buildo-wt-board, branch wf2/board, head 59eea0192. I read `git show wf2/mcapp269:mobile/package.json` and compared board against mcapp269 for mobile/package.json, mobile/package-lock.json and mobile/app.json. The diff is empty, so card 3 adds no package. I also diffed mobile/ for every wf2/* branch against the board. The only one with mobile/ changes is mcapp269 (28 files). wf2/board-move shows 231 files but is an old base ("base" commits), so I ignored it. Beyond that I read the card, mobile/app.json, babel.config.js, metro.config.js, tsconfig.json, mobile-ci.yml, test.yml, the pre-push checks, safe-start.mjs, the MF-49 queue row and panel record, and the board's hand-patched mobile/ios. I grepped src/tests, scripts, .husky, .github and the root config. No tests, installs or network calls were run. The SDK 58 package versions and changelog claims are UNVERIFIED by me.

## Checked and clean
- **Card 3 and packages.** `git diff wf2/board wf2/mcapp269 -- mobile/package.json mobile/package-lock.json mobile/app.json` is empty. The plan's claim that card 3 does not touch them holds. Card 3's non-src/non-__tests__ mobile files are only mobile/app/(app)/parcel-tool/[parcelId].tsx and tracked.tsx, which sit under the `mobile/app/` entry on the Files line.
- **Native project is not tracked.** `git ls-files mobile` has no ios/ or android/ entry. `mobile/.gitignore` ignores `/ios` and `/android`. mobile/ios exists only in the board worktree (untracked), with `LOCAL TEST PATCH` at mobile/ios/MaxBLD/AppDelegate.swift:25 and :68. Native settings come from mobile/app.json only. It has no `expo-build-properties`, and the plan adds none.
- **Web and phone share nothing.** Root package.json has no `workspaces`. The root lockfile and mobile/package-lock.json are separate. Root tsconfig.json:27 excludes "mobile". Root react is ^19.2.0 and typescript ^5.7.0, against mobile's 19.1.0 and ~5.9.2. The plan's "root untouched" holds for package.json and lockfile.
- **Test pins.** src/tests/hooks-composition.infra.test.ts:613-616 pins only the mobile scripts (`typecheck`, `test:ci`, `safe-start`) and that Spec 98 has no `npm run lint`. The plan already warns about that. src/tests/surfaces/surface-conformance.logic.test.ts:296 pins the mobile/tsconfig.json `paths`. The plan does not change `paths`, so it holds.
- **CI file.** The three Node '20' entries are at .github/workflows/mobile-ci.yml:26, :45 and :75. The file is not on the protected list, per the plan. test.yml already uses Node 22.
- **Row and prereg.** MF-49 is at .cursor/MCFRONTEND-QUEUE.md:354, "McApp card 1, the front door". prereg-MF-49-1.json exists in scripts/analysis/bylaw-validation/coa-expected/, so prereg 2 is the right next number. docs/reports/panels/MF-49.json exists; its head reads "prereg 1 (round 205)".
- **Task-313 is built.** Board commit eda5a469f closes it as BUILT, and wf2/mcapp313 is an ancestor of the board.
- **Rule lists.** mobile/** resolves through the `mobile` row at scripts/analysis/rule-lists.json:152. The golden copies at `mobile/__tests__/fixtures/surfaces/*.goldens.json` are exempt (line 19).
- **Other lanes.** No other wf2/* branch touches mobile/ (mcapp271, mcfix*, plint, sfx*, genrow all 0 files). The only open phone lane is card 3.

## Findings
in#1 MED. The plan's package table misses four direct dependencies. Card 3 adds none, so the gap is the plan's own.
- Evidence: `git show wf2/mcapp269:mobile/package.json` lists @hookform/resolvers, fast-deep-equal, react-native-url-polyfill and @tanstack/query-sync-storage-persister (dev). Section 3 names none of them in "Package moves" or in the "Must NOT move" list.
- Evidence: babel-preset-expo is already `^55.0.18` on the SDK 54 tip. The plan reads it as "to ~58.0.27, carried". It is a caret, so hops 55 and 56 will not move it unless `expo install --fix` rewrites it. T1's "every table package satisfies" would not catch it either, since T1 only tests packages the table lists.
- Smallest fix: add the four to "Must NOT move". Add "babel-preset-expo is already ^55.0.18; set to ~58.0.27 in hop 58 and report it". Add a T1 clause: every direct dependency is either in the SDK 58 table or in the plan's must-not-move list.

in#2 MED. The plan has no checkable "no local patch" step that compares against the actual hand patch, and the board's `mobile/ios` is a trap for the proof.
- Evidence: the patch is described in AppDelegate.swift:25 and :68 (a SceneDelegate added by hand). The finding is at ~/Buildo-scratch/lanes-20261125/PHONE-WALK-FINDINGS-20261125.md:15, with the crash in phone-crash/. Section 7's proof is "prebuild, build, launch, `git status` clean". But `git status` is always clean here because mobile/ios is gitignored, so that test cannot fail.
- The only real check is "nothing edited after prebuild". That has no named command. T2's SceneDelegate assertion depends on whether SDK 58 still ships `template.tgz`, and the plan lists that as unknown.
- Smallest fix: name the step. In the fresh worktree, after `expo prebuild --clean`, run `grep -c "UIApplicationSceneManifest" mobile/ios/MaxBLD/Info.plist` and `ls mobile/ios/MaxBLD/SceneDelegate.swift`. Both must be satisfied by the generated output, and `grep -rn "LOCAL TEST PATCH" mobile/ios` must return nothing. Record the commands and results under ~/Buildo-scratch. Run the prebuild in a worktree that never held the old mobile/ios, and say so.

in#3 MED. Hop 58 changes the tsconfig base that root-run tools read, and no step covers it.
- Evidence: mobile/tsconfig.json extends `expo/tsconfig.base`. scripts/analysis/proof-slices.json:5-7 and scripts/surfaces/*-golden-capture.ts run `tsx --tsconfig mobile/tsconfig.json` from the root. They import mobile/src/components/surfaces/*Binding. .github/workflows/test.yml:25 notes that src/tests/admin-lead-schemas.contract.test.ts pulls in mobile/tsconfig.json through the same extends. Both run in the pre-push and pre-commit stations.
- The plan says goldens move "only if a binding file is edited". It does not say that the new base tsconfig, or TypeScript 6 on the mobile side only, can change how these root-side runs resolve or fail. It also does not say that these runs read the root's react 19.2.0 while the phone tests use 19.3.0.
- Smallest fix: in the hop-58 gate add "run the surface capture `--check` slices in proof-slices.json and the admin-lead-schemas contract test with the upgraded mobile/node_modules; stop if any needs a file outside the line". Add proof-slices.json to the list of paths read, not edited.

in#4 MED. The Files line and steps omit tracked phone files that the upgrade could move, and the stop rule would then fire late.
- Evidence: tracked and not on the line: mobile/nativewind-env.d.ts, mobile/global.css, mobile/tailwind.config.js, mobile/theme.rnr.generated.js, mobile/components.json, mobile/eas.json (dropped on purpose), mobile/maestro/*, mobile/.cursorrules, mobile/.gitignore, mobile/scripts/check-spec99-matrix.mjs. nativewind-env.d.ts and tsconfig `include` are the most likely to need a touch under TypeScript 6 and strict typing. `expo-env.d.ts` is ignored, so it is not tracked.
- The plan's own stop rule is "a file outside the Files line is needed". That is correct, but it means a likely, foreseeable edit stops the lane.
- Smallest fix: add mobile/nativewind-env.d.ts to the Files line. Alternatively write "nativewind-env.d.ts, tailwind.config.js and global.css are read-only; if typecheck needs an edit there, stop and add the path".

in#5 MED. Card 3 is the only other phone lane, but the MF-49 row note will conflict on text, and the plan's claim that mobile/app/ is only folder overlap needs one qualification.
- Evidence: card 3 changes mobile/app/(app)/parcel-tool/[parcelId].tsx and tracked.tsx, and one golden under mobile/__tests__/fixtures/surfaces/. The plan says the only overlap is "by folder". Hop 56's router codemod and hop 58's strict-type fixes run over all of mobile/app/. If they touch those two files, the lane must be cut after card 3 folds, as the plan says. The plan does not give the check.
- Smallest fix: add to Step 0 "`git merge-base --is-ancestor wf2/mcapp269 wf2/board` must print yes before the lane is cut; today it does not". Add "after commit 3, re-run emit-mobile-surfaces `--check`".

in#6 LOW. The reanimated line in the plan understates what metro does.
- Evidence: mobile/metro.config.js:14-16 redirects `react-native-reanimated` to src/mocks/reanimated-shim.js with no condition. It applies to every build, not just Expo Go. The plan bumps reanimated to 4.7.1 and worklets to 0.13.0, calls the shim "stays", and lists babel's explicit plugin as a risk.
- The JS side then never loads real reanimated in the device bundle. The walk step "swipe a flight card" tests the shim and gesture-handler, not reanimated 4.7. The native pods are still linked and built.
- Smallest fix: add one line to risks: "the shim is unconditional, so the walk does not exercise real reanimated". Do not change the shim.

in#7 LOW. The MF-49 row is a defensible but unconfirmed pick, and the panel record rewrite loses card 1's evidence.
- Evidence: .cursor/MCFRONTEND-QUEUE.md:354 is "McApp card 1, the front door" with status line 355 still showing RUNNING for task-313, although board commit eda5a469f says BUILT. docs/reports/panels/MF-49.json holds card 1's work (stage 8, 2026-11-26, "prereg 1 (round 205)"). The plan says the record is "rewritten" like card 8 does with MF-52.
- Smallest fix: in the commit-1 text say "the panel record is rewritten with the prior record kept under a `prior` key", so card 1's evidence is not lost. Make the status line of row 354 a close-out fix owned by the queue's owner, not this card. Keep the grounder's row decision as an open item.

in#8 LOW. A caret pin in T1 and CI reading mean the proof test needs the installed table.
- Evidence: T1 reads mobile/node_modules/expo/bundledNativeModules.json. In Mobile CI, `npm ci` creates it, so it works there. In the push station it needs the mobile install the plan says the orchestrator reinstalls at the fold. T2's CI-Node check reads .github/workflows/mobile-ci.yml from a mobile/__tests__ file, which is a path outside mobile/ read by a phone test. Both are fine, but jest `rootDir` is mobile/, so use `path.resolve(__dirname, '../../.github/...')`.
- Smallest fix: state that path in T2.

## Not checked
- The SDK 58 versions, changelog quotes, jest-expo 58 peer and `template.tgz` contents (no network). The behaviour of nativewind, mmkv, bottom-sheet or google-signin on React Native 0.88.
- Whether `@react-native/jest-preset` changes the jest-expo preset's `setupFiles` or `transformIgnorePatterns`. mobile/package.json has the jest config in-file, with no jest.setup file and no mocks beyond __mocks__/expo-winter.js and @react-native-community/netinfo.js. I did not read those two mocks against their SDK 55-58 APIs.
- Whether the prereg checker accepts the new Files line, and the hook's behaviour on generated files.
- The operator's phone installs, and the Xcode build.

STATUS: ready
