import { useParams } from "react-router"
import { useState } from "react"

export default function Player() {
    const { playerId, type } = useParams()
    const [selectedSource, setSelectedSource] = useState(0);

    const sources = [
        {
            name: "VidSrc",
            url: `https://vidsrc.mov/embed/${type}/${playerId}`
        },
        {
            name: "VidCore",
            url: `https://vidcore.org/embed/${type}/${playerId}`
        },
        {
            name: "BingeApi",
            url: `https://bingeapi.st/embed/${type}/${playerId}`
        }
    ];

    return (
        <div className="h-[95%] w-full bg-black">

            <iframe className="w-full h-screen"
                src={sources[selectedSource].url}
                allow="autoplay; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
            />

            <div className="h-[5%] flex justify-center items-center gap-3">
                {sources.map((source, index) => (
                    <button
                        key={source.name}
                        onClick={() => setSelectedSource(index)}
                        className={`px-2 py-1 rounded-lg justify-center items-center cursor-pointer ${selectedSource === index
                            ? "bg-white text-black"
                            : "bg-gray-800 text-white"
                            }`} >
                        {source.name}
                    </button>
                ))}
            </div>

        </div>
    );
}
