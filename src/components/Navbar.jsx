import { Images, Search } from "lucide-react"
import { Link } from "react-router-dom"


const Navbar = () => {
  return (
     <div className=" flex gap-5 flex-col md:flex-row md:justify-between items-center py-4 sm:py-6 px-5 sm:px-10 bg-(--c1)">
       <Link to="/" className="font-bold text-2xl ">Media Search</Link> 
       <div className="flex gap-3 sm:gap-5 items-center text-sm md:text-lg font-medium text-(--c4)">
        <Link className="bg-linear-to-b from-[rgb(45,95,155)] to-[rgb(20,55,95)] shadow-md   px-3 sm:px-4 py-2 rounded" to="/">
        <span className="md:hidden"><Search size={18}/></span>
        <span className="hidden md:block">Search</span>
        </Link>
        <Link className="bg-linear-to-b from-[rgb(45,95,155)] to-[rgb(20,55,95)] shadow-md   px-3 py-2 rounded" to="/collection">
         <span className="md:hidden"><Images size={18}/></span>
        <span className="hidden md:block">Collection</span>
        </Link>
       </div>
      </div>
  )
}

export default Navbar 