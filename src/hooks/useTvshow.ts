import { tmdbGet } from "@/services/api-client";
import { useEffect, useState } from "react";

export interface TvShowResult {
    adult: boolean,
    id: number,
    original_language: string,
    original_name: string,
    backdrop_path: string,
    poster_path: string,
    overview: string,
    name: string,
}

export default function useTvShowList() {
    const [tvShowLists, setTvShowLists] = useState<TvShowResult[]>([])
    const [page, setPage] = useState(1)
    const [hasMore, setHasMore] = useState(true)
    const [isLoading, setIsLoading] = useState(false)

    const fetchPage = async (pageToFetch: number) => {
        setIsLoading(true)
        if (pageToFetch === 1) setHasMore(true)

        try {
            const res = await tmdbGet("discover/tv", { page: pageToFetch })

            setTvShowLists((prev) =>
                pageToFetch === 1 ? res.data.results : [...prev, ...res.data.results]
            )
            setPage(pageToFetch)
            setHasMore(pageToFetch < res.data.total_pages)
        } catch (error) {
            console.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        fetchPage(1)
    }, [])

    const loadMore = () => {
        if (!isLoading && hasMore) fetchPage(page + 1)
    }

    return { tvShowLists, loadMore, hasMore, isLoading }
}
