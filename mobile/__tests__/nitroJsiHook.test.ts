/** @jest-environment node */
// SPEC LINK: docs/specs/03-mobile/90_mobile_engineering_protocol.md §4 (the tech stack; dated note 2026-11-29: Expo SDK 58, React Native 0.88),
//            §4 Local Persistence (react-native-mmkv, which runs on react-native-nitro-modules).
//
// task-467 McApp card 4, fresh-build proof fix (2026-11-29): on the iOS 27.2 simulator the SDK 58 build threw at import
// "Failed to install Nitro: installJSIBindingsWithRuntime: was not called - JSI Bindings could not be installed!" (react-native-mmkv ->
// react-native-nitro-modules). React Native 0.88's RCTTurboModuleManager.mm calls only the two-argument hook
// installJSIBindingsWithRuntime:callInvoker: (the one-argument fallback of React Native 0.81 is gone); react-native-nitro-modules 0.35.x
// implements only the one-argument form, and 0.36.2 is the first release that implements both. Asserts, on the INSTALLED packages:
// react-native's turbo module manager calls the two-argument hook; the installed Nitro implements it; mobile/package.json pins Nitro at
// 0.36.2 or newer. A plant (the spec put back to ~0.35.6 on an in-memory copy) turns it red. node fs only.
import fs from 'node:fs';
import path from 'node:path';

const MOBILE = path.resolve(__dirname, '..');
const pkgDir = (name: string): string => path.dirname(require.resolve(`${name}/package.json`, { paths: [MOBILE] }));
const TWO_ARG = /installJSIBindingsWithRuntime:\s*\(\s*(?:facebook::)?jsi::Runtime\s*&\s*\)\s*\w+\s+callInvoker:/;

/** True when a package.json spec's floor (its ~ or ^ removed) is 0.36.2 or newer. */
export function nitroSpecOk(spec: string): boolean {
  const m = /^[~^]?(\d+)\.(\d+)\.(\d+)$/.exec(spec);
  if (!m) return false;
  const [maj, min, pat] = [Number(m[1]), Number(m[2]), Number(m[3])];
  return maj > 0 || min > 36 || (min === 36 && pat >= 2);
}

const pkgText = fs.readFileSync(path.join(MOBILE, 'package.json'), 'utf8');
const nitroSpec = (text: string): string => (JSON.parse(text) as { dependencies: Record<string, string> }).dependencies['react-native-nitro-modules'] ?? '';

describe('Nitro installs its JSI bindings on React Native 0.88 (task-467)', () => {
  it('react-native 0.88 calls the two-argument hook installJSIBindingsWithRuntime:callInvoker:', () => {
    const mgr = fs.readFileSync(path.join(pkgDir('react-native'), 'ReactCommon/react/nativemodule/core/platform/ios/ReactCommon/RCTTurboModuleManager.mm'), 'utf8');
    expect(mgr).toContain('respondsToSelector:@selector(installJSIBindingsWithRuntime:callInvoker:)');
  });
  it('the installed react-native-nitro-modules implements that hook', () => {
    const mm = fs.readFileSync(path.join(pkgDir('react-native-nitro-modules'), 'ios/turbomodule/NativeNitroModules+NewArch.mm'), 'utf8');
    expect(TWO_ARG.test(mm)).toBe(true);
  });
  it('mobile/package.json pins react-native-nitro-modules at 0.36.2 or newer', () => {
    expect(nitroSpecOk(nitroSpec(pkgText))).toBe(true);
  });
  it('a plant (the spec back to ~0.35.6) turns the pin red', () => {
    expect(nitroSpecOk(nitroSpec(pkgText.replace(/"react-native-nitro-modules": "[^"]+"/, '"react-native-nitro-modules": "~0.35.6"')))).toBe(false);
    expect(nitroSpecOk('~0.36.5')).toBe(true);
    expect(nitroSpecOk('~0.36.1')).toBe(false);
  });
});
