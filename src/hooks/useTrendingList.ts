import { tmdbGet } from "@/services/api-client";
import { useEffect, useState } from "react";

export default function useTrendingList(trending: string = "movie") {
    // TMDB trending returns movie or tv objects; the two card components
    // are typed to one shape each, so keep this loose.
    const [trendingData, setTrendingData] = useState<any[]>()

    const fetchTrending = async () => {
        try {
            const res = await tmdbGet(`/trending/${trending}/day`)
            setTrendingData(res.data.results)
        } catch (e) {
            console.error(e)
        }
    }
    useEffect(() => {
        fetchTrending()
    }, [trending])

    return { trendingData, setTrendingData }
}