# Seat: reality-check: task-479 plan (PLAN-479-phone-now)
Saved by: the orchestrator, from the seat's hand-back message, verbatim. The seat ran as a read-only agent and wrote no file in the repo; no word of the findings below is the orchestrator's.

Verdict: not safe as written. Built exactly to this plan, he would still see differences on the phone, and some are ones he already named on the web. The plan reads the mock's CSS well, but it has no pass rule and no list of departures he can accept or refuse.

Method: I read the plan, REVIEW-A, login.html lines 30-332, create-account.html 255-326, opening.html and search.html shelf rules, and the code at the cited mobile lines. I ran only read-only commands, including `xcrun simctl list devices`. I ran no build.

### reality-check#1 (HIGH): Primary-button shadow and Google-button shadow have no plan line (REVIEW-A #9)
Evidence: login.html:127 `.btn.p { ... box-shadow:0 1px 2px rgba(var(--sh),.12), 0 6px 16px rgba(217,119,6,.2) }`. login.html:128 `.btn.s { ... box-shadow:var(--sh-1) }`. The plan cites :126-128 only for amber, ink text, 700 16/24, radius 12 and the white button border.
Why it matters: this is a difference he already flagged on web, and the plan quotes no value for it.
Smallest plan change: add a shadow line for the primary and second buttons, with a note that RN shadow on iOS is `shadowColor/Offset/Opacity/Radius` plus Android `elevation`. Name Android as a departure.

### reality-check#2 (HIGH): The plan's picture proof has no pass rule, so a mismatch can pass
Evidence: plan :50 "The lane lists every remaining difference under each pair; none is left unsaid". Plan :49 says the busy button and ErrorBoundary are not captured and "proven by the behaviour test".
Why it matters: after RR-0581 and RR-0582 a lane can build a visibly different page, list the difference, and still call it done. That is the web failure repeated. The behaviour tests check classes, not looks.
Smallest plan change: add a rule. Each pair must be measured against the mock (sizes, colours, positions). Any difference not on an operator-approved departure list fails the lane. The operator signs the index page before the fold. For busy, focus, disabled and ErrorBoundary, either force the state with a debug flag or show a rendered test shot.

### reality-check#3 (HIGH): The simulator widths are not fixed, and the build recipe is missing
Evidence: plan :47 lists "iPhone 17e, 17, Air, 18 Pro" and never names one. `xcrun simctl list` also shows iPhone 18 Pro Max and iPhone Duo. Plan :81 UNVERIFIED "that iPhone 17e is 390 pt wide". The mock is 390 (login.html:329 "390 px").
Why it matters: my recollection is that the 17, Air and 18 Pro are wider than 390 pt (about 402 to 420). A shot from one of those cannot sit beside the 390 mock. I did not confirm any device's width.
Smallest plan change: name the 17e and have the lane check the width from the shot (1170 px at 3x). If it is not 390, pick another device or record the width.

Evidence (build): device-walk/steps.txt. The device build needed a fresh `ios` folder and a patched entitlements file. It also pointed at the wrong backend four times. The final line is "Build 6 uses http://Bretts-Mac-Mini.local:55321 and http://Bretts-Mac-Mini.local:3101".
Why it matters: the plan says only "builds from its worktree", and `mobile/ios` is local and untracked. It does not say how to make that folder, which public URLs to pass without touching an env file, or which stack to use. The wrong-password and expired-link shots need a live backend and the test web server. A simulator build needs no signing, which is good, but the plan does not say so.
Smallest plan change: add a four-line recipe. Create the ios folder from a prebuilt copy or by prebuild in the scratch worktree. Pass the two EXPO_PUBLIC URLs on the command line, using the test stack (55321 and 3101). Run a debug or release build for the simulator. Forcing the "Link expired" frame with a bad code works without the backend.

### reality-check#4 (HIGH): The state-4 banner and the Create-account email states are not built, so the Log in page is not whole
Evidence: login.html:318 draws the banner "Confirm your email first. Resend link", with a warning icon on a tinted box. login.html:222 `.banner { ... background:#fbeceb; border:1px solid rgba(179,38,30,.35)`. Plan :73 gives "Confirm your email first", "Email confirmed" and "Send a new link" to task-476.
Why it matters: that state is drawn on the page this lane builds, and RR-0582 says "exactly as Small Pages". Moving it to 476 is not named as a departure.
Smallest plan change: either build the banner (its values are at :222-224) or add it to the named departures with an owner and date.

### reality-check#5 (HIGH): Question 3 relies on "the mock's error" for the unticked terms box, and the mock has no such words
Evidence: plan :70 "Create account refuses with the mock's error when unticked". create-account.html:326 (the notes) says only "Create account stays enabled and the error names the box if it is unticked". No frame under create-account.html draws that line. The five frames show no unticked error.
Why it matters: the lane would invent the wording, and the operator sees it for the first time on the built page.
Smallest plan change: write the exact error text, and where it sits and its colour (14/20 `#b3261e`, below the box, per :81), in the plan. Ask the operator to approve it.

### reality-check#6 (MED): The plan does not say how the page is laid out on a phone (left axis, top start, scroll, keyboard)
Evidence: the code has `<ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}` and `items-center justify-center px-6` (sign-in.tsx:466-478). The mock is `.screen.auth { padding:24 16 32; padding-top:48 }` with a 24 gap and a left axis (login.html:62-63).
Why it matters: left axis versus centred is the most visible layout difference. The 16 px gutter versus the code's `px-6` (24) is another. The plan never says to drop the centring, and does not say whether the mock's 48 includes the status-bar inset. On a small phone with the keyboard open the mock gives no scroll rule.
Smallest plan change: add a line: top-aligned, left axis, 16 side padding, 24 gap, 48 top below the safe-area inset (or including it, stated), scroll when the keyboard is open.

### reality-check#7 (MED): Focus, disabled, selection, caret and the "Forgot password" row offset are unmentioned
Evidence: login.html:133 `.in:focus-within { outline:2px solid var(--amber-t); outline-offset:2px }`. login.html:139 `:focus-visible` and :140 `.btn.p:focus-visible { outline-color:var(--ink) }`. login.html:135 `.btn:disabled { background:var(--s-tile); ... color:var(--soft) }`. login.html:52 `caret-color:var(--amber-t)`. login.html:169 `.row-r { ... margin:calc(-1 * var(--sp-2)) 0 }` (REVIEW-A #11). login.html:72 h1 letter-spacing -.01em.
Why it matters: REVIEW-A #11 "spacing" has no plan line. On the phone, typing in a box and pressing it is the first thing he does.
Smallest plan change: add a small block for these. A 2 px `#9a4a07` ring on focus (or a named departure), cursor colour `#9a4a07`, the -8 offset on "Forgot password?", h1 tracking, and a disabled look.

### reality-check#8 (MED): Several mock details are not in the plan as values
Evidence: login.html:173 `.foot .ln { column-gap:var(--sp-16) }` (16, plan has it), but `.foot { margin-top:8 }` (:172) is not in the plan. Create-account state 3 (create-account.html:297-299) has these elements:
- a secondary "Resend link" button;
- an underlined "Back to log in" in `.btn.g` (underline offset 4 and colour soft, :129; a different style from `.link`);
- the small text "Not there? Check your spam folder. Wrong address? ..." at 13/18.

State 4 (:306-309) has a 48 px green mark `#e3f0e7` with a `#1a7340` tick. Plan :20 cites these states' lines but gives values only for the title and lead.
Smallest plan change: add the missing values, or defer them by name with an owner.

### reality-check#9 (MED): Shelf details are partial
Evidence: opening.html:103 `.tabbar a[aria-current]::before { top:0; left:30%; right:30%; height:2px; border-radius:0 0 2px 2px; background:var(--amber) }`. opening.html:100 `padding:0 var(--sp-8) var(--sp-24)` (0 8 24). opening.html:101 `min-height:56px; gap:2px`. The code has `minHeight: 44, gap: 4` and a bottom pad of `Math.max(24, insets.bottom)` (ParcelShelf.tsx:58 and parcelSearch.ts:75).
Why it matters: the plan says "2 px amber marker" and "height still 82", but not the 30% inset, the bottom-corner radius, the 56 min height, 2 gap, or what happens with a 34 px home-indicator inset (the mock fixes 24). Lucide's default stroke is 2, not the mock's 1.75 (search.html:270), and the plan states 1.75 only in the premises.
Smallest plan change: add those five values and `strokeWidth={1.75}`.

### reality-check#10 (MED): Named departures are partly silent, and two recommendations run against the rulings
Evidence: plan :84 puts "underline offset and uppercase letter spacing" in UNVERIFIED only. Shadows are nowhere. The BLD colour is plan :43 "BLD uses text-report-amber-ink (#9a4a07); the mock is #b45309", which sits in a tail sentence of section 3 and is not a question. Apple's button is a native `WHITE_OUTLINE` (plan :22) with no mock border or shadow.
Why it matters: RR-0582 says "exactly the same". The BLD colour, shadow and Apple look are visible, and the operator never sees them listed.
Smallest plan change: make one "Named departures" table: font, BLD colour, shadows (iOS vs Android), Apple button, underline offset, tracking. Each gets a one-line reason and a yes/no for him.

### reality-check#11 (MED): Open questions: three are already settled or conflict with a ruling, and some are missing
Evidence: plan :68-75.
- Q1 Forgot password: the mock draws it (login.html:268) and RR-0582 settles it, so A is the only answer, not a question.
- Q2 Google and Apple on Create account: option B drops buttons the mock draws (create-account.html:272). RR-0582 rules against B.
- Q3 terms box: RR-0594 already rules the box in, so only option B (record the tick) is open.
- Q5 font: recommending the system face (A) cuts against "exactly the same". This one is a real operator choice but needs the cost shown.
- Missing: the state-4 banner (see #4), the wording of the unticked error (see #5), and the Apple look.

Smallest plan change: mark Q1, Q2 and the box part of Q3 as "ruled", and add the three missing items.

### reality-check#12 (LOW): Dark appearance coverage is thin
Evidence: plan :48 captures one status-bar shot with the simulator set to dark. app.json:9 is `"userInterfaceStyle": "automatic"` today.
Why it matters: setting `light` stops the OS flipping the page, but the on-screen keyboard, the native Apple button and system sheets can still follow the setting unless that is checked. The plan shows only the status bar.
Smallest plan change: capture the Log in and shelf pages with the simulator set to dark, and confirm the keyboard.

### Checks that passed
- I spot-checked 18 mock citations and found no wrong line or value: login.html :72, :81, :84, :85, :86, :107-110, :126-127, :128, :132, :134, :141, :170-171, :172-174, :266-267, :273, :287, :329, and create-account.html :269, :286, :297-299, :318-319.
- The code cites hold: app.json:9-13, package.json:31 and :43, tailwind.config.js:53, ErrorBoundary.tsx:51, :52 and :62, sign-in.tsx:466, :474, :541, :579, sign-up.tsx:227-314, and ParcelShelf `Compass` with fill. The plan's claim that StatusBar is absent from app and src holds, because `grep` finds nothing.
- The Apple button type `CONTINUE` is right for the mock's "Continue with Apple".
- REVIEW-A coverage: tagline, h1 22/28, placeholders, links, label weight, "or" lines, footer and terms box all have plan lines. These do not: button shadow (#1), the -8 "Forgot password" offset (#7), and the foot `margin-top:8` (#8). The column width is covered by the 16 px gutter and 24 px gap, but the plan does not say to remove the centring (#6).

## UNVERIFIED
- That the iPhone 17e is 390 pt wide, and the widths of the other simulators (from memory, not checked).
- That `userInterfaceStyle: light` fixes the keyboard and native button appearance on the simulator.
- Whether the lane worktree can build `mobile/ios` for the simulator without extra steps (no `ios` folder there; I did not build).
- The `.sw` terms-box rules were read here but not compared to a built result. They are at login.html:114-121 and the box markup at create-account.html:269.
- ParcelShelf.tsx line numbers beyond what I printed (sed started at 20), and the line numbers in Spec 93 and Spec 117.
