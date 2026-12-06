import Navbar from "./components/Navbar"
import AllRoutes from "./routes/AllRoutes";
import { useLocation } from "react-router";

function App() {
  const location = useLocation()
  const isPlayerPage = location.pathname.startsWith("/player")

  return (
    <>
      {!isPlayerPage && <Navbar />}
      <AllRoutes />
    </>
  );
}

export default App;
