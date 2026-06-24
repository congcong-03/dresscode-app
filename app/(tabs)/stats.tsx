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
import { Ionicons } from '@expo/vector-icons';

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
          <Text style={[theme.typography.title, { color: theme.colors.textPrimary, fontFamily: 'ZCOOLKuaiLe' }]}>
            {t('stats.title')}
          </Text>
        </View>

        {/* Wardrobe Value Card */}
        {summary && (
          <View style={{ paddingHorizontal: theme.spacing.lg, marginBottom: theme.spacing.xl }}>
            <Card>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <View>
                  <Text style={[theme.typography.caption, { color: theme.colors.textSecondary, marginBottom: theme.spacing.xs }]}>
                    {t('stats.wardrobeValue')}
                  </Text>
                  <Text style={[theme.typography.statNumber, { color: theme.colors.textPrimary }]}>
                    {formatPrice(summary.total_value)}
                  </Text>
                </View>
                <View
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: theme.radii.lg,
                    backgroundColor: theme.colors.accentLight,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Ionicons name="wallet" size={26} color={theme.colors.accentDark} />
                </View>
              </View>
              <View style={{ flexDirection: 'row', marginTop: theme.spacing.md, gap: theme.spacing.xxl }}>
                <View>
                  <Text style={[theme.typography.subtitle, { color: theme.colors.textPrimary }]}>
                    {summary.total_items}
                  </Text>
                  <Text style={[theme.typography.label, { color: theme.colors.textTertiary }]}>件单品</Text>
                </View>
                <View>
                  <Text style={[theme.typography.subtitle, { color: theme.colors.textPrimary }]}>
                    {summary.total_wears}
                  </Text>
                  <Text style={[theme.typography.label, { color: theme.colors.textTertiary }]}>次穿着</Text>
                </View>
              </View>
            </Card>
          </View>
        )}

        {/* Cost Per Wear Ranking */}
        {costPerWear.length > 0 && (
          <View style={{ marginBottom: theme.spacing.xl }}>
            <SectionHeader title={`📊 ${t('stats.costPerWear')}`} />
            <CostPerWearChart data={costPerWear} />
          </View>
        )}

        {/* Category Distribution */}
        {categoryDist.length > 0 && (
          <View style={{ marginBottom: theme.spacing.xl }}>
            <SectionHeader title={`🏷️ ${t('stats.categoryDistribution')}`} />
            <View style={{ paddingHorizontal: theme.spacing.lg }}>
              {categoryDist.map((cat) => (
                <View
                  key={cat.category}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingVertical: theme.spacing.md,
                    paddingHorizontal: theme.spacing.lg,
                    backgroundColor: theme.colors.card,
                    borderRadius: theme.radii.md,
                    marginBottom: theme.spacing.sm,
                    borderWidth: 1,
                    borderColor: theme.colors.borderLight,
                  }}
                >
                  <Text style={[theme.typography.caption, { color: theme.colors.textPrimary, fontWeight: '600' }]}>
                    {t(`categories.${cat.category}`)}
                  </Text>
                  <View style={{ flexDirection: 'row', gap: theme.spacing.lg }}>
                    <Text style={[theme.typography.caption, { color: theme.colors.textSecondary }]}>
                      {cat.count} 件
                    </Text>
                    <Text style={[theme.typography.caption, { color: theme.colors.accentDark, fontWeight: '700' }]}>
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
            <SectionHeader title={`👑 ${t('stats.mostWorn')}`} />
            <MostWornList data={mostWorn} />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
