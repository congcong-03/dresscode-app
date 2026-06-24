import React from 'react';
import { FlatList, View, useWindowDimensions } from 'react-native';
import { useTheme } from '../../providers/ThemeProvider';
import { ClothingItemWithTags } from '../../types/database';
import { ClothingCard } from './ClothingCard';
import { EmptyState } from '../ui/EmptyState';
import { ClothingCardSkeleton } from '../ui/LoadingSkeleton';
import { useTranslation } from 'react-i18next';
import { useRouter } from 'expo-router';

interface ClothingGridProps {
  items: ClothingItemWithTags[];
  isLoading?: boolean;
  numColumns?: number;
  onAddPress?: () => void;
}

export function ClothingGrid({
  items,
  isLoading = false,
  numColumns = 2,
  onAddPress,
}: ClothingGridProps) {
  const theme = useTheme();
  const { t } = useTranslation();
  const router = useRouter();
  const { width } = useWindowDimensions();
  const gap = theme.spacing.md;
  const padding = theme.spacing.lg;
  const cardWidth = (width - padding * 2 - gap * (numColumns - 1)) / numColumns;

  if (isLoading) {
    return (
      <View
        style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          paddingHorizontal: padding,
          gap,
        }}
      >
        {Array.from({ length: 6 }).map((_, i) => (
          <View key={i} style={{ width: cardWidth }}>
            <ClothingCardSkeleton />
          </View>
        ))}
      </View>
    );
  }

  if (items.length === 0) {
    return (
      <EmptyState
        icon="shirt-outline"
        title={t('wardrobe.emptyTitle')}
        subtitle={t('wardrobe.emptySubtitle')}
        actionLabel={t('wardrobe.addFirst')}
        onAction={onAddPress}
      />
    );
  }

  return (
    <FlatList
      data={items}
      numColumns={numColumns}
      keyExtractor={(item) => item.id}
      contentContainerStyle={{
        padding: padding,
        gap,
        paddingBottom: 100,
      }}
      columnWrapperStyle={numColumns > 1 ? { gap } : undefined}
      showsVerticalScrollIndicator={false}
      renderItem={({ item }) => (
        <View style={{ width: cardWidth }}>
          <ClothingCard
            item={item}
            onPress={() => router.push(`/item/${item.id}`)}
          />
        </View>
      )}
    />
  );
}
