import type { ReactNode } from "react"

interface Props {
    title: string
    subtitle?: string
    action?: ReactNode
}

const SectionHeader = ({ title, subtitle, action }: Props) => {
    return (
        <div className="flex items-end justify-between gap-4 px-1 pb-3 pt-5">
            <div>
                <div className="flex items-center gap-2.5">
                    <span className="h-5 w-1 rounded-full bg-gradient-to-b from-violet-500 to-pink-500" />
                    <h2 className="font-heading text-xl font-semibold tracking-tight md:text-2xl">{title}</h2>
                </div>
                {subtitle && <p className="mt-1 pl-3.5 text-sm text-muted-foreground">{subtitle}</p>}
            </div>
            {action}
        </div>
    )
}

export default SectionHeader
