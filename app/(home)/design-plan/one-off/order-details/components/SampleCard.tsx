import SetapatCheckBox from "@/app/(home)/components/SetapatCheckbox"
import { useContext } from "react"
import { OrderDetailsContext } from "../../context/OrderDetailsContext"
import { Data } from "../../interfaces"
import {Image} from "antd"
import { LikeButton } from "@/app/(home)/profile/favorite/components/LikeButton"
import FavouriteContext from "@/app/contexts/favourite/FavouriteContext"
import ShareIcon from "@/app/icons/share"
import StarIcon from "@/app/icons/star"
import useReaction from "@/lib/hooks"
import { Favourite } from "@/lib/interfaces";
import StarIconOutlined from "@/app/icons/star-outline"

interface SampleCardProps{
    sample:Data
}

export function SampleCard({sample}:SampleCardProps){
    const {liked,likes,handleReaction} = useReaction({
        likes:sample.design_likes.length,
        likedUsers:sample.design_likes,
        sampleId:sample.sampleId,
      })
    const {removeFavourite,favourites,addFavourite} = useContext(FavouriteContext)
    const favouritesIds = favourites.map(fav=>fav.sampleId)
    const isFavourite = favouritesIds.includes(sample.sampleId)

    const onSuccess = (successMessage?:string)=>{}
    const onError = (error_message?:string)=>{}

    const toggleAddFavourite = async()=>{
        if(isFavourite) return await removeFavourite(sample.sampleId,onSuccess,onError)
        await addFavourite(sample as Favourite,onSuccess,onError)
    }
    const {designSamples:selectedDesignSamples,updateDesignSamples} = useContext(OrderDetailsContext)
    const isDesignSelected = selectedDesignSamples.includes(sample.assetURL)
    const addDesignSample = (sample:string) => {
        if(!selectedDesignSamples.includes(sample)){
            updateDesignSamples([...selectedDesignSamples,sample])
        }
    }
    const removeDesignSample = (sample:string) => {
        updateDesignSamples(selectedDesignSamples.filter(value=>value === sample))
    }

    const toggleSelectSample=(sample:string,isSelected:boolean)=>{
        if(isSelected){
            return ()=>removeDesignSample(sample)
        }
        return ()=>addDesignSample(sample)
    }
    return(
        <div className="card p-2 bg-white rounded-md">
            <div className="relative">
                <div className="absolute top-2 z-50 right-3">
                    <
                        SetapatCheckBox
                        checked={isDesignSelected}
                        onClick={toggleSelectSample(sample.assetURL,isDesignSelected)}
                    />
                </div>
                <div className="hidden md:block">
                    <Image
                    src={sample.assetURL}
                    height={280}
                    width={"100%"}
                    alt={sample.designType}
                    className="object-contain md:block z-[8]"
                    preview={false}
                    />
                </div>
                <div className="md:hidden">
                    <Image
                    src={sample.assetURL}
                    height={146}
                    width={"100%"}
                    alt={sample.designType}
                    className="object-contain md:block z-[8]"
                    preview={false}
                    />
                </div>
            </div>
            <div className="px-[7px] py-[2px]">
          <p className="text-xs sm:text-lg sm:font-bold capitalize">{sample.designType}</p>
          {/* <p className="text-xs sm:text-lg sm:font-bold capitalize">({props.designPackage})</p> */}
          <div className="flex gap-3 items-center my-2">
            <div className="flex items-center">
                <LikeButton handleClick={handleReaction} liked={liked}/>
                <div className="text-sm h-6 lg:h-12 flex items-center justify-center sm:text-base sm:ml-[7px]">
                    <p>{likes}</p>
                </div>
            </div>
            <button onClick={toggleAddFavourite} className="h-6 w-6 flex items-center justify-center sm:h-12 sm:w-12 ml-auto sm:ml-0">
                <StarIcon className="md:hidden" height={16} width={16} fillColor={ isFavourite ?"#ffcc00" :"#333333"}/>
                <StarIcon className="hidden md:inline-block" height={24} width={24} fillColor={ isFavourite ?"#ffcc00" :"#333333"}/>
            </button>
            <button className="h-6 w-6 flex items-center justify-center sm:h-12 sm:w-12">
                <ShareIcon className="md:hidden" height={16} width={16}/>
                <ShareIcon className="hidden md:inline-block" height={24} width={24}/>
            </button>
          </div>
        </div>
        </div>
        )
}