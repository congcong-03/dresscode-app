import { supabase } from '../supabase';
import {
  WardrobeSummary,
  CostPerWearStat,
  CategoryDistribution,
  MostWornItem,
} from '../../types/database';

export async function getWardrobeSummary(userId: string): Promise<WardrobeSummary> {
  const { data, error } = await supabase.rpc('get_wardrobe_summary', {
    p_user_id: userId,
  } as any);

  if (error) throw error;
  return data as unknown as WardrobeSummary;
}

export async function getCostPerWearStats(userId: string): Promise<CostPerWearStat[]> {
  const { data, error } = await supabase.rpc('get_cost_per_wear_stats', {
    p_user_id: userId,
  } as any);

  if (error) throw error;
  return (data as unknown as CostPerWearStat[]) ?? [];
}

export async function getCategoryDistribution(userId: string): Promise<CategoryDistribution[]> {
  const { data, error } = await supabase.rpc('get_category_distribution', {
    p_user_id: userId,
  } as any);

  if (error) throw error;
  return (data as unknown as CategoryDistribution[]) ?? [];
}

export async function getMostWorn(userId: string, limit = 10): Promise<MostWornItem[]> {
  const { data, error } = await supabase.rpc('get_most_worn', {
    p_user_id: userId,
    p_limit: limit,
  } as any);

  if (error) throw error;
  return (data as unknown as MostWornItem[]) ?? [];
}
