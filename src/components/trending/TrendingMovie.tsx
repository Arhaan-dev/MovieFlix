import useTrendingList from "@/hooks/useTrendingList"
import MovieCard from "../MovieCard"
import { Link } from "react-router"
import { ArrowRight } from "lucide-react"
import Hero from "../Hero"
import SectionHeader from "../SectionHeader"
import { EmptyState, PosterGrid, PosterGridSkeleton } from "../PosterGrid"

export default function TrendingMovie() {
    const { trendingData, error } = useTrendingList("movie")
    const heroMovie = trendingData?.find((movie) => movie.backdrop_path) ?? trendingData?.[0]

    return (
        <div>
            <Hero movie={heroMovie} />

            <section>
                <SectionHeader
                    title="Trending Movies"
                    subtitle="Today's most watched"
                    action={
                        <Link
                            to="/movies"
                            className="inline-flex items-center gap-1 text-sm text-muted-foreground transition hover:text-foreground"
                        >
                            See all
                            <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                    }
                />

                {error && !trendingData ? (
                    <EmptyState title="Couldn't load trending movies" description="Check your connection and refresh the page." />
                ) : !trendingData ? (
                    <PosterGridSkeleton />
                ) : (
                    <PosterGrid>
                        {trendingData.map((movie) => (
                            <MovieCard key={movie.id} movieResult={movie} />
                        ))}
                    </PosterGrid>
                )}
            </section>
        </div>
    )
}
