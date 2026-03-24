'use client'

import { useAuth } from '@/lib/hooks/useAuth'
import { useAestheticMode } from '@/lib/hooks/useAestheticMode'
import { GuestPlaceholder } from '@/components/features/auth/guest-placeholder'
import {
    SessionDefaultsSection,
    InterfaceSoundSection,
    PrivacyPresenceSection,
    AiSection,
    AccountSection,
    usePreferences,
} from '@/components/features/settings'

export default function SettingsPage() {
    const { user, loading: authLoading } = useAuth()
    const {
        preferences,
        isLoading: preferencesLoading,
        savingSetting,
        lastSaved,
        settingsError,
        updatePreference,
        handleExport,
        handlePurge,
    } = usePreferences(user?.id)

    const {
        mode: aesthetic,
        setMode: setAestheticMode,
        isSaving: isAestheticModeSaving,
    } = useAestheticMode({ userId: user?.id, syncFromServer: false })

    if (authLoading || (user && preferencesLoading)) {
        return (
            <div className="container mx-auto p-8 max-w-4xl min-h-screen animate-pulse">
                <div className="h-8 w-48 bg-muted rounded mb-4" />
                <div className="h-4 w-64 bg-muted rounded mb-8" />
                <div className="grid gap-6">
                    <div className="h-48 bg-muted rounded-lg" />
                    <div className="h-48 bg-muted rounded-lg" />
                </div>
            </div>
        )
    }

    if (!user) {
        return (
            <GuestPlaceholder
                pageName="Settings"
                description="Settings is for registered members. Sign in to manage defaults and privacy."
            />
        )
    }

    return (
        <div className="container mx-auto p-4 sm:p-5 md:p-6 max-w-4xl min-h-screen">
            {/* Header */}
            <div className="flex flex-col gap-2 pt-8 mb-10">
                <h2 className="type-page-title">
                    {`Hi, ${user.user_metadata?.name || 'there'}`}
                </h2>
                <p className="type-page-subtitle max-w-2xl">
                    Session defaults, sound, and privacy. Calm by default.
                </p>
                {settingsError ? (
                    <div
                        role="alert"
                        aria-live="polite"
                        className="mt-3 max-w-2xl rounded-xl border border-destructive/25 bg-destructive/10 px-3 py-2"
                    >
                        <p className="type-caption text-destructive">{settingsError}</p>
                    </div>
                ) : null}
            </div>

            <div className="grid gap-16 pb-20">
                <SessionDefaultsSection
                    duration={preferences.session_duration}
                    savingSetting={savingSetting}
                    lastSaved={lastSaved}
                    onUpdate={updatePreference}
                />

                <InterfaceSoundSection
                    aesthetic={aesthetic}
                    ambientSound={preferences.ambient_sound}
                    completionCues={preferences.completion_cues}
                    savingSetting={savingSetting}
                    lastSaved={lastSaved}
                    isAestheticModeSaving={isAestheticModeSaving}
                    onAestheticChange={setAestheticMode}
                    onUpdate={updatePreference}
                />

                <PrivacyPresenceSection
                    presence={preferences.presence_visibility}
                    insightLevel={preferences.insight_level}
                    savingSetting={savingSetting}
                    lastSaved={lastSaved}
                    onUpdate={updatePreference}
                    onExport={() => handleExport(user)}
                    onPurge={handlePurge}
                />

                <AiSection />

                <AccountSection user={user} />
            </div>
        </div>
    )
}
