import axios from "axios"

const unsplash_key=import.meta.env.VITE_UNSPLASH_KEY
const pexels_key=import.meta.env.VITE_PEXELS_KEY
export async function fetchImg(query,page=1,per_page=20){
   
    const res=await axios.get("https://api.unsplash.com/search/photos",{
        params:{query,page,per_page,client_id:unsplash_key},
    
    })
   return res.data.results
}
export async function fetchVideo(query,page=1,per_page=20){
  
    const res=await axios.get("https://api.pexels.com/v1/videos/search",{
        params:{query,page,per_page},
        headers:{
            Authorization:pexels_key
        }
   
    })
   return res.data.videos

}