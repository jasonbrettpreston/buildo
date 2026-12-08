// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md §11b.5 (the first web consumer of STATIC adds its binding entry, golden shape,
//            one planted-defect case and one render smoke), §11b.2 (one binding per archetype per platform; refs only), §0b items 3-5 and 11,
//            §11b.1 (REPORT keeps the landed renderer), docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-05 (no maths here), FE-07
//            (one loading state everywhere), FE-18 (every string from content), FE-31 (C-8 closed mapping, C-9 44 px), FE-33 (render smoke), FE-34
//            (closed kinds and roles; a number throws), FE-35 (the loading state, its content), FE-36 (navigation is a route), FE-37 (a STATIC page may
//            read declared stored values on the server).
//
// MF-46 stage C · the web STATIC binding (owner: promoted entry binding_web_static; plan ~/Buildo-scratch/mcfrontend/MF-46/plan.md v3 §3.2 and §12
// folds 13, 16, 18; operator D-2 (a) "1 y 2 y ..." 2026-11-11).
//   staticWebTree(page) -> the props golden of one render from one page of the page table (scripts/surfaces/_schema/static-page.json): refs only,
//                          {content: k} into the surface's content file. The section kinds and part roles are read from the one home,
//                          static-page.schema.json; an unknown kind, an unknown role, a role outside its kind, a missing or extra key, a non-string
//                          content key (a number) or a link that is not a same-origin path throws.
//   <StaticBinding/>    -> the tree rendered with the mapped Mantine parts only (bindings.json mapping.web.STATIC), through a function over the tree
//                          (no local JSX component, no createElement: C-8). A link is a Mantine Button rendered as the Next Link (a real route,
//                          126 §0b item 11); the one action is the mount's `retry` (an error boundary's reset). An unknown component, content key or
//                          action throws; nothing is skipped silently.
// MF-76 (dated 2026-11-11; operator D-1 (a), D-2 (a), D-3 (a) "3 y", D-6 (a) and the all-scenarios ruling; plan v3 §3.2-§3.5, §12 folds 8, 9, 12, 18,
// §13a, §13b): the landing kinds hero, figures, items and plans. A part naming `value` is a template with one {value} slot; the node carries
// {derived: <read>} and the render fills it from the server's `values` (server-formatted strings; a missing or non-string value throws: the server
// leaves out a part whose read failed, the binding never skips one). The citywide figures are the report loading state's own lines (report-
// presentation.json states.checked, one home), sent by the server as {derived: checked.citywide.<key>}. The two report regions are the shared
// REPORT renderers, never re-drawn: the processing demo is ReportView over the server's loading view (CSS pacing, Skip a real link to #sample) and
// the sample is ReportPage over the committed synthetic page tree, inside a keyboard-reachable named region that fades in by opacity when the demo
// ends (#sample:target and reduce motion show it at once); the step picture and the process scene are the report Picture, drawn only when the server
// sends an image.
// Dated 2026-11-12 (MF-46 follow-up, Help & Support contact; operator "All recommendations accepted ... use schema's"; DECISIONS-v1 D-6 (a)): the
// prose role mailto. The node carries {derived: support_inbox} under `mailto` and its topic; the render is a real link (a Mantine Button as `a`)
// to mailto:<inbox>?subject=<the encoded label> with data-topic, where the help page's prefill island adds the body from the URL fragment.
// Dated 2026-11-28 (task-466, MF-86 · McWeb card 7; RR-0541 "Daylight only ... New parts. Approved", MORNING-DECISIONS.md:2791; Spec 128 §4 dated
// note 2026-11-28): (1) the plans role `action`: a Stack drawn as a form whose ONE submit Button carries the closed plan key (name plan, value
// basic | pro) to the mount's `choosePlan` (the retry pattern, D-1 a); no click handler, no other input; (2) the prose role `link`: the existing link
// node; (3) the prose role `mark`: the decorative check mark, a Text whose glyph is a content key, aria-hidden (C-8 refuses an intrinsic <svg>
// here, so the mark is a listed component); (4) a prose title, heading, paragraph or item may name `value` (FE-37, the one {value} slot);
// (5) the page key `look: daylight`: the page is drawn with WEB_DAYLIGHT_LAYOUT (the report-* tokens) in place of the dark table, whole, the
// screen class included; a page with no look is drawn exactly as before.
// Dated 2026-11-28 (task-468, MF-52 · McWeb card 8; FE-60; RR-0547 "1. approved - form button on web Account page", MORNING-DECISIONS.md:2830):
// the action part grows by one closed key. A prose action carries `act` (sign_out | manage_plan | payment_methods | invoices); a plans action keeps
// `plan` (FE-59); exactly one, each in its own section kind, no other part carries either. An act is a Stack drawn as a form whose ONE submit
// Button posts no field to the mount's server action of that name (signOut, managePlan, paymentMethods, invoices beside choosePlan: one closed
// name list); a tree naming an action the mount did not pass throws. An act is drawn on a Daylight page only (RR-0546), so its two classes (the
// quiet text button of Log out, the full-width row of the three billing acts, account.html:281 and :398-401) live in the Daylight table; the dark
// table carries the same keys for its type only, and a page without the look that names an act throws.
// Dated 2026-11-29 (task-474, MF-100 · McWeb card 9; N5, RR-0549): the act list of the note above gains delete_account (deleteAccount, the delete
// page) and keep_account (keepAccount, the pending-deletion Account page): Delete draws with actDanger, Keep with the amber action key.
// Dated 2026-11-29 (task-474, MF-100 · McWeb card 9; FE-61, RR-0546 "All web is done in Daylight.  Every web or app page is in Dayligtht - no
// confusion", MORNING-DECISIONS.md:2824; FE-60 dated note 2026-11-29): ONE class table, and it is Daylight. WEB_STATIC_LAYOUT takes card 7's
// Daylight values (the report-* tokens of src/app/globals.css); the second table, the per-build swap and the page key `look` are retired, so a page
// carrying `look` of any value throws and no dark table is left to fall back to. An act is drawn in a prose section of any page (the Daylight-only
// throw went with the look). The one `boxes` key draws four boxes across above 1080 px, two down to 640 px and one on a phone, for the landing and
// the plans page alike (landing-v11/src.html:314, :348, :377; Small Pages v8 plans.html:158). Group B (PLAN-474-v1 T8): a prose section carries
// its id (the anchor of a Contents entry and of Back to contents, terms-privacy.html:265-267), and the footer kind takes the shared copyright row.
// Group C (PLAN-474-v1 section 3 "Landing: landing-v11 against the built page"; FE-62 N1, N3, N4, RR-0549): the landing draws as the approved Lot
// Intelligence artifact (landing-v11/src.html). (1) N1: an `Icon` node names one icon of the closed list (staticIcons.tsx); the tagline carries the
// house mark, the main link the arrow, a plan tick the tick, the step 1 pill the search glass. (2) The wordmark is two-tone on every page: the trailing capitals of
// its content word ("MaxBLD") in report-wordmark (large text only); the sub line's first span draws MaxBLD the same way. (3) N3: consecutive sub and emphasis parts (hero) or intro and emphasis parts (plans) draw as ONE
// paragraph of spans, each with its own {value}; an emphasis span is semibold ink (OQ:1039). (4) A cta before the title is the top bar's small
// button. (5) N4: an items part `visual` is the step picture: with a value, the search pill showing it; without one, the first three option rows of
// the sample report (the server's sample view, as sent: no maths); an item starts at a label, a visual, or a title that follows neither. (6) The
// figure is drawn in two levels from its one template: the server value large, the rest of the template small. (7) An items section with a lede is
// the split layout (heading and lede left, the items as one card right); one without is the numbered steps (numbers from list order, CSS counters).
// Dated 2026-11-30 (task-474 session 13; RR-0586 "Help page questions and contact form built now as drawn; the server part that sends comes later",
// WALK-FINDINGS-20261130.md:10; Small Pages v8 help.html:316-336): the prose roles question (a hairline row link, .rows :180-183) and the contact
// form: select (Topic, then its options, each a listed topic), email, message (each with an optional placeholder; an email's hint is drawn under
// it), send (closes the form) and hint (outside a form, the 13/18 small line). The fields are the listed Mantine NativeSelect, TextInput and Textarea
// in the sign-in form's field, label and button styles (LoginForm.tsx:213-215). Send does what the page did before: with the support inbox the form
// is a mail link (method get to mailto:<inbox>: the select is the subject, the message the body; the HTML mailto form, no script); with no inbox the
// form is drawn without an action and Send is disabled. Nothing is posted to a server (the sending server part comes later).
// Dated 2026-11-30 (task-474 session 15; RR-0589 item 2, operator "2. No" to Send opening the person's email, MORNING-DECISIONS.md:3039-3041): the
// sentence above ("Send does what the page did before: with the support inbox the form is a mail link ...") is the prior text and no longer holds.
// The form carries no mail read and has no action or method; Send is a disabled submit (send: off) with or without the inbox, until the server
// send exists (task-476). The topic mail links (role mailto) are unchanged.
// Dated 2026-11-12 (MF-46 follow-up, McTest / next build): no 'use client' directive. The module has no hook and no state; the server mounts
// call staticWebTree and render it, and a client boundary (error.tsx) imports it as a client module. With the directive, next build refused the
// server call ("Attempted to call staticWebTree() from the server but staticWebTree is on the client").
import type { ReactNode } from 'react';
import Link from 'next/link';
import { Button, Group, List, ListItem, NativeSelect, Stack, Text, Textarea, TextInput, Title } from '@mantine/core';
import { Picture, ReportView } from '@/components/report/ReportView';
import { ReportPage } from '@/components/report/ReportPage';
import { footerNode, type FooterLayout, type FooterText } from '@/components/surfaces/web/footerNode';
import { StaticIcon } from '@/components/surfaces/web/staticIcons';
import { LandingSampleAnimation } from '@/components/surfaces/web/LandingSampleAnimation';
import type { PageView, ReportView as LoadingView, ViewImage } from '@/lib/surfaces/report/core';
import schema from '../../../../scripts/surfaces/_schema/static-page.schema.json';
import presentation from '../../../../scripts/surfaces/_schema/report-presentation.json';

export type StaticRef = { content: string } | { derived: string };
export type StaticNode = { component: string; props: Record<string, unknown>; children: Array<StaticNode | StaticRef> };
export type StaticPart = { role: string; content?: string; href?: string; value?: string; group?: string; topic?: string; plan?: string; act?: string };
export type StaticSection = { kind: string; id: string; parts: StaticPart[] };
export type StaticPage = { sections: StaticSection[] };

type Json = Record<string, unknown>;
const isObj = (v: unknown): v is Json => typeof v === 'object' && v !== null && !Array.isArray(v);

/** The closed section kinds and the roles of each, read from static-page.schema.json (one home; FE-34 pattern). */
export const STATIC_KINDS: Readonly<Record<string, readonly string[]>> = Object.fromEntries(
  schema.$defs.section.oneOf.map((r) => {
    const kind = r.$ref.split('/').pop() as 'prose' | 'footer' | 'hero' | 'figures' | 'items' | 'plans';
    return [kind, schema.$defs[kind].properties.parts.items.properties.role.enum];
  }),
);
/** A same-origin path (the schema's href pattern): never `//host`, never a backslash, never a scheme. */
const HREF = new RegExp(schema.$defs.part.properties.href.pattern);
const KEY = new RegExp(schema.$defs.part.properties.content.pattern);
const SECTION_KEYS = ['kind', 'id', 'parts'];
const PART_KEYS = ['role', 'content', 'href', 'value', 'group', 'topic', 'plan', 'act'];
/** task-466: the closed plan keys of an action (the schema; one home). */
const PLAN_KEYS: readonly string[] = schema.$defs.part.properties.plan.enum;
/** task-468: the closed acts of a prose action (the schema; one home) and the mount server action each posts to (one closed name list). */
const ACTS: readonly string[] = schema.$defs.part.properties.act.enum;
// task-474 (MF-100, N5, RR-0549; dated 2026-11-29): + delete_account (the delete page) and keep_account (the pending-deletion Account page).
const ACT_ACTIONS: Readonly<Record<string, 'signOut' | 'managePlan' | 'paymentMethods' | 'invoices' | 'deleteAccount' | 'keepAccount'>> = { sign_out: 'signOut', manage_plan: 'managePlan', payment_methods: 'paymentMethods', invoices: 'invoices', delete_account: 'deleteAccount', keep_account: 'keepAccount' };
const SUBMIT_ACTIONS = ['choosePlan', ...Object.values(ACT_ACTIONS)] as const;
type SubmitAction = (typeof SUBMIT_ACTIONS)[number];
const VALUE = new RegExp(schema.$defs.part.properties.value.pattern);
/** The roles that carry an href and the roles that carry no content key, read from the schema's part rules (one home). */
const [LINK_RULE, BARE_RULE, , MAILTO_RULE] = schema.$defs.part.allOf;
const LINK_ROLES: readonly string[] = LINK_RULE?.if.properties.role.enum ?? [];
const BARE_ROLES: readonly string[] = BARE_RULE?.if.properties.role.enum ?? [];
/** The mailto topics and its one server read (the schema's mailto rule; one home). */
const TOPICS: readonly string[] = schema.$defs.part.properties.topic.enum;
const MAILTO_READ: string = (MAILTO_RULE?.then.properties as { value?: { const: string } } | undefined)?.value?.const ?? '';
/** The citywide line keys of the report loading state, in its order (report-presentation.json states.checked; MF-62, one home). */
const CITYWIDE_KEYS: readonly string[] = Object.keys(presentation.states.checked.lines.citywide);
const SLOT = '{value}';

/**
 * The web layout table: Tailwind class strings (full literals), Daylight (FE-61): the report-* tokens of src/app/globals.css (the Daylight B values,
 * MF-83), the same values card 7 built as its Daylight table (task-466, RR-0541). Every text part names a report-* text colour and every button its
 * colours, so a part never falls back to a library default. Prior text kept as text: "dark, as the MaxBLD search page (Spec 117 §6.1 palette)".
 */
export const WEB_STATIC_LAYOUT = {
  screen: 'min-h-screen w-full gap-0 bg-report-page text-report-ink',
  // task-474 walk fix step 1 (RR-0583; dated 2026-11-30): the one container (artifact .c: max 1224, gutter 32, 16 on a phone) every bar, column and footer
  // sits in, so the wordmark, the content edge and the footer start at the same x on every page; the column width is chosen from the page content.
  container: 'mx-auto w-full max-w-[1224px] px-4 md:px-8',
  column: 'w-full max-w-[608px] gap-8 pt-12 pb-16', // v8 .state.web .screen (608), the forms and plain pages
  read: 'w-full max-w-[768px] gap-8 pt-12 pb-16', // v8 .screen.wide (768), a page with Contents (Terms, Privacy)
  focus: 'mx-auto w-full max-w-[480px] gap-8 py-12 text-center', // v8 .screen.focus, a page with the mark (checkout return); session 17 step 2a (checkout-return.html:147): centred, the 32 gap (prior left, 24)
  prose: 'gap-4',
  // task-474 session 19 step 1 (dated 2026-11-30; checkout-return.html:147 .screen.focus gap 32, :68 .head gap 8): a focus section's groups are 32 apart
  // (prior the 16 prose gap); the head lines after the title pull up 24 to sit 8 apart (prior L.lead -mt-2 in the 16 gap).
  focusSection: 'gap-8',
  focusLead: 'text-base leading-6 text-report-muted -mt-6',
  title: 'text-[28px] leading-[34px] font-bold tracking-[-.02em] text-report-ink', // v8 h1.big 700 28/34 -.02em
  heading: 'mt-4 text-lg leading-6 font-bold text-report-ink', // v8 h2 700 18/24
  paragraph: 'text-base leading-6 text-report-muted', // v8 .lead 16/24 t2
  lead: 'text-base leading-6 text-report-muted -mt-2', // task-474 session 17 step 0 (plans.html:68 .head gap 8): the lead under the title, 8 in the 16 gap section
  // task-523 C5 (RR-0889, RR-0918 "the list bullets"): the Terms and Privacy body lists show a disc in report-soft at a 24 indent (prior: no marker,
  // 'text-base leading-6 text-report-muted'); the disc and colour are derived from the operator's words and the palette (the mock draws only .toc).
  list: 'list-disc ps-6 marker:text-report-soft text-base leading-6 text-report-muted',
  item: 'text-base leading-6 text-report-muted',
  retry: 'mt-2 self-start rounded-xl bg-report-amber text-report-count-ink',
  mailto: 'self-start rounded-xl text-report-ink', // dated 2026-11-12 (MF-46 Help & Support contact)
  footer: 'gap-2 py-6', // v8 .wfoot: 24 px padding, 8 px gap (the band and its hairline are footBand)
  footBand: 'w-full border-t border-report-line bg-report-page', // v8 .wfoot, full width
  footBandLanding: 'w-full bg-report-band', // landing-v11 footer (src.html:331), full width on the band colour
  // task-474 walk fix step 3C (src.html:331-336): the landing footer: 48 above, 64 below, 14/22 t3; the top row (wordmark left, links right, wrapping),
  // the links t2 with a 24 gap (8 between rows), each 44 px; the legal line 72ch t2; the copyright t3.
  lfFooter: 'gap-4 pt-12 pb-16 text-sm leading-[22px] text-report-soft',
  lfTop: 'flex-wrap items-center justify-between gap-4',
  lfLinks: 'flex-wrap gap-x-6 gap-y-2',
  lfLink: 'inline-flex items-center justify-center h-auto min-h-11 min-w-11 rounded-none px-0 text-sm leading-[22px] font-normal text-report-muted hover:bg-transparent hover:text-report-ink hover:underline focus-visible:outline-2 focus-visible:outline-report-amber',
  lfLegal: 'max-w-[72ch] text-sm leading-[22px] font-normal text-report-muted',
  lfCopy: 'text-sm leading-[22px] font-normal text-report-soft',
  links: 'flex-wrap gap-x-6 gap-y-0', // v8 .wfoot .ln column-gap 24
  link: 'h-auto min-h-11 rounded-none px-0 text-[13px] leading-[18px] font-normal text-report-muted hover:bg-transparent hover:text-report-ink focus-visible:outline-2 focus-visible:outline-report-amber', // v8 .wfoot a 13/18 t2, 44 px
  legal: 'text-[13px] leading-[18px] font-normal text-report-soft',
  // MF-76: the landing (wider column; the report regions keep their own report-* colours).
  wide: 'w-full gap-6 pt-12 pb-12 max-[899px]:pt-6 max-[899px]:pb-8', // session 17 step 1: below 900 the v8 .screen 24/32 (plans.html:62; prior 48/48 at every width); the plans page: the whole container (1160 inside the gutters); task-474 session 16 (dated 2026-11-30; RR-0533, RR-0622/RR-0623): v8 .screen gap 24, padding 48 (plans.html:62, :247-249; prior gap-16 pt-4 pb-16)
  landing: 'w-full gap-0', // task-474 walk fix step 2b: the landing, the whole container; each section carries the artifact's own padding (src.html:115 section 96)
  hero: 'gap-0 pt-6 pb-24 max-[640px]:pb-16', // task-474 walk fix step 2a (landing-v11/src.html:118 .hero 24 / 96; phone 64)
  // task-474 walk fix step 1: the one header bar (landing-v11 .nav src.html:108-111; v8 .state.web .top): full width, white at .94, hairline, 64 px.
  bar: 'sticky top-0 z-10 w-full border-b border-report-line bg-report-card/95 shadow-report-small backdrop-blur',
  barInner: 'h-16 flex-nowrap items-center justify-between gap-4 max-[640px]:h-14', // task-474 walk fix step 2a (landing-v11/src.html:109, :355: 64 px, 56 on a phone)
  narrowHide: 'max-[640px]:hidden', // session 11 step 2: the frame bar label's words after the first (landing-v11/index.html:473 .fb-x, :536)
  navHide: 'max-[640px]:hidden', // task-474 walk fix step 2a (landing-v11/src.html:355 .nl a.hide-s: the in-page links hide on a phone)
  navLinks: 'flex-nowrap items-center gap-1', // src.html:110 .nl gap 4
  wordmark: 'inline-flex min-h-11 items-center text-2xl leading-7 font-extrabold tracking-[-.03em] text-report-ink no-underline focus-visible:outline-2 focus-visible:outline-report-amber max-[640px]:text-[22px] max-[360px]:text-xl', // src.html:90, :355, :388
  wordmarkBld: 'text-report-wordmark', // task-474: BLD of the two-tone wordmark (artifact --wm, large text only)

  navCta: 'ml-2 h-11 min-h-11 rounded-xl bg-report-amber px-4 text-[15px] leading-5 font-bold text-report-count-ink shadow-[0_1px_2px_rgba(70,50,20,.12),0_6px_16px_rgba(217,119,6,.22)] hover:bg-report-amber-hi max-[640px]:ml-0 max-[360px]:px-3 max-[360px]:text-sm', // src.html:96-99, :105-112 .btn.p.sm
  navLink: 'inline-flex min-h-11 items-center rounded-full px-3 text-[15px] leading-5 font-medium text-report-muted no-underline hover:text-report-ink focus-visible:outline-2 focus-visible:outline-report-amber', // src.html:110-111 .nl a 500 15/20
  heroGrid: 'grid grid-cols-[minmax(0,1fr)_560px] items-start gap-16 max-[1080px]:grid-cols-1 max-[1080px]:gap-12 max-[640px]:gap-0', // task-474 walk fix step 2a (landing-v11/src.html:120, :340, :381)
  heroCopy: 'sticky top-[88px] gap-0 pt-6 max-[1080px]:static max-[1080px]:pt-0 max-[640px]:contents', // task-474 walk fix step 2a (landing-v11/src.html:121 .copy, :341, :381)
  tagline: 'flex items-center gap-3 text-[28px] leading-8 font-bold tracking-[-.02em] text-report-ink max-[640px]:text-[22px] max-[640px]:leading-7', // task-474 walk fix step 2a (landing-v11/src.html:122, :356)
  taglineIcon: 'h-7 w-7 flex-none text-report-wordmark max-[640px]:h-6 max-[640px]:w-6',
  h1: 'mt-4 max-w-[11ch] text-balance text-[64px] leading-[68px] font-extrabold tracking-[-.038em] text-report-ink max-[1080px]:max-w-[12ch] max-[640px]:text-[44px] max-[640px]:leading-[48px] max-[640px]:tracking-[-.035em] max-[360px]:text-[38px] max-[360px]:leading-[42px]', // task-474 walk fix step 2a (landing-v11/src.html:124, :342, :358, :389)
  accent: 'text-report-amber-ink',
  sub: 'mt-6 max-w-[36ch] text-xl leading-8 text-report-muted text-pretty max-[640px]:mt-4 max-[640px]:text-[17px] max-[640px]:leading-[27px]', // task-474 walk fix step 2a (landing-v11/src.html:126, :359)
  emphasis: 'font-semibold text-report-ink',
  brand: 'font-extrabold tracking-tight text-report-ink',
  act: 'mt-8 inline-grid justify-items-stretch gap-3 self-start max-[640px]:mt-6 max-[640px]:grid max-[640px]:w-full max-[640px]:self-stretch', // task-474 walk fix step 2a (landing-v11/src.html:128-129 .act, :360)
  cta: 'h-[52px] min-h-[52px] min-w-[300px] rounded-xl bg-report-amber px-6 text-[17px] leading-6 font-bold text-report-count-ink shadow-[0_1px_2px_rgba(70,50,20,.12),0_6px_16px_rgba(217,119,6,.22)] hover:bg-report-amber-hi max-[640px]:w-full max-[640px]:min-w-0', // task-474 walk fix step 2a (landing-v11/src.html:96-99, :129)
  ctaIcon: 'ml-2 h-5 w-5',
  terms: 'flex flex-wrap justify-center gap-x-0 gap-y-0.5 text-center text-sm leading-5 font-medium text-report-muted max-[640px]:text-[15px] max-[640px]:leading-[22px]', // task-474 walk fix step 2a (landing-v11/src.html:130, :366)
  term: "before:mx-2 before:text-report-soft before:content-['·'] first:font-semibold first:text-report-ink first:before:content-none last:basis-full last:before:content-none", // task-474 walk fix step 2a (landing-v11/src.html:131-133: a dot between facts, the Then line on its own row)
  fine: 'mt-8 max-w-[46ch] border-t border-report-button-border pt-4 text-[15px] leading-[22px] text-report-muted max-[640px]:order-2 max-[640px]:mt-6', // task-474 walk fix step 2a (landing-v11/src.html:134, :363, :381)
  // task-474 walk fix step 2b (landing-v11/src.html:136-146, :152-153, :366-367, :381, :384-394): the figure (the frame card, then the caption under it),
  // the frame bar (the mark and "Sample report" left; the status and the Skip pill right), the progress hairline, and the demo area of the artifact's
  // height (12 + 340 stage + 12 + 186 facts + 12 = 562; 8 + 340 + 8 + 218 + 8 = 582 on a phone, the narrow box; 542 with the 300 stage at 360; session 10) that scrolls.
  media: 'gap-3 max-[640px]:order-1 max-[640px]:-mx-2 max-[640px]:mt-8', // src.html .sample, :381 (order 1, 32 above), :367 (margin 0 -8px)
  frame: 'landing-frame gap-0 overflow-hidden rounded-[24px] bg-report-card shadow-report-deep max-[640px]:rounded-[20px]', // src.html:137 .frame, :366
  frameBar: 'min-h-14 flex-nowrap items-center justify-between gap-3 border-b border-report-line py-1 pr-2 pl-4', // src.html:138 .frame-bar
  frameLabel: 'flex-nowrap items-center gap-2 whitespace-nowrap text-sm leading-5 font-semibold text-report-ink', // src.html:139 .fb-l 600 14/20
  frameIcon: 'h-5 w-5 flex-none text-report-soft max-[360px]:hidden', // src.html:140, :385
  frameRight: 'min-w-0 flex-nowrap items-center gap-3 text-sm leading-5 font-medium text-report-muted max-[360px]:gap-2 max-[360px]:text-[13px]', // src.html:141 .fb-r, :385
  frameStatus: 'truncate whitespace-nowrap', // src.html:142 #fbStatus
  skip: 'inline-flex min-h-11 min-w-11 items-center gap-1.5 rounded-full bg-report-tile px-4 text-sm leading-[18px] font-semibold text-report-ink no-underline ring-1 ring-inset ring-report-button-border hover:bg-report-page focus-visible:outline-2 focus-visible:outline-report-amber max-[360px]:px-3', // src.html:143-144 .ctl, :386
  skipIcon: 'h-3.5 w-3.5 flex-none', // src.html:145 .ctl svg 14
  prog: 'h-0.5 bg-report-line', // src.html:148 .dm-prog (the still look: the hairline, no fill)
  progFill: 'lsa-prog-fill', // task-474 step D (b): the amber fill the sample engine scales (landing-sample.css, index.html :164 .dm-prog i)
  dm: 'landing-dm h-[562px] flex-nowrap gap-3 overflow-y-auto bg-report-page p-3 max-[640px]:h-[582px] max-[640px]:gap-2 max-[640px]:p-2 max-[360px]:h-[542px]', // src.html:152, :221, :367, :393
  stage: 'relative h-[340px] flex-none overflow-hidden rounded-[18px] bg-[radial-gradient(120%_90%_at_28%_12%,var(--color-report-card)_0%,var(--color-report-page)_46%,var(--color-report-stage)_100%)] shadow-[inset_0_0_0_1px_rgba(70,50,20,.06)] max-[360px]:h-[300px]', // src.html:153-154 .stage (the gradient in report tokens)
  sample: 'landing-sample flex-none bg-report-page focus-visible:outline-2 focus-visible:outline-report-amber',
  caption: 'text-[13px] leading-[18px] text-report-soft', // src.html:149 .cap 13/18 t3, 12 above (the figure gap)
  section: 'gap-6 scroll-mt-20',
  h2: 'max-w-[22ch] text-balance text-[40px] leading-[48px] font-bold tracking-[-.025em] text-report-ink max-[640px]:text-[30px] max-[640px]:leading-9', // task-474 walk fix step 2b (src.html:116 .h2 700 40/48, :368)
  // task-474: the split section (src.html:256-262) and the numbered steps (src.html:277-288).
  // task-474 walk fix step 2b (src.html:115, :256-262, :345, :354, :374-375): section 96 (64 on a phone); 5fr/7fr, gap 64 (one column, gap 32 at 1080).
  split: 'grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-start gap-16 py-24 scroll-mt-20 max-[1080px]:grid-cols-1 max-[1080px]:gap-8 max-[640px]:py-16',
  splitHead: 'gap-0',
  usesList: 'divide-y divide-report-line rounded-[24px] bg-report-card px-8 py-2 shadow-report-card max-[640px]:px-4 max-[640px]:py-1',
  usesItem: 'grid grid-cols-[180px_minmax(0,1fr)] items-baseline gap-x-8 gap-y-1 py-6 max-[640px]:grid-cols-1 max-[640px]:py-4',
  usesLabel: 'row-span-2 text-sm leading-5 font-semibold text-report-soft max-[640px]:row-auto',
  usesTitle: 'text-[22px] leading-[30px] font-bold tracking-[-.01em] text-report-ink max-[640px]:text-xl max-[640px]:leading-7',
  usesText: 'text-base leading-6 text-report-muted', // src.html:262 .uses p 16/24 t2
  // task-474 walk fix step 2d (src.html:275-302, :376-377): the section 96 (64 on a phone); three columns, gap 32, 48 under the heading (one column of
  // 560 at 1080; gap 48, 40 under the heading on a phone); each step: the framed picture panel (.vis), then the number (on the title), title, text.
  stepsSection: 'gap-0 py-24 scroll-mt-20 max-[640px]:py-16',
  steps: 'mt-12 grid list-none grid-cols-3 gap-8 ps-0 [counter-reset:s] max-[1080px]:max-w-[560px] max-[1080px]:grid-cols-1 max-[640px]:mt-10 max-[640px]:gap-12',
  // task-474 walk fix step 3A (src.html:276-279): the heading has no measure (one line); each step stretches its column (the list item wrapper and its
  // label grow, so the three panels are equal).
  stepsH2: 'max-w-none text-balance text-[40px] leading-[48px] font-bold tracking-[-.025em] text-report-ink max-[640px]:text-[30px] max-[640px]:leading-9',
  step: 'flex flex-col [counter-increment:s] [&>div>span]:w-full [&>div>span]:min-w-0 [&>div>span]:flex-1',
  stepBox: 'gap-0',
  vis: 'mb-6 h-[248px] flex-none items-center justify-center rounded-[20px] p-6 bg-[radial-gradient(120%_90%_at_28%_12%,var(--color-report-card)_0%,var(--color-report-page)_46%,var(--color-report-stage)_100%)] shadow-[inset_0_0_0_1px_rgba(70,50,20,.07)] max-[640px]:h-[228px] max-[640px]:p-4', // src.html:280-281 .vis
  visSum: 'mb-6 h-[248px] flex-none items-center justify-start overflow-hidden rounded-[20px] px-4 pt-4 pb-0 bg-[radial-gradient(120%_90%_at_28%_12%,var(--color-report-card)_0%,var(--color-report-page)_46%,var(--color-report-stage)_100%)] shadow-[inset_0_0_0_1px_rgba(70,50,20,.07)] max-[640px]:h-[228px]', // src.html:292 .vis.sum
  stepTitle: 'text-balance text-[22px] leading-[30px] font-bold tracking-[-.01em] text-report-ink before:mb-3 before:grid before:h-8 before:w-8 before:place-items-center before:rounded-full before:bg-report-amber-soft before:text-[15px] before:leading-5 before:font-bold before:tracking-normal before:text-report-amber-ink before:content-[counter(s)]', // src.html:282-283
  stepText: 'mt-2 max-w-[34ch] text-base leading-[26px] text-report-muted', // src.html:284 .steps p
  pill: 'min-h-[52px] w-full max-w-[300px] flex-nowrap items-center gap-2 rounded-full bg-report-card px-4 py-1 shadow-report-card ring-1 ring-inset ring-report-field', // src.html:286
  pillIcon: 'h-5 w-5 flex-none text-report-muted',
  pillText: 'min-w-0 flex-1 truncate text-base leading-6 text-report-ink',
  pillCaret: 'h-5 w-0.5 flex-none bg-report-amber', // src.html:289 .caret
  options: 'w-full max-w-[340px] gap-0 divide-y divide-report-line rounded-t-[18px] bg-report-card px-2 py-1 shadow-report-card [mask-image:linear-gradient(#000_70%,transparent)]', // src.html:293 .gl
  optionRow: 'grid min-h-16 grid-cols-[72px_minmax(0,1fr)] items-center gap-3 px-1 py-2', // src.html:295 .gi
  optionThumb: 'relative grid h-[52px] place-items-center overflow-hidden rounded-[10px] bg-[linear-gradient(180deg,var(--color-report-tile),var(--color-report-sky))]', // src.html:296 .gth
  optionThumbIcon: 'h-7 w-7 text-report-soft',
  optionSlot: 'lsa-slot', // session 10 step B: the option picture slot (landing-sample.css .lsa-slot; src.html:296 .gth .mth)
  optionText: 'min-w-0 gap-px', // src.html:298 .gt
  optionLabel: 'text-xs leading-4 font-semibold text-report-amber-ink', // src.html:299 .go
  optionTitle: 'truncate text-sm leading-[19px] font-semibold tracking-[-.005em] text-report-ink', // src.html:300 .gname
  // task-474 walk fix step 3A (src.html:303-310 .acard, :248-249 .stp): the alert card: the top line (the bell and the sample address, the New tag),
  // one option row (its top rule), the Approved nearby pill (a green dot).
  acard: 'w-full max-w-[340px] gap-3 rounded-[18px] bg-report-card px-4 pt-3 pb-4 shadow-report-card',
  acardTop: 'flex-nowrap items-center justify-between gap-2 text-[13px] leading-[18px] font-semibold text-report-muted',
  acardAddr: 'min-w-0 flex-nowrap items-center gap-1.5',
  acardIcon: 'h-4 w-4 flex-none text-report-amber-ink',
  acardAddrText: 'min-w-0 truncate',
  acardBigger: 'text-[13px] leading-[18px] text-report-muted', // src.html:310 .acard .m (the bold: 700 15/18 ink, tabular)
  acardBold: 'text-[15px] leading-[18px] font-bold tabular-nums text-report-ink',
  acardNew: 'rounded-full bg-report-amber-soft px-2 py-0.5 text-xs leading-4 font-semibold text-report-amber-ink',
  acardRow: 'border-t border-report-line pt-3 [&>div]:min-h-0 [&>div]:p-0',
  acardNearby: 'inline-flex items-center gap-1.5 self-start whitespace-nowrap rounded-full bg-report-tile py-[3px] ps-2 pe-2.5 text-xs leading-4 font-semibold text-report-ink ring-1 ring-inset ring-report-button-border before:h-[7px] before:w-[7px] before:flex-none before:rounded-full before:bg-report-ok before:content-[""]',
  // index.html .bpr-r, .bpr-tm: the word carrying the trademark sign in amber ink, the sign small and raised.
  bprWord: 'text-report-amber-ink',
  bprTm: 'relative top-[-.78em] ms-[.08em] text-[.46em] leading-[0] font-medium tracking-normal',
  optionMax: 'text-[13px] leading-[18px] tabular-nums text-report-muted', // src.html:301 .gsz
  lede: 'mt-4 max-w-[44ch] text-pretty text-[19px] leading-[30px] text-report-muted max-[640px]:text-[17px] max-[640px]:leading-[27px]', // task-474 walk fix step 2b (src.html:117 .lede, :369)
  itemList: 'grid gap-6 md:grid-cols-3',
  itemBox: 'gap-2',
  itemLabel: 'text-sm font-semibold uppercase tracking-[.08em] text-report-soft',
  h3: 'text-xl font-semibold text-report-ink',
  itemText: 'text-base leading-7 text-report-muted',
  // task-474: the band and its one sheet (src.html:265-273); the figure in two levels.
  // task-474 walk fix step 2c (src.html:264-273, :343-345, :370-373, :390): the band 64 (48 on a phone); a 20-column sheet: the heading 10, the big
  // figures 5, the five citywide figures 4 (one row); two columns at 1080 (the heading and the last tile the full row), one at 360.
  band: 'mx-[calc(50%-50vw)] scroll-mt-20 bg-report-band px-[calc(50vw-50%)] py-16 max-[640px]:py-12',
  figureList: 'grid grid-cols-[repeat(20,minmax(0,1fr))] list-none gap-px ps-0 overflow-hidden rounded-[24px] bg-report-line text-report-ink shadow-report-card max-[1080px]:grid-cols-2 max-[360px]:grid-cols-1',
  figureHead: 'flex min-h-[176px] flex-col justify-end bg-report-tile p-6 [grid-column:span_10/span_10] max-[1080px]:min-h-0 max-[1080px]:[grid-column:1/-1] max-[640px]:p-4',
  figureH2: 'text-balance text-[48px] leading-[52px] font-extrabold tracking-[-.035em] text-report-ink max-[640px]:text-4xl max-[640px]:leading-10 max-[360px]:text-[32px] max-[360px]:leading-9',
  figure: 'flex min-h-[176px] flex-col justify-end gap-1 bg-report-card p-6 [grid-column:span_5/span_5] max-[1080px]:min-h-0 max-[1080px]:[grid-column:span_1/span_1] max-[640px]:p-4',
  figureValue: 'block text-[48px] leading-[52px] font-bold tracking-[-.035em] tabular-nums text-report-amber-ink max-[640px]:text-4xl max-[640px]:leading-10',
  figureLabel: 'block text-[15px] leading-[22px] font-normal text-report-muted max-[640px]:text-sm max-[640px]:leading-5',
  figureSmall: 'flex min-h-[132px] flex-col justify-end gap-1 bg-report-card p-6 [grid-column:span_4/span_4] max-[1080px]:[grid-column:span_1/span_1] max-[1080px]:last:[grid-column:1/-1] max-[640px]:min-h-0 max-[640px]:p-4',
  figureSmallValue: 'block text-[34px] leading-10 font-bold tracking-[-.025em] tabular-nums text-report-ink max-[640px]:text-2xl max-[640px]:leading-[30px]',
  // task-474 session 16 (dated 2026-11-30; RR-0533, RR-0622/RR-0623): the plans boxes as Small Pages v8 plans.html draws them: four in one row from 900 (one column below), 12 apart, stretched (:157-158);
  // the white 20 px card, 16 padding, the soft shadow (--sh-2), no border (:229); the name 18/24 700 (:75); the price with its per one 28/34 700 line (:191);
  // the tax, the notes and the foot 13/18 t3 (.small :79); the ticks 16/24 t2, a 14 px green tick in a 24 indent (:197-200); the first box action the
  // amber primary and every other one the white secondary (.btn .p .s :126-128, one amber per screen); the links under the boxes 13/18 (.small .link :141).
  // Prior: boxes 'grid grid-cols-1 gap-4 sm:grid-cols-2 min-[1081px]:grid-cols-4' (the 1081 step was never generated: two columns at 1440).
  boxes: 'grid grid-cols-4 items-stretch gap-3 max-[899px]:grid-cols-1',
  planName: 'text-lg leading-6 font-bold text-report-ink',
  planLine: 'text-[28px] leading-[34px] font-bold tracking-[-.02em] tabular-nums text-report-ink',
  planPer: 'ms-[.25em] text-report-ink',
  planFig: 'text-report-ink',
  planTicks: 'gap-2',
  planTick: 'flex-nowrap items-start gap-2',
  planTickIcon: 'mt-[5px] ms-0.5 h-3.5 w-3.5 flex-none text-report-ok',
  planTickText: 'text-base leading-6 text-report-muted',
  planFoot: 'gap-3',
  planMore: '-mt-3 gap-0', // the links under the boxes follow the foot lines in the one v8 .section (12 apart, :66), each its 44 px row
  planBtnP: 'h-12 min-h-12 w-full rounded-xl bg-report-amber px-4 text-base leading-6 font-bold text-report-count-ink shadow-[0_1px_2px_rgba(70,50,20,.12),0_6px_16px_rgba(217,119,6,.2)] hover:bg-report-amber-hi',
  planBtnS: 'h-12 min-h-12 w-full rounded-xl border border-report-button-border bg-report-button px-4 text-base leading-6 font-semibold text-report-ink shadow-report-small hover:bg-report-tile',
  smallLink: 'inline-flex min-h-11 items-center self-start text-[13px] leading-[18px] font-semibold text-report-ink underline decoration-report-field underline-offset-[3px] focus-visible:outline-2 focus-visible:outline-report-amber',
  // task-474 walk fix step 3B (landing-v11/src.html:311-329, phone :378-379; RR-0599 items 5, 6, 8, RR-0600 item 9): the landing's close and plans.
  // The plans page keeps the class set above; the landing is told apart as the column width is (a titled hero, staticWebTree).
  lpSection: 'mx-[calc(50%-50vw)] gap-0 border-t border-report-line px-[calc(50vw-50%)] py-24 scroll-mt-20', // .final 96, a top hairline the full width
  lpH2: 'max-w-[14ch] text-balance text-[56px] leading-[60px] font-extrabold tracking-[-.035em] text-report-ink max-[640px]:text-[38px] max-[640px]:leading-[42px]',
  lpOffer: 'mt-4 max-w-[40ch] text-[19px] leading-[30px] text-report-muted max-[640px]:text-[17px] max-[640px]:leading-[27px]',
  lpBoxes: 'mt-12 grid grid-cols-4 items-stretch gap-4 max-[1080px]:grid-cols-2 max-[640px]:mt-8 max-[640px]:grid-cols-1',
  lpBox: 'flex-col flex-nowrap gap-4 rounded-[20px] bg-report-card p-6 shadow-report-card max-[640px]:px-4',
  lpTrial: 'ring-2 ring-inset ring-report-amber shadow-[0_2px_4px_rgba(70,50,20,.06),0_24px_64px_-12px_rgba(70,50,20,.22)]', // .plan-card.trial (--sh-3)
  lpH3: 'text-base leading-[22px] font-bold text-report-ink',
  lpPrice: 'grid gap-0.5',
  lpFigure: 'text-[36px] leading-10 font-extrabold tracking-[-.03em] tabular-nums text-report-ink',
  lpQuote: 'text-[28px] leading-[34px] font-extrabold tracking-[-.03em] text-report-ink', // .price b.q
  lpPer: 'ms-[.25em] text-base leading-6 font-medium tracking-normal text-report-muted',
  lpTax: 'text-[13px] leading-[18px] text-report-soft',
  lpThen: 'text-sm leading-5 text-report-muted',
  lpTicks: 'flex-1 gap-2 border-t border-report-line pt-4',
  lpTick: 'grid grid-cols-[18px_minmax(0,1fr)] items-start gap-2',
  lpTickIcon: 'mt-[3px] h-4 w-4 text-report-ok',
  lpTickText: 'text-[15px] leading-[22px] text-report-muted',
  lpBold: 'font-semibold text-report-ink',
  lpBtnP: 'mt-auto h-[52px] min-h-[52px] w-full rounded-xl bg-report-amber px-6 text-[17px] leading-6 font-bold text-report-count-ink shadow-[0_1px_2px_rgba(70,50,20,.12),0_6px_16px_rgba(217,119,6,.22)] hover:bg-report-amber-hi',
  lpBtnIcon: 'ms-2 h-[18px] w-[18px] flex-none',
  lpBtnS: 'mt-auto h-11 min-h-11 w-full rounded-xl bg-report-card px-4 text-[15px] leading-5 font-semibold text-report-ink ring-1 ring-inset ring-report-button-border shadow-[0_1px_2px_rgba(70,50,20,.06)] hover:bg-report-tile',
  lpFoot: 'mt-6 text-[15px] leading-[22px] text-report-muted',
  box: 'flex-nowrap gap-3 rounded-[20px] bg-report-card p-4 shadow-report-card', // task-474 session 16 (dated 2026-11-30; RR-0533, RR-0622/RR-0623) (prior 'gap-3 rounded-[20px] border border-report-line bg-report-card p-5')
  small: 'text-[13px] leading-[18px] text-report-soft', // task-474 session 16 (dated 2026-11-30; RR-0533, RR-0622/RR-0623): v8 .small (the tax, the notes, the foot); prior price 'text-3xl', per 'text-base', tax and note 'text-sm', foot 'text-base'
  offer: 'max-w-[40ch] text-[19px] leading-[30px] text-report-muted', // task-474 (src.html:312-313)
  // task-466: the new parts (prose link, mark, the plan action form and its button).
  proseLink: 'inline-flex min-h-11 items-center self-start text-base leading-6 font-semibold text-report-ink underline decoration-report-field underline-offset-[3px] focus-visible:outline-2 focus-visible:outline-report-amber',
  focusLink: 'inline-flex min-h-11 items-center self-center text-base leading-6 font-semibold text-report-ink underline decoration-report-field underline-offset-[3px] focus-visible:outline-2 focus-visible:outline-report-amber', // task-474 session 17 step 2b: the prose link centred in the focus column (checkout-return.html:285-296) // v8 .link (help.html:141), a text link
  mark: 'grid size-14 place-items-center self-center rounded-full bg-report-ok-fill text-2xl leading-none text-report-ok', // session 17 step 2a (checkout-return.html:152, :225 .ok-mark): the 56 px pale green circle, centred (prior 'text-4xl leading-none text-report-ok')
  form: 'mt-auto',
  // task-468 (account.html:281 "btn g", the tertiary Log out; :398-401 the full-width billing rows, without the chevron glyph: no part draws it).
  actForm: 'w-full',
  actAfterKeep: 'w-full -mt-1', // task-474 session 19 step 3 (delete-account.html:331 .btns, :138 gap 12): the action right after Keep my account, 12 under it in the 16 gap
  // task-474 session 18 step 3 (dated 2026-11-30; account.html:281, delete-account.html:331 btn g; .btn.g :129-131): Log out is the text button: ink 600
  // 16/24, underlined 4 below in the soft colour, 44 tall, no padding, on the left axis. Prior: 'self-start rounded-xl text-report-muted' (padded, muted).
  signOut: 'self-start h-auto min-h-11 rounded-none px-0 text-base leading-6 font-semibold text-report-ink underline decoration-report-soft underline-offset-4 hover:bg-transparent',
  // task-523 (the Account commit, C4; RR-0914, RR-0918; account.html:398-401 the billing rows, :180-186 .rows a and .chev): Manage plan, Payment
  // methods and Invoices are full-width plain rows, label left and the chevron right, the rule above (prior: 'w-full rounded-xl border border-report-line
  // bg-report-card text-report-ink', the outlined button with no chevron).
  billingRow: 'w-full h-auto min-h-[52px] justify-between rounded-none border-0 border-t border-report-line bg-transparent px-0 py-3 text-base leading-6 font-normal text-report-ink hover:bg-report-tile [&_.mantine-Button-inner]:w-full [&_.mantine-Button-inner]:justify-between',
  billingChevron: 'h-[18px] w-[18px] -rotate-90 text-report-soft', // the one down chevron (staticIcons.tsx), turned to point right; .rows .chev soft 18
  // task-474 (N5; delete-account.html .btn.d, color var(--err)): Delete is the outlined row in the destructive colour; Keep uses `action` (the amber primary).
  actDanger: 'w-full rounded-xl border border-report-line bg-report-card text-report-no',
  // task-474 session 13 (RR-0586; help.html .section :66 gap 12, .rows :180-183, .form :105-111, .small :79, .btn.p :127): the Help questions and
  // contact form; the field, label and Send classes are the sign-in form's (LoginForm.tsx:213-215).
  block: 'gap-3',
  rows: 'gap-0 border-b border-report-line',
  row: 'flex min-h-[52px] items-center justify-between gap-3 border-t border-report-line py-3 text-base leading-6 text-report-ink no-underline hover:bg-report-tile focus-visible:outline-2 focus-visible:outline-report-amber',
  contactForm: 'gap-4',
  fieldLabel: 'mb-2 text-[14px]/[20px] font-semibold text-report-muted',
  fieldInput: 'h-12 w-full min-h-[48px] px-4 py-3 rounded-xl bg-report-card border border-report-field text-[16px]/[24px] text-report-ink placeholder:text-report-soft focus:outline-none focus:ring-2 focus:ring-report-amber',
  fieldSelect: 'h-12 w-full min-h-[48px] ps-4 rounded-xl bg-report-card border border-report-field text-[16px]/[24px] text-report-ink focus:outline-none focus:ring-2 focus:ring-report-amber',
  fieldArea: 'w-full min-h-[120px] px-4 py-3 rounded-xl bg-report-card border border-report-field text-[16px]/[24px] text-report-ink placeholder:text-report-soft focus:outline-none focus:ring-2 focus:ring-report-amber',
  fieldHint: 'mt-2 text-[13px]/[18px] text-report-soft',
  send: 'h-12 w-full min-h-[48px] rounded-xl bg-report-amber text-[16px]/[24px] text-report-count-ink font-bold shadow-[0_1px_2px_rgba(70,50,20,.12),0_6px_16px_rgba(217,119,6,.2)] hover:bg-report-amber-hi disabled:opacity-60',
  hint: 'text-[13px] leading-[18px] text-report-soft',
  // task-474 session 18 (dated 2026-11-30; RR-0629 Q2 "build now" (2026-11-30, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md); Small Pages v8 checkout-return.html frame 2 Your plan has started :265 dl.rows, :180-185 .rows): the fact row (.rows > div: 52 tall, 12 padding, the rule above; the dl keeps L.rows, the rule
  // under the last), its dt (muted 16/24, left as :151) and its dd (600 16/24, right, tabular).
  fact: 'flex-nowrap min-h-[52px] items-center justify-between gap-3 border-t border-report-line py-3',
  factLabel: 'text-left text-base leading-6 text-report-muted',
  factValue: 'm-0 text-right text-base leading-6 font-semibold tabular-nums text-report-ink',
  blockHeading: 'text-lg leading-6 font-bold text-report-ink', // v8 h2 700 18/24 on the .section gap (:66-67), no top margin
  chevron: 'h-[18px] w-[18px] text-report-muted', // v8 .in .chev (:113): t2, 18
  // task-474 session 14 step 1 (terms-privacy.html:82 .sec-h, :226-227 .toc): the Contents label and its one ordered list of plain ink links.
  secH: 'text-xs leading-4 font-semibold uppercase tracking-[.06em] text-report-soft', // .sec-h 600 12/16 .06em soft
  // task-474 session 19 step 2 (dated 2026-11-30; account.html:130-131 .btn.d): the link to the delete page, the error red text button at the left.
  dangerLink: 'inline-flex min-h-11 items-center self-start text-base leading-6 font-semibold text-report-no no-underline hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-report-amber',
  toc: 'list-decimal ps-6 text-base leading-6 text-report-muted', // .toc: 24 indent, the number in t2
  tocLink: 'inline-flex min-h-11 items-center text-base leading-6 font-normal text-report-ink no-underline hover:underline focus-visible:outline-2 focus-visible:outline-report-amber', // .toc a
} as const;
type Layout = Record<keyof typeof WEB_STATIC_LAYOUT, string>;
/** The one table (FE-61). */
const L: Layout = WEB_STATIC_LAYOUT;

/** task-474 session 17 step 0: the prose sections whose title and lead are one v8 .head (gap 8), each checked against its frame. */
const LEAD_SECTIONS: readonly string[] = ['plans', 'done', 'cancel']; // session 17 step 2a: + done (checkout-return.html:264 .head); step 2b: + cancel (:288)
/** task-474 session 17 step 2b: the prose sections drawn in the centred focus column without a mark (checkout-return.html:285-296, frame 3 Cancelled). */
const FOCUS_SECTIONS: readonly string[] = ['cancel'];
/** task-474 session 19 step 2 (account.html:66 .section gap 12, :82 h2.sec-h): the prose sections whose heading is the small-caps section label (Account). */
const LABEL_SECTIONS: readonly string[] = ['profile', 'plan'];
/** task-523 (C4): the acts drawn as chevron rows (account.html:398-401); each stays a form with its one submit button (RR-0547). */
const BILLING_ROW_ACTS: readonly string[] = ['manage_plan', 'payment_methods', 'invoices'];
/** task-474 session 19 step 2 (account.html:416 a.btn.d): a link to the delete page is drawn in the error red. */
const DANGER_HREFS: readonly string[] = ['/account/delete'];

const ref = (content: string): StaticRef => ({ content });
const node = (component: string, props: Json, children: StaticNode['children'] = []): StaticNode => ({ component, props, children });
const fail = (why: string): never => { throw new Error(`StaticBinding: ${why}`); };

const txt = (p: StaticPart): StaticRef => ref(p.content as string);
const derived = (name: string): StaticRef => ({ derived: name });
/** A content node; a part naming a value carries {derived: <read>} under `value` (filled at render; FE-05: the server formats). */
const textNode = (p: StaticPart, props: Json): StaticNode => node('Text', { ...props, ...(p.value === undefined ? {} : { value: derived(p.value) }) }, [txt(p)]);
const linkNode = (p: StaticPart, key: string, variant: string, color: string, className: string): StaticNode =>
  node('Button', { key, testID: `static-link-${p.href}`, href: p.href, size: 'lg', variant, color, className }, [txt(p)]);

/** task-474 walk fix step 1 (RR-0583): a text link: a Text drawn as the Next Link (no button chrome), with the 44 px hit area in its class. */
const textLink = (p: StaticPart, key: string, className: string): StaticNode => node('Text', { key, testID: `static-link-${p.href}`, href: p.href, className }, [txt(p)]);

/** task-474 (FE-62 N1): a decorative icon of the closed list (staticIcons.tsx). */
const icon = (name: string, key: string, className: string): StaticNode => node('Icon', { key, name, className });
/** task-474 (FE-62 N3): one paragraph of spans from consecutive run parts (sub or intro, and emphasis); each span fills its own {value}. */
const runSpan = (p: StaticPart, key: string, brand: boolean): StaticNode => textNode(p, { key, component: 'span', ...(p.role === 'emphasis' ? { className: L.emphasis } : {}), ...(brand ? { brand: true } : {}) });

const checkPart = (p: unknown, kind: string, at: string): StaticPart => {
  if (!isObj(p)) return fail(`${at}: a part is not an object`);
  for (const k of Object.keys(p)) if (!PART_KEYS.includes(k)) fail(`${at}: unknown key "${k}"`);
  if (typeof p.role !== 'string' || !(STATIC_KINDS[kind] ?? []).includes(p.role)) fail(`${at}: role ${JSON.stringify(p.role)} is not a ${kind} role`);
  const bare = BARE_ROLES.includes(p.role as string);
  const visual = p.role === 'visual'; // task-474 (FE-62 N4): no content key; an optional value (the pill)
  if (bare ? p.content !== undefined || p.value !== undefined : visual ? p.content !== undefined : typeof p.content !== 'string' || !KEY.test(p.content)) fail(`${at}: content ${JSON.stringify(p.content)} is not a content key (a value is never typed into a page)`);
  if (LINK_ROLES.includes(p.role as string) ? typeof p.href !== 'string' || !HREF.test(p.href) : p.href !== undefined) fail(`${at}: href ${JSON.stringify(p.href)} is not allowed here`);
  if (p.value !== undefined && (typeof p.value !== 'string' || !VALUE.test(p.value))) fail(`${at}: value ${JSON.stringify(p.value)} is not a declared read name`);
  if (p.role === 'checked' ? p.group !== 'citywide' : p.group !== undefined) fail(`${at}: group ${JSON.stringify(p.group)} is not allowed here`);
  if (p.role === 'mailto' ? !TOPICS.includes(p.topic as string) || p.value !== MAILTO_READ : p.role !== 'option' && p.topic !== undefined) fail(`${at}: a mailto has a listed topic and the read ${MAILTO_READ}; no other part has a topic`);
  // task-474 session 13 (RR-0586): an option of the contact form's select carries a listed topic and reads no value.
  if (p.role === 'option' && (!TOPICS.includes(p.topic as string) || p.value !== undefined)) fail(`${at}: an option has a listed topic and reads no value`);
  // task-474 session 18 (RR-0629 Q2): a fact draws a stored read beside its label, so it names one.
  if (p.role === 'fact' && p.value === undefined) fail(`${at}: a fact names its stored value`);
  // task-468 (FE-60): exactly one of plan (a plans section) or act (a prose section) on an action; neither anywhere else.
  const actionOk = kind === 'plans' ? PLAN_KEYS.includes(p.plan as string) && p.act === undefined : ACTS.includes(p.act as string) && p.plan === undefined;
  if (p.role === 'action' ? !actionOk : p.plan !== undefined || p.act !== undefined) fail(`${at}: an action carries a plan key of ${PLAN_KEYS.join(' | ')} in a plans section or an act of ${ACTS.join(' | ')} in a prose section, exactly one; no other part has a plan key or an act`);
  return p as StaticPart;
};

/** A content node that may name a server value (task-466: prose parts too; FE-37, one {value} slot). */
const valued = (p: StaticPart, component: string, props: Json): StaticNode =>
  node(component, { ...props, ...(p.value === undefined ? {} : { value: derived(p.value) }) }, [txt(p)]);

/** task-474 session 13 (RR-0586; help.html:322-334): the Help question rows and the contact form; true when the part was one of them. */
const FORM_ROLES = ['select', 'option', 'email', 'message', 'placeholder', 'send'];
type Contact = { rows: StaticNode | null; form: StaticNode | null; field: StaticNode | null };
const contactPart = (s: StaticSection, p: StaticPart, key: string, kids: StaticNode[], c: Contact): boolean => {
  if (p.role !== 'question') c.rows = null;
  if (p.role === 'question') {
    if (c.rows === null) { c.rows = node('Stack', { key: `${key}-rows`, testID: `static-${s.id}-rows`, className: L.rows }); kids.push(c.rows); }
    c.rows.children.push(textLink(p, key, L.row));
    return true;
  }
  if (p.role === 'hint' && (c.form === null || c.field?.component !== 'TextInput' || c.field.props.description !== undefined)) {
    if (c.form !== null) fail(`${s.id}: a form ends at its send`);
    kids.push(valued(p, 'Text', { key, className: L.hint }));
    return true;
  }
  if (!FORM_ROLES.includes(p.role) && p.role !== 'hint') { if (c.form !== null) fail(`${s.id}: a form ends at its send`); return false; }
  if (p.role === 'option') {
    if (c.field?.component !== 'NativeSelect') fail(`${s.id}: an option follows its select`);
    const f = c.field as StaticNode;
    f.children.push(txt(p));
    f.props.topics = [f.props.topics, p.topic].filter(Boolean).join(' ');
    return true;
  }
  if (p.role === 'placeholder' || p.role === 'hint') {
    if (c.field === null || c.field.component === 'NativeSelect' || c.field.props[p.role === 'hint' ? 'description' : 'placeholder'] !== undefined) fail(`${s.id}: a placeholder follows an email or a message`);
    (c.field as StaticNode).props[p.role === 'hint' ? 'description' : 'placeholder'] = txt(p);
    return true;
  }
  if (c.form === null) {
    if (p.role === 'send') fail(`${s.id}: a send closes a form`);
    c.form = node('Stack', { key: `${key}-form`, testID: 'static-contact-form', component: 'form', className: L.contactForm }); // session 15: no mail read
    kids.push(c.form);
  }
  const form = c.form as StaticNode;
  if (p.role === 'send') {
    form.children.push(node('Button', { key, testID: 'static-send', type: 'submit', disabled: true, size: 'lg', variant: 'filled', color: 'amber', className: L.send }, [txt(p)]));
    c.form = null; c.field = null;
    return true;
  }
  const at = { key, testID: `static-field-${p.role}`, size: 'lg', label: txt(p) };
  c.field = p.role === 'select' ? node('NativeSelect', { ...at, name: 'subject' })
    : p.role === 'email' ? node('TextInput', { ...at, type: 'email', autoComplete: 'email' })
      : node('Textarea', { ...at, name: 'body' });
  form.children.push(c.field);
  return true;
};

const proseNode = (s: StaticSection): StaticNode => {
  const kids: StaticNode[] = [];
  let list: StaticNode | null = null;
  let facts: StaticNode | null = null; // task-474 session 18: the one dl of consecutive fact rows
  const contact: Contact = { rows: null, form: null, field: null };
  // task-474 session 13: a section of question rows or a form keeps the v8 .section gap (12) and its h2 has no top margin.
  const block = s.parts.some((p) => p.role === 'question' || p.role === 'select');
  // task-474 session 14 step 1 (terms-privacy.html:265-266; FE-61 T8, the section id contents): the Contents label, then one ordered list whose
  // entries are the section headings; the list draws the number, so each entry carries its place and the heading's own "N. " is not drawn twice.
  if (s.id === 'contents') {
    const toc = node('List', { key: `${s.id}-list`, type: 'ordered', className: L.toc });
    s.parts.forEach((p, i) => {
      const key = `${s.id}-${i}`;
      if (p.role === 'heading' && i === 0) kids.push(textNode(p, { key, component: 'h2', className: L.secH }));
      else if (p.role === 'link') {
        const a = textLink(p, key, L.tocLink);
        toc.children.push(node('ListItem', { key: `${key}-li` }, [a]));
        a.props.place = toc.children.length; // task-474 session 27 (RR-0647; FE-05): pushed first, so the place is the count, no maths
      }
      else fail(`${s.id}: Contents is its label, then links`);
    });
    kids.push(toc);
    return node('Stack', { key: s.id, testID: `static-${s.id}`, id: s.id, component: 'section', className: L.block }, kids);
  }
  // task-474 session 19 step 1: a focus section (the mark, or a FOCUS_SECTIONS id); its head is the title and the paragraphs right after it.
  const focus = FOCUS_SECTIONS.includes(s.id) || s.parts.some((q) => q.role === 'mark');
  // session 27 (RR-0647; FE-05): the last part before i that is not a paragraph is the title (read back, no index maths).
  const headLine = (i: number): boolean => s.parts.slice(0, i).findLast((q) => q.role !== 'paragraph')?.role === 'title';
  s.parts.forEach((p, i) => {
    const key = `${s.id}-${i}`;
    if (contactPart(s, p, key, kids, contact)) { list = null; facts = null; return; }
    // task-474 session 18 (dated 2026-11-30; RR-0629 Q2; checkout-return.html:265): a fact is one ruled row, the label from content and the stored read.
    if (p.role === 'fact') {
      list = null;
      if (facts === null) { facts = node('Stack', { key: `${key}-dl`, testID: 'static-facts', component: 'dl', className: L.rows }); kids.push(facts); }
      facts.children.push(node('Group', { key, testID: `static-fact-${p.value}`, component: 'div', className: L.fact }, [
        node('Text', { key: `${key}-l`, component: 'dt', className: L.factLabel }, [txt(p)]),
        node('Text', { key: `${key}-v`, component: 'dd', className: L.factValue }, [derived(p.value as string)]),
      ]));
      return;
    }
    facts = null;
    if (p.role === 'item') {
      if (list === null) { list = node('List', { key: `${key}-list`, className: L.list }); kids.push(list); }
      list.children.push(valued(p, 'ListItem', { key, className: L.item }));
      return;
    }
    list = null;
    if (p.role === 'title') kids.push(valued(p, 'Title', { key, testID: 'static-title', className: L.title }));
    else if (p.role === 'heading') kids.push(valued(p, 'Text', { key, component: 'h2', className: block ? L.blockHeading : LABEL_SECTIONS.includes(s.id) ? L.secH : L.heading })); // session 19 step 2: + the section label
    // task-474 session 17 step 0 (dated 2026-11-30; plans.html:68 .head, :264): the paragraph right after the title of a LEAD_SECTIONS section is
    // the lead, 8 under the title (prior: 16, the section gap). Only the sections whose frame is checked; the held error pages and terms keep 16.
    // session 19 step 1 (checkout-return.html:68 .head, :79 .small, :266/:279): in a focus section the paragraphs right after the title are the head
    // (each 8 under the one before) and a paragraph that closes the section is the small line (13/18 t3), 32 below.
    else if (p.role === 'paragraph') kids.push(valued(p, 'Text', { key, className: focus ? (s.parts.slice(i).length === 1 ? L.small : headLine(i) ? L.focusLead : L.paragraph) : LEAD_SECTIONS.includes(s.id) && s.parts.slice(0, i).at(-1)?.role === 'title' ? L.lead : L.paragraph })); // session 27 (RR-0647): the last part; the part before, by slice
    // task-474 session 16 (dated 2026-11-30; plans.html:269): the links under the plans boxes (the section id more) are the 13/18 .small links.
    // session 17 step 2b: a link of a focus section is centred (L.focusLink; prior the left L.proseLink).
    else if (p.role === 'link') kids.push(textLink(p, key, s.id === 'more' ? L.smallLink : DANGER_HREFS.includes(p.href as string) ? L.dangerLink : FOCUS_SECTIONS.includes(s.id) ? L.focusLink : L.proseLink)); // task-474 walk fix step 1: a text link (v8 .link), not a pill
    else if (p.role === 'mark') kids.push(node('Text', { key, testID: 'static-mark', decorative: true, className: L.mark }, [txt(p)]));
    else if (p.role === 'action') {
      // task-468 (FE-60): a form whose one submit button posts no field; bound by name to the mount's server action at render.
      const quiet = p.act === 'sign_out';
      const cls = quiet ? L.signOut : p.act === 'delete_account' ? L.actDanger : p.act === 'keep_account' ? L.planBtnP : L.billingRow; // task-474 (N5); session 16: Keep stays the plan button's amber primary (v8 .btn.p)
      kids.push(node('Stack', { key, testID: `static-act-${p.act}`, component: 'form', submit: { action: ACT_ACTIONS[p.act as string] }, className: s.parts.slice(0, i).at(-1)?.act === 'keep_account' ? L.actAfterKeep : L.actForm }, [
        node('Button', { key: `${key}-b`, testID: `static-act-${p.act}-button`, type: 'submit', size: 'lg', variant: quiet ? 'subtle' : p.act === 'keep_account' ? 'filled' : 'default', color: quiet ? 'gray' : p.act === 'keep_account' ? 'amber' : 'dark', className: cls },
          BILLING_ROW_ACTS.includes(p.act as string) ? [txt(p), icon('chevron', `${key}-chev`, L.billingChevron)] : [txt(p)]), // task-523 (C4): the billing rows carry the chevron
      ]));
    // task-474 session 18 (dated 2026-11-30; RR-0629 Q2 "build now" (2026-11-30, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md); Small Pages v8 checkout-return.html frame 3 Cancelled :293 .btn.p, :126-127): a primary is the full-width amber button link (the plan button's classes).
    } else if (p.role === 'primary') kids.push(linkNode(p, key, 'filled', 'amber', L.planBtnP));
    else if (p.role === 'mailto') kids.push(node('Button', { key, testID: `static-mailto-${p.topic}`, topic: p.topic, mailto: derived(MAILTO_READ), size: 'lg', variant: 'light', color: 'amber', className: L.mailto }, [txt(p)]));
    else kids.push(node('Button', { key, testID: 'static-retry', size: 'lg', variant: 'filled', color: 'amber', className: L.retry, onClick: { action: 'retry' } }, [txt(p)]));
  });
  if (contact.form !== null) fail(`${s.id}: a form ends at its send`);
  // task-474 (FE-61 dated note; terms-privacy.html:265-267): a prose section carries its id, the anchor a Contents entry and Back to contents name.
  return node('Stack', { key: s.id, testID: `static-${s.id}`, id: s.id, component: 'section', className: block || LABEL_SECTIONS.includes(s.id) ? L.block : s.id === 'more' ? L.planMore : focus ? L.focusSection : L.prose }, kids);
};

// MF-91 (SRCH.FOOTER, task-332): the footer tree is the one shared builder (footerNode.ts), moved from here unchanged; this table is the static pages' layout.
// task-466: read from the one table (task-474, FE-61: there is no second table).
const staticFooter = (): FooterLayout => ({ footer: L.footer, links: L.links, link: L.link, legal: L.legal, line: L.legal, copyright: L.legal });
const footerOf = (s: StaticSection): StaticNode => footerNode(s, staticFooter(), 'static');

/** task-474 walk fix step 3C (RR-0599 item 7; landing-v11/src.html:331-336, :539-545): the landing footer: the one shared footer section drawn by
 * footerNode (unedited; T3 one footer, one wording), laid out as the artifact: the top row (the bar's wordmark left; the bar's link to the plans
 * section, then the footer links, right), then the legal line and the copyright. No footer text or part is added. */
const landingFooter = (s: StaticSection, bar: StaticSection | undefined, plansId: string | undefined): StaticNode => {
  const f = footerNode(s, { footer: L.lfFooter, links: L.lfLinks, link: L.lfLink, legal: L.lfLegal, line: L.lfLegal, copyright: L.lfCopy }, 'static') as StaticNode;
  const links = (f.children.find((c) => isObj(c) && (c as StaticNode).component === 'Group') as StaticNode | undefined) ?? fail('the footer has no links');
  const parts = bar?.parts ?? [];
  const mark = parts.find((p) => p.role === 'wordmark');
  const toPlans = parts.find((p) => p.role === 'nav' && plansId !== undefined && typeof p.href === 'string' && p.href.endsWith(`#${plansId}`));
  if (toPlans !== undefined) links.children.unshift(node('Button', { key: `${s.id}-plans`, testID: `static-link-${toPlans.href}`, href: toPlans.href, size: 'lg', variant: 'subtle', color: 'gray', className: L.lfLink }, [txt(toPlans)]));
  const left: StaticNode[] = [];
  if (mark !== undefined) { const w = textLink(mark, `${s.id}-mark`, L.wordmark); w.props.brand = true; left.push(w); }
  const top = node('Group', { key: `${s.id}-top`, testID: 'landing-footer-top', className: L.lfTop }, [...left, links]);
  return { ...f, children: [top, ...f.children.filter((c) => c !== links)] };
};

// ---- MF-76: the landing kinds ------------------------------------------------------------------------------------------------------------------

/** The hero: the nav (wordmark and links), the copy (tagline, the h1 with its accent, the sub line, the main link, the trial terms, the short legal
 * line) and the media (the scene slot, the processing demo, the sample region and its caption), each in table order. */
const heroNode = (s: StaticSection): StaticNode => {
  const copy: StaticNode[] = [];
  const media: StaticNode[] = [];
  // task-474 walk fix step 2b: the frame bar's parts, the stage (scene and demo) and the scrolling demo area; the caption goes under the card.
  const barL: StaticNode[] = [];
  const barR: StaticNode[] = [];
  const stage: StaticNode[] = [];
  const dm: StaticNode[] = [];
  let caption: StaticNode | null = null;
  let title: StaticNode | null = null;
  let terms: StaticNode | null = null;
  let sample: StaticNode | null = null;
  let run: StaticNode | null = null;
  // task-474 walk fix step 2a (src.html:128-129 .act): the main button and the trial facts share one inline grid.
  let act: StaticNode | null = null;
  const actOf = (): StaticNode => { if (act === null) { act = node('Stack', { key: `${s.id}-act`, testID: 'landing-act', className: L.act }); copy.push(act); } return act; };
  s.parts.forEach((p, i) => {
    const key = `${s.id}-${i}`;
    if (p.role !== 'term') terms = null;
    if (p.role !== 'sub' && p.role !== 'emphasis') run = null;
    if (p.role !== 'caption' && p.role !== 'sample') sample = null;
    if (p.role === 'wordmark' || p.role === 'nav' || (p.role === 'cta' && title === null)) return; // task-474 walk fix step 1: drawn by the bar (barNode)
    else if (p.role === 'tagline') copy.push(node('Text', { key, className: L.tagline }, [icon('house', `${key}-i`, L.taglineIcon), txt(p)]));
    else if (p.role === 'title') { title = node('Title', { key, testID: 'static-title', className: L.h1 }, [txt(p)]); copy.push(title); }
    else if (p.role === 'accent') {
      if (title === null) fail(`${s.id}: an accent follows the title`);
      (title as StaticNode).children.push(node('Text', { key, component: 'span', className: L.accent }, [txt(p)]));
    } else if (p.role === 'sub' || p.role === 'emphasis') {
      // task-474 (FE-62 N3): the sub line is one paragraph of spans; its first span draws MaxBLD as the two-tone wordmark.
      if (run === null) { run = node('Text', { key: `${key}-run`, testID: 'landing-sub', className: L.sub }); copy.push(run); }
      (run as StaticNode).children.push(runSpan(p, key, (run as StaticNode).children.length === 0));
    } else if (p.role === 'cta') actOf().children.push(node('Button', { key, testID: `static-link-${p.href}`, href: p.href, size: 'lg', variant: 'filled', color: 'amber', className: L.cta }, [txt(p), icon('arrow', `${key}-i`, L.ctaIcon)]));
    else if (p.role === 'term') {
      if (terms === null) { terms = node('List', { key: `${key}-terms`, testID: 'landing-terms', className: L.terms }); actOf().children.push(terms); }
      (terms as StaticNode).children.push(node('ListItem', { key, className: L.term }, [textNode(p, { key: `${key}-t`, component: 'span' })]));
    } else if (p.role === 'legal') copy.push(textNode(p, { key, testID: 'static-legal', className: L.fine }));
    else if (p.role === 'frame') barL.push(node('Group', { key, className: L.frameLabel }, [icon('house', `${key}-i`, L.frameIcon), textNode(p, { key: `${key}-t`, component: 'span', narrowTail: true })]));
    else if (p.role === 'status') barR.push(textNode(p, { key, component: 'span', testID: 'landing-status', className: L.frameStatus })); // step D (b): the sample engine writes its status here
    else if (p.role === 'skip') barR.push(node('Text', { key, testID: `static-link-${p.href}`, href: p.href, className: L.skip }, [icon('skip', `${key}-i`, L.skipIcon), txt(p)]));
    else if (p.role === 'scene') stage.push(node('Picture', { key, testID: 'landing-scene', image: derived('scene') }));
    // task-474 step D (a) (RR-0601): the demo is the artifact animation in the frame area (its own stage and the checklist box below it), before the
    // sample; prior: the shared loading view inside the stage (the still lines).
    else if (p.role === 'demo') dm.push(node('LandingSampleAnimation', { key, view: derived('demo') }));
    else if (p.role === 'sample') {
      if (dm.some((m) => m.props.id === 'sample')) fail(`${s.id}: a hero has one sample region`); // task-474: one frame, one arrival (R-D3)
      sample = node('Stack', { key, id: 'sample', testID: 'landing-sample', component: 'section', tabIndex: 0, label: txt(p), className: L.sample }, [node('ReportPage', { key: `${key}-page`, view: derived('sample') })]);
      dm.push(sample);
    } else {
      if (sample === null) fail(`${s.id}: a caption follows the sample`);
      caption = textNode(p, { key, testID: 'landing-caption', className: L.caption });
    }
  });
  if (title === null) fail(`${s.id}: a hero has a title`);
  if (dm.length) {
    // task-474 walk fix step 2b: no empty stage when the server sends neither scene nor demo (degraded).
    const area = node('Stack', { key: `${s.id}-dm`, testID: 'landing-dm', className: L.dm }, [...(stage.length ? [node('Stack', { key: `${s.id}-stage`, testID: 'landing-stage', className: L.stage }, stage)] : []), ...dm]);
    const bar = barL.length || barR.length ? [node('Group', { key: `${s.id}-fbar`, testID: 'landing-frame-bar', className: L.frameBar }, [...barL, node('Group', { key: `${s.id}-fbar-r`, className: L.frameRight }, barR)]), node('Stack', { key: `${s.id}-prog`, testID: 'landing-prog', className: L.prog }, [node('Stack', { key: `${s.id}-prog-i`, className: L.progFill })])] : [];
    media.push(node('Stack', { key: `${s.id}-frame`, className: L.frame }, [...bar, area]));
  }
  if (caption !== null) media.push(caption);
  return node('Stack', { key: s.id, testID: `static-${s.id}`, id: s.id, component: 'header', className: L.hero }, [
    node('Group', { key: `${s.id}-grid`, className: L.heroGrid }, [
      node('Stack', { key: `${s.id}-copy`, className: L.heroCopy }, copy),
      node('Stack', { key: `${s.id}-media`, className: L.media }, media),
    ]),
  ]);
};

/** task-474 walk fix step 1 (RR-0583): the one header bar of every page, from the page's first hero: the wordmark (a text link, two-tone) left; the nav
 * links (text links) and, on the landing, the small Start free trial button before the title, right. Full width, outside the content column. */
const barNode = (s: StaticSection): StaticNode => {
  const left: StaticNode[] = [];
  const right: StaticNode[] = [];
  let titled = false;
  s.parts.forEach((p, i) => {
    const key = `${s.id}-${i}`;
    if (p.role === 'title') titled = true;
    if (p.role === 'wordmark') { const w = textLink(p, key, L.wordmark); w.props.brand = true; left.push(w); }
    else if (p.role === 'nav') right.push(textLink(p, key, typeof p.href === 'string' && p.href.includes('#') ? `${L.navLink} ${L.navHide}` : L.navLink));
    else if (p.role === 'cta' && !titled) right.push(linkNode(p, key, 'filled', 'amber', L.navCta));
  });
  return node('Group', { key: `${s.id}-bar`, testID: 'static-bar', component: 'header', className: L.bar }, [
    node('Group', { key: `${s.id}-bar-c`, component: 'nav', className: `${L.container} ${L.barInner}` }, [...left, node('Group', { key: `${s.id}-links`, className: L.navLinks }, right)]),
  ]);
};

/** The head of a section (an h2 and a lede or intro); any other part before the body throws. */
const headNode = (p: StaticPart, key: string): StaticNode =>
  (p.role === 'heading' ? textNode(p, { key, component: 'h2', className: L.h2 }) : textNode(p, { key, className: L.lede }));

/** figures: the heading, then one list of figures; the citywide group is the report loading state's lines, one ref per key. */
const figuresNode = (s: StaticSection): StaticNode => {
  const head: StaticNode[] = [];
  const list = node('List', { key: `${s.id}-list`, testID: 'landing-figures', className: L.figureList });
  s.parts.forEach((p, i) => {
    const key = `${s.id}-${i}`;
    // task-474: the heading is the sheet's first cell; a figure is drawn in two levels (value large, the rest of its template small).
    if (p.role === 'heading') { if (list.children.length) fail(`${s.id}: the heading comes first`); list.children.push(node('ListItem', { key: `${key}-head`, className: L.figureHead }, [textNode(p, { key, component: 'h2', className: L.figureH2 })])); }
    else if (p.role === 'figure') list.children.push(node('ListItem', { key, className: L.figure }, [textNode(p, { key: `${key}-t`, component: 'span', levels: true })]));
    // task-474 walk fix step 2c: a citywide figure is the server's value over the server's label (the template split at its slot on the server).
    else for (const k of CITYWIDE_KEYS) list.children.push(node('ListItem', { key: `${key}-${k}`, testID: `landing-checked-${k}`, className: L.figureSmall }, [
      node('Text', { key: `${key}-${k}-v`, component: 'span', className: L.figureSmallValue }, [derived(`checked.${p.group}.${k}`)]),
      node('Text', { key: `${key}-${k}-l`, component: 'span', className: L.figureLabel }, [derived(`checked.${p.group}.${k}.label`)]),
    ]));
  });
  return node('Stack', { key: s.id, testID: `static-${s.id}`, id: s.id, component: 'section', className: L.band }, [...head, list]);
};

/** items: the heading and lede, then items; an item starts at a label, or at a title not right after a label. */
const itemsNode = (s: StaticSection): StaticNode => {
  const head: StaticNode[] = [];
  // task-474: a section with a lede is the split layout (one card of rows); one without is the numbered steps.
  const split = s.parts.some((p) => p.role === 'lede');
  const list = node('List', { key: `${s.id}-list`, testID: `landing-${s.id}-items`, className: split ? L.usesList : L.steps });
  // task-474 walk fix step 2d: a step's picture sits in its framed panel (.vis); the option rows take the summary panel (.vis.sum).
  const vis = (child: StaticNode, sum: boolean): StaticNode => node('Stack', { key: `${String(child.props.key)}-vis`, testID: 'landing-vis', className: sum ? L.visSum : L.vis }, [child]);
  let item: StaticNode | null = null;
  let card: StaticNode | null = null; // task-474 walk fix step 3A: the alert card the bigger and nearby parts join
  let prev = '';
  const opens = ['label', 'visual', 'alert'];
  s.parts.forEach((p, i) => {
    const key = `${s.id}-${i}`;
    if (p.role === 'heading' || p.role === 'lede') {
      if (item !== null) fail(`${s.id}: the heading and lede come before the items`);
      // task-474 walk fix step 3A (src.html:276 #how .h2 max-width none): the steps heading on one line.
      head.push(p.role === 'heading' && !split ? textNode(p, { key, component: 'h2', className: L.stepsH2 }) : headNode(p, key));
    } else {
      if (p.role !== 'bigger' && p.role !== 'nearby') card = null;
      if (opens.includes(p.role) || (p.role === 'title' && !opens.includes(prev) && prev !== 'bigger' && prev !== 'nearby')) {
        item = node('Stack', { key: `${key}-item`, className: split ? L.usesItem : L.stepBox });
        list.children.push(node('ListItem', { key: `${key}-li`, ...(split ? {} : { className: L.step }) }, [item]));
      }
      if (item === null) fail(`${s.id}: a ${p.role} outside an item`);
      const box = item as StaticNode;
      if (p.role === 'label') box.children.push(textNode(p, { key, className: split ? L.usesLabel : L.itemLabel }));
      else if (p.role === 'title') box.children.push(textNode(p, { key, component: 'h3', className: split ? L.usesTitle : L.stepTitle, ...(split ? {} : { tm: true }) }));
      else if (p.role === 'visual') box.children.push(p.value === undefined
        // FE-62 N4: the option rows of the sample report, drawn at render from the server's options view (the server sends the first three, RR-0571).
        ? vis(node('Stack', { key, testID: 'landing-options', options: derived('options'), className: L.options }), true)
        // FE-62 N4: the search pill showing the server value (the sample's own address), with its caret.
        : vis(node('Group', { key, testID: 'landing-pill', className: L.pill }, [icon('search', `${key}-i`, L.pillIcon), node('Text', { key: `${key}-t`, component: 'span', className: L.pillText }, [derived(p.value)]), node('Text', { key: `${key}-c`, component: 'span', decorative: true, className: L.pillCaret })]), false));
      else if (p.role === 'text') box.children.push(textNode(p, { key, className: split ? L.usesText : L.stepText }));
      else if (p.role === 'alert') {
        // task-474 walk fix step 3A (src.html:507-509 .acard): the top line (the bell and the sample address, the New tag), then the option row the
        // server sends (its first sized option); the bigger line and the nearby pill join it.
        card = node('Stack', { key, testID: 'landing-alert', className: L.acard }, [
          node('Group', { key: `${key}-top`, className: L.acardTop }, [
            node('Group', { key: `${key}-a`, className: L.acardAddr }, [icon('bell', `${key}-i`, L.acardIcon), node('Text', { key: `${key}-t`, component: 'span', className: L.acardAddrText }, [derived(p.value as string)])]),
            node('Text', { key: `${key}-n`, component: 'span', className: L.acardNew }, [txt(p)]),
          ]),
          node('Stack', { key: `${key}-row`, testID: 'landing-alert-row', options: derived('alert'), className: L.acardRow }),
        ]);
        box.children.push(vis(card, false));
      } else if (p.role === 'bigger') {
        // RR-0601: the sample figure as the artifact draws it (src.html:508 .acard .m: the line, the figure and its unit in bold), in the row text.
        if (card === null) fail(`${s.id}: a bigger line outside an alert card`);
        ((card as StaticNode).children[1] as StaticNode).children.push(textNode(p, { key, className: L.acardBigger, bold: true }));
      } else if (p.role === 'nearby') {
        if (card === null) fail(`${s.id}: a nearby pill outside an alert card`);
        (card as StaticNode).children.push(textNode(p, { key, component: 'span', className: L.acardNearby })); // RR-0602: + the sample's nearby address ({value})
      } else box.children.push(node('Picture', { key, testID: 'landing-picture', image: derived('picture') }));
    }
    prev = p.role;
  });
  if (split) return node('Group', { key: s.id, testID: `static-${s.id}`, id: s.id, component: 'section', className: L.split }, [node('Stack', { key: `${s.id}-head`, className: L.splitHead }, head), list]);
  return node('Stack', { key: s.id, testID: `static-${s.id}`, id: s.id, component: 'section', className: L.stepsSection }, [...head, list]);
};

/** plans: the heading and intro, then boxes (a box starts at its name), then the foot. A price is followed by its per and tax parts (drip
 * pricing, Competition Act s.74.01(1.1)): a price without them, or a per or tax without a price, throws. */
const plansNode = (s: StaticSection, landing = false): StaticNode => {
  if (landing) return landingPlans(s);
  const head: StaticNode[] = [];
  const boxes = node('Group', { key: `${s.id}-boxes`, testID: 'landing-plans', className: L.boxes });
  const foot: StaticNode[] = [];
  let box: StaticNode | null = null;
  let offer: StaticNode | null = null;
  let line: StaticNode | null = null;
  let ticks: StaticNode | null = null;
  let amber = false; // task-474 session 16 (dated 2026-11-30; RR-0533, RR-0622/RR-0623): one amber action per screen, the first box action
  let before = '';
  const order = (role: string): void => {
    if (before === 'price' && role !== 'per') fail(`${s.id}: a price is followed by its per and tax parts`);
    if (before === 'per' && role !== 'tax') fail(`${s.id}: a per sits between its price and its tax`);
    if (role === 'per' && before !== 'price') fail(`${s.id}: a per sits between its price and its tax`);
    if (role === 'tax' && before !== 'per') fail(`${s.id}: a tax follows its price and per`);
    before = role;
  };
  s.parts.forEach((p, i) => {
    const key = `${s.id}-${i}`;
    order(p.role);
    if (p.role !== 'intro' && p.role !== 'emphasis') offer = null;
    if (p.role === 'heading' || p.role === 'intro' || p.role === 'emphasis') {
      if (box !== null) fail(`${s.id}: the heading and intro come before the boxes`);
      if (p.role === 'heading') head.push(headNode(p, key));
      else {
        // task-474 (FE-62 N3): the offer line is one paragraph of spans (src.html:518).
        if (offer === null) { offer = node('Text', { key: `${key}-run`, testID: 'landing-offer', className: L.offer }); head.push(offer); }
        (offer as StaticNode).children.push(runSpan(p, key, false));
      }
      return;
    }
    if (p.role === 'foot') { foot.push(textNode(p, { key, className: L.small })); return; }
    if (foot.length) fail(`${s.id}: the foot comes last`);
    if (p.role === 'name') { box = node('Stack', { key: `${key}-box`, testID: `landing-plan-${key}`, className: L.box }); boxes.children.push(box); line = null; ticks = null; }
    if (box === null) fail(`${s.id}: a ${p.role} outside a box`);
    const b = box as StaticNode;
    if (p.role !== 'tick') ticks = null;
    // task-474 session 16 (dated 2026-11-30; RR-0533, RR-0622/RR-0623): the price and its per are one line (the per a span after the price); a note directly under the name is that line (as landingPlans).
    if (p.role === 'name') b.children.push(textNode(p, { key, component: 'h3', className: L.planName }));
    else if (p.role === 'price') { line = node('Text', { key: `${key}-line`, testID: 'landing-price', className: L.planLine }, [textNode(p, { key, component: 'span', className: L.planFig })]); b.children.push(line); }
    else if (p.role === 'per') (line as StaticNode).children.push(textNode(p, { key, component: 'span', className: L.planPer }));
    else if (p.role === 'tax') b.children.push(textNode(p, { key, testID: 'landing-tax', className: L.small }));
    else if (p.role === 'tick') {
      if (ticks === null) { ticks = node('Stack', { key: `${key}-ticks`, className: L.planTicks }); b.children.push(ticks); }
      ticks.children.push(node('Group', { key: `${key}-g`, testID: 'static-tick', className: L.planTick }, [icon('tick', `${key}-i`, L.planTickIcon), textNode(p, { key, className: L.planTickText })]));
    } else if (p.role === 'note') b.children.push(textNode(p, { key, className: b.children.length === 1 ? L.planLine : L.small }));
    else if (p.role === 'action') {
      // task-466 (D-1 a): a form whose one submit button carries the closed plan key; bound to the mount's choosePlan at render.
      const primary = !amber; amber = true;
      b.children.push(node('Stack', { key, testID: `static-action-${p.plan}`, component: 'form', submit: { action: 'choosePlan' }, className: L.actForm }, [
        node('Button', { key: `${key}-b`, testID: `static-choose-${p.plan}`, type: 'submit', name: 'plan', option: p.plan, size: 'lg', variant: primary ? 'filled' : 'default', color: primary ? 'amber' : 'gray', className: primary ? L.planBtnP : L.planBtnS }, [txt(p)]),
      ]));
    } else { const primary = !amber; amber = true; b.children.push(linkNode(p, key, primary ? 'filled' : 'default', primary ? 'amber' : 'gray', primary ? L.planBtnP : L.planBtnS)); }
  });
  order('');
  return node('Stack', { key: s.id, testID: `static-${s.id}`, id: s.id, component: 'section', className: L.section }, [...head, boxes, ...(foot.length ? [node('Stack', { key: `${s.id}-foot`, className: L.planFoot }, foot)] : [])]);
};

/** task-474 walk fix step 3B (landing-v11/src.html:311-329): the landing's plans, the same parts and the same order rules (plansNode's checks run
 * first on the same section), drawn as the artifact: in each card the name, then the price block (the price with its per on one line and the tax
 * under, or a headline note straight after the name, at the figure size when it carries a server value and the quote size when not, with a note
 * straight after it as its small line), the ticks over a hairline (the value and its unit word in ink 600), the other notes, and the card's
 * button last at the bottom; the first card (the trial, .plan-card.trial) ringed amber with the amber button. */
const landingPlans = (s: StaticSection): StaticNode => {
  plansNode(s); // the shared checks (order, foot last, a part outside a box) throw here first
  const head: StaticNode[] = [];
  const boxes = node('Group', { key: `${s.id}-boxes`, testID: 'landing-plans', className: L.lpBoxes });
  const foot: StaticNode[] = [];
  let offer: StaticNode | null = null;
  let box: StaticNode | null = null;
  let buttons: StaticNode[] = [];
  let price: StaticNode | null = null;
  let ticks: StaticNode | null = null;
  let prev = '';
  const close = (): void => { if (box !== null) box.children.push(...buttons); buttons = []; };
  s.parts.forEach((p, i) => {
    const key = `${s.id}-${i}`;
    if (p.role === 'heading') head.push(textNode(p, { key, component: 'h2', className: L.lpH2 }));
    else if (p.role === 'intro' || p.role === 'emphasis') {
      if (offer === null) { offer = node('Text', { key: `${key}-run`, testID: 'landing-offer', className: L.lpOffer }); head.push(offer); }
      (offer as StaticNode).children.push(runSpan(p, key, false));
    } else if (p.role === 'foot') { close(); foot.push(textNode(p, { key, className: L.lpFoot })); }
    else if (p.role === 'name') {
      close();
      const first = boxes.children.length === 0;
      box = node('Stack', { key: `${key}-box`, testID: `landing-plan-${key}`, className: first ? `${L.lpBox} ${L.lpTrial}` : L.lpBox });
      boxes.children.push(box);
      box.children.push(textNode(p, { key, component: 'h3', className: L.lpH3 }));
      price = null; ticks = null;
    } else {
      const b = box as StaticNode;
      const first = boxes.children[0] === b;
      if (p.role === 'price') {
        price = node('Stack', { key: `${key}-price`, className: L.lpPrice }, [node('Text', { key: `${key}-b`, className: L.lpFigure }, [textNode(p, { key, testID: 'landing-price', component: 'span' })])]);
        b.children.push(price);
      } else if (p.role === 'per') ((price as StaticNode).children[0] as StaticNode).children.push(textNode(p, { key, component: 'small', className: L.lpPer }));
      else if (p.role === 'tax') (price as StaticNode).children.push(textNode(p, { key, testID: 'landing-tax', className: L.lpTax }));
      else if (p.role === 'note' && prev === 'name') {
        price = node('Stack', { key: `${key}-price`, className: L.lpPrice }, [textNode(p, { key, className: p.value === undefined ? L.lpQuote : L.lpFigure })]);
        b.children.push(price);
      } else if (p.role === 'note' && prev === 'note' && price !== null && price.children.length === 1 && ticks === null) price.children.push(textNode(p, { key, className: L.lpTax }));
      else if (p.role === 'note') b.children.push(textNode(p, { key, className: L.lpThen }));
      else if (p.role === 'tick') {
        if (ticks === null) { ticks = node('Stack', { key: `${key}-ticks`, className: L.lpTicks }); b.children.push(ticks); }
        ticks.children.push(node('Group', { key: `${key}-g`, className: L.lpTick }, [icon('tick', `${key}-i`, L.lpTickIcon), textNode(p, { key, className: L.lpTickText, boldUnit: true })]));
      } else if (p.role === 'action') buttons.push(node('Stack', { key, testID: `static-action-${p.plan}`, component: 'form', submit: { action: 'choosePlan' }, className: L.form }, [
        node('Button', { key: `${key}-b`, testID: `static-choose-${p.plan}`, type: 'submit', name: 'plan', option: p.plan, size: 'lg', variant: 'filled', color: 'amber', className: first ? L.lpBtnP : L.lpBtnS }, [txt(p)]),
      ]));
      else buttons.push(first
        ? node('Button', { key, testID: `static-link-${p.href}`, href: p.href, size: 'lg', variant: 'filled', color: 'amber', className: L.lpBtnP }, [txt(p), icon('arrow', `${key}-i`, L.lpBtnIcon)])
        : linkNode(p, key, 'default', 'gray', L.lpBtnS));
    }
    prev = p.role;
  });
  close();
  return node('Stack', { key: s.id, testID: `static-${s.id}`, id: s.id, component: 'section', className: L.lpSection }, [...head, boxes, ...foot]);
};

const KIND_NODES: Record<string, (s: StaticSection) => StaticNode> = { prose: proseNode, footer: footerOf, hero: heroNode, figures: figuresNode, items: itemsNode, plans: plansNode };

/** The props tree of one page. Sections in table order; every shown text a content ref or a server value ref. */
export function staticWebTree(page: StaticPage): StaticNode {
  // task-474 (FE-61): a page is exactly { sections }; the retired key look, of any value, throws here.
  if (!isObj(page) || !Array.isArray(page.sections) || page.sections.length === 0 || Object.keys(page).some((k) => k !== 'sections')) fail('a page is { sections: [...] } with at least one section');
  const sections = page.sections.map((s, i): StaticSection => {
    const at = `section ${i}`;
    if (!isObj(s)) return fail(`${at}: not an object`);
    for (const k of Object.keys(s)) if (!SECTION_KEYS.includes(k)) fail(`${at}: unknown key "${k}"`);
    if (typeof s.kind !== 'string' || !Object.hasOwn(STATIC_KINDS, s.kind)) fail(`${at}: unknown section kind ${JSON.stringify(s.kind)}`);
    if (typeof s.id !== 'string' || s.id === '') fail(`${at}: no id`);
    if (!Array.isArray(s.parts) || s.parts.length === 0) fail(`${at}: no parts`);
    return { kind: s.kind, id: s.id, parts: (s.parts as unknown[]).map((p, j) => checkPart(p, s.kind as string, `${at} part ${j}`)) };
  });
  // SEARCHFIX.3 (task-451): the landing is a page with a titled hero. task-474 walk fix step 1 (RR-0583; dated 2026-11-30): the page is the bar (from the
  // first hero), the content column in the one container, and the footer band, the bar and the band full width; the column width is read from the
  // content as v8 does (`:has(.plans)`, `.wide`, `.focus`): the landing or a plans section the whole container, a Contents link (an in-page #) 768,
  // the mark 480, else 608. A hero of only the wordmark and nav links is the bar alone (SEARCHFIX.3 H Q2, H Q4: the plain page's header).
  const titled = (s: StaticSection): boolean => s.kind === 'hero' && s.parts.some((p) => p.role === 'title');
  const landing = sections.some(titled);
  const head = sections.find((s) => s.kind === 'hero');
  if (head !== undefined && !titled(head) && !head.parts.every((p) => p.role === 'wordmark' || p.role === 'nav')) fail(`${head.id}: a hero has a title`);
  const foot = sections.find((s) => s.kind === 'footer');
  const body = sections.filter((s) => s.kind !== 'footer' && (s.kind !== 'hero' || titled(s)));
  const parts = body.flatMap((s) => s.parts);
  // task-474 session 18 (dated 2026-11-30; RR-0629 Q2; checkout-return.html:125 "primary (amber, once per app screen)"): a plain page carries at most one
  // amber action among its primary and Keep my account parts (the plans boxes keep their own first-box rule, plansNode).
  if (parts.filter((p) => p.role === 'primary' || (p.role === 'action' && p.act === 'keep_account')).length > 1) fail('one amber action per screen');
  const width = landing ? L.landing : body.some((s) => s.kind === 'plans') ? L.wide
    : parts.some((p) => p.role === 'link' && typeof p.href === 'string' && p.href.includes('#')) ? L.read
      : parts.some((p) => p.role === 'mark') || body.some((s) => FOCUS_SECTIONS.includes(s.id)) ? L.focus : L.column; // session 17 step 2b: + FOCUS_SECTIONS
  return node('Stack', { key: 'page', testID: 'static-page', component: 'main', className: L.screen }, [
    ...(head === undefined ? [] : [barNode(head)]),
    node('Stack', { key: 'container', className: L.container }, [
      node('Stack', { key: 'column', testID: 'static-column', className: width }, body.map((s) => (s.kind === 'plans' ? plansNode(s, landing) : (KIND_NODES[s.kind] as (x: StaticSection) => StaticNode)(s)))),
    ]),
    ...(foot === undefined ? [] : [node('Stack', { key: 'footer-band', className: landing ? L.footBandLanding : L.footBand }, [
      node('Stack', { key: 'footer-c', className: L.container }, [landing ? landingFooter(foot, head, body.find((s) => s.kind === 'plans')?.id) : footerOf(foot)]),
    ])]),
  ]);
}

// ---- render half -------------------------------------------------------------------------------------------------------------------------------

/** task-466: choosePlan is the plans page's server action (the form posts the closed plan key as FormData). */
/** task-468: signOut, managePlan, paymentMethods and invoices are the web Account page's server actions (the act forms post no field). */
export type StaticActions = {
  retry: () => void;
  choosePlan: (form: FormData) => void | Promise<void>;
  signOut: () => void | Promise<void>;
  managePlan: () => void | Promise<void>;
  paymentMethods: () => void | Promise<void>;
  invoices: () => void | Promise<void>;
  /** task-474: the web delete page's Delete and the pending-deletion Account page's Keep (the act forms post no field). */
  deleteAccount: () => void | Promise<void>;
  keepAccount: () => void | Promise<void>;
};
/** MF-76: the server's values (each a server-formatted string, FE-05) and the shared report views the landing embeds. */
export type StaticValues = Record<string, string>;
// MF-91: `footer` is the four shared footer strings the sample report's footer shows (the server sends them with the views; the sample throws without them).
// task-474 (RR-0571; Spec 126 §5.3): `options` is the sample view the server trims to the landing's option rows (maxbld-landing.ts); the binding draws it as sent.
export type StaticReport = { demo?: LoadingView; sample?: PageView; options?: PageView; alert?: PageView; picture?: ViewImage; scene?: ViewImage; footer?: FooterText };
type Ctx = { content: Record<string, string>; actions: Partial<StaticActions>; values: StaticValues; report: StaticReport };

/** A server value by name; a missing value or one that is not a non-empty string throws (the server leaves out a part whose read failed). */
const valueOf = (name: unknown, values: StaticValues): string => {
  const v: unknown = typeof name === 'string' && Object.hasOwn(values, name) ? values[name] : undefined;
  if (typeof v !== 'string' || v === '') return fail(`no server value "${String(name)}" (a string, FE-05)`);
  return v;
};

/** A content ref -> its text; MF-76: a {derived: name} ref -> the server value. A missing key, or a value that is not a string, throws (FE-05: a
 * number is never shown). */
export function resolveStaticRef(v: unknown, content: Record<string, string>, values: StaticValues = {}): string {
  if (isObj(v) && Object.keys(v).length === 1 && 'derived' in v) return valueOf(v.derived, values);
  if (!isObj(v) || Object.keys(v).length !== 1 || typeof v.content !== 'string') return fail(`not a content ref: ${JSON.stringify(v)}`);
  if (!Object.hasOwn(content, v.content)) return fail(`unknown content key "${v.content}"`);
  const t: unknown = content[v.content];
  if (typeof t !== 'string') return fail(`content "${v.content}" is not a string`);
  return t;
}

const handler = (a: unknown, ctx: Ctx): (() => void) | undefined => {
  if (a === undefined) return undefined;
  if (!isObj(a) || a.action !== 'retry') return fail(`unknown action ${JSON.stringify(a)}`);
  return ctx.actions.retry;
};

/** The entries of `o` whose value is not undefined, typed for a JSX spread (the values are the tree's, as sent). */
const defined = (o: Json): Record<string, never> => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined)) as Record<string, never>;

/** MF-76: the one {value} slot of a template filled with the server value; a template without its value, or a value without its slot, throws. */
const filled = (kids: ReactNode[], value: unknown, values: StaticValues): ReactNode[] => {
  const slotted = (t: ReactNode): boolean => typeof t === 'string' && t.includes(SLOT);
  if (value === undefined) {
    if (kids.some(slotted)) fail('a {value} template without its value');
    return kids;
  }
  if (!isObj(value) || !('derived' in value)) return fail(`value ${JSON.stringify(value)} is not a server value ref`);
  const [t, ...more] = kids;
  if (more.length || typeof t !== 'string' || t.indexOf(SLOT) < 0 || t.indexOf(SLOT) !== t.lastIndexOf(SLOT)) return fail('a value fills a template with exactly one {value} slot');
  const v = valueOf(value.derived, values);
  return [t.replace(SLOT, () => v)];
};

/** MF-76: the shared report view a node names ({derived: demo | sample | picture | scene}); missing throws (the server leaves the part out). */
const reportOf = <K extends keyof StaticReport>(ref: unknown, name: K, report: StaticReport): NonNullable<StaticReport[K]> => {
  if (!isObj(ref) || ref.derived !== name) return fail(`not a ${name} ref: ${JSON.stringify(ref)}`);
  const v = report[name];
  if (v === undefined) return fail(`no ${name} view (the server leaves this part out)`);
  return v as NonNullable<StaticReport[K]>;
};

const footerOf2 = (report: StaticReport): FooterText => report.footer ?? fail('no footer text (the server leaves this part out)');

/** task-474: the two-tone wordmark (Small Pages v8 and landing-v11 draw "Max<b>BLD</b>"). In a string child, a word made of a capitalised part and a
 * trailing run of capitals (the content's "MaxBLD") is drawn with that run in report-wordmark; the words come from content as before (FE-18), and a
 * string with no such word is drawn as it is. */
// task-474 (FE-05, RR-0571): the string is split at the edges of each such word (lookarounds), and each piece is matched whole and destructured: no index arithmetic.
const BRAND_EDGE = /(?=\b[A-Z][a-z]+[A-Z]{2,}\b)|(?<=\b[A-Z][a-z]+[A-Z]{2,})\b/;
const BRAND_WORD = /^([A-Z][a-z]+)([A-Z]{2,})$/;
const brandOf = (c: ReactNode, key: string): ReactNode[] => {
  if (typeof c !== 'string') return [c];
  return c.split(BRAND_EDGE).filter((piece) => piece !== '').map((piece, i) => {
    const m = BRAND_WORD.exec(piece);
    if (m === null) return piece;
    const [, head, tail] = m;
    return <Text key={`${key}-${i}`} component="span" inherit className={L.brand}>{head}<Text component="span" inherit className={L.wordmarkBld}>{tail}</Text></Text>;
  });
};

/** task-474: the figure in two levels from its one template: the server value (large), then the rest of the template (small). */
const twoLevels = (n: StaticNode, ctx: Ctx): ReactNode => {
  const p = n.props;
  const [tpl, ...more] = n.children.map((c) => resolveStaticRef(c, ctx.content, ctx.values));
  if (more.length || typeof tpl !== 'string' || tpl.indexOf(SLOT) < 0 || tpl.indexOf(SLOT) !== tpl.lastIndexOf(SLOT) || !isObj(p.value)) return fail('a two-level figure is a template with exactly one {value} slot and its value');
  const v = valueOf(p.value.derived, ctx.values);
  return (
    <Text key={p.key as string} {...defined({ 'data-testid': p.testID, className: p.className, component: p.component })}>
      <Text component="span" inherit className={L.figureValue}>{v}</Text>
      <Text component="span" inherit className={L.figureLabel}>{tpl.replace(SLOT, '')}</Text>
    </Text>
  );
};

/** task-474 walk fix step 3A (index.html .bpr-r, .bpr-tm): in a string child, a word carrying the trademark sign ("Report™") is drawn in amber ink
 * with the sign small and raised; the words are the content string as written (FE-18); a string without the sign is drawn as it is. */
const TM_EDGE = /(\S+™)/;
const TM_WORD = /^(\S+)(™)$/;
/** Session 11 step 2 (C3): the first word, then the rest in a span hidden on a phone (the artifact's frame bar label, index.html:536 .fb-x). */
const tailOf = (c: ReactNode, key: string): ReactNode[] => {
  if (typeof c !== 'string') return [c];
  const at = c.indexOf(' ');
  return at <= 0 ? [c] : [c.slice(0, at), <Text key={key} component="span" inherit className={L.narrowHide}>{c.slice(at)}</Text>];
};
/** Session 14 step 1 (terms-privacy.html:266 .toc): a Contents entry is its section heading ("2. Accounts"); the ordered list draws the number,
 * so the entry is drawn without it, and the heading's number must be the entry's place in the list (else the two numbers would disagree). */
const PLACED = /^(\d+)\.\s+(\S[\s\S]*)$/;
const placed = (c: ReactNode, place: unknown): ReactNode => {
  const m = typeof c === 'string' ? PLACED.exec(c) : null;
  // session 27 (RR-0647; FE-05): the number is compared as written, as a string (named groups need ES2018; the target is ES2017, TS1503).
  const [, num, rest] = m ?? [];
  if (m === null || num !== String(place)) return fail(`a Contents entry is numbered by its place (${JSON.stringify(c)} at ${String(place)})`);
  return rest;
};
const tmOf = (c: ReactNode, key: string): ReactNode[] => {
  if (typeof c !== 'string') return [c];
  return c.split(TM_EDGE).filter((piece) => piece !== '').map((piece, i) => {
    const m = TM_WORD.exec(piece);
    if (m === null) return piece;
    const [, word, sign] = m;
    return <Text key={`${key}-${i}`} component="span" inherit className={L.bprWord}>{word}<Text component="span" inherit className={L.bprTm}>{sign}</Text></Text>;
  });
};

/** task-474 walk fix step 3A (src.html:310 .acard .m b; RR-0601): a template with one {value} slot drawn with the slot and the rest of the template
 * after it in bold ("Now up to <b>3,122 sq ft</b>"); the value is the server's (FE-05). */
const boldTail = (n: StaticNode, ctx: Ctx): ReactNode => {
  const p = n.props;
  const [tpl, ...more] = n.children.map((c) => resolveStaticRef(c, ctx.content, ctx.values));
  if (more.length || typeof tpl !== 'string' || tpl.indexOf(SLOT) < 0 || tpl.indexOf(SLOT) !== tpl.lastIndexOf(SLOT) || !isObj(p.value)) return fail('a bold-tail line is a template with exactly one {value} slot and its value');
  const [lead, tail] = tpl.split(SLOT) as [string, string];
  return (
    <Text key={p.key as string} {...defined({ 'data-testid': p.testID, className: p.className })}>
      {lead}<Text component="b" inherit className={L.acardBold}>{valueOf(p.value.derived, ctx.values)}{tail}</Text>
    </Text>
  );
};

/** task-474 walk fix step 3B (src.html:327 .ticks b; RR-0600 item 9): a template with one {value} slot drawn with the value and the word after it in
 * bold, ink 600 ("Up to <b>10 reports</b> a month"); the value is the server's (FE-05). */
const UNIT_WORD = /^(\s*\S*)([\s\S]*)$/;
const boldUnit = (n: StaticNode, ctx: Ctx): ReactNode => {
  const p = n.props;
  const [tpl, ...more] = n.children.map((c) => resolveStaticRef(c, ctx.content, ctx.values));
  if (more.length || typeof tpl !== 'string' || tpl.indexOf(SLOT) < 0 || tpl.indexOf(SLOT) !== tpl.lastIndexOf(SLOT) || !isObj(p.value)) return fail('a bold-unit line is a template with exactly one {value} slot and its value');
  const [lead, after] = tpl.split(SLOT) as [string, string];
  const [, unit, rest] = UNIT_WORD.exec(after) ?? [];
  return (
    <Text key={p.key as string} {...defined({ 'data-testid': p.testID, className: p.className })}>
      {lead}<Text component="b" inherit className={L.lpBold}>{valueOf(p.value.derived, ctx.values)}{unit}</Text>{rest}
    </Text>
  );
};

/** task-474 (FE-62 N4): the option rows of the sample report, from the server's options view as sent (label, name, the max build line): the
 * summary section's item parts, a row at each item.label. The server sends the first three (maxbld-landing.ts, RR-0571); no view throws. */
// task-474 walk fix step 3A: the alert card's row is the same row from the server's alert view (its first sized option); the node's own children (the
// bigger line) are drawn in the last row's text, under the name (src.html:508).
const optionRows = (n: StaticNode, ctx: Ctx): ReactNode => {
  const p = n.props;
  const name = isObj(p.options) && p.options.derived === 'alert' ? 'alert' : 'options';
  const view = reportOf(p.options, name, ctx.report);
  const extra = n.children.map((c) => renderStaticNode(c as StaticNode, ctx));
  const rows: Array<Record<string, string>> = [];
  for (const part of view.sections.find((s) => s.kind === 'summary')?.parts ?? []) {
    if (part.role === 'item.label') rows.push({ option: part.option ?? '' }); // session 10 step B: the option the row pictures
    const row = rows.at(-1);
    if (row !== undefined && part.role.startsWith('item.')) row[part.role.slice('item.'.length)] = part.text;
  }
  if (rows.length === 0) return fail('the sample view has no summary items');
  return (
    <Stack key={p.key as string} {...defined({ 'data-testid': p.testID, className: p.className })}>
      {rows.map((r, i) => (
        <Stack key={`${String(p.key)}-${i}`} className={L.optionRow}>
          {/* task-474 walk fix step 2d (src.html:295-301 .gi): the thumbnail box with the house mark (the artifact draws each option's model; the mark is aria-hidden), then the text. */}
          {/* session 10 step B (RR-0604 (2)): an empty slot naming the option first; the sample engine draws the option in it and the mark gives way (landing-sample.css). */}
          <Text component="span" className={L.optionThumb}><Text component="span" data-thumb-option={r.option} className={L.optionSlot} /><StaticIcon name="house" className={L.optionThumbIcon} /></Text>
          <Stack className={L.optionText}>
            <Text className={L.optionLabel}>{r.label ?? ''}</Text>
            <Text className={L.optionTitle}>{r.title ?? ''}</Text>
            {r.max === undefined ? null : <Text className={L.optionMax}>{[r.max, r.value, r.unit].filter((x) => x !== undefined && x !== '').join(' ')}</Text>}
            {r === rows.at(-1) ? extra : null}
          </Stack>
        </Stack>
      ))}
    </Stack>
  );
};

/** One tree node -> its mapped Mantine part. Every element below is a listed library component (bindings.json mapping.web.STATIC) or, by exact
 * name and module, one of the shared REPORT renderers (MF-76; Spec 126 §11b.1, FE-07). */
function renderStaticNode(n: StaticNode, ctx: Ctx): ReactNode {
  const p = n.props;
  if (n.component === 'Text' && p.levels === true) return twoLevels(n, ctx);
  if (n.component === 'Text' && p.bold === true) return boldTail(n, ctx);
  if (n.component === 'Text' && p.boldUnit === true) return boldUnit(n, ctx);
  const raw = filled(n.children.map((c) => (isObj(c) && 'component' in c ? renderStaticNode(c as StaticNode, ctx) : resolveStaticRef(c, ctx.content, ctx.values))), p.value, ctx.values);
  const kids = p.brand === true ? raw.flatMap((c, i) => brandOf(c, `${String(p.key)}-b${i}`)) // task-474: the two-tone wordmark
    : p.tm === true ? raw.flatMap((c, i) => tmOf(c, `${String(p.key)}-t${i}`)) // task-474 walk fix step 3A: the word with the trademark sign
    : p.narrowTail === true ? raw.flatMap((c, i) => tailOf(c, `${String(p.key)}-n${i}`)) // session 11 step 2: "Sample" on a phone
      : p.place !== undefined ? raw.map((c) => placed(c, p.place)) : raw; // session 14 step 1: a Contents entry, its number drawn by the list
  const k = p.key as string | undefined; // React keys are passed by name, never spread
  const base = defined({ 'data-testid': p.testID, className: p.className });
  switch (n.component) {
    case 'Stack': {
      if (p.options !== undefined) return optionRows(n, ctx);
      if (p.submit !== undefined) {
        // task-466: the plan action's form, bound to the mount's server action; a missing action throws (never a dead button).
        // task-468: the submit names one of the closed list (choosePlan and the four act actions), each the mount's function of that name.
        const name: unknown = isObj(p.submit) ? p.submit.action : undefined;
        if (typeof name !== 'string' || !(SUBMIT_ACTIONS as readonly string[]).includes(name)) return fail(`unknown action ${JSON.stringify(p.submit)}`);
        const act = ctx.actions[name as SubmitAction] ?? fail(`no ${name} action (the mount passes it)`);
        // Mantine forwards a prop it does not name to the root element; the form action is passed that way (an intrinsic <form> is refused by C-8).
        const formProps: Record<string, unknown> = { action: act };
        return <Stack key={k} {...base} component="form" {...formProps}>{kids}</Stack>;
      }
      if (p.label === undefined) return <Stack key={k} {...base} {...defined({ id: p.id, component: p.component })}>{kids}</Stack>;
      // MF-76: the sample region: named, keyboard-reachable (WCAG 2.1.1); it fades in by opacity when the demo ends (--reveal, the server's minimum).
      const ms = ctx.report.demo?.checked?.min_ms;
      const reveal = ms === undefined ? undefined : { ['--reveal' as string]: `${ms}ms` };
      return <Stack key={k} {...base} {...defined({ id: p.id, component: p.component, tabIndex: p.tabIndex, style: reveal })} aria-label={resolveStaticRef(p.label, ctx.content)}>{kids}</Stack>;
    }
    case 'Group':
      return <Group key={k} {...base} {...defined({ component: p.component })}>{kids}</Group>;
    case 'Title':
      return <Title key={k} {...base}>{kids}</Title>;
    case 'Text':
      // task-474 walk fix step 1 (RR-0583): a text link is a Text drawn as the Next Link, a same-origin path only (as a Button link).
      if (p.href !== undefined) {
        if (typeof p.href !== 'string' || !HREF.test(p.href)) return fail(`href ${JSON.stringify(p.href)} is not a same-origin path`);
        return <Text key={k} {...base} component={Link} href={p.href}>{kids}</Text>;
      }
      // task-466: the decorative mark is hidden from assistive technology (its meaning is the title beside it).
      // task-474 walk fix step 2a: a span takes the font of its line (Mantine Text otherwise sets its own 16 px size on a span).
      return <Text key={k} {...base} {...defined({ component: p.component, inherit: p.component === 'span' ? true : undefined, 'aria-hidden': p.decorative === true ? 'true' : undefined })}>{kids}</Text>;
    case 'List':
      return <List key={k} {...base} {...defined({ type: p.type === 'ordered' ? 'ordered' : undefined })}>{kids}</List>;
    case 'ListItem':
      return <ListItem key={k} {...base}>{kids}</ListItem>;
    case 'Button': {
      const look = defined({ size: p.size, variant: p.variant, color: p.color });
      // task-474 session 15 (RR-0589 item 2): Send of the contact form is switched off until the server send exists (task-476); it never mails.
      if (p.type === 'submit' && p.disabled === true) return <Button key={k} {...base} {...look} type="submit" disabled>{kids}</Button>;
      if (p.mailto !== undefined) {
        // A real mail link (126 §0b item 11): the server's inbox, the label as the encoded subject; the prefill island adds the body.
        const inbox = valueOf(isObj(p.mailto) ? p.mailto.derived : undefined, ctx.values);
        const href = `mailto:${inbox}?subject=${encodeURIComponent(kids.join(''))}`;
        return <Button key={k} {...base} {...look} component="a" href={href} data-topic={String(p.topic)}>{kids}</Button>;
      }
      if (p.href !== undefined) {
        if (typeof p.href !== 'string' || !HREF.test(p.href)) return fail(`href ${JSON.stringify(p.href)} is not a same-origin path`);
        return <Button key={k} {...base} {...look} component={Link} href={p.href}>{kids}</Button>;
      }
      if (p.option !== undefined) {
        // task-466: the plan action's one submit button; its name and value are the closed plan key the form posts (no click handler).
        if (typeof p.option !== 'string' || !PLAN_KEYS.includes(p.option)) return fail(`plan key ${JSON.stringify(p.option)} is not one of ${PLAN_KEYS.join(' | ')}`);
        return <Button key={k} {...base} {...look} type="submit" name="plan" value={p.option}>{kids}</Button>;
      }
      if (p.type === 'submit') {
        // task-468: an act form's one submit button; it posts no field (no name, no value) and has no click handler.
        return <Button key={k} {...base} {...look} type="submit">{kids}</Button>;
      }
      const click = handler(p.onClick, ctx);
      return <Button key={k} {...base} {...look} {...defined({ onClick: click })} disabled={click === undefined}>{kids}</Button>;
    }
    case 'NativeSelect':
    case 'TextInput':
    case 'Textarea': {
      // task-474 session 13 (RR-0586): a field of the contact form: its label above, the input, its hint under it (v8 .field); every word from content.
      const word = (r: unknown): string | undefined => (r === undefined ? undefined : resolveStaticRef(r, ctx.content));
      const input = n.component === 'NativeSelect' ? L.fieldSelect : n.component === 'Textarea' ? L.fieldArea : L.fieldInput;
      const field = {
        ...base,
        ...defined({ size: p.size, name: p.name, type: p.type, autoComplete: p.autoComplete, placeholder: word(p.placeholder), description: word(p.description) }),
        label: word(p.label),
        classNames: { label: L.fieldLabel, input, description: L.fieldHint },
        inputWrapperOrder: ['label', 'input', 'description', 'error'] as Array<'label' | 'input' | 'description' | 'error'>,
      };
      // The one down chevron of the icon list (help.html:328 .chev), not the library's up-and-down selector.
      if (n.component === 'NativeSelect') return <NativeSelect key={k} {...field} data={kids.map(String)} data-topics={String(p.topics ?? '')} rightSection={<StaticIcon name="chevron" className={L.chevron} />} rightSectionPointerEvents="none" />;
      if (n.component === 'Textarea') return <Textarea key={k} {...field} />;
      return <TextInput key={k} {...field} />;
    }
    case 'Icon':
      return <StaticIcon key={k} name={String(p.name)} className={typeof p.className === 'string' ? p.className : undefined} />;
    case 'ReportView':
      return <ReportView key={k} view={reportOf(p.view, 'demo', ctx.report)} />;
    case 'LandingSampleAnimation':
      return <LandingSampleAnimation key={k} demo={reportOf(p.view, 'demo', ctx.report)} values={ctx.values} sample={ctx.report.sample} />; // step D (b): the option rows name and size the built options; session 9 (RR-0609): the full sample's eight, not the trimmed three
    case 'ReportPage':
      return <ReportPage key={k} view={reportOf(p.view, 'sample', ctx.report)} footer={footerOf2(ctx.report)} />;
    case 'Picture':
      return <Picture key={k} im={reportOf(p.image, (isObj(p.image) && p.image.derived === 'scene' ? 'scene' : 'picture'), ctx.report)} />;
    default:
      return fail(`unmapped component "${n.component}"`);
  }
}

/** Renders one props tree with the content strings, the mount's actions and (MF-76) the server's values and report views. */
export function StaticBinding({ tree, content, actions = {}, values = {}, report = {} }: { tree: StaticNode; content: Record<string, string>; actions?: Partial<StaticActions>; values?: StaticValues; report?: StaticReport }) {
  return <>{renderStaticNode(tree, { content, actions, values, report })}</>;
}
