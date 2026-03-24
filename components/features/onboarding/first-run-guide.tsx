'use client'

import { useState, useSyncExternalStore } from 'react'
import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const ONBOARDING_KEY = 'admin-night-onboarding-v1'

// SSR-safe localStorage check using useSyncExternalStore
function useHasSeenOnboarding(): boolean {
    return useSyncExternalStore(
        // subscribe — localStorage doesn't emit events for same-tab writes, so noop
        (callback) => {
            window.addEventListener('storage', callback)
            return () => window.removeEventListener('storage', callback)
        },
        // getSnapshot (client)
        () => localStorage.getItem(ONBOARDING_KEY) === 'true',
        // getServerSnapshot
        () => true // assume seen on server to avoid flash
    )
}

interface Step {
    title: string
    description: string
}

const STEPS: Step[] = [
    {
        title: 'Add your tasks',
        description: 'Type in whatever life admin is on your mind — bills, emails, forms. No task is too small.',
    },
    {
        title: 'Choose a session length',
        description: 'Pick 25, 45, or 60 minutes. You can always adjust the timer later.',
    },
    {
        title: 'Start your focused block',
        description: 'Others may be working alongside you. Quiet accountability, no chat.',
    },
]

export function FirstRunGuide() {
    const [currentStep, setCurrentStep] = useState(0)
    const hasSeen = useHasSeenOnboarding()
    const [manuallyDismissed, setManuallyDismissed] = useState(false)

    const handleDismiss = () => {
        setManuallyDismissed(true)
        localStorage.setItem(ONBOARDING_KEY, 'true')
    }

    const dismissed = hasSeen || manuallyDismissed

    const handleNext = () => {
        if (currentStep < STEPS.length - 1) {
            setCurrentStep(currentStep + 1)
        } else {
            handleDismiss()
        }
    }

    if (dismissed) return null

    const step = STEPS[currentStep]

    return (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 mb-6">
            <div className="relative rounded-2xl border border-primary/15 bg-card/70 backdrop-blur-xl px-5 py-4 shadow-lg">
                <button
                    type="button"
                    onClick={handleDismiss}
                    className="absolute top-3 right-3 p-1 rounded-full text-muted-foreground/50 hover:text-muted-foreground transition-colors"
                    aria-label="Dismiss guide"
                >
                    <X className="size-3.5" />
                </button>

                <div className="pr-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-primary/60 mb-1">
                        Step {currentStep + 1} of {STEPS.length}
                    </p>
                    <p className="text-sm font-medium text-foreground/90 mb-1">
                        {step.title}
                    </p>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                        {step.description}
                    </p>
                </div>

                <div className="flex items-center justify-between mt-4">
                    {/* Step dots */}
                    <div className="flex gap-1.5">
                        {STEPS.map((_, i) => (
                            <div
                                key={i}
                                className={cn(
                                    'h-1 rounded-full transition-all duration-300',
                                    i === currentStep ? 'w-4 bg-primary/60' : 'w-1.5 bg-primary/15'
                                )}
                            />
                        ))}
                    </div>

                    <Button
                        variant="ghost"
                        size="xs"
                        onClick={handleNext}
                        className="text-primary/70"
                    >
                        {currentStep < STEPS.length - 1 ? 'Next' : 'Got it'}
                    </Button>
                </div>
            </div>
        </div>
    )
}
