// SPEC LINK: docs/specs/03-mobile/98_mobile_testing_protocol.md section 4 dated note 2026-12-22 (MF-147, task-559: the browser measurement is a lane or
//            local step, not a CI step); plan PLAN-559-v2 section 7d.
//
// MF-147 · task-559 · the comparison tool's own e2e config. It runs only tests/e2e/report-compare.measure.ts, one worker, and starts its own Metro web
// server for the phone app (mobile/package.json scripts.web, expo start --web) on port 8099 with the lane flag REPORT_COMPARE_WEB=1, so the web-only
// stand-ins in mobile/metro.config.js act. The root config's testMatch (*.spec.ts) does not match the measure file, so neither the root run nor the
// nightly picks it up. Started by scripts/analysis/report-compare.mjs run, which passes REPORT_COMPARE_PLAN and REPORT_COMPARE_RESULTS.
// Flags read from the Expo CLI help (npx expo start --help, Expo CLI 58.1.22): --web, --port, --localhost; CI=1 turns off file watching.
// The supabase client in the root layout throws at load with no project address or key (mobile/src/lib/supabase.ts:11-15); the server gets a closed
// local port and a placeholder key, so the drawn report makes no network call and no environment file is read.
import os from 'node:os';
import path from 'node:path';
import { defineConfig } from 'playwright/test';

const PORT = 8099;

export default defineConfig({
  testDir: '.',
  testMatch: 'report-compare.measure.ts',
  workers: 1,
  fullyParallel: false,
  retries: 0,
  timeout: 300_000,
  reporter: [['list']],
  // The runner's own output (traces, failure pictures) goes to the system temp folder, never into the repo (plan section 8: no picture committed).
  outputDir: path.join(os.tmpdir(), 'report-compare-results'),
  use: { baseURL: `http://localhost:${PORT}`, headless: true },
  webServer: {
    command: `npx expo start --web --port ${PORT} --localhost`,
    cwd: '../../mobile',
    url: `http://localhost:${PORT}`,
    reuseExistingServer: false,
    timeout: 240_000,
    env: {
      CI: '1',
      BROWSER: 'none',
      REPORT_COMPARE_WEB: '1',
      EXPO_PUBLIC_SUPABASE_URL: 'http://127.0.0.1:9',
      EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY: 'report-compare-placeholder',
    },
  },
});
