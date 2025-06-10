"use client"

import Link from 'next/link'
import React,{useRef} from 'react'

const testimonies=[
  {id:1,author:"Jane Doe",comment:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae eveniet quia ex impedit architecto facere alias nobis minima illum reiciendis."},
  {id:2,author:"James Brown",comment:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae eveniet quia ex impedit architecto facere alias nobis minima illum reiciendis."},
  {id:3,author:"The Geek",comment:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae eveniet quia ex impedit architecto facere alias nobis minima illum reiciendis."},
  {id:4,author:"Codablack",comment:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae eveniet quia ex impedit architecto facere alias nobis minima illum reiciendis."},
]

interface TDprops{
    author:string,
    comment:string
}

function Testimony({author,comment}:TDprops){
    return (
        <div className="testimony border border-gray-200 flex mb-4 mr-3 p-2 rounded-md">
        <div className="p-3">
          <div className="flex w-full items-center">
          <div>
            <div className="h-10 w-10 bg-gray-300 rounded-full mr-2"></div>
          </div>
          <div className="w-full">
          <div className="md:flex w-full items-center justify-between">
             <p className="text-sm font-semibold">{author}</p>
             <p className="text-sm italic text-gray-500">12 may</p>
            </div>
            <p>
                <span className="inline-block"><i className="bi bi-star-fill text-yellow-400"></i></span>
                <span className="inline-block"><i className="bi bi-star-fill text-yellow-400"></i></span>
                <span className="inline-block"><i className="bi bi-star-fill text-yellow-400"></i></span>
                <span className="inline-block"><i className="bi bi-star-fill text-yellow-400"></i></span>
                <span className="inline-block"><i className="bi bi-star-fill text-yellow-400"></i></span>
            </p>
          </div>
          </div>
          <p className="text-gray-600 text-base my-4">{comment}</p>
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
        <div className="main-container relative my-6">
         <div className="flex justify-between items-center">
            <p className="text-2xl">What our users are saying</p>
            <Link href={"/"}>
            <button>
                <i className="bi bi-arrow-right"></i>
            </button>
            </Link>
         </div>
           <div className="md:flex design-collection-container flex-nowrap overflow-x-hidden" ref={designRef}>
             {testimonies.map((design)=>(
             <Testimony
             key={design.id}
             {...design}
             />
             )
             )}
           </div>
        </div>
    )
}