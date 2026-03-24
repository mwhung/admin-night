'use client'

import { Check, Loader2, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

export function SectionHeader({
    icon: Icon,
    title,
    subtitle,
}: {
    icon: LucideIcon
    title: string
    subtitle?: string
}) {
    return (
        <div className="flex flex-col gap-1 mb-6">
            <div className="flex items-center gap-2 text-primary/80">
                <Icon className="size-5" />
                <h3 className="text-[1.05rem] font-medium tracking-[-0.012em] text-foreground/90">
                    {title}
                </h3>
            </div>
            {subtitle && <p className="type-body-soft max-w-2xl">{subtitle}</p>}
        </div>
    )
}

export function SavingIndicator({
    saving,
    saved,
}: {
    saving: boolean
    saved?: boolean
}) {
    if (saving) return <Loader2 className="size-3 animate-spin text-primary ml-2" />
    if (saved) return <Check className="size-3 text-success ml-2 motion-safe:animate-checkmark" />
    return null
}

export const settingLabelClass = 'text-sm font-medium tracking-[-0.005em] text-foreground/90'
export const settingMetaClass = 'type-caption'
export const focusRingClass =
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background'
export const optionChipClass = cn(
    'px-4 py-1.5 rounded-full text-sm font-medium tracking-[-0.005em] transition-all duration-300 capitalize',
    focusRingClass
)

export function OptionChipGroup<T extends string | number>({
    label,
    options,
    value,
    disabled,
    formatLabel,
    onChange,
}: {
    label: string
    options: readonly T[]
    value: T
    disabled: boolean
    formatLabel?: (option: T) => string
    onChange: (option: T) => void
}) {
    return (
        <div
            role="radiogroup"
            aria-label={label}
            className="flex p-1 bg-muted/30 rounded-full border border-border/40"
        >
            {options.map((option) => (
                <button
                    type="button"
                    key={String(option)}
                    role="radio"
                    aria-checked={value === option}
                    aria-label={formatLabel ? formatLabel(option) : String(option)}
                    disabled={disabled}
                    onClick={() => onChange(option)}
                    className={cn(
                        optionChipClass,
                        value === option
                            ? 'bg-primary text-primary-foreground shadow-sm'
                            : 'hover:bg-primary/10 text-muted-foreground',
                        disabled && 'opacity-50 cursor-not-allowed'
                    )}
                >
                    {formatLabel ? formatLabel(option) : String(option)}
                </button>
            ))}
        </div>
    )
}

export function ToggleSwitch({
    checked,
    disabled,
    labelId,
    descriptionId,
    onChange,
}: {
    checked: boolean
    disabled: boolean
    labelId: string
    descriptionId?: string
    onChange: (value: boolean) => void
}) {
    return (
        <button
            type="button"
            role="switch"
            aria-checked={checked}
            aria-labelledby={labelId}
            aria-describedby={descriptionId}
            disabled={disabled}
            onClick={() => onChange(!checked)}
            className={cn(
                'relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out',
                checked ? 'bg-primary' : 'bg-muted',
                focusRingClass,
                disabled && 'opacity-50 cursor-not-allowed'
            )}
        >
            <span
                className={cn(
                    'pointer-events-none inline-block size-5 transform rounded-full bg-background shadow ring-0 transition duration-200 ease-in-out',
                    checked ? 'translate-x-5' : 'translate-x-0'
                )}
            />
        </button>
    )
}
