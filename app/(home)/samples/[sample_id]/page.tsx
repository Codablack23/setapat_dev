/** @format */

"use client";

import ArrowLeftIcon from "@/app/icons/arrow-left";
import { BackHeader2 } from "../../components/shared/BackHeader";
import { useDesignSamples } from "../useDesignSample";
import ArrowRightIcon from "@/app/icons/arrow-right";
import { Image, message, Skeleton } from "antd";
import { DesignSampleData } from "@/services/Designs";
import DownloadButtton from "@/app/setapat-components/DownloadBtn";
import DownloadIcon from "@/app/icons/download";
import LikeIcon from "@/app/icons/like";
import StarIcon from "@/app/icons/star";
import ShareIcon from "@/app/icons/share";
import useSampleReaction from "@/hooks/useReaction";
import { useState, useContext, useEffect, useMemo, useCallback } from "react";
import { AuthContext } from "@/app/contexts/AuthContext";
import {useParams, useRouter} from "next/navigation";


interface SampleContainerProps {
	sample: DesignSampleData | null;
	loading: boolean;
	onNext: () => void;
	onPrev: () => void;
	isLast: boolean;
	isFirst: boolean;
}

interface PageTypeMapperType {
	[key: string]: string;
}

const PageTypeMapper: PageTypeMapperType = {
	"top-designs": "Top Designs",
	"design-samples": "Design Samples",
	"design-sample": "Design Samples",
	normal: "Design Samples",
};

function SampleContainer({
	sample,
	onNext,
	onPrev,
	isFirst,
	isLast,
	loading,
}: SampleContainerProps) {
	const { user } = useContext(AuthContext);
	const [isLiked, setIsLiked] = useState(false);
	const [likes, setLikes] = useState(0);
	const [isFavourite, setIsFavourite] = useState(sample?.isFavourite ?? false);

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
		);
	}

	if (!sample) return null;

	return (
		<div className="lg:max-w-[600px] flex items-center justify-center mx-auto mt-0 relative px-[14px] lg:px-0">
			<button
				disabled={isFirst}
				onClick={onPrev}
				className="top-[40%] lg:top-[45%] z-50 absolute w-[36px] h-[48px] lg:h-10 lg:w-10 left-2 lg:left-10 rounded-full flex items-center justify-center bg-[#ffffff6b] lg:bg-primary">
				<ArrowLeftIcon iconColor={isFirst ? "#A8A8A8" : undefined} />
			</button>
			<div className="w-[350px] p-[9px] rounded-md mx-auto card min-h-[415px]">
				<div className="w-full h-[350px]">
					<Image
						src={sample.assetURL}
						alt={sample.designPackage}
						width={"100%"}
						height={"100%"}
						className="w-full h-[350px] object-contain"
						preview={false}
					/>
				</div>
				<div className="mt-1 text-center lg:mt-3">
					<p className="text-sm lg:text-xl font-regular lg:font-bold">
						{sample.designType}
					</p>
					<p className="text-sm capitalize lg:text-xl">
						({sample.designPackage})
					</p>
				</div>
				<div className="flex items-center justify-center pb-3 mt-4 gap-x-4 lg:pb-4">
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
					<button>
						<ShareIcon width={22} height={20} className="lg:hidden" />
						<ShareIcon className="hidden lg:block" />
					</button>
					<DownloadButtton
						url={"https:" + sample.assetURL}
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
	);
}

export default function Page() {
	const { sample_id } = useParams();
	const { samples, loading, category } = useDesignSamples();
	const [sampleIndex, setSampleIndex] = useState(0);

	console.log({sample_id})

	const sample = useMemo(() => {
		console.log(samples)

		const sampleValue =  samples.find((s) => s.id == sample_id);
		return sampleValue ?? null
	},[sample_id,samples])

	console.log({sample})

	const router = useRouter();

	const updateSampleIndex = useCallback(() => {
		if (sample && samples.length > 0) {
			const currentSample = samples
				.map((sample, index) => {
					return { id: sample.id, index };
				})
				.filter((s) => s.id == sample.id);

			if (currentSample.length > 0) {
				setSampleIndex(currentSample[0].index);
			}
		}
	}, [sample, samples]);

	useEffect(() => {
		updateSampleIndex();
	}, [updateSampleIndex]);

	const next = () => {
		if (samples.length > 0 && sampleIndex < samples.length - 1) {
			const nextSample = samples[sampleIndex + 1];
			router.replace(
				`/samples/${nextSample.id}${category ? `?category=${category}` : ""}`,
			);
		}
	};
	const prev = () => {
		if (samples.length > 0 && sampleIndex > 0) {
			const nextSample = samples[sampleIndex - 1];
			router.replace(
				`/samples/${nextSample.id}${category ? `?category=${category}` : ""}`,
			);
		}
	};

	const isLast = sampleIndex === samples.length - 1;
	const isFirst = sampleIndex === 0;

	const title = category ? PageTypeMapper[category] : "Top Designs";

	return (
		<main className="max-w-[1126px] mx-auto px-4">
			<BackHeader2 title={title} />
			<SampleContainer
				loading={loading}
				sample={sample}
				onNext={next}
				onPrev={prev}
				isFirst={isFirst}
				isLast={isLast}
			/>
		</main>
	);
}
