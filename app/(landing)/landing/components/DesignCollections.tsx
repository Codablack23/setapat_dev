"use client"

import React,{useRef,LegacyRef} from 'react'

const collections=[
  {id:1,designPlan:"Flyer",designType:"Standard"},
  {id:2,designPlan:"Book Cover",designType:"Standard"},
  {id:3,designPlan:"Certificate",designType:"Standard"},
  {id:4,designPlan:"Premium",designType:"Music Album"},
  {id:5,designPlan:"Flyer",designType:"Basic"},
]

interface DCprops{
    designType:string,
    designPlan:string
}

function DesignCollection({designPlan,designType}:DCprops){
    return (
        <div className="design-collection my-3 card mr-3 p-2 rounded-md">
        <div className="img-container bg-gray-400 rounded-md"></div>
        <div className="p-3">
          <p className="text-lg font-semibold">{designType}</p>
          <p className="text-base">({designPlan})</p>
        </div>
      </div>
    )
}


export default function DesignCollections(){
    const collectionRef = useRef<HTMLDivElement>(null)
    function scroll(x:number){
       return ()=>collectionRef.current?.scrollBy(x,0)
    }
    return (
        <div className="main-container relative">
          <h3 className="text-2xl font-semibold">Design Collections</h3>
           <div className="flex design-collection-container flex-nowrap overflow-x-scroll md:overflow-x-hidden" ref={collectionRef}>
            <button onClick={scroll(-450)} className="hidden md:block rounded-full h-10 w-10 left-2 bg-yellow-400 absolute top-1/2 text-black">
                <i className="bi bi-arrow-left"></i>
            </button> 
            <button onClick={scroll(450)} className="hidden md:block rounded-full h-10 w-10 bg-yellow-400 absolute top-1/2 right-0 text-black">
                <i className="bi bi-arrow-right"></i>
            </button>
             {collections.map((collection)=>(
             <DesignCollection
             key={collection.id}
             {...collection}
             />
             )
             )}
           </div>
        </div>
    )
}