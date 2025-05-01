"use client"

import ArrowLeftIcon from "@/app/icons/arrow-left"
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
import { useParams, useRouter } from "next/navigation"
import useFavourites from "@/hooks/useFavourite"
import { BackHeader2 } from "@/app/(home)/components/shared/BackHeader"
import { UserFavourite } from "@/lib/interfaces"

interface SampleContainerProps {
    favourite: UserFavourite | null | undefined,
    loading: boolean,
    onNext: () => void
    onPrev: () => void,
    removeFromFavourite:()=>void,
    isLast: boolean
    isFirst: boolean
}

interface PageTypeMapperType {
    [key:string]:string
}


function FavouriteContainer({ favourite, onNext, onPrev, isFirst, isLast, loading,removeFromFavourite }: SampleContainerProps) {

    const { user } = useContext(AuthContext)
    const [isLiked, setIsLiked] = useState(false)
    const [likes, setLikes] = useState(0)


    const { reactToDesign } = useSampleReaction(favourite?.id ?? "")

    const toggleLikes = ()=>{
        if(isLiked){
            setIsLiked(false);
            setLikes(prev => prev - 1)
        }else{
            setIsLiked(true);
            setLikes(prev => prev + 1)
        }
        
    }

    const handleLike = async () => {
        if (!user) return message.error("Please login to like or unlike this designs favourite");
        if(!favourite) return;
        toggleLikes()
        await reactToDesign({
            onError() {
               toggleLikes()
            },
        })
    }

    useEffect(() => {
        if (favourite) {
            setLikes(favourite.likes)
            setIsLiked(favourite.isLiked)
        }
        return ()=>{
            setLikes(0)
        }
    }, [favourite])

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

    if (!favourite) return null

    return (
        <div className="max-w-[600px]  mx-auto mt-8 relative">
            <button disabled={isFirst} onClick={onPrev} className="top-1/2 absolute h-12 w-12 rounded-full flex items-center justify-center bg-primary">
                <ArrowLeftIcon iconColor={isFirst ? "#F0F0F0" : undefined} />
            </button>
            <div className="max-w-[450px] p-[9px] mx-auto card min-h-[415px]">
                <div className="w-full h-[350px] object-contain">
                    <Image
                        src={favourite.design_samples.assetURL}
                        alt={favourite.design_samples.designPackage}
                        width={"100%"}
                        height={"100%"}
                        className="w-full h-[350px] object-contain"
                        preview={false}
                    />
                </div>
                <div className="mt-7 text-center">
                    <p className="text-xl font-bold">{favourite.design_samples.designType}</p>
                    <p className="text-xl capitalize">({favourite.design_samples.designPackage})</p>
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
                        onClick={removeFromFavourite}
                    ><StarIcon height={24} width={24} fillColor={"#ffcc00"} /></button>
                    <button><ShareIcon /></button>
                    <DownloadButtton url={"https:" + favourite.design_samples.assetURL} fileName={"design-" + favourite.design_samples.id}>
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

    const params = useParams()

    const { favourites, loading: loadingSample,favourite,removeFromFavourites } = useFavourites(params.fid.toString());
    const [sampleIndex, setSampleIndex] = useState(favourite?.index ?? 0);

    const router = useRouter()

    const updateSampleIndex = useCallback(() => {
        if (favourite && favourites.length > 0) {
                setSampleIndex(favourite.index)
        }
    }, [favourite, favourites])

    useEffect(() => {
        updateSampleIndex()
    }, [updateSampleIndex])

    const next = () => {
        if (favourites.length > 0 && sampleIndex < favourites.length - 1) {
            const nextSample = favourites[sampleIndex + 1]
            router.replace(`/profile/favorite/${nextSample.id}`)
        }
    }
    const prev = () => {
        if (favourites.length > 0 && sampleIndex > 0) {
            const nextSample = favourites[sampleIndex - 1]
            router.replace(`/profile/favorite/${nextSample.id}`)
        }
    }

    const isLast = sampleIndex === favourites.length - 1
    const isFirst = sampleIndex === 0


    const handleRemoveFromFavourite = async() =>{
        if(!favourite) return;
        await removeFromFavourites(favourite?.id)
        router.back()
    }

    return (
        <main>
            <BackHeader2 title={"Favourite"} />
            <FavouriteContainer
                loading={loadingSample}
                favourite={favourite}
                onNext={next}
                removeFromFavourite={handleRemoveFromFavourite}
                onPrev={prev}
                isFirst={isFirst}
                isLast={isLast}
            />
        </main>
    )
}