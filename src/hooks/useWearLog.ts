import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '../providers/AuthProvider';
import * as wearLogsApi from '../services/api/wearLogs';

export function useRecordWear() {
  const queryClient = useQueryClient();
  const { user } = useAuth();

  return useMutation({
    mutationFn: (clothingId: string) => wearLogsApi.recordWear(clothingId, user!.id),
    onSuccess: (_, clothingId) => {
      queryClient.invalidateQueries({ queryKey: ['clothingItems'] });
      queryClient.invalidateQueries({ queryKey: ['clothingItem', clothingId] });
      queryClient.invalidateQueries({ queryKey: ['wearLogs', clothingId] });
      queryClient.invalidateQueries({ queryKey: ['wardrobeSummary'] });
      queryClient.invalidateQueries({ queryKey: ['stats'] });
      queryClient.invalidateQueries({ queryKey: ['recentWorn'] });
    },
  });
}

export function useWearLogs(clothingId: string) {
  return useQuery({
    queryKey: ['wearLogs', clothingId],
    queryFn: () => wearLogsApi.getWearLogs(clothingId),
    enabled: !!clothingId,
  });
}

export function useWornToday(clothingId: string) {
  const { user } = useAuth();

  return useQuery({
    queryKey: ['wornToday', clothingId],
    queryFn: () => wearLogsApi.getWornToday(clothingId, user!.id),
    enabled: !!clothingId && !!user,
    staleTime: 60 * 1000,
  });
}
