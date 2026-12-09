# Spec 117 — MaxBLD Brand Identity

**Status:** DECIDED 2026-07-18 (5 enumerated open items carry recommended defaults; none block current build work)
**SPEC LINK:** `docs/specs/00-architecture/117_maxbld_brand.md`
**Brand name:** MaxBLD. **Domain:** maxbld.ca (purchased).

> Dated note 2026-11-09 (McFrontend Phase 2, MF-41; M-246, prior text kept; operator, verbatim: "MAxbld stays a seperate app - unless we can share some of the components with buildo than we build our own. ..." (OP-1) and "a" (D-4 app identity); record `~/Buildo-scratch/mcfrontend/phase1/open-questions.md`, "Operator rulings 2026-11-09: MaxBLD is a separate app; no hand-built standard components" and "Operator ruling 2026-11-09: D-4 app identity"): "MaxBLD" names the parcel product (`parcel_tool`) and its own, separate app; the lead-gen and flight-center app (App A) is "Buildo". The §1.1 row "App A — the real product" and the §6 rows for App A and App B are read with that naming. App identity per D-4 (a), recorded in Spec 116 §1 (dated note 2026-11-09): the MaxBLD app takes `ca.maxbld.app`, `maxbld://` and "MaxBLD"; the Buildo app gets a new id and the display name "Buildo". The rename hazards of OD-B4 and Known Failure Modes ("Rename breaks EAS / bundle identity") are handled in MF-49 (push, Sentry and deep-link config move with the id).

> Dated note 2026-11-09 (MaxBLD page set · McFrontend queue · lane R; M-246, prior text kept; operator, verbatim: "Looks great! Commit the page set - we already have a brand spec - they should work together"; record `~/Buildo-scratch/mcfrontend/phase1/open-questions.md`, "Operator direction 2026-11-09: the MaxBLD page set"): the MaxBLD page set (app, web and admin pages, how they connect, and their rules) is Spec 126 §11b.7. Spec 126 owns which pages exist and how they connect; this spec owns how they look (colours, type, tokens). A page there takes its look only from this spec via the generated theme (§7 dated note 2026-11-09). Nothing else in this spec changes.

**Cross-references:** Spec 116 (multi-product architecture — App A / App B / Admin surfaces, App B "own accent tint" note in §6 below) · Spec 113 (Supabase migration — rename rollout should not collide with the migration's own EAS/build churn) · `docs/specs/archive/74_lead_feed_design.md` (Lead Feed Design System — the "Industrial Utilitarian" palette this spec ratifies as brand-primary) · `docs/specs/03-mobile/96_mobile_subscription.md` (Stripe checkout flow — §6 dashboard branding checklist) · `docs/specs/00-architecture/00_system_map.md`

<requirements>
## 1. Current-state inventory (grounding)

This spec does not invent a palette from nothing — it ratifies what two of the three real product surfaces already ship, and flags the one surface that drifted.

### 1.1 Palette actually shipped, by surface

| Surface | Token | Value | Source |
|---|---|---|---|
| **Mobile app (Expo, App A — the real product)** | Primary accent (tab bar active, notification icon) | `#F59E0B` (amber-hardhat) | `mobile/tailwind.config.js:16` (`amber-hardhat`), `mobile/app/(app)/_layout.tsx:54` (`tabBarActiveTintColor: '#f59e0b'`), `mobile/app.json:63` (`expo-notifications` plugin `color`) |
| Mobile | Inactive tint | `#71717a` (zinc-500) | `mobile/app/(app)/_layout.tsx:55` |
| Mobile | Background (primary) | `#09090b` (zinc-950) | `mobile/tailwind.config.js:9` (`bg-feed`), `mobile/app.json:14,29` (splash + Android adaptive-icon `backgroundColor`) |
| Mobile | Card surface | `#18181b` (zinc-900) | `mobile/tailwind.config.js:10` |
| Mobile | Elevated surface | `#27272a` (zinc-800) | `mobile/tailwind.config.js:11` |
| Mobile | Border | `#3f3f46` (zinc-700) | `mobile/tailwind.config.js:12` |
| Mobile | Text primary / secondary / muted | `#f4f4f5` / `#a1a1aa` / `#71717a` | `mobile/tailwind.config.js:13-15` |
| Mobile | Secondary accent | `#22c55e` (green-go), `#ef4444` (red-alert) | `mobile/tailwind.config.js:18-19` |
| Mobile | Font family (declared) | `sans: Inter`, `mono: SpaceMono` | `mobile/tailwind.config.js:21-24` |
| **Web admin — Lead Feed Design System tokens (Spec 74, defined but currently UNCONSUMED)** | Primary accent | `#F59E0B` (`--color-action-primary`, `--color-amber-hardhat`) | `src/app/globals.css:61,80,84` |
| Web (Spec 74 tokens) | Background / card / elevated | `#1C1F26` / `#272B33` / `#31363F` | `src/app/globals.css:43-47` |
| Web (Spec 74 tokens) | Semantic timing badges | amber `#F59E0B` / green `#10B981` / blue `#3B82F6` / gray `#6B7280` / red `#DC2626` | `src/app/globals.css:61-65` |
| **Web admin — internal tool pages (the ACTUAL day-to-day admin UI)** | Primary accent | `bg-blue-600` / `text-blue-600` (Tailwind default blue) | 165 occurrences across 43 files, e.g. `src/app/page.tsx:20,33,42`, `src/app/admin/page.tsx` (19 occurrences), `src/components/funnel/FunnelPanels.tsx` (12) |
| Web landing page (`src/app/page.tsx`) | Background | `bg-white` / `bg-gray-50`, light mode | `src/app/page.tsx:9,50` |
| Web | Font family | none loaded via `next/font` (system font stack, Tailwind default) | grep for `next/font` in `src/` returns zero matches |

**Key finding — the palette is split, not absent.** The mobile app (the actual shipped product, App A) and the Spec 74 web design-system tokens (defined in `globals.css` but **not referenced by any component** — zero usages of `bg-feed`/`timing-now`/`amber-hardhat` outside the definition file itself) agree on the same primary: **amber `#F59E0B` on dark zinc/charcoal**. The web admin's day-to-day tool pages (dashboard, `/admin/*`, the landing page) instead use vanilla Tailwind `blue-600` on white/light-gray — the framework default a developer gets by not choosing a color, not a deliberate brand choice. §3 ratifies amber as the single primary and treats admin blue-600 as legitimate internal-tool debt, not a second brand.

### 1.2 Fonts

- **Mobile:** `tailwind.config.js` declares `sans: Inter`, `mono: SpaceMono`, but no font files are loaded — no `mobile/assets/fonts/` directory exists, and no `useFonts`/`Font.loadAsync`/`expo-font` call was found anywhere in `mobile/app` or `mobile/src` (one bare `fontFamily: 'SpaceMono'` reference in `mobile/src/components/auth/OtpInputField.tsx:56` with nothing loading that family). In practice the app renders on the RN default system font (San Francisco on iOS, Roboto on Android) — the declared font names are currently **inert config**, not shipped typography.
- **Web:** no `next/font` usage anywhere in `src/`. Renders on the Tailwind/browser default system font stack.
- **Spec 74 (design doc, `docs/specs/archive/74_lead_feed_design.md`, status "FUTURE BUILD — Design locked, not yet implemented")** specifies `DM Sans` (display) + `IBM Plex Mono` (data) — never implemented; superseded by §4 below in favor of a lower-cost system-font-first approach given neither surface currently pays the font-loading cost.

### 1.3 "Buildo" name occurrences (rename is FUTURE work — inventoried, not executed here)

Case-insensitive `buildo` matches across `src/` + `mobile/` (`.ts`/`.tsx`/`.json`, excluding `node_modules`): **317 files**. Not all are user-facing strings — most are `SPEC LINK` comments, `db/client.ts` internals, and test file headers. User-facing occurrences requiring a rename pass:

| Location | String | Source |
|---|---|---|
| Web `<title>` / metadata | `"Buildo - Lead Generation for Trades"` | `src/app/layout.tsx:6` |
| Web landing header + hero | `"Buildo"` (nav logo text), `"Buildo monitors 237,000+ Toronto building permits..."`, footer `"Buildo - Toronto Building Permit Leads"` | `src/app/page.tsx:13,36,99` |
| Web login | `"Buildo"` heading, `"Sign In to Buildo"` | `src/app/login/page.tsx:24`, `src/components/auth/LoginForm.tsx:79` |
| Web dashboard | `"Buildo"` header | `src/app/dashboard/page.tsx:35` |
| Web subscribe flow | `"...return to the Buildo app..."` (cancel/success pages), `"...Buildo app and tap 'Continue at buildo.com'..."` | `src/app/subscribe/{page,cancel/page,success/page}.tsx` |
| Web admin page title | `"Flight Center — Buildo Admin"` | `src/app/admin/flight-center/page.tsx:18` |
| Web admin copy | `"...for Buildo accounts"` | `src/app/admin/users/page.tsx:34` |
| Mobile sign-in / sign-up header | `"Buildo"` | `mobile/app/(auth)/sign-in.tsx:411`, `mobile/app/(auth)/sign-up.tsx:181` |
| Mobile settings alert copy | `"...blocking alerts for Buildo..."` | `mobile/app/(app)/settings.tsx:174` |
| Mobile onboarding | `"Contact Buildo support"`, `"How will you use Buildo?"` | `mobile/app/(onboarding)/manufacturer-hold.tsx:28,30`, `mobile/app/(onboarding)/path.tsx:16` |
| Mobile parcel-tool copy | `"Buildo currently covers Toronto..."` | `mobile/app/(app)/parcel-tool/index.tsx:77` |
| **App identity (breaking to change — see §8 OD-B4)** | `expo.name: "Buildo"`, `expo.slug: "buildo"`, `expo.scheme: "buildo"`, `ios.bundleIdentifier: "com.buildo.app"`, `android.package: "com.buildo.app"` | `mobile/app.json:3-4,7,18,31` |
| **Package identity** | `package.json` root `name: "buildo"`; `@react-native-firebase`/Sentry org/project strings `"buildo"` / `"buildo-mobile"` | `package.json:2`, `mobile/app.json:79-80` |

> Dated note 2026-11-10 (M-246, prior text kept; MF-35 · McFrontend queue · lane MF-35 build; plan `~/Buildo-scratch/mcfrontend/MF-35/plan.v3.md` §8): the "Mobile parcel-tool copy" row above no longer matches its file: the "Buildo currently covers Toronto..." hint was deleted from `mobile/app/(app)/parcel-tool/index.tsx` by the 2026-09-16 ruling, and no "Buildo" string is left on that screen. After MF-35 the search page holds no copy at all: every string is in `scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_search.content.json`.

**Stripe checkout:** no hardcoded product/brand strings found in `src/app/api/subscribe/session/route.ts` or `src/app/api/webhooks/stripe/route.ts` — checkout uses a Stripe-configured Price ID, so branding (logo, accent color, statement descriptor, business name) lives entirely in the Stripe Dashboard, not in code. See §6 dashboard checklist.

### 1.4 Existing icon/splash assets

`mobile/assets/{icon,adaptive-icon,splash-icon,favicon}.png` exist as files but were not opened for content (binary; out of scope for this text-grounding pass — art review is a separate step, see §5).
</requirements>

---

<architecture>
## 2. Brand definition

### 2.1 Name usage

- Canonical form: **MaxBLD** — capital M, capital B-L-D, lowercase everything else. This exact casing in all prose, UI copy, marketing, and legal text.
- **Never:** `MaxBld`, `MAXBLD`, `Maxbld`, `Max BLD` (no space), `maxbld` (mid-sentence prose — lowercase is reserved for the domain/URL only).
- Domain: lowercase `maxbld.ca` (URLs, email addresses, statement descriptors follow platform convention instead — see §6).
- Do not backronym "BLD" in copy (no "Build Lead Data" expansions etc.) — it reads as "build," full stop.

### 2.2 Tagline

**Placeholder — operator to ratify (OD-B2).** Working line for internal use only, not yet cleared for external copy: *"Building intelligence for the trades that build."* Do not ship this externally without explicit sign-off; use the bare name + a one-line factual description (e.g. "MaxBLD — building permit leads for Toronto trades") wherever copy is needed before OD-B2 resolves.

> Dated note 2026-11-11 (M-246, prior text kept; OD-B2 · McFrontend small pages item 1 · lane R; operator, verbatim: "We haven't done the landing yet for MAxbld or can show it to me? 1 y ..."; record `~/Buildo-scratch/mcfrontend/small-pages-v2/DECISIONS.md`, item 1 and the bottom entry; Spec 126 §11b.7 dated note 2026-11-11 item 3): OD-B2 is ratified. The MaxBLD tagline is "Lot Intelligence", for every sign-in page and Search, held as content (Spec 126 §11a.1 `content`). It replaces the placeholder line above for MaxBLD; the landing headline is a separate, still pending choice (Spec 126 §11b.7 dated note 2026-11-11 item 7).

### 2.3 Mood / personality

Derived from the product, not from mood-boarding: a B2B tool trades use on a job site (App A: lead-gen + flight-center) expanding toward a B2C/developer audience (App B: lot-optimization, per Spec 116). The Spec 74 design brief already did this work correctly for App A ("Bloomberg-terminal efficiency over Pinterest-style browsing") — this spec generalizes it across the brand:

- **Confident** — states numbers and facts, doesn't hedge with marketing softness.
- **Precise** — data-forward, monospace for numbers, exact over approximate.
- **Industrial-modern** — construction-signage color language (safety amber, not corporate blue) on a modern dark-UI substrate, not a literal hard-hat/blueprint pastiche.
- **Data-forward** — every screen answers "what changed, what do I act on" before it decorates.
- **Not:** playful (no mascots, no bouncy motion — Spec 74 §8 "Minimal. This is a utility, not entertainment."), not corporate-sterile (avoid generic SaaS blue-on-white — that drift is exactly what §1.1 found in the admin/landing surfaces and what this spec corrects going forward).

### 2.4 Voice / tone

- Concise: short sentences, no filler adjectives ("robust," "seamless," "powerful").
- Evidence-first: lead with the number/fact ("237,000+ Toronto building permits monitored daily"), not the feeling.
- No hype: no exclamation points in product copy, no "revolutionize"/"game-changing"/"unlock." Matches the existing landing-page copy style (`src/app/page.tsx:36`) — keep that register, apply it everywhere else.
- Direct address in UI copy ("Your leads," "Set your home base"), third person in marketing copy.
</architecture>

---

<behavior>
## 3. Color system

### 3.1 Decision: ratify amber-on-charcoal as the single brand primary

Per §1.1, two of three real surfaces (mobile app — shipped and live; Spec 74 web tokens — defined, matching, just unconsumed) already agree on amber `#F59E0B` on dark zinc/charcoal. The admin/landing `blue-600`-on-white styling is Tailwind's un-chosen default, not a considered alternative — ratifying amber is the **least-churn** path: it requires zero changes to the mobile app (already shipping it) and turns the dormant Spec 74 web tokens from unused to load-bearing rather than replacing them. Blue-600 admin pages are not migrated by this spec (see §6 — admin is brand-lite by design) but MUST NOT be extended with new non-amber "primary" buttons going forward.

**Construction-industry justification (deliberate, not incidental):** amber is OSHA/CSA hard-hat and caution-tape color — it reads as "attention" and "action" in a trades context more naturally than blue or green (this reasoning is inherited verbatim from Spec 74 §3, which already made this call for the product surface; this spec extends the same call to the full brand).

### 3.2 Tokens

| Role | Hex | Tailwind token (web, `@theme` in `globals.css`) | Mobile constant (`mobile/tailwind.config.js`) |
|---|---|---|---|
| **Primary** | `#F59E0B` | `--color-action-primary`, `--color-amber-hardhat` → `bg-action-primary` / `bg-amber-hardhat` | `amber-hardhat` |
| Primary hover/active | `#D97E06` (darken ~12%, meets AA on white; use `#FBBF24` "amber-glow" for active/highlighted state on dark bg) | `--color-action-primary-hover` (NEW token — not yet defined; add alongside this spec's rollout) | `amber-glow` (already defined, `#fbbf24`, `mobile/tailwind.config.js:17`) |
| Neutral 950 (bg) | `#09090b` | `--color-feed` maps conceptually; web currently uses `#1C1F26` — reconcile per §3.3 | `bg-feed` |
| Neutral 900 (card) | `#18181b` / `#272B33` (two values in use — see §3.3) | `--color-card-permit` | `bg-card` |
| Neutral 800 (elevated) | `#27272a` / `#31363F` | `--color-elevated` | `bg-elevated` |
| Neutral 700 (border) | `#3f3f46` | (undefined on web — add `--color-border-subtle`) | `border-subtle` |
| Text primary | `#f4f4f5` / `#F5F6F7` | `--color-text-primary` | `text-primary` |
| Text secondary | `#a1a1aa` / `#B5B9C0` | `--color-text-secondary` | `text-secondary` |
| Text muted/tertiary | `#71717a` / `#9CA3AF` | `--color-text-tertiary` | `text-muted` |
| Semantic success | `#10B981` (green-safety) | `--color-green-safety` | `green-go` (`#22c55e` — near-equivalent, not identical; reconcile per §3.3) |
| Semantic warn | `#F59E0B` (shared with primary — timing/attention context differentiates it) | `--color-timing-now` | `amber-hardhat` |
| Semantic error | `#EF4444` / `#DC2626` (two reds in use — `red-stop` for actions, `timing-past`/`DC2626` for the "past-due" signal) | `--color-red-stop` | `red-alert` (`#ef4444`) |
| Semantic info | `#3B82F6` (blue-blueprint) | `--color-blue-blueprint` | (undefined — add `blue-blueprint` to mobile config) |

> Dated note 2026-11-09 (M-246, prior text kept; MF-37 · McFrontend queue · lane W1-MF37; operator, verbatim: "approved except for 9 - the report should still show with the google street view photo if its not available - just the photo space should not show" (batch approve item 117:118); record `~/Buildo-scratch/mcfrontend/phase1/open-questions.md`, "Operator ruling 2026-11-09: Wave 1 decision batch"; plan `~/Buildo-scratch/mcfrontend/MF-37/plan.v3.md`): measured finding on the §3.2 "Primary hover/active" row (no rule change): `#D97E06` on white is 3.03:1, so it meets AA only for non-text and large text, not normal text. Normal text on white needs a darker shade (for example `#B45309`, 5.02:1). Text on an amber fill uses the On-primary role `#472a00` (6.11:1 on `#F59E0B`); white on `#F59E0B` is 2.15:1 and fails. The generated web theme checks these pairs (`web-theme.json`).

### 3.3 Known token drift to reconcile (flagged, not fixed by this spec)

Mobile (zinc scale) and the Spec 74 web tokens (bespoke hex) are **close but not byte-identical** — e.g. background `#09090b` (mobile) vs `#1C1F26` (web token), card `#18181b` (mobile) vs `#272B33` (web token), success green `#22c55e` (mobile) vs `#10B981` (web token). Both read as "dark charcoal + amber" to a human eye and both pass the WCAG audit already performed for the web set (Spec 74 §3, April 2026). This spec does not force byte-identical hex across surfaces — visual family consistency is the bar, not pixel-identical tokens — but flags it as technical debt for the Spec 116 §E4 shared-tokens package (§7 below) to resolve when it lands, at which point ONE set of hex values wins.

### 3.4 Dark mode

Both real surfaces (mobile, Spec 74 web tokens) are dark-mode-only today — there is no light-mode variant of the brand-primary experience to maintain. The admin blue/white pages are a separate, brand-lite surface (§6) and are exempt from a dark-mode requirement. Do not introduce a light-mode toggle for the brand-primary experience without a new spec — Spec 74 §1 made outdoor-glare dark-mode a deliberate differentiator, not a default worth diluting.

> Dated note 2026-11-29 (M-246, prior text kept; MF-100 · McFrontend queue · lane BL-MCWEB474, task-474; RR-0546, operator, verbatim: "1 yes and add teh account delete 2. approved 3. when the push completed. All web is done in Daylight.  Every web or app page is in Dayligtht - no confusion" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2824)): the brand-primary web on maxbld.ca is Daylight, light only, with no toggle: the sentence above ("Do not introduce a light-mode toggle for the brand-primary experience without a new spec") is satisfied by the operator's ruling, which replaces the dark default for every MaxBLD web and app page rather than adding a toggle. A dark MaxBLD page is a defect, never an option.

> Dated note 2026-11-29 (M-246, prior text kept; MF-100 · McFrontend queue · lane BL-MCWEB474, task-474; RR-0567, operator, verbatim: "follo-up card approved for card 9, 2. same follow up card - add it 3 3. add this to the follow card as well 4. yes add it - approved" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2932)): the scope of the note above. The MaxBLD web is done in Daylight by card 9 (task-474). The phone's remaining pages are not yet Daylight and are owed to the follow-up card task-479; RR-0545 and RR-0546 are unchanged (every web and app page is Daylight), so a phone page still dark is a gap owed to task-479, not an option.

### 3.5 WCAG AA contrast requirements

- **Primary-on-dark:** amber `#F59E0B` text/icons on `#1C1F26`–`#272B33` backgrounds — already verified passing by the Spec 74 April 2026 audit (`docs/specs/archive/74_lead_feed_design.md` §3, `--text-primary` 13.3:1, `--text-secondary` 8.4:1, `--text-tertiary` 5.6:1).
- **Primary-on-light (new requirement, needed wherever brand touches a light/white surface — Stripe checkout page, future maxbld.ca marketing site, App B if it ships light-mode):** raw `#F59E0B` on white fails AA for normal text (contrast ≈ 2.0:1). Use the darker `#D97E06` hover/active variant (§3.2) for text-on-white, or reserve raw `#F59E0B` for large text (≥18pt / bold ≥14pt, 3:1 threshold) and non-text UI components (buttons with white text ON amber fill, not amber text on white).
- **Any new token added under §3.2/§3.3 reconciliation MUST be contrast-checked before merge** — this is a repeatable gate, not a one-time April 2026 audit.
</behavior>

---

<testing>
## 4. Typography

### 4.1 Web

- **Current:** no `next/font` load; system font stack via Tailwind default.
- **Ratify (do not change now):** keep the system-font-first approach for the admin tool (§6 — brand-lite, no font-loading cost justified for an internal tool). For any future brand-primary web surface (maxbld.ca marketing site, or if the Spec 74 tokens get wired into real components), load via `next/font/google` for `Inter` (already the mobile `sans` declaration in `mobile/tailwind.config.js:23` — reuse rather than introduce DM Sans per the archived Spec 74 draft, to keep one sans family across surfaces) with a numeric mono (`IBM Plex Mono` or `JetBrains Mono`) for data-heavy tables, reserved for when a component actually needs it.
- **Heading/body/mono scale (proposed, for when typography is actually wired):**

  | Level | Family | Size | Weight |
  |---|---|---|---|
  | H1 | Inter | 36–48px | 700 |
  | H2 | Inter | 24–28px | 700 |
  | Body | Inter | 14–16px | 400 |
  | Data / numeric | Mono | 13–14px | 500 |
  | Caption / metadata | Inter | 12–13px | 400 |

> Dated note 2026-11-29 (M-246, prior text kept; MF-100 · McFrontend queue · lane BL-MCWEB474, task-474; RR-0549 N2): the MaxBLD web loads Inter through `next/font` at 400, 600, 700 and 800 on the MaxBLD layout only (the approved page card9-parts.html:3 and :19 loads and draws 800); the table above stays "proposed" for the other web surfaces, and the admin tool keeps the system stack.

### 4.2 Mobile

- **Current:** `sans: Inter`, `mono: SpaceMono` declared in `mobile/tailwind.config.js` but never loaded (§1.2) — effectively inert, renders on RN system font.
- **Decision:** either (a) wire `expo-font` + `useFonts` to actually load Inter + SpaceMono (small binary-size + one-time load-flash cost, `expo-font` is already a listed plugin in `mobile/app.json:59`), or (b) delete the dead `fontFamily` config and formally adopt system-font (San Francisco/Roboto) as the shipped typography, updating the one live reference in `OtpInputField.tsx:56`. This spec does not resolve (a) vs (b) — it is implementation work, not a brand decision — but flags that the current state ("declared, not loaded") is the one option NOT to leave standing, since it silently no-ops today.
- **Consistency rule:** regardless of (a)/(b), the *hierarchy ratios* (H1:body:caption size ratios, weight steps) MUST match the web scale in §4.1 even where the concrete font families differ by platform (system Inter-alike on iOS/Android vs whatever the web ships) — the brand is expressed through scale and rhythm, not a single locked font file.
</testing>

---

<constraints>
## 5. Logo / mark

> Dated note 2026-11-26 (task-313, McApp card 1; M-246, prior text kept; operator RR-0506, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2633 "the only other missing piece on the McApp is the phone icon logo - this should be added as well to the existing task"; RR-0509, :2645 "just the icon with out the name", replacing RR-0507 and RR-0508): the phone icon art lands with card 1 as renders of the approved House Mark alone (`~/Buildo-scratch/mcfrontend/brand/house-mark.svg`, operator option C on 2026-11-11), the rename having executed (`app.json` name MaxBLD, bundle `ca.maxbld.app`): `mobile/assets/icon.png` 1024 opaque on the paper colour #f4f1eb, the tile 683 px; `adaptive-icon.png` 1024 transparent, the tile 443 px inside the Android safe circle, background #f4f1eb; `favicon.png` 48 px. The placeholder lines below are prior text. The splash keeps #09090b and drops the template image (no splash PNG); no monochrome variant is made here.

> Dated note 2026-12-05 (M-246, prior text kept; MF-103 · McFrontend queue · lane mcapp512, task-512 commit C3; RR-0575 (c), `~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2971`, operator, verbatim: "I want to use a new icon - the one located beside Lot Intelligence on MaxBLD Lot Inteeligence artifact and landing page with the \"MaxBLD\" logo beneath the 2 dimensional house"; RR-0783, `:4104`, operator, verbatim: "The MaxBLD logo goes beneath it - this is the apple icon - the brand MAxBld will appear beneath the icon as part of it. As well as the name beneath the app itself."; RR-0786, `:4123`, operator, verbatim: "This is approved as well."; RR-0785 item 4, `:4117`): the phone icon is the approved preview (`~/Buildo-scratch/mcfrontend/task-512-preview/icon-preview.html:27-32`): the landing-v11 house (path only, no square), stroke #b45309, above "Max" #1d1b18 and "BLD" #b45309 at 170 px weight 800, on the paper #f4f1eb, no border. RR-0575 (c) and RR-0783 govern placement; RR-0508 (`:2642`) is cited for the BLD colour only, the landing-v11 `--wm` #b45309; RR-0509 (`:2646`, "just the icon with out the name") replaced RR-0508 and is superseded on the name by RR-0783, so this note supersedes the task-313 note above for the icon (the house mark alone) and the interim line of section 7 that left the splash without an image (prior text kept). Files, all made by `scripts/surfaces/brand-images.ts` (RR-0785 item 4): `mobile/assets/icon.png` 1024 opaque on paper; `adaptive-icon.png` 1024 transparent, the same stack scaled 0.71 about the centre so it stays inside a 626 px circle (626 = 66/108 x 1024, Android's adaptive-icon safe zone, a platform guideline outside the repo); `splash-lockup.png` 600 transparent, the Opening's large two-tone lockup at 3 px per pt, named in the `expo-splash-screen` entry of `mobile/app.json` with `imageWidth` 200, so the iOS launch screen now paints the paper colour too. The images are rasterised by the Chromium the repo declares (playwright) in the macOS system face at weight 800, the face of the approved preview; sharp only converts and flattens (task-512 binding note 4). The clear-space rule above holds on the icon (every ink pixel inside [123, 901]), checked with the circles by the brand images logic test. favicon.png and the monochrome and dark or tinted variants are not made here.

> Dated note 2026-12-08 (M-246, prior text kept; MF-128 · McFrontend queue · lane mcphone523, task-523; RR-0896, `~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4679`, operator, verbatim: "1 - APP - SPLASH - REduced the spacing between MaxBLD and Lot Intelligence and slightly reduce the font size of lot Intelligence 2- APP - SPLASH - Should Exactly match"; RR-0901, `:4694`, operator, verbatim: "reduce the font size of connecting"): on the phone splash and the Opening loading state "Lot Intelligence" is 12/16 at 1.92 px tracking, 2 under the wordmark (prior: 14/20, 12 below), and "Connecting…" is 13/20, 16 below (the earlier size is replaced); the native splash image (`mobile/assets/splash-lockup.png`, drawn by `scripts/surfaces/brand-images.ts`) and the Connecting frame draw the same lockup in the same place, centred on the window in the loading state. On the web pages under `src/app/(maxbld)/parcel-tool/layout.tsx` a page with no title of its own reads "MaxBLD Lot Intelligence" in the tab (RR-0918, `:4736`, "the web title"). The 2026-12-05 note above is kept as written; its 14/20 and 12 below are replaced by these values.

**Not designed yet.** `mobile/assets/{icon,adaptive-icon,splash-icon,favicon}.png` exist today under the Buildo name/scheme and were not evaluated for reuse (art review, not text grounding — out of scope for this pass).

### Requirements for the eventual mark
- Legible as a **favicon at 16×16px** (monochrome-safe silhouette, no fine detail).
- Legible as an **app icon at 1024×1024px** (iOS) and an **Android adaptive icon** foreground layer (must survive circular/squircle/rounded-square masking — keep the mark inside the safe zone, don't bleed to edges).
- A **monochrome variant** (single color, works on both light and dark backgrounds) for contexts that can't render the full-color mark (e.g. some notification icon slots, print).
- A **clear-space rule**: minimum padding around the mark equal to the height of the "M" in "MaxBLD," on any background.
- Background/splash color: amber `#F59E0B` mark on the neutral-950 dark background (`#09090b`, matching the currently-shipped `mobile/app.json` splash `backgroundColor`) is the working assumption until art exists — do not introduce a different splash color as a placeholder.

### Placeholder policy until art exists
- Do not commission or generate a placeholder logo file for interim use — ship text-only ("MaxBLD" in the primary sans, amber-on-dark) everywhere a mark would go, rather than a filler graphic that later needs a second replacement pass.
- App icon / favicon files stay as-is (current Buildo assets) until the real mark lands AND the rename executes together (§8 OD-B4) — do not swap icon files without the accompanying name change; a MaxBLD-colored icon under the `com.buildo.app` bundle id / "Buildo" app name is a worse intermediate state than staying consistent.

## 6. Per-surface application

| Surface | Brand posture | Notes |
|---|---|---|
| **App A (Expo, existing mobile — lead-gen + flight-center)** | Full brand-primary | Tab bar, buttons, paywall/subscribe screens use §3 tokens as already shipped (amber-hardhat primary, zinc neutrals). No change required — this IS the reference implementation the rest of the brand system was reverse-derived from. |
| **App B (future, lot-optimization — Spec 116)** | Shares the §3 palette family; MAY get its own accent tint | Per Spec 116 §2 ("distinct market, own navigation, own store listing"), App B is a separately-identified product. It should read as visibly "part of the MaxBLD family" (same neutrals, same typographic rhythm) but is free to swap the amber accent for a distinct tint if product/market research supports it (e.g. a cooler tone for a more consumer/homebuyer-facing feel) — see OD-B5. Do not force byte-identical accent color between App A and App B; do force the same neutral/typography system. |
| **Web admin (internal tool)** | Brand-lite | Correct name ("MaxBLD Admin" once renamed), correct favicon, §3 tokens available for accents where convenient — but no marketing-polish obligation. The existing `blue-600` internal-tool styling is NOT required to be re-skinned to amber; new admin surfaces SHOULD prefer neutral/gray + the semantic tokens (success/warn/error) over introducing yet a third ad hoc color choice. |
| **Stripe Checkout / Customer Portal** | Dashboard-configured — human checklist, not code | No brand strings are hardcoded in `src/app/api/subscribe/session/route.ts` or the webhook handler (§1.3) — checkout/portal branding lives entirely in the Stripe Dashboard. **Operator checklist (Settings → Branding in the Stripe Dashboard):** (1) upload the MaxBLD logo once art exists (§5), (2) set accent color to `#F59E0B`, (3) set **statement descriptor to `MAXBLD`** (≤22 characters, this fits with room to spare — Stripe uppercases it for the bank statement line regardless of the brand's mixed-case rule in §2.1, that's a platform constraint not a brand violation), (4) set the public business name to "MaxBLD". This is a manual dashboard action, not a deploy. |
| **maxbld.ca marketing site (future)** | Full brand-primary | Not built yet. When built: full §3/§4 system, likely the first surface that actually NEEDS the typography work deferred in §4.1/§4.2 to be done for real (marketing pages carry more brand weight than a utility app). |
| **Store listings (App Store / Play Store)** | Full brand-primary, ties to Spec 116 §E7 | App name, icon, screenshots all need the real mark (§5) and the renamed identity (§8 OD-B4) before listing — cannot ship "MaxBLD" store metadata pointing at a "Buildo"-branded icon/binary. |

> Dated note 2026-11-09 (MaxBLD page layouts · McFrontend queue · push-16 lane; M-246, prior text kept; operator, verbatim: "I provided teh sticher web layouts for the search page for example - as a guideline"; record `~/Buildo-scratch/mcfrontend/phase1/open-questions.md`, "Operator answers 2026-11-09: search layout + Tracked Lots layout"; layouts `~/Buildo-scratch/mcfrontend/layouts/README.md`): Per-page layout references (operator, 2026-11-09): search, Tracked Lots, Account, login. They are kept as operator layouts and recorded as rules in the McFrontend queue rows MF-35, MF-46, MF-49, MF-51 and MF-52. The look still comes only from the tokens in this spec.

> Dated note 2026-11-11 (M-246, prior text kept; MF-53 · McFrontend queue · lane E; operator, verbatim: ""choose your lot" and "address issues" screens should be built now and we should only be using the new report obviosuly"): the "choose your lot" map page (S-071) reuses the search page's classes for its screen, pill, notices, cards and button (`mobile/src/constants/lotMap.ts`); the matched lots are outlined in the §3.2 primary amber (the chosen lot filled), neighbours in the zinc scale; the map tiles are dark: iOS `userInterfaceStyle` dark, Android the app's existing `DARK_MAP_STYLE` (`mobile/src/constants/tokens.ts`), no new hex outside §3.2 roles and the search-page shades.

> Dated note 2026-12-05 (M-246, prior text kept; MF-103 · McFrontend queue · lane mcapp512, task-512 commit C1; RR-0575 (1), `~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2971`, operator, verbatim: "APP SLpash page in Daylight on MaxBLD Small Pages with one addition make the MaxBLD bigger and tighten the spacing with LOT Intelligence"; RR-0785 items 1-2, `:4117`, operator, verbatim: "All of these are approved"): the phone Opening page (S-097 `mobile_parcel_opening`) draws the two-tone lockup, "Max" in report-ink and "BLD" in report-wordmark #b45309, in every state. While the first plan read runs (the loading state) it draws the large lockup of Small Pages v8 opening.html (`.wm.big`, :87): the wordmark 44/50 800 at -0.03em, "Lot Intelligence" 14/20 600 at 0.16em in capitals 12 below, centred in the screen (:64, :263-264), "Connecting…" 16 below (:65, :273). Every other state draws Log in's small lockup (:84-86, :299): 24/28 and 12/16, 4 apart. The classes live in `mobile/src/constants/authPage.ts` OPENING_LOCKUP; RR-0583 (`:3010`, a ruling about the web pages, "MAX BLD logo and tagline line need to be in the same place - modularize the build") is applied to the phone by reading, as authPage.ts already does. This replaces RR-0503 3 A's plain wordmark for the Opening (prior text kept).

### 6.1 Surface application — S-002 `mobile_parcel_search`

The first surface to apply this brand deliberately rather than inherit it. Registry entry: [`S-002`](../../reports/generated/127-surface-registry.md#s-002) `mobile_parcel_search`; review card in `docs/reports/generated/127-surface-review-queue.md`; archetype **SEARCH** per `docs/specs/02-web-admin/126_maxbld_surface_standard.md` §3.1; the surface's own spec is `docs/specs/03-mobile/100_mobile_parcel_cost_tool.md` §4. Descriptor: `scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_search.descriptor.json`. Implementation: `mobile/app/(app)/parcel-tool/index.tsx`.

**These are not new brand tokens.** Every value below is a surface-scoped *shade* of a role already ratified in §3.2 — the primary is `#f59e0b`, unchanged and unchangeable here. §3.3 explicitly declines to force byte-identical hex across surfaces, and §7's both-files-same-commit rule governs the §3.2 table, which this section does not touch. That is why these live as NativeWind arbitrary-value classes in `mobile/src/constants/parcelSearch.ts` (`PARCEL_SEARCH_TOKENS`) rather than as new entries in `mobile/tailwind.config.js`: adding them to the config would make them brand tokens and would then owe `src/app/globals.css` the same edit.

| Role in §3.2 | §3.2 value | S-002 value | Where it is used |
|---|---|---|---|
| Neutral 950 — background | `#09090b` | `#0e0e10` | the screen ground behind the centred search |
| Neutral 900 — card | `#18181b` | `#18181b` *(identical)* | the search field surface; candidate rows |
| Neutral 900 ↔ 800 | `#18181b` / `#27272a` | `#161618` (chip) · `#27272a` (chip pressed) | suggestion chips |
| Neutral 700 — border | `#3f3f46` | `#2e2e33` (search field) · `#2a2a2c` (rows) · `#353437` (chips) | softer than the feed's card borders, because this surface is a single focused control rather than a scanning list |
| **Primary** | `#f59e0b` | `#f59e0b` **unchanged** | wordmark accent, spinner, highlighted differing text, the retry button's fill |
| On-primary | *(new role)* | `#472a00` | text and icon ON an amber fill — the AA-safe pairing §3.5 requires when amber is a background rather than a foreground |

One value from the originating mockup has **no home here and is deliberately absent: the `#131315` bottom-navigation bar.** S-002 does not render a navigation bar (see "Layout"), so carrying a token for one would be a token with no consumer.
| Text secondary | `#a1a1aa` (zinc-400) | `#a1a1aa` *(identical)* | tagline, chip labels, parcel ids, the miss copy |

**Typography — state of reality, not aspiration.** §1.2 and §4.2 record, measured, that `sans: Inter` and `mono: SpaceMono` are declared in `mobile/tailwind.config.js` but **no font file is loaded anywhere in `mobile/`** — no `assets/fonts/`, no `useFonts`, no `Font.loadAsync`. `font-sans` and `font-mono` therefore resolve to the platform system font today, and any claim that this surface ships Inter 400–900 or JetBrains Mono would be false. S-002 accordingly commits to the **hierarchy**, per §4.2's consistency rule, and not to a family:

| Element | Class | Intent |
|---|---|---|
| Wordmark | `text-2xl font-bold tracking-tight` | H2-weight, the one display element on the screen |
| Tagline | `font-mono text-[11px] tracking-widest uppercase` | the caption/metadata step; mono because it reads as a label, not prose |
| Search input | `text-base` | body |
| Candidate address | `text-base`, differing run at `font-semibold` + primary | body, with the diff carrying the emphasis rather than a second size |
| Parcel id / chip label | `font-mono text-[11px]` | data step — mono for identifiers, per §4.1's "Data / numeric" row |

Resolving §4.2's option (a) *load the fonts* vs (b) *adopt system-font formally* remains open and is **not** decided by this section. If (a) lands, this surface needs no change beyond the family names.

**Layout.** Centred "Google-style" column, `max-width: 448` (`SEARCH_MAX_WIDTH`), mobile-first, safe-area top edge. The surface does **not** draw a bottom navigation bar: the bottom bar in this product is owned by `shell_app_tabs` (`S-046`, `mobile/app/(app)/_layout.tsx`), which carries five tabs — Lead Feed, Flight Board, Map, Parcels, Settings — at 83px (iOS) / 60px (Android). S-002 reserves that height in its scroll content instead, so a duplicate 64px bar is a **defect**, not a style choice. Minimum touch target 44px throughout, per §3.5's accessibility posture and the descriptor's `a11y.touch_target_min_px`.

> Dated note 2026-11-09 (M-246, prior text kept; spec review R-8): inside the parcel product the five-tab bar is hidden; the bottom navigation is the shelf of §6.2.

> Dated note 2026-11-10 (M-246, prior text kept; MF-35 · McFrontend queue · lane MF-35 build; operator, verbatim: "1. yes 2. recetn searches 3. I dont understand this? Please see the attached tracked lots screen -" and "I provided teh sticher web layouts for the search page for example - as a guideline", record `~/Buildo-scratch/mcfrontend/phase1/open-questions.md`, "Operator answers 2026-11-09: search layout + Tracked Lots layout"; and operator, verbatim: "D15 b, D16 a, D17 a D18 a, D-2 a , D-9 a, D-1 a"; record `~/Buildo-scratch/mcfrontend/phase1/open-questions.md`, "Operator rulings 2026-11-10: MF-35 v3 and MF-51 decisions"; plan `~/Buildo-scratch/mcfrontend/MF-35/plan.v3.md`): the search page follows the operator's layout (`~/Buildo-scratch/mcfrontend/layouts/README.md` "search" and "choose-parcel: address ambiguity (list)", a guideline, never copied into the repo): the centred wordmark "MaxBLD" with an amber "BLD"; the tagline "Lot & Zoning Intelligence"; a pill search bar with a search icon and a round amber account button inside it; under the bar, up to three chips that are the user's recent searches (P35-D16 a; they replace the three fixed suggestions); and, for an unclear address, the address list as radio cards (the word not in the query in amber, P35-D17 a), an amber SELECT button, and no area line (P35-D15 b). This supersedes "keep the legacy look" (P35-D3 a) for this page only. The colour values in the table above are unchanged: they reach the screen through the generated React Native Reusables theme (§7 dated note 2026-11-10) and the class strings of `PARCEL_SEARCH_TOKENS` in `mobile/src/constants/parcelSearch.ts`, never through new hexes. The layout's Inter and JetBrains Mono are not loaded (MF-49); the typography paragraph above stands.

> Dated note 2026-11-10 (M-246, prior text kept; MF-35 OUTPUT panel fold, APPROVE WITH FOLDS, `~/Buildo-scratch/mcfrontend/MF-35/panel-out/output-panel.md`; operator, verbatim: "MF-35 a"; pre-approved D-27, `~/Buildo-scratch/DECISIONS-PREAPPROVED-20261108.md`): correction to the note above: the search page's class strings are the full literals of `PARCEL_SEARCH_LAYOUT` in `mobile/src/constants/parcelSearch.ts` (the layout table, MF-35), not the class strings of `PARCEL_SEARCH_TOKENS`, which stays as it was. The S-002 hex values are unchanged. The chip label size `text-xs` predates MF-35 (the table above says `text-[11px]`); MF-35 kept the legacy chip size, and the tagline follows the `text-[11px]` above.

> Dated note 2026-11-25 (M-246, prior text kept; McFixV2.1 · task-465; operator, verbatim: "your typed search does not execute until you press enter or select an address. And if you press enter with an incomplete address - you get the error" (RR-0483, `~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2523`); "1 inside" and "6. Open that lot - they need to press enter - after filling out the address in the search box." (RR-0485, `:2533`); "465 Mock  approved" (RR-0487, `:2543`; the mock `~/Buildo-scratch/lanes-20261125/mcfixv2-465/MOCK-465-approved.html`, sha256 05b387fa3304, "replaces the approved search page design where the two differ", `:2544`); "correct" (RR-0495, `:2579`, dropping the type-more line)): for S-002 the 2026-11-10 note above is replaced where the approved mock differs: the pill search bar becomes the box (white, a 26 px radius, the field-edge border), and its answers hang from it under a thin grey line (`report-line`): 48 px rows with a pin icon and the address (the typed part bold, the rest medium, both ink; no amber differing part, no radio cards, no SELECT), and 15/20 answer lines with a 13/18 second line in `report-soft`. The typed text is 16 px and centred in the box; the spinner sits in a 44 px slot at the right edge. Everything else is quiet: the reports-left line 12/16 and the legal line 11/15, both `report-soft` (the mock's #8a8172 is under WCAG AA on the page colour; `report-soft` #655f55 is 5.61:1), and the recent searches as 13 px plain pills (32 px look) inside a 44 px touch target. No new colour token. Classes: `PARCEL_SEARCH_LAYOUT` in `mobile/src/constants/parcelSearch.ts`. The semi question page (S-093) uses its own heading and answer keys (`semiQuestionHeading` 26/32 bold, `semiAnswerText` 15/20 in `report-muted`, cards at 48 px) in `mobile/src/constants/lotMap.ts`; the report-limit wall keeps the older semi keys.

> Dated note 2026-11-29 (M-246, prior text kept; MF-100 · McFrontend queue · lane BL-MCWEB474, task-474; RR-0546, operator, verbatim: "1 yes and add teh account delete 2. approved 3. when the push completed. All web is done in Daylight.  Every web or app page is in Dayligtht - no confusion" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2824)): on the web, the MaxBLD search page is Daylight: its classes are the report-* tokens of the task-322 map (one Daylight table in `src/components/surfaces/web/SearchBinding.tsx`), not the dark shades of the table above, which stay the record of the dark search build.

### 6.2 Surface application — S-004 `shell_parcel_tool_stack` (the product shelf)

Registry entry: [`S-004`](../../reports/generated/127-surface-registry.md#s-004); archetype **SHELL**. Implementation: `mobile/app/(app)/parcel-tool/_layout.tsx`, with the shelf itself at `mobile/src/components/parcel/ParcelShelf.tsx` (declared in the surface's `owns.components`). Tokens in `PARCEL_SHELF_HEX`.

This is the **only navigation inside MaxBLD** — three tabs, Lookup · Tracked Lots · Account. The five-tab bar belonging to the other product is hidden for every route in this group; rendering a second navigation bar inside the parcel product is a **defect**, not a style choice.

> Dated note 2026-11-09 (McFrontend Phase 2, MF-41; M-246, prior text kept; operator, verbatim: "MAxbld stays a seperate app - unless we can share some of the components with buildo than we build our own. ..." (OP-1); record `~/Buildo-scratch/mcfrontend/phase1/open-questions.md`): the shelf, ruling 2026-09-16 (c), is superseded in direction: MaxBLD becomes a separate app (MF-49), and the shelf is retired once that app is live (MF-50, D-12). The fence it carried still binds any move: moving `parcel-tool` out of the `(app)` gate without a per-product gate in the new place is a security regression.

| Token | Value | §3.2 role | Used for |
|---|---|---|---|
| `screen` | `#0e0e10` | Neutral 950 | the ground behind the shelf, matching §6.1 |
| `shelf` | `rgba(19,19,21,0.95)` | Neutral 950–900 | the shelf bar (`#131315` at 95%) |
| `border` | `#27272a` | Neutral 800 | the top border |
| *active* | `#f59e0b` | **Primary — unchanged** | the active tab: filled icon + semibold 11px label |
| `inactive` | `#9ca3af` | Text secondary | inactive icon + 400-weight label |

**Layout.** Shelf height 82, `paddingBottom: max(24, safe-area bottom inset)`, 44px minimum targets, and an Android ripple of `rgba(245,158,11,0.12)`. The active tab is derived from the route, never from local state, so a deep link lights the right tab. Every tab announces itself as "`<name>` tab, active". Icons are `lucide-react-native` `Compass` / `Bookmark` / `User` — see §6.3 for why the originally-specified icon package is not used.

### 6.3 Surface application — S-072 `mobile_tracked_lots`

> Dated note 2026-11-28 (task-269, McApp card 3; M-246, prior text kept; RR-0535, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2760, operator, verbatim: "Q0 A Q1 A Q2 A"; RR-0542, :2796, "1. Use the detached2 a yes 2b yes 1 approved"; RR-0543, :2802, "Why wouldnt we go with C.  Isn't that the plan?"); RR-0538, :2775, "3. Yes view report - but brand it!"; RR-0539, :2780, "Recommendations accepted."): the dark S-072 token table below is superseded for the converted page, which uses the Daylight report tokens of the small pages v8 mock (prior text kept). Two uses are recorded here. (1) The report mark on a row: the 24-47 px glyph (house-mark-32) at 24 px on its white tile with the hairline, colours unchanged, then 8 px and "View report" at 14 px weight 600 in the row's ink, hidden from the screen reader; this is form A of Q-B (RR-0539), the mark without the full name. The lot shades and the house shade of the glyph have no phone token and sit in the Tracked Lots layout table beside the classes. (2) The one green, #1a7340 (report-ok, small pages DECISIONS item 11), is the dot on the latest nearby CoA approval pill.

Registry entry: [`S-072`](../../reports/generated/127-surface-registry.md#s-072) `mobile_tracked_lots`; archetype **LIST** per `docs/specs/02-web-admin/126_maxbld_surface_standard.md` §3.1; contract `C-062 contract_parcels_tracked`; feature module **F17 `tracked-lots`**. Implementation: `mobile/app/(app)/parcel-tool/tracked.tsx`, with `mobile/src/components/parcel/TrackedLotRow.tsx` and `TrackedLotsHeader.tsx` (both declared in the surface's `owns.components`).

This is the first MaxBLD surface that **stacks three layers** — a sticky header, a meta row, and a scrolling list of cards — so it needs two container levels where §6.1's search surface needed one. Tokens live in `TRACKED_LOTS_HEX` (`mobile/src/constants/parcelSearch.ts`), one definition site each, and again as surface-scoped shades rather than new §3.2 brand tokens, so §7's both-files-same-commit rule is not triggered.

| Token | Value | §3.2 role | Used for |
|---|---|---|---|
| `surface` | `#131315` | Neutral 950–900 | screen ground and the sticky header |
| `containerLow` | `#1c1b1d` | Neutral 900 | the lot card |
| `containerHigh` | `#2a2a2c` | Neutral 800 | pressed card, chip fills, the undo toast |
| `outlineVariant` | `#353437` | Neutral 700 border | card borders, the header rule, the row divider |
| `primary` | `#f59e0b` | **Primary — unchanged** | the MAX COA BUILD figure, Manage/Done, UNDO |
| `outline` | `#a08e7a` | *(new — warm neutral)* | the mono jurisdiction line, chevrons, the stub notice |
| `tertiary` | `#56e5a9` | *(new — affirmative)* | the "new nearby CoA ruling" badge, **only on a definite YES** |
| `error` | `#ffb4ab` | Semantic error (§3.2 `#ef4444`, lightened for dark ground) | the row delete affordance and the error state |

**`tertiary` is reserved, not decorative.** It fires only when the ruling is literally `true`. The field it describes has **no backing column** — it is derived, and nothing computes it yet — so a `null` renders as an em dash in the neutral chip, never as a green "NO" and never as a green anything. Spending the one affirmative colour on an uncomputed field would be the visual form of the same lie the descriptor's blocking check exists to prevent.

**Layout.** Sticky header (bookmark + title + Manage/Done + account), meta row (`N Tracked Lots` pluralised, jurisdiction in mono amber at `letterSpacing: 1.2`), then a `FlatList` of cards at 14px radius with 10px gaps. Numeric figures use `fontVariant: ['tabular-nums']` so the m² columns align down the list. The list reserves `PARCEL_SHELF_HEIGHT` plus 32 at the bottom, and the undo toast floats one step above the shelf — S-072 draws **no navigation of its own**; the three-tab shelf belongs to S-004 (§6.2).

**Icons** follow the same substitution as §6.2: the specification named `@expo/vector-icons` Ionicons, which is not a declared dependency, so these are `lucide-react-native` — `Bookmark`, `SlidersHorizontal`, `User`, `Gavel`, `Trash2`, `ChevronRight`.

> Dated note 2026-12-09 (M-246, prior text kept; MF-51 · task-531 C2 · lane mcphone531; RR-0974, `~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md`:5156, operator, verbatim: "Option C - the only small change is more spacing between Max Build Line and LAtest Nearby CoA approval and slightly more spacing between Lastest Nearby and the COa address.  Please update this mock to small pages (c) and then proceed with the CARd.  Approved"; RR-0969 to RR-0971; RR-0545 Daylight): the S-072 row is the option C box of Small Pages v8 tracked-lots.html, in the Daylight report-* tokens (the dark table above is history, RR-0546): a white card (`bg-report-card`, `border-report-line`, radius 12, `shadow-report-small`), 12 px between boxes; the report line carries the Lot Intelligence house (the path of `BUILD_LI_MARK`, `mobile/src/constants/buildAnimation.ts`) at 14 px in a tile bordered in `report-wordmark` (#b45309), with "The Building Possibilities Report™" at 12/16 600 muted and "Report™" in `report-amber-ink`; the address at 22/28 bold is the biggest text; the lines at 13/18 muted with their values in 600 ink; 10 px above the nearby group and 4 px between its label and the pill. The 24 px house-mark-32 mark of View report and its three hexes are retired. The ™ is drawn at line size, not small and raised as the frame draws it (the phone has no raise; carried on the pile).

## 7. Token single-source rule

Brand tokens live in exactly two places today, and MUST be updated together:

1. **Web:** `src/app/globals.css` `@theme` block (Tailwind v4 CSS-first config, no `tailwind.config.*` file for the web app).
2. **Mobile:** `mobile/tailwind.config.js` `theme.extend.colors` (NativeWind).

**Future single source:** Spec 116 §3 identifies a monorepo shared-library extraction as the natural home for cross-app-shared code once App B exists. When that lands, brand tokens (this spec's §3.2 table) become a shared `@maxbld/tokens` (or equivalent) package that both `globals.css` and `mobile/tailwind.config.js` derive from, collapsing the §3.3 drift permanently. Until then: **changing a brand token requires updating BOTH files in the same commit, plus this spec's §3.2 table** (same discipline as `_contracts.json` change-together rules elsewhere in the repo — but brand tokens are explicitly NOT added to `_contracts.json` itself; that file is reserved for pipeline data-quality thresholds, not visual design tokens, and mixing the two would make `_contracts.json` a dumping ground).

> Dated note 2026-11-09 (McFrontend Phase 2, MF-41; M-246, prior text kept; operator, verbatim: "D-0-D-4 approved D-3 we should used our existing components and approach as detailed in the mobile build specs" (D-2, D-3); record `~/Buildo-scratch/mcfrontend/phase1/open-questions.md`, "Operator rulings 2026-11-09: programme card v2.1 Part A, D-9"): the web library theme (Mantine) is a third place for the brand tokens, and it is GENERATED from the same token source, never hand-edited (Spec 126 §11b.4). The two-places rule above still governs the two hand-edited files.

> Dated note 2026-11-09 (M-246, prior text kept; MF-37 · McFrontend queue · lane W1-MF37; operator, verbatim: "approved except for 9 - the report should still show with the google street view photo if its not available - just the photo space should not show" (batch C-1); record `~/Buildo-scratch/mcfrontend/phase1/open-questions.md`, "Operator ruling 2026-11-09: Wave 1 decision batch"; plan `~/Buildo-scratch/mcfrontend/MF-37/plan.v3.md`): the generator is `scripts/surfaces/emit-web-theme.mjs` (MF-37). It reads the `@theme` `--color-*` hex values of `src/app/globals.css` plus `scripts/surfaces/_schema/web-theme.json` (the colour map, the amber tuple with index 5 = `--color-action-primary` `#F59E0B`, the on-primary text `#472a00` from §6.1, the contrast pairs) and writes `src/lib/surfaces/web/theme.generated.json`; `--check` fails a hand edit, a stale file and any pair below its minimum (4.5 text, 3 non-text). Coupling: a `@theme` colour edit runs `node scripts/surfaces/emit-web-theme.mjs --write` in the same commit.

> Dated note 2026-11-10 (M-246, prior text kept; MF-35 · McFrontend queue · lane MF-35 build; X6, P35-D2 a and P35-D7 a; operator, verbatim: "approved except for 9 - the report should still show with the google street view photo if its not available - just the photo space should not show"; record `~/Buildo-scratch/mcfrontend/phase1/open-questions.md`, "Operator ruling 2026-11-09: Wave 1 decision batch"; plan `~/Buildo-scratch/mcfrontend/MF-35/plan.v3.md` §5): the mobile library theme (React Native Reusables) is generated too. `scripts/surfaces/emit-mobile-theme.mjs` reads `scripts/surfaces/_schema/mobile-theme.json` (each RNR colour role names its source token: a colour key of `mobile/tailwind.config.js` or a §6.1 shade in `mobile/src/constants/parcelSearch.ts`) and writes two files: the variable block of `mobile/global.css` (the same values under `:root` and `.dark:root`; the three `@tailwind` directives byte-identical) and `mobile/theme.rnr.generated.js` (the RNR colour keys as `hsl(var(--x))`, spread into `theme.extend.colors` by one line of `mobile/tailwind.config.js`). `--check` fails a hand edit, a stale file, a value that does not round-trip to its source hex and a contrast pair below its minimum. `mobile/tailwind.config.js` stays a hand-edited home (item 2 above). No `NAV_THEME` is generated until a root layout consumes it (MF-49). Coupling: an edit to a source token runs `node scripts/surfaces/emit-mobile-theme.mjs --write` in the same commit.

> Dated note 2026-11-30 (M-246, prior text kept; MF-103 · McFrontend queue · lane BL-MCAPP479, task-479 commit 2; RR-0546, `~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2824`, operator, verbatim: "Every web or app page is in Dayligtht - no confusion"): the mobile library theme (`scripts/surfaces/_schema/mobile-theme.json`, generated into `mobile/global.css` and `mobile/theme.rnr.generated.js`) is Daylight. Every one of its 18 roles names a `report-*` key of `mobile/tailwind.config.js` (background report-page; the five foregrounds report-ink; card and popover report-card; primary report-amber; primary-foreground report-count-ink; ring and input report-field, the 3:1 control edge; secondary, muted and accent report-tile; muted-foreground report-soft; destructive report-no; border report-line), so no role reads `mobile/src/constants/parcelSearch.ts`. The pair "primary on background as text" is removed: amber on paper is 1.91 and a primary-on-card pair would be 2.14, both under 3, so no pair replaces it. Rule from this note: the link variant of the vendored button (`mobile/src/components/ui/button.tsx`, `text-primary`) must always carry its own text class (amber is never text on the light ground; use report-amber-ink for amber text).

> Dated note 2026-11-30 (M-246, prior text kept; MF-103 · McFrontend queue · lane BL-MCAPP479, task-479 commit 3; RR-0546, `~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2824`, operator, verbatim: "Every web or app page is in Dayligtht - no confusion"): this note supersedes section 5 ("do not introduce a different splash color as a placeholder", the dark `#09090b`) and the task-313 M7 reason for keeping it (no light flash while sign-in was dark: sign-in is Daylight from task-479). `mobile/app.json` sets `userInterfaceStyle` to `light` and the splash `backgroundColor` to the paper `#f4f1eb`; the root layout mounts one `StatusBar` from expo-status-bar, dark icons for MaxBLD (light for the unreachable lead app). The bare paper colour is interim until RR-0575 (a), the Opening page and splash image (prereg MF-103-2). Measured on the SDK 58 prebuild (`npx expo prebuild --platform ios --clean`, 2026-11-30): the generated SplashScreen.storyboard paints `systemBackgroundColor` and carries no colour set, so the root `splash.backgroundColor` is not applied on iOS without the expo-splash-screen config plugin (with `light`, the launch screen is the system white, not dark); Android applies `userInterfaceStyle` only with expo-system-ui installed (the prebuild warning). Both are new packages, the operator's call; neither is added here.

> Dated note 2026-11-30 (M-246, prior text kept; MF-103, task-479; RR-0605 item 2, `~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3109`, operator, verbatim: "2. Add"): expo-splash-screen (~58.0.15) and expo-system-ui (~58.0.7) are added at the versions SDK 58 pins (`expo/bundledNativeModules.json`). The paper `#f4f1eb` moves from the root `splash` key, which SDK 58 reads nowhere, to the `expo-splash-screen` plugin entry in `mobile/app.json` (`backgroundColor` `#f4f1eb`, `resizeMode` `contain`, no image until RR-0575 (a)); expo-system-ui has no entry, since prebuild applies it once installed, so Android takes `userInterfaceStyle` `light`. The splash hides itself on the first render; nothing calls `preventAutoHideAsync` or `hideAsync`. The previous note's last two sentences are superseded and kept as written.

> Dated note 2026-11-30 (M-246, prior text kept; task-479; measured on the SDK 58 prebuild with expo-splash-screen 58.0.15): on Android the paper colour is applied with no image (`splashscreen_background`, plugin `withAndroidSplashStyles.js:45`) and expo-system-ui writes `userInterfaceStyle` `light`. On iOS the plugin writes the colour into the launch storyboard only when an image is set (`withIosSplashScreenStoryboardImage.js:33-48`; with no image it removes the image and leaves `systemBackgroundColor`), so the generated `SplashScreenBackground` colour set holds `#f4f1eb` but the iOS launch screen stays the system white (light) until the splash image of RR-0575 (a) lands; nothing under `mobile/ios` is edited by hand (Spec 90 dated note 2026-11-29).

## 8. Open decisions (recommended defaults — override to change)

| ID | Decision | Recommended default | Reversible? | Notes |
|---|---|---|---|---|
| **OD-B1** | Final primary hex ratification | `#F59E0B` (amber-hardhat) | Yes, but expensive after App B/marketing ship | This spec treats §3.1's ratification as the working default; formal operator sign-off still needed before it's "locked" for external-facing collateral (store listings, marketing site). |
| **OD-B2** | Tagline | Defer external use of the §2.2 placeholder line; ship bare name + factual one-liner until ratified | Fully reversible (copy-only) | Low cost to leave open; does not block any current build. |
| **OD-B3** | Logo commission | Commission after OD-B4 (rename) is scheduled, not before | N/A | Commissioning art under the old name/bundle-id risk sequencing waste if the rename timeline shifts the mark's context (e.g. app icon safe-zone differs if paired with a new adaptive-icon strategy). |
| **OD-B4** | Rename rollout timing (`app.json` name/slug/scheme/bundleIdentifier/package, `package.json` name, store listing names) | **Coordinate with Supabase migration Phase 2/4** (per `.cursor/active_task.md` + Spec 116) — do NOT run the rename as an isolated change | Slug/bundle-id change is **NOT reversible** for existing installs | **Flagged clearly per task instructions:** changing `expo.slug` and `ios.bundleIdentifier`/`android.package` is a **BREAKING change for EAS builds and push notifications** — it mints a new app identity from Apple/Google/Expo's perspective (new EAS project association, new push token namespace, App Store Connect / Play Console treat it as a different app, not an update). Given the product is pre-launch with zero users (per the Supabase migration's own greenfield framing), the LOWEST-cost sequencing is: do the bundle-id/slug rename in the SAME build cycle as the Supabase migration's own app rebuild (Phase 2 mobile auth cutover already forces a fresh EAS build for the auth-provider swap) — avoids paying for two separate EAS build/re-signing/re-registration cycles. Do not rename post-launch once real users/push tokens exist without a formal migration plan. |
| **OD-B5** | App B accent tint | Inherit `#F59E0B` at launch; revisit once App B's homebuyer-facing UX research exists | Yes | Per §6 — App B is free to differentiate but shouldn't invent a divergent accent before there's product research to justify it. Cheapest default is "same brand, ship it." |

## Known Failure Modes

- **Rename breaks EAS / bundle identity.** Changing `mobile/app.json` `slug`/`bundleIdentifier`/`package` outside a coordinated build cycle silently orphans existing EAS project links, push token registrations, and store listings (each platform treats it as a new app, not a rename). Guard: OD-B4 ties the rename to the Supabase migration's already-scheduled Phase 2 rebuild — no standalone rename PR.
- **Statement descriptor mismatch confuses cardholders.** If the Stripe Dashboard statement descriptor (§6) is left as a legacy "BUILDO"/generic value while the app displays "MaxBLD," subscribers see a bank-statement line that doesn't match the product they signed up for, driving avoidable chargebacks/support tickets. Guard: §6 checklist step 3, must be updated in the same operator session as the logo/name dashboard update, not deferred.
- **Token drift between surfaces compounds silently.** §3.3 already documents mobile/web hex drift that "reads the same" today; without the §7 same-commit discipline, future edits (e.g. a designer nudges the web hex for a marketing page) can drift further with no test catching it, since brand tokens have no CI gate (deliberately — see §7, not added to `_contracts.json`). Guard: this spec's §3.2 table is the human-checked source of truth until the Spec 116 shared-tokens package exists; any brand-token PR should diff against it.
- **Contrast failures on light surfaces.** Raw amber `#F59E0B` text-on-white fails WCAG AA (§3.5). Any new light-background surface (Stripe checkout customization, marketing site, App B if it ships light mode) that naively reuses the raw primary hex for text risks an accessibility regression the dark-mode-only surfaces never hit. Guard: §3.5's explicit dark-variant-for-light-bg rule.

## Operating Boundaries

### Target Files
- None — this is a design-system/brand-decision spec, not an implementation spec. No code, config, or asset files are modified by this spec itself.
- Future implementation work this spec governs (separate WF2/WF3 tasks, not performed here): `mobile/app.json`, `mobile/tailwind.config.js`, `src/app/globals.css`, `package.json`, all "Buildo" string occurrences inventoried in §1.3, `mobile/assets/*.png`, the Stripe Dashboard (external, human-operated, no repo file).

### Out-of-Scope Files
- Actual logo/icon art files — no art asset is created or modified by this spec (§5 is a requirements doc for a future design pass).
- `docs/specs/archive/74_lead_feed_design.md` — left as an archived design doc; this spec supersedes its typography choice (§4.1) but does not edit the archived file.
- `_contracts.json` — explicitly NOT extended with brand tokens (§7); that file remains pipeline-data-quality-threshold-only.
- Any App B source — App B does not exist yet (Spec 116 §6).

### Cross-Spec Dependencies
- **Relies on:** `docs/specs/archive/74_lead_feed_design.md` (source of the amber-on-charcoal palette this spec ratifies as brand-primary), Spec 116 (App A/App B/Admin surface boundaries that §6 applies brand posture to).
- **Constrains:** any future rename PR (OD-B4, must sequence with the Supabase migration's Phase 2/4 mobile rebuild per `.cursor/active_task.md`), any future logo/art commission (OD-B3), any future `next/font`/`expo-font` wiring (§4), the Stripe Dashboard branding checklist (§6, human-operated).
- **Consumed by:** future maxbld.ca marketing site spec (not yet written), future store-listing rollout (Spec 116 §E7), the eventual Spec 116 shared-tokens package (§7).
</constraints>
