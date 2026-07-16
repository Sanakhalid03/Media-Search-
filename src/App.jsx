import { Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import CollectionPage from "./pages/CollectionPage"
import Navbar from "./components/Navbar"
import { Toaster } from "react-hot-toast"


const App = () => {
  return (
    <div className="min-h-screen w-full bg-gray-950 text-(--c4)">
      <Toaster/>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="collection" element={<CollectionPage/>}/>
      </Routes>
   
    </div>
  )
}

export default App