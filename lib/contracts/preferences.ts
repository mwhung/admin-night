export type PresenceVisibility = 'public' | 'anonymous' | 'private'
export type InsightLevel = 'basic' | 'detailed' | 'deep'

export interface PreferenceState {
    session_duration: number
    presence_visibility: PresenceVisibility
    insight_level: InsightLevel
    ambient_sound: boolean
    completion_cues: boolean
}

export interface PurgeResponse {
    deleted: {
        tasks: number
        sessionParticipations: number
    }
}

export const PRESENCE_OPTIONS: PresenceVisibility[] = ['public', 'anonymous', 'private']
export const INSIGHT_LEVEL_OPTIONS: InsightLevel[] = ['basic', 'detailed', 'deep']
export const EXPORT_HISTORY_PAGE_SIZE = 30
