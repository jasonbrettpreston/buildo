#!/usr/bin/env node
// task-541 P1 (RR-1085 "CArd 2 plan stage tools"; RR-0570 "add it."): the readers list of a Files line. For each path on the line it lists, by grep at one revision,
// the lines that read it, in five groups: importer, test, snapshot or golden, count or pin, generated output (with its writer's run and check commands).
//   node scripts/analysis/plan-readers.mjs (--task task-N | --files "<Files line text>") [--root <dir>] [--at <rev>] [--cite <path>:<line>]... [--out docs/reports/reviews/task-N/READERS-PLAN.md]
// It reads only through git at the revision (git grep, git ls-tree, git cat-file), with cwd the root and a GIT_*-free environment, so a replay at an old commit reads that commit's tree.
// It writes nothing without --out, and --out only directly inside docs/reports/reviews/<task>/ (exit 2 otherwise). An absent Files entry or cite prints "<path>: absent at <rev>" and is no error.
// The readers rule (PLAN-541-v2 section 3.1, R1): a reader of a Files path is a line that (a) imports, requires, dynamically imports, mocks or re-exports a specifier that resolves to the path
// (relative, @/ as src/ or mobile/src/ under mobile/, @app/ as mobile/app/ under mobile/, the extensions and /index.*); or (b) holds the path's full repo-relative text as a string literal on a code
// line that opens or runs it, or assigns it to a constant (one hop); or (c) is a test, golden, pin or generated-output reader of groups 2 to 5. Never a file-stem match, a comment or a prose mention.
// Stated limit: a reader is found by grep, one hop; a path built at run time from strings or constants, a basename-only mention and a reader of a reader are not listed; a trailing comment on a
// code line is not skipped; the writers are the fold's generated set (backlog-fold.mjs generatedSet) only. The tool lists readers; it does not judge them.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { args, readItems } from './backlog-lib.mjs';
import { generatedSet } from './backlog-fold.mjs';
import { coveredBy, filesEntries, gitFreeEnv, TEST_ROOT } from './rule-lists.mjs';
import { globToRegExp } from './mcbylaws/paths.mjs';
import { PIN_TESTS } from '../hooks/pin-tests.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const PIN_FILE = 'scripts/hooks/pin-tests.mjs';
export const GROUPS = ['importer', 'test', 'snapshot or golden', 'count or pin', 'generated output'];
const SKIP_ROOT = /^(?:docs|backlog|node_modules|\.git)\//;
const SKIP_EXT = /\.(?:md|mdc|txt)$/i;
const CODE_EXT = /\.(?:ts|tsx|js|mjs|cjs|jsx|sh)$/;
const EXTS = ['', '.ts', '.tsx', '.js', '.mjs', '.cjs', '.jsx', '.json'];
const INDEX = ['/index.ts', '/index.tsx', '/index.js', '/index.mjs', '/index.cjs', '/index.jsx'];
const COMMENT = /^\s*(?:\/\/|\/\*|\*|#)/;
// an import, require, dynamic import, mock or re-export specifier (one line)
const SPEC_RE = /(?:\bfrom\s*|\brequire\s*\(\s*|\bimport\s*\(\s*|^\s*import\s+|\b(?:vi|jest)\.(?:mock|doMock|unmock|requireActual|importActual)\s*\(\s*)(['"`])([^'"`$]+)\1/g;
const LIT_RE = /(['"`])((?:(?!\1)[^\\\n]|\\.)*)\1/g;
// a code line that opens or runs the literal it holds (R1 b), or assigns a literal to a constant (one hop)
const OPENS = /\b(?:spawn|spawnSync|exec|execSync|execFile|execFileSync|fork|readFile|readFileSync|readdirSync|existsSync|statSync|createReadStream)\b|\bpath\.(?:join|resolve)\b|['"`]show['"`]|\bgit show\b/;
const CONST_LIT = /^\s*(?:export\s+)?(?:const|let|var)\s+[A-Za-z_$][\w$]*\s*=\s*['"`]/;
const isTest = (p) => TEST_ROOT.test(p) || /\.test\.[cm]?[jt]sx?$/.test(p);

/** The git reader of one root at one revision (cwd root, GIT_*-free environment; exit 1 and 128 are read, never thrown). */
function gitAt(root, rev) {
  const run = (a, input) => spawnSync('git', ['-c', 'core.quotepath=false', ...a], { cwd: root, encoding: input === undefined ? 'utf8' : 'buffer', input, env: gitFreeEnv(), maxBuffer: 1 << 28 });
  const lsT = run(['ls-tree', '-r', '--name-only', rev]);
  const tracked = lsT.status === 0 ? lsT.stdout.split('\n').filter(Boolean) : [];
  const has = new Set(tracked);
  const cache = new Map();
  /** many files at once through git cat-file --batch; null for a missing one */
  const showMany = (paths) => {
    const want = [...new Set(paths)].filter((p) => !cache.has(p));
    if (want.length) {
      const r = run(['cat-file', '--batch'], Buffer.from(want.map((p) => `${rev}:${p}\n`).join('')));
      const buf = r.status === 0 ? r.stdout : Buffer.alloc(0);
      let off = 0;
      for (const p of want) {
        const nl = buf.indexOf(10, off);
        if (nl < 0) { cache.set(p, null); continue; }
        const head = buf.subarray(off, nl).toString('utf8');
        const m = /^\S+ (\S+) (\d+)$/.exec(head);
        if (!m) { cache.set(p, null); off = nl + 1; continue; }
        const size = Number(m[2]);
        cache.set(p, m[1] === 'blob' ? buf.subarray(nl + 1, nl + 1 + size).toString('utf8') : null);
        off = nl + 1 + size + 1;
      }
    }
    return paths.map((p) => cache.get(p) ?? null);
  };
  const show = (p) => showMany([p])[0];
  const CODE_SPECS = ['*.ts', '*.tsx', '*.js', '*.mjs', '*.cjs', '*.jsx', '*.sh', ':(exclude)docs/**', ':(exclude)backlog/**', ':(exclude)node_modules/**'];
  /** git grep -n at the revision over the code files (patterns: ['-F'|'-E', ...strings]): [{file, line, text}]; exit 1 (no match) and 128 (no such revision) give [] */
  const grep = (mode, needles) => {
    const out = [];
    const list = [...new Set(needles)].filter(Boolean);
    for (let i = 0; i < list.length; i += 200) {
      const r = run(['grep', '-n', '-I', mode, ...list.slice(i, i + 200).flatMap((n) => ['-e', n]), rev, '--', ...CODE_SPECS]);
      if (r.status !== 0) continue;
      for (const l of r.stdout.split('\n')) {
        if (!l.startsWith(`${rev}:`)) continue;
        const m = /^(.*?):(\d+):(.*)$/.exec(l.slice(rev.length + 1));
        if (m && !SKIP_ROOT.test(m[1]) && !SKIP_EXT.test(m[1])) out.push({ file: m[1], line: Number(m[2]), text: m[3] });
      }
    }
    return out;
  };
  const sorted = [...tracked].sort();
  /** the tracked files equal to p or under the folder p (binary search on the sorted list) */
  const under = (p) => {
    let lo = 0; let hi = sorted.length;
    while (lo < hi) { const mid = (lo + hi) >> 1; if (sorted[mid] < p) lo = mid + 1; else hi = mid; }
    const out = [];
    for (let i = lo; i < sorted.length && sorted[i].startsWith(p); i += 1) if (sorted[i] === p || sorted[i][p.length] === '/') out.push(sorted[i]);
    return out;
  };
  return { tracked, has: (p) => has.has(p), show, showMany, grep, under };
}

/** A specifier of `file` resolved to a tracked path (null for a bare package or an unresolved one). */
export function resolveSpecifier(file, spec, has) {
  let base;
  if (spec.startsWith('.')) base = path.posix.normalize(path.posix.join(path.posix.dirname(file), spec));
  else if (spec.startsWith('@/')) base = `${file.startsWith('mobile/') ? 'mobile/src' : 'src'}/${spec.slice(2)}`;
  else if (spec.startsWith('@app/') && file.startsWith('mobile/')) base = `mobile/app/${spec.slice(5)}`;
  else return null;
  for (const e of EXTS) if (has(base + e)) return base + e;
  for (const e of INDEX) if (has(base + e)) return base + e;
  return null;
}
const specsOf = (text) => [...String(text).matchAll(SPEC_RE)].map((m) => m[2]);
/** True when the literal text names `target` whole: at its start, after a space or after a template expression, and not followed by a path character. */
function namesWhole(lit, target) {
  for (let i = lit.indexOf(target); i >= 0; i = lit.indexOf(target, i + 1)) {
    const before = lit.slice(0, i);
    const after = lit[i + target.length];
    if ((i === 0 || /\s$/.test(before) || /\}\/?$/.test(before)) && (after === undefined || !/[\w.\-/]/.test(after))) return true;
  }
  return false;
}
const literals = (text) => [...String(text).matchAll(LIT_RE)].map((m) => m[2]);

/** The tracked files a Files entry covers at the revision (a glob, a folder, or one file); [] when absent. */
function expand(entry, tracked) {
  const e = entry.replace(/^\.\//, '').replace(/\/+$/, '');
  if (!e) return [];
  if (/[*?]/.test(e)) { const re = globToRegExp(e); return tracked.filter((t) => re.test(t)); }
  return tracked.filter((t) => t === e || t.startsWith(`${e}/`));
}

/**
 * The readers of the Files entries at `rev` in `root`: { rev, absent: [path], targets: [path], groups: {importer: [...], ...}, cites: [...] }.
 * A reader is {group, path, line, at, files, how, writer?}: `path` is the reader's repo path (what the refusal checks), `at` the printed place, `files` the Files path it reads.
 */
export function readersOf({ root, rev = 'HEAD', entries = [], cites = [] }) {
  const G = gitAt(root, rev);
  const groups = Object.fromEntries(GROUPS.map((g) => [g, []]));
  const absent = [];
  const targets = [];
  for (const e of entries) { const x = expand(e, G.tracked); if (x.length === 0) absent.push(e); else targets.push(...x); }
  const T = [...new Set(targets)];
  const isT = new Set(T);
  const seen = new Set();
  const add = (r) => { const k = `${r.group}|${r.path}|${r.line}|${r.files}|${r.how}`; if (seen.has(k)) return; seen.add(k); groups[r.group].push(r); };
  // groups 1, 2 and 4 from two greps: every line with a relative or aliased import specifier, and every line holding a full Files path (one entry per file and line)
  const hits = [];
  if (T.length) {
    const byKey = new Map();
    for (const h of [...G.grep('-E', ['(from|require|import|mock|Actual)[ (]*[\'"`][.@]']), ...G.grep('-F', T)]) byKey.set(`${h.file}:${h.line}`, h);
    hits.push(...byKey.values());
  }
  const importLines = new Map(); // target -> [{file, line, text}]
  const readersOfTests = []; // tests of groups 2 and 4, for group 3
  for (const h of hits) {
    if (!CODE_EXT.test(h.file) || COMMENT.test(h.text)) continue;
    const resolved = new Set(specsOf(h.text).map((s) => resolveSpecifier(h.file, s, G.has)).filter((x) => x && isT.has(x)));
    const test = isTest(h.file);
    for (const t of T) {
      if (h.file === t || (!resolved.has(t) && !h.text.includes(t))) continue;
      if (resolved.has(t)) {
        add({ group: test ? 'test' : 'importer', path: h.file, line: h.line, files: t, how: 'imports it' });
        (importLines.get(t) ?? importLines.set(t, []).get(t)).push(h);
        if (test) readersOfTests.push({ test: h.file });
        continue;
      }
      const lits = literals(h.text).filter((l) => namesWhole(l, t));
      const shell = /\.sh$/.test(h.file) && namesWhole(h.text, t);
      if (!lits.length && !shell) continue;
      if (test) { add({ group: 'count or pin', path: h.file, line: h.line, files: t, how: 'names it as a string' }); readersOfTests.push({ test: h.file }); }
      else if (shell || OPENS.test(h.text) || CONST_LIT.test(h.text)) add({ group: 'importer', path: h.file, line: h.line, files: t, how: 'reads as text' });
    }
  }
  // group 4: the pin route rows (scripts/hooks/pin-tests.mjs) whose reads match a target; a row whose test is absent at the revision is dropped
  const pinSrc = (() => { try { return fs.readFileSync(path.join(HERE, '..', 'hooks', 'pin-tests.mjs'), 'utf8').split('\n'); } catch { return []; } })();
  for (const row of PIN_TESTS) {
    if (!G.has(row.test)) continue;
    const n = pinSrc.findIndex((l) => l.includes(`test: '${row.test}'`)) + 1;
    for (const t of T) if (row.reads.some((r) => (r.endsWith('/') ? t.startsWith(r) : t === r))) { add({ group: 'count or pin', path: row.test, line: n, at: `${row.test} (pin row ${PIN_FILE}:${n})`, files: t, how: 'pin row' }); readersOfTests.push({ test: row.test }); }
  }
  // group 3: the fixtures, golden and __snapshots__ paths the tests of groups 2 and 4 name
  const tests = [...new Set(readersOfTests.map((x) => x.test))].sort();
  const texts = G.showMany(tests);
  tests.forEach((test, k) => {
    const lines = String(texts[k] ?? '').split('\n');
    const via = [...new Set([...groups.test, ...groups['count or pin']].filter((r) => r.path === test).map((r) => r.files))];
    lines.forEach((ln, i) => {
      if (COMMENT.test(ln)) return;
      for (const lit of literals(ln)) {
        if (!/(?:^|\/)(?:fixtures|golden|__snapshots__)\/[^/]/.test(lit)) continue;
        const cands = [lit.replace(/^\.\//, '').replace(/\/+$/, ''), path.posix.normalize(path.posix.join(path.posix.dirname(test), lit)).replace(/\/+$/, '')];
        for (const c of cands) {
          const files = G.under(c);
          if (!files.length) continue;
          for (const f of files) add({ group: 'snapshot or golden', path: f, line: 0, at: f, files: via[0], how: `read at ${test}:${i + 1}${via.length > 1 ? ` (a reader of ${via.length} Files paths)` : ''}` });
          break;
        }
      }
    });
    const snap = `${path.posix.dirname(test)}/__snapshots__/${path.posix.basename(test)}.snap`;
    if (G.has(snap)) add({ group: 'snapshot or golden', path: snap, line: 0, at: snap, files: via[0], how: `snapshot of ${test}` });
  });
  // group 5: the fold's writers (generatedSet at the revision): a target that is an output (or under an output folder) names its writer; a target in a writer's forward import closure names every output
  const gs = generatedSet(G.show);
  const writers = [...gs.set, ...gs.family].map((w) => ({ ...w, script: w.run.find((x) => /\.(?:m?js|ts)$/.test(x)) ?? null }));
  const cmd = (a) => (a ? a.join(' ') : 'none');
  for (const w of writers) {
    const outs = [...w.outputs, ...(w.dirs ?? []).map((d) => `${d.replace(/\/+$/, '')}/`)];
    for (const t of T) if (w.outputs.includes(t) || (w.dirs ?? []).some((d) => t.startsWith(`${d.replace(/\/+$/, '')}/`))) add({ group: 'generated output', path: w.script ?? t, line: 0, at: t, files: t, how: `an output of ${w.script ?? w.name}: run ${cmd(w.run)}; check ${cmd(w.check)}`, writer: true });
    if (!w.script || !G.has(w.script)) continue;
    const reach = closure(G, w.script);
    for (const t of T) {
      const via = reach.get(t);
      if (!via) continue;
      for (const o of outs) add({ group: 'generated output', path: o, line: 0, at: o, files: t, how: `written by ${w.script} (run ${cmd(w.run)}; check ${cmd(w.check)}), which reaches it at ${via}` });
    }
  }
  // the cites: the line, the export that holds it, the importers that name that export
  const citeOut = [];
  for (const c of cites) {
    const m = /^(.+):(\d+)$/.exec(String(c));
    if (!m) continue;
    const [, p, nStr] = m; const n = Number(nStr);
    const text = G.show(p);
    if (text === null) { citeOut.push({ cite: c, absent: true }); continue; }
    const lines = text.split('\n');
    let ex = null;
    for (let i = Math.min(n, lines.length) - 1; i >= 0; i -= 1) {
      const em = /^export\s+(?:default\s+)?(?:async\s+)?(?:const|let|var|function\*?|class|type|interface|enum)\s+([A-Za-z_$][\w$]*)/.exec(lines[i]);
      if (em) { ex = { name: em[1], line: i + 1 }; break; }
      if (/^export\s/.test(lines[i])) { ex = { name: null, line: i + 1 }; break; }
    }
    const imps = [];
    if (ex?.name) {
      const files = (importLines.get(p) ?? []);
      const srcs = G.showMany(files.map((h) => h.file));
      files.forEach((h, k) => {
        const ls = String(srcs[k] ?? '').split('\n');
        let s = h.line - 1; while (s > 0 && h.line - 1 - s < 40 && !/^\s*(?:import|export)\b/.test(ls[s])) s -= 1;
        if (new RegExp(`\\b${ex.name.replace(/\$/g, '\\$')}\\b`).test(ls.slice(s, h.line).join('\n'))) imps.push(`${h.file}:${h.line}`);
      });
    }
    citeOut.push({ cite: c, text: lines[n - 1] ?? '', exportName: ex?.name ?? null, exportLine: ex?.line ?? null, importers: imps });
  }
  for (const g of GROUPS) groups[g].sort((a, b) => (a.at ?? a.path).localeCompare(b.at ?? b.path) || a.line - b.line || a.files.localeCompare(b.files));
  return { rev, absent, targets: T, groups, cites: citeOut, isTarget: (p) => isT.has(p) };
}

/** The forward import closure of a writer script at the revision: Map(path -> "<file>:<line>" of the import that reaches it). */
function closure(G, start) {
  const via = new Map([[start, `${start}:0`]]);
  let level = [start];
  for (let depth = 0; level.length && depth < 40; depth += 1) {
    const texts = G.showMany(level);
    const next = [];
    level.forEach((f, k) => {
      String(texts[k] ?? '').split('\n').forEach((ln, i) => {
        if (COMMENT.test(ln)) return;
        for (const s of specsOf(ln)) {
          const r = resolveSpecifier(f, s, G.has);
          if (r && !via.has(r)) { via.set(r, `${f}:${i + 1}`); if (CODE_EXT.test(r)) next.push(r); }
        }
      });
    });
    level = next;
  }
  via.delete(start);
  return via;
}

/** The printed list (the same text --out writes). */
export function renderReaders(r) {
  const o = [`READERS at ${r.rev} of ${r.targets.length} Files path(s) (scripts/analysis/plan-readers.mjs; task-541 P1)`];
  for (const a of r.absent) o.push(`${a}: absent at ${r.rev}`);
  for (const g of GROUPS) {
    o.push('', `## ${g} (${r.groups[g].length})`);
    for (const x of r.groups[g]) o.push(`${x.at ?? `${x.path}:${x.line}`}  ${x.files}  ${x.how}`);
  }
  if (r.cites.length) {
    o.push('', `## cites (${r.cites.length})`);
    for (const c of r.cites) {
      if (c.absent) { o.push(`${c.cite.replace(/:\d+$/, '')}: absent at ${r.rev}`); continue; }
      o.push(`${c.cite}: ${c.text.trim()}`);
      o.push(`  export: ${c.exportName ? `${c.exportName} at line ${c.exportLine}` : c.exportLine ? `an export at line ${c.exportLine}` : 'none above the line'}`);
      for (const i of c.importers) o.push(`  importer: ${i}`);
    }
  }
  o.push('', 'Stated limit: a reader is found by grep, one hop; a path built at run time from strings or constants, a basename-only mention and a reader of a reader are not listed; the writers are the fold\'s generated set only; the list does not judge a reader.');
  return `${o.join('\n')}\n`;
}

/** The plan lines "<path>: not changed, <reason of 30 or more characters>" ([{path, reason}]); a path ending in / is a folder line. */
export function notChangedLines(planField) {
  const out = [];
  for (const raw of String(planField).split('\n')) {
    const m = /^\s*(?:[-*]\s+)?`?([^\s`:]+)`?:\s*not changed,\s*(.*)$/.exec(raw);
    if (!m) continue;
    const reason = m[2].replace(/\s+/g, ' ').trim();
    if (reason.length >= 30) out.push({ path: m[1].replace(/^\.\//, ''), reason });
  }
  return out;
}
/**
 * The readers the plan leaves unexplained: neither covered by a Files entry nor named "<path>: not changed, <reason of 30+>". A folder line covers the files under it for the groups test,
 * snapshot or golden, and count or pin only; an importer, a spawner and a generated output are named one by one. A writer script itself is never a reader. One entry per path and group.
 */
export function unexplainedReaders({ result, entries, planField }) {
  const lines = notChangedLines(planField);
  const exact = new Set(lines.filter((l) => !l.path.endsWith('/')).map((l) => l.path));
  const folders = lines.filter((l) => l.path.endsWith('/')).map((l) => l.path);
  const FOLDER_GROUPS = new Set(['test', 'snapshot or golden', 'count or pin']);
  const out = []; const seen = new Set();
  for (const g of GROUPS) for (const x of result.groups[g]) {
    if (x.writer) continue;
    const k = `${x.path}|${g}`;
    if (seen.has(k)) continue;
    if (coveredBy(entries, x.path) || exact.has(x.path)) continue;
    if (FOLDER_GROUPS.has(g) && folders.some((f) => x.path.startsWith(f))) continue;
    seen.add(k);
    out.push({ path: x.path, at: x.at ?? `${x.path}:${x.line}`, group: g });
  }
  return out;
}

// ---- CLI ----
function cli() {
  const a = args(process.argv.slice(2));
  const str = (k, d) => (a[k] && a[k] !== true ? String(a[k]) : d);
  const say = (code, m) => { process.stderr.write(`plan-readers: ${m}\n`); return code; };
  const root = path.resolve(str('root', process.cwd()));
  const rev = str('at', 'HEAD');
  let entries;
  if (a.task && a.task !== true) {
    const t = readItems(root).find((x) => x.id === String(a.task).toLowerCase());
    if (!t) return say(2, `${a.task} has no card under ${path.join(root, 'backlog/tasks')}`);
    entries = filesEntries(t.body) ?? [];
  } else if (a.files !== undefined && a.files !== true) entries = filesEntries(`Files: ${a.files}`) ?? [];
  else return say(2, 'usage: plan-readers.mjs (--task task-N | --files "<Files line text>") [--root <dir>] [--at <rev>] [--cite <path>:<line>]... [--out docs/reports/reviews/task-N/READERS-PLAN.md]');
  const cites = process.argv.slice(2).flatMap((x, i, all) => (x === '--cite' && all[i + 1] ? [all[i + 1]] : []));
  const out = str('out', '');
  let outAbs = null;
  if (a.out !== undefined) {
    if (!out) return say(2, '--out needs a path directly inside docs/reports/reviews/<task>/');
    outAbs = path.resolve(root, out);
    const rel = path.relative(root, outAbs).split(path.sep).join('/');
    if (!/^docs\/reports\/reviews\/task-\d+\/[^/]+$/.test(rel)) return say(2, `--out ${out} is refused: the list is written only directly inside docs/reports/reviews/<task>/ (nothing written)`);
  }
  const text = renderReaders(readersOf({ root, rev, entries, cites }));
  process.stdout.write(text);
  if (outAbs) { fs.mkdirSync(path.dirname(outAbs), { recursive: true }); fs.writeFileSync(outAbs, text); }
  return 0;
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = cli();
