import { useState, createContext } from "react";

export const GenreContext = createContext<{
    genres: number | null;
    setGenres: (data: number) => void;
}>({
    genres: null,
    setGenres: () => { },
})

export const GenresProvider = ({ children }: { children: React.ReactNode }) => {
    const [genres, setGenres] = useState<number | null>(null)
    const value = {
        genres: genres,
        setGenres: setGenres
    }

    return (
        <GenreContext.Provider value={value}>
            {children}
        </GenreContext.Provider>
    )
}