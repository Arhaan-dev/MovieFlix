import { SearchResultContext } from "@/context/seachResult.context"
import { tmdbGet } from "@/services/api-client"
import { useContext, useEffect } from "react"

export default function useMultiSearch(input: string) {
    const { setSearchData } = useContext(SearchResultContext)

    const fetchSearch = async () => {
        if (!input.trim()) return

        try {
            const res = await tmdbGet("search/multi", { query: input })
            setSearchData(res.data.results)
        } catch (error) {
            console.error(error)
        }
    }
    useEffect(() => {
        fetchSearch()
    }, [input])
}
