"use client"
import { Image, message } from 'antd'
import React,{useContext, useRef, useState} from 'react'
import FavouriteContext from '@/app/contexts/favourite/FavouriteContext';
import ArrowLeftIcon from '@/app/icons/arrow-left';
import ArrowRightIcon from '@/app/icons/arrow-right';
import LikeIcon from '../../icons/like';
import useReaction from '@/lib/hooks';
import ShareIcon from '@/app/icons/share';
import { FavouriteButton } from './FavouriteButton';
import { Favourite, TDprops } from '@/lib/interfaces';
import SetapatModal from './shared/Modal';
import FavouriteModal from '../profile/favorite/components/FavouriteModal';

interface Props{
  dataList:Favourite[]
}


interface LikeButtonProps{
  handleClick:()=>void,
  liked:boolean
}


function LikeButton(props:LikeButtonProps){
  return (
    <button onClick={props.handleClick} className="">
      <span className="sm:hidden">
        <LikeIcon height={18} width={18} fillColor={props.liked?"#ffcc00":"#333333"}/>
      </span>
      <span className="hidden sm:inline-block">
        <LikeIcon height={24} width={24} fillColor={props.liked?"#ffcc00":"#333333"}/>
      </span>
    </button>
  )
}

export function Design(props:TDprops){
  const {design} = props
  const {liked,likes,handleReaction} = useReaction({
    likes:design.likes,
    likedUsers:design.likedUsers,
    sampleId:design.sampleId,
  })
  //  console.log(props.design)
    const [api,context] = message.useMessage()
    const {addFavourite,favourites,removeFavourite} = useContext(FavouriteContext)

    const favouritesIds = favourites.map(fav=>fav.sampleId)
    const isFavourite = favouritesIds.includes(design.sampleId)

    const onSuccess = (successMessage?:string)=>{}
    const onError = (error_message?:string)=>{}

    const handleAddFavourite = async()=>{
        await addFavourite(design,onSuccess,onError)
    }
    const handleRemoveFavourite = async()=>{
        await removeFavourite(design.sampleId,onSuccess,onError)
    }
    return (
        <>
        {context}
        <div className="min-w-[150px] mx-1 card sm:min-w-[250px] rounded-b-md">
        <div  className="p-[4px] sm:w-[146px]  h-[146px] sm:hidden">
          <Image
          width={"100%"}
          onClick={props.openModal}
          height={"146px"}
          className="object-contain cursor-pointer"
          src={props.design.assetURL}
          alt={props.design.designType}
          preview={false}
          />
        </div>
        <div className="p-[4px] h-[250px] hidden sm:block">
          <Image
          onClick={props.openModal}
          width={"100%"}
          height={"250px"}
          className="cursor-pointer object-contain flex-1"
          src={props.design.assetURL}
          alt={props.design.designType}
          preview={false}
          />
        </div>
        <div className="p-2 mt-1 sm:mt-4">
          <p className="text-xs  sm:text-base sm:font-semibold">{props.design.designType}</p>
          <p className="text-xs  sm:text-base sm:font-semibold capitalize">({props.design.designPackage})</p>
          <div className="flex items-center gap-4 my-1 sm:my-4">
             <div className="flex items-center gap-1">
                <LikeButton handleClick={handleReaction} liked={liked}/>
                <p className="text-sm ml-1">{likes}</p>
            </div>
            <div className="flex items-center ml-auto sm:ml-0 gap-4">
                {
                  isFavourite
                  ?<FavouriteButton handleClick={handleRemoveFavourite} isFavourite={isFavourite}/>
                  :<FavouriteButton handleClick={handleAddFavourite} isFavourite={isFavourite}/>
                }
                <button>
                  <span className="sm:hidden"><ShareIcon width={20} height={20}/></span>
                  <span className="hidden sm:block"><ShareIcon/></span>
              </button>
            </div>
          </div>
        </div>
      </div>
        </>
    )
}


export default function TopDesigns(props:Props){
    const [open,setOpen] = useState(false)
    const [index,setIndex] = useState(0)

    const designRef = useRef<HTMLDivElement>(null)
    function scroll(x:number){
      return ()=>{
        console.log(designRef.current?.scrollWidth)
        designRef.current?.scrollBy(x,0)
      }
    }

    function openModal(designIndex:number){
      return ()=>{
        setIndex(designIndex)
        setOpen(true)
      }
    }

    function closeModal(){
      setIndex(0)
      setOpen(false)
    }

    return (
      <>
        {open && <FavouriteModal title="top Designs" currentIndex={index} closeModal={closeModal} favourites={props.dataList}/>}
        <div className="main-container relative mt-[37px] mb-2 pr-2">
          <header className="flex items-center justify-between">
            <h3 className="text-normal text-base leading-3 sm:leading-normal md:text-2xl md:font-bold mb-0">Top Designs</h3>
            <button className="p-4 sm:hidden" onClick={scroll(200)}>
              <ArrowRightIcon iconColor="#A8A8A8"/>
            </button>
          </header>
          <div className="flex design-collection-container gap-[5px] flex-nowrap overflow-x-scroll md:overflow-x-hidden" ref={designRef}>
            <button onClick={scroll(-450)} className="hidden z-[20] md:flex items-center justify-center rounded-full h-10 w-10 -left-4 bg-yellow-400 absolute top-1/2 text-black">
                <ArrowLeftIcon/>
            </button>
            <button onClick={scroll(2559 - 1096)} className="hidden md:flex items-center justify-center rounded-full z-[20] h-10 w-10 bg-yellow-400 absolute top-1/2 -right-4 text-black">
                <ArrowRightIcon/>
            </button>
            {props.dataList.map((design,designIndex)=>(
              <Design
                key={design.sampleId}
                design={design}
                openModal={openModal(designIndex)}
              />))}
           </div>
      </div>
    </>
    )
}