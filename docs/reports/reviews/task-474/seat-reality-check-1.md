# Seat: reality-check: task-474 plan (PLAN-474-v1)
Saved by: the orchestrator, from the seat's hand-back message, verbatim. The seat ran as a read-only agent and wrote no file in the repo; no word of the findings below is the orchestrator's.


Basis: Read-only measurement on /Users/brettpreston_macmini/Buildo-wt-board (board HEAD 168785063; the plan says 1efbdd0fe, so the board has moved). Sources: the task-474 plan text, the three landing folders under ~/Buildo-scratch/mcfrontend, landing-v11/src.html (artifact text, css and tokens), web_landing.content.json and pages.web_landing in static-page.json, the small-pages-v8 html frames, `git ls-tree`/`git diff --stat`/`git show` on wf2/mcweb466 (tip d51a29508) and wf2/mcweb468 (tip abcab6543; it contains card 7), src/app/globals.css, and node one-liners for WCAG ratios. I checked the plan's F1-F16 and all 27 landing-table rows against the v11 source. No file was written, and I ran no tests, generators or servers.

## Checked and clean
- **F1 headline claim holds.** landing-v9/index.html is dark (`color-scheme:dark` at :56; 11 Nov 16:09). landing-v10 src.html and index.html have `color-scheme:light` at :81 (19:43). landing-v11 src.html has `color-scheme:light` at :76 (12 Nov 09:15) and index.html at :92 (09:19). All dates in F1 match `ls -lT`.
- **The built page is v9 text.** Comparing visible text, "Cancel any time" as a separate hero term, "Replay", "View report" and "Pulling lot records" appear in v9 but not v11. The built hero.term.cancel ("Cancel any time") and the View-report region match v9. v11 moves "Cancel any time" into the "Then $9.99 / month, CAD, plus HST" line, as the plan says. Commits aad56b804 and 4501903ea exist.
- **The pasted RR-0545 headings are in v11 and in the built content.** They are: Lot Intelligence; Show your clients what's possible!; Know the lot before the showing.; Sized. Costed. Sourced.; From one address to costed options.; Get alerts on new possibilities; Try it on your next listing.
- **Landing table (section 3): 25 of 27 rows check out.** The two wrong rows are rc#4.
  - Rows checked: ground, type and tokens; top bar; lockup; headline; sub line; trial terms; fine print; sample frame; hand-off; sample caption; uses; figures; steps; step 2 and step 3 pictures; offer; plan boxes; trial-box extra line; Enterprise; foot; footer; favicon; reduced motion.
  - Sticky nav, white with a hairline and a small amber button: src.html:108 and :403-411.
  - Lockup 28px bold ink: :122. Headline 800 64/68 with "possible!" in amber-ink: :124-125.
  - The v11 hero line "1 month free · N reports · Card required · Then $X / month, CAD, plus HST. Cancel any time." is at :422. The built content has only "{n} reports", "Card required" and "Cancel any time".
  - Uses card with `<q>` quoted questions: :476-478. Sheet with heading cell and two large amber-ink figures (48px): :271, with seven figure cells in all.
  - Step 3 alert card "New / Can you build bigger? Now up to 3,122 sq ft / Approved nearby · 12 Sample Ave": :510. The ILLUSTRATION ONLY comment at :39-40 is real.
  - Step 2 takes `RC_OPTIONS.slice(0,3)` (build.mjs:112). The "Extra reports need a paid plan." line, the Enterprise link to /contact, and the foot's second sentence ("Unused reports don't carry over.") are all present in v11.
  - The v11 footer reads Pricing, Terms, Privacy, Help & Support and © MaxBLD (:533-537). The built footer words are Terms of Service, Privacy Policy and Help & Support.
- **F2, F3, F4, F5.** layout.tsx:15-16 force dark. The test pin is at maxbld-web-pages.logic.test.ts:202-206. bg-zinc-950 is in StaticBinding. Card 7's schema has `look` as an enum with only `daylight`. WEB_DAYLIGHT_LAYOUT (466 StaticBinding:152) has `boxes: md:grid-cols-2` against the dark table's `md:grid-cols-4`. The `let L` swap is at :419. Commit 4a6d8cd90 exists. The `--color-report-*` block is at globals.css:88-123.
- **F8: 19 web goldens on the board.** The board has 89 `*.web.json` files in total. The 19 are web_landing 2, web_help 1, web_terms 1, web_privacy 1, web_maxbld_error 2 and mobile_parcel_search 12 (ambiguous, empty, error, loading, miss, rate_limited, redirect, reports_left, schema_drift, static, suggest, unauthorized).
- **F9, F10, F12-F16.**
  - Footer: footerNode.ts has the `copyright` role, and "© MaxBLD" is at mobile_parcel_search.content.json:2.
  - Host table: `/account/delete` and the two API paths are absent from MAXBLD_ROUTES.
  - Spec 96 :274-275 says not shown app content, and later "not signed out (a forced sign-out would loop on the next sign-in)".
  - Privacy copy is at web_privacy.content.json:38.
  - Queue: "Next free id: MF-100" at .cursor/MCFRONTEND-QUEUE.md:5; ~/Buildo-scratch/ids stops at MF-99.
  - The McTest `delete_account` step waits on MF-52 (scenarios.json:371-375).
  - No `next/font` anywhere in src; Spec 117 :164 says "no next/font load".
- **Phone words (item 5) exist as quoted.**
  - mobile_parcel_account.content.json:14-19: "Delete account", "This deletes your profile and Tracked Lots.", "Log back in within 30 days to keep it. After that it can't be undone.", "We couldn't delete your account. Try again.", "Keep my account".
  - mobile_parcel_opening.content.json:18-20: "Keep your account?", "It's set to be deleted on {date}.", "Keep my account".
  - Frame 17 state 4 in delete-account.html reads "Account scheduled for deletion" / "Log back in within 30 days to keep it. After that it can’t be undone." / "Back to log in". State 6 reads "Keep your account?" / "It’s set to be deleted on {date}." State 7 reads "We couldn’t delete your account. Check your connection and try again." That differs from the phone's "Try again." line; the plan says "phone's words", which is consistent.
- **"At least 6 characters" matches the repo.** supabase/config.toml:195 has `minimum_password_length = 6`. The frame notes cite :192 on origin. mobile/src/lib/supabaseErrors.ts:21 says "Password must be at least 6 characters." The cloud dashboard value is not checkable here; config.toml:193 says the cloud dashboard "gets the same toggle".
- **Contrast (WCAG), computed:**
  - ink #1d1b18 on paper 15.24; on white 17.18.
  - t2 #4d4841 on paper 8.03; on white 9.06; on band 7.22.
  - t3 #655f55 on paper 5.61; on white 6.32; on band 5.04.
  - amber-ink #9a4a07 on white 6.26; on paper 5.55; on amber-soft 5.59.
  - ink on amber #f59e0b 8.00; on amber-hi 10.29.
  - --no #b3261e on white 6.54; on paper 5.80.
  - --ok #1a7340 on white 5.88; on paper 5.22.
  - --field #8a8172 on white 3.84, which passes the 3:1 control edge.
- **Token twins in globals.css.**
  - paper = report-page #f4f1eb; card = report-card #fff; well = report-tile #faf8f4; stage = report-stage #efe9df.
  - line = report-line #e9e3d8; line2 = report-button-border #d9d0c1; field = report-field #8a8172.
  - ink = report-ink #1d1b18; t2 = report-muted #4d4841; t3 = report-soft/-quiet #655f55.
  - amber = report-amber #f59e0b; amber-ink = report-amber-ink #9a4a07 (also report-option-label); amber-soft = report-amber-soft #fdf1d8.
  - ok = report-ok #1a7340; no = report-no #b3261e; sh-2 = --shadow-report-card.
- **True re-stamp number.** The count on wf2/mcweb466 and wf2/mcweb468 is 100 web goldens, identical lists (the board has 89). The 11 additional goldens are card 7's: web_checkout_cancel 1, web_checkout_success 4, web_plans 6. These are already Daylight. The 19 dark goldens stay 19, but web_landing's two files are already rewritten by card 7 (+165 lines each) and are re-stamped from that version. Card 8's `web_account` goldens are not on mcweb468 yet, so they are not countable. The T5 "byte-identical" set is therefore 11 plus card 8's. rc#3 is a related point on size.

## Findings
rc#1 MED. The claim "The 30 days is typed three times" (F10, D1: "the one home of the typed 30") is false. There are at least five TypeScript sites plus two SQL sites.
- Evidence: `grep -rnE "(\b30\b).*(day|window|RECOVERY)" src` returned:
  - src/app/api/parcels/entitlement/route.ts:41 (`DELETION_WINDOW_DAYS = 30`)
  - src/app/api/user-profile/reactivate/route.ts:63 (`daysElapsed >= 30`; the plan says :61)
  - src/app/api/subscribe/portal-session/route.ts:66 (`Math.ceil(30 - daysElapsed)`)
  - src/app/api/user-profile/route.ts:90 (`Math.ceil(30 - daysElapsed)`)
  - migrations/233_pg_cron_maintenance_catalog.sql:48 and migrations/235_offboarding_sweep_hardening.sql:61 (`INTERVAL '30 days'`)
- The portal-session and user-profile GET routes are not in D1's "read by" list, so after D1 two typed 30s remain on the same page's data path. The entitlement comment (:23) also claims the window is typed in "user-profile/reactivate routes".
- Fix: in F10 and D1, replace "three times" with "five TypeScript sites (entitlement:41, reactivate:63, portal-session:66, user-profile route:90, plus delete's comment) and the two SQL statements (233:48 superseded by 235:61)". D1 must either move portal-session and user-profile GET onto `DELETION_WINDOW_DAYS` or name them as left typed. T9's "the window is the one constant" must list all of them.

rc#2 MED. Q2 B names "the busy label" as something to build, but the built MaxBLD form already has one in all four modes. The plan's own Q2 list of what is missing does not include it, so B overstates the work. The hint line and the terms checkbox are also under-specified.
- Evidence: LoginForm.tsx renderMaxbld on wf2/mcweb468 renders `{loading ? t[k.busy] : t[k.submit]}` with `KEYS` login/signup/reset/set. web_login.content.json:12 "Logging in…", :22 "Creating account…", :32 "Sending…", :41 "Saving…". The frame login.html state 2 shows "Logging in…" with `aria-busy="true"`, so the login one already matches.
- Absent from the built form (no match for Show, aria-pressed, characters or minLength inside renderMaxbld; `minLength={6}` at :470 is the Buildo branch):
  - Show: the frames have it on login (3 frames), create-account and reset-password state 3 (two fields), with aria-label "Show password".
  - "At least 6 characters." under the password on create-account state 1 and reset-password state 3; the create-account error state reads "Use at least 6 characters."
  - "Must match the new password." under the confirm field (reset-password state 3). Q2's "hint line" counts only one.
  - The terms checkbox "I agree to the Terms of Service and Privacy Policy." (create-account state 1; the plan mentions it only for the D-2 b step).
  - "Continue with Apple", "Resend link", "Confirm your email first.", "Link expired" with "Send a new link" (the frame wording differs from the built keys).
- Fix: in Q2 B and Group A, say "Show and the hints 'At least 6 characters.' and 'Must match the new password.'; the busy label already exists in all four modes (web_login.content.json:12, 22, 32, 41) and is only restyled". Say which of the frame's other items stay out (checkbox, Apple).

rc#3 MED. The size claim is understated and not substantiated. "About 55 files; 7 to 9 lane days".
- Evidence: the Files line has 52 entries, 5 of them directories (`src/tests/fixtures/surfaces/`, `scripts/surfaces/parcel_product/F06/surfaces/` and others), not files. Card 7's actual range (`git diff --shortstat 4c9f16372 wf2/mcweb466`, the merge-base with the board) is 111 files, +10168/−431, over 12 commits; 98 files outside fixtures (+6768/−393). Card 8's range is 119 files, +11735/−456. The 12 card-7 commits are author-dated 2026-11-28 09:17-11:05, so I can't confirm "lane days" against card 7's real duration.
- Card 9's own scope is 19 goldens plus the rest of Groups A-E, which is the same order as card 7. "About 55" is not the file count of a card this size.
- Fix: in "Size, honestly", replace "About 55 files" with "52 Files-line entries (5 are folders); the real count is likely 80 to 120 files, as card 7 (111 files, +10168/−431) and card 8 (119 files)". Drop or measure the "7 to 9 lane days" figure.

rc#4 LOW. Two landing-table cells are wrong against the v11 source.
- "Main button: full-width amber, ink text, arrow". The hero button is `.btn.p` inside `.act {display:inline-grid}` with `.act .btn.p { min-width:300px }` (src.html:128-129). It is only `width:100%` at the narrow breakpoint (:360). The full-width button (:201) is the demo's `.dm .cta`, not the hero's.
- "Sub line: 'MaxBLD' branded and 'the specific lot you enter' in bold ink". The phrase is weight 600 (`.hero .sub .ex`, :127); MaxBLD is the 800-weight two-tone `.wmi` with amber `<b>BLD</b>` (#b45309, :92). The N3 hero role should say semibold and two-tone, not bold ink.
- Fix: edit those two cells to "amber button, min-width 300, full width on narrow screens" and "the phrase in semibold ink; MaxBLD in the two-tone wordmark".

rc#5 LOW. Line and wording slips.
- reactivate/route.ts: `daysElapsed >= 30` is at :63, not :61 (F10).
- The plan says delete/keep words are "copied under the same key names". The phone strings use a straight apostrophe ("can't", "couldn't", "It's"). The frames and the web landing content use curly ’ ("what’s", "can’t"). T10 "the words equal the phone's keys" needs one stated apostrophe rule.
- Fix: correct :61 to :63; add the apostrophe rule to T10.

rc#6 LOW. The Daylight token gap list is incomplete and one contrast point is unflagged.
- No twin in globals.css for these artifact tokens:
  - --band #ebe5da, --wm #b45309, --sh-3 (all named in the plan);
  - --amber-hi #fbbf24 (the hero and demo button hover, src.html:100, :202; `grep -i fbbf24 src/app/globals.css` is empty);
  - --sh-1 (src.html:103, :221 secondary button shadow);
  - --sage #d9ddc8 (defined at :68, not shown in a used row).
- The plan covers band, wm and sh-3 only. The button hover (amber-hi) needs a decision, since T2 forbids amber-500 class strings.
- Contrast: --wm #b45309 on paper is 4.45:1, below 4.5, and 4.01:1 on --band. It is safe only as large wordmark text, which the artifact uses at 22px+. The plan's remap to amber-ink (5.55 on paper, #9a4a07) passes, but it is a visible colour change from the artifact's BLD amber, so the walk should say so. t3 on band is 5.04 (fine). No pair that carries body text fails; the 3:1 pairs (ink on amber 8.00, field 3.84) pass.
- Fix: add --amber-hi (hover) and --sh-1 to the token-delta list or say hover uses a named existing token. State that BLD in report-amber-ink is a deliberate change from #b45309.

rc#7 LOW. N2 (Inter) is under-specified against both Spec 117 and the artifact.
- Spec 117 §4.1 (:162-165, scale table :167-171) says "Ratify (do not change now)" for the admin tool and "for any future brand-primary web surface… load via next/font/google for Inter". Its heading scale gives H1 700 and body 400. The artifact loads Inter weights 400, 500, 600, 700 and 800 from a Google Fonts `<link>` (src.html:12-14: preconnect to fonts.googleapis.com/gstatic plus the css2 stylesheet), and uses 800 for the h1, lockup wordmark and figures.
- No font is loaded on the web today (F12 is true; `grep next/font src` has no hit). The plan's N2 says only "Loading the Inter font".
- Fix: in N2, state `next/font/google` (self-hosted, no runtime request to Google, which is what the spec says, unlike the artifact's `<link>`) and the weights 400, 500, 600, 700 and 800. Note the spec's table lists 400 and 700 only, so the 800 headline weight needs a ruling or a spec note.

## Not checked
- The web sign-in family's actual rendering, and Mantine's light-variant contrast (as the plan's own R2). I read the class strings only.
- The published artifact itself. I used landing-v11/src.html and index.html. I did not open the screenshots under shots/.
- Whether MF-76 is "DONE" as the plan states. The queue shows Status DONE lines near :516-540 but I did not map each to its row.
- Whether the 12 mobile_parcel_search `.web.json` goldens can be rebuilt without touching the phone's generated copy (plan's own UNVERIFIED).
- Whether card 8's `web_account` goldens or MF-100 prereg/panel files exist anywhere. None is on mcweb466 or mcweb468 yet.
- The Supabase cloud dashboard's minimum password length (only the local supabase/config.toml:195 was read).
- The remaining v11 table rows I did not quote (Replay and progress line, reduced motion detail, 1080/640/360 breakpoints). I checked the breakpoint css at :342-389 only for the button and the h1.

STATUS: ready
