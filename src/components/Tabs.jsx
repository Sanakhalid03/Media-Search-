import { useDispatch, useSelector } from "react-redux"
import { setActiveTabs } from "../redux/features/searchSlice"


const Tabs = () => {
    const tabs=['photos','videos']
    const dispatch=useDispatch()
    const activeTab=useSelector(state=>state.search.activeTab)
  return (
    <div className="flex flex-col sm:flex-row justify-center gap-5 px-10 pb-10">
        {
            tabs.map((elem,idx)=>{
                   return <button onClick={()=>{
                    dispatch(setActiveTabs(elem))
                   }} key={idx} className={`transition ease-in duration-150 capitalize px-5 py-2 rounded cursor-pointer active:scale-95
                    ${activeTab === elem ? "bg-linear-to-b from-(--c2) to-gray-800 " : "bg-gray-600"}`} >{elem}</button>
            })
        }

    </div>
  )
}

export default Tabs