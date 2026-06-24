import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../src/providers/ThemeProvider';
import { useTranslation } from 'react-i18next';
import { useStats } from '../../src/hooks/useStats';
import { CostPerWearChart } from '../../src/components/stats/CostPerWearChart';
import { MostWornList } from '../../src/components/stats/MostWornList';
import { SectionHeader } from '../../src/components/ui/SectionHeader';
import { EmptyState } from '../../src/components/ui/EmptyState';
import { Card } from '../../src/components/ui/Card';
import { formatPrice } from '../../src/utils/formatters';

export default function StatsScreen() {
  const theme = useTheme();
  const { t } = useTranslation();
  const { summary, costPerWear, categoryDist, mostWorn, isLoading } = useStats();

  const hasData = summary && summary.total_items > 0;

  if (!isLoading && !hasData) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
        <EmptyState
          icon="stats-chart-outline"
          title={t('stats.emptyTitle')}
          subtitle={t('stats.emptySubtitle')}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Header */}
        <View style={{ paddingHorizontal: theme.spacing.xxl, paddingTop: theme.spacing.lg, paddingBottom: theme.spacing.xl }}>
          <Text style={[theme.typography.title, { color: theme.colors.textPrimary }]}>
            {t('stats.title')}
          </Text>
        </View>

        {/* Wardrobe Value Card */}
        {summary && (
          <View style={{ paddingHorizontal: theme.spacing.lg, marginBottom: theme.spacing.xl }}>
            <Card>
              <Text style={[theme.typography.caption, { color: theme.colors.textSecondary, marginBottom: theme.spacing.xs }]}>
                {t('stats.wardrobeValue')}
              </Text>
              <Text style={[theme.typography.statNumber, { color: theme.colors.textPrimary }]}>
                {formatPrice(summary.total_value)}
              </Text>
              <Text style={[theme.typography.caption, { color: theme.colors.textTertiary, marginTop: theme.spacing.xs }]}>
                {summary.total_items} 件单品 · {summary.total_wears} 次穿着
              </Text>
            </Card>
          </View>
        )}

        {/* Cost Per Wear Ranking */}
        {costPerWear.length > 0 && (
          <View style={{ marginBottom: theme.spacing.xl }}>
            <SectionHeader title={t('stats.costPerWear')} />
            <CostPerWearChart data={costPerWear} />
          </View>
        )}

        {/* Category Distribution */}
        {categoryDist.length > 0 && (
          <View style={{ marginBottom: theme.spacing.xl }}>
            <SectionHeader title={t('stats.categoryDistribution')} />
            <View style={{ paddingHorizontal: theme.spacing.lg }}>
              {categoryDist.map((cat) => (
                <View
                  key={cat.category}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingVertical: theme.spacing.sm,
                  }}
                >
                  <Text style={[theme.typography.caption, { color: theme.colors.textPrimary }]}>
                    {t(`categories.${cat.category}`)}
                  </Text>
                  <View style={{ flexDirection: 'row', gap: theme.spacing.lg }}>
                    <Text style={[theme.typography.caption, { color: theme.colors.textSecondary }]}>
                      {cat.count} 件
                    </Text>
                    <Text style={[theme.typography.caption, { color: theme.colors.accent, fontWeight: '600' }]}>
                      {formatPrice(cat.total_value)}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Most Worn */}
        {mostWorn.length > 0 && (
          <View style={{ marginBottom: theme.spacing.xl }}>
            <SectionHeader title={t('stats.mostWorn')} />
            <MostWornList data={mostWorn} />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
