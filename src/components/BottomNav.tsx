import { NavLink } from "react-router"
import { Film, Home, Search, Tv } from "lucide-react"
import { cn } from "@/lib/utils"

const items = [
    { to: "/", label: "Home", icon: Home, end: true },
    { to: "/movies", label: "Movies", icon: Film },
    { to: "/tvshows", label: "TV", icon: Tv },
    { to: "/search", label: "Search", icon: Search },
]

const BottomNav = () => {
    return (
        <nav aria-label="Primary" className="fixed inset-x-0 bottom-0 z-50 border-t border-border/60 bg-background/95 shadow-[0_-8px_30px_rgba(0,0,0,0.06)] backdrop-blur-2xl md:hidden">
            <div className="mx-auto flex max-w-md items-stretch justify-around px-2 pb-[max(0.4rem,env(safe-area-inset-bottom))] pt-1">
                {items.map(({ to, label, icon: Icon, end }) => (
                    <NavLink
                        key={to}
                        to={to}
                        end={end}
                        className={({ isActive }) =>
                            cn(
                                "flex flex-1 flex-col items-center gap-0.5 rounded-xl py-1 text-[10px] font-medium transition-colors",
                                isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                            )
                        }
                    >
                        {({ isActive }) => (
                            <>
                                <span
                                    className={cn(
                                        "flex h-7 w-12 items-center justify-center rounded-full transition-colors",
                                        isActive && "bg-foreground/10"
                                    )}
                                >
                                    <Icon className="h-[18px] w-[18px]" />
                                </span>
                                <span>{label}</span>
                            </>
                        )}
                    </NavLink>
                ))}
            </div>
        </nav>
    )
}

export default BottomNav
