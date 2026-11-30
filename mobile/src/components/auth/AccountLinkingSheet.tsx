// SPEC LINK: docs/specs/03-mobile/93_mobile_auth.md §3.2 Account Linking, §4 Account Linking Bottom Sheet
//
// P2-G7: Supabase Auth has no `fetchSignInMethodsForEmail` equivalent — a
// deliberate anti-account-enumeration design choice. The sheet therefore
// names ONLY the attempted method ({newMethod}); the old `existingMethod`
// prop and the Firebase provider-ID → display-name `providerName()` mapper
// are removed. The primary action is a generic "Back to sign in" that
// returns the user to the standard sign-in stack — they pick their original
// method themselves (Spec 93 §4 Account Linking Bottom Sheet).
// task-479 (PLAN-479-phone-now commit 5; RR-0546, MORNING-DECISIONS.md:2824 "Every web or app page is in Dayligtht - no confusion"): the sheet in Daylight on white, left aligned as the auth family (authPage.ts), and the copy reworded to Log in with the pages (Spec 93 :337 dated note 2026-11-30): "Back to log in", "Log in with your original method".
import { forwardRef, useImperativeHandle, useRef, useCallback } from 'react';
import { View, Text, Pressable } from 'react-native';
import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';
import { Link2 } from 'lucide-react-native';
import { AUTH_HEX, AUTH_PAGE, AUTH_SHADOW } from '@/constants/authPage';

interface AccountLinkingSheetProps {
  newMethod: string;
  onLinkPress: () => void;
  onDismiss: () => void;
}

export interface AccountLinkingSheetRef {
  expand: () => void;
  close: () => void;
}

export const AccountLinkingSheet = forwardRef<AccountLinkingSheetRef, AccountLinkingSheetProps>(
  ({ newMethod, onLinkPress, onDismiss }, ref) => {
    const sheetRef = useRef<BottomSheet>(null);

    useImperativeHandle(ref, () => ({
      expand: () => sheetRef.current?.expand(),
      close: () => sheetRef.current?.close(),
    }));

    const handleSheetChanges = useCallback(
      (index: number) => {
        if (index === -1) onDismiss();
      },
      [onDismiss],
    );

    return (
      <BottomSheet
        ref={sheetRef}
        index={-1}
        snapPoints={['50%']}
        enablePanDownToClose
        keyboardBehavior="interactive"
        backgroundStyle={{ backgroundColor: AUTH_HEX.sheet }}
        handleIndicatorStyle={{ backgroundColor: AUTH_HEX.sheetHandle }}
        onChange={handleSheetChanges}
      >
        <BottomSheetView style={{ flex: 1, padding: 24 }}>
          <View className="mb-[12px] items-start">
            <Link2 size={24} color={AUTH_HEX.mark} />
          </View>
          <Text className={AUTH_PAGE.sheetTitle}>Email already registered</Text>
          <Text className={AUTH_PAGE.sheetLead}>
            An account with this email already exists. Log in with your original method, then
            link your {newMethod} account from there.
          </Text>
          <Pressable
            onPress={onLinkPress}
            style={{ boxShadow: AUTH_SHADOW.primary }}
            className={AUTH_PAGE.primary}
            accessibilityRole="button"
            accessibilityLabel="Back to log in"
          >
            <Text className={AUTH_PAGE.primaryText}>Back to log in</Text>
          </Pressable>
          <Pressable
            onPress={() => sheetRef.current?.close()}
            className={`${AUTH_PAGE.textButton} mt-[12px]`}
            accessibilityRole="button"
            accessibilityLabel="Cancel"
          >
            <Text className={AUTH_PAGE.textButtonText} style={{ textDecorationColor: AUTH_HEX.underlineSoft }}>Cancel</Text>
          </Pressable>
        </BottomSheetView>
      </BottomSheet>
    );
  },
);

AccountLinkingSheet.displayName = 'AccountLinkingSheet';
