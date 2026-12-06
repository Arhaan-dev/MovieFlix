import watchflix from '../assets/watchflix.svg'
import { Input } from './ui/input'
import { Link, useNavigate } from 'react-router'
import Genres from './Genres'
import ThemeToggle from './ThemeToggle'
import { useContext } from 'react'
import { SearchResultContext } from '../context/seachResult.context'

const Navbar = () => {
    const { searchText, setSearchText } = useContext(SearchResultContext)
    const navigate = useNavigate()

    const search = (text: string) => {
        const query = text.trim()
        navigate(query ? `/search/${encodeURIComponent(query)}` : '/movies')
    }

    return (
        <div className="flex justify-between md:px-10 sm:px-5 px-5 items-center gap-3 text-xl my-3">
            <img src={watchflix} alt="logo" onClick={() => navigate("/")}
                className="md:h-14 sm:h-9 h-9 hover:opacity-80 cursor-pointer" />
            <div className="flex gap-3 item-center">
                <form onSubmit={(e) => { e.preventDefault(); search(searchText) }}>
                    <Input placeholder='Search'
                        className="border border-gray-400 rounded-xl md:w-fit sm:[30vw]"
                        value={searchText}
                        onChange={(e) => {
                            setSearchText(e.target.value)
                            search(e.target.value)
                        }}
                    />
                </form>
                <div className='md:block sm:hidden hidden'>
                    <div className='flex gap-6 items-center'>
                        <div>
                            <Genres />
                        </div>
                        <Link to={"/movies"}>
                            <div>Movies</div>
                        </Link>
                        <Link to={"/tvshows"}>
                            <div>TV Shows</div>
                        </Link>
                    </div>
                </div>
                <ThemeToggle />
            </div>
        </div>
    )
}

export default Navbar
