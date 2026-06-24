import React from 'react';
import { Text, View } from 'react-native';
import { useTheme } from '../../providers/ThemeProvider';

interface TagProps {
  label: string;
  color: string;
  selected?: boolean;
  small?: boolean;
  onPress?: () => void;
}

export function Tag({ label, color, selected = true, small = false }: TagProps) {
  const theme = useTheme();

  return (
    <View
      style={{
        backgroundColor: selected ? color + '18' : 'transparent',
        paddingHorizontal: small ? theme.spacing.sm : theme.spacing.md,
        paddingVertical: small ? 2 : theme.spacing.xs,
        borderRadius: theme.radii.full,
        borderWidth: 1,
        borderColor: selected ? color + '40' : theme.colors.border,
      }}
    >
      <Text
        style={{
          fontSize: small ? 11 : 12,
          fontWeight: '500',
          color: selected ? color : theme.colors.textTertiary,
        }}
      >
        {label}
      </Text>
    </View>
  );
}
