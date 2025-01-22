import { useCallback, useContext, useState } from "react";
import {useEffect} from 'react';
import FavouriteService from "@/services/Favourite";
import { DesignSamplesContext } from "../../DesignSamplesContext";
import { AddFavourite, Favourite, RemoveFavourite } from "@/lib/interfaces";

export default function useValues(){
    const {} = useContext(DesignSamplesContext)
    const [searchQuery,setSearchQuery] = useState<string>("");
    const [loading,setLoading] = useState(true);
    const [favourites,setFavourites] = useState<Favourite[]>([]);

    const getFavourites = useCallback(async () => {
        setLoading(true);
        const res = await FavouriteService.getFavourites()
        setLoading(false);
        if(res.status === "success"){
            if(res.data)
            setFavourites(res.data.favourites);
        }
    },[])

    const removeFavourite:RemoveFavourite = async(id,resolve,reject)=>{
        setFavourites(prev=>prev.filter(fav=>fav.sampleId !== id))
        const res = await FavouriteService.removeFavourite(id)
        if(res.status !== "success"){
            reject(res.error_message)
            return;
        }
        resolve("Favourite removed successfully")
    }

    const addFavourite:AddFavourite = async(design,resolve,reject)=>{
        const existingFavourite = favourites.filter(fav=>fav.sampleId === design.sampleId)
        if(existingFavourite.length > 0){
            return;
        }
        setFavourites(prev=>[
            ...prev,
            {...design}
        ])
        const res = await FavouriteService.addFavourite(design.sampleId)
        if(res.status !== "success"){
            reject(res.error_message)
            return;
        }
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