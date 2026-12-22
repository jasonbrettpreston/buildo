// SPEC LINK: docs/specs/03-mobile/98_mobile_testing_protocol.md section 4 dated note 2026-12-22 (MF-147, task-559: the browser measurement route);
//            docs/specs/02-web-admin/mcadopt-standard.md (the mock as the standard); plan PLAN-559-v2 section 5.
//
// MF-147 · task-559: the dev-only harness route the comparison tool draws in a browser. It mounts the existing ReportPageHost with a captured test
// page that the measure spec sets on globalThis before load (Spec 90 section 5: no window or document read). The body and the host require sit only
// inside the positive __DEV__ branch, which Metro and Hermes constant-fold, so a production bundle keeps only the redirect to sign-in.
import * as React from 'react';
import { Redirect } from 'expo-router';

declare global {
  // The measure spec's input: the test page's fields under the host's own prop names (view, lifecycle, screen, checked, lineElapsedMs, address,
  // content). Set only by the spec with page.addInitScript; absent everywhere else.
  // eslint-disable-next-line no-var
  var __REPORT_COMPARE__: Record<string, unknown> | undefined;
}

const NOOP = (): void => undefined;

export default function ReportCompare(): React.ReactElement {
  if (__DEV__) {
    const { ReportPageHost } = require('@/components/surfaces/ReportPageHost') as typeof import('@/components/surfaces/ReportPageHost');
    type Props = React.ComponentProps<typeof ReportPageHost>;
    const f = (globalThis.__REPORT_COMPARE__ ?? {}) as Partial<Props>;
    return (
      <ReportPageHost
        {...f}
        view={f.view ?? null}
        lifecycle={f.lifecycle ?? 'loading'}
        content={f.content ?? {}}
        onRetry={NOOP}
        onBack={NOOP}
        onOpen={NOOP}
      />
    );
  }
  return <Redirect href="/(auth)/sign-in" />;
}
