import { Card, CardContent } from "./ui/card"
import type { TvShowResult } from "@/hooks/useTvshow"
import { useNavigate } from "react-router"

interface Props {
    tvShowResult: TvShowResult
}

const TvShowCard = ({ tvShowResult }: Props) => {
    const navigate = useNavigate()
    return (
        <Card className="border-0 cursor-pointer" onClick={() => navigate(`/player/tv/${tvShowResult.id}`)}>
            <CardContent>
                <div>
                    <img src={`https://image.tmdb.org/t/p/w500${tvShowResult.poster_path}`}
                        alt="poster"
                        className="hover:opacity-90 transition-all" />
                    <h1 className="mt-3">{tvShowResult.name}</h1>
                </div>
            </CardContent>
        </Card>
    )
}

export default TvShowCard