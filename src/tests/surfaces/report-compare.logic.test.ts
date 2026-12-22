// SPEC LINK: docs/specs/03-mobile/98_mobile_testing_protocol.md section 4 dated note 2026-12-22 (MF-147, task-559: the browser measurement route and the
//            comparison tool); docs/specs/03-mobile/90_mobile_engineering_protocol.md section 5 (no window or document read in the app);
//            docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-15 (every lock is red on a planted defect), FE-36 (navigation is a route);
//            plan PLAN-559-v2 sections 5 (the route block) and 10 (tests first).
//
// MF-147 · task-559 · McAdopt card 1 (ADOPT.COMPARE). The route block reads the dev-only harness route as text with comments stripped and holds five
// locks, each red on a planted file: (1) the host require and every use of the globalThis input sit only inside the positive if (__DEV__) block, and the
// path after it returns the Redirect; (2) no top-level import or require of ReportPageHost or of src/tests/fixtures; (3) no Image import from
// react-native; (4) no navigation call and no window. or document. token; (5) no hook is called.
import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const ROUTE = 'mobile/app/(auth)/report-compare.tsx';

/** Comments out, newlines kept (string contents are left as they are: the route holds no comment marker inside a string). */
const stripComments = (t: string): string => t.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' ')).replace(/(^|[^:])\/\/[^\n]*/g, '$1');

/** The text of the brace block that opens at the first { at or after `from`, and its end index (exclusive); null when no block closes. */
const blockAt = (t: string, from: number): { body: string; end: number } | null => {
  const open = t.indexOf('{', from);
  if (open < 0) return null;
  let depth = 0;
  for (let i = open; i < t.length; i += 1) {
    if (t[i] === '{') depth += 1;
    else if (t[i] === '}') { depth -= 1; if (depth === 0) return { body: t.slice(open + 1, i), end: i + 1 }; }
  }
  return null;
};

/** Every problem of the route text, one named line each; [] when the five locks hold. */
export const routeProblems = (raw: string): string[] => {
  const t = stripComments(raw);
  const out: string[] = [];
  const g = t.search(/declare\s+global\s*\{/);
  const globalBlock = g < 0 ? null : blockAt(t, g);
  const rest = globalBlock === null ? t : t.slice(0, g) + t.slice(globalBlock.end);
  const d = rest.search(/if\s*\(\s*__DEV__\s*\)\s*\{/);
  const dev = d < 0 ? null : blockAt(rest, d);
  if (dev === null) out.push('route: no positive if (__DEV__) block');
  const inside = dev === null ? '' : dev.body;
  const outside = dev === null ? rest : rest.slice(0, d) + rest.slice(dev.end);
  if (!/require\(\s*['"]@\/components\/surfaces\/ReportPageHost['"]\s*\)/.test(inside)) out.push('route: the host require is not inside the __DEV__ block');
  if (/__REPORT_COMPARE__/.test(outside)) out.push('route: the globalThis input is used outside the __DEV__ block');
  if (/require\(\s*['"][^'"]*ReportPageHost['"]\s*\)/.test(outside)) out.push('route: the host is required outside the __DEV__ block');
  const after = dev === null ? '' : rest.slice(dev.end);
  if (!/return\s*\(?\s*<Redirect\s+href=["']\/\(auth\)\/sign-in["']/.test(after)) out.push('route: the path after the __DEV__ block does not return the Redirect to sign-in');
  if (/^\s*import[^;]*(ReportPageHost|src\/tests\/fixtures)/m.test(t)) out.push('route: a top-level import of the host or of the test fixtures');
  if (/src\/tests\/fixtures/.test(t)) out.push('route: a reference to src/tests/fixtures');
  if (/import\s*\{[^}]*\bImage\b[^}]*\}\s*from\s*['"]react-native['"]/.test(t)) out.push('route: Image is imported from react-native');
  if (/\b(useRouter|router\.|navigation\.|navigate\(|\.push\(|\.replace\(|<Link\b)/.test(t)) out.push('route: a navigation call');
  if (/\b(window|document)\./.test(t)) out.push('route: a window. or document. token');
  if (/\buse[A-Z]\w*\s*\(|React\.use\w*\s*\(/.test(t)) out.push('route: a hook is called');
  return out;
};

describe('the harness route (MF-147 C2; plan section 5): five locks on mobile/app/(auth)/report-compare.tsx', () => {
  const real = (): string => fs.readFileSync(path.join(ROOT, ROUTE), 'utf8');
  it('the route file exists and every lock holds', () => {
    expect(fs.existsSync(path.join(ROOT, ROUTE))).toBe(true);
    expect(routeProblems(real())).toEqual([]);
  });
  it('lock 1: red when the input is read outside the __DEV__ block, the guard is not __DEV__, or the else path loses the Redirect', () => {
    const leak = real().replace('export default function', 'const early = globalThis.__REPORT_COMPARE__;\nexport default function');
    expect(routeProblems(leak)).toContain('route: the globalThis input is used outside the __DEV__ block');
    const noRedirect = real().replace(/return <Redirect href="\/\(auth\)\/sign-in" \/>;/, 'return null as unknown as React.ReactElement;');
    expect(routeProblems(noRedirect)).toContain('route: the path after the __DEV__ block does not return the Redirect to sign-in');
    expect(routeProblems(real().replace('if (__DEV__) {', 'if (true) {'))).toContain('route: no positive if (__DEV__) block');
  });
  it('lock 2: red on a top-level import of the host or of the fixtures', () => {
    expect(routeProblems(`import { ReportPageHost } from '@/components/surfaces/ReportPageHost';\n${real()}`)).toContain('route: a top-level import of the host or of the test fixtures');
    expect(routeProblems(`import page from '../../../src/tests/fixtures/report-page/props/page_v21.mobile.json';\n${real()}`)).toContain('route: a reference to src/tests/fixtures');
  });
  it('lock 3: red on an Image import from react-native', () => {
    expect(routeProblems(`import { View, Image } from 'react-native';\n${real()}`)).toContain('route: Image is imported from react-native');
  });
  it('lock 4: red on a navigation call or a window or document token', () => {
    expect(routeProblems(real().replace('const NOOP = (): void => undefined;', 'const NOOP = (): void => { router.replace("/"); };'))).toContain('route: a navigation call');
    expect(routeProblems(real().replace('const NOOP = (): void => undefined;', 'const NOOP = (): void => { window.scrollTo(0, 0); };'))).toContain('route: a window. or document. token');
  });
  it('lock 5: red when a hook is called', () => {
    expect(routeProblems(real().replace('const NOOP = (): void => undefined;', 'const NOOP = (): void => undefined;\nconst useX = (): number => React.useMemo(() => 1, []);'))).toContain('route: a hook is called');
  });
  it('comments are stripped before the locks are read (a header comment naming window. is not a problem)', () => {
    expect(routeProblems(`// window.location and router.push are named in this comment only\n${real()}`)).toEqual([]);
  });
});
