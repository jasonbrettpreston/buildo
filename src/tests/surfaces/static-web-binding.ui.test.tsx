// @vitest-environment jsdom
// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md §11b.5 (the first web consumer of STATIC: one planted-defect case and one render
//            smoke), §11b.2 (every declared state maps to a library state component), §0b item 11 (navigation is a route),
//            docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-33 (every displayed string from content), FE-31, FE-34 (closed kinds and
//            roles; a number throws), docs/specs/02-web-admin/33_web_admin_engineering_protocol.md section 9 (44 px).
//
// MF-46 stage C · the web STATIC render smoke (plan ~/Buildo-scratch/mcfrontend/MF-46/plan.md v3 §12 fold 13; operator D-2 (a) 2026-11-11). Cases:
//   (a) every committed STATIC web golden equals a fresh staticWebTree of its page and renders through the one provider (light, as the parcel-tool
//       layout, dated 2026-11-29 task-474 FE-61; it read dark before): no throw, no console error, every content string it names present, no raw ref left, the footer links are real <a href> routes;
//   (b) the error state's Try again runs the mount's retry (the boundary reset); with no retry given the button is disabled;
//   (c) RED: an unknown component, a missing content key, a number as content, an unknown section kind, a role outside its kind, a link with no
//       or an off-origin href, and an unknown action each throw.
//   (d) dated 2026-11-12 (MF-46 follow-up, Help & Support contact): with the inbox each topic is a real mailto link (the encoded label as the subject,
//       data-topic); with none the server's keepValued leaves them out; the prefill island adds the cleaned, encoded fragment values as the body of
//       the fragment topic's link only (a CR/LF bcc payload stays inside the body); RED: a mailto without its value, a topic outside the list, a
//       topic on a paragraph throw.
//   (e) dated 2026-11-24 (SEARCHFIX.3, task-451; H Q2 and H Q4, GROUNDER-QUESTIONS.md:75, :77; help.html and terms-privacy.html:262 "MaxBLD home -> /; Log in -> /login";
//       plan ruling 8.5: both states of the error page): every plain page draws the header with the links / "MaxBLD" and /login "Log in" and keeps the
//       narrow column; RED: a title-less hero with any other part still throws.
//   (g) dated 2026-11-28 (task-468, MF-52 · McWeb card 8; T5; FE-60, RR-0547 "1. approved - form button on web Account page", MORNING-DECISIONS.md:2830):
//       an act part is a form with one submit button that posts no field, bound by name to the mount's server action; a missing action throws;
//       every control is lg (44 px); RED: a link drawn for an act, an act with a plan key. Dated 2026-11-29 (task-474, MF-100 · McWeb card 9; PLAN-474-v1
//       T3 and T12; FE-61, RR-0546 "Every web or app page is in Dayligtht - no confusion"): the page key look is retired: every page draws the one
//       Daylight table, a page carrying look of any value throws, and an act is drawn in a prose section of any page (the Daylight-only throw is gone).
//   (h) dated 2026-11-30 (task-474 session 13; RR-0586 "Help page questions and contact form built now as drawn; the server part that sends comes
//       later", WALK-FINDINGS-20261130.md:10; Small Pages v8 help.html:316-336, frame 4 Signed out): the help page has no lead sentence; Common
//       questions is four hairline rows (real links to /help#...); Contact us is one form: Topic (a native select, name subject: General, Wrong
//       address or lot, Billing), Your email (its hint under it), Message (name body, its placeholder), Send message, then "We reply by email.".
//       Send does what the page did before: with the inbox the form is a mail link (method get to mailto:<inbox>, subject and body); nothing is
//       posted to a server; with no inbox the form is drawn and Send is disabled. The prefill fills the topic and the message. RED: an option
//       outside a select, a placeholder after a select, a form with no Send, an option topic outside the list throw.
//       Dated 2026-11-30 (task-474 session 15; RR-0589 item 2, operator "2. No" to "should Send message open the person's email until the server
//       part exists", MORNING-DECISIONS.md:3039-3041): Send never opens the person's email. The form has no mail action (no action, no method)
//       and Send is a disabled submit (the native disabled state), whether or not the inbox is set, until the server send exists (task-476).
//       The sentence "Send does what the page did before: with the inbox the form is a mail link (method get to mailto:<inbox>, subject and
//       body)" above is the prior text, kept; it no longer holds.
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { createElement as h, type ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { AdminMantineProvider } from '../../components/surfaces/web/AdminMantineProvider';
import { StaticBinding, staticWebTree, type StaticNode, type StaticPage } from '../../components/surfaces/web/StaticBinding';
import { keepValued, STATIC_CONTENT, staticPage } from '../../lib/surfaces/maxbld-static';
import { cleanValue, HelpPrefill, PREFILL_MAX } from '../../app/(maxbld)/parcel-tool/(static)/help/HelpPrefill';

type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- golden JSON
const ROOT = process.cwd();
const GROOT = path.join(ROOT, 'src/tests/fixtures/surfaces');
// MF-76 (dated 2026-11-11): the landing's goldens need its server values and report views; they are rendered by src/tests/surfaces/web-landing.ui.test.tsx
// (the same render smoke, FE-33, with a fixture of the declared reads), so this file keeps the plain pages.
// task-466 McWeb card 7 (dated 2026-11-28; PLAN-466-v1 T9; RR-0541): the three plans pages need their server values and the plan action; they are rendered by src/tests/surfaces/web-subscribe.ui.test.tsx.
// task-468 McWeb card 8 (dated 2026-11-28; PLAN-468-v1 T8; RR-0547): web_account needs its server values and the four act actions; its goldens are rendered in block (g) below.
// task-474 (dated 2026-11-29): + web_account_delete (its goldens render in (g3)).
const IDS = Object.keys(STATIC_CONTENT).filter((id) => !['web_landing', 'web_plans', 'web_checkout_success', 'web_checkout_cancel', 'web_account', 'web_account_delete'].includes(id));
const GOLDENS: Json[] = IDS.flatMap((id) => fs.readdirSync(path.join(GROOT, id)).filter((f) => f.endsWith('.web.json')).sort()
  .map((f) => JSON.parse(fs.readFileSync(path.join(GROOT, id, f), 'utf8')) as Json));
const provided = (el: ReactElement): ReactElement => h(AdminMantineProvider, { scheme: 'light', children: el });
const decode = (s: string): string => s.replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&');
// MF-46 follow-up (dated 2026-11-12): a reserved test domain, joined at run time so no address is ever written into the repo (the inbox is a setting).
const INBOX = ['support', 'example.invalid'].join('@');
const ssr = (tree: StaticNode, content: Record<string, string>, extra: Json = {}): string => decode(renderToStaticMarkup(provided(h(StaticBinding, { tree, content, values: { support_inbox: INBOX }, ...extra }))));
const clone = <T,>(x: T): T => JSON.parse(JSON.stringify(x)) as T;

// Console errors a library prints during a render that are not defects of the binding. Empty today: any entry needs a comment naming why.
const CONSOLE_ALLOW: RegExp[] = [];
beforeAll(() => {
  Object.defineProperty(window, 'matchMedia', { writable: true, value: (q: string) => ({ matches: false, media: q, onchange: null, addListener: () => undefined, removeListener: () => undefined, addEventListener: () => undefined, removeEventListener: () => undefined, dispatchEvent: () => false }) });
  if (!('ResizeObserver' in globalThis)) Object.defineProperty(globalThis, 'ResizeObserver', { writable: true, value: class { observe(): void { /* jsdom stub */ } unobserve(): void { /* jsdom stub */ } disconnect(): void { /* jsdom stub */ } } });
});
let errors: string[] = [];
beforeEach(() => {
  errors = [];
  vi.spyOn(console, 'error').mockImplementation((...a: unknown[]) => { const m = a.map(String).join(' '); if (!CONSOLE_ALLOW.some((r) => r.test(m))) errors.push(m); });
});
afterEach(() => { vi.restoreAllMocks(); cleanup(); });

const refsOf = (n: unknown): string[] => {
  if (Array.isArray(n)) return n.flatMap(refsOf);
  if (n === null || typeof n !== 'object') return [];
  const o = n as Json;
  if (Object.keys(o).length === 1 && typeof o.content === 'string') return [o.content];
  return Object.values(o).flatMap(refsOf);
};

describe('(a) every STATIC web golden renders', () => {
  it('5 goldens (help, terms, privacy static; the error page error and miss): equal to a fresh tree, rendered, every string present, no raw ref, no console error', () => {
    expect(GOLDENS.map((g) => `${g.surface}/${g.state}`)).toEqual(['web_help/static', 'web_terms/static', 'web_privacy/static', 'web_maxbld_error/error', 'web_maxbld_error/miss']);
    for (const g of GOLDENS) {
      const { page, content } = staticPage(g.surface, g.state);
      expect(staticWebTree(page)).toEqual(g.props);
      const html = ssr(g.props as StaticNode, content, { actions: { retry: () => undefined } });
      for (const k of refsOf(g.props)) expect([g.surface, k, html.includes(content[k] as string)]).toEqual([g.surface, k, true]);
      expect(html).not.toMatch(/\{"content"/);
      for (const href of ['/terms', '/privacy', '/help']) expect([g.surface, href, html.includes(`href="${href}"`)]).toEqual([g.surface, href, true]);
      expect(html).toMatch(/<main[^>]*data-testid="static-page"/);
      expect(html).toMatch(/<footer[^>]*data-testid="static-footer"/);
    }
    expect(errors).toEqual([]);
  });
  it('a page has one h1 (the title) and its section headings are h2', () => {
    const { page, content } = staticPage('web_terms', 'static');
    const html = ssr(staticWebTree(page), content);
    expect(html.match(/<h1\b/g)).toHaveLength(1);
    expect((html.match(/<h2\b/g) ?? []).length).toBeGreaterThan(1);
    expect(html).toMatch(/<ul\b/);
  });
});

describe('(b) the one action', () => {
  it('Try again runs the mount retry; without a retry the button is disabled', () => {
    const { page, content } = staticPage('web_maxbld_error', 'error');
    const retry = vi.fn();
    render(provided(h(StaticBinding, { tree: staticWebTree(page), content, actions: { retry } })));
    fireEvent.click(screen.getByTestId('static-retry'));
    expect(retry).toHaveBeenCalledTimes(1);
    cleanup();
    render(provided(h(StaticBinding, { tree: staticWebTree(page), content })));
    expect((screen.getByTestId('static-retry') as HTMLButtonElement).disabled).toBe(true);
  });
});

describe('(c) RED: planted defects throw', () => {
  // SEARCHFIX.3 (task-451, dated 2026-11-24): web_help gains the header section first (H Q2), so its prose and footer move from sections[0], [1] to [1], [2].
  const base = (): { page: StaticPage; content: Record<string, string> } => clone(staticPage('web_help', 'static'));
  it('an unknown component and an unknown action throw at render', () => {
    const { page, content } = base();
    const tree = staticWebTree(page);
    const bad = clone(tree);
    (bad.children[0] as StaticNode).component = 'Card';
    expect(() => ssr(bad, content)).toThrow('StaticBinding: unmapped component "Card"');
    const act = staticWebTree(clone(staticPage('web_maxbld_error', 'error')).page);
    // SEARCHFIX.3 (task-451, dated 2026-11-24): the error page opens with the header section (H Q4, ruling 8.5), so its prose moves from children[0] to [1].
    // task-474 walk fix step 1 (RR-0583; dated 2026-11-30): the page is [bar, container > column, footer band]; the prose is the column's first section. Prior: (act.children[0]).children[1].
    const prose = ((act.children[1] as StaticNode).children[0] as StaticNode).children[0] as StaticNode;
    (prose.children[2] as StaticNode).props.onClick = { action: 'push', route: '/x' };
    expect(() => ssr(act, STATIC_CONTENT.web_maxbld_error as Record<string, string>)).toThrow('StaticBinding: unknown action');
  });
  it('a missing content key and a number as a content value throw at render (FE-05: a number is never shown)', () => {
    const { page, content } = base();
    const tree = staticWebTree(page);
    const missing = { ...content };
    // task-474 session 13 (RR-0586): the lead sentence help.intro is gone (help.html:316 draws none); the planted key is the title. Prior: help.intro.
    delete missing['help.title'];
    expect(() => ssr(tree, missing)).toThrow('StaticBinding: unknown content key "help.title"');
    expect(() => ssr(tree, { ...content, 'help.title': 9.99 as unknown as string })).toThrow('StaticBinding: content "help.title" is not a string');
  });
  it('a number as a part content, an unknown kind, a role outside its kind, a link with no href or an off-origin href throw in the tree', () => {
    const plant = (f: (p: Json) => void): (() => StaticNode) => { const { page } = base(); f(page as unknown as Json); return () => staticWebTree(page); };
    // task-474 session 15 RR-0620 item 2 (dated 2026-11-30): the help section is the title alone, so the plants on it use parts[0]; prior parts[1].
    expect(plant((p) => { p.sections[1].parts[0].content = 9.99; })).toThrow('is not a content key');
    // MF-76 (dated 2026-11-11): hero is a landing kind now; the planted unknown kind is one no row has added.
    expect(plant((p) => { p.sections[1].kind = 'banner'; })).toThrow('unknown section kind "banner"');
    // task-466 (dated 2026-11-28; RR-0541 "New parts. Approved"): `link` is a prose role now, so the planted role outside its kind is `cta` (a hero role).
    expect(plant((p) => { p.sections[1].parts[0].role = 'cta'; p.sections[1].parts[0].href = '/help'; })).toThrow('role "cta" is not a prose role');
    // task-474 walk fix step 1 (RR-0583; dated 2026-11-30): the footer starts with the legal line now, so the planted link is parts[1]; prior parts[0].
    expect(plant((p) => { delete p.sections[2].parts[1].href; })).toThrow('href undefined is not allowed here');
    expect(plant((p) => { p.sections[2].parts[1].href = '//evil.com'; })).toThrow('href "//evil.com" is not allowed here');
    expect(plant((p) => { p.sections[2].parts[0].href = 'https://evil.com'; })).toThrow('is not allowed here');
    expect(plant((p) => { p.sections[1].parts[0].href = '/help'; })).toThrow('href "/help" is not allowed here');
    expect(plant((p) => { p.sections[1].extra = 1; })).toThrow('unknown key "extra"');
    expect(plant((p) => { p.sections = []; })).toThrow('at least one section');
  });
});

describe('(d) the Help & Support mail links (MF-46 follow-up, dated 2026-11-12)', () => {
  // task-474 session 15 (dated 2026-11-30; RR-0620 item 2, operator "2. yes": the six older Help topic mail links come off): the Help page carries no mail link, with or without the inbox; the mailto role stays in the contract and is tested on a planted part.
  // Prior first test: 'with the inbox: one real mailto link per topic, the encoded label as the subject; with none: no link, the page still renders'.
  const withLink = (page: StaticPage): StaticPage => { const p = clone(page) as unknown as Json; p.sections[1].parts.push({ role: 'mailto', content: 'help.title', topic: 'general', value: 'support_inbox' }); return p as unknown as StaticPage; };
  it('the Help page has no mail link and no help.mailto content, with or without the inbox; the page still renders', () => {
    const { page, content } = staticPage('web_help', 'static');
    const html = ssr(staticWebTree(page), content);
    expect([html.includes('mailto:'), html.includes('data-topic='), Object.keys(content).some((k) => k.startsWith('help.mailto.'))]).toEqual([false, false, false]);
    expect(ssr(staticWebTree(withLink(page)), content)).toContain(`href="mailto:${INBOX}?subject=${encodeURIComponent(content['help.title'] as string)}" data-topic="general"`);
    const none = ssr(staticWebTree(keepValued(page, {})), content, { values: {} });
    expect([none.includes('mailto:'), none.includes(content['help.title'] as string)]).toEqual([false, true]);
    expect(errors).toEqual([]);
  });
  // task-474 session 15 (dated 2026-11-30; RR-0620 item 2, operator "2. yes": the six older Help topic mail links come off): no mail link to prefill; the cleaned values fill the form's message and the topic picks its option (Prior: the fragment topic link's body).
  it('the prefill: the fragment values, cleaned, fill the message; no mail link exists to carry them', () => {
    const { page, content } = staticPage('web_help', 'static');
    window.location.hash = `#topic=wrong-lot&q=${encodeURIComponent('1 Main St\r\nbcc: x')}&parcel=${encodeURIComponent('&cc=y')}`;
    const { container } = render(provided(h('div', null, h(StaticBinding, { tree: staticWebTree(page), content, values: { support_inbox: INBOX } }), h(HelpPrefill))));
    expect(container.querySelectorAll('a[href^="mailto:"], a[data-topic]').length).toBe(0);
    expect((container.querySelector('textarea[name="body"]') as HTMLTextAreaElement).value).toBe('1 Main St bcc: x\n&cc=y');
    expect((container.querySelector('select[data-topics]') as HTMLSelectElement).value).toBe(content['help.form.topic.wrong_lot']);
    expect([cleanValue('a\u0000b\u007f\u0085c'), cleanValue('x'.repeat(PREFILL_MAX + 9)).length, cleanValue(null)]).toEqual(['a b c', PREFILL_MAX, '']);
    window.location.hash = '';
  });
  it('RED: a mailto without its value throws at render; a topic outside the list or on a paragraph throws in the tree', () => {
    // task-474 session 15 (dated 2026-11-30; RR-0620 item 2, operator "2. yes": the six older Help topic mail links come off): planted on the pushed mailto part (parts[1]); prior: the page's own parts[2].
    const { page: real, content } = staticPage('web_help', 'static');
    const page = withLink(real);
    expect(() => ssr(staticWebTree(page), content, { values: {} })).toThrow('StaticBinding: no server value "support_inbox"');
    const plant = (f: (p: Json) => void): (() => StaticNode) => { const p = clone(page) as unknown as Json; f(p); return () => staticWebTree(p as unknown as StaticPage); };
    expect(plant((p) => { p.sections[1].parts[1].topic = 'sales'; })).toThrow('a mailto has a listed topic');
    // task-474 session 13: parts[1] is a mailto now (the lead sentence is gone), so the planted topic is on the title. Prior: parts[1].
    expect(plant((p) => { p.sections[1].parts[0].topic = 'general'; })).toThrow('no other part has a topic');
    expect(plant((p) => { p.sections[1].parts[1].value = 'other'; })).toThrow('a mailto has a listed topic and the read support_inbox');
  });
});

describe('(e) the plain pages carry the header links (SEARCHFIX.3 H Q2, H Q4; task-451)', () => {
  const PLAIN: Array<[string, string]> = [['web_help', 'static'], ['web_terms', 'static'], ['web_privacy', 'static'], ['web_maxbld_error', 'error'], ['web_maxbld_error', 'miss']];
  it.each(PLAIN)('%s %s: a <header> with / "MaxBLD" and /login "Log in", before the page content; the narrow column is kept', (id, state) => {
    const { page, content } = staticPage(id, state);
    const html = ssr(staticWebTree(page), content, { actions: { retry: () => undefined } });
    const header = /<header\b[^>]*>([\s\S]*?)<\/header>/.exec(html);
    expect(header).not.toBeNull();
    // task-474 (dated 2026-11-29; FE-61 dated note; v8 help.html "Max<b>BLD</b>"): the wordmark is two-tone, BLD in report-wordmark. Prior pin: the plain text MaxBLD inside the link.
    expect(header![1]).toMatch(/<a\b[^>]*href="\/"[^>]*>[\s\S]*?Max<span[^>]*text-report-wordmark[^>]*>BLD<\/span>[\s\S]*?<\/a>/);
    expect(header![1]).toMatch(/<a\b[^>]*href="\/login"[^>]*>[\s\S]*?Log in[\s\S]*?<\/a>/);
    expect([content['nav.home'], content['nav.sign_in']]).toEqual(['MaxBLD', 'Log in']);
    expect(html.indexOf('<header')).toBeLessThan(html.indexOf('data-testid="static-footer"'));
    expect(html).toMatch(/max-w-\[(608|768)px\]/); // task-474 walk fix step 1 (RR-0583; dated 2026-11-30): the v8 608 column, 768 with Contents; prior 'max-w-2xl'
    expect(html).not.toContain('max-w-6xl');
    expect(html.match(/<h1\b/g)?.length ?? 0).toBeLessThanOrEqual(1);
    expect(errors).toEqual([]);
  });
  it('RED: a title-less hero with a tagline (or any part but the wordmark and nav) still throws', () => {
    const { page } = clone(staticPage('web_help', 'static'));
    (page.sections[0] as unknown as Json).parts.push({ role: 'tagline', content: 'help.intro' });
    expect(() => staticWebTree(page)).toThrow('a hero has a title');
  });
});

// task-466 T5 (MF-86 · McWeb card 7; PLAN-466-v1 section 5 T5; RR-0541 "Daylight only ... New parts. Approved", MORNING-DECISIONS.md:2791): the four
// new parts and the Daylight look, on a page built here (the plans pages render in web-subscribe.ui.test.tsx). `action` is a form whose one submit
// button carries the closed plan key (name plan, value basic) to the mount's choosePlan, with no click handler; `link` is a real link; the mark is
// aria-hidden; a prose value fills its one slot; every control is lg (44 px); a Daylight page draws the report tokens on its screen and on every text
// part, and nothing of the dark table; a page with no look is drawn as before (the plain pages' goldens of (a) are unchanged).
describe('(f) task-466 the new parts and the Daylight look', () => {
  const CONTENT: Record<string, string> = {
    'done.mark': '✓', 'done.title': 'Your trial has started', 'done.reports': 'You have {value} reports in your free trial.', 'done.back': 'Back to plans',
    'plans.basic.name': 'Basic', 'plans.basic.price': '{value}', 'plans.per': '/ month', 'plans.tax': 'CAD, plus HST', 'plans.basic.action': 'Choose Basic',
    'footer.terms': 'Terms of Service', 'footer.legal': 'This is an estimate.', 'nav.home': 'MaxBLD',
  };
  const page = (): StaticPage => ({
    sections: [
      { kind: 'hero', id: 'top', parts: [{ role: 'wordmark', content: 'nav.home', href: '/' }] },
      { kind: 'prose', id: 'done', parts: [
        { role: 'mark', content: 'done.mark' },
        { role: 'title', content: 'done.title' },
        { role: 'paragraph', content: 'done.reports', value: 'trial_reports' },
        { role: 'link', content: 'done.back', href: '/subscribe' },
      ] },
      { kind: 'plans', id: 'plans', parts: [
        { role: 'name', content: 'plans.basic.name' },
        { role: 'price', content: 'plans.basic.price', value: 'price_basic' },
        { role: 'per', content: 'plans.per' },
        { role: 'tax', content: 'plans.tax' },
        { role: 'action', content: 'plans.basic.action', plan: 'basic' },
      ] },
      { kind: 'footer', id: 'footer', parts: [{ role: 'link', content: 'footer.terms', href: '/terms' }, { role: 'legal', content: 'footer.legal' }] },
    ],
  } as unknown as StaticPage);
  const VALUES = { trial_reports: '10', price_basic: '$9.99' };
  const choosePlan = async (_f: FormData): Promise<void> => undefined;
  const nodes = (n: StaticNode): StaticNode[] => [n, ...n.children.flatMap((c) => ('component' in c ? nodes(c as StaticNode) : []))];
  /** The Daylight check: the screen carries the page token; every text-bearing node carries a report-* text colour; nothing of the dark table. */
  const daylightProblems = (tree: StaticNode): string[] => {
    const out: string[] = [];
    if (!String(tree.props.className).includes('bg-report-page')) out.push('the screen is not bg-report-page');
    for (const n of nodes(tree)) {
      const cls = String(n.props.className ?? '');
      if (/zinc|bg-zinc-950/.test(cls)) out.push(`${n.component} ${String(n.props.key)}: a dark class "${cls}"`);
      if (['Text', 'Title', 'ListItem', 'Button'].includes(n.component) && !/\btext-report-[a-z-]+\b/.test(cls)) out.push(`${n.component} ${String(n.props.key)}: no report-* text colour`);
    }
    return out;
  };
  /** The action check on the html: one form per action, its one submit button named plan with the key; no onclick; never a link. */
  const actionProblems = (html: string): string[] => {
    const out: string[] = [];
    const form = /<form\b[^>]*data-testid="static-action-basic"[^>]*>([\s\S]*?)<\/form>/.exec(html);
    if (!form) return ['no form for the action'];
    const buttons = form[1]!.match(/<button\b[^>]*>/g) ?? [];
    if (buttons.length !== 1) out.push(`${buttons.length} buttons in the form`);
    if (!/type="submit"/.test(buttons[0] ?? '') || !/name="plan"/.test(buttons[0] ?? '') || !/value="basic"/.test(buttons[0] ?? '')) out.push('the button does not submit plan=basic');
    if (/onclick/i.test(form[0])) out.push('a click handler on the action');
    if (/<a\b/.test(form[1]!)) out.push('a link drawn for an action');
    return out;
  };

  it('action: a form with one submit button carrying plan=basic, no click handler; bound to the mount choosePlan', () => {
    const tree = staticWebTree(page());
    const form = nodes(tree).find((n) => n.props.testID === 'static-action-basic');
    expect(form?.props.submit).toEqual({ action: 'choosePlan' });
    render(provided(h(StaticBinding, { tree, content: CONTENT, values: VALUES, actions: { choosePlan } })));
    const el = screen.getByTestId('static-action-basic');
    expect(el.tagName).toBe('FORM');
    const buttons = el.querySelectorAll('button');
    expect(buttons).toHaveLength(1);
    expect([buttons[0]!.getAttribute('type'), buttons[0]!.getAttribute('name'), buttons[0]!.getAttribute('value'), buttons[0]!.textContent]).toEqual(['submit', 'plan', 'basic', 'Choose Basic']);
    expect(el.querySelectorAll('input')).toHaveLength(0);
    expect(errors).toEqual([]);
  });
  it('action without the mount choosePlan throws at render (never a dead button)', () => {
    expect(() => ssr(staticWebTree(page()), CONTENT, { values: VALUES })).toThrow('StaticBinding: no choosePlan action');
  });
  it('link is a real <a href>; the mark is aria-hidden; a prose value fills its one slot', () => {
    render(provided(h(StaticBinding, { tree: staticWebTree(page()), content: CONTENT, values: VALUES, actions: { choosePlan } })));
    const link = screen.getByText('Back to plans').closest('a');
    expect(link?.getAttribute('href')).toBe('/subscribe');
    const mark = screen.getByTestId('static-mark');
    expect(mark.getAttribute('aria-hidden')).toBe('true');
    expect(screen.getByText('You have 10 reports in your free trial.')).toBeDefined();
    expect(screen.getByText('$9.99')).toBeDefined();
  });
  it('a prose value without its server value throws (the server leaves the part out); a prose value is never a number', () => {
    expect(() => ssr(staticWebTree(page()), CONTENT, { values: { price_basic: '$9.99' }, actions: { choosePlan } })).toThrow('no server value "trial_reports"');
    const p = clone(page()) as unknown as Json;
    p.sections[1].parts[2].value = 10;
    expect(() => staticWebTree(p as unknown as StaticPage)).toThrow('is not a declared read name');
  });
  it('every control is lg (44 px: bindings.json touch_targets.web.Button)', () => {
    for (const n of nodes(staticWebTree(page())).filter((x) => x.component === 'Button')) expect([n.props.key, n.props.size]).toEqual([n.props.key, 'lg']);
  });
  it('the Daylight page: the report tokens on the screen and on every text part, nothing of the dark table; html carries bg-report-page', () => {
    const tree = staticWebTree(page());
    expect(daylightProblems(tree)).toEqual([]);
    const html = ssr(tree, CONTENT, { values: VALUES, actions: { choosePlan } });
    expect(html).toMatch(/<main[^>]*class="[^"]*bg-report-page/);
    expect(html).not.toContain('bg-zinc-950');
    expect(actionProblems(html)).toEqual([]);
  });
  // task-474 (FE-61): the prior case read "a page with no look is drawn with the dark table"; the dark table is gone, so every page is Daylight.
  it('every page draws the one Daylight table: the plain help page carries bg-report-page and report-* text colours, nothing of a dark class', () => {
    const tree = staticWebTree(page());
    expect(String(tree.props.className)).toBe('min-h-screen w-full gap-0 bg-report-page text-report-ink'); // task-474 walk fix step 1 (RR-0583; dated 2026-11-30): + gap-0 (the bar, column and band touch)
    const help = staticWebTree(staticPage('web_help', 'static').page);
    expect(String(help.props.className)).toBe('min-h-screen w-full gap-0 bg-report-page text-report-ink'); // task-474 walk fix step 1: + gap-0
    expect(daylightProblems(help)).toEqual([]);
    expect(JSON.stringify(help)).not.toMatch(/zinc-|amber-500|text-white|bg-black/);
  });
  it('RED (planted): a link drawn for an action and a Daylight page drawn with bg-zinc-950 are caught; a page carrying look, of any value, and a plan key on a link throw', () => {
    const html = ssr(staticWebTree(page()), CONTENT, { values: VALUES, actions: { choosePlan } });
    const planted = html.replace(/(<form\b[^>]*data-testid="static-action-basic"[^>]*>)/, '$1<a href="/signup?plan=basic">Choose Basic</a>');
    expect(actionProblems(planted)).toContain('a link drawn for an action');
    const dark = clone(staticWebTree(page()));
    dark.props.className = 'min-h-screen w-full bg-zinc-950';
    expect(daylightProblems(dark)).toEqual(expect.arrayContaining(['the screen is not bg-report-page']));
    // task-474 (FE-61): a page carrying look, of any value, is refused (the key is retired).
    for (const v of ['dark', 'daylight']) {
      const look = clone(page()) as unknown as Json;
      look.look = v;
      expect(() => staticWebTree(look as unknown as StaticPage)).toThrow('a page is { sections: [...] }');
    }
    const onLink = clone(page()) as unknown as Json;
    onLink.sections[1].parts[3].plan = 'basic';
    expect(() => staticWebTree(onLink as unknown as StaticPage)).toThrow('a plan key');
    const free = clone(page()) as unknown as Json;
    free.sections[2].parts[4].plan = 'enterprise';
    expect(() => staticWebTree(free as unknown as StaticPage)).toThrow('a plan key');
  });
});

describe('(g) task-468 the act form buttons (FE-60)', () => {
  const CONTENT: Record<string, string> = {
    'account.title': 'Account', 'account.reports_used': 'Reports used', 'account.manage_plan': 'Manage plan', 'account.payment_methods': 'Payment methods',
    'account.invoices': 'Invoices', 'account.logout': 'Log out', 'account.delete_account': 'Delete account', 'account.keep_account': 'Keep my account', 'plans.basic.name': 'Basic', 'plans.basic.action': 'Choose Basic',
    'footer.terms': 'Terms of Service', 'footer.legal': 'This is an estimate.', 'nav.home': 'MaxBLD',
  };
  const ACTS = [['manage_plan', 'managePlan', 'Manage plan'], ['payment_methods', 'paymentMethods', 'Payment methods'], ['invoices', 'invoices', 'Invoices'], ['sign_out', 'signOut', 'Log out'],
    // task-474 (MF-100, N5, RR-0549; dated 2026-11-29): + the two acts of web delete; prior list the four of card 8.
    ['delete_account', 'deleteAccount', 'Delete account'], ['keep_account', 'keepAccount', 'Keep my account']] as const;
  const page = (): StaticPage => ({
    sections: [
      { kind: 'hero', id: 'top', parts: [{ role: 'wordmark', content: 'nav.home', href: '/' }] },
      { kind: 'prose', id: 'plan', parts: [
        { role: 'title', content: 'account.title' },
        { role: 'fact', content: 'account.reports_used', value: 'reports_used' }, // task-523 (C4): a fact row (prior: the paragraph account.count on count_line)
        ...ACTS.map(([act, , ]) => ({ role: 'action', content: `account.${act === 'sign_out' ? 'logout' : act}`, act })),
      ] },
      { kind: 'plans', id: 'plans', parts: [{ role: 'name', content: 'plans.basic.name' }, { role: 'action', content: 'plans.basic.action', plan: 'basic' }] },
      { kind: 'footer', id: 'footer', parts: [{ role: 'link', content: 'footer.terms', href: '/terms' }, { role: 'legal', content: 'footer.legal' }] },
    ],
  } as unknown as StaticPage);
  const VALUES = { reports_used: '4 of 10' }; // task-523 (C4): prior { count_line: '4 of 10 reports used' }
  const fn = async (): Promise<void> => undefined;
  const ACTIONS = { signOut: fn, managePlan: fn, paymentMethods: fn, invoices: fn, deleteAccount: fn, keepAccount: fn, choosePlan: async (_f: FormData): Promise<void> => undefined };
  const nodes = (n: StaticNode): StaticNode[] => [n, ...n.children.flatMap((c) => ('component' in c ? nodes(c as StaticNode) : []))];
  /** The act check on the html: one form per act, one submit button, no field posted (no name, no value, no input), no click handler, never a link. */
  const actProblems = (html: string, act: string): string[] => {
    const form = new RegExp(`<form\\b[^>]*data-testid="static-act-${act}"[^>]*>([\\s\\S]*?)</form>`).exec(html);
    if (!form) return [`no form for ${act}`];
    const out: string[] = [];
    const buttons = form[1]?.match(/<button\b[^>]*>/g) ?? [];
    if (buttons.length !== 1) out.push(`${buttons.length} buttons in the form`);
    if (!/type="submit"/.test(buttons[0] ?? '')) out.push('the button does not submit');
    if (/\bname=|\bvalue=/.test(buttons[0] ?? '') || /<input\b/.test(form[1] ?? '')) out.push('a field is posted');
    if (/onclick/i.test(form[0])) out.push('a click handler on the act');
    if (/<a\b/.test(form[1] ?? '')) out.push('a link drawn for an act');
    return out;
  };

  it('each act is a form bound to the mount action of its name, with one submit button posting no field and no click handler', () => {
    const tree = staticWebTree(page());
    for (const [act, name] of ACTS) expect(nodes(tree).find((n) => n.props.testID === `static-act-${act}`)?.props.submit).toEqual({ action: name });
    render(provided(h(StaticBinding, { tree, content: CONTENT, values: VALUES, actions: ACTIONS })));
    for (const [act, , label] of ACTS) {
      const el = screen.getByTestId(`static-act-${act}`);
      expect(el.tagName).toBe('FORM');
      const buttons = el.querySelectorAll('button');
      expect(buttons).toHaveLength(1);
      expect([buttons[0]?.getAttribute('type'), buttons[0]?.getAttribute('name'), buttons[0]?.getAttribute('value'), buttons[0]?.textContent]).toEqual(['submit', null, null, label]);
      expect(el.querySelectorAll('input')).toHaveLength(0);
    }
    const html = ssr(tree, CONTENT, { values: VALUES, actions: ACTIONS });
    for (const [act] of ACTS) expect([act, actProblems(html, act)]).toEqual([act, []]);
    expect(screen.getByText('4 of 10')).toBeDefined();
    expect(errors).toEqual([]);
  });
  // task-523 (the Account commit, C4; account.html:398-401 the billing rows; RR-0547 the four acts): Manage plan, Payment methods and Invoices are
  // full-width rows with the down chevron turned right inside their one submit button; Log out, Delete and Keep draw no chevron.
  it('the billing acts carry the rotated chevron inside their one submit button; the other acts carry none', () => {
    const tree = staticWebTree(page());
    for (const [act] of ACTS) {
      const b = nodes(tree).find((n) => n.props.testID === `static-act-${act}-button`)!;
      const icon = nodes(b).find((n) => n.component === 'Icon');
      const billing = ['manage_plan', 'payment_methods', 'invoices'].includes(act);
      expect([act, icon?.props.name, String(icon?.props.className ?? '').includes('-rotate-90')]).toEqual([act, billing ? 'chevron' : undefined, billing]);
    }
    const html = ssr(tree, CONTENT, { values: VALUES, actions: ACTIONS });
    for (const [act] of ACTS) expect([act, actProblems(html, act)]).toEqual([act, []]);
  });
  it('the plan action beside it still renders as card 7 built it (plan=basic to choosePlan)', () => {
    render(provided(h(StaticBinding, { tree: staticWebTree(page()), content: CONTENT, values: VALUES, actions: ACTIONS })));
    const b = screen.getByTestId('static-action-basic').querySelector('button');
    expect([b?.getAttribute('name'), b?.getAttribute('value')]).toEqual(['plan', 'basic']);
  });
  it('a tree naming an action the mount did not pass throws (never a dead button)', () => {
    for (const [, name] of ACTS) {
      const partial: Record<string, unknown> = { ...ACTIONS };
      delete partial[name];
      expect(() => ssr(staticWebTree(page()), CONTENT, { values: VALUES, actions: partial })).toThrow(`no ${name} action`);
    }
  });
  it('every control is lg (44 px: bindings.json touch_targets.web.Button); the Daylight tokens on every act button', () => {
    for (const n of nodes(staticWebTree(page())).filter((x) => x.component === 'Button')) {
      expect([n.props.key, n.props.size]).toEqual([n.props.key, 'lg']);
      expect(String(n.props.className)).toMatch(/\btext-report-[a-z-]+\b/);
    }
  });
  it('task-474 (N5): Delete is the outlined row in the destructive colour (actDanger, report-no); Keep is the amber primary of the plan button', () => {
    const tree = staticWebTree(page());
    const cls = (act: string): string => String(nodes(tree).find((n) => n.props.testID === `static-act-${act}-button`)?.props.className);
    expect(cls('delete_account')).toMatch(/\bborder\b/);
    expect(cls('delete_account')).toMatch(/\btext-report-no\b/);
    expect(cls('delete_account')).not.toMatch(/\btext-report-ink\b/);
    expect(cls('keep_account')).toMatch(/\bbg-report-amber\b/);
    expect(cls('keep_account')).toBe(String(nodes(tree).find((n) => n.props.testID === 'static-choose-basic')?.props.className));
  });
  // task-474 (FE-61, FE-60 dated note 2026-11-29): the prior case read "an act on a page without the Daylight look throws"; every page is Daylight now.
  it('an act is drawn in a prose section of any page; the act buttons carry the Daylight classes', () => {
    const tree = staticWebTree(page());
    expect(String(tree.props.className)).toContain('bg-report-page');
    expect(JSON.stringify(tree)).not.toMatch(/zinc-/);
  });
  it('RED (planted): a link drawn for an act and a posted field are caught; an act with a plan key, an unknown act and an act in plans throw', () => {
    const html = ssr(staticWebTree(page()), CONTENT, { values: VALUES, actions: ACTIONS });
    expect(actProblems(html.replace(/(<form\b[^>]*data-testid="static-act-sign_out"[^>]*>)/, '$1<a href="/logout">Log out</a>'), 'sign_out')).toContain('a link drawn for an act');
    expect(actProblems(html.replace(/(<form\b[^>]*data-testid="static-act-sign_out"[^>]*>)/, '$1<input name="uid" value="x">'), 'sign_out')).toContain('a field is posted');
    const both = clone(page()) as unknown as Json;
    both.sections[1].parts[2].plan = 'basic';
    expect(() => staticWebTree(both as unknown as StaticPage)).toThrow('a plan key');
    const unknown = clone(page()) as unknown as Json;
    unknown.sections[1].parts[2].act = 'reactivate'; // task-474 (dated 2026-11-29): delete_account is in the list now; prior plant 'delete_account'
    expect(() => staticWebTree(unknown as unknown as StaticPage)).toThrow('an act of');
    const inPlans = clone(page()) as unknown as Json;
    inPlans.sections[2].parts[1] = { role: 'action', content: 'plans.basic.action', act: 'sign_out' };
    expect(() => staticWebTree(inPlans as unknown as StaticPage)).toThrow('a plan key');
    const onLink = clone(page()) as unknown as Json;
    onLink.sections[3].parts[0].act = 'sign_out';
    expect(() => staticWebTree(onLink as unknown as StaticPage)).toThrow('a plan key');
  });
});

describe('(g2) task-468 the web_account goldens render (T5, T8)', () => {
  const dir = path.join(GROOT, 'web_account');
  const goldens = (): Json[] => fs.readdirSync(dir).filter((f) => f.endsWith('.web.json')).sort().map((f) => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')) as Json);
  // task-523 (C4): the count rows' values (prior: count_line '4 of 10 reports used' and reset_line 'Your count resets on 9 Dec 2026.').
  const VALUES = { email: 'owner at example', plan_name: 'Basic', period_end: '9 Dec 2026', reports_used: '4 of 10', tracked_count: '3', deleted_line: "It's set to be deleted on 1 Dec 2026." };
  const fn = async (): Promise<void> => undefined;
  const ACTIONS = { signOut: fn, managePlan: fn, paymentMethods: fn, invoices: fn, keepAccount: fn }; // task-474: + keepAccount (the pending-deletion Keep)
  it('the seven goldens equal a fresh tree and render Daylight, every string present, no raw ref, Log out a form, every control 44 px', () => {
    const gs = goldens();
    expect(gs.map((g) => g.state)).toEqual(['degraded', 'empty', 'error', 'hit', 'miss', 'partial', 'unauthorized']);
    for (const g of gs) {
      const { page, content } = staticPage('web_account', g.state);
      expect(staticWebTree(page)).toEqual(g.props);
      const html = ssr(g.props as StaticNode, content, { values: VALUES, actions: ACTIONS });
      for (const k of refsOf(g.props)) {
        const text = (content[k] as string).replace('{value}', '');
        expect([g.state, k, html.includes(text)]).toEqual([g.state, k, true]);
      }
      expect(html).not.toMatch(/\{"content"|\{value\}/);
      expect(html).toMatch(/<main[^>]*class="[^"]*bg-report-page/);
      expect(html).not.toContain('bg-zinc-950');
      expect([g.state, /<form\b[^>]*data-testid="static-act-sign_out"/.test(html)]).toEqual([g.state, true]);
      const buttons = (function walk(n: Json): Json[] { return [n, ...(n.children ?? []).flatMap((c: Json) => ('component' in c ? walk(c) : []))]; })(g.props).filter((n) => n.component === 'Button');
      for (const b of buttons) expect([g.state, b.props.key, b.props.size]).toEqual([g.state, b.props.key, 'lg']);
    }
    expect(errors).toEqual([]);
  });
  it('task-523: the miss golden has no count row; hit carries the four plan rows in the mock order', () => {
    const facts = (g: Json): string[] => (function walk(n: Json): Json[] { return [n, ...(n.children ?? []).flatMap((c: Json) => ('component' in c ? walk(c) : []))]; })(g.props)
      .map((n) => String(n.props?.testID ?? '')).filter((t) => t.startsWith('static-fact-'));
    const gs = Object.fromEntries(goldens().map((g) => [g.state, g]));
    expect(facts(gs.miss!)).toEqual(['static-fact-email', 'static-fact-plan_name']);
    expect(facts(gs.hit!)).toEqual(['static-fact-email', 'static-fact-plan_name', 'static-fact-period_end', 'static-fact-reports_used', 'static-fact-tracked_count']);
  });
});

describe('(g3) task-474 the web_account_delete goldens render (T10)', () => {
  const dir = path.join(GROOT, 'web_account_delete');
  const goldens = (): Json[] => fs.readdirSync(dir).filter((f) => f.endsWith('.web.json')).sort().map((f) => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')) as Json);
  const fn = async (): Promise<void> => undefined;
  it('the three goldens equal a fresh tree and render Daylight, every string present; Delete is a form in static and error, the page after Delete (unauthorized) has none', () => {
    const gs = goldens();
    expect(gs.map((g) => g.state)).toEqual(['error', 'static', 'unauthorized']);
    for (const g of gs) {
      const { page, content } = staticPage('web_account_delete', g.state);
      expect(staticWebTree(page)).toEqual(g.props);
      const html = ssr(g.props as StaticNode, content, { values: {}, actions: { deleteAccount: fn } });
      for (const k of refsOf(g.props)) expect([g.state, k, html.includes(content[k] as string)]).toEqual([g.state, k, true]);
      expect(html).toMatch(/<main[^>]*class="[^"]*bg-report-page/);
      expect([g.state, /<form\b[^>]*data-testid="static-act-delete_account"/.test(html)]).toEqual([g.state, g.state !== 'unauthorized']);
    }
    expect(errors).toEqual([]);
  });
});

// task-474 walk fix step 1 (RR-0583 "modularize the build"; RR-0581, RR-0582; dated 2026-11-30): the shared parts of every static page.
//   the one header bar (full width, 64 px, sticky; the wordmark and the nav are text links, not buttons), outside the content column;
//   the footer in its drawn layout (v8 .wfoot: the legal line, then the 13/18 links, then the copyright), full width, outside the column; its links
//   stay the shared footer builder's Buttons (footerNode.ts unchanged, site-footer.logic T13), restyled by the static layout only;
//   the column width from the page content (v8: 608 the forms, 768 a page with Contents, 1120 the plans and the landing, 480 the focus pages);
//   the type scale (v8: h1 28/34 700, h2 18/24 700, body 16/24). Prior layout: one centred max-w-2xl column holding the header and the footer.
describe('(s1) task-474 step 1: the shared header bar, footer, column widths, text links and type scale', () => {
  type N = StaticNode;
  const all = (n: N): N[] => [n, ...n.children.flatMap((c) => ('component' in c ? all(c as N) : []))];
  const tree = (id: string, st: string): N => staticWebTree(staticPage(id, st).page);
  const byTest = (t: N, id: string): N | undefined => all(t).find((n) => n.props.testID === id);
  const cls = (n: N | undefined): string => String(n?.props.className ?? '');
  it('the bar is the first child of the page, full width and 64 px; its wordmark and nav links are text links (no Button)', () => {
    for (const [id, st] of [['web_help', 'static'], ['web_terms', 'static'], ['web_landing', 'static'], ['web_account_delete', 'unauthorized']] as const) {
      const t = tree(id, st);
      const bar = t.children[0] as N;
      expect([id, bar.props.testID, bar.props.component]).toEqual([id, 'static-bar', 'header']);
      expect(cls(bar)).toMatch(/\bsticky\b/);
      expect(cls(bar)).toMatch(/\bw-full\b/);
      expect(all(bar).some((n) => /\bh-16\b/.test(cls(n)))).toBe(true);
      const links = all(bar).filter((n) => typeof n.props.href === 'string');
      expect(links.length).toBeGreaterThan(0);
      for (const l of links.filter((n) => n.props.testID !== 'static-link-/signup')) {
        expect([id, l.props.href, l.component]).toEqual([id, l.props.href, 'Text']);
        expect(cls(l)).toMatch(/\bmin-h-11\b/); // 44 px hit area (Spec 126 floor)
        expect(cls(l)).toMatch(/focus-visible:outline/);
      }
    }
  });
  it('the footer is the last child of the page, outside the column: legal line, then the 13/18 links, then the copyright', () => {
    const t = tree('web_help', 'static');
    const band = t.children[t.children.length - 1] as N;
    expect(cls(band)).toMatch(/\bw-full\b/);
    const foot = byTest(t, 'static-footer') as N;
    expect(foot).toBeDefined();
    const kids = foot.children as N[];
    expect(kids.map((k) => k.props.testID ?? k.component)).toEqual(['static-legal', 'Group', 'static-copyright']);
    const links = all(foot).filter((n) => typeof n.props.href === 'string');
    expect(links.map((l) => l.component)).toEqual(['Button', 'Button', 'Button']);
    for (const l of links) { expect(cls(l)).toMatch(/text-\[13px\]/); expect(cls(l)).toMatch(/\bmin-h-11\b/); }
    const column = byTest(t, 'static-column') as N;
    expect(all(column).some((n) => n.props.testID === 'static-footer' || n.props.testID === 'static-bar')).toBe(false);
  });
  it('the column width comes from the page content: 608, 768 with Contents, 1120 with plans and on the landing, 480 with the mark', () => {
    const w = (id: string, st: string): string => cls(byTest(tree(id, st), 'static-column'));
    expect(w('web_help', 'static')).toMatch(/max-w-\[608px\]/);
    expect(w('web_terms', 'static')).toMatch(/max-w-\[768px\]/);
    expect(w('web_privacy', 'static')).toMatch(/max-w-\[768px\]/);
    expect(w('web_landing', 'static')).not.toMatch(/max-w-\[(608|768|480)px\]/);
    expect(w('web_checkout_success', 'static')).toMatch(/max-w-\[480px\]/);
    const plansState = Object.keys(STATIC_CONTENT).includes('web_plans') ? 'empty' : 'static';
    expect(w('web_plans', plansState)).not.toMatch(/max-w-\[(608|768|480)px\]/);
  });
  it('the type scale: h1 28/34 bold, h2 18/24 bold, body 16/24 (v8 help.html:73-78)', () => {
    const t = tree('web_terms', 'static');
    expect(cls(byTest(t, 'static-title'))).toMatch(/text-\[28px\].*leading-\[34px\]|leading-\[34px\].*text-\[28px\]/);
    const h2 = all(t).find((n) => n.props.component === 'h2' && /\bmt-/.test(cls(n)));
    expect(cls(h2)).toMatch(/\btext-lg\b/);
    expect(cls(h2)).toMatch(/\bleading-6\b/);
    const p = all(t).find((n) => n.component === 'Text' && /text-report-muted/.test(cls(n)) && n.props.component === undefined && n.props.href === undefined);
    expect(cls(p)).toMatch(/\bleading-6\b/);
  });
  it('rendered: no Mantine button class on the bar wordmark or the nav links; the footer reads legal line first', () => {
    const { page, content } = staticPage('web_help', 'static');
    const html = ssr(staticWebTree(page), content);
    const bar = /<header[^>]*data-testid="static-bar"[\s\S]*?<\/header>/.exec(html)?.[0] ?? '';
    const foot = /<footer[\s\S]*?<\/footer>/.exec(html)?.[0] ?? '';
    expect(bar).not.toBe('');
    expect(foot).not.toBe('');
    expect(bar).not.toMatch(/mantine-Button-root/);
    expect(foot.indexOf('data-testid="static-legal"')).toBeLessThan(foot.indexOf('href="/terms"'));
  });
});


// (h) task-474 session 13 (RR-0586; help.html:316-336): the questions and the contact form, as drawn.
describe('(h) task-474 session 13: Help questions and the contact form (RR-0586)', () => {
  const help = (): { page: StaticPage; content: Record<string, string> } => clone(staticPage('web_help', 'static'));
  const rolesOf = (page: StaticPage, id: string): string[] => (page.sections.find((x) => x.id === id)?.parts ?? []).map((p) => p.role);
  it('the page: the title alone before the mail links (no lead sentence), then the questions and the contact sections', () => {
    const { page, content } = help();
    expect(rolesOf(page, 'help')[0]).toBe('title');
    expect(rolesOf(page, 'help')).not.toContain('paragraph');
    expect(Object.hasOwn(content, 'help.intro')).toBe(false);
    expect(page.sections.map((x) => x.id)).toEqual(['top', 'help', 'questions', 'contact', 'footer']);
    expect(rolesOf(page, 'questions')).toEqual(['heading', 'question', 'question', 'question', 'question']);
    expect(rolesOf(page, 'contact')).toEqual(['heading', 'select', 'option', 'option', 'option', 'email', 'placeholder', 'hint', 'message', 'placeholder', 'send', 'hint']);
  });
  // Session 15 (RR-0589 item 2): prior title "... the form a mail link (get, subject, body), every label, placeholder and hint drawn, Send enabled".
  it('with the inbox: four question rows, the form drawn with no mail action, every label, placeholder and hint drawn, Send disabled', () => {
    const { page, content } = help();
    render(provided(h(StaticBinding, { tree: staticWebTree(page), content, values: { support_inbox: INBOX } })));
    const rows = screen.getByTestId('static-questions-rows');
    expect([...rows.querySelectorAll('a')].map((a) => [a.getAttribute('href'), a.textContent])).toEqual([
      ['/help#figures', content['help.q.figures']], ['/help#variance', content['help.q.variance']],
      ['/help#reports-counted', content['help.q.reports_counted']], ['/help#cancel', content['help.q.cancel']],
    ]);
    const form = screen.getByTestId('static-contact-form') as HTMLFormElement;
    // Session 15: prior ['FORM', `mailto:${INBOX}`, 'get']; the form has no mail action with the inbox set.
    expect([form.tagName, form.getAttribute('action'), form.getAttribute('method'), form.outerHTML.includes('mailto:')]).toEqual(['FORM', null, null, false]);
    const select = screen.getByLabelText(content['help.form.topic'] as string) as HTMLSelectElement;
    expect([select.tagName, select.name, [...select.options].map((o) => o.value)]).toEqual(['SELECT', 'subject', [content['help.form.topic.general'], content['help.form.topic.wrong_lot'], content['help.form.topic.billing']]]);
    const email = screen.getByLabelText(content['help.form.email'] as string) as HTMLInputElement;
    expect([email.type, email.placeholder, email.name]).toEqual(['email', content['help.form.email.placeholder'], '']);
    const body = screen.getByLabelText(content['help.form.message'] as string) as HTMLTextAreaElement;
    expect([body.tagName, body.name, body.placeholder]).toEqual(['TEXTAREA', 'body', content['help.form.message.placeholder']]);
    expect(screen.getByText(content['help.form.email.hint'] as string)).toBeTruthy();
    expect(screen.getByText(content['help.form.note'] as string)).toBeTruthy();
    const send = screen.getByTestId('static-send') as HTMLButtonElement;
    // Session 15: prior send.disabled false; Send is switched off (native disabled) until the server send exists (task-476).
    expect([send.type, send.disabled, send.matches(':disabled'), send.textContent, form.contains(send)]).toEqual(['submit', true, true, content['help.form.send'], true]);
    expect(screen.queryAllByTestId(/^static-mailto-/)).toEqual([]); // RR-0620 item 2 (dated 2026-11-30): the older topic links are off; prior: they stayed, hidden
    expect(errors).toEqual([]);
  });
  it('with no inbox (keepValued): the form is still drawn, with no action, and Send is disabled (nothing is sent anywhere)', () => {
    const { page, content } = help();
    render(provided(h(StaticBinding, { tree: staticWebTree(keepValued(page, {})), content, values: {} })));
    const form = screen.getByTestId('static-contact-form') as HTMLFormElement;
    expect([form.getAttribute('action'), form.getAttribute('method'), (screen.getByTestId('static-send') as HTMLButtonElement).disabled]).toEqual([null, null, true]);
    expect(screen.queryAllByTestId(/^static-mailto-/)).toEqual([]);
  });
  it('session 15 (RR-0589 item 2): the tree gives the form and Send no mail read, with or without the inbox', () => {
    const { page } = help();
    const nodes = (n: unknown): Array<{ props: Record<string, unknown> }> => (n !== null && typeof n === 'object' && 'props' in n
      ? [n as { props: Record<string, unknown> }, ...((n as { children?: unknown[] }).children ?? []).flatMap(nodes)] : []);
    for (const tree of [staticWebTree(page), staticWebTree(keepValued(page, {}))]) {
      const all = nodes(tree);
      const form = all.filter((x) => x.props.testID === 'static-contact-form' || x.props.testID === 'static-send');
      expect([form.length, form.some((x) => 'mailto' in x.props), form.find((x) => x.props.testID === 'static-send')?.props.disabled]).toEqual([2, false, true]);
    }
  });
  it('the prefill: the fragment topic picks its option and the cleaned values fill the message', () => {
    const { page, content } = help();
    window.location.hash = `#topic=billing&q=${encodeURIComponent('1 Main St\r\nbcc: x')}`;
    render(provided(h('div', null, h(StaticBinding, { tree: staticWebTree(page), content, values: { support_inbox: INBOX } }), h(HelpPrefill))));
    const select = screen.getByLabelText(content['help.form.topic'] as string) as HTMLSelectElement;
    const body = screen.getByLabelText(content['help.form.message'] as string) as HTMLTextAreaElement;
    expect([select.value, body.value]).toEqual([content['help.form.topic.billing'], '1 Main St bcc: x']);
    window.location.hash = '';
  });
  it('seen in the 1440 pair: the Topic chevron is the one down chevron (help.html:328 .chev, the icon list), and the two headings sit on the .section gap (no extra top margin)', () => {
    const { page, content } = help();
    render(provided(h(StaticBinding, { tree: staticWebTree(page), content, values: { support_inbox: INBOX } })));
    const wrap = (screen.getByLabelText(content['help.form.topic'] as string) as HTMLSelectElement).parentElement as HTMLElement;
    expect(wrap.querySelector('svg path')?.getAttribute('d')).toBe('M3 6l5 5 5-5');
    for (const id of ['questions', 'contact']) expect([id, screen.getByTestId(`static-${id}`).querySelector('h2')?.className.includes('mt-4')]).toEqual([id, false]);
    expect(screen.getByTestId('static-help').querySelector('h1')).toBeTruthy();
  });
  it('RED: an option outside a select, a placeholder after a select, a form with no Send, an option topic outside the list throw', () => {
    const plant = (f: (p: Json) => void): (() => StaticNode) => { const { page } = help(); f(page as unknown as Json); return () => staticWebTree(page); };
    const at = (p: Json): Json[] => (p.sections as Json[]).find((x) => x.id === 'contact')?.parts as Json[];
    expect(plant((p) => { at(p).splice(1, 1); })).toThrow('an option follows its select');
    expect(plant((p) => { at(p).splice(2, 0, { role: 'placeholder', content: 'help.form.message.placeholder' }); })).toThrow('a placeholder follows an email or a message');
    expect(plant((p) => { const x = at(p); x.splice(x.findIndex((q) => q.role === 'send'), 1); })).toThrow('a form ends at its send');
    expect(plant((p) => { (at(p)[2] as Json).topic = 'sales'; })).toThrow('an option has a listed topic');
    expect(plant((p) => { delete (at(p)[2] as Json).topic; })).toThrow('an option has a listed topic');
  });
});

// (i) task-474 session 14 step 1 (terms-privacy.html:262-266, :82 .sec-h, :226-227 .toc): Terms and Privacy as drawn. The title is the mock's
// ("Terms of Service", "Privacy Policy"; prior "MaxBLD Terms of Service", "MaxBLD Privacy Policy"); the Contents label is the small-caps section
// label (12/16 600 .06em, soft); the entries are one ordered list (the list draws the numbers, grey t2) of plain ink links (400, no underline,
// 44 px rows). An entry is its section's heading key (FE-61 T8 pin); the list draws its number, so the heading's own "N. " is not drawn twice and
// must equal the entry's place. The legal wording is unchanged.
describe('(i) task-474 session 14 step 1: the Terms and Privacy Contents and titles as drawn', () => {
  const PAGES: Array<[string, string, string]> = [['web_terms', 'Terms of Service', '/terms'], ['web_privacy', 'Privacy Policy', '/privacy']];
  it('the titles are the mock\'s', () => {
    for (const [id, title] of PAGES) {
      const { page, content } = staticPage(id, 'static');
      render(provided(h(StaticBinding, { tree: staticWebTree(page), content, values: {} })));
      expect([id, screen.getByTestId('static-title').textContent]).toEqual([id, title]);
      cleanup();
    }
  });
  it('Contents: a small-caps label over one ordered list of plain ink links, the number drawn by the list', () => {
    for (const [id, , own] of PAGES) {
      const { page, content } = staticPage(id, 'static');
      render(provided(h(StaticBinding, { tree: staticWebTree(page), content, values: {} })));
      const toc = screen.getByTestId('static-contents');
      const label = toc.querySelector('h2') as HTMLElement;
      expect([id, label.textContent]).toEqual([id, 'Contents']);
      for (const c of ['uppercase', 'text-xs', 'leading-4', 'font-semibold', 'tracking-[.06em]', 'text-report-soft']) expect([id, c, label.className.split(/\s+/).includes(c)]).toEqual([id, c, true]);
      const ol = toc.querySelector('ol') as HTMLElement;
      expect([id, ol === null]).toEqual([id, false]);
      for (const c of ['list-decimal', 'text-report-muted']) expect([id, c, ol.className.split(/\s+/).includes(c)]).toEqual([id, c, true]);
      const entries = (page.sections.find((s) => s.id === 'contents')?.parts ?? []).filter((p) => p.role === 'link');
      const links = Array.from(ol.querySelectorAll('li a'));
      expect([id, links.length]).toEqual([id, entries.length]);
      links.forEach((a, i) => {
        const heading = content[entries[i]?.content as string] as string;
        expect([id, a.textContent, a.getAttribute('href')]).toEqual([id, heading.replace(/^\d+\.\s+/, ''), `${own}#s${i + 1}`]);
        const k = a.className.split(/\s+/);
        expect([id, i, k.includes('text-report-ink'), k.includes('min-h-11'), k.includes('underline'), k.includes('font-semibold'), k.includes('hover:underline')]).toEqual([id, i, true, true, false, false, true]);
      });
      cleanup();
    }
  });
  it('Back to contents stays the small underlined text link outside the list', () => {
    const { page, content } = staticPage('web_terms', 'static');
    render(provided(h(StaticBinding, { tree: staticWebTree(page), content, values: {} })));
    const back = screen.getAllByText('Back to contents');
    expect(back.length).toBeGreaterThan(0);
    for (const b of back) { expect(b.closest('ol')).toBeNull(); expect(b.className.split(/\s+/)).toContain('underline'); }
  });
  it('RED: a Contents entry whose heading number is not its place throws', () => {
    const { page } = staticPage('web_terms', 'static');
    const p = clone(page);
    const toc = p.sections.find((s) => s.id === 'contents') as { parts: Json[] };
    [toc.parts[1], toc.parts[2]] = [toc.parts[2] as Json, toc.parts[1] as Json];
    const content = { ...STATIC_CONTENT.web_terms } as Record<string, string>;
    const tree = staticWebTree(p as StaticPage);
    expect(() => renderToStaticMarkup(provided(h(StaticBinding, { tree, content, values: {} })))).toThrow('a Contents entry is numbered by its place');
  });
});
