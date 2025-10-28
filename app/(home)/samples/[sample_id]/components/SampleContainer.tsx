/** @format */

"use client";

import ArrowLeftIcon from "@/app/icons/arrow-left";
import ArrowRightIcon from "@/app/icons/arrow-right";
import { message,Image } from "antd";
import { DesignSampleData } from "@/services/Designs";
import DownloadButtton from "@/app/setapat-components/DownloadBtn";
import DownloadIcon from "@/app/icons/download";
import LikeIcon from "@/app/icons/like";
import StarIcon from "@/app/icons/star";
import ShareIcon from "@/app/icons/share";
import useSampleReaction from "@/hooks/useReaction";
import { useState, useContext, useEffect, useMemo, useCallback } from "react";
import { AuthContext } from "@/app/contexts/AuthContext";
import useModal from "@/hooks/useModal";
import { ShareModal } from "@/app/setapat-components/ShareModal";
import { shareDataNative, validateDeviceType } from "@/utils/helpers";
import { useAlert } from "@/app/contexts/Alert";

interface SampleContainerProps {
    loading:boolean,
	sample: DesignSampleData | null;
	onNext: () => void;
	onPrev: () => void;
	isLast: boolean;
	isFirst: boolean;
}

export function SampleContainer({
    loading,
	sample,
	onNext,
	onPrev,
	isFirst,
	isLast,
}: SampleContainerProps) {

    const [shareOpen,openShare,closeShare] = useModal(false)
	const { user } = useContext(AuthContext);
	const [isLiked, setIsLiked] = useState(false);
	const [likes, setLikes] = useState(0);
	const [isFavourite, setIsFavourite] = useState(sample?.isFavourite ?? false);

    const {openAlert} = useAlert()

	const { reactToDesign, toggleFavourite } = useSampleReaction(
		sample?.id ?? "",
	);

	const toggleLikes = () => {
		if (isLiked) {
			setIsLiked(false);
			setLikes((prev) => prev - 1);
		} else {
			setIsLiked(true);
			setLikes((prev) => prev + 1);
		}
	};

	const handleLike = async () => {
        if(loading) return;
		if (!user)
			return message.error(
				"Please login to like or unlike this designs sample",
			);
		if (!sample) return;
		toggleLikes();
		await reactToDesign({
			onError() {
				toggleLikes();
			},
		});
	};

	const handleAddToFavourite = async () => {
        if(loading) return;
		if (!user)
			return message.error(
				"Please login to add this designs sample to favourite",
			);

		setIsFavourite((prev) => !prev);
		await toggleFavourite({
			isFavourite,
			onError() {
				setIsFavourite((prev) => !prev);
			},
		});
	};

    const handleNativeShare = async ()=>{
            try {
                await shareDataNative({
                    url: `${location.origin}/samples/${sample?.id}?category=top-designs`,
                    title:"Share Setapat Top Design",
                    text:"Share your favourite design type to your family and loved ones"
                })
            } catch (error) {
                openAlert({
                    alertType:"error",
                    message:(error as Error).message ?? "An error occured while sharing please try again"
                })
            }
	}

    const handleShare = ()=>{
            const isMobile = validateDeviceType()
            if(!isMobile){
                openShare()
                return;
            }
            handleNativeShare()
    }

	useEffect(() => {
		if (sample) {
			setLikes(sample.likes);
			setIsLiked(sample.isLiked);
			setIsFavourite(sample.isFavourite);
		}
		return () => {
			setLikes(0);
		};
	}, [sample]);

    if(!sample) return null;

	return (
        <>
        <ShareModal url={`${location?.origin}/samples/${sample.id}?category=top-designs`} open={shareOpen} closeModal={closeShare}/>
		<div className="lg:max-w-[600px] flex items-center justify-center mx-auto mt-0 relative">
			<button
				disabled={isFirst}
				onClick={onPrev}
				className="top-[40%] lg:top-[45%] z-50 absolute w-[36px] h-[48px] lg:h-10 lg:w-10 left-2 lg:left-10 rounded-full flex items-center justify-center bg-[#ffffff6b] lg:bg-primary">
				<ArrowLeftIcon iconColor={isFirst ? "#A8A8A8" : undefined} />
			</button>
			<div className="w-[350px] p-1 lg:p-[9px] rounded-md mx-auto card min-h-[415px]">
				<div className="w-full relative h-[350px]">
					<Image
						preview={false}
						src={sample.assetURL}
						alt={sample.designPackage}
						height={"100%"}
						className="w-full h-[350px] object-contain"
					/>
				</div>
				<div className="text-center lg:mt-3">
					<p className="text-sm lg:text-xl font-regular lg:font-bold">
						{sample.designType}
					</p>
					<p className="text-sm capitalize lg:text-xl">
						({sample.designPackage})
					</p>
				</div>
				<div className="flex items-center justify-center pb-3 mt-6 gap-x-4 lg:pb-4">
					<div className="flex items-center gap-2">
						<button onClick={handleLike}>
							<LikeIcon
								width={22}
								height={20}
								className="lg:hidden"
								fillColor={isLiked ? "#ffcc00" : undefined}
							/>
							<LikeIcon
								className="hidden lg:block"
								fillColor={isLiked ? "#ffcc00" : undefined}
							/>
						</button>
						<p className="text-sm lg:text-lg">{likes}</p>
					</div>
					<button onClick={handleAddToFavourite}>
						<StarIcon
							height={22}
							width={20}
							className="lg:hidden"
							fillColor={isFavourite ? "#ffcc00" : undefined}
						/>
						<StarIcon
							height={24}
							width={24}
							className="hidden lg:block"
							fillColor={isFavourite ? "#ffcc00" : undefined}
						/>
					</button>
					<button onClick={handleShare}>
						<ShareIcon width={22} height={20} className="lg:hidden" />
						<ShareIcon className="hidden lg:block" />
					</button>
					<DownloadButtton
						onFail={(err)=>{
							message.error((err as Error).message?.toString())
						}}
						url={sample.assetURL}
						fileName={"design-" + sample.id}>
						<DownloadIcon width={22} height={20} className="lg:hidden" />
						<DownloadIcon className="hidden lg:block" />
					</DownloadButtton>
				</div>
			</div>
			<button
				disabled={isLast}
				onClick={onNext}
				className="top-[40%] lg:top-[45%] right-2 lg:right-10 absolute w-[36px] h-[48px] lg:h-10 lg:w-10 rounded-full flex items-center justify-center bg-[#ffffff6b] lg:bg-primary">
				<ArrowRightIcon iconColor={isLast ? "#A8A8A8" : undefined} />
			</button>
		</div>
        </>
	);
}

