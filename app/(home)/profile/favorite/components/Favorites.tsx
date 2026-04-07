/** @format */

"use client";

import { useState } from "react";
import { Image } from "antd";
// import LikeIcon from "@/app/icons/like";
import StarIcon from "@/app/icons/star";
import ShareIcon from "@/app/icons/share";
import Loading from "./Loading";
import Empty from "./Empty";
import { LikeButton } from "./LikeButton";
import { Favourite, UserFavourite } from "@/lib/interfaces";
import useFavourites from "@/hooks/useFavourite";
import useSampleReaction from "@/hooks/useReaction";
import { useRouter } from "next/navigation";
import { SampleData } from "@/services/Designs";

interface FavouriteProps {
  showFavourite: () => void;
  favourite: SampleData;
  handleRemoveFavourite: () => void;
}

function Favorite({
  favourite,
  showFavourite,
  handleRemoveFavourite,
}: FavouriteProps) {
  const [liked, setLiked] = useState(favourite.is_liked);
  const [likes, setLikes] = useState(favourite.likes);
  const { reactToDesign } = useSampleReaction(favourite.id);

  const toggleLikes = () => {
    if (liked) {
      setLiked(false);
      setLikes((prev) => prev - 1);
    } else {
      setLiked(true);
      setLikes((prev) => prev + 1);
    }
  };

  const handleReaction = async () => {
    toggleLikes();
    await reactToDesign({
      onError: () => {
        toggleLikes();
      },
    });
  };
  return (
    <>
      <div className="min-h-[228px] p-[2px] gap-4 card rounded-b-md">
        <div
          onClick={showFavourite}
          className="h-[150px] cursor-pointer sm:h-[250px] rounded-md"
        >
          <Image
            src={favourite.url}
            width={"100%"}
            height={"100%"}
            className="object-contain z-10"
            preview={false}
            alt={`${favourite.design_type} - ${favourite.package}`}
          />
        </div>
        <div className="py-[2px]">
          <div className="px-[8px] lg:px-[16px]">
            <p className="text-xs sm:text-lg sm:font-bold capitalize">
              {favourite.design_type}
            </p>
            <p className="text-xs sm:text-lg sm:font-bold capitalize">
              ({favourite.package.toLowerCase()})
            </p>
          </div>

          <div className="flex gap-9 items-center pt-[10px]">
            <div className="flex items-center">
              <LikeButton handleClick={handleReaction} liked={liked} />
              <p className="text-sm sm:text-base mt-1 lg:mt-2">{likes}</p>
            </div>

            <div className="flex w-full gap-3 lg:gap-5 pr-2 items-center justify-between lg:justify-normal">
              <button
                onClick={handleRemoveFavourite}
                className="ml-auto sm:ml-0 flex items-center justify-center"
              >
                {/* <i className="bi text-xl text-yellow-500 bi-star-fill"></i> */}
                <span className="sm:hidden">
                  <StarIcon height={20} width={20} fillColor="#ffcc00" />
                </span>
                <span className="hidden sm:inline-block">
                  <StarIcon height={24} width={24} fillColor="#ffcc00" />
                </span>
              </button>
              <button className="flex items-center justify-center">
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
      </div>
    </>
  );
}

export default function Favorites() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const { favourites, loading, removeFromFavourites } = useFavourites();

  const router = useRouter();

  const openModal = (index: number) => {
    setCurrentIndex(index);
    setOpen(true);
  };

  if (loading) {
    return <Loading />;
  }
  if (favourites && favourites.length === 0) {
    return (
      <div className="p-4">
        <Empty />
      </div>
    );
  }
  return (
    <>
      <section className="">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 gap-y-5">
          {favourites
            .filter((fav) => fav.design_type.toLowerCase())
            .map((fav) => (
              <Favorite
                key={fav.id}
                showFavourite={() => {
                  router.push(`/profile/favorite/${fav.id}`);
                }}
                favourite={fav}
                handleRemoveFavourite={async () => {
                  await removeFromFavourites(fav.id);
                }}
              />
            ))}
        </div>
      </section>
    </>
  );
}
