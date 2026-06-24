import { ClothingCategory } from '../types/database';

interface CategoryInfo {
  key: ClothingCategory;
  icon: string;
}

export const CATEGORIES: CategoryInfo[] = [
  { key: 'clothing', icon: 'shirt-outline' },
  { key: 'shoes', icon: 'footsteps-outline' },
  { key: 'accessories', icon: 'glasses-outline' },
  { key: 'jewelry', icon: 'diamond-outline' },
];

export const CATEGORY_KEYS: ClothingCategory[] = ['clothing', 'shoes', 'accessories', 'jewelry'];
