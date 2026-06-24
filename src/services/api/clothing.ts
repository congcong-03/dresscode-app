import { supabase } from '../supabase';
import { ClothingItem, ClothingItemWithTags, ClothingCategory } from '../../types/database';

export async function getClothingItems(
  userId: string,
  filters?: {
    category?: ClothingCategory;
    tagId?: string;
    search?: string;
    sortBy?: 'created_at' | 'wear_count' | 'price';
    sortOrder?: 'asc' | 'desc';
  }
): Promise<ClothingItemWithTags[]> {
  let query = supabase
    .from('clothing_items_with_tags')
    .select('*')
    .eq('user_id', userId);

  if (filters?.category) {
    query = query.eq('category', filters.category);
  }

  if (filters?.search) {
    query = query.ilike('name', `%${filters.search}%`);
  }

  const sortBy = filters?.sortBy ?? 'created_at';
  const sortOrder = filters?.sortOrder ?? 'desc';
  query = query.order(sortBy, { ascending: sortOrder === 'asc' });

  const { data, error } = await query;
  if (error) throw error;

  let items = data as unknown as ClothingItemWithTags[];

  if (filters?.tagId && items.length > 0) {
    items = items.filter((item) =>
      item.tags?.some((t) => t.id === filters.tagId)
    );
  }

  return items;
}

export async function getClothingItemById(id: string): Promise<ClothingItemWithTags | null> {
  const { data, error } = await supabase
    .from('clothing_items_with_tags')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    if (error.code === 'PGRST116') return null;
    throw error;
  }
  return data as unknown as ClothingItemWithTags;
}

export async function createClothingItem(
  item: { user_id: string; name: string; image_url?: string | null; category?: ClothingCategory; purchase_date?: string | null; price?: number | null; notes?: string | null },
  tagIds: string[]
): Promise<ClothingItem> {
  const { data, error } = await supabase
    .from('clothing_items')
    .insert(item as any)
    .select()
    .single();

  if (error) throw error;

  if (tagIds.length > 0 && data) {
    const clothingTags = tagIds.map((tagId) => ({
      clothing_id: (data as any).id,
      tag_id: tagId,
    }));
    const { error: tagError } = await supabase.from('clothing_tags').insert(clothingTags as any);
    if (tagError) throw tagError;
  }

  return data as unknown as ClothingItem;
}

export async function updateClothingItem(
  id: string,
  updates: Record<string, unknown>,
  tagIds?: string[]
): Promise<ClothingItem> {
  const { data, error } = await supabase
    .from('clothing_items')
    .update(updates as any)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;

  if (tagIds !== undefined) {
    await supabase.from('clothing_tags').delete().eq('clothing_id', id);
    if (tagIds.length > 0) {
      const clothingTags = tagIds.map((tagId) => ({
        clothing_id: id,
        tag_id: tagId,
      }));
      const { error: tagError } = await supabase.from('clothing_tags').insert(clothingTags as any);
      if (tagError) throw tagError;
    }
  }

  return data as unknown as ClothingItem;
}

export async function deleteClothingItem(id: string): Promise<void> {
  const { error } = await supabase.from('clothing_items').delete().eq('id', id);
  if (error) throw error;
}

export async function getRecentWornItems(userId: string, limit = 6): Promise<ClothingItemWithTags[]> {
  const { data: logs, error } = await supabase
    .from('wear_logs')
    .select('clothing_id')
    .eq('user_id', userId)
    .order('worn_at', { ascending: false })
    .limit(limit);

  if (error) throw error;
  if (!logs || logs.length === 0) return [];

  const clothingIds = [...new Set((logs as any[]).map((l) => l.clothing_id))];

  const { data: items, error: itemError } = await supabase
    .from('clothing_items_with_tags')
    .select('*')
    .in('id', clothingIds);

  if (itemError) throw itemError;

  const itemMap = new Map((items as unknown as ClothingItemWithTags[]).map((i) => [i.id, i]));
  return clothingIds.map((id: string) => itemMap.get(id)).filter(Boolean) as ClothingItemWithTags[];
}
