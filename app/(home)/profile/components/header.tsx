/** @format */

"use client";
import ArrowLeftIcon from "@/app/icons/arrow-left";
import { useRouter } from "next/navigation";

interface HeaderProps {
	title: string;
}
export default function Header({ title }: HeaderProps) {
	const router = useRouter();
	return (
		<div className="flex px-[14px] lg:px-0 items-center pt-[16px] lg:pt-[24px]">
			<button onClick={router.back}>
				<ArrowLeftIcon />
			</button>
			<p className="lg:pl-[134px] pl-[45px] sm:hidden text-base">Back</p>
			<p className=" sm:inline uppercase ml-auto sm:ml-20 text-sm sm:text-base sm:font-semibold text-[#333333]">
				{title}
			</p>
		</div>
	);
}
