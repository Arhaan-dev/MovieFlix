import useMovieList from "@/hooks/useMovies"
import MovieCard from "./MovieCard"
import { useContext } from "react"
import { GenreContext } from "@/context/genres.context"
import { Button } from "@/components/ui/button"

const MovieList = () => {
  const { genres } = useContext(GenreContext)
  const { movieLists, loadMore, hasMore, isLoading } = useMovieList(genres)

  return (
    <div className="p-3 pb-4">
      <h1 className="text-3xl font-semibold py-2 px-2 py-2">Movies</h1>
      <div className="grid lg:grid-cols-5 md:grid-cols-4 sm:grid-cols-2 gap-y-3 gap-x-2">
        {movieLists.map((movieList) => (
          <div key={movieList.id}>
            <MovieCard movieResult={movieList} />
          </div>
        ))}
      </div>
      {movieLists.length > 0 && hasMore && (
        <div className="flex justify-center py-6">
          <Button variant="outline" size="lg" onClick={loadMore} disabled={isLoading}>
            {isLoading ? "Loading..." : "Load more"}
          </Button>
        </div>
      )}
    </div>
  )
}

export default MovieList
