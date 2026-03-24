'use client'

import Link from 'next/link'
import { User } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { SectionHeader } from './settings-ui'
import { ROUTES } from '@/lib/routes'

interface AccountSectionProps {
    user: {
        email?: string
        user_metadata?: Record<string, string | undefined>
    }
}

export function AccountSection({ user }: AccountSectionProps) {
    return (
        <section>
            <SectionHeader icon={User} title="Account" />
            <Card className="bg-card/40 backdrop-blur-md border-border/40 overflow-hidden">
                <CardHeader className="flex flex-row items-center gap-6 p-8">
                    <div className="size-20 rounded-full bg-background flex items-center justify-center border border-primary/20 shadow-inner overflow-hidden">
                        {user.user_metadata?.avatar_url ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={user.user_metadata.avatar_url} alt="" className="size-full object-cover" />
                        ) : (
                            <User className="size-10 text-primary/40" />
                        )}
                    </div>
                    <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                            <CardTitle className="text-[1.35rem] font-medium tracking-[-0.012em]">
                                {user.user_metadata?.name || 'Admin Night Member'}
                            </CardTitle>
                            <div className="bg-primary/10 text-primary px-2 py-0.5 rounded-full type-section-label">
                                Pro Member
                            </div>
                        </div>
                        <CardDescription className="type-caption opacity-75">{user.email}</CardDescription>
                    </div>
                    <Button asChild variant="outline" className="rounded-full border-border/40 px-6">
                        <Link href={ROUTES.SETTINGS_ACCOUNT}>Manage Account</Link>
                    </Button>
                </CardHeader>
            </Card>
        </section>
    )
}
