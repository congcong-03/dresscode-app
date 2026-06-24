import React, { useState, useCallback } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../src/providers/ThemeProvider';
import { useTranslation } from 'react-i18next';
import { useClothingItems } from '../../src/hooks/useClothingItems';
import { useTags } from '../../src/hooks/useTags';
import { ClothingGrid } from '../../src/components/clothing/ClothingGrid';
import { SearchBar } from '../../src/components/ui/SearchBar';
import { FilterChip } from '../../src/components/ui/FilterChip';
import { ClothingCategory } from '../../src/types/database';
import { CATEGORIES } from '../../src/constants/categories';
import { AnimatedPressable } from '../../src/components/ui/AnimatedPressable';

type SortOption = 'created_at_desc' | 'wear_count_desc' | 'price_desc' | 'price_asc';

export default function WardrobeScreen() {
  const theme = useTheme();
  const { t } = useTranslation();
  const router = useRouter();

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<ClothingCategory | undefined>(undefined);
  const [tagFilter, setTagFilter] = useState<string | undefined>(undefined);
  const [sort, setSort] = useState<SortOption>('created_at_desc');

  const { data: allTags } = useTags();

  const getSortParams = useCallback((s: SortOption) => {
    switch (s) {
      case 'created_at_desc': return { sortBy: 'created_at' as const, sortOrder: 'desc' as const };
      case 'wear_count_desc': return { sortBy: 'wear_count' as const, sortOrder: 'desc' as const };
      case 'price_desc': return { sortBy: 'price' as const, sortOrder: 'desc' as const };
      case 'price_asc': return { sortBy: 'price' as const, sortOrder: 'asc' as const };
    }
  }, []);

  const { data: items, isLoading } = useClothingItems({
    category: categoryFilter,
    tagId: tagFilter,
    search: search || undefined,
    ...getSortParams(sort),
  });

  const sortOptions: { key: SortOption; label: string }[] = [
    { key: 'created_at_desc', label: t('wardrobe.sortNewest') },
    { key: 'wear_count_desc', label: t('wardrobe.sortMostWorn') },
    { key: 'price_desc', label: t('wardrobe.sortPriceHigh') },
    { key: 'price_asc', label: t('wardrobe.sortPriceLow') },
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      {/* Header */}
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingHorizontal: theme.spacing.xxl,
          paddingTop: theme.spacing.lg,
          paddingBottom: theme.spacing.md,
        }}
      >
        <Text style={[theme.typography.title, { color: theme.colors.textPrimary, fontFamily: 'ZCOOLKuaiLe' }]}>
          {t('wardrobe.title')}
        </Text>
        <AnimatedPressable
          onPress={() => router.push('/add-item')}
          style={{
            width: 38,
            height: 38,
            borderRadius: theme.radii.lg,
            backgroundColor: theme.colors.accent,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Ionicons name="add" size={22} color="#FFFCF5" />
        </AnimatedPressable>
      </View>

      {/* Search */}
      <View style={{ paddingHorizontal: theme.spacing.lg, marginBottom: theme.spacing.md }}>
        <SearchBar
          value={search}
          onChangeText={setSearch}
          placeholder={t('wardrobe.search')}
        />
      </View>

      {/* Category Filter */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: theme.spacing.lg,
          gap: theme.spacing.sm,
          marginBottom: theme.spacing.sm,
        }}
      >
        <FilterChip
          label={t('wardrobe.allCategories')}
          selected={!categoryFilter}
          onPress={() => setCategoryFilter(undefined)}
        />
        {CATEGORIES.map((cat) => (
          <FilterChip
            key={cat.key}
            label={t(`categories.${cat.key}`)}
            selected={categoryFilter === cat.key}
            onPress={() => setCategoryFilter(categoryFilter === cat.key ? undefined : cat.key)}
          />
        ))}
      </ScrollView>

      {/* Tag Filter */}
      {allTags && allTags.length > 0 && (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            paddingHorizontal: theme.spacing.lg,
            gap: theme.spacing.sm,
            marginBottom: theme.spacing.sm,
          }}
        >
          <FilterChip
            label="全部标签"
            selected={!tagFilter}
            onPress={() => setTagFilter(undefined)}
          />
          {allTags.map((tag) => (
            <FilterChip
              key={tag.id}
              label={tag.name}
              selected={tagFilter === tag.id}
              onPress={() => setTagFilter(tagFilter === tag.id ? undefined : tag.id)}
            />
          ))}
        </ScrollView>
      )}

      {/* Sort */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: theme.spacing.lg,
          gap: theme.spacing.sm,
          marginBottom: theme.spacing.sm,
        }}
      >
        {sortOptions.map((opt) => (
          <FilterChip
            key={opt.key}
            label={opt.label}
            selected={sort === opt.key}
            onPress={() => setSort(opt.key)}
          />
        ))}
      </ScrollView>

      {/* Grid */}
      <ClothingGrid
        items={items ?? []}
        isLoading={isLoading}
        numColumns={2}
        onAddPress={() => router.push('/add-item')}
      />
    </SafeAreaView>
  );
}
