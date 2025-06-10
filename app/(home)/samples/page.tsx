/** @format */
import Designs, { DesignSampleData } from "@/services/Designs";
import SamplePageContainer from "./[sample_id]/components/SamplePageContainer";
import { Suspense } from "react";
import { SampleLoader } from "./[sample_id]/components/SampleLoader";
import BottomBar from "../BottomBar";
import { BackHeader2 } from "../components/shared/BackHeader";
import { Image } from "antd";


export default async function Page() {

    const order = {
        designCollections:[4,8,3,11,1,0,2,9,7,5,10,6],
        topDesigns:[13,6,7,2,13,5,7,0,14,3,15,1,16,10,9,11],
        designSamples:{
            basic:[],
            standard:[],
            premium:[],
        }
    }


    const res = await Designs.getDesignSamples()

    const designCollections = (res?.data?.designSamples
        .filter((sample:DesignSampleData)=>sample.category === "design-collection") as DesignSampleData[])

    const sortedDesignCollection = designCollections
    .map((design,index)=>{
        return {
            ...design,
            order:order.designCollections[index]
        }
    })
    .sort((a,b)=>a.order - b.order)

    console.log({sortedDesignCollection})

    const topDesigns = res?.data?.designSamples.filter((sample:DesignSampleData)=>sample.category === "top-designs") as DesignSampleData[]
    const designSamples = res?.data?.designSamples.filter((sample:DesignSampleData)=>sample.category === "design-sample") as DesignSampleData[]
    const basicSamples = designSamples.filter(sample=>sample.designPackage === "basic")
    const standardSamples = designSamples.filter(sample=>sample.designPackage === "standard")
    const premimium = designSamples.filter(sample=>sample.designPackage === "premium")

    return (
        <>
            <main className="max-w-[1126px] mx-auto px-4">
                <BackHeader2 title={"DESIGN SAMPLES"} />
                <Suspense fallback={<SampleLoader />}>
                   <p className="my-8">Design Collection</p>
                    <div className="grid grid-cols-4 gap-4">
                        {sortedDesignCollection.map((sample: DesignSampleData) => {
                        return (
                            <div key={sample.id} className="p-2 text-center shadow-lg">
                                <div className="h-[200px] flex items-center justify-center">
                                    <Image
                                        src={sample.assetURL}
                                        className="max-h-[200px] w-full object-contain"
                                        alt={sample.assetURL}
                                    />
                                </div>
                                <p>{sample.category}</p>
                            </div>
                        )
                    })}
                    </div>
                    <p className="my-8">Top Designs</p>
                    <div className="grid grid-cols-4 gap-4">
                        {topDesigns.map((sample: DesignSampleData) => {
                        return (
                            <div key={sample.id} className="p-2 text-center shadow-lg">
                                <div className="h-[200px] flex items-center justify-center">
                                    <Image
                                        src={sample.assetURL}
                                        className="max-h-[200px] w-full object-contain"
                                        alt={sample.assetURL}
                                    />
                                </div>
                                <p>{sample.category}</p>
                            </div>
                        )
                    })}
                    </div>
                    <p className="my-8">Design Samples</p>
                    <div  className="grid grid-cols-4 gap-4">
                        {designSamples.map((sample: DesignSampleData) => {
                        return (
                            <div key={sample.id} className="p-2 text-center shadow-lg">
                                <div className="h-[200px] flex items-center justify-center">
                                    <Image
                                        src={sample.assetURL}
                                        className="max-h-[200px] w-full object-contain"
                                        alt={sample.assetURL}
                                    />
                                </div>
                                <p>{sample.category}</p>
                            </div>
                        )
                    })}
                    </div>
                </Suspense>
            </main>
            <BottomBar />
        </>
    );
}
