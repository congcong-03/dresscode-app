import { supabase } from '../supabase';
import { TagRecord } from '../../types/database';

export async function getAllTags(userId: string): Promise<TagRecord[]> {
  const { data, error } = await supabase
    .from('tags')
    .select('*')
    .or(`user_id.is.null,user_id.eq.${userId}`)
    .order('sort_order', { ascending: true });

  if (error) throw error;
  return data as unknown as TagRecord[];
}

export async function createTag(userId: string, name: string, color: string): Promise<TagRecord> {
  const { data, error } = await supabase
    .from('tags')
    .insert({ name, color, user_id: userId, sort_order: 100 })
    .select()
    .single();

  if (error) throw error;
  return data as unknown as TagRecord;
}

export async function deleteTag(tagId: string): Promise<void> {
  const { error } = await supabase.from('tags').delete().eq('id', tagId);
  if (error) throw error;
}
