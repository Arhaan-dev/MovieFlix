import useTrendingList from "@/hooks/useTrendingList";
import TvShowCard from "../TvShowCard";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import SectionHeader from "../SectionHeader";
import { EmptyState, PosterGrid, PosterGridSkeleton } from "../PosterGrid";

export default function TrendingTv() {
    const { trendingData, error } = useTrendingList("tv")

    return (
        <section className="mt-10">
            <SectionHeader
                title="Trending TV Shows"
                subtitle="Series everyone is watching"
                action={
                    <Link
                        to="/tvshows"
                        className="inline-flex items-center gap-1 text-sm text-muted-foreground transition hover:text-foreground"
                    >
                        See all
                        <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                }
            />

            {error && !trendingData ? (
                <EmptyState title="Couldn't load trending TV shows" description="Check your connection and refresh the page." />
            ) : !trendingData ? (
                <PosterGridSkeleton />
            ) : (
                <PosterGrid>
                    {trendingData.map((tv) => (
                        <TvShowCard key={tv.id} tvShowResult={tv} />
                    ))}
                </PosterGrid>
            )}
        </section>
    )
}
