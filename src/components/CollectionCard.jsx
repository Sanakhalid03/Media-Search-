import {  BookmarkOff } from "lucide-react"
import { removeCollection } from "../redux/features/collectionSlice"
import { useDispatch } from "react-redux"


const CollectionCard = ({item}) => {
    const dispatch=useDispatch()
  return (
     <div className="w-60 h-55 sm:w-50 sm:h-45 md:w-75 md:h-65 rounded relative overflow-hidden justify-center">
        <a href={item.url} target="_blank" >
        {item.type === "photos" && <img src={item.src} className="w-full h-full object-cover"/> }
        {item.type === "videos" && <video autoPlay muted loop className="w-full h-full object-cover" src={item.src}></video> }
        </a>
        <div className="w-full title absolute bottom-0 text-white font-semibold p-3 capitalize flex justify-end">
          
            <button onClick={()=>dispatch(removeCollection(item))} className="bg-linear-to-b from-(--c2) to-gray-800 hover:scale-95  text-(--c4) active:scale-95  font-medium rounded cursor-pointer px-2 py-2">
               <span className="md:hidden">
                <BookmarkOff size={18}/>
                </span>
              <span className="hidden md:block">
                <BookmarkOff size={20}/>
                </span>
            </button>
            </div>
    </div>
  )
}

export default CollectionCard