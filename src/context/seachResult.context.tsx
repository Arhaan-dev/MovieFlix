import { createContext, useState } from "react";

export interface SearchItem {
    id: number;
    media_type: string;
    title?: string;
    name?: string;
    poster_path?: string;
}

interface SearchContextValue {
    searchText: string;
    setSearchText: (text: string) => void;
    searchData: SearchItem[] | undefined;
    setSearchData: (data: SearchItem[]) => void;
}

export const SearchResultContext = createContext<SearchContextValue>({
    searchText: "",
    searchData: undefined,
    setSearchText: () => {},
    setSearchData: () => {},
});

export const SearchProvider = ({ children }: { children: React.ReactNode }) => {
    const [searchText, setSearchText] = useState("");
    const [searchData, setSearchData] = useState<SearchItem[]>();

    const value = { searchText, searchData, setSearchText, setSearchData };
    return (
        <SearchResultContext.Provider value={value}>
            {children}
        </SearchResultContext.Provider>
    );
};
