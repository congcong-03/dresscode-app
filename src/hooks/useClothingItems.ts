import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '../providers/AuthProvider';
import * as clothingApi from '../services/api/clothing';
import { ClothingCategory } from '../types/database';

export function useClothingItems(filters?: {
  category?: ClothingCategory;
  tagId?: string;
  search?: string;
  sortBy?: 'created_at' | 'wear_count' | 'price';
  sortOrder?: 'asc' | 'desc';
}) {
  const { user } = useAuth();

  return useQuery({
    queryKey: ['clothingItems', user?.id, filters],
    queryFn: () => clothingApi.getClothingItems(user!.id, filters),
    enabled: !!user,
    staleTime: 2 * 60 * 1000,
  });
}

export function useClothingItem(id: string) {
  return useQuery({
    queryKey: ['clothingItem', id],
    queryFn: () => clothingApi.getClothingItemById(id),
    enabled: !!id,
  });
}

export function useCreateClothingItem() {
  const queryClient = useQueryClient();
  const { user } = useAuth();

  return useMutation({
    mutationFn: ({ item, tagIds }: {
      item: { name: string; image_url?: string | null; category?: ClothingCategory; purchase_date?: string | null; price?: number | null; notes?: string | null };
      tagIds: string[];
    }) =>
      clothingApi.createClothingItem({ ...item, user_id: user!.id }, tagIds),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clothingItems'] });
      queryClient.invalidateQueries({ queryKey: ['wardrobeSummary'] });
      queryClient.invalidateQueries({ queryKey: ['stats'] });
    },
  });
}

export function useUpdateClothingItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, updates, tagIds }: { id: string; updates: Record<string, unknown>; tagIds?: string[] }) =>
      clothingApi.updateClothingItem(id, updates, tagIds),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['clothingItems'] });
      queryClient.invalidateQueries({ queryKey: ['clothingItem', variables.id] });
      queryClient.invalidateQueries({ queryKey: ['wardrobeSummary'] });
    },
  });
}

export function useDeleteClothingItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => clothingApi.deleteClothingItem(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clothingItems'] });
      queryClient.invalidateQueries({ queryKey: ['wardrobeSummary'] });
      queryClient.invalidateQueries({ queryKey: ['stats'] });
    },
  });
}

export function useRecentWornItems() {
  const { user } = useAuth();

  return useQuery({
    queryKey: ['recentWorn', user?.id],
    queryFn: () => clothingApi.getRecentWornItems(user!.id),
    enabled: !!user,
    staleTime: 2 * 60 * 1000,
  });
}
