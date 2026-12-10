import type { TvShowResult } from "@/hooks/useTvshow"
import { Link } from "react-router"
import { Star } from "lucide-react"

interface Props {
    tvShowResult: TvShowResult
}

const TvShowCard = ({ tvShowResult }: Props) => {
    const title = tvShowResult.name || "Untitled"
    const year = tvShowResult.first_air_date?.slice(0, 4)
    const rating = tvShowResult.vote_average ? tvShowResult.vote_average.toFixed(1) : null

    return (
        <Link
            to={`/player/tv/${tvShowResult.id}`}
            className="group block w-full text-left"
        >
            <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-card/50 shadow-sm transition-all duration-300 sm:group-hover:-translate-y-1 sm:group-hover:shadow-xl">
                {tvShowResult.poster_path ? (
                    <img
                        src={`https://image.tmdb.org/t/p/w500${tvShowResult.poster_path}`}
                        alt={`${title} poster`}
                        loading="lazy"
                        className="aspect-[2/3] w-full object-cover transition duration-500 sm:group-hover:scale-[1.03]"
                    />
                ) : (
                    <div className="flex aspect-[2/3] items-center justify-center bg-gradient-to-br from-violet-500/15 to-pink-500/15 p-4 text-center font-heading text-sm font-semibold">
                        {title}
                    </div>
                )}

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity duration-300 sm:group-hover:opacity-100" />

                {rating && (
                    <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-full border border-white/20 bg-black/55 px-2 py-0.5 text-[11px] font-medium text-white backdrop-blur-md">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        {rating}
                    </span>
                )}
            </div>

            <h3 className="mt-2 line-clamp-2 min-h-10 text-sm font-medium leading-snug">{title}</h3>
            {year && <p className="text-xs text-muted-foreground">{year}</p>}
        </Link>
    )
}

export default TvShowCard
