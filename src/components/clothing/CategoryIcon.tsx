import React from 'react';
import { View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ClothingCategory } from '../../types/database';
import { useTheme } from '../../providers/ThemeProvider';

const CATEGORY_ICONS: Record<ClothingCategory, keyof typeof Ionicons.glyphMap> = {
  clothing: 'shirt-outline',
  shoes: 'footsteps-outline',
  accessories: 'glasses-outline',
  jewelry: 'diamond-outline',
};

interface CategoryIconProps {
  category: ClothingCategory;
  size?: number;
  color?: string;
}

export function CategoryIcon({ category, size = 14, color }: CategoryIconProps) {
  const theme = useTheme();

  return (
    <Ionicons
      name={CATEGORY_ICONS[category] ?? 'shirt-outline'}
      size={size}
      color={color ?? theme.colors.accent}
    />
  );
}
