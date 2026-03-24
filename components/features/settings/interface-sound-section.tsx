'use client'

import { Palette, Volume2, Sparkles } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import type { PreferenceState } from '@/lib/contracts/preferences'
import {
    SectionHeader,
    SavingIndicator,
    OptionChipGroup,
    ToggleSwitch,
    settingLabelClass,
    settingMetaClass,
} from './settings-ui'
import { cn } from '@/lib/utils'

interface InterfaceSoundSectionProps {
    aesthetic: string
    ambientSound: boolean
    completionCues: boolean
    savingSetting: string | null
    lastSaved?: string | null
    isAestheticModeSaving: boolean
    onAestheticChange: (mode: 'light' | 'dark' | 'adaptive') => void
    onUpdate: <K extends keyof PreferenceState>(key: K, value: PreferenceState[K], prev: PreferenceState[K]) => void
}

export function InterfaceSoundSection({
    aesthetic,
    ambientSound,
    completionCues,
    savingSetting,
    lastSaved,
    isAestheticModeSaving,
    onAestheticChange,
    onUpdate,
}: InterfaceSoundSectionProps) {
    return (
        <section>
            <SectionHeader
                icon={Palette}
                title="Interface & Sound"
                subtitle="Visual mode and sound cues. Keep it calm."
            />
            <Card className="bg-card/40 backdrop-blur-md border-border/40 overflow-hidden">
                <CardContent className="p-6 space-y-8">
                    {/* Focus Aesthetic */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="space-y-0.5">
                            <div className={cn('flex items-center', settingLabelClass)}>
                                Focus Aesthetic
                                <SavingIndicator saving={isAestheticModeSaving} saved={lastSaved === 'ambient_sound' || lastSaved === 'completion_cues'} />
                            </div>
                            <div className={settingMetaClass}>Adjust the interface to your visual comfort.</div>
                        </div>
                        <OptionChipGroup
                            label="Focus Aesthetic"
                            options={['light', 'dark', 'adaptive'] as const}
                            value={aesthetic as 'light' | 'dark' | 'adaptive'}
                            disabled={false}
                            onChange={(mode) => onAestheticChange(mode)}
                        />
                    </div>

                    <Separator className="opacity-40" />

                    {/* Soundscapes & Cues */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Ambient Sound */}
                        <div
                            className={cn(
                                'p-4 rounded-2xl border transition-all duration-300',
                                ambientSound ? 'bg-primary/5 border-primary/20' : 'bg-muted/10 border-border/40'
                            )}
                        >
                            <div className="flex items-center justify-between mb-2">
                                <div className="flex items-center gap-2">
                                    <Volume2
                                        className={cn(
                                            'size-4',
                                            ambientSound ? 'text-primary' : 'text-muted-foreground/60'
                                        )}
                                    />
                                    <span
                                        id="ambient-sound-label"
                                        className={cn(
                                            'text-sm font-medium tracking-[-0.005em]',
                                            ambientSound ? 'text-foreground' : 'text-muted-foreground/60'
                                        )}
                                    >
                                        Soundscapes
                                    </span>
                                </div>
                                <ToggleSwitch
                                    checked={ambientSound}
                                    disabled={savingSetting !== null}
                                    labelId="ambient-sound-label"
                                    descriptionId="ambient-sound-description"
                                    onChange={(val) => onUpdate('ambient_sound', val, ambientSound)}
                                />
                            </div>
                            <p id="ambient-sound-description" className="type-caption italic">
                                Low-volume ambience for noise masking.
                            </p>
                        </div>

                        {/* Completion Cues */}
                        <div
                            className={cn(
                                'p-4 rounded-2xl border transition-all duration-300',
                                completionCues ? 'bg-primary/5 border-primary/20' : 'bg-muted/10 border-border/40'
                            )}
                        >
                            <div className="flex items-center justify-between mb-2">
                                <div className="flex items-center gap-2">
                                    <Sparkles
                                        className={cn(
                                            'size-4',
                                            completionCues ? 'text-primary' : 'text-muted-foreground/60'
                                        )}
                                    />
                                    <span
                                        id="completion-cues-label"
                                        className={cn(
                                            'text-sm font-medium tracking-[-0.005em]',
                                            completionCues ? 'text-foreground' : 'text-muted-foreground/60'
                                        )}
                                    >
                                        Task Sounds
                                    </span>
                                </div>
                                <ToggleSwitch
                                    checked={completionCues}
                                    disabled={savingSetting !== null}
                                    labelId="completion-cues-label"
                                    descriptionId="completion-cues-description"
                                    onChange={(val) => onUpdate('completion_cues', val, completionCues)}
                                />
                            </div>
                            <p id="completion-cues-description" className="type-caption italic">
                                Optional completion sound. No fanfare.
                            </p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </section>
    )
}
