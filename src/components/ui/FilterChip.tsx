import React from 'react';
import { Pressable, Text } from 'react-native';
import { useTheme } from '../../providers/ThemeProvider';

interface FilterChipProps {
  label: string;
  selected: boolean;
  onPress: () => void;
}

export function FilterChip({ label, selected, onPress }: FilterChipProps) {
  const theme = useTheme();

  return (
    <Pressable
      onPress={onPress}
      style={{
        backgroundColor: selected ? theme.colors.accent : theme.colors.card,
        paddingHorizontal: theme.spacing.lg,
        paddingVertical: theme.spacing.sm + 2,
        borderRadius: theme.radii.xl,
        borderWidth: 1.5,
        borderColor: selected ? theme.colors.accentDark : theme.colors.border,
      }}
    >
      <Text
        style={{
          fontSize: 13,
          fontWeight: selected ? '700' : '500',
          color: selected ? '#FFFCF5' : theme.colors.textSecondary,
        }}
      >
        {label}
      </Text>
    </Pressable>
  );
}
