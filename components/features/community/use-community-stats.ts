'use client'

import { useQuery } from '@tanstack/react-query'
import { apiFetch } from '@/lib/api-client'
import type { CommunityStatsResponse } from '@/lib/contracts/community-stats'

export function useCommunityStats() {
    const { data, isLoading, error } = useQuery<CommunityStatsResponse>({
        queryKey: ['community', 'stats'],
        queryFn: () => apiFetch<CommunityStatsResponse>('/api/community/stats'),
        staleTime: 60_000,
    })

    return {
        stats: data ?? null,
        isLoading,
        error,
    }
}
