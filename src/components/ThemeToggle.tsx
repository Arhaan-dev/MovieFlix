import { useState } from "react"
import { Moon, Sun } from "lucide-react"
import { Button } from "./ui/button"

const ThemeToggle = () => {
    const [isDark, setIsDark] = useState(() =>
        document.documentElement.classList.contains("dark")
    )

    const toggleTheme = () => {
        const next = !isDark
        setIsDark(next)
        document.documentElement.classList.toggle("dark", next)
        localStorage.setItem("theme", next ? "dark" : "light")
    }

    return (
        <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="h-9 w-9 rounded-full border border-border/60 bg-card/40 backdrop-blur-md"
        >
            {isDark ? <Sun /> : <Moon />}
        </Button>
    )
}

export default ThemeToggle
