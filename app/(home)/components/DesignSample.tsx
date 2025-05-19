/** @format */

import FavouriteContext from "@/app/contexts/favourite/FavouriteContext";
import ShareIcon from "@/app/icons/share";
import { Image } from "antd";
import {useContext, useEffect, useState} from "react";
import { LikeButton } from "../profile/favorite/components/LikeButton";
import { Favourite } from "@/lib/interfaces";
import StarIcon from "@/app/icons/star";
import {AuthContext} from "@/app/contexts/AuthContext";
import {AlertContext} from "@/app/contexts/Alert";
import useSampleReaction from "@/hooks/useReaction";
import Link from "next/link";

export default function DesignSample(props: Favourite) {
	const [loadingReaction,setLoadingReaction] = useState(false);
	const [loadingFav,setLoadingFav] = useState(false);
	const {user} = useContext(AuthContext)
	const {openAlert} = useContext(AlertContext)
	const [liked,setLiked] = useState(props.isLiked)
	const [likes,setLikes] = useState(props.likes)
	const [isFavourite,setIsFavourite] = useState(props.isFavourite)


	const { toggleFavourite,reactToDesign } = useSampleReaction(props.id);

	const toggleLike = ()=>{
		if(liked){
			setLiked(false)
			setLikes(prev=>prev - 1)
			return;
		}
		setLiked(true)
		setLikes(prev=>prev + 1)
	}

	const handleReaction = async()=>{

		if(!user){
			openAlert({message:"Please login to like or unlike to design",alertType:"error"})
			return;
		}
		toggleLike()
		setLoadingReaction(true);
		await reactToDesign({
			onError() {
				toggleLike()
			},
		})
		setLoadingReaction(false);
	}
	const handleToggleFavourite = async () => {

		if(!user){
			openAlert({message:"Please login to add or remove design from favourites",alertType:"error"})
			return;
		}

		setIsFavourite(prev=>!prev)
		setLoadingFav(true)
		await toggleFavourite({
			isFavourite,
			onError(){
				setIsFavourite(prev=>!prev)
			}
		})
		setLoadingFav(false)
	};

	useEffect(()=>{
		setLiked(props.isLiked)
		setIsFavourite(props.isFavourite)

	},[props])


	return (
		<>
			<div className="min-h-[228px] p-[2px] gap-4 card rounded-b-md">
				<Link href={`/samples/${props.id}?category=design-sample`}
					className="h-[150px] block cursor-pointer mx-auto sm:w-[250px] sm:h-[250px] rounded-md">
					<Image
						src={props.assetURL}
						width={"100%"}
						height={"100%"}
						className="z-10 object-contain"
						preview={false}
						alt={`${props.designType} - ${props.designPackage}`}
					/>
				</Link>
				<div className="px-[7px] py-[2px]">
					<p className="text-xs capitalize sm:text-base sm:font-bold">
						{props.designType}
					</p>
					<p className="text-xs capitalize sm:text-base sm:font-bold">
						({props.designPackage})
					</p>
					<div className="flex items-center gap-3 my-2">
						<div className="flex items-center gap-2">
							<LikeButton handleClick={handleReaction} liked={liked} />
							<p className="mt-1 text-sm sm:text-base">{likes}</p>
						</div>
						<button onClick={handleToggleFavourite} className="ml-auto sm:ml-0">
							{/* <i className="text-xl text-yellow-500 bi bi-star-fill"></i> */}
							<span className="sm:hidden">
								<StarIcon height={20} width={20} fillColor={isFavourite?"#ffcc00":undefined} />
							</span>
							<span className="hidden sm:inline-block">
								<StarIcon height={24} width={24} fillColor={isFavourite?"#ffcc00":undefined} />
							</span>
						</button>
						<button className="">
							<span className="sm:hidden">
								<ShareIcon height={20} width={20} />
							</span>
							<span className="hidden sm:inline-block">
								<ShareIcon height={24} width={24} />
							</span>
						</button>
					</div>
				</div>
			</div>
		</>
	);
}
