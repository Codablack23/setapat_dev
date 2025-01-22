import FavouriteContext from "@/app/contexts/favourite/FavouriteContext"
import ShareIcon from "@/app/icons/share"
import useReaction from "@/lib/hooks"
import { message,Image } from "antd"
import { useContext } from "react"
import { LikeButton } from "../profile/favorite/components/LikeButton"
import { Favourite } from "@/lib/interfaces"
import StarIcon from "@/app/icons/star"


export default function DesignSample(props:Favourite){
  const {liked,likes,handleReaction} = useReaction({
    likes:props.likes,
    likedUsers:props.likedUsers,
    sampleId:props.sampleId,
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
      <div onClick={props.showFavourite} className="h-[150px] w-[150px] cursor-pointer mx-auto sm:w-[250px] sm:h-[250px] rounded-md">
        <Image
        src={props.assetURL}
        width={"100%"}
        height={"100%"}
        className="object-contain z-10"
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