"use client"

import FavouriteContext from "@/app/contexts/favourite/FavouriteContext"
import { useContext, useState } from "react"
import { Image, message,} from "antd";
// import LikeIcon from "@/app/icons/like";
import StarIcon from "@/app/icons/star";
import ShareIcon from "@/app/icons/share";
import FavouriteModal from "./FavouriteModal";
import Loading from "./Loading";
import Empty from "./Empty";
import useReaction from "@/lib/hooks";
import { LikeButton } from "./LikeButton";
import { Favourite } from "@/lib/interfaces";


interface FavouriteProps extends Favourite{
  showFavourite:() => void
}


function Favorite(props:FavouriteProps){
    const {liked,likes,handleReaction} = useReaction({
      likes:props.design_likes.length,
      likedUsers:props.design_likes,
      sampleId:props.id.toString(),
    })
    const [api,context] = message.useMessage()
    const {removeFavourite} = useContext(FavouriteContext)

    const onSuccess = (successMessage?:string)=>api.success(successMessage)
    const onError = (error_message?:string)=>api.error(error_message)

    const handleRemoveFavourite = async()=>{
        await removeFavourite(props.sampleId,onSuccess,onError)
    }
    return (
      <>
      {context}
      <div className="min-h-[228px] p-[2px] gap-4 card rounded-b-md">
        <div onClick={props.showFavourite} className="h-[150px] cursor-pointer sm:h-[250px] rounded-md">
          <Image
          src={props.assetURL}
          width={"100%"}
          height={"100%"}
          className="object-cover sm:object-cover z-10"
          preview={false}
          alt={`${props.designType} - ${props.designPackage}`}
          />
        </div>
        <div className="px-[7px] py-[2px]">
          <p className="text-xs sm:text-lg sm:font-bold capitalize">{props.designType}</p>
          <p className="text-xs sm:text-lg sm:font-bold capitalize">({props.designPackage})</p>
          <div className="flex gap-3 items-center my-2">
            <div className="flex gap-2 items-center">
                <LikeButton handleClick={handleReaction} liked={liked}/>
                <p className="text-sm sm:text-base mt-1">{likes}</p>
            </div>
            <button onClick={handleRemoveFavourite} className="ml-auto sm:ml-0">
                {/* <i className="bi text-xl text-yellow-500 bi-star-fill"></i> */}
                <span className="sm:hidden">
                  <StarIcon height={20} width={20} fillColor="#ffcc00"/>
                </span>
                <span className="hidden sm:inline-block">
                  <StarIcon height={24} width={24} fillColor="#ffcc00"/>
                </span>
            </button>
            <button className="">
                  <span className="sm:hidden">
                    <ShareIcon height={20} width={20}/>
                  </span>
                  <span className="hidden sm:inline-block">
                    <ShareIcon height={24} width={24}/>
                  </span>
            </button>
          </div>
        </div>
      </div>
      </>
    )
}



export default function Favorites(){
  const [curentIndex,setCurentIndex] = useState(0)
  const [open,setOpen] = useState(false)
  const {favourites,searchQuery,loading} = useContext(FavouriteContext)

  const openModal = (index:number) => {
    setCurentIndex(index)
    setOpen(true)
  }

  if(loading){
    return <Loading/>
  }
  if(favourites.length === 0){
    return (
      <div className="p-4">
        <Empty/>
      </div>
    )
  }
  return(
    <>
      {open?
        <FavouriteModal
        currentIndex={curentIndex}
        favourites={favourites}
        closeModal={()=>setOpen(false)}/>
      :null}
      <section className="">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 gap-y-5">
            {
            favourites
            .filter(fav=>fav.design_samples.designType.toLowerCase().includes(searchQuery.trim().toLowerCase()))
            .map((fav,i)=>(
              <Favorite
                key={fav.id}
                showFavourite={()=>openModal(i)}
                {...fav.design_samples}
              />
              )
             ) }
          </div>
      </section>
    </>
  )
}