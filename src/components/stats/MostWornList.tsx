import React from 'react';
import { View, Text } from 'react-native';
import { Image } from 'expo-image';
import { useTheme } from '../../providers/ThemeProvider';
import { MostWornItem } from '../../types/database';

interface MostWornListProps {
  data: MostWornItem[];
}

export function MostWornList({ data }: MostWornListProps) {
  const theme = useTheme();

  return (
    <View style={{ paddingHorizontal: theme.spacing.lg }}>
      {data.map((item, index) => (
        <View
          key={item.id}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            paddingVertical: theme.spacing.sm,
            paddingHorizontal: theme.spacing.md,
            marginBottom: theme.spacing.xs,
            gap: theme.spacing.md,
            backgroundColor: theme.colors.card,
            borderRadius: theme.radii.md,
            borderWidth: 1,
            borderColor: theme.colors.borderLight,
          }}
        >
          <Text
            style={{
              width: 22,
              fontSize: 13,
              fontWeight: '700',
              color: index < 3 ? theme.colors.warning : theme.colors.textSecondary,
              textAlign: 'center',
            }}
          >
            {index + 1}
          </Text>

          <View
            style={{
              width: 42,
              height: 42,
              borderRadius: theme.radii.md,
              backgroundColor: theme.colors.surfaceSecondary,
              overflow: 'hidden',
            }}
          >
            {item.image_url && (
              <Image
                source={{ uri: item.image_url }}
                style={{ width: '100%', height: '100%' }}
                contentFit="cover"
              />
            )}
          </View>

          <View style={{ flex: 1 }}>
            <Text
              style={[theme.typography.caption, { fontWeight: '600', color: theme.colors.textPrimary }]}
              numberOfLines={1}
            >
              {item.name}
            </Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 2, gap: theme.spacing.xs }}>
              <Text style={[theme.typography.label, { color: theme.colors.textTertiary }]}>
                {item.wear_count} 次
              </Text>
              {/* Progress bar */}
              <View
                style={{
                  flex: 1,
                  height: 4,
                  backgroundColor: theme.colors.surfaceSecondary,
                  borderRadius: 2,
                }}
              >
                <View
                  style={{
                    height: '100%',
                    width: `${Math.min(item.wear_percentage, 100)}%`,
                    backgroundColor: theme.colors.warning,
                    borderRadius: 2,
                  }}
                />
              </View>
              <Text style={[theme.typography.label, { color: theme.colors.textTertiary }]}>
                {item.wear_percentage}%
              </Text>
            </View>
          </View>
        </View>
      ))}
    </View>
  );
}
