import { useContext } from "react"
import { Search, X } from "lucide-react"
import { SearchResultContext } from "@/context/seachResult.context"
import SectionHeader from "./SectionHeader"
import SearchList from "./searchList"
import { EmptyState } from "./PosterGrid"
import { Input } from "./ui/input"

const SearchPage = () => {
    const { searchText, setSearchText, setSearchData } = useContext(SearchResultContext)
    const hasQuery = searchText.trim().length > 0

    return (
        <div>
            <SectionHeader title="Search" subtitle="Movies, TV shows and more" />

            <div className="relative mx-auto max-w-2xl">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                    value={searchText}
                    onChange={(event) => setSearchText(event.target.value)}
                    placeholder="Search movies and TV shows..."
                    className="h-12 rounded-2xl border-border/60 bg-card/50 pl-11 pr-11 text-base backdrop-blur-xl"
                />
                {hasQuery && (
                    <button
                        type="button"
                        aria-label="Clear search"
                        onClick={() => {
                            setSearchText("")
                            setSearchData([])
                        }}
                        className="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition hover:bg-foreground/10 hover:text-foreground"
                    >
                        <X className="h-4 w-4" />
                    </button>
                )}
            </div>

            <div className="pt-6">
                {hasQuery ? (
                    <SearchList />
                ) : (
                    <EmptyState
                        icon={<Search className="h-8 w-8" />}
                        title="Find something to watch"
                        description="Start typing to search across movies and TV shows."
                    />
                )}
            </div>
        </div>
    )
}

export default SearchPage
