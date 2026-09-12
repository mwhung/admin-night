import type { ClearedNightSession } from '@/lib/contracts/user-history'
import { formatClearedNight } from '@/components/features/history/history-view-model'
import { WorkbenchSection } from '@/components/ui/workbench-section'

interface ClearedNightSectionProps {
    clearedNightSession: ClearedNightSession | null
    delay?: number
}

export function ClearedNightSection({
    clearedNightSession,
    delay = 0,
}: ClearedNightSectionProps) {
    return (
        <WorkbenchSection
            ariaLabel="Cleared night"
            title="Cleared Night"
            subtitle="The last session that closed a few things."
            axis="x"
            delay={delay}
        >
            <div className="rounded-xl border border-border/65 bg-surface-elevated/52 workbench-pad-card-tight">
                <p className="type-card-value">{formatClearedNight(clearedNightSession)}</p>
                <p className="type-card-support mt-2">
                    {clearedNightSession
                        ? `${new Date(clearedNightSession.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} · closed in one sitting.`
                        : 'Nothing to recall yet.'}
                </p>
            </div>
        </WorkbenchSection>
    )
}
