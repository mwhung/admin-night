import { cardLayout } from '@/components/ui/card-layouts'
import { WorkbenchSection } from '@/components/ui/workbench-section'
import { cn } from '@/lib/utils'

interface FourWeekActivitySectionProps {
    calendarDays: Date[]
    dailyActivity: Record<string, number>
    delay?: number
}

/**
 * A night is either on or off. Session counts are deliberately not encoded as
 * density, and consecutive nights are never highlighted — a shaded grid reads
 * as a contribution graph, and a contribution graph is a streak (PRD.md 8.1).
 */
export function FourWeekActivitySection({
    calendarDays,
    dailyActivity,
    delay = 0,
}: FourWeekActivitySectionProps) {
    return (
        <WorkbenchSection
            ariaLabel="Nights you showed up"
            title="Nights You Showed Up"
            subtitle="Last 4 weeks. On or off."
            delay={delay}
        >
            <div className={cn(cardLayout.workbenchSecondary, 'workbench-pad-card')}>
                <div className="flex flex-wrap justify-center gap-2">
                    {calendarDays.map((day) => {
                        const dateStr = day.toISOString().split('T')[0]
                        const showedUp = (dailyActivity[dateStr] || 0) > 0

                        return (
                            <div
                                key={dateStr}
                                className={cn(
                                    'size-7 rounded-md border transition-colors duration-150',
                                    showedUp
                                        ? 'border-primary/35 bg-primary/70'
                                        : 'border-border/60 bg-muted/45'
                                )}
                                title={`${day.toDateString()} — ${showedUp ? 'showed up' : 'no session'}`}
                            />
                        )
                    })}
                </div>
                <div className="mt-3 flex items-center justify-between px-1 type-caption uppercase tracking-[0.08em]">
                    <span>28 days ago</span>
                    <span>Today</span>
                </div>
            </div>
        </WorkbenchSection>
    )
}
