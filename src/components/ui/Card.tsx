import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { BlurView } from 'expo-blur';
import { useTheme } from '../../providers/ThemeProvider';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  translucent?: boolean;
  padding?: number;
}

export function Card({ children, style, translucent = false, padding }: CardProps) {
  const theme = useTheme();
  const { colors, shadows, radii } = theme;
  const p = padding ?? theme.spacing.lg;

  if (translucent) {
    return (
      <BlurView
        tint={colors.blurTint}
        intensity={20}
        style={[
          {
            borderRadius: radii.lg,
            overflow: 'hidden',
          },
          shadows.card,
          style,
        ]}
      >
        <View
          style={{
            padding: p,
            backgroundColor: colors.cardTranslucent,
            borderRadius: radii.lg,
          }}
        >
          {children}
        </View>
      </BlurView>
    );
  }

  return (
    <View
      style={[
        {
          backgroundColor: colors.card,
          borderRadius: radii.lg,
          padding: p,
          borderWidth: 0.5,
          borderColor: colors.borderLight,
        },
        shadows.card,
        style,
      ]}
    >
      {children}
    </View>
  );
}
