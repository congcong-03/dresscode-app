import React from 'react';
import { Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useTheme } from '../../providers/ThemeProvider';
import { useTranslation } from 'react-i18next';
import { AnimatedPressable } from '../ui/AnimatedPressable';

interface WearButtonProps {
  onPress: () => void;
  disabled?: boolean;
  wearCount: number;
}

export function WearButton({ onPress, disabled = false, wearCount }: WearButtonProps) {
  const theme = useTheme();
  const { t } = useTranslation();

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress();
  };

  return (
    <AnimatedPressable
      onPress={handlePress}
      disabled={disabled}
      style={{
        backgroundColor: disabled ? theme.colors.surfaceSecondary : theme.colors.accentDark,
        borderRadius: theme.radii.full,
        paddingVertical: theme.spacing.lg,
        paddingHorizontal: theme.spacing.xxxl,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: theme.spacing.sm,
        shadowColor: disabled ? 'transparent' : theme.colors.accent,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
        alignSelf: 'stretch',
      }}
    >
      <Ionicons
        name={disabled ? 'checkmark-circle' : 'footsteps'}
        size={22}
        color={disabled ? theme.colors.textTertiary : '#FFFFFF'}
      />
      <Text
        style={{
          color: disabled ? theme.colors.textTertiary : '#FFFFFF',
          fontSize: 17,
          fontWeight: '700',
        }}
      >
        {disabled ? t('item.alreadyWornToday') : t('item.woreToday')}
      </Text>
      <Text
        style={{
          color: disabled ? theme.colors.textTertiary : 'rgba(255,255,255,0.7)',
          fontSize: 13,
          fontWeight: '500',
        }}
      >
        · {wearCount} {t('item.times')}
      </Text>
    </AnimatedPressable>
  );
}
