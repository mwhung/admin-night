'use client'

import { BrainCircuit } from 'lucide-react'
import { SectionHeader } from './settings-ui'

export function AiSection() {
    return (
        <section>
            <SectionHeader
                icon={BrainCircuit}
                title="AI & Assistant"
                subtitle="Task-clarification tools in progress."
            />
            <div className="p-10 border border-dashed border-border/60 rounded-[2.5rem] bg-muted/[0.05] relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-10 pointer-events-none group-hover:scale-110 transition-transform duration-1000">
                    <BrainCircuit className="size-24 text-primary opacity-[0.03]" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <h4 className="text-[1.05rem] font-medium tracking-[-0.012em] text-foreground/90">
                                Focus Intelligence
                            </h4>
                            <p className="type-body-soft max-w-sm">
                                Future AI tools will turn vague admin tasks into concrete first steps.
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {['Clarification Depth', 'Semantic Tagging', 'Auto-Planning'].map((tag) => (
                                <span
                                    key={tag}
                                    className="px-3 py-1 rounded-full bg-primary/5 border border-primary/10 type-section-label text-primary/60"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                    <div className="flex flex-col justify-center items-center md:items-end text-center md:text-right gap-3">
                        <div className="p-1.5 px-4 bg-muted/40 rounded-full border border-border/40">
                            <span className="type-caption text-muted-foreground/70 italic uppercase tracking-[0.08em] font-medium">
                                Expansion in Progress
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
