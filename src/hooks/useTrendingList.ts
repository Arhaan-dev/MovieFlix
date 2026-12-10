import { tmdbGet } from "@/services/api-client";
import { useEffect, useState } from "react";

export default function useTrendingList(trending: string = "movie") {
    // TMDB trending returns movie or tv objects; the two card components
    // are typed to one shape each, so keep this loose.
    const [trendingData, setTrendingData] = useState<any[]>()
    const [error, setError] = useState(false)

    const fetchTrending = async () => {
        try {
            setError(false)
            const res = await tmdbGet(`/trending/${trending}/day`)
            setTrendingData(res.data.results)
        } catch (e) {
            console.error(e)
            setError(true)
        }
    }
    useEffect(() => {
        fetchTrending()
    }, [trending])

    return { trendingData, setTrendingData, error }
}
