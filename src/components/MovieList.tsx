import useMovieList from "@/hooks/useMovies"
import MovieCard from "./MovieCard"
import { useContext } from "react"
import { GenreContext } from "@/context/genres.context"
import { Button } from "@/components/ui/button"
import Genres from "./Genres"
import SectionHeader from "./SectionHeader"
import { EmptyState, PosterGrid, PosterGridSkeleton } from "./PosterGrid"

const MovieList = () => {
  const { genres } = useContext(GenreContext)
  const { movieLists, loadMore, hasMore, isLoading, error } = useMovieList(genres)

  return (
    <div>
      <SectionHeader
        title="Movies"
        subtitle="Popular picks, updated daily"
        action={<div className="md:hidden"><Genres /></div>}
      />

      {isLoading && movieLists.length === 0 ? (
        <PosterGridSkeleton />
      ) : error && movieLists.length === 0 ? (
        <EmptyState title="Couldn't load movies" description="Check your connection and refresh the page." />
      ) : movieLists.length === 0 ? (
        <EmptyState title="No movies found" description="Try a different genre." />
      ) : (
        <>
          <PosterGrid>
            {movieLists.map((movieList) => (
              <MovieCard key={movieList.id} movieResult={movieList} />
            ))}
          </PosterGrid>

          {error && (
            <p className="mt-4 text-center text-sm text-muted-foreground">
              Couldn't load more movies. Please try again.
            </p>
          )}

          {hasMore && (
            <div className="flex justify-center py-8">
              <Button
                variant="outline"
                size="lg"
                onClick={loadMore}
                disabled={isLoading}
                className="rounded-full border-border/60 bg-card/50 px-6 backdrop-blur-xl"
              >
                {isLoading ? "Loading..." : "Load more"}
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default MovieList
