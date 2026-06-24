import React from 'react';
import { Text, ActivityIndicator } from 'react-native';
import { useTheme } from '../../providers/ThemeProvider';
import { AnimatedPressable } from './AnimatedPressable';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  disabled?: boolean;
  loading?: boolean;
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export function Button({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
  size = 'md',
  fullWidth = false,
}: ButtonProps) {
  const theme = useTheme();
  const { colors, radii, spacing } = theme;

  const getBgColor = () => {
    if (disabled) return colors.borderLight;
    switch (variant) {
      case 'primary': return colors.accent;
      case 'secondary': return 'transparent';
      case 'ghost': return 'transparent';
      case 'danger': return colors.error;
    }
  };

  const getTextColor = () => {
    if (disabled) return colors.textTertiary;
    switch (variant) {
      case 'primary': return '#FFFCF5';
      case 'secondary': return colors.accentDark;
      case 'ghost': return colors.textSecondary;
      case 'danger': return '#FFFCF5';
    }
  };

  const getPaddingV = () => {
    switch (size) {
      case 'sm': return spacing.sm;
      case 'md': return spacing.md - 2;
      case 'lg': return spacing.lg;
    }
  };

  const getFontSize = () => {
    switch (size) {
      case 'sm': return 14;
      case 'md': return 16;
      case 'lg': return 17;
    }
  };

  return (
    <AnimatedPressable
      onPress={onPress}
      disabled={disabled || loading}
      style={[
        {
          backgroundColor: getBgColor(),
          paddingVertical: getPaddingV(),
          paddingHorizontal: spacing.xxl,
          borderRadius: radii.lg,
          borderWidth: variant === 'secondary' ? 1.5 : 0,
          borderColor: variant === 'secondary' ? colors.accentDark : 'transparent',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'row',
          gap: spacing.sm,
          alignSelf: fullWidth ? 'stretch' : 'center',
        },
      ]}
    >
      {loading && <ActivityIndicator size="small" color={getTextColor()} />}
      <Text
        style={{
          color: getTextColor(),
          fontSize: getFontSize(),
          fontWeight: '700',
          letterSpacing: 0.3,
        }}
      >
        {title}
      </Text>
    </AnimatedPressable>
  );
}
