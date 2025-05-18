"use client"

import React,{useRef} from 'react'

const designs=[
  {id:1,title:"Seasons greeting design for 2022/2023",likes:200},
  {id:2,title:"End of year appreciation design",likes:120},
  {id:3,title:"Financial service design",likes:60},
  {id:4,title:"Logo design for ngoma",likes:75},
]

interface TDprops{
    title:string,
    likes:number
}

function Design({title,likes}:TDprops){
    return (
        <div className="top-design card mr-3 p-2 rounded-md">
        <div className="img-container bg-gray-400 rounded-md"></div>
        <div className="p-3">
          <p className="text-base font-bold">{title}</p>
          <div className="flex items-center my-2">
            <div className="mr-5 flex items-center">
                <p><i className="bi bi-hand-thumbs-up-fill"></i></p>
                <p className="text-sm ml-1">{likes}</p>
            </div>  
            <button className="mr-5">
                <i className="bi bi-star-fill"></i>
            </button>
             <button>
                <i className="bi bi-share-fill"></i>
            </button>
          </div>
        </div>
      </div>
    )
}


export default function TopDesigns(){
    const designRef = useRef<HTMLDivElement>(null)
    function scroll(x:number){
       return ()=>designRef.current?.scrollBy(x,0)
    }
    return (
        <div className="main-container relative my-6">
          <h3 className="text-2xl font-semibold">Top Designs</h3>
           <div className="flex design-collection-container flex-nowrap overflow-x-scroll md:overflow-x-hidden" ref={designRef}>
            <button onClick={scroll(-450)} className="hidden md:block rounded-full h-10 w-10 left-2 bg-yellow-400 absolute top-1/2 text-black">
                <i className="bi bi-arrow-left"></i>
            </button> 
            <button onClick={scroll(450)} className="hidden md:block rounded-full h-10 w-10 bg-yellow-400 absolute top-1/2 right-0 text-black">
                <i className="bi bi-arrow-right"></i>
            </button>
             {designs.map((design)=>(
             <Design
             key={design.id}
             {...design}
             />
             )
             )}
           </div>
        </div>
    )
}