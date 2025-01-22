import ArrowLeftIcon from "@/app/icons/arrow-left";
import ArrowRightIcon from "@/app/icons/arrow-right";
import DownloadIcon from "@/app/icons/download";
import ShareIcon from "@/app/icons/share";
import StarIcon from "@/app/icons/star";
import useReaction from "@/lib/hooks";
import { Image } from "antd";
import { useState } from "react";
import { LikeButton } from "./LikeButton";
import { Favourite } from "@/lib/interfaces";
import { BackHeader2 } from "@/app/(home)/components/shared/BackHeader";

interface Props {
    favourites:Favourite[],
    closeModal:()=>void,
    currentIndex:number,
    title?:string,
}


function ModalFavourite(props:Favourite){
    const {liked,likes,handleReaction} = useReaction({
      likes:props.likes,
      likedUsers:props.likedUsers,
      sampleId:props.sampleId,
    })

    return (
      <>
      <div className="p-2 gap-4 card mr-3 rounded-b-md">
        <div className="h-[180px] sm:h-[390px] sm:w-[390px] mx-auto rounded-md">
          <Image
          src={props.assetURL}
          width={"100%"}
          height={"100%"}
          className="object-contain z-10"
          preview={false}
          alt={`${props.designType} - ${props.designPackage}`}
          />
        </div>
        <div className="p-3 text-center">
          <p className="text-sm sm:text-lg sm:font-bold text-center sm:text-center capitalize">{props.designType}</p>
          <p className="text-sm sm:text-lg sm:font-bold text-center sm:text-center capitalize">({props.designPackage})</p>
          <div className="flex gap-3 items-center justify-center my-2">
            <div className="flex gap-2 items-center">
                <LikeButton handleClick={handleReaction} liked={liked}/>
                <p className="text-base">{likes}</p>
            </div>
            <button className="">
                {/* <i className="bi text-xl text-yellow-500 bi-star-fill"></i> */}
                <span className="sm:hidden">
                  <StarIcon height={16} width={16} fillColor="#ffcc00"/>
                </span>
                <span className="hidden sm:inline-block">
                  <StarIcon height={21} width={21} fillColor="#ffcc00"/>
                </span>
            </button>
            <button className="ml-2">
                  <span className="sm:hidden">
                    <ShareIcon height={16} width={16}/>
                  </span>
                  <span className="hidden sm:inline-block">
                    <ShareIcon height={21} width={21}/>
                  </span>
            </button>
            <button className="ml-2 sm:mt-2">
                  <span className="sm:hidden">
                    <DownloadIcon height={16} width={16}/>
                  </span>
                  <span className="hidden sm:inline-block">
                    <DownloadIcon height={24} width={24}/>
                  </span>
            </button>
          </div>
        </div>
      </div>
      </>
    )
  }

export default function FavouriteModal(props:Props){
    const {favourites} = props
    const [index,setIndex] = useState(props.currentIndex)

    const next = ()=>{
        if(index < favourites.length - 1){
            setIndex(prev=>prev + 1)
            return;
        }
        props.closeModal()
    }
    const prev = ()=>{
        if(index > 0){
            setIndex(prev=>prev -1)
            return;
        }
        props.closeModal()
    }

    return (
        <div className="fixed top-0 pt-10 sm:pt-[60px] left-0 w-full h-full z-[100] bg-white">
        <div className="main-container p-4 font-medium">
          <BackHeader2 action={props.closeModal} title={props.title || "Favourite"}/>
          <section className="max-w-[420px] mx-auto relative">
              <button onClick={prev} className="bg-[#E3E3E3] z-20 h-10 w-10 rounded-full flex items-center justify-center absolute top-[40%] left-0 sm:-left-20">
                <ArrowLeftIcon
                 iconColor={index == 0?"#A8A8A8":"#333333" }
                />
              </button>
              <button onClick={next} className="bg-[#E3E3E3] z-20 h-10 w-10 rounded-full flex items-center justify-center absolute top-[40%] right-4 sm:-right-16">
                <ArrowRightIcon
                 iconColor={index == favourites.length - 1?"#A8A8A8":"#333333" }
                />
              </button>
              <ModalFavourite {...favourites[index]}/>
          </section>
        </div>
      </div>
    )
}