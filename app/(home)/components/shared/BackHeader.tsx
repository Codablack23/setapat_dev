/** @format */

"use client";
import ArrowLeftIcon from "@/app/icons/arrow-left";
import { useRouter } from "next/navigation";
import { ReactNode } from "react";

interface HeaderProps {
	title: ReactNode;
	backButtonHidden?:boolean,
	action?: () => void;
}
export default function BackHeader({ title, action }: HeaderProps) {
	const router = useRouter();
	const handleAction = () => {
		if (action) return action();
		router.back();
	};

	return (
		<div className="flex items-center my-2 pt-[4px]">
			<button onClick={handleAction}>
				<ArrowLeftIcon />
			</button>
			<p className="ml-8 text-sm uppercase text-setapat-black">{title}</p>
		</div>
	);
}

export function BackHeader2({ title, action,backButtonHidden }: HeaderProps) {
	const router = useRouter();
	const handleAction = () => {
		if (action) return action();
		router.back();
	};
	return (
		<div className="flex items-center w-full h-14 lg:h-[51px] ">
			{(!backButtonHidden) && <div className="flex items-center gap-[15px]">
				<button
					onClick={handleAction}
					className="flex items-center w-12 h-12 gap-4">
					<ArrowLeftIcon className="w-12" />
				</button>
				<span className="lg:font-medium font-[400] text-[14px] lg:text-sm lg:hidden">
					Back
				</span>
			</div>}
			<p className="uppercase ml-auto  lg:ml-[115px]  lg:text-[18px] text-[12px] sm:text-base text-end font-[300] lg:font-medium text-[#000] pr-0">
				{title}
			</p>
		</div>
	);
}

export function BackHeaderWithoutArrow({ title }: HeaderProps) {
	const router = useRouter();
	return (
		<div className="flex items-center w-full h-14 lg:h-[51px] ">
			{<div className="flex items-center gap-[15px]">
				<button
					className="flex items-center w-12 h-12 gap-4">

				</button>
			</div>}
			<p className="uppercase ml-auto  lg:ml-[115px]  lg:text-[18px] text-[12px] sm:text-base text-end font-[300] lg:font-medium text-[#000] pr-0">
				{title}
			</p>
		</div>
	);
}