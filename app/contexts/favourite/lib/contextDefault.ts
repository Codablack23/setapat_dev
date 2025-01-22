import { FavouriteContextData } from "@/lib/interfaces";


export const contextDefaults:FavouriteContextData = {
    searchQuery: "",
    setSearchQuery:(query)=>{
        console.log(query);
    },
    loading: true,
    favourites:[],
    addFavourite:async(id,resolve,reject)=>{
        console.log(id);
    },
    removeFavourite:async(id,resolve,reject)=>{
        console.log(id);
    },
}