export default function AppLoading() {
    return (
        <div className="flex min-h-[60dvh] items-center justify-center">
            <div className="flex flex-col items-center gap-3">
                <div className="size-8 rounded-full border-2 border-primary/20 border-t-primary animate-spin" />
                <p className="text-xs text-muted-foreground">Loading&hellip;</p>
            </div>
        </div>
    )
}
