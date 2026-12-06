import useTrendingList from "@/hooks/useTrendingList";
import TvShowCard from "../TvShowCard";

export default function TrendingTv() {
    const { trendingData } = useTrendingList("tv")

    return (
        <div className="p-3 mb-4">
            <div>
                <h1 className="text-3xl font-semibold py-2 px-2">Trending TV Shows</h1>
            </div>
            <div>
                <div className="grid lg:grid-cols-5 md:grid-cols-4 sm:grid-cols-2 gap-y-3 gap-x-2">
                    {trendingData?.map((tv) => (
                        <div key={tv.id}>
                            <TvShowCard tvShowResult={tv} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}