// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md §11b.7 W9 and dated note 2026-11-11 item 3 (support inbox = ONE admin setting,
//            never typed into a page, content file or spec; Terms and Privacy drafted and validated, lawyer before launch), §11b.2, §0b items 5 and 11,
//            docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-05, FE-18, FE-34 (closed kinds and roles; a number throws),
//            docs/specs/02-web-admin/128_surface_standard_policy.md R-03 (no scope-D link from a MaxBLD page).
//
// MF-46 stage C · the static page contract and the MaxBLD plain pages (plan ~/Buildo-scratch/mcfrontend/MF-46/plan.md v3 §3.2, §12 folds 16, 18, 19,
// 22; v1 §3.2 and folds 4, 8; operator round 2026-11-11 "1 y 2 y 3 ? 4y 5 y 6 y 7 y ... 8. y"). Cases:
//   T1 the page table validates against static-page.schema.json (AJV 2020, strict); RED: a number as content, an unknown kind, a role outside its
//      kind, a link with no href, an off-origin href and an href on a paragraph are each refused;
//   T2 totality both ways: the table's surfaces are exactly the converted STATIC surfaces, and each one's table states are its declared states;
//   T3 the footer is one footer: every page's footer section is the same, the four content files hold the same footer texts, and the legal line is
//      the ruled short line verbatim (L-R3); task-480 (dated 2026-12-01; RR-0577, RR-0651 item 3; prior: "and equals the search page's search.legal"):
//      the search page's search.legal is pinned on its own to the accepted mock's shorter line and differs from the footer line on purpose; RED: one changed character fails;
//   T4 every link is a public host-table row whose internal page exists (a real route, never scope D);
//   T5 the mounts are public: no plain page imports the parcel-tool gate; RED: a planted import is caught;
//   T6 legal text parity (fold 22) and the inbox ruling: Terms name the free trial and the Basic, Pro and Enterprise plans and the trial continues on
//      Basic; no "One plan"; no analytics claim; no unfilled placeholder; no email address anywhere in the content (the inbox is a setting).
//   T7 dated 2026-11-12 (MF-46 follow-up, Help & Support contact): the inbox read gives the page value only for a plain address; unset, not an
//      address (a header or query payload included) or a read that throws gives {} (the mail links left out), logged, never thrown.
//   T8 dated 2026-11-12 (MF-46 follow-up, P35-D18 a): the app's Help URL is MAXBLD_ORIGIN + /help (one origin; the app cannot import host-policy.ts),
//      a public host-table row; the search page's address list carries "Report incorrect address match" opening it with the topic and the query.
import { describe, expect, it, vi } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import Ajv2020Module from 'ajv/dist/2020.js';
import { MAXBLD_ORIGIN, matchMaxbldRoute } from '@/lib/auth/host-policy';
import { STATIC_CONTENT } from '@/lib/surfaces/maxbld-static';
import { readSupportInbox, SUPPORT_INBOX_KEY } from '@/lib/surfaces/maxbld-support';
import { staticWebTree, type StaticPage } from '@/components/surfaces/web/StaticBinding';

type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- JSON documents
const ROOT = process.cwd();
const rj = (p: string): Json => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));
const SCHEMA = rj('scripts/surfaces/_schema/static-page.schema.json');
const TABLE = rj('scripts/surfaces/_schema/static-page.json');
const MANIFEST = rj('scripts/surfaces/_schema/converted-surfaces.json');
const DIR = 'scripts/surfaces/parcel_product/F06/surfaces';
const SEARCH = rj('scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_search.content.json');
const MOUNTS = 'src/app/(maxbld)/parcel-tool/(static)';
// Ruling L-R3 (landing v9 rulings R2, 2026-11-11), verbatim: the short line on the landing and every small page.
const LEGAL = 'This is an estimate, not 100% accurate. Not legal advice. Confirm with a lot survey and the City.';
const Ajv2020 = ((Ajv2020Module as unknown as { default?: unknown }).default ?? Ajv2020Module) as new (o: Json) => { compile: (s: Json) => ((d: unknown) => boolean) & { errors?: unknown[] } };
const validate = new Ajv2020({ allErrors: true, strict: true }).compile(SCHEMA);
const clone = <T,>(x: T): T => JSON.parse(JSON.stringify(x)) as T;
const descriptor = (id: string): Json => rj(`${DIR}/${id}.descriptor.json`);
const footerOf = (page: Json): Json => page.sections.find((s: Json) => s.kind === 'footer');
const pagesOf = (): Array<[string, string, Json]> => Object.entries(TABLE.pages as Json).flatMap(([id, states]) => Object.entries(states as Json).map(([st, p]) => [id, st, p] as [string, string, Json]));

describe('T1 the page table against the contract', () => {
  it('validates (examined pages printed)', () => {
    expect([validate(TABLE), validate.errors ?? null]).toEqual([true, null]);
    // MF-76 (dated 2026-11-11): + web_landing static and degraded (5 -> 7).
    // task-466 McWeb card 7 (dated 2026-11-28; PLAN-466-v1 T9; RR-0541): + web_plans (6 states), web_checkout_success (4), web_checkout_cancel (1): 7 -> 18.
    // task-468 McWeb card 8 (dated 2026-11-28; PLAN-468-v1 T8; RR-0547): + web_account (7 states): 18 -> 25.
    // task-474 McWeb card 9 (dated 2026-11-29; PLAN-474-v1 D3): + the three states of web_account_delete (25 -> 28).
    // task-474 session 15 (dated 2026-11-30; RR-0586 item 2 plans reachable signed out; RR-0594 only /subscribe goes public): + web_plans static, the signed-out plans page (28 -> 29).
    expect(pagesOf().length).toBe(29);
  });
  it('RED: each planted defect is refused', () => {
    // SEARCHFIX.3 (task-451, dated 2026-11-24): web_help gains the header section first (H Q2), so its prose and footer move from [0], [1] to [1], [2].
    const plants: Array<[string, (t: Json) => void]> = [
      // task-474 session 15 RR-0620 item 2 (dated 2026-11-30): the help section is the title alone, so the plant is on parts[0]; prior parts[1].
      ['a number as content', (t) => { t.pages.web_help.static.sections[1].parts[0].content = 9.99; }],
      // MF-76 (dated 2026-11-11): hero is a landing kind now, so the planted unknown kind is one no row has added.
      ['an unknown kind', (t) => { t.pages.web_help.static.sections[1].kind = 'banner'; }],
      ['a role outside its kind', (t) => { t.pages.web_help.static.sections[4].parts[0].role = 'paragraph'; }],
      ['a link with no href', (t) => { delete t.pages.web_help.static.sections[4].parts[1].href; }], // task-474 walk fix step 1 (RR-0583; dated 2026-11-30): the footer starts with the legal line now; prior parts[0]
      ['an off-origin href', (t) => { t.pages.web_help.static.sections[4].parts[1].href = '//evil.com'; }],
      // task-474 session 13 (RR-0586): the lead sentence is gone, so parts[1] is a mailto; the planted href and topic go on the title (parts[0]). Prior: parts[1].
      ['an href on a paragraph', (t) => { t.pages.web_help.static.sections[1].parts[0].href = '/help'; }],
      // task-474 session 15 (dated 2026-11-30; RR-0620 item 2, operator "2. yes": the six older Help topic mail links come off): web_help's help section is the title alone, so the typed value goes on the title and each mailto defect is planted on a mailto part
      // pushed after it (the role stays in the contract; no page carries one). Prior: parts[1] and parts[2], the page's own mail links.
      ['a value typed into a part', (t) => { t.pages.web_help.static.sections[1].parts[0].text = 'Hello'; }],
      // MF-46 follow-up (dated 2026-11-12): the mailto role (parts 2-6 of web_help).
      ['a mailto without a topic', (t) => { t.pages.web_help.static.sections[1].parts.push({ role: 'mailto', content: 'help.title', topic: 'general', value: 'support_inbox' }); delete t.pages.web_help.static.sections[1].parts[1].topic; }],
      ['a mailto topic outside the list', (t) => { t.pages.web_help.static.sections[1].parts.push({ ...{ role: 'mailto', content: 'help.title', topic: 'general', value: 'support_inbox' }, topic: 'sales' }); }],
      ['a mailto reading another value', (t) => { t.pages.web_help.static.sections[1].parts.push({ ...{ role: 'mailto', content: 'help.title', topic: 'general', value: 'support_inbox' }, value: 'other' }); }],
      ['a mailto with an href', (t) => { t.pages.web_help.static.sections[1].parts.push({ ...{ role: 'mailto', content: 'help.title', topic: 'general', value: 'support_inbox' }, href: '/help' }); }],
      ['a topic on a paragraph', (t) => { t.pages.web_help.static.sections[1].parts[0].topic = 'general'; }],
      // task-474 session 13 (RR-0586; help.html:316-336): the contact form parts (sections[3] of web_help: heading, select, option x3, ...).
      ['an option with no topic', (t) => { delete t.pages.web_help.static.sections[3].parts[2].topic; }],
      ['an option topic outside the list', (t) => { t.pages.web_help.static.sections[3].parts[2].topic = 'sales'; }],
      ['an option reading a value', (t) => { t.pages.web_help.static.sections[3].parts[2].value = 'support_inbox'; }],
      ['a question with no href', (t) => { delete t.pages.web_help.static.sections[2].parts[1].href; }],
      // PAGE.TABLE (task-390): the interactive screens; sections of mobile_parcel_semi_question: 0 bar, 1 status, 2-4 notices, 5 text, 6 choices (task-480
      // commit 2: the button row 7, Continue, is deleted; the planted action case moves to the choices row 6, prior sections[7]).
      ['a screen section of an unknown kind', (t) => { t.screens.mobile_parcel_semi_question.sections[1].kind = 'banner'; }],
      ['a number as screen content', (t) => { t.screens.mobile_parcel_semi_question.sections[1].content = 9.99; }],
      ['an action outside the closed list', (t) => { t.screens.mobile_parcel_semi_question.sections[6].action = 'delete_all'; }],
      // task-480 commit 2 (item 9): the bar title part names a value only; an icon, a content key or an action on it is refused, as is a title with no value.
      ['a bar title part with an action', (t) => { t.screens.mobile_parcel_semi_question.sections[0].parts[1].action = 'back'; }],
      ['a bar title part with no value', (t) => { delete t.screens.mobile_parcel_semi_question.sections[0].parts[1].value; }],
      ['a bar title value that is not a name', (t) => { t.screens.mobile_parcel_semi_question.sections[0].parts[1].value = '5 Elm St'; }],
      ['an icon outside the closed list', (t) => { t.screens.mobile_parcel_semi_question.sections[0].parts[0].icon = 'Skull'; }],
      ['a when that is an expression', (t) => { t.screens.mobile_parcel_semi_question.sections[1].when = 'loading && ask'; }],
      ['a when that is a negation', (t) => { t.screens.mobile_parcel_semi_question.sections[1].when = '!loading'; }],
      ['a when that is a list of flags', (t) => { t.screens.mobile_parcel_semi_question.sections[1].when = ['loading', 'ask']; }],
      ['a platform outside web and mobile', (t) => { t.screens.mobile_parcel_semi_question.sections[1].platforms = ['tablet']; }],
      ['a field the kind does not name', (t) => { t.screens.mobile_parcel_semi_question.sections[1].href = '/help'; }],
      ['a choices row with no payload key', (t) => { delete t.screens.mobile_parcel_semi_question.sections[6].arg; }],
      ['a choices payload key outside the list', (t) => { t.screens.mobile_parcel_semi_question.sections[6].arg = 'anything'; }],
      ['a screen with no binding', (t) => { delete t.screens.mobile_parcel_semi_question.binding; }],
      ['a screen binding outside the surfaces folder', (t) => { t.screens.mobile_parcel_semi_question.binding = '../x.tsx'; }],
      ['a screen platform outside web and mobile', (t) => { t.screens.mobile_parcel_semi_question.platforms = ['tablet']; }],
      ['the old field name targets', (t) => { t.screens.mobile_parcel_semi_question.targets = ['mobile']; }],
      ['a screen with no sections', (t) => { t.screens.mobile_parcel_semi_question.sections = []; }],
      // task-452 (RR-0466, MD:2410-2413; dated 2026-11-24): a notice text part's role is one of text, title, small.
      ['a notice text part with a role outside text, title, small', (t) => { t.screens.mobile_parcel_semi_question.sections[2].parts[0].role = 'heading'; }],
      // task-271 (PLAN-271-v2 M8, T5; RR-0525): a button page outside help, terms, privacy, and an action outside the closed list.
      ['a button page outside help, terms, privacy', (t) => { t.screens.mobile_parcel_opening.sections[5].page = 'blog'; }],
      ['a button action outside the closed list', (t) => { t.screens.mobile_parcel_opening.sections[5].action = 'track'; }],
    ];
    for (const [why, f] of plants) { const t = clone(TABLE); f(t); expect([why, validate(t)]).toEqual([why, false]); }
  });
  it('task-452 (RR-0466): a notice text part may take the role title or small (the emphasised first line and the smaller line beneath it)', () => {
    for (const role of ['title', 'small']) {
      const t = clone(TABLE); t.screens.mobile_parcel_semi_question.sections[2].parts[0].role = role;
      expect([role, validate(t), validate.errors ?? null]).toEqual([role, true, null]);
    }
  });
});

describe('T2 totality: the table and the converted STATIC surfaces, both ways', () => {
  it('the table names exactly the converted STATIC surfaces, each with exactly its declared states; each has its content file', () => {
    const converted = (MANIFEST.converted as string[]).filter((id) => fs.existsSync(path.join(ROOT, DIR, `${id}.descriptor.json`)) && descriptor(id).identity.archetype === 'STATIC');
    expect(Object.keys(TABLE.pages).sort()).toEqual(converted.sort());
    expect(Object.keys(STATIC_CONTENT).sort()).toEqual(converted.sort());
    for (const id of converted) expect([id, Object.keys(TABLE.pages[id]).sort()]).toEqual([id, descriptor(id).states.map((s: Json) => s.name).sort()]);
  });
});

describe('T9 the interactive screens (PAGE.TABLE, task-390)', () => {
  const read = (p: string): string => fs.readFileSync(path.join(ROOT, p), 'utf8');
  // task-452 (SEARCHFIX.4; dated 2026-11-24; prior text kept: the table held the semi screen alone, `expect(Object.keys(SCREENS)).toEqual([ID])`): the wall
  // S-096 is the second screens row (task-357 ruling, MD:1476). Every check below runs for EACH id against its own binding; no id is skipped.
  const BINDINGS: Record<string, string> = {
    mobile_parcel_semi_question: 'mobile/src/components/surfaces/SemiQuestionBinding.tsx',
    mobile_parcel_wall: 'mobile/src/components/surfaces/WallBinding.tsx',
    // task-313 McApp card 1 (dated 2026-11-26): the Opening S-097 is the third screens row.
    mobile_parcel_opening: 'mobile/src/components/surfaces/OpeningBinding.tsx',
    // task-271 McApp card 2 (dated 2026-11-26): the Account page is the fourth screens row
    mobile_parcel_account: 'mobile/src/components/surfaces/AccountBinding.tsx',
  };
  const IDS = Object.keys(BINDINGS);
  const SCREENS = TABLE.screens as Json;
  it('every screen is a converted LIST surface of the phone, drawn on the phone only, with its row set copied to the generated slice', () => {
    expect(Object.keys(SCREENS)).toEqual(IDS);
    for (const ID of IDS) {
      const d = rj(`scripts/surfaces/parcel_product/F01/surfaces/${ID}.descriptor.json`);
      expect([ID, MANIFEST.converted.includes(ID), d.identity.archetype, d.identity.platforms]).toEqual([ID, true, 'LIST', ['mobile']]);
      expect([ID, SCREENS[ID].platforms, SCREENS[ID].targets]).toEqual([ID, ['mobile'], undefined]);
      expect([ID, SCREENS[ID].binding]).toEqual([ID, BINDINGS[ID]]);
      expect([ID, rj(`mobile/src/generated/surfaces/${ID}.json`).page]).toEqual([ID, SCREENS[ID]]);
    }
  });
  it('each binding keeps flags and values only: no JSX element names and no content key typed in it', () => {
    for (const ID of IDS) {
      const b = read(BINDINGS[ID] as string);
      expect([ID, /node\('(Button|Alert|AlertDescription|Text|View)'/.test(b)]).toEqual([ID, false]);
      expect([ID, /content\('[a-z]+\./.test(b)]).toEqual([ID, false]);
    }
  });
});

/** task-480 commit 5: the search page's own legal line, the accepted mock v2 wording (RR-0577). */
const SEARCH_LEGAL = 'This is an estimate, not 100% accurate.';

describe('T3 one footer, one legal line', () => {
  const footerTexts = (c: Record<string, string>): Json => Object.fromEntries(Object.entries(c).filter(([k]) => k.startsWith('footer.')));
  const problems = (contents: Record<string, Record<string, string>>): string[] => {
    const out: string[] = [];
    const first = footerTexts(contents.web_help as Record<string, string>);
    for (const [id, c] of Object.entries(contents)) if (JSON.stringify(footerTexts(c)) !== JSON.stringify(first)) out.push(`${id}: footer texts differ`);
    if (first['footer.legal'] !== LEGAL) out.push('footer.legal is not the ruled short line');
    // task-480 commit 5 (dated 2026-12-01; RR-0577 "Question 2 - The mock draws - approved.", MORNING-DECISIONS.md:2982; RR-0651 item 3, :3327, "I'll accept
    // your recommendations for questions 1-5 on task 480": the legal line is shortened on the search page only): prior check "footer.legal differs from
    // search.legal" (the 2026-11-11 equality). The search line departs from D-1 a (the phrase "Not legal advice. Confirm with a lot survey and the City." is
    // dropped there) and from the MF-72 lawyer check of the short line, whose recheck is recorded on the MF-72 queue row.
    if (SEARCH['search.legal'] !== SEARCH_LEGAL) out.push('search.legal is not the accepted mock line');
    return out;
  };
  it('every page carries the same footer section; the texts are equal across the content files and equal the ruled short line', () => {
    const footers = pagesOf().map(([, , p]) => JSON.stringify(footerOf(p)));
    expect(new Set(footers).size).toBe(1);
    // task-474 (dated 2026-11-29, PLAN-474-v1 T8; Small Pages v8 .wfoot ends "<span>© MaxBLD</span>", terms-privacy.html:268, help.html:276): the
    // one footer gains the copyright row last. Prior pin: ['link', 'link', 'link', 'legal'].
    // task-474 walk fix step 1 (RR-0583; dated 2026-11-30): the v8 .wfoot order (help.html:276). Prior pin: ['link', 'link', 'link', 'legal', 'copyright'].
    expect(footerOf(TABLE.pages.web_help.static).parts.map((p: Json) => p.role)).toEqual(['legal', 'link', 'link', 'link', 'copyright']);
    expect(problems(STATIC_CONTENT as Record<string, Record<string, string>>)).toEqual([]);
  });
  it('task-480: the footer line and the search line differ on purpose (RED: an equality between them would be the prior rule)', () => {
    expect(LEGAL).not.toBe(SEARCH_LEGAL);
    expect(SEARCH['search.legal']).toBe(SEARCH_LEGAL);
  });
  it('RED: one changed character of the legal line in one file fails', () => {
    const c = clone(STATIC_CONTENT) as Record<string, Record<string, string>>;
    (c.web_terms as Record<string, string>)['footer.legal'] = LEGAL.replace('City.', 'City!');
    expect(problems(c)).toEqual(['web_terms: footer texts differ']);
  });
});

describe('T4 every link is a public host-table route with a page behind it', () => {
  // SEARCHFIX.3 H Q2, H Q4 (task-451, dated 2026-11-24; GROUNDER-QUESTIONS.md:75, :77; help.html and terms-privacy.html:262 "MaxBLD home -> /; Log in -> /login"):
  // the plain pages gain the header links / and /login. Prior text: one list ['/help', '/privacy', '/terms'], each internal /parcel-tool + href under the
  // (static) mount, which / (internal /parcel-tool/home) and /login (a page outside (static)) cannot meet. Now two pinned sets: the footer set keeps the strict
  // check; the header set is checked as public host rows whose internal page exists (the pageExists reading of web-landing.logic.test.ts T5).
  const PAGES_ROOT = 'src/app/(maxbld)/parcel-tool';
  const pageExists = (internal: string): boolean => {
    const rel = internal.replace(/^\/parcel-tool/, '');
    return [path.join(ROOT, PAGES_ROOT, rel, 'page.tsx'), path.join(ROOT, PAGES_ROOT, '(static)', rel, 'page.tsx')].some((f) => fs.existsSync(f));
  };
  // task-466 McWeb card 7 (dated 2026-11-28; PLAN-466-v1 T9; RR-0541): the plans pages' links are pinned by src/tests/surfaces/web-subscribe.logic.test.ts against the same host table, like the landing's.
  // task-468 McWeb card 8 (dated 2026-11-28; PLAN-468-v1 T8; RR-0547): + web_account, whose links are pinned by src/tests/surfaces/web-account.logic.test.ts (h) against the same host table.
  // task-474 McWeb card 9 (dated 2026-11-29; PLAN-474-v1 D3): + web_account_delete (its header Back goes to the signed-in /account; its links are pinned in web-account.logic (i)).
  const PLAIN_ONLY = new Set(['web_landing', 'web_plans', 'web_checkout_success', 'web_checkout_cancel', 'web_account', 'web_account_delete']);
  const hrefsOf = (kind: string): string[] => [...new Set(pagesOf().filter(([id]) => !PLAIN_ONLY.has(id)).flatMap(([, , p]) => p.sections.filter((s: Json) => s.kind === kind).flatMap((s: Json) => s.parts.filter((x: Json) => x.href).map((x: Json) => x.href as string))))].sort();
  it('each footer href is a public maxbld.ca row rewritten to an existing internal page under (static); none is scope D', () => {
    // MF-76 (dated 2026-11-11): the plain pages only; the landing's links (in-page anchors, /login, /signup with a plan, the help topic) are pinned
    // by src/tests/surfaces/web-landing.logic.test.ts T5 against the same host table.
    const hrefs = hrefsOf('footer');
    expect(hrefs).toEqual(['/help', '/privacy', '/terms']);
    for (const h of hrefs) {
      const row = matchMaxbldRoute(h);
      expect([h, row?.routeClass, row?.internal]).toEqual([h, 'public', `/parcel-tool${h}`]);
      expect([h, fs.existsSync(path.join(ROOT, `${MOUNTS}${h}/page.tsx`))]).toEqual([h, true]);
    }
  });
  it('each header href is a public maxbld.ca row whose internal page exists; the plain pages hold no other link', () => {
    expect(hrefsOf('hero')).toEqual(['/', '/login']);
    // task-474 (dated 2026-11-29, PLAN-474-v1 T8): the Contents and Back to contents links of Terms and Privacy are in-page anchors of the page's own
    // path, pinned by the T8 frame case below; every other link is as before.
    // task-474 session 13 (RR-0586; help.html:322-325): the Help question rows are in-page anchors of /help, so web_help joins the own-path list.
    const own: Record<string, string> = { web_terms: '/terms', web_privacy: '/privacy', web_help: '/help' };
    const all = [...new Set(pagesOf().filter(([id]) => !PLAIN_ONLY.has(id)).flatMap(([id, , p]) => p.sections.flatMap((s: Json) => s.parts.filter((x: Json) => x.href && !(own[id] !== undefined && (x.href as string).startsWith(`${own[id]}#`))).map((x: Json) => x.href as string))))].sort();
    expect(all).toEqual(['/', '/help', '/login', '/privacy', '/terms']);
    for (const h of hrefsOf('hero')) {
      const row = matchMaxbldRoute(h);
      expect([h, row?.routeClass, typeof row?.internal === 'string' && pageExists(row.internal)]).toEqual([h, 'public', true]);
    }
  });
});

describe('T5 the plain pages are public (no gate)', () => {
  // SEARCHFIX.3 X6 static half (task-451, dated 2026-11-24; prior text: a per-line filter of import lines, which a wrapped multi-line import or a bare call
  // slipped past): the gate module or its call anywhere in the comment-stripped text.
  const strip = (text: string): string => text.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');
  const gateImports = (text: string): string[] => [...strip(text).matchAll(/require-parcel-tool-page|requireParcelToolPage\s*\(/g)].map((m) => m[0]);
  it('no mount under (static) imports the parcel-tool page gate', () => {
    const files = fs.readdirSync(path.join(ROOT, MOUNTS), { recursive: true }).map(String).filter((f) => f.endsWith('.tsx'));
    // Dated 2026-11-11 (MF-46, plan v1 fold 4): + refused/page.tsx, the internal target of a refused maxbld.ca page path (it only calls notFound()).
    // MF-76 (dated 2026-11-11): + the landing mount home/page.tsx (public, no gate; its errors reach error.tsx).
    // Dated 2026-11-12 (MF-46 follow-up, Help & Support contact): + help/HelpPrefill.tsx, the help page's prefill island (no gate, renders nothing).
    // task-468 McWeb card 8 (dated 2026-11-28; PLAN-468-v1 T8; RR-0547): + account/page.tsx (its account/actions.ts is not a .tsx file). The Account page is NOT public: its host row is authenticated and it reads the session
    // through src/lib/surfaces/maxbld-account.ts (accountSession); it never calls the plan gate (a person with no plan sees the no-plan state), so the
    // check below still holds for it.
    // task-474 McWeb card 9 (dated 2026-11-29; PLAN-474-v1 D3): + account/delete/page.tsx (authenticated row; it reads the session through accountSession and never calls the plan gate) and account/deleted/page.tsx (public, no read).
    expect(files.sort()).toEqual(['account/delete/page.tsx', 'account/deleted/page.tsx', 'account/page.tsx', 'error.tsx', 'help/HelpPrefill.tsx', 'help/page.tsx', 'home/page.tsx', 'not-found.tsx', 'privacy/page.tsx', 'refused/page.tsx', 'terms/page.tsx']);
    for (const f of files) expect([f, gateImports(fs.readFileSync(path.join(ROOT, MOUNTS, f), 'utf8'))]).toEqual([f, []]);
  });
  it('RED: a planted gate import is caught', () => {
    expect(gateImports("import { requireParcelToolPage } from '@/lib/auth/require-parcel-tool-page';\n// requireParcelToolPage in a comment")).toHaveLength(1);
  });
  it('RED (SEARCHFIX.3 X6): a wrapped three-line import and a bare call are caught; a comment-only mention is not', () => {
    expect(gateImports("import {\n  requireParcelToolPage,\n} from '@/lib/auth/require-parcel-tool-page';").length).toBeGreaterThan(0);
    expect(gateImports('export default async function P() { await requireParcelToolPage(); }').length).toBeGreaterThan(0);
    expect(gateImports('// requireParcelToolPage() and require-parcel-tool-page in a comment\n/* requireParcelToolPage() */\nexport const x = 1;')).toEqual([]);
  });
});

describe('T6 legal text parity (plan v3 §12 fold 22) and the support inbox ruling', () => {
  const textProblems = (contents: Record<string, Record<string, string>>): string[] => {
    const out: string[] = [];
    const all = Object.entries(contents).flatMap(([id, c]) => Object.entries(c).map(([k, v]) => [id, k, v] as [string, string, string]));
    for (const [id, k, v] of all) {
      if (/\[TO CONFIRM|\{date\}|\[[A-Z ]+\]/.test(v)) out.push(`${id} ${k}: an unfilled placeholder`);
      // task-474 session 13 (RR-0586; help.html:330 placeholder "you@example.com", as web_login field.email.placeholder): a .placeholder key may show
      // an address at the reserved example domain (RFC 2606), never a real one; every other address is still a finding.
      const example = k.endsWith('.placeholder') && /^[a-z]+@example\.com$/.test(v);
      if (!example && /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}|mailto:/i.test(v)) out.push(`${id} ${k}: an email address (the inbox is one admin setting)`);
      if (/analytics/i.test(v)) out.push(`${id} ${k}: an analytics claim`);
      if (/\bone (monthly )?plan\b/i.test(v)) out.push(`${id} ${k}: "one plan" (four plans are ruled, L-R4)`);
    }
    const terms = Object.values(contents.web_terms ?? {}).join('\n');
    for (const w of ['free trial', 'Basic', 'Pro', 'Enterprise', 'continues on the Basic plan', 'plus HST']) if (!terms.includes(w)) out.push(`web_terms: does not say "${w}"`);
    return out;
  };
  it('the real content: no finding', () => {
    expect(textProblems(STATIC_CONTENT as Record<string, Record<string, string>>)).toEqual([]);
  });
  it('RED: an unfilled placeholder, an email address, an analytics line and "One plan" are each caught; a dropped plan name is caught', () => {
    const c = clone(STATIC_CONTENT) as Record<string, Record<string, string>>;
    const t = c.web_terms as Record<string, string>;
    const p = c.web_privacy as Record<string, string>;
    t['terms.intro'] = 'Run by [TO CONFIRM: legal name].';
    p['privacy.intro'] = 'Write to help@example.ca.';
    p['privacy.s1.why'] = 'We use an analytics provider.';
    t['terms.s3.plans'] = 'One plan. MaxBLD has one monthly plan.';
    expect(textProblems(c)).toEqual([
      'web_terms terms.intro: an unfilled placeholder',
      'web_terms terms.s3.plans: "one plan" (four plans are ruled, L-R4)',
      'web_privacy privacy.intro: an email address (the inbox is one admin setting)',
      'web_privacy privacy.s1.why: an analytics claim',
      'web_terms: does not say "Pro"',
      'web_terms: does not say "Enterprise"',
      'web_terms: does not say "plus HST"',
    ]);
  });
});

describe('T7 the support inbox read (MF-46 follow-up, dated 2026-11-12)', () => {
  const at = (local: string, domain = 'example.invalid'): string => [local, domain].join('@'); // never an address typed into the repo
  const db = (v: unknown) => ({ query: vi.fn(async (_sql: string, _params: unknown[]) => ({ rows: v === undefined ? [] : [{ variable_value_json: v }] })) });
  it('a plain address is the page value support_inbox (trimmed); the read names the one setting', async () => {
    const d = db(` ${at('support')} `);
    expect(await readSupportInbox(d as never)).toEqual({ support_inbox: at('support') });
    expect(d.query.mock.calls[0]?.[1]).toEqual([SUPPORT_INBOX_KEY]);
  });
  it('RED: unset, empty, not a string, a header or query payload, and a read that throws each give {} and are logged', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const err = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    for (const v of [undefined, '', 7, 'support', at('a?cc=b'), at('a\r\nbcc:b'), at('a', 'b.c&body=x'), `${at('a')},${at('b')}`]) expect([v, await readSupportInbox(db(v) as never)]).toEqual([v, {}]);
    expect(await readSupportInbox({ query: async () => { throw new Error('down'); } } as never)).toEqual({});
    expect([warn.mock.calls.length, err.mock.calls.length]).toEqual([8, 1]);
    vi.restoreAllMocks();
  });
});

describe('T8 the app link to Help & Support (MF-46 follow-up, P35-D18 a; dated 2026-11-12)', () => {
  const urlOf = (src: string): string | undefined => /export const MAXBLD_HELP_URL = '([^']+)';/.exec(src)?.[1];
  // Dated 2026-11-24 (task-450 AC6, B.7 doc-2:49; prior title kept: "...opens it with topic address_match and the query"): the topic is wrong-lot.
  it('MAXBLD_HELP_URL is MAXBLD_ORIGIN + /help, a public row; the ambiguous golden opens it with topic wrong-lot and the query', () => {
    expect(urlOf(fs.readFileSync(path.join(ROOT, 'mobile/src/lib/maxbldHelp.ts'), 'utf8'))).toBe(`${MAXBLD_ORIGIN}/help`);
    expect(matchMaxbldRoute('/help')?.routeClass).toBe('public');
    const find = (n: Json): Json | undefined => (n?.props?.testID === 'parcel-search-report' ? n : (n?.children ?? []).map(find).find(Boolean));
    const report = find(rj('src/tests/fixtures/surfaces/mobile_parcel_search/ambiguous.mobile.json').props);
    expect([report?.props.onPress, report?.children[0].children]).toEqual([{ action: 'open_help', topic: 'wrong-lot', q: { derived: 'input' } }, [{ content: 'list.report' }]]);
    expect(SEARCH['list.report']).toBe('Report incorrect address match');
  });
  it('RED: a second typed host is caught', () => {
    expect(urlOf("export const MAXBLD_HELP_URL = 'https://maxbld.com/help';")).not.toBe(`${MAXBLD_ORIGIN}/help`);
  });
  // task-271 (PLAN-271-v2 M8, T6; RR-0525): the Account page's Terms and Privacy links are MAXBLD_ORIGIN + /terms and /privacy, public rows
  const constOf = (src: string, name: string): string | undefined => new RegExp(`export const ${name} = '([^']+)';`).exec(src)?.[1];
  it('task-271: MAXBLD_TERMS_URL and MAXBLD_PRIVACY_URL are MAXBLD_ORIGIN + /terms and /privacy, public rows', () => {
    const src = fs.readFileSync(path.join(ROOT, 'mobile/src/lib/maxbldHelp.ts'), 'utf8');
    expect(constOf(src, 'MAXBLD_TERMS_URL')).toBe(`${MAXBLD_ORIGIN}/terms`);
    expect(constOf(src, 'MAXBLD_PRIVACY_URL')).toBe(`${MAXBLD_ORIGIN}/privacy`);
    expect([matchMaxbldRoute('/terms')?.routeClass, matchMaxbldRoute('/privacy')?.routeClass]).toEqual(['public', 'public']);
  });
  it('task-271 RED: a wrong host on the terms address is caught', () => {
    expect(constOf("export const MAXBLD_TERMS_URL = 'https://maxbld.com/terms';", 'MAXBLD_TERMS_URL')).not.toBe(`${MAXBLD_ORIGIN}/terms`);
  });
});

describe('task-271 the closed screens action list and the page field (PLAN-271-v2 M8, T5; RR-0525 "3 yes", MORNING-DECISIONS.md:2718)', () => {
  const schema = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/surfaces/_schema/static-page.schema.json'), 'utf8')) as { $defs: Record<string, { enum?: string[] }> };
  const EXPECTED = ['back', 'retry', 'push', 'select', 'sign_out', 'delete_account', 'keep_account', 'open_page'];
  it('the action list is exactly the four old and the four new actions', () => {
    expect(schema.$defs.action?.enum).toEqual(EXPECTED);
  });
  it('the page list is help, terms, privacy', () => {
    expect(schema.$defs.page_name?.enum).toEqual(['help', 'terms', 'privacy']);
  });
  it('RED (planted): a fifth, unknown action is caught', () => {
    expect([...EXPECTED, 'track']).not.toEqual(schema.$defs.action?.enum);
  });
});

// task-466 T4 (MF-86 · McWeb card 7; PLAN-466-v1 section 5 T4; RR-0541 "New parts. Approved", MORNING-DECISIONS.md:2791): the four new parts and the
// Daylight look validate on a page built here (the plans pages themselves are pinned by T1 and T2 once they are in the table); each planted defect is
// refused: an action with a free-text plan key, an action outside plans, a plan key on a link, a link without an href, a number in a part, an unknown look.
describe('task-466 T4 the new parts and the Daylight look', () => {
  const FOOT = { kind: 'footer', id: 'footer', parts: [{ role: 'link', content: 'footer.terms', href: '/terms' }, { role: 'legal', content: 'footer.legal' }] };
  const page = (): Json => ({
    sections: [
      { kind: 'prose', id: 'done', parts: [
        { role: 'mark', content: 'done.mark' },
        { role: 'title', content: 'done.title' },
        { role: 'paragraph', content: 'done.reports', value: 'trial_reports' },
        { role: 'item', content: 'done.plan', value: 'plan_name' },
        { role: 'link', content: 'done.back', href: '/subscribe' },
      ] },
      { kind: 'plans', id: 'plans', parts: [
        { role: 'name', content: 'plans.basic.name' },
        { role: 'price', content: 'plans.basic.price', value: 'price_basic' },
        { role: 'per', content: 'plans.per' },
        { role: 'tax', content: 'plans.tax' },
        { role: 'action', content: 'plans.basic.action', plan: 'basic' },
      ] },
      FOOT,
    ],
  });
  const withPage = (p: Json): Json => { const t = clone(TABLE); t.pages.web_t4 = { static: p }; return t; };
  // task-474 (FE-61, dated 2026-11-29): the page key look is retired, so the page here carries none (prior: look daylight).
  it('a page with a mark, a link, prose values and a plan action validates', () => {
    const t = withPage(page());
    expect([validate(t), validate.errors ?? null]).toEqual([true, null]);
  });
  it('the closed lists: prose gains link and mark, plans gains action, the plan key is basic | pro; the page has no look (FE-61)', () => {
    const roles = (k: string): string[] => SCHEMA.$defs[k].properties.parts.items.properties.role.enum;
    // task-468 (FE-60, RR-0547; dated 2026-11-28): prose gains action (the act key), tested in the task-468 T4 block below. Prior pin: the eight roles without action.
    // task-474 session 13 (RR-0586; help.html:316-336): + question (a hairline row link) and the contact form roles. Prior pin: the nine roles ending action.
    // task-474 session 18 (dated 2026-11-30; RR-0629 Q2 "build now"; checkout-return.html:293 .btn.p): + primary (a same-origin link drawn as the full-width
    // amber button, one per screen). Prior pin: the seventeen roles ending send.
    // session 18 Q2b (dated 2026-11-30; RR-0629 Q2; checkout-return.html:265 dl.rows): + fact (a label and its stored value, one ruled row). Prior pin: ending primary.
    expect(roles('prose')).toEqual(['title', 'heading', 'paragraph', 'item', 'retry', 'mailto', 'link', 'mark', 'action', 'question', 'select', 'option', 'email', 'message', 'placeholder', 'hint', 'send', 'primary', 'fact']);
    // task-474 (FE-62 N3, RR-0549; dated 2026-11-29): plans gains emphasis after intro (the offer line). Prior pin: the list without emphasis.
    expect(roles('plans')).toEqual(['heading', 'intro', 'emphasis', 'name', 'price', 'per', 'tax', 'tick', 'note', 'link', 'foot', 'action']);
    expect(SCHEMA.$defs.part.properties.plan).toEqual({ enum: ['basic', 'pro'] });
    // task-474 (FE-61, dated 2026-11-29): prior pin read look { enum: ['daylight'] }; the key is retired.
    expect(Object.keys(SCHEMA.$defs.page.properties)).toEqual(['sections']);
  });
  it('RED: each planted defect is refused', () => {
    const plants: Array<[string, (p: Json) => void]> = [
      ['an action with a free-text plan key', (p) => { p.sections[1].parts[4].plan = 'enterprise'; }],
      ['an action with no plan key', (p) => { delete p.sections[1].parts[4].plan; }],
      ['an action outside plans', (p) => { p.sections[0].parts.push({ role: 'action', content: 'x.y', plan: 'basic' }); }],
      ['a plan key on a link', (p) => { p.sections[0].parts[4].plan = 'basic'; }],
      ['an action with an href', (p) => { p.sections[1].parts[4].href = '/subscribe'; }],
      ['a link without an href', (p) => { delete p.sections[0].parts[4].href; }],
      ['a number in a part', (p) => { p.sections[0].parts[2].content = 9.99; }],
      ['a number as a value name', (p) => { p.sections[0].parts[2].value = 10; }],
      ['a mark without its glyph key', (p) => { delete p.sections[0].parts[0].content; }],
      ['a look of any value (FE-61: the key is retired)', (p) => { p.look = 'daylight'; }],
      ['a dark look', (p) => { p.look = 'dark'; }],
      ['a typed amount', (p) => { p.sections[1].parts[1].text = '$9.99'; }],
    ];
    for (const [why, f] of plants) { const p = page(); f(p); expect([why, validate(withPage(p))]).toEqual([why, false]); }
  });
});

// task-468 T4 (MF-52 · McWeb card 8; PLAN-468-v1 section 5 T4; FE-60, RR-0547 "1. approved - form button on web Account page", MORNING-DECISIONS.md:2830):
// the action part grows by one closed key. An action carries exactly one of plan (basic | pro, in a plans section; FE-59 unchanged) or act
// (sign_out | manage_plan | payment_methods | invoices, in a prose section); no other role carries either; an action never has an href.
describe('task-468 T4 the act key of the action part', () => {
  const FOOT = { kind: 'footer', id: 'footer', parts: [{ role: 'link', content: 'footer.terms', href: '/terms' }, { role: 'legal', content: 'footer.legal' }] };
  const page = (): Json => ({
    sections: [
      { kind: 'prose', id: 'plan', parts: [
        { role: 'heading', content: 'account.plan_heading' },
        { role: 'paragraph', content: 'account.count', value: 'count_line' },
        { role: 'action', content: 'account.manage_plan', act: 'manage_plan' },
        { role: 'action', content: 'account.payment_methods', act: 'payment_methods' },
        { role: 'action', content: 'account.invoices', act: 'invoices' },
        { role: 'action', content: 'account.logout', act: 'sign_out' },
      ] },
      { kind: 'plans', id: 'plans', parts: [
        { role: 'name', content: 'plans.basic.name' },
        { role: 'action', content: 'plans.basic.action', plan: 'basic' },
      ] },
      FOOT,
    ],
  });
  const withPage = (p: Json): Json => { const t = clone(TABLE); t.pages.web_t4b = { static: p }; return t; };
  it('a prose section with the four acts beside a plans section with a plan action validates', () => {
    expect([validate(withPage(page())), validate.errors ?? null]).toEqual([true, null]);
  });
  it('the closed lists: prose gains action; the act list is the four; the plan list is unchanged', () => {
    const roles = (k: string): string[] => SCHEMA.$defs[k].properties.parts.items.properties.role.enum;
    // task-474 session 13 (RR-0586; help.html:316-336): + question (a hairline row link) and the contact form roles. Prior pin: the nine roles ending action.
    // task-474 session 18 (dated 2026-11-30; RR-0629 Q2 "build now"; checkout-return.html:293 .btn.p): + primary (a same-origin link drawn as the full-width
    // amber button, one per screen). Prior pin: the seventeen roles ending send.
    // session 18 Q2b (dated 2026-11-30; RR-0629 Q2; checkout-return.html:265 dl.rows): + fact (a label and its stored value, one ruled row). Prior pin: ending primary.
    expect(roles('prose')).toEqual(['title', 'heading', 'paragraph', 'item', 'retry', 'mailto', 'link', 'mark', 'action', 'question', 'select', 'option', 'email', 'message', 'placeholder', 'hint', 'send', 'primary', 'fact']);
    // task-474 (FE-62 N3, RR-0549; dated 2026-11-29): plans gains emphasis after intro (the offer line). Prior pin: the list without emphasis.
    expect(roles('plans')).toEqual(['heading', 'intro', 'emphasis', 'name', 'price', 'per', 'tax', 'tick', 'note', 'link', 'foot', 'action']);
    // task-474 (N5, RR-0549; dated 2026-11-29): + delete_account, keep_account; prior pin the four of card 8.
    expect(SCHEMA.$defs.part.properties.act).toEqual({ enum: ['sign_out', 'manage_plan', 'payment_methods', 'invoices', 'delete_account', 'keep_account'] });
    expect(SCHEMA.$defs.part.properties.plan).toEqual({ enum: ['basic', 'pro'] });
  });
  it('RED: each planted defect is refused', () => {
    const plants: Array<[string, (p: Json) => void]> = [
      ['an action with both plan and act', (p) => { p.sections[0].parts[2].plan = 'basic'; }],
      ['an action with neither', (p) => { delete p.sections[0].parts[2].act; }],
      ['a plan action in a prose section', (p) => { p.sections[0].parts[2] = { role: 'action', content: 'x.y', plan: 'basic' }; }],
      ['an act in a plans section', (p) => { p.sections[1].parts[1] = { role: 'action', content: 'x.y', act: 'sign_out' }; }],
      ['an act outside the six', (p) => { p.sections[0].parts[5].act = 'reactivate'; }], // task-474 (dated 2026-11-29): delete_account and keep_account join the list (N5, RR-0549); prior plant 'an act outside the four' used delete_account
      ['an act on a paragraph', (p) => { p.sections[0].parts[1].act = 'sign_out'; }],
      ['an act on a footer link', (p) => { p.sections[2].parts[0].act = 'sign_out'; }],
      ['an act action with an href', (p) => { p.sections[0].parts[5].href = '/login'; }],
      ['a number in a part', (p) => { p.sections[0].parts[2].content = 9.99; }],
      ['an act written as free text', (p) => { p.sections[0].parts[5].act = 'Log out'; }],
    ];
    for (const [why, f] of plants) { const p = page(); f(p); expect([why, validate(withPage(p))]).toEqual([why, false]); }
  });
});

// task-474 McWeb card 9 (dated 2026-11-29; PLAN-474-v1 section 3 "The other pages" and T8; RR-0546 "All web is done in Daylight", RR-0533 the v8 mock
// is the design, RR-0541 "All the mocks are approved"): Help (frame 18) and Terms and Privacy (frame 19) carry the header (MaxBLD home and Log in,
// terms-privacy.html:262), the © row of the one footer (terms-privacy.html:268), and Terms and Privacy the Contents list (terms-privacy.html:265-266,
// each entry a link to its section) and "Back to contents" under each section (terms-privacy.html:267). A Contents entry is the section's own
// heading key (no new wording); a section is a prose section with an id, the anchor the entry names.
describe('task-474 T8 the plain pages to frames 18 and 19', () => {
  const PATHS: Record<string, string> = { web_terms: '/terms', web_privacy: '/privacy' };
  const frameProblems = (table: Json, content: Record<string, Record<string, string>>): string[] => {
    const out: string[] = [];
    for (const id of ['web_help', 'web_terms', 'web_privacy']) {
      const p = table.pages[id].static as Json;
      const top = p.sections[0];
      if (top?.kind !== 'hero' || JSON.stringify(top.parts) !== JSON.stringify([{ role: 'wordmark', content: 'nav.home', href: '/' }, { role: 'nav', content: 'nav.sign_in', href: '/login' }])) out.push(`${id}: no header (MaxBLD home, Log in)`);
      const foot = footerOf(p);
      if (JSON.stringify(foot?.parts.at(-1)) !== JSON.stringify({ role: 'copyright', content: 'footer.copyright' })) out.push(`${id}: no © row last in the footer`);
      if (content[id]?.['footer.copyright'] !== '© MaxBLD') out.push(`${id}: footer.copyright is not "© MaxBLD"`);
    }
    for (const [id, own] of Object.entries(PATHS)) {
      const p = table.pages[id].static as Json;
      const ids = p.sections.map((s: Json) => s.id as string);
      if (new Set(ids).size !== ids.length) out.push(`${id}: a section id repeats`);
      const numbered = p.sections.filter((s: Json) => s.kind === 'prose' && s.parts[0]?.role === 'heading' && s.id !== 'contents');
      const toc = p.sections.find((s: Json) => s.id === 'contents');
      if (toc === undefined || toc.kind !== 'prose') { out.push(`${id}: no Contents section`); continue; }
      if (JSON.stringify(toc.parts[0]) !== JSON.stringify({ role: 'heading', content: 'contents.heading' })) out.push(`${id}: the Contents heading is not first`);
      const entries = toc.parts.slice(1) as Json[];
      for (const e of entries) {
        const target = typeof e.href === 'string' && e.href.startsWith(`${own}#`) ? e.href.slice(own.length + 1) : null;
        const sec = p.sections.find((s: Json) => s.id === target);
        if (e.role !== 'link' || sec === undefined) out.push(`${id}: Contents entry ${JSON.stringify(e.href)} names no section of the page`);
        else if (sec.parts[0]?.content !== e.content) out.push(`${id}: Contents entry ${e.href} is not its section's heading`);
      }
      if (JSON.stringify(entries.map((e) => e.href)) !== JSON.stringify(numbered.map((s: Json) => `${own}#${s.id}`))) out.push(`${id}: Contents does not list every section in order`);
      for (const s of numbered) if (JSON.stringify(s.parts.at(-1)) !== JSON.stringify({ role: 'link', content: 'contents.back', href: `${own}#contents` })) out.push(`${id}: section ${s.id} does not end with Back to contents`);
      if (content[id]?.['contents.heading'] !== 'Contents' || content[id]?.['contents.back'] !== 'Back to contents') out.push(`${id}: the two Contents words are not the mock's`);
    }
    return out;
  };
  it('Help, Terms and Privacy carry the header, the © row and (Terms, Privacy) the Contents list with Back to contents; every entry names a section that exists', () => {
    expect(frameProblems(TABLE, STATIC_CONTENT as Record<string, Record<string, string>>)).toEqual([]);
    expect(validate(TABLE)).toBe(true);
  });
  it('a prose section is drawn with its id (the anchor a Contents entry names)', () => {
    const tree = staticWebTree(TABLE.pages.web_terms.static as StaticPage);
    const ids: string[] = [];
    const walk = (n: Json): void => { if (n.props?.component === 'section' && typeof n.props.id === 'string') ids.push(n.props.id); for (const c of n.children ?? []) if (c && typeof c === 'object' && 'component' in c) walk(c); };
    walk(tree as unknown as Json);
    expect(ids).toEqual(expect.arrayContaining(['terms', 'contents', ...(TABLE.pages.web_terms.static.sections as Json[]).filter((s) => s.kind === 'prose').map((s) => s.id as string)]));
  });
  it('RED (planted): a Contents link to an absent id and a page without the © row are each caught', () => {
    const t1 = clone(TABLE);
    const toc = (t1.pages.web_terms.static.sections as Json[]).find((s) => s.id === 'contents') as Json;
    toc.parts[1].href = '/terms#nowhere';
    expect(frameProblems(t1, STATIC_CONTENT as Record<string, Record<string, string>>)).toContain('web_terms: Contents entry "/terms#nowhere" names no section of the page');
    const t2 = clone(TABLE);
    footerOf(t2.pages.web_help.static).parts.pop();
    expect(frameProblems(t2, STATIC_CONTENT as Record<string, Record<string, string>>)).toContain('web_help: no © row last in the footer');
  });
});

// task-523 C5 (RR-0889, RR-0918 "the list bullets"): the body lists of web_terms and web_privacy show a disc marker in report-soft with a 24 px indent
// (the disc and the colour derived from the operator's words and the palette; the mock draws only the numbered Contents list, terms-privacy.html:226).
// The Contents list keeps its numbering.
describe('task-523 C5 the Terms and Privacy list bullets', () => {
  const lists = (n: { component: string; props: Record<string, unknown>; children: unknown[] }): Array<Record<string, unknown>> =>
    [...(n.component === 'List' ? [n.props] : []), ...n.children.flatMap((c) => (typeof c === 'object' && c !== null && 'component' in c ? lists(c as never) : []))];
  it('every body list of web_terms and web_privacy carries list-disc ps-6 marker:text-report-soft; the Contents list stays decimal', () => {
    for (const id of ['web_terms', 'web_privacy']) {
      const table = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'scripts/surfaces/_schema/static-page.json'), 'utf8')) as { pages: Record<string, Record<string, StaticPage>> };
      const ls = lists(staticWebTree(table.pages[id]!.static!) as never);
      const body = ls.filter((p) => !String(p.className).includes('list-decimal'));
      expect([id, body.length > 0, body.every((p) => String(p.className).split(/\s+/).filter((c) => ['list-disc', 'ps-6', 'marker:text-report-soft'].includes(c)).length === 3)]).toEqual([id, true, true]);
      expect([id, ls.some((p) => String(p.className).includes('list-decimal'))]).toEqual([id, true]);
    }
  });
});
