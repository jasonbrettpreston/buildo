# Seat: regression: task-474 plan (PLAN-474-v1)
Saved by: the orchestrator, from the seat's hand-back message, verbatim. The seat ran as a read-only agent and wrote no file in the repo; no word of the findings below is the orchestrator's.


Basis: I read the card and plan (`backlog task view task-474 --plain`) and anchored on history. I used `git log` and `git log -S` on layout.tsx, delete/route.ts, reactivate/route.ts, host-policy.ts, LoginForm.tsx and footerNode.ts. I read the commit body of 82a5e2528. I used `git show`/`git grep` on wf2/mcweb466 and wf2/mcweb468 for `look`, FE-59, FE-60 and the card-8 guard. I read the two routes in full, the phone hooks, Spec 96 :270-275, Spec 117 :144-152, and the MF-91 queue notes. I did not duplicate FINDINGS-PLAN. No file was written and no test was run. I did not search the 84 earlier findings by id, so overlap with them is possible.

## Checked and clean
- **Origin of the dark scheme.** layout.tsx was written once, by 82a5e2528 (MF-44, 2026-11-11), whose body says "uses the existing provider forced dark". The file header cites Spec 117 §6.1 S-002 "the S-002 search page is dark".
  - It was not a contrast defect and not a Mantine-defaults accident. It was a design ruling: Spec 117 §3.4 (:148) says the brand-primary experience is dark-only.
  - The pin at maxbld-web-pages.logic.test.ts:202-206 comes from the same commit. It was added as OUTPUT-panel "regression 2", so each provider layout carries its own scheme and the admin and web layouts cannot cross.
  - RR-0545/0546/0541 supersede it. The plan flips the pin and keeps the admin pin (T1).
- **Mantine scheme blast radius.** The only users of `ColorSchemeScript` and `MantineProvider` in `src/app` are the (maxbld)/parcel-tool layout and the (maxbld)/admin layout.
  - Admin has its own forced-light layout. A scheme change in the parcel-tool layout cannot reach it.
  - The parcel-tool prefix is refused on every other host (host-policy.ts :32), so the non-MaxBLD web is unaffected.
  - No `@mantine/notifications` import exists in src.
  - Mantine parts are used only by SearchBinding (Stack, Group, Title, Text, TextInput, Button, Alert, Loader).
- **Amending a RULED register row.** FE-59 is "RULED 2026-11-28 (RR-0541)". The repo rule is a dated note with "prior text kept" (M-246, Spec 137 rule 10), and the plan does that ("FE-59 gets a dated note, prior text kept"). The Spec 135 header rule 3 allows RULED rows. The plan complies.
- **Pure-move behaviours the plan must enumerate** (each written by a past fix; all are in the routes today). The phone only distinguishes 2xx from non-2xx. delete-account.tsx:34-42 and useKeepAccount.ts:25 use `fetchWithAuth` in try/catch with no body or status parsing. If the routes keep their status and body mapping, as the plan says, the phone is safe.
  - Delete: create-if-missing insert (2405c1708, App Store 5.1.1(v)).
  - Delete: `FOR UPDATE` row read inside one transaction, with idempotent 200 for `already_deleted` (934c57dd8).
  - Delete: orphan subscription with no stored customer sets `stripe_cancel_failed_at` (the debt marker).
  - Delete: Stripe cancel at period end is loud but non-fatal, and writes the marker on failure (a8af9dcfc).
  - Delete: `no_profile` gives 500.
  - Reactivate: 404 when no profile, 400 `NOT_DELETED`, and 400 `RECOVERY_WINDOW_EXPIRED` at `daysElapsed >= 30`.
  - Reactivate: Stripe I/O happens before the transaction.
  - Reactivate: the watermark is re-stamped to NOW(), not NULL (031844877).
  - Reactivate: the manufacturer account restores to `admin_managed`.
- **Host closure intent.** No commit or note records a deliberate closure of the user-profile routes. `git log -S'user-profile'` on host-policy.ts returned nothing. They are absent only because the table is default-deny ("every other path ... refused with a 404"; host-policy.ts header :5-7). It is pinned: host-policy.logic.test.ts:44 lists `/api/user-profile` in NOT_MAXBLD. Adding only the page row `/account/delete` and not an API row keeps that intent and that pin green.
- **Spec 96 §10 versus scope local.** The Spec 96 :274 text ("must not be shown any app content ... not signed out") and the 2026-11-26 dated note forbid a forced sign-out by the gate when a pending-deletion person arrives, because it would loop on the next sign-in. A user-initiated sign-out after the person presses Delete is a different act. The phone does the same: delete-account.tsx:42 calls `signOut()` after a successful delete. The plan's scope-local sign-out after delete does not breach the spec.
- **LoginForm other branch.** `variant` is optional and "Without it the Buildo screen below renders exactly as before" (header :33-34; added by 989b77451). The only other change was 363676547 (MFA). LoginForm.ui.test.tsx locks the Buildo branch's behaviour (plain sign-in, TOTP step-up) but not its markup; maxbld-auth.logic.test.ts locks the MaxBLD variant.

## Findings
rg#1 MED. Spec 117 §3.4 (:148) still says "Do not introduce a light-mode toggle for the brand-primary experience without a new spec", and :152-153 and :329 are written for a dark web. The plan's Group E adds only a dated note to §6.1. RR-0546 supersedes the rule, but the text stays self-contradictory unless the note also names §3.4. The pin comment in layout.tsx and the test comment at :202 cite §6.1 only.
- Evidence: `grep -n -i daylight docs/specs/00-architecture/117_maxbld_brand.md` found no Daylight ruling on the brand-primary web. `sed -n 148p` shows the dark-only sentence.
- Fix: in Group E, write the Spec 117 dated note against §3.4 as well as §6.1, quoting RR-0546 verbatim, prior text kept.

rg#2 MED. Removing `look` and the `WEB_DAYLIGHT_LAYOUT` swap leaves live dependents on both card branches that the plan's "deleted" list (`let L`, try/finally, `LOOKS`) does not name.
- wf2/mcweb468 StaticBinding.tsx:468 (card 8) holds `if (L !== WEB_DAYLIGHT_LAYOUT && ... p.act !== undefined) fail('an act is drawn on a Daylight page only (look: daylight)')`. Deleting the constant breaks card 8's compile and its fail-closed lock.
- Both branches have static-page.logic.test.ts:329/353/358 (`SCHEMA.$defs.page.properties.look` equals `{enum:['daylight']}`), :385 (468), and static-web-binding.ui.test.tsx:212-250 (466). That block has `page(look: 'daylight' | null)`, `daylightProblems`, and the header text "a page with no look is drawn as before".
- FE-59's lock is that same ui test file (`Lock: src/tests/surfaces/static-web-binding.ui.test.tsx`), so the file must stay and the amended row's lock must still resolve (Spec 135 rule 5). FE-59 and FE-60 also appear in the generated handbook as fe.59 and fe.60, and Spec 136 must be regenerated.
- On the "goldens byte-identical" claim: `git grep look wf2/mcweb468 -- src/tests/fixtures` finds no `look` in any fixture, so the key is not in any tree. That half holds. It holds only if the new `WEB_STATIC_LAYOUT` equals card 7's Daylight values key for key. Card 7's `boxes` key is `md:grid-cols-2`, and the landing needs four across, so the landing's four-across must be a new key, not a re-valued shared one. Otherwise the card 7 plans-page goldens move.
- Fix: add to Group A that the `act` guard becomes "an act only in a prose section" or is removed, naming FE-60. List the card-7 `look` tests as rewritten, not just flipped. Strengthen T5 to assert `WEB_STATIC_LAYOUT` equals card 7's table on every key card 7 uses, with the landing's four-across as a separate key.

rg#3 MED. The plan says delete and keep are safe against CSRF through "the framework's same-origin check" and SameSite lax. I found no earlier review of that for any MaxBLD server action.
- `grep -rniE "csrf|same-origin|allowedOrigins|SameSite|\borigin\b"` over docs/reports/reviews/task-271, task-468 and task-466 returned only unrelated "origin:" citation lines.
- next.config.* has no `serverActions`/`allowedOrigins` setting (grep empty); package.json has next ^15.1.0.
- The cookie options in server.ts:33 and middleware.ts:41 are `sameSite: 'lax'`, with no test pinning them.
- The existing MaxBLD actions (sign-in, sign-up, reset, set password, sign-out) are credential-bearing forms and not destructive. Delete is the first destructive cookie-authenticated action on this host, and both old routes have no Origin check at all.
- Mitigation already in the plan: delete is a second screen with a confirm button (RR-0523 Q4 A).
- Fix: add one test in T9 or the actions test (a request carrying a foreign `Origin` does not run delete). If that cannot be proved, say the confirm screen plus SameSite lax is the whole bar and record it as an accepted risk in the card's dated note.

rg#4 LOW. The delete route's comment block (route.ts:146-173) records a known session-revocation gap: the access token stays valid about an hour. It says "Revisit if/when a wave touches reactivate/route.ts" and implement ban plus unban as a matched pair. The plan touches both routes in D1 and states a pure move. The web `scope: 'local'` sign-out clears only the web cookie; the phone session and any other device keep a live token until expiry, exactly as today. That is acceptable but should be said. D1's "closed outcomes" must also carry the `daysElapsed >= 30` check as the same comparison as `DELETION_WINDOW_DAYS` in the entitlement route (`>=` here, a different test there). Merging the two typed 30s must not change either comparison.
- Fix: in D1 add "the known-gap comment is moved with the code, and the ban/unban revisit note is carried over unchanged". Add that each of the 30-day comparisons keeps its operator.

rg#5 MED. The shared footer (MF-91: "this is a shared component"). footerNode.ts is the one builder for StaticBinding, SearchBinding and ReportPage (plus admin/report-preview), with a six-key `FooterLayout` and a fixed `FOOTER_TEXT_KEYS` (terms, privacy, help, copyright). The plan lists footerNode.ts in Files and adds a wordmark, a Pricing link and © to the landing footer.
- A Pricing link and wordmark can be done as page-row parts of the landing in static-page.json with no change to footerNode.ts. A new `FooterLayout` key, a new role, or a new `FOOTER_TEXT_KEYS` entry would hit the search and report footers and fail `pickFooterText` for every content file (it throws on a missing key). It would also move site-footer.ui.test.tsx and site-footer-route.ui.test.tsx assertions and the 12 `mobile_parcel_search.*.web.json` goldens.
- The phone does not use footerNode (web only), but "footer.copyright" is a content key in the phone's mobile_parcel_search content. © for the static pages must come from the static content, not from an edit there.
- Fix: state that the landing's wordmark band and Pricing link are static-page-row parts only, footerNode.ts and `FOOTER_TEXT_KEYS` are unchanged, and the link words "Terms of Service / Privacy Policy / Help & Support" stay the shared ones. Add a test that the report and search footers are byte-identical before and after.

rg#6 LOW. LoginForm restyle plus Show, hint and busy. The risk is in shared handlers, not markup: the state and `handleMaxbld` code at LoginForm.tsx:136-186 serve only the MaxBLD variant, and the Buildo render path at :370 starts after `renderMaxbld`. No existing test locks the Buildo branch's class strings or markup, only its behaviour. T6's "Buildo branch's markup is unchanged" is a new test, so it must be written first and shown green against the unchanged Buildo render before any edit.
- Fix: in T6 snapshot the Buildo-branch render before the edit and compare after. Keep Show, hint and busy state inside `renderMaxbld` or under a `variant` guard.

rg#7 LOW. The Mantine scheme flip changes three existing test harnesses that hard-code `scheme: 'dark'`. They are search-web-binding.ui.test.tsx:29 and static-web-binding.ui.test.tsx:39, both `AdminMantineProvider scheme 'dark'`. render-smoke.logic.test.ts:38 already uses `'light'`. The plan's T3 says the dark-class assertions flip but does not name the harness provider.
- Fix: add "the two `provided` helpers move to `scheme: 'light'`" to T3.

## Not checked
- No Next.js server-action Origin behaviour was read in node_modules (not opened), so rg#3 rests on the repo's lack of evidence, not on the framework source.
- I did not read the whole plan after line 150 of the task output, only the Group A/D, tests T1-T9, risks and decision lines I grepped. Some points above may already be covered in unread plan text.
- I did not diff card 7's Daylight table against the dark table key by key, so the exact key equality in rg#2 is untested.
- I did not trace Mantine rendering under the light scheme (the plan's R2 says the same).
- I did not read `authStore.signOut` on the phone, so I did not confirm the scope it uses (global or local).

STATUS: ready
