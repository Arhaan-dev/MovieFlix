import { useEffect } from "react"
import { useLocation } from "react-router"
import Navbar from "./components/Navbar"
import AllRoutes from "./routes/AllRoutes"
import BottomNav from "./components/BottomNav"
import Footer from "./components/Footer"

function App() {
  const location = useLocation()
  const isPlayerPage = location.pathname.startsWith("/player")

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <div className="flex min-h-dvh flex-col">
      {!isPlayerPage && <Navbar />}

      <main
        className={
          isPlayerPage
            ? "flex-1"
            : "mx-auto flex w-full max-w-[1600px] flex-1 flex-col px-3 pb-24 pt-3 md:px-8 md:pb-10 md:pt-5"
        }
      >
        <div className="flex-1">
          <AllRoutes />
        </div>
        {!isPlayerPage && <Footer />}
      </main>

      {!isPlayerPage && <BottomNav />}
    </div>
  )
}

export default App
