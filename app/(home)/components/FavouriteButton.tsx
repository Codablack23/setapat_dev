import StarIcon from "@/app/icons/star"

interface FavouriteButtonProps{
    handleClick:()=>void,
    isFavourite:boolean
  }

export function FavouriteButton(props:FavouriteButtonProps){
    return (
      <button onClick={props.handleClick} className="">
        <span className="sm:hidden">
          <StarIcon height={18} width={18} fillColor={props.isFavourite?"#ffcc00":"#333333"}/>
        </span>
        <span className="hidden lg:inline-block">
          <StarIcon height={24} width={24} fillColor={props.isFavourite?"#ffcc00":"#333333"}/>
        </span>
      </button>
    )
  }