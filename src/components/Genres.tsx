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
import { ChevronDown } from "lucide-react"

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
    const navigate = useNavigate()
    const [open, setOpen] = useState(false)
    const genreName = genreList.find((genre) => genre.id === genres)?.name

    const onChange = (data: string) => {
        setGenres(data === "all" ? null : parseInt(data))
        setOpen(false)
        navigate("/movies")
    }

    return (
        <DropdownMenu open={open} onOpenChange={setOpen}>
            <DropdownMenuTrigger
                render={
                    <Button
                        variant="ghost"
                        className="h-9 cursor-pointer gap-1.5 rounded-full border border-border/60 bg-card/40 px-3.5 backdrop-blur-md"
                    >
                        {genreName ?? "Genre"}
                        <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
                    </Button>
                }
            />
            <DropdownMenuContent className="w-44 rounded-xl border border-border/60 bg-popover/90 backdrop-blur-2xl">
                <DropdownMenuGroup>
                    <DropdownMenuLabel>Select Genres</DropdownMenuLabel>
                    <DropdownMenuRadioGroup value={genres?.toString() ?? "all"} onValueChange={onChange}>
                        <DropdownMenuRadioItem value="all" className="py-2">All genres</DropdownMenuRadioItem>
                        {genreList.map((genre) => (
                            <DropdownMenuRadioItem key={genre.id} value={genre.id.toString()} className="py-2">
                                {genre.name}
                            </DropdownMenuRadioItem>
                        ))}
                    </DropdownMenuRadioGroup>
                </DropdownMenuGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

export default Genres
