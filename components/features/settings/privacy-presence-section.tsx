'use client'

import { Eye, Database, Info, Loader2 } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import type { PreferenceState, PresenceVisibility, InsightLevel } from '@/lib/contracts/preferences'
import { PRESENCE_OPTIONS, INSIGHT_LEVEL_OPTIONS } from '@/lib/contracts/preferences'
import {
    SectionHeader,
    SavingIndicator,
    OptionChipGroup,
    settingLabelClass,
    settingMetaClass,
} from './settings-ui'
import { cn } from '@/lib/utils'

interface PrivacyPresenceSectionProps {
    presence: PresenceVisibility
    insightLevel: InsightLevel
    savingSetting: string | null
    lastSaved: string | null
    onUpdate: <K extends keyof PreferenceState>(key: K, value: PreferenceState[K], prev: PreferenceState[K]) => void
    onExport: () => void
    onPurge: () => void
}

export function PrivacyPresenceSection({
    presence,
    insightLevel,
    savingSetting,
    lastSaved,
    onUpdate,
    onExport,
    onPurge,
}: PrivacyPresenceSectionProps) {
    return (
        <section>
            <SectionHeader
                icon={Eye}
                title="Privacy & Presence"
                subtitle="Control how visible you are in shared sessions."
            />
            <Card className="bg-card/40 backdrop-blur-md border-border/40 overflow-hidden">
                <CardContent className="p-6 space-y-8">
                    {/* Presence Visibility */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="space-y-0.5">
                            <div className={cn('flex items-center', settingLabelClass)}>
                                Presence Visibility
                                <SavingIndicator saving={savingSetting === 'presence_visibility'} saved={lastSaved === 'presence_visibility'} />
                            </div>
                            <div className={settingMetaClass}>How you appear during active sessions.</div>
                        </div>
                        <OptionChipGroup
                            label="Presence Visibility"
                            options={PRESENCE_OPTIONS}
                            value={presence}
                            disabled={savingSetting !== null}
                            onChange={(p) => onUpdate('presence_visibility', p, presence)}
                        />
                    </div>

                    <Separator className="opacity-40" />

                    {/* Insight Level */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="space-y-0.5">
                            <div className={cn('flex items-center', settingLabelClass)}>
                                History Data Detail
                                <SavingIndicator saving={savingSetting === 'insight_level'} saved={lastSaved === 'insight_level'} />
                            </div>
                            <div className={settingMetaClass}>How much detail is stored in history.</div>
                        </div>
                        <OptionChipGroup
                            label="History Data Detail"
                            options={INSIGHT_LEVEL_OPTIONS}
                            value={insightLevel}
                            disabled={savingSetting !== null}
                            onChange={(l) => onUpdate('insight_level', l, insightLevel)}
                        />
                    </div>

                    <Separator className="opacity-40" />

                    {/* Data Control */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-3">
                            <div className="flex items-center gap-2">
                                <Database className="size-4 text-primary/60" />
                                <span className={settingLabelClass}>Data Control</span>
                            </div>
                            <div className="flex flex-col gap-2">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="w-full justify-start rounded-xl border-border/40 bg-background/50 hover:bg-background"
                                    onClick={onExport}
                                    disabled={savingSetting !== null}
                                >
                                    {savingSetting === 'export' ? (
                                        <Loader2 className="size-3 animate-spin mr-2" />
                                    ) : null}
                                    Export Footprint (JSON)
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className="w-full justify-start rounded-xl text-destructive hover:text-destructive hover:bg-destructive/5"
                                    onClick={onPurge}
                                    disabled={savingSetting !== null}
                                >
                                    {savingSetting === 'purge' ? (
                                        <Loader2 className="size-3 animate-spin mr-2" />
                                    ) : null}
                                    Purge All History
                                </Button>
                                <p className="type-caption">
                                    Export includes preferences, tasks, and session participation history.
                                </p>
                            </div>
                        </div>
                        <div className="p-4 rounded-2xl bg-primary/5 border border-primary/10 flex items-start gap-4">
                            <Info className="size-5 text-primary/60 mt-0.5" />
                            <p className="type-caption leading-relaxed">
                                Admin Night stores only what the product needs. You can export or clear your records at
                                any time.
                            </p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </section>
    )
}
