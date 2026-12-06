import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuLabel,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { GenreContext } from "@/context/genres.context"
import { useContext, useState } from "react"
import { useNavigate } from "react-router"

const genreList = [
    {
        "id": 28,
        "name": "Action"
    },
    {
        "id": 12,
        "name": "Adventure"
    },
    {
        "id": 16,
        "name": "Animation"
    },
    {
        "id": 35,
        "name": "Comedy"
    },
    {
        "id": 80,
        "name": "Crime"
    },
    {
        "id": 99,
        "name": "Documentary"
    },
    {
        "id": 18,
        "name": "Drama"
    },
    {
        "id": 10751,
        "name": "Family"
    },
    {
        "id": 14,
        "name": "Fantasy"
    },
    {
        "id": 36,
        "name": "History"
    },
    {
        "id": 27,
        "name": "Horror"
    },

    {
        "id": 9648,
        "name": "Mystery"
    },

    {
        "id": 878,
        "name": "Science Fiction"
    },
    {
        "id": 10770,
        "name": "TV Movie"
    },
    {
        "id": 53,
        "name": "Thriller"
    },
    {
        "id": 10752,
        "name": "War"
    },

]

const Genres = () => {
    const { genres, setGenres } = useContext(GenreContext)
    const [genreName, setGenreName] = useState<string | null>(null)
    const navigate = useNavigate()

    const onChange = (data: string) => {
        setGenres(parseInt(data))
        navigate("/movies")
    }

    return (
        <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="ghost" className="cursor-pointer">
                {!genres ? "Genre" : genreName}</Button>} />
            <DropdownMenuContent className="w-38">
                <DropdownMenuGroup>
                    <DropdownMenuLabel>Select Genres</DropdownMenuLabel>
                    <DropdownMenuRadioGroup value={genres?.toString() || ""} onValueChange={onChange}>
                        {genreList.map((genre) => (
                            <DropdownMenuRadioItem onClick={() => setGenreName(genre.name)} key={genre.id} value={genre.id.toString()}>
                                {genre.name}
                            </DropdownMenuRadioItem>
                        ))}
                    </DropdownMenuRadioGroup>
                </DropdownMenuGroup>
            </DropdownMenuContent>
        </DropdownMenu >
    )
}

export default Genres