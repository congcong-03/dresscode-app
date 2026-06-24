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
        backgroundColor: selected ? theme.colors.accent : theme.colors.surface,
        paddingHorizontal: theme.spacing.md,
        paddingVertical: theme.spacing.xs + 2,
        borderRadius: theme.radii.full,
        borderWidth: 1,
        borderColor: selected ? theme.colors.accent : theme.colors.borderLight,
      }}
    >
      <Text
        style={{
          fontSize: 13,
          fontWeight: selected ? '600' : '400',
          color: selected ? '#FFFFFF' : theme.colors.textSecondary,
        }}
      >
        {label}
      </Text>
    </Pressable>
  );
}
