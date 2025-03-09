"use client";
import FavouriteContext from "@/app/contexts/favourite/FavouriteContext";
import SearchIcon from "@/app/icons/search";
import { useContext } from "react";

export default function FavoriteSearch(){
    const {searchQuery,setSearchQuery} = useContext(FavouriteContext)
    return (
    <form className="pl-[14px] pr-[4] mb-[7px] sm:mb-[14px] h-14 bg-[#F0F0F0] rounded-md max-w-[534px] flex items-center justify-between">
       <input onChange={(e)=>setSearchQuery(e.target.value)} value={searchQuery} type="text" className="text-base sm:text-lg bg-transparent outline-none" placeholder="Search for design types" />
       <button className="h-6 w-6 sm:h-12 sm:w-12 flex items-center justify-center">
        <SearchIcon
            className="md:hidden"
            width={"19px"}
            height={"19px"}
        />
        <SearchIcon
            className="hidden md:inline"
            width={"36px"}
            height={"36px"}
        />
       </button>
    </form>
    )
}