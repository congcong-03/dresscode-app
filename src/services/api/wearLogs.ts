import { supabase } from '../supabase';
import { WearLog } from '../../types/database';

export async function recordWear(clothingId: string, userId: string): Promise<WearLog> {
  const { data, error } = await supabase.rpc('record_wear', {
    p_clothing_id: clothingId,
    p_user_id: userId,
  } as any);

  if (error) throw error;
  return data as unknown as WearLog;
}

export async function getWearLogs(clothingId: string, limit = 50): Promise<WearLog[]> {
  const { data, error } = await supabase
    .from('wear_logs')
    .select('*')
    .eq('clothing_id', clothingId)
    .order('worn_at', { ascending: false })
    .limit(limit);

  if (error) throw error;
  return data as unknown as WearLog[];
}

export async function getWornToday(clothingId: string, userId: string): Promise<boolean> {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const { data, error } = await supabase
    .from('wear_logs')
    .select('id')
    .eq('clothing_id', clothingId)
    .eq('user_id', userId)
    .gte('worn_at', today.toISOString())
    .limit(1);

  if (error) throw error;
  return ((data as any[])?.length ?? 0) > 0;
}
