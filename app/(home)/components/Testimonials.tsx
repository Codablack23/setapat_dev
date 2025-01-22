"use client"
import Link from 'next/link'
import React,{useRef} from 'react'
import { Image} from 'antd'
import ArrowRightIcon from '@/app/icons/arrow-right'
import reviews from "@/lib/data/reviews.json"
import StarIcon from '@/app/icons/star'
import StarIconOutlined from '@/app/icons/star-outline'
interface TDprops{
    author:string,
    comment:string,
    rating:number,
    image:string,
    id: number;
    date: string;
}
function RatingStars({rating}:{rating:number}){
  return (
    <p className="flex items-center gap-1 sm:gap-3 sm:mt-0 md:gap-1">
      {new Array(rating).fill("").map((item,i)=>(
        <span className="inline-flex items-center justify-center h-6 w-6" key={`star-${item}-filled-${i}`}>
          <StarIcon height={19} width={20} fillColor="#ffcc00"/>
        </span>
      ))}
      {new Array(5-rating).fill("").map((item,i)=>(
        <span className="inline-flex items-center justify-center h-6 w-6" key={`star-${item}-outlined-${i}`}>
          <StarIconOutlined height={19} width={20} key={`star-filled-${i}`}/>
        </span>
      ))}
    </p>
  )
}
function Testimony({author,comment,date,image,rating}:TDprops){
    return (
        <div className="w-full md:min-w-[400px] min-h-[102px] sm:border sm:border-[#A8A8A8] sm:min-h-[152px] mr-3 p-2 rounded-md">
          <div className="flex items-center w-full gap-2">
            <div className="">
                <div className="w-[80px] h-[80%] md:w-[100px] md:h-[100px]">
                      <Image
                      width={"100%"}
                      height={"100%"}
                      className="object-cover rounded-md"
                      src={image}
                      alt={image}
                      preview={false}
                      />
                </div>
            </div>
            <div className="flex-[3]">
              <div className="flex items-center w-full justify-between">
                  <div className="flex items-center gap-2">
                    <div>
                      <p className="md:text-lg text-xs sm:mb-0">{author}</p>
                    </div>
                  </div>
                <div className="flex text-[9px] font-light sm:font-normal leading-3 sm:text-xs">{date}</div>
              </div>
              <RatingStars rating={rating}/>
              <p className="text-[#333333] text-[10px] leading-3 md:text-sm mt-0 md:my-0">{comment.slice(0,70)}...</p>
            </div>
          </div>
      </div>
    )
}


export default function Testimonial(){
    const designRef = useRef<HTMLDivElement>(null)
    function scroll(x:number){
       return ()=>designRef.current?.scrollBy(x,0)
    }
    return (
        <div className="main-container relative md:my-6">
         <div className="flex justify-between items-center">
            <p className="text-base leading-4 sm:leading-normal md:text-2xl sm:font-bold mt-4 md:mt-0 mb-4 text-[#333333]">What our Customers are saying</p>
            <button onClick={scroll(500)} className="hidden sm:inline-block">
                <ArrowRightIcon/>
            </button>
         </div>
           <div className="md:flex design-collection-container max-h-[320px] pt-2 flex-nowrap overflow-hidden" ref={designRef}>
             {reviews.map((review)=>(
             <Testimony
             key={review.id}
             {...review}
             />
             )
             )}
           </div>
        </div>
    )
}