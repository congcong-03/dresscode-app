import React from 'react';
import { View, Text, FlatList } from 'react-native';
import { Image } from 'expo-image';
import { useTheme } from '../../providers/ThemeProvider';
import { CostPerWearStat } from '../../types/database';
import { formatPrice } from '../../utils/formatters';

interface CostPerWearChartProps {
  data: CostPerWearStat[];
}

export function CostPerWearChart({ data }: CostPerWearChartProps) {
  const theme = useTheme();

  const maxCPW = Math.max(...data.map((d) => d.cost_per_wear), 1);

  return (
    <View style={{ paddingHorizontal: theme.spacing.lg }}>
      {data.slice(0, 10).map((item, index) => (
        <View
          key={item.id}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            paddingVertical: theme.spacing.sm,
            gap: theme.spacing.md,
          }}
        >
          {/* Rank */}
          <Text
            style={{
              width: 20,
              fontSize: 13,
              fontWeight: '600',
              color: index < 3 ? theme.colors.accent : theme.colors.textSecondary,
              textAlign: 'center',
            }}
          >
            {index + 1}
          </Text>

          {/* Image */}
          <View
            style={{
              width: 36,
              height: 36,
              borderRadius: 8,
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

          {/* Info & Bar */}
          <View style={{ flex: 1 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 2 }}>
              <Text
                style={[theme.typography.caption, { fontWeight: '500', color: theme.colors.textPrimary }]}
                numberOfLines={1}
              >
                {item.name}
              </Text>
              <Text style={[theme.typography.caption, { fontWeight: '600', color: theme.colors.accent }]}>
                {formatPrice(item.cost_per_wear)}
              </Text>
            </View>
            <View
              style={{
                height: 4,
                backgroundColor: theme.colors.surfaceSecondary,
                borderRadius: 2,
                overflow: 'hidden',
              }}
            >
              <View
                style={{
                  height: '100%',
                  width: `${Math.min((item.cost_per_wear / maxCPW) * 100, 100)}%`,
                  backgroundColor: theme.colors.accent,
                  borderRadius: 2,
                }}
              />
            </View>
            <Text style={[theme.typography.label, { color: theme.colors.textTertiary, marginTop: 1 }]}>
              {item.wear_count} 次穿着
            </Text>
          </View>
        </View>
      ))}
    </View>
  );
}
