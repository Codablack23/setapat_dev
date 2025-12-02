import { UserFavourite, RemoveFavourite, AddFavourite } from "@/lib/interfaces";
import { useState, useCallback, useEffect } from "react";
import FavouriteService from '@/services/Favourite';
import { SampleData } from "@/services/Designs";

type ErrCallback = (error?: string) => void;

export default function useFavourites(fav_id?: string,) {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [favourites, setFavourites] = useState<SampleData[]>([]);

    const getFavourites = useCallback(async () => {

        try {
            setLoading(true);
            const res = await FavouriteService.getFavourites();

            if (res.status === "failed") {
                setError(res.message ?? "An error occurred");
            } else if (res.data?.favourites) {
                setFavourites(res.data.favourites);
            }
        } catch (err) {
            setError("Unable to fetch favourites.");
        } finally {
            setLoading(false);
        }
    }, [])

    const removeFromFavourites = useCallback(async (id: string) => {
        const previous = favourites;
        setFavourites(prev => prev.filter(item => item.id !== id)); // optimistic

        const res = await FavouriteService.removeFavourite(id);

        if (res.status === "failed") {
            setError(res.message ?? "Failed to remove from favourites.");
            setFavourites(previous); // rollback
        }
    }, [favourites]);

    const favourite = fav_id ? favourites.map((fav,index)=>({...fav,index})).find(({id}) => id === fav_id):undefined

    useEffect(() => {
        getFavourites()
    }, [getFavourites])

    return {
        error,
        loading,
        favourites,
        refetch: getFavourites,
        removeFromFavourites,
        favourite,
    }
}
