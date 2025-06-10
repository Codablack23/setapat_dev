/** @format */

"use client";

import Footer from "../../Footer";
import { BackHeader2 } from "./BackHeader";

interface SetpatModalProps {
	theme?: string;
	title?: React.ReactNode;
	children: React.ReactNode;
	withFooter?:boolean,
	isOpen: boolean;
	closeModal?: () => any;
}
export default function SetapatModal({
	closeModal,
	isOpen,
	children,
	withFooter=true,
	theme,
	title,
}: SetpatModalProps) {
	const bg = theme
		? theme === "light"
			? "bg-white"
			: "modal-dark"
		: "modal-dark";
	return (
		<div
			className={`modal ${
				isOpen ? "" : "hidden"
			} overflow-y-auto left-0 fixed w-full h-full pt-[73px] lg:pt-[100px] top-0 z-[900] ${bg}`}>
			<section className="max-w-[1126px] mx-auto px-4">
				<div className="">
				<BackHeader2 title={title || "Design Samples"} action={closeModal} />
			</div>
			<div className="">{children}</div>
			</section>
			{withFooter && (<Footer />)}
		</div>
	);
}
