import React from 'react';
import { TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../providers/ThemeProvider';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
}

export function SearchBar({ value, onChangeText, placeholder }: SearchBarProps) {
  const theme = useTheme();

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.colors.surface,
        borderRadius: theme.radii.md,
        paddingHorizontal: theme.spacing.md,
        height: 40,
        borderWidth: 0.5,
        borderColor: theme.colors.borderLight,
      }}
    >
      <Ionicons name="search" size={18} color={theme.colors.textTertiary} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={theme.colors.textTertiary}
        style={{
          flex: 1,
          marginLeft: theme.spacing.sm,
          fontSize: 15,
          color: theme.colors.textPrimary,
        }}
        returnKeyType="search"
      />
      {value.length > 0 && (
        <Ionicons
          name="close-circle"
          size={18}
          color={theme.colors.textTertiary}
          onPress={() => onChangeText('')}
        />
      )}
    </View>
  );
}
