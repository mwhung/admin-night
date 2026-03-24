'use client'

import { useEffect } from 'react'
import { Button } from '@/components/ui/button'

export default function GlobalError({
    error,
    reset,
}: {
    error: Error & { digest?: string }
    reset: () => void
}) {
    useEffect(() => {
        console.error('Unhandled error:', error)
    }, [error])

    return (
        <div className="flex min-h-[60dvh] flex-col items-center justify-center px-4 text-center">
            <h2 className="text-lg font-semibold tracking-tight text-foreground">
                Something went sideways.
            </h2>
            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                An unexpected error occurred. No data was lost — take a breath and try again.
            </p>
            <Button
                variant="outline"
                size="sm"
                className="mt-6"
                onClick={reset}
            >
                Try again
            </Button>
        </div>
    )
}
