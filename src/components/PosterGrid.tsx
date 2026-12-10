import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

const gridClass =
    "grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6"

export function PosterGrid({ children, className }: { children: ReactNode; className?: string }) {
    return <div className={cn(gridClass, className)}>{children}</div>
}

export function PosterGridSkeleton({ count = 12 }: { count?: number }) {
    return (
        <PosterGrid>
            {Array.from({ length: count }).map((_, index) => (
                <div key={index} className="animate-pulse">
                    <div className="aspect-[2/3] w-full rounded-2xl bg-foreground/5 ring-1 ring-border/50" />
                    <div className="mt-2 h-3.5 w-4/5 rounded-full bg-foreground/5" />
                    <div className="mt-1.5 h-3 w-1/3 rounded-full bg-foreground/5" />
                </div>
            ))}
        </PosterGrid>
    )
}

export function EmptyState({ icon, title, description }: { icon?: ReactNode; title: string; description?: string }) {
    return (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-border/60 bg-card/50 px-6 py-16 text-center backdrop-blur-xl">
            {icon && <div className="mb-4 text-muted-foreground">{icon}</div>}
            <p className="text-lg font-semibold">{title}</p>
            {description && <p className="mt-1 max-w-md text-sm text-muted-foreground">{description}</p>}
        </div>
    )
}
