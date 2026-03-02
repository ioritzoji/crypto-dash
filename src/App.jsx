import { Routes, Route, BrowserRouter } from "react-router-dom"
import Home from "./pages/Home/Home"
import About from "./pages/About/About"
import NotFound from "./pages/NotFound"
import CoinInfo from "./pages/Home/components/CoinInfo"

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/coin/:id" element={<CoinInfo />} />
          <Route path="*" element={<NotFound />} />
        </Routes> 
      </BrowserRouter>
    </>
  )
}

export default App
