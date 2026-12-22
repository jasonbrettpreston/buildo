const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');
const path = require('path');

const config = getDefaultConfig(__dirname);

const finalConfig = withNativeWind(config, { input: './global.css' });

// Redirect react-native-reanimated to a JS-only shim for Expo Go / Maestro
// testing. The real package requires a compiled TurboModule binary that Expo
// Go for SDK 54 does not bundle (4.x vs 3.x arity mismatch on installTurboModule).
// Remove this override once a proper dev build (npx expo run:android) is available.
finalConfig.resolver.extraNodeModules = {
  ...finalConfig.resolver.extraNodeModules,
  'react-native-reanimated': path.resolve(__dirname, 'src/mocks/reanimated-shim.js'),
};

// MF-147 · task-559 (Spec 98 section 4 dated note 2026-12-22): web-only stand-ins for the comparison tool's browser measurement. They act only when
// the platform is web AND REPORT_COMPARE_WEB is 1 (set by tests/e2e/report-compare.config.ts and the lane's export check), so native builds and a
// production web bundle resolve the real packages. Every other request falls through to the resolver this wraps.
const WEB_STAND_INS = {
  'react-native-maps': 'src/mocks/web/react-native-maps.js',
};
const wrapped = finalConfig.resolver.resolveRequest;
finalConfig.resolver.resolveRequest = (context, moduleName, platform) => {
  const standIn = platform === 'web' && process.env.REPORT_COMPARE_WEB === '1' ? WEB_STAND_INS[moduleName] : undefined;
  if (standIn !== undefined) return { type: 'sourceFile', filePath: path.resolve(__dirname, standIn) };
  return wrapped ? wrapped(context, moduleName, platform) : context.resolveRequest(context, moduleName, platform);
};

module.exports = finalConfig;
