import useTrendingList from "@/hooks/useTrendingList"
import MovieCard from "../MovieCard"

export default function TrendingMovie() {
    const { trendingData } = useTrendingList("movie")

    return (
        <div className="p-3 mb-4">
            <div>
                <h1 className="text-3xl font-semibold py-2 px-2">Trending Movies</h1>
            </div>
            <div>
                <div className="grid lg:grid-cols-5 md:grid-cols-4 sm:grid-cols-2 gap-y-3 gap-x-2">
                    {trendingData?.map((movie) => (
                        <div key={movie.id}>
                            <MovieCard movieResult={movie} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}