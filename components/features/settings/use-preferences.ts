'use client'

import { useCallback, useRef, useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { apiFetch, ApiError } from '@/lib/api-client'
import type { PreferenceState, PurgeResponse } from '@/lib/contracts/preferences'
import { EXPORT_HISTORY_PAGE_SIZE } from '@/lib/contracts/preferences'

interface PreferencesApiResponse {
    session_duration?: number
    presence_visibility?: PreferenceState['presence_visibility']
    insight_level?: PreferenceState['insight_level']
    ambient_sound?: boolean
    completion_cues?: boolean
}

interface SessionHistoryResponse {
    stats?: Record<string, unknown>
    historyGroups: Record<string, unknown>[]
    pendingTasks?: Record<string, unknown>[]
    pagination: { hasMore: boolean }
}

const DEFAULT_PREFERENCES: PreferenceState = {
    session_duration: 25,
    presence_visibility: 'anonymous',
    insight_level: 'detailed',
    ambient_sound: false,
    completion_cues: true,
}

export function usePreferences(userId: string | undefined) {
    const queryClient = useQueryClient()
    const [savingSetting, setSavingSetting] = useState<string | null>(null)
    const [settingsError, setSettingsError] = useState<string | null>(null)
    const [lastSaved, setLastSaved] = useState<string | null>(null)
    const lastSavedTimerRef = useRef<ReturnType<typeof setTimeout>>(undefined)

    const { data: preferences, isLoading } = useQuery<PreferenceState>({
        queryKey: ['user', 'preferences'],
        queryFn: async () => {
            const data = await apiFetch<PreferencesApiResponse>('/api/user/preferences')
            return {
                session_duration: data.session_duration ?? DEFAULT_PREFERENCES.session_duration,
                presence_visibility: data.presence_visibility ?? DEFAULT_PREFERENCES.presence_visibility,
                insight_level: data.insight_level ?? DEFAULT_PREFERENCES.insight_level,
                ambient_sound: data.ambient_sound ?? DEFAULT_PREFERENCES.ambient_sound,
                completion_cues: data.completion_cues ?? DEFAULT_PREFERENCES.completion_cues,
            }
        },
        enabled: !!userId,
        staleTime: 60_000,
        placeholderData: DEFAULT_PREFERENCES,
    })

    const updatePreference = useCallback(async <K extends keyof PreferenceState>(
        key: K,
        value: PreferenceState[K],
        previousValue: PreferenceState[K]
    ) => {
        if (!userId) return

        // Optimistic update
        queryClient.setQueryData<PreferenceState>(['user', 'preferences'], (prev) =>
            prev ? { ...prev, [key]: value } : prev
        )

        setSavingSetting(key)
        setSettingsError(null)

        try {
            await apiFetch('/api/user/preferences', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ [key]: value }),
            })

            // Brief save confirmation
            clearTimeout(lastSavedTimerRef.current)
            setLastSaved(key)
            lastSavedTimerRef.current = setTimeout(() => setLastSaved(null), 1500)
        } catch (err) {
            // Rollback
            queryClient.setQueryData<PreferenceState>(['user', 'preferences'], (prev) =>
                prev ? { ...prev, [key]: previousValue } : prev
            )

            const message = err instanceof ApiError
                ? err.message
                : "We couldn't save this setting. Please try again."
            console.error(`Failed to update ${key}:`, err)
            setSettingsError(message)
        } finally {
            setSavingSetting(null)
        }
    }, [userId, queryClient])

    const handleExport = useCallback(async (user: { id: string; email?: string; user_metadata?: Record<string, unknown> }) => {
        setSavingSetting('export')
        setSettingsError(null)

        try {
            const [prefs, tasks, sessionHistory] = await Promise.all([
                apiFetch<Record<string, unknown>>('/api/user/preferences'),
                apiFetch<Array<Record<string, unknown>>>('/api/tasks'),
                fetchAllHistoryForExport(),
            ])

            const exportData = {
                user: { id: user.id, email: user.email, name: user.user_metadata?.name },
                preferences: prefs,
                tasks,
                sessionHistory,
                exportedAt: new Date().toISOString(),
            }

            const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' })
            const url = URL.createObjectURL(blob)
            const a = document.createElement('a')
            a.href = url
            a.download = `admin-night-footprint-${new Date().toISOString().split('T')[0]}.json`
            document.body.appendChild(a)
            a.click()
            document.body.removeChild(a)
            URL.revokeObjectURL(url)
        } catch (err) {
            console.error('Export failed:', err)
            setSettingsError(
                err instanceof Error ? err.message : "We couldn't export your data. Please try again."
            )
        } finally {
            setSavingSetting(null)
        }
    }, [])

    const handlePurge = useCallback(async () => {
        if (!userId) return
        if (!confirm('Are you absolutely sure? This deletes all task history and session participation data. Preferences remain unchanged. This action cannot be undone.')) return

        setSavingSetting('purge')
        setSettingsError(null)

        try {
            const purgeResult = await apiFetch<PurgeResponse>('/api/user/purge', { method: 'DELETE' })
            alert(
                `History cleared. Deleted ${purgeResult.deleted.tasks} tasks and ${purgeResult.deleted.sessionParticipations} session records.`
            )
            window.location.reload()
        } catch (err) {
            console.error('Purge failed:', err)
            setSettingsError(
                err instanceof Error ? err.message : 'Failed to purge history. Please try again.'
            )
        } finally {
            setSavingSetting(null)
        }
    }, [userId])

    return {
        preferences: preferences ?? DEFAULT_PREFERENCES,
        isLoading,
        savingSetting,
        lastSaved,
        settingsError,
        updatePreference,
        handleExport,
        handlePurge,
    }
}

async function fetchAllHistoryForExport() {
    let page = 1
    let hasMore = true
    const historyGroups: Record<string, unknown>[] = []
    let stats: Record<string, unknown> | undefined
    let pendingTasks: Record<string, unknown>[] | undefined

    while (hasMore) {
        const includeOverview = page === 1 ? 'true' : 'false'
        const historyPage = await apiFetch<SessionHistoryResponse>(
            `/api/user/history?page=${page}&limit=${EXPORT_HISTORY_PAGE_SIZE}&includeOverview=${includeOverview}`
        )

        historyGroups.push(...historyPage.historyGroups)
        if (page === 1) {
            stats = historyPage.stats
            pendingTasks = historyPage.pendingTasks
        }

        hasMore = historyPage.pagination.hasMore
        page += 1
    }

    return {
        stats: stats ?? null,
        pendingTasks: pendingTasks ?? [],
        historyGroups,
        totalSessions: historyGroups.length,
        exportedPageSize: EXPORT_HISTORY_PAGE_SIZE,
    }
}
