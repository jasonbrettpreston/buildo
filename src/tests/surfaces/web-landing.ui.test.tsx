// @vitest-environment jsdom
// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md §11b.3 (web_landing, dated note 2026-11-11 MF-76), §11b.5 (render smoke),
//            §11b.1 (REPORT keeps the landed renderer), §0b item 11 (navigation is a route), docs/specs/02-web-admin/135_mcfrontend_decisions_register.md
//            FE-05, FE-07, FE-33 (every displayed string from content), FE-35, FE-36, FE-37.
//
// MF-76 · the landing render smoke (plan ~/Buildo-scratch/mcfrontend/MF-46/plan.md v3 §4 T5, T6, T7, T9 as folded by §12 folds 8, 9, 12, §13b).
// Cases:
//   (a) both committed web_landing goldens equal a fresh staticWebTree of their page and render through the one provider with the server values and
//       report views of the fixture (static: every read; degraded: no stored row): no throw, no console error, every content string present (a
//       template with its value filled), no raw ref; one h1, an h2 per section, an h3 per item and plan box; the footer and the disclaimer twice;
//   (b) every control outside the shared report page is an <a href> (no <button>); the demo's Skip and View report are links to /#sample, present
//       from the first paint, paced by the server (--skip, --ready); the sample region is a named, keyboard-reachable section#sample that fades in
//       at the server minimum; no element of the landing sets aria-live;
//   (c) the plans render with no price (MF-47's reader does not exist yet) and the four boxes; the step picture and the scene render nothing until
//       the server sends an image, and render the report Picture when it does;
//   (d) RED: a missing server value, a number as a value, a template without its value, a demo part without its view, a value on a plain text.
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { createElement as h, type ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { AdminMantineProvider } from '../../components/surfaces/web/AdminMantineProvider';
import { StaticBinding, staticWebTree, type StaticNode, type StaticReport, type StaticValues } from '../../components/surfaces/web/StaticBinding';
import { readLanding, sampleView } from '../../lib/surfaces/maxbld-landing';
import { act, cleanup, render as mount } from '@testing-library/react';
import { LOT_STEPS, sceneCoverOf, sceneOptionsOf, startSample, engineTimeOf, thumbSVG, timesOf, webCameraOf, type SampleController } from '../../components/surfaces/web/sampleScene'; // task-138 (dated 2026-12-20): + sceneCoverOf (T13); task-563: + webCameraOf
// task-563 C4 (MF-151; PLAN-563-v4 sections 4.5, 6 and 7; RR-1306 "the sample report should look like the mock"): the landing plays the one engine at its
// pace (options.each 3450, prior 2400); the engine's rows and look, read here from the phone's data by relative path, as the scene reads buildScene.ts.
import { ENGINE_NUMBERS } from '../../../mobile/src/constants/buildAnimation';
import { loaderEngine, MODEL_ROWS } from '../../../mobile/src/lib/buildScene';
import { STATIC_CONTENT, staticPage } from '../../lib/surfaces/maxbld-static';
import { fixtureDb } from './web-landing-fixture';
import { StaticIcon } from '../../components/surfaces/web/staticIcons';

type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- golden JSON
const ROOT = process.cwd();
const GDIR = path.join(ROOT, 'src/tests/fixtures/surfaces/web_landing');
const golden = (state: string): Json => JSON.parse(fs.readFileSync(path.join(GDIR, `${state}.web.json`), 'utf8')) as Json;
const CONTENT = STATIC_CONTENT.web_landing as Record<string, string>;
const LEGAL = 'This is an estimate, not 100% accurate. Not legal advice. Confirm with a lot survey and the City.';
// task-474 (FE-61, dated 2026-11-29): the provider is light, as the parcel-tool layout now forces (prior: scheme dark).
const provided = (el: ReactElement): ReactElement => h(AdminMantineProvider, { scheme: 'light', children: el });
const decode = (s: string): string => s.replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&');
const ssr = (tree: StaticNode, values: StaticValues, report: StaticReport): string =>
  decode(renderToStaticMarkup(provided(h(StaticBinding, { tree, content: CONTENT, values, report }))));
const IMAGE = { field: 'fixture', label: 'Picture', asset_id: 'a0000000-0000-4000-8000-000000000001', alt: 'Fixture illustration', caption: 'Illustration', src: '/fixture.png' };

const CONSOLE_ALLOW: RegExp[] = [];
beforeAll(() => {
  Object.defineProperty(window, 'matchMedia', { writable: true, value: (q: string) => ({ matches: false, media: q, onchange: null, addListener: () => undefined, removeListener: () => undefined, addEventListener: () => undefined, removeEventListener: () => undefined, dispatchEvent: () => false }) });
});
let errors: string[] = [];
beforeEach(() => {
  errors = [];
  vi.spyOn(console, 'error').mockImplementation((...a: unknown[]) => { const m = a.map(String).join(' '); if (!CONSOLE_ALLOW.some((r) => r.test(m))) errors.push(m); });
});
afterEach(() => { vi.restoreAllMocks(); });

const refsOf = (n: unknown): string[] => {
  if (Array.isArray(n)) return n.flatMap(refsOf);
  if (n === null || typeof n !== 'object') return [];
  const o = n as Json;
  if (Object.keys(o).length === 1 && typeof o.content === 'string') return [o.content];
  return Object.values(o).flatMap(refsOf);
};
/** The landing html of one state, with the server values and views of the fixture (static: every read healthy; degraded: no stored row). */
/** The visible text of an html string (tags removed, entities of the content kept raw as rendered). */
const textOf = (html: string): string => html.replace(/<[^>]+>/g, '');

const render = async (state: 'static' | 'degraded'): Promise<{ html: string; values: StaticValues }> => {
  vi.spyOn(console, 'warn').mockImplementation(() => undefined);
  const l = await readLanding(fixtureDb(state === 'static' ? 'ok' : 'no_row'));
  const g = golden(state);
  expect(staticWebTree(staticPage('web_landing', state).page)).toEqual(g.props);
  return { html: ssr(g.props as StaticNode, l.values, { ...l.report, picture: IMAGE, scene: IMAGE }), values: l.values };
};

/** The html with the shared ReportPage (the balanced <div data-report-page ...> element) removed: the landing outside the embedded sample. */
const withoutReportPage = (html: string): string => {
  const start = html.indexOf("<div data-report-page");
  if (start < 0) return html;
  let depth = 0;
  const re = /<div\b|<\/div>/g;
  re.lastIndex = start;
  for (let m = re.exec(html); m; m = re.exec(html)) {
    depth += m[0] === "</div>" ? -1 : 1;
    if (depth === 0) return html.slice(0, start) + html.slice(m.index + 6);
  }
  return html;
};

describe('(a) the two goldens render (FE-33)', () => {
  it.each(['static', 'degraded'] as const)('%s: every string present (templates filled), no raw ref, one h1, h2 per section, h3 per item and box', async (state) => {
    const { html, values } = await render(state);
    for (const k of refsOf(golden(state).props)) {
      const t = CONTENT[k] as string;
      // task-474 (dated 2026-11-29): compared on the page text, because the two-tone wordmark and the sub line's spans put tags inside a string.
      for (const piece of t.split('{value}')) expect([k, html.includes(piece) || textOf(html).includes(piece)]).toEqual([k, true]);
    }
    expect(html).not.toMatch(/\{"content"|\{"derived"|\{value\}/);
    // One h1 for the landing; the embedded sample report keeps its own title h1 inside its named region (the shared ReportPage, never re-drawn).
    const page = withoutReportPage(html);
    expect(page.match(/<h1\b/g)).toHaveLength(1);
    expect(html.match(/<h1\b/g)).toHaveLength(2);
    expect(html.match(/<h1[^>]*>Show your clients what’s <span[^>]*>possible!<\/span><\/h1>/)).not.toBeNull();
    // task-474 (dated 2026-11-29): the trust heading is the sheet's first cell (its own class); prior pin: 4 h2s at text-3xl.
    // task-474 walk fix step 2b (dated 2026-11-30): the section h2 is the artifact .h2 (700 40/48, max 22ch); prior pin: 3 h2s at text-3xl and 1 at text-[40px].
    // task-474 walk fix step 3A (dated 2026-11-30): the steps heading has no measure (src.html:276); prior pin 3 (uses, how, pricing).
    // task-474 walk fix step 3B (dated 2026-11-30): the close heading is .final .h2 (14ch, src.html:312); prior pin 2 (uses, pricing).
    expect((html.match(/<h2\b[^>]*class="[^"]*max-w-\[22ch\]/g) ?? []).length).toBe(1); // uses (the report's own h2s are inside the sample)
    // Session 10 step A (RR-0608, dated 2026-11-30): + the sample's cover title (the report top the animation folds into, index.html:557 h2.bpr-cover); prior pin 4.
    expect((withoutReportPage(html).match(/<h2\b/g) ?? []).length).toBe(state === 'static' ? 5 : 4); // + trust, + the cover (with the demo)
    expect(textOf(html)).toContain(`Costed MaxBLD scenarios for the specific lot you enter: ${values.scenario_list}.`);
    // task-132 (MF-119 C3, dated 2026-12-19; plan section 9 point A; RR-1018): the sample report's footer repeats the legal line (RR-1001 item 6, RR-1018), so 3 -> 4; prior pin 2 + 1.
    expect(html.split(LEGAL).length - 1).toBe(2 + 2); // the hero, the footer, and the report's own legal line and its footer repeat inside the sample
    expect(errors).toEqual([]);
    if (state === 'static') for (const k of ['lots', 'regulations', 'buildings', 'builds', 'map_areas']) expect(html).toContain(values[`checked.citywide.${k}`] as string);
    else expect(html).not.toContain('data-testid="landing-checked-lots"');
  });
});

describe('(b) controls, the demo and the sample region', () => {
  it('every control outside the shared report page is a link; Skip and View report lead to /#sample from the first paint; no aria-live on the landing', async () => {
    const { html } = await render('static');
    const outside = withoutReportPage(html);
    expect(outside).not.toMatch(/<button\b/);
    // task-474 step D (a) (RR-0601, dated 2026-11-30): the frame plays the artifact animation, not the shared loading view; Skip is the frame bar link
    // to /#sample (pinned in walk fix step 2b). Prior pins: the loading view link checked-skip (--skip:0ms, --ready), its checked-open and data-paced.
    expect(html).not.toMatch(/data-block="checked/);
    expect(html).toMatch(/<a [^>]*href="\/#sample"[^>]*>(?:(?!<\/a>)[\s\S])*Skip/);
    expect(html).not.toMatch(/aria-live=/);
    const hrefs = [...new Set([...outside.matchAll(/<a [^>]*href="([^"]+)"/g)].map((m) => m[1]))].sort();
    // Session 10 step A (RR-0608, dated 2026-11-30): + the cover's eight option links into the sample (index.html:557 a.rc-gi #option-N; here the
    // sample's own option ids); prior pin began at '/'.
    // task-138 (MF-141 C2, dated 2026-12-20; RR-1227 supersedes RR-0609 for the sample report's listed options only, thirteen, prior eight; RR-0609 stands for the eight animated models; plan section 5 row 26): the cover links the thirteen options; prior pin ... '#o7', '#o8', '/', ...
    expect(hrefs).toEqual(['#o1', '#o10', '#o11', '#o12', '#o13', '#o2', '#o3', '#o4', '#o5', '#o6', '#o7', '#o8', '#o9', '/', // the list is sorted as strings (from the run)
      '/#how', '/#pricing', '/#sample', '/help', '/help#topic=enterprise', '/login', '/privacy', '/signup', '/signup?plan=basic', '/signup?plan=pro', '/terms']);
  });
  it('the sample region is a named, keyboard-reachable section#sample that fades in at the server minimum; its caption follows', async () => {
    const { html } = await render('static');
    expect(html).toMatch(/<section[^>]*id="sample"[^>]*tabindex="0"[^>]*aria-label="Sample report, made-up address, illustrative figures"|<section[^>]*aria-label="Sample report, made-up address, illustrative figures"[^>]*id="sample"[^>]*tabindex="0"/);
    expect(html).toMatch(/--reveal:23000ms"[^>]*id="sample"/);
    expect(html).toMatch(/class="[^"]*landing-sample/);
    expect(html.indexOf('Sample report. Address and figures are illustrative.')).toBeGreaterThan(html.indexOf('id="sample"'));
    expect(html).toContain('The Building Possibilities Report for 24 Sample Avenue is ready.');
  });
  it('degraded: no demo, so the sample shows with no reveal delay', async () => {
    const { html } = await render('degraded');
    expect(html).not.toMatch(/data-block="checked"/);
    expect(html).not.toMatch(/--reveal/);
    expect(html).toMatch(/id="sample"/);
  });
});

// task-466 McWeb card 7 (dated 2026-11-28; PLAN-466-v1 B4, T10; RR-0541 "use the existing stripe prices"; MF-86 D-3 c): prior case "four boxes, no price, no "/ month"" (MF-47's reader did not exist then).
describe('(c) plans with the saved prices; pictures only when the server sends one', () => {
  it('four boxes; Basic and Pro with the read price, "/ month" and "CAD, plus HST"; the trial box length and Then Basic line', async () => {
    const { html } = await render('static');
    expect(html.match(/data-testid="landing-plan-/g)).toHaveLength(4);
    expect(html.match(/data-testid="landing-price"/g)).toHaveLength(2);
    for (const t of ['$9.99', '$14.99', '/ month', 'CAD, plus HST', '1 month free', 'Then Basic, $9.99 / month, CAD, plus HST.', 'Up to 40 reports a month']) expect(textOf(html)).toContain(t); // task-474 walk fix step 3B (dated 2026-11-30): on the page text (the tick's value and unit are bold); prior: the html
    for (const t of ['Free trial', 'Basic', 'Pro', 'Enterprise', 'Call for a quote', 'Up to 25 reports a month']) expect(textOf(html)).toContain(t); // task-474 walk fix step 3B (dated 2026-11-30): on the page text; prior: the html
  });
  it('the step picture and the scene are the report Picture when an image is sent, and absent from the page when not', async () => {
    const { html } = await render('static');
    // task-474 walk fix step 3A (RR-0599 item 4, dated 2026-11-30): the built step picture came out (step 3 is the artifact's alert card); the scene
    // stays. Prior pin: 2 (the step picture and the scene).
    expect(html.match(/data-block="image"/g)).toHaveLength(1);
    const l = await readLanding(fixtureDb('ok'));
    expect(l.page.sections.flatMap((s) => s.parts).filter((p) => p.role === 'picture' || p.role === 'scene')).toEqual([]);
    expect(() => ssr(staticWebTree(l.page), l.values, l.report)).not.toThrow();
  });
});

describe('(d) RED: planted faults throw (the server leaves a failed part out; the binding never skips one)', () => {
  const base = async (): Promise<{ tree: StaticNode; values: StaticValues; report: StaticReport }> => {
    const l = await readLanding(fixtureDb('ok'));
    return { tree: staticWebTree(staticPage('web_landing', 'static').page), values: l.values, report: { ...l.report, picture: IMAGE, scene: IMAGE } };
  };
  it('a missing value, a number as a value, a demo without its view, a template without its value', async () => {
    const { tree, values, report } = await base();
    const { trial_reports: _drop, ...missing } = values; // eslint-disable-line @typescript-eslint/no-unused-vars
    expect(() => ssr(tree, missing, report)).toThrow('StaticBinding: no server value "trial_reports"');
    expect(() => ssr(tree, { ...values, scenarios: 6 as unknown as string }, report)).toThrow('no server value "scenarios"');
    const { demo: _demo, ...noDemo } = report; // eslint-disable-line @typescript-eslint/no-unused-vars
    expect(() => ssr(tree, values, noDemo)).toThrow('no demo view');
    const bare = JSON.parse(JSON.stringify(tree).replace(/,"value":\{"derived":"cost_sources"\}/, '')) as StaticNode;
    // task-474 (dated 2026-11-29): the cost sources figure is drawn in two levels, whose own check refuses a template without its value.
    expect(() => ssr(bare, values, report)).toThrow('a two-level figure is a template with exactly one {value} slot and its value');
    // task-474 (FE-61, dated 2026-11-29): the planted fault finds the tagline by its Daylight class (prior: text-amber-400 of the retired dark table).
    // task-474 walk fix step 2a (dated 2026-11-30): the tagline class is the artifact value (src.html:122, :356); prior 'tracking-tight' and no phone size.
    const extra = JSON.parse(JSON.stringify(tree).replace('"className":"flex items-center gap-3 text-[28px] leading-8 font-bold tracking-[-.02em] text-report-ink max-[640px]:text-[22px] max-[640px]:leading-7"', '"className":"x","value":{"derived":"scenarios"}')) as StaticNode;
    expect(() => ssr(extra, values, report)).toThrow('a value fills a template with exactly one {value} slot');
  });
});

// task-474 McWeb card 9 (dated 2026-11-29; PLAN-474-v1 section 3 "Landing: landing-v11 against the built page" and T7; RR-0545 "this is the key
// approved landing page"; FE-62 N1, N3, N4, RR-0549): every built row of the frame table is present, drawn from the page table and content.
describe('task-474 T7 the landing to the Lot Intelligence artifact', () => {
  it('the top bar: two-tone wordmark (BLD in report-wordmark), the small Start free trial button before the headline, sticky', async () => {
    const { html } = await render('static');
    expect(html).toMatch(/<header[^>]*class="[^"]*sticky[^"]*"/); // task-474 walk fix step 1 (RR-0583; dated 2026-11-30): the one shared bar is the sticky <header>; prior the landing's own sticky <nav>
    expect(html).toMatch(/Max<span[^>]*class="[^"]*text-report-wordmark[^"]*"[^>]*>BLD<\/span>/);
    const nav = html.slice(html.indexOf('<nav'), html.indexOf('</nav>'));
    expect(nav).toMatch(/<a (?=[^>]*href="\/signup")(?=[^>]*class="[^"]*bg-report-amber[^"]*hover:bg-report-amber-hi)[^>]*>/);
    expect(html.indexOf('href="/signup"')).toBeLessThan(html.indexOf('<h1'));
  });
  it('N1: the house mark on the lockup, the arrow on the main button, a tick on every plan tick; the icons are decorative', async () => {
    const { html } = await render('static');
    expect(html).toMatch(/<svg[^>]*aria-hidden="true"[^>]*data-icon="house"[^>]*>[\s\S]*?<\/svg>Lot Intelligence/);
    expect(html).toMatch(/Start free trial<svg[^>]*data-icon="arrow"/);
    expect((html.match(/data-icon="tick"/g) ?? []).length).toBe(3); // the trial, Basic and Pro ticks
    expect(html).not.toMatch(/<svg(?![^>]*aria-hidden="true")[^>]*data-icon/);
  });
  it('N3: the sub line is one paragraph; the lot phrase is semibold ink; MaxBLD is the two-tone wordmark', async () => {
    const { html } = await render('static');
    const sub = /<p[^>]*data-testid="landing-sub"[^>]*>([\s\S]*?)<\/p>/.exec(html)?.[1] ?? '';
    expect(sub).toMatch(/<span[^>]*class="[^"]*font-semibold text-report-ink[^"]*"[^>]*>the specific lot you enter<\/span>/);
    expect(sub).toMatch(/text-report-wordmark[^>]*>BLD</);
  });
  it('the trial terms are the artifact four in order: the length, the reports, Card required, the Then Basic line', async () => {
    const { html, values } = await render('static');
    const terms = /<ul[^>]*data-testid="landing-terms"[^>]*>([\s\S]*?)<\/ul>/.exec(html)?.[1] ?? '';
    expect([...terms.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g)].map((m) => textOf(m[1] as string))).toEqual([
      `${values.trial_length} free`, `${values.trial_reports} reports`, 'Card required', `Then ${values.price_basic} / month, CAD, plus HST. Cancel any time.`,
    ]);
  });
  it('the figure draws value and label from one template, in two levels', async () => {
    const { html, values } = await render('static');
    expect(html).toMatch(new RegExp(`<span[^>]*class="[^"]*text-\\[48px\\][^"]*"[^>]*>${values.cost_sources}</span><span[^>]*> cost sources researched</span>`));
    expect(html).toMatch(/class="[^"]*bg-report-band/);
  });
  it('N4: step 1 is the search pill with the sample address; step 2 the first three option rows of the sample; steps are numbered by list order', async () => {
    const { html, values } = await render('static');
    expect(values.sample_address).toBe('24 Sample Avenue');
    expect(html).toMatch(/data-testid="landing-pill"[\s\S]*?data-icon="search"[\s\S]*?24 Sample Avenue/);
    const opts = /data-testid="landing-options"[^>]*>([\s\S]*?)<\/div><h3/.exec(html)?.[1] ?? '';
    // task-474 walk fix step 2d (dated 2026-11-30): a row is the artifact .gi (72 px thumbnail and text); prior pin: 3 rows by shadow-report-small.
    expect((opts.match(/grid-cols-\[72px_minmax\(0,1fr\)\]/g) ?? []).length).toBe(3);
    expect(html).toMatch(/\[counter-increment:s\]/);
    expect(textOf(html)).toContain('Get The Building Possibilities Report™');
  });
  it('one frame, one arrival: exactly one sample region, in the page from the first byte; the shared View report link is not drawn inside the frame', async () => {
    const { html } = await render('static');
    expect(html.match(/id="sample"/g)).toHaveLength(1);
    const frame = html.indexOf('landing-frame');
    expect(frame).toBeGreaterThan(-1);
    // task-474 step D (a): no shared loading view in the frame at all (prior pin: its View report link sat inside the frame, hidden by globals.css).
    expect(html).not.toMatch(/data-block="checked-open"/);
    expect(html.indexOf('id="sample"')).toBeGreaterThan(frame);
    const css = fs.readFileSync(path.join(process.cwd(), 'src/app/globals.css'), 'utf8');
    expect(css).toMatch(/\.landing-frame \[data-block="checked-open"\] \{ display: none; \}/);
  });
  it('the offer line: one paragraph, the length and the reports in semibold ink', async () => {
    const { html, values } = await render('static');
    const offer = /<p[^>]*data-testid="landing-offer"[^>]*>([\s\S]*?)<\/p>/.exec(html)?.[1] ?? '';
    expect(textOf(offer)).toBe(`${values.trial_length} free with ${values.trial_reports} reports. Then pick the plan that fits how many lots you run.`);
    expect((offer.match(/font-semibold text-report-ink/g) ?? []).length).toBe(2);
  });
  it('RED (planted): a second sample region throws; an unknown icon throws', () => {
    const page = JSON.parse(JSON.stringify(staticPage('web_landing', 'static').page)) as ReturnType<typeof staticPage>['page'];
    const hero = page.sections.find((s) => s.kind === 'hero') as { parts: Array<Record<string, string>> };
    hero.parts.push({ role: 'sample', content: 'sample.region' });
    expect(() => staticWebTree(page)).toThrow('a hero has one sample region');
    expect(() => renderToStaticMarkup(h(StaticIcon, { name: 'star' }))).toThrow('staticIcons: unknown icon "star"');
  });
});

// task-474 walk fix step 2a (RR-0581; RR-0583; dated 2026-11-30): the bar on a phone and the hero, values from landing-v11/src.html
// (:96-135, :352-367): How it works and Pricing hide at 640 (.nl a.hide-s), the bar is 56 px there; "possible!" and every span of the sub line and the
// trial facts take the size of their line (Mantine Text spans inherit); h1 800 64/68 -.038em (44/48 on a phone); sub 20/32; the main button and the
// facts in one inline grid (the button as wide as the widest fact line), the facts centred with a dot between them and the Then line under them.
describe('task-474 walk fix step 2a: the bar on a phone and the hero', () => {
  it('the in-page nav links hide at 640 and the bar is 56 px there', async () => {
    const { html } = await render('static');
    const bar = /<header[^>]*data-testid="static-bar"[\s\S]*?<\/header>/.exec(html)?.[0] ?? '';
    for (const href of ['/#how', '/#pricing']) expect([href, new RegExp(`<a[^>]*href="${href.replace('/', '\\/')}"[^>]*class="[^"]*max-\\[640px\\]:hidden`).test(bar) || new RegExp(`<a[^>]*class="[^"]*max-\\[640px\\]:hidden[^"]*"[^>]*href="${href.replace('/', '\\/')}"`).test(bar)]).toEqual([href, true]);
    expect(bar).toMatch(/max-\[640px\]:h-14/);
  });
  it('"possible!" and the sub line spans inherit the size of their line (no Mantine default size on a span)', async () => {
    const { html } = await render('static');
    expect(html).toMatch(/<span[^>]*data-inherit="true"[^>]*>possible!<\/span>/);
    const sub = /data-testid="landing-sub"[^>]*>([\s\S]*?)<\/p>/.exec(html)?.[1] ?? '';
    expect(sub).not.toBe('');
    for (const span of sub.match(/<span\b[^>]*>/g) ?? []) expect(span).toMatch(/data-inherit="true"/);
  });
  it('h1 800 64/68 -.038em, 44/48 on a phone; the main button and the facts in one grid; the facts centred with dots', async () => {
    const { html } = await render('static');
    const h1 = /<h1[^>]*class="([^"]*)"/.exec(html)?.[1] ?? '';
    for (const c of ['text-[64px]', 'leading-[68px]', 'font-extrabold', 'tracking-[-.038em]', 'max-[640px]:text-[44px]', 'max-[640px]:leading-[48px]']) expect([c, h1.includes(c)]).toEqual([c, true]);
    const act = /data-testid="landing-act"[^>]*>([\s\S]*?)<\/ul>/.exec(html)?.[1] ?? '';
    expect(act).toMatch(/Start free trial/);
    expect(act).toMatch(/data-testid="landing-terms"/);
    const terms = /data-testid="landing-terms"[^>]*class="([^"]*)"/.exec(html)?.[1] ?? /class="([^"]*)"[^>]*data-testid="landing-terms"/.exec(html)?.[1] ?? '';
    expect(terms).toMatch(/justify-center/);
    expect(html).toMatch(/before:content-\['·'\]/);
  });
});


// task-474 walk fix step 2b (RR-0581; dated 2026-11-30): the sample frame's still parts and Know the lot, values from landing-v11/src.html
// (:136-146 .frame, .frame-bar, .ctl, .dm-prog, .cap; :152-153 .dm, .stage; :238-262 section, .h2, .lede, .split, .uses; phone :338-372). The
// animation inside the frame is tested in the blocks below.
describe('task-474 walk fix step 2b: the sample frame still parts and Know the lot', () => {
  const classOf = (html: string, testid: string): string => new RegExp(`data-testid="${testid}"[^>]*class="([^"]*)"`).exec(html)?.[1] ?? new RegExp(`class="([^"]*)"[^>]*data-testid="${testid}"`).exec(html)?.[1] ?? '';
  it('the frame bar: the house mark and "Sample report" left; "Report ready" and the Skip pill to /#sample right; 56 px and a hairline', async () => {
    const { html } = await render('static');
    const bar = /data-testid="landing-frame-bar"[\s\S]*?<\/a>/.exec(html)?.[0] ?? '';
    // session 11 step 2: the label is one content string; the words after the first sit in their own span (prior pin: "Sample report" in one run)
    expect(bar).toMatch(/data-icon="house"[\s\S]*Sample<span[^>]*> report<\/span>[\s\S]*Report ready[\s\S]*href="\/#sample"[\s\S]*Skip/);
    for (const c of ['min-h-14', 'border-b', 'border-report-line']) expect([c, classOf(html, 'landing-frame-bar').includes(c)]).toEqual([c, true]);
    const skip = /<a[^>]*href="\/#sample"[^>]*>(?:(?!<\/a>)[\s\S])*Skip/.exec(bar)?.[0] ?? '';
    for (const c of ['min-h-11', 'rounded-full', 'bg-report-tile', 'focus-visible:outline-2']) expect([c, skip.includes(c)]).toEqual([c, true]);
  });
  // Session 11 step 2 (C3): on a phone the bar label reads "Sample" (index.html:473 .fb-x { display:none } at <=640, :536 Sample<span class="fb-x">
  // report</span>). One content key still (sample.bar); the binding splits the resolved text as it does for the wordmark and the TM sign (brandOf, tmOf).
  it('the frame bar label: "Sample report", the words after the first hidden at <=640 so a phone reads "Sample"', async () => {
    const { html } = await render('static');
    const bar = /data-testid="landing-frame-bar"[\s\S]*?<\/a>/.exec(html)?.[0] ?? '';
    const tail = /Sample<span class="([^"]*)"[^>]*> report<\/span>/.exec(bar);
    expect(tail?.[1]?.split(' ')).toContain('max-[640px]:hidden');
    expect(bar.replace(/<[^>]+>/g, '')).toContain('Sample report');
  });
  it('the frame keeps the artifact height (562, 582 on a phone, 542 at 360) and scrolls; the demo sits in the rounded inset stage; the caption is outside the card', async () => {
    const { html } = await render('static');
    const dm = classOf(html, 'landing-dm');
    // Session 10 step C (dated 2026-11-30): on a phone the checklist box is the narrow one (five 40 px rows, index.html:263 .dm.narrow), so the area is
    // 8 + 340 + 8 + 218 + 8 = 582 (542 with the 300 stage at 360) and the frame 640 as the artifact at 390. Prior pins: 550 and 510.
    for (const c of ['h-[562px]', 'overflow-y-auto', 'max-[640px]:h-[582px]', 'max-[360px]:h-[542px]']) expect([c, dm.includes(c)]).toEqual([c, true]);
    const stage = classOf(html, 'landing-stage');
    for (const c of ['h-[340px]', 'rounded-[18px]', 'max-[360px]:h-[300px]']) expect([c, stage.includes(c)]).toEqual([c, true]);
    // task-474 step D (a): the demo is the animation (its own stage, below the scene slot); prior pin: the loading view sat inside this stage.
    expect(html.indexOf('data-testid="landing-stage"')).toBeLessThan(html.indexOf('data-testid="landing-demo"'));
    const frameEnd = html.indexOf('data-testid="landing-caption"');
    expect(frameEnd).toBeGreaterThan(html.indexOf('id="sample"'));
    expect(classOf(html, 'landing-caption')).not.toMatch(/px-4/);
    const css = fs.readFileSync(path.join(process.cwd(), 'src/app/globals.css'), 'utf8');
    expect(css).toMatch(/\.landing-frame \[data-block="checked-skip"\] \{ display: none; \}/);
  });
  it('degraded (no demo): the stage holds only what the server sent (the scene here, no demo); the sample shows in the frame', async () => {
    const { html } = await render('degraded');
    expect(html).not.toMatch(/data-testid="landing-demo"/);
    expect(html).toMatch(/data-testid="landing-stage"/);
    expect(html).toMatch(/data-testid="landing-dm"[\s\S]*id="sample"/);
  });
  it('Know the lot: 5fr/7fr split with a 64 px gap and 96 px section padding (64 on a phone); h2 700 40/48; lede 19/30; the uses card rows 180 px + text', async () => {
    const { html } = await render('static');
    const split = classOf(html, 'static-uses');
    for (const c of ['grid-cols-[minmax(0,5fr)_minmax(0,7fr)]', 'gap-16', 'py-24', 'max-[640px]:py-16', 'max-[1080px]:grid-cols-1']) expect([c, split.includes(c)]).toEqual([c, true]);
    const h2 = /<h2[^>]*class="([^"]*)"[^>]*>Know the lot/.exec(html)?.[1] ?? '';
    for (const c of ['text-[40px]', 'leading-[48px]', 'font-bold', 'tracking-[-.025em]', 'max-[640px]:text-[30px]']) expect([c, h2.includes(c)]).toEqual([c, true]);
    expect(html).toMatch(/class="[^"]*text-\[19px\][^"]*leading-\[30px\][^"]*"[^>]*>A lot sells/);
    expect(html).toMatch(/grid-cols-\[180px_minmax\(0,1fr\)\]/);
    expect(classOf(html, 'static-column')).toMatch(/gap-0/);
  });
});

// task-474 walk fix step 2c (RR-0581; dated 2026-11-30): the trust sheet, values from landing-v11/src.html :264-273 and :343-345, :370-373, :390:
// a 20-column sheet: the heading cell spans 10, the two big figures 5 each, the five citywide figures 4 each (one row of five); a big number over a
// small grey label in every cell; two columns at 1080, one at 360.
describe('task-474 walk fix step 2c: the trust sheet', () => {
  it('heading 10, big 5 + 5, five small tiles of 4 in one row; each tile a number over its label; the band padding 64 (48 on a phone)', async () => {
    const { html, values } = await render('static');
    const sheet = /data-testid="landing-figures"[^>]*class="([^"]*)"/.exec(html)?.[1] ?? /class="([^"]*)"[^>]*data-testid="landing-figures"/.exec(html)?.[1] ?? '';
    // task-474 walk fix step 2d (dated 2026-11-30): the sheet and the steps list start at the content edge (no list indent; the walk picture showed 20 px).
    for (const c of ['grid-cols-[repeat(20,minmax(0,1fr))]', 'max-[1080px]:grid-cols-2', 'max-[360px]:grid-cols-1', 'ps-0']) expect([c, sheet.includes(c)]).toEqual([c, true]);
    expect((html.match(/\[grid-column:span_10\/span_10\]/g) ?? []).length).toBe(1);
    expect((html.match(/\[grid-column:span_5\/span_5\]/g) ?? []).length).toBe(2);
    expect((html.match(/\[grid-column:span_4\/span_4\]/g) ?? []).length).toBe(5);
    for (const k of ['lots', 'regulations', 'buildings', 'builds', 'map_areas']) {
      const tile = new RegExp(`data-testid="landing-checked-${k}"[\\s\\S]*?</li>`).exec(html)?.[0] ?? '';
      expect([k, tile]).toEqual([k, expect.stringMatching(new RegExp(`text-\\[34px\\][^>]*>${values[`checked.citywide.${k}`]}</span><span[^>]*text-\\[15px\\][^>]*>${values[`checked.citywide.${k}.label`]}</span>`))]);
    }
    expect(html).toMatch(/<h2[^>]*class="[^"]*text-\[48px\][^"]*"[^>]*>Sized\. Costed\. Sourced\./);
    expect(html).toMatch(/class="[^"]*bg-report-band[^"]*max-\[640px\]:py-12/);
  });
});

// task-474 walk fix step 2d (RR-0581; dated 2026-11-30): the steps, values from landing-v11/src.html :275-310 and phone :376-377: three columns
// (one at 1080), each a framed picture panel (.vis 248, 228 on a phone) above the number, the h3 (22/30) and the text (16/26, 34ch); step 1 the
// search pill with its caret; step 2 the option rows (.gl/.gi: a 72 px house thumbnail, the option label, the name, the max build line).
describe('task-474 walk fix step 2d: the steps', () => {
  it('each picture is a framed panel above its number and title; the number is on the title (after the panel); three columns, one at 1080', async () => {
    const { html } = await render('static');
    const list = /data-testid="landing-how-items"[^>]*class="([^"]*)"/.exec(html)?.[1] ?? /class="([^"]*)"[^>]*data-testid="landing-how-items"/.exec(html)?.[1] ?? '';
    for (const c of ['grid-cols-3', 'gap-8', 'mt-12', 'max-[1080px]:grid-cols-1', 'ps-0']) expect([c, list.includes(c)]).toEqual([c, true]);
    const vis = html.match(/data-testid="landing-vis"[^>]*class="[^"]*h-\[248px\][^"]*max-\[640px\]:h-\[228px\]/g) ?? html.match(/class="[^"]*h-\[248px\][^"]*max-\[640px\]:h-\[228px\][^"]*"[^>]*data-testid="landing-vis"/g) ?? [];
    // task-474 walk fix step 3A (dated 2026-11-30): step 3's alert card is now a panel; prior pin 2 (step 1 and step 2).
    expect(vis.length).toBe(3);
    const step1 = /data-testid="landing-vis"[\s\S]*?<\/h3>/.exec(html)?.[0] ?? '';
    expect(step1).toMatch(/landing-pill[\s\S]*bg-report-amber[\s\S]*<h3[^>]*before:content-\[counter\(s\)\][^>]*>Enter a Toronto address/);
    expect(html).toMatch(/<h3[^>]*text-\[22px\][^>]*leading-\[30px\]/);
    expect(html).toMatch(/class="[^"]*max-w-\[34ch\][^"]*"[^>]*>Just the street address\./);
  });
  it('the option rows: a 72 px thumbnail with the house mark, the label in amber ink 12/16, the name 14/19 truncated, the max build line 13/18', async () => {
    const { html } = await render('static');
    const opts = /data-testid="landing-options"[^>]*>([\s\S]*?)<\/div><h3/.exec(html)?.[1] ?? '';
    expect((opts.match(/data-icon="house"/g) ?? []).length).toBe(3);
    expect(opts).toMatch(/h-\[52px\]/);
    expect(opts).toMatch(/text-xs leading-4 font-semibold text-report-amber-ink/);
    expect(opts).toMatch(/truncate text-sm leading-\[19px\]/);
    expect(opts).toMatch(/text-\[13px\] leading-\[18px\][^"]*text-report-muted/);
  });
});

// task-474 walk fix step 3A (RR-0599 item 4, RR-0581; dated 2026-11-30): the steps drawn as the artifact's markup (landing-v11/src.html :275-310,
// :500-511): the heading on one line (#how .h2 max-width none, :276); three equal panels (.vis 248) with step 3's alert card (.acard: the bell and
// the sample address, the New tag, one option row, the Approved nearby pill); "Report" in amber ink with a small TM (index.html .bpr-r, .bpr-tm).
// RR-0601 (operator, 2026-11-30: "its just a sample so the numbers don't matter"): the card's "Now up to N sq ft" line is drawn as the artifact
// draws it, N the largest sized option of the committed sample (the server picks it; the binding draws the value as sent).
describe('task-474 walk fix step 3A: the steps as the artifact draws them', () => {
  it('the heading has no measure (one line); each step stretches its column (the list item wrapper and label grow)', async () => {
    const { html } = await render('static');
    expect(html).toMatch(/<h2[^>]*max-w-none[^>]*>From one address to costed options\./);
    const li = /class="([^"]*\[counter-increment:s\][^"]*)"/.exec(html)?.[1] ?? '';
    // task-474 walk fix step 3A follow-up (dated 2026-11-30): the label takes the full width (the Mantine wrapper is a column flex; flex-1 alone grew
    // its height, the 1440 picture showed step 1 at 259 of 365). Prior pin: flex-1 only.
    expect(li).toContain('div&gt;span]:w-full'); // the class [&>div>span]:w-full as the server html escapes it
  });
  it('three framed panels; the third is the alert card: bell and address, New, one option row with no max line and the bigger figure, the nearby pill', async () => {
    const { html } = await render('static');
    expect((html.match(/data-testid="landing-vis"/g) ?? []).length).toBe(3);
    const card = /data-testid="landing-alert"[\s\S]*?<\/h3>/.exec(html)?.[0] ?? '';
    expect(card).toMatch(/data-icon="bell"[\s\S]*24 Sample Avenue[\s\S]*>New<[\s\S]*data-testid="landing-alert-row"[\s\S]*data-icon="house"[\s\S]*Approved nearby/); // RR-0602: the pill text continues with the sample address
    const row = /data-testid="landing-alert-row"[\s\S]*?Approved nearby/.exec(html)?.[0] ?? '';
    expect(row).not.toMatch(/Max build/);
    // task-474 RR-0602 (dated 2026-11-30): the sample's illustrative figure and nearby address, the option as the artifact (Option 2). Prior pin: 4,435.
    expect(row).toMatch(/Option 2[\s\S]*Detached House \(Flat Roof\)[\s\S]*Can you build bigger\? Now up to <b[^>]*>3,122 sq ft<\/b>/);
    expect(card).toMatch(/Approved nearby · 12 Sample Ave</);
    expect(html).not.toMatch(/data-testid="landing-picture"/);
  });
  it('"Report" in the step 2 title is amber ink with a small raised TM; the words are the content string as written', async () => {
    const { html } = await render('static');
    expect(html).toMatch(/<h3[^>]*>Get The Building Possibilities <span[^>]*text-report-amber-ink[^>]*>Report<span[^>]*text-\[\.46em\][^>]*>™<\/span><\/span>/);
    expect(textOf(html)).toContain('Get The Building Possibilities Report™');
  });
});

// task-474 walk fix step 3B (RR-0599 items 5, 6, 8; RR-0600 item 9; dated 2026-11-30): the landing's close and plans drawn as the artifact
// (landing-v11/src.html :311-329, phone :378-379): the section 96 with a top hairline; the heading 800 56/60 at 14ch (38/42 on a phone); four
// equal white cards (radius 20, padding 24, gap 16, button at the bottom), the trial card ringed amber with the amber button, the others the white
// outlined button; the price and "/ month" on one line (800 36/40, small 500 16/24), the tax line under (13/18); the ticks over a hairline with the
// value and its unit word in ink 600 (.ticks b). The plans page keeps its own class set.
describe('task-474 walk fix step 3B: the close and the plans', () => {
  const section = async (): Promise<string> => {
    const { html } = await render('static');
    return /<section[^>]*id="pricing"[\s\S]*?<\/section>/.exec(html)?.[0] ?? '';
  };
  it('the section 96 with a top hairline; the heading 800 56/60 at 14ch (38/42 on a phone)', async () => {
    const s = await section();
    const cls = /^<section[^>]*class="([^"]*)"/.exec(s)?.[1] ?? '';
    // task-474 walk fix step 3B follow-up (dated 2026-11-30; the 1440 picture): the hairline the full width, the heading balanced, the cards stretched
    // to one height (Mantine Group centres its items). Prior: py-24, border-t, border-report-line only.
    for (const c of ['py-24', 'border-t', 'border-report-line', 'mx-[calc(50%-50vw)]']) expect([c, cls.split(' ').includes(c)]).toEqual([c, true]);
    expect(s).toMatch(/<h2[^>]*class="[^"]*max-w-\[14ch\] text-balance/);
    expect(s).toMatch(/grid-cols-4 items-stretch gap-4/);
    expect(s).toMatch(/<h2[^>]*class="[^"]*max-w-\[14ch\][^"]*text-\[56px\][^"]*leading-\[60px\][^"]*font-extrabold[^"]*max-\[640px\]:text-\[38px\][^"]*"[^>]*>Try it on your next listing\./);
  });
  it('four equal cards: four columns gap 16 (two at 1080, one at 640), each white, radius 20, padding 24, a column; the first ringed amber', async () => {
    const s = await section();
    expect(s).toMatch(/data-testid="landing-plans"[^>]*class="[^"]*grid-cols-4[^"]*gap-4[^"]*max-\[1080px\]:grid-cols-2[^"]*max-\[640px\]:grid-cols-1|class="[^"]*grid-cols-4[^"]*gap-4[^"]*max-\[1080px\]:grid-cols-2[^"]*max-\[640px\]:grid-cols-1[^"]*"[^>]*data-testid="landing-plans"/);
    const cards = s.match(/class="[^"]*rounded-\[20px\][^"]*bg-report-card[^"]*p-6[^"]*"/g) ?? [];
    expect(cards.length).toBe(4);
    expect((s.match(/ring-2 ring-inset ring-report-amber/g) ?? []).length).toBe(1);
    expect(s).not.toMatch(/border border-report-line bg-report-card p-5/);
  });
  it('the price and "/ month" on one line, the tax under; the trial headline is the same figure size, Card required under it', async () => {
    const s = await section();
    expect(s).toMatch(/<p[^>]*text-\[36px\][^>]*leading-10[^>]*font-extrabold[^>]*>(<span[^>]*>)?\$9\.99(<\/span>)?<small[^>]*ms-\[\.25em\][^>]*text-base[^>]*leading-6[^>]*font-medium[^>]*>\/ month<\/small><\/p>/);
    expect(s).toMatch(/\/ month<\/small><\/p><p[^>]*text-\[13px\][^>]*leading-\[18px\][^>]*>CAD, plus HST/);
    expect(s).toMatch(/text-\[36px\][^>]*>1 month free<\/p><p[^>]*text-\[13px\][^>]*>Card required/);
    expect(s).toMatch(/text-\[28px\][^>]*leading-\[34px\][^>]*>Call for a quote/);
  });
  it('the ticks over a hairline; the value and its unit word in ink 600; the buttons at the bottom (the trial amber with its arrow, the rest outlined)', async () => {
    const s = await section();
    expect(s).toMatch(/border-t border-report-line pt-4/);
    expect(s).toMatch(/Up to <b[^>]*font-semibold[^>]*text-report-ink[^>]*>40 reports<\/b> a month/);
    expect(s).toMatch(/<p[^>]*><b[^>]*>[\d,]+ reports<\/b><\/p>/); // the trial tick: the whole line is the value and its unit
    expect(s).toMatch(/Then Basic, \$9\.99 \/ month, CAD, plus HST\. Cancel any time\.[\s\S]*?Start free trial[\s\S]*?data-icon="arrow"/);
    expect((s.match(/ring-1 ring-inset ring-report-button-border/g) ?? []).length).toBe(3);
  });
});

// task-474 walk fix step 3C (RR-0599 item 7; dated 2026-11-30): the landing's footer laid out as the artifact (landing-v11/src.html :331-336,
// :539-545): the top row (the wordmark left; Pricing and the footer links right), then the legal line (72ch, t2), then the copyright; 14/22,
// 48 above and 64 below, on the band. The one shared footer section and its texts are unchanged (footerNode.ts unedited; T3 in
// static-page.logic.test.ts): the wordmark and Pricing are the bar's own parts (nav.home; the bar link to the plans section).
describe('task-474 walk fix step 3C: the landing footer', () => {
  it('the top row (wordmark, then Pricing and the three footer links), then the legal line, then the copyright; 14/22, 48 above and 64 below', async () => {
    const { html } = await render('static');
    const f = /data-testid="static-footer"[\s\S]*$/.exec(html)?.[0] ?? '';
    expect(f).toMatch(/data-testid="landing-footer-top"[\s\S]*?Max<span[^>]*>BLD<\/span>[\s\S]*?href="\/#pricing"[^>]*>[\s\S]*?Pricing[\s\S]*?href="\/terms"[\s\S]*?href="\/privacy"[\s\S]*?href="\/help"[\s\S]*?data-testid="static-legal"[\s\S]*?data-testid="static-copyright"/);
    expect(html).toMatch(/class="[^"]*pt-12[^"]*pb-16[^"]*"[^>]*data-testid="static-footer"|data-testid="static-footer"[^>]*class="[^"]*pt-12[^"]*pb-16/);
    // task-474 walk fix step 3C follow-up (dated 2026-11-30; the 1440 picture: the link words sat 10 px above the wordmark line): each link centres its
    // words in its 44 px (src.html:335 footer .ln a inline-flex, align-items center).
    expect(f).toMatch(/<a[^>]*class="[^"]*inline-flex items-center justify-center h-auto min-h-11[^"]*"[^>]*href="\/terms"|href="\/terms"[^>]*class="[^"]*inline-flex items-center justify-center h-auto min-h-11/);
    expect(f).toMatch(/data-testid="static-legal"[^>]*class="[^"]*max-w-\[72ch\]|class="[^"]*max-w-\[72ch\][^"]*"[^>]*data-testid="static-legal"/);
  });
});

// task-474 step D (a) (RR-0601, RR-0603; dated 2026-11-30): the sample box as the artifact draws it (landing-v11/index.html :533-560, the CSS
// :168-200, :253-271, :472-499): the animation root holds the stage (the scene svg and the MaxBLD mark over it) and, BELOW the stage, the checklist
// box (#fwin) whose lines are the demo's own lines (verb while working, the fact with its number in bold when done). The still checklist lines
// session 4 left inside the stage (the shared loading view) are gone.
describe('task-474 step D (a): the sample box, the stage with the mark and the checklist box below it', () => {
  it('the animation sits in the frame area before the sample: the stage (svg, mark) then the checklist box; no still loading lines', async () => {
    const { html } = await render('static');
    const root = /<div[^>]*data-testid="landing-demo"[^>]*>/.exec(html)?.[0] ?? '';
    expect(root).toMatch(/class="lsa"/);
    const at = html.indexOf('data-testid="landing-demo"');
    expect(at).toBeGreaterThan(html.indexOf('data-testid="landing-dm"'));
    expect(at).toBeLessThan(html.indexOf('id="sample"'));
    const box = html.slice(at, html.indexOf('id="sample"'));
    expect(box).toMatch(/<div class="stage" data-part="stage"><svg[^>]*role="img"[\s\S]*<div class="ovl"><div class="wmk" data-part="wmk" aria-hidden="true">Max<b>BLD<\/b><\/div>/); // step D (b): the engine finds its parts by data-part
    expect(box.indexOf('class="fwin"')).toBeGreaterThan(box.indexOf('class="stage"'));
    expect(box).toMatch(/<div class="fwin" data-part="fwin"><p class="ready" data-part="ready">[^<]*<\/p><div class="fclip" data-part="fclip"><ol class="facts" data-part="facts" aria-label="Checks for this lot" aria-busy="true">/);
    expect(html).not.toMatch(/report-check-line/);
  });
  it('the checklist lines are the demo lines in order: each verb, and the fact with its number bold (the count-up target)', async () => {
    const { html, values } = await render('static');
    const l = await readLanding(fixtureDb('ok'));
    const lines = l.report.demo?.checked?.groups.flatMap((g) => g.lines) ?? [];
    expect(lines.length).toBe(5);
    const lis = [...html.matchAll(/<li data-key="([^"]+)" data-verb="([^"]*)"><span class="ic" aria-hidden="true">[\s\S]*?<\/span><span class="tx">([\s\S]*?)<\/span><\/li>/g)];
    expect(lis.map((m) => m[1])).toEqual(lines.map((x) => x.key));
    lis.forEach((m, i) => {
      const x = lines[i]!;
      const v = values[`checked.citywide.${x.key}`] as string;
      expect([x.key, m[2], m[3]]).toEqual([x.key, x.verb, `<b class="num">${v}</b>${x.text.slice(v.length)}`]);
    });
  });
  // step D (b): the artifact places the ready line IN the checklist box (index.html :1146 placeReady, the app view: fwin.prepend(ready)); prior: the end slot.
  it('the ready line is the demo ready text, first in the checklist box (the artifact app view)', async () => {
    const { html } = await render('static');
    expect(html).toMatch(/<div class="fwin" data-part="fwin"><p class="ready" data-part="ready">The Building Possibilities Report for 24 Sample Avenue is ready\.<\/p>/);
    expect(html).toMatch(/<div class="end"><\/div>/);
  });
  it('the styles: the stage 340 px (300 at 360), radius 18, the mark at 16/14, the box under it; ported verbatim under .lsa from the artifact', () => {
    const css = fs.readFileSync(path.join(process.cwd(), 'src/components/surfaces/web/landing-sample.css'), 'utf8');
    expect(css).toMatch(/\.lsa \.stage \{ position:relative; width:100%; height:var\(--stage-h\); border-radius:18px; overflow:hidden; isolation:isolate;/);
    expect(css).toMatch(/\.lsa \.wmk \{ position:absolute; left:16px; bottom:14px; font:800 13px\/16px var\(--sans\)/);
    expect(css).toMatch(/\.lsa \.fwin \{ position:relative; height:calc\(var\(--fh, 168px\) \+ 18px\); padding:8px 10px; border-radius:16px;/);
    expect(css).toMatch(/@media \(max-width: 360px\) \{ \.lsa \{ --stage-h:300px \} \}/);
    const src = fs.readFileSync(path.join(process.cwd(), 'src/components/surfaces/web/LandingSampleAnimation.tsx'), 'utf8');
    expect(src).toMatch(/^'use client';/);
    expect(fs.readFileSync(path.join(process.cwd(), 'src/app/globals.css'), 'utf8')).toMatch(/@import "\.\.\/components\/surfaces\/web\/landing-sample\.css";/);
  });
});

// task-474 step D (b) (RR-0604, operator: "the animation doesn't run"): the artifact's scene engine (landing-v11/index.html :690-1335, wire.js
// playback) ported into LandingSampleAnimation.tsx, started in useEffect. It draws t = 0 at once ("Building the sample", the progress line at 0),
// plays when the box is 35% in view, and every visible state is a function of t (seek). The built options, their names and sizes, the "Max build:"
// words and the unit are the sample's option rows; the lot lines and the by-law roll stay the artifact's illustration.
describe('task-474 step D (b): the scene engine plays the sample box', () => {
  type IoCb = (es: Array<{ isIntersecting: boolean; intersectionRatio: number }>) => void;
  let ios: IoCb[] = [];
  beforeEach(() => {
    ios = [];
    vi.stubGlobal('IntersectionObserver', class { constructor(cb: IoCb) { ios.push(cb); } observe(): void {} disconnect(): void {} unobserve(): void {} });
    vi.stubGlobal('requestAnimationFrame', () => 1);
    vi.stubGlobal('cancelAnimationFrame', () => undefined);
  });
  afterEach(() => { cleanup(); vi.unstubAllGlobals(); });
  const live = async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const l = await readLanding(fixtureDb('ok'));
    const r = mount(provided(h(StaticBinding, { tree: golden('static').props as StaticNode, content: CONTENT, values: l.values, report: { ...l.report, picture: IMAGE, scene: IMAGE } })));
    const demo = (window as Window & { __lsaDemo?: SampleController }).__lsaDemo;
    if (demo === undefined) throw new Error('the engine did not start');
    const q = (sel: string): HTMLElement => { const e = r.container.querySelector<HTMLElement>(sel); if (e === null) throw new Error(`no ${sel}`); return e; };
    const lis = [...r.container.querySelectorAll<HTMLLIElement>('[data-part="facts"] > li')];
    return { l, demo, q, lis };
  };

  it('the built options are the sample option rows that carry a size (label, name, size; numbered by their report place); the play marks follow', () => {
    const { options, words } = sceneOptionsOf(sampleView());
    // Session 9 (RR-0604, RR-0609 "yes 8 options"; dated 2026-11-30, supersedes Option 2 and 3 only): all eight options of the full sample are built.
    expect(options).toEqual([
      { n: 1, label: 'Option 1', name: 'Detached House (Pitched Roof)', size: 2480 }, { n: 2, label: 'Option 2', name: 'Detached House (Flat Roof)', size: 1650 },
      { n: 3, label: 'Option 3', name: 'Houseplex (4 Units)', size: 4137 }, { n: 4, label: 'Option 4', name: 'House with a Secondary Suite', size: 2950 },
      { n: 5, label: 'Option 5', name: 'Garden Suite', size: 1280 }, { n: 6, label: 'Option 6', name: 'Laneway Suite', size: 1180 },
      // task-138 (MF-141 C2, dated 2026-12-20; RR-1227 supersedes RR-0609 for the sample report's listed options only, thirteen, prior eight; RR-0609 stands for the eight animated models; plan section 5 row 45): the eight built options by id number; o7 has no label, its name Addition Back at 540; o9 to o13 have no model and are not built;
      // prior pin { n: 7, label: 'Option 7', name: 'Renovation (Rear Addition)', size: 640 }, numbered by place.
      { n: 7, label: '', name: 'Addition Back', size: 540 }, { n: 8, label: 'Option 8', name: 'Houseplex (6 Units)', size: 5420 },
    ]);
    expect(words).toEqual({ max: 'Max build:', unit: 'sq ft' });
    expect(timesOf(options.length)).toEqual({ T_FOLD: 34600, T_READY: 35850, T_DONE: 37650 }); // task-563 (RR-1306): the engine's pace; prior 26200, 27450, 29250
    expect(timesOf(options.length).T_FOLD).toBe(loaderEngine().marks().T_FOLD);
  });

  it('server markup: the option label and the by-law card over the stage; the frame bar status and the progress fill the engine drives', async () => {
    const { html } = await render('static');
    expect(html).toMatch(/<div class="lab" data-part="lab" aria-hidden="true"><div class="lab-in" data-part="labIn"><span class="lab-o" data-part="labO"><\/span><span class="lab-t" data-part="labT"><\/span><span class="lab-m">Max build: <b data-part="labN">0<\/b> sq ft<\/span><\/div><\/div>/);
    expect(html).toMatch(/<div class="bl" data-part="bl" aria-hidden="true"><div class="bl-h"><span>Zoning By-law 569-2013<\/span><span>Toronto<\/span><\/div><div class="bl-bar"><i data-part="blBar"><\/i><\/div><div class="bl-win"><div class="bl-roll" data-part="blRoll"><\/div><\/div><\/div>/);
    expect(html).toMatch(/<span[^>]*data-testid="landing-status"/);
    expect(html).toMatch(/data-testid="landing-prog"[^>]*><div[^>]*class="[^"]*lsa-prog-fill/);
    const css = fs.readFileSync(path.join(process.cwd(), 'src/components/surfaces/web/landing-sample.css'), 'utf8');
    expect(css).toMatch(/\.lsa \.bl-r \{ display:grid; grid-template-columns:88px 1fr 20px;/);
    expect(css).toMatch(/\.landing-frame \.lsa-prog-fill \{ display:block; height:100%; background:var\(--color-report-amber\); transform-origin:0 50%; transform:scaleX\(0\) \}/);
    const src = fs.readFileSync(path.join(process.cwd(), 'src/components/surfaces/web/LandingSampleAnimation.tsx'), 'utf8');
    expect(src).not.toMatch(/@ts-nocheck/);
    expect(src).toMatch(/useEffect\(/);
  });

  // Session 9 (RR-0608 "are hope you are not building two different one", RR-0609): ONE web scene engine, a neutral module (no React, no client
  // marker) the landing uses now and task-481 imports later; LandingSampleAnimation.tsx is the thin wrapper (markup, useEffect) and holds no engine.
  // task-563 P8 (inverted; prior: sampleScene.ts declared cityLayer and specsAll, its own engine copy): the split: sampleScene.ts holds the glue and the
  // player and declares no engine; it imports the one engine by relative path.
  it('the split: sampleScene.ts holds the glue and the player and declares no engine; it imports the one engine by relative path; the wrapper declares none of it', () => {
    const eng = fs.readFileSync(path.join(process.cwd(), 'src/components/surfaces/web/sampleScene.ts'), 'utf8');
    expect(eng).not.toMatch(/@ts-nocheck/);
    expect(eng).not.toMatch(/from 'react'/);
    expect(eng).not.toMatch(/^'use client';/);
    for (const name of ['startSample', 'sceneOptionsOf', 'timesOf']) expect(eng).toMatch(new RegExp(`(function|const) ${name}\\b`));
    for (const name of ['cityLayer', 'specsAll', 'modelSVG', 'faces', 'boxS', 'gableS']) expect([name, new RegExp(`(function|const) ${name}\\b`).test(eng)]).toEqual([name, false]);
    expect(eng).toMatch(/from '\.\.\/\.\.\/\.\.\/\.\.\/mobile\/src\/lib\/buildScene';/);
    const wrap = fs.readFileSync(path.join(process.cwd(), 'src/components/surfaces/web/LandingSampleAnimation.tsx'), 'utf8');
    expect(wrap).toMatch(/from '@\/components\/surfaces\/web\/sampleScene';/);
    for (const name of ['startSample', 'sceneOptionsOf', 'timesOf', 'cityLayer', 'specsAll', 'TIMING']) expect(wrap).not.toMatch(new RegExp(`(function|const) ${name}\\b`));
  });

  it('starts at t = 0: the city and the lot drawn, the first line working, "Building the sample", the progress line at 0; 35% in view plays', async () => {
    const { demo, q, lis, l } = await live();
    expect(demo.state).toBe('idle');
    expect(q('[data-testid="landing-status"]').textContent).toBe('Building the sample');
    expect(q('.lsa-prog-fill').style.transform).toBe('scaleX(0.000)');
    expect(q('[data-part="city"]').innerHTML).toMatch(/<path d="M/);
    expect(lis).toHaveLength(10);
    const first = l.report.demo?.checked?.groups[0]?.lines[0];
    expect(lis[0]?.className).toBe('on');
    // Session 10 (dated 2026-11-30): one ellipsis. The server verbs already end with one ("Loading the lot…"); the engine adds one only when the verb
    // has none (3201 showed "Loading the lot……"). Prior pin: the verb plus a second ellipsis.
    expect(first?.verb.endsWith('…')).toBe(true);
    expect(lis[0]?.querySelector('.tx')?.textContent).toBe(first?.verb);
    expect(lis.every((li) => !/(…|\.\.\.)(…|\.\.\.)/.test(li.querySelector('.tx')?.textContent ?? ''))).toBe(true);
    expect(lis[1]?.style.opacity).toBe('0');
    act(() => { ios.forEach((cb) => cb([{ isIntersecting: true, intersectionRatio: 0.4 }])); });
    expect(demo.state).toBe('playing');
  });

  // Session 9 (RR-0609, dated 2026-11-30): eight options build from 7 s, 2.4 s each (Option 2 from 9.4 s, Option 3 from 11.8 s); prior pins 8 s and 11.7 s.
  // task-563 (RR-1306): the engine's pace, 3.45 s each: Option 2 from 10.45 s, Option 3 from 13.9 s; the seeks keep their place in each window
  // (prior 10.4 s and 14.1 s, the progress at 5 s 0.182 of 27,450 ms)
  it('seek: at 5 s the five citywide lines are done with their full counts and the by-law card is in; at 11.45 s Option 2 builds; at 17.25 s Option 3 is built', async () => {
    const { demo, q, lis, l } = await live();
    act(() => demo.seek(5000));
    const lines = l.report.demo?.checked?.groups.flatMap((g) => g.lines) ?? [];
    lines.forEach((x, i) => {
      expect(lis[i]?.className).toBe('');
      expect(lis[i]?.querySelector('.num')?.textContent).toBe(l.values[`checked.citywide.${x.key}`]);
    });
    expect(Number(q('[data-part="bl"]').style.opacity)).toBeGreaterThan(0);
    expect(q('.lsa-prog-fill').style.transform).toBe('scaleX(0.139)');
    expect(q('[data-part="dyn"]').innerHTML).toMatch(/<path d="M/);
    act(() => demo.seek(11450)); // 1 s into Option 2: its lid is still dropping (the engine row roofF2 d 900, u 440, paced)
    expect([q('[data-part="labO"]').textContent, q('[data-part="labT"]').textContent]).toEqual(['Option 2', 'Detached House (Flat Roof)']);
    const mid = Number(q('[data-part="labN"]').textContent?.replace(/,/g, ''));
    expect(mid).toBeGreaterThan(0);
    expect(mid).toBeLessThan(1650);
    act(() => demo.seek(17250));
    expect([q('[data-part="labO"]').textContent, q('[data-part="labT"]').textContent, q('[data-part="labN"]').textContent]).toEqual(['Option 3', 'Houseplex (4 Units)', '4,137']);
  });

  // Session 11 step 4 (C4, RR-0609: the phone version is the master where the two engines differ): Option 2 is the Processing demo's drawing
  // (small-pages-v8/what-we-checked-demo.html:537-540, SPEC_ALL[2]): the pitched roof lifts, the three floors stay, a fourth storey grows and a
  // flat lid drops on; Option 3 then lifts that lid and the fourth storey (:542). Prior: the landing v11 drawing (taller floors, one flat lid).
  it('Option 2 is the Processing drawing: a fourth storey grows and a flat lid drops on; Option 3 lifts both; the play draws without NaN', async () => {
    // task-563 P9: the drawing is the one engine's rows (ENGINE_NUMBERS.BUILD_SEQUENCES), compared as numbers. Prior: a text search of sampleScene.ts's
    // own rows, "box('f4', [0.9, 6.7, 6, 23, 8.4, 10.2], 'neu', { grow: [...8.5], d: 320, u: 640 }), box('roofF2', [...], { drop: 5, d: 860, u: 440 })"
    // and the out map "{ roofF2: { lift: 6, d: 0, u: 340 }, f4: { lift: 6, d: 60, u: 340 } }"
    const rows = ENGINE_NUMBERS.BUILD_SEQUENCES as unknown as { pieces: { id: string; b: number[]; in?: Record<string, unknown> }[]; out?: Record<string, unknown> }[];
    expect(rows[2]?.pieces.map((x) => [x.id, x.b, x.in ?? null])).toEqual([
      ['f1', [0.9, 6.7, 6, 23, 0, 2.8], null], ['f2', [0.9, 6.7, 6, 23, 2.8, 5.6], { drop: 6, d: 300, u: 520 }], ['f3', [0.9, 6.7, 6, 23, 5.6, 8.4], { drop: 6, d: 480, u: 520 }],
      ['f4', [0.9, 6.7, 6, 23, 8.4, 10.2], { grow: [0.9, 6.7, 6, 23, 8.4, 8.5], d: 680, u: 600 }], ['roofF2', [0.7, 6.9, 5.8, 23.2, 10.2, 10.6], { drop: 5, d: 900, u: 440 }],
    ]);
    expect(rows[3]?.out).toEqual({ roofF2: { lift: 6, d: 0, u: 340 }, f4: { lift: 6, d: 40, u: 340 }, f3: { lift: 6, d: 80, u: 340 } });
    const { demo, q } = await live();
    // task-563: the engine's windows (prior 9500, 10400, 11800, 12000, 13000)
    for (const t of [9500, 11450, 13900, 14100, 15100]) { act(() => demo.seek(t)); expect([t, /NaN/.test(q('[data-part="dyn"]').innerHTML)]).toEqual([t, false]); }
    expect(thumbSVG(2)).not.toMatch(/NaN/);
  });

  // Session 9 step 4 (RR-0609 "the master will be the phone version"; dated 2026-11-30): Option 8 (Houseplex (6 Units)) is drawn with the
  // Processing demo's six-unit houseplex (small-pages-v8/what-we-checked-demo.html:541-546, SPEC_ALL[3]); before it the Option 8 window had no
  // drawing and the count read NaN on 3201.
  it('Option 8 builds the six-unit houseplex: mid-build its count is a number below 5,420, at the end of its window 5,420, the model drawn', async () => {
    const { demo, q } = await live();
    act(() => demo.seek(32150)); // 1 s into Option 8 (31.15 s to 34.6 s; task-563, prior 24800 in 23.8 s to 26.2 s)
    expect([q('[data-part="labO"]').textContent, q('[data-part="labT"]').textContent]).toEqual(['Option 8', 'Houseplex (6 Units)']);
    const mid = Number(q('[data-part="labN"]').textContent?.replace(/,/g, ''));
    expect(Number.isFinite(mid)).toBe(true);
    expect(mid).toBeLessThan(5420);
    act(() => demo.seek(34500)); // task-563, prior 26100
    expect(q('[data-part="labN"]').textContent).toBe('5,420');
    expect(q('[data-part="dyn"]').innerHTML).toMatch(/<path d="M/);
    expect(q('[data-part="dyn"]').innerHTML).not.toMatch(/NaN/);
  });

  it('the end: every line done (the artifact lot lines last), the ready line in, "Report ready", the progress line full', async () => {
    const { demo, q, lis } = await live();
    act(() => demo.toEnd());
    expect(demo.state).toBe('done');
    expect(lis.map((li) => li.className)).toEqual(Array(10).fill(''));
    expect(lis[8]?.querySelector('.tx')?.textContent).toBe('Lot area: 2,749 sq ft (255 m²)');
    // RR-0612 item 6 ("change to 8 house types", dated 2026-11-30): the sample's last line counts across the eight house types it builds; prior: 5
    // (the artifact's shared/sample-lot.mjs HOUSE_TYPES, index.html:43 sTypes). The sample only; the real report's line is unchanged.
    expect(lis[9]?.querySelector('.tx')?.textContent).toBe('196 by-law checks across 8 house types');
    expect(q('[data-part="ready"]').textContent).toBe('The Building Possibilities Report for 24 Sample Avenue is ready.');
    expect(q('[data-part="ready"]').style.opacity).toBe('1');
    expect(q('[data-testid="landing-status"]').textContent).toBe('Report ready');
    expect(q('.lsa-prog-fill').style.transform).toBe('scaleX(1.000)');
  });

  // Session 10 step A (RR-0608 "ending of the animation needs to jump to the branded report summary like the artifact ... Nor is the building
  // possibilites report brand with an icon and the summary is not without images", RR-0604 (2)): the fold builds the report top, the cover
  // (landing-v11/index.html:557), and the end settles it as the top of the full sample (index.html:1333-1365, the report view).
  it('server markup: the cover over the stage: the MaxBLD mark, the lockup with its icon and small TM, the address, a cell per option', async () => {
    const { html } = await render('static');
    const cover = /<div class="cover" data-part="cover">[\s\S]*?<\/nav><\/header><\/div>/.exec(html)?.[0] ?? '';
    expect(cover).toMatch(/^<div class="cover" data-part="cover"><i class="cv-bg" data-part="cvbg"><\/i><header class="rc-cover" aria-labelledby="lsa-rc-title">/);
    expect(cover).toMatch(/<p class="rc-wm" aria-hidden="true">Max<b>BLD<\/b><\/p>/);
    expect(cover).toMatch(/<h2 class="bpr-cover" id="lsa-rc-title"><span class="bpr-mark" aria-hidden="true"><svg[^>]*viewBox="0 0 32 32"[\s\S]*?<\/svg><\/span><span class="bpr-n">The Building Possibilities <span class="bpr-r">Report<span class="bpr-tm">™<\/span><\/span><\/span><\/h2>/);
    expect(cover).toMatch(/<p class="rc-addr"><span class="rc-v">24 Sample Avenue, Toronto<\/span><\/p><nav class="rc-glance" aria-label="13 options"><ol class="rc-gl">/); // task-138 (MF-141 C2, dated 2026-12-20; RR-1227 for the listed options, RR-0609 for the eight animated models; plan section 5 row 46): prior pin "8 options"
    // task-138 (MF-141 C2, dated 2026-12-20; RR-1227 supersedes RR-0609 for the sample report's listed options only, thirteen, prior eight; RR-0609 stands for the eight animated models; plan section 5 rows 26, 46 and 55): two-digit ids and thumb numbers, the rc-go label span only where a label exists; prior regex (o\d), (\d) and a required rc-go span.
    const cells = [...cover.matchAll(/<li><a class="rc-gi" href="#(o\d+)" tabindex="-1"><span class="rc-th" data-thumb="(\d+)"><\/span><span class="rc-gt">(?:<span class="rc-go">([^<]+)<\/span>)?<span class="rc-gn">([^<]+)<\/span><span class="rc-gs">Max build: <b><span class="rc-v">([^<]+)<\/span> sq ft<\/b><\/span><\/span><\/a><\/li>/g)].map((m) => m.slice(1).map((x) => x ?? '').join('|'));
    expect(cells).toEqual([
      'o1|1|Option 1|Detached House (Pitched Roof)|2,480', 'o2|2|Option 2|Detached House (Flat Roof)|1,650', 'o3|3|Option 3|Houseplex (4 Units)|4,137',
      'o4|4|Option 4|House with a Secondary Suite|2,950', 'o5|5|Option 5|Garden Suite|1,280', 'o6|6|Option 6|Laneway Suite|1,180',
      // task-138 (MF-141 C2, dated 2026-12-20; RR-1227 for the listed options, RR-0609 for the eight animated models; plan section 5 row 46): o7 and the five renovation options by their id number with no label (no rc-go span); prior pin 'o7|7|Option 7|Renovation (Rear Addition)|640'.
      'o7|7||Addition Back|540', 'o9|9||Addition Back/Up|920', 'o10|10||Expand Envelope · Full|1,180', 'o11|11||Full Gut Job|1,650',
      'o12|12||Basement Reno · With Underpinning|780', 'o13|13||Basement Reno · No Underpinning|780', 'o8|8|Option 8|Houseplex (6 Units)|5,420',
    ]);
    const css = fs.readFileSync(path.join(process.cwd(), 'src/components/surfaces/web/landing-sample.css'), 'utf8');
    for (const rule of [
      '.lsa .cover { position:absolute; left:50%; top:50%; width:var(--cw); margin-left:calc(var(--cw) / -2); opacity:0; isolation:isolate; perspective:900px; perspective-origin:50% 100%; --cw:calc(100% - 16px) }',
      '.bpr-tm { font-size:.46em; font-weight:500; letter-spacing:0; line-height:0; position:relative; top:-.78em; margin-left:.08em }',
      '.lsa .rc-gl { list-style:none; margin:4px 0 0; padding:0; display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:12px 8px }',
      '.lsa.rv .stage > svg, .lsa.rv .wmk, .lsa.rv .lab, .lsa.rv .bl, .lsa.rv .fwin { display:none }',
      '.landing-frame.lsa-rv .landing-sample [data-section="title"], .landing-frame.lsa-rv .landing-sample [data-section="address"], .landing-frame.lsa-rv .landing-sample [data-section="summary"] { display:none }',
    ]) expect([rule, css.includes(rule)]).toEqual([rule, true]);
  });

  it('the cover pictures: each cell holds the engine drawing of its option (thumbSVG) at its report angle, in one shared frame', async () => {
    const { q } = await live();
    const ths = [...q('[data-part="cover"]').querySelectorAll<HTMLElement>('[data-thumb]')];
    // task-138 (MF-141 C2, dated 2026-12-20; RR-1227 for the listed options, RR-0609 for the eight animated models; plan section 5 row 46): thirteen cells; each is drawn by its id number, and the five with no model (o9 to o13) draw the existing house, thumbSVG(0); prior pin 8 cells by place.
    expect(ths).toHaveLength(13);
    ths.forEach((t) => {
      const n = Number(t.dataset.thumb);
      const ref = document.createElement('div'); ref.innerHTML = thumbSVG(n <= 8 ? n : 0); // the same string, as the DOM serialises it
      expect(t.innerHTML).toBe(ref.innerHTML);
      expect(t.innerHTML).toMatch(/^<svg class="rc-svg" viewBox="-32.91 -20.86 74.36 45.36" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">/);
      expect(t.innerHTML).toMatch(/<path d="M/);
      expect(t.innerHTML).not.toMatch(/NaN/);
    });
    expect(new Set(ths.map((t) => t.innerHTML)).size).toBe(9); // task-138 (MF-141 C2, dated 2026-12-20; RR-1227 for the listed options, RR-0609 for the eight animated models; plan section 5 row 46): eight models and the existing house; prior pin 8
    expect(ths.filter((t) => Number(t.dataset.thumb) > 8).map((t) => t.dataset.thumb)).toEqual(['9', '10', '11', '12', '13']);
  });

  it('the fold: from T_FOLD the cover shows, its card rises and the cells are dealt; at the end the report view: the cover settled over the full sample', async () => {
    const { demo, q } = await live();
    act(() => demo.seek(demo.T_FOLD - 100));
    expect(q('[data-part="cover"]').style.opacity).toBe('0');
    act(() => demo.seek(demo.T_FOLD + 900));
    expect(q('[data-part="cover"]').style.opacity).toBe('1');
    expect(Number(q('[data-part="cvbg"]').style.opacity)).toBeGreaterThan(0.5);
    act(() => demo.toEnd());
    const lsa = q('.lsa'), frame = q('.landing-frame');
    expect(lsa.classList.contains('rv')).toBe(true);
    expect(frame.classList.contains('lsa-rv')).toBe(true);
    expect([q('[data-part="cover"]').style.opacity, q('[data-part="cover"]').style.transform]).toEqual(['1', 'none']);
    q('[data-part="cover"]').querySelectorAll<HTMLElement>('.rc-th').forEach((t) => expect([t.style.opacity, t.style.transform]).toEqual(['1', 'none']));
    q('[data-part="cover"]').querySelectorAll<HTMLAnchorElement>('a.rc-gi').forEach((a) => expect(a.hasAttribute('tabindex')).toBe(false));
    const hint = q('[data-part="schint"]');
    expect(hint.hidden).toBe(false);
    expect(hint.querySelector('a')?.getAttribute('href')).toBe('#sample');
    expect(hint.textContent).toBe('Scroll the sample');
  });

  it('Skip while playing, Replay after (index.html:1343): the frame bar link changes its word, label and icon; Skip jumps to the end; Replay plays from 0', async () => {
    const { demo, q } = await live();
    const ctl = q('[data-testid="landing-frame-bar"] a[href="/#sample"]');
    expect([ctl.textContent, ctl.getAttribute('aria-label')]).toEqual(['Skip', 'Skip to the sample report']);
    act(() => { ios.forEach((cb) => cb([{ isIntersecting: true, intersectionRatio: 0.4 }])); });
    expect(demo.state).toBe('playing');
    act(() => { ctl.click(); });
    expect(demo.state).toBe('done');
    expect([ctl.textContent, ctl.getAttribute('aria-label')]).toEqual(['Replay', 'Replay the sample']);
    expect(ctl.querySelector('path')?.getAttribute('d')).toBe('M2.5 8a5.5 5.5 0 1 0 1.6-3.9M2.5 2.5v3h3');
    expect(q('.lsa').classList.contains('rv')).toBe(true);
    act(() => { ctl.click(); });
    expect(demo.state).toBe('playing');
    expect([ctl.textContent, ctl.getAttribute('aria-label')]).toEqual(['Skip', 'Skip to the sample report']);
    expect(ctl.querySelector('path')?.getAttribute('d')).toBe('M3 3l6 5-6 5zM12 3v10');
    expect(q('.lsa').classList.contains('rv')).toBe(false);
    expect(q('[data-part="schint"]').hidden).toBe(true);
    act(() => demo.toEnd());
    act(() => demo.replay());
    expect(demo.state).toBe('playing');
  });

  // Session 10 step B (RR-0604 (2) "each of the options needs a sample photo", RR-0608 "the summary is not without images"): every place the artifact
  // draws an option picture draws the engine drawing of that option: the step 2 rows and the alert card row (index.html:638 .gth .mth, :507 .acard)
  // and each option card of the sample report (index.html:567 .ropt .pic .model). The server html keeps the house mark until the script fills a slot.
  it('server markup: each option row thumbnail has an empty picture slot naming its option, before the house mark', async () => {
    const { html } = await render('static');
    const opts = /data-testid="landing-options"[^>]*>([\s\S]*?)<\/div><h3/.exec(html)?.[1] ?? '';
    // task-138 (MF-141 C2, dated 2026-12-20; plan section 5 row 26): two-digit ids; prior regex (o\d).
    expect([...opts.matchAll(/<span[^>]*data-thumb-option="(o\d+)"[^>]*><\/span><svg[^>]*data-icon="house"/g)].map((m) => m[1])).toEqual(['o1', 'o2', 'o3']);
    const row = /data-testid="landing-alert-row"[\s\S]*?Approved nearby/.exec(html)?.[0] ?? '';
    expect([...row.matchAll(/data-thumb-option="(o\d+)"/g)].map((m) => m[1])).toEqual(['o2']);
    const css = fs.readFileSync(path.join(process.cwd(), 'src/components/surfaces/web/landing-sample.css'), 'utf8');
    expect(css).toContain('[data-thumb-option]:not(:empty) + svg { display:none }');
    expect(css).toContain('.landing-sample [data-picture] > .lsa-pic {');
  });

  it('the pictures filled: the row slots and each option card of the sample hold the engine drawing of their option', async () => {
    const { q } = await live();
    const as = (n: number): string => { const d = document.createElement('div'); d.innerHTML = thumbSVG(n); return d.innerHTML; };
    const slots = [...document.querySelectorAll<HTMLElement>('[data-thumb-option]')];
    expect(slots.map((e) => e.dataset.thumbOption)).toEqual(['o1', 'o2', 'o3', 'o2']);
    slots.forEach((e) => expect(e.innerHTML).toBe(as(Number(e.dataset.thumbOption?.slice(1)))));
    const cards = [...q('#sample').querySelectorAll<HTMLElement>('article[data-section="option"]')];
    // task-138 (MF-141 C2, dated 2026-12-20; RR-1227 for the listed options, RR-0609 for the eight animated models; plan section 5 row 46): thirteen cards, each pictured by its id number (the five with no model draw the existing house); prior pin eight cards by place.
    expect(cards.map((c) => c.id)).toEqual(['o1', 'o2', 'o3', 'o4', 'o5', 'o6', 'o7', 'o9', 'o10', 'o11', 'o12', 'o13', 'o8']);
    cards.forEach((c) => {
      const n = Number(c.id.slice(1));
      const pic = c.querySelectorAll('[data-picture] > .lsa-pic');
      expect(pic).toHaveLength(1);
      expect(pic[0]?.getAttribute('aria-hidden')).toBe('true');
      expect(pic[0]?.innerHTML).toBe(as(n <= 8 ? n : 0));
    });
  });

  // Session 11 step 1: the pictures in the artifact's report-model look (the symbols rc-m1..7 of index.html:505, made by shared/iso-model.mjs:23-27,
  // :111-112, :127): the lot outline #d98a00 at 1.3 with fill-opacity .2 (the engine's scene lot is #e08a00 at 1.5), the whiter card palette, the
  // lane strips #ece6da, sage trees; their gradient and blur live in an always-drawn 0x0 svg (the stage svg is display:none in the report view).
  it('the pictures draw the artifact report-model look: its lot weight, its whiter palette, sage trees, defs that stay drawn', async () => {
    const { q } = await live();
    for (let n = 1; n <= 8; n++) {
      const s = thumbSVG(n);
      expect(s).toContain('fill="#f59e0b" fill-opacity="0.2" stroke="#d98a00" stroke-opacity="1" stroke-width="1.3"');
      expect(s).not.toContain('#e08a00');
      expect(s).toContain('fill="#ece6da"');
      // task-563 re-pin (RR-1306, the engine's picture): the tree crowns are the engine's flat sage (prior: fill="url(#lsa-sage)" stroke="rgba(92,104,72,.18)")
      expect(s).toContain('fill="#dfe3d2" stroke="rgba(110,92,64,.14)"');
      if (n === 4) continue; // option 4's suite is the one amber piece (iso-model.mjs:26)
      const warm = [...s.matchAll(/fill="#([0-9a-f]{6})"/g)].map((m) => m[1] ?? '').filter((h) => h !== 'f59e0b' && parseInt(h.slice(0, 2), 16) - parseInt(h.slice(4, 6), 16) > 40);
      expect([n, warm]).toEqual([n, []]);
    }
    const defs = q('.lsa').querySelector(':scope > svg.lsa-defs'); expect(defs).not.toBeNull();
    expect(defs?.querySelector('radialGradient#lsa-sage')).not.toBeNull();
    expect(defs?.querySelector('radialGradient#lsa-sph')).not.toBeNull();
    expect(defs?.querySelector('filter#lsa-soft')).not.toBeNull();
    expect(q('[data-part="sv"]').querySelector('defs')).toBeNull();
    const css = fs.readFileSync(path.join(process.cwd(), 'src/components/surfaces/web/landing-sample.css'), 'utf8');
    expect(css).toContain('.lsa > .lsa-defs { position:absolute; width:0; height:0; overflow:hidden }');
  });

  // task-563 C4 (PLAN-563-v4 section 6): every url(#X) the landing draws names an element with id X in the same container (no dangling or doubled id)
  it('no dangling reference: every url(#X) in the drawn landing has one element with id X in the same container, mid-play and at the end', async () => {
    const { demo, q } = await live();
    const check = (): void => {
      const box = q('.lsa'), html = box.innerHTML;
      const ids = [...new Set([...html.matchAll(/url\(#([\w-]+)\)/g)].map((m) => m[1] ?? ''))];
      for (const id of ids) expect([id, box.querySelectorAll(`[id="${id}"]`).length]).toEqual([id, 1]);
    };
    for (const t of [0, 5000, 11450, 32150]) { act(() => demo.seek(t)); check(); }
    act(() => demo.toEnd()); check();
  });

  // Session 11 step 3 (C5): reduced motion is the calm view as the artifact does it (index.html:1376-1379 calm(), :1385-1387): the end drawn at once
  // with every part settled (render allDone), the report view without its settle animation, the .calm class (no CSS motion), no Skip or Replay;
  // play() under reduced motion is the calm view again; a change to reduced motion mid-play goes calm. Prior: reduced motion was toEnd at once.
  it('reduced motion: the calm view at once (settled report view, .calm, no Skip or Replay); play stays calm; turning reduced motion on goes calm', async () => {
    const prior = window.matchMedia;
    let reduce = true; const subs: Array<(e: { matches: boolean }) => void> = [];
    Object.defineProperty(window, 'matchMedia', { writable: true, value: (q: string) => ({ get matches() { return q.includes('reduce') && reduce; }, media: q, onchange: null, addListener: () => undefined, removeListener: () => undefined, addEventListener: (_: string, cb: (e: { matches: boolean }) => void) => { if (q.includes('reduce')) subs.push(cb); }, removeEventListener: () => undefined, dispatchEvent: () => false }) });
    try {
      const { demo, q } = await live();
      const ctl = q('[data-testid="landing-frame-bar"] a[href="/#sample"]');
      const calmNow = (): void => {
        expect(demo.state).toBe('calm');
        expect(['calm', 'rv'].map((c) => q('.lsa').classList.contains(c))).toEqual([true, true]);
        expect(ctl.hidden).toBe(true);
        expect([q('[data-part="cover"]').style.opacity, q('[data-part="cover"]').style.transform]).toEqual(['1', 'none']);
        expect(q('[data-part="schint"]').hidden).toBe(false);
      };
      calmNow();
      act(() => demo.play());
      calmNow();
      cleanup(); ios = [];
      reduce = false;
      const b = await live();
      act(() => { ios.forEach((cb) => cb([{ isIntersecting: true, intersectionRatio: 0.4 }])); });
      expect(b.demo.state).toBe('playing');
      expect(b.q('.lsa').classList.contains('calm')).toBe(false);
      reduce = true;
      act(() => { subs.forEach((cb) => cb({ matches: true })); });
      expect(b.demo.state).toBe('calm');
      expect(b.q('.lsa').classList.contains('calm')).toBe(true);
      reduce = false;
      act(() => b.demo.seek(b.demo.T_FOLD));
      expect(b.q('.lsa').classList.contains('calm')).toBe(false);
      expect(b.q('[data-testid="landing-frame-bar"] a[href="/#sample"]').hidden).toBe(false);
    } finally {
      Object.defineProperty(window, 'matchMedia', { writable: true, value: prior });
    }
  });

  it('for task-481: startSample takes an onReady callback, called once when the report is ready', async () => {
    const { q } = await live();
    const host = document.createElement('div');
    document.body.append(host);
    const root = q('.lsa').cloneNode(true) as HTMLElement;
    host.append(root);
    const onReady = vi.fn();
    const { options, words } = sceneOptionsOf(sampleView());
    const c = startSample(root, { steps: LOT_STEPS, options, words, ready: 'Ready.', onReady });
    expect(onReady).not.toHaveBeenCalled();
    c.toEnd();
    expect(onReady).toHaveBeenCalledTimes(1);
    c.destroy();
    host.remove();
  });
});

// task-138 (MF-141; PLAN-138-v2 section 3.6 sampleScene.ts and 4.1 T13; RR-1227, RR-0609 for the eight animated models): the scene groups the summary by option
// id, numbers an option by the number in its id, and builds only an option with a size and a model; a renovation item carries no label.
describe('task-138 T13: the scene reads the summary by option id (MF-141)', () => {
  const P = (role: string, option: string, kind: string, text: string) => ({ role, brief: 'A4', option, kind, text });
  const item = (o: string, label: string, title: string, value: string) => [...(label ? [P('item.label', o, 'ref', label)] : []), P('item.title', o, 'ref', title), P('item.max', o, 'content', 'Max build:'), P('item.value', o, 'ref', value), P('item.unit', o, 'ref', 'sq ft')];
  const view = { target: 'web', layout: {}, sections: [{ kind: 'summary', id: 'summary', parts: [{ role: 'heading', brief: 'A3', kind: 'content', text: '13 options' },
    ...item('o6', 'Option 6', 'Laneway Suite + House', '1,180'), ...item('o7', '', 'Addition Back', '540'), ...item('o9', '', 'Addition Back/Up', '920'), ...item('o8', 'Option 8', 'Houseplex · 6 Units', '5,420')] }] } as unknown as Parameters<typeof sceneOptionsOf>[0];
  it('o7 is built with label empty and name Addition Back, numbered 7; o9 has no model and is not built; o8 keeps 8; an item with no label is not merged into the one before it', () => {
    const { options } = sceneOptionsOf(view);
    expect(options).toEqual([
      { n: 6, label: 'Option 6', name: 'Laneway Suite + House', size: 1180 }, { n: 7, label: '', name: 'Addition Back', size: 540 }, { n: 8, label: 'Option 8', name: 'Houseplex · 6 Units', size: 5420 },
    ]);
    expect(sceneCoverOf(view).cells.map((c) => [c.id, c.n, c.label])).toEqual([['o6', 6, 'Option 6'], ['o7', 7, ''], ['o9', 9, ''], ['o8', 8, 'Option 8']]);
  });
});

// task-563 C4 (MF-151; PLAN-563-v4 sections 4.5 and 7; RR-1306, RR-1248): the landing's camera is the engine's, in the phone view's frame (Hn 440), scaled
// by K = min(W / 358, H / 360); the scene builds the engine only when it plays, and an option has a model when its number is below MODEL_ROWS.
describe('task-563 the landing camera on the one engine (webCameraOf) and the model rows', () => {
  const E = loaderEngine(), O = ENGINE_NUMBERS.BUILD_TIMING.options;
  const settle = O.start - O.reframeLead + O.reframeDur;
  const sizes: Array<[number, number]> = [[358, 440], [330, 300], [390, 340], [1100, 340]];
  it('finite at every 100 ms to the fold; from the options on the plate held at 0.672 x 424 / 440 of the stage, y within 0.5 to 0.75 of H', () => {
    for (const [W, H] of sizes) for (let t = 0; t <= E.marks().T_FOLD; t += 100) {
      const c = webCameraOf(t, W, H);
      expect([W, H, t, [c.s, c.fy, c.y, ...c.ts].every(Number.isFinite)]).toEqual([W, H, t, true]);
      if (t >= settle) {
        expect(c.fy).toBeCloseTo((0.672 * 424) / 440, 6);
        expect([W, H, t, c.y >= 0.5 * H && c.y <= 0.75 * H]).toEqual([W, H, t, true]);
      }
    }
  });
  it('the scale is the engine camera times K; at the fold the angle is the last option\'s picture angle (100; prior ISO_TH[7] 100)', () => {
    const t = 20000, c = webCameraOf(t, 1100, 340), e = E.camAt(t, { W: 358, H: 440, K: 1, Hn: 440 });
    expect(c.s).toBeCloseTo(e.s * Math.min(1100 / 358, 340 / 360), 9);
    expect(Math.abs(E.thetaAt(E.marks().T_FOLD) - (ENGINE_NUMBERS.BUILD_THUMB_ANGLES[7] ?? NaN))).toBeLessThanOrEqual(0.05);
  });
  it('T13: nine model rows (the existing house and eight options); o9 has none', () => {
    expect(ENGINE_NUMBERS.BUILD_SEQUENCES.length).toBe(9);
    expect(MODEL_ROWS).toBe(9);
    const P = (role: string, option: string, kind: string, text: string) => ({ role, brief: 'A4', option, kind, text });
    const view = { target: 'web', layout: {}, sections: [{ kind: 'summary', id: 'summary', parts: [P('item.title', 'o9', 'ref', 'Addition'), P('item.value', 'o9', 'ref', '920')] }] } as unknown as Parameters<typeof sceneOptionsOf>[0];
    expect(sceneOptionsOf(view).options).toEqual([]);
  });
});

// task-563 C4 (PLAN-563-v4 sections 4.5 and 7; RR-1306): the web plays the engine through engineTimeOf, which maps a built subset onto the engine's rows;
// on the full set it is the identity (the web takes the engine's pace).
describe('task-563 engineTimeOf: the web time onto the engine time', () => {
  const E = loaderEngine(), all = [1, 2, 3, 4, 5, 6, 7, 8], sub = [6, 7, 8];
  const each = ENGINE_NUMBERS.BUILD_TIMING.options.each;
  it('the pace is the engine\'s (3450; prior 2400); the full set is the identity; the web fold is the engine fold', () => {
    expect(each).toBe(3450);
    expect(engineTimeOf(8200, all)).toBe(8200);
    expect(engineTimeOf(5000, all)).toBe(5000);
    expect(engineTimeOf(timesOf(8).T_FOLD, all)).toBe(E.marks().T_FOLD);
    expect(engineTimeOf(timesOf(3).T_FOLD + 500, sub)).toBe(E.marks().T_FOLD + 500);
  });
  it('a built subset: web option 1 plays the engine\'s Option 6; finite at every window boundary and 1 ms either side; no options is finite', () => {
    expect(engineTimeOf(7000 + 100, sub)).toBe(E.turnStart(6) + 100);
    for (let i = 0; i <= 3; i++) for (const d of [-1, 0, 1]) expect(Number.isFinite(engineTimeOf(7000 + i * each + d, sub))).toBe(true);
    expect([0, 7000, 50000].map((t) => Number.isFinite(engineTimeOf(t, [])))).toEqual([true, true, true]);
    expect(engineTimeOf(50000, [])).toBe(E.turnStart(1));
  });
});
