"use client"
import { Skeleton } from "antd"

interface LoaderProps{
    title:string
}

export default function DesignCollectionLoader(props:LoaderProps){
    const loaderCount = new Array(10).fill("").map((item,index)=>`loader-${index}`)
    return (
        <div className="main-container relative">
         <h3 className="sm:text-lg text-base leading-4 sm:leading-normal md:text-2xl font-normal text-black tracking-[0.15px] md:font-bold">{props.title}</h3>
           <div className="mr-8 flex gap-3 design-collection-container  flex-nowrap overflow-x-scroll md:overflow-x-hidden">
           
             {loaderCount.map(item=>(
                <div className="min-w-[116px] md:min-w-[220px]" key={item}>
                    <Skeleton.Button block
                    active
                    style={{
                    height:"200px"
                    }}
                    />
                </div>
             )
             )}
           </div>
        </div>
    )
}

export function DesignSamplesLoader({designPackage}:{designPackage:string}){
    const loaderCount = new Array(10).fill("").map((item,index)=>`loader-${index}`)
    return (
        <section className="mt-2 sm:mt-5 mb-32">
            <h3 className="text-base sm:text-xl capitalize sm:font-semibold my-2">{designPackage} Design Samples</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-4 gap-y-5">
                {loaderCount.map(item=>(
                    <div className="min-w-[116px] card p-1 rounded-md md:min-w-[220px]" key={item}>
                        <Skeleton.Button block active style={{height:"200px"}}/>
                        <div className="my-4">
                            <Skeleton active paragraph={{rows:1}}/>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}