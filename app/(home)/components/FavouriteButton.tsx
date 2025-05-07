import StarIcon from "@/app/icons/star"
import { ButtonHTMLAttributes } from "react"

interface FavouriteButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>{
    handleClick:()=>void,
    isFavourite:boolean
  }

export function FavouriteButton({handleClick,isFavourite,...rest}:FavouriteButtonProps){
    return (
      <button {...rest} onClick={handleClick}>
        <span className="sm:hidden">
          <StarIcon height={18} width={18} fillColor={isFavourite?"#ffcc00":"#333333"}/>
        </span>
        <span className="hidden lg:inline-block">
          <StarIcon height={24} width={24} fillColor={isFavourite?"#ffcc00":"#333333"}/>
        </span>
      </button>
    )
  }