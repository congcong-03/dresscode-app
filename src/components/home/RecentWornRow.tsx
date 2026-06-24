import React from 'react';
import { FlatList, View } from 'react-native';
import { useTheme } from '../../providers/ThemeProvider';
import { ClothingItemWithTags } from '../../types/database';
import { ClothingCard } from '../clothing/ClothingCard';
import { useRouter } from 'expo-router';

interface RecentWornRowProps {
  items: ClothingItemWithTags[];
}

export function RecentWornRow({ items }: RecentWornRowProps) {
  const theme = useTheme();
  const router = useRouter();

  if (items.length === 0) return null;

  return (
    <FlatList
      data={items}
      horizontal
      keyExtractor={(item) => item.id}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{
        paddingHorizontal: theme.spacing.lg,
        gap: theme.spacing.md,
      }}
      renderItem={({ item }) => (
        <View style={{ width: 140 }}>
          <ClothingCard
            item={item}
            onPress={() => router.push(`/item/${item.id}`)}
            size="small"
          />
        </View>
      )}
    />
  );
}
