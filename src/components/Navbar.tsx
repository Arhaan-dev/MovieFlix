import watchflix from '../assets/watchflix.svg'
import { Input } from './ui/input'
import { Link, NavLink, useNavigate } from 'react-router'
import Genres from './Genres'
import ThemeToggle from './ThemeToggle'
import { useContext } from 'react'
import { Search } from 'lucide-react'
import { SearchResultContext } from '../context/seachResult.context'
import { cn } from '@/lib/utils'

const Navbar = () => {
    const { searchText, setSearchText } = useContext(SearchResultContext)
    const navigate = useNavigate()

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const query = searchText.trim()
        navigate(query ? `/search/${encodeURIComponent(query)}` : '/search')
    }

    const linkClass = ({ isActive }: { isActive: boolean }) =>
        cn(
            "text-sm font-medium transition-colors hover:text-foreground",
            isActive ? "text-foreground" : "text-muted-foreground"
        )

    return (
        <header className="sticky top-0 z-40 border-b border-border/50 bg-background/80 pt-[env(safe-area-inset-top)] backdrop-blur-2xl">
            <div className="mx-auto flex h-14 w-full max-w-[1600px] items-center gap-3 px-4 md:h-16 md:px-8">
                <Link to="/" aria-label="WatchFlix home" className="shrink-0">
                    <img
                        src={watchflix}
                        alt="WatchFlix"
                        className="h-8 w-auto transition-opacity hover:opacity-80 md:h-9"
                    />
                </Link>

                <div className="hidden flex-1 items-center justify-end gap-4 md:flex lg:gap-6">
                    <form onSubmit={handleSubmit} className="relative">
                        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            placeholder="Search"
                            aria-label="Search movies and TV shows"
                            className="h-9 w-48 rounded-full border-border/60 bg-card/50 pl-9 backdrop-blur-xl lg:w-64"
                            value={searchText}
                            onChange={(e) => setSearchText(e.target.value)}
                        />
                    </form>

                    <Genres />

                    <NavLink to="/movies" className={linkClass}>
                        Movies
                    </NavLink>
                    <NavLink to="/tvshows" className={linkClass}>
                        TV Shows
                    </NavLink>

                    <ThemeToggle />
                </div>

                <div className="ml-auto md:hidden">
                    <ThemeToggle />
                </div>
            </div>
        </header>
    )
}

export default Navbar
