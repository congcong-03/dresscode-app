import React from 'react';
import { View } from 'react-native';
import { useTheme } from '../../providers/ThemeProvider';
import { useTranslation } from 'react-i18next';
import { StatCard } from '../ui/StatCard';
import { WardrobeSummary } from '../../types/database';
import { formatPrice, formatCount } from '../../utils/formatters';

interface DashboardSummaryProps {
  data: WardrobeSummary | null;
  isLoading: boolean;
}

export function DashboardSummary({ data, isLoading }: DashboardSummaryProps) {
  const theme = useTheme();
  const { t } = useTranslation();

  return (
    <View style={{ paddingHorizontal: theme.spacing.lg }}>
      <View style={{ flexDirection: 'row', gap: theme.spacing.md, flexWrap: 'wrap' }}>
        <StatCard
          label={t('home.totalItems')}
          value={data ? formatCount(data.total_items) : '—'}
          icon="shirt-outline"
          color={theme.colors.accent}
        />
        <StatCard
          label={t('home.totalValue')}
          value={data ? formatPrice(data.total_value) : '—'}
          icon="wallet-outline"
          color="#34C759"
        />
      </View>
      <View style={{ flexDirection: 'row', gap: theme.spacing.md, marginTop: theme.spacing.md }}>
        <StatCard
          label={t('home.totalWears')}
          value={data ? formatCount(data.total_wears) : '—'}
          icon="footsteps"
          color="#FF9500"
        />
        <StatCard
          label={t('home.avgCostPerWear')}
          value={data?.avg_cost_per_wear ? `¥${data.avg_cost_per_wear.toFixed(2)}` : '—'}
          icon="trending-down"
          color="#6B9BD2"
        />
      </View>
    </View>
  );
}
