import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../providers/ThemeProvider';
import { useTranslation } from 'react-i18next';
import { WardrobeSummary } from '../../types/database';
import { formatPrice, formatCount } from '../../utils/formatters';

interface DashboardSummaryProps {
  data: WardrobeSummary | null;
  isLoading: boolean;
}

export function DashboardSummary({ data, isLoading }: DashboardSummaryProps) {
  const theme = useTheme();
  const { t } = useTranslation();

  const cards = [
    {
      label: t('home.totalItems'),
      value: data ? formatCount(data.total_items) : '—',
      icon: 'shirt-outline' as const,
      color: theme.colors.accent,
    },
    {
      label: t('home.totalValue'),
      value: data ? formatPrice(data.total_value) : '—',
      icon: 'wallet-outline' as const,
      color: '#7BA878',
    },
    {
      label: t('home.totalWears'),
      value: data ? formatCount(data.total_wears) : '—',
      icon: 'footsteps' as const,
      color: theme.colors.warning,
    },
    {
      label: t('home.avgCostPerWear'),
      value: data?.avg_cost_per_wear ? `¥${data.avg_cost_per_wear.toFixed(1)}` : '—',
      icon: 'trending-down' as const,
      color: theme.colors.accentDark,
    },
  ];

  return (
    <View style={{ paddingHorizontal: theme.spacing.lg }}>
      <View style={{ flexDirection: 'row', gap: theme.spacing.sm, flexWrap: 'wrap' }}>
        {cards.map((card) => (
          <View
            key={card.label}
            style={{
              flex: 1,
              minWidth: '45%',
              backgroundColor: theme.colors.card,
              borderRadius: theme.radii.lg,
              padding: theme.spacing.lg,
              borderWidth: 1.5,
              borderColor: theme.colors.borderLight,
              shadowColor: theme.shadows.card.shadowColor,
              shadowOffset: theme.shadows.card.shadowOffset,
              shadowOpacity: theme.shadows.card.shadowOpacity,
              shadowRadius: theme.shadows.card.shadowRadius,
              elevation: theme.shadows.card.elevation,
            }}
          >
            <View
              style={{
                width: 38,
                height: 38,
                borderRadius: theme.radii.md,
                backgroundColor: card.color + '20',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: theme.spacing.md,
              }}
            >
              <Ionicons name={card.icon} size={18} color={card.color} />
            </View>
            <Text
              style={[
                theme.typography.statNumber,
                { color: theme.colors.textPrimary, marginBottom: 4 },
              ]}
              numberOfLines={1}
              adjustsFontSizeToFit
            >
              {card.value}
            </Text>
            <Text style={[theme.typography.caption, { color: theme.colors.textSecondary }]}>
              {card.label}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}
