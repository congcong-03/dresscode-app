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
              {t('home.greeting')}
            </Text>
            <Text style={[theme.typography.title, { color: theme.colors.textPrimary }]}>
              {t('home.title')}
            </Text>
          </View>
          <AnimatedPressable
            onPress={() => router.push('/settings')}
            style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: theme.colors.surface,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Ionicons name="settings-outline" size={20} color={theme.colors.textSecondary} />
          </AnimatedPressable>
        </View>

        {/* Dashboard Stats */}
        <DashboardSummary data={summaryData ?? null} isLoading={summaryLoading} />

        {/* Recently Worn */}
        {recentItems && recentItems.length > 0 && (
          <View style={{ marginTop: theme.spacing.xl }}>
            <SectionHeader title={t('home.recentlyWorn')} />
            <RecentWornRow items={recentItems} />
          </View>
        )}

        {/* Quick Add FAB */}
        <AnimatedPressable
          onPress={() => router.push('/add-item')}
          style={{
            position: 'absolute',
            bottom: 20,
            right: 20,
            width: 56,
            height: 56,
            borderRadius: 28,
            backgroundColor: theme.colors.accent,
            alignItems: 'center',
            justifyContent: 'center',
            shadowColor: theme.colors.accent,
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.35,
            shadowRadius: 8,
            elevation: 6,
          }}
        >
          <Ionicons name="add" size={28} color="#FFF" />
        </AnimatedPressable>
      </ScrollView>
    </SafeAreaView>
  );
}
