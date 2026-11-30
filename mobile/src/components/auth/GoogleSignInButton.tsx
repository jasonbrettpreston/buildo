// SPEC LINK: docs/specs/03-mobile/93_mobile_auth.md §4 Google Sign-In Button (dated note 2026-11-30)
// task-479 (PLAN-479-phone-now commit 4; RR-0582, MORNING-DECISIONS.md:3006 "They should follow or be exactly the same are the MAxBLD Small Pages"):
// the second button of Small Pages v8 (login.html:128, :272): white, 1 px #d9d0c1, radius 12, 48 high, the --sh-1 shadow list, the label 600 16/24
// in ink and no logo (the mock draws the words only). The label is the caller's (Continue with Google on Log in and Create account).
import { Pressable, Text, ActivityIndicator } from 'react-native';
import { AUTH_HEX, AUTH_PAGE, AUTH_SHADOW } from '@/constants/authPage';

interface GoogleSignInButtonProps {
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  label?: string;
}

export function GoogleSignInButton({
  onPress,
  loading = false,
  disabled = false,
  label = 'Continue with Google',
}: GoogleSignInButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={loading || disabled}
      style={({ pressed }) => ({
        opacity: loading ? 0.85 : pressed ? 0.85 : 1,
        boxShadow: AUTH_SHADOW.secondary,
      })}
      className={AUTH_PAGE.secondary}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ busy: loading, disabled: loading || disabled }}
      testID="google-sign-in-button"
    >
      {loading ? (
        <ActivityIndicator size="small" color={AUTH_HEX.spinner} />
      ) : (
        <Text className={AUTH_PAGE.secondaryText}>{label}</Text>
      )}
    </Pressable>
  );
}
