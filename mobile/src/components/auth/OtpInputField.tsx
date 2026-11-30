// SPEC LINK: docs/specs/03-mobile/93_mobile_auth.md §4 OTP Entry
// Wraps input-otp-native using its actual render-prop API.
// The spec text described `pinCount` / `cellStyle` / `focusedCellStyle` props —
// those do NOT exist in v0.6.0. The library uses a render-prop pattern where
// each slot is rendered manually with full styling control.
// task-479 (PLAN-479-phone-now commit 5; RR-0546, MORNING-DECISIONS.md:2824 "Every web or app page is in Dayligtht - no confusion"): the six cells in Daylight: white, 2 px #8a8172, the active cell #9a4a07 (the focus colour), a wrong code #b3261e, digits in ink.
import { OTPInput } from 'input-otp-native';
import { View, Text } from 'react-native';

/** The Daylight twins of report-card, report-field, report-amber-ink, report-no and report-ink (the library takes style objects, not classes). */
const OTP_HEX = { cell: '#ffffff', edge: '#8a8172', active: '#9a4a07', error: '#b3261e', digit: '#1d1b18' } as const;

interface OtpInputFieldProps {
  maxLength?: number;
  onComplete: (code: string) => void;
  onChange?: (value: string) => void;
  errorMode?: boolean;
  autoFocus?: boolean;
}

export function OtpInputField({
  maxLength = 6,
  onComplete,
  onChange,
  errorMode = false,
  autoFocus = true,
}: OtpInputFieldProps) {
  return (
    <View className="flex-row gap-2 justify-start">
      <OTPInput
        maxLength={maxLength}
        onComplete={onComplete}
        onChange={onChange}
        autoFocus={autoFocus}
        testID="otp-input"
        render={({ slots }) => (
          <View style={{ flexDirection: 'row', gap: 8, justifyContent: 'center' }}>
            {slots.map((slot, idx) => (
              <View
                key={idx}
                style={{
                  width: 48,
                  height: 56,
                  borderRadius: 12,
                  backgroundColor: OTP_HEX.cell,
                  borderWidth: 2,
                  borderColor: errorMode
                    ? OTP_HEX.error
                    : slot.isActive
                      ? OTP_HEX.active
                      : OTP_HEX.edge,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text
                  style={{
                    color: OTP_HEX.digit,
                    fontSize: 24,
                    fontFamily: 'SpaceMono',
                  }}
                >
                  {slot.char ?? (slot.hasFakeCaret ? '|' : '')}
                </Text>
              </View>
            ))}
          </View>
        )}
      />
    </View>
  );
}
