import React from 'react';
import { Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../providers/ThemeProvider';
import { Card } from './Card';

interface StatCardProps {
  label: string;
  value: string;
  icon: keyof typeof Ionicons.glyphMap;
  color?: string;
  prefix?: string;
}

export function StatCard({ label, value, icon, color, prefix }: StatCardProps) {
  const theme = useTheme();
  const iconColor = color ?? theme.colors.accent;

  return (
    <Card style={{ flex: 1, minWidth: 150 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: theme.spacing.md }}>
        <View
          style={{
            width: 38,
            height: 38,
            borderRadius: theme.radii.md,
            backgroundColor: iconColor + '20',
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: theme.spacing.sm,
          }}
        >
          <Ionicons name={icon} size={18} color={iconColor} />
        </View>
      </View>
      <Text
        style={[
          theme.typography.statNumber,
          { color: theme.colors.textPrimary, marginBottom: 4 },
        ]}
        numberOfLines={1}
        adjustsFontSizeToFit
      >
        {prefix}{value}
      </Text>
      <Text style={[theme.typography.caption, { color: theme.colors.textSecondary }]}>
        {label}
      </Text>
    </Card>
  );
}
