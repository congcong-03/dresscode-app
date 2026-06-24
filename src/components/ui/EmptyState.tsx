import React from 'react';
import { Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../providers/ThemeProvider';
import { Button } from './Button';

interface EmptyStateProps {
  icon?: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({
  icon = 'shirt-outline',
  title,
  subtitle,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  const theme = useTheme();

  return (
    <View
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: theme.spacing.xxxl,
        paddingVertical: theme.spacing.xxxl * 2,
      }}
    >
      <View
        style={{
          width: 90,
          height: 90,
          borderRadius: theme.radii.xl,
          backgroundColor: theme.colors.surfaceSecondary,
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: theme.spacing.xl,
          borderWidth: 1.5,
          borderColor: theme.colors.border,
          borderStyle: 'dashed',
        }}
      >
        <Ionicons name={icon} size={40} color={theme.colors.textTertiary} />
      </View>
      <Text
        style={[
          theme.typography.headline,
          {
            color: theme.colors.textPrimary,
            textAlign: 'center',
            marginBottom: theme.spacing.sm,
          },
        ]}
      >
        {title}
      </Text>
      {subtitle && (
        <Text
          style={[
            theme.typography.caption,
            {
              color: theme.colors.textSecondary,
              textAlign: 'center',
              marginBottom: theme.spacing.xxl,
            },
          ]}
        >
          {subtitle}
        </Text>
      )}
      {actionLabel && onAction && (
        <Button title={actionLabel} onPress={onAction} variant="primary" />
      )}
    </View>
  );
}
