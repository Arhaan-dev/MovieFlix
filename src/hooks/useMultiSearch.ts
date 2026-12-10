import { SearchResultContext } from "@/context/seachResult.context"
import { tmdbGet } from "@/services/api-client"
import { useContext, useEffect, useState } from "react"

export default function useMultiSearch(input: string) {
    const { setSearchData } = useContext(SearchResultContext)
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState(false)

    useEffect(() => {
        const query = input.trim()
        if (!query) {
            setIsLoading(false)
            return
        }

        let cancelled = false
        setIsLoading(true)
        setError(false)

        const timer = setTimeout(async () => {
            try {
                const res = await tmdbGet("search/multi", { query })
                if (!cancelled) setSearchData(res.data.results)
            } catch (err) {
                if (!cancelled) {
                    console.error(err)
                    setError(true)
                }
            } finally {
                if (!cancelled) setIsLoading(false)
            }
        }, 350)

        return () => {
            cancelled = true
            clearTimeout(timer)
        }
    }, [input, setSearchData])

    return { isLoading, error }
}
