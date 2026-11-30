// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md §11b.3 (web_landing, dated note 2026-11-11 MF-76), §11b.2, §11a.7 (the loading
//            state, MF-62), docs/specs/02-web-admin/128_surface_standard_policy.md §4 (dated note 2026-11-11: a STATIC page may read declared stored
//            values on the server), docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-05 (the server formats every value), FE-07, FE-35,
//            FE-37.
//
// MF-76 · McFrontend queue · lane E. The server half of web_landing, the MaxBLD landing on maxbld.ca / (plan ~/Buildo-scratch/mcfrontend/MF-46/plan.md
// v3 §3, §12 folds 1, 5-10, 17, §13a, §13b; operator D-1 (a), D-2 (a), D-3 (a) "3 y", D-5 (a), D-6 (a) and "include all the build scenarios").
// The page and its strings are committed files (scripts/surfaces/_schema/static-page.json pages.web_landing, web_landing.content.json); the values
// are the DECLARED reads below, each a server-formatted string (FE-05), never a typed number:
//   scenario_list, scenarios  web_landing.scenarios.json: the launch build scenario types of McBylaws increments 1-6 (the list in the operator's
//                             wording, each label once, in file order; the count of entries);
//   cost_sources              web_landing.cost-sources.json: the named sources of Spec 88 section 3 (the count of entries);
//   trial_reports, plan_reports  logic_variables parcel_tool_report_limit_trial / _plan (migration 303), through readReportLimits;
//   checked.citywide.<key>    the newest stored data_quality_snapshots row (MF-62 readCitywideRow and citywideLines, the by-law count from
//                             universe.lock.json), each line MF-62's own content template (report-presentation.json states.checked, one home);
//   checked.citywide.<key>.label  task-474 walk fix step 2c: that template with its {value} slot taken out (the small label under the number).
// The two report regions are the shared renderers' inputs: the processing demo is the REPORT loading view of a `loading` tree carrying the citywide
// group only (MF-62 paced() over the app's own pace settings; the ready line names the sample's made-up address; Skip and View report lead to
// /#sample), and the sample is pageViewOf over the committed synthetic page tree (web_landing.sample.json, rebuilt by report-page-capture.ts).
// Failure: a read that throws, a missing or zero stored value, or unusable pace settings leave their parts out (logged once each), never a 500 and
// never a partial citywide group. The state is `static` with the citywide group, `degraded` without it.
// Owed (not in the page until their readers land; no typed value, no setting created here): the process scene image (a media-library asset,
// operator mock pending) and the report pictures (the image URL signer, MF-44/MF-22).
// Dated 2026-11-28 (task-466, MF-86 · McWeb card 7; PLAN-466-v1 B4; RR-0541 "use the existing stripe prices"; D-3 c): the plan prices, the
// post-trial line, the trial length and the Pro allowance are in the page now, each a declared read:
//   price_basic, price_pro    readPlanDisplayPrices (the amounts saved with the Stripe price ids, migration 336; no Stripe call on the page);
//   trial_length              logic_variables parcel_tool_trial_months (migration 322), as "1 month";
//   pro_reports               readReportLimits (the Pro allowance, migration 322).
// A missing amount leaves that box without its price, per and tax (tidyPlans), and the trial box without its "Then Basic" line; never a 500.
import universe from '../../../scripts/seeds/bylaw/universe.lock.json';
import pages from '../../../scripts/surfaces/_schema/static-page.json';
import content from '../../../scripts/surfaces/parcel_product/F06/surfaces/web_landing.content.json';
import scenarios from '../../../scripts/surfaces/parcel_product/F06/surfaces/web_landing.scenarios.json';
import costSources from '../../../scripts/surfaces/parcel_product/F06/surfaces/web_landing.cost-sources.json';
import sample from '../../../scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json';
import type { StaticPage, StaticReport, StaticValues } from '@/components/surfaces/web/StaticBinding';
import { readReportLimits, type Queryable } from '@/lib/entitlements';
import { logError, logWarn } from '@/lib/logger';
import { citywideLines, paced, readCitywideRow, readReportCheckPace, stepMs } from '@/lib/parcels/what-we-checked';
import type { Queryable as PaceQueryable } from '@/lib/parcels/report-check-pace';
import { buildTree, pageViewOf, viewOf, type PageView, type ReportView } from '@/lib/surfaces/report/core';
import { reportCtx } from '@/lib/surfaces/report/data';
import { keepValued, tidyPlans } from '@/lib/surfaces/maxbld-static';
import { readPrices, readTrialLength } from '@/lib/surfaces/maxbld-subscribe';
import { pickFooterText } from '@/components/surfaces/web/footerNode';
import { SEARCH_CONTENT } from '@/lib/surfaces/maxbld-web';

const TAG = '[maxbld-landing]';
export const LANDING = 'web_landing';
/** The web layout row the landing draws the report regions with (the landing is a web page). */
const TARGET = 'web';
/** The sample region's anchor: Skip and View report lead here (a same-origin path; the page is maxbld.ca /). */
export const SAMPLE_HREF = '/#sample';
const SLOT = '{value}';

/** The declared server reads of the landing (the page table's `value` names plus the citywide lines). */
// task-474 (MF-100, FE-62 N4): + sample_address, the sample's own made-up address (web_landing.sample.json, the address the demo already shows), read
// from the committed file like the scenario list: the step 1 search pill.
export const LANDING_READS = ['scenario_list', 'scenarios', 'cost_sources', 'trial_reports', 'plan_reports', 'pro_reports', 'trial_length', 'price_basic', 'price_pro', 'sample_address', 'sample_bigger', 'sample_nearby'] as const;

const fmt = (n: number): string => n.toLocaleString('en-CA');

/** The hero list: each scenario label once, in file order, in English list form ("a, b, and c"). */
export function scenarioList(list: ReadonlyArray<{ label: string }> = scenarios.scenarios): string {
  return new Intl.ListFormat('en', { type: 'conjunction' }).format([...new Set(list.map((s) => s.label))]);
}

/** The values read from committed files (no I/O). */
export function fileValues(): StaticValues {
  return {
    scenario_list: scenarioList(),
    scenarios: fmt(scenarios.scenarios.length),
    cost_sources: fmt(costSources.sources.length),
    sample_address: sample.address,
    sample_bigger: sampleBigger(), // task-474 walk fix step 3A (RR-0601): the alert card's sample figure
    sample_nearby: sampleNearby(), // task-474 RR-0602: the nearby pill's sample address
  };
}

type Lines = Array<{ key: string; value: string }>;
// The two Queryable shapes differ only in their generic bound (pg rows vs plain records); MF-62's readers take the same pool.
const asPace = (db: Queryable): PaceQueryable => db as unknown as PaceQueryable;

/** The citywide lines from the stored row, or [] (missing row, a missing or zero value, or a read that throws: logged, never thrown). */
export async function readCitywide(db: Queryable): Promise<Lines> {
  try {
    const row = await readCitywideRow(asPace(db));
    const lines = citywideLines(row, Number((universe as { rows: number }).rows));
    if (!lines.length) logWarn(TAG, 'no usable stored citywide row; the citywide figures and the demo are left out');
    return lines;
  } catch (err) {
    logError(TAG, err, { read: 'citywide' });
    return [];
  }
}

/** The two allowances as server text, or {} when the read throws (logged; their parts are left out). */
export async function readAllowances(db: Queryable): Promise<StaticValues> {
  try {
    const l = await readReportLimits(db);
    return { trial_reports: fmt(l.trial), plan_reports: fmt(l.plan), pro_reports: fmt(l.pro) };
  } catch (err) {
    logError(TAG, err, { read: 'report_limits' });
    return {};
  }
}

/** The citywide figure texts from MF-62's own templates (one content home). task-474 walk fix step 2c (RR-0581; landing-v11/src.html:268-272, a big
 * number over a small label): each template is split at its one slot here, on the server: the stored value (checked.citywide.<key>) and the rest of
 * the template (checked.citywide.<key>.label); the shared templates are not edited. Prior: one value, the filled template. */
export function citywideTexts(lines: Lines): StaticValues {
  const tpl = reportCtx.content.states.checked.lines.citywide as Record<string, string>;
  return Object.fromEntries(lines.flatMap((l) => [[`checked.citywide.${l.key}`, l.value], [`checked.citywide.${l.key}.label`, String(tpl[l.key]).split(SLOT).join('').trim()]]));
}

/** The processing demo: the REPORT loading view of the citywide group (paced on the app's own settings), or undefined when they are unusable. */
export async function readDemo(db: Queryable, lines: Lines): Promise<ReportView | undefined> {
  if (!lines.length) return undefined;
  try {
    const pace = await readReportCheckPace(asPace(db));
    if ('bad' in pace) { logWarn(TAG, 'pace settings unusable; the demo is left out', { keys: pace.bad }); return undefined; }
    // MF-76 OUTPUT compliance F3 (a) (WCAG 2.2.2): the landing plays its demo only while Skip shows from the first paint.
    if (pace.skipAfterMs > 0) { logWarn(TAG, 'Skip does not show from the start; the demo is left out', { skipAfterMs: pace.skipAfterMs }); return undefined; }
    if (stepMs(lines.length, pace) < 1) { logWarn(TAG, 'pace leaves no room for the facts; the demo is left out', { facts: lines.length }); return undefined; }
    const what = paced([{ key: 'citywide', lines }], [], pace, sample.address);
    const tree = buildTree({ lifecycle: 'loading', what_we_checked: what }, reportCtx);
    return viewOf(tree, { target: TARGET, reportHref: SAMPLE_HREF }, reportCtx) as ReportView;
  } catch (err) {
    logError(TAG, err, { read: 'demo' });
    return undefined;
  }
}

/** The sample report view over the committed synthetic page tree (a defect here is a build defect: it throws to the error page). */
export function sampleView(): PageView {
  return pageViewOf(sample.rendered_tree, { target: TARGET }, reportCtx) as PageView;
}

/** task-474 (FE-62 N4; RR-0571, Spec 126 §5.3): the landing draws the first three option rows of the sample; the server trims the summary
 * section to its first three items (an item starts at each item.label part) and the binding draws what it receives. */
export const LANDING_OPTION_ROWS = 3;
export function optionsView(view: PageView): PageView {
  return {
    ...view,
    sections: view.sections.map((s) => {
      if (s.kind !== 'summary') return s;
      let items = 0;
      return { ...s, parts: s.parts.filter((p) => (p.role === 'item.label' ? ++items : items) <= LANDING_OPTION_ROWS) };
    }),
  };
}

/** task-474 walk fix step 3A (RR-0599 item 4; landing-v11/src.html:507-508, build.mjs:113 "the first option the engine has sized"): step 3's alert
 * card shows one option row: the server keeps the sample's first summary item that carries a sized value, with its label and name only (the
 * artifact's alert row has no max build line; its "Now up to N sq ft" line has no engine source and waits on a ruling). The sample is a committed
 * file (as sampleView): no summary or no sized item is a build defect and throws. */
export function alertView(view: PageView): PageView {
  const summary = view.sections.find((s) => s.kind === 'summary');
  if (summary === undefined) throw new Error('maxbld-landing: the sample view has no summary');
  const items: Array<typeof summary.parts> = [];
  for (const p of summary.parts) {
    if (p.role === 'item.label') items.push([]);
    items.at(-1)?.push(p);
  }
  // task-474 RR-0602: a sized item carries its value as a ref (a not-evaluated option's value is the contract's content text, not a size).
  // Session 9 (RR-0604; dated 2026-11-30): every option of the full sample is sized, so the sample names the alert's option (illustrative.alert,
  // o2 as the artifact draws it); the item must be that option and sized.
  const want = illustrative('alert');
  const sized = items.find((it) => it[0]?.option === want && it.some((p) => p.role === 'item.value' && p.kind === 'ref' && p.text !== ''));
  if (sized === undefined) throw new Error('maxbld-landing: the sample view has no sized option');
  const parts = sized.filter((p) => p.role === 'item.label' || p.role === 'item.title');
  return { ...view, sections: [{ ...summary, parts }] };
}

/** task-474 walk fix step 3A (RR-0601, operator 2026-11-30: "its just a sample so the numbers don't matter at all"); RR-0602 (dated 2026-11-30,
 * supersedes "the largest sized option"): the alert card's "Now up to N sq ft" figure and the nearby pill's address are the committed sample's own
 * illustrative values (web_landing.sample.json illustrative.bigger and .nearby; the artifact's index.html MAXBLD.sBig and src.html:509), read as
 * written. A missing value throws (a committed-file defect, as sampleView). */
const illustrative = (key: 'bigger' | 'nearby' | 'alert'): string => {
  const v = (sample as { illustrative?: Record<string, unknown> }).illustrative?.[key];
  if (typeof v !== 'string' || v === '') throw new Error(`maxbld-landing: the sample has no illustrative ${key}`);
  return v;
};
export function sampleBigger(): string {
  return illustrative('bigger');
}
export function sampleNearby(): string {
  return illustrative('nearby');
}

/** The page of one state with every part whose value or view is absent left out (a section left with no parts is left out too). */
export function landingPage(state: 'static' | 'degraded', values: StaticValues, report: StaticReport): StaticPage {
  const page = (pages.pages as Record<string, Record<string, StaticPage>>)[LANDING]?.[state];
  if (!page) throw new Error(`maxbld-landing: no page for ${state}`);
  // Dated 2026-11-12 (MF-46 Help & Support contact): the value rule is maxbld-static.ts keepValued (one home, shared with web_help).
  // task-466: tidyPlans drops a per and tax whose price was left out (a missing amount), so a box is never drawn with half a price.
  return tidyPlans(keepValued(page, values, (p) => {
    if (p.role === 'checked') return Object.keys(values).some((k) => k.startsWith(`checked.${p.group}.`));
    if (p.role === 'demo' || p.role === 'picture' || p.role === 'scene') return report[p.role] !== undefined;
    return true;
  }));
}

export interface Landing { state: 'static' | 'degraded'; page: StaticPage; content: Record<string, string>; values: StaticValues; report: StaticReport }

/** The whole landing for one request. Reads never throw out of here; only a committed-file defect does. */
export async function readLanding(db: Queryable): Promise<Landing> {
  const [lines, allowances, trial, prices] = await Promise.all([readCitywide(db), readAllowances(db), readTrialLength(db, TAG), readPrices(db, TAG)]);
  const demo = await readDemo(db, lines);
  const values: StaticValues = { ...fileValues(), ...allowances, ...trial, ...prices, ...citywideTexts(lines) };
  const view = sampleView();
  // task-474 walk fix step 3A (RR-0599 item 4): the built step picture came out (step 3 is the alert card); the landing reads no step picture.
  const report: StaticReport = { sample: view, options: optionsView(view), footer: pickFooterText(SEARCH_CONTENT), ...(demo ? { demo } : {}), alert: alertView(view) };
  const state = lines.length ? 'static' : 'degraded';
  return { state, page: landingPage(state, values, report), content, values, report };
}

/** The document metadata from content: the wordmark and the tagline ("MaxBLD Lot Intelligence"); the description is the hero sub line (task-474:
 * its three parts, joined in page order). */
export function landingMetadata(): { title: string; description: string } {
  const c = content as Record<string, string>;
  const sub = ['hero.sub.lead', 'hero.sub.em', 'hero.sub.rest'].map((k) => String(c[k])).join('');
  return { title: `${c['nav.home']} ${c['hero.tagline']}`, description: sub.replace(SLOT, () => scenarioList()) };
}
