/** @jest-environment node */
// SPEC LINK: docs/specs/00-architecture/117_maxbld_brand.md §5 (no placeholder art; the mark survives circular masking; dated note 2026-11-26).
//
// task-313 McApp card 1 (PLAN-313-v1 M9, T10; RR-0506 "the phone icon logo - this should be added as well to the existing task", RR-0509 "just the icon
// with out the name"): the three icon files app.json names exist, none is an Expo template file, icon.png is 1024 x 1024 with no alpha channel (iOS), the
// adaptive foreground is 1024 x 1024, and the Android adaptive background is the paper colour #f4f1eb. node fs only.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const MOBILE = path.resolve(__dirname, '..');
const app = (JSON.parse(fs.readFileSync(path.join(MOBILE, 'app.json'), 'utf8')) as { expo: { icon: string; android: { adaptiveIcon: { foregroundImage: string; backgroundColor: string } }; web: { favicon: string } } }).expo;
/** The sha256 of the Expo template files (icon.png; adaptive-icon.png and splash-icon.png; favicon.png). */
const TEMPLATE = new Set([
  '74c64047eb557b1341bba7a2831eedde9ddb705e6451a9ad9f5552bf558f13de',
  '5f4c0a732b6325bf4071d9124d2ae67e037cb24fcc9c482ef82bea742109a3b8',
  '24272cdaeff82cc5facdaccd982a6f05b60c4504704bbf94c19a6388659880bb',
]);
const sha = (b: Buffer): string => crypto.createHash('sha256').update(b).digest('hex');
/** PNG IHDR: width, height and colour type (2 = RGB, no alpha; 6 = RGBA). */
const ihdr = (b: Buffer) => ({ png: b.subarray(1, 4).toString('latin1') === 'PNG', width: b.readUInt32BE(16), height: b.readUInt32BE(20), colourType: b[25] });

/** The icon rules on the three files as read; a plant swaps one buffer. */
export function iconProblems(files: Record<'icon' | 'adaptive' | 'favicon', Buffer | null>): string[] {
  const out: string[] = [];
  for (const [k, b] of Object.entries(files)) {
    if (b === null) { out.push(`${k}: missing`); continue; }
    if (TEMPLATE.has(sha(b))) out.push(`${k}: an Expo template file`);
    if (!ihdr(b).png) out.push(`${k}: not a PNG`);
  }
  const i = files.icon && ihdr(files.icon);
  if (i && (i.width !== 1024 || i.height !== 1024 || i.colourType !== 2)) out.push(`icon: ${i.width}x${i.height} colour type ${i.colourType}, want 1024x1024 type 2`);
  const a = files.adaptive && ihdr(files.adaptive);
  if (a && (a.width !== 1024 || a.height !== 1024)) out.push(`adaptive: ${a.width}x${a.height}, want 1024x1024`);
  return out;
}

const read = (rel: string): Buffer | null => { const p = path.join(MOBILE, rel); return fs.existsSync(p) ? fs.readFileSync(p) : null; };
const REAL = { icon: read(app.icon), adaptive: read(app.android.adaptiveIcon.foregroundImage), favicon: read(app.web.favicon) };

describe('the phone icon (task-313 M9)', () => {
  it('app.json names the three files at their places', () => {
    expect([app.icon, app.android.adaptiveIcon.foregroundImage, app.web.favicon]).toEqual(['./assets/icon.png', './assets/adaptive-icon.png', './assets/favicon.png']);
  });
  it('the three files exist, none is a template, icon.png is 1024 opaque, the adaptive foreground is 1024', () => {
    expect(iconProblems(REAL)).toEqual([]);
  });
  // task-479 (PLAN-479-phone-now commit 3; RR-0546): the splash is the paper colour. task-512 (PLAN-512-v4 C3; RR-0575 (1), RR-0785 items 1-2, MORNING-DECISIONS.md:4117):
  // the later half adds the image, the two-tone lockup at the Opening's splash size (./assets/splash-lockup.png, 600 px at 3 px per pt, imageWidth 200).
  // RR-0605 item 2 (MORNING-DECISIONS.md:3109, "2. Add"): SDK 58 reads the splash only from the expo-splash-screen plugin entry (withSplashScreen does
  // nothing without props; @expo/prebuild-config has no splash step), so the colour lives there and the root splash key is gone.
  it('the Android adaptive background is the paper colour #f4f1eb; the splash is the expo-splash-screen entry, paper #f4f1eb with the lockup image at imageWidth 200', () => {
    const raw = JSON.parse(fs.readFileSync(path.join(MOBILE, 'app.json'), 'utf8')).expo as { splash?: unknown; plugins: unknown[] };
    expect(app.android.adaptiveIcon.backgroundColor).toBe('#f4f1eb');
    expect(raw.splash).toBeUndefined();
    const entries = raw.plugins.filter((p) => Array.isArray(p) && p[0] === 'expo-splash-screen');
    expect(entries).toEqual([['expo-splash-screen', { backgroundColor: '#f4f1eb', resizeMode: 'contain', image: './assets/splash-lockup.png', imageWidth: 200 }]]);
  });
  // RR-0605 item 2: both packages at the versions SDK 58 pins (expo/bundledNativeModules.json, what `npx expo install` picks), in package.json and the
  // lock; expo-system-ui has no app.json entry (prebuild applies it once installed); nothing hides the splash by hand (it hides on the first render).
  it('expo-splash-screen and expo-system-ui are installed at the SDK 58 versions; no hand hide of the splash', () => {
    const pkg = JSON.parse(fs.readFileSync(path.join(MOBILE, 'package.json'), 'utf8')) as { dependencies: Record<string, string> };
    const lock = JSON.parse(fs.readFileSync(path.join(MOBILE, 'package-lock.json'), 'utf8')) as { packages: Record<string, { version?: string; dependencies?: Record<string, string> }> };
    const sdk = JSON.parse(fs.readFileSync(require.resolve('expo/bundledNativeModules.json'), 'utf8')) as Record<string, string>;
    for (const name of ['expo-splash-screen', 'expo-system-ui']) {
      expect([name, pkg.dependencies[name]]).toEqual([name, sdk[name]]);
      expect([name, lock.packages[''].dependencies?.[name]]).toEqual([name, sdk[name]]);
      expect([name, lock.packages[`node_modules/${name}`]?.version?.split('.')[0]]).toEqual([name, '58']);
    }
    const raw = JSON.parse(fs.readFileSync(path.join(MOBILE, 'app.json'), 'utf8')).expo as { plugins: unknown[] };
    expect(raw.plugins.some((p) => p === 'expo-system-ui' || (Array.isArray(p) && p[0] === 'expo-system-ui'))).toBe(false);
    const layout = fs.readFileSync(path.join(MOBILE, 'app/_layout.tsx'), 'utf8');
    expect(layout).not.toMatch(/preventAutoHideAsync|hideAsync/);
  });
  // task-512 C3: the splash image exists, is a PNG, 600 square with an alpha channel (colour type 6), and is not an Expo template file.
  it('the splash image splash-lockup.png is a 600 x 600 PNG with alpha, not a template file', () => {
    const b = read('assets/splash-lockup.png');
    expect(b).not.toBeNull();
    const h = ihdr(b!);
    expect([h.png, h.width, h.height, h.colourType]).toEqual([true, 600, 600, 6]);
    expect(TEMPLATE.has(sha(b!))).toBe(false);
  });
  it('planted: a copy of a template file under the icon name is found', () => {
    const tmpl = read('assets/splash-icon.png');
    expect(tmpl).not.toBeNull();
    expect(iconProblems({ ...REAL, icon: tmpl })).toEqual(expect.arrayContaining(['icon: an Expo template file']));
  });
  it('planted: an icon with an alpha channel is found', () => {
    expect(iconProblems({ ...REAL, icon: REAL.adaptive })).toEqual(expect.arrayContaining(['icon: 1024x1024 colour type 6, want 1024x1024 type 2']));
  });
});
