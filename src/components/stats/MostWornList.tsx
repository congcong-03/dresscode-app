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
            gap: theme.spacing.md,
          }}
        >
          <Text
            style={{
              width: 20,
              fontSize: 13,
              fontWeight: '600',
              color: index < 3 ? '#FF9500' : theme.colors.textSecondary,
              textAlign: 'center',
            }}
          >
            {index + 1}
          </Text>

          <View
            style={{
              width: 40,
              height: 40,
              borderRadius: 10,
              backgroundColor: theme.colors.surface,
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
              style={[theme.typography.caption, { fontWeight: '500', color: theme.colors.textPrimary }]}
              numberOfLines={1}
            >
              {item.name}
            </Text>
            <Text style={[theme.typography.label, { color: theme.colors.textTertiary }]}>
              {item.wear_count} 次 · {item.wear_percentage}%
            </Text>
          </View>

          {/* Progress bar */}
          <View
            style={{
              width: 60,
              height: 4,
              backgroundColor: theme.colors.surfaceSecondary,
              borderRadius: 2,
            }}
          >
            <View
              style={{
                height: '100%',
                width: `${Math.min(item.wear_percentage, 100)}%`,
                backgroundColor: '#FF9500',
                borderRadius: 2,
              }}
            />
          </View>
        </View>
      ))}
    </View>
  );
}
