import useTvShowList from "@/hooks/useTvshow"
import TvShowCard from "./TvShowCard"
import { Button } from "@/components/ui/button"

const TvShowList = () => {
  const { tvShowLists, loadMore, hasMore, isLoading } = useTvShowList()

  return (
    <div className="p-3 pb-4">
      <h1 className="text-3xl font-semibold py-2 px-2 py-2">Tv Shows</h1>
      <div className="grid lg:grid-cols-5 md:grid-cols-3 sm:grid-cols-2 gap-y-3 gap-x-2">
        {tvShowLists.map((tvShow) => (
          <div key={tvShow.id}>
            <TvShowCard tvShowResult={tvShow} />
          </div>
        ))}
      </div>
      {tvShowLists.length > 0 && hasMore && (
        <div className="flex justify-center py-6">
          <Button variant="outline" size="lg" onClick={loadMore} disabled={isLoading}>
            {isLoading ? "Loading..." : "Load more"}
          </Button>
        </div>
      )}
    </div>
  )
}

export default TvShowList
