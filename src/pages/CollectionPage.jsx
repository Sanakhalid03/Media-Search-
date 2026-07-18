import { useDispatch, useSelector } from "react-redux"
import CollectionCard from "../components/CollectionCard"
import { Images } from "lucide-react"
import { clearCollection } from "../redux/features/collectionSlice"


const CollectionPage = () => {
  const collection=useSelector(state=>state.collection.items)
   const dispatch=useDispatch()
  return (
    <div className="mt-5 sm:mt-10 " >
     {
      collection.length>0 ? <div className="flex flex-col justify-center gap-4 sm:flex-row sm:justify-between px-10 pb-10 items-center">
        <h1 className="text-lg sm:text-2xl text-center font-medium   bg-(--c1) px-4 py-3 rounded flex flex-col sm:flex-row gap-2 items-center"><span>Your Collection </span><Images /></h1>
        <button onClick={()=>dispatch(clearCollection())}  className="capitalize px-5 text-sm sm:text-lg py-2 rounded cursor-pointer active:scale-95 bg-linear-to-b from-(--c2) to-gray-800 ">Clear Collection</button>
      </div> : <div className="flex justify-center"> <h1 className="text-lg sm:text-3xl  font-medium   bg-(--c1) px-6 py-3 rounded-lg text-center">Collection is Empty</h1></div> 
     }
    <div className="flex px-4 justify-center sm:justify-start sm:px-8 gap-5 md:gap-8 lg:gap-10 flex-wrap  pb-5 md:pb-10 md:px-15 ">
       {
      collection.map(function(item){
        return <CollectionCard item={item}/>
      })
     }

    </div>
    
    </div>
   
   
  )
}

export default CollectionPage