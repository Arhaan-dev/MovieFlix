import { useNavigate, useParams } from "react-router"
import { useState } from "react"
import { ArrowLeft } from "lucide-react"
import { cn } from "@/lib/utils"

export default function Player() {
    const { playerId, type } = useParams()
    const navigate = useNavigate()
    const [selectedSource, setSelectedSource] = useState(0)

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
    ]

    const goBack = () => {
        if (window.history.length > 1) {
            navigate(-1)
        } else {
            navigate("/")
        }
    }

    return (
        <div className="flex h-dvh w-full flex-col bg-black text-white">
            <div className="flex shrink-0 items-center gap-2 px-3 py-2 pt-[max(0.5rem,env(safe-area-inset-top))]">
                <button
                    type="button"
                    onClick={goBack}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-sm font-medium text-white backdrop-blur-md transition hover:bg-white/20"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back
                </button>
                <span className="ml-1 text-xs capitalize text-white/50">
                    {type === "tv" ? "TV show" : "Movie"}
                </span>
            </div>

            <iframe
                className="min-h-0 w-full flex-1 border-0"
                src={sources[selectedSource].url}
                title="Video player"
                allow="autoplay; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
            />

            <div className="flex shrink-0 flex-wrap items-center justify-center gap-2 px-3 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
                {sources.map((source, index) => (
                    <button
                        key={source.name}
                        type="button"
                        onClick={() => setSelectedSource(index)}
                        className={cn(
                            "rounded-full border px-4 py-1.5 text-sm font-medium backdrop-blur-md transition",
                            selectedSource === index
                                ? "border-white bg-white text-black"
                                : "border-white/15 bg-white/10 text-white hover:bg-white/20"
                        )}
                    >
                        {source.name}
                    </button>
                ))}
            </div>
        </div>
    )
}
