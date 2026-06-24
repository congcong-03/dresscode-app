import React from 'react';
import { Text, View, Pressable } from 'react-native';
import { useTheme } from '../../providers/ThemeProvider';

interface SectionHeaderProps {
  title: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function SectionHeader({ title, actionLabel, onAction }: SectionHeaderProps) {
  const theme = useTheme();

  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: theme.spacing.lg,
        paddingVertical: theme.spacing.md,
      }}
    >
      <Text style={[theme.typography.subtitle, { color: theme.colors.textPrimary }]}>
        {title}
      </Text>
      {actionLabel && onAction && (
        <Pressable onPress={onAction}>
          <Text style={[theme.typography.caption, { color: theme.colors.accentDark, fontWeight: '600' }]}>
            {actionLabel}
          </Text>
        </Pressable>
      )}
    </View>
  );
}
