import { useContext, useEffect } from "react"
import { useParams } from "react-router"
import { SearchResultContext } from "@/context/seachResult.context"
import useMultiSearch from "@/hooks/useMultiSearch"
import MovieCard from "./MovieCard"
import TvShowCard from "./TvShowCard"

const SearchList = () => {
  const { searchName } = useParams()
  const { searchData, searchText, setSearchText } = useContext(SearchResultContext)
  useMultiSearch(searchName ?? searchText)

  useEffect(() => {
    if (searchName) setSearchText(searchName)
  }, [searchName, setSearchText])

  return (
    <div className="grid lg:grid-cols-5 md:grid-cols-4 sm:grid-cols-2 gap-y-3 gap-x-2">
      {searchData?.filter((data) => data.media_type !== "person").map((data: any) => {
        return (
          <div key={data.id}>
            {data.media_type === "movie" ?
              (<MovieCard movieResult={data} />) : (<TvShowCard tvShowResult={data} />)}
          </div>
        )
      })}
    </div>
  )
}

export default SearchList
