import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchImg, fetchVideo } from "../api/mediaApi";
import { setError, setLoading, setResults } from "../redux/features/searchSlice";
import ResultCard from "./ResultCard";
import Loader from "./Loader";

const ResultGrid = () => {
  const { query, activeTab, loading, error, results } = useSelector(
    (store) => store.search,
  );
  const dispatch = useDispatch();

  useEffect(() => {
    const getData = async () => {
      try {
        if(!query) return;
       dispatch(setLoading())
  
        let data=[];
        if (activeTab === "photos") {
          let response = await fetchImg(query);
         
          data = response.map(function (item) {
            return {
              id: item.id,
              type: "photos",
              title: item.alt_description,
              thumbnail: item.urls.thumb,
              src: item.urls.full,
              url:item.links.html
            };
          });
          dispatch(setResults(data));
        }
        if (activeTab === "videos") {
          let response = await fetchVideo(query);
            console.log(response)
          data = response.map(function (item) {
            return {
              id: item.id,
              type: "videos",
              title: item.user.name || "video",
              thumbnail: item.image,
              src: item.video_files[0].link,
              url:item.url
            };
          });
          dispatch(setResults(data));
        }
      } catch (err) {
    dispatch(setError(err)) 
      }
    };
    getData();
  }, [query, activeTab]);

 if(loading){
  return <div className="flex justify-center ">
       <Loader/>
  </div> 
 }
 if(error){
  return <div className="flex justify-center ">
       <h1 className="text-2xl text-red-800 font-semibold">Error in Fetching Data</h1>
  </div> 
 }
  return (
    <div className="flex px-3 gap-5 md:gap-8 lg:gap-10 flex-wrap justify-center pb-5 md:pb-10">
 
      {
        results.map(function (item,i) {
          return  <ResultCard key={i} item={item}/>
      
        })}
     
    </div>
  );
};

export default ResultGrid;
