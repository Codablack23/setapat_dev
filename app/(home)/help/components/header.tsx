/** @format */

"use client";
import { useRouter } from "next/navigation";

interface HeaderProps {
	title: string;
}
export default function Header({ title }: HeaderProps) {
	return (
		<div className="flex items-center h-[51px] justify-end lg:justify-start lg:pl-16 ">
			{/* <button onClick={router.back}><i className="bi bi-arrow-left"></i></button> */}
			<p className="text-sm font-light text-black uppercase md:text-lg sm:font-medium">
				{title}
			</p>
		</div>
	);
}
