"use client"

import { useState } from "react"
import { Image } from "antd";
// import LikeIcon from "@/app/icons/like";
import StarIcon from "@/app/icons/star";
import ShareIcon from "@/app/icons/share";
import FavouriteModal from "./FavouriteModal";
import Loading from "./Loading";
import Empty from "./Empty";
import { LikeButton } from "./LikeButton";
import { Favourite, UserFavourite } from "@/lib/interfaces";
import useFavourites from "@/hooks/useFavourite";
import useSampleReaction from "@/hooks/useReaction";
import { useRouter } from "next/navigation";


interface FavouriteProps {
  showFavourite: () => void,
  favourite: UserFavourite,
  handleRemoveFavourite: () => void
}


function Favorite({ favourite, showFavourite, handleRemoveFavourite }: FavouriteProps) {
  const [liked, setLiked] = useState(favourite.design_samples.isLiked)
  const [likes, setLikes] = useState(favourite.design_samples.likes)
  const { reactToDesign } = useSampleReaction(favourite.design_sample_id)


  const toggleLikes = () => {
    if (liked) {
      setLiked(false)
      setLikes(prev => prev - 1)
    } else {
      setLiked(true)
      setLikes(prev => prev + 1)
    }
  }

  const handleReaction = async () => {
    toggleLikes()
    await reactToDesign({
      onError: () => {
        toggleLikes()
      }
    })
  }
  return (
    <>
      <div className="min-h-[228px] p-[2px] gap-4 card rounded-b-md">
        <div onClick={showFavourite} className="h-[150px] cursor-pointer sm:h-[250px] rounded-md">
          <Image
            src={favourite.design_samples.assetURL}
            width={"100%"}
            height={"100%"}
            className="object-cover sm:object-cover z-10"
            preview={false}
            alt={`${favourite.design_samples.designType} - ${favourite.design_samples.designPackage}`}
          />
        </div>
        <div className="px-[7px] py-[2px]">
          <p className="text-xs sm:text-lg sm:font-bold capitalize">{favourite.design_samples.designType}</p>
          <p className="text-xs sm:text-lg sm:font-bold capitalize">({favourite.design_samples.designPackage})</p>
          <div className="flex gap-3 items-center my-2">
            <div className="flex gap-2 items-center">
              <LikeButton handleClick={handleReaction} liked={liked} />
              <p className="text-sm sm:text-base mt-1">{likes}</p>
            </div>
            <button onClick={handleRemoveFavourite} className="ml-auto sm:ml-0">
              {/* <i className="bi text-xl text-yellow-500 bi-star-fill"></i> */}
              <span className="sm:hidden">
                <StarIcon height={20} width={20} fillColor="#ffcc00" />
              </span>
              <span className="hidden sm:inline-block">
                <StarIcon height={24} width={24} fillColor="#ffcc00" />
              </span>
            </button>
            <button className="">
              <span className="sm:hidden">
                <ShareIcon height={20} width={20} />
              </span>
              <span className="hidden sm:inline-block">
                <ShareIcon height={24} width={24} />
              </span>
            </button>
          </div>
        </div>
      </div>
    </>
  )
}



export default function Favorites() {
  const [curentIndex, setCurentIndex] = useState(0)
  const [open, setOpen] = useState(false)
  const { favourites, loading, removeFromFavourites } = useFavourites()

const router = useRouter()

  const openModal = (index: number) => {
    setCurentIndex(index)
    setOpen(true)
  }

  if (loading) {
    return <Loading />
  }
  if (favourites && favourites.length === 0) {
    return (
      <div className="p-4">
        <Empty />
      </div>
    )
  }
  return (
    <>
      {open ?
        <FavouriteModal
          currentIndex={curentIndex}
          favourites={favourites}
          closeModal={() => setOpen(false)} />
        : null}
      <section className="">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 gap-y-5">
          {
            favourites
              .filter(fav => fav.design_samples.designType.toLowerCase())
              .map((fav) => (
                <Favorite
                  key={fav.id}
                  showFavourite={() => {
                    router.push(`/profile/favorite/${fav.id}`)
                  } }
                  favourite={fav}
                  handleRemoveFavourite={async () => {
                    await removeFromFavourites(fav.id)
                  }}
                />
              )
              )}
        </div>
      </section>
    </>
  )
}