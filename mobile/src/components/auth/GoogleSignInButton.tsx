// SPEC LINK: docs/specs/03-mobile/93_mobile_auth.md §4 Google Sign-In Button (dated note 2026-11-30)
// task-479 (PLAN-479-phone-now commit 4; RR-0582, MORNING-DECISIONS.md:3006 "They should follow or be exactly the same are the MAxBLD Small Pages"):
// the second button of Small Pages v8 (login.html:128, :272): white, 1 px #d9d0c1, radius 12, 48 high, the --sh-1 shadow list, the label 600 16/24
// in ink. The label is the caller's (Continue with Google on Log in and Create account).
// Dated 2026-11-30 (task-479; RR-0605 item 3, MORNING-DECISIONS.md:3109, operator, verbatim: "3. yes", to putting Google's G logo back): the G mark
// the button had before commit 4 (20 px, Google's four colours) sits 12 px before the words again, a ruled departure from the mock (D10), which
// draws the words only; Google's branding guidance asks for the G on a Google sign-in button.
import { Pressable, Text, ActivityIndicator, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { AUTH_HEX, AUTH_PAGE, AUTH_SHADOW } from '@/constants/authPage';

interface GoogleSignInButtonProps {
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  label?: string;
}

// Google "G" logo SVG (Material brand mark — public Google identity), as before commit 4.
function GoogleLogo() {
  return (
    <Svg width={20} height={20} viewBox="0 0 48 48" testID="google-g-mark">
      <Path
        fill="#FFC107"
        d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.7-6.1 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"
      />
      <Path
        fill="#FF3D00"
        d="M6.3 14.1l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.1z"
      />
      <Path
        fill="#4CAF50"
        d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2c-2 1.4-4.5 2.4-7.2 2.4-5.2 0-9.6-3.3-11.3-8L6.1 33c3.3 6.5 10.1 11 17.9 11z"
      />
      <Path
        fill="#1976D2"
        d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.3 4.3-4.1 5.6l6.2 5.2C39.9 35.6 44 30.4 44 24c0-1.3-.1-2.4-.4-3.5z"
      />
    </Svg>
  );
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
        <>
          <View className="mr-[12px]" testID="google-g-mark-box">
            <GoogleLogo />
          </View>
          <Text className={AUTH_PAGE.secondaryText}>{label}</Text>
        </>
      )}
    </Pressable>
  );
}
