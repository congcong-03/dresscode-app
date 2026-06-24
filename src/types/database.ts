export type ClothingCategory = 'clothing' | 'shoes' | 'accessories' | 'jewelry';

export interface ClothingItem {
  id: string;
  user_id: string;
  name: string;
  image_url: string | null;
  category: ClothingCategory;
  purchase_date: string | null;
  price: number | null;
  notes: string | null;
  wear_count: number;
  created_at: string;
  updated_at: string;
}

export interface TagInfo {
  id: string;
  name: string;
  color: string;
}

export interface ClothingItemWithTags extends ClothingItem {
  tags: TagInfo[] | null;
}

export interface TagRecord {
  id: string;
  name: string;
  color: string;
  user_id: string | null;
  sort_order: number;
  created_at: string;
}

export interface WearLog {
  id: string;
  clothing_id: string;
  user_id: string;
  worn_at: string;
  created_at: string;
}

export interface WardrobeSummary {
  total_items: number;
  total_value: number;
  total_wears: number;
  avg_cost_per_wear: number;
}

export interface CostPerWearStat {
  id: string;
  name: string;
  image_url: string;
  category: ClothingCategory;
  price: number;
  wear_count: number;
  cost_per_wear: number;
}

export interface CategoryDistribution {
  category: ClothingCategory;
  count: number;
  total_value: number;
}

export interface MostWornItem {
  id: string;
  name: string;
  image_url: string;
  category: ClothingCategory;
  wear_count: number;
  wear_percentage: number;
}
