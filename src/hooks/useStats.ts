import { useQueries } from '@tanstack/react-query';
import { useAuth } from '../providers/AuthProvider';
import * as statsApi from '../services/api/stats';

export function useStats() {
  const { user } = useAuth();

  const results = useQueries({
    queries: [
      {
        queryKey: ['wardrobeSummary', user?.id],
        queryFn: () => statsApi.getWardrobeSummary(user!.id),
        enabled: !!user,
        staleTime: 5 * 60 * 1000,
      },
      {
        queryKey: ['costPerWearStats', user?.id],
        queryFn: () => statsApi.getCostPerWearStats(user!.id),
        enabled: !!user,
        staleTime: 5 * 60 * 1000,
      },
      {
        queryKey: ['categoryDistribution', user?.id],
        queryFn: () => statsApi.getCategoryDistribution(user!.id),
        enabled: !!user,
        staleTime: 5 * 60 * 1000,
      },
      {
        queryKey: ['mostWorn', user?.id],
        queryFn: () => statsApi.getMostWorn(user!.id),
        enabled: !!user,
        staleTime: 5 * 60 * 1000,
      },
    ],
  });

  return {
    summary: results[0].data ?? null,
    costPerWear: results[1].data ?? [],
    categoryDist: results[2].data ?? [],
    mostWorn: results[3].data ?? [],
    isLoading: results.some((r) => r.isLoading),
    isError: results.some((r) => r.isError),
  };
}

export function useWardrobeSummary() {
  const { user } = useAuth();

  return useQueries({
    queries: [
      {
        queryKey: ['wardrobeSummary', user?.id],
        queryFn: () => statsApi.getWardrobeSummary(user!.id),
        enabled: !!user,
        staleTime: 5 * 60 * 1000,
      },
      {
        queryKey: ['costPerWearStats', user?.id],
        queryFn: () => statsApi.getCostPerWearStats(user!.id),
        enabled: !!user,
        staleTime: 5 * 60 * 1000,
      },
      {
        queryKey: ['categoryDistribution', user?.id],
        queryFn: () => statsApi.getCategoryDistribution(user!.id),
        enabled: !!user,
        staleTime: 5 * 60 * 1000,
      },
      {
        queryKey: ['mostWorn', user?.id],
        queryFn: () => statsApi.getMostWorn(user!.id),
        enabled: !!user,
        staleTime: 5 * 60 * 1000,
      },
    ],
  });
}
