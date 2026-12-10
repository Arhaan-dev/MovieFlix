import { useContext, useEffect } from "react"
import { useParams } from "react-router"
import { SearchResultContext } from "@/context/seachResult.context"
import useMultiSearch from "@/hooks/useMultiSearch"
import MovieCard from "./MovieCard"
import TvShowCard from "./TvShowCard"
import { EmptyState, PosterGrid, PosterGridSkeleton } from "./PosterGrid"

const SearchList = () => {
  const { searchName } = useParams()
  const { searchData, searchText, setSearchText } = useContext(SearchResultContext)
  const query = searchName ?? searchText
  const { isLoading, error } = useMultiSearch(query)

  useEffect(() => {
    if (searchName) setSearchText(searchName)
  }, [searchName, setSearchText])

  if (!query.trim()) return null

  const results = searchData?.filter((data) => data.media_type !== "person")

  if (error && !results?.length) {
    return <EmptyState title="Search failed" description="Check your connection and try again." />
  }

  if (!searchData || (isLoading && !results?.length)) {
    return <PosterGridSkeleton />
  }

  if (results?.length === 0) {
    return (
      <EmptyState
        title="No results found"
        description={`Nothing matched “${query}”. Try a different title.`}
      />
    )
  }

  return (
    <PosterGrid>
      {results?.map((data: any) => (
        <div key={`${data.media_type}-${data.id}`}>
          {data.media_type === "movie" ?
            (<MovieCard movieResult={data} />) : (<TvShowCard tvShowResult={data} />)}
        </div>
      ))}
    </PosterGrid>
  )
}

export default SearchList
