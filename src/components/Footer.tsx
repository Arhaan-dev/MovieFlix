const year = new Date().getFullYear()

const Footer = () => {
    return (
        <footer className="mt-12 border-t border-border/50 py-6 text-center text-xs text-muted-foreground">
            <p>
                This product uses the{" "}
                <a
                    href="https://www.themoviedb.org/"
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-2 hover:text-foreground"
                >
                    TMDB
                </a>{" "}
                API but is not endorsed or certified by TMDB.
            </p>
            <p className="mt-1.5">© {year} WatchFlix</p>
        </footer>
    )
}

export default Footer
