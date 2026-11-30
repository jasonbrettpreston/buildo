/** @jest-environment node */
// SPEC LINK: docs/specs/03-mobile/90_mobile_engineering_protocol.md §4 (the tech stack; dated note 2026-11-29: Expo SDK 58).
//
// task-467 McApp card 4 (PLAN-467-v2 section 4, T1; RR-0499 "10. upgrade", RR-0544 "Card 4 1a 2 yes 3 a"): mobile/package.json is on Expo SDK 58.
// Reads package.json, package-lock.json and the INSTALLED expo package (bundledNativeModules.json, its own dependency on babel-preset-expo), so it
// needs a real install. Asserts: expo major 58 (spec and installed); every direct dependency Expo's table lists satisfies the table's range;
// react-test-renderer equals react; @react-navigation/bottom-tabs is gone; @react-native/jest-preset is present (the one added package, RR-0544
// "2 yes"); the lockfile resolves expo, react-native and react inside package.json's ranges; every direct dependency is in the table, in the
// must-not-move list below or in the handled set; babel-preset-expo equals expo's own range; expo.install.exclude names only typescript. A plant
// (one wrong pin on an in-memory copy) turns it red. node fs only.
import fs from 'node:fs';
import path from 'node:path';

const MOBILE = path.resolve(__dirname, '..');
type Pkg = { dependencies?: Record<string, string>; devDependencies?: Record<string, string>; expo?: { install?: { exclude?: string[] } } };
type Lock = { packages: Record<string, { version?: string }> };

/** Not in Expo's table; held where they are (plan section 3, "Must NOT move"). */
export const MUST_NOT_MOVE = [
  '@react-native-async-storage/async-storage', '@gorhom/bottom-sheet', 'nativewind', 'tailwindcss', 'react-native-mmkv', 'react-native-nitro-modules',
  '@react-native-google-signin/google-signin', 'lucide-react-native', 'posthog-react-native', 'input-otp-native', '@rn-primitives/slot',
  '@testing-library/react-native', 'jest', '@types/jest', '@supabase/supabase-js', '@tanstack/query-async-storage-persister', '@tanstack/react-query',
  '@tanstack/react-query-persist-client', '@tanstack/query-sync-storage-persister', 'zustand', 'zod', 'react-hook-form', '@hookform/resolvers',
  'fast-deep-equal', 'react-native-url-polyfill', 'class-variance-authority', 'clsx', 'tailwind-merge',
];
/** Moved by the card but checked by their own rule below, not by the table (plan section 3, package moves). */
const HANDLED = ['expo', 'react-test-renderer', 'babel-preset-expo', '@types/react', 'typescript', '@react-native/jest-preset'];

const parse = (v: string): number[] | null => {
  const m = /^(\d+)\.(\d+)\.(\d+)$/.exec(v);
  return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : null;
};
/** True when version v (x.y.z) is inside range r: 'x.y.z' exact, '~x.y.z' same minor, '^x.y.z' same major (same minor under 1.0.0). */
export function inRange(v: string, r: string): boolean {
  const op = r[0] === '~' || r[0] === '^' ? r[0] : '';
  const want = parse(r.slice(op.length));
  const have = parse(v);
  if (!want || !have) return false;
  if (op === '') return have.join('.') === want.join('.');
  const ge = have[0] > want[0] || (have[0] === want[0] && (have[1] > want[1] || (have[1] === want[1] && have[2] >= want[2])));
  if (!ge) return false;
  if (op === '~') return have[0] === want[0] && have[1] === want[1];
  return want[0] === 0 ? have[0] === 0 && have[1] === want[1] : have[0] === want[0];
}
/** The lowest version a package.json spec allows (the spec with its ~ or ^ removed). */
const floor = (spec: string): string => spec.replace(/^[~^]/, '');

export function pinProblems(pkg: Pkg, lock: Lock, table: Record<string, string>, expoDeps: Record<string, string>, installedExpo: string): string[] {
  const out: string[] = [];
  const deps = { ...(pkg.dependencies ?? {}), ...(pkg.devDependencies ?? {}) };
  const expoSpec = deps.expo ?? '';
  if (parse(floor(expoSpec))?.[0] !== 58) out.push(`expo spec ${expoSpec} is not SDK 58`);
  if (parse(installedExpo)?.[0] !== 58) out.push(`installed expo ${installedExpo} is not SDK 58`);
  for (const [name, spec] of Object.entries(deps)) {
    if (table[name] !== undefined && !inRange(floor(spec), table[name])) out.push(`${name} ${spec} is outside the SDK table range ${table[name]}`);
    if (table[name] === undefined && !MUST_NOT_MOVE.includes(name) && !HANDLED.includes(name)) out.push(`${name} is in neither the SDK table nor the must-not-move list`);
  }
  if (deps['react-test-renderer'] !== deps.react) out.push(`react-test-renderer ${deps['react-test-renderer']} does not equal react ${deps.react}`);
  if (deps['@react-navigation/bottom-tabs'] !== undefined) out.push('@react-navigation/bottom-tabs is still a dependency');
  if (deps['@react-native/jest-preset'] === undefined) out.push('@react-native/jest-preset is missing');
  for (const name of ['expo', 'react-native', 'react']) {
    const locked = lock.packages[`node_modules/${name}`]?.version ?? '';
    if (!deps[name] || !inRange(locked, deps[name])) out.push(`lockfile ${name} ${locked} is outside package.json ${deps[name]}`);
  }
  if (deps['babel-preset-expo'] !== expoDeps['babel-preset-expo']) out.push(`babel-preset-expo ${deps['babel-preset-expo']} does not equal expo's ${expoDeps['babel-preset-expo']}`);
  const exclude = pkg.expo?.install?.exclude ?? [];
  for (const name of exclude) if (name !== 'typescript') out.push(`expo.install.exclude holds ${name}`);
  return out;
}

const read = <T>(p: string): T => JSON.parse(fs.readFileSync(p, 'utf8')) as T;
const pkgText = fs.readFileSync(path.join(MOBILE, 'package.json'), 'utf8');
const lock = read<Lock>(path.join(MOBILE, 'package-lock.json'));
const expoDir = path.dirname(require.resolve('expo/package.json', { paths: [MOBILE] }));
const table = read<Record<string, string>>(path.join(expoDir, 'bundledNativeModules.json'));
const expoPkg = read<{ version: string; dependencies: Record<string, string> }>(path.join(expoDir, 'package.json'));

describe('Expo SDK 58 pins (task-467 T1)', () => {
  it('package.json, the lockfile and the installed expo agree on SDK 58', () => {
    expect(pinProblems(JSON.parse(pkgText) as Pkg, lock, table, expoPkg.dependencies, expoPkg.version)).toEqual([]);
  });
  it('a plant (react-native pinned outside the table) turns it red', () => {
    const planted = JSON.parse(pkgText) as Pkg;
    planted.dependencies = { ...(planted.dependencies ?? {}), 'react-native': '0.10.0' };
    expect(pinProblems(planted, lock, table, expoPkg.dependencies, expoPkg.version).join('\n')).toMatch(/react-native 0\.10\.0 is outside the SDK table range/);
  });
  it('the range helper reads exact, tilde and caret ranges', () => {
    expect(inRange('58.1.3', '~58.1.0')).toBe(true);
    expect(inRange('58.2.0', '~58.1.0')).toBe(false);
    expect(inRange('0.13.0', '0.13.0')).toBe(true);
    expect(inRange('2.3.2', '^2.0.2')).toBe(true);
    expect(inRange('0.14.0', '^0.13.0')).toBe(false);
  });
});
