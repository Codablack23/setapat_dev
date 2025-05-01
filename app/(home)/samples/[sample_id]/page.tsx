"use client"

import ArrowLeftIcon from "@/app/icons/arrow-left"
import { BackHeader2 } from "../../components/shared/BackHeader"
import useDesignSample, { useDesignSamples } from "../useDesignSample"
import ArrowRightIcon from "@/app/icons/arrow-right"
import { Image, message, Skeleton } from "antd"
import { DesignSampleData } from "@/services/Designs"
import DownloadButtton from "@/app/setapat-components/DownloadBtn"
import DownloadIcon from "@/app/icons/download"
import LikeIcon from "@/app/icons/like"
import StarIcon from "@/app/icons/star"
import ShareIcon from "@/app/icons/share"
import useSampleReaction from "@/hooks/useReaction"
import { useState, useContext, useEffect, use, useCallback } from "react"
import { AuthContext } from "@/app/contexts/AuthContext"
import { useRouter } from "next/navigation"
import { string } from "yup"

interface SampleContainerProps {
    sample: DesignSampleData | null,
    loading: boolean,
    onNext: () => void
    onPrev: () => void
    isLast: boolean
    isFirst: boolean
}

interface PageTypeMapperType {
    [key:string]:string
}

const PageTypeMapper:PageTypeMapperType = {
    "top-designs":"Top Designs",
    "design-samples":"Design Samples",
    "normal":"Design Samples"
}

function SampleContainer({ sample, onNext, onPrev, isFirst, isLast, loading }: SampleContainerProps) {

    const { user } = useContext(AuthContext)
    const [isLiked, setIsLiked] = useState(false)
    const [likes, setLikes] = useState(0)
    const [isFavourite, setIsFavourite] = useState(sample?.isFavourite ?? false)

    const { reactToDesign, toggleFavourite } = useSampleReaction(sample?.id ?? "")

    const handleLike = async () => {
        if (!user) return message.error("Please login to like or unlike this designs sample");
        if(!sample) return;
        if(isLiked){
            setIsLiked(false);
            setLikes(prev => prev - 1)
        }else{
            setIsLiked(true);
            setLikes(prev => prev + 1)
        }
        
        await reactToDesign({
            onError() {
                setIsLiked(prev => {
                    const newLikedState = !prev;
                    setLikes(likes => likes + (newLikedState ? 1 : -1));
                    return newLikedState;
                });
            },
        })
    }

    const handleAddToFavourite = async () => {
        if (!user) return message.error("Please login to add this designs sample to favourite");

        setIsFavourite(prev => !prev)
        await toggleFavourite({
            isFavourite,
            onError() {
                setIsFavourite(prev => !prev)
            },
        })
    }

    useEffect(() => {
        if (sample) {
            setLikes(sample.likes)
            setIsLiked(sample.isLiked)
            setIsFavourite(sample.isFavourite)
        }
        return ()=>{
            setLikes(0)
        }
    }, [sample])

    if (loading) {
        return (
            <div className="max-w-[600px]  mx-auto">
                <div className="max-w-[450px] p-2 card mx-auto">
                    <div className="mb-8">
                        <Skeleton.Button active block style={{ height: 350 }} />
                    </div>
                    <div className="flex items-center justify-center gap-x-4">
                        <Skeleton.Button />
                        <Skeleton.Button />
                        <Skeleton.Button />
                    </div>
                </div>
            </div>
        )
    }

    if (!sample) return null

    return (
        <div className="max-w-[600px]  mx-auto mt-8 relative">
            <button disabled={isFirst} onClick={onPrev} className="top-1/2 absolute h-12 w-12 rounded-full flex items-center justify-center bg-primary">
                <ArrowLeftIcon iconColor={isFirst ? "#F0F0F0" : undefined} />
            </button>
            <div className="max-w-[450px] p-[9px] mx-auto card min-h-[415px]">
                <div className="w-full h-[350px] object-contain">
                    <Image
                        src={sample.assetURL}
                        alt={sample.designPackage}
                        width={"100%"}
                        height={"100%"}
                        className="w-full h-[350px] object-contain"
                        preview={false}
                    />
                </div>
                <div className="mt-7 text-center">
                    <p className="text-xl font-bold">{sample.designType}</p>
                    <p className="text-xl capitalize">({sample.designPackage})</p>
                </div>
                <div className="flex items-center mt-4 gap-x-4 justify-center">
                    <div className="flex items-center gap-2">
                        <button
                            onClick={handleLike}>
                            <LikeIcon fillColor={isLiked ? "#ffcc00" : undefined} />
                        </button>
                        <p>{likes}</p>
                    </div>
                    <button
                        onClick={handleAddToFavourite}
                    ><StarIcon height={24} width={24} fillColor={isFavourite ? "#ffcc00" : undefined} /></button>
                    <button><ShareIcon /></button>
                    <DownloadButtton url={"https:" + sample.assetURL} fileName={"design-" + sample.id}>
                        <DownloadIcon />
                    </DownloadButtton>
                </div>
            </div>
            <button disabled={isLast} onClick={onNext} className="top-1/2 right-0 absolute h-12 w-12 rounded-full flex items-center justify-center bg-primary">
                <ArrowRightIcon iconColor={isLast ? "#F0F0F0" : undefined} />
            </button>
        </div>
    )
}


export default function Page() {
    const { sample, loading: loadingSamples } = useDesignSample()
    const { samples, loading: loadingSample,category } = useDesignSamples();
    const [sampleIndex, setSampleIndex] = useState(0);

    const router = useRouter()

    const updateSampleIndex = useCallback(() => {
        if (sample && samples.length > 0) {
            const currentSample = samples.map((sample, index) => {
                return { id: sample.id, index }
            }).filter(s => s.id == sample.id)

            if (currentSample.length > 0) {
                setSampleIndex(currentSample[0].index)
            }

        }
    }, [sample, samples])

    useEffect(() => {
        updateSampleIndex()
    }, [updateSampleIndex])

    const next = () => {
        if (samples.length > 0 && sampleIndex < samples.length - 1) {
            const nextSample = samples[sampleIndex + 1]
            router.replace(`/samples/${nextSample.id}${category ?`?category=${category}`:""}`)
        }
    }
    const prev = () => {
        if (samples.length > 0 && sampleIndex > 0) {
            const nextSample = samples[sampleIndex - 1]
            router.replace(`/samples/${nextSample.id}${category ?`?category=${category}`:""}`)
        }
    }

    const isLast = sampleIndex === samples.length - 1
    const isFirst = sampleIndex === 0

    const title = category ? PageTypeMapper[category] : "Top Designs"


    return (
        <main>
            <BackHeader2 title={title} />
            <SampleContainer
                loading={loadingSample || loadingSamples}
                sample={sample}
                onNext={next}
                onPrev={prev}
                isFirst={isFirst}
                isLast={isLast}
            />
        </main>
    )
}