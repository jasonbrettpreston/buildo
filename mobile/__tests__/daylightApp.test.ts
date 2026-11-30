/** @jest-environment node */
// SPEC LINK: docs/specs/00-architecture/117_maxbld_brand.md §6.1 and §7 (Daylight tokens), docs/specs/03-mobile/90_mobile_engineering_protocol.md (Theme
//            Constraint), task-479 (PLAN-479-phone-now commit 1 onward; RR-0546, MORNING-DECISIONS.md:2824 "Every web or app page is in Dayligtht -
//            no confusion"; RR-0582, :3006 "exactly the same are the MAxBLD Small Pages").
//
// The Daylight lock for the MaxBLD phone pages that task-479 moves off the dark palette. It reads each named source file as text and refuses a
// legacy dark token: a zinc, red-NNN or amber-NNN palette class, the bg-feed ground, or a hex of the old dark palette. It grows commit by commit
// (the shelf in commit 1; the theme, app.json, ErrorBoundary and the auth pages later). Named exemptions, not scanned: PARCEL_SEARCH_TOKENS and the
// tables left in src/constants/parcelSearch.ts (task-480's file, read only here), src/components/shared/NotificationToast.tsx (a named gap, owner
// task-270) and the lead-app files (not MaxBLD pages, RR-0499).
import fs from 'node:fs';
import path from 'node:path';

const MOBILE = path.resolve(__dirname, '..');
const read = (p: string): string => fs.readFileSync(path.join(MOBILE, p), 'utf8');

/** The legacy dark tokens: palette classes of the dark theme and the hexes of the old zinc / feed palette. */
const LEGACY_CLASS = /\b(?:bg|text|border|ring|fill|stroke|placeholder|divide|from|to|via)-(?:zinc-\d{2,3}|red-\d{3}|amber-\d{3}|feed|bg-feed|bg-card|bg-elevated|border-subtle|text-primary|text-secondary|text-muted|amber-hardhat|amber-glow|red-alert|green-go)\b/g;
const DARK_HEX = /#(?:09090b|0e0e10|131315|18181b|27272a|3f3f46|52525b|71717a|a1a1aa|9ca3af)\b|rgba\(\s*19\s*,\s*19\s*,\s*21/gi;

export function legacyTokens(src: string): string[] {
  return [...(src.match(LEGACY_CLASS) ?? []), ...(src.match(DARK_HEX) ?? [])];
}

describe('the lock scanner itself (planted cases)', () => {
  it('finds each planted legacy token', () => {
    expect(legacyTokens('className="bg-zinc-950 text-red-400 border-amber-500 bg-feed"')).toEqual(['bg-zinc-950', 'text-red-400', 'border-amber-500', 'bg-feed']);
    expect(legacyTokens('className="bg-bg-feed text-red-alert text-text-muted border-border-subtle text-amber-hardhat"')).toHaveLength(5);
    expect(legacyTokens("{ screen: '#0e0e10', shelf: 'rgba(19,19,21,0.95)', border: '#27272a', inactive: '#9ca3af' }")).toHaveLength(4);
  });
  it('passes the Daylight report-* classes and hexes', () => {
    expect(legacyTokens('className="bg-report-page text-report-ink border-report-line" color="#655f55" bg="#f4f1eb"')).toEqual([]);
  });
});

describe('the bottom shelf is Daylight (commit 1)', () => {
  const FILES = ['src/components/parcel/ParcelShelf.tsx', 'src/constants/shelf.ts', 'app/(app)/parcel-tool/_layout.tsx'];
  it.each(FILES)('%s holds no legacy dark token', (f) => {
    expect(legacyTokens(read(f))).toEqual([]);
  });
  it.each(FILES)('%s reads neither PARCEL_SHELF_HEX nor PARCEL_SEARCH_HEX (the shelf values live in shelf.ts)', (f) => {
    expect(read(f)).not.toMatch(/PARCEL_SHELF_HEX|PARCEL_SEARCH_HEX/);
  });
  it('shelf.ts imports nothing (the theme emitter evaluates constants files import-free)', () => {
    expect(read('src/constants/shelf.ts')).not.toMatch(/^\s*import\s/m);
  });
});

describe('the default library theme is Daylight (commit 2)', () => {
  const theme = JSON.parse(read('../scripts/surfaces/_schema/mobile-theme.json')) as { roles: Record<string, { file: string; key: string; object?: string }>; contrast: { pairs: Array<{ fg: string; bg: string }> } };
  const MAP: Record<string, string> = {
    '--background': 'report-page', '--foreground': 'report-ink', '--card-foreground': 'report-ink', '--popover-foreground': 'report-ink',
    '--accent-foreground': 'report-ink', '--secondary-foreground': 'report-ink', '--card': 'report-card', '--popover': 'report-card',
    '--primary': 'report-amber', '--ring': 'report-field', '--primary-foreground': 'report-count-ink', '--secondary': 'report-tile',
    '--muted': 'report-tile', '--accent': 'report-tile', '--muted-foreground': 'report-soft', '--destructive': 'report-no',
    '--border': 'report-line', '--input': 'report-field',
  };
  it('every role names a report-* key of mobile/tailwind.config.js (the 18 roles of plan section 2)', () => {
    expect(Object.fromEntries(Object.entries(theme.roles).map(([r, v]) => [r, `${v.file}#${v.key}`]))).toEqual(
      Object.fromEntries(Object.entries(MAP).map(([r, k]) => [r, `mobile/tailwind.config.js#${k}`])),
    );
  });
  it('the pair primary on background as text is gone (amber on paper is 1.91)', () => {
    expect(theme.contrast.pairs.some((p) => p.fg === '--primary' && p.bg === '--background')).toBe(false);
  });
  it('global.css carries the paper ground and the ink text', () => {
    const css = read('global.css');
    expect(css).toMatch(/--background: 40.0 29.0% 93.9%;/);
    expect(css).toMatch(/--foreground: 36.0 9.4% 10.4%;/);
  });
});

describe('the native colours and the boundary are Daylight (commit 3)', () => {
  const app = JSON.parse(read('app.json')).expo as { userInterfaceStyle: string; plugins: unknown[] };
  it('app.json: userInterfaceStyle light and the paper splash colour (the expo-splash-screen entry, RR-0605 item 2)', () => {
    expect(app.userInterfaceStyle).toBe('light');
    const splash = app.plugins.find((p) => Array.isArray(p) && p[0] === 'expo-splash-screen') as [string, { backgroundColor: string }] | undefined;
    expect(splash?.[1].backgroundColor).toBe('#f4f1eb');
    expect(legacyTokens(read('app.json'))).toEqual([]);
  });
  it('ErrorBoundary holds no legacy dark token', () => {
    expect(legacyTokens(read('src/components/ErrorBoundary.tsx'))).toEqual([]);
  });
  it('the root layout mounts one StatusBar whose style follows the product (dark icons for MaxBLD, light for the lead app)', () => {
    const src = read('app/_layout.tsx');
    expect(src).toMatch(/import \{ StatusBar \} from 'expo-status-bar';/);
    expect(src).toMatch(/const STATUS_BAR_STYLE = APP_PRODUCT === 'parcel_tool' \? 'dark' : 'light';/);
    expect(src.match(/<StatusBar style=\{STATUS_BAR_STYLE\} \/>/g)).toHaveLength(1);
  });
});

describe('the Log in page and its parts are Daylight (commit 4)', () => {
  const FILES = ['app/(auth)/sign-in.tsx', 'src/components/auth/GoogleSignInButton.tsx', 'src/constants/authPage.ts'];
  it.each(FILES)('%s holds no legacy dark token', (f) => {
    expect(legacyTokens(read(f))).toEqual([]);
  });
  it('authPage.ts imports nothing (a constants file, as shelf.ts)', () => {
    expect(read('src/constants/authPage.ts')).not.toMatch(/^\s*import\s/m);
  });
  it('sign-in.tsx takes its lockup from authPage.ts (one set of classes for the three pages, RR-0583)', () => {
    const src = read('app/(auth)/sign-in.tsx');
    expect(src).toMatch(/className=\{AUTH_PAGE\.wordmark\}/);
    expect(src).toMatch(/className=\{AUTH_PAGE\.tagline\}/);
  });
});

describe('Create account, Confirm and the sheet parts are Daylight (commit 5)', () => {
  const FILES = ['app/(auth)/sign-up.tsx', 'app/(auth)/confirm.tsx', 'src/components/auth/AccountLinkingSheet.tsx', 'src/components/auth/PhoneInputField.tsx', 'src/components/auth/OtpInputField.tsx'];
  it.each(FILES)('%s holds no legacy dark token (nor the old light-on-dark text hexes)', (f) => {
    expect(legacyTokens(read(f))).toEqual([]);
    expect(read(f)).not.toMatch(/#f4f4f5|#f87171|#f59e0b/i);
  });
  it.each(['app/(auth)/sign-up.tsx', 'app/(auth)/confirm.tsx'])('%s takes the lockup from authPage.ts (RR-0583)', (f) => {
    expect(read(f)).toMatch(/className=\{AUTH_PAGE\.wordmark\}/);
    expect(read(f)).toMatch(/className=\{AUTH_PAGE\.tagline\}/);
  });
});
