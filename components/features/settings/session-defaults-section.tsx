'use client'

import { Clock } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import type { PreferenceState } from '@/lib/contracts/preferences'
import { SectionHeader, SavingIndicator, OptionChipGroup, settingLabelClass, settingMetaClass } from './settings-ui'
import { cn } from '@/lib/utils'

interface SessionDefaultsSectionProps {
    duration: number
    savingSetting: string | null
    lastSaved: string | null
    onUpdate: <K extends keyof PreferenceState>(key: K, value: PreferenceState[K], prev: PreferenceState[K]) => void
}

export function SessionDefaultsSection({ duration, savingSetting, lastSaved, onUpdate }: SessionDefaultsSectionProps) {
    return (
        <section>
            <SectionHeader
                icon={Clock}
                title="Session Defaults"
                subtitle="Choose your baseline session setup."
            />
            <Card className="bg-card/40 backdrop-blur-md border-border/40 overflow-hidden">
                <CardContent className="p-6 space-y-8">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="space-y-0.5">
                            <div className={cn('flex items-center', settingLabelClass)}>
                                Default Session Duration
                                <SavingIndicator saving={savingSetting === 'session_duration'} saved={lastSaved === 'session_duration'} />
                            </div>
                            <div className={settingMetaClass}>Default length when starting a new session.</div>
                        </div>
                        <OptionChipGroup
                            label="Default Session Duration"
                            options={[25, 45, 60] as const}
                            value={duration}
                            disabled={savingSetting !== null}
                            formatLabel={(d) => `${d}m`}
                            onChange={(d) => onUpdate('session_duration', d, duration)}
                        />
                    </div>
                </CardContent>
            </Card>
        </section>
    )
}
