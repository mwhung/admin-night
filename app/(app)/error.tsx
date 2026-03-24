'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ROUTES } from '@/lib/routes'

export default function AppError({
    error,
    reset,
}: {
    error: Error & { digest?: string }
    reset: () => void
}) {
    useEffect(() => {
        console.error('App error:', error)
    }, [error])

    return (
        <div className="flex min-h-[60dvh] flex-col items-center justify-center px-4 text-center">
            <h2 className="text-lg font-semibold tracking-tight text-foreground">
                That didn&apos;t work.
            </h2>
            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                Something broke, but your data is safe. You can retry or head back.
            </p>
            <div className="mt-6 flex gap-3">
                <Button variant="outline" size="sm" onClick={reset}>
                    Try again
                </Button>
                <Button variant="ghost" size="sm" asChild>
                    <Link href={ROUTES.HOME}>Go home</Link>
                </Button>
            </div>
        </div>
    )
}
