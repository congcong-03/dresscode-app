import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../src/providers/ThemeProvider';
import { useTranslation } from 'react-i18next';
import { useWardrobeSummary } from '../../src/hooks/useStats';
import { useRecentWornItems } from '../../src/hooks/useClothingItems';
import { DashboardSummary } from '../../src/components/home/DashboardSummary';
import { RecentWornRow } from '../../src/components/home/RecentWornRow';
import { SectionHeader } from '../../src/components/ui/SectionHeader';
import { AnimatedPressable } from '../../src/components/ui/AnimatedPressable';

export default function HomeScreen() {
  const theme = useTheme();
  const { t } = useTranslation();
  const router = useRouter();
  const [results] = useWardrobeSummary();
  const { data: summaryData, isLoading: summaryLoading } = results;
  const { data: recentItems } = useRecentWornItems();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Header */}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingHorizontal: theme.spacing.xxl,
            paddingTop: theme.spacing.lg,
            paddingBottom: theme.spacing.xl,
          }}
        >
          <View>
            <Text style={[theme.typography.caption, { color: theme.colors.textSecondary }]}>
              {t('home.greeting')} 👋
            </Text>
            <Text style={[theme.typography.title, { color: theme.colors.textPrimary, fontFamily: 'ZCOOLKuaiLe' }]}>
              {t('home.title')}
            </Text>
          </View>
          <AnimatedPressable
            onPress={() => router.push('/settings')}
            style={{
              width: 42,
              height: 42,
              borderRadius: theme.radii.lg,
              backgroundColor: theme.colors.card,
              alignItems: 'center',
              justifyContent: 'center',
              borderWidth: 1.5,
              borderColor: theme.colors.borderLight,
            }}
          >
            <Ionicons name="settings-outline" size={20} color={theme.colors.textSecondary} />
          </AnimatedPressable>
        </View>

        {/* Weather / Date row */}
        <View
          style={{
            marginHorizontal: theme.spacing.lg,
            marginBottom: theme.spacing.xl,
            paddingHorizontal: theme.spacing.lg,
            paddingVertical: theme.spacing.md + 2,
            backgroundColor: theme.colors.card,
            borderRadius: theme.radii.lg,
            borderWidth: 1.5,
            borderColor: theme.colors.border,
            borderStyle: 'dashed',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: theme.spacing.sm }}>
            <Text style={{ fontSize: 18 }}>☀️</Text>
            <Text style={[theme.typography.caption, { color: theme.colors.textSecondary }]}>
              6月24日 周三 · 上海
            </Text>
          </View>
          <Text style={[theme.typography.caption, { color: theme.colors.accentDark, fontWeight: '600' }]}>
            📅 28°
          </Text>
        </View>

        {/* Dashboard Stats */}
        <DashboardSummary data={summaryData ?? null} isLoading={summaryLoading} />

        {/* Recently Worn */}
        {recentItems && recentItems.length > 0 && (
          <View style={{ marginTop: theme.spacing.xl }}>
            <SectionHeader
              title={`🌟 ${t('home.recentlyWorn')}`}
              actionLabel="查看全部 →"
              onAction={() => router.push('/wardrobe')}
            />
            <RecentWornRow items={recentItems} />
          </View>
        )}

        {/* Quick Add FAB */}
        <AnimatedPressable
          onPress={() => router.push('/add-item')}
          style={{
            position: 'absolute',
            bottom: 8,
            right: 8,
            width: 56,
            height: 56,
            borderRadius: 28,
            backgroundColor: theme.colors.accent,
            alignItems: 'center',
            justifyContent: 'center',
            shadowColor: theme.colors.accentDark,
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 10,
            elevation: 6,
          }}
        >
          <Ionicons name="add" size={28} color="#FFFCF5" />
        </AnimatedPressable>
      </ScrollView>
    </SafeAreaView>
  );
}
