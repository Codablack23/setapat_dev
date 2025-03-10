import { useCallback, useState } from "react";
import {useEffect} from 'react';
import FavouriteService from "@/services/Favourite";
import { AddFavourite, RemoveFavourite, UserFavourite } from "@/lib/interfaces";




export default function useValues(){
    const [searchQuery,setSearchQuery] = useState<string>("");
    const [loading,setLoading] = useState(true);
    const [favourites,setFavourites] = useState<UserFavourite[]>([]);

    const getFavourites = useCallback(async () => {
        setLoading(true);
        const res = await FavouriteService.getFavourites()
        setLoading(false);
        if(res.status === "success"){
            if(res.data){
                console.log(res.data.favourites)
                setFavourites(res.data.favourites);
            }
        }
    },[])

    const removeFavourite:RemoveFavourite = async(id,resolve,reject)=>{
        setFavourites(prev=>prev.filter(fav=>fav.design_sample_id !== id))
        const res = await FavouriteService.removeFavourite(id)
        if(res.status !== "success"){
            reject(res.error_message)
            return;
        }
        resolve("Favourite removed successfully")
    }

    const addFavourite:AddFavourite = async(design,resolve,reject)=>{
        const existingFavourite = favourites.filter(fav=>fav.design_sample_id === design.id.toString())
        if(existingFavourite.length > 0){
            return;
        }
        const newFavourite:UserFavourite = {
            design_sample_id: design.id.toString(),
            design_samples: design
        }
        setFavourites(prev=>[
            ...prev,
           newFavourite,
        ])
        const res = await FavouriteService.addFavourite(design.id.toString())
        if(res.status !== "success"){
            reject(res.error_message)
            return;
        }
        getFavourites()
        resolve("Favourite added successfully")
    }

    useEffect(()=>{
        getFavourites()
    },[getFavourites])




    return{
        searchQuery,
        setSearchQuery,
        loading,
        favourites,
        removeFavourite,
        addFavourite
    }
}