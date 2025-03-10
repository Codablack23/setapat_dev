/** @format */

"use client";
import ArrowLeftIcon from "@/app/icons/arrow-left";
import { useRouter } from "next/navigation";
import { ReactNode } from "react";

interface HeaderProps {
	title: ReactNode;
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
			<p className="uppercase ml-8 text-sm text-setapat-black">{title}</p>
		</div>
	);
}

export function BackHeader2({ title, action }: HeaderProps) {
	const router = useRouter();
	const handleAction = () => {
		if (action) return action();
		router.back();
	};
	return (
<<<<<<< HEAD
		<div className="flex justify-between lg:justify-normal items-center mt-[0px] lg:mt-[10px] w-full h-14 lg:h-[51px] ">
			<div className="flex items-center gap-[15px]">
				<button
					onClick={handleAction}
					className="flex items-center w-12 h-12 gap-4 lg:pl-[12px]">
					<ArrowLeftIcon className="w-12 lg:pl-[18px]" />
				</button>
				<span className="lg:font-medium font-[400] text-[14px] lg:text-sm md:hidden">
					Back
				</span>
			</div>
			<p className="uppercase  lg:ml-[115px]  lg:text-[18px] text-[14px] sm:text-base text-end font-[300] lg:font-medium text-[#000] pr-[15px] lg:pr-0">
=======
		<div className="flex items-center w-full h-14 lg:h-[51px]">
			<button
				onClick={handleAction}
				className="flex items-center w-12 h-12 gap-4 lg:pl-[12px]">
				<ArrowLeftIcon className="w-12 lg:pl-[18px]" />
			</button>
			<span className="lg:font-medium font-[400] text-[14px] lg:text-sm md:hidden">
				Back
			</span>
			<p className="uppercase ml-auto lg:ml-[115px]  lg:text-[18px] text-[14px] sm:text-base text-end font-[300] lg:font-medium text-[#000] pr-[15px] lg:pr-0">
>>>>>>> f2af9bd714c8a73afbf7e2a67d88d1ef2af471b1
				{title}
			</p>
		</div>
	);
}
