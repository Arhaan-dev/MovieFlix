import useTvShowList from "@/hooks/useTvshow"
import TvShowCard from "./TvShowCard"
import { Button } from "@/components/ui/button"
import SectionHeader from "./SectionHeader"
import { EmptyState, PosterGrid, PosterGridSkeleton } from "./PosterGrid"

const TvShowList = () => {
  const { tvShowLists, loadMore, hasMore, isLoading, error } = useTvShowList()

  return (
    <div>
      <SectionHeader title="TV Shows" subtitle="Popular series, updated daily" />

      {isLoading && tvShowLists.length === 0 ? (
        <PosterGridSkeleton />
      ) : error && tvShowLists.length === 0 ? (
        <EmptyState title="Couldn't load TV shows" description="Check your connection and refresh the page." />
      ) : tvShowLists.length === 0 ? (
        <EmptyState title="No TV shows found" description="Please try again later." />
      ) : (
        <>
          <PosterGrid>
            {tvShowLists.map((tvShow) => (
              <TvShowCard key={tvShow.id} tvShowResult={tvShow} />
            ))}
          </PosterGrid>

          {error && (
            <p className="mt-4 text-center text-sm text-muted-foreground">
              Couldn't load more TV shows. Please try again.
            </p>
          )}

          {hasMore && (
            <div className="flex justify-center py-8">
              <Button
                variant="outline"
                size="lg"
                onClick={loadMore}
                disabled={isLoading}
                className="rounded-full border-border/60 bg-card/50 px-6 backdrop-blur-xl"
              >
                {isLoading ? "Loading..." : "Load more"}
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default TvShowList
