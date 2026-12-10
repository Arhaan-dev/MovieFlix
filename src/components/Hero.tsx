import { Link } from "react-router"
import { ArrowRight, Play, Star } from "lucide-react"
import type { MovieResult } from "@/hooks/useMovies"

const Hero = ({ movie }: { movie?: MovieResult }) => {
    if (!movie) {
        return (
            <div className="min-h-[420px] animate-pulse rounded-3xl border border-border/50 bg-foreground/5 md:min-h-[520px]" />
        )
    }

    const title = movie.title || movie.name
    const year = movie.release_date?.slice(0, 4)
    const rating = movie.vote_average ? movie.vote_average.toFixed(1) : null
    const image = movie.backdrop_path
        ? `https://image.tmdb.org/t/p/w1280${movie.backdrop_path}`
        : movie.poster_path
            ? `https://image.tmdb.org/t/p/w780${movie.poster_path}`
            : null

    return (
        <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-950 shadow-2xl shadow-black/20">
            {image && (
                <img
                    src={image}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover object-center"
                />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/10" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/25 to-transparent" />

            <div className="relative flex min-h-[420px] flex-col justify-end p-5 sm:p-8 md:min-h-[520px] md:p-12">
                <div className="max-w-2xl">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
                        <span className="h-1.5 w-1.5 rounded-full bg-pink-400" />
                        Trending today
                    </span>

                    <h1 className="mt-3 line-clamp-3 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
                        {title}
                    </h1>

                    <div className="mt-2.5 flex items-center gap-4 text-sm text-white/80">
                        {year && <span>{year}</span>}
                        {rating && (
                            <span className="flex items-center gap-1.5">
                                <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                                {rating}
                            </span>
                        )}
                    </div>

                    <p className="mt-3 hidden max-w-xl line-clamp-3 text-sm leading-relaxed text-white/75 sm:block md:text-base">
                        {movie.overview}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                        <Link
                            to={`/player/movie/${movie.id}`}
                            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-white/90"
                        >
                            <Play className="h-4 w-4 fill-black" />
                            Watch now
                        </Link>
                        <Link
                            to="/movies"
                            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-medium text-white backdrop-blur-md transition hover:bg-white/20"
                        >
                            Browse movies
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero
