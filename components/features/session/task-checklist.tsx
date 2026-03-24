// Task Checklist Component
// Satisfying task completion with strong visual feedback

'use client'

import { useState, useCallback, useRef, useEffect } from 'react'
import { cn } from '@/lib/utils'
import { Check, Sparkles, Undo2 } from 'lucide-react'

export interface TaskItem {
    id: string
    title: string
    completed: boolean
    state?: string
    isFromLastSession?: boolean
}

interface TaskChecklistProps {
    tasks: TaskItem[]
    onToggle: (taskId: string) => void
    showSummary?: boolean
    compact?: boolean
    className?: string
}

const UNDO_WINDOW_MS = 4000

export function TaskChecklist({
    tasks,
    onToggle,
    showSummary = true,
    compact = false,
    className,
}: TaskChecklistProps) {
    const [celebratingId, setCelebratingId] = useState<string | null>(null)
    const [undoableId, setUndoableId] = useState<string | null>(null)
    const undoTimerRef = useRef<ReturnType<typeof setTimeout>>(undefined)

    // Clean up timer on unmount
    useEffect(() => {
        return () => clearTimeout(undoTimerRef.current)
    }, [])

    const completedCount = tasks.filter(t => t.completed).length
    const progress = tasks.length > 0 ? (completedCount / tasks.length) * 100 : 0

    const handleToggle = useCallback((taskId: string, completed: boolean) => {
        if (!completed) {
            // Task being completed — show celebration + undo window
            setCelebratingId(taskId)
            setTimeout(() => setCelebratingId(null), 1000)

            clearTimeout(undoTimerRef.current)
            setUndoableId(taskId)
            undoTimerRef.current = setTimeout(() => setUndoableId(null), UNDO_WINDOW_MS)
        } else {
            // Task being un-completed (manual or undo)
            setUndoableId(null)
            clearTimeout(undoTimerRef.current)
        }
        onToggle(taskId)
    }, [onToggle])

    const handleUndo = useCallback((e: React.MouseEvent, taskId: string) => {
        e.stopPropagation()
        setUndoableId(null)
        clearTimeout(undoTimerRef.current)
        onToggle(taskId)
    }, [onToggle])

    return (
        <div className={cn('w-full max-w-sm', className)}>
            {showSummary && (
                <>
                    {/* Progress Header */}
                    <div className="mb-4 flex items-center justify-between">
                        <p className="text-sm text-muted-foreground">
                            {completedCount} of {tasks.length} filed
                        </p>
                        <div className="flex items-center gap-1">
                            {completedCount === tasks.length && tasks.length > 0 && (
                                <Sparkles className="h-4 w-4 text-primary/40 motion-safe:animate-pulse" />
                            )}
                            <span className="text-sm font-medium">{Math.round(progress)}%</span>
                        </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="mb-4 h-1.5 overflow-hidden rounded-full bg-muted">
                        <div
                            className="h-full rounded-full bg-success progress-stripe transition-all duration-500 ease-out"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                </>
            )}

            {/* Task List */}
            <div className="space-y-2">
                {tasks.length === 0 && (
                    <div className="rounded-xl border border-dashed border-border/70 bg-muted/20 px-3 py-4 text-center text-sm text-muted-foreground">
                        No tasks yet. Open Edit Tasks to add one.
                    </div>
                )}
                {tasks.map((task) => (
                    <button
                        key={task.id}
                        onClick={() => handleToggle(task.id, task.completed)}
                        className={cn(
                            'group flex w-full items-center gap-3 rounded-xl transition-all duration-300',
                            'hover:bg-muted/50',
                            compact ? 'px-3 py-2.5' : 'p-3',
                            task.completed && 'bg-primary/5',
                            celebratingId === task.id && 'motion-safe:animate-celebrate'
                        )}
                    >
                        {/* Checkbox */}
                        <div
                            className={cn(
                                'relative flex-shrink-0 w-6 h-6 rounded-full border-2 transition-all duration-300',
                                'flex items-center justify-center',
                                task.completed
                                    ? 'bg-success border-transparent scale-110'
                                    : 'border-muted-foreground/30 group-hover:border-success/50'
                            )}
                        >
                            {task.completed && (
                                <Check className="h-4 w-4 text-success-foreground motion-safe:animate-checkmark" />
                            )}

                            {/* Celebration particles */}
                            {celebratingId === task.id && (
                                <>
                                    <span className="absolute -top-1 -left-1 w-2 h-2 bg-success/60 rounded-full motion-safe:animate-particle-1" />
                                    <span className="absolute -top-1 -right-1 w-2 h-2 bg-success/50 rounded-full motion-safe:animate-particle-2" />
                                    <span className="absolute -bottom-1 -left-1 w-2 h-2 bg-success/40 rounded-full motion-safe:animate-particle-3" />
                                    <span className="absolute -bottom-1 -right-1 w-2 h-2 bg-success/30 rounded-full motion-safe:animate-particle-4" />
                                </>
                            )}
                        </div>

                        {/* Task Title */}
                        <span
                            className={cn(
                                'flex-1 text-left text-sm transition-all duration-300',
                                task.completed
                                    ? 'text-muted-foreground line-through'
                                    : 'text-foreground'
                            )}
                        >
                            {task.title}
                        </span>

                        {/* Undo affordance (4s window) or completed indicator */}
                        {task.completed && undoableId === task.id ? (
                            <span
                                role="button"
                                tabIndex={0}
                                onClick={(e) => handleUndo(e, task.id)}
                                onKeyDown={(e) => { if (e.key === 'Enter') handleUndo(e as unknown as React.MouseEvent, task.id) }}
                                className="flex items-center gap-1 text-xs text-primary/60 hover:text-primary transition-colors animate-in fade-in duration-200"
                                aria-label={`Undo completing ${task.title}`}
                            >
                                <Undo2 className="size-3" />
                                Undo
                            </span>
                        ) : task.completed ? (
                            <Sparkles className="h-4 w-4 text-success/50" />
                        ) : null}
                    </button>
                ))}
            </div>

            {/* All Done Message */}
            {completedCount === tasks.length && tasks.length > 0 && (
                <div className="mt-6 text-center animate-in fade-in slide-in-from-bottom-2 duration-500">
                    <p className="text-lg font-medium text-primary">All listed tasks filed.</p>
                    <p className="text-sm text-muted-foreground">You don&apos;t need to think about this for now.</p>
                </div>
            )}
        </div>
    )
}
