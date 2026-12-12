// SPEC LINK: task-406 (V2.LIST round 2); 08_agents.md section 7 rules 3 and 4; Spec 124 Rule 13 (generated docs) and R-GW (role banner); Spec 128 line 182 (the panel record).
// The real table, pinned: the rows the grounder ruled on (engineering standards on the phone and surface rows, the panel record row, the generated and policy report rows) and the repo copy of the plan protocol.
import { describe, expect, it } from 'vitest';
import * as crypto from 'node:crypto';
import * as fs from 'node:fs';
import * as path from 'node:path';
import { ROOT, run, script, tmp } from './helpers';
import { REGISTER_REL, readFeRows } from '../../../scripts/surfaces/generate-surface-handbook.mjs';

const CLI = 'scripts/analysis/rule-lists.mjs';
type Res = { lists: { id: string; rows: string[] }[] };
type Row = { id: string; globs?: string[]; lists: string[]; why: string };
const lists = (files: string, type = 'build') => {
  const r = script(CLI, ['resolve', '--files', files, '--type', type, '--letter', 'S']);
  expect(r.status, `${files}: ${r.stderr}`).toBe(0);
  return (JSON.parse(r.stdout) as Res).lists.map((l) => l.id);
};
const table = () => JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/analysis/rule-lists.json'), 'utf8')) as { rows: Row[]; lists: Record<string, { file: string; sections?: string[] }> };

describe('V2.LIST round 2: the table rows', () => {
  // task-431 (RR-0385 item 7): the phone row gets the front-end and shared sections; the surfaces row keeps the whole file
  it('a phone file gets the engineering standards front-end and shared sections (eng-front, eng-shared); a surface path that is not a descriptor keeps eng-all', () => {
    expect(lists('mobile/x.ts')).toEqual(expect.arrayContaining(['eng-front', 'eng-shared']));
    expect(lists('mobile/x.ts')).not.toContain('eng-all');
    expect(lists('scripts/surfaces/_schema/static-page.json')).toContain('eng-all');
    expect(table().rows.find((r) => r.id === 'mobile')!.lists, 'mobile').toEqual(expect.arrayContaining(['eng-front', 'eng-shared']));
    expect(table().rows.find((r) => r.id === 'surfaces')!.lists, 'surfaces').toContain('eng-all');
  });
  it('a panel record and an MF pre-registration get the three every-task and milestone lists only (task-448, RR-0421 items 1 a and 4 a; five-words off since task-453, RR-0452); a by-law pre-registration keeps bylaw-133', () => {
    const three = ['plan-protocol', 'inc-S', 'ms-S'];
    expect(lists('docs/reports/panels/MF-94.json')).toEqual(three);
    expect(lists('scripts/analysis/bylaw-validation/coa-expected/prereg-MF-96-1.json')).toEqual(three);
    expect(lists('scripts/analysis/bylaw-validation/coa-expected/prereg-MB-18-1.json')).toContain('bylaw-133');
  });
  it('a generated report and a 127-* generated file get eng-all and the three every-task and milestone lists only (task-448, RR-0421 items 1 a and 4 a; task-453, RR-0452)', () => {
    const g = lists('docs/reports/generated/x.md');
    expect(g).toEqual(['eng-all', 'plan-protocol', 'inc-S', 'ms-S']);
    expect(lists('docs/reports/generated/127-surface-registry.md')).toEqual(['eng-all', 'plan-protocol', 'inc-S', 'ms-S']);
    const t = table().lists['policy-124-s2-s5']!;
    expect(t.file).toBe('docs/specs/01-pipeline/124_step_standard_policy.md');
    expect(t.sections).toEqual(['2. The rules', '5. Register of rulings']);
  });
  it('the policy report row says plainly that it has nearest lists and no governing spec: operator ruling owed', () => {
    expect(lists('docs/reports/policy/x.md')).toEqual(['eng-all', 'plan-protocol', 'inc-S', 'ms-S']);
    const row = table().rows.find((r) => r.globs?.includes('docs/reports/policy/**'))!;
    expect(row.why).toContain('nearest lists, no governing spec: operator ruling owed');
  });
  it('docs/reference (generated reference files) resolves to the nearest lists and says: no governing spec found: operator ruling owed', () => {
    expect(lists('docs/reference/logic-variables-registry.md')).toEqual(['eng-all', 'plan-protocol', 'inc-S', 'ms-S']);
    const row = table().rows.find((r) => r.globs?.includes('docs/reference/**'))!;
    expect(row.why).toContain('no governing spec found: operator ruling owed');
  });
  it('the Spec 124 list block carries Rule 13 and the role banner rule R-GW', () => {
    const r = script(CLI, ['lens-input', '--context', path.join(ROOT, 'docs/reports/reviews/task-375/fixture-context.md'), '--list', 'policy-124-s2-s5', '--material', path.join(ROOT, 'package.json'), '--out', path.join(tmp('p124'), 'in-x')]);
    expect(r.status, r.stderr).toBe(0);
    const text = r.stdout.trim().split('\n').map((f) => fs.readFileSync(f, 'utf8')).join('\n');
    expect(text).toContain('Rule 13 added by R-R');
    expect(text).toContain('| R-GW |');
  });
});

describe('V2.LIST round 2: the repo copy of the plan protocol', () => {
  it('the bytes after the role banner hash to the source file the operator rules came from (d92940f4...), so the copy cannot drift silently', () => {
    const text = fs.readFileSync(path.join(ROOT, 'docs/specs/00-architecture/plan-protocol.md'), 'utf8');
    expect(text.startsWith('> **Role: ')).toBe(true);
    const body = text.slice(text.indexOf('\n\n') + 2);
    expect(crypto.createHash('sha256').update(body).digest('hex')).toBe('d92940f479c51d30b0622b2b6236a0286cb5c9124add4c778d3c173e27d9942a');
  });
});

// V2.LIST round 4 (task-406; operator, 2026-11-20, "yes, ground it and resolve it. don't makr the task complete until it actually works.", MORNING-DECISIONS.md:1517): the contract routes of the programme get the surface standard (Spec 126) and the surface standard policy (Spec 128).
// Census scopes parcel_product and parcel_admin are attached (Spec 126:135 and :136 "Yes"); platform_shared (36 entries) waits for the operator (Spec 126:1132 "Admin pages other than D1-D4 are estate admin, not MaxBLD pages" is read against its 20 admin routes); estate_other is "No" (Spec 126:138).
type CensusEntry = { identity?: { id?: string }; programme?: { scope?: string }; evidence?: { files?: string[] } };
const ATTACHED_SCOPES = ['parcel_product', 'parcel_admin'];
// In-scope census entries that name no route file TODAY, by identity id, stated here so the skip is explicit: a route file added to one of them later makes this list stale and fails the test (the row then needs the new route).
// Dated 2026-11-28 (task-269, McApp card 3; prior value ['contract_parcels_tracked'], whose evidence named only the typed client stub mobile/src/hooks/useTrackedLots.ts):
// the server commit 4b1482035 built /api/parcels/tracked, so contract_parcels_tracked names src/app/api/parcels/tracked/route.ts and no in-scope entry is unrouted.
const EXPECTED_UNROUTED: string[] = [];
/** The route file of each census entry in the attached scopes: the first route.ts under src/app/api in evidence.files, its :line suffix removed; an entry naming none is skipped. */
export const censusRoutes = (census: Record<string, CensusEntry>, scopes = ATTACHED_SCOPES): string[] => {
  const out = new Set<string>();
  for (const e of Object.values(census)) {
    if (!scopes.includes(e.programme?.scope ?? '')) continue;
    const f = (e.evidence?.files ?? []).map((x) => x.replace(/:\d+.*$/, '')).find((x) => /^src\/app\/api\/.+\/route\.ts$/.test(x));
    if (f) out.add(f);
  }
  return [...out].sort();
};
const routeOf = (e: CensusEntry) => (e.evidence?.files ?? []).map((x) => x.replace(/:\d+.*$/, '')).find((x) => /^src\/app\/api\/.+\/route\.ts$/.test(x));
/** The identity ids of the in-scope census entries that name no route file. */
export const unroutedContracts = (census: Record<string, CensusEntry>, scopes = ATTACHED_SCOPES): string[] =>
  Object.entries(census).filter(([, e]) => scopes.includes(e.programme?.scope ?? '') && !routeOf(e)).map(([k, e]) => e.identity?.id ?? `entry ${k}`).sort();
/** What a row misses and what it holds that the census no longer names. */
export const routeDrift = (rowGlobs: string[], census: Record<string, CensusEntry>) => {
  const want = new Set(censusRoutes(census));
  const have = new Set(rowGlobs);
  return { missing: [...want].filter((x) => !have.has(x)).sort(), stale: [...have].filter((x) => !want.has(x)).sort() };
};
const censusFile = () => JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/surfaces/_schema/census/contracts.json'), 'utf8')) as Record<string, CensusEntry>;
const entry = (scope: string, file: string, id = file): CensusEntry => ({ identity: { id }, programme: { scope }, evidence: { files: [`${file}:1`] } });

describe('V2.LIST round 4: the surface-contract-routes row equals the census (drift test)', () => {
  it('the real row lists exactly the route files the census names for parcel_product and parcel_admin, and attaches surface-136 only (task-448, RR-0421 item 1 a; the four specs came from the operator\'s "1-5 y", MORNING-DECISIONS.md:1520, item 2)', () => {
    const row = table().rows.find((r) => r.id === 'surface-contract-routes')!;
    expect(row, 'row surface-contract-routes').toBeDefined();
    expect(row.lists).toEqual(['surface-136']);
    expect(row.why).toContain('left out for Increment 1·B');
    expect(routeDrift(row.globs ?? [], censusFile())).toEqual({ missing: [], stale: [] });
    expect(row.why).toContain('The client is just glass');
    expect(row.why).toContain('one API route');
  });
  it('control, PLANTED DEFECTS: a census entry in scope with its route missing from the row fails; a row route the census no longer names fails; an estate_other or platform_shared route is not required', () => {
    const census = { a: entry('parcel_product', 'src/app/api/x/route.ts'), b: entry('parcel_admin', 'src/app/api/admin/y/route.ts'), c: entry('estate_other', 'src/app/api/leads/z/route.ts'), d: entry('platform_shared', 'src/app/api/admin/w/route.ts') };
    expect(routeDrift(['src/app/api/x/route.ts', 'src/app/api/admin/y/route.ts'], census)).toEqual({ missing: [], stale: [] });
    expect(routeDrift(['src/app/api/x/route.ts'], census).missing).toEqual(['src/app/api/admin/y/route.ts']);
    expect(routeDrift(['src/app/api/x/route.ts', 'src/app/api/admin/y/route.ts', 'src/app/api/gone/route.ts'], census).stale).toEqual(['src/app/api/gone/route.ts']);
  });
  it('the lookup route and a parcel_admin route get surface-136 and none of Specs 126, 128, 135 (task-448, RR-0421 item 1 a); an estate_other route (leads/detail/[id]) and a platform_shared admin route (admin/stats, left out for Increment 1·B) gain none', () => {
    const four = ['surface-126', 'surface-128', 'surface-135', 'surface-136'];
    for (const p of ['src/app/api/parcels/lookup/route.ts', 'src/app/api/admin/media/route.ts']) {
      expect(lists(p), p).toContain('surface-136');
      for (const l of four.slice(0, 3)) expect(lists(p), `${p}: ${l}`).not.toContain(l);
    }
    for (const p of ['src/app/api/leads/detail/[id]/route.ts', 'src/app/api/admin/stats/route.ts']) for (const l of four) expect(lists(p), `${p}: ${l}`).not.toContain(l);
  });
});

describe('V2.LIST round 5: an in-scope census entry with no route file is skipped by name, never silently', () => {
  it('the real census: the in-scope entries naming no route file are exactly the expected list (a route added later fails here and in the row drift test)', () => {
    expect(unroutedContracts(censusFile())).toEqual(EXPECTED_UNROUTED);
  });
  it('control, PLANTED DEFECTS: an unlisted entry with no route fails; a listed entry that now names a route fails; the control equals the list', () => {
    const base = { a: entry('parcel_product', 'src/app/api/x/route.ts', 'contract_x') };
    const noRoute: CensusEntry = { identity: { id: 'contract_new' }, programme: { scope: 'parcel_admin' }, evidence: { files: ['mobile/src/hooks/useNew.ts:1'] } };
    expect(unroutedContracts({ ...base, n: noRoute })).toEqual(['contract_new']);
    expect(unroutedContracts({ ...base, n: noRoute })).not.toEqual([]);
    expect(unroutedContracts(base)).toEqual([]);
    const nowRouted: CensusEntry = { identity: { id: 'contract_parcels_tracked' }, programme: { scope: 'parcel_product' }, evidence: { files: ['src/app/api/parcels/tracked/route.ts:1'] } };
    // task-269 (dated 2026-11-28; prior lines compared these two with EXPECTED_UNROUTED, then ['contract_parcels_tracked']): the routed entry is not listed; the
    // same entry naming only a phone file is listed.
    expect(unroutedContracts({ ...base, t: nowRouted })).toEqual([]);
    expect(unroutedContracts({ ...base, t: { ...nowRouted, evidence: { files: ['mobile/x.ts:1'] } } })).toEqual(['contract_parcels_tracked']);
    expect(unroutedContracts({ ...base, e: { identity: { id: 'contract_lead' }, programme: { scope: 'estate_other' }, evidence: { files: [] } } })).toEqual([]);
  });
});

// V2.LIST round 7 (task-406; operator, 2026-11-20, "you are probaley rebuilding stuff that already exists you do this all the time. 1-5 y", MORNING-DECISIONS.md:1520, item 3 put to him as "3. Exempt generated snapshots from review material. My recommendation: yes."):
// the table's own exempt key lists the golden snapshot files that one existing check validates (and the generated phone copies of those goldens, which the generator's own --check proves: task-469, RR-0502). The review material is the task range minus matchesAny(exempt) (the close check and the launch brief); list resolution is NOT changed. task-475 (RR-0550, MORNING-DECISIONS.md:2844): it also lists the two generated 127 surface reports (generated reports, not goldens), which generate-surface-registry.mjs --check proves. task-477 (RR-0564, MORNING-DECISIONS.md:2915): it also lists mobile/package-lock.json, written by npm from mobile/package.json, which npm ci in Mobile CI checks against package.json (not a byte-for-byte rebuild). task-490 (RR-0690 decisions 1 and 6, MORNING-DECISIONS.md:3559): it also lists the loop round records docs/reports/loop-records/** (proved by the loop gate's newest-record fresh-run comparison record_differs_from_run, with the record shape, binding hash and add-only; not a rebuild of the file) and the generated page docs/reports/generated/rule-lists-by-kind.md (rule-lists.mjs page --check).
describe('V2.LIST round 7: golden snapshot files are exempt from the review material, each glob names the check that proves it', () => {
  const CHECKS = ['goldenProblems', 'screenArm', 'report-page-capture.ts --check', 'emit-mobile-surfaces.mjs --check', 'generate-surface-registry.mjs --check'];
  // task-477: a glob whose check is its own; no other glob may borrow the name, and this glob may name no other check; task-490: the loop records and the rules page; task-516 part B (RR-0840 Q1): the three brand images
  const OWN: Record<string, string> = { 'mobile/package-lock.json': 'npm ci in Mobile CI', 'docs/reports/loop-records/**': 'loop-gate-eval.mjs record_differs_from_run', 'docs/reports/generated/rule-lists-by-kind.md': 'rule-lists.mjs page --check', 'mobile/assets/icon.png': 'brand-images.logic.test.ts (g)', 'mobile/assets/adaptive-icon.png': 'brand-images.logic.test.ts (g)', 'mobile/assets/splash-lockup.png': 'brand-images.logic.test.ts (g)' };
  const raw = () => JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/analysis/rule-lists.json'), 'utf8')) as { exempt: string[]; $comment: string[] };
  const matcher = async () => (await import(path.join(ROOT, 'scripts/analysis/mcbylaws/paths.mjs'))) as { matchesAny: (globs: string[], p: string) => boolean };
  it('a real golden file of each folder is exempt (the surface folders, the report folder, the report-page captures and their mobile views)', async () => {
    const { matchesAny } = await matcher();
    const ex = raw().exempt;
    for (const p of ['src/tests/fixtures/surfaces/report/v21.web.json', 'src/tests/fixtures/surfaces/report/v21.pdf.json', 'src/tests/fixtures/surfaces/web_landing/static.web.json', 'src/tests/fixtures/surfaces/admin_media/hit.web.json', 'src/tests/fixtures/surfaces/mobile_parcel_search/hit.mobile.json', 'src/tests/fixtures/surfaces/admin_media/hit.admin.json', 'src/tests/fixtures/report-page/v21.mobile.json', 'src/tests/fixtures/report-page/entered.pdf.json', 'src/tests/fixtures/report-page/entered.web.json', 'src/tests/fixtures/report-page/v21.admin.json', 'src/tests/fixtures/report-page/props/error.mobile.json', 'mobile/__tests__/fixtures/surfaces/mobile_parcel_search.goldens.json', 'mobile/__tests__/fixtures/surfaces/mobile_parcel_disambiguation_map.goldens.json', 'mobile/__tests__/fixtures/surfaces/mobile_parcel_semi_question.goldens.json', 'mobile/__tests__/fixtures/surfaces/mobile_parcel_wall.goldens.json', 'docs/reports/generated/127-surface-registry.md', 'docs/reports/generated/127-surface-review-queue.md', 'mobile/package-lock.json', 'docs/reports/loop-records/1/round-85.json', 'docs/reports/generated/rule-lists-by-kind.md', 'mobile/assets/icon.png', 'mobile/assets/adaptive-icon.png', 'mobile/assets/splash-lockup.png']) {
      expect(matchesAny(ex, p), p).toBe(true);
    }
  });
  it('a code file, the manifest, a script or a nested golden-looking file is NOT exempt', async () => {
    const { matchesAny } = await matcher();
    const ex = raw().exempt;
    for (const p of ['src/tests/fixtures/surfaces/x/evil.ts', 'src/tests/fixtures/report-page/run.mjs', 'src/tests/fixtures/surfaces/report/states.json', 'src/tests/fixtures/surfaces/x/y/a.mobile.json', 'src/tests/fixtures/report-page/props/notes.json', 'src/tests/fixtures/report-page/props/x/a.mobile.json', 'scripts/surfaces/report-page-capture.ts', 'mobile/src/generated/surfaces/mobile_parcel_search.json', 'mobile/__tests__/fixtures/surfaces/x/a.goldens.json', 'mobile/__tests__/fixtures/surfaces/notes.json', 'mobile/__tests__/fixtures/parcelSearch.situations.json', 'mobile/__tests__/parcelScreens.golden.test.ts', 'docs/reports/generated/122-vocabulary.md', 'docs/reports/generated/x/127-surface-registry.md', 'mobile/package.json', 'package-lock.json', 'package.json', 'mobile/x/package-lock.json', 'mobile/package-lock.json.bak', 'docs/reports/generated/x/rule-lists-by-kind.md', 'docs/reports/generated/rule-lists-by-kind.md.bak', 'docs/reports/loop-records.md', 'docs/reports/loop-records-x/1.json', 'docs/reports/x/loop-records/1/round-1.json', 'docs/reports/red-evidence/INC7/inc7-panel-red.txt', 'mobile/assets/favicon.png', 'mobile/assets/splash-icon.png', 'scripts/surfaces/brand-images.ts', 'mobile/app.json']) {
      expect(matchesAny(ex, p), p).toBe(false);
    }
  });
  it('list resolution of a golden path is unchanged by the exempt globs (a row still matches it; exempt stays empty in resolve)', () => {
    const r = script(CLI, ['resolve', '--files', 'src/tests/fixtures/surfaces/report/v21.web.json', '--type', 'record', '--letter', 'S']);
    expect(r.status, r.stderr).toBe(0);
    const j = JSON.parse(r.stdout) as { exempt: string[]; lists: { id: string }[] };
    expect(j.exempt).toEqual([]);
    expect(j.lists.map((l) => l.id)).toEqual(['surface-136', 'eng-all', 'plan-protocol', 'inc-S', 'ms-S']);
  });
  // task-475 (RR-0552, MORNING-DECISIONS.md:2854 "A"): one row matches the step scorecard reports (docs/reports/*-assessment.md, step-validate.mjs --write), so a Files line naming them resolves.
  it('a step scorecard report resolves through its own row to eng-all; a top-level report that is not an assessment is still refused; the row matches every tracked assessment report and nothing outside the top of docs/reports', async () => {
    const r = script(CLI, ['resolve', '--files', 'docs/reports/2026-09-11-batch1-i1-assert-global-coverage-assessment.md', '--type', 'record', '--letter', 'S']);
    expect(r.status, r.stderr).toBe(0);
    const j = JSON.parse(r.stdout) as { exempt: string[]; lists: { id: string }[] };
    expect(j.exempt).toEqual([]);
    expect(j.lists.map((l) => l.id)).toEqual(['eng-all', 'plan-protocol', 'inc-S', 'ms-S']);
    // survive-the-fix lock on the glob's width: a report with its own row keeps it; a top-level report that is not an assessment stays refused
    const own = script(CLI, ['resolve', '--files', 'docs/reports/review_followups.md', '--type', 'record', '--letter', 'S']);
    expect(own.status, own.stderr).toBe(0);
    expect((JSON.parse(own.stdout) as { lists: { id: string }[] }).lists.map((l) => l.id)).toEqual(['plan-protocol', 'inc-S', 'ms-S']);
    const other = script(CLI, ['resolve', '--files', 'docs/reports/2026-10-20-operator-queue-snapshot.md', '--type', 'record', '--letter', 'S']);
    expect(other.status, other.stderr).toBe(3);
    expect(other.stderr).toMatch(/matched by no row/);
    const { matchesAny } = await matcher();
    const ls = run('git', ['ls-files', 'docs/reports'], { cwd: ROOT });
    expect(ls.status, ls.stderr).toBe(0);
    const tracked = ls.stdout.split('\n').filter(Boolean);
    const assessments = tracked.filter((p) => /^docs\/reports\/[^/]+-assessment\.md$/.test(p));
    expect(assessments.length, 'tracked step scorecard reports').toBeGreaterThan(0);
    const row = table().rows.find((x) => (x.globs ?? []).length > 0 && assessments.every((p) => matchesAny(x.globs ?? [], p)));
    expect(row, 'a row matching every tracked assessment report').toBeDefined();
    expect(tracked.filter((p) => matchesAny(row!.globs ?? [], p) && !/^docs\/reports\/[^/]+$/.test(p))).toEqual([]);
    expect(matchesAny(row!.globs ?? [], 'docs/reports/generated/x-assessment.md')).toBe(false);
  });
  it('every exempt glob beyond the lane and review records names its proving check in $comment (planted defect: a glob with no named check fails)', () => {
    const t = raw();
    const text = t.$comment.join('\n');
    const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const golden = t.exempt.filter((g) => g !== 'docs/reports/lanes/**' && g !== 'docs/reports/reviews/**');
    expect(golden.length).toBe(18);
    const unnamed = (globs: string[], comment: string) => globs.filter((g) => !(OWN[g] ? [OWN[g]] : CHECKS).some((c) => new RegExp(esc(g) + '[^\\n]*proved by[^\\n]*' + esc(c)).test(comment)));
    expect(unnamed(golden, text)).toEqual([]);
    expect(unnamed([...golden, 'src/tests/fixtures/zzz/*.json'], text)).toEqual(['src/tests/fixtures/zzz/*.json']);
  });
  // task-477 (RR-0564, MORNING-DECISIONS.md:2915): the exemption of mobile/package-lock.json rests on npm ci in Mobile CI; read one job at a time so the
  // working-directory line and the npm ci step must sit in the same job.
  it('the named check of mobile/package-lock.json exists: Mobile CI runs npm ci in mobile/ (planted defect: a workflow without it fails)', () => {
    const ci = fs.readFileSync(path.join(ROOT, '.github/workflows/mobile-ci.yml'), 'utf8');
    const runsNpmCi = (y: string) => y.split(/^  (?=[a-z-]+:$)/m).some((j) => /working-directory: mobile$/m.test(j) && /^\s*- run: npm ci\b/m.test(j));
    expect(runsNpmCi(ci)).toBe(true);
    expect(runsNpmCi(ci.replace(/npm ci/g, 'npm install'))).toBe(false);
  });
  // task-490 (RR-0690 decision 1, MORNING-DECISIONS.md:3559): the loop records rest on the loop gate's newest-record fresh-run comparison, not a rebuild; its comment line must never say byte for byte.
  it('the named check of docs/reports/loop-records/** exists: the loop gate compares the newest record\'s covered cases with a fresh run and the loop arm is wired (planted defect: a gate without the got_sha comparison fails); its comment line does not claim a byte-for-byte rebuild', () => {
    const src = fs.readFileSync(path.join(ROOT, 'scripts/analysis/mcbylaws-loop/loop-gate-eval.mjs'), 'utf8');
    const compares = (s: string) => /ran\.got_sha !== item\.got_sha\) \{\s*out\.push\(`record_differs_from_run:\$\{item\.id\}`\)/.test(s);
    expect(compares(src)).toBe(true);
    expect(compares(src.replace('ran.got_sha !== item.got_sha', 'false'))).toBe(false);
    expect(fs.readFileSync(path.join(ROOT, 'scripts/analysis/mcbylaws/gate.mjs'), 'utf8')).toContain("loop: { file: 'scripts/analysis/mcbylaws-loop/loop-gate.mjs'");
    const line = raw().$comment.find((l) => l.startsWith('exempt docs/reports/loop-records/**:'));
    const honest = (l: string) => !/byte.for.byte/i.test(l);
    expect(line).toBeDefined();
    expect(honest(line!)).toBe(true);
    expect(honest(`${line} compared byte for byte`)).toBe(false);
  });
  // task-516 part B (RR-0840 Q1, MORNING-DECISIONS.md:4440): the three brand images the generator scripts/surfaces/brand-images.ts writes are exempt, each proved by the decoded-pixel case (g)
  // of brand-images.logic.test.ts (shape, colour type, clear space), not by a rebuild; their comment lines must say they are the shape-only kind and never claim byte for byte
  it('the named check of the brand images exists: brand-images.logic.test.ts decodes each of the three files (planted defect: a test without one fails); each comment line is the shape-only kind and does not claim a byte-for-byte rebuild', () => {
    const src = fs.readFileSync(path.join(ROOT, 'src/tests/surfaces/brand-images.logic.test.ts'), 'utf8');
    const decodes = (s: string) => ['icon.png', 'adaptive-icon.png', 'splash-lockup.png'].every((n) => s.includes(`decodePng(ASSET('${n}'))`));
    expect(decodes(src)).toBe(true);
    expect(decodes(src.split("decodePng(ASSET('splash-lockup.png'))").join('null'))).toBe(false);
    const honest = (l: string) => !/byte.for.byte/i.test(l) && /shape-only kind/.test(l);
    for (const n of ['icon.png', 'adaptive-icon.png', 'splash-lockup.png']) {
      const line = raw().$comment.find((l) => l.startsWith(`exempt mobile/assets/${n}:`));
      expect(line, n).toBeDefined();
      expect(honest(line!), n).toBe(true);
      expect(honest(`${line} compared byte for byte`), n).toBe(false);
      expect(honest(line!.replace('shape-only kind', 'rebuilt kind')), n).toBe(false);
    }
  });
  // task-490 (RR-0690 decision 6): the rules page is proved by page --check, run at commit.
  it('the named check of docs/reports/generated/rule-lists-by-kind.md exists: the pre-commit check list (.husky/pre-commit-checks.sh, sourced by the hook since task-538) runs rule-lists.mjs page --check (planted defect: a hook that writes instead, or comments it out, fails)', () => {
    const listPath = path.join(ROOT, '.husky/pre-commit-checks.sh');
    const hook = fs.existsSync(listPath) ? fs.readFileSync(listPath, 'utf8') : '';
    // fold F5: the page canary matches the command without the line continuation, so a later reorder of the hook chain does not turn it red while the check is wired
    const wired = (s: string) => /^[ \t]*node scripts\/analysis\/rule-lists\.mjs page --check\b/m.test(s);
    expect(wired(hook)).toBe(true);
    expect(wired(hook.replace('rule-lists.mjs page --check', 'rule-lists.mjs page --write'))).toBe(false);
    expect(wired(hook.replace(/^([ \t]*)(node scripts\/analysis\/rule-lists\.mjs page --check)/m, '$1# $2'))).toBe(false);
  });
  // task-469 (RR-0502, MORNING-DECISIONS.md:2613 "465 a"): the phone picture copies are exempt because emit-mobile-surfaces.mjs --check rebuilds each copy from its
  // sources and compares it byte for byte. Proven both ways on a tmp copy of what the generator reads (the same set as emitCopy, surface-conformance.logic.test.ts).
  it('the proving check goes red on a phone copy that does not match its sources; a clean copy is green', () => {
    const SEARCH = 'mobile/__tests__/fixtures/surfaces/mobile_parcel_search.goldens.json';
    const STRAY = 'mobile/__tests__/fixtures/surfaces/zz.goldens.json';
    // realpath: the emitter runs its main only when argv[1] equals its own resolved path, and the OS tmp dir may be a symlink (macOS /var -> /private/var).
    const root = fs.realpathSync(tmp('emit'));
    for (const rel of ['scripts/surfaces', 'scripts/seeds/logic_variables.json', 'src/tests/fixtures/surfaces', 'mobile/src/generated/surfaces', 'mobile/__tests__/fixtures/surfaces']) {
      fs.cpSync(path.join(ROOT, rel), path.join(root, rel), { recursive: true });
    }
    const check = () => run('node', [path.join(root, 'scripts/surfaces/emit-mobile-surfaces.mjs'), '--check']);
    const restore = (rel: string) => fs.copyFileSync(path.join(ROOT, rel), path.join(root, rel));
    const ok = check();
    expect(ok.status, ok.stderr).toBe(0);
    expect(ok.stderr).toBe('');
    expect(ok.stdout).toMatch(/^surfaces ok/);
    // (b) a hand edit: one value in the goldens body changed, the $comment (and its input_sha) kept
    const copy = JSON.parse(fs.readFileSync(path.join(root, SEARCH), 'utf8')) as { goldens: Record<string, unknown> };
    const first = Object.keys(copy.goldens).sort()[0] as string;
    copy.goldens[first] = { hand_edit: true };
    fs.writeFileSync(path.join(root, SEARCH), JSON.stringify(copy, null, 2) + '\n');
    const hand = check();
    expect(hand.status).toBe(1);
    expect(hand.stderr).toContain(`GEN-HAND-EDIT ${SEARCH}`);
    restore(SEARCH);
    expect(check().status).toBe(0);
    // (c) a stale copy: one source golden changed, the copy not regenerated
    const SRC = `src/tests/fixtures/surfaces/mobile_parcel_search/${first}.mobile.json`;
    const src = JSON.parse(fs.readFileSync(path.join(root, SRC), 'utf8')) as Record<string, unknown>;
    fs.writeFileSync(path.join(root, SRC), JSON.stringify({ ...src, zz_changed: 1 }, null, 2) + '\n');
    const stale = check();
    expect(stale.status).toBe(1);
    expect(stale.stderr).toContain(`GEN-STALE ${SEARCH}`);
    restore(SRC);
    expect(check().status).toBe(0);
    // (d) a stray copy no converted surface owns
    fs.writeFileSync(path.join(root, STRAY), '{}\n');
    const stray = check();
    expect(stray.status).toBe(1);
    expect(stray.stderr).toContain(`GEN-STRAY ${STRAY}`);
  });
});

// task-384 STD.REPORT-OWN part two (operator 2026-11-20, MORNING-DECISIONS.md:1421-1422, item 3 "bring them under the existing checks"): the web report renderer is under the
// McFrontend frontend list (mcbylaws/protected-paths.json), so the surfaces row of the table attaches Spec 136 section 2 (task-439: no longer 126, 127, 128 and 135) to its reviewers.
describe('task-384: the McFrontend handbook reaches the reviewer of the web report renderer', () => {
  const FILES = ['src/components/report/ReportPage.tsx', 'src/components/report/ReportView.tsx', 'src/components/report/ReportPageToggles.tsx'];
  const SURFACE = ['surface-136'];
  const glob = 'src/components/report/**';
  const resolveIn = (frontend: string[], file: string): string[] => {
    const d = tmp('rep');
    const pol = JSON.parse(fs.readFileSync(path.join(ROOT, 'mcbylaws/protected-paths.json'), 'utf8')) as { frontend: string[] };
    fs.mkdirSync(path.join(d, 'mcbylaws'));
    fs.writeFileSync(path.join(d, 'mcbylaws/protected-paths.json'), JSON.stringify({ ...pol, frontend }));
    fs.copyFileSync(path.join(ROOT, 'scripts/analysis/rule-lists.json'), path.join(d, 'table.json'));
    run('git', ['init', '-q', '.'], { cwd: d });
    run('git', ['add', '-A'], { cwd: d });
    run('git', ['-c', 'user.email=t@t', '-c', 'user.name=t', 'commit', '-qm', 'x'], { cwd: d });
    const r = script(CLI, ['resolve', '--root', d, '--table', path.join(d, 'table.json'), '--files', file, '--type', 'build', '--letter', 'S']);
    expect(r.status, r.stderr).toBe(0);
    return (JSON.parse(r.stdout) as Res).lists.map((l) => l.id);
  };
  it('the real tree: each of the three files resolves Spec 136 section 2 (task-439: Specs 126, 127, 128 and 135 no longer, RR-0380 Q1)', () => {
    expect(JSON.parse(fs.readFileSync(path.join(ROOT, 'mcbylaws/protected-paths.json'), 'utf8')).frontend).toContain(glob);
    for (const f of FILES) expect([f, lists(f)]).toEqual([f, expect.arrayContaining(SURFACE)]);
  });
  it('RED (planted): the glob removed from the frontend list, the surface lists vanish; the real list with the glob is the control', () => {
    const real = (JSON.parse(fs.readFileSync(path.join(ROOT, 'mcbylaws/protected-paths.json'), 'utf8')) as { frontend: string[] }).frontend;
    expect(resolveIn(real, FILES[0] as string)).toEqual(expect.arrayContaining(SURFACE));
    const without = resolveIn(real.filter((g) => g !== glob), FILES[0] as string);
    for (const id of SURFACE) expect(without).not.toContain(id);
    expect(without).toEqual(['eng-all', 'plan-protocol', 'inc-S', 'ms-S']);
  });
  // MF-95 C-T5 (task-430): the range is computed from the real register (readFeRows throws unless "Next free id" is the row count plus one),
  // not pinned to 44, so a new FE row moves it by itself; planted: one id more than the register holds is refused.
  it('the surface-136 lens input generated for the change holds fe.01 to fe.N, N the FE row count of Spec 135', () => {
    const r = script(CLI, ['lens-input', '--context', path.join(ROOT, 'docs/reports/reviews/task-375/fixture-context.md'), '--list', 'surface-136', '--material', path.join(ROOT, 'package.json'), '--out', path.join(tmp('fe'), 'in-x')]);
    expect(r.status, r.stderr).toBe(0);
    const text = r.stdout.trim().split('\n').map((f) => fs.readFileSync(f, 'utf8')).join('\n');
    const ids = new Set(text.match(/\bfe\.\d\d\b/g));
    const n = readFeRows(fs.readFileSync(path.join(ROOT, REGISTER_REL), 'utf8')).length;
    const range = (k: number) => Array.from({ length: k }, (_, i) => `fe.${String(i + 1).padStart(2, '0')}`);
    expect(n).toBeGreaterThanOrEqual(57);
    expect([...ids].sort()).toEqual(range(n));
    expect([...ids, `fe.${n + 1}`].sort()).not.toEqual(range(n));
  });
});
// task-375: lens-input takes --context (A4); see the deviation note on the task

// task-412 FOLLOWUPS.ROW: Spec 08 section 7 rule 6 ("DEFER -> review_followups.md with reasons", 08_agents.md:350) names docs/reports/review_followups.md, so the table must know it
// (RR-0336, RR-0338). Without a row a lane's Files line naming it is refused. The row attached agents-s7-s11 (holds rule 6) and queue-137 until task-448; it attaches no list now.
describe('task-412: review_followups.md has its Spec 08 home', () => {
  const FILE = 'docs/reports/review_followups.md';
  const resolveIn = (rows: Row[]) => {
    const d = tmp('fu');
    fs.mkdirSync(path.join(d, 'mcbylaws'));
    fs.copyFileSync(path.join(ROOT, 'mcbylaws/protected-paths.json'), path.join(d, 'mcbylaws/protected-paths.json'));
    fs.writeFileSync(path.join(d, 'table.json'), JSON.stringify({ ...table(), rows }));
    run('git', ['init', '-q', '.'], { cwd: d });
    run('git', ['add', '-A'], { cwd: d });
    run('git', ['-c', 'user.email=t@t', '-c', 'user.name=t', 'commit', '-qm', 'x'], { cwd: d });
    return script(CLI, ['resolve', '--root', d, '--table', path.join(d, 'table.json'), '--files', FILE, '--type', 'build', '--letter', 'S']);
  };
  it('the real table: the file resolves through exactly one row, which attaches no list since task-448 (RR-0421 item 4 a)', () => {
    expect(lists(FILE)).toEqual(['plan-protocol', 'inc-S', 'ms-S']);
    const rows = table().rows.filter((r) => r.id === 'review-followups');
    expect(rows).toHaveLength(1);
    expect(rows[0]!.lists).toEqual([]);
  });
  it('RED (planted): the table without the row refuses the file (exit 3, matched by no row); the real table is the control', () => {
    const all = table().rows;
    const control = resolveIn(all);
    expect(control.status, control.stderr).toBe(0);
    const bad = resolveIn(all.filter((r) => r.id !== 'review-followups'));
    expect(bad.status, bad.stderr).toBe(3);
    expect(bad.stderr).toContain('matched by no row');
  });
});

// task-431 INPUTS.3 (RR-0385 item 7, decision-170; RR-0380 Q1 and Q2, decision-165): the engineering seat gets the sections of the engineering standards that fit the task.
// Three section lists on the standards file: eng-front (section 1), eng-back (sections 3 and 9), eng-shared (the rest). The phone row gets front + shared; the step-pipeline and api-lib rows and
// the API routes (ui-app no longer matches src/app/api/**) get back + shared; every other row that had eng-all keeps it; the bylaw row gains none (RR-0380 Q4).
describe('task-431: the engineering standards sent by side', () => {
  const ENG = 'docs/specs/00_engineering_standards.md';
  const SIDES = ['eng-front', 'eng-back', 'eng-shared'];
  type Row431 = Row & { not?: string[] };
  const eng = (ids: string[]) => ids.filter((id) => table().lists[id]?.file === ENG);
  const sectionsOf = (ids: string[]) => ids.flatMap((id) => table().lists[id]?.sections ?? []);
  const withRow = (id: string, edit: (r: Row431) => Row431): Row431[] => table().rows.map((r) => (r.id === id ? edit({ ...r }) : r));
  const onAll = (r: Row431): Row431 => ({ ...r, lists: [...r.lists.filter((l) => !SIDES.includes(l)), 'eng-all'] });
  // the task-412 pattern: a temp tree with the McBylaws path map and a table copy with the given rows
  const resolveIn = (rows: Row431[], files: string): string[] => {
    const d = tmp('eng');
    fs.mkdirSync(path.join(d, 'mcbylaws'));
    fs.copyFileSync(path.join(ROOT, 'mcbylaws/protected-paths.json'), path.join(d, 'mcbylaws/protected-paths.json'));
    fs.writeFileSync(path.join(d, 'table.json'), JSON.stringify({ ...table(), rows }));
    run('git', ['init', '-q', '.'], { cwd: d });
    run('git', ['add', '-A'], { cwd: d });
    run('git', ['-c', 'user.email=t@t', '-c', 'user.name=t', 'commit', '-qm', 'x'], { cwd: d });
    const r = script(CLI, ['resolve', '--root', d, '--table', path.join(d, 'table.json'), '--files', files, '--type', 'build', '--letter', 'S']);
    expect(r.status, r.stderr).toBe(0);
    return (JSON.parse(r.stdout) as Res).lists.map((l) => l.id);
  };
  it('S1: the phone row gets eng-front + eng-shared; a step file, src/lib and an API route get eng-back + eng-shared; the bylaw row is unchanged (planted: each row back on eng-all, ui-app without its not)', () => {
    expect(eng(lists('mobile/x.ts')), 'mobile').toEqual(['eng-front', 'eng-shared']);
    for (const f of ['scripts/steps/x.json', 'src/lib/x.ts', 'src/app/api/parcels/search/route.ts']) expect(eng(lists(f)), f).toEqual(['eng-back', 'eng-shared']);
    for (const f of ['scripts/steps/x.json', 'scripts/lib/compute/x.js']) { expect(lists(f), f).toContain('step-132'); for (const l of ['airtight-124a', 'airtight-v3-122', 'airtight-v2-122', 'airtight-122a']) expect(lists(f), `${f}: ${l}`).not.toContain(l); } // task-448 (RR-0421 item 3 a)
    expect(table().rows.find((r) => r.id === 'bylaw')!.lists, 'bylaw (control)').toEqual(['bylaw-133']);
    expect(eng(resolveIn(withRow('mobile', onAll), 'mobile/x.ts')), 'planted: the mobile row on eng-all').toEqual(['eng-all']);
    expect(eng(resolveIn(withRow('api-lib', onAll), 'src/lib/x.ts')), 'planted: the api-lib row on eng-all').toEqual(['eng-all']);
    expect(eng(resolveIn(withRow('ui-app', ({ not: _not, ...r }) => r), 'src/app/api/parcels/search/route.ts')), 'planted: the ui-app row without its not').toEqual(['eng-all']);
  });
  it('K1 (survive-the-fix): the web UI, surfaces, hooks and tests rows keep exactly eng-all', () => {
    for (const f of ['src/components/x.tsx', 'src/features/leads/lib/get-lead-feed.ts', 'src/app/(maxbld)/x/page.tsx', 'scripts/surfaces/x.mjs', 'scripts/hooks/x.mjs', 'src/tests/x.test.ts']) expect(eng(lists(f)), f).toEqual(['eng-all']);
  });
  it('K1 planted defect: ui-app on eng-front + eng-shared leaves get-lead-feed.ts (it imports pg) without section 3; the real table is the control', () => {
    const real = eng(lists('src/features/leads/lib/get-lead-feed.ts'));
    expect(real).toEqual(['eng-all']);
    const planted = eng(resolveIn(withRow('ui-app', (r) => ({ ...r, lists: ['eng-front', 'eng-shared'] })), 'src/features/leads/lib/get-lead-feed.ts'));
    expect(planted).not.toContain('eng-all');
    expect(sectionsOf(planted)).not.toContain('3. Database Management & Scaling');
  });
  it('P1: every level-2 heading of the standards file is in exactly one of the three lists, and the three lists joined are the text of the sections (planted: an appended "## 15. New" is unassigned)', async () => {
    const rl = (await import(path.join(ROOT, 'scripts/analysis/rule-lists.mjs'))) as {
      headings: (t: string) => { level: number; title: string; offset: number }[];
      listBlocks: (l: unknown, root: string, id: string) => { label: string; text: string }[];
    };
    const t = table();
    const three = SIDES.map((id) => t.lists[id]);
    expect(three.every((l) => l?.file === ENG && Array.isArray(l.sections)), 'the three lists exist on the standards file').toBe(true);
    const sels = three.map((l) => l!.sections!);
    const unassigned = (text: string) => rl.headings(text).filter((h) => h.level === 2 && sels.filter((s) => s.some((x) => h.title.startsWith(x))).length !== 1).map((h) => h.title);
    const text = fs.readFileSync(path.join(ROOT, ENG), 'utf8');
    expect(unassigned(text)).toEqual([]);
    expect(unassigned(`${text}\n## 15. New\n\nnew rule\n`)).toEqual(['15. New']);
    const squash = (s: string) => s.replace(/\s+/g, ' ').trim();
    const blocks = SIDES.flatMap((id) => rl.listBlocks(t.lists[id], ROOT, id)).map((b) => b.text).sort((a, b) => text.indexOf(a.trimEnd()) - text.indexOf(b.trimEnd()));
    const first = rl.headings(text).find((h) => h.level === 2)!;
    expect(squash(blocks.join('\n'))).toBe(squash(text.slice(first.offset)));
  });
  it('X1: the lens input of eng-front holds 1.1 and not 9.1, eng-back the reverse (planted: a temp table whose eng-front selects section 9 fails the not half; the real table is the control)', () => {
    const CTX = path.join(ROOT, 'docs/reports/reviews/task-375/fixture-context.md');
    const input = (list: string, tableFile?: string) => {
      const r = script(CLI, ['lens-input', ...(tableFile ? ['--table', tableFile] : []), '--context', CTX, '--list', list, '--material', path.join(ROOT, 'package.json'), '--out', path.join(tmp('x1'), 'in-x')]);
      expect(r.status, r.stderr).toBe(0);
      return r.stdout.trim().split('\n').map((f) => fs.readFileSync(f, 'utf8')).join('\n');
    };
    const front = input('eng-front');
    expect(front).toContain('1.1 Mobile-First UI Mandate');
    expect(front).not.toContain('9.1 Transaction Boundaries');
    const back = input('eng-back');
    expect(back).toContain('9.1 Transaction Boundaries');
    expect(back).not.toContain('1.1 Mobile-First UI Mandate');
    const t = table();
    const fake = path.join(tmp('x1t'), 'table.json');
    fs.writeFileSync(fake, JSON.stringify({ ...t, lists: { ...t.lists, 'eng-front': { ...t.lists['eng-front'], sections: ['9. Pipeline & Script Safety'] } } }));
    expect(input('eng-front', fake), 'planted: eng-front on section 9').toContain('9.1 Transaction Boundaries');
  });
  // task-439 FINAL.4 (RR-0380 Q1, decision-165; RR-0378 step 3, decision-163; RR-0383, decision-168): the front-end and phone rows send the handbook (Spec 136 section 2),
  // not Specs 126, 127, 128 and 135; the specs-web-admin row keeps all five, so an edit to a surface spec is reviewed with that spec.
  const FOUR = ['surface-126', 'surface-127', 'surface-128', 'surface-135'];
  const MOBILE = ['mobile-90', 'mobile-98', 'mobile-99', 'surface-136', 'eng-front', 'eng-shared']; // task-448 (RR-0421 item 2 a): 100 and 96 off
  const handbookOnly = (ids: string[], what: string) => {
    expect(ids, what).toContain('surface-136');
    for (const id of FOUR) expect(ids, what).not.toContain(id);
  };
  it('N1: the front-end and phone rows send the handbook only (planted: the four back on the surfaces row, then on the mobile row; mobile-99 dropped from the mobile row)', () => {
    for (const f of ['src/components/report/ReportPage.tsx', 'scripts/surfaces/x.mjs', 'mobile/x.ts']) handbookOnly(lists(f), f);
    for (const id of ['surfaces', 'mobile']) handbookOnly(table().rows.find((r) => r.id === id)!.lists, `row ${id}`);
    // survive-the-fix: the hand edit of the mobile row keeps its six lists
    expect(lists('mobile/x.ts'), 'mobile/x.ts').toEqual(expect.arrayContaining(MOBILE));
    for (const l of ['mobile-100', 'mobile-96']) expect(lists('mobile/x.ts'), l).not.toContain(l);
    const addFour = (r: Row431): Row431 => ({ ...r, lists: [...r.lists, ...FOUR] });
    const surf = resolveIn(withRow('surfaces', addFour), 'scripts/surfaces/x.mjs');
    expect(surf, 'planted: the four on the surfaces row').toEqual(expect.arrayContaining(FOUR));
    expect(() => handbookOnly(surf, 'planted surfaces')).toThrow();
    const mob = resolveIn(withRow('mobile', addFour), 'mobile/x.ts');
    expect(mob, 'planted: the four on the mobile row').toEqual(expect.arrayContaining(FOUR));
    expect(() => handbookOnly(mob, 'planted mobile')).toThrow();
    const no99 = resolveIn(withRow('mobile', (r) => ({ ...r, lists: r.lists.filter((l) => l !== 'mobile-99') })), 'mobile/x.ts');
    expect(() => expect(no99).toEqual(expect.arrayContaining(MOBILE)), 'planted: mobile-99 dropped').toThrow();
  });
  it('N2 (task-448, RR-0421 item 1 a reverses RR-0383): an edit to a surface spec gets Spec 136 and none of the four specs (planted: the four back on the specs-web-admin row)', () => {
    const SPECS = ['126_maxbld_surface_standard.md', '127_surface_conversion_procedure.md', '128_surface_standard_policy.md', '135_mcfrontend_decisions_register.md'].map((f) => `docs/specs/02-web-admin/${f}`);
    for (const f of [...SPECS, 'mobile/x.ts, docs/specs/02-web-admin/128_surface_standard_policy.md']) handbookOnly(lists(f), f);
    expect(table().rows.find((r) => r.id === 'specs-web-admin')!.lists, 'row specs-web-admin').toEqual(['surface-136']);
    const planted = resolveIn(withRow('specs-web-admin', (r) => ({ ...r, lists: [...r.lists, ...FOUR] })), 'docs/specs/02-web-admin/128_surface_standard_policy.md');
    expect(() => handbookOnly(planted, 'planted: the four back on specs-web-admin')).toThrow();
  });
  it('task-448 (RR-0418, RR-0421): no row attaches Specs 126, 127, 128, 135, the four Airtight lists, doc-16, mobile-100, mobile-96 or the Spec 124 list, no row attaches the queue or doc-17 lists (task-453, RR-0450), and only the lane-tools row attaches the agent lists', () => {
    const OFF = [...FOUR, 'airtight-124a', 'airtight-v3-122', 'airtight-v2-122', 'airtight-122a', 'storage-doc16', 'mobile-100', 'mobile-96', 'policy-124-s2-s5'];
    for (const r of table().rows) {
      for (const l of OFF) expect(r.lists, `${r.id}: ${l}`).not.toContain(l);
      for (const l of ['queue-137', 'orchestrator-doc17']) expect(r.lists, `${r.id}: ${l}`).not.toContain(l);
      if (r.id !== 'lane-tools') for (const l of ['agents-s5-1to3', 'agents-s7-s11']) expect(r.lists, `${r.id}: ${l}`).not.toContain(l);
    }
  });
});

// task-453 (SEARCHFIX.5; RR-0450 MORNING-DECISIONS.md:2325, RR-0452 :2336): the lane-tools row loses the queue rules and the orchestrator note; the review tools resolve through lane-tools only
describe('task-453: the lane-tools row and the review tools', () => {
  it('the lane-tools row attaches the two Spec 08 lists and eng-all only (RR-0450)', () => {
    expect(table().rows.find((r) => r.id === 'lane-tools')!.lists).toEqual(['agents-s5-1to3', 'agents-s7-s11', 'eng-all']);
  });
  it('T2: scripts/gemini-review.js resolves through lane-tools (not refused, not the step handbook)', () => {
    const l = lists('scripts/gemini-review.js');
    expect(l).toEqual(expect.arrayContaining(['agents-s5-1to3', 'agents-s7-s11', 'eng-all']));
    expect(l).not.toContain('step-132');
  });
  it('item 4: scripts/lib/review-template.js draws no step-132, eng-back or eng-shared and still resolves through lane-tools', () => {
    const l = lists('scripts/lib/review-template.js');
    for (const x of ['step-132', 'eng-back', 'eng-shared']) expect(l, x).not.toContain(x);
    expect(l).toEqual(expect.arrayContaining(['agents-s5-1to3', 'agents-s7-s11', 'eng-all']));
  });
});

// task-493 F4: a non-code card naming code files is refused at launch, so the list cases of a check card on code paths are read in process (moved from backlog-lane.logic.test.ts).
describe('task-493 RT1, RT2: the lists a code path resolves to for a check card, in process', () => {
  type RL = { readTable: (f?: string) => { rows: { id: string; not?: string[] }[] }; resolveTask: (a: Record<string, unknown>) => { lists: { id: string }[]; error?: string }; lensSet: (a: { type: string; files: string }) => { out: string[] }; seatOf: (l: { id: string }) => string };
  const FILES = 'Files: mobile/src/app/x.tsx, src/app/api/parcels/search/route.ts';
  const load = () => import(path.join(ROOT, 'scripts/analysis/rule-lists.mjs')) as Promise<RL>;
  it('RT2: a check card on a phone file and an API route resolves mobile-98, inc-F and the three engineering lists (engineering seat), never eng-all or storage-doc16; lensSet asks no code review', async () => {
    const m = await load();
    const r = m.resolveTask({ table: m.readTable(), root: ROOT, body: FILES, type: 'check', letter: 'F' });
    expect(r.error).toBeUndefined();
    const ids = r.lists.map((l) => l.id);
    for (const l of ['mobile-98', 'inc-F', 'eng-front', 'eng-back', 'eng-shared']) expect(ids, l).toContain(l);
    for (const l of ['eng-front', 'eng-back', 'eng-shared']) expect(m.seatOf(r.lists.find((x) => x.id === l)!), l).toBe('engineering');
    expect(ids).not.toContain('eng-all');
    expect(ids).not.toContain('storage-doc16');
    expect(m.lensSet({ type: 'check', files: FILES }).out).not.toContain('code-review');
  });
  it('RT1: the table with ui-app matching src/app/api again (its not entry removed) brings eng-all back (a check card asks every list at either stage, so the brief would name out-engineering-eng-all); the real table does not (RT2)', async () => {
    const m = await load();
    const t = m.readTable();
    for (const row of t.rows) if (row.id === 'ui-app') delete row.not;
    const lists = m.resolveTask({ table: t, root: ROOT, body: FILES, type: 'check', letter: 'F' }).lists;
    expect(lists.map((l) => l.id)).toContain('eng-all');
  });
});

// task-493 D10 (F10; task-490 grounder notes): the loop-records comment cites the lines where the comparison is not run (loop-gate-eval.mjs :287, :369; :39 returns early in staleLiveInputs) and says a CLEAN merge commit skips pre-commit
describe('task-493 W1: the loop-records comment of the table', () => {
  const loopLine = (j: { $comment: string[] }) => j.$comment.find((x) => x.startsWith('exempt docs/reports/loop-records/**')) ?? '';
  const ok = (s: string) => !/\(:39, /.test(s) && s.includes('by a clean merge commit skips pre-commit');
  it('the real comment cites (:287, :369), not :39, and says a clean merge commit; a planted :39 fails', () => {
    const s = loopLine(JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/analysis/rule-lists.json'), 'utf8')));
    expect(s).not.toBe('');
    expect(ok(s), s.slice(0, 120)).toBe(true);
    expect(ok(s.replace('(:287, :369)', '(:39, :287, :369)'))).toBe(false);
    for (const n of [287, 369]) expect(fs.readFileSync(path.join(ROOT, 'scripts/analysis/mcbylaws-loop/loop-gate-eval.mjs'), 'utf8').split('\n')[n - 1], String(n)).toMatch(/CI_NO_RUN/);
  });
});

// task-547 (TOOLS.LIGHT; RR-1115, RR-1129, RR-1130; Spec 137 7.1): the light key of the real table, path by path
describe('task-547 light: the real table', () => {
  type LE = (i: { changes: { status: string; path: string }[]; light: unknown }) => string[];
  const mod = () => import('../../../scripts/analysis/rule-lists.mjs') as unknown as Promise<{ lightErrors: LE; validateTable: (t: unknown, root: string) => string[] }>;
  const real = () => JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/analysis/rule-lists.json'), 'utf8')) as { light: { not: string[] } };
  const tracked = (p: string) => run('git', ['ls-files', '--error-unmatch', '--', p], { cwd: ROOT }).status === 0;
  it('T1: sign-in, payments, legal, account, checkers, rulings, row labels and shared guards are refused; the page, drawing, animation, test and generated report files are admitted; validateTable is clean and refuses a dead not glob', async () => {
    const { lightErrors, validateTable } = await mod();
    const t = real();
    const judge = (p: string) => lightErrors({ changes: [{ status: 'M', path: p }], light: t.light });
    const refused = ['scripts/surfaces/parcel_product/F06/surfaces/web_terms.content.json', 'scripts/surfaces/parcel_product/F06/surfaces/web_privacy.content.json', 'scripts/surfaces/surface-validate.mjs', 'mobile/src/constants/contracts.ts',
      'src/app/(maxbld)/parcel-tool/subscribe/actions.ts', 'src/lib/surfaces/report/core.ts', 'scripts/surfaces/_schema/report-v2.rulings.json', 'scripts/surfaces/_schema/report-v2-seed/row-labels.json', 'scripts/surfaces/_schema/report-page.json',
      'mobile/app/(auth)/sign-in.tsx', 'mobile/src/components/paywall/PaywallScreen.tsx', 'mobile/src/components/parcel/MaxbldAppGate.tsx', 'src/app/(maxbld)/parcel-tool/login/page.tsx', 'src/app/(maxbld)/parcel-tool/subscribe/page.tsx',
      'src/app/(maxbld)/parcel-tool/(static)/terms/page.tsx', 'src/app/(maxbld)/parcel-tool/MaxbldAuthClient.tsx', 'mobile/app/(onboarding)/terms.tsx', 'mobile/app/(app)/_layout.tsx', 'scripts/surfaces/platform_shared/F16/surfaces/web_login.content.json',
      'scripts/surfaces/parcel_product/F06/surfaces/web_plans.content.json', 'src/tests/surfaces/surface-goldens.ts', 'src/tests/surfaces/auth-class-parity.infra.test.ts', 'src/tests/fixtures/surfaces/web_terms/static.web.json',
      'docs/reports/generated/127-surface-registry.md'];
    for (const p of refused) { expect(tracked(p), `${p} is tracked`).toBe(true); expect(judge(p), p).toHaveLength(1); }
    const admitted = ['mobile/global.css', 'mobile/src/lib/buildFrame.ts', 'src/app/(maxbld)/parcel-tool/page.tsx', 'mobile/src/components/surfaces/BuildAnimation.tsx', 'mobile/src/constants/reportPage.ts', 'mobile/src/constants/parcelSearch.ts',
      'mobile/__tests__/trackedScreens.golden.test.ts', 'scripts/surfaces/_schema/report-presentation.json', 'scripts/surfaces/_schema/report-v2.decl.json', 'scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json'];
    for (const p of admitted) { expect(tracked(p), `${p} is tracked`).toBe(true); expect(judge(p), p).toEqual([]); }
    expect(validateTable(t, ROOT)).toEqual([]);
    const dead = { ...t, light: { ...t.light, not: [...t.light.not, 'mobile/src/constants/zz-no-such-file.ts'] } };
    expect(validateTable(dead, ROOT)).toEqual(['light.not glob mobile/src/constants/zz-no-such-file.ts matches no tracked path (task-547)']);
  });
});

// task-547 output review round 1, review#1 and review#2 (MEDIUM, the reviewer's default fold): the account content files, the account binding and the phone sign-in, auth, paywall and
// account tests and goldens are on light.not; the files the first light cards need stay admitted
describe('task-547 light: review#1 and review#2, account, sign-in and paywall paths', () => {
  type LE = (i: { changes: { status: string; path: string }[]; light: unknown }) => string[];
  const mod = () => import('../../../scripts/analysis/rule-lists.mjs') as unknown as Promise<{ lightErrors: LE }>;
  const light = () => (JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/analysis/rule-lists.json'), 'utf8')) as { light: unknown }).light;
  const tracked = (p: string) => run('git', ['ls-files', '--error-unmatch', '--', p], { cwd: ROOT }).status === 0;
  it('T1b: each named account, sign-in, auth and paywall path is refused as on light.not; reportPage.ts, the animation, search, drawing, report and tracked files and their tests stay admitted', async () => {
    const { lightErrors } = await mod();
    const judge = (p: string) => lightErrors({ changes: [{ status: 'M', path: p }], light: light() });
    const refused = ['scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_account.content.json', 'scripts/surfaces/parcel_product/F06/surfaces/web_account.content.json', 'mobile/src/components/surfaces/AccountBinding.tsx',
      'mobile/__tests__/signIn.behaviour.test.tsx', 'mobile/__tests__/signUp.behaviour.test.tsx', 'mobile/__tests__/authGate.test.ts', 'mobile/__tests__/useAuth.test.ts', 'mobile/__tests__/appleAuth.test.ts', 'mobile/__tests__/paywallStore.test.ts',
      'mobile/__tests__/accountPage.behaviour.test.tsx', 'mobile/__tests__/accountScreens.golden.test.ts', 'mobile/__tests__/fixtures/surfaces/mobile_parcel_account.goldens.json', 'mobile/__tests__/fixtures/account.situations.json',
      // the second round 1 fix (the reviewer's ruling on a5fc04714): the account, deletion and checkout goldens, the account page and its generated copy, the subscription and terms tests, the web account and subscribe tests, the paywall pair with its copies and goldens, and the landing words (pending the operator)
      'src/tests/fixtures/surfaces/web_account/degraded.web.json', 'src/tests/fixtures/surfaces/web_account_delete/error.web.json', 'src/tests/fixtures/surfaces/web_checkout_cancel/static.web.json', 'src/tests/fixtures/surfaces/web_checkout_success/hit.web.json',
      'src/tests/fixtures/surfaces/mobile_parcel_account/degraded.mobile.json', 'mobile/src/generated/surfaces/mobile_parcel_account.json', 'mobile/__tests__/subscriptionGate.test.ts', 'mobile/app/(app)/parcel-tool/account.tsx', 'mobile/__tests__/terms.test.ts',
      'src/tests/surfaces/web-account.logic.test.ts', 'src/tests/surfaces/web-subscribe.logic.test.ts', 'src/tests/surfaces/web-subscribe.ui.test.tsx', 'scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_wall.content.json', 'mobile/src/components/surfaces/WallBinding.tsx',
      'mobile/src/generated/surfaces/mobile_parcel_wall.json', 'src/tests/fixtures/surfaces/mobile_parcel_wall/error.mobile.json', 'mobile/__tests__/wallScreens.golden.test.ts', 'mobile/__tests__/fixtures/surfaces/mobile_parcel_wall.goldens.json', 'mobile/__tests__/fixtures/wall.situations.json',
      'scripts/surfaces/parcel_product/F06/surfaces/web_landing.content.json'];
    for (const p of refused) { expect(tracked(p), `${p} is tracked`).toBe(true); expect(judge(p), p).toEqual([expect.stringMatching(/is on light\.not/)]); }
    const admitted = ['mobile/src/constants/reportPage.ts', 'mobile/src/constants/buildAnimation.ts', 'mobile/src/constants/parcelSearch.ts', 'mobile/src/lib/buildFrame.ts', 'mobile/src/components/surfaces/BuildAnimation.tsx', 'mobile/src/components/surfaces/ReportBinding.tsx',
      'mobile/src/components/surfaces/TrackedBinding.tsx', 'mobile/__tests__/trackedScreens.golden.test.ts', 'mobile/__tests__/daylightSearchPages.golden.test.ts', 'mobile/__tests__/buildAnimation.behaviour.test.tsx', 'mobile/__tests__/buildFrame.logic.test.ts',
      'src/tests/surfaces/report-colours.logic.test.ts'];
    for (const p of admitted) { expect(tracked(p), `${p} is tracked`).toBe(true); expect(judge(p), p).toEqual([]); }
  });
});
