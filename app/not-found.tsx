import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ROUTES } from '@/lib/routes'

export default function NotFound() {
    return (
        <div className="flex min-h-[60dvh] flex-col items-center justify-center px-4 text-center">
            <h2 className="text-lg font-semibold tracking-tight text-foreground">
                Nothing here.
            </h2>
            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                This page doesn&apos;t exist — or it moved while you weren&apos;t looking.
            </p>
            <Button variant="outline" size="sm" className="mt-6" asChild>
                <Link href={ROUTES.HOME}>Back to home</Link>
            </Button>
        </div>
    )
}
