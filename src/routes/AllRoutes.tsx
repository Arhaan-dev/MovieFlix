import MovieList from "@/components/MovieList";
import TvShowList from "@/components/TvShowList";
import { Route, Routes } from "react-router";
import SearchList from "@/components/searchList";
import SearchPage from "@/components/SearchPage";
import Trending from "@/components/trending/Trending";
import Player from "@/components/Player";

const AllRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<Trending />} />
            <Route path="/movies" element={<MovieList />} />
            <Route path="/tvshows" element={<TvShowList />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/search/:searchName/" element={<SearchList />} />

            <Route path="/player/:type/:playerId" element={<Player />} />
        </Routes>
    )
}

export default AllRoutes
