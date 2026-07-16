import { createSlice } from "@reduxjs/toolkit";
import toast from "react-hot-toast";

const collectionSlice = createSlice({
  name: "collection",
  initialState: {
    items: JSON.parse(localStorage.getItem("items")) || [],
  },
  reducers: {
    addCollection: (state, action) => {
      let existData = state.items.find(function (item) {
        return item.id === action.payload.id;
      });
      if (!existData) {
        state.items.push(action.payload);
        localStorage.setItem("items", JSON.stringify(state.items));
        toast.success("Added to your collection")
      }
    },
    removeCollection: (state, action) => {
        state.items=state.items.filter(function(item){
              return item.id !== action.payload.id
        })
        localStorage.setItem("items",JSON.stringify(state.items))
        toast.success("Removed from your collection")
    },
    clearCollection:(state)=>{
        state.items=[]
        localStorage.removeItem("items")
        toast.success("Collection cleared")
    }
  },
});
export const {addCollection,removeCollection,clearCollection} =collectionSlice.actions
export default collectionSlice.reducer