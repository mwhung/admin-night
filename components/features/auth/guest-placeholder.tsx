'use client'

import { Card } from "@/components/ui/card"
import { Moon, CheckCircle2, Orbit, Sparkles } from "lucide-react"
import { motion } from "framer-motion"
import { AuthForm } from "./auth-form"

const VALUE_PROPS = [
    { icon: Moon, text: 'Focused sessions for life admin' },
    { icon: CheckCircle2, text: 'Track tasks without the noise' },
    { icon: Orbit, text: 'Quiet accountability with others' },
]

interface GuestPlaceholderProps {
    pageName: string
    description?: string
}

export function GuestPlaceholder({ pageName, description }: GuestPlaceholderProps) {
    return (
        <div className="container mx-auto p-4 md:p-6 max-w-4xl animate-in fade-in duration-1000 flex flex-col items-center justify-center min-h-[80vh] space-y-6">
            <p className="text-xs uppercase tracking-[0.2em] text-[#3d362f]/35 font-semibold">{pageName}</p>
            <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-md"
            >
                <Card className="border-none bg-white shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] overflow-hidden relative p-8 md:p-10 rounded-[2rem]">
                    <div className="relative z-10">
                        {/* Value proposition */}
                        <div className="mb-6 space-y-3">
                            <p className="text-sm text-[#3d362f]/60 leading-relaxed text-center">
                                A shared space to tackle life admin. Focused sessions, quiet accountability, no overwhelm.
                            </p>
                            <div className="flex flex-col gap-2">
                                {VALUE_PROPS.map((prop) => (
                                    <div key={prop.text} className="flex items-center gap-2.5">
                                        <prop.icon className="size-3.5 text-[#3d362f]/30 shrink-0" />
                                        <span className="text-xs text-[#3d362f]/50">{prop.text}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Integrated Auth Form */}
                        <AuthForm
                            initialMode="login"
                        />

                        {/* Secondary Context Description */}
                        {description && (
                            <div className="mt-6 pt-6 border-t border-[#3d362f]/5 text-center">
                                <p className="text-xs text-[#3d362f]/45 font-light leading-relaxed">
                                    {description}
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Background Aesthetic Elements */}
                    <div className="absolute top-0 right-0 p-6 opacity-[0.03] pointer-events-none text-[#3d362f]">
                        <Sparkles className="size-24" />
                    </div>
                </Card>
            </motion.div>
        </div>
    )
}
