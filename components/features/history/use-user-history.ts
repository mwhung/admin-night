'use client'

import { useCallback } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { apiFetch } from '@/lib/api-client'
import type {
    HistoryGroup,
    HistoryPagination,
    HistoryResponse,
    HistoryStats,
    TaskRecord,
} from '@/lib/contracts/user-history'
import { LAST_SESSION_TASKS_LIMIT, selectLastSessionPendingTasks } from '@/lib/session/last-session-tasks'
import { HISTORY_PAGE_SIZE } from './history-view-model'

export interface UserAchievementRecord {
    id: string
    achievementId: string
    unlockedAt: string
    evidenceSnapshot: string
    humorSnapshot: string
}

interface UseUserHistoryParams {
    enabled: boolean
    historyMarkersEnabled: boolean
}

interface AchievementsResponse {
    achievements?: UserAchievementRecord[]
}

interface LastSessionTaskResponse extends TaskRecord {
    isFromLastSession?: boolean
}

export interface UseUserHistoryResult {
    stats: HistoryStats | null
    pendingTasks: TaskRecord[]
    historyGroups: HistoryGroup[]
    historyPagination: HistoryPagination | null
    achievements: UserAchievementRecord[]
    initialLoading: boolean
    loadingMoreHistory: boolean
    loadMoreHistory: () => Promise<void>
}

export function useUserHistory({
    enabled,
    historyMarkersEnabled,
}: UseUserHistoryParams): UseUserHistoryResult {
    const queryClient = useQueryClient()

    // Main history query
    const historyQuery = useQuery<HistoryResponse>({
        queryKey: ['user', 'history', 1],
        queryFn: () =>
            apiFetch<HistoryResponse>(`/api/user/history?page=1&limit=${HISTORY_PAGE_SIZE}`),
        enabled,
        staleTime: 60_000,
    })

    // Achievements query (conditional)
    const achievementsQuery = useQuery<AchievementsResponse>({
        queryKey: ['user', 'achievements'],
        queryFn: () => apiFetch<AchievementsResponse>('/api/achievements'),
        enabled: enabled && historyMarkersEnabled,
        staleTime: 60_000,
    })

    // Last session tasks query
    const lastSessionTasksQuery = useQuery<LastSessionTaskResponse[]>({
        queryKey: ['user', 'lastSessionTasks'],
        queryFn: async () => {
            const data = await apiFetch<LastSessionTaskResponse[] | unknown>(
                `/api/tasks?limit=${LAST_SESSION_TASKS_LIMIT}&includeLastSession=true`
            )
            return Array.isArray(data) ? data : []
        },
        enabled,
        staleTime: 60_000,
    })

    // Derive pending tasks from last session tasks
    const pendingTasks: TaskRecord[] = lastSessionTasksQuery.data
        ? selectLastSessionPendingTasks(lastSessionTasksQuery.data).map((task) => ({
              id: task.id,
              title: task.title,
              state: task.state,
              createdAt: task.createdAt,
              resolvedAt: task.resolvedAt,
          }))
        : []

    // Track paginated history groups locally via query cache
    const historyGroups = historyQuery.data?.historyGroups ?? []
    const historyPagination = historyQuery.data?.pagination ?? null

    const loadMoreHistory = useCallback(async () => {
        if (!enabled || !historyPagination?.hasMore) return

        const nextPage = historyPagination.page + 1

        try {
            const nextPageData = await apiFetch<HistoryResponse>(
                `/api/user/history?page=${nextPage}&limit=${HISTORY_PAGE_SIZE}&includeOverview=false`
            )

            // Merge pages into the existing cache entry
            queryClient.setQueryData<HistoryResponse>(
                ['user', 'history', 1],
                (prev) => {
                    if (!prev) return nextPageData
                    return {
                        ...prev,
                        historyGroups: [...prev.historyGroups, ...nextPageData.historyGroups],
                        pagination: nextPageData.pagination,
                    }
                }
            )
        } catch (err) {
            console.error('Failed to load more history', err)
        }
    }, [enabled, historyPagination, queryClient])

    // Track if "load more" is happening via a transient query
    const loadMoreQuery = useQuery<boolean>({
        queryKey: ['user', 'history', 'loadMore', historyPagination?.page],
        queryFn: () => Promise.resolve(false),
        enabled: false, // manual trigger only
    })

    const initialLoading = historyQuery.isLoading || lastSessionTasksQuery.isLoading

    return {
        stats: historyQuery.data?.stats ?? null,
        pendingTasks,
        historyGroups,
        historyPagination,
        achievements: achievementsQuery.data?.achievements ?? [],
        initialLoading,
        loadingMoreHistory: loadMoreQuery.isFetching,
        loadMoreHistory,
    }
}
