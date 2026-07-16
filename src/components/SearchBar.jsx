import { useState } from "react"
import { useDispatch } from "react-redux"
import { setQuery } from "../redux/features/searchSlice"
import { Search } from "lucide-react"


const SearchBar = () => {
    const [text, setText] = useState("")
    const dispatch=useDispatch()
    const handleSubmit=(e)=>{
        e.preventDefault()
        dispatch(setQuery(text))
        setText("")
    }
  return (
    <div>
        <form onSubmit={(e)=>{
                handleSubmit(e)
            }} className="flex p-4 sm:p-10  gap-3 sm:gap-10">
            <input className="w-full border-2 px-3 sm:px-4 py-2 text-md sm:text-xl rounded outline-none" value={text} onChange={(e)=>setText(e.target.value)} type="text" placeholder="Search Anything..." />
            <button  className="px-3 sm:px-4 py-2 bg-linear-to-b from-(--c2) to-gray-800  text-(--c4) text-xl rounded outline-none cursor-pointer active:scale-95">
                   <span className="md:hidden"><Search size={18}/></span>
        <span className="hidden md:block">Search</span>
            </button>
        </form>
    </div>
  )
}

export default SearchBar