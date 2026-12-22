// SPEC LINK: docs/specs/02-web-admin/127_surface_conversion_procedure.md (gate table rows S-gen, S-golden, S-parity; dated notes 2026-11-04 and 2026-11-09),
//            docs/specs/02-web-admin/128_surface_standard_policy.md Rule 13 (one command), Rule 20 (binding),
//            docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-13 (the gate), FE-06 (honest display), FE-29 (the node contract file).
//
// MF-15 · McFrontend queue · lane G. The lock for scripts/surfaces/surface-validate.mjs (`--check`, the only flag). Every check is proven RED on a planted defect
// in a temp copy of the tree (the gate reads the tree it sits in, never the cwd) and GREEN on the real tree. Each test asserts the exact finding line.
// Generators in the temp copy are stubs (a real script that writes a line and exits 0 or 1); the real tree is run once with the real generators. No DB, no network.
import { afterAll, describe, expect, it } from 'vitest';
import { spawnSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { FP_FILES, TARGETS } from '../../../scripts/surfaces/report-checks.mjs'; // the closed lists have one home (R-27)

type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- golden JSON
const REPO = process.cwd();
const GATE = 'scripts/surfaces/surface-validate.mjs';
const SCHEMA = 'scripts/surfaces/_schema';
const FP: string[] = FP_FILES.map((p: string) => path.basename(p));
const GOLD = 'src/tests/fixtures/surfaces/report';
const SEED_GEN = `${SCHEMA}/seed-report-v2.mjs`;
const RS_GEN = 'scripts/analysis/report-schema.mjs';
// MF-35 (dated 2026-11-10; plan v2 section 5, v3 section 10 step 3): the generated mobile library theme is the third S-gen generator.
const MT_GEN = 'scripts/surfaces/emit-mobile-theme.mjs';
const MS_GEN = 'scripts/surfaces/emit-mobile-surfaces.mjs';
const roots: string[] = [];
afterAll(() => { for (const r of roots) fs.rmSync(r, { recursive: true, force: true }); });

const rj = (p: string): Json => JSON.parse(fs.readFileSync(p, 'utf8'));
const wj = (p: string, j: Json): void => fs.writeFileSync(p, `${JSON.stringify(j, null, 2)}\n`);
const sha16 = (p: string): string => crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex').slice(0, 16);
const stub = (root: string, rel: string, body: string): void => { fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true }); fs.writeFileSync(path.join(root, rel), body); };

// A temp tree: the gate, the module, the four input files, the goldens, exit-0 stub generators, node_modules linked for ajv.
// MF-42: plus screen-checks.mjs, the generated validator, the schemas, bindings.json and a manifest that examines nothing and WAITS MF-37, so the
// three generic arms print a stated waiting and never a finding here; every REPORT-arm assertion below is unchanged.
const SCREEN_INPUTS = ['surface.schema.json', 'screen-data.schema.json', 'bindings.json'];
const EMPTY_MANIFEST = { scope: { programme_scopes: ['parcel_product', 'parcel_admin'], expected_count: 0 }, converted: [], pending_conversion: [], parked: [], report: [], waits: 'MF-37', queue: '.cursor/MCFRONTEND-QUEUE.md' };
const mkRoot = (): string => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'mf15-'));
  roots.push(root);
  fs.mkdirSync(path.join(root, SCHEMA), { recursive: true });
  for (const f of ['surface-validate.mjs', 'report-checks.mjs', 'screen-checks.mjs']) fs.copyFileSync(path.join(REPO, 'scripts/surfaces', f), path.join(root, 'scripts/surfaces', f));
  for (const f of FP) fs.copyFileSync(path.join(REPO, SCHEMA, f), path.join(root, SCHEMA, f));
  for (const f of SCREEN_INPUTS) fs.copyFileSync(path.join(REPO, SCHEMA, f), path.join(root, SCHEMA, f));
  wj(path.join(root, SCHEMA, 'converted-surfaces.json'), EMPTY_MANIFEST);
  fs.cpSync(path.join(REPO, 'src/lib/surfaces/generated'), path.join(root, 'src/lib/surfaces/generated'), { recursive: true });
  fs.cpSync(path.join(REPO, GOLD), path.join(root, GOLD), { recursive: true });
  fs.symlinkSync(path.join(REPO, 'node_modules'), path.join(root, 'node_modules'));
  stub(root, SEED_GEN, 'process.exit(0);\n');
  stub(root, RS_GEN, 'process.exit(0);\n');
  stub(root, MT_GEN, 'process.exit(0);\n');
  stub(root, MS_GEN, 'process.exit(0);\n');
  return root;
};
const run = (root: string, args: string[] = ['--check'], cwd = root): { code: number | null; out: string; err: string; lines: string[] } => {
  const r = spawnSync(process.execPath, [path.join(root, GATE), ...args], { cwd, encoding: 'utf8' });
  return { code: r.status, out: r.stdout, err: r.stderr, lines: r.stderr.split('\n').filter(Boolean) };
};
const gold = (root: string, state: string, target: string): string => path.join(root, GOLD, `${state}.${target}.json`);
const edit = (root: string, state: string, target: string, fn: (g: Json) => void): void => { const g = rj(gold(root, state, target)); fn(g); wj(gold(root, state, target), g); };
const eachGolden = (root: string, fn: (g: Json, file: string) => void): void => {
  for (const f of fs.readdirSync(path.join(root, GOLD)).filter((n) => n !== 'states.json')) { const p = path.join(root, GOLD, f); const g = rj(p); fn(g, f); wj(p, g); }
};
const restamp = (root: string): void => eachGolden(root, (g) => { for (const f of FP) g.fingerprint.files[`${SCHEMA}/${f}`] = sha16(path.join(root, SCHEMA, f)); });

describe('FE-13 surface-validate gate: real tree', () => {
  it('GREEN on the real tree with the real generators; budget is a stated waiting', () => {
    const r = spawnSync(process.execPath, [path.join(REPO, GATE), '--check'], { cwd: os.tmpdir(), encoding: 'utf8' });
    expect(r.stderr).toBe('');
    expect(r.status).toBe(0);
    // MF-42 (FE-13 dated note): amended deliberately to the new full string, still an exact toBe (never toContain or a regex); the REPORT prefix is unchanged.
    // MF-37 (FE-13 dated note 2026-11-09): amended deliberately again, still an exact toBe: the first three converted surfaces (23 in scope, 17 goldens, 56 strings).
    // MF-40 (FE-13 dated note 2026-11-10): amended deliberately again, still an exact toBe: three admin placements surfaces join (re-measured on the MF-35 tip).
    // MF-58 (2026-11-10; ruling 2026-11-10 items 16 and 5): amended deliberately again, still an exact toBe: the search page legal line adds one content
    // string (154 -> 155); red evidence docs/reports/red-evidence/MF-58/legal-line-red.txt.
    // MF-38 (FE-13 dated note 2026-11-11): amended deliberately again, still an exact toBe: two image states join (14 -> 16 states; owed unchanged, RG-4).
    // MF-44 (FE-13 dated note 2026-11-11): amended deliberately again, still an exact toBe: the 10 web goldens of mobile_parcel_search join (44 -> 54).
    // MF-62 (FE-35; Spec 126 11a.7 dated note 2026-11-11): amended deliberately again, still an exact toBe: two loading states join (16 -> 18 states; owed unchanged). MF-53: + the map page (8 surfaces, 65 goldens, 176 strings).
    // MF-46 stage C (restacked onto 34520a43b, dated 2026-11-11): the first web STATIC surfaces web_help, web_terms, web_privacy, web_maxbld_error (+4 converted) and the binding binding_web_static join.
    // MF-92 (SRCH.DAYLIGHT, task-322; dated 2026-11-19; operator R-D1 open-questions.md:1098-1100): 417 -> 414 strings: search.account.label (A.13) and lot.facts (C.9) removed with their elements; with GAP.13 (MF-53/MF-35 rows, map.rail and map.badge replaced by map.heading) net -3. S-desc counts unchanged (33 in scope; MF-91 and MF-92 are LATER/RUNNING queue rows, not descriptor surfaces).
    // task-336 SRCH.LOTCARD (dated 2026-11-19; RR-0284 and RR-0289): 414 -> 418 strings: the four card-line keys lot.lead.house, lot.lead.house_faces, lot.lead.no_building, lot.lead.no_building_faces in mobile_parcel_disambiguation_map.content.json; every other count unchanged.
    // MF-76 (FE-13; dated 2026-11-11): amended deliberately again, still an exact toBe: the MaxBLD landing (web_landing) is converted: 12 converted,
    // 4 pending, 61 goldens, 327 strings.
    // MF-46 follow-up (dated 2026-11-12; Help & Support contact): + 5 web_help mailto labels and the search page's list.report (377 -> 383 strings).
    // MF-91 SRCH.FOOTER (task-332; dated 2026-11-19; operator RR-0270 "1. once  -approved" and RR-0273 "this is a shared component"): 418 -> 422 strings: +4 in scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_search.content.json (footer.copyright, footer.help, footer.privacy, footer.terms, lines 2-5); measured with surface-validate --check before (418) and after (422).
    // SRCH.A6 (task-320; dated 2026-11-19; operator RR-0307 "it appears we will need it so we should build it"): 424 -> 425 strings (+1: search.reports_left in mobile_parcel_search.content.json) and 98 -> 100 goldens (+2: the state hit, golden reports_left, mobile and web); measured with surface-validate --check before (424, 98) and after (425, 100).
    // SRCH.C12 (task-321; dated 2026-11-19; operator RR-0299 "C12 - is a fake email address until launch"): 422 -> 424 strings: +2 in scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_disambiguation_map.content.json (help.lot.prompt, help.address.link, lines 25-26); measured with surface-validate --check before (422) and after (424).
    // SRCH.LOTMAP-2 (task-362; dated 2026-11-19; design small-pages-v8 choose-lot.html:278 "Pick a lot on the map or in the list."): 425 -> 426 strings: +1 in scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_disambiguation_map.content.json (select.hint); goldens unchanged (100); measured with surface-validate --check before (425) and after (426).
    // SEARCHFIX.2 (task-450; dated 2026-11-24; RR-0444 MD:2290, B.7 doc-2:49): 426 -> 427 strings: +1 in scripts/surfaces/parcel_product/F06/surfaces/web_help.content.json (help.mailto.wrong_lot, the topic "Wrong address or lot"); goldens unchanged (100); measured with surface-validate --check before (426) and after (427).
    // SEARCHFIX.3 (task-451; dated 2026-11-24; H Q2/H Q4 GROUNDER-QUESTIONS.md:75, :77; doc-2 B.6 (doc-2:48); plan rulings 8.1 b and 8.3): 427 -> 436 strings: +8 nav strings (nav.home "MaxBLD" and nav.sign_in "Log in" in web_help, web_terms, web_privacy and web_maxbld_error .content.json, the plain-page header links) and +1 net in mobile_parcel_disambiguation_map.content.json (unlinked.report and unlinked.stop added, select.label retired); goldens unchanged (100); measured with surface-validate --check before (427) and after (436).
    // SEARCHFIX.4 (task-452; dated 2026-11-24; RR-0444 MD:2290, RR-0455 MD:2357-2358): + the wall S-096 mobile_parcel_wall (converted 17 -> 18, in scope 33 -> 34; 2 mobile goldens rate_limited and unauthorized, 100 -> 102; +7 strings in mobile_parcel_wall.content.json, 436 -> 443; the second screens row, S-page 1 -> 2 of 2); measured with surface-validate --check before and after.
    // SEARCHFIX.4 round 2 (task-452; dated 2026-11-24; RR-0468 MD:2426-2430, Spec 128 rule 12): + the wall's error state (1 mobile golden, 102 -> 103; +1 string wall.error, 443 -> 444); measured with surface-validate --check before and after.
    // McFixV2.1 (task-465; dated 2026-11-25; RR-0483 MD:2523, RR-0487 MD:2543, RR-0495 MD:2578-2579): + the search typing state partial (golden suggest, 2 goldens, 103 -> 105); search content -5 keys (list.rail, list.badge, list.select, list.select.label, search.prompt) +3 (list.hint, search.miss.hint, search.outside_toronto.title), 444 -> 442 strings.
    // task-313 McApp card 1 (dated 2026-11-26; PLAN-313-v1 M6, T9; RR-0499 "1a", RR-0503 3 A): + the Opening S-097 mobile_parcel_opening (converted 18 -> 19, in scope 34 -> 35; 3 mobile goldens loading, offline and error, 105 -> 108; +8 strings in mobile_parcel_opening.content.json, 442 -> 450; the third screens row, S-page 2 -> 3 of 3; S-golden owed unchanged, the new states are phone-only); measured with surface-validate --check after (the before numbers are task-465's above).
    // task-466 McWeb card 7 (dated 2026-11-28; PLAN-466-v1 T9; RR-0541): + the three plans pages (converted 20 -> 23, in scope 35 -> 38, 118 -> 129 goldens, 479 -> 546 strings; B4: + 6 landing price strings, 546 -> 552); measured with surface-validate --check after.
    // task-468 B5 part 2 (dated 2026-11-28; D-93): + 5 strings of the card 7 rows (576 -> 581).
    // task-468 McWeb card 8 (dated 2026-11-28; PLAN-468-v1 T8; RR-0547): + web_account (converted 23 -> 24, in scope 38 -> 39, 129 -> 136 goldens, 552 -> 576 strings).
    // task-269 McApp card 3 (dated 2026-11-28): Tracked Lots S-072 converted (converted 20 -> 21, parked 8 -> 7; 8 goldens and 32 strings), measured with surface-validate --check.
    // merge of wf2/board a99a48fa6 (cards 7 and 8) into card 3 (dated 2026-11-28; tasks 269, 466, 468; lane BL-MCAPP269): the stdout measured with surface-validate --check on the merged tree.
    // task-474 McWeb card 9 (dated 2026-11-29; PLAN-474-v1 D3, T10): + web_account_delete S-102 (the delete page and the page after Delete): examined 39 -> 40, converted 25 -> 26, 144 -> 147 goldens; strings 613 -> 650 (632 after this card's Groups B and C, which left this pin at 613; the arms measured on the tree). Prior pin '... converted 25 ... 144 goldens ... 613 strings'.
    // task-474 walk fix step 2b (dated 2026-11-30; RR-0581): + sample.bar, sample.status, sample.skip on the landing (the frame bar, src.html:432-433). Strings 650 -> 653; prior pin '650 strings'.
    // task-474 walk fix step 3A (RR-0599 item 4, RR-0601; dated 2026-11-30): three landing strings (how.3.new, how.3.bigger, how.3.nearby). Strings 653 -> 656; prior pin '653 strings'.
    // task-474 session 15 (dated 2026-11-30; RR-0586 item 2, RR-0620 item 2): + the web_plans static golden (147 -> 148 goldens; its strings 656 -> 673) and the six Help mail link labels off (673 -> 667); measured with surface-validate on the tree. Prior pin '147 goldens', '656 strings'.
    // task-480 commit 2 (dated 2026-12-01; RR-0516 item 1): select.none, select.go and select.label leave the semi page with Continue (669 -> 666 strings),
    // measured with surface-validate --check on the tree; prior pin '669 strings'.
    // task-480 commit 6 (dated 2026-12-01; item 5, RR-0575): + search.recent.title (666 -> 667 strings), measured with surface-validate --check on the tree; prior pin '666 strings'.
    // task-480 commit 6a (dated 2026-12-01; RR-0587 D2): + nav.account, the web top bar's Account (667 -> 668 strings), measured with surface-validate --check on the tree; prior pin '667 strings'.
    // task-484 commit 4 (dated 2026-12-01; RR-0652, MF-55): + tracked.option_name_o5 to o8 and tracked.favourite on Tracked Lots (668 -> 674 strings); surface-conformance moved its pin then, this one was missed (station run 72ec9fa89); measured with surface-validate --check on the tree; prior pin '668 strings'.
    // task-523 (the Account commit, dated 2026-12-08; RR-0914, RR-0918): the Account rows (phone: + 9 row and section keys and the payment-failed line, - account.plan.used and account.plan.resets; web: + 3 row labels, - account.count and account.reset), measured with surface-validate --check (674 -> 683 strings). Prior pin: 674 strings.
    // task-485 C2 (dated 2026-12-10; RR-0874, RR-0991): the admin media upload fields (picture place, lot, storeys, framing, concept, blueprint place) and list columns (place, kind of picture, set, when deleted), measured with surface-validate --check (683 -> 710 strings); added to the card's Files line by the orchestrator decision of 2026-12-10 (task-485 Files line, one more count pin). Prior pin: 683 strings.
    // task-138 (dated 2026-12-20; MF-141, plan section 5 rows 34 and 51): the five Tracked Lots option names tracked.option_name_o9 to o13 (F17), measured in the C2 pre-commit pin route (710 -> 715 strings). Prior pin: 710 strings.
    // task-555 (dated 2026-12-21; MF-143, PLAN-555-v4 section 5 pin 4; RR-1226): + report_house_details_entry (examined 40 -> 41, converted 26 -> 27, 148 -> 154 goldens, 715 -> 734 strings); prior pin 'examined 40 in scope: converted 26 ... (26 surfaces, 148 goldens) · S-sbind ok (26 surfaces, 715 strings)'.
    // task-569 (dated 2026-12-22; MF-157, PLAN-569-v3 section 5 P5): + the eight admin option labels of the four ad positions (734 -> 742 strings, measured at C1).
    expect(r.stdout).toBe('surface-validate current; S-gen ok · S-golden ok (18 states x 4; owed 13 states / 52 files) · S-parity ok · binding ok · closed-status ok · budget WAITS MF-08 · S-desc ok (examined 41 in scope: converted 27, pending 3, parked 7, report 4) · S-screen ok (27 surfaces, 160 goldens) · S-sbind ok (27 surfaces, 742 strings) · S-page ok (4 of 4 screens)\n'); // task-556 (dated 2026-12-21; MF-144, route ruling Sonnet-Route-556-C2 amendment A1): + the six mobile goldens of report_house_details_entry (154 -> 160 goldens, measured); prior pin '27 surfaces, 154 goldens'. // task-271 McApp card 2 (dated 2026-11-26; PLAN-271-v2 section 4; RR-0525, RR-0526): the Account S-073 converted (converted 19 -> 20, parked 9 -> 8; 7 goldens and 18 strings) and the Opening's 3 goldens and 11 strings (108 -> 118 goldens, 450 -> 479 strings; S-page 3 -> 4); prior pin: converted 19, parked 9, 19 surfaces, 108 goldens, 450 strings, 3 of 3 screens. // MF-19 plan v3 (2026-11-15): + the area form (report_lot_size_entry_area: 6 web goldens, content strings 398 -> 417); MF-19: +2 FORM surfaces; SEMI-B (dated 2026-11-13): + the one-question page (8 mobile goldens, 15 strings; red: docs/reports/red-evidence/SEMI-B/count-locks-red.txt) (red: docs/reports/red-evidence/MF-19/count-locks-red.txt) // task-474 output review r6 p10#1 (dated 2026-11-30): S-sbind 667 -> 669 strings, the pin surface-conformance.logic.test.ts already holds after the board merge 503fdee31; prior pin 667 strings.
    expect(r.stdout.startsWith('surface-validate current; S-gen ok · S-golden ok (18 states x 4; owed 13 states / 52 files) · S-parity ok · binding ok · closed-status ok · budget WAITS MF-08 · ')).toBe(true);
    // task-555 (dated 2026-12-21; MF-143, PLAN-555-v4 section 5 pin 4; RR-1226): 40 -> 41, report_house_details_entry; prior pin 'examined 40 in scope:'.
    expect(r.stdout).toContain('S-desc ok (examined 41 in scope:'); // task-474 McWeb card 9 (dated 2026-11-29): 39 -> 40, web_account_delete // task-468 McWeb card 8 (dated 2026-11-28; PLAN-468-v1 T8; RR-0547): 38 -> 39, web_account // task-466 (dated 2026-11-28): 35 -> 38, the three plans pages
  });

  it('MF-42: a missing screen-checks.mjs gives four unavailable lines, the REPORT arms still report, exit 1 (no stack)', () => {
    const root = mkRoot();
    fs.rmSync(path.join(root, 'scripts/surfaces/screen-checks.mjs'));
    fs.rmSync(gold(root, 'at_least', 'pdf'));
    const r = run(root);
    expect(r.code).toBe(1);
    expect(r.lines[0]).toBe('SV-GOLDEN at_least.pdf.json: missing');
    expect(r.lines.slice(1).map((l) => l.replace(/unavailable: .*$/, 'unavailable:'))).toEqual(['SV-DESC arm: screen-checks.mjs unavailable:', 'SV-SCREEN arm: screen-checks.mjs unavailable:', 'SV-SBIND arm: screen-checks.mjs unavailable:', 'SV-PAGE arm: screen-checks.mjs unavailable:']);
    expect(r.err).not.toContain('    at ');
  });
  it('MF-42: a temp tree that examines nothing prints WAITS for the generic arms, never a finding', () => {
    const r = run(mkRoot());
    expect(r.code).toBe(0);
    expect(r.out).toContain('· budget WAITS MF-08 · S-desc ok (examined 0 in scope: converted 0, pending 0, parked 0, report 0) · S-screen WAITS MF-37 · S-sbind WAITS MF-37 · S-page WAITS MF-37\n');
  });

  it('the real goldens cover each lifecycle state and an at_least tree (guards against a vacuous status arm)', () => {
    const states: string[] = rj(path.join(REPO, GOLD, 'states.json')).states;
    for (const s of ['loading', 'miss', 'error', 'at_least']) expect(states).toContain(s);
  });
});

describe('S-gen: the committed generators\' --check', () => {
  it('a failing report-schema --check is relayed line by line; the warning line is not taken for the finding', () => {
    const root = mkRoot();
    stub(root, RS_GEN, "console.error('warning: slow'); console.error('RS-1 FAIL x'); process.exit(1);\n");
    const r = run(root);
    expect(r.code).toBe(1);
    expect(r.lines).toEqual(['SV-GEN report-schema.mjs: exit 1', 'SV-GEN report-schema.mjs: warning: slow', 'SV-GEN report-schema.mjs: RS-1 FAIL x']);
  });
  it('a missing generator is a finding', () => {
    const root = mkRoot();
    fs.rmSync(path.join(root, SEED_GEN));
    const r = run(root);
    expect(r.code).toBe(1);
    expect(r.lines).toEqual(['SV-GEN seed-report-v2.mjs: missing']);
  });
  it('MF-35: a missing mobile theme generator is a finding, and a failing one is relayed', () => {
    const root = mkRoot();
    fs.rmSync(path.join(root, MT_GEN));
    expect(run(root).lines).toEqual(['SV-GEN emit-mobile-theme.mjs: missing']);
    stub(root, MT_GEN, "console.error('GEN-STALE mobile/global.css'); process.exit(1);\n");
    expect(run(root).lines).toEqual(['SV-GEN emit-mobile-theme.mjs: exit 1', 'SV-GEN emit-mobile-theme.mjs: GEN-STALE mobile/global.css']);
  });
  it('MF-35: a missing mobile surfaces generator is a finding', () => {
    const root = mkRoot();
    fs.rmSync(path.join(root, MS_GEN));
    expect(run(root).lines).toEqual(['SV-GEN emit-mobile-surfaces.mjs: missing']);
  });
  it('every generator exits 0: the GEN arm is clean', () => {
    expect(run(mkRoot()).code).toBe(0);
  });
});

describe('S-golden: existence and fingerprint', () => {
  it('a deleted target file', () => {
    const root = mkRoot();
    fs.rmSync(gold(root, 'at_least', 'pdf'));
    expect(run(root).lines).toEqual(['SV-GOLDEN at_least.pdf.json: missing']);
  });
  it('manifest targets are three', () => {
    const root = mkRoot();
    const p = path.join(root, GOLD, 'states.json');
    const m = rj(p); m.targets = ['mobile', 'web', 'admin']; wj(p, m);
    expect(run(root).lines).toEqual(['SV-GOLDEN states.json: targets are not mobile,web,admin,pdf']);
  });
  it('a stray file beside the goldens', () => {
    const root = mkRoot();
    fs.writeFileSync(path.join(root, GOLD, 'stray.json'), '{}\n');
    expect(run(root).lines).toEqual(['SV-GOLDEN stray.json: not in manifest']);
  });
  it('a state dropped from the manifest while its files remain: each file is not in manifest', () => {
    const root = mkRoot();
    const p = path.join(root, GOLD, 'states.json');
    const m = rj(p); m.states = m.states.filter((s: string) => s !== 'miss'); wj(p, m);
    expect(run(root).lines).toEqual(TARGETS.map((t) => `SV-GOLDEN miss.${t}.json: not in manifest`).sort());
  });
  it('a missing file and a bad target list together give two lines in the fixed order', () => {
    const root = mkRoot();
    fs.rmSync(gold(root, 'at_least', 'pdf'));
    const p = path.join(root, GOLD, 'states.json');
    const m = rj(p); m.targets = ['mobile', 'web', 'admin']; wj(p, m);
    expect(run(root).lines).toEqual(['SV-GOLDEN states.json: targets are not mobile,web,admin,pdf', 'SV-GOLDEN at_least.pdf.json: missing']);
  });
  it('a missing manifest is a finding, not a usage error', () => {
    const root = mkRoot();
    fs.rmSync(path.join(root, GOLD, 'states.json'));
    const r = run(root);
    expect(r.code).toBe(1);
    expect(r.lines).toContain('SV-GOLDEN states.json: missing or not JSON');
  });
  for (const f of FP) {
    it(`one byte changed in ${f}: every golden is stale on it`, () => {
      const root = mkRoot();
      fs.appendFileSync(path.join(root, SCHEMA, f), ' ');
      const r = run(root);
      expect(r.code).toBe(1);
      const stale = r.lines.filter((l) => l.endsWith(`fingerprint stale: ${f}`));
      expect(stale).toHaveLength(72); // MF-38: 16 states x 4; MF-62: 18 x 4
      expect(stale).toContain(`SV-GOLDEN at_least.web.json: fingerprint stale: ${f}`);
    });
  }
  it('a changed response_fixture value: fixture hash (and parity, which sees the same change)', () => {
    const root = mkRoot();
    edit(root, 'permitted', 'web', (g) => { g.response_fixture.synthetic = 'changed'; });
    expect(run(root).lines).toContain('SV-GOLDEN permitted.web.json: fingerprint stale: fixture hash');
  });
  it('a dropped fingerprint.files key', () => {
    const root = mkRoot();
    edit(root, 'permitted', 'web', (g) => { delete g.fingerprint.files[`${SCHEMA}/binding-sources.json`]; });
    expect(run(root).lines).toEqual(['SV-GOLDEN permitted.web.json: fingerprint files differ']);
  });
  it('a stale declaration and a dropped key together: two lines for that file', () => {
    const root = mkRoot();
    edit(root, 'permitted', 'web', (g) => { delete g.fingerprint.files[`${SCHEMA}/binding-sources.json`]; });
    fs.appendFileSync(path.join(root, SCHEMA, 'report-v2.decl.json'), ' ');
    const own = run(root).lines.filter((l) => l.startsWith('SV-GOLDEN permitted.web.json:'));
    expect(own).toEqual(['SV-GOLDEN permitted.web.json: fingerprint files differ', 'SV-GOLDEN permitted.web.json: fingerprint stale: report-v2.decl.json']);
  });
});

describe('S-parity: the four target files agree', () => {
  it('one node value changed in one target', () => {
    const root = mkRoot();
    edit(root, 'variant_flat', 'admin', (g) => { g.rendered_tree.nodes[0].value = 'changed'; });
    expect(run(root).lines).toContain('SV-PARITY variant_flat: rendered_tree differs: mobile vs admin');
  });
  it('a changed response_fixture in one target', () => {
    const root = mkRoot();
    edit(root, 'variant_flat', 'admin', (g) => { g.response_fixture.extra = 1; });
    expect(run(root).lines).toContain('SV-PARITY variant_flat: response_fixture differs: mobile vs admin');
  });
  it('the target field names the wrong target', () => {
    const root = mkRoot();
    edit(root, 'variant_flat', 'admin', (g) => { g.target = 'web'; });
    expect(run(root).lines).toEqual(['SV-PARITY variant_flat.admin.json: target field is web']);
  });
  it('the state field names the wrong state', () => {
    const root = mkRoot();
    edit(root, 'variant_flat', 'admin', (g) => { g.state = 'permitted'; });
    expect(run(root).lines).toEqual(['SV-PARITY variant_flat.admin.json: state field is permitted']);
  });
});

// All four targets are changed alike, so only the check under test fires.
const planted = (state: string, fn: (g: Json) => void): string[] => {
  const root = mkRoot();
  for (const t of TARGETS) edit(root, state, t, fn);
  return run(root).lines;
};
const statusNode = (g: Json): Json => g.rendered_tree.nodes.find((n: Json) => n.field === 'status_text');

describe('binding: each node binds to a declared field and the closed source set', () => {
  it('a node source not in binding-sources.json', () => {
    const lines = planted('permitted', (g) => { g.rendered_tree.nodes[0].source = 'made_up_kind'; });
    const f = rj(path.join(REPO, GOLD, 'permitted.web.json')).rendered_tree.nodes[0].field;
    expect(lines).toContain(`SV-BIND permitted.web.json: node ${f}: source kind not in binding-sources.json: made_up_kind`);
    expect(lines).toContain(`SV-BIND permitted.web.json: node ${f}: source made_up_kind is not the declared content`);
  });
  it('a node field not in the declaration', () => {
    const lines = planted('permitted', (g) => { g.rendered_tree.nodes[0].field = 'made_up_field'; });
    expect(lines).toContain('SV-BIND permitted.web.json: node made_up_field: field not in declaration');
  });
  it('a node source unequal to the declaration\'s kind', () => {
    const lines = planted('permitted', (g) => { g.rendered_tree.nodes[0].source = 'catalogue'; });
    expect(lines.filter((l) => l.startsWith('SV-BIND permitted.web.json:') && l.includes('is not the declared'))).toHaveLength(1);
  });
  it('a wrong base label', () => {
    const lines = planted('permitted', (g) => { g.rendered_tree.nodes[0].label = 'Wrong'; });
    expect(lines.filter((l) => l.startsWith('SV-BIND permitted.web.json:') && l.endsWith('label is not the declared label'))).toHaveLength(1);
  });
  it('an at_least label without the suffix', () => {
    const lines = planted('at_least', (g) => { const n = g.rendered_tree.nodes.find((x: Json) => x.status === 'at_least'); n.label = n.label.replace(', at least', ''); });
    expect(lines.filter((l) => l.startsWith('SV-BIND at_least.web.json:') && l.endsWith('label is not the declared label'))).toHaveLength(1);
  });
  it('a status_text value that is not the content text', () => {
    const lines = planted('not_permitted', (g) => { statusNode(g).value = 'made up words'; });
    expect(lines).toContain('SV-BIND not_permitted.web.json: node status_text: status_text value is not the content text');
  });
});

describe('closed-status: the node contract and the honest extras', () => {
  it('a status outside the closed list fails the schema', () => {
    const lines = planted('permitted', (g) => { g.rendered_tree.nodes[0].status = 'maybe'; });
    expect(lines.some((l) => l.startsWith('SV-STATUS permitted.web.json: /nodes/0/status '))).toBe(true);
  });
  it('an extra node key fails the schema', () => {
    const lines = planted('permitted', (g) => { g.rendered_tree.nodes[0].extra = 1; });
    expect(lines.some((l) => l.startsWith('SV-STATUS permitted.web.json: /nodes/0 '))).toBe(true);
  });
  it('none outside a lifecycle tree', () => {
    const lines = planted('permitted', (g) => { g.rendered_tree.nodes[0].status = 'none'; });
    expect(lines).toContain('SV-STATUS permitted.web.json: node 0: none outside a lifecycle tree');
  });
  it('a lifecycle tree with two nodes', () => {
    const lines = planted('error', (g) => { g.rendered_tree.nodes.push(g.rendered_tree.nodes[0]); });
    expect(lines).toContain('SV-STATUS error.web.json: a lifecycle tree carries exactly one message node');
  });
  it('a not_evaluated reason with no content text', () => {
    const lines = planted('not_evaluated', (g) => { statusNode(g).status = 'not_evaluated:made_up'; });
    expect(lines).toContain('SV-STATUS not_evaluated.web.json: node 0: not_evaluated reason has no content text: not_evaluated:made_up');
  });
  it('a disclosure code not in disclosure_texts', () => {
    const lines = planted('permitted', (g) => { g.rendered_tree.nodes[0].disclosures = ['made_up_code']; });
    expect(lines).toContain('SV-STATUS permitted.web.json: node 0: disclosure code not in disclosure_texts: made_up_code');
  });
  it('the lifecycle key missing on a lifecycle state', () => {
    const lines = planted('miss', (g) => { delete g.rendered_tree.lifecycle; });
    expect(lines).toContain('SV-STATUS miss.web.json: lifecycle key missing');
  });
});

describe('done-condition: a planted bad descriptor exits 1', () => {
  const bad = (root: string): string => {
    const field = rj(gold(root, 'permitted', 'web')).rendered_tree.nodes[0].field;
    const p = path.join(root, SCHEMA, 'report-v2.decl.json');
    const d = rj(p);
    for (const s of d.sections) for (const f of s.fields) if (f.name === field) f.source = 'made_up:x';
    wj(p, d);
    return field;
  };
  it('case A: fingerprints left stale: the stale line and the bind line', () => {
    const root = mkRoot();
    const field = bad(root);
    const r = run(root);
    expect(r.code).toBe(1);
    expect(r.lines).toContain('SV-GOLDEN permitted.web.json: fingerprint stale: report-v2.decl.json');
    expect(r.lines).toContain(`SV-BIND permitted.web.json: node ${field}: declared source kind not in binding-sources.json: made_up`);
  });
  it('case B: goldens re-stamped so the hash is clean: the descriptor itself is judged, SV-BIND lines alone', () => {
    const root = mkRoot();
    const field = bad(root);
    restamp(root);
    const r = run(root);
    expect(r.code).toBe(1);
    expect(r.lines.every((l) => l.startsWith('SV-BIND '))).toBe(true);
    expect(r.lines).toContain(`SV-BIND permitted.web.json: node ${field}: declared source kind not in binding-sources.json: made_up`);
  });
  it('the same tree unedited exits 0', () => {
    expect(run(mkRoot()).code).toBe(0);
  });
});

describe('malformed input is a finding, never a crash', () => {
  it('an empty state list is a finding, not a pass', () => {
    const root = mkRoot();
    const p = path.join(root, GOLD, 'states.json');
    const m = rj(p); m.states = []; wj(p, m);
    const r = run(root);
    expect(r.code).toBe(1);
    expect(r.lines).toContain('SV-GOLDEN states.json: states is not a non-empty list');
  });
  it('a golden that is JSON null gives SV lines and exit 1, no stack trace', () => {
    const root = mkRoot();
    fs.writeFileSync(gold(root, 'permitted', 'web'), 'null\n');
    const r = run(root);
    expect(r.code).toBe(1);
    expect(r.lines.every((l) => l.startsWith('SV-'))).toBe(true);
    expect(r.err).not.toContain('at ');
  });
  it('a declaration whose sections are not a list gives an SV-BIND line and exit 1', () => {
    const root = mkRoot();
    const p = path.join(root, SCHEMA, 'report-v2.decl.json');
    const d = rj(p); d.sections = null; wj(p, d);
    restamp(root);
    const r = run(root);
    expect(r.code).toBe(1);
    expect(r.lines.some((l) => l.startsWith('SV-BIND arm: input of the wrong shape'))).toBe(true);
  });
  it('an unreadable golden is reported once, by the GOLDEN arm', () => {
    const root = mkRoot();
    fs.writeFileSync(gold(root, 'permitted', 'web'), '{ not json');
    const r = run(root);
    expect(r.lines.filter((l) => l.includes('permitted.web.json'))).toEqual(['SV-GOLDEN permitted.web.json: unreadable or not JSON']);
  });
});

describe('usage, output and read-only', () => {
  it('any flag but --check exits 2', () => {
    const root = mkRoot();
    for (const a of [['--nope'], ['--surface=report'], ['--write'], ['--check', '--check']]) {
      const r = run(root, a);
      expect(r.code, a.join(' ')).toBe(2);
      expect(r.err).toBe('usage: node scripts/surfaces/surface-validate.mjs [--check]\n');
    }
  });
  it('no flag is the same run as --check', () => {
    const root = mkRoot();
    expect(run(root, [])).toEqual(run(root, ['--check']));
  });
  it('the real tree twice from two cwd: byte-identical output, and no input file changes', () => {
    const files = fs.readdirSync(path.join(REPO, SCHEMA)).filter((n) => n.endsWith('.json')).map((n) => path.join(REPO, SCHEMA, n))
      .concat(fs.readdirSync(path.join(REPO, GOLD)).map((n) => path.join(REPO, GOLD, n)));
    const before = files.map(sha16);
    const a = spawnSync(process.execPath, [path.join(REPO, GATE), '--check'], { cwd: REPO, encoding: 'utf8' });
    const b = spawnSync(process.execPath, [path.join(REPO, GATE), '--check'], { cwd: os.tmpdir(), encoding: 'utf8' });
    expect([a.status, a.stdout, a.stderr]).toEqual([b.status, b.stdout, b.stderr]);
    expect(files.map(sha16)).toEqual(before);
  });
  it('a two-defect tree twice (fresh copy each time): identical findings in a fixed order', () => {
    const one = (): string[] => {
      const root = mkRoot();
      fs.rmSync(gold(root, 'at_least', 'pdf'));
      edit(root, 'variant_flat', 'admin', (g) => { g.target = 'web'; });
      return run(root).lines;
    };
    const a = one();
    expect(a).toEqual(['SV-GOLDEN at_least.pdf.json: missing', 'SV-PARITY variant_flat.admin.json: target field is web']);
    expect(one()).toEqual(a);
  });
});
