// SPEC LINK: docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-31 (every MaxBLD page is descriptor + content + standard library components
//            configured by schema: the converted manifest, every string from content, every value through a binding kind, library imports only in binding
//            modules, generated and vendored files pass --check/manifest; the render-smoke clause is its own row, FE-33, owned by MF-37),
//            docs/specs/02-web-admin/126_maxbld_surface_standard.md 3.1 and 11b, docs/specs/02-web-admin/128_surface_standard_policy.md rules 1, 4, 19, 20 and 4
//            (the closed render vocabulary grows only by the 128 section 4 route; C-7 is its lock), R-13 (owns.components).
//
// MF-42 · McFrontend queue · lane G. The FE-31 lock (plan.min section 2). Cases:
//   C-1  the arms on the REAL tree (exact counts) and the queue-state check (queueProblems, real queue + in-memory plants; never in the gate, M-0);
//   C-2  the import boundary: a UI library or the vendor dir only in a binding module, provider, test or the vendor dir; a mount file imports only
//        framework packages, binding modules and project-internal paths (coordinator input 2026-11-09: the closed list governs third-party imports);
//   C-2b no display text in mount files and binding modules (JSX text, string children, string display attributes);
//   C-3  bindings.json integrity (modules, owners, promoted entries, roots, policy globs);  C-4 a converted surface owns no component;
//   C-5  the vendored manifest both directions;  C-6 the generated types and validator equal a fresh emit;  C-7 schema closedness and the cutover plants.
//   C-8m / C-9m (MF-35; the binding standard, Spec 126 §11b.2 dated note 2026-11-10 item (5)) the mobile closed table and the mobile 44 px case.
//   C-11m (MF-35) the generated mobile library theme: scripts/surfaces/emit-mobile-theme.mjs --check on the real tree, and its planted RED cases.
// Each check is a function here, run GREEN on the real tree and RED on a planted temp tree or in-memory input. Counts are printed so a vacuous pass
// (0 modules, 0 vendored files) reads as a stated WAITS. No DB, no network.
// task-484 Option 8 name (dated 2026-12-01; RR-0674, RR-0676): run with the "Houseplex (6 Units)" title and Tracked Lots name and the goldens it moved; no pin moves.
import { afterAll, describe, expect, it } from 'vitest';
import { spawnSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import ts from 'typescript';
import { descArm, loadContext, queueProblems, sbindArm, screenArm, shapeProblems } from '../../../scripts/surfaces/screen-checks.mjs';
import * as EMIT from '../../../scripts/surfaces/emit-mobile-surfaces.mjs';
import { isFrontend } from '../../../scripts/analysis/mcbylaws/paths.mjs';
import { validateDescriptor, unresearchedCount } from '../../lib/surfaces/generated/validate-descriptor.mjs';
import { ARCHETYPES, buildFixture, convert, editDescriptor, rj } from './screen-fixture';

type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- untyped JSON documents
const REPO = process.cwd();
const SCHEMA = 'scripts/surfaces/_schema';
const B: Json = rj(path.join(REPO, SCHEMA, 'bindings.json'));
const POLICY: Json = rj(path.join(REPO, 'mcbylaws/protected-paths.json'));
// task-384 STD.REPORT-OWN part two (dated 2026-11-20): the three web report renderer files are listed web REPORT modules, so C-2b and C-8 judge them. The renderer is hand-built by
// design (Spec 126 section 11b.1: REPORT keeps the landed renderer), so its STRUCTURAL findings are pinned here per file and per kind: exact counts in both directions (a new
// finding turns it red; a fixed one turns it red until the pin is lowered), shrink-only. Display text has no pin: it must be 0. C-9 judges golden nodes, not files, and does not reach them.
// Dated 2026-12-01 (task-484 round 1 fix, out-code-review-p8#2): a re-measure a plan names (task-484 fold 6) may raise a pin when the card itself adds
// hand-built elements, with a dated comment per move giving the prior pin; otherwise shrink-only stands.
export const REPORT_RENDERER_PIN: Readonly<Record<string, { 'C-2b': number; 'C-8': number }>> = {
  // task-484 commit 4 (dated 2026-12-01; MF-106, plan fold 6 "re-measure ... the ReportPage.tsx counts"): re-measured on the tree after commit 3 (265e79167, the
  // eight option frames, the joined address and lot rows; its related run did not reach this pin): C-2b 92 -> 91, C-8 171 -> 175; prior pin { C-2b 92, C-8 171 }.
  // task-484 commit 5 (dated 2026-12-01; MF-106, plan fold 6 "re-measure ... the ReportPage.tsx counts" and fold 10, the web heart from an optional host prop:
  // one form, its hidden favourite input, the 44 px button, the svg and its path): re-measured in the commit 5 pre-commit run: C-2b 91 -> 94, C-8 175 -> 181;
  // prior pin { C-2b 91, C-8 175 }.
  // task-497 (dated 2026-12-03; MF-113, plan fold F13 "re-measure"; RR-0703 item 4, the two faces reuse the existing row form): the Face block
  // (a div, its label and its rows) adds hand-built elements; re-measured on the changed tree: C-2b 94 -> 97, C-8 181 -> 186; prior pin { C-2b 94, C-8 181 }.
  // task-518 (dated 2026-12-07; MF-121, plan section 3 "surface-conformance: re-pinned"; RR-0867 item 1): the lot row's source line (F2.1 City lot record,
  // one T under the row value) adds one hand-built element; re-measured in station run 2 on 8b742cf53: C-8 186 -> 187, C-2b unchanged; prior pin { C-2b 97, C-8 186 }.
  // task-522 (dated 2026-12-07; MF-127 commit 1, the Front yard (estimated) sub part under the row value, joined by brief): the row value cell of a row with a sub
  // part is one dd holding the value and its sub parts; re-measured in the station run on 3284f5054: C-2b 97 -> 98, C-8 187 -> 190; prior pin { C-2b 97, C-8 187 }.
  // task-522 (MF-127 commit 2, dated 2026-12-07): the size sheet notes are an ol of li parts (Notes) in place of one p: re-measured in the station run on
  // 6b179a7ab: C-8 190 -> 192, C-2b unchanged; prior pin { C-2b 98, C-8 190 }.
  // task-519 (dated 2026-12-08; MF-122, the neighbours project strip from existing pieces, RR-0667 ASK 2): the Swipe and Scroll words with a chevron svg (a span, the svg
  // and its path; aria-hidden and the stroke attributes) and the strip (its sr-only name, the scroll row, one article per card with its address, decision, date,
  // description, line and area parts) add hand-built elements; re-measured after station run 2 on e455fc411: C-2b 98 -> 103, C-8 192 -> 214; prior pin { C-2b 98, C-8 192 }.
  // task-521 (dated 2026-12-08; MF-126, plan section 3 "re-measured, with a dated comment"; the card adds hand-built elements): the This lot box (the aside, its
  // list and This lot section, the rows, the All lot details link and its chevron svg), the one SummaryItem markup and the inner report column; re-measured in
  // the C1 pre-commit related run: C-2b 103 -> 112, C-8 214 -> 234; prior pin { C-2b 103, C-8 214 }.
  // task-485 (dated 2026-12-10; MF-130, plan section 4 "REPORT_RENDERER_PIN re-measured per file, with a dated comment"; RR-0989, the card adds hand-built
  // elements): ReportPage.tsx draws the title row above the picture (its row, the badge, the title column), the B5 picture box and the glance and box tiles
  // (a tile and a text column per item), and drops the shade and the over-picture title block; ReportPageToggles.tsx gains PictureImg (a figure, its img
  // and figcaption). Re-measured in the web drawing pre-commit related run: ReportPage C-2b 112 -> 111, C-8 234 -> 239; ReportPageToggles C-2b 0 -> 1,
  // C-8 1 -> 4; ReportView unchanged; prior pins { ReportPage C-2b 112, C-8 234 }, { ReportPageToggles C-2b 0, C-8 1 }.
  // task-520 (dated 2026-12-11; MF-125 C2, the By-laws that apply list from existing pieces, fe.46): ReportPage.tsx draws the list (its block, the heading, the
  // chip row of native buttons with their label and count, one group per category with its heading row and a list of rows, each row its label and clause
  // spans and its value). Re-measured from station run 3 on a05379050: C-2b 111 -> 113, C-8 239 -> 256; ReportPageToggles and ReportView unchanged; prior pin
  // { ReportPage C-2b 111, C-8 239 }.
  // task-525 (dated 2026-12-11; MF-135 C4, plan section 7 (14) "re-measured after the renderer commits ... with a dated comment"; RR-1011 item 2, RR-1012 item 2,
  // the card adds hand-built elements): ReportPage.tsx draws the concept gallery (its box, the track, slide 1, See concepts, See blueprint links, the inset,
  // Previous and Next with their chevron svg and path, the counter) and the blueprint sheets; ReportPageToggles.tsx gains GallerySlide and BlueprintImg (a
  // figure, its img and figcaption each). Re-measured from the station run on 374ffb51e: ReportPage C-2b 113 -> 126, C-8 256 -> 277; ReportPageToggles C-2b
  // 1 -> 7, C-8 4 -> 10; ReportView unchanged; prior pins { ReportPage C-2b 113, C-8 256 }, { ReportPageToggles C-2b 1, C-8 4 }.
  // task-525 (dated 2026-12-11; MF-135, plan section 7 (14) again; the C4 ruling of grounder Sonnet-C4-G525): ReportPage.tsx gains the See chips' chevron (an svg
  // and its path, one GalChev drawn in both chips) and the See blueprint link's sheet condition; ReportPageToggles.tsx's blueprint caption gains aria-hidden.
  // C5 part 1 (05c9ddf14) changed classes only. Re-measured from the station run on af48c0236: ReportPage C-2b 126 -> 129, C-8 277 -> 281; ReportPageToggles
  // C-2b 7 -> 8, C-8 unchanged; ReportView unchanged; prior pins { ReportPage C-2b 126, C-8 277 }, { ReportPageToggles C-2b 7, C-8 10 }.
  // task-525 C5 part 3 (dated 2026-12-11; MF-135, grounder Sonnet-C5-G525 ruling 3 and Sonnet-Cover-G525 ruling A): ReportPage.tsx draws the cover card (one
  // wrapper div around the title, address and summary sections). C-8 281 -> 282 by count of the one added element (to be confirmed by the station run);
  // C-2b unchanged; prior pin { ReportPage C-2b 129, C-8 281 }.
  // task-525 C7 (dated 2026-12-11; MF-135, plan section 7 (14) and C7 (b)): the side face draws the From the side picture (its box div and the one PictureImg per
  // frame). Re-measured from the station run on 0a89ba5ef: ReportPage C-8 282 -> 284, C-2b unchanged; prior pin { ReportPage C-2b 129, C-8 282 }.
  // task-525 C7 label commit (dated 2026-12-11; MF-135, plan section 7 (14); grounder Sonnet-PhoneLabel-G525 web parity): the side face draws the labels (an aria-hidden svg
  // with a line per leader, a positioned span per label with its pill and the word and value parts). Re-measured from the station run on 96476e9fc: ReportPage C-2b
  // 129 -> 131, C-8 284 -> 294; prior pin { ReportPage C-2b 129, C-8 284 }.
  // task-132 (dated 2026-12-19; MF-119 C3, plan section 4 "REPORT_RENDERER_PIN re-measured at C2 and again at C3, each with a dated comment"; RR-1018, the amber
  // Report word): the title h1 holds the lead and the accent parts (an h1 around two part spans); the footer adds two parts through the shared footer tree.
  // C2 left the counts unchanged (the Tile panel prop and the unit opener reuse the existing elements). Re-measured in the C3 pre-commit pin route:
  // ReportPage C-2b 131 -> 130, C-8 294 -> 296; prior pin { ReportPage C-2b 131, C-8 294 }.
  // task-553 (dated 2026-12-20; MF-140, plan 4.5; RR-1192 item 3, RR-1195): the How? body draws the Building bigger sheet (the title h4, the steps list with
  // per step its li, circle span, svg, path and dot span, the note p and the body div). Re-measured in the C2 pre-commit pin route: ReportPage C-2b 130 -> 133,
  // C-8 296 -> 307; prior pin { ReportPage C-2b 130, C-8 296 }.
  // task-138 (dated 2026-12-20; MF-141, plan section 5 row 50; RR-1222 item 2, RR-1225): SeeWords draws the See details words and, on a renovation tile, the
  // sr-only suffix span (+1 element), and the bigger block is drawn only when the option carries its question (+1 conditional). Re-measured in the C2 pre-commit
  // pin route: ReportPage C-8 307 -> 309, C-2b unchanged; prior pin { ReportPage C-2b 133, C-8 307 }.
  'src/components/report/ReportPage.tsx': { 'C-2b': 133, 'C-8': 309 },
  'src/components/report/ReportView.tsx': { 'C-2b': 13, 'C-8': 41 },
  'src/components/report/ReportPageToggles.tsx': { 'C-2b': 8, 'C-8': 10 },
};
const roots: string[] = [];
afterAll(() => { for (const r of roots) fs.rmSync(r, { recursive: true, force: true }); });
const tmp = (): string => { const r = fs.mkdtempSync(path.join(os.tmpdir(), 'mf42-c-')); roots.push(r); return r; };
const put = (root: string, rel: string, text: string): void => { fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true }); fs.writeFileSync(path.join(root, rel), text); };
const sha256 = (p: string): string => crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');

// ---- C-2 / C-2b: the import boundary and display text ---------------------------------------------------------------------------------------------
const SKIP = new Set(['node_modules', '.expo', 'ios', 'android', '.next']);
const CODE = /\.(ts|tsx|js|jsx|mjs|cjs|mts|cts)$/;
// The path aliases the walk resolves, per owning root; asserted equal to each tsconfig's compilerOptions.paths below.
const ALIASES: Record<string, Record<string, string>> = { '': { '@/': 'src/' }, 'mobile/': { '@/': 'mobile/src/', '@app/': 'mobile/app/' } };
const walk = (root: string, rel: string, vendor: string): string[] => {
  const abs = path.join(root, rel);
  if (!fs.existsSync(abs)) return [];
  return fs.readdirSync(abs, { withFileTypes: true }).flatMap((e) => {
    const r = path.posix.join(rel, e.name);
    if (e.isDirectory()) return SKIP.has(e.name) || r === vendor ? [] : walk(root, r, vendor);
    return e.isFile() && (CODE.test(e.name) || e.name.endsWith('.css')) ? [r] : [];
  });
};
interface Site { spec: string | null; line: number; kind: string }
/** Every import site of one file: import (incl. type), export from, import(), require(), vi.mock/jest.mock, CSS @import. null = non-literal. */
export const sitesOf = (text: string, file: string): Site[] => {
  if (file.endsWith('.css')) return [...text.matchAll(/@import\s+(?:url\()?\s*['"]([^'"]+)['"]/g)].map((m) => ({ spec: m[1] as string, line: text.slice(0, m.index).split('\n').length, kind: 'css @import' }));
  const sf = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, /x$/.test(file) ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  const out: Site[] = [];
  const lit = (n: ts.Node | undefined): string | null => (n && ts.isStringLiteralLike(n) ? n.text : null);
  const at = (n: ts.Node): number => sf.getLineAndCharacterOfPosition(n.getStart(sf)).line + 1;
  const visit = (n: ts.Node): void => {
    if (ts.isImportDeclaration(n)) out.push({ spec: lit(n.moduleSpecifier), line: at(n), kind: 'import' });
    else if (ts.isImportEqualsDeclaration(n) && ts.isExternalModuleReference(n.moduleReference)) out.push({ spec: lit(n.moduleReference.expression), line: at(n), kind: 'import =' });
    else if (ts.isExportDeclaration(n) && n.moduleSpecifier) out.push({ spec: lit(n.moduleSpecifier), line: at(n), kind: 'export from' });
    else if (ts.isCallExpression(n)) {
      const e = n.expression;
      const name = e.kind === ts.SyntaxKind.ImportKeyword ? 'import()' : ts.isIdentifier(e) && e.text === 'require' ? 'require'
        : ts.isPropertyAccessExpression(e) && ts.isIdentifier(e.expression) && ['vi', 'jest'].includes(e.expression.text) && e.name.text === 'mock' ? 'mock' : null;
      if (name) out.push({ spec: lit(n.arguments[0]), line: at(n), kind: name });
    }
    ts.forEachChild(n, visit);
  };
  visit(sf);
  return out;
};
const libOf = (spec: string, libs: string[]): string | undefined => libs.find((l) => (l.endsWith('/*') ? spec.startsWith(l.slice(0, -1)) : spec === l || spec.startsWith(`${l}/`)));
const resolveSpec = (file: string, spec: string): string | null => {
  if (spec.startsWith('.')) return path.posix.normalize(path.posix.join(path.posix.dirname(file), spec));
  const owner = file.startsWith('mobile/') ? 'mobile/' : '';
  for (const [a, to] of Object.entries(ALIASES[owner] as Record<string, string>)) if (spec.startsWith(a)) return to + spec.slice(a.length);
  return null;
};
const globHit = (globs: string[], p: string): boolean => globs.some((g) => (g.endsWith('/**') ? p.startsWith(g.slice(0, -2)) : p === g));
// A component file outside the binding homes (R-13 roots minus the surfaces dirs) is hand-built: a mount file may not import it, by any path form.
const HAND_BUILT = (p: string): boolean => ['src/components/', 'mobile/src/components/'].some((r) => p.startsWith(r)) && !['src/components/surfaces/', 'mobile/src/components/surfaces/'].some((r) => p.startsWith(r));
const stem = (p: string): string => p.replace(/\.(tsx?|jsx?|mjs|cjs)$/, '').replace(/\/index$/, '');

/** C-2: library and vendor imports outside the allowed files, non-literal specifiers outside tests, and mount-file imports outside the closed list. */
export const boundaryProblems = (root: string, b: Json): { lines: string[]; files: number; sites: number; allowed: number } => {
  const libs: string[] = [...b.libraries.web, ...b.libraries.mobile];
  const allowedFiles = new Set<string>([...b.modules.map((m: Json) => m.path), ...b.providers]);
  const modules = new Set<string>(b.modules.map((m: Json) => stem(m.path)));
  const mounts = new Set<string>(b.mounts.map((m: Json) => m.path));
  const needle = new RegExp(['vendor/rnr', 'require(', 'import(', '.mock(', ...libs.map((l) => l.replace(/\/\*$/, '/'))].map((x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'));
  const lines: string[] = [];
  let files = 0; let sites = 0; let allowed = 0;
  for (const file of [...walk(root, 'src', b.vendor_dir), ...walk(root, 'mobile', b.vendor_dir)]) {
    files += 1;
    const text = fs.readFileSync(path.join(root, file), 'utf8');
    const isMount = mounts.has(file);
    if (!isMount && !needle.test(text)) continue;
    const exempt = allowedFiles.has(file) || globHit(b.test_globs, file);
    for (const s of sitesOf(text, file)) {
      sites += 1;
      if (s.spec === null) { if (!globHit(b.test_globs, file)) lines.push(`C-2 ${file}:${s.line}: non-literal ${s.kind} specifier`); continue; }
      const resolved = resolveSpec(file, s.spec);
      const lib = libOf(s.spec, libs);
      const vendor = resolved !== null && (resolved === b.vendor_dir || resolved.startsWith(`${b.vendor_dir}/`));
      if ((lib || vendor) && !exempt) { lines.push(`C-2 ${file}:${s.line}: ${vendor ? 'vendor path' : 'library'} ${s.spec} (${s.kind}) outside a binding module`); continue; }
      if (isMount && resolved !== null && HAND_BUILT(resolved)) { lines.push(`C-2 ${file}:${s.line}: mount file imports hand-built component ${s.spec}`); continue; }
      if (isMount) {
        const ok = s.spec.startsWith('.') || b.mount_internal.some((p: string) => s.spec?.startsWith(p)) || libOf(s.spec, b.framework) !== undefined
          || (resolved !== null && modules.has(stem(resolved)));
        if (!ok) { lines.push(`C-2 ${file}:${s.line}: mount file imports ${s.spec}`); continue; }
      }
      if (lib || vendor) allowed += 1;
    }
  }
  return { lines, files, sites, allowed };
};

/** C-2b: display text written in a mount file or binding module (JSX text, a string child, a string display attribute). */
export const textProblems = (text: string, file: string, nonDisplay: string[]): string[] => {
  const sf = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const out: string[] = [];
  const at = (n: ts.Node): number => sf.getLineAndCharacterOfPosition(n.getStart(sf)).line + 1;
  const visit = (n: ts.Node): void => {
    if (ts.isJsxText(n) && n.text.trim() !== '') out.push(`C-2b ${file}:${at(n)}: JSX text "${n.text.trim()}"`);
    else if (ts.isJsxExpression(n) && n.expression && ts.isStringLiteralLike(n.expression) && !ts.isJsxAttribute(n.parent)) out.push(`C-2b ${file}:${at(n)}: string child "${n.expression.text}"`);
    else if (ts.isJsxAttribute(n) && n.initializer && !nonDisplay.includes(n.name.getText(sf))) {
      const v = ts.isStringLiteral(n.initializer) ? n.initializer : ts.isJsxExpression(n.initializer) && n.initializer.expression && ts.isStringLiteralLike(n.initializer.expression) ? n.initializer.expression : null;
      if (v) out.push(`C-2b ${file}:${at(n)}: display attribute ${n.name.getText(sf)}="${v.text}"`);
    }
    ts.forEachChild(n, visit);
  };
  visit(sf);
  return out;
};

/** Every emitted descriptor by id (the real tree). */
const DESCRIPTORS: Map<string, Json> = (() => {
  const out = new Map<string, Json>();
  const walkD = (d: string): void => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walkD(p); else if (e.name.endsWith('.descriptor.json')) { const j = rj(p); out.set(j.identity.id, j); } } };
  walkD(path.join(REPO, 'scripts/surfaces'));
  return out;
})();
const realDescriptor = (id: string): Json | undefined => DESCRIPTORS.get(id);
const B_CONVERTED: Json[] = rj(path.join(REPO, SCHEMA, 'converted-surfaces.json')).converted.map((id: string) => DESCRIPTORS.get(id));

// ---- C-3 / C-4 / C-5 -------------------------------------------------------------------------------------------------------------------------------
const rootsLiteral = (text: string): string | null => /const COMPONENT_ROOTS = (\[[^\]]*\]);/.exec(text)?.[1] ?? null;
interface C3In { b: Json; exists: (p: string) => boolean; descriptor: (id: string) => Json | undefined; policy: Json; rootsTexts: string[]; converted: Json[] }
/** C-3: bindings.json data integrity. */
export const bindingsProblems = ({ b, exists, descriptor, policy, rootsTexts, converted }: C3In): string[] => {
  const out: string[] = [];
  const lits = rootsTexts.map(rootsLiteral);
  if (lits.some((l) => l === null) || new Set(lits).size !== 1) out.push(`C-3 COMPONENT_ROOTS copies differ: ${lits.join(' vs ')}`);
  const compRoots: string[] = lits[0] ? JSON.parse((lits[0] as string).replace(/'/g, '"')) : [];
  for (const r of b.module_roots) if (!compRoots.some((c) => r.startsWith(`${c}/`))) out.push(`C-3 module root ${r} is not under COMPONENT_ROOTS`);
  for (const r of [...b.module_roots, `${b.vendor_dir}/`]) if (!isFrontend(policy, `${r}x.tsx`)) out.push(`C-3 ${r} is not a frontend glob in mcbylaws/protected-paths.json`);
  for (const m of b.modules) {
    if (/[*?[\]{}]/.test(m.path)) { out.push(`C-3 module ${m.path}: a glob, not one file`); continue; }
    if (!m.path.endsWith('.tsx') || m.path.endsWith('.test.tsx')) out.push(`C-3 module ${m.path}: not a .tsx component file`);
    if (!b.module_roots.some((r: string) => m.path.startsWith(r))) out.push(`C-3 module ${m.path}: not under a module root`);
    if (!exists(m.path)) out.push(`C-3 module ${m.path}: missing`);
    if (!b.promoted_entries.includes(m.owner)) out.push(`C-3 module ${m.path}: owner ${m.owner} is not a promoted entry`);
    else if (!(descriptor(m.owner)?.identity?.owns?.components ?? []).includes(m.path)) out.push(`C-3 module ${m.path}: owner ${m.owner} does not own it`);
  }
  for (const id of b.promoted_entries) {
    const d = descriptor(id);
    if (!d) { out.push(`C-3 promoted entry ${id}: no census descriptor`); continue; }
    if (d.programme?.scope !== 'platform_shared') out.push(`C-3 promoted entry ${id}: scope ${d.programme?.scope}, not platform_shared`);
    for (const e of validateDescriptor(d).errors) out.push(`C-3 promoted entry ${id}: ${e}`);
  }
  for (const m of b.mounts) {
    if (!converted.some((d) => d.identity.id === m.surface)) out.push(`C-3 mount ${m.path}: ${m.surface} is not converted`);
    if (!exists(m.path)) out.push(`C-3 mount ${m.path}: missing`);
  }
  for (const d of converted) for (const p of d.identity.platforms) {
    if (!b.modules.some((m: Json) => m.platform === p && m.archetypes.includes(d.identity.archetype))) out.push(`C-3 ${d.identity.id}: no ${p} binding module for ${d.identity.archetype}`);
  }
  return out;
};
/** MF-48 (dated 2026-11-11; operator "MF-35 a" amended by MF-48 D-2 a for the render half only): every module a promoted entry owns carries exactly
 * the entry's one archetype, except the ONE shared mobile renderer (RENDER_HALF), which lists every archetype it renders and must list its owner's. */
export const RENDER_HALF = 'mobile/src/components/surfaces/SurfaceRenderer.tsx';
export const archetypeProblems = (b: Json, archOf: (id: string) => string | undefined): string[] => {
  const out: string[] = [];
  for (const id of b.promoted_entries as string[]) {
    const owned = (b.modules as Json[]).filter((m) => m.owner === id);
    const want = archOf(id);
    const arch = [...new Set<string>(owned.filter((m) => m.path !== RENDER_HALF).flatMap((m) => m.archetypes))];
    if (JSON.stringify(arch) !== JSON.stringify([want])) out.push(`C-3 ${id}: owned modules carry ${JSON.stringify(arch)}, the entry is ${String(want)}`);
    for (const m of owned.filter((x) => x.path === RENDER_HALF)) if (!m.archetypes.includes(want)) out.push(`C-3 ${m.path}: the render half does not list its owner's archetype ${String(want)}`);
  }
  return out;
};
/** C-4: a converted surface renders through bindings only, so it owns no component (R-13). */
export const handProblems = (converted: Json[]): string[] => converted.flatMap((d) => (d.identity.owns?.components ?? []).map((c: string) => `C-4 ${d.identity.id}: owns ${c}`));
/** C-5: the vendored manifest exists, has its shape, and equals the vendor dir both directions with sha256. */
export const vendorProblems = (root: string, b: Json): { lines: string[]; files: number; waits: string | undefined } => {
  const mp = path.join(root, b.vendor_manifest);
  if (!fs.existsSync(mp)) return { lines: [`C-5 ${b.vendor_manifest}: missing`], files: 0, waits: undefined };
  const m = rj(mp);
  const shape = shapeProblems(root, 'vendor_manifest', m).map((p: string) => `C-5 ${path.basename(mp)}: ${p}`);
  if (shape.length > 0) return { lines: shape, files: 0, waits: undefined };
  const out: string[] = [];
  const listed = new Map<string, string>(m.files.map((f: Json) => [f.path, f.sha256]));
  const onDisk = walkAll(path.join(root, b.vendor_dir)).map((p) => path.posix.join(b.vendor_dir, p));
  for (const p of onDisk) if (!listed.has(p)) out.push(`C-5 ${p}: not in the manifest`);
  for (const [p, h] of listed) {
    if (!fs.existsSync(path.join(root, p))) out.push(`C-5 ${p}: listed but missing`);
    else if (sha256(path.join(root, p)) !== h) out.push(`C-5 ${p}: edited (sha256 differs)`);
  }
  return { lines: out, files: listed.size, waits: m.waits };
};
const walkAll = (dir: string, rel = ''): string[] => (fs.existsSync(dir) ? fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walkAll(path.join(dir, e.name), path.posix.join(rel, e.name)) : [path.posix.join(rel, e.name)])) : []);

// ---- the cases -------------------------------------------------------------------------------------------------------------------------------------

describe('C-1 the arms on the real tree, and the queue state', () => {
  it('SV-DESC is clean with the exact counts (27 in scope: 10 converted, 4 pending, 9 parked, 4 report); SCREEN and SBIND judge the MF-37, MF-35, MF-40, MF-53 and MF-19 surfaces', async () => {
    const ctx = await loadContext(REPO);
    const d = descArm(ctx);
    expect(d.findings).toEqual([]);
    // MF-35 (dated 2026-11-10): mobile_parcel_search is converted (converted 3 -> 4, pending 7 -> 6); its 10 mobile goldens and 23 content strings join.
    // MF-40 (dated 2026-11-10; operator "y recommendation: C, with the four trims. approved"): admin_placements converted from pending, admin_offers and
    // admin_advertiser_entry new (25 in scope, converted 4 -> 7, pending 6 -> 5); 17 web goldens and 75 content strings join (re-measured on the MF-35 tip).
    // MF-19 (dated 2026-11-11; operator D-1..D-8 "all as recommmended"): admin_lot_size_revert and report_lot_size_entry new and converted (+2 in scope,
    // +2 converted); 12 web goldens and 29 content strings join; red evidence docs/reports/red-evidence/MF-19/count-locks-red.txt.
    // MF-46 stage C (restacked onto 34520a43b, dated 2026-11-11): the first web STATIC surfaces web_help, web_terms, web_privacy, web_maxbld_error (+4 converted) and the binding binding_web_static join.
    // MF-76 (dated 2026-11-11; operator D-1 (a); plan v3 §12 folds 14, 15): web_landing converted from pending (converted 11 -> 12, pending 5 -> 4;
    // 29 in scope: the old Buildo page moved to its own scope-D descriptor); its 2 web goldens (59 -> 61) and 54 content strings (273 -> 327) join.
    // SEARCHFIX.4 (task-452; dated 2026-11-24; RR-0444 MD:2290, RR-0455 MD:2357-2358): + the wall S-096 mobile_parcel_wall (converted 17 -> 18, in scope 33 -> 34; 2 mobile goldens rate_limited and unauthorized, 100 -> 102; +7 strings in mobile_parcel_wall.content.json, 436 -> 443; the second screens row, S-page 1 -> 2 of 2); measured with surface-validate --check before and after.
    // task-313 McApp card 1 (dated 2026-11-26): + the Opening S-097 mobile_parcel_opening (converted 18 -> 19, in scope 34 -> 35).
    // task-271 McApp card 2 (dated 2026-11-26; PLAN-271-v2 section 4; RR-0525, RR-0526): the Account S-073 converted (19 -> 20, parked 9 -> 8; prior pin 'converted 19, ... parked 9').
    // task-269 McApp card 3 (dated 2026-11-28; PLAN-269-v6 M2-M5; RR-0535): Tracked Lots S-072 converted (20 -> 21, parked 8 -> 7; prior pin 'converted 20, ... parked 8').
    // task-466 McWeb card 7 (dated 2026-11-28; PLAN-466-v1 T9; RR-0541): + web_plans S-098, web_checkout_success S-099, web_checkout_cancel S-100 (converted 20 -> 23, in scope 35 -> 38); prior pin 'examined 35 in scope: converted 20'.
    // task-468 McWeb card 8 (dated 2026-11-28; PLAN-468-v1 T8; RR-0547): + web_account S-101 (converted 23 -> 24, in scope 38 -> 39); prior pin 'examined 38 in scope: converted 23'.
    // merge of wf2/board a99a48fa6 (cards 7 and 8) into card 3 (dated 2026-11-28; tasks 269, 466, 468; lane BL-MCAPP269): S-desc measured on the merged tree: S-desc ok (examined 39 in scope: converted 25, pending 3, parked 7, report 4) (card 3 converted 21/parked 7 at examined 35; the board converted 24/parked 8 at examined 39).
    // task-474 McWeb card 9 (dated 2026-11-29; PLAN-474-v1 D3, T10): + web_account_delete S-102 (the delete page and the page after Delete): converted 25 -> 26, in scope 39 -> 40; prior pin 'examined 39 in scope: converted 25'.
    // task-555 (dated 2026-12-21; MF-143, PLAN-555-v4 section 5 pin 1; RR-1226): + report_house_details_entry S-103, the web FORM of the house-details entry, converted with no mount (converted 26 -> 27, in scope 40 -> 41); prior pin 'examined 40 in scope: converted 26'.
    expect(d.note).toBe('S-desc ok (examined 41 in scope: converted 27, pending 3, parked 7, report 4)'); // MF-19 plan v3 (2026-11-15): + report_lot_size_entry_area; MF-53: the map page converted; SEMI-B (dated 2026-11-13): + the one-question page
    // MF-37 (dated 2026-11-09): converted was empty with waits MF-37 until this commit; the counts move with the three admin media surfaces.
    // MF-58 (dated 2026-11-10; ruling 2026-11-10 items 16 and 5): the search page legal line joins as one content key (154 -> 155 strings);
    // red evidence docs/reports/red-evidence/MF-58/legal-line-red.txt.
    // MF-44 (dated 2026-11-11; operator "01-a 0-2 b as long as they are complaint"): mobile_parcel_search gains its web target, so its 10 web goldens
    // join (44 -> 54); no content key is added (the web reads the same 23 strings).
    // MF-53 (dated 2026-11-11): + the map page (11 mobile goldens, 21 strings).
    // MF-46 stage C (restacked onto 34520a43b, dated 2026-11-11): the first web STATIC surfaces web_help, web_terms, web_privacy, web_maxbld_error (+4 converted) and the binding binding_web_static join.

    // MF-46 follow-up (dated 2026-11-12; Help & Support contact): + 5 web_help mailto labels and the search page's list.report (377 -> 383 strings).
    // MF-92 (SRCH.DAYLIGHT, task-322; dated 2026-11-19): 417 -> 414 strings (search.account.label, lot.facts removed; GAP.13 map.rail + map.badge -> map.heading); screen arm unchanged (98 goldens).
    // task-336 SRCH.LOTCARD (dated 2026-11-19; RR-0284 and RR-0289): 414 -> 418 strings: the four card-line keys lot.lead.house, lot.lead.house_faces, lot.lead.no_building, lot.lead.no_building_faces; screen arm unchanged (98 goldens).
    // MF-91 SRCH.FOOTER (task-332; dated 2026-11-19; operator RR-0270 "1. once  -approved" and RR-0273 "this is a shared component"): 418 -> 422 strings: +4 in scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_search.content.json (footer.copyright, footer.help, footer.privacy, footer.terms, lines 2-5); measured with surface-validate --check before (418) and after (422).
    // SRCH.A6 (task-320; dated 2026-11-19; operator RR-0307 "it appears we will need it so we should build it"): 424 -> 425 strings (+1: search.reports_left in mobile_parcel_search.content.json) and 98 -> 100 goldens (+2: the state hit, golden reports_left, mobile and web); measured with surface-validate --check before (424, 98) and after (425, 100).
    // SRCH.C12 (task-321; dated 2026-11-19; operator RR-0299 "C12 - is a fake email address until launch"): 422 -> 424 strings: +2 in scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_disambiguation_map.content.json (help.lot.prompt, help.address.link, lines 25-26); measured with surface-validate --check before (422) and after (424).
    // SRCH.LOTMAP-2 (task-362; dated 2026-11-19; design small-pages-v8 choose-lot.html:278 "Pick a lot on the map or in the list."): 425 -> 426 strings: +1 in scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_disambiguation_map.content.json (select.hint); goldens unchanged (100); measured with surface-validate --check before (425) and after (426).
    // SEARCHFIX.2 (task-450; dated 2026-11-24; RR-0444 MD:2290, B.7 doc-2:49): 426 -> 427 strings: +1 in scripts/surfaces/parcel_product/F06/surfaces/web_help.content.json (help.mailto.wrong_lot); goldens unchanged (100); measured with surface-validate --check before (426) and after (427).
    // SEARCHFIX.3 (task-451; dated 2026-11-24; H Q2/H Q4 GROUNDER-QUESTIONS.md:75, :77; doc-2 B.6 (doc-2:48); plan rulings 8.1 b and 8.3): 427 -> 436 strings: +8 nav strings (nav.home "MaxBLD" and nav.sign_in "Log in" in web_help, web_terms, web_privacy and web_maxbld_error .content.json, the plain-page header links) and +1 net in mobile_parcel_disambiguation_map.content.json (unlinked.report and unlinked.stop added, select.label retired); goldens unchanged (100); measured with surface-validate --check before (427) and after (436).
    // SEARCHFIX.4 (task-452; dated 2026-11-24; RR-0444 MD:2290, RR-0455 MD:2357-2358): + the wall S-096 mobile_parcel_wall (converted 17 -> 18, in scope 33 -> 34; 2 mobile goldens rate_limited and unauthorized, 100 -> 102; +7 strings in mobile_parcel_wall.content.json, 436 -> 443; the second screens row, S-page 1 -> 2 of 2); measured with surface-validate --check before and after.
    // SEARCHFIX.4 round 2 (task-452; dated 2026-11-24; RR-0468 MD:2426-2430, Spec 128 rule 12): + the wall's error state (1 mobile golden, 102 -> 103; +1 string wall.error, 443 -> 444); measured with surface-validate --check before and after.
    // McFixV2.1 (task-465; dated 2026-11-25; RR-0483 MD:2523, RR-0487 MD:2543, RR-0495 MD:2578-2579): + the search typing state partial (golden suggest, 2 goldens, 103 -> 105); search content -5 keys (list.rail, list.badge, list.select, list.select.label, search.prompt) +3 (list.hint, search.miss.hint, search.outside_toronto.title), 444 -> 442 strings.
    // task-313 McApp card 1 (dated 2026-11-26; PLAN-313-v1 M6, T9; RR-0499 "1a", RR-0503 3 A): + the Opening S-097 mobile_parcel_opening (converted 18 -> 19, in scope 34 -> 35; 3 mobile goldens loading, offline and error, 105 -> 108; +8 strings in mobile_parcel_opening.content.json, 442 -> 450; the third screens row, S-page 2 -> 3 of 3; S-golden owed unchanged, the new states are phone-only); measured with surface-validate --check after (the before numbers are task-465's above).
    // task-269 McApp card 3 (dated 2026-11-28; PLAN-269-v6 M2-M5; RR-0535): + S-072 mobile_tracked_lots (8 mobile goldens, 118 -> 126; +32 strings in mobile_tracked_lots.content.json, 479 -> 511); measured with surface-validate --check after (prior pin 20 surfaces, 118 goldens, 479 strings).
    // merge of wf2/board a99a48fa6 (cards 7 and 8) into card 3 (dated 2026-11-28; tasks 269, 466, 468; lane BL-MCAPP269): measured with surface-validate --check: S-screen ok (25 surfaces, 144 goldens), S-sbind ok (25 surfaces, 613 strings) (card 3 21/126/511; the board 24/136/581).
    // task-474 (dated 2026-11-29; McWeb card 9 Groups B and C): the static pages' new content keys (contents.*, footer.copyright, the landing's split sub line,
    // trial terms and offer line) move the string count 613 -> 632; no finding.
    // task-474 McWeb card 9 (dated 2026-11-29; PLAN-474-v1 D3, T10): + web_account_delete S-102 (the delete page and the page after Delete): 3 web goldens (144 -> 147), the new content file and the Account page's four new keys (632 -> 650 strings); measured with the arms on the tree; prior pin 25 surfaces, 144 goldens, 632 strings.
    // task-474 walk fix step 2b (dated 2026-11-30; RR-0581): + sample.bar, sample.status, sample.skip on the landing (the frame bar, src.html:432-433). Strings 650 -> 653; prior pin '650 strings'.
    // task-474 walk fix step 3A (RR-0599 item 4, RR-0601; dated 2026-11-30): three landing strings (how.3.new, how.3.bigger, how.3.nearby). Strings 653 -> 656; prior pin '653 strings'.
    // task-523 (the Account commit, dated 2026-12-08; RR-0914, RR-0918): the Account rows on phone and web, measured with surface-validate --check (674 -> 683 strings). Prior pin: 674 strings.
    // task-485 (MF-130, dated 2026-12-10; RR-0874, RR-0991): the admin media upload form gains the role, corner, storeys, framing, lot-size band and concept
    // id fields, the list gains the picture place, set, picture id and When deleted columns (683 -> 710 strings), measured with surface-validate --check. Prior pin: 683 strings.
    // task-138 (dated 2026-12-20; MF-141, plan section 5 rows 34 and 51): the five Tracked Lots option names tracked.option_name_o9 to o13 (F17), measured in the C2 pre-commit pin route (710 -> 715 strings). Prior pin: 710 strings.
    // task-555 (dated 2026-12-21; MF-143, PLAN-555-v4 section 5 pin 2; RR-1226): + report_house_details_entry, its six web goldens (148 -> 154) and its 19 content keys (715 -> 734 strings); prior pin '26 surfaces, 148 goldens' and '26 surfaces, 715 strings'.
    // task-556 (dated 2026-12-21; MF-144, route ruling Sonnet-Route-556-C2 amendment A1): report_house_details_entry gains the mobile platform, its six
    // mobile goldens (154 -> 160; strings unchanged, measured with surface-validate --check on the tree); prior pin '27 surfaces, 154 goldens'.
    // task-569 (dated 2026-12-22; MF-157, PLAN-569-v3 section 5 P6): + the eight admin option labels of the four ad positions (734 -> 742 strings, measured at C1).
    expect([screenArm(ctx), sbindArm(ctx)]).toEqual([{ findings: [], note: 'S-screen ok (27 surfaces, 160 goldens)' }, { findings: [], note: 'S-sbind ok (27 surfaces, 742 strings)' }]); // task-484 commit 4 (dated 2026-12-01; MF-106, plan fold 6, fold 8): + tracked.option_name_o4 (commit 3, 265e79167, whose related run did not reach this pin) and tracked.option_name_o5 to o8 and tracked.favourite (668 -> 674), each now used by the edge_rows golden; prior pin 668. // task-480 commit 6a (dated 2026-12-01; RR-0587 D2): + nav.account (667 -> 668), measured with surface-validate --check on the tree; prior pin 667. // task-480 commit 6 (dated 2026-12-01; item 5, RR-0575): + search.recent.title (666 -> 667), measured with surface-validate --check on the tree; prior pin 666. // task-480 commit 2 (dated 2026-12-01; RR-0516 item 1): the three Continue strings of the semi page off (669 -> 666), measured with surface-validate --check on the tree; prior pin 669. // task-474 merge of wf2/board e20b5974f (dated 2026-11-30): measured with surface-validate --check on the merged tree, 669 strings (667 -> 669; the board moved no web string, the two are the lane's sessions 17-19 content moves: the ruled trial tick off, the paid-plan rows, the Account rows; this pin was not in those commits' related runs); prior pin 667. // task-474 session 15 RR-0620 item 2 (dated 2026-11-30): the six Help mail link labels off (673 -> 667); prior pin 673. // task-474 session 15 (dated 2026-11-30; RR-0586 item 2 plans reachable signed out; RR-0594 only /subscribe goes public): + the web_plans static golden (147 -> 148) and its strings (656 -> 673, measured with the arm on the tree); prior pin 147 goldens, 656 strings. // task-468 B5 part 2 (dated 2026-11-28; D-93): + nav.account on the three plans pages, hit.account and plans.cancel (576 -> 581). // task-468 McWeb card 8 (dated 2026-11-28; PLAN-468-v1 T8; RR-0547): + the 7 web goldens and 24 content strings of web_account (prior 23 surfaces, 129 goldens, 552 strings). // task-466 B4 (dated 2026-11-28): + 6 landing price strings (546 -> 552); task-466 McWeb card 7 (dated 2026-11-28; PLAN-466-v1 T9; RR-0541): + 11 web goldens and 67 content strings of the three pages (prior 20 surfaces, 118 goldens, 479 strings). // SEMI-B (dated 2026-11-13): + the one-question page (8 goldens, 15 strings); MF-19: +2 FORM surfaces, +12 web goldens, +29 strings
  });
  it('every row the manifest names (waits and each pending row) is an open McFrontend queue heading', () => {
    const m = rj(path.join(REPO, SCHEMA, 'converted-surfaces.json'));
    expect(queueProblems(m, fs.readFileSync(path.join(REPO, m.queue), 'utf8'))).toEqual([]);
  });
  it('RED (in memory): a DONE waits row, an absent pending row, and a missing queue file', () => {
    const m = { queue: '.cursor/MCFRONTEND-QUEUE.md', waits: 'MF-37', pending_conversion: [{ id: 'admin_placements', row: 'MF-40' }, { id: 'web_landing', row: 'MF-46' }] };
    const q = '**MF-37 Admin media — DONE 2026-11-10 (MF-37@abc)** (E)\n**MF-46 Web front door — LATER** (E)\n';
    expect(queueProblems(m, q)).toEqual(['queue MF-37: heading is DONE (named by waits)', 'queue MF-40: no heading (named by admin_placements)']);
    expect(queueProblems(m, undefined)).toEqual(['queue .cursor/MCFRONTEND-QUEUE.md: missing']);
  });
});

describe('C-2 the import boundary (one tier: libraries only in binding modules, providers, tests and the vendor dir)', () => {
  it('the real tree: no finding; the pinned D-2/D-3 libraries are listed; the walk examined files', () => {
    for (const l of ['@mantine/core', 'mantine-datatable', '@rjsf/mantine', '@rjsf/validator-ajv8']) expect(B.libraries.web).toContain(l);
    expect(B.libraries.mobile).toEqual(['@rn-primitives/*']);
    const r = boundaryProblems(REPO, B);
    console.log(`C-2: examined ${r.files} files, ${r.sites} import sites, ${r.allowed} allowed`);
    expect(r.files).toBeGreaterThan(0);
    expect(r.lines).toEqual([]);
  });
  it('the alias map the walk resolves equals each tsconfig paths', () => {
    const read = (p: string): Json => (ts.readConfigFile(path.join(REPO, p), ts.sys.readFile).config as Json).compilerOptions.paths;
    expect(read('tsconfig.json')).toEqual({ '@/*': ['./src/*'] });
    expect(read('mobile/tsconfig.json')).toEqual({ '@/*': ['./src/*'], '@app/*': ['./app/*'] });
  });
  it('RED: one planted file per specifier form outside a binding module; tests, modules and mocks are allowed', () => {
    const root = tmp();
    const b = { ...B, modules: [{ path: 'src/components/surfaces/web/FormBinding.tsx', platform: 'web', archetypes: ['FORM'], owner: 'binding_web_form', exports: [] }] };
    put(root, 'src/app/x/Wrapper.tsx', "import { Button } from '@mantine/core';\nexport const W = Button;\n");
    put(root, 'mobile/app/y.tsx', "import { Slot } from '@rn-primitives/slot';\nexport const Y = Slot;\n");
    put(root, 'src/lib/foo.ts', "export { DataTable } from 'mantine-datatable';\n");
    put(root, 'src/components/z.tsx', "export const z = () => import('@rjsf/core');\n");
    put(root, 'mobile/app/w.tsx', "import { B1 } from '@/vendor/rnr/button';\nimport { B2 } from '../src/vendor/rnr/button';\nexport const w = [B1, B2];\n");
    put(root, 'src/lib/t.ts', "import type { MantineTheme } from '@mantine/core';\nexport type T = MantineTheme;\n");
    put(root, 'src/x.css', "@import '@mantine/core/styles.css';\n");
    put(root, 'src/lib/x.ts', 'const name = process.env.X as string;\nexport const m = require(name);\n');
    put(root, 'src/tests/x.test.ts', "const name = 'a';\nexport const m = require(name);\nvi.mock('@mantine/core');\n");
    put(root, 'src/components/surfaces/web/FormBinding.tsx', "import { Button } from '@mantine/core';\nexport const F = Button;\n");
    put(root, 'src/lib/q.ts', "import M = require('@mantine/core');\nexport const q = M;\n");
    expect(boundaryProblems(root, b).lines.sort()).toEqual([
      'C-2 mobile/app/w.tsx:1: vendor path @/vendor/rnr/button (import) outside a binding module',
      'C-2 mobile/app/w.tsx:2: vendor path ../src/vendor/rnr/button (import) outside a binding module',
      'C-2 mobile/app/y.tsx:1: library @rn-primitives/slot (import) outside a binding module',
      'C-2 src/app/x/Wrapper.tsx:1: library @mantine/core (import) outside a binding module',
      'C-2 src/components/z.tsx:1: library @rjsf/core (import()) outside a binding module',
      'C-2 src/lib/foo.ts:1: library mantine-datatable (export from) outside a binding module',
      'C-2 src/lib/q.ts:1: library @mantine/core (import =) outside a binding module',
      'C-2 src/lib/t.ts:1: library @mantine/core (import) outside a binding module',
      'C-2 src/lib/x.ts:2: non-literal require specifier',
      'C-2 src/x.css:1: library @mantine/core/styles.css (css @import) outside a binding module',
    ]);
  });
  it('a converted mount file: a UI library or any other third-party package is RED; framework, binding modules and project-internal paths are allowed', () => {
    const root = tmp();
    const page = 'src/app/(maxbld)/admin/media/page.tsx';
    const b = { ...B, mounts: [{ surface: 'admin_media', path: page }], modules: [{ path: 'src/components/surfaces/web/FormBinding.tsx', platform: 'web', archetypes: ['FORM'], owner: 'binding_web_form', exports: [] }] };
    put(root, page, ["import { notFound } from 'next/navigation';", "import { useState } from 'react';", "import { FormBinding } from '@/components/surfaces/web/FormBinding';",
      "import { requireAdminPage } from '@/lib/auth/admin';", "import { useMedia } from './useMedia';", "import { toast } from 'sonner';", "import { View } from 'react-native';",
      "import { Button } from '@mantine/core';", "import { Wrapper } from '../../../../components/admin/Wrapper';", "import { Tile } from '@/components/admin/Tile';",
      'export const p = [notFound, useState, FormBinding, requireAdminPage, useMedia, toast, View, Button, Wrapper, Tile];', ''].join('\n'));
    expect(boundaryProblems(root, b).lines).toEqual([
      'C-2 src/app/(maxbld)/admin/media/page.tsx:6: mount file imports sonner',
      'C-2 src/app/(maxbld)/admin/media/page.tsx:7: mount file imports react-native',
      'C-2 src/app/(maxbld)/admin/media/page.tsx:8: library @mantine/core (import) outside a binding module',
      'C-2 src/app/(maxbld)/admin/media/page.tsx:9: mount file imports hand-built component ../../../../components/admin/Wrapper',
      'C-2 src/app/(maxbld)/admin/media/page.tsx:10: mount file imports hand-built component @/components/admin/Tile',
    ]);
  });
});

describe('C-2b no display text in mount files and binding modules (the exempt list: tests, the vendor dir, non_display_keys attributes)', () => {
  it('the real tree: the mount files and binding modules bindings.json lists hold no display text (MF-37: 4 mounts, 2 modules)', () => {
    const files = [...B.mounts.map((m: Json) => m.path), ...B.modules.map((m: Json) => m.path)].filter((f: string) => !Object.hasOwn(REPORT_RENDERER_PIN, f)); // the pinned renderer files are judged in C-12
    const lines = files.flatMap((f: string) => textProblems(fs.readFileSync(path.join(REPO, f), 'utf8'), f, B.non_display_keys));
    console.log(`C-2b: ${files.length} files`);
    expect(files.length).toBeGreaterThan(0);
    expect(lines).toEqual([]);
  });
  it('RED: JSX text, a string child and a string display attribute; a non-display attribute and a content binding are allowed', () => {
    const src = "export const P = ({ c }: { c: Record<string, string> }) => (\n  <Stack variant=\"page\">\n    <Text>Save</Text>\n    <Text>{'Cancel'}</Text>\n    <Button title=\"Go\">{c['k']}</Button>\n    <Input title={'Name'} placeholder={`Type`} variant={'filled'} />\n  </Stack>\n);\n";
    expect(textProblems(src, 'page.tsx', B.non_display_keys)).toEqual([
      'C-2b page.tsx:3: JSX text "Save"',
      'C-2b page.tsx:4: string child "Cancel"',
      'C-2b page.tsx:5: display attribute title="Go"',
      'C-2b page.tsx:6: display attribute title="Name"',
      'C-2b page.tsx:6: display attribute placeholder="Type"',
    ]);
  });
});

describe('C-3 bindings.json integrity', () => {
  const rootsTexts = ['src/tests/surface-registry.infra.test.ts', 'scripts/violations/generate-surface-registry.mjs'].map((p) => fs.readFileSync(path.join(REPO, p), 'utf8'));
  const real: C3In = { b: B, exists: (p) => fs.existsSync(path.join(REPO, p)), descriptor: realDescriptor, policy: POLICY, rootsTexts, converted: B_CONVERTED };
  it('MF-35 OUTPUT fold MEDIUM 3 (operator "MF-35 a"): each promoted entry carries the one archetype of the modules it owns', () => {
    // MF-48 (dated 2026-11-11; D-2 a, Spec 126 §11b.2 dated note 2026-11-11): amended for the render half only (archetypeProblems above). The
    // shared mobile renderer lists every archetype it renders, its owner's among them; every other owned module still carries exactly the owner's one.
    expect(archetypeProblems(B, (id) => (DESCRIPTORS.get(id) as Json | undefined)?.identity?.archetype)).toEqual([]);
    // task-556 (MF-144 C2, dated 2026-12-21; Spec 126 §11b.5, route ruling Sonnet-Route-556-C2b): + FORM, the first mobile FORM consumer (report_house_details_entry);
    // prior pin: ['SEARCH', 'REPORT', 'LIST'].
    expect(B.modules.find((m: Json) => m.path === RENDER_HALF).archetypes).toEqual(['SEARCH', 'REPORT', 'LIST', 'FORM']); // MF-53: + LIST (the map page)
  });
  it('task-556 mobile FORM, first consumer (Spec 126 §11b.5): mapping.mobile.FORM is the five components of the house form, each inside REPORT', () => {
    expect(B.mapping.mobile.FORM).toEqual(['View', 'Text', 'Input', 'Button', 'Icon']);
    expect((B.mapping.mobile.FORM as string[]).every((c) => (B.mapping.mobile.REPORT as string[]).includes(c))).toBe(true);
  });
  it('task-556 RED (in memory): a FORM golden naming Card is refused by the C-8m golden rule (a component outside mapping.mobile.FORM)', () => {
    const planted = ['View', 'Text', 'Card'];
    expect(planted.filter((c) => !(B.mapping.mobile.FORM as string[]).includes(c))).toEqual(['Card']);
  });
  it('MF-48 RED (in memory): the props half listing a second archetype, the render half without its owner\'s archetype, and a second render half all fail', () => {
    const arch = (id: string): string | undefined => (DESCRIPTORS.get(id) as Json | undefined)?.identity?.archetype;
    const edit = (f: (ms: Json[]) => void): Json => { const b = structuredClone(B); f(b.modules); return b; };
    expect(archetypeProblems(edit((ms) => { ms.find((m) => m.path === 'mobile/src/components/surfaces/SearchBinding.tsx')!.archetypes = ['SEARCH', 'REPORT']; }), arch))
      .toEqual(['C-3 shared_mobile_surface_binding: owned modules carry ["SEARCH","REPORT"], the entry is SEARCH']);
    expect(archetypeProblems(edit((ms) => { ms.find((m) => m.path === RENDER_HALF)!.archetypes = ['REPORT']; }), arch))
      .toEqual(['C-3 mobile/src/components/surfaces/SurfaceRenderer.tsx: the render half does not list its owner\'s archetype SEARCH']);
    expect(archetypeProblems(edit((ms) => { ms.find((m) => m.path.endsWith('ReportBinding.tsx'))!.archetypes = ['REPORT', 'SEARCH']; }), arch))
      .toEqual(['C-3 binding_mobile_report: owned modules carry ["REPORT","SEARCH"], the entry is REPORT']);
  });
  it('MF-53 RED (in memory): the props half listing a second archetype, the render half without its owner\'s archetype both fail', () => {
    const arch = (id: string): string | undefined => (DESCRIPTORS.get(id) as Json | undefined)?.identity?.archetype;
    const edit = (f: (ms: Json[]) => void): Json => { const b = structuredClone(B); f(b.modules); return b; };
    expect(archetypeProblems(edit((ms) => { ms.find((m) => m.path === 'mobile/src/components/surfaces/SearchBinding.tsx')!.archetypes = ['SEARCH', 'LIST']; }), arch))
      .toEqual(['C-3 shared_mobile_surface_binding: owned modules carry ["SEARCH","LIST"], the entry is SEARCH']);
    expect(archetypeProblems(edit((ms) => { ms.find((m) => m.path === RENDER_HALF)!.archetypes = ['LIST']; }), arch))
      .toEqual(['C-3 mobile/src/components/surfaces/SurfaceRenderer.tsx: the render half does not list its owner\'s archetype SEARCH']);
    expect(archetypeProblems(edit((ms) => { ms.find((m) => m.path.endsWith('LotMapBinding.tsx'))!.archetypes = ['LIST', 'SEARCH']; }), arch))
      .toEqual(['C-3 binding_mobile_list: owned modules carry ["LIST","SEARCH"], the entry is LIST']);
  });
  it('the real tree: no finding; the MF-37 modules, owners, promoted entries and mounts hold; the shape is valid', () => {
    expect(shapeProblems(REPO, 'bindings', B)).toEqual([]);
    expect(bindingsProblems(real)).toEqual([]);
    console.log(`C-3: ${B.modules.length} modules`);
    // MF-35 (dated 2026-11-10): + the two mobile modules, their promoted entry shared_mobile_surface_binding and the search screen mount.
    // MF-44 (dated 2026-11-11; Spec 126 §11b.5): + the web SEARCH module, its promoted entry binding_web_search and the four web search mounts.
    // MF-48 (dated 2026-11-11; D-2 a): + ReportBinding.tsx and ReportPageHost.tsx and their promoted entry binding_mobile_report; no mount (Stage A).
    // MF-46 stage C (restacked onto 34520a43b, dated 2026-11-11): the first web STATIC surfaces web_help, web_terms, web_privacy, web_maxbld_error (+4 converted) and the binding binding_web_static join.
    // MF-76 (dated 2026-11-11; plan v3 §12 fold 13): + the landing mount (19 -> 20 mounts).
    // SEARCHFIX.4 (task-452; dated 2026-11-24): + WallBinding.tsx (after PageTableBinding.tsx) and the wall's two mounts, the search page and the report route (25 -> 27).
    // task-313 McApp card 1 (dated 2026-11-26): + OpeningBinding.tsx (after WallBinding.tsx) and the Opening's one mount, the MaxBLD front door MaxbldAppGate.tsx (15 -> 16 modules, 27 -> 28 mounts).
    // task-271 McApp card 2 (dated 2026-11-26; PLAN-271-v2 section 4; RR-0525, RR-0526): + AccountBinding.tsx and the Account's two mounts, account.tsx and delete-account.tsx (16 -> 17 modules, 28 -> 30 mounts; prior pin [16, 8, 28]).
    // task-269 McApp card 3 (dated 2026-11-28; PLAN-269-v6 M2-M5; RR-0535): + TrackedBinding.tsx and the Tracked Lots mount tracked.tsx (17 -> 18 modules, 30 -> 31 mounts; prior pin [17, 8, 30]).
    // merge of wf2/board a99a48fa6 (cards 7 and 8) into card 3 (dated 2026-11-28; tasks 269, 466, 468; lane BL-MCAPP269): [modules, promoted_entries, mounts] measured from bindings.json: [18, 8, 35] (card 3 [18, 8, 31]; the board [17, 8, 34]).
    // task-474 McWeb card 9 (dated 2026-11-29; PLAN-474-v1 D3, T10): + web_account_delete S-102 (the delete page and the page after Delete): + its two mounts (35 -> 37).
    // task-492 C2 (dated 2026-12-03; PLAN-492-v1 fold F7; RR-0532 W8 A): + BuildAnimation.tsx, the loading animation's stage (18 -> 19 modules; prior pin [18, 8, 37]).
    expect([B.modules.length, B.promoted_entries.length, B.mounts.length]).toEqual([19, 8, 37]); // task-468 McWeb card 8 (dated 2026-11-28; PLAN-468-v1 T8; RR-0547): + the Account page mount (33 -> 34). // task-466 McWeb card 7 (dated 2026-11-28; PLAN-466-v1 T9; RR-0541): + the three page mounts (30 -> 33). // PAGE.TABLE (dated 2026-11-20, task-390): + PageTableBinding.tsx (the shared phone page-table builder; operator "yes approved", MORNING-DECISIONS.md:1444); task-384 STD.REPORT-OWN (dated 2026-11-20): + the three web report renderer files and their promoted entry binding_web_report. SEMI-B (dated 2026-11-13): + SemiQuestionBinding.tsx and the question page mount; MF-53: + LotMapBinding.tsx, binding_mobile_list, the map page mount; // MF-40: +5 mounts (the placements page, client mount, error boundary); MF-19: +3 (the admin lot-size page, client mount, error boundary)
  });
  it('RED (in memory): a glob as a path, a .ts module, a module under src/lib, an owner that does not own it, a promoted entry outside platform_shared', () => {
    const owner = { identity: { owns: { components: [] } }, programme: { scope: 'parcel_admin' } };
    const b = { ...B, promoted_entries: ['binding_web_form'], modules: [
      { path: 'src/components/surfaces/web/*.tsx', platform: 'web', archetypes: ['FORM'], owner: 'binding_web_form', exports: [] },
      { path: 'src/components/surfaces/web/props.ts', platform: 'web', archetypes: ['FORM'], owner: 'binding_web_form', exports: [] },
      { path: 'src/lib/surfaces/FormBinding.tsx', platform: 'web', archetypes: ['FORM'], owner: 'binding_web_form', exports: [] },
    ] };
    const lines = bindingsProblems({ ...real, b, exists: () => true, descriptor: (id) => (id === 'binding_web_form' ? owner : undefined) });
    expect(lines).toContain('C-3 module src/components/surfaces/web/*.tsx: a glob, not one file');
    expect(lines).toContain('C-3 module src/components/surfaces/web/props.ts: not a .tsx component file');
    expect(lines).toContain('C-3 module src/lib/surfaces/FormBinding.tsx: not under a module root');
    expect(lines).toContain('C-3 module src/components/surfaces/web/props.ts: owner binding_web_form does not own it');
    expect(lines).toContain('C-3 promoted entry binding_web_form: scope parcel_admin, not platform_shared');
  });
  it('RED (in memory): a COMPONENT_ROOTS copy changed, and the vendor glob absent from the policy', () => {
    const changed = [rootsTexts[0] as string, (rootsTexts[1] as string).replace("'mobile/src/components']", "'mobile/src/ui']")];
    expect(bindingsProblems({ ...real, rootsTexts: changed })).toContain("C-3 COMPONENT_ROOTS copies differ: ['src/components', 'mobile/src/components'] vs ['src/components', 'mobile/src/ui']");
    const policy = { ...POLICY, frontend: POLICY.frontend.filter((g: string) => g !== 'mobile/src/vendor/rnr/**') };
    expect(bindingsProblems({ ...real, policy })).toEqual(['C-3 mobile/src/vendor/rnr/ is not a frontend glob in mcbylaws/protected-paths.json']);
  });
  it('RED (in memory): a converted surface with no binding module for its platform and archetype', () => {
    const none = { ...B, modules: [], mounts: [], promoted_entries: [] };
    expect(bindingsProblems({ ...real, b: none, converted: [{ identity: { id: 'admin_media', platforms: ['web'], archetype: 'FORM' } }] })).toEqual(['C-3 admin_media: no web binding module for FORM']);
  });
});

describe('C-4 a converted surface owns no component', () => {
  it('the real tree: no converted surface owns a component', async () => {
    const ctx = await loadContext(REPO);
    expect(handProblems(ctx.manifest.converted.map((id: string) => ctx.inScope.get(id).d))).toEqual([]);
  });
  it('RED: a converted fixture that owns src/components/Foo.tsx', async () => {
    const fx = buildFixture('mf42-c4-'); roots.push(fx.root);
    editDescriptor(fx, 'FORM', (d) => { d.identity.owns.components = ['src/components/Foo.tsx']; });
    const ctx = await loadContext(fx.root);
    expect(handProblems(ctx.manifest.converted.map((id: string) => ctx.inScope.get(id).d))).toEqual(['C-4 admin_placements: owns src/components/Foo.tsx']);
  });
});

describe('C-5 the vendored Reusables manifest (unmodified, both directions)', () => {
  it('the real tree: the manifest exists and is valid; MF-35 vendored 6 files (5 CLI parts with their registry sha256, the docs cn helper), no waits', () => {
    const r = vendorProblems(REPO, B);
    expect(r.lines).toEqual([]);
    const m = rj(path.join(REPO, B.vendor_manifest));
    expect(m.cli).toBe('@react-native-reusables/cli@0.7.1');
    console.log(r.files === 0 ? `C-5: vendored 0 files WAITS ${r.waits}` : `C-5: vendored ${r.files} files`);
    // MF-35 (dated 2026-11-10; P35-D8 a, P35-D9): the manifest was empty with waits MF-35 until the library commit. The CLI pin does not pin the
    // output (shadcn@latest), so the resolved shadcn version and each CLI file's registry JSON sha256 are recorded; the cn helper is source docs.
    expect([r.files, r.waits, m.shadcn_version]).toEqual([6, undefined, '4.23.0']);
    expect(m.files.map((f: Json) => [f.path.slice(B.vendor_dir.length + 1), f.source, typeof f.registry_sha256])).toEqual([
      ['components/ui/alert.tsx', 'cli', 'string'], ['components/ui/button.tsx', 'cli', 'string'], ['components/ui/icon.tsx', 'cli', 'string'],
      ['components/ui/input.tsx', 'cli', 'string'], ['components/ui/text.tsx', 'cli', 'string'], ['lib/utils.ts', 'docs', 'undefined'],
    ]);
  });
  const oneFile = (): string => {
    const root = tmp();
    fs.cpSync(path.join(REPO, SCHEMA, 'screen-data.schema.json'), path.join(root, SCHEMA, 'screen-data.schema.json'));
    put(root, `${B.vendor_dir}/button.tsx`, 'export const Button = 1;\n');
    put(root, B.vendor_manifest, JSON.stringify({ cli: '@react-native-reusables/cli@0.7.1', registry: 'nativewind', files: [{ path: `${B.vendor_dir}/button.tsx`, sha256: sha256(path.join(root, B.vendor_dir, 'button.tsx')), source: 'cli' }] }));
    return root;
  };
  it('control: a synthesized one-file manifest is clean', () => {
    expect(vendorProblems(oneFile(), B)).toEqual({ lines: [], files: 1, waits: undefined });
  });
  it('RED: an added file, an edited file, a listed file deleted, an absent manifest, cli missing', () => {
    let root = oneFile(); put(root, `${B.vendor_dir}/extra.tsx`, 'x\n');
    expect(vendorProblems(root, B).lines).toEqual([`C-5 ${B.vendor_dir}/extra.tsx: not in the manifest`]);
    root = oneFile(); fs.appendFileSync(path.join(root, B.vendor_dir, 'button.tsx'), '// edit\n');
    expect(vendorProblems(root, B).lines).toEqual([`C-5 ${B.vendor_dir}/button.tsx: edited (sha256 differs)`]);
    root = oneFile(); fs.rmSync(path.join(root, B.vendor_dir, 'button.tsx'));
    expect(vendorProblems(root, B).lines).toEqual([`C-5 ${B.vendor_dir}/button.tsx: listed but missing`]);
    root = oneFile(); fs.rmSync(path.join(root, B.vendor_manifest));
    expect(vendorProblems(root, B).lines).toEqual([`C-5 ${B.vendor_manifest}: missing`]);
    root = oneFile(); const m = rj(path.join(root, B.vendor_manifest)); delete m.cli; put(root, B.vendor_manifest, JSON.stringify(m));
    expect(vendorProblems(root, B).lines).toEqual(["C-5 vendor-rnr.manifest.json: / must have required property 'cli'"]);
  });
});

describe('C-6 the generated types and validator equal a fresh emit', () => {
  const emit = (): { dts: string; val: string } => {
    const out = tmp();
    const r = spawnSync(process.execPath, [path.join(REPO, 'scripts/violations/generate-surface-registry.mjs'), '--emit-descriptors'], {
      cwd: REPO, encoding: 'utf8', env: { ...process.env, BUILDO_SURFACE_DESCRIPTOR_DIR: path.join(out, 'd'), BUILDO_SURFACE_TYPES_OUT: path.join(out, 't.d.ts'), BUILDO_SURFACE_VALIDATOR_OUT: path.join(out, 'v.mjs') },
    });
    expect(r.status, r.stderr).toBe(0);
    return { dts: fs.readFileSync(path.join(out, 't.d.ts'), 'utf8'), val: fs.readFileSync(path.join(out, 'v.mjs'), 'utf8') };
  };
  it('a temp emit is byte-identical to the committed d.ts and validator; RED: a hand edit of the d.ts differs', () => {
    const fresh = emit();
    const dts = fs.readFileSync(path.join(REPO, 'src/lib/surfaces/generated/surface-descriptor.d.ts'), 'utf8');
    expect(fresh.dts).toBe(dts);
    expect(fresh.val).toBe(fs.readFileSync(path.join(REPO, 'src/lib/surfaces/generated/validate-descriptor.mjs'), 'utf8'));
    expect(dts).toContain('columns?: Array<{');
    // Binding standard (MF-40 plan delta 1, option C, 2026-11-10): the column display union gains "image"; the plant follows it.
    expect(fresh.dts).not.toBe(dts.replace('display: "text" | "boolean" | "enum" | "image";', 'display: string;'));
  }, 60000);
});

describe('C-7 schema closedness and the cutover (the closed render vocabulary grows only by the 128 section 4 route)', () => {
  const v = (d: Json): string[] => validateDescriptor(d).errors;
  it('controls: each converted fixture is valid with 0 sentinels; every live descriptor is valid; a non-generated FORM and LIST need no new key', () => {
    for (const a of ARCHETYPES) { const d = convert(a); expect([a, v(d), unresearchedCount(d)]).toEqual([a, [], 0]); }
    const walkD = (d: string): string[] => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walkD(path.join(d, e.name)) : e.name.endsWith('.descriptor.json') ? [path.join(d, e.name)] : []));
    const all = walkD(path.join(REPO, 'scripts/surfaces'));
    // MF-48 (dated 2026-11-11; D-2 a): +1 promoted binding entry (binding_mobile_report).
    // MF-46 stage C (restacked onto 34520a43b, dated 2026-11-11): the first web STATIC surfaces web_help, web_terms, web_privacy, web_maxbld_error (+4 converted) and the binding binding_web_static join.
    // MF-76 (dated 2026-11-11; plan v3 §12 fold 15): +1 SURFACE (web_buildo_landing, scope D: the old src/app/page.tsx knowledge; web_landing is repointed).
    // SEARCHFIX.4 (task-452; dated 2026-11-24): +1 SURFACE (mobile_parcel_wall, S-096); found by the pre-commit related run, a pin the plan did not list.
    // task-313 McApp card 1 (dated 2026-11-26): +1 SURFACE (mobile_parcel_opening, S-097); found by the pre-commit related run, a pin the plan did not list.
    // task-269 McApp card 3 (dated 2026-11-28): +2 CONTRACT descriptors (contract_parcels_tracked_add C-072 and contract_parcels_tracked_remove C-073, server commit 4b1482035, whose related run did not reach this test); found by the pre-commit related run of the phone commit, a pin the plan did not list (prior pin 174).
    // merge of wf2/board a99a48fa6 (cards 7 and 8) into card 3 (dated 2026-11-28; tasks 269, 466, 468; lane BL-MCAPP269): the descriptor walk measured 180 (card 3 176; the board 178).
    // task-474 McWeb card 9 (dated 2026-11-29; PLAN-474-v1 D3, T10): + web_account_delete S-102 (the delete page and the page after Delete): + its SURFACE descriptor (180 -> 181).
    // task-484 commit 4 (dated 2026-12-01; MF-106, plan fold 6, fold 9): + contract_parcels_tracked_favourite C-074, the heart PATCH (181 -> 182).
    // task-555 (dated 2026-12-21; MF-143, PLAN-555-v4 section 5 pin 3; RR-1226): + contract_parcels_house_details_entry C-075 and report_house_details_entry S-103 (182 -> 184); prior pin 182.
    expect(all.length).toBe(184); // task-468 McWeb card 8 (dated 2026-11-28; PLAN-468-v1 T8; RR-0547): + the web_account SURFACE descriptor (177 -> 178). // task-466 McWeb card 7 (dated 2026-11-28; PLAN-466-v1 T9; RR-0541): + the three SURFACE descriptors (174 -> 177). // task-384 STD.REPORT-OWN (dated 2026-11-20): +1 SURFACE (binding_web_report, the owner of the web report renderer files). MF-19 plan v3 (2026-11-15): +1 SURFACE (report_lot_size_entry_area). SEMI-B (dated 2026-11-13): +1 SURFACE (mobile_parcel_semi_question). MF-19: +2 SURFACE (admin_lot_size_revert, report_lot_size_entry), +2 CONTRACT (contract_parcels_lot_size_entry, contract_admin_lot_size_revert). MF-53: +1 promoted binding entry (binding_mobile_list); MF-48: +1 promoted binding entry; MF-44: +1 promoted binding entry (binding_web_search); MF-45: +1 CONTRACT (contract_parcels_entitlement, operator 2026-11-11 "4. ... we have the tokens now"); MF-37: +3 SURFACE, +3 CONTRACT, +2 promoted binding entries (was 141 at MF-42); MF-35: +1 promoted binding entry (shared_mobile_surface_binding); MF-40: +2 SURFACE, +3 CONTRACT
    expect(all.filter((f) => v(rj(f)).length > 0)).toEqual([]);
    // MF-40 converted admin_placements; the non-generated FORM control is now binding_web_form (status new, no render.form).
    // Regression guardian LOW-1 (MF-40 OUTPUT panel): binding_web_form is a platform_shared promoted binding entry, not a pending user-facing surface;
    // it serves only as the "a FORM that is not generated carries no render.form" control. When it, too, gains render.form, pick another non-generated FORM.
    const form = rj(path.join(REPO, 'scripts/surfaces/platform_shared/F14/surfaces/binding_web_form.descriptor.json'));
    expect([form.status, form.render.form]).toEqual(['new', undefined]);
  });
  it('X4: a generated LIST whose projection is not list needs no columns', () => {
    const d = convert('LIST'); d.render.projection = 'map'; delete d.render.list.columns;
    expect(v(d)).toEqual([]);
  });
  it('RED: an extra key in render.form, in a form field and in a column is refused', () => {
    const f = convert('FORM'); f.render.form.props = {};
    expect(v(f)).toContain('/render/form must NOT have additional properties');
    const g = convert('FORM'); g.render.form.fields[0].ui = {};
    expect(v(g)).toContain('/render/form/fields/0 must NOT have additional properties');
    const l = convert('LIST'); l.render.list.columns[0].render = 'x';
    expect(v(l)).toContain('/render/list/columns/0 must NOT have additional properties');
  });
  it('RED: the sentinel loophole is closed (render.form and render.list must be objects once generated), golden "none" refused, a label owed', () => {
    const f = convert('FORM'); f.render.form = 'UNRESEARCHED';
    expect(v(f)).toContain('/render/form must be object');
    const l = convert('LIST'); l.render.list = 'UNRESEARCHED';
    expect(v(l)).toContain('/render/list must be object');
    const s = convert('SEARCH'); s.states[0].golden = 'none';
    expect(v(s)).toContain('/states/0/golden must NOT be valid');
    const g = convert('FORM'); delete g.render.form.fields[0].label;
    expect(v(g)).toContain("/render/form/fields/0 must have required property 'label'");
    const h = convert('FORM'); h.render.form.fields[0].widget = 'hidden'; delete h.render.form.fields[0].label;
    expect(v(h).filter((e) => e.startsWith('/render/form/fields/0'))).toEqual([]);
  });
});

// ---- C-8 / C-9 / C-11 (MF-37; MF-42 size ruling and batch C-1, C-11: the web closed mapping, the web 44 px case and the theme check) -------------

/** C-8: every JSX element a web binding module renders is a library component listed in bindings.json mapping.web for its archetypes. */
// Dated 2026-11-11 (MF-76; plan ~/Buildo-scratch/mcfrontend/MF-46/plan.md v3 §12 fold 12; Spec 126 §11b.1 "REPORT keeps the landed renderer", FE-07):
// the ONE named exception of C-8: the web STATIC binding embeds the shared REPORT renderers (the loading state, its picture, the v21 page) by exact
// name AND exact module, never re-drawn and never a mapping.web entry. Any other name, a look-alike module or another archetype still fails (RED below).
export const SHARED_REPORT_RENDERERS: Readonly<Record<string, Readonly<Record<string, string>>>> = {
  // task-474 (dated 2026-11-29; FE-62 N1, RR-0549 "They are all approved"): + StaticIcon, the closed icon list of the static page (staticIcons.tsx, the one
  // place a static-page svg is drawn), by exact name and module like the report renderers.
  // task-474 step D (dated 2026-11-30; RR-0601, RR-0603): + LandingSampleAnimation, the landing sample box as the artifact plays it (one client file,
  // illustrative), by exact name and module like StaticIcon.
  STATIC: { ReportView: '@/components/report/ReportView', Picture: '@/components/report/ReportView', ReportPage: '@/components/report/ReportPage', StaticIcon: '@/components/surfaces/web/staticIcons', LandingSampleAnimation: '@/components/surfaces/web/LandingSampleAnimation' },
  // task-480 commit 6 (dated 2026-12-01; RR-0587 D2 "glass right and clock rows as on the phone", RR-0575 the clock in the closed icon list): the web SEARCH
  // binding draws the glass and the clock rows with StaticIcon, the one place a web page svg is drawn (FE-62 N1), by exact name and module as STATIC does.
  SEARCH: { StaticIcon: '@/components/surfaces/web/staticIcons' },
};
export const mappingProblems = (text: string, file: string, allowed: string[], libs: string[] = B.libraries.web, shared: Readonly<Record<string, string>> = {}): string[] => {
  const sf = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const imported = new Map<string, string>(); // local name -> imported name, for every named or default import
  const fromSpec = new Map<string, string>(); // local name -> its module specifier (a JSX tag must come from a UI library: code-reviewer OUTPUT F2)
  const locals = new Set<string>(); // names declared in the module itself (functions, consts, classes)
  const out: string[] = [];
  const at = (n: ts.Node): number => sf.getLineAndCharacterOfPosition(n.getStart(sf)).line + 1;
  for (const s of sf.statements) {
    if (ts.isImportDeclaration(s) && s.importClause) {
      const c = s.importClause;
      const spec = ts.isStringLiteral(s.moduleSpecifier) ? s.moduleSpecifier.text : '';
      for (const n of [c.name?.text, ...(c.namedBindings && ts.isNamedImports(c.namedBindings) ? c.namedBindings.elements.map((e) => e.name.text) : []), c.namedBindings && ts.isNamespaceImport(c.namedBindings) ? c.namedBindings.name.text : undefined]) if (n) fromSpec.set(n, spec);
      if (c.name) imported.set(c.name.text, c.name.text);
      if (c.namedBindings && ts.isNamedImports(c.namedBindings)) for (const e of c.namedBindings.elements) imported.set(e.name.text, (e.propertyName ?? e.name).text);
      if (c.namedBindings && ts.isNamespaceImport(c.namedBindings)) imported.set(c.namedBindings.name.text, `${c.namedBindings.name.text}.*`);
    }
  }
  const declare = (n: ts.Node): void => {
    if ((ts.isFunctionDeclaration(n) || ts.isClassDeclaration(n)) && n.name) locals.add(n.name.text);
    if (ts.isVariableDeclaration(n) && ts.isIdentifier(n.name)) locals.add(n.name.text);
    ts.forEachChild(n, declare);
  };
  declare(sf);
  const tagOf = (tag: ts.JsxTagNameExpression): string => {
    if (ts.isIdentifier(tag)) return imported.get(tag.text) ?? (locals.has(tag.text) ? `local:${tag.text}` : tag.text);
    if (ts.isPropertyAccessExpression(tag)) { const base = tagOf(tag.expression as ts.JsxTagNameExpression); return `${base.replace(/\.\*$/, '')}.${tag.name.text}`; }
    return tag.getText(sf);
  };
  const visit = (n: ts.Node): void => {
    if (ts.isJsxOpeningElement(n) || ts.isJsxSelfClosingElement(n)) {
      const name = tagOf(n.tagName);
      if (ts.isIdentifier(n.tagName) && Object.hasOwn(shared, name) && fromSpec.get(n.tagName.text) === shared[name]) { ts.forEachChild(n, visit); return; }
      if (name.startsWith('local:')) out.push(`C-8 ${file}:${at(n)}: hand-built component ${name.slice(6)}`);
      else if (/^[a-z]/.test(name)) out.push(`C-8 ${file}:${at(n)}: intrinsic element <${name}>`);
      else if (!allowed.includes(name)) out.push(`C-8 ${file}:${at(n)}: ${name} is not in mapping.web`);
      else if (ts.isIdentifier(n.tagName) && libOf(fromSpec.get(n.tagName.text) ?? '', libs) === undefined) out.push(`C-8 ${file}:${at(n)}: ${name} is imported from ${fromSpec.get(n.tagName.text) ?? 'nowhere'}, not a UI library`);
    }
    if (ts.isCallExpression(n)) {
      const e = n.expression;
      const callee = ts.isIdentifier(e) ? imported.get(e.text) ?? e.text : ts.isPropertyAccessExpression(e) ? e.name.text : '';
      if (callee === 'createElement' || callee === 'jsx' || callee === 'jsxs') out.push(`C-8 ${file}:${at(n)}: ${callee}() call (JSX only, so the mapping can judge it)`);
    }
    ts.forEachChild(n, visit);
  };
  visit(sf);
  return out;
};
const allowedFor = (m: Json): string[] => [...new Set<string>(m.archetypes.flatMap((a: string) => B.mapping?.web?.[a] ?? []))];
const sharedFor = (m: Json): Record<string, string> => Object.assign({}, ...m.archetypes.map((a: string) => SHARED_REPORT_RENDERERS[a] ?? {}));

describe('C-8 the web closed mapping (every JSX element of a web binding module is a listed library component)', () => {
  it('the real tree: each web module renders only mapping.web names for its archetypes', () => {
    const mods = B.modules.filter((m: Json) => m.platform === 'web' && !Object.hasOwn(REPORT_RENDERER_PIN, m.path)); // the pinned renderer files are judged in C-12
    console.log(`C-8: ${mods.length} web modules`);
    expect(mods.length).toBeGreaterThan(0);
    for (const m of mods) expect([m.path, mappingProblems(fs.readFileSync(path.join(REPO, m.path), 'utf8'), m.path, allowedFor(m), B.libraries.web, sharedFor(m))]).toEqual([m.path, []]);
  });
  it('RED (MF-76): the shared REPORT exception is exact: a look-alike module, another report component, or no exception (another archetype) fails', () => {
    const st = SHARED_REPORT_RENDERERS.STATIC as Record<string, string>;
    const ok = ["import { ReportView, Picture } from '@/components/report/ReportView';", "import { ReportPage } from '@/components/report/ReportPage';", 'export const P = () => <><ReportView /><Picture /><ReportPage /></>;', ''].join('\n');
    expect(mappingProblems(ok, 'ok.tsx', [], B.libraries.web, st)).toEqual([]);
    expect(mappingProblems("import { ReportView } from '@/components/report/ReportViewX';\nexport const P = () => <ReportView />;\n", 'a.tsx', [], B.libraries.web, st))
      .toEqual(['C-8 a.tsx:2: ReportView is not in mapping.web']);
    expect(mappingProblems("import { ReportPageToggles } from '@/components/report/ReportPageToggles';\nexport const P = () => <ReportPageToggles />;\n", 'b.tsx', [], B.libraries.web, st))
      .toEqual(['C-8 b.tsx:2: ReportPageToggles is not in mapping.web']);
    expect(mappingProblems("import { ReportPage } from '@/components/report/ReportPage';\nexport const P = () => <ReportPage />;\n", 'c.tsx', ['Stack'], B.libraries.web))
      .toEqual(['C-8 c.tsx:2: ReportPage is not in mapping.web']);
    expect(Object.keys(SHARED_REPORT_RENDERERS)).toEqual(['STATIC', 'SEARCH']); // task-480 commit 6 (dated 2026-12-01): + SEARCH (StaticIcon only); prior pin ['STATIC']
    expect(SHARED_REPORT_RENDERERS.SEARCH).toEqual({ StaticIcon: '@/components/surfaces/web/staticIcons' });
  });
  it('RED: a mapped name imported from a hand-built file (code-reviewer OUTPUT F2)', () => {
    const src = "import { Button } from './handbuilt';\nexport const P = () => <Button />;\n";
    expect(mappingProblems(src, 'h.tsx', ['Button'])).toEqual(['C-8 h.tsx:2: Button is imported from ./handbuilt, not a UI library']);
  });
  it('RED: an unexported in-binding component, React.createElement of a table, an unmapped <Card/>, an intrinsic <div>, an aliased import', () => {
    const allowed = ['Stack', 'Button'];
    const src = [
      "import React from 'react';", "import { Card, Stack, Button as Btn } from '@mantine/core';",
      'const Row = () => <Stack />;', 'export const P = () => (', '  <Stack>', '    <Row />', '    <Card />', '    <Btn />', '    <div />', "    {React.createElement('table')}", '  </Stack>', ');', '',
    ].join('\n');
    expect(mappingProblems(src, 'm.tsx', allowed)).toEqual([
      'C-8 m.tsx:6: hand-built component Row',
      'C-8 m.tsx:7: Card is not in mapping.web',
      'C-8 m.tsx:9: intrinsic element <div>',
      "C-8 m.tsx:10: createElement() call (JSX only, so the mapping can judge it)",
    ]);
  });
});

/** C-9: every golden node whose component is in touch_targets.web carries a listed size; returns the problems and the nodes examined. */
export const touchProblems = (node: unknown, at: string, sizes: Record<string, string[]>): { lines: string[]; n: number } => {
  if (Array.isArray(node)) return node.reduce((acc: { lines: string[]; n: number }, x, i) => { const r = touchProblems(x, `${at}/${i}`, sizes); return { lines: [...acc.lines, ...r.lines], n: acc.n + r.n }; }, { lines: [], n: 0 });
  if (node === null || typeof node !== 'object') return { lines: [], n: 0 };
  const o = node as Json;
  let lines: string[] = [];
  let n = 0;
  if (typeof o.component === 'string' && sizes[o.component]) {
    n += 1;
    const s = o.props?.size;
    if (!sizes[o.component]?.includes(s)) lines.push(`C-9 ${at}: ${o.component} size ${s ?? 'none'} (needs ${sizes[o.component]?.join('|')})`);
  }
  for (const [k, v] of Object.entries(o)) { const r = touchProblems(v, `${at}/${k}`, sizes); lines = [...lines, ...r.lines]; n += r.n; }
  return { lines, n };
};

describe('C-9 the web 44 px case (golden nodes of a sized component carry a 44 px size)', () => {
  it('the real tree: every converted web golden passes, with a non-vacuous count per archetype', () => {
    const m = rj(path.join(REPO, SCHEMA, 'converted-surfaces.json'));
    const per: Record<string, number> = {};
    for (const id of m.converted) {
      const d = DESCRIPTORS.get(id) as Json;
      if (!d.identity.platforms.includes('web')) continue; // MF-35 (dated 2026-11-10): a mobile-only surface is judged by C-9m below
      for (const s of d.states) {
        const g = rj(path.join(REPO, 'src/tests/fixtures/surfaces', id, `${s.golden}.web.json`));
        const r = touchProblems(g.props, `${id}/${s.golden}`, B.touch_targets.web);
        expect(r.lines).toEqual([]);
        per[d.identity.archetype] = (per[d.identity.archetype] ?? 0) + r.n;
      }
    }
    console.log(`C-9: sized nodes per archetype ${JSON.stringify(per)}`);
    // MF-44 (dated 2026-11-11): the web SEARCH goldens join, judged by the same touch_targets.web (Button and TextInput lg).
    // MF-46 stage C (dated 2026-11-11): the web STATIC goldens join, judged by the same touch_targets.web (the footer link Buttons and Try again, lg).
    expect(Object.keys(per).sort()).toEqual(['FORM', 'LIST', 'SEARCH', 'STATIC']);
    for (const v of Object.values(per)) expect(v).toBeGreaterThan(0);
  });
  it('RED: Button size sm, a Button with no size, ActionIcon lg, a bare Select', () => {
    const tree = { component: 'Stack', props: {}, children: [
      { component: 'Button', props: { size: 'sm' } }, { component: 'Button', props: {} }, { component: 'ActionIcon', props: { size: 'lg' } }, { component: 'Select', props: { name: 'x' } }, { component: 'Button', props: { size: 'lg' } },
    ] };
    expect(touchProblems(tree, 'g', B.touch_targets.web)).toEqual({ n: 5, lines: [
      'C-9 g/children/0: Button size sm (needs lg|xl)', 'C-9 g/children/1: Button size none (needs lg|xl)',
      'C-9 g/children/2: ActionIcon size lg (needs xl)', 'C-9 g/children/3: Select size none (needs lg|xl)',
    ] });
  });
});

describe('C-11 the generated web theme (scripts/surfaces/emit-web-theme.mjs --check)', () => {
  it('--check exits 0 and prints theme ok (N pairs, S shades) with N > 0', () => {
    const r = spawnSync(process.execPath, [path.join(REPO, 'scripts/surfaces/emit-web-theme.mjs'), '--check'], { cwd: REPO, encoding: 'utf8' });
    expect([r.status, r.stderr]).toEqual([0, '']);
    const m = /^theme ok \((\d+) pairs, (\d+) shades\)$/m.exec(r.stdout);
    expect(m).not.toBeNull();
    expect(Number(m?.[1])).toBeGreaterThan(0);
  });
  it('RED: a hand edit, a stale token, a pair below its minimum, no pairs, a shade in no pair', async () => {
    const T = await import('../../../scripts/surfaces/emit-web-theme.mjs');
    const gen = fs.readFileSync(path.join(REPO, 'src/lib/surfaces/web/theme.generated.json'), 'utf8');
    const css = fs.readFileSync(path.join(REPO, 'src/app/globals.css'), 'utf8');
    const spec = rj(path.join(REPO, SCHEMA, 'web-theme.json'));
    const withSpec = (f: (s: Json) => void): string[] => { const s = structuredClone(spec); f(s); return T.checkTheme(REPO, { specText: JSON.stringify(s) }).lines; };
    expect(T.checkTheme(REPO, { generatedText: gen.replace('#b45309', '#b45300') }).lines).toEqual(['GEN-HAND-EDIT src/lib/surfaces/web/theme.generated.json']);
    expect(T.checkTheme(REPO, { cssText: css.replace('--color-action-primary: #F59E0B', '--color-action-primary: #F59E0C') }).lines).toEqual(['GEN-STALE src/lib/surfaces/web/theme.generated.json']);
    expect(withSpec((s) => { s.amber[5] = { token: '--color-action-gone' }; })).toContain('THEME-TOKEN --color-action-gone: not in globals.css');
    expect(withSpec((s) => { s.on_primary = '#ffffff'; })).toContain('THEME-CONTRAST on_primary/amber.5: 2.14 < 4.5');
    expect(withSpec((s) => { s.contrast.pairs = []; })).toContain('THEME-CONTRAST: no pairs');
    expect(withSpec((s) => { s.contrast.pairs = s.contrast.pairs.filter((p: Json) => p.bg !== 'amber.3'); })).toContain('THEME-CONTRAST amber.3: no pair');
  });
});

describe('C-11m the generated mobile theme (MF-35; scripts/surfaces/emit-mobile-theme.mjs --check)', () => {
  it('--check exits 0 and prints theme ok (N roles, P pairs) with N = 18 and P > 0', () => {
    const r = spawnSync(process.execPath, [path.join(REPO, 'scripts/surfaces/emit-mobile-theme.mjs'), '--check'], { cwd: REPO, encoding: 'utf8' });
    expect([r.status, r.stderr]).toEqual([0, '']);
    const m = /^theme ok \((\d+) roles, (\d+) pairs\)$/m.exec(r.stdout);
    expect(m).not.toBeNull();
    expect([Number(m?.[1]), Number(m?.[2]) > 0]).toEqual([18, true]);
  });
  it('the three @tailwind directives stay byte-identical at the top of mobile/global.css; :root and .dark:root carry the same values', () => {
    const css = fs.readFileSync(path.join(REPO, 'mobile/global.css'), 'utf8');
    expect(css.startsWith('@tailwind base;\n@tailwind components;\n@tailwind utilities;\n')).toBe(true);
    const block = (sel: string): string => (new RegExp(`${sel.replace(/[.:]/g, '\\$&')} \\{([^}]*)\\}`).exec(css)?.[1] ?? 'absent');
    expect(block('.dark:root')).toBe(block(':root'));
    expect(block(':root')).not.toBe('absent');
  });
  it('RED: a hand edit of either output, a changed source hex, an import in the constants file, an unknown source key, a 2:1 pair, an HSL that does not round-trip', async () => {
    const T = await import('../../../scripts/surfaces/emit-mobile-theme.mjs');
    const css = fs.readFileSync(path.join(REPO, 'mobile/global.css'), 'utf8');
    const js = fs.readFileSync(path.join(REPO, 'mobile/theme.rnr.generated.js'), 'utf8');
    const cfg = fs.readFileSync(path.join(REPO, 'mobile/tailwind.config.js'), 'utf8');
    const consts = fs.readFileSync(path.join(REPO, 'mobile/src/constants/parcelSearch.ts'), 'utf8');
    const spec = rj(path.join(REPO, SCHEMA, 'mobile-theme.json'));
    const withSpec = (f: (s: Json) => void): string[] => { const s = structuredClone(spec); f(s); return T.checkTheme(REPO, { specText: JSON.stringify(s) }).lines; };
    expect(T.checkTheme(REPO, { cssText: css.replace('--input: ', '--input:  ') }).lines).toEqual(['GEN-HAND-EDIT mobile/global.css']);
    expect(T.checkTheme(REPO, { jsText: js.replace("card: {", "borderRadius: { lg: '8px' },\n  card: {") }).lines).toEqual(['GEN-HAND-EDIT mobile/theme.rnr.generated.js']);
    expect(T.checkTheme(REPO, { configText: cfg.replace("'report-no': '#b3261e'", "'report-no': '#b3261f'") }).lines).toEqual(['GEN-STALE mobile/global.css', 'GEN-STALE mobile/theme.rnr.generated.js']);
    expect(T.checkTheme(REPO, { constantsText: `import x from 'y';\n${consts}` }).lines).toContain('GEN-SOURCE-IMPORT mobile/src/constants/parcelSearch.ts: the constants file must stay import-free');
    expect(withSpec((s) => { s.roles['--destructive'] = { file: 'mobile/tailwind.config.js', key: 'red-gone' }; })).toContain('GEN-SOURCE --destructive: mobile/tailwind.config.js has no colour key red-gone');
    // task-479 (Daylight theme, PLAN-479-phone-now commit 2): the plant moves to the Daylight control edge, report-field as text on the tile
    // (the old text-muted plant no longer fails on report-tile: 4.56); the source-hex plant moves from red-alert to report-no, the --destructive source.
    expect(withSpec((s) => { s.roles['--muted-foreground'] = { file: 'mobile/tailwind.config.js', key: 'report-field' }; s.contrast.pairs.push({ fg: '--muted-foreground', bg: '--secondary', role: 'text' }); }))
      .toContain('THEME-CONTRAST --muted-foreground/--secondary: 3.62 < 4.5');
    expect(T.toHsl('#f59e0b', 0)).toBe('38 92% 50%');
    expect(T.hslToHex('38 92% 50%')).not.toBe('#f59e0b');
    expect(T.hslToHex(T.toHsl('#f59e0b'))).toBe('#f59e0b');
  });
});

// ---- C-8m / C-9m (MF-35): the mobile half of the closed mapping and the 44 px case ------------------------------------------------------------------
// The binding standard (Spec 126 §11b.2 dated note 2026-11-10, item (5)): component names have one home, bindings.json mapping.<platform>.<archetype>.
// A mobile binding module may render <C/> only where C is bound from ONE object literal named COMPONENTS (const C = COMPONENTS[...]) whose keys equal
// mapping.mobile.<archetype> and whose values are identifiers imported from the vendored Reusables (the vendor dir), React Native core or
// react-native-safe-area-context (the layout parts plan v2 §2.2 names); no intrinsic tag, no createElement/jsx call, no other JSX tag.
// MF-53 (dated 2026-11-11; plan v4 §8 item 1): + react-native-maps, whose own MapView, Polygon and Marker the renderer draws for the map
// projection (S-071). It is a part source here, not a libraries.mobile entry (two Buildo-app files import it; the MF-48 L-1 precedent).
// MF-83 group 2 (dated 2026-11-14; FE-42): + react-native-svg, whose Svg, Polygon and Line the renderer draws for the REPORT lot view (the existing dependency of the Buildo app; the MF-53 precedent).
// task-485 (MF-130, dated 2026-12-10; RR-0922 (3), operator "3y": the phone draws pictures with the Expo image component): + expo-image, whose own Image the
// renderer draws for the option picture and its tiles (an installed dependency, mobile/package.json); prior list ended at react-native-svg.
const MOBILE_PARTS = ['react-native', 'react-native-safe-area-context', 'react-native-maps', 'react-native-svg', 'expo-image'];
// MF-48 (dated 2026-11-11; D-3 a, Spec 126 §11b.4 dated note 2026-11-11): the C-8m HOST LIST. A listed host module's COMPONENTS table equals
// mapping.mobile.<archetype>_HOST, and its values may also come from the packages listed for it here: the app's existing bottom sheet and the one
// shared renderer. Any other package still fails, and no other module may take a part from them.
// task-499 W (MF-114; PLAN-499-v4 section 4 W): + the stage, BuildAnimation (RR-0532 W8 A: the one animation component), drawn by the host for a story lot.
export const MOBILE_HOSTS: Record<string, string[]> = { 'mobile/src/components/surfaces/ReportPageHost.tsx': ['@gorhom/bottom-sheet', '@/components/surfaces/SurfaceRenderer', '@/components/surfaces/BuildAnimation'] };
const fromVendorOrParts = (spec: string, extra: string[] = []): boolean => spec.startsWith('@/vendor/rnr/') || MOBILE_PARTS.includes(spec) || extra.includes(spec);
export const mobileMappingProblems = (text: string, file: string, allowed: string[], hostParts: string[] = []): string[] => {
  const sf = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const out: string[] = [];
  const at = (n: ts.Node): number => sf.getLineAndCharacterOfPosition(n.getStart(sf)).line + 1;
  const fromSpec = new Map<string, string>();
  for (const s of sf.statements) {
    if (!ts.isImportDeclaration(s) || !s.importClause || !ts.isStringLiteral(s.moduleSpecifier)) continue;
    const c = s.importClause;
    if (c.name) fromSpec.set(c.name.text, s.moduleSpecifier.text);
    if (c.namedBindings && ts.isNamedImports(c.namedBindings)) for (const e of c.namedBindings.elements) fromSpec.set(e.name.text, s.moduleSpecifier.text);
  }
  let table: ts.ObjectLiteralExpression | undefined;
  const fromTable = new Set<string>(); // locals bound as COMPONENTS[...] (an element access on the table)
  const scan = (n: ts.Node): void => {
    if (ts.isVariableDeclaration(n) && ts.isIdentifier(n.name) && n.initializer) {
      let init: ts.Expression = n.initializer;
      while (ts.isAsExpression(init) || ts.isParenthesizedExpression(init)) init = init.expression;
      if (n.name.text === 'COMPONENTS' && ts.isObjectLiteralExpression(init)) table = init;
      if (ts.isElementAccessExpression(init) && ts.isIdentifier(init.expression) && init.expression.text === 'COMPONENTS') fromTable.add(n.name.text);
    }
    ts.forEachChild(n, scan);
  };
  scan(sf);
  if (table) {
    const keys: string[] = [];
    for (const p of table.properties) {
      const name = p.name && (ts.isIdentifier(p.name) || ts.isStringLiteral(p.name)) ? p.name.text : '?';
      keys.push(name);
      const value = ts.isShorthandPropertyAssignment(p) ? p.name.text : ts.isPropertyAssignment(p) && ts.isIdentifier(p.initializer) ? p.initializer.text : undefined;
      if (value === undefined || !fromVendorOrParts(fromSpec.get(value) ?? '', hostParts)) out.push(`C-8m ${file}:${at(p)}: COMPONENTS.${name} is not an imported library part`);
    }
    if (JSON.stringify([...keys].sort()) !== JSON.stringify([...allowed].sort())) out.push(`C-8m ${file}: COMPONENTS keys ${JSON.stringify(keys)} differ from mapping.mobile ${JSON.stringify(allowed)}`);
  }
  const visit = (n: ts.Node): void => {
    if (ts.isJsxOpeningElement(n) || ts.isJsxSelfClosingElement(n)) {
      const tag = n.tagName.getText(sf);
      if (/^[a-z]/.test(tag)) out.push(`C-8m ${file}:${at(n)}: intrinsic element <${tag}>`);
      else if (!fromTable.has(tag)) out.push(`C-8m ${file}:${at(n)}: <${tag}> is not rendered through the COMPONENTS table`);
    }
    if (ts.isJsxFragment(n)) out.push(`C-8m ${file}:${at(n)}: a fragment`);
    if (ts.isCallExpression(n)) {
      const e = n.expression;
      const callee = ts.isIdentifier(e) ? e.text : ts.isPropertyAccessExpression(e) ? e.name.text : '';
      if (callee === 'createElement' || callee === 'jsx' || callee === 'jsxs') out.push(`C-8m ${file}:${at(n)}: ${callee}() call`);
    }
    ts.forEachChild(n, visit);
  };
  visit(sf);
  return out;
};

// task-492 C2 (dated 2026-12-03; PLAN-492-v1 fold F5): the SvgXml widening is held to two files by this lock, not by C-8m alone: every file under
// mobile/src and mobile/app that imports SvgXml from react-native-svg, sorted. A planted importer goes red (the case after C-8m).
const SVGXML_IMPORT = /import\s*(?:[\w$]+\s*,\s*)?\{[^}]*\bSvgXml\b[^}]*\}\s*from\s*'react-native-svg'/;
const svgXmlImporters = (root: string, extra: Record<string, string> = {}): string[] => {
  const walkTs = (d: string): string[] => (fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walkTs(path.join(d, e.name)) : /\.tsx?$/.test(e.name) ? [path.join(d, e.name)] : [])) : []);
  const files = [...walkTs(path.join(root, 'mobile/src')), ...walkTs(path.join(root, 'mobile/app'))].map((p) => [path.relative(root, p), fs.readFileSync(p, 'utf8')] as const);
  return [...files, ...Object.entries(extra)].filter(([, t]) => SVGXML_IMPORT.test(t)).map(([p]) => p).sort();
};

// task-485 (MF-130): the modules that import expo-image (the svgXmlImporters form); a planted importer fails the pin above.
const EXPO_IMAGE_IMPORT = /from\s+['"]expo-image['"]/;
const expoImageImporters = (root: string, extra: Record<string, string> = {}): string[] => {
  const walkTs = (d: string): string[] => (fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walkTs(path.join(d, e.name)) : /\.tsx?$/.test(e.name) ? [path.join(d, e.name)] : [])) : []);
  const files = [...walkTs(path.join(root, 'mobile/src')), ...walkTs(path.join(root, 'mobile/app'))].map((p) => [path.relative(root, p), fs.readFileSync(p, 'utf8')] as const);
  return [...files, ...Object.entries(extra)].filter(([, t]) => EXPO_IMAGE_IMPORT.test(t)).map(([p]) => p).sort();
};

describe('C-8m the mobile closed table (MF-35; every element of a mobile binding module comes through COMPONENTS = mapping.mobile)', () => {
  const mods = B.modules.filter((m: Json) => m.platform === 'mobile');
  it('the real tree: the mobile modules render only through a COMPONENTS table equal to mapping.mobile for their archetypes (SEARCH; the renderer SEARCH and LIST); no FlashList', () => {
    console.log(`C-8m: ${mods.length} mobile modules`);
    // task-313 McApp card 1 (dated 2026-11-26): + OpeningBinding.tsx (no JSX) after WallBinding.tsx; found by the pre-commit related run.
    // task-271 McApp card 2 (dated 2026-11-26): + AccountBinding.tsx (no JSX) after OpeningBinding.tsx.
    // task-269 McApp card 3 (dated 2026-11-28; PLAN-269-v6 M2-M5; RR-0535): + TrackedBinding.tsx (no JSX) after AccountBinding.tsx.
    // MF-48 (dated 2026-11-11): + ReportBinding.tsx (no JSX) and the host ReportPageHost.tsx (its own table, mapping.mobile.REPORT_HOST, host list). MF-53: + LotMapBinding.tsx (no JSX).
    expect(mods.map((m: Json) => m.path)).toEqual(['mobile/src/components/surfaces/SurfaceRenderer.tsx', 'mobile/src/components/surfaces/SearchBinding.tsx', 'mobile/src/components/surfaces/LotMapBinding.tsx', 'mobile/src/components/surfaces/SemiQuestionBinding.tsx', 'mobile/src/components/surfaces/PageTableBinding.tsx', 'mobile/src/components/surfaces/WallBinding.tsx', 'mobile/src/components/surfaces/OpeningBinding.tsx', 'mobile/src/components/surfaces/AccountBinding.tsx', 'mobile/src/components/surfaces/TrackedBinding.tsx', 'mobile/src/components/surfaces/ReportBinding.tsx', 'mobile/src/components/surfaces/ReportPageHost.tsx', 'mobile/src/components/surfaces/BuildAnimation.tsx']); // task-492 C2 (dated 2026-12-03; fold F7): + BuildAnimation.tsx (its own COMPONENTS table, mapping.mobile.REPORT) // SEARCHFIX.4 (task-452, dated 2026-11-24): + WallBinding.tsx (no JSX)
    for (const m of mods) {
      const host = MOBILE_HOSTS[m.path];
      const allowed = [...new Set<string>(m.archetypes.flatMap((a: string) => B.mapping.mobile[host ? `${a}_HOST` : a] ?? []))];
      expect([m.path, mobileMappingProblems(fs.readFileSync(path.join(REPO, m.path), 'utf8'), m.path, allowed, host)]).toEqual([m.path, []]);
    }
    expect(Object.keys(MOBILE_HOSTS).every((p) => mods.some((m: Json) => m.path === p))).toBe(true);
    expect(B.mapping.mobile.SEARCH).not.toContain('FlashList');
    // MF-48 OUTPUT fold RG R5: the renderer's REPORT list is a subset of its SEARCH parts (so its COMPONENTS table is unchanged), and no FlashList.
    // MF-83 group 2 (dated 2026-11-14; FE-42): the REPORT list adds exactly react-native-svg's three parts (the lot view); the table gains them.
    // task-492 C2 (dated 2026-12-03; PLAN-492-v1 folds F5 and F7; RR-0708, the orchestrator's reading of "yes to all."): + SvgXml, the loading animation's
    // engine strings (prior pin ['Svg', 'SvgPolygon', 'SvgLine']). SvgXml is imported only by the stage and the shared renderer (the lock below).
    // task-485 (MF-130, dated 2026-12-10; RR-0922 (3)): + Image, expo-image's part (prior pin ended at 'SvgXml'). Its importers are exactly the shared renderer and the
    // stage, which lists it only (C-8m: its table equals mapping.mobile.REPORT; orchestrator decision 2026-12-10 "task-485 Files line, BuildAnimation.tsx", basis RR-0570).
    expect((B.mapping.mobile.REPORT as string[]).filter((c) => !B.mapping.mobile.SEARCH.includes(c))).toEqual(['Svg', 'SvgPolygon', 'SvgLine', 'SvgXml', 'Image']);
    expect(svgXmlImporters(REPO)).toEqual(['mobile/src/components/surfaces/BuildAnimation.tsx', 'mobile/src/components/surfaces/SurfaceRenderer.tsx']);
    expect(expoImageImporters(REPO)).toEqual(['mobile/src/components/surfaces/BuildAnimation.tsx', 'mobile/src/components/surfaces/SurfaceRenderer.tsx']);
    expect(B.mapping.mobile.REPORT).not.toContain('FlashList');
    // MF-53: the LIST table adds exactly react-native-maps' three parts to the SEARCH parts it reuses, and no FlashList.
    // task-269 McApp card 3 (dated 2026-11-28; PLAN-269-v6 M2-M5; RR-0535): + Svg, SvgPolygon and SvgLine (the report mark and the empty page's drawing; prior pin ['MapView', 'Polygon', 'Marker']).
    expect((B.mapping.mobile.LIST as string[]).filter((c) => !B.mapping.mobile.SEARCH.includes(c))).toEqual(['MapView', 'Polygon', 'Marker', 'Svg', 'SvgPolygon', 'SvgLine']);
    expect(B.mapping.mobile.LIST).not.toContain('FlashList');
  });
  it('task-492 RED (in memory): a third file importing SvgXml breaks the two-file lock', () => {
    expect(svgXmlImporters(REPO, { 'mobile/src/components/Planted.tsx': "import { SvgXml } from 'react-native-svg';" })).toContain('mobile/src/components/Planted.tsx');
  });
  it('task-485 RED (in memory): a third file importing expo-image breaks the two-file lock', () => {
    expect(expoImageImporters(REPO, { 'mobile/src/components/Planted.tsx': "import { Image } from 'expo-image';" })).toContain('mobile/src/components/Planted.tsx');
  });
  it('MF-53 RED (in memory): a map part taken from any other package is not an imported library part', () => {
    const real = fs.readFileSync(path.join(REPO, 'mobile/src/components/surfaces/SurfaceRenderer.tsx'), 'utf8');
    const allowed = [...new Set<string>(['SEARCH', 'REPORT', 'LIST'].flatMap((a) => B.mapping.mobile[a] as string[]))];
    expect(mobileMappingProblems(real, 'r.tsx', allowed)).toEqual([]);
    const other = real.replace("from 'react-native-maps';", "from '@/components/map/HandMap';");
    expect(mobileMappingProblems(other, 'r.tsx', allowed).filter((l) => l.includes('is not an imported library part')).map((l) => l.replace(/:\d+:/, ':'))).toEqual([
      'C-8m r.tsx: COMPONENTS.MapView is not an imported library part', 'C-8m r.tsx: COMPONENTS.Polygon is not an imported library part', 'C-8m r.tsx: COMPONENTS.Marker is not an imported library part',
    ]);
  });
  it('every component a converted mobile golden names is in mapping.mobile for its archetype', () => {
    const conv = rj(path.join(REPO, SCHEMA, 'converted-surfaces.json')).converted as string[];
    let n = 0;
    for (const id of conv) {
      const dir = path.join(REPO, 'src/tests/fixtures/surfaces', id);
      for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.mobile.json'))) {
        const walkC = (o: Json): string[] => [o.component, ...((o.children ?? []) as Json[]).filter((c) => c && typeof c === 'object' && 'component' in c).flatMap(walkC)];
        const names = walkC(rj(path.join(dir, f)).props);
        n += names.length;
        // MF-53 (CR F-2): the surface's own archetype table (SEARCH for the search page, LIST for the map page).
        const archetype = (DESCRIPTORS.get(id) as Json).identity.archetype as string;
        expect([f, names.filter((c) => !(B.mapping.mobile[archetype] as string[]).includes(c))]).toEqual([f, []]);
      }
    }
    expect(n).toBeGreaterThan(0);
  });
  it('MF-48 RED (in memory): the host list admits only its listed packages, and only for the listed host', () => {
    const host = MOBILE_HOSTS['mobile/src/components/surfaces/ReportPageHost.tsx'] as string[];
    const real = fs.readFileSync(path.join(REPO, 'mobile/src/components/surfaces/ReportPageHost.tsx'), 'utf8');
    const allowed = B.mapping.mobile.REPORT_HOST as string[];
    expect(mobileMappingProblems(real, 'h.tsx', allowed, host)).toEqual([]);
    const other = real.replace("from '@gorhom/bottom-sheet';", "from 'react-native-modal';");
    const at = real.split('\n').findIndex((l) => l.startsWith('const COMPONENTS = ')) + 1; // the table line, read from the file (no pinned line number)
    expect(mobileMappingProblems(other, 'h.tsx', allowed, host)).toEqual([
      `C-8m h.tsx:${at}: COMPONENTS.BottomSheet is not an imported library part`,
      `C-8m h.tsx:${at}: COMPONENTS.BottomSheetView is not an imported library part`,
      `C-8m h.tsx:${at}: COMPONENTS.BottomSheetScrollView is not an imported library part`, // task-521 (MF-126, dated 2026-12-08): the options sheet's scroll
      `C-8m h.tsx:${at}: COMPONENTS.BottomSheetBackdrop is not an imported library part`,
    ]);
    // task-521 (MF-126, dated 2026-12-08): + BottomSheetScrollView, the options sheet's scrolling list (objection ruling E1), 5 -> 6; prior pin 5.
    expect(mobileMappingProblems(real, 'h.tsx', allowed).filter((l) => l.includes('is not an imported library part')).length).toBe(6); // task-499 W: + BuildAnimation (prior: 4)
    expect(allowed).toContain('BuildAnimation'); // task-499 W: REPORT_HOST names the stage
  });
  it('RED: a hand-built Row, an intrinsic <view>, a fragment, createElement, a table entry from a hand-built file, a table missing a mapped key', () => {
    const src = [
      "import * as React from 'react';", "import { View } from 'react-native';", "import { Card } from './Card';",
      'export const COMPONENTS = { View, Card };', 'const Row = () => null;',
      'export function R({ n }: { n: string }) {', '  const C = COMPONENTS[n as "View"];', '  return (<C><Row /><view /><>{React.createElement(View)}</></C>);', '}', '',
    ].join('\n');
    expect(mobileMappingProblems(src, 'r.tsx', ['View', 'Text'])).toEqual([
      'C-8m r.tsx:4: COMPONENTS.Card is not an imported library part',
      'C-8m r.tsx: COMPONENTS keys ["View","Card"] differ from mapping.mobile ["View","Text"]',
      'C-8m r.tsx:8: <Row> is not rendered through the COMPONENTS table',
      'C-8m r.tsx:8: intrinsic element <view>',
      'C-8m r.tsx:8: a fragment',
      'C-8m r.tsx:8: createElement() call',
    ]);
  });
});

/** C-9m: every mobile golden node whose component is in touch_targets.mobile carries exactly one min-h- token, and it is a listed one. */
export const mobileTouchProblems = (tree: Json, at: string, sizes: Record<string, string[]>): { n: number; lines: string[] } => {
  const lines: string[] = [];
  let n = 0;
  const walkT = (o: Json, p: string): void => {
    if (sizes[o.component]) {
      n += 1;
      const tk = String(o.props?.className ?? '').split(/\s+/).filter(Boolean);
      const mins = tk.filter((x) => /(^|:)min-h-/.test(x));
      if (mins.length !== 1 || !sizes[o.component]!.includes(mins[0]!)) lines.push(`C-9m ${p}: ${o.component} ${JSON.stringify(mins)} (needs exactly one of ${sizes[o.component]!.join('|')})`);
    }
    ((o.children ?? []) as Json[]).forEach((c, i) => { if (c && typeof c === 'object' && 'component' in c) walkT(c, `${p}/children/${i}`); });
  };
  walkT(tree, at);
  return { n, lines };
};

describe('C-9m the mobile 44 px case (MF-35; min-h-[44px] or another listed size of at least 44 px, because NativeWind rem is 14 here and min-h-11 is 38.5 px)', () => {
  it('the real tree: every Button and Input of every converted mobile golden carries exactly one min-h- token and it is on the touch_targets.mobile list', () => {
    // Dated 2026-11-19 (task-353 SUITE.FIX-2): the Button list is min-h-[44px] and min-h-[48px] (the semi page, task-319, RR-0309 :1199; orchestrator decision MORNING-DECISIONS.md:1227); Input stays min-h-[44px] only.
    const conv = rj(path.join(REPO, SCHEMA, 'converted-surfaces.json')).converted as string[];
    let n = 0;
    for (const id of conv) {
      const dir = path.join(REPO, 'src/tests/fixtures/surfaces', id);
      for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.mobile.json'))) {
        const r = mobileTouchProblems(rj(path.join(dir, f)).props, `${id}/${f}`, B.touch_targets.mobile);
        n += r.n;
        expect(r.lines).toEqual([]);
      }
    }
    console.log(`C-9m: ${n} sized nodes`);
    expect(n).toBeGreaterThan(0);
  });
  it('RED: a chip without min-h-[44px], min-h-11, min-h-[44px] with sm:min-h-8, and sizes not on the list (40, 46 px; 48 px on an Input); the listed 48 px Button passes', () => {
    const tree = { component: 'View', props: {}, children: [
      { component: 'Button', props: { className: 'rounded-full px-3' }, children: [] },
      { component: 'Button', props: { className: 'min-h-11' }, children: [] },
      { component: 'Input', props: { className: 'min-h-[44px] sm:min-h-8' }, children: [] },
      { component: 'Input', props: { className: 'flex-1 min-h-[44px]' }, children: [] },
      { component: 'Button', props: { className: 'mt-6 min-h-[48px] w-full' }, children: [] },
      { component: 'Button', props: { className: 'min-h-[46px]' }, children: [] },
      { component: 'Button', props: { className: 'min-h-[40px]' }, children: [] },
      { component: 'Input', props: { className: 'min-h-[48px]' }, children: [] },
    ] };
    expect(mobileTouchProblems(tree, 'g', B.touch_targets.mobile)).toEqual({ n: 8, lines: [
      'C-9m g/children/0: Button [] (needs exactly one of min-h-[44px]|min-h-[48px])',
      'C-9m g/children/1: Button ["min-h-11"] (needs exactly one of min-h-[44px]|min-h-[48px])',
      'C-9m g/children/2: Input ["min-h-[44px]","sm:min-h-8"] (needs exactly one of min-h-[44px])',
      'C-9m g/children/5: Button ["min-h-[46px]"] (needs exactly one of min-h-[44px]|min-h-[48px])',
      'C-9m g/children/6: Button ["min-h-[40px]"] (needs exactly one of min-h-[44px]|min-h-[48px])',
      'C-9m g/children/7: Input ["min-h-[48px]"] (needs exactly one of min-h-[44px])',
    ] });
  });
});

// ---- C-12 (task-384 STD.REPORT-OWN; dated 2026-11-20) ---------------------------------------------------------------------------------------------
// The web report renderer files have a census owner (R-13), are listed web REPORT modules of bindings.json (C-3 needs their root to be a frontend glob in
// mcbylaws/protected-paths.json), and are judged by C-2b and C-8 with the structural findings pinned (REPORT_RENDERER_PIN). Outside C-9: it judges golden nodes.
const REPORT_FILES = Object.keys(REPORT_RENDERER_PIN);
const isDisplayText = (line: string): boolean => /: (JSX text|string child) "/.test(line) && !/: string child "\s*"$/.test(line); // a blank spacer child is structural
/** The listing: exactly the three files are web REPORT modules, owned by binding_web_report, which is promoted. */
export const reportListingProblems = (b: Json): string[] => {
  const out: string[] = [];
  const listed = (b.modules as Json[]).filter((m) => m.platform === 'web' && m.archetypes.includes('REPORT')).map((m) => m.path);
  if (JSON.stringify(listed) !== JSON.stringify(REPORT_FILES)) out.push(`C-12 listed web REPORT modules ${JSON.stringify(listed)}, expected ${JSON.stringify(REPORT_FILES)}`);
  for (const m of (b.modules as Json[]).filter((x) => REPORT_FILES.includes(x.path))) if (m.owner !== 'binding_web_report') out.push(`C-12 ${m.path}: owner ${m.owner}, expected binding_web_report`);
  if (!(b.promoted_entries as string[]).includes('binding_web_report')) out.push('C-12 binding_web_report is not a promoted entry');
  return out;
};
/** C-2b and C-8 on the renderer files: display text is 0; the structural counts equal the pin exactly (both directions). */
export const reportRendererProblems = (texts: Record<string, string>, pin: Json = REPORT_RENDERER_PIN): string[] => {
  const out: string[] = [];
  for (const [f, want] of Object.entries(pin)) {
    const text = texts[f];
    if (text === undefined) { out.push(`C-12 ${f}: not read`); continue; }
    const c2b = textProblems(text, f, B.non_display_keys);
    for (const l of c2b.filter(isDisplayText)) out.push(l);
    const got = { 'C-2b': c2b.filter((l) => !isDisplayText(l)).length, 'C-8': mappingProblems(text, f, [], B.libraries.web, {}).length };
    for (const k of ['C-2b', 'C-8'] as const) if (got[k] !== want[k]) out.push(`C-12 ${f}: ${k} structural findings ${got[k]}, pinned ${want[k]} (${got[k] > want[k] ? 'a new finding' : 'fewer: lower the pin'})`);
  }
  return out;
};
describe('C-12 the web report renderer files have a census owner and are judged by C-2b and C-8 (Spec 126 section 11b.1: kept as a component, not converted)', () => {
  const realTexts = (): Record<string, string> => Object.fromEntries(REPORT_FILES.map((f) => [f, fs.readFileSync(path.join(REPO, f), 'utf8')]));
  const rootsTexts = ['src/tests/surface-registry.infra.test.ts', 'scripts/violations/generate-surface-registry.mjs'].map((p) => fs.readFileSync(path.join(REPO, p), 'utf8'));
  it('the census entry owns exactly the three files, its descriptor file is byte-equal to it, and no other surface owns them', () => {
    const shard = rj(path.join(REPO, SCHEMA, 'census/web-product.json')) as Json[];
    const entry = shard.find((r) => r.identity.id === 'binding_web_report');
    expect(entry).toBeDefined();
    expect(entry?.identity.owns.components).toEqual(REPORT_FILES);
    expect(entry?.programme.scope).toBe('platform_shared');
    const file = path.join(REPO, 'scripts/surfaces/platform_shared/F14/surfaces/binding_web_report.descriptor.json');
    expect(fs.readFileSync(file, 'utf8')).toBe(`${JSON.stringify(entry, null, 2)}\n`);
    for (const d of DESCRIPTORS.values()) if (d.identity.id !== 'binding_web_report') expect([d.identity.id, (d.identity.owns?.components ?? []).filter((c: string) => REPORT_FILES.includes(c))]).toEqual([d.identity.id, []]);
  });
  it('the real tree: the three files are the listed web REPORT modules, bindings.json is clean, and src/components/report/ is a frontend glob', () => {
    expect(reportListingProblems(B)).toEqual([]);
    expect(bindingsProblems({ b: B, exists: (p) => fs.existsSync(path.join(REPO, p)), descriptor: realDescriptor, policy: POLICY, rootsTexts, converted: B_CONVERTED })).toEqual([]);
    expect(isFrontend(POLICY, 'src/components/report/ReportPage.tsx')).toBe(true);
    expect(B.module_roots).toContain('src/components/report/');
    expect(B.mapping.web.REPORT).toBeUndefined(); // the renderer is not a library binding
  });
  it('the real tree: C-2b and C-8 judge the three files; display text is 0 and the structural counts equal the pin', () => {
    expect(reportRendererProblems(realTexts())).toEqual([]);
  });
  it('RED (in memory): a file dropped from modules, a wrong owner, an extra file and a missing promoted entry fail the listing; the real listing is the control', () => {
    expect(reportListingProblems(B)).toEqual([]);
    const edit = (f: (b: Json) => void): Json => { const b = structuredClone(B); f(b); return b; };
    expect(reportListingProblems(edit((b) => { b.modules = b.modules.filter((m: Json) => m.path !== REPORT_FILES[1]); }))).toHaveLength(1);
    expect(reportListingProblems(edit((b) => { b.modules.find((m: Json) => m.path === REPORT_FILES[0]).owner = 'binding_web_static'; }))).toEqual(['C-12 src/components/report/ReportPage.tsx: owner binding_web_static, expected binding_web_report']);
    expect(reportListingProblems(edit((b) => { b.modules.push({ path: 'src/components/report/Extra.tsx', platform: 'web', archetypes: ['REPORT'], owner: 'binding_web_report', exports: ['X'] }); }))).toHaveLength(1);
    expect(reportListingProblems(edit((b) => { b.promoted_entries = b.promoted_entries.filter((e: string) => e !== 'binding_web_report'); }))).toEqual(['C-12 binding_web_report is not a promoted entry']);
  });
  it('RED (in memory): planted display text, a new intrinsic element, a fixed finding and a missing file each fail; the real texts are the control', () => {
    const texts = realTexts();
    expect(reportRendererProblems(texts)).toEqual([]);
    const view = REPORT_FILES[1] as string;
    const planted = { ...texts, [view]: `${texts[view]}\nexport const Planted = () => <p>Hello</p>;\n` };
    const got = reportRendererProblems(planted);
    expect(got.some((l) => /JSX text "Hello"/.test(l))).toBe(true);
    expect(got.some((l) => /C-8 structural findings 42, pinned 41 \(a new finding\)/.test(l))).toBe(true);
    expect(reportRendererProblems(texts, { ...REPORT_RENDERER_PIN, [view]: { 'C-2b': 14, 'C-8': 41 } })).toEqual([`C-12 ${view}: C-2b structural findings 13, pinned 14 (fewer: lower the pin)`]);
    expect(reportRendererProblems({ ...texts, [view]: undefined as unknown as string })).toEqual([`C-12 ${view}: not read`]);
  });
});

// ---- C-10 FIX.CONFIG-BOUNDS (task-395): the page settings are registered logic variables --------------------------------------------------------------
// Spec 128 Rule 3: every debounce, page size, stale time and rate limit is a registered logic variable with bounds and an on_invalid posture. Operator, verbatim,
// 2026-11-20: "yes follow the rules register them." (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1494). The six settings are rows maxbld_page_<key> in the seed; a surface
// declares each in config.logic_variables (the schema's existing field); the generator resolves the slice number from the row and refuses a mismatch or an out-of-range value.
// task-454 SEARCHFIX.6 (same ruling and rule): the candidate cap and the recent-search count join them (eight keys), and the server's search limits are rows read
// by readSearchSettings; the generator emits a 0 the schema allows (L4) and its --write removes a stray file (L8); every page setting says when the phone takes it (S2).
// task-484 the footer date commit (dated 2026-12-01; RR-0661 Q2, RR-0664): the report footer G2 part becomes a value (the lot's by-law results date); no pin here moves
// (surface-validate --check unchanged: 148 goldens, 674 strings); this file is staged so the commit's related run reaches its report checks.
/** task-454: a tmp copy of what the mobile generator reads and writes (its inputs and its two output dirs), so a test may plant files and run --write. */
const emitCopy = (): string => {
  const root = tmp();
  for (const rel of ['scripts/surfaces', 'scripts/seeds/logic_variables.json', 'src/tests/fixtures/surfaces', 'mobile/src/generated/surfaces', 'mobile/__tests__/fixtures/surfaces']) {
    fs.cpSync(path.join(REPO, rel), path.join(root, rel), { recursive: true });
  }
  return root;
};
describe('C-10 page settings are registered logic variables: declared, resolved from the seed row, refused when absent or wrong', () => {
  const KEYS = ['debounce_ms', 'min_query_len', 'continue_wait_ms', 'entitlement_stale_ms', 'lookup_retry_max', 'lookup_stale_ms', 'candidate_cap', 'recent_max'];
  /** The posture of each key: the cap is fail (the server reads the same row and fails closed), every other page setting clamps. */
  const POSTURE: Record<string, string> = { candidate_cap: 'fail' };
  const posture = (k: string): string => POSTURE[k] ?? 'clamp';
  const SEED: Json = rj(path.join(REPO, 'scripts/seeds/logic_variables.json'));
  const E = EMIT as Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- the emitter is an untyped .mjs
  const name = (k: string): string => `maxbld_page_${k}`;
  const v = (d: Json): string => validateDescriptor(d).errors.join('\n');
  const search = (): Json => convert('SEARCH');
  const entry = (k: string, over: Json = {}): Json => ({ name: name(k), min: SEED[name(k)].min, max: SEED[name(k)].max, on_invalid: 'clamp', why: 'x', ...over });
  const read = (rel: string): Json => rj(path.join(REPO, rel));
  const SEARCH_D = 'scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_search.descriptor.json';
  const SEMI_D = 'scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_semi_question.descriptor.json';

  it('the seed holds the eight rows in the registry form (value, number type, min, max, a description stating on_invalid, an admin group), values unchanged', () => {
    const want: Record<string, [number, number, number]> = { debounce_ms: [400, 400, 5000], min_query_len: [3, 3, 120], continue_wait_ms: [60000, 1000, 600000], entitlement_stale_ms: [0, 0, 600000], lookup_retry_max: [3, 0, 10], lookup_stale_ms: [60000, 0, 600000], candidate_cap: [10, 10, 50], recent_max: [3, 0, 10] };
    for (const k of KEYS) {
      const r = SEED[name(k)];
      expect([k, r?.default, r?.min, r?.max, r?.type]).toEqual([k, ...(want[k] as [number, number, number]), 'number'].flat());
      expect([k, r.default >= r.min && r.default <= r.max, new RegExp(`on_invalid is ${posture(k)}`).test(r.description), typeof r.admin?.group]).toEqual([k, true, true, 'string']);
      expect([k, /lane proposal/i.test(r.description)]).toEqual([k, false]);
    }
  });
  it('task-454: the server search limits are seed rows with bounds and the fail posture, values unchanged (60, 30, 30 a minute; 500 ms), group Parcel Lookup', () => {
    const want: Record<string, [number, number, number]> = { parcel_lookup_search_per_min: [60, 1, 600], parcel_lookup_detail_per_min: [30, 1, 300], parcel_entitlement_read_per_min: [30, 1, 300], parcel_lookup_slow_query_ms: [500, 50, 10000] };
    for (const [k, w] of Object.entries(want)) {
      const r = SEED[k];
      expect([k, r?.default, r?.min, r?.max, r?.type, r?.admin?.group]).toEqual([k, ...w, 'number', 'Parcel Lookup']);
      expect([k, /on_invalid is fail/.test(r.description), /task-454/.test(r.description), /MORNING-DECISIONS\.md:1494/.test(r.description), /NO SOURCE for the range/.test(r.description)]).toEqual([k, true, true, true, true]);
    }
    expect(SEED[name('candidate_cap')].admin.group).toBe('Parcel Lookup');
    expect(SEED[name('recent_max')].admin.group).toBe('Parcel Lookup');
  });
  it('task-454 S2: every page setting says the phone takes a change at the next app build; the cap also says the server reads it at every lookup', () => {
    for (const k of KEYS) expect([k, /next app build/.test(SEED[name(k)]?.description ?? '')]).toEqual([k, true]);
    expect(SEED[name('candidate_cap')].description).toMatch(/the server reads it at every lookup; the phone takes it at the next app build/);
  });
  it('task-454: the code types none of the search limits (named forms; the values are locked by the non-default row tests) and each file reads its setting', () => {
    const strip = (rel: string): string => fs.readFileSync(path.join(REPO, rel), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    const TYPED = /LIMIT_PER_MIN|SLOW_QUERY_MS|limit:\s*\d|LIMIT 1[01]\b|slice\(0, 10\)|[>=]=? 10\b|SEARCH_CANDIDATE_LIMIT\s*=\s*\d|SEARCH_RECENT_MAX/;
    const MUST: Record<string, string[]> = {
      'src/app/api/parcels/lookup/route.ts': ['readSearchSettings(pool)'],
      'src/app/api/parcels/entitlement/route.ts': ['readSearchSettings(pool)'],
      'src/app/api/admin/parcels/lookup/route.ts': ['readSearchSettings(pool)'],
      'src/lib/admin/parcel-lookup.ts': ['readSearchSettings', 'UNLINKED_PROBE_ROWS'],
      'mobile/src/components/surfaces/SearchBinding.tsx': ["sliceNumber(SEARCH_SLICE, 'candidate_cap')"],
      'mobile/src/constants/parcelSearch.ts': [],
      'mobile/src/store/recentSearchesStore.ts': ["sliceNumber(searchSlice, 'recent_max')"],
    };
    for (const [rel, must] of Object.entries(MUST)) {
      const src = strip(rel);
      expect([rel, TYPED.exec(src)?.[0] ?? null]).toEqual([rel, null]);
      for (const m of must) expect([rel, m, src.includes(m)]).toEqual([rel, m, true]);
    }
    // RED plant: each named form is caught.
    for (const plant of ['const SEARCH_LIMIT_PER_MIN = 60;', 'const SLOW_QUERY_MS = 500;', '{ key, limit: 30, windowSec }', 'ORDER BY parcel_id LIMIT 11', 'rows.slice(0, 10)', 'if (rows.length >= 10)', 'export const SEARCH_CANDIDATE_LIMIT = 10;', 'SEARCH_RECENT_MAX']) {
      expect([plant, TYPED.test(plant)]).toEqual([plant, true]);
    }
  });
  it('min_query_len 3 to 120 is the server range: parity with src/app/api/parcels/lookup/types.ts:42', () => {
    const line = fs.readFileSync(path.join(REPO, 'src/app/api/parcels/lookup/types.ts'), 'utf8').split('\n').find((l) => /^\s*q: z\.string\(\)/.test(l)) ?? '';
    expect([Number(/\.min\((\d+)/.exec(line)?.[1]), Number(/\.max\((\d+)/.exec(line)?.[1])]).toEqual([SEED[name('min_query_len')].min, SEED[name('min_query_len')].max]);
  });
  it('the surfaces declare each setting in config.logic_variables, with the seed row\'s min and max and the descriptor value equal to the row default; no config.bounds exists', () => {
    const s = read(SEARCH_D); const m = read(SEMI_D);
    const names = (d: Json): string[] => d.config.logic_variables.map((e: Json) => e.name);
    expect(['debounce_ms', 'min_query_len', 'entitlement_stale_ms', 'lookup_retry_max', 'lookup_stale_ms', 'candidate_cap', 'recent_max'].every((k) => names(s).includes(name(k)))).toBe(true);
    expect(names(m)).toContain(name('continue_wait_ms'));
    expect([s.config.answer, m.config.answer]).toEqual(['logic_variables', 'logic_variables']);
    for (const [d, ks] of [[s, ['debounce_ms', 'min_query_len', 'entitlement_stale_ms', 'lookup_retry_max', 'lookup_stale_ms', 'candidate_cap', 'recent_max']], [m, ['continue_wait_ms']]] as [Json, string[]][]) {
      for (const k of ks) {
        const e = d.config.logic_variables.find((x: Json) => x.name === name(k));
        expect([k, e?.min, e?.max, e?.on_invalid, d.config[k]]).toEqual([k, SEED[name(k)]?.min, SEED[name(k)]?.max, posture(k), SEED[name(k)]?.default]);
      }
      expect(d.config.bounds).toBeUndefined();
    }
    expect(read(`${SCHEMA}/surface.schema.json`).properties.config.properties.bounds).toBeUndefined();
  });
  it('RED: a number with no config.logic_variables entry for its row, an entry for another name, or an entry without min, max or on_invalid, is refused by the one validator', () => {
    for (const k of ['debounce_ms', 'min_query_len', 'entitlement_stale_ms', 'lookup_retry_max', 'lookup_stale_ms']) {
      const d = search(); d.config.logic_variables = d.config.logic_variables.filter((e: Json) => e.name !== name(k));
      expect([k, /logic_variables/.test(v(d))]).toEqual([k, true]);
    }
    const wrong = search(); wrong.config.logic_variables[0].name = 'some_other_variable'; expect(v(wrong)).toMatch(/logic_variables/);
    for (const field of ['min', 'max', 'on_invalid']) {
      const d = search(); delete d.config.logic_variables.find((e: Json) => e.name === name('debounce_ms'))[field]; expect([field, v(d).length > 0]).toEqual([field, true]);
    }
    const none = search(); delete none.config.logic_variables; expect(v(none)).toMatch(/logic_variables/);
  });
  it('a 0 on debounce_ms or min_query_len needs no entry (a binding module has no such setting); UNRESEARCHED needs none; every other 0 does', () => {
    const z = search(); z.config.debounce_ms = 0; z.config.min_query_len = 0; z.config.logic_variables = z.config.logic_variables.filter((e: Json) => !/debounce|min_query/.test(e.name)); expect(v(z)).toBe('');
    const u = search(); u.config.lookup_stale_ms = 'UNRESEARCHED'; u.config.logic_variables = u.config.logic_variables.filter((e: Json) => e.name !== name('lookup_stale_ms')); expect(v(u)).toBe('');
    const e0 = search(); e0.config.entitlement_stale_ms = 0; e0.config.logic_variables = e0.config.logic_variables.filter((e: Json) => e.name !== name('entitlement_stale_ms')); expect(v(e0)).toMatch(/logic_variables/);
  });
  it('every number-typed property a config may hold has its rule, naming the registered variable the generator uses (schema and emitter agree)', () => {
    const cfg: Json = read(`${SCHEMA}/surface.schema.json`).properties.config;
    const numberKeys = Object.entries(cfg.properties as Json).filter(([, p]) => JSON.stringify(p).includes('"integer"')).map(([k]) => k).sort();
    expect(numberKeys).toEqual([...KEYS].sort());
    expect(Object.keys(E.PAGE_SETTINGS).sort()).toEqual([...KEYS].sort());
    for (const k of numberKeys) {
      const rule = (cfg.allOf as Json[]).find((r) => r.if?.required?.[0] === k);
      expect([k, rule?.then?.properties?.logic_variables?.contains?.properties?.name?.const, E.PAGE_SETTINGS[k], k && SEED[name(k)] !== undefined]).toEqual([k, name(k), name(k), true]);
    }
  });
  it('the generator resolves each bound from the seed row and refuses, by key name: no entry, an absent row, a min or max that differs, a value that is not the row default, a value outside the bounds, on_invalid default', () => {
    const seed = { [name('debounce_ms')]: { default: 400, min: 400, max: 5000, type: 'number' } };
    const ok = [entry('debounce_ms', { min: 400, max: 5000 })];
    expect(typeof E.pageSettingBounds).toBe('function');
    expect(E.pageSettingBounds({ debounce_ms: 400 }, ok, seed)).toEqual({ bounds: { debounce_ms: { min: 400, max: 5000, on_invalid: 'clamp' } }, problems: [] });
    const p = (config: Json, entries: Json[] | undefined, s: Json = seed): string[] => E.pageSettingBounds(config, entries, s).problems;
    expect(p({ debounce_ms: 400 }, [])).toEqual([`config.debounce_ms: no config.logic_variables entry named ${name('debounce_ms')}`]);
    expect(p({ debounce_ms: 400 }, ok, {})).toEqual([`config.debounce_ms: seed row ${name('debounce_ms')} is absent or not a bounded number`]);
    expect(p({ debounce_ms: 400 }, [entry('debounce_ms', { min: 0, max: 5000 })])).toEqual([`config.debounce_ms: the descriptor bounds 0 to 5000 differ from seed row ${name('debounce_ms')} (400 to 5000)`]);
    expect(p({ debounce_ms: 401 }, ok)).toEqual([`config.debounce_ms: 401 differs from the seed default 400 of ${name('debounce_ms')}`]);
    expect(p({ debounce_ms: 400 }, [entry('debounce_ms', { min: 400, max: 5000, on_invalid: 'default' })])).toEqual(['config.debounce_ms: on_invalid must be fail or clamp']);
    expect(p({ debounce_ms: 6000 }, ok, { [name('debounce_ms')]: { default: 6000, min: 400, max: 5000 } })).toEqual(['config.debounce_ms: 6000 is outside its bounds 400 to 5000']);
  });
  it('task-454 L4: a 0 the schema allows (debounce_ms, min_query_len) needs no entry and is emitted with no bounds; a 0 on any other key still needs its entry', () => {
    expect(E.pageSettingBounds({ debounce_ms: 0, min_query_len: 0 }, [], {})).toEqual({ bounds: {}, problems: [] });
    expect(E.pageSettingBounds({ entitlement_stale_ms: 0 }, [], {}).problems).toEqual([`config.entitlement_stale_ms: no config.logic_variables entry named ${name('entitlement_stale_ms')}`]);
    expect(E.pageSettingBounds({ debounce_ms: 1 }, [], {}).problems).toEqual([`config.debounce_ms: no config.logic_variables entry named ${name('debounce_ms')}`]);
    const root = emitCopy();
    const rel = SEARCH_D;
    const d = rj(path.join(root, rel));
    d.config.debounce_ms = 0;
    d.config.logic_variables = d.config.logic_variables.filter((e: Json) => e.name !== name('debounce_ms'));
    put(root, rel, JSON.stringify(d, null, 2));
    const slice = JSON.parse(E.buildOutputs(root).get('mobile/src/generated/surfaces/mobile_parcel_search.json'));
    expect([slice.config.debounce_ms, slice.bounds.debounce_ms]).toEqual([0, undefined]);
  });
  it('task-454 L8: --write removes a stray file of a generated dir and leaves its README, the golden copies and every owned slice', () => {
    const root = emitCopy();
    put(root, 'mobile/src/generated/surfaces/x.json', '{}\n');
    put(root, 'mobile/src/generated/surfaces/README.md', 'readme\n');
    expect(E.checkOutputs(root)).toContain('GEN-STRAY mobile/src/generated/surfaces/x.json');
    expect(typeof E.writeOutputs).toBe('function');
    E.writeOutputs(root);
    expect(fs.existsSync(path.join(root, 'mobile/src/generated/surfaces/x.json'))).toBe(false);
    expect(fs.existsSync(path.join(root, 'mobile/src/generated/surfaces/README.md'))).toBe(true);
    for (const rel of E.buildOutputs(root).keys()) expect([rel, fs.existsSync(path.join(root, rel))]).toEqual([rel, true]);
    expect(E.checkOutputs(root)).toEqual([]);
  });
  it('task-454 L8: the generator comments say where the bounds come from: min and max from the seed row, on_invalid from the descriptor entry', () => {
    const emit = fs.readFileSync(path.join(REPO, 'scripts/surfaces/emit-mobile-surfaces.mjs'), 'utf8');
    const reader = fs.readFileSync(path.join(REPO, 'mobile/src/lib/sliceConfig.ts'), 'utf8');
    expect([emit.includes('(or on_invalid differs from the row)'), reader.includes('copied from its seed row')]).toEqual([false, false]);
    expect(reader).toMatch(/min and max from its seed row, on_invalid from the descriptor entry/);
  });
  it('a config with only UNRESEARCHED keys, no entries, or null entries gives no bounds and no crash', () => {
    expect(E.pageSettingBounds({ debounce_ms: 'UNRESEARCHED', min_query_len: 'UNRESEARCHED' }, undefined, {})).toEqual({ bounds: {}, problems: [] });
    expect(E.pageSettingBounds({}, [null], {})).toEqual({ bounds: {}, problems: [] });
    expect(E.pageSettingBounds({ debounce_ms: 400 }, [null], {}).problems).toEqual([`config.debounce_ms: no config.logic_variables entry named ${name('debounce_ms')}`]);
  });
  it('the generated slices carry the config (the cap and the recent count added by task-454, every value unchanged) and the row bounds; the dead typed copies are gone', () => {
    const s = read('mobile/src/generated/surfaces/mobile_parcel_search.json');
    expect(s.config).toEqual({ debounce_ms: 400, min_query_len: 3, entitlement_stale_ms: 0, lookup_retry_max: 3, lookup_stale_ms: 60000, candidate_cap: 10, recent_max: 3 });
    expect(s.bounds).toEqual({ debounce_ms: { min: 400, max: 5000, on_invalid: 'clamp' }, min_query_len: { min: 3, max: 120, on_invalid: 'clamp' }, entitlement_stale_ms: { min: 0, max: 600000, on_invalid: 'clamp' }, lookup_retry_max: { min: 0, max: 10, on_invalid: 'clamp' }, lookup_stale_ms: { min: 0, max: 600000, on_invalid: 'clamp' }, candidate_cap: { min: 10, max: 50, on_invalid: 'fail' }, recent_max: { min: 0, max: 10, on_invalid: 'clamp' } });
    expect(read('mobile/src/generated/surfaces/mobile_parcel_semi_question.json').bounds).toEqual({ continue_wait_ms: { min: 1000, max: 600000, on_invalid: 'clamp' } });
    const consts = fs.readFileSync(path.join(REPO, 'mobile/src/constants/parcelSearch.ts'), 'utf8').replace(/\/\/.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '');
    expect([/SEARCH_DEBOUNCE_MS/.test(consts), /SEARCH_MIN_QUERY_LEN/.test(consts), /SEARCH_CANDIDATE_LIMIT/.test(consts), /SEARCH_RECENT_MAX/.test(consts)]).toEqual([false, false, false, false]);
  });
  it('Spec 128 Rule 3 carries the dated note with the operator sentence and no area-factor claim', () => {
    const spec = fs.readFileSync(path.join(REPO, 'docs/specs/02-web-admin/128_surface_standard_policy.md'), 'utf8');
    const note = spec.split('\n').find((l) => l.includes('FIX.CONFIG-BOUNDS · task-395')) ?? '';
    expect([note.includes('"yes follow the rules register them."'), note.includes('MORNING-DECISIONS.md:1494'), /area factor/i.test(note)]).toEqual([true, true, false]);
  });
});
