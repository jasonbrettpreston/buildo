import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { dumpDiagnostics } from '@/lib/debug/stateDebug';

interface Props {
  children: React.ReactNode;
}

interface State {
  hasError: boolean;
  errorMessage: string | null;
}

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, errorMessage: null };
  }

  static getDerivedStateFromError(error: unknown): Partial<State> {
    const message =
      error instanceof Error ? error.message : 'An unexpected error occurred.';
    return { hasError: true, errorMessage: message };
  }

  componentDidCatch(error: unknown, _info: React.ErrorInfo): void {
    // Sanitize: log only the error message, never the full error object or
    // componentStack — both can carry user PII (addresses, permit numbers,
    // response bodies) into logs / Sentry. When Phase 8 wires Sentry, pass
    // only the sanitized message + a 'feature' tag; do NOT pass extra: info.
    const safeMessage = error instanceof Error ? error.message : String(error);
    console.error('[ErrorBoundary]', safeMessage);
    // Spec 99 §7.1 + §9.5: dump render/effect counts at the moment of crash.
    // dumpDiagnostics returns '' in production (__DEV__ guard in stateDebug.ts).
    // Guard against logging an empty string in production crashes — would
    // emit a useless blank line to Sentry/Crashlytics on every boundary catch
    // (Gemini WF3-§9.5 review #2 + DeepSeek F6 consensus; Metro DCE strips
    // function bodies but cannot prove dumpDiagnostics()'s return value here).
    const diag = dumpDiagnostics();
    if (diag) console.error(diag);
  }

  handleReset = (): void => {
    this.setState({ hasError: false, errorMessage: null });
  };

  render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        // task-479 (PLAN-479-phone-now commit 3; RR-0546): Daylight, in the Small Pages v8 type and button scale (login.html:72, :128):
        // the paper ground, the ink title 700 22/28, the message 14/20 in the soft grey, a white second button 48 high, radius 12.
        <SafeAreaView testID="error-boundary" className="flex-1 bg-report-page dark:bg-report-page items-center justify-center px-6">
          <Text className="text-report-ink dark:text-report-ink text-[22px] leading-[28px] font-bold text-center mb-2">
            Something went wrong
          </Text>
          {this.state.errorMessage && (
            <Text className="text-report-soft dark:text-report-soft text-[14px] leading-[20px] text-center mb-6">
              {this.state.errorMessage}
            </Text>
          )}
          <Pressable
            onPress={this.handleReset}
            className="min-h-[48px] items-center justify-center rounded-xl bg-report-button dark:bg-report-button border border-report-button-border dark:border-report-button-border px-6 active:opacity-85"
            accessibilityRole="button"
            accessibilityLabel="Try again"
          >
            <Text className="text-report-ink dark:text-report-ink text-[16px] leading-[24px] font-semibold">Try again</Text>
          </Pressable>
        </SafeAreaView>
      );
    }

    return this.props.children;
  }
}
